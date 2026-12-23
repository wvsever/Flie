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
  "seconds": 9.1,
  "detail": "run by the remote factory executor at 4e73c183c03252f467336842f1d97bca458ad78f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.8,
  "detail": "run by the remote factory executor at 4e73c183c03252f467336842f1d97bca458ad78f"
 }
]
```

## lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5

- inputSha256: `970d2a92dc370d2b49898283ce639fce132cfb59ae5687d535eab6e919d8fcbd`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-1f4fd8383f69e5caead85efd (context), flemish-vlarel-2010/p-1e03ca8c1abbf1919ae5aab1 (cited), flemish-vlarel-2010/p-1020ee5bc78e63a4e05c73a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5","kind":"reference","title":"VLAREL art. 58: supervision, administrative enforcement and safety measures follow chapters III, IV and VII of title XVI of the decree of 5 April 1995","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-1e03ca8c1abbf1919ae5aab1","versionStart":"2011-01-01","quote":"Voor dit besluit worden het toezicht en de bestuurlijke handhaving uitgeoefend en worden veiligheidsmaatregelen genomen volgens de regels, vermeld in de hoofdstukken III, IV en VII van titel XVI van het decreet Milieubeleid."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-1e03ca8c1abbf1919ae5aab1","versionStart":"2011-01-01","quote":"ART. 58. (vanaf 2011-01-01)"}],"actor":{"text":"The supervisors and enforcement authorities under title XVI of the decree of 5 April 1995 on environmental policy.","evidenceIds":["e1"]},"action":{"text":"Exercise supervision and administrative enforcement and take safety measures for VLAREL under chapters III, IV and VII of title XVI of that decree.","evidenceIds":["e1"]},"timing":[{"text":"The archived text of art. 58 is dated from 1 January 2011 and shows no end date.","evidenceIds":["e2"]}],"limitations":["How this reference works beside the Flemish enforcement framework decree of 14 July 2023 and the enforcement decree of 23 May 2025 was not verified and is UNKNOWN. Do not rely on this record alone for current powers or sanctions.","Read in the archived text of Codex Vlaanderen. The Official Gazette text and later amendments were not read.","Split on 23 December 2026 from lk-631d9121-aeec-4d2e-9507-653e896cea07; this record states only the enforcement rules that VLAREL art. 58 refers to.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-631d9121-aeec-4d2e-9507-653e896cea07","evidenceIds":["e1"],"note":"Atomic successor: the enforcement rules that VLAREL art. 58 refers to."}]}
```

## lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039

