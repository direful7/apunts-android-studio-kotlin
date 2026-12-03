# Exercicis

Prova de resoldre'ls abans d'obrir la solució.

## Comptar aprovats

A partir d'una llista de notes, mostra quantes són un 5 o més.

<details>
<summary>Solució</summary>

```kotlin
fun main() {
    val notes = listOf(4, 7, 5, 9, 3)
    var aprovades = 0

    for (nota in notes) {
        if (nota >= 5) aprovades++
    }

    println("Aprovades: $aprovades")   // Aprovades: 3
}
```

</details>

Tema relacionat: [Fonaments de Kotlin](#/kotlin/fonaments)

## Botó per esborrar

A la pantalla de la salutació, afegeix un botó que buidi el camp i el resultat.

<details>
<summary>Solució</summary>

Al layout, sota el botó de saludar:

```xml
<Button
    android:id="@+id/botoEsborrar"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="@string/esborrar" />
```

A `strings.xml`:

```xml
<string name="esborrar">Esborrar</string>
```

Dins d'`onCreate`:

```kotlin
val botoEsborrar = findViewById<Button>(R.id.botoEsborrar)

botoEsborrar.setOnClickListener {
    entradaNom.text.clear()
    textResultat.text = ""
}
```

</details>

Tema relacionat: [Layouts amb XML](#/android/layouts-xml)
