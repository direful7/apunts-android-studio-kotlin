# Apunts d'Android Studio amb Kotlin

Apunts de desenvolupament d'apps Android amb Kotlin i vistes XML: teoria curta i exemples de codi, en forma de web amb menú i cercador.

## Veure la web a l'ordinador

Des d'aquesta carpeta:

```bash
python -m http.server
```

Després obre `http://localhost:8000`. Obrir `index.html` amb doble clic no carrega els temes.

## Estructura

| Ruta | Què hi ha |
| --- | --- |
| `index.html` | La pàgina |
| `config.js` | El menú: seccions i temes |
| `contingut/` | Un fitxer Markdown per tema |
| `assets/` | Disseny, funcionament i tipografia |
| `plantilla.md` | Model per a un tema nou |
| `eines/revisa.py` | Revisió abans de publicar |

## Afegir un tema

1. Copia `plantilla.md` a `contingut/<carpeta>/<nom>.md` i escriu-lo.
2. Afegeix el tema a `config.js`.
3. Executa `python eines/revisa.py`.

Per mostrar un layout XML amb la vista prèvia del mòbil al costat, obre el bloc amb ` ```xml preview ` en lloc de ` ```xml `. Funciona amb un layout sencer (una sola arrel); els textos `@string/...` es busquen als `<string>` del mateix tema.

Per fer una pregunta tipus test interactiva, escriu la pregunta, una llista d'opcions `- A) ...`, `- B) ...` i, just després, un `<details>` amb `<summary>Resposta</summary>` que comenci amb la lletra correcta en negreta (`**C.**`). La web converteix les opcions en botons que diuen si l'opció triada és correcta. Mira `contingut/consulta/test.md`.

Afegeix al final del `<details>` una línia `Font:` amb l'enllaç a l'apartat dels apunts (`#/<tema>?h=<apartat>`) i a la documentació oficial.

Sota la `Font:`, afegeix `Fonts públiques:` i una llista amb dues pàgines públiques (Kotlin, Android Developers o codelabs) que expliquin el que diu la resposta. Enllaça l'apartat concret (`#ancora`) quan n'hi hagi i comprova que la pàgina respon i que l'àncora existeix.

Per fer un exercici de completar codi, obre el bloc amb ` ```kotlin fill ` o ` ```xml fill ` i escriu cada buit entre claudàtors dobles: `[[match_parent]]`. Si s'accepten diverses respostes, separa-les amb `|`: `[[val|var]]`. Just després del bloc, posa un `<details>` amb l'explicació. Mira `contingut/consulta/completa-codi.md`.

Quan un tema deixi d'estar pendent, treu `pending: true`. Quan hagis provat els exemples, treu `untested: true`.

## Publicar

La web no necessita compilació: es pot servir tal com és amb GitHub Pages, des de l'arrel del repositori. Inclou el fitxer `.nojekyll`.

## Normes de contingut

- Cap dada personal, adreça, contrasenya ni clau d'API.
- Cap PDF, presentació o enunciat de classe: la teoria es redacta amb paraules pròpies.
- Només enllaços a fonts públiques.

## Components de tercers

- [marked](https://github.com/markedjs/marked), llicència MIT: `assets/vendor/LICENSE-marked.txt`
- Tipografia Source Sans 3, llicència OFL: `assets/fonts/OFL.txt`
