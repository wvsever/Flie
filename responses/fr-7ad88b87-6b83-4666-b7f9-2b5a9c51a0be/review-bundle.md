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
  "seconds": 13.9,
  "detail": "run by the remote factory executor at e035a736678c5d84c8fbc3e84b31fbf2b566c59e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.9,
  "detail": "run by the remote factory executor at e035a736678c5d84c8fbc3e84b31fbf2b566c59e"
 }
]
```

## lk-c4884cdb-4c93-4a83-9165-2bcf92755208

- inputSha256: `09640b68a0a0c5bafbe637f31192d07d9c412f4d63bf1344effdc29aa140e321`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-3697a1e0154b824ae878e05b (context), flemish-energy-decree-2009/p-9a082e4e22c8a6cf80bc3cc0 (cited), flemish-energy-decree-2009/p-6fc34a970760033eaa13d604 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4884cdb-4c93-4a83-9165-2bcf92755208","kind":"financial","title":"Enterprise rational energy use and renewable technology enforcement","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9a082e4e22c8a6cf80bc3cc0","versionId":"1540884","versionStart":"2026-03-21","quote":"§ 1. Als het VEKA vaststelt dat, in strijd met artikel 7.7.2, de door de Vlaamse Regering vastgestelde verplichtingen voor ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen inzake het rationaliseren van hun energiegebruik en het gebruikmaken van hernieuwbare energietechnologieën niet werden gerespecteerd, dan kan het VEKA aan de onderneming, niet-commerciële instelling en publiekrechtelijke rechtspersoon op wie de verplichting rust een administratieve geldboete opleggen van 1000 euro tot en met 500.000 euro."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-9a082e4e22c8a6cf80bc3cc0","versionId":"1540884","versionStart":"2026-03-21","quote":"Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-9a082e4e22c8a6cf80bc3cc0","versionId":"1540884","versionStart":"2026-03-21","quote":"Als die onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 7.7.2 vastgestelde verplichting is voldaan."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-9a082e4e22c8a6cf80bc3cc0","versionId":"1540884","versionStart":"2026-03-21","quote":"§1/1. Als het VEKA vaststelt dat de meldingen, vermeld in artikel 7.7.2, §10, niet zijn uitgevoerd, maant het VEKA de rechtspersoon die die meldingsplicht heeft, aan om binnen een vastgestelde termijn de meldingsplicht na te leven."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-9a082e4e22c8a6cf80bc3cc0","versionId":"1540884","versionStart":"2026-03-21","quote":"Als de rechtspersoon die die meldingsplicht heeft, in gebreke blijft en de termijn die het VEKA heeft vastgesteld, vermeld in het eerste lid, verstreken is, legt het VEKA, in afwijking van artikel 13.4.11, §1, 3°, de rechtspersoon die die meldingsplicht heeft, een administratieve geldboete op in de vorm van een dwangsom. Die dwangsom bedraagt 100 euro per dag dat de vastgestelde termijn, vermeld in het eerste lid, wordt overschreden."}],"actor":{"text":"Enterprise, non-commercial institution or public-law entity subject to article 7.7.2 obligations.","evidenceIds":["e1"]},"action":{"text":"Article 13.4.14(1) permits EUR 1,000–500,000 fines for breach of government-set energy rationalisation or renewable technology obligations, with new deadlines and possible repeated fines until compliance. Paragraph 1/1 imposes EUR 100/day for continued default after notice on the specified paragraph 10 reporting duty.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","Verify implementing duties and liable actor. The reporting coercive payment and substantive fine are different pathways.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-c5af2f61-6be1-4376-878e-21772141d5a0

- inputSha256: `3dc72c7352964a59c11153ae5bf4a8d286efa8ee0bc6dbfd3d8c0381e42949b4`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b21fe7f91539dd10aba46014 (context), flemish-energy-decree-2009/p-ff5763e6b81d210559a1a562 (cited), flemish-energy-decree-2009/p-6aa9115e9b0b8acc9f73d64f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c5af2f61-6be1-4376-878e-21772141d5a0","kind":"obligation","title":"Renovation noncompliance enforcement and new deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ff5763e6b81d210559a1a562","versionId":"1504705","versionStart":"2024-06-13","quote":"Als het VEKA vaststelt dat in strijd met artikel 11.2/2.1 de door de Vlaamse Regering vastgestelde minimale eisen voor een renovatie of het minimale energieprestatielabel bij residentiële gebouwen of niet-residentiële gebouwen niet werden gerespecteerd, dan kan het VEKA aan de natuurlijke persoon of de rechtspersoon op wie de verplichting rust per gebouweenheid die niet voldoet een administratieve geldboete opleggen:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ff5763e6b81d210559a1a562","versionId":"1504705","versionStart":"2024-06-13","quote":"Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd."}],"actor":{"text":"VEKA.","evidenceIds":["e1","e2"]},"action":{"text":"May impose an administrative fine per noncompliant building unit and sets a new compliance deadline.","evidenceIds":["e1","e2"]},"conditions":[{"text":"VEKA finds a breach of minimum renovation requirements or minimum energy performance label under article 11.2/2.1.","evidenceIds":["e1","e2"]}],"limitations":["Article 13.4.9/1 §1; distinguish discretion to fine from the new deadline; do not compute fines or infer renovation eligibility.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a

- inputSha256: `2bc2ad3d1a5eb738cfdfd34200868a9936568451a8ae2c1096a603b75b384649`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ff0f15a36ec0b5a096c3dfcb (context), flemish-energy-decree-2009/p-151e38afd70b887a2ec0ad18 (cited), flemish-energy-decree-2009/p-25ab17a2d359ba8d5e4db6b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a","kind":"financial","title":"Flemish general energy regulatory fine and coercive payment bounds","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-151e38afd70b887a2ec0ad18","versionId":"1540868","versionStart":"2026-03-21","quote":"Tenzij dit decreet in een specifieke administratieve sanctie voorziet, kan de Vlaamse Nutsregulator een administratieve geldboete opleggen, al dan niet per dag. De administratieve geldboete per dag mag niet minder dan 250 euro per dag bedragen, noch meer dan 250.000 euro per dag, noch mag de administratieve geldboete in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-151e38afd70b887a2ec0ad18","versionId":"1540868","versionStart":"2026-03-21","quote":"Met behoud van de toepassing van het eerste lid kan de Vlaamse Nutsregulator, tenzij dit decreet in een specifieke administratieve sanctie voorziet, een dwangsom opleggen, als de betrokken overtreder bij het verstrijken van de termijn die de Vlaamse Nutsregulator bepaalt, in gebreke blijft. De dwangsom mag niet minder dan 250 euro per dag"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-151e38afd70b887a2ec0ad18","versionId":"1540868","versionStart":"2026-03-21","quote":"bedragen, noch meer dan 250.000 euro per dag, noch mag de dwangsom in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is."}],"actor":{"text":"Flemish Utilities Regulator and infringer in scope of article 13.3.2.","evidenceIds":["e1"]},"action":{"text":"Unless a specific administrative sanction exists, article 13.3.2 permits an administrative fine, daily or otherwise; daily fine is EUR 250–250,000, total capped at the lower of EUR 5 million or 3% of the infringer's Flemish energy-market turnover in the last completed financial year. A coercive payment for continued default after the regulator-set deadline has the same daily bounds and total cap.","evidenceIds":["e1","e2","e3"]},"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.","These are statutory bounds, not predicted fines or a general construction penalty. Verify specific sanctions, proportionality, procedure, turnover basis and authority.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-c842127b-68c0-49d5-850c-4cd7da99f0f3

- inputSha256: `89c891b6b6cb4715036b775b59a107c286a5cdb63adb89ed84332a72ba1bb236`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e193d2346025027068b11802 (context), flemish-energy-decree-2009/p-ee8bcc74ff7873c4df4fdd11 (cited), flemish-energy-decree-2009/p-fb6a1a2525d03ee23247fc14 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c842127b-68c0-49d5-850c-4cd7da99f0f3","kind":"prohibition","title":"Oil boiler ban for new construction and major energy renovation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ee8bcc74ff7873c4df4fdd11","versionId":"1490032","versionStart":"2023-12-17","quote":"Het is verboden om een stookolieketel te plaatsen in zowel residentiële als niet-residentiële gebouwen waarvoor de omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot nieuwbouw of de ingrijpende energetische renovatie wordt aangevraagd vanaf 1 januari 2022."}],"actor":{"text":"Placement of an oil boiler in a covered residential or non-residential building; specific duty-holder not stated in this sentence.","evidenceIds":["e1"]},"action":{"text":"Do not install an oil boiler.","evidenceIds":["e1"]},"conditions":[{"text":"Environmental permit for urban planning acts relates to new construction or major energy renovation.","evidenceIds":["e1"]}],"timing":[{"text":"Permit application from 1 January 2022.","evidenceIds":["e1"]}],"limitations":["Article 11.1/1.3 first paragraph; verify subsequent amendments and definitions.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-c8d94c80-1136-486b-83b3-5419b952d05e

- inputSha256: `5bf838f81d2f47d71939f3a15c97b2f621ea087546276d95e7d852efe6da4f55`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5ab220046569b68baec21c40 (context), flemish-energy-decree-2009/p-0dd8b0c7c5e81b22011767ca (cited), flemish-energy-decree-2009/p-fe25fae5f847acfd06b32048 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c8d94c80-1136-486b-83b3-5419b952d05e","kind":"obligation","title":"EPB pre-start calculation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0dd8b0c7c5e81b22011767ca","versionId":"1312298","versionStart":"2017-03-30","quote":"Voorafgaand aan de start van de werken dient de verslaggever een berekening te maken met de maatregelen die door de architect en in voorkomend geval, de ontwerper van technische bouwsystemen zijn genomen om de EPB-eisen te halen."}],"actor":{"text":"EPB reporter.","evidenceIds":["e1"]},"action":{"text":"Calculate the measures chosen by the architect and, where applicable, the technical building systems designer to meet EPB requirements.","evidenceIds":["e1"]},"timing":[{"text":"Before works start.","evidenceIds":["e1"]}],"limitations":["Article 11.1.6/1 §2; verify calculation method and transitional rules.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-ce155b0f-d903-4867-b279-9b2bbc8bdf5f

- inputSha256: `739f08962fd3c1d8150b711567c245bca4aaea2e4494529efc975329a93e92fc`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-3a48d10a537099036346479e (context), flemish-energy-decree-2009/p-4604fcb2b9680c3277e80445 (cited), flemish-energy-decree-2009/p-af4eb344086023abca8b3123 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ce155b0f-d903-4867-b279-9b2bbc8bdf5f","kind":"obligation","title":"Monthly reporting by renewable energy and electricity storage installers","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4604fcb2b9680c3277e80445","versionId":"1490002","versionStart":"2023-12-17","quote":"Teneinde de veilige en betrouwbare werking van het net te garanderen, dienen installateurs van hernieuwbare energiesystemen en installateurs van elektriciteitsopslagfaciliteiten maandelijks aan elke netbeheerder in wiens gebied ze gedurende de voorgaande maand werken hebben uitgevoerd een lijst met hernieuwbare energie-installaties voor elektriciteitsproductie en elektriciteitsopslagfaciliteiten die door hen werden geïnstalleerd over te maken. De Vlaamse Regering kan nadere regels vaststellen met betrekking tot de vorm en de inhoud van deze meldingen."}],"actor":{"text":"Installers of renewable-energy systems and electricity-storage facilities","evidenceIds":["e1"]},"action":{"text":"Send each relevant network operator a list of installed renewable electricity production installations and electricity storage facilities.","evidenceIds":["e1"]},"conditions":[{"text":"Installer carried out work in that operator's area during the preceding month.","evidenceIds":["e1"]}],"timing":[{"text":"Monthly, concerning the preceding month.","evidenceIds":["e1"]}],"limitations":["Article 4.1.18/2. Flemish Government may specify form and content; no particular submission day or portal inferred.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-cec8c0bc-54ca-44aa-a7f3-066bf656f103

- inputSha256: `3f9a41dc44187f670b347b3d299069fd7ecb88488f3f924120e862c166f8e11f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e68f5dee88768b24f2583436 (context), flemish-energy-decree-2009/p-8f33e9edb49017a8d2c32ce2 (cited), flemish-energy-decree-2009/p-9cf48cdf4d190e5c6b76ea97 (cited), flemish-energy-decree-2009/p-9fb54e94cb792bff29921f22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cec8c0bc-54ca-44aa-a7f3-066bf656f103","kind":"obligation","title":"Energy-house statutory loan data disclosures and controllers","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-8f33e9edb49017a8d2c32ce2","versionId":"1540857","versionStart":"2026-03-21","quote":"§2. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, bezorgen de energiehuizen de volgende categorieën van persoonsgegevens aan het VEKA:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-8f33e9edb49017a8d2c32ce2","versionId":"1540857","versionStart":"2026-03-21","quote":"1° de identificatiegegevens van de kredietnemers;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-8f33e9edb49017a8d2c32ce2","versionId":"1540857","versionStart":"2026-03-21","quote":"2° de identificatiegegevens en het type van het gebouw of de gebouweenheid; 3° de voorwaarden en kenmerken van de energielening;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-8f33e9edb49017a8d2c32ce2","versionId":"1540857","versionStart":"2026-03-21","quote":"4° de energiegegevens van het gebouw;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-8f33e9edb49017a8d2c32ce2","versionId":"1540857","versionStart":"2026-03-21","quote":"5° het certificaatnummer van het energieprestatiecertificaat;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-8f33e9edb49017a8d2c32ce2","versionId":"1540857","versionStart":"2026-03-21","quote":"6° de datum van de authentieke akte van verwerving, de datum van de aangifte van nalatenschap of, bij gebrek daaraan, de datum van het aanslagbiljet van de erfbelasting dat de Vlaamse Belastingdienst heeft opgemaakt."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-8f33e9edb49017a8d2c32ce2","versionId":"1540857","versionStart":"2026-03-21","quote":"De Vlaamse Regering bepaalt voor welk type lening die persoonsgegevens aan het VEKA moeten worden bezorgd."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-8f33e9edb49017a8d2c32ce2","versionId":"1540857","versionStart":"2026-03-21","quote":"Voor de verwerking van persoonsgegevens in het kader van het beheer van leningen is het VEKA de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-8f33e9edb49017a8d2c32ce2","versionId":"1540857","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan nadere voorwaarden en modaliteiten bepalen voor de gegevensuitwisseling tussen de energiehuizen en het VEKA."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-9cf48cdf4d190e5c6b76ea97","versionId":"1540857","versionStart":"2026-03-21","quote":"§3. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, of om Wonen in Vlaanderen de mogelijkheid te bieden na te gaan of een aanvrager of begunstigde van de subsidies, vermeld in artikel 5.52/1 van de Vlaamse Codex Wonen van 2021, voldoet aan de voor- waarden die de Vlaamse Regering vaststelt ter uitvoering van artikel 5.52/1, derde lid, van de voormelde codex, kunnen de energiehuizen de volgende categorieën van persoonsgegevens aan Wonen in Vlaanderen bezorgen:"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-9cf48cdf4d190e5c6b76ea97","versionId":"1540857","versionStart":"2026-03-21","quote":"1° de identificatiegegevens van de kredietnemers;"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-9cf48cdf4d190e5c6b76ea97","versionId":"1540857","versionStart":"2026-03-21","quote":"2° de identificatiegegevens en het type van het gebouw of de gebouweenheid; 3° de voorwaarden en kenmerken van de toegekende lening."},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-9cf48cdf4d190e5c6b76ea97","versionId":"1540857","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan bepalen voor welk type lening die persoonsgegevens aan Wonen in Vlaanderen moeten worden bezorgd."},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-9cf48cdf4d190e5c6b76ea97","versionId":"1540857","versionStart":"2026-03-21","quote":"Voor de verdere verwerking van de persoonsgegevens, vermeld in het eerste lid, in het kader van de controle op de naleving van de leningsvoorwaarden die de Vlaamse Regering krachtens de Vlaamse Codex Wonen van 2021 vaststelt, is Wonen in Vlaanderen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-9cf48cdf4d190e5c6b76ea97","versionId":"1540857","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan nadere voorwaarden en modaliteiten bepalen voor de gegevensuitwisseling tussen de energiehuizen en Wonen in Vlaanderen."}],"actor":{"text":"Energy houses, VEKA and Wonen in Vlaanderen.","evidenceIds":["e1"]},"action":{"text":"Article 9.1.4(2) requires the specified loan, borrower, building, energy, EPC and acquisition data to be supplied to VEKA for loan types determined by the Flemish Government. Paragraph 3 permits specified borrower, building and loan data disclosures to Wonen in Vlaanderen for stated tasks or subsidy-condition checking; each recipient is controller for its stated further processing.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"]},"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.","No general contractor or Flie entitlement to those data. Distinguish mandatory VEKA communication from permitted Wonen in Vlaanderen communication and implementing loan-type conditions.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-d2a8b12e-8ff0-4c8f-bbf0-286b2bb00862

