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
  "seconds": 14.2,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 }
]
```

## lk-15e82393-53b2-415a-a750-9630c41d047e

- inputSha256: `ab2b9806972baf950959be49284a4b6ec91228557657229254eb6afb810af843`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-901b7b3a0766f08a91da8e36 (context), dangerous-goods-royal-decree-2009/p-826fa182177189b5be79d432 (cited), dangerous-goods-royal-decree-2009/p-d631ed0d495f6858076b7ea0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-15e82393-53b2-415a-a750-9630c41d047e","kind":"obligation","title":"Base decree employee dangerous-goods training records","jurisdiction":"UNKNOWN","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-826fa182177189b5be79d432","quote":"De onderneming moet de opleidingsgeschiedenis van de werknemer zoals bepaald in paragrafen 1.3.3 en 1.10.2.4 van het RID en het ADR bijhouden gedurende een periode van minimum vijf jaar en ter beschikking houden van de werknemer en de bevoegde overheid."}],"actor":{"text":"Undertaking employing workers covered by the stated RID/ADR paragraphs.","evidenceIds":["e1"]},"action":{"text":"Retain employee training history for at least five years, available to the employee and competent authority.","evidenceIds":["e1"]},"timing":[{"text":"Minimum five years.","evidenceIds":["e1"]}],"limitations":["Archived base wording only; regional replacement/repeal provisions, competence, current ADR/RID, scope and exemptions require separate verification. Do not infer nationwide current applicability.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262

- inputSha256: `5aecf21129d4cddb1fd713f5415c9b5822a98673f99c4de64ee84be943e30e05`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context), dangerous-goods-royal-decree-2009/p-32b0234a62f79f82921db7d8 (cited), dangerous-goods-royal-decree-2009/p-3576dd0f9a8c05921afaa9f2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262","kind":"prohibition","title":"Base dangerous-goods decree prohibition and permission conditions","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-32b0234a62f79f82921db7d8","quote":"Met uitzondering van de afwijkingen in hoofdstuk IV, worden gevaarlijke goederen niet vervoerd wanneer dat is verboden door het RID of het ADR."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-32b0234a62f79f82921db7d8","quote":"Onverminderd de algemene regels inzake markttoegang of de algemeen toepasselijke regels op het vervoer van goederen, is de toestemming voor het vervoer van gevaarlijke goederen, onderworpen aan de naleving van de voorwaarden van het RID of het ADR en van de bepalingen opgenomen in dit besluit."}],"actor":{"text":"Transport participants within the scope of the base decree.","evidenceIds":["e1"]},"action":{"text":"Do not transport goods where prohibited by RID or ADR.","evidenceIds":["e1"]},"conditions":[{"text":"Permission is conditional on RID or ADR and decree requirements, without prejudice to general market access and freight rules.","evidenceIds":["e2"]}],"exceptions":[{"text":"Chapter IV derogations.","evidenceIds":["e1"]}],"limitations":["Base decree provision only. Verify regional competence, territorial versions including Brussels repeal markers, current ADR/RID, and any successor text before applying. Not an instruction for handling or transporting goods.","Research proposition reviewed by Opus against the saved texts, not validated; no executable rule. Empty claims do not establish absence of other conditions or exceptions."]}
```

## lk-1a88e102-5e13-46b9-984f-b47ceea2d92a