- inputSha256: `b13c3a76d59b219b68e91eed2cc6c53583a67a69982960ff79efb1b117ad45ce`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-24609967f83c1cfcca4b56ac (context), eu-reach-regulation-1907-2006/p-2c07e7517fbd8b506c025bb2 (cited), eu-reach-regulation-1907-2006/p-a3c7d6537782822f2fabb8b0 (cited), eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (context), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (cited), eu-reach-regulation-1907-2006/p-676667944185de7107e5e85a (context), eu-reach-regulation-1907-2006/p-e5d0a9e4b11877d83c9fb178 (context), eu-reach-regulation-1907-2006/p-c104dc3a25c3c7fa91c1b676 (cited), eu-reach-regulation-1907-2006/p-3322fd2f0a6771672b0a6645 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039","kind":"obligation","title":"REACH art. 31(1)(c): the supplier of a substance on the Candidate List for reasons other than points (a) and (b) provides a safety data sheet","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"De leverancier van een stof of ►M3 mengsel ◄ verstrekt de afnemer van de stof of het ►M3 mengsel ◄ een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"leverancier van een stof of een ►M3 mengsel ◄ ”: fabrikant, importeur, downstreamgebruiker of distributeur die een stof, als zodanig of in een ►M3 mengsel ◄ , of een ►M3 mengsel ◄ in de handel brengt;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"indien de stof om andere dan de onder a) en b) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"afnemer van een stof of een ►M3 mengsel ◄ ”: downstreamgebruiker of distributeur aan wie een stof of een ►M3 mengsel ◄ geleverd wordt;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a3c7d6537782822f2fabb8b0","quote":"Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c104dc3a25c3c7fa91c1b676","quote":"Een veiligheidsinformatieblad wordt gratis op papier of elektronisch verstrekt uiterlijk op de datum waarop de stof of het mengsel voor het eerst is geleverd."}],"actor":{"text":"The supplier of the substance: a manufacturer, importer, downstream user or distributor who places it on the market.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Provides the recipient of the substance with a safety data sheet drawn up in accordance with Annex II.","evidenceIds":["e1"]},"conditions":[{"text":"The substance is included in the list established under art. 59(1) for reasons other than those in art. 31(1)(a) and (b).","evidenceIds":["e3"]},{"text":"The recipient is a downstream user or distributor to whom the substance is supplied.","evidenceIds":["e4"]}],"exceptions":[{"text":"Under art. 31(4) the sheet need not be provided for dangerous substances or mixtures offered or sold to the general public with sufficient information to take the necessary protective measures, unless a downstream user or distributor asks for it. Whether a substance listed only on the ground of point (c) counts as \"dangerous\" for this exception is UNKNOWN.","evidenceIds":["e5"]}],"timing":[{"text":"Free of charge, on paper or electronically, at the latest on the date on which the substance is first supplied.","evidenceIds":["e6"]}],"limitations":["The Candidate List was not consulted. Whether a given substance is listed, and on what ground, must be checked in the current list.","Inclusion in the list is not the same as inclusion in Annex XIV (authorisation).","Point (c) concerns substances. Mixtures that contain a listed substance follow art. 31(3), which sets its own conditions.","Title IV does not apply to certain finished mixtures for the end user, such as medicines and cosmetic products (art. 2(6)). That exclusion concerns mixtures and is not an exemption for a substance supplied as such. Other limits of art. 2 were not examined.","Read in the archived Dutch consolidation of 22 June 2026. The Official Journal texts of the amending acts and later changes were not read.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-1b03d918-10ed-4611-b81c-40d385874420

- inputSha256: `737e464e440bb7bac8bde12267bdf8d9b48add9d9a1246c9534db9accd11b91e`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (cited), flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (cited), flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (context), flemish-vlarel-2010/p-838bfd55a70c736453870119 (context), flemish-vlarel-2010/p-79cff4229780f473ec515fbb (context), flemish-vlarel-2010/p-5e66257c3c50671a5a39ea76 (cited), flemish-vlarel-2010/p-40af349db8ce4902ccd16f5e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1b03d918-10ed-4611-b81c-40d385874420","kind":"reference","title":"VLAREL art. 55, § 1/1: the recognition of a laboratory under art. 6, 5°, a), for a subdomain of a package lapses when the minister no longer sets that subdomain","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-a2f55c5bc4aae5cbaf3e09c5","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-703c7f8145ff1a2b35f861e6","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"ART. 55. (vanaf 2025-01-01 tot 2026-12-31)"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5e66257c3c50671a5a39ea76","versionStart":"2027-01-01","quote":"De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister."}],"actor":{"text":"A laboratory recognised under VLAREL art. 6, 5°, a).","evidenceIds":["e1"]},"action":{"text":"Loses the recognition for a subdomain of a package by operation of law.","evidenceIds":["e1"]},"conditions":[{"text":"The subdomain is no longer set by the minister.","evidenceIds":["e1"]}],"timing":[{"text":"The quoted version is dated from 1 January 2025 to 31 December 2026. The version from 1 January 2027 has the same sentence.","evidenceIds":["e2","e3"]}],"limitations":["Read in the archived text of Codex Vlaanderen. The Official Gazette text and later amendments were not read.","The ministerial decisions that set the subdomains were not read.","The record does not show that any laboratory is recognised.","Split on 23 December 2026 from lk-7d67a560-96d0-4bf9-847d-2d2765587650; this record states only the lapse for a subdomain of a laboratory (§ 1/1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7d67a560-96d0-4bf9-847d-2d2765587650","evidenceIds":["e1"],"note":"Atomic successor: the lapse for a subdomain of a laboratory (§ 1/1)."}]}
```

## lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a

- inputSha256: `9757ac9b33bec6f07818548b682f81a8dc94318d45104832737eab0da69ab35e`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (context), flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (cited), flemish-vlarel-2010/p-f6c6164ef053fcbf5348a2cc (context), flemish-vlarel-2010/p-838bfd55a70c736453870119 (context), flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (cited), flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (context), flemish-vlarel-2010/p-92c93f871f810ae9ca235d5a (context), flemish-vlarel-2010/p-ee65ef8e6b5eb45aab9672b2 (cited), flemish-vlarel-2010/p-c59e8ec2abe1a2f8560d0dcb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a","kind":"obligation","title":"VLAREL art. 55, § 4: the competent division informs the person of the suspension or lapse of the recognition","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-90bb5697c77a526a3d608f02","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-703c7f8145ff1a2b35f861e6","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"ART. 55. (vanaf 2025-01-01 tot 2026-12-31)"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-ee65ef8e6b5eb45aab9672b2","versionStart":"2027-01-01","quote":"De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning."}],"actor":{"text":"The competent division.","evidenceIds":["e1"]},"action":{"text":"Informs the person of the suspension or the lapse by operation of law of the recognition.","evidenceIds":["e1"]},"timing":[{"text":"The quoted version is dated from 1 January 2025 to 31 December 2026. The version from 1 January 2027 has the same sentence.","evidenceIds":["e2","e3"]}],"limitations":["The paragraph states no period or form for the information, and does not make the lapse depend on it.","Read in the archived text of Codex Vlaanderen. The Official Gazette text and later amendments were not read.","Split on 23 December 2026 from lk-7d67a560-96d0-4bf9-847d-2d2765587650; this record states only the duty of the competent division to inform (§ 4).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7d67a560-96d0-4bf9-847d-2d2765587650","evidenceIds":["e1"],"note":"Atomic successor: the duty of the competent division to inform (§ 4)."}]}
```

## lk-222ce3e8-f84f-4828-a605-1d25d3ba313a

- inputSha256: `76782858eed15df428bcd0c849be567472038815858f5f30e594145ffdafb080`
- dependencyDigests: `{}`
- passages: rsz-withholding-overview/p-82748d2754e0597e53edb95b (context), rsz-withholding-overview/p-f4cb9a08f36715be585e07a5 (cited), rsz-withholding-overview/p-49530b685da9d5e9832473a1 (context), rsz-withholding-faq-invoice/p-7e97c5d518e9031e741e504a (cited), rsz-withholding-faq-invoice/p-39724ffff6e0abd8e3c59e11 (cited), rsz-withholding-faq-invoice/p-3facccfc250e8073957717a1 (context), rsz-withholding-faq-invoice/p-7cd56ef9fff3f91ac7a313ec (context), rsz-withholding-contractors-clients-notice/p-1625af96d7713c7c1d20f6bb (cited), rsz-withholding-contractors-clients-notice/p-f65e2c724b361ed10522c2c9 (cited), rsz-withholding-contractors-clients-notice/p-f95d6ca468b7c394cc827a0a (cited), rsz-withholding-contractors-clients-notice/p-3f90f29074a4579c24f04cf0 (cited), rsz-withholding-contractors-clients-notice/p-10a64382f6f0dd09f0c3f5fc (cited), rsz-withholding-contractors-clients-notice/p-faf430ac29c89365f6b2adfa (context), rsz-withholding-contractors-clients-notice/p-8d14f69d7037e52330230aff (context), rsz-withholding-contractors-clients-notice/p-835cea407a08e525d4611153 (context), social-security-act-1969/p-c50b6145b1048f05bb01948d (context), social-security-act-1969/p-e912ae67d2080c9e4ec2ce1c (cited), social-security-act-1969/p-a964831a4a1f524fc32f8353 (cited), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), rsz-withholding-contractors-clients-notice/p-5db32d1792ae9049d88c4cdb (context), programme-act-2023-12-22/p-23d186a4b7dc169a2794c7f9 (context), programme-act-2023-12-22/p-b42e1df68b467648f98073f6 (cited), programme-act-2023-12-22/p-79932ee0d71129741260fe12 (context), royal-decree-2007-12-27/p-5eb7ac79d1652da70fb81b89 (context), royal-decree-2007-12-27/p-e66fe06fdaeab2b70c6c0a6d (cited), royal-decree-2007-12-27/p-589fa99b71948c71da8ea551 (cited), royal-decree-2007-12-27/p-01d0268de2b5560e05ca3ee9 (cited), royal-decree-2007-12-27/p-c3c0428bd2f35442e56d5fdb (cited), royal-decree-2007-12-27/p-41af165001d1e59c1a43cf1a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-222ce3e8-f84f-4828-a605-1d25d3ba313a","kind":"definition","title":"Scope of invoice withholding: the works of art. 30bis, § 1, 1°, a) (VAT-decree works and ready-mix concrete), security and meat sectors; RSVZ part: the law reading and RSZ's narrower FAQ reading differ on ready-mix concrete","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-overview","passageId":"p-f4cb9a08f36715be585e07a5","quote":"werken in onroerende staat, met uitzondering van bepaalde activiteiten uit de land- , tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied;"},{"id":"e2","sourceId":"rsz-withholding-overview","passageId":"p-f4cb9a08f36715be585e07a5","quote":"de levering van stortklaar beton"},{"id":"e3","sourceId":"rsz-withholding-overview","passageId":"p-f4cb9a08f36715be585e07a5","quote":"werken die vallen onder het Paritair Comité voor de bewakings- en/of toezichtdiensten; en\nwerken in de vleessector."},{"id":"e4","sourceId":"rsz-withholding-overview","passageId":"p-f4cb9a08f36715be585e07a5","quote":"Art.30bis/ter van de wet van 27 juni 1969;"},{"id":"e5","sourceId":"rsz-withholding-faq-invoice","passageId":"p-39724ffff6e0abd8e3c59e11","quote":"Wat het begrip ‘sociale schuld’ in het sociale statuut der zelfstandigen betreft, geldt de verplichting alleen voor werken in onroerende staat"},{"id":"e6","sourceId":"rsz-withholding-faq-invoice","passageId":"p-7e97c5d518e9031e741e504a","quote":"Dit zijn ondernemingen die werkzaamheden verrichten in de sectoren bouw, bewaking, of verwerking van vlees."},{"id":"e7","sourceId":"rsz-withholding-overview","passageId":"p-f4cb9a08f36715be585e07a5","quote":"werken in de vleessector."},{"id":"e8","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-f65e2c724b361ed10522c2c9","quote":"belasting over de toegevoegde waarde (zie bijlage 1), hetzij elk onroerend werk."},{"id":"e9","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-f65e2c724b361ed10522c2c9","quote":"beschikking stelt, toch zijn ze als dusdanig niet het voorwerp van inhoudingen op facturen of van de"},{"id":"e10","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-f65e2c724b361ed10522c2c9","quote":"De levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje"},{"id":"e11","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-10a64382f6f0dd09f0c3f5fc","quote":"De levering van stortklaar beton als bedoeld in artikel 1, a, vijfde lid, achtentwintigste streepje"},{"id":"e12","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-10a64382f6f0dd09f0c3f5fc","quote":"33. landschapsverzorging."},{"id":"e13","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-3f90f29074a4579c24f04cf0","quote":"1. teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;"},{"id":"e14","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-1625af96d7713c7c1d20f6bb","quote":"zelfstandigen te integreren in het begrip ‘sociale schuld’ voor werken geviseerd door artikel 30bis van de Wet van"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"de werkzaamheden die zijn vermeld in artikel 20,"},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975"},{"id":"e17","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969"},{"id":"e18","sourceId":"social-security-act-1969","passageId":"p-a964831a4a1f524fc32f8353","quote":"de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte"},{"id":"e19","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon"},{"id":"e20","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft"},{"id":"e21","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft"},{"id":"e22","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-f95d6ca468b7c394cc827a0a","quote":"Artikel 30bis van de Wet van 27 juni 1969, zoals gewijzigd bij artikel 45 van de Wet houdende diverse bepalingen inzake sociale zaken van 21 december 2018"},{"id":"e23","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"},{"id":"e24","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-f95d6ca468b7c394cc827a0a","quote":"activiteiten en diensten beschreven in het koninklijk besluit van 7 november 1983"},{"id":"e25","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-f95d6ca468b7c394cc827a0a","quote":"het slachten van hoefdieren, gevogelte en konijnen"},{"id":"e26","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"Art. 65. In hoofdstuk II van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen wordt een artikel 15/1 ingevoegd, luidende:"},{"id":"e27","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"werken: de werkzaamheden bedoeld in artikel 30bis"},{"id":"e28","sourceId":"royal-decree-2007-12-27","passageId":"p-e66fe06fdaeab2b70c6c0a6d","quote":"Voor de sector van de bewakings- en/of toezichtsdiensten zijn de"},{"id":"e29","sourceId":"royal-decree-2007-12-27","passageId":"p-589fa99b71948c71da8ea551","quote":"benaming en van de bevoegdheid van het Paritair Comité voor de bewakings- en/of toezichtsdiensten"},{"id":"e30","sourceId":"royal-decree-2007-12-27","passageId":"p-01d0268de2b5560e05ca3ee9","quote":"Voor de vleessector zijnde"},{"id":"e31","sourceId":"royal-decree-2007-12-27","passageId":"p-01d0268de2b5560e05ca3ee9","quote":"1° Wat de uitsnijderijen betreft :"},{"id":"e32","sourceId":"royal-decree-2007-12-27","passageId":"p-c3c0428bd2f35442e56d5fdb","quote":"3° Wat het slachten van hoefdieren, gevogelte en konijnen betreft :"},{"id":"e33","sourceId":"royal-decree-2007-12-27","passageId":"p-c3c0428bd2f35442e56d5fdb","quote":"De activiteiten zoals in het eerste lid vermeld onder 1° tot en met 3° worden enkel beoogd indien deze"},{"id":"e34","sourceId":"royal-decree-2007-12-27","passageId":"p-c3c0428bd2f35442e56d5fdb","quote":"De activiteiten zoals in het eerste lid vermeld onder 1° tot en met 3° worden niet beoogd indien deze"},{"id":"e35","sourceId":"royal-decree-2007-12-27","passageId":"p-589fa99b71948c71da8ea551","quote":"(1)<KB 2013-07-17/22, art. 3, 005; Inwerkingtreding : 01-09-2013>"},{"id":"e36","sourceId":"royal-decree-2007-12-27","passageId":"p-c3c0428bd2f35442e56d5fdb","quote":"(1)<KB 2013-10-22/01, art. 2, 006; Inwerkingtreding : 01-11-2013>"}],"actor":{"text":"The scope below defines the works, not a sector test on the payer. The duty to withhold falls on a principal who pays part or all of the price to a contractor, and on a contractor who pays a subcontractor, where that payee has social debts at the moment of payment (art. 30bis, § 4). A natural person ordering the works exclusively for private purposes is outside art. 30bis (§ 10).","evidenceIds":["e19","e20","e21"]},"action":{"text":"Art. 30bis, § 1, 1°, a) of the Act of 27 June 1969 defines the covered works as the activities listed in art. 20, § 2 of VAT royal decree no. 1 of 29 December 1992 and the delivery of ready-mix concrete as defined in art. 1, a, fourth paragraph, 28th indent of the PC 124 royal decree of 4 March 1975, minus the 33 listed agricultural, horticultural and forestry activities. RSZ's guidance words this as works in immovable property plus ready-mix concrete. Art. 30ter, § 1, 1° leaves the activities of the security and meat sectors to the King, and the royal decree of 27 December 2007 defines them (the binding instrument): art. 1 for the sector of the security and/or surveillance services, namely the activities and services described in the royal decree of 7 November 1983 on the Joint Committee for those services (annotated as in force from 1 September 2013); art. 2 for the meat sector, namely, for cutting plants, meat preparations and meat products, and the slaughter of ungulates, poultry and rabbits, the listed activities from receipt of raw materials or live animals to storage and distribution. The same articles define the sectors for art. 53, first paragraph, 1°, b) of the Recovery Code (the tax part). RSZ's notice describes the same sectors and corroborates them as guidance.","evidenceIds":["e1","e2","e3","e7","e8","e10","e11","e15","e16","e24","e25","e28","e29","e30","e31","e32"]},"conditions":[{"text":"The guidance names art. 30bis/30ter of the Act of 27 June 1969 among the legal bases.","evidenceIds":["e4"]},{"text":"Guidance wording of the actor: RSZ's FAQ describes the undertakings concerned as those carrying out works in the sectors construction, security or meat processing; the Act itself ties the duties to the works, not to the payer's sector.","evidenceIds":["e6"]},{"text":"RSVZ part (self-employed social debts), reading of the legal instrument, which is the default: art. 15/1, § 1, 1° of royal decree no. 38 of 27 July 1967 defines 'works' as the works of art. 30bis, § 1, 1°, a) of the Act, which include the delivery of ready-mix concrete. On this reading the RSVZ part covers the same works as the social part (not the art. 30ter sectors and not the declared 'other works' of point b)). RSZ's notice likewise says the self-employed social debts are integrated for works covered by art. 30bis.","evidenceIds":["e17","e15","e16","e14","e26","e27"]},{"text":"RSVZ part, reading of RSZ's FAQ (guidance, a different reading): 'the obligation applies only to works in immovable property'. On that reading ready-mix concrete deliveries would be outside the RSVZ part. The two readings differ only on ready-mix concrete deliveries. Guidance does not change the default; the company's administrator decides which value the company applies, after consulting its own advisor, and it is the company's own unvalidated choice. Alternative reading of the FAQ sentence: it may instead contrast works in immovable property with the art. 30ter sectors (security, meat), which are not works in immovable property, rather than excluding ready-mix concrete; on that reading the FAQ and art. 15/1, § 1, 1° of royal decree no. 38 do not conflict. The guidance does not settle which reading is meant.","evidenceIds":["e5"]},{"text":"Meat sector (royal decree of 27 December 2007, art. 2, as amended): the listed activities are covered only when carried out in a slaughterhouse, cutting plant or business for meat preparations and/or meat products that must obtain an approval from the Federal Agency for the Safety of the Food Chain; they are not covered when carried out in an establishment that needs approval 1.1.3 (slaughter on farms).","evidenceIds":["e33","e34"]}],"exceptions":[{"text":"Certain agricultural, horticultural and forestry activities explicitly excluded from the scope: the 33 activities, from cultivation of cereals to landscape care, listed in art. 30bis, § 1, 1°, a) as amended by art. 45 of the Act of 21 December 2018 (in force 1 April 2019); RSZ's notice lists the same 33 and cites that amendment.","evidenceIds":["e1","e13","e12","e22","e23"]},{"text":"The 'other works' (works that must be the subject of a prior declaration under the Act of 4 August 1996) are brought in by art. 30bis, § 1, 1°, b) only 'for the application of §§ 7 to 9' (declaration of works), so the joint liability of § 3 and the withholding of § 4 do not reach them; RSZ's notice states the same (INSTRUCTION).","evidenceIds":["e9","e18"]}],"timing":[{"text":"Royal decree of 27 December 2007, art. 1 (security sector): annotated as inserted by royal decree 2013-07-17/22, in force from 1 September 2013; art. 2 (meat sector) is annotated as inserted by royal decree 2013-10-22/01, in force from 1 November 2013. The annotation is not itself the legal instrument.","evidenceIds":["e35","e36"]}],"limitations":["Initial review (Fable and Opus): the proposition first stated only the guidance reading of the RSVZ scope ('only works in immovable property'). It now gives the reading of the legal instrument as the default (art. 15/1, § 1, 1° of royal decree no. 38 via art. 30bis, § 1, 1°, a) of the Act, which includes ready-mix concrete delivery) and RSZ's FAQ as a separate, narrower guidance reading, both cited. The conflict affects Flie's behaviour only for ready-mix concrete deliveries; it is recorded once in the open-question register as row 62 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d with both readings and their sources. The in-force date and first withholding date of the RSVZ part (30 October 2026 per RSVZ guidance) are not restated here; see lk-67bbe499-47ca-4496-aae6-fbfbfd282967, whose title speaks of immovable works and may need the same qualification. lk-00e1de7f-38af-4bc4-ac94-4a86dfe96053 records the art. 30bis, § 1, 1°, a) definition.","RSZ's FAQ attributes its 'only works in immovable property' wording to the Act of 22/12/2023 amending royal decree no. 38. That Act is archived (programme-act-2023-12-22) and was read for this point: its art. 65 inserts art. 15/1 into royal decree no. 38 with the same definition, 'werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a)' (e26, e27), so the Act the FAQ names supports the default reading and not the narrower one. A search of the Act for 'onroerende staat' and 'stortklaar' found no provision limiting the RSVZ part to immovable works. If a later instrument narrows the RSVZ scope, the default changes only by that legal instrument, not by the FAQ; the open question is Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d (row 62).","Source is an archived RSZ guidance web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","RSZ's notice (`rsz-withholding-contractors-clients-notice`, INSTRUCTION, undated) gives the 33 excluded agricultural, horticultural and forestry activities, the description of 'works in immovable property' of art. 20, § 2 of VAT royal decree no. 1 (annex 1) and a practical list of 27 activities. The notice cites the ready-mix concrete definition once as art. 1, a, 'vierde lid' and once as 'vijfde lid', 28th indent, of the royal decree of 4 March 1975; that decree was not checked. The 33-item exclusion list in the notice was compared with art. 30bis, § 1, 1°, a) of the Act (archived, in force and future-law versions) and is identical; the Act and art. 53, 1°, a) of the Recovery Code say 'vierde lid', so the 'vijfde lid' in RSZ's overview page and the notice's section III is a discrepancy in guidance.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","Follow-up 2026-12-10: RSZ's notice was added as a second guidance source: immovable works by reference to art. 20, § 2 of VAT royal decree no. 1, the 33 excluded activities, ready-mix concrete, and a new exception for declared 'other works', which carry no withholding. The limitation that said the exclusion list was not available is corrected. The notice's internal 'vierde'/'vijfde lid' inconsistency for ready-mix concrete is noted; the Act's own text says 'vierde lid' (see above).","LR5 improvement 2026-12-10: the security and meat sectors of art. 30ter now rest on the royal decree of 27 December 2007, arts. 1 and 2 (royal-decree-2007-12-27, archived consolidation), with RSZ's notice kept as corroborating guidance; art. 1 is annotated as in force from 1 September 2013 and art. 2 from 1 November 2013 (amended from 1 July 2015 and 1 January 2020). The title covers the social part and, for the security and meat sectors, the tax part defined by the same articles; the definition of art. 53, first paragraph, 1°, a) of the Recovery Code for the other works is not cited as evidence here. The alternative reading of RSZ's FAQ sentence is added to the RSVZ conditions. This record stays one scope definition: the payer's withholding duties (art. 30bis, § 4; art. 30ter for its sectors; art. 15/1 of royal decree no. 38 for the RSVZ part, with its own trigger) are not restated or analysed here."]}
```

## lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65

- inputSha256: `dcf9461b26807093c53ef9fe4004b256be3f87e003202915756143981c1e0468`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (context), flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (cited), flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (cited), flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (context), flemish-vlarel-2010/p-838bfd55a70c736453870119 (context), flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (cited), flemish-vlarel-2010/p-5e66257c3c50671a5a39ea76 (context), flemish-vlarel-2010/p-40af349db8ce4902ccd16f5e (cited), flemish-vlarel-2010/p-92c93f871f810ae9ca235d5a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65","kind":"deadline","title":"VLAREL art. 55, § 2/1: recognition of certain experts and environmental coordinators lapses after two consecutive calendar years without the total continuing training (version until 31 December 2026)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen."},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-703c7f8145ff1a2b35f861e6","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"ART. 55. (vanaf 2025-01-01 tot 2026-12-31)"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-40af349db8ce4902ccd16f5e","versionStart":"2027-01-01","quote":"§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft."}],"actor":{"text":"An expert recognised under art. 6, 1°, c), d), e) or g), or an environmental coordinator recognised under art. 6, 3°, a).","evidenceIds":["e1"]},"action":{"text":"Loses the recognition if he has not followed the total number of hours of continuing training during two consecutive calendar years.","evidenceIds":["e1"]},"conditions":[{"text":"Before the recognition can be granted again, the person must follow the remaining hours of continuing training.","evidenceIds":["e2"]},{"text":"For environmental coordinators recognised on an application filed before 1 January 2016 or before 1 January 2000, certain special recognition conditions of art. 18 do not apply when they seek a new recognition. Chapters 9 and 13 remain applicable.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The recognition does not lapse if the competent division decides, on evidence that the person submits, that force majeure prevented the person from following the training or taking the test. The division then sets a new period.","evidenceIds":["e5","e6"]}],"timing":[{"text":"This wording applies from 1 January 2025 to 31 December 2026.","evidenceIds":["e7"]},{"text":"In the version from 1 January 2027, § 2/1 no longer names the environmental coordinator.","evidenceIds":["e8"]}],"quantities":[{"text":"Two consecutive calendar years.","evidenceIds":["e1"]}],"limitations":["The lapse for technicians, refrigeration technicians, airco-energy experts and flood-certificate experts follows other paragraphs and is not covered.","§ 3/0 is a separate exception for the case that none of the recognised persons can follow the training. It names other categories and is not covered.","Read in the archived text of Codex Vlaanderen. The Official Gazette text and later amendments were not read.","The record does not show that any expert is recognised.","Split on 23 December 2026 from lk-7d67a560-96d0-4bf9-847d-2d2765587650; this record states only the lapse after two years without the full continuing training (§ 2/1 with § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7d67a560-96d0-4bf9-847d-2d2765587650","evidenceIds":["e1"],"note":"Atomic successor: the lapse after two years without the full continuing training (§ 2/1 with § 3)."}]}
```

## lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b

