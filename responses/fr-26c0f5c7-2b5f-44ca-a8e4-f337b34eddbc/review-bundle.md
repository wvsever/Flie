# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written. Digest-bearing claims and limitations remain intact and may contain prior reviewer commentary; never attest blindness after seeing such conclusions.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 11.1,
  "detail": "run by the remote factory executor at af18bc10ad464d2a6b46c279ad322f5ca0b0b2a6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at af18bc10ad464d2a6b46c279ad322f5ca0b0b2a6"
 }
]
```

## lk-78ea0afe-fcec-4587-8031-63462a9dc683

- inputSha256: `e520506dd7ab42111e865c43f0bedd844acbde91bf027e4c149d24933161d4b1`
- dependencyDigests: `{"lk-9631fe56-5fad-4ded-a28e-4db3142ba139": "4920ae56fdfa7c35129e9e7a0ec16545de88663be0bfcd0f50b402014f205bd6"}`
- passages: social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (cited), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-f4131786eca0c3495969a230 (context), social-security-act-1969/p-62f5b1b07e136da829f175aa (cited), social-security-act-1969/p-c17d9b1881032ca4403351b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78ea0afe-fcec-4587-8031-63462a9dc683","kind":"definition","title":"Social Security Act of 27 June 1969, art. 30bis, § 3, seventh paragraph, and § 3/1: what own social debts are and when an employer is, or is not, regarded as a debtor towards RSZ or a subsistence-security fund","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Voor de toepassing van diezelfde bepaling wordt beschouwd geen schuldenaar te zijn ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"voor het bouwbedrijf (PC 124);"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van de Patronale Dienst voor Organisatie voor Kontrole van de Bestaanszekerheidsstelsels (PDOK)"},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels."},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"Voor de toepassing van paragraaf 2 verstaat men onder sociale schulden, het geheel van de sommen die verschuldigd zijn door een werkgever aan de Rijksdienst voor Sociale Zekerheid."},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid"},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan."}],"actor":{"text":"Employers.","evidenceIds":["e1","e2"]},"action":{"text":"Own social debts are the sums that may be owed to RSZ or to a subsistence-security fund (Act of 7 January 1958) in the capacity of employer. An employer that has not sent all required declarations up to those for the penultimate elapsed quarter is regarded as a debtor towards RSZ; one whose gross wage data for workers up to that quarter are not all available to the subsistence-security fund is regarded as a debtor towards that fund.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Sums claimed under joint liability also count as social debts in the situations of the fifth and sixth paragraphs of § 3 (see the record on the listing of a jointly liable party).","evidenceIds":["e3"]}],"exceptions":[{"text":"Not a debtor towards RSZ (§ 3/1, first paragraph): an employer that has sent RSZ all required declarations up to those for the penultimate elapsed quarter and owes not more than EUR 2,500 in contributions, increases, fixed fees, late interest or legal costs; an employer under the joint committee for construction (PC 124), by derogation from the EUR 2,500 test, that has paid the provisions of art. 34bis of the royal decree of 28 November 1969.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Not a debtor towards a subsistence-security fund (§ 3/1, second paragraph): an employer under PC 124 whose gross wage data for workers up to the penultimate elapsed quarter are all available to the PDOK and that owes not more than EUR 70 as contribution financing the loyalty and bad-weather stamps.","evidenceIds":["e8","e9","e10","e11"]},{"text":"Payment plan (art. 12, § 3, second paragraph, of the same Act): for the RSZ databases of art. 12, § 2, debts under a payment plan obtained without court procedure or enforcement order, or by a final court decision, are not taken into account if the debtor proves that the instalments are strictly respected.","evidenceIds":["e12","e13","e14"]}],"quantities":[{"text":"EUR 2,500 towards RSZ (employers outside PC 124) and EUR 70 towards the fund (PC 124): the text says 'niet meer dan', so an amount equal to the threshold does not make the employer a debtor.","evidenceIds":["e6","e11"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026). Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (the amending footnotes for those changes are outside the cited passages). Check which version applies on the date concerned.","The implementing royal decrees (amounts, time limits, modalities, lists of debts) are not part of this source and were not verified here.","Art. 12, § 3 states the payment-plan exclusion 'for the application of paragraph 2' (the databases); art. 30bis, § 3/1 does not repeat it, so whether it also governs a joint-liability assessment made outside the databases is not stated and stays unknown. The King may add further excluded cases; none were read.","Art. 26, §§ 1, 2 and 2/1 of the royal decree of 27 December 2007, which set the same thresholds, are repealed from 1 April 2019; only § 3, the list of components of own social debts, remains (lk-f838fc1a). lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db and lk-b62565af-c28c-4a48-b851-2e046f0a3d83 record the 2007 wording.","Split on 23 December 2026 from lk-779d3696-bfdc-4084-9c84-e2ecd192aafc; this record states only own social debts and who is regarded as a debtor (§ 3, seventh paragraph, and § 3/1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-779d3696-bfdc-4084-9c84-e2ecd192aafc","evidenceIds":["e1"],"note":"Atomic successor: own social debts and who is regarded as a debtor (§ 3, seventh paragraph, and § 3/1)."},{"type":"DEPENDS_ON","target":"lk-9631fe56-5fad-4ded-a28e-4db3142ba139","evidenceIds":["e1"],"note":"Art. 12, § 3, second paragraph: debts under a strictly respected payment plan are not taken into account for the withholding databases."}]}
```

## lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb

