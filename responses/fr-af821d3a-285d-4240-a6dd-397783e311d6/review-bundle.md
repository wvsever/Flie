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
  "seconds": 14.4,
  "detail": "run by the remote factory executor at 53460f639680da9e84d6d81d45dc589f2e31ae83"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.5,
  "detail": "run by the remote factory executor at 53460f639680da9e84d6d81d45dc589f2e31ae83"
 }
]
```

## lk-03a78cf4-b271-424c-9683-49618fb10038

- inputSha256: `eca149e1d1bf4b76206667a8f2e626da2e5489a913a05778cade5f537596e5bc`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-643eb5bce24d78685895a834 (context), brussels-air-climate-energy-code-2013/p-4a4204438725e90e66907948 (cited), brussels-air-climate-energy-code-2013/p-031f6ebc06af6d04962d24bb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03a78cf4-b271-424c-9683-49618fb10038","kind":"obligation","title":"COBRACE art. 2.2.13: whoever sells, lets or otherwise transacts in an EPB unit, for its own account or as intermediary, states the energy performance information in the advertisement, gives a free copy of the EPB certificate or interim report on request and ensures the information is in the deed; the holder has a valid EPB certificate when the deed is signed","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"Elke persoon die, voor eigen rekening of als tussenpersoon, wenst over te gaan tot een vastgoedtransactie van EPB-eenheden, met inbegrip van de gedeeltelijke verkoop, de verhuring, de overdracht en de verlenging van een huurcontract, het afsluiten van een onroerend leasingovereenkomst, de overdracht van een zakelijk recht of de vestiging van een zakelijk recht onder levenden onder bezwarende titel, met uitzondering van onteigeningen, verdeling of met verdeling gelijkgestelde akte, erfdienstbaarheden, hypotheekvestiging en huwelijkscontracten en de wijzigingen ervan:"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"beschikt de houder of de overdrager van de rechten op de EPB-eenheid over een geldig EPB-certificaat bij de ondertekening van de akte tussen de partijen."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"duidt in de bekendmaking hiervan ondubbelzinnig de informatie betreffende de energieprestatie van het goed aan zoals nader bepaald door de Regering;"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"2° bezorgt op elk verzoek gratis een kopie van het EPB-certificaat en/of van het tussentijdse verslag bedoeld in paragraaf 2 en in voorkomend geval het samenvattende rapport zoals bedoeld in artikel 2.2.4/3, § 2;"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"verzekert er zich van dat de informatie over het EPB-certificaat of het tussentijdse verslag en in voorkomend geval het samenvattende rapport in de akte van de vastgoedtransactie wordt opgenomen."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"Indien de onroerendgoedtransactie valt onder het toepassingsgebied van artikel 3.94 van het Burgerlijk Wetboek, voegt de syndicus het samenvattend rapport toe aan de verzending van de inlichtingen en de documenten bedoeld in artikel 3.94, § 1, van het Burgerlijk Wetboek."},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"Indien de transactie betrekking heeft op een nieuwe, met nieuw gelijkgestelde of zwaar gerenoveerde EPB-eenheid en plaatsvindt vooraleer het in artikel 2.2.11, § 3, bedoelde EPB-certificaat beschikbaar is, wordt het tussentijdse verslag opgesteld krachtens artikel 2.2.12, voldoende geacht."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"(1)<ORD 2024-03-07/16, art. 39, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"Every person who, for its own account or as intermediary, wishes to carry out a real-estate transaction in EPB units, including a contractor-developer selling units it built; for the certificate at signing, the holder or transferor of the rights.","evidenceIds":["e1","e2"]},"action":{"text":"State the energy performance information unambiguously in the advertisement; give, free of charge, a copy of the EPB certificate and/or the interim report (and, where applicable, the summary report) on every request; make sure that information is included in the deed; have a valid EPB certificate when the deed is signed.","evidenceIds":["e3","e4","e5","e2"]},"conditions":[{"text":"Transactions covered: sale including partial sale, letting, transfer and renewal of a lease, real-estate leasing, transfer of a real right and the creation of a real right between living persons for consideration.","evidenceIds":["e1"]},{"text":"Where art. 3.94 of the Civil Code applies (sale in co-ownership), the managing agent adds the summary report to the information and documents it sends.","evidenceIds":["e6"]}],"exceptions":[{"text":"Not covered: expropriations, partition or equivalent deeds, easements, the creation of mortgages, and marriage contracts and their amendments.","evidenceIds":["e1"]},{"text":"For a new, assimilated-to-new or heavily renovated unit transacted before the art. 2.2.11 § 3 certificate is available, the interim report of art. 2.2.12 suffices.","evidenceIds":["e7"]}],"timing":[{"text":"Certificate: when the deed between the parties is signed. Wording of the ordinance of 7 March 2024, in force 1 April 2024.","evidenceIds":["e2","e8"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), art. 2.2.13 §§ 1-2. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The equally authentic French text of the same provisions (source brussels-air-climate-energy-code-2013-fr) was read alongside and says the same. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The summary report belongs to art. 2.2.4/3, which is future law without a date of entry into force. The government sets the details of the advertised information (§ 1, 1°, and § 3); that decree was not read.","Relevant to contractors only when they sell or let units (developer role).","Split on 23 December 2026 from lk-f5745b27-5b16-4d8b-812b-a0730c118e2a; this record states only the information and certificate duties of the person carrying out the transaction (art. 2.2.13).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e8"],"note":"Start of Art. 2.2.13 of the Brussels Code of Air, Climate and Energy Management as inserted or replaced by the Ordinance of 7 March 2024, in force 1 April 2024. The transitional rules of that ordinance are not archived, so its effect on permit applications filed before that date is not verified. The summary report it mentions depends on Art. 2.2.4/3, which has no start date yet."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-f5745b27-5b16-4d8b-812b-a0730c118e2a","evidenceIds":["e3"],"note":"Atomic successor: the information and certificate duties of the person carrying out the transaction (art. 2.2.13)."}]}
```

## lk-1912c637-a43f-4f8c-a1db-d0df97d50ed9

- inputSha256: `ca401c646c33ee5e1ffbe715629201e6b635f1d238c77096966db21be850a746`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-785aa806d78647066b41ea03 (context), brussels-air-climate-energy-code-2013/p-e5c809c6897ac241ae68d82d (cited), brussels-air-climate-energy-code-2013/p-ac39b592d8d45d118e409d36 (cited), brussels-air-climate-energy-code-2013/p-0535a6b225d16a5b4ca866d0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1912c637-a43f-4f8c-a1db-d0df97d50ed9","kind":"obligation","title":"COBRACE art. 2.2.5 (current version): every urban planning permit application for a new, assimilated-to-new, heavily or simply renovated EPB unit must include an EPB proposal and the calculation file; the EPB proposal is drawn up by the EPB adviser for new, assimilated and heavily renovated units, by the architect or an EPB adviser designated by the declarant for simply renovated units, and by the declarant for simply renovated units whose permit application is exempt from an architect; the adviser draws it up for a simply renovated unit in the same application as a new, assimilated or heavily renovated unit","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e5c809c6897ac241ae68d82d","quote":"Bij elke aanvraag [3 van een stedenbouwkundige vergunning]3 met betrekking tot een nieuwe, [3 , met nieuw gelijkgestelde]3 zwaar gerenoveerde of eenvoudig gerenoveerde EPB-eenheid, moet een EPB-voorstel [3 en het rekenbestand]3 worden gevoegd."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e5c809c6897ac241ae68d82d","quote":"de EPB-adviseur voor de nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e5c809c6897ac241ae68d82d","quote":"de architect of de EPB-adviseur als hij door de aangever aangewezen wordt, voor de eenvoudig gerenoveerde EPB-eenheden;"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e5c809c6897ac241ae68d82d","quote":"de aangever voor de eenvoudig gerenoveerde EPB-eenheden waarvan de [4 aanvraag van een stedenbouwkundige vergunning]4 vrijgesteld is van de tussenkomst van een architect."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e5c809c6897ac241ae68d82d","quote":"maakt de EPB-adviseur het EPB-voorstel voor de eenvoudig gerenoveerde EPB-eenheid op ingeval een eenvoudig gerenoveerde EPB-eenheid zich in [1 dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4]1 bevindt als een nieuwe"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ac39b592d8d45d118e409d36","quote":"maakt de [5 EPB-deskundige]5 het EPB-voorstel voor de eenvoudig gerenoveerde EPB-eenheid op"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e5c809c6897ac241ae68d82d","quote":"(3)<ORD 2024-03-07/16, art. 27, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"Permit applicant (declarant) and the person drawing up the EPB proposal: EPB adviser, architect or the declarant itself.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Attach an EPB proposal and calculation file to the urban planning permit application.","evidenceIds":["e1"]},"conditions":[{"text":"Who drafts depends on the category: adviser for new/assimilated/heavily renovated; architect or designated adviser for simply renovated; the declarant where no architect is required.","evidenceIds":["e2","e3","e4"]},{"text":"An adviser drafts the proposal for a simply renovated unit that is in the same application as a new, assimilated or heavily renovated unit.","evidenceIds":["e5"]}],"timing":[{"text":"Future version ('TOEKOMSTIG RECHT', passages p-e5c809… second half and p-ac39b5…): the same duties with 'EPB-deskundige' replacing 'EPB-adviseur'.","evidenceIds":["e6"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.5 §§ 1-3. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Justel prints a second version of this article headed 'TOEKOMSTIG RECHT' (future law) in which 'EPB-deskundige' replaces 'EPB-adviseur'; apart from that term the two versions are identical. The footnote for that change (ORD 2024-03-07/16, art. 10) gives 'Inwerkingtreding : 01-04-2024', not 'onbepaald', and other articles printed as current (e.g. art. 2.2.11 § 3) already say 'EPB-deskundige'. Whether the 'EPB-adviseur' or the 'EPB-deskundige' wording is the one in force could not be settled from this copy.","Relevant to design-and-build contractors who file permits; a contractor merely executing works is normally not the declarant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e7"],"note":"Start of the present wording of Art. 2.2.5 of the Brussels Code of Air, Climate and Energy Management: the calculation file and the 'assimilated to new' category are marked with the Ordinance of 7 March 2024, in force 1 April 2024. An earlier wording applied before. The transitional rules of that ordinance are not archived, so its effect on permit applications filed before that date is not verified. The Dutch text still says 'EPB-adviseur' where the version Justel heads as future law says 'EPB-deskundige'; this does not change the date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2d31bc4a-4496-4e71-836c-86cfe6f66282

- inputSha256: `3235ce24b1f2905f76300a8ff39b3afaf64591ab7bb7222cd10a994617d161bf`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-9c52a37bce94901285631853 (context), brussels-brudalex-2016/p-9855cc938a84708e66073f74 (cited), brussels-brudalex-2016/p-4aee311ab360c9ed2c1f83c9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2d31bc4a-4496-4e71-836c-86cfe6f66282","kind":"obligation","title":"Brudalex art. 1.6 §§ 1-3: every handover of waste is proved by a traceability document signed by the person who accepts the waste, except for deliveries to an art. 3.5.15, 1° facility and the cases where a document at least once a year suffices","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9855cc938a84708e66073f74","quote":"§ 1. Uitgezonderd de gevallen voorzien in paragrafen 2 en 3, wordt elke afgifte van afvalstoffen aangetoond door een traceerbaarheidsdocument, ondertekend door de persoon die de afvalstoffen aanvaardt."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-9855cc938a84708e66073f74","quote":"[1 § 2. De afgifte van afvalstoffen aan een inrichting zoals bepaald in artikel 3.5.15, 1° door de afvalstoffenhouder kan gebeuren zonder een traceerbaarheidsdocument.]1"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-9855cc938a84708e66073f74","quote":"[1 § 3. In volgende gevallen kan de afgifte van afvalstoffen gebeuren door, minstens jaarlijks een traceerbaarheidsdocument te bezorgen aan de afvalstoffenhouder:\n1. de afgifte van niet gevaarlijke niet huishoudelijke afvalstoffen, met uitzondering van dierlijke bijproducten bedoeld door de Verordening (EG) nr. 1069/2009, ingezameld bij de eerste afvalproducent;\n2. de afgifte van afvalstoffen aan een inrichting zoals bepaald in punt 3° van artikel 3.5.15;\n3. in afwijking van punt 1, de afgifte van keukenafval en etensresten van categorie 3 ingezameld bij de eerste afvalproducent]1."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-9855cc938a84708e66073f74","quote":"(1)<BESL 2022-06-23/14, art. 1.6, 005; Inwerkingtreding : 08-08-2022>"}],"actor":{"text":"The person who accepts the waste signs the document. § 1 is in the passive and does not name who must be able to produce it.","evidenceIds":["e1"]},"action":{"text":"Prove every handover of waste with a traceability document signed by the person who accepts the waste.","evidenceIds":["e1"]},"exceptions":[{"text":"Delivery by the waste holder to a facility of art. 3.5.15, 1° may take place without a traceability document (§ 2).","evidenceIds":["e2"]},{"text":"A traceability document given to the waste holder at least once a year suffices for non-hazardous non-household waste collected at the first waste producer (except animal by-products under Regulation (EC) No 1069/2009), for waste delivered to a facility of art. 3.5.15, 3°, and, by derogation from the first case, for category 3 kitchen and catering waste collected at the first waste producer (§ 3).","evidenceIds":["e3"]}],"timing":[{"text":"§§ 2 and 3 in the wording of the decree of 23 June 2022, in force 8 August 2022; under § 3 the document is given at least once a year.","evidenceIds":["e3","e4"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 1.6 §§ 1-3. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared.","The contents of the document are in art. 1.4 (separate proposition). Art. 1.5 (document accompanying the transport; no document needed, among other cases, when a person who does not operate a collection or treatment facility carries its own waste of not more than 500 kg to such a facility, or to an art. 3.5.15 facility) and art. 1.7 (waste register, kept among others by the holder of non-household waste and containing the traceability documents) are in the same archived source; they are not quoted here and have no proposition yet.","Split on 23 December 2026 from lk-6eccc926-9bb0-42db-a8bf-11b5ca6fdeb4; this record states only the traceability document for each handover of waste (art. 1.6 §§ 1-3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-08-08","evidenceIds":["e4"],"note":"Start of the present wording of Art. 1.6 §§ 2 and 3 of the Brussels waste decree of 1 December 2016 (Brudalex), changed by the Decree of 23 June 2022 with effect from 8 August 2022. An earlier wording applied before. § 1 is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-6eccc926-9bb0-42db-a8bf-11b5ca6fdeb4","evidenceIds":["e1"],"note":"Atomic successor: the traceability document for each handover of waste (art. 1.6 §§ 1-3)."}]}
```

## lk-3b7ce4ab-0bc8-4279-90f5-386afac3e062

- inputSha256: `81887d71fe48614d6c4f18871cc1a19788b8a9fa5d0dcf31b86fb4bea47ec2af`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-9c52a37bce94901285631853 (context), brussels-brudalex-2016/p-9855cc938a84708e66073f74 (cited), brussels-brudalex-2016/p-4aee311ab360c9ed2c1f83c9 (context), brussels-brudalex-2016/p-09ba135e98446bd488384955 (context), brussels-brudalex-2016/p-4dfcdd07287c93158e825a6c (cited), brussels-brudalex-2016/p-e7ba63b6da01b9ecd1bc4f86 (context), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b7ce4ab-0bc8-4279-90f5-386afac3e062","kind":"obligation","title":"Brudalex art. 1.6 § 4: a waste producer who produces waste in its professional activity at an installation or on the site of a third party, and takes responsibility for removing it, gives a traceability document to the owner and/or manager of that installation or site","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9855cc938a84708e66073f74","quote":"§ 4. De afvalstoffenproducent die afvalstoffen produceert in het kader van zijn professionele activiteit aan een installatie of op de site van een derde geeft een traceerbaarheidsdocument af aan de eigenaar en/of beheerder van de installatie of site waar de afvalstoffen worden geproduceerd, indien hij de verantwoordelijkheid neemt voor het verwijderen van de afvalstoffen."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-4dfcdd07287c93158e825a6c","quote":"Inwerkingtreding : 23 januari 2017"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"§ 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad."}],"actor":{"text":"A waste producer who produces waste in its professional activity at a third party's installation or site, such as a contractor working on a client's site.","evidenceIds":["e1"]},"action":{"text":"Give a traceability document to the owner and/or manager of the installation or site where the waste is produced.","evidenceIds":["e1"]},"conditions":[{"text":"Only if the producer takes responsibility for removing the waste.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 1.6 § 4. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared.","§ 4 sets no term for giving the document.","Whether the main contractor, a subcontractor or the client is the 'producer' who takes responsibility for removal depends on the contracts; this proposition does not decide it.","The contents of the document are in art. 1.4 (separate proposition).","Split on 23 December 2026 from lk-6eccc926-9bb0-42db-a8bf-11b5ca6fdeb4; this record states only the traceability document of a producer working at a third party's installation or site (art. 1.6 § 4).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-23","evidenceIds":["e2","e3"],"note":"Entry into force of the Brussels waste decree of 1 December 2016 (Brudalex): Art. 5.7 § 1 says ten days after publication (13 January 2017), and Justel shows 23 January 2017. Art. 1.6 § 4: The quoted text carries no amendment marker in the archived consolidation, so it is read as original text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-6eccc926-9bb0-42db-a8bf-11b5ca6fdeb4","evidenceIds":["e1"],"note":"Atomic successor: the traceability document of a producer working at a third party's installation or site (art. 1.6 § 4)."}]}
```

## lk-3be68494-db6f-409b-9a07-a5350f23ec74

- inputSha256: `229adb454b7f21544706861225c0c0e638e2fcb50cf873768d1640e59c94285f`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-5bce9dee6506e5425770c6ca (context), brussels-air-climate-energy-code-2013/p-483b83aea2c3bb683c206722 (cited), brussels-air-climate-energy-code-2013/p-3f1e6a806880c00e6b194740 (context), brussels-air-climate-energy-code-2013/p-9ee1ef4f2da877d54fb5c987 (cited), brussels-air-climate-energy-code-2013/p-0a18e3c4040fc7d363f5d4ae (cited), brussels-air-climate-energy-code-2013/p-d0c231e97ab1819000d6f76a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3be68494-db6f-409b-9a07-a5350f23ec74","kind":"definition","title":"COBRACE art. 2.1.1, 3° to 5° (current version): an EPB unit is 'new' when it is the subject of building works requiring an urban planning permit; 'assimilated to new' when works at least partly subject to a permit cover at least 75% of its heat-loss surface (construction and/or demolition-reconstruction) and include works on the technical installations; 'heavily renovated' when such works affect the energy performance of at least 50% of its heat-loss surface and include works on the technical installations; 'simply renovated' when permit works affect the energy performance of its heat-loss surface without meeting the heavy-renovation criteria","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-483b83aea2c3bb683c206722","quote":"\" Nieuw \" : kwalificatie gegeven aan een EPB-eenheid die het voorwerp vormt van bouwwerkzaamheden waarvoor een stedenbouwkundige vergunning vereist is;"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-483b83aea2c3bb683c206722","quote":"\"Met nieuw gelijkgesteld\": kwalificatie gegeven aan een EPB-eenheid als ze het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is:"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-483b83aea2c3bb683c206722","quote":"a) als er constructiewerkzaamheden en/of afbraak- en heropbouwwerkzaamheden worden uitgevoerd op ten minste 75% van haar warmteverliesoppervlakte die de energieprestatie beïnvloeden"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-483b83aea2c3bb683c206722","quote":"b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties.\nDeze criteria kunnen nader bepaald worden door de Regering;]7"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-483b83aea2c3bb683c206722","quote":"a) als er werkzaamheden op ten minste 50 % van haar warmteverliesoppervlakte de energieprestatie beïnvloeden"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-483b83aea2c3bb683c206722","quote":"a) als er werkzaamheden op haar warmteverliesoppervlakte de energieprestatie beïnvloeden"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-483b83aea2c3bb683c206722","quote":"b) en als deze werkzaamheden niet onder de criteria voor de kwalificatie van zwaar gerenoveerd vallen ;]3"},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9ee1ef4f2da877d54fb5c987","quote":"\" Warmteverliesoppervlakte \" : de som van alle wanden die het beschermd volume scheiden van het buitenklimaat, van de grond en van een aanpalende ruimte die niet tot het beschermd volume behoort"},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0a18e3c4040fc7d363f5d4ae","quote":"(7)<ORD 2024-03-07/16, art. 9, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"Declarant, architect, EPB adviser and contractor qualifying works on an EPB unit in the Brussels-Capital Region.","evidenceIds":["e1"]},"action":{"text":"Classify each EPB unit under permit as new, assimilated to new, heavily renovated or simply renovated, which decides the EPB requirements and procedure.","evidenceIds":["e1","e2","e5","e6"]},"conditions":[{"text":"Assimilated to new: works on at least 75% of the heat-loss surface plus works on the technical installations.","evidenceIds":["e2","e3","e4"]},{"text":"Heavily renovated: works affecting energy performance on at least 50% of the heat-loss surface plus works on the technical installations.","evidenceIds":["e5"]},{"text":"Simply renovated: works on the heat-loss surface affecting energy performance that do not meet the heavy-renovation criteria.","evidenceIds":["e6","e7"]},{"text":"Heat-loss surface: all walls separating the protected volume from outside air, the ground and adjacent spaces outside the protected volume.","evidenceIds":["e8"]}],"timing":[{"text":"Point 3°/1 (assimilated to new) was inserted by the ordinance of 7 March 2024 (marker 7, in force 1 April 2024 according to the footnotes in the neighbouring passage).","evidenceIds":["e2"]}],"quantities":[{"text":"75% and 50% of the heat-loss surface.","evidenceIds":["e3","e5"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.1.1, 3°, 3°/1, 4°, 5° and 27° (current version). Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The government may specify the criteria further; the implementing decrees were not read.","Passages p-d0c231e97ab1819000d6f76a and p-0b8eb5a8282093dd262f3c14 repeat the same points in the 'TOEKOMSTIG RECHT' version of art. 2.1.1 with the same wording; they are not cited separately.","Flie could let the office record the qualification the EPB adviser gave a unit; Flie must not compute it.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e9"],"note":"Start of the present wording of Art. 2.1.1 of the Brussels Code of Air, Climate and Energy Management: point 3°/1 ('assimilated to new') and the end of point 27° are marked with the Ordinance of 7 March 2024, in force 1 April 2024. An earlier wording applied before. The transitional rules of that ordinance are not archived, so its effect on permit applications filed before that date is not verified. Points 4° and 5° in this wording apply from 1 January 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3e52295f-bad5-4b35-a642-dae67f0ab972

- inputSha256: `ef107e7b9b6e496af951e3de8d33dad90b3aa906c6392db777a53122e6a0977b`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-d0985d6a6d45769ab225a70a (context), brussels-air-climate-energy-code-2013/p-26e2a4273e7da018681731d0 (cited), brussels-air-climate-energy-code-2013/p-1dfd44d16140fb54ded6604c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e52295f-bad5-4b35-a642-dae67f0ab972","kind":"exception","title":"COBRACE art. 2.2.1: the energy performance chapter applies to all EPB units of a building in which energy is used to condition the indoor climate, except existing places of worship, EPB units for agricultural, industrial or artisanal activities or storage with a low energy demand as defined by the government, stand-alone buildings with a gross floor area below 50 m² unless they contain a dwelling unit, temporary constructions permitted for two years or less, and residential buildings used or meant to be used less than four months a year outside winter","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-26e2a4273e7da018681731d0","quote":"Onderhavig hoofdstuk is van toepassing op alle EPB-eenheden van een gebouw waarin energie wordt gebruikt om het binnenklimaat te regelen, met uitzondering van :"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-26e2a4273e7da018681731d0","quote":"1° de [3 bestaande]3 lokalen gebruikt als erkende plaatsen voor erediensten en zedenleer;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-26e2a4273e7da018681731d0","quote":"EPB-eenheden bestemd voor landbouw-, industriële of artisanale activiteiten of bestemd voor opslag, bewaring]2, wanneer deze [2 EPB-eenheden een lage energiebehoefte]2 hebben, zoals gedefinieerd door de Regering;]1"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-26e2a4273e7da018681731d0","quote":"de alleenstaande gebouwen met een [3 bruto]3 oppervlakte van minder dan 50 m2 tenzij ze een EPB-eenheid bevatten die als wooneenheid wordt bestemd;"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-26e2a4273e7da018681731d0","quote":"de voorlopige constructies vergund voor een gebruiksduur van twee jaar of minder;"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-26e2a4273e7da018681731d0","quote":"de residentiële gebouwen die worden gebruikt of bestemd zijn om voor minder dan vier maanden per jaar buiten de winterperiode te worden gebruikt."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-26e2a4273e7da018681731d0","quote":"(3)<ORD 2024-03-07/16, art. 12, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"EPB units of Brussels buildings in which energy is used to condition the indoor climate.","evidenceIds":["e1"]},"action":{"text":"Fall under the EPB chapter of the Code unless one of the listed exclusions applies.","evidenceIds":["e1"]},"exceptions":[{"text":"Existing places of recognised worship and secular moral assistance.","evidenceIds":["e2"]},{"text":"Agricultural, industrial, artisanal or storage EPB units with a low energy demand as defined by the government.","evidenceIds":["e3"]},{"text":"Stand-alone buildings below 50 m² gross unless they contain a dwelling unit.","evidenceIds":["e5"]},{"text":"Temporary constructions permitted for two years or less.","evidenceIds":["e6"]},{"text":"Residential buildings used less than four months a year outside the winter period.","evidenceIds":["e7"]}],"quantities":[{"text":"50 m² gross area; two years; four months.","evidenceIds":["e5","e6","e7"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.1. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","'Low energy demand' is defined by government decree, not read. Site huts and temporary site offices may fall under the temporary-construction exclusion only if permitted for two years or less; that was not checked against the permit rules.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e8"],"note":"Start of the present wording of Art. 2.2.1 of the Brussels Code of Air, Climate and Energy Management: the words 'existing' and 'gross' are marked with the Ordinance of 7 March 2024, in force 1 April 2024. An earlier wording applied before. The transitional rules of that ordinance are not archived, so its effect on permit applications filed before that date is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4421df67-6388-4c90-95e2-cfb3adb380be

- inputSha256: `ee852fa5ea2be0e84b4c4bc982d10b0685dc435675c20d0508725753ab543ad7`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-08fd3f6067e56df769ad8ca4 (context), brussels-brudalex-2016/p-2a3d5502e353c6a8e3f4d0b6 (cited), brussels-brudalex-2016/p-d053e19d5764c719369389d9 (cited), brussels-brudalex-2016/p-e50e30cbadc796f4e7707316 (context), brussels-brudalex-2016/p-09ba135e98446bd488384955 (context), brussels-brudalex-2016/p-4dfcdd07287c93158e825a6c (cited), brussels-brudalex-2016/p-e7ba63b6da01b9ecd1bc4f86 (context), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4421df67-6388-4c90-95e2-cfb3adb380be","kind":"obligation","title":"Brudalex arts. 2.4.3 and 2.4.4: every holder of waste portable, industrial or automotive batteries and accumulators hands them to a collector licensed for hazardous waste or brings them to a collection point set up by the producer (for portable batteries also by the municipal waste bodies)","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-2a3d5502e353c6a8e3f4d0b6","quote":"Art. 2.4.3. Elke houder van afgedankte draagbare batterijen en -accu's is ertoe gehouden om ze hetzij aan een inzamelaar, vergund voor de inzameling van gevaarlijk afvalstoffen af te geven, hetzij te brengen naar één van de inzamelpunten die hiertoe werden ingericht door de producent en de publiekrechtelijke rechtspersonen die territoriaal verantwoordelijk zijn voor het beheer van huishoudelijke afvalstoffen."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-d053e19d5764c719369389d9","quote":"Iedere houder van afgedankte industriële of autobatterijen en -accu's moet deze afvalstoffen hetzij aan een voor de inzameling van gevaarlijke afvalstoffen vergunde inzamelaar afgeven, hetzij het brengen naar één van de inzamelpunten die de producent hiertoe heeft ingericht."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-d053e19d5764c719369389d9","quote":"De producent is verplicht afgedankte industriële batterijen en accu's, ongeacht hun chemische samenstelling en herkomst, die hem door de consumenten worden aangeboden, terug te nemen."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-4dfcdd07287c93158e825a6c","quote":"Inwerkingtreding : 23 januari 2017"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"§ 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad."}],"actor":{"text":"Every holder of waste portable, industrial or automotive batteries and accumulators in the Brussels-Capital Region, including a construction company with spent tool, machine or vehicle batteries.","evidenceIds":["e1","e2"]},"action":{"text":"Hand the waste batteries to a collector licensed for the collection of hazardous waste, or bring them to a collection point set up for that purpose.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Portable batteries: collection points set up by the producer and the public bodies responsible for household waste. Industrial or automotive batteries: collection points set up by the producer.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"The producer must take back waste industrial batteries offered to it by consumers, whatever their chemistry or origin. The text says 'consumers'; whether a company can use this route is not decided here.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, arts. 2.4.3 and 2.4.4. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared.","Regulation (EU) 2023/1542 on batteries applies in stages from 18 February 2024 and may have displaced parts of these rules. It is not archived and was not read; its effect on this rule is UNKNOWN.","Other producer, distributor and retailer take-back duties in the same articles are left out; the definitions of portable, industrial and automotive batteries are in art. 2.4.2.","Split on 23 December 2026 from lk-66102ec2-5c14-44fd-a603-0e8ba7133d3a; this record states only the holder's duty to hand over waste batteries (arts. 2.4.3 and 2.4.4).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-23","evidenceIds":["e4","e5"],"note":"Entry into force of the Brussels waste decree of 1 December 2016 (Brudalex): Art. 5.7 § 1 says ten days after publication (13 January 2017), and Justel shows 23 January 2017. Arts. 2.4.3 and 2.4.4: The quoted text carries no amendment marker in the archived consolidation, so it is read as original text. The effect of Regulation (EU) 2023/1542 on batteries is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-66102ec2-5c14-44fd-a603-0e8ba7133d3a","evidenceIds":["e1"],"note":"Atomic successor: the holder's duty to hand over waste batteries (arts. 2.4.3 and 2.4.4)."}]}
```

## lk-4db33a7a-d5a4-4bad-a755-662f9d092140

- inputSha256: `78633302d5fb96be3c3b013c2ae43400927788b4af0ce2a81bc1029fb2e8a871`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-480c8c445af5c648fba1ccdc (context), brussels-air-climate-energy-code-2013/p-84a1d8c74795ebf43f2e33cb (cited), brussels-air-climate-energy-code-2013/p-643eb5bce24d78685895a834 (context), brussels-air-climate-energy-code-2013-fr/p-960ed0e9b75e9370552e2cbf (context), brussels-air-climate-energy-code-2013-fr/p-fedfc7ffa4c3e0da711ccd06 (cited), brussels-air-climate-energy-code-2013-fr/p-36a8e3fb9b131b70d830eb44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4db33a7a-d5a4-4bad-a755-662f9d092140","kind":"deadline","title":"COBRACE art. 2.2.11 § 1: the declarant submits the EPB declaration in writing at the latest two months after the end of the works and, where applicable, at the latest two months after their provisional acceptance, to Brussels Environment for new, assimilated or heavily renovated EPB units or to the permitting authority for simply renovated units","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-84a1d8c74795ebf43f2e33cb","quote":"De EPB-aangifte wordt door de aangever [3 schriftelijk]3 , bezorgd aan [2 Leefmilieu Brussel]2 uiterlijk [1 twee]1 maanden na het einde van de werkzaamheden en, in voorkomend geval, uiterlijk twee maanden na de voorlopige oplevering van de werken wanneer het gaat om nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden [1 of in het in artikel 2.2.10, § 5/1 bedoelde geval,]1"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-84a1d8c74795ebf43f2e33cb","quote":"In voorkomend geval voegt de aangever de afwijking bedoeld in artikel 2.2.4, §§ 1 en 2 bij de EPB-aangifte."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-84a1d8c74795ebf43f2e33cb","quote":"of aan de vergunningverlenende overheid voor eenvoudig gerenoveerde EPB-eenheden."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-fedfc7ffa4c3e0da711ccd06","quote":"au plus tard [1 deux]1 mois après la fin des travaux et, le cas échéant, au plus tard deux mois après la réception provisoire des travaux, à [2 Bruxelles Environnement]2 pour les unités PEB neuves"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-84a1d8c74795ebf43f2e33cb","quote":"(3)<ORD 2024-03-07/16, art. 34, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"The declarant (aangever) of EPB units in the Brussels-Capital Region.","evidenceIds":["e1"]},"action":{"text":"Submit the EPB declaration in writing to the competent recipient, with the derogation of art. 2.2.4 §§ 1-2 attached where one was granted.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Recipient: Brussels Environment for new, assimilated-to-new or heavily renovated units and in the art. 2.2.10 § 5/1 case (a simply renovated unit in the same planning permit application as such a unit); the permitting authority for other simply renovated units. The French text places the recipient directly after both terms, so the provisional-acceptance term is not limited to new or heavily renovated units.","evidenceIds":["e1","e3","e4"]}],"timing":[{"text":"At the latest two months after the end of the works and, where applicable, at the latest two months after the provisional acceptance of the works.","evidenceIds":["e1","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), art. 2.2.11 § 1. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The French text (source brussels-air-climate-energy-code-2013-fr) was read alongside; it settles the reading of the Dutch sentence on provisional acceptance. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","How the two terms relate when provisional acceptance takes place long after the end of the works is not explained in the article.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Split on 23 December 2026 from lk-93297964-31d7-488b-b4b3-b784a9acadcf; this record states only the term for submitting the EPB declaration (art. 2.2.11 § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e5"],"note":"Start of the present wording of Art. 2.2.11 of the Brussels Code of Air, Climate and Energy Management: the written form and the 'assimilated to new' category in § 1 are marked with the Ordinance of 7 March 2024, in force 1 April 2024. An earlier wording applied before. The transitional rules of that ordinance are not archived, so its effect on permit applications filed before that date is not verified. The two-month term itself dates from 1 January 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-93297964-31d7-488b-b4b3-b784a9acadcf","evidenceIds":["e1"],"note":"Atomic successor: the term for submitting the EPB declaration (art. 2.2.11 § 1)."}]}
```

