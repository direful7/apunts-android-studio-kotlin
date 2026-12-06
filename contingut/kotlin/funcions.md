# Funcions

Blocs de codi amb nom que fan una feina concreta i que pots reutilitzar.

## Per a què serveix

Si una app calcula el preu amb IVA en tres pantalles, escrius el càlcul una sola vegada en una funció i la crides des de les tres. Si el càlcul canvia, només has de tocar un lloc. A Android també faràs servir **lambdes** sovint, per exemple per dir què passa quan es prem un botó.

## Com funciona

- Una **funció** es declara amb `fun`.
- Un **paràmetre** és una dada que la funció espera rebre. Un **argument** és el valor concret que li passes.
- El **tipus de retorn** s'escriu després dels parèntesis. `return` torna el resultat.
- Si la funció no torna res útil, el seu tipus és `Unit` i no cal escriure'l.
- `main()` és el punt d'entrada d'un programa Kotlin. En una app Android no l'escrius: el sistema obre una Activity (una pantalla).

Si encara no domines `val`, `var` i els tipus, comença per [Fonaments](#/kotlin/fonaments).

### Declarar i cridar una funció

Serveix per calcular un valor a partir d'unes dades.

```kotlin
fun preuAmbIva(preu: Double, iva: Double): Double {
    return preu * (1 + iva / 100)
}

fun main() {
    println(preuAmbIva(100.0, 21.0)) // 121.0
}
```

### Funcions d'una sola expressió

Serveix per escriure funcions curtes: sense claus i amb `=`. En Kotlin, `if` i `when` també tornen un valor, i per això poden anar després del `=`.

```kotlin
fun doble(x: Int) = x * 2

fun disponibilitat(estoc: Int) = if (estoc > 0) "Disponible" else "Esgotat"

fun main() {
    println(doble(4))            // 8
    println(disponibilitat(0))   // Esgotat
}
```

### Valors per defecte i arguments amb nom

Serveix per no haver d'escriure diverses versions d'una mateixa funció.

- Un **valor per defecte** s'usa quan no passes aquell argument.
- Un **argument amb nom** diu a quin paràmetre va cada valor.

```kotlin
fun saluda(nom: String, salutacio: String = "Hola", emocio: Boolean = false) {
    val signe = if (emocio) "!" else "."
    println("$salutacio, $nom$signe")
}

fun main() {
    saluda("classe")                  // Hola, classe.
    saluda("classe", "Bon dia")       // Bon dia, classe.
    saluda("classe", emocio = true)   // Hola, classe!
}
```

### Lambdes

Una **lambda** és una funció sense nom que pots desar en una variable o passar a una altra funció.

- `(Int) -> Int` és un **tipus de funció**: rep un `Int` i torna un `Int`.
- Si només hi ha un paràmetre, el pots anomenar `it` sense declarar-lo.
- L'última línia de la lambda és el seu resultat.

```kotlin
fun main() {
    val triple: (Int) -> Int = { n -> n * 3 }
    println(triple(5)) // 15

    val esParell: (Int) -> Boolean = { it % 2 == 0 }
    println(esParell(8)) // true
}
```

### Funcions d'ordre superior

Una **funció d'ordre superior** rep una funció com a paràmetre o en torna una. Serveix per canviar una part del comportament sense repetir la resta.

```kotlin
fun calcula(a: Int, b: Int, operacio: (Int, Int) -> Int): Int {
    return operacio(a, b)
}

fun resta(a: Int, b: Int) = a - b

fun main() {
    println(calcula(6, 2, { x, y -> x + y })) // 8
    println(calcula(6, 2) { x, y -> x * y })  // 12
    println(calcula(6, 2, ::resta))           // 4
}
```

- Si l'últim paràmetre és una funció, la lambda pot anar fora dels parèntesis.
- `::resta` és una **referència a una funció**: la passes sense executar-la.

### Funcions d'extensió

Una **funció d'extensió** afegeix una funció a un tipus que ja existeix, sense modificar-lo. Serveix per escriure ajudes pròpies que es llegeixen com si fossin del tipus.

```kotlin
fun String.esCodiDeCinc(): Boolean = length == 5 && all { it.isDigit() }

fun main() {
    println("12345".esCodiDeCinc()) // true
    println("12A45".esCodiDeCinc()) // false
}
```

Dins de la funció, `this` és l'objecte sobre el qual la crides (sovint es pot ometre). Una extensió no pot accedir als membres privats d'aquell tipus.

### Funcions d'àmbit: apply i let

Kotlin porta unes funcions que executen un bloc de codi sobre un objecte. Les dues que més veuràs a Android:

| Funció | Dins del bloc | Torna | Per a què |
| --- | --- | --- | --- |
| `apply { }` | `this` és l'objecte | L'objecte | Configurar-lo en crear-lo |
| `let { }` | `it` és l'objecte | L'última línia del bloc | Sobretot amb `?.let`: fer alguna cosa només si no és `null` |

```kotlin
class Comanda {
    var plat = ""
    var unitats = 0
}

fun main() {
    // apply: crea i configura de cop
    val comanda = Comanda().apply {
        plat = "Amanida"
        unitats = 2
    }
    println("${comanda.unitats} x ${comanda.plat}") // 2 x Amanida

    // let: només s'executa si no és null
    val nota: String? = "Sense gluten"
    nota?.let { println("Nota: $it") }             // Nota: Sense gluten
}
```

A Android, `apply` és molt comú per omplir un `Intent` o un `Bundle`: `Intent(this, DetallActivity::class.java).apply { putExtra("nom", nom) }`.

## Exemple de codi

### Què fa l'exemple

Calcula el total d'una compra i permet aplicar descomptes diferents sense canviar la funció.

```kotlin
// Suma els preus i aplica la regla de descompte que rebi
fun totalCompra(
    preus: List<Double>,
    descompte: (Double) -> Double = { it } // per defecte no descompta res
): Double {
    val suma = preus.sum()
    return descompte(suma)
}

// Extensió: mostra un número amb dos decimals i el símbol de l'euro
fun Double.enEuros() = "%.2f €".format(this)

fun main() {
    val preus = listOf(20.0, 15.5, 4.5)

    // La coma o el punt decimal depèn de l'idioma del dispositiu
    println(totalCompra(preus).enEuros())               // 40.00 €
    println(totalCompra(preus) { it * 0.9 }.enEuros())  // 36.00 €
}
```

`listOf` crea una llista. Ho tens explicat a [Col·leccions](#/kotlin/colleccions).

## Errors habituals

- Escriure claus en una funció que torna un valor i oblidar `return`: no compila.
- Intentar canviar el valor d'un paràmetre: els paràmetres són de només lectura, com `val`.
- Passar un argument sense nom quan hi ha diversos valors per defecte: pot anar a parar a un paràmetre que no volies. Posa-hi el nom.
- Executar la funció quan la volies passar: escriu `::resta`, no `resta(6, 2)`.
- Copiar codi antic amb `toUpperCase()` o `toLowerCase()`: des de Kotlin 2.1 no compila. Fes servir `uppercase()` i `lowercase()`.

## Per repassar

1. Quina diferència hi ha entre paràmetre i argument?
2. Quan pots escriure una lambda fora dels parèntesis?
3. Què representa `it`?
4. Què vol dir el tipus `(String) -> Int`?
5. Per a què serveix una funció d'extensió?

<details>
<summary>Respostes</summary>

1. El paràmetre és el nom que es declara a la funció; l'argument és el valor que li passes.
2. Quan és l'últim paràmetre de la funció.
3. L'únic paràmetre d'una lambda, quan no li has posat nom.
4. Una funció que rep un `String` i torna un `Int`.
5. Per afegir una funció a un tipus que ja existeix sense modificar-lo.

</details>

## Fonts públiques

- [Funcions (documentació de Kotlin)](https://kotlinlang.org/docs/functions.html)
- [Lambdes i funcions d'ordre superior](https://kotlinlang.org/docs/lambdas.html)
- [Extensions](https://kotlinlang.org/docs/extensions.html)
- [Canvis d'obsolescència de Kotlin 2.1](https://kotlinlang.org/docs/compatibility-guide-21.html)
- [Presentació de Google: Functions](https://goo.gle/2Y5Pv2D)
