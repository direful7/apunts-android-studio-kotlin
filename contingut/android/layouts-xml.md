# Layouts amb XML

Com es dibuixa una pantalla en XML, quin contenidor triar i com es connecta amb Kotlin.

> Google considera que el sistema de vistes està en manteniment i recomana Jetpack Compose per a projectes nous. Aquests apunts fan servir XML. [Més informació](https://developer.android.com/develop/ui/compose/first).

## Per a què serveix

Un layout defineix quins elements té una pantalla i on van: textos, camps per escriure, botons o imatges.

## Com funciona

- El fitxer XML es desa a `res/layout/`. El nom va en minúscules i amb guions baixos: `activity_main.xml`, `fragment_perfil.xml`.
- Una `View` (o *widget*) és un element visible que es pot tocar (`TextView`, `Button`).
- Un `ViewGroup` (o *layout*) és un contenidor que col·loca altres elements (`LinearLayout`, `ConstraintLayout`). Es poden posar uns dins dels altres.
- Cada etiqueta de l'XML correspon a una classe de Kotlin que controla com funciona aquella vista.
- L'Activity carrega la pantalla amb `setContentView`.
- Amb `android:id` pots recuperar un element des de Kotlin amb `findViewById` o amb view binding (més avall).

### L'esquelet d'un layout

Tot layout té **una sola etiqueta arrel** (un `ViewGroup`) i la resta d'elements van a dins.

```xml preview
<?xml version="1.0" encoding="utf-8"?>
<androidx.constraintlayout.widget.ConstraintLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <TextView
        android:id="@+id/textTitol"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="@string/titol"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintTop_toTopOf="parent" />

</androidx.constraintlayout.widget.ConstraintLayout>
```

- La primera línia és la declaració XML i sempre és igual.
- Un **espai de noms** (`xmlns`) diu d'on surten els atributs. `xmlns:android` permet escriure `android:...`, i `xmlns:app`, els atributs `app:...` de les biblioteques (com les restriccions). Només es declaren a l'arrel.
- Les vistes de biblioteques s'escriuen amb el nom complet del paquet: `androidx.constraintlayout.widget.ConstraintLayout`.
- Tota vista necessita `layout_width` i `layout_height`.

### Atributs comuns

| Atribut | Què fa |
| --- | --- |
| `android:id="@+id/botoEnviar"` | Identifica la vista. `@+id/` el crea; `@id/` només hi fa referència |
| `layout_width`, `layout_height` | Mida: `match_parent`, `wrap_content` o una mida (`120dp`) |
| `layout_margin`, `layout_marginTop`... | Espai **per fora** de la vista |
| `padding`, `paddingTop`... | Espai **per dins**, entre la vora i el contingut |
| `layout_gravity` | On es col·loca la vista dins del seu pare |
| `gravity` | Com s'alinea el contingut dins de la vista |
| `text`, `textSize`, `textColor`, `textStyle` | Contingut, mida (`sp`), color i estil (`bold`, `italic`) |
| `hint`, `inputType` | Pista quan el camp és buit i tipus de teclat |
| `maxLines`, `ellipsize` | Màxim de línies i com es talla el text (`end` posa punts suspensius) |

Per recordar `gravity` i `layout_gravity`: el que comença per `layout_` parla del pare. Per als marges, fes servir `Start` i `End` en lloc de `Left` i `Right`, perquè respecten els idiomes que s'escriuen de dreta a esquerra.

```xml preview
<TextView
    android:id="@+id/textNom"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:layout_marginTop="8dp"
    android:padding="12dp"
    android:gravity="center"
    android:text="@string/nom"
    android:textSize="20sp"
    android:textStyle="bold" />
```

### Mides i unitats

Una mida és un número amb la unitat enganxada: `16dp`, `20sp`. Sense unitat, l'XML dona error.

| Valor | Significat |
| --- | --- |
| `match_parent` | Ocupa tot l'espai del contenidor |
| `wrap_content` | Ocupa només el que necessita el contingut |
| `dp` | Píxels independents de la densitat. Per a mides i marges |
| `sp` | Com `dp`, però respecta la mida de lletra que tria l'usuari. Només per al text |
| `px` | Píxels reals. Evita'ls: es veuen diferent a cada mòbil |
| `pt`, `mm`, `in` | Mides físiques. Gairebé no es fan servir |

### Noms dels id

Tria un estil i fes-lo servir a tot el projecte. Aquests apunts fan servir noms descriptius (`textTitol`, `botoEnviar`). També és molt habitual un prefix amb el tipus de vista: `tv` (TextView), `et` (EditText), `btn` (Button), `cb` (CheckBox), `sw` (Switch), `rb` (RadioButton), `rg` (RadioGroup). Amb view binding, `btn_enviar` es converteix en `binding.btnEnviar`.

## Quin contenidor faig servir?

| Layout | Què fa | Quan |
| --- | --- | --- |
| `LinearLayout` | Posa els fills un darrere l'altre, en fila o en columna | Files o columnes senzilles |
| `ConstraintLayout` | Cada fill es lliga al pare o a altres vistes | Gairebé sempre: és el més flexible |
| `FrameLayout` | Apila els fills un sobre l'altre | Un sol element o un contenidor de [Fragments](#/android/fragments) |
| `ScrollView` | Afegeix desplaçament vertical | Pantalles que no hi caben. Un sol fill directe |
| `RelativeLayout` | Col·loca els fills en relació amb altres | Antic: `ConstraintLayout` el substitueix |
| `TableLayout` | Files i columnes | Quadrícules senzilles |
| `ListView`, `GridView` | Llistes o quadrícules amb desplaçament | Antics: fes servir [RecyclerView](#/android/recyclerview) |
| `WebView` | Mostra pàgines web dins de l'app | Contingut web |

Es poden niuar contenidors, però massa nivells alenteixen la pantalla. Si no saps quin triar, `ConstraintLayout` és l'opció segura.

### LinearLayout

`android:orientation` diu si els fills van en columna (`vertical`) o en fila (`horizontal`). Si no el poses, és horizontal. L'ordre de l'XML és l'ordre de la pantalla.

Amb `layout_weight`, els fills es reparteixen l'espai que sobra. En una fila, posa l'amplada a `0dp` perquè la decideixi el pes; en una columna, l'alçada. Pesos 1 i 1 reparteixen a parts iguals; 1 i 2 donen un terç i dos terços.

Aquest exemple fa un títol i, a sota, dos botons que ocupen la meitat de l'amplada cadascun.

```xml preview
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:padding="16dp">

    <TextView
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="@string/titol" />

    <!-- Una fila dins de la columna: un altre LinearLayout -->
    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="horizontal">

        <Button
            android:id="@+id/botoCancellar"
            android:layout_width="0dp"
            android:layout_height="wrap_content"
            android:layout_weight="1"
            android:text="@string/cancellar" />

        <Button
            android:id="@+id/botoAcceptar"
            android:layout_width="0dp"
            android:layout_height="wrap_content"
            android:layout_weight="1"
            android:text="@string/acceptar" />

    </LinearLayout>
</LinearLayout>
```

En un `LinearLayout` vertical, `layout_gravity` només mou el fill en horitzontal, i a l'inrevés.

### ConstraintLayout

Cada fill es col·loca amb **restriccions**: es lliga al pare (`parent`) o a una altra vista pel seu `id`. La regla d'or: **cada vista necessita com a mínim una restricció horitzontal i una de vertical**. Si en falta una, la vista salta a la cantonada de dalt a l'esquerra.

| Restricció | Significat |
| --- | --- |
| `layout_constraintTop_toTopOf` | La meva vora de dalt, amb la de dalt de... |
| `layout_constraintTop_toBottomOf` | La meva vora de dalt, sota de... |
| `layout_constraintBottom_toBottomOf` | La meva vora de baix, amb la de baix de... |
| `layout_constraintBottom_toTopOf` | La meva vora de baix, damunt de... |
| `layout_constraintStart_toStartOf` / `toEndOf` | El meu inici, amb l'inici o el final de... |
| `layout_constraintEnd_toEndOf` / `toStartOf` | El meu final, amb el final o l'inici de... |

- Les restriccions són atributs `app:`, no `android:`.
- Per lligar-te a una altra vista, aquella vista ha de tenir `id`, i hi fas referència amb `@id/` (sense `+`).
- Lligar els dos costats al pare centra la vista.
- `layout_width="0dp"` vol dir «estira't entre les restriccions» (*match constraint*). No facis servir `match_parent` dins d'un `ConstraintLayout`.
- Un marge només funciona si hi ha una restricció en aquell costat.

```xml preview
<androidx.constraintlayout.widget.ConstraintLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <!-- A dalt i centrat: lligat a l'inici i al final del pare -->
    <TextView
        android:id="@+id/textTitol"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="@string/titol"
        app:layout_constraintTop_toTopOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

    <!-- Sota el títol i amb tota l'amplada -->
    <EditText
        android:id="@+id/entradaNom"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_marginTop="16dp"
        android:hint="@string/pista_nom"
        android:inputType="textPersonName"
        app:layout_constraintTop_toBottomOf="@id/textTitol"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

    <!-- A baix a la dreta -->
    <Button
        android:id="@+id/botoEnviar"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginBottom="16dp"
        android:text="@string/enviar"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

</androidx.constraintlayout.widget.ConstraintLayout>
```

### FrameLayout

Apila els fills com si fossin capes. Cada fill es col·loca amb `layout_gravity` (`center`, `top`, `bottom`, `start`, `end`...), i les posicions es combinen amb `|`. Sense `layout_gravity`, tots van a la cantonada de dalt a l'esquerra. Si dos fills coincideixen, el que és més avall a l'XML es dibuixa al damunt.

```xml preview
<FrameLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <TextView
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_gravity="center"
        android:text="@string/fons" />

    <TextView
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_gravity="bottom|end"
        android:text="@string/a_sobre" />

</FrameLayout>
```

### ScrollView

Permet desplaçar la pantalla en vertical quan el contingut no hi cap. Només admet **un fill directe**: s'hi posa un `LinearLayout` vertical i els elements van a dins. El fill ha de tenir l'alçada `wrap_content`.

```xml preview
<ScrollView xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="vertical"
        android:padding="16dp">

        <TextView
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:text="@string/apartat_1" />

        <TextView
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:text="@string/apartat_2" />

    </LinearLayout>
</ScrollView>
```

Per desplaçar en horitzontal hi ha `HorizontalScrollView`. Amb `android:fillViewport="true"`, el fill ocupa tota la pantalla encara que tingui poc contingut.

## Exemple de codi

Una pantalla que demana un nom i saluda.

### La pantalla: res/layout/activity_main.xml

```xml preview
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:padding="24dp">

    <EditText
        android:id="@+id/entradaNom"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:hint="@string/pista_nom"
        android:inputType="textPersonName" />

    <Button
        android:id="@+id/botoSaludar"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="@string/saludar" />

    <TextView
        android:id="@+id/textResultat"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:textSize="20sp" />

</LinearLayout>
```

### Els textos: res/values/strings.xml

Afegeix aquestes línies dins de `<resources>`. Separar els textos permet traduir l'app. Ho tens explicat a [Recursos](#/android/recursos).

```xml
<string name="pista_nom">Escriu el teu nom</string>
<string name="saludar">Saludar</string>
<string name="salutacio">Hola, %1$s!</string>
```

### La lògica: MainActivity.kt

Mantén la línia `package` que ja té el teu projecte.

```kotlin
import android.os.Bundle
import android.widget.Button
import android.widget.EditText
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        val entradaNom = findViewById<EditText>(R.id.entradaNom)
        val botoSaludar = findViewById<Button>(R.id.botoSaludar)
        val textResultat = findViewById<TextView>(R.id.textResultat)

        botoSaludar.setOnClickListener {
            val nom = entradaNom.text.toString()
            textResultat.text = getString(R.string.salutacio, nom)
        }
    }
}
```

### L'alternativa: view binding

Tens l'explicació completa al tema [View binding](#/android/view-binding).

El codi anterior fa servir `findViewById`, que és vàlid. La documentació oficial recomana **view binding** en la majoria de casos: genera una classe per a cada layout, amb una propietat per a cada vista que té `id`. Així no et pots equivocar d'`id` ni de tipus.

Per activar-lo, afegeix això a `app/build.gradle.kts` i sincronitza el projecte.

```kotlin
android {
    buildFeatures {
        viewBinding = true
    }
}
```

La mateixa pantalla, ara amb view binding. **Inflar** vol dir crear les vistes a partir de l'XML. `lateinit` indica que donaràs valor a la variable abans de fer-la servir.

```kotlin
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
// Android Studio t'afegirà l'import d'ActivityMainBinding

class MainActivity : AppCompatActivity() {
    private lateinit var binding: ActivityMainBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.botoSaludar.setOnClickListener {
            val nom = binding.entradaNom.text.toString()
            binding.textResultat.text = getString(R.string.salutacio, nom)
        }
    }
}
```

## Exemple complet: pantalla d'accés

### Què fa l'exemple

Una pantalla d'accés amb `ConstraintLayout`: títol, usuari, contrasenya, una casella per recordar la sessió i un botó a baix de tot. Serveix de base per muntar una pantalla sencera: canvia-hi els `id` i els textos.

```xml preview
<?xml version="1.0" encoding="utf-8"?>
<androidx.constraintlayout.widget.ConstraintLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:padding="16dp">

    <TextView
        android:id="@+id/textTitol"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="@string/acces"
        android:textSize="24sp"
        android:textStyle="bold"
        app:layout_constraintTop_toTopOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

    <EditText
        android:id="@+id/entradaUsuari"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_marginTop="16dp"
        android:hint="@string/pista_usuari"
        android:inputType="text"
        app:layout_constraintTop_toBottomOf="@id/textTitol"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

    <EditText
        android:id="@+id/entradaContrasenya"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_marginTop="8dp"
        android:hint="@string/pista_contrasenya"
        android:inputType="textPassword"
        app:layout_constraintTop_toBottomOf="@id/entradaUsuari"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

    <CheckBox
        android:id="@+id/casellaRecordar"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="@string/recordar"
        app:layout_constraintTop_toBottomOf="@id/entradaContrasenya"
        app:layout_constraintStart_toStartOf="parent" />

    <Button
        android:id="@+id/botoEntrar"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:text="@string/entrar"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

</androidx.constraintlayout.widget.ConstraintLayout>
```

- El `padding` de l'arrel separa tot el contingut de la vora.
- Els dos camps formen una cadena cap avall: cada un va sota l'anterior (`Top_toBottomOf`) i ocupa tota l'amplada (`0dp` més inici i final).
- `textPassword` amaga el que s'escriu.
- Els textos (`acces`, `pista_usuari`...) s'han d'afegir a `strings.xml`.

## Errors habituals

- Cridar `findViewById` abans de `setContentView`: l'element encara no existeix i l'app es tanca.
- Fer servir un `id` que és d'un altre layout.
- Escriure els textos directament al layout en lloc de `strings.xml`.
- Oblidar una restricció horitzontal o vertical en un `ConstraintLayout`: la vista salta a la cantonada.
- Posar `match_parent` a un fill de `ConstraintLayout`: fes servir `0dp` amb restriccions als dos costats.
- Escriure `@+id/` on només hi fas referència. `@+id/` crea l'`id`; `@id/` el fa servir.
- Confondre `gravity` i `layout_gravity`.
- Posar dos fills directes dins d'un `ScrollView`: dona error.
- Deixar un `LinearLayout` sense `orientation`: tot surt en fila.
- Escriure una mida sense unitat, o la mida del text en `dp`.
- Fer servir atributs `app:` sense declarar `xmlns:app` a l'arrel.
- Amb view binding, deixar `setContentView(R.layout.activity_main)`: has de passar `binding.root`, o els botons no respondran.
- A partir d'Android 15 el contingut pot quedar darrere de les barres del sistema. Si la plantilla del projecte inclou codi per ajustar els marges (insets), conserva'l.

### Abans d'entregar

- L'arrel té `xmlns:android`, i també `xmlns:app` si hi ha restriccions.
- Totes les vistes tenen `layout_width` i `layout_height`.
- Els botons i camps que fas servir des del codi tenen `id`.
- Cada vista d'un `ConstraintLayout` té una restricció horitzontal i una de vertical.
- Els textos són a `strings.xml` i coincideixen amb l'enunciat; si l'enunciat dona noms, mides o textos, copia'ls exactes.
- Mides en `dp` i text en `sp`.

## Per repassar

1. Quina diferència hi ha entre `View` i `ViewGroup`?
2. Què fa `setContentView`?
3. Quan faries servir `sp` en lloc de `dp`?
4. Amb view binding, què li passes a `setContentView`?
5. Quina diferència hi ha entre `margin` i `padding`?
6. Què li passa a una vista d'un `ConstraintLayout` sense restricció vertical?
7. Com fas que dos botons d'una fila ocupin la meitat cadascun?
8. Quants fills directes pot tenir un `ScrollView`?

<details>
<summary>Respostes</summary>

1. La `View` es veu; el `ViewGroup` conté i col·loca altres vistes.
2. Carrega el layout que es mostrarà a la pantalla.
3. Per a la mida del text.
4. `binding.root`.
5. El `margin` és l'espai per fora de la vista; el `padding`, per dins.
6. Se'n va a dalt de tot.
7. Dins d'un `LinearLayout` horitzontal, amb `layout_width="0dp"` i `layout_weight="1"` a tots dos.
8. Un. Si en necessites més, posa'ls dins d'un `LinearLayout`.

</details>

## Fonts públiques

- [Layouts amb vistes](https://developer.android.com/guide/topics/ui/declaring-layout)
- [ConstraintLayout](https://developer.android.com/develop/ui/views/layout/constraint-layout)
- [LinearLayout](https://developer.android.com/develop/ui/views/layout/linear)
- [View binding](https://developer.android.com/viewbinding)
- [Referència dels recursos de layout](https://developer.android.com/guide/topics/resources/layout-resource)
- [Presentació de Google: Layouts](https://goo.gle/2NqsrcN)
