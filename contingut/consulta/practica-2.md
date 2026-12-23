# Preparar la prova pràctica 2

Una segona prova pràctica: què demana, en què s'assembla a la primera i un simulacre complet amb solucions.

## Com és la prova

El format és el mateix que a la [primera prova](#/consulta/practica): et donen el codi d'una app que **té errors a propòsit** i l'has de fer funcionar en un projecte nou *Empty Views Activity*, fent un *commit* cada vegada que acabes un pas.

Aquest cop l'app és una llista amb `RecyclerView` que es filtra amb **xips** (*chips*, botons petits per triar una opció), una barra superior que s'amaga en fer scroll, una barra de navegació inferior i una pantalla per editar l'element triat.

| Pas | Què es demana | Què canvia respecte a la primera |
| --- | --- | --- |
| 1 | Separar el codi en fitxers i completar l'adaptador | Hi falta un altre mètode |
| 2 | Arreglar els layouts de la pantalla i de la fila | La barra és dins del Fragment, i a la fila hi falten els `id` |
| 3 | Barra de navegació inferior a l'Activity | Substitueix el menú d'opcions |
| 4 | Carregar el Fragment i trobar per què la llista surt buida | L'app no es tanca: és un error silenciós |
| 5 | Completar el ViewHolder: textos i color per estat | Sense valoració ni transparència |
| 6 | Filtre amb xips, barra que s'amaga i qualitat | Substitueix el cercador i l'interruptor |
| 7 | Clic a la llista i pantalla d'edició amb desplegables i data | El detall passa a ser un formulari |

Els passos surten del codi i de les captures de la prova. No en tenim l'enunciat ni la puntuació, i per això no hi ha pesos: per orientar-te, mira els de la primera.

## Què és més probable que surti

La predicció surt de comparar les dues proves. El que es repeteix a totes dues és el que has de tenir més practicat.

| Probabilitat | Què | Per què |
| --- | --- | --- |
| Molt alta | El mètode que falta a l'adaptador i el ViewHolder buit | Surt a les dues proves |
| Molt alta | Un layout de Fragment sense arrel, mides ni `id` | Surt a les dues proves |
| Molt alta | Color del text segons l'estat, amb una `sealed class` i un `when` | Surt a les dues proves |
| Molt alta | Un segon Fragment que rep un `id` i torna enrere amb `popBackStack` | És la part 2 de les dues proves |
| Molt alta | Textos a `strings.xml` i colors a `colors.xml` | El codi de totes dues en porta d'escrits a mà |
| Alta | Un error entre l'adaptador i la llista | A la primera es crea tard; a la segona no es connecta |
| Alta | Filtrar la llista amb `filter` | Cercador i interruptor a la primera, xips a la segona |
| Alta | Reaccionar a l'scroll amb `OnScrollListener` | Botó que s'encongeix a la primera, barra que s'amaga a la segona |
| Mitjana | `BottomNavigationView` | Es veu a la captura de la segona i surt a l'activitat de menús |
| Mitjana | `Spinner` amb `ArrayAdapter` i `DatePickerDialog` | Només a la segona, i el codi ja ve fet |
| Mitjana | ViewModel i LiveData | Encara no ha sortit a cap de les dues proves |

## Errors que solen amagar

Els de la [primera prova](#/consulta/practica?h=errors-que-solen-amagar) continuen valent. Aquests són els propis d'aquesta:

- **Falta `getItemCount`**: l'adaptador no compila.
- **L'adaptador no s'assigna mai a la llista**: falta `llista.adapter = adapter`. La pantalla surt buida, l'app no es tanca i el Logcat només diu `No adapter attached; skipping layout`.
- **Vistes de la fila sense `id`**: el ViewHolder no les pot trobar.
- **Un layout amb diversos elements arrel**: un XML només en pot tenir un. Cal un contenidor que els agrupi.
- **`ChipGroup` sense `selectionRequired`**: si tornes a tocar el xip marcat, es desmarca i no en queda cap.
- **Variables que no es fan servir**: es busquen els xips amb `findViewById` i després no se'n fa res.
- **Comparacions rebuscades** com `a::class == b!!::class` quan n'hi ha prou amb `a == b`.
- **La barra amagada no torna**: si filtres i queden poques files, la llista ja no es pot desplaçar i la barra no reapareix.
- **El calendari s'obre sempre avui**, encara que l'element ja tingui una altra data.
- **Clau dels arguments escrita a mà** a dos llocs: si no coincideixen, l'`id` arriba com a `-1` i el formulari surt buit.
- **Colors massa clars** per a un text petit, com el taronja o el verd purs sobre fons clar.

## Simulacre: avisos d'un hotel

Una app per portar els avisos de manteniment d'un hotel. Cada avís té títol, zona, data i estat. Es filtren per zona amb xips, la barra superior s'amaga en baixar per la llista i, en tocar un avís, s'obre un formulari per editar-lo.

Fes-lo com si fos l'examen: projecte nou, un *commit* per pas, i obre la solució només en acabar cada pas.

### El codi de partida (amb errors)

```kotlin
// Models
data class Avis(
    val id: Int,
    val titol: String,
    val zona: Zona,
    val data: String,
    val estat: Estat
)

sealed class Zona(val nom: String) {
    object Cuina : Zona("Cuina")
    object Habitacions : Zona("Habitacions")
    object Piscina : Zona("Piscina")
}

sealed class Estat(val nom: String) {
    object Pendent : Estat("Pendent")
    object EnProces : Estat("En procés")
    object Resolt : Estat("Resolt")
}

// Dades de prova
object AvisosRepository {
    val avisos = listOf(
        Avis(1, "Canviar el filtre de la campana", Zona.Cuina, "02/03/2026", Estat.EnProces),
        Avis(2, "Revisar la nevera", Zona.Cuina, "02/03/2026", Estat.Pendent),
        Avis(3, "Bombeta fosa a la 204", Zona.Habitacions, "03/03/2026", Estat.Pendent),
        Avis(4, "Aixeta que degota a la 110", Zona.Habitacions, "05/03/2026", Estat.EnProces),
        Avis(5, "Mesurar el clor", Zona.Piscina, "02/03/2026", Estat.Resolt),
        Avis(6, "Arreglar una hamaca", Zona.Piscina, "04/03/2026", Estat.EnProces),
        Avis(7, "Ajustar la porta del forn", Zona.Cuina, "03/03/2026", Estat.Pendent),
        Avis(8, "Persiana encallada a la 307", Zona.Habitacions, "02/03/2026", Estat.Resolt)
    )
}

class AvisosAdapter : RecyclerView.Adapter<AvisViewHolder>() {
    private var avisos = listOf<Avis>()

    fun setAvisos(nous: List<Avis>) {
        avisos = nous
        notifyDataSetChanged()
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): AvisViewHolder {
        val vista = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_avis, parent, false)
        return AvisViewHolder(vista)
    }

    override fun onBindViewHolder(holder: AvisViewHolder, position: Int) {
        holder.renderitza(avisos[position])
    }
}

class AvisViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
}

class AvisosFragment : Fragment(R.layout.fragment_avisos) {
    private lateinit var llista: RecyclerView
    private lateinit var grupZones: ChipGroup
    private lateinit var barra: MaterialToolbar
    private val adapter = AvisosAdapter()
    private var zonaTriada: Zona? = null

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        barra = view.findViewById(R.id.barra)
        llista = view.findViewById(R.id.llistaAvisos)
        grupZones = view.findViewById(R.id.grupZones)

        llista.layoutManager = LinearLayoutManager(requireContext())
        preparaXips()
        preparaBarra()
        actualitzar()
    }

    private fun preparaXips() {
        val xipTotes: Chip = view?.findViewById(R.id.xipTotes) ?: return
        val xipCuina: Chip = view?.findViewById(R.id.xipCuina) ?: return

        grupZones.setOnCheckedStateChangeListener { _, ids ->
            zonaTriada = when {
                ids.contains(R.id.xipCuina) -> Zona.Cuina
                ids.contains(R.id.xipHabitacions) -> Zona.Habitacions
                ids.contains(R.id.xipPiscina) -> Zona.Piscina
                else -> null
            }
            actualitzar()
        }
    }

    private fun preparaBarra() {
        llista.addOnScrollListener(object : RecyclerView.OnScrollListener() {
            override fun onScrolled(recyclerView: RecyclerView, dx: Int, dy: Int) {
                if (dy > 0) {
                    barra.animate().translationY(-barra.height.toFloat()).setDuration(200).start()
                } else if (dy < 0) {
                    barra.animate().translationY(0f).setDuration(200).start()
                }
            }
        })
    }

    private fun actualitzar() {
        val resultat = if (zonaTriada != null) {
            AvisosRepository.avisos.filter { it.zona::class == zonaTriada!!::class }
        } else {
            AvisosRepository.avisos
        }
        adapter.setAvisos(resultat)
    }
}
```

El layout del Fragment, `fragment_avisos.xml`, arriba a trossos:

```xml
<com.google.android.material.appbar.MaterialToolbar
    android:background="?attr/colorPrimary"
    app:title="Avisos de manteniment"
    app:titleTextColor="@android:color/white" />

<com.google.android.material.chip.ChipGroup
    app:checkedChip="@id/xipTotes"
    app:singleSelection="true">

    <com.google.android.material.chip.Chip
        android:id="@+id/xipTotes"
        style="@style/Widget.Material3.Chip.Filter"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Totes" />

    <!-- xipCuina, xipHabitacions i xipPiscina són iguals -->

</com.google.android.material.chip.ChipGroup>

<androidx.recyclerview.widget.RecyclerView
    android:clipToPadding="false"
    android:padding="8dp" />
```

La fila, `item_avis.xml`, està ben dimensionada, però cap `TextView` no té `id`:

```xml
<TextView
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:textColor="@android:color/black"
    android:textSize="18sp"
    android:textStyle="bold" />
```

### Pas 1. Separar en fitxers i completar l'adaptador

Una classe per fitxer: `Avis.kt`, `Zona.kt`, `Estat.kt`, `AvisosRepository.kt`, `AvisosAdapter.kt`, `AvisViewHolder.kt` i `AvisosFragment.kt`. A l'adaptador hi falta un mètode obligatori.

<details>
<summary>Solució</summary>

Falta `getItemCount`, que diu quantes files hi ha:

```kotlin
import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.RecyclerView

class AvisosAdapter : RecyclerView.Adapter<AvisViewHolder>() {
    private var avisos = listOf<Avis>()

    fun setAvisos(nous: List<Avis>) {
        avisos = nous
        notifyDataSetChanged()   // redibuixa tota la llista
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): AvisViewHolder {
        val vista = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_avis, parent, false)
        return AvisViewHolder(vista)
    }

    override fun onBindViewHolder(holder: AvisViewHolder, position: Int) {
        holder.renderitza(avisos[position])
    }

    override fun getItemCount() = avisos.size
}
```

`renderitza` encara no existeix. Perquè compili, posa-la buida al ViewHolder i omple-la al pas 5:

```kotlin
class AvisViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
    fun renderitza(avis: Avis) {
    }
}
```

Si Android Studio demana un *import* de `R`, ha de ser el del teu paquet, no `android.R`.

</details>

### Pas 2. Els layouts

`fragment_avisos.xml`: la barra a dalt, els xips a sota i la llista ocupant la resta. A la fila, el títol a dalt; a sota, la zona a l'esquerra i la data a la dreta; i l'estat al final.

<details>
<summary>Solució</summary>

`res/layout/fragment_avisos.xml`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<androidx.constraintlayout.widget.ConstraintLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <com.google.android.material.appbar.MaterialToolbar
        android:id="@+id/barra"
        android:layout_width="0dp"
        android:layout_height="?attr/actionBarSize"
        android:background="?attr/colorPrimary"
        app:title="@string/titol_barra"
        app:titleTextColor="?attr/colorOnPrimary"
        app:layout_constraintTop_toTopOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

    <com.google.android.material.chip.ChipGroup
        android:id="@+id/grupZones"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_marginHorizontal="16dp"
        app:checkedChip="@id/xipTotes"
        app:selectionRequired="true"
        app:singleSelection="true"
        app:layout_constraintTop_toBottomOf="@id/barra"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent">

        <com.google.android.material.chip.Chip
            android:id="@+id/xipTotes"
            style="@style/Widget.Material3.Chip.Filter"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="@string/totes" />

        <com.google.android.material.chip.Chip
            android:id="@+id/xipCuina"
            style="@style/Widget.Material3.Chip.Filter"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="@string/cuina" />

        <com.google.android.material.chip.Chip
            android:id="@+id/xipHabitacions"
            style="@style/Widget.Material3.Chip.Filter"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="@string/habitacions" />

        <com.google.android.material.chip.Chip
            android:id="@+id/xipPiscina"
            style="@style/Widget.Material3.Chip.Filter"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="@string/piscina" />

    </com.google.android.material.chip.ChipGroup>

    <androidx.recyclerview.widget.RecyclerView
        android:id="@+id/llistaAvisos"
        android:layout_width="0dp"
        android:layout_height="0dp"
        android:clipToPadding="false"
        android:padding="8dp"
        app:layout_constraintTop_toBottomOf="@id/grupZones"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

</androidx.constraintlayout.widget.ConstraintLayout>
```

- Els trossos necessitaven una sola arrel amb `xmlns:android` i `xmlns:app`, i mides, `id` i restriccions a cada element.
- La llista té `0dp` d'alçada: s'estira des dels xips fins a baix.
- `selectionRequired="true"` fa que sempre hi hagi un xip marcat.
- `colorOnPrimary` és el color pensat per llegir-se sobre `colorPrimary`, també en mode fosc. Amb el blanc fix no hi ha aquesta garantia.

La fila corregida, `res/layout/item_avis.xml`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<com.google.android.material.card.MaterialCardView
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:layout_margin="8dp"
    app:cardCornerRadius="8dp"
    app:cardElevation="2dp">

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="vertical"
        android:padding="16dp">

        <TextView
            android:id="@+id/textTitol"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:textColor="?attr/colorOnSurface"
            android:textSize="18sp"
            android:textStyle="bold" />

        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:layout_marginTop="8dp"
            android:orientation="horizontal">

            <TextView
                android:id="@+id/textZona"
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_weight="1"
                android:textColor="?attr/colorOnSurfaceVariant"
                android:textSize="14sp" />

            <TextView
                android:id="@+id/textData"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:textColor="?attr/colorOnSurfaceVariant"
                android:textSize="14sp" />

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

La zona té `0dp` i pes 1: agafa l'espai que sobra i empeny la data cap a la dreta. Els colors del tema substitueixen el negre fix, que en mode fosc no es llegiria sobre una targeta fosca.

</details>

### Pas 3. Barra de navegació inferior

A baix de tot hi ha tres opcions amb icona i text: «Avisos», «Calendari» i «Informació». «Avisos» porta a la llista. Les altres dues mostren un `Toast` amb «Funcionalitat no disponible» i no canvien l'opció marcada.

<details>
<summary>Solució</summary>

El tema de l'app (`res/values/themes.xml`) ha de tenir un pare acabat en `NoActionBar`, per exemple `Theme.Material3.DayNight.NoActionBar`: la barra superior ja és al Fragment, i si no en sortirien dues.

`res/menu/menu_inferior.xml`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<menu xmlns:android="http://schemas.android.com/apk/res/android">

    <item
        android:id="@+id/navAvisos"
        android:icon="@android:drawable/ic_menu_agenda"
        android:title="@string/nav_avisos" />

    <item
        android:id="@+id/navCalendari"
        android:icon="@android:drawable/ic_menu_my_calendar"
        android:title="@string/nav_calendari" />

    <item
        android:id="@+id/navInformacio"
        android:icon="@android:drawable/ic_menu_info_details"
        android:title="@string/nav_informacio" />

</menu>
```

`res/layout/activity_main.xml`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:id="@+id/main"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical">

    <androidx.fragment.app.FragmentContainerView
        android:id="@+id/contenidor"
        android:layout_width="match_parent"
        android:layout_height="0dp"
        android:layout_weight="1" />

    <com.google.android.material.bottomnavigation.BottomNavigationView
        android:id="@+id/navInferior"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        app:menu="@menu/menu_inferior" />

</LinearLayout>
```

El contenidor té `0dp` i pes 1: ocupa tot el que deixa lliure la barra inferior. El codi de la barra és al pas 4, junt amb el de l'Activity.

</details>

### Pas 4. Carregar el Fragment i connectar la llista

La `MainActivity` ha de posar l'`AvisosFragment` des del codi en obrir-se. L'app s'obre i no es tanca, però la llista surt buida. Busca el motiu al Logcat.

<details>
<summary>Solució</summary>

```kotlin
import android.os.Bundle
import android.widget.Toast
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.fragment.app.FragmentManager
import com.google.android.material.bottomnavigation.BottomNavigationView

class MainActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContentView(R.layout.activity_main)
        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main)) { vista, insets ->
            val barres = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            // A baix, 0: el BottomNavigationView ja hi afegeix el seu espai
            vista.setPadding(barres.left, barres.top, barres.right, 0)
            insets
        }

        // Només la primera vegada: després d'un gir, el Fragment ja hi és
        if (savedInstanceState == null) {
            supportFragmentManager.beginTransaction()
                .replace(R.id.contenidor, AvisosFragment())
                .commit()
        }

        findViewById<BottomNavigationView>(R.id.navInferior).setOnItemSelectedListener { item ->
            if (item.itemId == R.id.navAvisos) {
                // La llista és a sota de tot: tanca el que hi hagi a sobre
                supportFragmentManager.popBackStack(
                    null, FragmentManager.POP_BACK_STACK_INCLUSIVE
                )
                true
            } else {
                Toast.makeText(this, R.string.no_disponible, Toast.LENGTH_SHORT).show()
                false   // false: l'opció no queda marcada
            }
        }
    }
}
```

Al Logcat surt `No adapter attached; skipping layout`. L'adaptador existeix i té les dades, però ningú no l'ha connectat amb la llista. A l'`onViewCreated` del Fragment hi falta una línia:

```kotlin
llista.layoutManager = LinearLayoutManager(requireContext())
llista.adapter = adapter   // la línia que faltava
```

Aquest missatge pot sortir un moment encara que tot estigui bé, si la llista es dibuixa abans de tenir l'adaptador. És un error quan la llista es queda buida.

</details>

### Pas 5. El ViewHolder

- La fila mostra el títol, la zona, la data i l'estat.
- L'estat surt en un color diferent: en procés en blau, pendent en taronja, resolt en verd.

<details>
<summary>Solució</summary>

`res/values/colors.xml` (tros):

```xml
<color name="estat_proces">#1565C0</color>
<color name="estat_pendent">#A83A00</color>
<color name="estat_resolt">#1B6E20</color>
```

Són tons foscos perquè el text tingui prou contrast sobre la targeta clara. En mode fosc quedarien apagats: si l'app l'admet, posa'n uns de més clars amb el mateix nom a `res/values-night/colors.xml`.

```kotlin
import android.view.View
import android.widget.TextView
import androidx.core.content.ContextCompat
import androidx.recyclerview.widget.RecyclerView

class AvisViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
    private val textTitol: TextView = itemView.findViewById(R.id.textTitol)
    private val textZona: TextView = itemView.findViewById(R.id.textZona)
    private val textData: TextView = itemView.findViewById(R.id.textData)
    private val textEstat: TextView = itemView.findViewById(R.id.textEstat)

    fun renderitza(avis: Avis) {
        textTitol.text = avis.titol
        textZona.text = avis.zona.nom
        textData.text = avis.data
        textEstat.text = avis.estat.nom

        val color = when (avis.estat) {
            is Estat.EnProces -> R.color.estat_proces
            is Estat.Pendent -> R.color.estat_pendent
            is Estat.Resolt -> R.color.estat_resolt
        }
        textEstat.setTextColor(ContextCompat.getColor(itemView.context, color))
    }
}
```

El `when` dona un color a tots els estats. Si només en canviessis un, les files reciclades arrossegarien el color d'una altra.

</details>

### Pas 6. Filtre, barra i qualitat

Els xips han de filtrar per zona. La barra s'amaga en baixar i torna en pujar, i també ha de tornar quan canvies de filtre. Fes servir la sintaxi de Kotlin i recursos per als textos.

<details>
<summary>Solució</summary>

```kotlin
import android.os.Bundle
import android.view.View
import androidx.fragment.app.Fragment
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import com.google.android.material.appbar.MaterialToolbar
import com.google.android.material.chip.ChipGroup

