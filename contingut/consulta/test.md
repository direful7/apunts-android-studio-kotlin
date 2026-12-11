# Preguntes tipus test

Preguntes d'opció múltiple per practicar la part teòrica, amb la resposta i una explicació curta.

## Com fer servir aquesta pàgina

- Llegeix la pregunta i toca una opció: la web et diu si és correcta, marca la bona en verd i obre l'explicació.
- Si vols veure la solució sense respondre, obre **Resposta**.
- A baix de tot hi ha la secció **Extra**, plegada: toca la fletxa del costat del nom per obrir-la. Té les 25 preguntes extra del full de pràctica i, a part, 6 preguntes generades per Claude. Totes compten al recompte.
- A baix de tot tens el recompte d'encerts i el botó **Torna a començar**.
- Només hi ha **una** resposta correcta a cada pregunta.
- Cada bloc acaba amb l'enllaç al tema dels apunts on s'explica.
- Cada resposta porta una línia **Font** amb l'apartat dels apunts d'on surt la pregunta i la pàgina de la documentació oficial (Kotlin o Android Developers) on es pot ampliar.
- Sota la **Font** hi ha **Fonts públiques**: enllaços a pàgines públiques (documentació de Kotlin, guies i referència d'Android Developers, codelabs) que expliquen el que diu la resposta. Les pots obrir per comprovar-la o ampliar-la.
- Per practicar escrivint codi, ves a [Completa el codi](#/consulta/completa-codi).
- Cada pregunta porta una marca de freqüència i el seu origen:

| Marca | Què vol dir |
| --- | --- |
| ★★★ | **Molt probable.** Ha sortit al Kahoot de pràctica i, a més, es treballa a les activitats o a la prova pràctica |
| ★★ | **Probable.** Ha sortit al Kahoot, a les activitats o al full de pràctica, o és la mateixa idea preguntada d'una altra manera |
| ★ | **Possible.** És del temari, però no ha sortit a cap material de pràctica |

| Origen | Què vol dir |
| --- | --- |
| Kahoot | La mateixa idea que una pregunta del Kahoot, redactada de nou |
| Kahoot, variant | Una pregunta del Kahoot canviada: un altre exemple o una altra manera de preguntar-ho |
| Nova | No surt al Kahoot. Ve de les activitats, de la prova pràctica o dels apunts |
| Full de pràctica | Una pregunta del full de preguntes i respostes de pràctica (secció **Extra**) |
| Generada per Claude | No surt al full ni al Kahoot: l'ha escrita Claude a partir dels apunts. Van a part, al final de la secció **Extra** |

## Com s'ha calculat la freqüència

La predicció surt de comparar quatre fonts:

1. **El Kahoot de pràctica** (36 preguntes). Repartiment per temes: Kotlin 9, layouts 10, recursos i estils 5, RecyclerView i targetes 7, menús 2 i fitxers del projecte 3. Els temes amb més preguntes són els que més pes tindran.
2. **Les idees que el Kahoot pregunta dues vegades** amb paraules diferents: els tres mètodes de l'adaptador, `visibility`, l'espai entre elements (marge i pes), i `wrap_content` i `match_parent`. Si un professor les repeteix, és que les considera bàsiques.
3. **Els temes que surten a les activitats**: recursos, temes, layouts (marge, *padding*, *gravity*, pes, restriccions, *bias*, cadenes), Activities i Fragments, menús, RecyclerView amb Adapter i Holder, `object`, `data class`, funcions d'extensió, ViewModel i LiveData.
4. **La prova pràctica d'entrenament**: *enum* i *sealed class*, `object` com a repositori, filtres de llistes, colors des del codi, transparència en files reciclades, Toolbar amb menú, Fragments amb pila d'enrere i clic amb una interfície.

ViewModel i LiveData no surten al Kahoot, segurament perquè són d'una activitat posterior. Com que és el darrer tema treballat, és fàcil que entri al pròxim examen: per això aquestes preguntes porten ★★ o ★★★.

## Les 25 que més poden sortir

Si tens poc temps, repassa primer aquestes: 1, 2, 3, 7, 10, 12, 17, 21, 22, 23, 24, 26, 27, 28, 29, 31, 40, 43, 58, 65, 66, 67, 68, 71, 82.

## Kotlin

**1. Quina diferència hi ha entre `val` i `var`?** ★★★ · Kahoot

- A) `val` declara variables que es poden canviar i `var`, constants.
- B) `val` només serveix per a números i `var`, per a qualsevol tipus.
- C) `val` declara una referència que no es pot reassignar i `var`, una que sí.
- D) No hi ha cap diferència: són sinònims.

<details>
<summary>Resposta</summary>

**C.** Un `val` s'assigna una sola vegada (només lectura). Un `var` es pot reassignar. Compte: si un `val` apunta a una `mutableListOf`, la llista sí que pot canviar per dins; el que no pots fer és apuntar-lo a una altra llista.

Font: [Fonaments › Variables: val i var](#/kotlin/fonaments?h=variables-val-i-var) · [Kotlin: Basic syntax](https://kotlinlang.org/docs/basic-syntax.html#variables)

Fonts públiques:

- [Kotlin Tour: Variables](https://kotlinlang.org/docs/kotlin-tour-hello-world.html#variables)
- [Codelab Android: Variables en Kotlin](https://developer.android.com/codelabs/basic-android-kotlin-compose-variables)

</details>

**2. Quina és la capçalera correcta d'una funció que rep dos enters i retorna un enter?** ★★★ · Kahoot

- A) `fun multiplicar(a: Int, b: Int): Int`
- B) `function multiplicar(a: Int, b: Int)`
- C) `fun multiplicar(Int a, Int b): Int`
- D) `def multiplicar(a: Int, b: Int): Int`

<details>
<summary>Resposta</summary>

**A.** En Kotlin es fa servir `fun`, primer el nom del paràmetre i després el tipus (`a: Int`), i el tipus de retorn va al final, després de `:`. La C és l'ordre de Java i la D és Python.

Font: [Funcions › Declarar i cridar una funció](#/kotlin/funcions?h=declarar-i-cridar-una-funcio) · [Kotlin: Functions](https://kotlinlang.org/docs/functions.html)

Fonts públiques:

- [Kotlin: Funcions (Basic syntax)](https://kotlinlang.org/docs/basic-syntax.html#functions)
- [Kotlin Tour: Functions](https://kotlinlang.org/docs/kotlin-tour-functions.html)

</details>

**3. Quin operador accedeix a una propietat només si l'objecte no és `null`?** ★★★ · Kahoot

- A) `!!`
- B) `?:`
- C) `!!?`
- D) `?.`

<details>
<summary>Resposta</summary>

**D.** `?.` és la **crida segura**: si l'objecte és `null`, tota l'expressió dona `null` i no es tanca l'app. `?:` (operador Elvis) dona un valor alternatiu, i `!!` força l'accés encara que sigui `null`. `!!?` no existeix.

Font: [Fonaments › Valors nuls](#/kotlin/fonaments?h=valors-nuls) · [Kotlin: Null safety](https://kotlinlang.org/docs/null-safety.html)

Fonts públiques:

- [Kotlin: Operador de crida segura ?.](https://kotlinlang.org/docs/null-safety.html#safe-call-operator)
- [Kotlin Tour: Null safety](https://kotlinlang.org/docs/kotlin-tour-null-safety.html)

</details>

**4. Si `nom` és `null`, quin valor té `val lletres = nom?.length ?: 0`?** ★★ · Kahoot, variant

- A) `null`
- B) `0`
- C) Es llança una `NullPointerException`.
- D) No compila.

<details>
<summary>Resposta</summary>

**B.** `nom?.length` dona `null` i l'operador Elvis `?:` hi posa el valor de la dreta, `0`.

Font: [Fonaments › Valors nuls](#/kotlin/fonaments?h=valors-nuls) · [Kotlin: Null safety](https://kotlinlang.org/docs/null-safety.html)

Fonts públiques:

- [Kotlin: Operador Elvis ?:](https://kotlinlang.org/docs/null-safety.html#elvis-operator)
- [Codelab Android: Nul·labilitat en Kotlin](https://developer.android.com/codelabs/basic-android-kotlin-compose-nullability)

</details>

**5. Què passa si escrius `nom!!.length` i `nom` és `null`?** ★★ · Nova

- A) Retorna `0`.
- B) L'app es tanca amb una `NullPointerException`.
- C) Retorna `null`.
- D) El compilador no ho deixa escriure.

<details>
<summary>Resposta</summary>

**B.** `!!` vol dir «estic segur que no és null». Si t'equivoques, l'app es tanca. Per això és millor `?.` amb `?:`.

Font: [Fonaments › Valors nuls](#/kotlin/fonaments?h=valors-nuls) · [Kotlin: Null safety](https://kotlinlang.org/docs/null-safety.html)

Fonts públiques:

- [Kotlin: Operador d'asserció no nul !!](https://kotlinlang.org/docs/null-safety.html#not-null-assertion-operator)
- [Codelab Android: Nul·labilitat en Kotlin](https://developer.android.com/codelabs/basic-android-kotlin-compose-nullability)

</details>

**6. Què mostra aquest codi?** ★★★ · Kahoot, variant

```kotlin
val ciutat = "Girona"
println("$ciutat té ${ciutat.length} lletres")
```

- A) `Girona té 6 lletres`
- B) `$ciutat té ${ciutat.length} lletres`
- C) `Girona té ciutat.length lletres`
- D) Error de compilació.

<details>
<summary>Resposta</summary>

**A.** Són **plantilles de text**: `$nom` posa el valor d'una variable i `${...}` el resultat d'una expressió.

Font: [Fonaments › Variables i text](#/kotlin/fonaments?h=variables-i-text) · [Kotlin: String templates](https://kotlinlang.org/docs/strings.html#string-templates)

Fonts públiques:

- [Kotlin: Plantilles de text (Basic syntax)](https://kotlinlang.org/docs/basic-syntax.html#string-templates)
- [Kotlin Tour: String templates](https://kotlinlang.org/docs/kotlin-tour-hello-world.html#string-templates)

</details>

**7. Per a què serveix principalment una `data class`?** ★★★ · Kahoot

- A) Per representar dades i rebre fetes funcions com `toString`, `equals` i `copy`.
- B) Per gestionar connexions amb bases de dades.
- C) Per crear classes que només tenen funcions estàtiques.
- D) Per impedir que se'n puguin crear objectes.

<details>
<summary>Resposta</summary>

**A.** El compilador genera `toString()`, `equals()`, `hashCode()`, `copy()` i les funcions `componentN()` a partir de les propietats del constructor. És el que es fa servir per al model d'una llista (`Llibre`, `Tasca`...).

Font: [Classes i objectes › Data class](#/kotlin/classes-objectes?h=data-class) · [Kotlin: Data classes](https://kotlinlang.org/docs/data-classes.html)

Fonts públiques:

- [Codelab Android: Genèrics, objectes i extensions (data classes)](https://developer.android.com/codelabs/basic-android-kotlin-compose-generics)
- [Kotlin Tour: Data classes](https://kotlinlang.org/docs/kotlin-tour-classes.html#data-classes)

</details>

**8. Tens `val b = Bici(1, "Urbana", Estat.Lliure)`, una `data class`. Com crees una còpia que només canviï l'estat?** ★★ · Nova

- A) `val c = b.clone(estat = Estat.Llogada)`
- B) `val c = Bici(b).estat = Estat.Llogada`
- C) `val c = b.copy(estat = Estat.Llogada)`
- D) `val c = b; c.estat = Estat.Llogada`

<details>
<summary>Resposta</summary>

**C.** `copy()` crea un objecte nou amb els mateixos valors, menys els que li passes amb nom. La D no compila si `estat` és `val`, i a més no faria cap còpia.

Font: [Classes i objectes › Data class](#/kotlin/classes-objectes?h=data-class) · [Kotlin: Data classes](https://kotlinlang.org/docs/data-classes.html)

Fonts públiques:

- [Kotlin: Còpia d'una data class](https://kotlinlang.org/docs/data-classes.html#copying)
- [Kotlin Tour: Copiar una instància](https://kotlinlang.org/docs/kotlin-tour-classes.html#copy-instance)

</details>

**9. Quina diferència hi ha entre `==` i `===`?** ★★ · Kahoot

- A) `==` compara el contingut (igualtat estructural) i `===` mira si són el mateix objecte (igualtat referencial).
- B) `==` compara referències i `===`, contingut.
- C) Tots dos comparen només números.
- D) `==` assigna valors i `===` compara objectes.

<details>
<summary>Resposta</summary>

**A.** `==` crida `equals()`. `===` només és cert si les dues variables apunten al mateix objecte. Dues `data class` amb les mateixes dades són `==` però no `===`.

Font: [Classes i objectes › Data class](#/kotlin/classes-objectes?h=data-class) · [Kotlin: Equality](https://kotlinlang.org/docs/equality.html)

Fonts públiques:

- [Kotlin: Igualtat estructural ==](https://kotlinlang.org/docs/equality.html#structural-equality)
- [Kotlin: Igualtat referencial ===](https://kotlinlang.org/docs/equality.html#referential-equality)

</details>

**10. Quina diferència hi ha entre `listOf()` i `mutableListOf()`?** ★★★ · Kahoot

- A) `listOf()` crea una llista ordenada i `mutableListOf()`, una de desordenada.
- B) `listOf()` crea una llista de només lectura i `mutableListOf()`, una que permet afegir, treure i canviar elements.
- C) `mutableListOf()` només deixa consultar els elements.
- D) No hi ha diferència.

<details>
<summary>Resposta</summary>

**B.** Les dues mantenen l'ordre d'inserció. Només la mutable té `add`, `remove` i `set`.

Font: [Col·leccions › Llistes](#/kotlin/colleccions?h=llistes) · [Kotlin: Collections overview](https://kotlinlang.org/docs/collections-overview.html)

Fonts públiques:

- [Kotlin: Col·leccions de només lectura i mutables](https://kotlinlang.org/docs/collections-overview.html#read-only-and-mutable-collections)
- [Kotlin Tour: Collections](https://kotlinlang.org/docs/kotlin-tour-collections.html)

</details>

**11. Per a què serveix el bloc `init` d'una classe?** ★★ · Kahoot

- A) Per destruir l'objecte quan ja no es fa servir.
- B) Per executar instruccions d'inicialització quan es crea un objecte.
- C) Per declarar variables estàtiques.
- D) Per definir les funcions que es poden sobreescriure.

<details>
<summary>Resposta</summary>

**B.** El codi d'`init` s'executa just després del constructor principal, cada vegada que es crea una instància. Kotlin no té destructors.

Font: [Classes i objectes › El bloc init i els constructors secundaris](#/kotlin/classes-objectes?h=el-bloc-init-i-els-constructors-secundaris) · [Kotlin: Classes](https://kotlinlang.org/docs/classes.html)

Fonts públiques:

- [Kotlin: Blocs d'inicialització init](https://kotlinlang.org/docs/classes.html#initializer-blocks)
- [Codelab Android: Classes i objectes en Kotlin](https://developer.android.com/codelabs/basic-android-kotlin-compose-classes-and-objects)

</details>

**12. Quin símbol indica que una classe hereta d'una altra?** ★★★ · Kahoot

- A) `extends`
- B) `implements`
- C) `inherits`
- D) `:`

<details>
<summary>Resposta</summary>

**D.** `class Gos : Animal()`. Els dos punts serveixen tant per heretar d'una classe com per implementar una interfície. `extends` i `implements` són de Java.

Font: [Classes i objectes › Herència](#/kotlin/classes-objectes?h=herencia) · [Kotlin: Inheritance](https://kotlinlang.org/docs/inheritance.html)

Fonts públiques:

- [Kotlin Tour: Classes obertes i herència](https://kotlinlang.org/docs/kotlin-tour-intermediate-open-special-classes.html#open-classes)
- [Codelab Android: Classes i objectes en Kotlin](https://developer.android.com/codelabs/basic-android-kotlin-compose-classes-and-objects)

</details>

**13. Escrius `class Gos : Animal()` i no compila: *This type is final*. Què hi falta?** ★★ · Kahoot, variant

- A) Posar `override` davant de `class Gos`.
- B) Canviar `:` per `extends`.
- C) Declarar `Animal` com a `data class`.
- D) Posar `open` davant de `class Animal`.

