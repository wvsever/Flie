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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at 14d4519603eaffdffadd6aacd8986947f2f61ba9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at 14d4519603eaffdffadd6aacd8986947f2f61ba9"
 }
]
```

## lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9

- inputSha256: `9f61c6483f1ead76ac981651af93ed5d0714dedc89d3eac0b2cd14045fb183f7`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-ce581678b0f3378542596c53 (context), procurement-execution-rules-2013/p-923296e35a741f9d43760a8d (cited), procurement-execution-rules-2013/p-dd7b29189fe7b1fd1a325b20 (context), procurement-execution-rules-2013/p-687e9c41fa71a29389a3f9d3 (context), procurement-execution-rules-2013/p-626479b47b613f99a8d9c3cc (cited), procurement-execution-rules-2013/p-c267095f6bf096c5a4676eed (cited), procurement-execution-rules-2013/p-df08a8fb5b48dfc2a54f97dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9","kind":"obligation","title":"Royal decree of 14 January 2013, art. 78/1: in works contracts awarded by a contracting authority, subcontractors at any place in the chain must, in proportion to the part of the contract they perform, meet the legislation on the recognition of works contractors; for works contracts awarded by a public company the contract documents may impose this too; this does not affect the contractor's liability towards the authority under art. 12, § 1","actor":{"text":"Subcontractors at any place in the subcontracting chain of a works contract awarded by a contracting authority.","evidenceIds":["e1","e2"]},"action":{"text":"Meet the provisions of the legislation on the recognition of works contractors, in proportion to the part of the contract they perform. This does not affect the contractor's liability towards the contracting authority referred to in art. 12, § 1.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Works contracts awarded by a contracting authority.","evidenceIds":["e1"]}],"exceptions":[{"text":"Works contracts awarded by a public company: the duty applies only if the contract documents impose it.","evidenceIds":["e3"]}],"timing":[{"text":"Annotated as inserted by the royal decree of 22 June 2017, art. 39, in force 30 June 2017; the annotation is not itself the instrument.","evidenceIds":["e5"]}],"limitations":["Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9, but not art. 78/1: art. 9, § 1, first paragraph, 2° forbids any derogation from it where it applies under arts. 5, 6 (§§ 1 to 3) and 7 (p-5c2d4a798845aba6825096cd); private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","The recognition legislation itself (classes and categories of recognition) is not read here.","Research proposition split from lk-9f42f955-43ef-4ffd-8e2e-014c7d2803aa, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10: atomic successor of lk-9f42f955-43ef-4ffd-8e2e-014c7d2803aa for art. 78/1 (recognition of subcontractors); the compound original bundled art. 78, §§ 1 to 5 and art. 78/1, which have different actors, triggers and amendment histories."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"Bij de opdrachten voor werken geplaatst door een aanbestedende overheid"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"moeten de onderaannemers, op welke plaats in de onderaannemingsketen zij ook optreden en in verhouding tot het deel van de opdracht dat zij uitvoeren, voldoen aan de bepalingen van de wetgeving houdende regeling van de erkenning van aannemers van werken."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"Bij opdrachten voor werken geplaatst door een overheidsbedrijf, kunnen de opdrachtdocumenten dit eveneens opleggen."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"De onderhavige bepaling doet geen afbreuk aan in artikel 12"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"<Ingevoegd bij KB 2017-06-22/01, art. 39, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-923296e35a741f9d43760a8d","quote":"<Ingevoegd bij KB 2017-06-22/01, art. 39, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-626479b47b613f99a8d9c3cc","quote":"De artikelen 38/1 en 38/19 zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-c267095f6bf096c5a4676eed","quote":"Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."}],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9f42f955-43ef-4ffd-8e2e-014c7d2803aa","evidenceIds":["e2","e4"],"note":"Atomic successor: art. 78/1, which the original stated as part of its title and action."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e6","e7","e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 78/1. An earlier wording may have applied before this date. Arts. 161 and 161/1 extend only arts. 38/1, 38/2 and 38/19 to contracts that were or should have been published before 30 June 2017 or, where no prior publication was required, for which tenders were invited before that date. This indicates that the wording quoted here does not reach those older contracts, for which the earlier wording can still apply. The first-application clause of the royal decree of 22 June 2017 itself is not archived and was not read."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fafd84eb-d939-435e-84af-d1551e2fb517

- inputSha256: `9ec1efdfc7c30892df081acc3f94e1857a085d73c11d07352cc6d1a1b1538e15`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-working-time-organisation/p-2a3a71b513e730ef08f43759 (context), pc124-cao-2023-06-26-working-time-organisation/p-e7ddbc5d0e4d0221750d8750 (cited), pc124-cao-2023-06-26-working-time-organisation/p-d7e5b08b518595318aebcd1b (cited), pc124-basic-safety-cao-binding-2023-02-17/p-c97fa6069e0c752861bd8cb8 (context), pc124-basic-safety-cao-binding-2023-02-17/p-abb01d0f12b8298090ad777c (cited), pc124-basic-safety-cao-binding-2023-02-17/p-54e9b07bb94761a21a63fa0b (context), pc124-basic-safety-cao-binding-2024-02-21/p-e93b822744bb31839a0ecbea (context), pc124-basic-safety-cao-binding-2024-02-21/p-c3964d893c86fb56cd8f344a (cited), pc124-basic-safety-cao-binding-2024-02-21/p-f9a7648cdb89092beb297a46 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fafd84eb-d939-435e-84af-d1551e2fb517","kind":"deadline","title":"PC 124 students employed on Saturday must complete basic safety training within 5 working days (art. 8bis CAO 12 May 2022, inserted 2023)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"Artikel 7. Een artikel 8bis wordt in Hoofdstuk 3"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"\"Artikel 8bis. Voor de studenten die op zaterdag"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"worden tewerkgesteld conform de regels bepaald"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"door artikel 53bis van de CAO van 22 december"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"basisveiligheidsopleiding gevolgd worden binnen"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"de 5 werkdagen zoals door bepaald door het de"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"arbeidsregime van deze student, onverminderd"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"de bepalingen van het 1<8 van 7 april 2023"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"Artikel 8. Deze CAO is gesloten voor een"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet\n2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des"},{"id":"e12","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-abb01d0f12b8298090ad777c","quote":"Art. 6. De bij artikel 1 van deze overeenkomst bedoelde arbeiders voldoen aan de verplichting een basisveiligheidsopleiding te hebben gevolgd indien ze het bewijs leveren dat :"},{"id":"e13","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-abb01d0f12b8298090ad777c","quote":"- ze reeds in het bezit zijn van een geldig VCAcertificaat; of"},{"id":"e14","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-abb01d0f12b8298090ad777c","quote":"- dat ze reeds in het bezit zijn van een door Constructiv afgegeven of gevalideerd getuigschrift waaruit blijkt dat de gevolgde basisveiligheidsopleiding voldoet aan de voorwaarden bepaald door artikel 3 van deze overeenkomst; of"},{"id":"e15","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-abb01d0f12b8298090ad777c","quote":"- ze reeds een door Constructiv gevalideerde veiligheidsopleiding voor de bouw hebben gevolgd; of"},{"id":"e16","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-abb01d0f12b8298090ad777c","quote":"- ze voldoen aan de voorwaarden van artikel 3 van de collectieve arbeidsovereenkomst van 4 december 2014 tot vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienr. 125614/CO/124)."},{"id":"e17","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-c3964d893c86fb56cd8f344a","quote":"Art. 4. § 1. In artikel 6 van de collectieve arbeidsovereenkomst van 12 mei 2022 wordt 3de bullet vervangen door volgende bepaling :"},{"id":"e18","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-c3964d893c86fb56cd8f344a","quote":"\"ze in de afgelopen 10 jaar ten minste 5 jaar ervaring in de bouwsector hebben opgedaan, of\"."}],"actor":{"text":"Student employed on Saturday in a PC 124 undertaking under art. 53bis of the working-time CAO of 22 December 2005.","evidenceIds":["e2","e3","e4"]},"action":{"text":"Must follow the basic safety training (CAO of 12 May 2022 on basic safety training, chapter 3 on sector entrants).","evidenceIds":["e1","e5"]},"conditions":[{"text":"Without prejudice to the royal decree of 7 April 2023 on basic safety training for temporary or mobile construction sites.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Art. 6 of the same agreement of 12 May 2022: workers meet the duty to have followed basic safety training if they prove one of the following: a valid VCA certificate; a certificate issued or validated by Constructiv showing training that meets art. 3; at least 5 years of construction experience in the last 10 years; a construction safety training validated by Constructiv; or that they meet art. 3 of the agency-work agreement of 4 December 2014. Art. 8bis does not say how it relates to art. 6, so whether a Saturday student with such proof must still follow the training is not stated expressly. The equivalences are in lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18"]}],"timing":[{"text":"Within 5 working days as determined by the student's work schedule. The article does not say from which event these five working days run; the start of the employment is a possible reading, not stated in the text.","evidenceIds":["e5","e6","e7"]},{"text":"Amending CAO concluded for an indefinite period, in force from 1 July 2023.","evidenceIds":["e9","e10"]}],"quantities":[{"text":"5 working days.","evidenceIds":["e6"]}],"limitations":["Research package rq-e445a9cac33070f2020ea38e635f6253 (p-e7ddbc5d0e4d0221750d8750). \"1<8\" is the OCR rendering of \"KB\" (royal decree).","Interplay with the royal decree of 7 April 2023 (arts. 50bis-50septies of the royal decree of 25 January 2001) and with the general sector-entrant deadline (within the month after starting site work, CAO of 14 September 2023) was not resolved; the royal decree prevails as higher-ranking law.","For Flie, a Saturday student assignment could trigger a training-deadline reminder counted in the student's working days; the company chooses the starting point, because the article does not give one.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The royal decree of 25 December 2023 (Official Gazette table of contents of 23 January 2024, archived as pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25) declares the agreement of 26 June 2023 (registered under 181723/CO/124) generally binding (art. 1, p-9afaa515fc4c689bd0e3cc7a) and reproduces art. 7 with the new art. 8bis (p-5564e5bcf0aaf1a7edf03b8c). The date from which the binding effect runs was not analysed.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 7, Art. 8."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9

- inputSha256: `f37f66f1bd98728fd77ecc0f0805aab77bd5f31364ee7b223a8ea7a9ef628f32`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8a16eb178b88f5a202741afe (context), flemish-vlarem-ii-1995/p-6b334ae5b20e77d351934b0b (cited), flemish-vlarem-ii-1995/p-77878aa4724510438b539c7d (cited), flemish-vlarem-ii-1995/p-5ef71edd6efdaf71a703d209 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (context), flemish-vlarem-ii-1995/p-80a4ef91bec1c10aedb66767 (cited), flemish-vlarem-ii-1995/p-6c1a2b01b90144ea99275acf (context), flemish-vlarem-ii-1995/p-149f67a94539ff1cf9090106 (context), flemish-vlarem-ii-1995/p-9f4f9d1c26069a75f657aa5c (cited), flemish-vlarem-ii-1995/p-5afc6a8316345afa73777828 (cited), flemish-vlarem-ii-1995/p-58f77494570b7ecff5f758a6 (context), flemish-vlarem-ii-1995/p-c4cb2363e2a5488d89690daa (cited), flemish-vlarem-ii-1995/p-b060f0419df5983a00f32827 (context), flemish-vlarem-ii-1995/p-5d1b6525b1e1bc812229b220 (context), flemish-vlarem-ii-1995/p-90ed657e14799e3bee4d4026 (cited), flemish-vlarem-ii-1995/p-b44353b65dbb1b6a364c55e3 (context), flemish-vlarem-ii-1995/p-642a4a98d289d9215498b0fa (context), flemish-vlarem-ii-1995/p-5a4d8e12a56114b773aeb567 (cited), flemish-vlarem-ii-1995/p-c62cb2d4d53722322bac7b4d (context), flemish-vlarem-ii-1995/p-8de4c898266316b00a8a4a4b (cited), flemish-vlarem-ii-1995/p-477abe92d5c5e8c01d510586 (cited), flemish-vlarem-ii-1995/p-3db6330df5d8a3ab65656449 (context), flemish-vlarem-ii-1995/p-c9a210e837452422877c7c3c (cited), flemish-vlarem-ii-1995/p-7e83b987aeafc0ebd7c0dbaf (cited), flemish-vlarem-ii-1995/p-86f57fe74be19f2c7f4a4ee3 (context), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (context), flemish-vlarem-ii-1995/p-1c168efe819523938ba2b3a0 (cited), flemish-vlarem-ii-1995/p-dc4532a46ae34281904ad981 (cited), flemish-vlarem-ii-1995/p-baad0e64b29a1faf9b81c653 (cited), flemish-vlarem-ii-1995/p-435c3cb5be66d57deba089f5 (context), flemish-vlarem-ii-1995/p-99891934c77ec615385ddb73 (cited), flemish-vlarem-ii-1995/p-ca8ab011699a36bf880a2977 (context), flemish-vlarem-ii-1995/p-7f7ede0f5794009c4d2c16de (cited), flemish-vlarem-ii-1995/p-547f0786e1f04932729c69b5 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-52813df46a95f22538307606 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-af163b94fc50ba387ec7901b (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-beec422cc8c8786bdc58e25e (context), flemish-vlarem-ii-1995/p-789c88ce279f20c1e9b263e9 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-97db46be26c67626b31370ac (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-2a14804b3619a73ff3d62660 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-8790c31227e274e9fea28466 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9","kind":"obligation","title":"VLAREM II art. 5.17.4.1.16, first subparagraph 6°, and second to fourth subparagraphs (stores of dangerous liquids, version from 1 January 2025): the tanker standing place, grouped filling and emptying points and dispenser filling zones lie on the installation's own site, are load-bearing, resistant to the liquids and fire-resistant for group 1 or 2 liquids, with a fixed, marked liquid-tight zone of at least 8 m² under the tanker pumps and connections when filling fixed tanks, a fully liquid-tight standing place when filling tankers, liquid-tight dispenser zones and drainage to a collection system; for group 1 liquids these areas are in the open air or under a canopy; no pits, crawl spaces or rooms are built beneath these areas; the permit may allow equivalents, 6° does not apply to heating-only storage or class 3 group 2 stores, and tanks permitted before 1 January 2025 keep the former fire-resistance conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"ART. 5.17.4.1.16. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig, bestand tegen de vloeistoffen die er verladen worden, en brandbestendig in geval van verlading van gevaarlijke vloeistoffen van groep 1 of groep 2. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"Voor gevaarlijke vloeistoffen van groep 1 bevinden de standplaats van de tankwagen of -wagon en de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie zich steeds in open lucht of onder een luifel."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"Onder de voormelde standplaats en zones mogen geen groeven, kruipkelders of lokalen worden ingericht. In geval van weegbruggen worden doeltreffende voorzieningen aangebracht om de verspreiding van lekken te begrenzen en om explosiegevaar te voorkomen"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77878aa4724510438b539c7d","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77878aa4724510438b539c7d","versionStart":"2025-01-01","quote":"Het eerste lid, 6°, is niet van toepassing op:\n1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;\n2° opslagplaatsen van gevaarlijke vloeistoffen van groep 2 die in klasse 3 zijn ingedeeld."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77878aa4724510438b539c7d","versionStart":"2025-01-01","quote":"Voor vaste houders waarvoor de opslag van gevaarlijke vloeistoffen van groep 1 of groep 2 vergund is vóór 1 januari 2025, en nog altijd vergund is, zijn de strengere voorwaarden, vermeld in het eerste lid, 6°, voor de brandbestendigheid van de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie niet van toepassing. De voormelde houders blijven, zonder afbreuk te doen aan de bijzondere voorwaarden, voldoen aan de voormelde sectorale voorwaarden zoals die golden vóór 1 januari 2025."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is de zone rond die punten voorzien van een vaste vloeistofdichte voorziening;"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"ART. 5.17.4.1.16. (vanaf 2025-01-01)"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.1. (vanaf 2015-06-01)"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen, bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen van bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f4f9d1c26069a75f657aa5c","versionStart":"2017-02-23","quote":"Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4cb2363e2a5488d89690daa","versionStart":"2025-01-01","quote":"§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5afc6a8316345afa73777828","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-90ed657e14799e3bee4d4026","versionStart":"2025-01-01","quote":"§6. Voor ondergrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1."},{"id":"e23","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5a4d8e12a56114b773aeb567","versionStart":"2017-02-23","quote":"§7. Voor bovengrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1."},{"id":"e24","sourceId":"flemish-vlarem-ii-1995","passageId":"p-477abe92d5c5e8c01d510586","versionStart":"2025-01-01","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e25","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7e83b987aeafc0ebd7c0dbaf","versionStart":"2026-12-06","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders."},{"id":"e26","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:\n1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.\nDeze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.\nIn afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e27","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8de4c898266316b00a8a4a4b","versionStart":"2025-01-01","quote":"§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid."},{"id":"e28","sourceId":"flemish-vlarem-ii-1995","passageId":"p-baad0e64b29a1faf9b81c653","versionStart":"2026-12-06","quote":"§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:\n1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.\nDie houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.\nIn afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e29","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c9a210e837452422877c7c3c","versionStart":"2026-12-06","quote":"§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op datum van inwerkingtreding van dit besluit of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid. Die houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e30","sourceId":"flemish-vlarem-ii-1995","passageId":"p-99891934c77ec615385ddb73","versionStart":"2025-01-01","quote":"§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e31","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f7ede0f5794009c4d2c16de","versionStart":"2026-12-06","quote":"§6. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden."},{"id":"e32","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-af163b94fc50ba387ec7901b","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders."},{"id":"e33","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc4532a46ae34281904ad981","versionStart":"2026-12-06","quote":"ART. 5.17.4.3.19. (vanaf 2026-12-06)"},{"id":"e34","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-2a14804b3619a73ff3d62660","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:"}],"actor":{"text":"Operator of a classified store of dangerous liquids with a tanker standing place, grouped filling and emptying points or a dispensing installation.","evidenceIds":["e2","e14"]},"action":{"text":"Keeps the tanker standing place, grouped filling and emptying points and dispenser filling zones on the installation's own site, sufficiently load-bearing, resistant to the liquids handled and fire-resistant for group 1 or 2 liquids, and equips them to collect and drain leaked liquids.","evidenceIds":["e2"]},"conditions":[{"text":"Filling fixed tanks: a fixed liquid-tight zone of at least 8 m² under the tanker's pumps and connections, clearly and indelibly marked unless the whole standing place is liquid-tight, sloped or kerbed so all leaks run to a collection system under annex 5.17.7.","evidenceIds":["e3"]},{"text":"Filling tank vehicles: the whole standing place is a fixed liquid-tight zone draining to a collection system.","evidenceIds":["e4"]},{"text":"Dispenser filling zones are liquid-tight; collected liquids are disposed of under the waste rules.","evidenceIds":["e5","e6"]},{"text":"Group 1 liquids: the standing place, the grouped filling and emptying points and the dispenser filling zones are in the open air or under a canopy.","evidenceIds":["e7"]},{"text":"Filling and emptying points of the fixed tanks that lie outside the bund and outside the fixed liquid-tight zone have a fixed liquid-tight provision around them (point c); any pipe couplings between the tanker and those points that lie outside the bund and outside that zone have a liquid-tight provision (point d).","evidenceIds":["e12","e13"]},{"text":"The operator sets the capacity and layout of the collection system according to the properties of the stored products and the manner and frequency of transfer, and takes the necessary additional measures to protect people and the environment, taking annex 5.17.7 into account (point g).","evidenceIds":["e17"]},{"text":"No pits, crawl spaces or rooms may be built beneath the standing place and these zones, and weighbridges get effective provisions to limit the spread of leaks and to prevent explosion risk. The text does not limit this to group 1 liquids; it stands in a separate paragraph after the group 1 rule, so whether it is meant only for group 1 is not stated.","evidenceIds":["e8"]}],"exceptions":[{"text":"The environmental permit may allow equivalent facilities or measures.","evidenceIds":["e9"]},{"text":"Point 6° does not apply to storage intended exclusively for heating buildings or to class 3 stores of group 2 dangerous liquids.","evidenceIds":["e10"]},{"text":"Fixed tanks permitted for group 1 or 2 liquids before 1 January 2025 and still permitted are not subject to the stricter fire-resistance conditions and keep meeting the sectoral conditions as they applied before that date.","evidenceIds":["e11"]},{"text":"Tanks that were not classified before 1 June 2015 and are classified in rubric 17.2 or 17.3 from that date: the distance and prohibition rules, the separation distances and the rules of the section on how the tanks, their pipes, the filling point (vulpunt) and the filling place (vulplaats) are built and installed do not apply (art. 5.17.4.2.12 § 1, underground; art. 5.17.4.3.20 § 1, above-ground). A new tank that replaces one must meet all rules of the chapter, except the distance and prohibition rules and the separation distances (art. 5.17.4.2.12 § 4 and art. 5.17.4.3.20 § 2).","evidenceIds":["e18","e19","e20","e21"]},{"text":"Tanks permitted on 1 June 2015, or for which a permit application or notification of a small change was filed before that date, under rubric 17.2 or 17.3 as it then read, and that fall under stricter conditions in the changed rubrics from that date: for those stricter conditions the same transitional rules apply, without prejudice to special conditions in the permit (art. 5.17.4.2.12 § 6, underground; art. 5.17.4.3.20 § 7, above-ground).","evidenceIds":["e22","e23"]},{"text":"Existing tanks: the distance and prohibition rules and the rules of the section on how the tanks, their pipes and the filling point are built and installed do not apply (art. 5.17.4.2.11 § 3, underground; art. 5.17.4.3.19 § 3, above-ground). These paragraphs do not name the filling place. For groups 1 and 2, existing means in general: permitted on 1 January 1993 or with a renewal application pending on that date, in use on 1 September 1991 and not classified then, or notified before 1 July 1993; for gas oil and heating oil in rubric 17.3.2.1.1, 1°, a) also first filled before 1 August 1995 (§ 1 of both articles). Group 3 has its own reference dates (§ 2). A new tank that replaces an existing one must meet all rules except the separation distances (art. 5.17.4.2.11 § 7 and art. 5.17.4.3.19 § 6).","evidenceIds":["e24","e25","e26","e28","e27","e29","e30","e31"]},{"text":"Unknown: the text does not say which parts of point 6° (for example the location on the installation's own site, the 8 m² liquid-tight zone or the drainage) count as rules on the filling point or the filling place, nor how these exemptions relate to the rule for tanks permitted before 1 January 2025, which names only the fire resistance.","evidenceIds":["e2","e11","e18","e19","e24","e25"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"Liquid-tight zone of at least 8 m².","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.17.4.1.16 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Section 5.17.4 applies to stores of dangerous liquids classified under rubric 17 (scope in art. 5.17.4.1.1, see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4); subsection 5.17.4.2 covers underground tanks and 5.17.4.3 above-ground tanks. Groups 1, 2 and 3 of dangerous liquids are defined in art. 1.1.2, which was not re-read; whether a given tank is classified, and in which class, was not verified.","Annex 5.17.7 part 3 on hydrocarbon separators and other collection systems is covered by separate propositions. The comparable rule for flammable liquids (art. 5.6.1.1.10, 6°) is lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a.","Relevant to contractors who build or pave fuel-filling areas at depots: the text sets outcomes (liquid-tight, sloped, collection), not a construction method.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e15","e16","e34","e32","e33"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 5.17.4.1.16, Art. 5.17.4.1.1. An earlier version may have applied before this date. Art. 5.17.4.3.19, quoted for an exemption, is printed in its version from 6 December 2026; its § 3 already stood in the same words in the decree of 16 May 2014 (art. 271, from 1 June 2015)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07

- inputSha256: `cc60e19af402a1a9cafb67587d131447b59a60ee40d5fec6343a19cf51dde41c`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-7c4916a697ae1524159d220e (context), pc124-cao-2023-06-26-training-employment/p-4896ce0289f032161d25194e (cited), pc124-cao-2023-06-26-training-employment/p-ce8d444012dc6704ab7a7acd (cited), pc124-cao-2023-06-26-training-employment/p-1674c477262a19cf2ed8a9d4 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-29cb04cc16e9964cbf6c29ff (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-c2b02aba753f12e84d37f0ee (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-68b43383ad0fca03262c0083 (context), employment-contracts-act-1978/p-a851ebcda6c7c46f0e521e57 (context), employment-contracts-act-1978/p-038e741e60ed092ad4665868 (cited), employment-contracts-act-1978/p-a31121073cf382246b87969b (cited), employment-contracts-act-1978/p-94cb15ee6fa1a523e8d43bef (context), employment-contracts-act-1978/p-445f55e2ce3e3b5f034c665d (context), employment-contracts-act-1978/p-46aa00c0ca055ed8df1ce0d9 (cited), employment-contracts-act-1978/p-ce2dd41a05b3df89c035d6bb (context), collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), work-transparency-directive-transposition-act-2022-10-07/p-d3499167eab41b78da56f173 (context), work-transparency-directive-transposition-act-2022-10-07/p-5586e368a5e669841a6ef211 (cited), work-transparency-directive-transposition-act-2022-10-07/p-b81dc7cad52b4da4f61a9c44 (cited), work-transparency-directive-transposition-act-2022-10-07/p-79b24d63b2aa0329459d6b05 (context), pc124-cao-2022-05-12-basic-safety/p-0fa0685116ca1e8053f0f133 (context), pc124-cao-2022-05-12-basic-safety/p-ad9afc4f96ab8250a964f87c (cited), pc124-cao-2022-05-12-basic-safety/p-a6fae2eced797018dbc5cbf3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07","kind":"obligation","title":"PC 124: worker repays employer-paid competence certificate or VCA attestation cost on leaving within one year (CAO 26 June 2023 art. 59; limit by art. 22bis Employment Contracts Act unresolved)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"Artikel59. Indien de werkgever de kosten heeft"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"betaald voor het behalen van een certificaat van"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"verworven competenties of VCA-attest, dient de"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"arbeider deze kosten terug te betalen indien hij"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"tijdens het jaar na het behalen van het certificaat of"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"attest de onderneming vrijwillig verlaat of ontslagen"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"wordt wegens dringende redenen."},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-ce8d444012dc6704ab7a7acd","quote":"Artikel 60. Op het ogenblik dat de arbeider een"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-c2b02aba753f12e84d37f0ee","quote":"dient de arbeider deze kosten terug te betalen indien hij tijdens het jaar"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Onder scholingsbeding wordt verstaan het beding waarbij de werknemer, die gedurende de uitvoering van zijn arbeidsovereenkomst een vorming volgt op kosten van de werkgever, zich ertoe verbindt om aan deze laatste een gedeelte van de vormingskosten terug te betalen ingeval hij de onderneming verlaat voor het einde van de overeengekomen periode."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen."},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-46aa00c0ca055ed8df1ce0d9","quote":"Alle met de bepalingen van deze wet en van haar uitvoeringsbesluiten strijdige bedingen zijn nietig voor zover zij ertoe strekken de rechten van de werknemer in te korten of zijn verplichtingen te verzwaren."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"1. de dwingende bepalingen van de wet;"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :"},{"id":"e20","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e21","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e22","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-5586e368a5e669841a6ef211","quote":"De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst"},{"id":"e23","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-b81dc7cad52b4da4f61a9c44","quote":"kunnen niet het voorwerp uitmaken van een scholingsbeding"},{"id":"e24","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-ad9afc4f96ab8250a964f87c","quote":"bouwplaatsen waar een veiligheidscoördinator"},{"id":"e25","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-ad9afc4f96ab8250a964f87c","quote":"arbeidsovereenkomst een basisopleiding VCA of"},{"id":"e26","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten."},{"id":"e27","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"wanneer de vorming geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen"},{"id":"e28","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"wanneer het niet gaat om een specifieke vorming die toelaat om nieuwe professionele competenties te verwerven die desgevallend ook buiten de onderneming kunnen gevaloriseerd worden;"},{"id":"e29","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"Het scholingsbeding heeft geen uitwerking wanneer een einde wordt gesteld aan de overeenkomst, hetzij [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden."},{"id":"e30","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"in het kader van een herstructurering zoals bedoeld door de wet van 23 december 2005 betreffende het generatiepact en zijn uitvoeringsbesluiten."}],"actor":{"text":"PC 124 worker for whom the employer paid the cost of obtaining a certificate of acquired competences or a VCA attestation.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Must, under art. 59 of the generally binding CAO, repay that cost to the employer. Whether this full repayment can be enforced where the mandatory training-clause rules of art. 22bis of the Employment Contracts Act are not met is unknown (see exceptions); it is a possible claim for the company to check with its advisor, not a computed amount owed or a deduction.","evidenceIds":["e4","e10","e11"]},"conditions":[{"text":"The worker voluntarily leaves the company, or is dismissed for serious cause (dringende redenen), during the year after obtaining the certificate or attestation.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Possible limit, not settled by the archived texts: art. 22bis of the Employment Contracts Act of 3 July 1978 defines a training clause (scholingsbeding) as the worker's undertaking to repay part of employer-paid training costs if he leaves before the agreed period, and requires, on pain of nullity, an individual written clause made at the latest when the training starts, only in an open-ended contract, with repayment capped degressively at 80/50/20 % of the cost and never above 30 % of annual pay (§ 4 also deems the clause non-existent below an indexed pay threshold, where the training is not a specific training that gives new professional skills that can also be used outside the company, for training required by law, and where the training reaches neither 80 hours nor a value of twice the average minimum monthly income; under § 8 the pay threshold and the exclusion of training required by law do not apply to training for an occupation or function on the regional lists of shortage occupations). Under § 6 a training clause has no effect when the contract ends in its first six months, when after that period the employer ends it without serious cause or the worker ends it for serious cause, or when it ends in a restructuring under the Act of 23 December 2005 (Generation Pact). Clauses contrary to that Act are void insofar as they increase the worker's obligations (art. 6), and mandatory statute ranks above a generally binding sectoral CAO (art. 51 of the Act of 5 December 1968). Art. 59 requires repayment of the whole cost without those conditions. Whether art. 59 is a training clause within art. 22bis, and so whether the repayment is enforceable in full, limited or not at all, is unknown. Art. 60 of the same CAO separately allows a training clause under art. 22bis to be added to the contract when the worker follows training.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19","e8","e26","e27","e28","e29","e30"]},{"text":"Mandatory training must be free for the worker. Under art. 21 of the Act of 7 October 2022 the employer must offer free of charge the training that the worker needs for the work he was hired for and that the employer must provide under a statutory rule or a collective agreement. Art. 22bis § 9 of the Employment Contracts Act, added by art. 22 of the same Act, excludes such training from a training clause. The basic safety agreement of 12 May 2022 (art. 4) requires basic VCA training or an equivalent on sites where a safety coordinator is mandatory. Where the training behind the certificate or attestation falls under art. 21, art. 59 may therefore not support repayment of its cost. Whether the cost of the VCA examination or attestation itself counts as part of that training is not settled by the archived texts.","evidenceIds":["e22","e23","e24","e25"]}],"timing":[{"text":"Repayment window: the year following the date the certificate or attestation was obtained; agreement period from 1 January 2023, originally to 31 December 2024 and extended to 31 December 2026 by later agreements (see limitations).","evidenceIds":["e5","e9"]}],"limitations":["Research package rq-b6c5cf0701ddeb8b5e3efb36124ab91a. Index label \"Art. 48 § 2\" is mechanical; the passage contains the end of art. 58 (Constructiv evaluation report, institutional) and art. 59.","CAO of 26 June 2023 (181689/CO/124): art. 82 § 1 originally set a fixed term from 1 January 2023 to 31 December 2024, except art. 1 and Title III chapter 1, which are open-ended (art. 82 § 2). Art. 82 § 1 was then replaced three times, each time keeping the start of 1 January 2023: end date 31 December 2025 (CAO of 3 July 2025, 194542/CO/124, in force 1 January 2025), 31 March 2026 (CAO of 11 December 2025, 197114/CO/124) and 31 December 2026 (CAO of 5 February 2026, 198497/CO/124, which otherwise only adds art. 42/1 on monitoring of winter training). These three agreements were read in the Gazette texts of the royal decrees declaring them generally binding (archived as pc124-extension-cao-2025-07-03-binding-2026-01-11, pc124-extension-cao-2025-12-11-binding-2026-03-30 and pc124-training-extension-cao-2026-02-05-binding-2026-08-27); they do not change the article cited here. The provision therefore runs to 31 December 2026; any extension beyond that date was not found in the repository (research date 8 December 2026).","Sectoral collective agreement (CAO) of Joint Committee 124 (181689/CO/124); it is not legislation. The CAO of 26 June 2023 was declared generally binding by royal decree of 12 August 2024 (archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12, Gazette 27 August 2024, art. 1), whose annexed text reproduces art. 59 unchanged; the three extension agreements are also generally binding (royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026, archived).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Whether the employer may set off this amount against final pay is governed by the Wage Protection Act of 12 April 1965 (art. 23 limits on deductions), which was not checked; Flie should at most flag the repayment, not deduct automatically.","LR5 improvement 2026-12-15: corrected the CURRENCY note: the royal decree of 12 August 2024 declaring the CAO generally binding is archived and was read (art. 1 and annexed art. 59); evidence e10-e11 added.","LR5 improvement 2026-12-15: replaced the art. 60 'exception' (not an exception) with the unresolved relation between art. 59 and the mandatory conditions of art. 22bis of the Employment Contracts Act (with arts. 6 of that Act and 51 of the Act of 5 December 1968), qualified the action and title accordingly; evidence e12-e19 added. The relation was not analysed against case law or doctrine, which were not archived. This possible conflict between sources is not yet recorded in the open-question register; it should be recorded there with both readings (art. 59 enforceable in full; art. 59 limited or void under art. 22bis) and the company decides the reading it applies with its advisor. Flie should at most flag a possible repayment, never compute an amount owed or deduct it.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","For a certificate or attestation obtained in 2026 the one-year window runs into 2027, after the agreement ends on 31 December 2026. The archived texts do not settle the effect on windows still open then. Art. 23 of the Act of 5 December 1968 keeps an individual contract that a collective agreement tacitly changed unaltered when that agreement ends, unless the agreement says otherwise (p-03e4b22bcc9d54648c854b1d); its effect here was not analysed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e20"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e21"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-7771eb8a-6098-425a-94b6-ecee823ee502

- inputSha256: `014283d21f5737bae46246fdce7656a84c6ad23681a07d1e5b6971384a57dae6`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-05bc11984b259793d642925f (context), economic-law-code-2013/p-726448d68da9af4d4b143b3c (cited), economic-law-code-2013/p-92adad804eed7cc165cff70c (cited), economic-law-code-2013/p-9705091efaebe8b9f3f9b9b6 (cited), economic-law-code-2013/p-8e598df035314ef254f43f61 (cited), economic-law-code-2013/p-1573eae39ef6933e42bf803b (context), economic-law-code-2013/p-19a6cad51a92b5b1c757de61 (cited), economic-law-code-2013/p-eb21379f0360e6394b80a747 (context), economic-law-code-2013/p-1ec90dd67be181151bc14ea9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7771eb8a-6098-425a-94b6-ecee823ee502","kind":"obligation","title":"After withdrawal from an off-premises contract the enterprise refunds all payments within 14 days by the same payment method and collects bulky goods delivered at home at its own cost; a consumer who expressly asked for an early start pays a proportionate amount (Code of Economic Law arts. VI.70-VI.72)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-726448d68da9af4d4b143b3c","quote":"De onderneming vergoedt alle van de consument ontvangen betalingen, inclusief, desgevallend, de leveringskosten, onverwijld en in elk geval veertien dagen na de dag waarop ze wordt"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-726448d68da9af4d4b143b3c","quote":"onder gebruikmaking van hetzelfde betaalmiddel als hetgeen door de consument tijdens de oorspronkelijke transactie werd gebruikt"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-92adad804eed7cc165cff70c","quote":"haalt de onderneming, indien de goederen bij de consument thuis zijn geleverd bij het sluiten van de overeenkomst, deze op eigen kosten af indien de goederen door hun aard niet per gewone post kunnen worden teruggezonden"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-92adad804eed7cc165cff70c","quote":"betaalt de consument de onderneming een bedrag dat evenredig is aan hetgeen reeds is geleverd"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-92adad804eed7cc165cff70c","quote":"de onderneming heeft nagelaten de informatie overeenkomstig artikel VI.64"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-9705091efaebe8b9f3f9b9b6","quote":"automatisch een einde aan elke aanvullende overeenkomst, zonder kosten voor de consument"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-726448d68da9af4d4b143b3c","quote":"tenzij de consument uitdrukkelijk met een ander betaalmiddel heeft ingestemd"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-726448d68da9af4d4b143b3c","quote":"mag de onderneming, voor wat betreft verkoopovereenkomsten, wachten met de terugbetaling totdat hij alle goederen heeft teruggekregen, of totdat de consument heeft aangetoond dat hij de goederen heeft teruggezonden, naar gelang welk tijdstip eerst valt."},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-726448d68da9af4d4b143b3c","quote":"Behoudens wanneer de onderneming heeft aangeboden zelf de goederen af te halen"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-92adad804eed7cc165cff70c","quote":"de consument er niet uitdrukkelijk om heeft verzocht met de uitvoering van de dienst te beginnen tijdens de herroepingstermijn overeenkomstig artikel VI.65"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-9705091efaebe8b9f3f9b9b6","quote":"<W 2018-07-30/47, art. 7, 065; Inwerkingtreding : 15-09-2018>"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-726448d68da9af4d4b143b3c","quote":"<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-9705091efaebe8b9f3f9b9b6","quote":"behoudens de kosten bedoeld in artikel VI.70, � 2 en artikel VI.71"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-9705091efaebe8b9f3f9b9b6","quote":"Onverminderd [2 artikel VII.92]2, stelt de uitoefening door de consument van zijn herroepingsrecht"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-726448d68da9af4d4b143b3c","quote":"wordt van de onderneming niet verlangd de bijkomende kosten terug te betalen, als de consument uitdrukkelijk voor een andere wijze van levering dan de door de onderneming geboden goedkoopste standaardlevering heeft gekozen."},{"id":"e16","sourceId":"economic-law-code-2013","passageId":"p-19a6cad51a92b5b1c757de61","quote":"vereist de onderneming dat de consument daar uitdrukkelijk om verzoekt op een duurzame gegevensdrager en verzoekt de onderneming de consument ook te erkennen dat hij, zodra de overeenkomst volledig is uitgevoerd door de onderneming, niet meer over een herroepingsrecht zal beschikken."},{"id":"e17","sourceId":"economic-law-code-2013","passageId":"p-92adad804eed7cc165cff70c","quote":"nadat hij een uitdrukkelijk verzoek overeenkomstig artikel VI.65, � 2, tweede lid, heeft gedaan"},{"id":"e18","sourceId":"economic-law-code-2013","passageId":"p-8e598df035314ef254f43f61","quote":"De consument kan het herroepingsrecht waarin artikel VI.67 voorziet niet uitoefenen voor :"},{"id":"e19","sourceId":"economic-law-code-2013","passageId":"p-8e598df035314ef254f43f61","quote":"overeenkomsten waarbij de consument de onderneming specifiek verzocht heeft hem te bezoeken om daar dringende herstellingen of onderhoud te verrichten; wanneer echter de onderneming bij een dergelijk bezoek aanvullende diensten verleent waar de consument niet expliciet om heeft gevraagd, of andere goederen levert dan vervangstukken die noodzakelijk gebruikt worden om het onderhoud of de herstellingen uit te voeren, is het herroepingsrecht op die aanvullende diensten of goederen van toepassing;"},{"id":"e20","sourceId":"economic-law-code-2013","passageId":"p-8e598df035314ef254f43f61","quote":"de overeenkomsten betreffende de constructie van nieuwe gebouwen en de ingrijpende verbouwing van bestaande gebouwen."},{"id":"e21","sourceId":"economic-law-code-2013","passageId":"p-19a6cad51a92b5b1c757de61","quote":"<W 2022-05-08/01, art. 24, 107; Inwerkingtreding : 28-05-2022>"},{"id":"e22","sourceId":"economic-law-code-2013","passageId":"p-92adad804eed7cc165cff70c","quote":"Het evenredige bedrag dat de consument aan de onderneming moet betalen wordt berekend op grondslag van de totale prijs zoals vastgelegd in de overeenkomst."},{"id":"e23","sourceId":"economic-law-code-2013","passageId":"p-92adad804eed7cc165cff70c","quote":"Als de totale prijs excessief is, wordt het evenredige bedrag berekend op grondslag van de marktwaarde van het geleverde."}],"actor":{"text":"An enterprise informed that a consumer withdraws from an off-premises contract.","evidenceIds":["e1"]},"action":{"text":"Refunds all payments received, including delivery costs where applicable, without delay and within 14 days, using the original payment method unless the consumer expressly agreed otherwise; collects at its own cost goods delivered to the consumer's home at conclusion that cannot be returned by ordinary post.","evidenceIds":["e1","e2","e3","e7"]},"conditions":[{"text":"A consumer who expressly asked, on a durable medium, for services to start during the withdrawal period (art. VI.65 § 2, second paragraph) pays an amount proportionate to what was supplied. The amount is calculated on the total price agreed in the contract or, if that price is excessive, on the market value of what was supplied (art. VI.71 § 3).","evidenceIds":["e4","e16","e17","e22","e23"]}],"exceptions":[{"text":"The consumer bears no cost for services performed during the withdrawal period if the enterprise failed to give the withdrawal information (or the information on proportionate costs) or the consumer did not expressly ask for the early start in line with art. VI.65 § 2, second paragraph, which requires a request on a durable medium.","evidenceIds":["e5","e10","e16"]},{"text":"Withdrawal automatically ends any ancillary contract without cost to the consumer, except the costs referred to in art. VI.70 § 2 and art. VI.71, and without prejudice to art. VII.92 (art. VI.72 § 2).","evidenceIds":["e6","e13","e14"]},{"text":"For sales contracts the enterprise may wait with the refund until it has received all the goods back or the consumer has shown that the goods were sent back, whichever comes first, unless it offered to collect the goods itself (art. VI.70 § 3).","evidenceIds":["e8","e9"]},{"text":"The enterprise need not refund the additional costs if the consumer expressly chose a delivery method other than the cheapest standard delivery that the enterprise offered (art. VI.70 § 2).","evidenceIds":["e15"]},{"text":"Art. VI.73 lists contracts without a right of withdrawal, so this refund rule does not arise there. Two matter for construction: contracts for the construction of new buildings and the major renovation of existing buildings (14°), and contracts where the consumer specifically asked the enterprise to visit for urgent repairs or maintenance (8°; additional services that the consumer did not expressly ask for, and goods other than the necessary replacement parts, keep the right of withdrawal). The other cases of the list, such as goods made to the consumer's specifications (3°) and fully performed services under conditions (1°), are not set out here.","evidenceIds":["e18","e19","e20"]}],"quantities":[{"text":"14 days for the refund.","evidenceIds":["e1"]}],"limitations":["Research packages rq-a0702336f78a383a6fcf66dec7af46cf (arts. VI.70-VI.71) and rq-75b08a008cd9829f652b6e21b16aa0fc (art. VI.72). The art. VI.70 quote stops before 'geïnformeerd', which the extraction renders with a replacement character. Art. VII.92, to which art. VI.72 § 2 refers, was not read.","For Flie: a refund or credit note after withdrawal and the proportionate amount for work already done are company decisions; Flie may record them but must not compute the amount as legally settled.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-05-28","evidenceIds":["e21","e11","e12"],"note":"Start of the wording quoted in this record: the requirement of a request on a durable medium in art. VI.65 § 2, second paragraph, applies from 28 May 2022, the latest start date that the cited texts show for the quoted parts of Art. VI.65, Art. VI.70, Art. VI.71, Art. VI.72 and Art. VI.73. The refund rule of art. VI.70 itself applies from 31 May 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8244915a-0973-4c95-b75b-19714b0b9aae

- inputSha256: `8cd4b45f13e430beed15959adac7f5847d9c2c1069e0fe89d1ecce1d3bc5de09`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9c68a88d9cea30c73006e2d3 (context), flemish-vlarem-ii-1995/p-750236ff5f2b8dee08f70630 (cited), flemish-vlarem-ii-1995/p-cbfc430e2c902a8a0c32d1e8 (cited), flemish-vlarem-ii-1995/p-a50cd0925ee0d97214a0d924 (cited), flemish-vlarem-ii-1995/p-4e3534c3e386bb1d38bda779 (cited), flemish-vlarem-ii-1995/p-1524a422b23409276a8da767 (cited), flemish-vlarem-ii-1995/p-4ac059135bd19e5b76dfd2f8 (cited), flemish-vlarem-ii-1995/p-17ad8f1c1312123afe34ba72 (cited), flemish-vlarem-ii-1995/p-92a7c87585a78ce829ca8453 (cited), flemish-vlarem-ii-1995/p-b75514443a3149d861ad426f (context), flemish-vlarem-ii-1995/p-9ceee4b8fe924e42f3987f26 (context), flemish-vlarem-ii-1995/p-1c05e27222905a508a4cacee (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (context), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-8de4c898266316b00a8a4a4b (context), flemish-vlarem-ii-1995/p-477abe92d5c5e8c01d510586 (cited), flemish-vlarem-ii-1995/p-3db6330df5d8a3ab65656449 (context), flemish-vlarem-ii-1995/p-c9a210e837452422877c7c3c (context), flemish-vlarem-ii-1995/p-7e83b987aeafc0ebd7c0dbaf (cited), flemish-vlarem-ii-1995/p-86f57fe74be19f2c7f4a4ee3 (context), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (context), flemish-vlarem-ii-1995/p-80a4ef91bec1c10aedb66767 (cited), flemish-vlarem-ii-1995/p-6c1a2b01b90144ea99275acf (context), flemish-vlarem-ii-1995/p-149f67a94539ff1cf9090106 (context), flemish-vlarem-ii-1995/p-9f4f9d1c26069a75f657aa5c (cited), flemish-vlarem-ii-1995/p-5afc6a8316345afa73777828 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-97db46be26c67626b31370ac (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-2a14804b3619a73ff3d62660 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-8790c31227e274e9fea28466 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-cc8148d916971cfc60529811 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-8d5d1061bdadd98e14f507e6 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-b7557745e2def74b9f41f2cf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-52813df46a95f22538307606 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-af163b94fc50ba387ec7901b (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-beec422cc8c8786bdc58e25e (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-c6c2f0a37a655967c85acb35 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-871e67d412c49bc796c65be4 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-f63238003ca3e67490d62d0e (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-2522dfeb785f5a4ddaeb2adb (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-f4123ec4e97628424a7ae5b0 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-ce7773307fde087dc3128ee8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8244915a-0973-4c95-b75b-19714b0b9aae","kind":"prohibition","title":"Stores of dangerous solids and liquids, ignition and fire prevention (VLAREM II art. 5.17.4.1.7): measures such as earthing prevent dangerous electrostatic charges when storing or handling GHS01 or GHS02 products (not for category 3 flammable liquids with a flash point above 55 °C); rooms are heated only by appliances that sufficiently prevent fire and explosion; in storage rooms no work with open fire or spark-producing tools except maintenance or repair with precautions and written instructions drawn up or approved by the prevention adviser or the operator, no smoking with the ban posted on and in the rooms; near tanks, pumps, pipes, dispensers, filling points and tanker unloading points within the zoned areas of the zoning plan no smoking, fire or combustible storage; no spark-producing shoes or clothing in non-public places; no GHS02 liquids or solids where technological heat can exceed 40 °C; the bans are shown by regulatory safety pictograms","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-750236ff5f2b8dee08f70630","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.7. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cbfc430e2c902a8a0c32d1e8","versionStart":"2015-06-01","quote":"§1. De nodige maatregelen (bijvoorbeeld aarding) worden getroffen om de vorming van gevaarlijke elektrostatische ladingen te voorkomen bij de opslag en behandeling van ontploffingsgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door gevarenpictogram GHS01 of brandgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door gevarenpictogram GHS02."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cbfc430e2c902a8a0c32d1e8","versionStart":"2015-06-01","quote":"Deze paragraaf is niet van toepassing op ontvlambare vloeistoffen van gevarencategorie 3 met een vlampunt van meer dan 55°C."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a50cd0925ee0d97214a0d924","versionStart":"2015-06-01","quote":"§2. De verwarming van de lokalen waar gevaarlijke vloeistoffen en vaste stoffen worden opgeslagen, mag enkel geschieden door middel van toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om brand- en ontploffingsrisico te voorkomen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4e3534c3e386bb1d38bda779","versionStart":"2015-06-01","quote":"1° mogen geen werkzaamheden worden verricht die het gebruik vereisen van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- of herstellingswerken op voorwaarde dat hiervoor de nodige voorzorgsmaatregelen zijn getroffen en mits schriftelijke instructies opgesteld of geviseerd door de preventieadviseur of door de exploitant of zijn aangestelde;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4e3534c3e386bb1d38bda779","versionStart":"2015-06-01","quote":"2° is het verboden te roken; dit rookverbod dient in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en binnen de lokalen aangeplakt te worden;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4e3534c3e386bb1d38bda779","versionStart":"2015-06-01","quote":"de verplichting tot het aanbrengen van het voorgeschreven pictogram \"rookverbod\" is niet van toepassing wanneer dit pictogram is aangebracht bij de ingang van het bedrijf en wanneer dit vuur- en rookverbod geldt voor het hele bedrijf;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1524a422b23409276a8da767","versionStart":"2015-06-01","quote":"1° te roken, vuur te maken of brandbare stoffen op te slaan boven of nabij de houders, bij de pompen, de leidingen, de verdeelzuilen, de vulplaatsen en de losplaats voor de tankwagen binnen de grenzen van de gezoneerde plaatsen zoals weergegeven in het zoneringsplan, bepaald volgens het Algemeen Reglement op de elektrische installaties;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1524a422b23409276a8da767","versionStart":"2015-06-01","quote":"2° op de plaatsen niet toegankelijk voor het publiek, schoenen of klederen te dragen die aanleiding tot vonkoverslag kunnen geven;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1524a422b23409276a8da767","versionStart":"2015-06-01","quote":"3° brandgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS02 op te slaan op iedere plaats binnen de inrichting waar de temperatuur 40° C kan overschrijden ten gevolge van warmte van technologische oorsprong."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-92a7c87585a78ce829ca8453","versionStart":"2015-06-01","quote":"§ 1. Het is verboden producten gekenmerkt door het gevarenpictogram GHS02 volgens de CLP-verordening op te slaan op iedere plaats binnen de inrichting waar de temperatuur de 40° C kan overschrijden ten gevolge van warmte van technologische oorsprong."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17ad8f1c1312123afe34ba72","versionStart":"2015-06-01","quote":"ART. 5.12.0.5. (vanaf 2015-06-01)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ac059135bd19e5b76dfd2f8","versionStart":"2015-06-01","quote":"§5. De verbodsbepalingen, vermeld in paragraaf 4, worden verduidelijkt aan de hand van reglementaire veiligheidspictogrammen, voorzover zij beschikbaar zijn."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-750236ff5f2b8dee08f70630","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.7. (vanaf 2015-06-01)"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17ad8f1c1312123afe34ba72","versionStart":"2015-06-01","quote":"ART. 5.12.0.5. (vanaf 2015-06-01)"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.\nAls de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-477abe92d5c5e8c01d510586","versionStart":"2025-01-01","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7e83b987aeafc0ebd7c0dbaf","versionStart":"2026-12-06","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f4f9d1c26069a75f657aa5c","versionStart":"2017-02-23","quote":"Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e22","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-2a14804b3619a73ff3d62660","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:"},{"id":"e23","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-8d5d1061bdadd98e14f507e6","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e24","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-af163b94fc50ba387ec7901b","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders."},{"id":"e25","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-871e67d412c49bc796c65be4","quote":"Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e26","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-f4123ec4e97628424a7ae5b0","quote":"Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e27","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4e3534c3e386bb1d38bda779","versionStart":"2015-06-01","quote":"3° zijn de schoorstenen en lozingskanalen van de opgezogen dampen en uitwasemingen van onbrandbare of zelfdovende materialen."}],"actor":{"text":"The operator of a store of dangerous solids or liquids (section 5.17.4) and the persons working there; for the 40 °C rule also the operator of an installation of chapter 5.12 (electricity).","evidenceIds":["e1","e12"]},"action":{"text":"Prevents electrostatic charges and ignition sources, and keeps the smoking, fire, hot-work and storage bans in storage rooms and zoned areas.","evidenceIds":["e2","e5","e6","e8"]},"conditions":[{"text":"Hot work (open fire or spark-producing tools) in storage rooms only for maintenance or repair, with the necessary precautions and written instructions drawn up or approved by the prevention adviser or the operator or its appointee.","evidenceIds":["e5"]},{"text":"No smoking in storage rooms; the ban is posted legibly or by pictogram on the outside of the access doors and inside.","evidenceIds":["e6"]},{"text":"Within the zoned areas of the zoning plan under the AREI: no smoking, fire or combustible storage above or near tanks, pumps, pipes, dispensers, filling points and the tanker unloading point.","evidenceIds":["e8"]},{"text":"In places not open to the public, no shoes or clothing that can cause sparks.","evidenceIds":["e9"]},{"text":"Storage rooms are heated only by appliances whose placement and use sufficiently prevent fire and explosion risks.","evidenceIds":["e4"]},{"text":"The bans of § 4 are made clear by regulatory safety pictograms, where such pictograms are available.","evidenceIds":["e13"]},{"text":"In storage rooms, the chimneys and discharge ducts for extracted vapours and fumes are of non-combustible or self-extinguishing materials (§ 3, 3°).","evidenceIds":["e27"]}],"exceptions":[{"text":"The antistatic duty does not apply to category 3 flammable liquids with a flash point above 55 °C.","evidenceIds":["e3"]},{"text":"The 'no smoking' pictogram need not be posted on each room when it is at the company entrance and the ban covers the whole company.","evidenceIds":["e7"]},{"text":"Short-term storage linked to transport by road, rail, water or air, including loading, unloading and transfer to another mode in ports, on quays or in railway yards, is not subject to these rules, unless the store lies in a port, along a quay or in a railway yard and is meant for regular short-term storage of such products (art. 5.17.4.1.2 § 2).","evidenceIds":["e17"]},{"text":"Possible exemption for some tanks: the distance and prohibition rules (afstands- en verbodsregels) do not apply to existing tanks (art. 5.17.4.2.11 § 3, underground; art. 5.17.4.3.19 § 3, above-ground) or to tanks that were not classified before 1 June 2015 and are classified in rubric 17.2 or 17.3 from that date (art. 5.17.4.2.12 § 1 and art. 5.17.4.3.20 § 1). Unknown: the text does not say whether this includes the bans of art. 5.17.4.1.7.","evidenceIds":["e18","e19","e20","e21"]}],"timing":[{"text":"Article versions recorded as in force from 1 June 2015.","evidenceIds":["e1","e12"]}],"quantities":[{"text":"No GHS02 products where technological heat can raise the temperature above 40 °C.","evidenceIds":["e10","e11"]}],"limitations":["Research packages rq-96ec6cf8900651f4fed0b67f95dd046e, rq-524b49bd205ec486db0d371458ea444f (flemish-vlarem-ii-1995). Assigned passages p-1524a422b23409276a8da767, p-17ad8f1c1312123afe34ba72, p-4e3534c3e386bb1d38bda779, p-750236ff5f2b8dee08f70630, p-92a7c87585a78ce829ca8453, p-cbfc430e2c902a8a0c32d1e8; context passages p-a50cd0925ee0d97214a0d924.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.17.4.1.7 and 5.12.0.5 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","Parallel rule for liquid fuels without GHS02 (rubric 6.4, chapter 5.6): lk-1c56c10c-1a84-4bcf-b455-712f2840d74d (P1-077, art. 5.6.1.1.5); not a duplicate, as the scope differs.","Art. 5.17.4.1.7 § 2 (heating of storage rooms) is context passage p-a50cd0925ee0d97214a0d924; § 5 (the bans of § 4 are shown by regulatory safety pictograms where available) is context passage p-4ac059135bd19e5b76dfd2f8. Art. 5.12.0.5 § 1 (chapter 5.12, electricity installations) repeats the 40 °C rule and is cited only for that point; chapter 5.12 itself was not researched.","Hot work in a fuel or chemical store needs written instructions drawn up or approved by the prevention adviser, the operator or its appointee: this overlaps with the hot-work permit practice of the Code of Well-being at Work, which was not compared here.","For Flie: a work order for maintenance or repair in a customer's or own fuel store could ask the office to attach the written hot-work instructions, as advice and never as a block. Worker screens stay unchanged unless the company turns such a note on.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e14","e15","e16","e22","e23","e24","e25","e26"],"note":"Start of the version printed in the Codex Vlaanderen text for arts. 5.17.4.1.7 and 5.12.0.5. Storage that existed on 1 June 2015 and had less strict permit conditions had to meet stricter rules linked to the CLP Regulation only later: art. 5.17.4.1.7 § 1 from 1 June 2018 and the other paragraphs from 1 June 2016 (art. 3.2.3.3). Whether this rule was stricter than the earlier conditions of a given store was not determined. An earlier version may have applied before 1 June 2015. The tank exemptions are quoted from later versions of arts. 5.17.4.2.11, 5.17.4.2.12, 5.17.4.3.19 and 5.17.4.3.20, but these paragraphs already had the same words in the decree of 16 May 2014 (art. 271, from 1 June 2015)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6

- inputSha256: `7143176d9691a676ab4082b7eb320a39bd30bf896206a1c6cdbbde166a963300`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-f586e6a94b2489e48c57bbc6 (context), economic-law-code-2013/p-6463277a21fcc0992062256b (cited), economic-law-code-2013/p-35935908f5795cc7c1511353 (cited), economic-law-code-2013/p-04f1b9c25fbed2fedd643c08 (cited), economic-law-code-2013/p-53853f18702b433692b4f396 (cited), economic-law-code-2013/p-fe2aa6032ca0a5d40d3e9fea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6","kind":"obligation","title":"After withdrawal from a distance contract, the enterprise refunds all payments within 14 days using the same payment method; a consumer who asked for services to start during the withdrawal period pays a proportionate amount, otherwise nothing (Code of Economic Law arts. VI.50-VI.52)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-6463277a21fcc0992062256b","quote":"De onderneming vergoedt alle van de consument ontvangen betalingen, inclusief, desgevallend, de leveringskosten, onverwijld en in elk geval binnen14 dagen"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-6463277a21fcc0992062256b","quote":"onder gebruikmaking van hetzelfde betaalmiddel als hetgeen door de consument tijdens de oorspronkelijke transactie werd gebruikt"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-35935908f5795cc7c1511353","quote":"betaalt de consument de onderneming een bedrag dat evenredig is aan hetgeen reeds is geleverd"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-35935908f5795cc7c1511353","quote":"Als de totale prijs excessief is, wordt het evenredige bedrag berekend op grondslag van de marktwaarde van het geleverde."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-35935908f5795cc7c1511353","quote":"de consument er niet uitdrukkelijk om heeft verzocht met de uitvoering van de dienst te beginnen tijdens de herroepingstermijn overeenkomstig artikel VI.46"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-35935908f5795cc7c1511353","quote":"de onderneming heeft nagelaten de informatie overeenkomstig artikel VI.45"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-04f1b9c25fbed2fedd643c08","quote":"automatisch een einde aan elke aanvullende overeenkomst, zonder kosten voor de consument"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-6463277a21fcc0992062256b","quote":"tenzij de consument uitdrukkelijk met een ander betaalmiddel heeft ingestemd"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-6463277a21fcc0992062256b","quote":"mag de onderneming, voor wat betreft verkoopovereenkomsten, wachten met de terugbetaling totdat zij alle goederen heeft teruggekregen, of totdat de consument heeft aangetoond dat hij de goederen heeft teruggezonden, naar gelang welk tijdstip eerst valt."},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-6463277a21fcc0992062256b","quote":"Behoudens wanneer de onderneming heeft aangeboden de goederen zelf af te halen"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-04f1b9c25fbed2fedd643c08","quote":"<W 2014-04-19/39, art. 22, 021; Inwerkingtreding : 01-04-2015>"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-6463277a21fcc0992062256b","quote":"<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-04f1b9c25fbed2fedd643c08","quote":"behoudens de kosten bedoeld in artikel VI.50, � 2, en artikel VI.51"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-04f1b9c25fbed2fedd643c08","quote":"Onverminderd de toepassing van artikel VII. 92, eerste en tweede lid,"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-6463277a21fcc0992062256b","quote":"wordt van de onderneming niet verlangd de bijkomende kosten terug te betalen, als de consument uitdrukkelijk voor een andere wijze van levering dan de door de onderneming aangeboden goedkoopste standaardlevering heeft gekozen."},{"id":"e16","sourceId":"economic-law-code-2013","passageId":"p-35935908f5795cc7c1511353","quote":"de onderneming heeft nagelaten de informatie overeenkomstig artikel VI.45, � 1, 8� of 10� te verstrekken"},{"id":"e17","sourceId":"economic-law-code-2013","passageId":"p-53853f18702b433692b4f396","quote":"De consument kan het herroepingsrecht waarin artikel VI.47 voorziet niet uitoefenen voor:"},{"id":"e18","sourceId":"economic-law-code-2013","passageId":"p-53853f18702b433692b4f396","quote":"de levering van volgens specificaties van de consument vervaardigde goederen, of die duidelijk voor een specifieke persoon bestemd zijn;"},{"id":"e19","sourceId":"economic-law-code-2013","passageId":"p-53853f18702b433692b4f396","quote":"overeenkomsten waarbij de consument de onderneming specifiek verzocht heeft hem te bezoeken om daar dringende herstellingen of onderhoud te verrichten; wanneer echter de onderneming bij een dergelijk bezoek aanvullende diensten verleent waar de consument niet expliciet om heeft gevraagd, of andere goederen levert dan vervangstukken die noodzakelijk gebruikt worden om het onderhoud of de herstellingen uit te voeren, is het herroepingsrecht op die aanvullende diensten of goederen van toepassing;"}],"actor":{"text":"An enterprise informed that a consumer withdraws from a distance contract.","evidenceIds":["e1"]},"action":{"text":"Refunds all payments received, including delivery costs where applicable, without delay and at the latest within 14 days, using the consumer's original payment method unless the consumer expressly agreed otherwise.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"If the consumer expressly requested that services start during the withdrawal period, the consumer pays an amount proportionate to what was supplied, based on the contract price or the market value if the price is excessive.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The consumer bears no cost for services performed during the withdrawal period if the enterprise failed to give the withdrawal information or the information that reasonable costs are due after an early start (art. VI.45 § 1, 8° or 10°), or if the consumer made no express request to start.","evidenceIds":["e5","e6","e16"]},{"text":"Withdrawal automatically ends any ancillary contract without cost to the consumer, except the costs referred to in art. VI.50 § 2 and art. VI.51, and without prejudice to art. VII.92, first and second paragraphs (art. VI.52 § 2).","evidenceIds":["e7","e13","e14"]},{"text":"For sales contracts the enterprise may wait with the refund until it has received all the goods back or the consumer has shown that the goods were sent back, whichever comes first, unless it offered to collect the goods itself (art. VI.50 § 3).","evidenceIds":["e9","e10"]},{"text":"The enterprise need not refund the additional costs if the consumer expressly chose a delivery method other than the cheapest standard delivery that the enterprise offered (art. VI.50 § 2).","evidenceIds":["e15"]},{"text":"Art. VI.53 lists contracts without a right of withdrawal, so this refund rule does not arise there. Two cases matter for contractors: goods made to the consumer's specifications or clearly intended for a specific person (3°), and contracts where the consumer specifically asked the enterprise to visit for urgent repairs or maintenance (8°; additional services that the consumer did not expressly ask for, and goods other than the necessary replacement parts, keep the right of withdrawal). The other cases of the list, such as services that have been fully performed, under conditions (1°), are not set out here.","evidenceIds":["e17","e18","e19"]}],"quantities":[{"text":"14 days for the refund.","evidenceIds":["e1"]}],"limitations":["Research package rq-a0702336f78a383a6fcf66dec7af46cf. The quote keeps the extraction's 'binnen14' without a space. Art. VII.92, to which art. VI.52 § 2 refers, was not read. Since 14 August 2026 art. VI.44/4 limits this section to contracts that do not concern financial services (passage p-d7075bb4c2744bd5b5d01845).","For Flie: a credit note or refund record after withdrawal, and a proportionate amount for work already done, are company decisions; Flie may record them but must not compute the proportionate amount as legally settled.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-04-01","evidenceIds":["e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.52, Art. VI.50, Art. VI.51. An earlier wording may have applied before this date. The two cases quoted from art. VI.53 (3° and 8°) apply from 31 May 2014; other cases of that list were changed later and are not quoted."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6dae2550-2efe-4010-974f-b8bb62fc12a2

- inputSha256: `e199cc5ca4fba4ed9bbe2f87d21f5ae1b938fafb43ec674ab4ce7757ae7aba2f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9f7cbb6acb8603031a222b6b (context), flemish-vlarem-ii-1995/p-e0a268e1fb586c12b5a395f2 (cited), flemish-vlarem-ii-1995/p-0d1f5835c5a2a44116480c61 (cited), flemish-vlarem-ii-1995/p-2147d7cf2eaaf65aa637389c (cited), flemish-vlarem-ii-1995/p-d1a60f2fc07852e24641927f (cited), flemish-vlarem-ii-1995/p-7101ff7e8ad4340e1dcf302c (context), flemish-vlarem-ii-1995/p-715f114a8cfdd6080769c370 (context), flemish-vlarem-ii-1995/p-c6c3d3674378628b99850d9e (cited), flemish-vlarem-ii-1995/p-95627f356b66439df1b67ae2 (context), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (cited), flemish-vlarem-ii-1995/p-4be669dc62386a80440ae33e (cited), flemish-vlarem-ii-1995/p-e4620d838f664fc18710ea44 (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6dae2550-2efe-4010-974f-b8bb62fc12a2","kind":"obligation","title":"VLAREM II arts. 4.2.3bis.1-4.2.3bis.4: where an environmental permit requires a hydrocarbon (oil) separator, it must be sufficiently sized with an automatic shut-off or equivalent (and a coalescence filter or equivalent when discharging into surface water), be cleaned regularly with the resulting waste collected and removed under VLAREMA, and be inspected by the operator at least every three months with a logbook of inspections, unless it has an alarm system","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0a268e1fb586c12b5a395f2","versionStart":"2019-10-01","quote":"Deze afdeling is van toepassing op koolwaterstofafscheiders die als voorwaarde zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0d1f5835c5a2a44116480c61","versionStart":"2019-10-01","quote":"De koolwaterstofafscheider is voldoende groot gedimensioneerd en is voorzien van een automatische afsluiter of een equivalent systeem. Bij lozing op oppervlaktewater is de koolwaterstofafscheider ook uitgerust met een coalescentiefilter of een gelijkwaardig systeem."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2147d7cf2eaaf65aa637389c","versionStart":"2019-10-01","quote":"De koolwaterstofafscheider wordt regelmatig gereinigd. De afvalstoffen die daarbij vrijkomen, worden opgehaald en afgevoerd conform het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA)."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d1a60f2fc07852e24641927f","versionStart":"2019-10-01","quote":"Om de goede werking van de koolwaterstofafscheider op te volgen, inspecteert de exploitant minstens om de drie maanden de koolwaterstofafscheider en houdt hij een logboek van de inspecties bij, tenzij de koolwaterstofafscheider voorzien is van een alarmsysteem."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6c3d3674378628b99850d9e","versionStart":"2025-01-01","quote":"De koolwaterstofafscheider voldoet aan de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"De KWS-afscheider voldoet aan de geldende Europese normen, onder andere qua nominale afmeting en inspecties. Alleen KWS-afscheiders die voorzien zijn van CE- markering, zijn toegelaten."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"3° er wordt in een afname-/controlepunt voorzien waar op elk moment een monster van het effluent genomen kan worden;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"4° KWS-afscheiders zijn uitgerust met een alarmsysteem."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De enkelwandige KWS-afscheiders ondergaan minstens om de zes jaar tijdens het beperkte onderzoek een inwendig onderzoek door een deskundige om hun algemene toestand en lekdichtheid te controleren conform een code van goede praktijk. Dubbelwandige KWS-afscheiders die voorzien zijn van een sonore lekdetectie, een automatische afsluiter en een alarmsysteem, zijn vrijgesteld van dat inwendige onderzoek."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Er wordt een logboek aangelegd waarin de reinigingsdata van de KWS-afscheider worden opgenomen, alsook de resultaten van de effluentmetingen ter hoogte van het afnamepunt."}],"actor":{"text":"Operator of a classified installation whose environmental permit imposes a hydrocarbon separator (for example a yard with refuelling, vehicle washing or oil storage).","evidenceIds":["e1"]},"action":{"text":"Size the separator sufficiently with an automatic shut-off, add a coalescence filter for surface-water discharge, clean it regularly and remove the waste under VLAREMA, and inspect it at least every three months with an inspection logbook.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Only separators imposed as a condition in the environmental permit.","evidenceIds":["e1"]},{"text":"The separator also meets annex 5.17.7 (art. 4.2.3bis.5, version from 1 January 2025). Under point 3.4 of the annex, separators meet its provisions by 1 January 2028 at the latest. Point 3.2 requires, among other things: the applicable European standards and CE marking; a sampling point for the effluent; an alarm system; for single-walled separators an internal inspection by an expert at least every six years (double-walled separators with audible leak detection, an automatic shut-off and an alarm system are exempt); and a logbook with the cleaning dates and the effluent results.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11"]}],"exceptions":[{"text":"The three-monthly inspection by the operator and its logbook are not required if the separator has an alarm system. This does not lift the separate logbook and the internal inspection of annex 5.17.7, point 3.2.3 (see the conditions).","evidenceIds":["e4","e10","e11"]}],"timing":[{"text":"Inspection at least every three months.","evidenceIds":["e4"]},{"text":"Compliance with annex 5.17.7: by 1 January 2028 at the latest (point 3.4 of the annex).","evidenceIds":["e6"]}],"limitations":["Of annex 5.17.7 only the main points of 3.2 and the transitional rule of 3.4 are given here; the details are in lk-bb590064-21a2-48c1-a13f-4500e422c68e, lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-276e879f-643a-4627-91b3-ce215a5e31bc, lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110 and lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec. 'Regularly' for cleaning is not quantified in the passages read; the permit may set a frequency.","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. The quoted article versions are marked as applying from the date in their heading with no recorded end in the archived table of contents, but force on 9 December 2026, later amendments (several VLAREM II provisions change from 11 December 2026) and the authentic Belgian Official Gazette text were not verified.","Research proposition, not validated; empty arrays do not establish absence of conditions. No executable rule and no legal advice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e5","e1","e2","e3","e4","e6"],"note":"Start of the archived Codex Vlaanderen version of art. 4.2.3bis.5, which refers to annex 5.17.7. The main duties of arts. 4.2.3bis.1 to 4.2.3bis.4 (size, shut-off, cleaning, inspection) are archived in their version from 1 October 2019 and so applied before 1 January 2025. Compliance with the annex itself is due by 1 January 2028 at the latest (annex 5.17.7, point 3.4)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### procurement-execution-rules-2013 p-ce581678b0f3378542596c53 (context by lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9)