- inputSha256: `20fd60b7fcef24df1f2e79873ddc766afd1e437b05a157bf6c996e32f5c95302`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-aa7aa9fcd7e0706ae4dfb2ab (context), dangerous-goods-royal-decree-2009/p-7fcaf31f04180a26cedb3ea0 (cited), dangerous-goods-royal-decree-2009/p-9cc158736a084b65009435fe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1a88e102-5e13-46b9-984f-b47ceea2d92a","kind":"exception","title":"Base dangerous-goods decree exceptional individual authorisations","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7fcaf31f04180a26cedb3ea0","quote":"De gemachtigde van de Minister kan, bij wijze van uitzondering en mits de veiligheid niet in gevaar komt, individuele vergunningen verlenen voor transporten van gevaarlijke goederen op Belgisch grondgebied die krachtens dit besluit zijn verboden, of erin toestemmen dat deze transporten onder andere dan in dit besluit vastgestelde voorwaarden plaatsvinden, op voorwaarde dat deze transporten duidelijk zijn gedefinieerd en van tijdelijke aard zijn."}],"actor":{"text":"Minister's delegate.","evidenceIds":["e1"]},"action":{"text":"May exceptionally grant individual authorisations for otherwise prohibited or differently conditioned transport.","evidenceIds":["e1"]},"conditions":[{"text":"Safety must not be jeopardised; transports must be clearly defined and temporary. No general exemption is created.","evidenceIds":["e1"]}],"limitations":["Base decree provision only. Verify regional competence, territorial versions including Brussels repeal markers, current ADR/RID, and any successor text before applying. Not an instruction for handling or transporting goods.","Research proposition reviewed by Opus against the saved texts, not validated; no executable rule. Empty claims do not establish absence of other conditions or exceptions."]}
```

## lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0

- inputSha256: `4611a788ddd06ec9754dd5d9cf100d9326ba2f14593b97f68bbeb5e69a2d6410`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-a08e2b4e68504d56169e7821 (context), eu-ai-act-regulation-2024-1689/p-d8a0aac205b4891fba2c60e7 (cited), eu-ai-act-regulation-2024-1689/p-7aca8284f01699e612a0c91d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0","kind":"definition","title":"AI Act Annex III classification and significant-risk derogation","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"Naast de in lid 1 bedoelde AI-systemen met een hoog risico worden ook AI-systemen zoals bedoeld in bijlage III als AI-systeem met een hoog risico beschouwd."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"In afwijking van lid 2 wordt een in bijlage III bedoeld AI-systeem niet als AI-systeem met een hoog risico beschouwd wanneer het geen significant risico op schade voor de gezondheid, veiligheid of de grondrechten van natuurlijke personen inhoudt, onder meer doordat het de uitkomst van de besluitvorming niet wezenlijk beïnvloedt."}],"actor":{"text":"Actors assessing Annex III AI classification.","evidenceIds":["e1","e2"]},"action":{"text":"Annex III systems are high-risk under paragraph 2, subject to the paragraph 3 derogation and its further criteria.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Paragraph 3 addresses systems without significant risk of harm to health, safety or fundamental rights; the quoted passage is not the complete derogation. Consult remaining paragraph 3 text including profiling and paragraph 4 documentation.","evidenceIds":["e1","e2"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic Official Journal acts, amendment commencement and Article 113 application dates, role and complete classification provisions before applying. No classification of Flie is inferred.","Research proposition reviewed by Opus against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-78394054-3e98-4fb9-bac2-8d407293bf87

- inputSha256: `c209ad1e659be1db62e8b0397a24d7c69c279bd32f8947d3e7cbd5d04b9f75dc`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-7fcaf31f04180a26cedb3ea0 (context), dangerous-goods-royal-decree-2009/p-9cc158736a084b65009435fe (cited), dangerous-goods-royal-decree-2009/p-902c55377a3abdd389c36d8b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-78394054-3e98-4fb9-bac2-8d407293bf87","kind":"obligation","title":"Base decree derogation permit copy with transport document","jurisdiction":"UNKNOWN","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-9cc158736a084b65009435fe","quote":"Als een transport wordt verricht met toepassing van een afwijking die werd verleend overeenkomstig dit hoofdstuk dient een kopij van de toestemming tot afwijking bij het transportdocument te worden gevoegd."}],"actor":{"text":"Party carrying out a transport under an authorized chapter IV derogation.","evidenceIds":["e1"]},"action":{"text":"Attach a copy of the permission to the transport document.","evidenceIds":["e1"]},"limitations":["Archived base wording only; regional replacement/repeal provisions, competence, current ADR/RID, scope and exemptions require separate verification. Do not infer nationwide current applicability.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-9617c33c-aec5-4780-a530-76ea183da52f

- inputSha256: `0a16e7fdec963daf8df42b081dd74ef9fd92f983fce94ad640a03e171b30b889`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-d5bb16d5b3a3ef3b79f33a92 (context), dangerous-goods-royal-decree-2009/p-43610a61a2fdbf902244602e (cited), dangerous-goods-royal-decree-2009/p-416017f1609beaba3e506541 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9617c33c-aec5-4780-a530-76ea183da52f","kind":"obligation","title":"Base dangerous-goods decree tank inspection negative result notice and repeat inspection","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-43610a61a2fdbf902244602e","quote":"Indien, voor de vaste of afneembare tanks bestemd voor het vervoer over de weg van andere gevaarlijke goederen dan die van klasse 2, de resultaten van de nazichten of van de keuringen die door een erkende instelling op een tank worden uitgevoerd negatief zijn, brengt deze de gemachtigde van de Minister hiervan op de hoogte."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-43610a61a2fdbf902244602e","quote":"Wanneer de nazichten of de keuringen opnieuw plaatsvinden, dienen deze door dezelfde instelling te worden uitgevoerd."}],"actor":{"text":"Recognised inspection institution.","evidenceIds":["e1"]},"action":{"text":"Notify the minister's delegate of a negative inspection result within the specified scope.","evidenceIds":["e1"]},"conditions":[{"text":"Fixed or removable tanks for road transport of dangerous goods other than class 2.","evidenceIds":["e1"]},{"text":"Repeat inspections must be performed by the same institution.","evidenceIds":["e2"]}],"limitations":["Base decree provision only. Verify regional competence, territorial versions including Brussels repeal markers, current ADR/RID, and any successor text before applying. Not an instruction for handling or transporting goods.","Research proposition reviewed by Opus against the saved texts, not validated; no executable rule. Empty claims do not establish absence of other conditions or exceptions."]}
```

## lk-9a4707f0-0ed6-4566-92bf-43de1de3d48c