<details>
<summary>Resposta</summary>

**D.** En Kotlin les classes són tancades (*final*) per defecte. Només es pot heretar d'una classe `open` o `abstract`. El mateix passa amb les funcions: cal `open fun` per poder fer `override`.

Font: [Classes i objectes › Herència](#/kotlin/classes-objectes?h=herencia) · [Kotlin: Inheritance](https://kotlinlang.org/docs/inheritance.html)

Fonts públiques:

- [Kotlin: La paraula clau open](https://kotlinlang.org/docs/inheritance.html#open-keyword)
- [Kotlin: Sobreescriure mètodes](https://kotlinlang.org/docs/inheritance.html#overriding-methods)

</details>

**14. Quina diferència principal hi ha entre una `enum class` i una `sealed class`?** ★★ · Nova

- A) Cap: `sealed` és el nom nou d'`enum`.
- B) Una `enum` és una llista tancada de valors; una `sealed` és una jerarquia tancada de subclasses, que poden ser `object` o classes amb dades diferents.
- C) Una `enum` no es pot fer servir dins d'un `when`.
- D) Una `sealed class` no pot tenir propietats.

<details>
<summary>Resposta</summary>

**B.** Les dues serveixen per a un conjunt tancat de casos, i el `when` pot comprovar que els has tractat tots sense `else`. La `sealed` és més flexible: cada cas pot ser una classe diferent amb les seves pròpies dades.

Font: [Classes i objectes › Enum class](#/kotlin/classes-objectes?h=enum-class), [Classes i objectes › Sealed class i sealed interface](#/kotlin/classes-objectes?h=sealed-class-i-sealed-interface) · [Kotlin: Sealed classes](https://kotlinlang.org/docs/sealed-classes.html)

Fonts públiques:

- [Kotlin: Enum classes amb when](https://kotlinlang.org/docs/enum-classes.html#use-enum-constants-in-when-expressions)
- [Kotlin: Sealed classes amb when](https://kotlinlang.org/docs/sealed-classes.html#use-sealed-classes-with-when-expression)

</details>

**15. Què crea la paraula clau `object` en aquest codi?** ★★ · Nova

```kotlin
object BicisRepository {
    val bicis = listOf(/* ... */)
}
```

- A) Un *singleton*: una única instància, accessible amb el nom `BicisRepository`.
- B) Una classe de la qual pots crear tantes instàncies com vulguis.
- C) Una interfície.
- D) Una `data class` sense constructor.

<details>
<summary>Resposta</summary>

**A.** `object` declara la classe i la seva única instància alhora. Per això es fa servir per a repositoris amb dades de prova: `BicisRepository.bicis`.

Font: [Classes i objectes › Object i companion object](#/kotlin/classes-objectes?h=object-i-companion-object) · [Kotlin: Object declarations](https://kotlinlang.org/docs/object-declarations.html)

Fonts públiques:

- [Kotlin: Declaracions d'objecte](https://kotlinlang.org/docs/object-declarations.html#object-declarations-overview)
- [Kotlin Tour: Objects](https://kotlinlang.org/docs/kotlin-tour-intermediate-objects.html)

</details>

**16. Per a què serveix el `companion object` amb una funció `newInstance()` dins d'un Fragment?** ★★ · Nova

- A) Per crear el layout del Fragment.
- B) Per poder cridar `DetallFragment.newInstance(id)` sense tenir cap objecte creat, i preparar-hi els arguments.
- C) Per evitar que el Fragment tingui cicle de vida.
- D) Per heretar de dos Fragments alhora.

<details>
<summary>Resposta</summary>

**B.** El que hi ha dins de `companion object` es crida amb el nom de la classe, com els mètodes estàtics de Java. `newInstance` crea el Fragment i li posa un `Bundle` a `arguments`.

Font: [Classes i objectes › Object i companion object](#/kotlin/classes-objectes?h=object-i-companion-object), [Fragments › El Fragment: SalutacioFragment.kt](#/android/fragments?h=el-fragment-salutaciofragment-kt) · [Kotlin: Object declarations](https://kotlinlang.org/docs/object-declarations.html)

Fonts públiques:

- [Kotlin: Companion objects](https://kotlinlang.org/docs/object-declarations.html#companion-objects)
- [Android Developers: Fragment.setArguments (referència)](https://developer.android.com/reference/androidx/fragment/app/Fragment#setArguments(android.os.Bundle))

</details>

**17. Quina expressió retorna les bicis amb un model que conté `text`, sense distingir majúscules de minúscules?** ★★★ · Nova

- A) `bicis.filter { it.model.contains(text) }`
- B) `bicis.filter { it.model.contains(text, ignoreCase = true) }`
- C) `bicis.map { it.model.contains(text, ignoreCase = true) }`
- D) `bicis.find { it.model == text }`

<details>
<summary>Resposta</summary>

**B.** `filter` es queda els elements que compleixen la condició i `ignoreCase = true` ignora majúscules. La C retorna una llista de `Boolean`, i la D només el primer element exactament igual.

Font: [Col·leccions › Filtrar, transformar i ordenar](#/kotlin/colleccions?h=filtrar-transformar-i-ordenar) · [Kotlin: Filtering collections](https://kotlinlang.org/docs/collection-filtering.html)

Fonts públiques:

- [Kotlin: Filtrar per predicat](https://kotlinlang.org/docs/collection-filtering.html#filter-by-predicate)
- [Kotlin API: String.contains(ignoreCase)](https://kotlinlang.org/api/core/kotlin-stdlib/kotlin.text/contains.html)

</details>

**18. Què és `fun String.esCorreuValid(): Boolean`?** ★★ · Nova

- A) Una funció d'extensió: afegeix una funció a `String` sense modificar la classe.
- B) Un constructor secundari de `String`.
- C) Una classe nova que hereta de `String`.
- D) Una lambda.

<details>
<summary>Resposta</summary>

**A.** Després la pots cridar com si fos de la classe: `campCorreu.text.toString().esCorreuValid()`. Dins de la funció, `this` és el text.

Font: [Funcions › Funcions d'extensió](#/kotlin/funcions?h=funcions-d-extensio) · [Kotlin: Extensions](https://kotlinlang.org/docs/extensions.html)

Fonts públiques:

- [Kotlin: Funcions d'extensió](https://kotlinlang.org/docs/extensions.html#extension-functions)
- [Kotlin Tour: Extension functions](https://kotlinlang.org/docs/kotlin-tour-intermediate-extension-functions.html)

</details>

**19. Què passa si llegeixes una propietat `lateinit var` abans de donar-li valor?** ★★ · Nova

- A) Val `null`.
- B) L'app es tanca amb `UninitializedPropertyAccessException`.
- C) Val el valor per defecte del tipus.
- D) No compila.

<details>
<summary>Resposta</summary>

**B.** El compilador confia que la inicialitzaràs abans de fer-la servir. És un error típic en un Fragment quan es crida una funció que fa servir l'`adapter` abans d'haver-lo creat: el **Logcat** diu quina propietat era.

Font: [Layouts amb XML › L'alternativa: view binding](#/android/layouts-xml?h=l-alternativa-view-binding) · [Kotlin: Properties](https://kotlinlang.org/docs/properties.html)

Fonts públiques:

- [Kotlin: Propietats lateinit](https://kotlinlang.org/docs/properties.html#late-initialized-properties-and-variables)
- [Kotlin API: UninitializedPropertyAccessException](https://kotlinlang.org/api/core/kotlin-stdlib/kotlin/-uninitialized-property-access-exception/)

</details>

**20. Quins valors pren `i` a `for (i in 0 until 4)`?** ★ · Nova

- A) 0, 1, 2, 3
- B) 0, 1, 2, 3, 4
- C) 1, 2, 3, 4
- D) 1, 2, 3

<details>
<summary>Resposta</summary>

**A.** `until` exclou el final. `0..4` sí que l'inclou. Per recórrer una llista és més clar `for (x in llista)`.

Font: [Fonaments › Repetir amb for](#/kotlin/fonaments?h=repetir-amb-for) · [Kotlin: Ranges](https://kotlinlang.org/docs/ranges.html)

Fonts públiques:

- [Kotlin: Rangs i until](https://kotlinlang.org/docs/ranges.html#range)
- [Kotlin: Bucles for](https://kotlinlang.org/docs/control-flow.html#for-loops)

</details>

Temes relacionats: [Fonaments](#/kotlin/fonaments), [Funcions](#/kotlin/funcions), [Classes i objectes](#/kotlin/classes-objectes), [Col·leccions](#/kotlin/colleccions)

## Layouts

**21. Per a què serveix principalment un `ConstraintLayout`?** ★★★ · Kahoot

- A) Per posar els elements sempre en una columna vertical.
- B) Per col·locar cada element amb restriccions respecte d'altres elements o del contenidor.
- C) Per mostrar només elements que ocupen tota l'amplada.
- D) Per gestionar connexions amb bases de dades.

<details>
<summary>Resposta</summary>

**B.** Cada vista s'enganxa amb restriccions (`constraintTop_toBottomOf`, `constraintStart_toStartOf`...). Permet pantalles complexes sense niar layouts.

Font: [Layouts amb XML › ConstraintLayout](#/android/layouts-xml?h=constraintlayout) · [Android Developers: ConstraintLayout](https://developer.android.com/develop/ui/views/layout/constraint-layout)

Fonts públiques:

- [Android Developers: Visió general de les restriccions](https://developer.android.com/develop/ui/views/layout/constraint-layout#constraints-overview)
- [Android Developers: ConstraintLayout (referència)](https://developer.android.com/reference/androidx/constraintlayout/widget/ConstraintLayout)

</details>

**22. Quin valor de `layout_height` fa que una vista ocupi tota l'alçada lliure del seu contenidor?** ★★★ · Kahoot

- A) `wrap_content`
- B) `0dp`
- C) `match_parent`
- D) `fill_content`

<details>
<summary>Resposta</summary>

**C.** `match_parent` agafa la mida del pare. `0dp` només té aquest efecte dins d'un `ConstraintLayout` amb restriccions als dos costats, o amb `layout_weight` en un `LinearLayout`. `fill_content` no existeix.

Font: [Layouts amb XML › Atributs comuns](#/android/layouts-xml?h=atributs-comuns) · [Android Developers: Layouts](https://developer.android.com/develop/ui/views/layout/declaring-layout)

Fonts públiques:

- [Android Developers: Mida, padding i marges](https://developer.android.com/develop/ui/views/layout/declaring-layout#SizePaddingMargins)
- [Android Developers: ViewGroup.LayoutParams.MATCH_PARENT](https://developer.android.com/reference/android/view/ViewGroup.LayoutParams#MATCH_PARENT)

</details>

**23. Quina diferència hi ha entre `android:gravity` i `android:layout_gravity`?** ★★★ · Kahoot, variant

- A) Cap: fan el mateix.
- B) `gravity` col·loca el **contingut** dins de la vista; `layout_gravity` col·loca la **vista** dins del seu pare.
- C) `gravity` defineix els marges i `layout_gravity`, l'orientació.
- D) `layout_gravity` només funciona dins d'un `ConstraintLayout`.

<details>
<summary>Resposta</summary>

**B.** Per exemple, `gravity="center"` en un `TextView` centra el text dins del requadre; `layout_gravity="center"` centra el `TextView` dins del `LinearLayout`. `layout_gravity` funciona en `LinearLayout` i `FrameLayout`, no en `ConstraintLayout`.

Font: [Layouts amb XML › Atributs comuns](#/android/layouts-xml?h=atributs-comuns) · [Android Developers: LinearLayout](https://developer.android.com/develop/ui/views/layout/linear)

Fonts públiques:

- [Android Developers: LinearLayout gravity (referència)](https://developer.android.com/reference/android/widget/LinearLayout#attr_android:gravity)
- [Android Developers: LinearLayout.LayoutParams layout_gravity](https://developer.android.com/reference/android/widget/LinearLayout.LayoutParams#attr_android:layout_gravity)

</details>

**24. Quin atribut deixa espai entre dos elements seguits d'un `LinearLayout`?** ★★★ · Kahoot

- A) `padding`
- B) `margin` (`layout_margin...`)
- C) `gravity`
- D) `orientation`

<details>
<summary>Resposta</summary>

**B.** El marge és espai **fora** de la vista, entre ella i les veïnes. El *padding* és espai **dins** la vista, entre la vora i el contingut.

Font: [Layouts amb XML › Atributs comuns](#/android/layouts-xml?h=atributs-comuns) · [Android Developers: Layouts](https://developer.android.com/develop/ui/views/layout/declaring-layout)

Fonts públiques:

- [Android Developers: Mida, padding i marges](https://developer.android.com/develop/ui/views/layout/declaring-layout#SizePaddingMargins)
- [Android Developers: ViewGroup.MarginLayoutParams](https://developer.android.com/reference/android/view/ViewGroup.MarginLayoutParams)

</details>

**25. Un botó té fons de color. Vols que el text quedi més lluny de la vora sense moure el botó. Què canvies?** ★★★ · Kahoot, variant

- A) `layout_margin`
- B) `layout_weight`
- C) `layout_gravity`
- D) `padding`

<details>
<summary>Resposta</summary>

**D.** El *padding* fa créixer la zona pintada per dins. El marge hauria separat el botó dels altres elements, i el fons no hauria canviat.

Font: [Layouts amb XML › Atributs comuns](#/android/layouts-xml?h=atributs-comuns) · [Android Developers: Layouts](https://developer.android.com/develop/ui/views/layout/declaring-layout)

Fonts públiques:

- [Android Developers: Mida, padding i marges](https://developer.android.com/develop/ui/views/layout/declaring-layout#SizePaddingMargins)
- [Android Developers: View padding (referència)](https://developer.android.com/reference/android/view/View#attr_android:padding)

</details>

**26. Què vol dir `app:layout_constraintStart_toStartOf="parent"`?** ★★★ · Kahoot

- A) Alinear l'inici de l'element amb l'inici del contenidor.
- B) Situar l'element al final del contenidor.
- C) Centrar l'element verticalment.
- D) Centrar l'element horitzontalment.

<details>
<summary>Resposta</summary>

**A.** Es llegeix «el meu inici, a l'inici del pare». Per centrar horitzontalment calen dues restriccions: `Start_toStartOf` i `End_toEndOf` al pare.

Font: [Layouts amb XML › ConstraintLayout](#/android/layouts-xml?h=constraintlayout) · [Android Developers: ConstraintLayout](https://developer.android.com/develop/ui/views/layout/constraint-layout)

Fonts públiques:

- [Android Developers: Posició relativa al pare](https://developer.android.com/develop/ui/views/layout/constraint-layout#parent)
- [Android Developers: Posicionament relatiu (ConstraintLayout)](https://developer.android.com/reference/androidx/constraintlayout/widget/ConstraintLayout)

</details>

**27. Què vol dir `wrap_content` a `layout_width` o `layout_height`?** ★★★ · Kahoot

- A) Que la vista s'ajusta a la mida que necessita el seu contingut.
- B) Que la vista ocupa tot l'espai lliure.
- C) Que la vista té una mida fixa de 0dp.
- D) Que la vista queda amagada.

<details>
<summary>Resposta</summary>

**A.** Un botó amb `wrap_content` és tan ample com el seu text més el *padding*.

Font: [Layouts amb XML › Atributs comuns](#/android/layouts-xml?h=atributs-comuns) · [Android Developers: Layouts](https://developer.android.com/develop/ui/views/layout/declaring-layout)

Fonts públiques:

- [Android Developers: Mida, padding i marges](https://developer.android.com/develop/ui/views/layout/declaring-layout#SizePaddingMargins)
- [Android Developers: ViewGroup.LayoutParams.WRAP_CONTENT](https://developer.android.com/reference/android/view/ViewGroup.LayoutParams#WRAP_CONTENT)

</details>

**28. Quin atribut reparteix l'espai d'un `LinearLayout` de manera proporcional?** ★★★ · Kahoot

- A) `layout_margin`
- B) `layout_gravity`
- C) `layout_padding`
- D) `layout_weight`

<details>
<summary>Resposta</summary>

