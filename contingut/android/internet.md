# Connexió a Internet

Demanar dades a un servidor amb Retrofit i mostrar-les.

## Per a què serveix

Moltes apps mostren dades que són en un servidor: un catàleg, notícies, comandes. **Retrofit** és una biblioteca que converteix les peticions al servidor en funcions de Kotlin, i les respostes en objectes.

> L'adreça `https://example.com/api/` és **només d'exemple** i no retorna aquestes dades. Per provar el codi hi has de posar l'adreça d'un servidor teu.

## Com funciona

- El model és **client i servidor**: l'app (client) fa una petició i el servidor respon.
- La comunicació fa servir **HTTP**; la versió xifrada és **HTTPS**.
- Les dades solen venir en **JSON**, un format de text amb parelles de nom i valor.

| Mètode HTTP | Serveix per |
| --- | --- |
| `GET` | Llegir dades |
| `POST` | Enviar dades noves |
| `PUT` | Substituir (o crear) un element concret |
| `DELETE` | Esborrar |

Una petició pot trigar. Si la fas al **fil principal** (el que dibuixa la pantalla), l'app es quedaria congelada, i Android ho impedeix amb `NetworkOnMainThreadException`. Per això es fa de manera **asíncrona**, amb **corrutines**: una funció `suspend` pot esperar sense bloquejar la pantalla.

## Preparar el projecte

### El permís: AndroidManifest.xml

Va fora de l'etiqueta `application`.

```xml
<uses-permission android:name="android.permission.INTERNET" />
```

### Les biblioteques: app/build.gradle.kts

```kotlin
android {
    buildFeatures {
        viewBinding = true
    }
}

dependencies {
    implementation("com.squareup.retrofit2:retrofit:3.0.0")
    implementation("com.squareup.retrofit2:converter-gson:3.0.0")
    implementation("androidx.activity:activity:1.13.0")
    implementation("androidx.lifecycle:lifecycle-viewmodel-ktx:2.11.1")
    implementation("androidx.lifecycle:lifecycle-livedata-ktx:2.11.1")
}
```

## Exemple de codi

Demanar una llista de llibres i mostrar-ne els títols.

### La resposta que esperem

```text
{
  "books": [
    { "title": "Llibre de prova", "pages": 120 }
  ]
}
```

### Les dades: Llibre.kt

**Gson** converteix el JSON en objectes. `@SerializedName` diu quin nom té el camp al JSON quan a Kotlin en vols un altre.

```kotlin
import com.google.gson.annotations.SerializedName

data class Llibre(
    @SerializedName("title") val titol: String,
    @SerializedName("pages") val pagines: Int
)

data class RespostaLlibres(
    @SerializedName("books") val llibres: List<Llibre>
)
```

### Les peticions: LlibresApi.kt

Una **interfície** amb una funció per cada petició. `@GET` indica el mètode i el camí.

```kotlin
import retrofit2.Response
import retrofit2.http.GET

interface LlibresApi {
    @GET("books")
    suspend fun obtenirLlibres(): Response<RespostaLlibres>
}
```

### La configuració: Xarxa.kt

`object` crea una sola instància per a tota l'app. L'adreça base ha d'acabar en `/`; aquí la petició anirà a `https://example.com/api/books`.

```kotlin
import retrofit2.Retrofit
import retrofit2.converter.gson.GsonConverterFactory

object Xarxa {
    private val retrofit = Retrofit.Builder()
        .baseUrl("https://example.com/api/")
        .addConverterFactory(GsonConverterFactory.create())
        .build()

    val api: LlibresApi = retrofit.create(LlibresApi::class.java)
}
```

### El repositori: LlibresRepositori.kt

Converteix la resposta en una llista, o llança un error si el servidor no ha respost bé.

```kotlin
import java.io.IOException

class LlibresRepositori(private val api: LlibresApi = Xarxa.api) {
    suspend fun llibres(): List<Llibre> {
        val resposta = api.obtenirLlibres()
        if (!resposta.isSuccessful) {
            throw IOException("Error del servidor: ${resposta.code()}")
        }
        return resposta.body()?.llibres ?: emptyList()
    }
}
```