## lk-51093f40-687c-4f16-88f8-18d92426e728

- inputSha256: `c3aad8a5c3c61ca6347d8056622a0ccd9bb9019fd04f90af8bb14770c488d8ae`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-9579f9329d1047f194dfcd99 (context), brussels-brudalex-2016/p-fa382d4d313919620bff90c8 (cited), brussels-brudalex-2016/p-895a0d6ef656bb76996426f5 (cited), brussels-brudalex-2016/p-22d6367c346d1230dc2b645c (context), brussels-brudalex-2016/p-09ba135e98446bd488384955 (context), brussels-brudalex-2016/p-4dfcdd07287c93158e825a6c (cited), brussels-brudalex-2016/p-e7ba63b6da01b9ecd1bc4f86 (context), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-51093f40-687c-4f16-88f8-18d92426e728","kind":"threshold","title":"Brudalex art. 5.1 replacing rubric 28 of the Brussels classified-installations list: a worksite for the construction, conversion or demolition of buildings outside the public road network or of engineering structures using installations with a total motive power above 50 kW, or for the conversion or demolition of more than 500 m² gross of a building, engineering structure or pipeline whose building permit was issued before 1 October 1998, is a class 3 installation (rubric 28.1, covering installations in other rubrics except in-situ waste disposal, explosives stores and remediation worksites); sewer-renovation worksites using the polymer liner (kous) method, except repairs of branch connections, are class 3 (rubric 28.2)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-fa382d4d313919620bff90c8","quote":"Art. 5.1. Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen\n§ 1. De rubrieken nr. 22, nr 28, nr. 33, nr. 41, nr. 44, nr. 45, nr. 46, nr. 47, nr. 48, nr. 49, nr. 50, nr. 51 en nr.103 van de bijlage van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen worden respectievelijk door volgende rubrieken vervangen:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-fa382d4d313919620bff90c8","quote":"28.1 Werf voor:\n- de bouw, de verbouwing of de afbraak van gebouwen buiten het openbare wegennet of kunstwerken waarbij installaties worden gebruikt met een totale drijfkracht van meer dan 50 kW;\n- de verbouwing of afbraak met een bruto oppervlakte van meer dan 500 m van een gebouw, een kunstwerk of een leiding waarvan de bouwvergunning is afgeleverd voor 1 oktober 1998;\nmet inbegrip van de inrichtingen begrepen in andere rubrieken met uitzondering van :\n- de in-situ afvalverwijderingsinrichting,\n- de opslagplaats voor springstoffen,\n- saneringswerven Chantier de :"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-895a0d6ef656bb76996426f5","quote":"- 3 Chantiers/Werven"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-895a0d6ef656bb76996426f5","quote":"28.2 Rioolrenovatiewerven met kousmethode waarbij gebruik gemaakt wordt van polymeer (met uitzondering van herstellen van aftakleidingen) Chantiers de chemisage ou coating des égouts, utilisant des polymères (à l'exception des chantiers relatifs à la réfection des branchements) 3"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-4dfcdd07287c93158e825a6c","quote":"Inwerkingtreding : 23 januari 2017"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"§ 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad."}],"actor":{"text":"Contractor or client running a building, conversion or demolition worksite, or a sewer-relining worksite, in the Brussels-Capital Region.","evidenceIds":["e1","e2","e4"]},"action":{"text":"Treats the worksite as a classified installation of class 3 under rubric 28.1 or 28.2 when it meets the description.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Rubric 28.1: construction, conversion or demolition of buildings outside the public road network, or of engineering structures, with installations of total motive power above 50 kW; or conversion or demolition of more than 500 m² gross of a building, engineering structure or pipeline whose building permit was issued before 1 October 1998; including installations in other rubrics.","evidenceIds":["e2"]},{"text":"Rubric 28.2: sewer-renovation worksites using the liner method with polymer.","evidenceIds":["e4"]}],"exceptions":[{"text":"Rubric 28.1 does not cover in-situ waste disposal installations, explosives stores and remediation worksites (these keep their own rubrics); rubric 28.2 excludes repairs of branch connections.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"More than 50 kW total motive power; more than 500 m² gross; building permit before 1 October 1998.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Art. 5.1 is an amending provision: it replaced rubrics of the annex to the Brussels decree of 4 March 1999 listing classified installations (classes IB, IC, ID, II and III); the table lost the superscript of m² in extraction ('100 m' is read as 100 m²). The rubrics may have been amended since 2016; the consolidated classification list was not read and the current wording on 9 December 2026 was not verified.","The class shown ('3') is read from the bilingual table row '- 3 Chantiers/Werven' in the next passage; what class 3 entails (prior declaration to the municipality under the permits ordinance) was not read here. Art. 3.7.1 § 3 exempts holders of waste from building and demolition sites that need no declaration or permit from most sorting duties (separate proposition).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-23","evidenceIds":["e5","e6"],"note":"Entry into force of the Brussels waste decree of 1 December 2016 (Brudalex): Art. 5.7 § 1 says ten days after publication (13 January 2017), and Justel shows 23 January 2017. Art. 5.1 replaced rubric 28 from that date. The quoted text carries no amendment marker in the archived consolidation, so it is read as original text. Later changes to the list of 4 March 1999 itself are not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5ee016cc-62cc-4e66-acc8-1ff4e0e4b5e4

- inputSha256: `7c365abf72fbfaf7eb391ce78b6c053cdbbc03dcab204ba033de783de6367a41`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-427a959a638af88a9a72a351 (context), brussels-air-climate-energy-code-2013/p-cafffb94d6cdb900062af2ef (cited), brussels-air-climate-energy-code-2013/p-ced300d354a848b014282b0a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5ee016cc-62cc-4e66-acc8-1ff4e0e4b5e4","kind":"prohibition","title":"COBRACE art. 2.2.33 (in force 1 June 2026): using gas-burning heating or air-conditioning devices that operate outside a building is prohibited, except systems operating in a covered airtight space closed by rigid side walls joined airtight to the top wall, in a permitted fixed kiosk selling goods to consumers, in a permitted vehicle or mobile installation with a closed cabin for itinerant sales such as a food truck, or in a permitted temporary covered and closed structure for fairs, circuses or cultural, sports, festive, religious or political events","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cafffb94d6cdb900062af2ef","quote":"Het gebruik van verwarmingstoestellen of klimaatregelingstoestellen die gas verbruiken en buiten een gebouw werken, is verboden, met uitzondering van de systemen die werken:"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cafffb94d6cdb900062af2ef","quote":"in een overdekte, luchtdichte ruimte, afgesloten door harde zijwanden die door een luchtdichte verbinding met de bovenwand zijn verbonden;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cafffb94d6cdb900062af2ef","quote":"in een vaste kiosk, met een geldige vergunning, die bestemd is voor de verkoop van goederen aan de consument;"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cafffb94d6cdb900062af2ef","quote":"in een auto of mobiele installatie met een gesloten cabine die speciaal is ingericht voor de ambulante verkoop van goederen aan de consument, en daarvoor geldig is vergund, zoals een foodtruck of elke andere auto die is ingericht voor de ambulante verkoop van goederen op een markt;"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cafffb94d6cdb900062af2ef","quote":"in een tijdelijke, overdekte en gesloten inrichting waar kermis- of circusactiviteiten worden georganiseerd of waar culturele, sportieve, feestelijke, religieuze of politieke evenementen worden gehouden, met een geldige vergunning.]1"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cafffb94d6cdb900062af2ef","quote":"(1)<Ingevoegd bij ORD 2025-02-13/04, art. 9, 020; Inwerkingtreding : 01-06-2026>"}],"actor":{"text":"Any user of gas-fired heating or cooling devices outside a building in the Brussels-Capital Region.","evidenceIds":["e1"]},"action":{"text":"Must not use gas-burning heating or air-conditioning devices operating outside a building.","evidenceIds":["e1"]},"exceptions":[{"text":"Covered airtight space with rigid side walls; permitted fixed kiosk; permitted mobile sales vehicle with closed cabin; permitted temporary closed structure for fairs and events.","evidenceIds":["e2","e3","e4","e5"]}],"timing":[{"text":"In force from 1 June 2026.","evidenceIds":["e6"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.33. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The saved text does not say which devices the article is aimed at (terrace heaters are not named); whether gas heaters used on construction sites outside a building (for example for drying, frost protection or worker warming) fall under it was not verified and no construction exception is stated.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e6"],"note":"Start of Art. 2.2.33 of the Brussels Code of Air, Climate and Energy Management, inserted by Art. 9 of the Ordinance of 13 February 2025 and in force 1 June 2026 according to Justel. The archived consolidation was updated to 28 March 2025, so a later postponement is not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8608fc91-1059-4f21-9d04-12ca87e8d7cf

- inputSha256: `9286b1befd5bab0a1e75fef4d790f73660d37d5fadc25528245f28a8738da428`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-cf5f118747aba3091f0a8aa2 (context), brussels-air-climate-energy-code-2013/p-daf1d9468df417740f8d87f8 (cited), brussels-air-climate-energy-code-2013/p-78a0d187cd956a6a0405c235 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8608fc91-1059-4f21-9d04-12ca87e8d7cf","kind":"threshold","title":"COBRACE art. 2.2.4/1: the EPB certificate gives reference values to compare a unit's energy performance with units of the same use, recommendations for cost-effective improvement and reduction of operational greenhouse-gas emissions (except for units meeting the requirements for new units), an energy-use indicator in kWh/m² per year and at least a renewable-energy percentage and a CO2 indicator in kgCO2/m² per year; it is valid for at most ten years","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-daf1d9468df417740f8d87f8","quote":"Het EPB-certificaat bevat referentiewaarden op basis waarvan de belanghebbenden de energieprestatie van de EPB-eenheid kunnen bekijken en deze kunnen vergelijken met die van andere EPB-eenheden met dezelfde bestemming."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-daf1d9468df417740f8d87f8","quote":"Het EPB-certificaat geeft ook aanbevelingen voor de rendabele verbetering van de energieprestatie en de vermindering van de operationele broeikasgasemissies van de EPB-eenheid, behalve voor de EPB-eenheden die voldoen aan de EPB-eisen voor nieuwe EPB-eenheden."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-daf1d9468df417740f8d87f8","quote":"Het EPB-certificaat bevat nog andere indicatoren, zoals ten minste een indicator voor hernieuwbare energie in percentage en een indicator voor de CO2-uitstoot in kgCO2/m2 per jaar."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-daf1d9468df417740f8d87f8","quote":"De geldigheidsduur van het EPB-certificaat is maximaal tien jaar."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-daf1d9468df417740f8d87f8","quote":"(1)<Ingevoegd bij ORD 2024-03-07/16, art. 20, 017; Inwerkingtreding : 01-04-2024>"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-daf1d9468df417740f8d87f8","quote":"De energieprestatie van een EPB-eenheid wordt uitgedrukt door een indicator voor het energieverbruik in kWh/m2 per jaar."}],"actor":{"text":"EPB certificate for a Brussels EPB unit (drawn up by an approved expert).","evidenceIds":["e1"]},"action":{"text":"Contains reference values, improvement recommendations and energy, renewable and CO2 indicators.","evidenceIds":["e1","e2","e3","e6"]},"exceptions":[{"text":"No improvement recommendations for units meeting the requirements for new units.","evidenceIds":["e2"]}],"timing":[{"text":"Valid for at most ten years; article in force from 1 April 2024.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Maximum validity ten years.","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.4/1. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Recommendations in an existing certificate may be useful context for a renovation quote; Flie should not compute or restate certificate values.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e5"],"note":"Start of Art. 2.2.4/1 of the Brussels Code of Air, Climate and Energy Management as inserted or replaced by the Ordinance of 7 March 2024, in force 1 April 2024. How it affects certificates issued earlier is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a3e9bd53-e4d7-4502-be54-3908c44683f1

- inputSha256: `5457190e707f0865a7f47f7804f9b3668ec84273d043faaf2f678baba3fe6f24`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-6b51ba7687993a64173090cb (context), brussels-brudalex-2016/p-c875d6dc755d0f76a6fa7af6 (cited), brussels-brudalex-2016/p-e0ae56c2d3660ab939ebfab0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a3e9bd53-e4d7-4502-be54-3908c44683f1","kind":"obligation","title":"Brudalex art. 3.1.1 (registration, version of 23 June 2022): a person acting as carrier of waste, or as collector, dealer or broker of non-hazardous waste, registers under the environmental-permits ordinance and title III; a waste producer carrying its own waste to an accessory collection facility of art. 3.5.15, or carrying its own waste in a quantity not exceeding 500 kg, need not register as carrier; holders of a permit for a non-hazardous waste collection or treatment facility and operators of an art. 3.5.15 facility need not register for collection on their own site","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-c875d6dc755d0f76a6fa7af6","quote":"§ 1. Laat zich registreren volgens de voorwaarden van de ordonnantie milieuvergunningen en de voorwaarden van de huidige titel, de persoon die activiteiten uitoefent als:\n1° vervoerder van afvalstoffen, met uitzondering van:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-c875d6dc755d0f76a6fa7af6","quote":"a) de afvalstoffenproducent die zijn eigen afvalstoffen vervoert naar een inzamelinrichting zoals omschreven in artikel 3.5.15. of;\nb) de afvalstoffenproducent die zijn eigen afvalstoffen vervoert voor zover de hoeveelheid niet groter is dan 500 kg;\n2° inzamelaar, handelaar of makelaar van niet gevaarlijke afvalstoffen."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-c875d6dc755d0f76a6fa7af6","quote":"§ 2. Is niet onderworpen aan de registratie voor de inzamelactiviteit die plaats vindt op zijn site:\n1° de houder van een milieuvergunning voor een inzamel- en/of een verwerkingsinrichting van niet gevaarlijke afvalstoffen;\n2° de uitbater van een inzamelinrichting vallend onder artikel 3.5.15 ]1."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-c875d6dc755d0f76a6fa7af6","quote":"(1)<BESL 2022-06-23/14, art. 1.16, 005; Inwerkingtreding : 08-08-2022>"}],"actor":{"text":"A person transporting waste in the Brussels-Capital Region, or collecting, dealing in or brokering non-hazardous waste; for example a contractor carrying construction and demolition waste.","evidenceIds":["e1","e2"]},"action":{"text":"Registers under the environmental-permits ordinance and the conditions of Brudalex title III before carrying waste or acting as collector, dealer or broker of non-hazardous waste.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"A waste producer carrying its own waste to an accessory collection facility of art. 3.5.15 does not register as carrier.","evidenceIds":["e2"]},{"text":"A waste producer carrying its own waste does not register as carrier as long as the quantity is not more than 500 kg.","evidenceIds":["e2"]},{"text":"A holder of an environmental permit for a non-hazardous waste collection and/or treatment facility, and the operator of an art. 3.5.15 facility, need not register for collection taking place on their own site.","evidenceIds":["e3"]}],"timing":[{"text":"Wording replaced by the decree of 23 June 2022, in force on 8 August 2022.","evidenceIds":["e4"]}],"quantities":[{"text":"Own waste of not more than 500 kg (the passage does not say whether per transport).","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Whether this wording is in force on 9 December 2026 was not verified.","Collectors, dealers and brokers of hazardous waste fall under chapter 2 of title III (approval and insurance, art. 3.2.8), not read in full; the 500 kg threshold is read as applying to each transport, which the text does not state.","Arts. 3.1.2 to 3.1.6 (same archived source) were read for the second opinion and are not quoted: art. 3.1.2 requires approval (erkenning) for collectors, dealers and brokers of hazardous waste; the applicant conditions of art. 3.1.3 (registration in the Crossroads Bank for Enterprises, no relevant conviction in the last ten years) do not apply to carriers; the application uses the Bruxelles Environnement form (art. 3.1.4). The procedure in the permits ordinance was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-08-08","evidenceIds":["e4"],"note":"Start of the present wording of Art. 3.1.1 of the Brussels waste decree of 1 December 2016 (Brudalex), changed by the Decree of 23 June 2022 with effect from 8 August 2022. An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ac1f7adc-23b8-4030-bc88-006026a6590b

- inputSha256: `647f44a1d83a17c201d8f434010886da7f384428ae6ac46305b5315c4f5d28b0`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-1dfd44d16140fb54ded6604c (context), brussels-air-climate-energy-code-2013/p-8c0ccfba0629ed69f254b5a4 (cited), brussels-air-climate-energy-code-2013/p-6b351b6cae18f3f71ec40ac3 (context), brussels-air-climate-energy-code-2013/p-66b43cfa6486f437b0e49556 (cited), brussels-air-climate-energy-code-2013/p-cf5f118747aba3091f0a8aa2 (context), brussels-air-climate-energy-code-2013-fr/p-1f595977dc6adebd2ba29f12 (context), brussels-air-climate-energy-code-2013-fr/p-59c84c14522281fe9d5f0686 (cited), brussels-air-climate-energy-code-2013-fr/p-48047466ae034bfd8e6af74d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac1f7adc-23b8-4030-bc88-006026a6590b","kind":"threshold","title":"COBRACE art. 2.2.3 § 4 (current version): new EPB units meet the 'zero energy' EPB requirements from 31 December 2020 and the zero-emission EPB requirements from 31 December 2029; the government sets the EPB requirements for new, assimilated-to-new, heavily and simply renovated units at least as strict as the cost-optimal level, expressed for energy performance in kWh/m² per year and revised at least every five years; under § 5 Parliament may suspend these obligations for the duration of a force-majeure impossibility found by the government; art. 2.2.4 allows prior derogations where compliance is not feasible","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"De Regering bepaalt de EPB-eisen waaraan de nieuwe EPB-eenheden [2 , de met nieuw gelijkgestelde EPB-eenheden,]2 alsook de zwaar en eenvoudig gerenoveerde EPB-eenheden moeten voldoen."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"De EPB-eisen worden ten laatste om de vijf jaar herzien en, in voorkomend geval, aangepast aan de technische vooruitgang.\nDe EPB-eisen op het vlak van energieprestatie worden uitgedrukt in kWh/m2 per jaar."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"Vanaf 31 december 2020, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen \"zero energieverbruik\".\nVanaf 31 december 2029, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen zero emissie.]2"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"(2)<ORD 2024-03-07/16, art. 16, 017; Inwerkingtreding : 01-04-2024>"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"Deze vereisten [2 ...]2 het kostenoptimaal niveau, dat wordt vastgesteld op basis van de geraamde economische levensduur van de EPB-eenheid of één van de elementen ervan."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"Indien de Regering een geval van overmacht vaststelt dat de naleving van de EPB-eisen, bedoeld in de vorige paragrafen of bepaald door de Regering krachtens deze bepalingen, onmogelijk maakt, rekening houdend met het onvoorzienbare en onvermijdelijke karakter van de belemmering, stelt zij het Parlement hiervan op de hoogte en kan de uitvoering van deze verplichtingen door het Parlement na evaluatie worden opgeschort voor de duur van de onmogelijkheid.]2"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-66b43cfa6486f437b0e49556","quote":"De [2 ...]2 EPB-eenheden kunnen vooraf een volledige of gedeeltelijke afwijking van de EPB-eisen bekomen wanneer de gedeeltelijke of volledige naleving van die eisen technisch, functioneel of economisch niet haalbaar is."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-66b43cfa6486f437b0e49556","quote":"De verzoeken tot afwijking [2 aan de EPB-eisen bedoeld in artikel 2.2.3, § 1,]2 worden ingediend bij de overheid waaraan de kennisgeving van het begin van de werkzaamheden bedoeld in artikel 2.2.8 wordt bezorgd en dit vóór het indienen van de kennisgeving van het begin van de werkzaamheden."},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-66b43cfa6486f437b0e49556","quote":"De afwijkingen worden toegekend door [1 Leefmilieu Brussel]1 of de vergunningverlenende overheid."},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-66b43cfa6486f437b0e49556","quote":"De toekenning van een afwijking van een EPB-eis ontheft de aanvrager niet van de andere verplichtingen die onderhavig Wetboek oplegt."},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-66b43cfa6486f437b0e49556","quote":"Voor de goederen die krachtens het BWRO beschermd zijn of ingeschreven staan op de bewaarlijst en die het voorwerp uitmaken van renovatie, mag de uitreikende overheid gedeeltelijk of volledig afwijken van de eisen voorzien in artikel 2.2.3 binnen het kader van de toekenning van de vergunning, in het geval dat het volledig naleven van die eisen het behoud van het beschermde erfgoed op het spel zet."},{"id":"e12","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-59c84c14522281fe9d5f0686","quote":"Ces exigences [2 sont au minimum aussi strictes que le niveau de coût optimum]2, lequel est fixé en prenant en considération la durée de vie économique estimée de l'unité PEB ou de l'un de ses éléments."},{"id":"e13","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-66b43cfa6486f437b0e49556","quote":"(2)<ORD 2024-03-07/16, art. 17, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"Declarants of new EPB units in Brussels and their design teams.","evidenceIds":["e3"]},"action":{"text":"New EPB units must meet the zero-energy EPB requirements now and the zero-emission requirements from 31 December 2029.","evidenceIds":["e3"]},"conditions":[{"text":"The government sets the detailed requirements for each category of works. They are at least as strict as the cost-optimal level, which is established on the estimated economic lifetime of the unit or of one of its elements.","evidenceIds":["e1","e5","e12"]}],"exceptions":[{"text":"§ 5: where the government finds a case of force majeure (unforeseeable and unavoidable obstacle) making compliance with these EPB requirements impossible, it informs Parliament, which may after evaluation suspend the obligations for the duration of the impossibility.","evidenceIds":["e6"]},{"text":"Art. 2.2.4 §§ 1-3: EPB units may obtain a prior full or partial derogation from the EPB requirements where meeting them in part or in full is not technically, functionally or economically feasible. The request goes to the authority that receives the notice of the start of works, before that notice is filed, and concerns the EPB requirements of art. 2.2.3 § 1. Brussels Environment or the permitting authority grants it. It does not release the applicant from the other duties of the Code.","evidenceIds":["e7","e8","e9","e10"]},{"text":"Art. 2.2.4 § 4: for goods protected under the Brussels planning code (BWRO) or on the safeguard list that are being renovated, the issuing authority may derogate in full or in part from the art. 2.2.3 requirements when granting the permit, if full compliance would endanger the preservation of the protected heritage.","evidenceIds":["e11"]}],"timing":[{"text":"Zero energy from 31 December 2020; zero emission from 31 December 2029.","evidenceIds":["e3"]},{"text":"§§ 3-5 as replaced or inserted by the ordinance of 7 March 2024, in force 1 April 2024.","evidenceIds":["e4"]},{"text":"Requirements revised at least every five years.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.3 §§ 1, 2 and 4 (current version). Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the equally authentic French text was compared only for the relation to the cost-optimal level in § 1.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Art. 2.2.4 § 2 ties the derogation request to the EPB requirements 'bedoeld in artikel 2.2.3, § 1'. Whether a derogation can also lift the zero-energy and zero-emission targets that § 4 itself sets for new units is not stated and is UNKNOWN. The government's criteria, thresholds and procedure for derogations were not read.","The current version prints § 2 and a replaced § 3 with overlapping text; the copy is ambiguous about which § 2 wording applies today.","What 'zero emission' requires in numbers is defined by the government (art. 2.1.1, 8°/1), not read.","The 'TOEKOMSTIG RECHT' version of this article (same passages) is covered in a separate proposition on renovation targets.","In § 1 the archived Dutch copy lacks the verb ('Deze vereisten [2 ...]2 het kostenoptimaal niveau'). The equally authentic French text is complete ('sont au minimum aussi strictes que'), and the record follows it on this point.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: added the derogations of art. 2.2.4 as exceptions, with their conditions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e4","e13"],"note":"Start of the present wording of Art. 2.2.3 of the Brussels Code of Air, Climate and Energy Management: §§ 3 to 5 are marked with the Ordinance of 7 March 2024, in force 1 April 2024. An earlier wording applied before. The transitional rules of that ordinance are not archived, so its effect on permit applications filed before that date is not verified. Art. 2.2.4 was changed on the same date. The record also states a later step inside § 4: zero emission only from 31 December 2029."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bea1a633-0cf2-4fd2-9b86-8632dbb90247

- inputSha256: `2727dff61c55491df8ae3e4056cfc721f48ab274c2a60a21e62dbca48f9e0862`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-0535a6b225d16a5b4ca866d0 (context), brussels-air-climate-energy-code-2013/p-cc8d884dd5121ab7d2c7d0e8 (cited), brussels-air-climate-energy-code-2013/p-c3eeee1ed92ccf89523e8a19 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bea1a633-0cf2-4fd2-9b86-8632dbb90247","kind":"obligation","title":"COBRACE art. 2.2.7 §§ 1 and 4: for a permit application with one or more new, assimilated-to-new or heavily renovated EPB units, the EPB adviser carries out a feasibility study of high-efficiency alternative systems, at least those using renewable energy, examines how to optimise solar energy production on the site, and sends the study to the applicant before the application is filed; the design team pays attention to healthy indoor climate, climate change, fire safety and seismic risks","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc8d884dd5121ab7d2c7d0e8","quote":"meerdere nieuwe, met nieuw gelijkgestelde of zwaar gerenoveerde EPB-eenheden bestaat]4, verricht de EPB-adviseur [3 een haalbaarheidsstudie naar de technische, milieugerelateerde en economische haalbaarheid van eventuele alternatieve systemen, met een hoog rendement, waarvan minstens de systemen die gebruik maken van energie uit hernieuwbare bronnen]3."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc8d884dd5121ab7d2c7d0e8","quote":"De EPB-adviseur maakt de haalbaarheidsstudie over aan de aanvrager vooraleer de aanvraag wordt ingediend."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc8d884dd5121ab7d2c7d0e8","quote":"onderzoekt de EPB-deskundige hoe het potentieel voor de productie van zonne-energie kan worden geoptimaliseerd op basis van de zonne-instraling op de site"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc8d884dd5121ab7d2c7d0e8","quote":"besteedt het ontwerpteam bij de opstelling van het ontwerp aandacht aan de problematiek van een gezond binnenklimaat, [4 klimaatverandering,]4 brandveiligheid en risico's in verband met intense seismische activiteit.]3"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc8d884dd5121ab7d2c7d0e8","quote":"In afwijking van § 1, kan [2 Leefmilieu Brussel]2 een algemene haalbaarheidsstudie verrichten waarvan het de resultaten aan de aanvrager bezorgt."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc8d884dd5121ab7d2c7d0e8","quote":"(4)<ORD 2024-03-07/16, art. 29, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"EPB adviser (EPB expert) and design team of a project with new, assimilated or heavily renovated units.","evidenceIds":["e1","e4"]},"action":{"text":"Carries out and sends the applicant a feasibility study of high-efficiency and renewable alternatives, including solar optimisation, before the permit application.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Brussels Environment may carry out a general feasibility study instead.","evidenceIds":["e5"]}],"timing":[{"text":"Before the permit application is filed.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.7 §§ 1, 3 and 4. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Justel prints a second version of this article headed 'TOEKOMSTIG RECHT' (future law) in which 'EPB-deskundige' replaces 'EPB-adviseur'; apart from that term the two versions are identical. The footnote for that change (ORD 2024-03-07/16, art. 10) gives 'Inwerkingtreding : 01-04-2024', not 'onbepaald', and other articles printed as current (e.g. art. 2.2.11 § 3) already say 'EPB-deskundige'. Whether the 'EPB-adviseur' or the 'EPB-deskundige' wording is the one in force could not be settled from this copy.","The future version (passages p-cc8d… second half and p-c3eeee…) has the same text with 'EPB-deskundige'.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e6"],"note":"Start of the present wording of Art. 2.2.7 of the Brussels Code of Air, Climate and Energy Management: the 'assimilated to new' category, solar optimisation and climate change are marked with the Ordinance of 7 March 2024, in force 1 April 2024. An earlier wording applied before. The transitional rules of that ordinance are not archived, so its effect on permit applications filed before that date is not verified. The Dutch text still says 'EPB-adviseur' where the version Justel heads as future law says 'EPB-deskundige'; this does not change the date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587

