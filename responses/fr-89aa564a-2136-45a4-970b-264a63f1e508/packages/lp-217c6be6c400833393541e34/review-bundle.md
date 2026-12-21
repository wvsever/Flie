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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at 686b79bb76497e482c9ff355a42ab49cfe3a0b65"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at 686b79bb76497e482c9ff355a42ab49cfe3a0b65"
 }
]
```

## lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec

- inputSha256: `195dd2630c01250d763703fff1d5ff1e22ee660f1f9b0862bfcbfdb4858f96d4`
- dependencyDigests: `{}`
- passages: flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b8749ff0e5f6ca8552a7fcab (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-63b97ce200a8237d7528ffbd (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b18340795e56ad625a163684 (context), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec","kind":"definition","title":"Flemish natural-gas distribution safety decree of 29 May 2026, art. 2, 8°, read with the royal decree of 21 September 1988 on works near pipelines for gaseous and other products, art. 1, 2° to 4°: a third party (derde) is any person who, as designer, client (bouwheer) or contractor, draws up a site design, has works carried out or carries them out near pipelines; the client is whoever decides to have works carried out, whether or not using others; the designer is whoever is charged with studying the works and drawing up a design; the contractor is whoever carries out works for own account or for a client, but outside an employment contract","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-63b97ce200a8237d7528ffbd","quote":"8� derde: elke persoon die in de hoedanigheid van ontwerper, bouwheer of aannemer, vermeld in artikel 1, 2� tot en met 4�, van het koninklijk besluit van 21 september 1988"},{"id":"e2","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-63b97ce200a8237d7528ffbd","quote":"een ontwerp van bouwplaats opmaakt, het doet uitvoeren of zelf uitvoert in de nabijheid van leidingen;"},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"2� de bouwheer: elke natuurlijke of rechtspersoon die beslist werken te verwezenlijken, ongeacht of die voor het ontwerp of de uitvoering van de werken een beroep doet op derden;"},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"3� de ontwerper: elke natuurlijke persoon of rechtspersoon belast met de studie van de uit te voeren werken en het opstellen van een ontwerp;"},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"4� de aannemer: elke natuurlijke persoon of rechtspersoon die werken uitvoert, hetzij voor eigen rekening, hetzij voor rekening van een bouwheer doch buiten een arbeidsovereenkomst;"}],"actor":{"text":"Designers, clients and contractors who draw up a site design for, order or carry out works near natural-gas distribution pipes in Flanders.","evidenceIds":["e1","e2"]},"action":{"text":"Are \"third parties\" in the sense of the natural-gas distribution safety decree, to whom its duties for works near pipes are addressed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Client (bouwheer): any natural or legal person who decides to have works carried out, whether or not it calls on others for their design or execution.","evidenceIds":["e3"]},{"text":"Designer (ontwerper): any natural or legal person charged with studying the works and drawing up a design.","evidenceIds":["e4"]},{"text":"Contractor (aannemer): any natural or legal person who carries out works for its own account or for a client, but outside an employment contract; read literally, a construction company is the contractor and its employees working under an employment contract are not contractors in this sense.","evidenceIds":["e5"]}],"limitations":["Archived Justel consolidation of the royal decree of 21 September 1988 (pipelines-works-royal-decree-1988, SHA-256 5f0c06c7…, text updated to 9 May 2019); the passage carries no version dates and the extraction replaces the degree sign with a replacement character. That decree governs works near transmission installations (holders of a transport permit); the Flemish decree borrows only its definitions of designer, client and contractor. Later amendments of the royal decree were not checked.","Archived text of the Flemish Government decree of 29 May 2026 on the safety of natural-gas distribution (flemish-natural-gas-distribution-safety-decree-2026-05-29); the passage carries no version dates. The duties addressed to third parties are in the companion propositions on arts. 48 and 51 (lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140, lk-cbed727d-16b8-4096-800b-7daaf46c9c05). The special technical provisions of art. 75 that those duties refer to were not found in the archive and remain open.","Whether a worker personally bears a duty under other rules (for example well-being at work) is outside this definition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-52fd9287-2776-4a49-8e1d-2a1bf65c4c31

- inputSha256: `a53f0e0e8d41e246b292deee471b91fcdb4b6698684b7ce67ab6a3de3a7398a0`
- dependencyDigests: `{}`
- passages: pipelines-act-1965/p-d8a999ae06461bc0ec502cde (context), pipelines-act-1965/p-a3a03e43e7e0f39852745745 (cited), pipelines-act-1965/p-501d06a2775a9bbc231b24fe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52fd9287-2776-4a49-8e1d-2a1bf65c4c31","kind":"deadline","title":"Gas Act of 12 April 1965, art. 12 (as replaced by the act of 8 May 2014, from 1 March 2017): the owner of private land burdened with the art. 11 easement, or the person entitled to build on it or to enclose it with an impenetrable wall or fence, may require the transport installations to be moved or, if necessary, removed at the cost of the easement holder, but must notify the easement holder in writing at least six months before starting the intended works; if they build without requiring a move, the easement holder keeps the right to supervise the installations and carry out the works needed for their operation, maintenance and repair","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"pipelines-act-1965","passageId":"p-a3a03e43e7e0f39852745745","quote":"De vervoerinstallaties moeten worden verplaatst of, zo nodig, weggenomen op verzoek van de eigenaar van het bezwaarde erf of van degene die het recht heeft om er bouwwerken op uit te voeren of om het te omsluiten met een ondoordringbare muur of omheining."},{"id":"e2","sourceId":"pipelines-act-1965","passageId":"p-a3a03e43e7e0f39852745745","quote":"De kosten veroorzaakt door het verplaatsen of wegnemen van de vervoerinstallaties komen ten laste van de gerechtigde op de erfdienstbaarheid; echter, de in het derde lid vermelde personen moeten minstens zes maanden voor zij de voorgenomen werken aanvangen, de gerechtigde op de erfdienstbaarheid hiervan schriftelijk verwittigen."},{"id":"e3","sourceId":"pipelines-act-1965","passageId":"p-a3a03e43e7e0f39852745745","quote":"Indien de betrokkenen waarvan sprake in het derde lid dit recht uitoefenen zonder de verplaatsing of het wegnemen van de vervoerinstallaties te eisen, behoudt de gerechtigde op de erfdienstbaarheid het recht om het toezicht op deze installaties uit te oefenen en om de werken uit te voeren die nodig zijn voor hun werking, hun onderhoud en hun herstelling."},{"id":"e4","sourceId":"pipelines-act-1965","passageId":"p-a3a03e43e7e0f39852745745","quote":"<W 2014-05-08/23, art. 26, 035; Inwerkingtreding : 01-03-2017 (KB 2016-12-01/37, art. 31, 1"},{"id":"e5","sourceId":"pipelines-act-1965","passageId":"p-a3a03e43e7e0f39852745745","quote":"De eigenaar van het private erf dat met de erfdienstbaarheid zoals voorzien in artikel 11 is bezwaard, kan binnen de termijn door de Koning bepaald, aan de minister laten weten dat hij aan de gerechtigde van die erfdienstbaarheid vraagt het bezette gedeelte van het terrein aan te kopen."}],"actor":{"text":"The owner of private land burdened with the gas transport easement, or the person entitled to build on it or to enclose it with an impenetrable wall or fence (in practice the building owner, developer or their contractor planning works).","evidenceIds":["e1"]},"action":{"text":"Notifies the easement holder (the transport operator) in writing before starting the intended works, and may require the installations to be moved or removed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"If they build or enclose without requiring a move, the easement holder keeps the right to supervise the installations and to carry out works for their operation, maintenance and repair.","evidenceIds":["e3"]},{"text":"Separately, the owner may ask, within a period set by the King, that the easement holder buy the occupied part of the land.","evidenceIds":["e5"]}],"timing":[{"text":"Written notice at least six months before the intended works start. Art. 12 in this wording since 1 March 2017 (act of 8 May 2014, art. 26).","evidenceIds":["e2","e4"]}],"quantities":[{"text":"Costs of moving or removing the installations are borne by the easement holder.","evidenceIds":["e2"]}],"limitations":["Source: Act of 12 April 1965 on the transport of gaseous and other products by pipeline (Gas Act), consolidated Dutch text from the Justel database as archived (SHA-256 b9226473…f8e8; text updated to 20 July 2026 according to the title note). The archived extraction carries no version dates or IDs for this article. The act's scope is set by art. 2 (transport installations for supplying distribution system operators, large end customers of at least one million m³ per year, transit and the other listed purposes; hydrogen transport excluded by art. 2, § 5); it does not cover local distribution networks, which are regional matters. The authentic Belgian Official Gazette text and the other implementing royal decrees were not read. Follow-up 10 December 2026: the royal decree of 21 September 1988 on works near transport installations (pipelines-works-royal-decree-1988) was read; it sets a protected zone of 15 metres on either side of the installations, consultation of the central contact point, notice to the transport operators, trial trenches and a signed record before works in the zone, and is covered by separate propositions (lk-e2500539, lk-09c76cb5, lk-608832f4, lk-304408ba, lk-414514ef, lk-80ae8983, lk-dfe85876). The Justel extraction shows replacement characters (�) for some accented letters and no cleaner copy is archived, so affected sentences are described rather than quoted.","The notice duty is that of the owner or person entitled to build; whether a contractor acting for them may or must send it was not established. The royal decree setting the purchase-request period of art. 12, first paragraph was not identified in the archive (10 December 2026).","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281

- inputSha256: `9090ccc808ff18208fee41bb991ab65c014954b16d177a591f255e27e23ab815`
- dependencyDigests: `{}`
- passages: pipelines-act-1965/p-819c7dab541423cbc8eb333a (context), pipelines-act-1965/p-cc91632bf9e2dcbf906b81a5 (cited), pipelines-act-1965/p-d8a992b53d90a8d0e00b9176 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281","kind":"financial","title":"Gas Act of 12 April 1965, art. 9: the holder of a transport authorisation may carry out under, on or above the public domain all works needed to build, operate and maintain gas transport installations, under the authorisation's conditions and all applicable laws and regulations; the State, province and municipality may have the location or route of installations on their public domain changed, at the cost of the operator where imposed for public safety, landscape protection, a public service, waterways, canals and public roads, or changes in access to properties along the public road, and otherwise at their own cost, in which case they may ask for a prior price estimate and, if the price is disputed, carry out the works themselves","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"heeft het recht alle werken uit te voeren, onder, op of boven het openbaar domein, die nodig zijn voor de oprichting, de werking en het onderhoud in goede staat van de gasvervoerinstallaties."},{"id":"e2","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"en met inachtneming van alle ter zake geldende wets- en verordeningsbepalingen."},{"id":"e3","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"Ditzelfde recht bezitten ook de Staat, de provincie en de gemeente ten aanzien van de gasvervoerinstallaties op hun openbaar domein opgericht."},{"id":"e4","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"De aldus verrichte wijzigingen geschieden op kosten van degene die de gasvervoerinstallatie exploiteert, indien zij zijn opgelegd hetzij terwille van de openbare veiligheid, hetzij terwille van de vrijwaring van het landschapsschoon, hetzij in het belang van een openbare dienst of van de waterlopen, kanalen en openbare wegen, hetzij wegens verandering in de toegangen tot de eigendommen gelegen langs de openbare weg."},{"id":"e5","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"In de andere gevallen komen de kosten ten laste van de Staat, de provincie of de gemeente; deze laatste kunnen dan een voorafgaande prijsberekening vragen; als er onenigheid is over de prijs van de uit te voeren werken, kunnen zij ze zelf uitvoeren."},{"id":"e6","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"heeft het Grondwettelijk Hof het achtste tot elfde lid van artikel 9 vernietigd"},{"id":"e7","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"Wanneer 's lands belang het vereist, heeft de Koning het recht de ligging of het"},{"id":"e8","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"De kosten van deze wijzigingen komen ten laste van degene die de gasvervoerinstallatie exploiteert."}],"actor":{"text":"The operator of the gas transport installation (cost bearer) and the State, province or municipality managing the public domain.","evidenceIds":["e3","e4"]},"action":{"text":"Where the public authority has the location or route of a transport installation on its public domain changed for one of the listed reasons (including public roads and waterways), the operator bears the cost; in other cases the authority bears it.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"The operator's works on the public domain follow the authorisation's conditions and all applicable laws and regulations.","evidenceIds":["e1","e2"]},{"text":"Second paragraph: where the national interest requires it, the King may have the location or route of the gas transport installation and the related works changed, at the operator's cost. The 'same right' of the State, province and municipality in the third paragraph is this right, for installations on their own public domain.","evidenceIds":["e7","e8","e3"]}],"exceptions":[{"text":"In the other cases the cost is borne by the State, province or municipality, which may ask for a prior price estimate and, if the price is disputed, carry out the works itself.","evidenceIds":["e5"]}],"timing":[{"text":"The Justel note records that the Constitutional Court annulled the eighth to eleventh paragraphs of art. 9 (inserted in 2014) in so far as they apply to regional public domain; the three paragraphs quoted here are the first to third paragraphs shown in the archived text, not the annulled ones.","evidenceIds":["e6"]}],"limitations":["Source: Act of 12 April 1965 on the transport of gaseous and other products by pipeline (Gas Act), consolidated Dutch text from the Justel database as archived (SHA-256 b9226473…f8e8; text updated to 20 July 2026 according to the title note). The archived extraction carries no version dates or IDs for this article. The act's scope is set by art. 2 (transport installations for supplying distribution system operators, large end customers of at least one million m³ per year, transit and the other listed purposes; hydrogen transport excluded by art. 2, § 5); it does not cover local distribution networks, which are regional matters. The authentic Belgian Official Gazette text and the other implementing royal decrees were not read. Follow-up 10 December 2026: the royal decree of 21 September 1988 on works near transport installations (pipelines-works-royal-decree-1988) was read; it sets a protected zone of 15 metres on either side of the installations, consultation of the central contact point, notice to the transport operators, trial trenches and a signed record before works in the zone, and is covered by separate propositions (lk-e2500539, lk-09c76cb5, lk-608832f4, lk-304408ba, lk-414514ef, lk-80ae8983, lk-dfe85876). The Justel extraction shows replacement characters (�) for some accented letters and no cleaner copy is archived, so affected sentences are described rather than quoted.","The archived text shows art. 9 with three paragraphs and a note that the Constitutional Court (judgment 08/2016 of 21 January 2016) annulled the eighth to eleventh paragraphs inserted by the act of 8 May 2014 in so far as they apply to regional public domain; the title note says arts. 9, 13 and 15/1 were amended by that act with effect from a date not yet fixed. The cost-allocation rules for relocations (definitions in art. 1, 47°-49°, and the compensation fund of art. 13/1) were not read in full. How the paragraphs in force relate to the inserted, partly annulled paragraphs was not established.","Relevant to a road-works contractor only indirectly: who pays for moving a transport pipeline in a public road project is settled between the authority and the operator.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-77eba064-8a55-49b9-bd5f-371e62b8cabf

- inputSha256: `30db9d5faac63af35c0c69ec0cf5bfb0d33a2ba3d32788ec4c423452b0922859`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-c5d4c5c2af0631f5aeed6dbb (context), ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (cited), ores-gas-connection-regulation-2014/p-5fda2126b1a9fa6c68cbafa4 (cited), ores-gas-connection-regulation-2014/p-172fe6b82095732212ead192 (cited), ores-gas-connection-regulation-2014/p-24afe0deb2d10f2ffdd56ce2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-77eba064-8a55-49b9-bd5f-371e62b8cabf","kind":"obligation","title":"ORES gas connection regulation (2014), section III.b: the meter is supplied, installed and owned by the GRD; in new buildings or buildings undergoing major renovation within the meaning of art. 26 § 3 of the Walloon gas decree that are occupied by several URDs, meters are individual (unless derogations under art. 26 § 3) and grouped, save exceptions; the meter room must meet legal rules, standards and prescriptions and stay dry, ventilated and unobstructed; the URD or owner keeps the seals and reports damage or anomalies to the GRD promptly; where the building is not near the public-domain boundary the GRD may, in compliance with arts. 61 § 1 and 95 § 4 of the R.T. Gaz, have the meter placed in an outside cabinet at the boundary at the URD's or owner's cost","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d0d127b90871b35f057e8c1f","quote":"Le volume de gaz prélevé est enregistré par un dispositif de comptage, conforme aux exigences\nimposées par les directives européennes et la législation belge transposant ces directives, qui est fourni\net installé par le GRD qui en fixe les caractéristiques et en a la propriété."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d0d127b90871b35f057e8c1f","quote":"Dans\nles immeubles neufs ou faisant l’objet de travaux de rénovation importants tels que définis par l’article\n26, §3 du décret et qui sont occupés par plusieurs URD, les dispositifs de comptage sont"},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-5fda2126b1a9fa6c68cbafa4","quote":"individualisés sauf dérogations visées à l’article 26 § 3 du Décret et placés groupés, sauf exceptions.\nLe local dans lequel le dispositif de comptage est installé doit respecter les dispositions légales,\nnormes et prescriptions.\nL'endroit dans lequel le dispositif de comptage et le raccordement sont installés, doit rester sec, aéré,\nne pas être encombré de manière telle que cela rendrait l’accès aux installations dangereux ou\ndifficile."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-5fda2126b1a9fa6c68cbafa4","quote":"L’URD ou le propriétaire de l'immeuble a la garde des scellés placés sur le dispositif de comptage. Il\navise le GRD dans le plus bref délai de toutes dégradations ou anomalies qu'il constaterait."},{"id":"e5","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-5fda2126b1a9fa6c68cbafa4","quote":"Si l’immeuble desservi par le branchement ne se situe pas à proximité immédiate de la limite avec le"},{"id":"e6","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-172fe6b82095732212ead192","quote":"domaine public, le GRD peut, dans le respect des articles 61, §1 et 95, §4 du R.T. Gaz, faire placer\nle dispositif de comptage à la limite du domaine public, dans un abri extérieur à ériger selon des\nmodalités convenues contractuellement entre le GRD et l’URD, par les soins et selon les tarifs\napplicables du GRD à charge de l’URD ou du propriétaire de l'immeuble qui en assurera l'entretien."}],"actor":{"text":"The URD or building owner (in a new or majorly renovated multi-occupancy building, in practice the developer or builder preparing the meter room) and ORES as GRD.","evidenceIds":["e2","e4"]},"action":{"text":"Provides a meter location that is legally compliant, dry, ventilated and unobstructed; in new or majorly renovated multi-user buildings plans individual, grouped meters; keeps the meter seals and reports damage or anomalies to the GRD promptly.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The meter is supplied and installed by the GRD, which fixes its characteristics and owns it.","evidenceIds":["e1"]},{"text":"Individual grouped meters apply to new buildings or buildings undergoing major renovation within the meaning of art. 26 § 3 of the decree and occupied by several URDs, save derogations under that article and exceptions.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"If the building is not in the immediate vicinity of the public-domain boundary, the GRD may, in compliance with arts. 61 § 1 and 95 § 4 of the R.T. Gaz, have the meter placed at that boundary in an outside cabinet, erected under terms agreed by contract between the GRD and the URD, by the GRD at its tariffs at the expense of the URD or owner, who maintains it.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Damage or anomalies to the meter are reported to the GRD as soon as possible.","evidenceIds":["e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","What counts as 'major renovation' follows art. 26 § 3 of the Walloon gas decree of 19 December 2002, which was not read; arts. 61 § 1 and 95 § 4 of the R.T. Gaz, which condition the outside cabinet, were not read either. p-172fe6b82095732212ead192 is a context passage.","For Flie: a renovation or new-build project could carry a checklist item 'meter room per GRD prescriptions' entered by the company; Flie must not certify the room.","Research proposition reviewed by Opus against the saved texts, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-94da6fb3-4d31-4292-a574-7fb0309b9213

- inputSha256: `f2ed4dbb560cbcfb0a20f42f8368da8a76d9ae1ccd4755d1df2ea146c4cb1c42`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-101938e5380559684cc1b6c2 (context), ores-gas-connection-regulation-2014/p-c5d4c5c2af0631f5aeed6dbb (cited), ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (cited), ores-gas-connection-regulation-2014/p-5fda2126b1a9fa6c68cbafa4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-94da6fb3-4d31-4292-a574-7fb0309b9213","kind":"obligation","title":"ORES gas connection regulation (2014), section III.a: the GRD sets the connection type from the requested flow, on the basis of the R.T. Gaz and the existing network; one installation may have only one connection; connection costs depend notably on the requested flow and are borne by the URD; the route in private land and the meter location are agreed on the GRD's proposal and, failing written detail, run straight and perpendicular to the road; the URD or holder of real rights grants the GRD the easements needed to lay and keep the connection; execution terms and lead times are given in the offer, which the GRD respects once accepted","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Une même installation ne peut avoir plus d’un raccordement"},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Les frais relatifs au raccordement sont définis notamment en fonction\ndu débit de raccordement demandé et à charge de l’URD."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Le tracé du raccordement en domaine privé ainsi que l’emplacement du dispositif de comptage est fixé\nde commun accord sur proposition du GRD. A défaut de précision écrite il est normalement en ligne\ndroite et perpendiculaire à la voirie et devra tenir compte des exigences techniques résultant des\nstandards mis en application."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"En ce qui concerne le tracé des installations de raccordement sis sur son terrain, l’URD ou le détenteur"},{"id":"e5","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d0d127b90871b35f057e8c1f","quote":"des droits réels concernés sur le fonds est tenu de concéder au GRD, selon des modalités convenues\nentre eux, les servitudes et/ou les droits de servitudes requis en vue d’assurer la pose et le maintien\nutile des installations concernées."},{"id":"e6","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d0d127b90871b35f057e8c1f","quote":"Les modalités d’exécution et les délais de réalisation d’un raccordement ou d’une adaptation d’un\nraccordement existant sont transmis à l’URD dans le cadre de l’offre qui lui est transmise. Pour\nl’exécution des travaux de raccordement, le GRD respectera les modalités de l’offre acceptée par\nl’URD."},{"id":"e7","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Le GRD définit, sur base des dispositions du R.T. GAZ et des caractéristiques du réseau existant, le\ntype de raccordement en fonction du débit de raccordement demandé."},{"id":"e8","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Le débit du raccordement est défini de commun accord entre le GRD et l’URD dans les limites du seuil\nde capacité fixé dans le R.T. Gaz."}],"actor":{"text":"The URD (or the holder of real rights in the land) requesting a new or adapted gas connection, and ORES as GRD.","evidenceIds":["e2","e4","e5"]},"action":{"text":"The URD bears the connection costs and grants the easements needed for laying and keeping the connection on its land; the route in private land and the meter location are agreed on the GRD's proposal; the GRD carries out the works under the accepted offer.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Failing written detail, the route in private land normally runs in a straight line perpendicular to the road and must respect the technical standards applied.","evidenceIds":["e3"]},{"text":"One installation may not have more than one connection.","evidenceIds":["e1"]},{"text":"The GRD sets the connection type on the basis of the R.T. Gaz and the characteristics of the existing network, according to the requested connection flow; the flow itself is agreed between the GRD and the URD within the capacity threshold of the R.T. Gaz.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Execution terms and lead times of a connection or adaptation are stated in the offer; the GRD follows the accepted offer.","evidenceIds":["e6"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","p-c5d4c5c2af0631f5aeed6dbb is a context passage before the assigned p-d0d127b90871b35f057e8c1f.","For Flie: a site or work order could record the accepted offer reference, the agreed route and planned connection date as company data; Flie must not treat the offer's lead time as a guaranteed date (see the late-connection proposition of this batch).","Research proposition reviewed by Opus against the saved texts, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4

- inputSha256: `e27a212911fd6d0f17788f3935086d37dead74bad9ab306fb6cad9c8c7150151`
- dependencyDigests: `{}`
- passages: pipelines-act-1965/p-12e29a511cc5fc53a9f5da48 (context), pipelines-act-1965/p-21ff3b2bb7fa13d8b42af425 (cited), pipelines-act-1965/p-d97d61ab7b28f7dd6632fde3 (context), pipelines-act-1965/p-10ffbbab1c1f6c49001eecea (context), pipelines-act-1965/p-b5ffa2b7f18fd23bd3d7e4b3 (cited), pipelines-act-1965/p-2f9ca5aeefd788a3ff215383 (cited), pipelines-act-1965/p-c77c30827c443fddf28b42cf (context), pipelines-act-1965/p-2f7609c7d50a594ee00b7c08 (cited), pipelines-act-1965/p-b8614dc5b71d595161424522 (context), pipelines-works-royal-decree-1988/p-cfa2db442a03726a42c2d2b1 (context), pipelines-works-royal-decree-1988/p-23a10ca2bb29e9230b5493b4 (cited), pipelines-works-royal-decree-1988/p-23be97f8ecf0ecb2ea793b70 (context), pipelines-act-1965/p-dfbde299ea804137a1d591a7 (context), pipelines-act-1965/p-3e56931c129aa21cdc0b316e (context), pipelines-act-1965/p-60d3ca0162820a8fb22442f2 (cited), pipelines-act-1965/p-ba6a0cbb4b4516e1cb61d956 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4","kind":"reference","title":"Act of 12 April 1965 on the transport of gaseous and other products by pipeline, art. 16, first paragraph, 8° (wording from 14 May 2016): the King sets the rules to be observed by everyone who carries out, has carried out or plans works near pipeline transport installations, which may impose safety obligations on those carrying out works, without prejudice to chapter V of the Well-being at Work Act of 4 August 1996; the royal decree of 21 September 1988 is based on it; art. 17/1 keeps those obligations alongside the permit holder's own duty of means; art. 20/1, § 2 lets the King attach criminal penalties of at most six months' imprisonment and a fine of €495.79 to provisions of implementing decrees He designates; separately, art. 17/2, § 1, 2° sets an administrative fine of €50 to €20,000 for breaching implementing decrees based on arts. 16 and 17, and art. 19 sets criminal penalties for breaching the Act's implementing decrees","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-act-1965","passageId":"p-21ff3b2bb7fa13d8b42af425","quote":"Voor de uitvoering van deze wet bepaalt de Koning onder meer :"},{"id":"e2","sourceId":"pipelines-act-1965","passageId":"p-21ff3b2bb7fa13d8b42af425","quote":"de voorschriften die moeten worden in acht genomen door eenieder die, in de nabijheid van vervoerinstallaties door middel van leidingen, werken uitvoert, doet uitvoeren of beoogt uit te voeren."},{"id":"e3","sourceId":"pipelines-act-1965","passageId":"p-21ff3b2bb7fa13d8b42af425","quote":"Deze voorschriften kunnen veiligheidsverplichtingen voorzien ten laste van de natuurlijke en rechtspersonen die werken uitvoeren in de nabijheid van leidingen, zonder afbreuk te doen aan de bepalingen van hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en haar uitvoeringsbesluiten."},{"id":"e4","sourceId":"pipelines-act-1965","passageId":"p-b5ffa2b7f18fd23bd3d7e4b3","quote":"Zonder afbreuk te doen aan de verplichtingen in hoofde van de betrokkenen bij de uitvoering van werken in de nabijheid van vervoerinstallaties bedoeld in het koninklijk besluit van 21 september 1988, moeten de vervoerinstallaties aan de interne en externe belastingen kunnen weerstaan waaraan zij kunnen worden onderworpen in normale bedrijfsomstandigheden zoals beschreven in de Technische Codes."},{"id":"e5","sourceId":"pipelines-act-1965","passageId":"p-2f7609c7d50a594ee00b7c08","quote":"De Koning kan strafsancties bepalen voor inbreuken op de bepalingen van de uitvoeringsbesluiten van deze wet die Hij aanduidt. Deze strafsancties mogen een gevangenisstraf van zes maanden en een geldboete van [1 495,79 euro]1 niet overschrijden."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-23a10ca2bb29e9230b5493b4","quote":"Gelet op de wet van 12 april 1965 betreffende het vervoer van gasachtige produkten en andere door middel van leidingen, inzonderheid op artikel 16, eerste lid, 8"},{"id":"e7","sourceId":"pipelines-act-1965","passageId":"p-2f9ca5aeefd788a3ff215383","quote":"De volgende personen worden bestraft met een administratieve geldboete van 50 tot 20.000 euro :"},{"id":"e8","sourceId":"pipelines-act-1965","passageId":"p-2f9ca5aeefd788a3ff215383","quote":"zij die de bepalingen van deze wet of een van de uitvoeringsbesluiten ervan die genomen zijn op basis van de artikelen 16 en 17 overtreden."},{"id":"e9","sourceId":"pipelines-act-1965","passageId":"p-60d3ca0162820a8fb22442f2","quote":"van deze wet en van de besluiten gesteld tot uitvoering van deze wet wordt gestraft met gevangenisstraf van acht dagen tot een maand en met geldboete van [1 2,48 euro tot 2.478,94 euro ]1, of met"}],"actor":{"text":"The King (federal government), for rules binding everyone who carries out, has carried out or plans works near pipeline transport installations.","evidenceIds":["e1","e2"]},"action":{"text":"Sets the rules to be observed for works near pipeline transport installations, which may include safety obligations for the natural and legal persons carrying out such works; the royal decree of 21 September 1988 cites art. 16, first paragraph, 8° as its legal basis.","evidenceIds":["e2","e3","e6"]},"conditions":[{"text":"The rules apply without prejudice to chapter V of the Well-being at Work Act of 4 August 1996 (temporary or mobile construction sites) and its implementing decrees.","evidenceIds":["e3"]},{"text":"The permit holder's duty that its installations withstand normal internal and external loads is a duty of means and applies without prejudice to the obligations of those involved in works near the installations under the royal decree of 21 September 1988.","evidenceIds":["e4"]}],"quantities":[{"text":"Criminal penalties the King may set for designated provisions of implementing decrees: at most six months' imprisonment and a fine of €495.79.","evidenceIds":["e5"]},{"text":"Art. 17/2, § 1, 2° (in force 14 June 2014): an administrative fine of €50 to €20,000 for those who breach the Act or one of its implementing decrees taken on the basis of arts. 16 and 17.","evidenceIds":["e7","e8"]},{"text":"Art. 19: breach \"(van artikel 22) van deze wet en van de besluiten gesteld tot uitvoering van deze wet\" is punished with eight days to one month of imprisonment and a fine of €2.48 to €2,478.94, or one of these; the scope of the words \"(van artikel 22)\" is not settled here.","evidenceIds":["e9"]}],"limitations":["Source: Act of 12 April 1965 on the transport of gaseous and other products by pipeline (Belgian Official Gazette 7 May 1965, numac 1965041214, in force 17 June 1965), Justel consolidation with text updates to 20 July 2026, as archived by the project (SHA-256 b9226473…5feec8e8), plain text without version IDs. The title note marks the Act repealed for the Walloon Region as regards environmental protection for installations covered by the decree of 11 March 1999; its effect on the cited articles was not verified. Amendment notes are as printed in the copy; the authentic Gazette texts were not verified.","The archived text of the royal decree of 21 September 1988 contains no article designating provisions for criminal penalties under art. 20/1, § 2. Justel's list of the 185 implementing decrees of the Act (`pipelines-act-1965-implementing-decrees-list`, a secondary source giving titles only, saved 10 December 2026) shows no decree made under art. 20/1, § 2; the only penalty decree in it is the royal decree of 15 March 1966 on penalties for breaches of gas-transport commitments (\"strafbepalingen die toepasselijk zijn in geval van niet-nakoming van de verbintenissen inzake gasvervoer\"), which predates art. 20/1 and, per the archive note of 10 December 2026, rests on art. 16, 7°. Such a designation may not exist; its absence is not proven. Independently of art. 20/1, § 2, the archived Act attaches sanctions to breaches of implementing decrees in art. 17/2, § 1, 2° (administrative fine) and art. 19 (criminal penalties), and the 1988 decree rests on art. 16, first paragraph, 8°; these two articles were added by the second reading of 10 December 2026, the first research pass having left them out. In art. 19 the words \"(van artikel 22)\", inserted by the Act of 29 April 1999, leave open whether the article covers every implementing decree or only art. 22 and its decrees. That reading, how the administrative fine and the criminal penalty relate, who the offender is for a given breach of the 1988 decree, the designation of the competent officials (art. 17/2, § 2) and the criminal-law surcharge multiplier were not established.","Art. 16 also appears in a separate version for the Brussels-Capital Region in the copy (passage p-d97d61ab7b28f7dd6632fde3), with point 3° repealed for Brussels as regards worksites; point 8° reads the same there.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-ae5b90a3-8dde-4fcd-b23b-16412aac8474

- inputSha256: `0219e9140bee64befd6edaaba2825f237c7325d64c4e46c8d52f0f3c4be61c53`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-2659f5d527a56564ad27c875 (context), ores-gas-connection-regulation-2014/p-98082d1ca5e5346e73a17eb1 (cited), ores-gas-connection-regulation-2014/p-1477f30d22ccc14c50cab5a0 (cited), ores-gas-connection-regulation-2014/p-8a744600f7d05cd998042faa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ae5b90a3-8dde-4fcd-b23b-16412aac8474","kind":"obligation","title":"ORES gas connection regulation (2014), section IV.h: the GRD removes a connection on a written request by registered letter from the building owner after checking no network user still uses it; only the GRD or a contractor it mandates may remove its part; the GRD may remove or disconnect a connection at the URD's cost for safety or fraud reasons or if unused for more than one year, after warning the owner; removal costs on written request of the URD or of the owner (if no URD uses it) or after the GRD's notification when unused for over a year are borne by the owner, while on request of the URD the disconnection and restoration costs in the property are borne by the URD","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-98082d1ca5e5346e73a17eb1","quote":"Tout raccordement peut être enlevé par le GRD sur demande écrite par lettre recommandée du\npropriétaire du bien immeuble et après vérification par le GRD que plus aucun utilisateur du réseau\nde distribution n’en fasse encore usage.\nSeul le GRD ou un entrepreneur mandaté par ce dernier peut enlever la partie du raccordement et\ndes équipements qui sont sa propriété."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-98082d1ca5e5346e73a17eb1","quote":"Le GRD a le droit, pour des raisons de sécurité ou de fraude, ou si le raccordement n’a plus été utilisé\ndepuis plus d’un an, d'enlever ou de déconnecter, aux frais de l’URD, tout raccordement, après en\navoir averti le propriétaire de l'immeuble"},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-1477f30d22ccc14c50cab5a0","quote":"demande écrite du propriétaire de l’immeuble concerné si aucun URD ne fait usage du raccordement,\nsoit conformément à une notification faite par le GRD au propriétaire au cas où l’URD ne fait plus\nusage du raccordement depuis plus d’un an, sont à charge du propriétaire de l’immeuble concerné."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-1477f30d22ccc14c50cab5a0","quote":"Lorsque l’enlèvement est effectué à la demande de l’URD, les frais de déconnexion d’un\nraccordement, ainsi que les frais de remise en état initial des locaux, des voies d’accès et des terrains\nsitués dans la propriété de l’URD ou du propriétaire de l’immeuble concerné après cet enlèvement\nsont à la charge de l’URD."},{"id":"e5","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-98082d1ca5e5346e73a17eb1","quote":"Les frais et les coûts d’enlèvement d’un raccordement exécuté soit à la demande écrite de l’URD, à la"}],"actor":{"text":"The building owner requesting removal of a gas connection (for example before demolition), and ORES as GRD.","evidenceIds":["e1"]},"action":{"text":"Requests removal by registered letter; the GRD removes the connection after checking that no network user still uses it; only the GRD or its mandated contractor removes the GRD's part.","evidenceIds":["e1"]},"conditions":[{"text":"The GRD may remove or disconnect a connection for safety or fraud reasons, or if it has not been used for more than one year, at the URD's cost after warning the owner.","evidenceIds":["e2"]}],"timing":[{"text":"Unused for more than one year allows removal or disconnection by the GRD after warning the owner.","evidenceIds":["e2"]}],"quantities":[{"text":"Removal costs are borne by the owner of the building where the removal is carried out at the written request of the URD, at the written request of the owner (if no URD uses the connection), or following the GRD's notification to the owner when the URD has not used the connection for more than a year.","evidenceIds":["e5","e3"]},{"text":"Where the removal is carried out at the URD's request, the disconnection costs and the costs of restoring rooms, access ways and land in the property are borne by the URD.","evidenceIds":["e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","p-1477f30d22ccc14c50cab5a0 is a context passage after the assigned p-98082d1ca5e5346e73a17eb1. Lead times for removal are not stated in the quoted text.","For Flie: a demolition project could track the removal request date and GRD confirmation as company-entered data.","The text puts the removal costs on the owner also where the URD asked in writing, then puts disconnection and restoration costs on the URD when the removal is at the URD's request, and the right of the GRD to remove for safety, fraud or non-use is 'aux frais de l’URD'; section IV.b adds that these costs are borne by 'the URD or the owner as the case may be'. Who finally pays in a given case is not settled by the quoted text.","Research proposition reviewed by Opus against the saved texts, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-df80d045-18eb-4208-b816-cbbd10fe8a13

- inputSha256: `a9cf4315d6a9679f8648cf6458e8d327b18e6c16778664b0e2ddde43c70511b1`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-58a6bc8b1d19e2083b736af4 (context), ores-gas-connection-regulation-2014/p-c97651b46759f330a4fc97fa (cited), ores-gas-connection-regulation-2014/p-ff3a578d47db1e14c5b70071 (context), ores-gas-connection-regulation-2014/p-13cc891a98fd29f5359b73ee (context), ores-gas-connection-regulation-2014/p-388df628274d6eee5a393b92 (cited), ores-gas-connection-regulation-2014/p-949e43d6201a99e054e98adb (cited), ores-gas-connection-regulation-2014/p-a32d53d3926363ec8b9cebb5 (cited), ores-gas-connection-regulation-2014/p-cdeeb8fae935f7906e796052 (cited), ores-gas-connection-regulation-2014/p-2659f5d527a56564ad27c875 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-df80d045-18eb-4208-b816-cbbd10fe8a13","kind":"prohibition","title":"ORES gas connection regulation (2014), sections IV.a, IV.b, IV.d and IV.f: unless otherwise agreed, the GRD owns the connection up to and including the meter; only the GRD maintains its part, and only the GRD or a contractor it mandates may place, modify, reinforce, move or remove it; only the GRD may operate the connection and any outside valves; the URD or owner may not move or reposition GRD equipment, must keep the connection on its land usable and not damage it or make access substantially harder; the URD or its delegate may, with all safety precautions, operate the valve in the meter set downstream of the meter unless sealed or contra-indicated; manoeuvres at the URD's request or caused by an incident in its installation are at its cost","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c97651b46759f330a4fc97fa","quote":"Sauf dérogation contractuelle, le GRD est exclusivement propriétaire du raccordement jusqu’au et y\ncompris le dispositif de comptage."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-388df628274d6eee5a393b92","quote":"Le GRD est seul habilité à réaliser l’entretien de la partie du raccordement qui est sa propriété. Seul\nle GRD ou un entrepreneur mandaté par ce dernier, peut placer, modifier, renforcer, déplacer ou\nenlever la partie du raccordement et des équipements qui sont sa propriété."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-388df628274d6eee5a393b92","quote":"l’URD ou le propriétaire du fonds est tenu d’assurer le maintien utile des\ninstallations concernées et veille à ne pas poser ou ne pas autoriser d’acte susceptible\nd’endommager l’ouvrage de raccordement ou / d’en rendre l’accès techniquement ou\néconomiquement sensiblement plus difficile."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-949e43d6201a99e054e98adb","quote":"Seul le GRD est autorisé à effectuer des interventions et/ou manœuvres sur l’ouvrage de\nraccordement.\nLes manœuvres de connexion au réseau et d’exploitation des appareils constitutifs du raccordement\nrelèvent de la compétence exclusive du GRD. Les vannes extérieures éventuelles ne peuvent être\nmanœuvrées que par le GRD."},{"id":"e5","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-a32d53d3926363ec8b9cebb5","quote":"L’URD ou la personne déléguée à cette fin par lui, peut en respectant toutes les mesures de\nprécaution requises relatives à la sécurité, actionner la vanne, située dans le dispositif de comptage\nen aval du compteur à l’exception cependant du cas où des scellés ont été posés ou en cas de\ncontre-indication émanant du GRD."},{"id":"e6","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-949e43d6201a99e054e98adb","quote":"Par contre les manœuvres réalisées par le GRD à la demande de l’URD ou à la suite d’un incident\ndont l’origine se trouve dans les installations de celui-ci sont à charge de ce dernier."},{"id":"e7","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-cdeeb8fae935f7906e796052","quote":"En particulier, l’’URD ou le cas échéant le propriétaire de l’immeuble concerné s’interdit tout\ndéplacement/modification de position des équipements du GRD, qu’il s’agisse du raccordement ou du\ndispositif de comptage."}],"actor":{"text":"Anyone other than the GRD or a contractor mandated by it, in particular the URD, the building owner and contractors working for them.","evidenceIds":["e2","e4","e7"]},"action":{"text":"May not place, modify, reinforce, move, remove or operate the GRD's part of the connection (up to and including the meter) or any outside valves, nor move or reposition the connection or meter; the URD or owner keeps the connection on its land usable and does not damage it or make access substantially harder.","evidenceIds":["e1","e2","e3","e4","e7"]},"conditions":[{"text":"The GRD owns the connection up to and including the meter, save contractual derogation.","evidenceIds":["e1"]}],"exceptions":[{"text":"The URD or a person it delegates may, observing all safety precautions, operate the valve in the meter set downstream of the meter, except where seals are fitted or the GRD has given a contrary instruction.","evidenceIds":["e5"]}],"quantities":[{"text":"Manoeuvres by the GRD at the URD's request or after an incident originating in the URD's installation are charged to the URD.","evidenceIds":["e6"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The text calls the URD's own valve 'la vanne, située dans le dispositif de comptage en aval du compteur'; section VIII.a/VIII.b (separate proposition) also allows the URD to operate the valve directly upstream of its access point and to rearm the pressure regulator; the two descriptions were not reconciled.","For Flie: a renovation work order near a gas meter could carry a note that moving the connection or meter is a GRD job to be requested; Flie must not plan such work as the company's own.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e8a45c5b-e92e-4329-9570-c2836e548b95

- inputSha256: `c98ae93a5803c9dbe3b1d01e4bddf8de421aecce0e56ca083789283f8af15805`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-949e43d6201a99e054e98adb (context), ores-gas-connection-regulation-2014/p-a32d53d3926363ec8b9cebb5 (cited), ores-gas-connection-regulation-2014/p-cdeeb8fae935f7906e796052 (cited), ores-gas-connection-regulation-2014/p-2659f5d527a56564ad27c875 (cited), ores-gas-connection-regulation-2014/p-98082d1ca5e5346e73a17eb1 (cited), ores-gas-connection-regulation-2014/p-1477f30d22ccc14c50cab5a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e8a45c5b-e92e-4329-9570-c2836e548b95","kind":"obligation","title":"ORES gas connection regulation (2014), sections IV.e and IV.f: where works near the connection by or for the URD or building owner may damage or affect it or other parts of the network, they must consult the GRD beforehand; before works or tests on its installations the URD communicates its safety prescriptions to the GRD staff; the URD or owner informs third parties of the connection and network installations on the occasion of works or of a change of real rights such as a sale; it takes all precautions to avoid damage to the connection and, in particular before demolition of the building, asks the GRD beforehand to remove the connection at the owner's cost; it informs the GRD immediately of any damage or non-conformity it can reasonably see and reports damage to the connection to its insurer after a loss","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-a32d53d3926363ec8b9cebb5","quote":"Sans préjudice des dispositions légales et/ou règlementaires en la matière, lorsque des travaux à\nexécuter à proximité du raccordement par ou pour le compte de l’URD ou du propriétaire de\nl’immeuble, risquent d’endommager ou d’influencer le raccordement ou d’autres parties du réseau de"},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-cdeeb8fae935f7906e796052","quote":"distribution l’URD ou le propriétaire de l’immeuble doit se concerter au préalable avec le GRD.\nL’URD (ou le propriétaire de l’immeuble) est tenu d’informer les tiers de l’existence des installations\nde raccordement ou du réseau que ce soit à l’occasion de travaux ou d’une modification des droits\nréels sur l’immeuble comme par exemple une cession immobilière."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-cdeeb8fae935f7906e796052","quote":"L’URD ou le cas échéant le propriétaire de l’immeuble concerné a l’obligation de prendre toutes les\nprécautions nécessaires et utiles pour éviter tout dommage au raccordement. Le cas échéant, en\nparticulier en vue de la démolition de l’immeuble, il demandera préalablement au GRD l’enlèvement"},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-2659f5d527a56564ad27c875","quote":"du raccordement, aux frais du propriétaire de l’immeuble.\nIl incombe à l’URD ou le cas échéant au propriétaire de l'immeuble concerné d'informer\nimmédiatement le GRD de toute avarie, dommage, altération ou inadaptation aux prescriptions\nlégales qu'il est raisonnablement en mesure de constater."},{"id":"e5","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-2659f5d527a56564ad27c875","quote":"l’URD ou le cas échéant\nle propriétaire de l’immeuble concerné est tenu de se concerter avec le GRD si le réseau de\ndistribution risque d’être endommagé à l’occasion de travaux qu’il envisage à proximité du\nraccordement."},{"id":"e6","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-a32d53d3926363ec8b9cebb5","quote":"Avant l’exécution de travaux ou avant l’accomplissement d’essais sur ses installations, l’URD est tenu\nde communiquer ses prescriptions de sécurité éventuellement applicables aux personnes et aux\nbiens, aux préposés du GRD qui effectuent ou assistent auxdits travaux ou essais."},{"id":"e7","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-98082d1ca5e5346e73a17eb1","quote":"En cas de sinistre de l'immeuble, il incombe à l’URD ou le cas échéant au propriétaire de l’immeuble\nconcerné de signaler à sa compagnie d'assurance les détériorations survenues au raccordement."}],"actor":{"text":"The URD or building owner, including works carried out for them by a contractor near the gas connection.","evidenceIds":["e1","e2"]},"action":{"text":"Consults the GRD beforehand on works near the connection that may damage or affect it or the network; takes all precautions to avoid damage; before demolition asks the GRD to remove the connection; informs third parties (for example contractors or buyers) of the connection and network installations.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The duty to consult applies where the works, by or on behalf of the URD or owner, risk damaging or affecting the connection or other parts of the network.","evidenceIds":["e1","e5"]},{"text":"Before works or tests on its installations, the URD communicates any safety prescriptions applicable to persons and property to the GRD staff carrying out or attending them.","evidenceIds":["e6"]}],"timing":[{"text":"Removal of the connection is requested from the GRD before demolition of the building.","evidenceIds":["e3","e4"]},{"text":"Damage, alteration or non-conformity the URD or owner can reasonably see is reported to the GRD immediately.","evidenceIds":["e4"]},{"text":"After a loss affecting the building, the URD or owner reports damage to the connection to its insurer.","evidenceIds":["e7"]}],"quantities":[{"text":"Removal before demolition is at the building owner's cost.","evidenceIds":["e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Sector rules for works near underground pipes (Walloon cable-and-pipe plan consultation, federal rules on gas transport near pipelines) were not read; this contractual duty does not replace them.","Reporting a loss to the insurer (p-98082d1ca5e5346e73a17eb1) is included as a related duty.","For Flie: a demolition or excavation work order could carry a checklist item 'gas connection removal requested from GRD / GRD consulted', with dates and references entered by the company; Flie must not mark the connection as removed or safe.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-ec0bef12-e136-4d8e-b625-e7de940cacb0

- inputSha256: `504cd3bb83c6212eae05a1e76c198e07d47a096a5fd44223213ad8a031add24f`
- dependencyDigests: `{}`
- passages: pipelines-act-1965/p-d8a992b53d90a8d0e00b9176 (context), pipelines-act-1965/p-d8a999ae06461bc0ec502cde (cited), pipelines-act-1965/p-a3a03e43e7e0f39852745745 (context), pipelines-act-1965/p-f6c2b17e6745f9a833369df0 (context), pipelines-act-1965/p-4cbd1e477b77cb159f0f21bb (cited), pipelines-act-1965/p-e7a45e71836b8e18e62d674b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ec0bef12-e136-4d8e-b625-e7de940cacb0","kind":"prohibition","title":"Gas Act of 12 April 1965, art. 11 (as amended by the act of 8 May 2014, from 1 March 2017): the use for which the public domain or partly occupied private land is intended must be respected; the occupation by a gas transport installation does not dispossess, but forms a legal easement of public utility that prohibits any act that may damage the gas transport installation or its operation","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"pipelines-act-1965","passageId":"p-d8a999ae06461bc0ec502cde","quote":"Deze bezetting brengt generlei bezitsberoving mee, maar vormt een wettelijke erfdienstbaarheid van openbaar nut die elke daad verbiedt welke de gasvervoerinstallatie of de exploitatie ervan kan schaden."},{"id":"e2","sourceId":"pipelines-act-1965","passageId":"p-d8a999ae06461bc0ec502cde","quote":"<W 2014-05-08/23, art. 25, 035; Inwerkingtreding : 01-03-2017 (KB 2016-12-01/37, art. 31, 1"},{"id":"e3","sourceId":"pipelines-act-1965","passageId":"p-4cbd1e477b77cb159f0f21bb","quote":"De bouw en de exploitatie van vervoerinstallaties zijn aan de voorschriften van deze wet onderworpen indien deze installaties zijn bestemd of worden gebruikt :"}],"actor":{"text":"Anyone acting on public domain or private land occupied by a gas transport installation (for example a contractor excavating near a high-pressure transport pipeline).","evidenceIds":["e1"]},"action":{"text":"Must not perform any act that may damage the gas transport installation or its operation.","evidenceIds":["e1"]},"conditions":[{"text":"The land is occupied by a transport installation within the act's scope (art. 2, § 1: installations for supplying distribution system operators, large end customers and the other listed purposes).","evidenceIds":["e3"]}],"timing":[{"text":"The first sentence of art. 11 was replaced by the act of 8 May 2014, art. 25, in force from 1 March 2017 according to the Justel note.","evidenceIds":["e2"]}],"limitations":["Source: Act of 12 April 1965 on the transport of gaseous and other products by pipeline (Gas Act), consolidated Dutch text from the Justel database as archived (SHA-256 b9226473…f8e8; text updated to 20 July 2026 according to the title note). The archived extraction carries no version dates or IDs for this article. The act's scope is set by art. 2 (transport installations for supplying distribution system operators, large end customers of at least one million m³ per year, transit and the other listed purposes; hydrogen transport excluded by art. 2, § 5); it does not cover local distribution networks, which are regional matters. The authentic Belgian Official Gazette text and the other implementing royal decrees were not read. Follow-up 10 December 2026: the royal decree of 21 September 1988 on works near transport installations (pipelines-works-royal-decree-1988) was read; it sets a protected zone of 15 metres on either side of the installations, consultation of the central contact point, notice to the transport operators, trial trenches and a signed record before works in the zone, and is covered by separate propositions (lk-e2500539, lk-09c76cb5, lk-608832f4, lk-304408ba, lk-414514ef, lk-80ae8983, lk-dfe85876). The Justel extraction shows replacement characters (�) for some accented letters and no cleaner copy is archived, so affected sentences are described rather than quoted.","The concrete precautions for works near transport pipelines (prior information of the operator, safety zones, supervision) are in the royal decree of 21 September 1988 (read on 10 December 2026, separate propositions named above) and regional cable-and-pipeline information rules (in Flanders KLIP, in Wallonia and Brussels other portals), which are not read here; this proposition states only the general prohibition in the act. Art. 11's second and third paragraphs read '...' (repealed).","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b8749ff0e5f6ca8552a7fcab (context by lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec)

```text
Artikel 1. Dit besluit wordt aangehaald als: de Veiligheidscode Aardgasdistributie van 2026.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-63b97ce200a8237d7528ffbd (cited by lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec)

