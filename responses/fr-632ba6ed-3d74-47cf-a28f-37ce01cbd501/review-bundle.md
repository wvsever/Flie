# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 11.3,
  "detail": "run by the remote factory executor at db2e55392178a1224c643ed58c28f041cebb4ca9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.7,
  "detail": "run by the remote factory executor at db2e55392178a1224c643ed58c28f041cebb4ca9"
 }
]
```

## lk-738f76c4-b502-4347-bb4b-97fb92416140

- inputSha256: `cf6170a469142662defcf13a96975b142b4781c96e25a3194af4edc44350e74e`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-8587f78c7a21df03d57c618d (context), royal-decree-2007-12-27-gazette/p-01fb4e9221323c1c0ea5c5c8 (cited), royal-decree-2007-12-27-gazette/p-189afc8ccc76624d88bdc10b (cited), royal-decree-2007-12-27-gazette/p-599b4848b7d9479eb122ba17 (context), royal-decree-2007-12-27-gazette/p-519e4e20a2e6315a9192637c (context), royal-decree-2007-12-27-gazette/p-1c7f16d32d3806bef7ad35ec (cited), royal-decree-2007-12-27-gazette/p-bfdb6a02625dc0f8e2a21399 (cited), royal-decree-2007-12-27-gazette/p-cf73224791fa23401e836c4a (context), royal-decree-2007-12-27-gazette/p-aae736c5d95667989f3d3104 (cited), royal-decree-2007-12-27-gazette/p-d988675a2a09a95dca765643 (cited), royal-decree-2007-12-27-gazette/p-72074cc781ccf3d378c7f784 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-738f76c4-b502-4347-bb4b-97fb92416140","kind":"reference","title":"Report and preamble: tax withholding on invoices to be temporarily suspended until SPF Finances can publish tax debts; decree keeps the provisions","actor":{"text":"Government (report to the King and preamble of the royal decree of 27 December 2007).","evidenceIds":["e1","e3"]},"action":{"text":"States that a pending bill / programme law will temporarily suspend the fiscal withholding obligation on invoices (and related joint liability) for about one year, until SPF Finances can publish its debtors' debts in compliance with privacy law.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Despite a Council of State remark, the decree keeps the implementing provisions on withholding and joint liability because the suspension is temporary.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Suspension described as lasting one year, pending the tax-debt database.","evidenceIds":["e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.","Report to the King: explanatory text, not operative provisions. Read the operative articles of the royal decree and the statute (article 30bis of the Act of 27 June 1969; articles 400-408 CIR/WIB 1992) in their applicable versions.","Describes a planned suspension in a bill that was not adopted text at the time; whether, when and how the suspension was enacted and lifted must be verified in the adopted programme law and later legislation.","Cross-check 2026-12-08: fod-withholding-construction (p-d7d838e7c02ce790e2544281) states that the withholding and joint-liability provisions took effect for construction companies on 1 January 2009 and that arts. 54 and 55 WMGI apply from 1 January 2020. The act that enacted or lifted the suspension is not archived.","Difference (Fable review 2026-12-08): the two language versions of the same report sentence differ. Quote e5 is the French 'suite à l’abrogation de l’obligation de retenue et de la responsabilité solidaire', while the Dutch column of the same passage says 'door de opschorting van de verplichting tot inhouding en van de hoofdelijke aansprakelijkheid' (royal-decree-2007-12-27-gazette p-aae736c5d95667989f3d3104). The claim that the suspension is temporary follows the Dutch version and the rest of the report; this is a wording difference within one source, not a conflict between sources."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-01fb4e9221323c1c0ea5c5c8","quote":"parlement prévoit de suspendre l’obligation de retenues en matière de"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-189afc8ccc76624d88bdc10b","quote":"dettes fiscales durant un an, le temps de finaliser la banque de données"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1c7f16d32d3806bef7ad35ec","quote":"la loi-programme en préparation prévoit de, temporairement,"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-bfdb6a02625dc0f8e2a21399","quote":"ne seront applicables que lorsque le SPF Finances sera dans la capacité"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-aae736c5d95667989f3d3104","quote":"3° la remarque qu’il n’y a pas de raison, suite à l’abrogation de"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-d988675a2a09a95dca765643","quote":"est en tout cas temporaire, il est jugé qu’il n’est pas opportun d’enlever"}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2007-12-27-gazette p-8587f78c7a21df03d57c618d (context by lk-738f76c4-b502-4347-bb4b-97fb92416140)

```text
de belastingschuldige is.
Conformément à l’article 30bis, § 3, alinéa 7, (et non § 4, alinéa 6 Overeenkomstig artikel 30bis, § 3, zevende lid, (en niet § 4, zesde lid
comme indiqué dans le texte envoyé au Conseil d’Etat, ce qui a suscité zoals was vermeld in de tekst die naar de Raad van State was gezonden
une remarque de sa part) l’arrêté définit en son article 26 les dettes qui waardoor die Raad een opmerking heeft gemaakt) bepaalt het besluit in
sont ou non prises en compte pour déterminer si un employeur est artikel 26 de schulden die al dan niet in aanmerking worden genomen
débiteur, tenant notamment compte des exigences liées à la réglemen- om te bepalen of een werkgever schuldenaar is, inzonderheid door
tation en matière de marchés publics. rekening te houden met de vereisten verbonden aan de reglementering
inzake openbare werken.
Il s’agit en l’espèce : Het gaat terzake om :
- d’avoir transmis à l’O.N.S.S. toutes les déclarations requises jusque - aan de R.S.Z. alle geëiste aangiften toegezonden hebben tot en met
et y compris celles relatives à l’avant-dernier trimestre écoulé; de aangiften betreffende het voorlaatste verlopen kwartaal;
- de ne pas être redevable de plus de 2.500,00 EUR en cotisations, - niet meer dan 2.500,00 EUR verschuldigd zijn als bijdragen,
majorations, indemnités forfaitaires, intérêts de retard ou frais judiciai- vermeerderingen, vaste vergoedingen, nalatigheidsinteresten of gerechts-
res; kosten;
- par dérogation au tiret qui précède, pour l’employeur ressortissant - in afwijking van het streepje dat voorafgaat, voor de werkgever die
à la Commission paritaire de la construction qui n’était pas redevable ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen
de cotisations au trimestre correspondant de l’année civile précédente, bijdragen verschuldigd was voor het overeenstemmend kwartaal van
avoir payé les provisions visées à l’article 34bis de l’arrêté royal du het vorig kalenderjaar, de provisies betaald hebben die voorzien zijn in
28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant artikel 34bis van het koninklijk besluit van 28 november 1969 in
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet
```

### royal-decree-2007-12-27-gazette p-01fb4e9221323c1c0ea5c5c8 (cited by lk-738f76c4-b502-4347-bb4b-97fb92416140)

```text
travailleurs. van 28 december 1944 betreffende de sociale zekerheid der werkne-
mers.
Cette dernière condition s’apprécie à partir du troisième travailleur Die laatste voorwaarde wordt beoordeeld vanaf de derde werknemer
qu’il occupe à la fin du mois précédent. Cette analyse est faite sur base die in dienst is op het einde van de vorige maand. Die analyse gebeurt
des DIMONA. op grond van de DIMONA.
De même les dettes à l’égard de l’O.P.O.C. sont prises en compte à De schulden ten overstaan van de PDOK worden in aanmerking
partir de 70 EUR. genomen vanaf 70 EUR.
La responsabilité solidaire est seulement maintenue dans le chef du De hoofdelijke aansprakelijkheid wordt enkel weerhouden in hoofde
cocontractant de l’entrepreneur ou du sous-traitant lorsque les retenues van de medecontractant van de aannemer of de onderaannemer
n’ont pas été effectuées correctement. La responsabilité solidaire en wanneer de inhoudingen niet correct werden uitgevoerd. De hoofde-
chaîne est donc purement et simplement abandonnée. lijke aansprakelijkheid binnen een keten wordt dus klaar en duidelijk
opgeheven.
La responsabilité solidaire pourra être appliquée dans le chef du De hoofdelijke aansprakelijkheid kan worden toegepast in hoofde
commettant ou de l’entrepreneur lorsque celui-ci aura contracté avec van de medecontractant of de aannemer wanneer die een beroep heeft
un entrepreneur ou un sous-traitant qui avait des dettes à la conclusion gedaan op een aannemer of een onderaannemer die schulden heeft op
du contrat et pour lequel malgré les dettes au moment du paiement des het ogenblik van het afsluiten van de overeenkomst en voor wie er
factures les retenues n’ont pas été faites. ondanks de schulden op het ogenblik van de betaling van de facturen
geen inhouding is gebeurd.
Un projet de loi portant des dispositions diverses déposé au Een wetsontwerp houdende diverse bepalingen dat is neergelegd in
parlement prévoit de suspendre l’obligation de retenues en matière de het parlement, bepaalt dat de verplichting tot inhouding inzake fiscale
```

### royal-decree-2007-12-27-gazette p-189afc8ccc76624d88bdc10b (cited by lk-738f76c4-b502-4347-bb4b-97fb92416140)

```text
dettes fiscales durant un an, le temps de finaliser la banque de données schulden gedurende een jaar is opgeschort, zijnde de tijd die nodig is
nécessaire à l’appréciation de l’existence ou non d’une dette fiscale. om de gegevensbank die noodzakelijk is om het al dan niet bestaan van
een fiscale schuld te beoordelen, op punt te stellen.
6. Déclarations de travaux sur le chantier. 6. Werkmeldingen op de Werf.
- Champ d’application - Toepassingsgebied
- Les déclarations de travaux telles que nous les connaissons - De werfmeldingen zoals we nu kennen blijven bestaan en zullen
actuellement sont maintenues et seront élargies à tous les travaux worden uitgebreid naar alle werken in onroerende staat en onroerend
immobiliers et immobilisés par destination à partir du 1er juin 2009. door bestemming vanaf 1 juni 2009.
- Les déclarations se feront par voie électronique à partir du - De meldingen zullen gebeuren via elektronische weg vanaf
1er juin 2009. 1 juni 2009.
- L’obligation de déclaration repose toujours sur l’entrepreneur - De meldingsplicht rust steeds op de hoofdaannemer.
principal.
- Le particulier (pour les besoins de sa propre habitation privée) ne se - Aan de particulier (ten behoeve van zijn eigen private woning)
voit pas imposer d’obligation de déclaration ou de coresponsabilité. La wordt geen meldingsplicht of medeaansprakelijkheid opgelegd. De
déclaration doit toutefois naturellement se faire par l’entrepreneur melding dient uiteraard wel te gebeuren door de hoofdaannemer.
principal.
- Les déclarations doivent seulement se faire pour les chantiers à - Meldingen dienen slechts te gebeuren voor werven vanaf een totaal
partir d’un montant total de la facture de 25.000 EUR. factuurbedrag van 25.000 EUR.
- Qui doit effectuer la déclaration ? - Wie dient de melding te verrichten ?
- L’obligation de déclaration repose uniquement sur l’entrepreneur - De meldingsplicht berust uitsluitend op de hoofdaannemer en niet
```

### royal-decree-2007-12-27-gazette p-599b4848b7d9479eb122ba17 (context by lk-738f76c4-b502-4347-bb4b-97fb92416140)

```text
principal et non sur le commanditaire. L’entrepreneur principal doit op de opdrachtgever. De hoofdaannemer moet op de hoogte zijn wie er
être au courant de qui travaille sur le chantier (tous les sous-traitants). allemaal werkt op de werf (onderaannemers).
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66275
- L’obligation de déclaration écrite des sous-traitants à l’entrepreneur - De schriftelijke meldingsplicht van de onderaannemers aan de
principal telle qu’actuellement prévue légalement est maintenue. hoofdaannemer zoals die nu wettelijk is bepaald, wordt behouden.
- Que faut-il déclarer ? - Wat moet worden gemeld ?
- Nature des travaux. - Aard van de werkzaamheden.
- Lieu(x) des travaux. - Plaats(en) van de werken.
- La durée des travaux : début et fin supposés du chantier ainsi que - De duur van de werken : vermoedelijke begin en einddatum van de
les dates de début et de fin d’intervention des différentes entreprises sur werf en de begin- en einddatum van de tussenkomst van de verschil-
le chantier. Ces notions sont définies dans l’arrêté. lende ondernemingen op de werf. Die begrippen worden in het besluit
bepaald.
- Le montant des travaux. - Het bedrag van de werken.
7. L’avis du Conseil d’Etat 7. Het advies van de Raad van State
La majorité des remarques émises par le Conseil d’Etat ont été De meeste opmerkingen van de Raad van State zijn gevolgd, met
rencontrées, à l’exception de : uitzondering van :
1° la remarque en ce qui concerne la notion ″infraction grave″. Il est 1° de opmerking in verband met het begrip ″op ernstige wijze in
très difficile de résumer cette notion en quelques règles simples. Déjà overtreding zijn″. Dit begrip is heel moeilijk in enkele eenvoudige
en 1978, lorsque la réglementation a été instaurée, les administrations regels samen te vatten. De betrokken administraties hebben reeds
concernées ont rédigé une liste avec les infractions graves. La législa- in 1978, toen de regeling is ingevoerd, een niet beperkende lijst gemaakt
```

### royal-decree-2007-12-27-gazette p-519e4e20a2e6315a9192637c (context by lk-738f76c4-b502-4347-bb4b-97fb92416140)

```text
prise commerciale ou artisanale, et la rémunération des guichets Ondernemingen als handels- of ambachtsonderneming, en de vergoe-
d’entreprises agréés, modifié par les arrêtés des 5 juin et 21 septem- ding van de erkende ondernemingsloketten, gewijzigd bij de besluiten
bre 2004 et 22 décembre 2005; van 5 juni en 21 september 2004 en 22 december 2005,
Vu l’arrêté royal du 19 juin 2003 portant sur les modalités d’accès à la Gelet op het Koninklijk besluit van 19 juni 2003 houdende de nadere
Banque-carrefour des entreprises; regelen voor de toegang tot de Kruispuntbank van Ondernemingen;
Vu les avis de l’Inspecteur des Finances, donnés les 9 mai et Gelet op de adviezen van de Inspecteur van Financiën gegeven op
22 novembre 2007; 9 mei en 22 november 2007;
Vu l’accord de Notre Ministre du Budget donné le 23 novembre 2007; Gelet op de akkoordbevinding van Onze Minister van Begroting van
23 november 2007;
Vu l’avis du Comité de gestion de l’Office national de Sécurité sociale, Gelet op het advies van het Beheerscomité van de Rijksdienst voor
donné le 27 avril 2007; Sociale Zekerheid, gegeven op 27 april 2007;
Vu l’avis du Conseil national du travail, donné le 17 juillet 2007; Gelet op het advies van de Nationale Arbeidsraad, gegeven op
17 juli 2007;
Vu l’avis 43.899/2 du Conseil d’Etat, donné le 12 décembre 2007, Gelet op advies 43.899/2 van de Raad van State, gegeven op
en application de l’article 84, § 1er, alinéa 1er, 2°, des lois coordonnées 12 december 2007, met toepassing van artikel 84, § 1, eerste lid, 2°, van
sur le Conseil d’Etat; de gecoördineerde wetten op de Raad van State;
Vu l’urgence motivée par la nécessité de faire entrer en vigueur à la Gelet op het verzoek om spoedbehandeling gemotiveerd door het feit
date prévue, soit le 1er janvier 2008, les nouvelles mesures d’exécution dat de nieuwe maatregelen tot uitvoering van artikelen 400 tot 408 van
des articles 400 à 408 du CIR/92 et 30bis de l’arrêté royal du het WIB/92 en 30bis van het koninklijk besluit van 28 november 1969
28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant tot uitvoering van de wet van 27 juni 1969 tot herziening van de
```

### royal-decree-2007-12-27-gazette p-1c7f16d32d3806bef7ad35ec (cited by lk-738f76c4-b502-4347-bb4b-97fb92416140)

```text
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des besluitwet van 28 december 1944 betreffende de maatschappelijke
travailleurs tels que modifiés par la loi-programme du 27 avril 2007 afin zekerheid der arbeiders zoals gewijzigd bij de programmawet van
de mettre lesdites dispositions en conformité avec l’arrêt rendu le 27 april 2007 op de voorziene datum, namelijk 1 januari 2008, in
9 novembre 2006 par la Cour de justice des Communautés européennes werking moeten treden om voormelde bepalingen in overeenstemming
(réf. : C-433/04); te brengen met het arrest dat het Hof van Justitie van de Europese
Gemeenschappen op 9 november 2006 heeft gewezen (ref. : C-433/04);
Qu’à défaut de mesures d’exécution nouvelles les articles 400 à 408 Dat, bij gebrek aan nieuwe uitvoeringsmaatregelen, artikelen 400
du CIR/92 et 30bis de l’arrêté royal précité du 28 novembre 1969 ne tot 408 van het WIB/92 en 30bis van voormeld koninklijk besluit van
seraient plus opérants, certaines mesures contenues dans l’arrêté 28 november 1969 niet meer uitvoerbaar zouden zijn aangezien het Hof
d’exécution du 26 décembre 1998 ayant été sanctionnées par la Cour de van Justitie bepaalde maatregelen in het uitvoeringsbesluit van 26 decem-
justice; ber 1998 heeft veroordeeld;
Qu’il n’est pas dans les intentions du gouvernement de supprimer Dat de regering niet de bedoeling heeft deze maatregelen tot
purement et simplement ces mesures visant à lutter contre la fraude bestrijding van fraude in de bouwsector zomaar in te trekken;
dans le secteur de la construction;
Que, tenant compte de la condamnation intervenue le 9 novem- Dat, rekening houdende met de veroordeling op 9 november 2006 en
bre 2006 et des délais nécessaires aux différentes administrations pour met de voor de verschillende administraties nodige termijnen om te
pouvoir disposer des applications informatiques permettant d’appli- kunnen beschikken over informatica-applicaties waarbij de reglemen-
quer la réglementation sans contrevenir à nouveau aux articles 49 CE tering kan worden toegepast zonder nieuwe overtreding van artike-
et 50 CE la loi-programme en préparation prévoit de, temporairement, len 49 EG en 50 EG, voorziet de programmawet in voorbereiding in de
suspendre les mesures fiscales obligeant les commettants et entrepre- tijdelijke opschorting van de fiscale maatregelen waarbij de opdracht-
```

### royal-decree-2007-12-27-gazette p-bfdb6a02625dc0f8e2a21399 (cited by lk-738f76c4-b502-4347-bb4b-97fb92416140)

```text
neurs à effectuer des retenues sur factures à défaut de quoi leur gevers en aannemers verplicht zijn inhoudingen op facturen te doen,
responsabilité solidaire peut être mise en cause. Les textes en question zonder dewelke ze hoofdelijk aansprakelijk kunnen worden gesteld.
ne seront applicables que lorsque le SPF Finances sera dans la capacité Bedoelde teksten zullen slechts van toepassing zijn wanneer de FOD
de faire la publicité des dettes de ses débiteurs dans le respect de la loi Financiën de schulden van zijn schuldenaars zal kunnen bekendmaken
du 8 décembre 1992 relative à la protection de la vie privée à l’égard des mits naleving van de wet van 8 december 1992 tot bescherming van de
traitements de données à caractère personnel. Cette suspension n’entrant persoonlijke levenssfeer ten opzichte van de verwerking van persoons-
pas dans les mesures transitoires que le Roi peut prendre en application gegevens. Deze opschorting maakt geen deel uit van de overgangs-
de l’article 146 de la loi-programme du 27 avril 2007; maatregelen die de Koning bij toepassing van artikel 146 van de
programmawet van 27 april 2007 kan nemen;
Sur la proposition de Notre Vice-Premier Ministre et Ministre des Op de voordracht van Onze Vice-Eerste Minister en Minister van
Finances, de Notre Ministre de l’Economie et des Indépendants, de Financiën, Onze Minister van Economie en Zelfstandigen, Onze
Notre Ministre des Affaires sociales et de Notre Ministre de l’Emploi, Minister van Sociale Zaken en Onze Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
CHAPITRE I . — Champ d’application HOOFDSTUK I. — Werkingssfeer
er
```

### royal-decree-2007-12-27-gazette p-cf73224791fa23401e836c4a (context by lk-738f76c4-b502-4347-bb4b-97fb92416140)

```text
Article 1 . Les activités visées à l’article 400, 1°, du Code des impôts Artikel 1. De in artikel 400, 1°, van het Wetboek van de inkomsten-
sur les revenus 1992 et à l’article 30bis, § 1er, 1°, de la loi du 27 juin 1969 belastingen 1992 en in artikel 30bis, § 1, 1°, van de wet van 27 juni 1969
révisant l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale tot herziening van de besluitwet van 28 december 1944 betreffende de
des travailleurs, sont les activités visées à l’article 20, § 2, de l’arrêté maatschappelijke zekerheid der arbeiders, bedoelde werkzaamheden
royal n° 1 du 29 décembre 1992, relatif aux mesures tendant à assurer zijn de werkzaamheden die zijn vermeld in artikel 20, § 2, van het
le paiement de la taxe sur la valeur ajoutée. koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de
regeling voor de voldoening van de belasting over de toegevoegde
waarde.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66277
CHAPITRE II. — Enregistrement comme entrepreneur HOOFDSTUK II. — Registratie als aannemer
re
Section 1 . — Conditions à remplir pour pouvoir être enregistré Afdeling 1. — Voorwaarden waaraan moet worden voldaan
comme entrepreneur om als aannemer te kunnen worden geregistreerd
```

### royal-decree-2007-12-27-gazette p-aae736c5d95667989f3d3104 (cited by lk-738f76c4-b502-4347-bb4b-97fb92416140)

```text
tion évoluant tout le temps, cela est aussi valable pour cette liste. En van ernstige overtredingen. Aangezien de wetgeving steeds evolueert,
outre, le groupe d’impulsion doit garantir l’uniformité des décisions, ce is dit ook het geval voor die lijst. Bovendien moet de stuurgroep toezien
qui implique qu’il doit vérifier à ce que toutes les conditions soient op de eenvormigheid van de beslissingen, wat inhoudt dat ze moet
contrôlées de la même façon. Etant donné que ce point n’a pas posé nagaan of alle voorwaarden op dezelfde wijze worden gecontroleerd.
beaucoup de critiques et que reprendre une longue liste n’augmentera Aangezien dit punt tot nog toe geen problemen heeft gegeven en
pas la lisibilité des textes, il est jugé que l’avis ne doit pas être suivi sur aangezien een lange lijst opnemen de leesbaarheid van de teksten niet
ce point. zal bevorderen, wordt geoordeeld dat het advies op dit punt niet moet
worden gevolgd;
2° la remarque concernant la publication des avis du groupe 2° de opmerking betreffende de bekendmaking van de adviezen van
d’impulsion n’est pas pertinente. Ces avis doivent être portés à la de stuurgroep is niet pertinent. Deze adviezen moet aan alle belang-
connaissance de toute personne qui est intéressée. Donc, il faut prévoir stellenden kenbaar worden gemaakt. Derhalve moet een procedure
une procédure. Dans une phase transitoire, le système actuel est worden vastgelegd. In een overgangsfase wordt het huidige systeem
maintenu ce qui implique une publication au Moniteur belge comme la behouden dat erop neerkomt dat de bekendmaking via het Belgisch
publication des décisions coulées en force de chose jugée. Une erreur de Staatsblad gebeurt zoals de bekendmaking van in kracht van gewijsde
traduction dans le texte francophone de l’article 34 qui était peut-être à gegane uitspraken. Een vertaalfout in de Franstalige tekst van artikel 34
l’origine de la remarque, est corrigée; die misschien aan de oorsprong lag van de opmerking, werd verbeterd;
3° la remarque qu’il n’y a pas de raison, suite à l’abrogation de 3° de opmerking dat er, door de opschorting van de verplichting tot
l’obligation de retenue et de la responsabilité solidaire, de fixer des inhouding en van de hoofdelijke aansprakelijkheid, geen reden is om
mesures d’exécution pour ces règles. Etant donné que l’arrêté forme un voor die regels de nodige uitvoeringsbepalingen vast te leggen.
tout qui essaie de régler tous les aspects d’exécution et que l’abrogation Aangezien dit besluit een volledig geheel vormt dat alle aspecten van
```

### royal-decree-2007-12-27-gazette p-d988675a2a09a95dca765643 (cited by lk-738f76c4-b502-4347-bb4b-97fb92416140)

```text
est en tout cas temporaire, il est jugé qu’il n’est pas opportun d’enlever de uitvoering poogt te regelen en aangezien de opschorting hoe dan
ces dispositions des textes pour les remettre dans quelques mois. ook tijdelijk is, wordt gemeend dat het niet opportuun is die bepalingen
nu uit de teksten te verwijderen om ze binnen enkele maanden terug in
te voeren.
Le Ministre des Finances, De Minister van Financiën,
D. REYNDERS D. REYNDERS
La Ministre de l’Economie, des Indépendants et de l’Agriculture, De Minister van Economie, Zelfstandigen en Landbouw,
Mme S. LARUELLE Mevr. S. LARUELLE
Le Ministre de l’Emploi, De Minister van Werk,
J. PIETTE J. PIETTE
La Ministre des Affaires sociales et de la Santé publique, De Minister van Sociale Zaken en Volksgezondheid,
Mme L. ONKELINX Mevr. L. ONKELINX
27 DECEMBRE 2007. — Arrêté royal portant exécution des 27 DECEMBER 2007. — Koninklijk besluit tot uitvoering van de
articles 400, 401, 403, 404 et 406 du Code des impôts sur les artikelen 400, 401, 403, 404 en 406 van het Wetboek van de
revenus 1992 et de l’article 30bis de la loi du 27 juin 1969 révisant inkomstenbelastingen 1992 en van artikel 30bis van de wet van
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
travailleurs betreffende de maatschappelijke zekerheid der arbeiders
ALBERT II, Roi des Belges, ALBERT II, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 Gelet op de wet van 27 juni 1969 tot herziening van de besluitwet van
```

### royal-decree-2007-12-27-gazette p-72074cc781ccf3d378c7f784 (context by lk-738f76c4-b502-4347-bb4b-97fb92416140)

```text
concernant la sécurité sociale des travailleurs, notamment l’article 30bis, 28 december 1944 betreffende de maatschappelijke zekerheid der
```

