# Android Studio

L'entorn on s'escriu, s'executa i es depura l'app.

## Per a què serveix

Android Studio és l'**IDE** oficial per crear apps Android. Un IDE és un programa que reuneix l'editor i les eines: hi escrius el codi, dibuixes les pantalles, proves l'app i busques errors.

## Com funciona

### Crear un projecte

1. Obre Android Studio i tria **New Project**.
2. A **Phone and Tablet**, tria **Empty Views Activity** per treballar amb XML.
3. Escriu el nom de l'app i el nom del paquet (per exemple, `com.example.myapp`). Tria el llenguatge **Kotlin** i el **Minimum SDK**.
4. Prem **Finish** i espera que acabi la sincronització de Gradle.

- El **Minimum SDK** és la versió més antiga d'Android on es podrà instal·lar l'app.
- **Gradle** és l'eina que compila i empaqueta l'app. **Sincronitzar** és fer que llegeixi la configuració del projecte.
- La plantilla **Empty Activity** (sense "Views") crea un projecte amb Jetpack Compose, sense layouts XML.
- Si tries **No Activity**, el projecte es crea buit i després has d'afegir-hi l'Activity.

Els noms i l'ordre de les plantilles poden canviar d'una versió a una altra.

### Parts principals de la finestra

| Part | Per a què serveix |
| --- | --- |
| Project | Veure els fitxers. La vista **Android** els agrupa per tipus |
| Editor | Escriure Kotlin i XML |
| Barra d'eines | Triar el dispositiu i executar amb **Run** |
| Build | Veure els errors de compilació |
| Logcat | Llegir els missatges de l'app en marxa |
| Device Manager | Crear i engegar dispositius virtuals |

L'editor de layouts té vista de codi i vista de disseny. Google l'ha posat en manteniment: no hi afegirà novetats.

### Emulador i mòbil

Un **emulador** és un mòbil virtual dins de l'ordinador. Cada configuració s'anomena **AVD** (*Android Virtual Device*).

1. Obre **Tools > Device Manager**.
2. Crea un dispositiu: tria el model i la imatge del sistema.
3. Selecciona'l a la barra d'eines i prem **Run**.

L'emulador necessita força memòria. També pots fer servir un mòbil: activa les opcions per a desenvolupadors i la depuració USB, connecta'l i accepta el permís.

### Logcat

**Logcat** mostra els registres del dispositiu. S'obre amb **View > Tool Windows > Logcat**.

| Funció | Tipus de missatge |
| --- | --- |
| `Log.d` | Depuració |
| `Log.i` | Informació |
| `Log.w` | Avís |
| `Log.e` | Error |

### Depurador

El **depurador** atura l'app per mirar el valor de les variables. Clica al marge esquerre d'una línia per posar-hi un **punt d'aturada** (*breakpoint*), executa amb **Debug** i avança pas a pas.

## Exemple de codi

### Què fa l'exemple

Escriu missatges a Logcat per saber què ha passat en llegir un número. Al camp de cerca de Logcat, escriu `tag:Prova` per veure només aquests.

```kotlin
import android.os.Bundle
import android.util.Log
import androidx.appcompat.app.AppCompatActivity

private const val ETIQUETA = "Prova"

class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        val text = "12a"
        val numero = text.toIntOrNull()

        if (numero == null) {
            Log.w(ETIQUETA, "El text '$text' no és un número")
        } else {
            Log.d(ETIQUETA, "Número llegit: $numero")
        }
    }
}
```

## Errors habituals

- Triar **Empty Activity** i no trobar cap layout XML: has creat un projecte Compose.
- Executar abans que acabi la sincronització de Gradle.
- Buscar a **Build** per què s'ha tancat l'app: els errors en marxa surten a Logcat.
- Escriure contrasenyes o dades personals al Logcat.

## Per repassar

1. Quina plantilla tries per treballar amb XML?
2. Què és un AVD?
3. On mires per què s'ha tancat l'app?
4. Per a què serveix un punt d'aturada?

<details>
<summary>Respostes</summary>

1. **Empty Views Activity**.
2. La configuració d'un dispositiu virtual.
3. A Logcat.
4. Per aturar l'execució i mirar les variables.

</details>

## Fonts públiques

- [Compilar i executar l'app](https://developer.android.com/studio/run)
- [L'emulador d'Android](https://developer.android.com/studio/run/emulator)
- [Logcat](https://developer.android.com/studio/debug/logcat)
- [Android prioritza Compose](https://android-developers.googleblog.com/2026/05/android-ui-development-is-compose-first.html)
- [Presentació de Google: introducció al curs](https://goo.gle/3sPw3Fz)