```text
Art. 2. In dit besluit wordt verstaan onder:
1� aansluiting: de dienstleiding en de meter;
2� aansluitingspunt: de fysieke plaats van het punt waar de aansluiting is verbonden met de aardgasdistributieleiding of de verdeelleiding van het gesloten distributienet voor aardgas;
3� bedrijfsdruk: de druk van het aardgasdistributienet onder normale bedrijfsvoorwaarden, die altijd lager dan of gelijk aan de maximale bedrijfsdruk is;
4� bestaande distributie-installatie: het geheel of een deel van een distributie-installatie dat in gebruik genomen of ontworpen is v��r de inwerkingtreding van deze veiligheidscode;
5� bijzondere technische bepalingen: de bijzondere technische bepalingen, vermeld in artikel 75 van dit besluit;
6� binneninstallatie: de leiding met toebehoren na de meter;
7� componenten: constructie-elementen van een distributie-installatie;
8� derde: elke persoon die in de hoedanigheid van ontwerper, bouwheer of aannemer, vermeld in artikel 1, 2� tot en met 4�, van het koninklijk besluit van 21 september 1988 betreffende de voorschriften en de verplichtingen van raadpleging en informatie bij het uitvoeren van werken in de nabijheid van installaties van vervoer van gasachtige en andere produkten door middel van leidingen, een ontwerp van bouwplaats opmaakt, het doet uitvoeren of zelf uitvoert in de nabijheid van leidingen;
9� dienstleiding: de leiding die de verbinding vormt tussen de distributieleiding, vanaf het aansluitingspunt, en de meter;
10� distributie-installatie: de leidingen, de stations, de opslagmiddelen, de gebouwen, de machines, en in het algemeen, alle toestellen en elementen die nodig zijn voor de aardgasdistributie;
11� distributieleiding: de leiding gelegen tussen de stations en de dienstleiding;
12� distributienetbeheerder: de aardgasdistributienetbeheerder, vermeld in artikel 1.1.3, 7�, van het Energiedecreet van 8 mei 2009;
13� distributienetgebruiker: de netgebruiker, vermeld in artikel 1.1.3, 91� /1, van het Energiedecreet van 8 mei 2009, die aardgas injecteert op of afneemt van een distributienet;
14� druk: de druk die gemeten wordt boven de atmosferische druk, ook overdruk genoemd;
15� groot incident: een incident met een of meer van volgende gevolgen:
a) een brand of explosie;
b) een overlijden of ernstige verwondingen;
c) materi�le schade die de integriteit van de distributie-installatie in gevaar kan brengen;
d) ernstige materi�le schade bij derden;
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b18340795e56ad625a163684 (context by lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec)

```text
e) een langdurige onderbreking van de aardgastoevoer naar een groot aantal distributienetgebruikers;
f) beschadiging van een middendrukleiding, categorie C, met lekkage tot gevolg;
g) verontrusting van de publieke opinie;
h) elke andere gebeurtenis waarover de distributienetbeheerder het nuttig acht om de toezichthouders te informeren;
16� incident: een ongewenste gebeurtenis met betrekking tot een distributie-installatie;
17� KLIP: het Kabel en Leiding Informatie Portaal, vermeld in artikel 2, � 1, 1�, van het KLIP-decreet van 14 maart 2008;
18� kunstwerk: een door de mens vervaardigd bouwwerk waarvan bewoning niet de hoofdfunctie is;
19� lagedrukdistributieleiding: distributieleiding waarvan de maximale bedrijfsdruk geen honderd mbar overschrijdt;
20� leiding: het deel van een distributie-installatie dat bestemd is voor de distributie van aardgas, met inbegrip van zowel de distributieleiding als de dienstleiding;
21� maximale bedrijfsdruk: de maximumdruk waarbij een systeem onder normale bedrijfsvoorwaarden continu uitgebaat kan worden;
22� middendrukdistributieleiding: distributieleiding waarvan de maximale bedrijfsdruk meer dan honderd mbar bedraagt zonder zestien bar te overschrijden;
23� middendrukleiding, categorie C: leiding waarvan de maximale bedrijfsdruk meer dan vijf bar bedraagt zonder zestien bar te overschrijden;
24� nieuwe distributie-installatie: het geheel of een deel van een distributie-installatie ontworpen vanaf de inwerkingtreding van dit besluit;
25� normale bedrijfsvoorwaarden: de afwezigheid van storing in enig apparaat of in enig regelsysteem;
26� noodplan: het noodplan, vermeld in artikel 70;
27� station: een installatie waarvan de belangrijkste functie het regelen van het debiet of de druk, het meten, het verwerken of het beheren van de stromen is;
28� toezichthouders: de personen, vermeld in artikel 16.1.3, � 3, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
29� werken: werken die onder, op of boven domeingoederen of private goederen worden uitgevoerd en distributie-installaties kunnen schaden.
Afdeling 2. - Toepassingsgebied
```

### pipelines-works-royal-decree-1988 p-0d7bd2b5b1c5ac751ee5298f (context by lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec)

```text
Tekst
HOOFDSTUK I. - Begripsbepalingen.
```

### pipelines-works-royal-decree-1988 p-e306bcb22b1291ec6570a257 (cited by lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec)

```text
Artikel 1.[1 Voor de toepassing van dit besluit wordt verstaan onder:
1� de werken: alle werken die onder, op of boven openbaar domein of particuliere eigendommen worden uitgevoerd en vervoerinstallaties kunnen schaden, onder meer het bouwen, het afbreken, het aanleggen van draineerbuizen, het diepploegen en diepwoelen, uitgraven of uitvoeren van grondwerk op een diepte van meer dan vijftig centimeter, het aanaarden, het boren, het persen, het inheien van palen of schuttingsplanken, het opstapelen op de grond van zware voorwerpen, het wijzigen van het grondprofiel, het aanplanten of verwijderen van diepwortelende planten, mijn-, graverij- of groefwerken, het verkeer met zware werktuigen buiten de hiervoor aangelegde wegen, het gebruik van springstoffen, het ruimen van grachten;
2� de bouwheer: elke natuurlijke of rechtspersoon die beslist werken te verwezenlijken, ongeacht of die voor het ontwerp of de uitvoering van de werken een beroep doet op derden;
3� de ontwerper: elke natuurlijke persoon of rechtspersoon belast met de studie van de uit te voeren werken en het opstellen van een ontwerp;
4� de aannemer: elke natuurlijke persoon of rechtspersoon die werken uitvoert, hetzij voor eigen rekening, hetzij voor rekening van een bouwheer doch buiten een arbeidsovereenkomst;
5� de vervoerder: de houder van een vervoersvergunning;
6� de beschermde zone: de zone die de vervoerinstallaties inkadert op 15 meter aan weerszijden van hun inplanting, in voorkomend geval uitgebreid tot de zone waar de uitvoering van de werken de stabiliteit van de voormelde zone of de integriteit van de vervoerinstallaties kan schaden, uitgezonderd voor de toepassing van hoofdstuk III waar de beschermde zone 15 meter aan weerszijden van de vervoerinstallaties bedraagt, of kleinere breedte zoals overeengekomen tussen de vervoerder en de uitbater van ondergrondse bouwwerken van openbaar nut;
7� de uitbater van ondergrondse bouwwerken van openbaar nut: de uitbater van ondergrondse bouwwerken aangewend als openbare nutsvoorzieningen, die regelmatige en veelvuldige ingrepen vergen, te weten de netten van de distributiediensten van water, elektriciteit, gas, stoom, warmte en warmwater, de netten van stadsverwarming, de netten van teledistributie en telecommunicatie, de rioleringsnetten, en de netten voor vervoer van elektriciteit door middel van ondergrondse kabels;
8� het centraal meldpunt: de internettoepassing die als doel heeft iedereen die werken plant de mogelijkheid te geven zich te informeren over de aanwezigheid van vervoersinstallaties in de nabijheid van de bedoelde werken; deze toepassing mag enkel worden ge�xploiteerd door rechtspersonen die hiervoor zijn aangesteld door de minister bevoegd voor Energie. Met "centraal meldpunt" wordt ook bedoeld een met het centraal meldpunt verbonden en door een bevoegde gewestelijke overheid erkende internettoepassing met gelijkaardige doelstelling;
9� de kleine geplande werken: de werken zoals die van aansluiting, onderhoud, controle, bescherming en opzoeking, waarvoor enkel uitgravingen van geringe omvang nodig zijn. Het diepwoelen, diepploegen en het ruimen van grachten zijn eveneens kleine geplande werken;
10� de herstellingswerken die spoed eisen: elke interventie als reactie op een incident dat de veiligheid van personen of goederen in het gedrang brengt, of voor het behoud van de openbare dienstverlening. Worden onder andere beschouwd als herstellingswerken die spoed eisen: het lek op een water- of gasleiding, de onderbreking van een netwerk, een elektrisch incident, het dreigend risico van een incident op een kabel of leiding, de verzakking van de wegenis;
11� het manueel werken: het werken zonder hulpmiddelen die aangedreven zijn door een externe energiebron. Het werken met een zuigwagen met een zachte kop wordt gelijkgesteld met manueel werken;
12� de technische code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen: de code zoals goedgekeurd door het ministerieel besluit van 7 juni 2017 tot goedkeuring van de Technische Code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen.]1
----------
(1)<KB 2019-04-22/17, art. 1, 004; Inwerkingtreding : 01-07-2019>
HOOFDSTUK II. - Uitvoering van werken in een beschermde zone in het algemeen.
```

### pipelines-works-royal-decree-1988 p-d706e4d2bb6c0e5462a4b30c (context by lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec)

```text
Art. 2.[1 De bepalingen van dit hoofdstuk zijn van toepassing wanneer de werken niet onder hoofdstuk III vallen.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-act-1965 p-d8a999ae06461bc0ec502cde (cited by lk-52fd9287-2776-4a49-8e1d-2a1bf65c4c31, lk-ec0bef12-e136-4d8e-b625-e7de940cacb0)

```text
Art. 11.[1 Het gebruik waartoe het openbaar domein of priv�terreinen die gedeeltelijk worden bezet, is bestemd, moet worden ge�erbiedigd.]1 Deze bezetting brengt generlei bezitsberoving mee, maar vormt een wettelijke erfdienstbaarheid van openbaar nut die elke daad verbiedt welke de gasvervoerinstallatie of de exploitatie ervan kan schaden.
[1 ...]1.
[1 ...]1.
----------
(1)<W 2014-05-08/23, art. 25, 035; Inwerkingtreding : 01-03-2017 (KB 2016-12-01/37, art. 31, 1�)>
```

### pipelines-act-1965 p-a3a03e43e7e0f39852745745 (cited by lk-52fd9287-2776-4a49-8e1d-2a1bf65c4c31, lk-ec0bef12-e136-4d8e-b625-e7de940cacb0)

```text
Art. 12.[1 De eigenaar van het private erf dat met de erfdienstbaarheid zoals voorzien in artikel 11 is bezwaard, kan binnen de termijn door de Koning bepaald, aan de minister laten weten dat hij aan de gerechtigde van die erfdienstbaarheid vraagt het bezette gedeelte van het terrein aan te kopen.
Wanneer tussen de eigenaar van het bezwaarde erf en de houder van een vervoervergunning geen overeenstemming wordt bereikt over een verkoop in der minne, is het hiernavolgende artikel 14 van toepassing.
De vervoerinstallaties moeten worden verplaatst of, zo nodig, weggenomen op verzoek van de eigenaar van het bezwaarde erf of van degene die het recht heeft om er bouwwerken op uit te voeren of om het te omsluiten met een ondoordringbare muur of omheining.
Indien de betrokkenen waarvan sprake in het derde lid dit recht uitoefenen zonder de verplaatsing of het wegnemen van de vervoerinstallaties te eisen, behoudt de gerechtigde op de erfdienstbaarheid het recht om het toezicht op deze installaties uit te oefenen en om de werken uit te voeren die nodig zijn voor hun werking, hun onderhoud en hun herstelling.
De kosten veroorzaakt door het verplaatsen of wegnemen van de vervoerinstallaties komen ten laste van de gerechtigde op de erfdienstbaarheid; echter, de in het derde lid vermelde personen moeten minstens zes maanden voor zij de voorgenomen werken aanvangen, de gerechtigde op de erfdienstbaarheid hiervan schriftelijk verwittigen.]1
----------
(1)<W 2014-05-08/23, art. 26, 035; Inwerkingtreding : 01-03-2017 (KB 2016-12-01/37, art. 31, 1�)>
```

### pipelines-act-1965 p-501d06a2775a9bbc231b24fe (context by lk-52fd9287-2776-4a49-8e1d-2a1bf65c4c31)

```text
Art. 13. De gerechtigde op de erfdienstbaarheid, bepaald in artikel 11, is verplicht een vergoeding te betalen aan de eigenaar van het erf dat met deze erfdienstbaarheid bezwaard is of aan hen die de werkelijke rechten bezitten welke aan dit erf verbonden zijn.
Deze vergoeding kan ineens uitbetaald worden, en geldt dan als een forfaitaire vergoeding; zij kan ook worden uitbetaald in de vorm van een jaarlijkse vooruit te betalen uitkering.
De (houder van een vervoervergunning) moet bovendien de schade vergoeden die berokkend wordt door de werken welke hij uitvoert voor de oprichting of gedurende de exploitatie van zijn gasvervoerinstallaties, alsook de schade aan derden berokkend, hetzij uit hoofde van de werken, hetzij door de benuttiging van het erf dat met de erfdienstbaarheid bezwaard is; de vergoedingen voor de berokkende schade komen volledig ten laste van deze houder; zij zijn verschuldigd aan de personen aan wie de schade berokkend wordt; hun bedrag wordt vastgesteld hetzij in der minne, hetzij door de rechtbanken. <W 1999-04-29/43, art. 8, 003; Inwerkingtreding : 05-06-2002>
```

### pipelines-act-1965 p-819c7dab541423cbc8eb333a (context by lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281)

```text
Art. 8/7. [1 Onder voorbehoud van artikel 4 worden alle vervoerinstallaties, ongeacht de begunstigde ervan, en alle werken uitgevoerd voor de aanleg en de uitbating van deze installaties, op onweerlegbare wijze geacht van openbaar nut te zijn.
De Koning bepaalt de nadere regels van het eerste lid van dit artikel.]1
----------
(1)<Ingevoegd bij W 2014-05-08/23, art. 22, 035; Inwerkingtreding : 01-03-2017>
```

### pipelines-act-1965 p-cc91632bf9e2dcbf906b81a5 (cited by lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281)

```text
Art. 9.De (houder van een vervoervergunning) heeft het recht alle werken uit te voeren, onder, op of boven het openbaar domein, die nodig zijn voor de oprichting, de werking en het onderhoud in goede staat van de gasvervoerinstallaties. Deze werken moeten worden uitgevoerd overeenkomstig (de voorwaarden die in de vervoervergunning zijn vermeld), en met inachtneming van alle ter zake geldende wets- en verordeningsbepalingen. <W 1999-04-29/43, art. 8, 003; Inwerkingtreding : 05-06-2002>
Wanneer 's lands belang het vereist, heeft de Koning het recht de ligging of het trac� van de gasvervoerinstallatie en de desbetreffende werken te doen wijzigen. De kosten van deze wijzigingen komen ten laste van degene die de gasvervoerinstallatie exploiteert.
Ditzelfde recht bezitten ook de Staat, de provincie en de gemeente ten aanzien van de gasvervoerinstallaties op hun openbaar domein opgericht. De aldus verrichte wijzigingen geschieden op kosten van degene die de gasvervoerinstallatie exploiteert, indien zij zijn opgelegd hetzij terwille van de openbare veiligheid, hetzij terwille van de vrijwaring van het landschapsschoon, hetzij in het belang van een openbare dienst of van de waterlopen, kanalen en openbare wegen, hetzij wegens verandering in de toegangen tot de eigendommen gelegen langs de openbare weg. In de andere gevallen komen de kosten ten laste van de Staat, de provincie of de gemeente; deze laatste kunnen dan een voorafgaande prijsberekening vragen; als er onenigheid is over de prijs van de uit te voeren werken, kunnen zij ze zelf uitvoeren.
(NOTA : bij arrest nr 08/2016 van 21-01-2016 (B.St. 17-03-2016, p. 18178), heeft het Grondwettelijk Hof het achtste tot elfde lid van artikel 9 vernietigd, ingevoegd bij artikel 23 van W 2014-05-08/23, in zoverre zij van toepassing zijn op het openbaar domein bedoeld in artikel 6, � 1, X, eerste lid, 1� tot 5�, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen)
```

### pipelines-act-1965 p-d8a992b53d90a8d0e00b9176 (context by lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281, lk-ec0bef12-e136-4d8e-b625-e7de940cacb0)

```text
Art. 10.Na onderzoek kan de Koning van openbaar nut verklaren het oprichten van een gasvervoerinstallatie onder, op of boven [1 het geheel of een deel van de private niet bebouwde gronden en die niet volledig omsloten zijn met een ondoordringbare muur of omheining]1.
Deze verklaring van openbaar nut verleent aan (de houder van een vervoervergunning), ten voordele van wie zij wordt gedaan, het recht gasvervoerinstallaties op te richten onder, op of boven deze private gronden, het toezicht op deze installaties te houden en de werken uit te voeren die nodig zijn voor de werking en het onderhoud ervan, onder de voorwaarden welke in die verklaring zijn genoemd. <W 1999-04-29/43, art. 8, 003; Inwerkingtreding : 05-06-2002>
[1 met de uitvoering van de werken van aanleg van de vervoerinstallatie mag slechts een aanvang worden genomen]1 twee maanden nadat de belanghebbende eigenaars en huurders op de hoogte zijn gebracht bij ter post aangetekend schrijven.
----------
(1)<W 2014-05-08/23, art. 24, 035; Inwerkingtreding : 01-03-2017 (KB 2016-12-01/37, art. 31, 1�)>
```

### ores-gas-connection-regulation-2014 p-c5d4c5c2af0631f5aeed6dbb (cited by lk-77eba064-8a55-49b9-bd5f-371e62b8cabf, lk-94da6fb3-4d31-4292-a574-7fb0309b9213)

```text
le dépassement de la capacité de raccordement, le manquement aux lois du service public et aux
dispositions légales ou réglementaires qui ont un caractère d’ordre public ou visent la sécurité
publique.
III. DISPOSITIONS PREALABLES AU RACCORDEMENT
III.a. Type de raccordement
Le GRD définit, sur base des dispositions du R.T. GAZ et des caractéristiques du réseau existant, le
type de raccordement en fonction du débit de raccordement demandé.
Une même installation ne peut avoir plus d’un raccordement
Le débit du raccordement est défini de commun accord entre le GRD et l’URD dans les limites du seuil
de capacité fixé dans le R.T. Gaz. Les frais relatifs au raccordement sont définis notamment en fonction
du débit de raccordement demandé et à charge de l’URD.
Le tracé du raccordement en domaine privé ainsi que l’emplacement du dispositif de comptage est fixé
de commun accord sur proposition du GRD. A défaut de précision écrite il est normalement en ligne
droite et perpendiculaire à la voirie et devra tenir compte des exigences techniques résultant des
standards mis en application.
Le reste du tracé du raccordement, les emplacements et caractéristiques de ses pièces constitutives
sont choisis par le GRD de telle façon que la sécurité générale, la conservation, le fonctionnement
régulier des éléments constitutifs du raccordement et des accessoires soient assurés et que les relevés
de consommation, la surveillance, la vérification et l'entretien puissent se faire aisément.
En ce qui concerne le tracé des installations de raccordement sis sur son terrain, l’URD ou le détenteur
```

### ores-gas-connection-regulation-2014 p-d0d127b90871b35f057e8c1f (cited by lk-77eba064-8a55-49b9-bd5f-371e62b8cabf, lk-94da6fb3-4d31-4292-a574-7fb0309b9213)

```text
des droits réels concernés sur le fonds est tenu de concéder au GRD, selon des modalités convenues
entre eux, les servitudes et/ou les droits de servitudes requis en vue d’assurer la pose et le maintien
utile des installations concernées.
Les modalités d’exécution et les délais de réalisation d’un raccordement ou d’une adaptation d’un
raccordement existant sont transmis à l’URD dans le cadre de l’offre qui lui est transmise. Pour
l’exécution des travaux de raccordement, le GRD respectera les modalités de l’offre acceptée par
l’URD.
III.b. Dispositifs de comptage
Tout point d’accès au réseau de distribution comporte un dispositif de comptage pour déterminer le
prélèvement de gaz en ce point d’accès au réseau de distribution. Le dispositif de comptage et les
données de comptage ont pour but de pouvoir réaliser la facturation des quantités d’énergies prélevées.
Le volume de gaz prélevé est enregistré par un dispositif de comptage, conforme aux exigences
imposées par les directives européennes et la législation belge transposant ces directives, qui est fourni
et installé par le GRD qui en fixe les caractéristiques et en a la propriété.
Le GRD ou la personne qu’il désigne est, pour le réseau de distribution où il est établi comme
gestionnaire, le seul fondé à mettre des équipements de mesure à disposition, à les placer, à les
étendre, à les entretenir et à les exploiter.
L’emplacement du dispositif de comptage est fixé de commun accord sur proposition du GRD. Dans
les immeubles neufs ou faisant l’objet de travaux de rénovation importants tels que définis par l’article
26, §3 du décret et qui sont occupés par plusieurs URD, les dispositifs de comptage sont
```

### ores-gas-connection-regulation-2014 p-5fda2126b1a9fa6c68cbafa4 (cited by lk-77eba064-8a55-49b9-bd5f-371e62b8cabf, lk-94da6fb3-4d31-4292-a574-7fb0309b9213)

```text
individualisés sauf dérogations visées à l’article 26 § 3 du Décret et placés groupés, sauf exceptions.
Le local dans lequel le dispositif de comptage est installé doit respecter les dispositions légales,
normes et prescriptions.
L'endroit dans lequel le dispositif de comptage et le raccordement sont installés, doit rester sec, aéré,
ne pas être encombré de manière telle que cela rendrait l’accès aux installations dangereux ou
difficile.
L’URD veille à ce que le dispositif de comptage ne soit pas soumis à des chocs, vibrations,
manipulations, températures extrêmes, à une humidité excessive et, en général, à tout ce qui peut lui
porter préjudice ou occasionner des dérangements ou dégradations.
L’URD ou le propriétaire de l'immeuble a la garde des scellés placés sur le dispositif de comptage. Il
avise le GRD dans le plus bref délai de toutes dégradations ou anomalies qu'il constaterait.
Tout utilisateur final raccordé au réseau du GRD a le droit d'exiger, à ses frais et selon les tarifs
applicables du GRD, l’installation d’un dispositif de comptage individuel agréé par le GRD.
Dans le respect de la législation en vigueur l’URD qui a reçu un compteur à budget ne pourra pas
demander au GRD de le remplacer par un compteur normal, sauf s’il paye les frais y afférents.
Néanmoins, dans le respect de la législation en vigueur il pourra, dans la mesure où il aura réglé sa
dette à l’égard de son Fournisseur, demander au GRD de mettre hors service le module « compteur à
budget » du compteur concerné. Dans le cas d’un changement d’URD, la désactivation du compteur à
budget peut être demandée par le Fournisseur du nouvel URD.
Si l’immeuble desservi par le branchement ne se situe pas à proximité immédiate de la limite avec le
```

### ores-gas-connection-regulation-2014 p-172fe6b82095732212ead192 (cited by lk-77eba064-8a55-49b9-bd5f-371e62b8cabf)

```text
er
domaine public, le GRD peut, dans le respect des articles 61, §1 et 95, §4 du R.T. Gaz, faire placer
le dispositif de comptage à la limite du domaine public, dans un abri extérieur à ériger selon des
modalités convenues contractuellement entre le GRD et l’URD, par les soins et selon les tarifs
applicables du GRD à charge de l’URD ou du propriétaire de l'immeuble qui en assurera l'entretien.
Le GRD a toujours le droit de modifier ou de remplacer les dispositifs de comptage.
III.c. Prescriptions techniques
III.c.1. Dispositions légales et prescriptions techniques
Les installations de l’URD, y compris les appareils fonctionnant au gaz, ainsi que les autres
installations dans les environs du raccordement, ainsi que le placement et le raccordement de ces
appareils sont soumis aux prescriptions légales et réglementaires en vigueur au moment du
placement ou du raccordement, notamment le RGPT , le RGIE et les normes édictées ou publiées
par l’Institut Belge de Normalisation et son successeur le Bureau de Normalisation dont les normes
D 51-003 "Installations alimentées en gaz combustible plus léger que l'air, distribué par
canalisations", D 51-004 "Installations alimentées en gaz combustible plus léger que l'air, distribué
par canalisations - Installations particulières" et NBN EN 1775 "Alimentation en gaz – Tuyauteries de
gaz pour les bâtiments – Pression maximale de service inférieure ou égale à 5 bar –
Recommandation fonctionnelles", ainsi que les normes en matière de ventilation et de transport de
produits inflammables tels que définis dans la norme D 51-001 et, si elles sont d’application, les
normes B 61-001 ou B 61-002, les Avis Techniques et Prescriptions techniques publiés sur le site de
```

### ores-gas-connection-regulation-2014 p-24afe0deb2d10f2ffdd56ce2 (context by lk-77eba064-8a55-49b9-bd5f-371e62b8cabf)

```text
Synergrid ainsi que les Prescriptions du GRD et éventuellement complétés par les dispositions
particulières du GRD résultant des relations contractuelles ou précontractuelles du cas d’espèce
(offre…).
Lesdites Prescriptions contiennent les exigences auxquelles doivent répondre les installations de
l’URD. Si celles-ci sont incomplètes, l’URD est tenu de respecter le document qui remplacerait ces
prescriptions sans que celui-ci puisse avoir d’effet rétroactif.
La preuve du respect de ces prescriptions est apportée soit par une attestation délivrée par
l’installateur ayant installé l’installation et dont la connaissance des prescriptions est attestée par son
agréation CERGA, soit par un rapport d’un organisme agréé sur base de la législation fédérale pour
les installations intérieures gaz. Les frais liés à ces rapports sont à charge de l’URD de même que les
frais des nouveaux tests qui sont effectués après que les modifications requises ont été apportées à
l'installation.
Le raccordement ne peut être soumis à aucun effet nuisible ni mis en contact avec un métal ou
produit risquant de provoquer sa détérioration. Il ne peut être utilisé pour la mise à la terre d'une
installation électrique.
Le raccordement ne peut être encastré à savoir être rendu inaccessible par des objets ou matériaux
non déplaçables sans être endommagés, sans l'accord du GRD et, dans ce cas, il doit être
efficacement protégé.
La position de groupe de comptage doit tenir compte de la présence dans les environs d’autres
équipements de comptage.
```

### ores-gas-connection-regulation-2014 p-101938e5380559684cc1b6c2 (context by lk-94da6fb3-4d31-4292-a574-7fb0309b9213)

```text
partiellement ou totalement sur le domaine privé qu’il a en propriété ou en jouissance.
Le délai de préavis ne commence à courir que le premier jour du mois qui suit l’envoi du courrier
recommandé, la date de la poste faisant foi.
Chacune des parties peut résilier immédiatement, sans préavis ni indemnités, le contrat, par l’envoi
d’une lettre recommandée, en cas de faute lourde ou de négligence grave de l’autre partie s’il n’a pas
été remédié à cette situation dans un délai de 1 mois suivant une mise en demeure formelle adressée
à la partie en défaut. Ladite mise en demeure formelle mentionnera la faute lourde ou la négligence
qui a été commise et précisera que le contrat sera résilié à moins qu’il ne soit remédié à la faute ou
négligence commise ou à moins que la partie mise en défaut soit de bonne foi et ait pris toutes les
mesures utiles afin de remédier à la faute ou négligence en question dans le délai d’un mois précisé
ci-avant. Les frais de déconnexion du réseau seront mis à charge de la partie défaillante. Le délai de
préavis est cependant de 6 mois en cas de préavis émanant d’un URD qui utilise exclusivement pour
son compte le branchement sis partiellement ou totalement sur le domaine privé qu’il a en propriété
ou en jouissance, et il est de 12 mois pour l’URD qui n’utilise pas exclusivement pour son compte le
branchement sis partiellement ou totalement sur le domaine privé qu’il a en propriété ou en
jouissance.
Constituent notamment des fautes lourdes : toute infraction sanctionnée pénalement (tels le vol, le
détournement de fonds, le détournement de gaz, le manquement aux obligations d’information et de
communication décrites dans le présent Règlement, le manquement aux obligations de
confidentialité, le manquement aux exigences minimales de sécurité pour les personnes et les biens,
```

### pipelines-act-1965 p-12e29a511cc5fc53a9f5da48 (context by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 15/28. [1 Onverminderd artikel 15/26, � 4 kan de Federale Overheidsdienst Financi�n, bij ontstentenis van betaling of laattijdige betaling van het bedrag bedoeld in artikel 15/26, � 1 de beheerder van het aardgasvervoersnet, na hem te hebben gehoord of naar behoren te hebben opgeroepen, een verhoging van de bijdrage opleggen van maximum 10 % van het bedrag bedoeld in artikel 15/26, � 2. Deze verhoging wordt ingevorderd zoals de bijdrage bedoeld in artikel 15/26, � 1.]1
----------
(1)<Ingevoegd bij W 2022-12-26/01, art. 20, 058; Inwerkingtreding : 30-12-2022>
HOOFDSTUK V. - [1 Uitvoering van de wet, de veiligheidsregels en Technische Codes voor de vervoerinstallaties]1
----------
(1)<W 2014-05-08/23, art. 33, 035; Inwerkingtreding : 14-05-2016>
```

### pipelines-act-1965 p-21ff3b2bb7fa13d8b42af425 (cited by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 16.Voor de uitvoering van deze wet bepaalt de Koning onder meer :
1� [1 ...]1;
2� welke overheden of diensten, behalve provincies en gemeenten, moeten worden geraadpleegd en binnen welke termijn zij hun advies moeten geven;
3� de procedure en de formaliteiten die in acht moeten worden genomen bij elk in artikel 9 bedoeld gebruik van het openbaar domein, of wanneer de centrale, provinciale of gemeentelijke overheden, overeenkomstig hetzelfde artikel, de op hun openbaar domein aangelegde vervoerinstallaties willen doen wijzigen;
4� de procedure die moet worden gevolgd voor de verklaring van openbaar nut bedoeld in artikel 10, en binnen welke termijn gevolg moet worden gegeven aan een aanvraag tot verklaring van openbaar nut;
5� (...); <W 1999-04-29/43, art. 16, 003; Inwerkingtreding : 05-06-2002>
6� (...); <W 1999-04-29/43, art. 16, 003; Inwerkingtreding : 05-06-2002>
7� de [2 schadebedingen]2 die mogen worden gesteld in geval van niet-nakoming van de verbintenissen inzake gasvervoer;
(8� de voorschriften die moeten worden in acht genomen door eenieder die, in de nabijheid van vervoerinstallaties door middel van leidingen, werken uitvoert, doet uitvoeren of beoogt uit te voeren.) [1 Deze voorschriften kunnen veiligheidsverplichtingen voorzien ten laste van de natuurlijke en rechtspersonen die werken uitvoeren in de nabijheid van leidingen, zonder afbreuk te doen aan de bepalingen van hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en haar uitvoeringsbesluiten.]1 <W 1987-07-28/34, art. 1, 002; Inwerkingtreding : 1987-10-03>
De Koning bepaalt ook de schaal van de maximumretributies die de Staat, de provincie of de gemeente, overeenkomstig artikel 13, als vergoeding voor de bezetting van zijn openbaar of privaat domein mag heffen, alsmede de schaal van de minimumuitkeringen die krachtens hetzelfde artikel aan private personen verschuldigd zijn.
----------
(1)<W 2014-05-08/23, art. 34, 035; Inwerkingtreding : 14-05-2016>
(2)<W 2022-04-28/25, art. 32, 057; Inwerkingtreding : 01-01-2023>
Art. 16_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
Voor de uitvoering van deze wet bepaalt de Koning onder meer :
1� [1 ...]1;
2� welke overheden of diensten, behalve provincies en gemeenten, moeten worden geraadpleegd en binnen welke termijn zij hun advies moeten geven;
3� (NOTA : punt 3� opgeheven voor her Brussels Hoofdstedelijk Gewest voor zover het op de bouwplaatsen betrekking heeft. <ORD 2008-07-03/43, art. 91, 021; Inwerkingtreding : 01-11-2013>) de procedure en de formaliteiten die in acht moeten worden genomen bij elk in artikel 9 bedoeld gebruik van het openbaar domein, of wanneer de centrale, provinciale of gemeentelijke overheden, overeenkomstig hetzelfde artikel, de op hun openbaar domein aangelegde vervoerinstallaties willen doen wijzigen;
4� de procedure die moet worden gevolgd voor de verklaring van openbaar nut bedoeld in artikel 10, en binnen welke termijn gevolg moet worden gegeven aan een aanvraag tot verklaring van openbaar nut;
5� (...); <W 1999-04-29/43, art. 16, 003; Inwerkingtreding : 05-06-2002, voorzover art. 15/3 invoegt in deze wet>
```

### pipelines-act-1965 p-d97d61ab7b28f7dd6632fde3 (context by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
6� (...); <W 1999-04-29/43, art. 16, 003; Inwerkingtreding : 05-06-2002, voorzover art. 15/3 invoegt in deze wet>
7� de [2 schadebedingen]2 die mogen worden gesteld in geval van niet-nakoming van de verbintenissen inzake gasvervoer;
(8� de voorschriften die moeten worden in acht genomen door eenieder die, in de nabijheid van vervoerinstallaties door middel van leidingen, werken uitvoert, doet uitvoeren of beoogt uit te voeren.) [1 Deze voorschriften kunnen veiligheidsverplichtingen voorzien ten laste van de natuurlijke en rechtspersonen die werken uitvoeren in de nabijheid van leidingen, zonder afbreuk te doen aan de bepalingen van hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en haar uitvoeringsbesluiten.]1 <W 1987-07-28/34, art. 1, 002; Inwerkingtreding : 1987-10-03>
De Koning bepaalt ook de schaal van de maximumretributies die de Staat, de provincie of de gemeente, overeenkomstig artikel 13, als vergoeding voor de bezetting van zijn openbaar of privaat domein mag heffen, alsmede de schaal van de minimumuitkeringen die krachtens hetzelfde artikel aan private personen verschuldigd zijn.
----------
(1)<W 2014-05-08/23, art. 34, 035; Inwerkingtreding : 14-05-2016>
(2)<W 2022-04-28/25, art. 32, 057; Inwerkingtreding : 01-01-2023>
```

### pipelines-act-1965 p-10ffbbab1c1f6c49001eecea (context by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
----------
(1)<W 2014-05-08/23, art. 35, 035; Inwerkingtreding : 14-05-2016>
```

### pipelines-act-1965 p-b5ffa2b7f18fd23bd3d7e4b3 (cited by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 17/1. [1 � 1. De vervoerinstallaties moeten worden ontworpen, gebouwd, ge�xploiteerd en buiten gebruik gesteld overeenkomstig de regels voorzien in artikelen 16 en 17.
De houder van een vervoervergunning bouwt, exploiteert, onderhoudt, ontwikkelt en stelt een vervoerinstallatie buiten gebruik op een economische en veilige wijze en zet de redelijke middelen in om de veiligheid van goederen en personen te verzekeren, met respect voor het milieu.
� 2. De verplichtingen voorzien in � 1 van dit artikel worden in hoofde van de houder van een vervoervergunning als voldaan beschouwd wanneer deze laatste deze wet en de uitvoeringsbesluiten voorzien in artikelen 16 en 17 van de wet alsook de vervoervergunning(en) naleeft.
Zonder afbreuk te doen aan de verplichtingen in hoofde van de betrokkenen bij de uitvoering van werken in de nabijheid van vervoerinstallaties bedoeld in het koninklijk besluit van 21 september 1988, moeten de vervoerinstallaties aan de interne en externe belastingen kunnen weerstaan waaraan zij kunnen worden onderworpen in normale bedrijfsomstandigheden zoals beschreven in de Technische Codes. Deze verplichting van de houder van de vervoervergunning is een middelenverbintenis.]1
----------
(1)<Ingevoegd bij W 2014-05-08/23, art. 36, 035; Inwerkingtreding : 14-05-2016>
```

### pipelines-act-1965 p-2f9ca5aeefd788a3ff215383 (cited by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 17/2.[1 � 1. De volgende personen worden bestraft met een administratieve geldboete van 50 tot 20.000 euro :
1� zij die zich verzetten tegen de onderzoeken en naspeuringen die krachtens deze wet plaatsvinden, zij die weigeren de informatie te verstrekken die zij krachtens deze wet verplicht zijn aan te leveren of zij die hen opzettelijk onjuiste of onvolledige informatie geven;
2� zij die de bepalingen van deze wet of een van de uitvoeringsbesluiten ervan die genomen zijn op basis van de artikelen 16 en 17 overtreden.
In geval van samenloop van inbreuken worden de bedragen van de administratieve boetes bij elkaar opgeteld, zonder dat hun totaal het vierdubbele van het maximum voorzien in het eerste lid kan overschrijden.
De ondernemingen zijn burgerlijk aansprakelijk voor de geldboetes waartoe hun beheerders, zaakvoerders of mandatarissen voor dergelijke inbreuken veroordeeld worden.
� 2. Onverminderd de bevoegdheden van de officieren van gerechtelijke politie wijst de Koning de ambtenaren van de Overheidsdienst Economie, K.MO., Middenstand en Energie aan die bevoegd zijn om de inbreuken op deze wet en op de besluiten die in uitvoering ervan genomen zijn op te sporen en vast te stellen. Hun processen-verbaal zijn rechtsgeldig tot bewijs van het tegendeel.
[2 � 2/1. Wanneer is vastgesteld dat een handeling een inbreuk op deze wet of ��n van haar uitvoeringsbesluiten vormt, kunnen de ambtenaren bedoeld in paragraaf 2, een waarschuwing richten tot de overtreder waarbij die tot stopzetting van de handeling wordt aangemaand, overeenkomstig artikel XV.31 van het Wetboek van economisch recht.]2
� 3. De daartoe gemachtigde agenten kunnen na inzage van de processen-verbaal waarin een inbreuk op de bepalingen van deze wet zijn vastgesteld en die zijn opgesteld door de agenten bedoeld in � 2, de overtreders voorstellen een som te betalen die bepaald wordt met toepassing van � 1, waardoor de openbare vordering teniet wordt gedaan. De betalings- en inningsmodaliteiten worden door de Koning bepaald.
� 4. De natuurlijke of rechtspersoon aan wie een administratieve geldboete wordt opgelegd kan binnen de door de Koning bepaalde termijn voor betaling van de geldboete, bij de rechtbank van eerste aanleg van Brussel beroep aantekenen tegen de beslissing om een geldboete op te leggen.
Het beroep wordt ingediend via verzoekschrift op tegenspraak op basis van de artikelen 1034bis en volgens van het Gerechtelijk Wetboek.
Het beroep schorst de uitvoering van de beslissing.
De voorschriften van het eerste boek van het Strafwetboek zijn van toepassing, met inbegrip van Hoofdstuk VII en artikel 85.]1
----------
(1)<Ingevoegd bij W 2014-05-08/23, art. 37, 035; Inwerkingtreding : 14-06-2014>
(2)<W 2023-11-05/07, art. 64, 062; Inwerkingtreding : 21-12-2023>
HOOFDSTUK VI. - (Sancties). <W 1999-04-29/43, art. 18; Inwerkingtreding : 24-10-2000>
```