- inputSha256: `6672938dcecd161d814827ff49ab5e0c735ae097805bb01eb3ca07f5194b7caa`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-24609967f83c1cfcca4b56ac (context), eu-reach-regulation-1907-2006/p-2c07e7517fbd8b506c025bb2 (cited), eu-reach-regulation-1907-2006/p-a3c7d6537782822f2fabb8b0 (cited), eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (context), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (cited), eu-reach-regulation-1907-2006/p-676667944185de7107e5e85a (context), eu-reach-regulation-1907-2006/p-e5d0a9e4b11877d83c9fb178 (context), eu-reach-regulation-1907-2006/p-c104dc3a25c3c7fa91c1b676 (cited), eu-reach-regulation-1907-2006/p-3322fd2f0a6771672b0a6645 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b","kind":"obligation","title":"REACH art. 31(1)(b): the supplier of a PBT or vPvB substance provides a safety data sheet","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"De leverancier van een stof of ►M3 mengsel ◄ verstrekt de afnemer van de stof of het ►M3 mengsel ◄ een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"leverancier van een stof of een ►M3 mengsel ◄ ”: fabrikant, importeur, downstreamgebruiker of distributeur die een stof, als zodanig of in een ►M3 mengsel ◄ , of een ►M3 mengsel ◄ in de handel brengt;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"indien de stof persistent, bioaccumulerend en toxisch, dan wel zeer persistent en sterk bioaccumulerend is volgens de criteria van bijlage XIII, of"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"afnemer van een stof of een ►M3 mengsel ◄ ”: downstreamgebruiker of distributeur aan wie een stof of een ►M3 mengsel ◄ geleverd wordt;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a3c7d6537782822f2fabb8b0","quote":"Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c104dc3a25c3c7fa91c1b676","quote":"Een veiligheidsinformatieblad wordt gratis op papier of elektronisch verstrekt uiterlijk op de datum waarop de stof of het mengsel voor het eerst is geleverd."}],"actor":{"text":"The supplier of the substance: a manufacturer, importer, downstream user or distributor who places it on the market.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Provides the recipient of the substance with a safety data sheet drawn up in accordance with Annex II.","evidenceIds":["e1"]},"conditions":[{"text":"The substance is persistent, bioaccumulative and toxic, or very persistent and very bioaccumulative, under the criteria of Annex XIII.","evidenceIds":["e3"]},{"text":"The recipient is a downstream user or distributor to whom the substance is supplied.","evidenceIds":["e4"]}],"exceptions":[{"text":"Under art. 31(4) the sheet need not be provided for dangerous substances or mixtures offered or sold to the general public with sufficient information to take the necessary protective measures, unless a downstream user or distributor asks for it. Whether a substance that meets only the criteria of point (b) counts as \"dangerous\" for this exception is UNKNOWN.","evidenceIds":["e5"]}],"timing":[{"text":"Free of charge, on paper or electronically, at the latest on the date on which the substance is first supplied.","evidenceIds":["e6"]}],"limitations":["Annex XIII was not examined for this record. Whether a given substance meets the criteria must be determined separately.","Point (b) concerns substances. Mixtures follow art. 31(1)(a) and 31(3), which set their own conditions.","Title IV does not apply to certain finished mixtures for the end user, such as medicines and cosmetic products (art. 2(6)). That exclusion concerns mixtures and is not an exemption for a substance supplied as such. Other limits of art. 2 were not examined.","Read in the archived Dutch consolidation of 22 June 2026. The Official Journal texts of the amending acts and later changes were not read.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad

- inputSha256: `4706e0efa629a6df8159f1a4617bf8e5da9c588d425f1d5e86ce327e8bd1696d`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-2fa7ce98a7e12b02d507e30e (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-6613a4be49ceb79993dc5fac (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-d28623f96ffa02d76d29b474 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-6648b13f702164d72174f466 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-c5b80920468211aba5e8cc14 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-59659a2e4b5cd14d5a6e1bd4 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-9821ac0879adc3b2676e99bd (context), flemish-vlarel-2010/p-e00d196c29741582874d3a6e (context), flemish-vlarel-2010/p-83cc2f4d52fb3f634ae36861 (cited), flemish-vlarel-2010/p-d952434149ff1c8eae488079 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad","kind":"reference","title":"Enforcement decree of 23 May 2025, art. 16: failure to meet the listed VLAREL obligations, such as signing documents and the recognition statement of a laboratory, is an infringement","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-6613a4be49ceb79993dc5fac","versionStart":"2026-11-03","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu (VLAREL), wordt beschouwd als een inbreuk:"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-6613a4be49ceb79993dc5fac","versionStart":"2026-11-03","quote":"34, §4, tweede zin | Die attesten, vaststellingen, verslagen en andere documenten worden ondertekend door de erkende persoon."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-c5b80920468211aba5e8cc14","versionStart":"2026-11-03","quote":"49, eerste zin | Op de verslagen en andere documenten die afgeleverd worden door een erkend laboratorium, wordt een erkenningslogo aangebracht en wordt duidelijk vermeld voor welke uitgevoerde monsternemingen, metingen, beproevingen en analyses het laboratorium erkend is en voor welke niet."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-4c9897f575ba170c8670cff4","versionStart":"2026-04-01","quote":"2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-83cc2f4d52fb3f634ae36861","versionStart":"2011-01-01","quote":"Aan hetzelfde besluit wordt een bijlage XXII toegevoegd, die als bijlage 11 bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-6613a4be49ceb79993dc5fac","versionStart":"2026-11-03","quote":"ART 16. (vanaf 2026-11-03)"}],"actor":{"text":"A recognised person or recognised laboratory on which VLAREL places one of the listed obligations.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Commits an infringement by not meeting a VLAREL obligation listed in art. 16 of the enforcement decree of 23 May 2025.","evidenceIds":["e1"]},"conditions":[{"text":"Listed is that the recognised person signs the certificates, findings, reports and other documents (VLAREL art. 34, § 4, second sentence).","evidenceIds":["e2"]},{"text":"Listed is that reports and other documents of a recognised laboratory carry a recognition logo and state clearly for which samplings, measurements, tests and analyses it is recognised and for which not (VLAREL art. 49, first sentence).","evidenceIds":["e3"]}],"timing":[{"text":"The decree of 12 December 2008, whose annex XXII held the earlier list, is repealed by art. 20, 2°, in the version from 1 April 2026.","evidenceIds":["e4","e5"]},{"text":"The version of art. 16 quoted here is dated from 3 November 2026.","evidenceIds":["e6"]}],"limitations":["The two obligations are examples. Art. 16 lists many others, which are not restated here.","The earlier list in annex XXII, added from 1 January 2011, did not mention the recognition logo. Its text is kept in the split record.","Sanctions and the procedure are not covered.","The obligation rests on the recognised person or laboratory, not on a company that hires it.","Read in the archived text of Codex Vlaanderen. The Official Gazette text and later amendments were not read.","Split on 23 December 2026 from lk-631d9121-aeec-4d2e-9507-653e896cea07; this record states only the current list of VLAREL obligations whose breach is an infringement.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-631d9121-aeec-4d2e-9507-653e896cea07","evidenceIds":["e1"],"note":"Atomic successor: the current list of VLAREL obligations whose breach is an infringement."}]}
```

## lk-ee1f8484-bc59-401a-bf68-71aac119f223

- inputSha256: `71f87df0cc9f0c432547655895b33f843a18a1fe51ca90cd18923e5418ee4c20`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (context), flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (cited), flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (context), flemish-vlarel-2010/p-838bfd55a70c736453870119 (context), flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (cited), flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (context), flemish-vlarel-2010/p-40af349db8ce4902ccd16f5e (context), flemish-vlarel-2010/p-92c93f871f810ae9ca235d5a (cited), flemish-vlarel-2010/p-ee65ef8e6b5eb45aab9672b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee1f8484-bc59-401a-bf68-71aac119f223","kind":"deadline","title":"VLAREL art. 55, § 3/1: the recognition of a soil remediation expert lapses after ninety consecutive days without a person with the required signing authority","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-703c7f8145ff1a2b35f861e6","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"ART. 55. (vanaf 2025-01-01 tot 2026-12-31)"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-92c93f871f810ae9ca235d5a","versionStart":"2027-01-01","quote":"§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :"}],"actor":{"text":"A soil remediation expert of type 1 or type 2 recognised under art. 6, 6°.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Loses the recognition by operation of law.","evidenceIds":["e1"]},"conditions":[{"text":"Type 1: for ninety consecutive days the expert has no person with an individual signing authority under art. 53/4, § 2, first subparagraph.","evidenceIds":["e2"]},{"text":"Type 2: the same period without a person with an individual signing authority under art. 53/4, § 2, second subparagraph.","evidenceIds":["e3"]}],"timing":[{"text":"The quoted version is dated from 1 January 2025 to 31 December 2026. The version from 1 January 2027 has the same rule.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Ninety consecutive days.","evidenceIds":["e2","e3"]}],"limitations":["The exception for force majeure in § 3 concerns training and tests and does not mention this ground.","Art. 53/4 was not examined for this record.","Read in the archived text of Codex Vlaanderen. The Official Gazette text and later amendments were not read.","The record does not show that any expert is recognised.","Split on 23 December 2026 from lk-7d67a560-96d0-4bf9-847d-2d2765587650; this record states only the lapse for soil remediation experts (§ 3/1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7d67a560-96d0-4bf9-847d-2d2765587650","evidenceIds":["e1"],"note":"Atomic successor: the lapse for soil remediation experts (§ 3/1)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarel-2010 p-1f4fd8383f69e5caead85efd (context by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
§ 2. De eisen die gesteld worden aan het gebruik van uitrusting en materiaal zijn niet van toepassing op dienstverrichters die gevestigd zijn in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, als de goede kwaliteit van de uit te voeren taken daardoor niet in het gedrang wordt gebracht.
```

