# Fragments

Parts d'una pantalla amb el seu propi layout i codi, que viuen dins d'una Activity.

> Google considera que els Fragments estan en manteniment i recomana Jetpack Compose per a projectes nous. Continuen funcionant. [Més informació](https://android-developers.googleblog.com/2026/05/android-ui-development-is-compose-first.html).

## Per a què serveix

En una app amb llista i detall, cada part pot ser un Fragment: en un mòbil es veuen d'un en un i en una tauleta, de costat. És habitual tenir una sola Activity i anar canviant de Fragment.

## Com funciona

- Un **Fragment** és una part reutilitzable d'interfície. Fes servir `androidx.fragment.app.Fragment`; el d'`android.app` està obsolet.
- L'Activity que el conté és l'**amfitriona**.
- **FragmentContainerView** és el contenidor on es mostra.
- El **FragmentManager** afegeix, substitueix i treu Fragments. Cada canvi és una **transacció**.
- La **pila d'enrere** recorda els canvis per poder-los desfer.

- Els Fragments **no es declaren al manifest**: només les Activities.
- Cada Fragment té un layout (`res/layout/fragment_inici.xml`, per costum amb el prefix `fragment_`) i una classe (`IniciFragment.kt`). El binding surt del nom del layout: `FragmentIniciBinding`.

### Cicle de vida: dues vides

Un Fragment segueix el cicle de vida de la seva Activity i n'hi afegeix de propis. Té **dues vides**: la del Fragment (`onCreate` ... `onDestroy`) i la de la seva vista (`onCreateView` ... `onDestroyView`). Quan un Fragment queda a la pila d'enrere i un altre el substitueix, la seva vista es destrueix però ell continua viu; en tornar, passa una altra vegada per `onCreateView`. Per això cal alliberar el binding a `onDestroyView`, no a `onDestroy`.

| Callback | Quan |
| --- | --- |
| `onAttach` / `onDetach` | S'uneix a l'Activity / se'n separa |
| `onCreate` / `onDestroy` | Neix / mor el Fragment (sense vista) |
| `onCreateView` / `onDestroyView` | Es crea / es destrueix la vista |
| `onViewCreated` | La vista ja existeix: hi van els listeners |
| `onStart`, `onResume`, `onPause`, `onStop` | Visible, actiu, en pausa, no visible |

Per veure l'ordre, afegeix `Log.d("Frag", "onCreateView")` a cada callback i filtra Logcat amb `tag:Frag`.

### Context i gestor dins d'un Fragment

Un Fragment no és un `Context`: `Toast.makeText(this, ...)` no compila. I tampoc té `supportFragmentManager`.

| Què necessites | A l'Activity | Al Fragment |
| --- | --- | --- |
| Context (Toast, diàleg...) | `this` | `requireContext()` |
| Gestor de Fragments | `supportFragmentManager` | `parentFragmentManager` |
| L'Activity | `this` | `requireActivity()` |
| Inflar el binding | `inflate(layoutInflater)` | `inflate(inflater, container, false)` |

### On es posa el Fragment

El layout de l'Activity té un `FragmentContainerView`, el forat on es dibuixa el Fragment. Hi ha dues maneres de fer-lo servir:

- **Contenidor buit**: el Fragment es posa i es canvia des del codi. És el que cal si la pantalla canvia de Fragment.
- **Fragment fix**: hi afegeixes `android:name` amb el paquet i la classe, i es carrega sol, sense codi.

```xml
<!-- Fix: sempre el mateix Fragment -->
<androidx.fragment.app.FragmentContainerView
    android:id="@+id/contenidor"
    android:name="com.example.myapp.IniciFragment"
    android:layout_width="match_parent"
    android:layout_height="match_parent" />
```

`android:name` necessita el nom complet: el paquet (la primera línia dels teus `.kt`), un punt i la classe. El contenidor necessita `id` per poder-hi fer `replace` després. Si sota el contenidor hi ha altres vistes dins d'un `LinearLayout`, dona-li `layout_height="0dp"` i `layout_weight="1"`.

### Transaccions: canviar de Fragment

Una **transacció** és un canvi en els Fragments de la pantalla. `replace` treu el Fragment que hi ha al contenidor i hi posa el nou. **Sense `commit()` no passa res**, i tampoc no surt cap error.

A classe es fa servir la forma llarga:

```kotlin
supportFragmentManager.beginTransaction()
    .setReorderingAllowed(true)                 // recomanat; no canvia el que veus
    .replace(R.id.contenidor, SegonFragment())  // un Fragment nou, amb parèntesis
    .addToBackStack(null)                       // opcional: per tornar amb Enrere
    .commit()
```

La forma curta `supportFragmentManager.commit { ... }`, que fa servir l'exemple de més avall, fa exactament el mateix.

- L'`id` de `replace` és el del contenidor, no el d'un Fragment.
- El primer Fragment es posa a `onCreate` dins d'`if (savedInstanceState == null)`: si no, en girar el mòbil es duplica.
- Des de dins d'un Fragment, la mateixa transacció es fa amb `parentFragmentManager`, i el contenidor continua sent el de l'Activity (`R.id.contenidor`).

### La pila d'enrere

Cada `addToBackStack(null)` afegeix una capa a la pila. El botó Enrere treu la de dalt i torna al Fragment anterior; amb la pila buida, tanca l'Activity. Sense `addToBackStack`, Enrere tanca l'Activity directament. El `null` és el nom del pas, i gairebé sempre es deixa així.

```kotlin
// Un botó «Tornar» dins d'un Fragment
binding.botoTornar.setOnClickListener {
    parentFragmentManager.popBackStack()   // a l'Activity: supportFragmentManager.popBackStack()
}
```

`popBackStack()` fa el mateix que el botó Enrere, i no fa res si la pila és buida. No posis `addToBackStack` al primer Fragment: en prémer Enrere es veuria una pantalla en blanc.

### Parlar entre Fragments

Per compartir dades, dos Fragments poden fer servir el mateix `ViewModel` amb `by activityViewModels()`. Ho veuràs a [Arquitectura](#/android/arquitectura). Per enviar un resultat puntual hi ha l'API de resultats de Fragment (`setFragmentResult`).

Als materials de classe també veuràs que el Fragment crida una funció pública de l'Activity, que és qui fa la transacció. Així tota la navegació queda en un sol lloc. `as MainActivity` diu a Kotlin de quina classe és l'Activity:

```kotlin
// A MainActivity, fora d'onCreate i sense private
fun mostraResum(nom: String, producte: String) {
    val fragment = ResumFragment().apply {
        arguments = Bundle().apply {
            putString("nom", nom)
            putString("producte", producte)
        }
    }
    supportFragmentManager.beginTransaction()
        .replace(R.id.contenidor, fragment)
        .addToBackStack(null)
        .commit()
}

// Al Fragment, dins del listener d'un botó
(requireActivity() as MainActivity).mostraResum(nom, producte)
```

Funciona, però lliga el Fragment a una Activity concreta: si el poses en una altra, l'app es tanca. Per això la documentació oficial recomana el `ViewModel` compartit o l'API de resultats.

A tutorials veuràs la dependència `fragment-ktx`. Des de Fragment 1.9, les extensions de Kotlin ja són dins d'`androidx.fragment:fragment`.

## Exemple de codi

### Què fa l'exemple

L'Activity mostra un Fragment i li passa un nom perquè saludi. Necessita [view binding](#/android/layouts-xml) activat.

### El layout del Fragment: res/layout/fragment_salutacio.xml

```xml preview
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:gravity="center"
    android:orientation="vertical"
    android:padding="24dp">

    <TextView
        android:id="@+id/textSalutacio"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:textSize="24sp" />

</LinearLayout>
```

### El text: res/values/strings.xml

```xml
<string name="salutacio">Hola, %1$s!</string>
```

### El Fragment: SalutacioFragment.kt

```kotlin
import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
// Android Studio t'afegirà l'import de FragmentSalutacioBinding

class SalutacioFragment : Fragment() {
    private var _binding: FragmentSalutacioBinding? = null
    private val binding get() = _binding!! // només entre onCreateView i onDestroyView

    // Aquí només s'infla el layout
    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentSalutacioBinding.inflate(inflater, container, false)
        return binding.root
    }

    // Aquí les vistes ja existeixen
    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        val nom = arguments?.getString(CLAU_NOM) ?: "classe"
        binding.textSalutacio.text = getString(R.string.salutacio, nom)
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }

    companion object {
        const val CLAU_NOM = "nom"
    }
}
```

### El layout de l'Activity: res/layout/activity_main.xml

```xml
<?xml version="1.0" encoding="utf-8"?>
<androidx.fragment.app.FragmentContainerView
    xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/contenidor"
    android:layout_width="match_parent"
    android:layout_height="match_parent" />
```

### L'Activity: MainActivity.kt

Els **arguments** són un Bundle amb les dades que rep el Fragment.

```kotlin
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.fragment.app.commit

class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        // Només la primera vegada: després Android ja el restaura
        if (savedInstanceState == null) {
            val fragment = SalutacioFragment().apply {
                arguments = Bundle().apply {
                    putString(SalutacioFragment.CLAU_NOM, "equip")
                }
            }
            supportFragmentManager.commit {
                setReorderingAllowed(true)
                replace(R.id.contenidor, fragment)
                // Per poder tornar enrere: addToBackStack(null)
            }
        }
    }
}
```

### Llegir més d'un argument

Els **arguments** són un `Bundle` (parelles clau i valor). S'omplen abans del `commit()` i es llegeixen a `onViewCreated`. La clau ha de ser idèntica als dos llocs.

| Tipus | Enviar | Llegir |
| --- | --- | --- |
| Text | `putString("k", v)` | `arguments?.getString("k") ?: ""` |
| Enter | `putInt("k", v)` | `arguments?.getInt("k", 0) ?: 0` |

El `0` de `getInt` és el valor per defecte si la clau no hi és.

## Un menú que canvia de Fragment

La barra i el menú són de l'Activity, com a [Menús](#/android/menus). Cada opció fa un `replace` amb el Fragment que toca i canvia el títol de la barra. Cal un `res/menu/menu_principal.xml` amb les opcions `accioInici` i `accioAjustos`, una `MaterialToolbar` amb `id` `barra` al layout, i `setSupportActionBar(binding.barra)` a `onCreate`; si no, el menú no surt. Imports: `android.view.Menu`, `android.view.MenuItem` i `androidx.fragment.app.Fragment`.

```kotlin
override fun onCreateOptionsMenu(menu: Menu): Boolean {
    menuInflater.inflate(R.menu.menu_principal, menu)
    return true
}

override fun onOptionsItemSelected(item: MenuItem): Boolean {
    return when (item.itemId) {
        R.id.accioInici -> {
            canvia(IniciFragment(), R.string.titol_inici)
            true
        }
        R.id.accioAjustos -> {
            canvia(AjustosFragment(), R.string.titol_ajustos)
            true
        }
        else -> super.onOptionsItemSelected(item)
    }
}

private fun canvia(fragment: Fragment, titol: Int) {
    supportFragmentManager.beginTransaction()
        .replace(R.id.contenidor, fragment)
        .commit()
    binding.barra.title = getString(titol)
}
```

## Errors habituals

- Fer servir `binding` després d'`onDestroyView`: l'app es tanca.
- Afegir el Fragment cada vegada que s'executa `onCreate`: es repeteix.
- Passar dades pel constructor: Android el pot tornar a crear sense elles. Fes servir `arguments`.
- Observar dades amb `this` en lloc de `viewLifecycleOwner`: els observadors es dupliquen.
- Oblidar `commit()`: el Fragment no canvia i no surt cap error.
- No posar `addToBackStack(null)`: el botó Enrere tanca l'app en lloc de tornar.
- Escriure `Toast.makeText(this, ...)`, `supportFragmentManager` o `inflate(layoutInflater)` dins d'un Fragment: no compilen.
- Fer servir `binding` a `onCreate` del Fragment: la vista encara no existeix.
- Posar `_binding = null` a `onDestroy` en lloc d'`onDestroyView`.
- Declarar `private` la funció de l'Activity que crida el Fragment, o oblidar `as MainActivity`.
- Posar només el nom de la classe a `android:name`, sense el paquet.

## Per repassar

1. On viu un Fragment?
2. En quin callback es crea la seva vista?
3. Per què es posa `_binding = null`?
4. Com li passes dades en crear-lo?
5. Què passa si una transacció no acaba en `commit()`?
6. Quin gestor de Fragments fas servir des de dins d'un Fragment?
7. Què fa el botó Enrere si el canvi no es va desar amb `addToBackStack`?

<details>
<summary>Respostes</summary>

1. Dins d'una Activity.
2. A `onCreateView`.
3. Perquè la vista es destrueix abans que el Fragment i no s'ha de conservar.
4. Amb `arguments`.
5. No passa res, i tampoc no surt cap error.
6. `parentFragmentManager`.
7. Tanca l'Activity.

</details>

## Fonts públiques

- [Cicle de vida d'un Fragment](https://developer.android.com/guide/fragments/lifecycle)
- [Comunicació entre Fragments](https://developer.android.com/guide/fragments/communicate)
- [Versions de Fragment](https://developer.android.com/jetpack/androidx/releases/fragment)
- [View binding](https://developer.android.com/viewbinding)