### pipelines-act-1965 p-c77c30827c443fddf28b42cf (context by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 20. Onverminderd de toepassing van de straffen bepaald bij de artikelen 271 tot 274 van het Strafwetboek wordt gestraft met gevangenisstraf van acht dagen tot ��n maand en met geldboete van [1 2,48 euro tot 2.478,94 euro]1, of met een van die straffen alleen, hij die de in artikel 18 genoemde officieren of ambtenaren opzettelijk belemmert of hindert in de uitvoering van de aldaar bepaalde opdrachten. In geval van herhaling wordt de geldboete verdubbeld en wordt de overtreder gestraft met gevangenisstraf van vijftien dagen tot drie jaar.
De bepalingen van het Eerste Boek van het Strafwetboek met inbegrip van hoofdstuk VII en artikel 85 zijn toepasselijk op de in het eerste lid bedoelde overtredingen.
----------
(1)<W 2012-01-08/02, art. 100, 029; Inwerkingtreding : 21-01-2012>
```

### pipelines-act-1965 p-2f7609c7d50a594ee00b7c08 (cited by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 20/1.<Ingevoegd bij W 1999-04-29/43, art. 21; Inwerkingtreding : onbepaald , Inwerkingtreding : 22-09-2001, dat artikel 20/1, � 1, 2� van deze wet invoegt, wat betreft de inbreuken op de bepalingen genomen in uitvoering van de artikelen 15/3 en 15/5 � 4 en Inwerkingtreding : 05-06-2002, betreffende de inbreuken op artikel 3 van deze wet > � 1. Worden gestraft met gevangenisstraf van ��n maand tot ��n jaar en met geldboete van [1 1,24 tot 495,79 euro]1 of met ��n van deze straffen alleen :
1� zij die de verificaties en onderzoeken van de Commissie (...) krachtens deze wet hinderen, weigeren hun informatie te verstrekken die zij gehouden zijn mee te delen krachtens deze wet, of hun bewust verkeerde of onvolledige informatie verstrekken; <W 2007-03-16/32, art. 8, 018; Inwerkingtreding : 05-04-2007>
2� zij die de bepalingen van de artikelen 3, 15/3 en 15/5, � 4 overtreden.
� 2. De Koning kan strafsancties bepalen voor inbreuken op de bepalingen van de uitvoeringsbesluiten van deze wet die Hij aanduidt. Deze strafsancties mogen een gevangenisstraf van zes maanden en een geldboete van [1 495,79 euro]1 niet overschrijden.
� 3. De bepalingen van het eerste boek van het Strafwetboek zijn van toepassing op de inbreuken bepaald in �� 1 en 2. De vennootschappen zijn burgerlijk aansprakelijk voor de geldboeten waarvoor hun bestuurders, zaakvoerders of lasthebbers wegens dergelijke inbreuken worden veroordeeld.
(NOTA : Inwerkingtreding van � 1, 1�, en �� 2 en 3 vastgesteld op 24-10-2000 door KB 2000-09-21/34, art. 2, 1�)
----------
(1)<W 2012-01-08/02, art. 101, 029; Inwerkingtreding : 21-01-2012>
```

