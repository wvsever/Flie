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
  "seconds": 11.6,
  "detail": "run by the remote factory executor at 5b77f567d365536751b2f82987f8dd9d89538afe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.6,
  "detail": "run by the remote factory executor at 5b77f567d365536751b2f82987f8dd9d89538afe"
 }
]
```

## lk-12f0c281-ed6b-45e9-801d-deef7709f0b8

- inputSha256: `4a391d91aee322f89f4a7d8b7af0daa44531fa189e78c5c3c91891108cd5f5ec`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-93c9305fa485157711dcf44f (context), dangerous-goods-royal-decree-2009/p-d1decad2f0726a349dc29f0c (cited), dangerous-goods-royal-decree-2009/p-24531d00a08d286705c74e3e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-12f0c281-ed6b-45e9-801d-deef7709f0b8","kind":"obligation","title":"Archived dangerous-goods annex: internal inspection record retention","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d1decad2f0726a349dc29f0c","quote":"1.2.4. De resultaten van de interne inspectie worden opgetekend en blijven gedurende ten minste vijf jaar bewaard."}],"actor":{"text":"Manufacturer, reconstructor or reconditioner subject to annex point 1.2.","evidenceIds":["e1"]},"action":{"text":"Record and retain internal inspection results.","evidenceIds":["e1"]},"timing":[{"text":"At least five years.","evidenceIds":["e1"]}],"limitations":["Archived base/annex provision; verify regional and modal applicability, successor legislation, the correct annex version and current ADR/RID before applying. Repeated annex extracts are not independent legal duties.","Replacement characters, where present, reflect canonical archive extraction; consult readable original.","Research proposition rejected by Opus; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-1b1b8c0b-fce1-43b0-a468-f07f264b2e95

- inputSha256: `b2ffc9d75f5677c432a0ad4368be4375be26c98481850c4873a4d5f961de63c2`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-fe0a396468009bb39de215ff (context), dangerous-goods-royal-decree-2009/p-95b7f18e20819c5924a6e2f7 (cited), dangerous-goods-royal-decree-2009/p-7308e6b722532adde64902fc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1b1b8c0b-fce1-43b0-a468-f07f264b2e95","kind":"deadline","title":"Base dangerous-goods decree: vehicle inspection document issuance timing","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-95b7f18e20819c5924a6e2f7","quote":"Art. 25. Het keuringsdocument, voorgeschreven in paragraaf 9.1.3.1 van het ADR, wordt afgegeven door de erkende instellingen belast met de controle van de in het verkeer gebrachte voertuigen."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-95b7f18e20819c5924a6e2f7","quote":"Indien voor een voertuig een keuringsdocument kan afgegeven worden of de geldigheidsduur van dit document verlengd kan worden, dient zulks onmiddellijk na de controle van het voertuig te geschieden."}],"actor":{"text":"Recognised vehicle inspection institutions.","evidenceIds":["e1","e2"]},"action":{"text":"Issue or extend the inspection document where eligible.","evidenceIds":["e1","e2"]},"timing":[{"text":"Immediately following vehicle inspection.","evidenceIds":["e1","e2"]}],"limitations":["Base archived decree provision only; verify regional competence, territorial versions including Brussels repeal markers, current ADR/RID and successor legislation before applying.","Replacement characters, where present, reflect canonical archive extraction; consult readable original.","Research proposition rejected by Opus; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-37826276-e920-4e51-94a9-6d3b1341cd2e

- inputSha256: `ca9e28eadfedf1864669642d3fffe6f6ed0fcf73d2c6da54c51cdabcb72d8899`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-43610a61a2fdbf902244602e (context), dangerous-goods-royal-decree-2009/p-416017f1609beaba3e506541 (cited), dangerous-goods-royal-decree-2009/p-a9e9eaae81fc00e2aa9bbbac (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37826276-e920-4e51-94a9-6d3b1341cd2e","kind":"reference","title":"Base dangerous-goods decree: accreditation-based presumption of technical competence","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-416017f1609beaba3e506541","quote":"Er wordt verondersteld dat de instelling over voldoende technische bekwaamheid beschikt in het domein waarop de aanvraag betrekking heeft, wanneer de in artikel 18, � 2, vermelde accreditatie expliciet verwijst naar het toepassingsgebied van het huidig besluit of wanneer uit het voorwerp van deze accreditatie duidelijk blijkt dat de accreditatie dit toepassingsgebied dekt."}],"actor":{"text":"Institution applying for authorisation.","evidenceIds":["e1"]},"action":{"text":"Presumption of sufficient technical competence applies within the application domain where accreditation expressly refers to or clearly covers the decree's scope.","evidenceIds":["e1"]},"limitations":["Base archived decree provision only; verify regional competence, territorial versions including Brussels repeal markers, current ADR/RID and successor legislation before applying.","Replacement characters, where present, reflect canonical archive extraction; consult readable original.","Research proposition rejected by Opus; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-3b0bee40-9023-42bb-ada9-ae3ab3a61933

- inputSha256: `a1e2618a0d9d726c22fd78ec8b88d5a4592b05157aa684109f5de638fe6c282c`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-15097b3bb1e21be7bd192913 (context), dangerous-goods-royal-decree-2009/p-f2358fcafc2d95c39b488de4 (cited), dangerous-goods-royal-decree-2009/p-93c9305fa485157711dcf44f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3b0bee40-9023-42bb-ada9-ae3ab3a61933","kind":"amendment","title":"Base decree repeal of 1998 rail dangerous-goods decree","jurisdiction":"UNKNOWN","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-f2358fcafc2d95c39b488de4","quote":"het koninklijk besluit van 11 december 1998 inzake het vervoer van gevaarlijke goederen per spoor, met uitzondering van de radioactieve stoffen"},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-f2358fcafc2d95c39b488de4","quote":"Opgeheven worden :"}],"actor":{"text":"The 2009 royal decree.","evidenceIds":["e2"]},"action":{"text":"Repeals the specified 1998 royal decree on rail dangerous goods other than radioactive substances.","evidenceIds":["e1","e2"]},"limitations":["Archived base wording only; regional replacement/repeal provisions, competence, current ADR/RID, scope and exemptions require separate verification. Do not infer nationwide current applicability.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-66b6b989-f49e-417b-9638-6ab7eb597cdc

- inputSha256: `4b868e991f764ff2fc428de1d1d82aab958360d98a2af7eef0810988a266fcbf`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-d631ed0d495f6858076b7ea0 (context), dangerous-goods-royal-decree-2009/p-5c652b48b1a758614b20ee41 (cited), dangerous-goods-royal-decree-2009/p-d5bb16d5b3a3ef3b79f33a92 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-66b6b989-f49e-417b-9638-6ab7eb597cdc","kind":"obligation","title":"Base dangerous-goods decree: accreditation where required by RID or ADR","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-5c652b48b1a758614b20ee41","quote":"Indien het RID of het ADR een accreditatie eist overeenkomstig een norm van de serie NBN-EN-45 000 of ISO-NBN-EN 17 000 tot bepaling van de algemene criteria inzake beproevingslaboratoria, inspectie- en certificatie-instellingen of aan de vereisten van gelijkwaardige normen of normalisatiedocumenten, moet de instelling geaccrediteerd worden overeenkomstig deze normen door het accreditatiesysteem dat opgericht werd in toepassing van de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling."}],"actor":{"text":"Recognised institution.","evidenceIds":["e1"]},"action":{"text":"Obtain accreditation through the specified accreditation system when RID or ADR requires it.","evidenceIds":["e1"]},"limitations":["Base archived decree provision only; verify regional competence, territorial versions including Brussels repeal markers, current ADR/RID and successor legislation before applying.","Replacement characters, where present, reflect canonical archive extraction; consult readable original.","Research proposition rejected by Opus; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-6b944d97-9101-4808-9d6f-279a57e2ff05

- inputSha256: `783cf513e5d9ccef9663d22fac0106e2ab69334300895ab3ed271f9014b1c0fc`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-d631ed0d495f6858076b7ea0 (context), dangerous-goods-royal-decree-2009/p-5c652b48b1a758614b20ee41 (cited), dangerous-goods-royal-decree-2009/p-d5bb16d5b3a3ef3b79f33a92 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6b944d97-9101-4808-9d6f-279a57e2ff05","kind":"obligation","title":"Base dangerous-goods decree: recognised institution eligibility","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-5c652b48b1a758614b20ee41","quote":"Art. 18. De erkende instellingen moeten :"},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-5c652b48b1a758614b20ee41","quote":"- over de ervaring, uitrusting en het nodige personeel beschikken om de taak die hen wordt toegekend te verzekeren;"},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-5c652b48b1a758614b20ee41","quote":"- beantwoorden aan de verplichtingen opgenomen in het RID of het ADR;"},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-5c652b48b1a758614b20ee41","quote":"- een rechtspersoon zijn die een exploitatiezetel heeft in Belgi�."}],"actor":{"text":"Recognised institutions.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Meet the stated experience, equipment, staffing, ADR/RID compliance and legal-person establishment requirements.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Base archived decree provision only; verify regional competence, territorial versions including Brussels repeal markers, current ADR/RID and successor legislation before applying.","Replacement characters, where present, reflect canonical archive extraction; consult readable original.","Research proposition rejected by Opus; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-78eaecac-d5e8-4bc8-ac87-b578658131ef

- inputSha256: `a4a86d7d0478a6224cd5f2fda68baa523c7eaedc7fe50d3cc89fa35827b95f5c`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-43610a61a2fdbf902244602e (context), dangerous-goods-royal-decree-2009/p-416017f1609beaba3e506541 (cited), dangerous-goods-royal-decree-2009/p-a9e9eaae81fc00e2aa9bbbac (context)

```json
{"schemaVersion":"1.1.0","id":"lk-78eaecac-d5e8-4bc8-ac87-b578658131ef","kind":"obligation","title":"Base dangerous-goods decree: authorisation application contents","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-416017f1609beaba3e506541","quote":"Art. 21. De machtigingsaanvraag moet :"},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-416017f1609beaba3e506541","quote":"- gericht worden aan de Minister of zijn gemachtigde;"},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-416017f1609beaba3e506541","quote":"- een gedetailleerde opsomming van de goedkeuringen, homologaties, technische keuringen, beproevingen, controles, nazichten, inspecties, proeven, evaluaties en toezichten bevatten waarvoor de machtiging wordt aangevraagd;"},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-416017f1609beaba3e506541","quote":"- stukken waaruit blijkt dat de instelling voldoet aan de bepalingen opgenomen in artikel 18;"},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-416017f1609beaba3e506541","quote":"- een verklaring waarin de instelling zich ertoe verbindt te voldoen aan de bepalingen van artikelen 19 en 20;"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-416017f1609beaba3e506541","quote":"- zo nodig, een kopij van de verslagen van de door de accreditatie-instelling uitgevoerde audits."}],"actor":{"text":"Institution applying for authorisation.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Submit to the minister or delegate an application with the detailed requested scope, article 18 compliance evidence, articles 19 and 20 undertaking, and audit reports where necessary.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"limitations":["Base archived decree provision only; verify regional competence, territorial versions including Brussels repeal markers, current ADR/RID and successor legislation before applying.","Replacement characters, where present, reflect canonical archive extraction; consult readable original.","Research proposition rejected by Opus; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-9b22d210-aeb7-4e4e-babb-3a929e9d9a95

- inputSha256: `d6b8936987417e80f2a6fa863649546389d20400123c6b8e36c232c0a408f480`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-95b7f18e20819c5924a6e2f7 (context), dangerous-goods-royal-decree-2009/p-7308e6b722532adde64902fc (cited), dangerous-goods-royal-decree-2009/p-f65fd828eae2cd35fc62f10a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9b22d210-aeb7-4e4e-babb-3a929e9d9a95","kind":"financial","title":"Base dangerous-goods decree: archived type approval fees","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7308e6b722532adde64902fc","quote":"De kosten verbonden aan de keuringen die uitgevoerd worden door ambtenaren van het Directoraat-generaal Mobiliteit en Verkeersveiligheid (Dienst Voertuigen) evenals de retributies die worden ge�nd bij de afgifte van het getuigschrift van typegoedkeuring vallen ten laste van de aanvrager."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7308e6b722532adde64902fc","quote":"De retributies die door het Directoraat-generaal Mobiliteit en Verkeersveiligheid moeten worden ge�nd zijn als volgt vastgesteld :"},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7308e6b722532adde64902fc","quote":"1� 50 euro voor elk getuigschrift van typegoedkeuring of voor een uitbreiding ervan;"},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7308e6b722532adde64902fc","quote":"2� 12,5 euro voor een afschrift van een getuigschrift van typegoedkeuring."}],"actor":{"text":"Applicant for type approval.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Applicant bears the specified inspection costs and issuance fees under the archived base provision.","evidenceIds":["e1","e2","e3","e4"]},"quantities":[{"text":"Archived amounts: EUR 50 per certificate or extension and EUR 12.50 per copy; not verified as current charges.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Base archived decree provision only; verify regional competence, territorial versions including Brussels repeal markers, current ADR/RID and successor legislation before applying.","Replacement characters, where present, reflect canonical archive extraction; consult readable original.","Research proposition rejected by Fable; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-a3f6ad49-ff9b-4373-906b-a6e3a8bdf7ac

- inputSha256: `2f563e27e3760bcbec9c8c149d7a8f93dce6ec2304c1defdafcd2db0a1d35734`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-5c652b48b1a758614b20ee41 (context), dangerous-goods-royal-decree-2009/p-d5bb16d5b3a3ef3b79f33a92 (cited), dangerous-goods-royal-decree-2009/p-43610a61a2fdbf902244602e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a3f6ad49-ff9b-4373-906b-a6e3a8bdf7ac","kind":"obligation","title":"Base dangerous-goods decree recognised institution notification duty","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d5bb16d5b3a3ef3b79f33a92","quote":"De instellingen melden onverwijld aan de Minister of aan zijn gemachtigde :"},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d5bb16d5b3a3ef3b79f33a92","quote":"- elke wijziging van de statuten van de instelling;"},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d5bb16d5b3a3ef3b79f33a92","quote":"- elke wijziging van organisatorische of technische aard die de naleving van de machtigingsvoorwaarden kunnen be�nvloeden;"},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d5bb16d5b3a3ef3b79f33a92","quote":"- elke intrekking of wijziging van de in artikel 18, tweede alinea bedoelde accreditatie;"},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d5bb16d5b3a3ef3b79f33a92","quote":"- elke aanvraag tot uitbreiding van de in artikel 18, tweede alinea bedoelde accreditatie."}],"actor":{"text":"Recognised institutions.","evidenceIds":["e1"]},"action":{"text":"Notify the minister or delegate of the listed changes and applications.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Changes to statutes, relevant organisational or technical changes, accreditation withdrawal or amendment, and accreditation extension applications.","evidenceIds":["e2","e3","e4","e5"]}],"timing":[{"text":"Without delay.","evidenceIds":["e1"]}],"limitations":["Base decree provision only. Verify regional competence, territorial versions including Brussels repeal markers, current ADR/RID, and any successor text before applying. Not an instruction for handling or transporting goods.","Research proposition rejected by Fable; no executable rule. Empty claims do not establish absence of other conditions or exceptions.","Replacement characters reflect the archive's canonical extraction; consult the readable original before independent review."]}
```

## lk-afb018db-b83d-44b9-b87a-bf7c7ba00d78

- inputSha256: `13e9607bb262139442c4d79e21edb272fe72b158bffeffdb0462dfc944cb1494`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-6b12832ab5eb6f850671ddf2 (context), dangerous-goods-royal-decree-2009/p-9446543f63f186dd7122bcdd (cited), dangerous-goods-royal-decree-2009/p-ed7372eb9233426bcacd95f6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-afb018db-b83d-44b9-b87a-bf7c7ba00d78","kind":"obligation","title":"Archived dangerous-goods annex: authorised IBC owner annual oversight","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-9446543f63f186dd7122bcdd","quote":"2.6. Elke eigenaar of houder van IBC's die overeenkomstig punt 2.4 van onderhavige bijlage de toelating heeft gekregen om periodieke keuringen en inspecties op IBC's uit te voeren wordt ten minste ��n maal per jaar gecontroleerd door een erkende instelling."}],"actor":{"text":"IBC owner or holder authorised under annex point 2.4.","evidenceIds":["e1"]},"action":{"text":"Be subject to oversight by a recognised institution.","evidenceIds":["e1"]},"timing":[{"text":"At least annually.","evidenceIds":["e1"]}],"limitations":["Archived base/annex provision; verify regional and modal applicability, successor legislation, the correct annex version and current ADR/RID before applying. Repeated annex extracts are not independent legal duties.","Replacement characters, where present, reflect canonical archive extraction; consult readable original.","Research proposition rejected by Fable; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-cf621860-e31f-46ec-906e-2966b0bdd132

- inputSha256: `5fa7777056879f577f7898677e28136a108082de8fb2ddb7ac1a700e2718b661`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-93c9305fa485157711dcf44f (context), dangerous-goods-royal-decree-2009/p-d1decad2f0726a349dc29f0c (cited), dangerous-goods-royal-decree-2009/p-24531d00a08d286705c74e3e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cf621860-e31f-46ec-906e-2966b0bdd132","kind":"obligation","title":"Archived dangerous-goods annex: external supervision frequency","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d1decad2f0726a349dc29f0c","quote":"1.3. Het extern toezicht bestaat enerzijds uit steekproeven om de overeenstemming met het prototype te controleren, en anderzijds uit de supervisie over de interne inspectiedienst van de fabrikant. Dit toezicht vindt minstens ��n keer per jaar onaangekondigd plaats per vervaardigings-, reconstructie- of reconditioneringsatelier."}],"actor":{"text":"Recognised inspection institution and workshops subject to annex point 1.3.","evidenceIds":["e1"]},"action":{"text":"Provide external oversight of conformity and internal inspection arrangements.","evidenceIds":["e1"]},"timing":[{"text":"Unannounced at least annually per relevant workshop.","evidenceIds":["e1"]}],"limitations":["Archived base/annex provision; verify regional and modal applicability, successor legislation, the correct annex version and current ADR/RID before applying. Repeated annex extracts are not independent legal duties.","Replacement characters, where present, reflect canonical archive extraction; consult readable original.","Research proposition rejected by Fable; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### dangerous-goods-royal-decree-2009 p-93c9305fa485157711dcf44f (context by lk-12f0c281-ed6b-45e9-801d-deef7709f0b8, lk-3b0bee40-9023-42bb-ada9-ae3ab3a61933, lk-cf621860-e31f-46ec-906e-2966b0bdd132)

```text
Art. 33.De Minister van Binnenlandse Zaken, de Minister van Financi�n en de Minister bevoegd voor het Vervoer te Land, zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Art. 33_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
BIJLAGE.
Art. N. Bijlage.
Preciseringen met betrekking tot de bepalingen van het RID en van het ADR.
1. TOEZICHT OP DE VERVAARDIGING, RECONSTRUCTIE OF RECONDITIONERING VAN VERPAKKINGEN, IBC'S EN GROTE VERPAKKINGEN
1.1. Het toezicht op de vervaardiging, reconstructie of reconditionering :
- van de door de hoofding van hoofdstukken 6.1 en 6.3 van het RID en van het ADR beoogde verpakkingen;
- van de door de hoofding van hoofdstuk 6.5 van het RID en van het ADR beoogde IBC's;
- van de door de hoofding van hoofdstuk 6.6 van het RID en van het ADR beoogde grote verpakkingen,
die van een in Belgi� afgeleverd UN-, RID/ADR- of reconditioneringskenmerk voorzien worden, bestaat uit de interne inspectie, uitgeoefend door de fabrikant, en het extern toezicht, uitgeoefend door een door de Minister erkende instelling.
1.2. De interne inspectie wordt in overeenstemming met de instructies van de gemachtigde van de Minister uitgevoerd en bestaat uit de initi�le controle, de fabricagecontrole, de eindcontrole en het optekenen van de resultaten.
1.2.1. Bij de initi�le controle, v��r de vervaardiging, reconstructie of reconditionering, moet men er zich van vergewissen dat de grondstof, de voorwerpen en de andere materialen die gaan gebruikt worden overeenstemmen met die welke bij de prototypekeuring gebruikt werden.
1.2.2. De fabricagecontrole bestaat uit :
- het testen van de vervaardigings-, reconstructie-, reconditionerings- en controle-installaties met verloren stalen bij het opstarten van de vervaardiging, reconstructie of reconditionering en telkens wanneer de uitrusting aangepast wordt;
- controles op het proces en op het eindproduct tijdens de vervaardiging, reconstructie of reconditionering.
1.2.3. Als eindcontrole worden de verpakkingen, IBC's of grote verpakkingen na de vervaardiging, reconstructie of reconditionering ge�nspecteerd. Iedere IBC en iedere grote verpakking moet afzonderlijk geschouwd worden voor hij in gebruik wordt genomen.
De dichtheidsbeproeving voorafgaand aan de ingebruikname van de IBC's wordt door de fabrikant verricht.
```

### dangerous-goods-royal-decree-2009 p-d1decad2f0726a349dc29f0c (cited by lk-12f0c281-ed6b-45e9-801d-deef7709f0b8, lk-cf621860-e31f-46ec-906e-2966b0bdd132)

```text
1.2.4. De resultaten van de interne inspectie worden opgetekend en blijven gedurende ten minste vijf jaar bewaard.
1.2.5. De interne inspectie moet door competent personeel uitgeoefend worden.
1.2.6. De fabrikant moet over de vereiste installaties beschikken om de interne inspectie uit te voeren.
1.3. Het extern toezicht bestaat enerzijds uit steekproeven om de overeenstemming met het prototype te controleren, en anderzijds uit de supervisie over de interne inspectiedienst van de fabrikant. Dit toezicht vindt minstens ��n keer per jaar onaangekondigd plaats per vervaardigings-, reconstructie- of reconditioneringsatelier.
1.4. Maatregelen in geval van tekortkoming
1.4.1. In het raam van de interne inspectie
Indien tekortkomingen t.o.v. het prototype worden vastgesteld moeten alle verpakkingen, IBC's of grote verpakkingen, die vervaardigd, gereconstrueerd of gereconditioneerd werden sinds de laatste controle waarbij de overeenstemming met het prototype werd vastgesteld, individueel gecontroleerd worden en het UN-, RID/ADR- of reconditioneringskenmerk wordt uitgewist op deze die de tekortkomingen vertonen. Op de verpakkingen, IBC's of grote verpakkingen die na het vaststellen van de tekortkomingen worden vervaardigd, gereconstrueerd of gereconditioneerd, mag het UN-, RID/ADR- of reconditioneringskenmerk pas weer aangebracht worden nadat de overeenstemming met het prototype opnieuw is aangetoond.
1.4.2. In het raam van het extern toezicht
Indien tekortkomingen ten opzichte van het prototype worden vastgesteld, gaat men te werk zoals aangegeven in punt 1.4.1 van onderhavige bijlage.
Indien blijkt dat de interne inspectie tekort schiet, eist de erkende instelling dat de fabrikant, reconstrueerder of reconditioneerder de in punt 1.2 van onderhavige bijlage vermelde instructies naleeft.
De erkende instelling brengt de Minister en zijn gemachtigde van de tekortkomingen op de hoogte.
De erkende instelling voert binnen de drie maanden steekproefsgewijs bijkomende testen uit.
Indien opnieuw dezelfde tekortkomingen vastgesteld worden,
- brengt de erkende instelling in voorkomend geval de Minister en zijn gemachtigde daarvan op de hoogte;
- trekt de Minister het UN-, RID/ADR- of reconditioneringskenmerk van de desbetreffende verpakking, IBC of grote verpakking in.
1.5. De kosten die het extern toezicht met zich meebrengt zijn ten laste van de aanvrager van het UN- of RID/ADR kenmerk of van de reconditioneerder.
Wanneer het extern toezicht zowel bij de gebruiker als bij de producent dient plaats te vinden, zijn de kosten die dit extern toezicht met zich brengt ten laste van de twee betrokkenen.
2. PERIODIEKE BEPROEVINGEN OP DE IBC'S
2.1. [1 Op de IBC's die van een UN-kenmerk voorzien zijn, worden de beproevingen en de inspecties overeenkomstig 6.5.4.4.1 b), 6.5.4.4.2 b) en 6.5.4.5.2 van het RID en van het ADR ofwel door een erkende instelling ofwel volgens de hieronder voorziene modaliteiten door de eigenaar of de houder van IBC's uitgevoerd.]1
2.2. Om de periodieke dichtheidsbeproevingen en de inspecties op IBC's te mogen uitvoeren, moet de eigenaar of de houder van IBC's voldoen aan de voorwaarden van 2.2 en de toelating van de gemachtigde van de Minister hebben gekregen.
```

### dangerous-goods-royal-decree-2009 p-24531d00a08d286705c74e3e (context by lk-12f0c281-ed6b-45e9-801d-deef7709f0b8, lk-cf621860-e31f-46ec-906e-2966b0bdd132)

```text
2.2.1. De eigenaar of de houder van IBC's moet houder zijn van ISO-certificatie van de reeks 9000 die verenigbaar is met de beoogde activiteit en die ten minste de productie of de verzending van gevaarlijke goederen dekt.
2.2.2. De eigenaar of de houder van IBC's moet gedekt zijn tegen elke schade die door de periodieke beproevingen of inspectie op IBC's wordt veroorzaakt.
2.2.3. De dienst die belast is met de periodieke keuringen en inspecties op IBC's moet onafhankelijk gestructureerd zijn van de commerci�le- en/of productieafdeling.
2.2.4. De eigenaar of de houder van IBC's moet over de geschikte uitrusting beschikken om de periodieke keuringen en inspecties op IBC's uit te voeren; in het bijzonder moeten de meetapparaten gekalibreerd zijn en hun precisie aangeven.
2.2.5. De persoon belast met de periodieke keuring en inspecties beschikt over een handleiding met de verschillende handelingen die tijdens deze keuringen moeten worden gerespecteerd. De persoon belast met de controle en de chef van de onderneming of zijn vertegenwoordiger ondertekenen en dateren een verklaring dat de richtlijnen werden gerespecteerd.
2.3. Een erkende instelling dient te controleren of aan de in 2.2 vermelde voorwaarden wordt voldaan en stelt van deze controle een rapport op.
2.4. De eigenaar of de houder van IBC's dient bij de gemachtigde van de Minister een dossier in dat de volgende elementen bevat :
- het rapport van de erkende instelling, bedoeld in 2.3;
- de naam en de identificatiegegevens van de persoon die verantwoordelijk is voor de periodieke keuringen en inspecties op de IBC's;
- een afbeelding van het gebruikte waarmerk.
Indien uit dit dossier blijkt dat aan alle voorwaarden van 2.2 is voldaan, geeft de gemachtigde van de Minister aan de eigenaar of de houder van IBC's de toelating om periodieke keuringen en inspecties op IBC's uit te voeren.
2.5. De periodieke keuringen en inspecties moeten overeenkomstig het RID of het ADR worden uitgevoerd.
De keuringsrapporten moeten ten minste volgende gegevens vermelden :
1� volgende identificatiegegevens van de IBC :
- naam en adres van de eigenaar;
- naam en adres van de fabrikant;
- constructienummer;
- datum van fabrikatie;
- het kenmerk overeenkomstig het RID of het ADR;
2� datum en plaats van de dichtheidskeuring, de toegepaste druk en het bekomen resultaat;
```

### dangerous-goods-royal-decree-2009 p-fe0a396468009bb39de215ff (context by lk-1b1b8c0b-fce1-43b0-a468-f07f264b2e95)

```text
Art. 24.[1 De in artikel 23, onder 1� en 2� genoemde personen kunnen bij de uitoefening van hun opdracht, inzonderheid een controle op de weg uitvoeren.
De in artikel 23, onder 3� genoemde personen kunnen, bij de uitoefening van hun opdracht, alle rollend of daartoe op de spoorweginfrastructuur bestemd materieel schouwen, zonder het spoorwegverkeer evenwel ernstig te storen.]1
----------
(1)<KB 2013-12-21/53, art. 17, 003; Inwerkingtreding : 01-02-2014>
Art. 24_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK VIII. - Documenten en vergoedingen
HOOFDSTUK VIII. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-95b7f18e20819c5924a6e2f7 (cited by lk-1b1b8c0b-fce1-43b0-a468-f07f264b2e95, lk-9b22d210-aeb7-4e4e-babb-3a929e9d9a95)