**D.** L'espai que sobra es reparteix segons el pes de cada fill. `layout_padding` no existeix.

Font: [Layouts amb XML › LinearLayout](#/android/layouts-xml?h=linearlayout) · [Android Developers: LinearLayout](https://developer.android.com/develop/ui/views/layout/linear)

Fonts públiques:

- [Android Developers: Pes del layout (layout_weight)](https://developer.android.com/develop/ui/views/layout/linear#Weight)
- [Android Developers: LinearLayout.LayoutParams layout_weight](https://developer.android.com/reference/android/widget/LinearLayout.LayoutParams#attr_android:layout_weight)

</details>

**29. En un `LinearLayout` horitzontal, un text ha d'ocupar tot l'espai que sobra i una icona ha de quedar a la dreta. Com dimensiones el text?** ★★★ · Nova

- A) `layout_width="match_parent"`
- B) `layout_width="wrap_content"` i `gravity="end"`
- C) `layout_width="0dp"` i `layout_weight="1"`
- D) `layout_width="0dp"` sense pes

<details>
<summary>Resposta</summary>

**C.** Amb `match_parent`, el text s'emporta tota l'amplada i la icona queda fora de la pantalla: és un error clàssic en una fila d'una llista. Amb `0dp` i pes 1, el text agafa només el que sobra després de la icona. Si la fila és més alta que el text, afegeix `gravity="center_vertical"` al `LinearLayout` per alinear-ho tot verticalment.

Font: [Layouts amb XML › LinearLayout](#/android/layouts-xml?h=linearlayout) · [Android Developers: LinearLayout](https://developer.android.com/develop/ui/views/layout/linear)

Fonts públiques:

- [Android Developers: Donar prioritat amb el pes](https://developer.android.com/develop/ui/views/layout/linear#prioritize-weight)
- [Android Developers: Distribució igual (0dp i pes)](https://developer.android.com/develop/ui/views/layout/linear#equal-weight)

</details>

**30. Per a què serveix l'atribut `android:visibility`?** ★★ · Kahoot

- A) Per establir la mida de la vista.
- B) Per definir el color de fons.
- C) Per decidir si la vista és `visible`, `invisible` o `gone`.
- D) Per definir la posició respecte del pare.

<details>
<summary>Resposta</summary>

**C.** Des del codi: `vista.visibility = View.GONE`, o amb `isVisible` de *core-ktx*.

Font: [Components › Mostrar, amagar i desactivar](#/android/components?h=mostrar-amagar-i-desactivar) · [Android Developers: View](https://developer.android.com/reference/android/view/View)

Fonts públiques:

- [Android Developers: View visibility (referència)](https://developer.android.com/reference/android/view/View#attr_android:visibility)
- [Android Developers: View.setVisibility](https://developer.android.com/reference/android/view/View#setVisibility(int))

</details>

**31. Què passa quan una vista té `visibility="gone"`?** ★★★ · Kahoot

- A) Desapareix i deixa d'ocupar espai al layout.
- B) Es mostra transparent.
- C) No es veu, però continua ocupant el seu espai.
- D) Es desactiva però es veu igual.

<details>
<summary>Resposta</summary>

**A.** Les altres vistes es mouen per ocupar-ne el lloc. La C descriu `invisible`.

Font: [Components › Mostrar, amagar i desactivar](#/android/components?h=mostrar-amagar-i-desactivar) · [Android Developers: View](https://developer.android.com/reference/android/view/View)

Fonts públiques:

- [Android Developers: View.GONE](https://developer.android.com/reference/android/view/View#GONE)
- [Android Developers: View visibility (referència)](https://developer.android.com/reference/android/view/View#attr_android:visibility)

</details>

**32. I amb `visibility="invisible"`?** ★★ · Kahoot, variant

- A) Desapareix i el seu espai l'ocupen les altres vistes.
- B) Es veu, però no respon als clics.
- C) S'esborra del layout per sempre.
- D) No es veu, però l'espai que ocupa es manté.

<details>
<summary>Resposta</summary>

**D.** Per fer que es vegi però no respongui, es fa servir `isEnabled = false`.

Font: [Components › Mostrar, amagar i desactivar](#/android/components?h=mostrar-amagar-i-desactivar) · [Android Developers: View](https://developer.android.com/reference/android/view/View)

Fonts públiques:

- [Android Developers: View.INVISIBLE](https://developer.android.com/reference/android/view/View#INVISIBLE)
- [Android Developers: View.setEnabled](https://developer.android.com/reference/android/view/View#setEnabled(boolean))

</details>

**33. Quin atribut posa els fills d'un `LinearLayout` un al costat de l'altre?** ★★★ · Kahoot

- A) `android:gravity="center"`
- B) `android:layout_gravity="horizontal"`
- C) `android:layout_direction="horizontal"`
- D) `android:orientation="horizontal"`

<details>
<summary>Resposta</summary>

**D.** Sense `orientation`, el `LinearLayout` és horitzontal per defecte, però és millor indicar-la sempre perquè el codi s'entengui.

Font: [Layouts amb XML › LinearLayout](#/android/layouts-xml?h=linearlayout) · [Android Developers: LinearLayout](https://developer.android.com/develop/ui/views/layout/linear)

Fonts públiques:

- [Android Developers: LinearLayout orientation (referència)](https://developer.android.com/reference/android/widget/LinearLayout#attr_android:orientation)
- [Android Developers: Layouts habituals (LinearLayout)](https://developer.android.com/develop/ui/views/layout/declaring-layout#CommonLayouts)

</details>

**34. Dins d'un `ConstraintLayout`, què vol dir `layout_width="0dp"`?** ★★ · Nova

- A) Que la vista no es veu.
- B) *Match constraint*: la vista s'estira fins on li diuen les restriccions dels dos costats.
- C) Que la vista agafa l'amplada del contingut.
- D) Que l'amplada es calcula amb `layout_weight`.

<details>
<summary>Resposta</summary>

**B.** Dins d'un `ConstraintLayout` no s'ha de fer servir `match_parent`: es posa `0dp` i restriccions a l'esquerra i a la dreta.

Font: [Layouts amb XML › ConstraintLayout](#/android/layouts-xml?h=constraintlayout) · [Android Developers: ConstraintLayout](https://developer.android.com/develop/ui/views/layout/constraint-layout)

Fonts públiques:

- [Android Developers: Ajustar la mida de la vista](https://developer.android.com/develop/ui/views/layout/constraint-layout#adjust-the-view-size)
- [Android Developers: Restriccions de dimensió (ConstraintLayout)](https://developer.android.com/reference/androidx/constraintlayout/widget/ConstraintLayout)

</details>

**35. Una vista té restriccions als dos costats i `app:layout_constraintHorizontal_bias="0.2"`. On queda?** ★ · Nova

- A) Al 20% del camí des del final, més a prop de la dreta.
- B) Centrada, amb un marge de 0.2dp.
- C) Fora de la pantalla.
- D) Al 20% del camí des de l'inici, més a prop de l'esquerra.

<details>
<summary>Resposta</summary>

**D.** El *bias* va de 0 (tot a l'inici) a 1 (tot al final). Per defecte val 0.5, centrat.

Font: [Layouts amb XML › ConstraintLayout](#/android/layouts-xml?h=constraintlayout) · [Android Developers: ConstraintLayout](https://developer.android.com/develop/ui/views/layout/constraint-layout)

Fonts públiques:

- [Android Developers: Ajustar el bias](https://developer.android.com/develop/ui/views/layout/constraint-layout#adjust-the-constraint-bias)
- [Android Developers: Bias (ConstraintLayout)](https://developer.android.com/reference/androidx/constraintlayout/widget/ConstraintLayout)

</details>

**36. Què és una cadena (*chain*) en un `ConstraintLayout`?** ★ · Nova

- A) Un `LinearLayout` dins d'un `ConstraintLayout`.
- B) Una llista de vistes creada des del codi.
- C) Un grup de vistes enllaçades entre elles en les dues direccions, que es reparteixen l'espai segons un estil (`spread`, `packed`...).
- D) Un tipus d'animació.

<details>
<summary>Resposta</summary>

**C.** Per exemple, tres botons on cadascun té restriccions al de l'esquerra i al de la dreta. L'estil es tria a la primera vista amb `layout_constraintHorizontal_chainStyle`.

Font: [Layouts amb XML › ConstraintLayout](#/android/layouts-xml?h=constraintlayout) · [Android Developers: ConstraintLayout](https://developer.android.com/develop/ui/views/layout/constraint-layout)

Fonts públiques:

- [Android Developers: Cadenes (chains)](https://developer.android.com/develop/ui/views/layout/constraint-layout#constrain-chain)
- [Android Developers: Chains (ConstraintLayout)](https://developer.android.com/reference/androidx/constraintlayout/widget/ConstraintLayout)

</details>

**37. Un botó flotant ha de quedar a baix a la dreta d'un `ConstraintLayout`, per sobre d'una llista. Quines restriccions necessita?** ★★★ · Nova

- A) `constraintTop_toTopOf="parent"` i `constraintStart_toStartOf="parent"`
- B) `layout_gravity="bottom|end"`
- C) Cap: el botó flotant ja va sol a baix a la dreta.
- D) `constraintBottom_toBottomOf="parent"` i `constraintEnd_toEndOf="parent"`, més un marge

<details>
<summary>Resposta</summary>

**D.** Al `ConstraintLayout` tot es col·loca amb restriccions. `layout_gravity="bottom|end"` seria la solució dins d'un `FrameLayout` o d'un `CoordinatorLayout`. Perquè quedi **per sobre** de la llista, posa'l després del `RecyclerView` al fitxer XML: les vistes es dibuixen en ordre (a més, el botó flotant ja té elevació).

Font: [Layouts amb XML › ConstraintLayout](#/android/layouts-xml?h=constraintlayout) · [Android Developers: ConstraintLayout](https://developer.android.com/develop/ui/views/layout/constraint-layout)

Fonts públiques:

- [Android Developers: Afegir una restricció](https://developer.android.com/develop/ui/views/layout/constraint-layout#add-a-constraint)
- [Android Developers: Floating action button](https://developer.android.com/develop/ui/views/components/floating-action-button#CreateFAB)

</details>

**38. Quina unitat cal fer servir per a la mida del text?** ★★★ · Nova

- A) `px`
- B) `sp`
- C) `dp`
- D) `pt`

<details>
<summary>Resposta</summary>

**B.** `sp` respecta la mida de lletra que l'usuari ha triat al mòbil, i això és bo per a l'accessibilitat. Per a les mides de les vistes i els marges es fa servir `dp`.

Font: [Layouts amb XML › Mides i unitats](#/android/layouts-xml?h=mides-i-unitats) · [Android Developers: Densitats de pantalla](https://developer.android.com/training/multiscreen/screendensities)

Fonts públiques:

- [Android Developers: Unitats dp i sp](https://developer.android.com/training/multiscreen/screendensities#TaskUseDP)
- [Android Developers: Dimensió (unitats)](https://developer.android.com/guide/topics/resources/more-resources#Dimension)

</details>

Temes relacionats: [Layouts amb XML](#/android/layouts-xml), [Components](#/android/components)

## Recursos, temes i estils

**39. Per a què serveix un fitxer d'estils (`styles.xml` o `themes.xml`)?** ★★ · Kahoot

- A) Per guardar els textos de l'app.
- B) Per guardar les imatges de l'app.
- C) Per definir les classes Kotlin del projecte.
- D) Per definir estils reutilitzables per als elements de la interfície.

<details>
<summary>Resposta</summary>

**D.** Un estil agrupa atributs (mida, color, tipus de lletra) que després apliques amb `style="@style/..."`. Els textos van a `strings.xml` i les imatges a `res/drawable`.

Font: [Temes i estils › Estils de vista](#/android/temes-estils?h=estils-de-vista) · [Android Developers: Estils i temes](https://developer.android.com/develop/ui/views/theming/themes)

Fonts públiques:

- [Android Developers: Estils i temes](https://developer.android.com/develop/ui/views/theming/themes#Styles)
- [Android Developers: Recurs d'estil](https://developer.android.com/guide/topics/resources/style-resource)

</details>

**40. Com es fa servir el color `principal` de `colors.xml` des d'un layout?** ★★★ · Kahoot

- A) `@color/principal`
- B) `@drawable/principal`
- C) `@style/principal`
- D) `@string/principal`

<details>
<summary>Resposta</summary>

**A.** Sempre `@tipus/nom`: `@color/...`, `@string/...`, `@drawable/...`, `@dimen/...`.

Font: [Recursos › Noms i accés](#/android/recursos?h=noms-i-acces) · [Android Developers: Color resources](https://developer.android.com/guide/topics/resources/more-resources)

Fonts públiques:

- [Android Developers: Accedir als recursos des de l'XML](https://developer.android.com/guide/topics/resources/providing-resources#Accessing)
- [Android Developers: Recurs de color](https://developer.android.com/guide/topics/resources/more-resources#Color)

</details>

**41. Quin és l'avantatge de posar els textos a `strings.xml` en lloc d'escriure'ls al layout?** ★★★ · Kahoot

- A) Es poden reutilitzar i traduir l'app a altres idiomes fàcilment.
- B) Redueix la mida de les imatges.
- C) Es poden executar com a codi Kotlin.
- D) Canvia el disseny automàticament.

<details>
<summary>Resposta</summary>

**A.** Per traduir, només cal afegir una carpeta `values-es`, `values-en`... amb el mateix fitxer traduït. A més, Android Studio avisa (*Hardcoded string*) quan escrius textos directament, i a l'examen es valora.

Font: [Recursos › Textos: strings.xml](#/android/recursos?h=textos-strings-xml) · [Android Developers: String resources](https://developer.android.com/guide/topics/resources/string-resource)

Fonts públiques:

- [Android Developers: Localitzar l'app](https://developer.android.com/guide/topics/resources/localization#move-strings-xml)
- [Android Developers: Recursos alternatius](https://developer.android.com/guide/topics/resources/providing-resources#AlternativeResources)

</details>

**42. A quina carpeta van els fitxers XML de tipus *drawable*?** ★★ · Kahoot

- A) `res/drawable`
- B) `res/layout`
- C) `res/values`
- D) `res/mipmap`

<details>
<summary>Resposta</summary>

**A.** `res/mipmap` és per a la icona de l'app, `res/values` per a textos, colors i estils, i `res/layout` per a les pantalles.

Font: [Recursos › La carpeta res](#/android/recursos?h=la-carpeta-res) · [Android Developers: Recursos](https://developer.android.com/guide/topics/resources/providing-resources)

Fonts públiques:

- [Android Developers: Tipus de recursos](https://developer.android.com/guide/topics/resources/providing-resources#ResourceTypes)
- [Android Developers: Recursos drawable](https://developer.android.com/guide/topics/resources/drawable-resource)

</details>

**43. Com s'obté des de Kotlin el text `missatge_benvinguda` de `strings.xml`?** ★★★ · Kahoot

- A) `R.layout.missatge_benvinguda`
- B) `R.string.missatge_benvinguda`
- C) `R.drawable.missatge_benvinguda`
- D) `R.id.missatge_benvinguda`

<details>
<summary>Resposta</summary>

**B.** `R.string.missatge_benvinguda` és un número (un identificador). Per tenir el text: `getString(R.string.missatge_benvinguda)`.

Font: [Recursos › Noms i accés](#/android/recursos?h=noms-i-acces) · [Android Developers: String resources](https://developer.android.com/guide/topics/resources/string-resource)

Fonts públiques:

- [Android Developers: Recurs de text (String)](https://developer.android.com/guide/topics/resources/string-resource#String)
- [Android Developers: Accedir als recursos des del codi](https://developer.android.com/guide/topics/resources/providing-resources#ResourcesFromCode)

</details>

**44. Dins d'un ViewHolder vols posar al text el color `estat_lliure` de `colors.xml`. Quina línia és correcta?** ★★★ · Nova

- A) `text.setTextColor(ContextCompat.getColor(itemView.context, R.color.estat_lliure))`
- B) `text.setTextColor(R.color.estat_lliure)`
- C) `text.setTextColor("#4CAF50")`
- D) `text.textColor = @color/estat_lliure`

<details>
<summary>Resposta</summary>