class AvisosFragment : Fragment(R.layout.fragment_avisos) {
    private lateinit var llista: RecyclerView
    private lateinit var grupZones: ChipGroup
    private lateinit var barra: MaterialToolbar
    private val adapter = AvisosAdapter()
    private var zonaTriada: Zona? = null   // null vol dir "totes"

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        barra = view.findViewById(R.id.barra)
        llista = view.findViewById(R.id.llistaAvisos)
        grupZones = view.findViewById(R.id.grupZones)

        llista.layoutManager = LinearLayoutManager(requireContext())
        llista.adapter = adapter
        preparaXips()
        preparaBarra()
        actualitzar()
    }

    private fun preparaXips() {
        grupZones.setOnCheckedStateChangeListener { _, ids ->
            zonaTriada = when (ids.firstOrNull()) {
                R.id.xipCuina -> Zona.Cuina
                R.id.xipHabitacions -> Zona.Habitacions
                R.id.xipPiscina -> Zona.Piscina
                else -> null
            }
            actualitzar()
            mouBarra(0f)   // amb poques files no hi ha scroll que la torni a mostrar
        }
    }

    private fun preparaBarra() {
        llista.addOnScrollListener(object : RecyclerView.OnScrollListener() {
            override fun onScrolled(recyclerView: RecyclerView, dx: Int, dy: Int) {
                if (dy > 0) mouBarra(-barra.height.toFloat())   // cap avall: amaga-la
                else if (dy < 0) mouBarra(0f)                   // cap amunt: mostra-la
            }
        })
    }

    private fun mouBarra(y: Float) {
        barra.animate().translationY(y).setDuration(200).start()
    }

    private fun actualitzar() {
        val zona = zonaTriada
        adapter.setAvisos(AvisosRepository.avisos.filter { zona == null || it.zona == zona })
    }
}
```

- `singleSelection` fa que `ids` tingui com a màxim un element: n'hi ha prou amb `firstOrNull()`.
- Cada zona és un `object`, és a dir, n'hi ha una de sola. Per això es comparen amb `==`, sense `::class` ni `!!`.
- Les variables dels xips no es feien servir i s'han tret.

`translationY` mou el dibuix de la barra, però no l'espai que ocupa: en amagar-se hi queda un forat. Si vols que la llista aprofiti aquest espai, fes servir un `CoordinatorLayout` amb un `AppBarLayout`, que ho fa sense codi:

```xml
<androidx.coordinatorlayout.widget.CoordinatorLayout ...>

    <com.google.android.material.appbar.AppBarLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content">

        <com.google.android.material.appbar.MaterialToolbar
            app:layout_scrollFlags="scroll|enterAlways" ... />

        <com.google.android.material.chip.ChipGroup ... />

    </com.google.android.material.appbar.AppBarLayout>

    <androidx.recyclerview.widget.RecyclerView
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        app:layout_behavior="@string/appbar_scrolling_view_behavior" ... />

