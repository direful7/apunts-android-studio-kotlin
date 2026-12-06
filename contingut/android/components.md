# Components

Peces d'interfície llestes per fer servir.

> La biblioteca Material per a vistes (MDC-Android) està en manteniment. Es pot fer servir amb XML, però Google recomana Jetpack Compose per a projectes nous. [Més informació](https://github.com/material-components/material-components-android).

## Per a què serveix

Per no haver de dibuixar des de zero botons, diàlegs o camps de text. La biblioteca **Material** els dona amb el mateix estil, i s'adapten al tema de l'app.

## Preparar el projecte

Les plantilles amb vistes solen portar la biblioteca. Si no hi és, afegeix-la a `app/build.gradle.kts`:

```kotlin
dependencies {
    implementation("com.google.android.material:material:1.14.0")
}
```

El tema de l'app ha de ser de Material, per exemple `Theme.Material3.DayNight.NoActionBar`.

Els exemples de Kotlin van dins d'`onCreate` d'una Activity amb [view binding](#/android/view-binding), i els de XML dins del layout. Les línies `xmlns:android` i `xmlns:app` són a la vista arrel.

## Quin component faig servir?

| Vull que l'usuari... | Component |
| --- | --- |
| Faci una acció | Botó |
| Triï diverses opcions | CheckBox |
| Triï només una opció | RadioButton |
| Triï una opció d'una llista desplegable | Spinner |
| Activi o desactivi una cosa a l'instant | Switch |
| Triï un valor dins d'un marge | Slider |
| Puntuï amb estrelles | RatingBar |
| Vegi com avança una tasca | ProgressBar |
| Escrigui text | Camp de text |
| Triï una data o una hora | Selector de data o hora |
| Confirmi abans de continuar | Diàleg |
| Cerqui | Cercador |
| Canviï de vista dins la mateixa pantalla | Pestanyes |

## Text: TextView i EditText

`TextView` mostra text i `EditText` deixa que l'usuari n'escrigui. `hint` és la pista que es veu mentre el camp és buit; `text` és el contingut de debò.

```xml
<TextView
    android:id="@+id/textTitol"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:gravity="center"
    android:text="@string/titol"
    android:textSize="24sp"
    android:textStyle="bold" />

<EditText
    android:id="@+id/entradaContrasenya"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:hint="@string/pista_contrasenya"
    android:inputType="textPassword" />
```

`inputType` tria el teclat i com es mostra el text:

| Valor | Per a què |
| --- | --- |
| `text` | Text normal |
| `number`, `numberDecimal` | Números enters o amb decimals |
| `phone` | Telèfon |
| `textEmailAddress` | Correu electrònic |
| `textPassword` | Contrasenya: amaga el que s'escriu |
| `textPersonName` | Noms |

Llegir i canviar el text des de Kotlin:

```kotlin
binding.textTitol.text = "Nou títol"                           // canviar un TextView
val nom = binding.entradaNom.text.toString()                   // llegir: sempre amb toString()
binding.entradaNom.setText("Text inicial")                     // escriure en un EditText
val edat = binding.entradaEdat.text.toString().toIntOrNull() ?: 0   // si no és un número, 0
```

La propietat `text` d'un `EditText` no és un `String`: sense `.toString()` no la pots comparar ni sumar. I `toInt()` amb el camp buit tanca l'app; fes servir `toIntOrNull()`.

## Mostrar, amagar i desactivar

Qualsevol vista té `visibility`:

| Valor | Resultat |
| --- | --- |
| `View.VISIBLE` | Es veu |
| `View.INVISIBLE` | No es veu, però deixa el forat |
| `View.GONE` | No es veu i no ocupa espai |

```kotlin
import android.view.View

binding.textAvis.visibility = View.GONE
binding.botoEnviar.isEnabled = false   // el botó es veu però no es pot prémer
```

## Botons

Els estils indiquen la importància: el ple és l'acció principal; el de vora o només text, les secundàries.

```xml
<Button
    android:id="@+id/botoDesar"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="Desar" />

<Button
    style="@style/Widget.Material3.Button.OutlinedButton"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="Cancel·lar" />

<com.google.android.material.floatingactionbutton.FloatingActionButton
    android:id="@+id/botoAfegir"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:contentDescription="Afegir"
    app:srcCompat="@android:drawable/ic_input_add" />
```

```kotlin
binding.botoDesar.setOnClickListener {
    Toast.makeText(this, "Desat", Toast.LENGTH_SHORT).show()
}
```

### Altres esdeveniments

Un **listener** és el codi que s'executa quan passa alguna cosa en una vista. S'escriu com una lambda dins d'`onCreate`, una sola vegada. Si una variable ha de recordar el seu valor entre clics (un comptador), declara-la fora d'`onCreate`.

```kotlin
import androidx.core.widget.doAfterTextChanged

// Mantenir premut: l'última línia ha de ser true
binding.botoReiniciar.setOnLongClickListener {
    comptador = 0
    binding.textComptador.text = "0"
    true   // amb false, també salta el clic normal
}

// Cada vegada que canvia el text d'un camp
binding.entradaNom.doAfterTextChanged { text ->
    binding.botoEnviar.isEnabled = !text.isNullOrBlank()
}
```

| Quan... | Listener |
| --- | --- |
| Es prem | `setOnClickListener { }` |
| Es manté premut | `setOnLongClickListener { ...; true }` |
| Canvia un `CheckBox` o un `Switch` | `setOnCheckedChangeListener { _, marcat -> }` |
| Canvia un `RadioGroup` | `setOnCheckedChangeListener { _, idMarcat -> }` |
| S'escriu en un `EditText` | `doAfterTextChanged { text -> }` |

La `_` és un paràmetre que no fas servir. Dins de `setOnClickListener`, `it` és la vista premuda.

### MaterialButton

Amb un tema de Material, `Button` ja es converteix en `MaterialButton`. Els seus atributs propis:

| Atribut | Què fa |
| --- | --- |
| `style="?attr/materialButtonOutlinedStyle"` | Botó amb vora |
| `style="@style/Widget.Material3.Button.TextButton"` | Botó només de text |
| `app:icon`, `app:iconGravity` | Icona dins del botó i on va |
| `app:cornerRadius` | Arrodoniment de les cantonades |
| `app:strokeColor`, `app:strokeWidth` | Color i gruix de la vora |
| `android:backgroundTint` | Color de fons |

```xml
<com.google.android.material.button.MaterialButton
    android:id="@+id/botoEditar"
    style="?attr/materialButtonOutlinedStyle"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="@string/editar"
    app:cornerRadius="12dp"
    app:icon="@drawable/ic_edit" />
```

Per canviar el color de fons d'un botó de Material, fes servir `backgroundTint`: un `android:background` en trenca l'estil. Amb temes de Material Components (anteriors a Material 3) veuràs `?attr/borderlessButtonStyle` per al botó de text.

El **FAB** (*floating action button*) és el botó flotant de l'acció principal. `contentDescription` el descriu per als lectors de pantalla. La icona es pot indicar amb `app:srcCompat` o amb `android:src`, i s'afegeix al projecte amb **New > Vector Asset**. Com qualsevol vista d'un `ConstraintLayout`, necessita una restricció horitzontal i una de vertical. Per triar entre opcions en una fila de botons veuràs sovint `MaterialButtonToggleGroup` (botons segmentats); Material els està marcant com a obsolets a favor dels [grups de botons](https://github.com/material-components/material-components-android/blob/master/docs/components/ButtonGroup.md).

> En aquests exemples els textos són dins del XML per fer-los curts. En una app, posa'ls a `strings.xml`.

## Targetes (cards)

Agrupen informació sobre una sola cosa. Hi ha tres estils: amb ombra, plenes i amb vora.

```xml
<com.google.android.material.card.MaterialCardView
    style="?attr/materialCardViewOutlinedStyle"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:layout_margin="8dp">

    <TextView
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:padding="16dp"
        android:text="Contingut de la targeta" />

</com.google.android.material.card.MaterialCardView>
```

Els altres estils són `materialCardViewElevatedStyle` i `materialCardViewFilledStyle`.

La targeta funciona com un `FrameLayout`: posa-hi **un sol fill directe**, normalment un `LinearLayout` amb el contingut. Els atributs per personalitzar-la:

| Atribut | Què fa |
| --- | --- |
| `app:cardElevation` | Elevació (ombra) |
| `app:cardCornerRadius` | Radi de les cantonades |
| `app:cardBackgroundColor` | Color de fons |
| `app:strokeWidth`, `app:strokeColor` | Gruix i color de la vora |

El fons d'una targeta és del rol **Surface** i el seu text, **On Surface**; no facis servir el color principal. Els rols de color s'expliquen a [Disseny d'interfície](#/android/disseny-ui).

## Carrusel

Una fila d'imatges o targetes que es desplaça de costat. És un [RecyclerView](#/android/recyclerview) amb un `LayoutManager` especial, i cada element va dins d'un `MaskableFrameLayout` amb amplada fixa.

```xml
<com.google.android.material.carousel.MaskableFrameLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="150dp"
    android:layout_height="match_parent">

    <ImageView
        android:id="@+id/imatge"
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:contentDescription="Fotografia"
        android:scaleType="centerCrop" />

</com.google.android.material.carousel.MaskableFrameLayout>
```

```kotlin
import com.google.android.material.carousel.CarouselLayoutManager

// carrusel és un RecyclerView; a més, cal assignar-li un adaptador
binding.carrusel.layoutManager = CarouselLayoutManager()
```

## CheckBox

Permet marcar diverses opcions independents. `android:checked="true"` la fa començar marcada; si no el poses, comença desmarcada.

```xml
<CheckBox
    android:id="@+id/casellaAvisos"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:checked="true"
    android:text="Vull rebre avisos" />
```

```kotlin
val vol = binding.casellaAvisos.isChecked   // true o false

binding.casellaAvisos.setOnCheckedChangeListener { _, marcada ->
    Log.d("Components", "Avisos: $marcada")
}
```

## RadioButton

Només se'n pot triar un de cada `RadioGroup`. Un `RadioButton` fora d'un grup és independent i no es desmarca quan en tries un altre. Cada botó necessita un `id`. `android:orientation` del grup posa les opcions en columna o en fila, i `checked="true"` (només en un) marca l'opció per defecte.

```xml
<RadioGroup
    android:id="@+id/grupMida"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:orientation="vertical">

    <RadioButton
        android:id="@+id/midaPetita"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:checked="true"
        android:text="Petita" />

    <RadioButton
        android:id="@+id/midaGran"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Gran" />

</RadioGroup>
```

```kotlin
binding.grupMida.setOnCheckedChangeListener { _, idTriat ->
    val mida = if (idTriat == R.id.midaGran) "gran" else "petita"
    Log.d("Components", "Mida $mida")
}

// Llegir l'opció en qualsevol moment: -1 si no n'hi ha cap de marcada
val mida = when (binding.grupMida.checkedRadioButtonId) {
    R.id.midaPetita -> "S"
    R.id.midaGran -> "L"
    else -> "?"
}
```

## Spinner

Una llista desplegable per triar una opció. Les opcions poden sortir d'un `string-array` de `strings.xml` amb `android:entries`, sense escriure cap adaptador. Dona-li com a mínim 48 dp d'alçada.

```xml
<Spinner
    android:id="@+id/desplegableTipus"
    android:layout_width="match_parent"
    android:layout_height="48dp"
    android:entries="@array/tipus_menjar" />
```

A `res/values/strings.xml`:

```xml
<string-array name="tipus_menjar">
    <item>Italiana</item>
    <item>Japonesa</item>
    <item>Mexicana</item>
</string-array>
```

```kotlin
import android.view.View
import android.widget.AdapterView
import android.widget.ArrayAdapter

// Llegir l'opció triada
val tipus = binding.desplegableTipus.selectedItem.toString()
val posicio = binding.desplegableTipus.selectedItemPosition   // comença a 0

// Reaccionar quan canvia: no és una lambda, és un object
binding.desplegableTipus.onItemSelectedListener = object : AdapterView.OnItemSelectedListener {
    override fun onItemSelected(pare: AdapterView<*>?, vista: View?, pos: Int, id: Long) {
        binding.textTipus.text = binding.desplegableTipus.selectedItem.toString()
    }

    override fun onNothingSelected(pare: AdapterView<*>?) {}
}

// Si les opcions surten d'una llista de Kotlin
val opcions = listOf("Petita", "Mitjana", "Gran")
binding.desplegableTipus.adapter =
    ArrayAdapter(this, android.R.layout.simple_spinner_item, opcions)
```

Dins d'un `object : ...`, `this` ja no és l'Activity: si necessites el context, escriu `this@MainActivity`.

## Switch

Un interruptor per a un ajust que s'aplica a l'instant. Es llegeix i s'escolta igual que un `CheckBox` (`isChecked` i `setOnCheckedChangeListener`).

Als materials de classe pots veure l'etiqueta `<Switch>` del sistema. Funciona, però Android Studio avisa que és millor `MaterialSwitch` (o `SwitchCompat`), que és el que fa servir aquest exemple.

```xml
<com.google.android.material.materialswitch.MaterialSwitch
    android:id="@+id/interruptorSo"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:text="So" />
```

```kotlin
binding.interruptorSo.setOnCheckedChangeListener { _, actiu ->
    Log.d("Components", "So: $actiu")
}
```

## Slider

Per triar un número entre un mínim i un màxim.

```xml
<com.google.android.material.slider.Slider
    android:id="@+id/volum"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:contentDescription="Volum"
    android:stepSize="10"
    android:value="50"
    android:valueFrom="0"
    android:valueTo="100" />
```

```kotlin
binding.volum.addOnChangeListener { _, valor, _ ->
    Log.d("Components", "Volum: ${valor.toInt()}")
}

binding.botoMaxim.setOnClickListener { binding.volum.value = 100f }   // f: és un Float
```

| Atribut | Què fa |
| --- | --- |
| `android:valueFrom`, `android:valueTo` | Mínim i màxim |
| `android:value` | Valor inicial |
| `android:stepSize` | Salt entre valors |

El valor (al XML o des del codi) ha d'estar dins del marge i ser un múltiple de `stepSize` comptant des de `valueFrom`. Amb `stepSize="5"`, `value = 37f` tanca l'app. Els atributs del `Slider` porten `android:`, no `app:`. `value` és un `Float`: per passar-lo a un `Int`, `toInt()`.

## ProgressBar

Mostra que l'app està treballant. Per defecte és un cercle que gira sense valor (**indeterminat**). Amb l'estil horitzontal és una barra que va de 0 a `max`.

```xml
<!-- Cercle: carregant -->
<ProgressBar
    android:id="@+id/carregant"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content" />

<!-- Barra amb valor -->
<ProgressBar
    android:id="@+id/progres"
    style="?android:attr/progressBarStyleHorizontal"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:max="100"
    android:progress="60" />
```

```kotlin
binding.progres.progress = 75                    // Int
binding.carregant.visibility = View.GONE         // amagar-lo quan acaba

// Un Slider que mou la barra
binding.volum.addOnChangeListener { _, valor, _ ->
    binding.progres.progress = valor.toInt()
}
```

Sense l'estil horitzontal, la barra surt rodona encara que posis `max` i `progress`. També serveix `style="@style/Widget.AppCompat.ProgressBar.Horizontal"`. Altres atributs: `android:indeterminate="true"` (sense valor) i `android:progressTint` (color). Material té les seves versions, `LinearProgressIndicator` i `CircularProgressIndicator`, amb `app:indicatorColor`, `app:trackColor` i `app:trackThickness`.

## RatingBar

Estrelles per puntuar. `numStars` diu quantes n'hi ha i `stepSize`, de quant en quant es puntua (sense `stepSize` permet mitges estrelles).

```xml
<RatingBar
    android:id="@+id/puntuacio"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:numStars="5"
    android:stepSize="1" />
```

```kotlin
val nota = binding.puntuacio.rating.toInt()   // rating és un Float; 0 si no s'ha tocat

binding.puntuacio.setOnRatingBarChangeListener { _, valor, _ ->
    binding.textNota.text = "Nota: ${valor.toInt()}"
}
```

## Camps de text

`TextInputLayout` posa l'etiqueta i el missatge d'error; `TextInputEditText` és on s'escriu.

```xml
<com.google.android.material.textfield.TextInputLayout
    android:id="@+id/campNom"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:hint="Nom">

    <com.google.android.material.textfield.TextInputEditText
        android:id="@+id/entradaNom"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:inputType="textPersonName" />

</com.google.android.material.textfield.TextInputLayout>
```

```kotlin
binding.botoDesar.setOnClickListener {
    val nom = binding.entradaNom.text.toString().trim()
    binding.campNom.error = if (nom.isEmpty()) "Escriu un nom" else null
}
```

- El `hint` va al `TextInputLayout`, no al camp de dins.
- El text es llegeix del `TextInputEditText`. Si no té `id`: `binding.campNom.editText?.text.toString()`.
- `error = "..."` mostra el missatge en vermell; `error = null` el treu.
- `app:endIconMode="clear_text"` afegeix una icona per esborrar, i `password_toggle`, una per mostrar la contrasenya.

Per validar un correu, per exemple: `if (correu.isBlank() || !correu.contains("@"))`. `isBlank()` és cert si el text és buit o només té espais.

## Diàlegs

Una finestra amb títol, missatge i botons. Es construeix encadenant mètodes i s'acaba amb `.show()`: sense ell no surt res. Un botó amb `null` només tanca la finestra; `\n` fa un salt de línia.

A classe es fa servir el diàleg d'AppCompat:

```kotlin
import androidx.appcompat.app.AlertDialog

binding.botoEnviar.setOnClickListener {
    AlertDialog.Builder(this)
        .setTitle("Resum")
        .setMessage("Tipus: Japonesa\nNota: 4")
        .setPositiveButton("Acceptar", null)
        .setNegativeButton("Cancel·lar") { _, _ ->
            binding.textEstat.text = "Cancel·lat"
        }
        .show()
}
```

Fixa't en l'import: `androidx.appcompat.app.AlertDialog`, no el d'`android.app`. Amb un tema de Material, `MaterialAlertDialogBuilder` fa el mateix amb l'estil de Material:

```kotlin
import com.google.android.material.dialog.MaterialAlertDialogBuilder

MaterialAlertDialogBuilder(this)
    .setTitle("Esborrar la tasca")
    .setMessage("Aquesta acció no es pot desfer.")
    .setNegativeButton("Cancel·lar", null)
    .setPositiveButton("Esborrar") { _, _ ->
        Log.d("Components", "Esborrada")
    }
    .show()
```

## Selectors de data i hora

### Els diàlegs del sistema

`DatePickerDialog` obre un calendari i `TimePickerDialog`, un rellotge. La lambda rep el que ha triat l'usuari. **El mes arriba de 0 a 11**: suma-hi 1 per mostrar-lo. El valor de partida s'obté amb `Calendar.getInstance()`.

```kotlin
import android.app.DatePickerDialog
import android.app.TimePickerDialog
import java.util.Calendar

binding.botoData.setOnClickListener {
    val avui = Calendar.getInstance()
    DatePickerDialog(this, { _, any, mes, dia ->
        binding.textData.text = "$dia/${mes + 1}/$any"
    }, avui.get(Calendar.YEAR), avui.get(Calendar.MONTH), avui.get(Calendar.DAY_OF_MONTH)).show()
}

binding.botoHora.setOnClickListener {
    // 12 i 0: hora i minut inicials; true: format de 24 hores
    TimePickerDialog(this, { _, hora, minut ->
        binding.textHora.text = "%02d:%02d".format(hora, minut)   // 9:5 -> 09:05
    }, 12, 0, true).show()
}
```

`$variable` posa una variable dins del text; si hi ha un càlcul, `${...}`. Desa la data triada en una variable si després l'has de validar.

### Els selectors de Material

El selector de data retorna mil·lisegons en horari UTC. `Instant` i `ZoneOffset` necessiten `minSdk` 26 o superior.

```kotlin
import com.google.android.material.datepicker.MaterialDatePicker
import java.time.Instant
import java.time.ZoneOffset

val selectorData = MaterialDatePicker.Builder.datePicker()
    .setTitleText("Tria una data")
    .build()

selectorData.addOnPositiveButtonClickListener { millis ->
    val data = Instant.ofEpochMilli(millis).atZone(ZoneOffset.UTC).toLocalDate()
    Log.d("Components", "Data: $data")
}

selectorData.show(supportFragmentManager, "data")
```

```kotlin
import com.google.android.material.timepicker.MaterialTimePicker
import com.google.android.material.timepicker.TimeFormat

val selectorHora = MaterialTimePicker.Builder()
    .setTimeFormat(TimeFormat.CLOCK_24H)
    .setHour(12)
    .setMinute(0)
    .build()

selectorHora.addOnPositiveButtonClickListener {
    val minuts = selectorHora.minute.toString().padStart(2, '0')   // 5 -> "05"
    Log.d("Components", "Hora: ${selectorHora.hour}:$minuts")
}

selectorHora.show(supportFragmentManager, "hora")
```

## Cercador

`SearchBar` és la barra que es veu; `SearchView` és la vista que s'obre per escriure. Van dins d'un `CoordinatorLayout`, i `layout_anchor` les connecta.

```xml
<androidx.coordinatorlayout.widget.CoordinatorLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <com.google.android.material.appbar.AppBarLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:fitsSystemWindows="true">

        <com.google.android.material.search.SearchBar
            android:id="@+id/barraCerca"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:hint="Cerca" />

    </com.google.android.material.appbar.AppBarLayout>

    <com.google.android.material.search.SearchView
        android:id="@+id/vistaCerca"
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:hint="Cerca"
        app:layout_anchor="@id/barraCerca" />

</androidx.coordinatorlayout.widget.CoordinatorLayout>
```

```kotlin
binding.vistaCerca.editText.setOnEditorActionListener { _, _, _ ->
    binding.barraCerca.setText(binding.vistaCerca.text)
    binding.vistaCerca.hide()
    false
}
```

## Pestanyes (tabs)

Canvien entre vistes relacionades. Si vols passar-les lliscant el dit, combina-les amb `ViewPager2`.

```xml
<com.google.android.material.tabs.TabLayout
    android:id="@+id/pestanyes"
    android:layout_width="match_parent"
    android:layout_height="wrap_content">

    <com.google.android.material.tabs.TabItem
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Resum" />

    <com.google.android.material.tabs.TabItem
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Detalls" />

</com.google.android.material.tabs.TabLayout>
```

```kotlin
import com.google.android.material.tabs.TabLayout

binding.pestanyes.addOnTabSelectedListener(object : TabLayout.OnTabSelectedListener {
    override fun onTabSelected(tab: TabLayout.Tab) {
        Log.d("Components", "Pestanya ${tab.position}")
    }

    override fun onTabUnselected(tab: TabLayout.Tab) {}
    override fun onTabReselected(tab: TabLayout.Tab) {}
})
```

## Separadors i llistes

El separador (*divider*) és una línia fina entre blocs.

```xml
<com.google.android.material.divider.MaterialDivider
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    app:dividerColor="?attr/colorOutline"
    app:dividerThickness="2dp"
    app:dividerInsetStart="16dp"
    app:dividerInsetEnd="16dp" />
```

`dividerThickness` és el gruix i `dividerInsetStart` i `dividerInsetEnd` deixen un espai als costats. És només una línia: no porta text ni fills. Una alternativa senzilla és una `View` amb `layout_height="1dp"` i un `background`.

Les llistes es fan amb [RecyclerView](#/android/recyclerview). Per posar separadors entre les files:

```kotlin
import androidx.recyclerview.widget.LinearLayoutManager
import com.google.android.material.divider.MaterialDividerItemDecoration

binding.llista.addItemDecoration(
    MaterialDividerItemDecoration(this, LinearLayoutManager.VERTICAL)
)
```

## Tooltips

Un text curt d'ajuda que surt en mantenir premut un element.

```kotlin
import androidx.appcompat.widget.TooltipCompat

TooltipCompat.setTooltipText(binding.botoAfegir, "Afegir una tasca")
```

## Menús i barres de navegació

Tenen un tema propi: [Menús](#/android/menus).

## Crear vistes des del codi

Serveix quan no saps quants elements hi haurà, però són pocs. Es **infla** un layout per cada element i s'afegeix a un contenidor.

Cal un `LinearLayout` vertical amb `id` `contenidor` i un layout `item_info.xml` amb dos `TextView`: `textTitol` i `textDescripcio`.

```kotlin
// Android Studio t'afegirà l'import d'ItemInfoBinding
val elements = listOf(
    "Contrasenya" to "Canvia-la sovint",
    "Pantalla" to "Fes servir el bloqueig"
)

for ((titol, descripcio) in elements) {
    // false: encara no s'afegeix, primer omplim les dades
    val item = ItemInfoBinding.inflate(layoutInflater, binding.contenidor, false)
    item.textTitol.text = titol
    item.textDescripcio.text = descripcio
    binding.contenidor.addView(item.root)
}
```

Amb molts elements, fes servir un [RecyclerView](#/android/recyclerview): aquí es creen totes les vistes de cop.

## Toast

Un missatge curt que apareix a baix i desapareix sol. Rep tres coses: el **context** (on es mostra), el text i la durada (`Toast.LENGTH_SHORT` o `Toast.LENGTH_LONG`). Acaba sempre amb `.show()`.

```kotlin
binding.botoDesar.setOnClickListener {
    Toast.makeText(this, getString(R.string.avis_desat), Toast.LENGTH_SHORT).show()
}
```

| On ets | Què poses com a context |
| --- | --- |
| A l'Activity o dins d'una lambda | `this` |
| Dins d'un `object : Interficie { }` | `this@NomActivity` |
| En un [Fragment](#/android/fragments) | `requireContext()` |

El mateix context serveix per a `AlertDialog.Builder(this)` o `Intent(this, ...)`.

Els exemples amb `Log` i `Toast` necessiten `import android.util.Log` i `import android.widget.Toast`.

## Errors habituals

- Fer servir un tema que no és de Material: l'app es tanca en inflar el component.
- Donar al `Slider` un `value` que no encaixa amb `stepSize` o que és fora del marge: l'app es tanca.
- No posar `id` als `RadioButton` d'un grup: se'n poden quedar de marcats dos.
- Fer servir un `Switch` quan cal prémer «Desar» perquè s'apliqui: en aquest cas, millor un `CheckBox`.
- No posar `contentDescription` a botons que només tenen icona, o fer zones tàctils de menys de 48 dp.
- Oblidar `.show()` en un `Toast`, un diàleg o un selector: no apareix res.
- Acabar un `setOnLongClickListener` amb `false`: també salta el clic normal.
- Llegir un `EditText` sense `.toString()`, o convertir-lo amb `toInt()` quan és buit.
- Mostrar el mes d'un `DatePickerDialog` sense sumar-hi 1.
- Fer servir `this` com a context dins d'un `object` o d'un Fragment.
- Posar una `ProgressBar` sense l'estil horitzontal i esperar una barra.
- Canviar el fons d'un `MaterialButton` amb `android:background` en lloc de `backgroundTint`.

## Per repassar

1. Quan faries servir `RadioButton` i quan `CheckBox`?
2. Quin component posa el missatge d'error d'un camp de text?
3. Quina diferència hi ha entre `SearchBar` i `SearchView`?
4. Per què no convé crear mil vistes amb `addView`?
5. Quina diferència hi ha entre `View.GONE` i `View.INVISIBLE`?
6. Com omples un `Spinner` sense escriure cap adaptador?
7. Què val `checkedRadioButtonId` si no hi ha cap opció marcada?
8. Quin context fas servir per a un `Toast` dins d'un Fragment?

<details>
<summary>Respostes</summary>

1. `RadioButton` per triar una sola opció; `CheckBox` per triar-ne diverses.
2. `TextInputLayout`.
3. `SearchBar` és la barra visible; `SearchView`, la vista que s'obre per escriure.
4. Es creen totes de cop i gasten memòria; un `RecyclerView` les recicla.
5. `GONE` no ocupa espai; `INVISIBLE` deixa el forat.
6. Amb `android:entries="@array/nom"` i un `string-array` a `strings.xml`.
7. `-1`.
8. `requireContext()`.

</details>

## Fonts públiques

- [Documentació dels components (MDC-Android)](https://github.com/material-components/material-components-android/tree/master/docs/components)
- [Spinner](https://developer.android.com/develop/ui/views/components/spinner)
- [Diàlegs](https://developer.android.com/develop/ui/views/components/dialogs)
- [Selectors de data i hora](https://developer.android.com/develop/ui/views/components/pickers)
- [Toast](https://developer.android.com/guide/topics/ui/notifiers/toasts)