```text
Art. 25. Het keuringsdocument, voorgeschreven in paragraaf 9.1.3.1 van het ADR, wordt afgegeven door de erkende instellingen belast met de controle van de in het verkeer gebrachte voertuigen.
De keuringsdocumenten voorgeschreven in paragraaf 9.1.3.1 van het ADR stemmen overeen :
1� indien het uitsluitend binnenlands vervoer betreft, met het model dat in paragraaf 9.1.3.5 van het ADR gegeven wordt zonder de roze diagonaal;
2� indien het internationaal vervoer betreft, met het model dat in paragraaf 9.1.3.5 van het ADR gegeven wordt.
Indien voor een voertuig een keuringsdocument kan afgegeven worden of de geldigheidsduur van dit document verlengd kan worden, dient zulks onmiddellijk na de controle van het voertuig te geschieden.
Art. 25_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-7308e6b722532adde64902fc (cited by lk-1b1b8c0b-fce1-43b0-a468-f07f264b2e95, lk-9b22d210-aeb7-4e4e-babb-3a929e9d9a95)

```text
Art. 26.Het getuigschrift van de typegoedkeuring voorgeschreven in paragraaf 9.1.2.2 van het ADR wordt afgegeven door het [1 Directoraat-generaal Wegvervoer en Verkeersveiligheid]1 van de Federale Overheidsdienst Mobiliteit en Vervoer.
De kosten verbonden aan de keuringen die uitgevoerd worden door ambtenaren van het Directoraat-generaal Mobiliteit en Verkeersveiligheid (Dienst Voertuigen) evenals de retributies die worden ge�nd bij de afgifte van het getuigschrift van typegoedkeuring vallen ten laste van de aanvrager.
De retributies die door het Directoraat-generaal Mobiliteit en Verkeersveiligheid moeten worden ge�nd zijn als volgt vastgesteld :
1� 50 euro voor elk getuigschrift van typegoedkeuring of voor een uitbreiding ervan;
2� 12,5 euro voor een afschrift van een getuigschrift van typegoedkeuring.
----------
(1)<KB 2013-12-21/53, art. 18, 003; Inwerkingtreding : 01-02-2014>
Art. 26_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
Art. 26_VLAAMS_GEWEST.
Het getuigschrift van de typegoedkeuring voorgeschreven in paragraaf 9.1.2.2 van het ADR wordt afgegeven door het [2 Departement, vermeld in artikel 28, � 1, van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie]2.
De kosten verbonden aan de keuringen die uitgevoerd worden door ambtenaren van het Directoraat-generaal Mobiliteit en Verkeersveiligheid (Dienst Voertuigen) evenals de retributies die worden ge�nd bij de afgifte van het getuigschrift van typegoedkeuring vallen ten laste van de aanvrager.
De retributies die door het [2 het voormelde Departement]2 moeten worden ge�nd zijn als volgt vastgesteld :
1� 50 euro voor elk getuigschrift van typegoedkeuring of voor een uitbreiding ervan;
2� 12,5 euro voor een afschrift van een getuigschrift van typegoedkeuring.
----------
(1)<KB 2013-12-21/53, art. 18, 003; Inwerkingtreding : 01-02-2014>
(2)<BVR 2015-12-04/23, art. 45, 005; Inwerkingtreding : 23-01-2016>
HOOFDSTUK IX. - Overgangsbepalingen
```

### dangerous-goods-royal-decree-2009 p-43610a61a2fdbf902244602e (context by lk-37826276-e920-4e51-94a9-6d3b1341cd2e, lk-78eaecac-d5e8-4bc8-ac87-b578658131ef, lk-a3f6ad49-ff9b-4373-906b-a6e3a8bdf7ac)

```text
Art. 20. Indien, voor de vaste of afneembare tanks bestemd voor het vervoer over de weg van andere gevaarlijke goederen dan die van klasse 2, de resultaten van de nazichten of van de keuringen die door een erkende instelling op een tank worden uitgevoerd negatief zijn, brengt deze de gemachtigde van de Minister hiervan op de hoogte.
Wanneer de nazichten of de keuringen opnieuw plaatsvinden, dienen deze door dezelfde instelling te worden uitgevoerd.
Art. 20_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-416017f1609beaba3e506541 (cited by lk-37826276-e920-4e51-94a9-6d3b1341cd2e, lk-78eaecac-d5e8-4bc8-ac87-b578658131ef)