- inputSha256: `d02666232d85716a7afb6163071d697919caa726cc33dd8a952c624e385345b5`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-da344e4a8db687faaa2292fa (context), brussels-brudalex-2016/p-3e7cb22a324b8c7f6f9c008c (cited), brussels-brudalex-2016/p-8a8c23d6a792ded19845b76e (cited), brussels-brudalex-2016/p-8965177a059f3d222a656328 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587","kind":"obligation","title":"Brudalex art. 3.7.1 (separate collection of non-household waste, version of 23 June 2022): under art. 19 of the waste ordinance, the holder of non-household waste sorts sixteen listed streams, including PMD packaging, paper and cardboard, glass, bio-waste, hazardous waste, extended-producer-responsibility waste, textiles, metals, wood, hard plastics, expanded polystyrene, plastic film, plastic strapping and rubble; waste of chapter 17 of the waste list (construction and demolition waste) is sorted by the holder or carried to a permitted sorting installation; holders of waste from building and demolition sites that need no declaration or environmental permit are exempt from § 1 except for sorting hazardous waste (art. 3.7.1 § 3 does not mention § 2, so the chapter 17 rule is not stated to be lifted)","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"Art. 3.7.1.§ 1.[1 . Conform artikel 19 van de ordonnantie afvalstoffen sorteert de afvalstoffenhouder van andere dan huishoudelijke afvalstoffen de volgende stromen:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"1. afvalstoffen van PMD-verpakkingen zonder inhoud met een maximumvolume van 8 liter: plastic verpakkingen, metalen verpakkingen en drankkartons;\n2. afvalstoffen van papier en karton, droog en proper;\n3. afvalstoffen van kleurloos en gekleurd verpakkingsglas;\n4. bioafval bestaande uit volgende fracties:\na) biologisch afbreekbaar tuin- en parkafval;\nb) levensmiddelen- en keukenafval van kantoren, restaurants, groothandel, kantines, cateringfaciliteiten en winkels en vergelijkbare afvalstoffen van de levensmiddelenindustrie;\n5. gevaarlijke afvalstoffen;\n6. afvalstoffen die selectief ingezameld moeten worden in het kader van de uitgebreide producentenverantwoordelijkheid conform titel II van dit besluit en de afgewerkte voedingsolie en -vetten;\n7. textielafvalstoffen;\n8. metaalafvalstoffen;\n9. houtafvalstoffen;\n10. afvalstoffen van harde kunststoffen;\n11. afvalstoffen van geëxpandeerd polystyreen;\n12. afvalstoffen van plasticfolie andere dan de afvalstoffen bedoeld in punt 1;\n13. afvalstoffen van plastic spanbanden;\n14. dierlijke bijproducten, andere dan de afvalstoffen bedoeld in punten 4 en 6, volgens de bepalingen van hoofdstuk 5 van titel IV;\n15. risicohoudende afvalstoffen van de zorg, volgens de bepalingen van hoofdstuk 7 van titel IV;\n16. puin]1."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"§ 2. De afvalstoffenhouder sorteert de afvalstoffen opgenomen in hoofdstuk 17 van de lijst van afvalstoffen of vervoert ze of laat ze vervoeren naar een toegelaten verwerkingsinrichting voor uitsortering."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"§ 3. De houder van afvalstoffen geproduceerd op bouw- en afbraakwerven die niet meldings- of milieuvergunningsplichtig zijn in de zin van de ordonnantie milieuvergunningen, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"(1)<BESL 2022-06-23/14, art. 1.29, 005; Inwerkingtreding : 08-08-2022>"}],"actor":{"text":"Holder of non-household waste in the Brussels-Capital Region, including the holder of waste produced on a building or demolition site.","evidenceIds":["e1","e4"]},"action":{"text":"Sorts the listed streams (PMD packaging up to 8 litres, dry clean paper and cardboard, packaging glass, bio-waste, hazardous waste, EPR waste and used cooking oil, textiles, metals, wood, hard plastics, EPS, plastic film, plastic strapping, animal by-products, infectious care waste, rubble), and either sorts chapter 17 construction and demolition waste or carries it, or has it carried, to a permitted sorting installation.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The holder of waste from building and demolition sites that are not subject to a declaration or environmental permit under the permits ordinance is exempt from § 1, except for sorting hazardous waste.","evidenceIds":["e4"]}],"timing":[{"text":"§ 1 in the wording of the decree of 23 June 2022, in force on 8 August 2022.","evidenceIds":["e5"]}],"quantities":[{"text":"PMD stream covers empty packaging of at most 8 litres.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Whether this wording is in force on 9 December 2026 was not verified.","Which building and demolition sites are subject to a declaration or permit is set by the classification list (rubric 28 for worksites, amended by Brudalex art. 5.1; separate proposition); whether § 2 (chapter 17 waste) also falls under the § 3 exemption is not stated in the text: § 3 only excludes § 1.","Art. 19 of the waste ordinance of 14 June 2012 is archived (brussels-waste-ordinance-2012) and is not quoted here: its § 2 obliges every producer or holder of waste to sort it in accordance with the regulations in force. The waste list (Commission Decision 2000/532/EC, per Brudalex art. 1.9) was not read. § 4 of art. 3.7.1 (waste arising on board vehicles, trains, aircraft and ships) is not covered.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-08-08","evidenceIds":["e5"],"note":"Start of the present wording of Art. 3.7.1 of the Brussels waste decree of 1 December 2016 (Brudalex), changed by the Decree of 23 June 2022 with effect from 8 August 2022. An earlier wording applied before. §§ 2 and 3 carry no marker of their own."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31

- inputSha256: `9b1c97250c18be2ba0b9c8e2bfdd051de78980aed62f15ac7d7211279747eba7`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-8d0cf4dedf8512d0ccad99de (context), brussels-air-climate-energy-code-2013/p-0634cd19e3681d8de4af853d (cited), brussels-air-climate-energy-code-2013/p-7fc381cf4484761ac2c48e5c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31","kind":"obligation","title":"COBRACE art. 2.2.28 § 1/1: from 1 January 2025 the heating systems of a project filed for an urban planning permit that consists only of new or assimilated-to-new EPB units must have heat generators meeting ecodesign requirements that produce heat only from electricity and/or renewable energy, and/or be connected to an efficient thermal energy network as defined by the government; from 1 January 2030 this also applies to projects that also or only contain heavily renovated EPB units; derogations follow § 2","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"Vanaf 1 januari 2025 beantwoorden de verwarmingssystemen van een project waarvoor een aanvraag van een stedenbouwkundige vergunning is ingediend, dat uitsluitend uit één of meerdere nieuwe of met nieuw gelijkgestelde EPB-eenheden bestaat, aan de volgende voorwaarden:"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"hun warmtegeneratoren voldoen aan de eisen inzake ecodesign en produceren warmte enkel vanaf elektriciteit en/of energie uit hernieuwbare bronnen;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"en/of ze zijn aangesloten op een efficiënt thermisch energienet zoals bepaald door de Regering."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"Vanaf 1 januari 2030 beantwoorden de verwarmingssystemen van een project zoals vermeld in het eerste lid, dat ook of uitsluitend uit één of meerdere zwaar gerenoveerde EPB-eenheden bestaat, aan de in het eerste lid genoemde voorwaarden."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"De Regering bepaalt de afwijkingscriteria, wanneer de naleving van de in de voorgaande paragrafen genoemde voorwaarden technisch, economisch of functioneel niet haalbaar is]2."}],"actor":{"text":"Designers, declarants and heating installers of Brussels projects under urban planning permit consisting of new or assimilated-to-new units (from 2030 also heavily renovated units).","evidenceIds":["e1","e4"]},"action":{"text":"Provide heating systems whose generators meet ecodesign and produce heat only from electricity and/or renewables, and/or connect to an efficient thermal network.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"Derogation criteria set by the government where compliance is technically, economically or functionally not feasible.","evidenceIds":["e5"]}],"timing":[{"text":"Projects filed for a permit, new or assimilated units only: from 1 January 2025; projects also or only with heavily renovated units: from 1 January 2030.","evidenceIds":["e1","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.28 § 1/1. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Read literally, the 2025 date attaches to the project whose permit application has been filed; whether it means applications filed from that date was not verified.","'Efficient thermal energy network' is defined by government decree, not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1"],"note":"Date in Art. 2.2.28 § 1/1 of the Brussels Code of Air, Climate and Energy Management itself for projects with only new or assimilated units. Projects with heavily renovated units follow only from 1 January 2030. Whether the date refers to the filing of the permit application is not settled by the text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d90dd894-fefb-408b-a6da-1ebada24907f

- inputSha256: `a7f7e11169c3e372bd940a32567c7af3c4fe246afc08a28b708bc5616be4d2d5`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-d053e19d5764c719369389d9 (context), brussels-brudalex-2016/p-e50e30cbadc796f4e7707316 (cited), brussels-brudalex-2016/p-0aedfed1d7dd2a6349244ca2 (context), brussels-brudalex-2016/p-09ba135e98446bd488384955 (context), brussels-brudalex-2016/p-4dfcdd07287c93158e825a6c (cited), brussels-brudalex-2016/p-e7ba63b6da01b9ecd1bc4f86 (context), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d90dd894-fefb-408b-a6da-1ebada24907f","kind":"prohibition","title":"Brudalex art. 2.4.5 § 1: batteries and accumulators are treated in a licensed treatment installation, waste batteries may not be disposed of without prior treatment aimed at full or partial recycling, and removing the acid from lead-acid batteries outside a licensed treatment installation is prohibited","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-e50e30cbadc796f4e7707316","quote":"§ 1. De batterijen en accu's worden verwerkt in een vergunde verwerkingsinstallatie."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-e50e30cbadc796f4e7707316","quote":"Afgedankte batterijen en accu's mogen niet verwijderd worden zonder voorafgaande behandeling met het oog op gehele of gedeeltelijke recyclage ervan."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-e50e30cbadc796f4e7707316","quote":"Het is verboden het zuur buiten een vergunde verwerkingsinstallatie te verwijderen uit de loodaccu's."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-4dfcdd07287c93158e825a6c","quote":"Inwerkingtreding : 23 januari 2017"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"§ 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad."}],"actor":{"text":"Whoever treats or disposes of waste batteries or removes the acid from them; § 1 names no one.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Treat batteries only in a licensed treatment installation, do not dispose of waste batteries without prior treatment aimed at full or partial recycling, and do not remove the acid from lead-acid batteries outside a licensed treatment installation.","evidenceIds":["e1","e2","e3"]},"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 2.4.5 § 1. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared.","Regulation (EU) 2023/1542 on batteries applies in stages from 18 February 2024 and may have displaced parts of these rules. It is not archived and was not read; its effect on this rule is UNKNOWN.","§§ 2 and 3 of art. 2.4.5 (minimum treatment, storage conditions in treatment installations) are not covered.","Split on 23 December 2026 from lk-66102ec2-5c14-44fd-a603-0e8ba7133d3a; this record states only treatment, disposal and acid removal of waste batteries (art. 2.4.5 § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-23","evidenceIds":["e4","e5"],"note":"Entry into force of the Brussels waste decree of 1 December 2016 (Brudalex): Art. 5.7 § 1 says ten days after publication (13 January 2017), and Justel shows 23 January 2017. Art. 2.4.5 § 1: The quoted text carries no amendment marker in the archived consolidation, so it is read as original text. The effect of Regulation (EU) 2023/1542 on batteries is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-66102ec2-5c14-44fd-a603-0e8ba7133d3a","evidenceIds":["e1"],"note":"Atomic successor: treatment, disposal and acid removal of waste batteries (art. 2.4.5 § 1)."}]}
```

## lk-e2931d9f-220b-4ee2-8410-2bdfc2a0b902

- inputSha256: `bd12fbf1b3ef8fb8ba5642b1a8bd568a625babb403905f6698d3245bb17b2135`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-582efe46fc005c0d30e5ae21 (context), brussels-brudalex-2016/p-b2e7bf6ce6861c880672ded8 (cited), brussels-brudalex-2016/p-a016ae5210d6f3a8a55b2e6e (context), brussels-brudalex-2016/p-09ba135e98446bd488384955 (context), brussels-brudalex-2016/p-4dfcdd07287c93158e825a6c (cited), brussels-brudalex-2016/p-e7ba63b6da01b9ecd1bc4f86 (context), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e2931d9f-220b-4ee2-8410-2bdfc2a0b902","kind":"obligation","title":"Brudalex art. 2.4.24 § 5 (waste oils): waste oils from professional activities are collected by the professional users entrusting them to licensed collectors, licensed collection installations or licensed treatment undertakings","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-b2e7bf6ce6861c880672ded8","quote":"§ 5. De inzameling van afgewerkte oliën uit beroepsactiviteiten gebeurt door dat de beroepsgebruikers deze toevertrouwen aan vergunde inzamelaars, vergunde inzamelinstallaties of vergunde verwerkingsbedrijven."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-b2e7bf6ce6861c880672ded8","quote":"§ 2. In afwijking van artikel 2.2.3 van deze titel zijn de kleinhandelaars in nieuwe oliën die op een zichtbare plaats in al hun verkooppunten duidelijk leesbare informatie verstrekken over de door de producenten ingerichte inzamelpunten, niet verplicht om de huishoudelijke afgewerkte oliën die hen door een consument worden teruggebracht, te aanvaarden."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-4dfcdd07287c93158e825a6c","quote":"Inwerkingtreding : 23 januari 2017"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"§ 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad."}],"actor":{"text":"Professional users of oils in the Brussels-Capital Region, such as a construction company servicing its machines and vehicles.","evidenceIds":["e1"]},"action":{"text":"Entrust waste oils from their professional activities to licensed collectors, licensed collection installations or licensed treatment undertakings.","evidenceIds":["e1"]},"exceptions":[{"text":"Retailers of new oils that display clearly legible information on the producers' collection points need not accept household waste oils returned by consumers (a household rule, not a route for professional oils).","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Art. 2.4.24 is shown without amendment markers; whether in force on 9 December 2026 was not verified.","The waste-oil section of Brudalex (arts. 2.4.22 to 2.4.29, same archived source) has no definition of waste oils; art. 2.4.22 defines only the collection and regeneration percentages and art. 2.4.23 applies extended producer responsibility to household and non-household waste oils. Producers' take-back, collection-rate (90%) and regeneration (85%) targets in arts. 2.4.24, 2.4.28 and 2.4.29 bind producers, not users. Under art. 2.4.26 § 2 the producer reimburses non-household users a flat rate for any take-back costs, and under art. 2.4.27 a treatment contribution limited to the extra cost may be asked from a professional user whose waste oils are mixed with solvents, cleaning products, antifreeze, PCB/PCT, fuels or other substances; neither is quoted here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-23","evidenceIds":["e3","e4"],"note":"Entry into force of the Brussels waste decree of 1 December 2016 (Brudalex): Art. 5.7 § 1 says ten days after publication (13 January 2017), and Justel shows 23 January 2017. Art. 2.4.24 §§ 2 and 5: The quoted text carries no amendment marker in the archived consolidation, so it is read as original text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-eda75a99-6e52-4f3a-9940-1963623c0596

- inputSha256: `2ad13ee0ec2907aa73f8b93db0ca6b43b2cfd08fbe1792f2bd40ca322b61108f`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-f6480217b69e525573532d8a (context), brussels-brudalex-2016/p-7747ef2999515141f34a33d4 (cited), brussels-brudalex-2016/p-05e60dcd546793525364c452 (cited), brussels-brudalex-2016/p-27769583c369bfd3b3db73b0 (cited), brussels-brudalex-2016/p-c5a30fa26404ddbd51dc4df9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eda75a99-6e52-4f3a-9940-1963623c0596","kind":"exception","title":"Brudalex arts. 3.5.15-3.5.17 (installations collecting waste as an accessory activity, version of 23 June 2022): an installation collecting, as a side activity, waste from several operating sites of the same person (same enterprise number, with a list of the sites kept), from persons on the same business park (non-hazardous waste, list kept) or from other holders (same kind and sector, at most 500 kg per delivery, list kept), and retailers' take-back points, is exempt from the authorisation as waste collection installation, without prejudice to the authorisation for the waste store; sections 1 and 2 of the chapter do not apply to it, and waste collected there may not be carried on to another such installation","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-7747ef2999515141f34a33d4","quote":"Art. 3.5.15.[1 De bepalingen van huidige afdeling zijn enkel van toepassing op de hieronder vermelde inrichtingen gelegen in het Brussels Hoofdstedelijk Gewest die het inzamelen van afvalstoffen als nevenactiviteit uitoefenen:\n1° De inzamelinrichting van afvalstoffen afkomstig van verschillende uitbatingszetels van eenzelfde natuurlijke of rechtspersoon, onder de volgende voorwaarden:\n1. de inrichting en de verschillende uitbatingszetels beschikken over één en hetzelfde ondernemingsnummer;\n2. een lijst wordt bijgehouden van de uitbatingszetels waarvan afvalstoffen ingezameld worden."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-7747ef2999515141f34a33d4","quote":"3° De inzamelinrichting van afvalstoffen afkomstig van verschillende natuurlijke en rechtspersonen die gevestigd zijn op hetzelfde bedrijventerrein, onder de volgende voorwaarden:\n1. de afvalstoffen zijn geen gevaarlijke afvalstoffen of zijn dierlijke bijproducten bepaald in artikel 4.5.1. § 3;\n2. een lijst wordt bijgehouden van de natuurlijke of rechtspersonen waarvan afvalstoffen ingezameld worden.\n4° De inzamelinrichting van afvalstoffen afkomstig van andere afvalstoffenhouders, onder de volgende voorwaarden:\n1. de ingezamelde afvalstoffen zijn van dezelfde soort en afkomstig van eenzelfde sector als degene van de inrichting of de ingezamelde afvalstoffen zijn de dierenkadavers bepaald in artikel 4.5.1. § 3;\n2. de hoeveelheid ingezamelde afvalstoffen bedraagt per afgifte maximaal 500 kg;\n3. een lijst wordt bijgehouden van de natuurlijke of rechtspersonen waarvan afvalstoffen ingezameld worden."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-05e60dcd546793525364c452","quote":"Art. 3.5.16. § 1. Onverminderd de verplichting een toelating te verkrijgen voor de opslagplaats van afvalstoffen, is de inrichting vallend onder deze afdeling vrijgesteld van de verplichting tot het verkrijgen van een toelating als een inrichting voor het inzamelen van afvalstoffen.\n§ 2. Deze inrichting is niet onderworpen aan de bepalingen van afdelingen 1 en 2 van dit hoofdstuk."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-27769583c369bfd3b3db73b0","quote":"Art. 3.5.17. De afvalstoffen ingezameld in een inrichting zoals bedoeld in deze afdeling mogen niet worden vervoerd naar een andere inrichting vallend onder deze afdeling."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-7747ef2999515141f34a33d4","quote":"(1)<BESL 2022-06-23/14, art. 1.27, 005; Inwerkingtreding : 08-08-2022>"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-7747ef2999515141f34a33d4","quote":"5° De exploitatiezetel van de kleinhandelaar waar afvalstoffen in het kader van de uitgebreide producentenverantwoordelijkheid, volgens titel II worden teruggenomen. De afvalstoffen worden rechtstreeks aangebracht door de consument.\n6° De exploitatiezetel van de kleinhandelaar waar afvalstoffen worden teruggenomen buiten het kader van de uitgebreide producentenverantwoordelijkheid. De afvalstoffen zijn van gelijke aard als de verkochte producten en worden rechtstreeks aangebracht door de consument ]1."}],"actor":{"text":"Operator of an installation in the Brussels-Capital Region that collects waste as a side activity, for example a contractor's depot that gathers waste from its own sites.","evidenceIds":["e1"]},"action":{"text":"Is exempt from the authorisation as a waste collection installation and from sections 1 and 2 of chapter 5 of title III, but still needs the authorisation for the waste store, and may not pass the collected waste on to another such installation.","evidenceIds":["e3","e4"]},"conditions":[{"text":"1°: waste from several operating sites of the same natural or legal person; the installation and those sites have one and the same enterprise number, and a list of the sites is kept.","evidenceIds":["e1"]},{"text":"3°: waste from several persons established on the same business park, not hazardous (or the animal by-products of art. 4.5.1 § 3), list of persons kept; 4°: waste from other holders, of the same kind and sector as the installation's own (or the animal carcasses of art. 4.5.1 § 3), at most 500 kg per delivery, list kept.","evidenceIds":["e2"]},{"text":"5° and 6°: the retailer's operating site where waste is taken back under extended producer responsibility (title II), or outside it when the waste is of the same nature as the products sold; in both cases brought directly by the consumer.","evidenceIds":["e6"]}],"timing":[{"text":"Art. 3.5.15 wording of the decree of 23 June 2022, in force on 8 August 2022.","evidenceIds":["e5"]}],"quantities":[{"text":"At most 500 kg per delivery for collection from other holders (4°).","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Whether this wording is in force on 9 December 2026 was not verified.","Whether a contractor's 'operating sites' (uitbatingszetels) include temporary building sites, rather than fixed establishments registered under the enterprise number, is not settled by the text; this proposition does not decide it.","Linked rules: delivery to a 1° facility needs no traceability document (art. 1.6 § 2) and a producer carrying its own waste to such a facility need not register as carrier (art. 3.1.1); the storage authorisation (classified-installation rubrics 45 and 47) still applies.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-08-08","evidenceIds":["e5"],"note":"Start of the present wording of Art. 3.5.15 of the Brussels waste decree of 1 December 2016 (Brudalex), changed by the Decree of 23 June 2022 with effect from 8 August 2022. An earlier wording applied before. Arts. 3.5.16 and 3.5.17 carry no marker and are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fac9422e-259a-446c-af98-69a7b11d1f73

- inputSha256: `68e52f54999d2720ea39c157be62fcd07b7345ad2bbc66ef77d30a181fe224fc`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-3f280159fd7fe29e7918fafd (context), brussels-air-climate-energy-code-2013/p-6cd7c4fe494b046fb665204e (cited), brussels-air-climate-energy-code-2013/p-7777280b50433a5dd41eb87e (context), brussels-lez-postponement-ordinance-2024-10-17/p-877546c31862994a74bdc3ec (context), brussels-lez-postponement-ordinance-2024-10-17/p-499b552dfe31a0d2e8662ddf (cited), brussels-lez-postponement-ordinance-2024-10-17/p-9d255a26f8fabfe444bfeeb7 (cited), brussels-lez-postponement-ordinance-2024-10-17/p-55525d5a8dae4508ffb033e6 (context), constitutional-court-2025-174/p-2958b4db38b046a869fd0928 (context), constitutional-court-2025-174/p-e6ab5d3f1932a75eddede661 (cited), constitutional-court-2025-174/p-f8b0173257b0f9dd44e7abae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fac9422e-259a-446c-af98-69a7b11d1f73","kind":"definition","title":"COBRACE art. 3.2.16, §§ 1, 2 and 5: the Brussels Government sets permanent low-emission zones, restricts access by the pollutant emissions of the vehicle, can define derogations and can introduce paid temporary access","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"De Regering bepaalt één of meerdere lage-emissiezones op het grondgebied van het Brussels Hoofdstedelijk Gewest die permanent van toepassing is (zijn) om de luchtkwaliteit te verbeteren."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"De beperking van het toegangsrecht van voertuigen tot de lage-emissiezone(s) wordt verbonden aan de emissies van luchtverontreinigende stoffen van het gemotoriseerde voertuig, zoals [2 , onder voorbehoud van de toepassing van paragraaf 6,]2 bepaald door de Regering."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"De Regering kan voorts afwijkingen definiëren op de beperking van het toegangsrecht tot de lage-emissiezone(s) in functie van de aard, het type, het gebruik van het betreffende motorvoertuig, socio-economische criteria, evenals in geval van uitzonderlijke situaties welke beperkt zijn in de tijd."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"De Regering kan een systeem van tijdelijke toegang tot de lage-emissiezone(s) tegen betaling invoeren."},{"id":"e5","sourceId":"brussels-lez-postponement-ordinance-2024-10-17","passageId":"p-499b552dfe31a0d2e8662ddf","quote":"1° in paragraaf 2, eerste lid, worden de woorden \", onder voorbehoud van de toepassing van paragraaf 6,\" ingevoegd"},{"id":"e6","sourceId":"brussels-lez-postponement-ordinance-2024-10-17","passageId":"p-499b552dfe31a0d2e8662ddf","quote":"2° het artikel wordt aangevuld met een paragraaf 6, luidende:"},{"id":"e7","sourceId":"brussels-lez-postponement-ordinance-2024-10-17","passageId":"p-9d255a26f8fabfe444bfeeb7","quote":"Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"(3)<ORD 2025-03-21/05, art. 2, 018; Inwerkingtreding : 01-01-2025>"},{"id":"e9","sourceId":"constitutional-court-2025-174","passageId":"p-e6ab5d3f1932a75eddede661","quote":"vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025"}],"actor":{"text":"The Brussels Government.","evidenceIds":["e1"]},"action":{"text":"Sets one or more permanent low-emission zones in the Brussels-Capital Region to improve air quality, and sets how access is restricted by the pollutant emissions of the motor vehicle, subject to the application of § 6.","evidenceIds":["e1","e2"]},"conditions":[{"text":"§ 2 makes the emission restriction subject to § 6. The ordinance of 17 October 2024 added that reservation and a first § 6, in force 1 January 2025; the ordinance of 21 March 2025 gave § 6 another wording. The Constitutional Court annulled the ordinance of 21 March 2025 (ruling 174/2025 of 11 December 2025). What § 6 says since that annulment is UNKNOWN from the archived sources: no consolidated text after the ruling is archived. § 6 is not presented here as a right of access.","evidenceIds":["e2","e5","e6","e7","e8","e9"]}],"exceptions":[{"text":"The Government can define derogations by the nature, type or use of the vehicle, by socio-economic criteria, and for exceptional situations limited in time.","evidenceIds":["e3"]},{"text":"It can introduce a system of temporary access against payment.","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 3.2.16 §§ 1-3 and 5; this copy predates ruling 174/2025 and still prints § 6 in the annulled wording. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The access criteria, the day pass and the derogations are in arts. 5 to 8 of the Government decree of 25 January 2018 (archived consolidated text brussels-lez-decree-2018-consolidated-2026-11). They are not restated here.","The annulled wording of § 6 is recorded in lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194 and the ruling in lk-33a546b7-bec6-41cf-934f-40b783a71a78.","The duty to register vehicles is recorded in lk-718fea07-0cac-4ef0-92d0-582f1ce95273.","Split on 24 December 2026 from lk-5816b11a-212f-4dc1-9fce-b03d1ef44059; this record states only the government's powers to set and shape the zones.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e7","e5"],"note":"Latest start among the quoted parts of Art. 3.2.16 of the Brussels Code of Air, Climate and Energy Management: the words 'subject to § 6' in § 2, added by the Ordinance of 17 October 2024 (Arts. 2 and 3) from 1 January 2025. The powers in §§ 1, 2 and 5 themselves apply from 1 January 2018. § 6 itself admitted vehicles only until 31 December 2026; its text after Constitutional Court ruling 174/2025 is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-5816b11a-212f-4dc1-9fce-b03d1ef44059","evidenceIds":["e1"],"note":"Atomic successor: the government's powers to set and shape the zones."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-air-climate-energy-code-2013 p-643eb5bce24d78685895a834 (context by lk-03a78cf4-b271-424c-9683-49618fb10038, lk-4db33a7a-d5a4-4bad-a755-662f9d092140)

```text
Art. 2.2.12.[1 De toekomstige houder of overnemer van het recht op de EPB-eenheid, die het voorwerp uitmaakt van een vastgoedtransactie zoals bedoeld in artikel 2.2.13, § 1, waarvoor een EPB-voorstel bij de aanvraag van een stedenbouwkundige vergunning werd gevoegd, verwerft de hoedanigheid van aangever en dient de EPB-aangifte in wanneer aan de volgende drie voorwaarden is voldaan:
1° de akte van de vastgoedtransactie bepaalt dat de toekomstige houder of de overnemer van het recht op de EPB-eenheid die het voorwerp uitmaakt van een vastgoedtransactie, zoals bedoeld in artikel 2.2.13, § 1, de aangever is;
2° een tussentijds verslag van minder dan één jaar:
a) wordt opgesteld door de EPB-deskundige of de architect;
b) is gekoppeld aan de akte van de vastgoedtransactie;
c) wordt ondertekend met de bijhorende bewijsstukken en het rekenbestand door de partijen bij de akte van de vastgoedtransactie;
d) omvat alle maatregelen die zijn uitgevoerd of moeten worden uitgevoerd om aan de EPB-eisen te voldoen en de berekening van de naleving van de EPB-eisen; en
e) geeft aan wie verantwoordelijk is voor de uitvoering van de verschillende maatregelen;
3° de persoon die voor eigen rekening, of als tussenpersoon de in artikel 2.2.13, § 1, bedoelde vastgoedtransactie verricht, verstrekt aan de toekomstige houder of overnemer van het recht op de EPB-eenheid de nodige informatie over de werkzaamheden die de titularis van het recht op de EPB-eenheid heeft uitgevoerd of die voor zijn rekening werden uitgevoerd met het oog op het opstellen van de EPB-aangifte.]1
----------
(1)<ORD 2024-03-07/16, art. 37, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 2. [1 - Algemene bepalingen]1
----------
(1)<ORD 2024-03-07/16, art. 38, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-4a4204438725e90e66907948 (cited by lk-03a78cf4-b271-424c-9683-49618fb10038)

