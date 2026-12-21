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
  "detail": "run by the remote factory executor at 44f4f2656acb03b560a677d22f9515e901b50960"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at 44f4f2656acb03b560a677d22f9515e901b50960"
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

## lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616

- inputSha256: `2b98d5050952417400f52d8d5aee6942a84a42d384a6f91bfc3a7a74d7675dbe`
- dependencyDigests: `{}`
- passages: walloon-site-coordination-rules-decree-2015-07-16-gazette/p-6b3d1c6fe2965370b0ab9a60 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-3ddbd30dc4e7e7557c4ce8ab (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-945e24f04fab3ee5f4842203 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-98faba5fa9e37dac0ba1290f (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-194f38ed58888df65fdba1fa (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-c67defcc1f08fdbd262c85b8 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-2bc894f3cfd2e49679c40cce (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-af73e24a693b5eb3329ab0d6 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-3f06103c571171dc37819845 (context), walloon-road-works-decree-2009/p-79a74d1fe4ba64ea695808d6 (context), walloon-road-works-decree-2009/p-1cbd260c92c66eeb64556dff (cited), walloon-road-works-decree-2009/p-dbc1e8970bf3f3f996c1e4f2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616","kind":"obligation","title":"Persons referred to in art. 8 of the Walloon decree of 30 April 2009 must register with the Site Coordination Commission with name, contact person, enterprise number, services and installations operated and their areas, and report changes within thirty calendar days (technical regulation of 20 March 2015, art. 2)","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-3ddbd30dc4e7e7557c4ce8ab","quote":"De personen bedoeld in artikel 8 van het decreet moet zich bij de Coördinatiecommissie van de werven doen"},{"id":"e2","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-194f38ed58888df65fdba1fa","quote":"Les personnes visées à l'article 8 du décret se font connaître auprès de la Commission de coordination des chantiers"},{"id":"e3","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-3ddbd30dc4e7e7557c4ce8ab","quote":"3o het ondernemingsnummer, indien bestaand;"},{"id":"e4","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-194f38ed58888df65fdba1fa","quote":"les aires géographiques où les installations sont exploitées, en précisant les communes et les localités."},{"id":"e5","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-3ddbd30dc4e7e7557c4ce8ab","quote":"Elke wijziging van de punten 1o tot 5o van het vorig lid, wordt uiterlijk binnen dertig kalenderdagen van hun"},{"id":"e6","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-194f38ed58888df65fdba1fa","quote":"au plus tard dans les trente jours calendrier de leur entrée en vigueur, à la Commission."},{"id":"e7","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-af73e24a693b5eb3329ab0d6","quote":"En vigueur du 12/09/2015 au ..."},{"id":"e8","sourceId":"walloon-road-works-decree-2009","passageId":"p-1cbd260c92c66eeb64556dff","quote":"Sont tenues de se faire connaître auprès de la Commission, dans les cent vingt jours de l'entrée en vigueur du présent décret, par envoi, les personnes (...) suivantes:"},{"id":"e9","sourceId":"walloon-road-works-decree-2009","passageId":"p-1cbd260c92c66eeb64556dff","quote":"les gestionnaires ainsi que les personnes morales qui en dépendent et qui disposent du droit d'utiliser la voirie ou le cours d'eau pour y exécuter des chantiers;"},{"id":"e10","sourceId":"walloon-road-works-decree-2009","passageId":"p-1cbd260c92c66eeb64556dff","quote":"celles qui disposent du droit d'utiliser la voirie ou le cours d'eau pour y exécuter des chantiers."},{"id":"e11","sourceId":"walloon-road-works-decree-2009","passageId":"p-1cbd260c92c66eeb64556dff","quote":"Toute personne (...)visée à l'alinéa 1er est tenue de se faire connaître dans les cent vingt jours qui suivent la date à laquelle elle acquiert le droit d'utiliser la voirie ou le cours d'eau pour y exécuter des chantiers."}],"actor":{"text":"The persons referred to in art. 8 of the decree of 30 April 2009: telecommunications network operators, radio and television distribution operators, managers of energy transport and distribution networks, carriers, distributors and collectors of fluids, the road or watercourse managers and the legal persons depending on them that have the right to use the road or watercourse to execute sites there, and other persons that have that right.","evidenceIds":["e1","e2","e8","e9","e10"]},"action":{"text":"Submit a file to the Commission with at least: name or company name, address, e-mail and telephone; the contact person's details; the enterprise number if any; the nature of the services provided and installations operated; the geographic areas (municipalities and localities) where they are operated.","evidenceIds":["e3","e4"]},"timing":[{"text":"Changes to these items are communicated to the Commission at the latest within thirty calendar days of their taking effect.","evidenceIds":["e5","e6"]},{"text":"Under art. 8 of the decree of 30 April 2009 itself, registration is due within 120 days of the decree's entry into force or, later, within 120 days of the date on which the person acquires the right to use the road or watercourse to execute sites.","evidenceIds":["e8","e11"]},{"text":"Wallex shows the approving decree in force from 12 September 2015.","evidenceIds":["e7"]}],"limitations":["Read in the Wallex French text of the Walloon government decree of 16 July 2015 approving the technical regulation of 20 March 2015 of the Site Coordination Commission (LEGISLATION; Wallex shows it in force from 12 September 2015) and in the Belgian Official Gazette of 2 September 2015 (SECONDARY extraction with the French, German and Dutch versions). The decree of 30 April 2009 on the information, coordination and organisation of sites under, on or above roads and watercourses, to which every article refers, is archived as walloon-road-works-decree-2009 (Wallex consolidated French text); only its art. 8 was read for this proposition. Later amendments and force on 8 December 2026 were not verified. The gazette OCR renders the euro sign as 'S'.","The Dutch gazette text is a translation; the French Wallex text was used to check meaning. Art. 8 of the decree lists the persons; whether a given construction company has 'the right to use the road or watercourse to execute sites' (art. 8, 6°) depends on its situation and is not established here.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."]}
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

## lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4

- inputSha256: `e27a212911fd6d0f17788f3935086d37dead74bad9ab306fb6cad9c8c7150151`
- dependencyDigests: `{}`
- passages: pipelines-act-1965/p-12e29a511cc5fc53a9f5da48 (context), pipelines-act-1965/p-21ff3b2bb7fa13d8b42af425 (cited), pipelines-act-1965/p-d97d61ab7b28f7dd6632fde3 (context), pipelines-act-1965/p-10ffbbab1c1f6c49001eecea (context), pipelines-act-1965/p-b5ffa2b7f18fd23bd3d7e4b3 (cited), pipelines-act-1965/p-2f9ca5aeefd788a3ff215383 (cited), pipelines-act-1965/p-c77c30827c443fddf28b42cf (context), pipelines-act-1965/p-2f7609c7d50a594ee00b7c08 (cited), pipelines-act-1965/p-b8614dc5b71d595161424522 (context), pipelines-works-royal-decree-1988/p-cfa2db442a03726a42c2d2b1 (context), pipelines-works-royal-decree-1988/p-23a10ca2bb29e9230b5493b4 (cited), pipelines-works-royal-decree-1988/p-23be97f8ecf0ecb2ea793b70 (context), pipelines-act-1965/p-dfbde299ea804137a1d591a7 (context), pipelines-act-1965/p-3e56931c129aa21cdc0b316e (context), pipelines-act-1965/p-60d3ca0162820a8fb22442f2 (cited), pipelines-act-1965/p-ba6a0cbb4b4516e1cb61d956 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4","kind":"reference","title":"Act of 12 April 1965 on the transport of gaseous and other products by pipeline, art. 16, first paragraph, 8° (wording from 14 May 2016): the King sets the rules to be observed by everyone who carries out, has carried out or plans works near pipeline transport installations, which may impose safety obligations on those carrying out works, without prejudice to chapter V of the Well-being at Work Act of 4 August 1996; the royal decree of 21 September 1988 is based on it; art. 17/1 keeps those obligations alongside the permit holder's own duty of means; art. 20/1, § 2 lets the King attach criminal penalties of at most six months' imprisonment and a fine of €495.79 to provisions of implementing decrees He designates; separately, art. 17/2, § 1, 2° sets an administrative fine of €50 to €20,000 for breaching implementing decrees based on arts. 16 and 17, and art. 19 sets criminal penalties for breaching the Act's implementing decrees","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-act-1965","passageId":"p-21ff3b2bb7fa13d8b42af425","quote":"Voor de uitvoering van deze wet bepaalt de Koning onder meer :"},{"id":"e2","sourceId":"pipelines-act-1965","passageId":"p-21ff3b2bb7fa13d8b42af425","quote":"de voorschriften die moeten worden in acht genomen door eenieder die, in de nabijheid van vervoerinstallaties door middel van leidingen, werken uitvoert, doet uitvoeren of beoogt uit te voeren."},{"id":"e3","sourceId":"pipelines-act-1965","passageId":"p-21ff3b2bb7fa13d8b42af425","quote":"Deze voorschriften kunnen veiligheidsverplichtingen voorzien ten laste van de natuurlijke en rechtspersonen die werken uitvoeren in de nabijheid van leidingen, zonder afbreuk te doen aan de bepalingen van hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en haar uitvoeringsbesluiten."},{"id":"e4","sourceId":"pipelines-act-1965","passageId":"p-b5ffa2b7f18fd23bd3d7e4b3","quote":"Zonder afbreuk te doen aan de verplichtingen in hoofde van de betrokkenen bij de uitvoering van werken in de nabijheid van vervoerinstallaties bedoeld in het koninklijk besluit van 21 september 1988, moeten de vervoerinstallaties aan de interne en externe belastingen kunnen weerstaan waaraan zij kunnen worden onderworpen in normale bedrijfsomstandigheden zoals beschreven in de Technische Codes."},{"id":"e5","sourceId":"pipelines-act-1965","passageId":"p-2f7609c7d50a594ee00b7c08","quote":"De Koning kan strafsancties bepalen voor inbreuken op de bepalingen van de uitvoeringsbesluiten van deze wet die Hij aanduidt. Deze strafsancties mogen een gevangenisstraf van zes maanden en een geldboete van [1 495,79 euro]1 niet overschrijden."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-23a10ca2bb29e9230b5493b4","quote":"Gelet op de wet van 12 april 1965 betreffende het vervoer van gasachtige produkten en andere door middel van leidingen, inzonderheid op artikel 16, eerste lid, 8"},{"id":"e7","sourceId":"pipelines-act-1965","passageId":"p-2f9ca5aeefd788a3ff215383","quote":"De volgende personen worden bestraft met een administratieve geldboete van 50 tot 20.000 euro :"},{"id":"e8","sourceId":"pipelines-act-1965","passageId":"p-2f9ca5aeefd788a3ff215383","quote":"zij die de bepalingen van deze wet of een van de uitvoeringsbesluiten ervan die genomen zijn op basis van de artikelen 16 en 17 overtreden."},{"id":"e9","sourceId":"pipelines-act-1965","passageId":"p-60d3ca0162820a8fb22442f2","quote":"van deze wet en van de besluiten gesteld tot uitvoering van deze wet wordt gestraft met gevangenisstraf van acht dagen tot een maand en met geldboete van [1 2,48 euro tot 2.478,94 euro ]1, of met"}],"actor":{"text":"The King (federal government), for rules binding everyone who carries out, has carried out or plans works near pipeline transport installations.","evidenceIds":["e1","e2"]},"action":{"text":"Sets the rules to be observed for works near pipeline transport installations, which may include safety obligations for the natural and legal persons carrying out such works; the royal decree of 21 September 1988 cites art. 16, first paragraph, 8° as its legal basis.","evidenceIds":["e2","e3","e6"]},"conditions":[{"text":"The rules apply without prejudice to chapter V of the Well-being at Work Act of 4 August 1996 (temporary or mobile construction sites) and its implementing decrees.","evidenceIds":["e3"]},{"text":"The permit holder's duty that its installations withstand normal internal and external loads is a duty of means and applies without prejudice to the obligations of those involved in works near the installations under the royal decree of 21 September 1988.","evidenceIds":["e4"]}],"quantities":[{"text":"Criminal penalties the King may set for designated provisions of implementing decrees: at most six months' imprisonment and a fine of €495.79.","evidenceIds":["e5"]},{"text":"Art. 17/2, § 1, 2° (in force 14 June 2014): an administrative fine of €50 to €20,000 for those who breach the Act or one of its implementing decrees taken on the basis of arts. 16 and 17.","evidenceIds":["e7","e8"]},{"text":"Art. 19: breach \"(van artikel 22) van deze wet en van de besluiten gesteld tot uitvoering van deze wet\" is punished with eight days to one month of imprisonment and a fine of €2.48 to €2,478.94, or one of these; the scope of the words \"(van artikel 22)\" is not settled here.","evidenceIds":["e9"]}],"limitations":["Source: Act of 12 April 1965 on the transport of gaseous and other products by pipeline (Belgian Official Gazette 7 May 1965, numac 1965041214, in force 17 June 1965), Justel consolidation with text updates to 20 July 2026, as archived by the project (SHA-256 b9226473…5feec8e8), plain text without version IDs. The title note marks the Act repealed for the Walloon Region as regards environmental protection for installations covered by the decree of 11 March 1999; its effect on the cited articles was not verified. Amendment notes are as printed in the copy; the authentic Gazette texts were not verified.","The archived text of the royal decree of 21 September 1988 contains no article designating provisions for criminal penalties under art. 20/1, § 2. Justel's list of the 185 implementing decrees of the Act (`pipelines-act-1965-implementing-decrees-list`, a secondary source giving titles only, saved 10 December 2026) shows no decree made under art. 20/1, § 2; the only penalty decree in it is the royal decree of 15 March 1966 on penalties for breaches of gas-transport commitments (\"strafbepalingen die toepasselijk zijn in geval van niet-nakoming van de verbintenissen inzake gasvervoer\"), which predates art. 20/1 and, per the archive note of 10 December 2026, rests on art. 16, 7°. Such a designation may not exist; its absence is not proven. Independently of art. 20/1, § 2, the archived Act attaches sanctions to breaches of implementing decrees in art. 17/2, § 1, 2° (administrative fine) and art. 19 (criminal penalties), and the 1988 decree rests on art. 16, first paragraph, 8°; these two articles were added by the second reading of 10 December 2026, the first research pass having left them out. In art. 19 the words \"(van artikel 22)\", inserted by the Act of 29 April 1999, leave open whether the article covers every implementing decree or only art. 22 and its decrees. That reading, how the administrative fine and the criminal penalty relate, who the offender is for a given breach of the 1988 decree, the designation of the competent officials (art. 17/2, § 2) and the criminal-law surcharge multiplier were not established.","Art. 16 also appears in a separate version for the Brussels-Capital Region in the copy (passage p-d97d61ab7b28f7dd6632fde3), with point 3° repealed for Brussels as regards worksites; point 8° reads the same there.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4

- inputSha256: `fbca582b5e1b85ccdf01c923a3ea98da3c143240dc8fc88c2e3cd37b358f10db`
- dependencyDigests: `{}`
- passages: walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8cc66a675f0624f5c307b6b2 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-0b509f84ab2e4c5e84d2b78f (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-251a285329ed9de229b2232d (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-7dcd1189d9f424f8722d6ff1 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9763077a2ee40f69e781cbea (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-c75efd77d34f46efa3a80ff5 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-f161cd4f90465a0af494154b (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-d4aa362bf87ff009328f9e1a (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-bf64d14a40e46cd671ba0743 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-a494a623a26bdbb426286b03 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-a5e9e5d152c748c5c84b6f1c (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature headings M (fences, boundary walls and retaining walls that delimit the property) and J6 and J7 (fences and walls that do not delimit it): all these rows are marked as not requiring an architect, including boundary fences of at most 2,00 m of the listed types, gates of at most 2,00 m, retaining walls under 0,70 m, and, with the limited-impact mark, other fences and gates, retaining walls over 0,70 m and boundary walls next to an authorised construction","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-0b509f84ab2e4c5e84d2b78f","quote":"M Clôtures, murs de La pose de clôtures de 2,00 m de hauteur\nclôtures, murs de maximum constituées soit\nsoutènement qui a) de piquets reliés entre eux par des fils ou\ndélimitent la treillis avec, éventuellement, à la base,\npropriété. une plaque de béton ou un muret de 1,00\nm de hauteur maximum ;\nb) de piquets reliés entre eux par une ou"},{"id":"e5","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-251a285329ed9de229b2232d","quote":"deux traverses horizontales\nc) de palissades en bois de 1,00 m de\n1 x x\nhauteur maximum ;\nd) de gabions d’une épaisseur maximale de\n20 cm et de 1,00 m de hauteur maximum.\nLa pose de portiques, portillons ou portails\nd'une hauteur maximale de 2,00 m permettant\nune large vue sur la propriété.\nSituation :\nLes actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation."},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-251a285329ed9de229b2232d","quote":"La pose de clôtures de 2,00 m de hauteur\nmaximum non visibles depuis la voirie ou à\nl’arrière d’un bâtiment.\n2 x x"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7dcd1189d9f424f8722d6ff1","quote":"portillons qui ne remplissent pas les conditions\n3 x x\nvisées aux points 1 à 2 ou qui ne sont pas visés\nau point 1 et 2.\nLa construction ou la transformation de murs\n4 de soutènement de moins de 0,70 m de haut, x x\nen ce compris en gabions.\nLa construction ou la transformation de murs de\nsoutènement de plus de 0,70 m de haut ou de\n5 x x\nmurs de clôture aux abords d’une construction\nou d’une installation dûment autorisée.\nA l’exception de la démolition des murs\nentourant un cimetière, la démolition ou\n6 l’enlèvement des éléments visés aux points 1 à 3 x x"},{"id":"e8","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-f161cd4f90465a0af494154b","quote":"S’ils sont visibles depuis le domaine public, pour\nautant qu’ils ne délimitent pas la propriété :"},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-f161cd4f90465a0af494154b","quote":"iii) de palissades en bois de 1,00 m de\nhauteur maximum ;\niv) de gabions d’une épaisseur\nmaximale de 20 cm et de 1,00 m de"},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-d4aa362bf87ff009328f9e1a","quote":"b) la pose de portique, portail, portillon\nd’une hauteur maximale de 2,00 m ;\nc) la construction et la transformation de\nmurs de soutènement, en ce compris en"},{"id":"e11","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-bf64d14a40e46cd671ba0743","quote":"d) la construction et la transformation de\nmurs d’une hauteur maximale de 1,00 m."},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-bf64d14a40e46cd671ba0743","quote":"S’ils ne sont pas visibles depuis le domaine\npublic, pour autant qu’ils ne délimitent pas la\npropriété :"},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-bf64d14a40e46cd671ba0743","quote":"iii) de palissades en bois ;\niv) de gabions d’une épaisseur\n7 x x"},{"id":"e14","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-a494a623a26bdbb426286b03","quote":"murs de soutènement, en ce compris en\ngabions, d’une hauteur maximale de 1.00\nm;\nd) la construction et la transformation de\nmurs d’une hauteur maximale de 2,00 m."},{"id":"e15","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-f161cd4f90465a0af494154b","quote":"6 ou deux traverses horizontales ; x x"},{"id":"e16","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e17","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e18","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-251a285329ed9de229b2232d","quote":"l’arrière d’un bâtiment.\n2 x x\nSituation :\nLes actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation."},{"id":"e19","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-bf64d14a40e46cd671ba0743","quote":"murs d’une hauteur maximale de 1,00 m.\nSituation :\nLes actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation."},{"id":"e20","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-a494a623a26bdbb426286b03","quote":"murs d’une hauteur maximale de 2,00 m.\nSituation :\nLes actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation."},{"id":"e21","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-a494a623a26bdbb426286b03","quote":"maximale de 20 cm;\nb) la pose de portique, portail, portillon\nd’une hauteur maximale de 2,00 m ;"}],"actor":{"text":"The applicant or building owner who would otherwise have to call on an architect; the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e2","e3"]},"action":{"text":"For rows M1 to M6 and J6 and J7 the table marks the column of works that do not require the compulsory intervention of an architect; M1, M2, M4, M6, J6 and J7 are also marked exempt from a planning permit, and M3 and M5 of limited impact.","evidenceIds":["e1","e3","e5","e6","e7","e13","e15"]},"conditions":[{"text":"M1: fences delimiting the property of at most 2,00 m made of posts linked by wire or mesh (possibly with a concrete plate or low wall of at most 1,00 m at the base), of posts with one or two horizontal rails, of wooden palisades of at most 1,00 m, or of gabions at most 20 cm thick and 1,00 m high; and gates of at most 2,00 m allowing a wide view of the property; not in a high flood-hazard zone.","evidenceIds":["e4","e5"]},{"text":"M2: fences of at most 2,00 m not visible from the road or at the rear of a building, not in a high flood-hazard zone. M3 (limited impact): fences and gates that do not meet or are not covered by points 1 and 2.","evidenceIds":["e6","e7","e18"]},{"text":"M4: building or transforming retaining walls of less than 0,70 m, gabions included. M5 (limited impact): retaining walls of more than 0,70 m, or boundary walls next to a duly authorised construction or installation. M6: demolishing or removing the elements of points 1 to 3, except walls around a cemetery, provided the waste is removed.","evidenceIds":["e7"]},{"text":"J6, where visible from the public domain and not delimiting the property: fences of the listed types (wooden palisades and gabions at most 1,00 m high), gates of at most 2,00 m, retaining walls of at most 1.00 m and walls of at most 1,00 m; not in a high flood-hazard zone.","evidenceIds":["e8","e9","e10","e11","e15","e19"]},{"text":"J7, where not visible from the public domain and not delimiting the property: the same fence types (wooden palisades and gabions without a height limit in the row; gabions at most 20 cm thick), gates of at most 2,00 m, retaining walls of at most 1.00 m and walls of at most 2,00 m; not in a high flood-hazard zone.","evidenceIds":["e12","e13","e14","e20","e21"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived table is the version applicable from that date.","evidenceIds":["e16","e17"]}],"quantities":[{"text":"Thresholds quoted: boundary fences and gates 2,00 m, base wall, palisades and gabions 1,00 m, gabions 20 cm thick (M1); retaining walls 0,70 m (M4, M5); walls 1,00 m if visible and 2,00 m if not (J6, J7).","evidenceIds":["e4","e5","e7","e11","e14"]}],"limitations":["How the marks were read: the archived Wallex PDF gives each row an 'x' in up to three columns, headed 'Sont exonérés du permis d’urbanisme', 'Sont d’impact limité' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'. The extracted text quoted here keeps the marks ('1 x x') but not their horizontal position, so the quotes themselves do not show which column each 'x' is in. The columns were read from the PDF's text positions (pdftotext -layout) and checked by Fable on 10 December 2026 on a copy of the archived PDF, from the word coordinates (pdftotext -tsv) and from rendered pages: the marks sit at three horizontal positions only (about 425, 471 and 530 pt), under the three headings in that order, and the columns stated for the rows of this proposition match. Of the 175 mark lines found on the 43 pages, 135 fall in the permit-exempt and architect columns, 35 in the limited-impact and architect columns, 3 in the architect column alone (B5, K1, K2) and 2 in the limited-impact column alone (B7 and D2, which therefore do not carry the architect exemption); each of the 175 numbered rows has a mark line. A spot check of the Gazette's own table of 29 April 2025 as page images (pp. 45483 to 45486: rows A9 to A13, B1 to B9, C1 to C3, D1, D2 and E1) showed the same marks; the other rows were not compared with the Gazette, whose table has no usable text layer in the archived copy.","M5 groups retaining walls over 0,70 m with boundary walls 'aux abords d’une construction ou d’une installation dûment autorisée'; whether that location qualifier applies to both is not settled by the wording. The table writes '1.00 m' (with a point) for retaining walls in J6 and J7 and '1,00 m' elsewhere; quoted as written. M4 covers retaining walls of less than 0,70 m and M5 those of more than 0,70 m; a wall of exactly 0,70 m is named by neither row. Art. R.IV.1-1 takes certain works on heritage-protected property out of the permit exemption (see lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5); whether that reaches fences and walls was not assessed. M7 (demolition of the walls of points 4 and 5) is also marked but not described here.","Source: Wallex consolidated annex to art. R.IV.1-1 (v.41.2, 'version applicable à partir du 1er mai 2025'), archived as walloon-codt-r-iv-1-1-nomenclature-wallex-2025; it begins in the definitions (11° onwards), so the first paragraphs of art. R.IV.1-1 are quoted from the Gazette of 29 April 2025. Whether the table changed after the version archived, and force on 10 December 2026, were not verified. Rubrics U1, V1 and V2 entered into force on 1 July 2025 and are not covered here. The German-speaking Community's own version of R.IV.1-1 is not covered.","Art. R.IV.1-2 adds further acts that need no architect (see lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'structure portante', 'non visible depuis la voirie', 'mêmes matériaux' or 'tonalité similaire' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26

- inputSha256: `e34716339c4c51f88b215f900d5d02e359d0ad95f35c1d6eae7b5a391b3368d5`
- dependencyDigests: `{}`
- passages: walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-a5e9e5d152c748c5c84b6f1c (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9ea79ac17a26ab6e37f09534 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-35a7e6bdee899c9cd532d22a (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-df845e252b4c30cd98ed9edd (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-cc599ed1cfcfa828f3947fc7 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-79f0d6e9da0c461600e65fed (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-1b1218e9366d8472dd357a8c (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8b0781c1c75c8400de7d41eb (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8cc66a675f0624f5c307b6b2 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-79cade15fb89515c43082ec2 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-b4163dfcd9652b0c86736d12 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-0ddf56b2b290a1ee3538649a (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-bc5d2ca7c1ca680457e46cca (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-c56c5636bd4019b39a3d2928 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9435e3941b57a2b6fec7252c (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-007aa1962c19141655de733f (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-e331f72baa1d1f0d888c0424 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature headings L (solar modules and heat pumps), X (private connections, buried tanks and septic tanks outside the public road) and P1 (temporary site installations): the rows read are marked as not requiring an architect, including solar modules integrated in or placed on an existing building (projection at most 0,30 m and slope difference at most 15 degrees on a pitched roof), heat pumps placed 3 m from the boundaries and not visible from the road, private connections to buried networks on the property, aerial tanks, and temporary site huts, canteens and sanitary units during authorised works","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-9ea79ac17a26ab6e37f09534","quote":"Energies Le placement d'un ou de plusieurs modules de\nrenouvelables production d'électricité ou de chaleur dont la\nModules de source d’énergie est solaire, ainsi que\nproduction l’installation de stockage d'énergie qui y est\nd'électricité ou de associée et qui est localisée sur la même\nchaleur propriété telle une batterie, lorsque le ou les\nmodules :\na) soit sont intégrés dans ou placés sur un\nbâtiment existant, en façade ou en\ntoiture ;"},{"id":"e5","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-35a7e6bdee899c9cd532d22a","quote":"Un module est intégré :\n1 x x\na) soit lorsqu’il est fixé sur une toiture à\nL\nversant(s), la projection du débordement\ndans le plan vertical est inférieure ou\négale à 0,30 m et la différence entre les\npentes du module et de la toiture de ce\nbâtiment est inférieure ou égale à 15\ndegrés ;\nb) soit lorsqu’il est fixé sur une toiture plate,\nle débordement vertical est de 1,50 m\nmaximum et la pente du module est de 35\ndegrés maximum ;\nc) soit lorsqu’il est fixé sur une élévation, la\nprojection du débordement dans le plan\nhorizontal est comprise entre 1,20 et 1,50\nm et la pente du module est comprise\nentre 25 et 45 degrés."},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-79f0d6e9da0c461600e65fed","quote":"Le remplacement d'un ou de plusieurs modules\nde production d'électricité ou de chaleur dont la\n3 x x"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-1b1218e9366d8472dd357a8c","quote":"la même propriété lorsqu’ils n'impliquent pas\nl'utilisation d'espace supplémentaire et sont\nconformes aux mesures d'atténuation des\nincidences sur l'environnement applicables\nétablies pour l'installation d'origine."},{"id":"e8","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-8b0781c1c75c8400de7d41eb","quote":"4 y est associée telle une batterie et qui est x x\nlocalisée sur la même propriété qui ne\nremplissent pas les conditions visées aux points\n1 à 3 et qui ne sont pas visées à l’article D.IV.48,\nalinéas 5 à 7.\nL'installation d’une pompe à chaleur non liée à\nun processus industriel en ce compris la pompe\nà chaleur géothermique qui atteint une\nprofondeur maximale de 500 mètres.\nSituation :\n• au sol, en toiture plate ou fixé en façade\n5 x x\nà une distance de 3 m par rapport aux\nlimites mitoyennes et non visible depuis\nla voirie de desserte.\nLes actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation."},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-b4163dfcd9652b0c86736d12","quote":"X Egouttage, L’installation, le déplacement, la transformation\ncanalisation et de raccordements privés, en ce compris les\nréseaux en 1 armoires techniques, aux réseaux enterrés de x x\ndehors du fluide, d'énergie, de télécommunication ainsi\ndomaine public que l’installation, le déplacement, la"},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-0ddf56b2b290a1ee3538649a","quote":"de la voirie, des transformation de citernes à eau ou\nvoies ferrées et combustibles enfouies, drains, avaloirs, filets\ndes cours d’eau, d'eau, regards, taques et fosses septiques et\nforages et prises tout autre système d'épuration individuelle des\nd’eau eaux usées domestiques pour autant que,\ncumulativement :\na) les déblais éventuels nécessaires à ces\naménagements n’entrainent aucune\nmodification sensible du relief du sol au\nsens de l’article R.IV.4-3 sur le restant de\nla propriété ;\nb) ces dispositifs soient en rapport avec\nl'infrastructure nécessaire à\nl'aménagement de la propriété et situés\nexclusivement sur celle-ci."},{"id":"e11","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-bc5d2ca7c1ca680457e46cca","quote":"ne remplissent pas les conditions visées au point\n1.\n3 Le placement de citernes aériennes. x x"},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-007aa1962c19141655de733f","quote":"P Constructions et Les constructions provisoires d'infrastructures\ninstallations de chantiers relatifs à des actes et travaux\nprovisoires autorisés, en ce compris les réfectoires,\nlogements et sanitaires ainsi que les pavillons\nd'accueil, pendant la durée des actes et travaux\n1 x x\net pour autant que le chantier se poursuive de\nmanière continue.\nSituation :\nLes actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"16° zone soumise à un aléa élevé d’inondation : la zone d’actes et travaux est située en tout\nou en partie dans une zone d’aléa élevé par débordement de cours d’eau ou axe d’aléa\nélevé par ruissellement concentré identifié dans la cartographie de l’aléa d’inondation"},{"id":"e14","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e15","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e16","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-bc5d2ca7c1ca680457e46cca","quote":"Les actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation.\n2 Les raccordements privés, en ce compris les"}],"actor":{"text":"The applicant or building owner who would otherwise have to call on an architect; the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e2","e3"]},"action":{"text":"For rows L1, L3, L4 and L5, X1 to X3 and P1 the table marks the column of works that do not require the compulsory intervention of an architect; L1, L3, L5, X1 and P1 are also marked exempt from a planning permit, and L4, X2 and X3 of limited impact.","evidenceIds":["e1","e3","e5","e6","e8","e9","e11","e12"]},"conditions":[{"text":"L1: placing one or more solar electricity or heat modules, with the associated storage such as a battery on the same property, integrated in or placed on an existing building, in the façade or roof (or on an existing artificial structure whose main purpose is not solar production or storage). A module is integrated on a pitched roof where the vertical projection of the overhang is at most 0,30 m and the slope difference is at most 15 degrees; on a flat roof where the vertical overhang is at most 1,50 m and the module's slope at most 35 degrees; on an elevation where the horizontal projection is between 1,20 and 1,50 m and the slope between 25 and 45 degrees.","evidenceIds":["e4","e5"]},{"text":"L3: replacing solar modules and their storage where no additional space is used and the mitigation measures set for the original installation are met. L4 (limited impact): placing or replacing solar modules that do not meet points 1 to 3 and are not covered by art. D.IV.48, paragraphs 5 to 7.","evidenceIds":["e6","e7","e8"]},{"text":"L5: a heat pump not linked to an industrial process, geothermal ones included up to 500 metres deep, on the ground, on a flat roof or fixed to a façade, at a distance of 3 m from the boundaries and not visible from the serving road, not in a high flood-hazard zone.","evidenceIds":["e8","e13"]},{"text":"X1: installing, moving or transforming private connections, technical cabinets included, to buried fluid, energy and telecommunication networks, and buried water or fuel tanks, drains, gullies, inspection chambers, septic tanks and other individual domestic waste-water treatment, provided, cumulatively, the excavation causes no significant change of ground relief on the rest of the property and the devices serve the property's own infrastructure and lie only on it, and the works are not in a high flood-hazard zone. X2 (limited impact): such works that do not meet X1's conditions. X3 (limited impact): placing aerial tanks.","evidenceIds":["e9","e10","e11","e16"]},{"text":"P1: temporary site infrastructure for authorised acts and works, including canteens, accommodation, sanitary units and reception pavilions, for the duration of the works and provided the site continues without interruption, not in a high flood-hazard zone.","evidenceIds":["e12","e13"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived table is the version applicable from that date. P1 applies only for the duration of the authorised works.","evidenceIds":["e12","e14","e15"]}],"quantities":[{"text":"Thresholds quoted: overhang at most 0,30 m and slope difference at most 15 degrees (pitched roof), overhang at most 1,50 m and slope at most 35 degrees (flat roof), projection between 1,20 and 1,50 m and slope between 25 and 45 degrees (elevation) (L1); heat pump 3 m from the boundaries, geothermal depth at most 500 metres (L5).","evidenceIds":["e5","e8"]}],"limitations":["How the marks were read: the archived Wallex PDF gives each row an 'x' in up to three columns, headed 'Sont exonérés du permis d’urbanisme', 'Sont d’impact limité' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'. The extracted text quoted here keeps the marks ('1 x x') but not their horizontal position, so the quotes themselves do not show which column each 'x' is in. The columns were read from the PDF's text positions (pdftotext -layout) and checked by Fable on 10 December 2026 on a copy of the archived PDF, from the word coordinates (pdftotext -tsv) and from rendered pages: the marks sit at three horizontal positions only (about 425, 471 and 530 pt), under the three headings in that order, and the columns stated for the rows of this proposition match. Of the 175 mark lines found on the 43 pages, 135 fall in the permit-exempt and architect columns, 35 in the limited-impact and architect columns, 3 in the architect column alone (B5, K1, K2) and 2 in the limited-impact column alone (B7 and D2, which therefore do not carry the architect exemption); each of the 175 numbered rows has a mark line. A spot check of the Gazette's own table of 29 April 2025 as page images (pp. 45483 to 45486: rows A9 to A13, B1 to B9, C1 to C3, D1, D2 and E1) showed the same marks; the other rows were not compared with the Gazette, whose table has no usable text layer in the archived copy.","Rows L2 (ground-mounted or floating modules in economic activity zones and similar sites), L6 to L8, X4 to X9, P2 to P5 and heading Y (telecommunications, gas and electricity cabinets and antennas) are also marked but not described here. In L5 the situation reads 'à une distance de 3 m' rather than 'au moins'; whether 3 m is a minimum is not stated in so many words. The chimney, flue and exhaust rows A11 to A13 are in lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5. Art. R.IV.1-1 takes changes to a building's envelope on heritage-protected property out of the permit exemption (see lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5); whether solar modules on a roof or façade count as such a change is not settled by the passages read. Electrical, gas or environmental rules that apply to these installations are outside this table and were not researched.","Source: Wallex consolidated annex to art. R.IV.1-1 (v.41.2, 'version applicable à partir du 1er mai 2025'), archived as walloon-codt-r-iv-1-1-nomenclature-wallex-2025; it begins in the definitions (11° onwards), so the first paragraphs of art. R.IV.1-1 are quoted from the Gazette of 29 April 2025. Whether the table changed after the version archived, and force on 10 December 2026, were not verified. Rubrics U1, V1 and V2 entered into force on 1 July 2025 and are not covered here. The German-speaking Community's own version of R.IV.1-1 is not covered.","Art. R.IV.1-2 adds further acts that need no architect (see lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'structure portante', 'non visible depuis la voirie', 'mêmes matériaux' or 'tonalité similaire' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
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

## lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71

- inputSha256: `3d377291152b8eae53b3ab3e418e0c2f8d98931cddab4416750ddd47aeb9c962`
- dependencyDigests: `{}`
- passages: walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9f00fc74e5de31cc985321be (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-476a163eb66cd3573d4934f2 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-53a059af109fff713db0722b (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-548f2001bc0732a435b8329f (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-d9cc1453e327ff0324f46a55 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-4104c2d32f193ca43388b68b (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-0de9d8ff9d695fa88e3c43b6 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-7315c565ffbde643dc30b67a (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-79747d0142ba1bc8bd9a6f84 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-027e91992e42aa133ac96177 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature headings B (transformation of an existing construction), C (veranda) and D (creating dwellings): rows B1 to B6, B8 and B9, C1 to C3 and D1 are marked as not requiring an architect, including replacing a roof structure without changing the volume, transformations without extension that do not affect the load-bearing structure, an extension of at most 40,00 m² without upper floor at least 2,00 m from the boundary, an outside staircase and a rear veranda of at most 40,00 m²; B7 (transformation at most doubling the footprint) and D2 (other creation of dwellings) are not so marked","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-476a163eb66cd3573d4934f2","quote":"B Transformation Le remplacement de la structure portante\nd’une d’une toiture sans modification du volume\n1 x x\nconstruction construit et pour autant que les points A1 et A8\nexistante soient respectés."},{"id":"e5","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-476a163eb66cd3573d4934f2","quote":"La transformation sans agrandissement d’une\nconstruction existante en vue de créer une ou\nplusieurs pièces non destinées à l’habitation ou\n2 x x\nà l’hébergement touristique, pour autant que, le\ncas échéant, les actes et travaux soient repris\naux points A1, A2, A4, A5, A7, A8, A9 et A11."},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-476a163eb66cd3573d4934f2","quote":"La transformation sans agrandissement d’une\nconstruction existante non visée aux points 1 et"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-53a059af109fff713db0722b","quote":"3 x x\n2 et qui ne portent pas atteinte à la structure\nportante de la construction."},{"id":"e8","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-53a059af109fff713db0722b","quote":"La transformation avec agrandissement\nconforme aux prescriptions décrétales et\nréglementaires du plan de secteur ou aux\nnormes du guide régional d’urbanisme d’une\nconstruction existante en vue de créer une pièce\nnon destinée à l’habitation ou à l’hébergement\ntouristique, aux conditions cumulatives\nsuivantes :"},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-53a059af109fff713db0722b","quote":"a) un seul volume secondaire par propriété,\nc’est-à-dire qu’il n’existe pas d’autre\nvolume secondaire sur la propriété, et\nqu’il n’existe pas plus d’une véranda sur\n4 la propriété ; x x\nb) l’extension est d’une emprise au sol\ninférieure ou égale 40,00 m² et est :\ni) soit un volume secondaire sans\nétage, ni sous-sol ;"},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-548f2001bc0732a435b8329f","quote":"ii) soit la prolongation du volume\nprincipal et l’ensemble formé est\nsans étage, ni sous-sol ;\nc) l’extension est effectuée dans des\nmatériaux de tonalité similaire à ceux de\nla construction existante ;\nd) l’extension est implantée à 2,00 m\nminimum de la limite mitoyenne ;"},{"id":"e11","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-d9cc1453e327ff0324f46a55","quote":"e) les actes et travaux ne sont pas situés\ndans une zone soumise à un aléa élevé\nd’inondation.\nLa transformation d’une construction existante\nqui répond aux conditions cumulatives reprises\nau point 4 et qui n’est pas conforme aux\n5 x"},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-d9cc1453e327ff0324f46a55","quote":"6 Le placement d’un escalier extérieur. x x\nLa transformation d’une construction existante\nautre que celles visées aux points 1 à 6 pour\n7 x\nautant que l’emprise au sol de l’ensemble formé\nsoit au maximum doublée."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-d9cc1453e327ff0324f46a55","quote":"La démolition ou l’enlèvement d’un volume\nsecondaire, d’un escalier extérieur ou d’un"},{"id":"e14","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-4104c2d32f193ca43388b68b","quote":"8 appareil de conditionnement d’air, pour autant x x\nque les déchets provenant de la démolition\nsoient évacués."},{"id":"e15","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-4104c2d32f193ca43388b68b","quote":"C Véranda Conforme aux prescriptions décrétales et\nréglementaires du plan de secteur ou aux\nnormes du guide régional d’urbanisme.\nUne seule par propriété c’est-à-dire qu’il n’existe\npas d’autre véranda sur la propriété et qu’il\nn’existe pas plus d’un volume secondaire sur la"},{"id":"e16","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-0de9d8ff9d695fa88e3c43b6","quote":"1 x x\nSituation : érigée en contiguïté avec un bâtiment\nexistant, à l'arrière de ce bâtiment par rapport à\nla voirie de desserte. Les actes et travaux ne sont\npas situés dans une zone soumise à un aléa élevé\nd’inondation.\nImplantation : à 2,00 m minimum de la limite\nmitoyenne."},{"id":"e17","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7315c565ffbde643dc30b67a","quote":"Superficie maximale : 40,00 m².\nVolumétrie : sans étage, toiture plate ou à un\nversant ou plusieurs versants\nHauteurs maximales calculées par rapport au\nniveau naturel du sol et pour autant que le\nniveau de gouttière soit inférieur au niveau de\ngouttière du volume principal et aux conditions\ncumulatives suivantes :\na) 3,00 m sous corniche ;\nb) 5,00 m au faîte ;\nc) le cas échéant, 3,20 m à l'acrotère."},{"id":"e18","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7315c565ffbde643dc30b67a","quote":"Matériaux : structure légère et parois\nmajoritairement en verre ou en polycarbonate\ntant en élévation qu’en toiture"},{"id":"e19","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7315c565ffbde643dc30b67a","quote":"La construction d’une véranda d’une superficie\n2 maximale de 40,00 m² qui ne remplit pas les x x\nconditions visées au point 1."},{"id":"e20","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-79747d0142ba1bc8bd9a6f84","quote":"La démolition d’une véranda pour autant que les\n3 déchets provenant de la démolition soient x x"},{"id":"e21","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-79747d0142ba1bc8bd9a6f84","quote":"D Création d’un ou La création d’un deuxième logement dans un\nplusieurs bâtiment pour autant que les actes et travaux\n1 x x\nlogements de transformation ne requièrent pas\nl’intervention obligatoire d’un architecte.\nLa création d’un logement qui ne remplit pas\n2 les conditions visées au point 1 ou la création x\nde plusieurs logements dans un bâtiment."},{"id":"e22","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-65b4ac53be4e0e79f8f90ba6","quote":"13° volume secondaire : un volume contigu au bâtiment principal, autre qu’une véranda et\nqui forme une unité fonctionnelle avec celui-ci ;"},{"id":"e23","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"16° zone soumise à un aléa élevé d’inondation : la zone d’actes et travaux est située en tout\nou en partie dans une zone d’aléa élevé par débordement de cours d’eau ou axe d’aléa\nélevé par ruissellement concentré identifié dans la cartographie de l’aléa d’inondation"},{"id":"e24","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e25","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"}],"actor":{"text":"The applicant or building owner who would otherwise have to call on an architect; the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e2","e3"]},"action":{"text":"For rows B1 to B6, B8, B9, C1 to C3 and D1 the table marks the column of works that do not require the compulsory intervention of an architect; rows B7 and D2 carry only the limited-impact mark, so the table does not exempt them from the architect.","evidenceIds":["e1","e3","e12","e21"]},"conditions":[{"text":"B1: replacing the load-bearing structure of a roof without changing the built volume, provided points A1 and A8 are respected.","evidenceIds":["e4"]},{"text":"B2: transformation without extension of an existing construction to create one or more rooms not intended for housing or tourist accommodation, provided the works, where relevant, are those of points A1, A2, A4, A5, A7, A8, A9 and A11. B3 (limited impact): other transformations without extension that do not affect the construction's load-bearing structure.","evidenceIds":["e5","e6","e7"]},{"text":"B4: extension, conforming to the sector plan or the regional planning guide, to create a room not intended for housing or tourist accommodation, on cumulative conditions: only one secondary volume and at most one veranda on the property; a footprint of at most 40,00 m², either a secondary volume or a prolongation of the main volume, without upper floor or basement; materials of a tone similar to the existing construction; at least 2,00 m from the boundary; not in a zone exposed to a high flood hazard. B5 (architect mark only): the same transformation where it does not conform to the sector plan or the regional planning guide.","evidenceIds":["e8","e9","e10","e11","e22","e23"]},{"text":"B6 (limited impact): placing an outside staircase. B8: demolishing or removing a secondary volume, outside staircase or air-conditioning unit, provided the demolition waste is removed.","evidenceIds":["e12","e13","e14"]},{"text":"C1: one veranda per property, conforming to the sector plan or the regional planning guide, with no other veranda and at most one secondary volume on the property; attached to an existing building at its rear relative to the serving road; not in a high flood-hazard zone; at least 2,00 m from the boundary; at most 40,00 m²; without upper floor; heights measured from natural ground level, with the gutter below that of the main volume, of at most 3,00 m under the cornice, 5,00 m at the ridge and, where relevant, 3,20 m at the parapet; a light structure with walls mainly of glass or polycarbonate. C2 (limited impact): a veranda of at most 40,00 m² that does not meet C1's conditions. C3: demolishing a veranda, provided the waste is removed.","evidenceIds":["e15","e16","e17","e18","e19","e20"]},{"text":"D1 (limited impact): creating a second dwelling in a building, provided the transformation works do not require the compulsory intervention of an architect.","evidenceIds":["e21"]}],"exceptions":[{"text":"B7 (transformation of an existing construction other than points 1 to 6, provided the footprint of the whole is at most doubled) and D2 (a dwelling that does not meet D1's conditions, or several dwellings in a building) carry no architect mark.","evidenceIds":["e12","e21"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived table is the version applicable from that date.","evidenceIds":["e24","e25"]}],"quantities":[{"text":"Thresholds quoted: extension footprint at most 40,00 m² and at least 2,00 m from the boundary (B4); veranda at most 40,00 m², at least 2,00 m from the boundary, heights 3,00 m under the cornice, 5,00 m at the ridge and 3,20 m at the parapet (C1); footprint at most doubled (B7).","evidenceIds":["e9","e10","e12","e16","e17"]}],"limitations":["How the marks were read: the archived Wallex PDF gives each row an 'x' in up to three columns, headed 'Sont exonérés du permis d’urbanisme', 'Sont d’impact limité' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'. The extracted text quoted here keeps the marks ('1 x x') but not their horizontal position, so the quotes themselves do not show which column each 'x' is in. The columns were read from the PDF's text positions (pdftotext -layout) and checked by Fable on 10 December 2026 on a copy of the archived PDF, from the word coordinates (pdftotext -tsv) and from rendered pages: the marks sit at three horizontal positions only (about 425, 471 and 530 pt), under the three headings in that order, and the columns stated for the rows of this proposition match. Of the 175 mark lines found on the 43 pages, 135 fall in the permit-exempt and architect columns, 35 in the limited-impact and architect columns, 3 in the architect column alone (B5, K1, K2) and 2 in the limited-impact column alone (B7 and D2, which therefore do not carry the architect exemption); each of the 175 numbered rows has a mark line. A spot check of the Gazette's own table of 29 April 2025 as page images (pp. 45483 to 45486: rows A9 to A13, B1 to B9, C1 to C3, D1, D2 and E1) showed the same marks; the other rows were not compared with the Gazette, whose table has no usable text layer in the archived copy.","B9 (demolition or repair ordered by the mayor after a recognised natural calamity) is marked but not described further here. The nomenclature has no row for purely interior works; whether such works need a permit at all is governed by art. D.IV.4 of the decretal part and was not researched here. Art. R.IV.1-1 excludes from the permit exemption the enlargement, demolition and veranda works on heritage-protected property (see lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5); the passage read does not say whether the architect mark still applies to them.","Source: Wallex consolidated annex to art. R.IV.1-1 (v.41.2, 'version applicable à partir du 1er mai 2025'), archived as walloon-codt-r-iv-1-1-nomenclature-wallex-2025; it begins in the definitions (11° onwards), so the first paragraphs of art. R.IV.1-1 are quoted from the Gazette of 29 April 2025. Whether the table changed after the version archived, and force on 10 December 2026, were not verified. Rubrics U1, V1 and V2 entered into force on 1 July 2025 and are not covered here. The German-speaking Community's own version of R.IV.1-1 is not covered.","Art. R.IV.1-2 adds further acts that need no architect (see lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'structure portante', 'non visible depuis la voirie', 'mêmes matériaux' or 'tonalité similaire' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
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

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-6b3d1c6fe2965370b0ab9a60 (context by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616)

```text
8o ligging van het netwerk : ligging op het plan en in de diepte;
9o oppervlakte van de werf : ze wordt bepaald door de lengte van de werf vermenigvuldigd door de breedte van
het openbaar domein.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-3ddbd30dc4e7e7557c4ce8ab (cited by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616)

```text
Art. 2. Verplichting om zich te doen kennen.
De personen bedoeld in artikel 8 van het decreet moet zich bij de Coördinatiecommissie van de werven doen
kennen, door hun dossier in te dienen dat o.a. de volgende informatie bevat :
1o hun naam of handelsnaam, adres, e-mailadres en telefonische gegevens;
2o de naam van de contactpersoon, zijn postadres, zijn e-mailadres en zijn telefonische gegevens;
3o het ondernemingsnummer, indien bestaand;
4o de aard van de verzekerde diensten (beheer van het openbaar domein, watervoorziening of waterdistributie,
riolering en opvang van afvalwater, ontwatering, vervoer of distributie van energie, het vervoer, het ophalen of de
verdeling van vloeistoffen, telecommunicaties,...) en van de uitgebate installaties;
5o de geografische plaatsen waar de installaties worden uitgebaat, met vermelding van de gemeenten en plaatsen.
Elke wijziging van de punten 1o tot 5o van het vorig lid, wordt uiterlijk binnen dertig kalenderdagen van hun
inwerkintreding, aan de Commissie meegedeeld.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-945e24f04fab3ee5f4842203 (context by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616)

```text
Art. 3. Programmering van de werven.
De programmering van de werven wordt naar de Commissie gestuurd overeenkomstig de bepalingen van
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-98faba5fa9e37dac0ba1290f (context by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616)

```text
Art. 1 er. Dispositions générales.
Pour l'application du présent règlement, on entend par:
1° décret: le décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers, sous, sur et au-dessus des voiries ou des cours d'eau;
2° gestionnaire: l'autorité publique dont relève la voirie ou le cours d'eau sous, sur ou au-dessus duquel les travaux sont exécutés ou la personne à laquelle l'autorité en question a concédé la mise à disposition ou la gestion de cette voirie ou de ce cours d'eau;
3° localisation du chantier: la localisation reprend pour les voiries et les cours d'eau, le nom de la ou des commune(s) concernée(s), de la ou des rue(s) et du ou des tronçon(s) inclus dans le périmètre. Pour les cours d'eau, elle reprend le nom de la ou des commune(s) concernée(s), la dénomination du cours d'eau et du tronçon inclus dans le périmètre;
4° périmètre: la ou les zones délimitées par la longueur des travaux envisagés et la largeur du domaine public;
5° réseau et tronçon de réseau: les câbles, canalisations et gaines gérés par les gestionnaires de câbles et canalisations et destinés au transport, à la distribution ou à la collecte de matière, de fluides ou de signaux de télécommunication;
6° raccordement: point de connexion de l'utilisateur du réseau au réseau ou tronçon de réseau;
7° installations: les réseaux, tronçons de réseau et raccordements, en ce compris leurs équipements et leurs ouvrages connexes;
8° position du réseau: localisation en plan et en profondeur;
9° surface de chantier: elle est déterminée par la longueur du chantier multipliée par la largeur du domaine public;
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-194f38ed58888df65fdba1fa (cited by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616)

```text
Art. 2. Obligation de se faire connaître.
Les personnes visées à l'article 8 du décret se font connaître auprès de la Commission de coordination des chantiers, en introduisant leur dossier qui reprend notamment les informations suivantes:
1° leur nom ou dénomination sociale, adresse, adresse e-mail et coordonnées téléphoniques;
2° le nom de la personne de contact, son adresse postale, son adresse e-mail et ses coordonnées téléphoniques;
3° le numéro d'entreprise, si existant;
4° la nature des services assurés (gestion du domaine public, adduction ou distribution d'eau, égouttage et collecte d'eau usée, démergement, transport ou distribution d'énergie, transport, collecte ou distribution de fluides, télécommunications,...) et des installations exploitées;
5° les aires géographiques où les installations sont exploitées, en précisant les communes et les localités.
Toutes les modifications à apporter aux points 1° à 5° de l'alinéa précédent sont communiquées, au plus tard dans les trente jours calendrier de leur entrée en vigueur, à la Commission.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-c67defcc1f08fdbd262c85b8 (context by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616)

```text
Art. 3. La programmation des chantiers.
La programmation des chantiers est envoyée à la Commission conformément aux dispositions de l'article 11 du décret et reprend les éléments suivants pour chaque chantier:
1° le nom ou la dénomination sociale des personnes physiques ou morales visées à l'article 8 du décret;
2° le nom de la personne de contact responsable du programme communiqué, son adresse postale, son adresse e-mail et ses coordonnées téléphoniques;
3° l'intitulé du projet;
4° la localisation des travaux envisagés;
5° la description des travaux envisagés assortie, le cas échéant, des contraintes internes et externes;
6° La période d'exécution au cours de laquelle le début des travaux est envisagé en précisant au minimum l'année de leur réalisation et leur durée estimée en jours ouvrables.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-2bc894f3cfd2e49679c40cce (context by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616)

```text
§2. Le cautionnement global est reconduit tacitement d'année en année.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-af73e24a693b5eb3329ab0d6 (cited by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616)

```text
Art. 16. Plan de récolement.
La remise des attestions prévues aux articles 35 et 38 du décret entraîne la libération du cautionnement.
Vu pour être annexé à l'arrêté du Gouvernement wallon du 16 juillet 2015 approuvant le règlement technique de la Commission de coordination des chantiers du 20 mars 2015 fixant les modalités d'application prévues aux articles 8, 11, 14, 15, 16, 17, 23 et 29 du décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers sous, sur et au-dessus des voiries ou des cours d'eau.
Namur, le 16 juillet 2015.
Le Ministre-Président, P. MAGNETTE Le Ministre des Pouvoirs locaux, de la Ville, du Logement et de l'Énergie, P. FURLAN
Conseil d’Etat
Lien
M.B. du 02/09/2015, p. 55947
(Numac : 2015203921)
En vigueur du 12/09/2015 au ...
Du 12/09/2015 au ...
Thème(s)
Mon compte
Nom d'utilisateur
Mot de passe
Nom d'utilisateur et/ou mot de passe invalide
Mot de passe oublié ?
Inscrivez-vous dès maintenant !
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-3f06103c571171dc37819845 (context by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616)

```text
Accès rapides
Gallilex
```

### walloon-road-works-decree-2009 p-79a74d1fe4ba64ea695808d6 (context by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616)

```text
Art. 7 bis .
Le Gouvernement nomme les membres du Comité sur proposition de la Commission. Il peut financer le fonctionnement du Comité technique (modifié par décret du 28 novembre 2013) .
Titre II
Obligations préalables à l'exécution d'un chantier
Chapitre premier
Obligation de se faire connaître
```

### walloon-road-works-decree-2009 p-1cbd260c92c66eeb64556dff (cited by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616)

```text
Art. 8.
Sont tenues de se faire connaître auprès de la Commission, dans les cent vingt jours de l'entrée en vigueur du présent décret, par envoi, les personnes (...) suivantes:
1° les opérateurs de réseaux de télécommunications;
2° les opérateurs de radio-télédistribution;
DRW du 28 novembre 2013, art. 9, 2°
3° Les gestionnaires de réseaux de transport et de distribution d'énergie;
4° les transporteurs, les distributeurs et les collecteurs de fluides;
5° les gestionnaires ainsi que les personnes morales qui en dépendent et qui disposent du droit d'utiliser la voirie ou le cours d'eau pour y exécuter des chantiers;
6° celles qui disposent du droit d'utiliser la voirie ou le cours d'eau pour y exécuter des chantiers.
Toute personne (...)visée à l'alinéa 1er est tenue de se faire connaître dans les cent vingt jours qui suivent la date à laquelle elle acquiert le droit d'utiliser la voirie ou le cours d'eau pour y exécuter des chantiers.
DRW du 28 novembre 2013, art. 9, 3°
La Commission définit dans un règlement la manière dont les personnes définies aux alinéas précédents se font connaître auprès de la Commission ainsi que les informations qui doivent lui être envoyées. Ce règlement est approuvé par le Gouvernement et publié au Moniteur belge (modifié par décret du 28 novembre 2013)
```

### walloon-road-works-decree-2009 p-dbc1e8970bf3f3f996c1e4f2 (context by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616)

```text
Art. 9.
DRW du 28 novembre 2013, art. 10, 1°
Les personnes (...) visées à l'article 8 qui sont restées en défaut de s'être fait connaître ne peuvent exécuter, dans les trois années qui suivent leur déclaration tardive, aucun chantier.
La Commissionpeut déterminer dans un règlement,les motifs légitimes pour lesquels il peut être dérogé à l'alinéa précédent. Ce règlement est approuvé par le Gouvernement et publié au Moniteur belge.
DRW du 28 novembre 2013, art. 10, 4°
En application de l'article 28, les personnes visées à l'article 8 peuvent introduire un recours à l'encontre de la décision d'interdiction d'exécution de chantier prévue à l'alinéa 1erauprès du Gouvernement. (modifié par décret du 28 novembre 2013)
Chapitre II
La programmation des chantiers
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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-65b4ac53be4e0e79f8f90ba6 (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
pour l’épuration des eaux ;
11° unité fonctionnelle : un ensemble d’éléments qui sont situés à proximité l’un de l’autre et
qui, pris séparément peuvent avoir des fonctions différentes mais qui, conjointement,
contribuent à remplir une seule fonction principale ;
12° volume annexe : une construction d’un volume isolé, situé sur la même propriété que le
bâtiment principal et qui forme une unité fonctionnelle avec celui-ci ;
13° volume secondaire : un volume contigu au bâtiment principal, autre qu’une véranda et
qui forme une unité fonctionnelle avec celui-ci ; le volume secondaire peut être raccordé
au volume principal par un élément avec toiture. » ;
14° point d'accès sans fil à portée limitée : un équipement d'accès sans fil au réseau à faible
puissance, de taille réduite et de portée limitée, comprenant différents éléments tels
qu'une unité de traitement du signal, une unité de radiofréquence, un système d'antenne,
des connections câblées et un boitier, et utilisant le spectre radioélectrique sous licence
ou en exemption de licence ou une combinaison de spectre radioélectrique sous licence
et en exemption de licence, qui peut être utilisé comme une partie d'un réseau de
communications électroniques public, qui peut être équipé d'une ou plusieurs antennes
à faible impact visuel, et qui permet l'accès sans fil des utilisateurs aux réseaux de
communications électroniques quelle que soit la topologie de réseau sous-jacente, qu'il
s'agisse d'un réseau mobile ou fixe ;
15° zone d’actes et travaux : le périmètre géographique au sein duquel sont exécutés les actes
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-882ec6125af9a2c4395546ad (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
et travaux ou implantées les installations visées par la nomenclature ;
16° zone soumise à un aléa élevé d’inondation : la zone d’actes et travaux est située en tout
ou en partie dans une zone d’aléa élevé par débordement de cours d’eau ou axe d’aléa
élevé par ruissellement concentré identifié dans la cartographie de l’aléa d’inondation
adoptée par l’autorité de bassin en application de l’article D.53-2 du livre II du Code de
l’environnement ;
17° engin de mobilité active : les cycles au sens du 2.15.1, les engins de déplacement non
motorisé au sens du 2.15.2, 1°, et les cycles motorisés au sens de l’article 2.15.3 du Code
de la route.
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-577bbbcbbeeae35e35dc8b44 (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
installations
A Modification de Le placement des matériaux de parements
l’enveloppe d’un d’élévation ou de couvertures de toiture
bâtiment formant l’enveloppe du bâtiment ou le
1 x x
(isolation, remplacement de ceux-ci par d’autres matériaux
élévations, en vue d’atteindre les normes énergétiques en
toiture, baies) vigueur aux conditions suivantes :
64
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
```

### gazette-2025-04-29-codt-r-iv-1-1 p-9501626ff2901a452f2433e6 (context by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
Vu l’avis 77.420/4 du Conseil d’État, donné le 19 février 2025, en application de l’article 84, § 1er, alinéa 1er, 2°, des
lois sur le Conseil d’État, coordonnées le 12 janvier 1973 ;
Considérant le règlement (UE) 2022/2577 du Conseil du 22 décembre 2022 établissant un cadre en vue d’accélérer
le déploiement des énergies renouvelables ;
Considérant la directive (UE) 2023/2413 du Parlement européen et du Conseil du 18 octobre 2033 modifiant la
directive (UE) 2018/2001, le règlement (UE) 2018/1999 et la directive 98/70/CE en ce qui concerne la promotion de
l’énergie produite à partir de sources renouvelables, et abrogeant la directive (UE) 2015/652 du Conseil ;
Considérant le décret du 29 avril 2024 relatif à l’accélération du déploiement des énergies renouvelables ;
Considérant l’arrêté du Gouvernement wallon du 15 février 2024 remplaçant la partie règlementaire du Code
wallon du Patrimoine et portant des dispositions diverses ;
Considérant l’arrêté du Gouvernement wallon du 23 juillet 2024 reportant l’entrée en vigueur des articles 43 et 45,
2°, ainsi que de certaines annexes de l’arrêté du Gouvernement wallon du 25 avril 2024 modifiant le Code du
développement territorial, partie règlementaire et abrogeant diverses dispositions en la matière ;
Considérant l’avis du Groupe transversal Inondation, donné le 28 novembre 2024 ;
Sur la proposition du Ministre du Territoire ;
Après délibération,
Arrête :
```

### gazette-2025-04-29-codt-r-iv-1-1 p-d20cb55f6942716c07fc29e0 (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
Article 1er. L’article R.IV.1-1 du Code du Développement territorial - Partie règlementaire, modifié en dernier lieu
par l’arrêté du Gouvernement wallon du 25 avril 2024, est remplacé par ce qui suit :
« Art. R.IV.1-1. Actes, travaux et installations exonérés du permis d’urbanisme, d’impact limité ou qui ne requièrent
pas le concours obligatoire d’un architecte.
La nomenclature qui suit détermine les actes, travaux et installations qui :
1° sont exonérés du permis d’urbanisme ;
2° sont d’impact limité au sens des articles D.IV.16 et D.IV.48 ;
3° ne requièrent pas l’intervention obligatoire d’un architecte.
Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :
1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa
destruction ou sa démolition ainsi que la construction ou la reconstruction d’une véranda ou d’un volume annexe et
qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;
2° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa
destruction ou sa démolition ainsi que la construction ou la reconstruction d’une véranda ou d’un volume annexe d’un
bien repris pastillé à l’inventaire régional du patrimoine ;
3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit
patrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région.
Conformément à la partie décrétale du Code, les actes et travaux d’impact limité ne préjudicient pas :
1° de l’avis préalable conforme du fonctionnaire délégué visé à l’article D.IV.17 ;
2° de l’avis préalable obligatoire du fonctionnaire délégué visé
```

### gazette-2025-04-29-codt-r-iv-1-1 p-f96512b5e0e375bbdfa7fc53 (context by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
a) à l’article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;
b) à l’article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d’affectation
des sols ou au guide régional d’urbanisme ;
MONITEUR BELGE — 29.04.2025 — BELGISCH STAATSBLAD 45481
3° de l’avis préalable facultatif du fonctionnaire délégué s’il est sollicité par le collège communal.
Les actes et travaux dispensés de permis ne préjudicient pas à l’application du décret du 28 novembre 2013 relatif
à la performance énergétique des bâtiments et de ses arrêtés d’exécution conformément aux dispositions de ce décret ;
Au sens de la présente nomenclature, on entend par :
1° armoire technique : l’armoire installée à proximité d’une antenne de télécommunication ou d’un site d’antennes
et à l’intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d’une antenne ou
d’un site d’antennes de télécommunications tels que la distribution électrique, les batteries de secours, les éléments de
transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution
et les raccordements privés d’électricité et de gaz, à l’intérieur desquelles sont placés les éléments techniques
nécessaires au bon fonctionnement de ces installations tels que des armoires de détente ou de raccordement en gaz, des
armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de
télécommunication, des bornes de rechargement en électricité et en gaz ;
2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l’extérieur des murs,
de l’installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des
oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;
3° enveloppe : l’ensemble des parois du volume protégé qui est constitué de tous les espaces d’un bâtiment qui est
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-8cc66a675f0624f5c307b6b2 (context by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
L'installation d’une pompe à chaleur, inférieure
à 50 MW, en ce compris la pompe à chaleur
géothermique qui atteint une profondeur
maximale de 500 mètres.
6 Situation : x x
a) en zone d’activité économique
b) les actes et travaux ne sont pas situés
dans une zone soumise à un aléa élevé
d’inondation.
Le placement de mâts de mesure temporaires en
vue de l’installation d’éoliennes
7 x x
Situation : en dehors de la zone naturelle.
Durée : maximum 2 ans
La suppression ou l’enlèvement des éléments
8 x x
visés aux points 1 à 7 pour autant que les
82
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-0b509f84ab2e4c5e84d2b78f (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4)

```text
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
déchets provenant de la suppression ou de
l’enlèvement soient évacués.
M Clôtures, murs de La pose de clôtures de 2,00 m de hauteur
clôtures, murs de maximum constituées soit
soutènement qui a) de piquets reliés entre eux par des fils ou
délimitent la treillis avec, éventuellement, à la base,
propriété. une plaque de béton ou un muret de 1,00
m de hauteur maximum ;
b) de piquets reliés entre eux par une ou
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-251a285329ed9de229b2232d (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4)

```text
deux traverses horizontales
c) de palissades en bois de 1,00 m de
1 x x
hauteur maximum ;
d) de gabions d’une épaisseur maximale de
20 cm et de 1,00 m de hauteur maximum.
La pose de portiques, portillons ou portails
d'une hauteur maximale de 2,00 m permettant
une large vue sur la propriété.
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
La pose de clôtures de 2,00 m de hauteur
maximum non visibles depuis la voirie ou à
l’arrière d’un bâtiment.
2 x x
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
La pose de clôtures, de portiques, portails ou de
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-7dcd1189d9f424f8722d6ff1 (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4)

```text
portillons qui ne remplissent pas les conditions
3 x x
visées aux points 1 à 2 ou qui ne sont pas visés
au point 1 et 2.
La construction ou la transformation de murs
4 de soutènement de moins de 0,70 m de haut, x x
en ce compris en gabions.
La construction ou la transformation de murs de
soutènement de plus de 0,70 m de haut ou de
5 x x
murs de clôture aux abords d’une construction
ou d’une installation dûment autorisée.
A l’exception de la démolition des murs
entourant un cimetière, la démolition ou
6 l’enlèvement des éléments visés aux points 1 à 3 x x
pour autant que les déchets provenant de la
démolition ou de l’enlèvement soient évacués.
83
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-9763077a2ee40f69e781cbea (context by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4)

```text
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
A l’exception de la démolition des murs
entourant un cimetière, la démolition ou
l’enlèvement des éléments visés aux points 4 et
5 pour autant que les déchets provenant de la
7 x x
démolition ou de l’enlèvement soient évacués.
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-c75efd77d34f46efa3a80ff5 (context by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4)

```text
Actes / travaux /
Descriptions/caractéristiques
installations
formant une unité fonctionnelle avec cette
construction.
Hauteur maximale : 3,50 m.
La création de chemins en matériaux
perméables, aux abords d’une ou plusieurs
3 constructions existantes, au niveau du sol et qui x x
ne requiert pas de modification sensible du relief
du sol au sens de l’article R.IV.4-3.
La création de terrasses aux abords d’une ou
plusieurs constructions existantes.
Situation : Les actes et travaux ne sont pas situés
dans une zone soumise à un aléa élevé
d’inondation.
4 x x
Implantation : au niveau du sol.
Condition : la création ne requiert pas de
modification sensible du relief du sol au sens de
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-f161cd4f90465a0af494154b (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4)

```text
l’article R.IV.4-3.
Le placement de serres de jardin qui totalisent
une superficie maximale de 20 m2.
5 Situation : x x
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
S’ils sont visibles depuis le domaine public, pour
autant qu’ils ne délimitent pas la propriété :
a) la pose de clôture constituées soit
i) de piquets reliés entre eux par des
fils ou treillis avec, éventuellement, à
la base, une plaque de béton ou un
muret de 1,00 m de hauteur
maximum ;
ii) de piquets reliés entre eux par une
6 ou deux traverses horizontales ; x x
iii) de palissades en bois de 1,00 m de
hauteur maximum ;
iv) de gabions d’une épaisseur
maximale de 20 cm et de 1,00 m de
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-d4aa362bf87ff009328f9e1a (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4)

```text
hauteur maximum ;
b) la pose de portique, portail, portillon
d’une hauteur maximale de 2,00 m ;
c) la construction et la transformation de
murs de soutènement, en ce compris en
78
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
gabions, d’une hauteur maximale de 1.00
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-bf64d14a40e46cd671ba0743 (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4)

```text
m;
d) la construction et la transformation de
murs d’une hauteur maximale de 1,00 m.
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
S’ils ne sont pas visibles depuis le domaine
public, pour autant qu’ils ne délimitent pas la
propriété :
a) la pose de clôture constituées soit
i) de piquets reliés entre eux par des
fils ou treillis avec, éventuellement, à
la base, une plaque de béton ou un
muret de 1,00 m de hauteur
maximum ;
ii) de piquets reliés entre eux par une
ou deux traverses horizontales ;
iii) de palissades en bois ;
iv) de gabions d’une épaisseur
7 x x
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-a494a623a26bdbb426286b03 (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4)

