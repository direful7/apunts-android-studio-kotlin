# Temes i estils

Com canviar l'aspecte de tota l'app des d'un sol lloc i com reaprofitar l'estil d'una vista.

## Per a què serveix

Un **tema** és el conjunt de colors, lletres, formes i barres que afecta tota l'app o tota una pantalla: si canvies `colorPrimary` al tema, canvien tots els botons alhora. Un **estil** agrupa uns quants atributs d'una vista per no haver-los de repetir en cada `TextView` o botó.

## Com funciona

### On s'activa el tema

El tema s'activa al manifest amb `android:theme="@style/NomDelTema"`.

```xml
<application
    android:icon="@mipmap/ic_launcher"
    android:label="@string/app_name"
    android:theme="@style/Theme.LaMevaApp">

    <activity
        android:name=".MainActivity"
        android:exported="true" />

    <!-- Aquesta pantalla té un tema propi -->
    <activity
        android:name=".AjustosActivity"
        android:theme="@style/Theme.LaMevaApp.Fosc" />

</application>
```

| On | Abast |
| --- | --- |
| `<application android:theme="...">` | Tota l'app |
| `<activity android:theme="...">` | Només aquella pantalla. Mana sobre el de l'app |
| `tools:theme="..."` en un layout | Només la vista prèvia de l'editor. No canvia l'app |

### themes.xml i el pare

Els temes es defineixen a `res/values/themes.xml` amb `<style name="..." parent="...">`. El **pare** (`parent`) decideix la base: si hi ha components de Material, si és clar o fosc i si té barra superior. A dins, cada `<item>` canvia un atribut.

```xml
<resources>
    <style name="Theme.LaMevaApp" parent="Theme.Material3.DayNight.NoActionBar">
        <item name="colorPrimary">@color/blau_fosc</item>
    </style>
</resources>
```

| Part del pare | Què decideix |
| --- | --- |
| `Theme.Material3...` | Material 3: el recomanat avui |
| `Theme.MaterialComponents...` | Material 2. És el que veuràs a molts materials de classe i també serveix per als components de Material |
| `Theme.AppCompat...` | Sense components de Material: un `MaterialButton`, un `Slider` o una `MaterialCardView` tanquen l'app |
| `...Light...` | Sempre clar |
| `...DayNight...` | Canvia sol entre clar i fosc segons el mòbil |
| `...NoActionBar` | Sense barra superior: hi pots posar la teva `Toolbar` |
| `android:Theme.Material...` | Tema del sistema. No funciona amb `AppCompatActivity`: l'app es tanca |

Molts exemples de classe fan servir `Theme.MaterialComponents.DayNight.NoActionBar`. Funciona igual que aquí; si comences un projecte nou, la plantilla d'Android Studio ja posa un tema de Material 3.

### Herència entre temes

Un tema fill rep tots els atributs del pare i només canvia els que torna a escriure. Hi ha dues maneres d'indicar el pare:

- Amb el **nom**: `Theme.LaMevaApp.Fosc` hereta de `Theme.LaMevaApp`, el que hi ha abans de l'últim punt. Només funciona amb temes teus.
- Amb `parent="..."`. Si hi és, mana sobre el nom.

```xml
<!-- Hereta de Theme.LaMevaApp pel nom -->
<style name="Theme.LaMevaApp.Fosc">
    <item name="colorPrimary">@color/blau_nit</item>
</style>

<!-- Treure la barra superior a mà: calen els dos atributs -->
<style name="Theme.LaMevaApp.SenseBarra" parent="Theme.Material3.DayNight">
    <item name="windowNoTitle">true</item>
    <item name="windowActionBar">false</item>
</style>
```

Si només poses un dels dos atributs, la barra pot continuar sortint. La manera curta és triar un pare acabat en `NoActionBar`.

### Atributs del tema

Cada `<item>` dona un valor a un atribut. Els de Material s'escriuen sense prefix (`colorPrimary`); els del sistema, amb `android:` (`android:colorBackground`).

```xml
<style name="Theme.LaMevaApp" parent="Theme.Material3.DayNight.NoActionBar">
    <item name="colorPrimary">@color/blau_fosc</item>
    <item name="colorOnPrimary">@color/blanc</item>
    <item name="colorSecondary">@color/blau_cel</item>
    <item name="colorSurface">@color/blanc</item>
    <item name="colorOnSurface">@color/gris_fosc</item>
    <item name="android:colorBackground">@color/fons</item>
</style>
```