</androidx.coordinatorlayout.widget.CoordinatorLayout>
```

Els `...` són els atributs que ja tenies, sense les restriccions. Amb aquest layout, esborra `preparaBarra` i `mouBarra`.

Els textos de tot el simulacre, a `res/values/strings.xml`:

```xml
<resources>
    <string name="app_name">Avisos</string>
    <string name="titol_barra">Avisos de manteniment</string>
    <string name="totes">Totes</string>
    <string name="cuina">Cuina</string>
    <string name="habitacions">Habitacions</string>
    <string name="piscina">Piscina</string>
    <string name="nav_avisos">Avisos</string>
    <string name="nav_calendari">Calendari</string>
    <string name="nav_informacio">Informació</string>
    <string name="no_disponible">Funcionalitat no disponible</string>
    <string name="detall_avis">Detall de l\'avís</string>
    <string name="titol">Títol</string>
    <string name="zona">Zona</string>
    <string name="estat">Estat</string>
    <string name="data">Data</string>
    <string name="tria_data">Tria una data</string>
    <string name="tancar">Tancar</string>
    <string name="desar">Desar</string>
    <string name="error_titol">Escriu un títol</string>
</resources>
```

Revisió final:

- Tots els textos dels layouts, el menú i els `Toast` a `strings.xml`. L'apòstrof s'escriu `\'`.
- Els colors a `colors.xml`, o del tema amb `?attr/`.
- Cap variable ni *import* que no es faci servir: Android Studio els mostra en gris.
- Mides de text en `sp`, marges en `dp`, zones tàctils de 48dp com a mínim.