```text
Art. 21. De machtigingsaanvraag moet :
- gericht worden aan de Minister of zijn gemachtigde;
- een gedetailleerde opsomming van de goedkeuringen, homologaties, technische keuringen, beproevingen, controles, nazichten, inspecties, proeven, evaluaties en toezichten bevatten waarvoor de machtiging wordt aangevraagd;
- vergezeld zijn van :
- stukken waaruit blijkt dat de instelling voldoet aan de bepalingen opgenomen in artikel 18;
- een verklaring waarin de instelling zich ertoe verbindt te voldoen aan de bepalingen van artikelen 19 en 20;
- zo nodig, een kopij van de verslagen van de door de accreditatie-instelling uitgevoerde audits.
Er wordt verondersteld dat de instelling over voldoende technische bekwaamheid beschikt in het domein waarop de aanvraag betrekking heeft, wanneer de in artikel 18, � 2, vermelde accreditatie expliciet verwijst naar het toepassingsgebied van het huidig besluit of wanneer uit het voorwerp van deze accreditatie duidelijk blijkt dat de accreditatie dit toepassingsgebied dekt.
Art. 21_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-a9e9eaae81fc00e2aa9bbbac (context by lk-37826276-e920-4e51-94a9-6d3b1341cd2e, lk-78eaecac-d5e8-4bc8-ac87-b578658131ef)

```text
Art. 22. Indien een instelling :
- niet meer voldoet aan de in artikel 18 opgenomen voorwaarden, of
- artikel 19 of 20 niet naleeft, of
- de bepalingen van de bijlage van onderhavig besluit of de voorschriften van het RID of het ADR niet naleeft,
zal de Minister bij aangetekend schrijven de betrokken instelling op de hoogte brengen van de vastgestelde nalatigheden en haar verzoeken haar standpunt ter zake uiteen te zetten. Indien de betreffende instelling haar standpunt niet kenbaar maakt binnen de maand na de ontvangst van deze brief, of indien de gegeven uitleg de vaststelling van de nalatigheden niet weerlegt, wordt de machtiging door de Minister ingetrokken.
De Minister kan de machtiging intrekken indien, na een periode van drie jaar te rekenen vanaf de datum van machtiging blijkt dat de instelling geen enkele activiteit heeft uitgeoefend in het domein waarop de machtiging betrekking heeft of dat deze activiteiten verwaarloosbaar zijn.
Art. 22_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK VII. - Controles
HOOFDSTUK VII. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-15097b3bb1e21be7bd192913 (context by lk-3b0bee40-9023-42bb-ada9-ae3ab3a61933)