```text
Art. 2.2.13.[1 § 1. Elke persoon die, voor eigen rekening of als tussenpersoon, wenst over te gaan tot een vastgoedtransactie van EPB-eenheden, met inbegrip van de gedeeltelijke verkoop, de verhuring, de overdracht en de verlenging van een huurcontract, het afsluiten van een onroerend leasingovereenkomst, de overdracht van een zakelijk recht of de vestiging van een zakelijk recht onder levenden onder bezwarende titel, met uitzondering van onteigeningen, verdeling of met verdeling gelijkgestelde akte, erfdienstbaarheden, hypotheekvestiging en huwelijkscontracten en de wijzigingen ervan:
1° duidt in de bekendmaking hiervan ondubbelzinnig de informatie betreffende de energieprestatie van het goed aan zoals nader bepaald door de Regering;
2° bezorgt op elk verzoek gratis een kopie van het EPB-certificaat en/of van het tussentijdse verslag bedoeld in paragraaf 2 en in voorkomend geval het samenvattende rapport zoals bedoeld in artikel 2.2.4/3, § 2;
3° verzekert er zich van dat de informatie over het EPB-certificaat of het tussentijdse verslag en in voorkomend geval het samenvattende rapport in de akte van de vastgoedtransactie wordt opgenomen.
Indien de onroerendgoedtransactie valt onder het toepassingsgebied van artikel 3.94 van het Burgerlijk Wetboek, voegt de syndicus het samenvattend rapport toe aan de verzending van de inlichtingen en de documenten bedoeld in artikel 3.94, § 1, van het Burgerlijk Wetboek.
§ 2. Om aan de in paragraaf 1 bedoelde verplichtingen te kunnen voldoen, beschikt de houder of de overdrager van de rechten op de EPB-eenheid over een geldig EPB-certificaat bij de ondertekening van de akte tussen de partijen.
Indien de transactie betrekking heeft op een nieuwe, met nieuw gelijkgestelde of zwaar gerenoveerde EPB-eenheid en plaatsvindt vooraleer het in artikel 2.2.11, § 3, bedoelde EPB-certificaat beschikbaar is, wordt het tussentijdse verslag opgesteld krachtens artikel 2.2.12, voldoende geacht.
§ 3. De Regering kan de uitvoeringsmodaliteiten van de vorige paragrafen nader bepalen, meer bepaald de inhoud van de informatie betreffende het EPB-certificaat opgenomen in de akte van de vastgoedtransactie.]1
----------
(1)<ORD 2024-03-07/16, art. 39, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 3.
<Opgeheven bij ORD 2024-03-07/16, art. 40, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-031f6ebc06af6d04962d24bb (context by lk-03a78cf4-b271-424c-9683-49618fb10038)

```text
Art. 2.2.14.
<Opgeheven bij ORD 2024-03-07/16, art. 40, 017; Inwerkingtreding : 01-04-2024>
Afdeling 5. - EPB-eisen van de technische installaties
```

### brussels-air-climate-energy-code-2013 p-785aa806d78647066b41ea03 (context by lk-1912c637-a43f-4f8c-a1db-d0df97d50ed9)

```text
Art. 2.2.4/5. TOEKOMSTIG RECHT.
[1 § 1. Energiebesparende werkzaamheden worden uitgevoerd opdat de EPB-eenheid voldoet aan de EPB-eisen bedoeld in artikel 2.2.3, § 2, op basis van de indicatoren van het geldige EPB-certificaat.
§ 2. De naleving van de in paragraaf 1 bedoelde verplichting valt onder de verantwoordelijkheid van:
1° de titularis(sen) van een zakelijk recht op de EPB-eenheid; en;
2° de vereniging van de mede-eigenaars wanneer het samenvattend rapport bedoeld in artikel 2.2.4/3, § 2, 3° elementen in de gemeenschappelijke delen heeft geïdentificeerd die de energieprestatie kunnen beïnvloeden.
Wanneer niet aan de EPB-eisen bedoeld in artikel 2.2.3, § 2, is voldaan, wordt de vereniging van de mede-eigenaars geacht haar verplichting niet te zijn nagekomen. Ze kan dit vermoeden omkeren door aan te tonen dat zij de nodige zorgvuldigheid heeft betracht en dat zij geen enkele fout heeft begaan.
Voor de in het eerste lid, 1°, beoogde personen, indien overeenkomstig deze paragraaf, meerdere personen door deze verplichting zijn gebonden, is hun aansprakelijkheid hoofdelijk.
Indien de vereniging van mede-eigenaars geen rechtspersoonlijkheid heeft, rust deze verplichting hoofdelijk op alle mede-eigenaars.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 25, 017; Inwerkingtreding : onbepaald >
Onderafdeling 2. [1 - Procedure bij aanvraag van een stedenbouwkundige vergunning]1
----------
(1)<ORD 2024-03-07/16, art. 26, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-e5c809c6897ac241ae68d82d (cited by lk-1912c637-a43f-4f8c-a1db-d0df97d50ed9)

```text
Art. 2.2.5.§ 1. Bij elke aanvraag [3 van een stedenbouwkundige vergunning]3 met betrekking tot een nieuwe, [3 , met nieuw gelijkgestelde]3 zwaar gerenoveerde of eenvoudig gerenoveerde EPB-eenheid, moet een EPB-voorstel [3 en het rekenbestand]3 worden gevoegd. [3 ...]3.
§ 2. Het EPB-voorstel wordt opgemaakt door :
1° de EPB-adviseur voor de nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden;
2° de architect of de EPB-adviseur als hij door de aangever aangewezen wordt, voor de eenvoudig gerenoveerde EPB-eenheden;
3° de aangever voor de eenvoudig gerenoveerde EPB-eenheden waarvan de [4 aanvraag van een stedenbouwkundige vergunning]4 vrijgesteld is van de tussenkomst van een architect.
§ 3. In afwijking van de vorige paragraaf, maakt de EPB-adviseur het EPB-voorstel voor de eenvoudig gerenoveerde EPB-eenheid op ingeval een eenvoudig gerenoveerde EPB-eenheid zich in [1 dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4]1 bevindt als een nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheid [1 ...]1.
§ 4. Op vraag van de EPB-adviseur of van de architect, verstrekt [2 Leefmilieu Brussel]2 een advies over de keuze van de kwalificatie van de bestemming en de aard van de werken die aan de EPB-eenheid gegeven worden.
§ 5. Indien uit het EPB-voorstel blijkt dat de [3 EPB-eenheden waarvoor een stedenbouwkundige vergunning wordt aangevraagd, onderworpen zijn aan de EPB-eisen bedoeld in artikel 2.2.3, § 1]3, informeert de vergunningverlenende overheid [2 Leefmilieu Brussel]2 over de aard van de werken in de [4 aanvraag van een stedenbouwkundige vergunning]4.
[3 § 6. De Regering specificeert de inhoud van het EPB-voorstel. Ze kan de inhoud van het EPB-voorstel aanpassen volgens het belang van de werkzaamheden, de omvang en de bestemming van de EPB-eenheid.]3
----------
(1)<ORD 2018-07-23/10, art. 7, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 27, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
Art. 2_2.5.TOEKOMSTIG_RECHT.
§ 1. Bij elke aanvraag [3 van een stedenbouwkundige vergunning]3 met betrekking tot een nieuwe, [3 , met nieuw gelijkgestelde]3 zwaar gerenoveerde of eenvoudig gerenoveerde EPB-eenheid, moet een EPB-voorstel [3 en het rekenbestand]3 worden gevoegd. [3 ...]3.
§ 2. Het EPB-voorstel wordt opgemaakt door :
1° de [5 EPB-deskundige]5 voor de nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden;
2° de architect of de [5 EPB-deskundige]5 als hij door de aangever aangewezen wordt, voor de eenvoudig gerenoveerde EPB-eenheden;
3° de aangever voor de eenvoudig gerenoveerde EPB-eenheden waarvan de [4 aanvraag van een stedenbouwkundige vergunning]4 vrijgesteld is van de tussenkomst van een architect.
```

### brussels-air-climate-energy-code-2013 p-ac39b592d8d45d118e409d36 (cited by lk-1912c637-a43f-4f8c-a1db-d0df97d50ed9)

```text
§ 3. In afwijking van de vorige paragraaf, maakt de [5 EPB-deskundige]5 het EPB-voorstel voor de eenvoudig gerenoveerde EPB-eenheid op ingeval een eenvoudig gerenoveerde EPB-eenheid zich in [1 dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4]1 bevindt als een nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheid [1 ...]1.
§ 4. Op vraag van de [5 EPB-deskundige]5 of van de architect, verstrekt [2 Leefmilieu Brussel]2 een advies over de keuze van de kwalificatie van de bestemming en de aard van de werken die aan de EPB-eenheid gegeven worden.
§ 5. Indien uit het EPB-voorstel blijkt dat de [3 EPB-eenheden waarvoor een stedenbouwkundige vergunning wordt aangevraagd, onderworpen zijn aan de EPB-eisen bedoeld in artikel 2.2.3, § 1]3, informeert de vergunningverlenende overheid [2 Leefmilieu Brussel]2 over de aard van de werken in de [4 aanvraag van een stedenbouwkundige vergunning]4.
[3 § 6. De Regering specificeert de inhoud van het EPB-voorstel. Ze kan de inhoud van het EPB-voorstel aanpassen volgens het belang van de werkzaamheden, de omvang en de bestemming van de EPB-eenheid.]3
----------
(1)<ORD 2018-07-23/10, art. 7, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 27, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-0535a6b225d16a5b4ca866d0 (context by lk-1912c637-a43f-4f8c-a1db-d0df97d50ed9, lk-bea1a633-0cf2-4fd2-9b86-8632dbb90247)

```text
Art. 2.2.6.
<Opgeheven bij ORD 2024-03-07/16, art. 28, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-brudalex-2016 p-9c52a37bce94901285631853 (context by lk-2d31bc4a-4496-4e71-836c-86cfe6f66282, lk-3b7ce4ab-0bc8-4279-90f5-386afac3e062)

```text
[2 § 6. Het traceerbaarheidsdocument van gerecycleerde granulaten wordt ingevuld en ondertekend, vóór het vervoer aanvangt, door de producent van de gerecycleerde granulaten.
Hij is verantwoordelijk voor het aanmelden van het document in het digitaal platform van de geregistreerde beheerorganisatie waarbij hij is aangesloten.
Het document wordt overhandigd aan de vervoerder.]2
----------
(1)<BESL 2022-06-23/14, art. 1.5, 005; Inwerkingtreding : 08-08-2022>
(2)<BESL 2024-10-24/16, art. 1.4, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-9855cc938a84708e66073f74 (cited by lk-2d31bc4a-4496-4e71-836c-86cfe6f66282, lk-3b7ce4ab-0bc8-4279-90f5-386afac3e062)

```text
Art. 1.6.Traceerbaarheid bij overdracht
§ 1. Uitgezonderd de gevallen voorzien in paragrafen 2 en 3, wordt elke afgifte van afvalstoffen aangetoond door een traceerbaarheidsdocument, ondertekend door de persoon die de afvalstoffen aanvaardt.
§ 2. [1 § 2. De afgifte van afvalstoffen aan een inrichting zoals bepaald in artikel 3.5.15, 1° door de afvalstoffenhouder kan gebeuren zonder een traceerbaarheidsdocument.]1
§ 3. [1 § 3. In volgende gevallen kan de afgifte van afvalstoffen gebeuren door, minstens jaarlijks een traceerbaarheidsdocument te bezorgen aan de afvalstoffenhouder:
1. de afgifte van niet gevaarlijke niet huishoudelijke afvalstoffen, met uitzondering van dierlijke bijproducten bedoeld door de Verordening (EG) nr. 1069/2009, ingezameld bij de eerste afvalproducent;
2. de afgifte van afvalstoffen aan een inrichting zoals bepaald in punt 3° van artikel 3.5.15;
3. in afwijking van punt 1, de afgifte van keukenafval en etensresten van categorie 3 ingezameld bij de eerste afvalproducent]1.
§ 4. De afvalstoffenproducent die afvalstoffen produceert in het kader van zijn professionele activiteit aan een installatie of op de site van een derde geeft een traceerbaarheidsdocument af aan de eigenaar en/of beheerder van de installatie of site waar de afvalstoffen worden geproduceerd, indien hij de verantwoordelijkheid neemt voor het verwijderen van de afvalstoffen.
----------
(1)<BESL 2022-06-23/14, art. 1.6, 005; Inwerkingtreding : 08-08-2022>
Afdeling 2. [1 Register en rapport van afvalstoffen en materialen]1
----------
(1)<BESL 2024-10-24/16, art. 1.5, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-4aee311ab360c9ed2c1f83c9 (context by lk-2d31bc4a-4496-4e71-836c-86cfe6f66282, lk-3b7ce4ab-0bc8-4279-90f5-386afac3e062)

```text
Art. 1.7.Afvalstoffenregister
§ 1. Het afvalstoffenregister wordt bijgehouden door:
1. de afvalstoffenhouder van ander dan huishoudelijk afval voor de afvalstoffen die hij produceert of bezit;
2. de vervoerder van afvalstoffen voor de afvalstoffen die hij vervoert;
3. de inzamelaar, handelaar en makelaar voor de afvalstoffen die hij inzamelt, verhandelt of makelt;
4. de uitbater van een inzamel- of verwerkingsinrichting voor de afvalstoffen die hij inzamelt en/of verwerkt. Hij houdt eveneens een afvalstoffenregister bij als afvalstoffenhouder,
[2 5. de producent van gerecycleerde granulaten;
6. de eindgebruiker van gerecycleerde granulaten en gronden]2.
§ 2. Het afvalstoffenregister bevat, in voorkomend geval:
1. de traceerbaarheidsdocumenten, en
2. indien de afvalstoffenproducent zijn afvalstoffen zelf verwerkt, informatie over de hoeveelheid, de omschrijving en de code van de afvalstoffenlijst, en
3. het bewijs van het beheer van ander dan huishoudelijk afval zoals vermeld in artikel 23 paragraaf 4 van de ordonnantie afvalstoffen [2 , en]2
[2 4. de documenten die de productie, het beheer en het gebruik van gerecycleerde granulaten met een beoogd gebruik niet in of op de bodem aantoont, en
5. de documenten die de productie, het beheer en het gebruik van gronden en gerecycleerde granulaten met een beoogd gebruik in of op de bodem aantoont.]2
§ 3. Het [2 afvalstoffen- en materialenregister]2 ligt ter inzage op de uitbatingszetel en voor binnenschippers op het schip. Deze bepaling geldt niet voor de uitbater van de uitbatingszetel voor zijn afvalstoffen die hij overbrengt naar een inrichting zoals omschreven in punten 1° en 3° van artikel 3.5.15.
§ 4. Het [2 afvalstoffen- en materialenregister]2 wordt op eenvoudig verzoek aan de overheden die belast zijn met het toezicht voorgelegd.
§ 5. De persoon zoals omschreven [2 in punten 1 tot 3 en 5 en 6]2 van paragraaf 1 voegt op regelmatige wijze de bewijsdocumenten toe aan het [2 afvalstoffen- en materialenregister]2. De uitbater van een inzamel- of verwerkingsinrichting voegt dagelijks de bewijsstukken toe.
[1 § 6. De beheerder van de afvalstoffen controleert de gegevens op de traceerbaarheidsdocumenten.
In geval van dierlijke bijproducten bedoeld door de Verordening (EG) nr. 1069/2009 brengt de afvalstoffenhouder Leefmilieu Brussel schriftelijk op de hoogte als op de traceerbaarheidsdocumenten de vermeldingen ontbreken die de afvalstoffen beschrijven en die bewijzen dat de afvalstoffen gehanteerd, verzameld, verwerkt of gebruikt zijn.]1
----------
```

### brussels-brudalex-2016 p-09ba135e98446bd488384955 (context by lk-3b7ce4ab-0bc8-4279-90f5-386afac3e062, lk-4421df67-6388-4c90-95e2-cfb3adb380be, lk-51093f40-687c-4f16-88f8-18d92426e728, lk-d90dd894-fefb-408b-a6da-1ebada24907f, lk-e2931d9f-220b-4ee2-8410-2bdfc2a0b902)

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
Dossiernummer : 2016120133
Naar boven
Naar boven
```

### brussels-brudalex-2016 p-4dfcdd07287c93158e825a6c (cited by lk-3b7ce4ab-0bc8-4279-90f5-386afac3e062, lk-4421df67-6388-4c90-95e2-cfb3adb380be, lk-51093f40-687c-4f16-88f8-18d92426e728, lk-d90dd894-fefb-408b-a6da-1ebada24907f, lk-e2931d9f-220b-4ee2-8410-2bdfc2a0b902)

```text
Titel
2016031801
1 DECEMBER 2016. - Besluit van de Regering van het Brussels Hoofdstedelijk Gewest betreffende het beheer van afvalstoffen(NOTA : Raadpleging van vroegere versies vanaf 13-01-2017 en tekstbijwerking tot 13-02-2025)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 13 januari 2017
Nummer: 2016031801
bladzijde: 1806
Dossiernummer: 2016-12-01/33
Inwerkingtreding : 23 januari 2017
Deze tekst heeft de volgende teksten gewijzigd:
1991031297 1991031298 1991031302 1994031479 1994031480 2002031210 2002031400 2005031186 2012031589 2012031590 1997031061 2003031060 1999031285 2010031002 2004031194 1999031224
5 gearchiveerde versies
13 uitvoeringbesluiten
```

### brussels-brudalex-2016 p-e7ba63b6da01b9ecd1bc4f86 (context by lk-3b7ce4ab-0bc8-4279-90f5-386afac3e062, lk-4421df67-6388-4c90-95e2-cfb3adb380be, lk-51093f40-687c-4f16-88f8-18d92426e728, lk-d90dd894-fefb-408b-a6da-1ebada24907f, lk-e2931d9f-220b-4ee2-8410-2bdfc2a0b902)

```text
Inhoudstafel
TITEL I. - Algemene bepalingen
HOOFDSTUK 1. - Definities en toepassingsgebied
```

### brussels-brudalex-2016 p-59896b1a2d4b984ec4b76cdc (context by lk-3b7ce4ab-0bc8-4279-90f5-386afac3e062, lk-4421df67-6388-4c90-95e2-cfb3adb380be, lk-51093f40-687c-4f16-88f8-18d92426e728, lk-d90dd894-fefb-408b-a6da-1ebada24907f, lk-e2931d9f-220b-4ee2-8410-2bdfc2a0b902)

```text
Art. 5.6. Het besluit van de Brusselse Hoofdstedelijke Regering van 30 januari 1997 betreffende het afvalregister wordt opgeheven op 1 januari 2018.
HOOFDSTUK 3. - Overgangs- en slotbepalingen
Afdeling 1. - Inwerkingtreding
```

### brussels-brudalex-2016 p-399537f03865a96254ff067e (cited by lk-3b7ce4ab-0bc8-4279-90f5-386afac3e062, lk-4421df67-6388-4c90-95e2-cfb3adb380be, lk-51093f40-687c-4f16-88f8-18d92426e728, lk-d90dd894-fefb-408b-a6da-1ebada24907f, lk-e2931d9f-220b-4ee2-8410-2bdfc2a0b902)

```text
Art. 5.7. § 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad.
§ 2. Artikel 1.8 treedt in werking op 1 januari 2018.
§ 3. Met uitzondering van artikel 4.2.3 dat inwerkingtreedt 10 dagen na publicatie van huidig besluit in het Belgisch Staatsblad, treedt titel IV, hoofdstuk II in op1 januari 2019.
```

### brussels-brudalex-2016 p-231e5160194f169022a34734 (context by lk-3b7ce4ab-0bc8-4279-90f5-386afac3e062, lk-4421df67-6388-4c90-95e2-cfb3adb380be, lk-51093f40-687c-4f16-88f8-18d92426e728, lk-d90dd894-fefb-408b-a6da-1ebada24907f, lk-e2931d9f-220b-4ee2-8410-2bdfc2a0b902)

```text
Art. 5.8. Huidige registraties en erkenningen
§ 1. De persoon die geregistreerd is als vervoerder van niet-gevaarlijke niet-huishoudelijke afvalstoffen volgens de bepalingen van het besluit van de Brusselse Hoofdstedelijke Regering van 21 juni 2012 betreffende de registratie van ophalers en vervoerders van niet-gevaarlijke niet-huishoudelijke afvalstoffen, wordt van rechtswege geregistreerd als vervoerder.
§ 2. De persoon die geregistreerd is als ophaler van niet-gevaarlijke niet-huishoudelijke afvalstoffen volgens de bepalingen van het besluit van de Brusselse Hoofdstedelijke Regering van 21 juni 2012 betreffende de registratie van ophalers en vervoerders van niet-gevaarlijke niet-huishoudelijke afvalstoffen, wordt van rechtswege geregistreerd als inzamelaar, handelaar of makelaar van niet gevaarlijke afvalstoffen.
§ 3. De houder van een erkenning die werd afgeleverd volgens de bepalingen van:
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van gevaarlijke afvalstoffen;
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van afvaloliën;
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van PCB's;
wordt van rechtswege erkend als inzamelaar, handelaar of makelaar van gevaarlijke afvalstoffen voor de duurtijd zoals bepaald in zijn huidige erkenningbesluit.
§ 4. De in paragraaf 1 en 2 bedoelde geregistreerde persoon en de houder van de erkenning bedoeld in paragraaf 3 oefenen hun activiteit uit conform aan huidig besluit, niettegenstaande tegenstrijdige bepalingen opgenomen in hun registratie of erkenning.
§ 5. De houder van de erkenning bekomen in het kader van het besluit van 3 juni 2004 van de Brusselse Hoofdstedelijke Regering betreffende de beheerders van afgedankte elektrische en elektronische apparatuur, stuurt het formulier van bijlage 9, volledig ingevuld, op aan het Instituut.
```

### brussels-air-climate-energy-code-2013 p-5bce9dee6506e5425770c6ca (context by lk-3be68494-db6f-409b-9a07-a5350f23ec74)

```text
(1)<ORD 2021-06-17/10, art. 17, 012; Inwerkingtreding : 05-07-2021>
```

### brussels-air-climate-energy-code-2013 p-483b83aea2c3bb683c206722 (cited by lk-3be68494-db6f-409b-9a07-a5350f23ec74)

```text
Art. 2.1.1.In de zin van onderhavig boek, verstaat men onder :
1° " [7 Energieprestatie]7 " : [7 de evaluatie van]7 de hoeveelheid energie die effectief wordt verbruikt of nodig geacht wordt om te voldoen aan de verschillende behoeften bij een standaard gebruik [7 ...]7, met onder andere verwarming, warm water, koelsysteem, ventilatie en verlichting. [7 Deze evaluatie wordt vertaald]7 in één of meer cijfermatige indicatoren die door berekening worden verkregen, [3 uitgevoerd volgens een van de in bijlage 2.1 gedefinieerde berekeningsmethodes]3;
2° " EPB-eenheid " : een verzameling van [1 lokalen in eenzelfde beschermd volume, ontworpen of gewijzigd om afzonderlijk gebruikt te worden]1 en dat beantwoordt aan de definitie van een bestemming vastgelegd door de Regering;
3° " Nieuw " : kwalificatie gegeven aan een EPB-eenheid die het voorwerp vormt van bouwwerkzaamheden waarvoor een stedenbouwkundige vergunning vereist is;
[7 3° /1 "Met nieuw gelijkgesteld": kwalificatie gegeven aan een EPB-eenheid als ze het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is:
a) als er constructiewerkzaamheden en/of afbraak- en heropbouwwerkzaamheden worden uitgevoerd op ten minste 75% van haar warmteverliesoppervlakte die de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag;
b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties.
Deze criteria kunnen nader bepaald worden door de Regering;]7
4° " Zwaar gerenoveerd " : [3 als een EPB-eenheid het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is, kwalificatie gegeven aan die EPB-eenheid :
a) als er werkzaamheden op ten minste 50 % van haar warmteverliesoppervlakte de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag ;
b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties ;
deze criteria kunnen nader bepaald worden door de Regering ;]3
5° " Eenvoudig gerenoveerd " : [3 als een EPB-eenheid het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is, kwalificatie gegeven aan die EPB-eenheid :
a) als er werkzaamheden op haar warmteverliesoppervlakte de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag ;
b) en als deze werkzaamheden niet onder de criteria voor de kwalificatie van zwaar gerenoveerd vallen ;]3
6° " EPB-eisen " : alle voorwaarden waaraan een EPB-eenheid en/of een technische installatie moet voldoen op het vlak van energieprestatie, thermische isolatie, binnenklimaat [7 , ventilatie, gebruikte energiedrager of aardopwarmingsvermogen]7;
[7 6° /1 "Aardopwarmingsvermogen" of "GWP": indicator voor de kwantificering van de potentiële bijdrage van een EPB-eenheid en/of een technische installatie aan de opwarming van de aarde gedurende hun gehele levenscyclus. Deze indicator wordt berekend volgens een in bijlage 2.1 gedefinieerde berekeningsmethode]7;
7° " Kostenoptimaal niveau " : het energieprestatieniveau dat gedurende de geraamde economische levensduur de laagste kosten met zich meebrengt, die worden bepaald aan de hand van de energiegerelateerde investeringskosten en, desgevallend de onderhouds- en bedrijfskosten (met inbegrip van energiekosten en -besparingen, de categorie van het desbetreffende gebouw, de opbrengst van de energieproductie) en verwijderingskosten. Het kostenoptimaal niveau ligt binnen het scala van prestatieniveaus waarvoor de berekende kosten-batenanalyse over de geraamde economische levensduur van een gebouw positief is;
8° " Zero energieverbruik " : geen of zeer laag energieverbruik, verkregen dankzij een hoge energie-efficiëntie en die in zeer aanzienlijke mate dient te worden geleverd uit hernieuwbare bronnen, met name de energie die [7 in situ]7 of dichtbij uit hernieuwbare bronnen wordt geproduceerd [2 ; het woord " dichtbij " kan door de Regering nader bepaald worden]2;
[7 8° /1 "Zero emissie": een zeer hoge energieprestatie, die geen of een zeer laag energieverbruik vereist, die geen enkel broeikasgasemissie uit fossiele brandstoffen in situ produceert en die geen of een zeer lage hoeveelheid operationele broeikasgasemissie produceert, zoals nader bepaald door de Regering;]7
```

### brussels-air-climate-energy-code-2013 p-3f1e6a806880c00e6b194740 (context by lk-3be68494-db6f-409b-9a07-a5350f23ec74)

```text
[7 8° /2 "Operationele broeikasgasemissie": broeikasgasemissie die samenhangt met het energieverbruik van de technische installaties tijdens het gebruik en de exploitatie van de EPB-eenheid;]7
9° " EPB-aangifte " : het document dat de [3 op werf uitgevoerde maatregelen, met het oog op de naleving van de EPB-eisen beschrijft,]3 en dat door berekening bepaalt of die eisen [3 al dan niet]3 nageleefd zijn;
10° " Aangever " : natuurlijke of rechtspersoon die ertoe gehouden is de EPB-eisen na te leven en in wiens naam en voor wiens rekening de bouwwerkzaamheden of de renovatie worden uitgevoerd;
11° " EPB-certificaat " : document dat de indicatoren voor de energieprestatie van een EPB-eenheid in numerieke, alfabetische en grafische vorm weergeeft;
12° " EPB-certificaat openbaar gebouw " : document dat de indicatoren voor de energieprestatie van alle EPB-eenheden die [7 toebehoren aan of gebruikt worden door één of meerdere overheden]7 in eenzelfde gebouw, in numerieke, alfabetische en grafische vorm weergeeft, en daarbij rekening houdt met het [7 gemeten]7 jaarlijkse verbruik;
13° [7 ...]7;
14° " Aanvrager " : natuurlijke of rechtspersoon, openbaar of privé, die een aanvraag [7 van een stedenbouwkundige vergunning, zoals bedoeld in artikel 98 van het BWRO,]7 indient;
15° " EPB-adviseur " : natuurlijke of rechtspersoon erkend om het EPB-voorstel, de kennisgeving van het begin van de werkzaamheden en de EPB-aangifte op te maken;
16° " Certificateur " : natuurlijke of rechtspersoon die erkend is om de EPB-certificaten en of EPB-certificaten openbaar gebouw uit te reiken;
17° [3 ...]3
18° "[8 EPB-controleur]8" : erkende natuurlijke persoon, [3 ...]3 [7 of rechtspersoon]7 belast met de controle van technische installaties;
19° " Kwaliteitswarmtekrachtkoppeling " : de gelijktijdige omzetting van primaire brandstoffen in mechanische of elektrische en thermische energie waarbij voldaan wordt aan de criteria vastgelegd conform artikel 16 van de ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk Gewest;
20° " Klimaatregelingssysteem " : een combinatie van alle noodzakelijke componenten om een vorm van luchtbehandeling te verzekeren in een gebouw, waardoor de temperatuur wordt gecontroleerd of kan worden verlaagd, eventueel in combinatie met een regeling van de verluchting, de vochtigheid en/of de zuiverheid van de lucht;
21° " Verwarmingssysteem " : combinatie van de noodzakelijke componenten om de lucht van een gebouw en/of het sanitaire warme water te verwarmen, met inbegrip van de warmtegenerator(en), [7 de warmtewisselaars, de thermische zonnecollectoren,]7 de verdeel-, opslag- en emissiecircuits en de regelsystemen;
22° " Ketel " : warmtegenerator bestaande uit een brander en een ketellichaam, bedoeld om de door verbranding vrijgekomen warmte af te geven aan een vloeistof;
23° " Technische installatie " :
a) ventilatiesystemen;
b) klimaatregelingssystemen;
c) verwarmingssystemen;
d) [4 ingebouwde]4 verlichtingssystemen;
```

### brussels-air-climate-energy-code-2013 p-9ee1ef4f2da877d54fb5c987 (cited by lk-3be68494-db6f-409b-9a07-a5350f23ec74)

```text
e) vaste systemen voor het vervoeren van personen of lasten van de ene verdieping naar de andere in het gebouw;
f) [7 systemen voor opwekking en opslag van energie uit hernieuwbare bronnen]7;
[4 g) systemen voor gebouwautomatisering en -controle ;]4
[2 h) een combinatie van de van [4 a) tot en met g)]42 24° [5 systeem voor gebouwautomatisering en -controle " : een systeem dat alle producten, software en technische diensten omvat die het energie-efficiënt, zuinig en veilig functioneren van technische bouwinstallaties kunnen ondersteunen door middel van automatische controles en het vergemakkelijken van het handmatig beheer van die technische bouwinstallaties ]5
25° " Warmtepomp " : een inrichting of installatie die bij lage temperatuur warmte opneemt uit de lucht, het water of de aarde en deze afgeeft aan het gebouw;
26° " Beschermd volume " : [3 het volume van de ruimten waarin doorlopend of met tussenpozen energie wordt verbruikt, en zoals bepaald door de regering krachtens artikel 2.2.2, § 3 van onderhavig Wetboek ;]3
27° " Warmteverliesoppervlakte " : de som van alle wanden die het beschermd volume scheiden van het buitenklimaat, van de grond en van een aanpalende ruimte die niet tot het beschermd volume behoort [7 , en zoals bepaald door de Regering krachtens artikel 2.2.2, § 3, van dit Wetboek]7;
28° " PLAGE " : Plan voor lokale actie voor het gebruik van energie;
29° " Energiekadaster " : vergelijkende jaarlijkse inventaris van de energie-efficiëntie van de gebouwen;
30° " Energieboekhouding " : periodieke staat van het energieverbruik, per energievector en per gebouw, volgens een frequentie die door de Regering moet worden bepaald;
31° " PLAGE-coördinator " : natuurlijke persoon die de organen bedoeld in artikel 2.2.22 onder hun personeel aanstellen, en die belast is met de coördinatie en de uitvoering van het PLAGE;
32° " PLAGE-revisor " : [2 ...]2 persoon, onafhankelijk van de instellingen bedoeld in artikel 2.2.22, belast met de controle van de informatie die wordt verstrekt door die instellingen in het kader van de uitvoering van het PLAGE;
33° " Motorvoertuig " : elk voertuig dat is uitgerust met een motor en bestemd is om op eigen kracht te rijden, zoals gedefinieerd door het koninklijk besluit van 1 september 1975 houdende algemeen reglement op de politie van het wegverkeer;
34° " MIVB " : de Maatschappij voor Intercommunaal Vervoer van Brussel, publiekrechtelijke vereniging opgericht krachtens de ordonnantie van 22 november 1990 betreffende de organisatie van het openbaar vervoer in het Brussels Hoofdstedelijk Gewest;
35° " Taxidiensten " : de diensten die het bezoldigde vervoer van personen met bestuurder verzekeren in de zin van de ordonnantie van 27 april 1995 betreffende de taxidiensten en de diensten voor het verhuren van voertuigen met chauffeur;
36° " Diensten voor het verhuren van voertuigen met chauffeur " : alle diensten van bezoldigd vervoer van personen door middel van autovoertuigen die geen taxidiensten zijn en die voldoen aan de voorwaarden vastgelegd in de ordonnantie van 27 april 1995 betreffende de taxidiensten en de diensten voor het verhuren van voertuigen met chauffeur;
37° " Autodeeldienst " : een voor het publiek toegankelijke dienst voor het systematische en beurtelingse door vooraf bepaalde personen gebruik van één of meerdere auto's tegen betaling via een vereniging voor autodelen, met uitzondering van het gebruik van voertuigen bestemd voor gewone verhuur of huurkoop;
38° " Toeristische busdiensten " : de diensten van geregeld vervoer en de bijzondere vormen van geregeld vervoer per autobus of autocar die geheel of gedeeltelijk verzekerd worden in het Brussels Hoofdstedelijk Gewest, zoals bedoeld in de Besluitwet van 30 december 1946 betreffende het bezoldigd vervoer van personen over de weg met autobussen en met autocars, en die door de keuze van het traject en de stopplaatsen of door het aanbieden van aanvullende diensten in hoofdzaak gericht zijn op reizigers die bezienswaardigheden van het Brussels Hoofdstedelijk Gewest wensen te bezichtigen of er informatie over wensen te verkrijgen;
39° " Installateur HE " : [2 natuurlijke of rechtspersoon]2 belast met het plaatsen van systemen voor het gebruik van energie geproduceerd op basis van hernieuwbare energiebronnen zoals verwarmingsketels en kachels op biomassa, fotovoltaïsche of thermische systemen op zonne-energie, ondiepe geothermische systemen, windmolens of warmtepompen.
[6 40° " warmtegenerator " : het onderdeel van een verwarmingssysteem dat nuttige warmte genereert via één of meerdere van de volgende processen :
```

### brussels-air-climate-energy-code-2013 p-0a18e3c4040fc7d363f5d4ae (cited by lk-3be68494-db6f-409b-9a07-a5350f23ec74)

```text
a) de verbranding van brandstof in bijvoorbeeld een cv-ketel ;
b) het joule-effect, dat plaatsvindt in de verwarmingselementen van een verwarmingssysteem met elektrische weerstand ;
c) het opvangen van warmte uit de lucht, ventilatieafvoerlucht, of een water- of aardwarmtebron) met behulp van een warmtepomp]6;
[7 41° "Openbaar vastgoedbeheerder": een gemeente, een O.C.M.W., een autonome gemeentelijke regie, de Grondregie van het Brussels Hoofdstedelijk Gewest, de Brusselse Gewestelijke Huisvestingsmaatschappij (BGHM), een openbare vastgoedmaatschappij (OVM), het Woningfonds van het Brussels Hoofdstedelijk Gewest en de Gewestelijke Ontwikkelingsmaatschappij voor het Brussels Hoofdstedelijk Gewest (GOMB);
42° "Gebouwenpaspoort": ruimte voor een gebouw en/of EPB-eenheid op een digitaal platform voor dienstenuitwisseling, waar alle relevante gegevens over het gebouw et de EPB-eenheden ervan, waaronder de gegevens over energieprestatie, beschikbaar zijn, waardoor informatie over het gebouw en de EPB-eenheid gemakkelijker kunnen worden gedeeld;
43° "Datacentrum": structuur of groep van structuren die wordt gebruikt voor de hosting, aansluiting en bediening van computersystemen/servers en gelinkte apparatuur voor de opslag, verwerking en/of verspreiding van gegevens, en gerelateerde activiteiten;
44° "EPB-voorstel": document dat voor het project, waarvoor een stedenbouwkundige vergunning wordt aangevraagd, de verdeling in EPB-eenheden en de EPB-eisen waaraan ze onderworpen zijn, bevat;
45° "Titularis van een zakelijk recht": de persoon die titularis is van een van de volgende zakelijke rechten op het bedoelde gebouw of EPB-eenheid: eigendomsrecht, mede-eigendom, recht van vruchtgebruik, erfpachtrecht, opstalrecht;
46° "Bruto oppervlakte": meting uitgedrukt in m2 van de bruto oppervlakken, zoals bepaald door de Regering krachtens artikel 2.2.2, § 3, van dit Wetboek.]7
----------
(1)<ORD 2015-12-18/51, art. 3, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 4,4°,8°,11°,12°, 007; Inwerkingtreding : 01-11-2018>
(3)<ORD 2018-07-23/10, art. 4,1°-4,3° ; 4,5°-4,7° ; 4,9°-4,10°, 007; Inwerkingtreding : 01-01-2019>
(4)<ORD 2020-12-18/18, art. 6, 011; Inwerkingtreding : 21-01-2021>
(5)<ORD 2020-12-18/18, art. 7, 011; Inwerkingtreding : 21-01-2021>
(6)<ORD 2020-12-18/18, art. 8, 011; Inwerkingtreding : 21-01-2021>
(7)<ORD 2024-03-07/16, art. 9, 017; Inwerkingtreding : 01-04-2024>
(8)<ORD 2024-03-07/16, art. 10,3°, 017; Inwerkingtreding : 01-04-2024>
Art. 2_1.1.TOEKOMSTIG_RECHT.
In de zin van onderhavig boek, verstaat men onder :
```

### brussels-air-climate-energy-code-2013 p-d0c231e97ab1819000d6f76a (context by lk-3be68494-db6f-409b-9a07-a5350f23ec74)

```text
1° " [7 Energieprestatie]7 " : [7 de evaluatie van]7 de hoeveelheid energie die effectief wordt verbruikt of nodig geacht wordt om te voldoen aan de verschillende behoeften bij een standaard gebruik [7 ...]7, met onder andere verwarming, warm water, koelsysteem, ventilatie en verlichting. [7 Deze evaluatie wordt vertaald]7 in één of meer cijfermatige indicatoren die door berekening worden verkregen, [3 uitgevoerd volgens een van de in bijlage 2.1 gedefinieerde berekeningsmethodes]3;
2° " EPB-eenheid " : een verzameling van [1 lokalen in eenzelfde beschermd volume, ontworpen of gewijzigd om afzonderlijk gebruikt te worden]1 en dat beantwoordt aan de definitie van een bestemming vastgelegd door de Regering;
3° " Nieuw " : kwalificatie gegeven aan een EPB-eenheid die het voorwerp vormt van bouwwerkzaamheden waarvoor een stedenbouwkundige vergunning vereist is;
[7 3° /1 "Met nieuw gelijkgesteld": kwalificatie gegeven aan een EPB-eenheid als ze het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is:
a) als er constructiewerkzaamheden en/of afbraak- en heropbouwwerkzaamheden worden uitgevoerd op ten minste 75% van haar warmteverliesoppervlakte die de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag;
b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties.
Deze criteria kunnen nader bepaald worden door de Regering;]7
4° " Zwaar gerenoveerd " : [3 als een EPB-eenheid het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is, kwalificatie gegeven aan die EPB-eenheid :
a) als er werkzaamheden op ten minste 50 % van haar warmteverliesoppervlakte de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag ;
b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties ;
deze criteria kunnen nader bepaald worden door de Regering ;]3
5° " Eenvoudig gerenoveerd " : [3 als een EPB-eenheid het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is, kwalificatie gegeven aan die EPB-eenheid :
a) als er werkzaamheden op haar warmteverliesoppervlakte de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag ;
b) en als deze werkzaamheden niet onder de criteria voor de kwalificatie van zwaar gerenoveerd vallen ;]3
6° " EPB-eisen " : alle voorwaarden waaraan een EPB-eenheid en/of een technische installatie moet voldoen op het vlak van energieprestatie, thermische isolatie, binnenklimaat [7 , ventilatie, gebruikte energiedrager of aardopwarmingsvermogen]7;
[7 6° /1 "Aardopwarmingsvermogen" of "GWP": indicator voor de kwantificering van de potentiële bijdrage van een EPB-eenheid en/of een technische installatie aan de opwarming van de aarde gedurende hun gehele levenscyclus. Deze indicator wordt berekend volgens een in bijlage 2.1 gedefinieerde berekeningsmethode]7;
7° " Kostenoptimaal niveau " : het energieprestatieniveau dat gedurende de geraamde economische levensduur de laagste kosten met zich meebrengt, die worden bepaald aan de hand van de energiegerelateerde investeringskosten en, desgevallend de onderhouds- en bedrijfskosten (met inbegrip van energiekosten en -besparingen, de categorie van het desbetreffende gebouw, de opbrengst van de energieproductie) en verwijderingskosten. Het kostenoptimaal niveau ligt binnen het scala van prestatieniveaus waarvoor de berekende kosten-batenanalyse over de geraamde economische levensduur van een gebouw positief is;
8° " Zero energieverbruik " : geen of zeer laag energieverbruik, verkregen dankzij een hoge energie-efficiëntie en die in zeer aanzienlijke mate dient te worden geleverd uit hernieuwbare bronnen, met name de energie die [7 in situ]7 of dichtbij uit hernieuwbare bronnen wordt geproduceerd [2 ; het woord " dichtbij " kan door de Regering nader bepaald worden]2;
[7 8° /1 "Zero emissie": een zeer hoge energieprestatie, die geen of een zeer laag energieverbruik vereist, die geen enkel broeikasgasemissie uit fossiele brandstoffen in situ produceert en die geen of een zeer lage hoeveelheid operationele broeikasgasemissie produceert, zoals nader bepaald door de Regering;]7
[7 8° /2 "Operationele broeikasgasemissie": broeikasgasemissie die samenhangt met het energieverbruik van de technische installaties tijdens het gebruik en de exploitatie van de EPB-eenheid;]7
```

### brussels-air-climate-energy-code-2013 p-d0985d6a6d45769ab225a70a (context by lk-3e52295f-bad5-4b35-a642-dae67f0ab972)

```text
Art. 2.1.2.[1 In 2050 bedraagt het gemiddelde verbruik van primaire energie van alle residentiële gebouwen die gelegen zijn op het grondgebied van het Gewest 100 kWh/m2/jaar.
In 2050 streeft het volledige park van tertiaire gebouwen op het grondgebied van het Gewest naar [2 zero emissie]2.
[2 ...]2]1
----------
(1)<Ingevoegd bij ORD 2021-06-17/10, art. 18, 012; Inwerkingtreding : 05-07-2021>
(2)<ORD 2024-03-07/16, art. 11, 017; Inwerkingtreding : 01-04-2024>
TITEL 2. - Bepalingen betreffende de gebouwen
HOOFDSTUK 1. - Energieprestatie van de gebouwen
Afdeling 1. - Toepassingsgebied
```

### brussels-air-climate-energy-code-2013 p-26e2a4273e7da018681731d0 (cited by lk-3e52295f-bad5-4b35-a642-dae67f0ab972)

```text
Art. 2.2.1.Onderhavig hoofdstuk is van toepassing op alle EPB-eenheden van een gebouw waarin energie wordt gebruikt om het binnenklimaat te regelen, met uitzondering van :
1° de [3 bestaande]3 lokalen gebruikt als erkende plaatsen voor erediensten en zedenleer;
2° [1 [2 EPB-eenheden bestemd voor landbouw-, industriële of artisanale activiteiten of bestemd voor opslag, bewaring]2, wanneer deze [2 EPB-eenheden een lage energiebehoefte]2 hebben, zoals gedefinieerd door de Regering;]1
[1 3°]1 [2 ...]2
[1 4°]1 de alleenstaande gebouwen met een [3 bruto]3 oppervlakte van minder dan 50 m2 tenzij ze een EPB-eenheid bevatten die als wooneenheid wordt bestemd;
[1 5°]1 de voorlopige constructies vergund voor een gebruiksduur van twee jaar of minder;
[1 6°]1 de residentiële gebouwen die worden gebruikt of bestemd zijn om voor minder dan vier maanden per jaar buiten de winterperiode te worden gebruikt.
----------
(1)<ORD 2015-12-18/51, art. 4, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 5, 007; Inwerkingtreding : 01-01-2019>
(3)<ORD 2024-03-07/16, art. 12, 017; Inwerkingtreding : 01-04-2024>
Afdeling 2. - Berekeningsmethodes
```

### brussels-air-climate-energy-code-2013 p-1dfd44d16140fb54ded6604c (context by lk-3e52295f-bad5-4b35-a642-dae67f0ab972, lk-ac1f7adc-23b8-4030-bc88-006026a6590b)

```text
Art. 2.2.2.§ 1. De Regering legt de berekeningsmethodes vast voor de energieprestatie [1 , de operationele broeikasgasemissies en de GWP]1 van de EPB-eenheden op basis van de elementen vermeld in bijlage 2.1.
§ 2. De Regering kan bepalen dat EPB-eenheden die gebruik maken van concepten of bouwtechnologieën die niet in aanmerking worden genomen door de methodes die de Regering krachtens paragraaf één heeft vastgelegd, een alternatieve berekeningsmethode mogen toepassen. De Regering bepaalt de principes die aan de basis liggen van de alternatieve berekeningsmethodes en de categorieën van EPB-eenheden die ze kunnen genieten.
§ 3. De Regering bepaalt alle Richtlijnen en criteria die nodig zijn voor het berekenen van de energieprestatie [1 , de operationele broeikasgasemissies en de GWP]1 van de EPB-eenheden en van de naleving van de EPB-eisen.
----------
(1)<ORD 2024-03-07/16, art. 13, 017; Inwerkingtreding : 01-04-2024>
Afdeling 3. - EPB-eisen [1 ...]1
----------
(1)<ORD 2024-03-07/16, art. 14, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 1. [1 ...]1
----------
(1)<ORD 2024-03-07/16, art. 15, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-brudalex-2016 p-08fd3f6067e56df769ad8ca4 (context by lk-4421df67-6388-4c90-95e2-cfb3adb380be)

