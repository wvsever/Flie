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
  "seconds": 13.6,
  "detail": "run by the remote factory executor at e0fbe20c6f9116636bcf0e44a170d42f12b1d7ae"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.3,
  "detail": "run by the remote factory executor at e0fbe20c6f9116636bcf0e44a170d42f12b1d7ae"
 }
]
```

## lk-d23e838f-5403-4cde-b3ab-0a4449565f3d

- inputSha256: `5ccee90ac053efd3e9766ba1349d4701986943c18dab69bba64b0cb2f19888f9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-74f921c8b9790b0ffe307425 (context), flemish-vlarem-ii-1995/p-46bc517d024009b6d26da1ee (cited), flemish-vlarem-ii-1995/p-040477e7ef66aae526d87f58 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7cecbd5679aef46285dea741 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-97ad954ef01bfd461d07cb05 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-159c6f8b2c506a1ff14ea4d7 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-5b6f1c0eb054fd2258a9fee5 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-6e34a2d9e53a566f1b3c41a2 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-da6768b5379595ffade901dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d23e838f-5403-4cde-b3ab-0a4449565f3d","kind":"obligation","title":"VLAREM II art. 4.1.12.2 § 3, first and second subparagraphs (version from 3 November 2026): in case of an incident (voorval), the operator warns without delay third parties who may suffer consequences of the emission, stating the measures they can take to avert or limit the danger; this does not apply where the rules set by the federal authority for civil protection apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-46bc517d024009b6d26da1ee","versionStart":"2026-11-03","quote":"§ 3. In geval van een voorval, waarschuwt de exploitant onverwijld derden die gevolgen kunnen ondervinden van de emissie, met opgave van de maatregelen die ze kunnen treffen om het gevaar af te wenden of te beperken."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-46bc517d024009b6d26da1ee","versionStart":"2026-11-03","quote":"Het eerste lid is niet van toepassing als de voorschriften, vastgesteld door de federale overheid in het kader van de civiele bescherming, van toepassing zijn."},{"id":"e3","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-97ad954ef01bfd461d07cb05","versionId":"1533300","versionStart":"2026-12-12","quote":"DEFINITIES RISICOBEHEERSING (afdeling 4.1.12)"},{"id":"e4","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-97ad954ef01bfd461d07cb05","versionId":"1533300","versionStart":"2026-12-12","quote":"- « voorval » : gebeurtenis zoals brand, explosie of accidentele emissie, die wordt veroorzaakt door ongecontroleerde ontwikkelingen tijdens de exploitatie van een inrichting, die hetzij onmiddellijk, hetzij na verloop van tijd gevolgen kan hebben voor de mens of voor het leefmilieu;"},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-6e34a2d9e53a566f1b3c41a2","versionStart":"2026-11-03","quote":"In artikel 4.1.12.2, §3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 7 juni 2013, wordt het derde lid vervangen door wat volgt:"}],"actor":{"text":"Operator of a classified installation at which an incident (voorval) occurs.","evidenceIds":["e1"]},"action":{"text":"Warns third parties who may suffer consequences of the emission without delay (onverwijld), stating the measures they can take to avert or limit the danger.","evidenceIds":["e1"]},"conditions":[{"text":"An incident (voorval) is an event such as a fire, explosion or accidental emission, caused by uncontrolled developments during the operation of an installation, that can have consequences for people or the environment immediately or after some time (definitions for section 4.1.12 in VLAREM II art. 1.1.2).","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The first subparagraph does not apply where the rules set by the federal authority for civil protection apply.","evidenceIds":["e2"]}],"timing":[{"text":"The warning is given without delay. Art. 16 of the decree of 1 October 2026, which refers to art. 4.1.12.2, § 3, as inserted by the Flemish government decree of 7 June 2013, replaced only its third subparagraph; the archived consolidated text shows art. 4.1.12.2 in its version from 3 November 2026 with no end date.","evidenceIds":["e1","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…) for § 3, first and second subparagraphs; art. 16 of the Flemish government decree of 1 October 2026 (archived Codex text, SHA-256 2337a092…) for the amendment history. Which federal civil-protection rules displace the duty was not researched; where they apply, this subparagraph does not.","Context read, not restated: art. 4.1.12.1 (version from 20 September 2013) requires the operator to take the measures needed to prevent incidents and limit their consequences and contains no scope limitation; under art. 4.1.12.2 § 2 the incident is also reported to the division responsible for environmental enforcement, immediately for an installation under Directive 2010/75/EU and otherwise as soon as possible. The definition of 'voorval' is quoted from the archived art. 1.1.2 version from 12 December 2026; the consolidated VLAREM II text (version of art. 1.1.2 from 3 November 2026 to 10 December 2026) has the same wording.","Relevant to a construction company only for installations it operates itself (for example a classified dewatering, storage or treatment installation on its yard).","The decree-level duty to warn third parties is DABM art. 3.7.1 § 1 (version from 23 February 2017), stated in lk-6828aefe-d352-49ae-9153-dbdede64f6d3.","LR5 improvement 2026-12-24: split from lk-723bd37b-8c35-461c-adfb-842edda7b253, which two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-9d7f088e9d78029f80321cd9) found joined two duties of art. 4.1.12.2 § 3 with different recipients, triggers and timing; this record states the third-party warning of the first subparagraph with the civil-protection exception of the second, which applies to the first subparagraph only. The definition of 'voorval' (art. 1.1.2) was added as a condition. Quotations re-checked against the archived texts.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-723bd37b-8c35-461c-adfb-842edda7b253","evidenceIds":["e1"],"note":"Atomic successor: art. 4.1.12.2 § 3, first and second subparagraphs (warning third parties; civil-protection exception)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e3","e1","e5"],"note":"Latest start among the parts the record relies on: the definition of an incident quoted from Art. 1.1.2 stands in its version from 12 December 2026. Art. 4.1.12.2 stands in the archived Codex Vlaanderen in its version from 3 November 2026, so for the main rule the date is later than strictly necessary. Art. 16 of the decree of 1 October 2026 replaced only the third subparagraph of § 3, so the quoted subparagraphs are older. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d2604189-55bb-4ebc-9e04-d7a606ccf81a

- inputSha256: `57a1c9ff0d8d8f6eb25e9e9a8d91a9f64f29f128286a6169a3f26ad571844b87`
- dependencyDigests: `{"lk-4adcb8ed-93fe-4789-bd92-420914f986b9": "51d7acc54a9a848e1dd719d6d5afa8cafac26d2ae4ad7edbadf6c4bf1df09229"}`
- passages: flemish-vlarem-ii-1995/p-f306875d92221782b826f12f (context), flemish-vlarem-ii-1995/p-161658459248d49218d28d1e (cited), flemish-vlarem-ii-1995/p-16812f29051c0beab89aacdb (context), flemish-vlarem-ii-1995/p-508ee31959387dcf8bf1b521 (context), flemish-vlarem-ii-1995/p-9c53f5c95fcfaf584dbafa82 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-d2604189-55bb-4ebc-9e04-d7a606ccf81a","kind":"obligation","title":"VLAREM II art. 3.2.3.4 (version from 4 October 2014): derogations granted before 1 June 2015 that relate to existing storage of dangerous products and flammable liquids remain applicable until the end of the permit term in accordance with the conditions in the derogation decisions; the operator keeps these decisions available for inspection by the supervisor","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-161658459248d49218d28d1e","versionStart":"2014-10-04","quote":"ART. 3.2.3.4. (vanaf 2014-10-04)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-161658459248d49218d28d1e","versionStart":"2014-10-04","quote":"De afwijkingen die voor 1 juni 2015 zijn toegestaan en die betrekking hebben op de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, blijven tot het einde van de vergunningstermijn van toepassing overeenkomstig de voorwaarden in de afwijkingsbesluiten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-161658459248d49218d28d1e","versionStart":"2014-10-04","quote":"Deze besluiten worden door de exploitant ter inzage gehouden van de toezichthouder."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"1° die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen was vergund"}],"actor":{"text":"The operator of existing storage of dangerous products and flammable liquids (art. 3.2.3.1) that holds a derogation granted before 1 June 2015.","evidenceIds":["e2","e3"]},"action":{"text":"Keeps the derogation decisions available for inspection by the supervisor; the derogations stay applicable on their own conditions until the end of the permit term.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The derogation was granted before 1 June 2015 and relates to existing storage; it applies in accordance with the conditions in the derogation decision.","evidenceIds":["e2"]}],"timing":[{"text":"Until the end of the permit term; article version from 4 October 2014.","evidenceIds":["e2","e1"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026, carried over from lk-3743e9a6): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 3.2.3.1 (version from 4 October 2014), art. 3.2.3.2 (version from 4 October 2014), art. 3.2.3.3 (version from 5 September 2016) and art. 3.2.3.4 (version from 4 October 2014) as the current versions, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Since the environmental permit decree (from 23 February 2017) permits are mostly of indefinite duration; how 'end of the permit term' applies to them was not examined.","For Flie: a company could record its derogation decisions as permit documents; Flie must not decide whether a derogation still applies.","LR5 improvement 2026-12-23: split from the compound record lk-3743e9a6-f647-4ec1-a247-d8727da5766f, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be) found joined four independently amendable articles of section 3.2.3; this record states the art. 3.2.3.4 rule on earlier derogations and the duty to keep the decisions available. Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3743e9a6-f647-4ec1-a247-d8727da5766f","evidenceIds":["e2"],"note":"Atomic successor: art. 3.2.3.4 (earlier derogations, decisions kept available)."},{"type":"DEPENDS_ON","target":"lk-4adcb8ed-93fe-4789-bd92-420914f986b9","evidenceIds":["e2"],"note":"'Bestaande opslag' is defined in art. 3.2.3.1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e4","e1","e2"],"note":"The archived Codex Vlaanderen version of Art. 3.2.3.4 starts on 4 October 2014, but the rule only concerns derogations granted before 1 June 2015 for storage that existed on 1 June 2015 (Art. 3.2.3.1), when the adaptation to the CLP Regulation took effect. The later date is used; it may be somewhat later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d59eb2d9-e95a-4e8a-8d7b-d8fb4b0d3471

- inputSha256: `3c6844b412ea44883035f331891a10e74d74b7a1331632734b212f4292f86cd5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-99891934c77ec615385ddb73 (context), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (cited), flemish-vlarem-ii-1995/p-80a4ef91bec1c10aedb66767 (cited), flemish-vlarem-ii-1995/p-6c1a2b01b90144ea99275acf (context), flemish-vlarem-ii-1995/p-b060f0419df5983a00f32827 (context), flemish-vlarem-ii-1995/p-90ed657e14799e3bee4d4026 (cited), flemish-vlarem-ii-1995/p-b44353b65dbb1b6a364c55e3 (context), flemish-vlarem-ii-1995/p-da3757e6f797170f40884a2f (context), flemish-vlarem-ii-1995/p-423e269bbe29bc276653c710 (cited), flemish-vlarem-ii-1995/p-3b54b1d97a35ba5f336799e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d59eb2d9-e95a-4e8a-8d7b-d8fb4b0d3471","kind":"deadline","title":"VLAREM II art. 5.17.4.2.12, § 1, fourth subparagraph (stores of dangerous liquids, section 5.17.4, rubric 17; version from 1 January 2025): for underground tanks first classified in rubric 17.2 or 17.3 on 1 June 2015, a corrosivity study under art. 5.17.4.2.4, § 3 was due by the same dates as the first general inspection (1 June 2016 inside water-catchment areas or protection zones, 1 June 2018 outside them) for buried metal tanks of 5,000 l or more (group 2 dangerous liquids: 10,000 l or more) and their pipes that are single-walled, or double-walled inside a water-catchment area or protection zone type I and II or near electrical conductors with significant stray currents","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6672cf9ac46a2a5c0f41392","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.12. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:\n1° enkelwandige houders;\n2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;\n3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-80a4ef91bec1c10aedb66767","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf die datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-90ed657e14799e3bee4d4026","versionStart":"2025-01-01","quote":"§6. Voor ondergrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-423e269bbe29bc276653c710","versionStart":"2025-01-01","quote":"wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-423e269bbe29bc276653c710","versionStart":"2025-01-01","quote":"Van deze paragraaf mag afgezien worden wanneer de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht."}],"actor":{"text":"Operator of an underground tank holding dangerous substances that was not classified before 1 June 2015 and is classified from that date in rubric 17.2 or 17.3.","evidenceIds":["e5"]},"action":{"text":"Had a corrosivity study under art. 5.17.4.2.4, § 3 carried out on the listed buried metal tanks and their pipes by the transition dates.","evidenceIds":["e3"]},"conditions":[{"text":"The corrosivity study concerns buried metal tanks with an individual water capacity of 5,000 l or more, or of 10,000 l or more for group 2 dangerous liquids, and their pipes that are single-walled, or double-walled inside a water-catchment area or protection zone type I and II, or double-walled near electrical conductors where significant stray currents may be present.","evidenceIds":["e3"]},{"text":"The tank was not classified before 1 June 2015 and is classified from that date in rubric 17.2 or 17.3.","evidenceIds":["e5"]},{"text":"Under art. 5.17.4.2.4, § 3, to which the study refers, the corrosivity of the soil and of the backfill is determined and categorised by an environmental expert in the discipline of soil corrosion, using the methods of annex 5.17.5 (annex not read).","evidenceIds":["e7"]},{"text":"Alternative scope, not a cumulative condition (art. 5.17.4.2.12, § 6): tanks whose storage of dangerous products was permitted on 1 June 2015 (or for which a permit application or notification of a small change was filed before that date) under former rubric 17.2 or 17.3, and which are classified from that date in the amended rubrics 17.2 or 17.3 and subject from then to stricter conditions, are a different population from the tanks of § 1 (not classified before 1 June 2015); for them the same transitional provisions as for the § 1 tanks apply only as regards the stricter conditions, without prejudice to special conditions imposed in the environmental permit.","evidenceIds":["e6"]}],"exceptions":[{"text":"Possible waiver, applicability not established: the last subparagraph of art. 5.17.4.2.4, § 3 lets that paragraph be dispensed with if the corrosivity of the soil and backfill was already determined in the last five years, or if cathodic protection is fitted without a prior soil-corrosivity study. Art. 5.17.4.2.12 asks for a study 'conform' § 3 but does not say whether this waiver applies to it.","evidenceIds":["e8"]}],"timing":[{"text":"By the same dates as the first general inspection: 1 June 2016 inside water-catchment areas or protection zones and 1 June 2018 outside them. Both dates are past.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"5,000 l (group 2: 10,000 l) individual water capacity for the corrosivity study.","evidenceIds":["e3"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995). Force: the archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 5.17.4.2.12 in the version from 1 January 2025 with an open end and the quoted wording; the Official Gazette texts of the amending decrees were not read, and force on 23 December 2026 was not verified. The same copy shows art. 5.17.4.2.4 only in the version from 1 January 2025.","Annex 5.17.5 was not read. Art. 5.17.4.2.4, § 3 was read for the method and the waiver only. What a tank whose study was missed must do now is not stated in this article.","Which regime applies to a given depot tank (rubric 6.4 and chapter 5.6, or rubric 17 and section 5.17.4) depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; 1 June 2015 is the date of a reform of the VLAREM classification of fuel and dangerous-substance storage, whose old and new rubric texts were not read here.","LR5 improvement 2026-12-24: split from lk-6513bb3a-54d9-45ee-b780-aaef40efd8cd, which two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-e270cd106589c57194ffd7dd) found joined the first general inspection and the corrosivity study, two obligations with different scopes that share only their dates; this record states the corrosivity-study deadline with its capacity threshold and the three tank types. Added the method of art. 5.17.4.2.4, § 3 and its waiver as an unresolved point (passage p-423e269bbe29bc276653c710) and presented § 6 as an alternative scope instead of a cumulative condition. Quotations re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6513bb3a-54d9-45ee-b780-aaef40efd8cd","evidenceIds":["e1"],"note":"Atomic successor for the corrosivity study of art. 5.17.4.2.12, § 1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Arts. 5.17.4.2.12 and 5.17.4.2.4. The dates by which the study was due (1 June 2016 and 1 June 2018) have passed. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d5dd9c55-20af-4175-8c8e-c850b9b2d0e9

- inputSha256: `cbbe7ae184337fb75dfdfbbcc9579b221d6ae9773717318867dd3f738a8a62fd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-828b6d89193f148c522bcffa (context), flemish-vlarem-ii-1995/p-38e747cdd88a032a0754061f (cited), flemish-vlarem-ii-1995/p-3b4ff4bb309230fb60244dbf (cited), flemish-vlarem-ii-1995/p-ec755265b95d8210434dc9a2 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (cited), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-b30bef1f81f2714c4bf3fd8f (context), flemish-vlarem-ii-1995/p-1021c5afddf735c2b3b08030 (cited), flemish-vlarem-ii-1995/p-68dbc574365c1f8526a3cffe (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d5dd9c55-20af-4175-8c8e-c850b9b2d0e9","kind":"obligation","title":"VLAREM II art. 5.17.4.3.10, § 1 (stores of dangerous liquids in above-ground containers, subsection 5.17.4.3 of section 5.17.4, rubric 17; version from 1 June 2015): all rooms where dangerous products are handled are built so that accidental spills and leaks can be collected; to prevent the spread of fire, rooms where flammable liquids of hazard category 1 or 2 are handled are built so that spills and leaks run into a collection system and then through collection gutters to one or more collection pits; that collection system may not be connected in any way, directly or indirectly, to a public sewer, surface water, a surface-water collection basin, a ditch or an aquifer","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-38e747cdd88a032a0754061f","versionStart":"2015-06-01","quote":"ART. 5.17.4.3.10. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b4ff4bb309230fb60244dbf","versionStart":"2015-06-01","quote":"§1. De constructie van alle ruimten voor de behandeling van gevaarlijke producten is zodanig uitgevoerd dat accidenteel gemorste stoffen of lekvloeistoffen kunnen opgevangen worden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b4ff4bb309230fb60244dbf","versionStart":"2015-06-01","quote":"Om brandverspreiding te voorkomen wordt de constructie van alle ruimten voor de behandeling van ontvlambare vloeistoffen van gevarencategorie 1 of 2 zodanig uitgevoerd dat accidenteel gemorste stoffen en lekvloeistoffen in een opvanginrichting terechtkomen en vervolgens via opvanggoten naar één of meerdere opvangputten geleid worden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b4ff4bb309230fb60244dbf","versionStart":"2015-06-01","quote":"De vermelde opvanginrichting mag op geen enkele manier, noch onrechtstreeks noch rechtstreeks, in verbinding staan met een openbare riolering, een oppervlaktewater, een verzamelbekken voor oppervlaktewater, een gracht of een grondwaterlaag."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-256c0827eccaf30608e03f3f","versionStart":"2015-06-01","quote":"Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1021c5afddf735c2b3b08030","quote":"Subafdeling 5.17.4.3. Opslag van gevaarlijke vloeistoffen in bovengrondse houders"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."}],"actor":{"text":"The operator of a store of dangerous liquids under section 5.17.4 of VLAREM II (installations of rubric 17 in so far as they concern dangerous solids or liquids), subsection 5.17.4.3 (storage of dangerous liquids in above-ground containers, 'bovengrondse houders', per the heading of that subsection).","evidenceIds":["e1","e5","e8"]},"action":{"text":"Builds every room where dangerous products are handled so that accidental spills and leaks can be collected.","evidenceIds":["e2"]},"conditions":[{"text":"For rooms where flammable liquids of hazard category 1 or 2 are handled, spills and leaks run into a collection system (opvanginrichting) and then through collection gutters to one or more collection pits, to prevent the spread of fire.","evidenceIds":["e3"]},{"text":"The collection system mentioned ('de vermelde opvanginrichting') may not be connected in any way, directly or indirectly, to a public sewer, surface water, a surface-water collection basin, a ditch or an aquifer. The words refer back to the collection system of the category 1 or 2 sentence, the first sentence naming none; whether the bar also covers collection arrangements for other dangerous products is not settled by the text.","evidenceIds":["e4"]},{"text":"Section 5.17.4 applies to installations of rubric 17 in so far as they concern dangerous solids or liquids; for liquid fuels only hazard pictogram GHS02 counts (art. 5.17.4.1.2, § 1).","evidenceIds":["e5","e7"]}],"exceptions":[{"text":"Short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer in ports, on quays or in rail yards, is not subject to these rules (art. 5.17.4.1.2, § 2; the second subparagraph brings back stores in ports, along quays or in rail yards intended for regular short-term storage, see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4).","evidenceIds":["e6"]}],"timing":[{"text":"Article version recorded as in force from 1 June 2015; the duty concerns the construction of the rooms and has no deadline of its own.","evidenceIds":["e1"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995). Force: the archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows arts. 5.17.4.1.1, 5.17.4.1.2, 5.17.4.3.10 and 5.17.4.3.11 in the versions from 1 June 2015 with an open end and the quoted wording; the Official Gazette texts of the amending decrees were not read, and force on 23 December 2026 was not verified.","Parallel rule for rubric 6.4 liquid fuels: lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd (arts. 5.6.1.3.9-5.6.1.3.10); not a duplicate, as the scope differs.","Which rooms count as rooms 'voor de behandeling van gevaarlijke producten' is not defined in the passages read.","For Flie: spill-response materials and the rainwater check fit an office-defined checklist for a depot store, and a spill could be logged as an incident with photos; Flie does not report to authorities and does not claim compliance.","LR5 improvement 2026-12-23: split from the compound record lk-8f0062bc-f9d5-4747-8dfb-28d790cfbee6, which two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-7c228a4a54846a0abb00b48e) found joined separately amendable duties of arts. 5.17.4.3.10 and 5.17.4.3.11 with different triggers; this record states art. 5.17.4.3.10, § 1 (construction of handling rooms for collecting spills, the category 1-2 gutter and pit rule and the no-connection rule). Quotations re-checked against the archived Codex text; the scope article 5.17.4.1.1 and the transport exclusion of art. 5.17.4.1.2, § 2 are added. The original keeps its text and history.","LR5 improvement 2026-12-24: after the INITIAL_REVIEW findings of claude-w25-rev-a and claude-w25-rev-b (package lp-a537b261eb8ca02ef7184274), the title and actor now state that subsection 5.17.4.3 concerns storage of dangerous liquids in above-ground containers, quoting the subsection heading from the archived Codex table of contents (replaced by BVR 16 May 2014, art. 271, from 1 June 2015); underground containers fall under subsection 5.17.4.2, which this record does not state. The rule itself is unchanged.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8f0062bc-f9d5-4747-8dfb-28d790cfbee6","evidenceIds":["e1"],"note":"Atomic successor of the compound record on spills, leaking containers and rainwater in bunds; the heading quoted is the article this record states."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e1","e2","e5","e6","e7","e9"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Art. 5.17.4.3.10 and of the scope articles 5.17.4.1.1 and 5.17.4.1.2. For storage that already existed on 1 June 2015, stricter rules from the adaptation to the CLP Regulation applied only from 1 June 2016 (Art. 3.2.3.3, which defers this article no further); that date has passed. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d8f32e20-d3d9-42bd-af3f-99aa2b7c66be

- inputSha256: `bc45f5e05669abe4183b0e6fea34e519bfa37844b39ec7a136c91a45e7df79f3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-febb129f11bede889110a7f2 (context), flemish-vlarem-ii-1995/p-d5c6d60db8ebe82314cea22c (cited), flemish-vlarem-ii-1995/p-3907a264618b643191ed40f2 (context), flemish-vlarem-ii-1995/p-66cdd80be9a58f8f4dc226cf (context), flemish-vlarem-ii-1995/p-e1a937e271eb4082f070f297 (cited), flemish-vlarem-ii-1995/p-afccabccf53dbfaff318e710 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d8f32e20-d3d9-42bd-af3f-99aa2b7c66be","kind":"threshold","title":"VLAREM II annex 1, classification list, rubric 15.1 (version from 3 November 2026): a covered or uncovered space where 3 to 25 motor vehicles or trailers other than passenger cars, mopeds, motorcycles or rail vehicles are parked is class 3, and one where more than 25 are parked is class 2","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d5c6d60db8ebe82314cea22c","versionStart":"2026-11-03","quote":"Art. Rubriek 10 tot 15.6. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1a937e271eb4082f070f297","versionStart":"2026-11-03","quote":"15. | Garages, parkeerplaatsen en herstellingswerkplaatsen voor motorvoertuigen Voor de definitie van personenwagen wordt verwezen naar artikel 1, § 2, 44°, van het koninklijk besluit van 15 maart 1968 houdende het algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen. Voor de definitie van bromfietsen en motorfietsen wordt verwezen naar artikel 2.17 en artikel 2.18 van het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1a937e271eb4082f070f297","versionStart":"2026-11-03","quote":"15.1. | Al dan niet overdekte ruimte waarin de volgende voertuigen gestald worden:\n1° | 3 tot en met 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 3\n2° | meer dan 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 2"}],"actor":{"text":"The operator of a covered or uncovered space where motor vehicles or trailers are parked, for example a contractor's yard for trucks, vans that are not passenger cars or machine trailers.","evidenceIds":["e3"]},"action":{"text":"Classifies the parking space under rubric 15.1 by the number of motor vehicles or trailers, other than passenger cars, mopeds, motorcycles and rail vehicles, that are parked there.","evidenceIds":["e3"]},"conditions":[{"text":"3 to 25 such vehicles or trailers: class 3; more than 25: class 2.","evidenceIds":["e3"]}],"exceptions":[{"text":"Passenger cars, mopeds, motorcycles and vehicles as defined in art. 3, 73°, of the rail code of 30 August 2013 do not count; the definitions of passenger car and of moped and motorcycle refer to the royal decrees of 15 March 1968 and 1 December 1975.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"3 and 25 vehicles or trailers (3 to 25 inclusive class 3; more than 25 class 2).","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs. The rubric block is headed 'Art. Rubriek 10 tot 15.6. (vanaf 2026-11-03)'; the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists 'Rubriek 10 tot 15.6. (03/11/2026 - ...)' with no end date. The amending decree behind the version from 3 November 2026 and the authentic annex as published were not compared.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","Whether a van counts as a 'personenwagen' follows from the technical regulation of 15 March 1968, not read here.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","Workshops (rubrics 15.2 and 15.3) and washing installations (rubric 15.4) are separate records (lk-911b8950-ec86-4a6e-87b7-38646efaaec6, lk-6c041baa-495b-44fe-96e6-bedc11bee9af).","LR5 improvement 2026-12-23: split from the compound record lk-4c823001-9cb7-413a-903b-32e3bfbb98e5, which blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b) and a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c) found joined three independent classification rules of rubric 15 for different installations; this record states rubric 15.1 (parking). Quotations re-checked against the archived VLAREM II text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4c823001-9cb7-413a-903b-32e3bfbb98e5","evidenceIds":["e1"],"note":"Atomic successor: rubric 15.1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of annex 1 (classification list), rubrics 10 to 15.6, shown in its own heading. When the quoted text of rubric 15.1 first applied was not determined. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-da2cbc9e-60de-49ef-b66a-17b4884915a1

- inputSha256: `8ad423a4b9497a6e6404236276aec02057a76604c7b3a2ab8f2958cbf5125187`
- dependencyDigests: `{"lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc": "81aa241011e8bfa852446a33b8b086c8ceccc8fe6f45a7dc287f4676232ea8af"}`
- passages: flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (cited), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995/p-a18d37738d655e332f8a2a0e (context), flemish-vlarem-ii-1995/p-2baa2427b24a0171c9ae06fb (cited), flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-5c0d9e370c39e0b3a60adb8a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da2cbc9e-60de-49ef-b66a-17b4884915a1","kind":"prohibition","title":"VLAREM II art. 5.16.4.2.1, 2° (installations of subrubric 16.4): movable gas containers that do not meet the product rules applicable to them may not be filled","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a376648d0ab0d76ba372635d","quote":"Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a376648d0ab0d76ba372635d","quote":"2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2baa2427b24a0171c9ae06fb","versionStart":"2015-06-01","quote":"Subafdeling 5.16.4.2 is van toepassing op de verplaatsbare recipiënten aanwezig of opgeslagen in de inrichting."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b9250e64cd084b951f8e0775","quote":"5.16.4.2.1. (... - ...)"}],"actor":{"text":"Operator of an installation of subrubric 16.4 that fills movable gas containers. The article names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Do not fill movable containers filled or intended to be filled with compressed, liquefied or dissolved gases if they do not meet the product rules that apply to those containers.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Section 5.16.4 applies to installations of subrubric 16.4: non-domestic filling of movable containers and supply of motor vehicles, except installations of rubric 16.9.","evidenceIds":["e3","e4"]},{"text":"Subsection 5.16.4.2 also applies to the movable containers present or stored in the stores of dangerous gases in movable containers that art. 5.17.3.2.11 covers (version from 1 June 2015).","evidenceIds":["e5"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and tank containers (art. 5.16.4.1.1).","evidenceIds":["e6"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.2.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e2","e7"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.2.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The permitted load and the product rules are set by other instruments, which were not read. Transport rules (ADR) and pressure-equipment rules were not checked.","Existing installations: art. 3.2.1.2 § 3 (p-5b539a484b5d330c5db0b562) applies stricter rules of VLAREM II to installations with a running permit from 1 January 1996, and emission or construction standards for new installations from 1 January 1999 where no specific rule for existing installations exists. Whether an older permit still matters for a given installation is unknown.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000020; scope, exclusion and the extension of art. 5.17.3.2.11 added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000020","evidenceIds":["e2"],"note":"Atomic successor: art. 5.16.4.2.1, 2° (product rules)."},{"type":"DEPENDS_ON","target":"lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc","evidenceIds":["e5"],"note":"Art. 5.17.3.2.11 extends subsection 5.16.4.2 to the containers in the gas stores described in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4","e1","e2","e3","e5","e7"],"note":"Latest start among the parts the record relies on: the classification list (annex 1, rubric 16.4), which sets the scope, is quoted in its version from 3 November 2026. The Codex Vlaanderen prints Arts. 5.16.4.2.1 and 5.16.4.1.1 as a single version without a start date, so the rule itself is older and the date is later than strictly necessary; since when it has applied is not shown. Art. 5.17.3.2.11, which extends the rule to stores of movable containers, is quoted in its version from 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dac55956-7e3c-4dc6-b159-b7838e6bf91e

- inputSha256: `75531dfd67ee572be429f61ebcdfe2a5f51163ea6c26c14fca6adb3d58dc8bc1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c6a377a23b99b2fcc7d1a9f0 (context), flemish-vlarem-ii-1995/p-e791fc1461d7638bbbc49cf2 (cited), flemish-vlarem-ii-1995/p-a04747077dacd459c98c6ed1 (cited), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-e2bccd6c7890baa89f5a9dab (context), flemish-vlarem-ii-1995/p-7aa8ed764fc42c9522e1b621 (context), flemish-vlarem-ii-1995/p-856abbf196f87981d9073c1f (cited), flemish-vlarem-ii-1995/p-efef336957444a5005b069c4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dac55956-7e3c-4dc6-b159-b7838e6bf91e","kind":"obligation","title":"VLAREM II art. 5.16.4.4.10, § 1, 1° to 7° (buried LPG tanks and underground LPG pipes at motor-fuel refuelling stations, subrubric 16.4; version from 1 October 2019): the installation, coating, cathodic protection and equipment of buried tanks follow a code of good practice; 5 m minimum horizontal distance between the tanks, taps, valves, pumps and filling openings and openings of dwellings, openings of work rooms not under the open-fire ban, public roads, neighbouring property and sewers; corrosion protection of the tank and the underground pipes set by the operator on the advice of a competent expert or recognised soil-corrosion expert, with in any case coating and cathodic protection of the tank; coating of at least 3 kV/mm and polarisation potential of -850 mV or more negative (-950 mV with sulphate-reducing bacteria); anchoring, coating check by a recognised environmental expert before covering and 50 cm cover; electrical insulation and earthing; approval certificate contents","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"Met behoud van de toepassing van subafdeling 5.17.3.3 beantwoorden de ingegraven houders of ondergrondse leidingen die vloeibaar gemaakte petroleumgassen bevatten en aangewend worden in bevoorradingsstations voor motorbrandstof aan de volgende voorwaarden:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a04747077dacd459c98c6ed1","versionStart":"2019-10-01","quote":"§ 2. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoor­raden van motorvoertui­gen die binnen het bedrijf blijven en die ter plaatse met LPG worden bevoorraad, voor­waar­den worden opgelegd die afwijken van de bepa­lin­gen van onder­havige afdeling."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"1° de installatie, de bekleding, de kathodische be­scher­ming en de uitrus­ting van ingegraven houders worden uitgevoerd vol­gens een code van goede prak­tijk;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"2° de minimumafstand in horizontale projectie gemeten, die de houders, de kranen, de kleppen, de pompen en de vulopeningen van die houders moet scheiden van elke opening van een woonlokaal, van elke opening van een werklokaal dat niet onderworpen is aan het open vuurverbod, van elke openbare weg, van elke naburige eigendom en van riolen, bedraagt 5 m;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"3° de nodige voorzieningen worden getroffen om de houder en de onder­grond­se leidin­gen, tegen corrosie te beschermen; de aard en de omvang van deze voorzieningen worden bepaald door de exploitant in overleg met en op basis van het advies van een bevoegd deskundi­ge of van een milieudes­kundige erkend in de discipline bodem­cor­rosie; dit advies steunt ondermeer op een onder­zoek van de bodem­gesteld­heid, dat tenminste betrek­king heeft op de soort­ge­lijke weerstand en de zuurte­graad (pH) van de bodem, alsook het al dan niet aanwezig zijn van zwerf­stromen en sulfaat­reduceren­de bacteri­ën; in elk geval dient de houder voor­zien van een bekle­ding en van een kathodische bescher­ming;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"4° de sub 3° bedoelde kathodische beschermingen dienen tenmin­ste aan volgen­de regels te voldoen:"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"a) de bekleding van de houder en de ondergrondse leidin­gen heeft een diëlektrische weerstand van ten­min­ste 3 kV/mm;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"b) de kathodische bescherming is zodanig dat het te be­scher­men opper­vlak een polarisatiepotentiaal heeft van -850 mV of een meer negatieve waarde, geme­ten ten op­zichte van een Cu/Cu SO4-referen­tieëlek­tro­de; het potentiaal be­draagt -950 mV of een meer negatieve waarde, wanneer sul­faatredu­ce­rende bacte­riën in de bodem aanwezig zijn;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"5° de houder wordt verankerd in een onvervormbare funde­ring aange­bracht op de bodem van de uitgra­ving; nadat de houder in de uitgraving is ge­plaatst en alvo­rens hij wordt bedekt gaat een erkend milieudes­kundige na of de bekle­ding van de houder nog in goede staat verkeert en de diëlek­tri­sche weer­stand tenminste gelijk is aan deze die door de bevoegde deskundige goedge­keurd is; indien dit niet het geval is, wordt de oor­zaak opgespoord en verholpen, waar­na de diëlektrische weer­stand opnieuw gemeten wordt; de houder wordt bedekt met een 50 cm dikke laag inerte en onbrandbare ge­zeefde materia­len; in­dien andere methoden van ver­ankering een gelijk­waardige waarborg verzeke­ren zijn deze eveneens toegelaten;"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"6° de houder is elektrisch geïsoleerd van het boven­grondse deel van de installatie; het geheel van de bo­vengrondse lei­din­gen wordt stroomop­waarts van deze isolatie elektrisch geaard;"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"7° het attest van goedkeuring dat de erkende milieu­deskundige afle­vert na kennis genomen te hebben van het onderzoek van de bodemge­steld­heid vermeldt eveneens:"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"a) de goedkeuring van de bekleding van de houder en van de onder­grondse leidingen, rekening hou­dend met de bodem­ge­steld­heid;"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"b) de goedkeuring van de keuze van de kathodi­sche be­scher­ming;"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"c) het resultaat van de sub 5° vermelde meting van de di­ëlek­tri­sche weerstand van de bekleding;"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"d) de polarisatiepotentiaal van het te beschermen opper­vlak gemeten ten opzichte van de Cu/CuSO4 referentie­lek­tro­de;"}],"actor":{"text":"Operator of a motor-fuel refuelling station of subrubric 16.4 with buried LPG tanks or underground LPG pipes; point 3° names the operator, who decides the corrosion protection on the advice of a competent expert or an environmental expert recognised in soil corrosion, and points 5° and 7° give the coating check and the approval certificate to a recognised environmental expert. The other points are worded passively.","evidenceIds":["e1","e2","e8","e12","e14"]},"action":{"text":"Install and equip buried tanks, and coat and cathodically protect them, according to a code of good practice; keep the 5 m distances; protect the tank and the underground pipes against corrosion as set on the expert's advice, in any case with coating and cathodic protection of the tank, meeting the 4° values; anchor the tank in a non-deformable foundation, have the coating and dielectric resistance checked before covering (finding and remedying any defect and measuring again) and cover it with 50 cm of inert, non-combustible sieved material; insulate the tank electrically from the above-ground part and earth the above-ground pipes upstream of that insulation; the approval certificate states the items of 7° a) to d).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18"]},"conditions":[{"text":"Applies, without prejudice to subsection 5.17.3.3, to buried tanks or underground pipes containing liquefied petroleum gases that are used in motor-fuel refuelling stations (art. 5.16.4.4.10, § 1, opening words).","evidenceIds":["e1"]},{"text":"Section 5.16.4 applies to the installations of subrubric 16.4 of the classification list (art. 5.16.4.1.1).","evidenceIds":["e2"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and loading vessels (art. 5.16.4.1.1).","evidenceIds":["e3"]},{"text":"For refuelling motor vehicles that stay within the company and are refuelled there with LPG, the environmental permit may impose conditions that depart from the provisions of section 5.16.4 (art. 5.16.4.4.10, § 2) and of subsection 5.16.4.4 (art. 5.16.4.4.0, 6°).","evidenceIds":["e4","e5"]},{"text":"Other anchoring methods giving an equivalent guarantee are allowed.","evidenceIds":["e12"]}],"timing":[{"text":"Coating check after the tank is placed in the excavation and before it is covered.","evidenceIds":["e12"]}],"quantities":[{"text":"5 m minimum distance measured in horizontal projection.","evidenceIds":["e7"]},{"text":"Dielectric resistance of the coating of the tank and the underground pipes of at least 3 kV/mm.","evidenceIds":["e10"]},{"text":"Polarisation potential of -850 mV or more negative against a Cu/CuSO4 reference electrode; -950 mV or more negative when sulphate-reducing bacteria are present in the soil.","evidenceIds":["e11"]},{"text":"Cover layer of 50 cm of inert, non-combustible sieved material.","evidenceIds":["e12"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data, flemish-vlarem-ii-1995, SHA-256 1acee144…) as plain text; the headings of art. 5.16.4.4.0 and 5.16.4.4.10 read '(vanaf 2019-10-01)', the heading of art. 5.16.4.1.1 gives no start date ('(vanaf )'), and the passages carry no version ID. Force on the date of use, later amendments and the authentic Belgian Official Gazette text were not verified. Subsection 5.17.3.3, which § 1 leaves applicable, was not read for this record.","LR5 improvement 2026-12-24: split from the compound record lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd after blind Opus final review claude-w25-rev-b (package lp-b2d6855188f44e650d6fb369, finding f1, MAJOR) found that art. 5.16.4.4.10, § 1 joins requirements with distinct actors and triggers; this record states points 1° to 7° (installation and placement) with the opening words of § 1, the section scope of art. 5.16.4.1.1 and the permit derogations of art. 5.16.4.4.10, § 2 and art. 5.16.4.4.0, 6°. Quotations re-checked against the archived text. The original keeps its text and history.","Point 1° names only buried tanks ('ingegraven houders'); the underground pipes come in through the corrosion protection of 3° and the coating value of 4°, a), and the mandatory coating and cathodic protection 'in any case' of 3° concern the tank. Which code of good practice applies is not named in the text and is unknown.","Points 8° (yearly cathodic-protection check), 10° (fence) and 11° (definitive taking out of service) are in sibling records split from the same original; point 9° (the operator keeps the installation in good state, also art. 5.16.4.4.0, 1°) is not stated in these successors.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd","evidenceIds":["e6","e7","e8","e9","e12","e13","e14"],"note":"Atomic successor: art. 5.16.4.4.10, § 1, 1° to 7° (installation and placement)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e1","e4","e5","e2"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Arts. 5.16.4.4.10 and 5.16.4.4.0. The Codex shows no start date for the scope article 5.16.4.1.1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0

