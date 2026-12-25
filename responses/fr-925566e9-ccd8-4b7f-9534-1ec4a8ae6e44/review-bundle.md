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
  "seconds": 10.8,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.8,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 }
]
```

## lk-dcf99cc7-bdd1-4287-8618-990ab9fbf4f0

- inputSha256: `99d4cf544771a9bc696a93bc609c76918889b76d1d8b870177c4d79af654e6d2`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ac7b6205303a0c239b869569 (context), flemish-energy-decree-2009/p-825cb6ff052f0bb67672f56b (cited), flemish-energy-decree-2009/p-73726890726178f5fbbe549b (context), flemish-energy-decree-2009/p-72d21364964cc45207ea6dea (context), flemish-energy-decree-2009/p-95fcd55aa066ad48c1b4f0ac (cited), flemish-energy-decree-2009/p-cefa83e9874726dd1fde6a12 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dcf99cc7-bdd1-4287-8618-990ab9fbf4f0","kind":"financial","title":"Energy Decree art. 7.1.1, § 2, first to fourth paragraphs (version from 17 December 2023): for renewable electricity installations in the Flemish Region with a start date from 1 January 2013, green electricity certificates are awarded to the owner of the production installation or the person designated by the owner, during the depreciation period used in the funding-gap (onrendabele top) method, at 1 multiplied by the applicable banding factor per 1,000 kWh; no certificates for the solar electricity needed to meet the art. 11.1.3 renewable-energy minimum, but certificates for production above it","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-825cb6ff052f0bb67672f56b","versionId":"1490020","versionStart":"2023-12-17","quote":"§ 2. Wat installaties betreft die elektriciteit opwekken uit hernieuwbare energiebronnen met startdatum vanaf 1 januari 2013 en gelegen in het Vlaamse Gewest, worden groenestroomcertificaten toegekend aan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-825cb6ff052f0bb67672f56b","versionId":"1490020","versionStart":"2023-12-17","quote":"In afwijking van het eerste lid worden, als het fotovoltaïsch zonne-energiesysteem in aanmerking komt om te voldoen aan de verplichting, vermeld in artikel 11.1.3, geen groenestroomcertificaten toegekend voor de opwekking van de hoeveelheid elektriciteit uit zonne-energie die nodig is om aan die voorwaarde te voldoen. Voor de hoeveelheid elektriciteit die door het fotovoltaïsche zonne-energiesysteem wordt geproduceerd bovenop de hoeveelheid die nodig is om aan die verplichting, vermeld in artikel 11.1.3, te voldoen, worden wel groenestroomcertificaten toegekend."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-825cb6ff052f0bb67672f56b","versionId":"1490020","versionStart":"2023-12-17","quote":"Een installatie met startdatum vanaf 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de afschrijvingsperiode die in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie wordt gehanteerd."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-825cb6ff052f0bb67672f56b","versionId":"1490020","versionStart":"2023-12-17","quote":"Het aantal groenestroomcertificaten dat wordt toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum vanaf 1 januari 2013, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-95fcd55aa066ad48c1b4f0ac","versionId":"1182024","versionStart":"2011-12-15","quote":"De Vlaamse Regering kan bij het bepalen van de EPB-eisen voor nieuwe gebouwen en bestaande gebouwen die ingrijpend worden gerenoveerd, vastleggen dat een minimumniveau van energie uit hernieuwbare energiebronnen moet worden gehaald."}],"actor":{"text":"The owner of the production installation, or the natural or legal person designated by the owner, for an installation generating electricity from renewable sources, located in the Flemish Region, with a start date from 1 January 2013.","evidenceIds":["e1"]},"action":{"text":"Green electricity certificates are awarded to that person for electricity generated from renewable sources.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Installation located in the Flemish Region with a start date from 1 January 2013.","evidenceIds":["e1"]}],"exceptions":[{"text":"By derogation from the first paragraph, where the photovoltaic solar system qualifies to meet the obligation of art. 11.1.3 (the minimum level of renewable energy that the Government may set in the EPB requirements for new buildings and buildings undergoing major renovation), no certificates are awarded for the solar electricity needed to meet that obligation; certificates are awarded for the production above that quantity.","evidenceIds":["e2","e5"]}],"timing":[{"text":"Certificates only during the depreciation period used in the funding-gap calculation method for that renewable technology.","evidenceIds":["e3"]}],"quantities":[{"text":"Per 1,000 kWh of renewable electricity: 1 multiplied by the applicable banding factor.","evidenceIds":["e4"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-a2bb5489-4344-4934-9ac8-a2b8017c3d3b, which the Opus initial review claude-w25-rev-a (package lp-ade25fb89094ce3583c34134) found joined the certificate entitlement of art. 7.1.1, § 2 with the Flemish Government's separate powers to limit or cap the award, mixing the beneficiary and the Government as actor; the Opus review claude-w25-rev-b asked to record the art. 11.1.3 carve-out as an exception and the Government powers as powers. Quotations re-checked against the archived text. This record states § 2, first to fourth paragraphs; the Government's powers to limit or cap the award (fifth paragraph) are lk-da12d64c-c1c1-4a54-842e-73fbc65bcd76. The art. 11.1.3 carve-out is kept here as an exception, not split off: the text makes it an express derogation from the first paragraph ('In afwijking van het eerste lid'), with the same beneficiary and the same consequence (whether certificates are awarded).","Text: Energy Decree art. 7.1.1, Codex version 1490020, in force from 17 December 2023; no future version is archived.","Not stated here: § 2, sixth paragraph (PV expansions 2019-2022 at one access point above 5 MW, lk-0f0d7b26-29ae-4aab-8720-b8860302e7bf), § 3 (extra certificates after the support period) and § 4 (the Government may exclude production during periods of negative electricity prices; Energiebesluit art. 6.1.3/2 regulates such periods in a version to 31 December 2026 and another from 1 January 2027). The EPB rules that set the art. 11.1.3 minimum and decide when a PV system 'qualifies' to meet it, the banding factors and the depreciation periods are in implementing rules that were not read for this record.","Relevant to a construction company only as owner of such an installation; the carve-out matters where PV on its own new or renovated building serves the EPB renewable minimum.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a2bb5489-4344-4934-9ac8-a2b8017c3d3b","evidenceIds":["e1"],"note":"Atomic successor: art. 7.1.1, § 2, first to fourth paragraphs (entitlement, carve-out, duration, count)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-17","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of art. 7.1.1 of the Energy Decree. Later than necessary: the text itself covers installations with a start date from 1 January 2013, so certificates were awarded before under earlier wording that is not archived. When the solar-panel carve-out for art. 11.1.3 took its present form was not verified. Art. 11.1.3 itself is archived from 15 December 2011."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-df4bb09e-bd32-46f8-8c31-265923abc3db

- inputSha256: `4061411f10d100be9e237509a8be61a2d2d58c796845aef8cde48d60952bc315`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b0446014140a71b8450e00f3 (context), flemish-energy-decree-2009/p-b711e41ae1517a940d4c4f17 (cited), flemish-energy-decree-2009/p-ae682ffec70ff4ff862bf4ff (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df4bb09e-bd32-46f8-8c31-265923abc3db","kind":"obligation","title":"EPB requirements extend to the entire works","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-b711e41ae1517a940d4c4f17","versionId":"1312295","versionStart":"2017-03-30","quote":"Als op een gebouw EPB-eisen van toepassing zijn, gelden die voor de totaliteit van de werken, handelingen en wijzigingen die aan het gebouw uitgevoerd worden en dus ook voor de werken, handelingen en wijzigingen die op zich niet vergunningsplichtig zijn."}],"actor":{"text":"Works, acts and modifications to a building subject to EPB requirements.","evidenceIds":["e1"]},"action":{"text":"Treat the full works as within the scope of applicable EPB requirements, including individual works not requiring a permit.","evidenceIds":["e1"]},"conditions":[{"text":"EPB requirements already apply to the building.","evidenceIds":["e1"]}],"limitations":["Article 11.1.1 §1; verify applicable EPB requirements and exemptions for each project.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-03-30","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 11.1.1 of the Energy Decree, whose § 1 holds the sentence on the totality of the works. An earlier wording may have applied before. The amending decree is not archived, so a rule of its own for permit applications filed before this date was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e272709e-41bc-41cc-92d5-a7d4b8ff6a8e

- inputSha256: `e67710616ed96061762feeddbb333a1ab6d54e4f159f2fa90680610a6d54820d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-70668accfc93f68ba212726a (context), flemish-energy-decree-2009/p-5a93c19e2a925878ee5db97d (cited), flemish-energy-decree-2009/p-a6b9417b13c6cae4db403344 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e272709e-41bc-41cc-92d5-a7d4b8ff6a8e","kind":"deadline","title":"Appeal against refusal of electricity network connection","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5a93c19e2a925878ee5db97d","versionId":"1538214","versionStart":"2026-02-01","quote":"In geval van een weigering van de aansluitingsaanvraag delen de elektriciteitsdistributienetbeheerder en de beheerder van het plaatselijk vervoernet van elektriciteit hun gemotiveerde weigeringsbeslissing, vermeld in het eerste lid, onmiddellijk en integraal mee aan de netgebruiker, de gebruiker aangesloten op het plaatselijk vervoernet van elektriciteit of de aanvrager van de aansluiting op het net, met daarbij een uitdrukkelijke verwijzing naar de Vlaamse Nutsregulator als beroepsinstantie bij een geweigerde aansluiting."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5a93c19e2a925878ee5db97d","versionId":"1538214","versionStart":"2026-02-01","quote":"De netgebruiker, de gebruiker aangesloten op het plaatselijk vervoernet van elektriciteit of de aanvrager van de aansluiting op het net, dienen een beroep in bij de Vlaamse Nutsregulator binnen twee maanden na de kennisgeving van de weigering."}],"actor":{"text":"Network user, local electricity transmission network user or connection applicant.","evidenceIds":["e1","e2"]},"action":{"text":"Lodge an appeal with the Flemish Utilities Regulator against the notified refusal if contesting it.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Refusal of connection request in the circumstances of article 4.1.17/15.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Within two months following notification of the refusal.","evidenceIds":["e1","e2"]}],"limitations":["Article 4.1.17/15; preceding paragraphs concern congestion and flexible connection offers; verify current technical regulations and appeal procedure.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of art. 4.1.17/15 of the Energy Decree, which holds the refusal notice, the appeal and the two-month period. The amending decree is not archived: whether the article was new on this date, and which rule applies to connection requests refused earlier, was not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524

- inputSha256: `be2540a2f8a1d5cb8044732b07de685148d6a6a973d48bea94bdad737e28e28b`
- dependencyDigests: `{"lk-12f97244-74fa-4c0a-a608-2bd6d46ad15f": "f8cd39eb86d75ddf6a070f84fa227b3f18abc12490f97a31ae4a0b8e54f5cf63"}`
- passages: flemish-energy-decree-2009/p-151e38afd70b887a2ec0ad18 (context), flemish-energy-decree-2009/p-25ab17a2d359ba8d5e4db6b8 (cited), flemish-energy-decree-2009/p-6d4d4f834712c3396b00b5e8 (context), flemish-energy-decree-2009/p-3084e3419ea2cb18623c37c2 (context), flemish-energy-decree-2009/p-9d3fc8f968acf69ff3990a5d (cited), flemish-energy-decree-2009/p-0c8acf75d03b48670a47760c (cited), flemish-energy-decree-2009/p-e48599abf57e0ea9ceae1a1a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524","kind":"financial","title":"Flemish network reconnection deadline fine","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-25ab17a2d359ba8d5e4db6b8","versionId":"1540869","versionStart":"2026-03-21","quote":"De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder bij het niet-naleven van de termijnen voor de heraansluiting van de elektriciteits- of aardgastoevoer, voor de toevoer van thermische energie en voor de herinschakeling van de stroombegrenzer in de budgetmeter een administratieve geldboete op van 1000 euro per dag die de termijn, vermeld in artikel 6.1.2, § 3, of artikel 6.2.2, § 3, overschrijdt, tenzij de netbeheerder of de koude- of warmtenetbeheerder kan aantonen dat de oorzaak van de overschrijding van de termijn niet aan hem te wijten is."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-9d3fc8f968acf69ff3990a5d","versionId":"1540867","versionStart":"2026-03-21","quote":"De Vlaamse Nutsregulator kan de persoon die in gebreke werd gesteld overeenkomstig § 1 en werd gehoord of daartoe naar behoren werd opgeroepen,"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-9d3fc8f968acf69ff3990a5d","versionId":"1540867","versionStart":"2026-03-21","quote":"een van de administratieve geldboetes, vermeld in artikel 13.3.2, 13.3.3, 13.3.4 of 13.3.6, opleggen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-9d3fc8f968acf69ff3990a5d","versionId":"1540867","versionStart":"2026-03-21","quote":"De Vlaamse Nutsregulator zorgt ervoor dat er in deze gevallen geen kennelijke wanverhouding bestaat tussen de feiten die aan de administratieve boete ten grondslag ligt en de administratieve boete die op grond van die feiten wordt opgelegd."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-0c8acf75d03b48670a47760c","versionId":"1540867","versionStart":"2026-03-21","quote":"Het opleggen van de administratieve boete wordt aan de betrokkene meegedeeld in een met redenen omklede aangetekende brief, met verwijzing naar de bepalingen die van toepassing zijn, de hoogte van de administratieve boete en in voorkomend geval de berekening ervan, en de beroepsmogelijkheid."}],"actor":{"text":"Network operator or heat/cold network operator.","evidenceIds":["e1"]},"action":{"text":"Article 13.3.4 imposes EUR 1,000 per day exceeding specified reconnection, thermal supply or budget-meter current limiter restoration deadlines in articles 6.1.2(3) or 6.2.2(3), unless the operator proves the delay was not attributable to it.","evidenceIds":["e1"]},"conditions":[{"text":"Art. 13.3.1, § 2, first paragraph (version from 21 March 2026) allows the Vlaamse Nutsregulator to impose the art. 13.3.4 fine only on a person that was first given written notice of default under § 1 and was heard or duly summoned to be heard. Art. 13.3.4 itself says the regulator 'legt ... op' (imposes) the fine, while art. 13.3.1, § 2 says it 'kan' (may) impose it; this record does not resolve that difference.","evidenceIds":["e1","e2","e3"]},{"text":"The regulator must ensure that there is no manifest disproportion between the facts and the fine imposed (art. 13.3.1, § 2, first paragraph).","evidenceIds":["e3","e4"]},{"text":"The imposition is notified to the person concerned by a reasoned registered letter stating the applicable provisions, the amount and, where relevant, its calculation, and the means of appeal (art. 13.3.1, § 3). The payment period of § 5 (sixty days after receipt of that notification, with possible deferral) is stated in lk-12f97244-74fa-4c0a-a608-2bd6d46ad15f.","evidenceIds":["e5"]}],"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved (art. 13.3.4 version 1540869 and art. 13.3.1 version 1540867, both from 21 March 2026); verify authentic current text and commencement.","The underlying deadlines are in referenced provisions, not this article. Operator-specific; no penalty inferred for ordinary contractors.","LR5 improvement 2026-12-24: blind Opus initial reviews claude-w25-rev-a and -b and review chatgpt-p1-011-20261214-review found that the record presented the fine as imposed directly on any overrun; it now states the art. 13.3.1, §§ 2 and 3 preconditions (prior written notice of default, hearing or due summons, no manifest disproportion, reasoned registered notification) with quotes, and links the § 1 notice and § 5 payment record. The unrelated reference to commencement of article 11.2/2.1 was removed from the first limitation. The reconnection deadlines themselves are set under arts. 6.1.2, § 3 and 6.2.2, § 3 and were not read.","Independent review required. No executable rule; empty collections do not imply absence."],"relationships":[{"type":"DEPENDS_ON","target":"lk-12f97244-74fa-4c0a-a608-2bd6d46ad15f","evidenceIds":["e2","e5"],"note":"The art. 13.3.4 fine may be imposed only on a person given written notice of default under art. 13.3.1, § 1, and is paid within the § 5 period; both are stated in the target record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen versions of art. 13.3.4 (the fine per day) and art. 13.3.1 (notice of default, hearing, proportion and notification) of the Energy Decree. Earlier versions are not archived, so a similar fine may have applied before. The deadlines of arts. 6.1.2 and 6.2.2 to which the fine refers are not dated here."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e7cd306c-1d43-45c1-a116-aa5bbdac84e6

- inputSha256: `555a6430e1df36b8cfd03caafd867ee6d2af2e840e0ad289a2b53ec7aa3473cc`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-3697a1e0154b824ae878e05b (context), flemish-energy-decree-2009/p-9a082e4e22c8a6cf80bc3cc0 (cited), flemish-energy-decree-2009/p-6fc34a970760033eaa13d604 (cited), flemish-energy-decree-2009/p-7fab63d6c8ab39e82b632836 (context), flemish-energy-decree-2009/p-48f867a62d4c878b2f9c9e7b (cited), flemish-energy-decree-2009/p-c90d6c7861929bddfa7cc24b (cited), flemish-energy-decree-2009/p-683b343b1642b4c54ec45024 (context), flemish-energy-decree-2009/p-c62be3865430a1f96ce48a88 (context), flemish-energy-decree-2009/p-9c18a48977803fd916414ca1 (context), flemish-energy-decree-2009/p-99e5af68e6edc6cf584259e7 (cited), flemish-energy-decree-2009/p-3c97ca3c283912f4ee4719c3 (cited), flemish-energy-decree-2009/p-5d326a5954229dc86cf02802 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e7cd306c-1d43-45c1-a116-aa5bbdac84e6","kind":"financial","title":"Energy Decree art. 13.4.14, § 1: VEKA may fine an enterprise, non-commercial institution or public-law legal person EUR 1,000 to 500,000 for not respecting the energy obligations the Flemish Government sets under art. 7.7.2, sets a new term and may repeat the fine until the obligation is met","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9a082e4e22c8a6cf80bc3cc0","versionId":"1540884","versionStart":"2026-03-21","quote":"§ 1. Als het VEKA vaststelt dat, in strijd met artikel 7.7.2, de door de Vlaamse Regering vastgestelde verplichtingen voor ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen inzake het rationaliseren van hun energiegebruik en het gebruikmaken van hernieuwbare energietechnologieën niet werden gerespecteerd, dan kan het VEKA aan de onderneming, niet-commerciële instelling en publiekrechtelijke rechtspersoon op wie de verplichting rust een administratieve geldboete opleggen van 1000 euro tot en met 500.000 euro."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-9a082e4e22c8a6cf80bc3cc0","versionId":"1540884","versionStart":"2026-03-21","quote":"Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-9a082e4e22c8a6cf80bc3cc0","versionId":"1540884","versionStart":"2026-03-21","quote":"Als die onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 7.7.2 vastgestelde verplichting is voldaan."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-48f867a62d4c878b2f9c9e7b","versionId":"1542368","versionStart":"2026-05-07","quote":"§1. De Vlaamse Regering kan aan ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen verplichtingen opleggen om hen aan te zetten hun energiegebruik te rationaliseren en gebruik te maken van hernieuwbare energietechnologieën."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-c90d6c7861929bddfa7cc24b","versionId":"1542368","versionStart":"2026-05-07","quote":"De Vlaamse Regering kan voor een of meer van de voorgaande verplichtingen vrijstelling verlenen en/of de periodiciteit bepalen."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-6fc34a970760033eaa13d604","versionId":"1540884","versionStart":"2026-03-21","quote":"§ 2. De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-99e5af68e6edc6cf584259e7","versionId":"1540878","versionStart":"2026-03-21","quote":"Het bedrag van de verschuldigde administratieve geldboete wordt aan de betrokkene meegedeeld per aangetekende zending, met vermelding van de redenen waarom de boete wordt opgelegd en met verwijzing naar de artikelen die van toepassing zijn."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-99e5af68e6edc6cf584259e7","versionId":"1540878","versionStart":"2026-03-21","quote":"Indien de betrokkene het oneens is met de sanctie kan hij, binnen dertig dagen na de kennisgeving, vermeld in het eerste lid, het VEKA van zijn tegenargumenten op de hoogte brengen per aangetekende zending. Na het verstrijken van die termijn is de beslissing definitief."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-3c97ca3c283912f4ee4719c3","versionId":"1540878","versionStart":"2026-03-21","quote":"§ 2. Na de kennisgeving, vermeld in § 1, moet de administratieve geldboete binnen zestig dagen betaald worden."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-3c97ca3c283912f4ee4719c3","versionId":"1540878","versionStart":"2026-03-21","quote":"Het VEKA kan uitstel van betaling verlenen voor een termijn die het zelf bepaalt."}],"actor":{"text":"The enterprise, non-commercial institution or public-law legal person on which an obligation set by the Flemish Government under art. 7.7.2 rests. VEKA imposes the fine.","evidenceIds":["e1","e4"]},"action":{"text":"VEKA may impose an administrative fine of EUR 1,000 to EUR 500,000 and also sets a new term within which the obligation must still be met. If the addressee is still in default when that term expires, VEKA may impose a new fine within the same range and sets a new term; this procedure is repeated until the art. 7.7.2 obligation is met.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"VEKA establishes that obligations which the Flemish Government set under art. 7.7.2 for enterprises, non-commercial institutions and public-law legal persons on rationalising their energy use and using renewable energy technologies were not respected. Art. 7.7.2, § 1 only empowers the Government to impose such obligations; the fine presupposes an implementing obligation resting on the addressee.","evidenceIds":["e1","e4"]},{"text":"Art. 7.7.2, § 2 lets the Government grant exemptions from one or more of those obligations; an exempted person bears no obligation that can be breached. Which exemptions exist was not read.","evidenceIds":["e5"]}],"timing":[{"text":"The procedure of art. 13.4.8 applies by analogy (art. 13.4.14, § 2): the amount is notified by registered mail with the reasons and the applicable articles; the person may send counter-arguments to VEKA by registered mail within thirty days of that notice, after which the decision is final; the fine must be paid within sixty days of the notice, and VEKA may grant a payment extension for a term it sets.","evidenceIds":["e6","e7","e8","e9","e10"]}],"quantities":[{"text":"Administrative fine of EUR 1,000 up to and including EUR 500,000 for each imposition; a repeated fine has the same range.","evidenceIds":["e1","e3"]}],"limitations":["Split in LR5 from lk-c4884cdb-4c93-4a83-9165-2bcf92755208; passages: p-9a082e4e22c8a6cf80bc3cc0, p-6fc34a970760033eaa13d604, p-48f867a62d4c878b2f9c9e7b, p-c90d6c7861929bddfa7cc24b, p-99e5af68e6edc6cf584259e7, p-3c97ca3c283912f4ee4719c3.","Text read in the archived Codex Vlaanderen consolidation of the Energy Decree (flemish-energy-decree-2009); no authentic Belgian Official Gazette publication was read. No later version of the quoted articles is archived. Art. 13.4.14 version 1540884 (from 21 March 2026), art. 7.7.2 version 1542368 (from 7 May 2026), art. 13.4.8 version 1540878 (from 21 March 2026).","The implementing obligations under art. 7.7.2 (energy accounting, cost-effective investments, energy audit, plan or study, energy management system: § 2) are in the Energiebesluit, which was not read for this record; which enterprises actually bear them, and the limits for enterprises with an energy-policy agreement (art. 7.7.2, §§ 7-8), stay unknown. This is an administrative fine, not a criminal fine; Criminal Code art. 78 does not apply.","Relevance to Flie: indirect; a construction company is affected only where a Government obligation under art. 7.7.2 rests on it.","LR5 improvement 2026-12-24: split from the compound record lk-c4884cdb-4c93-4a83-9165-2bcf92755208, which three initial reviews (Opus claude-w25-rev-a and -b, package lp-2d6fc2a47f9f5e51d5002a83; GPT-6.2 chatgpt-p1-011-20261214-review) found joined art. 13.4.14, § 1 with the separate § 1/1 coercive payment; this record states § 1 only, with the § 2 procedure and the art. 7.7.2 basis. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c4884cdb-4c93-4a83-9165-2bcf92755208","evidenceIds":["e1"],"note":"Atomic successor: art. 13.4.14, § 1 (fine, new term and repeat cycle for the art. 7.7.2 obligations)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-05-07","evidenceIds":["e4","e5"],"note":"Latest start among the parts used: art. 7.7.2 of the Energy Decree, the power under which the breached obligations are set, is archived in its Codex version from 7 May 2026. The fine itself (art. 13.4.14) and its procedure (art. 13.4.8) are archived from 21 March 2026, and earlier wording may have applied before. The start of each implementing obligation in the Energiebesluit is separate and was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-eb12cca9-ef51-4520-bbe0-22c989c3a8fb

- inputSha256: `f59ace3886488aa3abda771b5dd337f09837d1fcfd485f6f14ee8be6351b7305`
- dependencyDigests: `{"lk-29509f3e-b1ae-4902-b79d-996a23c66c11": "f92730811678b759cab775b2bc9967a1692dba38305c6a9c3a353a3e9a834cbf"}`
- passages: flemish-energy-decree-2009/p-7cf65eddd6ef23384d538859 (cited), flemish-energy-decree-2009/p-915fff20ce85f1ea509c6954 (cited), flemish-energy-decree-2009/p-eb020533096177daaadc3140 (context), flemish-energy-decree-2009/p-16da8dfe6a2187ba8f4ebe7b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eb12cca9-ef51-4520-bbe0-22c989c3a8fb","kind":"exception","title":"Energiedecreet art. 12.5.1, § 2, second paragraph (version from 21 March 2026): by derogation from the first paragraph, data processed in the database for purpose 8°/1 (following and enforcing obligations imposed by or under art. 7.7.3 on customers, building owners, long leaseholders or building-right holders) are accessible only to VEKA, the Vlaamse Belastingdienst, the building owner and the holder of a real right concerned","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-915fff20ce85f1ea509c6954","versionId":"1540864","versionStart":"2026-03-21","quote":"In afwijking van het eerste lid, zijn de gegevens die in de databank worden verwerkt voor de doelstelling, vermeld in paragraaf 1, tweede lid, 8°/1, alleen toegankelijk voor het VEKA, de Vlaamse Belastingdienst, de gebouweigenaar en de betrokken houder van een zakelijk recht."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7cf65eddd6ef23384d538859","versionId":"1540864","versionStart":"2026-03-21","quote":"8°/1 het volgen en handhaven van verplichtingen die aan afnemers, gebouweigenaars, erfpachters of opstalhouders worden opgelegd door of krachtens artikel 7.7.3;"}],"actor":{"text":"VEKA, the Vlaamse Belastingdienst, the building owner and the holder of a real right (houder van een zakelijk recht) concerned: the persons and bodies with access to these data.","evidenceIds":["e1"]},"action":{"text":"Only these persons and bodies have access to the data processed in the database for purpose 8°/1.","evidenceIds":["e1"]},"conditions":[{"text":"The data are processed for the purpose of § 1, second paragraph, 8°/1: following and enforcing obligations imposed by or under art. 7.7.3 on customers (afnemers), building owners, long leaseholders (erfpachters) or building-right holders (opstalhouders).","evidenceIds":["e1","e2"]}],"limitations":["Source: Energiedecreet (flemish-energy-decree-2009), art. 12.5.1, Codex Vlaanderen version 1540864 from 21 March 2026, the only archived version of the article; earlier wording and the Belgian Official Gazette text were not read.","Compared with the first paragraph, this list names VEKA and the Vlaamse Belastingdienst and does not name the municipality concerned or the services of the Flemish government in general. The content of the art. 7.7.3 obligations was not read for this record. The real-right holder's authorisation of a third party also applies to these data (lk-dc6db03b-fc46-4ffe-8fb3-3cc5788dde43). Flie has no access right of its own under this article.","LR5 improvement 2026-12-24: split from the compound record lk-3d7e5b10-34c7-4af0-9d8b-479ece923758, which blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b88f2eb9394531726e861e5c) and the GPT-6.2 initial review chatgpt-p1-011-20261214-review (package lp-8d57a4f8e615a97c7eaed0f2) found joined separate rules of art. 12.5.1 with different actors and consequences; this record states the different access list for data processed for purpose 8°/1 (§ 2, second paragraph, first sentence). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3d7e5b10-34c7-4af0-9d8b-479ece923758","evidenceIds":["e1"],"note":"Atomic successor: the different access list for data processed for purpose 8°/1 (§ 2, second paragraph, first sentence)"},{"type":"EXCEPTION_TO","target":"lk-29509f3e-b1ae-4902-b79d-996a23c66c11","evidenceIds":["e1"],"note":"'In afwijking van het eerste lid': a different access list for data processed for purpose 8°/1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of art. 12.5.1 of the Energy Decree, which holds both purpose 8°/1 and the separate access list for it. Whether purpose 8°/1 and this list were new on this date or stood in an earlier version is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ef80f0f7-c2dc-428c-a04c-3aa5b8de45dc

- inputSha256: `4c7b970f5057db3b0f8385abf82d48e17129cd31f9375d92c327fd02e1644dfa`
- dependencyDigests: `{"lk-f8309631-9650-4389-a7f3-c58ea029d981": "692a7a43bd3840824ad9192f7478a22260a7464e65491a6f1c54153462e76919"}`
- passages: flemish-energy-decree-2009/p-1d857a2a62193a549d9658af (context), flemish-energy-decree-2009/p-a8d224bac3db9b96f610a209 (cited), flemish-energy-decree-2009/p-a33c1534206bd9495eacf3e0 (context), flemish-energy-decree-2009/p-06e98f08af011158dcbcd225 (context), flemish-energy-decree-2009/p-676f6c7ad2801aa2cc389340 (cited), flemish-energy-decree-2009/p-73c4159b553688da0b29791b (cited), flemish-energy-decree-2009/p-e3eaad15925407f74be605a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef80f0f7-c2dc-428c-a04c-3aa5b8de45dc","kind":"reference","title":"A private distribution network is connected to the upstream network through only one connection point at any time, unless the operators concerned consent to a multiple connection (Energy Decree art. 4.7.2, third paragraph)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a8d224bac3db9b96f610a209","versionId":"1175655","versionStart":"2011-08-26","quote":"Het privédistributienet is op elk moment slechts via één aansluitingspunt verbonden met het distributienet, het plaatselijk vervoersnet van elektriciteit, het transmissienet of het vervoersnet, tenzij de betrokken beheerders toestemming verlenen voor een meervoudige verbinding."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-676f6c7ad2801aa2cc389340","versionId":"1540846","versionStart":"2026-03-21","quote":"§ 1. De aanleg en het beheer van een privédistributienet is principieel verboden."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"§ 2. In afwijking van paragraaf 1 is de aanleg en het beheer van volgende privédistributienetten toegelaten :"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"1° privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd, zoals bij garageverhuur, bij verhuur van een studentenkamer, een verblijfplaats in een recreatie- of vakantiepark, een kamer in een rusthuis, de terbeschikkingstelling van een standplaats bij markten, evenementen en kermissen;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"2° laadpunten voor voertuigen."}],"actor":{"text":"The operator of the private distribution network and the operators of the distribution network, the local electricity transmission network, the transmission network or the transport network concerned.","evidenceIds":["e1"]},"action":{"text":"A private distribution network is at any time connected to the distribution network, the local electricity transmission network, the transmission network or the transport network through only one connection point.","evidenceIds":["e1"]},"conditions":[{"text":"Private distribution networks are prohibited in principle (art. 4.7.1 § 1); only networks where distribution of electricity or natural gas is inherent and ancillary to the whole of the services the operator supplies to the customer behind it, and charging points for vehicles, are allowed (art. 4.7.1 § 2).","evidenceIds":["e2","e3","e4","e5"]}],"exceptions":[{"text":"A multiple connection is allowed if the operators concerned consent to it.","evidenceIds":["e1"]}],"quantities":[{"text":"One connection point at any time, unless the operators concerned consent to a multiple connection.","evidenceIds":["e1"]}],"limitations":["Research record on art. 4.7.2 of the Energy Decree (original record lk-627f89d2-8d75-4af6-98ee-6dcf14602124). Archived Codex version 1175655 of art. 4.7.2, in force from 26 August 2011 with no end date in the archive; art. 4.7.1 quoted from archived version 1540846 from 21 March 2026. The authentic Belgian Official Gazette text was not read.","The contractual-relationship rule of the first and second paragraphs is in lk-f4a685ae-c821-4c45-9b80-66fb26136876. The prohibition and its exceptions are stated in lk-f8309631-9650-4389-a7f3-c58ea029d981.","LR5 improvement 2026-12-24: split from lk-627f89d2-8d75-4af6-98ee-6dcf14602124 after a blind Opus initial review (claude-w25-rev-a, package lp-1e858cfaa01add3f935b7109) found it joined the contractual-relationship rule and the single-connection-point rule; the art. 4.7.1 scope was added. Quotations re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-627f89d2-8d75-4af6-98ee-6dcf14602124","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."},{"type":"DEPENDS_ON","target":"lk-f8309631-9650-4389-a7f3-c58ea029d981","evidenceIds":["e2","e3","e4","e5"],"note":"Art. 4.7.2 governs private distribution networks, which are allowed only within the exceptions of art. 4.7.1 § 2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e2","e3","e4","e5"],"note":"Latest start among the parts used: art. 4.7.1 of the Energy Decree, which decides which private distribution networks are allowed, is archived in its Codex version from 21 March 2026. The one-connection-point rule itself (art. 4.7.2, third paragraph) is older: its archived version starts on 26 August 2011, so the rule already applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ef961a23-febd-4beb-85a0-25a771461ead

- inputSha256: `ae63f758aced91ede2b2f3d5bbce1f0ab68e6ad954844fa6a57da07f2d93908b`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-9fb54e94cb792bff29921f22 (context), flemish-energy-decree-2009/p-b2ed84fcd3c122ab99417df9 (cited), flemish-energy-decree-2009/p-5316a914f85d802719b99a05 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef961a23-febd-4beb-85a0-25a771461ead","kind":"deadline","title":"Energy Decree art. 11.1.8, § 1, fourth paragraph (version from 1 March 2026): for buildings whose planning permit was applied for in 2006, the EPB reporter files the EPB declaration with VEKA on behalf of the declarant at the latest twelve months after the building was taken into use and at the latest six years after the planning permit was granted","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-b2ed84fcd3c122ab99417df9","versionId":"1540858","versionStart":"2026-03-01","quote":"Voor de EPB-aangifte met betrekking tot gebouwen waarvan de stedenbouwkundige vergunning in 2006 werd aangevraagd, dient de verslaggever uiterlijk twaalf maanden na de ingebruikname van het gebouw en uiterlijk zes jaar na het verlenen van de stedenbouwkundige vergunning namens de aangifteplichtige een EPB-aangifte in bij het VEKA."}],"actor":{"text":"The EPB reporter (verslaggever), on behalf of the declarant (aangifteplichtige), for a building whose planning permit (stedenbouwkundige vergunning) was applied for in 2006.","evidenceIds":["e1"]},"action":{"text":"File the EPB declaration with VEKA at the latest twelve months after the building was taken into use and at the latest six years after the planning permit was granted.","evidenceIds":["e1"]},"conditions":[{"text":"Only buildings whose planning permit was applied for in 2006; the application year decides scope, while the six-year limit runs from the grant of the permit.","evidenceIds":["e1"]}],"timing":[{"text":"Twelve months after occupation (completion of the works is not a trigger in this paragraph) and in any case six years after the grant of the planning permit. Because the outer limit is six years after the grant, the rule can still bear on a file only where a permit applied for in 2006 was granted less than six years before; the archived text gives no grant dates, so whether any such file remains open is a question of fact.","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-801c2377-6d63-4efb-9f8c-f2e54f28f2f7, which three initial reviews (Opus claude-w25-rev-a and claude-w25-rev-b, package lp-ade25fb89094ce3583c34134; GPT-6.2 chatgpt-p1-011-20261214-review, package lp-65da40f019b03f4cffed1424) found joined three deadline rules of art. 11.1.8 and lacked the phasing conditions and the derogation powers. Quotations re-checked against the archived text. This record states the fourth paragraph of § 1 only; the general new-build rule is lk-48d73861-73f9-4685-834d-f7e6d4c94a41 and § 1/1 is lk-2b598193-1e4f-402e-8e75-3547e942dff1.","Text: Energy Decree (Energiedecreet) of 8 May 2009, art. 11.1.8, Codex Vlaanderen version 1540858, in force from 1 March 2026, the only version of the article in the archive; no future version is archived. The wording in force before 1 March 2026 and any transitional rule of the amending decree are not archived, so which wording governs a permit granted or a notification filed before 1 March 2026 is UNKNOWN.","The paragraph stands in § 1 (new buildings) but speaks of 'gebouwen' without repeating that restriction, and it does not say how it relates to the first to third paragraphs (for example the phasing rule); both points are UNKNOWN. The derogation powers of art. 11.1.5 and Energiebesluit art. 9.1.30, § 4 concern the filing period of § 1 (see lk-48d73861-73f9-4685-834d-f7e6d4c94a41).","Research proposition, not validated. Empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-801c2377-6d63-4efb-9f8c-f2e54f28f2f7","evidenceIds":["e1"],"note":"Atomic successor: art. 11.1.8, § 1, fourth paragraph (permits applied for in 2006)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 11.1.8 of the Energy Decree. The rule concerns permits applied for in 2006, so a deadline for these files very probably existed earlier; that wording and any transitional rule of the amending decree are not archived. Do not use this date to judge declarations that were due before it."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f0c75c64-64e5-4c54-aa68-0aa3c558ec7f

- inputSha256: `174547f602ab3669bd4490e50d2875bb39c17a3a967fa0deb45ee29d8207bbcd`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dc0111287a8ad2bdcb606fa2 (context), flemish-energy-decree-2009/p-ac7b6205303a0c239b869569 (cited), flemish-energy-decree-2009/p-825cb6ff052f0bb67672f56b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f0c75c64-64e5-4c54-aa68-0aa3c558ec7f","kind":"financial","title":"Fee for legacy green certificate extension applications","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"§1/1. Om de verlengingsaanvragen, vermeld in paragraaf 1, te behandelen en verwerken, betaalt de aanvrager vóór het indienen van de aanvraag een re tributie aan het Energiefonds, vermeld in artikel 3.2.1. De retributie bedraagt 4000 euro."}],"actor":{"text":"Applicant for article 7.1.1 §1 extension","evidenceIds":["e1"]},"action":{"text":"Pay fee to Energy Fund before submitting application.","evidenceIds":["e1"]},"timing":[{"text":"Before submission.","evidenceIds":["e1"]}],"quantities":[{"text":"EUR 4,000.","evidenceIds":["e1"]}],"limitations":["Article 7.1.1.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-17","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 7.1.1 of the Energy Decree, whose § 1/1 sets the fee of EUR 4,000 for extension applications. The amending decree is not archived: whether the fee was new on this date, already existed, or also covers applications filed earlier was not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f4a685ae-c821-4c45-9b80-66fb26136876

- inputSha256: `b5e87817aea2bd8b6fcd0a5b9c6b9997d81e78602dece8f83288a3f9de8eed19`
- dependencyDigests: `{"lk-f8309631-9650-4389-a7f3-c58ea029d981": "692a7a43bd3840824ad9192f7478a22260a7464e65491a6f1c54153462e76919"}`
- passages: flemish-energy-decree-2009/p-1d857a2a62193a549d9658af (context), flemish-energy-decree-2009/p-a8d224bac3db9b96f610a209 (cited), flemish-energy-decree-2009/p-a33c1534206bd9495eacf3e0 (context), flemish-energy-decree-2009/p-06e98f08af011158dcbcd225 (context), flemish-energy-decree-2009/p-676f6c7ad2801aa2cc389340 (cited), flemish-energy-decree-2009/p-73c4159b553688da0b29791b (cited), flemish-energy-decree-2009/p-e3eaad15925407f74be605a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f4a685ae-c821-4c45-9b80-66fb26136876","kind":"reference","title":"Users of a private distribution network have a contractual relationship only with its operator, and the upstream network operator only with the private-network operator (Energy Decree art. 4.7.2, first and second paragraphs)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a8d224bac3db9b96f610a209","versionId":"1175655","versionStart":"2011-08-26","quote":"De gebruikers van een privédistributienet hebben alleen met de beheerder van het privédistributienet een contractuele relatie, en niet met de distributienetbeheerder, de beheerder van het plaatselijk vervoersnet van elektriciteit, de transmissienetbeheerder of de beheerder van het vervoersnet waarop het privédistributienet aangesloten is."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a8d224bac3db9b96f610a209","versionId":"1175655","versionStart":"2011-08-26","quote":"De distributienetbeheerder, de beheerder van het plaatselijk vervoersnet van elektriciteit, de transmissienetbeheerder of de beheerder van het vervoersnet heeft alleen met de beheerder van het privédistributienet aangesloten op zijn net een reglementaire of contractuele relatie, en niet met de gebruikers van dat privédistributienet."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-676f6c7ad2801aa2cc389340","versionId":"1540846","versionStart":"2026-03-21","quote":"§ 1. De aanleg en het beheer van een privédistributienet is principieel verboden."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"§ 2. In afwijking van paragraaf 1 is de aanleg en het beheer van volgende privédistributienetten toegelaten :"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"1° privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd, zoals bij garageverhuur, bij verhuur van een studentenkamer, een verblijfplaats in een recreatie- of vakantiepark, een kamer in een rusthuis, de terbeschikkingstelling van een standplaats bij markten, evenementen en kermissen;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"2° laadpunten voor voertuigen."}],"actor":{"text":"Users of a private distribution network; its operator; the distribution system operator, the operator of the local electricity transmission network, the transmission system operator or the transport network operator to whose network the private network is connected.","evidenceIds":["e1","e2"]},"action":{"text":"The users of a private distribution network have a contractual relationship only with the operator of that network, not with the upstream operators to whose network it is connected. Those upstream operators have a regulatory or contractual relationship only with the operator of the private distribution network connected to their network, not with its users.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Private distribution networks are prohibited in principle (art. 4.7.1 § 1); only networks where distribution of electricity or natural gas is inherent and ancillary to the whole of the services the operator supplies to the customer behind it, and charging points for vehicles, are allowed (art. 4.7.1 § 2).","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Research record on art. 4.7.2 of the Energy Decree (original record lk-627f89d2-8d75-4af6-98ee-6dcf14602124). Archived Codex version 1175655 of art. 4.7.2, in force from 26 August 2011 with no end date in the archive; art. 4.7.1 quoted from archived version 1540846 from 21 March 2026. The authentic Belgian Official Gazette text was not read.","The single-connection-point rule of the third paragraph is in lk-ef80f0f7-c2dc-428c-a04c-3aa5b8de45dc. The prohibition and its exceptions are stated in lk-f8309631-9650-4389-a7f3-c58ea029d981.","LR5 improvement 2026-12-24: split from lk-627f89d2-8d75-4af6-98ee-6dcf14602124 after a blind Opus initial review (claude-w25-rev-a, package lp-1e858cfaa01add3f935b7109) found it joined the contractual-relationship rule and the single-connection-point rule; the art. 4.7.1 scope was added. Quotations re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-627f89d2-8d75-4af6-98ee-6dcf14602124","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived text."},{"type":"DEPENDS_ON","target":"lk-f8309631-9650-4389-a7f3-c58ea029d981","evidenceIds":["e3","e4","e5","e6"],"note":"Art. 4.7.2 governs private distribution networks, which are allowed only within the exceptions of art. 4.7.1 § 2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e3","e4","e5","e6"],"note":"Latest start among the parts used: the prohibition and the permitted networks in art. 4.7.1 of the Energy Decree are archived in the Codex version from 21 March 2026. The rule on contractual relationships itself (art. 4.7.2, first and second paragraphs) is older: its archived version starts on 26 August 2011, so it already applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c

