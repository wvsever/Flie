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
  "seconds": 13.0,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.4,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 }
]
```

## lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9

- inputSha256: `057afc71c09bd22337cf1ca90a03a44cf5318c53e832d29c5bf6e28a6bfe0d33`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context), flemish-dabm-decree-1995/p-726c8a726f96d8ab662d07fe (context), flemish-dabm-decree-1995/p-3ba4554a7fab5e107f0d3313 (cited), flemish-dabm-decree-1995/p-291f56bf02cf85c506305669 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9","kind":"threshold","title":"VLAREM II annex 1, subrubric 53.2 with the rubric 53 exception d (version from 3 November 2026 to 25 September 2027): dewatering technically necessary for works or for laying utilities, including returning the water to the ground and useful use up to 5000 m³ a year, is class 3 up to a net pumped volume of 30,000 m³ per classified installation or activity; above 30,000 m³ up to 180,000 m³ it is class 3 if the lowering stays within four metres below ground level and at most 1000 m³ a day is pumped, and class 2 if more than 1000 m³ a day is pumped or the lowering exceeds four metres for at least part of the dewatering; above 180,000 m³ it is class 1; outside protection zone type III a dewatering for works, utilities or an archaeological preliminary investigation of less than 1000 m³ a day and less than 10,000 m³ a year, with a lowering of at most four metres for at most fourteen days after start-up, is not classified","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld:"},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"(De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.)"},{"id":"e13","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ba4554a7fab5e107f0d3313","versionStart":"2017-02-23","quote":"Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist"},{"id":"e14","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ba4554a7fab5e107f0d3313","versionStart":"2017-02-23","quote":"Voor de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse of voor de verandering ervan is een meldingsakte vereist"}],"actor":{"text":"The operator of a dewatering technically necessary for carrying out works or laying utilities (who that is on a site, the contractor, a dewatering company or the client, depends on the facts and on the permit or notification).","evidenceIds":["e4"]},"action":{"text":"Must notify (class 3) or obtain an environmental permit (classes 2 and 1) for such dewatering according to its net pumped volume and the lowering of the groundwater level, unless exception d applies.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11","e13","e14"]},"conditions":[{"text":"Subrubric 53.2 includes returning dewatering water to the ground and useful use of up to 5000 m³ of dewatering water a year.","evidenceIds":["e4"]},{"text":"The flows in rubric 53 are the total capacity of all groundwater extractions that, with other installations, form one environmental-technical unit (art. 1.1.2), not the flow of a single pump or well.","evidenceIds":["e12"]}],"exceptions":[{"text":"Outside protection zone type III, a dewatering technically necessary for the complete realisation of works or the laying of utilities, or carried out in an archaeological preliminary investigation under the Immovable Heritage Decree of 12 July 2013, including returning the water to the ground, with a pumped flow of less than 1000 m³ a day and less than 10,000 m³ a year and a lowering of the groundwater level of at most four metres below ground level for at most fourteen days after start-up, is not classified (exception d); useful use of up to 5000 m³ of dewatering water a year is included in the exception.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Net pumped volume per classified installation or activity of at most 30,000 m³: class 3.","evidenceIds":["e5"]},{"text":"More than 30,000 m³ and at most 180,000 m³: class 3 where the lowering is limited to at most four metres below ground level and the net pumped volume is at most 1000 m³ a day; class 2 where the lowering is so limited but more than 1000 m³ a day is pumped; class 2 where the lowering is more than four metres below ground level for at least part of the dewatering.","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"More than 180,000 m³: class 1.","evidenceIds":["e11"]}],"limitations":["Rubric 53 is cited from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 (Codex article version 1553171, annex 1 'Rubriek 46 tot 56.2', from 3 November 2026 to 25 September 2027, passage p-616080d736b9a0de54f47319). The following version, from 26 September 2027 (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26, Codex article version 1517813, passage p-2401220003f4a1da2fe91e35), contains every quotation of this record unchanged, so the subrubric 53.2 classes and exception d read the same from 26 September 2027 unless a later amendment changes them; amendments after that version and the authentic Belgian Official Gazette text were not verified.","Only the description and the class (1, 2 or 3; class 3 is a notification, classes 1 and 2 need an environmental permit under DABM art. 5.2.1, § 6) are read from each row; the further columns (codes such as W, T, N) were not interpreted.","Whether a site lies in protection zone type III, the net pumped volume and the lowering of the groundwater level are facts of the dewatering and the permit or notification; Flie must not decide classification. Distinct from subrubric 53.5 (dewatering to make or keep constructions or grounds usable, lk-1c921da6-83f0-49c7-ba1f-d8f6931cccd6) and subrubric 53.1 (test dewatering, lk-c47525bf-329a-4925-ab9c-4a8bdcc775ca); exceptions a and b are in lk-fbaf7e1e-1c84-4de9-84ac-ad86d9875abe.","The sectoral conditions of subsection 5.53.6.1 for subrubric 53.2 (the cascade of art. 5.53.6.1.3 and the measuring, observation-well and pump-control duties of art. 5.53.6.1.2) are stated in other records, among them lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c (cascade order).","LR5 improvement 2026-12-24: split from the compound record lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-0578d454f81f696a39e38664) found joined the subrubric 53.2 classes with the cascade of art. 5.53.6.1.3; this record states the classification of subrubric 53.2 and the rubric 53 exception d, now quoted in full, including the archaeological preliminary investigation and the useful use of up to 5000 m³ a year (claude-w25-rev-a, MINOR). Quotations re-checked against the archived Codex texts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d","evidenceIds":["e4"],"note":"Atomic successor: the classification of subrubric 53.2 with rubric 53 exception d."}]}
```

## lk-8a43fc16-c66d-4ad0-bc22-21375e40fad0