- inputSha256: `a7d8b39784d30c4ac9e8387e06861595f046c38676c9b74e1ccf1163af6d026d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4aeaca627ce4744b4b4277bc (context), flemish-vlarem-ii-1995/p-da569a922f88b1773fe8e3f6 (cited), flemish-vlarem-ii-1995/p-d825012be23839c412b939f0 (context), flemish-vlarem-ii-1995/p-8790b82c208fcbcf94ab877b (context), flemish-vlarem-ii-1995/p-79f175108f9c193f6e2fa49d (cited), flemish-vlarem-ii-1995/p-5aa6d5319b61d86b85815926 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (context), flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (cited), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (cited), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (context), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (cited), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0","kind":"obligation","title":"VLAREM II art. 5.6.1.2.1, § 3 (underground tanks for flammable liquids, section 5.6.1, version from 1 June 2015): where there is a risk of flooding or high water, the necessary provisions are made to prevent empty tanks from being lifted; whether this applies to existing tanks and to tanks first classified on 1 June 2015 is not settled by the text (arts. 5.6.1.2.11 and 5.6.1.2.12)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da569a922f88b1773fe8e3f6","versionStart":"2015-06-01","quote":"ART. 5.6.1.2.1. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79f175108f9c193f6e2fa49d","versionStart":"2015-06-01","quote":"§3. Bij gevaar voor overstroming of hoge waterstand worden de nodige voorzieningen aangebracht om te beletten dat de ledige houders zouden worden opgelicht."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76b9ca247a2b39a0f7d2e1a3","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.11. (vanaf 2025-01-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2caa81e28b60f75ad2e528ad","versionStart":"2025-01-01","quote":"1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8b411ef5992fafcf2d2afc2","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.12. (vanaf 2025-01-01)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."}],"actor":{"text":"Not named: § 3 is worded in the passive. The record reads it as a condition for the operator of the classified storage; a contractor placing the tank carries it out in practice.","evidenceIds":["e2"]},"action":{"text":"Makes the necessary provisions to prevent empty underground tanks from being lifted.","evidenceIds":["e2"]},"conditions":[{"text":"Only where there is a risk of flooding or high water.","evidenceIds":["e2"]},{"text":"Section 5.6.1 applies to storage places for flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1); subsection 5.6.1.2 concerns underground tanks. Rubric 6.4 covers 'brandbare vloeistoffen' (liquids without a CLP hazard pictogram, and liquid fuels without GHS02, with a flash point above 60 °C up to 250 °C) from a total storage capacity of 200 l; GHS02-labelled liquid fuels are classified under rubric 17.3 instead.","evidenceIds":["e3","e4","e5","e6"]}],"exceptions":[{"text":"Existing tanks (art. 5.6.1.2.11, § 1: tanks whose operation was permitted on 1 January 1993 or whose permit renewal was then pending, tanks in use on 1 September 1991 that were not classified under title I of the General Regulation for Labour Protection, and tanks notified before 1 July 1993 under title I of VLAREM) and underground tanks not classified before 1 June 2015 and classified in rubric 6.4 from that date (art. 5.6.1.2.12, § 1): the section's provisions on the construction and installation method of the tanks do not apply to them (art. 5.6.1.2.11, § 2; art. 5.6.1.2.12, § 1). The text does not say whether the anti-uplift provisions of § 3 are such a provision; this record does not resolve it.","evidenceIds":["e7","e8","e9","e10","e11"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.2.1 (version from 1 June 2015) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Classification thresholds are not restated here: rubric 6.4 is lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56 and rubric 17.3.2.1.1 lk-220d70e6-d147-496a-839b-95f0be4b5c32; whether a particular depot, yard or site tank is classified, and in which class, is not concluded here. The rubric 17 counterpart of art. 5.6.1.2.1 is art. 5.17.4.2.1 (lk-76060f03-883a-4f24-96fe-74e1a75214ec and the split record lk-f7addf79-5743-4b09-b250-dbf2cb71dd60).","Art. 5.6.1.2.12, § 6 (tanks permitted under the former rubrics 17.2 or 17.3 before 1 June 2015 that became subject to stricter conditions) was read but not claimed. The Codex consolidation of 13 December 2026 lists arts. 5.6.1.2.1 ('01/06/2015 - ...'), 5.6.1.2.11 and 5.6.1.2.12 ('01/01/2025 - ...') with no end date.","Art. 5.6.1.2.1 is split over lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b (§ 1), lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f (§ 2) and lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0 (§ 3).","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same.","LR5 improvement 2026-12-23: split from the compound record lk-5379f79a-2bd4-41c3-974c-2ca275a7f689, which a blind Opus initial review (claude-w25-rev-b) found joined three independently amendable requirements of art. 5.6.1.2.1 (§ 1 protection, § 2 distances, § 3 uplift), and a blind Opus initial review (claude-w25-rev-a) found the existing-tank and 2015 transitional exceptions of arts. 5.6.1.2.11 and 5.6.1.2.12 missing; this record states § 3 (anti-uplift provisions where there is a risk of flooding or high water). Quotations re-checked against the archived VLAREM II text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5379f79a-2bd4-41c3-974c-2ca275a7f689","evidenceIds":["e1"],"note":"Atomic successor: art. 5.6.1.2.1, § 3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e4","e1","e2","e5","e7"],"note":"Latest start among the parts the record relies on: the definition of flammable liquids quoted from Art. 1.1.2 stands in its version from 12 December 2026. Art. 5.6.1.2.1 stands in the archived Codex Vlaanderen in its version from 1 June 2015, so for the main rule the date is later than strictly necessary. The classification list is quoted in its version from 3 November 2026 and the rules on older tanks (Arts. 5.6.1.2.11 and 5.6.1.2.12) in their versions from 1 January 2025. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-df018c77-af11-41cb-8d6b-fc47c68560c7

- inputSha256: `04df9878276b08c4fbec70c98c1f8df0068658a906bba60f80cf3f1179ce8f03`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-71769b721271d454f9ad3a02 (context), flemish-vlarem-ii-1995/p-28087a67bb3a6c2f77d3d958 (cited), flemish-vlarem-ii-1995/p-e3e9f070588e63ce582bb01d (context), flemish-vlarem-ii-1995/p-428476a844aaeede9f702335 (context), flemish-vlarem-ii-1995/p-c72543cbe603ddb9a990141e (cited), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (cited), flemish-vlarem-ii-1995/p-e5105981344cd985ee9aa7db (context), flemish-vlarem-ii-1995/p-add271578a63200e28dfba34 (cited), flemish-vlarem-ii-1995/p-937b9f0f68830b2270d5dd03 (context), flemish-vlarem-ii-1995/p-a8b6ecdf5bb49eccf7dff64f (context), flemish-vlarem-ii-1995/p-464746ec4d83dd7210468eb0 (cited), flemish-vlarem-ii-1995/p-026bb255a560453825cf219a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-76d00d45014823a3166ae1f0 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e1549afe69e01a3c7a3eb9b9 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-cf4220667155f539c1545c86 (context), flemish-vlarem-ii-1995/p-231bb9ab807d78c21f35c16c (context), flemish-vlarem-ii-1995/p-5b539a484b5d330c5db0b562 (cited), flemish-vlarem-ii-1995/p-998d2c6ee921c6e952179e6c (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (cited), flemish-vlarem-ii-1995/p-50a3b23eef18fac2d3379951 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df018c77-af11-41cb-8d6b-fc47c68560c7","kind":"obligation","title":"VLAREM II art. 5.53.2.1 (groundwater extraction, rubric 53): the borehole is sealed at the top to prevent pollution of the aquifers","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voor-komen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c72543cbe603ddb9a990141e","versionStart":"2022-11-26","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Winning van grondwater"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-add271578a63200e28dfba34","versionStart":"2025-04-08","quote":"De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-464746ec4d83dd7210468eb0","versionStart":"2025-04-08","quote":"De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"(ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e1549afe69e01a3c7a3eb9b9","quote":"5.53.2.1. (... - ...)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5b539a484b5d330c5db0b562","versionStart":"2017-02-23","quote":"(In afwijking van artikel 3.2.1.2, § 3, en tenzij anders vermeld in de desbetreffende bepalingen moeten bestaande inrichtingen aan de strengere en bijkomende voorschriften die door het B.V.R. 19 januari 1999 aan dit besluit worden toegevoegd, voldoen:\n1° vanaf 1 januari 2003 voor de strengere of bijkomende voorschriften die emissie- of constructienormen betreffen;\n2° vanaf 1 januari 2000 voor de strengere of bijkomende voorschriften die geen emissie- of constructienormen betreffen;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06e50ffb12389ad913b211ba","versionStart":"2010-03-05","quote":"Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"de waterbeheersing van mijnverzakkingsgebieden"}],"actor":{"text":"Operator of a classified groundwater extraction (rubric 53) and the company that drills or builds the well. The article names no addressee; both are inferred.","evidenceIds":["e1","e2"]},"action":{"text":"Seal the borehole at the top to prevent pollution of the aquifers.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.53 applies to the installations of rubric 53 of the classification list, groundwater extraction, which includes dewatering for works and utilities (rubric 53.2) (art. 5.53.1.1 § 1, version from 26 November 2022).","evidenceIds":["e2","e3","e4"]},{"text":"The rules also apply to the monitoring wells (peilputten) that arts. 5.53.4.1 and 5.53.6.2.5 require (versions from 8 April 2025).","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Not classified in rubric 53, and so outside chapter 5.53, if they lie outside protection zone type III: extraction only with a hand, foot or nose pump; extraction of at most 150 m³ a year used only for household purposes; dewatering of at most 150 m³ net a year needed to make or keep the use or operation of structures or sites possible, or for maintenance works on the structures on the site, except the dewatering classified in rubric 53.5, 1° (operation of public roads, tunnels included, or public transport infrastructure) or 53.5, 2° (water control in mining subsidence areas); and dewatering technically necessary for works, utilities or preliminary archaeological research with less than 1,000 m³ a day and less than 10,000 m³ a year, a lowering of the groundwater to at most 4 m below ground level and a period of at most 14 days after start-up (annex 1, version from 3 November 2026). This is no exemption from the rule itself: art. 6.9.1.2 (version from 5 March 2010) imposes the same rule, in the same words, on groundwater extractions and boreholes that are not classified (art. 6.9.0.1).","evidenceIds":["e7","e2","e12","e13","e14","e15"]},{"text":"Drainage at private housing units, or to comply with legal duties for operating installations, public roads (tunnels included) or public transport infrastructure, is not classified in any zone. Chapter 5.53 then does not apply, but art. 6.9.1.2 imposes the same rule where non-classified groundwater extraction or a borehole is involved.","evidenceIds":["e8","e2","e12","e13"]}],"timing":[{"text":"Inserted by the decree of 19 January 1999, art. 240, in force on 1 May 1999 according to the Codex annotation.","evidenceIds":["e9"]},{"text":"The archived Codex lists art. 5.53.2.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026.","evidenceIds":["e1","e10"]},{"text":"Existing installations had to meet the stricter or additional rules added by the decree of 19 January 1999 from 1 January 2003 for emission or construction standards and from 1 January 2000 for other rules, unless otherwise provided (art. 3.2.1.2 § 3).","evidenceIds":["e11"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.53.2.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Drilling, building or changing the well may only be done by a recognised drilling company, unless the activity is outside that recognition: lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80 (art. 5.53.1.2). The code of good practice of annex 5.53.1 gives technical detail and was not compared here.","Groundwater extractions and boreholes that are not classified fall under chapter 6.9: lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f (art. 6.9.1.1, good practice, recognised drilling company and notification) and lk-06e50ffb-1238-4ad9-a3b2-11baa7c49b2b (art. 6.9.1.2, the same three rules as art. 5.53.2.1, in one record). Other borings are the subject of chapter 5.55: lk-42f3425a-bbde-4d8d-8f8b-22b19d60f07d.","Whether this rule is a construction standard (1 January 2003) or another rule (1 January 2000) under the transition for existing installations is not settled by the text; both dates have passed.","The other rules of the article are the separate records lk-f55b626d-3033-44ed-8e1b-583cfce84d88 and lk-0e36440c-21fd-4a27-816b-95aec6f18c8e.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000033; scope, start date and transition added.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-fr8): the first exception now states that art. 6.9.1.2 imposes the same rule on non-classified extractions and boreholes, and names the dewatering of rubric 53.5, 1° and 2°, that the 150 m³ exemption leaves out.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000033","evidenceIds":["e1"],"note":"Atomic successor: art. 5.53.2.1, first sentence (sealing the top)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e14","e1","e9","e2","e5","e6"],"note":"Latest start among the parts the record relies on: the classification list (annex 1, rubric 53), which sets the scope, is quoted in its version from 3 November 2026. Art. 5.53.2.1 has no version date in the Codex Vlaanderen, but its marker says that it was inserted with effect from 1 May 1999, so for the main rule the date is later than strictly necessary. The scope article 5.53.1.1 dates from 26 November 2022 and the articles on observation wells from 8 April 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of rubrics 46 to 56 ends on 25 September 2027, but the archived version from 26 September 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dfeaef05-5642-4ae3-be88-38ac3f336bb4

- inputSha256: `9f26d0c451428636c121b38d4077c570feaff6e35da56d33942d5a64480cd5c6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (context), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (cited), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (context), flemish-vlarem-ii-1995/p-a611b130a66a7e094d9c46a2 (context), flemish-vlarem-ii-1995/p-4104a89df2d3248d5a143b8f (cited), flemish-vlarem-ii-1995/p-841cbaf349996066f6f0d3a1 (context), flemish-vlarem-ii-1995/p-d0b761213e52dbe9459354ca (context), flemish-vlarem-ii-1995/p-a212a2242eb578072d9cc995 (cited), flemish-vlarem-ii-1995/p-b6ab68ec5b9a37883d709caf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dfeaef05-5642-4ae3-be88-38ac3f336bb4","kind":"deadline","title":"VLAREM II art. 5.6.1.2.12, § 1, second, third and fifth subparagraphs (stores of flammable liquids, rubric 6.4; version from 1 January 2025): for underground tanks first classified in rubric 6.4 on 1 June 2015, the general inspection of art. 5.6.1.2.8, § 2 was due for the first time by 1 June 2016 inside water-catchment areas or protection zones and by 1 June 2018 outside them, and the tanks could stay in use pending it; from the first general inspection the periodic inspections follow arts. 5.6.1.2.8 and 5.6.1.2.9; art. 5.6.1.2.8, § 2 excludes reinforced thermosetting plastic tanks from the general inspection","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8b411ef5992fafcf2d2afc2","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.12. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"Het algemeen onderzoek als vermeld in artikel 5.6.1.2.8, §2 wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.\nIn afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.2.8. en 5.6.1.2.9."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4104a89df2d3248d5a143b8f","versionStart":"2025-01-01","quote":"§6. Voor ondergrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of 17.3 van de indelingslijst zoals deze van toepassing was vóór 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4, en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden, dezelfde overgangsbepalingen als voor de houders, vermeld in paragraaf 1."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a212a2242eb578072d9cc995","versionStart":"2025-01-01","quote":"Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:"}],"actor":{"text":"Operator of an underground tank holding flammable liquids that was not classified before 1 June 2015 and is classified from that date in rubric 6.4.","evidenceIds":["e5"]},"action":{"text":"Had the first general inspection under art. 5.6.1.2.8, § 2 carried out by the transition dates, and from then has the periodic inspections carried out under arts. 5.6.1.2.8 and 5.6.1.2.9.","evidenceIds":["e2","e4"]},"conditions":[{"text":"The tank was not classified before 1 June 2015 and is classified from that date in rubric 6.4.","evidenceIds":["e5"]},{"text":"Alternative scope, not a cumulative condition (art. 5.6.1.2.12, § 6): tanks whose storage of flammable liquids was permitted on 1 June 2015 (or for which a permit application or notification of a small change was filed before that date) under former rubric 17.2 or 17.3, and which are classified from that date in rubric 6.4 and subject from then to stricter conditions, are a different population from the tanks of § 1 (not classified before 1 June 2015); for them the same transitional provisions as for the § 1 tanks apply only as regards the stricter conditions, without prejudice to special conditions imposed in the environmental permit.","evidenceIds":["e6"]}],"exceptions":[{"text":"Art. 5.6.1.2.8, § 2, to which the deadline refers, opens 'Behalve voor houders uit gewapende thermohardende kunststoffen': the general inspection it sets does not apply to tanks of reinforced thermosetting plastics. Art. 5.6.1.2.12 does not repeat this exclusion.","evidenceIds":["e7"]}],"timing":[{"text":"First general inspection by 1 June 2016 inside water-catchment areas or protection zones and by 1 June 2018 outside them; the tanks could stay in use pending it. Both dates are past.","evidenceIds":["e2"]},{"text":"From the date of the first general inspection the periodic inspections follow arts. 5.6.1.2.8 and 5.6.1.2.9.","evidenceIds":["e4"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995). Force: the archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 5.6.1.2.12 in the version from 1 January 2025 with an open end and the quoted wording; the Official Gazette texts of the amending decrees were not read, and force on 23 December 2026 was not verified. The same copy shows art. 5.6.1.2.8 only in the version from 1 January 2025.","Art. 5.6.1.2.8, § 2 was read for its opening exclusion; its inspection intervals and contents are not stated as claims here. Art. 5.6.1.2.9 was not read. What a tank whose first inspection was missed must do now is not stated in this article.","Which regime applies to a given depot tank (rubric 6.4 and chapter 5.6, or rubric 17 and section 5.17.4) depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; 1 June 2015 is the date of a reform of the VLAREM classification of fuel and dangerous-substance storage, whose old and new rubric texts were not read here.","LR5 improvement 2026-12-24: split from lk-8486ce4e-5c0f-4d48-8a47-2ac228133220, which two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-e270cd106589c57194ffd7dd) found joined the first general inspection and the corrosivity study, two obligations with different scopes that share only their dates; this record states the first-inspection deadline with the keep-in-use clause and the periodic inspections that follow. Added the exclusion of reinforced thermosetting plastic tanks from art. 5.6.1.2.8, § 2 (passage p-a212a2242eb578072d9cc995) and presented § 6 as an alternative scope instead of a cumulative condition. Quotations re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8486ce4e-5c0f-4d48-8a47-2ac228133220","evidenceIds":["e1"],"note":"Atomic successor for the first general inspection of art. 5.6.1.2.12, § 1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Arts. 5.6.1.2.12 and 5.6.1.2.8. The first-control dates that the record states for older tanks have passed. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b

- inputSha256: `17fd6207aafb83bd0cba0c1fc861aab453b67a8b297240f377e2f06503c5a114`
- dependencyDigests: `{"lk-7016b71a-2f4a-42a2-af92-000000000071": "db2c06019a402213330c6bb56c9ea6ce3cd9727fe12a0fd322898ad4895037ab"}`
- passages: flemish-vlarem-ii-1995/p-8d0ffaeaf86966438f146ba1 (context), flemish-vlarem-ii-1995/p-34e0627868d6a6683164dae7 (cited), flemish-vlarem-ii-1995/p-e0bc58555fbbb6bf7b895d74 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-7154dd605119aa7d0498048c (context), flemish-vlarem-ii-1995/p-522dacacc5141a0894b839f1 (cited), flemish-vlarem-ii-1995/p-bff240903245902c40108b56 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995/p-637a1a9ef5859b06378deeb3 (context), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-1bf5e024841236a2a25747f7 (cited), flemish-vlarem-ii-1995/p-454f1418c0b7bd43c8494a72 (cited), flemish-vlarem-ii-1995/p-e2901c5de158e68d05139612 (cited), flemish-vlarem-ii-1995/p-ea26e5b91cc1b5abae5f619b (cited), flemish-vlarem-ii-1995/p-10aaa2c61c4bdef3aaa03ef6 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-054c6bfc59de173dcc4aaa1d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b","kind":"obligation","title":"VLAREM II art. 5.16.4.3.1 § 7, first paragraph (filling centres for movable LPG containers): a room with a filling post is effectively ventilated, and natural ventilation has openings at floor level that open into the open air","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34e0627868d6a6683164dae7","quote":"§ 7. Indien de vulpost in een lokaal is ingericht dan dient dit lokaal doelmatig verlucht. In geval van natuurlijke ver-luchting zijn tegen de grond, in de open lucht uitmondende openingen aangebracht."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-522dacacc5141a0894b839f1","quote":"Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bff240903245902c40108b56","quote":"[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bf5e024841236a2a25747f7","quote":"§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-454f1418c0b7bd43c8494a72","quote":"§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea26e5b91cc1b5abae5f619b","quote":"§ 4. De plaatsen voor het ontgassen van de recipinten en andere bijzondere werken waardoor gassen kunnen vrijkomen, vergroot met een veiligheidszone van 3 m breedte, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze werken in een lokaal worden uitgevoerd dan is het geheel van het lokaal aan dezelfde voorwaarden onder-worpen als de vulposten."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-10aaa2c61c4bdef3aaa03ef6","quote":"§ 5. De plaatsen waar de pompen, compressoren, verschillende toestellen en onderdelen zijn opgesteld, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze elementen in een lokaal zijn ingericht, dan is het geheel van het lokaal aan dezelfde voorwaarden onderworpen als de vulposten.\nIndien deze elementen in open lucht zijn opgesteld, dan zijn deze voorschriften van toepassing in de ruimte begrensd door het geheel van punten gelegen op 1,50 m van deze elementen en van ieder punt waar een ontsnapping van gas te vrezen is."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2901c5de158e68d05139612","quote":"§ 3. Indien de vulinstallatie is ondergebracht onder een afdak, al of niet met een muur aan een enkele zijde, dan wordt deze vulinstallatie beschouwd als een vulpost in open lucht."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-12b7640fec58a742f7080d15","quote":"5.16.4.3.1. (... - ...)"}],"actor":{"text":"Operator of a filling centre for movable containers holding liquefied petroleum gases (subsection 5.16.4.3, installations of subrubric 16.4). § 7 names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Ventilate the room effectively. If the ventilation is natural, make openings at floor level that open into the open air.","evidenceIds":["e1"]},"conditions":[{"text":"The filling post is installed in a room.","evidenceIds":["e1"]},{"text":"Section 5.16.4 applies to installations of subrubric 16.4: non-domestic filling of movable containers and supply of motor vehicles, except installations of rubric 16.9.","evidenceIds":["e2","e4"]},{"text":"The rule is in subsection 5.16.4.3, filling centres for movable containers that hold liquefied petroleum gases. Stations that supply motor vehicles with LPG have their own subsection 5.16.4.4.","evidenceIds":["e3","e5"]},{"text":"The filling post (vulpost) is the space of all points less than 3 m from the ends of the pipes or filling hoses in all their possible positions, without the part separated by a solid wall 2.50 m high from the rest of the space that contains the filling installations (art. 5.16.4.3.1 §§ 1 and 2). It is not the whole filling centre.","evidenceIds":["e6","e7"]},{"text":"The same conditions apply to: places for degassing containers and for other special work that can release gas, enlarged by a safety zone 3 m wide, and the whole room if that work is done indoors (§ 4); places with pumps, compressors, devices and parts, the whole room if they are indoors and, in the open air, the space within 1.50 m of them and of every point where gas may escape (§ 5). Rooms used for these works or devices therefore need the same ventilation.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and tank containers (art. 5.16.4.1.1).","evidenceIds":["e10"]},{"text":"A filling installation under a canopy, with or without a wall on a single side, counts as a filling post in the open air (§ 3), so this rule for rooms does not cover it.","evidenceIds":["e11"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.3.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e12"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.3.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The article gives no number, size or air-change rate for the openings; 'doelmatig' (effective) is not defined in the passages read.","The second paragraph (no filling while forced ventilation is not running) is the separate record lk-276fa364-6fcc-48a3-a368-3c26e0304f33.","Existing installations: art. 3.2.1.2 § 3 (p-5b539a484b5d330c5db0b562) applies stricter rules of VLAREM II to installations with a running permit from 1 January 1996, and emission or construction standards for new installations from 1 January 1999 where no specific rule for existing installations exists. Whether an older permit still matters for a given installation is unknown.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000021; floor-level openings, subsection scope, filling-post definition and §§ 3 to 5 added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000021","evidenceIds":["e1"],"note":"Atomic successor: art. 5.16.4.3.1 § 7, first paragraph (ventilation of the room)."},{"type":"DEPENDS_ON","target":"lk-7016b71a-2f4a-42a2-af92-000000000071","evidenceIds":["e6","e7"],"note":"The rule uses the term filling post (vulpost), which art. 5.16.4.3.1 §§ 1 and 2 delimit in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4","e1","e2","e12"],"note":"Latest start among the parts the record relies on: the classification list (annex 1, rubric 16.4), which sets the scope, is quoted in its version from 3 November 2026. The Codex Vlaanderen prints Arts. 5.16.4.3.1 and 5.16.4.1.1 as a single version without a start date, so the rule itself is older and the date is later than strictly necessary; since when it has applied is not shown."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385

- inputSha256: `5aba16dc7f5fc31b73a2e816db14ee3da4a15ea4146963cf6c5ab36724453664`
- dependencyDigests: `{"lk-2b816006-73e9-4802-992d-abeedc16bb2f": "4e27bcecff2ad3b641e6268a191d0c8d4f57f2753e45be5416f6bfa3bb8a31a5"}`
- passages: flemish-vlarem-ii-1995/p-3c70bc5d0260b18722a80c34 (context), flemish-vlarem-ii-1995/p-81b6bad31d0cf4cf49f9650f (cited), flemish-vlarem-ii-1995/p-47b41c6dcc4cef7f7b796aea (context), flemish-vlarebo-2007/p-219013ce0d38d0a56b7e895d (context), flemish-vlarebo-2007/p-190e473b2c77fe39c29bc926 (cited), flemish-vlarebo-2007/p-2bd4eaeb9b52bfb1552de0d6 (context), flemish-vlarem-ii-1995/p-f6480546b3323e0e3525f091 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (cited), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (context), flemish-vlarebo-2007/p-7c21b9303488b3b4e7943c64 (context), flemish-vlarebo-2007/p-d4d36ee8808c791007c86619 (cited), flemish-vlarebo-2007/p-81a9c9b89244205e13290fee (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-dce52fb2da8241181835cde1 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-8918b0477220c437d33bb508 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-d5cc24eddf8b254da35b1d3e (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-0b1044a25c32b00e726f689d (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-d4396a3fdaa7e9fac50b3c3c (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-791d2742311f93d63e7bfd92 (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385","kind":"obligation","title":"VLAREM II art. 5.60.2, first, second, third, fifth and sixth paragraphs (version from 26 November 2022), rubric 60 pit fillings: the operator fills only with non-polluted soil materials (physically separated or cleaned soil meeting the physical conditions of VLAREBO art. 162, with stab-proof soil when filling in the dry) that meet the VLAREBO annex V free-use values; below the top 150 cm (extendable by the permit to 2 m) the permit may allow up to 80 % of the remediation standards for destination types I-III or the type III values for types IV-V, and may set stricter values","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81b6bad31d0cf4cf49f9650f","versionStart":"2022-11-26","quote":"Groeven, graverijen, uitgravingen of andere putten mogen geheel of gedeeltelijk opgevuld worden met niet-verontreinigde bodemmaterialen, meer bepaald bodemmaterialen die een fysische scheiding hebben ondergaan en gereinigde bodemmaterialen die voor de fysische samenstelling voldoen aan de voorwaarden, vermeld in artikel 162 van het VLAREBO-besluit van 14 december 2007."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81b6bad31d0cf4cf49f9650f","versionStart":"2022-11-26","quote":"In den droge wordt er opgevuld met steekvaste bodemmaterialen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81b6bad31d0cf4cf49f9650f","versionStart":"2022-11-26","quote":"Wat de chemische samenstelling betreft, voldoen de bodematerialen aan de waarden voor vrij gebruik van bodemmaterialen, vermeld in bijlage V van het VLAREBO-besluit van 14 december 2007."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81b6bad31d0cf4cf49f9650f","versionStart":"2022-11-26","quote":"Behalve voor de bovenste laag van 150 cm waarvoor met toepassing van het standstillbeginsel de actuele milieukwaliteit moet worden gerespecteerd, kan in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit van de waarden, vermeld in het tweede lid, afgeweken worden :\n1° voor groeven, graverijen, uitgravingen of andere putten die conform hun nabestemming ingedeeld worden in bestemmingstype I, II en III, tot maximaal 80 % van de overeenstemmende bodemsaneringsnormen van het overeenkomstige bestemmingstype, vermeld in bijlage IV van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;\n2° voor groeven, graverijen, uitgravingen of andere putten die conform hun nabestemming ingedeeld worden in bestemmingstype IV en V, tot maximaal de waarden voor bestemmingstype III, vermeld in bijlage IV van hetzelfde besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81b6bad31d0cf4cf49f9650f","versionStart":"2022-11-26","quote":"Tevens kunnen op basis van de geologische en hy­dro­geolo­gische gegevens van de inplantingsplaats of op basis van de kwetsbaarheid van het grondwater in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit strengere waarden worden be­paald."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81b6bad31d0cf4cf49f9650f","versionStart":"2022-11-26","quote":"In functie van de plaatselijke omstandigheden en de beoogde vegetatie kan in de vergunning de bovenste laag van 150 cm waarvoor met toepassing van het standstillbeginsel de actuele milieukwaliteit moet worden gerespecteerd, tot 2 meter uitgebreid worden."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-190e473b2c77fe39c29bc926","versionId":"1356533","versionStart":"2019-04-01","quote":"Met behoud van de toepassing van de voorwaarden, vermeld in artikel 161, kunnen bodemmaterialen alleen als bodem worden gebruikt onder de drie volgende voorwaarden :"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-190e473b2c77fe39c29bc926","versionId":"1356533","versionStart":"2019-04-01","quote":"1° het gehalte aan stenen die niet van nature aanwezig zijn, bedraagt maximaal vijf massaprocent;\n2° de afmeting van de stenen die niet van nature aanwezig zijn, is niet groter dan vijftig millimeter. Voor de opvulling van een groeve, graverij, uitgraving of andere put, vergund conform rubriek 60 van bijlage 1 van VLAREM II, kunnen, behalve voor de bovenste laag van 150 centimeter, de stenen die niet van nature aanwezig zijn, een afmeting van maximaal tweehonderd millimeter hebben, op voorwaarde dat het gehalte aan die grotere stenen maximaal één massaprocent bedraagt;\n3° het gehalte aan andere bodemvreemde materialen bedraagt maximaal één massa- en volumeprocent."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst."},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling."},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2."},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren."},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek."},{"id":"e16","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend."},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-d4d36ee8808c791007c86619","versionId":"1356702","versionStart":"2019-04-01","quote":"Art. 4/1. In afwijking van artikel 2 en 4 worden de groeven, graverijen, uitgravingen en andere putten, vergund volgens rubriek 60 van bijlage 1 van Vlarem II, die liggen in bestemmingstype I of II volledig in bestemmingstype III ingedeeld, tenzij ze liggen in waterwingebieden en beschermingszones type I, II en III, afgebakend conform het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering en vergunning voor het gebruik van grondwater en de afbakening van waterwingebieden en beschermingszones."},{"id":"e18","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-8918b0477220c437d33bb508","quote":"21° indelingsrubriek 60 wordt vervangen door wat volgt:"},{"id":"e19","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-d4396a3fdaa7e9fac50b3c3c","versionStart":"2024-10-06","quote":"Een aanvraag van een omgevingsvergunning of een melding die ingediend is voor de datum van de inwerkingtreding van een relevante wijzigingsbepaling van dit besluit, wordt behandeld en beslist op basis van de indelingslijst die opgenomen is in bijlage 1 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals die geldig was op het tijdstip waarop de aanvraag of melding is ingediend."},{"id":"e20","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"treden in werking op 8 april 2025"}],"actor":{"text":"The operator of an installation classified under rubric 60 that wholly or partly fills a quarry, excavation or other pit.","evidenceIds":["e1","e9"]},"action":{"text":"Fills the pit with non-polluted soil materials only: soil that has undergone physical separation or cleaned soil that meets the physical-composition conditions of VLAREBO art. 162, using stab-proof (steekvaste) soil materials when filling in the dry, and whose chemical composition meets the free-use values of VLAREBO annex V.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Physical composition under VLAREBO art. 162 (version from 1 April 2019): foreign stones at most 5 mass % and at most 50 mm; other foreign materials at most 1 mass and volume %; for a rubric 60 filling, outside the top 150 cm, foreign stones may be up to 200 mm if those larger stones are at most 1 mass %. Art. 162 applies without prejudice to art. 161.","evidenceIds":["e7","e8"]},{"text":"Chemical composition: the free-use values of VLAREBO annex V.","evidenceIds":["e3"]},{"text":"The permit may set stricter values on the basis of the geological and hydrogeological data of the site or the vulnerability of the groundwater.","evidenceIds":["e5"]},{"text":"Scope: chapter 5.60 of VLAREM II applies only to installations classified under rubric 60 of the classification list (art. 5.60.1).","evidenceIds":["e9"]},{"text":"Rubric 60 (version from 3 November 2026) covers the whole or partial filling of quarries, excavations and other pits, a pit being a hollow made in the ground (including water bodies and ponds, with or without water) whose deepest point, measured before the first filling, lies at least 1.5 m below ground level; capacity 1,000 to 10,000 m³ is class 2 and more than 10,000 m³ class 1. The rubric lists no class below 1,000 m³.","evidenceIds":["e16","e10","e11","e12"]},{"text":"Transitional rule for the rubric 60 wording: the current rubric 60 text (pit definition with the 1.5 m depth criterion, waste remark, functional-raising and cellar exclusions) was substituted by art. 55, 21° of the Flemish government decree of 21 June 2024, in force on 8 April 2025 under the ministerial decree of 30 September 2024; under art. 68 of the 2024 decree, a permit application or notification filed before that date is handled and decided on the basis of the classification list as valid when it was filed.","evidenceIds":["e18","e19","e20"]}],"exceptions":[{"text":"Except for the top layer of 150 cm, where under the standstill principle the current environmental quality must be respected, the environmental permit may deviate from the annex V free-use values: up to 80 % of the soil remediation standards of the matching destination type (VLAREBO annex IV) for pits that by their after-use fall in destination type I, II or III, and up to the destination type III values for pits in destination type IV or V. Linked rule (VLAREBO annex IV, art. 4/1, version from 1 April 2019): by derogation from annex IV, arts. 2 and 4, quarries, excavations and other pits permitted under rubric 60 that lie in destination type I or II are classified wholly in destination type III, unless they lie in water-catchment areas or protection zones type I, II or III delimited under the Flemish government decree of 27 March 1985; outside those zones the annex IV classification of such a pit is therefore type III, so the ceiling of 1° would be read against the type III standards. How art. 4/1 combines with art. 5.60.2's classification 'conform hun nabestemming' (by after-use) is not settled by the text; this is an open question and Flie does not choose a reading.","evidenceIds":["e4","e17"]},{"text":"Not rubric 60 (and so not chapter 5.60): filling with waste, which falls under rubric 2.","evidenceIds":["e13"]},{"text":"Not rubric 60: the use of soil materials for functional raising and backfilling above ground level to make land ready for building or to build an earthwork or building.","evidenceIds":["e14"]},{"text":"Not rubric 60: filling, with soil materials that meet the Soil Decree and VLAREBO conditions for use as soil, of below-ground structures (for example cellars) exposed, temporarily or not, during building or demolition works. Backfilling such a structure during building or demolition works with soil fit for use is therefore not a rubric 60 filling.","evidenceIds":["e15"]}],"quantities":[{"text":"Top layer of 150 cm kept at the current environmental quality (standstill); the permit may extend it to 2 m in view of local circumstances and the intended vegetation.","evidenceIds":["e4","e6"]},{"text":"Deviation ceilings: 80 % of the remediation standards of the matching destination type (types I-III; see the annex IV, art. 4/1 reclassification of rubric 60 pits in types I and II to type III in the exception); destination type III values (types IV-V).","evidenceIds":["e4","e17"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-37dc62ca-0e4e-40b6-bc7e-723232ca50c8 after the blind Opus initial reviews of package lp-65ef1edd8fa7c600a0cb3ef8 (sessions run-lr5-opus-w19-65ef-a and run-lr5-opus-w19-65ef-b); this successor holds the operator's filling-material rule of art. 5.60.2 (paragraphs 1, 2, 3, 5 and 6), with the rubric 60 scope and exclusions and VLAREBO art. 162 including its rubric 60 stone derogation. It is also the surviving record for the operator part of lk-a1d625f3-79d0-4e34-b239-901e1475357e (package lp-532444defb52af1c39d4d0dc, sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b), which stated the same rule and is retired as MERGED into this record and lk-05951928-8912-4e03-9abd-a200d192ebe4. The builder's study (paragraph 4) is held in lk-05951928-8912-4e03-9abd-a200d192ebe4.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.60.2: passages p-97408fb942e31a930f055341 and p-cc5c95b65a09fcd9425fc623; art. 5.60.1: passages p-6ff7f8fd95e7e24cd0dc8e2b and p-a9623a5508c473317d0b3977) list art. 5.60.2 and art. 5.60.1 in the version from 26 November 2022 (art. 5.60.1: undated version) with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Art. 5.60.1 (scope): the archived copies show no start date for its version ('(vanaf )'); its bracketed note says it was inserted by the decree of 31 May 2002, art. 4, in force 29 June 2002, and the chapter heading was replaced by the decree of 16 May 2014, art. 415, in force 4 October 2014 (table of contents passage p-1b493723d3a4f33914d905eb). A search of the 13 December 2026 Codex copy for references to chapter 5.60 found no transitional rule for existing installations.","The classification-list rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026, no end date), whose rows keep their columns; the Codex copy of 13 December 2026 lists the same annex part in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505 or p-bc153c37fcd7fc92ab859d2b). Whether a given installation is classified, and in which class, depends on facts (capacity, depth, material, permanence) that the company or its permit establishes; Flie must not conclude that a company or site is classified.","VLAREBO art. 162 is quoted from the archived VLAREBO (flemish-vlarebo-2007, article version 1356533 from 1 April 2019, with no later or future version in the archive). VLAREBO annex IV is read in Codex version 1356702 (from 1 April 2019; no later or future version archived; not amended by the Flemish government decree of 16 October 2026): arts. 2 and 4 assign destination types by the zoning plans, art. 4/1 reclassifies rubric 60 pits (quotation e17, also held in lk-2b816006-73e9-4802-992d-abeedc16bb2f), and art. 6 places water-catchment areas and protection zones type I, II and III wholly in destination type I. VLAREBO art. 161 and annex V were not read for this record; the values themselves are not restated. The stab-proof requirement is VLAREM II's own sentence, not part of art. 162.","Wording: art. 5.60.2 says pits 'may be filled' (mogen opgevuld worden) with non-polluted soil materials and then sets the physical and chemical conditions; reading this as 'only' with such materials rests on those conditions and on rubric 60's remark that rubric 2 applies when waste is used, not on an express 'only' in the text.","For Flie: an operator or client of a pit filling could keep the soil-movement documents per site as company-entered files; Flie must not decide that soil is non-polluted or that a deviation applies.","LR5 improvement 2026-12-16: blind Opus final review run-lr5-opus-w19-g5-fa (package lp-da82951d85919b9345f29e06) found the deviation ceiling stated without the linked VLAREBO annex IV, art. 4/1 rule (review -fb passed the record); verified in annex IV, version 1356702, and added to the deviation exception with quotation e17, with the interaction with 'conform hun nabestemming' kept as an open question and a DEPENDS_ON link to lk-2b816006-73e9-4802-992d-abeedc16bb2f. The rubric 60 classification-list transition (art. 55, 21° and art. 68 of the decree of 21 June 2024, in force 8 April 2025) is added as a condition with quotations e18 to e20; the earlier statement that no transitional rule was found concerned chapter 5.60 only.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-37dc62ca-0e4e-40b6-bc7e-723232ca50c8","evidenceIds":["e1"],"note":"Atomic successor for the operator's filling-material rule of art. 5.60.2."},{"type":"MERGED_FROM","target":"lk-a1d625f3-79d0-4e34-b239-901e1475357e","evidenceIds":["e1","e3","e4"],"note":"lk-a1d625f3-79d0-4e34-b239-901e1475357e stated the same art. 5.60.2 rule with the same quotations; its operator part is merged into this record."},{"type":"DEPENDS_ON","target":"lk-2b816006-73e9-4802-992d-abeedc16bb2f","evidenceIds":["e4","e17"],"note":"The destination type that sets the deviation ceiling of art. 5.60.2 is determined under VLAREBO annex IV, whose art. 4/1 (target record) reclassifies rubric 60 pits in destination types I and II to type III outside water-catchment and protection zones."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e10","e1","e7","e9","e18","e20"],"note":"Latest start among the parts the record relies on: the classification list (annex 1, rubric 60), which sets the scope, is quoted in its version from 3 November 2026. Art. 5.60.2 stands in the archived Codex Vlaanderen in its version from 26 November 2022, so for the main rule the date is later than strictly necessary. The scope article 5.60.1 has no version date in the Codex, but its own marker says that it was inserted with effect from 29 June 2002. The present wording of rubric 60 itself dates from 8 April 2025 (Art. 55, 21° of the decree of 21 June 2024); the quoted VLAREBO parts date from 1 April 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e1c76e6c-6418-4b95-a4e4-be8e5675d508

- inputSha256: `bbc4938ea180281bf7b630449656b6f5af50b9604f53252d138ba0167a0a7a1f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5ad147a377f2db4c0ea67b11 (context), flemish-vlarem-ii-1995/p-f289fe1ffb5ee0adb958e3b1 (cited), flemish-vlarem-ii-1995/p-af0b0f3ae797ef9bb50013eb (context), flemish-vlarem-ii-1995/p-5e16bd475214ec7e16606597 (context), flemish-vlarem-ii-1995/p-96c670cf8f08b43a3ea7fe58 (cited), flemish-vlarem-ii-1995/p-da4e59eb4615ddfcd60b4639 (context), flemish-vlarem-ii-1995/p-f6be92769453c9643f4fb0e2 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (cited), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (context), flemish-vlarem-ii-1995/p-47b41c6dcc4cef7f7b796aea (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (cited), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-59d3933244af80437ad06d9b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-51bbddf11ef40c0360f1cb2d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-814a94a09a6922dd4e00b772 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-5c0d9e370c39e0b3a60adb8a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e1c76e6c-6418-4b95-a4e4-be8e5675d508","kind":"obligation","title":"VLAREM II art. 5.16.3.3, § 3, 2°, third sentence (version from 1 January 2026): when a leak is found, the necessary repairs are carried out immediately to remedy it and a new leak-tightness check is carried out","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f289fe1ffb5ee0adb958e3b1","versionStart":"2026-01-01","quote":"ART. 5.16.3.3. (vanaf 2026-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"Bij vaststellen van lekkage moeten onmiddellijk de nodige herstel­lingen worden uitgevoerd om die lekkage te verhel­pen en moet een nieuwe con­trole op lekdicht­heid worden uitgevoerd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f587e773f780f5c9fe9d66f","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)][en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b9250e64cd084b951f8e0775","quote":"5.16.3.3. (01/01/2026 - ...)"}],"actor":{"text":"Operator of the refrigeration installation or heat pump.","evidenceIds":["e2","e3"]},"action":{"text":"Immediately carry out the necessary repairs to remedy the leak, and carry out a new leak-tightness check.","evidenceIds":["e2"]},"conditions":[{"text":"Section 5.16.3 applies to the classified establishments of sub-rubric 16.3 of the classification list. Art. 6.8.1.2, fourth subparagraph, applies § 3, 1° to 3°, also to fixed installations of section 6.8.1 (non-classified stationary refrigeration installations and heat pumps) using fluorinated greenhouse gases or ozone-depleting substances, except hermetically sealed systems of 500 W installed motive power or less.","evidenceIds":["e3","e4","e5","e6"]},{"text":"Trigger: a leak is found.","evidenceIds":["e2"]}],"timing":[{"text":"The repairs are carried out immediately when a leak is found.","evidenceIds":["e2"]},{"text":"Version from 1 January 2026, still the version listed in the Codex copy of the versions in force on 13 December 2026.","evidenceIds":["e1","e7"]}],"limitations":["§ 3 is written in the passive and does not name who must act. The operator is read as the actor because section 5.16.3 sets conditions for operating the installation; duties of the refrigeration company or technician under other provisions are not covered here.","For installations within the scope of § 5, § 6, second paragraph, also sets a limit of fourteen days for tracing and sealing a leak and rules on refilling and re-checking (lk-329ab7d4-00d2-4e42-ab5d-eb91b83ec40c). How 'onmiddellijk' (immediately) relates to that deadline is not stated in § 3 and is UNKNOWN.","The sentence does not say who carries out the new check. The technician reservation of § 3, 1°, is in lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a. Whether the result of the new check must also be entered in the register of lk-07171c69-110c-40e4-ab0c-69b5fa1d6882 is not stated expressly and is UNKNOWN.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); article 5.16.3.3 is shown in the version 'vanaf 2026-01-01'. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 shows the same version and the same wording of § 3, 1° to 3°. Later amendments and the Belgian Official Gazette were not checked.","The extension to non-classified installations is stated in lk-d21f2907-e579-4274-b4ee-6bf044251d45. Whether a given installation is classified was not assessed. The EU F-gas rules apply in parallel.","LR5 improvement 2026-12-23: split from lk-321b50e7-4590-42b1-a1cf-13bb53df0368; states only the repair and new check of § 3, 2°, when a leak is found.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-321b50e7-4590-42b1-a1cf-13bb53df0368","evidenceIds":["e2"],"note":"Atomic successor: the repair and new check of § 3, 2°, when a leak is found."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Art. 5.16.3.3. The scope provisions quoted with it are older or undated. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e417e5d1-3fb5-4148-aefe-d66473548a05

- inputSha256: `bf0d5b971d2ec96cf24f2b0c202dff46605906308defc42870835e738678780a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bc30cc60d5c9a4cc6a569292 (context), flemish-vlarem-ii-1995/p-2fac2781995b20d44ec1be77 (cited), flemish-vlarem-ii-1995/p-7c1088b4d3b8eaa7979a1f8f (cited), flemish-vlarem-ii-1995/p-2f55ef72404561fe9459554f (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e417e5d1-3fb5-4148-aefe-d66473548a05","kind":"obligation","title":"VLAREM II art. 5.6.1.3.9, § 1 (above-ground storage of flammable liquids, rubric 6.4, version from 1 June 2015): every room where flammable liquids are handled is constructed so that accidentally spilled substances or leaking liquids can be captured","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2fac2781995b20d44ec1be77","versionStart":"2015-06-01","quote":"ART. 5.6.1.3.9. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7c1088b4d3b8eaa7979a1f8f","versionStart":"2015-06-01","quote":"§1. De constructie van alle ruimten voor de behandeling van brandbare vloeistoffen is zodanig uitgevoerd dat accidenteel gemorste stoffen of lekvloeistoffen kunnen opgevangen worden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."}],"actor":{"text":"The operator of a store of flammable liquids classified in rubric 6.4; the paragraph is passive and names no addressee.","evidenceIds":["e1","e3"]},"action":{"text":"Has every room where flammable liquids are handled constructed so that accidentally spilled substances or leaking liquids can be captured.","evidenceIds":["e2"]},"conditions":[{"text":"Section 5.6.1 applies to stores of flammable liquids classified in rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1).","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. 5.6.1.1.1, § 2: short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the decree; stores in ports, along quays or in railway yards that are intended to store such liquids regularly for a short time are subject to it.","evidenceIds":["e4","e5"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows arts. 5.6.1.3.9 and 5.6.1.3.10 in their versions from 1 June 2015 as current, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point; liquid fuels labelled GHS02 fall under rubric 17.3, for which chapter 5.17 has its own rules. The definitions and classification thresholds quoted in lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd are not repeated here; whether a particular depot, yard or site tank is classified is not concluded.","Existing installations: art. 5.6.1.3.17, § 2 (version from 1 October 2019) disapplies for existing tanks the distance and prohibition rules and the section's rules on the construction and installation of the tanks, associated pipes and filling point, and art. 5.6.1.3.18, § 1 does the same (adding separation distances, the bund and the filling place) for tanks first classified on 1 June 2015. Rooms for handling flammable liquids are not named in either list, so on the wording they do not disapply § 1; whether § 1 binds rooms of existing installations is not settled by the texts read.","LR5 improvement 2026-12-24: split from lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd, which joined art. 5.6.1.3.9 §§ 1-3 and art. 5.6.1.3.10, four duties with different triggers (design, incident, routine emptying, rainwater); two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) asked for a split. Following a GPT-6.2 review, the transport exclusion of art. 5.6.1.1.1, § 2 and its counter-exception are added (passage p-deeabd71f8da32adc8be24fc).","Research proposition reviewed by Fable against the saved texts (as part of lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd), not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd","evidenceIds":["e2"],"note":"Atomic successor: art. 5.6.1.3.9, § 1 (construction of handling rooms)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e1","e2","e3","e4","e6"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Arts. 5.6.1.3.9 and 5.6.1.1.1. For storage that already existed on 1 June 2015, stricter rules from the adaptation to the CLP Regulation applied only from 1 June 2016 (Art. 3.2.3.3, which defers this article no further); that date has passed. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e460f98a-b51e-4912-bf86-d08ea661c13b

- inputSha256: `4f0d72633ee0ee1eb081385a32db2a1e783cbb9c1897eed633dfa891310df618`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (context), flemish-vlarem-ii-1995/p-9c9bd04ff698539b79e9b087 (cited), flemish-vlarem-ii-1995/p-c6a3338c6e1a5a4193a5d705 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e460f98a-b51e-4912-bf86-d08ea661c13b","kind":"obligation","title":"VLAREM II art. 5.6.1.1.11 (storage of flammable liquids, section 5.6.1, version from 1 January 2025): the overfill system is manufactured under a code of good practice of annex 5.17.7; the construction of a separately built system is checked under that annex and the operator holds the report of that check; for series-built systems the check may be limited to one prototype test per model and the operator holds a declaration of conformity for each series-built system; every overfill system carries an identification plate under annex 5.17.7","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c9bd04ff698539b79e9b087","versionStart":"2025-01-01","quote":"ART. 5.6.1.1.11. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c9bd04ff698539b79e9b087","versionStart":"2025-01-01","quote":"Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c9bd04ff698539b79e9b087","versionStart":"2025-01-01","quote":"De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c9bd04ff698539b79e9b087","versionStart":"2025-01-01","quote":"De controle op de bouw van in serie gebouwde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c9bd04ff698539b79e9b087","versionStart":"2025-01-01","quote":"Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."}],"actor":{"text":"The operator (exploitant) holds the construction-check report or the declarations of conformity; manufacture, the construction check and the identification plate are worded in the passive and name no addressee.","evidenceIds":["e3","e4"]},"action":{"text":"Holds, for a separately built overfill system, the report of its construction check and, for each series-built system, a declaration of conformity; uses an overfill system manufactured under a code of good practice of annex 5.17.7 and carrying an identification plate.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Separately built system: construction check under annex 5.17.7, report held by the operator.","evidenceIds":["e3"]},{"text":"Series-built systems: the construction check may be limited to one prototype test per model under annex 5.17.7; the operator holds a declaration of conformity for each system.","evidenceIds":["e4"]},{"text":"Section 5.6.1 applies to storage places for flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1). The rubric 17 note classifies liquid fuels without the GHS02 pictogram under rubric 6.4 instead of rubric 17.3; a GHS02-labelled fuel stays under rubric 17.3 and chapter 5.17.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs. Arts. 5.6.1.1.10 and 5.6.1.1.11 are shown in the version 'vanaf 2025-01-01'; the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both as '01/01/2025 - ...' (no end date). The Gazette text of the amending decree was not read.","Classification follows the classification list (annex 1 to VLAREM II, chapter 1.1bis, from 23 February 2017): rubric 6.4 or, for GHS02-labelled liquid fuels, rubric 17.3 (see lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56 and lk-220d70e6-d147-496a-839b-95f0be4b5c32). Whether a contractor's diesel tank at a depot falls under section 5.6.1 or chapter 5.17 depends on its label, and whether it is classified at all depends on its capacity; neither is checked here.","Annexes 5.17.2 and 5.17.7 were not read.","Art. 5.6.1.1.10 is split over these records: 1° to 3° lk-06c887cf-b9c5-42a8-a577-8b3863a75cff, 4° and 5° lk-57e864a3-be7a-4044-aa87-54c59134ef8f, 8° lk-6a9d4a99-4c1b-4195-bad7-ad275d738a2c; 6° with the second and third subparagraphs is lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a; 7° (atmospheric pressure and vent pipework) has no record. Art. 5.6.1.1.11 is lk-e460f98a-b51e-4912-bf86-d08ea661c13b. The rubric 17 counterpart is art. 5.17.4.1.16 (lk-6770bd2c-a40f-43f3-9631-4a31c8e288d1).","LR5 improvement 2026-12-23: split from the compound record lk-4fb45f9d-1fb6-4fa5-9d13-2cf5b3751ea6, which a blind Opus initial review (claude-w25-rev-b) and a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c) found joined independent filling, equipment, change-of-liquid and overfill-system construction duties of arts. 5.6.1.1.10 and 5.6.1.1.11; this record states the overfill-system construction and documentation rules of art. 5.6.1.1.11. Quotations re-checked against the archived VLAREM II text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4fb45f9d-1fb6-4fa5-9d13-2cf5b3751ea6","evidenceIds":["e1"],"note":"Atomic successor: art. 5.6.1.1.11."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e1","e6"],"note":"Latest start among the parts the record relies on: the classification list (annex 1, rubric 17 note), which sets the scope, is quoted in its version from 3 November 2026. Art. 5.6.1.1.11 stands in the archived Codex Vlaanderen in its version from 1 January 2025, so for the main rule the date is later than strictly necessary. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e5b0ea76-3ab2-4daa-9d57-deed3b98920c

- inputSha256: `e93bed31303c2eafeca5e9985c9409d4c607a490c0cb1d69cb750b51b358a6b0`
- dependencyDigests: `{"lk-ae0bc4f1-359c-4106-be16-b08ea012be19": "81cf59bf8ac4ab194e49680bb21dbfb3ba05e2e1656057b15725d0c6268ccae2"}`
- passages: flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (context), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (cited), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (context), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (cited), flemish-vlarem-ii-1995/p-32516b8808a4cc800890d9b7 (cited), flemish-vlarem-ii-1995/p-e92807ab558357bc2f583004 (cited), flemish-vlarem-ii-1995/p-0cd32d96f43fa77ac217e2da (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5b0ea76-3ab2-4daa-9d57-deed3b98920c","kind":"obligation","title":"VLAREM II, art. 5.17.3.3.2, §§ 1 and 2: gases of different groups are stored in separate compartments at the prescribed distances","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32516b8808a4cc800890d9b7","versionStart":"2015-06-01","quote":"§1. Als er in de inrichting gassen gerangschikt in verschillende van de groepen, vermeld in artikel 5.17.3.1.1, §4, worden opgeslagen, wordt de opslagplaats verdeeld in verschillende compartimenten, waarbij in elk compartiment alleen gassen gerangschikt in eenzelfde groep mogen worden opgeslagen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32516b8808a4cc800890d9b7","versionStart":"2015-06-01","quote":"Tussen deze verschillende compartimenten bestaan minimum de afstanden, vermeld in artikel 5.17.3.3.3."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e92807ab558357bc2f583004","versionStart":"2015-06-01","quote":"§2. In afwijking van paragraaf 1 mogen gassen gerangschikt in verschillende van de groepen, vermeld in artikel 5.17.3.1.1, §4, wel samen in eenzelfde compartiment worden opgeslagen op voorwaarde dat de minimumafstand, vermeld in artikel 5.17.3.3.3, tussen deze groepen nul meter bedraagt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fe78480dc4a2bd4933e81a44","versionStart":"2015-06-01","quote":"ART. 5.17.3.3.2. (vanaf 2015-06-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3,"}],"actor":{"text":"The operator of a store of dangerous gases in fixed tanks to which subsection 5.17.3.3 applies.","evidenceIds":["e1","e2"]},"action":{"text":"Divides the store into compartments that each hold only gases of the same group, with at least the distances of art. 5.17.3.3.3 between them.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Gases of different groups listed in art. 5.17.3.1.1, § 4, are stored in the installation.","evidenceIds":["e2"]}],"exceptions":[{"text":"Gases of different groups may share a compartment if the minimum distance of art. 5.17.3.3.3 between those groups is zero metres.","evidenceIds":["e4"]}],"timing":[{"text":"The quoted article version is dated from 1 June 2015.","evidenceIds":["e5"]},{"text":"For existing storage with less strict current conditions, art. 3.2.3.3 applies stricter rules of this article that result from the adaptation to the CLP Regulation from 1 June 2018.","evidenceIds":["e6"]}],"limitations":["The distances of art. 5.17.3.3.3 are not restated here.","For liquefied commercial propane and butane, VLAREM II refers to the royal decree of 21 October 1968. Whether that decree still applies in Flanders is unsettled in the archived sources: Justel records its repeal from 1993 and also the annulment of the repealing decree by the Council of State (judgment 52.260 of 16 March 1995). The matter stays UNKNOWN here (open question Q-1b9e957f-df6d-4612-8d9b-2cb628dfbbb0).","The record does not show that a particular tank or depot is classified or complies.","Read in the archived Codex text of VLAREM II. The Official Gazette texts of the decrees that set these article versions were not read.","Split on 23 December 2026 from lk-2a2ca13d-80ad-407d-9928-14c72c57f101; this record states only the compartments per gas group (art. 5.17.3.3.2, §§ 1 and 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2a2ca13d-80ad-407d-9928-14c72c57f101","evidenceIds":["e2"],"note":"Atomic successor: the compartments per gas group (art. 5.17.3.3.2, §§ 1 and 2)."},{"type":"DEPENDS_ON","target":"lk-ae0bc4f1-359c-4106-be16-b08ea012be19","evidenceIds":["e2"],"note":"Applies within the scope of subsection 5.17.3.3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-06-01","evidenceIds":["e6","e5","e2","e4","e1"],"note":"Latest start among the parts: Art. 5.17.3.3.2 stands in the archived Codex Vlaanderen in its version from 1 June 2015, but for storage that already existed then and had less strict conditions Art. 3.2.3.3 applies the stricter rules of this article only from 1 June 2018. For newer stores the date is later than strictly necessary. An earlier wording may have applied before 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e8b5c100-683b-446a-96e5-0cafce1af367

- inputSha256: `0f80d0c9e7f48cd54f103b5579f06e2699ff1eb0813b6bc8fdbbcdac327b6b73`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-201430e6108c892b7088d560 (context), flemish-vlarem-ii-1995/p-d6eb4f121fc17f4de327100e (cited), flemish-vlarem-ii-1995/p-49485fc9ef475d381f7fc595 (cited), flemish-vlarem-ii-1995/p-71137739682a5404e5cde1e2 (cited), flemish-vlarem-ii-1995/p-c8eb7cb63a5b359c049016fc (context), flemish-vlarem-ii-1995/p-3f8e12cc0872ee0ce846c621 (context), flemish-vlarem-ii-1995/p-db3c3675f6f960b55a3167a5 (cited), flemish-vlarem-ii-1995/p-11da2751c659d1575dd4e89d (cited), flemish-vlarem-ii-1995/p-8687630e38d85738c443e568 (cited), flemish-vlarem-ii-1995/p-c4875976d2ba53a0357235c5 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-0b93a1b4e6a5e09a58472443 (context), flemish-vlarem-ii-1995/p-d3fd8573a377fb5130632281 (cited), flemish-vlarem-ii-1995/p-0a95d3cce81cec2c4b4dc4a5 (context), flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (cited), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (context), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-38d0ed5c817b306df9cbf997 (cited), flemish-vlarem-ii-1995/p-21b3ce47e643b0f82c0add35 (cited), flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (cited), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (cited), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (cited), flemish-vlarem-ii-1995/p-2cf67269a1f3f87ae385c2d6 (cited), flemish-vlarem-ii-1995/p-05f5d7c050d8ee6026d81f8c (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context), flemish-vlarem-ii-1995/p-a611b130a66a7e094d9c46a2 (context), flemish-vlarem-ii-1995/p-4104a89df2d3248d5a143b8f (cited), flemish-vlarem-ii-1995/p-841cbaf349996066f6f0d3a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8b5c100-683b-446a-96e5-0cafce1af367","kind":"obligation","title":"VLAREM II arts. 5.6.1.2.4 § 2 and 5.6.1.2.5 § 2 (underground tanks for flammable liquids, rubric 6.4, buried directly or placed in a pit, versions from 1 January 2025): every tank other than an existing tank (art. 5.6.1.2.11) or a tank first classified in rubric 6.4 on 1 June 2015 (art. 5.6.1.2.12 § 1, or, for conditions that became stricter on 1 June 2015, a tank permitted before that date under the former rubric 17.2 or 17.3 and classified in rubric 6.4 from then, § 6) has a permanent leak-detection system, except reinforced thermosetting plastic or stainless steel tanks built before 1 January 2025, located outside a water-catchment area or protection zone, with an individual capacity below 10,000 l","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6eb4f121fc17f4de327100e","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71137739682a5404e5cde1e2","versionStart":"2025-01-01","quote":"§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 l bedraagt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-db3c3675f6f960b55a3167a5","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.5. (vanaf 2025-01-01)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8687630e38d85738c443e568","versionStart":"2025-01-01","quote":"§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 10.000 l bedraagt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-49485fc9ef475d381f7fc595","versionStart":"2025-01-01","quote":"Houders die rechtstreeks in de grond worden ingegraven"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-11da2751c659d1575dd4e89d","versionStart":"2025-01-01","quote":"Houders die in een groeve worden geplaatst"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3fd8573a377fb5130632281","quote":"Subafdeling 5.6.1.2. Opslag van brandbare vloeistoffen in ondergrondse houders"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76b9ca247a2b39a0f7d2e1a3","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.11. (vanaf 2025-01-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-38d0ed5c817b306df9cbf997","versionStart":"2025-01-01","quote":"§4. Met behoud van de toepassing van de bijzondere voorwaarden die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-38d0ed5c817b306df9cbf997","versionStart":"2025-01-01","quote":"2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21b3ce47e643b0f82c0add35","versionStart":"2025-01-01","quote":"§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21b3ce47e643b0f82c0add35","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8b411ef5992fafcf2d2afc2","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.12. (vanaf 2025-01-01)"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9634dd5049db60a734833dd","versionStart":"2025-01-01","quote":"§2. De houders, vermeld in paragraaf 1, zijn uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust met:"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9634dd5049db60a734833dd","versionStart":"2025-01-01","quote":"2° een lekdetectiesysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.3;"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cf67269a1f3f87ae385c2d6","versionStart":"2025-01-01","quote":"§3. Voor houders, vermeld in paragraaf 1, die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesusteem."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cf67269a1f3f87ae385c2d6","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem is evenmin verplicht voor houders, vermeld in paragraaf 1, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e23","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42198dc15b86f54f16453870","versionStart":"2025-01-01","quote":"§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e24","sourceId":"flemish-vlarem-ii-1995","passageId":"p-05f5d7c050d8ee6026d81f8c","versionStart":"2025-01-01","quote":"§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e25","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4104a89df2d3248d5a143b8f","versionStart":"2025-01-01","quote":"§6. Voor ondergrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of 17.3 van de indelingslijst zoals deze van toepassing was vóór 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4, en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden, dezelfde overgangsbepalingen als voor de houders, vermeld in paragraaf 1."}],"actor":{"text":"Operator of a classified underground tank for flammable liquids (section 5.6.1, rubric 6.4), buried directly in the ground or placed in a pit.","evidenceIds":["e2","e4","e5","e6","e7","e8"]},"action":{"text":"Equips every such tank with a permanent leak-detection system.","evidenceIds":["e2","e4"]},"conditions":[{"text":"A tank that replaces an existing tank meets all rules of the decree apart from the separation distances (art. 5.6.1.2.11 § 6), and a tank that replaces a tank first classified on 1 June 2015 meets all rules of the section apart from the distance and prohibition rules and the separation distances (art. 5.6.1.2.12 § 4); the existing-tank and 1 June 2015 regimes stated under the exceptions therefore do not carry over to the replacement tank.","evidenceIds":["e23","e24"]}],"exceptions":[{"text":"No obligation for reinforced thermosetting plastic or stainless steel tanks built before 1 January 2025, located outside a water-catchment area or protection zone, with an individual capacity below 10,000 l; the conditions are cumulative.","evidenceIds":["e2","e4"]},{"text":"Existing tanks (art. 5.6.1.2.11 § 1; definition in lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5) are outside the distance and prohibition rules and the provisions of the section on the construction and installation of tanks, their pipes and the filling point (§ 2; see lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a). They had to be fitted with a leak-detection system meeting annex 5.17.3 by the dates of the § 4 table, and need none inside a water-catchment area or protection zone below 5,000 l, nor outside such a zone below 10,000 l, whatever the tank material (§ 5; see lk-da869569-47a9-4349-a4ba-d0e85838fd20).","evidenceIds":["e9","e10","e11","e12","e13","e14"]},{"text":"Underground tanks of flammable liquids not classified before 1 June 2015 and classified in rubric 6.4 from that date are likewise outside those construction and installation provisions (art. 5.6.1.2.12 § 1). They had to be fitted with a leak-detection system meeting annex 5.17.3 by 1 June 2016 inside a water-catchment area or protection zone and by 1 June 2018 outside (§ 2), and need none inside such a zone below 5,000 l, nor outside below 10,000 l (§ 3; see lk-da869569-47a9-4349-a4ba-d0e85838fd20).","evidenceIds":["e15","e16","e17","e18","e19","e20"]},{"text":"Underground tanks whose storage of flammable liquids was permitted on 1 June 2015, or for which a permit application or notification of a minor change was filed before that date, under rubric 17.2 or 17.3 as it applied before 1 June 2015, and which are classified in rubric 6.4 from 1 June 2015 and subject to stricter conditions from that date, get, as regards the stricter conditions and without prejudice to special permit conditions, the same transitional provisions as the tanks of § 1 (art. 5.6.1.2.12, § 6). Whether the leak-detection duty is such a stricter condition for a given tank depends on the rules that applied to it before 1 June 2015, which were not read; it is not concluded here.","evidenceIds":["e15","e25"]},{"text":"Short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the decree (art. 5.6.1.1.1 § 2); stores in ports, along quays or in railway yards meant for the regular short-term storage of such liquids remain subject to it.","evidenceIds":["e21","e22"]}],"timing":[{"text":"Article versions from 1 January 2025; the exemption concerns tanks built before that date.","evidenceIds":["e1","e3","e2","e4"]}],"quantities":[{"text":"Exemption threshold: individual water capacity below 10,000 l.","evidenceIds":["e2","e4"]}],"limitations":["Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 5.6.1.2.4 and 5.6.1.2.5 in their versions from 1 January 2025 with no end date and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which were not consulted; Flie must not infer it.","Tanks that count as existing tanks or that became classified on 1 June 2015 have their own leak-detection rules (arts. 5.6.1.2.11 §§ 2, 4 and 5 and 5.6.1.2.12 §§ 1 to 3, stated under the exceptions; the exemptions are also lk-da869569-47a9-4349-a4ba-d0e85838fd20). The articles do not say in so many words whether art. 5.6.1.2.4 § 2 or 5.6.1.2.5 § 2 is a construction and installation provision; this record bounds itself to the other tanks and does not settle that point. Art. 5.6.1.2.12 § 6 is stated under the exceptions; which conditions became stricter for a given tank on 1 June 2015 was not analysed. What a permanent leak-detection system is (acoustic and visual signal) is set in annex 5.17.3, not re-read here.","Neither paragraph names annex 5.17.3; the link to that annex follows from art. 5.6.1.1.14 (p-c6a3338c6e1a5a4193a5d705, read as context), under which the permanent leak-detection system is made and checked according to annex 5.17.3. The dangerous-liquid counterpart (section 5.17.4) is lk-afb89ab8-5f1e-4819-9d77-1290569ac0ca.","LR5 improvement 2026-12-23 (Opus, claude-w25-imp): split from the compound record lk-1897df65-3477-4f58-8505-ffa5150911d7, which two Opus initial reviews (claude-w25-rev-a and -b) found joined separate rules; this record states the chapter 5.6 paragraphs only. The original keeps its text and history.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp): bounded the title to tanks that are neither existing tanks nor tanks first classified on 1 June 2015 and added the leak-detection regimes of arts. 5.6.1.2.11 §§ 2, 4 and 5 and 5.6.1.2.12 §§ 1 to 3 as exceptions, naming lk-da869569-47a9-4349-a4ba-d0e85838fd20 and lk-a0b92e34-14c3-43c0-88fd-fa0a19eb2f7a, as blind Opus initial reviews (claude-w25-rev-a and -b) asked; quotations re-checked against the archived VLAREM II text.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp): after a blind Opus final review (claude-w25-rev-a, package lp-916572c054756b06fc397281), added the art. 5.6.1.1.1 § 2 exclusion of short-term storage linked to transport and the replacement-tank rules of arts. 5.6.1.2.11 § 6 and 5.6.1.2.12 § 4, quoted from the archived VLAREM II text.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp, after the blind Opus final reviews of package lp-84bc308495602d780a299ab2, claude-w25-rev-a): added art. 5.6.1.2.12, § 6 (tanks permitted before 1 June 2015 under the former rubric 17.2 or 17.3 and in rubric 6.4 from then get the § 1 transitional provisions for the stricter conditions) to the title and the exceptions, quoted from the archived VLAREM II text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1897df65-3477-4f58-8505-ffa5150911d7","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Arts. 5.6.1.2.4 and 5.6.1.2.5 and of the exemption articles 5.6.1.2.11 and 5.6.1.2.12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-74f921c8b9790b0ffe307425 (context by lk-d23e838f-5403-4cde-b3ab-0a4449565f3d)

```text
§ 2. De exploitant doet in het geval van een inrichting die onder het toepassingsgebied valt van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies, onmiddellijk, en in het ander geval, zo spoedig mogelijk, en met gebruikmaking van de meest passende middelen, melding van het voorval en van de genomen en geplande maatregelen bij de afdeling, bevoegd voor milieuhandhaving.
```

### flemish-vlarem-ii-1995 p-46bc517d024009b6d26da1ee (cited by lk-d23e838f-5403-4cde-b3ab-0a4449565f3d)

```text
§ 3. In geval van een voorval, waarschuwt de exploitant onverwijld derden die gevolgen kunnen ondervinden van de emissie, met opgave van de maatregelen die ze kunnen treffen om het gevaar af te wenden of te beperken.
Het eerste lid is niet van toepassing als de voorschriften, vastgesteld door de federale overheid in het kader van de civiele bescherming, van toepassing zijn.
Als door het voorval de werking van infrastructuur voor afvalwater, in geval van indirecte lozing, of een al dan niet grensoverschrijdende drinkwaterbron, nadelig kan worden beïnvloed, waarschuwt de exploitant bovendien onmiddellijk de beheerder van de installatie in kwestie met opgave van de maatregelen die zijn getroffen om de schadelijke gevolgen van de verontreiniging voor de menselijke gezondheid en het milieu af te wenden of te herstellen.
```

### flemish-vlarem-ii-1995 p-040477e7ef66aae526d87f58 (context by lk-d23e838f-5403-4cde-b3ab-0a4449565f3d)

```text
ART 4.2.1.4. (vanaf 2026-11-03)
Met behoud van de toepassing van artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie, mag bij de bepaling van emissiegrenswaarden van de betrokken ingedeelde inrichting of activiteit voor indirecte lozingen van verontreinigende stoffen in water rekening worden gehouden met het effect van een afvalwaterzuiveringsinstallatie die buiten de ingedeelde inrichting of activiteit ligt, op voorwaarde dat:
1° een gelijkwaardig niveau van bescherming van het milieu in zijn geheel wordt gewaarborgd;
2° dat niet leidt tot een hoger niveau van milieuverontreiniging;
3° de exploitant er in overleg met de exploitant van de afvalwaterzuiveringsinstallatie voor zorgt dat de indirecte lozingen de naleving van de bepalingen van de vergunning van de afvalwaterzuiveringsinstallatie niet in gevaar brengen;
4° de vrijgekomen verontreinigende stoffen de werking van de afvalwaterzuiveringsinstallatie of de capaciteit met betrekking tot de recuperatie van hulpbronnen uit de stroom van de afvalwaterzuivering niet hinderen;
5° de vrijgekomen verontreinigende stoffen niet schadelijk zijn voor de gezondheid van het personeel dat in opvangsystemen en afvalwaterzuiveringsinstallaties werkt;
6° de afvalwaterzuiveringsinstallatie ontworpen en uitgerust is om de vrijgekomen verontreinigende stoffen te verminderen;
7° de totale belasting van de verontreinigende stoffen die uiteindelijk in het water terechtkomen, niet groter wordt dan als de emissies van de ingedeelde inrichting of activiteit zouden blijven voldoen aan de emissiegrenswaarden die overeenkomstig artikel 3.3.0.2, 2°, van dit besluit en artikel 1.9, 5°, van titel III van het VLAREM voor directe lozingen zijn vastgesteld, met behoud van de toepassing van strengere maatregelen die op grond van artikel 3.3.0.3, eerste lid, 3°, van dit besluit vereist zijn.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7cecbd5679aef46285dea741 (context by lk-d23e838f-5403-4cde-b3ab-0a4449565f3d)

```text
1° aquacultuur : de kweek of teelt van aquatische organismen, waarbij technieken worden gebruikt om de aangroei van de betrokken organismen te verhogen tot boven de natuurlijke capaciteiten van het milieu. De organismen blijven in de hele fase van de kweek of de teelt, tot en met de oogst, eigendom van een natuurlijke persoon of rechtspersoon;
2° gesloten aquacultuurvoorziening : een op het land gelegen voorziening waar :
a) aquacultuur wordt bedreven in een aquatisch systeem met waterrecirculatie;
b) de lozingen pas na zeving en filtering of percolatie en behandeling in contact komen met open water om te voorkomen dat vaste afvalstoffen in de aquatische omgeving terechtkomen en dat gekweekte soorten en niet-doelsoorten die kans maken op overleving en reproductie, uit de voorziening ontsnappen;
c) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van factoren zoals roofdieren en overstroming worden voorkomen; zo moet de voorziening zich overeenkomstig een adequate beoordeling door de bevoegde autoriteiten op een veilige afstand van open water bevinden;
d) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van diefstal en vandalisme binnen de grenzen van de redelijkheid worden voorkomen;
e) de adequate verwijdering van dode organismen wordt gegarandeerd;
3° open aquacultuurvoorziening : een voorziening waar aquacultuur wordt bedreven in een aquatisch systeem dat niet van het natuurlijke watermilieu is gescheiden door barrières die de ontsnapping voorkomen van gekweekte exemplaren die kans maken op overleving en reproductie of van biologisch materiaal dat kans maakt op overleving en reproductie;
4° verordening aquacultuur : verordening nr. 708/2007 van de Raad van 11 juni 2007 inzake het gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur.
DEFINITIES BEDRIJFSINTERNE MILIEUZORG
(afdeling 4.1.9 van hoofdstuk 4.1.)
- "milieuprogramma": een beschrijving van de specifieke doelstellingen en activiteiten van een bedrijf met het oog op de verbetering van de milieubescherming op een bepaalde locatie, met inbegrip van een beschrijving van de maatregelen die zijn genomen of die worden overwogen om die doelstellingen te verwezenlijken en in voorkomend geval de voor de uitvoering van die maatregelen vastgestelde streefdata te bereiken;
- "locatie": elk terrein waarop industriële activiteiten onder controle van een bedrijf op een gegeven plaats worden uitgevoerd met inbegrip van de daarmee gepaard gaande of daarbij behorende opslag van grondstoffen, van bij-, tussen- en eindproducten en van afval en met inbegrip van de al dan niet vaste infrastructuur en uitrusting die met deze activiteiten gemoeid zijn;
- "bevoegde instantie": het Departement Omgeving;
- “EMAS-verordening van 25 november 2009”: verordening (EG) nr. 1221/2009 van het Europees Parlement en de Raad van 25 november 2009 inzake de vrijwillige deelneming van organisaties aan een communautair milieubeheer- en milieuauditsysteem (EMAS), tot intrekking van de Verordening (EG) nr. 761/2001 en van de Beschikkingen 2001/681/EG en 2006/193/EG van de Commissie;
DEFINITIES BESTE BESCHIKBARE TECHNIEKEN
1° BBT-conclusies: een document dat bestaat uit de delen van een BREF met de conclusies over BBT en technieken in opkomst, de beschrijving ervan, gegevens ter beoordeling van de toepasselijkheid ervan, de emissieniveaus en milieuprestatieniveaus die met die technieken geassocieerd worden, de inhoud van een milieubeheersysteem met inbegrip van benchmarks, de daarmee verbonden monitoring, de daarmee verbonden verbruiksniveaus en, in voorkomend geval, de toepasselijke terreinsaneringsmaatregelen;
2° BBT-referentiedocument, afgekort BREF : een document dat het resultaat is van de overeenkomstig artikel 13 van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) georganiseerde uitwisseling van informatie, dat opgesteld is voor welomschreven activiteiten en dat met name een beschrijving geeft van toegepaste technieken, huidige emissies en consumptieniveaus, technieken die in overweging worden genomen voor de bepaling van BBT, alsook BBT-conclusies en eventuele technieken in opkomst, met bijzondere aandacht voor de criteria, vermeld in bijlage 3.3 bij dit besluit;
3° beste beschikbare technieken, afgekort BBT : het meest doeltreffende en geavanceerde ontwikkelingsstadium van de activiteiten en exploitatiemethoden, waarbij de praktische bruikbaarheid van speciale technieken om in beginsel het uitgangspunt voor de emissiegrenswaarden en andere vergunningsvoorwaarden te vormen, is aangetoond, met het doel emissies en effecten op het milieu in zijn geheel te voorkomen, of als dat niet mogelijk blijkt, algemeen te beperken;
a) technieken : zowel de toegepaste technieken als de wijze waarop de installatie wordt ontworpen, gebouwd, onderhouden, geëxploiteerd en ontmanteld;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-97ad954ef01bfd461d07cb05 (cited by lk-d23e838f-5403-4cde-b3ab-0a4449565f3d)