### pipelines-act-1965 p-b8614dc5b71d595161424522 (context by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 20/1bis. [1 Elke overtreding op de door deze wet en de uitvoeringsbesluiten ervan uitgevaardigde vertrouwelijkheidsregels wordt bestraft met de straffen bepaald bij artikel 458 van het Strafwetboek. De bepalingen van Boek I van het Strafwetboek, met inbegrip van hoofdstuk VII en artikel 85, zijn van toepassing.]1
----------
(1)<Ingevoegd bij W 2012-01-08/02, art. 102, 029; Inwerkingtreding : 21-01-2012>
```

### pipelines-works-royal-decree-1988 p-cfa2db442a03726a42c2d2b1 (context by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 8.[1 De minister bevoegd voor Energie is belast met de uitvoering van dit besluit.]1
----------
(1)<KB 2019-04-22/17, art. 8, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-23a10ca2bb29e9230b5493b4 (cited by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Aanhef
Gelet op de wet van 12 april 1965 betreffende het vervoer van gasachtige produkten en andere door middel van leidingen, inzonderheid op artikel 16, eerste lid, 8�, gewijzigd door de wet van 28 juli 1987;
Overwegende dat de bepalingen opgenomen in artikel 2, 2�, alsook in de hoofdstukken III, IV, V, VI en VII van de voormelde wet van 12 april 1965, werden uitgebreid door het koninklijk besluit van 15 juni 1967 tot het vervoer door middel van leidingen van vloeibare en/of vloeibaar gemaakte koolwaterstoffen andere dan deze beoogd door artikel 1, littera a, van deze wet, door het koninklijk besluit van 15 juni 1967 tot dit van pekel, natronloog en afvalvloeistoffen en door het koninklijk besluit van 14 maart 1969 tot dit van zuurstof in gasvormige toestand;
Overwegende dat de bepalingen van de artikelen 3, tweede lid, 6 tot en met 13, 15, eerste lid, 16 en 21 van de voormelde wet van 12 april 1965 door het koninklijk besluit van 19 februari 1971 van toepassing werden verklaard op het vervoer van nijverheidsafvalwaters door middel van collectoren langs het Albertkanaal;
Overwegende dat de uitbaters van ondergrondse installaties van openbaar nut een bijzondere kennis bezitten van de ondergrond, en dat zij veelvuldig en snel moeten kunnen tussenkomen;
Gelet op het advies van de Raad van State;
Op de voordracht van Onze Vice-Eerste Minister, Minister van Economische Zaken en het Plan en van Onze Staatssecretaris voor Energie,
.....
```

