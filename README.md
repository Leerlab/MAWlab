# MAWlab

Oefensite voor maatschappijwetenschappen (havo en vwo). Open index.html in een browser. Er zijn geen installatie- of bouwstappen.

## Navigatie

De startpagina biedt vijf menu-ingangen: Kernconcepten, Paradigma’s, Onderzoeksvaardigheden, Examendomeinen en Vragendatabase. Kernconcepten bevat ook Definities kernconcepten; Voortgang blijft vanuit de bovenbalk bereikbaar. Examendomeinen biedt domeinen B, C, D en E en de VWO-subdomeinen. Het eerste onderzoeksonderdeel is beschikbaar; B1 Socialisatie, B2 Politieke socialisatie en B3 Visies vanuit paradigma’s op (politieke) socialisatie zijn beschikbaar bij Examendomeinen → B Vorming; C1 Nationale en internationale verhoudingen, C2 Macht en gezag, C3 Internationale conflicten en samenwerking, C4 Machtsverhoudingen en C5 Buitenlands beleid zijn beschikbaar bij Examendomeinen → C Verhouding. De overige onderzoeksonderwerpen en subdomeinen zijn nog in ontwikkeling.

## Inhoud

De vier hoofdconcepten en 23 kernconcepten komen uit de [syllabus MAW vwo 2027, versie 2, bijlage 3, p. 76–78](https://www.examenblad.nl/system/files/exam-document/2025-07/syllabus-maatschappijwetenschappen-vwo-2027_versie-2.pdf#page=76). Behoud de letterlijke definities. De sterretjes in data.js markeren invulwoorden. De volgorde bepaalt de lokale voortgang per concept.

## Paradigma’s (vwo)

De 15 aannames zijn overgenomen uit de syllabus MAW vwo 2027, subdomein A2, 2.5 (p. 8–11). De 40 herkenningsbronnen, 20 onderbouwingsbronnen en 10 casussen zijn fictief en zelfgeschreven. Iedere casus heeft vier perspectieven. Bij open antwoorden vergelijken leerlingen met een voorbeeldantwoord en beoordelen zij zichzelf aan de hand van criteria; de website beoordeelt open redeneringen niet automatisch.

### Niveau 4 – Toepassen / vergelijken (Taak 08)
De tien bestaande maatschappelijke casussen zijn uitgebreid tot realistische, fictieve bronnen in meerdere alinea’s. Per casus is er informatie voor alle vier de paradigma’s: leerlingen selecteren relevante brongegevens en leggen met een passende aanname uit hoe die gegevens kunnen worden geïnterpreteerd. Alle veertig bijbehorende voorbeeldantwoorden beginnen met een relevante aanname en leggen expliciet een inhoudelijk verband met de nieuwe bron. Titels, volgorde, vraag-ID’s en lokale voortgang zijn behouden. De vragendatabase gebruikt dezelfde bronnen en voorbeeldantwoorden; er zijn geen extra kopieën. Niveau 1–3 en de contextgebonden paradigma-oefeningen zijn niet inhoudelijk gewijzigd. Test: `node tests/paradigm-cases.test.js`.

**Taak 09:** elke niveau-4-casus heeft nu vier casusgerichte opdrachten (`questions`, in dezelfde volgorde als `models`). Iedere opdracht benoemt het gevraagde paradigma en het te verklaren verschijnsel, zonder de specifieke aanname of het antwoord te geven. Bij elke opdracht staat een eigen derde zelfbeoordelingscriterium na het voorbeeldantwoord. De gedeelde helpers `parCaseQuestion`, `parCasePrompt`, `parCaseInstruction`, `parCaseSteps` en `parCaseCriteria` gebruiken dezelfde gegevens in de gewone oefening en de vragendatabase. De beoordeling blijft bij de leerling; andere passende formuleringen en brongegevens zijn toegestaan. Niveau 1–3, bronnen, IDs, score-opslag en aantallen zijn behouden.

### Paradigma’s per context
De pagina Paradigma’s bevat snelkoppelingen naar de bestaande contextgebonden paradigma-oefeningen: B3 (politieke) socialisatie, C2 (macht en gezag, 10.2) , C3 (conflicten en samenwerking, 11.1) en C4 (fragiele staten en beeldvorming, 12.2.2; ontwikkelingstheorieën, 12.6). Bij het toevoegen van een nieuw syllabusonderwerp met paradigma-oefeningen: voeg een item toe aan `paradigmContextLinks` in paradigms.js met titel, syllabuscode, korte omschrijving en een functie die de bijbehorende module met het juiste onderwerp geselecteerd opent. Gebruik de bestaande oefenbank en voortgang; maak geen dubbele oefeningen. Houd andere theorieën (zoals de vijf theorieën over internationale betrekkingen) onderscheiden van de vier algemene paradigma’s. Voeg alleen links naar daadwerkelijk beschikbare oefeningen toe.

## Onderzoeksvaardigheden (A3.2, fase 1)

Onderzoeksvragen en hypothesen: 30 actieve fictieve oefenvragen op bovenbouw-vwo-niveau, verdeeld over herkennen (16) en zelf formuleren (14). Taak 02 heeft alle actieve vragen herschreven met realistische, inhoudelijk samenhangende onderzoekssituaties rond MAW-thema’s. Iedere vraag heeft een antwoord en uitleg; open vragen hebben een vraaggericht stappenplan, voorbeeldantwoord en specifieke zelfbeoordelingscriteria. Andere inhoudelijk juiste formuleringen zijn toegestaan. Examenniveau blijft in ontwikkeling. Alle oorspronkelijke vraag-ID’s en de localStorage-sleutel `mawResearch2027` zijn gelijk gebleven: eerdere beoordelingen blijven zichtbaar en worden vervangen als de leerling de vraag opnieuw maakt.

### Didactische afspraken voor huidige en toekomstige onderzoeksvaardigheden
- Een **beschrijvende** vraag brengt een verschijnsel, verschil of samenhang in kaart. Een vraag naar samenhang is altijd beschrijvend; een verband is nog geen verklaring. Een **verklarende** vraag zoekt naar een mogelijke oorzaak of verklaring. Een causale hypothese is een te toetsen verwachting, geen aangetoond effect.
- Laat leerlingen zelfstandig variabelen, populatie en onderzoeksdoel selecteren. Goede vragen zijn open, neutraal, specifiek, afgebakend, onderzoekbaar en passen bij het doel. Bij uitleg van het vraagtype: eerst de betekenis van het type uitleggen, dan toepassen op de eigen vraag.
- Hypothesen zijn toetsbare uitspraken, sluiten aan bij de onderzoeksvraag, bevatten de relevante variabelen en populatie en zo nodig een verwachte richting. Een beschrijvende hypothese voorspelt samenhang of verschil zonder causaliteit te claimen. Een verklarende hypothese kan een verwacht effect voorspellen.
- Gebruik ook bij conceptuele modellen, onafhankelijke en afhankelijke variabelen, operationaliseren, indicatoren, correlatie en causaliteit, onderzoeksmethoden, validiteit, betrouwbaarheid, representativiteit en generaliseerbaarheid uitdagende, meer-variabele MAW-casussen. Betrek waar passend alternatieve verklaringen, tijdsvolgorde, meetbaarheid en onderzoeksopzet. Geef de gevraagde formulering niet letterlijk weg; maak fictieve gegevens als zodanig herkenbaar.
- De twaalf herbruikbare casussen staan in `rqCases` in research-data.js. Vragen hebben `caseId`, `theme`, `skills`, stabiele `id`, `topic` en `level`, en verder `source`, `prompt`, `explanation` plus `options`/`correct` of `model`/`steps`/`criteria`. Gebruik deze velden ook voor de toekomstige vragendatabase en oefentoetsgenerator; alleen actieve niveaus 1 en 2 opnemen. De historische kennis- en examenvragen zijn bewaard maar niet toegankelijk. Antwoorduitleg verwijst naar de inhoud van antwoordalternatieven, niet naar hun positie (de interface schudt de opties).

## Domein B – B1 Socialisatie (vwo)

57 actieve eigen oefenvragen op basis van de syllabus MAW vwo 2027 (4.1–4.4, p. 16–21), verdeeld over het socialisatieproces, vormen van socialisatie, identiteit en cultuur. Drie zichtbare niveaus: herkennen (35 vragen), toepassen (22 vragen), examenniveau (in ontwikkeling). Alle actieve vragen hebben een antwoord met korte uitleg; open antwoorden bevatten zelfbeoordelingscriteria. Alle bronnen/casussen zijn fictief. HAVO-specifieke uitwerking volgt later.

## Domein B – B2 Politieke socialisatie (vwo)

55 actieve eigen oefenvragen op basis van de syllabus MAW vwo 2027 (5.1–5.2, p. 21–22). Onderdeel 5.2 is didactisch opgesplitst in ideologieën en traditionele stromingen, politieke dimensies en internationalisme/nationalisme. Drie zichtbare niveaus: herkennen (34 vragen), toepassen (21 vragen), examenniveau (in ontwikkeling). Bij elke actieve vraag staat uitleg en bij open vragen zelfbeoordeling. De casussen en politieke standpunten zijn fictief; de leerlingen classificeren standpunten, niet echte partijen. 

## Domein B – B3 Visies vanuit paradigma’s op (politieke) socialisatie (vwo)

40 eigen oefenvragen op basis van eindterm 6 (syllabus MAW vwo 2027, p. 22–23): 24 herkenningsvragen en 16 toepassingsvragen. Vier thema’s: functionalisme, conflict, sociaalconstructivisme en vergelijking. Alle casussen zijn fictief; elk item heeft korte uitleg en open vragen hebben een voorbeeldantwoord met zelfbeoordelingscriteria. Examenniveau bevat nog geen opgaven.

## Domein C – C1 Nationale en internationale verhoudingen (vwo)

95 eigen oefenvragen op basis van 9.1–9.2.5 (syllabus MAW vwo 2027, p. 24–26): 60 herkenningsvragen en 35 toepassingsvragen. Tien thema’s: sociale ongelijkheid, vier soorten hulpbronnen, mondiale verhoudingen, vijf theorieën over internationale betrekkingen, theorieën vergelijken en maatschappelijke posities en sociale gelaagdheid. De verdieping 9.1+ behandelt positietoewijzing en -verwerving, stratificatie, mobiliteit, meritocratie en sociale reproductie op basis van D4 (p. 52) en E3 (21.3, p. 63–64). Bestaande vraag-ID’s zijn ongewijzigd. Alle casussen zijn fictief; elk item heeft korte uitleg en open vragen hebben een voorbeeldantwoord met zelfbeoordelingscriteria. Examenniveau bevat nog geen opgaven.

## Domein C – C2 Macht en gezag (vwo)

107 eigen oefenvragen op basis van 10.1–10.2 (syllabus MAW vwo 2027, p. 27–29) en bijlage 5 (p. 85–87): 66 herkenningsvragen en 41 toepassingsvragen. Elf thema’s: macht, machtsbronnen, gezag, polity/politics/policy, paradigma’s en toetsbare hypothesen, methoden voor machtonderzoek, law of anticipated reactions, systeemmodel, barrièremodel, politieke actoren en media, stromenmodel. De onderdelen uit bijlage 5 zijn als zodanig gemarkeerd. Casussen zijn fictief; alle vragen hebben uitleg en open vragen een voorbeeldantwoord met zelfbeoordeling. Examenniveau bevat nog geen opgaven.

## Domein C – C3 Internationale conflicten en samenwerking (vwo)

94 eigen oefenvragen op basis van eindterm 11.1–11.4 (syllabus MAW vwo 2027, p. 30–32): 56 herkenningsvragen en 38 toepassingsvragen. Negen thema’s: maatschappelijke en politieke conflicten, de vier paradigma’s (inclusief Marx en Huntington), vormen en oorzaken van internationale conflicten, conflictoplossing, samenwerking, voorwaarden en asymmetrische interdependentie, harmonie- en conflictmodel, veiligheidsdilemma, prisoner’s dilemma/collectieve actie/free-riders. Fictieve bronnen; bij alle toepassingsvragen staan uitleg, stappenplan, voorbeeldantwoord en zelfbeoordeling volgens de afspraken over gewone lesstof en kernconcepten. De zeven directe kernconceptvragen bevatten gemarkeerde definitie-elementen. Examenniveau bevat nog geen opgaven. Er is een snelkoppeling naar 11.1 vanuit Paradigma’s.

## Domein C – C4 Machtsverhoudingen (vwo)

97 eigen oefenvragen op basis van eindterm 12.1–12.6 (syllabus MAW vwo 2027, p. 33–37): 63 herkenningsvragen en 34 toepassingsvragen. Tien onderwerpen: statensysteem, mondiale machtsverschuivingen, fragiele staten (kenmerken, oorzaken, gevolgen), fragiele staten (beeldvorming en interventie), internationale spelers, culturele globalisering, cultuurrelativisme/universalisme/fundamentalisme, nieuwe problemen en veiligheid, internationaal recht, ontwikkelingstheorieën. Eigen fictieve casussen, uitleg en zelfbeoordeling; 5 kernconcepttoepassingen met onderstreepte definitie-elementen. De overige open vragen beginnen met een begrips- of theorie-uitleg. Examenniveau blijft leeg. Twee contextlinks vanuit Paradigma’s gebruiken de oorspronkelijke C4-bank; C4 is opgenomen in de gezamenlijke vragendatabase en voortgang (`mawC4_2027`). Test: `node tests/c4.test.js`.

## Domein C – C5 Buitenlands beleid (vwo)

89 eigen oefenvragen op basis van eindterm 13.1–13.3 (syllabus MAW vwo 2027, p. 37–40): 57 herkenningsvragen en 32 toepassingsvragen. Negen onderwerpen: vormen van internationale samenwerking, VN, internationale economische en regionale organisaties, positie van Nederland, NAVO, Europese integratie, EU-instellingen, koopman/dominee en oriëntatie/investeringen in buitenlandbeleid. Alle vragen hebben fictieve casussen en korte uitleg; toepassingsvragen bevatten stappenplannen, voorbeeldantwoorden en zelfbeoordeling, waarvan acht kernconcepttoepassingen. Historische cijfers over defensiebijdragen en handel zijn niet als actuele feiten getoetst. C5 is opgenomen in de gedeelde index en voortgang (`mawC5_2027`); examenniveau blijft leeg. De vijf C-subdomeinen zijn nu beschikbaar op herkennen en toepassen. Test: `node tests/c5.test.js`.

## Niveaubeleid voor onderzoeksvaardigheden en examendomeinen

Deze modules hebben 3 zichtbare niveaus: 1 Herkennen, 2 Toepassen (bij onderzoeksvaardigheden: Zelf formuleren), 3 Examenniveau. Het derde niveau is uitsluitend een inactieve placeholder totdat de formulering en antwoordmodellen opnieuw afgestemd zijn op echte examens. De kennisvragen en oude examengerichte oefeningen blijven in de bronbanken staan, maar zijn niet toegankelijk via de oefeninterface en tellen niet mee bij voortgang of aantallen. De oorspronkelijke vraag-ID's en voortgang blijven behouden. Gebruik voor nieuwe modules de gedeelde helpers activeStudyLevel, activeStudyQuestion, activeStudyCount, pendingExamLevel en pendingExamProgress. Kernconcepten en paradigma’s behouden hun vier niveaus.

## Antwoordstructuur bij toepassen

Alle 239 toepassingsvragen van B1–C5 hebben een specifieke uitwerking: in application-data.js (B1–C2), of direct in de oefenbank (C3–C5: applicationDraft). De gedeelde helpers in application.js tonen het juiste stappenplan, voorbeeldantwoord en criteria. Bij kernconcepten verwerken leerlingen de relevante definitie-elementen in hun antwoord, onderstrepen die en koppelen ze aan brongegevens. In de voorbeeldantwoorden markeert `[[...]]` alleen de taal uit de definitie (niet de brongegevens). Bij overige lesstof begint het voorbeeld met een korte uitleg van het begrip of de theorie, gevolgd door toepassing op de bron. Bij gecombineerde vragen gelden beide aanpakken. Onderzoeksvaardigheden blijven gericht op het formuleren van een onderzoeksvraag of hypothese; als het type wordt gevraagd, wordt de betekenis kort uitgelegd. Algemene paradigma-oefeningen beginnen met een relevante aanname of uitgangspunt. Bij nieuwe toepassingsvragen: kies vooraf de passende antwoordstructuur en voeg een eigen uitwerking met dezelfde vraag-ID toe aan application-data.js; voeg bij kernconcepten passende denkstappen en gemarkeerde definitie-elementen toe. Behoud inhoudelijke criteria en registreer onderstreping via zelfbeoordeling, niet automatische inhoudelijke beoordeling.

### Machtsbronnen (C2, eindterm 10.1)

Bij iedere toepassingsvraag waarin het kernconcept Macht centraal staat, benoemt het model de concrete hulpbron én de bijbehorende syllabussoort: economisch (geld/productiemiddelen/handel), cognitief (waardevolle kennis), politiek (wetten/bevoegdheden/dwangmiddelen) of affectief (charisma). Het gedeelde stappenplan en de feedback tonen de vier soorten met uitleg; de leerling past alleen de werkelijk aanwezige hulpbronnen toe. Ook gerichte herkenningsvragen over machtsbronnen krijgen deze uitleg achteraf. Bij toetsmodus is de uitleg pas na inlevering beschikbaar. Politieke macht (invloed op politieke besluitvorming) is niet hetzelfde als een politieke machtsbron. De indeling van hulpbronnen bij sociale ongelijkheid (C1) blijft apart. De exacte definitie, vraag-ID's, aantallen en het aantal zelfbeoordelingscriteria blijven gelijk. Voor toekomstige Macht-vragen met `applicationDraft.concepts` inclusief `Macht` wordt het overzicht automatisch getoond; benoem de juiste soort steeds expliciet in model en criteria.

## Vragendatabase en oefentoetsgenerator (Taak 03)

De Vragendatabase combineert **887 unieke actieve vragen**: 108 kernconceptitems (27 concepten × 4 niveaus), 115 algemene paradigma-items, 30 onderzoeksvragen en 634 examendomeinvragen (B1–B3, C1–C5). Contextverwijzingen en kernconcepten die bij meer dan één hoofdconcept horen, gebruiken dezelfde ID's. Geen verborgen kennis- of examenvragen worden meegenomen.

- Uitklapbare onderwerpboom met selectievakjes op elk niveau, gedeeltelijke selectiestatus, aantallen op basis van gekozen oefenniveaus, wissen van selectie en inactieve toekomstige onderwerpen.
- Alle originele oefenniveaus zijn beschikbaar. Het vierde algemene paradigma-niveau heet in de oorspronkelijke module Toepassen: per casus één perspectief per item. Het filter Vergelijken bevat deze perspectiefitems én bestaande expliciete vergelijkingsvragen uit de contextbanken; overlap met Toepassen wordt niet dubbel geteld. Examenniveau blijft inactief.
- 10/20/30/40/50, vrij aantal of alle beschikbare vragen; melding en 'Gebruik alle' bij een tekort. Gelijkmatig: verdeel over de expliciet aangeklikte onderwerpblokken, met herverdeling en omruiling bij overlappende of uitgeputte pools. Willekeurig: uit de unie van alle unieke vragen; volgorde en antwoordalternatieven worden gehusseld. Vraag-ID en antwoordvolgorde blijven gedurende één poging stabiel.
- Oefenmodus: na 'Controleer antwoord' of 'Vergelijk met het voorbeeldantwoord' directe feedback en indien nodig zelfbeoordeling; een gecontroleerd antwoord kan niet opnieuw worden aangepast. Toetsmodus: inhoudelijke feedback, modellen, stappenplannen en beoordeling pas na inleveren. Beide modi ondersteunen navigatie, overslaan, vragenoverzicht, tussentijds bewaren en hervatten.
- Resultaat: elke vraag weegt één vraag-equivalent; deels behaalde invul- en zelfbeoordelingscriteria tellen evenredig mee. Onbeantwoorde vragen tellen als nul; open antwoorden blijven voorlopig totdat leerlingen de criteria zelf hebben beoordeeld. Geen automatische inhoudelijke beoordeling van open redeneringen. Rapportage per gekozen blok en oorspronkelijk oefenniveau; een overlappend item valt in één toegewezen blok. Advies onder 80% in die ronde is een oefenadvies, geen examennorm. Een nieuwe ronde kan worden samengesteld uit foute, deels goede of onbeantwoorde vragen.
- De laatst beoordeelde antwoorden worden ook bijgewerkt in de **bestaande** lokale voortgangssleutels van de betreffende module. Niet-beantwoorde items overschrijven eerdere beheersing niet. De volledige toetsgeschiedenis houdt gedeeltelijke scores, aantallen, antwoorden en eerder geselecteerde groepen apart bij. Verdere analyses over tijd, beheersingsmodellen en persoonlijke oefenadviezen zijn onderwerp van Taak 06–07.
- Eén open toets per browser, expliciete bevestiging bij vervangen. De opslagadapter bewaart instellingen, concepttoets en afgeronde toetsen onder `mawQuizV1.*`; geen persoonsgegevens, account of externe database. Bij browseropslagproblemen geeft de interface een waarschuwing. Browsergegevens wissen kan de geschiedenis verwijderen. De inhoud wordt steeds opgehaald uit de huidige bronbanken; historische scores blijven bewaard, maar opnieuw bekeken vraaginhoud kan na een latere inhoudelijke update veranderd zijn.
- Voor onderhoud: `question-bank.js` houdt een centrale index met referenties naar oorspronkelijke bankobjecten, en adapters voor vijf vraagtypen (meerkeuze, benoemen, invullen, exacte definitie, open). Identificatie: `concept:<niveau>-<index>`, `paradigm:<niveau>-<origineel-id>`, `study:<origineel-id>`. Nieuwe vragen in geregistreerde banken verschijnen automatisch; registreer een nieuw subdomein of onderzoeksmodule één keer in `dbExamModules` of `dbResearchModules` met originele bank, topics, niveau- en voortgangsinformatie. Voeg binnen de bestaande contextlinks in `paradigms.js` de `subdomain` en eventueel `topics` toe, zodat de centrale boom dezelfde oefenvragen koppelt. Pas het actieve-niveaubeleid pas aan wanneer examenvragen daadwerkelijk zijn goedgekeurd.
- `quiz.js` regelt de interface, de toetsstatus, feedback, resultaten en vervolgacties. `quiz-storage.js` is de opslaggrens (later vervangbaar door een account-/sync-backend); `quiz.css` regelt de responsive interface.
- Test: `node tests/quiz.test.js` (index, vraagtypen, verdelingen, overlap, scoring), `node tests/quiz-flow.test.js` (toetsflow, opslag, navigatie, zelfbeoordeling, voortgang/history); optioneel `node tests/quiz-browser.test.js` met Playwright en geïnstalleerde Chromium (stel `CHROMIUM_PATH` zo nodig in voor het Chrome/Chromium-programma). De browsertest bevat viewporttests voor 1280, 768, 390 en 320 px. De browserpagina `tests/responsive.html` test dezelfde schermbreedtes in geïsoleerde iframes zonder toegang tot de opslag van de normale website. 

## Onderhoud

- index.html bevat de pagina en vormgeving.
- app.js regelt de navigatie en de kernconceptenoefeningen.
- paradigms.js regelt de vier paradigma-oefenniveaus, feedback en afzonderlijke lokale voortgang.
- paradigm-data.js bevat de letterlijke aannames en de oefenbanken.
- research.js regelt de A3.2-oefeningen, zelfbeoordeling en lokale voortgang.
- research-data.js bevat 30 actieve, vernieuwde vragen, 12 herbruikbare casussen en 30 gearchiveerde vragen.
- b1.js regelt de oefenmodule B1 en afzonderlijke lokale voortgang.
- b1-data.js bevat de B1-vragen.
- b2.js regelt de oefenmodule B2 en afzonderlijke lokale voortgang.
- b2-data.js bevat de B2-vragen.
- b3.js regelt de oefenmodule B3 en afzonderlijke lokale voortgang.
- b3-data.js bevat de B3-vragen (alleen herkennen en toepassen).
- c1.js regelt de oefenmodule C1 en afzonderlijke lokale voortgang.
- c1-data.js bevat de C1-vragen (alleen herkennen en toepassen).
- c2.js regelt de oefenmodule C2 en afzonderlijke lokale voortgang.
- c2-data.js bevat de C2-vragen (alleen herkennen en toepassen).
- c3.js regelt de C3-module en lokale voortgang.
- c3-data.js bevat de C3-vragen en bijbehorende toepassingsstructuur.
- c4.js regelt de C4-module en lokale voortgang.
- c4-data.js bevat de C4-vragen en bijbehorende toepassingsstructuur.
- c5.js regelt de C5-module en lokale voortgang.
- c5-data.js bevat de C5-vragen en bijbehorende toepassingsstructuur.
- data.js bevat de concepten en definities.
- book.svg is de voormalige illustratie (niet meer zichtbaar op de oefensite).

Test na een wijziging de niveaus van alle oefenonderdelen, de definitiepagina en het herhalen van fouten. Voer met Node.js `node --check` uit op alle JavaScript-bestanden. Verhoog bij wijzigingen de versienummers in de scriptverwijzingen in index.html om oude browsercache te vermijden.

De website kan als statische site vanaf de hoofdmap worden aangeboden. De publicatie staat los van de bestaande privéversie in ChatGPT Sites.