```text
b) beschikbare : op zodanige schaal ontwikkeld dat de betrokken technieken, kosten en baten die in aanmerking worden genomen, economisch en technisch haalbaar in de industriële context kunnen worden toegepast, mits ze voor de exploitant onder redelijke voorwaarden toegankelijk zijn;
c) beste : het meest doeltreffend om een hoog algemeen niveau van bescherming van het milieu in zijn geheel te bereiken, waaronder de menselijke gezondheid en klimaatbescherming;
4° met BBT geassocieerde emissieniveaus, afgekort BBT-GEN : de bandbreedte van emissieniveaus, verkregen in normale bedrijfsomstandigheden met gebruikmaking van een beste beschikbare techniek of een combinatie van BBT als omschreven in de BBT-conclusies, uitgedrukt als een gemiddelde over een bepaalde periode, in specifieke referentieomstandigheden;
5° techniek in opkomst : een nieuwe techniek voor een industriële activiteit die, als ze commercieel wordt ontwikkeld, hetzij een hoger algemeen beschermingsniveau voor de menselijke gezondheid en het milieu, hetzij ten minste hetzelfde beschermingsniveau voor de menselijke gezondheid en het milieu en grotere kostenbesparingen kan opleveren dan de bestaande BBT;
6° milieuprestaties: de prestaties met betrekking tot verbruiksniveaus, hulpbronnenefficiëntie ten aanzien van materialen, water en energiebronnen, het hergebruik van materialen en water, en tot afvalproductie;
7° met BBT geassocieerde milieuprestatieniveaus, afgekort BBT-GMPN: de bandbreedte van milieuprestatieniveaus die onder normale bedrijfsomstandigheden worden verkregen door gebruik te maken van een BBT of een combinatie van BBT’s, zoals beschreven in de BBT-conclusies;
8° benchmark: de indicatieve bandbreedte van de BBT-GMPN, die als referentie wordt gebruikt in het milieubeheersysteem;
9° emissieniveaus die met technieken in opkomst geassocieerd worden: het bereik van emissieniveaus die verkregen worden onder normale bedrijfsomstandigheden door gebruik te maken van een techniek in opkomst of een combinatie van dergelijke technieken, zoals beschreven in de BBT-conclusies, uitgedrukt als een gemiddelde over een bepaalde periode, onder specifieke referentieomstandigheden;
10° met technieken in opkomst geassocieerde milieuprestatieniveaus: de bandbreedte van milieuprestatieniveaus die onder normale bedrijfsomstandigheden worden verkregen door gebruik te maken van een techniek in opkomst of een combinatie van dergelijke technieken, zoals beschreven in de BBT-conclusies;
11° milieuprestatiegrenswaarde: een prestatiewaarde die in een vergunning opgenomen is, uitgedrukt voor specifieke voorwaarden die gerelateerd zijn aan bepaalde specifieke parameters;
12° ingrijpende industriële transformatie: de toepassing door industriële exploitanten van technieken in opkomst of de BBT die een ingrijpende wijziging in het ontwerp of de technologie van een installatie of een deel daarvan met zich meebrengt of de vervanging van een bestaande installatie door een nieuwe installatie, die een substantiële vermindering van broeikasgasemissies mogelijk maakt die strookt met de doelstelling van klimaatneutraliteit en bijkomende voordelen voor het milieu optimaliseert, ten minste tot het niveau dat kan worden bereikt met de technieken die in de toepasselijke BBT-conclusies vastgesteld zijn, rekening houdend met de effecten op andere milieucompartimenten.
DEFINITIES RISICOBEHEERSING (afdeling 4.1.12)
- « voorval » : gebeurtenis zoals brand, explosie of accidentele emissie, die wordt veroorzaakt door ongecontroleerde ontwikkelingen tijdens de exploitatie van een inrichting, die hetzij onmiddellijk, hetzij na verloop van tijd gevolgen kan hebben voor de mens of voor het leefmilieu;
- « gevolg » : verontreiniging of aantasting van de gezondheid van de mens.
DEFINITIES AFVALSTOFFENVERWERKING (Hoofdstuk 5.2.)
ALGEMEEN
- "werkplan": het geheel van plannen, maatregelen en richtlijnen noodzakelijk voor de organisatie van de uitbating;
- "register": boek met genummerde bladzijden of de dagelijkse uitprint van een genformatiseerd systeem met de gegevens die de exploitant moet noteren overeenkomstig de bepalingen van dit reglement;
- "zwerfvuil": vaste afvalstoffen die ingevolge het verwaaien of een andere ongewilde verspreiding worden aangetroffen op een niet daarvoor bestemde, willekeurige plaats;
- "inerte afvalstoffen": afvalstoffen die geen significante fysische, chemische of biologische veranderingen ondergaan. Inerte afvalstoffen lossen niet op, verbranden niet en vertonen ook geen andere fysische of chemische reacties, worden niet biologisch afgebroken en hebben geen zodanige negatieve effecten op andere stoffen waarmee zij in contact komen dat milieuverontreiniging of schade aan de volksgezondheid dreigt te ontstaan. De totale uitloogbaarheid en het gehalte aan verontreinigende componenten van de afvalstoffen, en de ecotoxiciteit van het percolaat mogen niet significant zijn en met name de kwaliteit van het oppervlaktewater en/of grondwater niet in gevaar brengen;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-159c6f8b2c506a1ff14ea4d7 (context by lk-d23e838f-5403-4cde-b3ab-0a4449565f3d)

```text
- "stortplaatsgas": alle gassen die door de gestorte afvalstoffen worden gevormd;
- "eluaat": de oplossing die wordt verkregen door een doorsijpelingstest in het laboratorium;
- "afvalstoffen" : de afvalstoffen, vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, en de uitvoeringsbesluiten ervan. De definities, vermeld in het voormelde decreet en de uitvoeringsbesluiten ervan, gelden ook voor de toepassing van dit besluit;
- "collectief begraven van krengen van gezelschapsdieren" : alle andere begravingen van krengen van gezelschapsdieren dan de individuele begraving in de eigen tuin door de eigenaar van het kreng;
- "dierenbegraafplaats" : een plaats waar collectief krengen van gezelschapsdieren worden begraven;
- "ondergrondse opslag van afvalstoffen" : een permanente afvalopslagvoorziening in een diepe onderaardse ruimte zoals een zout- of kaliummijn;
- voertuigwrak: elk motorvoertuig dat een afvalstof is als vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
- geaccidenteerd motorvoertuig: elk motorvoertuig dat ten gevolge van een ongeval ernstige schade vertoont waardoor er een risico bestaat dat vloeistoffen lekken;
- afgedankt voertuig: elk voertuig als vermeld in artikel 1.2.1, § 3, 7°, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), dat een afvalstof is als vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, en elk voertuig als vermeld in artikel 5.2.4.2 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA);
- recyclagepark: historisch gekend als containerpark. Een inrichting waar particulieren en eventueel ook bedrijven onder toezicht op vastgestelde dagen en uren bepaalde huishoudelijke afvalstoffen en eventueel met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen kunnen deponeren;
- minirecyclagepark: een vast recyclagepark waar kleine hoeveelheden huishoudelijke afvalstoffen of met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen aangebracht, ingezameld en opgeslagen worden;
VERBRANDINGSINRICHTINGEN VOOR AFVALSTOFFEN
- "as": de as van de verbranding van afvalstoffen, o.m. opgevangen als bodemas, roosteras, met uitzondering van vliegas;
- "vliegas": de fijne as van de verbranding van de afvalstoffen die wordt opgevangen bij de ontstoffing of een andere be-handeling van de afgassen.
VERBRANDINGS- EN MEEVERBRANDINGSINSTALLATIES VOOR AFVALSTOFFEN
- verbrandingsinstallatie: een vaste of mobiele technische eenheid of inrichting die specifiek bestemd is voor de thermische behandeling van afval, al dan niet met terugwinning van de geproduceerde verbrandingswarmte. Dit bevat onder meer de verbranding door oxidatie van afval alsmede andere thermische behandelingsprocessen zoals pyrolyse, vergassing en plasmaproces, voorzover de producten van de behandeling vervolgens worden verbrand.
- meeverbrandingsinstallatie: een vaste of mobiele installatie die in hoofdzaak bestemd is voor de opwekking van energie of de fabricage van materiële producten waarin afval als normale of aanvullende brandstof wordt gebruikt, of waarin afval thermisch wordt behandeld voor verwijdering door de verbranding door oxidatie van afval alsmede andere thermische behandelingsprocessen zoals pyrolyse, vergassing en plasmaproces voor zover de producten van de behandeling vervolgens worden verbrand .
- experimentele verbrandings- of meeverbrandingsinstallatie: een installatie die voor onderzoek, ontwikkeling en beproeving ter verbetering van het verbrandings- of meeverbrandingsproces van afvalstoffen wordt gebruikt. Het kan zowel een installatie betreffen die uitsluitend geëxploiteerd wordt voor experimenten, als een bestaande verbrandings- of meeverbrandingsinstallatie die gebruikt wordt voor één of meer experimenten;
- bestaande verbrandings-of meeverbrandingsinstallatie: een verbrandings- of meeverbrandingsinstallatie die vóór 28 december 2002 over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt en vóór 28 december 2002 in werking werd gesteld voor de verbranding of meeverbranding van afvalstoffen;
- nieuwe verbrandings- of meeverbrandingsinstallatie: een verbrandings- of meeverbrandingsinstallatie die op of na 28 december 2002 in werking wordt gesteld en over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt voor de verbranding of meeverbranding van afvalstoffen;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-5b6f1c0eb054fd2258a9fee5 (context by lk-d23e838f-5403-4cde-b3ab-0a4449565f3d)