- inputSha256: `32f84b29857c37acfd5e460034037a5d1cdb3e9aa25b9455f08df3e39c234d04`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-2b18f60543d1034a7d6e9ee2 (context), dangerous-goods-royal-decree-2009/p-234c8989eceafbee81fcb853 (cited), dangerous-goods-royal-decree-2009/p-aa7aa9fcd7e0706ae4dfb2ab (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9a4707f0-0ed6-4566-92bf-43de1de3d48c","kind":"deadline","title":"Base decree derogation validity","jurisdiction":"UNKNOWN","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-234c8989eceafbee81fcb853","quote":"Afwijkingen uit hoofde van de artikelen 8 en 9 gelden voor een periode van maximum zes jaar vanaf de datum van toestemming. Deze datum wordt vastgesteld in het toestemmingsbesluit. Tenzij anders is vermeld, zijn afwijkingen geldig voor een periode van zes jaar."}],"actor":{"text":"Holders of derogations under articles 8 and 9.","evidenceIds":["e1"]},"action":{"text":"Derogations run for at most six years from the permission date, normally six years unless specified otherwise.","evidenceIds":["e1"]},"timing":[{"text":"From permission date fixed by decision.","evidenceIds":["e1"]}],"quantities":[{"text":"Maximum six years.","evidenceIds":["e1"]}],"limitations":["Archived base wording only; regional replacement/repeal provisions, competence, current ADR/RID, scope and exemptions require separate verification. Do not infer nationwide current applicability.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9

- inputSha256: `462e82ac1f7dcca8c3aa9cdf9db211d65b63c008b51c848ab62c758d5f365c30`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9","kind":"definition","title":"Base decree transport scope and handling activities","jurisdiction":"UNKNOWN","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"Tenzij uitdrukkelijk anders wordt bepaald, zijn de bepalingen van dit besluit zowel van toepassing op nationaal vervoer als op internationaal vervoer van gevaarlijke goederen over de weg of het spoor, met inbegrip van het laden en lossen, de overbrenging van of naar een andere vervoersmodaliteit en de noodzakelijke stops tijdens het vervoer."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :"},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;"},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"- dat volledig binnen een afgesloten gebied plaatsvindt."}],"actor":{"text":"National or international dangerous-goods transport by road or rail.","evidenceIds":["e1"]},"action":{"text":"Includes loading, unloading, transfer between transport modes and necessary stops.","evidenceIds":["e1"]},"exceptions":[{"text":"Expressly different provisions may apply.","evidenceIds":["e1"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by or under the responsibility of the armed forces, or to transport that takes place wholly within an enclosed area (art. 2, second paragraph).","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived base wording only; regional replacement/repeal provisions, competence, current ADR/RID, scope and exemptions require separate verification. Do not infer nationwide current applicability.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Review 2026-12-10 (Fable, against the saved texts): added the two exclusions of art. 2, second paragraph, from the cited passage, because the scope statement left them out. What counts as an enclosed area is not defined in the passage."]}
```

## lk-ecc3f7f8-290d-4268-9af6-9e8ccf735c4f

- inputSha256: `6f9d62ed5b68cd4e8e972ff7223e131d2a9220c4d2364f20d1dd72515e68914f`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-f0bf8f68d9a2de96645ee720 (context), eu-ai-act-regulation-2024-1689/p-656e652d721d92eb40fd8512 (cited), eu-ai-act-regulation-2024-1689/p-05c4f8219beb25e4e766c489 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ecc3f7f8-290d-4268-9af6-9e8ccf735c4f","kind":"deadline","title":"AI Act accelerated serious incident reporting periods","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Niettegenstaande lid 2 van dit artikel wordt bij een wijdverbreide inbreuk of een ernstig incident, zoals gedefinieerd in artikel 3, punt 49), b), de in lid 1 van dit artikel bedoelde melding onmiddellijk gedaan, doch uiterlijk twee dagen nadat de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van dat incident."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Niettegenstaande lid 2 wordt bij overlijden van een persoon de melding gedaan onmiddellijk nadat de aanbieder of de gebruiksverantwoordelijke een oorzakelijk verband heeft vastgesteld, of zodra hij of zij dit vermoedt, tussen het AI-systeem met een hoog risico en het ernstige incident, doch uiterlijk tien dagen na de datum waarop de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van het ernstige incident."}],"actor":{"text":"Providers reporting under article 73(1); awareness of the deployer is relevant where applicable.","evidenceIds":["e1"]},"action":{"text":"Apply the accelerated reporting deadlines to the specified incidents.","evidenceIds":["e1","e2"]},"timing":[{"text":"Widespread infringement or article 3(49)(b) incident: immediately, no later than two days after awareness.","evidenceIds":["e1"]},{"text":"Death: immediately upon establishing or suspecting a causal link, no later than ten days after awareness.","evidenceIds":["e2"]}],"limitations":["Archived consolidated text of 27 July 2026; verify articles 2, 3, 6, 113, annexes, authentic amendments and role-specific applicability. No classification of Flie as a high-risk AI system is inferred.","Research proposition reviewed by Opus against the saved texts, not validated; empty claim lists are not proof that no additional conditions or exceptions exist."]}
```

## lk-f29c3e69-d28c-4803-bc26-3ba87548b12d

- inputSha256: `f57e6751be3ff5574258ea0bd30273f4059e9cb78f75da1a36b5b4633f5a4986`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-a08e2b4e68504d56169e7821 (context), eu-ai-act-regulation-2024-1689/p-d8a0aac205b4891fba2c60e7 (cited), eu-ai-act-regulation-2024-1689/p-7aca8284f01699e612a0c91d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f29c3e69-d28c-4803-bc26-3ba87548b12d","kind":"definition","title":"AI Act Article 6(1): two cumulative conditions for product-related high risk","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"Ongeacht of een AI-systeem los van in de punten a) en b) bedoelde producten in de handel wordt gebracht of in gebruik wordt gesteld, wordt een AI-systeem als AI-systeem met een hoog risico beschouwd wanneer aan beide van de volgende voorwaarden is voldaan:"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"het AI-systeem is bedoeld om te worden gebruikt als veiligheidscomponent van een product of het AI-systeem is zelf een product dat valt onder de in bijlage I opgenomen harmonisatiewetgeving van de Unie;"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"voor het product waarvan het AI-systeem de veiligheidscomponent op grond van punt a) vormt of voor het AI-systeem als product zelf moet een conformiteits-beoordeling door een derde partij worden uitgevoerd met het oog op het in de handel brengen of in gebruik stellen van dat product op grond van de in bijlage I opgenomen harmonisatiewetgeving van de Unie."}],"actor":{"text":"Actors classifying product-related AI systems under Article 6(1).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Classify as high-risk under this route when both specified conditions are satisfied.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"AI system is an intended safety component of an Annex I product or itself an Annex I product; the relevant product requires third-party conformity assessment under Annex I legislation.","evidenceIds":["e1","e2","e3"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic Official Journal acts, amendment commencement and Article 113 application dates, role and complete classification provisions before applying. No classification of Flie is inferred.","Research proposition reviewed by Opus against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### dangerous-goods-royal-decree-2009 p-901b7b3a0766f08a91da8e36 (context by lk-15e82393-53b2-415a-a750-9630c41d047e)

```text
Art. 15. De lijsten met afwijkingen die werden toegestaan door de gemachtigde van de Minister op basis van de artikelen 8, 9 of 14 worden als uittreksel gepubliceerd in het Belgisch Staatsblad.
Art. 15_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK V. - Plichten van de betrokkenen
HOOFDSTUK V. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-826fa182177189b5be79d432 (cited by lk-15e82393-53b2-415a-a750-9630c41d047e)

```text
Art. 16.Het is de verzender, de commissionair-expediteur, de vervoerscommissionair, de vervoerder en de bestuurder van het voertuig verboden gevaarlijke goederen te laden, te vervoeren, te doen laden of te doen vervoeren indien het vervoer niet voldoet aan de bepalingen van het RID of het ADR en van dit besluit.
De eventuele commissionairs-expediteurs en de vervoerscommissionairs zijn onderworpen aan dezelfde verplichtingen als de verzender.
Wanneer de goederen bij de fabrikant of bij de handelaar zelf worden geladen, is deze eveneens onderworpen aan de voorschriften van paragraaf 1.4.2.1.1 van het RID en het ADR die op de verzender toepasselijk zijn.
De verzender moet zich ervan vergewissen dat het vervoerdocument aan de eisen van paragraaf 5.4.1. van het RID en het ADR beantwoordt.
[1 De onderneming moet de opleidingsgeschiedenis van de werknemer zoals bepaald in paragrafen 1.3.3 en 1.10.2.4 van het RID en het ADR bijhouden gedurende een periode van minimum vijf jaar en ter beschikking houden van de werknemer en de bevoegde overheid.]1
----------
(1)<KB 2012-02-17/02, art. 8, 002; Inwerkingtreding : 02-03-2012>
Art. 16_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK VI. - Erkenning van instellingen
HOOFDSTUK VI. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-d631ed0d495f6858076b7ea0 (context by lk-15e82393-53b2-415a-a750-9630c41d047e)

```text
Art. 17. De Minister erkent de instellingen die gemachtigd zijn om de goedkeuringen, homologaties, technische keuringen, beproevingen, controles, nazichten, inspecties, proeven, overeenstemmingsbeoordelingen uit te voeren en toezicht op de interne inspectiedienst uit te oefenen die in het RID en het ADR zijn voorgeschreven.
Art. 17_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-8cb819e0ac95dc04f85b4f63 (context by lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262, lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9)

```text
Art. 3. De Minister of de gemachtigde van de Minister kan voor het nationale en internationale vervoer van gevaarlijke goederen specifieke veiligheidsvoorschriften instellen met betrekking tot :
- het vervoer van gevaarlijke goederen met voertuigen of wagons, voor zover dit niet onder het toepassingsgebied van dit besluit valt;
- voor zover van toepassing, het gebruik van voorgeschreven routes, of het gebruik van voorgeschreven vormen van vervoer;
- specifieke voorschriften voor het vervoer van gevaarlijke goederen met personentreinen.
Deze beslissing wordt gemotiveerd en zowel aan de betrokken gewestregeringen, als aan de Europese Commissie meegedeeld.
Art. 3_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK II. - Algemene bepalingen
HOOFDSTUK II. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-32b0234a62f79f82921db7d8 (cited by lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262)

```text
Art. 4. Met uitzondering van de afwijkingen in hoofdstuk IV, worden gevaarlijke goederen niet vervoerd wanneer dat is verboden door het RID of het ADR.
Onverminderd de algemene regels inzake markttoegang of de algemeen toepasselijke regels op het vervoer van goederen, is de toestemming voor het vervoer van gevaarlijke goederen, onderworpen aan de naleving van de voorwaarden van het RID of het ADR en van de bepalingen opgenomen in dit besluit.
Art. 4_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK III. - Beperkingen
HOOFDSTUK III. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-3576dd0f9a8c05921afaa9f2 (context by lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262)

```text
Art. 5. Met het oog op de veiligheid van het vervoer kan de Minister, behalve wat constructievoorschriften betreft, strengere bepalingen instellen voor binnenlands vervoer van gevaarlijke goederen dat wordt verzekerd door voertuigen en wagons die in België zijn ingeschreven of in het verkeer zijn gebracht.
Wanneer de Minister of zijn gemachtigde na een ongeval of incident op Belgisch grondgebied van oordeel is dat de toepasselijke veiligheidsvoorschriften onvoldoende zijn gebleken om de gevaren van vervoer te beperken en er dringend maatregelen moeten worden genomen, brengt hij de Europese Commissie, tijdens de voorbereidingsfase, op de hoogte van de maatregelen die hij van plan is te nemen.
Art. 5_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-aa7aa9fcd7e0706ae4dfb2ab (context by lk-1a88e102-5e13-46b9-984f-b47ceea2d92a, lk-9a4707f0-0ed6-4566-92bf-43de1de3d48c)

```text
Art. 11. De gemachtigde van de Minister kan een overeenkomstig artikel 8 of 9 verleende afwijking uitbreiden, mits voorafgaand akkoord door de Europese Commissie.
Art. 11_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-7fcaf31f04180a26cedb3ea0 (cited by lk-1a88e102-5e13-46b9-984f-b47ceea2d92a, lk-78394054-3e98-4fb9-bac2-8d407293bf87)

```text
Art. 12. De gemachtigde van de Minister kan, bij wijze van uitzondering en mits de veiligheid niet in gevaar komt, individuele vergunningen verlenen voor transporten van gevaarlijke goederen op Belgisch grondgebied die krachtens dit besluit zijn verboden, of erin toestemmen dat deze transporten onder andere dan in dit besluit vastgestelde voorwaarden plaatsvinden, op voorwaarde dat deze transporten duidelijk zijn gedefinieerd en van tijdelijke aard zijn.
Art. 12_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-9cc158736a084b65009435fe (cited by lk-1a88e102-5e13-46b9-984f-b47ceea2d92a, lk-78394054-3e98-4fb9-bac2-8d407293bf87)

```text
Art. 13. Als een transport wordt verricht met toepassing van een afwijking die werd verleend overeenkomstig dit hoofdstuk dient een kopij van de toestemming tot afwijking bij het transportdocument te worden gevoegd.
Art. 13_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### eu-ai-act-regulation-2024-1689 p-a08e2b4e68504d56169e7821 (context by lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0, lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

```text
De bevoegde gerechtelijke instantie of onafhankelijke administratieve instantie, waarvan het besluit bindend is verleent de toestemming slechts wanneer zij op basis van objectief bewijs of duidelijke indicaties die aan haar zijn voorgelegd ervan overtuigd is dat het gebruik van het betreffende systeem voor biometrische identificatie op afstand in real time noodzakelijk is voor en evenredig is aan het bereiken van een van de in lid 1, eerste alinea, punt h), gespecificeerde doelstellingen, zoals genoemd in het verzoek en met name beperkt blijft tot wat strikt noodzakelijk is met betrekking tot de periode en de geografische en personele werkingssfeer. Bij haar beslissing over het verzoek houdt die instantie rekening met de in lid 2 bedoelde elementen. Een besluit dat nadelige rechtsgevolgen heeft voor een persoon mag niet uitsluitend worden genomen op basis van de output van het systeem voor biometrische identificatie op afstand in real time.
4.
Onverminderd lid 3 wordt elk gebruik van een systeem voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving gemeld bij de bevoegde markttoezichtautoriteit en de nationale gegevensbeschermingsautoriteit in overeenstemming met de in lid 5 bedoelde nationale regels. Die melding bevat ten minste de in lid 6 bepaalde informatie en bevat geen gevoelige operationele gegevens.
5.
Een lidstaat kan besluiten om te voorzien in de mogelijkheid om volledig of gedeeltelijk toestemming te verlenen voor het gebruik van systemen voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving binnen de grenzen en onder de voorwaarden van lid 1, eerste alinea, punt h), en de leden 2 en 3. De betrokken lidstaten leggen in hun nationale recht de noodzakelijke gedetailleerde regels vast voor het verzoek om en de afgifte en het gebruik van, evenals het toezicht en verslaglegging in verband met, de in lid 3 bedoelde vergunningen. In deze regels wordt ook gespecificeerd voor welke doelstellingen van lid 1, eerste alinea, punt h), en voor welke strafbare feiten als bedoeld in punt h), iii), daarvan de bevoegde autoriteiten deze systemen mogen gebruiken met het oog op de rechtshandhaving. De lidstaten stellen de Commissie uiterlijk dertig dagen na de vaststelling van die regels in kennis. De lidstaten kunnen in overeenstemming met het Unierecht restrictievere wetgeving inzake het gebruik van systemen voor biometrische identificatie op afstand invoeren.
6.
Nationale markttoezichtautoriteiten en nationale gegevensbeschermingsautoriteiten van lidstaten die op grond van lid 4 in kennis zijn gesteld van het gebruik van systemen voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving, dienen bij de Commissie jaarverslagen over dat gebruik in. Daartoe verstrekt de Commissie de lidstaten en de nationale markttoezicht- en gegevensbeschermingsautoriteiten een sjabloon, met informatie over het aantal besluiten dat is genomen door bevoegde gerechtelijke instanties of een onafhankelijke administratieve instantie, waarvan het besluit bindend is overeenkomstig lid 3, alsook het resultaat van die besluiten.
7.
De Commissie publiceert jaarverslagen over het gebruik van systemen voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving, op basis van geaggregeerde gegevens in de lidstaten op basis van de in lid 6 bedoelde jaarverslagen. Die jaarverslagen bevatten geen gevoelige operationele gegevens van de gerelateerde rechtshandhavingsactiviteiten.
8.
Dit artikel doet geen afbreuk aan de verbodsbepalingen die van toepassing zijn wanneer een AI-praktijk een inbreuk vormt op het Unierecht.
HOOFDSTUK III
AI-SYSTEMEN MET EEN HOOG RISICO
AFDELING 1
Classificatie van AI-systemen als AI-systemen met een hoog risico
```

### eu-ai-act-regulation-2024-1689 p-d8a0aac205b4891fba2c60e7 (cited by lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0, lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

```text
Artikel 6
Classificatieregels voor AI-systemen met een hoog risico
1.
Ongeacht of een AI-systeem los van in de punten a) en b) bedoelde producten in de handel wordt gebracht of in gebruik wordt gesteld, wordt een AI-systeem als AI-systeem met een hoog risico beschouwd wanneer aan beide van de volgende voorwaarden is voldaan:
a)
het AI-systeem is bedoeld om te worden gebruikt als veiligheidscomponent van een product of het AI-systeem is zelf een product dat valt onder de in bijlage I opgenomen harmonisatiewetgeving van de Unie;
b)
voor het product waarvan het AI-systeem de veiligheidscomponent op grond van punt a) vormt of voor het AI-systeem als product zelf moet een conformiteits-beoordeling door een derde partij worden uitgevoerd met het oog op het in de handel brengen of in gebruik stellen van dat product op grond van de in bijlage I opgenomen harmonisatiewetgeving van de Unie.
▼M1
1 bis.
Voor de toepassing van deze verordening, met inbegrip van lid 1 van dit artikel, worden AI-systemen die uitsluitend worden gebruikt voor niet-veiligheidsgerelateerde aspecten van bijstand aan gebruikers, optimalisering van de prestaties, efficiëntie van de dienstverlening, automatisering of gemak of kwaliteitscontrole, niet als veiligheidscomponenten aangemerkt.
1 ter.
Niettegenstaande lid 1 bis worden AI-systemen waarvan het falen of gebrekkig functioneren de gezondheid en veiligheid in gevaar zou brengen, beschouwd als veiligheidscomponenten.
1 quater.
Een product dat uitsluitend vanwege andere risico’s dan risico’s voor de gezondheid en veiligheid, met name risico’s in verband met de verdeling van het radiospectrum of elektromagnetische interferentie die geen gevolgen hebben voor de gezondheid en veiligheid, aan een conformiteitsbeoordeling door een derde partij moet worden onderworpen, wordt niet geacht aan de voorwaarde van lid 1, punt b), te voldoen.
▼B
2.
Naast de in lid 1 bedoelde AI-systemen met een hoog risico worden ook AI-systemen zoals bedoeld in bijlage III als AI-systeem met een hoog risico beschouwd.
3.
In afwijking van lid 2 wordt een in bijlage III bedoeld AI-systeem niet als AI-systeem met een hoog risico beschouwd wanneer het geen significant risico op schade voor de gezondheid, veiligheid of de grondrechten van natuurlijke personen inhoudt, onder meer doordat het de uitkomst van de besluitvorming niet wezenlijk beïnvloedt.
```

### eu-ai-act-regulation-2024-1689 p-7aca8284f01699e612a0c91d (context by lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0, lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

```text
De eerste alinea is van toepassing wanneer aan een van de volgende voorwaarden is voldaan:
a)
het AI-systeem is bedoeld om een beperkte procedurele taak uit te voeren;
b)
het AI-systeem is bedoeld om het resultaat van een eerder voltooide menselijke activiteit te verbeteren;
c)
het AI-systeem is bedoeld om besluitvormingspatronen of afwijkingen van eerdere besluitvormingspatronen op te sporen en is niet bedoeld om de eerder voltooide menselijke beoordeling zonder behoorlijke menselijke toetsing te vervangen of te beïnvloeden, of
d)
het AI-systeem is bedoeld om een voorbereidende taak uit te voeren voor een beoordeling die relevant is voor de in bijlage III vermelde gebruiksgevallen.
Niettegenstaande de eerste alinea wordt een in bijlage III bedoeld AI-systeem altijd als een AI-systeem met een hoog risico beschouwd indien het AI-systeem profilering van natuurlijke personen uitvoert.
4.
Een aanbieder die van mening is dat een in bijlage III bedoeld AI-systeem geen hoog risico inhoudt, documenteert zijn beoordeling voordat dat systeem in de handel wordt gebracht of in gebruik wordt gesteld. Die aanbieder is onderworpen aan de registratieverplichting van artikel 49, lid 2. Op verzoek van de nationale bevoegde autoriteiten verstrekt de aanbieder de documentatie van de beoordeling.
5.
De Commissie verstrekt na raadpleging van de Europese raad voor artificiële intelligentie (de „AI-board”) en uiterlijk op 2 februari 2026 richtsnoeren voor de praktische uitvoering van dit artikel in overeenstemming met artikel 96, samen met een uitgebreide lijst van praktische voorbeelden van gebruiksgevallen van AI-systemen met een hoog risico en zonder hoog risico.
6.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen om teneinde lid 3, tweede alinea, van dit artikel te wijzigen door nieuwe voorwaarden toe te voegen aan de daarin vastgelegde voorwaarden, of door hen te wijzigen, indien er concrete en betrouwbare bewijzen zijn voor het bestaan van AI-systemen die onder het toepassingsgebied van bijlage III vallen, maar die geen significant risico inhouden op schade voor de gezondheid, veiligheid of grondrechten van natuurlijke personen.
7.
De Commissie stelt overeenkomstig artikel 97 gedelegeerde handelingen vast om lid 3, tweede alinea, van dit artikel te wijzigen door de daarin vastgelegde voorwaarden te schrappen, indien er concrete en betrouwbare aanwijzingen zijn dat dit noodzakelijk is om het in deze verordening bepaalde niveau van bescherming van de gezondheid, de veiligheid en de grondrechten te behouden.
8.
Overeenkomstig de leden 6 en 7 van dit artikel vastgestelde wijzigingen van de in lid 3, tweede alinea, vastgelegde voorwaarden doen geen afbreuk aan het in deze verordening bepaalde algemene niveau van bescherming van de gezondheid, de veiligheid en de grondrechten, en zorgen voor samenhang met de op grond van artikel 7, lid 1, vastgestelde gedelegeerde handelingen en houdenrekening met markt- en technologische ontwikkelingen.
```

### dangerous-goods-royal-decree-2009 p-902c55377a3abdd389c36d8b (context by lk-78394054-3e98-4fb9-bac2-8d407293bf87)

```text
Art. 14. De tijdelijke afwijkingen die worden gesloten tussen België en één of meerdere lidstaten of verdragsluitende partijen overeenkomstig respectievelijk paragraaf 1.5.1 van het RID of het ADR zijn ook van toepassing op het nationaal vervoer.
Art. 14_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-d5bb16d5b3a3ef3b79f33a92 (context by lk-9617c33c-aec5-4780-a530-76ea183da52f)