```text
Art. 2.4.2. § 1. In deze afdeling zijn de volgende definities van toepassing:
1° "knoopcel": elke kleine ronde draagbare batterij of accu met een diameter die groter is dan de hoogte en die wordt gebruikt voor speciale doeleinden zoals gehoorapparaten, horloges, kleine draagbare apparatuur of als back-upstroomvoorziening;
2° "draagbare batterij of accu": elke batterij, knoopcel, batterijpak of accu die/dat:
a) afgedicht is, en
b) met de hand kan worden gedragen, en
c) geen industriële batterij of accu, noch een autobatterij of -accu is;
3° "autobatterij of -accu": elke batterij of accu gebruikt voor het starten, de verlichting of het ontstekingsvermogen van een voertuig;
4° "industriële batterij of -accu": elke batterij of accu die uitsluitend voor gebruik voor industriële of professionele doeleinden is ontworpen of in elk type elektrisch voertuig wordt gebruikt;
5° "batterijpak" elke set batterijen of accu's die onderling verbonden zijn en/of van een buitenverpakking voorzien zijn, die één volledige eenheid vormt en niet is bedoeld om door de eindgebruiker te worden opgedeeld of geopend;
6° "inzamelingspercentage": het percentage dat wordt verkregen door het gewicht van de tijdens één kalenderjaar ingezamelde afgedankte draagbare batterijen en accu's te delen door het gemiddelde gewicht van draagbare batterijen en accu's die producenten hetzij rechtstreeks verkopen aan de consument, hetzij leveren aan derde partijen om ze te verkopen aan de consument, gedurende dat kalenderjaar en de voorafgaande twee kalenderjaren.
§ 2. Voor de batterijen en accu's die in nieuwe EEA's of voertuigen geïntegreerd zijn, is de producent van deze EEA's of voertuigen de producent.
§ 3. In afwijking van artikel 2.1.1 van deze titel is het stelsel van de uitgebreide producentenverantwoordelijkheid niet van toepassing op:
1° batterijen en accu's in apparatuur die wordt aangewend in samenhang met de bescherming van wezenlijke belangen in verband met de veiligheid van België, wapens, munitie en oorlogsmateriaal, met uitzondering van producten die niet voor specifieke militaire doeleinden zijn bestemd;
2° apparatuur die bestemd is om in de ruimte gelanceerd te worden.
Onderafdeling 2. - Terugnameplicht
```

### brussels-brudalex-2016 p-2a3d5502e353c6a8e3f4d0b6 (cited by lk-4421df67-6388-4c90-95e2-cfb3adb380be)

```text
Art. 2.4.3. Elke houder van afgedankte draagbare batterijen en -accu's is ertoe gehouden om ze hetzij aan een inzamelaar, vergund voor de inzameling van gevaarlijk afvalstoffen af te geven, hetzij te brengen naar één van de inzamelpunten die hiertoe werden ingericht door de producent en de publiekrechtelijke rechtspersonen die territoriaal verantwoordelijk zijn voor het beheer van huishoudelijke afvalstoffen.
Het inzamelnetwerk moet zo opgevat zijn dat de inzamelpunten, rekening houdend met de bevolkingsdichtheid, dichtbijgelegen en goed bereikbaar zijn.
De kleinhandelaar moet kosteloos alle afgedankte draagbare batterijen en accu's, afkomstig van de producten die hij in de handel aanbiedt, van de consumenten terugnemen, zelfs als deze consumenten geen product met dezelfde functies kopen.
De producent moet op eigen kosten regelmatig alle afgedankte draagbare batterijen en accu's inzamelen die bij de kleinhandelaars, distributeurs, publiekrechtelijke rechtspersonen en andere inzamelpunten teruggenomen worden, ten einde die afvalstoffen op zijn kosten te laten verwerken in een daartoe vergunde inrichting. In dat geval mogen de inzamelaars geen verwerkingskosten factureren aan de eindgebruikers.
Daarenboven is de producent gehouden tot terugname van alle afgedankte draagbare batterijen en accu's afkomstig van de installaties voor de ontmanteling en de depollutie van afgedankte elektrische of elektronische apparatuur, en van afgedankte voertuigen.
```

### brussels-brudalex-2016 p-d053e19d5764c719369389d9 (cited by lk-4421df67-6388-4c90-95e2-cfb3adb380be, lk-d90dd894-fefb-408b-a6da-1ebada24907f)

```text
Art. 2.4.4. De producent zorgt ervoor dat alle afgedankte industriële of autobatterijen of -accu's gescheiden van de andere afvalstromen kunnen worden ingezameld, ongeacht hun chemische samenstelling en herkomst.
Iedere houder van afgedankte industriële of autobatterijen en -accu's moet deze afvalstoffen hetzij aan een voor de inzameling van gevaarlijke afvalstoffen vergunde inzamelaar afgeven, hetzij het brengen naar één van de inzamelpunten die de producent hiertoe heeft ingericht.
De kleinhandelaar moet alle afgedankte industriële of autobatterijen of -accu's, afkomstig van de producten die hij op de markt aanbiedt, kosteloos van de consumenten terugnemen, zelfs als deze consumenten geen product met dezelfde functies kopen. Kleinhandelaars die zorgen voor het onderhoud, de herstelling en de vervanging van autobatterijen en -accu's, moeten alle autobatterijen en -accu's die hen door de consumenten worden gebracht, kosteloos terugnemen, zelfs als deze consumenten geen product met dezelfde functies kopen.
De distributeur moet op eigen kosten, regelmatig en ter plaatse bij de kleinhandelaars alle, overeenkomstig de vorige leden ontvangen afgedankte industriële of autobatterijen en -accu's, terugnemen en aan de producent overmaken.
De producent moet op eigen kosten regelmatig alle afgedankte industriële of autobatterijen en -accu's die bij de in de vorige leden bedoelde distributeurs of eventueel kleinhandelaars worden teruggenomen, ongeacht hun chemische samenstelling en oorsprong, inzamelen om ze in een hiertoe vergunde inrichting te laten verwerken.
Daarenboven dient de producent alle afgedankte industriële of autobatterijen en -accu's afkomstig van de installaties voor de ontmanteling en depollutie van afgedankte elektrische of elektronische apparatuur en afgedankte voertuigen terug te nemen.
De producent is verplicht afgedankte industriële batterijen en accu's, ongeacht hun chemische samenstelling en herkomst, die hem door de consumenten worden aangeboden, terug te nemen.
Overeenkomstig artikel 2.2.3 § 4 kan er, voor wat betreft autobatterijen, van de afgifteplicht van de distributeurs en de kleinhandelaars bedoeld in leden 3 en 4 van dit artikel worden afgeweken in een milieuovereenkomst.
Onderafdeling 3. - Verwerking
```

### brussels-brudalex-2016 p-e50e30cbadc796f4e7707316 (cited by lk-4421df67-6388-4c90-95e2-cfb3adb380be, lk-d90dd894-fefb-408b-a6da-1ebada24907f)

```text
Art. 2.4.5. § 1. De batterijen en accu's worden verwerkt in een vergunde verwerkingsinstallatie. Afgedankte batterijen en accu's mogen niet verwijderd worden zonder voorafgaande behandeling met het oog op gehele of gedeeltelijke recyclage ervan. Het is verboden het zuur buiten een vergunde verwerkingsinstallatie te verwijderen uit de loodaccu's.
§ 2. De verwerking houdt minimaal het verwijderen van alle vloeistoffen en zuren in.
§ 3. De verwerking en de opslag, met inbegrip van tijdelijke opslag, in verwerkingsinstallaties vinden plaats op locaties met ondoorlaatbare oppervlakken en passende weerbestendige afdekkingen of in hiertoe geschikte containers.
Onderafdeling 4. - Financiering
```

### brussels-air-climate-energy-code-2013 p-480c8c445af5c648fba1ccdc (context by lk-4db33a7a-d5a4-4bad-a755-662f9d092140)