```text
§2. Het comité voor preventie en bescherming op het werk
heeft, naast de andere taken vermeld in deze afdeling, hoofdzakelijk tot taak alle middelen na te sporen en voor te stellen, alsook actief bij te dragen tot alles wat wordt ondernomen in het kader van de bedrijfsinterne milieuzorg. Om die taak te volbrengen, moet het inzonderheid adviezen uitbrengen en voorstellen formuleren over:
1° het beleid inzake bedrijfsinterne milieuzorg dat de onderneming voert;
2° het milieujaarverslag, vermeld in artikel 4.1.8.2, en de andere documenten, alsook de toelichting en inlichtingen die de exploitant respectievelijk de milieucoördinator overeenkomstig dit reglement aan het comité moeten verstrekken.".
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-6e34a2d9e53a566f1b3c41a2 (cited by lk-d23e838f-5403-4cde-b3ab-0a4449565f3d)

```text
ART 16. (vanaf 2026-11-03)
In artikel 4.1.12.2, §3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 7 juni 2013, wordt het derde lid vervangen door wat volgt:
“Als door het voorval de werking van infrastructuur voor afvalwater, in geval van indirecte lozing, of een al dan niet grensoverschrijdende drinkwaterbron, nadelig kan worden beïnvloed, waarschuwt de exploitant bovendien onmiddellijk de beheerder van de installatie in kwestie met opgave van de maatregelen die zijn getroffen om de schadelijke gevolgen van de verontreiniging voor de menselijke gezondheid en het milieu af te wenden of te herstellen.”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-da6768b5379595ffade901dc (context by lk-d23e838f-5403-4cde-b3ab-0a4449565f3d)