### flemish-vlarel-2010 p-1e03ca8c1abbf1919ae5aab1 (cited by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 58. (vanaf 2011-01-01)
Voor dit besluit worden het toezicht en de bestuurlijke handhaving uitgeoefend en worden veiligheidsmaatregelen genomen volgens de regels, vermeld in de hoofdstukken III, IV en VII van titel XVI van het decreet Milieubeleid.
```

### flemish-vlarel-2010 p-1020ee5bc78e63a4e05c73a1 (context by lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5)

```text
ART. 59. (vanaf 2011-01-01)
In artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 21 mei 2010, worden onder « afvalwatercontroles » in de definitie « referentiemeetmethode » de woorden « Naast de meetmethoden in het compendium kunnen ook andere meetmethoden worden gebruikt die door de afdeling bevoegd voor erkenningen gelijkwaardig zijn verklaard aan het betrokken laboratorium. Als het laboratorium andere analysemethoden wil gebruiken dan opgenomen in het compendium, moet het de gelijkwaardigheid aantonen. De resultaten van het gelijkwaardigheidsonderzoek worden aan de afdeling bevoegd voor erkenningen en de VITO bezorgd. De afdeling bevoegd voor erkenningen beslist na advies van de VITO of de analysemethode al dan niet gelijkwaardig is en deelt de beslissing mee met een aangetekende brief aan het laboratorium. » opgeheven.
```

### eu-reach-regulation-1907-2006 p-24609967f83c1cfcca4b56ac (context by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039, lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b)

```text
Artikel 30
Gezamenlijk gebruik van gegevens
1.
Voordat proeven worden uitgevoerd om aan de informatie-eisen voor registratie te voldoen, informeert een SIEF-deelnemer bij zijn SIEF of een relevant onderzoek reeds beschikbaar is. Indien binnen het SIEF een relevant onderzoek op basis van proeven op gewervelde dieren beschikbaar is, verzoekt een SIEF-deelnemer om het verslag van dat onderzoek. Indien binnen het SIEF een relevant onderzoek beschikbaar is waarbij geen proeven op gewervelde dieren zijn verricht, kan een SIEF-deelnemer om het verslag van dat onderzoek verzoeken.
Binnen één maand na het verzoek verstrekt de eigenaar van het onderzoek de deelnemers die een verzoek hebben ingediend een bewijs van de gemaakte kosten. De deelnemer(s) en de eigenaar stellen alles in het werk om ervoor te zorgen dat de kosten van het gezamenlijke gebruik van de informatie op een billijke, transparante en niet-discriminerende wijze worden vastgesteld. Hiervoor kunnen richtsnoeren voor kostendeling op grond van bovengenoemde beginselen worden gevolgd die worden vastgesteld overeenkomstig artikel 77, lid 2, onder g). Indien zij daarover geen overeenstemming bereiken, worden de kosten gelijkelijk gedeeld. De eigenaar geeft binnen twee weken na ontvangst van de betaling toestemming om voor de registratie naar het volledige onderzoeksverslag te verwijzen. Registranten dienen enkel te delen in de kosten van de informatie die zij moeten indienen om aan hun registratie-eisen te voldoen.
2.
Indien een relevant op proeven gebaseerd onderzoek niet in het SIEF beschikbaar is, wordt er in elk SIEF slechts één onderzoek per informatie-eis uitgevoerd door een van zijn deelnemers, die namens de anderen optreedt. Zij nemen alle redelijke stappen om binnen de door het Agentschap gestelde termijn overeen te komen wie namens de andere deelnemers de proef moet uitvoeren en bij het Agentschap een onderzoekssamenvatting of uitgebreide onderzoekssamenvatting moet indienen. Indien er geen overeenstemming wordt bereikt bepaalt het Agentschap welke registrant of downstreamgebruiker de proef moet uitvoeren. Alle deelnemers aan het SIEF die een onderzoek behoeven, dragen bij aan de kosten van het onderzoek naar rato van het aantal deelnemende potentiële registranten. Deelnemers die het onderzoek niet zelf uitvoeren, hebben er recht op het volledige onderzoeksverslag te ontvangen binnen twee weken na betaling aan de deelnemer die het onderzoek heeft uitgevoerd.
3.
Indien de eigenaar van een onderzoek, als bedoeld in lid 1, op basis van proeven op gewervelde dieren, weigert een bewijs van de kosten van het onderzoek dan wel het onderzoeksverslag zelf te verstrekken aan een of meer andere deelnemers, kan hij zijn registratie niet verder afwikkelen totdat hij de informatie aan de andere deelnemer(s) verstrekt. De andere deelnemer(s) wikkelen de registratie verder af zonder aan de betrokken informatie-eis te voldoen, met vermelding van de reden hiervoor in het registratiedossier. Het onderzoek wordt niet herhaald, tenzij de eigenaar van die informatie dit niet aan hen heeft verstrekt binnen twaalf maanden na de datum van registratie van de andere deelnemer(s), en het Agentschap besluit dat de proef door hen moet worden herhaald. Indien een registratie met deze informatie echter al door een andere registrant is ingediend, geeft het Agentschap de andere deelnemer(s) de toestemming naar de informatie in diens registratiedossier(s) te verwijzen. De andere registrant kan een gelijk deel van de kosten eisen van de andere deelnemer(s), mits hij hen het volledige onderzoeksverslag ter beschikking stelt; het betrokken bedrag kan voor de nationale rechter worden gevorderd.
4.
Indien de eigenaar van een onderzoek, als bedoeld in lid 1, dat niet is gebaseerd op proeven op gewervelde dieren, weigert een bewijs van de kosten van het onderzoek dan wel het onderzoeksverslag zelf te verstrekken aan een of meer andere deelnemers, wikkelen de andere deelnemers van het SIEF de registratie verder af alsof er geen desbetreffend onderzoek in het SIEF beschikbaar is.
5.
Tegen de besluiten van het Agentschap overeenkomstig de leden 2 en 3 van dit artikel kan overeenkomstig de artikelen 91, 92 en 93 beroep worden ingesteld.
6.
Aan de eigenaar van het onderzoek die heeft geweigerd de kosten op te geven of het onderzoeksverslag te verstrekken, als bedoeld in lid 3 of lid 4, wordt een sanctie opgelegd overeenkomstig artikel 126.
TITEL IV
INFORMATIE IN DE TOELEVERINGSKETEN
```

### eu-reach-regulation-1907-2006 p-2c07e7517fbd8b506c025bb2 (cited by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039, lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b)

```text
Artikel 31
Voorschriften voor veiligheidsinformatiebladen
1.
De leverancier van een stof of ►M3 mengsel ◄ verstrekt de afnemer van de stof of het ►M3 mengsel ◄ een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:
▼M3
a)
indien een stof of mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008; of
▼C1
b)
indien de stof persistent, bioaccumulerend en toxisch, dan wel zeer persistent en sterk bioaccumulerend is volgens de criteria van bijlage XIII, of
c)
indien de stof om andere dan de onder a) en b) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst.
2.
Elke actor in de toeleveringsketen die krachtens artikel 14 of 37 voor een stof een chemischeveiligheidsbeoordeling moet uitvoeren, zorgt ervoor dat de informatie in het veiligheidsinformatieblad overeenkomt met de informatie in die beoordeling. Indien het veiligheidsinformatieblad voor een ►M3 mengsel ◄ wordt opgesteld en de actor in de toeleveringsketen voor dat ►M3 mengsel ◄ een chemischeveiligheidsbeoordeling heeft uitgevoerd, volstaat het dat de informatie in het veiligheidsinformatieblad overeenkomt met het chemischeveiligheidsrapport voor het ►M3 mengsel ◄ in plaats van met het chemischeveiligheidsrapport voor elke stof in het ►M3 mengsel ◄ .
▼M3
3.
De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:
▼C8
a)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels en ≥ 0,2 volumeprocent voor gasvormige mengsels ten minste één stof bevat met gevaarlijke preparaten voor de gezondheid of het milieu; of
```

### eu-reach-regulation-1907-2006 p-a3c7d6537782822f2fabb8b0 (cited by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039, lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b)

```text
▼M3
b)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels ten minste één stof bevat die kankerverwekkend van categorie 2, giftig voor de voortplanting van categorie 1A, 1B en 2, gevoelig voor de huid categorie 1 is, effecten op of via lactatie heeft, dan wel persistent, bioaccumulerend en toxisch (PBT) is volgens de criteria van bijlage XIII, of zeer persistent en sterk bioaccumulerend (zPzB) is volgens de criteria van bijlage XIII, of om andere dan de onder a) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst,; of
c)
een stof bevat waarvoor in de Gemeenschap grenzen voor de blootstelling op het werk zijn.
4.
Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt.
▼C1
5.
Het veiligheidsinformatieblad wordt verstrekt in een officiële taal van de lidstaat (lidstaten) waar de stof of het ►M3 mengsel ◄ in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald.
6.
Het veiligheidsinformatieblad wordt van een datum voorzien en bevat de volgende rubrieken:
1.
identificatie van de stof of het ►M3 mengsel ◄ en van de onderneming;
2.
identificatie van de gevaren;
3.
samenstelling en informatie over de bestanddelen;
4.
eerstehulpmaatregelen;
```

### eu-reach-regulation-1907-2006 p-6f06b49443e3e56821b12955 (context by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039, lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b)

```text
de stof is in de Gemeenschap, of in de landen die op 1 januari 1995, 1 mei 2004, 1 januari 2007 of op 1 juli 2013 tot de Europese Unie zijn toegetreden, in de handel gebracht door de fabrikant of importeur vóór de inwerkingtreding van deze verordening en zij werd beschouwd als een stof waarvan kennisgeving was gedaan overeenkomstig het eerste streepje van artikel 8, lid 1, van Richtlijn 67/548/EEG, in de versie van artikel 8, lid 1, die voortvloeit uit de wijziging aangebracht bij Richtlijn 79/831/EEG, maar de stof voldoet niet aan de definitie van een polymeer zoals bepaald in de onderhavige verordening, mits dit door de fabrikant of importeur met schriftelijke bewijsstukken kan worden gestaafd, waaronder bewijsstukken waaruit blijkt dat de stof door enige fabrikant of importeur in de handel is gebracht tussen 18 september 1981 en 31 oktober 1993 (laatste dag inbegrepen);
▼C1
21.
„aangemelde stof”: een stof waarvan kennisgeving is gedaan en die in de handel kan worden gebracht overeenkomstig Richtlijn 67/548/EEG;
22.
„onderzoek en ontwikkeling gericht op producten en procedés”: elke wetenschappelijke ontwikkeling in verband met de ontwikkeling van een product, de verdere ontwikkeling van een stof, als zodanig, in ►M3 mengsels ◄ of in voorwerpen, waarbij proefinstallaties of productie-experimenten worden gebruikt om het productieprocedé te ontwikkelen en/of de toepassingsgebieden van de stof te testen;
23.
„wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: elke wetenschappelijke proefneming, analyse of chemisch onderzoek uitgevoerd onder gecontroleerde omstandigheden in een hoeveelheid van minder dan 1 ton per jaar;
24.
„gebruik”: elke vorm van verwerking, formulering, verbruik, opslag, bewaring, behandeling, overbrenging in recipiënten, overbrenging van de ene recipiënt naar de andere, vermenging, vervaardiging van een voorwerp of elke andere gebruikmaking;
25.
„eigen gebruik van de registrant”: industrieel of beroepsmatig gebruik door de registrant;
26.
„geïdentificeerd gebruik”: gebruik van een stof als zodanig of in een ►M3 mengsel ◄ , of gebruik van een ►M3 mengsel ◄ , dat door een actor in de toeleveringsketen wordt beoogd, met inbegrip van zijn eigen gebruik, of waarvan hij door een directe downstreamgebruiker schriftelijk op de hoogte is gesteld;
27.
„volledig onderzoeksverslag”: een volledige, alomvattende beschrijving van de wijze waarop de gegevens zijn verkregen. Dit omvat het volledige wetenschappelijke artikel, zoals in de literatuur gepubliceerd, waarin het uitgevoerde onderzoek wordt beschreven, of het volledige door het testlaboratorium opgestelde verslag waarin het uitgevoerde onderzoek wordt beschreven;
28.
„uitgebreide onderzoekssamenvatting”: een gedetailleerde samenvatting van de doelstellingen, methoden, resultaten en conclusies van een volledig onderzoeksverslag waarin voldoende informatie wordt gegeven om een onafhankelijke beoordeling van de studie mogelijk te maken, waarbij de noodzaak om het volledige onderzoeksverslag te raadplegen tot een minimum wordt beperkt;
29.
„onderzoekssamenvatting”: een samenvatting van de doelstellingen, methoden, resultaten en conclusies van een volledig onderzoeksverslag die voldoende informatie verstrekt voor beoordeling van de relevantie van de bij het onderzoek behorende studie;
```

### eu-reach-regulation-1907-2006 p-2e4a24c202e00d56f870bdd5 (cited by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039, lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b)

```text
30.
„per jaar”: per kalenderjaar, tenzij anders is bepaald. Voor geleidelijk geïntegreerde stoffen die al ten minste drie opeenvolgende jaren zijn geïmporteerd of gefabriceerd, worden de hoeveelheden per jaar berekend op basis van de gemiddelde productie- of invoervolumes gedurende de drie voorafgaande kalenderjaren;
31.
„beperking”: elke voorwaarde voor of elk verbod op de vervaardiging, het gebruik of het in de handel brengen;
32.
„leverancier van een stof of een ►M3 mengsel ◄ ”: fabrikant, importeur, downstreamgebruiker of distributeur die een stof, als zodanig of in een ►M3 mengsel ◄ , of een ►M3 mengsel ◄ in de handel brengt;
33.
„leverancier van een voorwerp”: een producent of importeur van een voorwerp, een distributeur of andere actor in de toeleveringsketen die een voorwerp op de markt brengt;
34.
„afnemer van een stof of een ►M3 mengsel ◄ ”: downstreamgebruiker of distributeur aan wie een stof of een ►M3 mengsel ◄ geleverd wordt;
35.
„afnemer van een voorwerp”: industrieel of beroepsmatig gebruiker, of distributeur, aan wie een voorwerp wordt geleverd; consumenten zijn geen afnemers van een voorwerp;
36.
„kleine en middelgrote ondernemingen”: kleine en middelgrote ondernemingen volgens de definitie in de Aanbeveling van de Commissie van 6 mei 2003 betreffende de definitie van kleine, middelgrote en micro-ondernemingen ( 13 );
37.
„blootstellingsscenario”: de reeks voorwaarden, met inbegrip van operationele voorwaarden en risicobeheersmaatregelen, waarin wordt beschreven hoe de stof wordt vervaardigd of gedurende de levenscyclus wordt gebruikt en hoe de fabrikant of importeur de blootstelling van mens en milieu beheerst of downstreamgebruikers aanbeveelt deze te beheersen. Deze blootstellingsscenario's kunnen, naargelang het geval, één specifiek proces of gebruik, dan wel meerdere processen of gebruiken betreffen;
38.
„gebruiks- en blootstellingscategorie”: blootstellingsscenario dat een groot aantal verschillende processen of gebruiken omvat, waarbij tenminste een korte, algemene gebruiksbeschrijving van de processen of toepassingen wordt gegeven;
39.
„stof die in de natuur voorkomt”: van nature voorkomende stof als zodanig, onbewerkt of enkel bewerkt met de hand, met mechanische hulpmiddelen of met behulp van de zwaartekracht; door oplossing in water, door extractie met water, door stoomdistillatie, door flotatie of door verhitting uitsluitend om water te onttrekken, of die met enig hulpmiddel aan de lucht wordt onttrokken;
```

### eu-reach-regulation-1907-2006 p-676667944185de7107e5e85a (context by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039, lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b)

```text
40.
„niet chemisch gewijzigde stof”: stof waarvan de chemische structuur ongewijzigd blijft ook al heeft hij een chemisch proces, een chemische behandeling of een fysische mineralogische transformatie ondergaan, bijvoorbeeld ter verwijdering van onzuiverheden;
41.
„metaallegering”: een macroscopisch homogeen metaal dat bestaat uit twee of meer chemische elementen die dusdanig met elkaar zijn verbonden dat zij niet vlot via mechanische middelen kunnen worden gescheiden.
```

### eu-reach-regulation-1907-2006 p-e5d0a9e4b11877d83c9fb178 (context by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039, lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b)

```text
5.
brandbestrijdingsmaatregelen;
6.
maatregelen bij accidenteel vrijkomen van de stof of het ►M3 mengsel ◄ ;
7.
hantering en opslag;
8.
maatregelen ter beheersing van blootstelling/persoonlijke bescherming;
9.
fysische en chemische eigenschappen;
10.
stabiliteit en reactiviteit;
11.
toxicologische informatie;
12.
ecologische informatie;
13.
instructies voor verwijdering;
14.
informatie met betrekking tot het vervoer;
```

### eu-reach-regulation-1907-2006 p-c104dc3a25c3c7fa91c1b676 (cited by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039, lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b)

```text
15.
wettelijk verplichte informatie;
16.
overige informatie.
7.
Alle actoren in de toeleveringsketen die overeenkomstig artikel 14 of 37 een chemischveiligheidsrapport moeten opstellen, nemen de relevante blootstellingsscenario's (met inbegrip van de gebruiks- en de blootstellingscategorieën, naargelang het geval) op in een bijlage bij het veiligheidsinformatieblad met de geïdentificeerde vormen van gebruik, waarin de specifieke omstandigheden zijn opgenomen die uit de toepassing van bijlage XI, punt 3, voortvloeien.
Elke downstreamgebruiker neemt de relevante blootstellingsscenario's op en gebruikt andere relevante informatie uit het hem verstrekte veiligheidsinformatieblad bij het opstellen van zijn eigen veiligheidsinformatieblad voor geïdentificeerde vormen van gebruik.
Elke distributeur verstrekt relevante blootstellingsscenario's en gebruikt andere relevante informatie uit het hem verstrekte veiligheidsinformatieblad bij het opstellen van zijn eigen veiligheidsinformatieblad voor vormen van gebruik waarvoor hij overeenkomstig artikel 37, lid 2, informatie heeft verstrekt.
▼M3
8.
Een veiligheidsinformatieblad wordt gratis op papier of elektronisch verstrekt uiterlijk op de datum waarop de stof of het mengsel voor het eerst is geleverd.;
▼C1
9.
De leveranciers passen het onverwijld aan in de volgende gevallen:
a)
zodra er nieuwe informatie die van invloed kan zijn op de risicobeheersmaatregelen of nieuwe informatie over de gevaren beschikbaar komt;
b)
zodra een autorisatie is verleend of geweigerd;
c)
zodra een beperking is opgelegd.
```

### eu-reach-regulation-1907-2006 p-3322fd2f0a6771672b0a6645 (context by lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039, lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b)

```text
De nieuwe gedagtekende versie van de informatie, voorzien van de vermelding „Herziening van ... (datum)”, wordt gratis op papier of elektronisch verstrekt aan alle eerdere afnemers aan wie zij de stof of het ►M3 mengsel ◄ in de voorafgaande twaalf maanden hebben geleverd. Elke aanpassing na de registratie bevat het registratienummer.
▼M3
10.
Indien stoffen in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 december 2010 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 67/548/EEG in het veiligheidsinformatieblad worden opgenomen.
Van 1 december 2010 tot 1 juni 2015 wordt in de veiligheidsinformatiebladen voor stoffen zowel de indeling overeenkomstig Richtlijn 67/548/EEG als die overeenkomstig Verordening (EG) nr. 1272/2008 vermeld.
Indien mengsels in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 juni 2015 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 1999/45/EG in het veiligheidsinformatieblad worden opgenomen. Tot 1 juni 2015 wordt de indeling van stoffen of mengsels die zowel ingedeeld als geëtiketteerd zijn overeenkomstig Verordening (EG) nr. 1272/2008 evenwel samen met de indeling van de stof, het mengsel of de bestanddelen daarvan overeenkomstig Richtlijn 67/548/EEG, respectievelijk Richtlijn 1999/45/EG in het veiligheidsinformatieblad opgenomen.
▼C1
```

### flemish-vlarel-2010 p-703c7f8145ff1a2b35f861e6 (cited by lk-1b03d918-10ed-4611-b81c-40d385874420, lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
ART. 55. (vanaf 2025-01-01 tot 2026-12-31)
```

### flemish-vlarel-2010 p-a2f55c5bc4aae5cbaf3e09c5 (cited by lk-1b03d918-10ed-4611-b81c-40d385874420, lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-4c0e5a6f5f41863bec3dea4a (cited by lk-1b03d918-10ed-4611-b81c-40d385874420, lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :
1° als hij de bijscholing niet heeft gevolgd;
2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.
In dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°.
§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.
In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen.
In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend.
§2/4. De erkenning van een deskundige overstromingsattest als vermeld in artikel 6, 1°, h), vervalt van rechtswege in de volgende gevallen:
1° als de deskundige de bijscholing niet heeft gevolgd. In dat geval toont de deskundige, voor de erkenning opnieuw kan worden verleend, aan dat hij de bijscholing, vermeld in artikel 39/3, 4°, gevolgd heeft.
2° als de deskundige niet meer over de erkenning als keurder, vermeld in artikel 13/3, 2°, beschikt.
```

### flemish-vlarel-2010 p-838bfd55a70c736453870119 (context by lk-1b03d918-10ed-4611-b81c-40d385874420, lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
- boorbedrijf
a) voor een eerste discipline | 100 euro
b) per bijkomende discipline | 25 euro
- koeltechnisch bedrijf | 100 euro
- bedrijf voor brandbeveiligingsapparatuur | 100 euro
BIJLAGE 23 (vanaf 2025-03-02)
Bijlage 23. Onderdelen van de opleiding voor de monsternemer, vermeld in artikel 53/1, §6, en 53/2, §6
De opleiding bestaat uit ten minste de volgende onderdelen:
1° een theoretisch onderdeel:
a) de kwaliteitsprocedures en technische procedures van het erkende laboratorium in wiens opdracht de monsternemer monsternames wenst uit te voeren en dit met betrekking tot het nemen van bodemmonsters conform het BOC of het BAM;
b) het VLAREL inzake de registratie als monsternemer;
c) het BAM inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
d) het BOC inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
2° een praktisch onderdeel:
a) het correct uitvoeren van een monstername conform het BAM voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
b) het correct uitvoeren van een monstername conform het BOC voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
c) de bewaring en het transport van bodemmonsters;
d) de bediening en het onderhoud van alle apparatuur in het kader van monsternames.
```

### flemish-vlarel-2010 p-79cff4229780f473ec515fbb (context by lk-1b03d918-10ed-4611-b81c-40d385874420)

```text
ART. 55. (vanaf 2027-01-01)
```

