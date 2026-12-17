# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 10.9,
  "detail": "run by the remote factory executor at 29ef19a219b36e7d0295da97733a12b374e077b9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 29ef19a219b36e7d0295da97733a12b374e077b9"
 }
]
```

## lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c

- inputSha256: `ba99ca09611dcd3f6a353bfea717447899eafed1e206555aa9d04102b524ffda`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5fe265e27ad2c0fee6a192e8 (context), flemish-energy-decree-2009/p-9db00e05cf8d7cf30f223c69 (cited), flemish-energy-decree-2009/p-35218e4af3ce3dedd082daad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c","kind":"reference","title":"Statutory grant portal applicant and building data categories","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"§ 3. In het kader van het unieke loket, vermeld in paragraaf 1, kunnen de volgende persoonsgegevens of categorieën van persoonsgegevens opgevraagd en verwerkt worden:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"1° de volgende gegevens over de premieaanvrager of de persoon namens wie de premie wordt aangevraagd:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"a) het huidige adres en de vorige adressen en de contactgegevens;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"b) de gezinssamenstelling, de personen ten laste en de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"c) de handicap van de persoon namens wie de premie wordt aangevraagd, of van de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"d) de burgerlijke staat;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"2° de volgende gegevens over het inkomen van de persoon namens wie de premie wordt aangevraagd, of het inkomen van de personen met wie de persoon samenwoont namens wie de premie wordt aangevraagd, voor de premies waar een inkomensgrens van toepassing is:"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"a) het gezamenlijk belastbaar inkomen;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"b) het afzonderlijk belastbaar inkomen;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"c) het leefloon;"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"d) de inkomensvervangende tegemoetkoming aan personen met een handicap;"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"e) de beroepsinkomsten die van belasting vrijgesteld zijn, uit het buitenland of verworven bij een Europese of internationale instelling;"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"3° de zakelijke rechten waarvan de persoon namens wie de premie wordt aangevraagd, houder is;"},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"4° de volgende gegevens over het gebouw of de energieopwekkingsinstallatie waarvoor een premie wordt aangevraagd:"},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"a) de aard;"},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"b) de ligging;"},{"id":"e17","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"c) de ouderdom;"},{"id":"e18","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"d) de eigendom of zakelijke rechten die erop zijn gevestigd;"},{"id":"e19","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"e) de EAN-code van het toegangspunt;"},{"id":"e20","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"f) het energieprestatiecertificaat;"}],"actor":{"text":"Statutory grant portal processing actors","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},"action":{"text":"May request and process specified applicant/household data, income data where income limit applies, property rights and building or generation-installation attributes, including EAN and EPC.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},"conditions":[{"text":"Relevant grant application and statutory processing scope; income categories only for grants subject to income limit.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]}],"limitations":["Article 12.6.1 §3 points 1–4. Read with points 5–6 and statutory limitations on disability status, necessity, authorised personnel, legal basis and security. No private collection right inferred.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-3c5a893f-265b-48c6-823d-5583be6d2077

- inputSha256: `9eacb51707b6b7b2090b4f3b6c8f13281bc975a9e3274c9179c04c70c5dc5836`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-71790c4164a455d6318b777b (context), flemish-energy-decree-2009/p-4d75801e13e1667bd954725a (cited), flemish-energy-decree-2009/p-0762a7d99d7c7b4f4bcbe22c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3c5a893f-265b-48c6-823d-5583be6d2077","kind":"financial","title":"Payment of energy expert or EPB reporter fee","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4d75801e13e1667bd954725a","versionId":"1410207","versionStart":"2011-12-15","quote":"§ 3. De retributie is hoofdelijk verschuldigd door de verslaggever of de energiedeskundige. De retributie moet binnen de door de Vlaamse Regering bepaalde termijn worden betaald aan de door de Vlaamse Regering aangewezen ontvangers."}],"actor":{"text":"EPB reporter or energy expert","evidenceIds":["e1"]},"action":{"text":"Pay the applicable fee, for which the reporter or expert is jointly and severally liable, to the designated recipients within the government-set period.","evidenceIds":["e1"]},"conditions":[{"text":"Fee applicable under article 11.3.1.","evidenceIds":["e1"]}],"timing":[{"text":"Within period determined by Flemish Government.","evidenceIds":["e1"]}],"limitations":["Article 11.3.1 §3. Only assigned passage cited; verify paragraphs 1–2, fee triggers and tariff.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-5fb7a8aa-55b4-4e8d-a73c-6e504c528de9

- inputSha256: `c3943a6824c2ed907062e44fb623f36732a5ce4c7011f49bd3efbbe0fa238b67`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-4841577d094613b2564379a4 (context), flemish-energy-decree-2009/p-214b4d1298619976687b3c3d (cited), flemish-energy-decree-2009/p-4950db1090c4ccea0d54718a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5fb7a8aa-55b4-4e8d-a73c-6e504c528de9","kind":"obligation","title":"Monthly EPB-related records from permitting authorities","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-214b4d1298619976687b3c3d","versionId":"1443348","versionStart":"2022-03-21","quote":"Iedere overheid die bevoegd is om omgevingsvergunningen voor stedenbouwkundige handelingen te verlenen of meldingen te registreren, bezorgt het VEKA maandelijks en elektronisch een lijst van de gemelde, vergunde, geschorste en vernietigde gestarte en voltooide werken, wijzigingen of handelingen waarvoor EPB-eisen gelden."}],"actor":{"text":"Authority competent to issue urban planning environmental permits or register notifications","evidenceIds":["e1"]},"action":{"text":"Send VEKA an electronic list of the relevant EPB-subject works, modifications or acts with the statuses identified in the source.","evidenceIds":["e1"]},"conditions":[{"text":"Works, modifications or acts subject to EPB requirements.","evidenceIds":["e1"]}],"timing":[{"text":"Monthly.","evidenceIds":["e1"]}],"limitations":["Article 11.1.14 §2: public authority duty, not a contractor's filing duty; exact data exchange format and municipal additional requirements require separate verification.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-9bb4c712-ddd2-48c6-a69d-636bd18a58e0

- inputSha256: `8b8e0e4d6ce8c546cac648e471af46b6842c73498cefe22af83104cd4abb478f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-12b52cf37a3dff0d80286659 (context), flemish-energy-decree-2009/p-198001c87f135bd004c5b58f (cited), flemish-energy-decree-2009/p-b21fe7f91539dd10aba46014 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9bb4c712-ddd2-48c6-a69d-636bd18a58e0","kind":"reference","title":"EPC database access for energy expert and building owner","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-198001c87f135bd004c5b58f","versionId":"1504701","versionStart":"2024-06-13","quote":"De energiedeskundige en de eigenaar van een gebouw waarvoor een energieprestatiecertificaat is opgesteld hebben alleen toegang tot de gegevens van hun eigen dossiers."}],"actor":{"text":"Energy expert and owner of building with an EPC","evidenceIds":["e1"]},"action":{"text":"Access only their own dossiers in the EPC database.","evidenceIds":["e1"]},"conditions":[{"text":"Energy performance certificate has been drawn up for the building.","evidenceIds":["e1"]}],"limitations":["Article 11.2.3 §3: not a general authorisation for Flie to access government data; verify lawful access channels and identity.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-ac85b269-8095-40f4-909a-5b347702a908