```text
Art. 31.In artikel 1 van het koninklijk besluit van 29 februari 2008 betreffende de aanduiding van ambtenaren belast met de uitvoering van en de controle op de wettelijke en reglementaire bepalingen inzake het vervoer van gevaarlijke goederen over de weg, worden de woorden " koninklijk besluit van 9 maart 2003 betreffende het vervoer van gevaarlijke goederen over de weg, met uitzondering van ontplofbare en radioactieve stoffen " vervangen door de woorden " koninklijk besluit van [28 juni 2009] betreffende het vervoer via de weg of per spoor van gevaarlijke stoffen, met uitzondering van ontplofbare en radioactieve stoffen ". <Erratum, B.St. 27-05-2011, Ed. 3, p. 31700>
Art. 31_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK XI. - Opheffingsbepalingen
HOOFDSTUK XI. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-f2358fcafc2d95c39b488de4 (cited by lk-3b0bee40-9023-42bb-ada9-ae3ab3a61933)

```text
Art. 32. Opgeheven worden :
1� het koninklijk besluit van 11 december 1998 inzake het vervoer van gevaarlijke goederen per spoor, met uitzondering van de radioactieve stoffen;
2� het koninklijk besluit van 9 maart 2003 betreffende het vervoer van gevaarlijke goederen over de weg, met uitzondering van ontplofbare en radioactieve stoffen.
Art. 32_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK XII. - Slotbepalingen
HOOFDSTUK XII. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-d631ed0d495f6858076b7ea0 (context by lk-66b6b989-f49e-417b-9638-6ab7eb597cdc, lk-6b944d97-9101-4808-9d6f-279a57e2ff05)