- inputSha256: `15fb8255ca4b79dfb1e87c015325a05541181c48443cd2b624bc3c2239581b59`
- dependencyDigests: `{"lk-2d23fe78-1ae2-4d27-b4f4-3738baead418": "23e70b0c93d31bd0f382f17d111dc39e6bdb03fa7827461c1c2d83056fa10ba0"}`
- passages: pc124-training-employment-cao-2021-12-16/p-403ab7e8ec6d66c1fd6a6116 (context), pc124-training-employment-cao-2021-12-16/p-d34e974b62911e2f818487f1 (cited), pc124-training-employment-cao-2021-12-16/p-e6a9334d45901d53efca8c5e (cited), pc124-training-employment-cao-2021-12-16/p-5bc5e6b25743bc292b0ecbbd (cited), pc124-training-employment-cao-2021-12-16/p-41f65fa6c2ad6161b01f84e9 (context), pc124-training-employment-cao-2021-12-16/p-436a6ee16f19fa20da5f3962 (cited), pc124-training-employment-cao-2021-12-16/p-336b8199708dbdc48349beef (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-c7754e5361b5532951a674f4 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-69f436bbe25aeecbf21c0c09 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-254316d5fdce564a1df26aae (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-278a7df193c0d6addcdf4006 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eef5322448fea8fdd656ffb0 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-7ee4a4f90e19b2c537df2bdf (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a8fea41f2233beba1874d978 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-65527ee480f5a3420b856fc3 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b677c4ed960a3a0b4e91557e (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-6b394aea195c429377933a3d (cited), pc124-training-employment-cao-2021-12-16/p-ad1aa5a00544f4043f15c72d (context), pc124-training-employment-cao-2021-12-16/p-1545778ab61106865117c066 (cited), pc124-training-employment-cao-2021-12-16/p-bf0463d41abfed834c083a36 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb","kind":"financial","title":"PC 124 training CAO 2021 art. 31 §§ 3-4 (historical, 2021-2022): for weekday training recognised for paid educational leave, Constructiv advances EUR 25 per hour and tops it up by the difference between the regional wage-cost intervention and EUR 15","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-d34e974b62911e2f818487f1","quote":"regeling betaald educatief verlof georganiseerd"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-5bc5e6b25743bc292b0ecbbd","quote":"gelijk aan € 25 per effectief gevolgd opleidingsuur"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-5bc5e6b25743bc292b0ecbbd","quote":"toestaat om Constructiv aan te stellen om alle"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-5bc5e6b25743bc292b0ecbbd","quote":"kalenderjaar de minimumduur bereikt van de"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"§ 4. Als de opleiding aanleiding geeft tot een"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"tussenkomst van de bevoegde gewestelijke of"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"zover het niet om een bedrijfsinterne opleiding gaat,"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"aangevuld met een bijkomend bedrag dat"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"overeenstemt met het verschil tussen de"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"het bedrag van € 15. Dit bijkomende bedrag wordt"},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"uitbetaald aan de onderneming bij de definitieve"},{"id":"e12","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"afrekening die plaatsvindt vóór het einde van het"},{"id":"e13","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"kwartaal dat volgt op de periode bedoeld bij artikel"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6a9334d45901d53efca8c5e","quote":"betalingen aan Constructiv verschuldigd zijn, met"},{"id":"e15","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6a9334d45901d53efca8c5e","quote":"weerverletzegels, worden uitgesloten uit de"},{"id":"e16","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e17","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e18","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e19","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e20","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e24","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-69f436bbe25aeecbf21c0c09","quote":"§ 3. Als het aantal opleidingsuren gevolgd per werknemer en per jaar dat begint op 1 september en eindigt op 31 augustus van het volgende kalenderjaar de minimumduur bereikt van de opleidingen erkend in het kader van de regeling betaald educatief verlof"},{"id":"e25","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-69f436bbe25aeecbf21c0c09","quote":"de onderneming toestaat om Constructiv aan te stellen om alle administratieve en financiële opvolging van haar dossier uit te voeren."},{"id":"e26","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-eef5322448fea8fdd656ffb0","quote":"Om in aanmerking te komen voor de sectorale steunmaatregelen waarin de artikelen 30 en 31 van deze overeenkomst voorzien, moet de beroepsopleiding worden georganiseerd door een opleidingscentrum dat over een structurele sectorale erkenning beschikt"},{"id":"e27","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a8fea41f2233beba1874d978","quote":"kent Constructiv de sectorale tussenkomst toe als het centrum beschikt over een erkenning verleend door Constructiv of een dergelijke erkenning heeft behaald"},{"id":"e28","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b677c4ed960a3a0b4e91557e","quote":"In dit geval zal geen enkele tussenkomst ten laste van Constructiv vallen."},{"id":"e29","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-6b394aea195c429377933a3d","quote":"heeft de werkgever de keuze om zijn aanvraag tot terugbetaling rechtstreeks naar de bevoegde gewestelijke administratie te sturen of een beroep te doen op het stelsel van \"terugbetaling-indeplaatsstelling\""},{"id":"e30","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-278a7df193c0d6addcdf4006","quote":"Ongeacht de in het kader van § § 5 en 6 gemaakte keuze, kan de onderneming Constructiv opdracht geven"},{"id":"e31","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-1545778ab61106865117c066","quote":"§ 3. De bij artikels 30 en 31 van deze overeenkomst"},{"id":"e32","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-1545778ab61106865117c066","quote":"gecumuleerd met de premies die werden"}],"actor":{"text":"PC 124 undertaking whose workers follow weekday training recognised by Constructiv for paid educational leave (Recovery Act of 22 January 1985, chapter 4 section 6).","evidenceIds":["e1","e4"]},"action":{"text":"Receives from Constructiv an advance of EUR 25 per hour of training actually followed and, where a regional or community authority intervenes in the wage costs, an additional amount equal to the difference between that regional intervention and EUR 15.","evidenceIds":["e2","e5","e6","e8","e9","e10"]},"conditions":[{"text":"Art. 31 § 3 (context): the hours followed per worker in the year 1 September-31 August reach the minimum duration of trainings recognised for paid educational leave, and the regional rules applicable to the establishment unit allow the undertaking to mandate Constructiv for the full administrative and financial follow-up (sector 'reimbursement-subrogation' system).","evidenceIds":["e4","e3","e24","e25"]},{"text":"The top-up applies only if the training is not an in-company training.","evidenceIds":["e7"]},{"text":"Art. 32 §§ 1 and 3 (cumulative eligibility condition for all sector support under arts. 30 and 31, recorded separately as lk-2d23fe78-1ae2-4d27-b4f4-3738baead418): the training is organised by a training centre with structural sector recognition under one of the listed public and sector partners (VDAB, Forem, Bruxelles-Formation, Arbeitsamt, BRC Bouw, IFAPME, SYNTRA, EFPME, IAWM, Confederatie Bouw, Bouwunie, FEMA), or by another centre that has or has obtained a recognition granted by Constructiv.","evidenceIds":["e26","e27"]},{"text":"Art. 31 §§ 6-7 (context): where the regional rules allow the sector 'reimbursement-subrogation' system, the employer may choose either to send its reimbursement claim directly to the competent regional administration or to use the sector system; whatever the choice under §§ 5 and 6, the undertaking may mandate Constructiv for the full administrative and financial follow-up of its dossier. The text does not say expressly whether the Constructiv advance is paid when the employer chooses the direct regional route, nor how a § 7 mandate relates to the advance where the sector system cannot be applied (§ 5); not resolved.","evidenceIds":["e29","e30"]}],"exceptions":[{"text":"Art. 31 § 2 (context): employers that still owe Constructiv payments, including for the fidelity and bad-weather stamps, are excluded from the sector system until they have regularised.","evidenceIds":["e14","e15"]},{"text":"Art. 31 § 5 (context): where the sector 'reimbursement-subrogation' system cannot be applied, the employer sends its reimbursement claim to the competent regional administration and no intervention is borne by Constructiv (no advance and no top-up).","evidenceIds":["e28"]},{"text":"Art. 55 § 3 (context, recorded as lk-72b6266c-dd27-41f2-ab5f-db19907c521e): the advantages of arts. 30 and 31 may not be cumulated with the premiums set by the collective agreement referred to in art. 55 § 1.","evidenceIds":["e31","e32"]}],"timing":[{"text":"The additional amount is paid at the final settlement before the end of the quarter following the period referred to in art. 30 § 2 (the 1 September-31 August year).","evidenceIds":["e11","e12","e13"]},{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e16"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e17","e18","e19","e20","e21","e22","e23"]}],"quantities":[{"text":"Advance EUR 25 per hour actually followed; top-up = difference between the regional intervention and EUR 15.","evidenceIds":["e2","e9","e10"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passage p-436a6ee16f19fa20da5f3962, which the index labels 'Art. 23 § 4'; it is art. 31 § 4 (its § 3 reference and the reference to art. 30 § 2 confirm the numbering). Art. 31 §§ 1-3 (p-d34e974b62911e2f818487f1, p-e6a9334d45901d53efca8c5e, p-5bc5e6b25743bc292b0ecbbd) are context).","The opening words of art. 31 § 3 are lost in the deposited PDF's text layer (page 11, garbled bottom line); the Dutch Gazette annex 1 of the royal decree of 7 October 2022 gives § 3 in full and confirms the reading (p-69f436bbe25aeecbf21c0c09) [updated LR5 2026-12-11; earlier text: reconstructed from the surviving lines]. The text does not say in which direction the 'difference' is calculated if the regional intervention exceeds EUR 15; the arithmetic was not resolved.","Paid educational leave has since been regionalised (for example Flemish training leave); the regional rules and amounts were not read. Training hours themselves are paid as normal wage by the employer (art. 29, context).","For Flie: concerns company reimbursements, not worker pay; recorded for training-cost history only.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 31, §§ 3 and 4 (EUR 25.00 advance; top-up by the difference with EUR 15.00) [corrected LR5 2026-12-11; earlier text: could not be read].","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e21, e22, e23): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022). The stale note that the French Gazette text could not be read was replaced: it is archived and was read for art. 31, §§ 3 and 4 (EUR 25.00 advance; top-up by the difference with EUR 15.00). Art. 31, § 3 is now also quoted from the Dutch Gazette annex 1 (e24, e25), which gives the paragraph in full and confirms the reading reconstructed from the deposited PDF; the reconstruction caveat was updated.","Negative scenario: training given by a centre that is neither structurally recognised under a listed partner nor recognised by Constructiv (art. 32 §§ 1 and 3) gives no advance and no top-up; an in-company training can give the advance but not the top-up (§ 4); where the regional rules do not allow the subrogation system, Constructiv pays nothing (§ 5).","LR5 improvement 2026-12-11: added the cumulative eligibility condition of art. 32 §§ 1 and 3 (training by a structurally recognised centre of the listed partners or a Constructiv-recognised centre; e26, e27) with a DEPENDS_ON edge to lk-2d23fe78-1ae2-4d27-b4f4-3738baead418; added art. 31 § 5 (no Constructiv intervention where the subrogation system cannot apply; e28), § 6 (employer's choice of the direct regional route; e29), § 7 (e30) and the art. 55 § 3 non-cumulation rule (lk-72b6266c-dd27-41f2-ab5f-db19907c521e; e31, e32), quoted from the Dutch Gazette annex 1 and the deposited text.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968, pc124-training-cao-2021-binding-royal-decree-2022-10-07 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."],"relationships":[{"type":"DEPENDS_ON","target":"lk-2d23fe78-1ae2-4d27-b4f4-3738baead418","evidenceIds":["e26","e27"],"note":"Art. 32 § 1 makes eligibility for the sector support of arts. 30 and 31 (including this advance and top-up) conditional on the training being organised by a structurally recognised centre of the listed partners; § 3 extends it to centres recognised by Constructiv. The target records that condition."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (context by lk-78ea0afe-fcec-4587-8031-63462a9dc683)

```text
18) boomkwekerijen, met uitzondering van bosboomkwekerijen;
19) overige plantenvermeerdering;
20) ondersteunende activiteiten in verband met de teelt van gewassen;
21) voorbereiden van landbouwvelden;
22) opzetten van een teelt;
23) besproeien van gewassen ook vanuit de lucht;
24) snoeien van fruitbomen en van wijnstokken;
25) overplanten van rijst en uitdunnen van bieten;
26) verhuur van landbouwmachines en -werktuigen met bedieningspersoneel;
27) ongediertebestrijding (ook konijnen) met betrekking tot de landbouw;
28) exploitatie van irrigatiesystemen voor de landbouw;
29) bosbouw en andere bosbouwactiviteiten;
30) exploitatie van bossen;
31) verzamelen van in het wild groeiende producten met uitzondering van hout;
32) ondersteunende diensten in verband met de bosbouw;
33) landschapsverzorging;]11
b) bovendien, voor de toepassing van de §§ 7 tot 9, de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;]7
2° opdrachtgever : eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer :
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
```

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (cited by lk-78ea0afe-fcec-4587-8031-63462a9dc683)

```text
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° [4 ...]4
§ 2. [4 ...]4
§ 3. De opdrachtgever die voor de in § 1 vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1 vermelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]11 De Koning stelt hiervan een lijst op. [9 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]9
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
[10 ...]10
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [12 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]12 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
[11 § 3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
```

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-78ea0afe-fcec-4587-8031-63462a9dc683; excerpt; retrieve the complete passage with source.passages)

