# RecyclerView

Mostrar llistes llargues reaprofitant les files.

> Les vistes d'Android estan en manteniment: la biblioteca RecyclerView només rep correccions importants. Segueix funcionant i és la manera habitual de fer llistes amb XML. [Més informació](https://developer.android.com/jetpack/androidx/releases/recyclerview).

## Per a què serveix

Per mostrar moltes dades amb la mateixa forma: tasques, productes, missatges. En lloc de crear una vista per cada dada, només crea les que caben a la pantalla (i unes poques més) i les **recicla**: la fila que surt per dalt es torna a fer servir per a la dada que entra per baix.

## Com funciona

| Peça | Què fa |
| --- | --- |
| `RecyclerView` | El contenidor de la llista dins del layout |
| `LayoutManager` | Decideix com es col·loquen les files |
| `Adapter` | Connecta les dades amb les files |
| `ViewHolder` | Guarda les vistes d'una fila per no tornar-les a buscar |

L'`Adapter` ha d'implementar tres mètodes:

| Mètode | Quan es crida | Què fa |
| --- | --- | --- |
| `onCreateViewHolder` | Quan cal una fila nova | Infla el layout de la fila |
| `onBindViewHolder` | Quan una fila ha de mostrar una dada | Omple les vistes |
| `getItemCount` | Quan cal saber la mida de la llista | Retorna el nombre d'elements |

Els `LayoutManager` que venen fets:

- `LinearLayoutManager`: una columna o una fila.
- `GridLayoutManager`: una quadrícula.
- `StaggeredGridLayoutManager`: quadrícula amb caselles de mides diferents.

## Preparar el projecte

L'exemple fa servir [view binding](#/android/view-binding). A `app/build.gradle.kts`:

```kotlin
android {
    buildFeatures {
        viewBinding = true
    }
}

dependencies {
    implementation("androidx.recyclerview:recyclerview:1.4.0")
}
```

## Exemple de codi

Una llista de tasques. Quan en toques una, surt un missatge amb el títol.

### La pantalla: res/layout/activity_main.xml

`tools:listitem` només serveix perquè l'editor ensenyi com quedaran les files.

```xml
<?xml version="1.0" encoding="utf-8"?>
<androidx.recyclerview.widget.RecyclerView
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:tools="http://schemas.android.com/tools"
    android:id="@+id/llista"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:fitsSystemWindows="true"
    tools:listitem="@layout/item_tasca" />
```

### Una fila: res/layout/item_tasca.xml

Es dissenya **una sola** fila. L'alçada ha de ser `wrap_content`.

```xml
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:background="?attr/selectableItemBackground"
    android:orientation="vertical"
    android:padding="16dp">

    <TextView
        android:id="@+id/textTitol"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:textSize="18sp" />

    <TextView
        android:id="@+id/textDetall"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content" />

</LinearLayout>
```

### Les dades: Tasca.kt

Una `data class` guarda les dades d'un element de la llista.

```kotlin
data class Tasca(
    val id: Int,
    val titol: String,
    val detall: String
)
```

### L'adaptador: TascaAdapter.kt

`onClic` és una funció que l'adaptador rep per paràmetre. Així l'adaptador avisa del clic, però qui decideix què passa és l'Activity.

```kotlin
import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.RecyclerView
// Android Studio t'afegirà l'import d'ItemTascaBinding

class TascaAdapter(
    private val tasques: List<Tasca>,
    private val onClic: (Tasca) -> Unit
) : RecyclerView.Adapter<TascaAdapter.TascaViewHolder>() {

    class TascaViewHolder(
        val binding: ItemTascaBinding
    ) : RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): TascaViewHolder {
        val inflater = LayoutInflater.from(parent.context)
        // false: el RecyclerView ja afegirà la fila quan toqui
        val binding = ItemTascaBinding.inflate(inflater, parent, false)
        return TascaViewHolder(binding)
    }

    override fun onBindViewHolder(holder: TascaViewHolder, position: Int) {
        val tasca = tasques[position]
        holder.binding.textTitol.text = tasca.titol
        holder.binding.textDetall.text = tasca.detall
        holder.itemView.setOnClickListener { onClic(tasca) }
    }

    override fun getItemCount(): Int = tasques.size
}
```

### La configuració: MainActivity.kt