```text
ART 17. (vanaf 2026-11-03)
Aan afdeling 4.2.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 21 juni 2024, wordt een artikel 4.2.1.4 toegevoegd, dat luidt als volgt:
“Art. 4.2.1.4. Met behoud van de toepassing van artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie, mag bij de bepaling van emissiegrenswaarden van de betrokken ingedeelde inrichting of activiteit voor indirecte lozingen van verontreinigende stoffen in water rekening worden gehouden met het effect van een afvalwaterzuiveringsinstallatie die buiten de ingedeelde inrichting of activiteit ligt, op voorwaarde dat:
1° een gelijkwaardig niveau van bescherming van het milieu in zijn geheel wordt gewaarborgd;
2° dat niet leidt tot een hoger niveau van milieuverontreiniging;
3° de exploitant er in overleg met de exploitant van de afvalwaterzuiveringsinstallatie voor zorgt dat de indirecte lozingen de naleving van de bepalingen van de vergunning van de afvalwaterzuiveringsinstallatie niet in gevaar brengen;
4° de vrijgekomen verontreinigende stoffen de werking van de afvalwaterzuiveringsinstallatie of de capaciteit met betrekking tot de recuperatie van hulpbronnen uit de stroom van de afvalwaterzuivering niet hinderen;
5° de vrijgekomen verontreinigende stoffen niet schadelijk zijn voor de gezondheid van het personeel dat in opvangsystemen en afvalwaterzuiveringsinstallaties werkt;
6° de afvalwaterzuiveringsinstallatie ontworpen en uitgerust is om de vrijgekomen verontreinigende stoffen te verminderen;
7° de totale belasting van de verontreinigende stoffen die uiteindelijk in het water terechtkomen, niet groter wordt dan als de emissies van de ingedeelde inrichting of activiteit zouden blijven voldoen aan de emissiegrenswaarden die overeenkomstig artikel 3.3.0.2, 2°, van dit besluit en artikel 1.9, 5°, van titel III van het VLAREM voor directe lozingen zijn vastgesteld, met behoud van de toepassing van strengere maatregelen die op grond van artikel 3.3.0.3, eerste lid, 3°, van dit besluit vereist zijn.”.
```

### flemish-vlarem-ii-1995 p-f306875d92221782b826f12f (context by lk-d2604189-55bb-4ebc-9e04-d7a606ccf81a)

```text
ART. 3.2.3.2. (vanaf 2014-10-04)
De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden.
```

### flemish-vlarem-ii-1995 p-161658459248d49218d28d1e (cited by lk-d2604189-55bb-4ebc-9e04-d7a606ccf81a)

```text
ART. 3.2.3.4. (vanaf 2014-10-04)
De afwijkingen die voor 1 juni 2015 zijn toegestaan en die betrekking hebben op de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, blijven tot het einde van de vergunningstermijn van toepassing overeenkomstig de voorwaarden in de afwijkingsbesluiten.
Deze besluiten worden door de exploitant ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-16812f29051c0beab89aacdb (context by lk-d2604189-55bb-4ebc-9e04-d7a606ccf81a)

```text
ART. 4.1.9.2.7. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-508ee31959387dcf8bf1b521 (context by lk-d2604189-55bb-4ebc-9e04-d7a606ccf81a)

```text
ART. 2.14.3.3. (vanaf 2014-10-04)
...
```

### flemish-vlarem-ii-1995 p-9c53f5c95fcfaf584dbafa82 (cited by lk-d2604189-55bb-4ebc-9e04-d7a606ccf81a)

```text
ART. 3.2.3.1. (vanaf 2014-10-04)
Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:
1° die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen was vergund, of waarvoor voor 1 juni 2015 een milieuvergunningsaanvraag of mededeling kleine verandering voor de betrokken gevaarlijke producten of brandbare vloeistoffen is ingediend; of
2° opslag die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen in bedrijf is gesteld en waarvoor de melding is gebeurd voor 1 juni 2015, wanneer het in de derde klasse ingedeelde inrichtingen voor de betrokken opslag gevaarlijke producten of brandbare vloeistoffen betreft; of
3° opslag van gevaarlijke producten of brandbare vloeistoffen die op 1 juni 2015 aanwezig was en die vergunnings- of meldingsplichtig wordt overeenkomstig rubriek 6.4 of rubriek 17 zoals van toepassing vanaf 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-99891934c77ec615385ddb73 (context by lk-d59eb2d9-e95a-4e8a-8d7b-d8fb4b0d3471)

```text
§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-d6672cf9ac46a2a5c0f41392 (cited by lk-d59eb2d9-e95a-4e8a-8d7b-d8fb4b0d3471)

```text
ART. 5.17.4.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-80a4ef91bec1c10aedb66767 (cited by lk-d59eb2d9-e95a-4e8a-8d7b-d8fb4b0d3471)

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

### flemish-vlarem-ii-1995 p-6c1a2b01b90144ea99275acf (context by lk-d59eb2d9-e95a-4e8a-8d7b-d8fb4b0d3471)

```text
§2. De houders zoals vermeld in paragraaf 1 moeten uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust zijn met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan dit hoofdstuk.
```

### flemish-vlarem-ii-1995 p-b060f0419df5983a00f32827 (context by lk-d59eb2d9-e95a-4e8a-8d7b-d8fb4b0d3471)

```text
§5. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.17.4.2.11, §2.
```

### flemish-vlarem-ii-1995 p-90ed657e14799e3bee4d4026 (cited by lk-d59eb2d9-e95a-4e8a-8d7b-d8fb4b0d3471)

```text
§6. Voor ondergrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-b44353b65dbb1b6a364c55e3 (context by lk-d59eb2d9-e95a-4e8a-8d7b-d8fb4b0d3471)

```text
ART. 5.17.4.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-da3757e6f797170f40884a2f (context by lk-d59eb2d9-e95a-4e8a-8d7b-d8fb4b0d3471)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l als deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2.
Het lekdetectiesysteem voor houders beantwoordt aan de overeenkomstige bepalingen van bijlage 5.17.3.
```

### flemish-vlarem-ii-1995 p-423e269bbe29bc276653c710 (cited by lk-d59eb2d9-e95a-4e8a-8d7b-d8fb4b0d3471)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 5000 l, of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden wanneer de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-3b54b1d97a35ba5f336799e0 (context by lk-d59eb2d9-e95a-4e8a-8d7b-d8fb4b0d3471)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-vlarem-ii-1995 p-828b6d89193f148c522bcffa (context by lk-d5dd9c55-20af-4175-8c8e-c850b9b2d0e9)

```text
ART. 5.17.4.3.9. (vanaf 2015-06-01)
Met behoud van de toepassing van andere bepalingen van dit besluit voldoen opslagplaatsen voor gevaarlijke vloeistoffen van groep 1 in verplaatsbare recipiënten aan de volgende voorwaarden:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de opslag wordt tegen de nadelige gevolgen van de inwerking van zonnestraling of de uitstraling van gelijk welke warmtebron beschermd;
2° opslag van gevaarlijke vloeistoffen van groep 1 samen met andere vloeistoffen is toegelaten mits deze laatste vloeistoffen het risico op of bij ongeval niet verhogen;
3° opslagplaatsen in een gebouw worden gebouwd zoals voorgeschreven in artikel 52 van het Algemeen Reglement voor de arbeidsbescherming;
4° opslagplaatsen buiten gebouwen die speciaal worden gebouwd voor de opslag van deze vloeistoffen en die niet beantwoorden aan artikel 52 van het Algemeen Reglement voor de arbeidsbescherming moeten zich op ten minste 10 m afstand bevinden van elk naburig gebouw;
5° de deuren van gesloten opslagplaatsen gaan open in de vluchtzin en zijn zelfsluitend; bij dubbele deuren blijft één deur continu vergrendeld; de andere deur moet zelfsluitend zijn; de deuren mogen tijdelijk geopend blijven als dit om bedrijfstechnische redenen vereist is. In geval van brand moeten ze evenwel automatisch sluiten. Het gebruik van schuifwanden is toegelaten op voorwaarde dat deze wanden, of het opslaglokaal, een of meer deuren tellen die aan bovenstaande voorschriften beantwoorden;
6° alle opslagplaatsen worden op afdoende wijze, hetzij natuurlijk, hetzij kunstmatig geventileerd.
```

### flemish-vlarem-ii-1995 p-38e747cdd88a032a0754061f (cited by lk-d5dd9c55-20af-4175-8c8e-c850b9b2d0e9)

```text
ART. 5.17.4.3.10. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3b4ff4bb309230fb60244dbf (cited by lk-d5dd9c55-20af-4175-8c8e-c850b9b2d0e9)

```text
§1. De constructie van alle ruimten voor de behandeling van gevaarlijke producten is zodanig uitgevoerd dat accidenteel gemorste stoffen of lekvloeistoffen kunnen opgevangen worden.
Om brandverspreiding te voorkomen wordt de constructie van alle ruimten voor de behandeling van ontvlambare vloeistoffen van gevarencategorie 1 of 2 zodanig uitgevoerd dat accidenteel gemorste stoffen en lekvloeistoffen in een opvanginrichting terechtkomen en vervolgens via opvanggoten naar één of meerdere opvangputten geleid worden.
De vermelde opvanginrichting mag op geen enkele manier, noch onrechtstreeks noch rechtstreeks, in verbinding staan met een openbare riolering, een oppervlaktewater, een verzamelbekken voor oppervlaktewater, een gracht of een grondwaterlaag.
```

### flemish-vlarem-ii-1995 p-ec755265b95d8210434dc9a2 (context by lk-d5dd9c55-20af-4175-8c8e-c850b9b2d0e9)

```text
§2. De inhoud van een lekkende houder wordt onverwijld in een andere geschikte houder overgepompt of overgeladen. Gemorste vloeistoffen worden onverwijld geïmmobiliseerd en in een speciaal daartoe bestemd vat gebracht. In de inrichting zijn de nodige interventiemiddelen, zoals absorptie- en neutralisatiemateriaal, overmaatse vaten, beschermingsmiddelen, en dergelijke, aanwezig om in geval van lekkages, ondeugdelijke verpakking, morsen, en andere incidenten dadelijk te kunnen ingrijpen om de mogelijke schadelijke gevolgen maximaal te beperken.
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-d5dd9c55-20af-4175-8c8e-c850b9b2d0e9)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-d5dd9c55-20af-4175-8c8e-c850b9b2d0e9)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (context by lk-d5dd9c55-20af-4175-8c8e-c850b9b2d0e9)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-256c0827eccaf30608e03f3f (cited by lk-d5dd9c55-20af-4175-8c8e-c850b9b2d0e9)

```text
§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02.
```

### flemish-vlarem-ii-1995 p-87ff9921f54b4ffc71c6d2eb (cited by lk-d5dd9c55-20af-4175-8c8e-c850b9b2d0e9)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.
Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-34afae6c34865232b4f3d09c (context by lk-d5dd9c55-20af-4175-8c8e-c850b9b2d0e9)

```text
ART. 5.17.4.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b30bef1f81f2714c4bf3fd8f (context by lk-d5dd9c55-20af-4175-8c8e-c850b9b2d0e9)

```text
5.17.4.2.3.
5.17.4.2.3. (01/06/2015 - ...)
5.17.4.2.4.
5.17.4.2.4. (01/01/2025 - ...)
5.17.4.2.5.
5.17.4.2.5. (01/01/2025 - ...)
5.17.4.2.6.
5.17.4.2.6. (01/01/2025 - ...)
5.17.4.2.7.
5.17.4.2.7. (01/01/2025 - ...)
5.17.4.2.8.
5.17.4.2.8. (01/01/2025 - ...)
5.17.4.2.9.
5.17.4.2.9. (01/01/2025 - ...)
5.17.4.2.10.
5.17.4.2.10. (01/01/2025 - ...)
5.17.4.2.11.
5.17.4.2.11. (01/01/2025 - ...)
5.17.4.2.12.
5.17.4.2.12. (01/01/2025 - ...)
```

### flemish-vlarem-ii-1995 p-1021c5afddf735c2b3b08030 (cited by lk-d5dd9c55-20af-4175-8c8e-c850b9b2d0e9)

```text
5.17.4.2.13.
5.17.4.2.13. (01/01/2025 - ...)
[Subafdeling 5.17.4.3. Opslag van gevaarlijke vloeistoffen in bovengrondse houders (verv. BVR 16 mei 2014, art. 271, I: 1 juni 2015)]
5.17.4.3.1.
5.17.4.3.1. (01/01/2025 - ...)
5.17.4.3.2.
5.17.4.3.2. (01/06/2015 - ...)
5.17.4.3.3.
5.17.4.3.3. (01/01/2025 - ...)
5.17.4.3.4.
5.17.4.3.4. (01/01/2025 - ...)
5.17.4.3.5.
5.17.4.3.5. (01/01/2025 - ...)
5.17.4.3.6.
5.17.4.3.6. (01/06/2015 - ...)
5.17.4.3.7.
5.17.4.3.7. (01/06/2015 - ...)
5.17.4.3.8.
5.17.4.3.8. (23/02/2017 - ...)
5.17.4.3.9.
```

### flemish-vlarem-ii-1995 p-68dbc574365c1f8526a3cffe (context by lk-d5dd9c55-20af-4175-8c8e-c850b9b2d0e9)

```text
5.17.4.3.9. (01/06/2015 - ...)
5.17.4.3.10.
5.17.4.3.10. (01/06/2015 - ...)
5.17.4.3.11.
5.17.4.3.11. (01/06/2015 - ...)
5.17.4.3.12.
5.17.4.3.12. (01/10/2019 - ...)
5.17.4.3.13.
5.17.4.3.13. (01/06/2015 - ...)
5.17.4.3.14.
5.17.4.3.14. (01/10/2019 - ...)
5.17.4.3.15.
5.17.4.3.15. (01/06/2015 - ...)
5.17.4.3.16.
5.17.4.3.16. (01/01/2025 - ...)
5.17.4.3.17.
5.17.4.3.17. (01/01/2025 - ...)
5.17.4.3.18.
5.17.4.3.18. (01/01/2025 - ...)
5.17.4.3.19.
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-d5dd9c55-20af-4175-8c8e-c850b9b2d0e9, lk-e417e5d1-3fb5-4148-aefe-d66473548a05, lk-e5b0ea76-3ab2-4daa-9d57-deed3b98920c)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-d5dd9c55-20af-4175-8c8e-c850b9b2d0e9, lk-e417e5d1-3fb5-4148-aefe-d66473548a05, lk-e5b0ea76-3ab2-4daa-9d57-deed3b98920c)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-d5dd9c55-20af-4175-8c8e-c850b9b2d0e9, lk-e417e5d1-3fb5-4148-aefe-d66473548a05, lk-e5b0ea76-3ab2-4daa-9d57-deed3b98920c)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### flemish-vlarem-ii-1995 p-febb129f11bede889110a7f2 (context by lk-d8f32e20-d3d9-42bd-af3f-99aa2b7c66be)

```text
c) | in een agrarisch gebied :
1° met plaatsen voor 50 tot en met 400 gespeende dieren | 2
2° met plaatsen voor meer dan 400 gespeende dieren | 1 | | N
9.7. | Kleine zoogdieren Inrichtingen waarin konijnen, knaagdieren, katten, en dergelijke, andere dan deze ingedeeld in rubriek 9.1, 9.8 en 9.9, gefokt of gehouden worden: met inbegrip van: - de installatie(s) voor de bewerking of verwerking van dierlijke mest afkomstig van de op die plaats geproduceerde dierlijke mest, zonder bijmenging van afval - de installatie(s) voor de compostering van dierlijke mest afkomstig van de op die plaats geproduceerde dierlijke mest met groenafval afkomstig van de eigen inrichting en de bij de inrichting horende gronden.
a) | in een gebied ander dan woongebieden met landelijk karakter en agrarische gebieden:
1° | met plaatsen voor 20 tot en met 50 gespeende dieren, met uitzondering van konijnen | 3
2° | met plaatsen voor meer dan 50 tot en met 10.000 gespeende dieren | 2
3° | met plaatsen voor meer dan 10.000 gespeende dieren | 1 | | N
b) | in een woongebied met landelijk karakter:
1° | met plaatsen voor 20 tot en met 100 gespeende dieren, met uitzondering van konijnen | 3
2° | met plaatsen voor meer dan 100 tot en met 10.000 gespeende dieren | 2
3° | met plaatsen voor meer dan 10.000 gespeende dieren | 1 | | N
c) | in een agrarisch gebied:
1° | met plaatsen voor 20 tot en met 150 gespeende dieren, met uitzondering van konijnen | 3
2° | met plaatsen voor meer dan 150 tot en met 10.000 gespeende dieren | 2
3° | met plaatsen voor meer dan 10.000 gespeende dieren | 1 | | N
9.8. | Inrichtingen waarin pelsdieren worden gehouden, andere dan deze vermeld in rubriek 9.1 en 9.7 (vossen, marterachtigen, beverachtigen, chinchilla's en dergelijke): met inbegrip van: - de inrichtingen voor de bewerking of verwerking van dierlijke mest, afkomstig van de op die plaats geproduceerde dierlijke mest, zonder bijmenging van afval - de inrichtingen voor de compostering van dierlijke mest, afkomstig van de op die plaats geproduceerde dierlijke mest, met groenafval, afkomstig van de eigen inrichting en van de gronden die bij de inrichting horen
a) | 20 tot en met 300 dieren | 3
b) | meer dan 300 tot en met 5.000 dieren | 2 | | N
c) | meer dan 5000 dieren | 1 | | N
```

### flemish-vlarem-ii-1995 p-d5c6d60db8ebe82314cea22c (cited by lk-d8f32e20-d3d9-42bd-af3f-99aa2b7c66be)

```text
9.9. | honden: inrichtingen waarin honden worden gehouden, inrichtingen voor het africhten van honden, hondenkennels en dergelijke:
1° | 5 tot en met 10 volwassen dieren | 3
2° | meer dan 10 volwassen dieren | 2 | | N
Art. Rubriek 10 tot 15.6. (vanaf 2026-11-03)
10. | Dranken
10.1. | mouterijen, bierbrouwerijen, alsook inrichtingen voor het bereiden van spuitwaters, frisdranken, alcoholische dranken of likeuren, cider, vruchtenwijn, schuimwijn, enzovoort, alsook drankconditioneringsbedrijven en bottelarijen, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N
10.2. | spiritus- en gistfabrieken, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
3° | a) | meer dan 1 000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N
10.3. | [...]
```

### flemish-vlarem-ii-1995 p-3907a264618b643191ed40f2 (context by lk-d8f32e20-d3d9-42bd-af3f-99aa2b7c66be)

```text
11. | Drukkerijen en grafische industrie: (drukken op papier, weefsel, metaal, kunststoffen enzovoort, fotografische bewerkingen, boekbinden):
11.1. | inrichtingen voor het drukken in de ruimste zin, inzonderheid hoogdruk, vlakdruk, diepdruk, flexodruk, zeefdruk, uitvlokken, fotokopie, microfilm, planafdruk, aanmaken van gedrukte schakelingen, elektronische druk, op papier, metaal, glas (behalve de versiering van hol glas), plastic, weefsel en alle andere metalen. opmerking Een individueel in een lokaal opgesteld toestel voor fotokopie, planafdruk of elektronische druk is niet ingedeeld, ook niet als de totale drijfkracht van alle dergelijk individueel opgestelde toestellen binnen een ingedeelde inrichting of een milieutechnische eenheid 5 kW of meer bedraagt. Met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | A
Een individueel in een lokaal opgesteld toestel voor fotokopie, planafdruk of elektronische druk is niet ingedeeld, ook niet als de totale drijfkracht van alle dergelijk individueel opgestelde toestellen binnen een ingedeelde inrichting of een milieutechnische eenheid 5 kW of meer bedraagt.
11.2. | zetten, voorbereidingen en afwerkingen van de grafische industrie zoals het grafisch ontwerpen, het zetten en opmaken, de fotoreprografie, de clicherie, het graveren van platen en stempels, het binden, het afwerken en de veredeling, met inbegrip van labo's voor foto-ontwikkeling: met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N | | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N | | A
11.3. | reproductie en duplicering van audiovisuele communicatie met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
```

### flemish-vlarem-ii-1995 p-66cdd80be9a58f8f4dc226cf (context by lk-d8f32e20-d3d9-42bd-af3f-99aa2b7c66be)

```text
12.3 | | ...
12.4. | inrichtingen voor het vervaardigen van elektrische en elektronische toestellen, gedrukte schakelingen, chips, zonnecellen en geleiders met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | A
12.5. | | | Shuntreactoren | 2
12.6 | de fabricage van batterijen, met uitzondering van uitsluitend assemblage, met een productiecapaciteit van:
1° 1000 tot 5000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 2
2° 5000 tot 15.000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | | B | M2 | O
3° 15.000 ton of meer batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | M,X | A | M1 | O,S
13. | Farmaceutische stoffen
13.1. | inrichtingen voor het industrieel bereiden of het formuleren van farmaceutische stoffen | 1 | M | A | M2 | A
13.2. | inrichtingen voor het conditioneren en het verpakken van farmaceutische stoffen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2
```

### flemish-vlarem-ii-1995 p-e1a937e271eb4082f070f297 (cited by lk-d8f32e20-d3d9-42bd-af3f-99aa2b7c66be)

```text
13.3. | opslagplaatsen voor farmaceutische stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van meer dan 10 ton | 2 | T
14. | Fotografische producten (lichtgevoelige films, platen papier enzovoort) inrichtingen voor het vervaardigen van fotografische producten met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | B
15. | Garages, parkeerplaatsen en herstellingswerkplaatsen voor motorvoertuigen Voor de definitie van personenwagen wordt verwezen naar artikel 1, § 2, 44°, van het koninklijk besluit van 15 maart 1968 houdende het algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen. Voor de definitie van bromfietsen en motorfietsen wordt verwezen naar artikel 2.17 en artikel 2.18 van het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg.
15.1. | Al dan niet overdekte ruimte waarin de volgende voertuigen gestald worden:
1° | 3 tot en met 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 3
2° | meer dan 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 2
15.2. | andere werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden) dan de werkplaatsen, vermeld in rubriek 15.3 | 3 | | | | A
15.3. | werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), met gebruik van meer dan:
1° | 10 schouwputten of hefbruggen, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
2° | 4 schouwputten of hefbruggen, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in 1° | 2 | | | | A
15.4. | niet-huishoudelijke inrichtingen voor het wassen van motorvoertuigen en hun aanhangwagens:
1° | volledig gelegen in een industriegebied | 3
2° | volledig of gedeeltelijk gelegen in een ander gebied dan het industriegebied, vermeld in 1°, waarin:
a) | minder dan 10 motorvoertuigen en hun aanhangwagens per dag worden gewassen | 3
```

### flemish-vlarem-ii-1995 p-afccabccf53dbfaff318e710 (context by lk-d8f32e20-d3d9-42bd-af3f-99aa2b7c66be)

```text
b) | 10 en meer motorvoertuigen en hun aanhangwagens per dag worden gewassen | 2
15.5. | ...
15.6. | Het al dan niet overdekt stallen van geaccidenteerde voertuigen of van voertuigwrakken waarvan de opslag niet is ingedeeld in de rubriek 2.2.2, d), van:
1° | maximaal 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | 3 | | | | A
2° | meer dan 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | 2 | | | | B
| Opmerking: Indien meer dan 15 ton voertuigwrakken gestald worden, wordt dit ingedeeld onder rubriek 2.2.2, d).
Art. Rubriek 16 tot 18.7. (vanaf 2026-11-03)
16. | Behandelen van gassen
16.1 | de productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
1° gasraffinaderijen | 1 | M,X | A | M1 | O,S
2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag
3
2
1 | | B | M2
1 | M,X | A | M1 | O,S
3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h
3
2
1 | | A | M2 | B
16.2. | Inrichtingen voor het niet-huishoudelijk scheiden, langs fysische weg, cokesgas uitgezonderd, van: | 1 | | A | P
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-da2cbc9e-60de-49ef-b66a-17b4884915a1, lk-dac55956-7e3c-4dc6-b159-b7838e6bf91e, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b, lk-e1c76e6c-6418-4b95-a4e4-be8e5675d508)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (cited by lk-da2cbc9e-60de-49ef-b66a-17b4884915a1, lk-dac55956-7e3c-4dc6-b159-b7838e6bf91e, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-1995 p-ba11f56aec238238b457aeb8 (context by lk-da2cbc9e-60de-49ef-b66a-17b4884915a1, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
ART. 5.16.4.3.1. (vanaf )
Vulpost
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (cited by lk-da2cbc9e-60de-49ef-b66a-17b4884915a1, lk-dac55956-7e3c-4dc6-b159-b7838e6bf91e, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b, lk-e1c76e6c-6418-4b95-a4e4-be8e5675d508)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-b69f0973f014722afc544290 (context by lk-da2cbc9e-60de-49ef-b66a-17b4884915a1, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
16. | Behandelen van gassen
16.1 | de productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
16.1 | 1° gasraffinaderijen | | | | | | 1 | M,X | A | M1 | O,S
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 3
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 2
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 1 | | B | M2
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 1 | M,X | A | M1 | O,S
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 3
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 2
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 1 | | A | M2 | B
16.2. | Inrichtingen voor het niet-huishoudelijk scheiden, langs fysische weg, cokesgas uitgezonderd, van: | | | | | | 1 | | A | P
16.2. | Uitzondering: membraanstikstofgeneratoren en membraanfilters voor het vullen van banden en voor laboratoriumtoepassingen Opmerking: Onder "gekenmerkt door het gevarenpictogram" wordt verstaan: het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement op het etiket, of het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatiebeleid
16.2. | 1° gassen op basis van de etikettering niet gekenmerkt door een gevarenpictogram GH504 | | | | | | 3
16.2. | 2° andere gassen dan vermeld in punt 1° en punt 3° | | | | | | 2
16.2. | 3° Gassen op basis van de etikettering gekenmerkt door het gevarenpictogram GH502 of GH506 | | | | | | 1 | | A | M2
16.3. | Inrichtingen voor het fysisch behandelen van gassen (samenpersen - ontspannen): Uitzondering: luchtcompressoren tijdelijk ingezet bij wegenis-, bouw- en sloopactiviteiten zijn niet ingedeeld;
16.3. | 1° Koelinstallaties, warmtepompen en airconditioninginstallaties, met een gezamenlijke hoeveelheid van meer dan 2000 ton CO2-equivalent | | | | | | 1
16.3. | 2° Koelinstallaties, luchtcompressoren, warmtepompen, airconditioninginstallaties, en andere installaties voor het fysisch behandelen van gassen, met uitzondering van inrichtingen die ingedeeld zijn in rubriek 16.9, c), met een geïnstalleerde totale drijfkracht van:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (cited by lk-da2cbc9e-60de-49ef-b66a-17b4884915a1, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b, lk-e460f98a-b51e-4912-bf86-d08ea661c13b)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-da2cbc9e-60de-49ef-b66a-17b4884915a1, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b, lk-e460f98a-b51e-4912-bf86-d08ea661c13b)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-1995 p-a18d37738d655e332f8a2a0e (context by lk-da2cbc9e-60de-49ef-b66a-17b4884915a1)

```text
§2. Een duidelijk zichtbaar bericht verbiedt de toegang tot de opslagplaats aan de personen die vreemd zijn aan de inrichting en aan diegenen die er niet door hun beroepsbezigheden geroepen zijn.
```

### flemish-vlarem-ii-1995 p-2baa2427b24a0171c9ae06fb (cited by lk-da2cbc9e-60de-49ef-b66a-17b4884915a1)

```text
ART. 5.17.3.2.11. (vanaf 2015-06-01)
Verplaatsbare recipiënten<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Subafdeling 5.16.4.2 is van toepassing op de verplaatsbare recipiënten aanwezig of opgeslagen in de inrichting.
```

### flemish-vlarem-ii-1995 p-057439a9494883b3b4b750ab (context by lk-da2cbc9e-60de-49ef-b66a-17b4884915a1, lk-e5b0ea76-3ab2-4daa-9d57-deed3b98920c)

```text
ART. 5.17.3.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5c0d9e370c39e0b3a60adb8a (context by lk-da2cbc9e-60de-49ef-b66a-17b4884915a1, lk-e1c76e6c-6418-4b95-a4e4-be8e5675d508)

```text
5.16.2.1.2.
5.16.2.1.2. (04/10/2014 - ...)
[Subafdeling 5.16.2.2. Productie van biogas door vergisting (ing. BVR 16 mei 2014, art. 206, I: 4 oktober 2014)]
5.16.2.2.1.
5.16.2.2.1. (04/10/2014 - ...)
5.16.2.2.2.
5.16.2.2.2. (23/02/2017 - ...)
5.16.2.2.3.
5.16.2.2.3. (04/10/2014 - ...)
5.16.2.2.4.
5.16.2.2.4. (04/10/2014 - ...)
5.16.2.2.5.
5.16.2.2.5. (23/02/2017 - ...)
5.16.2.2.6.
5.16.2.2.6. (23/02/2017 - ...)
5.16.2.2.7.
5.16.2.2.7. (15/10/2020 - ...)
Afdeling 5.16.3. Installaties voor het fysisch behandelen van gassen
5.16.3.1.
5.16.3.1. (... - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b9250e64cd084b951f8e0775 (cited by lk-da2cbc9e-60de-49ef-b66a-17b4884915a1, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b, lk-e1c76e6c-6418-4b95-a4e4-be8e5675d508)

```text
5.16.3.2.
5.16.3.2. (05/09/2016 - ...)
5.16.3.3.
5.16.3.3. (01/01/2026 - ...)
5.16.3.4.
5.16.3.4. (26/11/2022 - ...)
Afdeling 5.16.4. [Niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg(verv. BVR 16 mei 2014, art. 210, I: 4 oktober 2014)]
Subafdeling 5.16.4.1. Algemene bepalingen
5.16.4.1.1.
5.16.4.1.1. (... - ...)
5.16.4.1.2.
5.16.4.1.2. (31/03/2012 - ...)
5.16.4.1.3.
5.16.4.1.3. (23/02/2017 - ...)
Subafdeling 5.16.4.2. Verplaatsbare recipiënten
5.16.4.2.1.
5.16.4.2.1. (... - ...)
5.16.4.2.2.
5.16.4.2.2. (01/06/2015 - ...)
Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-12b7640fec58a742f7080d15 (cited by lk-da2cbc9e-60de-49ef-b66a-17b4884915a1, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b, lk-e1c76e6c-6418-4b95-a4e4-be8e5675d508)

```text
5.16.4.3.1.
5.16.4.3.1. (... - ...)
5.16.4.3.2.
5.16.4.3.2. (... - ...)
5.16.4.3.3.
5.16.4.3.3. (... - ...)
5.16.4.3.4.
5.16.4.3.4. (... - ...)
5.16.4.3.5.
5.16.4.3.5. (01/10/2019 - ...)
5.16.4.3.6.
5.16.4.3.6. (04/10/2014 - ...)
5.16.4.3.7.
5.16.4.3.7. (... - ...)
[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]
5.16.4.4.0.
5.16.4.4.0. (01/10/2019 - ...)
5.16.4.4.1.
5.16.4.4.1. (04/10/2014 - ...)
5.16.4.4.2.
```

### flemish-vlarem-ii-1995 p-c6a377a23b99b2fcc7d1a9f0 (context by lk-dac55956-7e3c-4dc6-b159-b7838e6bf91e)

```text
ART. 5.16.4.4.10. (vanaf 2019-10-01)
Ondergrondse houder of ondergrondse leidingen
```

### flemish-vlarem-ii-1995 p-e791fc1461d7638bbbc49cf2 (cited by lk-dac55956-7e3c-4dc6-b159-b7838e6bf91e)