- inputSha256: `aaa349e64f3f8c0632228d603ece6a6684c6bdfa8741ef2d316fe7734e84f514`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-0900f4302bf6ea1e65c7f08c (context), flemish-energy-decree-2009/p-1825548ec8a57f7d57daf304 (cited), flemish-energy-decree-2009/p-d902a2464f154da476cdd9c0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ac85b269-8095-40f4-909a-5b347702a908","kind":"reference","title":"EPC ownership-document access and identification retention for VEKA","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1825548ec8a57f7d57daf304","versionId":"1443493","versionStart":"2022-03-21","quote":"§ 2. Op eenvoudig verzoek krijgen de personeelsleden, vermeld in paragraaf 1, van de gemeente, het kadaster en de bewaarder der hypotheken, elk voor hun ambtsgebied, kosteloos toegang tot of een kopie van al de documenten betreffende de eigendom en het gebruik van gebouwen, die krachtens artikel 11.2.1, § 1, over een energieprestatiecertificaat dienen te beschikken."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1825548ec8a57f7d57daf304","versionId":"1443493","versionStart":"2022-03-21","quote":"De personeelsleden, vermeld in paragraaf 1, kunnen voor de unieke identificatie van de eigenaar van een gebouw, die krachtens artikel 11.2.1, § 1, over een energieprestatiecertificaat dient te beschikken, aan de gemeente of het kadaster het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opvragen en gebruiken."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-1825548ec8a57f7d57daf304","versionId":"1443493","versionStart":"2022-03-21","quote":"Voor de verwerking van deze persoonsgegevens geldt een bewaartermijn die duurt tot vijf jaar na de dag waarop het dossier is afgesloten, en in elk geval een bewaartermijn van maximaal tien jaar. Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."}],"actor":{"text":"VEKA inspection staff, municipality, cadastre and mortgage registrar","evidenceIds":["e1","e2","e3"]},"action":{"text":"On request provide free access or copies of ownership and use documents for buildings required to have EPC; VEKA staff may request and use specified identifiers from municipality or cadastre.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Inspection under article 13.1.5 §1; building subject to article 11.2.1 §1 EPC requirement.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Personal data kept until five years after file closure, maximum ten years.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 13.1.5 §2. VEKA is controller; does not authorise a private application to access registry identifiers.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-ad7d8f78-c121-4e61-adb4-1cb5051a1f95

