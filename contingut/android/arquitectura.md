# Arquitectura

Separar el que es veu de les dades i la lògica amb `ViewModel`.

## Per a què serveix

Imagina un marcador de punts guardat en una variable de l'Activity. En girar el mòbil torna a zero, perquè la pantalla es torna a construir des del principi (mira [Cicle de vida](#/android/cicle-de-vida)). Un **ViewModel** guarda les dades de la pantalla i sobreviu a aquests **canvis de configuració**. A més, deixa l'Activity més curta i ordenada.

## Com funciona

| Part | S'encarrega de |
| --- | --- |
| **Interfície** (Activity, Fragment) | Mostrar dades i recollir el que fa l'usuari |
| **ViewModel** | Guardar l'estat de la pantalla i decidir què passa |
| **Repositori** | Aconseguir i desar les dades (xarxa, base de dades...) |

- Les dades **baixen** cap a la interfície i els **esdeveniments** (clics) pugen cap al ViewModel. D'això se'n diu flux unidireccional.
- El ViewModel s'esborra quan la pantalla es tanca del tot, no quan gira.
- Un ViewModel no ha de guardar vistes, ni Activities, ni `Context`: poden quedar retinguts a la memòria.
- Si Android tanca el procés per falta de memòria, el ViewModel es perd. Per a dades petites que s'hagin de recuperar hi ha `SavedStateHandle`.

### LiveData

`LiveData` és una dada **observable**: avisa quan canvia, i només avisa si la pantalla està activa.

- `MutableLiveData` es pot modificar. Es fa **privada**, dins del ViewModel.
- `LiveData` només es pot llegir. És la que s'ofereix a la interfície.

## Preparar el projecte

L'exemple fa servir [view binding](#/android/view-binding). A `app/build.gradle.kts`:

```kotlin
android {
    buildFeatures {
        viewBinding = true
    }
}

dependencies {
    implementation("androidx.activity:activity:1.13.0")
    implementation("androidx.fragment:fragment:1.9.1")
    implementation("androidx.lifecycle:lifecycle-viewmodel-ktx:2.11.1")
    implementation("androidx.lifecycle:lifecycle-livedata-ktx:2.11.1")
    implementation("androidx.lifecycle:lifecycle-runtime-ktx:2.11.1")
}
```

## Exemple de codi

Un marcador de punts que no es perd en girar la pantalla, amb un botó per sumar i un per reiniciar.

### El layout: res/layout/activity_main.xml

```xml preview
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:fitsSystemWindows="true"
    android:gravity="center"
    android:orientation="vertical">

    <TextView
        android:id="@+id/textPunts"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:textSize="48sp" />

    <Button
        android:id="@+id/botoSumar"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Sumar" />

    <Button
        android:id="@+id/botoReiniciar"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Reiniciar" />

</LinearLayout>
```

### El ViewModel: MarcadorViewModel.kt

```kotlin
import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.ViewModel

class MarcadorViewModel : ViewModel() {
    // Privada: només el ViewModel la pot canviar
    private val _punts = MutableLiveData(0)
    // Pública: la interfície només la pot llegir
    val punts: LiveData<Int> get() = _punts

    fun sumar(quantitat: Int = 1) {
        _punts.value = _punts.value!! + quantitat   // sempre té valor: comença a 0
    }

    fun reiniciar() {
        _punts.value = 0
    }
}
```

### La interfície: MainActivity.kt

`by viewModels()` retorna el ViewModel d'aquesta Activity: si ja existia, el mateix. Veuràs també `ViewModelProvider(this).get(...)`, que fa el mateix amb més codi.

```kotlin
import android.os.Bundle
import androidx.activity.viewModels
import androidx.appcompat.app.AppCompatActivity
// Android Studio t'afegirà l'import d'ActivityMainBinding

class MainActivity : AppCompatActivity() {
    private lateinit var binding: ActivityMainBinding
    private val viewModel: MarcadorViewModel by viewModels()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        // Cada cop que canvien els punts, s'actualitza el text
        viewModel.punts.observe(this) { valor ->
            binding.textPunts.text = valor.toString()
        }

        // Els clics s'envien al ViewModel
        binding.botoSumar.setOnClickListener { viewModel.sumar() }
        binding.botoReiniciar.setOnClickListener { viewModel.reiniciar() }
    }
}
```

