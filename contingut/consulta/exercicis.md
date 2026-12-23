# Exercicis

Prova de resoldre'ls abans d'obrir la solució.

Per preparar l'examen tens també les [preguntes tipus test](#/consulta/test) i dos simulacres de la prova pràctica: el [primer](#/consulta/practica) i el [segon](#/consulta/practica-2).

Si vols més exercicis d'Android resolts i ordenats per tema, mira la secció d'exemples: [Activities](#/exemples/activities), [Fragments](#/exemples/fragments) i [RecyclerView](#/exemples/recyclerview).

## Comptar aprovats

A partir d'una llista de notes, mostra quantes són un 5 o més.

<details>
<summary>Solució</summary>

```kotlin
fun main() {
    val notes = listOf(4, 7, 5, 9, 3)
    var aprovades = 0

    for (nota in notes) {
        if (nota >= 5) aprovades++
    }

    println("Aprovades: $aprovades")   // Aprovades: 3
}
```

</details>

Tema relacionat: [Fonaments de Kotlin](#/kotlin/fonaments)

## Botó per esborrar

A la pantalla de la salutació, afegeix un botó que buidi el camp i el resultat.

<details>
<summary>Solució</summary>

Al layout, sota el botó de saludar:

```xml
<Button
    android:id="@+id/botoEsborrar"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="@string/esborrar" />
```

A `strings.xml`:

```xml
<string name="esborrar">Esborrar</string>
```

Dins d'`onCreate`:

```kotlin
val botoEsborrar = findViewById<Button>(R.id.botoEsborrar)

botoEsborrar.setOnClickListener {
    entradaNom.text.clear()
    textResultat.text = ""
}
```

</details>

Tema relacionat: [Layouts amb XML](#/android/layouts-xml)

## Un terç i dos terços

Fes una fila amb dos botons, «Enrere» i «Continuar». El segon ha d'ocupar el doble d'amplada que el primer.

<details>
<summary>Solució</summary>

```xml
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:orientation="horizontal">

    <Button
        android:id="@+id/botoEnrere"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_weight="1"
        android:text="@string/enrere" />

    <Button
        android:id="@+id/botoContinuar"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_weight="2"
        android:text="@string/continuar" />

</LinearLayout>
```

Amb pesos 1 i 2, l'espai es reparteix en tres parts. L'amplada ha de ser `0dp` perquè la decideixi el pes.

</details>

Tema relacionat: [Layouts amb XML](#/android/layouts-xml)

## Avís amb fons arrodonit

Fes un `TextView` amb el text «Revisa les dades» sobre un fons de color suau, amb les cantonades arrodonides (16dp) i una vora de 2dp. Fes servir recursos per al text i els colors.

<details>
<summary>Solució</summary>

A `res/values/colors.xml`:

```xml
<color name="avis_fons">#FFF4E5</color>
<color name="avis_vora">#EF6C00</color>
```

A `res/values/strings.xml`:

```xml
<string name="revisa_dades">Revisa les dades</string>
```

`res/drawable/bg_avis.xml`:

```xml
<shape xmlns:android="http://schemas.android.com/apk/res/android"
    android:shape="rectangle">
    <solid android:color="@color/avis_fons" />
    <corners android:radius="16dp" />
    <stroke
        android:width="2dp"
        android:color="@color/avis_vora" />
</shape>
```

Al layout:

```xml
<TextView
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:background="@drawable/bg_avis"
    android:padding="16dp"
    android:text="@string/revisa_dades" />
```

</details>

Tema relacionat: [Recursos](#/android/recursos)

## Un color diferent de nit

Fes que el color principal de l'app sigui `#1E4FA3` de dia i `#AFC6FF` de nit, sense tocar cap layout.

<details>
<summary>Solució</summary>

A `res/values/colors.xml`:

```xml
<color name="primari">#1E4FA3</color>
<color name="primari_nit">#AFC6FF</color>
```

A `res/values/themes.xml` (amb el nom de tema del teu projecte):

```xml
<style name="Theme.LaMevaApp" parent="Theme.Material3.DayNight.NoActionBar">
    <item name="colorPrimary">@color/primari</item>
</style>
```

Crea `res/values-night/themes.xml` amb **el mateix nom** de tema:

```xml
<resources>
    <style name="Theme.LaMevaApp" parent="Theme.Material3.DayNight.NoActionBar">
        <item name="colorPrimary">@color/primari_nit</item>
    </style>
</resources>
```

Els components que fan servir `colorPrimary` canvien sols. Prova-ho activant el tema fosc a l'emulador.

</details>

Tema relacionat: [Temes i estils](#/android/temes-estils)

## Major o menor d'edat

Una pantalla té un camp `entradaEdat`, un botó `botoComprovar` i un text `textResultat`. En prémer el botó, mostra «Falta l'edat» si el camp és buit o no és un número, «Menor d'edat» si és menys de 18 i «Major d'edat» en la resta de casos. L'app no s'ha de tancar mai.

<details>
<summary>Solució</summary>

Dins d'`onCreate`, amb view binding:

```kotlin
binding.botoComprovar.setOnClickListener {
    val edat = binding.entradaEdat.text.toString().toIntOrNull()

    binding.textResultat.text = when {
        edat == null -> "Falta l'edat"
        edat < 18 -> "Menor d'edat"
        else -> "Major d'edat"
    }
}
```

`toIntOrNull()` torna `null` en lloc de tancar l'app. El `when` sense argument comprova les condicions en ordre. Al layout, posa `android:inputType="number"` al camp, i en una app de debò, els textos a `strings.xml`.

</details>

Temes relacionats: [Components](#/android/components), [Fonaments de Kotlin](#/kotlin/fonaments)

## Anar i tornar entre Fragments

L'Activity mostra `PrimerFragment`, que té un botó `botoSeguent`. En prémer-lo s'ha de veure `SegonFragment`, que té un botó `botoTornar`. Tant aquest botó com el botó Enrere del mòbil han de tornar al primer.

<details>
<summary>Solució</summary>

A l'Activity, dins d'`onCreate` (el layout té un `FragmentContainerView` buit amb `id` `contenidor`):

```kotlin
if (savedInstanceState == null) {
    supportFragmentManager.beginTransaction()
        .replace(R.id.contenidor, PrimerFragment())
        .commit()   // el primer, sense addToBackStack
}
```

A `PrimerFragment`, dins d'`onViewCreated`:

```kotlin
binding.botoSeguent.setOnClickListener {
    parentFragmentManager.beginTransaction()
        .replace(R.id.contenidor, SegonFragment())
        .addToBackStack(null)   // perquè Enrere hi torni
        .commit()
}
```

A `SegonFragment`, dins d'`onViewCreated`:

```kotlin
binding.botoTornar.setOnClickListener {
    parentFragmentManager.popBackStack()
}
```

</details>

Tema relacionat: [Fragments](#/android/fragments)

## Tasques fetes més clares

A la llista de tasques del tema de RecyclerView, afegeix a `Tasca` un camp `feta: Boolean`. Les tasques fetes s'han de veure semitransparents. Comprova-ho amb una llista prou llarga per fer desplaçament.

<details>
<summary>Solució</summary>

```kotlin
data class Tasca(
    val id: Int,
    val titol: String,
    val detall: String,
    val feta: Boolean
)
```

A `onBindViewHolder`:

```kotlin
val tasca = tasques[position]
holder.binding.textTitol.text = tasca.titol
holder.binding.textDetall.text = tasca.detall
holder.itemView.alpha = if (tasca.feta) 0.5f else 1f   // sempre els dos casos
holder.itemView.setOnClickListener { onClic(tasca) }
```

Si només posessis `0.5f` quan està feta, en fer desplaçament algunes tasques pendents també es veurien clares, perquè les files es reciclen.

</details>

Tema relacionat: [RecyclerView](#/android/recyclerview)