**A.** `R.color.estat_lliure` és un identificador, no un color: la B compila, però pinta un color equivocat. `ContextCompat.getColor` llegeix el color real, i el `context` d'un ViewHolder s'obté de la seva vista (`itemView.context`). La C no compila, i escriure colors al codi es valora negativament.

Font: [Recursos › Colors: colors.xml](#/android/recursos?h=colors-colors-xml), [RecyclerView › Aspecte diferent segons la dada](#/android/recyclerview?h=aspecte-diferent-segons-la-dada) · [Android Developers: Color resources](https://developer.android.com/guide/topics/resources/more-resources)

Fonts públiques:

- [Android Developers: ContextCompat.getColor](https://developer.android.com/reference/androidx/core/content/ContextCompat#getColor(android.content.Context,int))
- [Android Developers: RecyclerView.ViewHolder.itemView](https://developer.android.com/reference/androidx/recyclerview/widget/RecyclerView.ViewHolder#itemView())

</details>

**45. A `strings.xml` hi ha `<string name="model_any">%1$s · %2$d</string>`. Com mostres «Urbana · 2021»?** ★★ · Nova

- A) `text.text = R.string.model_any + "Urbana" + 2021`
- B) `text.text = getString(R.string.model_any, "Urbana", 2021)`
- C) `text.text = "%1$s · %2$d"`
- D) `text.text = getString(R.string.model_any)`

<details>
<summary>Resposta</summary>

**B.** `%1$s` és el primer valor (text) i `%2$d` el segon (enter). Dins d'un ViewHolder, la funció és `itemView.context.getString(...)`.

Font: [Recursos › Textos: strings.xml](#/android/recursos?h=textos-strings-xml) · [Android Developers: String resources](https://developer.android.com/guide/topics/resources/string-resource)

Fonts públiques:

- [Android Developers: Formatar textos](https://developer.android.com/guide/topics/resources/string-resource#formatting-strings)
- [Android Developers: Context.getString amb arguments](https://developer.android.com/reference/kotlin/android/content/Context#getstring_1)

</details>

**46. On va la icona que es veu a la pantalla d'inici del mòbil?** ★ · Nova

- A) `res/drawable`
- B) `res/values`
- C) `assets`
- D) `res/mipmap`

<details>
<summary>Resposta</summary>

**D.** Les carpetes `mipmap` tenen la icona a diverses densitats de pantalla.

Font: [Recursos › Tipus d'imatge i icones](#/android/recursos?h=tipus-d-imatge-i-icones) · [Android Developers: Icones de l'app](https://developer.android.com/studio/write/create-app-icons)

Fonts públiques:

- [Android Developers: Directoris mipmap](https://developer.android.com/training/multiscreen/screendensities#mipmap)
- [Android Developers: Icones de l'app (Image Asset Studio)](https://developer.android.com/studio/write/create-app-icons#launcher)

</details>

**47. Vols posar una `MaterialToolbar` pròpia al layout. Què ha de tenir el tema de l'app?** ★★ · Nova

- A) Un pare que acabi en `NoActionBar`.
- B) Un pare que acabi en `ActionBar`.
- C) `android:windowFullscreen="true"`.
- D) Res: es poden tenir les dues barres.

<details>
<summary>Resposta</summary>

**A.** Si el tema ja posa la seva barra i en crides `setSupportActionBar` amb una altra, l'app es tanca. Per exemple: `Theme.Material3.DayNight.NoActionBar`.

Font: [Temes i estils › Barra superior pròpia (Toolbar)](#/android/temes-estils?h=barra-superior-propia-toolbar) · [Android Developers: App bar](https://developer.android.com/develop/ui/views/components/appbar/setting-up)

Fonts públiques:

- [Android Developers: Afegir una Toolbar](https://developer.android.com/develop/ui/views/components/appbar/setting-up#add-toolbar)
- [Android Developers: AppCompatActivity.setSupportActionBar](https://developer.android.com/reference/androidx/appcompat/app/AppCompatActivity#setSupportActionBar(androidx.appcompat.widget.Toolbar))

</details>

**48. Per a què serveix la carpeta `res/values-night`?** ★ · Nova

- A) Per als textos que es mostren de nit.
- B) Per a les imatges de fons.
- C) Per als colors i el tema que s'apliquen quan el mòbil està en mode fosc.
- D) Per a les alarmes.

<details>
<summary>Resposta</summary>

**C.** Android tria sol la carpeta: amb el mode fosc activat, fa servir els valors de `values-night`.

Font: [Temes i estils › Mode fosc](#/android/temes-estils?h=mode-fosc) · [Android Developers: Tema fosc](https://developer.android.com/develop/ui/views/theming/darktheme)

Fonts públiques:

- [Android Developers: Temes i estils en mode fosc](https://developer.android.com/develop/ui/views/theming/darktheme#themes-styles)
- [Android Developers: Qualificador night](https://developer.android.com/guide/topics/resources/providing-resources#AlternativeResources)

</details>

Temes relacionats: [Recursos](#/android/recursos), [Temes i estils](#/android/temes-estils), [Disseny d'interfície](#/android/disseny-ui)

## Fitxers del projecte i Gradle

**49. Per a què serveix l'`AndroidManifest.xml`?** ★★★ · Kahoot

- A) Per definir els estils i els colors.
- B) Per guardar les dependències de les biblioteques.
- C) Per declarar informació de l'app: Activities, permisos i altres components.
- D) Per contenir el codi Kotlin de l'Activity principal.

<details>
<summary>Resposta</summary>

**C.** Cada Activity s'hi ha de declarar, i també permisos com `INTERNET`. Les dependències van a `build.gradle.kts`.

Font: [Primera app › AndroidManifest.xml](#/android/primera-app?h=androidmanifest-xml) · [Android Developers: App manifest](https://developer.android.com/guide/topics/manifest/manifest-intro)

Fonts públiques:

- [Android Developers: Declarar components al manifest](https://developer.android.com/guide/topics/manifest/manifest-intro#components)
- [Android Developers: Permisos al manifest](https://developer.android.com/guide/topics/manifest/manifest-intro#perms)

</details>

**50. Què hi ha al fitxer `local.properties`?** ★★ · Kahoot

- A) Les versions de les biblioteques.
- B) Les preferències visuals de l'app.
- C) Les Activities que s'obren en engegar l'app.
- D) Configuració local de l'ordinador, com la ruta de l'Android SDK.

<details>
<summary>Resposta</summary>

**D.** És propi de cada ordinador i no s'ha de pujar al repositori (ja surt al `.gitignore`).

Font: [Primera app › Configuració de Gradle](#/android/primera-app?h=configuracio-de-gradle) · [Android Developers: Configurar la compilació](https://developer.android.com/build)

Fonts públiques:

- [Android Developers: Fitxers de propietats de Gradle](https://developer.android.com/build#properties-files)
- [Android Developers: Configurar la ruta de l'SDK (local.properties)](https://developer.android.com/build#properties-files)

</details>

**51. Quina diferència hi ha entre `implementation` i `testImplementation`?** ★★ · Kahoot

- A) `implementation` és per a les proves i `testImplementation`, per a l'app.
- B) Totes dues serveixen per triar la versió de Kotlin.
- C) `implementation` afegeix una biblioteca a l'app; `testImplementation` només als tests.
- D) `implementation` configura els permisos.

<details>
<summary>Resposta</summary>

**C.** Una biblioteca de proves, com JUnit, no s'ha de posar dins de l'app que instal·la l'usuari.

Font: [Primera app › Configuració de Gradle](#/android/primera-app?h=configuracio-de-gradle) · [Android Developers: Dependències](https://developer.android.com/build/dependencies)

Fonts públiques:

- [Android Developers: Configuracions de dependències](https://developer.android.com/build/dependencies#dependency_configurations)
- [Android Developers: Proves locals (JUnit)](https://developer.android.com/training/testing/local-tests)

</details>

**52. On afegeixes la dependència d'una biblioteca, com Material Components?** ★★ · Kahoot, variant

- A) A l'`AndroidManifest.xml`.
- B) A `local.properties`.
- C) A `app/build.gradle.kts`, dins de `dependencies`.
- D) A `strings.xml`.

<details>
<summary>Resposta</summary>

**C.** Després cal prémer **Sync Now**. Els projectes nous en posen la versió al catàleg `gradle/libs.versions.toml` i la criden amb `libs.material`.

Font: [Primera app › Configuració de Gradle](#/android/primera-app?h=configuracio-de-gradle), [Components › Preparar el projecte](#/android/components?h=preparar-el-projecte) · [Android Developers: Dependències](https://developer.android.com/build/dependencies)

Fonts públiques:

- [Android Developers: Afegir una dependència](https://developer.android.com/build/dependencies#add-dependency)
- [Android Developers: Catàlegs de versions](https://developer.android.com/build/migrate-to-catalogs)

</details>

**53. Què fa que una Activity sigui la que s'obre en tocar la icona de l'app?** ★★ · Nova

- A) Que es digui `MainActivity`.
- B) Que sigui la primera del manifest.
- C) Que tingui un `intent-filter` amb `MAIN` i `LAUNCHER` al manifest.
- D) Que tingui `setContentView`.

<details>
<summary>Resposta</summary>

**C.** Si fas una pantalla de presentació (*splash*), és aquesta la que porta l'`intent-filter`, i després obre la principal.

Font: [Primera app › AndroidManifest.xml](#/android/primera-app?h=androidmanifest-xml) · [Android Developers: Intents i filtres](https://developer.android.com/guide/components/intents-filters)

Fonts públiques:

- [Android Developers: Exemple de filtres (MAIN i LAUNCHER)](https://developer.android.com/guide/components/intents-filters#ExampleFilters)
- [Android Developers: Element intent-filter](https://developer.android.com/guide/topics/manifest/intent-filter-element)

</details>

**54. L'app es tanca en obrir-se. On mires primer quina és la causa?** ★★ · Nova

- A) Al fitxer `local.properties`.
- B) A la pestanya *Design* del layout.
- C) Al **Logcat**: l'error (*FATAL EXCEPTION*) indica el tipus i la línia del codi.
- D) A `build.gradle.kts`.

<details>
<summary>Resposta</summary>

**C.** Filtra per *Error* o busca *FATAL*. La primera línia que apunta a un fitxer teu sol ser on és el problema.

Font: [Android Studio › Logcat](#/android/android-studio?h=logcat) · [Android Developers: Logcat](https://developer.android.com/studio/debug/logcat)

Fonts públiques:

- [Android Developers: Bloquejos i reinicis al Logcat](https://developer.android.com/studio/debug/logcat#app-crashes-restarts)
- [Android Developers: Diagnosticar bloquejos](https://developer.android.com/topic/performance/issues/crash)

</details>

Temes relacionats: [Primera app](#/android/primera-app), [Android Studio](#/android/android-studio)

## Components i menús

**55. Quin component fa la barra de navegació inferior amb diverses opcions?** ★★★ · Kahoot

- A) `Toolbar`
- B) `NavigationDrawer`
- C) `BottomNavigationView`
- D) `BottomNavigationTool`

<details>
<summary>Resposta</summary>

**C.** Té de 3 a 5 opcions i les llegeix d'un fitxer de `res/menu`. `BottomNavigationTool` no existeix.

Font: [Menús › Barra de navegació inferior](#/android/menus?h=barra-de-navegacio-inferior) · [Android Developers: BottomNavigationView](https://developer.android.com/reference/com/google/android/material/bottomnavigation/BottomNavigationView)

Fonts públiques:

- [Android Developers: BottomNavigationView (referència)](https://developer.android.com/reference/com/google/android/material/bottomnavigation/BottomNavigationView)
- [Android Developers: Recurs de menú](https://developer.android.com/guide/topics/resources/menu-resource)

</details>

**56. Quin mètode detecta l'opció triada en un `BottomNavigationView`?** ★★★ · Kahoot

- A) `setOnClickListener()`
- B) `onNavigationChanged()`
- C) `setOnMenuClickListener()`
- D) `setOnItemSelectedListener()`

<details>
<summary>Resposta</summary>

**D.** Rep el `MenuItem` triat; es mira el seu `itemId` amb un `when` i es retorna `true`.

Font: [Menús › Respondre als clics](#/android/menus?h=respondre-als-clics) · [Android Developers: BottomNavigationView](https://developer.android.com/reference/com/google/android/material/bottomnavigation/BottomNavigationView)

Fonts públiques:

- [Android Developers: NavigationBarView.setOnItemSelectedListener](https://developer.android.com/reference/com/google/android/material/navigation/NavigationBarView#setOnItemSelectedListener(com.google.android.material.navigation.NavigationBarView.OnItemSelectedListener))
- [Android Developers: NavigationBarView.OnItemSelectedListener](https://developer.android.com/reference/com/google/android/material/navigation/NavigationBarView.OnItemSelectedListener)

</details>

**57. Per a què serveix una `CardView` (o `MaterialCardView`)?** ★★ · Kahoot

- A) Per navegar entre Fragments.
- B) Per mostrar una barra inferior.
- C) Per desplaçar verticalment una llista.
- D) Per agrupar contingut dins d'una targeta, amb cantonades i ombra.

<details>
<summary>Resposta</summary>

**D.** Se sol fer servir com a arrel de la fila d'un `RecyclerView`. Una targeta només pot tenir **un** fill directe: a dins s'hi posa un layout.

Font: [Components › Targetes (cards)](#/android/components?h=targetes-cards) · [Android Developers: CardView](https://developer.android.com/develop/ui/views/layout/cardview)

Fonts públiques:

- [Android Developers: Crear una CardView](https://developer.android.com/develop/ui/views/layout/cardview#CardView)
- [Android Developers: MaterialCardView (referència)](https://developer.android.com/reference/com/google/android/material/card/MaterialCardView)

</details>

**58. Una opció del menú de la Toolbar ha de sortir com a icona si hi cap, i una altra sempre dins del menú de tres punts. Quins valors de `app:showAsAction` fas servir?** ★★★ · Nova

- A) `always` i `withText`
- B) `never` i `ifRoom`
- C) `ifRoom` i `never`
- D) `visible` i `hidden`

<details>
<summary>Resposta</summary>

**C.** `ifRoom` la posa a la barra si hi ha lloc, i `never` la deixa sempre al desplegable. L'opció amb icona necessita també `android:icon`, i totes necessiten `android:title`.

Font: [Menús › El menú: res/menu/menu_principal.xml](#/android/menus?h=el-menu-res-menu-menu-principal-xml) · [Android Developers: Menús](https://developer.android.com/develop/ui/views/components/menus)

Fonts públiques:

- [Android Developers: Recurs de menú (showAsAction)](https://developer.android.com/guide/topics/resources/menu-resource)
- [Android Developers: Menú d'opcions](https://developer.android.com/develop/ui/views/components/menus#options-menu)

</details>

**59. A l'Activity, quin mètode crea les opcions del menú de la barra i quin respon als clics?** ★★★ · Nova

- A) `onCreate` i `setOnClickListener`
- B) `onCreateView` i `onViewCreated`
- C) `onCreateOptionsMenu` i `onOptionsItemSelected`
- D) `inflateMenu` i `onMenuClick`

<details>
<summary>Resposta</summary>

**C.** A `onCreateOptionsMenu` es fa `menuInflater.inflate(R.menu.menu_principal, menu)` i es retorna `true`. A `onOptionsItemSelected` es fa un `when (item.itemId)`. Abans, cal `setSupportActionBar(toolbar)`.

Font: [Menús › La lògica: MainActivity.kt](#/android/menus?h=la-logica-mainactivity-kt) · [Android Developers: Menús](https://developer.android.com/develop/ui/views/components/menus)

Fonts públiques:

- [Android Developers: Respondre als clics del menú](https://developer.android.com/develop/ui/views/components/menus#RespondingOptionsMenu)
- [Android Developers: Activity.onCreateOptionsMenu](https://developer.android.com/reference/android/app/Activity#onCreateOptionsMenu(android.view.Menu))

</details>

**60. Aquest codi no mostra res. Per què?** ★★ · Nova

```kotlin
Toast.makeText(this, R.string.versio, Toast.LENGTH_SHORT)
```

- A) No es pot passar un `R.string`.
- B) Falta posar-lo dins d'un `try`.
- C) `LENGTH_SHORT` no existeix.
- D) Falta `.show()` al final.