```text
Art. 19. De instellingen dienen de instructies na te leven die hen door de Minister of zijn gemachtigde worden gegeven.
De instellingen melden onverwijld aan de Minister of aan zijn gemachtigde :
- elke wijziging van de statuten van de instelling;
- elke wijziging van organisatorische of technische aard die de naleving van de machtigingsvoorwaarden kunnen beïnvloeden;
- elke intrekking of wijziging van de in artikel 18, tweede alinea bedoelde accreditatie;
- elke aanvraag tot uitbreiding van de in artikel 18, tweede alinea bedoelde accreditatie.
De instellingen dienen, op aanvraag van de Minister of van zijn gemachtigde, onverwijld alle informatie te verstrekken die betrekking heeft op de activiteiten en de werking van de instelling, of die van belang is voor het toezicht op de naleving van de bepalingen van dit besluit.
Art. 19_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-43610a61a2fdbf902244602e (cited by lk-9617c33c-aec5-4780-a530-76ea183da52f)

```text
Art. 20. Indien, voor de vaste of afneembare tanks bestemd voor het vervoer over de weg van andere gevaarlijke goederen dan die van klasse 2, de resultaten van de nazichten of van de keuringen die door een erkende instelling op een tank worden uitgevoerd negatief zijn, brengt deze de gemachtigde van de Minister hiervan op de hoogte.
Wanneer de nazichten of de keuringen opnieuw plaatsvinden, dienen deze door dezelfde instelling te worden uitgevoerd.
Art. 20_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-416017f1609beaba3e506541 (context by lk-9617c33c-aec5-4780-a530-76ea183da52f)