```text
Voor nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden, houden de [5 EPB-deskundige]5 en de architect de gegevens die nodig zijn voor de berekening ter beschikking van [2 Leefmilieu Brussel]2 of, voor de eenvoudig gerenoveerde EPB-eenheden, van de vergunningverlenende overheid.
§ 2. Zodra de werkzaamheden aanvangen en de [5 EPB-deskundige]5 of de architect tijdens de uitvoering van het project vaststelt dat dit afwijkt van de EPB-eisen zoals berekend vóór het begin van de werkzaamheden, maakt hij een nieuwe berekening en verwittigt hij de aangever.
§ 3. De [5 EPB-deskundige]5 of de architect evalueert en neemt op de plaats van de werkzaamheden akte van de maatregelen die getroffen worden om aan de EPB-eisen te voldoen en die nodig zijn voor het opstellen van de EPB-aangifte. Hij berekent of de EPB-eisen van de nieuwe [3 , met nieuw gelijkgestelde]3 of gerenoveerde EPB-eenheden, zoals ze gerealiseerd werden, nageleefd worden.
§ 4. Zodra de werkzaamheden voltooid zijn, wordt een EPB-aangifte die overeenstemt met de werkelijkheid opgesteld door :
1° de [5 EPB-deskundige]5 voor nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden;
2° de architect of de [5 EPB-deskundige]5 indien hij werd aangesteld door de aangever, voor eenvoudig gerenoveerde EPB-eenheden;
3° de aangever, voor eenvoudig gerenoveerde EPB-eenheden, waarvoor de [4 aanvraag van een stedenbouwkundige vergunning]4 is vrijgesteld van de tussenkomst van een architect.
De [5 EPB-deskundige]5 of architect verzendt naar de aangever de eindberekening van de EPB-eisen en de EPB-aangifte die ze op basis van alle voor de berekening noodzakelijke gegevens en vaststellingen opstellen.
§ 5. De [5 EPB-deskundige]5, de architect of de aangever, in geval van een eenvoudig gerenoveerde EPB-eenheid die vrijgesteld is van de tussenkomst van een architect, bewaart de gegevens en vaststellingen die nodig zijn voor de berekening, de technische rechtvaardigingen en de rekenbestanden gedurende een termijn van vijf jaar, te rekenen vanaf de verzending van de EPB-aangifte.
Op vraag van [2 Leefmilieu Brussel]2 of de vergunningverlenende overheid, zal de [5 EPB-deskundige]5, de architect of de aangever in geval van een eenvoudig gerenoveerde EPB-eenheid die vrijgesteld is van de tussenkomst van een architect, een exemplaar van die documenten ter beschikking stellen.
[1 § 5/1. In het geval waarin, bij afwijking van § 4, een eenvoudig gerenoveerde EPB-eenheid is opgenomen in dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4 als een nieuwe [3 , met nieuw gelijkgestelde]3 of een zwaar gerenoveerde EPB-eenheid, stelt de [5 EPB-deskundige]5 de EPB-aangifte voor de eenvoudig gerenoveerde EPB-eenheid op.]1
§ 6. De Regering kan de toepassingsmodaliteiten van de vorige paragrafen nader bepalen.
----------
(1)<ORD 2018-07-23/10, art. 10, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 33, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-84a1d8c74795ebf43f2e33cb (cited by lk-4db33a7a-d5a4-4bad-a755-662f9d092140)

```text
Art. 2.2.11.§ 1. De EPB-aangifte wordt door de aangever [3 schriftelijk]3 , bezorgd aan [2 Leefmilieu Brussel]2 uiterlijk [1 twee]1 maanden na het einde van de werkzaamheden en, in voorkomend geval, uiterlijk twee maanden na de voorlopige oplevering van de werken wanneer het gaat om nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden [1 of in het in artikel 2.2.10, § 5/1 bedoelde geval,]1 of aan de vergunningverlenende overheid voor eenvoudig gerenoveerde EPB-eenheden. In voorkomend geval voegt de aangever de afwijking bedoeld in artikel 2.2.4, §§ 1 en 2 bij de EPB-aangifte.
§ 2. De EPB-adviseur of de architect die de EPB-aangifte overeenkomstig artikel 2.2.10 heeft opgemaakt, bezorgt, binnen dezelfde termijn, het rekenbestand in elektronische vorm respectievelijk aan [2 Leefmilieu Brussel]2 of aan de vergunningverlenende overheid.
§ 3. [3 § 3. Na de werkzaamheden aan een nieuwe, met nieuw gelijkgestelde, of zwaar gerenoveerde EPB-eenheid, wordt op basis van de EPB-aangifte een EPB-certificaat opgesteld en door de EPB-deskundige aan de aangever en aan de vereniging van mede-eigenaars in het geval van EPB-eenheden in mede-eigendom toegezonden, binnen 30 dagen nadat de EPB-aangifte en het berekeningsdossier door Leefmilieu Brussel volledig zijn verklaard]3.
§ 4. De Regering bepaalt de inhoud en de vorm van de EPB-aangifte.
§ 5. De installaties of constructies vermeld in de EPB-aangifte mogen slechts worden gewijzigd of vervangen in de mate dat die wijzigingen of vervangingen geen nadelige gevolgen hebben voor de berekening van de naleving van de EPB-eisen, zoals vermeld in de EPB-aangifte.
----------
(1)<ORD 2018-07-23/10, art. 11, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 34, 017; Inwerkingtreding : 01-04-2024>
Afdeling 4. [1 - Verplichtingen bij transactie]1
----------
(1)<ORD 2024-03-07/16, art. 35, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 1. [1 - Bij werkzaamheden met EPB-aangifte]1
----------
(1)<ORD 2024-03-07/16, art. 36, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013-fr p-960ed0e9b75e9370552e2cbf (context by lk-4db33a7a-d5a4-4bad-a755-662f9d092140)

```text
L'[4 expert PEB]4 et l'architecte tiennent les données nécessaires au calcul à disposition de [2 Bruxelles Environnement]2, pour les unités PEB neuves [3 , assimilées à du neuf]3 ou rénovées lourdement, ou de l'autorité délivrante pour les unités PEB rénovées simplement.
§ 2. Dès le début du chantier, lorsque l'[4 expert PEB]4 ou l'architecte constate, en cours de réalisation du projet, que celui-ci s'écarte des exigences PEB telles que calculées avant le début du chantier, il effectue un nouveau calcul, et en informe le déclarant.
§ 3. L'[4 expert PEB]4 ou l'architecte évalue et constate sur chantier les dispositions prises en vue de respecter les exigences PEB et nécessaires à l'établissement de la déclaration PEB. Il calcule le respect des exigences PEB des unités PEB neuves [3 , assimilées à du neuf]3 ou rénovées, telles que réalisées.
§ 4. Dès que le chantier est terminé, une déclaration PEB conforme à la réalité est établie par :
1° l'[4 expert PEB]4 pour les unités PEB neuves [3 , assimilées à du neuf]3 ou rénovées lourdement;
2° l'architecte ou l'[4 expert PEB]4 quand il est désigné par le déclarant, pour les unités PEB rénovées simplement;
3° le déclarant pour les unités PEB rénovées simplement dont la [5 demande de permis d'urbanisme]5 est dispensée de l'intervention d'un architecte.
L'[4 expert PEB]4 ou l'architecte envoie au déclarant le calcul final des exigences PEB et la déclaration PEB qu'ils établissent sur la base de toutes les données et constats nécessaires au calcul.
§ 5. L'[4 expert PEB]4, l'architecte ou le déclarant en cas d'unité PEB rénovée simplement dispensée de l'intervention d'un architecte conserve, pendant une durée de cinq ans à dater de l'envoi de la déclaration PEB, les données et constats nécessaires au calcul, les justificatifs techniques et les fichiers de calcul.
Sur demande de [2 Bruxelles Environnement]2 ou de l'autorité délivrante du permis, l'[4 expert PEB]4, l'architecte, ou le déclarant en cas d'unité PEB rénovée simplement dispensée de l'intervention d'un architecte, mettra un exemplaire de ces documents à disposition.
[1 § 5/1. En dérogation au § 4, dans le cas où une unité PEB rénovée simplement se trouve dans la même [5 demande de permis d'urbanisme]5 qu'une unité PEB neuve [3 , assimilée à du neuf]3 ou rénovée lourdement, l'[4 expert PEB]4 établit la déclaration PEB pour l'unité PEB rénovée simplement.]1
§ 6. Le Gouvernement peut préciser les modalités d'application des paragraphes précédents.
----------
(1)<ORD 2018-07-23/10, art. 10, 007; En vigueur : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; En vigueur : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 33, 017; En vigueur : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10, 017; En vigueur : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; En vigueur : 01-04-2024>
```

### brussels-air-climate-energy-code-2013-fr p-fedfc7ffa4c3e0da711ccd06 (cited by lk-4db33a7a-d5a4-4bad-a755-662f9d092140)

```text
Art. 2.2.11.§ 1er. La déclaration PEB est adressée par le déclarant, [3 par écrit]3, au plus tard [1 deux]1 mois après la fin des travaux et, le cas échéant, au plus tard deux mois après la réception provisoire des travaux, à [2 Bruxelles Environnement]2 pour les unités PEB neuves [3 assimilées à du neuf]3 ou rénovées lourdement [1 ou dans le cas visé à l'article 2.2.10, § 5/1]1, ou à l'autorité délivrante du permis pour les unités PEB rénovées simplement. Le cas échéant, le déclarant joint à la déclaration PEB la dérogation visée à l'article 2.2.4, §§ 1er et 2.
§ 2. Le conseiller PEB ou l'architecte qui a établi la déclaration PEB conformément à l'article 2.2.10 communique, respectivement à [2 Bruxelles Environnement]2 ou à l'autorité délivrante, dans le même délai, le fichier de calcul sous forme électronique.
§ 3. [3 A l'issue des travaux d'une unité PEB neuve, assimilée à du neuf ou rénovée lourdement, un certificat PEB est établi sur la base de la déclaration PEB et transmis par l'expert PEB au déclarant et à l'association des copropriétaires en cas d'unités PEB en copropriété, dans un délai de 30 jours à compter du moment où la déclaration PEB avec le fichier de calcul sont déclarés complets par Bruxelles Environnement]3.
§ 4. Le Gouvernement détermine le contenu et la forme de la déclaration PEB.
§ 5. Les installations ou constructions mentionnées dans la déclaration PEB ne peuvent être modifiées ou remplacées que dans la mesure où ces modifications ou remplacements ne sont pas défavorables pour le calcul du respect des exigences PEB, tel que mentionné dans la déclaration PEB.
----------
(1)<ORD 2018-07-23/10, art. 11, 007; En vigueur : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; En vigueur : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 34, 017; En vigueur : 01-04-2024>
Section 4. [1 - Obligations en cas de transaction]1
----------
(1)<ORD 2024-03-07/16, art. 35, 017; En vigueur : 01-04-2024>
Sous-section 1re. [1 - Lors de travaux avec déclaration PEB]1
----------
(1)<ORD 2024-03-07/16, art. 36, 017; En vigueur : 01-04-2024>
```

### brussels-air-climate-energy-code-2013-fr p-36a8e3fb9b131b70d830eb44 (context by lk-4db33a7a-d5a4-4bad-a755-662f9d092140)

```text
Art. 2.2.12.[1 Le futur titulaire ou cessionnaire du droit sur l'unité PEB faisant l'objet d'une transaction immobilière visée à l'article 2.2.13, § 1er, pour laquelle une proposition PEB a été jointe à la demande de permis d'urbanisme, acquiert qualité de déclarant et introduit la déclaration PEB lorsque les trois conditions suivantes sont réunies:
1° l'acte de transaction immobilière prévoit que le futur titulaire ou cessionnaire du droit sur l'unité PEB faisant l'objet d'une transaction immobilière visée à l'article 2.2.13, § 1er, est le déclarant;
2° un rapport intermédiaire datant de moins d'un an:
a) est établi par l'expert PEB ou l'architecte;
b) est joint à l'acte de transaction immobilière;
c) est signé avec ses pièces justificatives et le fichier de calcul par les parties à l'acte de transaction;
d) reprend toutes les mesures qui ont été mises en oeuvre ou qui doivent être exécutées pour répondre aux exigences PEB ainsi que le calcul du respect des exigences PEB; et
e) indique la personne chargée de la mise en oeuvre des différentes mesures;
3° la personne qui, pour son compte ou à titre d'intermédiaire, procède à la transaction immobilière visée à l'article 2.2.13, § 1er, met les informations nécessaires concernant les travaux que le titulaire du droit sur l'unité PEB a exécutés ou qui ont été exécutés pour son compte à la disposition du futur titulaire ou cessionnaire du droit sur l'unité PEB en vue de l'établissement de la déclaration PEB.]1
----------
(1)<ORD 2024-03-07/16, art. 37, 017; En vigueur : 01-04-2024>
Sous-section 2. [1 Dispositions communes]1
----------
(1)<ORD 2024-03-07/16, art. 38, 017; En vigueur : 01-04-2024>
```

### brussels-brudalex-2016 p-9579f9329d1047f194dfcd99 (context by lk-51093f40-687c-4f16-88f8-18d92426e728)

```text
Art. 4.9.23. [1 Registratie van rechtswege
De grondbeheerorganisaties die in het bezit zijn van een registratie of een gelijkwaardige titel verstrekt in een ander Gewest worden van rechtswege geregistreerd indien ze de voorwaarden van het besluit respecteren.
De grondbeheerorganisaties die van rechtswege geregistreerd willen worden, melden dit aan Leefmilieu Brussel.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
TITEL V. - Wijzigings-, opheffings-, overgangs- en slotbepalingen
HOOFDSTUK 1. - Wijzigingsbepalingen
```

### brussels-brudalex-2016 p-fa382d4d313919620bff90c8 (cited by lk-51093f40-687c-4f16-88f8-18d92426e728)

```text
Art. 5.1. Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen
§ 1. De rubrieken nr. 22, nr 28, nr. 33, nr. 41, nr. 44, nr. 45, nr. 46, nr. 47, nr. 48, nr. 49, nr. 50, nr. 51 en nr.103 van de bijlage van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen worden respectievelijk door volgende rubrieken vervangen:
Nr. Rubriek/
N° rubrique Benamingen Dénomination Klasse/Classe Sleutelwoord/Mot-clé
22.1 Opslagplaatsen voor slib met een voor opslag bestemde totale oppervlakte tot en met 100 m Dépôts de boues dont la surface totale destinée au stockage est inférieure ou égale à 100 m 1C Boues, terres excavées (dépôt)/Slib, uitgegraven grond (opslag)
22.2 Opslagplaatsen voor slib en/of uitgegraven grond met een voor opslag bestemde totale oppervlakte van meer dan 100 m Dépôts de boues et/ou de terres excavées dont la surface totale destinée au stockage est supérieure à 100 m 1B
22.3 Verwerkingsinrichting, met inbegrip van de inzameling, van slib en/of uitgegraven grond Installation de traitement, y compris la collecte, de boues et/ou de terres excavées Boues, terres excavées (verwerking)/Slib, uitgegraven grond (traitement)
A tot en met 1000 t/jaar A inférieure ou égale à 1000 t/an 2
B van meer dan 1000 t/jaar B supérieure à 1000 t/an 1B
28.1 Werf voor:
- de bouw, de verbouwing of de afbraak van gebouwen buiten het openbare wegennet of kunstwerken waarbij installaties worden gebruikt met een totale drijfkracht van meer dan 50 kW;
- de verbouwing of afbraak met een bruto oppervlakte van meer dan 500 m van een gebouw, een kunstwerk of een leiding waarvan de bouwvergunning is afgeleverd voor 1 oktober 1998;
met inbegrip van de inrichtingen begrepen in andere rubrieken met uitzondering van :
- de in-situ afvalverwijderingsinrichting,
- de opslagplaats voor springstoffen,
- saneringswerven Chantier de :
- construction, transformation ou démolition de bâtiments hors voirie ou d'ouvrages d'art mettant en oeuvre des installations ayant une force motrice totale de plus de 50 kW ;
- transformation ou démolition d'une surface brute de plus de 500 m d'un bâtiment, d'un ouvrage d'art ou d'une conduite, dont le permis d'urbanisme autorisant la construction a été délivré avant le 1er octobre 1998 ;
y compris les installations reprises à d'autres rubriques à l'exception de :
- l'élimination de déchets in-situ,
```

### brussels-brudalex-2016 p-895a0d6ef656bb76996426f5 (cited by lk-51093f40-687c-4f16-88f8-18d92426e728)

```text
- dépôt d'explosifs,
- chantiers d'assainissement
- 3 Chantiers/Werven
28.2 Rioolrenovatiewerven met kousmethode waarbij gebruik gemaakt wordt van polymeer (met uitzondering van herstellen van aftakleidingen) Chantiers de chemisage ou coating des égouts, utilisant des polymères (à l'exception des chantiers relatifs à la réfection des branchements) 3
33 Inrichtingen voor het schoonmaken en herconditioneren van vaten, containers en tanken die gevaarlijke stoffen hebben bevat (stoffen gekarakteriseerd door een gevaarseigenschap " H") Installations pour le nettoyage et le reconditionnement de fûts, conteneurs et citernes ayant contenu des substances dangereuses (substances caractérisées par une mention de danger "H" ) 1B Citernes (nettoyage)/Tanken (schoonmaak)
41.1 Composteercentra met een capaciteit: Centres de compostage d'une capacité : Compostage/
Biométhanisation
Composteren/
Biomethaniseren
A van 10 tot en met 1000 t/jaar A de 10 à 1000 t/an 2
B van meer dan 1000 t/jaar B supérieure à 1000 t/an 1B
41.2 Biomethaniseercentra Centres de biométhanisation 1B
44 Inrichtingen voor het sorteren en/of voor het voorbereiden met het oog op hergebruik van afvalstoffen met een capaciteit: Installations de tri et/ou de préparation en vue du réemploi des déchets d'une capacité : Déchets
(Centre de tri/
Réemploi)
Afvalstoffen (Sorteercentrum/
Hergebruik)
A tot en met 10 t/jaar A inférieure ou égale à 10 t/an 3
B van meer dan 10 tot en met 1000 t/jaar B supérieure à 10 et jusqu'à 1000 t/an 2
C van meer dan 1000 tot en met 100.000 t/jaar C supérieure à 1000 et jusqu'à 100.000 t/an 1B
```

### brussels-brudalex-2016 p-22d6367c346d1230dc2b645c (context by lk-51093f40-687c-4f16-88f8-18d92426e728)

```text
45.1 Opslagplaatsen voor gevaarlijke afvalstoffen, met uitzondering van opslagplaatsen die onder andere rubrieken vallen, met een voor opslag bestemde totale oppervlakte: Dépôts de déchets dangereux, à l'exception des dépôts repris à d'autres rubriques, dont la surface totale destinée au stockage est : Déchets dangereux (dépôt) Gevaarlijke afvalstoffen (opslag)
A van 1 tot en met 5 m A comprise entre 1 et 5 m 2
B van meer dan 5 m B supérieure à 5 m 1B
45.2 Opslagplaatsen voor vloeibare gevaarlijke afvalstoffen met een vlampunt lager dan of gelijk aan 21° C met een capaciteit : Dépôts de déchets dangereux liquides dont le point d'éclair est inférieur à 21° C d'une capacité : Déchets dangereux liquides inflammables (dépôt) Ontvlambare vloeibare gevaarlijke afvalstoffen (opslag)
A van 50 tot en met 500 l A comprise entre 50 et 500 l 2
B van meer dan 500 l B supérieure à 500 l 1B
45.3 Opslagplaatsen voor vloeibare gevaarlijke afvalstoffen niet opgenomen in rubriek 45.2 met een capaciteit : Dépôts de déchets dangereux liquides non repris à la rubrique 45.2 d'une capacité : Déchets dangereux liquides (dépôt) Vloeibare gevaarlijke afvalstoffen (opslag)
A van 100 tot en met 5.000 l A comprise entre 100 et 5.000 l 2
B van meer dan 5.000 l B supérieure à 5.000 l 1B
45.4 Opslagplaatsen voor afgedankte elektrische en elektronische apparatuur met een voor opslag bestemde totale oppervlakte Dépôts de déchets d'équipements électriques et électroniques d'une superficie totale destinée au stockage : DEEE (dépôt)
AEEA (opslag)
A - van 5 tot en met 25 m A - entre 5 et 25 m ; 3
B van meer dan 25 m B supérieure à 25 m 1B
46 Inrichtingen of uitrusting voor de verwerking van gevaarlijke afvalstoffen, met uitzondering van inrichtingen die onder andere rubrieken vallen Installations ou équipements pour le traitement de déchets dangereux à l'exception des installations reprises à d'autres rubriques 1B Déchets dangereux (traitement)
Gevaarlijke afvalstoffen (verwerking)
47 Opslagplaatsen voor niet gevaarlijke afvalstoffen, met uitzondering van opslagplaatsen die onder andere rubrieken vallen, met een voor opslag bestemde totale oppervlakte: Dépôts de déchets non dangereux, à l'exception des dépôts repris à d'autres rubriques, dont la surface totale destinée au stockage est : Déchets non dangereux (dépôt)
Niet gevaarlijke afvalstoffen (opslagplaats)
A van 100 tot en met 2000 m A comprise entre 100 et 2000 m 2
B van meer dan 2000 m B supérieure à 2000 m 1B
48 Inrichtingen of uitrustingen voor de mechanische verwerking van niet gevaarlijke afvalstoffen, met uitzondering van inrichtingen die onder rubriek 44 vallen, met een totale drijfkracht: Installations ou équipements pour le traitement mécanique de déchets non dangereux, à l'exception des installations reprises à la rubrique 44, dont la force motrice totale est : Déchets non dangereux (traitement mécanique)
```

### brussels-air-climate-energy-code-2013 p-427a959a638af88a9a72a351 (context by lk-5ee016cc-62cc-4e66-acc8-1ff4e0e4b5e4)

```text
Art. 2.2.32. [1 Elk gebouw dat wordt verwarmd of gekoeld met behulp van een of meer verwarmings- of klimaat-regelingssystemen, wordt uitgerust met handmatige of automatische deuren om het warmteverlies naar de buitenruimten te beperken.
Wanneer een of meer van die verwarmings- of klimaatregelingssystemen in werking zijn, mogen die deuren onder normale uitbatingsomstandigheden van het gebouw niet worden opengehouden door de natuurlijke persoon of rechtspersoon die voor het beheer van het gebouw of het betrokken deel van het gebouw verantwoordelijk is, met inbegrip van tijdens de openingsuren voor het publiek, behalve wanneer veiligheidseisen of aanbevelingen van de bevoegde overheden het openhouden ervan opleggen, zoals de brandveiligheids- of brandalarmeisen.]1
----------
(1)<Ingevoegd bij ORD 2025-02-13/04, art. 8, 020; Inwerkingtreding : 18-02-2025>
```

### brussels-air-climate-energy-code-2013 p-cafffb94d6cdb900062af2ef (cited by lk-5ee016cc-62cc-4e66-acc8-1ff4e0e4b5e4)

```text
Art. 2.2.33. [1 Het gebruik van verwarmingstoestellen of klimaatregelingstoestellen die gas verbruiken en buiten een gebouw werken, is verboden, met uitzondering van de systemen die werken:
1° in een overdekte, luchtdichte ruimte, afgesloten door harde zijwanden die door een luchtdichte verbinding met de bovenwand zijn verbonden;
2° in een vaste kiosk, met een geldige vergunning, die bestemd is voor de verkoop van goederen aan de consument;
3° in een auto of mobiele installatie met een gesloten cabine die speciaal is ingericht voor de ambulante verkoop van goederen aan de consument, en daarvoor geldig is vergund, zoals een foodtruck of elke andere auto die is ingericht voor de ambulante verkoop van goederen op een markt;
4° in een tijdelijke, overdekte en gesloten inrichting waar kermis- of circusactiviteiten worden georganiseerd of waar culturele, sportieve, feestelijke, religieuze of politieke evenementen worden gehouden, met een geldige vergunning.]1
----------
(1)<Ingevoegd bij ORD 2025-02-13/04, art. 9, 020; Inwerkingtreding : 01-06-2026>
TITEL 3. - Bepalingen betreffende het vervoer
HOOFDSTUK 1. - Vervoerplannen
Afdeling 1. - Algemeenheden
```

### brussels-air-climate-energy-code-2013 p-ced300d354a848b014282b0a (context by lk-5ee016cc-62cc-4e66-acc8-1ff4e0e4b5e4)

```text
Art. 2.3.1.Voor de toepassing van dit hoofdstuk, verstaat men onder :
1° " Bestuur " : de door de Regering aangestelde administratieve dienst van het Brussels Hoofdstedelijk Gewest belast met Mobiliteit en Openbare Werken;
2° " Vervoerplan " : de studie, implementatie, beoordeling en update van acties die bedoeld zijn om een duurzaam beheer van de verplaatsingen te promoten die gelinkt zijn aan " verkeersgeneratoren " zoals scholen, bedrijven, winkels en recreatiecentra. Het plan beoogt de rationalisering van de gemotoriseerde verplaatsingen, de modale overstap met het oog op de verbetering van de mobiliteit en de vermindering van de milieuoverlast dat deze laatste met zich meebrengt;
3° " Audit " : het beoordelingsproces met betrekking tot de stappen ondernomen door het bedrijf, de school, de sitebeheerder en de sitegebruiker betreffende het vervoerplan, om :
- de conformiteit ervan met onderhavig Wetboek na te gaan;
- het te verbeteren door de efficiëntie ervan te verhogen om een dynamiek te creëren die bijdraagt tot de doelstellingen van mobiliteit, leefmilieu en luchtkwaliteit.
De audit waarborgt een uitvoerige aanpak door een bezoek aan de site;
4° " Site " : de plaats waarop een vervoerplan betrekking heeft, zijnde :
a) ofwel een gebouw en zijn aanhorigheden;
b) ofwel een zone waar meerdere gebouwen staan en die over meerdere ingangen beschikt die via het meest directe voetgangerstraject op minder dan vijfhonderd meter van elkaar verwijderd zijn;
c) ofwel de openbare ruimte;
5° " Toegankelijkheidsplan van de site " : het document waarin alle nodige inlichtingen beknopt worden samengevat om zich met alle beschikbare vervoermiddelen (trein, bus, tram, metro, auto, taxi, fiets, te voet), inclusief het parkeeraanbod voor auto's en fietsen, naar een bepaalde plaats te begeven en dat als doel heeft de multimodale verplaatsingen aan te sporen;
6° " Schoolpubliek " : de leerlingen, de ouders van leerlingen, de leerkrachten, de personeelsleden van de school en alle overige personen die zich regelmatig van of naar de school verplaatsen;
7° " Bedrijf " : elke publiek- of privaatrechtelijke rechtspersoon die werknemers tewerkstelt;
8° " Contactpersoon " : de natuurlijke persoon die in het kader van het bedrijfsvervoerplan door het bedrijf, de sitebeheerder of de sitegebruiker wordt aangesteld als gesprekspartner met het Bestuur en/of [1 Leefmilieu Brussel]1 in het kader van de bedrijfsvervoerplannen of activiteiten;
9° " Werknemers " : het personeel van het bedrijf dat onder zijn gezag staat; worden niet beschouwd als deel uitmakend van dit personeel, de bezoldigde werknemers die onder het gezag staan van een andere persoon dan het bedrijf of de zelfstandigen die werken uitvoeren voor en diensten of goederen leveren aan het bedrijf;
10° " Formulier " : document van het Bestuur en/of [1 Leefmilieu Brussel]1 dat betrekking heeft op de diagnose en de bestaande en toekomstige maatregelen rond mobiliteit;
11° " Activiteit " : elke culturele, commerciële of sportactiviteit, tijdelijk, occasioneel, periodiek of permanent, betalend of gratis, op een site;
12° " Sitebeheerder " : de natuurlijke of rechtspersoon die, als eigenaar of in een andere hoedanigheid, verantwoordelijk is voor het beheer van de site waar een activiteit of door hem of door de gebruiker van de site wordt uitgeoefend; indien de activiteit in de openbare ruimte plaatsvindt, dan wordt de beheerder ervan niet beschouwd als sitebeheerder;
13° " Deelnemers " : de natuurlijke personen die aan de activiteit deelnemen of de bezoekers die de site van de activiteit betreden, met uitzondering van de personeelsleden van de sitebeheerder en van de sitegebruiker en hun uitvoerders van werken, hun dienstverleners en hun leveranciers van goederen;
```

### brussels-air-climate-energy-code-2013 p-cf5f118747aba3091f0a8aa2 (context by lk-8608fc91-1059-4f21-9d04-12ca87e8d7cf, lk-ac1f7adc-23b8-4030-bc88-006026a6590b)

