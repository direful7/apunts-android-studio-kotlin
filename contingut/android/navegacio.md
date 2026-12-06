# Navegació

Com passar d'una pantalla a una altra i portar-hi dades.

## Per a què serveix

En una botiga, l'usuari passa de la llista de productes al detall, i del detall a la cistella. Cada salt necessita saber on va i amb quines dades.

## Com funciona

- Entre **Activities** es navega amb un **Intent**: un missatge que demana que un component faci una acció.
- Entre **Fragments** d'una mateixa Activity es pot fer servir el component **Navigation**.
- La **pila d'enrere** guarda les pantalles visitades. En tornar enrere es treu la de dalt.

### Intent explícit

Un intent **explícit** diu quina classe vols obrir. Els **extras** són les dades que hi viatgen, cadascuna amb una clau. El layout `activity_main.xml` té un botó `botoDetall`, i `activity_detall.xml`, un text `textProducte`.

```kotlin
import android.content.Intent
import android.os.Bundle
import android.widget.Button
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        findViewById<Button>(R.id.botoDetall).setOnClickListener {
            val intent = Intent(this, DetallActivity::class.java)
            intent.putExtra(DetallActivity.EXTRA_PRODUCTE, "Llibreta")
            startActivity(intent)
        }
    }
}
```

La pantalla de destinació llegeix l'extra.

```kotlin
import android.os.Bundle
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity

class DetallActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_detall)

        val producte = intent.getStringExtra(EXTRA_PRODUCTE).orEmpty()
        findViewById<TextView>(R.id.textProducte).text = producte
    }

    companion object {
        const val EXTRA_PRODUCTE = "extra_producte"
    }
}
```

Declara `DetallActivity` al manifest, sense `intent-filter`. Per tancar-la i tornar a l'anterior, crida `finish()`.

```xml
<activity
    android:name=".DetallActivity"
    android:exported="false" />
```

Fixa't que s'escriu `DetallActivity::class.java`, amb dos punts dobles i `.java`. La clau ha de ser idèntica en enviar i en llegir (`"nom"` i `"Nom"` són diferents): per això l'exemple la guarda en una constant.

### Tipus d'extres

| Tipus | Enviar | Llegir |
| --- | --- | --- |
| Text | `putExtra("k", "a")` | `getStringExtra("k")`: pot ser `null`, afegeix `?: ""` |
| Enter | `putExtra("k", 3)` | `getIntExtra("k", 0)` |
| Booleà | `putExtra("k", true)` | `getBooleanExtra("k", false)` |
| Decimal | `putExtra("k", 1.5)` | `getDoubleExtra("k", 0.0)` |

El segon paràmetre de `getIntExtra` i companyia és el valor per defecte si l'extra no arriba. Amb `apply` pots crear i omplir l'intent de cop:

```kotlin
val intent = Intent(this, DetallActivity::class.java).apply {
    putExtra("nom", binding.entradaNom.text.toString())
    putExtra("edat", 17)
}
startActivity(intent)

// A DetallActivity, dins d'onCreate
val nom = intent.getStringExtra("nom") ?: ""
val edat = intent.getIntExtra("edat", 0)
binding.textSalutacio.text = "Hola, $nom. Tens $edat anys"
```

`intent` ja existeix a la pantalla de destinació: és el que l'ha oberta.

### Formulari que valida i obre una altra pantalla