</details>

### Pas 7. Clic i pantalla d'edició

En tocar un avís s'ha d'obrir `EditarAvisFragment`, amb les dades de l'avís: un camp de text per al títol, dos desplegables (zona i estat), un camp de data que obre un calendari i un botó «Tancar». «Tancar» i el botó Enrere del sistema tornen a la llista. No cal desar els canvis.

El clic es pot fer amb una interfície, com a la primera prova:

```kotlin
interface OnAvisClickListener {
    fun onAvisClick(avis: Avis)
}
```

<details>
<summary>Solució</summary>

L'adaptador rep el listener pel constructor i el crida en tocar una fila:

```kotlin
class AvisosAdapter(
    private val listener: OnAvisClickListener
) : RecyclerView.Adapter<AvisViewHolder>() {
    // setAvisos, onCreateViewHolder i getItemCount no canvien

    override fun onBindViewHolder(holder: AvisViewHolder, position: Int) {
        val avis = avisos[position]
        holder.renderitza(avis)
        holder.itemView.setOnClickListener { listener.onAvisClick(avis) }
    }
}
```

El Fragment implementa la interfície i es passa a si mateix:

```kotlin
class AvisosFragment : Fragment(R.layout.fragment_avisos), OnAvisClickListener {
    private val adapter = AvisosAdapter(this)
    // ... la resta no canvia

    override fun onAvisClick(avis: Avis) {
        parentFragmentManager.beginTransaction()
            .replace(R.id.contenidor, EditarAvisFragment.newInstance(avis.id))
            .addToBackStack(null)   // Enrere torna a la llista
            .commit()
    }
}
```