- inputSha256: `214017789d8306c48fbf6f68471ae49cba6887a8f55c25d181ae814fa19bcef8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-992db88cff6442d32d8578d1 (context), flemish-vlarem-ii-1995/p-48a0550df67653b66af3af60 (cited), flemish-vlarem-ii-1995/p-2625dfa722af8f3bfa04aedd (cited), flemish-vlarem-ii-1995/p-04dafe22e5658c84e9462a04 (cited), flemish-vlarem-ii-1995/p-0f950b68798d1248e52b8b98 (cited), flemish-vlarem-ii-1995/p-ff4ebce8410efaade897122f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a43fc16-c66d-4ad0-bc22-21375e40fad0","kind":"exception","title":"VLAREM II art. 5.2.2.4.2 § 3 (version from 1 October 2019; subsection 5.2.2.4, installations for storing and treating non-hazardous solid waste): by way of derogation from § 1 (treatment on a liquid-tight floor of concrete or equivalent paving with a drainage system) and § 2 (storage on such a floor), inert waste and non-tar asphalt are stored and treated on a hardened, non-liquid-tight ground, without the need for liquid-tight paving","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48a0550df67653b66af3af60","versionStart":"2019-10-01","quote":"ART. 5.2.2.4.2. (vanaf 2019-10-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f950b68798d1248e52b8b98","versionStart":"2019-10-01","quote":"§ 3. In afwijking van § 1 en § 2 gebeurt het opslaan en behandelen van inerte afvalstoffen en niet-teerhoudend asfalt op een verharde niet-vloeistofdichte bodem, zonder dat die moet uitgerust zijn met een vloeistofdichte verharding."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2625dfa722af8f3bfa04aedd","versionStart":"2019-10-01","quote":"§ 1. Het behandelen gebeurt op een vloeistofdichte vloer die bestaat uit een betonnen of gelijkwaardige verharding met een afwateringssysteem."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-04dafe22e5658c84e9462a04","versionStart":"2019-10-01","quote":"De opslag van de afval-stoffen, al dan niet in containers, gebeurt op een vloeistofdichte vloer die bestaat uit een betonnen of gelijkwaardige verharding met een afwateringssysteem."}],"actor":{"text":"The operator of an installation for storing and treating non-hazardous solid waste (subsection 5.2.2.4).","evidenceIds":["e2"]},"action":{"text":"Stores and treats inert waste and non-tar asphalt on a hardened ground that is not liquid-tight; liquid-tight paving is not required for them.","evidenceIds":["e2"]},"conditions":[{"text":"The materials are inert waste or asphalt that contains no tar.","evidenceIds":["e2"]},{"text":"Derogates from § 1 (treatment takes place on a liquid-tight floor of concrete or equivalent paving with a drainage system) and from § 2 (storage of the waste, in containers or not, takes place on such a floor).","evidenceIds":["e3","e4","e2"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e1"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995); the passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.2.2.4.2 only as '01/10/2019 - ...' in its table of contents with no other version, and its text of these provisions is the same as in flemish-vlarem-ii-1995 (compared with soft hyphens disregarded); a consolidation is not the Belgian Official Gazette, whose texts were not read.","LR5 improvement 2026-12-24 (split from lk-e6905fb2-d89c-4a1a-b4aa-d77281c0dc05): this record states art. 5.2.2.4.2 § 3 only; the derogation is not tied to the permit mention of art. 5.2.2.4.1, which is stated in lk-3e85a7a4-ba4d-47fc-a1fd-0d332d501916, after two Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b). §§ 1, 2 and 4 to 7 of art. 5.2.2.4.2 were read in full: § 2 also requires orderly and safe storage under the approved work plan, § 5 avoiding long storage and large quantities, and § 7 forbids crushing construction and demolition waste in which asbestos cement is found by visual inspection; those rules are not claimed here.","Tar-containing asphalt and waste that is not inert are not covered by the derogation; how 'inert' and 'teerhoudend' are determined (definitions, VLAREMA, tar tests) was not checked.","Subsection 5.2.2.4 is headed 'Inrichtingen voor het opslaan en behandelen van ... ongevaarlijke vaste afvalstoffen' in the archived table of contents; which rubrics of the classification list it covers was not checked. Subsection 5.2.2.4bis (rubric 2.2.2, h): storage and treatment of waste from one specific construction, demolition or road work, for at most one year) has its own rules (arts. 5.2.2.4bis.1 to 5.2.2.4bis.10, read: only the stony fraction of construction and demolition waste and non-tar asphalt; storage, sorting, crushing and sieving only); whether subsection 5.2.2.4 also applies to such an installation was not established.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e6905fb2-d89c-4a1a-b4aa-d77281c0dc05","evidenceIds":["e2"],"note":"Atomic successor: art. 5.2.2.4.2 § 3 (floor derogation for inert waste and non-tar asphalt)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e1","e2"],"note":"VLAREM II art. 5.2.2.4.2 is archived in the version from 1 October 2019. The Flemish Government decree of 3 May 2019 (art. 48, 3° and 4°) changed only § 2 of this article, so the derogation in § 3 for inert waste and non-tar asphalt probably applied earlier; the older text is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-92e88f14-941a-4514-87c5-d19bbf6f3e76

- inputSha256: `126555f65576c00feb3268adb2861c634fbae1fb3d72670eabc7e3b3f6df997a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (context), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (cited), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (cited), flemish-vlarem-ii-1995/p-37eed3bb264da00dfff1e590 (context), flemish-vlarem-ii-1995/p-f983229eba08444a4a6e629f (cited), flemish-vlarem-ii-1995/p-1309ce0598ea5f664496fa23 (context), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (context), flemish-vlarem-ii-1995/p-5e6c12d37dc06a8a44cb0ee7 (context), flemish-vlarem-ii-1995/p-5aaf83faa9b0096411424869 (cited), flemish-vlarem-ii-1995/p-a1634b1c944b114de6e20a7b (context), flemish-vlarem-ii-1995/p-8650d85109c6ddb841583765 (context), flemish-vlarem-ii-1995/p-e1c7d90d00c103fc8f7291b2 (cited), flemish-vlarem-ii-1995/p-0b005421b0bf524ab8e5bcd0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92e88f14-941a-4514-87c5-d19bbf6f3e76","kind":"prohibition","title":"VLAREM II art. 5.17.3.3.9 § 5 (stores of dangerous gases in fixed tanks, version from 23 February 2017): it is prohibited to fill a fixed tank that shows visible defects that may harm safety, or that is not covered by a report of an approved body or an environmental expert in the discipline of containers for gases or dangerous substances showing that the store meets the regulatory rules and the imposed conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f983229eba08444a4a6e629f","versionStart":"2017-02-23","quote":"§5. Het is verboden een vaste houder te vullen die zichtbare gebreken vertoont die de veiligheid kunnen schaden of die niet het voorwerp uitmaakt van een verslag opgesteld door een erkend organisme of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, verslag waaruit blijkt dat de opslagplaats voldoet aan de reglementaire voorschriften en aan de opgelegde voorwaarden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb132bcccdcf5aa0f9698a4a","versionStart":"2014-10-04","quote":"§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1c7d90d00c103fc8f7291b2","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.9. (vanaf 2017-02-23)"}],"actor":{"text":"Operator of a store of dangerous gases in fixed tanks (rubric 17.1.2.2) and whoever fills it.","evidenceIds":["e1","e5"]},"action":{"text":"Does not fill a fixed tank that shows visible defects that may harm safety or that is not covered by a compliance report.","evidenceIds":["e5"]},"conditions":[{"text":"Applies to stores of dangerous gases in fixed tanks of rubric 17.1.2.2 in the scope of subsection 5.17.3.3 and, through art. 5.17.3.3.17, also to stores existing on 1 May 1999.","evidenceIds":["e1","e6","e7"]}],"timing":[{"text":"Article version from 23 February 2017.","evidenceIds":["e8"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists art. 5.17.3.3.9 with the version '23/02/2017 - ...'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.17.3.3.9 and art. 5.17.3.3.17 in its table of contents only with the version '23/02/2017 - ...' and art. 5.17.3.3.1 with the version '04/10/2014 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The federal royal decree of 21 October 1968 on stores of liquefied commercial propane, commercial butane or their mixtures in fixed unrefrigerated tanks, which art. 5.17.3.3.1 § 1 preserves, is archived as a Justel copy (propane-butane-stores-royal-decree-1968, text updated to 28 July 2005). Its publisher note says that it was repealed for the Flemish Community by a Flemish executive decree of 7 January 1992 (art. 813, 5°, from 1 January 1993) and that this decree was annulled by Council of State judgment no. 52.260 of 16 March 1995, not published in the Official Gazette. Its art. 15 has parallel filling rules (15.1 written instructions and an appointee who stays near the tank lorries and keeps attentive supervision; 15.4 hoses only in the open air; 15.5 no filling of a tank with visible safety defects; 15.6 no filling without a report of an approved body). Its current force in the Flemish Region and how it relates to art. 5.17.3.3.9 are not settled here.","LR5 improvement 2026-12-24 (split from lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a): this record states § 5 only.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a","evidenceIds":["e5"],"note":"Atomic successor: art. 5.17.3.3.9 § 5 (no filling of a defective tank or one without a compliance report)."}]}
```

## lk-95cded9e-65db-4a51-8f62-f79fcce67055

- inputSha256: `a003881e9acc62e0f7851273a74cf3c11799291789aeeb5c228fa928f500cab9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-fa22482c4c311e61d6dd5bb2 (context), flemish-vlarem-ii-1995/p-917f0bf88871c6f74453c16e (cited), flemish-vlarem-ii-1995/p-e545a9d6a667017793dee4cc (context), flemish-vlarem-ii-1995/p-b1247c6feb969ab80e2f4e4b (context), flemish-vlarem-ii-1995/p-324cd789d45b6f698ef64d1a (cited), flemish-vlarem-ii-1995/p-a524a4fb5ada49b4727ecf03 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-95cded9e-65db-4a51-8f62-f79fcce67055","kind":"obligation","title":"VLAREM II art. 5.32.8.3.1 (version from 1 October 2019; subsection 5.32.8.3, immersion and plunge baths, rubric 32.8): the bottom of an immersion bath (dompelbad) permitted or acknowledged after 1 October 2019 is slip-resistant","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-917f0bf88871c6f74453c16e","versionStart":"2019-10-01","quote":"ART 5.32.8.3.1. (vanaf 2019-10-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-917f0bf88871c6f74453c16e","versionStart":"2019-10-01","quote":"De bodem van een dompelbad dat vergund of geakteerd is na 1 oktober 2019, is slipwerend."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld."}],"actor":{"text":"The operator of a classified immersion bath within section 5.32.8 (rubric 32.8).","evidenceIds":["e3","e2"]},"action":{"text":"Ensures that the bottom of the immersion bath is slip-resistant.","evidenceIds":["e2"]},"conditions":[{"text":"Section 5.32.8 applies to the installations of rubric 32.8 of the classification list, except installations attached to hotels or apartment buildings that are not open to the public (art. 5.32.8.1.1).","evidenceIds":["e3"]},{"text":"An immersion bath (dompelbad) permitted or acknowledged (vergund of geakteerd) after 1 October 2019.","evidenceIds":["e2"]}],"timing":[{"text":"Applies to immersion baths permitted or acknowledged after 1 October 2019; article version from 1 October 2019.","evidenceIds":["e1","e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995); the passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.32.8.3.1 only as '01/10/2019 - ...' and art. 5.32.8.1.1 as '09/03/2024 - ...' in its table of contents with no other version, and its text of these provisions is the same as in flemish-vlarem-ii-1995 (compared with soft hyphens disregarded); a consolidation is not the Belgian Official Gazette, whose texts were not read.","LR5 improvement 2026-12-24 (split from lk-e84218fd-1ad5-4e0c-b849-c68abbac078a): this record states art. 5.32.8.3.1 only; art. 5.32.8.2.2.1 (hot-whirlpool subsection, 'zwembad' ambiguity) is stated in lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee.","Subsection 5.32.8.3 is headed 'Dompelbaden en plonsbaden', but the article names only immersion baths ('dompelbad'); whether it also covers plunge baths ('plonsbaden') is not claimed. The rules bind the operator; a pool builder is concerned only through the operator's order.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e84218fd-1ad5-4e0c-b849-c68abbac078a","evidenceIds":["e2"],"note":"Atomic successor: art. 5.32.8.3.1 (immersion baths)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-09","evidenceIds":["e3","e1"],"note":"Latest start among the quoted parts: VLAREM II art. 5.32.8.1.1, which excludes baths of hotels and apartment buildings not open to the public, is archived in the version from 9 March 2024. The rule on immersion baths, art. 5.32.8.3.1, has stood in this wording since 1 October 2019 and concerns baths permitted or acknowledged after that day, so it very probably applied from then."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9a38ce33-3804-474f-846a-c886e15eaa5b

- inputSha256: `4511ad4316f5fa64927076a0244245e1a95ca5b98d57f0c50992c8918d129f21`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (context), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (cited), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (cited), flemish-vlarem-ii-1995/p-2bebc1da23844a1b6dccd45b (context), flemish-vlarem-ii-1995/p-37eed3bb264da00dfff1e590 (cited), flemish-vlarem-ii-1995/p-f983229eba08444a4a6e629f (context), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (context), flemish-vlarem-ii-1995/p-5e6c12d37dc06a8a44cb0ee7 (context), flemish-vlarem-ii-1995/p-5aaf83faa9b0096411424869 (cited), flemish-vlarem-ii-1995/p-a1634b1c944b114de6e20a7b (context), flemish-vlarem-ii-1995/p-8650d85109c6ddb841583765 (context), flemish-vlarem-ii-1995/p-e1c7d90d00c103fc8f7291b2 (cited), flemish-vlarem-ii-1995/p-0b005421b0bf524ab8e5bcd0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9a38ce33-3804-474f-846a-c886e15eaa5b","kind":"obligation","title":"VLAREM II art. 5.17.3.3.9 § 4 (stores of dangerous gases in fixed tanks, version from 23 February 2017): unless the environmental permit says otherwise, filling hoses are used only in the open air; for class 3 stores the approved environmental expert may allow part of the hose not to be used in the open air, if stated expressly in the examination report of the store","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37eed3bb264da00dfff1e590","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mogen de slangen die voor het vullen aangewend worden slechts in open lucht gebruikt worden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37eed3bb264da00dfff1e590","versionStart":"2017-02-23","quote":"Voor de opslagplaatsen, ingedeeld in klasse 3, kan de erkende milieudeskundige toestemming verlenen om een gedeelte van de slang niet in open lucht te gebruiken. Deze toestemming dient uitdrukkelijk vermeld in het verslag van onderzoek van de opslagplaats."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb132bcccdcf5aa0f9698a4a","versionStart":"2014-10-04","quote":"§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1c7d90d00c103fc8f7291b2","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.9. (vanaf 2017-02-23)"}],"actor":{"text":"Operator of a store of dangerous gases in fixed tanks (rubric 17.1.2.2) and whoever fills it.","evidenceIds":["e1","e3"]},"action":{"text":"Uses the hoses for filling only in the open air.","evidenceIds":["e3"]},"conditions":[{"text":"Applies to stores of dangerous gases in fixed tanks of rubric 17.1.2.2 in the scope of subsection 5.17.3.3 and, through art. 5.17.3.3.17, also to stores existing on 1 May 1999.","evidenceIds":["e1","e6","e7"]},{"text":"The hose rule applies unless the environmental permit provides otherwise.","evidenceIds":["e3"]}],"exceptions":[{"text":"For class 3 stores an approved environmental expert may allow part of the hose not to be in the open air, if stated expressly in the examination report.","evidenceIds":["e4"]}],"timing":[{"text":"Article version from 23 February 2017.","evidenceIds":["e8"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists art. 5.17.3.3.9 with the version '23/02/2017 - ...'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.17.3.3.9 and art. 5.17.3.3.17 in its table of contents only with the version '23/02/2017 - ...' and art. 5.17.3.3.1 with the version '04/10/2014 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The federal royal decree of 21 October 1968 on stores of liquefied commercial propane, commercial butane or their mixtures in fixed unrefrigerated tanks, which art. 5.17.3.3.1 § 1 preserves, is archived as a Justel copy (propane-butane-stores-royal-decree-1968, text updated to 28 July 2005). Its publisher note says that it was repealed for the Flemish Community by a Flemish executive decree of 7 January 1992 (art. 813, 5°, from 1 January 1993) and that this decree was annulled by Council of State judgment no. 52.260 of 16 March 1995, not published in the Official Gazette. Its art. 15 has parallel filling rules (15.1 written instructions and an appointee who stays near the tank lorries and keeps attentive supervision; 15.4 hoses only in the open air; 15.5 no filling of a tank with visible safety defects; 15.6 no filling without a report of an approved body). Its current force in the Flemish Region and how it relates to art. 5.17.3.3.9 are not settled here.","LR5 improvement 2026-12-24 (split from lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a): this record states § 4 only.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a","evidenceIds":["e3","e4"],"note":"Atomic successor: art. 5.17.3.3.9 § 4 (filling hoses only in the open air, with the class 3 exception)."}]}
```

## lk-9b773e05-63b1-445a-b206-d600bbd99c2e

- inputSha256: `dada12da14d080086f7242f31acaa938edf906bdd47a69245be2a4ebbc838aca`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4c038979db98f02370a19dbc (context), flemish-vlarem-ii-1995/p-8cc892f45fc83f89f3ac4353 (cited), flemish-vlarem-ii-1995/p-130414d4b37045b82d239545 (cited), flemish-vlarem-ii-1995/p-964d7cdaa6087cbe5e19ac4c (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9b773e05-63b1-445a-b206-d600bbd99c2e","kind":"obligation","title":"VLAREM II art. 6.5.3.1 § 1 (version from 1 January 2025; chapter 6.5, private heating-oil storage installations under 5,000 kg serving a dwelling): without prejudice to the decree of 27 March 1985 on activities in water-catchment areas and protection zones, storage of fuel in tanks buried directly in the ground is permitted in double-walled metal tanks, reinforced thermosetting plastic tanks, stainless steel tanks, prefabricated concrete cylindrical tanks containing a single-walled metal tank, or storage systems that a recognised environmental expert for gas or dangerous-substance tanks accepts as giving the same guarantees against soil and groundwater pollution (signed certificate kept for the supervisor); existing tanks first filled before 1 August 1995 are exempt from the construction rules (art. 6.5.7.1)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8cc892f45fc83f89f3ac4353","versionStart":"2025-01-01","quote":"ART. 6.5.3.1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-130414d4b37045b82d239545","versionStart":"2025-01-01","quote":"§ 1. Met behoud van toepassing van de bepalingen van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones is de opslag van brandstoffen in rechtstreeks in de grond ingegraven houders toegelaten in :\n1° dubbelwandige houders uit metaal;\n2° houders uit gewapend thermohardende kunststoffen;\n3° houders uit roestvrij staal;\n4° prefabconstructies bestaande uit een prefab betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-130414d4b37045b82d239545","versionStart":"2025-01-01","quote":"5° opslagsystemen die naar voorkoming van bodem- en/of grondwaterverontreiniging toe dezelfde waarborgen bieden als voormelde houders; deze opslagsystemen moeten worden aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen; een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige; dit attest wordt ter inzage gehouden van de toezichthouder."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"ART. 6.5.7.1. (vanaf 2025-01-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."}],"actor":{"text":"Owner or user of a private heating-oil storage installation within chapter 6.5 with a tank buried directly in the ground (the article is worded in the passive and names no addressee; an installer or groundworks contractor is not named by the text).","evidenceIds":["e2","e4"]},"action":{"text":"Stores the fuel in a directly buried tank only of a permitted type or in an expert-accepted equivalent system.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Chapter 6.5 applies to private storage installations whose fuel-oil tank holds less than 5,000 kg, serving the heating of a building used mainly as a dwelling (art. 6.5.1.1).","evidenceIds":["e4"]},{"text":"Permitted types for direct burial: double-walled metal tanks; tanks of reinforced thermosetting plastics; stainless steel tanks; prefabricated constructions of a prefabricated concrete cylindrical tank in which a single-walled metal tank is placed.","evidenceIds":["e2"]},{"text":"Other storage systems only if they give the same guarantees against soil and/or groundwater pollution and are accepted by an environmental expert recognised in the discipline of tanks for gases or dangerous substances; the expert draws up and signs a certificate of acceptance, which is kept available for the supervisor.","evidenceIds":["e3"]}],"exceptions":[{"text":"Without prejudice to the decree of the Flemish Government of 27 March 1985 regulating activities within water-catchment areas and protection zones.","evidenceIds":["e2"]},{"text":"Existing tanks, i.e. tanks first filled before 1 August 1995: without prejudice to the chapter's other provisions, its prohibition and/or distance rules and its construction and installation methods do not apply to them; a tank that replaces an existing tank must meet the chapter's rules except the prohibition and/or distance rules (art. 6.5.7.1, stated in lk-48513488-4ec0-419b-862a-f3289e0ec0b7).","evidenceIds":["e5","e6","e7","e8"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995); the passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 6.5.3.1, 6.5.1.1 and 6.5.7.1 only as '01/01/2025 - ...' in its table of contents with no other version, and its text of these provisions is the same as in flemish-vlarem-ii-1995 (compared with soft hyphens disregarded); a consolidation is not the Belgian Official Gazette, whose texts were not read.","LR5 improvement 2026-12-24 (split from lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c): this record states § 1 only; the depth and load rule of § 3 is stated in lk-18d31b37-19af-41b4-af8e-3a54a04fbd28. The actor no longer names the installer, and the art. 6.5.7.1 exemption is now an exception, after Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b). § 2 (tanks placed in a pit: the § 1 types and also single-walled metal tanks) was read; no active record states it, and it is not claimed here. Single-walled metal tanks buried directly are not in the § 1 list.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which are not archived and were not read; their restrictions are unknown here and Flie must not infer them. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 6.5.3.1 § 1 (permitted types for directly buried tanks)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e4","e5"],"note":"VLAREM II arts. 6.5.3.1 (permitted types of buried tank), 6.5.1.1 (scope) and 6.5.7.1 (existing tanks) are all archived in versions from 1 January 2025. An earlier list of permitted tanks may have applied before this date; it is not archived. The decree of 27 March 1985 on water-catchment areas, to which § 1 refers, was not dated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9c6ff593-9532-43fa-ae55-42384157b4a2

- inputSha256: `ca5d3e570a6b87b10315eb898b38cfe9ec9e3e00ffd46237677e7585fced0ccf`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-1bcdcfa8f9540ed1c51d8c0a (context), flemish-vlarem-ii-1995/p-ffb9c4dff1b9b58a38210178 (cited), flemish-vlarem-ii-1995/p-19f2b75eebb667781f6db77d (cited), flemish-vlarem-ii-1995/p-4df192fcf982a0c8c4cd7631 (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context), flemish-vlarem-ii-1995/p-d3232a84e527591c4ab1d78b (cited), flemish-vlarem-ii-1995/p-a66fb3d4a3f3b8bf0590a346 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9c6ff593-9532-43fa-ae55-42384157b4a2","kind":"obligation","title":"VLAREM II art. 4.2.8.1.1 §§ 1, 2 and 4 (version from 1 October 2019): in a municipality with a definitively adopted zoning plan, domestic wastewater discharged by a classified installation in an outlying area to be optimised individually or collectively (individueel or collectief te optimaliseren buitengebied) meets the general discharge conditions: disinfection where pathogens could dangerously contaminate the receiving water; pH 6.5-9; BOD5 at 20 °C at most 25 mg O2/l; suspended solids at most 60 mg/l; no annex 2C substances above ten times the GS classification criterion, nor any other substance at a level that could directly or indirectly harm human health, flora or fauna; no unambiguous floating layer; a leak-tight, structurally stable, durable and corrosion-resistant installation. In the area to be optimised individually an individual treatment plant (IBA) sized to the connected population equivalents with at least 90% BOD and 70% suspended-solids removal is deemed compliant; in the area to be optimised collectively an individual pre-treatment installation built and run under the code of good practice is deemed compliant, but wastewater from more than ten temporary sanitary installations placed in the open air at a publicly accessible facility is treated at least by an IBA sized to the load to be connected","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffb9c4dff1b9b58a38210178","versionStart":"2019-10-01","quote":"§ 1. In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, luiden de algemene voorwaarden voor de lozing van huishoudelijk afvalwater gelegen in het individueel te optimaliseren buitengebied of het collectief te optimaliseren buitengebied als volgt :\n1° het te lozen afvalwater dat in zodanige hoeveelheden pathogene kiemen bevat dat het ontvangende water er gevaarlijk door kan worden besmet, moet ontsmet worden;\n2° de pH van het geloosde water mag niet meer dan 9 of niet minder dan 6,5 bedragen;\n3° het biochemisch zuurstofverbruik in vijf dagen bij 20 °C van het geloosde water mag volgende waarde niet overschrijden :\n25 milligram zuurstofverbruik per liter\n4° in het geloosde afvalwater mag het volgende gehalte niet overschreden worden :\n60 milligram per liter voor de zwevende stoffen;\n5° bovendien mag het geloosde afvalwater geen stoffen bevatten van bijlage 2C in concentraties die hoger zijn dan tien keer de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1 van dit besluit, noch alle andere stoffen, met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, voor de flora of fauna;\n6° een representatief monster van het geloosde afvalwater mag geen oliën, vetten of andere drijvende stoffen bevatten in zulke hoeveelheden dat een drijvende laag op ondubbelzinnige wijze kan vastgesteld worden; in geval van twijfel, kan dit vastgesteld worden door het monster over te gieten in een schei-trechter en door vervolgens na te gaan of twee fasen gescheiden kunnen worden"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffb9c4dff1b9b58a38210178","versionStart":"2019-10-01","quote":"7° de installatie moet lekvrij zijn, structureel stabiel, duurzaam en corrosiebestendig."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-19f2b75eebb667781f6db77d","versionStart":"2019-10-01","quote":"§ 2. Voor lozingen gelegen in een individueel te optimaliseren buitengebied wordt geacht aan de voorwaarden vermeld in paragraaf 1 te zijn voldaan indien het water minstens wordt gezuiverd door middel van een individuele behandelingsinstallatie voor afvalwater, waarvan de capaciteit is afgestemd op het aangesloten IE. Het verwijderingspercentage van deze individuele behandelingsinstallatie bedraagt minimaal 90 % voor biochemisch zuurstofverbruik en minimaal 70 % voor zwevende stoffen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;\n- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,\n- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3232a84e527591c4ab1d78b","versionStart":"2019-10-01","quote":"§ 4. Voor lozingen in het collectief te optimaliseren buitengebied wordt geacht aan de voorwaarden, vermeld in paragraaf 1, te zijn voldaan, als het afvalwater minstens gezuiverd wordt met een individuele voorbehandelingsinstallatie, die conform de code van goede praktijk gebouwd en uitgebaat is."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3232a84e527591c4ab1d78b","versionStart":"2019-10-01","quote":"Voor het lozen van huishoudelijk afvalwater afkomstig van meer dan tien tijdelijke sanitaire installaties die geplaatst worden in openlucht bij een publiek toegankelijke inrichting, wordt het afvalwater minstens gezuiverd met een individuele behandelingsinstallatie waarvan de capaciteit is afgestemd op de aan te sluiten vuilvracht."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"Zijn opgenomen in deel 6 :\n- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;\n- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie."}],"actor":{"text":"Operator of a classified installation or activity that discharges domestic wastewater (rubric 3.2) in an outlying area to be optimised individually or collectively; relevant to contractors who install individual treatment plants (IBA) or pre-treatment installations.","evidenceIds":["e1","e6"]},"action":{"text":"Meet the general conditions for the discharge of domestic wastewater, or treat the wastewater in a way that is deemed to meet them.","evidenceIds":["e1","e2","e3","e7"]},"conditions":[{"text":"The municipal zoning plan (zoneringsplan) is definitively adopted.","evidenceIds":["e1"]},{"text":"Part 4 does not hold the conditions for discharging domestic wastewater from dwellings, nor for other domestic wastewater of at most 600 m3 per year; those, with any associated treatment installation, are in part 6 (art. 4.2.1.1).","evidenceIds":["e6","e9"]},{"text":"Wastewater holding so many pathogens that it can dangerously contaminate the receiving water is disinfected.","evidenceIds":["e1"]},{"text":"The discharged wastewater contains no annex 2C substances in concentrations above ten times the classification criteria of the column 'indelingscriterium GS (gevaarlijke stoffen)' of art. 3 of annex 2.3.1, nor any other substance at a level that could directly or indirectly be harmful to human health, flora or fauna.","evidenceIds":["e1"]},{"text":"A representative sample contains no oils, fats or other floating substances in such quantities that a floating layer can be established unambiguously.","evidenceIds":["e1"]},{"text":"The installation is leak-tight, structurally stable, durable and corrosion-resistant.","evidenceIds":["e2"]}],"exceptions":[{"text":"In the area to be optimised individually the § 1 conditions are deemed met if the water is at least treated by an IBA whose capacity matches the connected population equivalents, with a removal rate of at least 90% for BOD and 70% for suspended solids (§ 2).","evidenceIds":["e3"]},{"text":"In the area to be optimised collectively the § 1 conditions are deemed met when the wastewater is at least treated in an individual pre-treatment installation built and operated under the code of good practice (§ 4, first paragraph).","evidenceIds":["e7"]},{"text":"Domestic wastewater from more than ten temporary sanitary installations placed in the open air at a publicly accessible facility is treated at least by an IBA whose capacity matches the load to be connected (§ 4, second paragraph); the text places this paragraph in § 4 (area to be optimised collectively) without saying whether it also applies elsewhere.","evidenceIds":["e8"]}],"quantities":[{"text":"pH between 6.5 and 9; BOD5 at 20 °C at most 25 mg O2/l; suspended solids at most 60 mg/l; annex 2C substances not above ten times the GS classification criterion of annex 2.3.1 art. 3; IBA removal at least 90% BOD and 70% suspended solids; more than ten temporary sanitary installations.","evidenceIds":["e1","e3","e8"]}],"limitations":["The hazardous-substance criterion refers to annex 2.3.1, art. 3 (surface-water quality standards), not proposed here. Product certification rules for IBAs and the municipal zoning plans themselves were not read.","The municipal zoning plans, the area-wide implementation plans and the boundaries of the outlying areas were not read; whether a site lies in an area to be optimised individually or collectively is not concluded here.","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 4.2.8.1.1 in its table of contents only with the version '01/10/2019 - ...' and art. 4.2.1.1 with the version '08/04/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The timing of § 3 (installations permitted before the definitive zoning plan) is stated in lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22 and the § 6 disconnection duty in lk-45a1ce95-9c9f-43d9-a61b-7a36cf24d5bf.","LR5 improvement 2026-12-24 (split from lk-d5ea6a0e-99ca-43e0-99b4-65b026e43c7e): this record states §§ 1, 2 and 4; it now states the § 1, 5° prohibition of any other harmful substance, the § 4 second-paragraph rule for more than ten temporary outdoor sanitary installations (e8) and the part 6 carve-out of art. 4.2.1.1 as a condition (e9).","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d5ea6a0e-99ca-43e0-99b4-65b026e43c7e","evidenceIds":["e1","e3","e7"],"note":"Atomic successor: art. 4.2.8.1.1 § 1 general discharge conditions with the § 2 and § 4 deemed-compliance rules."}]}
```

## lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c

- inputSha256: `5d40e877029bb88760fa5d87bd13f0c90cc836a4e9fe7f203163b3645de09531`
- dependencyDigests: `{"lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9": "057afc71c09bd22337cf1ca90a03a44cf5318c53e832d29c5bf6e28a6bfe0d33"}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (context), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (cited), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c","kind":"obligation","title":"VLAREM II art. 5.53.6.1.3, § 1 (dewatering technically necessary for works or utilities, subrubric 53.2, version from 8 April 2025): to limit the effect of the dewatering on the groundwater reserve as far as possible, a dewatering cascade is applied with the following steps in order of priority: 1 limiting the extracted volume of dewatering water (§ 2), 2 useful use of dewatering water (§ 3), 3 discharge into surface water, an artificial rainwater drain or the rainwater part of a separate sewer (§ 4), 4 discharge into the public sewer (§ 5)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld:"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling."}],"actor":{"text":"The operator of a dewatering classified under subrubric 53.2 (dewatering technically necessary for works or for laying utilities); who that is on a site (the contractor, a dewatering company or the client) depends on the permit or notification. The paragraph is worded in the passive and names no addressee.","evidenceIds":["e1","e2"]},"action":{"text":"Applies the dewatering cascade, taking the steps in order of priority: first limiting the extracted volume of dewatering water, then useful use, then discharge into surface water, an artificial rainwater drain or the rainwater part of a separate sewer, and only as step 4 discharge into the public sewer.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1); the classes of subrubric 53.2 are stated in lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9.","evidenceIds":["e1"]},{"text":"Each step is worked out in its own paragraph: step 1 in § 2, step 2 in § 3, step 3 in § 4 and step 4 in § 5.","evidenceIds":["e3","e4","e5","e6"]}],"exceptions":[{"text":"Outside protection zone type III, rubric 53 exception d does not classify a dewatering technically necessary for the complete realisation of works or the laying of utilities, or carried out in an archaeological preliminary investigation under the Immovable Heritage Decree of 12 July 2013, including returning the water to the ground, with a pumped flow of less than 1000 m³ a day and less than 10,000 m³ a year and a lowering of the groundwater level of at most four metres below ground level for at most fourteen days after start-up; such a dewatering is not an activity of subrubric 53.2, so this subsection does not reach it through art. 5.53.6.1.1.","evidenceIds":["e7","e8","e1"]}],"limitations":["Atomic statement of the order of the cascade only. The steps are stated in their own records: § 2 (limiting the extracted volume and returning water to the ground) in lk-f8974110-ec62-46e8-80b9-dbe599716ce6 and lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434, § 3 (useful use) in lk-98170aa2-3ec1-4caa-988e-5c9479d78173, and §§ 4 and 5 (discharge into surface water or a rainwater drain, and the conditions for the public sewer: last resort, the 200 m pipe rule unless the permit says otherwise, the plant operator's express consent above 10 m³ an hour, no flooding for third parties) in lk-a1f28b26-9ed2-44e4-aa0c-e5e4a9fad2fd. Art. 6.2.2.1.2 § 5 makes the discharge of dewatering water depend on this cascade (lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac). The sanitation contract of art. 2.6.2.1 of the integral water policy decree for discharges onto a public sewage treatment plant is stated in lk-84133a1c-d40c-4a0c-886d-54385754537d.","Force: the later archived Codex consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.53.6.1.1 and art. 5.53.6.1.3 as (08/04/2025 - ...) in its table of contents, with no later or future version, and contains the quoted text unchanged. The decree that produced the version from 8 April 2025 is not named in the archived copy and is not saved; none of the three amending decrees saved on main (industrial emissions and air quality, both 1 October 2026; chemical waste gas, 12 September 2025) amends these articles. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","Rubric 53 exception d is quoted from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 (Codex article version 1553171, from 3 November 2026 to 25 September 2027, passage p-616080d736b9a0de54f47319); the quoted wording occurs unchanged in the following version from 26 September 2027 (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26, passage p-2401220003f4a1da2fe91e35). Whether a site lies in protection zone type III was not consulted; Flie must not infer it.","The subsection on dewatering of constructions and grounds (subrubric 53.5, art. 5.53.6.1/1.3) has a similar cascade; it is not claimed here. The older hierarchy of art. 6.2.1.2 § 3 quoted in lk-7016b71a-2f4a-42a2-af92-000000000036 differs from this cascade and is repealed (see lk-a0aeede0-3e44-43cd-99b8-f90a41631124).","For Flie: a site with dewatering could carry company-entered data on the cascade step used; Flie must not decide that a step of the cascade was impossible or that the cascade was followed.","LR5 improvement 2026-12-24: split from the compound record lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-0578d454f81f696a39e38664) found joined the cascade order of § 1, the discharge rules of §§ 4 and 5 (already stated in lk-a1f28b26), the subrubric 53.2 classes and the art. 2.6.2.1 water-decree context; this record states the cascade order of § 1 with the scope of art. 5.53.6.1.1 and rubric 53 exception d, now quoted in full (archaeological preliminary investigation included). Quotations re-checked against the archived Codex texts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d","evidenceIds":["e2"],"note":"Atomic successor: the order of the dewatering cascade (art. 5.53.6.1.3, § 1)."},{"type":"DEPENDS_ON","target":"lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9","evidenceIds":["e1"],"note":"Art. 5.53.6.1.1 limits the subsection to activities of subrubric 53.2, whose classification and exception d are stated in the target."}]}
```

## lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a

- inputSha256: `32982030ae7706d843ebd98cd1c13a7e000445836008971200639321e4d79bd9`
- dependencyDigests: `{"lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5": "272ddab096122686430517e4cccf096e6774bd89aeb83664cfd64e760376a3e2"}`
- passages: flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (cited), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (context), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (context), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (cited), flemish-vlarem-ii-1995/p-1c168efe819523938ba2b3a0 (context), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-8de4c898266316b00a8a4a4b (context), flemish-vlarem-ii-1995/p-477abe92d5c5e8c01d510586 (cited), flemish-vlarem-ii-1995/p-3db6330df5d8a3ab65656449 (context), flemish-vlarem-ii-1995/p-21b3ce47e643b0f82c0add35 (context), flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (cited), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (context), flemish-vlarem-ii-1995/p-435c3cb5be66d57deba089f5 (context), flemish-vlarem-ii-1995/p-99891934c77ec615385ddb73 (cited), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (context), flemish-vlarem-ii-1995/p-a3fc27905581241658773ed6 (context), flemish-vlarem-ii-1995/p-0b93a1b4e6a5e09a58472443 (cited), flemish-vlarem-ii-1995/p-d3fd8573a377fb5130632281 (context), flemish-vlarem-ii-1995/p-f48cca7c15521c8166f515db (context), flemish-vlarem-ii-1995/p-fe0fd895257e91c08353b0a7 (cited), flemish-vlarem-ii-1995/p-223087ae37642202a3e71fc6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a","kind":"exception","title":"VLAREM II art. 5.6.1.2.11 § 2 and art. 5.17.4.2.11 § 3 (underground tanks, versions from 1 January 2025): the distance and prohibition rules and the provisions of the section ('deze afdeling': afdeling 5.6.1 'Brandbare vloeistoffen' for art. 5.6.1.2.11, afdeling 5.17.4 'Gevaarlijke vaste stoffen en vloeistoffen' for art. 5.17.4.2.11, each including its general provisions and not only the underground-tank subsection) on the construction and installation method of the tanks, their pipes and the filling point do not apply to existing tanks; on replacement of an existing tank the new tank meets all requirements of VLAREM II except the separation distances (art. 5.6.1.2.11 § 6, art. 5.17.4.2.11 § 7); the exemption does not cover the inspection and retrofit duties of the same articles","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76b9ca247a2b39a0f7d2e1a3","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.11. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4f21627c46eacc47da6b28","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.11. (vanaf 2025-01-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-477abe92d5c5e8c01d510586","versionStart":"2025-01-01","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42198dc15b86f54f16453870","versionStart":"2025-01-01","quote":"§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-99891934c77ec615385ddb73","versionStart":"2025-01-01","quote":"§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b93a1b4e6a5e09a58472443","quote":"[Afdeling 5.6.1. Brandbare vloeistoffen (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fe0fd895257e91c08353b0a7","quote":"[Afdeling 5.17.4. Gevaarlijke vaste stoffen en vloeistoffen (verv. BVR 16 mei 2014, art. 271, I: 1 juni 2015)]"}],"actor":{"text":"The operator of an existing underground tank for flammable liquids (chapter 5.6) or dangerous liquids (section 5.17.4).","evidenceIds":["e3","e4"]},"action":{"text":"Is not bound, for the existing tank, its pipes and filling point, by the distance and prohibition rules or by the provisions of the section (afdeling 5.6.1 or afdeling 5.17.4) on the construction and installation method of the tanks, the pipes and the filling point.","evidenceIds":["e3","e4","e7","e8"]},"conditions":[{"text":"The tank is an existing tank under art. 5.6.1.2.11 § 1 or art. 5.17.4.2.11 §§ 1-2.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"When an existing tank is replaced, the new tank meets all requirements of the decree, except the separation distances.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…); arts. 5.6.1.2.11 and 5.17.4.2.11 are shown in the version 'vanaf 2025-01-01'. Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both as '01/01/2025 - ...' (no end date, no later or future version) and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","The rules for existing tanks are split into lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5 (definition), lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a (exemption from distance, prohibition, construction and installation rules, with the replacement rule), lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1 (first general inspection, corrosivity investigation, periodic inspections) and lk-b380981e-24ca-42cd-a683-95e77faaf170 (retrofit of overfill protection, leak detection and cathodic protection); the leak-detection exemptions of art. 5.6.1.2.11 § 5 and art. 5.17.4.2.11 § 6 are in lk-da869569-47a9-4349-a4ba-d0e85838fd20.","The exemption reaches only the rules it names; the first general inspection, corrosivity investigation and periodic inspections (lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1) and the retrofit duties (lk-b380981e-24ca-42cd-a683-95e77faaf170) of the same articles still apply. 'Deze afdeling' is the section: the archived table of contents places subsection 5.6.1.2 (underground tanks) with the general provisions of subsection 5.6.1.1 in afdeling 5.6.1, and subsection 5.17.4.2 with subsection 5.17.4.1 (general provisions) and the further subsections in afdeling 5.17.4 (e7, e8). Which particular provisions of the section count as 'constructie- en installatiewijze' rules was not settled for each article; see for example lk-d902d2a4-18d7-410d-9e14-4136b50172b3 for an open question of that kind.","For a renovation or tank-replacement job the replacement rule matters most: the new tank loses the existing-tank exemption except for separation distances. Flie must not decide that a tank is exempt.","LR5 improvement 2026-12-23: split from the compound record lk-45e3b5d9-db66-4fba-8950-92ca394f8299, which a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c) and two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined a definition, an exemption and inspection duties and omitted the corrosivity investigation, the retrofit duties and the replacement rule; this record states the exemption, with the replacement rule as its exception. The parallel provisions of chapter 5.6 and section 5.17.4 are kept together with their differences stated. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-29312abc7e2d9c96e7ea0a32) found that the title and action narrowed 'de bepalingen van deze afdeling' to the subsection; the exemption is now stated for the provisions of the section (afdeling 5.6.1 or 5.17.4) on the construction and installation method, citing the section headings, with the choice of provisions left open. The currency limitation relies on the Codex consolidation of 13 December 2026.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-45e3b5d9-db66-4fba-8950-92ca394f8299","evidenceIds":["e3"],"note":"Atomic successor: exemption of existing tanks (art. 5.6.1.2.11 § 2, art. 5.17.4.2.11 § 3) with the replacement rule."},{"type":"DEPENDS_ON","target":"lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5","evidenceIds":["e3","e4"],"note":"'Bestaande houders' are defined in § 1 (and, for group 3, § 2) of the same articles."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Arts. 5.6.1.2.11 and 5.17.4.2.11. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22

- inputSha256: `3e39d73d690fecfcc90a23ed891499443b7c8fe78ea1ab17d43c36a70c2edc0a`
- dependencyDigests: `{"lk-9c6ff593-9532-43fa-ae55-42384157b4a2": "ca5d3e570a6b87b10315eb898b38cfe9ec9e3e00ffd46237677e7585fced0ccf"}`
- passages: flemish-vlarem-ii-1995/p-19f2b75eebb667781f6db77d (context), flemish-vlarem-ii-1995/p-4df192fcf982a0c8c4cd7631 (cited), flemish-vlarem-ii-1995/p-d3232a84e527591c4ab1d78b (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22","kind":"deadline","title":"VLAREM II art. 4.2.8.1.1 § 3 (version from 1 October 2019): installations in the outlying area to be optimised individually for which an environmental permit for urban-planning acts was granted before the definitive zoning plan was adopted must meet the conditions of §§ 1 and 2 immediately, unless the area-wide implementation plan provides otherwise; where an existing individual treatment plant was provided before the definitive zoning plan was adopted, the § 1 conditions are deemed met","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4df192fcf982a0c8c4cd7631","versionStart":"2019-10-01","quote":"§ 3. De inrichtingen in het individueel te optimaliseren buitengebied waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen is verleend voor de vaststelling van het definitieve zoneringsplan, moeten onmiddellijk aan de voorwaarden, vermeld in paragraaf 1 en 2, voldoen, tenzij het anders vermeld is in het gebiedsdekkend uitvoeringsplan. Als er voorzien is in een bestaande individuele behandelingsinstallatie vóór het definitieve zoneringsplan is vastgesteld, wordt er geacht voldaan te zijn aan de voorwaarden, vermeld in paragraaf 1."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;\n- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,\n- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"Zijn opgenomen in deel 6 :\n- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;\n- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie."}],"actor":{"text":"Operator of a classified installation discharging domestic wastewater in the outlying area to be optimised individually, for which an environmental permit for urban-planning acts was granted before the definitive zoning plan was adopted.","evidenceIds":["e4","e6"]},"action":{"text":"Meets the conditions of §§ 1 and 2 immediately.","evidenceIds":["e4"]},"conditions":[{"text":"The installation lies in the outlying area to be optimised individually and its environmental permit for urban-planning acts was granted before the definitive zoning plan was adopted.","evidenceIds":["e4"]},{"text":"Part 4 does not hold the conditions for discharging domestic wastewater from dwellings, nor for other domestic wastewater of at most 600 m3 per year; those, with any associated treatment installation, are in part 6 (art. 4.2.1.1).","evidenceIds":["e6","e9"]}],"exceptions":[{"text":"The area-wide implementation plan (gebiedsdekkend uitvoeringsplan) may provide otherwise.","evidenceIds":["e4"]},{"text":"Where an existing individual treatment plant was provided before the definitive zoning plan was adopted, the § 1 conditions are deemed met.","evidenceIds":["e4"]}],"timing":[{"text":"Immediately.","evidenceIds":["e4"]}],"limitations":["The municipal zoning plans, the area-wide implementation plans and the boundaries of the outlying areas were not read; whether a site lies in an area to be optimised individually or collectively is not concluded here.","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 4.2.8.1.1 in its table of contents only with the version '01/10/2019 - ...' and art. 4.2.1.1 with the version '08/04/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The conditions of §§ 1 and 2 are stated in lk-9c6ff593-9532-43fa-ae55-42384157b4a2.","LR5 improvement 2026-12-24 (split from lk-d5ea6a0e-99ca-43e0-99b4-65b026e43c7e): this record states § 3 only.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d5ea6a0e-99ca-43e0-99b4-65b026e43c7e","evidenceIds":["e4"],"note":"Atomic successor: art. 4.2.8.1.1 § 3 (installations permitted before the definitive zoning plan)."},{"type":"DEPENDS_ON","target":"lk-9c6ff593-9532-43fa-ae55-42384157b4a2","evidenceIds":["e4"],"note":"§ 3 requires compliance with the conditions of §§ 1 and 2, stated in that record."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9, lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | | | | | | | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | | | | | | | 2 | G
49.3. | […] | | | | | | | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | | | | | | | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
51.1. | 1° | | | inrichtingen voor activiteiten van risiconiveau 1 | | | | 3
51.1. | 2° | | | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | 1 | G | N
51.1. | 3° | | | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | 1 | G | A | M2
51.1. | 4° | | | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | 1 | G | A | M2
51.2. | Pathogene organismen
51.2. | andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
51.2. | 1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | | | 1 | G | N
51.2. | 2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | | | 1 | G | A | M2
51.2. | 3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | | | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
52.1.1. | 1° | | | indirecte lozing van huishoudelijk afvalwater in grondwater | | | | 2 | W
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9, lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
52.1.1. | 2° | | | indirecte lozing van bedrijfsafvalwater in grondwater | | | | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | | | | | | | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | | | | | | | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | | | | | | | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | | | | | | | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3
53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
53.3. | 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | | | | | | | 1
53.3. | 2° andere bestaande drainering dan de drainering, vermeld in punt 1° | | | | | | | 3
53.3. | 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | | | | | | | 3 | | N
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9, lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
53.3. | 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | | | | | | | 2
53.3. | 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | | | | | | | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
53.5. | In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
53.5. | 1° | | | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.5. | | | | a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | | | | 3
53.5. | | | | b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | | | | 2 | W
53.5. | 2° | | | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | | | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | | | | 3
| | | | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | | | | 1 | W | N
| 3° | | | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | | | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | | | | 3
| | | | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | | | | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
53.6. | 1° | | | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
53.6. | | | | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | | | | 3
53.6. | | | | b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
```

### flemish-dabm-decree-1995 p-726c8a726f96d8ab662d07fe (context by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9)

```text
§ 5. Een ingedeelde inrichting of activiteit van de derde klasse bestaat uitsluitend uit inrichtingen of activiteiten van de derde klasse.
```

### flemish-dabm-decree-1995 p-3ba4554a7fab5e107f0d3313 (cited by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9)

```text
§ 6. Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist als vermeld in artikel 6, eerste lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Voor de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse of voor de verandering ervan is een meldingsakte vereist als vermeld in artikel 6, tweede lid, van het voormelde decreet.
```

### flemish-dabm-decree-1995 p-291f56bf02cf85c506305669 (context by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9)

```text
ART. 5.2.2. (vanaf 2017-02-23)
De Vlaamse overheid houdt een databank bij van de omgevingsvergunningen die toelating verlenen voor de exploitatie van ingedeelde inrichtingen en activiteiten.
De Vlaamse Regering bepaalt de inhoud van die databank, de gegevens die door de gemeenten en de provincies aan de voormelde afdeling worden aangeleverd en de wijze waarop dat gebeurt.
```

### flemish-vlarem-ii-1995 p-992db88cff6442d32d8578d1 (context by lk-8a43fc16-c66d-4ad0-bc22-21375e40fad0)

```text
ART. 5.2.2.4.1. (vanaf 2019-10-01)
In de inrichting voor de opslag en behandeling van ongevaarlijke afvalstoffen kunnen vaste afvalstoffen worden verwerkt, als dat uitdrukkelijk vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-48a0550df67653b66af3af60 (cited by lk-8a43fc16-c66d-4ad0-bc22-21375e40fad0)

```text
ART. 5.2.2.4.2. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-2625dfa722af8f3bfa04aedd (cited by lk-8a43fc16-c66d-4ad0-bc22-21375e40fad0)

```text
§ 1. Het behandelen gebeurt op een vloeistofdichte vloer die bestaat uit een betonnen of gelijkwaardige verharding met een afwateringssysteem.
```

### flemish-vlarem-ii-1995 p-04dafe22e5658c84e9462a04 (cited by lk-8a43fc16-c66d-4ad0-bc22-21375e40fad0)

```text
§ 2. De opslag geschiedt op ordelijke en veilige wijze op daartoe aangewezen vloeren of in containers, voor zover dit geen aanleiding geeft tot hinder en overeenkomstig het goedgekeurde werkplan. De opslag van de afval-stoffen, al dan niet in containers, gebeurt op een vloeistofdichte vloer die bestaat uit een betonnen of gelijkwaardige verharding met een afwateringssysteem.
```

### flemish-vlarem-ii-1995 p-0f950b68798d1248e52b8b98 (cited by lk-8a43fc16-c66d-4ad0-bc22-21375e40fad0)

```text
§ 3. In afwijking van § 1 en § 2 gebeurt het opslaan en behandelen van inerte afvalstoffen en niet-teerhoudend asfalt op een verharde niet-vloeistofdichte bodem, zonder dat die moet uitgerust zijn met een vloeistofdichte verharding.
```

### flemish-vlarem-ii-1995 p-ff4ebce8410efaade897122f (context by lk-8a43fc16-c66d-4ad0-bc22-21375e40fad0)

```text
§ 4. Om stof en lawaai te beperken kan in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, al dan niet ter aanvulling van het groenscherm, de aanleg van een aarden wal worden opgelegd.
```

### flemish-vlarem-ii-1995 p-057439a9494883b3b4b750ab (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
ART. 5.17.3.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-aebfeaa35e2e35ad48ad398b (cited by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bb132bcccdcf5aa0f9698a4a (cited by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen.
```

### flemish-vlarem-ii-1995 p-37eed3bb264da00dfff1e590 (cited by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§4. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mogen de slangen die voor het vullen aangewend worden slechts in open lucht gebruikt worden.
Voor de opslagplaatsen, ingedeeld in klasse 3, kan de erkende milieudeskundige toestemming verlenen om een gedeelte van de slang niet in open lucht te gebruiken. Deze toestemming dient uitdrukkelijk vermeld in het verslag van onderzoek van de opslagplaats.
```

### flemish-vlarem-ii-1995 p-f983229eba08444a4a6e629f (cited by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§5. Het is verboden een vaste houder te vullen die zichtbare gebreken vertoont die de veiligheid kunnen schaden of die niet het voorwerp uitmaakt van een verslag opgesteld door een erkend organisme of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, verslag waaruit blijkt dat de opslagplaats voldoet aan de reglementaire voorschriften en aan de opgelegde voorwaarden.
```

### flemish-vlarem-ii-1995 p-1309ce0598ea5f664496fa23 (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76)

```text
ART. 5.17.3.3.12. (vanaf 2017-02-23)
Herstelling van de houders voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders
```

### flemish-vlarem-ii-1995 p-fe78480dc4a2bd4933e81a44 (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
ART. 5.17.3.3.2. (vanaf 2015-06-01)
Inrichting opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-5e6c12d37dc06a8a44cb0ee7 (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
ART. 5.17.3.3.16. (vanaf 2017-02-23)
Inbedrijfstelling van de opslagplaatsen
De opslagplaatsen mogen niet in bedrijf gesteld worden alvorens de exploitant in het bezit is van een verslag, opgesteld door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat de opslagplaats voldoet aan de voorschriften van dit besluit alsmede aan de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
De exploitant houdt het attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-5aaf83faa9b0096411424869 (cited by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
ART. 5.17.3.3.17. (vanaf 2017-02-23)
Bestaande opslagplaatsen
De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:
1° de houder draagt de volgende identificatiemerken: nummer, maximum dienstdruk, proefdruk, letter E gevolgd door de datum van de proef en door de ijkstempel van de erkende milieudeskundige; deze merken worden er ten laatste ter gelegenheid van het eerste onderzoek van de erkende milieudeskundige op aangebracht, tenzij de houder reeds bij de bouw door een erkend milieudeskundige werd nagezien en voorzien is van de voormelde letter E gevolgd door de datum van de proef en de ijkstempel van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen; dit eerste onderzoek moet ten laatste binnen de termijnen, vermeld in artikel 5.17.3.3.8, na de datum van inwerkingtreding van dit besluit plaatshebben;
2° het onderzoek, vermeld in punt 1°, omvat:
a) het nazicht van de naleving van de voorschriften van dit besluit en van de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit;
b) het nazien van de veiligheidstoestellen;
c) het onderzoek van de houder om zich ervan te verzekeren dat hij voldoende veiligheidswaarborgen biedt;
3° met het oog op dat eerste onderzoek bezorgt de eigenaar van de houder aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen alle documenten die het mogelijk kunnen maken over de veiligheid van de houders te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de houder en tot elke andere controle die hij nodig acht; ter gelegenheid van dat onderzoek stelt de milieudeskundige een verslag op met zijn vaststellingen betreffende de naleving van de reglementaire voorschriften en van de opgelegde voorwaarden; hij bepaalt in dat verslag de termijn gedurende dewelke, naar zijn mening, de houder nog veilig kan gebruikt worden voordat hij aan een nieuw onderzoek moet onderworpen worden;
4° de exploitant houdt het eventuele attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-a1634b1c944b114de6e20a7b (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
ART. 5.17.4.1.4. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-8650d85109c6ddb841583765 (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§3. Voor opslagplaatsen van gassen andere dan vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan in vaste, vacuüm-geïsoleerde tanks kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit scheidingsafstanden worden opgelegd die afwijken van deze vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-e1c7d90d00c103fc8f7291b2 (cited by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
ART. 5.17.3.3.9. (vanaf 2017-02-23)
Vullen van de houders
```

### flemish-vlarem-ii-1995 p-0b005421b0bf524ab8e5bcd0 (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§1. Nauwkeurige en schriftelijke onderrichtingen worden aan de aangestelde gegeven voor de verschillende te verrichten handelingen. Een aangestelde moet voortdurend aandachtig toezicht houden op de behandelingen die aan de gang zijn.
```

### flemish-vlarem-ii-1995 p-fa22482c4c311e61d6dd5bb2 (context by lk-95cded9e-65db-4a51-8f62-f79fcce67055)

```text
ART 5.32.8.2.2.4. (vanaf 2019-10-01)
Het aantal baders is beperkt tot het aantal zitplaatsen van circa 50 cm per bader.
```

### flemish-vlarem-ii-1995 p-917f0bf88871c6f74453c16e (cited by lk-95cded9e-65db-4a51-8f62-f79fcce67055)

```text
ART 5.32.8.3.1. (vanaf 2019-10-01)
De bodem van een dompelbad dat vergund of geakteerd is na 1 oktober 2019, is slipwerend.
```

### flemish-vlarem-ii-1995 p-e545a9d6a667017793dee4cc (context by lk-95cded9e-65db-4a51-8f62-f79fcce67055)

```text
ART 5.32.8.3.2. (vanaf 2019-10-01)
Waterbehandelingssysteem
```

### flemish-vlarem-ii-1995 p-b1247c6feb969ab80e2f4e4b (context by lk-95cded9e-65db-4a51-8f62-f79fcce67055)

```text
§3. Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, van toepassing op de inrichtingen, vermeld in paragraaf 1.
De exploitant treft de nodige maatregelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken en vermeldt die in een register of, in voorkomend geval, in een project-MER. Ook de controle en de wijze van de controle op de maatregelen worden in het register, in voorkomend geval in het project-MER, vermeld. Naargelang van de omstandigheden en de technologisch verantwoorde mogelijkheden volgens de huidige stand van de techniek wordt daarbij gebruikgemaakt van de oordeelkundige schikking van de geluidsbronnen, geluidsarme installaties, geluidsisolatie of -absorptie of -afscherming.
In afwijking van het eerste lid, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, niet van toepassing op de inrichtingen bedoeld in punt 1° van subrubriek 32.9 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-324cd789d45b6f698ef64d1a (cited by lk-95cded9e-65db-4a51-8f62-f79fcce67055)

```text
ART. 5.32.8.1.1. (vanaf 2024-03-09)
Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld. De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën.
Specifiek voor open zwemgelegenheden en zones voor waterrecreatie zijn, wat deze subafdeling betreft, alleen artikel 5.32.8.1.1 en artikel 5.32.8.1.10, §1 en §4, van toepassing.
Specifiek voor vrije zwemzones is, wat deze subafdeling betreft, alleen dit artikel van toepassing.
```

### flemish-vlarem-ii-1995 p-a524a4fb5ada49b4727ecf03 (context by lk-95cded9e-65db-4a51-8f62-f79fcce67055)

```text
ART 5.32.8.4.1.5. (vanaf 2024-03-09)
Als er stortbaden aanwezig zijn, zijn die voorzien van water met aangepaste temperatuur, dat afkomstig is van een warmwaterinstallatie met water van ten minste 60°C. Het mengventiel is in de onmiddellijke nabijheid van het stortbad geplaatst.
```

### flemish-vlarem-ii-1995 p-2bebc1da23844a1b6dccd45b (context by lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§3. Het is verboden een niet gekoelde en niet-vacuüm-geïsoleerde houder, zelfs gedeeltelijk, te vullen met een vloeistof waarvan de dampspanning, bij 50 °C voor de houders met een inhoudsvermogen van minder dan 5000 l, en bij 40 °C voor de houders met een inhoudsvermogen van minstens 5000 l, hoger is dan de maximale dienstdruk waarvoor de houder werd afgenomen.
Lpg-systemen mogen slechts met vloeistof worden gevuld nadat ze vooreerst met de gasfase op minimale druk zijn gebracht.
```

### flemish-vlarem-ii-1995 p-4c038979db98f02370a19dbc (context by lk-9b773e05-63b1-445a-b206-d600bbd99c2e)

```text
ART. 6.5.2.2. (vanaf 2025-01-01)
De houders dienen in of boven een inkuiping geplaatst.
Dubbelwandige houders en prefabconstructies als vermeld in artikel 6.5.2.1., dienen niet in of boven een inkuiping geplaatst mits ze uitgerust zijn met een permanent lekdetectiesysteem. Het lekdetectiesysteem beantwoordt aan de bepalingen, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
Een inkuiping mag alleen de houder en zijn toebehoren omvatten. Enkel de leidingen vereist voor de exploitatie van de houder mogen door de inkuiping gevoerd worden en wel boven het peil dat bereikt zou zijn wanneer de inkuiping gevuld zou zijn met de totale nominale inhoud van de erin geplaatste houders.
Indien zich hemelwater in de inkuiping kan bevinden dienen de nodige maatregelen getroffen om dit regelmatig te verwijderen zonder vervuiling van het milieu. Ongeacht de hoeveelheid water die zich eventueel in de inkuiping bevindt, moet deze steeds de totale maximale inhoud van de erin geplaatste houders kunnen opvangen.
```

### flemish-vlarem-ii-1995 p-8cc892f45fc83f89f3ac4353 (cited by lk-9b773e05-63b1-445a-b206-d600bbd99c2e)

```text
ART. 6.5.3.1. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-130414d4b37045b82d239545 (cited by lk-9b773e05-63b1-445a-b206-d600bbd99c2e)

```text
§ 1. Met behoud van toepassing van de bepalingen van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones is de opslag van brandstoffen in rechtstreeks in de grond ingegraven houders toegelaten in :
1° dubbelwandige houders uit metaal;
2° houders uit gewapend thermohardende kunststoffen;
3° houders uit roestvrij staal;
4° prefabconstructies bestaande uit een prefab betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst;
5° opslagsystemen die naar voorkoming van bodem- en/of grondwaterverontreiniging toe dezelfde waarborgen bieden als voormelde houders; deze opslagsystemen moeten worden aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen; een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige; dit attest wordt ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-964d7cdaa6087cbe5e19ac4c (context by lk-9b773e05-63b1-445a-b206-d600bbd99c2e)

```text
§ 2. Met behoud van toepassing van de bepalingen van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones is de opslag van brandstoffen in houders geplaatst in een groeve toegelaten in :
1° de opslagwijzen vermeld in § 1;
2° enkelwandige houders uit metaal.
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-9b773e05-63b1-445a-b206-d600bbd99c2e)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-9b773e05-63b1-445a-b206-d600bbd99c2e)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-9b773e05-63b1-445a-b206-d600bbd99c2e)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-bf6830a23512227aff866b4e (context by lk-9b773e05-63b1-445a-b206-d600bbd99c2e)

```text
ART. 6.5.6.1. (vanaf 2025-01-01)
Onder gecertificeerde onderdelen van een installatie wordt verstaan de onderdelen waarvoor in uitvoering van ofwel de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling, ofwel een andere door de Vlaamse Regering goedgekeurde certificeringprocedure een attest van overeenkomst met de code van goede praktijk of technische specificatie werd afgeleverd.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (cited by lk-9b773e05-63b1-445a-b206-d600bbd99c2e)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (context by lk-9b773e05-63b1-445a-b206-d600bbd99c2e)

```text
ART. 6.5.7.2. (vanaf 2025-01-01)
Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.
Na de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1.
BIJLAGE 5.17.2. (vanaf 2025-01-01)
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-vlarem-ii-1995 p-1bcdcfa8f9540ed1c51d8c0a (context by lk-9c6ff593-9532-43fa-ae55-42384157b4a2)

```text
ART. 4.2.8.1.1. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-ffb9c4dff1b9b58a38210178 (cited by lk-9c6ff593-9532-43fa-ae55-42384157b4a2)

```text
§ 1. In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, luiden de algemene voorwaarden voor de lozing van huishoudelijk afvalwater gelegen in het individueel te optimaliseren buitengebied of het collectief te optimaliseren buitengebied als volgt :
1° het te lozen afvalwater dat in zodanige hoeveelheden pathogene kiemen bevat dat het ontvangende water er gevaarlijk door kan worden besmet, moet ontsmet worden;
2° de pH van het geloosde water mag niet meer dan 9 of niet minder dan 6,5 bedragen;
3° het biochemisch zuurstofverbruik in vijf dagen bij 20 °C van het geloosde water mag volgende waarde niet overschrijden :
25 milligram zuurstofverbruik per liter
4° in het geloosde afvalwater mag het volgende gehalte niet overschreden worden :
60 milligram per liter voor de zwevende stoffen;
5° bovendien mag het geloosde afvalwater geen stoffen bevatten van bijlage 2C in concentraties die hoger zijn dan tien keer de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1 van dit besluit, noch alle andere stoffen, met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, voor de flora of fauna;
6° een representatief monster van het geloosde afvalwater mag geen oliën, vetten of andere drijvende stoffen bevatten in zulke hoeveelheden dat een drijvende laag op ondubbelzinnige wijze kan vastgesteld worden; in geval van twijfel, kan dit vastgesteld worden door het monster over te gieten in een schei-trechter en door vervolgens na te gaan of twee fasen gescheiden kunnen worden
7° de installatie moet lekvrij zijn, structureel stabiel, duurzaam en corrosiebestendig.
```

### flemish-vlarem-ii-1995 p-19f2b75eebb667781f6db77d (cited by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
§ 2. Voor lozingen gelegen in een individueel te optimaliseren buitengebied wordt geacht aan de voorwaarden vermeld in paragraaf 1 te zijn voldaan indien het water minstens wordt gezuiverd door middel van een individuele behandelingsinstallatie voor afvalwater, waarvan de capaciteit is afgestemd op het aangesloten IE. Het verwijderingspercentage van deze individuele behandelingsinstallatie bedraagt minimaal 90 % voor biochemisch zuurstofverbruik en minimaal 70 % voor zwevende stoffen.
```

### flemish-vlarem-ii-1995 p-4df192fcf982a0c8c4cd7631 (cited by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
§ 3. De inrichtingen in het individueel te optimaliseren buitengebied waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen is verleend voor de vaststelling van het definitieve zoneringsplan, moeten onmiddellijk aan de voorwaarden, vermeld in paragraaf 1 en 2, voldoen, tenzij het anders vermeld is in het gebiedsdekkend uitvoeringsplan. Als er voorzien is in een bestaande individuele behandelingsinstallatie vóór het definitieve zoneringsplan is vastgesteld, wordt er geacht voldaan te zijn aan de voorwaarden, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-1e592a5d08a38b4a0855c069 (context by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
ART. 2.4.3.5. (vanaf 2024-10-06)
...
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (cited by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
ART. 4.2.1.1. (vanaf 2025-04-08)
De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:
- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;
- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,
- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2.
Zijn opgenomen in deel 6 :
- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;
- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie.
```

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (context by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
```

### flemish-vlarem-ii-1995 p-d3232a84e527591c4ab1d78b (cited by lk-9c6ff593-9532-43fa-ae55-42384157b4a2, lk-d2c91f5b-31db-4825-bc92-b1753fe9ec22)

```text
§ 4. Voor lozingen in het collectief te optimaliseren buitengebied wordt geacht aan de voorwaarden, vermeld in paragraaf 1, te zijn voldaan, als het afvalwater minstens gezuiverd wordt met een individuele voorbehandelingsinstallatie, die conform de code van goede praktijk gebouwd en uitgebaat is.
Voor het lozen van huishoudelijk afvalwater afkomstig van meer dan tien tijdelijke sanitaire installaties die geplaatst worden in openlucht bij een publiek toegankelijke inrichting, wordt het afvalwater minstens gezuiverd met een individuele behandelingsinstallatie waarvan de capaciteit is afgestemd op de aan te sluiten vuilvracht.
```

### flemish-vlarem-ii-1995 p-a66fb3d4a3f3b8bf0590a346 (context by lk-9c6ff593-9532-43fa-ae55-42384157b4a2)

```text
§ 5. Indien het collectief te optimaliseren buitengebied geheel of gedeeltelijk overgaat in het collectief geoptimaliseerde buitengebied, is de noodzaak tot afkoppeling van de bestaande individuele voorbehandelingsinstallatie in het veranderde gedeelte afhankelijk van de afwateringssituatie en/of de aard van de toegepaste zuiveringstechnologie.
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-1c2759759b4315dd5594c710 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
ART 5.53.6.1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-2cafc00278df0126aa3c5101 (cited by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
§1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:
1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;
2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;
3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;
4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5.
```

### flemish-vlarem-ii-1995 p-fb9904cf6cac8210dfd71c00 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
§2. Het netto onttrokken volume bemalingswater wordt maximaal beperkt of maximaal weer in de ondergrond gebracht, telkens door gebruik te maken van de beste beschikbare technieken. Bemalingswater weer in de ondergrond brengen is mogelijk door te retourneren via retourputten in de watervoerende laag waaruit het is onttrokken, of door het bemalingswater te infiltreren via een infiltratievoorziening zoals een infiltratieput, een infiltratiebekken of een infiltratiegracht. Het weer in de ondergrond brengen veroorzaakt geen wateroverlast voor derden.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoet het bemalingswater dat weer in de ondergrond wordt ingebracht, aan:
1° de milieukwaliteitsnormen voor grondwater voor ongewenste stoffen, voor toxische stoffen en voor de pH, vermeld in artikel 2.4.1.1, §2, eerste lid, van dit besluit;
2° de richtwaarde voor grondwater, vermeld in bijlage II van het VLAREBO-besluit van 14 december 2007, als er voor de stof geen milieukwaliteitsnorm gedefinieerd is conform artikel 2.4.1.1, §2, eerste lid, van dit besluit;
3° voor gevaarlijke stoffen, als een waarde voor de stof ontbreekt als vermeld in punt 1° en 2°: de rapportagegrens voor grondwater volgens de referentiemeetmethode.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag:
1° bemalingswater met een geleidbaarheid bij 20 °C hoger dan 1600 μS/cm alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere geleidbaarheid heeft;
2° bemalingswater met een chlorideconcentratie hoger dan 250 mg/l alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere chlorideconcentratie heeft.
Voor bestaande ingedeelde inrichtingen of activiteiten geldt een nieuwe, strengere waarde als vermeld in het tweede lid, na achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van de nieuwe waarden. Onder bestaande ingedeelde inrichtingen of activiteiten worden de ingedeelde inrichtingen of activiteiten verstaan die vergund zijn, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is ingediend voor de publicatie van de nieuwe waarde.
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, minstens een gedeelte van het bemalingswater, afkomstig van bemalingen die gekoppeld zijn aan een bouwput die langer actief zijn dan dertig dagen, weer in de ondergrond gebracht als er een infiltratievoorziening aangebracht kan worden, op openbaar domein of op terreinen van de werf, die bereikt kan worden via openbaar domein of via terrein van de werf met een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt de afstand, vermeld in het vijfde lid, verhoogd tot 500 meter voor bemalingen die gekoppeld zijn aan een bouwput die in klasse 1 ingedeeld zijn en die langer dan zes maanden actief zijn.
Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, bij de delen van de bemalingsinstallatie voor een bouwput die langer actief is dan dertig dagen waarbij de maximale verlaging van het grondwaterpeil meer dan zes meter onder het maaiveld bedraagt, het bemalingswater voor minimaal 75% van het onttrokken debiet weer in de ondergrond gebracht.
Het vijfde, zesde en zevende lid zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en die uiterlijk zijn opgestart op 31 december 2026.
```

### flemish-vlarem-ii-1995 p-dd548b7f4e9e67fabc22086b (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
ART. 5.6.1.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.6.1.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of in een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-76b9ca247a2b39a0f7d2e1a3 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
ART. 5.6.1.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-2caa81e28b60f75ad2e528ad (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-1c7e271f764e626da1757b8b (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
ART. 5.17.4.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.17.4.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de voormelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit besluit, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-4c4f21627c46eacc47da6b28 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
ART. 5.17.4.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1c168efe819523938ba2b3a0 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-vlarem-ii-1995 p-27cbe38b26c94a6b48b436d4 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-e58056b7286e2a3a785795fe (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging en de klasse.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2 | 1 augustus 1997 | 1 augustus 1999
Brandbare vloeistoffen | 3 | 1 augustus 1998 | 1 augustus 2000
In afwachting van dit algemeen onderzoek mogen de houders in werking worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek overeenkomstig artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.6.1.2.8 en 5.6.1.2.9.
```

### flemish-vlarem-ii-1995 p-8de4c898266316b00a8a4a4b (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-477abe92d5c5e8c01d510586 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-3db6330df5d8a3ab65656449 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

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

### flemish-vlarem-ii-1995 p-21b3ce47e643b0f82c0add35 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-42198dc15b86f54f16453870 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-f8b411ef5992fafcf2d2afc2 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
ART. 5.6.1.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-435c3cb5be66d57deba089f5 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§6. Voor bestaande houders voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:
1° minder dan 5000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;
2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-99891934c77ec615385ddb73 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-d6672cf9ac46a2a5c0f41392 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
ART. 5.17.4.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-a3fc27905581241658773ed6 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
[Afdeling 5.5.1. Algemene bepalingen (ing. BVR 7 juni 2013, art. 128, I: 20 september 2013)]
5.5.1.1.
5.5.1.1. (20/09/2013 - ...)
5.5.1.2.
5.5.1.2 (03/11/2026 - ...)
5.5.1.3.
5.5.1.3. (03/11/2026 - ...)
5.5.1.4.
5.5.1.4. (23/02/2017 - ...)
5.5.1.5.
5.5.1.5. (23/02/2017 - ...)
5.5.1.6.
5.5.1.6. (03/11/2026 - ...)
5.5.1.7.
5.5.1.7. (01/06/2015 - ...)
[Afdeling 5.5.2. Inrichtingen voor de opslag en het behandelen van restvloeistoffen, en inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die behoren bij een inrichting voor de opslag en het behandelen van restvloeistoffen (ing. BVR 7 juni 2013, art. 128, I: 20 september 2013)]
5.5.2.1.
5.5.2.1. (20/09/2013 - ...)
5.5.2.2.
5.5.2.2. (20/09/2013 - ...)
```

### flemish-vlarem-ii-1995 p-0b93a1b4e6a5e09a58472443 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
5.5.2.3.
5.5.2.3. (20/09/2013 - ...)
5.5.2.4.
5.5.2.4. (20/09/2013 - ...)
5.5.2.5.
5.5.2.1 (20/09/2013 - ...)
[HOOFDSTUK 5.6. BRANDSTOFFEN EN BRANDBARE VLOEISTOFFEN (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
[Afdeling 5.6.1. Brandbare vloeistoffen (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
[Subafdeling 5.6.1.1. Algemene bepalingen (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
5.6.1.1.1.
5.6.1.1.1. (01/06/2015 - ...)
5.6.1.1.2.
5.6.1.1.2. (23/02/2017 - ...)
5.6.1.1.3.
5.6.1.1.3. (23/02/2017 - ...)
5.6.1.1.4.
5.6.1.1.4. (23/02/2017 - ...)
5.6.1.1.5.
5.6.1.1.5. (01/06/2015 - ...)
5.6.1.1.6.
```

### flemish-vlarem-ii-1995 p-d3fd8573a377fb5130632281 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
5.6.1.1.6. (01/06/2015 - ...)
5.6.1.1.7.
5.6.1.1.7. (01/06/2015 - ...)
5.6.1.1.8.
5.6.1.1.8. (01/06/2015 - ...)
5.6.1.1.9.
5.6.1.1.9. (01/10/2019 - ...)
5.6.1.1.10.
5.6.1.1.10. (01/01/2025 - ...)
5.6.1.1.11.
5.6.1.1.11. (01/01/2025 - ...)
5.6.1.1.12.
5.6.1.1.12. (01/06/2015 - ...)
5.6.1.1.13.
5.6.1.1.13. (01/06/2015 - ...)
5.6.1.1.14.
5.6.1.1.14. (01/01/2025 - ...)
[Subafdeling 5.6.1.2. Opslag van brandbare vloeistoffen in ondergrondse houders (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
5.6.1.2.1.
5.6.1.2.1. (01/06/2015 - ...)
```

### flemish-vlarem-ii-1995 p-f48cca7c15521c8166f515db (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
5.17.3.3.2. (01/06/2015 - ...)
5.17.3.3.3.
5.17.3.3.3. (23/02/2017 - ...)
5.17.3.3.4.
5.17.3.3.4. (01/06/2015 - ...)
5.17.3.3.5.
5.17.3.3.5. (01/06/2015 - ...)
5.17.3.3.6.
5.17.3.3.6. (01/06/2015 - ...)
5.17.3.3.7.
5.17.3.3.7. (01/06/2015 - ...)
5.17.3.3.8.
5.17.3.3.8. (05/09/2016 - ...)
5.17.3.3.9.
5.17.3.3.9. (23/02/2017 - ...)
5.17.3.3.10.
5.17.3.3.10. (01/06/2015 - ...)
5.17.3.3.11.
5.17.3.3.11. (01/06/2015 - ...)
5.17.3.3.12.
```

### flemish-vlarem-ii-1995 p-fe0fd895257e91c08353b0a7 (cited by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
5.17.3.3.12. (23/02/2017 - ...)
5.17.3.3.13.
5.17.3.3.13. (01/06/2015 - ...)
5.17.3.3.14.
5.17.3.3.14. (01/06/2015 - ...)
5.17.3.3.15.
5.17.3.3.15. (01/06/2015 - ...)
5.17.3.3.16.
5.17.3.3.16. (23/02/2017 - ...)
5.17.3.3.17.
5.17.3.3.17. (23/02/2017 - ...)
[Afdeling 5.17.4. Gevaarlijke vaste stoffen en vloeistoffen (verv. BVR 16 mei 2014, art. 271, I: 1 juni 2015)]
[Subafdeling 5.17.4.1. Algemene bepalingen (verv. BVR 16 mei 2014, art. 271, I: 1 juni 2015)]
5.17.4.1.1.
5.17.4.1.1. (01/06/2015 - ...)
5.17.4.1.2.
5.17.4.1.2. (01/06/2015 - ...)
5.17.4.1.3.
5.17.4.1.3. (01/10/2019 - ...)
5.17.4.1.4.
```

### flemish-vlarem-ii-1995 p-223087ae37642202a3e71fc6 (context by lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a)

```text
5.17.4.1.4. (23/02/2017 - ...)
5.17.4.1.5.
5.17.4.1.5. (01/06/2015 - ...)
5.17.4.1.6.
5.17.4.1.6. (23/02/2017 - ...)
5.17.4.1.7.
5.17.4.1.7. (01/06/2015 - ...)
5.17.4.1.8.
5.17.4.1.8. (01/10/2019 - ...)
5.17.4.1.9.
5.17.4.1.9. (01/10/2019 - ...)
5.17.4.1.10.
5.17.4.1.10. (26/11/2022 - ...)
5.17.4.1.11.
5.17.4.1.11. (01/06/2015 - ...)
5.17.4.1.12.
5.17.4.1.12. (23/02/2017 - ...)
5.17.4.1.13.
5.17.4.1.13. (01/10/2019 - ...)
5.17.4.1.14.
```