```kotlin
import android.os.Bundle
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
// Android Studio t'afegirà l'import d'ActivityMainBinding

class MainActivity : AppCompatActivity() {
    private lateinit var binding: ActivityMainBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        val tasques = listOf(
            Tasca(1, "Repassar Kotlin", "Classes i col·leccions"),
            Tasca(2, "Practicar layouts", "ConstraintLayout"),
            Tasca(3, "Provar l'emulador", "Girar la pantalla")
        )

        binding.llista.layoutManager = LinearLayoutManager(this)
        binding.llista.adapter = TascaAdapter(tasques) { tasca ->
            Toast.makeText(this, tasca.titol, Toast.LENGTH_SHORT).show()
        }
    }
}
```

## Quan la llista canvia: ListAdapter

L'adaptador anterior serveix per a una llista fixa. Si les dades canvien, és millor un `ListAdapter`: li passes una llista nova amb `submitList` i ell calcula quines files han canviat. La comparació la fa **DiffUtil**, a qui has de dir dues coses:

- `areItemsTheSame`: són el mateix element? Es compara l'identificador.
- `areContentsTheSame`: es veu igual? Amb una `data class`, n'hi ha prou amb `==`.

Aquesta versió **substitueix** `TascaAdapter`. Ja no cal `getItemCount`.

```kotlin
import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.DiffUtil
import androidx.recyclerview.widget.ListAdapter
import androidx.recyclerview.widget.RecyclerView
// Android Studio t'afegirà l'import d'ItemTascaBinding

object TascaDiff : DiffUtil.ItemCallback<Tasca>() {
    override fun areItemsTheSame(oldItem: Tasca, newItem: Tasca) = oldItem.id == newItem.id
    override fun areContentsTheSame(oldItem: Tasca, newItem: Tasca) = oldItem == newItem
}

class TascaAdapter(
    private val onClic: (Tasca) -> Unit
) : ListAdapter<Tasca, TascaAdapter.TascaViewHolder>(TascaDiff) {

    class TascaViewHolder(
        val binding: ItemTascaBinding
    ) : RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): TascaViewHolder {
        val inflater = LayoutInflater.from(parent.context)
        return TascaViewHolder(ItemTascaBinding.inflate(inflater, parent, false))
    }

    override fun onBindViewHolder(holder: TascaViewHolder, position: Int) {
        val tasca = getItem(position)
        holder.binding.textTitol.text = tasca.titol
        holder.binding.textDetall.text = tasca.detall
        holder.itemView.setOnClickListener { onClic(tasca) }
    }
}
```

A `MainActivity`, substitueix el codi que va des de `val tasques` fins al final d'`onCreate`. Ara, en tocar una tasca, s'esborra de la llista.

```kotlin
var tasques = listOf(
    Tasca(1, "Repassar Kotlin", "Classes i col·leccions"),
    Tasca(2, "Practicar layouts", "ConstraintLayout")
)

lateinit var adaptador: TascaAdapter
adaptador = TascaAdapter { tocada ->
    tasques = tasques.filter { it.id != tocada.id }   // llista nova
    adaptador.submitList(tasques)
}

binding.llista.layoutManager = LinearLayoutManager(this)
binding.llista.adapter = adaptador
adaptador.submitList(tasques)
```

## Errors habituals

- No posar `layoutManager`: la llista surt buida i l'app no es tanca; només surt un avís al Logcat.
- Posar `match_parent` com a alçada de la fila: cada element ocupa tota la pantalla.
- Passar `true` al final d'`inflate` dins `onCreateViewHolder`: l'app es tanca.
- Canviar la mateixa llista i tornar-la a passar a `submitList`: no es refresca. Passa-li una llista nova.
- Posar valors només en un cas (per exemple, un color si la tasca està feta) i no en l'altre: com que les files es reciclen, el color apareix on no toca.

## Per repassar

1. Per què un `RecyclerView` gasta menys memòria que un `LinearLayout` amb mil files?
2. Quin mètode omple les vistes amb les dades?
3. Per a què serveix el `LayoutManager`?
4. Quina diferència hi ha entre `areItemsTheSame` i `areContentsTheSame`?

<details>
<summary>Respostes</summary>

1. Només crea les files que es veuen i unes poques més, i les reaprofita.
2. `onBindViewHolder`.
3. Decideix com es col·loquen les files: en columna, en quadrícula, etc.
4. El primer diu si és el mateix element; el segon, si el seu contingut ha canviat.

</details>

## Fonts públiques

- [Crear llistes amb RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview)
- [Versions de la biblioteca](https://developer.android.com/jetpack/androidx/releases/recyclerview)
- [Presentació de Google: RecyclerView](https://goo.gle/3qIPcqP)
