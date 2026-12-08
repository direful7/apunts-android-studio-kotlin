# Menús

Les accions i destinacions principals d'una app.

> Les vistes d'Android i la biblioteca Material per a vistes estan en manteniment. Google recomana Jetpack Compose per a projectes nous; aquests apunts fan servir XML. [Més informació](https://developer.android.com/develop/ui/compose/first).

## Per a què serveix

Per oferir accions (cercar, ajuda, esborrar) i per canviar entre les parts principals de l'app sense omplir la pantalla de botons.

## Com funciona

| Zona o menú | Què és |
| --- | --- |
| Barres del sistema | La d'estat (hora, bateria) i la de navegació d'Android |
| Barra superior (*app bar*) | Títol, fletxa per tornar i accions |
| Menú d'opcions | Les accions de la barra superior |
| Barra de navegació inferior | De 3 a 5 destinacions principals |
| Menú contextual | Apareix en mantenir premut un element |
| Menú emergent (*popup*) | Surt al costat del botó que l'obre |
| Calaix lateral (*navigation drawer*) | Panell que entra des d'un costat |

Un menú es defineix en un fitxer XML a `res/menu/` (**New > Android Resource File**, tipus *Menu*). Així l'estructura queda separada del codi.

| Element | Significat |
| --- | --- |
| `<menu>` | L'arrel del fitxer |
| `<item>` | Una opció. Pot contenir un altre `<menu>`: és un submenú |
| `<group>` | Agrupa opcions per tractar-les juntes |

Cada `<item>` porta un `android:id` (per reconèixer-lo al codi), un `android:title` (obligatori, encara que tingui icona; sense ell dona error) i, si vols, un `android:icon` de `drawable`.

`app:showAsAction` decideix on surt cada opció de la barra superior:

| Valor | Significat |
| --- | --- |
| `always` | Sempre com a icona a la barra. Fes-lo servir poc |
| `ifRoom` | A la barra si hi cap |
| `never` | Sempre dins del menú de tres punts |
| `withText` | Mostra també el text |
| `collapseActionView` | La vista de l'acció es pot plegar (per exemple, un cercador) |

Es poden combinar amb `|`, com ara `ifRoom|withText`.

## Barra superior amb Toolbar

`ActionBar` és la barra que posa el tema. `MaterialToolbar` és una vista que col·loques tu al layout i que és més flexible. Per fer-la servir, el tema ha d'acabar en `NoActionBar`, per exemple `Theme.Material3.DayNight.NoActionBar` (a `res/values/themes.xml`).

Com triar el tema i com posar la barra en un fitxer propi amb `<include>` s'explica a [Temes i estils](#/android/temes-estils). Els exemples fan servir [view binding](#/android/view-binding).

## Exemple de codi

Una pantalla amb una barra superior que té tres accions.

### El menú: res/menu/menu_principal.xml

```xml
<?xml version="1.0" encoding="utf-8"?>
<menu xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto">

    <item
        android:id="@+id/accioCercar"
        android:icon="@android:drawable/ic_menu_search"
        android:title="@string/cercar"
        app:showAsAction="ifRoom" />

    <item
        android:id="@+id/accioAjustos"
        android:title="@string/ajustos"
        app:showAsAction="never" />

    <item
        android:id="@+id/accioMes"
        android:title="@string/mes"
        app:showAsAction="never">
        <menu>
            <item
                android:id="@+id/accioAjuda"
                android:title="@string/ajuda" />
        </menu>
    </item>

</menu>
```

### Els textos: res/values/strings.xml

```xml
<string name="cercar">Cercar</string>
<string name="ajustos">Ajustos</string>
<string name="mes">Més</string>
<string name="ajuda">Ajuda</string>
```

### La pantalla: res/layout/activity_main.xml

```xml preview
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical">

    <com.google.android.material.appbar.MaterialToolbar
        android:id="@+id/barra"
        android:layout_width="match_parent"
        android:layout_height="?attr/actionBarSize" />

</LinearLayout>
```

### La lògica: MainActivity.kt