```text
Voor de toepassing van diezelfde bepaling wordt beschouwd geen schuldenaar te zijn ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :
- die valt onder bevoegdheid van het paritair comité voor het bouwbedrijf (PC 124);
- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van de Patronale Dienst voor Organisatie voor Kontrole van de Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11
[5 [11 § 3/2.]11 Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in § 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
§ 4. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het
[... 3974 characters after]
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (context by lk-78ea0afe-fcec-4587-8031-63462a9dc683)

```text
[9 De]9 aannemer die de in § 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [14 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]14 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [14 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.]14;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
```

### social-security-act-1969 p-f4131786eca0c3495969a230 (context by lk-78ea0afe-fcec-4587-8031-63462a9dc683)

```text
Art. 11. De Rijksdienst voor maatschappelijke zekerheid kan dadingen en compromissen sluiten.
```

### social-security-act-1969 p-62f5b1b07e136da829f175aa (cited by lk-78ea0afe-fcec-4587-8031-63462a9dc683)

```text
Art. 12.[1 § 1. Aan al wie het bij brief vraagt en een wettig belang doet gelden, deelt de Rijksdienst voor Sociale Zekerheid binnen de maand het bedrag mede van zijn schuldvordering ten laste van een met name aangeduide werkgever. De Koning bepaalt wat wordt begrepen onder sociale schulden in functie van de wettelijke basis die wordt ingeroepen om dergelijke mededeling te bekomen of in functie van het rechtmatig belang.
§ 2. Voor de gevallen waarin een opdrachtgever of een aannemer in aanmerking komt om hoofdelijk aansprakelijk te worden gesteld op basis van een bepaling van deze wet of haar uitvoeringsbesluiten, stelt de voornoemde Rijksdienst gegevensbanken ter beschikking van de opdrachtgever of de aannemer, die hem toelaat om na te gaan of hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen. Voor elk type van hoofdelijke aansprakelijkheid kan de Koning een bedrag bepalen vanaf hetwelk de factuur die hem wordt overgelegd, moet vergezeld zijn van een attest dat het bedrag vaststelt van zijn schuld zoals door de Koning bepaald teneinde de toepasselijke inhouding te beperken tot dit bedrag. Het attest houdt rekening met de schuld op de dag waarop het is aangemaakt. De Koning bepaalt de geldigheidsduur van het attest.
§ 3. Voor de toepassing van paragraaf 2 verstaat men onder sociale schulden, het geheel van de sommen die verschuldigd zijn door een werkgever aan de Rijksdienst voor Sociale Zekerheid. De Koning stelt hiervan de lijst op. Deze lijst kan verschillen naargelang de specifieke kenmerken die op elk type hoofdelijke aansprakelijkheid van toepassing zijn of in functie van het type van de mededeling.
Naast de gevallen bepaald door de Koning, rekening houdend met de specifieke wettelijke basissen of het specifieke rechtmatig belang, worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan.
De gegevensbanken hebben bewijskracht voor de toepassing van die wetten waarvan de Koning een lijst opstelt. In specifieke gevallen kunnen ze doorverwijzen naar de voornoemde Rijksdienst die een papieren attest aflevert.]1
----------
(1)<W 2012-03-29/08, art. 59, 044; Inwerkingtreding : 01-07-2012>
(2)<W 2016-12-01/22, art. 2, 065; Inwerkingtreding : 01-01-2017>
```

### social-security-act-1969 p-c17d9b1881032ca4403351b9 (context by lk-78ea0afe-fcec-4587-8031-63462a9dc683)

```text
Art. 12 TOEKOMSTIG RECHT.
[1 § 1. Aan al wie het bij brief vraagt en een wettig belang doet gelden, deelt de Rijksdienst voor Sociale Zekerheid binnen de maand het bedrag mede van zijn schuldvordering ten laste van een met name aangeduide werkgever. De Koning bepaalt wat wordt begrepen onder sociale schulden in functie van de wettelijke basis die wordt ingeroepen om dergelijke mededeling te bekomen of in functie van het rechtmatig belang.
§ 2. Voor de gevallen waarin een opdrachtgever of een aannemer in aanmerking komt om hoofdelijk aansprakelijk te worden gesteld op basis van een bepaling van deze wet of haar uitvoeringsbesluiten, stelt de voornoemde Rijksdienst gegevensbanken [3 , waarvan hij de verwerkingsverantwoordelijke is,]3 ter beschikking van de opdrachtgever of de aannemer, die hem toelaat om na te gaan of hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen. Voor elk type van hoofdelijke aansprakelijkheid kan de Koning een bedrag bepalen vanaf hetwelk de factuur die hem wordt overgelegd, moet vergezeld zijn van een attest dat het bedrag vaststelt van zijn schuld zoals door de Koning bepaald teneinde de toepasselijke inhouding te beperken tot dit bedrag. Het attest houdt rekening met de schuld op de dag waarop het is aangemaakt. De Koning bepaalt de geldigheidsduur van het attest.
§ 3. Voor de toepassing van paragraaf 2 verstaat men onder sociale schulden, het geheel van de sommen die verschuldigd zijn door een werkgever aan de Rijksdienst voor Sociale Zekerheid. De Koning stelt hiervan de lijst op. Deze lijst kan verschillen naargelang de specifieke kenmerken die op elk type hoofdelijke aansprakelijkheid van toepassing zijn of in functie van het type van de mededeling.
Naast de gevallen bepaald door de Koning, rekening houdend met de specifieke wettelijke basissen of het specifieke rechtmatig belang, worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan.
De gegevensbanken hebben bewijskracht voor de toepassing van die wetten waarvan de Koning een lijst opstelt. In specifieke gevallen kunnen ze doorverwijzen naar de voornoemde Rijksdienst die een papieren attest aflevert.]1
[3 § 4. De gegevensbanken bedoeld in paragraaf 2 kunnen enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die hoofdelijk aansprakelijk kunnen worden gesteld in de zin van de bepalingen van deze wet. Deze raadpleging heeft tot doel de voormelde natuurlijke of rechtspersonen op de hoogte te brengen, enerzijds, van het feit dat de onderneming vermeld in de gegevensbank, waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten met het oog op het uitvoeren van werkzaamheden, niet voldoet aan de in België toepasselijke voorwaarden inzake betaling van sociale zekerheidsbijdragen, en anderzijds van het risico voor diezelfde rechtspersonen of natuurlijke personen om als gevolg van die vermelding hoofdelijk aansprakelijk te worden gesteld in de zin van de bepalingen van deze wet.
De Koning kan specifieke voorwaarden voorzien voor het raadplegen van deze gegevensbanken.
Elke onderneming die de gegevensbanken raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de gegevensbanken raadpleegt. Zij moet deze raadpleging, die een andere onderneming betreft, kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming en voor de in eerste lid genoemde doeleinden.
Het gebruik van deze gegevensbanken is onderworpen aan de naleving van het beleid inzake het gebruik van de gegevensbanken.
Voor bewijsdoeleinden krijgt de onderneming die de gegevensbanken raadpleegt een login toegewezen. Haar verbindingsgegevens worden opgeslagen in de gegevensbanken en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer.
In afwijking van het eerste lid, kunnen de databanken niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden uitsluitend voor privédoeleinden doet uitvoeren of overweegt te doen uitvoeren.]3
----------
(1)<W 2012-03-29/08, art. 59, 044; Inwerkingtreding : 01-07-2012>
(2)<W 2016-12-01/22, art. 2, 065; Inwerkingtreding : 01-01-2017>
(3)<W 2024-05-15/19, art. 202, 092; Inwerkingtreding : 01-01-2027>
```

### pc124-training-employment-cao-2021-12-16 p-403ab7e8ec6d66c1fd6a6116 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 3. Het in artikel 23 van de statuten van Constructiv § 3. Le Comité de gestion prévu à l'article 23 des
bedoelde Beheerscomité legt de betalings- statuts de Constructiv arrête les modalités et délai
modaliteiten en -termijn voor de sectorale du paiement de l'intervention sectorielle. Les
tussenkomst vast. Werkgevers die nog betalingen employeurs qui sont débiteurs envers Constructiv,
aan Constructiv verschuldigd zijn, met inbegrip van en ce compris le régime des timbres fidélité et
het stelsel van de getrouwheids- en intempéries, sont exclus de l'intervention
weerverletzegels, worden uitgesloten uit de sectorielle. Le Comité de gestion prévu à l'article
sectorale tussenkomst. Het in artikel 23 van de 23 des statuts de Constructiv autorise le paiement
statuten van Constructiv bedoelde Beheerscomité de l'intervention sectorielle aux employeurs qui,
staat de betaling van de sectorale tussenkomst toe devenus débiteurs envers Constructiv, ont
aan werkgevers die, nadat ze bedragen régularisé leur situation.
verschuldigd waren aan Constructiv, hun situatie
geregulariseerd hebben.
```