- inputSha256: `85db860058106875cc0cdd1d4c4ca722f62a310d547787b4bfad794a0e967c33`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-6f61802173ef2376a0b6dd32 (context), flemish-energy-decree-2009/p-b6117e7715c8c1b35795051d (cited), flemish-energy-decree-2009/p-bb745408580e498276a93947 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2a8b12e-8ff0-4c8f-bbf0-286b2bb00862","kind":"financial","title":"Flemish VEKA information request enforcement","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-b6117e7715c8c1b35795051d","versionId":"1540873","versionStart":"2026-03-21","quote":"Het VEKA kan een administratieve geldboete opleggen aan de natuurlijke persoon of rechtspersoon die de gegevens of inlichtingen, vermeld in artikel 13.1.3, tweede lid, niet bezorgt binnen de termijn die het VEKA bepaalt."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-b6117e7715c8c1b35795051d","versionId":"1540873","versionStart":"2026-03-21","quote":"De administratieve geldboete, vermeld in het eerste lid, is niet lager dan 500 euro en niet hoger dan 500.000 euro. Het VEKA legt ook een nieuwe termijn vast waarin de gevraagde gegevens of inlichtingen aan het VEKA moeten worden bezorgd."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-b6117e7715c8c1b35795051d","versionId":"1540873","versionStart":"2026-03-21","quote":"Als de natuurlijke persoon of rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, kan het VEKA een administratieve geldboete in de vorm van een dwangsom opleggen. Die bedraagt 100 euro per dag dat de termijn, vermeld in het tweede lid, wordt overschreden."}],"actor":{"text":"Natural or legal person subject to the article 13.1.3(2) information duty.","evidenceIds":["e1"]},"action":{"text":"Article 13.4.2/2 allows VEKA to impose an administrative fine of EUR 500–500,000 for missing the VEKA-set information deadline and sets a new deadline. Continued default may lead to a coercive fine of EUR 100 per day beyond the new deadline.","evidenceIds":["e1","e2","e3"]},"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.","Verify scope of article 13.1.3(2), request, deadlines and enforcement procedure. Not a generic penalty for every missing document.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-d3d15e59-e5ce-4a2d-b261-cf4a66a79324