```text
§ 1. Met behoud van de toepassing van subafdeling 5.17.3.3 beantwoorden de ingegraven houders of ondergrondse leidingen die vloeibaar gemaakte petroleumgassen bevatten en aangewend worden in bevoorradingsstations voor motorbrandstof aan de volgende voorwaarden:
1° de installatie, de bekleding, de kathodische be­scher­ming en de uitrus­ting van ingegraven houders worden uitgevoerd vol­gens een code van goede prak­tijk;
2° de minimumafstand in horizontale projectie gemeten, die de houders, de kranen, de kleppen, de pompen en de vulopeningen van die houders moet scheiden van elke opening van een woonlokaal, van elke opening van een werklokaal dat niet onderworpen is aan het open vuurverbod, van elke openbare weg, van elke naburige eigendom en van riolen, bedraagt 5 m;
3° de nodige voorzieningen worden getroffen om de houder en de onder­grond­se leidin­gen, tegen corrosie te beschermen; de aard en de omvang van deze voorzieningen worden bepaald door de exploitant in overleg met en op basis van het advies van een bevoegd deskundi­ge of van een milieudes­kundige erkend in de discipline bodem­cor­rosie; dit advies steunt ondermeer op een onder­zoek van de bodem­gesteld­heid, dat tenminste betrek­king heeft op de soort­ge­lijke weerstand en de zuurte­graad (pH) van de bodem, alsook het al dan niet aanwezig zijn van zwerf­stromen en sulfaat­reduceren­de bacteri­ën; in elk geval dient de houder voor­zien van een bekle­ding en van een kathodische bescher­ming;
4° de sub 3° bedoelde kathodische beschermingen dienen tenmin­ste aan volgen­de regels te voldoen:
a) de bekleding van de houder en de ondergrondse leidin­gen heeft een diëlektrische weerstand van ten­min­ste 3 kV/mm;
b) de kathodische bescherming is zodanig dat het te be­scher­men opper­vlak een polarisatiepotentiaal heeft van -850 mV of een meer negatieve waarde, geme­ten ten op­zichte van een Cu/Cu SO4-referen­tieëlek­tro­de; het potentiaal be­draagt -950 mV of een meer negatieve waarde, wanneer sul­faatredu­ce­rende bacte­riën in de bodem aanwezig zijn;
5° de houder wordt verankerd in een onvervormbare funde­ring aange­bracht op de bodem van de uitgra­ving; nadat de houder in de uitgraving is ge­plaatst en alvo­rens hij wordt bedekt gaat een erkend milieudes­kundige na of de bekle­ding van de houder nog in goede staat verkeert en de diëlek­tri­sche weer­stand tenminste gelijk is aan deze die door de bevoegde deskundige goedge­keurd is; indien dit niet het geval is, wordt de oor­zaak opgespoord en verholpen, waar­na de diëlektrische weer­stand opnieuw gemeten wordt; de houder wordt bedekt met een 50 cm dikke laag inerte en onbrandbare ge­zeefde materia­len; in­dien andere methoden van ver­ankering een gelijk­waardige waarborg verzeke­ren zijn deze eveneens toegelaten;
6° de houder is elektrisch geïsoleerd van het boven­grondse deel van de installatie; het geheel van de bo­vengrondse lei­din­gen wordt stroomop­waarts van deze isolatie elektrisch geaard;
7° het attest van goedkeuring dat de erkende milieu­deskundige afle­vert na kennis genomen te hebben van het onderzoek van de bodemge­steld­heid vermeldt eveneens:
a) de goedkeuring van de bekleding van de houder en van de onder­grondse leidingen, rekening hou­dend met de bodem­ge­steld­heid;
b) de goedkeuring van de keuze van de kathodi­sche be­scher­ming;
c) het resultaat van de sub 5° vermelde meting van de di­ëlek­tri­sche weerstand van de bekleding;
d) de polarisatiepotentiaal van het te beschermen opper­vlak gemeten ten opzichte van de Cu/CuSO4 referentie­lek­tro­de;
8° de erkende milieudeskundige gaat tenminste een­maal per jaar na of de kathodische bescher­ming nog aan de in sub 4° gestel­de eisen vol­doet; indien de milieudes­kundige vaststelt dat de kathodische be­scher­ming niet meer voldoet aan de bepalingen van sub 4° of indien hij twijfels heeft over de goede werking van de katho­di­sche be­scher­ming, gaat hij na of de diëlek­tri­sche weer­stand van de bekleding nog voldoet aan de in sub 4° gestelde eisen; bij vaststel­ling van bescha­diging van de bekle­ding wordt de houder ultrasoon onderzocht om na te gaan of er geen uitwen­dige corrosie is opge­tre­den; in voorko­mend geval dienen pas­sende maatre­gelen getroffen;
9° de exploitant houdt de installatie in goede staat;
10° op tenminste 1 m afstand van de houder wordt een hekwerk uit metaal­draad­vlecht­werk met een mini­mum­hoogte van 2 m aange­bracht; het is verbo­den binnen deze omhei­ning motorvoer­tuigen binnen te laten;
11° de exploitant is verplicht de houder te verwijde­ren, wanneer deze definitief buiten dienst gesteld wordt of de nodige maatregelen te nemen om te voorkomen dat gas in de houder aanwezig blijft, bijvoor­beeld door de houder op te vullen met zand.
```

### flemish-vlarem-ii-1995 p-a04747077dacd459c98c6ed1 (cited by lk-dac55956-7e3c-4dc6-b159-b7838e6bf91e)

```text
§ 2. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoor­raden van motorvoertui­gen die binnen het bedrijf blijven en die ter plaatse met LPG worden bevoorraad, voor­waar­den worden opgelegd die afwijken van de bepa­lin­gen van onder­havige afdeling.
```

### flemish-vlarem-ii-1995 p-e2bccd6c7890baa89f5a9dab (context by lk-dac55956-7e3c-4dc6-b159-b7838e6bf91e)

```text
ART. 5.16.4.4.11. (vanaf 2019-10-01)
Risico-afstandsregels
```

### flemish-vlarem-ii-1995 p-7aa8ed764fc42c9522e1b621 (context by lk-dac55956-7e3c-4dc6-b159-b7838e6bf91e)

```text
§ 11. Minstens de vloeistofafname van de opslag­tanks dient voorzien te zijn van op afstand gestuurde afslui­ters.
```

### flemish-vlarem-ii-1995 p-856abbf196f87981d9073c1f (cited by lk-dac55956-7e3c-4dc6-b159-b7838e6bf91e)

```text
ART. 5.16.4.4.0. (vanaf 2019-10-01)
Voor niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg, gelden de volgende algemene voorwaarden:
1° de exploitant houdt de installatie in goede staat;
2° op ten minste één meter afstand van de houder wordt een hekwerk uit metaaldraadvlechtwerk met een minimumhoogte van twee meter aangebracht; het is verboden binnen die omheining motorvoertuigen binnen te laten;
3° als de houder definitief buiten dienst gesteld wordt, is de exploitant verplicht de houder te verwijderen, of de nodige maatregelen te nemen om te voorkomen dat gas in de houder aanwezig blijft en er voor te zorgen dat de stabiliteit van de houder gewaarborgd blijft;
4° lpg-stations die na 1 juli 2014 vergund zijn, voldoen wat de bouw van het station betreft onmiddellijk aan de voorwaarden, vermeld in bijlage 5.16.6.2;
5° de lpg-stations die voor 1 juli 2014 vergund zijn, voldoen aan de voorwaarden vermeld in bijlage 5.16.6.2, tegen uiterlijk 1 januari 2019;
6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling.
```

### flemish-vlarem-ii-1995 p-efef336957444a5005b069c4 (context by lk-dac55956-7e3c-4dc6-b159-b7838e6bf91e)

```text
ART. 5.16.4.4.2. (vanaf 2019-10-01)
Vulplaats
```

### flemish-vlarem-ii-1995 p-4aeaca627ce4744b4b4277bc (context by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
ART. 5.6.1.1.13. (vanaf 2015-06-01)
Met behoud van de toepassing van dit hoofdstuk, gebeurt het transport, de plaatsing en de aansluiting van houders volgens de geldende Belgische of Europese normen.
```

### flemish-vlarem-ii-1995 p-da569a922f88b1773fe8e3f6 (cited by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
ART. 5.6.1.2.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-d825012be23839c412b939f0 (context by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
§1. De vereiste maatregelen worden getroffen om de houders maximaal tegen mechanische beschadiging en corrosie te beschermen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-8790b82c208fcbcf94ab877b (context by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
§2. De afstand tussen de houder en de grenzen van de percelen van derden bedraagt ten minste drie meter. De afstand tussen de houder en de kelderruimte van eigen bedrijfsgebouwen, bedraagt ten minste twee meter. De afstand tussen de houder en de muur van eigen bedrijfsgebouwen bedraagt ten minste 0,75 meter. De onderlinge afstand tussen de houders bedraagt ten minste 0,5 meter.
De afstand tussen de houder voor brandbare vloeistoffen die geen deel uitmaken van een verdeelinstallatie, en de grenzen van de percelen van derden bedraagt ten minste 1 meter.
```

### flemish-vlarem-ii-1995 p-79f175108f9c193f6e2fa49d (cited by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
§3. Bij gevaar voor overstroming of hoge waterstand worden de nodige voorzieningen aangebracht om te beletten dat de ledige houders zouden worden opgelicht.
```

### flemish-vlarem-ii-1995 p-5aa6d5319b61d86b85815926 (context by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
ART. 5.6.1.2.3. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0, lk-e417e5d1-3fb5-4148-aefe-d66473548a05, lk-e460f98a-b51e-4912-bf86-d08ea661c13b, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0, lk-e417e5d1-3fb5-4148-aefe-d66473548a05, lk-e460f98a-b51e-4912-bf86-d08ea661c13b, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0, lk-e417e5d1-3fb5-4148-aefe-d66473548a05, lk-e460f98a-b51e-4912-bf86-d08ea661c13b, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
-« muziek » : alle vormen van muziekemissie, elektronisch versterkt en voortkomend uit blijvende of tijdelijke geluidsbronnen;
- « muziekactiviteit » : elke activiteit, al dan niet ingedeeld, waarbij muziek wordt geproduceerd;
- « bijzondere gelegenheid » : zoals kermis, carnaval, muziekfestival, fuif, schoolfeest, jaarfeest van een vereniging, huwelijksfeest, jubileumviering en andere bijzondere feesten en festiviteiten;
-"drempelwaarde": waarde van Lden of Lnight, en waar passend Lday en Levening, als bepaald door de Vlaamse Regering, bij overschrijding waarvan de bevoegde instanties beperkingsmaatregelen in overweging nemen of opleggen; de drempelwaarden kunnen verschillend zijn voor verschillende typen lawaai (lawaai door weg-, spoorweg- of luchtverkeer, industrielawaai enz.), verschillende omgevingen en verschillende gevoeligheden van bevolkingsgroepen voor lawaai; zij kunnen ook verschillend zijn voor bestaande en nieuwe situaties (bij verandering van de situatie wat de geluidsbron of het omgevingsgebruik betreft);
Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen, ingedeeld volgens rubriek 16.3.1 (afdeling 4.5.7)
1° laad- en losverrichtingen : de verrichtingen die bestaan uit het laden en lossen van goederen én het manoeuvreren van de vrachtwagen om de inrichtingen, vermeld in artikel 4.5.7.0.1, te bevoorraden;
2° het laden en lossen van goederen : het laden en lossen van goederen uit een geparkeerde vrachtwagen aan de bedrijfseigen laad- en losplaats, inclusief de handelingen die dit mogelijk moeten maken, zoals het openen en sluiten van deuren en poorten. Pauzes en andere onderbrekingen worden hierbij niet omvat;
3° manoeuvreren van de vrachtwagen : de bewegingen en manoeuvres van de vrachtwagen op het perceel of de percelen, gebruikt door de inrichting, met als doel de bedrijfseigen laad- en losplaats te bereiken om goederen te laden en te lossen of het terrein na het laden en lossen van goederen aan de laad- en losplaats te verlaten, inclusief het stilleggen en het opstarten van de motor en het stationair draaien van de motor in afwachting van de uitvoering van bewegingen en manoeuvres;
4° dagrand :
a) ochtenddagrand : de periode van 6 tot 7 uur;
b) avonddagrand : de periode van 19 tot 23 uur;
5° een inpandige laad- en losplaats : een laad- en losplaats in een afgesloten gebouw, waarbij de volledige vrachtwagen in dat gebouw geparkeerd wordt en waarbij goederen alleen geladen en gelost worden als de toegangspoorten van het gebouw gesloten zijn;
6° een overdekte laad- en losplaats : een laad- en losplaats met een overkapping die altijd minstens de volledige laadruimte van de vrachtwagen overdekt;
7° een laad- en losplaats in open lucht : een laad- en losplaats die geen overdekte of inpandige laad- en losplaats is;
8° laad- en losverrichtingen met geluidsarm materieel : de laad- en losverrichtingen waarbij materiaal gebruikt wordt overeenkomstig de criteria, vermeld in bijlage 4.5.7.4;
9° één belevering : de uitvoering van laad- en losverrichtingen waarbij één vrachtwagen de inrichting bevoorraadt met één lading van goederen;
10° de dichtstbijzijnde woningen : de woningen waar ter hoogte van de ramen het hoogste geluidsniveau wordt verwacht ten gevolge van de laad- en losverrichtingen;
DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN
- "pathogeen micro-organisme of organisme": het geheel van menselijke, fytopathogene en zoöpathogene agentia van risiconiveau 2, 3 en 4, bedoeld in artikel 5.51.3.1, § 2, van dit besluit;
- "organismen die zich actief kunnen verspreiden": de eukaryoten die behoren tot de insecten, de ongewervelde dieren, de vissen, de vogels, de knaagdieren, de lagomorfen en de planten die kunnen bestuiven;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
- "ongeval": elk incident tijdens het ingeperkt gebruik waarbij onbedoeld een significante hoeveelheid pathogene en/ of genetisch gemodificeerde micro-organismen of organismen vrijkomt waardoor de menselijke gezondheid of het milieu onmiddellijk of op termijn in gevaar kan worden gebracht.
- "gebruiker" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- "genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO)" : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
- "technisch deskundige" : de sectie Bioveiligheid en Biotechnologie van het Wetenschappelijk Instituut voor Volksgezondheid (SBB), vermeld in artikel 4 van het samenwerkingsakkoord van 25 april 1997 tussen de Federale Staat en de Gewesten betreffende de administratieve en wetenschappelijke coördinatie inzake bioveiligheid, die conform artikel 12, § 2, van het voormelde samenwerkingsakkoord, op basis van een bevoegdheidsdelegatie de evaluatie van de bioveiligheid uitvoert;
- "bevoegde instantie" : de afdeling milieu, bevoegd voor de omgevingsvergunning.
DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)
- ALGEMENE DEFINITIES
1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;
2° CLP-verordening : verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006;
3° gevaarlijke gassen : de samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
4° gevaarlijke producten : de stoffen en mengsels, vermeld in artikel 3 van de CLP-verordening;
5° gevarencategorie : een onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse op basis van de criteria volgens de CLP-verordening;
6° gevarenklasse : de aard van het fysische, gezondheids- of milieugevaar, volgens de CLP-verordening;
7° gevarenpictogram : de grafische voorstelling die bestaat uit een symbool en andere grafische elementen, zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het gevaar in kwestie te verstrekken, volgens de CLP-verordening;
8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :
a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;
b) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;
De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;
e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;
Gevaarlijke gassen
- "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
- "gesloten opslagplaats": een opslagplaats in een gesloten lokaal of in een ruimte die voor meer dan drie vierde van de omtrek van de opslagplaats gesloten is;
- "opslagcapaciteit": het totaal waterinhoudsvermogen van de recipiënten, zowel de volle als de ledige, die maximaal opgeslagen worden zoals opgegeven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de melding;
- "stockeringszone": in de inrichting voorziene zone voor het stockeren van verplaatsbare recipiënten;
- "veiligheidsscherm (opslag van gassen in verplaatsbare recipiënten)": scherm dat tot doel heeft de opslagplaats voor een brand van buitenaf te beschermen; het gaat ofwel om een tussenmuur ofwel om één of meerdere muren van de opslagplaats of de stockeringszone.
- "inhoudsvermogen van de houders": hun waterinhoudsvermogen;
- "veiligheidsscherm (opslag van gassen in vaste houders)":
a) voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen van meer dan 3000 l: wand of muur ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficient heeft; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden;
b) Voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen tot en met 3000 l: dicht en onbrandbaar scherm; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden. “;
- “lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.
Gevaarlijke vloeistoffen en vaste stoffen en brandbare vloeistoffen
- "vlampunt": temperatuur, bepaald volgens de voorschriften van de normen NBN T 52-900, NBN t 52-110 en NBN T 52.075;
- "niet-brandbare materialen": een materiaal wordt niet-brandbaar genoemd (NBN S21-201) wanneer het geen enkel uitwendig verschijnsel van merkbare warmte-ontwikkeling vertoont tijdens een genormaliseerde proef waarbij het aan een voorgeschreven verhitting blootgesteld wordt;
- "vloeistofdicht/ondoordringbaar": met een zodanig kleine doorlatendheid ten opzichte van de te weerhouden producten dat verontreiniging van bodem, grond- en oppervlaktewater uitgesloten is;
- "inkuiping": een kuipvormige uitgevoerde vloeistofdichte constructie uit niet-brandbare materialen, die in staat is om de lekvloeistof te weerhouden; onder deze definitie valt tevens de "opvanglade" bedoeld in het besluit van de Vlaamse regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones;
- "groeve": een ondergrondse constructie in metselwerk of beton die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat, waarin houders zijn geplaatst en die in staat is om de lekvloeistof te weerhouden, derwijze opgevat dat:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (context by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0, lk-e460f98a-b51e-4912-bf86-d08ea661c13b)

```text
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
17.1.2.1. | 1° | 300 liter tot en met 1000 liter | | | | | 3
17.1.2.1. | 2° | meer dan 1000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.1. | 3° | meer dan 10.000 liter | | | | | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
17.1.2.2. | 1° | tot en met 3000 liter | | | | | 3
17.1.2.2. | 2° | van meer dan 3000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.2. | 3° | van meer dan 10.000 liter | | | | | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.1. | 1° | meer dan1 kg tot en met 100 kg | | | | | 3
17.3.1. | 2° | meer dan 100 kg tot en met 1 ton | | | | | 2 | | | | A
17.3.1. | 3° | meer dan 1 ton | | | | | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
4.3. | c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
4.3. | c) | 1° | | | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | c) | 1° | | | ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | c) | 2° | | | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | | | A
4.3. | c) | 2° | | | ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T | | | A
4.3. | c) | 3° | | | | meer dan 200 kW | | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | | | | | | | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | | | | | | | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
4.6. | a) meer dan 150 kg organisch oplosmiddel per uur | | | | | | | 1 | G,M,T,X | A | M1 | B,S
4.6. | b) meer dan 200 ton per jaar | | | | | | | 1 | G,M,T,X | A | M1 | B,S
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | | | | | | | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | | | | | | | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
5.3. | 1° | a) | | meer dan 0,5 ton tot en met 1 ton | | | | 3
5.3. | | b) | | meer dan 1 ton tot en met 2 ton | | | | 3 | | | | A
5.3. | 2° | meer dan 2 ton | | | | | | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | | | | | | | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
6.1. | 1° | a) | | | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | | | 3 | | | | O
6.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3 | | | | O
6.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 2 | T | | | A
6.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | T | | | A
6.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 1 | T | B | M2 | A
6.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
6.2. | 1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
6.2. | 1° | a) | | | maximaal 2,5 ha | | | 2 | | | | O
6.2. | 1° | b) | | | meer dan 2,5 ha | | | 1 | | B | M2 | A
6.2. | 2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
6.2. | 2° | a) | | | maximaal 10 ha | | | 2 | | | | O
6.2. | 2° | b) | | | meer dan 10 ha | | | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3
| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (context by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3
6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
7.1. | 1° | tot en met 1000 ton | | | | | | 3 | | | | B
7.1. | 2° | van meer dan 1000 ton tot en met 10.000 ton | | | | | | 2 | G | | | B
7.1. | 3° | van meer dan 10.000 ton | | | | | | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
7.11. | 1° | organisch-chemische producten, zoals:
```

### flemish-vlarem-ii-1995 p-dd548b7f4e9e67fabc22086b (context by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
ART. 5.6.1.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.6.1.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of in een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-76b9ca247a2b39a0f7d2e1a3 (cited by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
ART. 5.6.1.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-2caa81e28b60f75ad2e528ad (cited by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-27cbe38b26c94a6b48b436d4 (cited by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-e58056b7286e2a3a785795fe (context by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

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

### flemish-vlarem-ii-1995 p-42198dc15b86f54f16453870 (cited by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0, lk-dfeaef05-5642-4ae3-be88-38ac3f336bb4, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-f8b411ef5992fafcf2d2afc2 (cited by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0, lk-dfeaef05-5642-4ae3-be88-38ac3f336bb4, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
ART. 5.6.1.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f246dbecdaaa85efcb04bbb9 (cited by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0, lk-dfeaef05-5642-4ae3-be88-38ac3f336bb4, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing.
Het algemeen onderzoek als vermeld in artikel 5.6.1.2.8, §2 wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.2.8. en 5.6.1.2.9.
```

### flemish-vlarem-ii-1995 p-f9634dd5049db60a734833dd (cited by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0, lk-dfeaef05-5642-4ae3-be88-38ac3f336bb4, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§2. De houders, vermeld in paragraaf 1, zijn uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan subafdeling 5.6.1.2.
```

### flemish-vlarem-ii-1995 p-71769b721271d454f9ad3a02 (context by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
ART. 5.53.1.3. (vanaf )
De exploitant neemt alle voorzorgen teneinde schade aan onroerende goederen binnen de invloedsstraal van een grondwaterwinning te vermijden. Indien door het onttrekken van het grondwater zet-tingsgevoelige gronden, inzonderheid veen en turf, ontwaterd kunnen worden, laat hij op zijn kosten voor de ingebruikname van de grondwaterwinning een plaatsbeschrijving uitvoeren van al de constructies gelegen in zettingsgevoelige gronden die door ontwatering een gevaar zijn voor de stabiliteit van deze constructies binnen de invloedszone. Op deze constructies worden zettingsbakens aangebracht en genivelleerd ten opzichte van een referentiepunt buiten de invloedszone. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-28087a67bb3a6c2f77d3d958 (cited by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
ART. 5.53.2.1. (vanaf )
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voor-komen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-e3e9f070588e63ce582bb01d (context by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
ART. 5.53.4.3. (vanaf )
In het geval van afgesloten watervoerende lagen mag het grondwaterpeil in een centraal aangelegde peilput of bij ontstentenis daarvan in elke grondwaterwinningsput van de grondwaterwinning niet dalen beneden een door de vergunningverlenende overheid bepaald peil (in meters onder het maaiveld). De ver-gunningverlenende overheid kan de plaatsing van een contactelektrode in een centraal aangelegde peilput of bij ontstentenis daarvan in elke grondwaterwinningsput die de winning stillegt wanneer dit peil bereikt wordt, opleggen. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-428476a844aaeede9f702335 (context by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
ART. 5.53.1.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-c72543cbe603ddb9a990141e (cited by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-68bbf34722ac16e9d3759fd5 (context by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
§ 2....
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (cited by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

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

### flemish-vlarem-ii-1995 p-e5105981344cd985ee9aa7db (context by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
§ 1. Deze afdeling is alleen van toepassing op activiteiten die in de eerste klasse ingedeeld zijn van rubriek 53.5.2°, c), 53.6, 53.7, 53.8 en 53.12.
```

### flemish-vlarem-ii-1995 p-add271578a63200e28dfba34 (cited by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
§ 2. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de aanleg van de volgende peilputten verplicht:
1° voor grondwaterwinningen uitsluitend uit freatische watervoerende lagen:
a) voor de schijf van 30001 m³ tot 1 miljoen m³ per jaar vergund debiet: één peilput per begonnen eenheid van 200.000 m³ per jaar vergund debiet;
b) voor de schijf van 1 miljoen of meer m³ per jaar vergund debiet: één peilput per begonnen eenheid van 500.000 m³ per jaar vergund debiet;
2° voor grondwaterwinningen uitsluitend uit afgesloten watervoerende lagen:
a) voor de schijf van 30.001 m³ tot 500.000 m³ per jaar vergund debiet: één peilput;
b) voor de schijf van 500.000 of meer m³ per jaar vergund debiet: één peilput per begonnen eenheid van 500.000 m³ per jaar vergund debiet met een maximum van drie peilputten;
3° voor grondwaterwinningen zowel uit freatische als uit afgesloten watervoerende lagen:
a) voor zowel de freatische watervoerende laag als de afgesloten watervoerende lagen wordt met toepassing van punt 1° en 2° het aantal peilputten vastgelegd;
b) onafhankelijk van het aantal peilputten dat met toepassing van punt a) verkregen wordt, moet er minimaal één peilput zijn met filters in de diepste watervoerende laag waaruit grondwater gewonnen wordt en alle bovenliggende watervoerende lagen;
4° voor grondwaterwinningen uit verschillende afgesloten watervoerende lagen:
a) voor elk van de afgesloten watervoerende lagen afzonderlijk worden met toepassing van punt 2° het aantal peilputten vastgelegd;
b) onafhankelijk van het aantal peilputten dat met toepassing van punt a) verkregen wordt, moet er minimaal één peilput zijn met filters in de diepste watervoerende laag waaruit grondwater gewonnen wordt en alle bovenliggende watervoerende lagen.
De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2. Elke peilput wordt voorzien van peilbuizen met filters in de watervoerende laag waaruit grondwater gewonnen wordt en in alle daarboven gelegen watervoerende lagen. Als de peilbuizen in meerdere peilputten worden geïnstalleerd, worden de gesplitste peilputten maar als één peilput beschouwd bij het bepalen van het aantal peilputten. De ligging van de peilputten moet in overleg met een MER-deskundige in de discipline water, deeldomein geohydrologie als vermeld in artikel 6, 1°, d), 4), van het VLAREL, zo worden bepaald dat de afpompingskegel van de waterwinning in de aangesproken watervoerende laag en de invloed in de bovenliggende watervoerende lagen door meting bepaald kan worden. De diameter van de peilbuis in de watervoerende laag waaruit water gewonnen wordt, moet ook het nemen van waterstalen mogelijk maken.
```

### flemish-vlarem-ii-1995 p-937b9f0f68830b2270d5dd03 (context by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
ART. 5.53.4.7. (vanaf 2024-10-06)
De exploitant van een grondwaterwinning, waarvan het vergunde volume meer dan 30.000 m³ per jaar bedraagt, deelt elk jaar op elektronische wijze de resultaten van het voorgaande kalenderjaar mee van de gewonnen volumes grondwater per watervoerende laag, de analyses van het grondwater en de peilmetingen. De exploitant doet die mededeling conform de bepalingen van het besluit van de Vlaamse Regering van 2 april 2004 betreffende het integrale milieujaarverslag. Voor grondwaterwinningen voor openbare watervoorziening kunnen de resultaten, in afwijking van de modelformulieren, vermeld in het voormelde besluit, elektronisch worden bezorgd aan de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering, op een wijze die die entiteit vaststelt.
```

### flemish-vlarem-ii-1995 p-a8b6ecdf5bb49eccf7dff64f (context by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
ART. 5.53.6.2.5. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-464746ec4d83dd7210468eb0 (cited by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
§1. In afwijking van artikel 5.53.4.1, §2, en artikel 5.53.4.2 is voor de grondwaterwinningen, vermeld in rubriek 53.6, 3°, van de indelingslijst, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, de aanleg van de volgende peilputten verplicht:
1° voor de schijf van 100.001 m³ tot en met 500.000 m³ per jaar vergund debiet: één peilput;
2° voor de schijf van meer dan 500.000 m³ per jaar vergund debiet: één peilput per begonnen eenheid van 500.000 m³ per jaar vergund debiet met een maximum van drie peilputten.
De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2. Elke peilput wordt voorzien van peilbuizen met filters in de watervoerende laag waaruit grondwater gewonnen wordt en in alle watervoerende lagen die daarboven liggen. Als de peilbuizen in verschillende peilputten worden geïnstalleerd, worden de gesplitste peilputten maar als één peilput beschouwd bij het bepalen van het aantal peilputten. De ligging van de peilputten moet in overleg met een MER-deskundige in de discipline water, deeldomein geohydrologie, als vermeld in artikel 6, 1°, d), 4), van het VLAREL, zo worden bepaald dat minstens in één peilput de thermische interferentie van het geothermiesysteem door meting bepaald kan worden. Bij meerdere peilputten wordt de ligging van de bijkomende peilputten zo bepaald dat ofwel de thermische interferentie van het geothermiesysteem door meting bepaald kan worden ofwel de afpompingskegel van de waterwinning in de aangesproken watervoerende laag en de invloed in de bovenliggende watervoerende lagen door meting bepaald kunnen worden. De diameter van de peilbuis in de watervoerende laag waaruit water gewonnen wordt, moet ook het nemen van waterstalen mogelijk maken.
Voor de grondwaterwinningen, vermeld in rubriek 53.6, 3°, van de indelingslijst, die aangelegd zijn voor 1 juli 2025, worden peilputten die aangelegd zijn in overeenstemming met artikel 5.53.4.1, §2, ook aanvaard.
```

### flemish-vlarem-ii-1995 p-026bb255a560453825cf219a (context by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
§2. In afwijking van artikel 5.53.4.1, §2, en artikel 5.53.4.2 is, voor de grondwaterwinningen, vermeld in rubriek 53.6, 4°, van de indelingslijst, de aanleg van peilputten niet verplicht.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-76d00d45014823a3166ae1f0 (context by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
5.51.2.2.
5.51.2.2. (01/08/2006 - ...)
Afdeling 5.51.3. [Risicoanalyse. Inperkings- en andere beschermingsmaatregelen (verv. B.V.R. 6 februari 2004, art. 9)]
5.51.3.1.
5.51.3.1. (... - ...)
Afdeling 5.51.4 [Verplichtingen van de gebruiker en toezicht (verv. B.V.R. 6 februari 2004, art. 9)]
5.51.4.1.
5.51.4.1. (20/09/2013 - ...)
5.51.4.2.
5.51.4.2. (23/02/2017 - ...)
5.51.4.3.
5.51.4.3. (... - ...)
Afdeling 5.51.5. [Ongevallen]
5.51.5.1.
5.51.5.1. (20/09/2013 - ...)
Afdeling 5.51.6. [Bijlagen]
5.51.6.1.
5.51.6.1. (... - ...)
HOOFDSTUK 5.52. [LOZINGEN IN GRONDWATER]
5.52.0.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e1549afe69e01a3c7a3eb9b9 (cited by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
5.52.0.1. (... - ...)
[HOOFDSTUK 5.53. WINNING VAN GRONDWATER]
[Afdeling 5.53.1. Algemene bepalingen]
5.53.1.1.
5.53.1.1. (26/11/2022 - ...)
5.53.1.2.
5.53.1.2. (06/10/2024 - ...)
5.53.1.3.
5.53.1.3. (... - ...)
5.53.1.4.
5.53.1.4. (31/03/2012 - ...)
[Afdeling 5.53.2. Algemene voorwaarden (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.2.1.
5.53.2.1. (... - ...)
5.53.2.2.
5.53.2.2. (06/10/2024 - ...)
5.53.2.3.
5.53.2.3. (04/10/2014 - ...)
[Afdeling 5.53.3. Meetinrichtingen voor het opgepompte grondwater (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.3.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cf4220667155f539c1545c86 (context by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
5.53.3.1. (26/11/2022 - ...)
5.53.3.2.
5.53.3.2. (06/10/2024 - ...)
5.53.3.3.
5.53.3.3. (06/10/2024 - ...)
[Afdeling 5.53.4. Grondwaterwinningen waarvan het vergunde volume meer dan 30.000 kubieke meter per jaar bedraagt (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.4.1.
5.53.4.1. (08/04/2025 - ...)
5.53.4.2.
5.53.4.2. (23/02/2017 - ...)
5.53.4.3.
5.53.4.3. (... - ...)
5.53.4.4.
5.53.4.4. (... - ...)
5.53.4.5.
5.53.4.5. (23/02/2017 - ...)
5.53.4.6.
5.53.4.6. (01/10/2019 - ...)
5.53.4.7.
5.53.4.7. (06/10/2024 - ...)
```

### flemish-vlarem-ii-1995 p-231bb9ab807d78c21f35c16c (context by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
§ 2. De voorwaarden uit lopende vergunningen die strenger zijn dan de voorschriften van dit besluit blijven onverminderd van kracht voor de duur van de lopende vergunning. De bevoegde vergunningverlenende overheid kan deze bestaande voorwaarden evenwel wijzigen, ondermeer door ze op verzoek van de exploitant aan te passen aan de voorwaarden van dit besluit.
```

### flemish-vlarem-ii-1995 p-5b539a484b5d330c5db0b562 (cited by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
§ 3. Zijn (bepaalde) voorwaarden uit lopende vergunningen minder streng dan de voorschriften van dit besluit, dan dienen de strengere voorschriften van dit besluit, en de eventuele bijkomende voorschriften ervan, nageleefd met ingang van 1 januari 1996 behalve voor de hierna bepaalde voorschriften, die van toepassing zijn vanaf:
a) ...
b) 1 januari 1999 voor de door dit besluit voor nieuwe inrichtingen voorgeschreven emissie- of constructienormen, andere dan onder a vermelde, wanneer geen specifieke regelingen voor bestaande inrichtingen zijn vastgesteld;
c) 1 januari 1997 voor de door dit besluit voor bestaande inrichtingen voorgeschreven specifieke emissiegrenswaarden; deze voor bestaande inrichtingen geldende normen blijven van toepassing, tot de desbetreffende inrichting door een nieuwe wordt vervangen, ongeacht eventuele tussentijdse hernieuwing van de vergunning maar onverminderd de bevoegdheid van de vergunningverlenende overheid om de vergunningsvoorwaarden te wijzigen.
(In afwijking van artikel 3.2.1.2, § 3, en tenzij anders vermeld in de desbetreffende bepalingen moeten bestaande inrichtingen aan de strengere en bijkomende voorschriften die door het B.V.R. 19 januari 1999 aan dit besluit worden toegevoegd, voldoen:
1° vanaf 1 januari 2003 voor de strengere of bijkomende voorschriften die emissie- of constructienormen betreffen;
2° vanaf 1 januari 2000 voor de strengere of bijkomende voorschriften die geen emissie- of constructienormen betreffen;
zie: B.V.R. 19 januari 1999, art. 301, B.S., 31 maart 1999)
```