```text
Art. 17. De Minister erkent de instellingen die gemachtigd zijn om de goedkeuringen, homologaties, technische keuringen, beproevingen, controles, nazichten, inspecties, proeven, overeenstemmingsbeoordelingen uit te voeren en toezicht op de interne inspectiedienst uit te oefenen die in het RID en het ADR zijn voorgeschreven.
Art. 17_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-5c652b48b1a758614b20ee41 (cited by lk-66b6b989-f49e-417b-9638-6ab7eb597cdc, lk-6b944d97-9101-4808-9d6f-279a57e2ff05, lk-a3f6ad49-ff9b-4373-906b-a6e3a8bdf7ac)

```text
Art. 18. De erkende instellingen moeten :
- over de ervaring, uitrusting en het nodige personeel beschikken om de taak die hen wordt toegekend te verzekeren;
- beantwoorden aan de verplichtingen opgenomen in het RID of het ADR;
- een rechtspersoon zijn die een exploitatiezetel heeft in Belgi�.
Indien het RID of het ADR een accreditatie eist overeenkomstig een norm van de serie NBN-EN-45 000 of ISO-NBN-EN 17 000 tot bepaling van de algemene criteria inzake beproevingslaboratoria, inspectie- en certificatie-instellingen of aan de vereisten van gelijkwaardige normen of normalisatiedocumenten, moet de instelling geaccrediteerd worden overeenkomstig deze normen door het accreditatiesysteem dat opgericht werd in toepassing van de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling.
Art. 18_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-d5bb16d5b3a3ef3b79f33a92 (cited by lk-66b6b989-f49e-417b-9638-6ab7eb597cdc, lk-6b944d97-9101-4808-9d6f-279a57e2ff05, lk-a3f6ad49-ff9b-4373-906b-a6e3a8bdf7ac)