- inputSha256: `26a03826e835f10091d4fa3b198df3c504b767b61945bfe6f97309fbd50f3261`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dff95e214e92422782bc4f16 (context), flemish-energy-decree-2009/p-2fe9eb14015243bfad0b59f3 (cited), flemish-energy-decree-2009/p-3a48d10a537099036346479e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d3d15e59-e5ce-4a2d-b261-cf4a66a79324","kind":"prohibition","title":"Gas connection restriction for large projects from 2021","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-2fe9eb14015243bfad0b59f3","versionId":"1490000","versionStart":"2025-01-01","quote":"In afwijking van artikel 4.1.15 en artikel 4.1.16, kan elke aardgasdistributienetbeheerder bij nieuwe grote verkavelingen, grote groepswoningbouwprojecten of grote appartementsgebouwen, waarvan de omgevingsvergunning voor het verkavelen van gronden of voor stedenbouwkundige handelingen vanaf 1 januari 2021 is aangevraagd, alleen nog voorzien in een aansluiting op het aardgasdistributienet in geval van collectieve verwarming via warmte-krachtkoppeling of in combinatie met een hernieuwbare-energiesysteem als hoofdverwarming."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-2fe9eb14015243bfad0b59f3","versionId":"1490000","versionStart":"2025-01-01","quote":"Het eerste lid is eveneens van toepassing op grote verkavelingen, grote groepswoningbouwprojecten of grote appartementsgebouwen, waarbij het definitief vastgestelde projectbesluit overeenkomstig artikel 39 van het decreet van 25 april 2014 betreffende complexe projecten geldt als omgevingsvergunning."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-2fe9eb14015243bfad0b59f3","versionId":"1490000","versionStart":"2025-01-01","quote":"De Vlaamse Regering bepaalt de nadere regels over de grootte van de verkavelingen, de groepswoningbouwprojecten en de appartementsgebouwen die onder de verplichting, vermeld in het eerste en tweede lid, vallen, en over de hernieuwbare-energiesystemen die hiervoor in aanmerking komen."}],"actor":{"text":"Gas distribution network operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"Provide gas connection for covered new large subdivisions, group housing developments or apartment buildings only for collective heating via cogeneration or combined with a renewable-energy system as primary heating.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Environmental permit application for subdivision or planning acts from 1 January 2021; provision also applies where the final complex-project decision functions as environmental permit.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 4.1.16/1. Verify delegated project-size thresholds and eligible renewable systems; read with subsequent article 4.1.16/2, which imposes a separate restriction for new construction from 2025.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-d43ad322-840f-4fb9-91a6-f5ffab52d40d