### pc124-training-employment-cao-2021-12-16 p-d34e974b62911e2f818487f1 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Artikel 31. § 1. Onder voorbehoud van Article 31. § 1er. SOUS réserve de ratification par la
bekrachtiging door het Paritair Comité voor het Commission paritaire de la construction,
Bouwbedrijf erkent Constructiv de opleidingen die Constructiv procède à la reconnaissance des
worden georganiseerd in uitvoering van dit formations organisées en exécution de ce chapitre
hoofdstuk met het oog op de toepassing van de en vue de l'application du régime du congé-
regeling betaald educatief verlof georganiseerd éducation payé organisé par la section 6 du
door afdeling 6 van hoofdstuk 4 van de herstelwet chapitre 4 de la loi de redressement du 22 janvier
van 22 januari 1985 houdende sociale bepalingen. 1985 contenant des dispositions sociales.
```

### pc124-training-employment-cao-2021-12-16 p-e6a9334d45901d53efca8c5e (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 2. Een sectoraal stelsel van "terugbetaling- § 2. Un système sectoriel de "remboursement-
indeplaatsstelling" wordt in werking gesteld in het subrogation" est mis en œuvre dans le cadre de
kader van de toepassing van de bij paragraaf 1 l'application des régimes visés au § 1er. Les
bepaalde regelingen. Werkgevers die nog employeurs qui sont débiteurs envers Constructiv,
betalingen aan Constructiv verschuldigd zijn, met en ce compris le régime des timbres fidélité et
inbegrip van het stelsel van de getrouwheids- en intempéries, sont exclus de l'application de ce
weerverletzegels, worden uitgesloten uit de système sectoriel. Le Comité de gestion prévu à
toepassing van deze sectorale regeling. Het in l'article 23 des statuts de Constructiv autorise le
```