## Compartir dades entre Fragments

Amb `by activityViewModels()`, tots els [fragments](#/android/fragments) d'una Activity reben **el mateix** ViewModel. No n'hi ha prou que la classe sigui la mateixa: el que compta és qui n'és el propietari.

| Delegat | De qui és el ViewModel |
| --- | --- |
| `by viewModels()` dins d'un Fragment | D'aquell Fragment |
| `by activityViewModels()` | De l'Activity: es comparteix |

```kotlin
import android.os.Bundle
import android.view.View
import androidx.fragment.app.Fragment
import androidx.fragment.app.activityViewModels
// Android Studio t'afegirà l'import de FragmentMarcadorBinding

class MarcadorFragment : Fragment(R.layout.fragment_marcador) {
    private val viewModel: MarcadorViewModel by activityViewModels()

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        val binding = FragmentMarcadorBinding.bind(view)

        // En un Fragment s'observa amb viewLifecycleOwner
        viewModel.punts.observe(viewLifecycleOwner) { valor ->
            binding.textPunts.text = valor.toString()
        }
        binding.botoSumar.setOnClickListener { viewModel.sumar() }
    }
}
```

El layout `fragment_marcador.xml` té un `TextView` `textPunts` i un `Button` `botoSumar`.

## L'alternativa: StateFlow

La documentació actual fa servir sobretot `StateFlow`, que forma part de les **corrutines** de Kotlin (tasques que poden esperar sense bloquejar l'app). `repeatOnLifecycle` fa que només s'escolti mentre la pantalla és visible.

Aquesta versió **substitueix** el ViewModel anterior. Als fragments també caldria canviar `observe` per `collect`.

```kotlin
import androidx.lifecycle.ViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

class MarcadorViewModel : ViewModel() {
    private val _punts = MutableStateFlow(0)
    val punts: StateFlow<Int> = _punts.asStateFlow()

    fun sumar(quantitat: Int = 1) {
        _punts.update { it + quantitat }
    }

    fun reiniciar() {
        _punts.value = 0
    }
}
```

A `onCreate`, en lloc d'`observe`:

```kotlin
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.lifecycleScope
import androidx.lifecycle.repeatOnLifecycle
import kotlinx.coroutines.launch

lifecycleScope.launch {
    repeatOnLifecycle(Lifecycle.State.STARTED) {
        viewModel.punts.collect { valor ->
            binding.textPunts.text = valor.toString()
        }
    }
}
```

## El repositori

És la classe que amaga d'on surten les dades. El ViewModel li demana el que necessita i no sap si ve d'Internet o d'una llista de prova. Tens un exemple a [Connexió a Internet](#/android/internet).

## Errors habituals

- Crear el ViewModel amb `MarcadorViewModel()`: es perd en girar. Fes servir `by viewModels()`.
- Exposar `MutableLiveData` a la interfície: qualsevol la podria modificar.
- En un Fragment, observar amb `this` en lloc de `viewLifecycleOwner`: es poden acumular observadors.
- Guardar una vista o una Activity dins del ViewModel.

## Per repassar

1. Per què el marcador torna a zero sense ViewModel?
2. Quina diferència hi ha entre `LiveData` i `MutableLiveData`?
3. Com comparteixen dades dos Fragments d'una Activity?
4. Per a què serveix un repositori?

<details>
<summary>Respostes</summary>

1. Perquè en girar es crea una Activity nova.
2. `LiveData` només es llegeix; `MutableLiveData` també es modifica.
3. Amb el mateix ViewModel, obtingut amb `by activityViewModels()`.
4. Amaga d'on venen les dades.

</details>

## Fonts públiques

- [Guia d'arquitectura](https://developer.android.com/topic/architecture)
- [ViewModel](https://developer.android.com/topic/libraries/architecture/viewmodel)
- [Recomanacions per a apps amb vistes](https://developer.android.com/topic/architecture/views/recommendations-views)
- [Presentació de Google: App Architecture, UI Layer](https://goo.gle/3iL0iJ5)