```text
§ 6. Dit artikel is van toepassing op alle aannemers en op alle personen die personeel ter beschikking stellen, ook op hen waarvan de zetel of het domicilie op het grondgebied van een andere Staat is gevestigd, en dit alles wat ook de nationaliteit en de verblijfplaats van het tewerkgesteld personeel zij.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 38, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-923296e35a741f9d43760a8d (cited by lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9)

```text
Art. 78/1. [1 Bij de opdrachten voor werken geplaatst door een aanbestedende overheid, moeten de onderaannemers, op welke plaats in de onderaannemingsketen zij ook optreden en in verhouding tot het deel van de opdracht dat zij uitvoeren, voldoen aan de bepalingen van de wetgeving houdende regeling van de erkenning van aannemers van werken. Bij opdrachten voor werken geplaatst door een overheidsbedrijf, kunnen de opdrachtdocumenten dit eveneens opleggen.
De onderhavige bepaling doet geen afbreuk aan in artikel 12, § 1, bedoelde aansprakelijkheid van de opdrachtnemer ten aanzien van de aanbesteder.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 39, 004; Inwerkingtreding : 30-06-2017>
Organisatie van de bouwplaats
```

### procurement-execution-rules-2013 p-dd7b29189fe7b1fd1a325b20 (context by lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9)

```text
Art. 79.Onverminderd de wetgeving betreffende het welzijn van de werknemers bij de uitvoering van hun werk, staat de aannemer in voor de orde op de bouwplaats tijdens de duur van de werken, en is hij verplicht, in het belang van de ambtenaren van de [1 aanbesteder]1 en van derden, zowel als in dat van zijn eigen personeel, alle nodige maatregelen te treffen om hun veiligheid te waarborgen.
De aannemer treft op zijn volle verantwoordelijkheid en op zijn kosten al de maatregelen die onontbeerlijk zijn voor de bescherming, de instandhouding en de integriteit van de bestaande constructies en werken. Hij neemt tevens alle voorzorgen die door de bouwkunst en door de bijzondere omstandigheden worden vereist om de naburige eigendommen te vrijwaren en om te vermijden dat daarin door zijn schuld stoornissen worden veroorzaakt.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Wijzigingen aan de opdracht
```

### procurement-execution-rules-2013 p-687e9c41fa71a29389a3f9d3 (context by lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9)

```text
Art. 160.[1 De aanbesteder verricht het nazicht en de betaling van het aan de dienstverlener verschuldigde bedrag binnen de behandelingstermijn van dertig dagen vanaf de vaststelling van de volledige of gedeeltelijke beëindiging van de diensten, waarvan de modaliteiten zijn vastgelegd in de opdrachtdocumenten. De betaling kan echter slechts plaatsvinden voor zover de aanbesteder over de regelmatig opgemaakte factuur en de lijst van gepresteerde diensten beschikt, alsook over de andere, eventueel vereiste documenten.
De in het eerste lid bedoelde behandelingsstermijn bedraagt zestig dagen voor opdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend, zij het enkel voor de diensten verbonden aan die specifieke activiteit.
In de volgende gevallen wordt een uitzondering gemaakt op het eerste lid:
- indien de ontvangstdatum van de factuur niet vaststaat, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na de datum van het beëindigen van de diensten;
- indien de aanbesteder de factuur vóór het beëindigen van de diensten ontvangt, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na het beëindigen van de diensten.
De behandelingstermijn wordt geschorst naar rato van het aantal dagen:
1° van overschrijding van de termijn waarover de dienstverlener beschikt om zijn factuur in te dienen, indien de aanbesteder heeft voorzien in een verificatie op basis van de lijst van gepresteerde diensten of van een afzonderlijke schuldvordering en in de indiening van de factuur na verificatie;
2° dat nodig is om het antwoord van de dienstverlener te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld als bedoeld in artikel 30bis, § 4, en 30ter, § 4, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, alsook in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.]1
----------
(1)<KB 2024-08-12/15, art. 14, 008; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 7. - Slotbepalingen
```

### procurement-execution-rules-2013 p-626479b47b613f99a8d9c3cc (cited by lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9)

```text
Art. 161.[1 De artikelen 38/1 en 38/19 zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte.]1
----------
(1)<KB 2018-04-15/01, art. 13, 005; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-c267095f6bf096c5a4676eed (cited by lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9)

```text
Art. 161/1. [1 Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte.]1
----------
(1)<Ingevoegd bij KB 2018-04-15/01, art. 14, 005; Inwerkingtreding : 28-04-2018>
```

### procurement-execution-rules-2013 p-df08a8fb5b48dfc2a54f97dc (context by lk-306fd548-f8eb-45cf-b1f5-a1d56cb071d9)

```text
Art. 162. De Eerste Minister is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. [1 Bijlage 1. - Lijst van de in artikel 38/7, §1, bedoelde diensten.]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 27-06-2017, p. 68375)
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 45, 004; Inwerkingtreding : 30-06-2017>
Art. N2.[1 Bijlage 2.
Inlichtingen die in de aankondiging van een wijziging als bedoeld in artikel 38/19, voor de wijzigingen zoals bepaald in de artikelen 38/1 en 38/2 aan een opdracht waarvan de geraamde waarde gelijk is aan of hoger is dan de drempel voor de Europese bekendmaking bereikt, moeten worden opgenomen
1. Naam, identificatienummer, adres inclusief NUTS-code, telefoonnummer, fax, e-mail- en internetadres van de aanbesteder en, indien het een andere dienst betreft, van de dienst waar nadere inlichtingen kunnen worden verkregen.
2. CPV-codes.
3. NUTS-code voor de hoofdlocatie van de werken in het geval van opdrachten voor werken of NUTS-code voor de hoofdplaats van levering of uitvoering voor opdrachten voor leveringen en diensten.
4. Omschrijving van de overheidsopdracht voor en na de wijziging: aard en omvang van de werken, aard en hoeveelheid of waarde van leveringen, aard en omvang van diensten.
5. Indien van toepassing, prijsstijging als gevolg van de wijziging.
6. Omschrijving van de omstandigheden die de wijziging noodzakelijk maakten.
7. Datum van de gunningbeslissing.
8. Indien van toepassing, naam, adres inclusief NUTS-code, telefoonnummer, fax, e-mail- en internetadres van de nieuwe opdrachtnemer(s).
9. Vermelding of de opdracht betrekking heeft op een project en/of programma dat met middelen van de Europese Unie wordt gefinancierd.
10. Naam en adres van de toezichtsinstantie en de verhaalinstantie en eventueel de instantie bevoegd voor bemiddelingsprocedures. Preciseringen betreffende de termijn voor beroepsprocedures of, in voorkomend geval, naam, adres, telefoonnummer, fax en e-mailadres van de dienst waar deze inlichtingen kunnen worden verkregen.
11. Datum of data van en verwijzing(en) naar eerdere bekendmakingen in in het Bulletin der Aanbestedingen en/ of het Publicatieblad van de Europese Unie ten aanzien van de opdracht(en) waar deze aankondiging betrekking op heeft.
12. Datum van verzending van de aankondiging.
```

### pc124-cao-2023-06-26-working-time-organisation p-2a3a71b513e730ef08f43759 (context by lk-fafd84eb-d939-435e-84af-d1551e2fb517)

```text
Artikel 6. Een artikel 8bis wordt op het einde van Article 6. Un article 8bis est ajouté à la fin du
Hoofdstuk 4 (Veiligheidsregels) van de cao van 11 Chapitre 4 (Règles en matière de sécurité) de la
september 2014 - Studentenarbeid op zaterdag in CCT du 11 septembre 2014 - Travail des étudiants
de ondernemingen die ressorteren onder het le samedi dans les entreprises qui ressortissent à
Paritair Comité voor het Bouwbedrijf ingevoegd. la Commission paritaire de la construction. Cet
Dit artikelluidt als volgt: article est libellé comme suit:
"Artikel 8bis. De bepalingen van dit hoofdstuk "Article 8bis. Les dispositions de ce chapitre ne
doen geen afbreuk aan de bepalingen over de portent pas préjudice aux règles relatives aux
basisveiligheidsopleidingen bepaald door de CAO formations à la sécurité de base qui sont fixées par
van 12 mei 2022 en door het KB van 7 april 2023 la CCT du 12 mai 2022 et par l' AR du 7 avril 2023
(opleiding basisveiligheid tijdelijke en mobiele (formation de base à la sécurité concernant les
bouwplaatsen)." chantiers temporaires et mobiles)."
Hoofdstuk 5 - Wijzigingen aan de cao van Chapitre 5 - Modification à la CCT du 12 mai
12 mei 2022 2022
```

### pc124-cao-2023-06-26-working-time-organisation p-e7ddbc5d0e4d0221750d8750 (cited by lk-fafd84eb-d939-435e-84af-d1551e2fb517)

```text
Artikel 7. Een artikel 8bis wordt in Hoofdstuk 3 Article 7. Un article 8bis est ajouté dans le
(Specifieke bepalingen voor sectorintreders) van Chapitre 3 (Dispositions spécifiques pour les
de CAO van 12 mei 2022 entrants dans le secteur) de la CCTdu 12 mai 2022
Basisveiligheidsopleidingen toegevoegd. Dit - Formations à la sécurité de base. Cet article est
artikelluidt als volgt: libellé comme suit:
"Artikel 8bis. Voor de studenten die op zaterdag "Article 8bis. Pour les étudiants qui sont occupés
worden tewerkgesteld conform de regels bepaald le samedi conformément aux règles fixées par
door artikel 53bis van de CAO van 22 december l'article 53bis de la CCT du 22 décembre 2005 -
2005 Arbeidstijdorganisatie, moet de Organisation du temps de travail, la formation à la
basisveiligheidsopleiding gevolgd worden binnen sécurité de base doit être suivie par l'étudiant
de 5 werkdagen zoals door bepaald door het de dans les 5 jours de travail tels que déterminés par
arbeidsregime van deze student, onverminderd le régime de travail de cet étudiant, sans préjudice
de bepalingen van het 1<8 van 7 april 2023 des dispositions de l' AR du 7 avril 2023 (formation
(opleiding basisveiligheid tijdelijke en mobiele de base à la sécurité concernant les chantiers
bouwplaatsen)." temporaires et mobiles)."
Hoofdstuk 6 - Geldigheidsduur Chapitre 6 - Dispositions finales
```

### pc124-cao-2023-06-26-working-time-organisation p-d7e5b08b518595318aebcd1b (cited by lk-fafd84eb-d939-435e-84af-d1551e2fb517)

```text
Artikel 8. Deze CAO is gesloten voor een Article 8. Cette CCT est conclue pour une durée
onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet
2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des
opgezegd met in achtneming van een parties, moyennant un préavis de six mois. La
opzeggingstermijn van zes maanden. De dénonciation est signifiée par lettre
opzegging wordt betekend bij aangetekend recommandée au Président de la Commission
schrijven, gericht aan de Voorzitter van het paritaire de la construction.
Paritair Comité voor het Bouwbedrijf.
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 3
```

### pc124-basic-safety-cao-binding-2023-02-17 p-c97fa6069e0c752861bd8cb8 (context by lk-fafd84eb-d939-435e-84af-d1551e2fb517)

```text
Art. 5. Voor de overige bouwplaatsen ontwikkelt Constructiv een opleidingsprogramma voor de in artikel 1 bedoelde bedrijven om een bevoegde interne persoon in staat te stellen een basisveiligheidsopleiding te geven die voldoet aan de voorwaarden gesteld bij artikelen 3 en/of 9 van deze overeenkomst.
Om de kwaliteit van deze interne basisveiligheidsopleiding te vrijwaren is de interne preventieadviseur, daar waar mogelijk en van toepassing, één van de mogelijke bevoegde personen om deze opleiding te geven. In elk geval zal de kwaliteit van de basisveiligheidsopleiding door Constructiv worden gevrijwaard.
Deze interne basisveiligheidsopleiding, die wordt verzorgd door een bevoegde interne persoon, met behulp van het opleidingsprogramma zoals bedoeld in het eerste lid, moet een totale duur van ten minste 8 uur hebben.
Een onderneming bedoeld bij artikel 1 die deze basisveiligheidsopleidingen niet intern wil of kan organiseren, richt zich tot een opleidingscentrum erkend door het beheerscomité bedoeld bij artikel 23 van de statuten van Constructiv.
Afdeling 4. - Vrijstellingen - gelijkstellingen en assimilaties
```

### pc124-basic-safety-cao-binding-2023-02-17 p-abb01d0f12b8298090ad777c (cited by lk-fafd84eb-d939-435e-84af-d1551e2fb517)

```text
Art. 6. De bij artikel 1 van deze overeenkomst bedoelde arbeiders voldoen aan de verplichting een basisveiligheidsopleiding te hebben gevolgd indien ze het bewijs leveren dat :
- ze reeds in het bezit zijn van een geldig VCAcertificaat; of
- dat ze reeds in het bezit zijn van een door Constructiv afgegeven of gevalideerd getuigschrift waaruit blijkt dat de gevolgde basisveiligheidsopleiding voldoet aan de voorwaarden bepaald door artikel 3 van deze overeenkomst; of
- ze in de afgelopen 15 jaar ten minste 5 jaar ervaring in de bouwsector hebben opgedaan; of
- ze reeds een door Constructiv gevalideerde veiligheidsopleiding voor de bouw hebben gevolgd; of
- ze voldoen aan de voorwaarden van artikel 3 van de collectieve arbeidsovereenkomst van 4 december 2014 tot vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienr. 125614/CO/124).
```

### pc124-basic-safety-cao-binding-2023-02-17 p-54e9b07bb94761a21a63fa0b (context by lk-fafd84eb-d939-435e-84af-d1551e2fb517)

```text
Art. 7. § 1. Wanneer de basisveiligheidsopleiding in een ander Europese Unie-land is gevolgd, wordt deze gelijkgesteld met de in het kader van deze overeenkomst georganiseerde opleiding indien deze heeft geleid tot een geldig VCA-certificaat en daarvan een bewijs wordt voorgelegd.
```

### pc124-basic-safety-cao-binding-2024-02-21 p-e93b822744bb31839a0ecbea (context by lk-fafd84eb-d939-435e-84af-d1551e2fb517)

```text
Art. 3. Artikel 4 van de collectieve arbeidsovereenkomst van 12 mei 2022 wordt door volgende bepaling vervolledigd :
"Conform artikel 50quater van het koninklijk besluit van 25 januari 2001, moeten de door vorige lid geviseerde opleidingscentra een kwaliteitsborgingssysteem toepassen.".
```

### pc124-basic-safety-cao-binding-2024-02-21 p-c3964d893c86fb56cd8f344a (cited by lk-fafd84eb-d939-435e-84af-d1551e2fb517)

```text
Art. 4. § 1. In artikel 6 van de collectieve arbeidsovereenkomst van 12 mei 2022 wordt 3de bullet vervangen door volgende bepaling :
O "ze in de afgelopen 10 jaar ten minste 5 jaar ervaring in de bouwsector hebben opgedaan, of".
```

### pc124-basic-safety-cao-binding-2024-02-21 p-f9a7648cdb89092beb297a46 (context by lk-fafd84eb-d939-435e-84af-d1551e2fb517)

```text
§ 2. Vanaf 15 april 2023 moeten de arbeiders tewerkgesteld in bedrijven, bedoeld in artikel 1, die aan de voorwaarden van de oude 3de bullet voldeden (5 jaar binnen 15 jaar), maar niet aan de nieuwe voorwaarde (5 jaar binnen 10 jaar), een basisveiligheidsopleiding volgen.
```

### flemish-vlarem-ii-1995 p-8a16eb178b88f5a202741afe (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART 5.16.9.2. (vanaf 2025-01-01)
...
```

### flemish-vlarem-ii-1995 p-6b334ae5b20e77d351934b0b (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.4.1.16. (vanaf 2025-01-01)
Met betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels :
1° de nodige maatregelen worden getroffen om het morsen van vloeistoffen en verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen;
2° de soepele slang die dient voor het bevoorraden wordt door een toestel met schroefkoppeling of een gelijkwaardig systeem met de opening van de houder of van de kanalisatie verbonden;
3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde; dit toezicht wordt zo georganiseerd dat de vuloperatie kan gecontroleerd worden en in geval van een incident onverwijld kan worden ingegrepen.
4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld en dat hoorbaar is voor de leverancier. Dit systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om aan deze bepaling te voldoen;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Dit systeem kan mechanisch of elektronisch zijn. Bij opslagplaatsen die deel uitmaken van een brandstofverdeelinstallatie voor motorvoertuigen wordt in het voormelde overvulbeveiligingssysteem voorzien
5° elke houder wordt voorzien van een mogelijkheid tot peilmeting;
6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig, bestand tegen de vloeistoffen die er verladen worden, en brandbestendig in geval van verlading van gevaarlijke vloeistoffen van groep 1 of groep 2. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:
a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is de zone rond die punten voorzien van een vaste vloeistofdichte voorziening;
d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;
e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;
f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen;
g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen, bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen van bijlage 5.17.7, die bij dit besluit is gevoegd.
Voor gevaarlijke vloeistoffen van groep 1 bevinden de standplaats van de tankwagen of -wagon en de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie zich steeds in open lucht of onder een luifel.
Onder de voormelde standplaats en zones mogen geen groeven, kruipkelders of lokalen worden ingericht. In geval van weegbruggen worden doeltreffende voorzieningen aangebracht om de verspreiding van lekken te begrenzen en om explosiegevaar te voorkomen
7° tijdens het vullen met gevaarlijke vloeistoffen van groep 1 worden maatregelen getroffen tot het afvoeren van statische elektriciteit; de elektrische verbinding tussen de tankwagen en de houder wordt tot stand gebracht alvorens de vuloperatie wordt aangevangen en mag slechts worden verbroken nadat de vulslang na het vullen is afgekoppeld;
```

### flemish-vlarem-ii-1995 p-77878aa4724510438b539c7d (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
8° afdoende maatregelen worden getroffen voor het handhaven van de opslag bij atmosferische druk; het ondergronds verluchtings- en dampterugvoerleidingwerk voldoet aan dezelfde eisen als het overige leidingwerk; het bovengronds geïnstalleerd verluchtingsleidingwerk is bovendien mechanisch voldoende sterk;
9° een houder kan niet worden gevuld met een andere vloeistof dan een vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegde deskundige is bewezen dat die houder daarvoor geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van gevaarlijke vloeistoffen van groep 2 die in klasse 3 zijn ingedeeld.
Voor vaste houders waarvoor de opslag van gevaarlijke vloeistoffen van groep 1 of groep 2 vergund is vóór 1 januari 2025, en nog altijd vergund is, zijn de strengere voorwaarden, vermeld in het eerste lid, 6°, voor de brandbestendigheid van de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie niet van toepassing. De voormelde houders blijven, zonder afbreuk te doen aan de bijzondere voorwaarden, voldoen aan de voormelde sectorale voorwaarden zoals die golden vóór 1 januari 2025.
```

### flemish-vlarem-ii-1995 p-5ef71edd6efdaf71a703d209 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.4.1.17. (vanaf 2025-01-01)
Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van in serie vervaardigde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd.
Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-d6672cf9ac46a2a5c0f41392 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART. 5.17.4.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-80a4ef91bec1c10aedb66767 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§1. Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing.
Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.17.4.2.8 en 5.17.4.2.9.
```

### flemish-vlarem-ii-1995 p-6c1a2b01b90144ea99275acf (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§2. De houders zoals vermeld in paragraaf 1 moeten uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust zijn met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan dit hoofdstuk.
```

### flemish-vlarem-ii-1995 p-149f67a94539ff1cf9090106 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART. 5.17.4.3.20. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-9f4f9d1c26069a75f657aa5c (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16. §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.17.4.3.16 en 5.17.4.3.17.
```

### flemish-vlarem-ii-1995 p-5afc6a8316345afa73777828 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-58f77494570b7ecff5f758a6 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§3. Voor houders zoals vermeld in paragraaf 1 voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5.000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectieysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders zoals vermeld in paragraaf 1 die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:
1° minder dan 5.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;
2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-c4cb2363e2a5488d89690daa (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-b060f0419df5983a00f32827 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§5. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.17.4.2.11, §2.
```

### flemish-vlarem-ii-1995 p-5d1b6525b1e1bc812229b220 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.17.4.3.19, §2.
```

### flemish-vlarem-ii-1995 p-90ed657e14799e3bee4d4026 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§6. Voor ondergrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-b44353b65dbb1b6a364c55e3 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.4.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-642a4a98d289d9215498b0fa (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§6. In tankenparken met bestaande houders zoals vermeld in paragraaf 1 die niet beschikken over een vloeistofdichte inkuiping en die gelegen zijn buiten een waterwingebied of een beschermingszone, worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.17.4.3.12.
```

### flemish-vlarem-ii-1995 p-5a4d8e12a56114b773aeb567 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§7. Voor bovengrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1.
In afwijking hiervan moeten de houders die in deze paragraaf vermeld worden en die geen deel uitmaken van een tankenpark blijven voldoen aan artikel 5.17.3.1, 5.17.3.6, 5.17.3.7 en 5.17.3.8 zoals van toepassing voor 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-c62cb2d4d53722322bac7b4d (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.4.4.1.3. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-8de4c898266316b00a8a4a4b (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-477abe92d5c5e8c01d510586 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-3db6330df5d8a3ab65656449 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging, de aard van de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | Binnen | buiten
Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2002 | 1 januari 2003
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.2.8 en 5.17.4.2.9.
In afwijking van het eerste en derde lid, worden voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, van de indelingslijst en bestemd zijn voor de verwarming van gebouwen, het algemeen onderzoek en het corrosiviteitsonderzoek of in vervanging de controlemethode zoals beschreven in artikel 5.17.4.2.8,§3, een eerste maal uitgevoerd vóór 1 augustus 2002.
```

### flemish-vlarem-ii-1995 p-c9a210e837452422877c7c3c (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op datum van inwerkingtreding van dit besluit of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid. Die houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-7e83b987aeafc0ebd7c0dbaf (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders.
```

### flemish-vlarem-ii-1995 p-86f57fe74be19f2c7f4a4ee3 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging, de aard, de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 en 2 | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2003 | 1 januari 2005
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.3.16 en 5.17.4.3.17.
In afwijking van het eerste lid, wordt voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst, het algemeen onderzoek een eerste maal uitgevoerd vóór 1 augustus 2003.
```

### flemish-vlarem-ii-1995 p-4c4f21627c46eacc47da6b28 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.4.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1c168efe819523938ba2b3a0 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-vlarem-ii-1995 p-dc4532a46ae34281904ad981 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
ART. 5.17.4.3.19. (vanaf 2026-12-06)
```

### flemish-vlarem-ii-1995 p-baad0e64b29a1faf9b81c653 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Die houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-vlarem-ii-1995 p-435c3cb5be66d57deba089f5 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§6. Voor bestaande houders voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:
1° minder dan 5000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;
2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-99891934c77ec615385ddb73 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-ca8ab011699a36bf880a2977 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§5. Met behoud van de toepassing van de bijzondere milieuvoorwaarden die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoen de bestaande houders uiterlijk op de data vermeld in onderstaande tabel aan dit hoofdstuk, met uitzondering van de voorschriften inzake:
1° de constructie en de plaatsing van de houders en van de leidingen mits evenwel voldaan is aan paragraaf 4;
2° de bouw en de vloeistofdichtheid van de inkuiping van tankenparken.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 en 2 | 1, 2, 3 | 1 augustus 1999 | 1 augustus 2001
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2004 | 1 januari 2006
```

### flemish-vlarem-ii-1995 p-7f7ede0f5794009c4d2c16de (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§6. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-547f0786e1f04932729c69b5 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§7. In afwijking van paragraaf 5 voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.17.3.6, 5.17.3.7 en 5.17.3.8, zoals van toepassing vóór 1 juni 2015.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-52813df46a95f22538307606 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op datum van inwerkingtreding van dit besluit of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid. Die houders blijven bestaande houders, ook bij hernieuwing van de milieuvergunning.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-af163b94fc50ba387ec7901b (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-beec422cc8c8786bdc58e25e (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging, de aard, de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 en 2 | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2003 | 1 januari 2005
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.3.16 en 5.17.4.3.17.
In afwijking van het eerste lid, wordt voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst, het algemeen onderzoek een eerste maal uitgevoerd vóór 1 augustus 2003.
```

### flemish-vlarem-ii-1995 p-789c88ce279f20c1e9b263e9 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9)

```text
§ 6. De kwantitatieve toestand van een grondwaterlichaam wordt bepaald door de criteria, vermeld in artikel 4 van bijlage 2.4.1.
De Vlaamse minister bevoegd voor leefmilieu stelt nadere regels vast voor de beoordeling van die criteria, zodat bepaald kan worden wanneer een grondwaterlichaam zich in een goede kwantitatieve toestand bevindt.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-97db46be26c67626b31370ac (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART. 270. (vanaf )
In artikel 5.17.3.20 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en gewijzigd bij de besluiten van de Vlaamse Regering van 7 maart 2008,17 februari 2012 en 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° in paragraaf 2 wordt het woord “indien” vervangen door het woord “nadat”;
2° in paragraaf 3 wordt het eerste lid vervangen door wat volgt:
“Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt, binnen een termijn van 36 maanden, de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.”;
3° in paragraaf 3, tweede lid, worden de woorden “en gevuld met zand, schuim of een gelijkwaardig inert materiaal” opgeheven;
4° in paragraaf 3, tweede lid, wordt de zin “Hierbij dienen de nodige maatregelen getroffen te worden voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.” vervangen door de zin “De nodige maatregelen worden getroffen voor explosiebeveiliging en de voorkoming van bodem- en grondwaterverontreiniging.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-2a14804b3619a73ff3d62660 (cited by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART. 271. (vanaf )
Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:
“Afdeling 5.17.4. Gevaarlijke vaste stoffen en vloeistoffen
Subafdeling 5.17.4.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8790c31227e274e9fea28466 (context by lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9, lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
Art. 5.17.4.1.1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen.
```

### pc124-cao-2023-06-26-training-employment p-7c4916a697ae1524159d220e (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
§ 2. Werkgevers die nog betalingen verschuldigd § 2. Les employeurs qui sont débiteurs envers
zijn aan Constructiv, met inbegrip van het stelsel Constructiv, en ce compris le régime des timbres
van de getrouwheids- en weerverletzegels, worden fidélité et intempéries, sont exclus de l'application
uitgesloten van de toepassing van deze sectorale de ce système sectoriel. Le Comité de gestion
regeling. Het in artikel 23 van de statuten van prévu à l'article 23 des statuts de Constructiv
Constructiv bedoelde Beheerscomité staat de autorise le paiement de l'intervention sectorielle
betaling van de sectorale tussenkomst toe aan aux employeurs qui, devenus débiteurs envers
werkgevers die, nadat ze bedragen verschuldigd Constructiv, ont régularisé leur situation.
waren aan Constructiv, hun situatie geregulariseerd
hebben.
Hoofdstuk 6. Gemeenschappelijke Chapitre 6. Dispositions communes
bepalingen
Artikel57. Constructiv is belast met de organisatie Article 57. Constructiv est chargé de
van en de controle op de toepassing van de door l'organisation et du contrôle de l'application des
deze titel georganiseerde opleidingsstelsels. régimes de formation organisés par ce titre.
Artikel58. Het Beheerscomité bedoeld in artikel 23 Article 58. Le Comité de gestion prévu à l'article
van de statuten van Constructiv stelt jaarlijks een 23 des statuts de Constructiv établira un rapport
evaluatieverslag op met de volgende gegevens: d'évaluation annuel qui contiendra les données
suivantes:
• de deelname van alle looncategorieën en leef- • la participation de toutes les catégories
```

### pc124-cao-2023-06-26-training-employment p-4896ce0289f032161d25194e (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
tijdscategorieën aan de opleidingen; salariales et de toutes les catégories d'âge aux
formations;
• de VCA-opleidingen; • les formations VCA;
• een actieprogramma voor het volgende jaar. • un programme d'action pour l'année suivante.
Artikel59. Indien de werkgever de kosten heeft Article 59. Si, à l'occasion de l'obtention d'un
betaald voor het behalen van een certificaat van certificat de compétences acquises ou d'une
verworven competenties of VCA-attest, dient de attestation VCA, le coût de ce certificat ou de cette
arbeider deze kosten terug te betalen indien hij attestation a été pris en charge par l'employeur,
tijdens het jaar na het behalen van het certificaat of l'ouvrier est tenu de rembourser ce coût si, dans
attest de onderneming vrijwillig verlaat of ontslagen l'année à compter à partir de l'obtention de ce
wordt wegens dringende redenen. certificat ou de cette attestation, il quitte
volontairement l'entreprise ou est licencié pour
motif grave.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 21
```

### pc124-cao-2023-06-26-training-employment p-ce8d444012dc6704ab7a7acd (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Artikel 60. Op het ogenblik dat de arbeider een Article 60. Au moment où l'ouvrier suit une
opleiding volgt, kan een scholingsbeding bij de formation, une clause d'écolage peut être ajoutée
arbeidsovereenkomst worden gevoegd overeen- au contrat de travail conformément à l'article 22bis
komstig artikel 22bis in de wet op de dans la loi du 3 juillet 1978 sur les contrats de
arbeidsovereenkomsten van 3 juli 1978. travail.
Titel IV - Aanvullende stelsels en Titre IV. Régimes et mesures
maatregelen ter bevordering van de complémentaires de promotion de
tewerkstelling l'emploi
Hoofdstuk 1. Ontwikkeling van specifieke Chapitre 1er• Développement de
opleidingsprogramma's programmes spécifiques de formation
Afdeling 1. De opleiding van ongeschoolde Section 1. Formation des travailleurs non quali-
arbeiders fiés
```

### pc124-cao-2023-06-26-training-employment p-1674c477262a19cf2ed8a9d4 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Artikel 61. Constructiv stelt specifieke Article 61. Constructiv établit des modules
opleidingsmodules op die afgestemd zijn op de spécifiques de formation adaptés aux ouvriers des
arbeiders van de in artikel 1 bedoelde entreprises visées à l'article 1er qui ne disposent
ondernemingen die geen enkele d'aucune qualification professionnelle.
beroepsbekwaamheid hebben.
Het Beheerscomité bedoeld in artikel 23 van de Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv spreekt zich uit over de statuts de Constructiv se prononce sur la nature et
aard en de duur van deze bij lid 1 bedoelde la durée des modules spécifiques visées à
specifieke modules. l'alinéa 1er.
Afdeling 2. De tewerkstellings- of opleidings- Section 2. Les primes à l'emploi ou à la forma-
premies tion
```

### pc124-cao-2023-06-26-training-employment p-1cf8d2a2b908a6fecc3002d6 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
§ 4. Het uitvoerend bureau van het regionale § 4. Le bureau exécutif de la plateforme régionale
platform van Constructiv Building on People (BOP) de Constructiv Building on People (BOP),
is paritair samengesteld uit vertegenwoordigers van composé, de manière paritaire, de représentants
de patronale en syndicale organisaties van de des organisations patronales et syndicales du
bouwsector. Het spant zich over het algemeen in secteur de la construction s'efforce de manière
om: générale:
" bouwopleidingen te bevorderen; " de promouvoir la formation dans les métiers
de la construction;
" de beroepsoriëntatie van met name de " de stimuler l'orientation professionnelle,
jongeren naar de bouwsector te stimuleren; notamment des jeunes, vers les emplois dans
le secteur de la construction;
" de bijzonderheden van de plaatselijke " d'analyser les particularités du marché local
arbeidsmarkt te analyseren en er de lessen uit du travail et d'en tirer les enseignements pour
te trekken voor de volbrenging van de l'accomplissement de l'action générale de
algemene promotieactie. promotion.
Titel VI. Slotbepalingen Titre VI. Dispositions finales
```

### pc124-cao-2023-06-26-training-employment p-1f69a1b81527a627d3ce11ab (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Artikel 82. § 1. Onder voorbehoud van artikel 1 en Article 82. § 1. Sous réserve de l'article 1er et du
van Hoofdstuk 1 van Titel III die worden Chapitre 1 du Titre III qui font l'objet de dispositions
onderworpen aan afzonderlijke bepalingen met distinctes quant à leur durée de validité, cette
betrekking tot hun geldigheidsduur, wordt deze convention collective de travail est conclue pour
collectieve arbeidsovereenkomst gesloten voor une durée déterminée. Elle entre en vigueur le 1er
bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.
2023 en verstrijkt op 31 december 2024.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 29
```

### pc124-cao-2023-06-26-training-employment p-50c3905ee5bfae91ddbb233f (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
§ 2. Artikel 1 en de bepalingen van Hoofdstuk 1 van § 2. L'article 1er et les dispositions du Chapitre 1 du
Titel III van deze overeenkomst worden voor Titre III de cette convention sont conclus pour une
onbepaalde duur afgesloten. Zij treden in werking durée indéterminée et entrent en vigueur le 1er
op 1 januari 2023. Dit onderdeel van deze janvier 2023. Cette partie de la convention peut
overeenkomst kan worden opgezegd door één der être dénoncée par chacune des parties moyennant
partijen met een opzegtermijn van zes maanden un préavis de six mois notifié par lettre
betekend bij een ter post aangetekende brief recommandée adressée au Président de la
gericht aan de Voorzitter van het Paritair Comité Commission paritaire de la construction.
voor het Bouwbedrijf.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 30
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-b36aa9abe8b2f8d01317d50b (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-0c8e2ed747542323c4706280 (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission
in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie paritaire de la construction, relative à l’organisation des régimes de
van opleidings- en tewerkstellingsstelsels. formation et d’emploi.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-3af220cdf5396c6fc0236d2c (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te L’lle-d’Yeu, 12 augustus 2024. Donné à L’lle-d’Yeu, le 12 aoù̂t 2024.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 26 juni 2023 Convention collective de travail du 26 juin 2023
Organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst Organisation des régimes de formation et d’emploi (Convention
geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)
TITEL I. — Algemene bepalingen TITRE I. — Dispositions générales
HOOFDSTUK I. — Toepassingsgebied, referenties en definities CHAPITRE Ier. — Champ d’application, références et définitions
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-29cb04cc16e9964cbf6c29ff (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 58. Het beheerscomité bedoeld in artikel 23 van de statuten van Art. 58. Le comité de gestion prévu à l’article 23 des statuts de
Constructiv stelt jaarlijks een evaluatieverslag op met de volgende Constructiv établira un rapport d’évaluation annuel qui contiendra les
gegevens : données suivantes :
- de deelname van alle looncategorieën en leeftijdscategorieën aan de - la participation de toutes les catégories salariales et de toutes les
opleidingen; catégories d’âge aux formations;
- de VCA-opleidingen; - les formations VCA;
- een actieprogramma voor het volgende jaar. - un programme d’action pour l’année suivante.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-c2b02aba753f12e84d37f0ee (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 59. Indien de werkgever de kosten heeft betaald voor het Art. 59. Si, à l’occasion de l’obtention d’un certificat de compétences
behalen van een certificaat van verworven competenties of VCA-attest, acquises ou d’une attestation VCA, le coût de ce certificat ou de cette
dient de arbeider deze kosten terug te betalen indien hij tijdens het jaar attestation a été pris en charge par l’employeur, l’ouvrier est tenu de
na het behalen van het certificaat of attest de onderneming vrijwillig rembourser ce coût si, dans l’année à compter à partir de l’obtention de
verlaat of ontslagen wordt wegens dringende redenen. ce certificat ou de cette attestation, il quitte volontairement l’entreprise
ou est licencié pour motif grave.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-68b43383ad0fca03262c0083 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 60. Op het ogenblik dat de arbeider een opleiding volgt, kan Art. 60. Au moment où l’ouvrier suit une formation, une clause
een scholingsbeding bij de arbeidsovereenkomst worden gevoegd d’écolage peut être ajoutée au contrat de travail conformément à
overeenkomstig artikel 22bis in de wet op de arbeidsovereenkomsten l’article 22bis dans la loi du 3 juillet 1978 sur les contrats de travail.
van 3 juli 1978.
TITEL IV. — Aanvullende stelsels en maatregelen ter bevordering TITRE IV. — Régimes et mesures complémentaires de promotion
van de tewerkstelling de l’emploi
HOOFDSTUK I. — Ontwikkeling van specifieke opleidingsprogramma’s CHAPITRE Ier. — Développement de programmes spécifiques de formation
Afdeling 1. — De opleiding van ongeschoolde arbeiders Section 1re. — Formation des travailleurs non qualifiés
```

### employment-contracts-act-1978 p-a851ebcda6c7c46f0e521e57 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 22. De werkgever is aansprakelijk voor het gebrekkig werk, te wijten aan de slechte hoedanigheid van de door hem geleverde grondstoffen, gegevens, gereedschappen of apparatuur.
```

### employment-contracts-act-1978 p-038e741e60ed092ad4665868 (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 22bis.<Ingevoegd bij W 2006-12-27/32, art. 179; Inwerkingtreding : 07-01-2007> � 1. Onder scholingsbeding wordt verstaan het beding waarbij de werknemer, die gedurende de uitvoering van zijn arbeidsovereenkomst een vorming volgt op kosten van de werkgever, zich ertoe verbindt om aan deze laatste een gedeelte van de vormingskosten terug te betalen ingeval hij de onderneming verlaat voor het einde van de overeengekomen periode.
Bij collectieve arbeidsovereenkomst gesloten in het bevoegde paritair comit� en algemeen verbindend verklaard door de Koning kunnen bepaalde categorie�n van werknemers en/of vormingen worden uitgesloten van de toepassing van het scholingsbeding.
� 2. Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt.
Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur.
� 3. Het geschrift moet het volgende bevatten :
1� een omschrijving van de overeengekomen vorming, de duur van de vorming en de plaats waar de vorming zal doorgaan;
2� de kost van deze vorming of in het geval waarin de kost niet kan worden bepaald in zijn geheel, de kostenelementen die toelaten om de waarde te schatten van de vorming; de vergoeding verschuldigd aan de werknemer in het kader van de uitvoering van de arbeidsovereenkomst evenals verplaatsings- of verblijfskosten kunnen geen onderdeel vormen van de vormingskost;
3� de begindatum en de geldingsduur van het scholingsbeding vastgesteld overeenkomstig paragraaf 5. Indien de vorming aanleiding geeft tot het afleveren van een attest, valt de begindatum van de gelding van het scholingsbeding samen met de aflevering daarvan;
4� het terug te betalen bedrag van een gedeelte van de scholingskosten dat ten laste is genomen door de werkgever met betrekking tot dewelke de werknemer zich ertoe verbindt deze te betalen na afloop van de vorming, dit bedrag wordt op degressieve wijze uitgedrukt in functie van de geldingsduur van het scholingsbeding; dit bedrag mag niet hoger liggen dan de grenzen vastgesteld door paragraaf 5.
De Koning kan, op voorstel van het bevoegde paritair orgaan, voormelde bepalingen wijzigen of vervolledigen.
� 4. Het scholingsbeding wordt geacht onbestaande te zijn :
- wanneer het jaarloon 16 100 euro niet overschrijdt;
- wanneer het niet gaat om een specifieke vorming die toelaat om nieuwe professionele competenties te verwerven die desgevallend ook buiten de onderneming kunnen gevaloriseerd worden;
[3 - wanneer de aan de werknemer gegeven vorming voortvloeit uit een wettelijke of reglementaire bepaling om het beroep waarvoor de werknemer werd aangeworven uit te oefenen;
- wanneer de vorming geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen, zoals vastgesteld, voor de werknemers van [5 18 jaar of meer]5, bij collectieve arbeidsovereenkomst gesloten door de Nationale Arbeidsraad.]3
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.580 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 29.729 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.327 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.535 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 31.467 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
```

### employment-contracts-act-1978 p-a31121073cf382246b87969b (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
� 5. De geldingsduur van het scholingsbeding mag niet meer dan drie jaar bedragen en moet worden vastgesteld rekening houdend met de kost en de duur van de vorming.
Het bedrag van terugbetaling verschuldigd door de werknemer ingeval de duur overeengekomen in het scholingsbeding niet wordt gerespecteerd mag niet meer bedragen dan :
- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;
- 50 % van de vormingskost ingeval van vertrek van de werknemer tussen 1/3 en uiterlijk 2/3 van de overeengekomen periode;
- 20 % van de vormingskost ingeval van vertrek van de werknemer na 2/3 van de overeengekomen periode.
In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen.
� 6. Het scholingsbeding heeft geen uitwerking wanneer een einde wordt gesteld aan de overeenkomst, hetzij [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden.
Het scholingsbeding heeft geen uitwerking wanneer de arbeidsovereenkomst wordt be�indigd in het kader van een herstructurering zoals bedoeld door de wet van 23 december 2005 betreffende het generatiepact en zijn uitvoeringsbesluiten.
� 7. De werknemer blijft de bezitter van zijn diploma's of certificaten en moet beschikken over het origineel of een door de opleidingsinstantie gewaarmerkt afschrift of het scholingsbeding al dan niet uitwerking heeft.
[2 � 8. [4 De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten. De plaats van tewerkstelling bepaalt welke van deze lijsten van toepassing is.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, een lijst opmaken die afwijkt van de lijsten zoals vermeld in het eerste lid.]2
[6 � 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.]6
----------
(1)<W 2013-12-26/08, art. 13, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-10-14/15, art. 2, 091; Inwerkingtreding : 10-11-2018>
(3)<W 2019-04-07/06, art. 13, 094; Inwerkingtreding : 29-04-2019>
```

### employment-contracts-act-1978 p-94cb15ee6fa1a523e8d43bef (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
(4)<W 2019-04-07/06, art. 14, 094; Inwerkingtreding : 29-04-2019>
(5)<W 2022-05-08/02, art. 17, 103; Inwerkingtreding : 01-04-2022; Opheffing : 30-06-2022>
(6)<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-445f55e2ce3e3b5f034c665d (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 5bis. <Ingevoegd bij W 1993-06-10/32, art. 13, 029; Inwerkingtreding : 10-07-1993> Bijkomende dienstprestaties die in uitvoering van een aannemingsovereenkomst worden uitgevoerd, worden geacht te zijn uitgevoerd op basis van een arbeidsovereenkomst zonder dat het bewijs van het tegendeel kan worden geleverd, wanneer diegene die de diensten uitvoert en diegene voor wie hij die uitvoert, verbonden zijn door een arbeidsovereenkomst voor het uitvoeren van gelijkaardige prestaties.
```

### employment-contracts-act-1978 p-46aa00c0ca055ed8df1ce0d9 (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 6. Alle met de bepalingen van deze wet en van haar uitvoeringsbesluiten strijdige bedingen zijn nietig voor zover zij ertoe strekken de rechten van de werknemer in te korten of zijn verplichtingen te verzwaren.
```

### employment-contracts-act-1978 p-ce2dd41a05b3df89c035d6bb (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 7. De arbeidsovereenkomst wordt gesloten hetzij voor een bepaalde tijd of voor een duidelijk omschreven werk, hetzij voor onbepaalde tijd.
Zij kan nooit voor het leven worden gesloten.
```

### collective-agreements-act-1968 p-3c6444b488166fbcc6140a58 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 50/2.
<Opgeheven bij W 2013-07-12/05, art. 3, 027; Inwerkingtreding : 01-07-2013>
HOOFDSTUK IV. _ BRONNEN VAN DE VERBINTENISSEN IN DE ARBEIDSBETREKKINGEN TUSSEN WERKGEVERS EN WERKNEMERS.
```

### collective-agreements-act-1968 p-920f95048c6992602c4a3b16 (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 51. De hiërarchie van de bronnen der verbintenissen in de arbeidsbetrekkingen tussen werkgevers en werknemers is als volgt vastgesteld :
1. de dwingende bepalingen van de wet;
2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
3. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomsten, wanneer de werkgever de overeenkomst ondertekend heeft of aangesloten is bij een organisatie die deze overeenkomsten heeft ondertekend, in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
d) de overeenkomsten gesloten buiten een paritair orgaan;
4. de geschreven individuele overeenkomst;
5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend, behoort tot het ressort van het paritair orgaan waarin de overeenkomst is gesloten;
6. het arbeidsreglement;
7. de aanvullende bepalingen van de wet;
8. de mondelinge individuele overeenkomst;
9. het gebruik.
```

### collective-agreements-act-1968 p-2f84901b25f47bcff4ec264d (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 51/1. [1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° Paritair comité: paritair comité of paritair subcomité:
2° Het oude paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren voor deze wijzigingen;
3° Het nieuwe paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren na deze wijzigingen;
§ 2. Wanneer de Koning de werkingssfeer van een paritair comité wijzigt of opheft of een paritair comité opricht op basis van de artikelen 35 tot 37, bepaalt hij, op eenparig advies van het oude paritair comité, de koninklijke besluiten inzake de loon- of arbeidsvoorwaarden in de schoot van het oude paritair comité, die van toepassing blijven na deze wijzigingen, alsook de werkgevers en werknemers die aan deze besluiten zijn onderworpen;
§ 3. Bij gebreke aan een eenparig advies van het oude paritair comité, uitgebracht vóór de inwerkingtreding van het op basis van de artikelen 35 tot 37 aangenomen koninklijk besluit, blijven de van het oude naar het nieuwe paritair comité overgegane werkgevers en werknemers onderworpen aan de op basis van de arbeidswetgeving aangenomen koninklijke besluiten tot vaststelling van loon- en arbeidsvoorwaarden binnen het oude paritair comité die op het ogenblik van de overgang op hen van toepassing zijn, totdat deze besluiten worden opgeheven of gewijzigd.]1
----------
(1)<Ingevoegd bij W 2022-12-26/27, art. 5, 034; Inwerkingtreding : 01-01-2023>
HOOFDSTUK V. _ TOEZICHT EN STRAFBEPALINGEN.
AFDELING I. _ TOEZICHT.
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-e18c42587ddaa2f9ade6ebe8 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 4. § 1. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt in hoofdstuk III (De regeling van de winteropleidingen) van titel III (Opleidings- en tewerkstellingsregelingen voor arbeiders) een artikel 42/1 toegevoegd dat als volgt luidt :
"Art. 42/1. Het Beheerscomité Building on People, bedoeld in artikel 23 van de statuten van Constructiv, is belast met de regelmatige monitoring van de winteropleidingen en met de kwaliteitscontrole van deze winteropleidingen. Binnen drie maanden na afloop van de toepassingsperiode van de winteropleidingen wordt verslag uitgebracht aan het voormelde Beheerscomité over de evolutie van het gebruik, de inhouden en de kwaliteit, de verhouding tot de andere opleidingsstelsels van deze winteropleidingen.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-6e3e2857f626a447929f0a1b (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
§ 2. In de voormelde collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels, wordt artikel 82, § 1, vervangen door de volgende bepaling :
"Onder voorbehoud van artikel 1 en van hoofdstuk I van titel III die worden onderworpen aan afzonderlijke bepalingen met betrekking tot hun geldigheidsduur, wordt deze collectieve arbeidsovereenkomst gesloten voor bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c54ba54530c301a1630269e6 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 5. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 5 vervangen door de volgende bepaling :
"Art. 5. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### work-transparency-directive-transposition-act-2022-10-07 p-d3499167eab41b78da56f173 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 20. De werkgever kan zijn werknemer niet verbieden om buiten zijn werkrooster te werken voor een of meerdere andere werkgevers of hem om die reden te onderwerpen aan een nadelige behandeling, behalve indien dit wettelijk is toegelaten.
Afdeling 3. - Verplichte opleidingen
```

### work-transparency-directive-transposition-act-2022-10-07 p-5586e368a5e669841a6ef211 (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 21. De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
De tijd gedurende dewelke de werknemer de opleiding volgt bedoeld in het eerste lid moet worden beschouwd als arbeidstijd.
De opleidingen bedoeld in het eerste lid vinden plaats tijdens de werkuren, tenzij kan worden aangetoond dat het organiseren ervan tijdens de werkuren onmogelijk is.
```

### work-transparency-directive-transposition-act-2022-10-07 p-b81dc7cad52b4da4f61a9c44 (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 22. Artikel 22bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 27 december 2006 en laatstelijk gewijzigd bij de wet van 8 mei 2022, wordt aangevuld met een paragraaf 9, luidende:
" § 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.".
Afdeling 4. - Overgang naar een andere vorm van werk
```

### work-transparency-directive-transposition-act-2022-10-07 p-79b24d63b2aa0329459d6b05 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 23. De werknemer met tenminste zes maanden anciënniteit bij dezelfde werkgever kan op schriftelijke of elektronische wijze verzoeken om een vorm van werk met meer voorspelbare en zekere arbeidsvoorwaarden. In zijn verzoek verduidelijkt de werknemer op precieze wijze de vorm van werk met meer voorspelbare en zekere arbeidsvoorwaarden die hij beoogt.
Onder anciënniteit wordt verstaan de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming.
In geval van opeenvolgende arbeidsovereenkomsten van bepaalde tijd of vervangingsovereenkomsten bij dezelfde werkgever, worden de periodes van onderbreking tussen twee arbeidsovereenkomsten, die niet toe te schrijven zijn aan de werknemer, geneutraliseerd voor de berekening van de termijn van zes maanden bedoeld in het eerste lid.
De werkgever kan de opeenvolging van de arbeidsovereenkomsten van bepaalde tijd of vervangingsovereenkomsten niet wederrechtelijk onderbreken met het oog op het vertragen van de verwerving van de anciënniteit van zes maanden. Voor de toepassing van deze bepaling wordt onder het wederrechtelijk onderbreken verstaan, de onderbreking die de werkgever tussen de arbeidsovereenkomsten bedoeld in het derde lid inlast met als enige doel om de opbouw van de anciënniteit van zes maanden te vertragen.
Voor de toepassing van dit artikel wordt de gebruiker van een uitzendkracht gelijkgesteld met de werkgever.
Bij zijn aanvraag moet de werknemer vermelden dat hij zich steunt op dit artikel.
De werkgever moet het verzoek, bedoeld in het eerste lid, gemotiveerd beantwoorden op schriftelijke of elektronische wijze binnen een termijn van een maand te rekenen vanaf de datum van ontvangst van het verzoek.
In afwijking van het zevende lid beschikken de werkgevers die minder dan twintig werknemers tewerkstellen over een termijn van twee maanden vanaf de datum van ontvangst van het verzoek om de werknemer te antwoorden.
Het verzoek bedoeld in het eerste lid kan slechts eenmaal per periode van twaalf maanden door de werknemer worden verricht.
De werknemer kan slechts gebruik maken van het recht bedoeld in het eerste lid voor het doel waarvoor het is ingesteld. Hij moet zich onthouden van elk wederrechtelijk gebruik ervan.
Afdeling 5. - Maximale duur van de proeftijden
```

### pc124-cao-2022-05-12-basic-safety p-0fa0685116ca1e8053f0f133 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
veiligheidscoördinator verplicht is sécurité est obligatoire
```

### pc124-cao-2022-05-12-basic-safety p-ad9afc4f96ab8250a964f87c (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Artikel 4. Overeenkomstig de bepalingen die staan Article 4. Conformément aux dispositions prévues
in de Codex Welzijn op het werk en het koninklijk par le Code du bien-être au travail et l'arrêté royal
besluit van 25 januari 2001 betreffende de tijdelijke du 25 janvier 2001 sur les chantiers temporaires et
en mobiele bouwplaatsen moeten op mobile, sur les chantiers où un coordinateur de
bouwplaatsen waar een veiligheidscoördinator sécurité est obligatoire, les ouvriers des
verplicht is alle arbeiders van de bedrijven bedoeld entreprises visées à l'article 1er de cette convention
bij artikel 1 van deze collectieve collective doivent avoir suivi une formation de base
arbeidsovereenkomst een basisopleiding VCA of VCA ou une formation équivalente répondant aux
een gelijkwaardige opleiding gevolgd hebben die conditions fixées par l'article 3 de cette convention
voldoet aan de voorwaarden gesteld bij artikel 3 dans un centre de formation agréé par le Comité
van deze overeenkomst in een opleidingscentrum de gestion visé à l'article 23 des statuts de
dat erkend is door het Beheerscomité bedoeld bij Constructiv.
```

### pc124-cao-2022-05-12-basic-safety p-a6fae2eced797018dbc5cbf3 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
artikel 23 van de statuten van Constructiv.
Afdeling 3. Andere bouwplaatsen waarvoor een Section 3. Autres chantiers pour lesquels un
veiligheidscoördinator nÎet verplicht is coordinateur de sécurité n'est pas obligatoire
```

### economic-law-code-2013 p-05bc11984b259793d642925f (context by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
Art. VI.69. [1 � 1. Voor het verstrijken van de herroepingstermijn stelt de consument de onderneming op de hoogte van zijn beslissing de overeenkomst te herroepen. Daartoe kan de consument :
1� gebruikmaken van het modelformulier voor herroeping opgenomen in bijlage 2 bij dit boek, of
2� een andere ondubbelzinnige verklaring afgeven waarin hij verklaart de overeenkomst te herroepen.
� 2. De consument heeft zijn herroepingsrecht binnen de in artikel VI.67, � 2, en artikel VI.68, bedoelde herroepingstermijn uitgeoefend indien de consument de mededeling betreffende de uitoefening van het herroepingsrecht verzendt voordat deze termijn is verstreken.
� 3. De onderneming kan, naast de in paragraaf 1 bedoelde mogelijkheden, de consument de mogelijkheid bieden om het modelformulier voor herroeping opgenomen in bijlage 2 bij dit boek, of een andere ondubbelzinnige verklaring op de website van de onderneming elektronisch in te vullen en toe te zenden. In deze gevallen deelt de onderneming de consument onverwijld en op een duurzame gegevensdrager de bevestiging van de ontvangst van de herroeping mee.
� 4. De bewijslast ten aanzien van de uitoefening van het herroepingsrecht overeenkomstig dit artikel ligt bij de consument.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-726448d68da9af4d4b143b3c (cited by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
Art. VI.70.[1 � 1. De onderneming vergoedt alle van de consument ontvangen betalingen, inclusief, desgevallend, de leveringskosten, onverwijld en in elk geval veertien dagen na de dag waarop ze wordt ge�nformeerd van de beslissing van de consument om de overeenkomst overeenkomstig artikel VI.69 te herroepen.
De onderneming verricht de terugbetaling als bedoeld in het eerste lid onder gebruikmaking van hetzelfde betaalmiddel als hetgeen door de consument tijdens de oorspronkelijke transactie werd gebruikt, tenzij de consument uitdrukkelijk met een ander betaalmiddel heeft ingestemd en met dien verstande dat de consument als gevolg van zulke terugbetaling geen kosten mag hebben.
� 2. Onverminderd paragraaf 1 wordt van de onderneming niet verlangd de bijkomende kosten terug te betalen, als de consument uitdrukkelijk voor een andere wijze van levering dan de door de onderneming geboden goedkoopste standaardlevering heeft gekozen.
� 3. Behoudens wanneer de onderneming heeft aangeboden zelf de goederen af te halen, mag de onderneming, voor wat betreft verkoopovereenkomsten, wachten met de terugbetaling totdat hij alle goederen heeft teruggekregen, of totdat de consument heeft aangetoond dat hij de goederen heeft teruggezonden, naar gelang welk tijdstip eerst valt.]1
[2 � 4. Met betrekking tot de persoonsgegevens van de consument voldoet de onderneming aan de verplichtingen uit hoofde van Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG.
� 5. De onderneming ziet af van het gebruik van andere inhoud dan persoonsgegevens die is verstrekt of gecre�erd door de consument bij het gebruik van de door de onderneming geleverde digitale inhoud of digitale dienst, behalve wanneer die inhoud:
1� geen nut heeft buiten de context van de door de onderneming geleverde digitale inhoud of digitale dienst;
2� enkel verband houdt met de activiteit van de consument bij het gebruik van de door de onderneming geleverde digitale inhoud of digitale dienst;
3� door de onderneming met andere gegevens is samengevoegd en niet of alleen met bovenmatige inspanningen kan worden ontvlochten; of
4� door de consument en anderen gezamenlijk is gegenereerd, en andere consumenten die inhoud kunnen blijven gebruiken.
� 6. Behalve in de in paragraaf 5, 1�, 2� of 3� bedoelde situaties maakt de onderneming op verzoek van de consument alle andere inhoud dan persoonsgegevens beschikbaar die was verstrekt of gecre�erd door de consument bij het gebruik van de door de onderneming geleverde digitale inhoud of digitale dienst.
� 7. De consument heeft het recht die digitale inhoud kosteloos, binnen een redelijke termijn, en in een gangbaar en machinaal leesbaar gegevensformaat op te vragen, zonder belemmeringen van de onderneming.
� 8. In geval van herroeping van de overeenkomst kan de onderneming elk verder gebruik van de digitale inhoud of de digitale dienst door de consument beletten, met name door de digitale inhoud of digitale dienst ontoegankelijk te maken voor de consument of door het gebruikersaccount van de consument onbruikbaar te maken, onverminderd paragraaf 6.]2
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-05-08/01, art. 26, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-92adad804eed7cc165cff70c (cited by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
Art. VI.71.[1 � 1. Onverwijld en in elk geval binnen 14 dagen na de dag waarop hij zijn beslissing om de overeenkomst te herroepen overeenkomstig artikel VI.69 aan de onderneming heeft meegedeeld, zendt de consument de goederen terug of overhandigt die aan de onderneming of aan een persoon die door de onderneming gemachtigd is om de goederen in ontvangst te nemen, tenzij de onderneming aangeboden heeft de goederen zelf af te halen. De termijn is in acht genomen wanneer de consument de goederen terugstuurt voordat de termijn van 14 dagen is verstreken.
De consument draagt alleen de directe kosten van het terugzenden van de goederen, tenzij de onderneming ermee instemt deze kosten te dragen of de onderneming heeft nagelaten de consument mee te delen dat deze laatste de kosten moet dragen.
Wat buiten verkoopruimten gesloten overeenkomsten betreft, haalt de onderneming, indien de goederen bij de consument thuis zijn geleverd bij het sluiten van de overeenkomst, deze op eigen kosten af indien de goederen door hun aard niet per gewone post kunnen worden teruggezonden.
� 2. De consument is alleen aansprakelijk voor de waardevermindering van de goederen die het gevolg is van het behandelen van de goederen dat verder gaat dan nodig was om de aard, de kenmerken en de werking van de goederen vast te stellen. De consument is in geen geval aansprakelijk voor waardevermindering van de goederen wanneer de onderneming heeft nagelaten om overeenkomstig artikel VI.64, � 1, 7�, informatie over het herroepingsrecht te verstrekken.
� 3. Indien een consument het herroepingsrecht uitoefent nadat hij een uitdrukkelijk verzoek overeenkomstig artikel VI.65, � 2, tweede lid, heeft gedaan, betaalt de consument de onderneming een bedrag dat evenredig is aan hetgeen reeds is geleverd op het moment dat de consument de onderneming ervan in kennis heeft gesteld dat hij zijn herroepingsrecht uitoefent, vergeleken met de volledige uitoefening van de overeenkomst. Het evenredige bedrag dat de consument aan de onderneming moet betalen wordt berekend op grondslag van de totale prijs zoals vastgelegd in de overeenkomst. Als de totale prijs excessief is, wordt het evenredige bedrag berekend op grondslag van de marktwaarde van het geleverde.
� 4. De consument draagt geen kosten voor :
1� de uitvoering van diensten, of de levering van water, gas of elektriciteit, wanneer deze niet in beperkte volumes of in een bepaalde hoeveelheid gereed voor verkoop zijn gemaakt, of van stadsverwarming, die geheel of ten dele tijdens de herroepingstermijn zijn verleend, indien :
a) de onderneming heeft nagelaten de informatie overeenkomstig artikel VI.64, � 1, 7� en 9� te verstrekken, of
b) de consument er niet uitdrukkelijk om heeft verzocht met de uitvoering van de dienst te beginnen tijdens de herroepingstermijn overeenkomstig artikel VI.65, � 2, tweede lid, of
2� de volledige of gedeeltelijke levering van digitale inhoud die niet op een materi�le drager is geleverd, indien :
a) de consument er van te voren niet uitdrukkelijk mee heeft ingestemd dat de uitvoering kan beginnen v��r het einde van de in artikel VI.67 bedoelde periode van 14 dagen,
b) de consument niet heeft erkend zijn recht op herroeping te verliezen bij het verlenen van zijn toestemming, of
c) de onderneming heeft niet voldaan aan de verplichtingen van artikel VI.65, � 2.
� 5. Tenzij anders bepaald in artikel VI.70, � 2, en in dit artikel, kan de consument in geen enkel opzicht aansprakelijk worden gesteld ingevolge de uitoefening van zijn herroepingsrecht.]1
[2 � 6. In het geval van herroeping van de overeenkomst onthoudt de consument zich van het gebruik van de digitale inhoud of de digitale dienst, en van de terbeschikkingstelling daarvan aan derden.]2
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-05-08/01, art. 27, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-9705091efaebe8b9f3f9b9b6 (cited by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
Art. VI.72.[1 � 1. De uitoefening van het herroepingsrecht be�indigt de verplichting voor de partijen om :
1� de buiten verkoopruimten gesloten overeenkomst uit te voeren, of
2� de buiten verkoopruimte overeenkomst te sluiten, in het geval de consument een aanbod heeft gedaan.
� 2. Onverminderd [2 artikel VII.92]2, stelt de uitoefening door de consument van zijn herroepingsrecht voor een buiten verkoopruimten gesloten overeenkomst overeenkomstig de artikelen VI.67 tot en met VI.71, automatisch een einde aan elke aanvullende overeenkomst, zonder kosten voor de consument, behoudens de kosten bedoeld in artikel VI.70, � 2 en artikel VI.71.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2018-07-30/47, art. 7, 065; Inwerkingtreding : 15-09-2018>
```

### economic-law-code-2013 p-8e598df035314ef254f43f61 (cited by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
Art. VI.73.[1 De consument kan het herroepingsrecht waarin artikel VI.67 voorziet niet uitoefenen voor :
1� [3 dienstenovereenkomsten na volledige uitvoering van de dienst maar, als de overeenkomst voor de consument een betalingsverplichting inhoudt, enkel als de uitvoering is begonnen met de voorafgaande uitdrukkelijke toestemming van de consument, en mits de consument heeft erkend dat hij zijn herroepingsrecht verliest zodra de onderneming de overeenkomst volledig heeft uitgevoerd;]3
2� de levering of verstrekking van goederen of diensten waarvan de prijs gebonden is aan schommelingen op de financi�le markt waarop de onderneming geen invloed heeft en die zich binnen de herroepingstermijn kunnen voordoen;
3� de levering van volgens specificaties van de consument vervaardigde goederen, of die duidelijk voor een specifieke persoon bestemd zijn;
4� de levering van goederen die snel bederven of met een beperkte houdbaarheid;
5� de levering van verzegelde goederen die niet geschikt zijn om te worden teruggezonden om redenen van gezondheidsbescherming of hygi�ne en waarvan de verzegeling na de levering is verbroken;
6� de levering van goederen die na levering door hun aard onherroepelijk vermengd zijn met andere producten;
7� de levering van alcoholische dranken waarvan de prijs is overeengekomen bij de sluiting van de verkoopovereenkomst, maar waarvan de levering slechts kan plaatsvinden na 30 dagen, en waarvan de werkelijke waarde afhankelijk is van schommelingen van de markt waarop de onderneming geen invloed heeft;
8� overeenkomsten waarbij de consument de onderneming specifiek verzocht heeft hem te bezoeken om daar dringende herstellingen of onderhoud te verrichten; wanneer echter de onderneming bij een dergelijk bezoek aanvullende diensten verleent waar de consument niet expliciet om heeft gevraagd, of andere goederen levert dan vervangstukken die noodzakelijk gebruikt worden om het onderhoud of de herstellingen uit te voeren, is het herroepingsrecht op die aanvullende diensten of goederen van toepassing;
9� de levering van verzegelde audio- en verzegelde video-opnamen en verzegelde computerprogrammatuur waarvan de verzegeling na levering is verbroken;
10� de levering van kranten, tijdschriften of magazines, met uitzondering van overeenkomsten voor een abonnement op dergelijke publicaties;
11� overeenkomsten die zijn gesloten tijdens een openbare veiling;
12� de terbeschikkingstelling van accommodatie anders dan voor woondoeleinden, [2 vervoer]2, autoverhuurdiensten, catering en diensten met betrekking tot vrijetijdsbesteding, indien in de overeenkomsten een bepaalde datum of periode van uitvoering is voorzien;
13� [3 overeenkomsten voor de levering van digitale inhoud die niet op een materi�le drager is geleverd, als de uitvoering is begonnen en, ingeval de overeenkomst voor de consument een betalingsverplichting inhoudt, wanneer:
a) de consument vooraf uitdrukkelijk heeft ingestemd met de aanvang van de uitvoering tijdens de herroepingstermijn;
b) de consument heeft erkend dat hij daarmee zijn herroepingsrecht verliest; en
c) de onderneming bevestiging heeft verstrekt overeenkomstig artikel VI.65, � 2;]3
14� de overeenkomsten betreffende de constructie van nieuwe gebouwen en de ingrijpende verbouwing van bestaande gebouwen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-1573eae39ef6933e42bf803b (context by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
[3 20� indien van toepassing, dat de prijs is gepersonaliseerd op basis van geautomatiseerde besluitvorming;]3
[4 21� indien de producent een commerci�le levensduurgarantie van meer dan twee jaar die het gehele goed dekt, zonder extra kosten aan de consument aanbiedt en deze informatie ter beschikking stelt van de onderneming, de informatie dat dat goed onder een dergelijke garantie valt, de duur daarvan en een herinnering aan het bestaan van de wettelijke conformiteitsgarantie, die op een in het oog springende manier worden verstrekt met behulp van het in paragraaf 1/1 bedoelde geharmoniseerde etiket;
22� voor goederen met digitale elementen, voor digitale inhoud en voor digitale diensten, wanneer de informatie door de producent of de aanbieder ter beschikking is gesteld van de onderneming, de minimumperiode, uitgedrukt als een tijdsduur of onder verwijzing naar een datum, waarin de producent of de aanbieder software-updates ter beschikking stelt;
23� desgevallend, de repareerbaarheidsscore voor de goederen;
24� indien de bepaling onder 23� niet van toepassing is en mits de producent de informatie ter beschikking stelt van de onderneming, informatie over de beschikbaarheid en de geraamde kostprijs van en de procedure voor het bestellen van reserveonderdelen die noodzakelijk zijn om de goederen conform te houden, over de beschikbaarheid van reparatie- en onderhoudsinstructies en over reparatiebeperkingen.]4
[4 � 1/1. De vorm en de inhoud van de in paragraaf 1, 11�, bedoelde geharmoniseerde kennisgeving en van het in paragraaf 1, 21�, bedoelde geharmoniseerde etiket zijn identiek aan de vorm en de inhoud bepaald in de Uitvoeringsverordening (EU) 2025/1960 van de Commissie van 25 september 2025 betreffende het ontwerp en de inhoud van de geharmoniseerde kennisgeving over de wettelijke conformiteitsgarantie en van het geharmoniseerde etiket voor de commerci�le levensduurgarantie.]4
� 2. Bij een openbare veiling, kan de in paragraaf 1, onder 2�, 3� en 4�, bedoelde informatie vervangen worden door de overeenkomstige gegevens van de ministeri�le ambtenaar die belast is met de openbare verkoopverrichtingen.
� 3. De in paragraaf 1, onder 7�, 8� en 9�, bedoelde informatie kan worden verstrekt door middel van de modelinstructies voor herroeping vermeld in het model opgenomen als bijlage 1 bij dit boek. De onderneming die deze instructies correct ingevuld aan de consument heeft verstrekt, heeft voldaan aan de informatievoorschriften vastgelegd in paragraaf 1, onder 7�, 8� en 9�.
� 4. De in paragraaf 1 bedoelde informatie vormt een integraal onderdeel van de buiten verkoopruimten gesloten overeenkomst en wordt niet gewijzigd, tenzij de partijen bij de overeenkomst uitdrukkelijk anders overeenkomen.
� 5. Indien de onderneming niet voldaan heeft aan de informatievoorschriften betreffende extra lasten en andere kosten zoals bedoeld in paragraaf 1, 5�, of betreffende de kosten van het terugzenden van de goederen zoals bedoeld in paragraaf 1, 8�, draagt de consument deze lasten of kosten niet.
� 6. De bewijslast voor de naleving van de in dit artikel neergelegde informatievoorschriften ligt bij de onderneming.
� 7. De Koning kan, wat de overeenkomsten betreft waarbij de consument uitdrukkelijk om de diensten bij de onderneming heeft verzocht met het oog op het verrichten van herstellings- of onderhoudswerken, waarvoor de onderneming en de consument hun contractuele verplichtingen onmiddellijk nakomen en het door de consument te betalen bedrag niet meer dan 200 euro bedraagt, vrijstellingen vaststellen op de in paragraaf 1 bedoelde informatieverplichting.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-03-20/05, art. 14, 106; Inwerkingtreding : 01-06-2022>
(3)<W 2022-05-08/01, art. 23, 107; Inwerkingtreding : 28-05-2022>
(4)<W 2026-07-22/06, art. 10, 148; Inwerkingtreding : 27-09-2026>
```

### economic-law-code-2013 p-19a6cad51a92b5b1c757de61 (cited by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
Art. VI.65.[1 � 1. De onderneming verstrekt de in artikel VI.64, � 1, genoemde informatie aan de consument op papier of, indien de consument hiermee instemt, op een andere duurzame gegevensdrager. Die informatie wordt verstrekt in een leesbare vorm en in een duidelijke en begrijpelijke taal.
� 2. De onderneming verstrekt de consument een kopie van de ondertekende overeenkomst of de bevestiging van de overeenkomst op papier of, indien de consument hiermee instemt, op een andere duurzame gegevensdrager, desgevallend met inbegrip van de bevestiging van de uitdrukkelijke voorafgaande toestemming en de erkenning van de consument overeenkomstig artikel VI.73, 13�.
[2 Wanneer de consument wenst dat de verrichting van diensten of de levering van water, gas of elektriciteit, die niet zijn gereed voor verkoop gemaakt in een beperkt volume of in een bepaalde hoeveelheid, of van stadsverwarming aanvangt tijdens de in artikel VI.67, � 2 bedoelde herroepingstermijn, en de overeenkomst voor de consument een betalingsverplichting inhoudt, vereist de onderneming dat de consument daar uitdrukkelijk om verzoekt op een duurzame gegevensdrager en verzoekt de onderneming de consument ook te erkennen dat hij, zodra de overeenkomst volledig is uitgevoerd door de onderneming, niet meer over een herroepingsrecht zal beschikken.]2]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-05-08/01, art. 24, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-eb21379f0360e6394b80a747 (context by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
Art. VI.66.[4 � 1.]4 [1 Vallen niet onder de toepassing van dit hoofdstuk:
1� de verkopen van voedingsmiddelen, dranken of andere goederen die bestemd zijn voor dagelijkse huishoudelijke consumptie en die fysiek door een onderneming op basis van frequente en regelmatige rondes bij de woon- of verblijfplaats, dan wel arbeidsplaats van de consument worden afgeleverd;
2� de verzekeringsovereenkomsten;
3� de verkopen georganiseerd in het raam van manifestaties zonder handelskarakter en met een uitsluitend menslievend doel, onder de voorwaarden bepaald in uitvoering van de wet van 25 juni 1993 betreffende de uitoefening van ambulante activiteiten en de organisatie van openbare markten, en voor zover de verkoopsom 50 euro niet overschrijdt. De Koning kan dit bedrag aanpassen voor zover het 50 euro niet overschrijdt;
4� [3 de kredietovereenkomsten, onderworpen aan boek VII van dit wetboek.]3]1
[4 � 2. In het kader van ongevraagde bezoeken door een onderneming bij de consument thuis of van excursies die worden georganiseerd door een onderneming met als doel of gevolg producten te promoten bij of te verkopen aan consumenten, teneinde de legitieme belangen van consumenten met betrekking tot agressieve of misleidende marketing- of verkooppraktijken te beschermen, kan de Koning, bij een in Ministerraad overlegd besluit, voor de sectoren die Hij aanwijst, maatregelen nemen teneinde de legitieme belangen van consumenten met betrekking tot agressieve of misleidende marketing- of verkooppraktijken te beschermen. Dergelijke bepalingen zijn evenredig, niet-discriminerend en gerechtvaardigd op grond van consumentenbescherming.
Alvorens een besluit ter uitvoering van het eerste lid voor te stellen, raadpleegt de minister de bijzondere raadgevende commissie Verbruik en de Hoge Raad voor de Zelfstandigen en de kmo.]4
[5 � 3. In het kader van de delegatie bepaald in paragraaf 2 kan de Koning de verplichting vastleggen voor de ondernemingen om een formulier te gebruiken waarmee de consumenten kunnen aangeven niet langer door de ondernemingen gecontacteerd te willen worden via huisbezoeken. Dit formulier bevat de volgende elementen:
1� de categorie�n van personen van wie de persoonsgegevens het voorwerp kunnen uitmaken van de verwerking, namelijk de consumenten getroffen door het ongevraagd huisbezoek;
2� de categorie�n van persoonsgegevens die worden verwerkt door de verwerkingsverantwoordelijken bedoeld in het tweede lid, namelijk de contactgegevens en identificatiegegevens van de consumenten;
3� de personen met toegang tot de gegevens die worden verwerkt via beveiligde communicatiemiddelen, namelijk hoogstens de onderneming die een overeenkomst wenst af te sluiten met de consument en alle natuurlijke en rechtspersonen die handelen voor rekening van die onderneming. De personen bedoeld in het eerste lid, 3�, zijn elk verantwoordelijk voor de verwerkingen die zij doen. De verwerking en de opslag van de persoonsgegevens mag niet langer duren dan drie jaar.]5
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2014-04-19/39, art. 24, 021; Inwerkingtreding : 01-04-2015>
(3)<W 2016-04-22/01, art. 36, 038; Inwerkingtreding : 01-12-2016>
(4)<W 2022-05-08/01, art. 25, 107; Inwerkingtreding : 28-05-2022>
(5)<W 2023-11-05/07, art. 12, 123; Inwerkingtreding : 21-12-2023>
```

### economic-law-code-2013 p-1ec90dd67be181151bc14ea9 (context by lk-7771eb8a-6098-425a-94b6-ecee823ee502)

```text
(2)<W 2014-04-02/21, art. 7, 014; Inwerkingtreding : 31-05-2014>
(3)<W 2022-05-08/01, art. 28, 107; Inwerkingtreding : 28-05-2022>
```

### flemish-vlarem-ii-1995 p-9c68a88d9cea30c73006e2d3 (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§4. De producten mogen niet buiten de daartoe bestemde opslagruimte worden opgeslagen. De verplaatsbare lege gecontamineerde recipiënten die gevaarlijke producten hebben bevat, worden opgeslagen op een hiervoor voorbehouden plaats die duidelijk is aangegeven.
```

### flemish-vlarem-ii-1995 p-750236ff5f2b8dee08f70630 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART. 5.17.4.1.7. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-cbfc430e2c902a8a0c32d1e8 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§1. De nodige maatregelen (bijvoorbeeld aarding) worden getroffen om de vorming van gevaarlijke elektrostatische ladingen te voorkomen bij de opslag en behandeling van ontploffingsgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door gevarenpictogram GHS01 of brandgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door gevarenpictogram GHS02. Deze paragraaf is niet van toepassing op ontvlambare vloeistoffen van gevarencategorie 3 met een vlampunt van meer dan 55°C.
```

### flemish-vlarem-ii-1995 p-a50cd0925ee0d97214a0d924 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§2. De verwarming van de lokalen waar gevaarlijke vloeistoffen en vaste stoffen worden opgeslagen, mag enkel geschieden door middel van toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om brand- en ontploffingsrisico te voorkomen.
```

### flemish-vlarem-ii-1995 p-4e3534c3e386bb1d38bda779 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§3. In de lokalen waar gevaarlijke producten worden opgeslagen :<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° mogen geen werkzaamheden worden verricht die het gebruik vereisen van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- of herstellingswerken op voorwaarde dat hiervoor de nodige voorzorgsmaatregelen zijn getroffen en mits schriftelijke instructies opgesteld of geviseerd door de preventieadviseur of door de exploitant of zijn aangestelde;
2° is het verboden te roken; dit rookverbod dient in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en binnen de lokalen aangeplakt te worden; de verplichting tot het aanbrengen van het voorgeschreven pictogram "rookverbod" is niet van toepassing wanneer dit pictogram is aangebracht bij de ingang van het bedrijf en wanneer dit vuur- en rookverbod geldt voor het hele bedrijf;
3° zijn de schoorstenen en lozingskanalen van de opgezogen dampen en uitwasemingen van onbrandbare of zelfdovende materialen.
```

### flemish-vlarem-ii-1995 p-1524a422b23409276a8da767 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§4. Het is verboden:
1° te roken, vuur te maken of brandbare stoffen op te slaan boven of nabij de houders, bij de pompen, de leidingen, de verdeelzuilen, de vulplaatsen en de losplaats voor de tankwagen binnen de grenzen van de gezoneerde plaatsen zoals weergegeven in het zoneringsplan, bepaald volgens het Algemeen Reglement op de elektrische installaties;
2° op de plaatsen niet toegankelijk voor het publiek, schoenen of klederen te dragen die aanleiding tot vonkoverslag kunnen geven;
3° brandgevaarlijke vloeistoffen en vaste stoffen gekenmerkt door het gevarenpictogram GHS02 op te slaan op iedere plaats binnen de inrichting waar de temperatuur 40° C kan overschrijden ten gevolge van warmte van technologische oorsprong.
```

### flemish-vlarem-ii-1995 p-4ac059135bd19e5b76dfd2f8 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§5. De verbodsbepalingen, vermeld in paragraaf 4, worden verduidelijkt aan de hand van reglementaire veiligheidspictogrammen, voorzover zij beschikbaar zijn.
```

### flemish-vlarem-ii-1995 p-17ad8f1c1312123afe34ba72 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART. 5.12.0.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-92a7c87585a78ce829ca8453 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§ 1. Het is verboden producten gekenmerkt door het gevarenpictogram GHS02 volgens de CLP-verordening op te slaan op iedere plaats binnen de inrichting waar de temperatuur de 40° C kan overschrijden ten gevolge van warmte van technologische oorsprong.
```

### flemish-vlarem-ii-1995 p-b75514443a3149d861ad426f (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-9ceee4b8fe924e42f3987f26 (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§ 4. De nodige maatregelen dienen getroffen om stofexplosies te vermijden. Inzonderheid dienen daartoe, naast de maatregelen voorgeschreven in § 3, de nodige voorzorgen genomen om de vorming van elektro-statische ladingen te voorkomen. Met dit doel dienen alle metalen delen van de installaties, van de stofopzuiginstallatie en van de opslag-tanks alsmede van de laad- en losinrichtingen met de aarde verbonden.
```

### flemish-vlarem-ii-1995 p-1c05e27222905a508a4cacee (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART. 5.17.4.1.11. (vanaf 2015-06-01)
De personen tewerkgesteld in de inrichting zijn op de hoogte van de aard en de gevaaraspecten van de opgeslagen gevaarlijke producten en van de te nemen maatregelen bij onregelmatigheden.
De exploitant moet kunnen aantonen dat hij hiertoe de nodige en actuele instructies heeft verstrekt.
Ten minste eenmaal per jaar worden deze instructies door de exploitant geëvalueerd.
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### flemish-vlarem-ii-1995 p-256c0827eccaf30608e03f3f (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02.
```

### flemish-vlarem-ii-1995 p-87ff9921f54b4ffc71c6d2eb (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.
Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-34afae6c34865232b4f3d09c (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
ART. 5.17.4.1.5. (vanaf 2015-06-01)
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-cc8148d916971cfc60529811 (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid.
Deze houders blijven bestaande houders, ook bij hernieuwing van de milieuvergunning.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8d5d1061bdadd98e14f507e6 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-b7557745e2def74b9f41f2cf (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging, de aard van de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | Binnen | buiten
Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2002 | 1 januari 2003
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.2.8 en 5.17.4.2.9.
In afwijking van het eerste en derde lid, worden voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, van de indelingslijst en bestemd zijn voor de verwarming van gebouwen, het algemeen onderzoek en het corrosiviteitsonderzoek of in vervanging de controlemethode zoals beschreven in artikel 5.17.4.2.8,§2bis, een eerste maal uitgevoerd vóór 1 augustus 2002.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-c6c2f0a37a655967c85acb35 (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-871e67d412c49bc796c65be4 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
Art. 5.17.4.2.12. §1. Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing.
Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.17.4.2.8 en 5.17.4.2.9.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-f63238003ca3e67490d62d0e (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§2. De houders zoals vermeld in paragraaf 1 moeten uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust zijn met:
1° het waarschuwings- of beveiligingssysteem tegen overvulling dat voldoet aan bijlage 5.17.7;
2° de lekdetectie die voldoet aan bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan dit hoofdstuk.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-2522dfeb785f5a4ddaeb2adb (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§8. In bestaande tankenparken die niet beschikken over een vloeistofdichte inkuiping en die gelegen zijn buiten een waterwingebied of een beschermingszone zijn waarnemingsbuizen geplaatst conform artikel 5.17.4.3.12.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-f4123ec4e97628424a7ae5b0 (cited by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
Art. 5.17.4.3.20. §1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16. §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.17.4.3.16 en 5.17.4.3.17.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-ce7773307fde087dc3128ee8 (context by lk-8244915a-0973-4c95-b75b-19714b0b9aae)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### economic-law-code-2013 p-f586e6a94b2489e48c57bbc6 (context by lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6)

```text
Art. VI.49. [1 � 1. Voor het verstrijken van de herroepingstermijn stelt de consument de onderneming op de hoogte van zijn beslissing de overeenkomst te herroepen. Daartoe kan de consument:
1� gebruikmaken van het modelformulier voor herroeping, opgenomen in bijlage 2 bij dit boek, of
2� een andere ondubbelzinnige verklaring afgeven waarin hij verklaart de overeenkomst te herroepen.
� 2. De consument heeft zijn herroepingsrecht binnen de in artikel VI.47, � 2 en artikel VI.48, bedoelde herroepingstermijn uitgeoefend indien de consument de mededeling betreffende de uitoefening van het herroepingsrecht verzendt voordat deze termijn is verstreken.
� 3. De onderneming kan, naast de in paragraaf 1 bedoelde mogelijkheden, de consument de mogelijkheid bieden het modelformulier voor herroeping opgenomen in bijlage 2 bij dit boek, of een andere ondubbelzinnige verklaring op de website van de onderneming elektronisch in te vullen en toe te zenden. In deze gevallen deelt de onderneming de consument onverwijld op een duurzame gegevensdrager de bevestiging van de ontvangst van de herroeping mee.
� 4. De bewijslast ten aanzien van de uitoefening van het herroepingsrecht overeenkomstig dit artikel ligt bij de consument.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-6463277a21fcc0992062256b (cited by lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6)

```text
Art. VI.50.[1 � 1. De onderneming vergoedt alle van de consument ontvangen betalingen, inclusief, desgevallend, de leveringskosten, onverwijld en in elk geval binnen14 dagen na de dag waarop ze wordt ge�nformeerd van de beslissing van de consument om de overeenkomst overeenkomstig artikel VI.49 te herroepen.
De onderneming verricht de terugbetaling als bedoeld in het eerste lid onder gebruikmaking van hetzelfde betaalmiddel als hetgeen door de consument tijdens de oorspronkelijke transactie werd gebruikt, tenzij de consument uitdrukkelijk met een ander betaalmiddel heeft ingestemd en met dien verstande dat de consument als gevolg van zulke terugbetaling geen kosten mag hebben.
� 2. Onverminderd paragraaf 1 wordt van de onderneming niet verlangd de bijkomende kosten terug te betalen, als de consument uitdrukkelijk voor een andere wijze van levering dan de door de onderneming aangeboden goedkoopste standaardlevering heeft gekozen.
� 3. Behoudens wanneer de onderneming heeft aangeboden de goederen zelf af te halen, mag de onderneming, voor wat betreft verkoopovereenkomsten, wachten met de terugbetaling totdat zij alle goederen heeft teruggekregen, of totdat de consument heeft aangetoond dat hij de goederen heeft teruggezonden, naar gelang welk tijdstip eerst valt.]1
[2 � 4. Met betrekking tot de persoonsgegevens van de consument voldoet de onderneming aan de verplichtingen uit hoofde van Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG.
� 5. De onderneming ziet af van het gebruik van andere inhoud dan persoonsgegevens die is verstrekt of gecre�erd door de consument bij het gebruik van de door de onderneming geleverde digitale inhoud of digitale dienst, behalve wanneer die inhoud:
1� geen nut heeft buiten de context van de door de onderneming geleverde digitale inhoud of digitale dienst;
2� enkel verband houdt met de activiteit van de consument bij het gebruik van de door de onderneming geleverde digitale inhoud of digitale dienst;
3� door de onderneming met andere gegevens is samengevoegd en niet of alleen met bovenmatige inspanningen kan worden ontvlochten; of
4� door de consument en anderen gezamenlijk is gegenereerd, en andere consumenten die inhoud kunnen blijven gebruiken.
� 6. Behalve in de in paragaaf 5, 1�, 2� of 3� bedoelde situaties maakt de onderneming op verzoek van de consument alle andere inhoud dan persoonsgegevens beschikbaar die was verstrekt of gecre�erd door de consument bij het gebruik van de door de onderneming geleverde digitale inhoud of digitale dienst.
� 7. De consument heeft het recht die digitale inhoud kosteloos, binnen een redelijke termijn, en in een gangbaar en machinaal leesbaar gegevensformaat terug te krijgen, zonder belemmeringen van de onderneming.
� 8. In geval van herroeping van de overeenkomst kan de onderneming elk verder gebruik van de digitale inhoud of de digitale dienst door de consument beletten, met name door de digitale inhoud of digitale dienst ontoegankelijk te maken voor de consument of door het gebruikersaccount van de consument onbruikbaar te maken, onverminderd paragraaf 6.]2
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-05-08/01, art. 19, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-35935908f5795cc7c1511353 (cited by lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6)

```text
Art. VI.51.[1 � 1. Onverwijld en in elk geval binnen 14 dagen na de dag waarop hij zijn beslissing om de overeenkomst te herroepen overeenkomstig artikel VI.49 aan de onderneming heeft meegedeeld, zendt de consument de goederen terug of overhandigt die aan de onderneming of aan een persoon die door de onderneming gemachtigd is om de goederen in ontvangst te nemen, tenzij de onderneming aangeboden heeft de goederen zelf af te halen. De termijn is in acht genomen wanneer de consument de goederen terugstuurt voordat de termijn van 14 dagen is verstreken.
De consument draagt alleen de directe kosten van het terugzenden van de goederen, tenzij de onderneming ermee instemt deze kosten te dragen of de onderneming heeft nagelaten de consument mee te delen dat deze laatste de kosten moet dragen.
� 2. De consument is alleen aansprakelijk voor de waardevermindering van de goederen die het gevolg is van het behandelen van de goederen dat verder gaat dan nodig was om de aard, de kenmerken en de werking van de goederen vast te stellen. De consument is in geen geval aansprakelijk voor waardevermindering van de goederen wanneer de onderneming heeft nagelaten om overeenkomstig artikel VI.45, � 1, 8�, informatie over het herroepingsrecht te verstrekken.
� 3. Indien een consument het herroepingsrecht uitoefent nadat hij een verzoek overeenkomstig artikel VI.46, � 8, heeft gedaan, betaalt de consument de onderneming een bedrag dat evenredig is aan hetgeen reeds is geleverd op het moment dat de consument de onderneming ervan in kennis heeft gesteld dat hij zijn herroepingsrecht uitoefent, vergeleken met de volledige uitoefening van de overeenkomst. Het evenredige bedrag dat de consument aan de onderneming moet betalen wordt berekend op grondslag van de totale prijs zoals vastgelegd in de overeenkomst. Als de totale prijs excessief is, wordt het evenredige bedrag berekend op grondslag van de marktwaarde van het geleverde.
� 4. De consument draagt geen enkele kost voor:
1� de uitvoering van diensten, of de levering van water, gas of elektriciteit, wanneer deze niet in beperkte volumes of in een bepaalde hoeveelheid gereed voor verkoop zijn gemaakt, of van stadsverwarming, die geheel of ten dele, tijdens de herroepingstermijn zijn verleend, indien
a) de onderneming heeft nagelaten de informatie overeenkomstig artikel VI.45, � 1, 8� of 10� te verstrekken, of
b) de consument er niet uitdrukkelijk om heeft verzocht met de uitvoering van de dienst te beginnen tijdens de herroepingstermijn overeenkomstig artikel VI.46, � 8; of
2� de volledige of gedeeltelijke levering van digitale inhoud die niet op een materi�le drager is geleverd, indien:
a) de consument er van te voren niet uitdrukkelijk mee heeft ingestemd dat de uitvoering kan beginnen v��r het einde van de in artikel VI.47 bedoelde periode van 14 dagen; of
b) de consument niet heeft erkend zijn recht op herroeping te verliezen bij het verlenen van zijn toestemming, of
c) de onderneming heeft nagelaten bevestiging te verstrekken overeenkomstig artikel VI.46, � 7.
� 5. Tenzij anders bepaald in artikel VI.50, � 2, en in dit artikel, kan de consument in geen enkel opzicht aansprakelijk worden gesteld ingevolge de uitoefening van zijn herroepingsrecht.]1
[2 � 6. In het geval van herroeping van de overeenkomst onthoudt de consument zich van het gebruik van de digitale inhoud of de digitale dienst, en van de terbeschikkingstelling daarvan aan derden.]2
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-05-08/01, art. 20, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-04f1b9c25fbed2fedd643c08 (cited by lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6)

```text
Art. VI.52.[1 � 1. De uitoefening van het herroepingsrecht be�indigt de verplichting voor de partijen om:
1� de overeenkomst op afstand uit te voeren, of
2� een overeenkomst op afstand te sluiten, in het geval de consument een aanbod heeft gedaan.
� 2. [2 Onverminderd de toepassing van artikel VII. 92, eerste en tweede lid,]2 stelt de uitoefening door de consument van zijn herroepingsrecht voor een overeenkomst op afstand overeenkomstig de artikelen VI.47 tot en met VI.52, � 1, automatisch een einde aan elke aanvullende overeenkomst, zonder kosten voor de consument, behoudens de kosten bedoeld in artikel VI.50, � 2, en artikel VI.51.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2014-04-19/39, art. 22, 021; Inwerkingtreding : 01-04-2015>
```

### economic-law-code-2013 p-53853f18702b433692b4f396 (cited by lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6)

```text
Art. VI.53.[1 De consument kan het herroepingsrecht waarin artikel VI.47 voorziet niet uitoefenen voor:
1� [3 dienstenovereenkomsten na volledige uitvoering van de dienst maar, als de overeenkomst voor de consument een betalingsverplichting inhoudt, enkel als de uitvoering is begonnen met de voorafgaande uitdrukkelijke toestemming van de consument, en mits de consument heeft erkend dat hij zijn herroepingsrecht verliest zodra de onderneming de overeenkomst volledig heeft uitgevoerd;]3
2� de levering of verstrekking van goederen of diensten waarvan de prijs gebonden is aan schommelingen op de financi�le markt waarop de onderneming geen invloed heeft en die zich binnen de herroepingstermijn kunnen voordoen;
3� de levering van volgens specificaties van de consument vervaardigde goederen, of die duidelijk voor een specifieke persoon bestemd zijn;
4� de levering van goederen die snel bederven of met een beperkte houdbaarheid;
5� de levering van verzegelde goederen die niet geschikt zijn om te worden teruggezonden om redenen van gezondheidsbescherming of hygi�ne en waarvan de verzegeling na de levering is verbroken;
6� de levering van goederen die na levering door hun aard onherroepelijk vermengd zijn met andere producten;
7� de levering van alcoholische dranken waarvan de prijs is overeengekomen bij de sluiting van de verkoopovereenkomst, maar waarvan de levering slechts kan plaatsvinden na 30 dagen, en waarvan de werkelijke waarde afhankelijk is van schommelingen van de markt waarop de onderneming geen invloed heeft;
8� overeenkomsten waarbij de consument de onderneming specifiek verzocht heeft hem te bezoeken om daar dringende herstellingen of onderhoud te verrichten; wanneer echter de onderneming bij een dergelijk bezoek aanvullende diensten verleent waar de consument niet expliciet om heeft gevraagd, of andere goederen levert dan vervangstukken die noodzakelijk gebruikt worden om het onderhoud of de herstellingen uit te voeren, is het herroepingsrecht op die aanvullende diensten of goederen van toepassing;
9� de levering van verzegelde audio- en verzegelde video-opnamen en verzegelde computerprogrammatuur waarvan de verzegeling na levering is verbroken;
10� de levering van kranten, tijdschriften of magazines, met uitzondering van overeenkomsten voor een abonnement op dergelijke publicaties;
11� overeenkomsten die zijn gesloten tijdens een openbare veiling;
12� de terbeschikkingstelling van accommodatie anders dan voor woondoeleinden, [2 vervoer]2, autoverhuurdiensten, catering en diensten met betrekking tot vrijetijdsbesteding, indien in de overeenkomsten een bepaalde datum of periode van uitvoering is voorzien;
13� [3 overeenkomsten voor de levering van digitale inhoud die niet op een materi�le drager is geleverd, als de uitvoering is begonnen en, ingeval de overeenkomst voor de consument een betalingsverplichting inhoudt, wanneer:
a) de consument vooraf uitdrukkelijk heeft ingestemd met de aanvang van de uitvoering tijdens de herroepingstermijn;
b) de consument heeft erkend dat hij daarmee zijn herroepingsrecht verliest, en
c) de onderneming bevestiging heeft verstrekt overeenkomstig artikel VI.46, � 7.]3
14� de overeenkomsten voor diensten voor weddenschappen en loterijen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-fe2aa6032ca0a5d40d3e9fea (context by lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6)

```text
(2)<W 2014-04-02/21, art. 6, 014; Inwerkingtreding : 31-05-2014>
(3)<W 2022-05-08/01, art. 21, 107; Inwerkingtreding : 28-05-2022>
Afdeling 3. - [1 Overeenkomsten op afstand met betrekking tot financi�le diensten]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Art. VI.53/1. [1 Deze afdeling is van toepassing op overeenkomsten op afstand met betrekking tot financi�le diensten.]1
----------
(1)<Ingevoegd bij W 2026-07-19/05, art. 12, 147; Inwerkingtreding : 14-08-2026>
```

### flemish-vlarem-ii-1995 p-9f7cbb6acb8603031a222b6b (context by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
§ 6. Voor de lozingen van afvalwater die niet zijn opgenomen in een van de op de zoneringsplannen aangeduide zuiveringszones, gelden - tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit - de lozingsvoorwaarden die in deel 4 en 5 van dit besluit zijn vastgesteld voor lozingen gelegen in het individueel te optimaliseren buitengebied.
```

### flemish-vlarem-ii-1995 p-e0a268e1fb586c12b5a395f2 (cited by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
ART 4.2.3bis.1. (vanaf 2019-10-01)
Deze afdeling is van toepassing op koolwaterstofafscheiders die als voorwaarde zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-0d1f5835c5a2a44116480c61 (cited by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
ART 4.2.3bis.2. (vanaf 2019-10-01)
De koolwaterstofafscheider is voldoende groot gedimensioneerd en is voorzien van een automatische afsluiter of een equivalent systeem. Bij lozing op oppervlaktewater is de koolwaterstofafscheider ook uitgerust met een coalescentiefilter of een gelijkwaardig systeem.
```

### flemish-vlarem-ii-1995 p-2147d7cf2eaaf65aa637389c (cited by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
ART 4.2.3bis.3. (vanaf 2019-10-01)
De koolwaterstofafscheider wordt regelmatig gereinigd. De afvalstoffen die daarbij vrijkomen, worden opgehaald en afgevoerd conform het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA).
```

### flemish-vlarem-ii-1995 p-d1a60f2fc07852e24641927f (cited by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
ART 4.2.3bis.4. (vanaf 2019-10-01)
Om de goede werking van de koolwaterstofafscheider op te volgen, inspecteert de exploitant minstens om de drie maanden de koolwaterstofafscheider en houdt hij een logboek van de inspecties bij, tenzij de koolwaterstofafscheider voorzien is van een alarmsysteem.
```

### flemish-vlarem-ii-1995 p-7101ff7e8ad4340e1dcf302c (context by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
ART. 4.2.5.2.1. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-715f114a8cfdd6080769c370 (context by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
§6. Voor straalverbindingen dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis.
BIJLAGE 2.10. (vanaf 2024-10-14)
Beheersing van de emissies SOx, NOx, VOS en NH3
Bij artikel 12 van het besluit van de Vlaamse Regering van 6 september 2024 worden de volgende wijzigingen aangebracht:
- in tabel C wordt de rij:
“
geprojecteerde emissies per geaggregeerde NFR | - SOx, NOx, NH3, VOS, PM2,5 en, zwarte koolstof als dat beschikbaar is | om de twee jaar, voor de projectiejaren 2020, 2025, 2030 en, als dat beschikbaar is, 2040 en 2050 vanaf 2017 | 15 maart
”
vervangen door de rij:
“
geprojecteerde emissies per NFR’ | - SOx, NOx, NH3, VOS, PM2,5 en, zwarte koolstof als dat beschikbaar is | om de twee jaar, voor de projectiejaren 2020, 2025, 2030 en, als dat beschikbaar is, 2040 en 2050 vanaf 2017 | 15 maart
”.
- in deel 2, punt 2, worden de woorden “per bron categorie” vervangen door de woorden “per NFR-broncategorie”.
```

### flemish-vlarem-ii-1995 p-c6c3d3674378628b99850d9e (cited by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
ART 4.2.3bis.5. (vanaf 2025-01-01)
De koolwaterstofafscheider voldoet aan de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-95627f356b66439df1b67ae2 (context by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
ART 4.11.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op de ingedeelde inrichtingen of activiteiten waar verlies van kunststof granulaat kan optreden. Deze voorwaarden zijn niet van toepassing op de uitbating van kunstgrasvelden.
```

### flemish-vlarem-ii-1995 p-9ed01e47fe7b27bb9dc23111 (cited by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
In afwijking van het vorige lid mogen particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die gebouwd zijn vóór 1 januari 2025 verder gebruikmaken van louter een alarmfluit tot en met 31 december 2035.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
3. KWS-afscheiders en andere opvangsystemen
3.1. Algemeen
Omdat zelfs met al die voorzorgsmaatregelen lekincidenten niet uit te sluiten zijn, voorziet de reglementering in specifieke maatregelen om eventuele lekken zo goed mogelijk op te vangen en te verzamelen. Het meest geschikte middel daarvoor is al de verlaadoperaties (vullen van de houders, vullen van de tankwagens en bevoorrading bij de verdeelpompen) alleen te laten plaatsvinden op een vloeistofdichte standplaats. De vloeistofdichtheid kan verkregen worden door een kunststoffolie, een kleilaag of een evenwaardige afdichting onder de rijvloer aan te brengen. Een evenwaardige afdichting kan ook verwezenlijkt worden door de voegen tussen de tegels van de rijvloer vloeistofdicht te maken of door gebruik te maken van vloeistofdichte beton, vloeistofdichte asfalt of vloeistofdichte resistente coating. In beide gevallen moet in de nodige hellingen of greppels worden voorzien, zodat alle gemorste vloeistoffen afvloeien naar een opvangsysteem.
De opgevangen vloeistoffen worden verwijderd overeenkomstig de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen.
Hemelwater dat op de vloeistofdichte vloeren terechtkomt, wordt via een koolwaterstofafscheider of een ander geschikt opvangsysteem geleid en gecontroleerd afgevoerd. Tijdens de verlading worden rechtstreekse verbindingen met de openbare riolering voor afvoer van hemelwater of met oppervlaktewater afgesloten. Een koolwaterstofafscheider kan daarbij ook beschouwd worden als een ‘opvangsysteem’, met doorgaans voldoende capaciteit bij zones met beperkt risico. Bij grotere risico’s (bijvoorbeeld vullen van de tankwagen) is een uitgebreider opvangsysteem aangewezen, zoals een calamiteitenopvang. Een koolwaterstofafscheider is ook niet geschikt in combinatie met schuimblussing. Daarvoor is een calamiteitenopvang aangewezen.
Een calamiteitenopvang kan de volledige tankinhoud van de tankwagen of -wagon (tijdelijk) opvangen, hetzij in een afgelegen opvangvoorziening die zich niet in de vul- en loszone bevindt, hetzij door de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening.
De afgelegen opvangvoorziening is zo gedimensioneerd dat er geen overloop van vloeistof mogelijk is bij eventuele aankomst in de voorziening. De aanleg en de helling van de grond rondom de tankwagen of -wagon is zo dat lekkages van gevaarlijke of brandbare vloeistoffen alleen in de richting van de afgelegen opvangvoorziening geleid worden. Het traject van de accidentele stroom tussen de tankwagen of -wagon en de afgelegen opvangvoorziening kruist niet met een zone met open vuur en onderbreekt de toegangswegen tot de tanks niet.
Een andere manier om vloeistoffen op te vangen bij calamiteiten zoals een fatale tankbreuk is de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening. Dat kan door rond de los- of laadplaats in de nodige hellingen te voorzien of door een put aan te brengen onder de verlaadplaats van de tankwagen. Dat systeem bespaart plaats en kan om die reden interessanter zijn dan de afgelegen opvangvoorziening. Daarbij moet er wel bijzondere aandacht zijn voor het brandrisico en het risico op ongewenste chemische reacties.
In beide gevallen van calamiteitenopvang moeten het ruimtebeslag en de kostprijs afgewogen worden tegen het risico dat de volledige inhoud van de tankwagen vrijkomt. Het risico kan worden beperkt door onder andere preventieve maatregelen. In bepaalde gevallen waarbij zeer frequent grote hoeveelheden verladen worden (bijvoorbeeld installaties voor het vullen van tankwagens of - wagons bij op- en overslagbedrijven), en afhankelijk van de gevaareigenschappen van het product, kan het nodig zijn in een calamiteitenopvang voor de volledige inhoud van de tankwagen of -wagon te voorzien.
Bij overdekte vul- en loszones, waar geen hemelwater op de vloeistofdichte pistes kan komen, kan de capaciteit van het opvangsysteem beperkt worden.
3.2. KWS-afscheiders
Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders.
Een KWS-afscheider is vereist om te beletten dat met koolwaterstoffen verontreinigd hemelwater afgevoerd wordt. Bij lozing op oppervlaktewater is de koolwaterstofafscheider bovendien uitgerust met een coalescentiefilter of een gelijkwaardig systeem.
De KWS-afscheider voldoet aan de geldende Europese normen, onder andere qua nominale afmeting en inspecties. Alleen KWS-afscheiders die voorzien zijn van CE- markering, zijn toegelaten.
3.2.1 Nominale afmeting van een KWS-afscheider
Om de goede werking van de KWS-afscheider te kunnen garanderen, wordt die aangepast aan de situatie waarin de KWS-afscheider gebruikt wordt. Als die te klein wordt gebouwd, zal er een risico op vervuiling van oppervlaktewateren of de riolering bestaan. Om die reden wordt rekening gehouden met een aantal parameters bij de berekening van de noodzakelijke nominale afmeting, zoals de hoeveelheid regen, het debiet van het effluent, de densiteit van de koolwaterstoffen en de aanwezigheid van substanties die de afscheiding kunnen vertragen (bijvoorbeeld detergent van een carwash).
Een correcte berekening van de nominale afmeting en de klasse van de KWS- afscheider is vóór de installatie ervan beschikbaar.
3.2.2. Installatie van een KWS-afscheider
```

### flemish-vlarem-ii-1995 p-4be669dc62386a80440ae33e (cited by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
Naast een correcte nominale afmeting is ook een correcte installatie van het grootste belang. De installatievoorschriften van de producent worden gerespecteerd.
Bij de installatie wordt ook rekening gehouden met het volgende:
1° het ondergrondse leidingwerk waardoor water loopt dat potentieel vervuild is met gevaarlijke vloeistoffen, voldoet aan de eisen van dit besluit;
2° aangezien KWS-afscheiders veelal enkelwandig zijn, worden ze conform de geldende normering binnen de daarin vastgelegde termijnen inwendig onderzocht op lekdichtheid en goede werking van de onderdelen. De installatie is zo geconstrueerd dat die onderzoeken uitgevoerd kunnen worden;
3° er wordt in een afname-/controlepunt voorzien waar op elk moment een monster van het effluent genomen kan worden;
4° KWS-afscheiders zijn uitgerust met een alarmsysteem.
3.2.3. Inspectie van een KWS-afscheider
De inspectie van de KWS-afscheider gebeurt overeenkomstig artikel 4.2.3.bis.4. en volgens de termijnen voor periodieke controles van dit besluit.
De enkelwandige KWS-afscheiders ondergaan minstens om de zes jaar tijdens het beperkte onderzoek een inwendig onderzoek door een deskundige om hun algemene toestand en lekdichtheid te controleren conform een code van goede praktijk. Dubbelwandige KWS-afscheiders die voorzien zijn van een sonore lekdetectie, een automatische afsluiter en een alarmsysteem, zijn vrijgesteld van dat inwendige onderzoek.
De exploitant registreert alle onderhoud en tussentijdse controles op de goede werking van de onderdelen (coalescentiefilter, afsluiter en dergelijke). Er wordt een logboek aangelegd waarin de reinigingsdata van de KWS-afscheider worden opgenomen, alsook de resultaten van de effluentmetingen ter hoogte van het afnamepunt.
De resultaten van die controles worden opgenomen in de verslagen van periodieke keuring.
De exploitant houdt de berekening van de nominale afmeting en de CE- prestatieverklaring ter beschikking van de deskundige die de indienststellingskeuring van de installatie uitvoert.
3.3. Andere opvangsystemen
KWS-afscheiders kunnen niet gebruikt worden voor hemelwater dat met andere stoffen dan koolwaterstoffen verontreinigd is, noch voor goed in water oplosbare koolwaterstoffen of voor koolwaterstoffen waarvan de dichtheid die van water benadert. In die gevallen wordt in alternatieven voor opvang voorzien.
Tijdens de verlaadoperatie is er geen rechtstreekse verbinding met de openbare riolering voor de afvoer van hemelwater of met oppervlaktewateren. De vloeistofdichte piste is voorzien van greppels, hellingen of opstaande randen voor opvang of afvoer van lekvloeistoffen. Alternatieven voor opvang op de piste zelf kunnen zijn: een piste die verbonden is met een calamiteitenopvang of de interne waterzuivering. Als de piste rechtstreeks in verbinding staat met de openbare riolering voor afvoer van hemelwater of met oppervlaktewateren, wordt die verbinding afgesloten vooraleer wordt gestart met de vuloperatie, zodat lekvloeistoffen niet in de riolering kunnen terechtkomen. Via een sluitkraan wordt de afvoer naar de riolering afgesloten ofwel automatisch, ofwel manueel met de nodige instructies om te verzekeren dat de lekvloeistoffen opgevangen worden.
Na het voltooien van de vuloperatie mag de afsluitkraan niet automatisch opnieuw geopend worden, maar alleen manueel, na controle op de aanwezigheid van vervuiling.
3.4 Overgangsbepaling
Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage.
```

### flemish-vlarem-ii-1995 p-e4620d838f664fc18710ea44 (context by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
ART 5.2.2.5bis.4. (vanaf 2025-06-02)
Afgedankte batterijen worden opgeslagen en verwerkt conform artikel 70, lid 1 tot en met lid 3, artikel 71, lid 1 tot en met lid 3, en bijlage XII van verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG.
Voor de opslag en verwerking van afgedankte lithiumbatterijen neemt de exploitant gepaste voorzorgs- en veiligheidsmaatregelen om de afgedankte batterijen te beschermen tegen blootstelling aan overmatige hitte, water, breken of andere fysieke schade, en om de risico’s op verhitting en brand te beheersen. De voorzorgs- en veiligheidsmaatregelen voldoen aan al de volgende voorwaarden:
1° ze zijn afgestemd op de activiteit;
2° ze zijn opgesteld in overleg met de hulpverleningszone of een onafhankelijke expert;
3° ze zijn minstens in overeenstemming met de voorschriften voor opslag en verwerking, vermeld in bijlage XII, deel A, van de voormelde verordening.
De voorzorgs- en veiligheidsmaatregelen, vermeld in het tweede lid, en de contactgegevens van de hulpverleningszone of de onafhankelijke expert, vermeld in het tweede lid, 2°, worden als document gevoegd bij het werkplan, vermeld in artikel 5.2.1.3 van dit besluit. Het document ligt ter inzage van de toezichthouder, en wordt geactualiseerd in geval van wijzigingen.
```

### flemish-vlarem-ii-1995 p-9f032c885f5f4c0eaf3a4c3f (context by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
originele einddatum prototypekeuring:
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging: van … tot …
geldigheidsgebied verlenging:
datum uitbreiding: van … tot …
geldigheidsgebied uitbreiding:
datum wijziging: van … tot …
geldigheidsgebied wijziging:
6. Met deze verklaring van conformiteit wordt bevestigd dat het systeem tegen overvulling, gebouwd en onderzocht in de werkplaats in … (adres), conform is met de volgende bepalingen van titel II van het VLAREM*:
- hoofdstuk 5.6;
- hoofdstuk 5.17;
- hoofdstuk 6.5;
- bijlage 5.17.7.
( *Schrap wat niet van toepassing is.)
De constructeur (met titel ondergetekende) De deskundige (handtekening)
Bijlagen: gebruikshandleiding met inbouw-, gebruiks- en onderhoudsaanwijzingen.
2.6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op systemen om overvulling te voorkomen, die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen systemen om overvulling te voorkomen die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.7, zoals van toepassing vóór 1 januari 2025.
Houders die gebouwd zijn vóór 1 januari 2025, met alleen een alarmfluit als systeem tegen overvulling, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 is de alarmfluit vervangen door een systeem tegen overvulling conform deze bijlage.
```

