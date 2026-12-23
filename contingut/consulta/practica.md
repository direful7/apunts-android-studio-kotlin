# Preparar la prova pràctica

Què sol demanar la prova pràctica, què és més probable que surti i un simulacre complet amb solucions.

## Com és la prova

A la prova d'entrenament et donen el codi d'una app que ha generat una IA i que **té errors a propòsit**. L'has de fer funcionar en un projecte nou *Empty Views Activity*, fent un *commit* cada vegada que acabes un pas. Abans de començar et poden demanar que desactivis l'assistent d'IA d'Android Studio per a aquell projecte.

L'app és sempre semblant: una llista de coses amb `RecyclerView`, un cercador, un filtre, una barra superior amb menú i una pantalla de detall.

| Pas | Què es demana | Pes aproximat |
| --- | --- | --- |
| 1 | Separar el codi en fitxers (una classe per fitxer) i completar l'adaptador | 10% |
| 2 | Arreglar els layouts de la pantalla i de la fila: atributs, restriccions, mides | 20% |
| 3 | Barra superior (Toolbar) amb títol i menú d'opcions | 10% |
| 4 | Carregar el Fragment des de l'Activity i trobar l'error d'inicialització amb el Logcat | 10% |
| 5 | Completar el ViewHolder: format de text, valoració, colors per estat, transparència | 20% |
| 6 | Qualitat: sintaxi de Kotlin, recursos, mides, accessibilitat | 10% |
| 7 | Clic a la llista amb una **interfície** i pantalla de detall amb tornada enrere | 20% |

## Què és més probable que surti

La predicció surt de creuar la prova d'entrenament amb el que demanen les activitats (pantalles, menús, llistes, ViewModel) i amb les preguntes del Kahoot.