### pc124-training-employment-cao-2021-12-16 p-5bc5e6b25743bc292b0ecbbd (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
artikel 23 van de statuten van Constructiv bedoelde paiement de l'intervention sectorielle aux
Beheerscomité staat de betaling van de sectorale employeurs qui, devenus débiteurs envers
tussenkomst toe aan werkgevers die, nadat ze Constructiv, ont régularisé leur situation.
bedragen verschuldigd waren aan Constructiv, hun
situatie geregulariseerd hebben.
de formation
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 11
en eindigt op 31 augustus van het volgende septembre et se terminant le 31 août de l'année
kalenderjaar de minimumduur bereikt van de civile suivante atteint la durée minimale des
opleidingen erkend in het kader van de regeling formations reconnues dans le cadre de la
betaald educatief verlof georganiseerd door réglementation du congé-éducation payé organisé
afdeling 6 van hoofdstuk 4 van de herstelwet van par la section 6 du chapitre 4 de la loi de
22 januari 1985 houdende sociale bepalingen redressement du 22 janvier 1985 contenant des
bestaat de sectorale tussenkomst uit een voorschot dispositions sociales, l'intervention sectorielle est
gelijk aan € 25 per effectief gevolgd opleidingsuur constituée d'un acompte égal à 25,00 € par heure
op voorwaarde dat de geldende reglementering de formation effectivement suivie pour autant que
volgens de vestigingseenheid waartoe de la réglementation applicable en fonction de l'unité
betrokken werknemers behoren, de onderneming d'établissement dont relèvent les travailleurs
toestaat om Constructiv aan te stellen om alle concernés autorise l'entreprise à mandater
administratieve en financiële opvolging van haar Constructiv pour assurer l'ensemble du suivi
```

### pc124-training-employment-cao-2021-12-16 p-41f65fa6c2ad6161b01f84e9 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
dossier uit te voeren. In dit geval wordt een administratif et financier de son dossier. Dans ce
sectoraal stelsel van "terugbetaling- cas, un système sectoriel de "remboursement-
indeplaatsstelling" in werking gesteld, in het kader subrogation" est mis en œuvre dans le cadre de
van de toepassing van de bij paragraaf 1 bepaalde l'application des régimes visés au § 1er. Cet
regelingen. Dit voorschot kan worden aangevuld acompte peut être complété par l'octroi d'un
door de toekenning van een bijkomend bedrag montant complémentaire dont les conditions ainsi
waarvan de voorwaarden en het bedrag worden que le montant sont déterminées au §4.
vastgesteld bij paragraaf 4.
```

