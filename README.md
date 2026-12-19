# MAWlab

Oefensite voor maatschappijwetenschappen (havo en vwo). Open index.html in een browser. Er zijn geen installatie- of bouwstappen.

## Navigatie

De startpagina biedt vier menu-ingangen: Kernconcepten, Paradigma’s, Onderzoeksvaardigheden en Examendomeinen. Kernconcepten bevat ook Definities kernconcepten; Voortgang blijft vanuit de bovenbalk bereikbaar. Examendomeinen biedt domeinen B, C, D en E en de VWO-subdomeinen. De onderzoeks- en domeinpagina’s zijn voorbereidingen op toekomstige oefeningen en worden als in ontwikkeling gemarkeerd.

## Inhoud

De vier hoofdconcepten en 23 kernconcepten komen uit de [syllabus MAW vwo 2027, versie 2, bijlage 3, p. 76–78](https://www.examenblad.nl/system/files/exam-document/2025-07/syllabus-maatschappijwetenschappen-vwo-2027_versie-2.pdf#page=76). Behoud de letterlijke definities. De sterretjes in data.js markeren invulwoorden. De volgorde bepaalt de lokale voortgang per concept.

## Paradigma’s (vwo)

De 15 aannames zijn overgenomen uit de syllabus MAW vwo 2027, subdomein A2, 2.5 (p. 8–11). De 40 herkenningsbronnen, 20 onderbouwingsbronnen en 10 casussen zijn fictief en zelfgeschreven. Iedere casus heeft vier perspectieven. Bij open antwoorden vergelijken leerlingen met een voorbeeldantwoord en beoordelen zij zichzelf aan de hand van criteria; de website beoordeelt open redeneringen niet automatisch.

## Onderhoud

- index.html bevat de pagina en vormgeving.
- app.js regelt de navigatie en de kernconceptenoefeningen.
- paradigms.js regelt de vier paradigma-oefenniveaus, feedback en afzonderlijke lokale voortgang.
- paradigm-data.js bevat de letterlijke aannames en de oefenbanken.
- data.js bevat de concepten en definities.
- book.svg is de voormalige illustratie (niet meer zichtbaar op de oefensite).

Test na een wijziging de niveaus van beide oefenonderdelen, de definitiepagina en het herhalen van fouten. Voer met Node.js `node --check` uit op alle vier JavaScript-bestanden. Verhoog bij wijzigingen de versienummers in de scriptverwijzingen in index.html om oude browsercache te vermijden.

De website kan als statische site vanaf de hoofdmap worden aangeboden. De publicatie staat los van de bestaande privéversie in ChatGPT Sites.
