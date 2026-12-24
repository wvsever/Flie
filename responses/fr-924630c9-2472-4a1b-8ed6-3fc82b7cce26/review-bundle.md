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
  "seconds": 11.4,
  "detail": "run by the remote factory executor at 7296a53ad6c21026990126b5a96b15aec78d6e05"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at 7296a53ad6c21026990126b5a96b15aec78d6e05"
 }
]
```

## lk-0779cf71-3265-4015-9623-866e26f582de

- inputSha256: `b05c575b87219f0ac47b61833e4806914ea4453a838754ecebcddbd2638bbe63`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-62f5b1b07e136da829f175aa (context), social-security-act-1969/p-c17d9b1881032ca4403351b9 (cited), social-security-act-1969/p-810194da1ba63880aac46468 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0779cf71-3265-4015-9623-866e26f582de","kind":"deadline","title":"RSZ logs each consulting undertaking's connection data for five years (art. 12, § 4, future law)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-c17d9b1881032ca4403351b9","quote":"Voor bewijsdoeleinden krijgt de onderneming die de gegevensbanken raadpleegt een login toegewezen. Haar verbindingsgegevens worden opgeslagen in de gegevensbanken en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-c17d9b1881032ca4403351b9","quote":"Het gebruik van deze gegevensbanken is onderworpen aan de naleving van het beleid inzake het gebruik van de gegevensbanken."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-c17d9b1881032ca4403351b9","quote":"<W 2024-05-15/19, art. 202, 092; Inwerkingtreding : 01-01-2027>"}],"actor":{"text":"An undertaking that consults the RSZ withholding databases.","evidenceIds":["e1"]},"action":{"text":"Receives a login for evidential purposes; its connection data are stored in the databases.","evidenceIds":["e1"]},"conditions":[{"text":"Use of the databases is subject to compliance with the database usage policy.","evidenceIds":["e2"]}],"timing":[{"text":"Connection data are kept for five years from the date of entry.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Future-law version (Act of 15 May 2024, art. 202; entry into force recorded by Justel as 1 January 2027, possibly earlier by royal decree). Flie's own record of checks is a separate matter; this text concerns RSZ's log."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-08fab884-fb5a-4549-81c3-2440e1767fe0

- inputSha256: `8956430162ed8c8e4b31c1f4b65e8890199a8676231390a8d24ef7bde3074b26`
- dependencyDigests: `{}`
- passages: rsz-withholding-overview/p-50b3ddc74eb1764916032b11 (context), rsz-withholding-overview/p-0ee4bffe381d021be804e4ae (cited), rsz-withholding-overview/p-1110af1bbcfa3b670675303f (context), social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (cited), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-08fab884-fb5a-4549-81c3-2440e1767fe0","kind":"definition","title":"Factors creating a PDOK (construction fund) social debt for invoice withholding","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-overview","passageId":"p-0ee4bffe381d021be804e4ae","quote":"De onderneming valt onder de bevoegdheid van het Paritair Comité van het bouwbedrijf (PC 124), maar niet alle gegevens met betrekking tot de brutovergoedingen van de werknemers tot en met het voorlaatste vervallen kwartaal zijn in het bezit van het PDOK; en/of"},{"id":"e2","sourceId":"rsz-withholding-overview","passageId":"p-0ee4bffe381d021be804e4ae","quote":"De onderneming is meer dan € 70,00 aan bijdragen verschuldigd in het stelsel van weerverlet- en getrouwheidszegels; en/of"},{"id":"e3","sourceId":"rsz-withholding-overview","passageId":"p-0ee4bffe381d021be804e4ae","quote":"De buitenlandse onderneming die niet geïdentificeerd is als actieve werkgever in België, maar die een buitenlands identificatienummer heeft en die onder het toepassingsgebied van PC 124 valt wat betreft de betaling van een bijdrage voor weerverlet– en de getrouwheidszegels."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid."},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Voor de toepassing van diezelfde bepaling wordt beschouwd geen schuldenaar te zijn ten overstaan van een Fonds voor bestaanszekerheid, de werkgever"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van de Patronale Dienst voor Organisatie voor Kontrole van de Bestaanszekerheidsstelsels (PDOK)"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels."},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"}],"actor":{"text":"A PC 124 (construction) employer (law; guidance: undertaking). RSZ guidance also lists a foreign undertaking with a foreign identification number that falls under PC 124 for weather and loyalty stamp contributions.","evidenceIds":["e1","e3","e5"]},"action":{"text":"Is treated as having a social debt towards the Fund (PDOK) if not all gross pay data of its manual workers ('arbeiders'; guidance: 'werknemers') up to the penultimate elapsed quarter are available to PDOK, or if it owes more than EUR 70.00 in contributions for the loyalty and weather-delay stamps (law: art. 30bis § 3, seventh paragraph, and § 3/1, second paragraph; guidance agrees). RSZ guidance lists as a third item a foreign undertaking not identified as an active employer in Belgium but with a foreign identification number and within PC 124 for the stamp contributions; no archived law text states this item.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"timing":[{"text":"Gross pay data up to and including the penultimate elapsed quarter.","evidenceIds":["e1","e4","e6"]}],"quantities":[{"text":"More than EUR 70.00 owed in loyalty and weather-delay stamp contributions.","evidenceIds":["e2","e7"]}],"limitations":["Source is an archived RSZ guidance web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","LR5 improvement 2026-12-11: the earlier note to verify the EUR 70.00 figure and the PDOK conditions against art. 30bis § 3/1 is answered and removed: the archived law (art. 30bis § 3, seventh paragraph, and § 3/1, second paragraph, of the Act of 27 June 1969, current version) confirms both factors for a PC 124 employer and speaks of 'arbeiders', not 'werknemers'. The foreign-undertaking item is now a separate, guidance-only item."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-118ac8a1-9d76-4463-944f-abb3d7fa735f

- inputSha256: `902a38ba728338f020d31dc03eee47250a24b75b767c26f305b91e6babdb0776`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-07a31f6a647d23be01194a45 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (context), social-security-act-1969/p-607c26f11d8a3271ab153e8c (context), social-security-act-1969/p-932230bae82cddc3a1f7442d (cited), social-security-act-1969/p-af1069c8c6ad47cdba6ebd46 (context), social-security-act-1969/p-c50b6145b1048f05bb01948d (context), social-security-act-1969/p-e912ae67d2080c9e4ec2ce1c (cited), social-security-act-1969/p-a964831a4a1f524fc32f8353 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-118ac8a1-9d76-4463-944f-abb3d7fa735f","kind":"obligation","title":"Partners in a temporary or silent partnership are jointly liable among themselves for sums owed under art. 30bis (§ 6)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-932230bae82cddc3a1f7442d","quote":"De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008>"}],"actor":{"text":"Partners of a temporary commercial partnership, silent partnership or partnership (maatschap).","evidenceIds":["e1"]},"action":{"text":"Are jointly and severally liable among themselves for the sums the partnership owes under art. 30bis. The future-law version repeats this.","evidenceIds":["e1","e2"]},"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (the amending footnotes for those changes are outside the cited passages). Check which version applies on the date concerned.","Partnership forms were renamed by the Code of Companies and Associations; the mapping was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-267340fe-3146-4f8f-91cf-41c97bdad85f

- inputSha256: `eb01a73268501f3ec80a761f8242b7451da475346ab75a9a6d980611780a91c8`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-07a31f6a647d23be01194a45 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), social-security-act-1969/p-607c26f11d8a3271ab153e8c (context), social-security-act-1969/p-932230bae82cddc3a1f7442d (cited), social-security-act-1969/p-af1069c8c6ad47cdba6ebd46 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-267340fe-3146-4f8f-91cf-41c97bdad85f","kind":"definition","title":"Persons treated as the declaring contractor: own-account developers and contractors, and persons required to give prior safety notice (art. 30bis, § 7)","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in "},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]14"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"met uitzondering van de activiteiten van reiniging en/of onderhoud"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"(14)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-932230bae82cddc3a1f7442d","quote":"a) iedere aannemer die zijn eigen opdrachtgever is"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"bedoelde werken voor eigen rekening uitvoert"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comit"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"die ook werk in onroerende staat zijn in de zin van artikel 19"},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>"}],"actor":{"text":"Persons treated as the contractor for the § 7 declaration.","evidenceIds":["e1"]},"action":{"text":"Are: (a) a contractor that is its own principal, that is a contractor that itself carries out, or has carried out, the works of § 1, 1°, a) for its own account in order afterwards to sell the property wholly or partly; (b) a contractor that carries out the works of § 1, 1°, a) for its own account; (c) for the works of § 1, 1°, b), the person who must give the prior notice under the Welfare Act of 4 August 1996.","evidenceIds":["e1","e2","e8","e5"]},"exceptions":[{"text":"Under (b), the State, the federal public-interest institutions, the Regions, the Communities, the provinces, the municipalities, the public social security institutions and other public-law legal persons that carry out no economic activity are excluded; also excluded are cleaning and/or maintenance activities within art. 1 § 1, sixth paragraph, of the royal decree of 9 February 1971 that are also work in immovable property within art. 19 § 2, 2°, third paragraph, of the VAT Code (both qualifiers apply).","evidenceIds":["e3","e4","e9","e10"]}],"timing":[{"text":"The public-body and cleaning/maintenance exclusions were inserted by art. 205 of the Act of 15 May 2024 with effect from 1 April 2022 according to Justel. The future-law version keeps the assimilation.","evidenceIds":["e6","e7"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (the amending footnotes of the future-law text, including footnote 16, Act of 15 May 2024 art. 203, in force 1 January 2027 according to the annotation, are in passage p-2cb6eaeb3ed75a7ea7fd01ac). Check which version applies on the date concerned.","Independent review 2026-12-10 noted that art. 30bis § 7 b) refers to the sixth paragraph of art. 1 § 1 of the royal decree of 9 February 1971, whereas Programme Act of 26 December 2022 art. 22, 2° (as amended in 2023) refers to the fifth paragraph for the same notion; which is right cannot be settled without the 1971 decree, which is not archived. The Justel annotation dates the public-body and cleaning exclusions from 1 April 2022 (Act of 15 May 2024 art. 205); the amending Act's own commencement article was not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-01","evidenceIds":["e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-2e3e088f-b5f5-49fe-af35-2fd582983ab4

- inputSha256: `ff6f1403602d5fc794c7517f2ab0cc44ec196a6beb012d8638fce014ea2e7c1c`
- dependencyDigests: `{"lk-498e3469-f72f-4cb8-9afc-41b1f1b6a437": "dccf788bc5ef8d475c82b0d09cb3d0a0145b551cbf26e206acd9a5194da05aa9", "lk-9631fe56-5fad-4ded-a28e-4db3142ba139": "4920ae56fdfa7c35129e9e7a0ec16545de88663be0bfcd0f50b402014f205bd6"}`
- passages: rsz-withholding-overview/p-50b3ddc74eb1764916032b11 (context), rsz-withholding-overview/p-0ee4bffe381d021be804e4ae (cited), rsz-withholding-overview/p-1110af1bbcfa3b670675303f (cited), social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (cited), social-security-act-1969/p-07a31f6a647d23be01194a45 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), rsz-withholding-overview/p-15102e6e1a637ccfb9a85a4c (context), social-security-act-1969/p-f4131786eca0c3495969a230 (context), social-security-act-1969/p-62f5b1b07e136da829f175aa (cited), social-security-act-1969/p-c17d9b1881032ca4403351b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2e3e088f-b5f5-49fe-af35-2fd582983ab4","kind":"definition","title":"Factors creating an RSZ social debt for invoice withholding: art. 30bis, § 3 and § 3/1 (default) and RSZ's 'and/or' listing (guidance reading)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-overview","passageId":"p-0ee4bffe381d021be804e4ae","quote":"De onderneming heeft niet alle vereiste DmfA-aangiften ingediend, tot en met die voor het voorlaatste afgelopen kwartaal; en/of"},{"id":"e2","sourceId":"rsz-withholding-overview","passageId":"p-0ee4bffe381d021be804e4ae","quote":"De onderneming is de RSZ een bedrag van meer dan 2.500 euro verschuldigd in de vorm van bijdragen, opslagen, forfaitaire vergoedingen, verwijlintresten of gerechtskosten; en/of"},{"id":"e3","sourceId":"rsz-withholding-overview","passageId":"p-0ee4bffe381d021be804e4ae","quote":"De werkgever valt onder de bevoegdheid van het Paritair Comité van het Bouwbedrijf (PC 124) en heeft de voorschotten voorzien in artikel 34bis, §1 en 2 van het koninklijk besluit van 28 november 1969 niet correct betaald; en/of"},{"id":"e4","sourceId":"rsz-withholding-overview","passageId":"p-0ee4bffe381d021be804e4ae","quote":"heeft de gevorderde bedragen niet betaald binnen de 30 dagen na het verzenden van een aangetekende ingebrekestelling."},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"aan de genoemde Rijksdienst alle ge"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comit"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"Als sociale schulden worden ook beschouwd de sommen die opge"},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"},{"id":"e12","sourceId":"rsz-withholding-overview","passageId":"p-1110af1bbcfa3b670675303f","quote":"die onder het sociale statuut der zelfstandigen vallen."},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"Voor de toepassing van paragraaf 2 verstaat men onder sociale schulden, het geheel van de sommen die verschuldigd zijn door een werkgever aan de Rijksdienst voor Sociale Zekerheid."},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan."},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"},{"id":"e17","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"<W 2016-12-01/22, art. 2, 065; Inwerkingtreding : 01-01-2017>"}],"actor":{"text":"An undertaking in scope (debtor side) with respect to RSZ.","evidenceIds":["e1"]},"action":{"text":"Reading of the legal instrument (default): under art. 30bis, § 3, seventh paragraph and § 3/1 of the Act of 27 June 1969 an employer is a debtor towards RSZ, and subject to withholding, if it has not sent all required declarations up to the penultimate elapsed quarter; or, as an employer outside PC 124, owes RSZ more than EUR 2,500 in contributions, increases, fixed fees, late interest or legal costs; or, as a PC 124 employer, has not paid the provisions determined by art. 34bis of the royal decree of 28 November 1969, which for a PC 124 employer replaces the EUR 2,500 test ('in afwijking van het streepje dat voorafgaat'). For the RSZ withholding databases, debts under a payment plan whose instalments the debtor proves are strictly respected are not taken into account (art. 12, § 3, second paragraph; see the exceptions), so such debts do not count towards the EUR 2,500 test. Sums claimed under joint liability that remain unpaid 30 days after a registered formal notice are also social debts (art. 30bis, § 3, fifth to eighth paragraphs). RSZ's guidance lists the same factors with 'and/or' (see the conditions).","evidenceIds":["e1","e4","e5","e6","e7","e8","e9","e10","e15"]},"conditions":[{"text":"Guidance reading, different from the default: RSZ's overview lists the factors as alternatives joined by 'and/or', including both 'owes RSZ more than EUR 2,500' and (PC 124 employers) 'has not correctly paid the art. 34bis advances (§ 1 and 2)'. Read literally, a PC 124 employer owing more than EUR 2,500 would be a debtor even if its provisions are paid; under § 3/1 it is not, because the provisions test replaces the EUR 2,500 test. The default is the legal instrument; the guidance wording does not change it, and the status published by RSZ is what Flie should show, not a computed one.","evidenceIds":["e2","e3"]},{"text":"The criteria apply to undertakings identified as active employers at RSZ and to the other undertakings the overview's following passage lists (not carried over in full here; see lk-90720c23-a27b-45e2-84ec-7ec14f0e62b7).","evidenceIds":["e12"]}],"exceptions":[{"text":"Art. 30bis, § 3/1, third indent: for an employer under the joint committee for construction (PC 124), payment of the art. 34bis provisions applies instead of the EUR 2,500 limit; the declarations test still applies. Binding text; see lk-498e3469-f72f-4cb8-9afc-41b1f1b6a437.","evidenceIds":["e8","e9"]},{"text":"Payment-plan exclusion (art. 12, § 3, second paragraph, of the same Act, in force in its current wording since 1 January 2017): for the RSZ databases of art. 12, § 2, which tell a principal or contractor whether it must withhold on its co-contractor's invoices, debts for which the debtor obtained a payment plan from RSZ or a subsistence-security fund without court procedure or enforcement order, or by a court decision that has become final, are not taken into account to decide whether debts exist, provided the debtor proves that the instalments are strictly respected. See lk-9631fe56-5fad-4ded-a28e-4db3142ba139.","evidenceIds":["e13","e14","e15"]}],"timing":[{"text":"DmfA returns up to and including the penultimate elapsed quarter; joint-liability claims unpaid 30 days after a registered formal notice.","evidenceIds":["e1","e4"]},{"text":"Art. 30bis, § 3/1 was inserted by art. 45 of the Act of 21 December 2018 and has applied since 1 April 2019 (footnote 11 of the archived consolidation).","evidenceIds":["e11"]}],"quantities":[{"text":"Default reading: an employer outside PC 124 is a debtor if it owes more than EUR 2,500 to RSZ (contributions, increases, fixed fees, late interest or legal costs); owing no more than EUR 2,500 is not a debt for this purpose (art. 30bis, § 3/1), counting only debts not covered by a strictly respected payment plan (art. 12, § 3, second paragraph, for the withholding databases). The guidance says 'more than EUR 2,500'.","evidenceIds":["e2","e7","e15"]}],"limitations":["Source is an archived RSZ guidance web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","Initial review (Fable and Opus): the guidance's 'and/or' listing was checked against art. 30bis, § 3/1 (archived Act, in force 1 April 2019, read). For PC 124 employers the provisions test replaces the EUR 2,500 test; the guidance's wording ('correctly paid', '§ 1 en 2' of art. 34bis) differs from the Act's 'de provisies betaald hebben die bepaald zijn bij artikel 34bis'. The act is the default and the guidance wording is kept as a separate reading. Whether this guidance-versus-law difference needs an entry in the open-question register is for the register's owner (not edited here). Art. 34bis of the royal decree of 28 November 1969 itself was not read. The 30-day rule for joint-liability sums agrees with art. 30bis, § 3, fifth, sixth and eighth paragraphs.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","Only the RSZ factors are covered; the same overview passage lists PDOK, FBZB and RSVZ factors, which are not carried over. The Act's fund test (art. 30bis, § 3/1, second paragraph) is in lk-498e3469-f72f-4cb8-9afc-41b1f1b6a437.","LR5 improvement 2026-12-12: added the payment-plan exclusion of art. 12, § 3, second paragraph (passage p-62f5b1b07e136da829f175aa; record lk-9631fe56-5fad-4ded-a28e-4db3142ba139) as an exception with a DEPENDS_ON edge, because an employer whose debts above the threshold are all under a strictly respected payment plan is not counted as having debts in the withholding databases. Limit: art. 12, § 3 states the exclusion 'for the application of paragraph 2' (the databases, which have evidential force for the laws the King lists; that list was not read); art. 30bis, § 3/1 does not repeat it, so whether it also governs a joint-liability assessment made outside the databases is not stated in the saved texts and stays unknown. The King may add further excluded cases ('Naast de gevallen bepaald door de Koning'); none were read."],"relationships":[{"type":"DEPENDS_ON","target":"lk-498e3469-f72f-4cb8-9afc-41b1f1b6a437","evidenceIds":["e5","e7","e8"],"note":"lk-498e3469 records the binding debtor test of art. 30bis, § 3/1 on which the default reading here rests. Not CONFLICTS_WITH: after correction both records state the reading of the legal instrument; the guidance's 'and/or' wording is kept here only as a separate, non-default reading."},{"type":"DEPENDS_ON","target":"lk-9631fe56-5fad-4ded-a28e-4db3142ba139","evidenceIds":["e13","e15"],"note":"lk-9631fe56-5fad-4ded-a28e-4db3142ba139 records art. 12, § 3, second paragraph: debts under a strictly respected payment plan are not taken into account for the withholding databases, which qualifies the 'more than EUR 2,500' factor of the default reading."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30bis, Art. 12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-30c9c4b6-29a3-4843-9381-1ef4c8bd567d

- inputSha256: `f744ada7adc1b0751781ea145d257e084db49143d4830ddbdad997ec1c2807af`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (cited), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-b6ff24808159ae86777dbf21 (context), social-security-act-1969/p-8899f3390ee9a107ba7d658a (cited), social-security-act-1969/p-607c26f11d8a3271ab153e8c (context), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-30c9c4b6-29a3-4843-9381-1ef4c8bd567d","kind":"obligation","title":"Joint liability for a co-contractor's social debts when it had debts at contract conclusion, capped at the price excl. VAT (art. 30bis, § 3)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"De opdrachtgever die voor de in "},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"vermelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde."},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer."},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"wordt beperkt tot 65 pct. wanneer de"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-8899f3390ee9a107ba7d658a","quote":"De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde."},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in "},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"bedoelde hoofdelijke aansprakelijkheid niet toegepast."},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld."},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in "},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"vermelde werken uitsluitend voor priv"},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"Men verstaat onder eigen sociale schulden, "},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>"}],"actor":{"text":"A principal or contractor that engages, for art. 30bis works, a contractor or subcontractor with social debts at the time the contract is concluded.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Is jointly and severally liable for the payment of its co-contractor's social debts.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The liability also covers social debts arising during performance of the contract, and debts of partners of a temporary or silent partnership acting as (sub)contractor.","evidenceIds":["e5","e6"]},{"text":"Who has social debts follows § 3, seventh paragraph ('eigen sociale schulden': sums that may be owed to RSZ or a subsistence-security fund as employer, with the deemed-debtor rules) and the § 3/1 thresholds, recorded in lk-779d3696-bfdc-4084-9c84-e2ecd192aafc.","evidenceIds":["e14"]}],"exceptions":[{"text":"Where the § 4 withholding and payment to RSZ were made correctly at each payment of part or all of the price to a (sub)contractor that had social debts at the moment of payment, the § 3 joint liability does not apply (§ 4, fourth paragraph; see lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f).","evidenceIds":["e9","e10"]},{"text":"The article does not apply to a natural-person principal having the works carried out exclusively for private purposes (§ 10).","evidenceIds":["e12","e13"]}],"quantities":[{"text":"Capped at the total price of the works entrusted, excluding VAT; limited to 65% where the tax joint liability of art. 54, § 4, of the Recovery Code is applied to the same principal or contractor.","evidenceIds":["e4","e7"]},{"text":"The future-law version keeps the same cap.","evidenceIds":["e8"]},{"text":"Where the withholding was not made correctly at each payment, the amounts actually paid to RSZ are deducted from the amount for which the principal or contractor is held liable (§ 4, fifth paragraph).","evidenceIds":["e11"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (the amending footnotes for those changes are outside the cited passages). Check which version applies on the date concerned.","Flie's withholding feature only records counterparty checks by hand (ADR 0041); this proposition does not authorise any automatic withholding, payment or block.","LR5 improvement 2026-12-11: added from the archived current text of art. 30bis the discharge by correct withholding at each payment (§ 4, fourth paragraph), the deduction of amounts paid (§ 4, fifth paragraph), the private-purpose natural-person principal exclusion (§ 10) and a pointer to the debtor definition and § 3/1 thresholds. Unlike art. 30ter, § 5 of art. 30bis in the archived text has no paragraph capping claims and surcharges at the co-contractor's debt, so none is recorded."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-36a64107-8337-4258-b03c-b88e9eb77551

- inputSha256: `db7f1e9c42155fa8678e10c14dc43474ca2760cb57847fa1555a2f907dbe965c`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-63490c14082e0a2dd21008eb (context), royal-decree-2014-02-11/p-05589211e3b61fe065fc616f (cited), royal-decree-2014-02-11/p-d09c68cacab759c5260617ca (context), checkinatwork-amendment-royal-decree-2026-09-16/p-c603c4996ac6e7824e269587 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-8277d5f64c7644bb84f890c4 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-f546d0b63c25d6d5a5e07ee9 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (context), programme-act-2026/p-6393a50b6bff817441c78085 (cited), programme-act-2026/p-53b2450c31c8663d5ce8efed (context), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (context), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (cited), welfare-act-1996/p-0a8f45901d2b6dd94223209b (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), rsz-ciao-leaflet-construction/p-4edcc0eb2095a8d3b70bae2e (cited), rsz-ciao-leaflet-construction/p-adb995d376d6050a86c68b41 (cited), rsz-ciao-leaflet-construction/p-e269421b5f32aa4a895c40c4 (context), workinginbelgium-check-in-and-out-at-work/p-a53c00ce5168b386219d146c (context), workinginbelgium-check-in-and-out-at-work/p-b2dd237a13f00425e4e4ca50 (cited), workinginbelgium-check-in-and-out-at-work/p-3259d9da7471d04c34726735 (context), nar-advice-2465-attendance-registration/p-d037e9c12335499c2a8986ae (cited), nar-advice-2465-attendance-registration/p-ff8c879ceb6c69353102cf94 (cited), nar-advice-2465-attendance-registration/p-3e98360e5e84f441bf0d12c0 (context), nar-advice-2465-attendance-registration/p-4285dc389eb540e669b39235 (context), rsz-checkinatwork-rest-user-guide-1-4/p-04504bc7505f89f235039925 (context), rsz-checkinatwork-rest-user-guide-1-4/p-e443d6b05121348681387164 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-f2d5dd83c742baa894a3013d (context), rsz-checkinatwork-rest-user-guide-1-4/p-1926ae2ebd268f41dcf50512 (context), rsz-checkinatwork-rest-user-guide-1-4/p-8f50e2c9980143797eee9e2d (cited), rsz-checkinatwork-rest-user-guide-1-4/p-27f47c25ea1f28fe65969d35 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-e43bae0c241df0173962e51e (cited), rsz-checkinatwork-rest-user-guide-1-4/p-ac55d5ce24a101d7f4eff046 (context), rsz-checkinatwork-rest-user-guide-1-4/p-dbd65c389457370263d6b869 (context), rsz-checkinatwork-rest-user-guide-1-4/p-8570e9f1a7a71062027cf3ef (cited), rsz-checkinatwork-rest-user-guide-1-4/p-10ac2734eda6b523211c7270 (context), royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-36a64107-8337-4258-b03c-b88e9eb77551","kind":"obligation","title":"Royal decree 11 February 2014 art. 7, 1° to 3°: identifiers in each presence registration","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"Art. 7. Bij de registratie van de aanwezigheden dienen de volgende gegevens te worden meegedeeld :"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"het nummer van het Rijksregister bedoeld in artikel 2, tweede lid, van de wet van 8 augustus 1983"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"kunnen die gegevens worden vervangen door het nummer van het ontvangstbewijs L1"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"het ondernemingsnummer van de onderneming waarvoor de werknemer prestaties verricht"},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007"},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"bedoelde voorafgaande melding voor gedetacheerde werknemers."},{"id":"e7","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-8277d5f64c7644bb84f890c4","quote":"Art. 3. In artikel 7, 4"},{"id":"e8","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-8277d5f64c7644bb84f890c4","quote":"wordt de laatste zin, die aanvangt met de woorden \"Wanneer een registratie\" en eindigt met de woorden \"te worden meegedeeld.\", opgeheven."},{"id":"e9","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e10","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e11","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"Art. 124. In artikel 31ter"},{"id":"e12","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;"},{"id":"e13","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;"},{"id":"e14","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007"},{"id":"e15","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."},{"id":"e16","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"geeft de volgende gegevens weer :"},{"id":"e17","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"de identificatiegegevens van de natuurlijke persoon;"},{"id":"e18","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;"},{"id":"e19","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;"},{"id":"e20","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;"},{"id":"e21","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e22","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"De Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131 verplicht de aanwezigheidsregistratie IN en OUT voor werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton."},{"id":"e23","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt."},{"id":"e24","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Meer informatie volgt binnenkort op de portaalpagina van Check in and out at work."},{"id":"e25","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-4edcc0eb2095a8d3b70bae2e","quote":"at work, waar je de nodige gegevens invult en de"},{"id":"e26","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"aanmelden met Itsme of de MyGov app."},{"id":"e27","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"via eIDAS of e-mail TOTP."},{"id":"e28","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"Activeer de geolocatie op de smartphone."},{"id":"e29","sourceId":"workinginbelgium-check-in-and-out-at-work","passageId":"p-b2dd237a13f00425e4e4ca50","quote":"Als u geen Belgisch rijksregisternummer of BIS-nummer hebt, zal er een nummer aangemaakt worden."},{"id":"e30","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-ff8c879ceb6c69353102cf94","quote":"blemen die voortvloeien uit de geolokalisatie van personen die op bouwplaatsen"},{"id":"e31","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-d037e9c12335499c2a8986ae","quote":"De Raad wijst op het belang van geolokalisatie, zowel om veiligheidsredenen als"},{"id":"e32","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"De werker, geïdentificeerd aan de hand van zijn INSZ;"},{"id":"e33","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"De arbeidsplaats, geïdentificeerd aan de hand van geografische coördinaten of een adres;"},{"id":"e34","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"De datum en het tijdstip van registratie;"},{"id":"e35","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"De referte naar de aangifte in Catena waaraan de registratie gekoppeld is."},{"id":"e36","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-8f50e2c9980143797eee9e2d","quote":"De datum waarop de IN of OUT heeft"},{"id":"e37","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-8f50e2c9980143797eee9e2d","quote":"ssin Ja"},{"id":"e38","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-27f47c25ea1f28fe65969d35","quote":"van de werkgever (Belgische werkgever)"},{"id":"e39","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-27f47c25ea1f28fe65969d35","quote":"werkgever (buitenlandse werkgever)"},{"id":"e40","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e43bae0c241df0173962e51e","quote":"Ja de klant/opdrachtgever en de aangever"},{"id":"e41","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-8570e9f1a7a71062027cf3ef","quote":"CIAO_32 Termijn voor ontvangst van de registratie"},{"id":"e46","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Inwerkingtreding : 1 april 2014"}],"actor":{"text":"Person or party making a presence registration.","evidenceIds":["e1"]},"action":{"text":"Communicate the national register number (or Crossroads Bank BIS number), the enterprise number of the company for which the work is done (or the self-employed person's own or helped enterprise), and the identification number of the declaration of works under art. 30 of the royal decree of 27 December 2007.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"RSZ guidance for Check in and out at work from 1 April 2027 (leaflet and Working in Belgium page, INSTRUCTION, not law): a person registering in the Check in and out at work service itself (directly, or through a QR code or web link from the employer) signs in with itsme or the MyGov app, or, for non-Belgians, eIDAS or e-mail TOTP, fills in the necessary data and must activate geolocation on the smartphone; a person without a Belgian national register or BIS number gets a number created when first signing in with eIDAS. The National Labour Council (advice 2.465, preparatory, not law) stresses geolocation for safety and control and asks for solutions to its practical problems.","evidenceIds":["e25","e26","e27","e28","e29","e30","e31"]},{"text":"RSZ's REST user guide 1.4 of 3 September 2026 (rsz-checkinatwork-rest-user-guide-1-4, technical guidance, INSTRUCTION, not law): every IN and OUT message sent through the webservice carries the same fields: the worker's INSZ (11 digits), the type (IN or OUT), the date and time the IN or OUT took place, the employer for whom it is registered (Belgian enterprise number or, for a foreign employer, its VAT number), the workplace (coordinates or address) and the Catena declaration reference of the contract between the client/principal and the declarant. Compared with art. 7: 1° corresponds to the INSZ, 2° to the employer field; the decree's 3° (identification number of the declaration of works) appears as the Catena declaration reference, which the guide does not equate with the declaration-of-works number.","evidenceIds":["e32","e33","e34","e35","e36","e37","e38","e39","e40","e41"]}],"exceptions":[{"text":"For foreign employees or self-employed persons subject to Limosa prior notification, the identifier may be replaced by the L1 receipt number.","evidenceIds":["e3","e6"]}],"timing":[{"text":"Points 1° to 3° are not amended by the royal decree of 16 September 2026, whose only change to art. 7 is the repeal of the last sentence of 4° from 1 January 2027; the identifiers therefore stay the same before and after that date as far as this decree is concerned.","evidenceIds":["e7","e8","e9","e10"]},{"text":"From 1 January 2027 the Welfare Act itself (art. 31ter, § 2, first paragraph, as amended by Programme Act art. 124) lists the data the registration system or other method shows: 1° identification of the person; 2° site address or geographic description; 3° capacity; 4° employer identification for an employee; 5° for a self-employed person or helper, the enterprise number of his own or the helped enterprise; 6° the time of registration of each arrival on and each departure from the site; 7° the identification number of the declaration of works under art. 30 of the royal decree of 27 December 2007. The decree's art. 7, 1° to 3° keys (national register or BIS number or L1, enterprise number, declaration-of-works number) match the Act's 5° and 7° and the identification in 1°; the Act adds a time for each departure.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"RSZ guidance (Checkinatwork portal notice of 30 July 2026, INSTRUCTION, not law): the Programme Act of 30 May 2026, arts. 124 to 131, requires IN and OUT presence registration for works in immovable property (except cleaning) and delivery of ready-mixed concrete; Check in and out at work is RSZ's online service for these registrations, and more information is to follow on its portal page.","evidenceIds":["e22","e23","e24"]}],"limitations":["Text in force until 31 December 2026: the archived Justel consolidation of royal-decree-2014-02-11, updated only to 19 December 2022. The amendment from 1 January 2027 is verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998, Dutch) and agrees with the Gazette excerpt royal-decree-2026-09-16 of 25 September 2026; its art. 8 puts the decree in force on 1 January 2027. Justel has no consolidated version of the 2014 decree from 2027 yet, so the amended wording stated here is reconstructed from the amending instructions and stays to be checked against a consolidation. Amendments between 19 December 2022 and 16 September 2026, if any, were not checked.","Programme Act of 30 May 2026 art. 124 read in programme-act-2026 (amending wording); 1° to 4° and the resulting 5° to 7° of art. 31ter, § 2 read in the archived consolidated welfare-act-1996, which already shows the 2027 wording. Art. 31ter, § 2 lists what the system shows, while the decree's art. 7 lists what is communicated at registration; how a departure is communicated (same keys, separate message) is not stated in either text. RSZ guidance now archived (rsz-ciao-leaflet-construction, workinginbelgium-check-in-and-out-at-work) says the person registers arrival and departure personally, signs in with a recognised digital key and must activate geolocation, but it does not list the data fields of an IN or OUT message or say whether the decree's keys are repeated for a departure; geolocation appears in guidance only, not in art. 7 or art. 31ter, § 2 as read. How a departure is sent through an employer's system is now described by RSZ's REST user guide 1.4 (guidance, not law): the same keys are sent with type OUT. Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8.","Restricted official identifiers; see ADR 0019 in the project. Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Opus review 2026-12-10: the condition said the National Labour Council stresses geolocation for safety and control, but quote e30 only carried the practical problems; the Council's own sentence on the importance of geolocation was added. Claims unchanged.","Follow-up 2026-12-10: RSZ's REST user guide 1.4 (rsz-checkinatwork-rest-user-guide-1-4, guidance, not law) lists the fields of an IN or OUT message; a condition compares them with art. 7, 1° to 3°. Still open: the guide has no field for the Limosa L1 receipt number of the decree's exception (it identifies foreign workers by an INSZ or BIS number and checks Limosa afterwards), no separate field for a self-employed person's own enterprise number, and it does not say that its Catena reference is the declaration-of-works number of 3°. The archived OpenAPI 1.4.1 (no indexed passages, read for context) marks the Catena reference as not required on creation, the guide as required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e46"],"note":"Start date that Justel shows for the royal decree of 11 February 2014; the archived consolidation shows no later amendment of the parts of Art. 7 quoted here. The changes from 1 January 2027 described in this record do not alter those parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-38d3de0b-d1fb-4004-ac00-42b3322d7405

- inputSha256: `c4ad3d3734ffe6968410a181c5e62ba623dbf1cc354ca7d5d1c8842d3f4b5e55`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-05589211e3b61fe065fc616f (context), royal-decree-2014-02-11/p-d09c68cacab759c5260617ca (cited), royal-decree-2014-02-11/p-cc87c613fed49858e80450a0 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-8277d5f64c7644bb84f890c4 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-f546d0b63c25d6d5a5e07ee9 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-4ee23068a98e01805696b683 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-rest-user-guide-1-4/p-50448e0cddc6d6b5e135d684 (context), rsz-checkinatwork-rest-user-guide-1-4/p-68ff7c556e98df0f784ab6a0 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-49fb52ccdb1b96151cf17087 (context), rsz-checkinatwork-employer-management-guide/p-22a7fc9a1fe8fc55b1ac4e79 (context), rsz-checkinatwork-employer-management-guide/p-08256e122ca28d6ea4e0212b (cited), rsz-checkinatwork-employer-management-guide/p-c4d9f8f7caa2883fb6a3ebde (context), royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-38d3de0b-d1fb-4004-ac00-42b3322d7405","kind":"definition","title":"Royal decree 11 February 2014 art. 8: information derived from the registration keys","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-d09c68cacab759c5260617ca","quote":"Art. 8. De inlichtingen voortvloeiend uit de in artikel 7 vermelde unieke identificatiesleutels zijn:"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-d09c68cacab759c5260617ca","quote":"voor de identificatiegegevens van de natuurlijke persoon : naam, voornamen, nationaliteit en geboortedatum;"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-d09c68cacab759c5260617ca","quote":"Volgende hoedanigheden worden in aanmerking genomen : werknemer, zelfstandige, werkgever, vertegenwoordiger van de opdrachtgever"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-d09c68cacab759c5260617ca","quote":"voor de identificatiegegevens van de werkgever wanneer de natuurlijke persoon een werknemer is : het ondernemingsnummer, de naam, het adres en de rechtsvorm;"},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-d09c68cacab759c5260617ca","quote":"Ingeval van anticipatieve registratie, het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd."},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-d09c68cacab759c5260617ca","quote":"de geografische omschrijving van de ligging van de tijdelijke of de mobiele bouwplaats"},{"id":"e7","sourceId":"royal-decree-2014-02-11","passageId":"p-d09c68cacab759c5260617ca","quote":"Ingeval van onmiddellijke registratie, het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd."},{"id":"e8","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-f546d0b63c25d6d5a5e07ee9","quote":"Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6"},{"id":"e9","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-f546d0b63c25d6d5a5e07ee9","quote":"het tijdstip van de registratie: het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens."},{"id":"e10","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e11","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e12","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-68ff7c556e98df0f784ab6a0","quote":"givenName : string : de voornaam"},{"id":"e13","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-68ff7c556e98df0f784ab6a0","quote":"familyName : string : de familienaam"},{"id":"e14","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-68ff7c556e98df0f784ab6a0","quote":"name : string : benaming van de werkgever"},{"id":"e15","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-08256e122ca28d6ea4e0212b","quote":"Werkplaats: het adres van de werkplaats dat is verkregen door de omzetting van de gps-"},{"id":"e18","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Inwerkingtreding : 1 april 2014"}],"actor":{"text":"Presence-registration database.","evidenceIds":["e1"]},"action":{"text":"Information derived from the art. 7 keys covers the person's name, first names, nationality and birth date; the workplace location (postal address, geographic description or geolocated coordinates); the capacity in which the person works (employee, self-employed, employer, principal's representative, the management in charge of the design and the management in charge of supervising the execution (each, if a natural person, or its representative), project coordinator, execution coordinator); employer or co-contractor identification; and the registration time.","evidenceIds":["e1","e2","e3","e4","e6"]},"conditions":[{"text":"RSZ guidance (REST user guide 1.4 and CIaO Management guide, not law): a registration read back carries the worker's first name and family name and the employer's name, which the sender does not supply, and the workplace address obtained by converting the GPS coordinates or entered manually; this matches the decree's derived information.","evidenceIds":["e12","e13","e14","e15"]}],"timing":[{"text":"Until 31 December 2026: for immediate and anticipatory registration, the time at which the sent data are recorded in the database (RSZ timestamp on receipt); for anticipatory registration the same applies when the data are changed or cancelled under art. 10.","evidenceIds":["e5","e7"]},{"text":"From 1 January 2027 point 6° is replaced: the registration time is the time at which the sent data are recorded in the database, for which RSZ places a timestamp on receipt; the distinction between immediate and anticipatory registration and the reference to changes or cancellations under art. 10 disappear (royal decree of 16 September 2026, arts. 4 and 8). Points 1° to 5° are not amended.","evidenceIds":["e8","e9","e10","e11"]}],"limitations":["Text in force until 31 December 2026: the archived Justel consolidation of royal-decree-2014-02-11, updated only to 19 December 2022. The amendment from 1 January 2027 is verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998, Dutch) and agrees with the Gazette excerpt royal-decree-2026-09-16 of 25 September 2026; its art. 8 puts the decree in force on 1 January 2027. Justel has no consolidated version of the 2014 decree from 2027 yet, so the amended wording stated here is reconstructed from the amending instructions and stays to be checked against a consolidation. Amendments between 19 December 2022 and 16 September 2026, if any, were not checked, and title 6, chapter 1 of the Programme Act of 30 May 2026 (in force on the same date) is archived as programme-act-2026 and was read on 9 December 2026 (see the follow-up below).","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: title 6, chapter 1 (arts. 124 to 131) of the Programme Act of 30 May 2026 is archived as `programme-act-2026` (Justel) and was read now. It amends arts. 31ter, § 2, 31quater, § 2, 31quinquies, 31sexies and 31septies of the Welfare Act and art. 132/1 of the Social Penal Code; it does not amend the royal decree of 11 February 2014 itself, and arts. 129 and 131 leave the start to the King, at the latest 1 January 2027. Art. 124 changes the data listed in art. 31ter, § 2, first paragraph, of the Act: 5° the enterprise number of a self-employed person or helper, 6° the time of registration of each arrival on and each departure from the site, and 7° the identification number of the declaration of works. Art. 8 of the decree as amended from 1 January 2027 mentions neither the departure time nor the declaration number; for a reviewer this is a gap between the Act and the decree, not a contradiction of the claims, which describe the decree. Claims unchanged.","Follow-up 2026-12-10: RSZ's REST user guide 1.4 and CIaO Management guide (guidance) show the derived name and address data in read-back; a condition was added. The limitation on amendments between 19 December 2022 and 16 September 2026 stays: the bill, committee report 024 and Council of State advice 79.084/16 do not list amendments to the 2014 decree.","Improvement 2026-12-10 (reviewer findings): the start date of 1 January 2027 is that of the royal decree of 16 September 2026, art. 8 (legislation). RSZ and FOD WASO guidance gives 1 April 2027 for the new construction regime; that conflict is recorded in lk-967f1df8-7ac8-4563-b2f0-690eba381d53 and in the open-question register and is not settled here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e18"],"note":"Start date that Justel shows for the royal decree of 11 February 2014; the archived consolidation shows no later amendment of the parts of Art. 8 quoted here. The changes from 1 January 2027 described in this record do not alter those parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-498e3469-f72f-4cb8-9afc-41b1f1b6a437

- inputSha256: `dccf788bc5ef8d475c82b0d09cb3d0a0145b551cbf26e206acd9a5194da05aa9`
- dependencyDigests: `{"lk-9631fe56-5fad-4ded-a28e-4db3142ba139": "4920ae56fdfa7c35129e9e7a0ec16545de88663be0bfcd0f50b402014f205bd6"}`
- passages: social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (cited), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-8899f3390ee9a107ba7d658a (context), social-security-act-1969/p-607c26f11d8a3271ab153e8c (cited), social-security-act-1969/p-932230bae82cddc3a1f7442d (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), social-security-act-1969/p-f4131786eca0c3495969a230 (context), social-security-act-1969/p-62f5b1b07e136da829f175aa (cited), social-security-act-1969/p-c17d9b1881032ca4403351b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-498e3469-f72f-4cb8-9afc-41b1f1b6a437","kind":"threshold","title":"Not a debtor for the employer's own social debts (art. 30bis, § 3, seventh paragraph): declarations sent, at most EUR 2,500 owed; PC 124 provisions paid; fund debts at most EUR 70 (art. 30bis, § 3/1)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"aan de genoemde Rijksdienst alle ge"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"voor de werkgever die ressorteert onder het paritair comit"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"die valt onder bevoegdheid van het paritair comit"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van de Patronale Dienst voor Organisatie voor Kontrole van de Bestaanszekerheidsstelsels (PDOK)"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-607c26f11d8a3271ab153e8c","quote":"- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"Als sociale schulden worden ook beschouwd de sommen die opge"},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"Voor de toepassing van paragraaf 2 verstaat men onder sociale schulden, het geheel van de sommen die verschuldigd zijn door een werkgever aan de Rijksdienst voor Sociale Zekerheid."},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid"},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan."},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"<W 2016-12-01/22, art. 2, 065; Inwerkingtreding : 01-01-2017>"}],"actor":{"text":"An employer assessed under art. 30bis, § 3, seventh paragraph.","evidenceIds":["e1"]},"action":{"text":"Is not considered a debtor towards RSZ if it sent all required declarations up to the penultimate elapsed quarter and owes no more than EUR 2,500 in contributions, surcharges, fixed fees, interest or legal costs.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Towards a subsistence-security fund, an employer is not a debtor if, cumulatively, it falls under the joint committee for construction (PC 124), all gross wage data for workers up to the penultimate elapsed quarter are available to PDOK (via DmfA or direct declarations), and it owes no more than EUR 70.00 as contribution for the financing of the loyalty and bad-weather stamps.","evidenceIds":["e5","e6","e7"]},{"text":"Limit of the test: sums claimed under joint liability are also considered social debts (§ 3, eighth paragraph), which § 3/1 does not address.","evidenceIds":["e10"]}],"exceptions":[{"text":"For an employer under the joint committee for construction, instead of the EUR 2,500 limit, it must have paid the provisions of art. 34bis of the royal decree of 28 November 1969.","evidenceIds":["e3","e4"]},{"text":"Payment-plan exclusion (art. 12, § 3, second paragraph, of the same Act, in force in its current wording since 1 January 2017): for the RSZ databases of art. 12, § 2, which tell a principal or contractor whether it must withhold on its co-contractor's invoices, debts for which the debtor obtained a payment plan from RSZ or a subsistence-security fund without court procedure or enforcement order, or by a court decision that has become final, are not taken into account to decide whether debts exist, provided the debtor proves that the instalments are strictly respected. See lk-9631fe56-5fad-4ded-a28e-4db3142ba139.","evidenceIds":["e11","e12","e13"]}],"timing":[{"text":"Art. 30bis, § 3/1 was inserted by art. 45 of the Act of 21 December 2018 and has applied since 1 April 2019 (footnote 11 of the archived consolidation).","evidenceIds":["e9"]}],"quantities":[{"text":"RSZ limit EUR 2,500.00; fund limit EUR 70.00 owed for the loyalty and bad-weather stamps contribution.","evidenceIds":["e2","e7"]},{"text":"The future-law version repeats the EUR 70.00 fund limit.","evidenceIds":["e8"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (the amending footnotes for those changes are outside the cited passages). Check which version applies on the date concerned.","Art. 34bis of the royal decree of 28 November 1969 (PC 124 provisions) was not read here. The PC 124 derogation replaces only the EUR 2,500 indent; the declarations indent still applies.","Scope of the test: § 3/1 applies 'for the application of paragraph 3, seventh paragraph', i.e. to the employer's own social debts. Sums claimed under joint liability (§ 3, fifth and sixth paragraphs) are also considered social debts (§ 3, eighth paragraph), so an employer meeting § 3/1 can still be shown as a debtor for unpaid joint-liability sums.","Quotes e1, e3 and e5 stop before a character the archived page replaced with a placeholder; the claims rest on the surrounding text, which was read in full.","RSZ's own overview page (guidance) lists the same debtor factors with 'and/or' and treats the PC 124 provisions as an alternative to the EUR 2,500 test, not a replacement; that is lk-2e3e088f-b5f5-49fe-af35-2fd582983ab4, which now states this record's reading as its default and keeps the guidance wording as a separate reading. This record is the binding reference for the § 3/1 test, read together with the payment-plan exclusion of art. 12, § 3, second paragraph (lk-9631fe56-5fad-4ded-a28e-4db3142ba139).","Flie's withholding feature only records counterparty checks by hand (ADR 0041); this proposition does not authorise any automatic withholding, payment or block.","LR5 improvement 2026-12-12: added the payment-plan exclusion of art. 12, § 3, second paragraph (passage p-62f5b1b07e136da829f175aa; record lk-9631fe56-5fad-4ded-a28e-4db3142ba139) as an exception with a DEPENDS_ON edge, because an employer whose debts above the threshold are all under a strictly respected payment plan is not counted as having debts in the withholding databases. Limit: art. 12, § 3 states the exclusion 'for the application of paragraph 2' (the databases, which have evidential force for the laws the King lists; that list was not read); art. 30bis, § 3/1 does not repeat it, so whether it also governs a joint-liability assessment made outside the databases is not stated in the saved texts and stays unknown. The King may add further excluded cases ('Naast de gevallen bepaald door de Koning'); none were read."],"relationships":[{"type":"DEPENDS_ON","target":"lk-9631fe56-5fad-4ded-a28e-4db3142ba139","evidenceIds":["e11","e13"],"note":"lk-9631fe56-5fad-4ded-a28e-4db3142ba139 records art. 12, § 3, second paragraph: for the withholding databases, debts under a strictly respected payment plan are not taken into account, so the EUR 2,500 and EUR 70 amounts and the PC 124 provisions test are applied to the remaining debts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30bis, Art. 12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-55bab137-79b8-4951-8d4d-8d053fce4ad9

- inputSha256: `430e329261886c078f76397012d323b94bf8825b21706061d8805dae57e76b8a`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-99e3eef37f1c437e07ceb8fe (context), rsz-royal-decree-1969/p-d34f6e5d72c90a30c98b5148 (cited), rsz-royal-decree-1969/p-97ef76e6d7bee5e8980722f7 (cited), rsz-royal-decree-1969/p-086894168c50d100063a6252 (context), rsz-royal-decree-1969/p-6d841aa0e232cf1ca917ff7e (context), rsz-royal-decree-1969/p-140429cdeb48216b26b267fa (cited), rsz-royal-decree-1969/p-45c406120bd821f8a5a285e7 (context), rsz-royal-decree-1969/p-52573a8ddf3aefc1ef19bf42 (context), rsz-royal-decree-1969/p-4df1edfe35f129b667a03ebb (cited), rsz-royal-decree-1969/p-7c6c2126877ad1e46e68d0f9 (context), rsz-royal-decree-1969/p-e5b4ea8013efe96c543edc68 (context), rsz-royal-decree-1969/p-31eb33aa4714c070f7f2c9a4 (cited), rsz-royal-decree-1969/p-eaa01d816f871706b590a854 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-55bab137-79b8-4951-8d4d-8d053fce4ad9","kind":"threshold","title":"RSZ royal decree 1969 art. 19bis: meal vouchers are wage; electronic meal vouchers not granted to replace or convert wage (save non-contributory eco-cheques) are not wage only if all para. 2 conditions are met, among them a collective or written individual agreement, one per day actually worked (reconciled by the end of the month after the quarter), in the worker's name, valid 12 months for a meal or ready-to-eat food, an employer share of at most EUR 8.91, a worker share of at least the art. 20 second-meal value, a pay-slip mention, a balance check, a recognised issuer and no cost to the worker; vouchers for days with company-restaurant meals below cost are wage unless used wholly for that meal","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-d34f6e5d72c90a30c98b5148","quote":"Het voordeel toegekend onder de vorm van een maaltijdcheque wordt als loon beschouwd."},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-d34f6e5d72c90a30c98b5148","quote":"de toekenning van de maaltijdcheque moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-d34f6e5d72c90a30c98b5148","quote":"Deze overeenkomst moet schriftelijk zijn"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-d34f6e5d72c90a30c98b5148","quote":"het aantal toegekende maaltijdcheques moet gelijk zijn aan het aantal dagen waarop de werknemer normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust verricht."},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-d34f6e5d72c90a30c98b5148","quote":"Uiterlijk de laatste dag van de eerste maand die volgt op het kwartaal wordt het aantal cheques in overeenstemming gebracht met het aantal dagen waarop de werknemer tijdens het kwartaal prestaties heeft verricht"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-d34f6e5d72c90a30c98b5148","quote":"de maaltijdcheque wordt op naam van de werknemer afgeleverd;"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-d34f6e5d72c90a30c98b5148","quote":"de elektronische maaltijdcheque heeft een geldigheidsduur van twaalf maanden"},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-d34f6e5d72c90a30c98b5148","quote":"de tussenkomst van de werkgever in het bedrag van de maaltijdcheque mag ten hoogste [9 8,91 euro]9 per maaltijdcheque bedragen."},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-97ef76e6d7bee5e8980722f7","quote":"de tussenkomst van de werknemer bedraagt ten minste het bedrag van de raming van de tweede maaltijd, bedoeld in artikel 20, tweede lid."},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-140429cdeb48216b26b267fa","quote":"Tweede maaltijd (hoofdmaaltijd) : 1,09 euro;"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-97ef76e6d7bee5e8980722f7","quote":"(9)<KB 2025-11-10/01, art. 1, 256; Inwerkingtreding : 01-01-2026>"},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-d34f6e5d72c90a30c98b5148","quote":"Een maaltijdcheque mag niet gecumuleerd worden met een onkostenvergoeding voor een zelfde maaltijd voor dezelfde dag."},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-d34f6e5d72c90a30c98b5148","quote":"Indien een maaltijdcheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid, is"},{"id":"e14","sourceId":"rsz-royal-decree-1969","passageId":"p-d34f6e5d72c90a30c98b5148","quote":"is echter wel toepasselijk op maaltijdcheques die worden verleend ter vervanging of ter omzetting van ecocheques die niet bijdrageplichtig voor de sociale zekerheid zijn."},{"id":"e15","sourceId":"rsz-royal-decree-1969","passageId":"p-d34f6e5d72c90a30c98b5148","quote":"worden de maaltijdcheques voor dagen waarvoor de werknemer het voordeel van artikel 19,"},{"id":"e16","sourceId":"rsz-royal-decree-1969","passageId":"p-d34f6e5d72c90a30c98b5148","quote":"geniet, als loon beschouwd, tenzij die maaltijdcheques integraal worden aangewend om dat voordeel te verwerven."},{"id":"e17","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"het verschaffen van eetmalen beneden de kostprijs in het bedrijfsrestaurant;"},{"id":"e18","sourceId":"rsz-royal-decree-1969","passageId":"p-d34f6e5d72c90a30c98b5148","quote":"Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst."},{"id":"e19","sourceId":"rsz-royal-decree-1969","passageId":"p-d34f6e5d72c90a30c98b5148","quote":"het bedrag van de maaltijdcheque mag niet hoger zijn dan dat toegekend bij collectieve arbeidsovereenkomst in dezelfde onderneming, die de hoogste nominale waarde van de maaltijdcheque bepaalt."},{"id":"e20","sourceId":"rsz-royal-decree-1969","passageId":"p-d34f6e5d72c90a30c98b5148","quote":"Hij mag enkel worden gebruikt ter betaling van een eetmaal of voor de aankoop van verbuiksklare voeding."},{"id":"e21","sourceId":"rsz-royal-decree-1969","passageId":"p-97ef76e6d7bee5e8980722f7","quote":"Het aantal elektronische maaltijdcheques en het brutobedrag ervan, verminderd met het persoonlijk aandeel van de werknemer, worden vermeld op de afrekening"},{"id":"e22","sourceId":"rsz-royal-decree-1969","passageId":"p-97ef76e6d7bee5e8980722f7","quote":"gebruik van de elektronische maaltijdcheques kan de werknemer het saldo en de geldigheidsduur nagaan"},{"id":"e23","sourceId":"rsz-royal-decree-1969","passageId":"p-97ef76e6d7bee5e8980722f7","quote":"De elektronische maaltijdcheques kunnen enkel ter beschikking gesteld worden door een uitgever gezamenlijk erkend"},{"id":"e24","sourceId":"rsz-royal-decree-1969","passageId":"p-97ef76e6d7bee5e8980722f7","quote":"Het gebruik van de elektronische maaltijdcheques mag geen kosten voor de werknemer teweegbrengen, behalve in geval van diefstal of verlies"},{"id":"e25","sourceId":"rsz-royal-decree-1969","passageId":"p-97ef76e6d7bee5e8980722f7","quote":"<KB 2025-11-10/01, art. 1, 256; Inwerkingtreding : 01-01-2026>"},{"id":"e26","sourceId":"rsz-royal-decree-1969","passageId":"p-140429cdeb48216b26b267fa","quote":"<KB 2004-04-27/31, art. 1, 120; Inwerkingtreding : 01-01-2003>"},{"id":"e27","sourceId":"rsz-royal-decree-1969","passageId":"p-31eb33aa4714c070f7f2c9a4","quote":"Inwerkingtreding : 1 januari 1970"}],"actor":{"text":"Employer that grants meal vouchers.","evidenceIds":["e1"]},"action":{"text":"Excludes electronic meal vouchers from wage only when they are not granted to replace or convert wage and all art. 19bis para. 2 conditions are met; otherwise the voucher is wage.","evidenceIds":["e1","e2","e13"]},"conditions":[{"text":"Granted by a sector or company collective agreement; a written individual agreement is allowed only where no collective agreement can be concluded for lack of a union delegation or for a staff category not customarily covered, and its voucher may not exceed the highest voucher value set by collective agreement in the same company.","evidenceIds":["e2","e3","e18","e19"]},{"text":"One voucher per day of normal actual work or overtime; the number is reconciled with days worked by the last day of the first month after the quarter.","evidenceIds":["e4","e5"]},{"text":"Issued in the worker's name; valid for twelve months; usable only to pay for a meal or to buy ready-to-eat food.","evidenceIds":["e6","e7","e20"]},{"text":"Employer share at most EUR 8.91 per voucher; worker share at least the art. 20 value of the second meal (EUR 1.09).","evidenceIds":["e8","e9","e10"]},{"text":"Conditions 7deg-10deg: the number and gross amount less the worker's share appear on the pay slip; the worker can check balance and validity before use; issued only by a jointly recognised issuer; use costs the worker nothing save theft or loss.","evidenceIds":["e21","e22","e23","e24"]}],"exceptions":[{"text":"Para. 2 does not apply to a meal voucher granted to replace or convert wage, premiums, benefits in kind or any other advantage or supplement, whether or not subject to contributions; such a voucher is wage. Para. 2 does apply to vouchers replacing or converting eco-cheques not subject to contributions.","evidenceIds":["e13","e14"]},{"text":"Without prejudice to para. 2, vouchers for days on which the worker receives meals below cost in the company restaurant (art. 19 para. 2, 11deg) are wage, unless used wholly to acquire that benefit.","evidenceIds":["e15","e16","e17"]},{"text":"A meal voucher may not be combined with an expense allowance for the same meal on the same day.","evidenceIds":["e12"]}],"timing":[{"text":"Reconciliation by the last day of the first month after the quarter; the EUR 8.91 cap applies from 1 January 2026 (royal decree of 10 November 2025).","evidenceIds":["e5","e11"]}],"quantities":[{"text":"At most EUR 8.91 employer share; at least EUR 1.09 worker share; validity 12 months.","evidenceIds":["e7","e8","e10"]}],"limitations":["Research package rq-b1d9200b9f5cc1461b1c30b99479f34b. Passage p-d34f6e5d72c90a30c98b5148 holds art. 19bis paras. 1-2, 1deg-5deg; p-97ef76e6d7bee5e8980722f7 (6deg-10deg and footnotes) and art. 20 (p-140429cdeb48216b26b267fa) are outside the package and cited as context.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","Existing deposit-notice propositions on PC 124 meal-voucher agreements (lk-2ea600c0-942b-45ed-8db8-b2770dcc9c5e, lk-a8c03d1f-31c9-4c12-8d35-af3754bce2cc) only identify the sector agreements.","For Flie: days worked from approved time records are the input for the meal-voucher count; Flie could offer the per-quarter count as an office export, not decide entitlement.","LR5 improvement 2026-12-11: both reviews found the para. 1 rules on wage replacement or conversion (e13, e14) and on company-restaurant meal days (e15-e17) missing; they were added as exceptions. The grounds and value cap for an individual agreement (e18, e19), the 4deg use restriction (e20) and conditions 7deg-10deg (e21-e24) were added. The optional hour-based day count of 2deg and the 2020-2022 validity extensions and reactivation rule are not detailed.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e25","e26","e27"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 19bis, Art. 20, Art. 19. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-576853eb-7578-416a-82ce-6e3451c8f949

- inputSha256: `21899778c1a51ec364016e6079714d06389927c627f64abcbe0ecc46ee9220b2`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-8899f3390ee9a107ba7d658a (context), social-security-act-1969/p-607c26f11d8a3271ab153e8c (cited), social-security-act-1969/p-932230bae82cddc3a1f7442d (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-576853eb-7578-416a-82ce-6e3451c8f949","kind":"obligation","title":"Cascade joint liability up the chain when a subcontractor does not pay sums claimed (art. 30bis, § 3/2)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in "},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"de aannemer bedoeld in "},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen."},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-607c26f11d8a3271ab153e8c","quote":"Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"}],"actor":{"text":"The principal, the contractor of § 7 (first paragraph) and every intervening subcontractor in a chain of art. 30bis works.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Are jointly liable when sums claimed from a subcontractor under § 3 joint liability are not or not fully paid.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Liability applies first to the contractor that engaged the defaulting subcontractor, then in cascade to contractors at earlier stages and last to the principal; the future-law version repeats the cascade.","evidenceIds":["e4","e5","e7"]}],"timing":[{"text":"The cascade moves up when the contractor first targeted fails to settle within thirty days after a registered formal notice is sent.","evidenceIds":["e6"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (the amending footnotes for those changes are outside the cited passages). Check which version applies on the date concerned.","The future-law version repeats the cascade (cited); the order of recourse was read from the text, not from case law or RSZ practice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-66525bae-6be6-4af1-891c-6fd250d5a6a2

- inputSha256: `0ced29c6b76790dedd6541ac07d7893135f8d1b81ae869836a32ba4944e782b9`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-36d2ffb1818387d6e6aa7cac (context), social-security-act-1969/p-68efc980ccdd8f47e947b07b (cited), social-security-act-1969/p-839872c9a78640c0106eee38 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-66525bae-6be6-4af1-891c-6fd250d5a6a2","kind":"financial","title":"Art. 30quinquies (future): 5% of unregistered removal works; private-purpose principal excluded","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 procent van het totaalbedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"De onderaannemer die zich niet schikt naar de bepalingen van "},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in "},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het tweede lid."},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Art. 204. Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"<W 2024-05-15/19, art. 201, 092; Inwerkingtreding : 01-01-2027>"}],"actor":{"text":"A contractor that does not comply with the § 8 registration duty; a subcontractor that does not inform the contractor.","evidenceIds":["e1","e2"]},"action":{"text":"Owes RSZ a sum on the works not registered (or, for a subcontractor, the works it entrusted to its subcontractors).","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Not applicable to a natural-person principal having the works carried out exclusively for private purposes.","evidenceIds":["e3"]}],"timing":[{"text":"Law: art. 201 of the Act of 15 May 2024, which inserts art. 30quinquies, is in chapter 12 of that Act, which enters into force on a date set by the King by decree deliberated in the Council of Ministers and at the latest on 1 January 2027 (art. 204).","evidenceIds":["e5"]}],"quantities":[{"text":"5% of the total amount of the works excluding VAT.","evidenceIds":["e1"]},{"text":"The sum claimed from the contractor is reduced by the amount the subcontractor actually paid to RSZ under the second paragraph (§ 9, first paragraph).","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Art. 30quinquies is shown only as future law ('toekomstig recht'), inserted by art. 201 of the Act of 15 May 2024; Justel records entry into force on 1 January 2027, and art. 204 of that Act (subcontracting-act-2024-05-15) puts its chapter 12 into force on a date the King sets, at the latest 1 January 2027. No such decree was found in the archive.","LR5 improvement 2026-12-11: art. 30quinquies, § 1, 1° (inserted by art. 201 of the Act of 15 May 2024, chapter 12 'Verhuisactiviteiten') limits 'activiteiten' to the removals activities of art. 4/2 of the royal decree of 22 January 2010; this proposition concerns removals, not construction works, and matters only to a company that also carries out or subcontracts removals. Added the § 9 reduction of the contractor's sum by what the subcontractor actually paid, and cited art. 204 for the latest 1 January 2027 date instead of project notes."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30quinquies. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f

- inputSha256: `aa57624fa8252766eeb99e67e52c5b37adab4209c3585943e67f8a3d6c6820c2`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-8899f3390ee9a107ba7d658a (context), social-security-act-1969/p-607c26f11d8a3271ab153e8c (cited), social-security-act-1969/p-932230bae82cddc3a1f7442d (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f","kind":"obligation","title":"35% withholding on each payment to a (sub)contractor with social debts at payment time, capped at the debts (art. 30bis, § 4)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"De aannemer die, voor de in "},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"wordt de in "},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"bedoelde hoofdelijke aansprakelijkheid niet toegepast."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld."},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-607c26f11d8a3271ab153e8c","quote":"is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Wanneer de aannemer een niet in Belgi"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"gevestigde werkgever is, die geen sociale schulden in Belgi"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling."},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in "},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"vermelde werken uitsluitend voor priv"},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"}],"actor":{"text":"A principal paying a contractor, or a contractor paying a subcontractor, for art. 30bis works.","evidenceIds":["e1","e2"]},"action":{"text":"At each payment of part or all of the price to a party with social debts at the moment of payment, withholds 35% of the amount owed excluding VAT and pays it to RSZ under modalities set by the King.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where withholding and payment are made correctly at each payment, the § 3 joint liability does not apply; where not, amounts paid are deducted from the liability.","evidenceIds":["e4","e5","e6"]}],"exceptions":[{"text":"The withholdings do not apply to a payment owed to a contractor that is an employer not established in Belgium, has no social debts in Belgium and all of whose workers hold a valid posting certificate (§ 4).","evidenceIds":["e8","e9","e10"]},{"text":"The article does not apply to a natural-person principal having the works carried out exclusively for private purposes (§ 10).","evidenceIds":["e11","e12"]}],"quantities":[{"text":"35% of the amount due excluding VAT, limited to the (sub)contractor's debts at the moment of payment.","evidenceIds":["e1","e3"]},{"text":"The future-law version keeps the 35% rate.","evidenceIds":["e7"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (the amending footnotes for those changes are outside the cited passages). Check which version applies on the date concerned.","The implementing royal decrees (amounts, time limits, modalities, lists of debts) are not part of this source and were not verified here.","Interaction with the 15% tax withholding (Recovery Code, art. 55) and the RSVZ 15% is outside this article.","Flie's withholding feature only records counterparty checks by hand (ADR 0041); this proposition does not authorise any automatic withholding, payment or block.","LR5 improvement 2026-12-11: added the two exceptions in the archived current text of art. 30bis: no withholding on a payment to a non-established employer without Belgian social debts whose workers all hold a valid posting certificate (§ 4), and the private-purpose natural-person principal exclusion (§ 10). The debt certificate for invoices of EUR 7,143 or more, which governs how the cap to the debts is applied (35% of the invoice amount if debts exceed the withholding or no certificate is given within a month), is recorded in lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-67137446-3b9f-4cc7-b013-f82e7ed287f9

- inputSha256: `c3629beb0bdfcbe337549c4c7b8c9b45a8b8655c6c139b64812f236c3e289401`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1971-02-09/p-10435762d4155c792932ce97 (context), joint-committees-royal-decree-1971-02-09/p-e8ae0cc866ad5ae87b0a1f9c (cited), joint-committees-royal-decree-1971-02-09/p-22cbb9da7165a6ebeec5af82 (cited), joint-committees-royal-decree-1971-02-09/p-5feda3ab75ad2fc7d05b295a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67137446-3b9f-4cc7-b013-f82e7ed287f9","kind":"definition","title":"Joint Committee for cleaning: undertakings cleaning for third parties without repair work","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-e8ae0cc866ad5ae87b0a1f9c","quote":"te weten de ondernemingen die voor rekening van derden hoofdzakelijk of met een duidelijk onderscheiden groep arbeiders schoonmaakactiviteiten verrichten."},{"id":"e2","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-e8ae0cc866ad5ae87b0a1f9c","quote":"alle activiteiten die tot finaliteit hebben schoon te maken, en waarbij geen herstellingsarbeid wordt verricht en/of stukken worden vervangen"},{"id":"e3","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-e8ae0cc866ad5ae87b0a1f9c","quote":"de binnen- of buitenschoonmaak van roerende of onroerende goederen of installaties;"},{"id":"e4","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-e8ae0cc866ad5ae87b0a1f9c","quote":"het verwijderen van graffiti."},{"id":"e5","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-e8ae0cc866ad5ae87b0a1f9c","quote":"het uitbaten van stortplaatsen, uitgezonderd het vervoer van de containers."},{"id":"e6","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-22cbb9da7165a6ebeec5af82","quote":"huis aan huis ophalen, inclusief de inontvangstneming, het laden en het wegbrengen tot het lospunt."},{"id":"e8","sourceId":"joint-committees-royal-decree-1971-02-09","passageId":"p-22cbb9da7165a6ebeec5af82","quote":"<KB 2007-05-07/43, art. 1, 022; Inwerkingtreding : 10-06-2007>"}],"actor":{"text":"Joint Committee for cleaning (Paritair Comité voor de schoonmaak), under § 1 of art. 1.","evidenceIds":["e1"]},"action":{"text":"Covers undertakings that, for third parties, mainly or with a clearly distinct group of workers carry out cleaning activities: activities aimed at cleaning without repair work or replacing parts (other than dry technical filters or grids), nor repair, supervision, adjustment, assembly or disassembly, apart from subordinate pre- or after-treatment; examples are inside or outside cleaning of movable or immovable goods or installations, washing rolling stock, chimney sweeping and graffiti removal.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Also covered when it is the main activity: disinfection, pest control, running swimming pools and baths, keeping workplaces or hotel rooms in order (except on removals), running incinerators, container parks open to private persons and landfills (excluding container transport), and door-to-door waste collection on a public calendar.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-1e3be8de69376c7e4f07a5c94167581d; reading of the royal decree of 9 February 1971 setting up certain joint committees (Gazette 19 March 1971, numac 1971020903), Justel consolidated text updated to 29 June 2023.","Archived metadata: entry into force 29 March 1971; 34 archived versions. Later changes not verified; current applicability is unverified. Committee numbers do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","Relevant for façade cleaning and post-construction cleaning; the construction committee lists restoring, cleaning and washing of façades and monuments (see the PC 124 propositions), so the border depends on the undertaking's main activity.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-06-10","evidenceIds":["e8"],"note":"Start of the wording of the cleaning paragraph quoted in this record, inserted by the royal decree of 7 May 2007. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6d677893-398b-49d7-bfc4-69ba690ffaf4

- inputSha256: `307c70162806dafb22783d77098ded432e358ec4e4e851a89f78561d5a0abc09`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-d55a6c89da9a5d2e403de7b4 (context), rsz-royal-decree-1969/p-6185e1d8e3c6196925cadc90 (cited), rsz-royal-decree-1969/p-c424468e1643dea8a25f1f9d (context), rsz-royal-decree-1969/p-1bb61bc59121d1554434762b (context), rsz-royal-decree-1969/p-5a267ed9c0bc49212df1983b (cited), rsz-royal-decree-1969/p-ec942b7da81af09616be6777 (context), rsz-royal-decree-1969/p-72248895191518327206ee67 (context), rsz-royal-decree-1969/p-3436fe5c8bfbd526be0c314a (cited), rsz-royal-decree-1969/p-2c2bea17a663b6ab564b6d45 (context), rsz-royal-decree-1969/p-e5b4ea8013efe96c543edc68 (context), rsz-royal-decree-1969/p-31eb33aa4714c070f7f2c9a4 (cited), rsz-royal-decree-1969/p-eaa01d816f871706b590a854 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6d677893-398b-49d7-bfc4-69ba690ffaf4","kind":"definition","title":"RSZ royal decree 1969 art. 1bis: an apprentice is a person bound to an employer by a contract within alternating training (work-floor part of at least 20 hours a week on average, 240 or 150 lesson hours a year, one contract, pay borne by the employer); art. 4 limits their coverage to annual holidays until the end of the year they turn 18","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"wordt verstaan onder leerling, elke persoon die in het kader van een alternerende opleiding door een overeenkomst verbonden is met een werkgever"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"de opleiding leidt tot een beroepskwalificatie;"},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"het deel dat uitgevoerd wordt op de werkvloer voorziet op jaarbasis een gemiddelde arbeidsduur van minstens 20 uren per week"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"minstens 240 lesuren voor de jongeren die onderworpen zijn aan de deeltijdse leerplicht"},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"minstens 150 lesuren voor de jongeren die niet onderworpen zijn aan de leerplicht"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"voorziet een financi"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"Ingevoegd bij KB 2014-06-29/21, art. 1, 176; Inwerkingtreding : 01-07-2015."},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-5a267ed9c0bc49212df1983b","quote":"De toepassing van de wet wordt beperkt tot de regeling betreffende de jaarlijkse vakantie van de werknemers, wat de leerlingen betreft, en dit tot 31 december van het jaar waarin ze de leeftijd van achttien jaar bereiken."},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"de opleiding kan worden uitgevoerd in het kader van meerdere opeenvolgende overeenkomsten op voorwaarde dat (1) de minima van de opleidingsuren"},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"gegarandeerd en gecontroleerd wordt door de operator die verantwoordelijk is voor de opleiding;"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"waarbij het aantal uren berekend kan worden naar rato van de totale duur van de opleiding;"},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"zijn begrepen in de 240 of 150 uren;"},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"zonder rekening te houden met de feest- en vakantiedagen;"},{"id":"e14","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"met uitzondering van de leerovereenkomst, bedoeld in artikel 3,"},{"id":"e15","sourceId":"rsz-royal-decree-1969","passageId":"p-3436fe5c8bfbd526be0c314a","quote":"(1)<KB 2017-10-15/01, art. 1, 193; Inwerkingtreding : 01-10-2017>"},{"id":"e16","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"<Ingevoegd bij KB 2014-06-29/21, art. 1, 176; Inwerkingtreding : 01-07-2015. Zie ook art. 3>"},{"id":"e17","sourceId":"rsz-royal-decree-1969","passageId":"p-5a267ed9c0bc49212df1983b","quote":"<KB 2014-06-29/21, art. 2, 176; Inwerkingtreding : 01-07-2015. Zie ook art. 3>"},{"id":"e18","sourceId":"rsz-royal-decree-1969","passageId":"p-31eb33aa4714c070f7f2c9a4","quote":"Inwerkingtreding : 1 januari 1970"}],"actor":{"text":"Employer that trains an apprentice in alternating training.","evidenceIds":["e1"]},"action":{"text":"Treats as an 'apprentice' for social security a person bound to it by a contract within alternating training, other than the apprenticeship contract referred to in art. 3, 6deg (that point shows as removed, '[1 ...]1', in the consolidated text, footnote KB 2017-10-15/01 in force 1 October 2017) or an employment contract.","evidenceIds":["e1","e14","e15"]},"conditions":[{"text":"Alternating training requires, cumulatively: a work-floor part and a school part forming one training plan; a professional qualification; a work-floor part averaging at least 20 hours a week a year, not counting public holidays and holidays; at least 240 lesson hours (part-time compulsory education) or 150 hours (others) a year, which may be counted pro rata to the training's duration and include exempted lesson hours; one contract covering both parts, or several successive contracts if the minimum lesson hours are reached and the whole track is guaranteed and monitored by the training operator; and pay borne by the employer that counts as wage.","evidenceIds":["e2","e3","e4","e5","e6","e9","e10","e11","e12","e13"]}],"exceptions":[{"text":"Art. 4 (context): for apprentices, the Act applies only to the annual-holiday scheme, until 31 December of the year in which they turn 18.","evidenceIds":["e8"]}],"timing":[{"text":"Inserted by royal decree of 29 June 2014, in force 1 July 2015.","evidenceIds":["e7"]}],"quantities":[{"text":"At least 20 hours a week on average on the work floor; at least 240 or 150 lesson hours a year.","evidenceIds":["e3","e4","e5"]}],"limitations":["Research package rq-7f12a7f9624eb6ee9adeaa0cf34ec035. Passage p-6185e1d8e3c6196925cadc90 is art. 1bis; art. 4 (p-5a267ed9c0bc49212df1983b) is outside the package and cited as context. Art. 28 (separate proposition) sets the minimum daily wage for contributions of apprentices.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","The quote for criterion 6deg is cut before a U+FFFD character ('financi[e]le bezoldiging').","For Flie: apprentices can appear in a crew; Flie only needs to know the person is an apprentice when exporting payroll data. No rule built.","LR5 improvement 2026-12-11: condition 5deg now includes the successive-contracts alternative (e9, e10), and 3deg and 4deg the holiday, pro-rata and exemption rules (e11-e13); 'industrial' was dropped from the action, which now notes that art. 3, 6deg shows as removed in the consolidated text (e14, e15). The transitional art. 3 of the royal decree of 29 June 2014 ('Zie ook art. 3') is not archived; its effect is unknown here.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-07-01","evidenceIds":["e16","e17","e18"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1bis, Art. 4, Art. 3. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96

- inputSha256: `82f22080e254f543b5202b9f4ac070f1cf455a3ac99ea0ea99c9d4113a7e7982`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-c0ab5d935506245fdacfa969 (context), royal-decree-2014-02-11/p-462b5b246adc111b2f362f4f (cited), royal-decree-2014-02-11/p-ee15cf39e84629e515719c78 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-e05b5ba62f63ddd734aa2c24 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-3f238f838f8bc4529a23abea (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-c603c4996ac6e7824e269587 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96","kind":"obligation","title":"Royal decree 11 February 2014 art. 1: presence-registration database security, traceability and evidential value","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-462b5b246adc111b2f362f4f","quote":"Gegevensbeschermingsautoriteit]1 vastgestelde veiligheidsstandaarden naleven, de veiligheid van de opgeslagen informatie verzekeren"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-462b5b246adc111b2f362f4f","quote":"De gegevensbank maakt het mogelijk de geregistreerde gegevens te traceren."},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-462b5b246adc111b2f362f4f","quote":"Ze heeft bewijskracht wat betreft de gegevens die zijn geregistreerd met het in artikel 31ter"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-462b5b246adc111b2f362f4f","quote":"<KB 2022-11-22/05, art. 1, 002; Inwerkingtreding : 29-12-2022>"},{"id":"e5","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-3f238f838f8bc4529a23abea","quote":"worden de woorden \"de door de Gegevensbeschermingsautoriteit vastgestelde veiligheidsstandaarden\" vervangen door de woorden \"passende technische en organisatorische maatregelen overeenkomstig artikel 32 van de verordening (EU) 2016/679"},{"id":"e6","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e7","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."}],"actor":{"text":"The presence-registration database.","evidenceIds":["e1"]},"action":{"text":"Must meet the security standards set by the Data Protection Authority (until 31 December 2026) or, from 1 January 2027, appropriate technical and organisational measures in accordance with art. 32 GDPR; secure stored information and allow tracing of registered data; it has evidential value for data registered with the on-site registration device and means or another automatic registration method.","evidenceIds":["e1","e2","e3","e5"]},"timing":[{"text":"Reference to the Data Protection Authority inserted by the royal decree of 22 November 2022, in force 29 December 2022.","evidenceIds":["e4"]},{"text":"From 1 January 2027 the words on the Data Protection Authority's security standards are replaced by appropriate technical and organisational measures under art. 32 of Regulation (EU) 2016/679 (royal decree of 16 September 2026, arts. 1 and 8). Traceability and evidential value are not amended.","evidenceIds":["e5","e6","e7"]}],"limitations":["Text in force until 31 December 2026: the archived Justel consolidation of royal-decree-2014-02-11, updated only to 19 December 2022. The amendment from 1 January 2027 is verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998, Dutch) and agrees with the Gazette excerpt royal-decree-2026-09-16 of 25 September 2026; its art. 8 puts the decree in force on 1 January 2027. Justel has no consolidated version of the 2014 decree from 2027 yet, so the amended wording stated here is reconstructed from the amending instructions and stays to be checked against a consolidation. Amendments between 19 December 2022 and 16 September 2026, if any, were not checked, and title 6, chapter 1 of the Programme Act of 30 May 2026 (in force on the same date) is archived as programme-act-2026 and was read on 9 December 2026 (see the follow-up below).","Obligation addresses the official database, not a company's own system; Flie's internal times have no evidential value under this article. Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: title 6, chapter 1 (arts. 124 to 131) of the Programme Act of 30 May 2026 is archived as `programme-act-2026` (Justel) and was read now. It amends arts. 31ter, § 2, 31quater, § 2, 31quinquies, 31sexies and 31septies of the Welfare Act and art. 132/1 of the Social Penal Code; it does not amend the royal decree of 11 February 2014 itself, and arts. 129 and 131 leave the start to the King, at the latest 1 January 2027. Art. 128 replaces, in art. 31septies, first paragraph, the prior authorisation of the sectoral committee with a prior deliberation of the social security and health chamber of the information security committee. The Act says nothing on the database's security standards, traceability or evidential value, so it neither confirms nor changes the claims. Claims unchanged.","Opus review 2026-12-10: the actor said \"(operated by RSZ)\", which art. 1 does not state (the report to the King calls RSZ the processor and the Welfare Act, art. 31ter, § 2, names FOD WASO as controller); the parenthesis was removed and quote e1 now also carries the duty to secure the stored information."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-29","evidenceIds":["e4"],"note":"Start of the current wording of Art. 1, which names the Data Protection Authority. The database rules themselves have applied since 1 April 2014. The royal decree of 16 September 2026 changes only the words on security standards from 1 January 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### social-security-act-1969 p-62f5b1b07e136da829f175aa (cited by lk-0779cf71-3265-4015-9623-866e26f582de, lk-2e3e088f-b5f5-49fe-af35-2fd582983ab4, lk-498e3469-f72f-4cb8-9afc-41b1f1b6a437)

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

### social-security-act-1969 p-c17d9b1881032ca4403351b9 (cited by lk-0779cf71-3265-4015-9623-866e26f582de, lk-2e3e088f-b5f5-49fe-af35-2fd582983ab4, lk-498e3469-f72f-4cb8-9afc-41b1f1b6a437)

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

### social-security-act-1969 p-810194da1ba63880aac46468 (context by lk-0779cf71-3265-4015-9623-866e26f582de)

```text
Art. 13. De Rijksdienst voor maatschappelijke zekerheid mag een mechanografische dienst oprichten en die ter beschikking stellen van de instellingen bedoeld bij artikel 19. Hij kan zich eveneens verenigen met genoemde instellingen met het oog op de oprichting ervan. De werkingskosten van deze dienst worden onder die verschillende instellingen verdeeld.
Deze Rijksdienst kan eveneens de uitvoering van mechanografische werkzaamheden aan een private instelling toevertrouwen, op voorwaarde dat hij bij deze instelling over een permanent vertegenwoordiger beschikt, die met het regelmatig toezicht op deze voor zijn rekening uitgevoerde werkzaamheden wordt belast. Het Beheerscomité van de Rijksdienst duidt die permanente vertegenwoordiger aan onder de leidende ambtenaren van die dienst en met de goedkeuring van de Minister die de sociale voorzorg in zijn bevoegdheid heeft. (...) <W 1996-04-29/32, art. 133, 011; Inwerkingtreding : 01-01-1999>
HOOFDSTUK III. - BIJDRAGEN VOOR SOCIALE ZEKERHEID.
Afdeling 1. - Berekening van de bijdragen.
```

### rsz-withholding-overview p-50b3ddc74eb1764916032b11 (context by lk-08fab884-fb5a-4549-81c3-2440e1767fe0, lk-2e3e088f-b5f5-49fe-af35-2fd582983ab4)

```text
Luiken voor inhouding op factuur
Sociaal luik: Inhouding op factuur voor sociale schulden
Het sociale luik behelst de beslissingen inzake inhouding op factuur voor de sociale schulden ten aanzien van de RSZ en de Fondsen (PDOK/FBZB) voor ondernemingen die onder het toepassingsgebied van art. 30bis/ter van de Wet van 27/06/1969 vallen, en de beslissingen inzake sociale schulden die door het RSVZ worden meegedeeld in het kader van het statuut der zelfstandigen (Koninklijk Besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen) Nieuw venster
Fiscaal luik: Inhouding op factuur voor fiscale schulden
Het fiscale luik behelst de beslissingen inzake inhouding op factuur voor de fiscale schulden geregistreerd bij de FOD Financiën voor ondernemingen die onder het toepassingsgebied vallen. Voor meer informatie, zie de website van de FOD Financiën Nieuw venster.
```

### rsz-withholding-overview p-0ee4bffe381d021be804e4ae (cited by lk-08fab884-fb5a-4549-81c3-2440e1767fe0, lk-2e3e088f-b5f5-49fe-af35-2fd582983ab4)

```text
Factoren die kunnen leiden tot sociale schuld
In de volgende gevallen is er sprake van sociale schulden en is een onderneming onderworpen aan de verplichting tot inhouding op factuur.
Ten aanzien van de Rijksdienst voor Sociale Zekerheid (RSZ)
De onderneming heeft niet alle vereiste DmfA-aangiften ingediend, tot en met die voor het voorlaatste afgelopen kwartaal; en/of
De onderneming is de RSZ een bedrag van meer dan 2.500 euro verschuldigd in de vorm van bijdragen, opslagen, forfaitaire vergoedingen, verwijlintresten of gerechtskosten; en/of
De werkgever valt onder de bevoegdheid van het Paritair Comité van het Bouwbedrijf (PC 124) en heeft de voorschotten voorzien in artikel 34bis, §1 en 2 van het koninklijk besluit van 28 november 1969 niet correct betaald; en/of
De onderneming (al dan niet geïdentificeerd bij de RSZ als werkgever) is hoofdelijk aansprakelijk gesteld, in toepassing van §3 en 4 van artikel 30bis of §2 en 4 van artikel 30ter, en heeft de gevorderde bedragen niet betaald binnen de 30 dagen na het verzenden van een aangetekende ingebrekestelling.
Ten aanzien van de Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels (PDOK)
De onderneming valt onder de bevoegdheid van het Paritair Comité van het bouwbedrijf (PC 124), maar niet alle gegevens met betrekking tot de brutovergoedingen van de werknemers tot en met het voorlaatste vervallen kwartaal zijn in het bezit van het PDOK; en/of
De onderneming is meer dan € 70,00 aan bijdragen verschuldigd in het stelsel van weerverlet- en getrouwheidszegels; en/of
De buitenlandse onderneming die niet geïdentificeerd is als actieve werkgever in België, maar die een buitenlands identificatienummer heeft en die onder het toepassingsgebied van PC 124 valt wat betreft de betaling van een bijdrage voor weerverlet– en de getrouwheidszegels.
Ten aanzien van het Fonds voor bestaanszekerheid van de bewaking (FBZB)
De onderneming valt onder de bevoegdheid van het Paritair Comité voor de bewakings- en/of toezichtsdiensten (PC 317), maar niet alle gegevens met betrekking tot de brutovergoedingen van de werknemers tot en met het voorlaatste vervallen kwartaal zijn in het bezit van het FBZB; en/of
De onderneming is meer dan 900 euro aan bijdragen verschuldigd aan het FBZB.
Ten aanzien van het Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen (RSVZ)
Schulden van ondernemingen binnen de sector ‘werken in onroerende staat’ in het kader van het sociaal statuut der zelfstandigen:
De nog verschuldigde sociale bijdragen en bijkomende kosten, alsook administratieve boetes opgelegd door het RSVZ zoals bedoeld in het Koninklijk Besluit nr.38 van 27 juli 1967 die het sociaal statuut van de zelfstandige vastlegt; en/of
De nog verschuldigde bedragen gevorderd in het kader van hoofdelijke aansprakelijkheid (een rechtspersoon is samen met hun vennoten of mandatarissen hoofdelijk aansprakelijk voor het betalen van de bijdragen en de administratieve boetes die deze laatsten verschuldigd zijn; hetzelfde geldt voor zelfstandigen voor het betalen van de bijdragen en administratieve boetes die hun helpers verschuldigd zijn); en/of
De nog verschuldigde jaarlijkse forfaitaire bijdrage en bijkomende kosten.
De bovengenoemde criteria zijn van toepassing op ondernemingen
```

### rsz-withholding-overview p-1110af1bbcfa3b670675303f (cited by lk-08fab884-fb5a-4549-81c3-2440e1767fe0, lk-2e3e088f-b5f5-49fe-af35-2fd582983ab4)

```text
die als actief werkgever geïdentificeerd zijn bij de Rijksdienst voor Sociale Zekerheid, of
van wie de identificatie niet meer dan 2 jaar geleden geschrapt werd, of
die niet als actief werkgever zijn geïdentificeerd bij de RSZ, maar over een ondernemingsnummer beschikken en onderworpen zijn aan de inhoudingsplicht omdat ze schulden hebben in verband met hoofdelijke aansprakelijkheid, of
die buitenlandse ondernemingen uit de bouwsector en bekend bij de Patronale Dienst voor organisatie en Controle van de Bestaanszekerheid (PDOK) zijn, of
die onder het sociale statuut der zelfstandigen vallen.
```

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (context by lk-08fab884-fb5a-4549-81c3-2440e1767fe0, lk-118ac8a1-9d76-4463-944f-abb3d7fa735f, lk-2e3e088f-b5f5-49fe-af35-2fd582983ab4, lk-30c9c4b6-29a3-4843-9381-1ef4c8bd567d, lk-498e3469-f72f-4cb8-9afc-41b1f1b6a437)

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

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (cited by lk-08fab884-fb5a-4549-81c3-2440e1767fe0, lk-2e3e088f-b5f5-49fe-af35-2fd582983ab4, lk-30c9c4b6-29a3-4843-9381-1ef4c8bd567d, lk-498e3469-f72f-4cb8-9afc-41b1f1b6a437, lk-576853eb-7578-416a-82ce-6e3451c8f949, lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f)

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

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-08fab884-fb5a-4549-81c3-2440e1767fe0, lk-118ac8a1-9d76-4463-944f-abb3d7fa735f, lk-267340fe-3146-4f8f-91cf-41c97bdad85f, lk-2e3e088f-b5f5-49fe-af35-2fd582983ab4, lk-30c9c4b6-29a3-4843-9381-1ef4c8bd567d, lk-498e3469-f72f-4cb8-9afc-41b1f1b6a437, lk-576853eb-7578-416a-82ce-6e3451c8f949, lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f)

```text
Voor de toepassing van diezelfde bepaling wordt beschouwd geen schuldenaar te zijn ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :
- die valt onder bevoegdheid van het paritair comité voor het bouwbedrijf (PC 124);
- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van de Patronale Dienst voor Organisatie voor Kontrole van de Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11
[5 [11 § 3/2.]11 Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in § 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
§ 4. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de §§ 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en modaliteiten inzake toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid, van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de modaliteiten van terugbetaling of aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 5. [9 De]9 opdrachtgever die de in § 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (cited by lk-08fab884-fb5a-4549-81c3-2440e1767fe0, lk-118ac8a1-9d76-4463-944f-abb3d7fa735f, lk-267340fe-3146-4f8f-91cf-41c97bdad85f, lk-2e3e088f-b5f5-49fe-af35-2fd582983ab4, lk-30c9c4b6-29a3-4843-9381-1ef4c8bd567d, lk-498e3469-f72f-4cb8-9afc-41b1f1b6a437, lk-576853eb-7578-416a-82ce-6e3451c8f949, lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f)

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

### social-security-act-1969 p-424476065e5497d5fae724d0 (cited by lk-08fab884-fb5a-4549-81c3-2440e1767fe0, lk-118ac8a1-9d76-4463-944f-abb3d7fa735f, lk-267340fe-3146-4f8f-91cf-41c97bdad85f, lk-2e3e088f-b5f5-49fe-af35-2fd582983ab4, lk-30c9c4b6-29a3-4843-9381-1ef4c8bd567d, lk-498e3469-f72f-4cb8-9afc-41b1f1b6a437, lk-576853eb-7578-416a-82ce-6e3451c8f949, lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f)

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

### social-security-act-1969 p-1cb965b4c927929995ec5798 (context by lk-08fab884-fb5a-4549-81c3-2440e1767fe0, lk-267340fe-3146-4f8f-91cf-41c97bdad85f, lk-2e3e088f-b5f5-49fe-af35-2fd582983ab4, lk-30c9c4b6-29a3-4843-9381-1ef4c8bd567d, lk-498e3469-f72f-4cb8-9afc-41b1f1b6a437, lk-576853eb-7578-416a-82ce-6e3451c8f949, lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f)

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

### social-security-act-1969 p-607c26f11d8a3271ab153e8c (cited by lk-118ac8a1-9d76-4463-944f-abb3d7fa735f, lk-267340fe-3146-4f8f-91cf-41c97bdad85f, lk-30c9c4b6-29a3-4843-9381-1ef4c8bd567d, lk-498e3469-f72f-4cb8-9afc-41b1f1b6a437, lk-576853eb-7578-416a-82ce-6e3451c8f949, lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f; excerpt; retrieve the complete passage with source.passages)

```text
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
Voor de toepassing van diezelfde bepaling wordt beschouwd geen schuldenaar te zijn ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :
- die valt onder bevoegdheid van het paritair comité voor het bouwbedrijf (PC 124);
- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van de Patronale Dienst voor Organisatie voor Kontrole van de Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11
[5 [11 § 3/2.]11 Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in § 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
§ 4. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toeganke
[... 2339 characters after]
```

### social-security-act-1969 p-932230bae82cddc3a1f7442d (cited by lk-118ac8a1-9d76-4463-944f-abb3d7fa735f, lk-267340fe-3146-4f8f-91cf-41c97bdad85f, lk-498e3469-f72f-4cb8-9afc-41b1f1b6a437, lk-576853eb-7578-416a-82ce-6e3451c8f949, lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f)

```text
§ 5. [9 De]9 opdrachtgever die de in § 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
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
b) iedere aannemer [15 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]15 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [15 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde]15;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
[16 § 7/1. De verwerking van gegevens, bedoeld in § 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.]16
```

### social-security-act-1969 p-af1069c8c6ad47cdba6ebd46 (context by lk-118ac8a1-9d76-4463-944f-abb3d7fa735f, lk-267340fe-3146-4f8f-91cf-41c97bdad85f)

```text
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer. [14 De mogelijke beperking van toepassing van § 7, geldt niet voor onderhouds- en/of reinigingsactiviteiten.]14
De Koning kan eveneens de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op één enkele onderaannemer. [14 De mogelijke beperking van toepassing van § 7, geldt niet voor onderhouds- en/of reinigingsactiviteiten.]14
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
```

### social-security-act-1969 p-c50b6145b1048f05bb01948d (context by lk-118ac8a1-9d76-4463-944f-abb3d7fa735f)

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

### social-security-act-1969 p-e912ae67d2080c9e4ec2ce1c (cited by lk-118ac8a1-9d76-4463-944f-abb3d7fa735f)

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

### rsz-withholding-overview p-15102e6e1a637ccfb9a85a4c (context by lk-2e3e088f-b5f5-49fe-af35-2fd582983ab4)

```text
Factoren die kunnen leiden tot fiscale schuld
U kan deze informatie terugvinden op de website van de FOD Financiën Nieuw venster.
```

### social-security-act-1969 p-f4131786eca0c3495969a230 (context by lk-2e3e088f-b5f5-49fe-af35-2fd582983ab4, lk-498e3469-f72f-4cb8-9afc-41b1f1b6a437)

```text
Art. 11. De Rijksdienst voor maatschappelijke zekerheid kan dadingen en compromissen sluiten.
```

### social-security-act-1969 p-b6ff24808159ae86777dbf21 (context by lk-30c9c4b6-29a3-4843-9381-1ef4c8bd567d)

```text
17) teelt van andere meerjarige gewassen;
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
```

### social-security-act-1969 p-8899f3390ee9a107ba7d658a (cited by lk-30c9c4b6-29a3-4843-9381-1ef4c8bd567d, lk-498e3469-f72f-4cb8-9afc-41b1f1b6a437, lk-576853eb-7578-416a-82ce-6e3451c8f949, lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f)

```text
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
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
```

### royal-decree-2014-02-11 p-63490c14082e0a2dd21008eb (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 6. De Rijksdienst voor Sociale Zekerheid staat garant voor de bewaring van de gegevens gedurende zeven jaar en voor de stabiliteit ervan.
Afdeling 3. - De inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens en de gegevens die niet moeten worden geregistreerd als ze voor de overheid al elders elektronisch beschikbaar zijn en die kunnen worden gebruikt in het kader van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2014-02-11 p-05589211e3b61fe065fc616f (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 7. Bij de registratie van de aanwezigheden dienen de volgende gegevens te worden meegedeeld :
1° het nummer van het Rijksregister bedoeld in artikel 2, tweede lid, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen of het nummer bedoeld in artikel 4, § 2, derde lid, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
Voor buitenlandse werknemers die in België werkzaam zijn, kunnen die gegevens worden vervangen door het nummer van het ontvangstbewijs L1 wanneer de betrokken werknemer het voorwerp moet zijn van de in artikel 139 van de programmawet (I) van 27 december 2006 bedoelde voorafgaande melding voor gedetacheerde werknemers.
Voor buitenlandse zelfstandigen die in België werkzaam zijn, kunnen die gegevens worden vervangen door het nummer van het ontvangstbewijs L1 wanneer de betrokken zelfstandige, actieve vennoot, zaakvoerder, meewerkende echtgenoot of helper het voorwerp moet zijn van de in artikel 153 van de programmawet (I) van 27 december 2006 bedoelde voorafgaande melding voor gedetacheerde zelfstandigen;
2° het ondernemingsnummer van de onderneming waarvoor de werknemer prestaties verricht of, in het geval van een zelfstandige, een actieve vennoot, een zaakvoerder, een meewerkende echtgenoot of een helper, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;
3° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
4° het tijdstip van de registratie. Dat tijdstip komt overeen met de tijdstempel die door de Rijksdienst voor Sociale Zekerheid wordt geplaatst bij ontvangst van een formeel geldige aanwezigheidsregistratie. Wanneer een registratie wordt uitgevoerd een of meer dagen vóór de dag(en) van aanwezigheid waarop die betrekking heeft, dient (dienen) de dag(en) van effectieve aanwezigheid te worden meegedeeld.
De vergelijking van voornoemde gegevens met diverse authentieke bronnen laat toe de krachtens dit besluit vereiste gegevens eruit af te leiden.
Voornoemde Rijksdienst behoudt zich het recht voor andere beschikbare gegevens te raadplegen of te combineren mits dit het mogelijk maakt er rechtstreeks of onrechtstreeks krachtens dit besluit vereiste gegevens uit af te leiden.
```

### royal-decree-2014-02-11 p-d09c68cacab759c5260617ca (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 8. De inlichtingen voortvloeiend uit de in artikel 7 vermelde unieke identificatiesleutels zijn:
1° voor de identificatiegegevens van de natuurlijke persoon : naam, voornamen, nationaliteit en geboortedatum;
2° voor de arbeidsplaats : naargelang van het geval, het postadres, de geografische omschrijving van de ligging van de tijdelijke of de mobiele bouwplaats of de coördinaten van de ligging van de arbeidsplaats bepaald met behulp van een geolokalisatiesysteem;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of de mobiele bouwplaats.
Volgende hoedanigheden worden in aanmerking genomen : werknemer, zelfstandige, werkgever, vertegenwoordiger van de opdrachtgever, bouwdirectie belast met de controle op de uitvoering indien het een natuurlijke persoon betreft of diens vertegenwoordiger, bouwdirectie belast met het ontwerp indien het een natuurlijke persoon betreft of diens vertegenwoordiger, projectcoördinator, coördinator van de uitvoering;
4° voor de identificatiegegevens van de werkgever wanneer de natuurlijke persoon een werknemer is : het ondernemingsnummer, de naam, het adres en de rechtsvorm;
5° indien de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke of rechtspersoon in wiens opdracht een werk wordt uitgevoerd, namelijk het ondernemingsnummer van de medecontractant of het nummer van het Rijksregister bedoeld in artikel 2, tweede lid, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen of het nummer bedoeld in artikel 4, § 2, derde lid, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid indien het een natuurlijke persoon betreft;
6° het tijdstip van de registratie :
Ingeval van onmiddellijke registratie, het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.
Ingeval van anticipatieve registratie, het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens. Hetzelfde geldt wanneer de betrokken gegevens worden gewijzigd of geannuleerd overeenkomstig artikel 10.
HOOFDSTUK 2. - Uitvoering van artikel 31ter, § 1, tweede lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk : gelijkwaardige minimumwaarborgen waaraan de in artikel 31ter, § 1, eerste lid, 2°, van dezelfde wet bedoelde andere registratiewijze moet voldoen
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-c603c4996ac6e7824e269587 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96)

```text
Art. 2. In artikel 4 van hetzelfde besluit, worden de woorden "tegelijk" en de woorden "wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996", opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-8277d5f64c7644bb84f890c4 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 3. In artikel 7, 4°, van hetzelfde besluit wordt de laatste zin, die aanvangt met de woorden "Wanneer een registratie" en eindigt met de woorden "te worden meegedeeld.", opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-f546d0b63c25d6d5a5e07ee9 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6° vervangen als volgt:
"6° het tijdstip van de registratie: het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.".
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-d5b36c8d95586fed9cdd8a1f (context by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405, lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5° opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-58a882a36626cf89fd8e3060 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405, lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96)

```text
Art. 8. Treden in werking op 1 januari 2027:
1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;
2° dit besluit.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-98b23182f24e79625c7b15d8 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405, lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### programme-act-2026 p-217a232c81a3b94c5be967dc (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 123. Dit hoofdstuk treedt in werking op 1 juli 2026.
Wat echter artikel 6/5 van het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van sociaal strafrecht betreft, blijft dit van toepassing op overtredingen die vóór die datum zijn begaan, zelfs als ze worden vastgesteld vanaf 1 juli 2026.
TITEL 6. - Strijd tegen sociale fraude
HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen
Afdeling 1. - Wijziging van hoofdstuk 5 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### programme-act-2026 p-6393a50b6bff817441c78085 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 124. In artikel 31ter, § 2, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
a) de bepaling onder 5° wordt vervangen als volgt:
"5° wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;";
b) de bepaling onder 6° wordt vervangen als volgt:
"6° het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;";
c) het lid wordt aangevuld met de bepaling onder 7°, luidende:
"7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.".
```

### programme-act-2026 p-53b2450c31c8663d5ce8efed (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 125. In artikel 31quater, § 2, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd door de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt vervangen als volgt:
"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.";
2° het tweede lid wordt opgeheven.
```

### programme-act-2026 p-6f45c7903d3e138bf58d2fab (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 128. In artikel 31septies, eerste lid, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de woorden "een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet" vervangen door de woorden "een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité bedoeld in artikel 41 van voormelde wet".
```

### programme-act-2026 p-47597634d45b168bbc6e784a (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 129. Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027.
Afdeling 2. - Wijziging van het Sociaal Strafwetboek
```

### programme-act-2026 p-b279b0d240c651b857093dd1 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 130. In artikel 132/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 29 februari 2016, worden de woorden "en dagelijks registreert op de bouwplaats" vervangen door de woorden "op de bouwplaats registreert bij elke aankomst en elk vertrek".
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 31bis.[1 § 1. Deze afdeling is van toepassing op :
1° de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers;
3° de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, § 1, 8° ;
5° de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, § 1, 9° ;
6° de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, § 1, 10° ;
7° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12° ;
8° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 13°.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
§ 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 7, 026; Inwerkingtreding : 01-04-2014>
(2)<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>
```

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 31ter.[1 § 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, § 1, eerste lid, geregistreerd :
1° door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2° door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1° en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2° bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1°, omvat :
1° een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2° een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3° een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
§ 2. Het registratiesysteem bedoeld in § 1, eerste lid, 1°, en de registratiewijze, bedoeld in § 1, eerste lid, 2°, geeft de volgende gegevens weer :
1° de identificatiegegevens van de natuurlijke persoon;
2° al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5° [4 wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;]4
6° [4 het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;]4
[4 7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]4
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de [2 verwerkingsverantwoordelijke zoals bedoeld in artikel 4, 7), van de verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming)]2.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### welfare-act-1996 p-0a8f45901d2b6dd94223209b (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
§ 3. [3 Na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]3, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 8, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2018-12-21/49, art. 53, 037; Inwerkingtreding : 01-10-2018>
(3)<W 2022-12-26/33, art. 6, 044; Inwerkingtreding : 25-02-2023>
(4)<W 2026-05-30/01, art. 124, 051; Inwerkingtreding : 01-01-2027>
```

### rsz-checkinatwork-portal p-09f1c32cefff2cab45e67547 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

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

### rsz-checkinatwork-portal p-acdc708404197f2bf4df9764 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Checkinatwork
Info
23/10/2026 ‘Check in at work’: wijzigingen in de toegangsrechten
Op 13/08/2026 heeft de RSZ de zichtbaarheid van de aanwezigheidsregistraties in ‘Check in at work’ aangepast conform de GDPR-regels die van kracht zijn voor de verschillende betrokkenen die in de Aangifte van werken zijn opgenomen. Elke onderneming die aangemeld is als (onder)aannemer in de Aangifte van werken kan de registraties voor de eigen personeelsleden en die van zijn eigen onderaannemers raadplegen en opvolgen.
Voor de opdrachtgevers was er geen consultatietoegang meer voorzien, maar die wordt in de loop van de maand oktober hersteld.
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131 verplicht de aanwezigheidsregistratie IN en OUT voor werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton. Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro.
Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt.
Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027.
Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren.
Meer informatie volgt binnenkort op de portaalpagina van Check in and out at work.
Checkinatwork is de onlinedienst voor de aanwezigheidsregistratie bij werken in onroerende staat (met uitzondering van schoonmaakactiviteiten en bepaalde activiteiten uit de land- , tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied) de levering van stortklaar beton en activiteiten die behoren tot de vleessector. Het gaat om de registratie van:
iedereen die werken in onroerende staat uitvoert (met uitzondering van schoonmaakactiviteiten) op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag, en
iedereen die activiteiten uitvoert in verband met vleesbereidingen of vleesproducten en het slachten of uitsnijden van hoefdieren, gevogelte en konijnen in inrichtingen onderworpen aan de erkenning (erkenningen, toelatingen en voorafgaande registraties) van het Federaal Agentschap voor de Veiligheid van de Voedselketen (FAVV).
Via Checkinatwork registreren werkgevers en aannemers de aanwezigheid van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers. De werknemers of zelfstandige onderaannemers kunnen zich ook zelf in het systeem aanmelden.
De registratie moet dagelijks gebeuren, en wel vóór de persoon die de werken uitvoert aan het werk gaat.
De werkplaatsen die vallen onder de verplichte aanwezigheidsregistratie via Checkinatwork moeten aangegeven zijn in de Aangifte van werken.
Verbeteringen in Checkinatwork
Release note versie 1.13 (06/02/2020) Release note versie 1.12 (20/06/2019) Release note versie 1.11 (09/11/2017) Release note versie 1.10 (25/07/2017) Release note versie 1.8 (30/08/2016) Release note versie 1.7 (17/12/2015) Release note versie 1.6 (01/09/2015) Release note versie 1.5 (15/05/2015) Release note versie 1.4 (16/12/2014) Release note versie 1.3 (28/08/2014)
Go!
```

### rsz-checkinatwork-portal p-28b27154dc40c3df74ea3f01 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Checkinatwork
```

### rsz-ciao-leaflet-construction p-4edcc0eb2095a8d3b70bae2e (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Vanaf 1 april 2027 wijzigt de registratie Hoe doe je dat?
van aanwezigheden voor wie werken in
Je kunt je aanwezigheid op twee manieren registreren.
onroerende staat uitvoert of stortklaar beton
levert. Vanaf die datum moet je zelf, in ‘real 1. Met een smartphone
time’, je aanwezigheid op de werkplaats
Als je werkgever vraagt dat je je registreert met een
registreren. smartphone, heb je drie mogelijkheden:
• Je gaat naar de eigen app van je werkgever, waar je je
Dat doe je gemakkelijk en snel via een
aanwezigheid registreert.
smartphone of een toepassing van je
• Je krijgt van je werkgever een QR-code of een weblink.
werkgever. Die brengt je naar Check in and out at work, waar je je
aanwezigheid registreert.
• Je gaat zelf naar de onlinedienst Check in and out
at work, waar je de nodige gegevens invult en de
Waarom moet je dit doen? registratie uitvoert.
Met deze verplichting wil de overheid weten wie er op de Hou wel rekening met het volgende:
werkplek aanwezig is in het kader van de veiligheid van • Bij de laatste twee mogelijkheden moet je je
```

### rsz-ciao-leaflet-construction p-adb995d376d6050a86c68b41 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
de werkplek en om sociale fraudebestrijding efficiënter aanmelden met Itsme of de MyGov app. Installeer dus
te maken. zeker één van deze apps. Niet-Belgen melden zich aan
via eIDAS of e-mail TOTP.
• Activeer de geolocatie op de smartphone.
Wanneer moet je je registreren? 2. Met je badge of een ander middel
Je werkgever kan er ook voor kiezen om de registratie
Je moet registreren wanneer je: automatisch uit te voeren als je je registreert met je
• aankomt op de werkplaats (IN) badge of met een ander middel van je werkgever.
Voer je werken in onroerende • de werkplaats verlaat (OUT)
staat uit of lever je stortklaar Je moet je aanwezigheid onmiddellijk en ter plaatse
(in ‘real time’) registreren.
beton?
Meer informatie
Dan moet je vanaf 1 april 2027 Twijfel je ergens over?
Wie doet wat? Neem dan zeker contact op met je werkgever.
zelf je aanwezigheid op de
Je registreert je aanwezigheid in Als je deze informatie graag met wat meer
werkplek registreren, in real een onlinedienst van de overheid: details naleest, scan dan de code of bezoek
checkinandout.fgov.be.
time. Check in and out at work.
```

### rsz-ciao-leaflet-construction p-e269421b5f32aa4a895c40c4 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Vraag aan je werkgever hoe je
de registratie uitvoert.
Jij kunt je registratie nakijken
en je werkgever kan dat ook.
FEDERALE OVERHEIDSDIENST
Werkgelegenheid, Arbeid
en Sociaal Overleg
Check in and out at work
```

### workinginbelgium-check-in-and-out-at-work p-a53c00ce5168b386219d146c (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Voor buitenlandse werknemers en zelfstandigen
Om toegang te krijgen tot de beveiligde onlinedienst Check in and out at work, moeten buitenlandse werknemers en zelfstandigen beschikken over erkende digitale sleutels zoals itsme, eIDAS of met een veiligheidscode per e-mail of in een mobiele app (TOTP).
```

### workinginbelgium-check-in-and-out-at-work p-b2dd237a13f00425e4e4ca50 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Erkende digitale sleutels om u aan te melden bij Check in and out at work
Meld u aan bij Check in and out at work met een van de volgende digitale sleutels:
MyGov.be: deze optie kunt u gebruiken als u een Belgische elektronische identiteitskaart hebt. Meer informatie vindt u op de helpcentrum-pagina van de MyGov.be website.
itsme: deze optie kunt u gebruiken als u een Belgische elektronische identiteitskaart hebt. Meer informatie vindt u op de itsme-pagina van het CSAM-Helpcentrum
eIDAS: deze digitale sleutel kunt u gebruiken als u geen Belgische identiteitskaart hebt, maar wel een ander erkend Europees elektronisch identificatiemiddel. Om te weten of uw elektronisch identificatiemiddel in aanmerking komt, kiest u bij het aanmelden ‘Aanmelden met een elektronisch identificatiemiddel erkend op Europees niveau’. U krijgt dan een overzicht van de landen die een actief elektronisch identificatiemiddel hebben.
Wanneer u zich voor het eerst aanmeldt met eIDAS, hebt u uw Europees elektronisch identificatiemiddel, uw e-mailadres en uw telefoonnummer nodig. Als u geen Belgisch rijksregisternummer of BIS-nummer hebt, zal er een nummer aangemaakt worden. Meer informatie vindt u op de eIDAS-pagina van het CSAM-Helpcentrum.
E-mail TOTP: ondersteunt uw land de digitale sleutels itsme of eIDAS niet, of hebt u geen Belgisch nationaal identificatienummer (BIS-nummer)? Dan moet u een afspraak maken voor een videogesprek met Sigedis, de partner van de instellingen voor sociale zekerheid op het vlak van persoonsidentificatie. Die afspraak maakt u op de belgianID-website. Via controle van een aantal documenten gaat Sigedis na of u al een BIS-nummer hebt. Hebt u er geen, dan maakt Sigedis een nummer voor u aan. Via het videogesprek helpt Sigedis u om een digitale sleutel te krijgen.
```

### workinginbelgium-check-in-and-out-at-work p-3259d9da7471d04c34726735 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Wettelijke basis
De wettelijke basis voor de aanwezigheidsregistratie in de schoonmaaksector vindt u in de Programmawet 26/12/2022, titel 4, hoofdstuk 1, art. 22 tot 48, en hoofdstuk 2, art. 49 (§9 art. 30 bis van de wet van 27/06/69).
De wettelijke basis van de aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten, en de levering van stortklaar beton vindt u in afdeling 4 van hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van het werk.
```

### nar-advice-2465-attendance-registration p-d037e9c12335499c2a8986ae (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
 De hoofdaannemer moet aan alle actoren in de keten duidelijk meedelen dat het
om een werf van meer dan 500.000 euro gaat; die informatie moet in de applicatie
van de RSZ worden vermeld;
Advies nr. 2.465 8
 De onderaannemers worden door hun opdrachtgevers contractueel op de hoogte
gebracht van de applicatie en, in voorkomend geval, van het check-in-check-out-
systeem;
 De werkgever moet zijn personeel vooraf op de hoogte stellen van de registratie-
plicht, hetzij via de arbeidsovereenkomst, hetzij via het arbeidsreglement;
 De werknemer moet zijn aanwezigheid correct registreren bij elke aankomst op en
elk vertrek van de bouwplaats.
2.2.5 Aandachtspunten met betrekking tot de onlinedienst
- Geolokalisatie
De Raad wijst op het belang van geolokalisatie, zowel om veiligheidsredenen als
voor een doeltreffende controle van de aanwezigheden.
Hij heeft ook kennis kunnen nemen van de praktische moeilijkheden die gepaard
gaan met geolokalisatie bij het gebruik van de onlinedienst voor aanwezigheids-
registratie, met name wanneer bouwplaatsen dicht in elkaars buurt liggen of wan-
neer de gegevens van het "track and trace"-systeem onjuist zijn.
Hij vraagt dat er concrete oplossingen worden gevonden voor de eventuele pro-
```

### nar-advice-2465-attendance-registration p-ff8c879ceb6c69353102cf94 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
blemen die voortvloeien uit de geolokalisatie van personen die op bouwplaatsen
aanwezig zijn.
- Gegevens van de applicatie
De Raad acht het noodzakelijk dat zowel de werknemers als de ondernemingen
kennis kunnen nemen van de gegevens in de applicatie.
- Administratieve vereenvoudiging
De Raad vraagt na te gaan welke documenten niet meer verplicht zouden zijn als
gevolg van die nieuwe verplichting.
Advies nr. 2.465 9
2.2.6 Digitale inclusie
De Raad zou willen dat er bijzondere aandacht wordt besteed aan personen die met
de digitale kloof worden geconfronteerd.
Hij stelt daarom voor om te voorzien in adequate begeleiding en om in overleg met
de betrokken sectoren oplossingen uit te werken, om ervoor te zorgen dat die perso-
nen kunnen voldoen aan de verplichting om hun aanwezigheid (IN-OUT) op bouw-
plaatsen te registreren. Om elke vorm van rechtsonzekerheid te voorkomen, moeten
de modaliteiten van die oplossingen nauwkeurig en officieel worden vastgelegd.
2.2.7 ConstruBadge
In het kader van zijn werkzaamheden heeft de Raad kennisgenomen van het feit dat
er, in overleg met de sociale partners van de bouwsector, een persoonlijk visueel
```

### nar-advice-2465-attendance-registration p-3e98360e5e84f441bf0d12c0 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
identificatiemiddel voor elke werknemer in de sector wordt ontwikkeld: de Constru-
Badge.
Hij vraagt dan ook dat er, in samenwerking met de RSZ, wettelijke en reglementaire
maatregelen zouden worden genomen om ervoor te zorgen dat het ConstruBadge-
systeem wordt opgenomen in de wet van 4 augustus 1996 betreffende het welzijn
van werknemers bij de uitvoering van hun werk.
***
Advies nr. 2.465 10
```

### nar-advice-2465-attendance-registration p-4285dc389eb540e669b39235 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Artikel 132/1 van het Sociaal Strafwetboek voorziet echter al sinds 2016 in een ad-
ministratieve boete (sanctie van niveau 1) voor elke persoon die op een bouwplaats
aanwezig is en niet voldoet aan de verplichting om zijn aanwezigheid te registreren.
In strijd met dit beginsel en zoals bevestigd door de beleidscel, wordt artikel 132/1 in
de praktijk evenwel niet toegepast: de administratieve boetes worden door de sociale
inspectie nog steeds aan de werkgever gericht in plaats van aan de werknemer.
Gezien de verscherping van de verplichte aanwezigheidsregistratie is het van cruci-
aal belang dat het in geval van een inbreuk de werknemer is die verantwoordelijk
wordt gehouden voor de verplichting om zijn aanwezigheid te registreren. Alleen hij
weet op het moment zelf wanneer hij de bouwplaats betreedt en verlaat.
De verantwoordelijkheid van de werknemer moet dus opnieuw worden gedefinieerd
in de wet van 4 augustus 1996, want volgens het ter advies voorgelegde voorontwerp
van wet, zou de registratieplicht enkel worden aangevuld met de woorden "bij elke
aankomst op en elk vertrek van de bouwplaats". Die wijziging volstaat niet om een
verandering in de praktijk van de sociale inspectiediensten te bewerkstelligen. Om te
garanderen dat de overdracht van verantwoordelijkheid daadwerkelijk wordt toege-
past, zijn de leden die de werkgeversorganisaties vertegenwoordigen, van mening
dat een volledige herformulering van de artikelen 31bis tot 31octies van de wet van
4 augustus 1996 onvermijdelijk is. Met het nieuwe registratiesysteem zal de wetgever
eenieders verantwoordelijkheden duidelijk moeten definiëren:
```

### rsz-checkinatwork-rest-user-guide-1-4 p-04504bc7505f89f235039925 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Standaardverloop .................................................................................................................................................. 9
Creatie ............................................................................................................................................................... 9
Raadpleging ..................................................................................................................................................... 11
Verwerkingstermijnen ..................................................................................................................................... 11
De opmerkingen .................................................................................................................................................. 12
Technische documentatie ........................................................................................................................................ 15
RegisterInBulk ...................................................................................................................................................... 15
Beschrijving ..................................................................................................................................................... 15
Aanvraag.......................................................................................................................................................... 15
Antwoord ........................................................................................................................................................ 17
Voorbeeld ........................................................................................................................................................ 18
Read by id ............................................................................................................................................................ 21
Beschrijving ..................................................................................................................................................... 21
Aanvraag.......................................................................................................................................................... 21
Antwoord ........................................................................................................................................................ 21
Voorbeeld ........................................................................................................................................................ 24
Search .................................................................................................................................................................. 25
Beschrijving ..................................................................................................................................................... 25
Aanvraag.......................................................................................................................................................... 25
Andere parameters ......................................................................................................................................... 27
```

### rsz-checkinatwork-rest-user-guide-1-4 p-e443d6b05121348681387164 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Antwoord ........................................................................................................................................................ 27
Voorbeeld ........................................................................................................................................................ 28
Versie 1.4 2
Versie 1.4 3
Aanwezigheidsregistratie in de toepassing Check in and out
at work
Een aanwezigheidsregistratie komt overeen met het registreren van een IN- of OUT-beweging van een werker
op een arbeidsplaats.
Er zijn twee soorten registraties mogelijk afhankelijk van het werk dat wordt uitgevoerd:
• IN: begin van een prestatie of einde van een pauze, of aankomst op de werkplaats;
• OUT: einde van een prestatie of begin van een pauze, of vertrek van de werkplaats.
Elke aanwezigheidsregistratie bevat de volgende gegevens:
• De werker, geïdentificeerd aan de hand van zijn INSZ;
• De arbeidsplaats, geïdentificeerd aan de hand van geografische coördinaten of een adres;
• De datum en het tijdstip van registratie;
• De referte naar de aangifte in Catena waaraan de registratie gekoppeld is.
Check in and out at work (CIaO) is de toepassing waarmee aanwezigheidsregistraties van werkers in de
betrokken sectoren kunnen worden geregistreerd en geraadpleegd.
Er zijn twee manieren om registraties uit te voeren:
• via de mobiele toepassing CIaO;
```

### rsz-checkinatwork-rest-user-guide-1-4 p-f2d5dd83c742baa894a3013d (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
• via de REST-webservice PresenceRegistration, eventueel geïntegreerd in een bestaand
registratiesysteem.
Dit document beschrijft de functionele aspecten van de REST-webservice PresenceRegistration.
Versie 1.4 4
Voorbereiding
Voor het gebruik van de REST-webservice PresenceRegistration moeten enkele voorbereidende stappen
worden uitgevoerd. Deze stappen worden beschreven in de REST-documentatie van de Sociale Zekerheid.
(https:/www.rest-documentation.socialsecurity.be)
Ondernemingen die al gebruikmaken van andere diensten van de Sociale Zekerheid, hebben mogelijk
bepaalde hieronder beschreven stappen al doorlopen.
De belangrijkste vereisten zijn:
• identificatie van de werkgever;
• het aanmaken of verkrijgen van een certificaat;
• het aanmaken van een webserviceaccount in Channel Management. (Activating and managing
your REST channel in Chaman | REST Documentation.)
Voor Check in and out at work moet het webserviceaccount:
• van het type REST zijn;
• beschikken over de beveiligde autorisatie "Check In And Out @ Work".
Versie 1.4 5
Swagger
```

### rsz-checkinatwork-rest-user-guide-1-4 p-1926ae2ebd268f41dcf50512 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Eén enkele oproep. De opmerkingen worden niet meer verwerkt, en alleen
Op dag D + 90
als de geldigheid van de aanwezigheid FAILED is.
Versie 1.4 14
Technische documentatie
RegisterInBulk
Beschrijving
De methode registerInBulk maakt het mogelijk om een of meerdere aanwezigheden te creëren (tot 200 per
aanvraag) met de volgende voorwaarde: de registraties moeten in real time plaatsvinden; registraties met
een vertraging van meer dan 10 minuten worden niet aanvaard. Deze aanwezigheden worden vervolgens
asynchroon verwerkt door Check in and out at work.
Aanvraag
HTTP POST /presenceRegistrations/registerInBulk
Body
De body van het verzoek moet een lijst van ‘presence’-objecten bevatten, vergelijkbaar met deze :
{
"items": [
{...},
{...}
]
```

### rsz-checkinatwork-rest-user-guide-1-4 p-8f50e2c9980143797eee9e2d (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
}
Elk object moet overeenkomen met de onderstaande beschrijving:
Naam van de eigenschap Type waarde Verplicht Beschrijving
De datum waarop de IN of OUT heeft
plaatsgevonden, in ISO 8601-
standaardformaat:
string <date- YYYY-MM-DDTHH:MM:SSZ
registrationDate Ja
time>
• YYYY-MM-DD voor de datum
• HH:MM:SS voor het uur
• Z om de zone of tijdzone weer te geven
waarin de datum wordt gegeven
string Het Rijksregisternummer (INSZ) van de werker die
ssin Ja
<^\d{11}$> de IN of OUT heeft gedaan
Versie 1.4 15
Het type aanwezigheid :
• IN: begin van een prestatie of einde van
string ["IN",
```

### rsz-checkinatwork-rest-user-guide-1-4 p-27f47c25ea1f28fe65969d35 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
type Ja een pauze, of aankomst op de werkplaats
"OUT"]
• OUT: einde van een prestatie of begin
van een pauze, of vertrek van de
werkplaats
De werkgever voor wie de aanwezigheid is
geregistreerd. Dit object mag slechts één van deze 2
eigenschappen bevatten:
• enterpriseNumber: string
employer Object Ja <^[0|1]\d{9}$>: het ondernemingsnummer
van de werkgever (Belgische werkgever)
• foreignVatNumber: string <maximale
lengte van 255>: het btw-nummer van de
werkgever (buitenlandse werkgever)
De werkplek waar de aanwezigheid is geregistreerd.
Dit object mag slechts een van deze 2
eigenschappen bevatten:
• coordinates: object: de coördinaten van
de werkplek waar de werker zijn
aanwezigheid registreert (in WGS84-
```

### rsz-checkinatwork-rest-user-guide-1-4 p-e43bae0c241df0173962e51e (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
formaat)
o longitude: number: de
lengtegraad van de
placeOfWork Object Ja
coördinaten (X)
o latitude: number: de
breedtegraad van de
coördinaten (Y)
• address : object: het adres van de
werkplaats. Gebruik geen afkorting.
o postcode : string : postcode
o municipaltyName : string :
gemeente
o streetName : string : straatnaam
o houseNumber : string :
huisnummer
o boxNumber : string : busnummer
contractualRelationshipRefere string <^[A-HJ- De referte aangifte (Catena) van het contract tussen
Ja de klant/opdrachtgever en de aangever
nce NP-Z0-9]{13}$>
```

### rsz-checkinatwork-rest-user-guide-1-4 p-ac55d5ce24a101d7f4eff046 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Versie 1.4 16
Antwoord
Voor elke aanwezigheid die in de aanvraag is verzonden, is er een bijbehorend object in het antwoord:
{
"items": [
{...},
{...}
]
}
Elk object komt overeen met de onderstaande beschrijving:
Naam van de eigenschap Type waarde Verplicht Beschrijving
• Als er een fout is opgetreden, is deze
eigenschap leeg.
createdPresenceRegistration Object Nee • Als de aanwezigheidsregistratie succesvol
is opgeslagen, bevat deze eigenschap de
geregistreerde aanwezigheid (met het
unieke ID)
• Als er een fout is opgetreden, heeft dit
object 2 eigenschappen:
o presenceRegistrationSubmitted: beschrijft
```

### rsz-checkinatwork-rest-user-guide-1-4 p-dbd65c389457370263d6b869 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Versie 1.4 11
• Het kan een probleem zijn met de aangifte in Catena. Dit moet in Catena opgelost worden.
Bijvoorbeeld, de opmerking "12. De onderneming heeft geen contract in Catena". Als u een
aangevende ondernemer bent, betekent dit dat een werker van een onderneming die niet is
aangegeven in Catena, voor uw aangifte heeft gewerkt. In dit geval moet de aangifte in Catena zo
snel mogelijk aangepast worden.
• Het kan ook een probleem zijn met het gebruik van Check in and out at work door uw werkers.
Bijvoorbeeld, de opmerking "21. Ontbrekende registratie OUT" betekent dat twee opeenvolgende
‘IN’-registraties voor deze werker werden ontvangen.
De opmerkingen
Dit zijn de verschillende mogelijke opmerkingen. Raadpleeg titel 3 van het document met procedures bij
technisch defect, nalatigheid of vergissing om te weten te komen welke actie u moet ondernemen.
Code van de opmerking Benaming
CAW_1 Er bestaat geen relatie tussen de werknemer en de
onderneming
CAW_2 De relatie tussen de werker en de onderneming is niet
meer actief
CAW_3 De onderneming is geen werkgever of zelfstandige
CAW_4 De onderneming bestaat niet
CAW_5 De geregistreerde persoon is geen houder van een
```

### rsz-checkinatwork-rest-user-guide-1-4 p-8570e9f1a7a71062027cf3ef (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
wettelijke functie voor deze onderneming
CAW_6 Er bestaat geen Limosa voor deze identificatie
CAW_7 Limosa bestaat maar is niet actief
CAW_8 Geen Limosa voor dit INSZ-BIS
CAW_9 Geen actieve Limosa voor dit INSZ-BIS
CAW_10 De aangifte in Catena bestaat niet voor deze
identificatie
CAW_11 De aangifte in Catena bestaat maar is niet actief
CAW_12 De onderneming heeft geen contract in Catena
CAW_14 Een gelijkaardige registratie bestaat al
CAW_15 INSZ is onbekend
Versie 1.4 12
Code van de opmerking Benaming
CAW_16 De werkgever is inactief in het repertorium
CAW_17 Contract is inactief in Catena
CIAO_21 Twee of meer IN's na elkaar
CIAO_22 Twee of meer OUT's na elkaar
CIAO_24 OUT zonder dat er in de 24 uur voordien een IN was
CIAO_25 Geen GPS-coördinaten
CIAO_32 Termijn voor ontvangst van de registratie
```

### rsz-checkinatwork-rest-user-guide-1-4 p-10ac2734eda6b523211c7270 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
overschreden
CIAO_33 Geen Limosa voor INSZ-BIS
CIAO_35 Dienst geocoding niet beschikbaar
CIAO_36 GPS-coördinaten niet correct
CIAO_37 Adres niet verifieerbaar wegens ontbrekende
informatie
CIAO_38 Adres kan niet bepaald worden op basis van het
ingegeven adres
Batchverwerking
Een batchverwerkingssysteem wordt dagelijks uitgevoerd en herberekent de opmerkingen voor
aanwezigheidsregistraties met de validiteit FAILED. Elke dag zal de batch alle opmerkingen opnieuw
berekenen op de volgende datums:
Als D de datum is waarop de batch wordt uitgevoerd:
• D - 1 (opmerkingen van de vorige dag)
• D - 7 (opmerkingen aangemaakt 1 week geleden)
• D - 30 (opmerkingen aangemaakt 1 maand geleden)
• D - 90 (opmerkingen aangemaakt 3 maanden geleden)
Versie 1.4 13
Om onnodige belasting van de dienst te vermijden wordt aanbevolen de registraties enkel te raadplegen op
momenten waarop een herberekening van de opmerkingen kan plaatsvinden.
```

### royal-decree-2014-02-11 p-4e854163fe3416e25ad9ebc5 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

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
Justel databank
Dossiernummer : 2014021105
Naar boven
Naar boven
```

### royal-decree-2014-02-11 p-e58022b4c58a122767dd15ac (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Titel
2014201196
11 FEBRUARI 2014. - Koninklijk besluit tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen(NOTA : Raadpleging van vroegere versies vanaf 21-02-2014 en tekstbijwerking tot 19-12-2022)
Bron: Sociale Zekerheid - Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 21 februari 2014
Nummer: 2014201196
bladzijde: 14399
Dossiernummer: 2014-02-11/05
Inwerkingtreding : 1 april 2014
1 gearchiveerde versie
2 uitvoeringbesluiten
```

### royal-decree-2014-02-11 p-18f3c1f7dec3f33eac8340dd (context by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Inhoudstafel
HOOFDSTUK 1. - Uitvoering van het artikel 31ter, § 3, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
Afdeling 1. - De eigenschappen van het registratiesysteem
```

### royal-decree-2014-02-11 p-cc87c613fed49858e80450a0 (context by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 9. De registratie via een andere methode moet gebruik maken van een door voornoemde Rijksdienst ter beschikking gestelde elektronische interface die het mogelijk maakt de aanwezigheden hetzij onmiddellijk hetzij anticipatief te registreren onder de verantwoordelijkheid van de gebruiker ervan, en dit via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten als het in de artikelen 2 en 3 bedoelde apparaat en middel, die op de arbeidsplaats worden gebruikt.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-4ee23068a98e01805696b683 (context by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 5. In artikel 9 van hetzelfde besluit worden de woorden "hetzij onmiddellijk hetzij anticipatief" vervangen door het woord "onmiddellijk".
```

### rsz-checkinatwork-rest-user-guide-1-4 p-50448e0cddc6d6b5e135d684 (context by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
200 De aanwezigheid is succesvol geregistreerd.
• Het id dat in de aanvraag is vermeld, komt niet overeen met een aanwezigheid.
OF
404
• De aanwezigheid bestaat, maar is niet gekoppeld aan de werkgever (of zijn keten van
onderaannemers) die is gelinkt aan de token van de aanvraag.
In geval van een code 200 bevat het antwoord dus een object zoals:
Naam van de
Type waarde Beschrijving
eigenschap
Unieke technische ID van de aanwezigheidsregistratie (te gebruiken
id number
in het endpoint van de raadpleging)
string <date-
registrationDate De datum waarop de IN of OUT heeft plaatsgevonden
time>
string
ssin Het INSZ van de werker die de IN of OUT heeft gedaan
<^\d{11}$>
Versie 1.4 21
```

### rsz-checkinatwork-rest-user-guide-1-4 p-68ff7c556e98df0f784ab6a0 (cited by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Het betreft de werker. Dit object bevat de volgende twee
eigenschappen:
worker Object
• givenName : string : de voornaam
• familyName : string : de familienaam
Type aanwezigheid:
string ["IN",
type • IN
"OUT"]
• OUT
De werkgever waarvoor de aanwezigheidsregistratie is
geregistreerd. Dit object mag slechts één van deze 2 eigenschappen
bevatten:
• enterpriseNumber : string <^[0|1]\d{9}$>: het
employer Object
ondernemingsnummer van de werkgever (Belgische
werkgever)
• foreignVatNumber : string <maximale lengte 255>: het BTW-
nummer van de werkgever (buitenlandse werkgever)
• name : string : benaming van de werkgever
```

### rsz-checkinatwork-rest-user-guide-1-4 p-49fb52ccdb1b96151cf17087 (context by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
De locatie waar de aanwezigheid is vastgelegd. Dit object mag
slechts één van deze 2 eigenschappen bevatten:
• coordinates: object: de coördinaten van de locatie waar de
werker zijn aanwezigheid registreert (in het WGS84-
formaat)
o longitude: number: de lengtegraad van de coördinaten (X)
placeOfWork Object o latitude: number: de breedtegraad van de coördinaten (Y)
• address : objet :het adres van de werkplaats. Gebruik geen
afkorting.
o postcode : string : postcode
o municipaltyName : string : gemeente
o streetName : string : straatnaam
o houseNumber : string : huisnummer
o boxNumber : string : busnummer
contractualRelatio string <^[A-HJ- De referte aangifte (Catena) van het contract tussen de
nshipReference NP-Z0-9]{13}$> klant/opdrachtgever en de aangever
activitySector string Activiteitssector in de Catena aangifte
Versie 1.4 22
activity string Beschrijft het type activiteit dat door de werker is uitgevoerd
(deprecated)
```

### rsz-checkinatwork-employer-management-guide p-22a7fc9a1fe8fc55b1ac4e79 (context by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Rechtsboven bevindt zich de volgende informatie:
• Versie: versienummer en -datum van de applicatie
• Hulp nodig? URL naar de officiële site van de RSZ
• Notificaties: als werkgever kan u uw lijst met notificaties raadplegen door op de knop te
klikken. De meldingen bevatten informatie over wijzigingen die de RSZ heeft aangebracht in
een of meer van uw registraties. De wijzigingen kunnen betrekking hebben op het
ondernemingsnummer, het aangifte van werken-nummer of beide. Via de knop
kan u de gewijzigde registratie bekijken. U kan het bericht ook als gelezen markeren
of deze actie uitvoeren voor al uw meldingen .
Als het KBO-nummer aangepast wordt dan is de registratie enkel zichtbaar in de lijst met
prestaties van de nieuwe onderneming en niet meer in die van de onderneming waarvoor de
registratie oorspronkelijk gedaan werd.
• Taal: de door de gebruiker gekozen taal (de gebruiker heeft de mogelijkheid om de taal te
wijzigen: FR - NL - DE - EN).
N.B.: Als de taal wordt gewijzigd nadat een zoekopdracht werd uitgevoerd, blijven de
zoekfilters behouden.
• Icoon met de initialen van de onderneming: wanneer men op het icoon klikt, ziet men
‘Onderneming’ (profiel waarmee men aangemeld is) en de naam van de onderneming
waarvoor men zich heeft aangemeld. De gebruiker heeft ook de mogelijkheid om zich af te
melden.
```

### rsz-checkinatwork-employer-management-guide p-08256e122ca28d6ea4e0212b (cited by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
5
Consultatie
• Aan de linkerkant vindt de gebruiker een lijst met zoekvelden waarbij de datum van vandaag
vooraf is ingevuld in de vakken ’Datum van’ en ‘tot’.
• Aan de rechterkant vindt hij het ‘Overzicht van de prestaties’ die aan de zoekcriteria
voldoen.
De gebruiker ziet enkel de registraties waartoe hij toegang heeft, namelijk:
• de registraties van de werknemers van zijn onderneming en registraties van zijn
onderaannemers in de aangifte van werken,
• de registraties van werknemers die zich voor deze aangifte van werken geregistreerd
hebben zelfs als hun werkgever er geen deel van uitmaakt.
6
Tabel met de prestaties
De tabel bevat volgende kolommen die kunnen gefilterd/gesorteerd worden:
• Datum: datum van de registratie
• Nr. AVW: aangifte van werken-nummer
• Werkplaats: het adres van de werkplaats dat is verkregen door de omzetting van de gps-
coördinaten of handmatig is ingevoerd
• Werknemer: INSZ-nummer gevolgd door de voornaam en naam
• Onderneming: ondernemingsnummer gevolgd door de benaming van de onderneming als
```

### rsz-checkinatwork-employer-management-guide p-c4d9f8f7caa2883fb6a3ebde (context by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
deze kon worden opgehaald
• IN: uur van de IN-registratie
• OUT: uur van de OUT-registratie
• Status/Geldigheid: de status/de geldigheid van de registratie, met volgende mogelijkheden:
o Gecreëerd/geregistreerd: voor de behandeling van de registratie,
o Te verifiëren: als er een opmerking aanwezig is bij de registratie,
o Gevalideerd: als er geen opmerkingen zijn bij de registratie,
o Geannuleerd: als alle gerelateerde registraties werden geannuleerd,
o Aangepast: als de registratie aangepast werd door de RSZ.
Een lijn bevat de gegevens van de IN- en OUT-registratie.
De gebruiker kan de details van de lijn weergeven door op te klikken.
Om alle opengeplooide kaarten tegelijk te sluiten, volstaat het om op te klikken linksboven de
tabel.
7
Men ziet een kaart per type registratie. Een kaart bevat de volgende informatie:
• Type registratie: IN of OUT
• Datum en uur van de registratie: het tijdstip waarop de registratie werd gedaan
• : icoon dat toelaat een wijziging van een registratie aan te vragen bij de RSZ. Wanneer de
gebruiker op de enveloppe klikt, komt hij terecht op het formulier Check In and Out at Work.
De informatie over de medewerker en de registratie worden automatisch ingevuld in het
```

### rsz-royal-decree-1969 p-99e3eef37f1c437e07ceb8fe (context by lk-55bab137-79b8-4951-8d4d-8d053fce4ad9)

```text
(21)<KB 2022-02-14/05, art. 2, 228; Inwerkingtreding : 01-01-2022>
(22)<KB 2022-03-17/08, art. 1, 229; Inwerkingtreding : 01-01-2022>
(23)<W 2022-07-20/13, art. 2, 232; Inwerkingtreding : 18-08-2022>
(24)<KB 2023-04-07/03, art. 1, 238; Inwerkingtreding : 01-01-2023>
(25)<KB 2023-09-15/03, art. 1, 240; Inwerkingtreding : 01-07-2023>
(26)<KB 2023-09-27/02, art. 1, 241; Inwerkingtreding : 01-01-2023>
(27)<KB 2024-01-31/06, art. 1, 246; Inwerkingtreding : 01-01-2024>
(28)<KB 2024-03-21/19, art. 1, 249; Inwerkingtreding : 01-01-2024>
(29)<KB 2024-04-09/10, art. 1, 250; Inwerkingtreding : 29-04-2024>
(30)<KB 2024-05-18/04, art. 1, 251; Inwerkingtreding : 01-07-2024>
(31)<KB 2025-10-19/03, art. 1, 255; Inwerkingtreding : 01-12-2024>
(32)<KB 2026-01-14/07, art. 1, 257; Inwerkingtreding : 01-10-2025>
(33)<KB 2026-07-09/06, art. 1, 260; Inwerkingtreding : 01-04-2026>
```

### rsz-royal-decree-1969 p-d34f6e5d72c90a30c98b5148 (cited by lk-55bab137-79b8-4951-8d4d-8d053fce4ad9)

```text
Art. 19bis.[1 § 1. Het voordeel toegekend onder de vorm van een maaltijdcheque wordt als loon beschouwd.
Indien een maaltijdcheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet toepasselijk. § 2 is echter wel toepasselijk op maaltijdcheques die worden verleend ter vervanging of ter omzetting van ecocheques die niet bijdrageplichtig voor de sociale zekerheid zijn.
Onverminderd § 2 worden de maaltijdcheques voor dagen waarvoor de werknemer het voordeel van artikel 19, § 2, 11° geniet, als loon beschouwd, tenzij die maaltijdcheques integraal worden aangewend om dat voordeel te verwerven.
Een maaltijdcheque mag niet gecumuleerd worden met een onkostenvergoeding voor een zelfde maaltijd voor dezelfde dag.
§ 2. Opdat zij niet als loon worden beschouwd, moeten elektronische maaltijdcheques terzelfder tijd aan alle volgende voorwaarden voldoen :
1° de toekenning van de maaltijdcheque moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak. Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de maaltijdcheque mag niet hoger zijn dan dat toegekend bij collectieve arbeidsovereenkomst in dezelfde onderneming, die de hoogste nominale waarde van de maaltijdcheque bepaalt.
Al de maaltijdcheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, worden als loon beschouwd;
2° het aantal toegekende maaltijdcheques moet gelijk zijn aan het aantal dagen waarop de werknemer normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust verricht. Ondernemingen waarin gelijktijdig, hetzij voor prestaties van voltijdse werknemers, hetzij voor prestaties van deeltijdse werknemers, hetzij voor beide, verschillende arbeidsregelingen van toepassing zijn en die inzake meerprestaties verplicht zijn om artikel 26bis van de arbeidswet van 16 maart 1971 toe te passen, kunnen dit aantal dagen berekenen door het aantal uren normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust die de werknemer tijdens het kwartaal heeft gepresteerd, te delen door het normale aantal uren per dag van de maatpersoon. Indien deze bewerking een decimaal getal oplevert, wordt het afgerond op de hogere eenheid. Indien het aldus verkregen getal groter is dan het maximum aantal werkbare dagen van de maatpersoon in het kwartaal, wordt het tot dit laatste beperkt. Ondernemingen die deze berekeningswijze willen toepassen moeten dat vaststellen bij collectieve arbeidsovereenkomst of, voor de ondernemingen die noch een ondernemingsraad noch een comité voor preventie en bescherming op het werk noch een syndicale delegatie hebben opgericht, in het arbeidsreglement; deze collectieve arbeidsovereenkomst of dit arbeidsreglement bepaalt tevens het normale aantal uren per dag van de maatpersoon en de wijze waarop het maximum aantal werkbare dagen van de maatpersoon in het kwartaal wordt berekend.
De elektronische maaltijdcheques worden iedere maand, in één of meer keren, gecrediteerd op de maaltijdchequerekening van de werknemer in functie van het aantal dagen van die maand waarop de werknemer vermoedelijk prestaties zal verrichten, zoals bedoeld in het voorgaand lid. De elektronische maaltijdcheques worden geacht te zijn toegekend aan de werknemer op het moment waarop diens maaltijdchequerekening wordt gecrediteerd. Uiterlijk de laatste dag van de eerste maand die volgt op het kwartaal wordt het aantal cheques in overeenstemming gebracht met het aantal dagen waarop de werknemer tijdens het kwartaal prestaties heeft verricht zoals bepaald in het voorgaande lid.
De maaltijdchequerekening is een databank waarop voor een werknemer een aantal elektronische maaltijdcheques zullen worden opgeslagen en die beheerd wordt door een uitgever erkend volgens de modaliteiten voorzien in het koninklijk besluit van 12 oktober 2010 [8 tot vaststelling van de erkenningsvoorwaarden en erkenningsprocedure voor uitgevers van maaltijd-, sport/cultuur-, eco-, en consumptiecheques in een elektronische vorm, tot uitvoering van artikelen 183 tot 185 van de wet van 30 december 2009 houdende diverse bepalingen]8.
De maaltijdcheques die het aantal dagen normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust van de werknemer overschrijden worden als loon beschouwd; indien de werknemer minder cheques ontvangt dan het totaal van deze dagen, wordt het bedrag van de werkgeverstussenkomst in de te weinig ontvangen cheques als loon beschouwd. De vaststelling van het aantal maaltijdcheques dat te veel of te weinig werd toegekend, gebeurt op basis van de toestand bij het verstrijken van de eerste maand die volgt op het kwartaal waarop de maaltijdcheques betrekking hebben;
3° de maaltijdcheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en de daarop betrekking hebbende gegevens (aantal maaltijdcheques, brutobedrag van de maaltijdcheques verminderd met het persoonlijk aandeel van de werknemer) voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
Al de maaltijdcheques toegekend zonder dat deze voorwaarde vervuld is worden als loon beschouwd;
4° de elektronische maaltijdcheque heeft een geldigheidsduur van twaalf maanden, te rekenen vanaf het ogenblik dat de maaltijdcheque op de maaltijdchequerekening wordt geplaatst. Hij mag enkel worden gebruikt ter betaling van een eetmaal of voor de aankoop van verbuiksklare voeding.
[3 In afwijking van het eerste lid wordt de geldigheidsduur van de elektronische maaltijdcheques, die in maart, april, mei en juni 2020 verlopen, met zes maanden verlengd. De minister bevoegd voor Sociale Zaken kan, na advies van de Nationale Arbeidsraad, bij ministerieel besluit een periode van meer dan 6 maanden vaststellen.]3
[4 In afwijking van het eerste en tweede lid worden de elektronische maaltijdcheques waarvan de geldigheidsduur in [6 2021]6 is afgelopen, heruitgegeven voor zover zij niet werden verlengd zoals bepaald in het vorige lid. De uitgever van de elektronische maaltijdcheques geeft opnieuw een cheque uit ten belope van hetzelfde bedrag als van de in [6 2021]6 vervallen maaltijdcheque aan de werknemer zonder bijkomende kosten voor de werknemer of zijn werkgever. Deze cheque heeft opnieuw een geldigheidsduur van twaalf maanden, te rekenen vanaf het ogenblik dat de nieuwe maaltijdcheque op de maaltijdchequerekening wordt geplaatst.]4
[5 In afwijking van het eerste lid wordt de geldigheidsduur van de elektronische maaltijdcheques, die in de periode van 1 november 2020 tot en met 31 maart 2021 verlopen, met zes maanden verlengd.]5
[7 Binnen drie maanden na de vervaldatum van de maaltijdcheques kan de werknemer de uitgever van de maaltijdcheques een eenmalig aanvraag doen tot reactivering. De eerste reactiveringsaanvraag van de werknemer is gratis ongeacht het aantal maaltijdcheques waarvoor de activering wordt gevraagd. Eventuele latere aanvragen om reactivering kunnen worden onderworpen, ongeacht het aantal maaltijdcheques waarop de aanvraag betrekking heeft, aan de betaling van een maximumbedrag van 5 euro ten laste van de werknemer tenzij de werknemer overmacht kan aantonen. Gereactiveerde maaltijdcheques hebben een geldigheidsduur van drie maanden. De uitgevers van de maaltijdcheques moeten ervoor zorgen dat de reactiveringsprocedure wordt meegedeeld zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010. Bovendien moeten de betrokken werknemers, bij elke reactiveringsaanvraag, op de hoogte worden gebracht van reactiveringsvoorwaarden zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010;]7
5° de tussenkomst van de werkgever in het bedrag van de maaltijdcheque mag ten hoogste [9 8,91 euro]9 per maaltijdcheque bedragen.
Al de maaltijdcheques met een werkgeverstussenkomst van meer dan [9 8,91 euro]9 worden als loon beschouwd;
```

### rsz-royal-decree-1969 p-97ef76e6d7bee5e8980722f7 (cited by lk-55bab137-79b8-4951-8d4d-8d053fce4ad9)

```text
6° de tussenkomst van de werknemer bedraagt ten minste het bedrag van de raming van de tweede maaltijd, bedoeld in artikel 20, tweede lid.
Al de maaltijdcheques met een tussenkomst van de werknemer die minder bedraagt dan dit bedrag worden als loon beschouwd.
7° Het aantal elektronische maaltijdcheques en het brutobedrag ervan, verminderd met het persoonlijk aandeel van de werknemer, worden vermeld op de afrekening, bedoeld in artikel 15, eerste lid, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
8° Vóór het gebruik van de elektronische maaltijdcheques kan de werknemer het saldo en de geldigheidsduur nagaan van de maaltijdcheques die hem werden toegekend en die nog niet gebruikt werden.
9° De elektronische maaltijdcheques kunnen enkel ter beschikking gesteld worden door een uitgever gezamenlijk erkend door de Minister bevoegd voor Sociale zaken, de Minister bevoegd voor Werk, de Minister bevoegd voor Zelfstandigen en de Minister bevoegd voor Economische zaken, zoals bepaald in bovenvermeld koninklijk besluit van 12 oktober 2010.
10° Het gebruik van de elektronische maaltijdcheques mag geen kosten voor de werknemer teweegbrengen, behalve in geval van diefstal of verlies onder de voorwaarden vast te stellen bij collectieve arbeidsovereenkomst op sectoraal of ondernemingsvlak, of in het arbeidsreglement wanneer de toekenning van de elektronische maaltijdcheques geregeld is door een individuele schriftelijke overeenkomst. In ieder geval kan de kost van de vervangende drager in geval van diefstal of verlies de nominale waarde van één elektronische maaltijdcheque niet overschrijden.
Elektronische maaltijdcheques, uitgegeven door een uitgever wiens erkenning werd ingetrokken of vervallen is overeenkomstig de bepalingen van bovenvermeld koninklijk besluit van 12 oktober 2010, blijven geldig tot de vervaldag van hun geldigheidsduur.]1
----------
(1)<KB 2014-06-29/17, art. 1, 178; Inwerkingtreding : 01-01-2016. Zie ook art. 2>
(2)<KB 2015-05-26/07, art. 1, 002; Inwerkingtreding : 01-01-2016>
(3)<KB 2020-05-20/10, art. 2, 211; Inwerkingtreding : 01-03-2020>
(4)<W 2020-12-20/09, art. 55, 215; Inwerkingtreding : 30-12-2020>
(5)<KB 2020-12-22/17, art. 2, 216; Inwerkingtreding : 01-11-2020>
(6)<W 2021-12-27/01, art. 151, 225; Inwerkingtreding : 31-12-2021>
(7)<KB 2022-11-22/01, art. 1, 235; Inwerkingtreding : 01-12-2022>
(8)<KB 2024-06-02/05, art. 1, 252; Inwerkingtreding : 01-07-2024>
(9)<KB 2025-11-10/01, art. 1, 256; Inwerkingtreding : 01-01-2026>
```

### rsz-royal-decree-1969 p-086894168c50d100063a6252 (context by lk-55bab137-79b8-4951-8d4d-8d053fce4ad9; excerpt; retrieve the complete passage with source.passages)

```text
Art. 19ter.<Ingevoegd bij KB 2006-06-30/30, art. 1; Inwerkingtreding : 01-07-2006> § 1. Het voordeel toegekend onder de vorm van een sport/cultuurcheque wordt als loon beschouwd.
Indien een sport/cultuurcheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of van enig ander voordeel of van een aanvulling bij het voorgaande, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet van toepassing.
§ 2. Opdat zij niet als loon worden beschouwd, moeten sport/cultuurcheques [5 afgeleverd op papieren drager of in een elektronische vorm]5 terzelfder tijd aan alle volgende voorwaarden voldoen :
1° de toekenning van de sport/cultuurcheque moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak of [5 , wanneer het afsluiten van een collectieve overeenkomst niet mogelijk is,]5 in een geschreven individuele overeenkomst voorzover de werkgever de cheques aan het geheel van werknemers of aan een categorie van werknemers toekent. Indien de werkgever niet valt onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten, dan moet de toekenning geregeld worden door, naargelang het geval, een protocolakkoord afgesloten op het niveau van het bevoegde Onderhandelingscomité of door de regeling vastgesteld door het paritair comité bedoeld hetzij in artikel 30 hetzij in artikel 31 van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven [1 door de Nationale Paritaire Commissie bedoeld in Art. 115 van de wet van 23 juli 1926 betreffende de NMBS en het personeel van de Belgische Spoorwegen,]1 of door schriftelijke individuele overeenkomst.
[5 Alle sport/cultuurcheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform zijn met de voorwaarden vastgesteld bij dit punt, worden als loon beschouwd;]5
2° de sport/cultuurcheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en de daarop betrekking hebbende gegevens (aantal sport/cultuurcheques, bedrag van de sport/cultuurcheque) voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
[5 Alle sport/cultuurcheques toegekend zonder dat deze voorwaarde vervuld is, worden als loon beschouwd;]5
3° [5 op de sport/cultuurcheque op papieren drager staat duidelijk vermeld dat zijn geldigheid tot 15 maanden beperkt is vanaf de datum van zijn terbeschikkingstelling aan de werknemer]5 en dat hij slechts aanvaard mag worden door de culturele operatoren die culturele activiteiten organiseren die behoren tot de in artikel 4 van de bijzondere wet van 8 augustus 1980 bedoelde aangelegenheden en die zijn erkend, goedgekeurd of gesubsidieerd door de bevoegde overheid, of door sportverenigingen voor wie een federatie, erkend of gesubsidieerd door de gemeenschappen, bestaat of behoren tot een van de [5 nationale sportfederaties]5. De bevoegde autoriteiten kunnen een lijst opstellen met de operatoren die onder het toepassingsgebied van dit artikel vallen. Deze lijst wordt overgemaakt aan de uitgevers van de cheque. [5 De terbeschikkingstelling wordt gedefinieerd als het ogenblik waarop de werknemer de cheques met een geldigheid van 15 maanden volgend op het einde van de maand waarin de cheques uitgegeven werden, ontvangt.]5
[5 Indien de sport/cultuurcheque een elektronische vorm heeft, is zijn geldigheid eveneens tot 15 maanden beperkt vanaf het ogenblik dat de elektronische sport/cultuurcheque op de sport/cultuurchequerekening wordt geplaatst en mag hij enkel worden aanvaard door de culturele operatoren en door sportverenigingen bedoeld in het eerste lid.]5
Alle sport/cultuurcheques waar deze informatie niet op voorkomt, worden als loon beschouwd;
[4 In afwijking van het eerste lid wordt de geldigheidsduur van sport- en cultuurcheques, waarvan de vervaldatum 30 september 2020 of 30 september 2021 is, verlengd tot en met 30 september 2022.]4
[5 Binnen de drie maanden na de vervaldatum van de sport/cultuurcheques kan de werknemer bij de uitgever van de sport/cultuurcheques een eenmalige aanvraag doen tot reactivering. De eerste reactiveringsaanvraag van de werknemer is gratis, ongeacht het aantal sport/cultuurcheques waarvoor de activering wordt gevraagd. Eventuele latere aanvragen om reactivering kunnen, ongeacht het aantal sport/cultuurcheques waarop de aanvraag betrekking heeft, worden onderworpen aan de betaling van een maximumbedrag van 5 euro ten laste van de werknemer tenzij de werknemer overmacht kan aantonen. Gereactiveerde sport/cultuurcheques hebben een geldigheidsduur van drie maanden. De uitgevers van de sport/cultuurcheques moeten ervoor zorgen dat de reactiveringsprocedure wordt meegedeeld zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010. Bovendien moeten de betrokken werknemers, bij elke reactiveringsaanvraag, op de hoogte worden gebracht van de reactiveringsvoorwaarden zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010.
De mogelijkheid tot reactivering bedoeld in het voorgaande lid, geldt eveneens voor sport/cultuurcheques die vóór 1 juli 2024 zijn uitgegeven en op die datum nog geldig zijn;]5
4° het totale bedrag van de sport/cultuurcheques door de werkgever toegekend mag per werknemer niet groter zijn dan 100 euro per jaar;
5°de sport/cultuurcheques kunnen geheel noch gedeeltelijk voor geld omgeruild worden.
[5 § 3. Onverminderd de in § 2 opgesomde voorwaarden, dienen de elektronische sport/culturecheques gelijktijdig aan de volgende voorwaarden te voldoen opdat zij niet als loon zouden worden beschouwd:
1° de elektronische sport/cultuurcheques worden geacht te zijn toegekend aan de werknemer op het moment waaro
[... 1570 more characters]
```

### rsz-royal-decree-1969 p-6d841aa0e232cf1ca917ff7e (context by lk-55bab137-79b8-4951-8d4d-8d053fce4ad9)

```text
In het geval de collectieve arbeidsovereenkomst bedoeld in het tweede lid op het niveau van het paritair (sub)comité wordt gesloten, dan moet deze, om rechtsgeldig te zijn, twee definities bevatten gebaseerd op respectievelijk een hoge winst in 2022 en een uitzonderlijk hoge winst in 2022, die de ondernemingen afbakent waar tijdens de crisis goede resultaten zijn behaald. De koopkrachtpremie van maximum 500 euro kan enkel in die ondernemingen worden toegekend waar er in 2022 een hoge winst werd behaald. In die ondernemingen waar er een uitzonderlijk hoge winst in 2022 werd behaald, kan de koopkrachtpremie maximum 750 euro bedragen.
In het geval er een collectieve arbeidsovereenkomst op ondernemingsvlak wordt gesloten, voegt men een verantwoording toe dat men een onderneming is waar tijdens de crisis goede resultaten zijn behaald.
In afwijking van de voorwaarden in de paragrafen 1 tot en met 3, zijn volgende specifieke voorwaarden van toepassing op de koopkrachtpremie:
1° [9 de beslissing tot toekenning en het ontstaan van het recht op de koopkrachtpremie moeten zich situeren vóór 1 januari 2024 en opgenomen zijn in een overeenkomst zoals bedoeld in het tweede lid, afgesloten uiterlijk op 31 december 2023; de koopkrachtpremie mag enkel worden uitgereikt tussen 1 juni 2023 en 31 maart 2024;]9
2° op de koopkrachtpremie op papieren drager staat duidelijk vermeld dat zij geldig is tot en met 31 december 2024;
3° het totale bedrag van de door de werkgever toegekende koopkrachtpremies mag niet meer bedragen dan 750 euro per werknemer;
4° de keuze voor koopkrachtpremies op papieren drager wordt geregeld via een collectieve arbeidsovereenkomst. Kan een dergelijke overeenkomst op het niveau van de onderneming niet worden gesloten bij gebrek aan een vakbondsafvaardiging of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan wordt de keuze voor koopkrachtpremies op een papieren drager geregeld door een individuele schriftelijke overeenkomst. In dit geval is paragraaf 3, eerste lid, 3°, niet van toepassing.]8
[9 In geval van uitreiking van de koopkrachtpremie na 31 december 2023 wordt deze, in afwijking van artikel 21, eerste lid, gekoppeld aan de periode waarin het recht op de premie ontstaat op grond van de overeenkomst, bedoeld in het tweede lid.]9
----------
(1)<Ingevoegd bij KB 2020-07-15/03, art. 1, 213; Inwerkingtreding : 17-07-2020>
(2)<W 2020-07-31/16, art. 2, 214; Inwerkingtreding : 17-07-2020>
(3)<KB 2020-12-28/04, art. 6, 217; Inwerkingtreding : 31-12-2020>
(4)<KB 2021-07-21/01, art. 1, 221; Inwerkingtreding : 01-08-2021>
(5)<KB 2021-07-21/01, art. 2, 221; Inwerkingtreding : 01-08-2021>
(6)<KB 2021-12-19/01, art. 1, 223; Inwerkingtreding : 31-12-2021>
(7)<KB 2022-11-22/01, art. 3, 235; Inwerkingtreding : 01-12-2022>
(8)<KB 2023-04-23/01, art. 1, 239; Inwerkingtreding : 01-05-2023>
(9)<KB 2023-12-18/05, art. 1, 245; Inwerkingtreding : 31-12-2023>
(10)<KB 2024-06-02/05, art. 4, 252; Inwerkingtreding : 01-07-2024>
```

### rsz-royal-decree-1969 p-140429cdeb48216b26b267fa (cited by lk-55bab137-79b8-4951-8d4d-8d053fce4ad9)

```text
Art. 20.<KB 2004-04-27/31, art. 1, 120; Inwerkingtreding : 01-01-2003> § 1. De voordelen in natura worden geschat tegen een in euro uitgedrukt bedrag dat met hun courante waarde overeenstemt.
§ 2. Er wordt evenwel afgeweken van § 1 voor de hiernavolgende voordelen in natura :
1° kost en, wanneer de werknemer niet over een huis of verschillende woonvertrekken beschikt, inwoning worden als volgt geschat :
Eerste maaltijd (ontbijt) : 0,55 euro;
Tweede maaltijd (hoofdmaaltijd) : 1,09 euro;
Derde maaltijd (avondmaal) : 0,84 euro;
Inwoning (per dag) : 0,74 euro.
2° [1 het voordeel van het persoonlijk gebruik van een kosteloos ter beschikking gestelde vaste of mobiele PC, tablet, vaste of mobiele internetaansluiting, mobiele telefoon of vast of mobiel telefoonabonnement wordt forfaitair vastgesteld op :
a) 72 EUR per jaar voor een kosteloos ter beschikking gestelde vaste of mobiele PC;
b) 36 EUR per jaar voor een kosteloos ter beschikking gestelde tablet of een mobiele telefoon;
c) 60 EUR per jaar voor een kosteloos ter beschikking gestelde vaste of mobiele internetaansluiting; indien er meerdere abonnementen zijn, wordt dit bedrag slechts éénmaal in rekening gebracht;
d) 48 EUR per jaar voor een kosteloos ter beschikking gesteld vast of mobiel telefoonabonnement.]1
----------
(1)<KB 2018-02-07/07, art. 1, 198; Inwerkingtreding : 01-01-2018>
```

### rsz-royal-decree-1969 p-45c406120bd821f8a5a285e7 (context by lk-55bab137-79b8-4951-8d4d-8d053fce4ad9)

```text
Art. 21. <KB 2001-06-10/60, art. 4, 098; Inwerkingtreding : 01-01-2003> Het loon is gekoppeld aan de periode waarop het betrekking heeft. De sommen die betaald worden bij het verstrijken van een semester of van een jaar en waarvan het bedrag geen 20 pct. van de andere lonen voor dat semester of dat jaar te boven gaat, worden evenwel gekoppeld aan het kwartaal gedurende welke zij betaald worden of aan het laatste kwartaal waarin arbeidsdagen voorkomen.
De door artikel 19, § 2, 2°, als loon beschouwde vergoedingen worden gekoppeld aan de door deze vergoedingen gedekte periode. De vergoeding bedoeld bij artikel 19, § 2, 2°, c), wordt geacht een periode te dekken die ingaat onmiddellijk na het verstrijken van de opzeggingstermijn of van de periode die wordt gedekt door de vergoeding bedoeld bij artikel 19, § 2, 2°, a). De vergoeding bedoeld bij artikel 19, § 2, 2°, d), wordt, vanaf de datum van de beëindiging van de dienstbetrekking geacht een periode te dekken gelijk aan het quotiënt van de deling met als deeltal het totaal bedrag van de vergoeding betaald door de werkgever en als deler het normaal bedrag van het loon van de laatste volledige maand waarin arbeidsdagen voorkomen.
Het in artikel 19, § 1, tweede lid, bedoelde percentage wordt, hetzij elk kwartaal, hetzij op het ogenblik dat de vergoeding is verschuldigd, gevoegd bij de bedragen en voordelen die het loon uitmaken.
Het loon voor de prestaties bedoeld in de artikelen 14 en 15 van het koninklijk besluit van 10 juni 2001 tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels is gekoppeld aan de dag waarop de inhaalrust genomen wordt.
```

### rsz-royal-decree-1969 p-52573a8ddf3aefc1ef19bf42 (context by lk-55bab137-79b8-4951-8d4d-8d053fce4ad9; excerpt; retrieve the complete passage with source.passages)

```text
Art. 19.§ 1. [Met afwijking van artikel 2, derde lid, 1° [21 , a)]21, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, wordt het gedeelte van het vakantiegeld dat overeenstemt met het normaal loon voor de vakantiedagen als loon beschouwd.] <KB 10-07-1973, art. 1>
[Het gedeelte van het vakantiegeld dat betaald wordt door de Rijksdienst voor jaarlijkse vakantie of door een bijzonder vakantiefonds, en dat aanleiding geeft tot de inning van bijdragen bij toepassing van het voorgaande lid , wordt forfaitair vastgesteld op 8 pct. van de andere sommen en voordelen die het loon vormen. Het wordt elk kwartaal aangegeven, samen met deze sommen en voordelen.] <KB 28-03-1975, art. 1>
[Wat de hoofdarbeiders betreft voor wie de aftrek werd verricht, bedoeld bij de artikelen 48, 49, 57 of 58 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie der loonarbeiders, zijnde verschuldigd op het bedrag van het normaal loon voor de vakantiedagen, berekend overeenkomstig de artikelen 38, 39, 53 of 53bis van hetzelfde besluit [, verminderd met het bedrag waarop reeds bijdragen zijn betaald bij toepassing van het voorgaand lid].] <KB 29-09-1978, art. 1> <KB 2001-08-10/68, art. 1; Inwerkingtreding : 01-01-1998>
[31 Met afwijking van artikel 2, derde lid, 1°, a), van voornoemde wet van 12 april 1965, wordt eveneens als loon beschouwd, het normale loon zoals bedoeld in artikel 67, tweede lid, 1°, van het voornoemde koninklijk besluit van 30 maart 1967, in toepassing van hetzij artikel 67, hetzij artikel 67bis van hetzelfde besluit.]31
[21 Met afwijking van artikel 2, derde lid, 1°, c), van voornoemde wet van 12 april 1965, worden eveneens als loon beschouwd, de als aanvulling bij het wettelijk dubbel vakantiegeld uitbetaalde bedragen, met uitzondering van de aanvullende bedragen die bepaald zijn bij nationale collectieve arbeidsovereenkomsten die voor 31 december 1974 in paritair comité zijn gesloten, en de bedragen die betaald worden aan de begunstigden bedoeld in de collectieve arbeidsovereenkomst van 7 juni 2006, afgesloten in het nationaal paritair comité voor de sport, betreffende het vakantiegeld van de betaalde voetballer, ten belope van het deel van de daarin vermelde vergoeding dat het wettelijk dubbel vakantiegeld overschrijdt.]21
[4 Met afwijking van artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, wordt als loon beschouwd, de vergoeding die rechtstreeks of onrechtstreeks door de werkgever in deze arbeidsovereenkomst, wordt betaald, aan de werknemer in deze arbeidsovereenkomst, ingevolge een binnen een termijn van 12 maanden na het einde van de arbeidsovereenkomst gesloten overeenkomst op grond waarvan de vroegere werknemer zich ertoe verbindt om geen personeel of zelfstandige medecontractanten af te werven van zijn vroegere werkgever hetzij in eigen naam en voor eigen rekening hetzij in naam en voor rekening van één of meerdere derden, en/of zich ertoe verbindt om geen soortgelijke activiteiten uit te oefenen als dewelke hij uitoefende bij zijn vroegere werkgever, hetzij door zelf een onderneming uit te baten, hetzij door in dienst te treden van een concurrerende werkgever.]4
§ 2. Met afwijking van voornoemd artikel 2, eerste lid, worden niet als loon aangemerkt :
1° [de sluitingsvergoeding ten belope van een bedrag toegekend aan de werknemer per jaar anciënniteit in de onderneming en het totaal bedrag vermeld in artikel 23 van de wet van 26 juni 2002 betreffende de sluiting van de ondernemingen, die wordt uitgekeerd aan werknemers in geval van sluiting van de onderneming die hen tewerkstelt onder de voorwaarden bedoeld in artikel 3, van voormelde wet van 26 juni 2002 en de sluitingsvergoeding die aan werknemers wordt toegekend in geval van de stopzetting van de activiteiten van de natuurlijke persoon of van de vereniging die hen tewerkstelt, voor zover de natuurlijke persoon of de onderneming aan de voorwaarden voldoet bedoeld in artikel 3 van voornoemde wet van 26 juni 2002, ten belope van dezelfde bedragen als bedoeld in artikel 23 van bovenvermelde wet van 26 juni 2002;] <KB 2007-07-13/34, art. 1, 138; Inwerkingtreding : 01-07-2007>
2° [5 de aan de werknemers verschuldigde vergoedingen, wanneer de werkgever zijn wettelijke, contractuele of statutaire verplichtingen niet nakomt, met uitzondering nochtans van de vergoedingen, verschuldigd naar aanleiding van :
a) de onregelmatige beëindiging van de arbeidsovereenkomst door de werkgever;
b) de eenzijdige beëindiging van de arbeidsovereenkomst voor personeelsafgevaardigden;
c) de eenzijdige beëindiging van de arbeidsovereenkomst voor syndicale afgevaardigden;
d) de beëindiging van de arbeidsovereenkomst in gemeenschappelijk akkoord;]5
3° [6 ...]6
4° de bedragen die gelden als terugbetaling van de kosten die de werknemer heeft verricht om zich van zijn woonplaats naar zijn werkplaats te begeven, alsook de kosten die ten laste van zijn werkgever vallen [22 , inclusief de kosten ten laste van de werkgever, zoals bedoeld in de artikelen 32/1, § § 5 en 6, en 32/2, § § 5 en 6, van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992), ingevoegd bij de programmawet van 27 december 2021, zoals die gelden op 1 januari 2022]22;
[Wordt gelijkgesteld met een terugbetaling van de kosten, in de zin van het eerste lid, de mobiliteitsvergoeding die wordt betaald aan de werknemers bij toepassing van een forfaitaire regeling van terugbetaling van verplaatsingskosten, in gebruik in bedrijfstakken waar de werkplaats niet vast bepaald is, in zoverre volgende voorwaarden vervuld zijn :
a) de forfaitaire regeling van terugbetaling moet zijn ingesteld voor 1 januari 1980 zijn toegepast zonder onderbreking;
(NOTA : het arrest nr. 103.050, uitgesproken door de Raad van State op 31 januari 2002 (VIIde Kamer) vernietigt het a) van het onderhavig besluit, zie B.S. 11-04-2002, p. 14916)
b) de forfaitaire rege
[... 1111 more characters]
```

### rsz-royal-decree-1969 p-4df1edfe35f129b667a03ebb (cited by lk-55bab137-79b8-4951-8d4d-8d053fce4ad9)

```text
[10 De vergoeding of het voordeel voor verplaatsingen tussen de woonplaats en de plaats van tewerkstelling die wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2°, van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 9, § 3, van voormelde wet van 30 maart 2018;]10
[12 De vergoeding of het voordeel voor verplaatsingen tussen de woonplaats en de plaats van tewerkstelling die wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3, § 1, 2°, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 10, § 3, van de voormelde wet van 17 maart 2019;]12
5° de voordelen toegekend in de vorm van arbeidsgereedschap of werkkleding;
6° de bedragen die de werkgever aan de werknemer betaalt ten einde zich te kwijten van zijn verplichting om arbeidsgereedschap of werkkleding te bezorgen of om te zorgen voor kost en inwoning, wanneer de werknemer ver van zijn woning tewerkgesteld is;
7° de bedragen die aan de werknemers worden toegekend wegens hun aansluiting bij een vakorganisatie ten belope van het bedrag door de Minister van Sociale Voorzorg bepaald;
8° [de voordelen die door een Fonds voor bestaanszekerheid aan de werknemers worden toegekend in de vorm van zegels en die bepaald zijn bij regelingen welke vóór 1 januari 1970 werden ingevoerd;] <KB 24-10-1973, art. 1>
[9° de vergoedingen voor het toezicht in het kleuter- en lager onderwijs of voor de begeleiding van leerlingen in het leerlingenvervoer, toegekend aan leden van het onderwijzend of ander personeel die het bedoelde toezicht of de begeleiding bij wijze van bijkomende prestatie verrichten;] <KB 1985-08-12/42, art. 1, 008>
[10° de vergoeding voor de periode van arbeidsongeschiktheid met gewaarborgd loon tweede week, alsook de vergoeding verschuldigd voor de periode van arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de collectieve arbeidsovereenkomst nr. 12bis of nr. 13bis en de gelijkaardige voordelen betaald door een bestuur aangesloten bij de Rijksdienst voor sociale zekerheid van de provinciale en plaatselijke overheidsdiensten;] <KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>
[11° het verschaffen van eetmalen beneden de kostprijs in het bedrijfsrestaurant;] <KB 1987-12-11/49, art. 1, 021; volgens art. 3 : " Dit besluit treedt in werking op 1 januari 1988 behoudens voor de werkgevers en werknemers die gebonden zijn door een collectieve arbeidsovereenkomst waarin een maaltijdcheque ten voordele van de werknemers is voorzien. In dit geval zijn de bepalingen van dit besluit van toepassing bij het verstrijken van bedoelde collectieve arbeidsovereenkomst en uiterlijk op 1 januari 1989. ">
[12° het forfaitair loon gelijk aan de werkloosheidsuitkering vermeerderd met de aanvullende werkloosheidsuitkering die door het Fonds voor Bestaanszekerheid voor de Arbeiders van de Bouwnijverheid wordt uitbetaald voor de dagen inhaalrust bouwbedrijf, met een maximum van 12 dagen per kalenderjaar;] <KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>
[13° de vergoeding overeenstemmend met het loon voor de feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid;] <KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>
14° [de volgende geschenken :
a) de geschenken in natura, in speciën of in de vorm van betaalbons, geschenkcheques genaamd, als ze een totaal bedrag van [9 40]9 EUR per jaar per werknemer en [9 40]9 EUR per jaar voor elk kind ten laste van deze werknemer niet overschrijden en toegekend worden naar aanleiding van het Sinterklaasfeest, Kerstmis of Nieuwjaar;
b) de geschenken in speciën of in de vorm van geschenkcheques die aan de werknemer worden overhandigd wanneer hij een eervolle onderscheiding ontvangt als ze een totaal bedrag van [9 120]9 EUR per jaar per werknemer niet overschrijden;
c) de geschenken in speciën of in de vorm van geschenkcheques die aan een werknemer worden overhandigd ter gelegenheid van zijn pensionering als ze een bedrag van [9 40]9 EUR niet overschrijden per volledig dienstjaar dat de werknemer bij de betrokken werkgever in dienst is en met een totaal bedrag van tenminste [9 120]9 EUR en maximum [9 1000]9 EUR;
d) de geschenken in natura, in speciën of in de vorm van betaalbons die aan een werknemer worden overhandigd ter gelegenheid van zijn huwelijk of van het afleggen van een verklaring van wettelijke samenwoning, voor zover het toegekend bedrag geen [9 245]9 EUR per werknemer overschrijdt.
De in voorgaande lid bedoelde geschenkcheques mogen enkel worden ingeruild bij de ondernemingen die vooraf een akkoord hebben gesloten met de emittenten van die betaalbons, moeten een beperkte looptijd hebben en mogen aan de begunstigde niet in speciën worden uitbetaald;] <KB 2007-07-13/58, art. 1, 140; Inwerkingtreding : 01-10-2007>
[14 De geldigheidsduur van de geschenkcheques, die in maart, april, mei en juni 2020 aflopen, wordt met 6 maanden verlengd. De minister bevoegd voor Sociale Zaken kan bij ministerieel besluit, na advies van de Nationale Arbeidsraad, een periode van meer dan 6 maanden vaststellen;]14
[16 De geldigheidsduur van de geschenkcheques, die in de periode van 1 november 2020 tot en met 31 maart 2021 aflopen, wordt met 6 maanden verlengd.]16
[15° het voordeel bedoeld in artikel 38, § 3quater, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;] <KB 1996-12-20/31, art. 1, 067; Inwerkingtreding : 01-01-1997>
```

### rsz-royal-decree-1969 p-7c6c2126877ad1e46e68d0f9 (context by lk-55bab137-79b8-4951-8d4d-8d053fce4ad9; excerpt; retrieve the complete passage with source.passages)

```text
[2 16° de kilometervergoeding toegekend door de werkgever aan de werknemer voor verplaatsingen [8 met behulp van een vervoermiddel bedoeld in artikel 38, § 1, eerste lid, 14°, a) van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992)]8 tussen de woonplaats en de plaats van tewerkstelling, voor een bedrag van maximaal [28 0,178 euro]28. Dit bedrag wordt aan het indexcijfer van de consumptieprijzen van het Rijk aangepast. De aanpassing gebeurt met behulp van de coëfficiënt [3 vermeld in artikel 178, § 3, [27 eerste lid,]27 2° van het Wetboek van de inkomstenbelastingen 1992]3. Na de toepassing van de coëfficiënt wordt dit bedrag afgerond tot de hogere of lagere cent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.]2 [27 Het gedeelte van de kilometervergoeding dat het bedrag van [28 1.795 euro]28 per kalenderjaar vanaf 1 januari 2024 overschrijdt, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen. Dit bedrag wordt ook aan het indexcijfer van de consumptieprijzen van het Rijk aangepast met behulp van de coëfficiënt vermeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992. Na de toepassing van de coëfficiënt wordt dit bedrag afgerond tot het hogere of lagere veelvoud van 10 euro naargelang het cijfer van de eenheden al dan niet 5 bereikt. De kilometervergoeding wordt eveneens als loon voor de berekening van de socialezekerheidsbijdragen aangemerkt, indien ze werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid.]27
[10 De kilometervergoeding bedoeld in het eerste lid die wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2°, van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 9, § 3, van de voormelde wet van 30 maart 2018;]10
[12 De kilometervergoeding bedoeld in het eerste lid die wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3, § 1, 2°, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 10, § 3, van de voormelde wet van 17 maart 2019;]12
[17° de bijzondere forfaitaire vergoeding die is vastgelegd bij collectieve arbeidsovereenkomst en bedoeld is voor de werknemers van de inrichtingen en diensten welke ressorteren onder het Paritair Comité voor de opvoedings- en huisvestingsinrichtingen, voorzover zij erkend en gesubsidieerd worden door de Gemeenschap of het Gewest waarvan zij afhangen, bestaande uit de kampvergoeding voor vakantieverblijven die door de genoemde inrichtingen en diensten georganiseerd worden. Die vergoeding wordt gedurende maximaal dertig dagen per jaar toegekend aan het begeleidende personeel tot dekking van hun bijkomende werkelijke lasten of kosten. Ze bedraagt maximaal [28,48 EUR] per dag. <KB 2001-12-11/45, art. 3, 101; Inwerkingtreding : 01-01-2002>
Het bedrag waarin dit nummer voorziet, wordt [aan spilindexcijfer 103,14 (basis 1996 = 100)] gekoppeld en varieert zoals bepaald bij de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de algemene schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld;] <KB 1999-10-05/32, art. 1, 088; Inwerkingtreding : 01-07-1998> <KB 2001-12-11/45, art. 3, 101; Inwerkingtreding : 01-01-2002>
[18° het voordeel opgeleverd door opties op aandelen, zoals bepaald bij artikel 42 van de wet van 26 maart 1999 betreffende het Belgisch actieplan voor werkgelegenheid 1998 en houdende diverse bepalingen. Indien de prijs van de uitoefening van de optie lager is dan de op het ogenblik van het aanbod geldende waarde van de aandelen waarop de optie betrekking heeft, wordt dat verschil toch als loon aangemerkt voor de berekening van de sociale zekerheidsbijdragen.
Het zeker voordeel bedoeld in artikel 43, § 8, van de voornoemde wet wordt toch als loon aangemerkt voor de berekening van de sociale zekerheidsbijdragen;] <KB 1999-10-05/33, art. 1, 089; Inwerkingtreding : 01-01-1999>
[19° de vermindering, ten laste van de werkgever, van de normale prijs van de gefabriceerde of verkochte producten, of diensten geleverd door de werkgever, op voorwaarde dat de hoeveelheid van de aan elke werknemer verkochte producten of geleverde diensten het normale verbruik van het gezin van de werknemer niet overschrijdt. De werkgever moet kunnen aantonen dat hij zijn werknemers op deze voorwaarde heeft gewezen.
Onder normale prijs wordt de prijs verstaan die de werknemer als particuliere consument had moeten betalen, indien hij niet zou tewerkgesteld zijn door de werkgever die het product fabriceert of verkoopt of de dienst levert.
Levert de werkgever niet rechtstreeks producten of diensten aan de particuliere klant, dan is de normale prijs die welke een particuliere klant met een vergelijkbaar profiel als de werknemer in de detailhandel moet betalen.
De werkgever moet de nodige elementen kunnen voorleggen om de normale prijs te staven.
Is de prijsvermindering groter dan 30 % van het bedrag van de normale prijs, dan wordt het bedrag van de vermindering dat 30 % van de normale prijs overschrijdt, als loon beschouwd.
Is de prijs die de werknemer na aftrek van de prijsvermindering betaalt, lager dan de kostprijs van het product of de dienst, dan wordt het verschil tussen de prijs betaald door de werknemer en de kos
[... 2905 more characters]
```

### rsz-royal-decree-1969 p-e5b4ea8013efe96c543edc68 (context by lk-55bab137-79b8-4951-8d4d-8d053fce4ad9, lk-6d677893-398b-49d7-bfc4-69ba690ffaf4)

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
Justel databank
Dossiernummer : 1969112801
Naar boven
Naar boven
```

### rsz-royal-decree-1969 p-31eb33aa4714c070f7f2c9a4 (cited by lk-55bab137-79b8-4951-8d4d-8d053fce4ad9, lk-6d677893-398b-49d7-bfc4-69ba690ffaf4)

```text
Titel
1969112813
28 NOVEMBER 1969. - Koninklijk besluit tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders. (NOTA : Raadpleging van vroegere versies vanaf 27-01-1984 en tekstbijwerking tot 17-07-2026)
Publicatie: 5 december 1969
Nummer: 1969112813
bladzijde: 11753
Dossiernummer: 1969-11-28/01
Inwerkingtreding : 1 januari 1970
Erratum :Publicatie van 22 december 1970, nummer 1969112812, ERRATUM
Deze tekst wijzigt de volgende tekst:
1969112813
259 gearchiveerde versies
268 uitvoeringbesluiten
```

### rsz-royal-decree-1969 p-eaa01d816f871706b590a854 (context by lk-55bab137-79b8-4951-8d4d-8d053fce4ad9, lk-6d677893-398b-49d7-bfc4-69ba690ffaf4)

```text
Inhoudstafel
```

### social-security-act-1969 p-36d2ffb1818387d6e6aa7cac (context by lk-66525bae-6be6-4af1-891c-6fd250d5a6a2)

```text
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.
§ 7. De vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke maatschap, de stille maatschap of de maatschap verschuldigd zijn.
§ 8. Alvorens de activiteiten, bedoeld in § 1, 1°, aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, door middel van een registratiesysteem dat beschikbaar is op de portaalsite van de sociale zekerheid, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen. Deze gegevens worden opgenomen in een databank.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
De aannemer stelt voornoemde Rijksdienst in kennis van de datum van begin en einde van de werken. De Koning bepaalt wat wordt verstaan onder datum van begin en einde van de werken.
Evenzo, wanneer de tussenkomst van een onderaannemer, die werd aangemeld bij voornoemde Rijksdienst, wordt geannuleerd, informeert de aannemer de Rijksdienst hiervan.
De Rijksdienst voor Sociale Zekerheid is de verwerkingsverantwoordelijke bedoeld in artikel 4, 7), van de Verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) met betrekking tot de verwerking van de in lid 6 en 7 van dit artikel genoemde gegevens voor de in lid 8 van dit artikel genoemde doeleinden.
De gegevens met betrekking tot de opdrachtgever zijn
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn KBO-nummer;
- wanneer het gaat om een buitenlandse onderneming die is gevestigd in een lidstaat van de Europese Unie, het identificatienummer van het land van origine of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
- wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid of, bij gebrek daaraan, naam, voornaam en adres;
De gegevens met betrekking tot de arbeidsplaats zijn:
- het adres van de plaats van waaruit de verhuisactiviteiten worden uitgevoerd of diens GPS-coördinaten;
- het adres van de plaats waarnaar wordt verhuisd of de opslagplaats, bij gebrek daarvan diens GPS-coördinaten;
De gegevens met betrekking tot de onderaannemer zijn:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn KBO-nummer;
- wanneer het gaat om een buitenlandse onderneming die is gevestigd in een lidstaat van de Europese Unie, het identificatienummer van het land van origine of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
- wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid of, bij gebrek daaraan, naam, voornaam en adres.
De registratie van gegevens bedoeld in deze paragraaf heeft tot doel de veiligheid van de natuurlijke personen te verbeteren, zwartwerk en sociale fraude te bestrijden en de correcte toepassing van de hoofdelijke aansprakelijkheid en de inhouding op facturen bedoeld in de paragrafen 2 tot 6 van dit artikel, evenals de aanwezigheidsregistratie.
```

### social-security-act-1969 p-68efc980ccdd8f47e947b07b (cited by lk-66525bae-6be6-4af1-891c-6fd250d5a6a2)

```text
Voor de doeleinden bedoeld in het achtste lid, worden de in deze paragraaf bedoelde persoonsgegevens niet langer bewaard dan noodzakelijk, met een maximale bewaartermijn die één jaar na de verjaring van alle vorderingen die tot de bevoegdheid van de verwerkingsverantwoordelijken behoren en, in voorkomend geval, de integrale betaling van alle hiermee verbonden bedragen niet mag overschrijden.
Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité, bedoeld in artikel 41 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het vorige lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, na advies van de Gegevensbeschermingsautoriteit en bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaronder de eigen gegevens in de gegevensbank kunnen geraadpleegd en rechtgezet worden door elke natuurlijke persoon;
De Koning kan, na het advies van de Gegevensbeschermingsautoriteit, bepalen op welke wijze en onder welke voorwaarden de Rijksdienst voor Sociale Zekerheid verplicht is om zijn informatieplicht overeenkomstig Hoofdstuk 2 van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens na te leven zodat elke persoon wordt ingelicht wanneer gegevens die op hem betrekking hebben, worden opgeslagen of wanneer het voornemen bestaat deze gegevens aan derden door te geven. In de verstrekte mededeling moet de identiteit van de voor de verwerking van de gegevens verantwoordelijke instantie worden gepreciseerd, alsook het type verwerkte gegevens en de redenen voor zulke verrichtingen.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in artikel 16, 1°, van het Sociaal Strafwetboek, die erom vragen.
§ 9. De aannemer die zich niet schikt naar de verplichtingen van § 8, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 procent van het totaalbedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het tweede lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 8, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 procent van het totaalbedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privédoeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of de in artikel 1.798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering.]1
----------
(1)<W 2024-05-15/19, art. 201, 092; Inwerkingtreding : 01-01-2027>
Afdeling 3. - Toezicht.
```

### social-security-act-1969 p-839872c9a78640c0106eee38 (context by lk-66525bae-6be6-4af1-891c-6fd250d5a6a2)

```text
Art. 31.[1 De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 52, 041; Inwerkingtreding : 01-07-2011>
```

### subcontracting-act-2024-05-15 p-2c5f937d295b9ef02b8dfd34 (context by lk-66525bae-6be6-4af1-891c-6fd250d5a6a2)

```text
Art. 203. In artikel 30bis van voornoemde wet van 27 juni 1969 wordt een paragraaf 7/1 ingevoegd, luidende:
" § 7/1. De verwerking van gegevens, bedoeld in § 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.".
```

### subcontracting-act-2024-05-15 p-2d116f1cb6561a70e0193a9f (cited by lk-66525bae-6be6-4af1-891c-6fd250d5a6a2)

```text
Art. 204. Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027.
HOOFDSTUK 13. - Wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
```

### subcontracting-act-2024-05-15 p-10b21b47cc5244507bb995d3 (context by lk-66525bae-6be6-4af1-891c-6fd250d5a6a2)

```text
Art. 205. In artikel 30bis, § 7, vijfde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen bij de wet van 27 april 2007 en gewijzigd bij de wetten van 23 december 2009, 8 december 2013 en 20 juli 2015, worden de volgende wijzigingen aangebracht:
1° in de bepaling onder b) worden de woorden ", met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen," ingevoegd tussen de woorden "iedere aannemer" en de woorden "die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert";
2° de bepaling onder b) wordt aangevuld met de woorden ", met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.".
```

### joint-committees-royal-decree-1971-02-09 p-10435762d4155c792932ce97 (context by lk-67137446-3b9f-4cc7-b013-f82e7ed287f9)

```text
Artikel 1.Er worden paritaire comités opgericht van werkgevers en werknemers waarvan de benaming en de bevoegdheid hieronder worden vastgesteld :
§ 1. [10 Voor de werknemers die hoofdzakelijk handenarbeid verrichten en hun werkgevers of, voor zover dit uitdrukkelijk bepaald wordt, voor de werknemers in het algemeen en hun werkgevers:]10
[Paritair Comité voor het groefbedrijf, te weten de leisteengroeven, coticulegroeven en groeven van slijpsteen voor scheermessen; marmergroeven en -zagerijen; hardsteengroeven en groeven van uit te houwen kalksteen; porfiergroeven; zandsteen- en kwartsietgroeven; graverijen en groeven van niet uit te houwen kalksteen; bitterspaatsteengroeven en bitterspaatovens; porseleinaardegroeven; steengroeven, cementfabrieken en kalkovens van het administratief arrondissement Doornik met uitzondering van de cementfabrieken die deel uitmaken van ondernemingen uit het cementbedrijf waarvan de activiteiten en de tewerkstelling hoofdzakelijk buiten het administratief arrondissement Doornik plaatsgrijpen; exploitaties van grint en van zand; exploitaties van vuurstenen, uitgenomen de vuursteengroeven afhangende van en gelegen in de onmiddellijke nabijheid van een ceramiekbedrijf; het steenkapperswerk verricht hetzij op de werven die in de onmiddellijke aanhorigheid van de ontginningen gelegen zijn, hetzij op de werven die er aan grenzen, hetzij in de ondernemingen die slechts steen bewerken en in een bepaalde straal van de plaats of plaatsen van ontginning gelegen zijn; de ondernemingen waar steenkoolafval wordt teruggewonnen, die niet ressorteren onder een ander paritair comité] <KB 1992-01-08/32, art. 1, 012; Inwerkingtreding : 31-01-1992>
Paritair Comité voor de ijzernijverheid, te weten voor de ondernemingen die als hoofdactiviteit een of meerdere van volgende bedrijvigheden uitoefenen :
klaarmaken en agglomereren van ijzererts;
voortbrenging van gietijzer;
voortbrenging van ruw staal en ruw ijzer in staven of in half-fabrikaten door middel van voortdurend gieten;
warmwalsen;
koudwalsen van plaatijzer;
koudwalsen van bandijzer voor de fabricage van blik;
fabricage van ongelaste buizen;
laboratoria voor controle en navorsing op het gebied van de ijzernijverheid.
De bevoegdheid van het comité strekt zich eveneens uit tot al de bedrijvigheden uitgeoefend door ondernemingen, zowel optredend afzonderlijk als onderling gegroepeerd, en die het bijkomstig uitmaken van een van die welke in het eerste lid werden beoogd. Maken dergelijke nevenbedrijvigheden uit :
de voortbrenging van cokes, elektrische drijfkracht en zuurstof;
de behandeling van bijprodukten der cokesfabrieken, hoogovens, staalfabrieken en walserijen;
de onderhoudswerkplaatsen van de ijzernijverheidsinstallaties;
fabricage van vormen in gietijzer en van vormen in staal;
het smeden, persen en fabricage van schroefdraadartikelen;
het koudwalsen en het plooien van ander bandijzer dan dat wat voor de blikfabricage is bestemd;
de metallieke of chemische bekleding van plaatijzer en van bandijzer;
```

### joint-committees-royal-decree-1971-02-09 p-e8ae0cc866ad5ae87b0a1f9c (cited by lk-67137446-3b9f-4cc7-b013-f82e7ed287f9)

```text
het draadtrekken van machinedraad en de aanverwante bedrijvigheden;
fabricage van gelaste buizen.
[Paritair Comité voor de non-ferro metalen, te weten voor de ondernemingen die als hoofdactiviteit hebben , de voortbrenging van non-ferro metalen of de eerste activiteiten van hun verwerking tot half-fabrikaten.] <KB 1984-07-09/31, art. 1, 005>
[Paritair Comité voor het ceramiekbedrijf, te weten de volgende bedrijfssectoren : vaatwerk in faience en in porselein of in andere ceramiekprodukten; fantasieartikelen in ceramiek; elektrotechnisch en industrieel porseleinwerk; ceramiekbekleding in faience en in zandsteen; vloertegels in fijn aardwerk en in half-zandsteen; sanitaire artikelen in ceramiek, vuurvaste bakstenen in kiezelachtige aluinaarde, in silicium en andere vuurvaste produkten, de isolerende vuurvaste produkten inbegrepen; smeltkroezen in grafiet- en potlooderts; vloerstenen voor fabrieken; pannen en bijprodukten; slijpstenen, schuurlinnen en schuurpapier; [...]; bouwkundige stukken voor de bekleding van binnen- en buitenmuren, muurbekleding; [...]; emaillering op een steunmiddel in ceramiek, daarin het steunmiddel in gebakken aarde begrepen; ontginning van grondstoffen voor het ceramiekbedrijf zoals potaarde, kwarts, strandkeitjes, veldspaat; veldsteengroeven afhangend van en gelegen in de onmiddellijke nabijheid van een ceramiekbedrijf; ondergrondse ontginningen van vormaarde van het Condrozgebied en openluchtexploitaties tussen Samber en Maas en van de oude gemeenten Baudour, Hautrage, Sirault en Villerot die thans van de stad Saint-Ghislain afhangen;] [de versiering van ceramiekprodukten;] [potten als gebruiks- en siervoorwerp.] [1 NOTA : het KB 2010-02-10/07 tot wijziging van onderhavig besluit wat betreft het Paritair Comité voor gewoon pottengoed in potaarde, art. 1, beschikt dat in onderhavig § 1, gewijzigd bij KB van 20 september 2009 (wijziging waarvan Justel geen kennis heeft), het lid 6 opgeheven wordt.]1 <KB 20-12-1978> <KB 1983-07-06/32, art. 1, 003> <KB 1993-08-27, art. 1, 014; Inwerkingtreding : 24-09-1993>
[Het Paritair Comité voor de schoonmaak, te weten de ondernemingen die voor rekening van derden hoofdzakelijk of met een duidelijk onderscheiden groep arbeiders schoonmaakactiviteiten verrichten.
Onder schoonmaakactiviteiten worden verstaan : alle activiteiten die tot finaliteit hebben schoon te maken, en waarbij geen herstellingsarbeid wordt verricht en/of stukken worden vervangen (met uitzondering van droge technische filters (filterdoeken) en/of roosters), noch herstellings-, toezichts- of regelarbeid, noch montage of demontage, met uitzondering van de activiteiten die in een voorbehandeling of nabehandeling noodzakelijk zijn om machines toestellen of installaties schoon te maken of na de schoonmaak opnieuw bedrijfsklaar te maken en voor zover dat de voor- en nabehandelingstijd ondergeschikt is aan de behandelingstijd die aan schoonmaak besteed wordt.
Worden, bij wijze van voorbeeld, als schoonmaakactiviteiten beschouwd, de volgende activiteiten :
1° de binnen- of buitenschoonmaak van roerende of onroerende goederen of installaties;
2° het wassen van rollend materieel;
3° het schoorsteenvegen;
4° het verwijderen van graffiti.
Onder de bevoegdheid van het Paritair Comité voor de schoonmaak vallen eveneens de ondernemingen die hoofdzakelijk een van de volgende activiteiten uitoefenen :
1° de ontsmetting van roerende of onroerende goederen;
2° de verdelging van ratten of ander ongedierte;
3° de uitbating van zwembaden, met uitzondering van bijkomstige hotel-, restaurant- en café-activiteiten, de uitbating van baden, douches of toiletten;
4° de activiteiten inzake het in orde of bedrijfsklaar houden of de optimalisatie van de werkomgeving in ondernemingen, scholen, ziekenhuizen, overheidsinstellingen en gelijksoortige inrichtingen, behalve wanneer voornoemde activiteiten worden uitgeoefend naar aanleiding van een verhuizing;
5° de activiteiten inzake het in orde of bedrijfsklaar houden van kamers of publieke ruimten in hotels, restaurants en gelijksoortige inrichtingen, behalve wanneer voornoemde activiteiten worden uitgeoefend naar aanleiding van een verhuizing;
6° het uitbaten van afvalverbrandingsinstallaties;
7° het uitbaten van voor particulieren toegankelijke containerparken, uitgezonderd het vervoer van de containers;
8° het uitbaten van stortplaatsen, uitgezonderd het vervoer van de containers.
```

### joint-committees-royal-decree-1971-02-09 p-22cbb9da7165a6ebeec5af82 (cited by lk-67137446-3b9f-4cc7-b013-f82e7ed287f9)

```text
Onder de bevoegdheid van het Paritair Comité voor de schoonmaak vallen eveneens de ondernemingen die hoofdzakelijk of met een duidelijk onderscheiden groep arbeiders, al dan niet gesorteerd afval in bulk of in recipiënt, zoals huishoudelijk afval, grof huisvuil, papier, karton, Plastieken / Metalen / Drankkartons verpakkingen, organisch en ander afval, huis aan huis ophalen, inclusief de inontvangstneming, het laden en het wegbrengen tot het lospunt.
Onder huis-aan-huis ophaling wordt verstaan, een activiteit van ophaling die uitgevoerd wordt met een bepaalde frequentie, volgens een kalender die is vastgesteld door de Staat, een parastataal, een provincie, een intercommunale, een stad of een gemeente en dus niet op verzoek van de particulieren of ondernemingen.
De ophaling van andere dan hierboven bedoelde containers behoort niet tot de bevoegdheid van het Paritair Comité voor de schoonmaak.
Het Paritair Comité voor de schoonmaak is niet bevoegd voor de activiteiten die vallen onder de bevoegdheid van het Paritair Comité voor het textielverzorging, van het Paritair Comité voor de metaal-, machine- en elektrische bouw, van het Paritair Comité voor het garagebedrijf, van het Paritair Comité voor de scheikundige nijverheid, van het Paritair Comité voor het bouwbedrijf, van het Paritair Comité voor het vervoer, van het Paritair Comité voor de ondernemingen waar teruggewonnen grondstoffen opnieuw ter waarde worden gebracht en van het Paritair Comité voor de socio-culturele sector.] <KB 2007-05-07/43, art. 1, 022; Inwerkingtreding : 10-06-2007>
Paritair Comité voor gewoon pottengoed in potaarde, voor gewoon pottengoed in potaarde.
[Lid 7 opgeheven] <KB 1999-06-04/58, art. 2, 018; Inwerkingtreding : 01-01-2000>
Paritair Comité voor de voortbrenging van papierpap, papier en karton, te weten volgende bedrijfssectoren : de papierpap-, papier- en kartonfabricage.
Paritair Comité voor het tabaksbedrijf, te weten het sigaren-, sigarillos- en sigarettenbedrijf, alsmede het rook-, kauw- en snuiftabakbedrijf.
[.....] <KB 1985-06-17/30, art. 3, 006>
De elektrische centrales en de gasfabrieken, welke aan een onderneming gehecht zijn, die een andere hoofdbedrijvigheid heeft dan het produceren van gas en elektriciteit, ressorteren onder het paritair comité waarvan de onderneming afhangt.
[elfde lid opgeheven] <KB 1995-09-19/32, art. 1, 017; Inwerkingtreding : 27-10-1995>
[Lid 12 opgeheven] <KB 1999-06-04/58, art. 2, 018; Inwerkingtreding : 01-01-2000>
[lid opgeheven.] <KB 1992-12-15/32, art. 2, 013; Inwerkingtreding : onbepaald >
[5 Paritair Comité voor de landbouw, [11 bevoegd voor de werknemers in het algemeen en hun werkgevers,]11 te weten :
1. de eigenlijke landbouwondernemingen;
2. de grasteelt en weideboomgaarden, de tabaksteelt en -drogerij, de hopteelt en -drogerij, de teelt van geneeskrachtige kruiden, de teelt van suikerbieten, de teelt van cichoreiwortels, de teelt van landbouwzaad en pootaardappelen, de teelt van teenwilg;
3. de fokkerij, de pluimveeteelt, de bijenteelt, de visteelt, de mosselteelt, de oesterteelt, de kunstmatige bevruchting, met inbegrip van de geheel of gedeeltelijk uitgeoefende activiteiten voor rekening van derden;
4. het onderhouden en verzorgen van paarden, het verhuren van paardenboxen, stallingen en het onderhoud ervan, het geven van instructies in verband met paardrijden, met uitzondering van de werknemers tewerkgesteld aan activiteiten ressorterende onder de bevoegdheid van het Paritair Comité voor het hotelbedrijf;
5. de door de bevoegde overheid erkende diensten voor bedrijfsverzorging in de landbouw;]5
[9 6. de vlasteelt, de hennepteelt, de eerste verwerking van vlas en/of hennep. Onder eerste verwerking wordt verstaan: het scheiden van de verschillende onderdelen van de plant.]9
```

### joint-committees-royal-decree-1971-02-09 p-5feda3ab75ad2fc7d05b295a (context by lk-67137446-3b9f-4cc7-b013-f82e7ed287f9)

```text
[12 Het Paritair Comité voor de landbouw is niet bevoegd voor de bedienden die ressorteren onder een specifiek bevoegd paritair comité of onder het Aanvullend Paritair Comité voor de non-profitsector.]12
[3 ...]3
Paritair Comité voor het bont en kleinvel, te weten het bereiden en verven der konijnenvellen en andere vellen; de haarsnijderijen, de fabricage van industrieel bontwerk, het ambachtelijk bontwerk; het bereiden en verven tegen maakloon van pelterijen.
[.....] <KB 1983-01-04/30, art. 2, 002>
§ 2. Voor de werknemers die hoofdzakelijk intellectuele arbeid verrichten en hun werkgevers :
Paritair Comité voor de bedienden uit de hardsteengroeven, te weten de ondernemingen voor exploitatie van hardsteengroeven.
[2 ...]2
[.....] <KB 1985-06-17/30, art. 3, 006>
[Lid opgeheven.] <KB 1992-12-15/32, art. 2, 013; Inwerkingtreding : onbepaald >
[Vijfde lid opgeheven] <KB 1995-04-06/36, art. 2, 016; Inwerkingtreding : 07-05-1995>
Paritair Comité voor de notarisbedienden, alsmede voor degenen die tewerkgesteld zijn in elk organisme met eigen notarieel karakter zoals :
Koninklijke Federatie van Belgische Notarissen en de diensten ervan;
Tuchtkamers;
Huizen van notarissen.
§ 3. Voor de werknemers in het algemeen en hun werkgevers :
Paritair Comité voor het filmbedrijf, [te weten de ondernemingen voor de productie of de verdeling van langspeelfilms, de bioscoopzalen en de ondernemingen voor de technische filmbedrijvigheid]. <KB 2001-05-31/40, art. 1, 020; Inwerkingtreding : onbepaald >
Paritair Comité voor het verzekeringswezen, te weten de verzekeringsmaatschappijen met vaste premie en de onderlinge verzekeringsmaatschappijen, zowel de in België gevestigde zetels van buitenlandse maatschappijen als de Belgische maatschappijen.
Paritair Comité voor de makelarij en verzekeringsagentschappen, voor de makelarij en de verzekeringsagentschappen.
[8 ...]8
[13 ...]13
```

### rsz-royal-decree-1969 p-d55a6c89da9a5d2e403de7b4 (context by lk-6d677893-398b-49d7-bfc4-69ba690ffaf4)

```text
Artikel 1. Voor de toepassing van dit besluit wordt verstaan onder "de wet" de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
```

### rsz-royal-decree-1969 p-6185e1d8e3c6196925cadc90 (cited by lk-6d677893-398b-49d7-bfc4-69ba690ffaf4)

```text
Art. 1bis.[1 Voor de toepassing van de wet en van dit besluit wordt verstaan onder leerling, elke persoon die in het kader van een alternerende opleiding door een overeenkomst verbonden is met een werkgever, met uitzondering van de leerovereenkomst, bedoeld in artikel 3, 6°, en van de arbeidsovereenkomst.
Voor de toepassing van het eerste lid wordt verstaan onder alternerende opleiding, elke situatie die beantwoordt aan alle volgende voorwaarden samen :
1° de opleiding bestaat uit een deel dat uitgevoerd wordt op de werkvloer en een deel dat uitgevoerd wordt binnen of op initiatief en onder de verantwoordelijkheid van een onderwijs- of opleidingsinstelling; deze twee onderdelen beogen samen de uitvoering van één enkel opleidingsplan, zijn daarom op elkaar afgestemd en wisselen elkaar geregeld af;
2° de opleiding leidt tot een beroepskwalificatie;
3° het deel dat uitgevoerd wordt op de werkvloer voorziet op jaarbasis een gemiddelde arbeidsduur van minstens 20 uren per week, zonder rekening te houden met de feest- en vakantiedagen;
4° het deel dat uitgevoerd wordt binnen of op initiatief en onder de verantwoordelijkheid van een onderwijs- of opleidingsinstelling, omvat op jaarbasis :
- minstens 240 lesuren voor de jongeren die onderworpen zijn aan de deeltijdse leerplicht in toepassing van de wet van 29 juni 1983 betreffende de leerplicht;
- minstens 150 lesuren voor de jongeren die niet onderworpen zijn aan de leerplicht in toepassing van voornoemde wet van 29 juni 1983,
waarbij het aantal uren berekend kan worden naar rato van de totale duur van de opleiding;
de lesuren waarvoor de leerling eventueel van een vrijstelling geniet, toegekend door de voormelde onderwijs- of opleidingsinstelling, zijn begrepen in de 240 of 150 uren;
5° de beide delen van de opleiding worden uitgevoerd in het kader van en worden gedekt door één enkele overeenkomst waarbij de werkgever en de leerling betrokken partij zijn;
de opleiding kan worden uitgevoerd in het kader van meerdere opeenvolgende overeenkomsten op voorwaarde dat (1) de minima van de opleidingsuren binnen de onderwijs- of opleidingsinstelling het aantal bedoeld in punt 4 bereiken en dat (2) het volledige traject, bestaand uit verschillende opeenvolgende overeenkomsten, gegarandeerd en gecontroleerd wordt door de operator die verantwoordelijk is voor de opleiding;
6° de in 5° bedoelde overeenkomst voorziet een financiële bezoldiging voor de leerling die ten laste is van de werkgever en die beschouwd moet worden als een loon voor de toepassing van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.]1
----------
(1)<Ingevoegd bij KB 2014-06-29/21, art. 1, 176; Inwerkingtreding : 01-07-2015. Zie ook art. 3>
```

### rsz-royal-decree-1969 p-c424468e1643dea8a25f1f9d (context by lk-6d677893-398b-49d7-bfc4-69ba690ffaf4)

```text
Art. 1ter. [1 Voor de toepassing van dit besluit wordt verstaan onder "provinciaal of plaatselijk bestuur", het bestuur bedoeld in artikel 1, § 1, vierde lid, van de wet.]1
----------
(1)<Ingevoegd bij KB 2017-03-15/07, art. 1, 189; Inwerkingtreding : 01-01-2017>
HOOFDSTUK I. - Toepassingsgebied.
```

### rsz-royal-decree-1969 p-1bb61bc59121d1554434762b (context by lk-6d677893-398b-49d7-bfc4-69ba690ffaf4)

```text
Art. 3bis.<KB 2003-03-26/61, art. 1, 116; Inwerkingtreding : 01-07-2003> De toepassing van de wet wordt verruimd tot de gerechtigden op een doctoraatsbeurs, die in toepassing van de fiscale wetgeving vrijgesteld is van belasting, en tot de gerechtigden op een postdoctoraatsbeurs, voor zover de doctoraats- of postdoctoraatsbeurs toegekend wordt door een door private personen ingerichte universitaire instelling, bedoeld bij artikel 1 van het decreet van de Franse Gemeenschap van 5 september 1994 tot regeling van de universitaire studies en de academische graden of bij artikel 3 van het decreet van de Vlaamse Gemeenschap van 12 juni 1991 betreffende de universiteiten in de Vlaamse Gemeenschap; deze instelling wordt beschouwd als hun werkgever.
[2 Wat betreft de doctoraatsbeurs of de postdoctoraatsbeurs, die aan bovenvermelde voorwaarden voldoet, maar die toegekend wordt aan personen die niet in aanmerking komen voor de toepassing van de Europese verordeningen betreffende de sociale zekerheid, noch voor de toepassing van de internationale overeenkomsten inzake sociale zekerheid waar België door gebonden is, wordt de toepassing van de wet beperkt tot de regeling inzake verplichte verzekering tegen ziekte en invaliditeit, sector van de geneeskundige verzorging en uitkeringen, en tot de regeling betreffende de jaarlijkse vakantie van de werknemers.]2
----------
(1)<KB 2014-04-28/13, art. 1, 173; Inwerkingtreding : 01-01-2015>
(2)<KB 2022-10-07/12, art. 5, 234; Inwerkingtreding : 01-01-2021>
```

### rsz-royal-decree-1969 p-5a267ed9c0bc49212df1983b (cited by lk-6d677893-398b-49d7-bfc4-69ba690ffaf4)

```text
Art. 4.[1 De toepassing van de wet wordt beperkt tot de regeling betreffende de jaarlijkse vakantie van de werknemers, wat de leerlingen betreft, en dit tot 31 december van het jaar waarin ze de leeftijd van achttien jaar bereiken.]1
----------
(1)<KB 2014-06-29/21, art. 2, 176; Inwerkingtreding : 01-07-2015. Zie ook art. 3>
```

### rsz-royal-decree-1969 p-ec942b7da81af09616be6777 (context by lk-6d677893-398b-49d7-bfc4-69ba690ffaf4)

```text
Art. 5.
<Opgeheven bij KB 2014-07-13/04, art. 2, 172; Inwerkingtreding : 01-10-2014>
```

### rsz-royal-decree-1969 p-72248895191518327206ee67 (context by lk-6d677893-398b-49d7-bfc4-69ba690ffaf4)

```text
Art. 2. De toepassing van de wet wordt verruimd en beperkt overeenkomstig het bepaalde in (de afdelingen 1, 2 en 2bis) van dit hoofdstuk. Dienovereenkomstig wordt eveneens verruimd of beperkt het toepassingsgebied van alle of de in de betrokken artikelen aangewezen regelen die in artikel 5 van de wet zijn opgesomd. <KB 18-3-1983, art. 1>
Afdeling 1. - Bepalingen betreffende personen die in de private sector tewerkgesteld worden.
```

### rsz-royal-decree-1969 p-3436fe5c8bfbd526be0c314a (cited by lk-6d677893-398b-49d7-bfc4-69ba690ffaf4; excerpt; retrieve the complete passage with source.passages)

```text
[... 4789 characters before]
die, in de zin van artikel 16 van het decreet van 7 mei 2004 tot oprichting van het intern verzelfstandigd agentschap met rechtspersoonlijkheid Vlaams Agentschap voor Personen met een Handicap, zoals van kracht op 31 maart 2016, of in de zin van artikel 19/2 van het voormeld decreet, arbeid verrichten als persoonlijke assistent ten voordele van een familielid dat tot de tweede graad verwant is of van een persoon die deel uitmaakt van hun gezin en geniet van een persoonlijke-assistentiebudget, evenals de personen die houder zijn van het persoonlijke-assistentiebudget die hen bezoldigen;]2
[3 11° De personen die, in het kader van het decreet van de Vlaamse Gemeenschap van 25 april 2014 houdende de persoonsvolgende financiering voor personen met een handicap en tot hervorming van de wijze van financiering van de zorg en ondersteuning voor personen met een handicap, arbeid verrichten op basis van een overeenkomst waarbij wordt voorzien in het verlenen van zorg en ondersteuning in een één-op-één-relatie met de persoon met een handicap of aan verschillende personen met een handicap die op hetzelfde adres wonen en tot hetzelfde gezin behoren, ten voordele van een familielid dat tot de tweede graad verwant is of van een persoon die deel uitmaakt van hun gezin en geniet van een budget voor niet-rechtstreeks toegankelijke zorg en ondersteuning, evenals de personen die houder zijn van dit budget voor niet-rechtstreeks toegankelijke zorg en ondersteuning die hen bezoldigen.]3
----------
(1)<KB 2017-10-15/01, art. 1, 193; Inwerkingtreding : 01-10-2017>
```

### rsz-royal-decree-1969 p-2c2bea17a663b6ab564b6d45 (context by lk-6d677893-398b-49d7-bfc4-69ba690ffaf4)

```text
(2)<KB 2017-11-12/16, art. 1,1°, 194; Inwerkingtreding : 01-04-2016>
(3)<KB 2017-11-12/16, art. 1,2°, 194; Inwerkingtreding : 01-09-2016>
```

### royal-decree-2014-02-11 p-c0ab5d935506245fdacfa969 (context by lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96)

```text
Tekst
HOOFDSTUK 1. - Uitvoering van het artikel 31ter, § 3, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
Afdeling 1. - De eigenschappen van het registratiesysteem
```

### royal-decree-2014-02-11 p-462b5b246adc111b2f362f4f (cited by lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96)

```text
Artikel 1.De gegevensbank moet de door de [1 Gegevensbeschermingsautoriteit]1 vastgestelde veiligheidsstandaarden naleven, de veiligheid van de opgeslagen informatie verzekeren en volgens de regels der kunst worden opgezet en beheerd.
De gegevensbank maakt het mogelijk de geregistreerde gegevens te traceren.
Ze heeft bewijskracht wat betreft de gegevens die zijn geregistreerd met het in artikel 31ter, § 1, derde lid, 2° en 3°, van voornoemde wet van 4 augustus 1996 bedoelde registratieapparaat en registratiemiddel of met een andere automatische registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, van dezelfde wet.
----------
(1)<KB 2022-11-22/05, art. 1, 002; Inwerkingtreding : 29-12-2022>
```

### royal-decree-2014-02-11 p-ee15cf39e84629e515719c78 (context by lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96)

```text
Art. 2. Het registratieapparaat maakt het mogelijk de gegevens online elektronisch door te sturen, hetzij via informaticatechnieken, hetzij via mobiele telefonietechnieken die online overzending van de gegevens mogelijk maken. Het apparaat in kwestie kan verbonden zijn met een systeem van geolokalisatie. Wanneer het registratieapparaat gebruik maakt van mobiele telefonietechnieken, mogen het registratieapparaat en het registratiemiddel één geheel vormen.
Het apparaat communiceert uitsluitend via een toegangskanaal dat is beveiligd door de identificatie- en authenticatieprocedures van de Rijksdienst voor Sociale Zekerheid of van de Federale Overheidsdienst Informatie- en Communicatietechnologie.
De elektronische aanwezigheidsregistratie kan worden uitgevoerd via meerdere interactieve elektronische applicaties die door voornoemde Rijksdienst ter beschikking worden gesteld.
Het registratieapparaat moet de niet-falsificatie van de gegevens en de veiligheid van de via het registratiemiddel ingezamelde informatie garanderen.
De gegevens die tijdelijk in het apparaat kunnen worden opgeslagen vormen geen bewijs van de correcte registratie van de aanwezigheid van een bepaalde persoon op de arbeidsplaats.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-e05b5ba62f63ddd734aa2c24 (context by lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96)

```text
Tekst
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-3f238f838f8bc4529a23abea (cited by lk-799ac97a-e52c-47e4-86c5-0a0d0250ff96)

```text
Artikel 1. In artikel 1, eerste lid, van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen, gewijzigd bij het koninklijk besluit van 22 november 2022, worden de woorden "de door de Gegevensbeschermingsautoriteit vastgestelde veiligheidsstandaarden" vervangen door de woorden "passende technische en organisatorische maatregelen overeenkomstig artikel 32 van de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG".
```