- inputSha256: `38f05be45a8cbec06269bcb3883179d9573d49921ea91d2b14d59f38d764f931`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-a45050259a14c5d617c6cb0e (context), flemish-energy-decree-2009/p-bd8a28f7da5626fe4dac17c3 (cited), flemish-energy-decree-2009/p-8f59e1d969695e84931599d6 (cited), flemish-energy-decree-2009/p-821cde95edd32b050da68657 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ad7d8f78-c121-4e61-adb4-1cb5051a1f95","kind":"exception","title":"Historical EPB reporter recognition transition","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-bd8a28f7da5626fe4dac17c3","versionId":"1413993","versionStart":"2021-01-01","quote":"§ 1. In afwijking van artikel 10.1.3, § 1, kan de Vlaamse Regering voor verslaggevers die zich voor 1 januari 2015 als zodanig al in de energieprestatiedatabank geregistreerd hebben en die minstens één startverklaring of één EPB-aangifte ingediend hebben, uitzonderingen toestaan op de erkenningsvoorwaarden."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-8f59e1d969695e84931599d6","versionId":"1413993","versionStart":"2021-01-01","quote":"§ 2. In afwijking van artikel 11.1.6/1, § 1, tweede lid, beschikken verslaggevers over een termijn tot en met 30 juni 2017 om de mandaten, functies of activiteiten die tot de onverenigbaarheid, vermeld in artikel 11.1.6/1, § 1, tweede lid, aanleiding geven neer te leggen, en om desgevallend hun statuten aan te passen. Als de verslaggever nalaat de onverenigbare mandaten of functies neer te leggen, dan kan het VEKA de erkenning intrekken."}],"actor":{"text":"Flemish Government, EPB reporters and VEKA","evidenceIds":["e1","e2"]},"action":{"text":"Government may allow exceptions to recognition conditions for qualifying pre-2015 reporters; historical transition allowed time to relinquish incompatible functions and adapt statutes, with possible withdrawal of recognition for failure.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Registered before 1 January 2015 and submitted at least one start declaration or EPB declaration for recognition exception.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Incompatibility transition deadline 30 June 2017 inclusive.","evidenceIds":["e1","e2"]}],"limitations":["Article 15.3.5/6. Historical delegated exceptions not a current general recognition waiver.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-bf65dc14-4a63-4c11-b974-b3abdc5e87f5

- inputSha256: `c9537a035e5db8df04587636a5aac832b4cf566b31802b61f471875c4454c901`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-72d21364964cc45207ea6dea (context), flemish-energy-decree-2009/p-95fcd55aa066ad48c1b4f0ac (cited), flemish-energy-decree-2009/p-cefa83e9874726dd1fde6a12 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf65dc14-4a63-4c11-b974-b3abdc5e87f5","kind":"reference","title":"Renewable energy minimum within EPB requirements","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-95fcd55aa066ad48c1b4f0ac","versionId":"1182024","versionStart":"2011-12-15","quote":"De Vlaamse Regering kan bij het bepalen van de EPB-eisen voor nieuwe gebouwen en bestaande gebouwen die ingrijpend worden gerenoveerd, vastleggen dat een minimumniveau van energie uit hernieuwbare energiebronnen moet worden gehaald."}],"actor":{"text":"Flemish Government.","evidenceIds":["e1"]},"action":{"text":"May set a minimum renewable energy level when determining EPB requirements.","evidenceIds":["e1"]},"conditions":[{"text":"New buildings and existing buildings undergoing major renovation.","evidenceIds":["e1"]}],"limitations":["Article 11.1.3 delegates authority; it does not itself specify the minimum or create a universal contractor obligation.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-ced3709d-cd82-46de-a66f-9f378cfa6a62

- inputSha256: `1c7576954a05d3af749a4f54dc104e9715e09796f554e9f67bb67397817103b8`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b570010f067ea4409c2508a6 (context), flemish-energy-decree-2009/p-ea63dd46e505626028aa6840 (cited), flemish-energy-decree-2009/p-7f2ee419e93a2262a686f4fa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ced3709d-cd82-46de-a66f-9f378cfa6a62","kind":"obligation","title":"Priority digital meter installation for construction and renovation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ea63dd46e505626028aa6840","versionId":"1426132","versionStart":"2021-06-16","quote":"De netbeheerder plaatst een digitale meter bij netgebruikers met een laagspanningsaansluiting < 56 kVA en in de volgende gevallen met voorrang:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ea63dd46e505626028aa6840","versionId":"1426132","versionStart":"2021-06-16","quote":"1° bij nieuwbouw en ingrijpende renovatie;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ea63dd46e505626028aa6840","versionId":"1426132","versionStart":"2021-06-16","quote":"2° bij verplichte metervervanging;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-ea63dd46e505626028aa6840","versionId":"1426132","versionStart":"2021-06-16","quote":"3° bij installatie van nieuwe decentrale productie-installaties met een maximaal AC-vermogen van 10 kVa;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-ea63dd46e505626028aa6840","versionId":"1426132","versionStart":"2021-06-16","quote":"7° op verzoek van de netgebruiker."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-ea63dd46e505626028aa6840","versionId":"1426132","versionStart":"2021-06-16","quote":"De Vlaamse Regering kan op basis van de kosten-batenanalyse bijkomende gevallen bepalen waarin de netbeheerder een digitale meter met voorrang plaatst."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-ea63dd46e505626028aa6840","versionId":"1426132","versionStart":"2021-06-16","quote":"De Vlaamse Regering bepaalt de timing en de modaliteiten voor het plaatsen van de meters, vermeld in het eerste en derde lid."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-ea63dd46e505626028aa6840","versionId":"1426132","versionStart":"2021-06-16","quote":"In afwijking van het eerste lid kan de distributienetbeheerder, in afwachting van de beschikbaarheid van een digitale meter die met de distributienetbeheerder via bekabeling communiceert, op vraag van de netgebruiker voorlopig een elektronische meter zonder communicatiemiddel plaatsen."}],"actor":{"text":"Network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"action":{"text":"Install digital meters for low-voltage users in scope, prioritising the listed cases, including new construction, major renovation, mandatory replacement, qualifying new decentralised production and user requests.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Low-voltage connection below 56 kVA.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]}],"exceptions":[{"text":"Pending availability of a wired-communication digital meter, the distribution operator may provisionally install a noncommunicating electronic meter upon user request.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]}],"timing":[{"text":"Timing and modalities determined by Flemish Government.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]}],"quantities":[{"text":"Connection strictly below 56 kVA; new decentralised production category maximum AC capacity 10 kVA.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]}],"limitations":["Article 4.1.22/2. List here is selective; verify all priority categories, current rollout and implementing dates.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-5fe265e27ad2c0fee6a192e8 (context by lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c)

```text
§ 2. De diensten van de Vlaamse overheid die de Vlaamse Regering aanwijst, worden belast met de behandeling van premieaanvragen in het kader van het unieke loket, vermeld in het paragraaf 1. De Vlaamse Regering bepaalt welke premies onder dat unieke loket vallen.
In het kader van het unieke loket, vermeld in paragraaf 1, kan de Vlaamse Regering de distributienetbeheerder of zijn werkmaatschappij bepaalde taken toekennen die verband houden met de behandeling en de verwerking van premieaanvragen en die verband houden met de uitbetaling van premies voor werkzaamheden aan gebouwen, om rationeel energiegebruik te bevorderen of voor energieopwekkingsinstallaties. De Vlaamse Regering bepaalt voor welke type premies dat van toepassing is en wijst de diensten van de Vlaamse overheid of de energiehuizen aan die daarbij worden betrokken. De distributienetbeheerder of zijn werkmaatschappij kan voor zijn taken in het kader van het unieke loket een vergoeding krijgen die de Vlaamse Regering bepaalt.
De Vlaamse Regering kan nadere voorwaarden en modaliteiten vastleggen voor de gegevensuitwisseling tussen de diensten van de Vlaamse overheid, vermeld in het eerste lid, en de distributienetbeheerder of zijn werkmaatschappij, vermeld in het tweede lid.
```

### flemish-energy-decree-2009 p-9db00e05cf8d7cf30f223c69 (cited by lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c)

```text
§ 3. In het kader van het unieke loket, vermeld in paragraaf 1, kunnen de volgende persoonsgegevens of categorieën van persoonsgegevens opgevraagd en verwerkt worden:
1° de volgende gegevens over de premieaanvrager of de persoon namens wie de premie wordt aangevraagd:
a) het huidige adres en de vorige adressen en de contactgegevens;
b) de gezinssamenstelling, de personen ten laste en de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;
c) de handicap van de persoon namens wie de premie wordt aangevraagd, of van de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;
d) de burgerlijke staat;
2° de volgende gegevens over het inkomen van de persoon namens wie de premie wordt aangevraagd, of het inkomen van de personen met wie de persoon samenwoont namens wie de premie wordt aangevraagd, voor de premies waar een inkomensgrens van toepassing is:
a) het gezamenlijk belastbaar inkomen;
b) het afzonderlijk belastbaar inkomen;
c) het leefloon;
d) de inkomensvervangende tegemoetkoming aan personen met een handicap;
e) de beroepsinkomsten die van belasting vrijgesteld zijn, uit het buitenland of verworven bij een Europese of internationale instelling;
3° de zakelijke rechten waarvan de persoon namens wie de premie wordt aangevraagd, houder is;
4° de volgende gegevens over het gebouw of de energieopwekkingsinstallatie waarvoor een premie wordt aangevraagd:
a) de aard;
b) de ligging;
c) de ouderdom;
d) de eigendom of zakelijke rechten die erop zijn gevestigd;
e) de EAN-code van het toegangspunt;
f) het energieprestatiecertificaat;
```

### flemish-energy-decree-2009 p-35218e4af3ce3dedd082daad (context by lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c)

```text
5° de gegevens over de uitgevoerde werken waarvoor een premie wordt aangevraagd, met inbegrip van facturen;
6° alle andere gegevens dan de gegevens, vermeld in punt 1° tot en met 5°, die verband houden met de premievoorwaarden die de Vlaamse Regering krachtens dit decreet of krachtens de Vlaamse Codex Wonen van 2021 vaststelt en die noodzakelijk zijn om de premie toe te kennen.
Om na te gaan of de persoon namens wie de premie wordt aangevraagd, recht heeft op de premie, doet de dienst die de Vlaamse Regering conform paragraaf 2, eerste lid, aanwijst, de distributienetbeheerder of de werkmaatschappij conform artikel 6, lid 1, c), en artikel 9, lid 2, g), van de algemene verordening gegevensbescherming, een beroep op de bevoegde diensten van de Federale Overheidsdienst Financiën, op het Rijksregister, op de Kruispuntbank van de Sociale Zekerheid, op de lokale besturen en op het toegangsregister om digitaal toegang te krijgen tot de noodzakelijke gegevens conform de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens die van toepassing is bij de mededeling van persoonsgegevens, zoals ze, in voorkomend geval, op federaal of Vlaams niveau verder is of wordt gespecificeerd.
De vastgestelde handicap van de persoon namens wie de premie wordt aangevraagd, of zijn inwonende gezinsleden wordt opgevraagd en verwerkt conform artikel 9, lid 2, g), van de algemene verordening gegevensbescherming. De gegevens met betrekking tot een handicap worden opgevraagd en verwerkt om te bepalen of de aanvrager of de persoon namens wie de premie wordt aangevraagd in aanmerking komt voor een specifieke premieverhoging. Enkel het statuut van de persoon kan worden opgevraagd en verwerkt.
Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opgevraagd en verwerkt worden in het kader van de automatische verwerking van de gegevens, vermeld in het eerste lid.
De Vlaamse Dienstenintegrator en de Kruispuntbank van de Sociale Zekerheid staan mee in voor de organisatie en coördinatie van de gegevensstromen. Alleen de personeelsleden van de dienst die de Vlaamse Regering conform paragraaf 2, eerste lid, aanwijst, van de distributienetbeheerder of van de werkmaatschappij die belast zijn met de beoordeling van de aanvragen van een tegemoetkoming, kunnen de gegevens, vermeld in het eerste lid, opvragen en verwerken. De dienst die de Vlaamse Regering conform paragraaf 2 aanwijst, de distributienetbeheerder of de werkmaatschappij houdt een lijst van die personeelsleden ter beschikking en zorgt ervoor dat de aangewezen personen door een wettelijke of statutaire verplichting, of door een evenwaardige contractuele bepaling ertoe gehouden zijn het vertrouwelijke karakter van de betrokken gegevens in acht te nemen.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket is de dienst die de Vlaamse Regering, conform paragraaf 2, eerste lid, aanwijst, de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de taken die conform paragraaf 2, eerste lid, aan die dienst worden toegekend.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket is de distributienetbeheerder of zijn werkmaatschappij de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de taken die aan de distributienetbeheerder of zijn werkmaatschappij conform paragraaf 2, tweede lid, worden toegekend.
```

### flemish-energy-decree-2009 p-71790c4164a455d6318b777b (context by lk-3c5a893f-265b-48c6-823d-5583be6d2077)

```text
§ 2. Met inachtneming van de ter zake geldende grondwettelijke regelen bepaalt de Vlaamse Regering het tarief van de retributie alsook de wijze waarop en de instantie waardoor de retributie wordt geïnd.
```

### flemish-energy-decree-2009 p-4d75801e13e1667bd954725a (cited by lk-3c5a893f-265b-48c6-823d-5583be6d2077)

```text
§ 3. De retributie is hoofdelijk verschuldigd door de verslaggever of de energiedeskundige. De retributie moet binnen de door de Vlaamse Regering bepaalde termijn worden betaald aan de door de Vlaamse Regering aangewezen ontvangers.
```

### flemish-energy-decree-2009 p-0762a7d99d7c7b4f4bcbe22c (context by lk-3c5a893f-265b-48c6-823d-5583be6d2077)

```text
§ 1. Het VEKA berekent en actualiseert minstens jaarlijks de onrendabele toppen volgens een procedure en methode die door de Vlaamse Regering wordt vastgelegd, als vermeld in § 3. De Vlaamse Regering bepaalt in dit kader de verschillende categorieën waarvoor een onrendabele top wordt berekend en houdt daarbij minstens rekening met de gehanteerde technologievorm, de vermogensklasse en de gebruikte brandstof.
De onrendabele toppen worden berekend voor representatieve projectcategorieën. De Vlaamse Regering legt deze representatieve projectcategorieën vast. De Vlaamse Regering kan ook niet-representatieve projectcategorieën vastleggen waarvoor per project een specifieke onrendabele top wordt bepaald.
De onrendabele toppen worden berekend voor nieuwe projecten die certificaten kunnen ontvangen op grond van artikel 7.1.1, § 2, of artikel 7.1.2, § 2, volgens een methodiek die de Vlaamse Regering vastlegt, als vermeld in § 4.
De onrendabele toppen worden ook berekend voor lopende projecten voor de periode dat ze certificaten kunnen ontvangen op grond van artikel 7.1.1, § 1, vierde en vijfde lid, en § 2 of § 3 of artikel 7.1.2, § 2 of § 3, volgens een methodiek die de Vlaamse Regering vastlegt, als vermeld in § 4.
Op basis van de onrendabele toppen berekent het VEKA telkens ook de overeenstemmende bandingfactoren.
De bandingfactoren die van toepassing zijn worden zowel voor nieuwe als voor lopende projecten aangepast als de geactualiseerde bandingfactor meer dan 2 % afwijkt van de bandingfactor die van toepassing is.
De geactualiseerde bandingsfactoren voor lopende projecten en voor nieuwe projecten met een startdatum vanaf 1 augustus tot en met 31 december van het lopende kalenderjaar zijn één maand na de actualisering van toepassing.
Het VEKA deelt minstens een keer per jaar en dit in elk geval voor 30 juni het rapport met de berekening van de onrendabele toppen en overeenstemmende bandingfactoren voor de representatieve en niet-representatieve projectcategorieën, bedoeld in het tweede lid mee aan de Vlaamse Regering en aan de minister.
De Vlaamse Regering legt de procedure vast voor aanpassing van de nieuwe banding factoren op basis van het rapport, meegedeeld aan de Vlaamse Regering en de minister.
Voor relevante technologieën en projecten die buiten de vastgestelde representatieve projectcategorieën vallen, legt het VEKA ook een voorstel voor op basis van een berekening van de onrendabele top en de bandingfactor. Daarbij legt het VEKA op basis van het verwachte aantal toe te kennen certificaten een analyse voor van de verwachte impact op de certificatenmarkt en de certificatenverplichting.
```

### flemish-energy-decree-2009 p-4841577d094613b2564379a4 (context by lk-5fb7a8aa-55b4-4e8d-a73c-6e504c528de9)

```text
§ 1. Het VEKA houdt een energieprestatiedatabank bij. Het VEKA ziet erop toe dat regelmatig bijgewerkte lijsten met geregistreerde verslaggevers ter beschikking worden gesteld.
```

### flemish-energy-decree-2009 p-214b4d1298619976687b3c3d (cited by lk-5fb7a8aa-55b4-4e8d-a73c-6e504c528de9)

```text
§ 2. De Vlaamse Regering bepaalt welke gegevens uit de melding, de aanvraag voor de omgevingsvergunning voor stedenbouwkundige handelingen en de omgevingsvergunning voor stedenbouwkundige handelingen door de overheid die de omgevingsvergunning voor stedenbouwkundige handelingen heeft verleend, elektronisch worden bijgehouden. Iedere overheid die bevoegd is om omgevingsvergunningen voor stedenbouwkundige handelingen te verlenen of meldingen te registreren, bezorgt het VEKA maandelijks en elektronisch een lijst van de gemelde, vergunde, geschorste en vernietigde gestarte en voltooide werken, wijzigingen of handelingen waarvoor EPB-eisen gelden. Deze gegevens worden opgenomen in de energieprestatiedatabank. De Vlaamse Regering legt vast in welke vorm die gegevens uitgewisseld worden.
Wanneer de gemeente strengere eisen vastlegt, als bedoeld in artikel 11.1.1, § 1/1, dan vermeld zij op de lijst, vermeld in het eerste lid, tevens voor welke stedenbouwkundige vergunningen deze strengere eisen van toepassing zijn.
Elke aangifteplichtige of verslaggever, woonachtig of met zetel in België, wordt in de energieprestatiedatabank uniek geïdentificeerd aan de hand van het ondernemingnummer, het rijksregisternummer of het vreemdelingennummer. De Vlaamse Regering kan voor aangifteplichtigen of verslaggevers die niet woonachtig zijn of een zetel hebben in België een alternatieve identificatiemethode vastleggen. De Vlaamse Regering bepaalt de manier waarop deze gegevens in de energieprestatiedatabank worden opgenomen.
In de energieprestatiedatabank worden de documenten, vermeld in artikel 11.1.13, opgenomen en bijgehouden. De Vlaamse Regering zal tevens bepalen welke individuele stavingstukken hierbij in dit kader door de verslaggever worden ingediend en die in de energieprestatiedatabank worden bijgehouden. Het VEKA is verantwoordelijk voor de verwerking van de persoonsgegevens. De stavingstukken worden gedurende een periode van tien jaar bewaard.
De gegevens in de energieprestatiedatabank, met uitzondering van de individuele stavingstukken zoals bepaald door de Vlaamse Regering, zijn alleen toegankelijk voor de diensten van de Vlaamse overheid en de betrokken vergunningverlenende overheid. De verslaggever en de aangifteplichtige hebben alleen toegang tot de gegevens van hun eigen dossiers. De Vlaamse Regering bepaalt tot welke delen van de EPB-aangifte de eigenaar van het gebouw, die geen aangifteplichtige is, toegang heeft. De netbeheerder of zijn werkmaatschappij heeft in het kader van de uitvoering van de hun door of krachtens dit decreet opgelegde openbaredienstverplichtingen toegang tot de energieprestatiedatabank. De Vlaamse Regering bepaalt nadere voorwaarden betreffende welke gegevens worden vrijgegeven en de wijze waarop deze worden vrijgegeven.
In afwijking van het vijfde lid kan het VEKA in het kader van statistische en wetenschappelijke onderzoeksdoeleinden geanonimiseerde gegevens uit de energieprestatiedatabank, al dan niet gekoppeld aan de geanonimiseerde gegevens van andere databanken van de Vlaamse of federale overheid, de netbeheerder of zijn werkmaatschappij, ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt onder welke voorwaarden die gegevens mogen worden gebruikt.
In het kader van monitoring van de energieprestaties van gebouwen kan het VEKA de gegevens uit de energieprestatiedatabank koppelen aan de beschikbare gegevens bij andere databanken van de Vlaamse of federale overheid, bij de netbeheerder of zijn werkmaatschappij. Nadat die gegevens gekoppeld zijn worden die gegevens geanonimiseerd. Ze zijn in geen geval herleidbaar tot een identificeerbare natuurlijke persoon.
```

### flemish-energy-decree-2009 p-4950db1090c4ccea0d54718a (context by lk-5fb7a8aa-55b4-4e8d-a73c-6e504c528de9)

```text
§ 1. De Vlaamse Regering regelt de uitbouw en het beheer van een gecentraliseerde databank, hierna het energiedataplatform te noemen. De databank heeft de volgende doelstellingen:
1° de voorbereiding van het Vlaamse energie- en klimaatbeleid ondersteunen en dat beleid monitoren en evalueren;
2° het energierapport uitwerken;
3° aan de rapporteringsvereisten inzake energie en klimaat voldoen die in de federale, gewestelijke en Europese regelgeving zijn opgenomen;
4° de Vlaamse en Europese doelstellingen inzake energie- en klimaatbeleid opvolgen;
5° data ter beschikking stellen voor energie- en klimaatmodellen, scenarioberekeningen en geografische toepassingen;
6° data ter beschikking stellen voor communicatie en sensibilisering;
7° data voor beleidsmatig wetenschappelijk onderzoek rond energie en klimaat aanleveren;
8° informatievragen van derden rond energie en klimaat beantwoorden.
```

### flemish-energy-decree-2009 p-12b52cf37a3dff0d80286659 (context by lk-9bb4c712-ddd2-48c6-a69d-636bd18a58e0)

```text
§ 2. De personen die een energieprestatiecertificaat uitreiken, sturen de in § 1 vermelde gegevens elektronisch door naar de energieprestatiecertificatendatabank. Deze personen worden in deze databank uniek geïdentificeerd. De Vlaamse Regering bepaalt de voorwaarden voor het elektronisch indienen van die gegevens en kan nadere regels vastleggen met betrekking tot de unieke identificatie.
```

### flemish-energy-decree-2009 p-198001c87f135bd004c5b58f (cited by lk-9bb4c712-ddd2-48c6-a69d-636bd18a58e0)

```text
§ 3. De gegevens in de energieprestatiecertificatendatabank zijn enkel toegankelijk voor de diensten van de Vlaamse overheid, het betrokken energiehuis, de betrokken gemeente en de instrumenterende ambtenaar. De energiedeskundige en de eigenaar van een gebouw waarvoor een energieprestatiecertificaat is opgesteld hebben alleen toegang tot de gegevens van hun eigen dossiers. De netbeheerder of zijn werkmaatschappij heeft in het kader van de uitvoering van de hun door of krachtens dit decreet opgelegde openbaredienstverplichtingen toegang tot de energieprestatiecertificatendatabank. Teneinde hun informerende rol ten volle te kunnen spelen om bij te dragen aan de verbetering van de energiezuinigheid van de woningen hebben kredietgevers in het kader van een kredietaanvraag met onroerende bestemming of voor energiebesparende renovaties, toegang tot de gegevens uit de energieprestatiecertificatendatabank van het gebouw waarop de kredietaanvraag slaat. De Vlaamse Regering bepaalt nadere voorwaarden betreffende welke gegevens worden vrijgegeven en de wijze waarop deze worden vrijgegeven.
In afwijking van het eerste lid kan het VEKA in het kader van statistische en wetenschappelijke onderzoeksdoeleinden geanonimiseerde gegevens uit de energieprestatiecertificatendatabank, al dan niet gekoppeld aan de geanonimiseerde gegevens van andere databanken van de Vlaamse of federale overheid, de netbeheerder of zijn werkmaatschappij, ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt onder welke voorwaarden die gegevens mogen worden gebruikt.
In het kader van monitoring van de energieprestaties van gebouwen kan het VEKA de gegevens uit de energieprestatiecertificatendatabank koppelen aan de beschikbare gegevens bij andere databanken van de Vlaamse of federale overheid, bij de netbeheerder of zijn werkmaatschappij. Nadat die gegevens gekoppeld zijn worden die gegevens geanonimiseerd. Ze zijn dan in geen geval herleidbaar tot een identificeerbare natuurlijke persoon.
In afwijking van het eerste lid kan het VEKA in het kader van wetenschappelijk onderzoek geanonimiseerde gegevens uit de energieprestatiecertificatendatabank ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt onder welke voorwaarden deze gegevens mogen worden gebruikt.
Het VEKA kan, onder de voorwaarden bepaald door de Vlaamse Regering, een opgemaakt energieprestatiecertificaat aanpassen of wijzigen.
```

### flemish-energy-decree-2009 p-b21fe7f91539dd10aba46014 (context by lk-9bb4c712-ddd2-48c6-a69d-636bd18a58e0)

```text
...
```

### flemish-energy-decree-2009 p-0900f4302bf6ea1e65c7f08c (context by lk-ac85b269-8095-40f4-909a-5b347702a908)

```text
§1. De personeelsleden van het VEKA zijn bevoegd om de nodige controles met betrekking tot het energieprestatiecertificaat uit te voeren en om overtredingen van de bepalingen van hoofdstuk II van titel XI en de uitvoeringsbesluiten ervan op te sporen en vast te stellen door een verslag van vaststelling.
Om alle nodige opsporingen en vaststellingen te verrichten, hebben de vermelde personeelsleden toegang tot de bouwplaats en de gebouwen. Tot de bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen:
1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner of een daartoe gemachtigd persoon gekregen;
2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter. In dat geval hebben de genoemde personeelsleden alleen toegang tussen vijf uur 's morgens en eenentwintig uur 's avonds.
```

### flemish-energy-decree-2009 p-1825548ec8a57f7d57daf304 (cited by lk-ac85b269-8095-40f4-909a-5b347702a908)

```text
§ 2. Op eenvoudig verzoek krijgen de personeelsleden, vermeld in paragraaf 1, van de gemeente, het kadaster en de bewaarder der hypotheken, elk voor hun ambtsgebied, kosteloos toegang tot of een kopie van al de documenten betreffende de eigendom en het gebruik van gebouwen, die krachtens artikel 11.2.1, § 1, over een energieprestatiecertificaat dienen te beschikken.
De personeelsleden, vermeld in paragraaf 1, kunnen voor de unieke identificatie van de eigenaar van een gebouw, die krachtens artikel 11.2.1, § 1, over een energieprestatiecertificaat dient te beschikken, aan de gemeente of het kadaster het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opvragen en gebruiken.
Voor de verwerking van deze persoonsgegevens geldt een bewaartermijn die duurt tot vijf jaar na de dag waarop het dossier is afgesloten, en in elk geval een bewaartermijn van maximaal tien jaar. Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2009 p-d902a2464f154da476cdd9c0 (context by lk-ac85b269-8095-40f4-909a-5b347702a908)

```text
3. Afrondingsregels bij het bepalen van de administratieve geldboete
Bij het berekenen van de afwijkingen worden volgende afrondingen toegepast:
- De oppervlakte A (m2) wordt afgerond tot op twee cijfers na de komma;
- Het volume V (m3) wordt afgerond tot op drie cijfers na de komma;
- De warmtedoorgangscoëfficiënt U (W/m2.K) wordt afgerond tot op twee cijfers na de komma;
- De warmteweerstand R (m2.K/W) wordt afgerond tot op twee cijfers na de komma;
- Het K-peil (-) is een geheel getal;
- Het karakteristiek jaarlijks primair energieverbruik Ekarakteristiek jaarlijks primair energieverbruik (MJ) wordt afgerond tot een geheel getal;
- De indicator voor oververhitting I (Kh) wordt afgerond tot een natuurlijk getal;
- Het ventilatiedebiet V (m3/h) is een geheel getal;
- De jaarlijkse netto-energiebehoefte voor verwarming Q (kWh/m².jaar) wordt afgerond tot op twee cijfers na de komma.
- Het S-peil (kWh/m²) is een geheel getal.
```

### flemish-energy-decree-2009 p-a45050259a14c5d617c6cb0e (context by lk-ad7d8f78-c121-4e61-adb4-1cb5051a1f95)

```text
§ 2. De procedure omschreven in artikel 13.4.8 is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-bd8a28f7da5626fe4dac17c3 (cited by lk-ad7d8f78-c121-4e61-adb4-1cb5051a1f95)

```text
§ 1. In afwijking van artikel 10.1.3, § 1, kan de Vlaamse Regering voor verslaggevers die zich voor 1 januari 2015 als zodanig al in de energieprestatiedatabank geregistreerd hebben en die minstens één startverklaring of één EPB-aangifte ingediend hebben, uitzonderingen toestaan op de erkenningsvoorwaarden.
```

### flemish-energy-decree-2009 p-8f59e1d969695e84931599d6 (cited by lk-ad7d8f78-c121-4e61-adb4-1cb5051a1f95)

```text
§ 2. In afwijking van artikel 11.1.6/1, § 1, tweede lid, beschikken verslaggevers over een termijn tot en met 30 juni 2017 om de mandaten, functies of activiteiten die tot de onverenigbaarheid, vermeld in artikel 11.1.6/1, § 1, tweede lid, aanleiding geven neer te leggen, en om desgevallend hun statuten aan te passen. Als de verslaggever nalaat de onverenigbare mandaten of functies neer te leggen, dan kan het VEKA de erkenning intrekken.
```

### flemish-energy-decree-2009 p-821cde95edd32b050da68657 (context by lk-ad7d8f78-c121-4e61-adb4-1cb5051a1f95)

```text
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die geïnstalleerd worden vanaf 1 januari 2021 moet de elektrische productie die geïnjecteerd wordt op het distributienet worden opgekocht.
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die voor 1 januari 2021 werden geïnstalleerd en waarvoor een digitale meter is geplaatst, moet de elektrische productie die geïnjecteerd wordt op het distributienet, worden opgekocht.
De Vlaamse Regering bepaalt de nadere modaliteiten, en wie tegen welke minimumvergoeding moet opkopen.
```

### flemish-energy-decree-2009 p-72d21364964cc45207ea6dea (context by lk-bf65dc14-4a63-4c11-b974-b3abdc5e87f5)

```text
Bij nieuwe gebouwen wordt, voordat met de bouw gestart wordt, de technische, milieutechnische en economische haalbaarheid in aanmerking genomen van alter- natieve systemen zoals :
1° gedecentraliseerde systemen voor energievoorziening die gebaseerd zijn op hernieuwbare energiebronnen;
2° kwalitatieve warmte-krachtinstallatie;
3° stads- of blokverwarming of -koeling, indien beschikbaar;
4° warmtepompen.
De Vlaamse Regering kan bepalen dat die haalbaarheidsstudie kan worden verricht voor afzonderlijke gebouwen of groepen van soortgelijke gebouwen of voor soortgelijke ge- bouwen in hetzelfde gebied.
```

### flemish-energy-decree-2009 p-95fcd55aa066ad48c1b4f0ac (cited by lk-bf65dc14-4a63-4c11-b974-b3abdc5e87f5)

```text
De Vlaamse Regering kan bij het bepalen van de EPB-eisen voor nieuwe gebouwen en bestaande gebouwen die ingrijpend worden gerenoveerd, vastleggen dat een minimumniveau van energie uit hernieuwbare energiebronnen moet worden gehaald.
```

### flemish-energy-decree-2009 p-cefa83e9874726dd1fde6a12 (context by lk-bf65dc14-4a63-4c11-b974-b3abdc5e87f5)

```text
Behoudens in de gevallen bepaald door de Vlaamse Regering kan een leverancier niet weigeren een huishoudelijke afnemer te beleveren.
Dit artikel treedt in werking op een door de Vlaamse Regering vast te stellen datum.
```

### flemish-energy-decree-2009 p-b570010f067ea4409c2508a6 (context by lk-ced3709d-cd82-46de-a66f-9f378cfa6a62)

```text
§ 2. De leden of vennoten van dezelfde hernieuwbare-energiegemeenschap sluiten elk een overeenkomst met de hernieuwbare-energiegemeenschap over hun rechten en verplichtingen. Als er binnen de hernieuwbare-energiegemeenschap aan energiedelen wordt gedaan, bevat de overeenkomst de rechten en verplichtingen van de leden of vennoten voor de verdeelsleutel in het kader van energiedelen die van toepassing is. De Vlaamse Regering kan de minimale inhoud van die overeenkomst bepalen.
Elke hernieuwbare-energiegemeenschap bepaalt in haar statuten de regels over de controle van haar leden of vennoten en de autonomie van de hernieuwbare-energiegemeenschap, vermeld in paragraaf 1, derde lid.
```

### flemish-energy-decree-2009 p-ea63dd46e505626028aa6840 (cited by lk-ced3709d-cd82-46de-a66f-9f378cfa6a62)

```text
De netbeheerder plaatst een digitale meter bij netgebruikers met een laagspanningsaansluiting < 56 kVA en in de volgende gevallen met voorrang:
1° bij nieuwbouw en ingrijpende renovatie;
2° bij verplichte metervervanging;
3° bij installatie van nieuwe decentrale productie-installaties met een maximaal AC-vermogen van 10 kVa;
4° bij vervanging van bestaande actieve budgetmeters en plaatsing van nieuwe budgetmeters;
5° ...;
6° bij vervanging van de meters die geplaatst werden in het proefproject slimme meters en in het proefproject digitale budgetmeter van de distributienetbeheerders;
7° op verzoek van de netgebruiker.
Op expliciete vraag van de netgebruiker in de situatie, vermeld in eerste lid, 3°, wordt de productiemeter vervangen door de netbeheerder en desgevallend gekoppeld aan de digitale meter. De netgebruiker staat in voor de kosten van deze productiemeter, de plaatsing en de indienststelling.
De Vlaamse Regering kan op basis van de kosten-batenanalyse bijkomende gevallen bepalen waarin de netbeheerder een digitale meter met voorrang plaatst.
De Vlaamse Regering bepaalt de timing en de modaliteiten voor het plaatsen van de meters, vermeld in het eerste en derde lid.
In afwijking van het eerste lid kan de distributienetbeheerder, in afwachting van de beschikbaarheid van een digitale meter die met de distributienetbeheerder via bekabeling communiceert, op vraag van de netgebruiker voorlopig een elektronische meter zonder communicatiemiddel plaatsen.
```

### flemish-energy-decree-2009 p-7f2ee419e93a2262a686f4fa (context by lk-ced3709d-cd82-46de-a66f-9f378cfa6a62)

```text
De Vlaamse Regering bepaalt de hoogte van de tegemoetkomingen en de in aanmerking komende kosten, vermeld in deze titel, en de nadere regels voor de aanvraag, de beoordeling van de aanvragen en het toekennen van de tegemoetkomingen. De Vlaamse Regering kan daarvoor aanvullende voorwaarden opleggen die losstaan van de doelstellingen van de steunregelingen, vermeld in deze titel.
De tegemoetkomingen, vermeld in het vorige lid, kunnen de vorm aannemen van een subsidie, een lening tegen een verlaagde rentevoet, een voorschot of een ander geldelijk voordeel.
```

