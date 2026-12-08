# Recursos: textos, colors i imatges

Com es guarden fora del codi els textos, els colors i les imatges, i com es fan servir des de l'XML i des de Kotlin.

## Per a què serveix

Un **recurs** és un fitxer que no és codi: textos, colors, imatges, pantalles. Si el text d'un botó és a `strings.xml`, el pots canviar o traduir en un sol lloc i s'actualitza a tota l'app, sense tocar el codi.

## Com funciona

### La carpeta res

Cada tipus de recurs va a la seva carpeta dins de `app/src/main/res/`. Si un recurs és en una carpeta equivocada, no es troba.

| Carpeta | Què guarda | Exemple |
| --- | --- | --- |
| `drawable` | Imatges (PNG, JPG, WEBP) i dibuixos XML: vectors i formes | `foto_perfil.png`, `ic_check.xml` |
| `layout` | Pantalles | `activity_main.xml` |
| `mipmap` | Només la icona de l'app | `ic_launcher` |
| `values` | Textos, colors i temes | `strings.xml`, `colors.xml`, `themes.xml` |
| `values-night` | El mateix per al mode fosc | `themes.xml`, `colors.xml` |
| `values-ca`, `values-es`... | Traduccions | `strings.xml` amb els mateixos noms |
| `menu`, `anim`, `font`, `raw` | Menús, animacions, lletres i fitxers solts | `menu_principal.xml` |

El manifest també fa servir recursos: la icona (`@mipmap/ic_launcher`), el nom (`@string/app_name`) i el tema (`@style/Theme.LaMevaApp`). El tema s'explica a [Temes i estils](#/android/temes-estils).

### Noms i accés

- El nom del recurs és el nom del fitxer sense extensió: `foto_perfil.png` és `foto_perfil`.
- Només minúscules, números i guions baixos, i no pot començar per un número. Una majúscula, un espai, un guió, un punt o un accent donen error de compilació.
- Prefixos habituals: `ic_` per a icones, `bg_` per a fons, `img_` per a fotos.
- Si canvies el nom d'un fitxer, canvia també les referències (Android Studio ho fa amb **Refactor > Rename**).

| Tipus | A l'XML | A Kotlin |
| --- | --- | --- |
| Imatge | `@drawable/nom` | `R.drawable.nom` |
| Text | `@string/nom` | `R.string.nom` |
| Color | `@color/nom` | `R.color.nom` |
| Icona de l'app | `@mipmap/ic_launcher` | `R.mipmap.ic_launcher` |
| Id d'una vista | `@+id/nom` (crear), `@id/nom` (fer-hi referència) | `R.id.nom` |

`R.string.salutacio` és un número que identifica el recurs, no el text. Per obtenir el valor real:

```kotlin
import androidx.core.content.ContextCompat

val text = getString(R.string.salutacio)                     // String
val color = ContextCompat.getColor(this, R.color.blau_fosc)  // color; this és l'Activity
binding.imatgePerfil.setImageResource(R.drawable.foto_perfil)
binding.textSalutacio.setText(R.string.salutacio)            // setText accepta l'id del text
```

## Textos: strings.xml

Tots els textos de l'app van a `res/values/strings.xml`. Cada un és un `<string>` amb un `name` en minúscules i guions baixos.

```xml
<resources>
    <string name="app_name">La meva app</string>
    <string name="salutacio">Hola</string>
    <string name="nom_usuari">Nom d\'usuari</string>
    <string name="avis">L\'app s\'ha actualitzat</string>
</resources>
```