### flemish-vlarel-2010 p-5e66257c3c50671a5a39ea76 (cited by lk-1b03d918-10ed-4611-b81c-40d385874420, lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-40af349db8ce4902ccd16f5e (cited by lk-1b03d918-10ed-4611-b81c-40d385874420, lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :
1° als hij de bijscholing niet heeft gevolgd;
2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.
In dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°.
§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.
In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen.
§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen.
In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend.
§2/4. De erkenning van een deskundige overstromingsattest als vermeld in artikel 6, 1°, h), vervalt van rechtswege in de volgende gevallen:
1° als de deskundige de bijscholing niet heeft gevolgd. In dat geval toont de deskundige, voor de erkenning opnieuw kan worden verleend, aan dat hij de bijscholing, vermeld in artikel 39/3, 4°, gevolgd heeft.
2° als de deskundige niet meer over de erkenning als keurder, vermeld in artikel 13/3, 2°, beschikt.
```

### flemish-vlarel-2010 p-74af18caec36e0f8648a9ff1 (cited by lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-90bb5697c77a526a3d608f02 (cited by lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

### flemish-vlarel-2010 p-f6c6164ef053fcbf5348a2cc (context by lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a)

```text
ART. 6. (vanaf 2026-01-01 tot 2026-12-10)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-92c93f871f810ae9ca235d5a (cited by lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-ee65ef8e6b5eb45aab9672b2 (cited by lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

### flemish-vlarel-2010 p-c59e8ec2abe1a2f8560d0dcb (context by lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a)

```text
ART. 94. (vanaf 2027-01-01)
...
```

### rsz-withholding-overview p-82748d2754e0597e53edb95b (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Het principe van de verplichting tot inhouding op factuur
Opdrachtgevers, aannemers en onderaannemers die de hieronder beschreven activiteiten (laten) uitvoeren, moeten nagaan of hun (onder)aannemers fiscale schulden (bij de FOD Financiën) of sociale schulden (bij de RSZ, het PDOK/FBZB, en/of het RSVZ) hebben.
Als dat het geval is, moeten zij een bepaald percentage van hun facturen inhouden en storten op de daarvoor bedoelde rekening van de FOD Financiën in het geval van fiscale schulden, of op de daarvoor bedoelde rekening ‘Retenue Sociale Inhoudingen’ in het geval van sociale schulden.
De verplichting tot inhouding op factuur is niet van toepassing op natuurlijke personen die uitsluitend voor privédoeleinden werken laten uitvoeren.
Wij beschouwen als opdrachtgever eenieder die opdracht geeft om tegen een prijs werkzaamheden uit te voeren of te laten uitvoeren.
Wij beschouwen als aannemer eenieder die zich ertoe verbindt om tegen een prijs werken uit te voeren of te laten uitvoeren voor een opdrachtgever, en elke onderaannemer ten opzichte van de daaropvolgende onderaannemer.
```

### rsz-withholding-overview p-f4cb9a08f36715be585e07a5 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Toepassingsgebieden
De reglementering inzake de verplichting tot inhouding op factuur voor sociale en fiscale schulden heeft betrekking op:
werken in onroerende staat, met uitzondering van bepaalde activiteiten uit de land- , tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied;
de levering van stortklaar beton als bedoeld in artikel 1, a, vijfde lid, achtentwintigste streepje van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan;
werken die vallen onder het Paritair Comité voor de bewakings- en/of toezichtdiensten; en
werken in de vleessector.
Juridische bronnen:
Art.30bis/ter van de wet van 27 juni 1969;
```

### rsz-withholding-overview p-49530b685da9d5e9832473a1 (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Art. 30ter van de wet van 27 juni 1969 – Koninklijk Besluit van 07 november 1983;
```

### rsz-withholding-faq-invoice p-7e97c5d518e9031e741e504a (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
FAQ – Consultatie, voorbereiding en betaling van de inhouding op factuur
De basisbegrippen
Statuut: weergave van de beslissingen inzake de inhouding op factuur voor sociale en fiscale schulden van een onderneming die onder het toepassingsgebied valt.
Er zijn drie mogelijkheden: in orde (groen) / niet in orde (rood) / niet in het toepassingsgebied (grijs).
Maandelijkse publicatie: de statuten van ondernemingen worden maandelijks bijgewerkt. Dit gebeurt op elke vrijdag na de laatste donderdag van de maand.
Fiscale schuld: schuldentoestand van een onderneming bij de FOD Financiën.
Sociale schuld: schuldentoestand van een onderneming bij RSZ, PDOK/FBZB, of RSVZ. Het RSVZ verzamelt de verschillende schulden die bij de Sociale Verzekeringsfondsen voor zelfstandigen worden geregistreerd.
Neutralisatie: de inhouding op factuur van 15% omwille van het RSVZ-luik wordt niet weergegeven wanneer een algemene bovengrens van 50% inhouding op factuur voor zowel het fiscale als het sociale luik is bereikt.
Onderneming waarvoor er geen inhoudingsplicht geldt: een onderneming waarbij zowel het fiscale als het sociale luik in orde zijn voor alle instanties die betrokken zijn bij het stelsel van de inhouding op factuur (met name FOD Financiën, RSZ, PDOK/FBZB, en RSVZ).
Acroniemen:
FOD Financiën: Federale Overheidsdienst Financiën
RSZ: Rijksdienst voor Sociale Zekerheid
RSVZ: Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen
PDOK: Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidstelsels
FBZB: Fonds voor Bestaanszekerheid van de Bewaking
Wat houdt de inhoudingsplicht op factuur voor sociale en fiscale schulden in en voor wie geldt deze?
Opdrachtgevers, aannemers en onderaannemers die bepaalde geviseerde activiteiten uitvoeren (of laten uitvoeren), moeten nagaan of hun aannemers of onderaannemers sociale schulden (bij de RSZ, het PDOK/FBZB of het RSVZ) of fiscale schulden (bij de FOD Financiën) hebben. Als dat het geval is, moeten zij een bepaald percentage van hun facturen inhouden en storten op de daarvoor bedoelde rekening ‘Retenue Sociale Inhoudingen’ (in geval van sociale schulden) of op de daarvoor bedoelde rekening van de FOD Financiën (in geval van fiscale schulden).
Opmerking: opdrachtgevers die als natuurlijke persoon uitsluitend voor privédoeleinden werken laat uitvoeren, vallen niet onder deze verplichting.
Welke sectoren vallen onder de verplichting tot inhouding op factuur?
De verplichting tot inhouding op factuur geldt voor ondernemingen die onder het begrip ‘sociale schuld’ of ‘fiscale schuld’ vallen. Dit zijn ondernemingen die werkzaamheden verrichten in de sectoren bouw, bewaking, of verwerking van vlees.
```

### rsz-withholding-faq-invoice p-39724ffff6e0abd8e3c59e11 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Wat het begrip ‘sociale schuld’ in het sociale statuut der zelfstandigen betreft, geldt de verplichting alleen voor werken in onroerende staat (Wet van 22/12/2023, wijziging Koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen).
Wat zijn de risico’s bij het niet toepassen van de inhouding op factuur voor sociale/fiscale schulden?
Opdrachtgevers, aannemers en onderaannemers riskeren:
een administratieve boete;
hoofdelijk aansprakelijk te worden gesteld voor het betalen van de fiscale en sociale schulden van hun medecontractant.
Hoe en wanneer moet het sociale en fiscale statuut van ondernemingen worden geconsulteerd?
De consultatie kan individueel worden uitgevoerd op checkinhoudingsplicht.be Nieuw venster, of via de webservice BillRetainment voor een groot aantal ondernemingen of op een geautomatiseerde manier, aan de hand van het identificatienummer van de onderneming (KBO-nummer, intracommunautair btw-nummer, of andere buitenlandse identificatiegegevens).
De consultatie moet zowel bij het aangaan van een contract als vóór elke betaling van een factuur worden uitgevoerd.
Wat betekenen de verschillende antwoorden die ik krijg wanneer ik de webapplicatie checkinhoudingsplicht.be of de webservice Billretainment consulteer?
Groen scherm/noObligation: de onderneming is in orde, dus er moet geen inhouding op de factuur worden toegepast.
Rood scherm/Obligation: de situatie van de onderneming is niet in orde, dus de inhouding op de factuur moet worden toegepast volgens het weergegeven percentage.
Grijs scherm/NotInDomain: de informatie wordt gevraagd voor een onderneming die niet onder het toepassingsgebied valt; er moet dus geen inhouding op de factuur worden toegepast.
Technische foutmelding: er is een probleem opgetreden bij het analyseren van de gegevens. Probeer het later opnieuw.
Welk percentage moet worden toegepast voor inhoudingen op facturen?
Het mechanisme van inhouding op factuur bestaat uit twee afzonderlijke luiken:
Het fiscale luik vermeldt het statuut inzake inhouding voor fiscale schulden. Hier wordt een inhouding van 15% toegepast.
Het sociale luik vermeldt het statuut inzake inhouding voor sociale schulden. Hier zijn meerdere toe te passen percentages mogelijk:
35%: statuut RSZ (en/of PDOK/FZBZ)
15%: statuut RSVZ
50%: som van bovengenoemde statuten
```

### rsz-withholding-faq-invoice p-3facccfc250e8073957717a1 (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Een inhouding mag de drempelwaarde van 50% niet overschrijden. Het systeem houdt hier, aan de hand van een algoritme, rekening mee bij het weergeven van het statuut door de situatie bij het RSVZ (15%) te neutraliseren wanneer het drempelbedrag wordt overschreden.
De geneutraliseerde schuld blijft verschuldigd, maar wordt tijdelijk niet weergegeven.
Deze geneutraliseerde inhouding (15%) zal echter opnieuw zichtbaar zijn van zodra de gepubliceerde situatie dit toelaat, zonder de drempel van 50% te overschrijden.
Ik wil consultaties uitvoeren voor een groot aantal ondernemingen of ik wil het automatiseren. Hoe ga ik te werk?
Wilt u graag de statuten van een groot aantal ondernemingen nagaan of wilt u deze informatie in uw facturatiesysteem integreren, dan kunt u een aanvraag indienen om toegang te krijgen tot de webservice BillRetainment door een e-mail te sturen naar billretainment30bis@rsz.fgov.be.
Raadpleeg alle informatie over deze toegang op onze website: https://www.socialsecurity.be/site_nl/employer/applics/30bis/introduction/webservice.htm.
Opgelet: de consultatie van deze gegevens is beperkt tot de wettelijke bepalingen en elk gebruik voor financiële doeleinden, prospectie, of exploitatie is uitgesloten.
Wanneer wordt de databank van checkinhoudingsplicht.be bijgewerkt en tot wanneer is deze geldig?
De databank wordt maandelijks bijgewerkt op elke vrijdag die volgt op de laatste donderdag van de maand.
Geldigheidsdatum van de maandelijkse bijwerking:
Een groen statuut (in orde) blijft geldig tot de volgende bijwerking.
Een rood statuut (inhoudingsplicht) kan op elk moment veranderen (naar groen).
Een grijs statuut (niet binnen het toepassingsgebied) blijft geldig tot de volgende bijwerking.
Moet ik een kopie / screenshot bewaren van mijn consultatie?
Neen.
Voor het sociale luik: De databank heeft bewijskracht. U kunt ook de consultatiereferentie gebruiken.
Voor het fiscale luik: U moet een attest aanvragen bij de FOD Financiën. Gelieve de stappen te volgen die bij het fiscale luik worden vermeld.
Hoe bereid ik de betaling van de inhouding op factuur voor?
Voor het sociale luik:
U kunt de betaling van de inhouding voorbereiden via de webapplicatie checkinhoudingsplicht.be Nieuw venster of via de webservice ‘BillRetainment’.
```

### rsz-withholding-faq-invoice p-7cd56ef9fff3f91ac7a313ec (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-withholding-contractors-clients-notice p-1625af96d7713c7c1d20f6bb (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Het koninklijk besluit van 22 oktober 2013 integreert vanaf 1 november 2013 de activiteiten van de vleessector.
De programmawet van 22 december 2023 (wijziging Koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van
het sociaal statuut der zelfstandigen) biedt de mogelijkheid om de sociale schulden binnen het sociaal statuut der
zelfstandigen te integreren in het begrip ‘sociale schuld’ voor werken geviseerd door artikel 30bis van de Wet van
27 juni 1969.
I. Terminologie
1. Werken/activiteiten
Onder werken/activiteiten dient te worden verstaan:
```

### rsz-withholding-contractors-clients-notice p-f65e2c724b361ed10522c2c9 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
art. 30bis (L27/06/1969) :
• De uitvoering, voor een opdrachtgever (bouwheer), van activiteiten beoogd bij artikel 20, § 2 van het
koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de
belasting over de toegevoegde waarde (zie bijlage 1), hetzij elk onroerend werk.
• Voor de toepassing van de §§ 7 tot 9 van art. 30bis, de “andere werken die het voorwerp moeten zijn
van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid
van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers
bij de uitvoering van hun werk". Het begrip “andere werken” betreft gevaarlijke werken in niet-
onroerende staat. Ook al moeten ze gemeld worden via de informaticatoepassing die de RSZ ter
beschikking stelt, toch zijn ze als dusdanig niet het voorwerp van inhoudingen op facturen of van de
hoofdelijke aansprakelijkheid.1
• De levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje van het
koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de
bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden
ervan.
• Een aantal activiteiten uit de land- , tuin- en bosbouw worden expliciet uitgesloten van het
toepassingsgebied.2
```

### rsz-withholding-contractors-clients-notice p-f95d6ca468b7c394cc827a0a (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
art. 30ter (L27/06/1969):
• KB van 27/12/2007 zoals gewijzigd bij het KB van 17/07/2013: de uitvoering, voor een opdrachtgever,
van activiteiten en diensten beschreven in het koninklijk besluit van 7 november 1983 houdende
oprichting van het Paritair Comité voor de bewakingsdiensten.
• KB van 27/12/2007 zoals gewijzigd bij het KB van 22/10/2013: de uitvoering voor een opdrachtgever met
activiteiten in de vleessector in de uitsnijderijen, activiteiten i.v.m. vleesbereidingen en vleesproducten,
het slachten van hoefdieren, gevogelte en konijnen.
2. Opdrachtgever
Onder opdrachtgever dient te worden verstaan eenieder die opdracht geeft om tegen een prijs
werkzaamheden uit te voeren of te laten uitvoeren; in het algemeen valt de opdrachtgever die als
natuurlijke persoon uitsluitend voor privédoeleinden handelt noch onder de bepalingen van artikel 30bis
noch onder de bepalingen van artikel 30ter.
1 Wet van 8 december 2013 (BS van 20/12/2013).
2 Artikel 30bis van de Wet van 27 juni 1969, zoals gewijzigd bij artikel 45 van de Wet houdende diverse bepalingen inzake sociale zaken van 21 december 2018
(B.S. 17/01/2019): “(…) met uitzondering van de volgende werkzaamheden: 1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende
zaden; 2) teelt van rijst; 3) teelt van groenten, meloenen en wortel- en knolgewassen; 4) teelt van suikerriet; 5) teelt van tabak; 6) teelt van vezelgewassen; 7)
teelt van bloemen; 8) teelt van andere eenjarige gewassen; 9) teelt van druiven; 10) teelt van tropisch en subtropisch fruit; 11) teelt van citrusvruchten; 12) teelt
van pit- en steenvruchten; 13) teelt van andere boomvruchten, kleinfruit en noten; 14) teelt van oliehoudende vruchten; 15) teelt van gewassen bestemd voor
de vervaardiging van dranken; 16) teelt van specerijgewassen en van aromatische en medicinale gewassen; 17) teelt van andere meerjarige gewassen; 18)
boomkwekerijen, met uitzondering van bosboomkwekerijen; 19) overige plantenvermeerdering; 20) ondersteunende activiteiten in verband met de teelt van
```

### rsz-withholding-contractors-clients-notice p-3f90f29074a4579c24f04cf0 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
toepassingsgebied:
1. teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2. teelt van rijst;
3. teelt van groenten, meloenen en wortel- en knolgewassen;
4. teelt van suikerriet;
5. teelt van tabak;
6. teelt van vezelgewassen;
7. teelt van bloemen;
8. teelt van andere eenjarige gewassen;
9. teelt van druiven;
10. teelt van tropisch en subtropisch fruit;
11. teelt van citrusvruchten;
12. teelt van pit- en steenvruchten;
13. teelt van andere boomvruchten, kleinfruit en noten;
14. teelt van oliehoudende vruchten;
15. teelt van gewassen bestemd voor de vervaardiging van dranken;
16. teelt van specerijgewassen en van aromatische en medicinale gewassen;
17. teelt van andere meerjarige gewassen;
18. boomkwekerijen, met uitzondering van bosboomkwekerijen;
19. overige plantenvermeerdering;
```