Si l'enunciat no demana una interfície, també ho pots fer [amb una lambda](#/exemples/recyclerview?h=clic-amb-una-lambda).

`res/layout/fragment_editar_avis.xml`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<ScrollView
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:fillViewport="true">

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="vertical"
        android:padding="16dp">

        <TextView
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:layout_marginBottom="24dp"
            android:text="@string/detall_avis"
            android:textSize="24sp"
            android:textStyle="bold" />

        <com.google.android.material.textfield.TextInputLayout
            android:id="@+id/campTitol"
            style="@style/Widget.Material3.TextInputLayout.OutlinedBox"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:layout_marginBottom="16dp"
            android:hint="@string/titol">

            <com.google.android.material.textfield.TextInputEditText
                android:id="@+id/etTitol"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:inputType="text"
                android:maxLines="1" />

        </com.google.android.material.textfield.TextInputLayout>

        <TextView
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:labelFor="@id/desplegableZona"
            android:text="@string/zona"
            android:textSize="16sp"
            android:textStyle="bold" />

        <Spinner
            android:id="@+id/desplegableZona"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:layout_marginBottom="16dp"
            android:minHeight="48dp" />

        <TextView
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:labelFor="@id/desplegableEstat"
            android:text="@string/estat"
            android:textSize="16sp"
            android:textStyle="bold" />

        <Spinner
            android:id="@+id/desplegableEstat"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:layout_marginBottom="16dp"
            android:minHeight="48dp" />

        <com.google.android.material.textfield.TextInputLayout
            android:id="@+id/campData"
            style="@style/Widget.Material3.TextInputLayout.OutlinedBox"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:layout_marginBottom="24dp"
            android:hint="@string/data"
            app:endIconContentDescription="@string/tria_data"
            app:endIconDrawable="@android:drawable/ic_menu_my_calendar"
            app:endIconMode="custom">

            <com.google.android.material.textfield.TextInputEditText
                android:id="@+id/etData"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:clickable="true"
                android:focusable="false"
                android:inputType="none" />

        </com.google.android.material.textfield.TextInputLayout>

        <com.google.android.material.button.MaterialButton
            android:id="@+id/botoTancar"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:text="@string/tancar" />

    </LinearLayout>

</ScrollView>
```

El camp de data té `focusable="false"` perquè no s'obri el teclat: en tocar-lo surt el calendari.

```kotlin
import android.app.DatePickerDialog
import android.os.Bundle
import android.view.View
import android.widget.ArrayAdapter
import android.widget.Spinner
import androidx.fragment.app.Fragment
import com.google.android.material.button.MaterialButton
import com.google.android.material.textfield.TextInputEditText
import com.google.android.material.textfield.TextInputLayout
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Locale

