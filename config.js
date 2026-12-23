// Menú de la web. Per afegir un tema:
//   1. Crea contingut/<carpeta>/<nom>.md a partir de plantilla.md
//   2. Afegeix aquí una línia amb id "<carpeta>/<nom>"
// pending: el tema encara no està escrit.
// untested: els exemples encara no s'han provat a Android Studio.
window.SITE = {
  sections: [
    {
      id: "kotlin",
      title: "Kotlin",
      pages: [
        { id: "kotlin/fonaments", title: "Fonaments", desc: "Variables, tipus, condicions i bucles", untested: true },
        { id: "kotlin/funcions", title: "Funcions", desc: "Reutilitzar codi amb paràmetres i resultats", untested: true },
        { id: "kotlin/classes-objectes", title: "Classes i objectes", desc: "Agrupar dades i comportament", untested: true },
        { id: "kotlin/colleccions", title: "Col·leccions", desc: "Llistes, conjunts i mapes", untested: true }
      ]
    },
    {
      id: "android",
      title: "Android amb XML",
      pages: [
        { id: "android/android-studio", title: "Android Studio", desc: "L'entorn de treball i l'emulador", untested: true },
        { id: "android/primera-app", title: "Primera app", desc: "Estructura d'un projecte i execució", untested: true },
        { id: "android/layouts-xml", title: "Layouts amb XML", desc: "Dibuixar pantalles i triar el contenidor", untested: true },
        { id: "android/recursos", title: "Recursos", desc: "Textos, colors i imatges fora del codi", untested: true },
        { id: "android/temes-estils", title: "Temes i estils", desc: "L'aspecte de tota l'app, el mode fosc i els estils", untested: true },
        { id: "android/view-binding", title: "View binding", desc: "Accedir a les vistes sense findViewById", untested: true },
        { id: "android/fragments", title: "Fragments", desc: "Parts reutilitzables d'una pantalla", untested: true },
        { id: "android/navegacio", title: "Navegació", desc: "Passar d'una pantalla a una altra", untested: true },
        { id: "android/menus", title: "Menús", desc: "Barra superior i navegació inferior", untested: true },
        { id: "android/cicle-de-vida", title: "Cicle de vida", desc: "Estats d'una Activity i d'un Fragment", untested: true },
        { id: "android/arquitectura", title: "Arquitectura", desc: "Separar la interfície de les dades", untested: true },
        { id: "android/persistencia", title: "Persistència", desc: "Desar dades al dispositiu", untested: true },
        { id: "android/recyclerview", title: "RecyclerView", desc: "Mostrar llistes llargues", untested: true },
        { id: "android/internet", title: "Connexió a Internet", desc: "Demanar dades a un servidor amb Retrofit", untested: true },
        { id: "android/workmanager", title: "Repositori i WorkManager", desc: "Tasques en segon pla", untested: true },
        { id: "android/disseny-ui", title: "Disseny d'interfície", desc: "Material Design: colors, lletra i accessibilitat", untested: true },
        { id: "android/components", title: "Components", desc: "Botons, targetes, diàlegs i camps de text", untested: true }
      ]
    },
    {
      id: "exemples",
      title: "Exemples d'exercicis",
      pages: [
        { id: "exemples/activities", title: "Activities i esdeveniments", desc: "14 exercicis resolts: formularis, Intents, menús i diàlegs", untested: true },
        { id: "exemples/fragments", title: "Fragments", desc: "7 exercicis resolts: canviar, tornar enrere i passar dades", untested: true },
        { id: "exemples/recyclerview", title: "RecyclerView", desc: "5 exercicis resolts: llistes, colors per fila i clics", untested: true }
      ]
    },
    {
      id: "consulta",
      title: "Consulta",
      pages: [
        { id: "consulta/codi", title: "Fragments de codi", desc: "Tots els exemples en una sola pàgina", auto: "code" },
        { id: "consulta/exercicis", title: "Exercicis", desc: "Practica i comprova la solució" },
        { id: "consulta/test", title: "Preguntes tipus test", desc: "88 preguntes amb resposta i freqüència probable" },
        { id: "consulta/completa-codi", title: "Completa el codi", desc: "20 exercicis de Kotlin pur per omplir buits" },
        { id: "consulta/practica", title: "Prova pràctica", desc: "Què pot sortir i simulacre amb solucions", untested: true },
        { id: "consulta/practica-2", title: "Prova pràctica 2", desc: "Segona prova: xips, navegació inferior i formulari", untested: true },
        { id: "consulta/recursos", title: "Recursos públics", desc: "Presentacions i documentació oficial" }
      ]
    }
  ]
};