### flemish-vlarem-ii-1995 p-998d2c6ee921c6e952179e6c (context by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
§ 4. In afwijking op de voorgaande paragrafen worden alle bepalingen in de lopende vergunningen met betrekking tot emissiejaarverslagen, meetstrategieen en meetfrequenties onmiddellijk vervangen door de bepalingen van dit besluit.
```

### flemish-vlarem-ii-1995 p-3891b22d79b716bd4e93370d (cited by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
ART. 6.9.0.1. (vanaf 2010-03-05)
Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen.
```

### flemish-vlarem-ii-1995 p-06e50ffb12389ad913b211ba (cited by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
ART. 6.9.1.2. (vanaf 2010-03-05)
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht.
BIJLAGE 4.2.5.2.(deel 2) (vanaf 2010-03-05)
Pesticiden
Organochloorpesticiden (OCP)
α-hexachloorcyclohexaan (alpha-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-hexachloorcyclohexaan (ss-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
γ-hexachloorcyclohexaan (gamma-HCH, lindaan) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
δ-hexachloorcyclohexaan (delta-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
aldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
isodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
dieldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endrin | 1000 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
telodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
hexachloorbenzeen (HCB) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloor | 500 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloorepoxide | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
α-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endosulfansulfaat | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
```

### flemish-vlarem-ii-1995 p-50a3b23eef18fac2d3379951 (context by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
trans-chloordaan | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
cis-chloordaan | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
o,p'-DDD | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
o,p'-DDT | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
o,p'-DDE | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
p,p'-DDD | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
p,p'-DDT | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
p,p'-DDE | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
2,3,5,6-tetrachloornitrobenzeen (tecnazene) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
pentachloornitrobenzeen (quintozene) | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
methoxychlor | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
Organofosforpesticiden (OPP)
azinfos-ethyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
azinfos-methyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
bromophos | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
bromophos-ethyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
chlorfenvinphos | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
chlorpyrifos | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
chlorpyrifos-methyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
diazinon | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
```

### flemish-vlarem-ii-1995 p-e3b915f8b49a954309af79ea (context by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
§ 7. Ventilatie- en andere openingen zijn voorzien van roos­ters en/of vliegengaas.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-b9dbddf4eef21b1827f6c1d6 (context by lk-df018c77-af11-41cb-8d6b-fc47c68560c7)

```text
53.6. | 2° | | | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m³/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
| 3° | | | met een opgepompt debiet van meer dan 100.000 m³/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | | | | 1 | W | N
| 4° | | | met een diepte van 500 m of meer ten opzichte van het maaiveld. | | | | 1 | W, N | N
53.7. | andere boringen van grondwaterwinningsputten en grondwaterwinning voor de openbare watervoorziening dan de boringen, vermeld in subrubriek 53.1 | | | | | | | 1 | W | N
53.8. | andere boringen van grondwaterwinningsputten en grondwaterwinning dan de boringen, vermeld in rubriek 53.1 tot en met 53.7 en 53.12, waarvan
53.8. | 1° | | | het totaal opgepompte debiet kleiner is dan of gelijk is aan 5000 m³ per jaar en
53.8. | 1° | | | a) alle putten een diepte hebben die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | | | | 3
53.8. | 1° | | | b) minimaal één put een diepte heeft die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | | | | 2 | T, W | N
53.8. | | | | c) het grondwater uitsluitend met een hand-, voet- of neuspomp wordt gewonnen, en die gelegen zijn binnen beschermingszone type III | | | | 3
53.8. | 2° | | | het totaal opgepompte debiet groter is dan 5000 m³ per jaar en kleiner is dan of gelijk is aan 30.000 m³ per jaar | | | | 2 | T, W | N
53.8. | 3° | | | het totaal opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | T, W | N
53.9. | [...]
53.10. | ...
53.11. | werken voor het onttrekken van grondwater: Er kan overlapping zijn met een of meer subrubrieken van rubriek 53.
53.11. | 1° | | | | onttrekken van grondwater, met inbegrip van het weer in de ondergrond brengen van grondwater, met een netto onttrokken debiet van 2500 m³ per dag of meer, andere dan die welke ingedeeld zijn in rubriek 53.11, 2° | | | 1 | W | N
53.11. | 2° | | | | onttrekken van grondwater met een debiet van 1000 m3 per dag of meer als de activiteit gelegen is in of een aanzienlijke invloed kan hebben op een gebied, zoals aangeduid ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen ter bescherming van de kustduinen, of als de activiteit een betekenisvolle aantasting van de natuurlijke kenmerken van een speciale beschermingszone kan veroorzaken | | | 1 | W | N
53.12. | boren van grondwaterwinningsputten en grondwaterwinning met inbegrip van terugpompingen van belucht grondwater in dezelfde freatische watervoerende laag voor ondergrondse beluchting, waarbij:
53.12. | 1° | | | het totale netto opgepompte debiet kleiner is dan of gelijk is aan 30.000 m³ per jaar | | | | 2 | W | N
53.12. | 2° | | | het totale netto opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | W | N
54. | kunstmatig aanvullen van grondwater (op een andere wijze dan de wijzen, vermeld in rubriek 52, 53.1, 53.2, 53.5, 53.6, 53.12 en 64)
```

### flemish-vlarem-ii-1995 p-a611b130a66a7e094d9c46a2 (context by lk-dfeaef05-5642-4ae3-be88-38ac3f336bb4, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§5. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.6.1.2.11, §1, tweede lid.
```

### flemish-vlarem-ii-1995 p-4104a89df2d3248d5a143b8f (cited by lk-dfeaef05-5642-4ae3-be88-38ac3f336bb4, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§6. Voor ondergrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of 17.3 van de indelingslijst zoals deze van toepassing was vóór 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4, en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden, dezelfde overgangsbepalingen als voor de houders, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-841cbaf349996066f6f0d3a1 (context by lk-dfeaef05-5642-4ae3-be88-38ac3f336bb4, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
ART. 5.6.1.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-d0b761213e52dbe9459354ca (context by lk-dfeaef05-5642-4ae3-be88-38ac3f336bb4)

```text
§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden, wordt de installatie onderworpen aan een beperkt onderzoek. Dat beperkte onderzoek omvat de volgende elementen als die relevant zijn:
1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;
2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling;
3° de controle op de aanwezigheid van water en slib in de enkelwandige houder voor vloeibare brandstoffen (bijlage 5.17.4),voor zover mogelijk en zonder dat de houder daarvoor dient blootgelegd. Bij materiële onmogelijkheid deze controle uit te voeren, wordt een dichtheidsbeproeving, conform artikel 5.6.1.2.8, §2, 5°, uitgevoerd;
4° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder (bijlage 5.17.4);
5° een onderzoek van de staat van de uitwendige zichtbare delen van de houder, de afsluiters, leidingen, pompen, en andere;
6° de controle op de doeltreffendheid van de eventuele aanwezige kathodische bescherming of corrosiemonitoring;
7° de controle op de doeltreffendheid en de goede werking van het lekdetectiesysteem;
8° een dichtheidsbeproeving conform punt 5° van paragraaf 2 van dit artikel op de houders, vermeld in artikel 5.6.1.2.11, §5.
9° een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider.
```

### flemish-vlarem-ii-1995 p-a212a2242eb578072d9cc995 (cited by lk-dfeaef05-5642-4ae3-be88-38ac3f336bb4)

```text
§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen.
In afwijking van het eerste lid wordt de installatie onderworpen aan een algemeen onderzoek tijdens de kortste van de volgende de periodes voor alle houders die gebouwd zijn vanaf 1 januari 2025:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen;
3° ten minste om een periode van 50% van de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Het algemene onderzoek, vermeld in het eerste en tweede lid, omvat al de volgende elementen:
1° het beperkte onderzoek, vermeld in paragraaf 1;
2° de staat van de binnenwand bij een vastgestelde belangrijke aanwezigheid van water of slib. Als een inwendige inspectie vereist is, wordt de houder inwendig gereinigd. Als dat technisch mogelijk is, worden de binnenwand en de inwendige delen van de houder onderzocht en wordt, waar dat nodig is, een niet-destructief onderzoek uitgevoerd om de wanddikte van de houder te bepalen;
3° de staat van de buitenbekleding, als dat technisch mogelijk is en zonder dat de houder daarvoor moet worden blootgelegd;
4° in geval van de situatie, vermeld in artikel 5.6.1.2.4, §3, de detectie van eventueel optredende corrosie aan de hand van een potentiaalmeting en een meting van de corrosiviteit van de aanpalende bodem;
5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders en niet toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar niet-dichte tanks of waarbij de kwaliteitstoestand en de resterende minimale levensduur bepaald worden, uitgevoerd conform een code van goede praktijk en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning;
6° als de dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders niet toelaat de kwaliteitstoestand en de resterende minimale levensduur van de houder in te schatten, de toepassing van een bijkomende controlemethode die wel de kwaliteitstoestand en de resterende minimale levensduur van de houder bepaalt. Voor ondergrondse, dubbelwandige houders wordt ook een controlemethode toegepast die de kwaliteit en de resterende minimale levensduur van de houder bepaalt. De voormelde controlemethode dient te zijn aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-b6ab68ec5b9a37883d709caf (context by lk-dfeaef05-5642-4ae3-be88-38ac3f336bb4)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.6.1.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder is verstreken. De voormelde levensduur wordt bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.6.1.2.13.
```

### flemish-vlarem-ii-1995 p-8d0ffaeaf86966438f146ba1 (context by lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
§ 6. Boven de vulpost bestaat er geen enkele verdieping. Het dak van het vullokaal bestaat uit lichte materialen.
```

### flemish-vlarem-ii-1995 p-34e0627868d6a6683164dae7 (cited by lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
§ 7. Indien de vulpost in een lokaal is ingericht dan dient dit lokaal doelmatig verlucht. In geval van natuurlijke ver-luchting zijn tegen de grond, in de open lucht uitmondende openingen aangebracht.
In geval van gedwongen verluchting mogen de vuloperaties slechts uitgevoerd worden wanneer het mechanisch verluchtingssysteem in werking is.
```

### flemish-vlarem-ii-1995 p-e0bc58555fbbb6bf7b895d74 (context by lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
§ 8. De vulpost mag voor geen ander doel gebruikt worden. Alleen de voor de goede werking van de installatie onont-beerlijke verrichtingen zijn er toegelaten.
```

### flemish-vlarem-ii-1995 p-7154dd605119aa7d0498048c (context by lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
[Subafdeling 5.16.2.2. Productie van biogas door vergisting (ing. BVR 16 mei 2014, art. 206, I: 4 oktober 2014)]
5.16.2.2.1.
5.16.2.2.1. (04/10/2014 - ...)
5.16.2.2.2.
5.16.2.2.2. (23/02/2017 - ...)
5.16.2.2.3.
5.16.2.2.3. (04/10/2014 - ...)
5.16.2.2.4.
5.16.2.2.4. (04/10/2014 - ...)
5.16.2.2.5.
5.16.2.2.5. (23/02/2017 - ...)
5.16.2.2.6.
5.16.2.2.6. (23/02/2017 - ...)
5.16.2.2.7.
5.16.2.2.7. (15/10/2020 - ...)
Afdeling 5.16.3. Installaties voor het fysisch behandelen van gassen
5.16.3.1.
5.16.3.1. (... - ...)
5.16.3.2.
5.16.3.2. (05/09/2016 - ...)
```

### flemish-vlarem-ii-1995 p-522dacacc5141a0894b839f1 (cited by lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
5.16.3.3.
5.16.3.3. (01/01/2026 - ...)
5.16.3.4.
5.16.3.4. (26/11/2022 - ...)
Afdeling 5.16.4. [Niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg(verv. BVR 16 mei 2014, art. 210, I: 4 oktober 2014)]
Subafdeling 5.16.4.1. Algemene bepalingen
5.16.4.1.1.
5.16.4.1.1. (... - ...)
5.16.4.1.2.
5.16.4.1.2. (31/03/2012 - ...)
5.16.4.1.3.
5.16.4.1.3. (23/02/2017 - ...)
Subafdeling 5.16.4.2. Verplaatsbare recipiënten
5.16.4.2.1.
5.16.4.2.1. (... - ...)
5.16.4.2.2.
5.16.4.2.2. (01/06/2015 - ...)
Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]
5.16.4.3.1.
5.16.4.3.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-bff240903245902c40108b56 (cited by lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
5.16.4.3.2.
5.16.4.3.2. (... - ...)
5.16.4.3.3.
5.16.4.3.3. (... - ...)
5.16.4.3.4.
5.16.4.3.4. (... - ...)
5.16.4.3.5.
5.16.4.3.5. (01/10/2019 - ...)
5.16.4.3.6.
5.16.4.3.6. (04/10/2014 - ...)
5.16.4.3.7.
5.16.4.3.7. (... - ...)
[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]
5.16.4.4.0.
5.16.4.4.0. (01/10/2019 - ...)
5.16.4.4.1.
5.16.4.4.1. (04/10/2014 - ...)
5.16.4.4.2.
5.16.4.4.2. (01/10/2019 - ...)
5.16.4.4.3.
```

### flemish-vlarem-ii-1995 p-637a1a9ef5859b06378deeb3 (context by lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
5.16.4.4.3. (01/10/2019 - ...)
5.16.4.4.4.
5.16.4.4.4. (01/10/2019 - ...)
5.16.4.4.5.
5.16.4.4.5. (01/10/2019 - ...)
5.16.4.4.6.
5.16.4.4.6. (20/09/2013 - ...)
5.16.4.4.7.
5.16.4.4.7. (... - ...)
5.16.4.4.7. (01/10/2019 - ...)
5.16.4.4.8.
5.16.4.4.8. (01/10/2019 - ...)
5.16.4.4.9.
5.16.4.4.9. (01/10/2019 - ...)
5.16.4.4.10.
5.16.4.4.10. (01/10/2019 - ...)
5.16.4.4.11.
5.16.4.4.11. (01/10/2019 - ...)
5.16.4.4.12.
5.16.4.4.12. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-1bf5e024841236a2a25747f7 (cited by lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn.
```

### flemish-vlarem-ii-1995 p-454f1418c0b7bd43c8494a72 (cited by lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost.
```

### flemish-vlarem-ii-1995 p-e2901c5de158e68d05139612 (cited by lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
§ 3. Indien de vulinstallatie is ondergebracht onder een afdak, al of niet met een muur aan een enkele zijde, dan wordt deze vulinstallatie beschouwd als een vulpost in open lucht.
```

### flemish-vlarem-ii-1995 p-ea26e5b91cc1b5abae5f619b (cited by lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
§ 4. De plaatsen voor het ontgassen van de recipinten en andere bijzondere werken waardoor gassen kunnen vrijkomen, vergroot met een veiligheidszone van 3 m breedte, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.
In geval deze werken in een lokaal worden uitgevoerd dan is het geheel van het lokaal aan dezelfde voorwaarden onder-worpen als de vulposten.
```

### flemish-vlarem-ii-1995 p-10aaa2c61c4bdef3aaa03ef6 (cited by lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
§ 5. De plaatsen waar de pompen, compressoren, verschillende toestellen en onderdelen zijn opgesteld, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.
In geval deze elementen in een lokaal zijn ingericht, dan is het geheel van het lokaal aan dezelfde voorwaarden onderworpen als de vulposten.
Indien deze elementen in open lucht zijn opgesteld, dan zijn deze voorschriften van toepassing in de ruimte begrensd door het geheel van punten gelegen op 1,50 m van deze elementen en van ieder punt waar een ontsnapping van gas te vrezen is.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-054c6bfc59de173dcc4aaa1d (context by lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
5.16.4.4.2. (01/10/2019 - ...)
5.16.4.4.3.
5.16.4.4.3. (01/10/2019 - ...)
5.16.4.4.4.
5.16.4.4.4. (01/10/2019 - ...)
5.16.4.4.5.
5.16.4.4.5. (01/10/2019 - ...)
5.16.4.4.6.
5.16.4.4.6. (20/09/2013 - ...)
5.16.4.4.7.
5.16.4.4.7. (... - ...)
5.16.4.4.7. (01/10/2019 - ...)
5.16.4.4.8.
5.16.4.4.8. (01/10/2019 - ...)
5.16.4.4.9.
5.16.4.4.9. (01/10/2019 - ...)
5.16.4.4.10.
5.16.4.4.10. (01/10/2019 - ...)
5.16.4.4.11.
5.16.4.4.11. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-3c70bc5d0260b18722a80c34 (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
§ 3. De toezichthoudende overheid wordt minimaal twee dagen vooraf op de hoogte gebracht van het aanleggen of opvullen van een vergunnings- en meldingsplichtige boring, zodat haar toezichthouders mogelijk aanwezig kunnen zijn.
```

### flemish-vlarem-ii-1995 p-81b6bad31d0cf4cf49f9650f (cited by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
ART. 5.60.2. (vanaf 2022-11-26)
Groeven, graverijen, uitgravingen of andere putten mogen geheel of gedeeltelijk opgevuld worden met niet-verontreinigde bodemmaterialen, meer bepaald bodemmaterialen die een fysische scheiding hebben ondergaan en gereinigde bodemmaterialen die voor de fysische samenstelling voldoen aan de voorwaarden, vermeld in artikel 162 van het VLAREBO-besluit van 14 december 2007. In den droge wordt er opgevuld met steekvaste bodemmaterialen.
Wat de chemische samenstelling betreft, voldoen de bodematerialen aan de waarden voor vrij gebruik van bodemmaterialen, vermeld in bijlage V van het VLAREBO-besluit van 14 december 2007.
Behalve voor de bovenste laag van 150 cm waarvoor met toepassing van het standstillbeginsel de actuele milieukwaliteit moet worden gerespecteerd, kan in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit van de waarden, vermeld in het tweede lid, afgeweken worden :
1° voor groeven, graverijen, uitgravingen of andere putten die conform hun nabestemming ingedeeld worden in bestemmingstype I, II en III, tot maximaal 80 % van de overeenstemmende bodemsaneringsnormen van het overeenkomstige bestemmingstype, vermeld in bijlage IV van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
2° voor groeven, graverijen, uitgravingen of andere putten die conform hun nabestemming ingedeeld worden in bestemmingstype IV en V, tot maximaal de waarden voor bestemmingstype III, vermeld in bijlage IV van hetzelfde besluit.
Voor elke opvulling levert de bouwheer via een studie, die een bodemsaneringsdeskundige volgens de standaardprocedure uitgevoerd heeft, het bewijs van de volgende elementen:
1° het gebruik van de bodemmaterialen als bodem heeft geen negatieve effecten op het watersysteem en kan geen bijkomende verontreiniging van het grondwater veroorzaken;
2° mogelijke blootstelling aan de verontreinigde stoffen levert geen extra risico op.
In die studie worden de milieukenmerken van de bodemmaterialen geëvalueerd afhankelijk van de milieukenmerken van de ontvangende grond.
Tevens kunnen op basis van de geologische en hy­dro­geolo­gische gegevens van de inplantingsplaats of op basis van de kwetsbaarheid van het grondwater in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit strengere waarden worden be­paald.
In functie van de plaatselijke omstandigheden en de beoogde vegetatie kan in de vergunning de bovenste laag van 150 cm waarvoor met toepassing van het standstillbeginsel de actuele milieukwaliteit moet worden gerespecteerd, tot 2 meter uitgebreid worden.
```

### flemish-vlarem-ii-1995 p-47b41c6dcc4cef7f7b796aea (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385, lk-e1c76e6c-6418-4b95-a4e4-be8e5675d508)

```text
ART 6.8.1.1. (vanaf 2022-11-26)
De volgende werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van koelinstallaties of warmtepompen als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de koeltechnicus werkt, erkend als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), van het VLAREL.
Het eerste lid is niet van toepassing, wat stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is van een certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal twee jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als koeltechnicus voor de betreffende categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is niet van toepassing op een persoon die de werkzaamheden uitvoert aan koelinstallaties of warmtepompen die gefluoreerde broeikasgassen maar geen ozonlaagafbrekende stoffen bevatten, en die voldoet aan de voorwaarde, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat.
Het eerste lid is niet van toepassing op een persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van minder dan drie kilogram, op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. De opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen.
```

### flemish-vlarebo-2007 p-219013ce0d38d0a56b7e895d (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
§ 4. Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 1, is voldaan aan de hand van een technisch verslag.
Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 2, is voldaan aan de hand van een technisch verslag en een studie van de ontvangende grond.
De reinigbaarheid, vermeld in paragraaf 2, 5°, laatste zin, en de valorisatie, vermeld in paragraaf 3, worden beoordeeld conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-190e473b2c77fe39c29bc926 (cited by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
Met behoud van de toepassing van de voorwaarden, vermeld in artikel 161, kunnen bodemmaterialen alleen als bodem worden gebruikt onder de drie volgende voorwaarden :
1° het gehalte aan stenen die niet van nature aanwezig zijn, bedraagt maximaal vijf massaprocent;
2° de afmeting van de stenen die niet van nature aanwezig zijn, is niet groter dan vijftig millimeter. Voor de opvulling van een groeve, graverij, uitgraving of andere put, vergund conform rubriek 60 van bijlage 1 van VLAREM II, kunnen, behalve voor de bovenste laag van 150 centimeter, de stenen die niet van nature aanwezig zijn, een afmeting van maximaal tweehonderd millimeter hebben, op voorwaarde dat het gehalte aan die grotere stenen maximaal één massaprocent bedraagt;
3° het gehalte aan andere bodemvreemde materialen bedraagt maximaal één massa- en volumeprocent.
```

### flemish-vlarebo-2007 p-2bd4eaeb9b52bfb1552de0d6 (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
In afwijking van artikel 161, § 2, en artikel 162 is het gebruik van bodemmaterialen als bodem binnen een kadastrale werkzone toegestaan onder de volgende voorwaarden :
1° bodemmaterialen met concentraties van stoffen die lager zijn dan of gelijk zijn aan 80% van de overeenstemmende bodemsaneringsnormen van het bestemmingstype waarin de ontvangende grond wordt ingedeeld conform de bepalingen van bijlage IV, die bij dit besluit is gevoegd, kunnen binnen de kadastrale werkzone vrij worden gebruikt;
2° bodemmaterialen met concentraties van stoffen die hoger zijn dan 80% van de overeenstemmende bodemsaneringsnormen van het bestemmingstype waarin de ontvangende grond wordt ingedeeld conform de bepalingen van bijlage IV, die bij dit besluit is gevoegd, of waarvan men weet of redelijkerwijs kan aannemen dat ze verontreinigende stoffen bevatten die niet vermeld zijn in de voormelde bijlage IV, kunnen binnen de kadastrale werkzone gebruikt worden onder de volgende voorwaarden :
a) het gebruik van de bodemmaterialen veroorzaakt geen bijkomende verontreiniging van het grondwater;
b) de mogelijke blootstelling aan de verontreinigende stoffen levert geen bijkomend risico op;
c) de bodemmaterialen worden gebruikt conform een code van goede praktijk. De code van goede praktijk voor het gebruik van bodemmaterialen binnen een kadastrale werkzone wordt op voorstel van de OVAM vastgesteld door de minister.
```

### flemish-vlarem-ii-1995 p-f6480546b3323e0e3525f091 (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
ART. 5.53.4.4. (vanaf )
[Gedurende ten minste twee maanden voorafgaand aan het oppompen van grondwater moe­ten wekelijkse peilme­tingen worden uitgevoerd in de peilputten, bedoeld in artikel 5.53.4.1. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-28136c51a8ff752e516df673 (cited by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
ART. 5.60.1. (vanaf )
[De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst. (ing. B.V.R. 31 mei 2002, art. 4, I: 29 juni 2002)]
```

### flemish-vlarem-ii-1995 p-dfc476515043af462dff1c4d (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
ART. 6.3.0.2. (vanaf )
Het gebruik en de intensiteit van licht­bronnen in open lucht zijn beperkt tot de noodwen­digheden inzake uitba­ting en vei­ligheid. De verlich­ting is dermate geconcipieerd dat niet-functionele lichtover­dracht naar de omgeving maximaal wordt beperkt.
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-9691dbddea79ed479596f1e5 (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
59.9. | impregneren van houten oppervlakken elke activiteit waarbij een houtverduurzamingsmiddel in het hout wordt gebracht
59.9. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.10. | coating van leder Daaronder valt niet de coating van substraten met metalen met behulp van elektroforese en chemische spuittechnieken. Als de coatingactiviteit ook een stap omvat waarbij hetzelfde artikel wordt bedrukt, ongeacht de daarbij gebruikte techniek, wordt die stap als onderdeel van de coatingactiviteit beschouwd. Drukactiviteiten die als afzonderlijke activiteiten plaatsvinden, vallen daar niet onder.
59.10. | 1° | | | met een jaarlijks oplosmiddelverbruik van 10 ton tot en met 25 ton | 2 | | | | B
59.10. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.11. | fabricage van schoeisel elke activiteit met betrekking tot de fabricage van volledig schoeisel of delen daarvan
59.11. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.12. | lamineren van hout en kunststof elke activiteit met het oog op het aaneenhechten van hout of kunststof voor de vervaardiging van laminaten
59.12. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.13. | aanbrengen van lijmlagen activiteiten waarbij een kleefstof op een oppervlak wordt aangebracht, met uitzondering van het aanbrengen van lijmlagen en lamineren samenhangend met drukprocessen
59.13. | 1° | | | met een jaarlijks oplosmiddelverbruik van 5 ton tot en met 15 ton | 2 | | | | B
59.13. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.14. | vervaardiging van coatingmengsels, lak, inkt en kleefstoffen de vervaardiging van de bovenvermelde eindproducten en, als dat in dezelfde inrichting gebeurt, van halffabrikaten door het mengen van pigmenten, hars en kleefstoffen met organische oplosmiddelen of andere draagstoffen, waaronder dispergeren en predispergeren, aanpassen van de viscositeit en de kleur en bewerkingen om de verpakking te vullen met het eindproduct
59.14. | 1° | | | met een jaarlijks oplosmiddelverbruik van 100 ton tot en met 1000 ton | 2 | | | | B
59.14. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 1000 ton | 1 | | A | M2 | B
59.15. | bewerking van natuurlijke of synthetische rubber elke activiteit met betrekking tot het mengen, malen, vermengen, kalanderen, extruderen en vulkaniseren van natuurlijke of synthetische rubber en alle nevenbewerkingen om natuurlijke of synthetische rubber te bewerken tot eindproduct
59.15. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.16. | extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën alle activiteiten waarbij plantaardige olie uit zaden en ander plantaardig materiaal wordt geëxtraheerd, droge residuen tot diervoeder worden verwerkt, of vetten en plantaardige olie uit zaden, plantaardig materiaal of dierlijk materiaal worden geraffineerd
59.16. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 10 ton | 1 | | A | M2 | A
59.17. | vervaardiging van geneesmiddelen de chemische synthese, fermentatie, extractie, formulering en afwerking van geneesmiddelen en de vervaardiging van halffabrikaten, voor zover die op dezelfde plaats gebeuren
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ed608898a619ca194c9ecd1c (cited by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
59.17. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 50 ton | 1 | | A | M2 | B
60. | volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend. Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling. Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2. Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vallen in deze rubriek en zijn niet vergunningsplichtig volgens rubriek 30. Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek.
60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2 | N,O,W
60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1 | N,O,W | N | | O
61. | Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Dit zijn permanente inrichtingen (die langer dan 1 jaar in exploitatie zullen zijn) voor grondpartijen die er tijdelijk worden gestockeerd. Beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
61.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
61.1. | 1° intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 500 ton | | | | 2 | M
61.1. | 2° intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 500 ton of meer | | | | 1 | M | B | M1
61.2 | tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007
61.2 | 1° | | | met een capaciteit van 1000 m³ tot en met 10.000 m³ | 3
61.2 | 2° | | | met een capaciteit van meer dan 10.000 m³ | 2 | N,O | N | | O
62. | aquacultuur
62.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
62.1. | 1° | | intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 1000 ton | | 2 | M
62.1. | 2° | | intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 1000 ton of meer | | 1 | M | N
62.2. | Gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur als vermeld in de verordening aquacultuur Uitzondering: vallen niet onder deze indelingsrubriek: • het houden van (niet kweken of telen) sierwaterdieren of -planten: • in dierenwinkels, tuincentra, afgesloten tuinvijvers of aquaria die voldoen aan artikel 6 van beschikking 2006/656/EG van de Commissie van 20 september 2006; • in voorzieningen die zijn uitgerust met effluentbehandelingssystemen die aan de doelstellingen van artikel 1 van de verordening aquacultuur voldoen; • translocaties van plaatselijk niet-voorkomende soorten binnen een lidstaat, tenzij wetenschappelijk advies duidt op mogelijke gevaren voor het milieu als gevolg van de translocatie. (Er kan overlapping zijn met rubriek 62.1.)
62.2. | 1° | | in gesloten aquacultuurvoorziening | | 2 | M
62.2. | 2° | | in open aquacultuurvoorziening | | 1 | | N
63 | opslag en ontwatering van bagger- of ruimingsspecie die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in titel III, hoofdstuk XIII van het Bodemdecreet van 27 oktober 2006 en titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007: Uitzondering: De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie die wordt uitgevoerd conform titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bagger- of ruimingsspecie zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
| 1° opslag in afwachting van ontwatering | | | | 2 | O,T
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ee0280d08b9e5c6b36bd2608 (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
| 2° opslag en ontwatering | | | | 2 | O,T
64 | irrigatie voor landbouwdoeleinden Irrigatie door bevloeiing en beregening, zowel oppervlakkig als rechtstreeks in de wortelzone
64 | een irrigatieproject van 100 ha en meer voor landbouwdoeleinden | | | | 1 | W | N
65 | droogleggingsprojecten via regelbare constructies voor landbouwdoeleinden Droogleggingsprojecten via een andere regelbare constructie voor landbouwdoeleinden dan de constructies, vermeld in rubriek 53.3. Er kan overlapping zijn met een of meer subrubrieken van rubriek 56. Uitzondering: projecten die onder het toepassingsgebied vallen van, en in overeenstemming zijn met, een goedgekeurd peilbesluit als vermeld in artikel 26/2 van het besluit van de Vlaamse Regering van 5 mei 2023 over het peilbeheer op onbevaarbare waterlopen en grachten.
65 | 1° een droogleggingsproject via regelbare constructie van 50 ha of meer | | | | 1 | | N
65 | 2° een droogleggingsproject via regelbare constructie van 15 ha of meer, dat een aanzienlijke verlaging van de freatische grondwatertafel in een bijzonder beschermd gebied tot gevolg kan hebben | | | | 1 | | N
noot: A. Maximale grenswaarden voor het VOS-gehalte van verven en vernissen
| productsubcategorie | type | fase I (VOS g/l gebruiksklaar product) vanaf 1 januari 2007 | fase II (VOS g/l gebruiksklaar product) vanaf 1 januari 2010
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | WG | 75 | 30
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | SG | 400 | 30
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | WG | 150 | 100
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | SG | 400 | 100
c) | buitenmuren met minerale ondergrond | WG | 75 | 40
c) | buitenmuren met minerale ondergrond | SG | 450 | 430
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | WG | 150 | 130
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | SG | 400 | 300
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | WG | 150 | 130
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | SG | 500 | 400
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | WG | 150 | 130
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | SG | 700 | 700
```

### flemish-vlarebo-2007 p-7c21b9303488b3b4e7943c64 (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
- Luchtvaartterrein;
- Industriestortgebied;
- Bezinkingsgebied;
- Transportzone;
- Gemengd gemeenschapsvoorzienings- en dienstverleningsgebied, andere dan scholen en kinderspeelterreinen;
- Gebied voor kerninstallatie;
- Stortgebied;
- Wetenschapspark;
- Reservegebied voor ambachtelijke uitbreiding;
- Reservegebied voor beperkte industriële uitbreiding;
- Reservegebied voor ambachtelijke bedrijven en kleine en middelgrote ondernemingen;
- Reservegebied voor beperkte industriële uitbreiding;
-Ermee vergelijkbare, aangewezen op de plannen van aanleg en de ruimtelijke uitvoeringsplannen die van kracht zijn in de ruimtelijke ordening.
(1) Volgens artikel 6 van de bijzondere voorschriften van het gewestplan Antwerpen is het gebied dat als geen oeverstrook met bijzondere bestemming is aangeduid, bestemd voor de heraanleg van kaaien. Buurtrecreatie, toeristische activiteiten en havenactiviteiten kunnen er samengaan. Alleen werkzaamheden en handelingen die daarmee verband houden, zijn er toegestaan.
Art. 3. Voor een grond die in een bufferzone gelegen is, wordt de bodemsaneringsnorm bepaald op basis van de bodemsaneringsnormen van de gronden die aan de bufferzone grenzen. Bij de berekening van de bodemsaneringsnormen wordt rekening gehouden met de gehaltes aan klei en organisch materiaal en de pH-KCl van de grond in de bufferzone. Na de berekening geldt de strengste bodemsaneringsnorm van de gronden die aan de bufferzone grenzen als bodemsaneringsnorm voor de grond in de bufferzone.
Art. 4. De onderstaande bestemmingen die in overdruk op de plannen van aanleg of de ruimtelijke uitvoeringsplannen worden weergegeven, worden beoordeeld krachtens deze bijlage op basis van de bestemming, bepaald door de grondkleur:
- Landschappelijk waardevol gebied;
- Ontginningsgebied;
- Uitbreiding van ontginningsgebied;
- Opspuitings- en ontginningsgebied;
```

### flemish-vlarebo-2007 p-d4d36ee8808c791007c86619 (cited by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
- Reservegebied voor ontginning;
- Tijdelijk ontginningsgebied;
- Kleiontginningsgebied;
- Kleinontginningsreservegebied;
- Renovatiegebied;
- Onverstromingsgebied;
- Opspuitingsgebied;
- Revervatie- en erfdienstbaarheidsgebieden.
Art. 4/1. In afwijking van artikel 2 en 4 worden de groeven, graverijen, uitgravingen en andere putten, vergund volgens rubriek 60 van bijlage 1 van Vlarem II, die liggen in bestemmingstype I of II volledig in bestemmingstype III ingedeeld, tenzij ze liggen in waterwingebieden en beschermingszones type I, II en III, afgebakend conform het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering en vergunning voor het gebruik van grondwater en de afbakening van waterwingebieden en beschermingszones.
Art. 5. alle gronden die niet onder de eerder genoemde bestemmingen ressorteren, worden beoordeeld op basis van de functies die de bodem er vervult. Op basis van de beoordeling van die functie wordt de grond in kwestie ingedeeld onder een van de bestemmingstype, vermeld in artikel 2.
Art. 6. De waterwingebieden, en beschermingszones type I, II en III, afgebakend conform het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering en vergunning voor het gebruik van grondwater en de afbakening van waterwingebieden en beschermingszones, worden volledig in bestemmingstype I ingedeeld.
Art. 7. § 1. Gronden die op basis van artikel 2, 3 of 4 onder bestemmingstype III, IV of V worden ingedeeld, maar die feitelijk als landbouwgrond worden gebruikt, worden beoordeeld alsof ze in bestemmingstype II ingedeeld zouden zijn.
```

### flemish-vlarebo-2007 p-81a9c9b89244205e13290fee (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
§ 2. Gronden die op basis van artikel 2, 3 of 4 onder bestemmingstype IV of V worden ingedeeld, maar die feitelijk voor bewoning worden gebruikt, worden beoordeeld alsof ze in bestemmingstype III ingedeeld zouden zijn.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-dce52fb2da8241181835cde1 (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn. In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m3 per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
| | 1° de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer a) met een netto opgepompt debiet van maximaal 30.000 m3 per jaar b) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar; | 3 2 | W
| | 2° de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | a) | minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | 3
| | b) | minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) | 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | 1 | W | N
| | 3° voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | a) | met een netto opgepompt debiet van meer dan 150 m3 per jaar tot maximaal 5000 m3 per jaar; | 3
| | b) | met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) | met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | 1 | W | N
13° indelingsrubriek 53.6 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
| 1° | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
| | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | 3 2 | W | N
| 2° 3° | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m3/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; met een opgepompt debiet van meer dan 100.000 m3/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | 2 1 | W W | N N
| 4° | met een diepte van 500 m of meer ten opzichte van het maaiveld. | 1 | W, N | N
14° in indelingsrubriek 53.7 wordt de zinsnede "en 53.4" opgeheven;
15° in indelingsrubriek 53.8 wordt in de vierde kolom, onder "opmerkingen" voor de letter "W" telkens de zinsnede "T," ingevoegd;
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-8918b0477220c437d33bb508 (cited by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
16° indelingsrubriek 53.10 wordt opgeheven;
17° in indelingsrubriek 53.11, 1°, wordt de zinsnede "terugpompingen van onbehandeld en niet-verontreinigd grondwater in dezelfde watervoerende laag, en met een netto onttrokken debiet van 2500 m3 per dag of meer" vervangen door de zinsnede "het weer in de ondergrond brengen van grondwater, met een netto onttrokken debiet van 2500 m3 per dag of meer, andere dan die welke ingedeeld zijn in rubriek 53.11, 2° ";
18° indelingsrubriek 54 wordt vervangen door wat volgt:
"Rubriek 54 - kunstmatig aanvullen van grondwater (op een andere wijze dan de wijzen, vermeld in rubriek 52, 53.1, 53.2, 53.5, 53.6, 53.12 en 64)
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
54. | het kunstmatig aanvullen van grondwater Opmerking: Onder deze rubriek valt niet: a. de infiltratie in de verzadigde en in de onverzadigde zone van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen; b. de infiltratie van water via bekkens voor openbare watervoorziening; c. de irrigatie, zowel oppervlakkig als rechtstreeks in de wortelzone.
| a) met een debiet van minder dan 2500 m3 per dag, en de inbrenging van het water gebeurt: 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | 2 1 1 | W W W | N N N
| | b) met een debiet van 2500 m3 per dag of meer, en de inbrenging van het water gebeurt:
| | 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | 1 | W | N
| | 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | 1 | W | N
| | 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | 1 | W | N
19° indelingsrubriek 55.1 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
55.1. | andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd.
| 1° tot en met een diepte van het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, en die liggen buiten een beschermingszone type III; 2° dieper dan het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, of die liggen binnen een beschermingszone type III, met een diepte van minder dan 500 meter ten opzichte van het maaiveld. | 3 2 | W | N
20° in indelingsrubriek 55.2 wordt de zinsnede "boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld" vervangen door de zinsnede "boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3";
21° indelingsrubriek 60 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
60. | volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend. Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling. Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2. Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vallen in deze rubriek en zijn niet vergunningsplichtig volgens rubriek 30. Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek.
| 1° | met een capaciteit van 1000 tot en met 10.000 m3; | 2 | N,O,W
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-d5cc24eddf8b254da35b1d3e (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
| 2° | met een capaciteit van meer dan 10.000 m3. | 1 | N,O,W | N | | | O
22° er wordt een indelingsrubriek 64 toegevoegd, die luidt als volgt:
"Rubriek 64 - irrigatie voor landbouwdoeleinden
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
64 | Irrigatie door bevloeiing en beregening, zowel oppervlakkig als rechtstreeks in de wortelzone
| een irrigatieproject van 100 ha en meer voor landbouwdoeleinden | 1 | W | N | P
";
23° er wordt een indelingsrubriek 65 toegevoegd, die luidt als volgt:
"Rubriek 65 - droogleggingsprojecten via regelbare constructies voor landbouwdoeleinden
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
65 | Droogleggingsprojecten via een andere regelbare constructie voor landbouwdoeleinden dan de constructies, vermeld in rubriek 53.3. Er kan overlapping zijn met een of meer subrubrieken van rubriek 56. Uitzondering: projecten die onder het toepassingsgebied vallen van, en in overeenstemming zijn met, een goedgekeurd peilbesluit als vermeld in artikel 26/2 van het besluit van de Vlaamse Regering van 5 mei 2023 over het peilbeheer op onbevaarbare waterlopen en grachten.
| 1° een droogleggingsproject via regelbare constructie van 50 ha of meer 2° een droogleggingsproject via regelbare constructie van 15 ha of meer, dat een aanzienlijke verlaging van de freatische grondwatertafel in een bijzonder beschermd gebied tot gevolg kan hebben | 1 1 | | N N
".
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-0b1044a25c32b00e726f689d (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
Artikel 6.2.2.1.2, §5, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht vóór de inwerkingtreding van artikel 47 van dit besluit, blijft van toepassing op lozingen van bemalingswater als vermeld in dat artikel, die gestart zijn voor de inwerkingtreding van artikel 47 van dit besluit.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-d4396a3fdaa7e9fac50b3c3c (cited by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
ART 68. (vanaf 2024-10-06)
Een aanvraag van een omgevingsvergunning of een melding die ingediend is voor de datum van de inwerkingtreding van een relevante wijzigingsbepaling van dit besluit, wordt behandeld en beslist op basis van de indelingslijst die opgenomen is in bijlage 1 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals die geldig was op het tijdstip waarop de aanvraag of melding is ingediend.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-791d2742311f93d63e7bfd92 (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
ART 69. (vanaf 2024-10-06)
Voor de inrichtingen of activiteiten, vermeld in artikel 53/1 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, zoals ingevoegd bij artikel 61 van dit besluit, die vergund zijn voor de inwerkingtreding van artikel 61 van dit besluit, wordt de geldigheidsduur van de inrichting of activiteit in de geldende vergunning als volgt herleid:
1° vergunningen van bepaalde duur: de geldigheidsduur van de inrichting of activiteit wordt herleid tot twintig jaar na de datum van de definitieve vergunning, tenzij de termijn waarvoor de inrichting of activiteit is vergund, minder bedraagt dan twintig jaar. De oorspronkelijke termijn blijft in dat geval behouden;
2° vergunningen van onbepaalde duur: de geldigheidsduur van de inrichting of activiteit wordt herleid tot twintig jaar na de datum van de definitieve vergunning.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-e37f9dc2f47b859f328695fb (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
Tekst
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-ad42f094a977d869041f4ce8 (cited by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-f39a341ae24ee37e217d2396 (context by lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385)

```text
Handtekening
Brussel, 30 september 2024.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-vlarem-ii-1995 p-5ad147a377f2db4c0ea67b11 (context by lk-e1c76e6c-6418-4b95-a4e4-be8e5675d508)

```text
§ 5. Voor de jaren waarin de BKG-installatie uitgesloten is van het EU-ETS geldt de verplichting, vermeld in paragraaf 1, niet. Ook voor de BKG-installaties, vermeld in rubriek 2.3.4.4 van de indelingslijst geldt de verplichting, vermeld in paragraaf 1, niet.
```

### flemish-vlarem-ii-1995 p-f289fe1ffb5ee0adb958e3b1 (cited by lk-e1c76e6c-6418-4b95-a4e4-be8e5675d508)

```text
ART. 5.16.3.3. (vanaf 2026-01-01)
Koelinstallaties en warmtepompen
```

### flemish-vlarem-ii-1995 p-af0b0f3ae797ef9bb50013eb (context by lk-e1c76e6c-6418-4b95-a4e4-be8e5675d508)

```text
§ 1. Het aanwenden van chloorfluorkoolstoffen en halonen in of voorhanden houden ervan ten behoeve van koelinstallaties en warmtepompen is verboden. Dit verbod geldt niet voor chloorfluorkoolstoffen aanwezig in hermetisch gesloten koelsystemen met een geïnstalleerde drijf­kracht van 500W of minder.
```

### flemish-vlarem-ii-1995 p-5e16bd475214ec7e16606597 (context by lk-e1c76e6c-6418-4b95-a4e4-be8e5675d508)

```text
§ 2. De bouw en opstelling van koelinstallaties en warmtepompen:
1° de exploitant houdt een attest ter beschikking van de toe­zichthoudende ambtenaar dat is opgesteld door de constructeur of een milieudeskundige in de discipline toestellen onder druk of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat:
a) iedere installatie die werkt onder een absolute gasdruk van meer dan 100 kPa met goed gevolg de volgende beproevingen heeft ondergaan:
aard van de beproeving | beproevingsdruk
- op mechanische sterkte van: - gegoten onderdelen - andere dan gegoten onderdelen - op het gehele systeem na installatie | >= 1,5 x p >= 1,5 x p >= 1,5 x p
Onder p moet hierbij verstaan worden de maxima­le werkdruk, namelijk de druk die niet mag wor­den overschre­den, noch in werking, noch bij stil­stand van de installatie, reke­ning hou­dend met de hoe­veel­heid niet-condenseer­bare gassen, de ont­dooi­methode, de hoogst mogelijke temperatuur die in het systeem kan optreden zowel bij werking als bij stilstand of moge­lijke andere factoren;
b) de constructie van de druktoestellen beant­woordt aan een erkende norm zoals CEN, ASME, CO­DAP, AD merkblatt BS5500, Kema of elke andere gelijk­waardige norm;
c) de installaties, met inbegrip van de leidingen, koppelin­gen, en alle andere onderdelen die koel­mid­del bevatten zijn gebouwd volgens een erkende code van goede praktijk zoals bij­voorbeeld de EN-378 of een gelijkwaardige code van goede prak­tijk;
d) voor de samengestelde delen van de installatie die voorge­monteerd werden bij de fabrikant (mono­bloc-syste­men) wordt een attest opgemaakt door bevoegde deskundigen, in opdracht van de fabrikant, waaruit blijkt dat die delen aan de hier­boven vermel­de voorwaarden voldoen of dat ze voldoen aan een, in een van de landen van de Europese Gemeen­schap, erkende code of norm;
2° het in het eerste lid bedoelde attest is niet vereist voor de kleine installaties, namelijk installaties waar­van de no­minale koelmiddelinhoud minder bedraagt dan:
a) voor installaties met een koelmiddel dat geen gevarenpictogram GHS02, GHS06 of GHS07 draagt:
1) met een thermostatisch of elektronisch expan­sie­ventiel: 10 kg;
2) met een capillair expansiesysteem: 3 kg;
b) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelsysteem schade voor de gezondheid (gevarenpictogram GHS07) kan ople­veren of dat, vermengd met lucht, brandbaar of explosief met een onderste explosiegrens van 3,5 % (V/V) of hoger is, zoals dichlooretheen, ethyl­chloride, me­thylchlori­de, me­thyleenchloride en methylformiaat: 2,5 kg;
c) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelmiddelsysteem gevaar voor ernstige vergiftiging (gevarenpictogram GHS06) kan opleveren of dat, vermengd met lucht, brand­baar of explosief met een onderste ex­plosie­grens lager dan 3,5 % (V/V) is, zoals bu­taan, et­haan, etheen, isobu­taan, propaan, propeen en zwa­veldi­oxyde: 1 kg;
3° het attest, vermeld in het eerste lid, is niet vereist voor installaties die beantwoorden aan de voorwaarden, vermeld in de volgende besluiten:
a) het koninklijk besluit van 21 april 2016 betreffende het op de markt brengen van elektrisch materiaal;
b) het koninklijk besluit van 12 augustus 2008 betreffende het op de markt brengen van machines;
c) het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur of het koninklijk besluit van 11 juli 2016 betreffende het op de markt aanbieden van drukapparatuur;
4° de handelingen, voorafgaand aan de ingebruik­name van een koelinstallatie of een warmtepomp, moeten gebeuren con­form de bepalingen van de norm EN 378 of een ge­lijkwaar­dige code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-96c670cf8f08b43a3ea7fe58 (cited by lk-e1c76e6c-6418-4b95-a4e4-be8e5675d508)

