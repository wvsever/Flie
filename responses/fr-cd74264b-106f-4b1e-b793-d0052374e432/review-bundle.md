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
  "seconds": 13.1,
  "detail": "run by the remote factory executor at 5a72f4bb713551d65060a460020d11c81f8ea6be"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at 5a72f4bb713551d65060a460020d11c81f8ea6be"
 }
]
```

## lk-026e9e28-16e2-4973-8b2a-273651abb59b

- inputSha256: `b6156b2f9b09b8b2d9ecdacda38c7f297e477ab5cb08adb52bc24e43b18bea0f`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-daf1d9468df417740f8d87f8 (context), brussels-air-climate-energy-code-2013/p-78a0d187cd956a6a0405c235 (cited), brussels-air-climate-energy-code-2013/p-6e36f739df380ac4fccb6c14 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-026e9e28-16e2-4973-8b2a-273651abb59b","kind":"obligation","title":"COBRACE art. 2.2.4/2, future law (entry into force not set): at the latest five years after its entry into force, every holder of a real right in an EPB unit must have a valid EPB certificate or have one drawn up by an EPB expert","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-78a0d187cd956a6a0405c235","quote":"Ten laatste vijf jaar na de inwerkingtreding van deze bepaling moet elke titularis van een zakelijk recht op een EPB-eenheid over een geldig EPB-certificaat beschikken of, bij gebreke daarvan, dit door een EPB-deskundige laten opstellen."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-78a0d187cd956a6a0405c235","quote":"De titularis van een zakelijk recht op de EPB-eenheid of de titularis van een persoonlijk genotsrecht op de EPB-eenheid, verstrekt de benodigde gegevens, documenten en toegang tot de lokalen voor het opmaken van het EPB-certificaat aan de EPB-deskundige"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-78a0d187cd956a6a0405c235","quote":"De EPB-deskundige houdt alle opgestelde documenten in het kader van deze opdracht in digitaal formaat ter beschikking van Leefmilieu Brussel gedurende een periode die gelijk is aan de geldigheidsduur van het EPB-certificaat."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-78a0d187cd956a6a0405c235","quote":"Art. 2.2.4/2 TOEKOMSTIG RECHT."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-78a0d187cd956a6a0405c235","quote":"(1)<Ingevoegd bij ORD 2024-03-07/16, art. 21, 017; Inwerkingtreding : onbepaald >"}],"actor":{"text":"Every holder of a real right in an EPB unit in the Brussels-Capital Region; for data, documents and access also the holder of a personal right of enjoyment.","evidenceIds":["e1","e2"]},"action":{"text":"Have a valid EPB certificate or, failing that, have one drawn up by an EPB expert. The holder of a real right or of a personal right of enjoyment gives the expert the data, documents and access to the premises needed for the certificate.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The EPB expert keeps all documents drawn up for this assignment available to Brussels Environment in digital form for as long as the certificate is valid.","evidenceIds":["e3"]}],"timing":[{"text":"Future law: inserted by the ordinance of 7 March 2024 (art. 21), entry into force not set ('onbepaald'), so the five-year term has not started.","evidenceIds":["e4","e5","e1"]}],"quantities":[{"text":"Five years after entry into force.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), art. 2.2.4/2 (future law only). Later amendments and whether this wording is in force on 23 December 2026 were not verified. The equally authentic French text of the same provisions (source brussels-air-climate-energy-code-2013-fr) was read alongside and says the same. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Not a contractor duty; relevant to Flie only as context for renovation demand.","Split on 23 December 2026 from lk-99e1de2a-52eb-4afe-8db4-244164adcb27; this record states only the certificate duty of holders of a real right (art. 2.2.4/2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-99e1de2a-52eb-4afe-8db4-244164adcb27","evidenceIds":["e1"],"note":"Atomic successor: the certificate duty of holders of a real right (art. 2.2.4/2)."}]}
```

## lk-03a78cf4-b271-424c-9683-49618fb10038

