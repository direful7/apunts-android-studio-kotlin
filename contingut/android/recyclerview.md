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

Una manera de recordar-ho: el `RecyclerView` és la prestatgeria, l'`Adapter` sap quins productes hi ha, cada `ViewHolder` és la fitxa d'un producte i el `LayoutManager` decideix com es col·loquen les fitxes.

Els passos, sempre en aquest ordre:

1. Una `data class` amb les dades d'un element.
2. El layout d'**una** fila (`item_...xml`), amb un `id` a cada vista que canvia segons la dada i sense `android:text`.
3. El `RecyclerView` al layout de la pantalla.
4. El `ViewHolder` i l'`Adapter`.
5. A l'Activity, després de `setContentView`: `layoutManager` i `adapter`. Si en falta un, la llista surt buida.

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

```xml preview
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

## El ViewHolder en un fitxer a part

A classe el `ViewHolder` sol anar en un fitxer propi, amb una funció `bind()` que pinta una dada. L'adaptador només crida `bind`. El resultat és el mateix que a l'exemple anterior; tria la forma que prefereixis.

```kotlin
import androidx.recyclerview.widget.RecyclerView
// Android Studio t'afegirà l'import d'ItemTascaBinding

// TascaViewHolder.kt
class TascaViewHolder(
    val binding: ItemTascaBinding   // sense private: l'adaptador hi accedeix
) : RecyclerView.ViewHolder(binding.root) {

    fun bind(tasca: Tasca) {
        binding.textTitol.text = tasca.titol
        binding.textDetall.text = tasca.detall
    }
}
```

A l'adaptador, `RecyclerView.Adapter<TascaViewHolder>()` i:

```kotlin
override fun onBindViewHolder(holder: TascaViewHolder, position: Int) {
    val tasca = tasques[position]
    holder.bind(tasca)
    holder.itemView.setOnClickListener { onClic(tasca) }
}
```

Si el clic s'escriu amb `holder.binding.root`, el `binding` del ViewHolder no pot ser `private`. `holder.itemView` és el mateix i funciona sempre.

## El clic amb una interfície

En lloc d'una lambda, l'adaptador pot rebre un objecte que implementa una **interfície**. Normalment és la mateixa Activity (o el Fragment), que es passa a si mateixa amb `this`.

```kotlin
// OnTascaClicListener.kt
interface OnTascaClicListener {
    fun onTascaClic(tasca: Tasca)
}

// A l'adaptador: rep el listener en lloc de la lambda
class TascaAdapter(
    private val tasques: List<Tasca>,
    private val listener: OnTascaClicListener
) : RecyclerView.Adapter<TascaViewHolder>() {
    // onCreateViewHolder i getItemCount, igual que abans

    override fun onBindViewHolder(holder: TascaViewHolder, position: Int) {
        val tasca = tasques[position]
        holder.bind(tasca)
        holder.itemView.setOnClickListener { listener.onTascaClic(tasca) }
    }
}
```

```kotlin
class MainActivity : AppCompatActivity(), OnTascaClicListener {
    // ... a onCreate:
    // binding.llista.adapter = TascaAdapter(tasques, this)