<details>
<summary>Resposta</summary>

**D.** `makeText` només crea l'avís. Sense `.show()` no es veu. Dins d'un Fragment, el context és `requireContext()`.

Font: [Components › Toast](#/android/components?h=toast) · [Android Developers: Toasts](https://developer.android.com/guide/topics/ui/notifiers/toasts)

Fonts públiques:

- [Android Developers: Mostrar un Toast](https://developer.android.com/guide/topics/ui/notifiers/toasts#show-toast)
- [Android Developers: Toast.makeText](https://developer.android.com/reference/android/widget/Toast#makeText(android.content.Context,%20java.lang.CharSequence,%20int))

</details>

**61. Per a què serveix `android:contentDescription` en un `ImageView` o un botó amb només icona?** ★★★ · Nova

- A) Per posar un text que surt sota la imatge.
- B) Perquè el lector de pantalla (TalkBack) pugui dir què és l'element.
- C) Per canviar la mida de la imatge.
- D) Per indicar el nom del fitxer de la imatge.

<details>
<summary>Resposta</summary>

**B.** És una de les mesures d'accessibilitat més demanades. Si la imatge és només decorativa, es posa `@null`. A l'examen també es mira el contrast i que les zones tàctils facin com a mínim 48dp.

Font: [Disseny d'interfície › Accessibilitat](#/android/disseny-ui?h=accessibilitat) · [Android Developers: Accessibilitat](https://developer.android.com/guide/topics/ui/accessibility/apps)

Fonts públiques:

- [Android Developers: Descriure cada element de la interfície](https://developer.android.com/guide/topics/ui/accessibility/apps#describe-ui-element)
- [Android Developers: Etiquetar els elements](https://developer.android.com/guide/topics/ui/accessibility/principles#label-elements)

</details>

**62. Quina diferència hi ha entre un `Toast` i una `Snackbar`?** ★ · Nova

- A) Cap.
- B) La `Snackbar` surt a baix dins del layout i pot tenir un botó d'acció; el `Toast` és un avís curt sense botons.
- C) El `Toast` només funciona en Fragments.
- D) La `Snackbar` necessita un permís.

<details>
<summary>Resposta</summary>

**B.** La `Snackbar` és de Material i necessita una vista: `Snackbar.make(vista, "Fet", Snackbar.LENGTH_SHORT).show()`.

Font: [Components › Toast](#/android/components?h=toast) · [Android Developers: Snackbar](https://developer.android.com/develop/ui/views/notifications/snackbar)

Fonts públiques:

- [Android Developers: Snackbar (referència)](https://developer.android.com/reference/com/google/android/material/snackbar/Snackbar)
- [Android Developers: Alternatives als Toasts](https://developer.android.com/guide/topics/ui/notifiers/toasts#alternatives_to_using_toasts)

</details>

**63. Què fan `shrink()` i `extend()` en un `ExtendedFloatingActionButton`?** ★ · Nova

- A) Amaguen el text i deixen només la icona, o el tornen a mostrar.
- B) Canvien el color del botó.
- C) L'esborren del layout.
- D) El mouen de lloc.

<details>
<summary>Resposta</summary>

**A.** Es fa servir amb un `OnScrollListener` de la llista: en baixar (`dy > 0`) s'encongeix i en pujar s'estén. La propietat `isExtended` diu com està.

Font: [Components › Botons](#/android/components?h=botons) · [Android Developers: Floating action button](https://developer.android.com/develop/ui/views/components/floating-action-button)

Fonts públiques:

- [Android Developers: ExtendedFloatingActionButton.shrink](https://developer.android.com/reference/com/google/android/material/floatingactionbutton/ExtendedFloatingActionButton#shrink())
- [Android Developers: ExtendedFloatingActionButton.extend](https://developer.android.com/reference/com/google/android/material/floatingactionbutton/ExtendedFloatingActionButton#extend())

</details>

Temes relacionats: [Menús](#/android/menus), [Components](#/android/components), [Disseny d'interfície](#/android/disseny-ui)

## RecyclerView

**64. Quin component mostra una llista de files o targetes reaprofitant les vistes?** ★★★ · Kahoot

- A) `ScrollView`
- B) `LinearLayout`
- C) `RecyclerView`
- D) `CardView`

<details>
<summary>Resposta</summary>

**C.** Un `ScrollView` crea totes les vistes de cop; el `RecyclerView` només en crea les que caben a la pantalla i les recicla.

Font: [RecyclerView › Per a què serveix](#/android/recyclerview?h=per-a-que-serveix) · [Android Developers: RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview)

Fonts públiques:

- [Android Developers: Llistes dinàmiques amb RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview#create_dynamic_lists_with_recyclerview)
- [Android Developers: RecyclerView (referència)](https://developer.android.com/reference/androidx/recyclerview/widget/RecyclerView)

</details>

**65. Quin mètode de l'Adapter crea un ViewHolder nou?** ★★★ · Kahoot

- A) `onCreateViewHolder()`
- B) `onBindViewHolder()`
- C) `getItemCount()`
- D) `createNewViewHolder()`

<details>
<summary>Resposta</summary>

**A.** Hi **infla** el layout de la fila i el posa dins d'un ViewHolder nou. Si falta aquest mètode, la classe no compila: és un dels tres obligatoris.

Font: [RecyclerView › L'adaptador: TascaAdapter.kt](#/android/recyclerview?h=l-adaptador-tascaadapter-kt) · [Android Developers: RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview)

Fonts públiques:

- [Android Developers: Implementar l'adaptador](https://developer.android.com/develop/ui/views/layout/recyclerview#implement-adapter)
- [Android Developers: RecyclerView.Adapter.onCreateViewHolder](https://developer.android.com/reference/androidx/recyclerview/widget/RecyclerView.Adapter#onCreateViewHolder(android.view.ViewGroup,int))

</details>

**66. Què ha de retornar `getItemCount()`?** ★★★ · Kahoot

- A) La posició de l'últim element seleccionat.
- B) Les vistes que es mostraran.
- C) Res: aquest mètode és del ViewHolder.
- D) El nombre d'elements de la llista de dades.

<details>
<summary>Resposta</summary>

**D.** Normalment `llista.size`. Si retorna 0, la llista surt buida sense cap error.

Font: [RecyclerView › L'adaptador: TascaAdapter.kt](#/android/recyclerview?h=l-adaptador-tascaadapter-kt) · [Android Developers: RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview)

Fonts públiques:

- [Android Developers: Implementar l'adaptador](https://developer.android.com/develop/ui/views/layout/recyclerview#implement-adapter)
- [Android Developers: RecyclerView.Adapter.getItemCount](https://developer.android.com/reference/androidx/recyclerview/widget/RecyclerView.Adapter#getItemCount())

</details>

**67. Per a què serveix el `LayoutManager` d'un `RecyclerView`?** ★★★ · Kahoot

- A) Per guardar les dades de la llista.
- B) Per decidir com es col·loquen les files: en columna, en fila o en quadrícula.
- C) Per gestionar els clics.
- D) Per crear els ViewHolder.

<details>
<summary>Resposta</summary>

**B.** `LinearLayoutManager`, `GridLayoutManager` o `StaggeredGridLayoutManager`. Es pot posar des del codi o a l'XML amb `app:layoutManager`.

Font: [RecyclerView › Com funciona](#/android/recyclerview?h=com-funciona) · [Android Developers: RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview)

Fonts públiques:

- [Android Developers: Classes clau de RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview#key-classes)
- [Android Developers: Planificar el layout](https://developer.android.com/develop/ui/views/layout/recyclerview#plan-your-layout)

</details>

**68. Quin mètode de l'Adapter omple les vistes d'una fila amb les dades d'un element?** ★★★ · Kahoot

- A) `onCreateViewHolder()`
- B) `getItemCount()`
- C) `onBindViewHolder()`
- D) `onViewCreated()`

<details>
<summary>Resposta</summary>

**C.** Rep el `holder` i la `position`, agafa `llista[position]` i el passa al holder (per exemple, a una funció `bind` o `renderitza`).

Font: [RecyclerView › L'adaptador: TascaAdapter.kt](#/android/recyclerview?h=l-adaptador-tascaadapter-kt) · [Android Developers: RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview)

Fonts públiques:

- [Android Developers: Implementar l'adaptador](https://developer.android.com/develop/ui/views/layout/recyclerview#implement-adapter)
- [Android Developers: RecyclerView.Adapter.onBindViewHolder](https://developer.android.com/reference/androidx/recyclerview/widget/RecyclerView.Adapter#onBindViewHolder(VH,int))

</details>

**69. Quin és l'avantatge principal del reciclatge de vistes?** ★★ · Kahoot

- A) No cal cap estructura de dades.
- B) Es reaprofiten les files que surten de la pantalla, i l'app va més ràpida i gasta menys memòria.
- C) No es poden modificar els elements de la llista.
- D) No cal escriure cap Adapter.

<details>
<summary>Resposta</summary>

**B.** Per això cal posar sempre els valors de **totes** les vistes a cada `bind`: una fila reciclada conserva l'aspecte de l'element anterior.

Font: [RecyclerView › Com funciona](#/android/recyclerview?h=com-funciona) · [Android Developers: RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview)

Fonts públiques:

- [Android Developers: Llistes dinàmiques amb RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview#create_dynamic_lists_with_recyclerview)
- [Android Developers: RecyclerView (referència)](https://developer.android.com/reference/androidx/recyclerview/widget/RecyclerView)

</details>

**70. La llista surt buida i no hi ha cap error. Quina és la causa més probable?** ★★★ · Nova

- A) Falta el `contentDescription`.
- B) La fila té `wrap_content` d'alçada.
- C) Falta el `layoutManager` (o l'`adapter`), o `getItemCount()` retorna 0.
- D) Falta `notifyDataSetChanged()` a `onCreateViewHolder`.

<details>
<summary>Resposta</summary>

**C.** Sense `layoutManager`, el `RecyclerView` no sap com col·locar les files i només deixa un avís al Logcat.

Font: [RecyclerView › Errors habituals](#/android/recyclerview?h=errors-habituals) · [Android Developers: RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview)

Fonts públiques:

- [Android Developers: Planificar el layout](https://developer.android.com/develop/ui/views/layout/recyclerview#plan-your-layout)
- [Android Developers: RecyclerView.setLayoutManager](https://developer.android.com/reference/androidx/recyclerview/widget/RecyclerView#setLayoutManager(androidx.recyclerview.widget.RecyclerView.LayoutManager))

</details>

**71. Les bicis llogades s'han de veure semitransparents. Amb aquest codi, en fer scroll algunes bicis lliures també es veuen transparents. Per què?** ★★★ · Nova

```kotlin
if (bici.estat == Estat.Llogada) {
    itemView.alpha = 0.5f
}
```

- A) Perquè les files es reciclen i falta el cas contrari: `itemView.alpha = if (llogada) 0.5f else 1f`.
- B) Perquè `alpha` no funciona en una targeta.
- C) Perquè cal cridar `notifyDataSetChanged()` després.
- D) Perquè `alpha` s'ha de posar a `onCreateViewHolder`.

<details>
<summary>Resposta</summary>

**A.** Una fila que abans era d'una bici llogada es reaprofita per a una de lliure i conserva l'`alpha` de 0.5. Sempre cal posar els dos casos.

Font: [RecyclerView › Aspecte diferent segons la dada](#/android/recyclerview?h=aspecte-diferent-segons-la-dada) · [Android Developers: RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview)

Fonts públiques:

- [Android Developers: RecyclerView.Adapter.onBindViewHolder](https://developer.android.com/reference/androidx/recyclerview/widget/RecyclerView.Adapter#onBindViewHolder(VH,int))
- [Android Developers: Implementar l'adaptador](https://developer.android.com/develop/ui/views/layout/recyclerview#implement-adapter)

</details>

**72. Canvies la llista de dades d'un `RecyclerView.Adapter` normal. Què has de fer perquè es vegi el canvi?** ★★ · Nova

- A) Res: s'actualitza sola.
- B) Avisar l'adaptador, per exemple amb `notifyDataSetChanged()`.
- C) Tornar a cridar `setContentView`.
- D) Cridar `onCreateViewHolder()` a mà.

<details>
<summary>Resposta</summary>

**B.** `notifyDataSetChanged()` ho redibuixa tot. Un `ListAdapter` amb `submitList` calcula sol quines files han canviat i és més eficient.

Font: [RecyclerView › Quan la llista canvia: ListAdapter](#/android/recyclerview?h=quan-la-llista-canvia-listadapter) · [Android Developers: ListAdapter](https://developer.android.com/reference/androidx/recyclerview/widget/ListAdapter)

Fonts públiques:

- [Android Developers: RecyclerView.Adapter.notifyDataSetChanged](https://developer.android.com/reference/androidx/recyclerview/widget/RecyclerView.Adapter#notifyDataSetChanged())
- [Android Developers: ListAdapter.submitList](https://developer.android.com/reference/androidx/recyclerview/widget/ListAdapter#submitList(java.util.List%3CT%3E))

</details>

**73. On has de posar el `setOnClickListener` d'una fila perquè sàpiga quin element s'ha tocat?** ★★ · Nova

- A) A `onCreateViewHolder`.
- B) A `getItemCount`.
- C) Al constructor de l'Adapter.
- D) A `onBindViewHolder` (o a la funció `bind` del holder), on ja tens l'element.

<details>
<summary>Resposta</summary>

**D.** A `onCreateViewHolder` encara no saps quina dada mostrarà la fila.

Font: [RecyclerView › El clic amb una interfície](#/android/recyclerview?h=el-clic-amb-una-interficie) · [Android Developers: RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview)

Fonts públiques:

- [Android Developers: RecyclerView.Adapter.onBindViewHolder](https://developer.android.com/reference/androidx/recyclerview/widget/RecyclerView.Adapter#onBindViewHolder(VH,int))
- [Android Developers: Implementar l'adaptador](https://developer.android.com/develop/ui/views/layout/recyclerview#implement-adapter)

</details>

**74. L'adaptador rep un `OnBiciClickListener` pel constructor. Des del Fragment que conté la llista, què has de fer?** ★★★ · Nova

- A) Crear una classe nova que hereti de l'adaptador.
- B) Posar el listener a l'XML de la fila.
- C) Passar `null` a l'adaptador i gestionar el clic a l'Activity.
- D) Fer que el Fragment implementi la interfície (`: Fragment(), OnBiciClickListener`), sobreescriure la funció i passar `this` a l'adaptador.

<details>
<summary>Resposta</summary>

**D.** `BicisAdapter(this)` passa el mateix Fragment com a listener. Quan l'adaptador crida `listener.onBiciClick(bici)`, s'executa el codi del Fragment.

Font: [RecyclerView › El clic amb una interfície](#/android/recyclerview?h=el-clic-amb-una-interficie), [RecyclerView › La llista dins d'un Fragment](#/android/recyclerview?h=la-llista-dins-d-un-fragment) · [Android Developers: RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview)

Fonts públiques:

- [Kotlin: Interfícies](https://kotlinlang.org/docs/interfaces.html#implementing-interfaces)
- [Kotlin: Expressions this](https://kotlinlang.org/docs/this-expressions.html)

</details>

Tema relacionat: [RecyclerView](#/android/recyclerview)

## Fragments i navegació

**75. Quina diferència principal hi ha entre una Activity i un Fragment?** ★★ · Nova

- A) Una Activity és una pantalla; un Fragment és una part reutilitzable de la interfície que sempre viu dins d'una Activity.
- B) Cap: són el mateix.
- C) Un Fragment no té layout.
- D) Una Activity no té cicle de vida.

<details>
<summary>Resposta</summary>

**A.** Amb una sola Activity i diversos Fragments es canvia de pantalla sense obrir Activities noves.

Font: [Fragments › Per a què serveix](#/android/fragments?h=per-a-que-serveix) · [Android Developers: Fragments](https://developer.android.com/guide/fragments)

Fonts públiques:

- [Android Developers: Afegir un Fragment a una Activity](https://developer.android.com/guide/fragments/create#add)
- [Android Developers: Modularitat amb Fragments](https://developer.android.com/guide/fragments#modularity)

</details>

**76. En un Fragment, a quin mètode es busquen les vistes i es configura la llista?** ★★★ · Nova

- A) `onCreate`
- B) `onCreateView`, abans del `return`
- C) `onDestroyView`
- D) `onViewCreated`

