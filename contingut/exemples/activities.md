# Exemples: Activities i esdeveniments

Exercicis resolts amb Kotlin per llegir el que escriu l'usuari, reaccionar a botons i passar d'una pantalla a una altra.

> Exemples adaptats d'un recull públic d'exercicis de pràctica (l'enllaç és al final de la pàgina). Els enunciats estan redactats de nou, el codi s'ha revisat i els textos són en català. Encara no s'han provat a Android Studio.

## Com fer-los servir

Llegeix l'enunciat, prova de fer-lo en un projecte *Empty Views Activity* i obre la solució només quan acabis. Tots fan servir [view binding](#/android/view-binding): el layout `activity_propina.xml` genera la classe `ActivityPropinaBinding`.

Estan ordenats per **prioritat per a la prova pràctica**, de més a menys:

| Exercici | Què practica | Prioritat |
| --- | --- | --- |
| Registre amb menú i detall | `Spinner`, Toolbar, menú, `Intent` amb dades | Molt alta |
| Passar dades a una altra pantalla | `putExtra`, `getStringExtra`, `finish` | Molt alta |
| Cercador en una llista | `filter`, `contains(..., ignoreCase = true)` | Molt alta |
| Calculadora de propina | `RadioGroup`, `when`, validació, visibilitat | Alta |
| Barra superior amb menú i diàleg | `onCreateOptionsMenu`, `AlertDialog` | Alta |
| Comanda amb opcions | `RadioGroup`, `CheckBox`, `isBlank` | Alta |
| Sumar dos nombres | `toIntOrNull`, `?:`, buidar camps | Alta |
| Accés amb validació | `if` niuats, `CheckBox`, textos amb format | Alta |
| Mostrar i amagar un text | `visibility`, `isVisible` | Alta |
| Comptador amb avisos | `Toast`, clic llarg | Mitjana |
| Valorar amb estrelles | `RatingBar`, `Spinner`, `Switch` | Mitjana |
| Cicle de vida al Logcat | `onStart`, `onPause`... i `Log.d` | Mitjana |
| Reserva amb data | `DatePickerDialog`, error de `TextInputLayout` | Baixa |
| Volum amb control lliscant | `Slider`, `ProgressBar`, colors | Baixa |

## Registre amb menú i detall

Una pantalla de registre amb un camp per al nom, un `Spinner` per triar la ciutat i un botó **Enviar**. Si el nom és buit, mostra un `Toast`. Si no, obre una segona pantalla que saluda amb el nom i la ciutat i té un botó **Tornar**. La barra superior té una opció **Netejar** que buida el camp.

<details>
<summary>Solució</summary>

Les ciutats del `Spinner` surten d'un `string-array`. A `strings.xml`:

```xml
<string-array name="ciutats">
    <item>Barcelona</item>
    <item>Girona</item>
    <item>Lleida</item>
    <item>Tarragona</item>
</string-array>
<string name="netejar">Netejar</string>
<string name="error_nom">Escriu el nom</string>
<string name="camp_netejat">Camp buidat</string>
<string name="salutacio_ciutat">Hola, %1$s de %2$s</string>
```

Al layout, el `Spinner` les carrega amb `android:entries`:

```xml
<Spinner
    android:id="@+id/spCiutat"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:entries="@array/ciutats" />
```

El menú, a `res/menu/menu_registre.xml`:

```xml
<menu xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto">
    <item
        android:id="@+id/accioNetejar"
        android:title="@string/netejar"
        app:showAsAction="never" />
</menu>
```

La primera pantalla:

```kotlin
class RegistreActivity : AppCompatActivity() {

    private lateinit var binding: ActivityRegistreBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityRegistreBinding.inflate(layoutInflater)
        setContentView(binding.root)
        setSupportActionBar(binding.toolbar)   // la Toolbar del layout fa de barra superior

        binding.btnEnviar.setOnClickListener {
            val nom = binding.etNom.text.toString()

            if (nom.isBlank()) {
                Toast.makeText(this, R.string.error_nom, Toast.LENGTH_SHORT).show()
            } else {
                val ciutat = binding.spCiutat.selectedItem.toString()
                val intent = Intent(this, DetallActivity::class.java).apply {
                    putExtra("nom", nom)
                    putExtra("ciutat", ciutat)
                }
                startActivity(intent)
            }
        }
    }

    override fun onCreateOptionsMenu(menu: Menu): Boolean {
        menuInflater.inflate(R.menu.menu_registre, menu)
        return true
    }

    override fun onOptionsItemSelected(item: MenuItem): Boolean {
        return when (item.itemId) {
            R.id.accioNetejar -> {
                binding.etNom.text.clear()
                Toast.makeText(this, R.string.camp_netejat, Toast.LENGTH_SHORT).show()
                true
            }
            else -> super.onOptionsItemSelected(item)
        }
    }
}
```

La pantalla de detall:

```kotlin
class DetallActivity : AppCompatActivity() {

    private lateinit var binding: ActivityDetallBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityDetallBinding.inflate(layoutInflater)
        setContentView(binding.root)

        val nom = intent.getStringExtra("nom") ?: ""
        val ciutat = intent.getStringExtra("ciutat") ?: ""
        binding.tvSalutacio.text = getString(R.string.salutacio_ciutat, nom, ciutat)

        binding.btnTornar.setOnClickListener { finish() }   // tanca aquesta pantalla i torna a l'anterior
    }
}
```

Recorda declarar `DetallActivity` a l'`AndroidManifest.xml`. Perquè `setSupportActionBar` funcioni, el tema ha de ser `...NoActionBar`.

</details>

Tema relacionat: [Navegació](#/android/navegacio) · [Menús](#/android/menus)

## Passar dades a una altra pantalla

Una pantalla demana nom i edat. En prémer **Enviar**, obre una altra pantalla que diu «Hola, Nom. Tens N anys» i, a sota, si és major o menor d'edat. Si el nom és buit, avisa amb un `Toast` i no canvia de pantalla.

<details>
<summary>Solució</summary>

```xml
<string name="escriu_nom">Escriu el teu nom</string>
<string name="salutacio_edat">Hola, %1$s. Tens %2$d anys</string>
<string name="major_edat">Ets major d\'edat</string>
<string name="menor_edat">Ets menor d\'edat</string>
```

```kotlin
// Pantalla que envia
binding.btnEnviar.setOnClickListener {
    val nom = binding.etNom.text.toString()

    if (nom.isBlank()) {
        Toast.makeText(this, R.string.escriu_nom, Toast.LENGTH_SHORT).show()
    } else {
        val edat = binding.etEdat.text.toString().toIntOrNull() ?: 0
        val intent = Intent(this, RebreActivity::class.java)
        intent.putExtra("nom", nom)
        intent.putExtra("edat", edat)
        startActivity(intent)
    }
}
```

```kotlin
// Pantalla que rep (dins d'onCreate)
val nom = intent.getStringExtra("nom") ?: ""
val edat = intent.getIntExtra("edat", 0)   // 0 si no hi ha cap valor

binding.tvSalutacio.text = getString(R.string.salutacio_edat, nom, edat)
binding.tvMajoria.text = if (edat >= 18) {
    getString(R.string.major_edat)
} else {
    getString(R.string.menor_edat)
}

binding.btnTornar.setOnClickListener { finish() }
```

- `%1$s` és el primer argument com a text i `%2$d`, el segon com a enter.
- La clau de `putExtra` i la de `get...Extra` han de ser idèntiques. Per evitar errors, posa-les en una constant.

</details>

Tema relacionat: [Navegació](#/android/navegacio)

## Cercador en una llista

Hi ha una llista fixa de fruites. L'usuari escriu un text i prem **Cercar**: mostra quantes fruites contenen aquest text, sense distingir majúscules, i quines són. Si no n'hi ha cap, ho diu.

<details>
<summary>Solució</summary>

```xml
<string name="sense_resultats">No s\'ha trobat res</string>
<string name="resultats">%1$d resultats: %2$s</string>
```

```kotlin
class CercadorActivity : AppCompatActivity() {

    private lateinit var binding: ActivityCercadorBinding

    private val fruites = listOf("Poma", "Pera", "Préssec", "Plàtan", "Maduixa", "Mango", "Meló", "Kiwi")

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityCercadorBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.btnCercar.setOnClickListener {
            val text = binding.etCerca.text.toString()
            val trobades = fruites.filter { it.contains(text, ignoreCase = true) }

            binding.tvResultat.text = if (trobades.isEmpty()) {
                getString(R.string.sense_resultats)
            } else {
                getString(R.string.resultats, trobades.size, trobades.joinToString(", "))
            }
        }
    }
}
```

- `filter` torna una llista nova amb els elements que compleixen la condició.
- `ignoreCase = true` fa que «ma» trobi «Mango» i «Maduixa».
- `joinToString(", ")` uneix la llista en un sol text.

</details>

Tema relacionat: [Col·leccions](#/kotlin/colleccions)

## Calculadora de propina

L'usuari escriu l'import d'un compte i tria la propina (5 %, 10 % o 15 %) en un `RadioGroup`. El botó **Calcular** mostra la propina i el total en un text que abans era invisible. Si falta l'import o el percentatge, mostra un `Toast` diferent per a cada cas. El botó **Netejar** torna a amagar el resultat.

<details>
<summary>Solució</summary>

```xml
<string name="falta_import">Escriu l\'import</string>
<string name="falta_propina">Tria una propina</string>
<string name="resultat_propina">Propina: %1$d €. Total: %2$d €</string>
```

```kotlin
class PropinaActivity : AppCompatActivity() {

    private lateinit var binding: ActivityPropinaBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityPropinaBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.btnCalcular.setOnClickListener {
            val importCompte = binding.etImport.text.toString().toIntOrNull()
            val percentatge = when (binding.rgPropina.checkedRadioButtonId) {
                R.id.rb5 -> 5
                R.id.rb10 -> 10
                R.id.rb15 -> 15
                else -> null            // -1: no n'hi ha cap de marcat
            }

            if (importCompte == null) {
                Toast.makeText(this, R.string.falta_import, Toast.LENGTH_SHORT).show()
            } else if (percentatge == null) {
                Toast.makeText(this, R.string.falta_propina, Toast.LENGTH_SHORT).show()
            } else {
                val propina = importCompte * percentatge / 100
                binding.tvResultat.text = getString(R.string.resultat_propina, propina, importCompte + propina)
                binding.tvResultat.visibility = View.VISIBLE
            }
        }

        binding.btnNetejar.setOnClickListener {
            binding.etImport.text.clear()
            binding.rgPropina.clearCheck()
            binding.tvResultat.visibility = View.INVISIBLE
        }
    }
}
```

- `checkedRadioButtonId` val `-1` si no hi ha cap opció marcada.
- `toIntOrNull()` torna `null` si el text és buit o no és un nombre, i així no es tanca l'app.

</details>

Tema relacionat: [Components](#/android/components)

## Barra superior amb menú i diàleg

Una pantalla amb `Toolbar` i un menú de tres opcions: **Cercar** mostra un `Toast`, **Ajustos** canvia el text de la pantalla i **Quant a** obre un diàleg amb un botó **D'acord**.

<details>
<summary>Solució</summary>

```xml
<menu xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto">
    <item
        android:id="@+id/accioCercar"
        android:icon="@drawable/ic_search"
        android:title="@string/cercar"
        app:showAsAction="ifRoom" />
    <item
        android:id="@+id/accioAjustos"
        android:title="@string/ajustos"
        app:showAsAction="never" />
    <item
        android:id="@+id/accioQuantA"
        android:title="@string/quant_a"
        app:showAsAction="never" />
</menu>
```

```kotlin
class MenuActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMenuBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMenuBinding.inflate(layoutInflater)
        setContentView(binding.root)
        setSupportActionBar(binding.toolbar)
    }

    override fun onCreateOptionsMenu(menu: Menu): Boolean {
        menuInflater.inflate(R.menu.menu_principal, menu)
        return true                      // true: el menú es mostra
    }

    override fun onOptionsItemSelected(item: MenuItem): Boolean {
        return when (item.itemId) {
            R.id.accioCercar -> {
                Toast.makeText(this, R.string.cercar, Toast.LENGTH_SHORT).show()
                true
            }
            R.id.accioAjustos -> {
                binding.tvMissatge.text = getString(R.string.missatge_ajustos)
                true
            }
            R.id.accioQuantA -> {
                AlertDialog.Builder(this)
                    .setTitle(R.string.quant_a)
                    .setMessage(R.string.missatge_quant_a)
                    .setPositiveButton(R.string.d_acord, null)   // null: només tanca el diàleg
                    .show()
                true
            }
            else -> super.onOptionsItemSelected(item)
        }
    }
}
```

`AlertDialog` és el d'`androidx.appcompat.app`.

</details>

Tema relacionat: [Menús](#/android/menus) · [Components](#/android/components)

## Comanda amb opcions

Un formulari de comanda d'una samarreta: nom, talla (S, M o L amb un `RadioGroup`) i una `CheckBox` «És per regalar». El botó **Resum** escriu «Nom: ... · Talla: ... · Regal: sí/no». Si el nom és buit, demana'l.

<details>
<summary>Solució</summary>

```xml
<string name="falta_nom">Falta el nom</string>
<string name="resum_comanda">Nom: %1$s · Talla: %2$s · Regal: %3$s</string>
<string name="si">sí</string>
<string name="no">no</string>
```

```kotlin
binding.btnResum.setOnClickListener {
    val nom = binding.etNom.text.toString()

    if (nom.isBlank()) {
        binding.tvResum.text = getString(R.string.falta_nom)
    } else {
        val talla = when (binding.rgTalla.checkedRadioButtonId) {
            R.id.rbPetita -> "S"
            R.id.rbGran -> "L"
            else -> "M"                   // la talla per defecte
        }
        val regal = getString(if (binding.cbRegal.isChecked) R.string.si else R.string.no)
        binding.tvResum.text = getString(R.string.resum_comanda, nom, talla, regal)
    }
}
```

`isBlank()` també considera buit un text amb només espais; `isEmpty()`, no.

</details>

Tema relacionat: [Components](#/android/components)

## Sumar dos nombres

Dos camps numèrics i dos botons. **Sumar** mostra el resultat; si un camp és buit, compta com a 0. **Esborrar** buida els dos camps i el resultat.

<details>
<summary>Solució</summary>

Als dos `EditText`, `android:inputType="number"` fa sortir el teclat numèric.

```kotlin
binding.btnSumar.setOnClickListener {
    val a = binding.etNum1.text.toString().toIntOrNull() ?: 0
    val b = binding.etNum2.text.toString().toIntOrNull() ?: 0
    binding.tvResultat.text = (a + b).toString()
}

binding.btnEsborrar.setOnClickListener {
    binding.etNum1.text.clear()
    binding.etNum2.text.clear()
    binding.tvResultat.text = ""
}
```

- L'operador Elvis `?:` dona un valor per defecte quan l'esquerra és `null`.
- `text` d'un `TextView` vol un text: converteix el número amb `toString()`.

</details>

Tema relacionat: [Fonaments de Kotlin](#/kotlin/fonaments)

## Accés amb validació

Una pantalla d'accés amb correu, contrasenya, una `CheckBox` «Recorda'm» i un botó **Entrar**. Si el correu és buit, el text inferior ho demana. Si no, dona la benvinguda i, si la casella està marcada, hi afegeix «(et recordarem)».

<details>
<summary>Solució</summary>

```xml
<string name="escriu_correu">Escriu el correu</string>
<string name="benvinguda">Benvingut/da, %1$s</string>
<string name="benvinguda_recorda">Benvingut/da, %1$s (et recordarem)</string>
```

```kotlin
binding.btnEntrar.setOnClickListener {
    val correu = binding.etCorreu.text.toString()

    binding.tvMissatge.text = when {
        correu.isEmpty() -> getString(R.string.escriu_correu)
        binding.cbRecorda.isChecked -> getString(R.string.benvinguda_recorda, correu)
        else -> getString(R.string.benvinguda, correu)
    }
}
```

Un `when` sense argument substitueix una cadena d'`if ... else if`.

</details>

Tema relacionat: [Layouts amb XML](#/android/layouts-xml)

## Mostrar i amagar un text

Un text secret i un botó. Cada clic alterna el text entre visible i invisible, i el botó diu **Mostrar** o **Amagar** segons el cas.

<details>
<summary>Solució</summary>

```kotlin
binding.btnAlternar.setOnClickListener {
    if (binding.tvSecret.isVisible) {
        binding.tvSecret.visibility = View.INVISIBLE
        binding.btnAlternar.text = getString(R.string.mostrar)
    } else {
        binding.tvSecret.visibility = View.VISIBLE
        binding.btnAlternar.text = getString(R.string.amagar)
    }
}
```

| Valor | Es veu | Ocupa espai |
| --- | --- | --- |
| `View.VISIBLE` | Sí | Sí |
| `View.INVISIBLE` | No | Sí |
| `View.GONE` | No | No |

`isVisible` ve d'`androidx.core.view`.

</details>

Tema relacionat: [Components](#/android/components)

## Comptador amb avisos

Un número que comença a 0 i dos botons. **+** suma 1 i, si el mantens premut, el posa a 0 amb un `Toast`. **−** resta 1, però si ja és 0 avisa que no pot ser negatiu.

<details>
<summary>Solució</summary>

```kotlin
class ComptadorActivity : AppCompatActivity() {

    private lateinit var binding: ActivityComptadorBinding
    private var comptador = 0          // la dada viu en una variable, no al TextView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityComptadorBinding.inflate(layoutInflater)
        setContentView(binding.root)
        mostra()

        binding.btnMes.setOnClickListener {
            comptador++
            mostra()
        }

        binding.btnMes.setOnLongClickListener {
            comptador = 0
            mostra()
            Toast.makeText(this, R.string.posat_a_zero, Toast.LENGTH_SHORT).show()
            true                       // true: el clic llarg ja està gestionat
        }

        binding.btnMenys.setOnClickListener {
            if (comptador == 0) {
                Toast.makeText(this, R.string.no_negatiu, Toast.LENGTH_LONG).show()
            } else {
                comptador--
                mostra()
            }
        }
    }

    private fun mostra() {
        binding.tvComptador.text = comptador.toString()
    }
}
```

Si `setOnLongClickListener` torna `false`, després del clic llarg també s'executa el clic normal.

</details>

Tema relacionat: [Components](#/android/components)

## Valorar amb estrelles

Un `RatingBar`, un `Spinner` amb el tipus de servei i un `Switch` «El recomanaries?». En prémer **Enviar**: si la nota és 0, demana una nota; si no, obre un diàleg amb el resum.

<details>
<summary>Solució</summary>

```xml
<string name="posa_nota">Posa una nota</string>
<string name="resum">Resum</string>
<string name="resum_valoracio">Tipus: %1$s\nNota: %2$d\nRecomanat: %3$s</string>
```

```kotlin
binding.btnEnviar.setOnClickListener {
    val nota = binding.ratingNota.rating.toInt()     // rating és un Float

    if (nota == 0) {
        Toast.makeText(this, R.string.posa_nota, Toast.LENGTH_LONG).show()
    } else {
        val tipus = binding.spTipus.selectedItem.toString()
        val recomana = getString(if (binding.swRecomana.isChecked) R.string.si else R.string.no)

        AlertDialog.Builder(this)
            .setTitle(R.string.resum)
            .setMessage(getString(R.string.resum_valoracio, tipus, nota, recomana))
            .setPositiveButton(R.string.d_acord, null)
            .show()
    }
}
```

</details>

Tema relacionat: [Components](#/android/components)

## Cicle de vida al Logcat

Una Activity que escriu al Logcat cada vegada que passa per un mètode del cicle de vida. Obre-la, gira el mòbil, ves a l'inici i torna-hi, i mira l'ordre dels missatges filtrant per l'etiqueta `CICLE`.

<details>
<summary>Solució</summary>

```kotlin
class CicleActivity : AppCompatActivity() {

    private val tag = "CICLE"

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_cicle)
        Log.d(tag, "onCreate")
    }

    override fun onStart() { super.onStart(); Log.d(tag, "onStart") }
    override fun onResume() { super.onResume(); Log.d(tag, "onResume") }
    override fun onPause() { super.onPause(); Log.d(tag, "onPause") }
    override fun onStop() { super.onStop(); Log.d(tag, "onStop") }
    override fun onRestart() { super.onRestart(); Log.d(tag, "onRestart") }
    override fun onDestroy() { super.onDestroy(); Log.d(tag, "onDestroy") }
}
```

Què hauries de veure:

```text
Obrir:          onCreate → onStart → onResume
Anar a l'inici: onPause → onStop
Tornar:         onRestart → onStart → onResume
Girar:          onPause → onStop → onDestroy → onCreate → onStart → onResume
```

En girar, l'Activity es crea de nou i les variables normals es perden.

</details>

Tema relacionat: [Cicle de vida](#/android/cicle-de-vida)

## Reserva amb data

Un camp de correu dins d'un `TextInputLayout`, un botó que obre un calendari i un botó **Reservar**. Si el correu no té `@`, el camp mostra un error. Si el correu està bé però no hi ha data, mostra un `Toast`. Si tot és correcte, confirma la reserva.

<details>
<summary>Solució</summary>

```kotlin
class ReservaActivity : AppCompatActivity() {

    private lateinit var binding: ActivityReservaBinding
    private var data: String? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityReservaBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.btnData.setOnClickListener {
            val avui = Calendar.getInstance()          // java.util.Calendar
            DatePickerDialog(this, { _, any, mes, dia ->
                val triada = "$dia/${mes + 1}/$any"    // els mesos comencen a 0
                data = triada
                binding.tvData.text = getString(R.string.data_triada, triada)
            }, avui.get(Calendar.YEAR), avui.get(Calendar.MONTH), avui.get(Calendar.DAY_OF_MONTH)).show()
        }

        binding.btnReservar.setOnClickListener {
            val correu = binding.etCorreu.text.toString()
            val correuValid = correu.contains("@")

            binding.tilCorreu.error = if (correuValid) null else getString(R.string.correu_no_valid)

            val dataTriada = data
            if (correuValid && dataTriada == null) {
                Toast.makeText(this, R.string.tria_data, Toast.LENGTH_SHORT).show()
            } else if (correuValid && dataTriada != null) {
                binding.tvConfirmacio.text = getString(R.string.confirmacio, dataTriada, correu)
            }
        }
    }
}
```

- L'error es posa al `TextInputLayout` (`tilCorreu`), no a l'`EditText` de dins.
- Posa `error = null` quan el camp és correcte, o l'error es queda.

</details>

Tema relacionat: [Components](#/android/components)

## Volum amb control lliscant

Un `Slider` de 0 a 100 i una `ProgressBar` horitzontal que el segueix, amb el percentatge en un text. A partir de 80 apareix un avís en vermell. El botó **Màxim** posa el valor a 100 i l'opció de menú **Reiniciar**, a 35.

<details>
<summary>Solució</summary>

```kotlin
class VolumActivity : AppCompatActivity() {

    private lateinit var binding: ActivityVolumBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityVolumBinding.inflate(layoutInflater)
        setContentView(binding.root)
        setSupportActionBar(binding.toolbar)

        binding.slider.addOnChangeListener { _, valor, _ -> actualitza(valor) }
        binding.btnMaxim.setOnClickListener { actualitza(100f) }
    }

    private fun actualitza(valor: Float) {
        binding.slider.value = valor
        binding.progres.progress = valor.toInt()
        binding.tvValor.text = getString(R.string.percentatge, valor.toInt())

        if (valor >= 80) {
            binding.tvAvis.setTextColor(getColor(R.color.vermell))
            binding.tvAvis.visibility = View.VISIBLE
        } else {
            binding.tvAvis.visibility = View.GONE
        }
    }

    override fun onCreateOptionsMenu(menu: Menu): Boolean {
        menuInflater.inflate(R.menu.menu_volum, menu)
        return true
    }

    override fun onOptionsItemSelected(item: MenuItem): Boolean {
        return when (item.itemId) {
            R.id.accioReiniciar -> {
                actualitza(35f)
                true
            }
            else -> super.onOptionsItemSelected(item)
        }
    }
}
```

Amb `<string name="percentatge">%1$d%%</string>`: `%%` escriu el símbol `%`.

</details>

Tema relacionat: [Components](#/android/components)

## Errors habituals

- **`toInt()` amb un camp buit**: l'app es tanca. Fes servir `toIntOrNull()` i decideix què passa amb el `null`.
- **Textos escrits al codi** (`"Hola, $nom"`): a l'examen es puntua tenir-los a `strings.xml` amb arguments `%1$s`.
- **Oblidar `return true`** a `onCreateOptionsMenu`: el menú no surt.
- **Activity nova sense declarar al manifest**: l'app es tanca en fer `startActivity`.
- **Guardar la dada només al `TextView`** i llegir-la amb `text.toString().toInt()`: funciona, però és fràgil. Millor una variable.

## Per repassar

1. Què torna `checkedRadioButtonId` si no hi ha cap opció marcada?
2. Quina diferència hi ha entre `View.INVISIBLE` i `View.GONE`?
3. Com llegeixes un enter que t'han enviat amb `putExtra("edat", edat)`?
4. Per què `setOnLongClickListener` ha de tornar un `Boolean`?

<details>
<summary>Respostes</summary>

1. `-1`.
2. `INVISIBLE` amaga la vista però en guarda l'espai; `GONE` l'amaga i deixa l'espai lliure.
3. `intent.getIntExtra("edat", 0)`, on `0` és el valor si no hi és.
4. Per dir si ja ha gestionat l'esdeveniment: amb `true`, el clic normal no s'executa.

</details>

## Fonts públiques

- [Recull públic d'exercicis d'Android (origen dels exemples)](https://github.com/Llucfuez/EjerciciosAndroid)
- [Intents i filtres d'intents](https://developer.android.com/guide/components/intents-filters)
- [Menús](https://developer.android.com/develop/ui/views/components/menus)
- [Diàlegs](https://developer.android.com/develop/ui/views/components/dialogs)
- [Cicle de vida de l'Activity](https://developer.android.com/guide/components/activities/activity-lifecycle)
- [Filtrar col·leccions en Kotlin](https://kotlinlang.org/docs/collection-filtering.html)