### pc124-training-employment-cao-2021-12-16 p-436a6ee16f19fa20da5f3962 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 4. Als de opleiding aanleiding geeft tot een § 4. Lorsque la formation donne lieu à une
tussenkomst van de bevoegde gewestelijke of intervention des autorités régionales ou
gemeenschapsoverheden in de loonkosten en voor communautaires compétentes dans le coût
zover het niet om een bedrijfsinterne opleiding gaat, salarial et pour autant qu'il ne s'agisse pas d'une
wordt het bij paragraaf 3 bedoelde voorschot formation interne en entreprise, l'acompte visé au
aangevuld met een bijkomend bedrag dat §3 est complété par un montant complémentaire
overeenstemt met het verschil tussen de équivalent à la différence entre l'intervention des
tegemoetkoming van de gewestelijke overheden en autorités régionales et le montant de 15,00 €. Ce
het bedrag van € 15. Dit bijkomende bedrag wordt montant complémentaire est versé à l'entreprise
uitbetaald aan de onderneming bij de definitieve lors du décompte définitif qui intervient avant la fin
afrekening die plaatsvindt vóór het einde van het du trimestre qui suit la période visée à l'article 30,
kwartaal dat volgt op de periode bedoeld bij artikel §2.
30, tweede paragraaf.
```

### pc124-training-employment-cao-2021-12-16 p-336b8199708dbdc48349beef (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 5. Als dit sectorale stelsel van "terugbetaling- § 5. En l'absence de possibilité d'appliquer ce
indeplaatsstelling" niet kan worden toegepast, système sectoriel de "remboursement-
stuurt de werkgever zijn aanvraag tot terugbetaling subrogation", l'employeur adresse sa demande de
naar de bevoegde gewestelijke administratie. In dit remboursement à l'administration régionale
geval zal geen enkele tussenkomst ten laste van compétente. Dans cette situation, aucune
Constructiv vallen. intervention ne sera à charge de Constructiv.
```