- inputSha256: `a9ed42b0e6f5892fe4373b59255f6788745cd91187e5acbbf19872fa9e9c6654`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-35aa759fca39a15e48f17e38 (context), flemish-energy-decree-2009/p-ad7652b616d794c381af4c29 (cited), flemish-energy-decree-2009/p-44d9a3176b968a432c400784 (context), flemish-energy-decree-2009/p-4c7d0d511f59456591a5afdf (cited), flemish-energy-decree-2009/p-293c5ad3ea4ae948ff32270f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d43ad322-840f-4fb9-91a6-f5ffab52d40d","kind":"obligation","title":"Flemish regulator information requests and cooperation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ad7652b616d794c381af4c29","versionId":"1540865","versionStart":"2026-03-21","quote":"§ 1. De Vlaamse Nutsregulator kan aan een marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier of tussenpersoon bij de levering van thermische energie, of aan hun aangestelden, bestuurders, managers en personeelsleden de gegevens en inlichtingen vragen die nodig zijn voor de uitvoering van zijn taken en bevoegdheden, vermeld in artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ad7652b616d794c381af4c29","versionId":"1540865","versionStart":"2026-03-21","quote":"Een marktpartij, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, warmte- of koudeleverancier, tussenpersoon bij de levering van thermische energie, of hun aangestelden, bestuurders, managers en personeelsleden, tot wie de Vlaamse Nutsregulator een vraag heeft gericht om gegevens en inlichtingen te verstrekken die nodig zijn om zijn taken en bevoegdheden, vermeld in artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator, uit te voeren, is verplicht om die gegevens en inlichtingen accuraat, volledig en consistent mee te delen aan de Vlaamse Nutsregulator."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-4c7d0d511f59456591a5afdf","versionId":"1540865","versionStart":"2026-03-21","quote":"§ 3. De marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier aan wie een vraag is gericht om gegevens en inlichtingen te verstrekken op grond van § 1, of toegang te verlenen aan de personeelsleden van de Vlaamse Nutsregulator op grond van § 2, is verplicht om binnen de door de Vlaamse Nutsregulator gestelde termijn alle medewerking te verlenen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-4c7d0d511f59456591a5afdf","versionId":"1540865","versionStart":"2026-03-21","quote":"Gegevens of inlichtingen die in het kader van § 1 en § 2 worden verkregen, gebruikt de Vlaamse Nutsregulator alleen voor de uitoefening van haar taken en bevoegdheden, vermeld in de artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator."}],"actor":{"text":"Market participants and other specifically enumerated energy-sector entities and personnel under article 13.1.2.","evidenceIds":["e1"]},"action":{"text":"Paragraph 1 empowers information requests necessary for regulator duties and requires the listed addressees to provide accurate, complete and consistent data. Paragraph 3 requires the specified entities to cooperate within the regulator-set period and restricts use of obtained information to statutory tasks.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.","Scope of actors differs across paragraphs; check exact list and paragraph 2 access powers. No general information-access power for private businesses.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-3697a1e0154b824ae878e05b (context by lk-c4884cdb-4c93-4a83-9165-2bcf92755208)

```text
§ 7. Op het dwangbevel zijn de bepalingen van deel V van het Gerechtelijk Wetboek houdende bewarend beslag en middelen tot tenuitvoerlegging van toepassing.
```

### flemish-energy-decree-2009 p-9a082e4e22c8a6cf80bc3cc0 (cited by lk-c4884cdb-4c93-4a83-9165-2bcf92755208)

```text
§ 1. Als het VEKA vaststelt dat, in strijd met artikel 7.7.2, de door de Vlaamse Regering vastgestelde verplichtingen voor ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen inzake het rationaliseren van hun energiegebruik en het gebruikmaken van hernieuwbare energietechnologieën niet werden gerespecteerd, dan kan het VEKA aan de onderneming, niet-commerciële instelling en publiekrechtelijke rechtspersoon op wie de verplichting rust een administratieve geldboete opleggen van 1000 euro tot en met 500.000 euro.
Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd.
Als die onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 7.7.2 vastgestelde verplichting is voldaan.
§1/1. Als het VEKA vaststelt dat de meldingen, vermeld in artikel 7.7.2, §10, niet zijn uitgevoerd, maant het VEKA de rechtspersoon die die meldingsplicht heeft, aan om binnen een vastgestelde termijn de meldingsplicht na te leven.
Als de rechtspersoon die die meldingsplicht heeft, in gebreke blijft en de termijn die het VEKA heeft vastgesteld, vermeld in het eerste lid, verstreken is, legt het VEKA, in afwijking van artikel 13.4.11, §1, 3°, de rechtspersoon die die meldingsplicht heeft, een administratieve geldboete op in de vorm van een dwangsom. Die dwangsom bedraagt 100 euro per dag dat de vastgestelde termijn, vermeld in het eerste lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-6fc34a970760033eaa13d604 (context by lk-c4884cdb-4c93-4a83-9165-2bcf92755208)

```text
§ 2. De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-b21fe7f91539dd10aba46014 (context by lk-c5af2f61-6be1-4376-878e-21772141d5a0)

```text
...
```

### flemish-energy-decree-2009 p-ff5763e6b81d210559a1a562 (cited by lk-c5af2f61-6be1-4376-878e-21772141d5a0)

```text
§ 1. Als het VEKA vaststelt dat in strijd met artikel 11.2/2.1 de door de Vlaamse Regering vastgestelde minimale eisen voor een renovatie of het minimale energieprestatielabel bij residentiële gebouwen of niet-residentiële gebouwen niet werden gerespecteerd, dan kan het VEKA aan de natuurlijke persoon of de rechtspersoon op wie de verplichting rust per gebouweenheid die niet voldoet een administratieve geldboete opleggen:
1° voor een niet-residentiële gebouweenheid: van 500 euro tot en met
200.000 euro;
2° voor een residentiële gebouweenheid: van 500 euro tot en met 5000 euro..
Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd.
Als de natuurlijke persoon of de rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen, als bedoeld in het eerste lid. Als nog steeds niet aan de verplichting werd voldaan, bedraagt in afwijking van het eerste lid, 2°, de maximumboete voor residentiële gebouweenheden in dat geval bij herhaling 10.000 euro.Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 11.2/2.1 vastgestelde verplichting is voldaan.
```

### flemish-energy-decree-2009 p-6aa9115e9b0b8acc9f73d64f (context by lk-c5af2f61-6be1-4376-878e-21772141d5a0)

```text
§ 2. De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-ff0f15a36ec0b5a096c3dfcb (context by lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a)

```text
§ 8. De vordering tot betaling van de administratieve geldboete verjaart na verloop van vijf jaar, te rekenen van de dag waarop ze is ontstaan.
De verjaring wordt gestuit op de wijze en onder de voorwaarden die bepaald is bij de artikel 2244 en volgende van het Burgerlijk Wetboek.
```

### flemish-energy-decree-2009 p-151e38afd70b887a2ec0ad18 (cited by lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a)

```text
Tenzij dit decreet in een specifieke administratieve sanctie voorziet, kan de Vlaamse Nutsregulator een administratieve geldboete opleggen, al dan niet per dag. De administratieve geldboete per dag mag niet minder dan 250 euro per dag bedragen, noch meer dan 250.000 euro per dag, noch mag de administratieve geldboete in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is.
Met behoud van de toepassing van het eerste lid kan de Vlaamse Nutsregulator, tenzij dit decreet in een specifieke administratieve sanctie voorziet, een dwangsom opleggen, als de betrokken overtreder bij het verstrijken van de termijn die de Vlaamse Nutsregulator bepaalt, in gebreke blijft. De dwangsom mag niet minder dan 250 euro per dag
bedragen, noch meer dan 250.000 euro per dag, noch mag de dwangsom in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is.
```

### flemish-energy-decree-2009 p-25ab17a2d359ba8d5e4db6b8 (context by lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a)

```text
De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder bij het niet-naleven van de termijnen voor de heraansluiting van de elektriciteits- of aardgastoevoer, voor de toevoer van thermische energie en voor de herinschakeling van de stroombegrenzer in de budgetmeter een administratieve geldboete op van 1000 euro per dag die de termijn, vermeld in artikel 6.1.2, § 3, of artikel 6.2.2, § 3, overschrijdt, tenzij de netbeheerder of de koude- of warmtenetbeheerder kan aantonen dat de oorzaak van de overschrijding van de termijn niet aan hem te wijten is.
```

### flemish-energy-decree-2009 p-e193d2346025027068b11802 (context by lk-c842127b-68c0-49d5-850c-4cd7da99f0f3)

```text
De Vlaamse Regering kan voor de toekenning van tegemoetkomingen als vermeld in deze titel of groenestroomcertificaten en warmte-krachtcertificaten als vermeld in titel VII, persoonsgegevens van natuurlijke personen opvragen die verband houden met de voorwaarden die de Vlaamse Regering krachtens dit decreet vaststelt en die noodzakelijk zijn om de tegemoetkoming of certificaten toe te kennen aan de aanvrager. Met behoud van de toepassing van artikel 12.6.1, §3, omvat dit minstens identiteitsgegevens van de aanvrager, adresgegevens, het rekeningnummer waarop de premie wordt uitbetaald en andere gegevens die noodzakelijk zijn om aan de inhoudelijke voorwaarden te voldoen.
De Vlaamse Regering kan de medewerking van de diensten van de Vlaamse overheid, van de distributienetbeheerder of zijn werkmaatschappij of van de energiehuizen opleggen voor taken krachtens dit decreet voor de verwerking van de persoonsgegevens, vermeld in het eerste lid.
De dienst die de Vlaamse Regering aanwijst, gebruikt het uniek loket, vermeld in artikel 12.6.1, tenzij het anders bepaald is door de Vlaamse Regering. De persoonsgegevens worden verwerkt conform artikel 12.4.1 en 12.6.1.
```

### flemish-energy-decree-2009 p-ee8bcc74ff7873c4df4fdd11 (cited by lk-c842127b-68c0-49d5-850c-4cd7da99f0f3)

```text
Het is verboden om een stookolieketel te plaatsen in zowel residentiële als niet-residentiële gebouwen waarvoor de omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot nieuwbouw of de ingrijpende energetische renovatie wordt aangevraagd vanaf 1 januari 2022.
Met behoud van de toepassing van het eerste lid mag bij bestaande residentiële gebouwen en bij niet-residentiële gebouwen vanaf 1 januari 2022 alleen nog een stookolieketel of een ketellichaam worden vervangen door een andere stookolieketel of een ander ketellichaam, of een andere verwarmingstechnologie dan een stookolieketel worden vervangen door een stookolieketel, als er ter hoogte van het gebouw geen aardgasnet in de straat beschikbaar is of als het gebouw niet door een onderboring op de aardgasleiding aan de overkant van de straat kan worden aangesloten.
```

### flemish-energy-decree-2009 p-fb6a1a2525d03ee23247fc14 (context by lk-c842127b-68c0-49d5-850c-4cd7da99f0f3)

```text
§1. Als uit de EPB-aangifte blijkt dat de EPB-eisen vermeld in artikel 11.1.1, § 1, niet werden gerespecteerd, legt het VEKA, tot vijf jaar na de indiening van de EPB-aangifte, de aangifteplichtige een administratieve geldboete op van :
1° 60 euro per afwijking van 1 W/K op het vlak van de thermische isolatie van de constructie-elementen en het K-peil, zoals bepaald in 1.1.1 en 1.1.2 van de bijlage bij dit decreet;
2° 24 eurocent per afwijking van 1 MJ/jaar op het vlak van de globale energetische prestatie, zoals bepaald in 1.2 van de bijlage bij dit decreet;
3° 48 eurocent per 1000 Kh en per m3 afwijking op het vlak van het risico op oververhitting, zoals bepaald in 1.3 van de bijlage bij dit decreet;
4° 4 euro per afwijking van 1 m3/h op het vlak van de ventilatievoorzieningen, zoals bepaald in 1.4 van de bijlage bij dit decreet;
5° 86 eurocent per afwijking van 1 kWh/jaar op het vlak van de netto-energiebehoefte voor verwarming, zoals bepaald in punt 1.5 van de bijlage, die bij dit decreet is gevoegd;
6° 100 euro per afwijking van 1 m2 op het systeemrendement van ketels op gasvormige en vloeibare brandstof, bepaald op de wijze, vermeld in punt 1.7.1 van de bijlage bij dit decreet;
7° 15 euro per afwijking van 1 m2 op het systeemrendement van elektrische bodem/water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen en elektrische lucht/lucht warmtepompen, bepaald op de wijze, vermeld in punt 1.7.2 van de bijlage bij dit decreet;
8° 1,75 euro per afwijking van 1 W op het maximaal toegestaan vermogen voor directe elektrische verwarming, bepaald op de wijze, vermeld in punt 1.7.3 van de bijlage bij dit decreet;
9° 75 cent per afwijking van 1 W op het maximaal toegestaan vermogen voor elektrische warmwaterproductietoestellen, bepaald op de wijze, vermeld in punt 1.7.4 van de bijlage bij dit decreet;
10° 30 euro per afwijking van 1 m2.K/W op de isolatie van circulatieleidingen en combilussen, bepaald op de wijze, vermeld in punt 1.7.5 van de bijlage bij dit decreet;
11° 14 euro per afwijking van 1 m2 op het systeemrendement van ijswaterinstallaties, bepaald op de wijze, vermeld in punt 1.7.6 van de bijlage bij dit decreet;
12° 30 eurocent per afwijking van 1 %.m2 op het warmteterugwinrendement van centrale ventilatiesystemen, bepaald op de wijze, vermeld in punt 1.7.7, 1°, van de bijlage bij dit decreet;
13° 22 euro per afwijking van 1 m2 op de systeemfactor van centrale mechanische ventilatiesystemen, bepaald op de wijze, vermeld in punt 1.7.7, 2°, van de bijlage bij dit decreet;
14° 1,75 euro per afwijking van 1 W op het maximaal equivalente specifiek geïnstalleerd vermogen van verlichtingssystemen, bepaald op de wijze, vermeld in punt 1.7.8 van de bijlage bij dit decreet;
15° 2,5 euro per afwijking van 1 m2 op de eis betreffende de energieverbruiksmeters, bepaald op de wijze, vermeld in punt 1.7.9 van de bijlage bij dit decreet;
16° 100 euro per afwijking van 1 m2 op de systeemfactor van systemen van externe warmtelevering en systemen met andere opwekkers (andere dan ketels op gasvormige en vloeibare brandstof, elektrische bodem/water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen, elektrische lucht/lucht warmtepompen en systemen van externe warmtelevering), bepaald op de wijze, vermeld in punt 1.7.10 van de bijlage bij dit decreet;
17° 1,5 euro per afwijking van 1 kWh op vlak van het S-peil, bepaald conform punt 1.8 van de bijlage bij dit decreet;
18° 100 euro per afwijking van 1 m2 op het installatierendement van opwekkers voor centrale verwarming, bepaald op de wijze, vermeld in punt 1.7.11 van de bijlage bij dit decreet, en afgetopt op 25 euro per m2 brutovloeroppervlakte.
Het VEKA vestigt de administratieve geldboete pas als de totale administratieve geldboete die opgelegd wordt op basis van dit artikel, ten minste 250 euro bedraagt.
```

### flemish-energy-decree-2009 p-5ab220046569b68baec21c40 (context by lk-c8d94c80-1136-486b-83b3-5419b952d05e)

```text
§ 1. Voor werken en handelingen aan gebouwen waarvoor met toepassing van artikel 11.1.1, § 1, EPB-eisen gelden, stelt de aangifteplichtige voor de aanvang van de werken en handelingen een verslaggever aan.
Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige. Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen. De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden. De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten.
```

### flemish-energy-decree-2009 p-0dd8b0c7c5e81b22011767ca (cited by lk-c8d94c80-1136-486b-83b3-5419b952d05e)

```text
§ 2. Voorafgaand aan de start van de werken dient de verslaggever een berekening te maken met de maatregelen die door de architect en in voorkomend geval, de ontwerper van technische bouwsystemen zijn genomen om de EPB-eisen te halen. De verslaggever maakt de berekening op basis van de materialen en de keuzes die door de architect en de ontwerper van de technische bouwsystemen zijn gemaakt om aan de EPB-eisen te voldoen. De architect en de ontwerper van de technische bouwsystemen zijn ertoe gehouden die gegevens ter beschikking te stellen van de aangifteplichtige en de verslaggever.
Als de berekening aantoont dat het ontworpen gebouw niet zal voldoen aan de EPB-eisen, signaleert de verslaggever dat aan de aangifteplichtige en aan de architect. De verslaggever geeft hen één schriftelijk niet-bindend advies over hoe ze kunnen voldoen aan de EPB-eisen. Hij toont aan welke punten kunnen worden bijgestuurd en bakent de probleemzones af. De aangifteplichtige neemt mede op voorstel van de architect, de uiteindelijke beslissing over de maatregelen om te voldoen aan de EPB-eisen en de eventuele noodzakelijke bijsturingen.
```

### flemish-energy-decree-2009 p-fe25fae5f847acfd06b32048 (context by lk-c8d94c80-1136-486b-83b3-5419b952d05e)

```text
§ 3. In het kader van de toewijzingsprocedure van een aannemingsopdracht bezorgt de opdrachtgever of de architect aan de gecontracteerde aannemers de beschikbare gegevens over het behalen van de EPB-eisen.
```

### flemish-energy-decree-2009 p-3a48d10a537099036346479e (context by lk-ce155b0f-d903-4867-b279-9b2bbc8bdf5f, lk-d3d15e59-e5ce-4a2d-b261-cf4a66a79324)

```text
In afwijking van artikel 4.1.15, 4.1.16 en 4.1.16/1 voorzien aardgasdistributienetbeheerders voor residentiële gebouwen en niet-residentiële gebouwen waarvoor vanaf 1 januari 2025 een omgevingsvergunning voor stedenbouwkundige handelingen aangaande nieuwbouw worden aangevraagd niet meer in een aansluiting op het aardgasdistributienet.
```

### flemish-energy-decree-2009 p-4604fcb2b9680c3277e80445 (cited by lk-ce155b0f-d903-4867-b279-9b2bbc8bdf5f)

```text
Teneinde de veilige en betrouwbare werking van het net te garanderen, dienen installateurs van hernieuwbare energiesystemen en installateurs van elektriciteitsopslagfaciliteiten maandelijks aan elke netbeheerder in wiens gebied ze gedurende de voorgaande maand werken hebben uitgevoerd een lijst met hernieuwbare energie-installaties voor elektriciteitsproductie en elektriciteitsopslagfaciliteiten die door hen werden geïnstalleerd over te maken. De Vlaamse Regering kan nadere regels vaststellen met betrekking tot de vorm en de inhoud van deze meldingen.
```

### flemish-energy-decree-2009 p-af4eb344086023abca8b3123 (context by lk-ce155b0f-d903-4867-b279-9b2bbc8bdf5f)

```text
Conform artikel 4.1.22/11 van dit decreet verleent de netbeheerder aan openbare centra voor maatschappelijk welzijn in de volgende gevallen toegang tot technische gegevens, relationele gegevens en meetgegevens van afnemers om de taken uit te voeren die aan de openbare centra voor maatschappelijk welzijn worden opgelegd door of krachtens dit decreet of de organieke wet van 8 juli 1976 betreffende de openbare centra voor maatschappelijk welzijn:
1° een afnemer voert gedurende een maand geen opladingen in de digitale aardgasmeter in voorafbetaling uit en dreigt binnen een termijn van tien dagen zonder aardgaslevering te vallen in de periode van november tot en met maart;
2° een elektriciteitsafnemer met een digitale elektriciteitsmeter in voorafbetaling waarbij de vermogensbegrenzer is uitgeschakeld, voert gedurende een maand geen opladingen uit en dreigt binnen een termijn van tien dagen zonder elektriciteitslevering te vallen in de periode van november tot en met maart;
3° een afnemer is begin september van de elektriciteits- of aardgastoevoer afgesloten wegens wanbetaling;
4° een afnemer wordt beleverd via een digitale elektriciteits- of aardgasmeter in voorafbetaling;
5° voor een afnemer is een positief advies van de lokale adviescommissie verkregen en de afnemer in kwestie kan in de komende periode mogelijk afgesloten worden van de energietoevoer;
6° voor een afnemer is een positief advies van de lokale adviescommissie verkregen en de afnemer in kwestie is in de loop van de voorgaande week afgesloten van de energietoevoer;
7° voor een afnemer is een positief advies van de lokale adviescommissie verkregen en de afnemer in kwestie is in de loop van de voorgaande week opnieuw aangesloten aan de energietoevoer.
Alle technische gegevens, relationele gegevens en meetgegevens, vermeld in het eerste lid, kunnen ook persoonsgegevens zijn.
In de gevallen, vermeld in het eerste lid, geeft de netbeheerder het openbaar centrum voor maatschappelijk welzijn toegang tot al de volgende persoonsgegevens van de afnemer:
1° de naam;
2° het adres;
3° het rijksregisternummer;
4° het EAN-nummer;
5° de energiedrager;
6° het sociaal of standaardtarieftype.
De openbare centra voor maatschappelijk welzijn verwerken de gegevens, vermeld in het eerste en het derde lid, om de taken uit te voeren die hun worden opgelegd door of krachtens dit decreet of de organieke wet van 8 juli 1976 betreffende de openbare centra voor maatschappelijk welzijn. Voor de verwerkingen van persoonsgegevens in het kader van de voormelde doeleinden is het openbaar centrum voor maatschappelijk welzijn de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming. Voormelde persoonsgegevens worden bewaard gedurende 24 maanden.
```

### flemish-energy-decree-2009 p-e68f5dee88768b24f2583436 (context by lk-cec8c0bc-54ca-44aa-a7f3-066bf656f103)

```text
7° alle andere gegevens dan de gegevens, vermeld in punt 1° tot en met 6°, die verband houden met de leningsvoorwaarden die de Vlaamse Regering krachtens dit decreet of krachtens de Vlaamse Codex Wonen van 2021 vaststelt en die noodzakelijk zijn om de lening toe te kennen.
De Vlaamse Regering bepaalt voor welk type lening welke persoonsgegevens of categorieën van persoonsgegevens opgevraagd en verwerkt kunnen worden.
Om na te gaan of de kredietnemer recht heeft op de lening, kan het energiehuis, conform artikel 6, lid 1, c), en artikel 9, lid 2, g), van de algemene verordening gegevensbescherming, een beroep doen op de bevoegde diensten van de Federale Overheidsdienst Financiën, op het Rijksregister, op de Kruispuntbank van de Sociale Zekerheid, op het VEKA, op de lokale besturen, op het uniek loket in de zin van artikel 12.6.1 van dit decreet en artikel 5.75/1 van de Vlaamse Codex Wonen van 2021 en op het toegangsregister om digitaal toegang te krijgen tot de noodzakelijke gegevens, conform de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens die van toepassing is bij de mededeling van persoonsgegevens, zoals ze, in voorkomend geval, op federaal of Vlaams niveau verder is of wordt gespecificeerd.
Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opgevraagd en verwerkt worden.
De vastgestelde handicap van de kredietnemer of zijn inwonende gezinsleden wordt opgevraagd en verwerkt conform artikel 9, lid 2, g), van de algemene verordening gegevensbescherming. De gegevens over een handicap worden opgevraagd en verwerkt om het aantal personen ten laste te bepalen. Alleen het statuut van de persoon kan worden opgevraagd en verwerkt.
Voor de verwerking van persoonsgegevens in het kader van de toekenning van een lening zijn de energiehuizen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De Vlaamse Regering bepaalt voor de verwerking van persoonsgegevens een bewaartermijn. De voormelde termijn is niet langer dan noodzakelijk is voor de toepassing van de regels die bij of krachtens dit artikel en artikel 8.2.2 zijn vastgesteld, of voor de toepassing van artikel 13.4.13, en is niet langer dan dertig jaar.
```

### flemish-energy-decree-2009 p-8f33e9edb49017a8d2c32ce2 (cited by lk-cec8c0bc-54ca-44aa-a7f3-066bf656f103)

```text
§2. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, bezorgen de energiehuizen de volgende categorieën van persoonsgegevens aan het VEKA:
1° de identificatiegegevens van de kredietnemers;
2° de identificatiegegevens en het type van het gebouw of de gebouweenheid; 3° de voorwaarden en kenmerken van de energielening;
4° de energiegegevens van het gebouw;
5° het certificaatnummer van het energieprestatiecertificaat;
6° de datum van de authentieke akte van verwerving, de datum van de aangifte van nalatenschap of, bij gebrek daaraan, de datum van het aanslagbiljet van de erfbelasting dat de Vlaamse Belastingdienst heeft opgemaakt.
De Vlaamse Regering bepaalt voor welk type lening die persoonsgegevens aan het VEKA moeten worden bezorgd.
Voor de verwerking van persoonsgegevens in het kader van het beheer van leningen is het VEKA de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De Vlaamse Regering kan nadere voorwaarden en modaliteiten bepalen voor de gegevensuitwisseling tussen de energiehuizen en het VEKA.
```

### flemish-energy-decree-2009 p-9cf48cdf4d190e5c6b76ea97 (cited by lk-cec8c0bc-54ca-44aa-a7f3-066bf656f103)

```text
§3. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, of om Wonen in Vlaanderen de mogelijkheid te bieden na te gaan of een aanvrager of begunstigde van de subsidies, vermeld in artikel 5.52/1 van de Vlaamse Codex Wonen van 2021, voldoet aan de voor- waarden die de Vlaamse Regering vaststelt ter uitvoering van artikel 5.52/1, derde lid, van de voormelde codex, kunnen de energiehuizen de volgende categorieën van persoonsgegevens aan Wonen in Vlaanderen bezorgen:
1° de identificatiegegevens van de kredietnemers;
2° de identificatiegegevens en het type van het gebouw of de gebouweenheid; 3° de voorwaarden en kenmerken van de toegekende lening.
De Vlaamse Regering kan bepalen voor welk type lening die persoonsgegevens aan Wonen in Vlaanderen moeten worden bezorgd.
Voor de verdere verwerking van de persoonsgegevens, vermeld in het eerste lid, in het kader van de controle op de naleving van de leningsvoorwaarden die de Vlaamse Regering krachtens de Vlaamse Codex Wonen van 2021 vaststelt, is Wonen in Vlaanderen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De Vlaamse Regering kan nadere voorwaarden en modaliteiten bepalen voor de gegevensuitwisseling tussen de energiehuizen en Wonen in Vlaanderen.
```

### flemish-energy-decree-2009 p-9fb54e94cb792bff29921f22 (context by lk-cec8c0bc-54ca-44aa-a7f3-066bf656f103)

```text
§4. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 2°, 3° en 4°, kunnen de energiehuizen van hun klanten in hun werkingsgebied de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:
1° de gegevens over een aansluiting op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief;
2° de gegevens over toegekende premies voor werkzaamheden aan gebouwen of voor energieopwekkingsinstallaties, namelijk de categorieën van werkzaamheden waarvoor de premie is toegekend;
3° de EAN-code en de gebouweenheids-ID van de woning;
4° de gegevens over het energieverbruik op maandbasis van hun woning gedurende de laatste vijf jaar;
5° de gegevens over het behoren tot een van de volgende doelgroepen:
a) beschermde klant;
b) budgetmeter;
c) advies van de lokale adviescommissie over afsluiting of heraansluiting van elektriciteit, aardgas of water.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, zijn de energiehuizen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De gegevens, vermeld in het eerste lid, 1°, 2° en 5°, worden gedurende een periode van vijf jaar bewaard. De gegevens, vermeld in het eerste lid, 3° en 4°, worden gedurende een periode van vijftien jaar bewaard. Na de voormelde periode van vijftien jaar worden de persoonsgegevens geanonimiseerd.
```

### flemish-energy-decree-2009 p-6f61802173ef2376a0b6dd32 (context by lk-d2a8b12e-8ff0-4c8f-bbf0-286b2bb00862)

```text
§ 2. Overtredingen van de door de Vlaamse Regering in toepassing van artikel 12.2.1 en artikel 12.2.3, opgelegde rapporteringstermijn worden door het VEKA bestraft met een administratieve geldboete van 250 euro per dag.
```

### flemish-energy-decree-2009 p-b6117e7715c8c1b35795051d (cited by lk-d2a8b12e-8ff0-4c8f-bbf0-286b2bb00862)

```text
Het VEKA kan een administratieve geldboete opleggen aan de natuurlijke persoon of rechtspersoon die de gegevens of inlichtingen, vermeld in artikel 13.1.3, tweede lid, niet bezorgt binnen de termijn die het VEKA bepaalt.
De administratieve geldboete, vermeld in het eerste lid, is niet lager dan 500 euro en niet hoger dan 500.000 euro. Het VEKA legt ook een nieuwe termijn vast waarin de gevraagde gegevens of inlichtingen aan het VEKA moeten worden bezorgd.
Als de natuurlijke persoon of rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, kan het VEKA een administratieve geldboete in de vorm van een dwangsom opleggen. Die bedraagt 100 euro per dag dat de termijn, vermeld in het tweede lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-bb745408580e498276a93947 (context by lk-d2a8b12e-8ff0-4c8f-bbf0-286b2bb00862)