```text
(3)<ORD 2024-03-07/16, art. 17,3°, 017; Inwerkingtreding : onbepaald >
Afdeling 3/1. [1 - EPB-verplichtingen]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 18, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 1. [1 - Opstellen van het EPB-certificaat]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 19, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-daf1d9468df417740f8d87f8 (cited by lk-8608fc91-1059-4f21-9d04-12ca87e8d7cf)

```text
Art. 2.2.4/1. [1 § 1. Het EPB-certificaat bevat referentiewaarden op basis waarvan de belanghebbenden de energieprestatie van de EPB-eenheid kunnen bekijken en deze kunnen vergelijken met die van andere EPB-eenheden met dezelfde bestemming. Het EPB-certificaat geeft ook aanbevelingen voor de rendabele verbetering van de energieprestatie en de vermindering van de operationele broeikasgasemissies van de EPB-eenheid, behalve voor de EPB-eenheden die voldoen aan de EPB-eisen voor nieuwe EPB-eenheden. De energieprestatie van een EPB-eenheid wordt uitgedrukt door een indicator voor het energieverbruik in kWh/m2 per jaar. Het EPB-certificaat bevat nog andere indicatoren, zoals ten minste een indicator voor hernieuwbare energie in percentage en een indicator voor de CO2-uitstoot in kgCO2/m2 per jaar.
§ 2. De geldigheidsduur van het EPB-certificaat is maximaal tien jaar.
§ 3. De Regering preciseert de vorm en de inhoud van het EPB-certificaat.
§ 4. De Regering bepaalt de omstandigheden en de voorwaarden waaronder:
1° het einde van de geldigheidsduur van het EPB-certificaat door Leefmilieu Brussel wordt verklaard; en
2° het EPB-certificaat door Leefmilieu Brussel opgesteld kan worden.
§ 5. Leefmilieu Brussel stelt een indicatieve prijslijst voor het EPB-certificaat ter beschikking van het publiek, waarbij een onderscheid mag gemaakt worden volgens de bestemming, de ouderdom en de grootte van de gecertificeerde EPB-eenheid.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 20, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-78a0d187cd956a6a0405c235 (context by lk-8608fc91-1059-4f21-9d04-12ca87e8d7cf)

```text
Art. 2.2.4/2 TOEKOMSTIG RECHT.
[1 § 1. Ten laatste vijf jaar na de inwerkingtreding van deze bepaling moet elke titularis van een zakelijk recht op een EPB-eenheid over een geldig EPB-certificaat beschikken of, bij gebreke daarvan, dit door een EPB-deskundige laten opstellen.
§ 2. De titularis van een zakelijk recht op de EPB-eenheid of de titularis van een persoonlijk genotsrecht op de EPB-eenheid, verstrekt de benodigde gegevens, documenten en toegang tot de lokalen voor het opmaken van het EPB-certificaat aan de EPB-deskundige, die de benodigde informatie coördineert en ter plaatse vaststelt voor het opmaken van het EPB-certificaat. De EPB-deskundige houdt alle opgestelde documenten in het kader van deze opdracht in digitaal formaat ter beschikking van Leefmilieu Brussel gedurende een periode die gelijk is aan de geldigheidsduur van het EPB-certificaat.
§ 3. De Regering bepaalt de uitvoeringsmodaliteiten van de voorgaande paragrafen, rekening houdend met de bestemming en bepaalt het soort informatie en documenten die moeten worden bezorgd en de te volgen richtlijnen.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 21, 017; Inwerkingtreding : onbepaald >
```

### brussels-brudalex-2016 p-6b51ba7687993a64173090cb (context by lk-a3e9bd53-e4d7-4502-be54-3908c44683f1)

```text
Art. 2.4.82. [1 § 1. Vanaf uiterlijk 1 januari 2023 verzekert de producent dat de consumenten en de professionele gebruikers, in het bijzonder door middel van voorlichtingscampagnes, volledig ingelicht worden:
1° over de inzameling- en recyclagesystemen die hen ter beschikking gesteld worden;
2° over hun rol bij de inzameling en de verwerking van afgedankte matrassen.
§ 2. De producent ziet toe op de doeltreffendheid en de veiligheid van de inzameling en verwerking van afgedankte matrassen, met name via sensibiliseringsacties ten behoeve van de inzameling- en verwerkingsoperatoren. ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 1.15, 005; Inwerkingtreding : 08-08-2022>
TITEL III. - Bepalingen betreffende afvalbeheeroperaties en -operatoren
HOOFDSTUK 1. - Registratie, erkenning en milieuvergunning gebonden aan afvalbeheeroperaties
Afdeling 1. - Algemene bepalingen
```

### brussels-brudalex-2016 p-c875d6dc755d0f76a6fa7af6 (cited by lk-a3e9bd53-e4d7-4502-be54-3908c44683f1)

```text
Art. 3.1.1.[1 Registratie
§ 1. Laat zich registreren volgens de voorwaarden van de ordonnantie milieuvergunningen en de voorwaarden van de huidige titel, de persoon die activiteiten uitoefent als:
1° vervoerder van afvalstoffen, met uitzondering van:
a) de afvalstoffenproducent die zijn eigen afvalstoffen vervoert naar een inzamelinrichting zoals omschreven in artikel 3.5.15. of;
b) de afvalstoffenproducent die zijn eigen afvalstoffen vervoert voor zover de hoeveelheid niet groter is dan 500 kg;
2° inzamelaar, handelaar of makelaar van niet gevaarlijke afvalstoffen.
§ 2. Is niet onderworpen aan de registratie voor de inzamelactiviteit die plaats vindt op zijn site:
1° de houder van een milieuvergunning voor een inzamel- en/of een verwerkingsinrichting van niet gevaarlijke afvalstoffen;
2° de uitbater van een inzamelinrichting vallend onder artikel 3.5.15 ]1.
----------
(1)<BESL 2022-06-23/14, art. 1.16, 005; Inwerkingtreding : 08-08-2022>
```

### brussels-brudalex-2016 p-e0ae56c2d3660ab939ebfab0 (context by lk-a3e9bd53-e4d7-4502-be54-3908c44683f1)

```text
Art. 3.1.2.[1 Erkenning
§ 1. Laat zich erkennen volgens de voorwaarden van de ordonnantie milieuvergunningen en de voorwaarden van de huidige titel, de natuurlijke of rechtspersoon die activiteiten uitoefent als inzamelaar, handelaar of makelaar van gevaarlijke afvalstoffen.
§ 2. Is niet onderworpen aan de erkenning voor de inzamelactiviteit die plaats vindt op zijn site:
1° de houder van een milieuvergunning voor een inzamel- en/of een verwerkingsinrichting van gevaarlijke afvalstoffen;
2° de uitbater van een inzamelinrichting vallend onder artikel 3.5.15 ]1.
----------
(1)<BESL 2022-06-23/14, art. 1.17, 005; Inwerkingtreding : 08-08-2022>
Afdeling 2. - Gemeenschappelijke bepalingen voor de registratie-, erkenning- en milieuvergunningsaanvraagprocedures
```

### brussels-air-climate-energy-code-2013 p-8c0ccfba0629ed69f254b5a4 (cited by lk-ac1f7adc-23b8-4030-bc88-006026a6590b)

```text
Art. 2.2.3.§ 1. De Regering bepaalt de EPB-eisen waaraan de nieuwe EPB-eenheden [2 , de met nieuw gelijkgestelde EPB-eenheden,]2 alsook de zwaar en eenvoudig gerenoveerde EPB-eenheden moeten voldoen. Deze vereisten [2 ...]2 het kostenoptimaal niveau, dat wordt vastgesteld op basis van de geraamde economische levensduur van de EPB-eenheid of één van de elementen ervan.
§ 2. Bij het bepalen van de EPB-eisen, mag de Regering een onderscheid maken tussen verschillende categorieën van EPB-eenheden, rekening houdend met de bestemming, de uitgevoerde werken en de omvang.
De EPB-eisen mogen voor de volledige gerenoveerde EPB-eenheid worden vastgelegd of enkel voor de gerenoveerde systemen of onderdelen.
De EPB-eisen worden ten laatste om de vijf jaar herzien en, in voorkomend geval, aangepast aan de technische vooruitgang.
De EPB-eisen op het vlak van energieprestatie worden uitgedrukt in kWh/m2 per jaar.
De EPB-eisen beoogd in § 1 mogen ook slaan op de inrichtingen die het beheer van de energiebehoefte van de EPB-eenheid verbeteren.
§ 3. [2 § 3. Bij het bepalen van de EPB-eisen, mag de Regering een onderscheid maken tussen verschillende categorieën van EPB-eenheden, rekening houdend met de bestemming, de uitgevoerde werken en de omvang.
De EPB-eisen mogen worden vastgelegd op een algemeen niveau voor de gehele EPB-eenheid of specifiek voor de elementen van de EPB-eenheid.
De EPB-eisen worden ten laatste om de vijf jaar herzien en, in voorkomend geval, aangepast aan de technische vooruitgang.]2
[2 § 4. Vanaf 31 december 2020, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen "zero energieverbruik".
Vanaf 31 december 2029, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen zero emissie.]2
[2 § 5. Indien de Regering een geval van overmacht vaststelt dat de naleving van de EPB-eisen, bedoeld in de vorige paragrafen of bepaald door de Regering krachtens deze bepalingen, onmogelijk maakt, rekening houdend met het onvoorzienbare en onvermijdelijke karakter van de belemmering, stelt zij het Parlement hiervan op de hoogte en kan de uitvoering van deze verplichtingen door het Parlement na evaluatie worden opgeschort voor de duur van de onmogelijkheid.]2
----------
(1)<ORD 2018-07-23/10, art. 6, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2024-03-07/16, art. 16, 017; Inwerkingtreding : 01-04-2024>
Art. 2_2.3.TOEKOMSTIG_RECHT.
§ 1. De Regering bepaalt de EPB-eisen waaraan de nieuwe EPB-eenheden [2 , de met nieuw gelijkgestelde EPB-eenheden,]2 alsook de zwaar en eenvoudig gerenoveerde EPB-eenheden moeten voldoen. Deze vereisten [2 ...]2 het kostenoptimaal niveau, dat wordt vastgesteld op basis van de geraamde economische levensduur van de EPB-eenheid of één van de elementen ervan.
§ 2. [3 De Regering legt de EPB-eisen vast waaraan de EPB-eenheden binnen tien en twintig jaar na de inwerkingtreding van deze bepaling moeten voldoen. De EPB-eenheden in de gebouwencategorie onder bijlage 2.1, 5, a), van dit Wetboek voldoen minstens aan een primair energieverbruik dat lager ligt of gelijk is aan 275 kWh/m2 per jaar binnen tien jaar en of ten laatste in 2033 en aan 150 kWh/m2 per jaar binnen twintig jaar na de inwerkingtreding van deze bepaling.]3.
§ 3. [2 § 3. Bij het bepalen van de EPB-eisen, mag de Regering een onderscheid maken tussen verschillende categorieën van EPB-eenheden, rekening houdend met de bestemming, de uitgevoerde werken en de omvang.
De EPB-eisen mogen worden vastgelegd op een algemeen niveau voor de gehele EPB-eenheid of specifiek voor de elementen van de EPB-eenheid.
```

### brussels-air-climate-energy-code-2013 p-6b351b6cae18f3f71ec40ac3 (context by lk-ac1f7adc-23b8-4030-bc88-006026a6590b)

```text
De EPB-eisen worden ten laatste om de vijf jaar herzien en, in voorkomend geval, aangepast aan de technische vooruitgang.]2
[2 § 4. Vanaf 31 december 2020, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen "zero energieverbruik".
Vanaf 31 december 2029, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen zero emissie.]2
[2 § 5. Indien de Regering een geval van overmacht vaststelt dat de naleving van de EPB-eisen, bedoeld in de vorige paragrafen of bepaald door de Regering krachtens deze bepalingen, onmogelijk maakt, rekening houdend met het onvoorzienbare en onvermijdelijke karakter van de belemmering, stelt zij het Parlement hiervan op de hoogte en kan de uitvoering van deze verplichtingen door het Parlement na evaluatie worden opgeschort voor de duur van de onmogelijkheid.]2
----------
(1)<ORD 2018-07-23/10, art. 6, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2024-03-07/16, art. 16, 017; Inwerkingtreding : 01-04-2024>
(3)<ORD 2024-03-07/16, art. 16,§2, 017; Inwerkingtreding : onbepaald >
```

### brussels-air-climate-energy-code-2013 p-66b43cfa6486f437b0e49556 (cited by lk-ac1f7adc-23b8-4030-bc88-006026a6590b)

```text
Art. 2.2.4.§ 1. De [2 ...]2 EPB-eenheden kunnen vooraf een volledige of gedeeltelijke afwijking van de EPB-eisen bekomen wanneer de gedeeltelijke of volledige naleving van die eisen technisch, functioneel of economisch niet haalbaar is.
§ 2. De verzoeken tot afwijking [2 aan de EPB-eisen bedoeld in artikel 2.2.3, § 1,]2 worden ingediend bij de overheid waaraan de kennisgeving van het begin van de werkzaamheden bedoeld in artikel 2.2.8 wordt bezorgd en dit vóór het indienen van de kennisgeving van het begin van de werkzaamheden.
De Regering bepaalt de procedure voor het onderzoek van de aanvragen tot het bekomen van een afwijking en bepaalt de criteria en drempels voor het toekennen van die afwijking.
De afwijkingen worden toegekend door [1 Leefmilieu Brussel]1 of de vergunningverlenende overheid. Ze kunnen het voorwerp uitmaken van hoger beroep bij het Milieucollege behalve als de uitreikende overheid de Regering is. De modaliteiten van het hoger beroep worden vastgelegd door de Regering.
§ 3. De toekenning van een afwijking van een EPB-eis ontheft de aanvrager niet van de andere verplichtingen die onderhavig Wetboek oplegt.
§ 4. Voor de goederen die krachtens het BWRO beschermd zijn of ingeschreven staan op de bewaarlijst en die het voorwerp uitmaken van renovatie, mag de uitreikende overheid gedeeltelijk of volledig afwijken van de eisen voorzien in artikel 2.2.3 binnen het kader van de toekenning van de vergunning, in het geval dat het volledig naleven van die eisen het behoud van het beschermde erfgoed op het spel zet. De toekenning van de afwijking wordt via elektronische weg meegedeeld aan [1 Leefmilieu Brussel]1.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(2)<ORD 2024-03-07/16, art. 17, 017; Inwerkingtreding : 01-04-2024>
Art. 2_2.4.TOEKOMSTIG_RECHT.
§ 1. De [2 ...]2 EPB-eenheden kunnen vooraf een volledige of gedeeltelijke afwijking van de EPB-eisen bekomen wanneer de gedeeltelijke of volledige naleving van die eisen technisch, functioneel of economisch niet haalbaar is.
§ 2. De verzoeken tot afwijking [2 aan de EPB-eisen bedoeld in artikel 2.2.3, § 1,]2 worden ingediend bij de overheid waaraan de kennisgeving van het begin van de werkzaamheden bedoeld in artikel 2.2.8 wordt bezorgd en dit vóór het indienen van de kennisgeving van het begin van de werkzaamheden.
[3 De verzoeken tot afwijking aan de EPB-eisen bedoeld in artikel 2.2.3, § 2, en in artikel 2.4.2, § 1, derde lid, worden ingediend bij Leefmilieu Brussel en dit één jaar vóór de termijn om aan deze eisen te voldoen.]3
De Regering bepaalt de procedure voor het onderzoek van de aanvragen tot het bekomen van een afwijking en bepaalt de criteria en drempels voor het toekennen van die afwijking.
De afwijkingen worden toegekend door [1 Leefmilieu Brussel]1 of de vergunningverlenende overheid. Ze kunnen het voorwerp uitmaken van hoger beroep bij het Milieucollege behalve als de uitreikende overheid de Regering is. De modaliteiten van het hoger beroep worden vastgelegd door de Regering.
§ 3. De toekenning van een afwijking van een EPB-eis ontheft de aanvrager niet van de andere verplichtingen die onderhavig Wetboek oplegt.
§ 4. Voor de goederen die krachtens het BWRO beschermd zijn of ingeschreven staan op de bewaarlijst en die het voorwerp uitmaken van renovatie, mag de uitreikende overheid gedeeltelijk of volledig afwijken van de eisen voorzien in artikel 2.2.3 binnen het kader van de toekenning van de vergunning, in het geval dat het volledig naleven van die eisen het behoud van het beschermde erfgoed op het spel zet. De toekenning van de afwijking wordt via elektronische weg meegedeeld aan [1 Leefmilieu Brussel]1.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(2)<ORD 2024-03-07/16, art. 17, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013-fr p-1f595977dc6adebd2ba29f12 (context by lk-ac1f7adc-23b8-4030-bc88-006026a6590b)

```text
Art. 2.2.2.§ 1er. Le Gouvernement fixe les méthodes de calcul de la performance énergétique [1 , des émissions opérationnelles de gaz à effet de serre et du PRP]1 des unités PEB sur la base des éléments figurant à l'annexe 2.1.
§ 2. Le Gouvernement peut déterminer que des unités PEB qui font usage de concepts ou de technologies de construction, qui ne sont pas pris en considération par les méthodes fixées par le Gouvernement en vertu du paragraphe premier, peuvent appliquer une méthode de calcul alternative. Le Gouvernement détermine les principes qui régissent les méthodes de calcul alternatives et les catégories d'unités PEB pouvant en bénéficier.
§ 3. Le Gouvernement établit l'ensemble des lignes directrices et des critères nécessaires au calcul de la performance énergétique [1 , des émissions opérationnelles de gaz à effet de serre et du PRP]1 des unités PEB et du respect des exigences PEB.
----------
(1)<ORD 2024-03-07/16, art. 13, 017; En vigueur : 01-04-2024>
Section 3. - Exigences PEB [1 ...]1
----------
(1)<ORD 2024-03-07/16, art. 14, 017; En vigueur : 01-04-2024>
Sous-section 1re.
<Abrogé par ORD 2024-03-07/16, art. 15, 017; En vigueur : 01-04-2024>
```

### brussels-air-climate-energy-code-2013-fr p-59c84c14522281fe9d5f0686 (cited by lk-ac1f7adc-23b8-4030-bc88-006026a6590b)

```text
Art. 2.2.3.§ 1er. Le Gouvernement détermine les exigences PEB auxquelles doivent répondre les unités PEB neuves, [2 les unités PEB assimilées à du neuf,]2 les unités PEB rénovées lourdement et les unités PEB rénovées simplement. Ces exigences [2 sont au minimum aussi strictes que le niveau de coût optimum]2, lequel est fixé en prenant en considération la durée de vie économique estimée de l'unité PEB ou de l'un de ses éléments.
§ 2. Lorsqu'il fixe des exigences PEB, le Gouvernement peut faire une distinction entre différentes catégories d'unités PEB en tenant compte de l'affectation, des travaux réalisés et de la taille.
Les exigences PEB peuvent être fixées soit pour l'ensemble de l'unité PEB rénovée, soit pour les seuls systèmes ou composants rénovés.
Les exigences PEB sont revues au plus tard tous les cinq ans et le cas échéant adaptées aux progrès techniques.
Les exigences PEB en matière de performance énergétique sont exprimées en kWh/m2 par an.
Les exigences PEB visées au § 1er peuvent également porter sur les dispositifs qui améliorent la gestion de la demande d'énergie de l'unité PEB.
§ 3. [2 Lorsqu'il fixe des exigences PEB, le Gouvernement peut faire une distinction entre différentes catégories d'unités PEB en tenant compte de l'affectation, des travaux réalisés et de la taille.
Les exigences PEB peuvent être fixées soit avec un niveau global pour l'ensemble de l'unité PEB soit spécifiquement sur les éléments de l'unité PEB.
Les exigences PEB sont revues au plus tard tous les cinq ans et le cas échéant adaptées aux progrès techniques.]2.
[2 § 4. A partir du 31 décembre 2020, les unités PEB neuves répondent aux exigences PEB consommation " zéro énergie ".
A partir du 31 décembre 2029, les unités PEB neuves répondent aux exigences PEB zéro émission.]2
[2 § 5. Si le Gouvernement constate un cas de force majeure qui rend impossible le respect des exigences PEB visées dans les paragraphes précédents ou déterminées par le Gouvernement en vertu de ces dispositions, en tenant compte du caractère imprévisible et inévitable de l'obstacle au respect, il en informe le Parlement et l'exécution de ces obligations peut être suspendue par le Parlement après évaluation pendant la durée de l'impossibilité.]2
----------
(1)<ORD 2018-07-23/10, art. 6, 007; En vigueur : 01-01-2019>
(2)<ORD 2024-03-07/16, art. 16, 017; En vigueur : 01-04-2024>
Art. 2_2.3.DROIT_FUTUR.
§ 1er. Le Gouvernement détermine les exigences PEB auxquelles doivent répondre les unités PEB neuves, [2 les unités PEB assimilées à du neuf,]2 les unités PEB rénovées lourdement et les unités PEB rénovées simplement. Ces exigences [2 sont au minimum aussi strictes que le niveau de coût optimum]2, lequel est fixé en prenant en considération la durée de vie économique estimée de l'unité PEB ou de l'un de ses éléments.
§ 2. [3 Le Gouvernement détermine les exigences PEB à atteindre par les unités PEB dans les dix et vingt ans de l'entrée en vigueur de la présente disposition. Les unités PEB rentrant dans la catégorie de bâtiment visée à l'annexe 2.1, 5, a), du présent Code répondent au minimum à une consommation d'énergie primaire inférieure ou égale à 275 kWh/m2 par an dans les dix ans ou au plus tard en 2033 et à 150 kWh/m2 par an dans les vingt ans de l'entrée en vigueur de la présente disposition.]3
§ 3. [2 Lorsqu'il fixe des exigences PEB, le Gouvernement peut faire une distinction entre différentes catégories d'unités PEB en tenant compte de l'affectation, des travaux réalisés et de la taille.
Les exigences PEB peuvent être fixées soit avec un niveau global pour l'ensemble de l'unité PEB soit spécifiquement sur les éléments de l'unité PEB.
```

### brussels-air-climate-energy-code-2013-fr p-48047466ae034bfd8e6af74d (context by lk-ac1f7adc-23b8-4030-bc88-006026a6590b)

```text
Les exigences PEB sont revues au plus tard tous les cinq ans et le cas échéant adaptées aux progrès techniques.]2.
[2 § 4. A partir du 31 décembre 2020, les unités PEB neuves répondent aux exigences PEB consommation " zéro énergie ".
A partir du 31 décembre 2029, les unités PEB neuves répondent aux exigences PEB zéro émission.]2
[2 § 5. Si le Gouvernement constate un cas de force majeure qui rend impossible le respect des exigences PEB visées dans les paragraphes précédents ou déterminées par le Gouvernement en vertu de ces dispositions, en tenant compte du caractère imprévisible et inévitable de l'obstacle au respect, il en informe le Parlement et l'exécution de ces obligations peut être suspendue par le Parlement après évaluation pendant la durée de l'impossibilité.]2
----------
(1)<ORD 2018-07-23/10, art. 6, 007; En vigueur : 01-01-2019>
(2)<ORD 2024-03-07/16, art. 16, 017; En vigueur : 01-04-2024>
(3)<ORD 2024-03-07/16, art. 16, 017; En vigueur : indéterminée >
```

### brussels-air-climate-energy-code-2013 p-cc8d884dd5121ab7d2c7d0e8 (cited by lk-bea1a633-0cf2-4fd2-9b86-8632dbb90247)

```text
Art. 2.2.7.§ 1. Wanneer het project waarvoor een [5 aanvraag van een stedenbouwkundige vergunning]5 is ingediend uit één of [4 meerdere nieuwe, met nieuw gelijkgestelde of zwaar gerenoveerde EPB-eenheden bestaat]4, verricht de EPB-adviseur [3 een haalbaarheidsstudie naar de technische, milieugerelateerde en economische haalbaarheid van eventuele alternatieve systemen, met een hoog rendement, waarvan minstens de systemen die gebruik maken van energie uit hernieuwbare bronnen]3.
[3 ...]3
De EPB-adviseur maakt de haalbaarheidsstudie over aan de aanvrager vooraleer de aanvraag wordt ingediend.
[4 In dit verband onderzoekt de EPB-deskundige hoe het potentieel voor de productie van zonne-energie kan worden geoptimaliseerd op basis van de zonne-instraling op de site, zodat vervolgens rendabele zonnetechnologieën kunnen worden geplaatst.]4
§ 2. [3 ...]3
§ 3. De Regering definieert de inhoud van de haalbaarheidsstudie [3 ...]3 en kan de draagwijdte ervan beperken in functie van kosten-batencriteria en de kenmerken van de nieuwe [4 , met nieuw gelijkgestelde]4 of zwaar gerenoveerde EPB-eenheid.
In afwijking van § 1, kan [2 Leefmilieu Brussel]2 een algemene haalbaarheidsstudie verrichten waarvan het de resultaten aan de aanvrager bezorgt.
§ 4. [3 Wanneer het project waarvoor een [5 aanvraag van een stedenbouwkundige vergunning]5 werd ingediend bestaat uit één of meerdere nieuwe [4 , met nieuw gelijkgestelde]4 of zwaar gerenoveerde EPB-eenheden, besteedt het ontwerpteam bij de opstelling van het ontwerp aandacht aan de problematiek van een gezond binnenklimaat, [4 klimaatverandering,]4 brandveiligheid en risico's in verband met intense seismische activiteit.]3
----------
(1)<ORD 2018-07-23/10, art. 8, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2020-12-18/18, art. 9, 011; Inwerkingtreding : 21-01-2021>
(4)<ORD 2024-03-07/16, art. 29, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
Art. 2_2.7.TOEKOMSTIG_RECHT.
§ 1. Wanneer het project waarvoor een [5 aanvraag van een stedenbouwkundige vergunning]5 is ingediend uit één of [4 meerdere nieuwe, met nieuw gelijkgestelde of zwaar gerenoveerde EPB-eenheden bestaat]4, verricht de [6 EPB-deskundige]6 [3 een haalbaarheidsstudie naar de technische, milieugerelateerde en economische haalbaarheid van eventuele alternatieve systemen, met een hoog rendement, waarvan minstens de systemen die gebruik maken van energie uit hernieuwbare bronnen]3.
[3 ...]3
De [6 EPB-deskundige]6 maakt de haalbaarheidsstudie over aan de aanvrager vooraleer de aanvraag wordt ingediend.
[4 In dit verband onderzoekt de EPB-deskundige hoe het potentieel voor de productie van zonne-energie kan worden geoptimaliseerd op basis van de zonne-instraling op de site, zodat vervolgens rendabele zonnetechnologieën kunnen worden geplaatst.]4
§ 2. [3 ...]3
```

### brussels-air-climate-energy-code-2013 p-c3eeee1ed92ccf89523e8a19 (context by lk-bea1a633-0cf2-4fd2-9b86-8632dbb90247)

```text
§ 3. De Regering definieert de inhoud van de haalbaarheidsstudie [3 ...]3 en kan de draagwijdte ervan beperken in functie van kosten-batencriteria en de kenmerken van de nieuwe [4 , met nieuw gelijkgestelde]4 of zwaar gerenoveerde EPB-eenheid.
In afwijking van § 1, kan [2 Leefmilieu Brussel]2 een algemene haalbaarheidsstudie verrichten waarvan het de resultaten aan de aanvrager bezorgt.
§ 4. [3 Wanneer het project waarvoor een [5 aanvraag van een stedenbouwkundige vergunning]5 werd ingediend bestaat uit één of meerdere nieuwe [4 , met nieuw gelijkgestelde]4 of zwaar gerenoveerde EPB-eenheden, besteedt het ontwerpteam bij de opstelling van het ontwerp aandacht aan de problematiek van een gezond binnenklimaat, [4 klimaatverandering,]4 brandveiligheid en risico's in verband met intense seismische activiteit.]3
----------
(1)<ORD 2018-07-23/10, art. 8, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2020-12-18/18, art. 9, 011; Inwerkingtreding : 21-01-2021>
(4)<ORD 2024-03-07/16, art. 29, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
(6)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 3. [1 ...]1
----------
(1)<ORD 2024-03-07/16, art. 30, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-brudalex-2016 p-da344e4a8db687faaa2292fa (context by lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587)

```text
1. een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 8 van titel IV heeft voldaan, met uitzondering van een gerecycleerd granulaat in een tijdelijke toepassing zoals bedoeld in artikel 4.8.1 § 4;
2. een grond die of een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 9 van titel IV heeft voldaan.
§ 2. Gerecycleerde granulaten en gronden die niet zijn gebruikt in overeenstemming met het granulaten- of grondbeheerrapport voor de betrokken partij opgesteld door de uitbater van de breker, verliezen de einde-afvalfase.]1
----------
(1)<BESL 2024-10-24/16, art. 1.15, 006; Inwerkingtreding : 13-08-2027>
HOOFDSTUK 7. - Gescheiden inzameling van afvalstoffen andere dan huishoudelijke
```

### brussels-brudalex-2016 p-3e7cb22a324b8c7f6f9c008c (cited by lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587)

```text
Art. 3.7.1.§ 1.[1 . Conform artikel 19 van de ordonnantie afvalstoffen sorteert de afvalstoffenhouder van andere dan huishoudelijke afvalstoffen de volgende stromen:
1. afvalstoffen van PMD-verpakkingen zonder inhoud met een maximumvolume van 8 liter: plastic verpakkingen, metalen verpakkingen en drankkartons;
2. afvalstoffen van papier en karton, droog en proper;
3. afvalstoffen van kleurloos en gekleurd verpakkingsglas;
4. bioafval bestaande uit volgende fracties:
a) biologisch afbreekbaar tuin- en parkafval;
b) levensmiddelen- en keukenafval van kantoren, restaurants, groothandel, kantines, cateringfaciliteiten en winkels en vergelijkbare afvalstoffen van de levensmiddelenindustrie;
5. gevaarlijke afvalstoffen;
6. afvalstoffen die selectief ingezameld moeten worden in het kader van de uitgebreide producentenverantwoordelijkheid conform titel II van dit besluit en de afgewerkte voedingsolie en -vetten;
7. textielafvalstoffen;
8. metaalafvalstoffen;
9. houtafvalstoffen;
10. afvalstoffen van harde kunststoffen;
11. afvalstoffen van geëxpandeerd polystyreen;
12. afvalstoffen van plasticfolie andere dan de afvalstoffen bedoeld in punt 1;
13. afvalstoffen van plastic spanbanden;
14. dierlijke bijproducten, andere dan de afvalstoffen bedoeld in punten 4 en 6, volgens de bepalingen van hoofdstuk 5 van titel IV;
15. risicohoudende afvalstoffen van de zorg, volgens de bepalingen van hoofdstuk 7 van titel IV;
16. puin]1.
§ 2. De afvalstoffenhouder sorteert de afvalstoffen opgenomen in hoofdstuk 17 van de lijst van afvalstoffen of vervoert ze of laat ze vervoeren naar een toegelaten verwerkingsinrichting voor uitsortering.
```

### brussels-brudalex-2016 p-8a8c23d6a792ded19845b76e (cited by lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587)

```text
§ 3. De houder van afvalstoffen geproduceerd op bouw- en afbraakwerven die niet meldings- of milieuvergunningsplichtig zijn in de zin van de ordonnantie milieuvergunningen, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen.
§ 4. De houder van afvalstoffen die aan boord van voertuigen, treinen, vliegtuigen en schepen zijn ontstaan, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen.
----------
(1)<BESL 2022-06-23/14, art. 1.29, 005; Inwerkingtreding : 08-08-2022>
```

### brussels-brudalex-2016 p-8965177a059f3d222a656328 (context by lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587)

```text
Art. 3.7.2.[1 De verschillende afvalstromen bedoeld in artikel 3.7.1 § 1 en ingezameld in het Brussels Hoofdstedelijk Gewest, mogen in dezelfde container of in hetzelfde vervoersmiddel verzameld worden, voor zover deze stromen van elkaar gescheiden worden in verschillende houders.]1
----------
(1)<BESL 2024-10-24/16, art. 1.17, 006; Inwerkingtreding : 01-08-2025>
HOOFDSTUK 8. - Verbranding van afvalstoffen
Afdeling 1. - Het energetisch rendement
```

### brussels-air-climate-energy-code-2013 p-8d0cf4dedf8512d0ccad99de (context by lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31)

```text
Art. 2.2.27. [1 anaf 1 september 2021 is het verboden kolengestookte warmtegeneratoren te plaatsen voor de verwarming van lokalen en/of voor de productie van sanitair warm water. ]1
----------
(1)<Ingevoegd bij ORD 2021-06-17/10, art. 20, 012; Inwerkingtreding : 05-07-2021>
```

### brussels-air-climate-energy-code-2013 p-0634cd19e3681d8de4af853d (cited by lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31)

```text
Art. 2.2.28.[1 ]1§ 1. [2 Elke verwarmingsketel aangedreven met vloeibare brandstof die nss 1 juni 2025 wordt geïnstalleerd, moet aan de volgende voorwaarden voldoen:
1° hij wordt uitsluitend aangedreven door een hernieuwbare vloeibare brandstof; en
2° zijn thermisch rendement en zijn deeltjesuitstoot zijn gelijkwaardig aan die van gascondensatieketels.
Voor de toepassing van dit artikel wordt onder "hernieuwbare vloeibare brandstof" verstaan: een vloeibare brandstof voor verwarming die uitsluitend gemaakt is op basis van biomassa en die voldoet aan de duurzaamheidscriteria aangetoond in overeenstemming met de krachtens artikel 28 van de ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk Gewest opgestelde bepalingen]2.
[2 § 1/1. Vanaf 1 januari 2025 beantwoorden de verwarmingssystemen van een project waarvoor een aanvraag van een stedenbouwkundige vergunning is ingediend, dat uitsluitend uit één of meerdere nieuwe of met nieuw gelijkgestelde EPB-eenheden bestaat, aan de volgende voorwaarden:
1° hun warmtegeneratoren voldoen aan de eisen inzake ecodesign en produceren warmte enkel vanaf elektriciteit en/of energie uit hernieuwbare bronnen;
2° en/of ze zijn aangesloten op een efficiënt thermisch energienet zoals bepaald door de Regering.
Vanaf 1 januari 2030 beantwoorden de verwarmingssystemen van een project zoals vermeld in het eerste lid, dat ook of uitsluitend uit één of meerdere zwaar gerenoveerde EPB-eenheden bestaat, aan de in het eerste lid genoemde voorwaarden.]2
[2 § 1/2. Onverminderd de voorgaande paragrafen, kunnen voorwaarden gericht op het beperken van de plaatsing en het gebruik van inefficiënte warmtegeneratoren, in termen van energierendement of deeltjesuitstoot, worden vastgelegd door de Regering die ze naargelang de categorie, de ouderdom en de grootte van de uitrusting kan onderscheiden.]2
§ 2. [2 De Regering bepaalt de afwijkingscriteria, wanneer de naleving van de in de voorgaande paragrafen genoemde voorwaarden technisch, economisch of functioneel niet haalbaar is]2.
De verzoeken tot afwijking worden bij Leefmilieu Brussel ingediend.
De Regering [2 ...]2 bepaalt de onderzoeksprocedure voor de verzoeken tot afwijking.
De Regering organiseert de wijze waarop beroep kan worden ingesteld tegen de afwezigheid van een beslissing binnen de voorziene termijn of tegen de beslissing van Leefmilieu Brussel tot weigering van de afwijking, rekening houdend met de volgende elementen :
1° het beroep wordt aangetekend bij het Milieucollege ;
2° het beroep dient binnen dertig werkdagen na de ontvangst van de kennisgeving van de beslissing of na het verstrijken van de termijn om een uitspraak te doen aan het Milieucollege te worden gericht per aangetekend schrijven ;
3° de beslissing van het Milieucollege wordt aan de indiener bekendgemaakt binnen zestig dagen na de instellingsdatum van het beroep ;
4° wanneer er binnen deze termijn geen beslissing wordt bekendgemaakt, wordt de aangevochten beslissing, zij het stilzwijgend, als bevestigd beschouwd ;
5° de indiener of zijn raadsman, alsook de overheidsdienst die de beslissing heeft genomen waartegen beroep werd aangetekend, worden op hun verzoek gehoord door het Milieucollege. Wanneer de partijen gehoord worden, wordt de termijn bedoeld in punt 3° verlengd tot vijfenzeventig dagen ;
6° de termijn voor de kennisgeving van de beslissing van het Milieucollege wordt verlengd met vijfenveertig dagen wanneer het beroep wordt ingediend in de periode van 15 juni tot 15 augustus ;
7° de beslissing van het Milieucollege vervangt de beslissing die bij hem aanhangig is gemaakt.
```

### brussels-air-climate-energy-code-2013 p-7fc381cf4484761ac2c48e5c (context by lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31)

```text
----------
(1)<Ingevoegd bij ORD 2021-06-17/10, art. 28, 012; Inwerkingtreding : 05-07-2021>
(2)<ORD 2024-03-07/16, art. 45, 017; Inwerkingtreding : 01-04-2024>
HOOFDSTUK 7. [1 Energiezuinig-heidsmaatregelen]1
----------
(1)<Ingevoegd bij ORD 2025-02-13/04, art. 4, 020; Inwerkingtreding : 18-02-2025>
```

### brussels-brudalex-2016 p-0aedfed1d7dd2a6349244ca2 (context by lk-d90dd894-fefb-408b-a6da-1ebada24907f)

```text
Art. 2.4.6. § 1. De producenten van batterijen en accu's zijn verantwoordelijk voor de financiering van de inzameling, de verwerking en de recyclage van de afvalstoffen van alle batterijen en van alle accu's, ongeacht wanneer die in de handel werden gebracht.
Zij dragen ook de kosten van de voorlichtingscampagnes ten behoeve van de consumenten die handelen over de preventie, de inzameling, de verwerking en de recyclage van de afgedankte batterijen en accu's.
§ 2. De producenten en de gebruikers van industriële en autobatterijen en -accu's mogen overeenkomsten sluiten waarin andere dan de in lid 1 bedoelde financieringsregelingen worden gestipuleerd.
Onderafdeling 5. - Doelstellingen
```

### brussels-brudalex-2016 p-582efe46fc005c0d30e5ae21 (context by lk-e2931d9f-220b-4ee2-8410-2bdfc2a0b902)

```text
Art. 2.4.23. De uitgebreide producentenverantwoordelijkheid is van toepassing op afgewerkte huishoudelijke en andere dan huishoudelijke oliën.
Onderafdeling 2. - Terugnameplicht
```

### brussels-brudalex-2016 p-b2e7bf6ce6861c880672ded8 (cited by lk-e2931d9f-220b-4ee2-8410-2bdfc2a0b902)

```text
Art. 2.4.24. § 1. De producent moet gratis de afgewerkte olie terugnemen die aan de distributeurs en de kleinhandelaars werd geleverd.
Hij bouwt een gratis inzamelnetwerk uit met een voldoende groot aantal inzamelpunten die evenwichtig geografisch verspreid zijn over het Brussels Hoofdstedelijk Gewest.
§ 2. In afwijking van artikel 2.2.3 van deze titel zijn de kleinhandelaars in nieuwe oliën die op een zichtbare plaats in al hun verkooppunten duidelijk leesbare informatie verstrekken over de door de producenten ingerichte inzamelpunten, niet verplicht om de huishoudelijke afgewerkte oliën die hen door een consument worden teruggebracht, te aanvaarden.
§ 3. De producent moet de afgewerkte huishoudelijke olie die ingezameld werd door de publiekrechtelijke rechtspersonen die territoriaal verantwoordelijk zijn voor het beheer van huishoudelijke afvalstoffen, gratis terugnemen en ze in een hiertoe vergunde inrichting laten verwerken.
§ 4. In afwijking op artikel 2.2.3 § 1er, moeten de distributeur en de kleinhandelaar zoals vermeld in huidig artikel, niet de door hen aanvaardde afvalstoffen teruggeven aan de producent.
§ 5. De inzameling van afgewerkte oliën uit beroepsactiviteiten gebeurt door dat de beroepsgebruikers deze toevertrouwen aan vergunde inzamelaars, vergunde inzamelinstallaties of vergunde verwerkingsbedrijven.
§ 6. De producent is verplicht alle afgewerkte oliën afkomstig van de demonteercentra en de centra voor vernietiging en recycling van afgedankte voertuigen terug te nemen.
Onderafdeling 3. - Verwerking
```

### brussels-brudalex-2016 p-a016ae5210d6f3a8a55b2e6e (context by lk-e2931d9f-220b-4ee2-8410-2bdfc2a0b902)

```text
Art. 2.4.25. De producent waarborgt dat de afgewerkte oliën bij voorkeur door regeneratie of hergebruik worden gevaloriseerd met inachtneming van de doelstellingen vermeld in artikel 2.4.29.
De overige afgewerkte oliën worden voor energieterugwinning verwerkt in een hiertoe vergunde installatie.
Onderafdeling 4. - Financiering
```

### brussels-brudalex-2016 p-f6480217b69e525573532d8a (context by lk-eda75a99-6e52-4f3a-9940-1963623c0596)

```text
Art. 3.5.14. Informatiebord
Tenzij anders bepaald in de milieuvergunning van de inzamel- of verwerkingsinrichting en behalve in het geval dat in de inrichting uitsluitend afvalstoffen afkomstig van de eigen bedrijfsactiviteiten worden verwerkt, wordt bij de ingang een informatiebord van minstens 1 m grootte aangebracht waarop duidelijk leesbaar volgende vermeldingen voorkomen:
1. een beschrijving van de activiteiten van de inrichting;
2. naam, adres, ondernemingsnummer en het telefoonnummer van de uitbater;
3. vervaldatum van de vergunning: "Vergund tot ...";
4. normale openingsuren;
5. bij brand of onheil: telefoonnummer van de brandweerdiensten.
Afdeling 3. - Bepalingen voor sommige inzamelinrichtingen van afvalstoffen
```

### brussels-brudalex-2016 p-7747ef2999515141f34a33d4 (cited by lk-eda75a99-6e52-4f3a-9940-1963623c0596)

```text
Art. 3.5.15.[1 De bepalingen van huidige afdeling zijn enkel van toepassing op de hieronder vermelde inrichtingen gelegen in het Brussels Hoofdstedelijk Gewest die het inzamelen van afvalstoffen als nevenactiviteit uitoefenen:
1° De inzamelinrichting van afvalstoffen afkomstig van verschillende uitbatingszetels van eenzelfde natuurlijke of rechtspersoon, onder de volgende voorwaarden:
1. de inrichting en de verschillende uitbatingszetels beschikken over één en hetzelfde ondernemingsnummer;
2. een lijst wordt bijgehouden van de uitbatingszetels waarvan afvalstoffen ingezameld worden.
2° [...]
3° De inzamelinrichting van afvalstoffen afkomstig van verschillende natuurlijke en rechtspersonen die gevestigd zijn op hetzelfde bedrijventerrein, onder de volgende voorwaarden:
1. de afvalstoffen zijn geen gevaarlijke afvalstoffen of zijn dierlijke bijproducten bepaald in artikel 4.5.1. § 3;
2. een lijst wordt bijgehouden van de natuurlijke of rechtspersonen waarvan afvalstoffen ingezameld worden.
4° De inzamelinrichting van afvalstoffen afkomstig van andere afvalstoffenhouders, onder de volgende voorwaarden:
1. de ingezamelde afvalstoffen zijn van dezelfde soort en afkomstig van eenzelfde sector als degene van de inrichting of de ingezamelde afvalstoffen zijn de dierenkadavers bepaald in artikel 4.5.1. § 3;
2. de hoeveelheid ingezamelde afvalstoffen bedraagt per afgifte maximaal 500 kg;
3. een lijst wordt bijgehouden van de natuurlijke of rechtspersonen waarvan afvalstoffen ingezameld worden.
5° De exploitatiezetel van de kleinhandelaar waar afvalstoffen in het kader van de uitgebreide producentenverantwoordelijkheid, volgens titel II worden teruggenomen. De afvalstoffen worden rechtstreeks aangebracht door de consument.
6° De exploitatiezetel van de kleinhandelaar waar afvalstoffen worden teruggenomen buiten het kader van de uitgebreide producentenverantwoordelijkheid. De afvalstoffen zijn van gelijke aard als de verkochte producten en worden rechtstreeks aangebracht door de consument ]1.
----------
(1)<BESL 2022-06-23/14, art. 1.27, 005; Inwerkingtreding : 08-08-2022>
```

### brussels-brudalex-2016 p-05e60dcd546793525364c452 (cited by lk-eda75a99-6e52-4f3a-9940-1963623c0596)

```text
Art. 3.5.16. § 1. Onverminderd de verplichting een toelating te verkrijgen voor de opslagplaats van afvalstoffen, is de inrichting vallend onder deze afdeling vrijgesteld van de verplichting tot het verkrijgen van een toelating als een inrichting voor het inzamelen van afvalstoffen.
§ 2. Deze inrichting is niet onderworpen aan de bepalingen van afdelingen 1 en 2 van dit hoofdstuk.
```

### brussels-brudalex-2016 p-27769583c369bfd3b3db73b0 (cited by lk-eda75a99-6e52-4f3a-9940-1963623c0596)

```text
Art. 3.5.17. De afvalstoffen ingezameld in een inrichting zoals bedoeld in deze afdeling mogen niet worden vervoerd naar een andere inrichting vallend onder deze afdeling.
Afdeling 4. [1 Bepalingen betreffende bijkomende inzamelpunten ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 1.28, 005; Inwerkingtreding : 08-08-2022>
```

### brussels-brudalex-2016 p-c5a30fa26404ddbd51dc4df9 (context by lk-eda75a99-6e52-4f3a-9940-1963623c0596)

```text
Art. 3.5.18. [1 Toepassingsgebied
§ 1. De afdeling is van toepassing op inzamelpunten.
§ 2. De afdelingen 1, 2 en 3 van huidig hoofdstuk zijn niet van toepassing op inzamelpunten. ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 1.28, 005; Inwerkingtreding : 08-08-2022>
```

### brussels-air-climate-energy-code-2013 p-3f280159fd7fe29e7918fafd (context by lk-fac9422e-259a-446c-af98-69a7b11d1f73)

```text
Art. 3.2.15.Bij overschrijding van één of meer alarmdrempels, wordt het persbericht gepubliceerd in twee Nederlandstalige kranten en in twee Franstalige kranten die in het Gewest worden verspreid en officieel op radio en televisie aangekondigd op een uur met grote luister- en kijkdichtheid. Dat bericht wordt ook gepubliceerd op de internetsite van [1 Leefmilieu Brussel]1.
Bovendien kan [1 Leefmilieu Brussel]1 de Regering bijkomende informatiemaatregelen voorstellen.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
HOOFDSTUK 8. - Lage-emissiezones
```

### brussels-air-climate-energy-code-2013 p-6cd7c4fe494b046fb665204e (cited by lk-fac9422e-259a-446c-af98-69a7b11d1f73)

```text
Art. 3.2.16.[1 § 1. De Regering bepaalt één of meerdere lage-emissiezones op het grondgebied van het Brussels Hoofdstedelijk Gewest die permanent van toepassing is (zijn) om de luchtkwaliteit te verbeteren.
§ 2. De beperking van het toegangsrecht van voertuigen tot de lage-emissiezone(s) wordt verbonden aan de emissies van luchtverontreinigende stoffen van het gemotoriseerde voertuig, zoals [2 , onder voorbehoud van de toepassing van paragraaf 6,]2 bepaald door de Regering.
De Regering kan voorts afwijkingen definiëren op de beperking van het toegangsrecht tot de lage-emissiezone(s) in functie van de aard, het type, het gebruik van het betreffende motorvoertuig, socio-economische criteria, evenals in geval van uitzonderlijke situaties welke beperkt zijn in de tijd.
De Regering bepaalt de procedure voor de toekenning van de afwijkingen en stelt de statutaire of contractuele ambtenaren aan die deze zullen toekennen.
Onverminderd de registratie zoals bedoeld in § 3, dienen bepaalde door de Regering te bepalen types van voertuigen geregistreerd te worden om toegang te krijgen tot de LEZ.
De Regering bepaalt de voorwaarden van de registratie.
§ 3. Elk voertuig dat niet is geregistreerd in het repertorium van de voertuigen zoals vermeld in de artikelen 6 tot en met 9 van het koninklijk besluit van 20 juli 2001 betreffende de inschrijving van voertuigen, moet voorafgaandelijk geregistreerd worden om toegang te verkrijgen tot de lage-emissiezone(s).
De Regering bepaalt de voorwaarden van de registratie.
§ 4. Het plaatsen van verkeerstekens die de lage-emissiezone(s) aangeven, met name de verkeerstekens F117 en F118, bedoeld in artikel 71.2 van de Wegcode, gebeurt overeenkomstig de bepalingen van de ordonnantie van 3 april 2014 betreffende de aanvullende reglementen op het wegverkeer en de plaatsing en bekostiging van de verkeerstekens.
§ 5. De Regering kan een systeem van tijdelijke toegang tot de lage-emissiezone(s) tegen betaling invoeren.
De Regering :
1° legt de modaliteiten van dit systeem vast en legt de procedure voor aanvraag, toekenning en betaling van deze tijdelijke toegang tegen betaling vast ;
2° bepaalt desgevallend het bedrag van de retributie die voor deze toegang verschuldigd is.]1
[2 § 6. Naast de motorvoertuigen waarvoor de toegang tot de lage-emissiezone na 1 januari 2025 reeds toegelaten is op grond van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone, zijn toegelaten om toegang te hebben tot de lage-emissiezone tot en met 31 december 2026:
1° de motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II en N1-III, indien ze een dieselmotor hebben die ten minste voldoet aan euronorm V of 5, 5a of 5b, of een benzine- of aardgasmotor hebben die ten minste voldoet aan euronorm II of 2;
2° de motorvoertuigen van de categorieën N2, N3, L1, L2, L3, L4, L5, L6 en L7.]2
----------
(1)<ORD 2017-12-07/03, art. 3, 006; Inwerkingtreding : 01-01-2018>
(2)<ORD 2024-10-17/01, art. 2, 019; Inwerkingtreding : 01-01-2025>
(3)<ORD 2025-03-21/05, art. 2, 018; Inwerkingtreding : 01-01-2025>
```

### brussels-air-climate-energy-code-2013 p-7777280b50433a5dd41eb87e (context by lk-fac9422e-259a-446c-af98-69a7b11d1f73)

```text
Art. 3.2.17.[1 § 1. De uitvoering van de bepalingen van dit hoofdstuk en zijn uitvoeringsbesluiten, met uitzondering van artikel 3.2.27, en van artikel 3.4.1/1, leidt tot de verwerking van persoonsgegevens door de dienst, die optreedt als verwerkingsverantwoordelijke in de zin van artikel 4,7), van de AVG, die door de Regering is aangewezen voor de uitvoering van de in artikel 3.2.16 bedoelde taken.
Deze verwerking van persoonsgegevens streeft de volgende doeleinden na:
1° het verlenen van afwijkingen op de door de Regering met toepassing van artikel 3.2.16, § 2, tweede lid, vastgestelde beperkingen van het toegangsrecht;
2° de registratie van motorvoertuigen bedoeld in artikel 3.2.16, § 3;
3° het verlenen van tijdelijke toegang tegen betaling bepaald door de Regering met toepassing van artikel 3.4.16, § 5;
4° het toezicht op de naleving van de door de Regering krachtens artikel 3.2.16, § 1, vastgestelde beperkingen inzake de toegang tot lage-emissiezones en, in geval van niet-naleving, het bestraffen van de niet-naleving van deze beperkingen overeenkomstig artikel 3.4.1/1;
5° het toezicht op de naleving van de registratie van motorvoertuigen bedoeld in artikel 3.2.16, § 3, en, in voorkomend geval, het bestraffen van de niet-naleving van deze verplichting overeenkomstig artikel 3.1.1/1, § 6;
6° het uitvoeren van statistische en wetenschappelijke onderzoeken om de effecten van de invoering van de lage-emissiezones op de luchtkwaliteit in het Brussels Hoofdstedelijk Gewest te analyseren.
§ 2. De categorieën van persoonsgegevens waarop de in paragraaf 1 bedoelde verwerking betrekking heeft en de categorieën van betrokkenen op wie deze verwerking betrekking heeft, zijn:
1° met het oog op de toekenning van afwijkingen die door de Regering zijn bepaald in toepassing van artikel 3.2.16, § 2, tweede lid:
a) de identificatiegegevens van de persoon die de afwijkingsaanvraag indient, van de nummerplaathouder van het motorvoertuig waarop de afwijkingsaanvraag betrekking heeft en, in voorkomend geval, de identificatiegegevens van de persoon wiens situatie in aanmerking wordt genomen voor het verlenen van de afwijking, met inbegrip van het identificatienummer van het Rijksregister bedoeld in artikel 2, § 3, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen en het identificatienummer bedoeld in artikel 4, § 2, derde lid, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid;
b) de nummerplaat en de technische kenmerken met betrekking tot de uitstoot van luchtverontreinigende stoffen zoals door de Regering vastgesteld in uitvoering van artikel 3.2.16, § 2, eerste lid, van het motorvoertuig dat het voorwerp vormt van de afwijkingsaanvraag alsmede, indien de door de Regering vastgestelde afwijking daarmee rekening houdt, de bewijzen van het gebruik van het motorvoertuig of van de bijzondere aanpassingen die aan het motorvoertuig zijn aangebracht;
c) de gegevens die nodig zijn voor de verificatie van de situatie van de betrokkene die in aanmerking wordt genomen voor het verlenen van de afwijking, met inbegrip van gegevens over gezondheid in de zin van artikel 4, 15) van de AVG, die verband houden met een bijzondere, door de bevoegde overheidsinstantie erkende, toestand van kwetsbaarheid of lichamelijke of mentale beperking, wanneer de door de Regering vastgestelde afwijking rekening houdt met dergelijke omstandigheden;
2° voor de registratie van voertuigen als bedoeld in artikel 3.2.16, § 3:
a) de identificatiegegevens van de persoon die de inschrijving van het motorvoertuig verricht en de identificatiegegevens van de nummerplaathouder van het motorvoertuig dat het voorwerp uitmaakt van de registratie;
b) de nummerplaat van het motorvoertuig en de technische kenmerken met betrekking tot de uitstoot van luchtverontreinigende stoffen zoals door de Regering vastgesteld overeenkomstig artikel 3.2.16, § 2, eerste lid, van het motorvoertuig dat het voorwerp uitmaakt van de registratie;
3° voor het verlenen van tijdelijke toegang tegen betaling in uitvoering van artikel 3.2.16, § 5:
a) de identificatiegegevens van de persoon die de aanvraag van tijdelijke toegang tegen betaling heeft ingediend;
b) de nummerplaat van het motorvoertuig en de technische kenmerken met betrekking tot de uitstoot van luchtverontreinigende stoffen zoals door de Regering vastgesteld met toepassing van artikel 3.2.16, § 2, eerste lid, van het motorvoertuig waarvoor tijdelijke toegang tegen betaling wordt gevraagd;
4° met het oog op de controle op de naleving van de toegangsbeperkingen tot lage-emissiezones die de Regering met toepassing van artikel 3.2.16, § 1, heeft vastgelegd en op de naleving van de verplichting tot registratie van de voertuigen bedoeld in artikel 3.2.16, § 3:
```

### brussels-lez-postponement-ordinance-2024-10-17 p-877546c31862994a74bdc3ec (context by lk-fac9422e-259a-446c-af98-69a7b11d1f73)

```text
Artikel 1. Deze ordonnantie regelt een aangelegenheid als bedoeld in artikel 39 van de Grondwet.
```

### brussels-lez-postponement-ordinance-2024-10-17 p-499b552dfe31a0d2e8662ddf (cited by lk-fac9422e-259a-446c-af98-69a7b11d1f73)

```text
Art. 2. In artikel 3.2.16 van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, ingevoegd bij de ordonnantie van 7 december 2017, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, eerste lid, worden de woorden ", onder voorbehoud van de toepassing van paragraaf 6," ingevoegd tussen het woord "zoals " en de woorden "bepaald door de Regering.";
2° het artikel wordt aangevuld met een paragraaf 6, luidende:
" § 6. Motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II et N1-III, N2, N3, L1, L2, L3, L4, L5, L6 en L7 die beantwoorden aan de normen bedoeld in 5, § 1, 3°, derde kolom van het besluit van 25 januari 2018 betreffende het instellen van een lage-emissiezone of die beantwoorden aan hoger normen, zijn toegelaten tot de lage-emissiezone tot en met 31 december 2026.
Elke titularis van de nummerplaat van het motor-voertuig dat in de voormelde periode in de lage-emissiezone rijdt en door middel van nummer-plaatherkenning geïdentificeerd wordt, wordt in kennis gesteld van de datum waarop het motorvoertuig niet meer toegelaten is in de lage-emissiezone, de gevolgen van het rijden met een niet-toegelaten motorvoertuig na deze datum in de lage-emissiezone en de voorziene begeleidende maatregelen. De Regering kan de vorm en de inhoud van de kennisgeving nader bepalen.".
```

### brussels-lez-postponement-ordinance-2024-10-17 p-9d255a26f8fabfe444bfeeb7 (cited by lk-fac9422e-259a-446c-af98-69a7b11d1f73)

```text
Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025.
```

### brussels-lez-postponement-ordinance-2024-10-17 p-55525d5a8dae4508ffb033e6 (context by lk-fac9422e-259a-446c-af98-69a7b11d1f73)

```text
Parlementaire werkzaamheden
Documenten van het Parlement: Gewone zitting 2024 A-10/1 Voorstel van ordonnantie Gewone zitting 2024-2025 A-10/2 Verslag A-10/3 Amendementen na verslag Integraal verslag: Bespreking en aanneming: vergadering van vrijdag 4 oktober 2024.
```

### constitutional-court-2025-174 p-2958b4db38b046a869fd0928 (context by lk-fac9422e-259a-446c-af98-69a7b11d1f73)

```text
die studie zijn er doelgroepen die kunnen worden afgebakend, met dien verstande dat « in het
Brussels Gewest […] 5,7 % van de gedepriveerde huishoudens een auto [bezit] » (ibid., p. 45).
Rekening houdend met hetgeen in B.8.2 is vermeld, kan de aangevoerde hoogdringendheid,
namelijk de zeer korte tijdspanne tussen de verkiezingen van 2024 en de datum van
1 januari 2025, op zich niet volstaan om de ontstentenis van specifieke
begeleidingsmaatregelen te verantwoorden.
Een groot aantal personen kan dus, als gevolg van de bestreden veralgemeende maatregel,
verontreinigende stoffen blijven uitstoten die in de eerste plaats de personen zullen treffen die
de maatregel evenwel beoogt te beschermen. In dat opzicht kan de loutere opeenvolging van
gezondheids-, energie- en inflatiecrisissen niet zulk een onevenredige weerslag van de
doorgevoerde wijziging verantwoorden. Ook de verwijzing naar het draagvlak bij de bevolking
kan geen verantwoording bieden voor een maatregel die afbreuk doet aan de rechten van een
bepaalde bevolkingscategorie.
ECLI:BE:GHCC:2025:ARR.174
22
B.8.4. Rekening houdend met die elementen, kan het argument dat is afgeleid uit de
bescherming van de gezinnen met een laag inkomen, de aanzienlijke achteruitgang van het
beschermingsniveau van het recht op gezondheid en van het recht op een gezond leefmilieu die
de bestreden veralgemeende maatregel met zich meebrengt, niet verantwoorden.
B.9. Ten aanzien van de specifieke realiteit van het Brusselse Hoofdstedelijke Gewest,
```

### constitutional-court-2025-174 p-e6ab5d3f1932a75eddede661 (cited by lk-fac9422e-259a-446c-af98-69a7b11d1f73)

```text
met name van de context van het daar bestaande drukke wegverkeer, en bij ontstentenis van
een verplichting tot samenwerking ter zake, kan de omstandigheid dat de andere gewesten het
tijdschema van hun eigen lage-emissiezones hebben uitgesteld, voorts een aanzienlijke
achteruitgang van het beschermingsniveau van het recht op gezondheid en van het recht op een
gezond leefmilieu niet verantwoorden. Het is overigens niet aangetoond dat het niet uitstellen
van de inwerkingtreding van de fase 2025 van de lage-emissiezone tot een economische
afzondering van het Brusselse Hoofdstedelijke Gewest leidt. Het feit dat er tal van pendelaars
zijn, van wie overigens niet is aangetoond dat hun voertuig door het uitstel wordt getroffen,
doet daaraan geen afbreuk.
B.10. Het enige middel is gegrond.
ECLI:BE:GHCC:2025:ARR.174
23
Om die redenen,
het Hof
vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025
« tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht,
Klimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in de lage-emissiezone
tot 31 december 2026 ».
Aldus gewezen in het Frans, het Nederlands en het Duits, overeenkomstig artikel 65 van
de bijzondere wet van 6 januari 1989 op het Grondwettelijk Hof, op 11 december 2025.
```

### constitutional-court-2025-174 p-f8b0173257b0f9dd44e7abae (context by lk-fac9422e-259a-446c-af98-69a7b11d1f73)

```text
De griffier, De voorzitter,
Frank Meersschaut Pierre Nihoul
ECLI:BE:GHCC:2025:ARR.174
```

