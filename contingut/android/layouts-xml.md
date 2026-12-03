# Layouts amb XML

Com es dibuixa una pantalla en XML i com es connecta amb Kotlin.

> Google considera que el sistema de vistes està en manteniment i recomana Jetpack Compose per a projectes nous. Aquests apunts fan servir XML. [Més informació](https://developer.android.com/develop/ui/compose/first).

## Per a què serveix

Un layout defineix quins elements té una pantalla i on van: textos, camps per escriure, botons o imatges.

## Com funciona

- El fitxer XML es desa a `res/layout/`.
- Una `View` és un element visible (`TextView`, `Button`).
- Un `ViewGroup` és un contenidor que col·loca altres elements (`LinearLayout`, `ConstraintLayout`).
- L'Activity carrega la pantalla amb `setContentView`.
- Amb `android:id` pots recuperar un element des de Kotlin amb `findViewById` o amb view binding (més avall).

### Mides

| Valor | Significat |
| --- | --- |
| `match_parent` | Ocupa tot l'espai del contenidor |
| `wrap_content` | Ocupa només el que necessita el contingut |
| `dp` | Unitat per a mides i marges |
| `sp` | Unitat per al text; respecta la mida que tria l'usuari |

## Exemple de codi

Una pantalla que demana un nom i saluda.

### La pantalla: res/layout/activity_main.xml

```xml
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:padding="24dp">

    <EditText
        android:id="@+id/entradaNom"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:hint="@string/pista_nom"
        android:inputType="textPersonName" />

    <Button
        android:id="@+id/botoSaludar"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="@string/saludar" />

    <TextView
        android:id="@+id/textResultat"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:textSize="20sp" />

</LinearLayout>
```

### Els textos: res/values/strings.xml

Afegeix aquestes línies dins de `<resources>`. Separar els textos permet traduir l'app.

```xml
<string name="pista_nom">Escriu el teu nom</string>
<string name="saludar">Saludar</string>
<string name="salutacio">Hola, %1$s!</string>
```

### La lògica: MainActivity.kt

Mantén la línia `package` que ja té el teu projecte.

```kotlin
import android.os.Bundle
import android.widget.Button
import android.widget.EditText
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        val entradaNom = findViewById<EditText>(R.id.entradaNom)
        val botoSaludar = findViewById<Button>(R.id.botoSaludar)
        val textResultat = findViewById<TextView>(R.id.textResultat)

        botoSaludar.setOnClickListener {
            val nom = entradaNom.text.toString()
            textResultat.text = getString(R.string.salutacio, nom)
        }
    }
}
```

### L'alternativa: view binding

Tens l'explicació completa al tema [View binding](#/android/view-binding).

El codi anterior fa servir `findViewById`, que és vàlid. La documentació oficial recomana **view binding** en la majoria de casos: genera una classe per a cada layout, amb una propietat per a cada vista que té `id`. Així no et pots equivocar d'`id` ni de tipus.

Per activar-lo, afegeix això a `app/build.gradle.kts` i sincronitza el projecte.

```kotlin
android {
    buildFeatures {
        viewBinding = true
    }
}
```

La mateixa pantalla, ara amb view binding. **Inflar** vol dir crear les vistes a partir de l'XML. `lateinit` indica que donaràs valor a la variable abans de fer-la servir.

```kotlin
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
// Android Studio t'afegirà l'import d'ActivityMainBinding

class MainActivity : AppCompatActivity() {
    private lateinit var binding: ActivityMainBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.botoSaludar.setOnClickListener {
            val nom = binding.entradaNom.text.toString()
            binding.textResultat.text = getString(R.string.salutacio, nom)
        }
    }
}
```

## Errors habituals

- Cridar `findViewById` abans de `setContentView`: l'element encara no existeix i l'app es tanca.
- Fer servir un `id` que és d'un altre layout.
- Escriure els textos directament al layout en lloc de `strings.xml`.
- Amb view binding, deixar `setContentView(R.layout.activity_main)`: has de passar `binding.root`, o els botons no respondran.
- A partir d'Android 15 el contingut pot quedar darrere de les barres del sistema. Si la plantilla del projecte inclou codi per ajustar els marges (insets), conserva'l.

## Per repassar

1. Quina diferència hi ha entre `View` i `ViewGroup`?
2. Què fa `setContentView`?
3. Quan faries servir `sp` en lloc de `dp`?
4. Amb view binding, què li passes a `setContentView`?

<details>
<summary>Respostes</summary>

1. La `View` es veu; el `ViewGroup` conté i col·loca altres vistes.
2. Carrega el layout que es mostrarà a la pantalla.
3. Per a la mida del text.
4. `binding.root`.

</details>

## Fonts públiques

- [Layouts amb vistes](https://developer.android.com/guide/topics/ui/declaring-layout)
- [View binding](https://developer.android.com/viewbinding)
- [Referència dels recursos de layout](https://developer.android.com/guide/topics/resources/layout-resource)
- [Presentació de Google: Layouts](https://goo.gle/2NqsrcN)