<details>
<summary>Resposta</summary>

**D.** `onCreateView` només infla i retorna la vista. A `onViewCreated` la vista ja existeix i és el lloc per fer `findViewById`, configurar l'adaptador i els *listeners*.

Font: [Fragments › Cicle de vida: dues vides](#/android/fragments?h=cicle-de-vida-dues-vides) · [Android Developers: Cicle de vida del Fragment](https://developer.android.com/guide/fragments/lifecycle)

Fonts públiques:

- [Android Developers: Fragment.onViewCreated](https://developer.android.com/reference/androidx/fragment/app/Fragment#onViewCreated(android.view.View,android.os.Bundle))
- [Android Developers: Fragment creat i vista inicialitzada](https://developer.android.com/guide/fragments/lifecycle#fragment_created_and_view_initialized)

</details>

**77. L'Activity carrega el primer Fragment a `onCreate`. Per què es posa dins d'`if (savedInstanceState == null)`?** ★★ · Nova

- A) Perquè en girar el mòbil l'Activity es torna a crear i el Fragment es duplicaria.
- B) Perquè si no, no compila.
- C) Perquè així el Fragment surt més ràpid.
- D) Perquè només funciona la primera vegada que s'instal·la l'app.

<details>
<summary>Resposta</summary>

**A.** Després d'un gir, Android ja recupera sol els Fragments que hi havia.

Font: [Fragments › Transaccions: canviar de Fragment](#/android/fragments?h=transaccions-canviar-de-fragment) · [Android Developers: Crear un Fragment](https://developer.android.com/guide/fragments/create)

Fonts públiques:

- [Android Developers: Afegir un Fragment des del codi](https://developer.android.com/guide/fragments/create#add-programmatic)
- [Android Developers: Canvis de configuració](https://developer.android.com/guide/topics/resources/runtime-changes)

</details>

**78. Obres el detall amb `replace(...).commit()`. En prémer Enrere, l'app es tanca en lloc de tornar a la llista. Què falta?** ★★★ · Nova

- A) `.setReorderingAllowed(false)`.
- B) Un altre `replace` amb la llista.
- C) `finish()`.
- D) `.addToBackStack(null)` abans del `commit()`.

<details>
<summary>Resposta</summary>

**D.** `addToBackStack` desa el pas a la pila. Llavors el botó Enrere del sistema i `parentFragmentManager.popBackStack()` (per a un botó «Tornar») tornen a la llista.

Font: [Fragments › La pila d'enrere](#/android/fragments?h=la-pila-d-enrere) · [Android Developers: FragmentManager](https://developer.android.com/guide/fragments/fragmentmanager)

Fonts públiques:

- [Android Developers: Transaccions i pila d'enrere](https://developer.android.com/guide/fragments/fragmentmanager#perform)
- [Android Developers: FragmentTransaction.addToBackStack](https://developer.android.com/reference/androidx/fragment/app/FragmentTransaction#addToBackStack(java.lang.String))

</details>

**79. Com passes l'`id` de l'element tocat al Fragment de detall?** ★★ · Nova

- A) Amb una variable global.
- B) Passant-lo al constructor: `DetallFragment(id)`.
- C) Amb un `Bundle` a `arguments`, normalment dins d'una funció `newInstance(id)`.
- D) Amb un `Intent`.

<details>
<summary>Resposta</summary>

**C.** Els arguments es conserven si Android ha de tornar a crear el Fragment. Un constructor amb paràmetres no: els Fragments han de tenir un constructor buit.

Font: [Fragments › El Fragment: SalutacioFragment.kt](#/android/fragments?h=el-fragment-salutaciofragment-kt) · [Android Developers: Crear un Fragment](https://developer.android.com/guide/fragments/create)

Fonts públiques:

- [Android Developers: Fragment.setArguments](https://developer.android.com/reference/androidx/fragment/app/Fragment#setArguments(android.os.Bundle))
- [Android Developers: Constructor per defecte del Fragment](https://developer.android.com/reference/androidx/fragment/app/Fragment#Fragment())

</details>

**80. Com s'obre una altra Activity des del codi?** ★★ · Nova

- A) `DetallActivity().show()`
- B) `setContentView(DetallActivity)`
- C) `startActivity(Intent(this, DetallActivity::class.java))`
- D) `supportFragmentManager.replace(DetallActivity)`

<details>
<summary>Resposta</summary>

**C.** És un **Intent explícit**. En una pantalla de presentació (*splash*) es fa això i després `finish()`, perquè en prémer Enrere no hi torni.

Font: [Navegació › Intent explícit](#/android/navegacio?h=intent-explicit) · [Android Developers: Intents i filtres](https://developer.android.com/guide/components/intents-filters)

Fonts públiques:

- [Android Developers: Exemple d'Intent explícit](https://developer.android.com/guide/components/intents-filters#ExampleExplicit)
- [Android Developers: Intent (referència)](https://developer.android.com/reference/android/content/Intent)

</details>

**81. Dins d'un Fragment, quin gestor fas servir per canviar el Fragment del contenidor de l'Activity?** ★★ · Nova

- A) `parentFragmentManager`
- B) `supportFragmentManager`
- C) `childFragmentManager`
- D) `layoutInflater`

<details>
<summary>Resposta</summary>

**A.** `parentFragmentManager` és el gestor de l'Activity que conté el Fragment. A l'Activity mateixa és `supportFragmentManager`.

Font: [Fragments › Context i gestor dins d'un Fragment](#/android/fragments?h=context-i-gestor-dins-d-un-fragment) · [Android Developers: FragmentManager](https://developer.android.com/guide/fragments/fragmentmanager)

Fonts públiques:

- [Android Developers: Accedir al FragmentManager](https://developer.android.com/guide/fragments/fragmentmanager#access)
- [Android Developers: Fragment.getParentFragmentManager](https://developer.android.com/reference/androidx/fragment/app/Fragment#getParentFragmentManager())

</details>

Temes relacionats: [Fragments](#/android/fragments), [Navegació](#/android/navegacio), [Cicle de vida](#/android/cicle-de-vida)

## ViewModel i LiveData

**82. Dins del patró MVVM, de què s'encarrega el ViewModel?** ★★★ · Nova

- A) De guardar l'estat de la pantalla i la lògica (per exemple, validar els camps), separats de l'Activity o el Fragment.
- B) De dibuixar les vistes.
- C) De desar les dades a la base de dades.
- D) De declarar els permisos.

<details>
<summary>Resposta</summary>

**A.** La vista (Activity o Fragment) només mostra dades i envia els clics al ViewModel. Les dades les aconsegueix el repositori (el Model).

Font: [Arquitectura › Per a què serveix](#/android/arquitectura?h=per-a-que-serveix) · [Android Developers: Guia d'arquitectura](https://developer.android.com/topic/architecture)

Fonts públiques:

- [Android Developers: Capa d'interfície (UI layer)](https://developer.android.com/topic/architecture#ui-layer)
- [Android Developers: Avantatges del ViewModel](https://developer.android.com/topic/libraries/architecture/viewmodel#viewmodel-benefits)

</details>

**83. Què passa amb el ViewModel quan l'usuari gira el mòbil?** ★★★ · Nova

- A) Es destrueix i es torna a crear buit.
- B) Sobreviu: l'Activity nova rep el mateix ViewModel amb les dades.
- C) Es desa en un fitxer.
- D) L'app es tanca.

<details>
<summary>Resposta</summary>

**B.** És el seu gran avantatge. Només s'esborra quan la pantalla es tanca del tot.

Font: [Arquitectura › Com funciona](#/android/arquitectura?h=com-funciona), [Cicle de vida › Canvis de configuració](#/android/cicle-de-vida?h=canvis-de-configuracio) · [Android Developers: ViewModel](https://developer.android.com/topic/libraries/architecture/viewmodel)

Fonts públiques:

- [Android Developers: Cicle de vida del ViewModel](https://developer.android.com/topic/libraries/architecture/viewmodel#lifecycle)
- [Android Developers: Persistència del ViewModel](https://developer.android.com/topic/libraries/architecture/viewmodel#persistence)

</details>

**84. Què és un `LiveData`?** ★★★ · Nova

- A) Una base de dades en línia.
- B) Un tipus de Fragment.
- C) Un contenidor d'una dada **observable**, que avisa la vista quan canvia i només si la vista està activa.
- D) Una llista que s'ordena sola.

<details>
<summary>Resposta</summary>

**C.** Té en compte el cicle de vida: no avisa una pantalla aturada i deixa d'observar sol quan es destrueix.

Font: [Arquitectura › LiveData](#/android/arquitectura?h=livedata) · [Android Developers: LiveData](https://developer.android.com/topic/libraries/architecture/livedata)

Fonts públiques:

- [Android Developers: Visió general de LiveData](https://developer.android.com/topic/libraries/architecture/livedata#livedata_overview)
- [Android Developers: Avantatges de LiveData](https://developer.android.com/topic/libraries/architecture/livedata#the_advantages_of_using_livedata)

</details>

**85. Per què es declara `private val _error = MutableLiveData<String>()` i `val error: LiveData<String> get() = _error`?** ★★ · Nova

- A) Perquè `LiveData` no es pot crear directament.
- B) Perquè així és més ràpid.
- C) És obligatori posar el guió baix.
- D) Perquè només el ViewModel pugui canviar el valor; la vista només el pot llegir i observar.

<details>
<summary>Resposta</summary>

**D.** És encapsulació: la vista no pot fer `error.value = ...`. El guió baix només és una convenció de noms.

Font: [Arquitectura › El ViewModel: MarcadorViewModel.kt](#/android/arquitectura?h=el-viewmodel-marcadorviewmodel-kt) · [Android Developers: LiveData](https://developer.android.com/topic/libraries/architecture/livedata)

Fonts públiques:

- [Android Developers: Actualitzar objectes LiveData](https://developer.android.com/topic/libraries/architecture/livedata#update_livedata_objects)
- [Kotlin: Backing properties](https://kotlinlang.org/docs/properties.html#backing-properties)

</details>

**86. Quina línia actualitza un text cada vegada que canvia `viewModel.missatge`, dins d'una Activity?** ★★ · Nova

- A) `binding.text.text = viewModel.missatge.value`
- B) `viewModel.missatge.setValue(binding.text)`
- C) `viewModel.missatge.observe(this) { binding.text.text = it }`
- D) `binding.text.observe(viewModel.missatge)`

<details>
<summary>Resposta</summary>

**C.** La A només llegeix el valor una vegada. Dins d'un Fragment, en lloc de `this` es fa servir `viewLifecycleOwner`.

Font: [Arquitectura › La interfície: MainActivity.kt](#/android/arquitectura?h=la-interficie-mainactivity-kt) · [Android Developers: LiveData](https://developer.android.com/topic/libraries/architecture/livedata)

Fonts públiques:

- [Android Developers: Observar objectes LiveData](https://developer.android.com/topic/libraries/architecture/livedata#observe_livedata_objects)
- [Android Developers: LiveData.observe](https://developer.android.com/reference/androidx/lifecycle/LiveData#observe(androidx.lifecycle.LifecycleOwner,androidx.lifecycle.Observer%3C?%20super%20T%3E))

</details>

**87. Com s'obté el ViewModel en una Activity, de manera que sobrevisqui als girs?** ★★ · Nova

- A) `private val viewModel = LoginViewModel()`
- B) `private val viewModel = intent.getViewModel()`
- C) `lateinit var viewModel: LoginViewModel` i res més
- D) `private val viewModel: LoginViewModel by viewModels()`

<details>
<summary>Resposta</summary>

**D.** Amb `LoginViewModel()` crees un objecte nou cada vegada que es crea l'Activity, i les dades es perden en girar. També es pot fer amb `ViewModelProvider(this)[LoginViewModel::class.java]`.

Font: [Arquitectura › La interfície: MainActivity.kt](#/android/arquitectura?h=la-interficie-mainactivity-kt) · [Android Developers: ViewModel](https://developer.android.com/topic/libraries/architecture/viewmodel)

Fonts públiques:

- [Android Developers: ComponentActivity.viewModels (by viewModels)](https://developer.android.com/reference/kotlin/androidx/activity/package-summary#(androidx.activity.ComponentActivity).viewModels(kotlin.Function0,kotlin.Function0))
- [Android Developers: ViewModelProvider (referència)](https://developer.android.com/reference/androidx/lifecycle/ViewModelProvider)

</details>

**88. Què NO ha de guardar mai un ViewModel?** ★★ · Nova

- A) Un `LiveData`.
- B) Una referència a una vista, a l'Activity o al seu `Context`.
- C) Un repositori.
- D) Una llista de dades.

<details>
<summary>Resposta</summary>

**B.** El ViewModel viu més que l'Activity. Si en guarda una referència, l'Activity vella no es pot alliberar de la memòria.

Font: [Arquitectura › Com funciona](#/android/arquitectura?h=com-funciona) · [Android Developers: ViewModel](https://developer.android.com/topic/libraries/architecture/viewmodel)

Fonts públiques:

- [Android Developers: Bones pràctiques del ViewModel](https://developer.android.com/topic/libraries/architecture/viewmodel#best-practices)
- [Android Developers: Cicle de vida del ViewModel](https://developer.android.com/topic/libraries/architecture/viewmodel#lifecycle)

</details>

Tema relacionat: [Arquitectura](#/android/arquitectura)

## Fonts públiques

- [Kotlin: Basic syntax](https://kotlinlang.org/docs/basic-syntax.html)
- [Android Developers: Layouts](https://developer.android.com/develop/ui/views/layout/declaring-layout)
- [Android Developers: RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview)
- [Android Developers: ViewModel](https://developer.android.com/topic/libraries/architecture/viewmodel)

<details class="extra">
<summary><h2>Extra</h2></summary>

Aquí hi ha **25 preguntes extra** del full de pràctica (89 a 113) i, a sota, **6 preguntes generades per Claude** (114 a 119), separades i marcades a part.

Les 89 a 113 són les preguntes 1 a 25 del full de pràctica (origen **Full de pràctica**). Les 89 a 95 surten del full imprès, amb les opcions originals; a la 95 només es llegien les dues primeres opcions, i les altres dues s'han completat. De la 96 a la 113 el full només donava la resposta correcta, de manera que les altres opcions s'han afegit per poder-les respondre aquí.

**89. Com es declara correctament una variable que pot ser `null` a Kotlin?** ★★ · Full de pràctica

- A) `var name: String?`
- B) `val name: String`
- C) `var name: String!`
- D) `val name = null`

<details>
<summary>Resposta</summary>

**A.** El `?` després del tipus el fa *nullable*: `name` pot guardar un text o `null`. La B és un `String` normal, que no accepta `null`. La C no compila: `String!` és un tipus que només mostra el compilador quan el valor ve de Java, no es pot escriure. La D compila, però el tipus queda `Nothing?` i només podrà valer `null`.

Font: [Fonaments › Valors nuls](#/kotlin/fonaments?h=valors-nuls) · [Kotlin: Null safety](https://kotlinlang.org/docs/null-safety.html)

Fonts públiques:

- [Kotlin: Tipus que admeten null i tipus que no](https://kotlinlang.org/docs/null-safety.html#nullable-types-and-non-nullable-types)
- [Kotlin: Kotlin tour, null safety](https://kotlinlang.org/docs/kotlin-tour-null-safety.html)

</details>

**90. Quina paraula clau s'utilitza per definir un objecte únic a tota l'aplicació?** ★★ · Full de pràctica

- A) `single`
- B) `object`
- C) `companion`
- D) `unique`

<details>
<summary>Resposta</summary>

**B.** `object` declara la classe i la seva única instància alhora (un *singleton*), i s'hi accedeix pel nom: `BicisRepository.bicis`. `companion` només s'escriu davant d'`object` (`companion object`) per lligar-lo a una classe. `single` i `unique` no són paraules clau de Kotlin.

Font: [Classes i objectes › Object i companion object](#/kotlin/classes-objectes?h=object-i-companion-object) · [Kotlin: Object declarations](https://kotlinlang.org/docs/object-declarations.html)

Fonts públiques:

- [Kotlin: Declaracions d'objecte](https://kotlinlang.org/docs/object-declarations.html#object-declarations-overview)
- [Kotlin: Companion objects](https://kotlinlang.org/docs/object-declarations.html#companion-objects)

</details>

**91. Quina és la sintaxi correcta per capturar un clic a un menú dins una activitat?** ★★ · Full de pràctica

- A) `onMenuItemClick()`
- B) `onCreateOptionsMenu()`
- C) `onPrepareOptionsMenu()`
- D) `onOptionsItemSelected()`

<details>
<summary>Resposta</summary>

**D.** L'Activity rep el clic a `onOptionsItemSelected(item)` i hi fa un `when (item.itemId)` per saber quina opció s'ha tocat. `onCreateOptionsMenu` infla el menú, `onPrepareOptionsMenu` el modifica abans de mostrar-lo, i `onMenuItemClick` és del *listener* d'un menú emergent (`PopupMenu`), no de l'Activity.

Font: [Menús › La lògica: MainActivity.kt](#/android/menus?h=la-logica-mainactivity-kt) · [Android Developers: Menús](https://developer.android.com/develop/ui/views/components/menus)

Fonts públiques:

- [Android Developers: Respondre als clics del menú d'opcions](https://developer.android.com/develop/ui/views/components/menus#RespondingOptionsMenu)
- [Android Developers: Activity.onOptionsItemSelected](https://developer.android.com/reference/android/app/Activity#onOptionsItemSelected(android.view.MenuItem))

</details>

**92. Quina estructura controla l'execució basada en múltiples condicions a Kotlin?** ★★ · Full de pràctica

- A) `if-else`
- B) `when`
- C) `switch`
- D) `choose`