- inputSha256: `1c711cff7d7a1be9054a3bbb555b0e956d8e9ad51820da322cb160181fb4d259`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5eecf350562805ad30a86e1b (context), flemish-energy-decree-2009/p-a9a31b0952c59888273f8658 (cited), flemish-energy-decree-2009/p-872740d7eda3b54a70223c28 (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c","kind":"financial","title":"Energy Decree art. 13.2.1, 2°: supplying electricity or natural gas to customers connected to a distribution network or local electricity transmission network without a supply licence is a criminal offence (fine 1 to 500 euro and/or one month to one year imprisonment; for facts from 1 September 2026 fine 8 to 4,000 euro under Criminal Code art. 78, level unresolved)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a9a31b0952c59888273f8658","versionId":"1507411","versionStart":"2025-01-01","quote":"Worden gestraft met een geldboete van een tot vijfhonderd euro en/of een gevangenisstraf van één maand tot één jaar :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a9a31b0952c59888273f8658","versionId":"1507411","versionStart":"2025-01-01","quote":"2° zij die elektriciteit of aardgas leveren aan afnemers die aangesloten zijn op een distributienet of plaatselijk vervoernet van elektriciteit, zonder over een leveringsvergunning te beschikken;"},{"id":"e3","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e4","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:"},{"id":"e5","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2"},{"id":"e6","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1"},{"id":"e7","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e8","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e9","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e10","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6"},{"id":"e11","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"}],"actor":{"text":"Anyone who supplies electricity or natural gas to customers connected to a distribution network or a local electricity transmission network without holding a supply licence.","evidenceIds":["e2"]},"action":{"text":"Punishable: supplying electricity or natural gas to customers connected to a distribution network or a local electricity transmission network without holding a supply licence.","evidenceIds":["e1","e2"]},"quantities":[{"text":"Penalty stated in art. 13.2.1 of the Energy Decree (version from 1 January 2025): a fine of 1 to 500 euro and/or imprisonment of one month to one year.","evidenceIds":["e1"]},{"text":"Facts from 1 September 2026: art. 13.2.1 sets no penalty level, so the penalty is read under Criminal Code Book I art. 78, § 1 (Book I applies to offences under special laws and regulations, art. 77). The minimum and maximum fine are the decree amounts multiplied by 8, giving 8 to 4,000 euro (arithmetic on the quoted rule, not an amount stated in a saved text). The judge imposes no heavier penalty than the decree sets (art. 78, § 6).","evidenceIds":["e1","e3","e4","e7","e9","e11"]},{"text":"Penalty level: UNKNOWN. The maximum of one year imprisonment falls under both art. 78, § 1, first paragraph, 7° ('een jaar gevangenisstraf tot ten hoogste drie jaar', level 2) and 8° ('acht dagen gevangenisstraf tot ten hoogste twaalf maanden', level 1); no saved text settles which applies. Under either point, mitigating circumstances cannot be admitted unless the special law declares art. 85 of the Criminal Code of 8 June 1867 applicable (art. 78, § 5); the archived Energy Decree articles 13.2.1 and 13.2.2 contain no such provision.","evidenceIds":["e1","e5","e6","e10"]},{"text":"Facts before 1 September 2026: the decree amounts are increased by the surcharges (opdeciemen) of art. 1 of the Act of 5 March 1952 applicable at the time of the facts (art. 78, § 1, second paragraph); the increased amount was not computed.","evidenceIds":["e1","e8"]}],"limitations":["Art. 13.2.1, opening words and 2°, of the Energy Decree (archived Codex version 1507411 from 1 January 2025; no later version archived). The licence requirement itself and its exemptions are in other provisions of the decree, not read here. Supply concerns energy suppliers, not ordinary construction work. Point 3° of art. 13.2.1 is repealed ('...').","Penalty conversion read in arts. 77, 78 and 38 of the Act of 29 February 2024 introducing Book I of the Criminal Code (criminal-code-book-1-introduction-act-2024-02-29). Open question 49 (closed 10 December 2026) records that the legal instruments multiply by 8; a multiplication by 10 is a parliamentary reading, not law. Not analysed: other level 1 or level 2 penalties the judge may choose instead of the fine, the milder later law for facts straddling 1 September 2026, and any amendment to art. 78 not in the archived text.","LR5 improvement 2026-12-24: split from lk-f2b89e3e-a739-47f1-bbe6-43070cdbed6e, which blind Opus initial reviews claude-w25-rev-a and -b (package lp-8f4f1fef5343767309b4d048) found joined two offences of art. 13.2.1 with different actors and gave only the nominal penalty; this record keeps art. 13.2.1, opening words and 2° (supply without a supply licence) and states the reading under Criminal Code Book I art. 78.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f2b89e3e-a739-47f1-bbe6-43070cdbed6e","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 13.2.1, opening words and 2° (supply without a supply licence)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e11"],"note":"Start of the penalty reading stated in this record: Book I of the Criminal Code, with its art. 78, is in force from 1 September 2026 (art. 38 of the Act of 29 February 2024, as amended). The offence itself is older: art. 13.2.1 of the Energy Decree is archived from 1 January 2025. Facts before 1 September 2026 are punished with the decree amounts and the surcharges of that time, as the record says."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f5e4498b-7b72-44ae-af21-8c5942dd5dd2

- inputSha256: `49f9438fbfbf90401fdf06187175e8053bf350e0e03d0cb6eecf5116ec463219`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-7cf65eddd6ef23384d538859 (context), flemish-energy-decree-2009/p-915fff20ce85f1ea509c6954 (cited), flemish-energy-decree-2009/p-eb020533096177daaadc3140 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f5e4498b-7b72-44ae-af21-8c5942dd5dd2","kind":"reference","title":"Energiedecreet art. 12.5.1, § 2, third and fourth paragraphs (version from 21 March 2026): the Flemish Government may set further conditions on the data released and on which data the persons and bodies with access may see, and sets the conditions for access to, obtaining and use of the processed data, the general organisational and technical measures for their quality, confidentiality and security, and the categories of personal data processed in the database","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-915fff20ce85f1ea509c6954","versionId":"1540864","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan nadere voorwaarden bepalen voor de gegevens die worden vrijgegeven en met betrekking tot welke gegevens de personen of instellingen, vermeld in het eerste en tweede lid, toegang hebben. De Vlaamse Regering bepaalt de voorwaarden voor de toegang, de verkrijging en het gebruik van de verwerkte gegevens. Ze bepaalt ook de algemene organisatorische en technische maatregelen die genomen worden om de kwaliteit, de vertrouwelijkheid en de veiligheid van de gegevens te garanderen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-915fff20ce85f1ea509c6954","versionId":"1540864","versionStart":"2026-03-21","quote":"De Vlaamse Regering bepaalt de categorieën van persoonsgegevens die in de databank voor energiegebruik en energieproductie worden verwerkt."}],"actor":{"text":"Flemish Government (enabling power).","evidenceIds":["e1","e2"]},"action":{"text":"May (kan) set further conditions for the data that are released and for which data the persons or bodies named in the first and second paragraphs may access. Sets (bepaalt) the conditions for access to, obtaining and use of the processed data, and the general organisational and technical measures to guarantee their quality, confidentiality and security. Sets (bepaalt) the categories of personal data processed in the database for energy use and energy production.","evidenceIds":["e1","e2"]},"limitations":["Source: Energiedecreet (flemish-energy-decree-2009), art. 12.5.1, Codex Vlaanderen version 1540864 from 21 March 2026, the only archived version of the article; earlier wording and the Belgian Official Gazette text were not read.","Implementing rules on access conditions, safeguards and personal-data categories were not located in the archive; their content stays UNKNOWN.","LR5 improvement 2026-12-24: split from the compound record lk-3d7e5b10-34c7-4af0-9d8b-479ece923758, which blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b88f2eb9394531726e861e5c) and the GPT-6.2 initial review chatgpt-p1-011-20261214-review (package lp-8d57a4f8e615a97c7eaed0f2) found joined separate rules of art. 12.5.1 with different actors and consequences; this record states the Government powers on access conditions, safeguards and personal-data categories (§ 2, third and fourth paragraphs). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3d7e5b10-34c7-4af0-9d8b-479ece923758","evidenceIds":["e1"],"note":"Atomic successor: the Government powers on access conditions, safeguards and personal-data categories (§ 2, third and fourth paragraphs)"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of art. 12.5.1 of the Energy Decree, whose § 2 gives the Government these powers. It dates the powers only: no implementing decision on access, safeguards or data categories was found in the archive. Earlier wording of the powers is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f6089f0e-d079-4ac3-bbc8-7833b456f45e