- inputSha256: `bfe3552dbd937025aaca8520c628bdfd1425e936065add0dff28b55460e0628f`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-643eb5bce24d78685895a834 (context), brussels-air-climate-energy-code-2013/p-4a4204438725e90e66907948 (cited), brussels-air-climate-energy-code-2013/p-031f6ebc06af6d04962d24bb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03a78cf4-b271-424c-9683-49618fb10038","kind":"obligation","title":"COBRACE art. 2.2.13: whoever sells, lets or otherwise transacts in an EPB unit, for its own account or as intermediary, states the energy performance information in the advertisement, gives a free copy of the EPB certificate or interim report on request and ensures the information is in the deed; the holder has a valid EPB certificate when the deed is signed","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"Elke persoon die, voor eigen rekening of als tussenpersoon, wenst over te gaan tot een vastgoedtransactie van EPB-eenheden, met inbegrip van de gedeeltelijke verkoop, de verhuring, de overdracht en de verlenging van een huurcontract, het afsluiten van een onroerend leasingovereenkomst, de overdracht van een zakelijk recht of de vestiging van een zakelijk recht onder levenden onder bezwarende titel, met uitzondering van onteigeningen, verdeling of met verdeling gelijkgestelde akte, erfdienstbaarheden, hypotheekvestiging en huwelijkscontracten en de wijzigingen ervan:"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"beschikt de houder of de overdrager van de rechten op de EPB-eenheid over een geldig EPB-certificaat bij de ondertekening van de akte tussen de partijen."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"duidt in de bekendmaking hiervan ondubbelzinnig de informatie betreffende de energieprestatie van het goed aan zoals nader bepaald door de Regering;"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"2° bezorgt op elk verzoek gratis een kopie van het EPB-certificaat en/of van het tussentijdse verslag bedoeld in paragraaf 2 en in voorkomend geval het samenvattende rapport zoals bedoeld in artikel 2.2.4/3, § 2;"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"verzekert er zich van dat de informatie over het EPB-certificaat of het tussentijdse verslag en in voorkomend geval het samenvattende rapport in de akte van de vastgoedtransactie wordt opgenomen."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"Indien de onroerendgoedtransactie valt onder het toepassingsgebied van artikel 3.94 van het Burgerlijk Wetboek, voegt de syndicus het samenvattend rapport toe aan de verzending van de inlichtingen en de documenten bedoeld in artikel 3.94, § 1, van het Burgerlijk Wetboek."},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"Indien de transactie betrekking heeft op een nieuwe, met nieuw gelijkgestelde of zwaar gerenoveerde EPB-eenheid en plaatsvindt vooraleer het in artikel 2.2.11, § 3, bedoelde EPB-certificaat beschikbaar is, wordt het tussentijdse verslag opgesteld krachtens artikel 2.2.12, voldoende geacht."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"(1)<ORD 2024-03-07/16, art. 39, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"Every person who, for its own account or as intermediary, wishes to carry out a real-estate transaction in EPB units, including a contractor-developer selling units it built; for the certificate at signing, the holder or transferor of the rights.","evidenceIds":["e1","e2"]},"action":{"text":"State the energy performance information unambiguously in the advertisement; give, free of charge, a copy of the EPB certificate and/or the interim report (and, where applicable, the summary report) on every request; make sure that information is included in the deed; have a valid EPB certificate when the deed is signed.","evidenceIds":["e3","e4","e5","e2"]},"conditions":[{"text":"Transactions covered: sale including partial sale, letting, transfer and renewal of a lease, real-estate leasing, transfer of a real right and the creation of a real right between living persons for consideration.","evidenceIds":["e1"]},{"text":"Where art. 3.94 of the Civil Code applies (sale in co-ownership), the managing agent adds the summary report to the information and documents it sends.","evidenceIds":["e6"]}],"exceptions":[{"text":"Not covered: expropriations, partition or equivalent deeds, easements, the creation of mortgages, and marriage contracts and their amendments.","evidenceIds":["e1"]},{"text":"For a new, assimilated-to-new or heavily renovated unit transacted before the art. 2.2.11 § 3 certificate is available, the interim report of art. 2.2.12 suffices.","evidenceIds":["e7"]}],"timing":[{"text":"Certificate: when the deed between the parties is signed. Wording of the ordinance of 7 March 2024, in force 1 April 2024.","evidenceIds":["e2","e8"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), art. 2.2.13 §§ 1-2. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The equally authentic French text of the same provisions (source brussels-air-climate-energy-code-2013-fr) was read alongside and says the same. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The summary report belongs to art. 2.2.4/3, which is future law without a date of entry into force. The government sets the details of the advertised information (§ 1, 1°, and § 3); that decree was not read.","Relevant to contractors only when they sell or let units (developer role).","Split on 23 December 2026 from lk-f5745b27-5b16-4d8b-812b-a0730c118e2a; this record states only the information and certificate duties of the person carrying out the transaction (art. 2.2.13).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-f5745b27-5b16-4d8b-812b-a0730c118e2a","evidenceIds":["e3"],"note":"Atomic successor: the information and certificate duties of the person carrying out the transaction (art. 2.2.13)."}]}
```

## lk-065515d3-a445-424e-adf6-a3a6a91d0a0c

- inputSha256: `931d17c0583218a660ec1ead5919a18b1604128265f2e76a7aa121d578f52893`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-bdb5ca319102f305c092fca8 (context), brussels-air-climate-energy-code-2013/p-6cc1afaef22c59eee8353d41 (cited), brussels-air-climate-energy-code-2013/p-480c8c445af5c648fba1ccdc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-065515d3-a445-424e-adf6-a3a6a91d0a0c","kind":"deadline","title":"COBRACE art. 2.2.10 § 5: the EPB adviser, the architect or, for a simply renovated unit exempt from an architect, the declarant keeps the data and findings needed for the calculation, the technical evidence and the calculation files for five years from the sending of the EPB declaration, and provides a copy on request","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cc1afaef22c59eee8353d41","quote":"De EPB-adviseur, de architect of de aangever, in geval van een eenvoudig gerenoveerde EPB-eenheid die vrijgesteld is van de tussenkomst van een architect, bewaart de gegevens en vaststellingen die nodig zijn voor de berekening, de technische rechtvaardigingen en de rekenbestanden gedurende een termijn van vijf jaar, te rekenen vanaf de verzending van de EPB-aangifte."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cc1afaef22c59eee8353d41","quote":"Op vraag van [2 Leefmilieu Brussel]2 of de vergunningverlenende overheid, zal de EPB-adviseur, de architect of de aangever in geval van een eenvoudig gerenoveerde EPB-eenheid die vrijgesteld is van de tussenkomst van een architect, een exemplaar van die documenten ter beschikking stellen."}],"actor":{"text":"The EPB adviser, the architect or, for a simply renovated EPB unit exempt from the involvement of an architect, the declarant.","evidenceIds":["e1"]},"action":{"text":"Keep the data and findings needed for the calculation, the technical justifications and the calculation files; make a copy available when Brussels Environment or the permitting authority asks for it.","evidenceIds":["e1","e2"]},"timing":[{"text":"Five years, counted from the sending of the EPB declaration.","evidenceIds":["e1"]}],"quantities":[{"text":"Five years.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), art. 2.2.10 § 5. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The equally authentic French text of the same provisions (source brussels-air-climate-energy-code-2013-fr) was read alongside and says the same. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The Dutch current text of arts. 2.2.8 and 2.2.10 says 'EPB-adviseur' (adviser); the version Justel heads as future law says 'EPB-deskundige' (expert), with a footnote that gives 1 April 2024. Which term is the one in force could not be settled from this copy; the duty is the same in both.","Split on 23 December 2026 from lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e; this record states only the five-year retention of EPB data and calculation files (art. 2.2.10 § 5).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e","evidenceIds":["e1"],"note":"Atomic successor: the five-year retention of EPB data and calculation files (art. 2.2.10 § 5)."}]}
```

## lk-1ffca29b-f2e2-49b8-9377-13d7d40aad4c

