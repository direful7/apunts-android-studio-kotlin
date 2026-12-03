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
| Activi o desactivi una cosa a l'instant | Switch |
| Triï un valor dins d'un marge | Slider |
| Escrigui text | Camp de text |
| Triï una data o una hora | Selector de data o hora |
| Confirmi abans de continuar | Diàleg |
| Cerqui | Cercador |
| Canviï de vista dins la mateixa pantalla | Pestanyes |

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

El **FAB** (*floating action button*) és el botó flotant de l'acció principal. `contentDescription` el descriu per als lectors de pantalla. Per triar entre opcions en una fila de botons veuràs sovint `MaterialButtonToggleGroup` (botons segmentats); Material els està marcant com a obsolets a favor dels [grups de botons](https://github.com/material-components/material-components-android/blob/master/docs/components/ButtonGroup.md).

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

Permet marcar diverses opcions independents.

```xml
<CheckBox
    android:id="@+id/casellaAvisos"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="Vull rebre avisos" />
```

```kotlin
binding.casellaAvisos.setOnCheckedChangeListener { _, marcada ->
    Log.d("Components", "Avisos: $marcada")
}
```

## RadioButton

Només se'n pot triar un de cada `RadioGroup`. Cada botó necessita un `id`.

```xml
<RadioGroup
    android:id="@+id/grupMida"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content">

    <RadioButton
        android:id="@+id/midaPetita"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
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
```

## Switch

Un interruptor per a un ajust que s'aplica a l'instant.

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

## Diàlegs

Una finestra que demana una decisió. El `null` del segon botó vol dir «només tanca».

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
    android:layout_height="wrap_content" />
```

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

Els exemples amb `Log` i `Toast` necessiten `import android.util.Log` i `import android.widget.Toast`.

## Errors habituals

- Fer servir un tema que no és de Material: l'app es tanca en inflar el component.
- Donar al `Slider` un `value` que no encaixa amb `stepSize` o que és fora del marge: l'app es tanca.
- No posar `id` als `RadioButton` d'un grup: se'n poden quedar de marcats dos.
- Fer servir un `Switch` quan cal prémer «Desar» perquè s'apliqui: en aquest cas, millor un `CheckBox`.
- No posar `contentDescription` a botons que només tenen icona.

## Per repassar

1. Quan faries servir `RadioButton` i quan `CheckBox`?
2. Quin component posa el missatge d'error d'un camp de text?
3. Quina diferència hi ha entre `SearchBar` i `SearchView`?
4. Per què no convé crear mil vistes amb `addView`?

<details>
<summary>Respostes</summary>

1. `RadioButton` per triar una sola opció; `CheckBox` per triar-ne diverses.
2. `TextInputLayout`.
3. `SearchBar` és la barra visible; `SearchView`, la vista que s'obre per escriure.
4. Es creen totes de cop i gasten memòria; un `RecyclerView` les recicla.

</details>

## Fonts públiques

- [Documentació dels components (MDC-Android)](https://github.com/material-components/material-components-android/tree/master/docs/components)
