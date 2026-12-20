# MAWlab

Oefensite voor maatschappijwetenschappen (havo en vwo). Open index.html in een browser. Er zijn geen installatie- of bouwstappen.

## Navigatie

De startpagina biedt vier menu-ingangen: Kernconcepten, Paradigma’s, Onderzoeksvaardigheden en Examendomeinen. Kernconcepten bevat ook Definities kernconcepten; Voortgang blijft vanuit de bovenbalk bereikbaar. Examendomeinen biedt domeinen B, C, D en E en de VWO-subdomeinen. Het eerste onderzoeksonderdeel is beschikbaar; B1 Socialisatie en B2 Politieke socialisatie zijn beschikbaar bij Examendomeinen → B Vorming; de overige onderzoeksonderwerpen en subdomeinen zijn nog in ontwikkeling.

## Inhoud

De vier hoofdconcepten en 23 kernconcepten komen uit de [syllabus MAW vwo 2027, versie 2, bijlage 3, p. 76–78](https://www.examenblad.nl/system/files/exam-document/2025-07/syllabus-maatschappijwetenschappen-vwo-2027_versie-2.pdf#page=76). Behoud de letterlijke definities. De sterretjes in data.js markeren invulwoorden. De volgorde bepaalt de lokale voortgang per concept.

## Paradigma’s (vwo)

De 15 aannames zijn overgenomen uit de syllabus MAW vwo 2027, subdomein A2, 2.5 (p. 8–11). De 40 herkenningsbronnen, 20 onderbouwingsbronnen en 10 casussen zijn fictief en zelfgeschreven. Iedere casus heeft vier perspectieven. Bij open antwoorden vergelijken leerlingen met een voorbeeldantwoord en beoordelen zij zichzelf aan de hand van criteria; de website beoordeelt open redeneringen niet automatisch.

## Onderzoeksvaardigheden (A3.2, fase 1)

Onderzoeksvragen en hypothesen: 60 fictieve oefenvragen, 30 per onderwerp, verdeeld over kennis, herkennen, zelf formuleren en examenniveau. Iedere vraag heeft een antwoord en een korte uitleg. Open vragen hebben daarnaast een voorbeeldantwoord en zelfbeoordelingscriteria; op niveau 4 is ieder criterium één oefenpunt. Dit zijn geen officiële examenvragen of automatische cijfers. De oefeningen volgen de didactische afspraak dat vragen naar samenhang beschrijvend zijn; verklarende vragen zoeken een verklaring. De leerling kan onderwerpen filteren en onvolledig beantwoorde vragen herhalen.

## Domein B – B1 Socialisatie (vwo)

116 eigen oefenvragen op basis van de syllabus MAW vwo 2027 (4.1–4.4, p. 16–21), verdeeld over het socialisatieproces, vormen van socialisatie, identiteit en cultuur. Vier niveaus: kennis, herkennen, toepassen, examenniveau. Alle vragen hebben een antwoord met korte uitleg; open antwoorden bevatten zelfbeoordelingscriteria en het examenniveau oefenpunten. Alle bronnen/casussen zijn fictief. HAVO-specifieke uitwerking volgt later.

## Domein B – B2 Politieke socialisatie (vwo)

108 eigen oefenvragen op basis van de syllabus MAW vwo 2027 (5.1–5.2, p. 21–22). Onderdeel 5.2 is didactisch opgesplitst in ideologieën en traditionele stromingen, politieke dimensies en internationalisme/nationalisme. Vier niveaus: kennis, herkennen, toepassen, examenniveau. Bij elke vraag staat uitleg en bij open vragen zelfbeoordeling. De casussen en politieke standpunten zijn fictief; de leerlingen classificeren standpunten, niet echte partijen. 

## Onderhoud

- index.html bevat de pagina en vormgeving.
- app.js regelt de navigatie en de kernconceptenoefeningen.
- paradigms.js regelt de vier paradigma-oefenniveaus, feedback en afzonderlijke lokale voortgang.
- paradigm-data.js bevat de letterlijke aannames en de oefenbanken.
- research.js regelt de A3.2-oefeningen, zelfbeoordeling en lokale voortgang.
- research-data.js bevat de 60 oefenvragen en uitleg.
- b1.js regelt de oefenmodule B1 en afzonderlijke lokale voortgang.
- b1-data.js bevat de B1-vragen.
- b2.js regelt de oefenmodule B2 en afzonderlijke lokale voortgang.
- b2-data.js bevat de B2-vragen.
- data.js bevat de concepten en definities.
- book.svg is de voormalige illustratie (niet meer zichtbaar op de oefensite).

Test na een wijziging de niveaus van alle oefenonderdelen, de definitiepagina en het herhalen van fouten. Voer met Node.js `node --check` uit op alle JavaScript-bestanden. Verhoog bij wijzigingen de versienummers in de scriptverwijzingen in index.html om oude browsercache te vermijden.

De website kan als statische site vanaf de hoofdmap worden aangeboden. De publicatie staat los van de bestaande privéversie in ChatGPT Sites.