- `setSupportActionBar` fa que la Toolbar faci de barra de l'app.
- `onCreateOptionsMenu` **infla** el menú (crea les opcions a partir de l'XML).
- `onOptionsItemSelected` respon als clics.
- El bloc d'**insets** deixa marge perquè la barra no quedi darrere de les barres del sistema.

```kotlin
import android.os.Bundle
import android.view.Menu
import android.view.MenuItem
import android.widget.Toast
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
// Android Studio t'afegirà l'import d'ActivityMainBinding

class MainActivity : AppCompatActivity() {
    private lateinit var binding: ActivityMainBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        ViewCompat.setOnApplyWindowInsetsListener(binding.root) { vista, insets ->
            val barres = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            vista.setPadding(barres.left, barres.top, barres.right, barres.bottom)
            insets
        }

        setSupportActionBar(binding.barra)
    }

    override fun onCreateOptionsMenu(menu: Menu): Boolean {
        menuInflater.inflate(R.menu.menu_principal, menu)
        return true
    }

    override fun onOptionsItemSelected(item: MenuItem): Boolean {
        return when (item.itemId) {
            R.id.accioCercar -> avisa("Cercar")
            R.id.accioAjustos -> avisa("Ajustos")
            R.id.accioAjuda -> avisa("Ajuda")
            else -> super.onOptionsItemSelected(item)
        }
    }

    private fun avisa(text: String): Boolean {
        Toast.makeText(this, text, Toast.LENGTH_SHORT).show()
        return true   // true: el clic ja està atès
    }
}
```

### Canviar una opció mentre l'app funciona

`onPrepareOptionsMenu` s'executa abans de mostrar el menú. Si les condicions canvien, crida `invalidateOptionsMenu()` perquè es torni a preparar.

```kotlin
private var sessioIniciada = false

override fun onPrepareOptionsMenu(menu: Menu): Boolean {
    menu.findItem(R.id.accioAjustos).isEnabled = sessioIniciada
    return super.onPrepareOptionsMenu(menu)
}
```

### La fletxa per tornar

```kotlin
// A onCreate, després de setSupportActionBar
supportActionBar?.setDisplayHomeAsUpEnabled(true)

// Al when d'onOptionsItemSelected afegeix aquesta branca
android.R.id.home -> {
    finish()
    true
}
```

## Menús dins d'un Fragment

La manera antiga (`setHasOptionsMenu`) està **obsoleta**. Ara es fa amb `MenuProvider`. En passar `viewLifecycleOwner`, les opcions desapareixen quan es tanca la vista del fragment.

L'exemple necessita que l'Activity tingui la barra configurada com abans.

```kotlin
import android.os.Bundle
import android.view.Menu
import android.view.MenuInflater
import android.view.MenuItem
import android.view.View
import androidx.core.view.MenuProvider
import androidx.fragment.app.Fragment
import androidx.lifecycle.Lifecycle

class LlistaFragment : Fragment() {
    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        val proveidor = object : MenuProvider {
            override fun onCreateMenu(menu: Menu, menuInflater: MenuInflater) {
                menuInflater.inflate(R.menu.menu_principal, menu)
            }

            override fun onMenuItemSelected(menuItem: MenuItem): Boolean {
                return menuItem.itemId == R.id.accioCercar
            }
        }

        requireActivity().addMenuProvider(proveidor, viewLifecycleOwner, Lifecycle.State.RESUMED)
    }
}
```

## Barra de navegació inferior

Serveix per canviar entre les parts principals. Les destinacions han de ser les mateixes a totes les pantalles. Necessita la biblioteca Material, que les plantilles amb vistes solen incloure.

### El menú: res/menu/menu_inferior.xml

```xml
<?xml version="1.0" encoding="utf-8"?>
<menu xmlns:android="http://schemas.android.com/apk/res/android">
    <item
        android:id="@+id/seccioInici"
        android:icon="@android:drawable/ic_menu_myplaces"
        android:title="@string/inici" />
    <item
        android:id="@+id/seccioCerca"
        android:icon="@android:drawable/ic_menu_search"
        android:title="@string/cercar" />
    <item
        android:id="@+id/seccioPerfil"
        android:icon="@android:drawable/ic_menu_info_details"
        android:title="@string/perfil" />
</menu>
```

Afegeix a `strings.xml` els textos `inici` i `perfil`.

### Dins del layout

```xml
<com.google.android.material.bottomnavigation.BottomNavigationView
    android:id="@+id/navegacioInferior"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    app:menu="@menu/menu_inferior" />
```

### Respondre als clics

```kotlin
// A onCreate
binding.navegacioInferior.setOnItemSelectedListener { item ->
    when (item.itemId) {
        R.id.seccioInici, R.id.seccioCerca, R.id.seccioPerfil -> {
            Toast.makeText(this, item.title, Toast.LENGTH_SHORT).show()
            true   // true: queda marcada com a seleccionada
        }
        else -> false
    }
}
```

Si fas servir el [component de navegació](#/android/navegacio), pots connectar la barra amb `setupWithNavController`; cada `id` del menú ha de coincidir amb el de la destinació.

## Menú emergent (popup)

Serveix per oferir accions relacionades amb un botó. Cal un fitxer `res/menu/menu_element.xml` amb les opcions `accioEditar` i `accioEsborrar`.

```kotlin
import android.view.View
import android.widget.Toast
import androidx.appcompat.widget.PopupMenu

// Dins de l'Activity
private fun mostraPopup(ancora: View) {
    val popup = PopupMenu(this, ancora)
    popup.menuInflater.inflate(R.menu.menu_element, popup.menu)
    popup.setOnMenuItemClickListener { item ->
        Toast.makeText(this, item.title, Toast.LENGTH_SHORT).show()
        true
    }
    popup.show()
}
```

Crida'l des d'un botó: `binding.botoOpcions.setOnClickListener { mostraPopup(it) }`.

## Menú contextual

S'obre en mantenir premuda una vista que hagis registrat.

Cal un `TextView` amb `id` `textElement`.

```kotlin
import android.view.ContextMenu
import android.view.MenuItem
import android.view.View

// A onCreate
registerForContextMenu(binding.textElement)

// Fora d'onCreate, dins de l'Activity
override fun onCreateContextMenu(menu: ContextMenu, v: View, menuInfo: ContextMenu.ContextMenuInfo?) {
    super.onCreateContextMenu(menu, v, menuInfo)
    menuInflater.inflate(R.menu.menu_element, menu)
}

override fun onContextItemSelected(item: MenuItem): Boolean {
    return when (item.itemId) {
        R.id.accioEsborrar -> {
            binding.textElement.text = ""
            true
        }
        else -> super.onContextItemSelected(item)
    }
}
```

## Amagar les barres del sistema

Útil en jocs o vídeos. L'usuari les recupera lliscant des de la vora. `FLAG_FULLSCREEN`, que encara surt en molts exemples, està obsolet.

```kotlin
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat

// A onCreate
val control = WindowCompat.getInsetsController(window, window.decorView)
control.systemBarsBehavior =
    WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
control.hide(WindowInsetsCompat.Type.systemBars())
```

## Calaix lateral

El *navigation drawer* es fa amb `DrawerLayout` i `NavigationView`. Les guies més noves de Material proposen altres solucions per a pantalles grans, així que aquí només el mencionem.

## Errors habituals

- Fer `setSupportActionBar` amb un tema que ja té barra: l'app es tanca.
- Fer servir `AppCompatActivity` amb un tema `android:Theme.Material...`: l'app es tanca. El tema ha de ser d'AppCompat o de Material Components.
- Escriure `android:showAsAction` en lloc d'`app:showAsAction`, o oblidar `xmlns:app` a l'arrel del menú.
- No retornar `true` a `onCreateOptionsMenu`: el menú no surt.
- Comparar al `when` amb un `id` que no és el de l'`<item>` del menú.
- No cridar `setSupportActionBar` a `onCreate`: el menú no apareix.
- Retornar `false` després d'atendre un clic.
- Posar més de 5 destinacions a la barra inferior.

## Per repassar

1. On es guarden els fitxers de menú?
2. Quin mètode d'una Activity infla el menú d'opcions?
3. Què s'ha de fer servir ara per als menús d'un fragment?
4. Quantes destinacions ha de tenir la barra inferior?

<details>
<summary>Respostes</summary>

1. A `res/menu/`.
2. `onCreateOptionsMenu`.
3. `MenuProvider`.
4. De 3 a 5.

</details>

## Fonts públiques

- [Afegir menús](https://developer.android.com/develop/ui/views/components/menus)
- [La barra superior (app bar)](https://developer.android.com/develop/ui/views/components/appbar)
- [Barra de navegació inferior (Material)](https://github.com/material-components/material-components-android/blob/master/docs/components/BottomNavigation.md)
