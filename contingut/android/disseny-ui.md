# Disseny d'interfície

Material Design: com fer que l'app sigui clara, coherent i accessible.

> La biblioteca Material per a vistes (MDC-Android) està en manteniment. Es pot fer servir amb XML, però Google recomana Jetpack Compose per a projectes nous. [Més informació](https://github.com/material-components/material-components-android).

## Per a què serveix

**Material Design** és el sistema de disseny de Google, presentat el 2014. Dona unes pautes comunes de color, forma, lletra i moviment perquè les apps es facin servir de manera semblant a tot arreu, i alhora es puguin personalitzar. La versió actual és **Material 3**.

## Com funciona

- Un **tema** és el conjunt de colors, lletres i formes de tota l'app. Es defineix a `res/values/themes.xml`.
- Un **token** o **rol** és un nom amb una funció (per exemple, `colorPrimary`). Els components demanen el rol, no un color concret.
- Si canvies el tema, canvien tots els components alhora.

## Colors

| Rol (atribut) | On es fa servir |
| --- | --- |
| `colorPrimary` | Accions i elements principals |
| `colorPrimaryContainer` | Fons destacats però més suaus |
| `colorSecondary`, `colorTertiary` | Accents i detalls |
| `colorSurface` | Fons de pantalles i components: targetes, menús, diàlegs |
| `colorSurfaceContainer` | Zones que s'han de distingir del fons |
| `android:colorBackground` | Fons general de la pantalla (el seu text, `colorOnBackground`) |
| `colorError` | Avisos de problemes |
| `colorOnPrimary`, `colorOnSurface`, `colorOnError`... | Text i icones **a sobre** del color corresponent |
| `colorOnSurfaceVariant` | Text secundari, menys destacat |

La regla més important: cada color va amb la seva parella `On`. Si el fons és `colorPrimary`, el text és `colorOnPrimary`. Una targeta és **Surface** (i el seu text, **On Surface**), no Primary.

En materials de Material 2 veuràs `colorPrimaryVariant` i `colorSecondaryVariant`. A Material 3 ja no es fan servir: el seu paper el fan els rols `Container` i els nous colors d'accent.

### Definir el tema

Serveix per posar els teus colors a tota l'app. A `res/values/colors.xml`:

```xml
<resources>
    <color name="blau_fosc">#1E4FA3</color>
    <color name="blau_clar">#D8E2FF</color>
    <color name="blanc">#FFFFFF</color>
    <color name="text_fosc">#001A41</color>
</resources>
```

A `res/values/themes.xml` (fes servir el nom de tema que ja té el teu projecte):

```xml
<resources>
    <style name="Theme.LaMevaApp" parent="Theme.Material3.DayNight.NoActionBar">
        <item name="colorPrimary">@color/blau_fosc</item>
        <item name="colorOnPrimary">@color/blanc</item>
        <item name="colorPrimaryContainer">@color/blau_clar</item>
        <item name="colorOnPrimaryContainer">@color/text_fosc</item>
    </style>
</resources>
```

Posa als colors noms que descriguin com són (`blau_fosc`) i no per a què serveixen.

Com s'activa un tema, l'herència, el mode fosc i els estils s'expliquen a [Temes i estils](#/android/temes-estils). Com es defineixen els colors a `colors.xml`, a [Recursos](#/android/recursos).

### Mode fosc

Un tema `DayNight` canvia sol entre clar i fosc. Per tenir colors propis de nit, crea `res/values-night/` amb la versió fosca. No escriguis colors fixos als layouts; demana el rol:

```xml
<TextView
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="Títol"
    android:textColor="?attr/colorOnSurface" />
```

`?attr/` vol dir «agafa el valor que digui el tema».

### Colors dinàmics

A partir d'Android 12, l'app pot agafar els colors del fons de pantalla de l'usuari. En versions anteriors es fan servir els del teu tema.

```kotlin
import android.app.Application
import com.google.android.material.color.DynamicColors

class LaMevaApp : Application() {
    override fun onCreate() {
        super.onCreate()
        DynamicColors.applyToActivitiesIfAvailable(this)
    }
}
```

Cal indicar la classe al manifest, dins de l'etiqueta `application`: `android:name=".LaMevaApp"`.

## Elevació

És la distància d'un element respecte del fons, i indica què hi ha per sobre de què. Es pot veure amb una **ombra** o amb un **to** de color diferent.

- A una vista qualsevol: `android:elevation="4dp"`. A una targeta: `app:cardElevation`.
- Deixa l'elevació que porten els components de Material 3.
- Fes servir pocs nivells.
- Exemples: un botó flotant que se separa del contingut o un diàleg que passa al davant.

## Icones

- Les trobes a [Material Symbols](https://fonts.google.com/icons).
- A Android Studio: **New > Vector Asset** afegeix la icona a `res/drawable/` com a **vector** (un dibuix que no es pixela en canviar de mida).
- Material Symbols és també una lletra variable: se'n pot canviar el gruix, el farciment i la mida òptica.
- Si una icona és un botó o dona informació, posa-li `contentDescription`.

## Formes

Les cantonades dels components també surten del tema. Pots canviar una sola imatge o component amb un estil de forma. Aquest exemple fa una imatge amb dues cantonades molt arrodonides (forma asimètrica).

A `res/values/themes.xml`:

```xml
<style name="FormaAsimetrica">
    <item name="cornerFamily">rounded</item>
    <item name="cornerSize">0dp</item>
    <item name="cornerSizeTopLeft">32dp</item>
    <item name="cornerSizeBottomRight">32dp</item>
</style>
```

Al layout:

```xml
<com.google.android.material.imageview.ShapeableImageView
    android:layout_width="120dp"
    android:layout_height="120dp"
    android:contentDescription="Fotografia"
    android:scaleType="centerCrop"
    android:src="@android:drawable/ic_menu_gallery"
    app:shapeAppearanceOverlay="@style/FormaAsimetrica" />
```

## Tipografia

Material 3 té una escala d'estils: **display**, **headline**, **title**, **body** i **label**, cadascun en mida gran, mitjana i petita. Són 15 estils base; la versió més recent hi afegeix 15 variants destacades. `android:textAppearance` aplica un d'aquests estils (mida i gruix alhora). Si vols canviar el text a mà, tens `textSize` (en `sp`), `textStyle` (`bold`, `italic`, `normal`) i `fontFamily` (tipus de lletra).

```xml
<TextView
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="Títol de secció"
    android:textAppearance="?attr/textAppearanceHeadlineSmall" />

<TextView
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="Text normal"
    android:textAppearance="?attr/textAppearanceBodyMedium" />
```

## Moviment

Les animacions ajuden a entendre què ha canviat. Les versions recents de Material 3 es basen en un sistema de **física** (molles) en lloc de fixar la durada i la corba de cada animació. Els components de Material ja porten les seves animacions.

## Accessibilitat

- Zones que es poden tocar: com a mínim **48 × 48 dp**.
- Contrast del text amb el fons: **4,5:1** per al text petit i **3:1** per al text gran.
- Mides de text en `sp`, perquè respectin l'ajust de l'usuari.
- `contentDescription` a les imatges i botons sense text. Un lector de pantalla com TalkBack el llegirà.
- No donis una informació només amb el color.

## Errors habituals

- Escriure colors fixos al layout: en mode fosc el text no es llegeix.
- Canviar `colorPrimary` sense canviar `colorOnPrimary`: es perd el contrast.
- Fer servir atributs de Material 3 amb un tema que no és `Theme.Material3`: l'app es pot tancar.
- Barrejar massa colors, formes i nivells d'elevació.

## Per repassar

1. Per a què serveix `colorOnPrimary`?
2. Quina carpeta guarda els colors del mode fosc?
3. Quina és la mida mínima d'una zona tàctil?
4. Per què és millor `?attr/colorOnSurface` que un color fix?

<details>
<summary>Respostes</summary>

1. És el color del text i les icones que van sobre `colorPrimary`.
2. `res/values-night/`.
3. 48 × 48 dp.
4. S'adapta al tema i al mode fosc.

</details>

## Fonts públiques

- [Colors a MDC-Android](https://github.com/material-components/material-components-android/blob/master/docs/theming/Color.md)
- [Tipografia](https://github.com/material-components/material-components-android/blob/master/docs/theming/Typography.md)
- [Formes](https://github.com/material-components/material-components-android/blob/master/docs/theming/Shape.md)
- [Fer apps accessibles](https://developer.android.com/guide/topics/ui/accessibility/apps)
- [Material Symbols](https://fonts.google.com/icons)
- [Presentació de Google: App UI Design](https://goo.gle/3qMZ4A2)