### El ViewModel: LlibresViewModel.kt

`viewModelScope` és l'àmbit on s'executa la corrutina; es cancel·la sola quan el ViewModel desapareix. Mira [Arquitectura](#/android/arquitectura).

```kotlin
import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.google.gson.JsonParseException
import java.io.IOException
import kotlinx.coroutines.launch

class LlibresViewModel : ViewModel() {
    private val repositori = LlibresRepositori()

    private val _text = MutableLiveData<String>()
    val text: LiveData<String> = _text

    fun carregar() {
        _text.value = "Carregant..."
        viewModelScope.launch {
            _text.value = try {
                val llibres = repositori.llibres()
                if (llibres.isEmpty()) "No hi ha llibres"
                else llibres.joinToString("\n") { it.titol }
            } catch (e: IOException) {
                "No s'ha pogut connectar"
            } catch (e: JsonParseException) {
                "La resposta no té el format esperat"
            }
        }
    }
}
```

### La pantalla: MainActivity.kt

El layout té un `Button` `botoCarregar` i un `TextView` `textResultat`.

```kotlin
import android.os.Bundle
import androidx.activity.viewModels
import androidx.appcompat.app.AppCompatActivity
// Android Studio t'afegirà l'import d'ActivityMainBinding

class MainActivity : AppCompatActivity() {
    private lateinit var binding: ActivityMainBinding
    private val viewModel: LlibresViewModel by viewModels()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        viewModel.text.observe(this) { binding.textResultat.text = it }
        binding.botoCarregar.setOnClickListener { viewModel.carregar() }
    }
}
```

Per a llistes llargues, mostra les dades amb un [RecyclerView](#/android/recyclerview) i passa-les a un `ListAdapter` amb `submitList`.

## Altres maneres que veuràs

- `CoroutineScope(Dispatchers.IO).launch` amb `runOnUiThread` dins de l'Activity. Funciona, però la corrutina no s'atura quan es tanca la pantalla. És millor `viewModelScope`.
- `lifecycleScope.launch` a l'Activity: s'atura amb la pantalla, però la petició es perd en girar.
- Amb funcions `suspend`, Retrofit ja fa la petició fora del fil principal.

## Gson o kotlinx.serialization

Gson és fàcil per començar, però està en manteniment i els seus autors no el recomanen per a Android: en les versions publicades, on el codi es redueix, pot fallar. L'alternativa que proposen és **kotlinx.serialization**, per a la qual Retrofit també té un convertidor (`converter-kotlinx-serialization`). [Més informació](https://github.com/google/gson).

## Errors habituals

- Oblidar el permís `INTERNET`: la petició falla.
- Fer servir `http://`: Android bloqueja per defecte el trànsit sense xifrar.
- Una adreça base amb camí que no acaba en `/`: l'app es tanca en crear Retrofit.
- Repetir el camí: si la base ja acaba en `books/`, no tornis a posar `books` a `@GET`.
- No controlar els errors: sense connexió l'app es tanca.
- Escriure claus o contrasenyes al codi i pujar-les a un repositori.

## Per repassar

1. Quin permís cal per connectar-se a Internet?
2. Per què no es pot fer una petició al fil principal?
3. Per a què serveix `@SerializedName`?
4. On acaba la petició si la base és `https://example.com/api/` i poses `@GET("books")`?

<details>
<summary>Respostes</summary>

1. `android.permission.INTERNET`.
2. La pantalla es quedaria congelada, i Android ho impedeix.
3. Relaciona un camp del JSON amb una propietat de Kotlin.
4. A `https://example.com/api/books`.

</details>

## Fonts públiques

- [Retrofit](https://github.com/square/retrofit)
- [Connectar-se a la xarxa](https://developer.android.com/develop/connectivity/network-ops/connecting)
- [Gson](https://github.com/google/gson)
- [Presentació de Google: Connect to the Internet](https://goo.gle/2Nlr9jc)
