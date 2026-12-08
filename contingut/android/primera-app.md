# Primera app

Com s'organitza un projecte, què fa cada fitxer i com respon una pantalla.

## Per a què serveix

Abans de programar cal saber on va cada cosa: el codi, la pantalla, els textos i la configuració.

## Com funciona

### Fitxers principals

Un **mòdul** és una part del projecte que es compila com una unitat. En una app senzilla n'hi ha un: `app`.

```text
app/
  build.gradle.kts           configuració del mòdul
  src/main/
    AndroidManifest.xml      fitxa de l'app
    java/ o kotlin/          codi Kotlin
    res/
      layout/                pantalles en XML
      values/                textos, colors i temes
      drawable/              imatges i formes
      mipmap/                icona de l'app
build.gradle.kts             configuració de tot el projecte
settings.gradle.kts          mòduls i repositoris
gradle/libs.versions.toml    versions de les biblioteques
```

El **catàleg de versions** (`libs.versions.toml`) és una llista de les biblioteques i plugins del projecte amb la seva versió.

Un **recurs** és tot el que no és codi: textos, colors, imatges i layouts. Des de Kotlin s'hi accedeix amb la classe `R`, que es genera sola: `R.layout.activity_main`, `R.string.app_name`.

### AndroidManifest.xml

El **manifest** descriu l'app al sistema: nom, icona, tema, permisos i pantalles. Cada **Activity** (una pantalla) s'hi ha de declarar.

```xml
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <application
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:theme="@style/Theme.MyApp">

        <activity
            android:name=".MainActivity"
            android:exported="true">
            <!-- Aquesta és la pantalla que s'obre des de la icona -->
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>

    </application>
</manifest>
```

El nom del tema depèn del teu projecte: deixa el que hi hagi posat la plantilla.

### Configuració de Gradle

Aquest fragment de `app/build.gradle.kts` serveix per veure què vol dir cada opció. Els números són d'exemple: conserva els de la plantilla.

```kotlin
android {
    namespace = "com.example.myapp"
    compileSdk {
        version = release(36)
    }

    defaultConfig {
        applicationId = "com.example.myapp"
        minSdk = 24
        targetSdk = 36
        versionCode = 1
        versionName = "1.0"
    }
}
```

| Opció | Què és |
| --- | --- |
| `namespace` | Paquet de les classes que es generen, com `R` |
| `applicationId` | Identificador únic de l'app |
| `compileSdk` | Versió d'Android amb què es compila |
| `minSdk` | Versió més antiga on es pot instal·lar |
| `targetSdk` | Versió per a la qual has preparat l'app |

Les biblioteques que fa servir l'app es declaren al bloc `dependencies`.

A classe o en tutorials antics pots veure fitxers `build.gradle` (Groovy), `compileSdkVersion` o els plugins `kotlin-android` i `kotlin-android-extensions`. Avui els projectes fan servir `.kts`. Des de la versió 9 del plugin d'Android (AGP), el suport de Kotlin ja ve integrat i `kotlin-android` no cal. `kotlin-android-extensions` està retirat.

### L'Activity

Una **Activity** és una pantalla. Cada pantalla té tres peces:

| Peça | On | Què fa |
| --- | --- | --- |
| Classe `NomActivity : AppCompatActivity()` | `java/.../NomActivity.kt` | El que fa la pantalla |
| Layout | `res/layout/activity_nom.xml` | El que es veu |
| Línia `<activity>` | `AndroidManifest.xml` | La declara al sistema |

- `onCreate` és el primer mètode que s'executa en crear la pantalla. `super.onCreate(...)` va sempre primer.
- `setContentView` hi carrega el layout (amb [view binding](#/android/view-binding), `binding.root`).
- A `android:name=".MainActivity"`, el punt del davant vol dir «dins del paquet de l'app».
- Només una Activity porta l'`intent-filter` amb `MAIN` i `LAUNCHER`: és la que s'obre des de la icona. Si en canvies la pantalla d'inici, treu-lo de l'anterior.
- Les altres pantalles es declaren sense `intent-filter`, amb `android:exported="false"`. Com obrir-les ho explica [Navegació](#/android/navegacio).

Per crear-ne una de nova, el més segur és **File > New > Activity > Empty Views Activity**: Android Studio crea la classe i el layout i l'afegeix al manifest.

## Exemple de codi

### Què fa l'exemple

Una pantalla amb un botó que compta les vegades que es prem.

### La pantalla: res/layout/activity_main.xml

```xml preview
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/main"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:gravity="center"
    android:orientation="vertical"
    android:padding="24dp">

    <TextView
        android:id="@+id/textComptador"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:textSize="32sp" />

    <Button
        android:id="@+id/botoSumar"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="@string/sumar" />

</LinearLayout>
```

### El text: res/values/strings.xml

```xml
<string name="sumar">Sumar</string>
```

### La lògica: MainActivity.kt

Mantén la línia `package` del teu projecte.

```kotlin
import android.os.Bundle
import android.widget.Button
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {
    private var pulsacions = 0

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        val textComptador = findViewById<TextView>(R.id.textComptador)
        val botoSumar = findViewById<Button>(R.id.botoSumar)

        textComptador.text = pulsacions.toString()

        botoSumar.setOnClickListener {
            pulsacions++
            textComptador.text = pulsacions.toString()
        }
    }
}
```

### Executar-la

Tria un emulador o un mòbil a la barra d'eines i prem **Run**. Com preparar-los s'explica a [Android Studio](#/android/android-studio).

Gira el dispositiu: el comptador torna a 0. A [Cicle de vida](#/android/cicle-de-vida) veuràs per què i com evitar-ho. Per fer el mateix sense `findViewById`, mira view binding a [Layouts amb XML](#/android/layouts-xml).

## Errors habituals

- No declarar una Activity nova al manifest: l'app es tanca en intentar obrir-la.
- Conservar el codi de la plantilla que busca `R.id.main` i treure aquest `id` del layout: no compila.
- Canviar un fitxer de Gradle i no sincronitzar.
- Copiar números de versió de tutorials antics.
- Escriure els textos directament al layout.
- Deixar dues Activities amb `MAIN` i `LAUNCHER`: s'obre la que no toca.

## Per repassar

1. On es declaren les Activities?
2. Quina diferència hi ha entre `minSdk` i `targetSdk`?
3. Què és la classe `R`?
4. Què fa `setContentView`?

<details>
<summary>Respostes</summary>

1. A `AndroidManifest.xml`.
2. `minSdk` limita on es pot instal·lar; `targetSdk` indica per a quina versió l'has preparada.
3. Una classe generada amb les referències als recursos.
4. Carrega el layout de la pantalla.

</details>

## Fonts públiques

- [Configurar la compilació](https://developer.android.com/build)
- [Kotlin integrat al plugin d'Android](https://developer.android.com/build/migrate-to-built-in-kotlin)
- [Compilar i executar l'app](https://developer.android.com/studio/run)
- [Presentació de Google: Build your first Android app](https://goo.gle/3caByJb)