### rsz-withholding-contractors-clients-notice p-10a64382f6f0dd09f0c3f5fc (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
20. ondersteunende activiteiten in verband met de teelt van gewassen;
21. voorbereiden van landbouwvelden;
22. opzetten van een teelt;
23. besproeien van gewassen ook vanuit de lucht;
24. snoeien van fruitbomen en van wijnstokken;
25. overplanten van rijst en uitdunnen van bieten;
26. verhuur van landbouwmachines en -werktuigen met bedieningspersoneel;
27. ongediertebestrijding (ook konijnen) met betrekking tot de landbouw;
28. exploitatie van irrigatiesystemen voor de landbouw;
29. bosbouw en andere bosbouwactiviteiten;
30. exploitatie van bossen;
31. verzamelen van in het wild groeiende producten met uitzondering van hout;
32. ondersteunende diensten in verband met de bosbouw;
33. landschapsverzorging.
III. Uitzondering enkel van toepassing op het toepassingsgebied van
het art. 30bis (en op de aanwezigheidsregistratie die eruit
voortvloeit)
De levering van stortklaar beton als bedoeld in artikel 1, a, vijfde lid, achtentwintigste streepje van het
koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de
bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan.
```

### rsz-withholding-contractors-clients-notice p-faf430ac29c89365f6b2adfa (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
IV. Praktische toepassing (art. 20, §2 van het KB nr. 1)
Om praktische redenen wordt een lijst van 27 activiteiten voorgesteld zodat de aannemers, die aangifte
doen, in staat zijn om gemakkelijk de werken te identificeren die worden uitgevoerd door de
onderaannemers waarop zij een beroep doen. Deze lijst wordt vervolledigd door niet exhaustieve
voorbeelden, details en toelichtingen. Er moet worden opgemerkt dat de activiteiten in kwestie worden
bedoeld in de context van de definitie van "alle werk in onroerende staat": bouw, onderhoud, herstelling,
enz.
10
Lijst van de activiteiten die behoren tot het toepassingsgebied van
```

### rsz-withholding-contractors-clients-notice p-8d14f69d7037e52330230aff (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
• van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van
brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
• van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen,
wastafels en meubels met ingebouwde washoek, zuigkappen, ventilators en luchtverversers
waarmee een keuken of badkamer is uitgerust;
• van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
2. iedere handeling die tot voorwerp heeft zowel de levering van wandbekleding of vloerbedekking als
de plaatsing ervan in een gebouw, ongeacht of die bekleding of bedekking aan het gebouw wordt
vastgehecht of eenvoudig ter plaatse op maat wordt gesneden volgens de afmetingen van de te
bedekken oppervlakte ;
3. ieder werk dat bestaat in het aanhechten, het plaatsen, het herstellen, het onderhouden en het
reinigen van goederen bedoeld in 1° of 2° hierboven.
Wordt ook bedoeld de terbeschikkingstelling van personeel met het oog op het verrichten van een werk in
onroerende staat of van een onder 1°, 2° of 3° hierboven bedoelde handelingen.
Voorbeelden van onroerende goederen uit hun aard : de vloer en de kelderverdieping ; de gebouwen : individuele woongelegenheden,
11
appartementsgebouwen, openbare gebouwen, fabrieken, bungalows, chalets, hoeven, garages.
9
II. Uitzondering op art. 20, §2 van het KB nr. 1
Een aantal activiteiten uit de land- , tuin- en bosbouw worden expliciet uitgesloten van het
```

### rsz-withholding-contractors-clients-notice p-835cea407a08e525d4611153 (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
a. Verplichting tot inhouding op factuur ................................................................................................. 4
b. Sociale schulden .................................................................................................................................... 4
c. Fiscale schulden ..................................................................................................................................... 5
4. Praktische bepalingen .............................................................................................................................. 5
a. Consultatie .............................................................................................................................................. 5
b. Mogelijke resultaten bij het raadplegen van sociale en fiscale schulden ..................................... 5
c. Voorbereiding van de inhouding en betaling ................................................................................... 6
d. Geldigheidsduur en bijwerking van het statuut ................................................................................. 6
e. Attest voor het beperken van de inhouding op factuur .................................................................. 6
f. Sancties bij nalatigheid van betaling van de inhouding op factuur ................................................. 7
g. Tabel - praktische toepassing van de reglementering ..................................................................... 8
Inleiding
De verplichtingen die aan aannemers van bepaalde werken worden opgelegd door artikel 30bis van de wet van
27 juni 1969 betreffende de sociale zekerheid van de werknemers, zijn gewijzigd. De doorgevoerde wijzigingen
hebben betrekking op het toepassingsgebied van artikel 30bis.
De wet van 29 maart 2012 voert artikel 30ter opnieuw in. Dit artikel heeft dezelfde structuur en dezelfde gevolgen
als artikel 30bis, maar biedt de mogelijkheid om nieuwe activiteitensectoren te integreren in de principes van
hoofdelijke aansprakelijkheid, aangifte van contracten, en inhoudingen op facturen.
Het koninklijk besluit van 17 juli 2013 integreert vanaf 1 september 2013 de bewakings- of toezichtsector (voor de
aangifte van overeenkomsten is de inwerkingtreding op 1 november).
```

### social-security-act-1969 p-c50b6145b1048f05bb01948d (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Art. 30 TOEKOMSTIG RECHT.
<W 1999-01-25/32, art. 66, 016; Inwerkingtreding : 16-02-1999> Onverminderd de bij artikel [2 artikel 28, § 2]2, bepaalde vaste vergoeding, de bij [1 artikel 29]1 bepaalde vaste vergoeding, alsmede de bij artikel 28, § 1, eerste lid, bepaalde bijdrageopslagen en verwijlinteresten, zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
(De Koning bepaalt ook de voorwaarden waaronder de Rijksdienst voor sociale zekerheid aan de lasthebber van de werkgever de kwijtschelding of de vermindering van de forfaitaire vergoeding beoogd in het eerste lid kan toekennen.) <W 2003-12-22/42, art. 243, 022; Inwerkingtreding : 01-01-2004>
[1 Het beroep tegen deze beslissing van de Rijksdienst voor Sociale Zekerheid inzake kwijtschelding of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 6, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(2)<W 2026-05-30/01, art. 118, 094; Inwerkingtreding : 01-01-2027>
Afdeling 2bis. - <W 04-08-1978, art. 61> Betaling door een hoofdelijk aansprakelijke.
```

### social-security-act-1969 p-e912ae67d2080c9e4ec2ce1c (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Art. 30bis.<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
17) teelt van andere meerjarige gewassen;
```

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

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

### royal-decree-38-1967 p-692043f80134e76e962c7885 (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
(8)<W 2018-12-02/10, art. 2, 079; Inwerkingtreding : 01-01-2019>
(9)<W 2018-12-19/04, art. 2, 080; Inwerkingtreding : 01-01-2019>
(10)<W 2022-12-26/01, art. 205, 095; Inwerkingtreding : 01-01-2023>
```

### royal-decree-38-1967 p-2568cc1f49a6be9966f4b97e (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Art. 15/1.[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening
van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten
uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium
ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten
uitvoeren of daartoe werknemers ter beschikking te stellen;
5° sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld
in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1,
derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en
diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap
verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
```

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55
euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het
moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2
nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd
afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat
zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het
Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot
maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren,
na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies
uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of
het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen
vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der
zelfstandigen.
```

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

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

### social-security-act-1969 p-d256381376ae461ceb970f84 (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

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

### social-security-act-1969 p-424476065e5497d5fae724d0 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
De Koning kan eveneens de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op één enkele onderaannemer.
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in § 1, 1°, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge § 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.]7 [9 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]9
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privé-doeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering [3 ...]3.
----------
(1)<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>
(2)<W 2010-06-06/06, art. 51, 041; Inwerkingtreding : 01-07-2011>
(3)<W 2013-05-27/15, art. 47, 047; Inwerkingtreding : 01-08-2013>
(4)<W 2011-11-07/02, art. 19, 043; Inwerkingtreding : 01-09-2012>
(5)<W 2012-03-29/08, art. 61, 044; Inwerkingtreding : 16-04-2012>
(6)<W 2012-12-27/06, art. 38, 046; Inwerkingtreding : 10-01-2013>
(7)<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>
(8)<W 2015-08-10/03, art. 18, 057; Inwerkingtreding : 28-08-2015>
(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(10)<W 2016-12-01/22, art. 3, 065; Inwerkingtreding : 01-01-2017>
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
```

### social-security-act-1969 p-1cb965b4c927929995ec5798 (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Art. 30bis TOEKOMSTIG RECHT.
<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
```

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a; excerpt; retrieve the complete passage with source.passages)

```text
[... 566 characters before]
adat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11
[5 [11 § 3/2.]11 Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in § 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
§ 4. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de §§ 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde 
[... 2365 characters after]
```

### rsz-withholding-contractors-clients-notice p-5db32d1792ae9049d88c4cdb (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
gewassen; 21) voorbereiden van landbouwvelden; 22) opzetten van een teelt; 23) besproeien van gewassen ook vanuit de lucht; 24) snoeien van fruitbomen
en van wijnstokken; 25) overplanten van rijst en uitdunnen van bieten; 26) verhuur van landbouwmachines en -werktuigen met bedieningspersoneel; 27)
ongediertebestrijding (ook konijnen) met betrekking tot de landbouw; 28) exploitatie van irrigatiesystemen voor de landbouw; 29) bosbouw en andere
bosbouwactiviteiten; 30) exploitatie van bossen; 31) verzamelen van in het wild groeiende producten met uitzondering van hout; 32) ondersteunende diensten
in verband met de bosbouw; 33) landschapsverzorging.”
1
3. Aannemer
Onder aannemer dient te worden verstaan:
a. eenieder die zich ertoe verbindt om tegen een prijs werken uit te voeren of te laten uitvoeren voor een
opdrachtgever; het komt aan deze aannemer toe om de werkmeldingen te doen.
De Wet van 8 december 2013 (MB 20/12/2013) preciseert het volgende:
"wordt met de aannemer gelijkgesteld:
• Iedere aannemer die zijn eigen opdrachtgever is, m.a.w. die voor eigen rekening geviseerde werken
(werken in onroerende staat) zelf uitvoert of laat uitvoeren om daarna dat onroerend goed geheel of
gedeeltelijk te vervreemden;
• Iedere aannemer3 (uitgezonderd de Staat, federale instellingen van openbaar nut, de Gewesten, de
Gemeenschappen, de Provincies, de Gemeenten, de openbare instellingen voor sociale zekerheid en
andere publiekrechtelijke rechtspersonen die geen economische activiteit uitoefenen) die voor eigen
rekening geviseerde werken uitvoert, zoals bedoeld in § 1, 1°, a) met uitzondering van schoonmaak-
en/of onderhoudsactiviteiten in de zin van artikel 1, § 1, lid 6, van het koninklijk besluit van 9 februari
```

### programme-act-2023-12-22 p-23d186a4b7dc169a2794c7f9 (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Art. 64. Artikel 95 van de programmawet van 20 december 2020 wordt vervangen als volgt:
"Art. 95. Een bedrag van 103.205.655 (honderd en drie miljoen tweehonderdenvijfduizend zeshonderdvijfenvijftig) USD wordt verrekend ten laste van de vastleggingskredieten van de algemene uitgavenbegroting voor het begrotingsjaar 2020, sectie 14 - FOD Buitenlandse Zaken, Buitenlandse Handel en Ontwikkelingssamenwerking organisatieafdeling 54, activiteitenprogramma 33, basisallocatie 84.23.06.
Dit bedrag zal in 2020 worden vastgelegd en in 5 schijven uitbetaald gedurende de volgende begrotingsjaren:
2020: 20.641.131 USD
2021: 0
2022: 20.641.131 USD
2023: 20.641.131 USD
2024: 41.282.262 USD.".
TITEL 5. - Zelfstandigen
HOOFDSTUK 1. - Register en werkende vennoten en helpers en inhoudingsplicht voor zelfstandigen
Afdeling 1. - Wijzigingen van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen
```

### programme-act-2023-12-22 p-b42e1df68b467648f98073f6 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Art. 65. In hoofdstuk II van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen wordt een artikel 15/1 ingevoegd, luidende:
"Art. 15/1. § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1, derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55 euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2 nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren, na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der zelfstandigen.
§ 2. Met het oog op het bestrijden van sociale fraude en een betere inning van de sociale zekerheidsbijdragen, beheert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een gegevensbank, waarin de in dit artikel bedoelde sociale schulden worden opgenomen van de eveneens in dit artikel bedoelde aannemers en onderaannemers. Daartoe kan het Rijksinstituut een beroep doen op de gegevensbank betreffende de aangifte van werken bedoeld in artikel 30bis, § 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders teneinde de daarin beschikbare gegevens over de aangifte van werken te gebruiken om de aannemers en onderaannemers bedoeld in dit artikel te vatten.
```

### programme-act-2023-12-22 p-79932ee0d71129741260fe12 (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank.
§ 3. Overeenkomstig artikel 20, § 1, vierde lid, c) delen de sociale verzekeringsfondsen de gegevens inzake de openstaande sociale schulden van hun aangeslotenen, hierbij een onderscheid makend tussen de hoofdsom en de aanhorigheden, ten laatste binnen de vijf werkdagen volgend op elke wijziging, mee aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen.
§ 4. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt. De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2.
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan de in § 4 bedoelde verplichting, kan de opdrachtgever of aannemer aan de hand van de gegevens bedoeld in paragraaf 2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit artikel.
§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning bepaalde regels.
De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden, alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder verschillende sociale verzekeringsfondsen.
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privédoeleinden laat uitvoeren.
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering.".
```

### royal-decree-2007-12-27 p-5eb7ac79d1652da70fb81b89 (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Art. 43-44
Tekst
HOOFDSTUK I. [1 - Werkingssfeer van artikel 53, eerste lid, 1°, b, van het Wetboek van de minnelijke en
gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en artikel 30ter van de wet van 27 juni 1969
tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der
Pagina 2 van 9 Copyright Belgisch S taatsblad 18-02-2026
arbeiders]1
----------
(1)<KB 2019-12-20/02, art. 15, 010; Inwerkingtreding : 01-01-2020>
```

### royal-decree-2007-12-27 p-e66fe06fdaeab2b70c6c0a6d (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Artikel 1.[1 Voor de sector van de bewakings- en/of toezichtsdiensten zijn de [2 in artikel 53, eerste lid, 1°, b,
van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]2 en
```

### royal-decree-2007-12-27 p-589fa99b71948c71da8ea551 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
artikel 30ter, § 1, 1°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
betreffende de maatschappelijke zekerheid der arbeiders, bedoelde werken of diensten de activiteiten en
diensten beschreven in het koninklijk besluit van 7 november 1983 tot oprichting en tot vaststelling van de
benaming en van de bevoegdheid van het Paritair Comité voor de bewakings- en/of toezichtsdiensten en tot
vaststelling van het aantal leden ervan.]1
----------
(1)<KB 2013-07-17/22, art. 3, 005; Inwerkingtreding : 01-09-2013>
(2)<KB 2019-12-20/02, art. 16, 010; Inwerkingtreding : 01-01-2020>
HOOFDSTUK II.
<Opgeheven bij KB 2013-10-22/01, art. 1, 006; Inwerkingtreding : 01-11-2013>
Afdeling 1.
<Opgeheven bij KB 2013-10-22/01, art. 1, 006; Inwerkingtreding : 01-11-2013>
```