### pc124-training-employment-cao-2021-12-16 p-dbc951de9dbd883139962086 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 4. Het uitvoerend bureau van het regionale § 4. Le bureau exécutif de la plateforme régionale
platform van Constructiv Building on People is de Constructiv Building on People, composé, de
paritair samengesteld uit vertegenwoordigers van manière paritaire, de représentants des
de patronale en syndicale organisaties van de organisations patronales et syndicales du secteur
bouwsector. Het spant zich over het algemeen in de la construction s'efforce de manière générale:
om: • de promouvoir la formation dans les métiers
• bouwopleidingen te bevorderen; de la construction;
• de beroepsoriëntatie van met name de .. de stimuler l'orientation professionnelle,
jongeren naar de bouwsector te stimuleren; notamment des jeunes, vers les emplois dans
.. de bijzonderheden van de plaatselijke le secteur de la construction;
arbeidsmarkt te analyseren en er de lessen uit ti d'analyser les particularités du marché local
te trekken voor de volbrenging van de du travail et d'en tirer les enseignements pour
algemene promotieactie. l'accomplissement de l'action générale de
promotion.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 26
Titel VI. Slotbepalingen Titre VI. Dispositions finales
```

### pc124-training-employment-cao-2021-12-16 p-24eb0f022bb574667f1d0703 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Artikel 75. Deze collectieve arbeidsovereenkomst Article 75. Cette convention collective de travail
wordt gesloten voor bepaalde duur. Deze est conclue pour une durée déterminée. Cette
collectieve arbeidsovereenkomst treedt in werking convention collective de travail entre en vigueur le
op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre
2022. 2022.
Ze behoudt echter haar uitwerking tijdens de Elle maintient toutefois ses effets pendant la durée
looptijd van de overeenkomsten die tijdens de in de validité des conventions conclues en application
lid 1 vastgestelde geldigheidsperiode werden des dispositions du Titre II et du Chapitre 5 du
gesloten overeenkomstig de bepalingen van titel II Titre III pendant la période de validité déterminée à
en van hoofdstuk 5 van titellil. l'alinéa 1er.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 27
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-d23c1f7b072a5a3b99b2cf34 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 30 januari 2023
Numac : 2022205126
2022205126
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eb3a2d1677a64b7bcf231253 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
7 OKTOBER 2022. - Koninklijk besluit waarbij algemeen verbindend worden verklaard : a) de collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels; b) de collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b44c42ae752b8896aed383dc (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Artikel 1. Algemeen verbindend worden verklaard :
a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels;
b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a17050e697340b125590ae0d (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 7 oktober 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage 1
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 16 december 2021
Organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)
TITEL I. - Algemene bepalingen
HOOFDSTUK I. - Toepassingsgebied, referenties en definities
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eac2f8ce51a973bfacd70aed (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en arbeidsters.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-c7754e5361b5532951a674f4 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 2. Een sectoraal stelsel van "terugbetalingindeplaatsstelling" wordt in werking gesteld in het kader van de toepassing van de bij § 1 bepaalde regelingen. Werkgevers die nog betalingen aan Constructiv verschuldigd zijn, met inbegrip van het stelsel van de getrouwheids- en weerverletzegels, worden uitgesloten uit de toepassing van deze sectorale regeling. Het in artikel 23 van de statuten van Constructiv bedoelde beheerscomité staat de betaling van de sectorale tussenkomst toe aan werkgevers die, nadat ze bedragen verschuldigd waren aan Constructiv, hun situatie geregulariseerd hebben.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-69f436bbe25aeecbf21c0c09 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 3. Als het aantal opleidingsuren gevolgd per werknemer en per jaar dat begint op 1 september en eindigt op 31 augustus van het volgende kalenderjaar de minimumduur bereikt van de opleidingen erkend in het kader van de regeling betaald educatief verlof georganiseerd door afdeling 6 van hoofdstuk 4 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, bestaat de sectorale tussenkomst uit een voorschot gelijk aan 25,00 EUR per effectief gevolgd opleidingsuur op voorwaarde dat de geldende reglementering volgens de vestigingseenheid waartoe de betrokken werknemers behoren, de onderneming toestaat om Constructiv aan te stellen om alle administratieve en financiële opvolging van haar dossier uit te voeren. In dit geval wordt een sectoraal stelsel van "terugbetaling-indeplaatsstelling" in werking gesteld, in het kader van de toepassing van de bij § 1 bepaalde regelingen. Dit voorschot kan worden aangevuld door de toekenning van een bijkomend bedrag waarvan de voorwaarden en het bedrag worden vastgesteld bij § 4.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-254316d5fdce564a1df26aae (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 4. Als de opleiding aanleiding geeft tot een tussenkomst van de bevoegde gewestelijke of gemeenschapsoverheden in de loonkosten en voor zover het niet om een bedrijfsinterne opleiding gaat, wordt het bij § 3 bedoelde voorschot aangevuld met een bijkomend bedrag dat overeenstemt met het verschil tussen de tegemoetkoming van de gewestelijke overheden en het bedrag van 15,00 EUR. Dit bijkomende bedrag wordt uitbetaald aan de onderneming bij de definitieve afrekening die plaatsvindt vóór het einde van het kwartaal dat volgt op de periode bedoeld bij artikel 30, § 2.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-278a7df193c0d6addcdf4006 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 7. Ongeacht de in het kader van § § 5 en 6 gemaakte keuze, kan de onderneming Constructiv opdracht geven om de volledige administratieve en financiële opvolging van haar dossier op zich te nemen.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eef5322448fea8fdd656ffb0 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Art. 32. § 1. Om in aanmerking te komen voor de sectorale steunmaatregelen waarin de artikelen 30 en 31 van deze overeenkomst voorzien, moet de beroepsopleiding worden georganiseerd door een opleidingscentrum dat over een structurele sectorale erkenning beschikt en dat onder het gezag van de volgende publieke en sectorale partners valt : VDAB, Forem, Bruxelles-Formation, Arbeitsamt, BRC Bouw, IFAPME, SYNTRA, EFPME, IAWM, Confederatie Bouw, Bouwunie en FEMA.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-7ee4a4f90e19b2c537df2bdf (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 2. Voor de opleidingsuren in de onderneming die in aanmerking kunnen komen voor een tussenkomst van de gewestelijke of gemeenschapsoverheden, is de sectorale regeling van "terugbetaling-indeplaatsstelling" bedoeld bij artikel 31, § 2 van deze overeenkomst ook van toepassing. Werkgevers die nog betalingen verschuldigd zijn aan Constructiv, met inbegrip van het stelsel van getrouwheids- en weerverletzegels, worden uitgesloten van de toepassing van deze sectorale regeling. Het in artikel 23 van de statuten van Constructiv bedoelde beheerscomité staat de betaling van de sectorale tussenkomst toe aan werkgevers die, nadat ze bedragen verschuldigd waren aan Constructiv, hun situatie geregulariseerd hebben.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a8fea41f2233beba1874d978 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 3. Bij opleidingen die verstrekt worden door andere opleidingscentra dan die welke in § 1 worden bedoeld, kent Constructiv de sectorale tussenkomst toe als het centrum beschikt over een erkenning verleend door Constructiv of een dergelijke erkenning heeft behaald.
HOOFDSTUK III. - De regeling van de winteropleidingen
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-65527ee480f5a3420b856fc3 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Art. 33. § 1. De werkgever die het initiatief neemt om een beroep te doen op de regeling van de winteropleidingen, waarvan de uitvoering wordt gecoördineerd door Constructiv, kan deze regeling toepassen zonder te moeten wachten tot de uitputting van het recht van de onderneming op de toepassing van de door hoofdstuk II van deze titel georganiseerde opleidingsregelingen.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b677c4ed960a3a0b4e91557e (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 5. Als dit sectorale stelsel van "terugbetaling-indeplaatsstelling" niet kan worden toegepast, stuurt de werkgever zijn aanvraag tot terugbetaling naar de bevoegde gewestelijke administratie. In dit geval zal geen enkele tussenkomst ten laste van Constructiv vallen.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-6b394aea195c429377933a3d (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 6. Onverminderd de bepalingen van § 3 heeft de werkgever de keuze om zijn aanvraag tot terugbetaling rechtstreeks naar de bevoegde gewestelijke administratie te sturen of een beroep te doen op het stelsel van "terugbetaling-indeplaatsstelling" zolang het sectorale stelsel van "terugbetaling-indeplaatsstelling" wordt toegestaan op grond van de reglementering die geldt in het gewest waar de vestigingseenheid van de onderneming is gevestigd.
```