```text
§ 1. De betrokkene wordt van de beslissing tot het opleggen van de administratieve geldboete in kennis gesteld met een aangetekende brief met bericht van ontvangst. De met redenen omklede kennisgeving vermeldt het bedrag van de administratieve geldboete, de bepalingen die van belang zijn en de beroepsmogelijkheid.
```

### flemish-energy-decree-2009 p-dff95e214e92422782bc4f16 (context by lk-d3d15e59-e5ce-4a2d-b261-cf4a66a79324)

```text
De distributienetbeheerder is aan de netgebruiker die, conform artikel 4.1.22/2, eerste lid, 7°, om de plaatsing van een digitale meter heeft verzocht, een vergoeding verschuldigd van 100 euro bij overschrijding van de termijn, vastgesteld door de Vlaamse Regering, conform artikel 4.1.22/2, vierde lid, voor het plaatsen van de digitale meter.
```

### flemish-energy-decree-2009 p-2fe9eb14015243bfad0b59f3 (cited by lk-d3d15e59-e5ce-4a2d-b261-cf4a66a79324)

```text
In afwijking van artikel 4.1.15 en artikel 4.1.16, kan elke aardgasdistributienetbeheerder bij nieuwe grote verkavelingen, grote groepswoningbouwprojecten of grote appartementsgebouwen, waarvan de omgevingsvergunning voor het verkavelen van gronden of voor stedenbouwkundige handelingen vanaf 1 januari 2021 is aangevraagd, alleen nog voorzien in een aansluiting op het aardgasdistributienet in geval van collectieve verwarming via warmte-krachtkoppeling of in combinatie met een hernieuwbare-energiesysteem als hoofdverwarming.
Het eerste lid is eveneens van toepassing op grote verkavelingen, grote groepswoningbouwprojecten of grote appartementsgebouwen, waarbij het definitief vastgestelde projectbesluit overeenkomstig artikel 39 van het decreet van 25 april 2014 betreffende complexe projecten geldt als omgevingsvergunning.
De Vlaamse Regering bepaalt de nadere regels over de grootte van de verkavelingen, de groepswoningbouwprojecten en de appartementsgebouwen die onder de verplichting, vermeld in het eerste en tweede lid, vallen, en over de hernieuwbare-energiesystemen die hiervoor in aanmerking komen.
```

