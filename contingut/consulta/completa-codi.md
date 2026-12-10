# Completa el codi

Deu exercicis per omplir buits en codi Kotlin i XML d'Android, de layouts a RecyclerView.

## Com fer servir aquesta pàgina

- Escriu als requadres el que hi falta i prem **Comprova** (o la tecla Retorn).
- Els buits correctes es posen en verd i els incorrectes, en vermell. Pots corregir-los i tornar a comprovar.
- Si t'encalles, **Mostra la solució** omple els buits que falten (en blau).
- Els espais no compten, però les majúscules sí: `match_parent` no és el mateix que `Match_Parent`.
- Quan acabes un exercici s'obre l'explicació, amb l'enllaç al tema dels apunts i a la documentació oficial d'on surt.
- A baix de tot tens el recompte d'encerts. Un exercici compta com a encertat si el primer cop que el comproves tot està bé.

## Layouts

**1. Una pantalla amb els elements un sota l'altre, que ocupa tota la pantalla. El text ha de ser tan ample com el seu contingut.**

```xml fill
<LinearLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="[[match_parent]]"
    android:layout_height="match_parent"
    android:orientation="[[vertical]]"
    android:padding="16dp">

    <TextView
        android:layout_width="[[wrap_content]]"
        android:layout_height="wrap_content"
        android:text="@string/salutacio" />

</LinearLayout>
```

<details>
<summary>Explicació</summary>

`match_parent` agafa la mida del pare i `wrap_content` s'ajusta al contingut. `orientation="vertical"` posa els fills en columna; sense aquest atribut, un `LinearLayout` és horitzontal.