- inputSha256: `378aca4f11e6f0f1608d21e618ed8477542e795e275bbe97e6b8c6d00cb26c2b`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f6089f0e-d079-4ac3-bbc8-7833b456f45e","kind":"obligation","title":"Transfer of EPB declaration responsibility before provisional acceptance","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"Als een gebouw dat gebouwd moet worden of in aanbouw is, door de aangifteplichtige wordt vervreemd voor een EPB-aangifte is ingediend, of als de omgevingsvergunning voor stedenbouwkundige handelingen door de aangifte- plichtige wordt overgedragen voor een EPB-aangifte is ingediend, wordt respectievelijk de nieuwe eigenaar of de nieuwe houder van de omgevingsvergunning voor stedenbouwkundige handelingen de nieuwe aangifteplichtige als aan de volgende voorwaarden is voldaan:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"1° op het moment van de vervreemding of overdacht van de omgevingsvergunning voor stedenbouwkundige handelingen is het gebouw nog niet voorlopig opgeleverd;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"2° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"3° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de oorspronkelijke aangifteplichtige is aangesteld, en dat is ondertekend door de verslaggever, de oorspronkelijke aangifteplichtige en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen instaat;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"4° de oorspronkelijke aangifteplichtige stelt de nodige gegevens van werken die door hem of in zijn opdracht zijn uitgevoerd, ter beschikking van de nieuwe aangifteplichtige om de definitieve EPB-aangifte op te stellen."}],"actor":{"text":"New owner or new permit holder, and original declarant for data handover","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Transfer declaration responsibility to the new owner or permit holder only when all four conditions are met.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Building to be built or under construction is sold or permit transferred before declaration submission.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Building not yet provisionally accepted at transfer; authentic deed names transfer and recipient; signed interim report lists measures and responsibilities; original declarant supplies necessary works data.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Article 11.1.9 §1; §2 special promoter-builder regime remains distinct. Verify form of interim report and current wording.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of art. 11.1.9 of the Energy Decree, which holds the transfer and all four conditions. An earlier wording may have applied to transfers before this date; it is not archived, nor is any transitional rule of the amending decree."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f8309631-9650-4389-a7f3-c58ea029d981

- inputSha256: `692a7a43bd3840824ad9192f7478a22260a7464e65491a6f1c54153462e76919`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-06e98f08af011158dcbcd225 (context), flemish-energy-decree-2009/p-676f6c7ad2801aa2cc389340 (cited), flemish-energy-decree-2009/p-73c4159b553688da0b29791b (cited), flemish-energy-decree-2009/p-e3eaad15925407f74be605a1 (context), flemish-energy-decree-2009/p-8ab2659d91532284df06d9d4 (context), flemish-energy-decree-2009/p-f087d6bd40bd71aa217d0238 (cited), flemish-energy-decree-2009/p-1127c4881fdb0f307cc248d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8309631-9650-4389-a7f3-c58ea029d981","kind":"prohibition","title":"Flemish Energy Decree private distribution network prohibition and exceptions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-676f6c7ad2801aa2cc389340","versionId":"1540846","versionStart":"2026-03-21","quote":"De aanleg en het beheer van een privédistributienet is principieel verboden."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"laadpunten voor voertuigen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"Als door de aanleg van een privédistributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-f087d6bd40bd71aa217d0238","versionId":"1547365","versionStart":"2026-08-13","quote":"101°/2 privédistributienet : een elektriciteitslijn, aardgasleiding of net voor distributie van elektriciteit of aardgas dat niet wordt uitgebaat door een door de Vlaamse Nutsregulator aangewezen distributienetbeheerder noch door de beheerder van het plaatselijk vervoersnet, en dat geen gesloten distributienet, directe lijn of directe leiding is;"}],"actor":{"text":"Operator proposing to construct or operate a private electricity or gas distribution network.","evidenceIds":["e1"]},"action":{"text":"Article 4.7.1 prohibits private distribution network construction and operation in principle; exceptions cover networks where distribution is inherent and subordinate to the operator's total services, and vehicle charging points.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The prohibition and its exceptions concern only a 'privédistributienet' as defined in art. 1.1.3, 101°/2 (version from 13 August 2026): an electricity line, gas pipe or network for distributing electricity or gas that is not operated by a distribution network operator designated by the Vlaamse Nutsregulator or by the local transmission network operator, and that is not a closed distribution network, direct line or direct pipe.","evidenceIds":["e6"]},{"text":"Separate rule, not part of the exceptions: a permitted private distribution network may cross a public road, waterway, railway or other public domain only with the distribution network operator's consent, and the procedure of arts. 4.1.27 and 4.1.28 for crossing the public domain or a municipal road may start only after that consent (art. 4.7.1, § 2, second and third paragraphs). The crossing rule, including the operator's decision period, is stated in lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Art. 4.7.1, § 2, first paragraph permits, by way of derogation from § 1, the construction and operation of private distribution networks where the distribution of electricity or gas is inherent and subordinate to the whole of the services the operator provides to the downstream customer, and of vehicle charging points.","evidenceIds":["e2","e3"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.","Do not equate every shared temporary construction-site supply with a permitted private distribution network. Establish network classification and check current implementing requirements.","Independent review required. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-24: review chatgpt-p1-011-20261214-review (INCOMPLETE, scope) and blind Opus reviews claude-w25-rev-a and -b (atomicity, crossing decision period) led to adding the art. 1.1.3, 101°/2 definition of a private distribution network as a condition, and to stating the public-domain crossing consent as a separate rule held in lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f instead of part of the exception. Whether a given installation is such a network still depends on the facts; arts. 4.1.27 and 4.1.28 and their versions were not assessed.","Scope: a construction or electrical-installation company only where it actually undertakes construction or operation of a legally classified private distribution network. A temporary site connection, direct line, closed distribution network or ordinary customer installation is not classified by this proposition. The crossing consent record lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f remains rejected as a standalone construction-relevance claim; this amendment states the prerequisite of the permitted-network exception, not an independent authorization procedure. Check network classification, related articles 4.7.2–4.7.3 and the full applicable crossing procedures before relying on the exception. No general contractor duty inferred."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-13","evidenceIds":["e6"],"note":"Latest start among the parts used: the definition of a private distribution network (Energy Decree art. 1.1.3, 101°/2) is quoted from the Codex version from 13 August 2026. The prohibition, its two exceptions and the crossing consent in art. 4.7.1 are archived from 21 March 2026, so they already applied before this date; earlier wording is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-fc7b7505-bd2a-4539-b954-e315c56f8080

- inputSha256: `bf045d0810d9b5065b2dabab2ce767c30890a4e52ab41edeb45111176fb9b324`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-93e90cd75056dca2b08e8a73 (context), flemish-energy-decree-2009/p-586df201b46a69e8f3877521 (cited), flemish-energy-decree-2009/p-82238a1f5889e16df86db364 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc7b7505-bd2a-4539-b954-e315c56f8080","kind":"obligation","title":"Reference-project support agreement with first user","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-586df201b46a69e8f3877521","versionId":"1135936","versionStart":"2011-01-01","quote":"§ 2. Een onderneming, als vermeld in § 1, sluit met de eerste gebruiker een overeenkomst waarin het deel van de tegemoetkoming dat gegeven wordt om de investerings- en installatiekosten te dekken, wordt overgedragen aan de eerste gebruiker en waarin de gebruiker de onderneming toestaat om de resultaten van het project te gebruiken bij commercialisering."}],"actor":{"text":"Enterprise described in article 8.3.2 §1","evidenceIds":["e1"]},"action":{"text":"Conclude an agreement with the first user that transfers the portion of support covering investment and installation costs to the first user and permits the enterprise to use project results for commercialisation.","evidenceIds":["e1"]},"conditions":[{"text":"Reference project supported under §1; enterprise is within the statutory class.","evidenceIds":["e1"]}],"limitations":["Article 8.3.2 §2. Verify §1 and implementing programme; not an unconditional subsidy entitlement.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 8.3.2 of the Energy Decree, the only one archived. The agreement is only needed for support under a programme that the Government may set up under § 1; whether and when such a programme started is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-ac7b6205303a0c239b869569 (cited by lk-dcf99cc7-bdd1-4287-8618-990ab9fbf4f0, lk-f0c75c64-64e5-4c54-aa68-0aa3c558ec7f; excerpt; retrieve the complete passage with source.passages)

```text
[... 4266 characters before]
asis van het derde lid werd verkregen, of als de aanvraag tot verlenging op basis van het derde lid door het VEKA werd geweigerd uiterlijk zes maanden vanaf die weigering. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een tweede vijfjarige periode, vermeld in dit lid, aanvragen uiterlijk zes maanden na het verstrijken van de eerste vijfjarige periode vermeld in het vierde lid.
Het VEKA oordeelt of een aanvraag, vermeld in het derde, vierde of vijfde lid, van de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen gegrond is. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen levert daarvoor de vereiste bewijsstukken aan het VEKA. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen stelt op eenvoudig verzoek alle benodigde aanvullende informatie aan het VEKA ter beschikking. Wanneer de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen een aanvraag tot verlenging, als vermeld in het vierde lid, indient zonder dat eerder een aanvraag tot verlenging, vermeld in het derde lid, werd ingediend, dan verliest deze installatie alle rechten tot verlenging van de steunperiode die ze kan verkrijgen op grond van het derde lid.
§1/1. Om de verlengingsaanvragen, vermeld in paragraaf 1, te behandelen en verwerken, betaalt de aanvrager vóór het indienen van de aanvraag een re tributie aan het Energiefonds, vermeld in artikel 3.2.1. De retributie bedraagt 4000 euro.
```

### flemish-energy-decree-2009 p-825cb6ff052f0bb67672f56b (cited by lk-dcf99cc7-bdd1-4287-8618-990ab9fbf4f0, lk-f0c75c64-64e5-4c54-aa68-0aa3c558ec7f)

```text
§ 2. Wat installaties betreft die elektriciteit opwekken uit hernieuwbare energiebronnen met startdatum vanaf 1 januari 2013 en gelegen in het Vlaamse Gewest, worden groenestroomcertificaten toegekend aan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen.
In afwijking van het eerste lid worden, als het fotovoltaïsch zonne-energiesysteem in aanmerking komt om te voldoen aan de verplichting, vermeld in artikel 11.1.3, geen groenestroomcertificaten toegekend voor de opwekking van de hoeveelheid elektriciteit uit zonne-energie die nodig is om aan die voorwaarde te voldoen. Voor de hoeveelheid elektriciteit die door het fotovoltaïsche zonne-energiesysteem wordt geproduceerd bovenop de hoeveelheid die nodig is om aan die verplichting, vermeld in artikel 11.1.3, te voldoen, worden wel groenestroomcertificaten toegekend.
Een installatie met startdatum vanaf 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de afschrijvingsperiode die in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie wordt gehanteerd.
Het aantal groenestroomcertificaten dat wordt toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum vanaf 1 januari 2013, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor.
De Vlaamse Regering kan de toekenning van groenestroomcertificaten ook beperken op basis van het aantal vollasturen die gehanteerd worden in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie. De Vlaamse Regering kan daarnaast voor nieuwe installaties en verlengingsaanvragen met betrekking tot de periodes, vermeld in artikel 7.1.1, § 1, vierde en vijfde lid, van bestaande installaties het aantal groenestroomcertificaten begrenzen tot een bepaalde hoeveelheid groenestroomcertificaten.
Bij productie-installaties voor fotovoltaïsche zonne-energie met startdatum vanaf 1 januari 2013 komen uitbreidingen die vanaf 1 september 2019 tot en met 31 december 2022 in dienst genomen zijn en die aangesloten zijn op hetzelfde toegangspunt, waarbij het gezamenlijke maximale vermogen van de omvormers van de installatie na de uitbreiding meer bedraagt dan 5 MW, niet in aanmerking voor het toekennen van groenestroomcertificaten, voor zover niet minstens 36 maanden verstreken zijn vanaf de ingebruikname van de installatie of de ingebruikname van de laatste uitbreiding op dat toegangspunt.
```

### flemish-energy-decree-2009 p-73726890726178f5fbbe549b (context by lk-dcf99cc7-bdd1-4287-8618-990ab9fbf4f0)

```text
§ 3. De Vlaamse Regering kan, in afwijking van § 2, derde lid, bepalen dat aan installaties waaraan groenestroomcertificaten werden toegekend, na afloop van de periode waarin de installatie voor steun in aanmerking komt op grond van § 2, derde lid, extra groenestroomcertificaten worden toegekend. Installaties die als brandstof gebruikmaken van biomassa komen echter niet in aanmerking voor een dergelijke verlenging.
De Vlaamse Regering legt de periode en de voorwaarden vast voor de toekenning van die extra certificaten, inclusief de manier waarop de bandingfactoren voor die extra steunperiode worden berekend.
Het aantal extra groenestroomcertificaten dat kan worden toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in een dergelijke installatie, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor. De bandingfactor is maximaal gelijk aan Btot
```

### flemish-energy-decree-2009 p-72d21364964cc45207ea6dea (context by lk-dcf99cc7-bdd1-4287-8618-990ab9fbf4f0)

```text
Bij nieuwe gebouwen wordt, voordat met de bouw gestart wordt, de technische, milieutechnische en economische haalbaarheid in aanmerking genomen van alter- natieve systemen zoals :
1° gedecentraliseerde systemen voor energievoorziening die gebaseerd zijn op hernieuwbare energiebronnen;
2° kwalitatieve warmte-krachtinstallatie;
3° stads- of blokverwarming of -koeling, indien beschikbaar;
4° warmtepompen.
De Vlaamse Regering kan bepalen dat die haalbaarheidsstudie kan worden verricht voor afzonderlijke gebouwen of groepen van soortgelijke gebouwen of voor soortgelijke ge- bouwen in hetzelfde gebied.
```

### flemish-energy-decree-2009 p-95fcd55aa066ad48c1b4f0ac (cited by lk-dcf99cc7-bdd1-4287-8618-990ab9fbf4f0)

```text
De Vlaamse Regering kan bij het bepalen van de EPB-eisen voor nieuwe gebouwen en bestaande gebouwen die ingrijpend worden gerenoveerd, vastleggen dat een minimumniveau van energie uit hernieuwbare energiebronnen moet worden gehaald.
```

### flemish-energy-decree-2009 p-cefa83e9874726dd1fde6a12 (context by lk-dcf99cc7-bdd1-4287-8618-990ab9fbf4f0)

```text
Behoudens in de gevallen bepaald door de Vlaamse Regering kan een leverancier niet weigeren een huishoudelijke afnemer te beleveren.
Dit artikel treedt in werking op een door de Vlaamse Regering vast te stellen datum.
```

### flemish-energy-decree-2009 p-b0446014140a71b8450e00f3 (context by lk-df4bb09e-bd32-46f8-8c31-265923abc3db)

```text
De Vlaamse Regering zorgt voor een certificatieregeling voor aannemers van hernieuwbare energiesystemen en energie-efficientiesystemen, in ieder geval voor kleinschalige warmwaterketels en verwarmingsketels op biomassa, fotovoltaïsche en thermische systemen op zonne-energie, ondiepe geothermische systemen en warmtepompen en aannemers van daarmee verband houdende energiediensten.
De Vlaamse Regering legt de procedure voor de certificering en de procedure en voorwaarden voor de schorsing en intrekking van die certificering vast. De Vlaamse Regering legt ook de kwaliteitseisen vast en wijst de instantie aan die belast is met de controle op hun werkzaamheden.
De Vlaamse Regering erkent certificaten als gelijkwaardig die door andere lidstaten of andere gewesten overeenkomstig de criteria van de richtlijn 2009/28/EG zijn afgegeven.
```

### flemish-energy-decree-2009 p-b711e41ae1517a940d4c4f17 (cited by lk-df4bb09e-bd32-46f8-8c31-265923abc3db)

```text
§ 1. De Vlaamse Regering bepaalt de EPB-eisen waaraan gebouwen moeten voldoen waarvoor een aanvraag tot het verkrijgen van een de omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, wordt ingediend.
De invoering van de meldingsplicht, vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 laat voor de gebouwen, vermeld in het eerste lid, de door de Vlaamse Regering op grond van het eerste lid vastgestelde EPB-eisen onverminderd van toepassing.
Bij het vaststellen van de eisen wordt een onderscheid gemaakt tussen nieuwe en bestaande gebouwen. Er kan ook een onderscheid gemaakt worden tussen verschillende categorieën gebouwen. De Vlaamse Regering bepaalt welke EPB-eisen overeenkomen met een bijna-energieneutraal gebouw. De Vlaamse Regering zorgt er in dat kader voor dat :
1° uiterlijk op 1 januari 2021 de EPB-eisen voor alle nieuwe gebouwen overeenkomen met de EPB-eisen voor bijna-energieneutrale gebouwen;
2° na 31 december 2018 nieuwe gebouwen waarin overheidsinstanties zijn gehuisvest die eigenaar zijn van deze gebouwen, bijna-energieneutrale gebouwen zijn.
Als op een gebouw EPB-eisen van toepassing zijn, gelden die voor de totaliteit van de werken, handelingen en wijzigingen die aan het gebouw uitgevoerd worden en dus ook voor de werken, handelingen en wijzigingen die op zich niet vergunningsplichtig zijn.
Indien een gebouw waarvoor geen energie wordt verbruikt om een specifieke binnentemperatuur te verkrijgen, binnen de twaalf maanden na de ingebruikname van de werken waarvoor conform artikel 4.2.1, 1°, 6° en 7°, en artikel 4.2.2 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 een omgevingsvergunning werd aangevraagd of een melding werd gedaan, wordt aangepast om alsnog energie te verbruiken om een specifiek binnenklimaat te creëren, dan moet alsnog worden voldaan aan de EPB-eisen die van toepassing zouden zijn geweest mocht in het gebouw vanaf het begin energie zijn verbruikt om een specifiek binnenklimaat te creëren.
In afwijking van het vijfde lid kan de Vlaamse Regering een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.
```

### flemish-energy-decree-2009 p-ae682ffec70ff4ff862bf4ff (context by lk-df4bb09e-bd32-46f8-8c31-265923abc3db)

```text
§ 2. De Vlaamse Regering bepaalt de EPB-eisen waaraan bestaande gebouwen moeten voldoen als werken, wijzigingen of handelingen uitgevoerd worden die de energieprestatie van het gebouw bepalen en daarvoor geen aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening, moet worden ingediend, of geen melding, als vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, moet worden gedaan.
```

### flemish-energy-decree-2009 p-70668accfc93f68ba212726a (context by lk-e272709e-41bc-41cc-92d5-a7d4b8ff6a8e)

```text
§2. De Vlaamse Nutsregulator legt de elektriciteitsdistributienettarieven vast voor zowel de vaste als de flexibele injectie- en afnamecapaciteit bij flexibele aansluitingsovereenkomsten.
```

### flemish-energy-decree-2009 p-5a93c19e2a925878ee5db97d (cited by lk-e272709e-41bc-41cc-92d5-a7d4b8ff6a8e)

```text
Wanneer uit de netstudies naar aanleiding van een aansluitingsaanvraag of aanvraag voor de verhoging van de capaciteit van een bestaande aansluiting zou blijken dat de aanvraag zich bevindt binnen een congestiegebied en de elektriciteitsdistributienetbeheerder of beheerder van het plaatselijk vervoernet van elektriciteit daarbij voornemens is om de aansluitingsaanvraag te weigeren, bieden de elektriciteitsdistributienetbeheerders of de beheerder van het plaatselijk vervoernet van elektriciteit een flexibele aansluitingsovereenkomst aan de netgebruiker, de gebruiker aangesloten op het plaatselijk vervoernet van elektriciteit of aanvrager van een aansluiting op het net aan.
Een flexibele aansluitingsovereenkomst moet door de elektriciteitsdistributienetbeheerder en de beheerder van het plaatselijk vervoernet van elektriciteit niet aangeboden worden als die netbeheerders afdoende gemotiveerd, op basis van transparante, objectieve, niet-discriminerende en cijfermatige criteria, aantonen dat een aansluiting binnen een congestiegebied niet economisch efficiënt is. De Vlaamse Nutsregulator bepaalt voor die gemotiveerde weigeringsbeslissing nadere regels in de toepasselijke technische reglementen.
In geval van een weigering van de aansluitingsaanvraag delen de elektriciteitsdistributienetbeheerder en de beheerder van het plaatselijk vervoernet van elektriciteit hun gemotiveerde weigeringsbeslissing, vermeld in het eerste lid, onmiddellijk en integraal mee aan de netgebruiker, de gebruiker aangesloten op het plaatselijk vervoernet van elektriciteit of de aanvrager van de aansluiting op het net, met daarbij een uitdrukkelijke verwijzing naar de Vlaamse Nutsregulator als beroepsinstantie bij een geweigerde aansluiting. De netgebruiker, de gebruiker aangesloten op het plaatselijk vervoernet van elektriciteit of de aanvrager van de aansluiting op het net, dienen een beroep in bij de Vlaamse Nutsregulator binnen twee maanden na de kennisgeving van de weigering. Daarna beslist de Vlaamse Nutsregulator binnen een redelijke termijn over de gegrondheid van het beroep.
```

### flemish-energy-decree-2009 p-a6b9417b13c6cae4db403344 (context by lk-e272709e-41bc-41cc-92d5-a7d4b8ff6a8e)

```text
§1. In netgebieden op het elektriciteitsdistributienet en het plaatselijk vervoernet van elektriciteit waar de Vlaamse Nutsregulator van mening is dat de netinvestering niet de meest efficiënte oplossing is, kunnen de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit een permanente flexibele aansluitingsovereenkomst aanbieden. Die permanente flexibele aansluitingsovereenkomsten zijn ook mogelijk voor elektriciteitsopslagfaciliteiten. De Vlaamse Nutsregulator legt de voorwaarden en procedures voor de toepassing van een permanente flexibele aansluitingsovereenkomst vast in de toepasselijke technische reglementen.
Als een permanente flexibele aansluitingsovereenkomst is toegekend, volgens de voorwaarden en de procedure die de Vlaamse Nutsregulator heeft vastgelegd, evalueren de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit tussentijds of een permanente flexibele aansluitingsovereenkomst de meeste efficiënte oplossing is. De Vlaamse Nutsregulator kan nadere regels bepalen voor deze evaluatie in de toepasselijke technische reglementen.
```

### flemish-energy-decree-2009 p-151e38afd70b887a2ec0ad18 (context by lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524)

```text
Tenzij dit decreet in een specifieke administratieve sanctie voorziet, kan de Vlaamse Nutsregulator een administratieve geldboete opleggen, al dan niet per dag. De administratieve geldboete per dag mag niet minder dan 250 euro per dag bedragen, noch meer dan 250.000 euro per dag, noch mag de administratieve geldboete in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is.
Met behoud van de toepassing van het eerste lid kan de Vlaamse Nutsregulator, tenzij dit decreet in een specifieke administratieve sanctie voorziet, een dwangsom opleggen, als de betrokken overtreder bij het verstrijken van de termijn die de Vlaamse Nutsregulator bepaalt, in gebreke blijft. De dwangsom mag niet minder dan 250 euro per dag
bedragen, noch meer dan 250.000 euro per dag, noch mag de dwangsom in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is.
```

### flemish-energy-decree-2009 p-25ab17a2d359ba8d5e4db6b8 (cited by lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524)

```text
De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder bij het niet-naleven van de termijnen voor de heraansluiting van de elektriciteits- of aardgastoevoer, voor de toevoer van thermische energie en voor de herinschakeling van de stroombegrenzer in de budgetmeter een administratieve geldboete op van 1000 euro per dag die de termijn, vermeld in artikel 6.1.2, § 3, of artikel 6.2.2, § 3, overschrijdt, tenzij de netbeheerder of de koude- of warmtenetbeheerder kan aantonen dat de oorzaak van de overschrijding van de termijn niet aan hem te wijten is.
```

### flemish-energy-decree-2009 p-6d4d4f834712c3396b00b5e8 (context by lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524)

```text
§ 1. De Vlaamse Nutsregulator legt aan een certificaatplichtige de volgende administratieve boete op :
1° een boete van :
a) 125 euro per groenestroomcertificaat dat de certificaatplichtige tot en met 31 maart 2012 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.10;
b) 118 euro per groenestroomcertificaat dat de certificaatplichtige op 31 maart 2013 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.10;
c) 100 euro per groenestroomcertificaat dat de certificaatplichtige na 31 maart 2013 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.10;
2° een boete van :
a) 41 euro per warmtekrachtcertificaat dat de certificaatplichtige tot en met 31 maart 2015 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.11;
b) 38 euro per warmtekrachtcertificaat dat de certificaatplichtige na 31 maart 2015 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.11.
3° een boete van 125 euro per groenewarmtecertificaat dat de certificaatplichtige te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.2.3.
§ 1/1. [... vernietigd bij arrest Grondwettelijk Hof nr. 154/2013 van 13 november 2013].
```

### flemish-energy-decree-2009 p-3084e3419ea2cb18623c37c2 (context by lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524)

```text
§ 1. Tenzij dit decreet in een specifieke procedure voorziet, kan de Vlaamse Nutsregulator elke natuurlijke persoon of rechtspersoon schriftelijk in gebreke stellen bij niet-naleving van de bepalingen van titel IV, IV/1, V, VI hoofdstuk I tot en met IV van titel VII en artikel 13.1.2, van dit decreet en de bijbehorende uitvoeringsbesluiten, met inbegrip van de tariefmethodologie, vermeld in artikel 4.1.30, de technische reglementen en het technisch reglement warmte- of koudenetten.
```

### flemish-energy-decree-2009 p-9d3fc8f968acf69ff3990a5d (cited by lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524)

```text
§ 2. De Vlaamse Nutsregulator kan de persoon die in gebreke werd gesteld overeenkomstig § 1 en werd gehoord of daartoe naar behoren werd opgeroepen, een van de administratieve geldboetes, vermeld in artikel 13.3.2, 13.3.3, 13.3.4 of 13.3.6, opleggen. De Vlaamse Nutsregulator zorgt ervoor dat er in deze gevallen geen kennelijke wanverhouding bestaat tussen de feiten die aan de administratieve boete ten grondslag ligt en de administratieve boete die op grond van die feiten wordt opgelegd.
De Vlaamse Nutsregulator legt de persoon die in gebreke werd gesteld wegens niet-naleving van de artikelen 7.1.10, 7.1.11 of 7.2.3, en werd gehoord of daartoe naar behoren werd opgeroepen, de administratieve boete op, voorzien in artikel 13.3.5.
```

### flemish-energy-decree-2009 p-0c8acf75d03b48670a47760c (cited by lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524)

```text
§ 3. Het opleggen van de administratieve boete wordt aan de betrokkene meegedeeld in een met redenen omklede aangetekende brief, met verwijzing naar de bepalingen die van toepassing zijn, de hoogte van de administratieve boete en in voorkomend geval de berekening ervan, en de beroepsmogelijkheid.
```

### flemish-energy-decree-2009 p-e48599abf57e0ea9ceae1a1a (context by lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524)

```text
§ 4. ...
```

### flemish-energy-decree-2009 p-3697a1e0154b824ae878e05b (context by lk-e7cd306c-1d43-45c1-a116-aa5bbdac84e6)

```text
§ 7. Op het dwangbevel zijn de bepalingen van deel V van het Gerechtelijk Wetboek houdende bewarend beslag en middelen tot tenuitvoerlegging van toepassing.
```

### flemish-energy-decree-2009 p-9a082e4e22c8a6cf80bc3cc0 (cited by lk-e7cd306c-1d43-45c1-a116-aa5bbdac84e6)

```text
§ 1. Als het VEKA vaststelt dat, in strijd met artikel 7.7.2, de door de Vlaamse Regering vastgestelde verplichtingen voor ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen inzake het rationaliseren van hun energiegebruik en het gebruikmaken van hernieuwbare energietechnologieën niet werden gerespecteerd, dan kan het VEKA aan de onderneming, niet-commerciële instelling en publiekrechtelijke rechtspersoon op wie de verplichting rust een administratieve geldboete opleggen van 1000 euro tot en met 500.000 euro.
Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd.
Als die onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 7.7.2 vastgestelde verplichting is voldaan.
§1/1. Als het VEKA vaststelt dat de meldingen, vermeld in artikel 7.7.2, §10, niet zijn uitgevoerd, maant het VEKA de rechtspersoon die die meldingsplicht heeft, aan om binnen een vastgestelde termijn de meldingsplicht na te leven.
Als de rechtspersoon die die meldingsplicht heeft, in gebreke blijft en de termijn die het VEKA heeft vastgesteld, vermeld in het eerste lid, verstreken is, legt het VEKA, in afwijking van artikel 13.4.11, §1, 3°, de rechtspersoon die die meldingsplicht heeft, een administratieve geldboete op in de vorm van een dwangsom. Die dwangsom bedraagt 100 euro per dag dat de vastgestelde termijn, vermeld in het eerste lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-6fc34a970760033eaa13d604 (cited by lk-e7cd306c-1d43-45c1-a116-aa5bbdac84e6)

```text
§ 2. De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-7fab63d6c8ab39e82b632836 (context by lk-e7cd306c-1d43-45c1-a116-aa5bbdac84e6)

```text
Bij de opmaak van haar lokaal verwarmings- en koelingsplan, houdt elke gemeente, vermeld in artikel 4/1.4.1, §1, minstens rekening met de hierna volgende verplichtingen. Het lokaal verwarmings- en koelingsplan:
1° is gebaseerd op de informatie en gegevens die worden verstrekt in de uitgebreide verwarmings- en koelingsbeoordeling die deel uitmaakt van het nationale energie- en klimaatplan en de actualiseringen, vermeld in verordening (EU) 2018/1999 van het Europees Parlement en de Raad van 11 december 2018 inzake de governance van de energie-unie en van de klimaatactie, tot wijziging van Verordeningen (EG) nr. 663/2009 en (EG) nr. 715/2009 van het Europees Parlement en de Raad, Richtlijnen 94/22/EG, 98/70/EG, 2009/31/ EG, 2009/73/EG, 2010/31/EU, 2012/27/EU en 2013/30/EU van het Europees Parlement en de Raad, Richtlijnen 2009/119/EG en (EU) 2015/652 van de Raad, en tot intrekking van Verordening (EU) nr. 525/2013 van het Europees Parlement en de Raad;
2° geeft een raming en een overzicht van het potentieel om de energie-efficientie te verhogen, onder meer door de inzetbaarheid van stadsverwarming bij lage temperatuur, door hoogrenderende warmte-krachtkoppeling, en door terugwinning van restwarmte, en om hernieuwbare energie in verwarming en koeling te gebruiken in dat specifieke gebied;
3° is in overeenstemming met het energie-efficiëntie-eerstbeginsel;
4° bevat een strategie voor het gebruik van het overeenkomstig punt 1° en 2° geïdentificeerde potentieel;
5° wordt voorbereid met medewerking van alle betrokken regionale of lokale belanghebbenden en met participatie van het grote publiek, met inbegrip van exploitanten van lokale energie-infrastructuur;
6° biedt de gelegenheid aan alle betrokken partijen, met inbegrip van publieke en private belanghebbenden, om deel te nemen aan de opstelling ervan;
7° houdt rekening met de relevante bestaande energie-infrastructuur;
8° houdt rekening met de gemeenschappelijke behoeften van lokale gemeenschappen en meerdere lokale besturen;
9° beoordeelt de rol van energiegemeenschappen en andere door de consument gedragen initiatieven die actief kunnen bijdragen aan de uitvoering van lokale verwarmings- en koelingsprojecten;
10° omvat een analyse van verwarmings- en koelingsapparaten en -systemen in lokale gebouwenbestanden, waarbij rekening wordt gehouden met het gebiedsspecifieke potentieel voor energie-efficiëntiemaatregelen, en de slechtst presterende gebouwen en de behoeften van kwetsbare huishoudens worden aangepakt;
11° schat in hoe de uitvoering van de beleidslijnen en maatregelen kan worden gefinancierd, en merkt financiële mechanismen aan die consumenten in staat stellen over te stappen op verwarming en koeling op basis van hernieuwbare energie;
12° omvat een traject ter verwezenlijking van de in de plannen bepaalde doelstellingen in overeenstemming met klimaatneutraliteit en toezicht op de voortgang van de uitvoering van de vastgestelde beleidslijnen en maatregelen;
13° is erop gericht uiterst efficiënte alternatieven de plaats te laten innemen van oude en inefficiënte verwarmings- en koelingsapparaten in gebouwen van overheidsinstanties, met als doel de uitfasering van fossiele brandstoffen;
14° beoordeelt en houdt rekening met potentiële synergieën met de plannen van naburige gemeenten om gezamenlijke investeringen en kostenefficiëntie aan te moedigen.
De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de inhoud van het lokaal verwarmings- en koelingsplan, vermeld in het eerste lid. De Vlaamse Regering kan daarnaast nadere regels vastleggen met betrekking tot de verplichtingen, vermeld in het eerste lid.
```

### flemish-energy-decree-2009 p-48f867a62d4c878b2f9c9e7b (cited by lk-e7cd306c-1d43-45c1-a116-aa5bbdac84e6)

```text
§1. De Vlaamse Regering kan aan ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen verplichtingen opleggen om hen aan te zetten hun energiegebruik te rationaliseren en gebruik te maken van hernieuwbare energietechnologieën.
```

### flemish-energy-decree-2009 p-c90d6c7861929bddfa7cc24b (cited by lk-e7cd306c-1d43-45c1-a116-aa5bbdac84e6)

```text
§2. De verplichtingen, vermeld in § 1, omvatten :
1° het opzetten van een energieboekhouding;
2° het uitvoeren van rendabele investeringen, die al dan niet ter kennis worden gebracht door een energieaudit, een energieplan of een energiestudie;
3° het periodiek dan wel eenmalig laten opmaken van een energieaudit, een energieplan en/of een energiestudie door een energiedeskundige;
4° het implementeren van een energiebeheersysteem.
De Vlaamse Regering kan voor een of meer van de voorgaande verplichtingen vrijstelling verlenen en/of de periodiciteit bepalen.
```

### flemish-energy-decree-2009 p-683b343b1642b4c54ec45024 (context by lk-e7cd306c-1d43-45c1-a116-aa5bbdac84e6)

```text
§3. De Vlaamse Regering bepaalt de nadere regels met betrekking tot de rendabele investeringen. De Vlaamse Regering evalueert om de vier jaar en voor het eerst in 2012 de definitie van rendabele investeringen, zoals bepaald in artikel 1.1.3, 111°. De Vlaamse Regering wordt gemachtigd om na evaluatie een nieuwe interne rentevoet na belastingen vast te leggen.
```

### flemish-energy-decree-2009 p-c62be3865430a1f96ce48a88 (context by lk-e7cd306c-1d43-45c1-a116-aa5bbdac84e6)

```text
§1. Als het VEKA vaststelt dat in strijd met artikel 12.3.1 de door de Vlaamse Regering vastgestelde verplichting om jaarlijks te rapporteren over de energieverbruiks- en productiegegevens en fysische kenmerken van de gebouwen in gebruik, eigendom, erfpacht of opstal van openbare besturen niet tijdig of niet waarheidsgetrouw werd gerespecteerd, kan het VEKA aan het openbaar bestuur op wie de verplichting rust een administratieve geldboete opleggen van 500 euro tot en met 50.000 euro.
Het VEKA kan ook een nieuwe termijn vastleggen waarin de verplichtingen, vermeld in het eerste lid, moeten worden nageleefd.
Als het openbaar bestuur in gebreke blijft als de termijn, vermeld in het tweede lid, is verstreken, kan het VEKA het openbaar bestuur een administratieve geldboete opleggen in de vorm van een dwangsom. De voormelde dwangsom bedraagt 50 euro per dag dat de termijn, vermeld in het tweede lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-9c18a48977803fd916414ca1 (context by lk-e7cd306c-1d43-45c1-a116-aa5bbdac84e6)

```text
§ 2. Binnen een termijn van dertig dagen na de betekening van de beslissing van het VEKA, kan de betrokken verslaggever bij wege van aangetekend schrijven met ontvangstbewijs beroep aantekenen bij de minister. De verslaggever kan vragen om gehoord te worden.
De minister of zijn gemachtigde neemt een beslissing binnen een termijn van dertig dagen, die ingaat op de dag waarop het beroep is ontvangen.
Als de minister of zijn gemachtigde zijn beslissing niet heeft betekend binnen de in het vorige lid bepaalde termijn, wordt ervan uitgegaan dat het beroep werd ingewilligd.
```

### flemish-energy-decree-2009 p-99e5af68e6edc6cf584259e7 (cited by lk-e7cd306c-1d43-45c1-a116-aa5bbdac84e6)

```text
§ 1. Het bedrag van de verschuldigde administratieve geldboete wordt aan de betrokkene meegedeeld per aangetekende zending, met vermelding van de redenen waarom de boete wordt opgelegd en met verwijzing naar de artikelen die van toepassing zijn. In voorkomend geval wordt de berekening bijgevoegd.
Indien de betrokkene het oneens is met de sanctie kan hij, binnen dertig dagen na de kennisgeving, vermeld in het eerste lid, het VEKA van zijn tegenargumenten op de hoogte brengen per aangetekende zending. Na het verstrijken van die termijn is de beslissing definitief.
Het VEKA kan zijn beslissing herroepen of het bedrag van de administratieve geldboete aanpassen als die tegenargumenten gegrond blijken te zijn. In dat geval vindt binnen de dertig dagen na het ontvangen van de tegenargumenten van de betrokkene een nieuwe kennisgeving plaats.
```

### flemish-energy-decree-2009 p-3c97ca3c283912f4ee4719c3 (cited by lk-e7cd306c-1d43-45c1-a116-aa5bbdac84e6)

```text
§ 2. Na de kennisgeving, vermeld in § 1, moet de administratieve geldboete binnen zestig dagen betaald worden.
Het VEKA kan uitstel van betaling verlenen voor een termijn die het zelf bepaalt.
```

### flemish-energy-decree-2009 p-5d326a5954229dc86cf02802 (context by lk-e7cd306c-1d43-45c1-a116-aa5bbdac84e6)

```text
§ 3. Indien de betrokkene in gebreke blijft bij het betalen van de administratieve geldboete, wordt de geldboete bij dwangbevel ingevorderd.
Het dwangbevel wordt geviseerd en uitvoerbaar verklaard door een ambtenaar die daartoe door de Vlaamse Regering wordt aangewezen.
Het dwangbevel wordt betekend bij gerechtsdeurwaardersexploot of per aangetekende zending. Op het dwangbevel zijn de bepalingen van toepassing van deel V van het Gerechtelijk Wetboek houdende bewarend beslag en middelen tot tenuitvoerlegging.
```

### flemish-energy-decree-2009 p-7cf65eddd6ef23384d538859 (cited by lk-eb12cca9-ef51-4520-bbe0-22c989c3a8fb, lk-f5e4498b-7b72-44ae-af21-8c5942dd5dd2)

```text
§ 1. Het VEKA houdt een databank voor energiegebruik en energieproductie bij. De databank bevat gegevens met betrekking tot de gebouwen in het Vlaamse Gewest, hun ligging, hun verwarmingsinstallaties, de bijhorende energieopwekkingsinstallaties, en de energieproductie en het energieverbruik bij die gebouwen. De Vlaamse Regering bepaalt welke gegevens in die databank worden bijgehouden, doorgestuurd en opgenomen. Voor de unieke identificatie van de betrokken gebouweigenaars, huurders en houders van een zakelijk recht en van de personen op wie in het kader van deze databank verplichtingen rusten, kunnen de identificatiegegevens waaronder het ondernemingsnummer, het rijksregisternummer of het BIS-nummer, de naam en het adres opgevraagd en verwerkt worden.
De databank heeft de volgende doelstellingen:
1° de voorbereiding van het Vlaamse energie- en klimaatbeleid ondersteunen, en dat beleid monitoren en evalueren;
2° aan de rapporteringsvereisten inzake energie- en klimaat voldoen die in de federale, gewestelijke en Europese regelgeving zijn opgenomen;
3° de Vlaamse en Europese doelstellingen inzake energieen klimaatbeleid volgen;
4° data voor beleidsmatig wetenschappelijk onderzoek rond energie en klimaat aanleveren;
5° data voor communicatie en sensibilisering ter beschikking stellen;
6° informatievragen van derden over energie en klimaat beantwoorden;
7° de evolutie van de verduurzaming van de verwarming van het gebouwenpark volgen;
8° het volgen en handhaven van verplichtingen die aan installateurs, gebouweigenaars, huurders en houders van een zakelijk recht worden opgelegd voor de verwarmingsinstallaties in het gebouw;
8°/1 het volgen en handhaven van verplichtingen die aan afnemers, gebouweigenaars, erfpachters of opstalhouders worden opgelegd door of krachtens artikel 7.7.3;
8°/2 de verplichtingen volgen en handhaven die aan ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen wor-den opgelegd krachtens artikel 7.7.2;
9° energiefraude opsporen en detecteren;
10° de evolutie van hernieuwbaar en niet-hernieuwbaar energiegebruik van het residentiële en niet-residentiële gebouwenpark volgen;
11° de evolutie van hernieuwbare energieproductie van het residentiële en niet-residentiële gebouwenpark volgen;
12° gegevens ter beschikking stellen voor het opmaken van een energieprestatiecertificaat voor residentiële en niet-residentiële gebouwen;
13° de renovatieverplichting die aan gebouweigenaars, erfpachters of opstalhouders van residentiële en niet-residentiële gebouwen wordt opgelegd, volgen en handhaven;
14° de minimale eis voor het energieprestatielabel die aan gebouweigenaars, erfpachters of opstalhouders van residentiële en niet-residentiële gebouwen wordt opgelegd, bijsturen;
15° de verplichtingen volgen en handhaven voor energiedeskundigen, die gel-den bij de opmaak van een energieprestatiecertificaat voor niet-residenti-ele gebouwen.
```

### flemish-energy-decree-2009 p-915fff20ce85f1ea509c6954 (cited by lk-eb12cca9-ef51-4520-bbe0-22c989c3a8fb, lk-f5e4498b-7b72-44ae-af21-8c5942dd5dd2)

```text
§ 2. De gegevens in de databank voor energiegebruik en energieproductie zijn alleen toegankelijk voor de diensten van de Vlaamse overheid, de betrokken gemeente, de gebouweigenaar en de betrokken houder van een zakelijk recht. Elke houder van een zakelijk recht kan een derde machtigen om de gegevens in de databank te raadplegen en aan te vullen.
In afwijking van het eerste lid, zijn de gegevens die in de databank worden verwerkt voor de doelstelling, vermeld in paragraaf 1, tweede lid, 8°/1, alleen toegankelijk voor het VEKA, de Vlaamse Belastingdienst, de gebouweigenaar en de betrokken houder van een zakelijk recht. Elke houder van een zakelijk recht kan een derde machtigen om de gegevens in de databank te raadplegen en aan te vullen.
De Vlaamse Regering kan nadere voorwaarden bepalen voor de gegevens die worden vrijgegeven en met betrekking tot welke gegevens de personen of instellingen, vermeld in het eerste en tweede lid, toegang hebben. De Vlaamse Regering bepaalt de voorwaarden voor de toegang, de verkrijging en het gebruik van de verwerkte gegevens. Ze bepaalt ook de algemene organisatorische en technische maatregelen die genomen worden om de kwaliteit, de vertrouwelijkheid en de veiligheid van de gegevens te garanderen.
De Vlaamse Regering bepaalt de categorieën van persoonsgegevens die in de databank voor energiegebruik en energieproductie worden verwerkt.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2009 p-eb020533096177daaadc3140 (context by lk-eb12cca9-ef51-4520-bbe0-22c989c3a8fb, lk-f5e4498b-7b72-44ae-af21-8c5942dd5dd2)

```text
§ 3. In afwijking van paragraaf 2 kan het VEKA in het kader van statistische en wetenschappelijke doeleinden geanonimiseerde gegevens uit de databank voor energiegebruik en energieproductie ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt de voorwaarden voor het gebruik van die gegevens.
```

### flemish-energy-decree-2009 p-16da8dfe6a2187ba8f4ebe7b (context by lk-eb12cca9-ef51-4520-bbe0-22c989c3a8fb)

```text
De Vlaamse Regering kan verplichtingen opleggen aan elke beheerder van een warmte- of koudenet, beheerder van een waterstofleiding of -net voor de distributie of het vervoer van waterstof, beheerder van een kleinschalige waterstofopslaginstallatie, beheerder van een distributienet, transmissienet, aardgasdistributienet, vervoersnet, gesloten distributienet, directe lijn, directe leiding, privédistributienet en net als vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet, elke waterstofproducent en verbruiker van waterstof, elke energieverbruiker met een verbruik van minstens 10 terajoule, elke energieleverancier en elke exploitant van een energie-opwekkingsinstallatie, om het VEKA accurate, volledige en consistente mededeling te doen van noodzakelijke gegevens voor het opmaken van het energierapport en voor de onderbouwing van het Vlaamse beleid inzake rationeel energiegebruik, hernieuwbare energiebronnen en klimaatverandering en voor het sociale energiebeleid. De Vlaamse Regering legt de eisen vast inzake accuraatheid, volledigheid en consistentie. De te verstrekken gegevens hebben minstens betrekking op :
1° de afname en het verbruik van energie door objectief omschreven categorieën van afnemers van elektriciteit, aardgas, thermische energie en andere energiebronnen en het verbruiksprofiel van die afnemers;
2° de kenmerken van energie-opwekkingsinstallaties en de hoeveelheid verwerkte en opgewekte energie in die installaties;
3° de hoeveelheid waterstof verbruikt door een rechtspersoon, evenals de wijze waarop die werd geproduceerd;
4° de hoeveelheid waterstof geproduceerd door een waterstofproducent, evenals de wijze waarop die werd geproduceerd;
5° de hoeveelheid waterstof geïnjecteerd op of afgenomen van een waterstofleiding of -net, evenals de wijze waarop die werd geproduceerd;
6° de hoeveelheid waterstof opgeslagen in of afgenomen van een klein- schalige waterstofopslaginstallatie, evenals de wijze waarop die werd geproduceerd.
De Vlaamse Regering bepaalt de categorie-indeling, de rapporteringstermijn en -wijze van de gegevens.
```

### flemish-energy-decree-2009 p-1d857a2a62193a549d9658af (context by lk-ef80f0f7-c2dc-428c-a04c-3aa5b8de45dc, lk-f4a685ae-c821-4c45-9b80-66fb26136876)

```text
Iedere beheerder van het gesloten distributienet maakt de geldende tarieven en voorwaarden voor de aansluiting op zijn net bekend aan de achterliggende netgebruikers.
```

### flemish-energy-decree-2009 p-a8d224bac3db9b96f610a209 (cited by lk-ef80f0f7-c2dc-428c-a04c-3aa5b8de45dc, lk-f4a685ae-c821-4c45-9b80-66fb26136876)

```text
De gebruikers van een privédistributienet hebben alleen met de beheerder van het privédistributienet een contractuele relatie, en niet met de distributienetbeheerder, de beheerder van het plaatselijk vervoersnet van elektriciteit, de transmissienetbeheerder of de beheerder van het vervoersnet waarop het privédistributienet aangesloten is.
De distributienetbeheerder, de beheerder van het plaatselijk vervoersnet van elektriciteit, de transmissienetbeheerder of de beheerder van het vervoersnet heeft alleen met de beheerder van het privédistributienet aangesloten op zijn net een reglementaire of contractuele relatie, en niet met de gebruikers van dat privédistributienet.
Het privédistributienet is op elk moment slechts via één aansluitingspunt verbonden met het distributienet, het plaatselijk vervoersnet van elektriciteit, het transmissienet of het vervoersnet, tenzij de betrokken beheerders toestemming verlenen voor een meervoudige verbinding.
```

### flemish-energy-decree-2009 p-a33c1534206bd9495eacf3e0 (context by lk-ef80f0f7-c2dc-428c-a04c-3aa5b8de45dc, lk-f4a685ae-c821-4c45-9b80-66fb26136876)

```text
De beheerder van een privédistributienet is verantwoordelijk voor het beheer en onderhoud van zijn privédistributienet.
```

### flemish-energy-decree-2009 p-06e98f08af011158dcbcd225 (context by lk-ef80f0f7-c2dc-428c-a04c-3aa5b8de45dc, lk-f4a685ae-c821-4c45-9b80-66fb26136876, lk-f8309631-9650-4389-a7f3-c58ea029d981)

```text
§ 4. Tegen een weigering, opschorting of beëindiging van toegang tot het gesloten distributienet kan overeenkomstig artikel 4.1.36, zonder voorafgaande bemiddeling, een geschillenbeslechtingsprocedure gevoerd worden bij de Vlaamse Nutsregulator.
Als de Vlaamse Nutsregulator oordeelt dat de weigering, opschorting of beëindiging van de toegang onterecht was, geeft de beheerder van het gesloten distributienet de betrokken persoon alsnog of opnieuw toegang tot zijn net.
Als de Vlaamse Nutsregulator oordeelt dat de weigering, opschorting of beëindiging van de toegang terecht was, heeft de betrokken persoon de mogelijkheid zich te wenden tot de beheerder van het net waaraan het gesloten distributienet gekoppeld is.
```

### flemish-energy-decree-2009 p-676f6c7ad2801aa2cc389340 (cited by lk-ef80f0f7-c2dc-428c-a04c-3aa5b8de45dc, lk-f4a685ae-c821-4c45-9b80-66fb26136876, lk-f8309631-9650-4389-a7f3-c58ea029d981)

```text
§ 1. De aanleg en het beheer van een privédistributienet is principieel verboden.
```

### flemish-energy-decree-2009 p-73c4159b553688da0b29791b (cited by lk-ef80f0f7-c2dc-428c-a04c-3aa5b8de45dc, lk-f4a685ae-c821-4c45-9b80-66fb26136876, lk-f8309631-9650-4389-a7f3-c58ea029d981)

```text
§ 2. In afwijking van paragraaf 1 is de aanleg en het beheer van volgende privédistributienetten toegelaten :
1° privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd, zoals bij garageverhuur, bij verhuur van een studentenkamer, een verblijfplaats in een recreatie- of vakantiepark, een kamer in een rusthuis, de terbeschikkingstelling van een standplaats bij markten, evenementen en kermissen;
2° laadpunten voor voertuigen.
Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is. De netbeheerder beslist over de toestemming binnen een termijn van zestig dagen na ontvangst van de aanvraag. Als de netbeheerder oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de netbeheerder aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel.
Als door de aanleg van een privédistributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is.
```

### flemish-energy-decree-2009 p-e3eaad15925407f74be605a1 (context by lk-ef80f0f7-c2dc-428c-a04c-3aa5b8de45dc, lk-f4a685ae-c821-4c45-9b80-66fb26136876, lk-f8309631-9650-4389-a7f3-c58ea029d981)

```text
De door de Vlaamse Nutsregulator toegekende groenestroom-certificaten en warmtekrachtcertificaten worden geregistreerd in een centrale databank. De Vlaamse Regering bepaalt de specificaties die per certificaat in de centrale databank moeten worden vermeld.
Voor de uitvoering van zijn taken heeft het VEKA lees- en schrijfrecht in die centrale databank.
De netbeheerders en de transmissienetbeheerder hebben lees- en schrijfrecht in die centrale databank, wat betreft de uitvoering van de taken die hen door of krachtens artikel 7.1.3 zijn opgedragen.
Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal groenestroomcertificaten en warmte-krachtcertificaten dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend, actief openbaar gemaakt. De voormelde openbaar- making bevat al de volgende elementen per rechtspersoon:
1° het ondernemingsnummer, vermeld in artikel III.17 van het Wetboek van economisch recht, van de certificaatgerechtigde en ook de naam, het postnummer, de gemeente en het land die aan dat ondernemingsnummer of vergelijk- baar identificatienummer gekoppeld zijn;
2° het adres van de productie-installatie waar de certificaten terechtkomen, op basis van het postnummer van het vestigingsnummer of de andere lokalisatieparameter in het dossierbehandelingssysteem;
3° per productie-installatie en per ondernemingsnummer: het vermogen en de datum van indienstname, de technologie, het aantal groenestroomcertificaten en warmte-krachtcertificaten dat per jaar gedurende de vorige tien jaar is toe- gekend, en de minimumsteunwaarde ervan, vermeld in artikel 7.1.6 en 7.1.7 van dit decreet.
De Vlaamse Nutsregulator kan voor de unieke identificatie van de gebruikers van de databank het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opvragen en gebruiken.
De databank dient voor het verwerken en opvolgen van de aanvraag, de behandeling, de toekenning, de verhandeling, de vernietiging en de inlevering van groenestroomcertificaten en warmte-krachtcertificaten, alsook voor de handhaving van de certificatenverplichtingen, de verkoop van elektriciteit als groene stroom, en voor controle en transparantie van de certificatenmarkt, en de rapportering en controle van andere verplichtingen die door of krachtens titel V en VII van dit decreet worden ingesteld.
De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De persoonsgegevens die in het kader van het toekennen van groenestroomcertificaten of warmte-krachtcertificaten worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de groenestroomcertificaten of warmte-krachtcertificaten geldig zijn als bedoeld in artikel 7.1.5.
```

### flemish-energy-decree-2009 p-9fb54e94cb792bff29921f22 (context by lk-ef961a23-febd-4beb-85a0-25a771461ead)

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

### flemish-energy-decree-2009 p-b2ed84fcd3c122ab99417df9 (cited by lk-ef961a23-febd-4beb-85a0-25a771461ead)

```text
§ 1.Voor nieuwbouw gebouwen waarvoor EPB-eisen gelden als vermeld in artikel 11.1.1, § 1, dient de verslaggever namens de aangifteplichtige een EPB-aangifte in bij het VEKA binnen een termijn van twaalf maanden die ingaat van zodra een van de volgende voorwaarden is vervuld:
1° de ingebruikname van het gebouw, waarbij bij een nieuwbouw dit moment ten laatste steeds de eerste domiciliering van natuurlijke personen in een gebouw of de vestiging van een maatschappelijke zetel van een rechtspersoon in een gebouw is;
2° het beëindigen van de vergunnings- of meldingsplichtige werken of handelingen.
De EPB-aangifte wordt in elk geval ten laatste zes jaar na het verlenen van de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen of na het neerleggen van de melding ingediend.
In afwijking van het tweede lid dient in het geval bij de nieuwbouw van meerdere EPB-eenheden de stedenbouwkundige vergunning voor onbepaalde duur conform artikel 4.2.21 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 of de omgevingsvergunning voor stedenbouwkundige handelingen conform artikel 80 van het decreet van 25 april 2014 betreffende de omgevingsvergunning uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, de termijn van zes jaar, vermeld in het tweede lid, voor elke EPB-eenheid van die vergunning te worden gerekend per fase waaronder zij valt en waaronder de werken aan die EPB-eenheid het eerst werden gestart.
Voor de EPB-aangifte met betrekking tot gebouwen waarvan de stedenbouwkundige vergunning in 2006 werd aangevraagd, dient de verslaggever uiterlijk twaalf maanden na de ingebruikname van het gebouw en uiterlijk zes jaar na het verlenen van de stedenbouwkundige vergunning namens de aangifteplichtige een EPB-aangifte in bij het VEKA.
§ 1/1. Voor andere gebouwen dan de gebouwen, vermeld in paragraaf 1, waarvoor EPB-eisen gelden als vermeld in artikel 11.1.1, § 1, dient de verslaggever namens de aangifteplichtige een EPB-aangifte in bij het VEKA binnen een termijn van zes jaar na het verlenen van de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen of na het indienen van de melding.
Als de stedenbouwkundige vergunning voor onbepaalde duur, conform artikel 4.2.21 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, of de omgevingsvergunning voor stedenbouwkundige handelingen, conform artikel 80 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, wordt de termijn van zes jaar, vermeld in het eerste lid, in afwijking van het eerste lid, voor elke EPB-eenheid van die vergunning gerekend per fase waaronder ze valt en waaronder de werken aan die EPB-eenheid het eerst zijn gestart.
```

### flemish-energy-decree-2009 p-5316a914f85d802719b99a05 (context by lk-ef961a23-febd-4beb-85a0-25a771461ead)

```text
§ 2. De verslaggever houdt gedurende vijf jaar van elke door hem opgestelde EPB-aangifte een exemplaar, de bijbehorende plannen en bijlagen bij zich. Die documenten zijn ondertekend door de verslaggever en de aangifteplichtige. De verslaggever stelt op eenvoudig verzoek een exemplaar van de EPB-aangifte, de plannen en de bijlagen ter beschikking van het VEKA.
De aangifteplichtige houdt gedurende tien jaar een exemplaar van de EPB-aangifte, de bijhorende plannen en de bijlagen bij zich. Die documenten zijn ondertekend door de verslaggever en de aangifteplichtige. De aangifteplichtige stelt op eenvoudig verzoek een exemplaar van de EPB-aangifte, de plannen en de bijlagen ter beschikking aan het VEKA.
```

### flemish-energy-decree-2009 p-dc0111287a8ad2bdcb606fa2 (context by lk-f0c75c64-64e5-4c54-aa68-0aa3c558ec7f)

```text
§ 3. De Vlaamse Regering kan nadere regels bepalen voor de na te leven voorwaarden, de dossiersamenstelling en de te volgen procedure.
```

### flemish-energy-decree-2009 p-5eecf350562805ad30a86e1b (context by lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c)

```text
De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, de leveranciers, de transmissienetbeheerder, de beheerder van het vervoersnet en netbeheerders openbaredienst-verplichtingen opleggen inzake programma's ter bevordering van het rationeel energiegebruik en hernieuwbare energiebronnen, minimumnormen inzake rationeel energiegebruik bij hun afnemers en investeringen in kwalitatieve warmtekrachtinstallaties, installaties voor de productie van groene stroom, groenestroomcertificaten of warmtekrachtcertificaten.
In afwijking van artikel 4.1.10, eerste lid, kan de netbeheerder of zijn werkmaatschappij echter in het kader van de uitvoering van de hun op grond van dit artikel opgelegde openbaredienstverplichtingen en onder de door de Vlaamse Regering vastgestelde voorwaarden, gegevens verstrekken aan personen die daarvoor door de Vlaamse Regering zijn aangewezen. De voormelde gegevens omvatten minstens:
1° de identificatie- en contactgegevens van afnemers;
2° de EAN-code;
3° de categorie van afnemer.
```

### flemish-energy-decree-2009 p-a9a31b0952c59888273f8658 (cited by lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c)

```text
Worden gestraft met een geldboete van een tot vijfhonderd euro en/of een gevangenisstraf van één maand tot één jaar :
1° zij die krachtens dit decreet verrichte verificaties of onderzoeken van de Vlaamse Nutsregulator of van de Vlaamse Regering hinderen, weigeren de informatie te verstrekken die zij gehouden zijn mede te delen krachtens dit decreet, of bewust verkeerde of onvolledige informatie verstrekken;
2° zij die elektriciteit of aardgas leveren aan afnemers die aangesloten zijn op een distributienet of plaatselijk vervoernet van elektriciteit, zonder over een leveringsvergunning te beschikken;
3° ...
```

### flemish-energy-decree-2009 p-872740d7eda3b54a70223c28 (context by lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c)

```text
De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder voor een overtreding van de openbaredienstverplichtingen, opgelegd op basis van artikel 4.1.22, 2° tot en met 4°, en artikel 4/1.1.6, een administratieve geldboete op die niet minder bedraagt dan 1000 euro en niet meer dan 1% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het afgelopen jaar.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-99df833b74d2e002d6d4276e (context by lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c)

```text
Art. 76. Gevolgen van de veroordelingen uitgesproken in een andere lidstaat van de Europese Unie
De veroordelingen uitgesproken door de strafgerechten van een andere lidstaat van de Europese Unie worden in aanmerking genomen onder dezelfde voorwaarden als de veroordelingen uitgesproken door de Belgische strafgerechten en hebben dezelfde rechtsgevolgen als deze veroordelingen. Indien de wet bepaalde vereisten stelt aan de door deze veroordeling opgelegde straf, wordt elke gelijkwaardige straf in aanmerking genomen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (cited by lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (cited by lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c)

```text
Art. 78. Omzetting en bepaling van de strafmaat in bijzondere wetten die geen strafniveau bepalen
§ 1. Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:
1° indien het maximum van de hoofdstraf bestaat uit levenslange opsluiting of levenslange hechtenis, moet dit worden gelezen als een straf van niveau 8;
2° indien het maximum van de hoofdstraf bestaat uit meer dan twintig jaar opsluiting of hechtenis tot ten hoogste dertig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 7;
3° indien het maximum van de hoofdstraf bestaat uit meer dan vijftien jaar opsluiting of hechtenis tot ten hoogste twintig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 5;
4° indien het maximum van de hoofdstraf bestaat uit meer dan tien jaar opsluiting of hechtenis tot ten hoogste vijftien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 4;
5° indien het maximum van de hoofdstraf bestaat uit vijf jaar opsluiting of hechtenis tot ten hoogste tien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 3;
6° indien het maximum van de hoofdstraf bestaat uit meer dan drie jaar gevangenisstraf tot ten hoogste vijf jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 3;
7° indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2;
8° indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1;
9° indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1.
In afwijking van artikel 36, achtste lid, 1°, en artikel 38, negende lid, 1°, bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
Indien het maximum van de hoofdstraf bestaat uit een gevangenisstraf van ten hoogste zeven dagen of een geldboete van ten hoogste 25 euro, moet de strafbaarstelling als opgeheven worden beschouwd.
§ 2. Indien naast de hoofdstraffen bedoeld in paragraaf 1, eerste lid, 1° tot 8°, de bijzondere wet voorziet in een geldboete als bijkomende straf, bestaat het minimale en maximale bedrag van de geldboete, in afwijking van artikel 52, § 1, uit het bedrag dat in de bijzondere wet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete dat in de bijzondere wet respectievelijk is bepaald, verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
§ 3. De poging tot het plegen van het misdrijf bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°, is niet strafbaar.
§ 4. Behoudens indien de bijzondere strafwet een bepaling bevat die hoofdstuk VII van boek 1 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, is artikel 19 niet van toepassing op de misdrijven bestraft met een straf omschreven in paragraaf 1, eerste lid, 1° tot 8°.
§ 5. Behoudens indien de bijzondere strafwet een bepaling bevat die artikel 85 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°.
§ 6. Bij de keuze van de straf en de strafmaat binnen het na de toepassing van deze bepaling verkregen strafniveau legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald.
§ 7. Indien de bijzondere strafwet verwijst naar "misdaden", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 4, 5, 6, 7 of 8 is gesteld".
Indien de bijzondere strafwet verwijst naar "wanbedrijven", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 1, 2 of 3 is gesteld".
```

### criminal-code-book-1-introduction-act-2024-02-29 p-106075a4d6f6db30207f0222 (context by lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c)

```text
§ 8. Behoudens indien de wet anders bepaalt, moet in de wettelijke bepalingen die voor hun toepassing verwijzen naar een strafdrempel van een gevangenisstraf van minimum een jaar, deze verwijzing worden gelezen als een verwijzing naar een gevangenisstraf van niveau 2, bepaald door artikel 36."
HOOFDSTUK 3. - Wijzigingsbepalingen
Afdeling 1.
<Opgeheven bij W 2026-03-16/08, art. 125, 003; Inwerkingtreding : 31-08-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-f4efb026-1a3d-40da-8cfd-f7d80ea10c3c)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### flemish-energy-decree-2009 p-fec35aa385277d88b870c83e (context by lk-f6089f0e-d079-4ac3-bbc8-7833b456f45e)

```text
De Vlaamse Regering bepaalt de voorwaarden waaraan de energiehuizen moeten voldoen om in het kader van de taken, vermeld in artikel 9.1.1, door het Vlaamse Gewest te worden aanvaard.
Onverminderd het eerste lid voldoet elk energiehuis om als kredietbemiddelaar of kredietgever als vermeld in artikel 9.1.1, 1°, op te treden minstens aan de volgende voorwaarden:
1° het beschikt over rechtspersoonlijkheid;
2° het beschikt over de nodige expertise en kritische capaciteit op technisch, juridisch, financieel en boekhoudkundig vlak;
3° het kan werken volgens het derde-investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de door de Vlaamse Regering vastgestelde doelgroep;
4° het kan de sociale begeleiding van de door de Vlaamse Regering vastgestelde doelgroep garanderen.
```

### flemish-energy-decree-2009 p-ee9fc4812325e08dc7241f7a (cited by lk-f6089f0e-d079-4ac3-bbc8-7833b456f45e)

```text
§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige.
Als een gebouw dat gebouwd moet worden of in aanbouw is, door de aangifteplichtige wordt vervreemd voor een EPB-aangifte is ingediend, of als de omgevingsvergunning voor stedenbouwkundige handelingen door de aangifte- plichtige wordt overgedragen voor een EPB-aangifte is ingediend, wordt respectievelijk de nieuwe eigenaar of de nieuwe houder van de omgevingsvergunning voor stedenbouwkundige handelingen de nieuwe aangifteplichtige als aan de volgende voorwaarden is voldaan:
1° op het moment van de vervreemding of overdacht van de omgevingsvergunning voor stedenbouwkundige handelingen is het gebouw nog niet voorlopig opgeleverd;
2° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
3° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de oorspronkelijke aangifteplichtige is aangesteld, en dat is ondertekend door de verslaggever, de oorspronkelijke aangifteplichtige en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen instaat;
4° de oorspronkelijke aangifteplichtige stelt de nodige gegevens van werken die door hem of in zijn opdracht zijn uitgevoerd, ter beschikking van de nieuwe aangifteplichtige om de definitieve EPB-aangifte op te stellen.
De Vlaamse Regering kan nadere regels bepalen voor de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het tweede lid, 3°.
```

### flemish-energy-decree-2009 p-3d8f30a5d798ef5271921ad0 (context by lk-f6089f0e-d079-4ac3-bbc8-7833b456f45e)

```text
§ 2. In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:
1° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
2° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de promotor-bouwheer is aangesteld, en dat is ondertekend door de verslaggever, de promotor-bouwheer en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen zal instaan;
3° de promotor-bouwheer stelt na de beëindiging van de werken de nodige gegevens van de door hem of in zijn opdracht uitgevoerde werken, ter beschikking van de aangifteplichtige met het oog op het opstellen van de definitieve EPB-aangifte.
Het eerste lid is ook van toepassing op elke overeenkomst waarbij de Woningbouwwet van toepassing is of contractueel van toepassing is gemaakt.
De Vlaamse Regering kan nadere regels bepalen met betrekking tot de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het eerste lid, 2°.
```

### flemish-energy-decree-2009 p-8ab2659d91532284df06d9d4 (context by lk-f8309631-9650-4389-a7f3-c58ea029d981)

```text
92°/4 ...;
92° /5 onafhankelijke dienstverlener van flexibiliteit: een dienstverlener van flexibiliteit die niet is aangesloten bij de leverancier van de afnemer of die een afzonderlijke evenwichtsverantwoordelijke heeft die geen evenwichtsverantwoordelijke van de afnemer is;
93° ondernemingen : elke natuurlijke persoon die een zelfstandig beroep uitoefent, de vennootschappen met rechtspersoonlijkheid, de Europese economische samenwerkingsverbanden en de economische samenwerkingsverbanden die beschikken over een exploitatiezetel in het Vlaamse Gewest of die zich ertoe verbinden in het Vlaamse Gewest een exploitatiezetel te vestigen;
93° /1 onderneming in moeilijkheden: een onderneming die zich in één van de volgende situaties bevindt:
a) in het geval van een vennootschap met beperkte aansprakelijkheid: meer dan de helft van haar geplaatste aandelenkapitaal is verdwenen door de opgebouwde verliezen. Dit is het geval wanneer het in mindering brengen van de opgebouwde verliezen op de reserves en alle andere elementen die doorgaans worden beschouwd als een onderdeel van het eigen vermogen van de onderneming, een negatief cumulatief bedrag oplevert dat hoger is dan de helft van het geplaatste aandelenkapitaal;
b) in het geval van een onderneming waarin ten minste een aantal van de vennoten onbeperkt aansprakelijk zijn voor de schulden van de onderneming: meer dan de helft van het kapitaal van de onderneming zoals dat in de boeken van de onderneming is vermeld, is door de gecumuleerde verliezen verdwenen;
c) tegen de onderneming loopt een collectieve insolventieprocedure of de onderneming voldoet volgens het nationale recht aan de criteria om, op verzoek van haar schuldeisers, aan een collectieve insolventieprocedure te worden onderworpen;
d) wanneer de onderneming reddingssteun heeft ontvangen en de lening nog niet heeft terugbetaald of de garantie nog niet heeft beëindigd, dan wel herstructureringssteun heeft ontvangen en nog steeds in een herstructureringsplan zit;
e) in het geval van een onderneming die geen kmo is: wanneer de afgelopen twee jaar:
1) de verhouding tussen de schulden en het eigen vermogen van de onderneming meer dan 7,5 bedroeg; en
2) de op basis van de EBITDA bepaalde rentedekkingsgraad van de onderneming lager lag dan 1,0;
94° ondersteunende dienst: een dienst die nodig is voor de exploitatie van een transmissie- of distributienet, voor de elektriciteitsmarkt, met inbegrip van balanceringsdiensten en niet-frequentiegerelateerde ondersteunende diensten, maar uitgezonderd congestiebeheer;
94° /1 onderwijsinstelling: alle scholen, internaten, centra voor volwassenenonderwijs en voor basiseducatie, centra voor leerlingenbegeleiding, leersteuncentra, hogescholen en universiteiten, die gefinancierd, gesubsidieerd of erkend zijn door het Vlaams Ministerie van Onderwijs en Vorming;
95° onrendabele top : het productieafhankelijk gedeelte van de inkomsten dat nodig is om de netto contante waarde van een investering op nul te doen uitkomen en die berekend wordt aan de hand van een cashflowberekening;
96° openbaar bestuur: alle volgende organisaties en rechtspersonen:
a) de publieke organisaties;
b) de overheidsinstanties, in zoverre ze niet reeds vallen onder punt a);
97° openbaredienstverplichting : verplichting die betrekking heeft op de sociaaleconomische, ecologische of technische aspecten van de energievoorziening;
97°/0 overheidsinstantie:
a) de publieke organisaties, vermeld in punt 104°/1, a), b), c), d), e), f), g), l) en m);
```

### flemish-energy-decree-2009 p-f087d6bd40bd71aa217d0238 (cited by lk-f8309631-9650-4389-a7f3-c58ea029d981)

```text
b) de entiteiten die zowel rechtstreeks door de publieke organisaties, vermeld in punt a), worden gefinancierd en beheerd, maar die niet van industriële of commerciële aard zijn;
97° /0/1 peer-to-peerhandel in hernieuwbare energie: de verkoop van hernieuwbare energie tussen actieve afnemers door een overeenkomst met vooraf bepaalde voorwaarden voor de automatische uitvoering en afwikkeling van de transactie, rechtstreeks tussen deelnemers of indirect via een derde marktdeelnemer, zoals een aggregator;
97° /1 peil van de energetische prestatie van de schil (of S-peil): peil dat de energetische prestatie van de schil van de EPB-eenheid weergeeft zoals vastgelegd door de Vlaamse Regering;
98° peil van globale warmte-isolatie (of K-peil) : peil van de globale warmte-isolatie zoals dat gedefinieerd is volgens de Belgische norm of de door de Vlaamse overheid vastgelegde specificaties;
99° peil van primair energieverbruik (of E-peil) : peil dat de globale energetische prestatie weergeeft en uitgedrukt wordt door de verhouding van het karakteristiek jaarlijks primair energieverbruik tot een referentiewaarde;
99° /1 persoonsgegevens: persoonsgegevens, vermeld in artikel 4, 1), van de algemene verordening gegevensbescherming;
100° plaatselijk vervoernet van elektriciteit : het geheel van elektrische leidingen met een nominale spanning tot en met 70 kilovolt en de bijbehorende installaties, die gelegen zijn in het Vlaamse Gewest, dat voornamelijk gebruikt wordt om het vervoer van elektriciteit naar distributienetten mogelijk te maken en dat wordt vastgesteld overeenkomstig artikel 4.1.2;
100°/0 planningsbeslissing: strategische keuzes op hoog niveau met betrekking tot energiesystemen en niet-energiesectoren, met de nadruk op trends, haalbaarheid en de beoordeling van energieoplossingen;
100/0/1° PMV/z-Leningen: de naamloze vennootschap PMV/z-Leningen, meer bepaald de dochtervennootschap van PMV met ondernemingsnummer 0553.802.890, vermeld in de beslissing van de Vlaamse Regering van 20 juni 2014 betreffende de overdracht van aandelen Participatiefonds (PF) Vlaanderen aan PMV en beheervergoeding 2014;
100/1° primaire energie: energie uit hernieuwbare en niet-hernieuwbare bronnen die geen omzetting of transformatie heeft ondergaan;
101° primair energieverbruik : de totale hoeveelheid energie die Vlaanderen nodig heeft om aan de energiebehoefte te voldoen;
101/1° ...
101°/2 privédistributienet : een elektriciteitslijn, aardgasleiding of net voor distributie van elektriciteit of aardgas dat niet wordt uitgebaat door een door de Vlaamse Nutsregulator aangewezen distributienetbeheerder noch door de beheerder van het plaatselijk vervoersnet, en dat geen gesloten distributienet, directe lijn of directe leiding is;
102° producent : iedere natuurlijke persoon of rechtspersoon die elektriciteit opwekt, biogas produceert en/of aardgas wint, met uitsluiting van prosumenten;
103° promotor-bouwheer : een natuurlijke persoon of rechtspersoon die als geregelde werkzaamheid heeft om gebouwen op te richten, te laten oprichten of te verbouwen om ze onder bezwarende titel te vervreemden;
104° prosument: elektriciteitsdistributienetgebruiker met toegangspunt voor afname, al dan niet rechtstreeks op een transformator aangesloten, en met een decentrale productie-eenheid met een maximaal AC-vermogen kleiner dan of gelijk aan 10 kVA die hem in staat stelt elektriciteit te injecteren op het elektriciteitsdistributienet;
104°/1 publieke organisatie:
a) de federale overheid, inclusief de parastatalen;
b) de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen;
c) de provinciale overheden;
```

### flemish-energy-decree-2009 p-1127c4881fdb0f307cc248d5 (context by lk-f8309631-9650-4389-a7f3-c58ea029d981)

```text
d) de gemeentelijke overheden, inclusief de openbare centra voor maatschappelijk welzijn, de autonome gemeentebedrijven, de extern verzelfstandigde agentschappen, en verenigingen en vennootschappen voor maatschappelijk welzijn;
e) de intergemeentelijke samenwerkingsverbanden;
f) de politiezones;
g) de hulpverleningszones;
h) de overheidsbedrijven;
i) de onderwijsinstellingen;
j) de welzijnsvoorzieningen;
k) de gezondheidsvoorzieningen;
l) de polders en wateringen;
m) rechtspersonen opgericht op grond van een samenwerkingsakkoord dat
werd gesloten tussen:
1) de federale overheid en een of meer gewesten of gemeenschappen;
2) meerdere gewesten of gemeenschappen onderling;
105° rationeel energiebeheer : het geheel van handelingen die ondernomen worden om het energiegebruik te meten, te analyseren, te verminderen en te volgen met het oog op het verkrijgen van een rationeel energiegebruik, met inbegrip van het volgen van vormingsactiviteiten rond rationeel energiegebruik en het ondernemen van haalbaarheidsstudies voor de installatie van een energiezuinig product, systeem of een energiezuinige techniek;
106° rationeel energiegebruik : het zo efficiënt mogelijke gebruik van energie;
107° reconciliatie : onderlinge verrekening tussen marktpartijen op basis van het verschil tussen gealloceerde en werkelijk gemeten energiehoeveelheden;
108° ...
109° referentieproject : project voor het installeren en monitoren bij een eerste gebruiker, die niet de ontwikkelaar, fabrikant of distributeur is, van voor het Vlaamse Gewest nieuwe energiezuinige producten, technieken, systemen of hernieuwbare energietechnologieën of van voor het Vlaamse Gewest nieuwe toepassingen van energiezuinige producten, technieken, systemen of hernieuwbare energietechnologieën door de ontwikkelaar, fabrikant of distributeur ervan;
110° REG-actieplan : actieplan voor de bevordering van het rationeel energiegebruik, waarbij de acties minstens bestaan uit het geven van een financiële stimulans aan de afnemers voor het uitvoeren van maatregelen en uit het verlenen van informatie, waardoor de aandacht op de actie wordt gevestigd en de doelgroep de nodige informatie krijgt over de besparingsmogelijkheden ervan;
110° /1 relationele gegevens: gegevens die betrekking hebben op de verhouding tussen de netgebruiker en een marktpartij of tussen marktpartijen onderling;
```

### flemish-energy-decree-2009 p-93e90cd75056dca2b08e8a73 (context by lk-fc7b7505-bd2a-4539-b954-e315c56f8080)

```text
§ 1. De Vlaamse Regering kan een steunprogramma opstellen met tegemoetkomingen ten voordele van ondernemingen die ontwikkelaar, fabrikant of distributeur zijn van energiezuinige producten, technieken, systemen of hernieuwbare energietechnologieën, voor het uitvoeren van referentieprojecten.
```

### flemish-energy-decree-2009 p-586df201b46a69e8f3877521 (cited by lk-fc7b7505-bd2a-4539-b954-e315c56f8080)

```text
§ 2. Een onderneming, als vermeld in § 1, sluit met de eerste gebruiker een overeenkomst waarin het deel van de tegemoetkoming dat gegeven wordt om de investerings- en installatiekosten te dekken, wordt overgedragen aan de eerste gebruiker en waarin de gebruiker de onderneming toestaat om de resultaten van het project te gebruiken bij commercialisering.
```

### flemish-energy-decree-2009 p-82238a1f5889e16df86db364 (context by lk-fc7b7505-bd2a-4539-b954-e315c56f8080)

```text
De Vlaamse Regering kan een steunprogramma opstellen met tegemoetkomingen ten voordele van ondernemingen voor :
1° het voeren van sensibiliserings- en communicatieacties over rationeel energiegebruik, rationeel energiebeheer of hernieuwbare energietechnologieën;
2° de informatieverzameling en -verstrekking voor rationeel energiegebruik, rationeel energiebeheer of hernieuwbare energietechnologieën;
3° het organiseren van vormingsprojecten over rationeel energiegebruik, rationeel energiebeheer en hernieuwbare energietechnologieën.
```