```text
Art. 19. De instellingen dienen de instructies na te leven die hen door de Minister of zijn gemachtigde worden gegeven.
De instellingen melden onverwijld aan de Minister of aan zijn gemachtigde :
- elke wijziging van de statuten van de instelling;
- elke wijziging van organisatorische of technische aard die de naleving van de machtigingsvoorwaarden kunnen be�nvloeden;
- elke intrekking of wijziging van de in artikel 18, tweede alinea bedoelde accreditatie;
- elke aanvraag tot uitbreiding van de in artikel 18, tweede alinea bedoelde accreditatie.
De instellingen dienen, op aanvraag van de Minister of van zijn gemachtigde, onverwijld alle informatie te verstrekken die betrekking heeft op de activiteiten en de werking van de instelling, of die van belang is voor het toezicht op de naleving van de bepalingen van dit besluit.
Art. 19_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-f65fd828eae2cd35fc62f10a (context by lk-9b22d210-aeb7-4e4e-babb-3a929e9d9a95)

```text
HOOFDSTUK IX. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-6b12832ab5eb6f850671ddf2 (context by lk-afb018db-b83d-44b9-b87a-bf7c7ba00d78)

```text
2.3. Een erkende instelling dient te controleren of aan de in 2.2 vermelde voorwaarden wordt voldaan en stelt van deze controle een rapport op.
2.4. De eigenaar of de houder van IBC's dient bij de gemachtigde van de Minister een dossier in dat de volgende elementen bevat :
- het rapport van de erkende instelling, bedoeld in 2.3;
- de naam en de identificatiegegevens van de persoon die verantwoordelijk is voor de periodieke keuringen en inspecties op de IBC's;
- een afbeelding van het gebruikte waarmerk.
Indien uit dit dossier blijkt dat aan alle voorwaarden van 2.2 is voldaan, geeft de gemachtigde van de Minister aan de eigenaar of de houder van IBC's de toelating om periodieke keuringen en inspecties op IBC's uit te voeren.
2.5. De periodieke keuringen en inspecties moeten overeenkomstig het RID of het ADR worden uitgevoerd.
De keuringsrapporten moeten ten minste volgende gegevens vermelden :
1� volgende identificatiegegevens van de IBC :
- naam en adres van de eigenaar;
- naam en adres van de fabrikant;
- constructienummer;
- datum van fabrikatie;
- het kenmerk overeenkomstig het RID of het ADR;
2� datum en plaats van de dichtheidskeuring, de toegepaste druk en het bekomen resultaat;
3� de inwendige en uitwendige staat van de IBC, de staat van zijn kenmerk en de werking van de dienstuitrusting;
4� de conclusie van het rapport, te weten of de IBC al dan niet overeenstemt met de voorschriften van het RID of het ADR;
5� de naam en de handtekening van de verantwoordelijke voor de keuring en de inspectie.
Indien de periodieke keuring voldoening geeft, brengt de eigenaar of houder van IBC's de datum aan, overeenkomstig het RID of het ADR, en zijn waarmerk.
De eigenaar of houder van de IBC houdt gedurende tenminste vijf jaar een register bij van de uitgevoerde keuringen en inspecties; dit register wordt ter beschikking gehouden van de erkende instelling.
```

