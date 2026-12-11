# Completa el codi

Vint exercicis per omplir buits en Kotlin pur, sense Android: bucles, condicions, text, nuls, funcions, llistes i classes. Els deu últims practiquen les classes especials i l'herència: `data class`, `enum class`, `object`, `companion object`, herència amb `open`, `override` i `super`, classes abstractes i `sealed class`.

## Com fer servir aquesta pàgina

- Escriu als requadres el que hi falta i prem **Comprova** (o la tecla Retorn).
- Els buits correctes es posen en verd i els incorrectes, en vermell. Pots corregir-los i tornar a comprovar.
- Si t'encalles, **Mostra la solució** omple els buits que falten (en blau).
- Els espais no compten, però les majúscules sí: `listOf` no és el mateix que `ListOf`.
- Cada exercici porta un `main` amb el que ha de sortir per pantalla als comentaris (`// ...`). Pots copiar el codi a [Kotlin Playground](https://play.kotlinlang.org) i provar-lo.
- Quan acabes un exercici s'obre l'explicació, amb l'enllaç al tema dels apunts i a la documentació oficial d'on surt.
- A baix de tot tens el recompte d'encerts. Un exercici compta com a encertat si el primer cop que el comproves tot està bé.

## Bucles i condicions

**1. Fes una funció que recorri una llista de nombres i en retorni la suma.**

```kotlin fill
fun suma(nombres: List<Int>): Int {
    [[var]] total = 0
    for (n [[in]] nombres) {
        total [[+=]] n
    }
    [[return]] total
}

fun main() {
    println(suma(listOf(3, 5, 2)))   // 10
    println(suma(emptyList()))       // 0
}
```

<details>
<summary>Explicació</summary>

`total` ha de ser `var` perquè canvia a cada volta; amb `val` no compila. `for (n in nombres)` passa per tots els elements, un cada cop. `total += n` és el mateix que `total = total + n`. Una funció que diu que retorna `Int` ha d'acabar amb `return`.

Font: [Fonaments › Variables: val i var](#/kotlin/fonaments?h=variables-val-i-var), [Fonaments › Repetir amb for](#/kotlin/fonaments?h=repetir-amb-for) · [Kotlin: For loops](https://kotlinlang.org/docs/control-flow.html#for-loops)

</details>

**2. Fes una funció que escrigui la taula de multiplicar d'un nombre, de l'1 al 10.**

```kotlin fill
fun taula(n: Int) {
    for (i in 1[[..]]10) {
        println("$n x $i = [[${n * i}|${i * n}]]")
    }
}

fun main() {
    taula(3)
    // 3 x 1 = 3
    // 3 x 2 = 6
    // ...
    // 3 x 10 = 30
}
```

<details>
<summary>Explicació</summary>

`1..10` és un rang que inclou els dos extrems. Dins d'un text, `$n` posa el valor d'una variable, però per posar el resultat d'una operació calen claus: `${n * i}`. Si escrius `$n * $i`, surt el text `3 * 1`, no `3`.

Font: [Fonaments › Variables i text](#/kotlin/fonaments?h=variables-i-text), [Fonaments › Repetir amb for](#/kotlin/fonaments?h=repetir-amb-for) · [Kotlin: Ranges](https://kotlinlang.org/docs/ranges.html), [Kotlin: String templates](https://kotlinlang.org/docs/strings.html#string-templates)

</details>

**3. Fes una funció que, a partir d'una nota de 0 a 10, en retorni la qualificació.**

```kotlin fill
fun qualificacio(nota: Int): String = [[when]] (nota) {
    in 0..4 -> "Suspès"
    [[in]] 5..6 -> "Aprovat"
    7, 8 -> "Notable"
    9, [[10]] -> "Excel·lent"
    [[else]] -> "Nota no vàlida"
}

fun main() {
    println(qualificacio(6))    // Aprovat
    println(qualificacio(10))   // Excel·lent
    println(qualificacio(12))   // Nota no vàlida
}
```

<details>
<summary>Explicació</summary>

`when` compara el valor amb cada branca i es queda amb la primera que encaixa. `in 5..6` mira si és dins del rang i `9, 10` accepta qualsevol dels dos valors. Quan `when` retorna un valor ha de cobrir tots els casos, i per això cal `else`.

Font: [Fonaments › Decidir amb if i when](#/kotlin/fonaments?h=decidir-amb-if-i-when) · [Kotlin: When expression](https://kotlinlang.org/docs/control-flow.html#when-expressions-and-statements)

</details>

## Text i valors nuls

**4. Fes una funció que compti quantes vocals té un text, sense accents, tant si són majúscules com minúscules.**

```kotlin fill
fun comptaVocals(text: String): Int {
    var vocals = 0
    for (c in text.[[lowercase]]()) {
        if (c [[in]] "aeiou") {
            vocals[[++|+=1]]
        }
    }
    return vocals
}

fun main() {
    println(comptaVocals("Programa en Kotlin"))   // 6
    println(comptaVocals("AEIOU"))                // 5
}
```

<details>
<summary>Explicació</summary>

Un `String` es pot recórrer amb `for` com una llista: cada volta dona un `Char`. `lowercase()` passa el text a minúscules perquè `A` i `a` comptin igual. `c in "aeiou"` mira si el caràcter és dins del text. `vocals++` suma 1.

Font: [Fonaments › Repetir amb for](#/kotlin/fonaments?h=repetir-amb-for), [Fonaments › Tipus habituals](#/kotlin/fonaments?h=tipus-habituals) · [Kotlin: Strings](https://kotlinlang.org/docs/strings.html)

</details>

**5. Fes una funció que retorni la llargada d'un nom que pot ser `null`. Si és `null`, ha de retornar 0.**

```kotlin fill
fun llargada(nom: String[[?]]): Int {
    return nom[[?.]]length [[?:]] 0
}

fun main() {
    println(llargada("Anna"))   // 4
    println(llargada(null))     // 0
}
```

<details>
<summary>Explicació</summary>

`String?` vol dir que la variable pot ser `null`; sense l'interrogant, `llargada(null)` no compila. `?.` només llegeix `length` si `nom` no és `null` (si ho és, dona `null`), i `?:` (l'operador Elvis) posa el valor de la dreta quan el de l'esquerra és `null`.

Font: [Fonaments › Valors nuls](#/kotlin/fonaments?h=valors-nuls) · [Kotlin: Null safety](https://kotlinlang.org/docs/null-safety.html)

</details>

## Funcions

**6. Fes una funció d'una línia que saludi una persona. Si no es diu la salutació, ha de ser "Hola".**

```kotlin fill
fun saluda(nom: String, salutacio: String [[=]] "Hola") = "$salutacio, [[$nom|${nom}]]!"

fun main() {
    println(saluda("Pau"))                            // Hola, Pau!
    println(saluda("Pau", [[salutacio]] = "Bon dia"))   // Bon dia, Pau!
}
```

<details>
<summary>Explicació</summary>

Amb `= "Hola"`, el paràmetre té un valor per defecte i es pot ometre en cridar la funció. Quan la funció és una sola expressió, s'escriu amb `=` i sense claus, i Kotlin dedueix el tipus que retorna. En cridar-la, `salutacio = "Bon dia"` és un argument amb nom: diu a quin paràmetre va el valor.

Font: [Funcions › Funcions d'una sola expressió](#/kotlin/funcions?h=funcions-d-una-sola-expressio), [Funcions › Valors per defecte i arguments amb nom](#/kotlin/funcions?h=valors-per-defecte-i-arguments-amb-nom) · [Kotlin: Functions](https://kotlinlang.org/docs/functions.html)

</details>

**7. Fes una funció que rebi dos nombres i l'operació que s'hi ha de fer, com a lambda.**

```kotlin fill
fun opera(a: Int, b: Int, operacio: ([[Int, Int]]) -> Int): Int {
    return [[operacio]](a, b)
}

fun main() {
    println(opera(6, 3) { x, y -> x [[*]] y })    // 18
    println(opera(6, 3) { x, y [[->]] x - y })    // 3
}
```

<details>
<summary>Explicació</summary>

`(Int, Int) -> Int` és el tipus d'una funció que rep dos `Int` i en retorna un. El paràmetre `operacio` es crida com qualsevol funció. Quan l'últim paràmetre és una lambda, es pot escriure fora dels parèntesis. Dins la lambda, els paràmetres van abans de la fletxa `->` i el resultat, després.

Font: [Funcions › Lambdes](#/kotlin/funcions?h=lambdes), [Funcions › Funcions d'ordre superior](#/kotlin/funcions?h=funcions-d-ordre-superior) · [Kotlin: Higher-order functions and lambdas](https://kotlinlang.org/docs/lambdas.html)

</details>

## Llistes i mapes

**8. Fes una funció que, a partir d'una llista d'alumnes, retorni els noms dels que han aprovat.**

```kotlin fill
[[data]] class Alumne(val nom: String, val nota: Double)

fun aprovats(alumnes: List<Alumne>): List<String> {
    return alumnes
        .[[filter]] { it.nota >= 5 }
        .[[map]] { it.[[nom]] }
}

fun main() {
    val classe = listOf(Alumne("Anna", 8.0), Alumne("Pol", 4.5), Alumne("Marta", 6.0))
    println(aprovats(classe))   // [Anna, Marta]
    println(classe[1])          // Alumne(nom=Pol, nota=4.5)
}
```

<details>
<summary>Explicació</summary>

`filter` es queda amb els elements que compleixen la condició i `map` transforma cada element en una altra cosa, aquí el nom. Dins la lambda, `it` és l'element de cada volta. Amb `data class`, `println` mostra els valors (`Alumne(nom=Pol, nota=4.5)`); amb una classe normal sortiria una cosa com `Alumne@1b6d3586`.

Font: [Col·leccions › Filtrar, transformar i ordenar](#/kotlin/colleccions?h=filtrar-transformar-i-ordenar), [Classes i objectes › Data class](#/kotlin/classes-objectes?h=data-class) · [Kotlin: Filtering](https://kotlinlang.org/docs/collection-filtering.html), [Kotlin: Data classes](https://kotlinlang.org/docs/data-classes.html)

</details>

**9. Fes una funció que compti quantes vegades surt cada paraula d'una llista.**

```kotlin fill
fun comptaParaules(paraules: List<String>): Map<String, Int> {
    val comptador = [[mutableMapOf]]<String, Int>()
    for (p in paraules) {
        comptador[[[p]]] = comptador.[[getOrDefault]](p, 0) + 1
    }
    return comptador
}

fun main() {
    val resultat = comptaParaules(listOf("sol", "lluna", "sol"))
    for ((paraula, vegades) [[in]] resultat) {
        println("$paraula: $vegades")
    }
    // sol: 2
    // lluna: 1
}
```

<details>
<summary>Explicació</summary>

El mapa ha de ser mutable perquè s'hi afegeixen valors; `mapOf` en crea un que no es pot canviar. `comptador[p]` llegeix o escriu el valor de la clau `p`, i `getOrDefault(p, 0)` dona 0 si la paraula encara no hi és. En recórrer un mapa, `(paraula, vegades)` separa cada entrada en clau i valor.

Font: [Col·leccions › Mapes](#/kotlin/colleccions?h=mapes), [Col·leccions › Recórrer una col·lecció](#/kotlin/colleccions?h=recorrer-una-colleccio) · [Kotlin: Map-specific operations](https://kotlinlang.org/docs/map-operations.html)

</details>

## Classes

**10. Fes una classe de compte bancari. El saldo s'ha de poder llegir des de fora, però només s'ha de poder canviar ingressant o retirant diners.**

```kotlin fill
class Compte(val titular: String) {
    var saldo = 0.0
        [[private]] set

    fun ingressa(quantitat: Double) {
        if (quantitat > 0) saldo [[+=]] quantitat
    }

    fun retira(quantitat: Double): [[Boolean]] {
        if (quantitat > saldo) return false
        saldo -= quantitat
        return [[true]]
    }
}

fun main() {
    val compte = [[Compte]]("Anna")
    compte.ingressa(100.0)
    println(compte.retira(30.0))    // true
    println(compte.retira(500.0))   // false
    println(compte.saldo)           // 70.0
}
```

<details>
<summary>Explicació</summary>

Amb `private set`, `saldo` es pot llegir des de fora però només es pot canviar des de dins de la classe: `compte.saldo = 1000.0` no compila. `retira` retorna un `Boolean` que diu si l'operació s'ha fet. Per crear un objecte es crida el constructor amb el nom de la classe; a Kotlin no es fa servir `new`.

Font: [Classes i objectes › Constructor, propietats i mètodes](#/kotlin/classes-objectes?h=constructor-propietats-i-metodes), [Classes i objectes › Getters i setters](#/kotlin/classes-objectes?h=getters-i-setters) · [Kotlin: Properties](https://kotlinlang.org/docs/properties.html)

</details>

## Data class i enum class

**11. Fes una `data class` per a un punt del pla. Crea'n una còpia canviant només una coordenada i separa-la en dues variables.**

```kotlin fill
[[data]] class Punt(val x: Int, val y: Int)

fun main() {
    val a = Punt(2, 3)
    val b = a.[[copy]](y = 7)
    println(b)                     // Punt(x=2, y=7)
    println(a [[==]] Punt(2, 3))   // true
    val [[(x, y)]] = b
    println("x=$x, y=$y")          // x=2, y=7
}
```

<details>
<summary>Explicació</summary>

Amb `data`, Kotlin crea sol `toString()`, `equals()`, `copy()` i les funcions per desestructurar. `copy(y = 7)` fa un objecte nou igual que l'original però amb `y` canviada; `a` no canvia. `==` compara els valors, i per això dos `Punt(2, 3)` diferents són iguals. `val (x, y) = b` treu les propietats en l'ordre del constructor.

Font: [Classes i objectes › Data class](#/kotlin/classes-objectes?h=data-class) · [Kotlin: Data classes](https://kotlinlang.org/docs/data-classes.html)

</details>

**12. Fes un `enum` per als colors d'un semàfor, on cada color sap quants segons dura, i una funció que digui què ha de fer el conductor.**

```kotlin fill
[[enum]] class Semafor([[val]] segons: Int) {
    VERD(30), GROC(5), VERMELL(40)
}

fun accio(color: Semafor): String = when (color) {
    Semafor.VERD -> "Passa"
    Semafor.[[GROC]] -> "Frena"
    Semafor.VERMELL -> "Atura't"
}

fun main() {
    println(accio(Semafor.GROC))     // Frena
    println(Semafor.VERMELL.[[segons]])   // 40
    for (color in Semafor.[[entries|values()]]) {
        println(color.[[name]])
    }
    // VERD
    // GROC
    // VERMELL
}
```

<details>
<summary>Explicació</summary>

Un `enum class` té un nombre tancat de valors, escrits en majúscules i separats per comes. Si el constructor té `val segons`, cada valor guarda el seu nombre i es llegeix amb `Semafor.VERMELL.segons`. Com que el `when` cobreix tots els valors de l'enum, no cal `else`. `entries` (o `values()` en versions antigues) dona tots els valors en ordre, i `name` és el nom del valor com a text.

Font: [Classes i objectes › Enum class](#/kotlin/classes-objectes?h=enum-class) · [Kotlin: Enum classes](https://kotlinlang.org/docs/enum-classes.html)

</details>

## Object i companion object

**13. Fes un comptador de visites que sigui únic per a tot el programa: hi ha d'haver un sol comptador, i no se n'han de poder crear més.**

```kotlin fill
[[object]] Visites {
    var total = 0
        private set

    fun suma() {
        total[[++|+=1]]
    }
}

fun main() {
    Visites.suma()
    [[Visites]].suma()
    val v = Visites
    v.suma()
    println(Visites.[[total]])   // 3
}
```

<details>
<summary>Explicació</summary>

`object` declara una classe i en crea l'única instància alhora: és un *singleton*. No té constructor i no es pot fer `Visites()`. S'hi accedeix amb el nom, com `Visites.suma()`. `val v = Visites` no en crea un altre: `v` és el mateix objecte, i per això el total és 3.

Font: [Classes i objectes › Object i companion object](#/kotlin/classes-objectes?h=object-i-companion-object) · [Kotlin: Object declarations](https://kotlinlang.org/docs/object-declarations.html#object-declarations-overview)

</details>

**14. Fes una classe `Usuari` que només es pugui crear amb una funció de la mateixa classe, i que porti el compte de quants usuaris s'han creat.**

```kotlin fill
class Usuari [[private]] constructor(val nom: String) {
    [[companion object]] {
        private var creats = 0

        fun crea(nom: String): Usuari {
            creats++
            return [[Usuari]](nom)
        }

        fun quants() = creats
    }
}

fun main() {
    val u = Usuari.[[crea]]("Anna")
    Usuari.crea("Pol")
    println(u.nom)               // Anna
    println(Usuari.[[quants()]])   // 2
}
```

<details>
<summary>Explicació</summary>

El `companion object` és un `object` que va dins d'una classe. El que hi ha a dins es crida amb el nom de la classe, `Usuari.crea(...)`, sense crear cap objecte: és el que en Java serien els membres `static`. Amb `private constructor`, `Usuari("Anna")` només es pot escriure des de dins de la classe, i per això des de `main` cal passar per `crea`.

Font: [Classes i objectes › Object i companion object](#/kotlin/classes-objectes?h=object-i-companion-object) · [Kotlin: Companion objects](https://kotlinlang.org/docs/object-declarations.html#companion-objects)

</details>

## Herència

**15. Fes una classe `Animal` amb un so genèric, i una classe `Gos` que en derivi i faci el seu propi so.**

```kotlin fill
[[open]] class Animal(val nom: String) {
    [[open]] fun so() = "..."

    fun presenta() = "Soc en $nom i faig ${so()}"
}

class Gos(nom: String) [[:]] Animal(nom) {
    [[override]] fun so() = "Bup!"
}

fun main() {
    val animals: List<Animal> = listOf(Animal("Peix"), Gos("Rufus"))
    for (a in animals) {
        println(a.presenta())
    }
    // Soc en Peix i faig ...
    // Soc en Rufus i faig Bup!
}
```

<details>
<summary>Explicació</summary>

A Kotlin les classes i les funcions són tancades (`final`) si no ho dius: cal `open` a la classe per poder-ne derivar i a la funció per poder-la redefinir. L'herència s'escriu amb `:` seguit de la classe mare i el seu constructor. `override` és obligatori quan redefineixes una funció. `presenta()` és d'`Animal`, però crida el `so()` de l'objecte real: per això el gos diu `Bup!` encara que la llista sigui de tipus `Animal`.

Font: [Classes i objectes › Herència](#/kotlin/classes-objectes?h=herencia) · [Kotlin: Inheritance](https://kotlinlang.org/docs/inheritance.html)

</details>

**16. Fes una classe `Cotxe` que hereti de `Vehicle`, afegeixi el nombre de portes i aprofiti la descripció de la classe mare.**

```kotlin fill
open class Vehicle(val marca: String) {
    open fun descripcio() = "Vehicle $marca"
}

class Cotxe(marca: String, val portes: Int) : Vehicle([[marca]]) {
    override fun descripcio() = [[super]].descripcio() + " amb $portes portes"
}

fun main() {
    val v: [[Vehicle]] = Cotxe("Seat", 5)
    println(v.descripcio())    // Vehicle Seat amb 5 portes
    println(v [[is]] Cotxe)    // true
}
```

<details>
<summary>Explicació</summary>

`Cotxe` rep `marca` sense `val` perquè la propietat ja és de `Vehicle`: només la passa al constructor de la mare amb `Vehicle(marca)`. Dins d'un `override`, `super.descripcio()` crida la versió de la classe mare, i així no cal repetir-la. Una variable de tipus `Vehicle` pot guardar un `Cotxe`, i `is` comprova de quin tipus és l'objecte de veritat.

Font: [Classes i objectes › Herència](#/kotlin/classes-objectes?h=herencia) · [Kotlin: Calling the superclass implementation](https://kotlinlang.org/docs/inheritance.html#calling-the-superclass-implementation)

</details>

## Classes abstractes

**17. Fes una classe abstracta `Forma` que obligui cada forma a calcular la seva àrea, i dues formes concretes.**

```kotlin fill
[[abstract]] class Forma(val nom: String) {
    abstract fun area(): Double

    fun resum() = "$nom: ${area()}"
}

class Rectangle(val ample: Double, val alt: Double) : Forma("Rectangle") {
    override fun area() = ample [[*]] alt
}

class Quadrat(val costat: Double) : Forma([["Quadrat"]]) {
    [[override]] fun area() = costat * costat
}

fun main() {
    val formes = listOf(Rectangle(2.0, 3.0), Quadrat(4.0))
    for (f in formes) println(f.[[resum()]])
    // Rectangle: 6.0
    // Quadrat: 16.0
    println(formes.sumOf { it.[[area()]] })   // 22.0
}
```

<details>
<summary>Explicació</summary>

Una classe `abstract` no es pot instanciar (`Forma("x")` no compila) i serveix de base per a altres classes. `abstract fun area()` no té cos: cada filla l'ha d'implementar amb `override`, o no compila. Una classe abstracta ja és `open`, i per això no cal escriure-ho. `resum()` és normal i funciona per a totes les formes perquè crida l'`area()` de cada una.

Font: [Classes i objectes › Interfícies i classes abstractes](#/kotlin/classes-objectes?h=interficies-i-classes-abstractes) · [Kotlin: Abstract classes](https://kotlinlang.org/docs/classes.html#abstract-classes)

</details>

**18. Fes una classe abstracta `Empleat` amb una categoria i un sou que cada tipus d'empleat calcula a la seva manera.**

```kotlin fill
abstract class Empleat(val nom: String) {
    [[abstract]] val categoria: String
    abstract fun sou(): Double

    [[open]] fun fitxa() = "$nom ($categoria): ${sou()} €"
}

class Fix(nom: String, val mensual: Double) : Empleat(nom) {
    override [[val]] categoria = "Fix"
    override fun sou() = mensual
}

class PerHores(nom: String, val hores: Int, val preu: Double) : Empleat(nom) {
    override val categoria = "Per hores"
    override fun sou() = hores * preu
    override fun fitxa() = [[super]].fitxa() + " (" + hores + " h)"
}

fun main() {
    val plantilla: List<[[Empleat]]> = listOf(Fix("Anna", 1800.0), PerHores("Pol", 20, 12.5))
    plantilla.forEach { println(it.fitxa()) }
    // Anna (Fix): 1800.0 €
    // Pol (Per hores): 250.0 € (20 h)
}
```

<details>
<summary>Explicació</summary>

Una classe abstracta pot tenir propietats abstractes, com `categoria`, que cada filla ha de donar amb `override val`. També pot barrejar funcions abstractes (`sou`) amb funcions que ja fan alguna cosa (`fitxa`). Una funció normal d'una classe abstracta continua sent tancada: per poder-la redefinir a `PerHores` cal `open`. Amb `super.fitxa()` s'aprofita el text de la mare i només s'hi afegeixen les hores.

Font: [Classes i objectes › Interfícies i classes abstractes](#/kotlin/classes-objectes?h=interficies-i-classes-abstractes), [Classes i objectes › Herència](#/kotlin/classes-objectes?h=herencia) · [Kotlin: Overriding properties](https://kotlinlang.org/docs/inheritance.html#overriding-properties)

</details>

## Sealed class

**19. Fes una `sealed class` per al resultat de carregar dades, que pot ser un èxit, un error o encara estar carregant, i una funció que en mostri un missatge.**

```kotlin fill
[[sealed]] class Resultat {
    data class Exit(val dades: String) : Resultat()
    data class Error(val missatge: String) : [[Resultat()]]
    [[object]] Carregant : Resultat()
}

fun mostra(r: Resultat): String = when (r) {
    [[is]] Resultat.Exit -> "Dades: ${r.dades}"
    is Resultat.Error -> "Error: ${r.[[missatge]]}"
    Resultat.Carregant -> "Carregant..."
}

fun main() {
    println(mostra(Resultat.Carregant))              // Carregant...
    println(mostra(Resultat.Exit("3 alumnes")))      // Dades: 3 alumnes
    println(mostra(Resultat.Error("Sense xarxa")))   // Error: Sense xarxa
}
```

<details>
<summary>Explicació</summary>

Una `sealed class` té un nombre tancat de classes filles, totes declarades al mateix paquet (aquí, a dins). Com que el compilador les coneix totes, el `when` no necessita `else`, i si un dia n'afegeixes una de nova et farà afegir la branca. Les filles amb dades són `data class`; la que no en té és un `object`, perquè n'hi ha prou amb una sola instància. Després de `is Resultat.Exit`, Kotlin ja sap que `r` és un `Exit` i deixa llegir `r.dades` (*smart cast*).

Font: [Classes i objectes › Sealed class i sealed interface](#/kotlin/classes-objectes?h=sealed-class-i-sealed-interface) · [Kotlin: Sealed classes](https://kotlinlang.org/docs/sealed-classes.html)

</details>

**20. Fes les ordres d'un robot: pot avançar uns passos, girar a esquerra o dreta, o aturar-se. Junta-hi `sealed class`, `data class`, `enum` i `object`.**

```kotlin fill
enum class Direccio { ESQUERRA, DRETA }

sealed class Ordre {
    [[data]] class Avanca(val passos: Int) : Ordre()
    data class Gira(val cap: [[Direccio]]) : Ordre()
    object Atura : Ordre()
}

fun descriu(o: Ordre): String = [[when]] (o) {
    is Ordre.Avanca -> "Avança ${o.passos} passos"
    is Ordre.Gira -> "Gira a la ${o.cap.[[name]].lowercase()}"
    [[Ordre.Atura]] -> "S'atura"
}

fun main() {
    val ordres = listOf(Ordre.Avanca(3), Ordre.Gira(Direccio.[[DRETA]]), Ordre.Atura)
    ordres.forEach { println(descriu(it)) }
    // Avança 3 passos
    // Gira a la dreta
    // S'atura
}
```

<details>
<summary>Explicació</summary>

Cada eina té la seva feina: l'`enum` guarda valors fixos sense dades (`ESQUERRA`, `DRETA`), les `data class` són les ordres que porten dades i l'`object` és l'ordre que no en porta. La `sealed class` les agrupa totes sota un mateix tipus, `Ordre`, i per això caben a la mateixa llista. A les branques de `when`, les classes es comproven amb `is` i l'`object`, que és un sol valor, s'escriu directament.

Font: [Classes i objectes › Sealed class i sealed interface](#/kotlin/classes-objectes?h=sealed-class-i-sealed-interface), [Classes i objectes › Enum class](#/kotlin/classes-objectes?h=enum-class) · [Kotlin: Sealed classes and when expression](https://kotlinlang.org/docs/sealed-classes.html#use-sealed-classes-with-when-expression)

</details>

Per practicar la teoria amb opcions, ves a les [Preguntes tipus test](#/consulta/test).
