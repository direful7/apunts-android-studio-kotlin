# Cicle de vida

Els estats pels quals passa una Activity i què has de fer en cada un.

## Per a què serveix

L'usuari gira el mòbil, rep una trucada o canvia d'app. Si saps quan passa cada cosa, no perdràs dades ni gastaràs bateria sense necessitat.

## Com funciona

El **cicle de vida** són els estats d'una pantalla des que es crea fins que es destrueix. Quan l'estat canvia, el sistema executa un mètode concret. S'anomena **callback**, i hi pots posar el teu codi redefinint-lo.

| Callback | Quan es crida | Ús habitual |
| --- | --- | --- |
| `onCreate` | En crear l'Activity | Carregar el layout i preparar la pantalla |
| `onStart` | Quan passa a ser visible | Engegar el que només cal si es veu |
| `onResume` | Quan l'usuari ja hi pot interactuar | Reprendre càmera o animacions |
| `onPause` | Quan perd el focus | Pausar el que s'ha reprès a `onResume` |
| `onStop` | Quan deixa de veure's | Alliberar recursos i desar canvis |
| `onRestart` | Abans de tornar després d'`onStop` | Poc habitual |
| `onDestroy` | Quan es destrueix | Neteja final |

- Crida sempre la versió heretada amb `super`.
- No confiïs en `onDestroy` per desar dades: el sistema pot tancar l'app sense cridar-lo.

### Canvis de configuració

Un **canvi de configuració** és, per exemple, girar la pantalla, canviar l'idioma o activar el mode fosc. Per defecte, la pantalla actual es descarta i es torna a construir des de zero, de manera que les variables no es conserven.

`onSaveInstanceState` permet desar dades petites en un **Bundle** (un paquet de parelles clau i valor). `onCreate` el rep després com a `savedInstanceState`. Per a les dades d'una pantalla també tens `ViewModel`, que ho explica [Arquitectura](#/android/arquitectura).

### Cicle de vida d'un Fragment

Un Fragment té callbacks propis, com `onCreateView`, `onViewCreated` i `onDestroyView`. La seva vista es pot destruir mentre el Fragment continua existint. Ho tens a [Fragments](#/android/fragments).

### Observar el cicle de vida des d'una altra classe

Serveix perquè una classe reaccioni sola als canvis, sense omplir l'Activity de codi.

```kotlin
import android.util.Log
import androidx.lifecycle.DefaultLifecycleObserver
import androidx.lifecycle.LifecycleOwner

class Registre : DefaultLifecycleObserver {
    override fun onStart(owner: LifecycleOwner) {
        Log.d("Registre", "La pantalla és visible")
    }

    override fun onStop(owner: LifecycleOwner) {
        Log.d("Registre", "La pantalla ja no es veu")
    }
}

// Dins d'onCreate de l'Activity: lifecycle.addObserver(Registre())
```

A classe pots veure `LifecycleObserver` amb l'anotació `@OnLifecycleEvent`. Està obsoleta: fes servir `DefaultLifecycleObserver`.

## Exemple de codi

### Veure els callbacks

Escriu a Logcat cada canvi d'estat. **Logcat** és la pestanya d'Android Studio on surten els missatges de l'app. `Log.d("etiqueta", "missatge")` hi escriu; l'etiqueta és lliure i serveix per filtrar: escriu `tag:Cicle` al cercador de Logcat. Necessita `import android.util.Log`.

```kotlin
import android.os.Bundle
import android.util.Log
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {
    private fun anota(missatge: String) {
        Log.d("Cicle", missatge)
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
        anota("onCreate")
    }

    override fun onStart() {
        super.onStart()
        anota("onStart")
    }

    override fun onResume() {
        super.onResume()
        anota("onResume")
    }

    override fun onPause() {
        super.onPause()
        anota("onPause")
    }

    override fun onStop() {
        super.onStop()
        anota("onStop")
    }

    override fun onRestart() {
        super.onRestart()
        anota("onRestart")
    }

    override fun onDestroy() {
        super.onDestroy()
        anota("onDestroy")
    }
}
```

| Acció | Què hauries de veure |
| --- | --- |
| Obrir l'app | `onCreate`, `onStart`, `onResume` |
| Anar a la pantalla d'inici | `onPause`, `onStop` |
| Tornar a l'app | `onRestart`, `onStart`, `onResume` |
| Prémer Enrere | `onPause`, `onStop`, `onDestroy` |
| Girar la pantalla | `onPause`, `onStop`, `onDestroy`, `onCreate`, `onStart`, `onResume` |

### Conservar un comptador en girar

Fa servir el mateix layout i text que [Primera app](#/android/primera-app).

```kotlin
import android.os.Bundle
import android.widget.Button
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity

private const val CLAU_PULSACIONS = "pulsacions"

class MainActivity : AppCompatActivity() {
    private var pulsacions = 0

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        // La primera vegada el Bundle és null
        pulsacions = savedInstanceState?.getInt(CLAU_PULSACIONS) ?: 0

        val textComptador = findViewById<TextView>(R.id.textComptador)
        textComptador.text = pulsacions.toString()

        findViewById<Button>(R.id.botoSumar).setOnClickListener {
            pulsacions++
            textComptador.text = pulsacions.toString()
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        outState.putInt(CLAU_PULSACIONS, pulsacions)
    }
}
```

## Errors habituals

- Oblidar `super` en un callback.
- Esperar `onDestroy` en prémer el botó d'inici: només es criden `onPause` i `onStop`.
- No veure res a Logcat: falta l'import de `Log` o l'etiqueta del filtre no coincideix.
- Engegar càmera o sensors i no aturar-los quan la pantalla deixa d'usar-se.
- Esperar que les variables sobrevisquin a un gir.
- Posar dades grans al Bundle: l'app pot fallar.
- Desar dades importants només a `onDestroy`.

## Per repassar

1. Quins callbacks es criden en obrir una app?
2. Quina diferència hi ha entre `onPause` i `onStop`?
3. Què passa normalment en girar la pantalla?
4. Per a què serveix `onSaveInstanceState`?

<details>
<summary>Respostes</summary>

1. `onCreate`, `onStart` i `onResume`.
2. A `onPause` es perd el focus; a `onStop` la pantalla ja no es veu.
3. L'Activity es destrueix i se'n crea una de nova.
4. Per desar dades petites i recuperar-les en tornar a crear la pantalla.

</details>

## Fonts públiques

- [Canvis de configuració amb vistes](https://developer.android.com/topic/architecture/views/resources/runtime-changes-views)
- [Cicle de vida d'un Fragment](https://developer.android.com/guide/fragments/lifecycle)
- [Presentació de Google: Activity and Fragment Lifecycle](https://goo.gle/3o43QHu)