```text
Art. 21. De machtigingsaanvraag moet :
- gericht worden aan de Minister of zijn gemachtigde;
- een gedetailleerde opsomming van de goedkeuringen, homologaties, technische keuringen, beproevingen, controles, nazichten, inspecties, proeven, evaluaties en toezichten bevatten waarvoor de machtiging wordt aangevraagd;
- vergezeld zijn van :
- stukken waaruit blijkt dat de instelling voldoet aan de bepalingen opgenomen in artikel 18;
- een verklaring waarin de instelling zich ertoe verbindt te voldoen aan de bepalingen van artikelen 19 en 20;
- zo nodig, een kopij van de verslagen van de door de accreditatie-instelling uitgevoerde audits.
Er wordt verondersteld dat de instelling over voldoende technische bekwaamheid beschikt in het domein waarop de aanvraag betrekking heeft, wanneer de in artikel 18, § 2, vermelde accreditatie expliciet verwijst naar het toepassingsgebied van het huidig besluit of wanneer uit het voorwerp van deze accreditatie duidelijk blijkt dat de accreditatie dit toepassingsgebied dekt.
Art. 21_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-2b18f60543d1034a7d6e9ee2 (context by lk-9a4707f0-0ed6-4566-92bf-43de1de3d48c)

```text
Art. 9. Op voorwaarde dat de veiligheid niet in het gedrang komt en op voorwaarde dat de Europese Commissie voorafgaand zijn akkoord verleent, kan de gemachtigde van de Minister voor het nationaal vervoer afwijkingen van het bepaalde in het RID of het ADR toestaan geval van :
- plaatselijk vervoer van gevaarlijke goederen over een korte afstand, of;
- plaatselijk vervoer per spoor op specifieke trajecten die deel uitmaken van een welbepaald industrieel proces en onder duidelijke omschreven voorwaarden streng gecontroleerd wordt.
Art. 9_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-234c8989eceafbee81fcb853 (cited by lk-9a4707f0-0ed6-4566-92bf-43de1de3d48c)

