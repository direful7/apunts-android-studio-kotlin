# Persistència

Desar dades perquè no es perdin en tancar l'app.

## Per a què serveix

El que guardes en una variable o en un [ViewModel](#/android/arquitectura) es perd quan l'app es tanca del tot. **Persistir** vol dir desar-ho al dispositiu: els ajustos, les notes o una còpia de les dades d'un servidor.

## Com funciona

| Vull desar... | Eina |
| --- | --- |
| Pocs valors solts (ajustos, preferències) | **DataStore** (abans, `SharedPreferences`) |
| Moltes dades amb la mateixa forma, que cal cercar o ordenar | **Room** (base de dades) |
| Documents, imatges o altres fitxers | Fitxers de l'app o emmagatzematge compartit |

- Llegir i escriure al disc pot trigar: es fa amb **corrutines**, sense bloquejar el fil principal.
- Un **Flow** és un flux de valors: quan la dada canvia, n'arriba un de nou.

## DataStore: ajustos

Desa parelles **clau i valor**. Google recomana fer-lo servir en lloc de `SharedPreferences`.

A `app/build.gradle.kts`:

```kotlin
android {
    buildFeatures {
        viewBinding = true
    }
}

dependencies {
    implementation("androidx.datastore:datastore-preferences:1.3.0")
    implementation("androidx.lifecycle:lifecycle-runtime-ktx:2.11.1")
}
```

### El repositori: PreferenciesRepositori.kt

Serveix per desar i llegir una opció. La clau diu quin valor vols i de quin tipus és.

```kotlin
import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

// Fora de la classe: només hi pot haver un DataStore per fitxer
val Context.preferencies: DataStore<Preferences> by preferencesDataStore(name = "preferencies")

class PreferenciesRepositori(private val context: Context) {
    private val clauAvisos = booleanPreferencesKey("avisos")

    val avisos: Flow<Boolean> = context.preferencies.data.map { it[clauAvisos] ?: false }

    suspend fun desarAvisos(actius: Boolean) {
        context.preferencies.edit { it[clauAvisos] = actius }
    }
}
```

### La pantalla: recordar un interruptor

Serveix perquè l'opció continuï igual la propera vegada que s'obri l'app. El layout té un `MaterialSwitch` amb `id` `interruptorAvisos` (mira [Components](#/android/components)).

```kotlin
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.lifecycleScope
import androidx.lifecycle.repeatOnLifecycle
import kotlinx.coroutines.launch
// Android Studio t'afegirà l'import d'ActivityMainBinding

class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)
        val repositori = PreferenciesRepositori(applicationContext)

        // Llegir: l'interruptor mostra el valor desat
        lifecycleScope.launch {
            repeatOnLifecycle(Lifecycle.State.STARTED) {
                repositori.avisos.collect { binding.interruptorAvisos.isChecked = it }
            }
        }

        // Escriure: cada canvi es desa
        binding.interruptorAvisos.setOnCheckedChangeListener { _, actiu ->
            lifecycleScope.launch { repositori.desarAvisos(actiu) }
        }
    }
}
```

### El que veuràs en codi anterior: SharedPreferences

Encara funciona, però pot arribar a encallar la pantalla. `apply()` desa en segon pla; `commit()` fa esperar fins que s'ha escrit.

```kotlin
val prefs = getSharedPreferences("ajustos", MODE_PRIVATE)

prefs.edit().putString("idioma", "ca").apply()   // escriure
val idioma = prefs.getString("idioma", "ca")     // llegir, amb valor per defecte
```

## Room: base de dades

**Room** és una capa sobre **SQLite**, la base de dades que porta Android. Comprova les consultes **SQL** (el llenguatge per demanar dades) quan compiles.

| Peça | Què és |
| --- | --- |
| **Entitat** (`@Entity`) | Una classe que és una taula; cada objecte és una fila |
| **DAO** (`@Dao`) | Les funcions per llegir i escriure |
| **Database** (`@Database`) | Reuneix les entitats i els DAO |

> Aquests apunts fan servir **Room 3** (`androidx.room3`), la versió que documenta ara Google. En molts projectes veuràs Room 2 (`androidx.room`): les idees són les mateixes, però canvien els imports i la manera de crear la base de dades.

## Preparar el projecte per a Room

Room genera codi amb **KSP**, un connector que processa les anotacions (les marques amb `@`). Al `build.gradle.kts` de l'arrel, dins de `plugins`:

```kotlin
id("com.google.devtools.ksp") version "2.3.12" apply false
```

A `app/build.gradle.kts`, amb view binding activat, afegeix el connector i les biblioteques:

```kotlin
plugins {
    // deixa els que ja hi ha i afegeix:
    id("com.google.devtools.ksp")
}

dependencies {
    implementation("androidx.room3:room3-runtime:3.0.3")
    ksp("androidx.room3:room3-compiler:3.0.3")
    implementation("androidx.sqlite:sqlite-framework:2.7.1")
    implementation("androidx.activity:activity:1.13.0")
    implementation("androidx.lifecycle:lifecycle-viewmodel-ktx:2.11.1")
    implementation("androidx.lifecycle:lifecycle-livedata-ktx:2.11.1")
}
```

## Exemple de codi

Una llista de notes que es conserva en tancar l'app.

### L'entitat i el DAO: Nota.kt

`autoGenerate` fa que Room posi l'identificador. Les funcions que canvien dades són `suspend`; la que retorna un `Flow` avisa sola quan la taula canvia.

```kotlin
import androidx.room3.Dao
import androidx.room3.Entity
import androidx.room3.Insert
import androidx.room3.PrimaryKey
import androidx.room3.Query
import androidx.room3.Upsert
import kotlinx.coroutines.flow.Flow

@Entity(tableName = "nota")
data class Nota(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val text: String
)

@Dao
interface NotaDao {
    @Query("SELECT * FROM nota ORDER BY id DESC")
    fun totes(): Flow<List<Nota>>

    @Insert
    suspend fun inserir(nota: Nota)

    @Upsert   // insereix, o actualitza si l'id ja existeix
    suspend fun desar(notes: List<Nota>)

    @Query("DELETE FROM nota")
    suspend fun esborrarTotes()
}
```

### La base de dades: NotesDatabase.kt

Se'n crea **una sola** per a tota l'app. El **driver** és la peça que parla amb SQLite.

```kotlin
import android.content.Context
import androidx.room3.Database
import androidx.room3.Room
import androidx.room3.RoomDatabase
import androidx.sqlite.driver.AndroidSQLiteDriver

@Database(entities = [Nota::class], version = 1)
abstract class NotesDatabase : RoomDatabase() {
    abstract fun notaDao(): NotaDao
}

object Basedades {
    @Volatile
    private var instancia: NotesDatabase? = null

    fun obtenir(context: Context): NotesDatabase = instancia ?: synchronized(this) {
        instancia ?: Room.databaseBuilder<NotesDatabase>(context.applicationContext, "notes.db")
            .setDriver(AndroidSQLiteDriver())
            .build()
            .also { instancia = it }
    }
}
```

### El ViewModel: NotesViewModel.kt

`AndroidViewModel` és un ViewModel que rep l'aplicació, necessària per obrir la base de dades. `asLiveData` converteix el `Flow` en `LiveData`.

```kotlin
import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.LiveData
import androidx.lifecycle.asLiveData
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.launch

class NotesViewModel(application: Application) : AndroidViewModel(application) {
    private val dao = Basedades.obtenir(application).notaDao()

    val notes: LiveData<List<Nota>> = dao.totes().asLiveData()

    fun afegir(text: String) {
        if (text.isBlank()) return
        viewModelScope.launch { dao.inserir(Nota(text = text.trim())) }
    }

    fun esborrarTotes() {
        viewModelScope.launch { dao.esborrarTotes() }
    }
}
```

### El disseny: activity_main.xml

Un camp per escriure, dos botons i la llista.

```xml preview
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:fitsSystemWindows="true"
    android:orientation="vertical">

    <EditText
        android:id="@+id/entradaNota"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:hint="Escriu una nota"
        android:inputType="textCapSentences" />

    <Button
        android:id="@+id/botoAfegir"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Afegir" />

    <Button
        android:id="@+id/botoEsborrar"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Esborrar-ho tot" />

    <TextView
        android:id="@+id/textNotes"
        android:layout_width="match_parent"
        android:layout_height="wrap_content" />
</LinearLayout>
```

Els textos van escrits al layout per abreujar; en una app real, posa'ls a `strings.xml`.

### La pantalla: MainActivity.kt

Observa les notes i passa les accions al ViewModel.

```kotlin
import android.os.Bundle
import androidx.activity.viewModels
import androidx.appcompat.app.AppCompatActivity
// Android Studio t'afegirà l'import d'ActivityMainBinding

class MainActivity : AppCompatActivity() {
    private val viewModel: NotesViewModel by viewModels()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        viewModel.notes.observe(this) { notes ->
            binding.textNotes.text = notes.joinToString("\n") { it.text }
        }

        binding.botoAfegir.setOnClickListener {
            viewModel.afegir(binding.entradaNota.text.toString())
            binding.entradaNota.text.clear()
        }

        binding.botoEsborrar.setOnClickListener { viewModel.esborrarTotes() }
    }
}
```

Per a moltes notes, mostra-les amb un [RecyclerView](#/android/recyclerview).

## Errors habituals

- Oblidar el connector KSP: Room no genera el seu codi i l'app falla.
- Barrejar imports d'`androidx.room` i `androidx.room3`.
- Canviar una entitat sense pujar `version` ni escriure una **migració** (les instruccions per adaptar les dades antigues): l'app falla en obrir la base de dades.
- Crear més d'un DataStore per al mateix fitxer.
- Desar contrasenyes sense xifrar.

## Per repassar

1. Quina eina faries servir per recordar el tema triat? I per a mil productes?
2. Quines tres peces té Room?
3. Per què el DAO retorna un `Flow`?
4. Per què les funcions d'escriptura són `suspend`?

<details>
<summary>Respostes</summary>

1. DataStore per al tema; Room per als productes.
2. Entitat, DAO i Database.
3. Perquè la pantalla rebi les dades noves quan la taula canvia.
4. Perquè s'executin sense bloquejar el fil principal.

</details>

## Fonts públiques

- [Room](https://developer.android.com/room)
- [DataStore](https://developer.android.com/topic/libraries/architecture/datastore)
- [SharedPreferences](https://developer.android.com/training/data-storage/shared-preferences)
- [Presentació de Google: App Architecture, Persistence Layer](https://goo.gle/3iLIWvO)
