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
  "seconds": 14.3,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.2,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 }
]
```

## lk-12e9d80a-49c7-4539-a84b-0984bdae25ad

- inputSha256: `79c054d81983c8020d8a81d41d8d80571381b23ffd4c681f7d49de9dbd74336d`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-091a7cf9713ecef934f81249 (context), flemish-single-desk-premiums-decree-2022-02-04/p-250dde50cbb83633d5dc0fbe (cited), flemish-single-desk-premiums-decree-2022-02-04/p-14f01f8992b32758c8f7c356 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context), flemish-single-desk-premiums-decree-2022-02-04/p-c4f54c41d235926833206d26 (context), flemish-single-desk-premiums-decree-2022-02-04/p-1697e59ffd9b2af88223e8f9 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-e0426e206c5b8e46200ec9d7 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-afc31f34b97574e3069d82d3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-12e9d80a-49c7-4539-a84b-0984bdae25ad","kind":"amendment","title":"Flemish single-desk premiums decree of 4 February 2022, arts. 46, 47 and 50: the decree enters into force on 1 July 2022 (arts. 11 and 21 on a date set by the energy minister, arts. 37-42 and 49 on a date set by the housing minister, fixed at 1 July 2022); premiums requested from the distribution system operators and renovation allowances requested before 1 July 2022 stay under the old rules, and investments that received the old premium do not qualify again under the new rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-250dde50cbb83633d5dc0fbe","quote":"Inwerkingtreding : 1 juli 2022"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt."},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"(NOTA : Inwerkingtreding van artikel 37 ; 38 ; 39 ; 40 ; 41 ; 42 ; 49 vastgesteld op 01-07-2022 door MB 2022-06-28/02, art. 10)"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-1697e59ffd9b2af88223e8f9","quote":"van toepassing op de premies die bij de elektriciteitsdistributienetbeheerders zijn aangevraagd v��r 1 juli 2022."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-1697e59ffd9b2af88223e8f9","quote":"komen niet in aanmerking voor een premie volgens artikel 6.4.1 tot en met 6.4.1/9 en artikel 12.3.7 van het Energiebesluit van 19 november 2010 zoals gewijzigd bij hoofdstuk 2 van dit besluit"},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e0426e206c5b8e46200ec9d7","quote":"blijven van toepassing op de aanvragen tot tegemoetkoming die conform de vermelde bepalingen zijn aangevraagd v��r 1 juli 2022."}],"actor":{"text":"The Flemish premium authorities and applicants.","evidenceIds":["e2"]},"action":{"text":"Apply the new single-desk rules from 1 July 2022 and the old rules to requests filed before that date.","evidenceIds":["e1","e2","e5","e7"]},"exceptions":[{"text":"Arts. 11 and 21 enter into force on a date set by the energy minister (not found in the passages read); arts. 37-42 and 49 on 1 July 2022 by ministerial decree of 28 June 2022.","evidenceIds":["e3","e4"]},{"text":"Investments that received the old distribution-operator premium do not qualify again under the amended rules.","evidenceIds":["e6"]}],"timing":[{"text":"1 July 2022.","evidenceIds":["e1","e2"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…). The extraction replaces symbols such as § and ° with U+FFFD.","Most articles of this decree replace or insert articles of the Energy Decision of 19 November 2010 or the Decision Flemish Housing Code 2021 as they read in 2022; the current consolidated versions of those decisions were not read, so the amounts, dates and conditions may since have been changed, closed or replaced (for example by the later 'Mijn VerbouwPremie' rules). Treat this as the 2022 wording, not as the rule in force today.","The entry-into-force date of arts. 11 and 21 (heat-pump premiums) was not found in the archived passages.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6

- inputSha256: `620f2dde1f56ccf0c8c5b1199e8e37bec638308649de29539df539c0203b92d4`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-ac52bfad5e28fefa8e518381 (context), flemish-single-desk-premiums-decree-2022-02-04/p-9d167620e95f83a986da6e62 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-e7955457a2ab84643a42f642 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6","kind":"deadline","title":"Flemish single-desk premiums decree of 4 February 2022, art. 4: the single desk acknowledges receipt within one month, sends the calculation overview or refusal within six months of the request date, the applicant may appeal within one month (also against silence after six months) and the appeal decision follows within three months; the allowance is paid within ten months of the request date and the applicant keeps the payment proofs available for two years after payment","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"Het unieke loket bezorgt de aanvrager binnen een maand na de ontvangst van de aanvraag een ontvangstmelding"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"Binnen [1 zes]1 maanden na de aanvraagdatum wordt het overzicht van de elementen die nuttig zijn voor de berekening van de tegemoetkoming of de premie"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"Als de aanvrager het niet eens is met het overzicht, vermeld in paragraaf 2, kan die binnen een maand na de ontvangst ervan met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld, beroep instellen. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de beslissing in beroep overgemaakt"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"kan de aanvrager binnen een maand, na deze termijn van [1 zes]1 maanden beroep aantekenen bij het unieke loket tegen het stilzitten"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"betaalt de tegemoetkoming uit binnen [1 tien]1 maanden na de aanvraagdatum."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"De aanvrager houdt de betalingsbewijzen gedurende twee jaar na de uitbetaling van de tegemoetkomingen ter beschikking van het unieke loket en legt ze onmiddellijk voor op eenvoudig verzoek van het unieke loket."}],"actor":{"text":"The single desk and the applicant.","evidenceIds":["e1","e6"]},"action":{"text":"Meet the procedural deadlines for acknowledgement, overview, appeal, payment and keeping payment proofs.","evidenceIds":["e1","e2","e3","e5","e6"]},"timing":[{"text":"Acknowledgement within one month; overview or refusal within six months of the request date; appeal within one month, decision within three months; appeal against silence within one month after the six months.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Payment within ten months of the request date; payment proofs kept for two years after payment.","evidenceIds":["e5","e6"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…). The extraction replaces symbols such as § and ° with U+FFFD.","The six- and ten-month terms are as amended by BVR 2025-05-23/10 (in force 1 July 2025); the earlier terms were not read.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-ced3709d-cd82-46de-a66f-9f378cfa6a62

- inputSha256: `1c7576954a05d3af749a4f54dc104e9715e09796f554e9f67bb67397817103b8`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b570010f067ea4409c2508a6 (context), flemish-energy-decree-2009/p-ea63dd46e505626028aa6840 (cited), flemish-energy-decree-2009/p-7f2ee419e93a2262a686f4fa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ced3709d-cd82-46de-a66f-9f378cfa6a62","kind":"obligation","title":"Priority digital meter installation for construction and renovation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ea63dd46e505626028aa6840","versionId":"1426132","versionStart":"2021-06-16","quote":"De netbeheerder plaatst een digitale meter bij netgebruikers met een laagspanningsaansluiting < 56 kVA en in de volgende gevallen met voorrang:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ea63dd46e505626028aa6840","versionId":"1426132","versionStart":"2021-06-16","quote":"1° bij nieuwbouw en ingrijpende renovatie;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ea63dd46e505626028aa6840","versionId":"1426132","versionStart":"2021-06-16","quote":"2° bij verplichte metervervanging;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-ea63dd46e505626028aa6840","versionId":"1426132","versionStart":"2021-06-16","quote":"3° bij installatie van nieuwe decentrale productie-installaties met een maximaal AC-vermogen van 10 kVa;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-ea63dd46e505626028aa6840","versionId":"1426132","versionStart":"2021-06-16","quote":"7° op verzoek van de netgebruiker."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-ea63dd46e505626028aa6840","versionId":"1426132","versionStart":"2021-06-16","quote":"De Vlaamse Regering kan op basis van de kosten-batenanalyse bijkomende gevallen bepalen waarin de netbeheerder een digitale meter met voorrang plaatst."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-ea63dd46e505626028aa6840","versionId":"1426132","versionStart":"2021-06-16","quote":"De Vlaamse Regering bepaalt de timing en de modaliteiten voor het plaatsen van de meters, vermeld in het eerste en derde lid."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-ea63dd46e505626028aa6840","versionId":"1426132","versionStart":"2021-06-16","quote":"In afwijking van het eerste lid kan de distributienetbeheerder, in afwachting van de beschikbaarheid van een digitale meter die met de distributienetbeheerder via bekabeling communiceert, op vraag van de netgebruiker voorlopig een elektronische meter zonder communicatiemiddel plaatsen."}],"actor":{"text":"Network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"action":{"text":"Install digital meters for low-voltage users in scope, prioritising the listed cases, including new construction, major renovation, mandatory replacement, qualifying new decentralised production and user requests.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Low-voltage connection below 56 kVA.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]}],"exceptions":[{"text":"Pending availability of a wired-communication digital meter, the distribution operator may provisionally install a noncommunicating electronic meter upon user request.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]}],"timing":[{"text":"Timing and modalities determined by Flemish Government.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]}],"quantities":[{"text":"Connection strictly below 56 kVA; new decentralised production category maximum AC capacity 10 kVA.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]}],"limitations":["Article 4.1.22/2. List here is selective; verify all priority categories, current rollout and implementing dates.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-d099e934-e4b1-4ad0-9bb4-24a4bf31fcf5

- inputSha256: `64b4c07dc3d478abcc07cd8a7abd5529e10c366a8986d04ff73bd2da0782a912`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-9db00e05cf8d7cf30f223c69 (context), flemish-energy-decree-2009/p-35218e4af3ce3dedd082daad (cited), flemish-energy-decree-2009/p-0bdfd8764df95ba7b277d968 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d099e934-e4b1-4ad0-9bb4-24a4bf31fcf5","kind":"obligation","title":"Grant portal confidentiality and security safeguards","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"De vastgestelde handicap van de persoon namens wie de premie wordt aangevraagd, of zijn inwonende gezinsleden wordt opgevraagd en verwerkt conform artikel 9, lid 2, g), van de algemene verordening gegevensbescherming. De gegevens met betrekking tot een handicap worden opgevraagd en verwerkt om te bepalen of de aanvrager of de persoon namens wie de premie wordt aangevraagd in aanmerking komt voor een specifieke premieverhoging. Enkel het statuut van de persoon kan worden opgevraagd en verwerkt."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opgevraagd en verwerkt worden in het kader van de automatische verwerking van de gegevens, vermeld in het eerste lid."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"De Vlaamse Dienstenintegrator en de Kruispuntbank van de Sociale Zekerheid staan mee in voor de organisatie en coördinatie van de gegevensstromen. Alleen de personeelsleden van de dienst die de Vlaamse Regering conform paragraaf 2, eerste lid, aanwijst, van de distributienetbeheerder of van de werkmaatschappij die belast zijn met de beoordeling van de aanvragen van een tegemoetkoming, kunnen de gegevens, vermeld in het eerste lid, opvragen en verwerken. De dienst die de Vlaamse Regering conform paragraaf 2 aanwijst, de distributienetbeheerder of de werkmaatschappij houdt een lijst van die personeelsleden ter beschikking en zorgt ervoor dat de aangewezen personen door een wettelijke of statutaire verplichting, of door een evenwaardige contractuele bepaling ertoe gehouden zijn het vertrouwelijke karakter van de betrokken gegevens in acht te nemen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket is de dienst die de Vlaamse Regering, conform paragraaf 2, eerste lid, aanwijst, de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de taken die conform paragraaf 2, eerste lid, aan die dienst worden toegekend."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket is de distributienetbeheerder of zijn werkmaatschappij de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de taken die aan de distributienetbeheerder of zijn werkmaatschappij conform paragraaf 2, tweede lid, worden toegekend."}],"actor":{"text":"Designated service, distribution network operator or operating company","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Restrict data requests and processing to authorised assessment personnel; keep personnel list, ensure confidentiality obligations, maintain risk-appropriate security measures and periodically evaluate and adapt safeguards; controller roles follow assigned tasks.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Personal data processing for single grant portal.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"For disability information, only status may be requested and processed for specific premium increase assessment.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"timing":[{"text":"Regular security evaluation.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Article 12.6.1 §3. Verify statutory scope, GDPR requirements and delegated assignments; not a private-party access entitlement.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-d37e5fa9-e7c3-4ad6-a91b-d528398440b8

- inputSha256: `3402a3f944c8d8acad6fe910afeb44763b44c39fc31cac92e8164cf78255f9a9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1264e0de415deb31096f9318 (context), flemish-energy-decree-2009/p-edcdce3b6fbc14d5990fd1b0 (cited), flemish-energy-decree-2009/p-41377e6e5d04cbb43b827612 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d37e5fa9-e7c3-4ad6-a91b-d528398440b8","kind":"reference","title":"Electricity and gas network regional public-domain authorisations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-edcdce3b6fbc14d5990fd1b0","versionId":"1315788","versionStart":"2018-01-01","quote":"§ 2. In afwijking van § 1 kan de Vlaamse Regering aan de netbeheerder op het gewestelijk openbaar domein domeintoelatingen, vergunningen voor het privatief gebruik of domeinconcessies verlenen via het gelasten van de door haar of via decreet aangestelde domeinbeheerder."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"May grant domain authorisations, private-use permits or concessions to network operator through instruction of designated domain manager.","evidenceIds":["e1"]},"conditions":[{"text":"Regional public domain.","evidenceIds":["e1"]}],"limitations":["Article 4.1.26 §2. Verify authorisation and other necessary permits.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-e4215f9a-a030-433d-8be8-2c9c4aa3c66a

