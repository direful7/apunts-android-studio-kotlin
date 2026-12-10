# Completa el codi

Deu exercicis per omplir buits en Kotlin pur, sense Android: bucles, condicions, text, nuls, funcions, llistes i classes.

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

Per practicar la teoria amb opcions, ves a les [Preguntes tipus test](#/consulta/test).