### dangerous-goods-royal-decree-2009 p-9446543f63f186dd7122bcdd (cited by lk-afb018db-b83d-44b9-b87a-bf7c7ba00d78)

```text
2.6. Elke eigenaar of houder van IBC's die overeenkomstig punt 2.4 van onderhavige bijlage de toelating heeft gekregen om periodieke keuringen en inspecties op IBC's uit te voeren wordt ten minste ��n maal per jaar gecontroleerd door een erkende instelling.
Elke controle die tekortkomingen aan het licht brengt betreffende deze bepalingen, geeft aanleiding tot een nieuw bezoek door dezelfde erkende instelling binnen een periode van drie maand. Deze licht de gemachtigde van de Minister in.
Indien tijdens dit nieuw bezoek opnieuw tekortkomingen worden vastgesteld, licht de erkende instelling onmiddellijk de gemachtigde van de Minister in. Deze trekt de toelating in om de periodieke keuringen en inspecties op IBC's uit te voeren.
2.7. De kosten betreffende de controles uitgevoerd door de erkende instelling zijn ten laste van de eigenaar of de houder van IBC's.
3. BEPALINGEN VAN TOEPASSING OP TANKS
3.1. De constructie van de door hoofdstuk 6.8 en 6.10 van het RID en van het ADR beoogde tanks, waarvan het goedkeuringscertificaat in Belgi� wordt opgesteld, is onderworpen aan de hieronder voorziene modaliteiten.
3.1.1. Om te voldoen aan de eisen van 6.8.2.1.8 van het RID en van het ADR in verband met het vaststellen van de ongevoeligheid voor brosse breuk en voor barstverwekkende spanningscorrosie, dient het door de constructeur verstrekt certificaat ten minste overeen te stemmen met niveau 3.1 van de norm EN 10 204.
3.1.2. Voor elk tankprototype van tankvoertuigen moeten de erkende instellingen op basis van de berekeningen of van de uitgevoerde proeven garanderen dat de vasthechting van de tank aan het chassis beantwoordt aan de vereisten van 6.8.2.1.1 van het ADR. De constructeur van het chassis, [2 , verantwoordelijke voor de opbouw van de tank op het chassis,]2 of de invoerder ervan in Belgi�, moet bovendien schriftelijk verklaren dat de voorgenomen vasthechting de veiligheid van het chassis niet in gevaar brengt.
3.1.3. Bescherming tegen beschadiging van de tank
3.1.3.1. Bij vaste tanks en afneembare tanks, bestemd voor het vervoer van poedervormige of korrelvormige stoffen en gebouwd v��r 1 januari 1990, bezit de houder de in paragraaf 6.8.2.1.20 van het ADR beoogde bescherming indien aan de bepalingen van 3.1.3.1.1, 3.1.3.1.2 of 3.1.3.1.3 is voldaan, of indien gelijkaardige maatregelen werden getroffen.
3.1.3.1.1. De houder wordt op de twee zijkanten en op een hoogte, gelegen tussen zijn horizontale middellijn en zijn onderste helft, voorzien van een bescherming tegen zijdelingse schokken, die bestaat uit een profiel dat tenminste 25 mm buiten de uiterste omtrek van de houder uitsteekt. Indien deze bescherming vervaardigd is uit zacht staal of materiaal van een hogere weerstand, moet de traagheidsmodulus van de rechte doorsnede van dit profiel tenminste gelijk zijn aan 5 cm 3 waarbij de kracht horizontaal gericht is en loodrecht op de rijrichting. Indien materialen met een lagere weerstand worden gebruikt, moet de traagheidsmodulus evenredig met de rekgrenzen verhoogd worden. De bescherming tegen het omkantelen kan bestaan uit versterkingsringen, beschermkappen, of elementen in de dwarsrichting of in de langsrichting met een zodanig profiel dat in geval van omkanteling de uitrusting op het bovenste gedeelte van de houder niet beschadigd wordt.
3.1.3.1.2. Aan de twee zijkanten van de tank, daar waar deze het breedst is, worden aanvullende beschermingen aangebracht die voldoen aan de volgende eisen :
- voor zacht staal of materialen met hogere weerstand moet de totale dikte van tankwand en bescherming samen ten minste 6 mm bedragen; voor materialen met een lagere weerstand moet de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden;
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.1.3. Indien de houders dubbelwandig uitgevoerd zijn
- met vacu�m tussen beide wanden, moet de som van de dikten van de metalen buitenwand en van de houder tenminste gelijk zijn aan de minimale wanddikte, vastgesteld in randnummer 211127 (3) van het ADR van 1999; de wanddikte van de houder zelf mag niet lager zijn dan de minimale wanddikte, vastgesteld in randnummer 211127 (4) van het ADR van 1999;
- met een tussenlaag uit vaste stof van ten minste 50 mm dikte, moet de buitenste wand ten minste 0,5 mm dik zijn indien hij uit zacht staal vervaardigd is of ten minste 2 mm indien hij bestaat uit met glasvezels versterkte kunststof; als tussenlaag mag vast schuim worden gebruikt (dat een even groot absorbtievermogen van schokken heeft als bijvoorbeeld polyurethaanschuim); de buitenwand moet ten minste 1 mm dik zijn indien hij uit aluminium vervaardigd is.
3.1.3.2. Voor vaste tanks en afneembare tanks, bestemd voor het vervoer van poedervormige of korrelvormige stoffen en gebouwd vanaf 1 januari 1990, bezit de houder de in paragraaf 6.8.2.1.20 van het ADR beoogde bescherming indien aan de bepalingen van 3.1.3.2.1 of 3.1.3.2.2 is voldaan, of indien gelijkaardige maatregelen werden getroffen.
3.1.3.2.1. Aan de twee zijkanten van de tank, daar waar deze het breedst is, worden aanvullende beschermingen aangebracht die voldoen aan de volgende eisen :
- voor zacht staal moet de som van de wanddikte van de tank en van de dikte van de bescherming ten minste 5 mm bedragen; voor andere materialen moet :
```

