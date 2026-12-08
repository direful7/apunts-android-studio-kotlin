# Col·leccions

Com guardar i processar diversos elements junts.

## Per a què serveix

Moltes apps mostren llistes: productes, missatges, tasques. Amb les col·leccions les pots guardar, filtrar, ordenar i transformar amb poques línies. A Android les mostraràs amb [RecyclerView](#/android/recyclerview).

## Com funciona

- Una **col·lecció** és un grup d'elements.
- `List` és una llista ordenada. Cada posició té un **índex**, que comença en 0. Admet repetits.
- `Set` és un conjunt: no admet repetits.
- `Map` guarda parelles **clau i valor**. Les claus no es repeteixen.
- Hi ha versions de **només lectura** i versions **modificables** (`Mutable`).

| Tipus | Només lectura | Modificable |
| --- | --- | --- |
| Llista | `listOf` | `mutableListOf` |
| Conjunt | `setOf` | `mutableSetOf` |
| Mapa | `mapOf` | `mutableMapOf` |

"Només lectura" vol dir que no la pots canviar amb aquella variable. No garanteix que no canviï per una altra referència modificable.

Aquest tema fa servir lambdes. Si no les recordes, mira [Funcions](#/kotlin/funcions).

### Llistes

Serveixen quan l'ordre importa.

```kotlin
fun main() {
    val fixes = listOf("pa", "llet", "ous")
    println(fixes[0])            // pa
    println(fixes.size)          // 3
    println(fixes.getOrNull(10)) // null (no dona error)

    val compra = mutableListOf("pa")
    compra.add("fruita")
    compra.remove("pa")
    println(compra)              // [fruita]
}
```

`val` impedeix assignar una altra llista a la variable, però una `mutableListOf` es pot continuar modificant.

### Conjunts

Serveixen per evitar duplicats i per preguntar si un element hi és.

```kotlin
fun main() {
    val etiquetes = setOf("feina", "casa", "feina")
    println(etiquetes)           // [feina, casa]
    println("casa" in etiquetes) // true
}
```

### Mapes

Serveixen per buscar un valor a partir d'una clau. `to` crea cada parella.

```kotlin
fun main() {
    val estoc = mutableMapOf("llapis" to 12, "goma" to 3)
    estoc["regle"] = 5

    println(estoc["llapis"])       // 12
    println(estoc["tisores"])      // null
    println(estoc["tisores"] ?: 0) // 0

    for ((producte, unitats) in estoc) {
        println("$producte: $unitats") // llapis: 12
                                       // goma: 3
                                       // regle: 5
    }
}
```

`?:` és l'operador **Elvis**: si el que hi ha a l'esquerra és `null`, fa servir el de la dreta.

### Arrays

Un **array** té una mida fixa, però el seu contingut es pot canviar. En general és més còmode treballar amb llistes.

```kotlin
fun main() {
    val notes = intArrayOf(5, 7, 9)
    notes[0] = 6
    println(notes.contentToString()) // [6, 7, 9]
}
```

Pots veure `java.util.Arrays.toString(notes)`, que ve de Java. En Kotlin n'hi ha prou amb `contentToString()`.

### Recórrer una col·lecció

Serveix per fer alguna cosa amb cada element.

```kotlin
fun main() {
    val colors = listOf("vermell", "verd")

    for (color in colors) {
        println(color) // vermell
                       // verd
    }

    colors.forEach { println(it.uppercase()) } // VERMELL
                                               // VERD

    for ((posicio, color) in colors.withIndex()) {
        println("$posicio: $color") // 0: vermell
                                    // 1: verd
    }
}
```

### Filtrar, transformar i ordenar

Les funcions d'aquesta taula tornen un resultat nou i no canvien la col·lecció original.

| Funció | Què fa |
| --- | --- |
| `filter` | Es queda amb els elements que compleixen la condició |
| `map` | Transforma cada element |
| `sorted`, `sortedBy` | Ordena, directament o per un criteri |
| `find`, `firstOrNull` | Torna el primer que compleix, o `null` |
| `any`, `all`, `count` | Pregunta si n'hi ha algun, si ho compleixen tots o quants |
| `sumOf` | Suma un valor de cada element |
| `groupBy` | Agrupa els elements en un mapa |
| `flatten` | Ajunta una llista de llistes |
| `joinToString` | Converteix els elements en un text |

```kotlin
fun main() {
    val numeros = listOf(5, -2, 8, 1)

    println(numeros.filter { it > 0 }) // [5, 8, 1]
    println(numeros.map { it * 10 })   // [50, -20, 80, 10]
    println(numeros.sorted())          // [-2, 1, 5, 8]
    println(numeros.find { it > 6 })   // 8
    println(numeros.any { it < 0 })    // true
    println(numeros.count { it > 0 })  // 3
    println(numeros)                   // [5, -2, 8, 1] (no ha canviat)
}
```

L'exemple següent agrupa, ajunta i converteix en text.

```kotlin
fun main() {
    val paraules = listOf("gat", "gos", "ocell")

    println(paraules.groupBy { it.first() })           // {g=[gat, gos], o=[ocell]}
    println(listOf(listOf(1, 2), listOf(3)).flatten()) // [1, 2, 3]
    println(paraules.joinToString(", "))               // gat, gos, ocell
}
```

Un cas molt habitual a Android és un cercador: filtrar una llista amb el que l'usuari ha escrit.

```kotlin
fun main() {
    val noms = listOf("Anna", "Lluís", "Marta", "Pau", "Paula")
    val cerca = "pau"

    // ignoreCase = true: no distingeix majúscules de minúscules
    val trobats = noms.filter { it.contains(cerca, ignoreCase = true) }

    println(
        if (trobats.isEmpty()) "Sense resultats"
        else "${trobats.size} resultats: ${trobats.joinToString(", ")}"
    ) // 2 resultats: Pau, Paula
}
```

Sense `ignoreCase = true`, `"pau"` no troba `"Pau"`. I si el text de cerca és buit, `contains("")` és cert per a tots: es mostra tota la llista.

### Seqüències

Amb una llista, cada pas crea una llista intermèdia. Una **seqüència** processa els elements d'un en un i només quan cal (**avaluació mandrosa**). Val la pena amb moltes dades i diversos passos.

```kotlin
fun main() {
    val primer = (1..1_000_000)
        .asSequence()
        .map { it * 2 }
        .filter { it % 3 == 0 }
        .first() // para quan troba el primer

    println(primer) // 6
}
```

Els passos d'una seqüència no s'executen fins que demanes el resultat, per exemple amb `first()` o `toList()`.

## Exemple de codi

### Què fa l'exemple

A partir d'un catàleg, mostra els productes disponibles ordenats per preu i calcula el valor de l'estoc.

```kotlin
data class Article(
    val nom: String,
    val categoria: String,
    val preu: Double,
    val unitats: Int
)

fun main() {
    val cataleg = listOf(
        Article("Llibreta", "papereria", 2.5, 10),
        Article("Bolígraf", "papereria", 1.0, 0),
        Article("Ratolí", "informàtica", 12.0, 4)
    )

    // Disponibles, del més barat al més car
    val disponibles = cataleg
        .filter { it.unitats > 0 }
        .sortedBy { it.preu }
        .map { it.nom }
    println(disponibles) // [Llibreta, Ratolí]

    // Valor total de l'estoc
    println(cataleg.sumOf { it.preu * it.unitats }) // 73.0

    // Categories que hi ha
    println(cataleg.groupBy { it.categoria }.keys) // [papereria, informàtica]
}
```

Una `data class` és una classe pensada per guardar dades. Ho tens a [Classes i objectes](#/kotlin/classes-objectes).

## Errors habituals

- Demanar una posició que no existeix: dona `IndexOutOfBoundsException`. L'últim índex és `size - 1`; si dubtes, usa `getOrNull`.
- Fer servir `first()` en una llista buida: dona error. Usa `firstOrNull()`.
- Creure que `filter` o `sorted` canvien la llista original: has de guardar el resultat. (`sort()`, en canvi, sí que ordena la llista modificable.)
- Fer `add` en una llista creada amb `listOf`: no compila.
- Oblidar que buscar una clau en un mapa pot donar `null`.
- Afegir o treure elements d'una llista mentre la recorres amb `for`: pot donar `ConcurrentModificationException`. Usa `removeAll { }`.
- Comparar dos arrays amb `==`: no mira el contingut. Usa `contentEquals`.

## Per repassar

1. Quina diferència hi ha entre `List` i `Set`?
2. `val llista = mutableListOf<Int>()`: hi pots afegir elements?
3. Quina diferència hi ha entre `filter` i `map`?
4. Què torna un mapa si la clau no existeix?
5. Quan val la pena fer servir una seqüència?

<details>
<summary>Respostes</summary>

1. La llista manté posicions i admet repetits; el conjunt no admet repetits.
2. Sí. El que no pots fer és assignar una altra llista a `llista`.
3. `filter` tria elements; `map` els transforma.
4. `null`.
5. Quan hi ha moltes dades i diversos passos encadenats.

</details>

## Fonts públiques

- [Col·leccions (documentació de Kotlin)](https://kotlinlang.org/docs/collections-overview.html)
- [Operacions amb col·leccions](https://kotlinlang.org/docs/collection-operations.html)
- [Seqüències](https://kotlinlang.org/docs/sequences.html)