<details>
<summary>Resposta</summary>

**B.** `when` compara un valor amb diverses branques (`1 ->`, `in 2..5 ->`, `else ->`) i és el que substitueix el `switch` de Java. Kotlin no té `switch` ni `choose`. Un `if-else` encadenat també funciona, però per a moltes condicions la forma pròpia de Kotlin és `when`.

Font: [Fonaments › Decidir amb if i when](#/kotlin/fonaments?h=decidir-amb-if-i-when) · [Kotlin: Conditions and loops](https://kotlinlang.org/docs/control-flow.html)

Fonts públiques:

- [Kotlin: Expressions i sentències when](https://kotlinlang.org/docs/control-flow.html#when-expressions-and-statements)
- [Kotlin: Basic syntax, when](https://kotlinlang.org/docs/basic-syntax.html#when-expression)

</details>

**93. Per què s'utilitzen `data class` quan volem modelar un ítem?** ★★ · Full de pràctica

- A) Perquè provenen de dades d'una BBDD.
- B) No hi ha cap diferència amb una classe normal.
- C) Ens permeten guardar-les fàcilment a la BBDD.
- D) Ens permeten fer còpies d'elles mateixes.

<details>
<summary>Resposta</summary>

**D.** El compilador genera `copy()` (a més de `toString()`, `equals()`, `hashCode()` i `componentN()`), i amb `copy(estat = "fet")` tens un ítem nou amb un sol camp canviat. La B és falsa per això mateix. Una `data class` no té res a veure amb cap base de dades: no hi ve ni hi es guarda sola.

Font: [Classes i objectes › Data class](#/kotlin/classes-objectes?h=data-class) · [Kotlin: Data classes](https://kotlinlang.org/docs/data-classes.html)

Fonts públiques:

- [Kotlin: Còpia amb copy()](https://kotlinlang.org/docs/data-classes.html#copying)
- [Kotlin: Kotlin tour, data classes](https://kotlinlang.org/docs/kotlin-tour-classes.html#data-classes)

</details>

**94. Quin és l'ús principal de la funció `findViewById` a Android?** ★★ · Full de pràctica

- A) Crear una nova activitat.
- B) Referenciar un element de la interfície gràfica d'usuari (UI) per codi.
- C) Definir les dependències del projecte.
- D) Executar una animació.

<details>
<summary>Resposta</summary>

**B.** `findViewById<Button>(R.id.botoSaludar)` busca al layout la vista amb aquest `android:id` i la retorna, per poder-li canviar el text o posar-li un *listener*. Una activitat nova s'obre amb un `Intent` i les dependències van a `build.gradle.kts`. Avui es recomana view binding, que fa la mateixa feina sense errors d'`id` ni de tipus.

Font: [Layouts amb XML › La lògica: MainActivity.kt](#/android/layouts-xml?h=la-logica-mainactivity-kt) · [Android Developers: Layouts](https://developer.android.com/develop/ui/views/layout/declaring-layout)

Fonts públiques:

- [Android Developers: L'id d'una vista](https://developer.android.com/develop/ui/views/layout/declaring-layout#id)
- [Android Developers: Activity.findViewById](https://developer.android.com/reference/android/app/Activity#findViewById(int))

</details>

**95. Què és un "atribut" en el context de la creació d'interfícies d'usuari (UI) a Android?** ★★ · Full de pràctica

- A) Una etiqueta utilitzada per a l'estil d'un element gràfic.
- B) Un tipus de base de dades per a emmagatzemar la informació de la interfície.
- C) Una característica que descriu les propietats d'un element de la interfície d'usuari (UI).
- D) Un contenidor que agrupa i col·loca altres vistes.

<details>
<summary>Resposta</summary>

**C.** Cada atribut (`android:id`, `layout_width`, `text`, `padding`...) dona valor a una propietat de la vista: la mida, el text, el color, la posició. Un estil sí que agrupa atributs, però l'atribut no és l'estil. El contenidor de la D és un `ViewGroup`.

Font: [Layouts amb XML › Atributs comuns](#/android/layouts-xml?h=atributs-comuns) · [Android Developers: Layouts](https://developer.android.com/develop/ui/views/layout/declaring-layout)

Fonts públiques:

- [Android Developers: Atributs d'un layout](https://developer.android.com/develop/ui/views/layout/declaring-layout#attributes)
- [Android Developers: Recurs de layout](https://developer.android.com/guide/topics/resources/layout-resource)

</details>

**96. Què representa un *layout* en Android?** ★★ · Full de pràctica

- A) Un fitxer que defineix l'aparença d'una activitat o d'una vista.
- B) La classe que guarda les dades d'una pantalla quan es gira el mòbil.
- C) El fitxer on es declaren les Activities i els permisos de l'app.
- D) Una llista de colors i textos de l'app.

<details>
<summary>Resposta</summary>

**A.** El layout és l'estructura visual de la pantalla, normalment en un XML de `res/layout/` que l'Activity carrega amb `setContentView`. La B és el ViewModel, la C l'`AndroidManifest.xml` i la D són els recursos de `values/`.

Font: [Layouts amb XML › Com funciona](#/android/layouts-xml?h=com-funciona) · [Android Developers: Layouts](https://developer.android.com/develop/ui/views/layout/declaring-layout)

Fonts públiques:

- [Android Developers: Escriure el layout en XML](https://developer.android.com/develop/ui/views/layout/declaring-layout#write)
- [Android Developers: Carregar el layout](https://developer.android.com/develop/ui/views/layout/declaring-layout#load)

</details>

**97. Quin atribut ajusta l'espai entre el contingut d'una vista i la seva vora interna?** ★★ · Full de pràctica

- A) `layout_margin`
- B) `layout_gravity`
- C) `padding`
- D) `layout_weight`

<details>
<summary>Resposta</summary>

**C.** El *padding* és espai **dins** la vista, entre la vora i el contingut. El marge (`layout_margin`) és espai **fora**, entre la vista i les veïnes.

Font: [Layouts amb XML › Atributs comuns](#/android/layouts-xml?h=atributs-comuns) · [Android Developers: Layouts](https://developer.android.com/develop/ui/views/layout/declaring-layout)

Fonts públiques:

- [Android Developers: Mida, padding i marges](https://developer.android.com/develop/ui/views/layout/declaring-layout#SizePaddingMargins)
- [Android Developers: View padding (referència)](https://developer.android.com/reference/android/view/View#attr_android:padding)

</details>

**98. En un `LinearLayout`, què controla l'atribut `orientation`?** ★★ · Full de pràctica

- A) Si la pantalla es pot girar o no.
- B) La direcció en què es distribueixen els elements.
- C) L'alineació del text dins de cada element.
- D) L'ordre en què es dibuixen els elements, d'endavant cap enrere.

<details>
<summary>Resposta</summary>

**B.** Amb `vertical` els fills van un sota l'altre i amb `horizontal`, un al costat de l'altre. No té res a veure amb girar el mòbil.

Font: [Layouts amb XML › LinearLayout](#/android/layouts-xml?h=linearlayout) · [Android Developers: LinearLayout](https://developer.android.com/develop/ui/views/layout/linear)

Fonts públiques:

- [Android Developers: LinearLayout orientation (referència)](https://developer.android.com/reference/android/widget/LinearLayout#attr_android:orientation)
- [Android Developers: Layouts habituals (LinearLayout)](https://developer.android.com/develop/ui/views/layout/declaring-layout#CommonLayouts)

</details>

**99. Quin atribut d'un `ConstraintLayout` vincula un element amb la part superior del contenidor?** ★★ · Full de pràctica

- A) `layout_alignParentTop`
- B) `layout_gravity="top"`
- C) `layout_constraintBottom_toTopOf`
- D) `layout_constraintTop_toTopOf`

<details>
<summary>Resposta</summary>

**D.** `app:layout_constraintTop_toTopOf="parent"` enganxa la part de dalt de la vista a la part de dalt del pare. La A és de `RelativeLayout`, la B de `LinearLayout` i `FrameLayout`, i la C posaria la vista **per sobre** de l'altre element.

Font: [Layouts amb XML › ConstraintLayout](#/android/layouts-xml?h=constraintlayout) · [Android Developers: ConstraintLayout](https://developer.android.com/develop/ui/views/layout/constraint-layout)

Fonts públiques:

- [Android Developers: Posició relativa al pare](https://developer.android.com/develop/ui/views/layout/constraint-layout#parent)
- [Android Developers: ConstraintLayout.LayoutParams topToTop](https://developer.android.com/reference/androidx/constraintlayout/widget/ConstraintLayout.LayoutParams#topToTop)

</details>

**100. En un `LinearLayout` horitzontal, com fas que un element ocupi tot l'espai disponible restant?** ★★ · Full de pràctica

- A) Configurant l'atribut `layout_width` amb el valor `0dp` (i donant-li `layout_weight`).
- B) Configurant l'atribut `layout_width` amb el valor `wrap_content`.
- C) Posant `gravity="fill"` al `LinearLayout`.
- D) Posant `padding="0dp"` a l'element.

<details>
<summary>Resposta</summary>

**A.** Amb `layout_width="0dp"` i `layout_weight="1"`, l'element es queda l'espai que no fan servir els altres. El `0dp` sol no n'hi ha prou: sense pes, la vista no ocuparia res.

Font: [Layouts amb XML › LinearLayout](#/android/layouts-xml?h=linearlayout) · [Android Developers: LinearLayout](https://developer.android.com/develop/ui/views/layout/linear)

Fonts públiques:

- [Android Developers: Donar prioritat amb el pes](https://developer.android.com/develop/ui/views/layout/linear#prioritize-weight)
- [Android Developers: LinearLayout.LayoutParams layout_weight](https://developer.android.com/reference/android/widget/LinearLayout.LayoutParams#attr_android:layout_weight)

</details>

**101. Quin atribut estableix l'alineació d'un element dins d'un `LinearLayout`?** ★★ · Full de pràctica

- A) `gravity`
- B) `orientation`
- C) `layout_gravity`
- D) `textAlignment`

<details>
<summary>Resposta</summary>

**C.** `layout_gravity` col·loca **la vista** dins del seu pare. `gravity` col·loca **el contingut** dins de la vista, i `textAlignment` només alinea el text.

Font: [Layouts amb XML › Atributs comuns](#/android/layouts-xml?h=atributs-comuns) · [Android Developers: LinearLayout](https://developer.android.com/develop/ui/views/layout/linear)

Fonts públiques:

- [Android Developers: LinearLayout.LayoutParams layout_gravity](https://developer.android.com/reference/android/widget/LinearLayout.LayoutParams#attr_android:layout_gravity)
- [Android Developers: LinearLayout gravity (referència)](https://developer.android.com/reference/android/widget/LinearLayout#attr_android:gravity)

</details>

**102. Què fa l'atribut `layout_weight` en un `LinearLayout`?** ★★ · Full de pràctica

- A) Defineix el gruix de la vora de l'element.
- B) Estableix la mida relativa d'un element en relació amb el seu contenidor.
- C) Indica l'ordre en què es dibuixen els elements.
- D) Fixa la mida mínima del text en `sp`.

<details>
<summary>Resposta</summary>

**B.** El pes reparteix l'espai lliure del `LinearLayout` en proporció: dos elements amb `layout_weight="1"` es queden la meitat cadascun. Per repartir tota la mida, es posa la dimensió a `0dp`.

Font: [Layouts amb XML › LinearLayout](#/android/layouts-xml?h=linearlayout) · [Android Developers: LinearLayout](https://developer.android.com/develop/ui/views/layout/linear)

Fonts públiques:

- [Android Developers: Pes del layout (layout_weight)](https://developer.android.com/develop/ui/views/layout/linear#Weight)
- [Android Developers: Distribució igual (0dp i pes)](https://developer.android.com/develop/ui/views/layout/linear#equal-weight)

</details>

**103. Quina classe s'utilitza per crear una barra de menú inferior?** ★★ · Full de pràctica

- A) `MaterialToolbar`
- B) `BottomNavigationView`
- C) `TabLayout`
- D) `PopupMenu`

<details>
<summary>Resposta</summary>

**B.** `BottomNavigationView` mostra de tres a cinc destinacions a baix de la pantalla, a partir d'un fitxer de `res/menu/`. La `MaterialToolbar` és la barra de dalt, `TabLayout` fa pestanyes i `PopupMenu` és un menú emergent.

Font: [Menús › Barra de navegació inferior](#/android/menus?h=barra-de-navegacio-inferior) · [Android Developers: BottomNavigationView](https://developer.android.com/reference/com/google/android/material/bottomnavigation/BottomNavigationView)

Fonts públiques:

- [Android Developers: BottomNavigationView (referència)](https://developer.android.com/reference/com/google/android/material/bottomnavigation/BottomNavigationView)
- [Android Developers: NavigationBarView.setOnItemSelectedListener](https://developer.android.com/reference/com/google/android/material/navigation/NavigationBarView#setOnItemSelectedListener(com.google.android.material.navigation.NavigationBarView.OnItemSelectedListener))

</details>

**104. En quin component es recomana carregar un Fragment?** ★★ · Full de pràctica

- A) `FragmentContainerView`
- B) `ScrollView`
- C) `RecyclerView`
- D) Directament a l'`AndroidManifest.xml`

<details>
<summary>Resposta</summary>

**A.** El `FragmentContainerView` és el forat del layout de l'Activity on es dibuixa el Fragment. Pot carregar-ne un de fix amb `android:name` o quedar buit perquè el codi hi faci `replace`.

Font: [Fragments › On es posa el Fragment](#/android/fragments?h=on-es-posa-el-fragment) · [Android Developers: Crear un Fragment](https://developer.android.com/guide/fragments/create)

Fonts públiques:

- [Android Developers: Afegir un Fragment des de l'XML](https://developer.android.com/guide/fragments/create#add-xml)
- [Android Developers: FragmentContainerView (referència)](https://developer.android.com/reference/androidx/fragment/app/FragmentContainerView)

</details>

**105. Quin mètode afegeix un Fragment a l'historial de navegació (la pila d'enrere)?** ★★ · Full de pràctica

- A) `commit()`
- B) `replace()`
- C) `popBackStack()`
- D) `addToBackStack()`

<details>
<summary>Resposta</summary>

**D.** `addToBackStack(null)` desa la transacció a la pila: en prémer Enrere es desfà i torna el Fragment anterior. `commit()` executa la transacció i `popBackStack()` fa el contrari: treu l'última de la pila.