    override fun onTascaClic(tasca: Tasca) {
        Toast.makeText(this, tasca.titol, Toast.LENGTH_SHORT).show()
    }
}
```

El `override fun` ha de tenir exactament el nom i els paràmetres de la interfície.

## La llista dins d'un Fragment

L'adaptador, el ViewHolder, les dades i la fila no canvien. El que canvia:

| | Activity | [Fragment](#/android/fragments) |
| --- | --- | --- |
| On es configura | `onCreate` | `onViewCreated`, quan el binding ja existeix |
| Context | `this` | `requireContext()` |
| Canviar de pantalla en tocar | `supportFragmentManager` | `parentFragmentManager` |

```kotlin
override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
    super.onViewCreated(view, savedInstanceState)
    binding.llista.layoutManager = LinearLayoutManager(requireContext())
    binding.llista.adapter = TascaAdapter(tasques) { tasca ->
        // Obrir el detall i passar-li la dada amb arguments
        val detall = DetallFragment().apply {
            arguments = Bundle().apply { putInt("id", tasca.id) }
        }
        parentFragmentManager.beginTransaction()
            .replace(R.id.contenidor, detall)
            .addToBackStack(null)
            .commit()
    }
}
```

## Aspecte diferent segons la dada

Si una fila s'ha de veure diferent segons la dada (un color, una transparència), es decideix a `bind()` o a `onBindViewHolder`. Com que les files es reciclen, **posa sempre els dos casos**: si només canvies l'aspecte quan es compleix la condició, una fila reciclada arrossega l'aspecte de la dada anterior.

Suposa que `Tasca` té també `prioritat: String` i `feta: Boolean`, i que la fila té un `textPrioritat`. A `res/values/colors.xml`:

```xml
<color name="prioritat_alta">#C62828</color>
<color name="prioritat_mitjana">#EF6C00</color>
<color name="prioritat_baixa">#2E7D32</color>
```

```kotlin
import androidx.core.content.ContextCompat

fun bind(tasca: Tasca) {
    val context = binding.root.context   // el context dins d'un ViewHolder
    binding.textTitol.text = tasca.titol
    binding.textPrioritat.text = tasca.prioritat

    val color = when (tasca.prioritat) {
        "Alta" -> R.color.prioritat_alta
        "Mitjana" -> R.color.prioritat_mitjana
        else -> R.color.prioritat_baixa
    }
    binding.textPrioritat.setTextColor(ContextCompat.getColor(context, color))

    binding.root.alpha = if (tasca.feta) 0.5f else 1f   // els dos casos
}
```

Els colors van a `colors.xml`, no escrits al codi.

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

- No posar `layoutManager` o `adapter`, o que `getItemCount` torni 0: la llista surt buida i l'app no es tanca; només surt un avís al Logcat.
- Posar `wrap_content` com a alçada del `RecyclerView` a la pantalla: pot no desplaçar-se bé. Fes servir `match_parent` o `0dp` amb restriccions.
- Posar el `setOnClickListener` a `onCreateViewHolder`: encara no saps quina dada té la fila. Va a `onBindViewHolder`.
- Configurar la llista a `onCreate` d'un Fragment: la vista encara no existeix.
- Canviar el nom d'un `id` a l'XML i no al codi: *Unresolved reference*. El binding de `item_x.xml` és `ItemXBinding`.
- Deixar sense vista a la fila un camp de la `data class` que s'ha de mostrar: no es veurà.
- Posar `match_parent` com a alçada de la fila: cada element ocupa tota la pantalla.
- Passar `true` al final d'`inflate` dins `onCreateViewHolder`: l'app es tanca.
- Canviar la mateixa llista i tornar-la a passar a `submitList`: no es refresca. Passa-li una llista nova.
- Posar valors només en un cas (per exemple, un color si la tasca està feta) i no en l'altre: com que les files es reciclen, el color apareix on no toca.

## Per repassar

1. Per què un `RecyclerView` gasta menys memòria que un `LinearLayout` amb mil files?
2. Quin mètode omple les vistes amb les dades?
3. Per a què serveix el `LayoutManager`?
4. Quina diferència hi ha entre `areItemsTheSame` i `areContentsTheSame`?
5. On es configura un `RecyclerView` dins d'un Fragment?
6. Per què cal posar `alpha = 1f` a les tasques no fetes?

<details>
<summary>Respostes</summary>

1. Només crea les files que es veuen i unes poques més, i les reaprofita.
2. `onBindViewHolder`.
3. Decideix com es col·loquen les files: en columna, en quadrícula, etc.
4. El primer diu si és el mateix element; el segon, si el seu contingut ha canviat.
5. A `onViewCreated`, amb `requireContext()` com a context.
6. Perquè les files es reciclen: una fila que abans era d'una tasca feta conservaria la transparència.

</details>

## Fonts públiques

- [Crear llistes amb RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview)
- [Versions de la biblioteca](https://developer.android.com/jetpack/androidx/releases/recyclerview)
- [Presentació de Google: RecyclerView](https://goo.gle/3qIPcqP)