- inputSha256: `0a3ee8a20e25ce2bab5b1eead3bd3f0eb47faba44bd462fcffc4ba8ac1ed73c4`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-bdb5ca319102f305c092fca8 (context), brussels-air-climate-energy-code-2013/p-6cc1afaef22c59eee8353d41 (cited), brussels-air-climate-energy-code-2013/p-480c8c445af5c648fba1ccdc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ffca29b-f2e2-49b8-9377-13d7d40aad4c","kind":"obligation","title":"COBRACE art. 2.2.10 § 2: when, once works have started, the EPB adviser or the architect finds during execution that the project departs from the EPB requirements as calculated beforehand, he makes a new calculation and warns the declarant","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cc1afaef22c59eee8353d41","quote":"Zodra de werkzaamheden aanvangen en de EPB-adviseur of de architect tijdens de uitvoering van het project vaststelt dat dit afwijkt van de EPB-eisen zoals berekend vóór het begin van de werkzaamheden, maakt hij een nieuwe berekening en verwittigt hij de aangever."}],"actor":{"text":"The EPB adviser or the architect.","evidenceIds":["e1"]},"action":{"text":"Make a new calculation and warn the declarant.","evidenceIds":["e1"]},"conditions":[{"text":"Trigger: the adviser or architect finds during execution that the project departs from the EPB requirements as calculated before the start of the works.","evidenceIds":["e1"]}],"timing":[{"text":"From the start of the works, during execution. No number of days is given.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), art. 2.2.10 § 2. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The equally authentic French text of the same provisions (source brussels-air-climate-energy-code-2013-fr) was read alongside and says the same. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The Dutch current text of arts. 2.2.8 and 2.2.10 says 'EPB-adviseur' (adviser); the version Justel heads as future law says 'EPB-deskundige' (expert), with a footnote that gives 1 April 2024. Which term is the one in force could not be settled from this copy; the duty is the same in both.","Split on 23 December 2026 from lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e; this record states only the new calculation and warning when execution departs from the calculated EPB requirements (art. 2.2.10 § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e","evidenceIds":["e1"],"note":"Atomic successor: the new calculation and warning when execution departs from the calculated EPB requirements (art. 2.2.10 § 2)."}]}
```

## lk-209aa1f8-6c41-4eeb-b995-3de354e8ee61

- inputSha256: `6fd26c97d54422cf1d70858115df6136784a51e304b27e45fe06b81cc5e6a5d9`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-aa20eea70a592a6059ac9fba (context), brussels-air-climate-energy-code-2013/p-ec80f3dd519626048657ef42 (cited), brussels-air-climate-energy-code-2013/p-3d29ee0bf7de0bbc1e997d09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-209aa1f8-6c41-4eeb-b995-3de354e8ee61","kind":"deadline","title":"COBRACE art. 3.2.23: a reasoned written objection against a low-emission-zone fine or a refused derogation must be lodged within 30 days counted from the seventh day after the payment request, the roadside finding or the refusal, on pain of forfeiture; it does not suspend the payment term but blocks forced collection, and the decision becomes irrevocable unless an action is brought before the police court within three months of its notification","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"De persoon aan wie een administratieve boete opgelegd werd op basis van de artikelen 3.2.16 tot en met [2 3.2.26]2, artikel 3.4.1/1 en de uitvoeringsbesluiten ervan, of desgevallend de persoon die hoofdelijk gehouden is tot betaling, kan een schriftelijke bezwaar indienen tegen het bedrag van de boete"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"De persoon wiens verzoek tot afwijking op basis van artikel 3.2.16, § 2 geweigerd werd, kan een schriftelijk bezwaar indienen tegen deze weigering"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"De bezwaren moeten gemotiveerd zijn en, op straffe van verval, ingediend worden binnen een termijn van 30 dagen te rekenen vanaf de zevende dag volgend op :"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"Zolang er geen beslissing genomen is, kan de persoon die het bezwaar ingediend heeft zijn oorspronkelijke bezwaar aanvullen met nieuwe, schriftelijk opgemaakte grieven, zelfs indien voorgelegd buiten de in § 2 voorziene termijnen."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"Indien de persoon die het bezwaar indient of zijn raadsman hierom heeft verzocht, wordt hij gehoord."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"Het indienen van een administratief bezwaarschrift schorst de betalingstermijn van de boete niet, doch er mag geen enkele maatregel voor gedwongen invordering ten uitvoer gebracht worden vooraleer er een onherroepelijke beslissing is genomen."},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"1° het versturen van het betalingsverzoek bedoeld in artikel 3.2.21 ;"},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"2° de vaststelling van de overtreding in geval van een controle op de openbare weg ;"},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"de beslissing van weigering tot afwijking bedoeld in artikel 3.2.16, § 2."},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"De beslissing met betrekking tot een bezwaarschrift is onherroepelijk bij ontstentenis van het inleiden van een vordering bij de politierechtbank uiterlijk binnen een termijn van drie maanden vanaf de kennisgeving ervan."},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"(1)<Ingevoegd bij ORD 2017-12-07/03, art. 10, 006; Inwerkingtreding : 01-01-2018>"}],"actor":{"text":"The person fined or, where applicable, the person jointly and severally liable for payment; and the person whose request for a derogation under art. 3.2.16 § 2 was refused.","evidenceIds":["e1","e2"]},"action":{"text":"Lodge a reasoned written objection with the official appointed by the government.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The objection must state reasons. Until a decision is taken, the objector may add new written grievances, even outside the 30-day term.","evidenceIds":["e3","e4"]},{"text":"The objector or counsel is heard if they ask for it.","evidenceIds":["e5"]},{"text":"Effect: the objection does not suspend the payment term of the fine, but no forced collection may be carried out before an irrevocable decision has been taken.","evidenceIds":["e6"]}],"timing":[{"text":"30 days, on pain of forfeiture, counted from the seventh day after (1°) the sending of the payment request, (2°) the finding of the breach at a check on the public road, or (3°) the decision refusing the derogation.","evidenceIds":["e3","e7","e8","e9"]},{"text":"The decision on the objection is irrevocable unless an action is brought before the police court at the latest three months after its notification.","evidenceIds":["e10"]},{"text":"Inserted by the ordinance of 7 December 2017, in force 1 January 2018.","evidenceIds":["e11"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), art. 3.2.23 §§ 1, 2, 4, 5, 7 and 8. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The equally authentic French text of the same provisions (source brussels-air-climate-energy-code-2013-fr) was read alongside and says the same. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The rule of § 2, last paragraph, on a derogation accepted late with retroactive effect is not covered.","When an unanswered derogation request counts as refused is stated in lk-81aea9df-539a-4573-9f86-473fe6a61a75.","Split on 23 December 2026 from lk-18137dc7-aaf6-4cf4-8864-9fc2143f2efd; this record states only the objection against a low-emission-zone fine or a refused derogation (art. 3.2.23 §§ 1-8, without the silence rule).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-18137dc7-aaf6-4cf4-8864-9fc2143f2efd","evidenceIds":["e1"],"note":"Atomic successor: the objection against a low-emission-zone fine or a refused derogation (art. 3.2.23 §§ 1-8, without the silence rule)."}]}
```

## lk-20aaa784-4c56-4d8b-8a29-425ab9c43198

- inputSha256: `f35b695ad6c3a571c3b69957f457e7eaaaf6941ce4add7d0bae324c16b26c255`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-e0280702f5aae16dae6e8638 (context), brussels-air-climate-energy-code-2013/p-b4aeea2df51ca56fb27ee22f (cited), brussels-air-climate-energy-code-2013/p-904f02300d0dac2ec4af7a4a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20aaa784-4c56-4d8b-8a29-425ab9c43198","kind":"reference","title":"COBRACE art. 2.5.1 § 3: the government may impose the organisation of a quality framework on contractors of construction and renovation works or services, as part of implementing the obligations of Book 2","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"De Regering kan in het kader van de uitvoering van de door of krachtens onderhavig boek opgelegde verplichtingen, de organisatie van een kwaliteitskader opleggen aan aannemers van bouw- en renovatiewerkzaamheden of -diensten."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"In dat geval bepaalt de Regering de modaliteiten van het kwaliteitskader, alsmede de procedure en de voorwaarden voor de erkenning van de organisator van dat kwaliteitskader.]3"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"(3)<ORD 2024-03-07/16, art. 55, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"The government of the Brussels-Capital Region; the possible addressees are contractors of construction and renovation works or services.","evidenceIds":["e1"]},"action":{"text":"May impose the organisation of a quality framework on those contractors. It then sets the framework's rules and the procedure and conditions for recognising its organiser.","evidenceIds":["e1","e2"]},"conditions":[{"text":"This is a power of the government. Contractors have a duty only if and as far as a government decree imposes the framework.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Inserted by the ordinance of 7 March 2024, in force 1 April 2024.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), art. 2.5.1 § 3. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The equally authentic French text of the same provisions (source brussels-air-climate-energy-code-2013-fr) was read alongside and says the same. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Whether the government has used this power was not checked and is UNKNOWN; do not present it as an existing duty.","Split on 23 December 2026 from lk-a2c661ce-ce3d-4db1-a43d-12c133e06830; this record states only the possible quality framework for contractors (art. 2.5.1 § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a2c661ce-ce3d-4db1-a43d-12c133e06830","evidenceIds":["e1"],"note":"Atomic successor: the possible quality framework for contractors (art. 2.5.1 § 3)."}]}
```

## lk-2e6be696-826e-4a39-b1de-7fe8ab1d27b5

- inputSha256: `1af0408fd46ad6ae223527772f290426afeaea95692a4da1c2e6e8d9ffd0ad6b`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-bdb5ca319102f305c092fca8 (cited), brussels-air-climate-energy-code-2013/p-6cc1afaef22c59eee8353d41 (cited), brussels-air-climate-energy-code-2013/p-480c8c445af5c648fba1ccdc (context), brussels-air-climate-energy-code-2013/p-8370bc61bc79b883f4bbefa9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2e6be696-826e-4a39-b1de-7fe8ab1d27b5","kind":"obligation","title":"COBRACE arts. 2.2.9 § 4 and 2.2.10 § 1: the declarant gives the EPB adviser or the architect all data needed to calculate the energy performance and follow up the EPB requirements, gives the EPB adviser every document and all information needed for the EPB declaration, and informs the adviser in writing of every change to the project","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cc1afaef22c59eee8353d41","quote":"De aangever informeert de EPB-adviseur of de architect over alle gegevens die hij nodig heeft voor de berekening van de energieprestatie en de follow-up van de EPB-eisen, op basis waarvan deze laatste een berekening maakt die hij aan de aangever bezorgt vóór het begin van de werf."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-bdb5ca319102f305c092fca8","quote":"De aangever verstrekt de EPB-adviseur elk document en alle nodige informatie voor de follow-up van het project en de opstelling van de EPB-aangifte. Vanaf de aanvang van zijn opdracht wordt de EPB-adviseur schriftelijk ingelicht over alle wijzigingen die aan het project worden aangebracht."}],"actor":{"text":"The declarant (aangever) of EPB units in the Brussels-Capital Region.","evidenceIds":["e1","e2"]},"action":{"text":"Supply the EPB adviser or architect with the data for the energy performance calculation and the follow-up of the EPB requirements; supply the EPB adviser with every document and all information needed to follow up the project and draw up the EPB declaration.","evidenceIds":["e1","e2"]},"conditions":[{"text":"On the basis of these data the adviser or architect makes a calculation and gives it to the declarant before the site starts.","evidenceIds":["e1"]}],"timing":[{"text":"The data must allow a calculation before the site starts. From the start of the adviser's assignment, every change to the project is notified to the adviser in writing.","evidenceIds":["e1","e2"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), arts. 2.2.9 § 4 and 2.2.10 § 1, first paragraph. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The equally authentic French text of the same provisions (source brussels-air-climate-energy-code-2013-fr) was read alongside and says the same. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The Dutch current text of arts. 2.2.8 and 2.2.10 says 'EPB-adviseur' (adviser); the version Justel heads as future law says 'EPB-deskundige' (expert), with a footnote that gives 1 April 2024. Which term is the one in force could not be settled from this copy; the duty is the same in both.","Art. 2.2.10 § 1 names the adviser or the architect; art. 2.2.9 § 4 names only the EPB adviser.","Possible Flie function (REG-4819b631): per site, collect the technical sheets and photos the adviser asks for during the works and let the office note the date the start notice was sent; Flie does not calculate EPB and must not show the site as EPB-compliant.","Split on 23 December 2026 from lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e; this record states only the declarant's duty to give the EPB adviser or architect data and documents (arts. 2.2.9 § 4 and 2.2.10 § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e","evidenceIds":["e1"],"note":"Atomic successor: the declarant's duty to give the EPB adviser or architect data and documents (arts. 2.2.9 § 4 and 2.2.10 § 1)."}]}
```

## lk-3aeb6ebf-2704-42e4-b0fa-a62cb2f41610

- inputSha256: `d2c6cfacb96897aaa702489992829ef55a03ae391da8e8055d99035181b2a2a1`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-8370bc61bc79b883f4bbefa9 (context), brussels-air-climate-energy-code-2013/p-bdb5ca319102f305c092fca8 (cited), brussels-air-climate-energy-code-2013/p-6cc1afaef22c59eee8353d41 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3aeb6ebf-2704-42e4-b0fa-a62cb2f41610","kind":"obligation","title":"COBRACE art. 2.2.9 § 3: the EPB adviser has free access to the site","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-bdb5ca319102f305c092fca8","quote":"De EPB-adviseur heeft vrij toegang tot de werf."}],"actor":{"text":"The EPB adviser, as holder of the right of access; the text does not name who must grant it.","evidenceIds":["e1"]},"action":{"text":"Have free access to the site.","evidenceIds":["e1"]},"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), art. 2.2.9 § 3. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The equally authentic French text (source brussels-air-climate-energy-code-2013-fr) says the same, but names the 'expert PEB'. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The text gives the access right to the EPB adviser only, not to the architect, and sets no term, notice or safety conditions. Site safety rules remain separate.","Split on 23 December 2026 from lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e; this record states only the EPB adviser's free access to the site (art. 2.2.9 § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e","evidenceIds":["e1"],"note":"Atomic successor: the EPB adviser's free access to the site (art. 2.2.9 § 3)."}]}
```

## lk-3d88b035-606b-49cb-a6c0-e8ce36e46faf

- inputSha256: `0050244c7987e04ea758c847e87540ba586a5630895c956d1eb4056b79eb09d9`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-84a1d8c74795ebf43f2e33cb (context), brussels-air-climate-energy-code-2013/p-643eb5bce24d78685895a834 (cited), brussels-air-climate-energy-code-2013/p-4a4204438725e90e66907948 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3d88b035-606b-49cb-a6c0-e8ce36e46faf","kind":"obligation","title":"COBRACE art. 2.2.12: on a real-estate transaction for a unit whose planning permit application contained an EPB proposal, the future holder becomes the declarant and files the EPB declaration if the deed says so, an interim report less than one year old meets the set requirements and the transacting person supplies the necessary information on the works","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"De toekomstige houder of overnemer van het recht op de EPB-eenheid"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"waarvoor een EPB-voorstel bij de aanvraag van een stedenbouwkundige vergunning werd gevoegd,"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"verwerft de hoedanigheid van aangever en dient de EPB-aangifte in wanneer aan de volgende drie voorwaarden is voldaan:"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"de akte van de vastgoedtransactie bepaalt dat de toekomstige houder of de overnemer van het recht op de EPB-eenheid die het voorwerp uitmaakt van een vastgoedtransactie, zoals bedoeld in artikel 2.2.13, § 1, de aangever is;"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"een tussentijds verslag van minder dan één jaar:"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"wordt opgesteld door de EPB-deskundige of de architect;"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"is gekoppeld aan de akte van de vastgoedtransactie;"},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"wordt ondertekend met de bijhorende bewijsstukken en het rekenbestand door de partijen bij de akte van de vastgoedtransactie;"},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"d) omvat alle maatregelen die zijn uitgevoerd of moeten worden uitgevoerd om aan de EPB-eisen te voldoen en de berekening van de naleving van de EPB-eisen; en"},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"e) geeft aan wie verantwoordelijk is voor de uitvoering van de verschillende maatregelen;"},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"de persoon die voor eigen rekening, of als tussenpersoon de in artikel 2.2.13, § 1, bedoelde vastgoedtransactie verricht, verstrekt aan de toekomstige houder of overnemer van het recht op de EPB-eenheid de nodige informatie over de werkzaamheden"},{"id":"e12","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"(1)<ORD 2024-03-07/16, art. 37, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"The future holder or acquirer of the right in an EPB unit that is the subject of a real-estate transaction under art. 2.2.13 § 1.","evidenceIds":["e1","e2"]},"action":{"text":"Acquire the capacity of declarant and file the EPB declaration.","evidenceIds":["e3"]},"conditions":[{"text":"An EPB proposal was attached to the planning permit application for the unit.","evidenceIds":["e2"]},{"text":"All three conditions must be met. 1°: the deed of the transaction states that the future holder or acquirer is the declarant.","evidenceIds":["e3","e4"]},{"text":"2°: an interim report less than one year old is drawn up by the EPB expert or the architect, is attached to the deed, is signed by the parties to the deed together with the supporting documents and the calculation file, covers all measures carried out or still to be carried out to meet the EPB requirements and the calculation of compliance, and states who is responsible for carrying out the various measures.","evidenceIds":["e5","e6","e7","e8","e9","e10"]},{"text":"3°: the person who carries out the transaction, for its own account or as intermediary, gives the future holder the necessary information on the works carried out by or for the holder of the right, with a view to the EPB declaration.","evidenceIds":["e11"]}],"timing":[{"text":"Wording of the ordinance of 7 March 2024, in force 1 April 2024.","evidenceIds":["e12"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), art. 2.2.12. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The equally authentic French text of the same provisions (source brussels-air-climate-energy-code-2013-fr) was read alongside and says the same. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Relevant to contractors only when they sell or let units (developer role).","Split on 23 December 2026 from lk-f5745b27-5b16-4d8b-812b-a0730c118e2a; this record states only when the future holder becomes the declarant (art. 2.2.12).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-f5745b27-5b16-4d8b-812b-a0730c118e2a","evidenceIds":["e3"],"note":"Atomic successor: when the future holder becomes the declarant (art. 2.2.12)."}]}
```