### pipelines-works-royal-decree-1988 p-23be97f8ecf0ecb2ea793b70 (context by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Wijziging(en)
Koninklijk Besluit van 22-04-2019 gepubliceerd op 09-05-2019
Gewijzigde artikelen :
1; 2-5; 5/1; 6; 6/1-6/4; 7; 8
Koninklijk Besluit van 20-06-2007 gepubliceerd op 10-07-2007
Gewijzigde artikelen :
2; 3
Koninklijk Besluit van 18-01-2006 gepubliceerd op 31-01-2006
Gewijzigde artikelen :
1; 2; 3
```

### pipelines-act-1965 p-dfbde299ea804137a1d591a7 (context by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 18.<W 2008-12-22/32, art. 68, 023; Inwerkingtreding : 29-12-2008> � 1. Onverminderd de bevoegdheden van de officieren van gerechtelijke politie, wijst de Koning de ambtenaren van de Federale Overheidsdienst Economie, KMO, Middenstand en Energie aan die bevoegd zijn om de overtredingen bedoeld in artikel 19 en 20/1 op te sporen en vast te stellen; hun proces-verbaal heeft bewijskracht tot het tegenbewijs wordt geleverd.
De in het eerste lid bedoelde ambtenaren kunnen :
1� gebouwen, werkplaatsen en hun aanhorigheden tijdens de openings- of werkuren betreden, wanneer dat voor de uitoefening van hun opdracht noodzakelijk is;
2� alle dienstige vaststellingen doen, zich documenten, stukken, boeken en voorwerpen die bij de opsporing en vaststelling nodig zijn, doen vertonen en die in beslag nemen.
Wanneer deze handelingen de kenmerken van een huiszoeking vertonen, mogen ze door de in het eerste lid bedoelde ambtenaren enkel worden gesteld met machtiging van de onderzoeksrechter of de voorzitter van de rechtbank van eerste aanleg die daartoe bij verzoekschrift is aangezocht.
� 2. De Koning wijst de ambtenaren van de Federale Overheidsdienst Economie, KMO, Middenstand en Energie aan die belast zijn met de administratieve controle op de naleving van deze wet en haar uitvoeringsbesluiten.
� 3. Onverminderd artikel 8 van het Wetboek van Strafvordering, wijst de Koning de leden van het Directiecomit� en de personeelsleden van de Commissie aan die bekleed zijn met de hoedanigheid van officier van gerechtelijke politie.
De leden bedoeld in het voorgaande lid zijn bevoegd om inbreuken op [1 het artikel [2 15/14, � 2, tweede lid, 5� bis]2, 12� en 13�, 16� tot 18�, 20�, 23� en 25�, op het artikel 15/14bis, op het artikel 15/14ter, op het artikel 15/16, � 1, [2 evenals op artikelen 3, 4 en 5 van de Verordening (EU) nr. 1227/2011]2 wat betreft de uitvoering van de opdrachten van de commissie bedoeld in het artikel [2 15/14, � 2, tweede lid, 5� bis]2, 12� en 13�, 16� tot 18�, 23� en 25�, op het artikel 15/14bis, op het artikel 15/14ter en op het artikel 15/16, � 1bis]1, van deze wet en op de uitvoeringsbesluiten ervan op te sporen en vast te stellen, door middel van processen-verbaal die bewijs opleveren tot het tegendeel. Hiertoe kunnen zij :
1� gebouwen, werkplaatsen en hun aanhorigheden tijdens de openings- of werkuren betreden, wanneer zulks voor de uitoefening van hun opdracht noodzakelijk is;
2� alle dienstige vaststellingen doen, zich documenten, stukken, boeken en voorwerpen die bij de opsporing en vaststelling van inbreuken nodig zijn, doen vertonen en die in beslag nemen;
3� alle inlichtingen verzamelen en alle geschreven of mondelinge verklaringen of getuigenissen afnemen;
4� bijstand verlenen in het kader van de uitvoering van de beslissingen van de Commissie.
[2 Om de toepassing van de artikelen 3, 4 en 5 van de Verordening (EU) nr. 1227/2011 te garanderen kan de commissie eisen dat haar, in het kader van en met het oog op het onderzoek, bestaande overzichten van telefoon- en dataverkeer worden bezorgd.]2
Wanneer die daden de kenmerken van een huiszoeking dragen, mogen ze alleen met toepassing van de artikelen 87 tot 90 van het Wetboek van Strafvordering worden ingesteld.
[2 Wanneer de handelingen de kenmerken hebben van het afluisteren van telefoonverkeer, kunnen zij enkel gesteld worden met toepassing van de artikelen 90ter tot 90decies van het Wetboek van strafvordering.
Wanneer een persoon een verklaring of gelijk welke schriftelijke of mondelinge getuigentis aflegt overeenkomstig � 3, tweede lid, 2�, wordt hij bijgestaan door een raadsman.]2
De leden bedoeld in het eerste lid, kunnen voor de uitvoering van hun opdrachten een beroep doen op de openbare macht en beschikken over alle middelen die aan de agenten van de openbare macht worden toegekend. Onverminderd de bijzondere wetten die de geheimhouding van de verklaringen garanderen, zijn de openbare besturen gehouden hun bijstand te verlenen aan deze leden in de uitoefening van hun opdrachten. De leden kunnen eveneens de bijstand vorderen van de overtreder of van zijn aangestelden.
De leden bedoeld in het eerste lid oefenen hun opdracht van officier van gerechtelijke politie uit volgens de regels bepaald door een koninklijk besluit overlegd in Ministerraad, op voorstel van de commissie. Zij leggen de eed af voor de Minister van Justitie, overeenkomstig de bepalingen in uitvoering van het decreet van 31 juli 1831. In hun hoedanigheid van officier van gerechtelijke politie, zijn zij onderworpen aan het toezicht van de procureur-generaal.
----------
(1)<W 2012-01-08/02, art. 97, 029; Inwerkingtreding : 21-01-2012>
```