### royal-decree-2007-12-27 p-01d0268de2b5560e05ca3ee9 (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Art. 2.[1 Voor de vleessector zijnde [3 in artikel 53, eerste lid, 1°, b, van het Wetboek van de minnelijke en
gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]3 en artikel 30ter, § 1, 1°, van de wet van
27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid
der arbeiders, bedoelde werken of diensten :
1° Wat de uitsnijderijen betreft :
a) Ontvangst grondstoffen, hulpgrondstoffen en verpakkingsmateriaal;
b) Primaire opslag;
c) Productie;
d) Finale opslag;
e) Verpakken en etiketteren van het eindproduct;
f) Opslag (gekoeld)en distributie (logistiek).
2° Wat de vleesbereidingen en vleesproducten betreft :
a) Ontvangst grondstoffen, hulpgrondstoffen en verpakkingsmateriaal;
b) Primaire opslag;
c) Grondstofvoorbereiding;
d) Productie van (verse) vleesbereidingen;
e) Productie van vleesproducten;
f) Finale opslag;
g) Verpakken en etiketteren van het eindproduct;
h) Opslag(gekoeld) en distributie(logistiek).
```

### royal-decree-2007-12-27 p-c3c0428bd2f35442e56d5fdb (cited by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
3° Wat het slachten van hoefdieren, gevogelte en konijnen betreft :
a) Ontvangst levende dieren, slachtingsaangifte, lossen en ante mortem-keuring;
b) Primaire opslag,wassen en ontsmetting van veewagens en kisten;
c) slachtproces (onreine deel);
d) Afwerking van het slachtproces (reine deel);
e) Enkel bij gevogelte of konijnen, verpakken en etiketteren van het eindproduct;
f) Opslag (gekoeld) en distributie (logistiek).]1
[2 De activiteiten zoals in het eerste lid vermeld onder 1° tot en met 3° worden enkel beoogd indien deze
activiteiten worden uitgevoerd in een slachthuis, uitsnijderij of een bedrijf voor vleesbereidingen en/of bereidingen
van vleesproducten en die te dien einde een erkenning moeten verkrijgen van het Federaal Agentschap voor de
veiligheid van de voedselketen.
De activiteiten zoals in het eerste lid vermeld onder 1° tot en met 3° worden niet beoogd indien deze
activiteiten worden uitgevoerd in een inrichting die een erkenning 1.1.3 (Slachting op landbouwbedrijven) moet
verkrijgen, zoals voorzien in bijlage 2 van het koninklijk besluit van 16 januari 2006 tot vaststelling van de nadere
regels van de erkenningen, toelatingen en voorafgaande registraties afgeleverd door het Federaal Agentschap
voor de Veiligheid van de Voedselketen.]2
----------
(1)<KB 2013-10-22/01, art. 2, 006; Inwerkingtreding : 01-11-2013>
(2)<KB 2015-12-16/09, art. 1, 008; Inwerkingtreding : 01-07-2015>
(3)<KB 2019-12-20/02, art. 17, 010; Inwerkingtreding : 01-01-2020>
```

### royal-decree-2007-12-27 p-41af165001d1e59c1a43cf1a (context by lk-222ce3e8-f84f-4828-a605-1d25d3ba313a)