### flemish-energy-decree-2009 p-35aa759fca39a15e48f17e38 (context by lk-d43ad322-840f-4fb9-91a6-f5ffab52d40d)

```text
§ 5. In het kader van de beleidsvoorbereiding, monitoring, controle en handhaving van de energieprestaties van gebouwen, en het gebruiksvriendelijker maken van elektronische toepassingen, kan het VEKA de gegevens in de databank voor energiegebruik en energieproductie koppelen aan de gebouwenpas en aan de beschikbare gegevens in andere databanken van de Vlaamse of de federale overheid, de netbeheerder of zijn werkmaatschappij en de beheerder van het vervoersnet.
```

### flemish-energy-decree-2009 p-ad7652b616d794c381af4c29 (cited by lk-d43ad322-840f-4fb9-91a6-f5ffab52d40d)

```text
§ 1. De Vlaamse Nutsregulator kan aan een marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier of tussenpersoon bij de levering van thermische energie, of aan hun aangestelden, bestuurders, managers en personeelsleden de gegevens en inlichtingen vragen die nodig zijn voor de uitvoering van zijn taken en bevoegdheden, vermeld in artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator.
Een marktpartij, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, warmte- of koudeleverancier, tussenpersoon bij de levering van thermische energie, of hun aangestelden, bestuurders, managers en personeelsleden, tot wie de Vlaamse Nutsregulator een vraag heeft gericht om gegevens en inlichtingen te verstrekken die nodig zijn om zijn taken en bevoegdheden, vermeld in artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator, uit te voeren, is verplicht om die gegevens en inlichtingen accuraat, volledig en consistent mee te delen aan de Vlaamse Nutsregulator.
```

