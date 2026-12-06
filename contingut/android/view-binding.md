# View binding

Accedir a les vistes del layout des de Kotlin sense `findViewById`.

## Per a què serveix

Amb view binding, Android Studio genera una classe per a cada layout XML, amb una propietat per a cada vista que té `id`. Escrius menys codi i els errors surten en compilar, no quan l'app ja s'executa.

## Com funciona

- S'activa a cada mòdul, a `app/build.gradle.kts`.
- El nom de la classe surt del nom del fitxer, no del nom de l'Activity: cada paraula amb majúscula, sense `_`, i `Binding` al final.
- El nom de la propietat surt de l'`id`: `text_titol` o `textTitol` es converteixen en `textTitol`.
- Cada layout té la seva classe: no facis servir la d'una altra pantalla.

| Al projecte | Es genera |
| --- | --- |
| `activity_main.xml` | `ActivityMainBinding` |
| `item_llibre.xml` | `ItemLlibreBinding` |
| `t4_exercici2.xml` | `T4Exercici2Binding` |
| `android:id="@+id/btn_resum"` | `binding.btnResum` |
| Import | `com.example.myapp.databinding.ActivityMainBinding` (el teu paquet + `.databinding`) |
- `binding.root` és la vista arrel del layout.
- **Inflar** vol dir crear les vistes a partir de l'XML.

| | `findViewById` | View binding |
| --- | --- | --- |
| Un `id` que no és en aquest layout | Falla en executar | No compila |
| Tipus de la vista | L'has d'indicar tu | Ja és el correcte |
| Codi repetit | Una línia per vista | Cap |

**Data binding** és una altra eina, que a més permet posar expressions dins de l'XML. Si només vols arribar a les vistes, view binding és suficient i compila més de pressa.

## Activar-lo

Afegeix aquestes línies a `app/build.gradle.kts` (el del mòdul, que Android Studio marca com *Module :app*, no el del projecte), dins del bloc `android { }`. Després prem **Sync Now** a la barra groga i espera que acabi. Només cal fer-ho una vegada per mòdul.

```kotlin
android {
    buildFeatures {
        viewBinding = true
    }
}
```

## Exemple de codi

### En una Activity

Serveix per fer un comptador de clics. El layout `activity_main.xml` ha de tenir un `TextView` amb `id` `textComptador` i un `Button` amb `id` `botoSumar`.

```kotlin
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
// Android Studio t'afegirà l'import d'ActivityMainBinding

class MainActivity : AppCompatActivity() {
    private lateinit var binding: ActivityMainBinding
    private var comptador = 0

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)   // no R.layout.activity_main

        binding.botoSumar.setOnClickListener {
            comptador++
            binding.textComptador.text = comptador.toString()
        }
    }
}
```

Sempre són els mateixos quatre passos:

1. **Declarar**: `private lateinit var binding: ActivityMainBinding`. `lateinit` indica que donaràs valor a la variable abans de fer-la servir.
2. **Inflar**: `ActivityMainBinding.inflate(layoutInflater)`.
3. **Mostrar**: `setContentView(binding.root)`.
4. **Fer servir**: `binding.idDeLaVista`.

L'ordre importa: si fas servir `binding` abans d'inflar, l'app es tanca. `binding` és només el nom de la variable; el pots canviar, però igual a tota la classe. `layoutInflater` va en minúscula (`LayoutInflater` amb majúscula és la classe).

Si la plantilla del projecte busca la vista arrel amb `findViewById(R.id.main)` per ajustar els insets, pots canviar-ho per `binding.main` (l'arrel ha de tenir `android:id="@+id/main"`).

### En un Fragment

Un [fragment](#/android/fragments) pot continuar viu quan les seves vistes ja s'han destruït. Per això el binding es guarda en una variable que pot ser `null` i s'esborra a `onDestroyView`.

```kotlin
import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
// Android Studio t'afegirà l'import de FragmentPerfilBinding

class PerfilFragment : Fragment() {
    private var _binding: FragmentPerfilBinding? = null
    // Només es pot fer servir entre onCreateView i onDestroyView
    private val binding get() = _binding!!

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentPerfilBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        binding.textNom.text = "Usuari de prova"
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
```

### Amb un layout inclòs

Si reaprofites un layout amb `<include>`, posa-li un `id` per arribar a les seves vistes.

```xml
<include
    android:id="@+id/capcalera"
    layout="@layout/vista_capcalera" />
```

```kotlin
// textTitol és dins de vista_capcalera.xml
binding.capcalera.textTitol.text = "Inici"
```

### Altres llocs

- A les files d'una llista: mira [RecyclerView](#/android/recyclerview).
- Perquè no es generi la classe d'un layout concret, posa `tools:viewBindingIgnore="true"` a la seva vista arrel.

## Errors habituals

- Deixar `setContentView(R.layout.activity_main)`: es crea una altra còpia de les vistes i els botons no responen.
- No sincronitzar el projecte després d'activar-lo: la classe `...Binding` no existeix.
- No posar `android:id` a una vista: no surt al binding.
- En un fragment, no posar `_binding = null` a `onDestroyView`: les vistes antigues es queden a la memòria.

## Per repassar

1. Quina classe es genera per al layout `item_tasca.xml`?
2. Què li passes a `setContentView`?
3. Per què en un fragment s'esborra el binding?
4. Quin avantatge té respecte de `findViewById`?

<details>
<summary>Respostes</summary>

1. `ItemTascaBinding`.
2. `binding.root`.
3. Perquè el fragment pot viure més que les seves vistes.
4. No et pots equivocar d'`id` ni de tipus sense que ho digui el compilador.

</details>

## Fonts públiques

- [View binding](https://developer.android.com/topic/libraries/view-binding)
