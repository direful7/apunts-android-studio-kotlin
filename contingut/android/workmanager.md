# Repositori i WorkManager

Centralitzar les dades i executar tasques en segon pla.

## Per a què serveix

- Un **repositori** és la porta d'entrada a un tipus de dada: la resta de l'app no ha de saber si ve de la base de dades o d'un servidor.
- **WorkManager** executa feina que s'ha d'acabar fent encara que l'usuari tanqui l'app o reiniciï el mòbil: sincronitzar notes, pujar una foto o netejar dades antigues.

## Com funciona

### El repositori

- Porta el nom de la dada: `NotesRepositori`.
- Parla amb les **fonts de dades** (local i remota); el [ViewModel](#/android/arquitectura) només parla amb el repositori.
- Per funcionar sense connexió, la base de dades local és la **font de veritat** (la còpia que mana): la pantalla llegeix d'ella, i el que arriba de fora s'hi desa.

### WorkManager

| Peça | Què és |
| --- | --- |
| `Worker` o `CoroutineWorker` | La feina. El segon permet fer servir funcions `suspend` |
| `WorkRequest` | La petició: una vegada o periòdica |
| `Constraints` | Les condicions: cal xarxa, bateria suficient, estar carregant... |
| `WorkManager` | La cua on s'encarreguen les feines |

La feina s'escriu a `doWork`, que retorna `Result.success()`, `Result.failure()` o `Result.retry()` (torna-ho a provar més tard).

| Si la feina... | Fes servir |
| --- | --- |
| Només importa mentre la pantalla és oberta | Una corrutina |
| S'ha de fer segur, però pot esperar | WorkManager |
| Ha de passar a una hora exacta (un despertador) | `AlarmManager` |

## Preparar el projecte

Aquest tema continua l'exemple de [Persistència](#/android/persistencia): necessites `Nota`, `NotaDao` i `Basedades`. Afegeix a `app/build.gradle.kts`:

```kotlin
dependencies {
    implementation("androidx.work:work-runtime-ktx:2.12.0")
}
```

La versió 2.12.0 necessita `minSdk` 24 o superior.

## Exemple de codi

Portar notes d'un servidor a la base de dades, en segon pla.

### La font remota: FontRemotaNotes.kt

És **simulada**: retorna sempre la mateixa nota. En una app real faria una petició amb Retrofit (mira [Connexió a Internet](#/android/internet)).

```kotlin
class FontRemotaNotes {
    suspend fun obtenir(): List<Nota> =
        listOf(Nota(id = 1000, text = "Nota del servidor de prova"))
}
```

### El repositori: NotesRepositori.kt

Uneix la font local i la remota.

```kotlin
import kotlinx.coroutines.flow.Flow

class NotesRepositori(
    private val dao: NotaDao,
    private val remot: FontRemotaNotes = FontRemotaNotes()
) {
    // La pantalla llegeix sempre de la base de dades
    val notes: Flow<List<Nota>> = dao.totes()

    // El que arriba de fora es desa; la pantalla s'actualitza sola
    suspend fun sincronitzar() {
        dao.desar(remot.obtenir())
    }
}
```

Al ViewModel de l'exemple anterior, canvia `dao.totes()` per `repositori.notes`.

### La feina: SincronitzarNotesWorker.kt

Fa la sincronització. Amb una font real, un error de connexió arribaria com una `IOException`: aleshores demana que es torni a provar.

```kotlin
import android.content.Context
import androidx.work.CoroutineWorker
import androidx.work.WorkerParameters
import java.io.IOException

class SincronitzarNotesWorker(
    context: Context,
    params: WorkerParameters
) : CoroutineWorker(context, params) {

    override suspend fun doWork(): Result {
        val dao = Basedades.obtenir(applicationContext).notaDao()
        return try {
            NotesRepositori(dao).sincronitzar()
            Result.success()
        } catch (e: IOException) {
            Result.retry()
        }
    }
}
```

### Encarregar-la una vegada

Serveix per sincronitzar quan hi hagi xarxa. Posa-ho, per exemple, al clic d'un botó d'una Activity.

```kotlin
import androidx.work.Constraints
import androidx.work.NetworkType
import androidx.work.OneTimeWorkRequestBuilder
import androidx.work.WorkManager

val condicions = Constraints.Builder()
    .setRequiredNetworkType(NetworkType.CONNECTED)
    .build()

val peticio = OneTimeWorkRequestBuilder<SincronitzarNotesWorker>()
    .setConstraints(condicions)
    .build()

WorkManager.getInstance(applicationContext).enqueue(peticio)
```

### Repetir-la cada cert temps

El mínim entre repeticions és de **15 minuts**, i l'hora no és exacta: depèn de les condicions i de l'estalvi de bateria. Amb un nom **únic** i `KEEP`, no s'encarrega dues vegades.

```kotlin
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkManager
import java.util.concurrent.TimeUnit

val cadaDia = PeriodicWorkRequestBuilder<SincronitzarNotesWorker>(1, TimeUnit.DAYS)
    .build()

WorkManager.getInstance(applicationContext).enqueueUniquePeriodicWork(
    "sincronitzar-notes",
    ExistingPeriodicWorkPolicy.KEEP,
    cadaDia
)
```

### Saber com ha anat

Serveix per veure l'estat al **Logcat** (el registre de missatges d'Android Studio). Va dins de l'Activity, després d'encarregar `peticio`.

```kotlin
import android.util.Log
import androidx.work.WorkManager

WorkManager.getInstance(applicationContext)
    .getWorkInfoByIdLiveData(peticio.id)
    .observe(this) { info ->
        Log.d("Sincronitzacio", "Estat: ${info?.state}")
    }
```

En Kotlin també hi ha `getWorkInfoByIdFlow`, que retorna un `Flow`.

## Errors habituals

- Esperar que una feina periòdica s'executi al minut exacte.
- Fer servir WorkManager per a una cosa que només cal mentre es mira la pantalla.
- Retornar sempre `Result.retry()`, també amb errors que no s'arreglaran sols.
- Passar objectes grans a la feina. Les dades d'entrada (`workDataOf`) són per a valors petits, com un identificador.
- Fer que el ViewModel parli directament amb el DAO i amb el servidor: aquesta barreja és la feina del repositori.

## Per repassar

1. Per a què serveix un repositori?
2. Quina diferència hi ha entre una corrutina i WorkManager?
3. Quin és l'interval mínim d'una feina periòdica?
4. Què fa `Result.retry()`?

<details>
<summary>Respostes</summary>

1. Amaga d'on venen les dades i és la porta d'entrada per a la resta de l'app.
2. La corrutina s'atura si es tanca l'app; la feina de WorkManager es conserva i s'executa més tard.
3. 15 minuts.
4. Demana que la feina es torni a provar més tard.

</details>

## Fonts públiques

- [La capa de dades](https://developer.android.com/jetpack/guide/data-layer)
- [Començar amb WorkManager](https://developer.android.com/guide/background/persistent/getting-started)
- [Definir les peticions de feina](https://developer.android.com/guide/background/persistent/getting-started/define-work)
- [Observar l'estat i el progrés](https://developer.android.com/guide/background/persistent/how-to/observe)
- [Presentació de Google: Repository pattern and WorkManager](https://goo.gle/365eUOa)
