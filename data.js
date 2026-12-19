const topics=['Alle concepten','Vorming','Verhouding','Binding','Verandering','Hoofdconcepten']
const data=`15|Vorming|Het hoofdconcept vorming verwijst naar het proces van *verwerving* van een bepaalde *identiteit*.
25|Verhouding|Het hoofdconcept verhouding verwijst naar de wijze waarop mensen zich van elkaar *onderscheiden* en tot elkaar *verhouden* en de manier waarop samenlevingen in sociale zin vorm geven aan deze *verschillen*. Het verwijst ook naar onderlinge *betrekkingen* tussen staten.
35|Binding|Het hoofdconcept binding verwijst naar de *relatie* en onderlinge *afhankelijkheden* tussen mensen in een gezin of familie, tussen leden van een groep, in de *maatschappij* en op het niveau van de staat.
45|Verandering|Het hoofdconcept verandering verwijst naar *richting* en *tempo* van ontwikkelingen in de samenleving en de (on)mogelijkheden deze te *beïnvloeden*.
1|Socialisatie|Het proces van *overdracht* en *verwerving* van de cultuur van de groep(en) en de samenleving waar mensen toe behoren. Het proces bestaat uit *opvoeding*, *opleiding* en andere vormen van omgang met anderen.
1|Acculturatie|Het *aanleren* en verwerven van een *andere* cultuur of elementen daaruit, dan die waarin iemand is *opgegroeid*.
1|Identiteit|Het *beeld* dat iemand van zichzelf heeft, dat hij *uitdraagt* en anderen voorhoudt en dat hij als kenmerkend en *blijvend* beschouwt voor zijn eigen persoon en dat is afgeleid van zijn *perceptie* over de groep(en) waar hij wel of juist niet deel van uitmaakt
13|Cultuur|Het geheel van *voorstellingen*, *uitdrukkingsvormen*, opvattingen, *waarden* en *normen* die mensen als lid van een groep of samenleving hebben verworven.
1|Politieke socialisatie|Het proces van *overdracht* en verwerving van de *politieke* cultuur van de groep(en) en samenleving waar mensen toe behoren. Het proces bestaat uit opvoeding, *opleiding* en andere vormen van omgang met anderen.
1|Ideologie|Een samenhangend geheel van *beginselen* en *denkbeelden*, meestal uitmondend in ideeën over de meest wenselijke maatschappelijke en politieke *verhoudingen*.
2|Sociale (on)gelijkheid|Een situatie waarin verschillen tussen mensen, in al dan niet aangeboren kenmerken, consequenties hebben voor hun maatschappelijke *positie* en leiden tot een ongelijke verdeling van *schaarse* en hooggewaardeerde zaken, van *waardering* en *behandeling*.
2|Macht|Het vermogen om *hulpbronnen* in te zetten om bepaalde *doelstellingen* te bereiken en de *handelingsmogelijkheden* van anderen te beperken of te vergroten.
2|Gezag|*Macht* die als *legitiem* beschouwd wordt.
2|Conflict|Een situatie waarin individuen, groepen en/of staten elkaar *tegenwerken* om de eigen *doelen* te bereiken.
2|Samenwerking|Het proces waarin individuen, groepen en/of staten *relaties* vormen om hun *handelen* op elkaar af te stemmen voor een *gemeenschappelijk* doel.
3|Groepsvorming|Het tot stand komen van *bindingen* tussen meer dan twee mensen, doordat ze elkaar *beïnvloeden* en *gemeenschappelijke* waarden en normen ontwikkelen.
3|Sociale cohesie|Het aantal en de *kwaliteit* van de *bindingen* die mensen in een ruimer sociaal kader met elkaar hebben, het gevoel een groep te zijn, lid te zijn van een gemeenschap, de mate van *verantwoordelijkheid* voor elkaars *welzijn*, en de mate waarin anderen daar ook een beroep op kunnen doen.
3|Sociale institutie|Complex van min of meer *geformaliseerde* regels die het *gedrag* van mensen en hun onderlinge *relaties* reguleren.
3|Politieke institutie|Complex van min of meer geformaliseerde *regels* die het gedrag van mensen en hun onderlinge relaties rond politieke *machtsuitoefening* en politieke *besluitvorming* reguleren.
3|Representatie|De *vertegenwoordiging* van een groep in (politieke) organisaties door één of enkele betrokkenen die *namens* de groep optreden.
3|Representativiteit|De mate waarin de (politieke) besluiten, de *standpunten* of *achtergrondkenmerken* van vertegenwoordigers *overeenkomen* met die van de groep die vertegenwoordigd wordt.
4|Rationalisering|Het proces van het ordenen en *systematiseren* van de werkelijkheid met de bedoeling haar *voorspelbaar* en *beheersbaar* te maken en van het doelgericht inzetten van middelen om zo *efficiënt* en *effectief* mogelijke resultaten te bereiken.
4|Individualisering|Het proces waarbij individuen in toenemende mate hun *zelfstandigheid* op verschillende *gebieden* kunnen vergroten.
4|Institutionalisering|Het proces waarbij een complex van *waarden* en min of meer geformaliseerde *regels* vastgelegd wordt in standaard *gedragspatronen*, die het gedrag van mensen en hun onderlinge relaties reguleren.
4|Staatsvorming|De *institutionalisering* van politieke *macht* tot een staat.
4|Democratisering|Het proces van verandering van de machts- en *gezagsverhoudingen* door een grotere *inspraak* en *medezeggenschap* van degenen met minder macht.
4|Globalisering|Het proces van *uitbreiding* en *intensivering* van contacten en *afhankelijkheden* over zeer grote afstanden en over *landsgrenzen* heen.`.split('\n').map((line,i)=>{let [group,name,raw]=line.split('|');return {i,group,name,raw,def:raw.replaceAll('*',''),words:raw.split('*').filter((_,j)=>j%2)}})
