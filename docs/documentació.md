# Documentació del projecte


## Estructura del projecte

### assets

En aquesta carpeta tenim tots els recursos visuals que
utilitzem per al disseny del joc.

- `fonts/`: Conté les tipografies del joc.
- `icons/`: Conté les icones dels botons i del menú.
- `images/`: Conté les imatges i els elements decoratius.
- `sprites.svg`: Conté diferents elements gràfics, com
  el personatge, el trofeu i els núvols.
- Els fitxers `.txt` contenen les llicències de les
  tipografies que hem incorporat al projecte.

### css

En aquesta carpeta tenim els fitxers que donen estil
a les diferents pantalles del joc.

- `styles.css`: Conté els estils generals del joc,
  com els colors, les tipografies, els botons, la pantalla
  d'inici i la selecció de categories.
- `partida.css`: Conté els estils de la pantalla de
  preguntes i de la pantalla de resultats.

També hem treballat en l'adaptació del disseny a
diferents mides de pantalla.

### js

En aquesta carpeta tenim els fitxers JavaScript que
s'encarreguen del funcionament del joc.

- `acces.js`: Comprova que el nom introduït pel jugador
  sigui vàlid abans de començar a jugar.
- `app.js`: És el fitxer principal de JavaScript.
  Gestiona els canvis de pantalla, les partides,
  les respostes del jugador i els resultats.
- `categories.js`: S'encarrega de seleccionar i barrejar
  aleatòriament les preguntes de la categoria escollida.
- `preguntes.js`: Conté totes les preguntes del joc,
  les possibles respostes i la resposta correcta.

Actualment tenim 60 preguntes repartides en 6 categories:

- Esports.
- Geografia.
- Història.
- Ciència.
- Cultura.
- Videojocs.

Cada categoria conté 10 preguntes.

### docs

En aquesta carpeta tenim tota la documentació relacionada
amb el desenvolupament i l'organització del projecte.

- `mockup/`: Conté la imatge del disseny inicial que hem
  utilitzat com a referència per crear la interfície.
- `planificacio.md`: Conté la planificació inicial,
  el repartiment de tasques i els rols de cada membre.
- `devlog.md`: Conté les tasques que hem anat realitzant
  durant les diferents fases del projecte.
- `documentació.md`: Explica l'estructura del projecte
  i la funció dels diferents fitxers i carpetes.

### index.html

És el fitxer principal de la pàgina web. Conté
l'estructura de les pantalles del joc i està connectat
amb els fitxers CSS i JavaScript.

Per executar el joc només cal obrir aquest fitxer
amb un navegador.

### README.md

Conté la informació general del projecte, els objectius
del joc, les tecnologies utilitzades i el repartiment
de responsabilitats entre els membres de l'equip.

## Organització de les branques

Hem dividit el projecte en diferents branques de GitHub
per facilitar el treball en equip i evitar conflictes
entre els canvis dels diferents membres.

- `main`: Branca principal que conté les versions
  estables del projecte.

- `test`: Branca on integrem els canvis de les altres
  branques i fem proves abans de passar-los a main.

- `feature/interficie`: Branca destinada al disseny
  i desenvolupament de la part visual del joc
  mitjançant HTML i CSS.

- `feature/logica-joc`: Branca destinada al desenvolupament
  del funcionament del joc, la gestió de les partides,
  les respostes i els resultats mitjançant JavaScript.

- `feature/preguntes`: Branca destinada a la creació
  i organització de les categories, les preguntes
  i les seves respostes.

- `feature/github-documentació`: Branca destinada a la
  documentació del projecte, la planificació i el
  registre del progrés mitjançant els DevLogs.
