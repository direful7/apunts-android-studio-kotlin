# Exemples: Fragments

Exercicis resolts amb Kotlin per mostrar Fragments, canviar-los, tornar enrere i passar-los dades.

> Exemples adaptats d'un recull públic d'exercicis de pràctica (l'enllaç és al final de la pàgina). Els enunciats estan redactats de nou, el codi s'ha revisat i els textos són en català. Encara no s'han provat a Android Studio.

## Com fer-los servir

Comença per l'esquelet: tots els Fragments d'aquesta pàgina el repeteixen. Després fes els exercicis en ordre de **prioritat per a la prova pràctica**:

| Exercici | Què practica | Prioritat |
| --- | --- | --- |
| Biblioteca: llista, alta i detall | Menú, tres Fragments, dades de l'Activity al detall | Molt alta |
| Passar dades a un Fragment | `arguments`, `Bundle`, `newInstance` | Molt alta |
| Anar endavant i tornar | `addToBackStack`, `popBackStack` | Alta |
| Canviar de Fragment amb botons | `replace`, `savedInstanceState == null` | Alta |
| Menú que canvia de Fragment | Toolbar, `onOptionsItemSelected`, títol | Alta |
| Comanda amb resum | `Spinner`, `RadioGroup`, `Bundle` | Alta |
| Fragment fix al layout | `FragmentContainerView` amb `android:name` | Mitjana |

## Esquelet d'un Fragment amb binding

### Què fa l'exemple

És el model que copiaràs a cada Fragment: crea la vista a `onCreateView`, hi posa el codi a `onViewCreated` i allibera el binding a `onDestroyView`.

```kotlin
class IniciFragment : Fragment() {

    private var _binding: FragmentIniciBinding? = null
    private val binding get() = _binding!!          // només és vàlid entre onCreateView i onDestroyView

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentIniciBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        // Aquí van els clics i el codi que fa servir les vistes
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null                               // evita guardar una vista que ja no existeix
    }
}
```

- Dins d'un Fragment, on una Activity posaria `this` com a context, posa `requireContext()`.
- L'Activity amfitriona té un `FragmentContainerView` amb `android:id="@+id/contenidor"`.

## Biblioteca: llista, alta i detall

Una app amb una Activity, una Toolbar i tres Fragments. **Inici** té un botó **Afegir llibre**. **Alta** demana títol, pàgines i gènere (`Spinner`) i, si falta el títol o les pàgines, avisa amb un `Toast`. En desar, es mostra **Detall** amb les dades i un botó **Tornar**. El menú té les opcions **Inici** i **Afegir**.

<details>
<summary>Solució</summary>

L'Activity fa de centre: carrega el primer Fragment, respon al menú i sap obrir el detall.

```kotlin
class BibliotecaActivity : AppCompatActivity() {

    private lateinit var binding: ActivityBibliotecaBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityBibliotecaBinding.inflate(layoutInflater)
        setContentView(binding.root)
        setSupportActionBar(binding.toolbar)

        if (savedInstanceState == null) {           // si no, en girar se'n posaria un altre a sobre
            mostra(IniciFragment(), false)
        }
    }

    fun mostra(fragment: Fragment, enrere: Boolean = true) {
        val transaccio = supportFragmentManager.beginTransaction()
            .setReorderingAllowed(true)
            .replace(R.id.contenidor, fragment)
        if (enrere) transaccio.addToBackStack(null)
        transaccio.commit()
    }

    fun mostraDetall(titol: String, pagines: Int, genere: String) {
        mostra(DetallLlibreFragment.newInstance(titol, pagines, genere))
    }

    override fun onCreateOptionsMenu(menu: Menu): Boolean {
        menuInflater.inflate(R.menu.menu_biblioteca, menu)
        return true
    }

    override fun onOptionsItemSelected(item: MenuItem): Boolean {
        return when (item.itemId) {
            R.id.accioInici -> { mostra(IniciFragment(), false); true }
            R.id.accioAfegir -> { mostra(AltaFragment()); true }
            else -> super.onOptionsItemSelected(item)
        }
    }
}
```

`IniciFragment`, dins d'`onViewCreated`:

```kotlin
binding.btnAfegir.setOnClickListener {
    (requireActivity() as BibliotecaActivity).mostra(AltaFragment())
}
```

`AltaFragment`, dins d'`onViewCreated`:

```kotlin
binding.btnDesar.setOnClickListener {
    val titol = binding.etTitol.text.toString()
    val pagines = binding.etPagines.text.toString().toIntOrNull()
    val genere = binding.spGenere.selectedItem.toString()

    when {
        titol.isBlank() ->
            Toast.makeText(requireContext(), R.string.escriu_titol, Toast.LENGTH_SHORT).show()
        pagines == null ->
            Toast.makeText(requireContext(), R.string.escriu_pagines, Toast.LENGTH_SHORT).show()
        else ->
            (requireActivity() as BibliotecaActivity).mostraDetall(titol, pagines, genere)
    }
}
```

`DetallLlibreFragment` rep les dades amb `arguments`:

```kotlin
class DetallLlibreFragment : Fragment() {

    private var _binding: FragmentDetallLlibreBinding? = null
    private val binding get() = _binding!!

    override fun onCreateView(inflater: LayoutInflater, container: ViewGroup?, savedInstanceState: Bundle?): View {
        _binding = FragmentDetallLlibreBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        val titol = requireArguments().getString(ARG_TITOL) ?: ""
        val pagines = requireArguments().getInt(ARG_PAGINES)
        val genere = requireArguments().getString(ARG_GENERE) ?: ""
        binding.tvDetall.text = getString(R.string.detall_llibre, titol, genere, pagines)

        binding.btnTornar.setOnClickListener { parentFragmentManager.popBackStack() }
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }

    companion object {
        private const val ARG_TITOL = "titol"
        private const val ARG_PAGINES = "pagines"
        private const val ARG_GENERE = "genere"

        fun newInstance(titol: String, pagines: Int, genere: String) = DetallLlibreFragment().apply {
            arguments = Bundle().apply {
                putString(ARG_TITOL, titol)
                putInt(ARG_PAGINES, pagines)
                putString(ARG_GENERE, genere)
            }
        }
    }
}
```

Amb `<string name="detall_llibre">%1$s (%2$s), %3$d pàgines</string>`.

- Fer `requireActivity() as BibliotecaActivity` és la manera més curta d'avisar l'Activity. És correcte en un examen, però lliga el Fragment a aquesta Activity. Si demanen una **interfície**, mira el clic de la pàgina de [RecyclerView](#/exemples/recyclerview).

</details>

Tema relacionat: [Fragments](#/android/fragments) · [Menús](#/android/menus)

## Passar dades a un Fragment

Un primer Fragment demana nom i edat. Si falta algun camp, avisa. Si no, obre un segon Fragment que mostra «Nom, N anys» i té un botó per tornar.

<details>
<summary>Solució</summary>

```kotlin
// Fragment que envia (dins d'onViewCreated)
binding.btnEnviar.setOnClickListener {
    val nom = binding.etNom.text.toString()
    val edat = binding.etEdat.text.toString().toIntOrNull()

    if (nom.isBlank() || edat == null) {
        Toast.makeText(requireContext(), R.string.omple_camps, Toast.LENGTH_SHORT).show()
    } else {
        val resum = ResumFragment()
        resum.arguments = Bundle().apply {
            putString("nom", nom)
            putInt("edat", edat)
        }

        parentFragmentManager.beginTransaction()
            .replace(R.id.contenidor, resum)
            .addToBackStack(null)
            .commit()
    }
}
```

```kotlin
// Fragment que rep (dins d'onViewCreated)
val nom = arguments?.getString("nom") ?: ""
val edat = arguments?.getInt("edat") ?: 0
binding.tvResum.text = getString(R.string.resum_persona, nom, edat)

binding.btnTornar.setOnClickListener { parentFragmentManager.popBackStack() }
```

- En Kotlin, el «o» lògic és `||`. `or` també compila, però avalua sempre els dos costats i no és el que s'espera.
- Les dades es posen a `arguments` **abans** de fer la transacció. No es passen pel constructor: Android pot tornar a crear el Fragment sense paràmetres.

</details>

Tema relacionat: [Fragments](#/android/fragments)

## Anar endavant i tornar

Dos Fragments. El primer té un botó **Següent** que mostra el segon. El segon té un botó **Tornar**. El botó Enrere del sistema també ha de tornar al primer, i no tancar l'app.

<details>
<summary>Solució</summary>

```kotlin
// Primer Fragment
binding.btnSeguent.setOnClickListener {
    parentFragmentManager.beginTransaction()
        .setReorderingAllowed(true)
        .replace(R.id.contenidor, SegonFragment())
        .addToBackStack(null)          // guarda el canvi per poder-lo desfer
        .commit()
}
```

```kotlin
// Segon Fragment
binding.btnTornar.setOnClickListener {
    parentFragmentManager.popBackStack()   // desfà l'última transacció guardada
}
```

Sense `addToBackStack`, el botó Enrere tanca l'Activity i `popBackStack` no fa res.

</details>

Tema relacionat: [Fragments](#/android/fragments)

## Canviar de Fragment amb botons

Una Activity amb dos botons, **A** i **B**, i un contenidor a sota. En obrir-se mostra el Fragment A. Cada botó posa el seu Fragment al contenidor.

<details>
<summary>Solució</summary>

```kotlin
class CanviActivity : AppCompatActivity() {

    private lateinit var binding: ActivityCanviBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityCanviBinding.inflate(layoutInflater)
        setContentView(binding.root)

        if (savedInstanceState == null) {
            posa(AFragment())
        }

        binding.btnA.setOnClickListener { posa(AFragment()) }
        binding.btnB.setOnClickListener { posa(BFragment()) }
    }

    private fun posa(fragment: Fragment) {
        supportFragmentManager.beginTransaction()
            .replace(R.id.contenidor, fragment)
            .commit()
    }
}
```

- A l'Activity es fa servir `supportFragmentManager`; dins d'un Fragment, `parentFragmentManager`.
- `replace` treu el que hi hagi al contenidor i posa el nou. `add` el posaria a sobre.

</details>

Tema relacionat: [Fragments](#/android/fragments)

## Menú que canvia de Fragment

Una Activity amb Toolbar i dos Fragments, **Inici** i **Ajustos**. El menú permet triar-ne un i el títol de la barra canvia. Ajustos té un `Switch` «Estalvi de bateria» i un botó **Desar** que mostra un `Toast` segons l'estat.

<details>
<summary>Solució</summary>

```kotlin
// A l'Activity
override fun onOptionsItemSelected(item: MenuItem): Boolean {
    return when (item.itemId) {
        R.id.accioInici -> {
            posa(IniciFragment())
            binding.toolbar.title = getString(R.string.inici)
            true
        }
        R.id.accioAjustos -> {
            posa(AjustosFragment())
            binding.toolbar.title = getString(R.string.ajustos)
            true
        }
        else -> super.onOptionsItemSelected(item)
    }
}
```

```kotlin
// AjustosFragment, dins d'onViewCreated
binding.btnDesar.setOnClickListener {
    val missatge = if (binding.swEstalvi.isChecked) R.string.estalvi_activat else R.string.estalvi_desactivat
    Toast.makeText(requireContext(), missatge, Toast.LENGTH_SHORT).show()
}
```

Fes `posa` igual que a l'exercici anterior.

</details>

Tema relacionat: [Menús](#/android/menus)

## Comanda amb resum

Un Fragment de comanda: nom, producte (`Spinner`) i mida (`RadioGroup` amb Petita, Mitjana i Gran). Si falta el nom o la mida, avisa. Si no, obre un Fragment de resum amb un botó **Nova comanda** que torna enrere.

<details>
<summary>Solució</summary>

```kotlin
// Fragment de la comanda
binding.btnDemanar.setOnClickListener {
    val nom = binding.etNom.text.toString()
    val producte = binding.spProducte.selectedItem.toString()
    val idMida = binding.rgMida.checkedRadioButtonId

    if (nom.isBlank()) {
        Toast.makeText(requireContext(), R.string.falta_nom, Toast.LENGTH_SHORT).show()
    } else if (idMida == -1) {
        Toast.makeText(requireContext(), R.string.falta_mida, Toast.LENGTH_SHORT).show()
    } else {
        // Es passa el text del RadioButton, no el seu id
        val mida = binding.root.findViewById<RadioButton>(idMida).text.toString()

        val resum = ResumComandaFragment()
        resum.arguments = Bundle().apply {
            putString("nom", nom)
            putString("producte", producte)
            putString("mida", mida)
        }
        parentFragmentManager.beginTransaction()
            .replace(R.id.contenidor, resum)
            .addToBackStack(null)
            .commit()
    }
}
```

```kotlin
// Fragment del resum
val nom = arguments?.getString("nom") ?: ""
val producte = arguments?.getString("producte") ?: ""
val mida = arguments?.getString("mida") ?: ""
binding.tvComanda.text = getString(R.string.resum_comanda_mida, nom, producte, mida)

binding.btnNovaComanda.setOnClickListener { parentFragmentManager.popBackStack() }
```

Error típic: passar `checkedRadioButtonId` tal qual. És un número intern (per exemple `2131230890`), no «Gran».

</details>

Tema relacionat: [Fragments](#/android/fragments)

## Fragment fix al layout

Una Activity que mostra sempre el mateix Fragment, posat directament al layout. El Fragment demana un nom i, en prémer **Saludar**, canvia el títol per «Hola, Nom».

<details>
<summary>Solució</summary>

Al layout de l'Activity, `android:name` diu quina classe s'hi carrega:

```xml
<androidx.fragment.app.FragmentContainerView
    android:id="@+id/fragmentSalutacio"
    android:name="com.example.exemples.SalutacioFragment"
    android:layout_width="match_parent"
    android:layout_height="match_parent" />
```

L'Activity només fa `setContentView`. Al Fragment, dins d'`onViewCreated`:

```kotlin
binding.btnSaludar.setOnClickListener {
    val nom = binding.etNom.text.toString()

    if (nom.isEmpty()) {
        Toast.makeText(requireContext(), R.string.escriu_nom, Toast.LENGTH_SHORT).show()
    } else {
        binding.tvTitol.text = getString(R.string.hola_nom, nom)
    }
}
```

Canvia `com.example.exemples` pel paquet del teu projecte.

</details>

Tema relacionat: [Fragments](#/android/fragments)

## Errors habituals

- **No comprovar `savedInstanceState == null`**: en girar el mòbil s'afegeix un Fragment nou a sobre de l'anterior.
- **Fer servir `this` com a context** dins d'un Fragment: no és un `Context`. Posa `requireContext()`.
- **Alliberar el binding a `onDestroy`** en lloc d'`onDestroyView`: la vista ja no existeix i es pot perdre memòria.
- **Oblidar `addToBackStack`**: el botó Enrere tanca l'app.
- **Claus diferents** a `putString("titol", ...)` i `getString("títol")`: el valor arriba `null`. Posa les claus en constants.

## Per repassar

1. Quin `FragmentManager` fas servir des d'una Activity i quin des d'un Fragment?
2. Per què no es passen les dades d'un Fragment pel constructor?
3. Què fa `popBackStack()`?
4. On es posa `_binding = null` i per què?

<details>
<summary>Respostes</summary>

1. `supportFragmentManager` a l'Activity i `parentFragmentManager` al Fragment.
2. Perquè Android pot tornar a crear el Fragment amb el constructor buit (per exemple, en girar). Els `arguments` es conserven.
3. Desfà l'última transacció guardada amb `addToBackStack`.
4. A `onDestroyView`, perquè la vista del Fragment es destrueix abans que el Fragment.

</details>

## Fonts públiques

- [Recull públic d'exercicis d'Android (origen dels exemples)](https://github.com/Llucfuez/EjerciciosAndroid)
- [Crear un Fragment](https://developer.android.com/guide/fragments/create)
- [FragmentManager](https://developer.android.com/guide/fragments/fragmentmanager)
- [Cicle de vida d'un Fragment](https://developer.android.com/guide/fragments/lifecycle)
- [View binding](https://developer.android.com/topic/libraries/view-binding)