- inputSha256: `00eb6fffe0fd8122de9629b033dff9a987942ecc5e027311e04aeebec6b0b1e6`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-72b2eb98162eedd6fa3af3ca (context), flemish-energy-decree-2009/p-3bd50d4cd71b20e17f90d157 (cited), flemish-energy-decree-2009/p-f9defd775221b5d354d2f9b2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e4215f9a-a030-433d-8be8-2c9c4aa3c66a","kind":"reference","title":"Authorised thermal network expropriation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3bd50d4cd71b20e17f90d157","versionId":"1313775","versionStart":"2019-04-01","quote":"§ 1. Warmte- of koudenetbeheerders die daartoe gemachtigd zijn door de Vlaamse Regering, kunnen overeenkomstig de reglementering over de onteigening ten algemenen nutte in eigen naam en voor eigen rekening onroerende goederen onteigenen die voor de rechtstreekse verwezenlijking van hun doel nodig zijn, met uitzondering van het gewestelijk openbaar domein."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3bd50d4cd71b20e17f90d157","versionId":"1313775","versionStart":"2019-04-01","quote":"De onteigeningen, vermeld in het eerste lid, zullen worden gevorderd met toepassing van de gemeenrechtelijke onteigeningsprocedure of van de rechtspleging in urgente omstandigheden."}],"actor":{"text":"Heat or cooling network operator authorised by Flemish Government","evidenceIds":["e1","e2"]},"action":{"text":"May expropriate real property in own name and at own expense when necessary for direct achievement of its purpose, using the specified expropriation procedure.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Government authorisation and public-purpose expropriation requirements.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Regional public domain excluded.","evidenceIds":["e1","e2"]}],"limitations":["Article 4/1.1.10 §1. Verify operative expropriation procedure and authorisation.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-e682a680-4854-4652-84d4-d13325a6e583

- inputSha256: `41dc0b82ea4312c494f10c9b3db03d85aa63d3b509feebd254f1d1e15bd9eac3`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-39cfa0c7d54093ad31ab2522 (context), flemish-energy-decree-2009/p-cfc7bc71d6f26e9d4a2a057a (cited), flemish-energy-decree-2009/p-553a7ed8152b28d177ff3e60 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e682a680-4854-4652-84d4-d13325a6e583","kind":"reference","title":"Public interest of renewable and cogeneration construction","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-cfc7bc71d6f26e9d4a2a057a","versionId":"1356267","versionStart":"2018-12-24","quote":"Onverminderd enige andersluidende bepaling worden de bouw en de aanleg, met inbegrip van de bijbehorende infrastructuur, van productie installaties voor warmtekrachtkoppeling en hernieuwbare energie, in ieder geval windturbines, beschouwd als zijnde van maatschappelijk belang. De Vlaamse Regering kan nadere voorwaarden vastleggen waaraan het vermogen van een dergelijke productie-installatie moet voldoen om als van maatschappelijk belang zijnde te worden beschouwd."}],"actor":{"text":"Construction and installation of renewable energy and cogeneration production facilities","evidenceIds":["e1"]},"action":{"text":"Treat construction and installation, including associated infrastructure, as of societal interest subject to contrary provisions; Government may set capacity conditions.","evidenceIds":["e1"]},"conditions":[{"text":"Renewable energy or cogeneration production facility, including wind turbines.","evidenceIds":["e1"]}],"exceptions":[{"text":"Contrary provisions and delegated capacity conditions may apply.","evidenceIds":["e1"]}],"limitations":["Article 7.1/2.1. Societal interest is not a permit, waiver or automatic expropriation authority.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-e6e9eb9e-04fc-41eb-96ba-79548482bd24

- inputSha256: `0a82d2c9ac3bc3900d3be795a2f066fd65f9f4bbe802053a60ad08dc128b8ee1`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-4950db1090c4ccea0d54718a (context), flemish-energy-decree-2009/p-fff24569c72a9cdd62ed5752 (cited), flemish-energy-decree-2009/p-ea7b3a4ea41623711cbfda3d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e6e9eb9e-04fc-41eb-96ba-79548482bd24","kind":"reference","title":"Energy data platform categories and affected construction actors","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"§ 2. Volgende categorieën van persoonsgegevens worden verwerkt in het energiedataplatform:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"1° identificatiegegevens van het gebouw of de gebouweenheid;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"2° woningkenmerken;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"3° premiegegevens."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"Het VEKA is verantwoordelijk voor de verwerking van de gegevens."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"De betrokkenen bij de verwerking van persoonsgegevens in het energiedataplatform zijn:"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"1° de houder van een zakelijk recht op het gebouw;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"2° de bewoner of gebruiker van het gebouw;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"3° de architect, de aannemer, de installateur, betrokken bij het bouwproces;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"4° de deskundige, de adviseur, de expert."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-fff24569c72a9cdd62ed5752","versionId":"1443382","versionStart":"2022-03-21","quote":"De Vlaamse Regering bepaalt de voorwaarden voor de toegang, het gebruik en de verkrijging van de verwerkte gegevens. Ze bepaalt ook de algemene organisatorische en technische maatregelen die genomen moeten worden om de kwaliteit, de vertrouwelijkheid en de veiligheid van de gegevens te garanderen."}],"actor":{"text":"VEKA and Flemish Government","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"action":{"text":"Process building identification, housing characteristics and premium data in energy data platform; VEKA responsible for processing; Government determines access, use and acquisition conditions and security measures.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"conditions":[{"text":"Affected persons include real-right holders, occupants/users, architect, contractor, installer and involved experts/advisers.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"limitations":["Article 12.7.1 §2. Inclusion as data subject does not confer contractor access; verify legal basis and implementing measures.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-f69cbfb4-241c-4c94-b055-d292c2c26fa6

- inputSha256: `579ebfc6fb4d8017300f1d3fbaedce98f5ee452423c4a203b7ba148e4ff9a54d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2ec506c44a92fe106a3feb51 (context), flemish-energy-decree-2009/p-5d18ae878df0162c81bbf12a (cited), flemish-energy-decree-2009/p-dc0111287a8ad2bdcb606fa2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f69cbfb4-241c-4c94-b055-d292c2c26fa6","kind":"deadline","title":"Combined thermal network domain and planning permit procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5d18ae878df0162c81bbf12a","versionId":"1490017","versionStart":"2023-12-17","quote":"§ 2. In afwijking van de procedure, vermeld in paragraaf 1, wordt, als voor de geplande werkzaamheden, vermeld in paragraaf 1, zowel een domeintoelating als een omgevingsvergunning voor stedenbouwkundige handelingen nodig is, de aanvraag van een domeintoelating samengevoegd met de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen. Beide aanvragen worden samen ingediend bij het vergunningverlenende bestuursorgaan."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5d18ae878df0162c81bbf12a","versionId":"1490017","versionStart":"2023-12-17","quote":"Het vergunningverlenende bestuursorgaan verzoekt binnen tien dagen na de ontvangst van de aanvraag elke domeinbeheerder van de gemeentewegen of elke domeinbeheerder op het openbaar domein van wie het geplande traject loopt of de werkzaamheden gepland zijn, om een domeintoelating als vermeld in paragraaf 1, te verlenen of af te wijzen. De domeinbeheerders op wie het verzoek betrekking heeft, brengen het vergunningverlenende bestuursorgaan op de hoogte van hun beslissing en ze houden daarbij rekening met de volgende regelingen:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5d18ae878df0162c81bbf12a","versionId":"1490017","versionStart":"2023-12-17","quote":"1° als de vergunningsaanvraag onderworpen is aan een openbaar onderzoek als vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, wordt het vergunningverlenende bestuursorgaan op de hoogte gebracht van de beslissing binnen een termijn van dertig dagen, die ingaat op de dag nadat het openbaar onderzoek is afgesloten;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-5d18ae878df0162c81bbf12a","versionId":"1490017","versionStart":"2023-12-17","quote":"2° in alle andere gevallen wordt het vergunningverlenende bestuursorgaan op de hoogte gebracht van de beslissing binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het verzoek. Die termijn kan door de domeinbeheerder eenmalig gemotiveerd worden verlengd met vijftien dagen."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-5d18ae878df0162c81bbf12a","versionId":"1490017","versionStart":"2023-12-17","quote":"Als de domeinbeheerder binnen de termijn, vermeld in het tweede lid, geen beslissing neemt, wordt de aanvraag van de domeintoelating geacht te zijn toegestaan."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-5d18ae878df0162c81bbf12a","versionId":"1490017","versionStart":"2023-12-17","quote":"Het vergunningverlenende bestuursorgaan brengt de aanvrager op de hoogte van de beslissingen over het verlenen van de domeintoelatingen en de omgevingsvergunning voor stedenbouwkundige handelingen met een aangetekende brief of met een andere beveiligde zending als vermeld in artikel 1.1.2, 3°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009."}],"actor":{"text":"Applicant, permit-granting authority and affected domain managers","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Submit domain authorisation and planning environmental permit applications together where both are required; authority requests affected domain decisions and notifies applicant by registered or other secure delivery.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Planned thermal network works under article 4/1.1.13 §1 require both authorisations.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"exceptions":[{"text":"Failure by domain manager to decide within applicable period means domain authorisation is deemed granted; not automatic environmental permission.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"timing":[{"text":"Authority request within 10 days of application receipt; domain decision notification within 30 days from day after public inquiry ends or, otherwise, day after receipt of request; latter period may be extended once by reasoned 15 days.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 4/1.1.13 §2. Verify procedural references, current implementing rules, and other required permits.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-single-desk-premiums-decree-2022-02-04 p-091a7cf9713ecef934f81249 (context by lk-12e9d80a-49c7-4539-a84b-0984bdae25ad)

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
Dossiernummer : 2022020458
Naar boven
Naar boven
```

### flemish-single-desk-premiums-decree-2022-02-04 p-250dde50cbb83633d5dc0fbe (cited by lk-12e9d80a-49c7-4539-a84b-0984bdae25ad)

```text
Titel
2022020665
4 FEBRUARI 2022. - Besluit van de Vlaamse Regering tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021(NOTA : Raadpleging van vroegere versies vanaf 06-05-2022 en tekstbijwerking tot 20-06-2025)
Bron: Vlaamse Overheid
Publicatie: 6 mei 2022
Nummer: 2022020665
bladzijde: 41181
Dossiernummer: 2022-02-04/58
Inwerkingtreding : 1 juli 2022
Deze tekst heeft de volgende teksten gewijzigd:
2021043467 2022020665 2020016229
8 gearchiveerde versies
6 uitvoeringbesluiten
```

### flemish-single-desk-premiums-decree-2022-02-04 p-14f01f8992b32758c8f7c356 (context by lk-12e9d80a-49c7-4539-a84b-0984bdae25ad)

```text
Inhoudstafel
Hoofdstuk 1. - Oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies
Afdeling 1. - Oprichting uniek loket
```

### flemish-single-desk-premiums-decree-2022-02-04 p-5dee4fb58c51edc71683b352 (context by lk-12e9d80a-49c7-4539-a84b-0984bdae25ad)

```text
Art. 49. Artikel 48 van dit besluit wordt opgeheven.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e8e046a2d64c8cee7989f67d (cited by lk-12e9d80a-49c7-4539-a84b-0984bdae25ad)

```text
Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:
1° het decreet van 19 november 2021 tot wijziging van het Energiedecreet van 8 mei 2009 en de Vlaamse Codex Wonen van 2021;
2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt.
(NOTA : Inwerkingtreding van artikel 37 ; 38 ; 39 ; 40 ; 41 ; 42 ; 49 vastgesteld op 01-07-2022 door MB 2022-06-28/02, art. 10)
```

### flemish-single-desk-premiums-decree-2022-02-04 p-fc021088388a47010cf84a45 (context by lk-12e9d80a-49c7-4539-a84b-0984bdae25ad)

```text
Art. 51. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid, zijn ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-c4f54c41d235926833206d26 (context by lk-12e9d80a-49c7-4539-a84b-0984bdae25ad)

```text
Art. 45. Tot en met 30 juni 2023 worden de erkende sociale verhuurkantoren die nog niet zijn omgevormd tot woonmaatschappijen, voor de toepassing van boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021 en artikel 35 van dit besluit gelijkgesteld met woonmaatschappijen.
Tot en met 30 juni 2023 worden de erkende sociale huisvestingsmaatschappijen die nog niet zijn omgevormd tot woonmaatschappijen, voor de toepassing van artikel 6.4.1/6, § 6 van het Energiebesluit van 19 november 2010, gelijkgesteld met woonmaatschappijen.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-1697e59ffd9b2af88223e8f9 (cited by lk-12e9d80a-49c7-4539-a84b-0984bdae25ad)

```text
Art. 46. Met behoud van toepassing van artikel 12.3.7 en 12.3.27 van het Energiebesluit van 19 november 2010 blijven artikel 6.4.1 tot en met 6.4.1/9 van het Energiebesluit van 19 november 2010, in de lezing voorafgaand aan het vervangen of wijzigen ervan bij artikel 6 tot en met 23 van dit besluit, van toepassing op de premies die bij de elektriciteitsdistributienetbeheerders zijn aangevraagd vóór 1 juli 2022.
Investeringen waarvoor door de elektriciteitsdistributienetbeheerder een premie werd toegekend volgens de bepalingen van artikel 6.4.1 tot en met 6.4.1/9 en artikel 12.3.7 van het Energiebesluit van 19 november 2010, in de lezing voorafgaand aan het vervangen of wijzigen ervan bij artikel 6 tot en met 23 van dit besluit, komen niet in aanmerking voor een premie volgens artikel 6.4.1 tot en met 6.4.1/9 en artikel 12.3.7 van het Energiebesluit van 19 november 2010 zoals gewijzigd bij hoofdstuk 2 van dit besluit, noch voor een tegemoetkoming volgens Boek 5, Deel 5, Titel 3, hoofdstuk 1 van het Besluit Vlaamse Codex Wonen van 2021, zoals gewijzigd volgens hoofdstuk 3 van dit besluit.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e0426e206c5b8e46200ec9d7 (cited by lk-12e9d80a-49c7-4539-a84b-0984bdae25ad)

```text
Art. 47. De bepalingen van boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht op 30 juni 2022, blijven van toepassing op de aanvragen tot tegemoetkoming die conform de vermelde bepalingen zijn aangevraagd vóór 1 juli 2022.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-afc31f34b97574e3069d82d3 (context by lk-12e9d80a-49c7-4539-a84b-0984bdae25ad)

```text
Art. 48.
<Opgeheven bij BVR 2022-02-04/58, art. 48, 003; Inwerkingtreding : 01-07-2022>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-ac52bfad5e28fefa8e518381 (context by lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6)

```text
Art. 3.De aanvragen, vermeld in artikel 1, kunnen bij het unieke loket worden ingediend vanaf [1 1 september 2025]1. Hiervoor stelt het unieke loket een elektronisch formulier ter beschikking.
De aanvragen, vermeld in artikel 1, bevatten:
1° het digitaal ondertekende en volledig ingevulde aanvraagformulier;
2° een gedetailleerde opsomming van de uitgevoerde werkzaamheden;
3° een kopie van de facturen die betrekking hebben op de in aanmerking komende investeringskosten;
4° een attest van de aannemer over de uitgevoerde werkzaamheden;
5° het huurcontract met een woonmaatschappij, vermeld in artikel 4.36 van de Vlaamse Codex Wonen van 2021, als de verhuurder, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, de aanvraag indient;
6° in voorkomend geval, het attest, vermeld in artikel 5.189, § 2, eerste lid, 6°, a) van het Besluit Vlaamse Codex Wonen van 2021;
7° alle bewijsstukken die opgelegd zijn door de Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid;
8° in voorkomend geval, de meest recente attesten van de werkgever, die de noodzakelijke gegevens bevatten op basis waarvan het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten uit het buitenland of verworven bij een Europese of internationale instelling kunnen worden vastgesteld, als de aanvrager een ambtenaar van de Europese Unie of een andere internationale organisatie is;
9° in voorkomend geval, het meest recente buitenlandse aanslagbiljet waaruit het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten kunnen worden vastgesteld, als de aanvrager in het buitenland werkt.
De aanvrager legt op eenvoudig verzoek van het unieke loket een kopie van de goedgekeurde plannen en de stedenbouwkundige vergunning, die dateren van voor de aanvang van de werkzaamheden, voor aan het unieke loket.
De aanvrager legt op eenvoudig verzoek van het unieke loket de originelen van de documenten, vermeld in het eerste lid, punt 3° tot en met 9°, voor.
De aanvrager legt op eenvoudig verzoek van het unieke loket aanvullende bewijsstukken voor om de uitvoering van de werkzaamheden te staven en de voorwaarden van de tegemoetkoming na te gaan.
Het elektronisch formulier, vermeld in het eerste lid, alsook iedere wijziging aan het elektronisch formulier en in voorkomend geval de bijbehorende attesten die moeten worden gebruikt om de premies en de tegemoetkomingen, vermeld in artikel 1, te verkrijgen, worden ter goedkeuring voorgelegd aan het agentschap en het VEKA.
----------
(1)<BVR 2025-05-23/10, art. 34, 009; Inwerkingtreding : 01-07-2025>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-9d167620e95f83a986da6e62 (cited by lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6)

```text
Art. 4.§ 1. Het unieke loket bezorgt de aanvrager binnen een maand na de ontvangst van de aanvraag een ontvangstmelding met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, met vermelding van het verdere verloop van de procedure.
§ 2. Binnen [1 zes]1 maanden na de aanvraagdatum wordt het overzicht van de elementen die nuttig zijn voor de berekening van de tegemoetkoming of de premie, vermeld in artikel 1, desgevallend aangevuld met het overzicht van de facturen die in aanmerking worden genomen, of de beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, bezorgd aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt.
§ 3. Als de aanvrager het niet eens is met het overzicht, vermeld in paragraaf 2, kan die binnen een maand na de ontvangst ervan met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld, beroep instellen. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de beslissing in beroep overgemaakt aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
De aanvrager kan een beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, betwisten door binnen een maand na de ontvangst ervan beroep in te stellen bij het unieke loket, met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de weigering bevestigd, of worden de aangepaste berekeningselementen aan de aanvrager bezorgd via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
Als de aanvrager binnen [1 zes]1 maanden na de aanvraagdatum noch een beslissing tot weigering, noch het overzicht, vermeld in paragraaf 2, heeft ontvangen, kan de aanvrager binnen een maand, na deze termijn van [1 zes]1 maanden beroep aantekenen bij het unieke loket tegen het stilzitten met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de aanvraag geweigerd, of worden de berekeningselementen aan de aanvrager bezorgd. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
§ 4. Het unieke loket bezorgt de definitieve beslissing tot het verlenen van de tegemoetkoming aan de aanvrager met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, en betaalt de tegemoetkoming uit binnen [1 tien]1 maanden na de aanvraagdatum. De tegemoetkoming wordt uitbetaald aan de aanvrager.
De aanvrager houdt de betalingsbewijzen gedurende twee jaar na de uitbetaling van de tegemoetkomingen ter beschikking van het unieke loket en legt ze onmiddellijk voor op eenvoudig verzoek van het unieke loket.
§ 5. [1 ...]1.
----------
(1)<BVR 2025-05-23/10, art. 35, 009; Inwerkingtreding : 01-07-2025>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e7955457a2ab84643a42f642 (context by lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6)

```text
Art. 5. Binnen het unieke loket worden alle redelijke maatregelen genomen om ervoor te zorgen dat de persoonsgegevens juist zijn en indien nodig geactualiseerd worden. Onjuiste persoonsgegevens worden onmiddellijk gewist of verbeterd.
De verwerking van de persoonsgegevens binnen het unieke loket is noodzakelijk voor de behandeling, verwerking en uitbetaling van de premies of tegemoetkomingen vermeld in artikel 1.
Afdeling 3. [1Vergoeding voor de personeelsinzet door de werkmaatschappij]1
----------
(1)<Ingevoegd bij BVR 2024-05-03/42, art. 105, 008; Inwerkingtreding : 05-07-2024>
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

### flemish-energy-decree-2009 p-9db00e05cf8d7cf30f223c69 (context by lk-d099e934-e4b1-4ad0-9bb4-24a4bf31fcf5)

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

### flemish-energy-decree-2009 p-35218e4af3ce3dedd082daad (cited by lk-d099e934-e4b1-4ad0-9bb4-24a4bf31fcf5)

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

### flemish-energy-decree-2009 p-0bdfd8764df95ba7b277d968 (context by lk-d099e934-e4b1-4ad0-9bb4-24a4bf31fcf5)

```text
§ 4. De verwerkte gegevens over de premieaanvragen worden bij het unieke loket tot vijftien jaar na de beslissing tot weigering of tot uitbetaling van de premie bewaard.
In afwijking van het eerste lid worden de gegevens bij de premies die maar één keer kunnen worden verkregen, of waarbij er meer dan vijftien jaar moet zijn verstreken tussen verschillende premieaanvragen, bewaard voor de tijd die noodzakelijk is om die subsidieregels te kunnen handhaven of toepassen.
```

### flemish-energy-decree-2009 p-1264e0de415deb31096f9318 (context by lk-d37e5fa9-e7c3-4ad6-a91b-d528398440b8)

```text
§ 1. Met uitzondering voor het gewestelijk openbaar domein kunnen netbeheerders, daartoe gemachtigd door de Vlaamse Regering, overeenkomstig de reglementering betreffende de onteigening ten algemenen nutte, in eigen naam en voor eigen rekening onroerende goederen onteigenen die voor de rechtstreekse verwezenlijking van hun doel nodig zijn.
De onteigeningen, vermeld in het eerste lid, worden uitgevoerd conform de bepalingen van het Vlaams Onteigeningsdecreet van 24 februari 2017.
```

### flemish-energy-decree-2009 p-edcdce3b6fbc14d5990fd1b0 (cited by lk-d37e5fa9-e7c3-4ad6-a91b-d528398440b8)

```text
§ 2. In afwijking van § 1 kan de Vlaamse Regering aan de netbeheerder op het gewestelijk openbaar domein domeintoelatingen, vergunningen voor het privatief gebruik of domeinconcessies verlenen via het gelasten van de door haar of via decreet aangestelde domeinbeheerder.
```

### flemish-energy-decree-2009 p-41377e6e5d04cbb43b827612 (context by lk-d37e5fa9-e7c3-4ad6-a91b-d528398440b8)

```text
§ 1. Vanaf heffingsjaar 2018 wordt een maandelijkse heffing vastgesteld per afnamepunt gelegen in het Vlaamse Gewest:
1° op het elektriciteitsdistributienet;
2° op het plaatselijk vervoersnet van elektriciteit;
3° op een gesloten distributienet van elektriciteit;
4° op het transmissienet, met inbegrip van de netten vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet.
```

### flemish-energy-decree-2009 p-72b2eb98162eedd6fa3af3ca (context by lk-e4215f9a-a030-433d-8be8-2c9c4aa3c66a)

```text
De uitoefening door de warmte- of koudenetbeheerder van het recht, vermeld in artikel 4/1.1.7, kan de eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed niet hinderen in zijn recht van omheinen, afbreken, verbouwen, herstellen of bouwen.
Als de eigenaar, pachter, domeinbeheerder of houder van een zakelijk recht een dergelijk recht als vermeld in het eerste lid, wil uitoefenen, moet de warmte- of koudenetbeheerder de ondergrondse leidingen en de bovengrondse leidingen die geplaatst zijn op de onbebouwde grond, wegnemen, verplaatsen of aanpassen als ze de uitvoering van de rechten, vermeld in het eerste lid, hinderen. De eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed bezorgt de betrokken warmte- of koudenetbeheerder dat verzoek minstens zes maanden voor de geplande start van de werken.
De kosten voor het wegnemen, verplaatsen of aanpassen zijn ten laste van de warmte- of koudenetbeheerder in kwestie.
De betrokken warmte- of koudenetbeheerder kan die kosten terugvorderen van respectievelijk de eigenaar, pachter, domeinbeheerder of van de houder van een zakelijk recht als die nog niet gestart is met de werken binnen een termijn van drie jaar na het verzoek tot wegneming, verplaatsing of aanpassing.
```

### flemish-energy-decree-2009 p-3bd50d4cd71b20e17f90d157 (cited by lk-e4215f9a-a030-433d-8be8-2c9c4aa3c66a)

```text
§ 1. Warmte- of koudenetbeheerders die daartoe gemachtigd zijn door de Vlaamse Regering, kunnen overeenkomstig de reglementering over de onteigening ten algemenen nutte in eigen naam en voor eigen rekening onroerende goederen onteigenen die voor de rechtstreekse verwezenlijking van hun doel nodig zijn, met uitzondering van het gewestelijk openbaar domein.
De onteigeningen, vermeld in het eerste lid, zullen worden gevorderd met toepassing van de gemeenrechtelijke onteigeningsprocedure of van de rechtspleging in urgente omstandigheden.
```

### flemish-energy-decree-2009 p-f9defd775221b5d354d2f9b2 (context by lk-e4215f9a-a030-433d-8be8-2c9c4aa3c66a)

```text
§ 2. In afwijking van paragraaf 1 kan de Vlaamse Regering aan de warmte- of koudenetbeheerder op het gewestelijk openbaar domein domeintoelatingen, vergunningen voor privatief gebruik of domeinconcessies verlenen via het gelasten van de door haar of bij decreet aangestelde domeinbeheerder.
```

### flemish-energy-decree-2009 p-39cfa0c7d54093ad31ab2522 (context by lk-e682a680-4854-4652-84d4-d13325a6e583)

```text
De distributienetbeheerders of hun werkmaatschappij stellen jaarlijks gezamenlijk een actieplan op voor het komende jaar over het voorkomen, detecteren en vaststellen van energiefraude en bezorgen dat aan de minister voor 30 november.
De distributienetbeheerders stellen jaarlijks een rapport op over het afgelopen jaar over het voorkomen, detecteren en vaststellen van energiefraude en bezorgen dat aan de minister voor 1 mei.
```

### flemish-energy-decree-2009 p-cfc7bc71d6f26e9d4a2a057a (cited by lk-e682a680-4854-4652-84d4-d13325a6e583)

```text
Onverminderd enige andersluidende bepaling worden de bouw en de aanleg, met inbegrip van de bijbehorende infrastructuur, van productie installaties voor warmtekrachtkoppeling en hernieuwbare energie, in ieder geval windturbines, beschouwd als zijnde van maatschappelijk belang. De Vlaamse Regering kan nadere voorwaarden vastleggen waaraan het vermogen van een dergelijke productie-installatie moet voldoen om als van maatschappelijk belang zijnde te worden beschouwd.
```

### flemish-energy-decree-2009 p-553a7ed8152b28d177ff3e60 (context by lk-e682a680-4854-4652-84d4-d13325a6e583)

```text
De Vlaamse Regering kan de medewerking van de gemeenten en de openbare centra voor maatschappelijk welzijn opleggen voor taken die door of krachtens dit decreet aan de energiehuizen zijn opgedragen. De Vlaamse Regering bepaalt de vorm waarin die medewerking bestaat.
```

### flemish-energy-decree-2009 p-4950db1090c4ccea0d54718a (context by lk-e6e9eb9e-04fc-41eb-96ba-79548482bd24)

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

### flemish-energy-decree-2009 p-fff24569c72a9cdd62ed5752 (cited by lk-e6e9eb9e-04fc-41eb-96ba-79548482bd24)

```text
§ 2. Volgende categorieën van persoonsgegevens worden verwerkt in het energiedataplatform:
1° identificatiegegevens van het gebouw of de gebouweenheid;
2° woningkenmerken;
3° premiegegevens.
Het VEKA is verantwoordelijk voor de verwerking van de gegevens.
De betrokkenen bij de verwerking van persoonsgegevens in het energiedataplatform zijn:
1° de houder van een zakelijk recht op het gebouw;
2° de bewoner of gebruiker van het gebouw;
3° de architect, de aannemer, de installateur, betrokken bij het bouwproces;
4° de deskundige, de adviseur, de expert.
De Vlaamse Regering bepaalt de voorwaarden voor de toegang, het gebruik en de verkrijging van de verwerkte gegevens. Ze bepaalt ook de algemene organisatorische en technische maatregelen die genomen moeten worden om de kwaliteit, de vertrouwelijkheid en de veiligheid van de gegevens te garanderen.
```

### flemish-energy-decree-2009 p-ea7b3a4ea41623711cbfda3d (context by lk-e6e9eb9e-04fc-41eb-96ba-79548482bd24)

```text
§ 3. Het VEKA kan in het kader van statistische en wetenschappelijke doeleinden geanonimiseerde gegevens uit het energiedataplatform ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt onder welke voorwaarden die gegevens mogen worden gebruikt.
```

### flemish-energy-decree-2009 p-2ec506c44a92fe106a3feb51 (context by lk-f69cbfb4-241c-4c94-b055-d292c2c26fa6)

```text
§ 1. De warmte- of koudenetbeheerder heeft het recht het openbaar domein en de gemeentewegen te gebruiken voor de aanleg en het onderhoud van leidingen boven of onder het openbaar domein, de gemeentewegen, en de bijbehorende uitrustingen als hij over een voorafgaande domeintoelating van de domeinbeheerder beschikt. Daarbij gelden de voorwaarden die de domeinbeheerder nuttig acht bij de verlening van de domeintoelating.
```

### flemish-energy-decree-2009 p-5d18ae878df0162c81bbf12a (cited by lk-f69cbfb4-241c-4c94-b055-d292c2c26fa6)

```text
§ 2. In afwijking van de procedure, vermeld in paragraaf 1, wordt, als voor de geplande werkzaamheden, vermeld in paragraaf 1, zowel een domeintoelating als een omgevingsvergunning voor stedenbouwkundige handelingen nodig is, de aanvraag van een domeintoelating samengevoegd met de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen. Beide aanvragen worden samen ingediend bij het vergunningverlenende bestuursorgaan.
Het vergunningverlenende bestuursorgaan verzoekt binnen tien dagen na de ontvangst van de aanvraag elke domeinbeheerder van de gemeentewegen of elke domeinbeheerder op het openbaar domein van wie het geplande traject loopt of de werkzaamheden gepland zijn, om een domeintoelating als vermeld in paragraaf 1, te verlenen of af te wijzen. De domeinbeheerders op wie het verzoek betrekking heeft, brengen het vergunningverlenende bestuursorgaan op de hoogte van hun beslissing en ze houden daarbij rekening met de volgende regelingen:
1° als de vergunningsaanvraag onderworpen is aan een openbaar onderzoek als vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, wordt het vergunningverlenende bestuursorgaan op de hoogte gebracht van de beslissing binnen een termijn van dertig dagen, die ingaat op de dag nadat het openbaar onderzoek is afgesloten;
2° in alle andere gevallen wordt het vergunningverlenende bestuursorgaan op de hoogte gebracht van de beslissing binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het verzoek. Die termijn kan door de domeinbeheerder eenmalig gemotiveerd worden verlengd met vijftien dagen.
Als de domeinbeheerder binnen de termijn, vermeld in het tweede lid, geen beslissing neemt, wordt de aanvraag van de domeintoelating geacht te zijn toegestaan.
Het vergunningverlenende bestuursorgaan brengt de aanvrager op de hoogte van de beslissingen over het verlenen van de domeintoelatingen en de omgevingsvergunning voor stedenbouwkundige handelingen met een aangetekende brief of met een andere beveiligde zending als vermeld in artikel 1.1.2, 3°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
```

### flemish-energy-decree-2009 p-dc0111287a8ad2bdcb606fa2 (context by lk-f69cbfb4-241c-4c94-b055-d292c2c26fa6)

```text
§ 3. De Vlaamse Regering kan nadere regels bepalen voor de na te leven voorwaarden, de dossiersamenstelling en de te volgen procedure.
```