### flemish-energy-decree-2009 p-44d9a3176b968a432c400784 (context by lk-d43ad322-840f-4fb9-91a6-f5ffab52d40d)

```text
§ 2. De personeelsleden van de Vlaamse Nutsregulator zijn bevoegd om toezicht uit te oefenen op de naleving van titels IV, IV/1, V, VI en hoofdstuk II tot en met IV van titel VII van dit decreet en de uitvoeringsbepalingen ervan en de niet-naleving hiervan vast te stellen in een proces-verbaal.
Bij het uitvoeren van hun toezichttaak kunnen de genoemde personeelsleden van de Vlaamse Nutsregulator bij iedere marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier ter plaatse inzage vorderen en een kosteloze kopie maken en meenemen van alle daarvoor noodzakelijke zakelijke documenten en andere zakelijke informatiedragers. Zij kunnen zich daarbij laten bijstaan door personen die zij daartoe hebben aangewezen op grond van hun deskundigheid. Om alle nodige vaststellingen te verrichten, hebben de genoemde personeelsleden toegang tot de terreinen en de gebouwen. Tot bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen :
1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner of een daartoe gemachtigd persoon gekregen;
2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter.
```

### flemish-energy-decree-2009 p-4c7d0d511f59456591a5afdf (cited by lk-d43ad322-840f-4fb9-91a6-f5ffab52d40d)

```text
§ 3. De marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier aan wie een vraag is gericht om gegevens en inlichtingen te verstrekken op grond van § 1, of toegang te verlenen aan de personeelsleden van de Vlaamse Nutsregulator op grond van § 2, is verplicht om binnen de door de Vlaamse Nutsregulator gestelde termijn alle medewerking te verlenen.
Gegevens of inlichtingen die in het kader van § 1 en § 2 worden verkregen, gebruikt de Vlaamse Nutsregulator alleen voor de uitoefening van haar taken en bevoegdheden, vermeld in de artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator.
```

### flemish-energy-decree-2009 p-293c5ad3ea4ae948ff32270f (context by lk-d43ad322-840f-4fb9-91a6-f5ffab52d40d)

```text
Elke overtreding van het beroepsgeheim, zoals vermeld in de artikelen 4.1.11 en 4.6.7, wordt gestraft met de straffen die bepaald zijn in artikel 352 van het Strafwetboek.
```