Font: [Fragments › La pila d'enrere](#/android/fragments?h=la-pila-d-enrere) · [Android Developers: FragmentManager](https://developer.android.com/guide/fragments/fragmentmanager)

Fonts públiques:

- [Android Developers: FragmentTransaction.addToBackStack](https://developer.android.com/reference/androidx/fragment/app/FragmentTransaction#addToBackStack(java.lang.String))
- [Android Developers: Transaccions i pila d'enrere](https://developer.android.com/guide/fragments/fragmentmanager#perform)

</details>

**106. Quina classe gestiona la llista de dades dins d'un `RecyclerView`?** ★★ · Full de pràctica

- A) L'adaptador (`RecyclerAdapter`, una classe que hereta de `RecyclerView.Adapter`).
- B) El `LayoutManager`.
- C) El `ViewHolder`.
- D) L'`Activity`.

<details>
<summary>Resposta</summary>

**A.** L'adaptador rep la llista, diu quants elements hi ha (`getItemCount`) i omple cada fila (`onBindViewHolder`). Al full apareix com a `RecyclerAdapter`: és el nom de la classe pròpia, que hereta de `RecyclerView.Adapter`. El `LayoutManager` només col·loca les files.

Font: [RecyclerView › Com funciona](#/android/recyclerview?h=com-funciona) · [Android Developers: RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview)

Fonts públiques:

- [Android Developers: Classes clau de RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview#key-classes)
- [Android Developers: Implementar l'adaptador](https://developer.android.com/develop/ui/views/layout/recyclerview#implement-adapter)

</details>

**107. Quina és la funció principal del `ViewHolder` en un `RecyclerView`?** ★★ · Full de pràctica

- A) Decidir si la llista es mostra en vertical o en graella.
- B) Descarregar les dades d'internet.
- C) Vincular les dades amb les vistes.
- D) Comptar quants elements té la llista.

<details>
<summary>Resposta</summary>

**C.** El ViewHolder guarda les vistes d'una fila (els `TextView`, `ImageView`...) perquè l'adaptador hi posi les dades a `onBindViewHolder` sense buscar-les cada vegada. La A és feina del `LayoutManager` i la D, de `getItemCount`.

Font: [RecyclerView › Com funciona](#/android/recyclerview?h=com-funciona) · [Android Developers: RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview)

Fonts públiques:

- [Android Developers: RecyclerView.ViewHolder (referència)](https://developer.android.com/reference/androidx/recyclerview/widget/RecyclerView.ViewHolder)
- [Android Developers: Implementar l'adaptador](https://developer.android.com/develop/ui/views/layout/recyclerview#implement-adapter)

</details>

**108. Com se sap quin layout s'utilitza com a plantilla de cada fila d'un `RecyclerView`?** ★★ · Full de pràctica

- A) Mirant l'atribut `android:layout` del `RecyclerView` a l'XML.
- B) Examinant el codi de la classe Adapter, a la funció `onCreateViewHolder()`.
- C) Mirant el `LayoutManager` que s'ha configurat a l'Activity.
- D) Al fitxer `AndroidManifest.xml`.

<details>
<summary>Resposta</summary>

**B.** A `onCreateViewHolder` s'infla el layout de la fila, per exemple `ItemTascaBinding.inflate(...)` o `inflate(R.layout.item_tasca, parent, false)`. El `LayoutManager` diu on van les files, no com són.

Font: [RecyclerView › L'adaptador: TascaAdapter.kt](#/android/recyclerview?h=l-adaptador-tascaadapter-kt) · [Android Developers: RecyclerView](https://developer.android.com/develop/ui/views/layout/recyclerview)

Fonts públiques:

- [Android Developers: RecyclerView.Adapter.onCreateViewHolder](https://developer.android.com/reference/androidx/recyclerview/widget/RecyclerView.Adapter#onCreateViewHolder(android.view.ViewGroup,int))
- [Android Developers: Planificar el layout](https://developer.android.com/develop/ui/views/layout/recyclerview#plan-your-layout)

</details>

**109. Què representa un *drawable* a Android?** ★★ · Full de pràctica

- A) Recursos d'imatge o gràfics.
- B) Una vista que es pot dibuixar amb el dit.
- C) Un fitxer amb els textos de l'app.
- D) Una animació entre dues Activities.

<details>
<summary>Resposta</summary>

**A.** Un *drawable* és qualsevol cosa que es pot dibuixar: imatges PNG o JPG, vectors XML, formes amb fons arrodonit... Van a `res/drawable/` i es fan servir amb `@drawable/nom`.

Font: [Recursos › Tipus d'imatge i icones](#/android/recursos?h=tipus-d-imatge-i-icones) · [Android Developers: Recursos drawable](https://developer.android.com/guide/topics/resources/drawable-resource)

Fonts públiques:

- [Android Developers: Visió general dels drawables](https://developer.android.com/develop/ui/views/graphics/drawables)
- [Android Developers: Drawable (referència)](https://developer.android.com/reference/android/graphics/drawable/Drawable)

</details>

**110. Quina és la diferència entre *margin* i *padding*?** ★★ · Full de pràctica

- A) Són el mateix, però *margin* es fa servir en vertical i *padding* en horitzontal.
- B) *Margin* és dins del contingut i *padding*, fora de l'element.
- C) *Padding* només funciona en botons i *margin* en qualsevol vista.
- D) *Padding* és dins del contingut i *margin*, fora de l'element.

<details>
<summary>Resposta</summary>

**D.** El *padding* separa la vora de la vista del seu contingut. El *margin* separa la vista de les veïnes o del pare. Si la vista té fons de color, el *padding* queda pintat i el *margin* no.

Font: [Layouts amb XML › Atributs comuns](#/android/layouts-xml?h=atributs-comuns) · [Android Developers: Layouts](https://developer.android.com/develop/ui/views/layout/declaring-layout)

Fonts públiques:

- [Android Developers: Mida, padding i marges](https://developer.android.com/develop/ui/views/layout/declaring-layout#SizePaddingMargins)
- [Android Developers: ViewGroup.MarginLayoutParams layout_margin](https://developer.android.com/reference/android/view/ViewGroup.MarginLayoutParams#attr_android:layout_margin)

</details>

**111. On es defineixen els textos literals que fa servir l'aplicació?** ★★ · Full de pràctica

- A) `values/colors.xml`
- B) `values/strings.xml`
- C) `layout/activity_main.xml`
- D) `AndroidManifest.xml`

<details>
<summary>Resposta</summary>

**B.** Els textos van a `res/values/strings.xml` i es fan servir amb `@string/nom` des de l'XML o `getString(R.string.nom)` des del codi. Així es poden traduir i canviar en un sol lloc.

Font: [Recursos › Textos: strings.xml](#/android/recursos?h=textos-strings-xml) · [Android Developers: String resources](https://developer.android.com/guide/topics/resources/string-resource)

Fonts públiques:

- [Android Developers: Recurs de text (String)](https://developer.android.com/guide/topics/resources/string-resource#String)
- [Android Developers: Localitzar l'app](https://developer.android.com/guide/topics/resources/localization#move-strings-xml)

</details>

**112. Què és Gradle en el context d'Android?** ★★ · Full de pràctica

- A) El llenguatge de programació de les apps Android.
- B) L'emulador que fa córrer l'app a l'ordinador.
- C) Una eina de construcció i automatització de projectes.
- D) La base de dades interna del mòbil.

<details>
<summary>Resposta</summary>

**C.** Gradle compila el codi, baixa les dependències i empaqueta l'app (APK o AAB). La seva configuració és als fitxers `build.gradle.kts` (o `build.gradle` en projectes antics).

Font: [Primera app › Configuració de Gradle](#/android/primera-app?h=configuracio-de-gradle) · [Android Developers: Configurar la compilació](https://developer.android.com/build)

Fonts públiques:

- [Android Developers: Visió general de la compilació amb Gradle](https://developer.android.com/build/gradle-build-overview)
- [Android Developers: Configurar la compilació](https://developer.android.com/build)

</details>

**113. Com s'afegeix una dependència a una app Android amb Gradle?** ★★ · Full de pràctica

- A) Copiant el codi de la biblioteca dins de `MainActivity.kt`.
- B) Declarant-la a l'`AndroidManifest.xml`.
- C) Especificant-la al fitxer `build.gradle` (o `build.gradle.kts`) del mòdul.
- D) Afegint-la a `local.properties`.

<details>
<summary>Resposta</summary>

**C.** Es declara al bloc `dependencies` de `app/build.gradle.kts`, per exemple `implementation(libs.material)` o `implementation("com.google.android.material:material:1.14.0")`, i després es sincronitza el projecte.

Font: [Primera app › Configuració de Gradle](#/android/primera-app?h=configuracio-de-gradle) · [Android Developers: Dependències](https://developer.android.com/build/dependencies)

Fonts públiques:

- [Android Developers: Afegir una dependència](https://developer.android.com/build/dependencies#add-dependency)
- [Android Developers: Dependències externes a Gradle](https://developer.android.com/build/gradle-build-overview#external-dependencies)

</details>

### Preguntes generades per Claude (no del full)

<p class="generades-nota">Aquestes 6 preguntes no surten al full de pràctica. Les ha escrites Claude a partir dels apunts per cobrir temes que encara no sortien al test. Compten al recompte, però no formen part de les 25 extra del full.</p>

**114. Obres una Activity per primera vegada. En quin ordre es criden els mètodes del seu cicle de vida?** ★★ · <span class="tag tag-ia">Generada per Claude</span>

- A) `onStart` → `onCreate` → `onResume`
- B) `onResume` → `onStart` → `onCreate`
- C) `onCreate` → `onResume` → `onStart`
- D) `onCreate` → `onStart` → `onResume`

<details>
<summary>Resposta</summary>

**D.** `onCreate` prepara la pantalla i carrega el layout, `onStart` la fa visible i `onResume` la deixa a punt perquè l'usuari hi interactuï. En sortir es fa el camí contrari: `onPause`, `onStop` i, si es tanca, `onDestroy`.

Font: [Cicle de vida › Com funciona](#/android/cicle-de-vida?h=com-funciona) · [Android Developers: Cicle de vida de l'Activity](https://developer.android.com/guide/components/activities/activity-lifecycle)

Fonts públiques:

- [Android Developers: Callbacks del cicle de vida](https://developer.android.com/guide/components/activities/activity-lifecycle#lifecycle-callbacks)
- [Android Developers: Activity.onResume](https://developer.android.com/reference/android/app/Activity#onResume())

</details>

**115. Amb view binding activat, quina classe es genera per al layout `activity_detall.xml`?** ★★ · <span class="tag tag-ia">Generada per Claude</span>

- A) `ActivityDetallBinding`
- B) `DetallActivityBinding`
- C) `activity_detallBinding`
- D) `ActivityDetall`

<details>
<summary>Resposta</summary>

**A.** El nom surt del **fitxer**, no de l'Activity: cada paraula amb majúscula, sense `_`, i `Binding` al final. Després s'hi accedeix amb `ActivityDetallBinding.inflate(layoutInflater)` i `setContentView(binding.root)`.

Font: [View binding › Com funciona](#/android/view-binding?h=com-funciona) · [Android Developers: View binding](https://developer.android.com/topic/libraries/view-binding)

Fonts públiques:

- [Android Developers: Ús del view binding](https://developer.android.com/topic/libraries/view-binding#usage)
- [Android Developers: Activar el view binding](https://developer.android.com/topic/libraries/view-binding#setup)

</details>

**116. `MainActivity` obre `DetallActivity` i li ha de passar el nom d'un producte. Com ho fas?** ★★ · <span class="tag tag-ia">Generada per Claude</span>

- A) Guardant el nom en una variable `var` de `MainActivity` i llegint-la des de `DetallActivity`.
- B) Amb `intent.putExtra("producte", nom)` abans de `startActivity`, i `intent.getStringExtra("producte")` a la destinació.
- C) Amb `setContentView(R.layout.activity_detall)` i el nom com a segon paràmetre.
- D) Escrivint el nom a `strings.xml` des del codi.

<details>
<summary>Resposta</summary>

**B.** Els **extras** són dades amb una clau que viatgen dins de l'`Intent`. La pantalla de destinació les llegeix amb la mateixa clau. Convé guardar la clau en una constant per no equivocar-se.

Font: [Navegació › Intent explícit](#/android/navegacio?h=intent-explicit) · [Android Developers: Intents i filtres](https://developer.android.com/guide/components/intents-filters)

Fonts públiques:

- [Android Developers: Intent.putExtra](https://developer.android.com/reference/android/content/Intent#putExtra(java.lang.String,%20java.lang.String))
- [Android Developers: Intent.getStringExtra](https://developer.android.com/reference/android/content/Intent#getStringExtra(java.lang.String))

</details>

**117. Quin tipus d'Intent fas servir per obrir una pàgina web al navegador del mòbil?** ★ · <span class="tag tag-ia">Generada per Claude</span>

- A) Un intent explícit: `Intent(this, NavegadorActivity::class.java)`
- B) Un `Toast` amb l'adreça.
- C) Un intent implícit: `Intent(Intent.ACTION_VIEW, Uri.parse(adreca))`
- D) Un Fragment amb `addToBackStack()`.

<details>
<summary>Resposta</summary>

**C.** Un intent **implícit** diu **què** vols fer (veure una adreça) i el sistema busca l'app que ho pot fer. L'explícit només serveix per obrir classes de la teva app. Convé capturar `ActivityNotFoundException` per si no hi ha cap app que ho pugui obrir.

Font: [Navegació › Intent implícit](#/android/navegacio?h=intent-implicit) · [Android Developers: Intents i filtres](https://developer.android.com/guide/components/intents-filters)

Fonts públiques:

- [Android Developers: Tipus d'intents](https://developer.android.com/guide/components/intents-filters#Types)
- [Android Developers: Intent.ACTION_VIEW](https://developer.android.com/reference/android/content/Intent#ACTION_VIEW)

</details>

**118. Quants fills directes pot tenir un `ScrollView`?** ★ · <span class="tag tag-ia">Generada per Claude</span>

- A) Un de sol: normalment un `LinearLayout` amb la resta d'elements a dins.
- B) Tants com calgui.
- C) Exactament dos: la capçalera i el contingut.
- D) Cap: el contingut es passa des del codi.

<details>
<summary>Resposta</summary>

**A.** El `ScrollView` només admet **un fill directe**. S'hi posa un contenidor (sovint un `LinearLayout` vertical amb alçada `wrap_content`) i els elements van dins d'aquest contenidor.

Font: [Layouts amb XML › ScrollView](#/android/layouts-xml?h=scrollview) · [Android Developers: ScrollView](https://developer.android.com/reference/android/widget/ScrollView)

Fonts públiques:

- [Android Developers: ScrollView (referència)](https://developer.android.com/reference/android/widget/ScrollView)
- [Android Developers: Layouts habituals](https://developer.android.com/develop/ui/views/layout/declaring-layout#CommonLayouts)

</details>

**119. Fas servir un `ListAdapter`. Com li dones una llista nova perquè actualitzi només les files que han canviat?** ★ · <span class="tag tag-ia">Generada per Claude</span>

- A) Canviant la llista i cridant `notifyDataSetChanged()`.
- B) Creant un adaptador nou cada vegada.
- C) Cridant `getItemCount()` amb la llista nova.
- D) Amb `submitList(llistaNova)`: el `DiffUtil.ItemCallback` compara les dues llistes.

<details>
<summary>Resposta</summary>

**D.** `submitList` passa la llista nova i `DiffUtil` calcula les diferències amb `areItemsTheSame` (mateix element, per l'`id`) i `areContentsTheSame` (es veu igual). Només es redibuixen les files que canvien, i amb animació.

Font: [RecyclerView › Quan la llista canvia: ListAdapter](#/android/recyclerview?h=quan-la-llista-canvia-listadapter) · [Android Developers: ListAdapter](https://developer.android.com/reference/androidx/recyclerview/widget/ListAdapter)

Fonts públiques:

- [Android Developers: ListAdapter.submitList](https://developer.android.com/reference/androidx/recyclerview/widget/ListAdapter#submitList(java.util.List%3CT%3E))
- [Android Developers: DiffUtil.ItemCallback](https://developer.android.com/reference/androidx/recyclerview/widget/DiffUtil.ItemCallback)

</details>

</details>
