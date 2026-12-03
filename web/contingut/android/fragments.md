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

### Cicle de la vista

La vista del Fragment es crea a `onCreateView` i es destrueix a `onDestroyView`. El Fragment pot continuar existint sense vista, i per això cal alliberar el binding.

### Parlar entre Fragments

Per compartir dades, dos Fragments poden fer servir el mateix `ViewModel` amb `by activityViewModels()`. Ho veuràs a [Arquitectura](#/android/arquitectura). Per enviar un resultat puntual hi ha l'API de resultats de Fragment (`setFragmentResult`).

A tutorials veuràs la dependència `fragment-ktx`. Des de Fragment 1.9, les extensions de Kotlin ja són dins d'`androidx.fragment:fragment`.

## Exemple de codi

### Què fa l'exemple

L'Activity mostra un Fragment i li passa un nom perquè saludi. Necessita [view binding](#/android/layouts-xml) activat.

### El layout del Fragment: res/layout/fragment_salutacio.xml

```xml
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

## Errors habituals

- Fer servir `binding` després d'`onDestroyView`: l'app es tanca.
- Afegir el Fragment cada vegada que s'executa `onCreate`: es repeteix.
- Passar dades pel constructor: Android el pot tornar a crear sense elles. Fes servir `arguments`.
- Observar dades amb `this` en lloc de `viewLifecycleOwner`: els observadors es dupliquen.

## Per repassar

1. On viu un Fragment?
2. En quin callback es crea la seva vista?
3. Per què es posa `_binding = null`?
4. Com li passes dades en crear-lo?

<details>
<summary>Respostes</summary>

1. Dins d'una Activity.
2. A `onCreateView`.
3. Perquè la vista es destrueix abans que el Fragment i no s'ha de conservar.
4. Amb `arguments`.

</details>

## Fonts públiques

- [Cicle de vida d'un Fragment](https://developer.android.com/guide/fragments/lifecycle)
- [Comunicació entre Fragments](https://developer.android.com/guide/fragments/communicate)
- [Versions de Fragment](https://developer.android.com/jetpack/androidx/releases/fragment)
- [View binding](https://developer.android.com/viewbinding)