```text
§ 3. Onderhoud:
1° de bewerkingen die verband houden met koelin­stallaties of warmtepompen en waarbij de mogelijkheid tot het ontsnap­pen van koelmiddel bestaat, moeten worden uitge­voerd door bevoegde koeltechnici;
2° de nodige voorzorgen zijn getroffen opdat bij een herstel­ling, een lek, een ontsnapping via veiligheids­klep e.d., het ontsnappende koelmiddel de buurt niet kan hinderen, noch het milieu kan bezoedelen. Om de eventuele lekken tot het strik­te minimum te beper­ken worden de koelinstallaties, de warmtepompen en toebehoren onder­houden volgens de norm EN 378 of een gelijkwaardige code van goede praktijk en af­hankelijk van de gebruikswijze, regelmatig onder­zocht door een be­voegd koeltechnicus. Bij vaststellen van lekkage moeten onmiddellijk de nodige herstel­lingen worden uitgevoerd om die lekkage te verhel­pen en moet een nieuwe con­trole op lekdicht­heid worden uitgevoerd. De resultaten van deze onder­zoeken worden inge­schreven in een register dat ter inzage is van de toe­zichthou­dende ambtenaar;
3° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen modaliteiten en de frequentie van die onderzoeken nader worden be­paald;
4° Dit punt voorziet in de gedeeltelijke omzetting van richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen. De toegankelijke delen van een airconditioningsysteem of een gecombineerd airconditioning- en ventilatiesysteem met een nominaal vermogen van meer dan 70 kW worden iedere vijf jaar gekeurd door een erkende airco-energiedeskundige als vermeld in artikel 6, 1°, f), van het VLAREL. Een nieuw airconditioningsysteem of gecombineerd airconditioning- en ventilatiesysteem dat geplaatst wordt in of bij een gebouw waar na de plaatsing van het nieuwe systeem meer dan 70 kW nominaal vermogen aanwezig is, wordt binnen twaalf maanden na de inbedrijfstelling een eerste keer gekeurd. De keuring omvat een beoordeling van het rendement en de dimensionering van het airconditioningsysteem vergeleken met de koelingsbehoeften van het gebouw en, in voorkomend geval, rekening houdend met het vermogen van het airconditioningsysteem om zijn prestaties onder gemiddelde werkingsomstandigheden te optimaliseren. De elementen waaruit de keuring bestaat zijn opgenomen in bijlage 5.16.8. De Vlaamse minister, bevoegd voor de energie, kan bijlage 5.16.8 aanvullen of wijzigen. Het keuringsverslag bevat minstens het resultaat van de keuring, en ook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem. De exploitant bezorgt een duplicaat van het keuringsverslag aan de eigenaar van het gebouw. De exploitant en de eigenaar van het gebouw houden het keuringsverslag ten minste vijf jaar ter beschikking van de toezichthouder. De keuring is niet verplicht voor:
a) airconditioningsystemen die onder een overeengekomen energieprestatiecriterium of een contractuele regeling vallen waarin een niveau van energie-efficiëntieverbetering is vermeld;
b) airconditioningsystemen die worden beheerd door een nutsbedrijf- of netwerkexploitant en daarom aan prestatiemonitoringsmaatregelen aan de systeemzijde zijn onderworpen;
c) niet-residentiële gebouwen met een of meer airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen die voorzien zijn van gebouwautomatiserings- en controlesystemen als vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009.
Het eerste lid voorziet in de gedeeltelijke omzetting van richtlijn 2002/91/EG van het Europees Parlement en de Raad van 16 december 2002 betreffende de energieprestaties van gebouwen.
In de gevallen, vermeld in het eerste lid, 4°, a) en b), moet de aanpak hetzelfde globale resultaat opleveren als de keuring. De airconditioningsystemen moeten worden onderworpen aan een regelmatige beoordeling. De Vlaamse minister, bevoegd voor de energie, kan de nadere regels vaststellen om na te gaan of aan deze voorwaarde is voldaan.
```

### flemish-vlarem-ii-1995 p-da4e59eb4615ddfcd60b4639 (context by lk-e1c76e6c-6418-4b95-a4e4-be8e5675d508)

```text
§ 4. Terugwinning van koelmiddelen: bij definitieve buitenbedrijfstelling moet het koelmid­del binnen de maand worden verwijderd. Bij buiten­be­drijfstelling of bij herstellingen waarbij het koel­mid­del moet worden afge­tapt, moet het koelmiddel met doelmatige appa­ratuur door be­voegde koeltech­nici worden opgevan­gen in speciaal daarvoor bestem­de en gemarkeerde recipi­nten.
```

### flemish-vlarem-ii-1995 p-f6be92769453c9643f4fb0e2 (context by lk-e1c76e6c-6418-4b95-a4e4-be8e5675d508)

```text
ART. 5.15.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-9d383e2397d2f6602ebad21a (cited by lk-e1c76e6c-6418-4b95-a4e4-be8e5675d508)

```text
ART 6.8.1.2. (vanaf 2022-11-26)
Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder.
Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen.
De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk.
De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel.
```

### flemish-vlarem-ii-1995 p-36e238dc91ad289c98f8ff58 (context by lk-e1c76e6c-6418-4b95-a4e4-be8e5675d508)

```text
ART 6.13.1.1. (vanaf 2022-12-12)
Dit hoofdstuk is van toepassing op de volgende inrichtingen:
1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;
2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;
3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;
4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;
5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-59d3933244af80437ad06d9b (context by lk-e1c76e6c-6418-4b95-a4e4-be8e5675d508)

```text
6.5.6.2. (01/01/2011 - ...)
6.5.6.3.
6.5.6.3. (03/05/2013 - ...)
6.5.6.4.
6.5.6.4. (03/05/2013 - ...)
6.5.6.5.
6.5.6.5. (01/01/2011 - ...)
6.5.6.6.
6.5.6.6. (01/01/2011 - ...)
Afdeling 6.5.7. Voorwaarden voor bestaande houders
6.5.7.1.
6.5.7.1. (01/01/2025 - ...)
6.5.7.2.
6.5.7.2. (01/01/2025 - ...)
HOOFDSTUK 6.6. NIET-INGEDEELDE INRICHTINGEN VOOR VERWARMING VAN GEBOUWEN
6.6.0.1.
6.6.0.1. (03/05/2013 - ...)
6.6.0.2.
6.6.0.2. (03/05/2013 - ...)
[HOOFDSTUK 6.7. NIET INGEDEELDE MUZIEKACTIVITEITEN]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-51bbddf11ef40c0360f1cb2d (cited by lk-e1c76e6c-6418-4b95-a4e4-be8e5675d508)

```text
6.7.1.
6.7.1. (01/01/2013 - ...)
6.7.2.
6.7.2. (01/01/2013 - ...)
6.7.3.
6.7.3. (04/10/2014 - ...)
6.7.4.
6.7.4. (04/10/2014 - ...)
[HOOFDSTUK 6.8. NIET INGEDEELDE INSTALLATIES MET BETREKKING TOT GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN (verv. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.0.
6.8.0. (05/09/2016 - ...)
6.8.1.
6.8.1. (05/09/2016 - ...)
6.8.2.
6.8.2. (03/05/2013 - ...)
6.8.3.
6.8.3. (03/05/2013 - ...)
[Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)][en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)]
6.8.1.1.
6.8.1.1. (26/11/2022 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-814a94a09a6922dd4e00b772 (context by lk-e1c76e6c-6418-4b95-a4e4-be8e5675d508)

```text
6.8.1.2.
6.8.1.2. (26/11/2022 - ...)
6.8.1.3.
6.8.1.3. (05/09/2016 - ...)
[Afdeling 6.8.2. Niet-ingedeelde stationaire brandbeveiligingsapparatuur (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.2.1.
6.8.2.1. (05/09/2016 - ...)
[Afdeling 6.8.3. Niet-ingedeelde elektrische schakelinrichtingen (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.3.1.
6.8.3.1. (05/09/2016 - ...)
[Afdeling 6.8.4. Niet-ingedeelde stationaire apparatuur die oplosmiddelen bevat (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.4.1.
6.8.4.1. (05/09/2016 - ...)
[Afdeling 6.8.5. Niet-ingedeelde klimaatregelingsapparatuur in bepaalde motorvoertuigen (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.5.1.
6.8.5.1. (05/09/2016 - ...)
[Afdeling 6.8.6. Niet-ingedeelde koeleenheden op koelwagens en koelaanhangwagens (ing. BVR 16 december 2016, art. 13, I: 1 juli 2017)]
6.8.6.1.
6.8.6.1. (01/07/2017 - ...)
[HOOFDSTUK 6.9. BEHEERSING VAN BODEM- EN GRONDWATERVERONTREINIGING (ing. BVR 20 november 2009, art.43)]
```

### flemish-vlarem-ii-1995 p-bc30cc60d5c9a4cc6a569292 (context by lk-e417e5d1-3fb5-4148-aefe-d66473548a05)

```text
§3. Voor de opslagplaatsen gelegen buiten een waterwingebied of beschermingszone van brandbare vloeistoffen in verplaatsbare recipiënten mag de capaciteit van de inkuiping worden beperkt tot 10% van het totale waterinhoudsvermogen van de erin opgeslagen recipiënten. In ieder geval is de capaciteit van de inkuiping minstens gelijk aan het inhoudsvermogen van het grootste recipiënt geplaatst in de inkuiping.
```

### flemish-vlarem-ii-1995 p-2fac2781995b20d44ec1be77 (cited by lk-e417e5d1-3fb5-4148-aefe-d66473548a05)

```text
ART. 5.6.1.3.9. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-7c1088b4d3b8eaa7979a1f8f (cited by lk-e417e5d1-3fb5-4148-aefe-d66473548a05)

```text
§1. De constructie van alle ruimten voor de behandeling van brandbare vloeistoffen is zodanig uitgevoerd dat accidenteel gemorste stoffen of lekvloeistoffen kunnen opgevangen worden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-2f55ef72404561fe9459554f (context by lk-e417e5d1-3fb5-4148-aefe-d66473548a05)

```text
§2. De inhoud van een lekkende houder wordt onverwijld in een andere geschikte houder overgepompt of overgeladen. Gemorste vloeistoffen worden onverwijld geïmmobiliseerd en in een speciaal daartoe bestemd vat gebracht. In de inrichting zijn de nodige interventiemiddelen, zoals absorptie- en neutralisatiemateriaal, overmaatse vaten, beschermingsmiddelen, en dergelijke, aanwezig om in geval van lekkages, ondeugdelijke verpakking, morsen en andere incidenten dadelijk te kunnen ingrijpen om de mogelijke schadelijke gevolgen maximaal te beperken.
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (context by lk-e417e5d1-3fb5-4148-aefe-d66473548a05, lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-58194de3c671807a6bd4c83c (context by lk-e460f98a-b51e-4912-bf86-d08ea661c13b)

```text
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld.
```

### flemish-vlarem-ii-1995 p-9c9bd04ff698539b79e9b087 (cited by lk-e460f98a-b51e-4912-bf86-d08ea661c13b)

```text
ART. 5.6.1.1.11. (vanaf 2025-01-01)
Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd.
Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-c6a3338c6e1a5a4193a5d705 (context by lk-e460f98a-b51e-4912-bf86-d08ea661c13b)

```text
ART 5.6.1.1.14. (vanaf 2025-01-01)
Het permanente lekdetectiesysteem wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd lekdetectiesysteem wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde lekdetectiesystemen kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwde lekdetectiesysteem over een verklaring van conformiteit conform bijlage 5.17.3, die bij dit besluit is gevoegd.
Op elk lekdetectiesysteem wordt een kenplaat aangebracht conform bijlage 5.17.3, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-aebfeaa35e2e35ad48ad398b (cited by lk-e5b0ea76-3ab2-4daa-9d57-deed3b98920c)

```text
§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bb132bcccdcf5aa0f9698a4a (context by lk-e5b0ea76-3ab2-4daa-9d57-deed3b98920c)

```text
§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen.
```

### flemish-vlarem-ii-1995 p-fe78480dc4a2bd4933e81a44 (cited by lk-e5b0ea76-3ab2-4daa-9d57-deed3b98920c)

```text
ART. 5.17.3.3.2. (vanaf 2015-06-01)
Inrichting opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-32516b8808a4cc800890d9b7 (cited by lk-e5b0ea76-3ab2-4daa-9d57-deed3b98920c)

```text
§1. Als er in de inrichting gassen gerangschikt in verschillende van de groepen, vermeld in artikel 5.17.3.1.1, §4, worden opgeslagen, wordt de opslagplaats verdeeld in verschillende compartimenten, waarbij in elk compartiment alleen gassen gerangschikt in eenzelfde groep mogen worden opgeslagen.
Tussen deze verschillende compartimenten bestaan minimum de afstanden, vermeld in artikel 5.17.3.3.3.
```

### flemish-vlarem-ii-1995 p-e92807ab558357bc2f583004 (cited by lk-e5b0ea76-3ab2-4daa-9d57-deed3b98920c)

```text
§2. In afwijking van paragraaf 1 mogen gassen gerangschikt in verschillende van de groepen, vermeld in artikel 5.17.3.1.1, §4, wel samen in eenzelfde compartiment worden opgeslagen op voorwaarde dat de minimumafstand, vermeld in artikel 5.17.3.3.3, tussen deze groepen nul meter bedraagt.
```

### flemish-vlarem-ii-1995 p-0cd32d96f43fa77ac217e2da (context by lk-e5b0ea76-3ab2-4daa-9d57-deed3b98920c)

```text
§3. In de opslagplaatsen en in de zones die begrensd zijn door de scheidingsafstanden en de schermen, vermeld in artikel 5.17.3.3.3, is het verboden overtappingsoperaties in verplaatsbare recipiënten uit te voeren.
```

### flemish-vlarem-ii-1995 p-201430e6108c892b7088d560 (context by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen duidelijk en leesbaar aangebracht:
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen brandbare vloeistof;
3° het waterinhoudsvermogen van de houder.
Deze paragraaf is niet van toepassing op opslagplaatsen voor brandbare vloeistoffen die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-vlarem-ii-1995 p-d6eb4f121fc17f4de327100e (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
ART. 5.6.1.2.4. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-49485fc9ef475d381f7fc595 (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-71137739682a5404e5cde1e2 (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-c8eb7cb63a5b359c049016fc (context by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-3f8e12cc0872ee0ce846c621 (context by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§5. De houders worden met een laag aarde, zand of een ander aangepast inert materiaal van ten minste 50 cm dik, bedekt.
Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-db3c3675f6f960b55a3167a5 (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
ART. 5.6.1.2.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-11da2751c659d1575dd4e89d (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-8687630e38d85738c443e568 (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-c4875976d2ba53a0357235c5 (context by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren.
```

### flemish-vlarem-ii-1995 p-0b93a1b4e6a5e09a58472443 (context by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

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

### flemish-vlarem-ii-1995 p-d3fd8573a377fb5130632281 (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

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

### flemish-vlarem-ii-1995 p-0a95d3cce81cec2c4b4dc4a5 (context by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
5.6.1.2.2.
5.6.1.2.2. (01/01/2025 - ...)
5.6.1.2.3.
5.6.1.2.3. (01/06/2015 - ...)
5.6.1.2.4.
5.6.1.2.4. (01/01/2025 - ...)
5.6.1.2.5.
5.6.1.2.5. (01/01/2025 - ...)
5.6.1.2.6.
5.6.1.2.6. (01/01/2025 - ...)
5.6.1.2.7.
5.6.1.2.7. (01/01/2025 - ...)
5.6.1.2.8.
5.6.1.2.8. (01/01/2025 - ...)
5.6.1.2.9.
5.6.1.2.9. (01/01/2025 - ...)
5.6.1.2.10.
5.6.1.2.10. (01/01/2025 - ...)
5.6.1.2.11.
5.6.1.2.11. (01/01/2025 - ...)
```

### flemish-vlarem-ii-1995 p-38d0ed5c817b306df9cbf997 (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§4. Met behoud van de toepassing van de bijzondere voorwaarden die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° een kathodische bescherming die voldoet aan deze afdeling ;
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2 | 1 augustus 1998 | 1 augustus 2000
Brandbare vloeistoffen | 3 | 1 augustus 1999 | 1 augustus 2001
```

### flemish-vlarem-ii-1995 p-21b3ce47e643b0f82c0add35 (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-2cf67269a1f3f87ae385c2d6 (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§3. Voor houders, vermeld in paragraaf 1, die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesusteem.
Het lekdetectiesysteem is evenmin verplicht voor houders, vermeld in paragraaf 1, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-05f5d7c050d8ee6026d81f8c (cited by lk-e8b5c100-683b-446a-96e5-0cafce1af367)

```text
§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