### pipelines-act-1965 p-3e56931c129aa21cdc0b316e (context by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 18/6. [1 De artikelen XV.69, XV.71, XV.73 en XV.74 van het Wetboek van economisch recht zijn toepasselijk op de strafrechtelijke inbreuken bedoeld in artikel 18/4.]1
----------
(1)<Ingevoegd bij W 2023-11-05/07, art. 70, 062; Inwerkingtreding : 21-12-2023>
```

### pipelines-act-1965 p-60d3ca0162820a8fb22442f2 (cited by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 19. Overtreding (van artikel 22) van deze wet en van de besluiten gesteld tot uitvoering van deze wet wordt gestraft met gevangenisstraf van acht dagen tot een maand en met geldboete van [1 2,48 euro tot 2.478,94 euro ]1, of met ��n van die straffen alleen. In geval van herhaling wordt de geldboete verdubbeld en wordt de overtreder gestraft met gevangenisstraf van vijftien dagen tot drie jaar. <W 1999-04-29/43, art. 20, 003; Inwerkingtreding : 05-06-2002>
De bepalingen van het Eerste Boek van het Strafwetboek met inbegrip van hoofdstuk VII en artikel 85 zijn toepasselijk op de in het eerste lid bedoelde overtredingen.
De artikelen 523 en 525 van het Strafwetboek zijn toepasselijk op de opzettelijke beschadiging of vernieling van eender welke gasvervoerinstallatie.
----------
(1)<W 2012-01-08/02, art. 98, 029; Inwerkingtreding : 21-01-2012>
```

