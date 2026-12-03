# Fonaments de Kotlin

Les peces bàsiques de qualsevol programa: guardar dades, decidir i repetir.

## Per a què serveix

Amb Kotlin escrius la lògica d'una app a Android Studio: què passa quan es prem un botó, com es calcula un resultat o què es mostra a la pantalla.

## Com funciona

### Variables: val i var

- `val` guarda un valor que **no es torna a assignar**.
- `var` guarda un valor que **pot canviar**.

Fes servir `val` sempre que puguis.

### Tipus habituals

| Tipus | Què guarda | Exemple |
| --- | --- | --- |
| `Int` | Nombre enter | `18` |
| `Double` | Nombre amb decimals | `7.5` |
| `Boolean` | Cert o fals | `true` |
| `String` | Text | `"Hola"` |

Normalment Kotlin dedueix el tipus a partir del valor. També el pots escriure: `val nota: Int = 7`.

## Exemple de codi

### Variables i text

Serveix per guardar dades i inserir-les dins d'un text amb `$`.

```kotlin
fun main() {
    val assignatura = "Android"   // no canvia
    var exercicisFets = 0         // canvia

    exercicisFets = exercicisFets + 1

    println("$assignatura: $exercicisFets exercici fet")
}
```

Resultat: `Android: 1 exercici fet`

### Decidir amb if i when

`if` tria entre dues opcions. `when` és més clar quan n'hi ha moltes.

```kotlin
fun main() {
    val nota = 7

    val resultat = if (nota >= 5) "Aprovat" else "Suspès"

    val qualificacio = when {
        nota >= 9 -> "Excel·lent"
        nota >= 7 -> "Notable"
        nota >= 5 -> "Suficient"
        else -> "Insuficient"
    }

    println("$resultat ($qualificacio)")
}
```

Resultat: `Aprovat (Notable)`

### Repetir amb for

Serveix per fer la mateixa acció amb cada element d'una llista o un nombre de vegades.

```kotlin
fun main() {
    val temes = listOf("Variables", "Funcions", "Classes")

    for (tema in temes) {
        println("Per repassar: $tema")
    }

    for (intent in 1..3) {
        println("Intent $intent")
    }
}
```

### Valors nuls

Una variable no pot ser `null` si no afegeixes `?` al tipus. Així evites moltes fallades.

```kotlin
fun main() {
    val comentari: String? = null

    println(comentari?.length)        // null: no falla
    println(comentari?.length ?: 0)   // 0: valor alternatiu
}
```

### Gestionar errors amb try i catch

Una **excepció** és un error que passa mentre el programa s'executa. Si no la captures, el programa s'atura. Dins de `try` hi va el codi que pot fallar, i `catch` diu què fer si falla. `finally` s'executa sempre.

```kotlin
fun divideix(a: Int, b: Int) {
    try {
        println(a / b)
    } catch (e: ArithmeticException) {
        println("No es pot dividir entre zero")
    } finally {
        println("Operació acabada")
    }
}

fun main() {
    divideix(10, 2) // 5 i Operació acabada
    divideix(10, 0) // missatge d'error i Operació acabada

    // try també torna un valor
    val edat = try { "abc".toInt() } catch (e: NumberFormatException) { -1 }
    println(edat) // -1
}
```

## Errors habituals

- Intentar canviar un `val`: l'editor marca un error.
- Fer servir `!!` per saltar-te un `null`: si el valor és nul, l'app es tanca.
- Convertir text a número amb `toInt()` sense comprovar-lo. Si l'usuari escriu lletres, falla; fes servir `toIntOrNull()`.
- Capturar qualsevol `Exception` i no fer res: amagues errors reals. Captura l'error concret.

## Per repassar

1. Quina diferència hi ha entre `val` i `var`?
2. Què mostra `println(comentari?.length ?: 0)` si `comentari` és `null`?
3. Quan és millor `when` que `if`?
4. Quan s'executa el bloc `finally`?

<details>
<summary>Respostes</summary>

1. `val` no es pot tornar a assignar; `var` sí.
2. Mostra `0`.
3. Quan hi ha més de dues opcions.
4. Sempre, tant si hi ha error com si no.

</details>

## Fonts públiques

- [Sintaxi bàsica de Kotlin](https://kotlinlang.org/docs/basic-syntax.html)
- [Presentació de Google: Kotlin Basics](https://goo.gle/3sSg7lK)