class EditarAvisFragment : Fragment(R.layout.fragment_editar_avis) {
    private lateinit var etData: TextInputEditText

    private val zones = listOf(Zona.Cuina, Zona.Habitacions, Zona.Piscina)
    private val estats = listOf(Estat.Pendent, Estat.EnProces, Estat.Resolt)
    private val format = SimpleDateFormat("dd/MM/yyyy", Locale.getDefault())

    companion object {
        private const val ARG_ID = "avis_id"

        fun newInstance(id: Int) = EditarAvisFragment().apply {
            arguments = Bundle().apply { putInt(ARG_ID, id) }
        }
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        view.findViewById<MaterialButton>(R.id.botoTancar).setOnClickListener {
            parentFragmentManager.popBackStack()   // fa el mateix que el botó Enrere
        }

        val id = arguments?.getInt(ARG_ID, -1) ?: -1
        val avis = AvisosRepository.avisos.find { it.id == id } ?: return

        view.findViewById<TextInputEditText>(R.id.etTitol).setText(avis.titol)

        val desplegableZona: Spinner = view.findViewById(R.id.desplegableZona)
        omple(desplegableZona, zones.map { it.nom })
        desplegableZona.setSelection(zones.indexOf(avis.zona))

        val desplegableEstat: Spinner = view.findViewById(R.id.desplegableEstat)
        omple(desplegableEstat, estats.map { it.nom })
        desplegableEstat.setSelection(estats.indexOf(avis.estat))

        etData = view.findViewById(R.id.etData)
        etData.setText(avis.data)
        etData.setOnClickListener { obreCalendari() }
        view.findViewById<TextInputLayout>(R.id.campData)
            .setEndIconOnClickListener { obreCalendari() }
    }

    private fun omple(desplegable: Spinner, opcions: List<String>) {
        val adaptador = ArrayAdapter(
            requireContext(), android.R.layout.simple_spinner_item, opcions
        )
        adaptador.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item)
        desplegable.adapter = adaptador
    }

    private fun obreCalendari() {
        val calendari = Calendar.getInstance()
        // Obre'l a la data que hi ha escrita, no a la d'avui
        format.parse(etData.text.toString())?.let { calendari.time = it }

        DatePickerDialog(
            requireContext(),
            { _, any, mes, dia ->
                calendari.set(any, mes, dia)   // el mes ja va de 0 a 11
                etData.setText(format.format(calendari.time))
            },
            calendari.get(Calendar.YEAR),
            calendari.get(Calendar.MONTH),
            calendari.get(Calendar.DAY_OF_MONTH)
        ).show()
    }
}
```

- `newInstance` deixa la clau `avis_id` en un sol lloc: qui obre la pantalla no l'ha de saber.
- `zones.indexOf(avis.zona)` dona la posició al desplegable. Si algun dia afegeixes una zona, només has de tocar la llista.
- El `setOnClickListener` del botó va abans del `?: return`: així «Tancar» funciona encara que no es trobi l'avís.

</details>

Temes relacionats: [RecyclerView](#/android/recyclerview), [Fragments](#/android/fragments), [Menús](#/android/menus), [Components](#/android/components)

## Variants que poden sortir

### Variant A: el filtre dins d'un ViewModel

Mou `zonaTriada` i el filtre a un `AvisosViewModel`. El Fragment només ha d'enviar la zona i observar la llista resultant.

<details>
<summary>Solució</summary>

```kotlin
import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.ViewModel

class AvisosViewModel : ViewModel() {
    private val _avisos = MutableLiveData(AvisosRepository.avisos)
    val avisos: LiveData<List<Avis>> get() = _avisos

    fun triaZona(zona: Zona?) {
        _avisos.value = AvisosRepository.avisos.filter { zona == null || it.zona == zona }
    }
}
```

Al Fragment:

```kotlin
private val viewModel: AvisosViewModel by viewModels()   // import androidx.fragment.app.viewModels

// a onViewCreated, en lloc de cridar actualitzar():
viewModel.avisos.observe(viewLifecycleOwner) { avisos -> adapter.setAvisos(avisos) }

// al listener dels xips, en lloc de zonaTriada = when (...) i actualitzar():
viewModel.triaZona(
    when (ids.firstOrNull()) {
        R.id.xipCuina -> Zona.Cuina
        R.id.xipHabitacions -> Zona.Habitacions
        R.id.xipPiscina -> Zona.Piscina
        else -> null
    }
)
```

Avantatge: el Fragment només dibuixa, i la llista filtrada sobreviu si gires el mòbil.

</details>

### Variant B: desar els canvis de l'edició

Afegeix un botó «Desar» que actualitzi l'avís i torni a la llista. Si el títol és buit, el camp mostra un error i no es desa res.

<details>
<summary>Solució</summary>

El repositori ha de poder canviar les dades, però només des de la seva funció:

```kotlin
object AvisosRepository {
    private val _avisos = mutableListOf(
        Avis(1, "Canviar el filtre de la campana", Zona.Cuina, "02/03/2026", Estat.EnProces)
        // ... la resta d'avisos
    )
    val avisos: List<Avis> get() = _avisos