Font: [Layouts amb XML › Atributs comuns](#/android/layouts-xml?h=atributs-comuns), [Layouts amb XML › LinearLayout](#/android/layouts-xml?h=linearlayout) · [Android Developers: LinearLayout](https://developer.android.com/develop/ui/views/layout/linear)

</details>

**2. En una fila horitzontal, el text ha d'ocupar tot l'espai que sobra i la icona ha de quedar a la dreta.**

```xml fill
<LinearLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:orientation="horizontal">

    <TextView
        android:layout_width="[[0dp]]"
        android:layout_height="wrap_content"
        android:[[layout_weight]]="1"
        android:text="@string/titol" />

    <ImageView
        android:layout_width="24dp"
        android:layout_height="24dp"
        android:src="@drawable/ic_estrella"
        android:contentDescription="@string/preferit" />

</LinearLayout>
```

<details>
<summary>Explicació</summary>

Amb `layout_weight`, l'espai que sobra es reparteix entre els fills que tenen pes. Es posa l'amplada a `0dp` perquè la mida la decideixi només el pes. Amb `match_parent`, el text ocuparia tota la fila i la icona quedaria fora.

Font: [Layouts amb XML › LinearLayout](#/android/layouts-xml?h=linearlayout) · [Android Developers: LinearLayout](https://developer.android.com/develop/ui/views/layout/linear)

</details>

**3. Dins d'un `ConstraintLayout`, el botó ha de quedar centrat en horitzontal i enganxat a baix de tot.**

```xml fill
<Button
    android:id="@+id/botoEnviar"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="@string/enviar"
    app:layout_constraintStart_toStartOf="[[parent]]"
    app:layout_constraint[[End_toEndOf]]="parent"
    app:layout_constraint[[Bottom_toBottomOf]]="parent" />
```

<details>
<summary>Explicació</summary>

Per centrar en horitzontal calen dues restriccions, una a cada costat: l'inici a l'inici del pare i el final al final del pare. `Bottom_toBottomOf="parent"` enganxa la part de baix del botó a la part de baix del pare.

Font: [Layouts amb XML › ConstraintLayout](#/android/layouts-xml?h=constraintlayout) · [Android Developers: ConstraintLayout](https://developer.android.com/develop/ui/views/layout/constraint-layout)

</details>

## Recursos, temes i estils

**4. Fes servir el text `benvinguda` i el color `principal` des del layout, amb la mida de lletra adequada.**

```xml fill
<!-- res/values/strings.xml -->
<resources>
    <string name="benvinguda">Hola de nou!</string>
</resources>

<!-- res/layout/activity_main.xml -->
<TextView
    android:id="@+id/textBenvinguda"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="[[@string/benvinguda]]"
    android:textColor="[[@color/principal]]"
    android:textSize="18[[sp]]" />
```

<details>
<summary>Explicació</summary>

Des d'un XML, un recurs s'escriu sempre `@tipus/nom`. La mida del text va en `sp` perquè respecta la mida de lletra que l'usuari ha triat. Des de Kotlin seria `getString(R.string.benvinguda)`: `R.string.benvinguda` sol és només un número.

Font: [Recursos › Noms i accés](#/android/recursos?h=noms-i-acces), [Layouts amb XML › Mides i unitats](#/android/layouts-xml?h=mides-i-unitats) · [Android Developers: String resources](https://developer.android.com/guide/topics/resources/string-resource)

</details>

**5. El tema de l'app no ha de posar barra superior, perquè la pantalla en té una de pròpia (`MaterialToolbar`). Fes que tota l'app el faci servir.**

```xml fill
<!-- res/values/themes.xml -->
<style name="Theme.LesMevesNotes" parent="Theme.Material3.DayNight.[[NoActionBar]]">
    <item name="[[colorPrimary]]">@color/principal</item>
</style>

<!-- AndroidManifest.xml -->
<application
    android:icon="@mipmap/ic_launcher"
    android:label="@string/app_name"
    android:[[theme]]="[[@style/Theme.LesMevesNotes]]">
```

<details>
<summary>Explicació</summary>

El tema s'activa a l'`AndroidManifest.xml` amb `android:theme`, i s'hi fa referència com a qualsevol recurs, `@style/nom`. `colorPrimary` és el color principal que fan servir els components. Si el tema ja dibuixa una barra i després crides `setSupportActionBar(barra)` amb la teva, l'app es tanca: per això el pare ha d'acabar en `NoActionBar`.

Font: [Temes i estils › On s'activa el tema](#/android/temes-estils?h=on-s-activa-el-tema), [Temes i estils › Barra superior pròpia (Toolbar)](#/android/temes-estils?h=barra-superior-propia-toolbar) · [Android Developers: App bar](https://developer.android.com/develop/ui/views/components/appbar/setting-up)

</details>

## Activities

**6. Amb view binding, en tocar el botó ha de sortir un avís curt.**

```kotlin fill
class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.[[inflate]](layoutInflater)
        setContentView(binding.[[root]])

        binding.botoSaludar.[[setOnClickListener]] {
            Toast.makeText(this, "Hola!", Toast.LENGTH_SHORT).[[show]]()
        }
    }
}
```

<details>
<summary>Explicació</summary>

`inflate` crea les vistes a partir de l'XML i `binding.root` n'és l'arrel, que és el que es passa a `setContentView`. Un `Toast` sense `.show()` es crea però no es veu mai.

Font: [View binding › En una Activity](#/android/view-binding?h=en-una-activity), [Components › Toast](#/android/components?h=toast) · [Android Developers: View binding](https://developer.android.com/topic/libraries/view-binding)

</details>

**7. Obre la pantalla de detall i passa-li el nom del producte.**

```kotlin fill
// MainActivity
val intent = Intent(this, [[DetallActivity::class.java]])
intent.[[putExtra]]("producte", "Llibreta")
[[startActivity]](intent)

// DetallActivity, a onCreate
val producte = intent.[[getStringExtra]]("producte").orEmpty()
```

<details>
<summary>Explicació</summary>

És un **Intent explícit**: diu quina classe s'obre. Les dades viatgen com a *extras*, i la clau (`"producte"`) ha de ser la mateixa als dos llocs. A la pantalla de destinació, `intent` és l'Intent que l'ha obert.

Font: [Navegació › Intent explícit](#/android/navegacio?h=intent-explicit) · [Android Developers: Intents i filtres](https://developer.android.com/guide/components/intents-filters)

</details>

## Fragments

**8. Infla el layout del Fragment i configura les vistes quan ja existeixen.**

```kotlin fill
class LlistaFragment : Fragment() {

    private var _binding: FragmentLlistaBinding? = null
    private val binding get() = _binding!!

    override fun [[onCreateView]](
        inflater: LayoutInflater, container: ViewGroup?, savedInstanceState: Bundle?
    ): View {
        _binding = FragmentLlistaBinding.inflate(inflater, container, [[false]])
        return binding.root
    }

    override fun [[onViewCreated]](view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        binding.textTitol.text = getString(R.string.titol_llista)
    }

    override fun [[onDestroyView]]() {
        super.onDestroyView()
        _binding = null
    }
}
```

<details>
<summary>Explicació</summary>

`onCreateView` només infla i retorna la vista; el `false` vol dir que el Fragment encara no s'afegeix al contenidor, perquè ja ho fa el sistema. A `onViewCreated` la vista ja existeix. El binding s'allibera a `onDestroyView`, perquè la vista d'un Fragment pot morir abans que el Fragment.

Font: [Fragments › Cicle de vida: dues vides](#/android/fragments?h=cicle-de-vida-dues-vides), [View binding › En un Fragment](#/android/view-binding?h=en-un-fragment) · [Android Developers: Cicle de vida del Fragment](https://developer.android.com/guide/fragments/lifecycle)

</details>

**9. Des d'un Fragment, canvia al Fragment de detall i fes que el botó Enrere torni a la llista.**

```kotlin fill
[[parentFragmentManager]].beginTransaction()
    .[[replace]](R.id.contenidor, DetallFragment())
    .[[addToBackStack]](null)
    .[[commit]]()
```

<details>
<summary>Explicació</summary>

Dins d'un Fragment, `parentFragmentManager` és el gestor de l'Activity que el conté (a l'Activity mateixa seria `supportFragmentManager`). `replace` posa el Fragment nou al contenidor, `addToBackStack` desa el pas perquè Enrere hi torni, i sense `commit()` no passa res.

Font: [Fragments › Transaccions: canviar de Fragment](#/android/fragments?h=transaccions-canviar-de-fragment), [Fragments › La pila d'enrere](#/android/fragments?h=la-pila-d-enrere) · [Android Developers: FragmentManager](https://developer.android.com/guide/fragments/fragmentmanager)

</details>

## RecyclerView

**10. Completa l'adaptador i connecta'l a la llista.**

```kotlin fill
class TascaAdapter(
    private val tasques: List<Tasca>
) : RecyclerView.Adapter<TascaAdapter.TascaViewHolder>() {

    class TascaViewHolder(val binding: ItemTascaBinding) :
        RecyclerView.ViewHolder(binding.root)

    override fun [[onCreateViewHolder]](parent: ViewGroup, viewType: Int): TascaViewHolder {
        val inflater = LayoutInflater.from(parent.context)
        return TascaViewHolder(ItemTascaBinding.inflate(inflater, parent, false))
    }

    override fun [[onBindViewHolder]](holder: TascaViewHolder, position: Int) {
        holder.binding.textTitol.text = tasques[[[position]]].titol
    }

    override fun getItemCount(): Int = tasques.[[size]]
}

// MainActivity, a onCreate
binding.llista.[[layoutManager]] = LinearLayoutManager(this)
binding.llista.adapter = TascaAdapter(tasques)
```

<details>
<summary>Explicació</summary>

`onCreateViewHolder` crea una fila nova i `onBindViewHolder` l'omple amb l'element de la posició `position`. `getItemCount` diu quantes files hi ha. Sense `layoutManager`, la llista surt buida i no hi ha cap error.

Font: [RecyclerView › L'adaptador: TascaAdapter.kt](#/android/recyclerview?h=l-adaptador-tascaadapter-kt), [RecyclerView › La configuració: MainActivity.kt](#/android/recyclerview?h=la-configuracio-mainactivity-kt) · [Android Developers: RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview)

</details>

Per practicar la teoria amb opcions, ves a les [Preguntes tipus test](#/consulta/test).
