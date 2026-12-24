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
  "seconds": 14.3,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.2,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 }
]
```

## lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f

- inputSha256: `de33b724d7da9b5395833891cd0dc5f7d125ade2b32bccd99f3ddd77cca52f6f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c3f613257eaab63d48fce4fa (context), flemish-energy-decree-2009/p-7acb51fee039c93c0d61c2e7 (cited), flemish-energy-decree-2009/p-6252877070c7aa6127bc6086 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f","kind":"obligation","title":"Closed distribution network across site boundaries needs authorisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"De aanleg van een gesloten distributienet dat de grenzen van de eigen site overschrijdt, is toegestaan na een voorafgaande toelating, verleend door de Vlaamse Nutsregulator, die hiertoe het advies van de betrokken netbeheerder inwint."}],"actor":{"text":"Developer of a closed distribution network crossing the own-site boundary.","evidenceIds":["e1"]},"action":{"text":"Obtain prior authorisation from the Flemish Utilities Regulator, which seeks advice from the relevant network operator.","evidenceIds":["e1"]},"conditions":[{"text":"Closed distribution network crosses own-site boundaries.","evidenceIds":["e1"]}],"timing":[{"text":"Prior to construction.","evidenceIds":["e1"]}],"limitations":["Article 4.6.1 §2; verify closed network criteria, tacit authorisation provisions and public domain crossing procedures.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-9bb4c712-ddd2-48c6-a69d-636bd18a58e0

- inputSha256: `8b8e0e4d6ce8c546cac648e471af46b6842c73498cefe22af83104cd4abb478f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-12b52cf37a3dff0d80286659 (context), flemish-energy-decree-2009/p-198001c87f135bd004c5b58f (cited), flemish-energy-decree-2009/p-b21fe7f91539dd10aba46014 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9bb4c712-ddd2-48c6-a69d-636bd18a58e0","kind":"reference","title":"EPC database access for energy expert and building owner","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-198001c87f135bd004c5b58f","versionId":"1504701","versionStart":"2024-06-13","quote":"De energiedeskundige en de eigenaar van een gebouw waarvoor een energieprestatiecertificaat is opgesteld hebben alleen toegang tot de gegevens van hun eigen dossiers."}],"actor":{"text":"Energy expert and owner of building with an EPC","evidenceIds":["e1"]},"action":{"text":"Access only their own dossiers in the EPC database.","evidenceIds":["e1"]},"conditions":[{"text":"Energy performance certificate has been drawn up for the building.","evidenceIds":["e1"]}],"limitations":["Article 11.2.3 §3: not a general authorisation for Flie to access government data; verify lawful access channels and identity.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0

- inputSha256: `32b95cbf456ec54a9555cb81128459b492e4d8d865ee051f675b1990f6eecc2d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-f19bbe04f3a608980dd66e0b (context), flemish-energy-decree-2009/p-087d19dd62d67cb0224086aa (cited), flemish-energy-decree-2009/p-1dd889999a5643fed6bf7dd0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0","kind":"deadline","title":"Combined electricity or gas domain and planning permit procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"§ 2. In afwijking van de procedure, vermeld in paragraaf 1, wordt, als voor de geplande werkzaamheden, vermeld in paragraaf 1, zowel een domeintoelating als een omgevingsvergunning voor stedenbouwkundige handelingen nodig is, de aanvraag tot het verkrijgen van een domeintoelating samengevoegd met de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen. Beide aanvragen worden samen ingediend bij het vergunningverlenende bestuursorgaan."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"Het vergunningverlenende bestuursorgaan verzoekt binnen tien dagen na de ontvangst van de aanvraag elke domeinbeheerder van de gemeentewegen of elke domeinbeheerder op het openbaar domein van wie het geplande traject loopt of de werkzaamheden gepland zijn om een domeintoelating, als vermeld in paragraaf 1, te verlenen of af te wijzen. De door het verzoek gevatte domeinbeheerders brengen hun beslissing ter kennis van het vergunningverlenende bestuursorgaan, rekening houdend met volgende regelingen :"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"1° indien de vergunningsaanvraag onderworpen is aan een openbaar onderzoek, voorzien in het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt de beslissing ter kennis gebracht aan het vergunningverlenende bestuursorgaan binnen een termijn van dertig dagen, die ingaat de dag na deze waarop het openbaar onderzoek werd afgesloten;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"2° in alle andere gevallen, wordt de beslissing ter kennis gebracht binnen een termijn van dertig dagen, ingaand de dag na deze van de ontvangst van het verzoek. Deze termijn kan door de domeinbeheerder eenmalig gemotiveerd worden verlengd met vijftien dagen."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"Als de domeinbeheerder binnen de termijn, vermeld in het tweede lid, geen beslissing neemt, wordt de aanvraag tot het verkrijgen van de domeintoelating geacht te zijn toegestaan."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"De beslissingen over het al dan niet verlenen van de domeintoelatingen en de omgevingsvergunning worden door het vergunningverlenende bestuursorgaan ter kennis gebracht van de aanvrager met een aangetekende brief of enige andere vorm van beveiligde zending, vermeld in artikel 2, 2°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning."}],"actor":{"text":"Applicant, permit-granting authority and affected domain managers","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Submit both applications together when both permits are needed; authority requests domain decisions and communicates decisions by registered or otherwise secure delivery.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Planned works under article 4.1.27 §1 require both domain authorisation and environmental permit for urban planning acts.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"exceptions":[{"text":"If domain manager does not decide within the applicable period, domain authorisation is deemed granted; this does not establish grant of the environmental permit.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"timing":[{"text":"Authority requests decisions within 10 days of receipt; decision notification within 30 days from day after public inquiry ends, or otherwise day after request received; latter period may be extended once by reasoned 15 days.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 4.1.27 §2. Verify valid application, procedural triggers, implementing rules and exact counting; do not infer permission to begin works.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-abf94503-3706-4b35-b654-630332e91879

- inputSha256: `83f4a78bc941adce3b41ce2c7b35383ea0a5d73b5b8277e33a3031ab38144bbf`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-bbcce2fe3da826a901feb9bd (context), flemish-energy-decree-2009/p-3e8e8046cf6395509a3f2bf7 (cited), flemish-energy-decree-2009/p-61087a4225f67341177b8384 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-abf94503-3706-4b35-b654-630332e91879","kind":"financial","title":"Energy-efficiency support for natural persons outside enterprise support","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3e8e8046cf6395509a3f2bf7","versionId":"1135934","versionStart":"2011-01-01","quote":"De Vlaamse Regering kan een steunprogramma opstellen met tegemoetkomingen ten voordele van natuurlijke personen die niet in aanmerking komen voor een tegemoetkoming als onderneming voor :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3e8e8046cf6395509a3f2bf7","versionId":"1135934","versionStart":"2011-01-01","quote":"1° de toepassing van energiezuinige producten, technieken en systemen;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-3e8e8046cf6395509a3f2bf7","versionId":"1135934","versionStart":"2011-01-01","quote":"2° een rationeel energiebeheer;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-3e8e8046cf6395509a3f2bf7","versionId":"1135934","versionStart":"2011-01-01","quote":"3° de toepassing van hernieuwbare energietechnologieën."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May establish financial support for energy-efficient products, techniques and systems, rational energy management and renewable-energy technologies.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Natural persons not eligible for support as an enterprise.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 8.2.1: enabling power, not an individual entitlement or an active subsidy offer.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-ac85b269-8095-40f4-909a-5b347702a908

- inputSha256: `aaa349e64f3f8c0632228d603ece6a6684c6bdfa8741ef2d316fe7734e84f514`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-0900f4302bf6ea1e65c7f08c (context), flemish-energy-decree-2009/p-1825548ec8a57f7d57daf304 (cited), flemish-energy-decree-2009/p-d902a2464f154da476cdd9c0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ac85b269-8095-40f4-909a-5b347702a908","kind":"reference","title":"EPC ownership-document access and identification retention for VEKA","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1825548ec8a57f7d57daf304","versionId":"1443493","versionStart":"2022-03-21","quote":"§ 2. Op eenvoudig verzoek krijgen de personeelsleden, vermeld in paragraaf 1, van de gemeente, het kadaster en de bewaarder der hypotheken, elk voor hun ambtsgebied, kosteloos toegang tot of een kopie van al de documenten betreffende de eigendom en het gebruik van gebouwen, die krachtens artikel 11.2.1, § 1, over een energieprestatiecertificaat dienen te beschikken."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1825548ec8a57f7d57daf304","versionId":"1443493","versionStart":"2022-03-21","quote":"De personeelsleden, vermeld in paragraaf 1, kunnen voor de unieke identificatie van de eigenaar van een gebouw, die krachtens artikel 11.2.1, § 1, over een energieprestatiecertificaat dient te beschikken, aan de gemeente of het kadaster het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opvragen en gebruiken."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-1825548ec8a57f7d57daf304","versionId":"1443493","versionStart":"2022-03-21","quote":"Voor de verwerking van deze persoonsgegevens geldt een bewaartermijn die duurt tot vijf jaar na de dag waarop het dossier is afgesloten, en in elk geval een bewaartermijn van maximaal tien jaar. Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."}],"actor":{"text":"VEKA inspection staff, municipality, cadastre and mortgage registrar","evidenceIds":["e1","e2","e3"]},"action":{"text":"On request provide free access or copies of ownership and use documents for buildings required to have EPC; VEKA staff may request and use specified identifiers from municipality or cadastre.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Inspection under article 13.1.5 §1; building subject to article 11.2.1 §1 EPC requirement.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Personal data kept until five years after file closure, maximum ten years.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 13.1.5 §2. VEKA is controller; does not authorise a private application to access registry identifiers.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b665b45a-a5e1-4db4-b725-83cc051b99d1

- inputSha256: `db2862f72b83251de594c90b259708a58f9b4f9a310efabc901b30ba5a59bea0`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-7d14118ddba6c764bb3b670c (context), flemish-energy-decree-2009/p-91cbd65472e6cb22cbe7bbc8 (cited), flemish-energy-decree-2009/p-c2539e5a19a4f300d06a0927 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b665b45a-a5e1-4db4-b725-83cc051b99d1","kind":"reference","title":"Delegated qualifications and independence of energy experts","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-91cbd65472e6cb22cbe7bbc8","versionId":"1239472","versionStart":"2014-05-06","quote":"In het kader van beleidsmaatregelen voor rationeel energiebeheer, rationeel energiegebruik, hernieuwbare energiebronnen, energieprestaties van gebouwen kan de Vlaamse Regering voorwaarden vastleggen waaraan kandidaat-energiedeskundigen moeten voldoen. Die voorwaarden hebben in ieder geval betrekking op :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-91cbd65472e6cb22cbe7bbc8","versionId":"1239472","versionStart":"2014-05-06","quote":"1° diploma's en opleiding;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-91cbd65472e6cb22cbe7bbc8","versionId":"1239472","versionStart":"2014-05-06","quote":"2° beroepskennis en -ervaring;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-91cbd65472e6cb22cbe7bbc8","versionId":"1239472","versionStart":"2014-05-06","quote":"3° de onafhankelijke wijze van handelen van de energiedeskundige ten aanzien van opdrachtgevers en commerciële belangen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May set candidate energy-expert conditions covering diplomas, training, professional knowledge and experience, and independence from clients and commercial interests.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Article 10.1.1. Verify actual recognition and independence requirements in implementing measures.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-c68de29f-98bd-4686-bf5a-64088950aba2

- inputSha256: `bf4a4935b49ddcc54e1eaaa17b76d4656f269a7a3768eaa81bc0c19b508a2370`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-35218e4af3ce3dedd082daad (context), flemish-energy-decree-2009/p-0bdfd8764df95ba7b277d968 (cited), flemish-energy-decree-2009/p-72ebf91a9bee1c6684437964 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c68de29f-98bd-4686-bf5a-64088950aba2","kind":"obligation","title":"Grant portal data retention","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0bdfd8764df95ba7b277d968","versionId":"1504095","versionStart":"2024-05-27","quote":"§ 4. De verwerkte gegevens over de premieaanvragen worden bij het unieke loket tot vijftien jaar na de beslissing tot weigering of tot uitbetaling van de premie bewaard."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-0bdfd8764df95ba7b277d968","versionId":"1504095","versionStart":"2024-05-27","quote":"In afwijking van het eerste lid worden de gegevens bij de premies die maar één keer kunnen worden verkregen, of waarbij er meer dan vijftien jaar moet zijn verstreken tussen verschillende premieaanvragen, bewaard voor de tijd die noodzakelijk is om die subsidieregels te kunnen handhaven of toepassen."}],"actor":{"text":"Single grant portal controller","evidenceIds":["e1","e2"]},"action":{"text":"Retain processed grant application data for stated period after refusal or payment decision.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"For once-only grants or grants requiring more than 15 years between applications, keep data for time necessary to enforce or apply subsidy rules.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Up to 15 years after refusal or payment decision, subject to exception.","evidenceIds":["e1","e2"]}],"limitations":["Article 12.6.1 §4. Applies to statutory portal, not automatically to contractor-held documents.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-c3f613257eaab63d48fce4fa (context by lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f)

```text
§1. De aanleg en het beheer van een gesloten distributienet op eigen site is toegelaten na voorafgaande melding aan de Vlaamse Nutsregulator.
```

### flemish-energy-decree-2009 p-7acb51fee039c93c0d61c2e7 (cited by lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f)

```text
§2. De aanleg van een gesloten distributienet dat de grenzen van de eigen site overschrijdt, is toegestaan na een voorafgaande toelating, verleend door de Vlaamse Nutsregulator, die hiertoe het advies van de betrokken netbeheerder inwint. De adviestermijn voor de betrokken netbeheerder bedraagt vijftien dagen. De Vlaamse Nutsregulator beslist over de toelating binnen een termijn van zestig dagen na ontvangst van de aanvraag. Als de Vlaamse Nutsregulator oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de Vlaamse Nutsregulator aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel. Bij gebrek aan beslissing binnen de voormelde termijn, wordt de toelating geacht stilzwijgend te zijn verleend.
De Vlaamse Nutsregulator hanteert hierbij de criteria zoals vermeld in artikel 1.1.3, 56°/2, en houdt ook rekening met de risico's inzake inefficiëntie, de risico's inzake veiligheid, de impact op de nettarieven, de waarborg van de rechten van afnemers, de eventuele weigering van aansluiting op het net door de betrokken netbeheerder of een gebrek aan aanbod tot aansluiting of toegang op het net tegen redelijke economische of technische voorwaarden.
De Vlaamse Nutsregulator kan de toelating opheffen zodra wordt vastgesteld dat niet meer aan de criteria van artikel 1.1.3, 56°/2, is voldaan.
Als door de aanleg van een gesloten distributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het gesloten distributienet pas worden aangevat als de toelating van de Vlaamse Nutsregulator, vermeld in het eerste lid, verworven is.
```

### flemish-energy-decree-2009 p-6252877070c7aa6127bc6086 (context by lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f)

```text
§3. De Vlaamse Nutsregulator kan de nadere modaliteiten vastleggen voor de melding, de toekenning en de opheffing van de toelating, onverminderd wat bepaald is in paragraaf 2, eerste lid.
```

### flemish-energy-decree-2009 p-12b52cf37a3dff0d80286659 (context by lk-9bb4c712-ddd2-48c6-a69d-636bd18a58e0)

```text
§ 2. De personen die een energieprestatiecertificaat uitreiken, sturen de in § 1 vermelde gegevens elektronisch door naar de energieprestatiecertificatendatabank. Deze personen worden in deze databank uniek geïdentificeerd. De Vlaamse Regering bepaalt de voorwaarden voor het elektronisch indienen van die gegevens en kan nadere regels vastleggen met betrekking tot de unieke identificatie.
```

### flemish-energy-decree-2009 p-198001c87f135bd004c5b58f (cited by lk-9bb4c712-ddd2-48c6-a69d-636bd18a58e0)

```text
§ 3. De gegevens in de energieprestatiecertificatendatabank zijn enkel toegankelijk voor de diensten van de Vlaamse overheid, het betrokken energiehuis, de betrokken gemeente en de instrumenterende ambtenaar. De energiedeskundige en de eigenaar van een gebouw waarvoor een energieprestatiecertificaat is opgesteld hebben alleen toegang tot de gegevens van hun eigen dossiers. De netbeheerder of zijn werkmaatschappij heeft in het kader van de uitvoering van de hun door of krachtens dit decreet opgelegde openbaredienstverplichtingen toegang tot de energieprestatiecertificatendatabank. Teneinde hun informerende rol ten volle te kunnen spelen om bij te dragen aan de verbetering van de energiezuinigheid van de woningen hebben kredietgevers in het kader van een kredietaanvraag met onroerende bestemming of voor energiebesparende renovaties, toegang tot de gegevens uit de energieprestatiecertificatendatabank van het gebouw waarop de kredietaanvraag slaat. De Vlaamse Regering bepaalt nadere voorwaarden betreffende welke gegevens worden vrijgegeven en de wijze waarop deze worden vrijgegeven.
In afwijking van het eerste lid kan het VEKA in het kader van statistische en wetenschappelijke onderzoeksdoeleinden geanonimiseerde gegevens uit de energieprestatiecertificatendatabank, al dan niet gekoppeld aan de geanonimiseerde gegevens van andere databanken van de Vlaamse of federale overheid, de netbeheerder of zijn werkmaatschappij, ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt onder welke voorwaarden die gegevens mogen worden gebruikt.
In het kader van monitoring van de energieprestaties van gebouwen kan het VEKA de gegevens uit de energieprestatiecertificatendatabank koppelen aan de beschikbare gegevens bij andere databanken van de Vlaamse of federale overheid, bij de netbeheerder of zijn werkmaatschappij. Nadat die gegevens gekoppeld zijn worden die gegevens geanonimiseerd. Ze zijn dan in geen geval herleidbaar tot een identificeerbare natuurlijke persoon.
In afwijking van het eerste lid kan het VEKA in het kader van wetenschappelijk onderzoek geanonimiseerde gegevens uit de energieprestatiecertificatendatabank ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt onder welke voorwaarden deze gegevens mogen worden gebruikt.
Het VEKA kan, onder de voorwaarden bepaald door de Vlaamse Regering, een opgemaakt energieprestatiecertificaat aanpassen of wijzigen.
```

### flemish-energy-decree-2009 p-b21fe7f91539dd10aba46014 (context by lk-9bb4c712-ddd2-48c6-a69d-636bd18a58e0)

```text
...
```

### flemish-energy-decree-2009 p-f19bbe04f3a608980dd66e0b (context by lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0)

```text
§ 1. De netbeheerder heeft het recht het openbaar domein en de gemeentewegen te gebruiken voor de aanleg en het onderhoud van aardgasleidingen en elektrische lijnen boven of onder het openbaar domein, de gemeentewegen, en de bijbehorende uitrustingen, als hij over een voorafgaandelijke domeintoelating van de domeinbeheerder beschikt. Daarbij gelden de voorwaarden die de domeinbeheerder nuttig acht bij de verlening van de domeintoelating.
In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten.
```

### flemish-energy-decree-2009 p-087d19dd62d67cb0224086aa (cited by lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0)

```text
§ 2. In afwijking van de procedure, vermeld in paragraaf 1, wordt, als voor de geplande werkzaamheden, vermeld in paragraaf 1, zowel een domeintoelating als een omgevingsvergunning voor stedenbouwkundige handelingen nodig is, de aanvraag tot het verkrijgen van een domeintoelating samengevoegd met de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen. Beide aanvragen worden samen ingediend bij het vergunningverlenende bestuursorgaan.
Het vergunningverlenende bestuursorgaan verzoekt binnen tien dagen na de ontvangst van de aanvraag elke domeinbeheerder van de gemeentewegen of elke domeinbeheerder op het openbaar domein van wie het geplande traject loopt of de werkzaamheden gepland zijn om een domeintoelating, als vermeld in paragraaf 1, te verlenen of af te wijzen. De door het verzoek gevatte domeinbeheerders brengen hun beslissing ter kennis van het vergunningverlenende bestuursorgaan, rekening houdend met volgende regelingen :
1° indien de vergunningsaanvraag onderworpen is aan een openbaar onderzoek, voorzien in het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt de beslissing ter kennis gebracht aan het vergunningverlenende bestuursorgaan binnen een termijn van dertig dagen, die ingaat de dag na deze waarop het openbaar onderzoek werd afgesloten;
2° in alle andere gevallen, wordt de beslissing ter kennis gebracht binnen een termijn van dertig dagen, ingaand de dag na deze van de ontvangst van het verzoek. Deze termijn kan door de domeinbeheerder eenmalig gemotiveerd worden verlengd met vijftien dagen.
Als de domeinbeheerder binnen de termijn, vermeld in het tweede lid, geen beslissing neemt, wordt de aanvraag tot het verkrijgen van de domeintoelating geacht te zijn toegestaan.
De beslissingen over het al dan niet verlenen van de domeintoelatingen en de omgevingsvergunning worden door het vergunningverlenende bestuursorgaan ter kennis gebracht van de aanvrager met een aangetekende brief of enige andere vorm van beveiligde zending, vermeld in artikel 2, 2°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-energy-decree-2009 p-1dd889999a5643fed6bf7dd0 (context by lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0)

```text
§ 3. De Vlaamse Regering kan nadere regels bepalen voor de na te leven voorwaarden, de dossiersamenstelling en de te volgen procedure.
```

### flemish-energy-decree-2009 p-bbcce2fe3da826a901feb9bd (context by lk-abf94503-3706-4b35-b654-630332e91879)

```text
§ 3. Jaarlijks rapporteert de Vlaamse Regering aan het Vlaams Parlement over de gesloten energiebeleidsovereenkomsten.
```

### flemish-energy-decree-2009 p-3e8e8046cf6395509a3f2bf7 (cited by lk-abf94503-3706-4b35-b654-630332e91879)

```text
De Vlaamse Regering kan een steunprogramma opstellen met tegemoetkomingen ten voordele van natuurlijke personen die niet in aanmerking komen voor een tegemoetkoming als onderneming voor :
1° de toepassing van energiezuinige producten, technieken en systemen;
2° een rationeel energiebeheer;
3° de toepassing van hernieuwbare energietechnologieën.
```

### flemish-energy-decree-2009 p-61087a4225f67341177b8384 (context by lk-abf94503-3706-4b35-b654-630332e91879)

```text
De Vlaamse Regering kan een steunprogramma opstellen met tegemoetkomingen ten voordele van ondernemingen voor :
1° de toepassing van energiezuinige producten, technieken en systemen;
2° een rationeel energiebeheer;
3° de toepassing van hernieuwbare energietechnologieën;
4° het ondernemen van haalbaarheidsstudies voor de toepassing van energiezuinige producten, technieken en systemen of voor de toepassing van hernieuwbare energietechnologieën.
```

### flemish-energy-decree-2009 p-0900f4302bf6ea1e65c7f08c (context by lk-ac85b269-8095-40f4-909a-5b347702a908)

```text
§1. De personeelsleden van het VEKA zijn bevoegd om de nodige controles met betrekking tot het energieprestatiecertificaat uit te voeren en om overtredingen van de bepalingen van hoofdstuk II van titel XI en de uitvoeringsbesluiten ervan op te sporen en vast te stellen door een verslag van vaststelling.
Om alle nodige opsporingen en vaststellingen te verrichten, hebben de vermelde personeelsleden toegang tot de bouwplaats en de gebouwen. Tot de bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen:
1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner of een daartoe gemachtigd persoon gekregen;
2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter. In dat geval hebben de genoemde personeelsleden alleen toegang tussen vijf uur 's morgens en eenentwintig uur 's avonds.
```

### flemish-energy-decree-2009 p-1825548ec8a57f7d57daf304 (cited by lk-ac85b269-8095-40f4-909a-5b347702a908)

```text
§ 2. Op eenvoudig verzoek krijgen de personeelsleden, vermeld in paragraaf 1, van de gemeente, het kadaster en de bewaarder der hypotheken, elk voor hun ambtsgebied, kosteloos toegang tot of een kopie van al de documenten betreffende de eigendom en het gebruik van gebouwen, die krachtens artikel 11.2.1, § 1, over een energieprestatiecertificaat dienen te beschikken.
De personeelsleden, vermeld in paragraaf 1, kunnen voor de unieke identificatie van de eigenaar van een gebouw, die krachtens artikel 11.2.1, § 1, over een energieprestatiecertificaat dient te beschikken, aan de gemeente of het kadaster het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opvragen en gebruiken.
Voor de verwerking van deze persoonsgegevens geldt een bewaartermijn die duurt tot vijf jaar na de dag waarop het dossier is afgesloten, en in elk geval een bewaartermijn van maximaal tien jaar. Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2009 p-d902a2464f154da476cdd9c0 (context by lk-ac85b269-8095-40f4-909a-5b347702a908)

```text
3. Afrondingsregels bij het bepalen van de administratieve geldboete
Bij het berekenen van de afwijkingen worden volgende afrondingen toegepast:
- De oppervlakte A (m2) wordt afgerond tot op twee cijfers na de komma;
- Het volume V (m3) wordt afgerond tot op drie cijfers na de komma;
- De warmtedoorgangscoëfficiënt U (W/m2.K) wordt afgerond tot op twee cijfers na de komma;
- De warmteweerstand R (m2.K/W) wordt afgerond tot op twee cijfers na de komma;
- Het K-peil (-) is een geheel getal;
- Het karakteristiek jaarlijks primair energieverbruik Ekarakteristiek jaarlijks primair energieverbruik (MJ) wordt afgerond tot een geheel getal;
- De indicator voor oververhitting I (Kh) wordt afgerond tot een natuurlijk getal;
- Het ventilatiedebiet V (m3/h) is een geheel getal;
- De jaarlijkse netto-energiebehoefte voor verwarming Q (kWh/m².jaar) wordt afgerond tot op twee cijfers na de komma.
- Het S-peil (kWh/m²) is een geheel getal.
```

### flemish-energy-decree-2009 p-7d14118ddba6c764bb3b670c (context by lk-b665b45a-a5e1-4db4-b725-83cc051b99d1)

```text
De tegemoetkomingen die op basis van de steunprogramma's in deze titel kunnen worden toegekend ter bevordering van het rationeel energiegebruik, het rationeel energiebeheer, het gebruik van hernieuwbare energiebronnen, worden toegekend binnen de perken van de beschikbare kredieten van het Energiefonds of de algemene uitgavenbegroting.
```

### flemish-energy-decree-2009 p-91cbd65472e6cb22cbe7bbc8 (cited by lk-b665b45a-a5e1-4db4-b725-83cc051b99d1)

```text
In het kader van beleidsmaatregelen voor rationeel energiebeheer, rationeel energiegebruik, hernieuwbare energiebronnen, energieprestaties van gebouwen kan de Vlaamse Regering voorwaarden vastleggen waaraan kandidaat-energiedeskundigen moeten voldoen. Die voorwaarden hebben in ieder geval betrekking op :
1° diploma's en opleiding;
2° beroepskennis en -ervaring;
3° de onafhankelijke wijze van handelen van de energiedeskundige ten aanzien van opdrachtgevers en commerciële belangen.
```

### flemish-energy-decree-2009 p-c2539e5a19a4f300d06a0927 (context by lk-b665b45a-a5e1-4db4-b725-83cc051b99d1)

```text
...
```

### flemish-energy-decree-2009 p-35218e4af3ce3dedd082daad (context by lk-c68de29f-98bd-4686-bf5a-64088950aba2)

```text
5° de gegevens over de uitgevoerde werken waarvoor een premie wordt aangevraagd, met inbegrip van facturen;
6° alle andere gegevens dan de gegevens, vermeld in punt 1° tot en met 5°, die verband houden met de premievoorwaarden die de Vlaamse Regering krachtens dit decreet of krachtens de Vlaamse Codex Wonen van 2021 vaststelt en die noodzakelijk zijn om de premie toe te kennen.
Om na te gaan of de persoon namens wie de premie wordt aangevraagd, recht heeft op de premie, doet de dienst die de Vlaamse Regering conform paragraaf 2, eerste lid, aanwijst, de distributienetbeheerder of de werkmaatschappij conform artikel 6, lid 1, c), en artikel 9, lid 2, g), van de algemene verordening gegevensbescherming, een beroep op de bevoegde diensten van de Federale Overheidsdienst Financiën, op het Rijksregister, op de Kruispuntbank van de Sociale Zekerheid, op de lokale besturen en op het toegangsregister om digitaal toegang te krijgen tot de noodzakelijke gegevens conform de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens die van toepassing is bij de mededeling van persoonsgegevens, zoals ze, in voorkomend geval, op federaal of Vlaams niveau verder is of wordt gespecificeerd.
De vastgestelde handicap van de persoon namens wie de premie wordt aangevraagd, of zijn inwonende gezinsleden wordt opgevraagd en verwerkt conform artikel 9, lid 2, g), van de algemene verordening gegevensbescherming. De gegevens met betrekking tot een handicap worden opgevraagd en verwerkt om te bepalen of de aanvrager of de persoon namens wie de premie wordt aangevraagd in aanmerking komt voor een specifieke premieverhoging. Enkel het statuut van de persoon kan worden opgevraagd en verwerkt.
Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opgevraagd en verwerkt worden in het kader van de automatische verwerking van de gegevens, vermeld in het eerste lid.
De Vlaamse Dienstenintegrator en de Kruispuntbank van de Sociale Zekerheid staan mee in voor de organisatie en coördinatie van de gegevensstromen. Alleen de personeelsleden van de dienst die de Vlaamse Regering conform paragraaf 2, eerste lid, aanwijst, van de distributienetbeheerder of van de werkmaatschappij die belast zijn met de beoordeling van de aanvragen van een tegemoetkoming, kunnen de gegevens, vermeld in het eerste lid, opvragen en verwerken. De dienst die de Vlaamse Regering conform paragraaf 2 aanwijst, de distributienetbeheerder of de werkmaatschappij houdt een lijst van die personeelsleden ter beschikking en zorgt ervoor dat de aangewezen personen door een wettelijke of statutaire verplichting, of door een evenwaardige contractuele bepaling ertoe gehouden zijn het vertrouwelijke karakter van de betrokken gegevens in acht te nemen.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket is de dienst die de Vlaamse Regering, conform paragraaf 2, eerste lid, aanwijst, de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de taken die conform paragraaf 2, eerste lid, aan die dienst worden toegekend.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket is de distributienetbeheerder of zijn werkmaatschappij de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de taken die aan de distributienetbeheerder of zijn werkmaatschappij conform paragraaf 2, tweede lid, worden toegekend.
```

### flemish-energy-decree-2009 p-0bdfd8764df95ba7b277d968 (cited by lk-c68de29f-98bd-4686-bf5a-64088950aba2)

```text
§ 4. De verwerkte gegevens over de premieaanvragen worden bij het unieke loket tot vijftien jaar na de beslissing tot weigering of tot uitbetaling van de premie bewaard.
In afwijking van het eerste lid worden de gegevens bij de premies die maar één keer kunnen worden verkregen, of waarbij er meer dan vijftien jaar moet zijn verstreken tussen verschillende premieaanvragen, bewaard voor de tijd die noodzakelijk is om die subsidieregels te kunnen handhaven of toepassen.
```

### flemish-energy-decree-2009 p-72ebf91a9bee1c6684437964 (context by lk-c68de29f-98bd-4686-bf5a-64088950aba2)

```text
§ 5. De Vlaamse Regering stelt de werkwijze vast die de diensten van de Vlaamse overheid die de Vlaamse Regering aanwijst, vermeld in paragraaf 2, eerste lid, of de distributienetbeheerder of zijn werkmaatschappij, vermeld in paragraaf 2, tweede lid, dient toe te passen om erop toe te zien dat de opgevraagde en verwerkte persoonsgegevens juist zijn en geactualiseerd worden.
```