```text
Afdeling 2.
<Opgeheven bij KB 2013-10-22/01, art. 1, 006; Inwerkingtreding : 01-11-2013>
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-2fa7ce98a7e12b02d507e30e (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
Art. 6.10.3.1, §2 | Operatoren van bestaande vast opgestelde zendantennes die kennisgevingsplichtig zijn geworden vanaf 31 juli 2022, dienen een kennisgeving in vóór 31 juli 2023. In afwijking van artikel 6.10.2.2bis, § 1, mag de exploitatie worden voortgezet. Een conformiteitsattest vermeld in artikel 6.10.2.2., afgeleverd voor 31 juli 2022 geldt als kennisgeving vermeld in artikel 6.10.2.2bis.
6.14.3, eerste lid | De netbeheerder van een hoogspanningsverbinding houdt een register bij dat de stroombelasting van de hoogspanningsverbindingen in kwartierwaarden bevat. Het voormelde register wordt actueel gehouden en bevat de belastingscijfers voor een periode van minstens één jaar. Als de hoogspanningsverbinding nog geen volledig jaar in gebruik is genomen, bevat het voormelde register alle beschikbare belastingscijfers vanaf de ingebruikname.
6.14.3, tweede lid | De netbeheerder houdt het register, vermeld in het eerste lid, ter beschikking van de toezichthouder of het departement. Op verzoek van de toezichthouder of het departement, bezorgt de netbeheerder een kopie van het register, vermeld in het eerste lid, dat is bijgewerkt tot en met de dag van het voormelde verzoek.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-6613a4be49ceb79993dc5fac (cited by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
ART 16. (vanaf 2026-11-03)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu (VLAREL), wordt beschouwd als een inbreuk:
Algemene gebruikseisen
artikel | wettelijke verplichting
34, §2 | De erkende persoon past de normen en codes van goed praktijk toe die voor het gebruik van de erkenning in het Vlaamse Gewest van toepassing zijn.
34, §3 | De erkende persoon beschikt over een verzekering tot dekking van de burgerrechtelijke aansprakelijkheid, inclusief de beroepsaansprakelijkheid, ten gevolge van het gebruik van de erkenning. In afwijking hiervan zijn de opleidingscentra verzekerd voor de ongevallen, schade en de burgerrechtelijke aansprakelijkheid van leraren en studenten.
34, §4, eerste zin | De attesten, vaststellingen, verslagen en andere documenten die door een erkende persoon worden afgeleverd, zijn voldoende duidelijk en uitgebreid zodat het uit de lezing ervan mogelijk is om na te gaan of aan de reglementaire voorschriften is voldaan.
34, §4, tweede zin | Die attesten, vaststellingen, verslagen en andere documenten worden ondertekend door de erkende persoon.
34, §5, eerste lid | De erkende persoon deelt elke wijziging in de identificatiegegevens, elke wijziging van de gegevens waardoor hij niet meer voldoet aan de erkenningsvoorwaarden of de gebruikseisen, of de definitieve stopzetting van het gebruik van de erkenning onverwijld mee aan de bevoegde afdeling.
34, §5, tweede lid | De erkende persoon stelt aan de bevoegde afdeling alle inlichtingen en documenten ter beschikking waar ze om vraagt met betrekking tot de erkenning en richt zich naar de instructies die door de bevoegde afdeling en de toezichthouders worden gegeven.
34, §6 | Het is de erkende persoon, zelfs na het beëindigen van zijn functie, verboden vertrouwelijke gegevens kenbaar te maken, waarvan hij ten gevolge van zijn opdrachten kennis heeft gekregen.
34, §7 | Overheidspersoneel kan zijn erkenning niet gebruiken als het met betrekking tot de erkenning of de taken van de erkenninghouder een adviserende, toezichthoudende of beslissende functie uitoefent.
34, §8 | De erkende persoon verleent zijn medewerking aan periodieke evaluaties die door de bevoegde afdeling worden opgezet.
34, §9 | De erkende persoon legt jaarlijks en dit ten laatste op 31 mei van het betreffende jaar een bewijs van betaling van de retributie, vermeld in artikel 54/1, §2, voor aan de bevoegde afdeling.
34, §10 | De erkende natuurlijke persoon toont op verzoek van de klant een geldig identiteitsbewijs.
Bijzondere gebruikseisen voor deskundigen
artikel | wettelijke verplichting
35, 1° | De erkende milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 6, 1°, a): 1° beschikt over het behoorlijk onderhouden materiaal dat voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de taken waarvoor de erkenning werd verkregen;
35, 2° | De erkende milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 6, 1°, a): 2° beschikt over de nodige vakliteratuur en technische gegevens over de uit te voeren taken met betrekking tot de erkenning;
35, 3° | De erkende milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 6, 1°, a): 3° bezorgt uiterlijk één maand na het opstellen van het attest van prototypekeuring van een houder, een permanent lekdetectiesysteem of een overvulbeveiliging als vermeld in respectievelijk bijlage 5.17.2, bijlage 5.17.3 en bijlage 5.17.7 van titel II van het VLAREM, een kopie van het attest of verslag dat hij opmaakt naar aanleiding van de prototypekeuring aan het departement;
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-d28623f96ffa02d76d29b474 (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
36, 1° | De erkende milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 6, 1°, b): 1° beschikt over het behoorlijk onderhouden materiaal dat voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de taken waarvoor de erkenning werd verkregen;
36, 2° | De erkende milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 6, 1°, b): 2° beschikt over de nodige vakliteratuur en technische gegevens over de uit te voeren taken met betrekking tot de erkenning;
37, 1° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 1° beschikt minstens over de apparatuur, vermeld in bijlage 8, die bij dit besluit is gevoegd;
37, 2° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 2° kan de nodige software voor het uitvoeren van zijn taken hanteren en de resultaten ervan correct interpreteren;
37, 3° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 3° houdt een kwaliteitshandboek bij dat minstens de inhoud, vermeld in bijlage 7, die bij dit besluit is gevoegd, bevat;
37, 4° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 4° beschikt over de nodige vakliteratuur en gegevens over de uit te voeren taken met betrekking tot de erkenning;
37, 5° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 5° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake de discipline geluid en trillingen door jaarlijks een bijscholing van minstens acht uur te volgen;
37, 6° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 6° keurt de sonometers die door de overheden, belast met de controle op de toepassing van de wet Geluidshinder en de uitvoeringsbesluiten ervan, worden aangeboden, en levert daarvan een attest af dat de deugdelijkheid en de nauwkeurigheid van de apparatuur waarborgt voor een periode van twaalf maanden;
37, 7° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 7° heeft geen rechtstreeks belang in een bedrijf dat apparaten, toestellen of andere akoestische producten die met geluidsmeting of lawaaibestrijding te maken hebben, fabriceert of verhandelt;
37, 8° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 8° houdt de logboeken en de procedures, vermeld in bijlage 7/1, die bij dit besluit is gevoegd, ten minste vijf jaar bij;
37, 9° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 9° kalibreert de meetapparatuur op de tijdstippen die hieronder aangegeven worden, en houdt de resultaten daarvan bij in een logboek: a) eerstelijnskalibratie: ijking van meetapparatuur voor en na elke meting; b) tweedelijnskalibratie: jaarlijkse reciproque ijking van meetapparatuur met behulp van een extern gekalibreerd referentiemeetapparaat; c) derdelijnskalibratie: tweejaarlijkse externe ijking van een referentiemeetapparaat;
37, 10° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 10° houdt de meetgegevens van onderzoeken in het kader van de erkenning ten minste vijf jaar bij.
38, 1°, eerste 18 woorden | De erkende MER-deskundige, vermeld in artikel 6, 1°, d): 1° beschikt over de nodige software voor het voorspellen van effecten van plannen en projecten op mens en milieu ...
38, 1°, laatste 9 woorden | De erkende MER-deskundige, vermeld in artikel 6, 1°, d): 1° ... kan die hanteren en de resultaten ervan correct interpreteren;
38, 2° | De erkende MER-deskundige, vermeld in artikel 6, 1°, d): 2° beschikt over de nodige vakliteratuur en gegevens over de uit te voeren taken met betrekking tot de erkenning;
38, 3° | De erkende MER-deskundige, vermeld in artikel 6, 1°, d): 3° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake de discipline waarvoor hij erkend is, door daarvoor jaarlijks een bijscholing van minstens acht uur te volgen per discipline;
39, 1°, eerste 22 woorden | De erkende VR-deskundige, vermeld in artikel 6, 1°, e): 1° beschikt over de nodige software voor het berekenen van risico's voor mens en milieu bij industriële ongevallen waarbij gevaarlijke stoffen betrokken zijn ...
39, 1°, laatste 9 woorden | De erkende VR-deskundige, vermeld in artikel 6, 1°, e): 1° ... kan die hanteren en de resultaten ervan correct interpreteren;
39, 2° | De erkende VR-deskundige, vermeld in artikel 6, 1°, e): 2° beschikt over de nodige vakliteratuur en gegevens over de uit te voeren taken met betrekking tot de erkenning;
39, 3° | De erkende VR-deskundige, vermeld in artikel 6, 1°, e): 3° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake veiligheidsrapportage door daarvoor jaarlijks een bijscholing van minstens acht uur te volgen;
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-6648b13f702164d72174f466 (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
43/9, §8 | Het erkende opleidingscentrum, vermeld in paragraaf 1, behandelt en onderzoekt klachten, ingediend door de bevoegde afdeling.
43/9, §9 | Het erkende opleidingscentrum, vermeld in paragraaf 1, zorgt ervoor dat de examenjuryleden goed op de hoogte zijn van de relevante examenmethoden en examendocumenten.
43/10, §1, eerste lid | Het erkende opleidingscentrum voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 6, 4°, l), organiseert de opleiding met het bijhorende examen voor personen die het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen willen behalen en organiseert, in voorkomend geval, de bijscholing en het bijscholingsexamen of, in voorkomend geval, het bijscholingsexamen voor personen die het certificaat van bijscholing voor klimaatregelingsapparatuur in bepaalde motorvoertuigen willen behalen. Het erkende opleidingscentrum bepaalt de inhoud van de opleiding en de bijscholing en het examen aan de hand van de onderwerpen, vermeld in de bijlage bij verordening nr. 307/2008.
43/10, §1, derde lid | Het examen bestaat uit twee onderdelen: 1° een theoretisch onderdeel; 2° een praktisch onderdeel.
43/10, §1, vijfde lid | Het erkende opleidingscentrum verifieert de identiteit van de deelnemer bij het examen aan de hand van een geldig identiteitsbewijs.
43/10, §2, eerste lid | Het erkende opleidingscentrum, vermeld in paragraaf 1, reikt binnen een maand na een examen een certificaat van bekwaamheid of, in voorkomend geval, van bijscholing voor klimaatregelingsapparatuur in bepaalde motorvoertuigen uit nadat een persoon de opleiding of, in voorkomend geval, de bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen, of, in voorkomend geval, het bijscholingsexamen vermeld in paragraaf 1.
43/10, §2, tweede lid, eerste zin | Het certificaat bevat minstens de gegevens, vermeld in bijlage 14, die bij dit besluit is gevoegd.
43/10, §2, tweede lid, tweede zin | Voor de opmaak van het certificaat volgt het opleidingscentrum de instructies van de bevoegde afdeling.
43/10, §2, tweede lid, derde zin | Een kopie van het uitgereikte certificaat wordt gedurende ten minste vijf jaar bewaard en ter beschikking gehouden van de bevoegde afdeling en de toezichthouder.
43/10, §2, derde lid | Het erkende opleidingscentrum, vermeld in paragraaf 1, registreert binnen de maand na elk examen het certificaat via de elektronische weg die de bevoegde afdeling vastlegt, waarbij minstens de gegevens, vermeld in bijlage 15, 5° en 10°, die bij dit besluit is gevoegd, aan de bevoegde afdeling worden bezorgd.
43/10, §3, eerste zin | Het erkende opleidingscentrum, vermeld in paragraaf 1, stelt binnen de maand na elk examen een verslag van de examenzitting op.
43/10, §3, tweede zin | Dat verslag wordt ondertekend door de aanwezige examenjuryleden en bevat minstens de gegevens, vermeld in bijlage 15, die bij dit besluit is gevoegd.
43/10, §3, derde zin | Het verslag wordt gedurende ten minste vijf jaar bewaard en ter beschikking gehouden van de bevoegde afdeling en de toezichthouder.
43/10, §5 | Het erkende opleidingscentrum, vermeld in paragraaf 1, beschikt over de nodige infrastructuur, apparatuur, instrumenten en materialen om de opleiding, de bijscholing en de examens, vermeld in paragraaf 1, te organiseren.
43/10, §6 | Het erkende opleidingscentrum, vermeld in paragraaf 1, houdt een register bij met de resultaten van de examens van de voorbije vijf jaar.
43/10, §7, eerste zin | Het erkende opleidingscentrum, vermeld in paragraaf 1, brengt de bevoegde afdeling, minstens een maand voor een opleiding of bijscholing van start gaat , op de hoogte van de plaats en het tijdstip van de geplande opleiding en het bijhorend examen, bijscholing en het bijscholingsexamen of, in voorkomend geval, het bijscholingsexamen.
43/10, §7, tweede zin | Het erkende opleidingscentrum moet, als daarom wordt verzocht door de bevoegde afdeling, personeelsleden de mogelijkheid bieden om de opleidingen, bijscholingen en examens bij te wonen.
43/10, §8 | Het erkende opleidingscentrum, vermeld in paragraaf 1, behandelt en onderzoekt klachten, ingediend door de bevoegde afdeling.
Bijzondere gebruikseisen voor laboratoria
artikel | wettelijke verplichting
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-c5b80920468211aba5e8cc14 (cited by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad; excerpt; retrieve the complete passage with source.passages)

```text
[... 3029 characters before]
cumenten ter beschikking die ze vragen in het kader van de audit.
46, §3, tweede zin | Het erkende laboratorium geeft op verzoek van de bevoegde afdeling het nodige gevolg aan het auditverslag en legt in voorkomend geval een plan van aanpak met corrigerende maatregelen en termijnen van uitvoering voor aan de bevoegde afdeling en het referentielaboratorium van het Vlaamse Gewest.
46, §3, vierde zin | Het erkende laboratorium voert de corrigerende maatregelen uit binnen de termijn die is opgenomen in het goedgekeurde plan van aanpak.
47, eerste zin | Het erkende laboratorium verleent op elk moment toegang tot het laboratorium aan de bevoegde afdeling en de bevoegde personeelsleden van het referentielaboratorium van het Vlaamse Gewest.
47, tweede zin | Het erkende laboratorium, vermeld in artikel 6, 5°, c), verleent bovendien op elk moment toegang tot het laboratorium aan de subentiteit van het Departement Omgeving, bevoegd voor bodembescherming.
48, eerste lid | Het erkende laboratorium beschikt voor ten minste één parameter per discipline waarvoor het erkend is, over een ISO/IEC 17025-accreditatie met betrekking tot de te volgen methoden, vermeld in artikel 45. Voor de overige parameters waarvoor het laboratorium erkend is, wordt ISO/IEC 17025 met betrekking tot de te volgen methoden, vermeld in artikel 45, toegepast.
48, tweede lid, 17e tot en met 34e woord | ... op voorwaarde dat het ISO/IEC 17025 met betrekking tot de te volgen methoden, vermeld in artikel 45, toepast: ...
49, eerste zin | Op de verslagen en andere documenten die afgeleverd worden door een erkend laboratorium, wordt een erkenningslogo aangebracht en wordt duidelijk vermeld voor welke uitgevoerde monsternemingen, metingen, beproevingen en analyses het laboratorium erkend is en voor welke niet.
49, tweede zin | De verslagen en andere documenten worden gedurende ten minste vijf jaar bewaard en ter beschikking gehouden van de bevoegde afdeling en het referentielaboratorium van het Vlaamse Gewest.
50, §1, eerste zin | Alle gegevens van de monsternemingen, metingen, beproevingen en analyses die nuttig kunnen zijn, worden bijgehouden en blijven op dusdanige wijze bewaard dat een controle mogelijk is, zowel op het verloop van de verrichtingen als op de wijze waarop de resultaten verkregen zijn.
50, §1, tweede zin | Die gegevens blijven gedurende ten minste drie jaar bewaard en worden ter beschikking gehouden van de bevoegde afdeling en het referentielaboratorium van het Vlaamse Gewest.
50, §2, eerste lid | Het erkende laboratorium stelt over de uitgevoerde monsternemingen, metingen, beproevingen en analyses telkens een verslag op dat op zijn minst de volgende gegevens bevat: 1° de naam en hoedanigheid van de persoon die de monsters genomen heeft, de volledige identificatie van de monsters en de datum van de monsterneming; 2° het resultaat van de uitgevoerde monsternemingen, metingen, beproevingen en analyses, met vermelding van de gebruikte methode, de meet- en analyseomstandigheden en, in voorkomend geval, de afwijkingen van de monsternemingsmethode, de meet- en analysemethode en de reden daarvoor.
50, §2, tweede lid, eerste zin | Als een erkend laboratorium als vermeld in artikel 6, 5°, e) of f), analyses heeft uitbesteed aan andere erkende laboratoria, vermeldt het an
[... 322 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-59659a2e4b5cd14d5a6e1bd4 (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
52 | Het erkende laboratorium, vermeld in artikel 6, 5°, c), stelt de adviezen met betrekking tot het besluit van de Vlaamse Regering van 24 oktober 2014 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van de steunregelingen van het gemeenschappelijk landbouwbeleid op, conform de Code van goede praktijk bodembescherming.
53/1, §1, eerste zin | Voor bepaalde door de minister vastgestelde monsternemingen en analyses die uitgevoerd worden in het kader van het Mestdecreet of de uitvoeringsbesluiten ervan, wordt een aanmelding gedaan door het erkende laboratorium, vermeld in artikel 6, 5°, d), aan de Mestbank via een webapplicatie die de Mestbank ter beschikking stelt.
53/1, §2, eerste zin | Het erkende laboratorium, vermeld in artikel 6, 5°, d), bezorgt van elke aangemelde monsterneming de analyseresultaten aan de Mestbank.
53/1, §3, eerste lid | Het erkende laboratorium, vermeld in artikel 6, 5°, d), zorgt dat er een gps-datalogger gebruikt wordt bij de monsternemingen.
53/1, §3, tweede lid, eerste zin | Voor bepaalde door de minister vastgestelde monsternemingen worden de dataloggegevens in gps exchange format (gpx) bezorgd aan de Mestbank via een webapplicatie die de Mestbank ter beschikking stelt.
53/1, §4 | Het erkende laboratorium, vermeld in artikel 6, 5°, d), bewaart de resultaten van de kwaliteitscontrole als vermeld in het BAM gedurende ten minste vijf jaar en houdt deze ter beschikking van de Mestbank en het referentielaboratorium van het Vlaamse Gewest.
53/1, §5 | Het erkende laboratorium, vermeld in artikel 6, 5°, d), bewaart het gpx-bestand met de dataloggegevens en het monsternameformulier die de monsternemer aanlevert gedurende ten minste vijf jaar en houdt dat bestand en formulier ter beschikking van de Mestbank en het referentielaboratorium van het Vlaamse Gewest.
53/1, §6, eerste lid | Het erkende laboratorium, vermeld in artikel 6, 5°, d), organiseert een opleiding voor een monsternemer die geregistreerd wil worden. De onderdelen van de inhoud van de opleiding zijn opgenomen in bijlage 23, die bij dit besluit is gevoegd.
53/1, §6, tweede lid | Het erkende laboratorium reikt een bevoegdheidsverklaring uit aan een monsternemer nadat hij de opleiding gevolgd heeft en voldoet aan de eisen die het laboratorium vastgelegd heeft in de procedure voor de opleiding die in het kwaliteitssysteem van het erkende laboratorium opgenomen is.
53/1, §6, derde lid | Als het erkende laboratorium een monsternemer die het geregistreerd heeft, niet langer bevoegd acht, meldt het laboratorium dat onmiddellijk aan de Mestbank, met opgave van de reden waarom het de bevoegdheidsverklaring heeft ingetrokken.
53/1, §8 | Het erkende laboratorium, vermeld in artikel 6, 5°, d), zorgt dat bij de monsternemingen van de bodem de geregistreerde monsternemer conform het kwaliteitssysteem van het erkende laboratorium en het BAM werkt.
53/1, §9 | Het erkende laboratorium, vermeld in artikel 6, 5°, d), zorgt dat de geregistreerde monsternemer gedurende de monsternemingen over het nodige materiaal, vermeld in het BAM, beschikt.
53/2, eerste lid, eerste zin | Voor bepaalde door de minister vastgelegde monsternemingen en analyses die uitgevoerd worden in het kader van het besluit van de Vlaamse Regering van 24 oktober 2014 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van de steunregelingen van het gemeenschappelijk landbouwbeleid, moet het erkende laboratorium, vermeld in artikel 6, 5°, c), een rapportering van de analyseresultaten bezorgen aan de subentiteit van het Departement Omgeving, bevoegd voor bodembescherming.
53/2, §1, eerste en tweede zin | Voor alle monsternemingen die uitgevoerd worden in het kader van het besluit van de Vlaamse Regering van 24 oktober 2014 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van de steunregelingen van het gemeenschappelijk landbouwbeleid doet het erkende laboratorium, vermeld in artikel 6, 5°, c), een aanmelding bij de subentiteit van het Departement Omgeving, bevoegd voor bodembescherming. De aanmelding wordt gedaan via een webapplicatie.
53/2, §2, eerste lid | Het erkende laboratorium, vermeld in artikel 6, 5°, c), zorgt dat er een gps-datalogger gebruikt wordt bij de monsternemingen.
53/2, §2, tweede lid, eerste zin | Het gpx-bestand met de dataloggegevens wordt bezorgd aan de subentiteit van het Departement Omgeving, bevoegd voor bodembescherming, via een webapplicatie.
53/2, §3 | Het erkende laboratorium, vermeld in artikel 6, 5°, c), bewaart de resultaten van de kwaliteitscontrole als vermeld in het BOC gedurende ten minste vijf jaar en houdt deze ter beschikking van het departement en het referentielaboratorium van het Vlaamse Gewest.
53/2, §4 | Het erkende laboratorium, vermeld in artikel 6, 5°, c), bewaart het gpx-bestand met de dataloggegevens en het monsternameformulier die de monsternemer aanlevert, en het advies als vermeld in de Code van goede praktijk bodembescherming gedurende ten minste vijf jaar en houdt dat bestand, formulier en advies ter beschikking van het departement en het referentielaboratorium van het Vlaamse Gewest.
53/2, §5, eerste lid | Het erkende laboratorium, vermeld in artikel 6, 5°, c), organiseert een opleiding voor een monsternemer die geregistreerd wil worden. De onderdelen van de inhoud van de opleiding zijn opgenomen in bijlage 23, die bij dit besluit is gevoegd.
53/2, §5, tweede lid | Het erkende laboratorium reikt een bevoegdheidsverklaring uit aan een monsternemer nadat hij de opleiding gevolgd heeft en voldoet aan de eisen die het laboratorium vastgelegd heeft in de procedure voor de opleiding die in het kwaliteitssysteem van het erkende laboratorium opgenomen is.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (cited by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
ART 20. (vanaf 2026-04-01)
De volgende regelingen worden opgeheven:
1° het besluit van de Vlaamse regering van 28 april 2000 betreffende de administratieve geldboete voor het overtreden van een stakingsbevel, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juli 2023;
2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het laatst gewijzigd bij besluit van de Vlaamse Regering van 31 januari 2025;
3° het besluit van de Vlaamse Regering van 4 september 2009 betreffende de selectiecriteria en de vergoedings-, presentie- en reiskostenregeling van de leden van de Hoge Raad voor de Handhavingsuitvoering, gewijzigd bij het besluit van de Vlaamse Regering van 9 februari 2018;
4° het Handhavingsbesluit Ruimtelijke Ordening van 9 februari 2018, gewijzigd bij het besluit van 7 juli 2023;
5° het ministerieel besluit van 23 juli 2020 over het model tot aanvraag van een minnelijke schikking inzake ruimtelijke ordening;
6° het ministerieel besluit van 11 februari 2022 over het model tot aanvraagformulier en herstelattest inzake ruimtelijke ordening.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9821ac0879adc3b2676e99bd (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
ART 1. (vanaf 2026-04-01)
Dit besluit wordt aangehaald als: het Omgevingshandhavingsbesluit van 23 mei 2025.
```

### flemish-vlarel-2010 p-e00d196c29741582874d3a6e (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
ART. 85. (vanaf 2011-01-01)
Bijlage IV, V, VI en de regel met de woorden « artikel 1.3.3.1, 3° » en de woorden « De erkende milieudeskundige moet verder over een kwaliteitshandboek beschikken » van bijlage VII van hetzelfde besluit worden opgeheven.
De regels met de volgende woorden van bijlage IX van hetzelfde besluit worden opgeheven :
19, derde zin | De technicus is ertoe gehouden binnen de 14 kalenderdagen na datum van de beslissing tot intrekking van de erkenning het origineel van zijn erkenningsbewijs ervan aan de afdeling te bezorgen.
20, § 1 | Verplichtingen van een erkende technicus § 1. De erkende technicus verstrekt aan de afdeling of aan de toezichthoudende ambtenaar alle inlichtingen en documenten die gevraagd worden, en toont het materiaal dat hij gebruikt bij het uitvoeren van de keuring, de onderhoudsbeurt of de verwarmingsaudit.
20, § 2 | Verplichtingen van een erkende technicus § 2. De erkende technicus stelt de afdeling binnen een maand per aangetekend schrijven in kennis van elke wijziging in de gegevens die verband houden met zijn erkenning.
21, § 1, tweede zin | Het certificaat wordt opgemaakt volgens het model in bijlage V bij dit besluit.
27, § 1 | Verplichtingen van een erkend opleidingscentrum § 1. Het erkende opleidingscentrum meldt tijdens de erkenningsperiode zonder verwijl elke wijziging in de gegevens die tot de erkenning geleid hebben aan de afdeling.
27, § 2 | Verplichtingen van een erkend opleidingscentrum § 2. Het erkende opleidingscentrum licht de afdeling vooraf en tijdig in over de geplande lessen en examens.
27, § 3 | Verplichtingen van een erkend opleidingscentrum § 3. Het erkende opleidingscentrum deelt de afdeling al de inlichtingen mee en stelt aan de afdeling alle documenten ter beschikking waar ze om vraagt.
```

### flemish-vlarel-2010 p-83cc2f4d52fb3f634ae36861 (cited by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
ART. 86. (vanaf 2011-01-01)
Aan hetzelfde besluit wordt een bijlage XXII toegevoegd, die als bijlage 11 bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-d952434149ff1c8eae488079 (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
ART. 87. (vanaf 2011-01-01)
De volgende regelingen worden opgeheven :
1° het koninklijk besluit van 2 april 1974 houdende de voorwaarden en modaliteiten voor de erkenning van de laboratoria en lichamen die, in het kader van de bestrijding van de geluidshinder, belast zijn met het beproeven van en de controle op apparaten en inrichtingen, gewijzigd bij het koninklijk besluit van 15 april 1977 en de besluiten van de Vlaamse Regering van 12 december 2008 en 29 mei 2009;
2° het besluit van de Vlaamse Regering van 22 maart 1984 tot vaststelling van de voorwaarden voor de erkenning van laboratoria ter uitvoering van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer, gewijzigd bij de besluiten van de Vlaamse Regering van 7 januari 1992, 29 juni 1994 en 29 mei 2009;
3° het besluit van de Vlaamse Regering van 23 maart 1989 houdende organisatie van de milieueffectbeoordeling van bepaalde categorieën van hinderlijke inrichtingen, gewijzigd bij de besluiten van de Vlaamse Regering van 27 april 1994, 25 januari 1995, 24 mei 1995, 4 februari 1997, 10 maart 1998, 23 april 2004, 10 december 2004, 7 maart 2008 en 4 december 2009;
4° het besluit van de Vlaamse Regering van 23 maart 1989 houdende bepaling voor het Vlaamse Gewest van de categorieën van werken en handelingen, andere dan hinderlijke inrichtingen, waarvoor een milieueffectrapport is vereist voor de volledigheid van de aanvraag om bouwvergunning, gewijzigd bij de besluiten van de Vlaamse Regering van 25 januari 1995, 4 februari 1997, 10 maart 1998, 10 december 2004, 7 maart 2008 en 4 december 2009;
5° het besluit van de Vlaamse Regering van 29 juni 1994 tot vaststelling van de voorwaarden voor de erkenning van laboratoria voor wateranalyse, gewijzigd bij de besluiten van de Vlaamse Regering van 23 april 2004 en 7 maart 2008.
```