| Atribut | Rol |
| --- | --- |
| `colorPrimary` / `colorOnPrimary` | Color principal (botons, barres) / text a sobre |
| `colorSecondary` / `colorOnSecondary` | Color d'accent / contingut a sobre |
| `colorSurface` / `colorOnSurface` | Targetes i menús / text a sobre |
| `android:colorBackground` | Fons general de la pantalla |
| `colorError` | Errors |

Tens la llista completa de rols a [Disseny d'interfície](#/android/disseny-ui).

Per fer servir un color del tema en una vista, escriu `?attr/`:

```xml
<TextView
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:background="?attr/colorSurface"
    android:text="@string/salutacio"
    android:textColor="?attr/colorOnSurface" />
```

`?attr/colorOnSurface` agafa el valor del tema actiu, de dia o de nit. `@color/gris_fosc` és sempre el mateix color.

A classe pots veure `android:statusBarColor` per pintar la barra d'estat. Des d'Android 15 està obsolet: les apps preparades per a Android 15 es dibuixen de vora a vora i la barra d'estat és transparent, de manera que aquest color no té efecte. Mira l'apartat d'insets a [Menús](#/android/menus).

### Mode fosc

El tema fosc es defineix en una carpeta paral·lela, `res/values-night/`, amb un `themes.xml` que té **el mateix nom de tema**. Android tria l'un o l'altre segons el mode del mòbil. Perquè canviï, el pare ha de ser `DayNight`.

```xml
<!-- res/values/themes.xml -->
<style name="Theme.LaMevaApp" parent="Theme.Material3.DayNight.NoActionBar">
    <item name="colorPrimary">@color/blau_fosc</item>
</style>

<!-- res/values-night/themes.xml: mateix nom, un altre color -->
<style name="Theme.LaMevaApp" parent="Theme.Material3.DayNight.NoActionBar">
    <item name="colorPrimary">@color/blau_clar</item>
</style>
```

| Fitxer | Quan es fa servir |
| --- | --- |
| `res/values/themes.xml` | Mode clar (per defecte) |
| `res/values-night/themes.xml` | Mode fosc |
| `res/values/colors.xml` | Colors de dia |
| `res/values-night/colors.xml` | Colors de nit, amb els mateixos noms |

El nom de la carpeta ha de ser exactament `values-night`.

### Estils de vista

Un estil agrupa atributs d'una vista. Es defineix amb `<style name="...">` (a `res/values/styles.xml` o a `themes.xml`) i s'aplica amb `style="@style/Nom"`.

```xml
<!-- res/values/styles.xml -->
<resources>
    <style name="TitolGran">
        <item name="android:textSize">24sp</item>
        <item name="android:textStyle">bold</item>
        <item name="android:textColor">?attr/colorPrimary</item>
    </style>
</resources>
```

```xml
<!-- res/layout/activity_main.xml -->
<TextView
    style="@style/TitolGran"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="@string/titol" />
```

- `style` s'escriu sense `android:` al davant.
- Dins de l'estil, cada atribut porta el seu prefix: `android:textSize`.
- Si la vista té el mateix atribut, guanya el de la vista. L'ordre és: **vista > estil > tema**.
- Un punt al nom vol dir herència (`TitolGran.Vermell` hereta de `TitolGran`). Per a un estil sense pare, posa un nom sense punts.
- Els atributs `layout_*` (amplada, alçada, marges) sí que funcionen dins d'un estil aplicat amb `style`, però no dins d'un tema. Perquè el layout es llegeixi millor, aquests apunts els deixen a la vista.

### Barra superior pròpia (Toolbar)

Amb un tema `NoActionBar`, la barra la dibuixes tu. Si la vols fer servir en diverses pantalles, posa-la en un fitxer propi i inclou-la amb `<include>`.

`res/layout/barra.xml`:

```xml
<com.google.android.material.appbar.MaterialToolbar
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:id="@+id/barra"
    android:layout_width="match_parent"
    android:layout_height="?attr/actionBarSize"
    android:background="?attr/colorPrimary"
    app:title="@string/app_name"
    app:titleTextColor="?attr/colorOnPrimary" />
```

`res/layout/activity_main.xml`:

```xml
<LinearLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical">

    <include
        android:id="@+id/capcalera"
        layout="@layout/barra" />

    <!-- resta de la pantalla -->

</LinearLayout>
```

Als materials de classe pots veure `androidx.appcompat.widget.Toolbar` amb `android:theme="@style/ThemeOverlay.AppCompat.Dark.ActionBar"`, que posa el text i les icones en blanc. `MaterialToolbar` és la versió de Material i ja agafa els colors del tema.

Convertir-la en la barra de l'Activity (`setSupportActionBar`) i afegir-hi un menú és codi: ho tens a [Menús](#/android/menus). Amb view binding, la barra inclosa és `binding.capcalera.barra`.

## Exemple de codi

### Què fa l'exemple

Una plantilla completa de tema de dia i de nit: manifest, temes i colors. Si has de fer un tema nou amb mode fosc, copia-la i canvia els noms i els colors.

### AndroidManifest.xml

```xml
<application android:theme="@style/Theme.LaMevaApp">
    <!-- activities -->
</application>
```

### res/values/colors.xml

```xml
<resources>
    <color name="primari">#1E4FA3</color>
    <color name="primari_nit">#AFC6FF</color>
    <color name="sobre_primari">#FFFFFF</color>
    <color name="sobre_primari_nit">#002D6E</color>
    <color name="fons">#FAF9FD</color>
    <color name="fons_nit">#121318</color>
</resources>
```

### res/values/themes.xml

```xml
<resources>
    <style name="Theme.LaMevaApp" parent="Theme.Material3.DayNight.NoActionBar">
        <item name="colorPrimary">@color/primari</item>
        <item name="colorOnPrimary">@color/sobre_primari</item>
        <item name="android:colorBackground">@color/fons</item>
    </style>
</resources>
```

### res/values-night/themes.xml

```xml
<resources>
    <style name="Theme.LaMevaApp" parent="Theme.Material3.DayNight.NoActionBar">
        <item name="colorPrimary">@color/primari_nit</item>
        <item name="colorOnPrimary">@color/sobre_primari_nit</item>
        <item name="android:colorBackground">@color/fons_nit</item>
    </style>
</resources>
```

- El manifest activa `Theme.LaMevaApp` a tota l'app.
- Els dos fitxers de temes tenen el mateix nom de tema i colors diferents.
- Aquí els colors de nit tenen noms propis i són tots a `values/colors.xml`. L'altra opció és fer servir els mateixos noms a `values/colors.xml` i a `values-night/colors.xml`.
- Pare de Material + `DayNight` + `NoActionBar` és la base més segura.

## Errors habituals

- Fer servir un pare `AppCompat` amb components de Material: l'app es tanca en obrir la pantalla.
- Fer `setSupportActionBar` amb un tema que ja té barra: l'app es tanca. Tria un pare `NoActionBar`.
- Escriure malament la carpeta `values-night` o canviar el nom del tema: no hi ha mode fosc.
- Fer servir un pare que no és `DayNight`: el mode fosc no canvia res.
- Posar `@color/...` on calia `?attr/...`: el color no segueix el tema.
- Posar només un dels dos atributs per treure la barra.
- Canviar el tema amb `tools:theme`: només canvia la vista prèvia.
- Escriure `android:style` en lloc de `style`.
- Fer servir al tema un `@color/...` que no existeix a `colors.xml`, o un nom de tema al manifest que no coincideix amb `themes.xml`.

## Per repassar

1. On s'activa el tema de tota l'app?
2. De quin tema hereta `Theme.LaMevaApp.Fosc` si no té `parent`?
3. Què passa si el tema té barra i crides `setSupportActionBar`?
4. Quina diferència hi ha entre `?attr/colorPrimary` i `@color/blau_fosc`?
5. On va el tema del mode fosc i com s'ha de dir?
6. Si un estil diu `textSize` 24sp i la vista diu 12sp, quina mida es veu?

<details>
<summary>Respostes</summary>

1. Al manifest, a `<application android:theme="...">`.
2. De `Theme.LaMevaApp`.
3. L'app es tanca.
4. `?attr/` agafa el valor del tema actiu i canvia de dia a nit; `@color/` és sempre igual.
5. A `res/values-night/themes.xml`, amb el mateix nom que el tema de dia.
6. 12sp: la vista mana sobre l'estil.

</details>

## Fonts públiques

- [Estils i temes](https://developer.android.com/develop/ui/views/theming/themes)
- [Tema fosc](https://developer.android.com/develop/ui/views/theming/darktheme)
- [Temes de Material (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/theming/Color.md)
- [Mostrar el contingut de vora a vora](https://developer.android.com/develop/ui/views/layout/edge-to-edge)