- L'apòstrof i les cometes s'escapen amb una barra: `\'` i `\"`. Sense la barra, el fitxer no compila. En català passa sovint: `d\'usuari`, `l\'app`.
- A l'XML: `android:text="@string/salutacio"` o `android:hint="@string/nom_usuari"`.
- Un text escrit a mà a `android:text` dona l'avís *hardcoded string*. Posa el cursor a sobre, prem **Alt+Enter** i tria **Extract string resource**: Android Studio el passa a `strings.xml`.
- Per traduir, crea `res/values-ca/strings.xml`, `res/values-es/strings.xml`... amb els **mateixos noms** i els textos traduïts.
- Un text amb dades: `<string name="benvinguda">Hola, %1$s!</string>` i `getString(R.string.benvinguda, nom)`.
- Una llista de textos (per exemple, les opcions d'un [Spinner](#/android/components)) és un `<string-array>` amb `<item>` a dins.

## Colors: colors.xml

Els colors es defineixen a `res/values/colors.xml` amb un nom propi. El valor és hexadecimal: `#RRGGBB`, o `#AARRGGBB` si vols transparència. **La transparència (alfa) va al davant**: `00` és transparent i `FF`, opac.

```xml
<resources>
    <color name="blau_fosc">#1E4FA3</color>
    <color name="blau_suau">#E8EFFE</color>
    <color name="negre">#000000</color>
    <color name="vel">#80000000</color>   <!-- negre a mitja transparència -->
</resources>
```

El sistema també en té de fets: `@android:color/white`, `@android:color/black`, `@android:color/transparent`.

| Atribut | Què pinta |
| --- | --- |
| `android:textColor` | El text |
| `android:background` | El fons de la vista |
| `android:backgroundTint` | El tint del fons (botons) |
| `app:tint` | El tint d'una icona o imatge |

```xml
<TextView
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:background="@color/blau_suau"
    android:text="@string/salutacio"
    android:textColor="@color/blau_fosc" />
```

```kotlin
binding.textSalutacio.setTextColor(ContextCompat.getColor(this, R.color.blau_fosc))
```

Per al mode fosc, crea `res/values-night/colors.xml` amb els mateixos noms i uns altres valors. Encara millor: als layouts, fes servir els **rols de color** del tema (`?attr/colorOnSurface`), que canvien sols de dia a nit. Ho tens a [Disseny d'interfície](#/android/disseny-ui).

## Imatges

### ImageView

`ImageView` mostra una imatge de `res/drawable`. Per afegir-la, copia el fitxer a la carpeta `drawable` o fes servir el **Resource Manager** (**View > Tool Windows > Resource Manager**).

```xml
<ImageView
    android:id="@+id/imatgePerfil"
    android:layout_width="120dp"
    android:layout_height="120dp"
    android:contentDescription="@string/desc_foto_perfil"
    android:scaleType="centerCrop"
    android:src="@drawable/foto_perfil" />
```

`contentDescription` descriu la imatge per als lectors de pantalla. Si la imatge és només decorativa, posa-hi `@null`.

`scaleType` diu com s'encaixa la imatge al marc de l'`ImageView`:

| Valor | Resultat |
| --- | --- |
| `fitCenter` (per defecte) | Sencera, proporcional i centrada |
| `centerCrop` | Omple el marc i retalla el que sobra |
| `fitXY` | Omple el marc i la deforma |
| `center` | Mida original, centrada |
| `centerInside` | Com `fitCenter`, però no l'amplia mai |

Per omplir el marc sense deformar, `centerCrop`.

### Tipus d'imatge i icones

- **Bitmap**: PNG, JPG o WEBP. Per a fotos.
- **Vector**: un XML que es pot fer gran sense pixelar-se. Per a icones. A Android Studio: clic dret a `drawable` > **New > Vector Asset > Clip Art** genera `ic_nom.xml`. Les icones surten de [Material Symbols](https://fonts.google.com/icons).
- **Shape**: un XML que dibuixa una forma. Per a fons (més avall).

Les icones i les imatges van a `drawable`, mai a `mipmap`.

### Icona al costat d'un text

Un `TextView` o un `Button` poden portar una icona enganxada al text.

```xml
<TextView
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:drawablePadding="8dp"
    android:drawableStart="@drawable/ic_settings"
    android:text="@string/ajustos" />
```

| Atribut | On posa la icona |
| --- | --- |
| `drawableStart` | Abans del text |
| `drawableEnd` | Després del text |
| `drawableTop`, `drawableBottom` | A sobre o a sota |
| `drawablePadding` | Espai entre la icona i el text |

També existeixen `drawableLeft` i `drawableRight`, però `Start` i `End` respecten els idiomes que s'escriuen de dreta a esquerra. La icona ha d'existir a `drawable` amb aquest nom.

### Forma: fons arrodonit

Un **shape** és un XML a `res/drawable` que dibuixa una forma sense imatge: color de fons, cantonades i vora. Es fa servir com a fons d'una vista.

`res/drawable/bg_caixa.xml`:

```xml
<shape xmlns:android="http://schemas.android.com/apk/res/android"
    android:shape="rectangle">
    <solid android:color="@color/blau_suau" />
    <corners android:radius="12dp" />
    <stroke
        android:width="1dp"
        android:color="@color/blau_fosc" />
</shape>
```

```xml
<TextView
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:background="@drawable/bg_caixa"
    android:padding="16dp"
    android:text="@string/salutacio" />
```

| Etiqueta | Què fa |
| --- | --- |
| `<shape android:shape="rectangle">` | L'arrel i el tipus de forma |
| `<solid android:color>` | Color de fons |
| `<corners android:radius>` | Cantonades arrodonides |
| `<stroke android:width android:color>` | Vora |

El `padding` de la vista evita que el text toqui la vora.

## Exemple de codi

### Què fa l'exemple

Una targeta de perfil que ajunta tot el tema: imatge, textos de `strings.xml`, colors, un separador i una barra de progrés. Fa servir components de Material, que s'expliquen a [Components](#/android/components).

### Els recursos

`res/values/strings.xml`:

```xml
<string name="nom_perfil">Usuari de prova</string>
<string name="desc_foto_perfil">Foto de perfil</string>
```

A `res/values/colors.xml` calen `blau_fosc` i `blau_suau`, i a `res/drawable`, una imatge `foto_perfil`.

### La pantalla: res/layout/activity_main.xml

```xml preview
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:padding="16dp">

    <com.google.android.material.card.MaterialCardView
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        app:cardBackgroundColor="@color/blau_suau"
        app:cardCornerRadius="12dp"
        app:cardElevation="4dp">

        <!-- La targeta només té un fill -->
        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:orientation="vertical"
            android:padding="16dp">

            <ImageView
                android:id="@+id/imatgePerfil"
                android:layout_width="96dp"
                android:layout_height="96dp"
                android:contentDescription="@string/desc_foto_perfil"
                android:scaleType="centerCrop"
                android:src="@drawable/foto_perfil" />

            <TextView
                android:id="@+id/textNom"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:text="@string/nom_perfil"
                android:textColor="@color/blau_fosc"
                android:textSize="20sp"
                android:textStyle="bold" />

            <com.google.android.material.divider.MaterialDivider
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:layout_marginVertical="8dp"
                app:dividerColor="@color/blau_fosc" />

            <ProgressBar
                android:id="@+id/barraNivell"
                style="?android:attr/progressBarStyleHorizontal"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:max="100"
                android:progress="60" />

        </LinearLayout>
    </com.google.android.material.card.MaterialCardView>
</LinearLayout>
```

- L'arrel declara `xmlns:android` i `xmlns:app`, perquè hi ha atributs `app:`.
- Tots els recursos que surten al layout han d'existir: si en falta un, no compila.

## Errors habituals

- Posar majúscules, espais, guions o accents al nom d'un recurs.
- Desar imatges normals a `mipmap`: és només per a la icona de l'app.
- Escriure el text a mà a `android:text` en lloc de `@string/...`.
- Deixar un apòstrof sense escapar a `strings.xml`.
- Posar la transparència al final del color: és `#AARRGGBB`.
- Oblidar `contentDescription` en una imatge que dona informació.
- Fer servir `fitXY` i deformar la foto.
- Escriure `@strings/...` en plural: és `@string/...`.
- Fer servir atributs `app:` sense declarar `xmlns:app` a l'arrel del layout.

## Per repassar

1. Com es diu el recurs del fitxer `img_platja.webp` a l'XML i a Kotlin?
2. On va la icona de l'app i on van les altres imatges?
3. Què vol dir el color `#80FFFFFF`?
4. Com obtens el text d'un recurs des de Kotlin?
5. Quin `scaleType` omple el marc sense deformar la imatge?
6. Com tradueixes l'app al castellà?

<details>
<summary>Respostes</summary>

1. `@drawable/img_platja` i `R.drawable.img_platja`.
2. La icona, a `mipmap`; la resta, a `drawable`.
3. Blanc a mitja transparència: l'alfa `80` va al davant.
4. Amb `getString(R.string.nom)`.
5. `centerCrop`.
6. Creant `res/values-es/strings.xml` amb els mateixos noms i els textos en castellà.

</details>

## Fonts públiques

- [Recursos de l'app](https://developer.android.com/guide/topics/resources/providing-resources)
- [Recursos de text](https://developer.android.com/guide/topics/resources/string-resource)
- [Recursos drawable](https://developer.android.com/guide/topics/resources/drawable-resource)
- [Afegir gràfics vectorials](https://developer.android.com/studio/write/vector-asset-studio)
- [Material Symbols](https://fonts.google.com/icons)