### pc124-training-employment-cao-2021-12-16 p-ad1aa5a00544f4043f15c72d (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 2. Voor de opleidingsdagen die worden georgani- § 2. Pour les journées de formation organisées en
seerd bij toepassing van de bij hoofdstuk 2 van titel application des régimes de formation définis par Ie
III van deze overeenkomst bepaalde Chapitre 2 du Titre III de cette convention, les
,~, ~~.,~ , , .. ople.id.ingsrefleHnge.n
•.•hebbe.tl~de~arb.e.iders~.eelll~ ~ ~ ..~o.uvr.iers~n.'.otlt.."pas.dr.oi.Là~l:o.ctro..i~.es~pdme."",s
~~~
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 19
recht op de premies voorzien in de bij § 1 bedoelde déterminées par la convention collective de travail
collectieve arbeidsovereenkomst. visée au § 1er.
```

### pc124-training-employment-cao-2021-12-16 p-1545778ab61106865117c066 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 3. De bij artikels 30 en 31 van deze overeenkomst § 3. Les avantages visés aux articles 30 et 31 de
bedoelde voordelen mogen niet worden cette convention ne peuvent pas être cumulés
gecumuleerd met de premies die werden avec les primes déterminées par la convention
vastgesteld bij de bij § 1 bedoelde collectieve ar- collective de travail visée au § 1er.
beidsovereenkomst.
Hoofdstuk 2. De initiatieven ten voordele Chapitre 2. Les actions en faveur de
van de specifieke risicogroepen groupes à risques spécifiques
Afdeling 1. Voortzetting van de inspanningen Section 1. Poursuite des efforts
```

### pc124-training-employment-cao-2021-12-16 p-bf0463d41abfed834c083a36 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Artikel 56. De inspanningen ten voordele van de Article 56. Les efforts en faveur des "groupes à
"risicogroepen bouw" die worden geleverd in risques construction", entrepris en application des
toepassing van de opeenvolgende conventions successives relatives à l'insertion
overeenkomsten over de duurzame durable, la réinsertion et la formation
beroepsintegratie, herintegratie en opleiding van professionnelle des groupes à risques, seront
risicogroepen, worden voortgezet gedurende de poursuivis durant la période d'application de cette
toepassingsperiode van deze overeenkomst. convention.
De in lid 1 bedoelde inspanningen hebben hoofdza- Les efforts vises à l'alinéa 1er portent
kelijk betrekking op de inschakeling van onge- principalement sur l'insertion des jeunes peu ou
schoolde of laaggeschoolde jongeren, op de oplei- non qualifiés, sur la formation des travailleurs peu
ding van laaggeschoolde arbeiders en op de qualifiés et sur le développement d'actions de
ontwikkeling van gezamenlijke initiatieven met het partenariat avec les réseaux d'enseignement.
onderwijs.
Een collectieve arbeidsovereenkomst over de Une convention collective de travail relative à l'in-
integratie, herintegratie en opleiding van risico- sertion, la réinsertion et la formation profession-
groepen omschrijft nader de inhoud van de in de nelle des groupes à risques précise le contenu des
vorige leden bedoelde inspanningen. efforts, visés aux alinéas précédents.
```