    fun actualitza(avis: Avis) {
        val posicio = _avisos.indexOfFirst { it.id == avis.id }
        if (posicio != -1) _avisos[posicio] = avis
    }
}
```

Al layout, un `MaterialButton` `botoDesar` sobre el de tancar. Al final de l'`onViewCreated` d'`EditarAvisFragment`:

```kotlin
val etTitol: TextInputEditText = view.findViewById(R.id.etTitol)
val campTitol: TextInputLayout = view.findViewById(R.id.campTitol)

view.findViewById<MaterialButton>(R.id.botoDesar).setOnClickListener {
    val titol = etTitol.text.toString().trim()
    if (titol.isEmpty()) {
        campTitol.error = getString(R.string.error_titol)
    } else {
        AvisosRepository.actualitza(
            avis.copy(   // una còpia amb els camps canviats; l'id és el mateix
                titol = titol,
                zona = zones[desplegableZona.selectedItemPosition],
                data = etData.text.toString(),
                estat = estats[desplegableEstat.selectedItemPosition]
            )
        )
        parentFragmentManager.popBackStack()
    }
}
```

En tornar, la vista de la llista es crea de nou, `onViewCreated` crida `actualitzar()` i el canvi ja es veu. Les dades són a la memòria: si es tanca l'app, es perden. Per conservar-les, mira [Persistència](#/android/persistencia).

</details>

### Variant C: passar a view binding

Treu tots els `findViewById` del ViewHolder i del Fragment de la llista. Abans, activa `viewBinding` a `app/build.gradle.kts`, com s'explica a [View binding](#/android/view-binding).

<details>
<summary>Solució</summary>

El ViewHolder rep el binding de la fila:

```kotlin
class AvisViewHolder(
    private val binding: ItemAvisBinding
) : RecyclerView.ViewHolder(binding.root) {

    fun renderitza(avis: Avis) {
        binding.textTitol.text = avis.titol
        binding.textZona.text = avis.zona.nom
        binding.textData.text = avis.data
        binding.textEstat.text = avis.estat.nom
        // el when del color no canvia; al final, binding.textEstat.setTextColor(...)
    }
}

// A l'adaptador
override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): AvisViewHolder {
    val binding = ItemAvisBinding.inflate(LayoutInflater.from(parent.context), parent, false)
    return AvisViewHolder(binding)
}
```

Al Fragment, el binding només existeix mentre hi ha vista:

```kotlin
private var _binding: FragmentAvisosBinding? = null
private val binding get() = _binding!!

override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
    super.onViewCreated(view, savedInstanceState)
    _binding = FragmentAvisosBinding.bind(view)   // la vista ja l'ha creada Fragment(R.layout...)

    binding.llistaAvisos.layoutManager = LinearLayoutManager(requireContext())
    binding.llistaAvisos.adapter = adapter
    // binding.barra i binding.grupZones substitueixen les altres dues variables
}

override fun onDestroyView() {
    super.onDestroyView()
    _binding = null   // el Fragment pot viure més que la seva vista
}
```

</details>

Temes relacionats: [Arquitectura](#/android/arquitectura), [View binding](#/android/view-binding), [Persistència](#/android/persistencia)

## Abans d'entregar

- L'app compila i s'obre sense errors al Logcat, i la llista mostra els vuit avisos.
- Cada xip mostra només la seva zona, «Totes» les mostra totes i sempre n'hi ha un de marcat.
- La barra s'amaga en baixar i torna en pujar o en canviar de filtre.
- En fer scroll amunt i avall, cap estat no queda amb un color que no li toca.
- El formulari s'obre amb les dades de l'avís tocat, i el calendari, a la seva data.
- «Tancar» i Enrere tornen a la llista, i des de la llista Enrere surt de l'app.
- Cap avís de *Hardcoded string* ni d'accessibilitat a la inspecció de codi (**Code > Inspect Code**).
- Un *commit* per pas, amb un missatge curt que digui quin pas és.

Si encara no has fet el simulacre de la [primera prova](#/consulta/practica), fes-lo també: té cercador, menú d'opcions i valoració. Per practicar la teoria, tens les [preguntes tipus test](#/consulta/test).

## Fonts públiques

- [Android Developers: Create dynamic lists with RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview)
- [Android Developers: ChipGroup](https://developer.android.com/reference/com/google/android/material/chip/ChipGroup)
- [Android Developers: Add spinners to your app](https://developer.android.com/develop/ui/views/components/spinner)
- [Android Developers: Add pickers to your app](https://developer.android.com/develop/ui/views/components/pickers)
- [Android Developers: Fragment transactions](https://developer.android.com/guide/fragments/transactions)
- [Material Components: Bottom navigation](https://github.com/material-components/material-components-android/blob/master/docs/components/BottomNavigation.md)
