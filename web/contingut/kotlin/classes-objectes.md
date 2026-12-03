# Classes i objectes

Com agrupar unes dades amb les funcions que les fan servir.

## Per a què serveix

En una app de tasques, cada tasca té un títol i pot estar feta o pendent. En lloc de tenir variables soltes, defineixes una classe `Tasca` i crees un objecte per a cada tasca.

## Com funciona

- Una **classe** és el motlle: diu quines dades i quines funcions hi haurà.
- Un **objecte** (o **instància**) és cada exemplar creat amb aquest motlle. En Kotlin es crea sense `new`.
- Una **propietat** és una dada de la classe. Un **mètode** és una funció de la classe.
- El **constructor** rep els valors inicials. El principal s'escriu a la capçalera de la classe.

Si necessites repassar les funcions, mira [Funcions](#/kotlin/funcions).

### Constructor, propietats i mètodes

Serveix per crear objectes amb les seves pròpies dades.

```kotlin
class Tasca(val titol: String, var feta: Boolean = false) {
    fun completa() {
        feta = true
    }
}

fun main() {
    val tasca = Tasca("Comprar pa") // sense 'new'
    println(tasca.feta) // false
    tasca.completa()
    println(tasca.feta) // true
}
```

Amb `val` o `var` al constructor es crea una propietat. Sense cap dels dos, el valor només es pot fer servir mentre es construeix l'objecte.

### El bloc init i els constructors secundaris

El bloc `init` s'executa en crear l'objecte i serveix, per exemple, per comprovar les dades. Un **constructor secundari** ofereix una altra manera de crear-lo.

```kotlin
class Rectangle(val ample: Int, val alt: Int) {
    init {
        // require llança un error si la condició no es compleix
        require(ample > 0 && alt > 0) { "Les mides han de ser positives" }
    }

    // Constructor secundari: crea un quadrat
    constructor(costat: Int) : this(costat, costat)
}

fun main() {
    val quadrat = Rectangle(4)
    println(quadrat.alt) // 4
}
```

Moltes vegades n'hi ha prou amb valors per defecte i no cal cap constructor secundari.

### Getters i setters

El **getter** és el codi que s'executa en llegir una propietat. El **setter**, en canviar-la. Serveixen per calcular un valor o per controlar què s'hi desa.

```kotlin
class Temporitzador {
    var segons = 0
        set(value) {
            // 'field' és el valor guardat de la propietat
            field = if (value < 0) 0 else value
        }

    val minuts: Int
        get() = segons / 60 // es calcula cada vegada que es llegeix
}

fun main() {
    val temporitzador = Temporitzador()
    temporitzador.segons = 150
    println(temporitzador.minuts) // 2
    temporitzador.segons = -10
    println(temporitzador.segons) // 0
}
```

### Visibilitat

Un **modificador de visibilitat** diu des d'on es pot fer servir una cosa.

| Modificador | Qui ho veu (dins d'una classe) |
| --- | --- |
| `public` (per defecte) | Tothom que pugui veure la classe |
| `private` | Només la mateixa classe |
| `protected` | La classe i les seves subclasses |
| `internal` | El codi del mateix mòdul |

Un **mòdul** és un conjunt de fitxers que es compilen junts; en un projecte Android senzill, `app`. Fora d'una classe, `private` vol dir visible només dins del fitxer.

L'exemple següent deixa llegir un comptador des de fora, però no canviar-lo.

```kotlin
class Comptador {
    var total = 0
        private set

    fun suma() {
        total++
    }
}

fun main() {
    val comptador = Comptador()
    comptador.suma()
    println(comptador.total) // 1
}
```

### Herència

Amb l'**herència**, una classe (subclasse) aprofita el que té una altra (superclasse).

- Les classes i els mètodes són **finals** per defecte: no es poden heretar ni redefinir.
- `open` ho permet.
- `override` indica que redefineixes un membre heretat.
- `super` crida la versió de la superclasse.
- Cada classe només pot tenir una superclasse.

```kotlin
open class Notificacio(val titol: String) {
    open fun mostra() = "Avís: $titol"
}

class Recordatori(titol: String, val hora: String) : Notificacio(titol) {
    override fun mostra() = "${super.mostra()} a les $hora"
}

fun main() {
    val avis: Notificacio = Recordatori("Reunió", "10:00")
    println(avis.mostra()) // Avís: Reunió a les 10:00
}
```

A Android ho faràs servir des del primer dia: `MainActivity` hereta d'`AppCompatActivity` i redefineix `onCreate`.

### Interfícies i classes abstractes

Una **interfície** és un contracte: diu quines funcions ha de tenir una classe. Una **classe abstracta** és una base de la qual no es poden crear objectes directament.

| | Interfície | Classe abstracta |
| --- | --- | --- |
| Pot guardar valors propis | No | Sí |
| Quantes en pot tenir una classe | Diverses | Només una |

```kotlin
import kotlin.math.PI

interface Exportable {
    fun aText(): String
}

abstract class Figura {
    abstract fun area(): Double
    fun resum() = "Àrea: %.1f".format(area())
}

class Cercle(private val radi: Double) : Figura(), Exportable {
    override fun area() = PI * radi * radi
    override fun aText() = "cercle;$radi"
}

fun main() {
    val cercle = Cercle(2.0)
    println(cercle.resum()) // Àrea: 12.6 (o 12,6 segons l'idioma)
    println(cercle.aText()) // cercle;2.0
}
```

Pots veure `Math.PI`, que ve de Java. Funciona a Android, però en Kotlin tens `kotlin.math.PI`.

### Data class

Serveix per a classes que sobretot guarden dades. A partir de les propietats del constructor principal, Kotlin genera `toString()`, `equals()`, `hashCode()`, `copy()` i permet la **desestructuració** (repartir les propietats en variables, per ordre).

```kotlin
data class Producte(val nom: String, val preu: Double)

fun main() {
    val a = Producte("Llibreta", 2.5)
    val b = a.copy(preu = 3.0) // còpia amb un canvi

    println(a)                              // Producte(nom=Llibreta, preu=2.5)
    println(b.preu)                         // 3.0
    println(a == Producte("Llibreta", 2.5)) // true

    val (nom, preu) = a
    println("$nom: $preu")                  // Llibreta: 2.5
}
```

Kotlin també té `Pair` i `Triple` per agrupar dos o tres valors, però una data class amb noms clars s'entén millor.

### Enum class

Serveix quan un valor només pot ser un d'una llista tancada.

```kotlin
enum class Prioritat { ALTA, MITJANA, BAIXA }

// Amb tots els casos coberts, 'when' no necessita 'else'
fun termini(prioritat: Prioritat) = when (prioritat) {
    Prioritat.ALTA -> "Avui"
    Prioritat.MITJANA -> "Aquesta setmana"
    Prioritat.BAIXA -> "Quan puguis"
}

fun main() {
    println(termini(Prioritat.ALTA)) // Avui
}
```

### Sealed class i sealed interface

Una jerarquia **segellada** (`sealed`) té totes les seves variants conegudes en compilar. A diferència d'un enum, cada variant pot portar dades diferents. Serveix, per exemple, per representar els estats d'una pantalla.

```kotlin
sealed interface Estat
data object Carregant : Estat
data class Correcte(val dades: String) : Estat
data class Fallada(val motiu: String) : Estat

fun text(estat: Estat) = when (estat) {
    Carregant -> "Carregant..."
    is Correcte -> "Rebut: ${estat.dades}"
    is Fallada -> "Error: ${estat.motiu}"
}

fun main() {
    println(text(Carregant))               // Carregant...
    println(text(Correcte("3 productes"))) // Rebut: 3 productes
}
```

`is` comprova el tipus. Després de comprovar-lo, Kotlin ja deixa fer servir les propietats d'aquell tipus.

### Object i companion object

- `object` crea una classe amb **una sola instància**.
- `companion object` guarda membres que pertanyen a la classe i no a cada objecte.

```kotlin
object Configuracio {
    const val MAXIM_NOTES = 20 // const: valor fix conegut en compilar
}

class Nota(val text: String) {
    companion object {
        fun buida() = Nota("")
    }
}

fun main() {
    println(Configuracio.MAXIM_NOTES) // 20
    println(Nota.buida().text.isEmpty()) // true
}
```

### Paquets

Un **paquet** agrupa fitxers relacionats. Es declara a la primera línia (`package com.example.tasques`) i amb `import` portes classes d'altres paquets. Un fitxer pot contenir diverses classes.

## Exemple de codi

### Què fa l'exemple

Una agenda de tasques que combina una data class, un enum i una llista privada.

```kotlin
enum class Importancia { ALTA, NORMAL }

data class Feina(
    val titol: String,
    val importancia: Importancia = Importancia.NORMAL,
    val feta: Boolean = false
)

class Agenda {
    // La llista només es pot modificar des de dins de la classe
    private val feines = mutableListOf<Feina>()

    fun afegeix(feina: Feina) {
        feines.add(feina)
    }

    fun completa(titol: String) {
        val posicio = feines.indexOfFirst { it.titol == titol }
        if (posicio != -1) {
            feines[posicio] = feines[posicio].copy(feta = true)
        }
    }

    fun pendents(): List<Feina> = feines.filter { !it.feta }
}

fun main() {
    val agenda = Agenda()
    agenda.afegeix(Feina("Estudiar Kotlin", Importancia.ALTA))
    agenda.afegeix(Feina("Regar les plantes"))
    agenda.completa("Regar les plantes")

    println(agenda.pendents().map { it.titol }) // [Estudiar Kotlin]
}
```

## Errors habituals

- Heretar d'una classe sense `open`: no compila.
- Redefinir un membre i oblidar `override`.
- Comparar amb `==` dos objectes d'una classe normal esperant que miri el contingut: sense `equals` propi, només són iguals si són el mateix objecte.
- Assignar la propietat dins del seu propi setter: es crida a si mateix sense parar. Fes servir `field`.
- Creure que `copy()` ho duplica tot: les llistes que hi ha dins es continuen compartint.
- Esperar que una propietat declarada al cos d'una data class surti a `toString()` o compti a `equals()`.

## Per repassar

1. Quina diferència hi ha entre classe i objecte?
2. Per a què serveix `open`?
3. Què t'estalvia una data class?
4. Quan triaries un enum i quan una sealed class?
5. Quina diferència hi ha entre `object` i `companion object`?

<details>
<summary>Respostes</summary>

1. La classe és el motlle; l'objecte és un exemplar creat amb ella.
2. Per permetre que una classe s'hereti o que un membre es redefineixi.
3. Escriure `toString()`, `equals()`, `hashCode()` i `copy()`.
4. Enum per a valors fixos; sealed quan cada variant porta dades diferents.
5. `object` és una única instància; `companion object` va dins d'una classe i els seus membres es criden amb el nom de la classe.

</details>

## Fonts públiques

- [Classes (documentació de Kotlin)](https://kotlinlang.org/docs/classes.html)
- [Propietats](https://kotlinlang.org/docs/properties.html)
- [Herència](https://kotlinlang.org/docs/inheritance.html)
- [Data classes](https://kotlinlang.org/docs/data-classes.html)
- [Object](https://kotlinlang.org/docs/object-declarations.html)
- [Presentació de Google: Classes and Objects](https://goo.gle/2Y2S8SO)