```text
maximale de 20 cm;
b) la pose de portique, portail, portillon
d’une hauteur maximale de 2,00 m ;
c) la construction et la transformation de
murs de soutènement, en ce compris en
gabions, d’une hauteur maximale de 1.00
m;
d) la construction et la transformation de
murs d’une hauteur maximale de 2,00 m.
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
Les aménagements, accessoires, mobiliers de
jardins, non visés aux points 1 à 7 ou qui ne
8 x x
remplissent pas les conditions visées aux points
1 à 7.
La démolition, suppression ou l’enlèvement des
éléments visés aux points 1 à 8 pour autant que
9 x x
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-a5e9e5d152c748c5c84b6f1c (context by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
les déchets provenant de la démolition, de la
suppression ou de l’enlèvement soient évacués.
79
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
K Habitations 1 Le placement d’habitations légères
x
légères au sens préfabriquées ou en kit.
du Code wallon Le placement d’habitations légères non visées
```

### gazette-2025-04-29-codt-r-iv-1-1 p-7941befad215c45d62493969 (context by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
Art. 6. A l’article 152 du même arrêté du 25 avril 2024, tel que modifié par l’arrêté du Gouvernement wallon du
23 juillet 2024, les modifications suivantes sont apportées :
1° à l’alinéa 2, les mots « 43, 1° à 26°, a), 45, 2° « sont abrogés ;
2° à l’alinéa 2, la phrase « Le dernier alinéa de l’article 43 insérant une rubrique « Z/1 « , « Commerces « entre en
vigueur le 1er août 2024 » est abrogée.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-ed16b4f394ed0b58a38753cd (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025.
Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-98ea961f61093908f58bda7f (context by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
Art. 8. Le Ministre qui a l’aménagement du territoire dans ses attributions est chargé de l’exécution du présent
arrêté.
Namur, le 10 avril 2025.
Pour le Gouvernement :
Le Ministre-Président et Ministre du Budget, des Finances, de la Recherche et du Bien-être animal,
A. DOLIMONT
Le Ministre du Territoire, des Infrastructures, de la Mobilité et des Pouvoirs locaux,
F. DESQUESNES
VERTALING
WAALSE OVERHEIDSDIENST
[C − 2025/003388]
10 APRIL 2025. — Besluit van de Waalse Regering ter vervanging van artikel R.IV.1-1 van hetWaalse Wetboek
van Ruimtelijke Ontwikkeling - Reglementair deel
De Waalse Regering,
Gelet op het Wetboek van Ruimtelijke Ontwikkeling, artikel D.IV.1, laatst gewijzigd bij het decreet van
13 december 2023;
Gelet op het Waalse Wetboek van Ruimtelijke Ontwikkeling (Reglementair deel);
Gelet op het rapport van 20 september 2024, opgemaakt overeenkomstig artikel 3, 2°, van het decreet van
11 april 2014 houdende uitvoering van de resoluties van de Vrouwenconferentie van de Verenigde Naties die
in september 1995 in Peking heeft plaatsgehad en tot integratie van de genderdimensie in het geheel van de
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-779beb3e49d0bec86bfec4ae (context by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
Descriptions/caractéristiques
installations
a) les matériaux présentent le même aspect
extérieur ;
b) l'accroissement d'épaisseur n'excède pas
0,30 m ;
c) lorsque le bien est soumis aux
dispositions du guide régional
d’urbanisme relatives aux zones
protégées de certaines communes en
matière d’urbanisme ou relatives aux
bâtisses en site rural, ou aux articles
R.II.36-6 à R.II.36-9, D.II.37, §4, R.II.37-3,
R.II.37-4 et R.II.37-7 à R.II.37-9, R.II.37-11,
R.II.37-12, les couleurs et les matériaux
sont conformes aux indications et
prescriptions concernées .
La réalisation de façade(s) végétale(s) non
visible(s) depuis la voirie ou de toiture(s)
2 x x
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-9ea79ac17a26ab6e37f09534 (cited by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
de l’habitation au point 1 pour autant qu’elles soient :
durable a) sans étage ;
2 b) d’une superficie inférieure à 40m² ; x
d’une hauteur maximale de 2,50 m sous
corniche, 3,50 m au faîte et, le cas échéant, 3,20
m à l’acrotère.
Energies Le placement d'un ou de plusieurs modules de
renouvelables production d'électricité ou de chaleur dont la
Modules de source d’énergie est solaire, ainsi que
production l’installation de stockage d'énergie qui y est
d'électricité ou de associée et qui est localisée sur la même
chaleur propriété telle une batterie, lorsque le ou les
modules :
a) soit sont intégrés dans ou placés sur un
bâtiment existant, en façade ou en
toiture ;
b) soit sont intégrés dans ou placés sur un
structure artificielle existante dont
l’objectif principal n’est pas la production
d’énergie solaire ou le stockage
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-35a7e6bdee899c9cd532d22a (cited by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
d’énergie.
Un module est intégré :
1 x x
a) soit lorsqu’il est fixé sur une toiture à
L
versant(s), la projection du débordement
dans le plan vertical est inférieure ou
égale à 0,30 m et la différence entre les
pentes du module et de la toiture de ce
bâtiment est inférieure ou égale à 15
degrés ;
b) soit lorsqu’il est fixé sur une toiture plate,
le débordement vertical est de 1,50 m
maximum et la pente du module est de 35
degrés maximum ;
c) soit lorsqu’il est fixé sur une élévation, la
projection du débordement dans le plan
horizontal est comprise entre 1,20 et 1,50
m et la pente du module est comprise
entre 25 et 45 degrés.
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-df845e252b4c30cd98ed9edd (context by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
Le placement d'un ou de plusieurs modules de
2 x x
production d'électricité ou de chaleur dont la
80
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
source d’énergie est solaire, ainsi que
l’installation de stockage d'énergie qui y est
associée telle une batterie et qui est localisée
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-cc599ed1cfcfa828f3947fc7 (context by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
sur la même propriété :
a) lorsque le ou les modules sont posés au
sol :
Situation :
i) Les actes et travaux ne sont pas
situés dans une zone soumise à un
aléa élevé d’inondation.
ii) dans une zone
• d’activité économique, à l’exclusion
de la zone de dépendances
d’extraction, dans les espaces
résiduaires des propriétés
comportant au moins un bâtiment
occupé par une entreprise ;
• de services publics et
d’équipements communautaires
marquée de la surimpression
« C.E.T », dans un site accueillant un
centre d’enfouissement technique.
Implantation :
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-79f0d6e9da0c461600e65fed (cited by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
i) à 1,00 m minimum des limites
mitoyennes ;
ii) en dehors du périmètre ou du
dispositif d’isolement de la zone
d’activité économique visé à l’article
D.II.28, alinéa 3, du Code ou de la
zone de services publics et
d’équipements communautaires
marquée de la surimpression
« C.E.T » visé à l’article D.II.26, §2,
alinéa 5, du Code.
Hauteur maximale : 3 mètres.
b) lorsque le ou les modules sont flottants,
sur un bassin industriel.
Le remplacement d'un ou de plusieurs modules
de production d'électricité ou de chaleur dont la
3 x x
source d’énergie est solaire, ainsi que
l’installation de stockage d'énergie qui y est
81
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-1b1218e9366d8472dd357a8c (cited by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
associée telle une batterie et qui est localisée sur
la même propriété lorsqu’ils n'impliquent pas
l'utilisation d'espace supplémentaire et sont
conformes aux mesures d'atténuation des
incidences sur l'environnement applicables
établies pour l'installation d'origine.
Le placement ou le remplacement d'un ou de
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-8b0781c1c75c8400de7d41eb (cited by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
plusieurs modules de production d'électricité ou
de chaleur dont la source d’énergie est solaire,
ainsi que l’installation de stockage d'énergie qui
4 y est associée telle une batterie et qui est x x
localisée sur la même propriété qui ne
remplissent pas les conditions visées aux points
1 à 3 et qui ne sont pas visées à l’article D.IV.48,
alinéas 5 à 7.
L'installation d’une pompe à chaleur non liée à
un processus industriel en ce compris la pompe
à chaleur géothermique qui atteint une
profondeur maximale de 500 mètres.
Situation :
• au sol, en toiture plate ou fixé en façade
5 x x
à une distance de 3 m par rapport aux
limites mitoyennes et non visible depuis
la voirie de desserte.
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-79cade15fb89515c43082ec2 (context by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
des murs de soutènement ou des
déversoirs de barrages ;
b) la démolition, la réparation ou la
reconstruction, nécessitée par la calamité
naturelle reconnue, des murs de
soutènement bordant une voirie ou une
voie ferrée ;
23 x x
c) la réfection ou l'aménagement, nécessité
par la calamité naturelle reconnue, des
berges et du lit mineur des cours d’eau,
ainsi que des ouvrages préexistants se
trouvant au sein de ceux-ci, y compris les
travaux d’amélioration ou de
modification du lit mineur ;
d) la reconstruction, nécessitée par la
calamité naturelle reconnue, de ponts de
chemin de fer ou de ponts qui supportent
une voirie, y compris en cas de
modification du nombre de piles, sous
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-b4163dfcd9652b0c86736d12 (cited by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
réserve du maintien des conditions
offertes aux différents usagers, à savoir
les bandes de roulage ou les voies ferrées,
les trottoirs et les pistes cyclables, et pour
autant que la localisation soit inchangée.
X Egouttage, L’installation, le déplacement, la transformation
canalisation et de raccordements privés, en ce compris les
réseaux en 1 armoires techniques, aux réseaux enterrés de x x
dehors du fluide, d'énergie, de télécommunication ainsi
domaine public que l’installation, le déplacement, la
96
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-0ddf56b2b290a1ee3538649a (cited by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
limité
Actes / travaux /
Descriptions/caractéristiques
installations
de la voirie, des transformation de citernes à eau ou
voies ferrées et combustibles enfouies, drains, avaloirs, filets
des cours d’eau, d'eau, regards, taques et fosses septiques et
forages et prises tout autre système d'épuration individuelle des
d’eau eaux usées domestiques pour autant que,
cumulativement :
a) les déblais éventuels nécessaires à ces
aménagements n’entrainent aucune
modification sensible du relief du sol au
sens de l’article R.IV.4-3 sur le restant de
la propriété ;
b) ces dispositifs soient en rapport avec
l'infrastructure nécessaire à
l'aménagement de la propriété et situés
exclusivement sur celle-ci.
Situation :
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-bc5d2ca7c1ca680457e46cca (cited by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
2 Les raccordements privés, en ce compris les
armoires techniques, aux réseaux enterrés de
fluide, d'énergie, de télécommunication ainsi
que le placement de citernes à eau ou
combustibles enfouies, drains, avaloirs, filets x x
d'eau, regards, taques et fosses septiques et
tout autre système d'épuration individuelle qui
ne remplissent pas les conditions visées au point
1.
3 Le placement de citernes aériennes. x x
4 L’insertion ou le renforcement de réseaux
enterrés de fluide, d'énergie, de
télécommunication dans un site technique déjà
aménagé pour autant que, cumulativement :
a) les travaux projetés sont propres à la
fonction du site ;
b) les installations, bâtiments, constructions
et revêtement existants ont été x x
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-c56c5636bd4019b39a3d2928 (context by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
légalement autorisés ;
c) les travaux ne visent pas la construction
d’un bâtiment ;
d) l’emprise au sol ne réduit pas les
périmètres ou les dispositifs d’isolement
existants.
Situation :
97
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-9435e3941b57a2b6fec7252c (context by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
Hauteur : le niveau supérieur du mur de
soutènement n'excède pas 0,70 m.
Le placement de serres-tunnels destinées à la
culture de plantes agricoles ou horticoles et qui
sont enlevées après la récolte.
4 x x
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
Les filets anti-grêle qui impliquent une structure
ancrée au sol et le placement ou la construction
5 x x
des éléments qui ne remplissent pas les
conditions visées aux points 1 à 4.
Le placement d’une installation de prise d’eau
dans un cours d’eau non navigable ou non
classé, destinée exclusivement à l’abreuvement
6 du bétail. x x
Situation :
Les actes et travaux ne sont pas situés dans une
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-007aa1962c19141655de733f (cited by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
zone soumise à un aléa élevé d’inondation.
La démolition et l’enlèvement des éléments
visés aux points 1 à 6 pour autant que les
7 x x
déchets provenant de la démolition ou de
l’enlèvement soient évacués.
P Constructions et Les constructions provisoires d'infrastructures
installations de chantiers relatifs à des actes et travaux
provisoires autorisés, en ce compris les réfectoires,
logements et sanitaires ainsi que les pavillons
d'accueil, pendant la durée des actes et travaux
1 x x
et pour autant que le chantier se poursuive de
manière continue.
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
86
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-e331f72baa1d1f0d888c0424 (context by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
Le placement d'installations à caractère social,
culturel, sportif ou récréatif, en ce compris les
emplacements de stationnement en plein air y
relatifs, pour une durée maximale de nonante
2 jours pour autant qu'au terme de ce délai, le x x
bien retrouve son état initial.
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
```

### ores-gas-connection-regulation-2014 p-949e43d6201a99e054e98adb (context by lk-e8a45c5b-e92e-4329-9570-c2836e548b95)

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

### ores-gas-connection-regulation-2014 p-a32d53d3926363ec8b9cebb5 (cited by lk-e8a45c5b-e92e-4329-9570-c2836e548b95)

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

### ores-gas-connection-regulation-2014 p-cdeeb8fae935f7906e796052 (cited by lk-e8a45c5b-e92e-4329-9570-c2836e548b95)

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

### ores-gas-connection-regulation-2014 p-2659f5d527a56564ad27c875 (cited by lk-e8a45c5b-e92e-4329-9570-c2836e548b95)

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

### ores-gas-connection-regulation-2014 p-98082d1ca5e5346e73a17eb1 (cited by lk-e8a45c5b-e92e-4329-9570-c2836e548b95)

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

### ores-gas-connection-regulation-2014 p-1477f30d22ccc14c50cab5a0 (context by lk-e8a45c5b-e92e-4329-9570-c2836e548b95)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-9f00fc74e5de31cc985321be (context by lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
protégées de certaines communes en matière
d’urbanisme ou relatives aux bâtisses en site
rural, les actes et travaux soient conformes au
guide.
Le placement ou le remplacement des éléments
12 visés au point 11 qui ne remplissent pas les x x
conditions.
66
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-476a163eb66cd3573d4934f2 (cited by lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
installations
La démolition ou l’enlèvement des éléments
visés aux points 11 et 12 pour autant que les
13 x x
déchets provenant de la démolition ou de
l’enlèvement soient évacués.
B Transformation Le remplacement de la structure portante
d’une d’une toiture sans modification du volume
1 x x
construction construit et pour autant que les points A1 et A8
existante soient respectés.
La transformation sans agrandissement d’une
construction existante en vue de créer une ou
plusieurs pièces non destinées à l’habitation ou
2 x x
à l’hébergement touristique, pour autant que, le
cas échéant, les actes et travaux soient repris
aux points A1, A2, A4, A5, A7, A8, A9 et A11.
La transformation sans agrandissement d’une
construction existante non visée aux points 1 et
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-53a059af109fff713db0722b (cited by lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
3 x x
2 et qui ne portent pas atteinte à la structure
portante de la construction.
La transformation avec agrandissement
conforme aux prescriptions décrétales et
réglementaires du plan de secteur ou aux
normes du guide régional d’urbanisme d’une
construction existante en vue de créer une pièce
non destinée à l’habitation ou à l’hébergement
touristique, aux conditions cumulatives
suivantes :
a) un seul volume secondaire par propriété,
c’est-à-dire qu’il n’existe pas d’autre
volume secondaire sur la propriété, et
qu’il n’existe pas plus d’une véranda sur
4 la propriété ; x x
b) l’extension est d’une emprise au sol
inférieure ou égale 40,00 m² et est :
i) soit un volume secondaire sans
étage, ni sous-sol ;
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-548f2001bc0732a435b8329f (cited by lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
ii) soit la prolongation du volume
principal et l’ensemble formé est
sans étage, ni sous-sol ;
c) l’extension est effectuée dans des
matériaux de tonalité similaire à ceux de
la construction existante ;
d) l’extension est implantée à 2,00 m
minimum de la limite mitoyenne ;
67
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-d9cc1453e327ff0324f46a55 (cited by lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
Descriptions/caractéristiques
installations
e) les actes et travaux ne sont pas situés
dans une zone soumise à un aléa élevé
d’inondation.
La transformation d’une construction existante
qui répond aux conditions cumulatives reprises
au point 4 et qui n’est pas conforme aux
5 x
prescriptions décrétales et réglementaires du
plan de secteur ou aux normes du guide régional
d’urbanisme.
6 Le placement d’un escalier extérieur. x x
La transformation d’une construction existante
autre que celles visées aux points 1 à 6 pour
7 x
autant que l’emprise au sol de l’ensemble formé
soit au maximum doublée.
La démolition ou l’enlèvement d’un volume
secondaire, d’un escalier extérieur ou d’un
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-4104c2d32f193ca43388b68b (cited by lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
8 appareil de conditionnement d’air, pour autant x x
que les déchets provenant de la démolition
soient évacués.
La démolition ou la réparation des bâtiments,
constructions, ou installations qui menacent
ruine en raison d’une calamité naturelle
reconnue, pour autant que la démolition ou la
réparation soit ordonnée par le bourgmestre en
9 x x
application de l’article 135, §2, de la nouvelle loi
communale.
La réparation s’entend comme étant les actes et
travaux ne portant pas atteintes aux structures
portantes du volume construit.
C Véranda Conforme aux prescriptions décrétales et
réglementaires du plan de secteur ou aux
normes du guide régional d’urbanisme.
Une seule par propriété c’est-à-dire qu’il n’existe
pas d’autre véranda sur la propriété et qu’il
n’existe pas plus d’un volume secondaire sur la
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-0de9d8ff9d695fa88e3c43b6 (cited by lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
propriété.
1 x x
Situation : érigée en contiguïté avec un bâtiment
existant, à l'arrière de ce bâtiment par rapport à
la voirie de desserte. Les actes et travaux ne sont
pas situés dans une zone soumise à un aléa élevé
d’inondation.
Implantation : à 2,00 m minimum de la limite
mitoyenne.
68
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-7315c565ffbde643dc30b67a (cited by lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
Actes / travaux /
Descriptions/caractéristiques
installations
Superficie maximale : 40,00 m².
Volumétrie : sans étage, toiture plate ou à un
versant ou plusieurs versants
Hauteurs maximales calculées par rapport au
niveau naturel du sol et pour autant que le
niveau de gouttière soit inférieur au niveau de
gouttière du volume principal et aux conditions
cumulatives suivantes :
a) 3,00 m sous corniche ;
b) 5,00 m au faîte ;
c) le cas échéant, 3,20 m à l'acrotère.
Matériaux : structure légère et parois
majoritairement en verre ou en polycarbonate
tant en élévation qu’en toiture
La construction d’une véranda d’une superficie
2 maximale de 40,00 m² qui ne remplit pas les x x
conditions visées au point 1.
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-79747d0142ba1bc8bd9a6f84 (cited by lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
La démolition d’une véranda pour autant que les
3 déchets provenant de la démolition soient x x
évacués.
D Création d’un ou La création d’un deuxième logement dans un
plusieurs bâtiment pour autant que les actes et travaux
1 x x
logements de transformation ne requièrent pas
l’intervention obligatoire d’un architecte.
La création d’un logement qui ne remplit pas
2 les conditions visées au point 1 ou la création x
de plusieurs logements dans un bâtiment.
E Placement Conforme aux prescriptions décrétales et
d’installations et réglementaires du plan de secteur ou aux
construction ou normes du guide régional d’urbanisme.
reconstruction Un seul par propriété c’est-à-dire qu’il n’en
d’un volume existe pas d’autre sur la propriété.
annexe tels que : 1 Non destiné à l’habitation ou à l’hébergement
touristique.
• garage, Situation :
x x
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-027e91992e42aa133ac96177 (context by lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
• atelier, • Les actes et travaux ne sont pas situés
• pool house, dans une zone soumise à un aléa élevé
• dalle de d’inondation. .
stockage, • Sauf lorsqu’il s’agit d’un volume destiné à
• bâtiments un véhicule motorisé, il est érigé à
préfabriqués, l'arrière d’un bâtiment existant.
•… • Lorsqu’il s’agit d’un volume destiné à un
véhicule motorisé, ce volume est en
69
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
```