## lk-40338159-1222-471d-9b9e-492136f5ed9d

- inputSha256: `04df5841a9f080019f9066da6a7a26d2e09b447771726fb7c9f6752c814a589b`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-480c8c445af5c648fba1ccdc (context), brussels-air-climate-energy-code-2013/p-84a1d8c74795ebf43f2e33cb (cited), brussels-air-climate-energy-code-2013/p-643eb5bce24d78685895a834 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-40338159-1222-471d-9b9e-492136f5ed9d","kind":"deadline","title":"COBRACE art. 2.2.11 § 2: the EPB adviser or architect who drew up the EPB declaration sends the calculation file in electronic form to Brussels Environment or the permitting authority within the same term as the declaration","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-84a1d8c74795ebf43f2e33cb","quote":"De EPB-adviseur of de architect die de EPB-aangifte overeenkomstig artikel 2.2.10 heeft opgemaakt, bezorgt, binnen dezelfde termijn, het rekenbestand in elektronische vorm respectievelijk aan [2 Leefmilieu Brussel]2 of aan de vergunningverlenende overheid."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-84a1d8c74795ebf43f2e33cb","quote":"De EPB-aangifte wordt door de aangever [3 schriftelijk]3 , bezorgd aan [2 Leefmilieu Brussel]2 uiterlijk [1 twee]1 maanden na het einde van de werkzaamheden en, in voorkomend geval, uiterlijk twee maanden na de voorlopige oplevering van de werken wanneer het gaat om nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden [1 of in het in artikel 2.2.10, § 5/1 bedoelde geval,]1"}],"actor":{"text":"The EPB adviser or the architect who drew up the EPB declaration under art. 2.2.10.","evidenceIds":["e1"]},"action":{"text":"Send the calculation file in electronic form to Brussels Environment or to the permitting authority, respectively.","evidenceIds":["e1"]},"timing":[{"text":"Within the same term as the EPB declaration: at the latest two months after the end of the works and, where applicable, two months after provisional acceptance (§ 1).","evidenceIds":["e1","e2"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), art. 2.2.11 §§ 1-2. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The equally authentic French text of the same provisions (source brussels-air-climate-energy-code-2013-fr) was read alongside and says the same. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Split on 23 December 2026 from lk-93297964-31d7-488b-b4b3-b784a9acadcf; this record states only the electronic calculation file that accompanies the declaration (art. 2.2.11 § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-93297964-31d7-488b-b4b3-b784a9acadcf","evidenceIds":["e1"],"note":"Atomic successor: the electronic calculation file that accompanies the declaration (art. 2.2.11 § 2)."}]}
```

## lk-51026e9c-1c88-4d33-8da9-085087ca8ca5

- inputSha256: `a0b6322fed8eba2b23a35eb143fc9ab4304a07344ccf99179b0ce1f4c07dd107`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-bdb5ca319102f305c092fca8 (context), brussels-air-climate-energy-code-2013/p-6cc1afaef22c59eee8353d41 (cited), brussels-air-climate-energy-code-2013/p-480c8c445af5c648fba1ccdc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-51026e9c-1c88-4d33-8da9-085087ca8ca5","kind":"obligation","title":"COBRACE art. 2.2.10 §§ 4 and 5/1: once the works are finished, an EPB declaration matching reality is drawn up by the EPB adviser for new, assimilated or heavily renovated units, by the architect or an appointed EPB adviser for simply renovated units, or by the declarant where no architect is required","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cc1afaef22c59eee8353d41","quote":"Zodra de werkzaamheden voltooid zijn, wordt een EPB-aangifte die overeenstemt met de werkelijkheid opgesteld door :\n1° de EPB-adviseur voor nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden;\n2° de architect of de EPB-adviseur indien hij werd aangesteld door de aangever, voor eenvoudig gerenoveerde EPB-eenheden;\n3° de aangever, voor eenvoudig gerenoveerde EPB-eenheden, waarvoor de [4 aanvraag van een stedenbouwkundige vergunning]4 is vrijgesteld van de tussenkomst van een architect."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cc1afaef22c59eee8353d41","quote":"[1 § 5/1. In het geval waarin, bij afwijking van § 4, een eenvoudig gerenoveerde EPB-eenheid is opgenomen in dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4 als een nieuwe [3 , met nieuw gelijkgestelde]3 of een zwaar gerenoveerde EPB-eenheid, stelt de EPB-adviseur de EPB-aangifte voor de eenvoudig gerenoveerde EPB-eenheid op.]1"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cc1afaef22c59eee8353d41","quote":"Zodra de werkzaamheden voltooid zijn, wordt een EPB-aangifte die overeenstemt met de werkelijkheid opgesteld door :"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cc1afaef22c59eee8353d41","quote":"De EPB-adviseur of architect verzendt naar de aangever de eindberekening van de EPB-eisen en de EPB-aangifte die ze op basis van alle voor de berekening noodzakelijke gegevens en vaststellingen opstellen."}],"actor":{"text":"The EPB adviser (new, assimilated-to-new or heavily renovated units, and a simply renovated unit in the same planning permit application as such a unit); the architect, or the EPB adviser appointed by the declarant (other simply renovated units); the declarant (simply renovated units whose permit application needs no architect).","evidenceIds":["e1","e2"]},"action":{"text":"Draw up an EPB declaration that matches reality. The adviser or architect sends the declarant the final calculation of the EPB requirements and the EPB declaration.","evidenceIds":["e3","e4"]},"timing":[{"text":"Once the works are finished.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), art. 2.2.10 §§ 4 and 5/1. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The equally authentic French text of the same provisions (source brussels-air-climate-energy-code-2013-fr) was read alongside and says the same. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The Dutch current text of arts. 2.2.8 and 2.2.10 says 'EPB-adviseur' (adviser); the version Justel heads as future law says 'EPB-deskundige' (expert), with a footnote that gives 1 April 2024. Which term is the one in force could not be settled from this copy; the duty is the same in both.","The term for submitting the declaration is in art. 2.2.11 (lk-4db33a7a-d5a4-4bad-a755-662f9d092140).","Split on 23 December 2026 from lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e; this record states only who draws up the EPB declaration once the works are finished (art. 2.2.10 §§ 4 and 5/1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e","evidenceIds":["e3"],"note":"Atomic successor: who draws up the EPB declaration once the works are finished (art. 2.2.10 §§ 4 and 5/1)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-air-climate-energy-code-2013 p-daf1d9468df417740f8d87f8 (context by lk-026e9e28-16e2-4973-8b2a-273651abb59b)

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

### brussels-air-climate-energy-code-2013 p-78a0d187cd956a6a0405c235 (cited by lk-026e9e28-16e2-4973-8b2a-273651abb59b)

```text
Art. 2.2.4/2 TOEKOMSTIG RECHT.
[1 § 1. Ten laatste vijf jaar na de inwerkingtreding van deze bepaling moet elke titularis van een zakelijk recht op een EPB-eenheid over een geldig EPB-certificaat beschikken of, bij gebreke daarvan, dit door een EPB-deskundige laten opstellen.
§ 2. De titularis van een zakelijk recht op de EPB-eenheid of de titularis van een persoonlijk genotsrecht op de EPB-eenheid, verstrekt de benodigde gegevens, documenten en toegang tot de lokalen voor het opmaken van het EPB-certificaat aan de EPB-deskundige, die de benodigde informatie coördineert en ter plaatse vaststelt voor het opmaken van het EPB-certificaat. De EPB-deskundige houdt alle opgestelde documenten in het kader van deze opdracht in digitaal formaat ter beschikking van Leefmilieu Brussel gedurende een periode die gelijk is aan de geldigheidsduur van het EPB-certificaat.
§ 3. De Regering bepaalt de uitvoeringsmodaliteiten van de voorgaande paragrafen, rekening houdend met de bestemming en bepaalt het soort informatie en documenten die moeten worden bezorgd en de te volgen richtlijnen.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 21, 017; Inwerkingtreding : onbepaald >
```

### brussels-air-climate-energy-code-2013 p-6e36f739df380ac4fccb6c14 (context by lk-026e9e28-16e2-4973-8b2a-273651abb59b)

```text
Art. 2.2.4/3 TOEKOMSTIG RECHT.
[1 § 1. Onverminderd artikel 2.2.4/2 voldoet elke vereniging van mede-eigenaars aan de volgende verplichtingen:
1° zij wijst een EPB-deskundige aan om de in paragraaf 2 bedoelde verplichtingen na te komen;
2° zij verstrekt de EPB-deskundige de gegevens, de documenten en de toegang tot de lokalen die nodig zijn voor de uitvoering van de in paragraaf 2 bedoelde taken van de EPB-deskundige.
Indien de vereniging van mede-eigenaars geen rechtspersoonlijkheid heeft, rusten deze verplichtingen hoofdelijk op alle mede-eigenaars.
§ 2. De EPB-deskundige vervult de volgende verplichtingen:
1° hij coördineert de technische gegevens van het mede-eigendom, verzamelt de bewijsstukken en identificeert alle EPB-eenheden van het mede-eigendom en de elementen in gemeenschappelijke delen;
2° hij stelt een EPB-certificaat op voor elke EPB-eenheid, die overeenkomt met een particuliere kavel die over een geldig EPB-certificaat beschikt en werkt gegevens over bestaande EPB-certificaten bij;
3° op basis van de door hem verzamelde gegevens stelt hij een samenvattend rapport op dat ten minste aanbevelingen bevat over de renovatiewerkzaamheden die moeten worden uitgevoerd om te voldoen aan de EPB-eisen bedoeld in artikel 2.2.3, § 2;
4° hij stuurt het samenvattende rapport naar Leefmilieu Brussel.
§ 3. De Regering bepaalt de uitvoeringsmodaliteiten van de voorgaande paragrafen, rekening houdend met de bestemming en specificeert de coördinatieopdracht van de EPB-deskundige, en de inhoud en de vorm van het samenvattende rapport.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 22, 017; Inwerkingtreding : onbepaald >
```

### brussels-air-climate-energy-code-2013 p-643eb5bce24d78685895a834 (cited by lk-03a78cf4-b271-424c-9683-49618fb10038, lk-3d88b035-606b-49cb-a6c0-e8ce36e46faf, lk-40338159-1222-471d-9b9e-492136f5ed9d)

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

### brussels-air-climate-energy-code-2013 p-4a4204438725e90e66907948 (cited by lk-03a78cf4-b271-424c-9683-49618fb10038, lk-3d88b035-606b-49cb-a6c0-e8ce36e46faf)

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

### brussels-air-climate-energy-code-2013 p-bdb5ca319102f305c092fca8 (cited by lk-065515d3-a445-424e-adf6-a3a6a91d0a0c, lk-1ffca29b-f2e2-49b8-9377-13d7d40aad4c, lk-2e6be696-826e-4a39-b1de-7fe8ab1d27b5, lk-3aeb6ebf-2704-42e4-b0fa-a62cb2f41610, lk-51026e9c-1c88-4d33-8da9-085087ca8ca5)

```text
Art. 2.2.9.§ 1. Uiterlijk op het tijdstip waarop het EPB-voorstel voor de nieuwe [2 , met nieuw gelijkgestelde of zwaar gerenoveerde]2 EPB-eenheden wordt opgesteld, wijst de aangever een EPB-adviseur aan.
§ 2. De aangever verwittigt [1 Leefmilieu Brussel]1, voor de nieuwe [2 , met nieuw gelijkgestelde" ingevoegd tussen het woord]2 of zwaar gerenoveerde EPB-eenheden, of de vergunningverlenende overheid, voor de eenvoudig gerenoveerde EPB-eenheden [2 ...]2, van elke verandering van aangever, EPB-adviseur of architect wanneer die verandering vóór het indienen van de EPB-aangifte plaatsvindt.
§ 3. De EPB-adviseur heeft vrij toegang tot de werf.
§ 4. De aangever verstrekt de EPB-adviseur elk document en alle nodige informatie voor de follow-up van het project en de opstelling van de EPB-aangifte. Vanaf de aanvang van zijn opdracht wordt de EPB-adviseur schriftelijk ingelicht over alle wijzigingen die aan het project worden aangebracht.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(2)<ORD 2024-03-07/16, art. 32, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-6cc1afaef22c59eee8353d41 (cited by lk-065515d3-a445-424e-adf6-a3a6a91d0a0c, lk-1ffca29b-f2e2-49b8-9377-13d7d40aad4c, lk-2e6be696-826e-4a39-b1de-7fe8ab1d27b5, lk-3aeb6ebf-2704-42e4-b0fa-a62cb2f41610, lk-51026e9c-1c88-4d33-8da9-085087ca8ca5)

```text
Art. 2.2.10.§ 1. De aangever informeert de EPB-adviseur of de architect over alle gegevens die hij nodig heeft voor de berekening van de energieprestatie en de follow-up van de EPB-eisen, op basis waarvan deze laatste een berekening maakt die hij aan de aangever bezorgt vóór het begin van de werf.
Voor nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden, houden de EPB-adviseur en de architect de gegevens die nodig zijn voor de berekening ter beschikking van [2 Leefmilieu Brussel]2 of, voor de eenvoudig gerenoveerde EPB-eenheden, van de vergunningverlenende overheid.
§ 2. Zodra de werkzaamheden aanvangen en de EPB-adviseur of de architect tijdens de uitvoering van het project vaststelt dat dit afwijkt van de EPB-eisen zoals berekend vóór het begin van de werkzaamheden, maakt hij een nieuwe berekening en verwittigt hij de aangever.
§ 3. De EPB-adviseur of de architect evalueert en neemt op de plaats van de werkzaamheden akte van de maatregelen die getroffen worden om aan de EPB-eisen te voldoen en die nodig zijn voor het opstellen van de EPB-aangifte. Hij berekent of de EPB-eisen van de nieuwe [3 , met nieuw gelijkgestelde]3 of gerenoveerde EPB-eenheden, zoals ze gerealiseerd werden, nageleefd worden.
§ 4. Zodra de werkzaamheden voltooid zijn, wordt een EPB-aangifte die overeenstemt met de werkelijkheid opgesteld door :
1° de EPB-adviseur voor nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden;
2° de architect of de EPB-adviseur indien hij werd aangesteld door de aangever, voor eenvoudig gerenoveerde EPB-eenheden;
3° de aangever, voor eenvoudig gerenoveerde EPB-eenheden, waarvoor de [4 aanvraag van een stedenbouwkundige vergunning]4 is vrijgesteld van de tussenkomst van een architect.
De EPB-adviseur of architect verzendt naar de aangever de eindberekening van de EPB-eisen en de EPB-aangifte die ze op basis van alle voor de berekening noodzakelijke gegevens en vaststellingen opstellen.
§ 5. De EPB-adviseur, de architect of de aangever, in geval van een eenvoudig gerenoveerde EPB-eenheid die vrijgesteld is van de tussenkomst van een architect, bewaart de gegevens en vaststellingen die nodig zijn voor de berekening, de technische rechtvaardigingen en de rekenbestanden gedurende een termijn van vijf jaar, te rekenen vanaf de verzending van de EPB-aangifte.
Op vraag van [2 Leefmilieu Brussel]2 of de vergunningverlenende overheid, zal de EPB-adviseur, de architect of de aangever in geval van een eenvoudig gerenoveerde EPB-eenheid die vrijgesteld is van de tussenkomst van een architect, een exemplaar van die documenten ter beschikking stellen.
[1 § 5/1. In het geval waarin, bij afwijking van § 4, een eenvoudig gerenoveerde EPB-eenheid is opgenomen in dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4 als een nieuwe [3 , met nieuw gelijkgestelde]3 of een zwaar gerenoveerde EPB-eenheid, stelt de EPB-adviseur de EPB-aangifte voor de eenvoudig gerenoveerde EPB-eenheid op.]1
§ 6. De Regering kan de toepassingsmodaliteiten van de vorige paragrafen nader bepalen.
----------
(1)<ORD 2018-07-23/10, art. 10, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 33, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
Art. 2_2.10.TOEKOMSTIG_RECHT.
§ 1. De aangever informeert de [5 EPB-deskundige]5 of de architect over alle gegevens die hij nodig heeft voor de berekening van de energieprestatie en de follow-up van de EPB-eisen, op basis waarvan deze laatste een berekening maakt die hij aan de aangever bezorgt vóór het begin van de werf.
```

### brussels-air-climate-energy-code-2013 p-480c8c445af5c648fba1ccdc (context by lk-065515d3-a445-424e-adf6-a3a6a91d0a0c, lk-1ffca29b-f2e2-49b8-9377-13d7d40aad4c, lk-2e6be696-826e-4a39-b1de-7fe8ab1d27b5, lk-40338159-1222-471d-9b9e-492136f5ed9d, lk-51026e9c-1c88-4d33-8da9-085087ca8ca5)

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

### brussels-air-climate-energy-code-2013 p-aa20eea70a592a6059ac9fba (context by lk-209aa1f8-6c41-4eeb-b995-3de354e8ee61)

```text
3° op de administratieve boetes ;
4° op de verschuldigde taksen en de opcentiemen of opdeciemen.
Het eventuele saldo wordt terugbetaald aan de persoon aan wie het voertuig toebehoorde.]1
----------
(1)<Ingevoegd bij ORD 2017-12-07/03, art. 9, 006; Inwerkingtreding : 01-01-2018>
```

### brussels-air-climate-energy-code-2013 p-ec80f3dd519626048657ef42 (cited by lk-209aa1f8-6c41-4eeb-b995-3de354e8ee61)

```text
Art. 3.2.23.[1 § 1. De persoon aan wie een administratieve boete opgelegd werd op basis van de artikelen 3.2.16 tot en met [2 3.2.26]2, artikel 3.4.1/1 en de uitvoeringsbesluiten ervan, of desgevallend de persoon die hoofdelijk gehouden is tot betaling, kan een schriftelijke bezwaar indienen tegen het bedrag van de boete bij de door de Regering aangestelde contractuele of statutaire ambtenaar.
De persoon wiens verzoek tot afwijking op basis van artikel 3.2.16, § 2 geweigerd werd, kan een schriftelijk bezwaar indienen tegen deze weigering bij de door de Regering aangestelde contractuele of statutaire ambtenaar. In het geval dat geen antwoord of beslissing verkregen werd binnen een termijn van 62 dagen, te rekenen vanaf de zevende dag volgend op de ontvangst van het verzoek door de voormelde ambtenaar, wordt het ontbreken van enige reactie gelijkgesteld aan een stilzwijgende weigering van de afwijking.
§ 2. De bezwaren moeten gemotiveerd zijn en, op straffe van verval, ingediend worden binnen een termijn van 30 dagen te rekenen vanaf de zevende dag volgend op :
1° het versturen van het betalingsverzoek bedoeld in artikel 3.2.21 ;
2° de vaststelling van de overtreding in geval van een controle op de openbare weg ;
3° de beslissing van weigering tot afwijking bedoeld in artikel 3.2.16, § 2.
Er kan met terugwerkende kracht een afwijking vastgesteld worden die werd aangevraagd vóór of tijdens een overgangsperiode, in het geval deze laattijdig aanvaard zou zijn, om de betaling van de boete te doen uitdoven.
§ 3. Aan de personen die de bezwaren ingediend hebben, wordt een ontvangstbewijs afgeleverd, dat de datum van ontvangst van het administratief beroep vermeldt.
§ 4. Indien de persoon die het bezwaar indient of zijn raadsman hierom heeft verzocht, wordt hij gehoord. Daartoe wordt hij uitgenodigd om zich te melden binnen de aangegeven termijn.
§ 5. Zolang er geen beslissing genomen is, kan de persoon die het bezwaar ingediend heeft zijn oorspronkelijke bezwaar aanvullen met nieuwe, schriftelijk opgemaakte grieven, zelfs indien voorgelegd buiten de in § 2 voorziene termijnen.
§ 6. De ambtenaar bedoeld in § 1 doet als administratieve overheid een uitspraak over de grieven geformuleerd door de bezwaarindiener. Als hij de middelen van de bezwaarindiener ongegrond acht, deelt hij hem dit in een gemotiveerde beslissing mee.
§ 7. Het indienen van een administratief bezwaarschrift schorst de betalingstermijn van de boete niet, doch er mag geen enkele maatregel voor gedwongen invordering ten uitvoer gebracht worden vooraleer er een onherroepelijke beslissing is genomen.
§ 8. De beslissing met betrekking tot een bezwaarschrift is onherroepelijk bij ontstentenis van het inleiden van een vordering bij de politierechtbank uiterlijk binnen een termijn van drie maanden vanaf de kennisgeving ervan.
De beslissing wordt definitief en uitvoerbaar na het verstrijken van de gerechtelijke beroepstermijnen en wordt betekend per aangetekende zending per post of elektronisch aangetekende zending.]1
----------
(1)<Ingevoegd bij ORD 2017-12-07/03, art. 10, 006; Inwerkingtreding : 01-01-2018>
(2)<ORD 2024-03-07/16, art. 74, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-3d29ee0bf7de0bbc1e997d09 (context by lk-209aa1f8-6c41-4eeb-b995-3de354e8ee61)

```text
Art. 3.2.24. [1 § 1. De in artikel 3.4.1/1 bedoelde invordering van de boete, de interesten en de vermeerderingen verjaart na vijf jaar, te rekenen vanaf de dag waarop deze vastgelegd werd.
De invordering van de in het kader van de boete te veel ontvangen bedragen, verjaart binnen de vijf jaar, te rekenen vanaf het moment van de betaling van het niet-verschuldigde bedrag.
Indien de gegevens kunnen bijdragen aan het bewijs van een overtreding, zijn de verjaringstermijnen voor de invordering van de administratieve boete, zoals bepaald in dit artikel, van toepassing.
§ 2. Elke rechtsvordering betreffende de vestiging of de invordering van de boete en de vermeerderingen, ingesteld door het Gewest, door de schuldenaar van de boete of door enige andere persoon, schorst de verjaring. De schorsing vangt aan op het ogenblik van de inleidende akte en wordt beëindigd als de gerechtelijke beslissing in kracht van gewijsde is getreden.]1
----------
(1)<Ingevoegd bij ORD 2017-12-07/03, art. 11, 006; Inwerkingtreding : 01-01-2018>
```

### brussels-air-climate-energy-code-2013 p-e0280702f5aae16dae6e8638 (context by lk-20aaa784-4c56-4d8b-8a29-425ab9c43198)

```text
Art. 2.4.12. [1 De overheden delen jaarlijks uiterlijk op 30 juni aan Leefmilieu Brussel de gegevens mee die relevant zijn voor de verslaggeving om te voldoen aan de eisen van de verordening (EU) 2018/1999 van het Europees Parlement en de Raad van 11 december 2018 inzake de governance van de energie-unie en van de klimaatactie, tot wijziging van Richtlijn 94/22/EG, Richtlijn 98/70/EG, Richtlijn 2009/31/EG, Verordening (EG) nr. 663/2009, Verordening (EG) nr. 715/2009, Richtlijn 2009/73/EG, Richtlijn 2009/119/EG van de Raad, Richtlijn 2010/31/EU, Richtlijn 2012/27/EU, Richtlijn 2013/30/EU en Richtlijn (EU) 2015/652 van de Raad, en tot intrekking van Verordening (EU) nr. 525/2013 of voor statistische, evaluatie- of studiedoeleinden die krachtens Europese of internationale regelgeving vereist zijn.
Deze nuttige gegevens zijn onder meer:
1° eindenergieverbruik per overheid en per NACE-code;
2° een lijst van uitgevoerde energiebesparende maatregelen.
De Regering kan de lijst van gegevens en de verzamelmethoden nader specificeren en aanvullen.
Voor de toepassing van dit artikel kan de Regering het toepassingsgebied nader bepalen, met name door te bepalen wat onder de definitie van overheid valt en kan ze deze verder uitbreiden dan wat in artikel 1.3.1, 4°, is bedoeld.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 54, 017; Inwerkingtreding : 01-04-2024>
TITEL 5. - Bepalingen betreffende de professionals [1 en de ondernemingen]1
----------
(1)<ORD 2015-12-18/51, art. 8, 004; Inwerkingtreding : 23-01-2016>
HOOFDSTUK 1. - Erkenning en certificering van de professionals
```

### brussels-air-climate-energy-code-2013 p-b4aeea2df51ca56fb27ee22f (cited by lk-20aaa784-4c56-4d8b-8a29-425ab9c43198)

```text
Art. 2.5.1.§ 1. De Regering onderwerpt de volgende personen aan de toekenning van een erkenning :
1° de [5 EPB-deskundige]5 bedoeld in artikel 2.1.1, 15° ;
2° de [5 EPB-deskundige]5 bedoeld in artikel 2.1.1, 16° ;
3° [2 ...]2
4° de [4 EPB-controleur]4 bedoeld in artikel 2.1.1, 18° ;
5° de auditor bedoeld in artikel 2.2.20 [1 en artikel 2.5.7]1;
6° [2 ...]2
7° de technicus belast met de oplevering van de installaties bedoeld in artikel 2.1.1, 39°.
De Regering kan nog andere professionals onderwerpen aan de toekenning van een erkenning in uitvoering van de artikelen 2.2.17 en 2.2.19.
§ 2. De Regering onderwerpt de publiekrechtelijke of privaatrechtelijke natuurlijke of rechtspersonen, die voor de effectenbeoordeling bedoeld in artikel 2.3.54, § 4 aangesteld kunnen worden, aan een erkenning of registratie.
De Regering bepaalt de procedure en de voorwaarden van de erkenning of de registratie.
[3 § 3. De Regering kan in het kader van de uitvoering van de door of krachtens onderhavig boek opgelegde verplichtingen, de organisatie van een kwaliteitskader opleggen aan aannemers van bouw- en renovatiewerkzaamheden of -diensten. In dat geval bepaalt de Regering de modaliteiten van het kwaliteitskader, alsmede de procedure en de voorwaarden voor de erkenning van de organisator van dat kwaliteitskader.]3
----------
(1)<ORD 2015-12-18/51, art. 9, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 21, 007; Inwerkingtreding : 01-11-2018>
(3)<ORD 2024-03-07/16, art. 55, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10,3°, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
Art. 2_5.1.TOEKOMSTIG_RECHT.
§ 1. De Regering onderwerpt de volgende personen aan de toekenning van een erkenning :
```

### brussels-air-climate-energy-code-2013 p-904f02300d0dac2ec4af7a4a (context by lk-20aaa784-4c56-4d8b-8a29-425ab9c43198)

```text
1° de [6 EPB-deskundige]6 bedoeld in artikel 2.1.1, 15° ;
2° [5 ...]5
3° [2 ...]2
4° de [4 EPB-controleur]4 bedoeld in artikel 2.1.1, 18° ;
5° de auditor bedoeld in artikel 2.2.20 [1 en artikel 2.5.7]1;
6° [2 ...]2
7° de technicus belast met de oplevering van de installaties bedoeld in artikel 2.1.1, 39°.
De Regering kan nog andere professionals onderwerpen aan de toekenning van een erkenning in uitvoering van de artikelen 2.2.17 en 2.2.19.
§ 2. De Regering onderwerpt de publiekrechtelijke of privaatrechtelijke natuurlijke of rechtspersonen, die voor de effectenbeoordeling bedoeld in artikel 2.3.54, § 4 aangesteld kunnen worden, aan een erkenning of registratie.
De Regering bepaalt de procedure en de voorwaarden van de erkenning of de registratie.
[3 § 3. De Regering kan in het kader van de uitvoering van de door of krachtens onderhavig boek opgelegde verplichtingen, de organisatie van een kwaliteitskader opleggen aan aannemers van bouw- en renovatiewerkzaamheden of -diensten. In dat geval bepaalt de Regering de modaliteiten van het kwaliteitskader, alsmede de procedure en de voorwaarden voor de erkenning van de organisator van dat kwaliteitskader.]3
----------
(1)<ORD 2015-12-18/51, art. 9, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 21, 007; Inwerkingtreding : 01-11-2018>
(3)<ORD 2024-03-07/16, art. 55, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10,3°, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 55,1°, 017; Inwerkingtreding : onbepaald >
(6)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-8370bc61bc79b883f4bbefa9 (context by lk-2e6be696-826e-4a39-b1de-7fe8ab1d27b5, lk-3aeb6ebf-2704-42e4-b0fa-a62cb2f41610)

```text
3° de aangever voor de eenvoudig gerenoveerde EPB-eenheden waarvan de [4 aanvraag van een stedenbouwkundige vergunning]4 vrijgesteld is van de tussenkomst van een architect.
[1 § 4. In het geval waarin, bij afwijking van de vorige paragraaf, een eenvoudig gerenoveerde EPB-eenheid is opgenomen in dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4 als een nieuwe [3 , met nieuw gelijkgestelde]3 of een zwaar gerenoveerde EPB-eenheid, stelt de [5 EPB-deskundige]5 de kennisgeving van het begin van de werkzaamheden voor de eenvoudig gerenoveerde EPB-eenheid op.]1
----------
(1)<ORD 2018-07-23/10, art. 9, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 31, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-84a1d8c74795ebf43f2e33cb (cited by lk-3d88b035-606b-49cb-a6c0-e8ce36e46faf, lk-40338159-1222-471d-9b9e-492136f5ed9d)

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

