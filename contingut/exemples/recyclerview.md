# Exemples: RecyclerView

Exercicis resolts amb Kotlin per mostrar una llista, pintar cada fila segons les dades i reaccionar quan se'n toca una.

> Exemples adaptats d'un recull públic d'exercicis de pràctica (l'enllaç és al final de la pàgina). Els enunciats estan redactats de nou, el codi s'ha revisat i els textos són en català. Encara no s'han provat a Android Studio.

## Com fer-los servir

És el tema amb més pes a la [prova pràctica](#/consulta/practica). Fes els exercicis en ordre: cada un reaprofita el codi de l'anterior.

| Exercici | Què practica | Prioritat |
| --- | --- | --- |
| Llista bàsica de sèries | `data class`, Adapter, ViewHolder, `layoutManager` | Molt alta |
| Colors i transparència per fila | `setTextColor`, `alpha`, els dos casos d'un `if` | Molt alta |
| Clic amb una interfície | Interfície que implementa l'Activity | Molt alta |
| Llista dins d'un Fragment amb detall | RecyclerView en un Fragment, `Bundle`, pila d'enrere | Alta |
| Clic amb una lambda | Funció `(Serie) -> Unit` com a paràmetre | Alta |

## Llista bàsica de sèries

Mostra una llista de sèries. Cada fila té el títol a dalt i, a sota, «Plataforma · N temporades».

<details>
<summary>Solució</summary>

Les dades, a `Serie.kt`:

```kotlin
data class Serie(
    val titol: String,
    val plataforma: String,
    val temporades: Int
)
```

La fila, a `res/layout/item_serie.xml`. L'alçada ha de ser `wrap_content`: amb `match_parent`, cada fila ocuparia tota la pantalla.

```xml preview
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:orientation="vertical"
    android:padding="16dp">

    <TextView
        android:id="@+id/tvTitol"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="@string/exemple_titol"
        android:textSize="18sp"
        android:textStyle="bold" />

    <TextView
        android:id="@+id/tvDetall"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="@string/exemple_detall" />
</LinearLayout>
```

```xml
<string name="exemple_titol">El far del nord</string>
<string name="exemple_detall">Plataforma A · 3 temporades</string>
<string name="detall_serie">%1$s · %2$d temporades</string>
```

El ViewHolder guarda les vistes d'una fila i sap omplir-les:

```kotlin
class SerieViewHolder(val binding: ItemSerieBinding) : RecyclerView.ViewHolder(binding.root) {

    fun bind(serie: Serie) {
        binding.tvTitol.text = serie.titol
        binding.tvDetall.text = binding.root.context.getString(
            R.string.detall_serie, serie.plataforma, serie.temporades
        )
    }
}
```

L'Adapter té els tres mètodes obligatoris:

```kotlin
class SerieAdapter(private val series: List<Serie>) : RecyclerView.Adapter<SerieViewHolder>() {

    // Crea una fila nova (només quan cal)
    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): SerieViewHolder {
        val binding = ItemSerieBinding.inflate(LayoutInflater.from(parent.context), parent, false)
        return SerieViewHolder(binding)
    }

    // Omple una fila (nova o reciclada) amb les dades de la posició
    override fun onBindViewHolder(holder: SerieViewHolder, position: Int) {
        holder.bind(series[position])
    }

    // Quantes files hi ha
    override fun getItemCount(): Int = series.size
}
```

L'Activity crea les dades i connecta la llista:

```kotlin
class SeriesActivity : AppCompatActivity() {

    private lateinit var binding: ActivitySeriesBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivitySeriesBinding.inflate(layoutInflater)
        setContentView(binding.root)

        val series = listOf(
            Serie("El far del nord", "Plataforma A", 3),
            Serie("Codi trencat", "Plataforma B", 4),
            Serie("Nits de vidre", "Plataforma A", 1),
            Serie("Marea alta", "Plataforma C", 7),
            Serie("Zona grisa", "Plataforma B", 2)
        )

        binding.rvSeries.layoutManager = LinearLayoutManager(this)   // sense això la llista surt buida
        binding.rvSeries.adapter = SerieAdapter(series)
    }
}
```

</details>

Tema relacionat: [RecyclerView](#/android/recyclerview)

## Colors i transparència per fila

Una llista de tasques. Cada tasca té títol, prioritat (alta, mitjana o baixa) i si està feta. El text de la prioritat surt en vermell, taronja o verd, i les tasques fetes es veuen mig transparents.

<details>
<summary>Solució</summary>

Amb una `enum class`, la prioritat només pot tenir valors vàlids:

```kotlin
enum class Prioritat { ALTA, MITJANA, BAIXA }

data class Tasca(
    val titol: String,
    val prioritat: Prioritat,
    val feta: Boolean
)
```

Els colors, a `colors.xml`:

```xml
<color name="prioritat_alta">#C62828</color>
<color name="prioritat_mitjana">#E65100</color>
<color name="prioritat_baixa">#2E7D32</color>
```

El ViewHolder:

```kotlin
class TascaViewHolder(val binding: ItemTascaBinding) : RecyclerView.ViewHolder(binding.root) {

    fun bind(tasca: Tasca) {
        val context = binding.root.context
        binding.tvTitol.text = tasca.titol

        val (text, color) = when (tasca.prioritat) {
            Prioritat.ALTA -> R.string.alta to R.color.prioritat_alta
            Prioritat.MITJANA -> R.string.mitjana to R.color.prioritat_mitjana
            Prioritat.BAIXA -> R.string.baixa to R.color.prioritat_baixa
        }
        binding.tvPrioritat.text = context.getString(text)
        binding.tvPrioritat.setTextColor(context.getColor(color))

        // Sempre els dos casos: la fila pot venir reciclada d'una tasca feta
        binding.root.alpha = if (tasca.feta) 0.5f else 1f
    }
}
```

L'Adapter i l'Activity són com a l'exercici anterior, canviant `Serie` per `Tasca`.

- Un `when` sobre una `enum` no necessita `else` si hi són tots els casos.
- `a to b` crea una parella (`Pair`) i `val (text, color) = ...` la desfà en dues variables.

</details>

Tema relacionat: [RecyclerView](#/android/recyclerview) · [Recursos](#/android/recursos)

## Clic amb una interfície

Fes que, en tocar una sèrie de la llista bàsica, un text a dalt de la pantalla digui quina s'ha triat i surti un `Toast`. L'Adapter no ha de saber què fa l'Activity: l'avisa a través d'una **interfície**.

<details>
<summary>Solució</summary>

La interfície, a `OnSerieClickListener.kt`:

```kotlin
interface OnSerieClickListener {
    fun onSerieClick(serie: Serie)
}
```

L'Adapter la rep i la crida en tocar una fila:

```kotlin
class SerieAdapter(
    private val series: List<Serie>,
    private val listener: OnSerieClickListener
) : RecyclerView.Adapter<SerieViewHolder>() {

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): SerieViewHolder {
        val binding = ItemSerieBinding.inflate(LayoutInflater.from(parent.context), parent, false)
        return SerieViewHolder(binding)
    }

    override fun onBindViewHolder(holder: SerieViewHolder, position: Int) {
        val serie = series[position]
        holder.bind(serie)
        holder.binding.root.setOnClickListener { listener.onSerieClick(serie) }
    }

    override fun getItemCount(): Int = series.size
}
```

L'Activity implementa la interfície i es passa a si mateixa amb `this`:

```kotlin
class SeriesActivity : AppCompatActivity(), OnSerieClickListener {

    private lateinit var binding: ActivitySeriesBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivitySeriesBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.rvSeries.layoutManager = LinearLayoutManager(this)
        binding.rvSeries.adapter = SerieAdapter(series(), this)
    }

    override fun onSerieClick(serie: Serie) {
        binding.tvTriada.text = getString(R.string.serie_triada, serie.titol, serie.temporades)
        Toast.makeText(this, getString(R.string.has_triat, serie.titol), Toast.LENGTH_SHORT).show()
    }

    private fun series() = listOf(
        Serie("El far del nord", "Plataforma A", 3),
        Serie("Codi trencat", "Plataforma B", 4)
    )
}
```

Si l'enunciat diu «sense lambda», aquesta és la solució que demanen.

</details>

Tema relacionat: [RecyclerView](#/android/recyclerview) · [Classes i objectes](#/kotlin/classes-objectes)

## Llista dins d'un Fragment amb detall

L'Activity només té un contenidor. Hi carrega un Fragment amb la llista de sèries. En tocar-ne una, es mostra un Fragment de detall amb el títol, la plataforma i les temporades, i un botó **Tornar** que torna a la llista.

<details>
<summary>Solució</summary>

L'Activity:

```kotlin
override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    binding = ActivityPrincipalBinding.inflate(layoutInflater)
    setContentView(binding.root)

    if (savedInstanceState == null) {
        supportFragmentManager.beginTransaction()
            .replace(R.id.contenidor, SeriesFragment())
            .commit()
    }
}
```

El Fragment de la llista implementa la interfície de l'exercici anterior:

```kotlin
class SeriesFragment : Fragment(), OnSerieClickListener {

    private var _binding: FragmentSeriesBinding? = null
    private val binding get() = _binding!!

    override fun onCreateView(inflater: LayoutInflater, container: ViewGroup?, savedInstanceState: Bundle?): View {
        _binding = FragmentSeriesBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        binding.rvSeries.layoutManager = LinearLayoutManager(requireContext())
        binding.rvSeries.adapter = SerieAdapter(series(), this)
    }

    override fun onSerieClick(serie: Serie) {
        val detall = DetallSerieFragment()
        detall.arguments = Bundle().apply {
            putString("titol", serie.titol)
            putString("plataforma", serie.plataforma)
            putInt("temporades", serie.temporades)
        }
        parentFragmentManager.beginTransaction()
            .replace(R.id.contenidor, detall)
            .addToBackStack(null)            // perquè Enrere torni a la llista
            .commit()
    }

    private fun series() = listOf(
        Serie("El far del nord", "Plataforma A", 3),
        Serie("Codi trencat", "Plataforma B", 4)
    )

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
```

El Fragment de detall, dins d'`onViewCreated`:

```kotlin
binding.tvTitol.text = arguments?.getString("titol") ?: ""
binding.tvPlataforma.text = arguments?.getString("plataforma") ?: ""
binding.tvTemporades.text = getString(R.string.n_temporades, arguments?.getInt("temporades") ?: 0)

binding.btnTornar.setOnClickListener { parentFragmentManager.popBackStack() }
```

- Dins d'un Fragment, el `LinearLayoutManager` vol `requireContext()`, no `this`.
- Si vols que el Fragment sigui independent de l'origen de les dades, passa-li la llista amb `arguments` o un ViewModel.

</details>

Tema relacionat: [Fragments](#/android/fragments) · [RecyclerView](#/android/recyclerview)

## Clic amb una lambda

Fes el mateix que al clic amb interfície, però l'Adapter rep una **funció** que s'executa en tocar una fila.

<details>
<summary>Solució</summary>

```kotlin
class SerieAdapter(
    private val series: List<Serie>,
    private val onClick: (Serie) -> Unit       // una funció que rep una Serie i no torna res
) : RecyclerView.Adapter<SerieViewHolder>() {

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): SerieViewHolder {
        val binding = ItemSerieBinding.inflate(LayoutInflater.from(parent.context), parent, false)
        return SerieViewHolder(binding)
    }

    override fun onBindViewHolder(holder: SerieViewHolder, position: Int) {
        val serie = series[position]
        holder.bind(serie)
        holder.binding.root.setOnClickListener { onClick(serie) }
    }

    override fun getItemCount(): Int = series.size
}
```

A l'Activity, la lambda va fora dels parèntesis perquè és l'últim paràmetre:

```kotlin
binding.rvSeries.adapter = SerieAdapter(series) { serie ->
    binding.tvTriada.text = getString(R.string.serie_triada, serie.titol, serie.temporades)
}
```

| | Interfície | Lambda |
| --- | --- | --- |
| Codi | Més llarg: un fitxer més | Més curt |
| Diverses accions (clic, clic llarg...) | Un mètode per a cada una | Una lambda per a cada una |
| Quan la demanen | «Fes-ho amb una interfície» | Si no diuen res |

</details>

Tema relacionat: [Funcions](#/kotlin/funcions)

## Errors habituals

- **Oblidar el `layoutManager`**: la llista surt buida i no hi ha cap error al Logcat.
- **Fila amb `layout_height="match_parent"`**: cada fila ocupa tota la pantalla.
- **Un sol cas en un `if` visual**: si només poses `alpha = 0.5f` quan està feta, en fer scroll altres files surten transparents per culpa del reciclatge.
- **Falta un dels tres mètodes de l'Adapter**: no compila.
- **Posar el `setOnClickListener` a `onCreateViewHolder` fent servir `series[position]`**: allà encara no hi ha posició. Fes-ho a `onBindViewHolder`.

## Per repassar

1. Quins tres mètodes ha d'implementar un `RecyclerView.Adapter`?
2. Per què cal posar sempre els dos casos quan canvies un color o l'`alpha` a `bind`?
3. Com passa l'Activity a l'Adapter el seu listener si implementa la interfície?
4. Què vol dir el tipus `(Serie) -> Unit`?

<details>
<summary>Respostes</summary>

1. `onCreateViewHolder`, `onBindViewHolder` i `getItemCount`.
2. Perquè les files es reciclen: una fila pot conservar el color de la dada que mostrava abans.
3. Amb `this`: `SerieAdapter(series, this)`.
4. Una funció que rep una `Serie` i no torna cap valor.

</details>

## Fonts públiques

- [Recull públic d'exercicis d'Android (origen dels exemples)](https://github.com/Llucfuez/EjerciciosAndroid)
- [Crear llistes dinàmiques amb RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview)
- [RecyclerView.Adapter](https://developer.android.com/reference/androidx/recyclerview/widget/RecyclerView.Adapter)
- [Interfícies en Kotlin](https://kotlinlang.org/docs/interfaces.html#implementing-interfaces)
- [Lambdes en Kotlin](https://kotlinlang.org/docs/lambdas.html)