### pipelines-act-1965 p-ba6a0cbb4b4516e1cb61d956 (context by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 19bis. [1 De aardgasondernemingen aan de Algemene Directie Energie, op straffe van dwangsom van een maximumbedrag van 1 % van de jaaromzet van de betrokken activiteit in Belgi�, alle informatie mede die ze nodig heeft voor de uitoefening van zijn opdrachten krachtens deze wet.]1
----------
(1)<Ingevoegd bij W 2012-01-08/02, art. 99, 029; Inwerkingtreding : 21-01-2012>
```

### ores-gas-connection-regulation-2014 p-2659f5d527a56564ad27c875 (cited by lk-ae5b90a3-8dde-4fcd-b23b-16412aac8474, lk-df80d045-18eb-4208-b816-cbbd10fe8a13, lk-e8a45c5b-e92e-4329-9570-c2836e548b95)

```text
du raccordement, aux frais du propriétaire de l’immeuble.
Il incombe à l’URD ou le cas échéant au propriétaire de l'immeuble concerné d'informer
immédiatement le GRD de toute avarie, dommage, altération ou inadaptation aux prescriptions
légales qu'il est raisonnablement en mesure de constater. A défaut d’une telle notification par l’URD
ou le cas échéant le propriétaire de l'immeuble concerné, ou en cas de notification tardive pour
remédier efficacement à toute avarie, dommage, altération ou inadaptation constatée, la
responsabilité du GRD ne peut être engagée sans préjudice des actions et constatations auxquelles
le GRD est légalement tenu.
Les installations de l’URD ou le cas échéant du propriétaire de l’immeuble concerné ne peuvent
occasionner aucun dommage de quelque nature que ce soit au GRD ou à des tiers. L’URD ou le cas
échéant le propriétaire de l’immeuble concerné est tenu de réaliser, à ses frais, l’ensemble des
travaux requis pour assurer la mise en conformité de ses installations au regard des exigences en
matière de protection des personnes et des biens.
Sans préjudice des dispositions légales et/ou réglementaires en la matière, l’URD ou le cas échéant
le propriétaire de l’immeuble concerné est tenu de se concerter avec le GRD si le réseau de
distribution risque d’être endommagé à l’occasion de travaux qu’il envisage à proximité du
raccordement.
L’URD ou le cas échéant le propriétaire de l’immeuble est tenu d’informer les tiers de l’existence des
installations de raccordement que ce soit à l’occasion de travaux ou de la modification des droits réels
sur l’immeuble comme par exemple une cession immobilière.
```

### ores-gas-connection-regulation-2014 p-98082d1ca5e5346e73a17eb1 (cited by lk-ae5b90a3-8dde-4fcd-b23b-16412aac8474, lk-e8a45c5b-e92e-4329-9570-c2836e548b95)

```text
En cas de sinistre de l'immeuble, il incombe à l’URD ou le cas échéant au propriétaire de l’immeuble
concerné de signaler à sa compagnie d'assurance les détériorations survenues au raccordement.
IV.g. Dommages résultant des travaux de raccordement
Conformément à l’article 25sexies du Décret, le GRD est tenu à réparation des dommages causés
par les travaux auxquels il a procédé lors de l'établissement ou de l'exploitation de ses installations,
ainsi qu'à l'indemnisation des dommages causés à des tiers, soit du fait de ces travaux, soit de
l'utilisation du fonds grevé de la servitude; les indemnités du chef des dommages causés sont
entièrement à charge de ce gestionnaire; elles sont dues aux personnes qui subissent ces
dommages; leur montant est déterminé soit à l'amiable, soit par les tribunaux
IV.h. Enlèvement du raccordement
Tout raccordement peut être enlevé par le GRD sur demande écrite par lettre recommandée du
propriétaire du bien immeuble et après vérification par le GRD que plus aucun utilisateur du réseau
de distribution n’en fasse encore usage.
Seul le GRD ou un entrepreneur mandaté par ce dernier peut enlever la partie du raccordement et
des équipements qui sont sa propriété. Avant l’enlèvement il vérifiera que plus aucun URD n’en fasse
encore l’usage.
Le GRD a le droit, pour des raisons de sécurité ou de fraude, ou si le raccordement n’a plus été utilisé
depuis plus d’un an, d'enlever ou de déconnecter, aux frais de l’URD, tout raccordement, après en
avoir averti le propriétaire de l'immeuble
Les frais et les coûts d’enlèvement d’un raccordement exécuté soit à la demande écrite de l’URD, à la
```

### ores-gas-connection-regulation-2014 p-1477f30d22ccc14c50cab5a0 (cited by lk-ae5b90a3-8dde-4fcd-b23b-16412aac8474, lk-e8a45c5b-e92e-4329-9570-c2836e548b95)

```text
demande écrite du propriétaire de l’immeuble concerné si aucun URD ne fait usage du raccordement,
soit conformément à une notification faite par le GRD au propriétaire au cas où l’URD ne fait plus
usage du raccordement depuis plus d’un an, sont à charge du propriétaire de l’immeuble concerné.
Lorsque l’enlèvement est effectué à la demande de l’URD, les frais de déconnexion d’un
raccordement, ainsi que les frais de remise en état initial des locaux, des voies d’accès et des terrains
situés dans la propriété de l’URD ou du propriétaire de l’immeuble concerné après cet enlèvement
sont à la charge de l’URD. Le GRD est également tenu de réaliser les travaux susvisés avec la
prudence requise afin de limiter les risques de dégâts à concurrence de ceux strictement nécessaires
à la réalisation des travaux.
IV.i. Modification des caractéristiques du raccordement ou des installations intérieures
L’URD prend contact avec le GRD avant de réaliser d’éventuelles adaptations de ses installations et
l’informe des modifications qui peuvent avoir une influence sur le raccordement ou le cas échéant sur
les conditions de prélèvement. A défaut de communiquer une telle information, la responsabilité du
GRD ne pourra pas être engagée pour les défectuosités et les dommages qui ont pour origine ces
modifications techniques.
L’URD s'engage à informer le GRD dans les plus brefs délais de toute modification des
caractéristiques de prélèvement ou d’injection de ses installations ou de tout autre fait pertinent.
En cas de modification des caractéristiques de prélèvement, ou en cas de modifications imputables à
l’URD des conditions qui prévalaient lors de la demande de raccordement, le GRD modifie le
raccordement aux frais de l’URD afin de préserver la sécurité, les possibilités de surveillance et
```

### ores-gas-connection-regulation-2014 p-8a744600f7d05cd998042faa (context by lk-ae5b90a3-8dde-4fcd-b23b-16412aac8474)

```text
d’entretien aisé du raccordement, le fonctionnement correct des appareils et accessoires du
raccordement et le relevé aisé des dispositifs de comptage.
Le renouvellement de l’ensemble des équipements de raccordement en raison de modifications des
installations de l'URD ou du propriétaire de l’immeuble est à charge de ces derniers.
Les frais qui résultent de ces modifications, y compris le cas échéant ceux relatifs au renouvellement
de l’ensemble des équipements, sont à charge de l’URD ou du propriétaire de l'immeuble.
IV.j. Inspections et essais
L’URD qui souhaite procéder à des essais sur ses installations ou faire procéder par le GRD à des
essais sur le dispositif de comptage faisant partie de son raccordement doit obtenir l’accord préalable
et écrit du GRD si ces essais peuvent vraisemblablement avoir une incidence non négligeable sur le
réseau, sur le raccordement ou sur les installations d’un autre URD.
Toute demande émanant d’un URD qui vise à procéder à des essais sur ses propres installations doit
être motivée et mentionner les données techniques relatives aux essais demandés, leur nature, la
procédure envisagée, la planification et les installations sur lesquelles les essais devront être
effectués.
Toute demande émanant d’un URD qui vise à faire procéder par le GRD à des essais sur des
installations du raccordement doit être motivée et mentionner les données techniques relatives aux
essais demandés ainsi que les installations sur lesquelles les essais devraient être effectués.
Dès réception d’une telle demande, le GRD apprécie, sur la base des données qu’elle contient, son
opportunité. Il autorise, le cas échéant, les essais demandés et approuve la procédure (e.a. quant à
```

### ores-gas-connection-regulation-2014 p-58a6bc8b1d19e2083b736af4 (context by lk-df80d045-18eb-4208-b816-cbbd10fe8a13)

```text
La percée du mur de l'immeuble peut être confiée aux soins de l’URD ou du propriétaire de l'immeuble
selon les dispositions du R.T. GAZ, et le cas échéant les indications du GRD.
La percée dans le mur doit être obturée soit par l’URD soit par le propriétaire de l'immeuble, de manière
à la rendre étanche à l’eau et au gaz, sauf dans le cas où le GRD offre cette prestation.
En dehors des immeubles bâtis en domaine privé et jusqu’ y compris 1 mètre de la percée du mur, le
GRD peut demander à l’URD la pose de la conduite de raccordement suivant les prescriptions du
GRD ou la pose d’une gaine en attente pour placer la future conduite de raccordement.
L'orifice de passage du branchement ne peut être utilisé pour d'autres canalisations.
III.c.6. Contrat de fourniture, code EAN
Avant la mise en service du raccordement, l’URD a l’obligation de conclure un contrat de fourniture avec
un Fournisseur titulaire d’une licence en Région wallonne. Le Fournisseur l’enregistre informatiquement
dans le registre d’accès du GRD (Move-in). Sous réserve des dispositions reprises notamment sous le
présent article III. et sous l’article VIII, un raccordement n’est mis en service qu’après l’enregistrement
du Fournisseur de l’URD dans le registre d’accès tenu par le GRD.
Le GRD attribue un code EAN au point d’accès. Un point d’accès ne peut concerner qu’un seul URD.
Le GRD veille à l’existence pour chaque raccordement d’un Fournisseur et d’un affréteur. Le client
final peut avoir pour un point d'accès plusieurs fournisseurs titulaires d'une licence de fourniture
valable. Pour ce faire, il doit passer un contrat avec un des fournisseurs pour qu’il assume toutes les
obligations imposées par le R.T. Gaz. La responsabilité du gestionnaire du réseau de distribution se
limite à la mesure globale, le fournisseur principal se chargeant lui-même de répartir les
```

### ores-gas-connection-regulation-2014 p-c97651b46759f330a4fc97fa (cited by lk-df80d045-18eb-4208-b816-cbbd10fe8a13)

```text
consommations entre les fournisseurs du point d’accès. Cette disposition n'est applicable que lorsque
le débit est mesuré. La désignation du ou des fournisseurs doit avoir une durée minimale de 3 mois.
III.c.7. Dispositions particulières
L’établissement d’un réseau privé, d’une conduite directe ou la revente de gaz à un tiers ne peut avoir
lieu qu’en respectant les conditions prévues par le Décret.
Les conditions et modalités éventuelles y afférentes figurent sur le site internet du GRD concerné ou
peuvent être obtenues après simple demande écrite.
IV. DISPOSITIONS RELATIVES A L’OUVRAGE DE RACCORDEMENT
IV.a. Contenu et propriété de l’ouvrage de raccordement
L’ouvrage de raccordement comporte l'ensemble des installations situées entre le réseau de
distribution existant et le Point d'accès. Il comprend la tuyauterie et ses accessoires ainsi que le cas
échéant le système de détente. L’éventuelle cabine de détente comprend tous les appareils
nécessaires à la détente, à la régulation, à la sécurité du poste et au comptage du gaz. Le dispositif
de comptage fait partie de l’ouvrage de raccordement, lui-même faisant partie du réseau de
distribution.
Sauf dérogation contractuelle, le GRD est exclusivement propriétaire du raccordement jusqu’au et y
compris le dispositif de comptage.
Sans préjudice de la situation existante et sauf dérogation contractuelle, le GRD est le propriétaire de
l’installation de détente, de régulation et de comptage.
Tout URD qui renonce à l’utilisation de son point d’accès (déménagement, cessation d’activités,...)
```

### ores-gas-connection-regulation-2014 p-ff3a578d47db1e14c5b70071 (context by lk-df80d045-18eb-4208-b816-cbbd10fe8a13)

```text
avertit son fournisseur au plus tôt, et si possible un mois à l’avance. Ce dernier informe le GRD en
vue de lui permettre la clôture des index et la mise hors service éventuelle du point d’accès. En cas
de déménagement vers un autre point d’accès, le fournisseur prévient également le gestionnaire du
réseau de distribution de la nouvelle adresse (index et mise en service du point d’accès). Un
formulaire permettant de transcrire ces informations et d’acter un relevé d’index contradictoire est mis
à disposition des URD par le fournisseur.
IV.b. Entretien et maintenance
Le GRD veille à la qualité et à la sécurité de fonctionnement des équipements du raccordement, pour
autant que les moyens, nécessaires et proportionnés à la bonne exécution de ses missions, dont il
doit se doter ou qui sont mis à sa disposition, ainsi que les informations qu’il reçoit, notamment de
l’URD, du fournisseur, du GRT (Gestionnaire du réseau de transport) et d’autres GRD le lui
permettent, et ce conformément au R.T.GAZ.
Chacune des Parties supporte la responsabilité et les coûts et charges pour le bon fonctionnement et
le maintien en état (entretien et réparation) des installations du raccordement qui sont leur propriété
(ou, dans le cas de l’URD qui n’est pas propriétaire de l’immeuble, des installations dont il a la
jouissance en accord avec le propriétaire).
L’URD ou le propriétaire de l'immeuble veille au bon état de fonctionnement et d'entretien des
installations en domaine privé, en ce compris la partie du raccordement qui est sa propriété ou sur
laquelle il dispose du contrôle effectif ou d’un droit de jouissance en accord avec le propriétaire de
l’immeuble et/ou le détenteur de droits réels.
```

### ores-gas-connection-regulation-2014 p-13cc891a98fd29f5359b73ee (context by lk-df80d045-18eb-4208-b816-cbbd10fe8a13)

```text
L’URD ou le propriétaire du bien concerné et/ou le détenteur de droits réels a l’obligation de prendre
toutes les précautions nécessaires et utiles pour éviter tout dommage au raccordement en domaine
privé et assume seul la responsabilité des accidents ou dommages pouvant survenir en raison de l’
existence ou de l’usage des dites installations, qu’elles soient ou non en service. L’URD se porte fort
pour le propriétaire du bien concerné et/ou le détenteur de droits réels.
L’URD informera ainsi le propriétaire du bien concerné et/ou le détenteur de droits réels de l’existence
et/ou du tracé d’un nouveau raccordement. Si nécessaire, il les mettra immédiatement en demeure
de prendre les précautions nécessaires pour éviter tout dommage. L’URD veille au bon état du
dispositif de comptage sous sa garde et à ce que celui-ci ne puisse être soumis à des influences
extérieures pouvant provoquer des dégradations du matériel ou des altérations des mesures.
L’URD ne peut, en aucune façon, modifier la position du dispositif de comptage de sa propre initiative.
L’URD ou le propriétaire de l'immeuble a également la garde des scellés placés par le GRD sur le
dispositif de comptage ou tout équipement de raccordement en général.
Sans préjudice des dispositions régionales en matière d’indemnisation, les frais et les coûts d’une
mise hors service, d’une remise en service ou de l’enlèvement d’un raccordement - à la demande
écrite du propriétaire du bien concerné (si aucun URD n’en fait usage) ou après notification par le
GRD au propriétaire (si l’URD n’en fait plus usage depuis plus d’un an) - sont à charge de l’URD ou
du propriétaire selon les cas. Les coûts de remise en état initial des locaux, des voies d’accès et des
terrains situés dans la propriété de l’URD (ou du propriétaire de l’immeuble) sont à charge du
propriétaire ou de l’URD
```

### ores-gas-connection-regulation-2014 p-388df628274d6eee5a393b92 (cited by lk-df80d045-18eb-4208-b816-cbbd10fe8a13)

```text
Le propriétaire de l’immeuble ou l’URD assume seul la responsabilité des accidents ou dommages
pouvant survenir en raison de l’existence ou de l’usage des installations intérieures du raccordement
qui sont leur propriété (ou, dans le cas de l’URD qui n’est pas propriétaire de l’immeuble, des
installations dont il a la jouissance en accord avec le propriétaire).
Le GRD est seul habilité à réaliser l’entretien de la partie du raccordement qui est sa propriété. Seul
le GRD ou un entrepreneur mandaté par ce dernier, peut placer, modifier, renforcer, déplacer ou
enlever la partie du raccordement et des équipements qui sont sa propriété. Pour ce faire, le GRD
agira conformément aux dispositions légales ou règlementaires en vigueur et conformément aux
prescriptions qui lui sont propres.
En ce qui concerne l’ouvrage de raccordement et des câbles et conduites éventuels sis sur son
terrain et leur tracé, l’URD ou le propriétaire du fonds est tenu d’assurer le maintien utile des
installations concernées et veille à ne pas poser ou ne pas autoriser d’acte susceptible
d’endommager l’ouvrage de raccordement ou / d’en rendre l’accès techniquement ou
économiquement sensiblement plus difficile.
IV.c. Remplacement ou adaptation des installations de raccordement
Le GRD assure le remplacement des ouvrages de raccordement qui sont sa propriété si tel
remplacement est nécessaire pour l’exécution de ses obligations en matière d’entretien et de
réparation de ces installations ainsi que ses obligations de service public et de métrologie.
L’URD adaptera les installations à ses frais en vue de les rendre conformes aux prescriptions décrites
à l’article. III.C.1.ci-dessus. A défaut pour l’URD de procéder aux adaptations requises endéans les
```

### ores-gas-connection-regulation-2014 p-949e43d6201a99e054e98adb (cited by lk-df80d045-18eb-4208-b816-cbbd10fe8a13, lk-e8a45c5b-e92e-4329-9570-c2836e548b95)

```text
deux mois qui suivent sa prise de connaissance de la situation, le GRD peut, dans les quatorze (14)
jours ouvrables qui suivent l’envoi d’une mise en demeure par voie recommandée, mettre le
raccordement hors service. Cette mise hors service peut être accomplie immédiatement, sans délai
préalable, lorsque la situation présente un danger pour les personnes ou les biens ou lorsque cette
situation entraîne des perturbations au réseau de distribution.
Le renouvellement de l’ensemble des équipements de raccordement rendu nécessaire en raison de
modification des installations de l'URD ou du propriétaire de l’immeuble est à charge de ces derniers.
Le renouvellement de l’ensemble des équipements de raccordement d’un URD non-résidentiel rendu
nécessaire en raison de la vétusté de ces installations est à charge du GRD, sauf dommages causés
par l’URD, demande d’augmentation de capacité ou modification des installations de l’URD.
IV.d. Manœuvres
Seul le GRD est autorisé à effectuer des interventions et/ou manœuvres sur l’ouvrage de
raccordement.
Les manœuvres de connexion au réseau et d’exploitation des appareils constitutifs du raccordement
relèvent de la compétence exclusive du GRD. Les vannes extérieures éventuelles ne peuvent être
manœuvrées que par le GRD.
Le coût des interventions d’exploitation normales réalisées sur le réseau à l'initiative du GRD n'est
pas facturé directement à l’URD mais fait partie du tarif d’utilisation du réseau.
Par contre les manœuvres réalisées par le GRD à la demande de l’URD ou à la suite d’un incident
dont l’origine se trouve dans les installations de celui-ci sont à charge de ce dernier.
```

### ores-gas-connection-regulation-2014 p-a32d53d3926363ec8b9cebb5 (cited by lk-df80d045-18eb-4208-b816-cbbd10fe8a13, lk-e8a45c5b-e92e-4329-9570-c2836e548b95)

```text
L’URD ou la personne déléguée à cette fin par lui, peut en respectant toutes les mesures de
précaution requises relatives à la sécurité, actionner la vanne, située dans le dispositif de comptage
en aval du compteur à l’exception cependant du cas où des scellés ont été posés ou en cas de
contre-indication émanant du GRD.
IV.e. Travaux aux installations en exploitation
Pendant l’exploitation des installations (à savoir le réseau et les installations des utilisateurs du
réseau) et durant l’exécution de travaux sur les installations ou à proximité de celles-ci, le GRD et
l’URD respecteront les dispositions légales et réglementaires en matière de protection des personnes
et des biens.
Le GRD qui effectue, fait effectuer ou assiste à des essais ou à des travaux sur ou dans les environs
des installations d’un URD, se conformera aux prescriptions de sécurité éventuelles de cet URD
applicables aux personnes et aux biens.
Avant l’exécution de travaux ou avant l’accomplissement d’essais sur ses installations, l’URD est tenu
de communiquer ses prescriptions de sécurité éventuellement applicables aux personnes et aux
biens, aux préposés du GRD qui effectuent ou assistent auxdits travaux ou essais. A défaut pour
l’URD de communiquer lesdites prescriptions en temps utile, le GRD utilisera ses propres
prescriptions de sécurité applicables aux personnes et aux biens.
Sans préjudice des dispositions légales et/ou règlementaires en la matière, lorsque des travaux à
exécuter à proximité du raccordement par ou pour le compte de l’URD ou du propriétaire de
l’immeuble, risquent d’endommager ou d’influencer le raccordement ou d’autres parties du réseau de
```

### ores-gas-connection-regulation-2014 p-cdeeb8fae935f7906e796052 (cited by lk-df80d045-18eb-4208-b816-cbbd10fe8a13, lk-e8a45c5b-e92e-4329-9570-c2836e548b95)

```text
distribution l’URD ou le propriétaire de l’immeuble doit se concerter au préalable avec le GRD.
L’URD (ou le propriétaire de l’immeuble) est tenu d’informer les tiers de l’existence des installations
de raccordement ou du réseau que ce soit à l’occasion de travaux ou d’une modification des droits
réels sur l’immeuble comme par exemple une cession immobilière.
IV.f. Dommages aux installations de raccordement
L’URD ou le GRD, assume pour la partie d’installation qui les concerne respectivement la
responsabilité des accidents ou dommages pouvant survenir en raison de l’existence ou de l’usage
de l’installation qui est sa propriété ou dont il a la garde jusqu’à la limite de propriété sans préjudice
des actions et constatations auxquelles le GRD est légalement tenu.
L’URD ou le cas échéant le propriétaire de l’immeuble concerné, gardien du raccordement, veille
jusqu’à la limite de propriété foncière au bon fonctionnement et au bon état des installations sous sa
garde, en ce compris la partie du raccordement qui est sous sa garde ou sur laquelle il dispose d’un
droit de jouissance en accord avec le propriétaire de l’immeuble ou qui est sa propriété, sans
préjudice des actions et constatations auxquelles le GRD est légalement tenu.
En particulier, l’’URD ou le cas échéant le propriétaire de l’immeuble concerné s’interdit tout
déplacement/modification de position des équipements du GRD, qu’il s’agisse du raccordement ou du
dispositif de comptage.
L’URD ou le cas échéant le propriétaire de l’immeuble concerné a l’obligation de prendre toutes les
précautions nécessaires et utiles pour éviter tout dommage au raccordement. Le cas échéant, en
particulier en vue de la démolition de l’immeuble, il demandera préalablement au GRD l’enlèvement
```

### pipelines-act-1965 p-f6c2b17e6745f9a833369df0 (context by lk-ec0bef12-e136-4d8e-b625-e7de940cacb0)

```text
(1)<W 2011-06-11/13, art. 2, 028; Inwerkingtreding : 11-07-2011>
(2)<W 2012-01-08/02, art. 55, 029; Inwerkingtreding : 21-01-2012>
(3)<W 2014-03-26/06, art. 2, 034; Inwerkingtreding : 01-04-2014>
(4)<W 2014-05-08/23, art. 19, 035; Inwerkingtreding : 14-06-2014>
(5)<W 2015-07-08/01, art. 2, 037; Inwerkingtreding : 26-07-2015>
(6)<W 2016-12-25/03, art. 3, 039; Inwerkingtreding : 08-01-2017>
(7)<W 2017-07-31/04, art. 2, 041; Inwerkingtreding : 19-08-2017>
(8)<W 2017-07-31/04, art. 2, 041; Inwerkingtreding : 01-06-2019>
(9)<W 2019-05-09/10, art. 2, 042; Inwerkingtreding : 24-06-2019>
(10)<W 2019-05-02/30, art. 1, 043; Inwerkingtreding : 01-01-2020>
(11)<W 2020-06-12/10, art. 2, 047; Inwerkingtreding : 01-09-2021>
(12)<W 2021-05-18/04, art. 3, 048; Inwerkingtreding : 06-06-2021>
(13)<W 2021-06-04/21, art. 2, 053; Inwerkingtreding : 01-01-2022>
(14)<W 2022-02-14/04, art. 7, 054; Inwerkingtreding : 16-02-2022>
(15)<W 2022-02-28/03, art. 2, 055; Inwerkingtreding : 18-03-2022>
(16)<W 2023-05-21/02, art. 13, 060; Inwerkingtreding : 17-06-2023>
(17)<W 2026-03-11/08, art. 3, 067; Inwerkingtreding : 12-05-2026>
(18)<W 2026-07-12/05, art. 10, 068; Inwerkingtreding : 01-01-2027>
HOOFDSTUK II. - Draagwijdte van deze wet.
```

### pipelines-act-1965 p-4cbd1e477b77cb159f0f21bb (cited by lk-ec0bef12-e136-4d8e-b625-e7de940cacb0)

```text
Art. 2.<W 1999-04-29/43, art. 3, 003; Inwerkingtreding : onbepaald ; Inwerkingtreding : 05-06-2002 voorzover het art. 2, � 1 vervangt ; Inwerkingtreding : 24-10-2000 voorzover het art. 2, � 3 vervangt; ED 22-09-2001 voorzover het art. 2, � 2 invoegt> � 1. De bouw en de exploitatie van vervoerinstallaties zijn aan de voorschriften van deze wet onderworpen indien deze installaties zijn bestemd of worden gebruikt :
1� voor de bevoorrading in gas van [1 distributienetbeheerders]1;
2� voor ��n van de hierna vermelde doeleinden :
a) de bevoorrading in gas van eindafnemers van wie de gasafname aan iedere leveringsaansluiting bestendig minimum ��n miljoen m3 per jaar bedraagt;
b) het vervoer van gas zonder distributie of levering van gas op het Belgisch grondgebied;
c) de bevoorrading van een onderneming in gas waarvan de chemische samenstelling of de fysische eigenschappen (met uitzondering van het stikstofgehalte) verschillen van die van het gas geleverd door de distributieonderneming die de betrokken gemeente bevoorraadt;
d) de bevoorrading in gas van een eindafnemer aan wie de [1 distributienetbeheerder]1 die de betrokken gemeente bevoorraadt, niet een voldoende hoeveelheid gas levert overeenkomstig de algemene voorwaarden van het abonnement of van het bevoorradings- of leveringscontract, inzonderheid binnen de termijn die voor de uitvoering van de leveringen in voornoemde algemene voorwaarden is gesteld;
e) de bevordering van het meest economische verbruik van onvermijdelijke gassen;
f) de bevoorrading in gas van een onderneming in moeilijkheden door middel van tijdelijke installaties en gedurende de tijd die strikt nodig is voor het uitvoeren van de noodzakelijke herstellingen;
g) de verbinding tussen installaties voor gasproductie en de verschillende exploitatiezetels van eenzelfde onderneming;
h) de verbinding tussen productie-, vervoer- of distributie-installaties met het oog op uitwisseling, wederzijdse hulp of een beter benutten van deze installaties;
i) de verbinding tussen gasvelden, tussen gasfabrieken, tussen gasvelden of gasfabrieken en samendrukkings- of ontspanningsstations, tussen samendrukkingsstations, tussen ontspanningsstations of tussen samendrukkings- en ontspanningsstations.
� 2. De levering van (aardgas) is aan de voorschriften van deze wet onderworpen indien zij gebeurt ter bevoorrading van distributieondernemingen, enerzijds, of van eindafnemers van wie de (aardgasafname) aan iedere leveringsaansluiting bestendig minimum ��n miljoen m3 per jaar bedraagt, anderzijds. <W 2001-07-16/30, art. 3, 005; Inwerkingtreding : 30-07-2001>
� 3. De Koning kan het toepassingsgebied van deze wet of van sommige bepalingen ervan bij een in Ministerraad overlegd besluit uitbreiden :
1� tot de bouw en de exploitatie van andere installaties voor gasvervoer dan deze bedoeld in � 1, of tot andere leveringen van gas dan deze bedoeld in � 2;
2� tot de bouw en de exploitatie van leidingen voor het vervoer van andere producten dan gas.
[1 � 4. De door deze wet opgestelde regels voor aardgas, met inbegrip van LNG, zijn eveneens van toepassing, op niet-discriminerende wijze, op biogas en gas uit biomassa of andere gassoorten, in de mate dat het technisch mogelijk is om deze veilig te injecteren en te vervoeren over het aardgasvervoersnet en in de mate dat deze gassoorten in overeenstemming zijn met de toepassing van artikel 15/5undecies aangenomen gedragscode, en ook verenigbaar zijn met de kwaliteitsnormen die op het aardgasvervoersnet vereist worden.]1
[2 � 5. Tenzij uitdrukkelijk anders is bepaald in de wet van 11 juli 2023 betreffende het vervoer van waterstof door middel van leidingen, zijn de bepalingen van deze wet niet van toepassing op het vervoer van waterstof.]2
----------
(1)<W 2012-01-08/02, art. 56, 029; Inwerkingtreding : 21-01-2012>
```

### pipelines-act-1965 p-e7a45e71836b8e18e62d674b (context by lk-ec0bef12-e136-4d8e-b625-e7de940cacb0)

```text
(2)<W 2023-07-11/02, art. 29, 061; Inwerkingtreding : 04-08-2023>
HOOFDSTUK III. - (Bepalingen betreffende de vervoersvergunningen en de beheerders) <W 2005-06-01/33, art. 3, 011; Inwerkingtreding : 24-06-2005>
Afdeling 1-Vervoersvergunningen [1 ...]1 <Ingevoegd bij W 2005-06-01/33, art. 4; Inwerkingtreding : 24-06-2005>
----------
(1)<W 2013-12-26/14, art. 14, 033; Inwerkingtreding : 31-12-2013>
```