### dangerous-goods-royal-decree-2009 p-ed7372eb9233426bcacd95f6 (context by lk-afb018db-b83d-44b9-b87a-bf7c7ba00d78)

```text
- de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden om de gelijkwaardige dikte te bekomen indien de tank in dienst gesteld werd voor 31 december 2002;
- met de paragrafen 6.8.2.1.18 en 6.8.2.1.19 van het ADR rekening gehouden worden indien de tank in dienst gesteld werd na 31 december 2002.
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.2.2. Er wordt voldaan aan 6.8.2.1.20 (b) van het ADR; wanneer van paragraaf 6.8.2.1.20 (b) 3 van het ADR gebruik gemaakt wordt, moet de buitenwand ten minste 1 mm dik zijn indien hij uit aluminium vervaardigd is.
3.1.4. Slingerschotten en tussenwanden
De slingerschotten en tussenwanden bezitten de in 6.8.2.1.22 van het ADR ge�iste gelijkwaardige stevigheid indien ze weerstaan aan een totale druk gelijk aan tweemaal het gewicht van de vloeistof, die in het vak of de afdeling van de tank wordt vervoerd. Deze druk wordt uniform op het ganse slingerschot of de ganse tussenwand uitgeoefend in de rijrichting van het voertuig alsook in tegengestelde richting. Hierbij wordt rekening gehouden met de eventuele doorstromingsopeningen.
3.1.5. Openen en sluiten van de opengaande bodem van de vacu�mtanks voor afvalstoffen (systeem met servobediening)
De in 6.10.3.5 van het RID en van het ADR voorziene bedieningsinrichting moet zo dicht mogelijk geplaatst worden tegen de opengaande bodem (maximum 1 meter van de opengaande bodem in de lengterichting) zonder dat hierbij de operator in gevaar wordt gebracht.
3.2. Uitrustingen van tanks van tankvoertuigen die gebruikt worden voor het vervoer van gevaarlijke goederen en waarvan het goedkeuringscertificaat in Belgi� wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.2.1. Alle uitrustingen moeten van een type zijn dat het voorwerp heeft uitgemaakt van een goedkeuring.
3.2.1.1. Deze goedkeuring wordt verleend door ��n der erkende instellingen bedoeld in artikel 17 van dit besluit nadat deze heeft nagegaan of dit uitrustingstype beantwoordt aan de bepalingen die er op van toepassing zijn.
3.2.1.2. Bij zijn aanvraag om goedkeuring voegt de leverancier van de uitrusting een technische documentatie en een attest van de fabrikant waaruit blijkt dat deze geschikt is voor de te vervoeren producten.
3.2.1.3. Elke beslissing tot afkeuren van een uitrustingstype moet met redenen omkleed zijn en betekend worden aan de gemachtigde van de Minister door de erkende instelling die de aanvraag tot goedkeuring heeft onderzocht.
3.2.1.4. De uitrustingen van de tanks, gebouwd vanaf 1 mei 1986, moeten gemakkelijk te identificeren zijn. Te dien einde dienen ze op duurzame wijze gemerkt te worden met tenminste :
- de naam of het zegel van de fabrikant;
- het type;
- de uiterst toegelaten werkingsvoorwaarden (druk, temperatuur,...).
Deze gegevens dienen leesbaar te zijn nadat de uitrusting gemonteerd is.
Ze mogen desnoods op een plaatje geplaatst worden dat aan corrosie weerstaat en dat op duurzame wijze op de uitrusting vastgehecht wordt (bij voorkeur met behulp van klinknageltjes).
3.2.1.5. De voorafgaande bepalingen van 3.2.1 zijn niet van toepassing :
```