Una pantalla típica: llegeix els camps, comprova que són correctes i només llavors obre la següent. Fa servir [view binding](#/android/view-binding); `activity_formulari.xml` té dos camps (`entradaNom`, `entradaEdat`) i un botó (`botoEnviar`). Recorda declarar les dues Activities al manifest.

```kotlin
import android.content.Intent
import android.os.Bundle
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
// Android Studio t'afegirà l'import d'ActivityFormulariBinding

class FormulariActivity : AppCompatActivity() {
    private lateinit var binding: ActivityFormulariBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityFormulariBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.botoEnviar.setOnClickListener {
            val nom = binding.entradaNom.text.toString()
            val edat = binding.entradaEdat.text.toString().toIntOrNull() ?: 0

            if (nom.isBlank()) {
                Toast.makeText(this, getString(R.string.error_nom), Toast.LENGTH_SHORT).show()
            } else {
                val intent = Intent(this, DetallActivity::class.java).apply {
                    putExtra("nom", nom)
                    putExtra("edat", edat)
                }
                startActivity(intent)
            }
        }
    }
}
```

### Passar un objecte sencer

**Parcelable** és el format que permet enviar un objecte entre pantalles. El plugin **Parcelize** escriu el codi necessari.

Primer afegeix el plugin al catàleg `gradle/libs.versions.toml`. La clau `kotlin` de `[versions]` ha de tenir la versió de Kotlin del projecte; si no hi és, afegeix-la.

```text
[plugins]
kotlin-parcelize = { id = "org.jetbrains.kotlin.plugin.parcelize", version.ref = "kotlin" }
```

Després afegeix `alias(libs.plugins.kotlin.parcelize) apply false` al bloc `plugins` del `build.gradle.kts` del projecte, i `alias(libs.plugins.kotlin.parcelize)` al del mòdul `app`.

```kotlin
import android.content.Intent
import android.os.Parcelable
import androidx.core.content.IntentCompat
import kotlinx.parcelize.Parcelize

@Parcelize
data class Article(val nom: String, val preu: Double) : Parcelable

fun posaArticle(intent: Intent, article: Article) {
    intent.putExtra("extra_article", article)
}

fun llegeixArticle(intent: Intent): Article? =
    IntentCompat.getParcelableExtra(intent, "extra_article", Article::class.java)
```

A classe pots veure `getParcelableExtra<Article>("extra_article")`. Està obsolet des d'Android 13 (API 33); `IntentCompat` funciona també en versions antigues.

### Intent implícit

Un intent **implícit** diu què vols fer, i el sistema busca una app que pugui. Serveix, per exemple, per obrir una web. Un **Toast** és un avís curt que desapareix sol.

```kotlin
import android.content.ActivityNotFoundException
import android.content.Intent
import android.net.Uri
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity

fun AppCompatActivity.obreWeb(adreca: String) {
    try {
        startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(adreca)))
    } catch (e: ActivityNotFoundException) {
        Toast.makeText(this, "No hi ha cap app per obrir-ho", Toast.LENGTH_SHORT).show()
    }
}
```

A classe pots veure una comprovació amb `resolveActivity` abans d'obrir. Des d'Android 11 pot donar `null` tot i haver-hi una app, i es recomana capturar l'error com aquí.

### El botó Enrere

Normalment no cal fer res. Si necessites intervenir, fes servir `onBackPressedDispatcher`. Redefinir `onBackPressed()` està obsolet, i en apps preparades per a Android 16 ja no es crida en dispositius amb Android 16.

Aquest exemple és d'una pantalla de formulari (`fragment_formulari`) i fa servir Navigation, que s'explica més avall.

```kotlin
import android.os.Bundle
import android.util.Log
import android.view.View
import androidx.activity.addCallback
import androidx.fragment.app.Fragment
import androidx.navigation.fragment.findNavController

class FormulariFragment : Fragment(R.layout.fragment_formulari) {
    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        requireActivity().onBackPressedDispatcher.addCallback(viewLifecycleOwner) {
            Log.d("Formulari", "Desa l'esborrany abans de sortir")
            findNavController().popBackStack()
        }
    }
}
```

## Exemple de codi

### Què fa l'exemple

Navega d'un Fragment de llista a un de detall amb el component Navigation i li passa un nom.

- El **graf de navegació** és un XML amb les destinacions i els camins.
- El **NavHost** és el contenidor on es mostren.
- El **NavController** fa els salts.
- Una **acció** és un camí entre dues destinacions.

### Dependències: app/build.gradle.kts

Comprova quina és l'última versió a la pàgina de Navigation. La documentació actual fa servir aquestes dues biblioteques, sense `-ktx`.

```kotlin
dependencies {
    val navVersion = "2.10.2"
    implementation("androidx.navigation:navigation-fragment:$navVersion")
    implementation("androidx.navigation:navigation-ui:$navVersion")
}
```

### El graf: res/navigation/nav_graph.xml

Canvia `com.example.myapp` pel paquet del teu projecte.

```xml
<?xml version="1.0" encoding="utf-8"?>
<navigation xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:id="@+id/nav_graph"
    app:startDestination="@id/llistaFragment">

    <fragment
        android:id="@+id/llistaFragment"
        android:name="com.example.myapp.LlistaFragment">
        <action
            android:id="@+id/accio_llista_a_detall"
            app:destination="@id/detallFragment" />
    </fragment>

    <fragment
        android:id="@+id/detallFragment"
        android:name="com.example.myapp.DetallFragment">
        <argument
            android:name="nom"
            app:argType="string" />
    </fragment>
</navigation>
```

### El contenidor: res/layout/activity_main.xml

A classe pots veure l'etiqueta `<fragment>`. Es recomana `FragmentContainerView`.

```xml
<?xml version="1.0" encoding="utf-8"?>
<androidx.fragment.app.FragmentContainerView
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:id="@+id/nav_host"
    android:name="androidx.navigation.fragment.NavHostFragment"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    app:defaultNavHost="true"
    app:navGraph="@navigation/nav_graph" />
```

### Els dos Fragments

`fragment_llista.xml` té un botó `botoDetall`, i `fragment_detall.xml`, un text `textProducte`.

```kotlin
import android.os.Bundle
import android.view.View
import android.widget.Button
import android.widget.TextView
import androidx.fragment.app.Fragment
import androidx.navigation.fragment.findNavController

class LlistaFragment : Fragment(R.layout.fragment_llista) {
    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        view.findViewById<Button>(R.id.botoDetall).setOnClickListener {
            val dades = Bundle().apply { putString("nom", "Llibreta") }
            findNavController().navigate(R.id.accio_llista_a_detall, dades)
        }
    }
}

class DetallFragment : Fragment(R.layout.fragment_detall) {
    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        view.findViewById<TextView>(R.id.textProducte).text =
            requireArguments().getString("nom").orEmpty()
    }
}
```

### Safe Args

**Safe Args** és un plugin de Gradle que genera classes per passar arguments sense equivocar-se de nom ni de tipus. S'activa en dos fitxers.

Al `build.gradle.kts` del projecte:

```kotlin
buildscript {
    repositories {
        google()
    }
    dependencies {
        classpath("androidx.navigation:navigation-safe-args-gradle-plugin:2.10.2")
    }
}
```

Al del mòdul `app`, afegeix aquesta línia dins del bloc `plugins`:

```kotlin
plugins {
    id("androidx.navigation.safeargs.kotlin")
}
```

Després de sincronitzar i compilar, els salts es poden escriure així:

```kotlin
// A LlistaFragment
val accio = LlistaFragmentDirections.accioLlistaADetall("Llibreta")
findNavController().navigate(accio)

// A DetallFragment, com a propietat de la classe
// El text rebut és a args.nom
private val args: DetallFragmentArgs by navArgs()
```

La barra superior i la navegació inferior connectades al graf són a [Menús](#/android/menus).

## Errors habituals

- No declarar la segona Activity al manifest: l'app es tanca.
- Fer servir una clau diferent en enviar i en llegir un extra: arriba `null` o el valor per defecte. Usa constants.
- Posar l'`intent-filter` de `LAUNCHER` a la pantalla de destinació.
- Tornar enrere obrint de nou la pantalla anterior: queda duplicada a la pila. Amb `finish()` n'hi ha prou.
- Posar al graf un nom de paquet equivocat.
- Enviar objectes molt grans entre pantalles: passa un identificador.

## Per repassar

1. Quina diferència hi ha entre un intent explícit i un d'implícit?
2. Què és un extra?
3. Quines són les tres peces de Navigation?
4. Per què convé Safe Args?

<details>
<summary>Respostes</summary>

1. L'explícit indica la classe; l'implícit indica l'acció.
2. Una dada que viatja dins d'un intent, amb una clau.
3. El graf, el NavHost i el NavController.
4. Perquè comprova noms i tipus dels arguments en compilar.

</details>

## Fonts públiques

- [Intents i filtres](https://developer.android.com/guide/components/intents-filters)
- [Obrir altres apps](https://developer.android.com/training/package-visibility/use-cases)
- [Parcelize](https://developer.android.com/kotlin/parcelize)
- [Versions de Navigation](https://developer.android.com/jetpack/androidx/releases/navigation)
- [Safe Args](https://developer.android.com/guide/navigation/use-graph/safe-args)
- [Gest d'enrere predictiu](https://developer.android.com/guide/navigation/custom-back/predictive-back-gesture)
- [Presentació de Google: App Navigation](https://goo.gle/3sONg1R)