```text
Art. 10. Afwijkingen uit hoofde van de artikelen 8 en 9 gelden voor een periode van maximum zes jaar vanaf de datum van toestemming. Deze datum wordt vastgesteld in het toestemmingsbesluit. Tenzij anders is vermeld, zijn afwijkingen geldig voor een periode van zes jaar.
Afwijkingen worden zonder discriminatie toegepast.
Art. 10_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-a1dbf4944843b308df60975e (context by lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9)

```text
(5)<BVR 2017-12-01/07, art. 2, 010; Inwerkingtreding : 18-12-2017>
(6)<BVR 2018-06-22/03, art. 2, 011; Inwerkingtreding : 03-07-2018>
(7)<BVR 2019-06-07/17, art. 6, 015; Inwerkingtreding : 29-09-2019>
(8)<BVR 2021-06-04/17, art. 3, 016; Inwerkingtreding : 04-07-2021>
(9)<BVR 2023-06-02/03, art. 2, 019; Inwerkingtreding : 07-07-2023>
(10)<BVR 2025-06-20/01, art. 4, 021; Inwerkingtreding : 05-07-2025>
Art. 1_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
<Opgeheven bij BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-496b504088b9721cfc25943c (cited by lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9)

```text
Art. 2. Tenzij uitdrukkelijk anders wordt bepaald, zijn de bepalingen van dit besluit zowel van toepassing op nationaal vervoer als op internationaal vervoer van gevaarlijke goederen over de weg of het spoor, met inbegrip van het laden en lossen, de overbrenging van of naar een andere vervoersmodaliteit en de noodzakelijke stops tijdens het vervoer.
De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :
- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;
- dat volledig binnen een afgesloten gebied plaatsvindt.
De bijlage bij dit besluit voorziet bepalingen inzake :
- de bouw en periodieke keuring van houders;
- de bouw van tanks en voertuigen;
- de uitrusting van de voertuigen.
Art. 2_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### eu-ai-act-regulation-2024-1689 p-f0bf8f68d9a2de96645ee720 (context by lk-ecc3f7f8-290d-4268-9af6-9e8ccf735c4f)

```text
Artikel 72
Monitoring door aanbieders na het in de handel brengen en plan voor monitoring na het in de handel brengen voor AI-systemen met een hoog risico
1.
Aanbieders moeten een systeem voor monitoring na het in de handel brengen vaststellen en documenteren op een manier die evenredig is aan de aard van de AI-technologieën en de risico’s van het AI-systeem met een hoog risico.
2.
Het systeem voor monitoring na het in de handel brengen verzamelt, documenteert en analyseert actief en systematisch relevante data die door gebruiksverantwoordelijken kunnen zijn verstrekt of via andere bronnen kunnen zijn verzameld, over de prestaties van AI-systemen met een hoog risico gedurende hun hele levensduur, en die de aanbieder in staat stellen na te gaan of AI-systemen blijvend voldoen aan de in hoofdstuk III, afdeling 2, vermelde voorschriften. In voorkomend geval omvat de monitoring na het in de handel brengen een analyse van de interactie met andere AI-systemen. Deze verplichting geldt niet voor gevoelige operationele gegevens van gebruiksverantwoordelijken die rechtshandhavingsinstanties zijn.
▼M1
3.
Het systeem voor monitoring na het in de handel brengen, is gebaseerd op een plan voor monitoring na het in de handel brengen. Het plan voor monitoring na het in de handel brengen, maakt deel uit van de in bijlage IV bedoelde technische documentatie. De Commissie stelt uiterlijk op 2 september 2027 richtsnoeren vast, met inbegrip van een model, voor het plan voor monitoring na het in de handel brengen en houdt daarbij zoveel mogelijk rekening met het advies van de AI-board.
▼B
4.
Voor AI-systemen met een hoog risico die onder de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie vallen, hebben aanbieders, indien er krachtens die wetgeving reeds een systeem en een plan voor monitoring na het in de handel brengen zijn vastgesteld, ten behoeve van de consistentie, ter vermijding van doublures en om extra lasten tot een minimum te beperken, de keuze om de noodzakelijke in de leden 1, 2 en 3 beschreven elementen te integreren, met gebruikmaking van het in lid 3 bedoelde model, in systemen en plannen die reeds bestaan op grond van die wetgeving, mits dat een gelijkwaardig beschermingsniveau garandeert.
De eerste alinea van dit lid is ook van toepassing op in punt 5 van bijlage III bedoelde aI-systemen met een hoog risico die in de handel worden gebracht of in gebruik worden gesteld door financiële instellingen waarvoor krachtens het Unierecht inzake financiële diensten vereisten met betrekking tot hun interne governance, regelingen of processen gelden.
AFDELING 2
Delen van informatie over ernstige incidenten
```

### eu-ai-act-regulation-2024-1689 p-656e652d721d92eb40fd8512 (cited by lk-ecc3f7f8-290d-4268-9af6-9e8ccf735c4f)

```text
Artikel 73
Melding van ernstige incidenten
1.
Aanbieders van in de Unie in de handel gebrachte AI-systemen met een hoog risico melden ernstige incidenten bij de markttoezichtautoriteiten van de lidstaten waarin dat incident heeft plaatsgevonden.
2.
De in lid 1 bedoelde melding wordt gedaan onmiddellijk nadat de aanbieder een oorzakelijk verband tussen het AI-systeem en het ernstige incident of de redelijke waarschijnlijkheid van een dergelijk verband heeft vastgesteld en in ieder geval uiterlijk 15 dagen nadat de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van het ernstige incident.
Bij de in de eerste alinea bedoelde meldingstermijn wordt rekening gehouden met de ernst van het ernstige incident.
3.
Niettegenstaande lid 2 van dit artikel wordt bij een wijdverbreide inbreuk of een ernstig incident, zoals gedefinieerd in artikel 3, punt 49), b), de in lid 1 van dit artikel bedoelde melding onmiddellijk gedaan, doch uiterlijk twee dagen nadat de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van dat incident.
4.
Niettegenstaande lid 2 wordt bij overlijden van een persoon de melding gedaan onmiddellijk nadat de aanbieder of de gebruiksverantwoordelijke een oorzakelijk verband heeft vastgesteld, of zodra hij of zij dit vermoedt, tussen het AI-systeem met een hoog risico en het ernstige incident, doch uiterlijk tien dagen na de datum waarop de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van het ernstige incident.
5.
Indien dit nodig is om tijdige melding te waarborgen, kan de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke een eerste, onvolledige, melding doen die wordt gevolgd door een volledige melding.
6.
Na de melding van een ernstig incident op grond van lid 1 verricht de aanbieder onverwijld het nodige onderzoek in verband met het ernstige incident en het betrokken AI-systeem. Dit omvat een risicobeoordeling van het incident en corrigerende maatregelen.
De aanbieder werkt tijdens het in de eerste alinea genoemde onderzoek samen met de bevoegde autoriteiten en, in voorkomend geval, met de betrokken aangemelde instantie, en verricht geen onderzoek waarbij het AI-systeem wordt gewijzigd op een wijze die van invloed kan zijn op de latere evaluatie van de oorzaken van het incident, zonder de bevoegde autoriteiten daarvan vooraf in kennis te stellen.
7.
Na ontvangst van een melding met betrekking tot een ernstig incident als bedoeld in artikel 3, punt 49), c), stelt de betrokken markttoezichtautoriteit de in artikel 77, lid 1, bedoelde nationale overheidsinstanties of -organen in kennis. De Commissie ontwikkelt specifieke richtsnoeren om nakoming van de in lid 1 van dit artikel vermelde verplichtingen te vergemakkelijken. Die richtsnoeren worden uiterlijk op 2 augustus 2025 uitgevaardigd en worden regelmatig geëvalueerd.
8.
De markttoezichtautoriteit neemt passende maatregelen, zoals bedoeld in artikel 19 van Verordening (EU) 2019/1020, binnen zeven dagen na de datum waarop zij de in lid 1 van dit artikel bedoelde kennisgeving heeft ontvangen, en volgt de kennisgevingsprocedures waarin die verordening voorziet.
```

### eu-ai-act-regulation-2024-1689 p-05c4f8219beb25e4e766c489 (context by lk-ecc3f7f8-290d-4268-9af6-9e8ccf735c4f)

```text
9.
Voor in bijlage III vermelde AI-systemen met een hoog risico die in de handel zijn gebracht of in gebruik zijn gesteld door aanbieders die onderworpen zijn aan rechtsinstrumenten van de Unie met meldingsverplichtingen die gelijkwaardig zijn aan die van deze verordening, is de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), bedoelde incidenten.
▼C2
10.
Voor AI-systemen met een hoog risico die veiligheidscomponenten van apparaten zijn of zelf apparaten zijn die onder de Verordeningen (EU) 2017/745 en (EU) 2017/746 vallen, wordt de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), van de onderhavige verordening bedoelde incidenten, en wordt het incident gemeld bij de nationale bevoegde autoriteit die daartoe is aangewezen door de lidstaten waar dat incident zich heeft voorgedaan.
11.
De nationale bevoegde autoriteiten stellen de Commissie onmiddellijk in kennis van elk ernstig incident, ongeacht of zij al dan niet maatregelen hebben getroffen, overeenkomstig artikel 20 van Verordening (EU) 2019/1020.
▼B
AFDELING 3
Handhaving
```