| Probabilitat | Què | Per què |
| --- | --- | --- |
| Molt alta | `RecyclerView` amb Adapter i ViewHolder, i el mètode que hi falta | Surt a la prova, a una activitat i a 7 preguntes del Kahoot |
| Molt alta | Arreglar un `ConstraintLayout` i una fila amb `LinearLayout` (pes, `0dp`, `gravity`) | És el bloc amb més punts i el tema amb més preguntes del Kahoot |
| Molt alta | Colors i transparència segons la dada, posant sempre els dos casos | És on més es falla pel reciclatge de files |
| Molt alta | Textos a `strings.xml`, colors a `colors.xml`, `contentDescription` | Es puntua a totes les activitats i a la prova |
| Alta | Toolbar amb `showAsAction` (`ifRoom` i `never`) i un `Toast` | Surt a la prova i a l'activitat de menús |
| Alta | Fragments: `replace`, `addToBackStack`, `popBackStack`, `newInstance` | Part 2 de la prova |
| Alta | Clic amb una interfície que implementa el Fragment | Part 2 de la prova, explícitament sense lambda |
| Alta | Filtres amb `filter` i `contains(..., ignoreCase = true)` | La prova demana cercar sense distingir majúscules |
| Mitjana | ViewModel i LiveData (per exemple, el filtre o la validació d'un formulari) | És la darrera activitat i encara no ha sortit a cap prova |
| Mitjana | `BottomNavigationView` amb dos Fragments | Activitat de menús i 2 preguntes del Kahoot |
| Baixa | Pantalla de presentació (*splash*), diàlegs, calaix lateral | Surten a les activitats, però costen més de preparar en un examen |

## Errors que solen amagar

Repassa aquesta llista abans de compilar. Són els errors típics del codi generat per IA que et donen per arreglar:

- **Falta un mètode obligatori de l'adaptador** (`onCreateViewHolder`, `onBindViewHolder` o `getItemCount`): no compila.
- **ViewHolder buit**: falten les vistes i la funció que les omple.
- **Ordre d'inicialització**: es crida una funció que fa servir l'`adapter` abans de crear-lo. L'app es tanca amb `UninitializedPropertyAccessException`, i el Logcat diu quina propietat era.
- **Vistes sense `layout_width`, `layout_height` o `id`**: no compila, o el `findViewById` no troba la vista.
- **Layout arrel sense `xmlns:android` i `xmlns:app`**: els atributs no es reconeixen.
- **`LinearLayout` sense `orientation` ni mides**, o un text amb `match_parent` en una fila horitzontal que empeny la resta fora de la pantalla.
- **Elements d'un `ConstraintLayout` sense restriccions**: tots surten a dalt a l'esquerra.
- **Sense `layoutManager`**: la llista surt buida i no hi ha cap error.
- **Cerca que distingeix majúscules** o que només mira un camp.
- **Bucles amb índex** (`for (i in 0 until llista.size)`) i comparacions com `== false` en lloc de `filter` i `!`.
- **Un sol cas en un `if` visual** (color o `alpha` només quan es compleix): les files reciclades queden malament.
- **Textos i colors escrits al codi o a l'XML** en lloc de recursos.
- **Falta `addToBackStack`**: el botó Enrere tanca l'app en lloc de tornar a la llista.

## Simulacre: lloguer de bicicletes

Una app per consultar les bicis d'un servei de lloguer. Cada bici té model, marca, tipus, any, valoració i estat. Hi ha un cercador per model o marca, un interruptor «Només lliures» i un botó flotant que s'encongeix en fer scroll.

Fes-lo com si fos l'examen: projecte nou, un *commit* per pas, i obre la solució només en acabar cada pas.

### El codi de partida (amb errors)

```kotlin
// Models
data class Bici(
    val id: Int,
    val model: String,
    val marca: String,
    val tipus: Tipus,
    val any: Int,
    val valoracio: Float,
    val estat: Estat
)

enum class Tipus(val nom: String) {
    URBANA("Urbana"),
    MUNTANYA("Muntanya"),
    ELECTRICA("Elèctrica")
}

sealed class Estat(val nom: String) {
    object Lliure : Estat("Lliure")
    object Llogada : Estat("Llogada")
    object Reparacio : Estat("En reparació")
}

// Dades de prova
object BicisRepository {
    val bicis = listOf(
        Bici(1, "Ciutat 3", "Rodamón", Tipus.URBANA, 2021, 4.0f, Estat.Lliure),
        Bici(2, "Cim Pro", "Serralada", Tipus.MUNTANYA, 2023, 4.5f, Estat.Llogada),
        Bici(3, "Volt 500", "Rodamón", Tipus.ELECTRICA, 2024, 5.0f, Estat.Lliure),
        Bici(4, "Passeig", "Plana", Tipus.URBANA, 2019, 3.0f, Estat.Reparacio),
        Bici(5, "Tartera", "Serralada", Tipus.MUNTANYA, 2020, 3.5f, Estat.Lliure),
        Bici(6, "Volt 300", "Rodamón", Tipus.ELECTRICA, 2022, 4.0f, Estat.Llogada)
    )
}

class BicisAdapter : RecyclerView.Adapter<BiciViewHolder>() {
    private var bicis = ArrayList<Bici>()

    fun setBicis(noves: List<Bici>) {
        bicis = ArrayList(noves)
        notifyDataSetChanged()
    }

    override fun onBindViewHolder(holder: BiciViewHolder, position: Int) {
        holder.renderitza(bicis[position])
    }

    override fun getItemCount(): Int {
        return bicis.size
    }
}

class BiciViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
}

class BicisFragment : Fragment(R.layout.fragment_bicis) {
    private lateinit var llista: RecyclerView
    private lateinit var adapter: BicisAdapter
    private var textCerca = ""
    private var nomesLliures = false

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        llista = view.findViewById(R.id.llistaBicis)
        actualitzar()
        adapter = BicisAdapter()
        llista.adapter = adapter
    }

    private fun actualitzar() {
        val resultat = ArrayList<Bici>()
        for (i in 0 until BicisRepository.bicis.size) {
            val bici = BicisRepository.bicis[i]
            if (bici.model.contains(textCerca)) {
                if (nomesLliures == false || bici.estat is Estat.Lliure) {
                    resultat.add(bici)
                }
            }
        }
        adapter.setBicis(resultat)
    }
}
```

La fila, `item_bici.xml`, té aquest tros mal fet:

```xml
<LinearLayout android:layout_marginTop="8dp">

    <TextView
        android:id="@+id/textTipusAny"
        android:layout_width="match_parent"
        android:layout_height="wrap_content" />

    <RatingBar
        android:id="@+id/valoracio"
        style="?android:attr/ratingBarStyleSmall"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:isIndicator="true"
        android:numStars="5"
        android:stepSize="0.5" />

</LinearLayout>
```

### Pas 1. Separar en fitxers i completar l'adaptador

Una classe per fitxer: `Bici.kt`, `Tipus.kt`, `Estat.kt`, `BicisRepository.kt`, `BicisAdapter.kt`, `BiciViewHolder.kt` i `BicisFragment.kt`. A l'adaptador hi falta un mètode obligatori.

<details>
<summary>Solució</summary>

Falta `onCreateViewHolder`, que infla la fila:

```kotlin
import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.RecyclerView

class BicisAdapter : RecyclerView.Adapter<BiciViewHolder>() {
    private var bicis = listOf<Bici>()

    fun setBicis(noves: List<Bici>) {
        bicis = noves
        notifyDataSetChanged()   // redibuixa tota la llista
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): BiciViewHolder {
        val vista = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_bici, parent, false)   // false: no l'afegeixis encara
        return BiciViewHolder(vista)
    }

    override fun onBindViewHolder(holder: BiciViewHolder, position: Int) {
        holder.renderitza(bicis[position])
    }

    override fun getItemCount() = bicis.size
}
```

Android Studio avisa que `notifyDataSetChanged()` és poc eficient. Per a l'examen n'hi ha prou; l'alternativa és un `ListAdapter` (a [RecyclerView](#/android/recyclerview)).

</details>

### Pas 2. Els layouts

`fragment_bicis.xml`: un camp de cerca a dalt, l'interruptor a sota, la llista ocupant la resta i el botó flotant a baix a la dreta, per sobre de la llista. A la fila, el tipus i l'any a l'esquerra i les estrelles a la dreta, alineats verticalment.

<details>
<summary>Solució</summary>

`res/layout/fragment_bicis.xml`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<androidx.constraintlayout.widget.ConstraintLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <com.google.android.material.textfield.TextInputLayout
        android:id="@+id/campCerca"
        style="@style/Widget.Material3.TextInputLayout.OutlinedBox"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_margin="16dp"
        android:hint="@string/cerca_hint"
        app:startIconDrawable="@android:drawable/ic_menu_search"
        app:layout_constraintTop_toTopOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent">

        <com.google.android.material.textfield.TextInputEditText
            android:id="@+id/etCerca"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:inputType="text"
            android:maxLines="1" />

    </com.google.android.material.textfield.TextInputLayout>

    <com.google.android.material.materialswitch.MaterialSwitch
        android:id="@+id/switchLliures"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginStart="16dp"
        android:text="@string/nomes_lliures"
        app:layout_constraintTop_toBottomOf="@id/campCerca"
        app:layout_constraintStart_toStartOf="parent" />

    <androidx.recyclerview.widget.RecyclerView
        android:id="@+id/llistaBicis"
        android:layout_width="0dp"
        android:layout_height="0dp"
        android:layout_marginTop="8dp"
        android:clipToPadding="false"
        android:paddingBottom="88dp"
        app:layoutManager="androidx.recyclerview.widget.LinearLayoutManager"
        app:layout_constraintTop_toBottomOf="@id/switchLliures"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

    <com.google.android.material.floatingactionbutton.ExtendedFloatingActionButton
        android:id="@+id/fabAfegir"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_margin="16dp"
        android:text="@string/afegir"
        app:icon="@android:drawable/ic_input_add"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

</androidx.constraintlayout.widget.ConstraintLayout>
```

- La llista té `0dp` d'amplada i d'alçada: s'estira entre les seves restriccions.
- El `paddingBottom` amb `clipToPadding="false"` fa que l'última fila no quedi tapada pel botó.
- El botó va després de la llista a l'XML, i per això es dibuixa a sobre.

La fila corregida, `res/layout/item_bici.xml`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<com.google.android.material.card.MaterialCardView
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:layout_marginHorizontal="16dp"
    android:layout_marginVertical="6dp"
    app:cardCornerRadius="8dp"
    app:cardElevation="2dp">

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="vertical"
        android:padding="16dp">

        <TextView
            android:id="@+id/textModel"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:textSize="18sp"
            android:textStyle="bold" />

        <TextView
            android:id="@+id/textMarca"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:textSize="14sp" />

        <!-- La fila que estava mal: horitzontal, centrada verticalment -->
        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:layout_marginTop="8dp"
            android:gravity="center_vertical"
            android:orientation="horizontal">

            <TextView
                android:id="@+id/textTipusAny"
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_weight="1"
                android:textSize="14sp" />

            <RatingBar
                android:id="@+id/valoracio"
                style="?android:attr/ratingBarStyleSmall"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:isIndicator="true"
                android:numStars="5"
                android:stepSize="0.5" />

        </LinearLayout>

        <TextView
            android:id="@+id/textEstat"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="4dp"
            android:textSize="14sp"
            android:textStyle="bold" />

    </LinearLayout>

</com.google.android.material.card.MaterialCardView>
```

Al `LinearLayout` intern li faltaven les mides i l'orientació. L'error de dimensionat era el `match_parent` del text: ocupava tota la fila i les estrelles quedaven fora. Amb `0dp` i pes 1, el text agafa només l'espai que sobra, i `gravity="center_vertical"` alinea el text i les estrelles.

</details>

### Pas 3. Barra superior amb menú

La barra ha de mostrar el títol «Bicis» i dues opcions: «Ordenar», amb icona, a la barra; i «Quant a», al menú de tres punts, que mostra un `Toast` amb «Bicis v1.0».

<details>
<summary>Solució</summary>

El tema de l'app (`res/values/themes.xml`) ha de tenir un pare acabat en `NoActionBar`, per exemple `Theme.Material3.DayNight.NoActionBar`.

`res/menu/menu_principal.xml`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<menu xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto">

    <item
        android:id="@+id/accioOrdenar"
        android:icon="@android:drawable/ic_menu_sort_by_size"
        android:title="@string/ordenar"
        app:showAsAction="ifRoom" />

    <item
        android:id="@+id/accioQuantA"
        android:title="@string/quant_a"
        app:showAsAction="never" />

</menu>
```

`res/layout/activity_main.xml`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/main"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical">

    <com.google.android.material.appbar.MaterialToolbar
        android:id="@+id/barra"
        android:layout_width="match_parent"
        android:layout_height="?attr/actionBarSize" />

    <androidx.fragment.app.FragmentContainerView
        android:id="@+id/contenidor"
        android:layout_width="match_parent"
        android:layout_height="0dp"
        android:layout_weight="1" />

</LinearLayout>
```

El codi de la barra és al pas 4, junt amb el de l'Activity.

</details>

### Pas 4. Carregar el Fragment

La `MainActivity` ha de posar el `BicisFragment` des del codi en obrir-se. Si l'app es tanca, mira el Logcat.

<details>
<summary>Solució</summary>

```kotlin
import android.os.Bundle
import android.view.Menu
import android.view.MenuItem
import android.widget.Toast
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat

class MainActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContentView(R.layout.activity_main)
        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main)) { vista, insets ->
            val barres = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            vista.setPadding(barres.left, barres.top, barres.right, barres.bottom)
            insets
        }

        setSupportActionBar(findViewById(R.id.barra))
        supportActionBar?.title = getString(R.string.titol_barra)

        // Només la primera vegada: després d'un gir, el Fragment ja hi és
        if (savedInstanceState == null) {
            supportFragmentManager.beginTransaction()
                .replace(R.id.contenidor, BicisFragment())
                .commit()
        }
    }

    override fun onCreateOptionsMenu(menu: Menu): Boolean {
        menuInflater.inflate(R.menu.menu_principal, menu)
        return true
    }

    override fun onOptionsItemSelected(item: MenuItem): Boolean {
        return when (item.itemId) {
            R.id.accioQuantA -> {
                Toast.makeText(this, R.string.versio, Toast.LENGTH_SHORT).show()
                true
            }
            R.id.accioOrdenar -> true   // de moment no fa res
            else -> super.onOptionsItemSelected(item)
        }
    }
}
```

L'error del Fragment de partida era l'ordre: `actualitzar()` fa servir `adapter` abans que existeixi. Al Logcat surt `UninitializedPropertyAccessException: lateinit property adapter has not been initialized`. La solució és crear l'adaptador **abans** de cridar res que el faci servir (pas 6).

</details>

### Pas 5. El ViewHolder

- El text del tipus i l'any ha de sortir així: `Urbana · 2021`.
- Les estrelles han de mostrar la valoració.
- L'estat surt en un color diferent: lliure en verd, llogada en vermell, en reparació en taronja.
- Les bicis llogades es veuen semitransparents (`alpha` 0.5), sense que en fer scroll se n'hi tornin altres.

<details>
<summary>Solució</summary>

`res/values/strings.xml` (tros):

```xml
<string name="tipus_any">%1$s · %2$d</string>
```

`res/values/colors.xml` (tros):

```xml
<color name="estat_lliure">#2E7D32</color>
<color name="estat_llogada">#C62828</color>
<color name="estat_reparacio">#E65100</color>
```

Són tons foscos perquè el text tingui prou contrast sobre fons blanc.

```kotlin
import android.view.View
import android.widget.RatingBar
import android.widget.TextView
import androidx.core.content.ContextCompat
import androidx.recyclerview.widget.RecyclerView

class BiciViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
    private val textModel: TextView = itemView.findViewById(R.id.textModel)
    private val textMarca: TextView = itemView.findViewById(R.id.textMarca)
    private val textTipusAny: TextView = itemView.findViewById(R.id.textTipusAny)
    private val valoracio: RatingBar = itemView.findViewById(R.id.valoracio)
    private val textEstat: TextView = itemView.findViewById(R.id.textEstat)

    fun renderitza(bici: Bici) {
        val context = itemView.context
        textModel.text = bici.model
        textMarca.text = bici.marca
        textTipusAny.text = context.getString(R.string.tipus_any, bici.tipus.nom, bici.any)
        valoracio.rating = bici.valoracio
        textEstat.text = bici.estat.nom

        val color = when (bici.estat) {
            is Estat.Lliure -> R.color.estat_lliure
            is Estat.Llogada -> R.color.estat_llogada
            is Estat.Reparacio -> R.color.estat_reparacio
        }
        textEstat.setTextColor(ContextCompat.getColor(context, color))

        // Els dos casos: una fila reciclada no ha d'arrossegar l'alpha anterior
        itemView.alpha = if (bici.estat is Estat.Llogada) 0.5f else 1f
    }
}
```

El `when` no necessita `else`: com que `Estat` és `sealed`, el compilador sap que hi ha tots els casos.

</details>

### Pas 6. Cerca, filtre i qualitat

La cerca ha de trobar bicis per model o per marca sense distingir majúscules. Fes servir la sintaxi de Kotlin, recursos per als textos i `contentDescription` on calgui.

<details>
<summary>Solució</summary>

```kotlin
import android.os.Bundle
import android.view.View
import android.widget.Toast
import androidx.core.widget.doAfterTextChanged
import androidx.fragment.app.Fragment
import androidx.recyclerview.widget.RecyclerView
import com.google.android.material.floatingactionbutton.ExtendedFloatingActionButton
import com.google.android.material.materialswitch.MaterialSwitch
import com.google.android.material.textfield.TextInputEditText

class BicisFragment : Fragment(R.layout.fragment_bicis) {
    private lateinit var llista: RecyclerView
    private lateinit var adapter: BicisAdapter
    private var textCerca = ""
    private var nomesLliures = false

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        llista = view.findViewById(R.id.llistaBicis)
        val etCerca: TextInputEditText = view.findViewById(R.id.etCerca)
        val switchLliures: MaterialSwitch = view.findViewById(R.id.switchLliures)
        val fabAfegir: ExtendedFloatingActionButton = view.findViewById(R.id.fabAfegir)

        // 1. Primer l'adaptador...
        adapter = BicisAdapter()
        llista.adapter = adapter   // el layoutManager ja és a l'XML

        // 2. ...després tot el que el fa servir
        etCerca.doAfterTextChanged { text ->
            textCerca = text.toString()
            actualitzar()
        }
        switchLliures.setOnCheckedChangeListener { _, marcat ->
            nomesLliures = marcat
            actualitzar()
        }
        fabAfegir.setOnClickListener {
            Toast.makeText(requireContext(), R.string.no_disponible, Toast.LENGTH_SHORT).show()
        }
        llista.addOnScrollListener(object : RecyclerView.OnScrollListener() {
            override fun onScrolled(recyclerView: RecyclerView, dx: Int, dy: Int) {
                if (dy > 0 && fabAfegir.isExtended) fabAfegir.shrink()
                else if (dy < 0 && !fabAfegir.isExtended) fabAfegir.extend()
            }
        })

        actualitzar()
    }

    private fun actualitzar() {
        val resultat = BicisRepository.bicis.filter { bici ->
            val coincideix = bici.model.contains(textCerca, ignoreCase = true) ||
                bici.marca.contains(textCerca, ignoreCase = true)
            coincideix && (!nomesLliures || bici.estat is Estat.Lliure)
        }
        adapter.setBicis(resultat)
    }
}
```

`doAfterTextChanged` (de *core-ktx*, ja inclòs als projectes nous) substitueix el `TextWatcher` amb tres mètodes buits.

Els textos de tot el simulacre, a `res/values/strings.xml`:

```xml
<resources>
    <string name="app_name">Bicis</string>
    <string name="titol_barra">Bicis</string>
    <string name="cerca_hint">Cerca per model o marca</string>
    <string name="nomes_lliures">Només lliures</string>
    <string name="afegir">Afegir</string>
    <string name="no_disponible">Funcionalitat no disponible</string>
    <string name="ordenar">Ordenar</string>
    <string name="quant_a">Quant a</string>
    <string name="versio">Bicis v1.0</string>
    <string name="tipus_any">%1$s · %2$d</string>
    <string name="tornar">Tornar</string>
</resources>
```

Revisió final:

- Tots els textos (`hint`, `text`, títols del menú, missatges dels `Toast`) a `strings.xml`.
- Els colors a `colors.xml`.
- Les imatges que transmeten informació porten `contentDescription`. El botó flotant ja té text, i per tant no en necessita.
- Mides de text en `sp`, marges en `dp`, zones tàctils de 48dp com a mínim.

</details>

### Pas 7. Clic amb una interfície i pantalla de detall

En tocar una bici s'ha d'obrir `DetallBiciFragment`, que té un botó «Tornar». El clic s'ha de fer amb aquesta interfície, no amb una lambda. El botó «Tornar» i el botó Enrere del sistema han de tornar a la llista.

```kotlin
interface OnBiciClickListener {
    fun onBiciClick(bici: Bici)
}
```

<details>
<summary>Solució</summary>

L'adaptador rep el listener pel constructor i el crida en tocar una fila:

```kotlin
class BicisAdapter(
    private val listener: OnBiciClickListener
) : RecyclerView.Adapter<BiciViewHolder>() {
    // setBicis, onCreateViewHolder i getItemCount no canvien

    override fun onBindViewHolder(holder: BiciViewHolder, position: Int) {
        val bici = bicis[position]
        holder.renderitza(bici)
        holder.itemView.setOnClickListener { listener.onBiciClick(bici) }
    }
}
```

El Fragment implementa la interfície i es passa a si mateix:

```kotlin
class BicisFragment : Fragment(R.layout.fragment_bicis), OnBiciClickListener {
    // ... a onViewCreated:
    //     adapter = BicisAdapter(this)

    override fun onBiciClick(bici: Bici) {
        parentFragmentManager.beginTransaction()
            .replace(R.id.contenidor, DetallBiciFragment.newInstance(bici.id))
            .addToBackStack(null)   // Enrere torna a la llista
            .commit()
    }
}
```

El detall rep l'`id` amb arguments. El seu layout, `fragment_detall_bici.xml`, té un `TextView` `textDetallModel`, un `RatingBar` `valoracioDetall` i un `MaterialButton` `botoTornar`.

```kotlin
import android.os.Bundle
import android.view.View
import android.widget.RatingBar
import android.widget.TextView
import androidx.fragment.app.Fragment
import com.google.android.material.button.MaterialButton

class DetallBiciFragment : Fragment(R.layout.fragment_detall_bici) {

    companion object {
        private const val ARG_ID = "bici_id"

        fun newInstance(id: Int) = DetallBiciFragment().apply {
            arguments = Bundle().apply { putInt(ARG_ID, id) }
        }
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        val id = arguments?.getInt(ARG_ID, -1) ?: -1
        val bici = BicisRepository.bicis.find { it.id == id } ?: return

        view.findViewById<TextView>(R.id.textDetallModel).text = bici.model
        view.findViewById<RatingBar>(R.id.valoracioDetall).rating = bici.valoracio

        view.findViewById<MaterialButton>(R.id.botoTornar).setOnClickListener {
            parentFragmentManager.popBackStack()   // fa el mateix que el botó Enrere
        }
    }
}
```

</details>

Temes relacionats: [RecyclerView](#/android/recyclerview), [Fragments](#/android/fragments), [Menús](#/android/menus)

## Variants que poden sortir

### Variant A: el filtre dins d'un ViewModel

Mou `textCerca`, `nomesLliures` i el filtre a un `BicisViewModel`. El Fragment només ha d'enviar els canvis i observar la llista resultant.

<details>
<summary>Solució</summary>

```kotlin
import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.ViewModel

class BicisViewModel : ViewModel() {
    private val _bicis = MutableLiveData(BicisRepository.bicis)
    val bicis: LiveData<List<Bici>> get() = _bicis

    private var textCerca = ""
    private var nomesLliures = false

    fun canviaCerca(text: String) {
        textCerca = text
        filtra()
    }

    fun canviaNomesLliures(valor: Boolean) {
        nomesLliures = valor
        filtra()
    }

    private fun filtra() {
        _bicis.value = BicisRepository.bicis.filter { bici ->
            (bici.model.contains(textCerca, ignoreCase = true) ||
                bici.marca.contains(textCerca, ignoreCase = true)) &&
                (!nomesLliures || bici.estat is Estat.Lliure)
        }
    }
}
```

Al Fragment:

```kotlin
private val viewModel: BicisViewModel by viewModels()   // import androidx.fragment.app.viewModels

// a onViewCreated, després de crear l'adaptador:
viewModel.bicis.observe(viewLifecycleOwner) { llista -> adapter.setBicis(llista) }
etCerca.doAfterTextChanged { viewModel.canviaCerca(it.toString()) }
switchLliures.setOnCheckedChangeListener { _, marcat -> viewModel.canviaNomesLliures(marcat) }
```

Avantatge: si gires el mòbil, el filtre es conserva, perquè el ViewModel sobreviu.

</details>

### Variant B: validar un formulari d'accés

Una pantalla amb correu, contrasenya i un botó «Entrar». El ViewModel comprova que el correu tingui un format vàlid i que la contrasenya tingui com a mínim 8 caràcters, i la pantalla mostra l'error al camp corresponent.

<details>
<summary>Solució</summary>

```kotlin
import android.util.Patterns
import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.ViewModel

// Funció d'extensió: es pot cridar com "text".esCorreuValid()
fun String.esCorreuValid() = Patterns.EMAIL_ADDRESS.matcher(this).matches()

class LoginViewModel : ViewModel() {
    // null vol dir "sense error". Guardem l'id del text, no el text: el ViewModel no té Context
    private val _errorCorreu = MutableLiveData<Int?>()
    val errorCorreu: LiveData<Int?> get() = _errorCorreu

    private val _errorClau = MutableLiveData<Int?>()
    val errorClau: LiveData<Int?> get() = _errorClau

    private val _correcte = MutableLiveData(false)
    val correcte: LiveData<Boolean> get() = _correcte

    fun entrar(correu: String, clau: String) {
        _errorCorreu.value = if (correu.trim().esCorreuValid()) null else R.string.error_correu
        _errorClau.value = if (clau.length >= 8) null else R.string.error_clau
        _correcte.value = _errorCorreu.value == null && _errorClau.value == null
    }
}
```

A l'Activity. Els camps són `TextInputLayout` (`campCorreu`, `campClau`), que tenen la propietat `error`, amb un `TextInputEditText` a dins (`etCorreu`, `etClau`). Els textos `error_correu`, `error_clau` i `benvinguda` van a `strings.xml`.

```kotlin
private val viewModel: LoginViewModel by viewModels()

// a onCreate:
viewModel.errorCorreu.observe(this) { id ->
    campCorreu.error = id?.let { getString(it) }
}
viewModel.errorClau.observe(this) { id ->
    campClau.error = id?.let { getString(it) }
}
viewModel.correcte.observe(this) { ok ->
    if (ok) Toast.makeText(this, R.string.benvinguda, Toast.LENGTH_SHORT).show()
}
botoEntrar.setOnClickListener {
    viewModel.entrar(etCorreu.text.toString(), etClau.text.toString())
}
```

</details>

### Variant C: navegació inferior amb dos Fragments

Afegeix un `BottomNavigationView` amb «Bicis» i «Preferides». Cada opció carrega el seu Fragment al contenidor.

<details>
<summary>Solució</summary>

`res/menu/menu_inferior.xml` amb dos `<item>` (`navBicis` i `navPreferides`), cadascun amb `icon` i `title`. Al layout, el `BottomNavigationView` va sota el contenidor amb `app:menu="@menu/menu_inferior"`. A l'Activity:

```kotlin
findViewById<BottomNavigationView>(R.id.navInferior).setOnItemSelectedListener { item ->
    val fragment = when (item.itemId) {
        R.id.navBicis -> BicisFragment()
        R.id.navPreferides -> PreferidesFragment()
        else -> return@setOnItemSelectedListener false
    }
    supportFragmentManager.beginTransaction()
        .replace(R.id.contenidor, fragment)
        .commit()   // sense addToBackStack: són pantalles principals
    true
}
```

</details>

Temes relacionats: [Arquitectura](#/android/arquitectura), [Menús](#/android/menus), [Components](#/android/components)

## Abans d'entregar

- L'app compila i s'obre sense errors al Logcat.
- La cerca troba per tots els camps demanats, amb majúscules i minúscules.
- En fer scroll amunt i avall, cap fila queda amb un color o una transparència que no li toca.
- Enrere i el botó «Tornar» tornen a la llista, i des de la llista Enrere surt de l'app.
- Cap avís de *Hardcoded string* ni d'accessibilitat a la inspecció de codi (**Code > Inspect Code**).
- Un *commit* per pas, amb un missatge curt que digui quin pas és.

Per fer un altre simulacre, passa a la [segona prova pràctica](#/consulta/practica-2). Per practicar la teoria, tens les [preguntes tipus test](#/consulta/test).

## Fonts públiques

- [Android Developers: Create dynamic lists with RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview)
- [Android Developers: Fragment transactions](https://developer.android.com/guide/fragments/transactions)
- [Android Developers: Add the app bar](https://developer.android.com/develop/ui/views/components/appbar/setting-up)
- [Android Developers: ViewModel overview](https://developer.android.com/topic/libraries/architecture/viewmodel)
