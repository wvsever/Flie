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
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.0,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 }
]
```

## lk-4498f97d-836d-4a61-a001-8927131cf47c

- inputSha256: `f33725083d9e8597bb7d36b41399cb2c2338a0df4203b7b8aa5d32ba8ee6729b`
- dependencyDigests: `{}`
- passages: privacy-act-2018/p-603efce9e299c0f04265285e (context), privacy-act-2018/p-73580544296c7dd00f07dcc2 (cited), privacy-act-2018/p-8af5fcf072f205e6471c4881 (context), gdpr-2016-679/p-badb9f7c819a6271f9a94245 (context), gdpr-2016-679/p-9f2240b8152a5e63d28971b0 (cited), gdpr-2016-679/p-7e74b385b64091551650f5c9 (context), privacy-act-2018/p-b5d98621ecd749c2b646b1b0 (context), privacy-act-2018/p-08d774e8e8b3e5707d4eff58 (cited), privacy-act-2018/p-45546c2627a74f9236685a40 (context), privacy-act-2018/p-f2ef6d307d1a8e4e246cb8ea (context), privacy-act-2018/p-8b8065743395230c54491edd (cited), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), privacy-act-2018/p-b3881941a63e92065c607bb6 (cited), privacy-act-2018/p-b904f9a5f8332dbb9aac4477 (cited), privacy-act-2018/p-f73dce51b5e949546d38e9d3 (context), privacy-act-2018/p-21289a5bc73c89b6f3c174b0 (cited), privacy-act-2018/p-63bb77713923fcf94ea31bbd (context), privacy-act-2018/p-7e71b83ac3b3fe58a5c94ef2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4498f97d-836d-4a61-a001-8927131cf47c","kind":"prohibition","title":"Personal data relating to criminal convictions and offences or related security measures may be processed under the Privacy Act only in the cases of art. 10, § 1: by persons managing their own disputes where necessary, by lawyers and legal advisers as far as defending clients requires, for tasks of substantial public interest set by law, for research or archiving where necessary, with explicit written consent for specified purposes, or for data the data subject manifestly made public (Privacy Act art. 10, § 1)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"privacy-act-2018","passageId":"p-73580544296c7dd00f07dcc2","quote":"wordt de verwerking van persoonsgegevens betreffende strafrechtelijke veroordelingen en strafrechtelijke inbreuken of daarmee verband houdende veiligheidsmaatregelen uitgevoerd :"},{"id":"e2","sourceId":"privacy-act-2018","passageId":"p-73580544296c7dd00f07dcc2","quote":"door natuurlijke personen of door privaatrechtelijke of publiekrechtelijke rechtspersonen voor zover dat noodzakelijk is voor het beheer van hun eigen geschillen; of"},{"id":"e3","sourceId":"privacy-act-2018","passageId":"p-73580544296c7dd00f07dcc2","quote":"door advocaten of andere juridische raadgevers in zoverre de verdediging van de belangen van hun cli"},{"id":"e4","sourceId":"privacy-act-2018","passageId":"p-73580544296c7dd00f07dcc2","quote":"door andere personen, indien de verwerking noodzakelijk is voor redenen van zwaarwegend algemeen belang voor het vervullen van taken van algemeen belang die door of krachtens een wet, een decreet, een ordonnantie of het recht van de Europese Unie zijn vastgesteld; of"},{"id":"e5","sourceId":"privacy-act-2018","passageId":"p-73580544296c7dd00f07dcc2","quote":"voor zover de verwerking noodzakelijk is voor wetenschappelijk, historisch of statistisch onderzoek of met het oog op archivering; of"},{"id":"e6","sourceId":"privacy-act-2018","passageId":"p-73580544296c7dd00f07dcc2","quote":"indien de betrokkene uitdrukkelijke schriftelijke toestemming heeft gegeven voor de verwerking van die persoonsgegevens voor een of meer welbepaalde doeleinden en de verwerking tot die doeleinden blijft beperkt; of"},{"id":"e7","sourceId":"privacy-act-2018","passageId":"p-73580544296c7dd00f07dcc2","quote":"indien de verwerking betrekking heeft op de persoonsgegevens die kennelijk door de betrokkene op eigen initiatief openbaar zijn gemaakt voor een of meer welbepaalde doeleinden en de verwerking tot die doeleinden blijft beperkt."},{"id":"e8","sourceId":"gdpr-2016-679","passageId":"p-9f2240b8152a5e63d28971b0","quote":"mogen op grond van artikel 6, lid 1, alleen worden verwerkt onder toezicht van de overheid of indien de verwerking is toegestaan bij Unierechtelijke of lidstaatrechtelijke bepalingen die passende waarborgen voor de rechten en vrijheden van de betrokkenen bieden."},{"id":"e9","sourceId":"privacy-act-2018","passageId":"p-73580544296c7dd00f07dcc2","quote":"In uitvoering van artikel 10 van de Verordening"},{"id":"e10","sourceId":"privacy-act-2018","passageId":"p-08d774e8e8b3e5707d4eff58","quote":"Onverminderd bijzondere bepalingen, geeft deze titel uitvoering aan de Verordening."},{"id":"e11","sourceId":"privacy-act-2018","passageId":"p-8b8065743395230c54491edd","quote":"Deze wet is van toepassing op de verwerking van persoonsgegevens in het kader van de activiteiten van een vestiging van een verwerkingsverantwoordelijke of een verwerker op het Belgische grondgebied, ongeacht of de verwerking al dan niet op het Belgische grondgebied plaatsvindt."},{"id":"e12","sourceId":"privacy-act-2018","passageId":"p-b3881941a63e92065c607bb6","quote":"Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e13","sourceId":"privacy-act-2018","passageId":"p-21289a5bc73c89b6f3c174b0","quote":"Publicatie: 5 september 2018"},{"id":"e14","sourceId":"privacy-act-2018","passageId":"p-b904f9a5f8332dbb9aac4477","quote":"De wettelijke verplichtingen zoals vastgelegd in de Verordening en in deze wet doen geen afbreuk aan de rechtsgeldigheid van de persoonsgegevensverwerkingen die de verwerkingsverantwoordelijke of de verwerker heeft verricht v"}],"actor":{"text":"Any natural or legal person processing personal data relating to criminal convictions and offences or related security measures within the scope of the Act (art. 4, § 1; Title 1 implements the GDPR, art. 6).","evidenceIds":["e1","e10","e11"]},"action":{"text":"Processes such data only in one of these alternative cases: (1) by natural persons or private- or public-law legal persons insofar as necessary for managing their own disputes; (2) by lawyers or other legal advisers insofar as the defence of their clients' interests requires it; (3) by other persons where the processing is necessary for reasons of substantial public interest for performing tasks of general interest set by or under a law, decree, ordinance or EU law; (4) insofar as necessary for scientific, historical or statistical research or for archiving; (5) where the data subject gave explicit written consent for one or more specified purposes and the processing stays limited to them; or (6) where the processing concerns data the data subject manifestly made public on their own initiative for one or more specified purposes and the processing stays limited to them.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Art. 10, § 1 implements art. 10 GDPR, under which such data may be processed on the basis of art. 6(1) GDPR only under the control of official authority or where Union or Member State law providing appropriate safeguards authorises it; a lawful basis under art. 6(1) GDPR is therefore also needed.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Under art. 10 GDPR, processing under the control of official authority, or authorised by another Union or Member State law with appropriate safeguards, is possible besides the cases of art. 10, § 1; such other laws were not researched.","evidenceIds":["e8"]}],"timing":[{"text":"The Act entered into force on the day of its publication in the Belgian Official Gazette, 5 September 2018 (art. 281; publication date from the Justel header). The obligations of the GDPR and the Act do not affect the validity of processing the controller or processor carried out before those obligations entered into force (art. 282).","evidenceIds":["e12","e13","e14"]}],"limitations":["Research package rq-d8e848a2b5a78f5531fae854da8b8d30 (p-73580544296c7dd00f07dcc2); art. 10 GDPR (p-9f2240b8152a5e63d28971b0), arts. 4, 6, 281 and 282 and the Justel header are cited as context.","Archived Justel consolidated text of the Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (privacy-act-2018, LEGISLATION; Justel header: published 5 September 2018, text updated to 2 April 2026); no amendment markers on the quoted articles. Justel consolidations are reading aids; the Belgian Official Gazette and amendments after 2 April 2026 were not checked. The extraction replaces some characters with placeholders, so quotes stop before them. Art. 10 GDPR is read in the archived text of Regulation (EU) 2016/679 (gdpr-2016-679).","Scope: art. 10 is in Title 1, which implements the GDPR without prejudice to special provisions (art. 6, e10); the Act applies to processing in the context of the activities of an establishment of a controller or processor in Belgium, wherever the processing takes place (art. 4, § 1, e11), and also, under art. 4, §§ 2 to 4, to certain controllers outside Belgium (lk-1cc2ef67-b729-4ef5-bb0e-8c14b1de7d2c).","The access-category list and confidentiality duty of art. 10, § 2 are a separate obligation (lk-7d1bc145-bbaf-46e6-b04c-1f9c52ba88ef). Whether an employer may ask for a certificate of good conduct (extract from the criminal record) for particular construction roles is not settled by a saved text; it would need a specific law. For Flie: Flie has no field for criminal data and should not gain one without a recorded legal basis. Whether a particular Flie feature meets the GDPR and this Act is for the company as controller and its advisor to assess.","LR5 improvement 2026-12-16: split from lk-f76f70a3-75b1-4f6e-b857-27248f4df733, which a blind Opus initial review of package lp-3adbfc5d3695983aaa7c467a (run-lr5-opus-w8-3adb-b) found joined the closed list of permitted cases of art. 10, § 1 with the separate controller duty of art. 10, § 2, stated as a condition; this record states the closed list of art. 10, § 1, now with the necessity qualifier of case 1° that the original action omitted. Quotations re-checked against the archived text; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f76f70a3-75b1-4f6e-b857-27248f4df733","evidenceIds":["e1"],"note":"Atomic successor of the compound original: permitted cases (art. 10, § 1), from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-09-05","evidenceIds":["e12","e13"],"note":"Article 281 of the Privacy Act of 30 July 2018 puts the Act into force on the day of its publication, 5 September 2018. The archived articles relied on carry no later amendment note for the rule stated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-56a3a561-77c3-4583-8142-9fce101c9ece

- inputSha256: `0649eb2a5cd0a87e0f039d7bc5fe8e49a9b0dee80c1230175fa8c5192180f0a8`
- dependencyDigests: `{}`
- passages: privacy-act-2018/p-597272f5274d4fceb529737b (context), privacy-act-2018/p-810a48d443817788bdf19ef1 (cited), privacy-act-2018/p-809b7e24d1a3a92695dfe2f3 (context), privacy-act-2018/p-d2c972e0482301244bdbdc26 (context), privacy-act-2018/p-119221a0f12afff665899838 (cited), privacy-act-2018/p-efb5e7fc6e2442d4d3738393 (context), privacy-act-2018/p-26c77fde279d2bb96bd05669 (context), privacy-act-2018/p-1ade23382b809d9b262fbb35 (cited), privacy-act-2018/p-264ffe75aaa351d621def37b (context), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), privacy-act-2018/p-b3881941a63e92065c607bb6 (cited), privacy-act-2018/p-b904f9a5f8332dbb9aac4477 (context), privacy-act-2018/p-f73dce51b5e949546d38e9d3 (context), privacy-act-2018/p-21289a5bc73c89b6f3c174b0 (cited), privacy-act-2018/p-63bb77713923fcf94ea31bbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-56a3a561-77c3-4583-8142-9fce101c9ece","kind":"reference","title":"Following the art. 209 cessation claim, the claimant may claim damages under contractual or non-contractual liability law (Privacy Act art. 216)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"privacy-act-2018","passageId":"p-810a48d443817788bdf19ef1","quote":"Volgend op de in artikel 209 bedoelde vordering kan de eiser een schadevergoeding vorderen overeenkomstig het contractuele of buitencontractuele aansprakelijkheidsrecht."},{"id":"e2","sourceId":"privacy-act-2018","passageId":"p-119221a0f12afff665899838","quote":"De vordering gegrond op artikel 209 wordt ingesteld door :"},{"id":"e3","sourceId":"privacy-act-2018","passageId":"p-1ade23382b809d9b262fbb35","quote":"Onverminderd artikel 210 houden de bepalingen van dit hoofdstuk geen beperking in van de bevoegdheid van de rechtbank van eerste aanleg en van de voorzitter van de rechtbank van eerste aanleg zetelend in kort geding."},{"id":"e4","sourceId":"privacy-act-2018","passageId":"p-b3881941a63e92065c607bb6","quote":"Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e5","sourceId":"privacy-act-2018","passageId":"p-21289a5bc73c89b6f3c174b0","quote":"Publicatie: 5 september 2018"}],"actor":{"text":"The claimant in a cessation claim under art. 209 (the data subject or the competent supervisory authority, art. 211, § 3).","evidenceIds":["e1","e2"]},"action":{"text":"May, following the art. 209 claim, claim damages in accordance with contractual or non-contractual liability law.","evidenceIds":["e1"]},"conditions":[{"text":"Without prejudice to art. 210, the provisions of the chapter do not limit the jurisdiction of the court of first instance or of its president sitting in summary proceedings (art. 219).","evidenceIds":["e3"]}],"timing":[{"text":"The Act entered into force on the day of its publication in the Belgian Official Gazette, 5 September 2018 (art. 281, first paragraph; publication date from the Justel header). The transitional articles 282 to 286 contain no rule for this chapter.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-aedf5414a3c32a111bec324c59ad8f66; art. 216 (p-810a48d443817788bdf19ef1) lies outside the original batch and is read in the archived text.","Archived Justel consolidated text of the Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (privacy-act-2018, LEGISLATION; Justel header: published 5 September 2018, text updated to 2 April 2026); no amendment markers on the quoted articles. Justel consolidations are reading aids; the Belgian Official Gazette and amendments after 2 April 2026 were not checked. The extraction replaces some characters with placeholders, so quotes stop before them.","Scope: art. 216 belongs to Title 5, Chapter I (cessation action); without prejudice to art. 210, the chapter does not limit the jurisdiction of the court of first instance (art. 219, e3). Art. 216 refers to general liability law and sets no amount, condition or court of its own. Contractual and non-contractual liability law (old Civil Code and Civil Code Books 5 and 6, archived) and the right to compensation of art. 82 GDPR were not analysed here; which court hears the damages claim is not stated by art. 216 and is not established by this record.","LR5 improvement 2026-12-16: split from the compound record lk-45558677-c84c-4ddf-9115-aaef14e587c9, which the blind Opus initial reviews of package lp-3adbfc5d3695983aaa7c467a (run-lr5-opus-w8-3adb-a and -b) found joined art. 209, art. 211, art. 212 and art. 216 of the Privacy Act; this record states the damages claim of art. 216, which the original listed as a condition of the cessation order although it is not one. Quotations re-checked against the archived text; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-45558677-c84c-4ddf-9115-aaef14e587c9","evidenceIds":["e1"],"note":"Atomic successor of the compound original: damages following the cessation claim (art. 216), from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-09-05","evidenceIds":["e4","e5"],"note":"Article 281 of the Privacy Act of 30 July 2018 puts the Act into force on the day of its publication, 5 September 2018. The archived articles relied on carry no later amendment note for the rule stated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7c3e5aa5-6b47-4b1a-b935-c0213e30a0ad

- inputSha256: `e6f684912cfd1cc1dd7deb73f75085f3af5c3d4a8af3589c8dafdac40ce79d09`
- dependencyDigests: `{}`
- passages: privacy-act-2018/p-1ade23382b809d9b262fbb35 (context), privacy-act-2018/p-264ffe75aaa351d621def37b (cited), privacy-act-2018/p-5c476ae8a8995b15d860c98e (context), gdpr-2016-679/p-1dc638bf19173ffe0ea61d07 (context), gdpr-2016-679/p-418f012b73025b0112a69a73 (cited), gdpr-2016-679/p-247c4ba1cbed0f826fd3b9ca (context), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), privacy-act-2018/p-b3881941a63e92065c607bb6 (cited), privacy-act-2018/p-b904f9a5f8332dbb9aac4477 (context), privacy-act-2018/p-f73dce51b5e949546d38e9d3 (context), privacy-act-2018/p-21289a5bc73c89b6f3c174b0 (cited), privacy-act-2018/p-63bb77713923fcf94ea31bbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7c3e5aa5-6b47-4b1a-b935-c0213e30a0ad","kind":"definition","title":"Data subject may mandate a Belgian non-profit body with legal personality, public-interest aims and at least three years of data-protection activity to file complaints and bring proceedings on their behalf (Privacy Act art. 220)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"privacy-act-2018","passageId":"p-264ffe75aaa351d621def37b","quote":"De betrokkene heeft het recht om een orgaan, een organisatie, of een vereniging zonder winstoogmerk de opdracht te geven een klacht namens hem in te dienen en namens hem de administratieve of gerechtelijke beroepen uit te oefenen"},{"id":"e2","sourceId":"privacy-act-2018","passageId":"p-264ffe75aaa351d621def37b","quote":"op geldige wijze zijn opgericht in overeenstemming met de Belgische wetgeving;"},{"id":"e3","sourceId":"privacy-act-2018","passageId":"p-264ffe75aaa351d621def37b","quote":"rechtspersoonlijkheid bezitten;"},{"id":"e4","sourceId":"privacy-act-2018","passageId":"p-264ffe75aaa351d621def37b","quote":"statutaire doelstellingen van openbaar belang hebben;"},{"id":"e5","sourceId":"privacy-act-2018","passageId":"p-264ffe75aaa351d621def37b","quote":"actief zijn op het gebied van de bescherming van de rechten en vrijheden van de betrokkenen in het kader van de bescherming van de persoonsgegevens en dit sedert ten minste drie jaar."},{"id":"e6","sourceId":"privacy-act-2018","passageId":"p-264ffe75aaa351d621def37b","quote":"dat zijn activiteit minstens drie jaar effectief is geweest"},{"id":"e7","sourceId":"gdpr-2016-679","passageId":"p-418f012b73025b0112a69a73","quote":"opdracht te geven de klacht namens hem in te dienen, namens hem de in artikelen 77, 78 en 79 bedoelde rechten uit te oefenen en namens hem het in artikel 82 bedoelde recht op schadevergoeding uit te oefenen, indien het lidstatelijke recht daarin voorziet."},{"id":"e8","sourceId":"privacy-act-2018","passageId":"p-b3881941a63e92065c607bb6","quote":"Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e9","sourceId":"privacy-act-2018","passageId":"p-21289a5bc73c89b6f3c174b0","quote":"Publicatie: 5 september 2018"}],"actor":{"text":"A data subject, and a body, organisation or non-profit association acting for them.","evidenceIds":["e1"]},"action":{"text":"The data subject may mandate the body to lodge a complaint and to exercise administrative or judicial remedies on their behalf, before the supervisory authority or the courts.","evidenceIds":["e1"]},"conditions":[{"text":"The body is validly set up under Belgian law, has legal personality and statutory aims of public interest, and has been active in protecting data subjects' rights for at least three years, proven by activity reports or other documents.","evidenceIds":["e2","e3","e4","e5","e6"]},{"text":"Art. 80(1) GDPR gives the right to mandate such a body for complaints and for the remedies of arts. 77 to 79, and for compensation under art. 82 only where Member State law provides for it.","evidenceIds":["e7"]}],"quantities":[{"text":"At least three years of effective activity.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-4e1bd6971fdfd5ff6168c979a0d5a72a (p-264ffe75aaa351d621def37b).","Archived Justel consolidated text of the Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (privacy-act-2018, LEGISLATION; Justel header: published 5 September 2018, text updated to 2 April 2026). Regulation (EU) 2016/679 (GDPR), to which the Act refers, was not read for this proposition. The extraction replaces some characters with placeholders.","9 December 2026 follow-up: art. 80(1) GDPR (gdpr-2016-679) was read and is quoted. Art. 220 adds the Belgian conditions (legal personality, three years of activity). Whether Belgian law lets the body claim compensation under art. 82 GDPR on the data subject's behalf is not stated in art. 220 as read. For Flie: no behaviour follows directly; a company should expect access or erasure requests to come through such a representative too. Not legal advice. Whether a particular Flie feature meets the GDPR and this Act is for the company as controller and its advisor to assess.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-09-05","evidenceIds":["e8","e9"],"note":"Article 281 of the Privacy Act of 30 July 2018 puts the Act into force on the day of its publication, 5 September 2018. The archived articles relied on carry no later amendment note for the rule stated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7d1bc145-bbaf-46e6-b04c-1f9c52ba88ef

- inputSha256: `4b279aa53bd23552030c2b8fde51e6e43f1778dc1cd19d3d3545836d84747378`
- dependencyDigests: `{}`
- passages: privacy-act-2018/p-603efce9e299c0f04265285e (context), privacy-act-2018/p-73580544296c7dd00f07dcc2 (cited), privacy-act-2018/p-8af5fcf072f205e6471c4881 (context), privacy-act-2018/p-b5d98621ecd749c2b646b1b0 (context), privacy-act-2018/p-08d774e8e8b3e5707d4eff58 (cited), privacy-act-2018/p-45546c2627a74f9236685a40 (context), privacy-act-2018/p-f2ef6d307d1a8e4e246cb8ea (context), privacy-act-2018/p-8b8065743395230c54491edd (cited), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), privacy-act-2018/p-b3881941a63e92065c607bb6 (cited), privacy-act-2018/p-b904f9a5f8332dbb9aac4477 (cited), privacy-act-2018/p-f73dce51b5e949546d38e9d3 (context), privacy-act-2018/p-21289a5bc73c89b6f3c174b0 (cited), privacy-act-2018/p-63bb77713923fcf94ea31bbd (context), privacy-act-2018/p-7e71b83ac3b3fe58a5c94ef2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7d1bc145-bbaf-46e6-b04c-1f9c52ba88ef","kind":"obligation","title":"A controller (and, where applicable, its processor) processing personal data relating to criminal convictions and offences draws up a list of the categories of persons with access, describing their role, keeps it available to the supervisory authority and ensures they are bound to confidentiality (Privacy Act art. 10, § 2)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"privacy-act-2018","passageId":"p-73580544296c7dd00f07dcc2","quote":"wordt de verwerking van persoonsgegevens betreffende strafrechtelijke veroordelingen en strafrechtelijke inbreuken of daarmee verband houdende veiligheidsmaatregelen uitgevoerd :"},{"id":"e2","sourceId":"privacy-act-2018","passageId":"p-73580544296c7dd00f07dcc2","quote":"De verwerkingsverantwoordelijke en, in voorkomend geval, de verwerker stellen een lijst op van de categorie"},{"id":"e3","sourceId":"privacy-act-2018","passageId":"p-73580544296c7dd00f07dcc2","quote":"van personen die toegang hebben tot de persoonsgegevens, met een beschrijving van hun hoedanigheid ten opzichte van de verwerking van de beoogde gegevens."},{"id":"e4","sourceId":"privacy-act-2018","passageId":"p-73580544296c7dd00f07dcc2","quote":"Deze lijst wordt ter beschikking gehouden van de bevoegde toezichthoudende autoriteit."},{"id":"e5","sourceId":"privacy-act-2018","passageId":"p-73580544296c7dd00f07dcc2","quote":"zorgen dat de aangewezen personen door een wettelijke of statutaire verplichting, of door een evenwaardige contractuele bepaling,"},{"id":"e6","sourceId":"privacy-act-2018","passageId":"p-73580544296c7dd00f07dcc2","quote":"ertoe gehouden zijn het vertrouwelijke karakter van de betrokken gegevens in acht te nemen."},{"id":"e7","sourceId":"privacy-act-2018","passageId":"p-08d774e8e8b3e5707d4eff58","quote":"Onverminderd bijzondere bepalingen, geeft deze titel uitvoering aan de Verordening."},{"id":"e8","sourceId":"privacy-act-2018","passageId":"p-8b8065743395230c54491edd","quote":"Deze wet is van toepassing op de verwerking van persoonsgegevens in het kader van de activiteiten van een vestiging van een verwerkingsverantwoordelijke of een verwerker op het Belgische grondgebied, ongeacht of de verwerking al dan niet op het Belgische grondgebied plaatsvindt."},{"id":"e9","sourceId":"privacy-act-2018","passageId":"p-b3881941a63e92065c607bb6","quote":"Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e10","sourceId":"privacy-act-2018","passageId":"p-21289a5bc73c89b6f3c174b0","quote":"Publicatie: 5 september 2018"},{"id":"e11","sourceId":"privacy-act-2018","passageId":"p-b904f9a5f8332dbb9aac4477","quote":"De wettelijke verplichtingen zoals vastgelegd in de Verordening en in deze wet doen geen afbreuk aan de rechtsgeldigheid van de persoonsgegevensverwerkingen die de verwerkingsverantwoordelijke of de verwerker heeft verricht v"}],"actor":{"text":"The controller and, where applicable, the processor that process personal data relating to criminal convictions and offences or related security measures, within the scope of the Act (art. 4, § 1; Title 1 implements the GDPR, art. 6).","evidenceIds":["e1","e2","e7","e8"]},"action":{"text":"Draws up a list of the categories of persons who have access to the personal data, with a description of their role in the processing of the data concerned, keeps that list available to the competent supervisory authority, and ensures that the designated persons are bound to respect the confidentiality of the data by a legal or statutory obligation or an equivalent contractual clause.","evidenceIds":["e2","e3","e4","e5","e6"]},"timing":[{"text":"The Act entered into force on the day of its publication in the Belgian Official Gazette, 5 September 2018 (art. 281; publication date from the Justel header). The obligations of the GDPR and the Act do not affect the validity of processing the controller or processor carried out before those obligations entered into force (art. 282).","evidenceIds":["e9","e10","e11"]}],"limitations":["Research package rq-d8e848a2b5a78f5531fae854da8b8d30 (p-73580544296c7dd00f07dcc2); arts. 4, 6, 281 and 282 and the Justel header are cited as context.","Archived Justel consolidated text of the Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (privacy-act-2018, LEGISLATION; Justel header: published 5 September 2018, text updated to 2 April 2026); no amendment markers on the quoted articles. Justel consolidations are reading aids; the Belgian Official Gazette and amendments after 2 April 2026 were not checked. The extraction replaces some characters with placeholders, so quotes stop before them.","Scope: art. 10 is in Title 1, which implements the GDPR without prejudice to special provisions (art. 6, e7); the Act applies to processing in the context of the activities of an establishment of a controller or processor in Belgium, wherever the processing takes place (art. 4, § 1, e8), and also, under art. 4, §§ 2 to 4, to certain controllers outside Belgium (lk-1cc2ef67-b729-4ef5-bb0e-8c14b1de7d2c).","The duty applies to processing in any of the cases of art. 10, § 1 (lk-4498f97d-836d-4a61-a001-8927131cf47c); the text does not make the lawfulness of processing in a listed case depend on the list existing. The parallel duty for genetic, biometric and health data is art. 9 (lk-142fa403-95e3-4391-9e4e-a3a2968f2441). No exception to § 2 was found in art. 10. For Flie: Flie has no field for criminal data. Whether a particular Flie feature meets the GDPR and this Act is for the company as controller and its advisor to assess.","LR5 improvement 2026-12-16: split from lk-f76f70a3-75b1-4f6e-b857-27248f4df733, which a blind Opus initial review of package lp-3adbfc5d3695983aaa7c467a (run-lr5-opus-w8-3adb-b) found joined the closed list of permitted cases of art. 10, § 1 with the separate controller duty of art. 10, § 2, stated as a condition; this record states the separate obligation of art. 10, § 2. Quotations re-checked against the archived text; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f76f70a3-75b1-4f6e-b857-27248f4df733","evidenceIds":["e2","e6"],"note":"Atomic successor of the compound original: access-category list and confidentiality duty (art. 10, § 2), from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-09-05","evidenceIds":["e9","e10"],"note":"Article 281 of the Privacy Act of 30 July 2018 puts the Act into force on the day of its publication, 5 September 2018. The archived articles relied on carry no later amendment note for the rule stated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-99b692b6-083c-4646-b092-4616c441d3f7

- inputSha256: `1d0499c2940ca23c299fc83bcb09e9c41bdc0c667f80c639a3546686e28178d3`
- dependencyDigests: `{}`
- passages: privacy-act-2018/p-8f5495ae667b7cc804271f04 (context), privacy-act-2018/p-1779c44e5c9d337d63b85dd6 (cited), privacy-act-2018/p-d2c972e0482301244bdbdc26 (cited), privacy-act-2018/p-119221a0f12afff665899838 (cited), privacy-act-2018/p-efb5e7fc6e2442d4d3738393 (context), privacy-act-2018/p-26c77fde279d2bb96bd05669 (context), privacy-act-2018/p-1ade23382b809d9b262fbb35 (cited), privacy-act-2018/p-264ffe75aaa351d621def37b (cited), privacy-act-2018/p-5c476ae8a8995b15d860c98e (context), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), privacy-act-2018/p-b3881941a63e92065c607bb6 (cited), privacy-act-2018/p-b904f9a5f8332dbb9aac4477 (context), privacy-act-2018/p-f73dce51b5e949546d38e9d3 (context), privacy-act-2018/p-21289a5bc73c89b6f3c174b0 (cited), privacy-act-2018/p-63bb77713923fcf94ea31bbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-99b692b6-083c-4646-b092-4616c441d3f7","kind":"reference","title":"The president of the court of first instance, sitting as in summary proceedings, establishes processing that infringes data-protection law and orders it to stop, and hears claims on access, rectification, erasure or a ban on use of data, including data kept longer than permitted; the data subject or the competent supervisory authority brings the claim by adversarial petition (Privacy Act arts. 209 and 211, §§ 1 and 3; criminal-proceedings exception of art. 210)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"privacy-act-2018","passageId":"p-1779c44e5c9d337d63b85dd6","quote":"Onverminderd andere mogelijkheden tot rechterlijk, administratief of buitengerechtelijk beroep, stelt de voorzitter van de rechtbank van eerste aanleg, zitting houdende zoals in kort geding,"},{"id":"e2","sourceId":"privacy-act-2018","passageId":"p-1779c44e5c9d337d63b85dd6","quote":"het bestaan vast van een verwerking die een inbreuk uitmaakt op een wettelijke en reglementaire bepaling betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en beveelt er de staking van."},{"id":"e3","sourceId":"privacy-act-2018","passageId":"p-1779c44e5c9d337d63b85dd6","quote":"alsook van de vorderingen tot rectificatie, tot verwijdering of tot het verbieden van de aanwending van onjuiste persoonsgegevens"},{"id":"e4","sourceId":"privacy-act-2018","passageId":"p-1779c44e5c9d337d63b85dd6","quote":"tegen de verwerking waarvan de betrokkene zich heeft verzet of die langer bewaard werden dan de toegestane duur."},{"id":"e5","sourceId":"privacy-act-2018","passageId":"p-119221a0f12afff665899838","quote":"De vordering tot staking wordt ingediend bij verzoekschrift op tegenspraak, overeenkomstig de artikelen 1034ter tot 1034sexies van het Gerechtelijk Wetboek."},{"id":"e6","sourceId":"privacy-act-2018","passageId":"p-119221a0f12afff665899838","quote":"De vordering gegrond op artikel 209 wordt ingesteld door :"},{"id":"e7","sourceId":"privacy-act-2018","passageId":"p-119221a0f12afff665899838","quote":"de betrokkene;"},{"id":"e8","sourceId":"privacy-act-2018","passageId":"p-119221a0f12afff665899838","quote":"de bevoegde toezichthoudende autoriteit."},{"id":"e9","sourceId":"privacy-act-2018","passageId":"p-d2c972e0482301244bdbdc26","quote":"persoonsgegevens betreft die worden verwerkt in de loop van een opsporingsonderzoek, van een gerechtelijk onderzoek, een strafrechtelijke procedure voor de bodemrechter of een procedure voor de uitvoering van een strafrechtelijk vonnis"},{"id":"e10","sourceId":"privacy-act-2018","passageId":"p-d2c972e0482301244bdbdc26","quote":"behoort de beslissing over de rectificatie, de wissing of het verbod op gebruik van de persoonsgegevens, of de beperking van de verwerking, echter uitsluitend, naar gelang de fase van de procedure, tot het openbaar ministerie of de bevoegde strafrechter."},{"id":"e11","sourceId":"privacy-act-2018","passageId":"p-1ade23382b809d9b262fbb35","quote":"Onverminderd artikel 210 houden de bepalingen van dit hoofdstuk geen beperking in van de bevoegdheid van de rechtbank van eerste aanleg en van de voorzitter van de rechtbank van eerste aanleg zetelend in kort geding."},{"id":"e12","sourceId":"privacy-act-2018","passageId":"p-264ffe75aaa351d621def37b","quote":"De betrokkene heeft het recht om een orgaan, een organisatie, of een vereniging zonder winstoogmerk de opdracht te geven een klacht namens hem in te dienen en namens hem de administratieve of gerechtelijke beroepen uit te oefenen"},{"id":"e13","sourceId":"privacy-act-2018","passageId":"p-b3881941a63e92065c607bb6","quote":"Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e14","sourceId":"privacy-act-2018","passageId":"p-21289a5bc73c89b6f3c174b0","quote":"Publicatie: 5 september 2018"}],"actor":{"text":"The president of the court of first instance, sitting as in summary proceedings, on a claim brought by the data subject or by the competent supervisory authority (art. 211, § 3); the data subject may mandate a qualifying non-profit body to exercise judicial remedies on their behalf (art. 220, § 1).","evidenceIds":["e1","e6","e7","e8","e12"]},"action":{"text":"Establishes the existence of processing that infringes a statutory or regulatory provision on the protection of natural persons with regard to the processing of personal data and orders it to stop; also hears claims on the right, granted by or under the law, to obtain knowledge of personal data, and claims for rectification, erasure or a ban on the use of personal data that are inaccurate, or incomplete or irrelevant for the purpose of the processing, whose recording, communication or storage is prohibited, whose processing the data subject opposed, or that were kept longer than the permitted period (art. 209).","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The claim is brought by adversarial petition in accordance with arts. 1034ter to 1034sexies of the Judicial Code (art. 211, § 1).","evidenceIds":["e5"]},{"text":"The action is available without prejudice to other judicial, administrative or extrajudicial remedies, and, without prejudice to art. 210, the chapter does not limit the jurisdiction of the court of first instance or of its president sitting in summary proceedings (arts. 209 and 219).","evidenceIds":["e1","e11"]}],"exceptions":[{"text":"Once the processing concerns personal data processed in the course of a criminal investigation (opsporingsonderzoek or gerechtelijk onderzoek), criminal proceedings on the merits or the enforcement of a criminal judgment, the decision on rectification, erasure, a ban on use or restriction of processing belongs exclusively, depending on the stage of the proceedings, to the public prosecutor or the competent criminal judge (art. 210).","evidenceIds":["e9","e10"]}],"timing":[{"text":"The Act entered into force on the day of its publication in the Belgian Official Gazette, 5 September 2018 (art. 281, first paragraph; publication date from the Justel header). The transitional articles 282 to 286 contain no rule for this chapter.","evidenceIds":["e13","e14"]}],"limitations":["Research package rq-aedf5414a3c32a111bec324c59ad8f66 (p-1779c44e5c9d337d63b85dd6, p-119221a0f12afff665899838); arts. 210, 219, 220 and 281 and the Justel header are cited as context.","Archived Justel consolidated text of the Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (privacy-act-2018, LEGISLATION; Justel header: published 5 September 2018, text updated to 2 April 2026); no amendment markers on the quoted articles. Justel consolidations are reading aids; the Belgian Official Gazette and amendments after 2 April 2026 were not checked. The extraction replaces some characters with placeholders, so quotes stop before them.","Scope: art. 209 opens Title 5, Chapter I (cessation action, arts. 209 to 219) and covers infringements of any statutory or regulatory data-protection provision, not only Title 1. Venue (art. 211, § 2), international jurisdiction (art. 212) and damages after the claim (art. 216) are separate successor records of the same split. The data subject may mandate a qualifying non-profit body to exercise judicial remedies on their behalf (art. 220, e12); its conditions are in lk-7c3e5aa5-6b47-4b1a-b935-c0213e30a0ad. Arts. 213 to 215, 217 and 218 (notification, time limit, publication, notice to third parties, protection of evidence) are not stated here. Arts. 1034ter to 1034sexies of the Judicial Code (archived as judicial-code-part-4-civil-procedure-1967) were not analysed, nor were arts. 79 and 82 GDPR.","For Flie: the action covers data kept beyond the permitted period, which is why Flie's retention jobs (REL1) matter; Flie does not determine the permitted periods. Whether a particular Flie feature meets the GDPR and this Act is for the company as controller and its advisor to assess.","LR5 improvement 2026-12-16: split from the compound record lk-45558677-c84c-4ddf-9115-aaef14e587c9, which the blind Opus initial reviews of package lp-3adbfc5d3695983aaa7c467a (run-lr5-opus-w8-3adb-a and -b) found joined art. 209, art. 211, art. 212 and art. 216 of the Privacy Act; this record states the cessation action of art. 209 with the form of the claim and standing under art. 211, §§ 1 and 3, the art. 210 exception for data in criminal proceedings and the art. 219 saving clause. Quotations re-checked against the archived text; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-45558677-c84c-4ddf-9115-aaef14e587c9","evidenceIds":["e2","e6"],"note":"Atomic successor of the compound original: the cessation action (art. 209) and standing (art. 211, § 3), from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-09-05","evidenceIds":["e13","e14"],"note":"Article 281 of the Privacy Act of 30 July 2018 puts the Act into force on the day of its publication, 5 September 2018. The archived articles relied on carry no later amendment note for the rule stated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932

- inputSha256: `cc578506081fe3ac8e210d8270c16f683637828a1310e37353780f4fdeed2773`
- dependencyDigests: `{}`
- passages: privacy-act-2018/p-5c476ae8a8995b15d860c98e (context), privacy-act-2018/p-d69a791731925672e87d4297 (cited), privacy-act-2018/p-5d4a5fd7dc7660ab9e300765 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-99be18d55ebe3c9311fea0df (context), criminal-code-harmonisation-act-ii-2026-03-30/p-2fc9fa9acc19e1dffb531618 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-66411b876060585554dcd5f9 (context), criminal-code-book-2-introduction-act-2024-02-29/p-c6f9b2ea986e72f02e72fb08 (context), criminal-code-book-2-introduction-act-2024-02-29/p-4c60c872ad9fd22aac21df56 (cited), criminal-code-book-2-introduction-act-2024-02-29/p-5b58c1292cb5446b400f99af (context), criminal-code-harmonisation-act-ii-2026-03-30/p-8bef1c374937c6809beb111c (context), criminal-code-harmonisation-act-ii-2026-03-30/p-87a02af45e3e60eec1d24311 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-8cf40e9a7992a83b34cbc211 (context), criminal-code-book-1-introduction-act-2024-02-29/p-aacf61062e4819fb2ca9069c (context), criminal-code-book-1-introduction-act-2024-02-29/p-dfc34090c97f54c48e6d52ac (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c9922a455045150e2f31e77 (context), criminal-code-book-1-introduction-act-2024-02-29/p-09eba1770ed4e4740768fcb3 (context), criminal-code-book-1-introduction-act-2024-02-29/p-7ea4c9161d0067fdb1c1ef8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-e5cdd8b34dc2904f7a1e8667 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-09892c27c0214f81e12315f4 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-528951bb091f0dbc9c5cedba (cited), criminal-code-book-1-introduction-act-2024-02-29/p-257c8a997bf1e58b58c4c415 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-91ad39c1d294233194014d48 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-9d746fe6e43b8df523924aa7 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), chamber-doc-56-1373-001-social-penal-code-bill/p-dc91535363a859ccc5657335 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-12fe0c0cad775cd933962218 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-cf1ed301404a73ca32a7f939 (context), privacy-act-2018/p-2c33957463b21d68817f9934 (context), privacy-act-2018/p-38c8001bb3cd3598110bed43 (cited), privacy-act-2018/p-f2ef6d307d1a8e4e246cb8ea (context), privacy-act-2018/p-8b8065743395230c54491edd (cited), privacy-act-2018/p-b5d98621ecd749c2b646b1b0 (context), privacy-act-2018/p-75e7efc2c2d3fd690d8bd905 (context), privacy-act-2018/p-0fd19d3cf5c7873aa86d6461 (cited), privacy-act-2018/p-8fb3d87f69d620fae1f34fde (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932","kind":"financial","title":"Controller, processor, their appointee or agent, or competent authority (titles 1 and 2) is criminally punishable with a level-1 penalty (fine up to EUR 120,000) for processing without a lawful basis, grossly negligent or malicious breach of the GDPR principles or of transfer rules, maintaining processing despite an objection, disregarding corrective measures, or obstructing or resisting the supervisory authority (Privacy Act art. 222, 1° to 8°)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"privacy-act-2018","passageId":"p-d69a791731925672e87d4297","quote":"De verwerkingsverantwoordelijke of de verwerker, zijn aangestelde of gemachtigde, de bevoegde overheid, zoals bedoeld in titels 1 en 2, wordt gestraft met een [1 straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 120.000 euro bedraagt]1 wanneer :"},{"id":"e2","sourceId":"privacy-act-2018","passageId":"p-d69a791731925672e87d4297","quote":"de persoonsgegevens verwerkt worden zonder wettelijke basis in overeenstemming met artikel 6 van de Verordening"},{"id":"e3","sourceId":"privacy-act-2018","passageId":"p-d69a791731925672e87d4297","quote":"de persoonsgegevens verwerkt worden in overtreding van de voorwaarden opgelegd door artikel 5 van de Verordening en artikel 28 van deze wet, met ernstige nalatigheid of kwaadwillig;"},{"id":"e4","sourceId":"privacy-act-2018","passageId":"p-d69a791731925672e87d4297","quote":"de verwerking waartegen ingevolge artikel 21.1 van de Verordening bezwaar is gemaakt, wordt gehandhaafd zonder dwingende wettige redenen;"},{"id":"e5","sourceId":"privacy-act-2018","passageId":"p-d69a791731925672e87d4297","quote":"de doorgifte van persoonsgegevens aan een ontvanger in een derde land of een internationale organisatie, gebeurt in overtreding van de waarborgen, voorwaarden of uitzonderingen voorzien in de artikelen 44 tot 49 van de Verordening of de artikelen 66 tot 70 van deze wet met ernstige nalatigheid of kwaadwillig;"},{"id":"e6","sourceId":"privacy-act-2018","passageId":"p-d69a791731925672e87d4297","quote":"de door de toezichthoudende autoriteit vastgestelde corrigerende maatregel voor de tijdelijke of definitieve beperking van stromen in overeenstemming met artikel 58.2.f) van de Verordening niet wordt gerespecteerd;"},{"id":"e7","sourceId":"privacy-act-2018","passageId":"p-d69a791731925672e87d4297","quote":"de door de toezichthoudende autoriteit vastgestelde corrigerende maatregel in de zin van artikel 58.2.d) van de Verordening niet wordt gerespecteerd;"},{"id":"e8","sourceId":"privacy-act-2018","passageId":"p-d69a791731925672e87d4297","quote":"de wettelijke verificatie- en controle-opdrachten van de bevoegde toezichthoudende overheid, haar leden of deskundigen werden belemmerd;"},{"id":"e9","sourceId":"privacy-act-2018","passageId":"p-d69a791731925672e87d4297","quote":"weerspannigheid, in de zin van artikel 269 van het Strafwetboek, werd gepleegd ten aanzien van de leden van de toezichthoudende autoriteit;"},{"id":"e10","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-2fc9fa9acc19e1dffb531618","quote":"worden de woorden \"artikel 269\" vervangen door de woorden \"artikel 644, eerste lid,\"."},{"id":"e11","sourceId":"criminal-code-book-2-introduction-act-2024-02-29","passageId":"p-4c60c872ad9fd22aac21df56","quote":"Weerspannigheid is het zich opzettelijk met geweld of bedreiging verzetten tegen of aanvallen van een persoon met een openbare functie die handelt ter uitvoering van de wetten, de bevelen of de beschikkingen van het openbaar gezag of van een rechterlijke beslissing"},{"id":"e12","sourceId":"privacy-act-2018","passageId":"p-d69a791731925672e87d4297","quote":"(1)<W 2026-03-30/01, art. 194, 009; Inwerkingtreding : 01-09-2026>"},{"id":"e13","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-2fc9fa9acc19e1dffb531618","quote":"worden de woorden \"geldboete van tweehonderdvijftig euro tot vijftienduizend euro\" vervangen door de woorden \"straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 120.000 euro bedraagt\""},{"id":"e14","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-87a02af45e3e60eec1d24311","quote":"Deze wet, met uitzondering van de hoofdstukken 44 tot 49 en artikel 254, treedt in werking op de datum van de inwerkingtreding van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek."},{"id":"e15","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien."},{"id":"e16","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen."},{"id":"e17","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-7ea4c9161d0067fdb1c1ef8e","quote":"Afdeling 3. Op natuurlijke personen toepasselijke straffen"},{"id":"e18","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e5cdd8b34dc2904f7a1e8667","quote":"De straf van niveau 1 bestaat uit een van de volgende straffen:"},{"id":"e19","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e5cdd8b34dc2904f7a1e8667","quote":"de geldboete van 200 euro tot ten hoogste 20.000 euro;"},{"id":"e20","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e5cdd8b34dc2904f7a1e8667","quote":"de werkstraf van twintig uur tot ten hoogste honderdtwintig uur;"},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e5cdd8b34dc2904f7a1e8667","quote":"de probatiestraf van zes maanden tot ten hoogste twaalf maanden;"},{"id":"e22","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e5cdd8b34dc2904f7a1e8667","quote":"de verbeurdverklaring, met inbegrip van de verruimde verbeurdverklaring;"},{"id":"e23","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-09892c27c0214f81e12315f4","quote":"de geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel;"},{"id":"e24","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-09892c27c0214f81e12315f4","quote":"de veroordeling bij schuldigverklaring."},{"id":"e25","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-528951bb091f0dbc9c5cedba","quote":"Afdeling 4. Op rechtspersonen toepasselijke straffen"},{"id":"e26","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-257c8a997bf1e58b58c4c415","quote":"De straf van niveau 1 bestaat uit een van de volgende straffen:"},{"id":"e27","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-257c8a997bf1e58b58c4c415","quote":"de dienstverleningsstraf ten gunste van de gemeenschap, geraamd op een bedrag van 200 euro tot ten hoogste 20.000 euro;"},{"id":"e28","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-257c8a997bf1e58b58c4c415","quote":"het verbod om een activiteit die deel uitmaakt van het voorwerp uit te oefenen voor een periode van een jaar tot ten hoogste tien jaar;"},{"id":"e29","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-91ad39c1d294233194014d48","quote":"de sluiting van de inrichting;"},{"id":"e30","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e31","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e32","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>"},{"id":"e33","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"reglementen verhoogd met 2,5 opdecimes, zonder dat"},{"id":"e34","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"ficiënt van 2,5, waardoor de bedragen met 1,25 worden"},{"id":"e35","sourceId":"privacy-act-2018","passageId":"p-38c8001bb3cd3598110bed43","quote":"Deze wet is van toepassing op elke geheel of gedeeltelijk geautomatiseerde verwerking van persoonsgegevens, alsmede op elke niet-geautomatiseerde verwerking van persoonsgegevens die in een bestand zijn opgenomen of die bestemd zijn om daarin te worden opgenomen."},{"id":"e36","sourceId":"privacy-act-2018","passageId":"p-8b8065743395230c54491edd","quote":"Deze wet is van toepassing op de verwerking van persoonsgegevens in het kader van de activiteiten van een vestiging van een verwerkingsverantwoordelijke of een verwerker op het Belgische grondgebied, ongeacht of de verwerking al dan niet op het Belgische grondgebied plaatsvindt."},{"id":"e37","sourceId":"privacy-act-2018","passageId":"p-8b8065743395230c54491edd","quote":"In afwijking van paragraaf 1, wanneer de verwerkingsverantwoordelijke gevestigd is in een lidstaat van de Europese Unie en beroep doet op een verwerker met vestiging op het Belgische grondgebied is het recht van de lidstaat in kwestie van toepassing op de verwerker voor zover de verwerking plaatsvindt op het grondgebied van deze lidstaat."},{"id":"e38","sourceId":"privacy-act-2018","passageId":"p-0fd19d3cf5c7873aa86d6461","quote":"Bij gebrek aan een mededeling vanwege de procureur des Konings binnen twee maanden, kunnen de feiten enkel nog administratiefrechtelijk worden bestraft."}],"actor":{"text":"The controller or processor, its appointee or agent, and the competent authority, as referred to in titles 1 and 2 of the Act.","evidenceIds":["e1"]},"action":{"text":"Is punishable with a level-1 penalty, the fine being at most EUR 120,000, when: (1°) personal data are processed without a lawful basis under art. 6 GDPR and arts. 29, § 1, and 33, § 1, of the Act, including the conditions for consent and further processing; (2°) data are processed in breach of art. 5 GDPR and art. 28 of the Act with gross negligence or malice; (3°) processing objected to under art. 21.1 GDPR is maintained without compelling legitimate grounds; (4°) data are transferred to a third country or international organisation in breach of arts. 44 to 49 GDPR or arts. 66 to 70 of the Act with gross negligence or malice; (5°) a corrective measure of the supervisory authority limiting data flows under art. 58.2.f) GDPR, or (6°) a corrective measure under art. 58.2.d) GDPR, is not respected; (7°) the legal verification and control tasks of the supervisory authority, its members or experts are obstructed; (8°) resistance is committed against members of the supervisory authority.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"Scope: the Act applies to wholly or partly automated processing of personal data and to non-automated processing of data in or intended for a filing system (art. 2), carried out in the context of the activities of an establishment of a controller or processor on Belgian territory, wherever the processing takes place (art. 4, § 1); arts. 4, §§ 2 and 4 extend it to certain controllers and processors established elsewhere. The actors are those 'as referred to in titles 1 and 2' of the Act.","evidenceIds":["e35","e36","e1"]},{"text":"For a natural person, a level-1 penalty under art. 36 of the Criminal Code of 29 February 2024 is one of: a fine (EUR 200 to 20,000 in the Code; here at most EUR 120,000 by derogation), a work penalty of 20 to 120 hours, a probation penalty of six to twelve months, confiscation including extended confiscation, a pecuniary penalty set on the expected or obtained benefit, or a conviction by declaration of guilt.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24"]},{"text":"For a legal person, a level-1 penalty under art. 38 of that Code is one of: a fine (same derogation), a community-service penalty valued at EUR 200 to 20,000, a probation penalty of six to twelve months, a ban of one to ten years on an activity that is part of its purpose, confiscation, a pecuniary penalty set on the benefit, closure of the establishment, or a conviction by declaration of guilt.","evidenceIds":["e25","e26","e27","e28","e29"]}],"exceptions":[{"text":"Art. 4, § 3: where the controller is established in another EU Member State and uses a processor established in Belgium, the law of that Member State applies to the processor insofar as the processing takes place on that Member State's territory.","evidenceIds":["e37"]},{"text":"Art. 229, § 2 (procedure, not a defence): without a protocol between the supervisory authority and the Board of Prosecutors-General, if the public prosecutor does not inform the supervisory authority within two months of receiving the original official report that an investigation or prosecution has started, the facts can only be punished administratively.","evidenceIds":["e38"]}],"timing":[{"text":"The level-1 penalty wording of the introductory sentence is in force since 1 September 2026: art. 194 of the Act of 30 March 2026 replaced the earlier fine of EUR 250 to 15,000, and under art. 260 of that Act it enters into force on the date the Acts of 29 February 2024 introducing Books I and II of the Criminal Code enter into force, which is 1 September 2026.","evidenceIds":["e12","e13","e14","e30"]},{"text":"Transitional rule: under art. 2 of the Criminal Code no heavier principal or accessory penalty may be imposed than the law provided when the offence was committed, and where the criminal law changes after the offence the provisions most favourable to the offender apply; for acts committed before 1 September 2026 the court therefore compares the old fine of EUR 250 to 15,000 with the level-1 penalty.","evidenceIds":["e15","e16","e13"]},{"text":"Point 8 refers, from 1 September 2026, to resistance within the meaning of art. 644, first paragraph, of the Criminal Code (wilfully resisting or attacking, with violence or threats, a person with a public function acting in execution of the law, an order of public authority or a court decision) instead of art. 269 of the former Code (art. 194, 2°, of the Act of 30 March 2026); the archived Justel consolidation still shows 'artikel 269'.","evidenceIds":["e9","e10","e11","e14"]}],"quantities":[{"text":"Fine of at most EUR 120,000 (level-1 penalty, by derogation from arts. 36 and 38 of the Criminal Code).","evidenceIds":["e1"]},{"text":"The maximum of the fine is a nominal amount: under art. 1 of the Act of 5 March 1952, in its wording in force from 1 September 2026, criminal fines pronounced under the Criminal Code and special laws are increased by 2.5 'opdecimes'; according to the explanatory memorandum of the amending bill (parliamentary document, not law) this multiplies the amounts by 1.25.","evidenceIds":["e31","e32","e33","e34"]}],"limitations":["Research package rq-4e1bd6971fdfd5ff6168c979a0d5a72a (p-d69a791731925672e87d4297).","Archived Justel consolidated text of the Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (privacy-act-2018, LEGISLATION; Justel header: published 5 September 2018, text updated to 2 April 2026). Regulation (EU) 2016/679 (GDPR), to which the article refers, was not read for this proposition. The extraction replaces some characters (degree and section signs, some accented letters) with placeholders, so some quotes stop or restart at them.","9 December 2026 readings carried over from lk-15b54cc4-97b4-4570-ace1-be833d1d4b97: arts. 36 and 38 of the Criminal Code of 29 February 2024 and art. 194 of the Act of 30 March 2026 were read. Art. 222 derogates from arts. 36 and 38 only for the maximum of the fine; that the Code's minimum of EUR 200 remains is a reading, not a quoted rule. Accessory penalties (art. 37 of the Code, and art. 225 of the Privacy Act as amended by art. 197 of the Act of 30 March 2026) are not set out. Multiplied by the memorandum's factor 1.25, the maximum of EUR 120,000 gives EUR 150,000 (arithmetic on a parliamentary document, not an amount stated in law). The memorandum gives 8 April 2026 as the Criminal Code's entry into force; the archived consolidated texts give 1 September 2026, the date used here.","Art. 228 (civil liability of the controller, processor or Belgian representative for fines imposed on its appointee or agent) is a separate rule, recorded in lk-24e86abd-861b-4ed4-b4f8-92a4a215a809. Art. 223 (heavier offences by title 1 controllers) and arts. 226 and 227 are other offences not covered here. Not legal advice; whether a particular Flie feature meets the GDPR and this Act is for the company as controller and its advisor to assess.","LR5 improvement 2026-12-16: split from the compound record lk-15b54cc4-97b4-4570-ace1-be833d1d4b97, which two blind Opus initial reviews (run-lr5-opus-w7-a650-a and -b, package lp-a6502b1843bbdf9046e4a1be) found bundled the art. 228 civil-liability rule and the certification and monitoring-body offences with the art. 222 offences of controllers and processors. This record states art. 222, 1° to 8° (offences of controllers, processors and authorities in their own processing); points 9° to 14° (certification and monitoring bodies) are in lk-15f6b333-bee1-4568-90da-c9b0de998b24. Added from the archived texts: the art. 644 reference of point 8 (art. 194, 2°, of the Act of 30 March 2026, which the Justel consolidation does not yet show), the commencement rule of art. 260 of that Act, the temporal rule of art. 2 of the Criminal Code, the scope articles 2 and 4 of the Act with the art. 4, § 3 exception, and art. 229 on the two-month prosecution period. Quotations re-checked against the archived text. Whether the protocol of art. 229, § 1 exists was not checked.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-15b54cc4-97b4-4570-ace1-be833d1d4b97","evidenceIds":["e1"],"note":"Atomic successor: art. 222, 1° to 8° (offences of controllers, processors and competent authorities) with the level-1 penalty."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e30","e12","e32"],"note":"The penalty levels in this record follow the new Criminal Code and the surcharges amended with it, both in force on 1 September 2026 (introductory Act to Book I, as amended). The underlying duties and offences are older. Earlier facts were punished under earlier penalty rules, which this date does not cover."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ba0a34bc-97a1-48f7-ad5d-bd4229fdf3dc

- inputSha256: `f4670558da588abbed72bb1c424fbc01f38a72298592ed073afbb0b21e6f0582`
- dependencyDigests: `{}`
- passages: privacy-act-2018/p-d2c972e0482301244bdbdc26 (context), privacy-act-2018/p-119221a0f12afff665899838 (cited), privacy-act-2018/p-efb5e7fc6e2442d4d3738393 (context), privacy-act-2018/p-26c77fde279d2bb96bd05669 (context), privacy-act-2018/p-1ade23382b809d9b262fbb35 (cited), privacy-act-2018/p-264ffe75aaa351d621def37b (context), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), privacy-act-2018/p-b3881941a63e92065c607bb6 (cited), privacy-act-2018/p-b904f9a5f8332dbb9aac4477 (context), privacy-act-2018/p-f73dce51b5e949546d38e9d3 (context), privacy-act-2018/p-21289a5bc73c89b6f3c174b0 (cited), privacy-act-2018/p-63bb77713923fcf94ea31bbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba0a34bc-97a1-48f7-ad5d-bd4229fdf3dc","kind":"reference","title":"The art. 209 cessation claim may be brought, at the claimant's choice, before the president of the court of first instance of the claimant's domicile or residence where a claimant is the data subject, of a defendant's domicile, residence, seat or establishment, or of a place where the processing takes place; against a defendant without such a place in Belgium it is brought in Brussels (Privacy Act art. 211, § 2)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"privacy-act-2018","passageId":"p-119221a0f12afff665899838","quote":"In afwijking van artikel 624 van hetzelfde Wetboek kan de vordering naar keuze van de eiser worden gebracht voor de voorzitter van de rechtbank van eerste aanleg van :"},{"id":"e2","sourceId":"privacy-act-2018","passageId":"p-119221a0f12afff665899838","quote":"de woonplaats of verblijfplaats van de eiser, indien de eiser of minstens"},{"id":"e3","sourceId":"privacy-act-2018","passageId":"p-119221a0f12afff665899838","quote":"de woonplaats, verblijfplaats, zetel of plaats van vestiging van de verweerders of"},{"id":"e4","sourceId":"privacy-act-2018","passageId":"p-119221a0f12afff665899838","quote":"waar een deel of het geheel van de verwerking gebeurt."},{"id":"e5","sourceId":"privacy-act-2018","passageId":"p-119221a0f12afff665899838","quote":"Indien de verweerder geen woonplaats, verblijfplaats, zetel of plaats van vestiging in Belgi"},{"id":"e6","sourceId":"privacy-act-2018","passageId":"p-119221a0f12afff665899838","quote":"heeft, wordt de vordering gebracht voor de voorzitter van de rechtbank van eerste aanleg te Brussel."},{"id":"e7","sourceId":"privacy-act-2018","passageId":"p-119221a0f12afff665899838","quote":"De vordering tot staking wordt ingediend bij verzoekschrift op tegenspraak, overeenkomstig de artikelen 1034ter tot 1034sexies van het Gerechtelijk Wetboek."},{"id":"e8","sourceId":"privacy-act-2018","passageId":"p-1ade23382b809d9b262fbb35","quote":"Onverminderd artikel 210 houden de bepalingen van dit hoofdstuk geen beperking in van de bevoegdheid van de rechtbank van eerste aanleg en van de voorzitter van de rechtbank van eerste aanleg zetelend in kort geding."},{"id":"e9","sourceId":"privacy-act-2018","passageId":"p-b3881941a63e92065c607bb6","quote":"Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e10","sourceId":"privacy-act-2018","passageId":"p-21289a5bc73c89b6f3c174b0","quote":"Publicatie: 5 september 2018"}],"actor":{"text":"The claimant in a cessation claim under art. 209 (the data subject or the competent supervisory authority).","evidenceIds":["e1"]},"action":{"text":"Brings the claim, by way of derogation from art. 624 of the Judicial Code and at the claimant's choice, before the president of the court of first instance of: (1) the claimant's domicile or residence, if the claimant or at least one of the claimants is the data subject; (2) the domicile, residence, seat or place of establishment of the defendants or one of them; or (3) the place, or one of the places, where part or all of the processing is carried out.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The claim is brought by adversarial petition under arts. 1034ter to 1034sexies of the Judicial Code (art. 211, § 1); without prejudice to art. 210, the chapter does not limit the jurisdiction of the court of first instance or of its president sitting in summary proceedings (art. 219).","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"If the defendant has no domicile, residence, seat or place of establishment in Belgium, the claim is brought before the president of the court of first instance of Brussels.","evidenceIds":["e5","e6"]}],"timing":[{"text":"The Act entered into force on the day of its publication in the Belgian Official Gazette, 5 September 2018 (art. 281, first paragraph; publication date from the Justel header). The transitional articles 282 to 286 contain no rule for this chapter.","evidenceIds":["e9","e10"]}],"limitations":["Research package rq-aedf5414a3c32a111bec324c59ad8f66 (p-119221a0f12afff665899838); arts. 219 and 281 and the Justel header are cited as context.","Archived Justel consolidated text of the Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (privacy-act-2018, LEGISLATION; Justel header: published 5 September 2018, text updated to 2 April 2026); no amendment markers on the quoted articles. Justel consolidations are reading aids; the Belgian Official Gazette and amendments after 2 April 2026 were not checked. The extraction replaces some characters with placeholders, so quotes stop before them.","Scope: art. 211, § 2 governs the territorial venue of the cessation claim of Title 5, Chapter I (arts. 209 to 219); without prejudice to art. 210, the chapter does not limit the jurisdiction of the court of first instance or of its president in summary proceedings (art. 219, e8). The cessation action itself, international jurisdiction (art. 212) and damages (art. 216) are separate successor records. Art. 624 of the Judicial Code and arts. 1034ter to 1034sexies (archived) were not analysed.","LR5 improvement 2026-12-16: split from the compound record lk-45558677-c84c-4ddf-9115-aaef14e587c9, which the blind Opus initial reviews of package lp-3adbfc5d3695983aaa7c467a (run-lr5-opus-w8-3adb-a and -b) found joined art. 209, art. 211, art. 212 and art. 216 of the Privacy Act; this record states the territorial venue rule of art. 211, § 2, including the Brussels rule for defendants without a Belgian domicile, residence, seat or establishment, which the original did not state. Quotations re-checked against the archived text; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-45558677-c84c-4ddf-9115-aaef14e587c9","evidenceIds":["e4"],"note":"Atomic successor of the compound original: venue of the cessation claim (art. 211, § 2), from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-09-05","evidenceIds":["e9","e10"],"note":"Article 281 of the Privacy Act of 30 July 2018 puts the Act into force on the day of its publication, 5 September 2018. The archived articles relied on carry no later amendment note for the rule stated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e550afa5-7e37-4ec5-af33-cbb38dd7b43a

- inputSha256: `32dca51a366787e042e03f89d3a844e322b71b28606fce6ada9de8a8b297f2e4`
- dependencyDigests: `{}`
- passages: privacy-act-2018/p-119221a0f12afff665899838 (context), privacy-act-2018/p-efb5e7fc6e2442d4d3738393 (cited), privacy-act-2018/p-946d5579f143bca8c09c0b9a (context), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), privacy-act-2018/p-b3881941a63e92065c607bb6 (cited), privacy-act-2018/p-b904f9a5f8332dbb9aac4477 (context), privacy-act-2018/p-f73dce51b5e949546d38e9d3 (context), privacy-act-2018/p-21289a5bc73c89b6f3c174b0 (cited), privacy-act-2018/p-63bb77713923fcf94ea31bbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e550afa5-7e37-4ec5-af33-cbb38dd7b43a","kind":"reference","title":"Subject to contrary treaty or EU-law provisions and without prejudice to the Code of Private International Law, Belgian courts have international jurisdiction for art. 209 cessation claims against a controller or processor established in Belgium, for processing in the context of that establishment, and against one not established in Belgium for processing affecting or targeting data subjects in Belgium (Privacy Act art. 212)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"privacy-act-2018","passageId":"p-efb5e7fc6e2442d4d3738393","quote":"Behoudens de toepassing van andersluidende bepalingen in internationale verdragen die in Belgi"},{"id":"e2","sourceId":"privacy-act-2018","passageId":"p-efb5e7fc6e2442d4d3738393","quote":"of in het recht van de Europese Unie, en onverminderd hun internationale rechtsmacht op grond van de bepalingen van het Wetboek van internationaal privaatrecht, hebben de Belgische hoven en rechtbanken in elk geval internationale rechtsmacht voor de in artikel 209 van deze wet bedoelde vorderingen tegen :"},{"id":"e3","sourceId":"privacy-act-2018","passageId":"p-efb5e7fc6e2442d4d3738393","quote":"een verwerkingsverantwoordelijke of een verwerker die op Belgisch grondgebied gevestigd is of een vestiging heeft, wat betreft de verwerking van persoonsgegevens in het kader van de activiteiten van die vestiging, ongeacht de plaats waar de verwerking plaatsvindt;"},{"id":"e4","sourceId":"privacy-act-2018","passageId":"p-efb5e7fc6e2442d4d3738393","quote":"een verwerkingsverantwoordelijke of verwerker die niet op Belgisch grondgebied gevestigd is of een vestiging heeft, wat betreft verwerkingen die gevolgen hebben voor of geheel of gedeeltelijk gericht zijn op betrokkenen die zich op het Belgisch grondgebied bevinden."},{"id":"e5","sourceId":"privacy-act-2018","passageId":"p-b3881941a63e92065c607bb6","quote":"Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e6","sourceId":"privacy-act-2018","passageId":"p-21289a5bc73c89b6f3c174b0","quote":"Publicatie: 5 september 2018"}],"actor":{"text":"Belgian courts and tribunals, for the cessation claims of art. 209.","evidenceIds":["e2"]},"action":{"text":"Have international jurisdiction in any case for art. 209 claims against (1) a controller or processor established, or having an establishment, on Belgian territory, for processing in the context of the activities of that establishment, wherever the processing takes place; and (2) a controller or processor not established and without an establishment on Belgian territory, for processing that affects, or is wholly or partly directed at, data subjects on Belgian territory.","evidenceIds":["e2","e3","e4"]},"exceptions":[{"text":"The rule applies subject to contrary provisions of international treaties in force in Belgium or of European Union law, and without prejudice to the international jurisdiction Belgian courts have under the Code of Private International Law.","evidenceIds":["e1","e2"]}],"timing":[{"text":"The Act entered into force on the day of its publication in the Belgian Official Gazette, 5 September 2018 (art. 281, first paragraph; publication date from the Justel header). The transitional articles 282 to 286 contain no rule for this chapter.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-aedf5414a3c32a111bec324c59ad8f66 (p-efb5e7fc6e2442d4d3738393); art. 281 and the Justel header are cited as context.","Archived Justel consolidated text of the Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (privacy-act-2018, LEGISLATION; Justel header: published 5 September 2018, text updated to 2 April 2026); no amendment markers on the quoted articles. Justel consolidations are reading aids; the Belgian Official Gazette and amendments after 2 April 2026 were not checked. The extraction replaces some characters with placeholders, so quotes stop before them.","Scope: art. 212 concerns only the cessation claims of art. 209 (Title 5, Chapter I). Which treaty or EU-law provisions take precedence (for example art. 79(2) GDPR or Regulation (EU) No 1215/2012) and the Code of Private International Law were not analysed; this record does not say which court has jurisdiction where such a provision applies. Venue within Belgium is in the art. 211, § 2 successor.","LR5 improvement 2026-12-16: split from the compound record lk-45558677-c84c-4ddf-9115-aaef14e587c9, which the blind Opus initial reviews of package lp-3adbfc5d3695983aaa7c467a (run-lr5-opus-w8-3adb-a and -b) found joined art. 209, art. 211, art. 212 and art. 216 of the Privacy Act; this record states the international jurisdiction rule of art. 212, now with its saving clause for treaties, EU law and the Code of Private International Law and with case 2°, which the original omitted. Quotations re-checked against the archived text; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-45558677-c84c-4ddf-9115-aaef14e587c9","evidenceIds":["e3"],"note":"Atomic successor of the compound original: international jurisdiction for the cessation claim (art. 212), from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-09-05","evidenceIds":["e5","e6"],"note":"Article 281 of the Privacy Act of 30 July 2018 puts the Act into force on the day of its publication, 5 September 2018. The archived articles relied on carry no later amendment note for the rule stated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9

- inputSha256: `b1c60721e54255e11587b37024f60556478f01f0c5ca27362e039dcb6e23b584`
- dependencyDigests: `{}`
- passages: privacy-act-2018/p-ac4c231445f15ebd50f2bbd8 (context), privacy-act-2018/p-456c2508f3baa14cee73b860 (cited), privacy-act-2018/p-75e7efc2c2d3fd690d8bd905 (context), criminal-code-book-1-introduction-act-2024-02-29/p-09eba1770ed4e4740768fcb3 (context), criminal-code-book-1-introduction-act-2024-02-29/p-7ea4c9161d0067fdb1c1ef8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-e5cdd8b34dc2904f7a1e8667 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-09892c27c0214f81e12315f4 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-528951bb091f0dbc9c5cedba (cited), criminal-code-book-1-introduction-act-2024-02-29/p-257c8a997bf1e58b58c4c415 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-91ad39c1d294233194014d48 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-9d746fe6e43b8df523924aa7 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-bffcaf36198fe7c221bda10d (context), criminal-code-harmonisation-act-ii-2026-03-30/p-67905d0da3e2bca2d1084cc4 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-ccc9f967423799130eb7a666 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), chamber-doc-56-1373-001-social-penal-code-bill/p-dc91535363a859ccc5657335 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-12fe0c0cad775cd933962218 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-cf1ed301404a73ca32a7f939 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9","kind":"prohibition","title":"Anyone who uses force, violence, threats, gifts or promises to make a person consent to processing of their data is criminally punishable (level 1, fine up to EUR 160,000) (Privacy Act art. 227, 3°)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"privacy-act-2018","passageId":"p-456c2508f3baa14cee73b860","quote":"straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 160.000 euro bedraagt"},{"id":"e2","sourceId":"privacy-act-2018","passageId":"p-456c2508f3baa14cee73b860","quote":"hij die, om een persoon te dwingen hem zijn instemming te geven met de verwerking van de hem betreffende persoonsgegevens, jegens die persoon gebruik maakt van feitelijkheden, geweld, bedreigingen, giften of beloften;"},{"id":"e3","sourceId":"privacy-act-2018","passageId":"p-456c2508f3baa14cee73b860","quote":"(1)<W 2026-03-30/01, art. 199, 009; Inwerkingtreding : 01-09-2026>"},{"id":"e4","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-7ea4c9161d0067fdb1c1ef8e","quote":"Afdeling 3. Op natuurlijke personen toepasselijke straffen"},{"id":"e5","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e5cdd8b34dc2904f7a1e8667","quote":"De straf van niveau 1 bestaat uit een van de volgende straffen:"},{"id":"e6","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e5cdd8b34dc2904f7a1e8667","quote":"de geldboete van 200 euro tot ten hoogste 20.000 euro;"},{"id":"e7","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e5cdd8b34dc2904f7a1e8667","quote":"de werkstraf van twintig uur tot ten hoogste honderdtwintig uur;"},{"id":"e8","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e5cdd8b34dc2904f7a1e8667","quote":"de probatiestraf van zes maanden tot ten hoogste twaalf maanden;"},{"id":"e9","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e5cdd8b34dc2904f7a1e8667","quote":"de verbeurdverklaring, met inbegrip van de verruimde verbeurdverklaring;"},{"id":"e10","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-09892c27c0214f81e12315f4","quote":"de geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel;"},{"id":"e11","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-09892c27c0214f81e12315f4","quote":"de veroordeling bij schuldigverklaring."},{"id":"e12","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-528951bb091f0dbc9c5cedba","quote":"Afdeling 4. Op rechtspersonen toepasselijke straffen"},{"id":"e13","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-257c8a997bf1e58b58c4c415","quote":"De straf van niveau 1 bestaat uit een van de volgende straffen:"},{"id":"e14","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-257c8a997bf1e58b58c4c415","quote":"de dienstverleningsstraf ten gunste van de gemeenschap, geraamd op een bedrag van 200 euro tot ten hoogste 20.000 euro;"},{"id":"e15","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-257c8a997bf1e58b58c4c415","quote":"het verbod om een activiteit die deel uitmaakt van het voorwerp uit te oefenen voor een periode van een jaar tot ten hoogste tien jaar;"},{"id":"e16","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-91ad39c1d294233194014d48","quote":"de sluiting van de inrichting;"},{"id":"e17","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-67905d0da3e2bca2d1084cc4","quote":"worden de woorden \"geldboete van honderd euro tot twintigduizend euro\" vervangen door de woorden \"straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 160.000 euro bedraagt\""},{"id":"e18","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e19","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e20","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>"},{"id":"e21","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"reglementen verhoogd met 2,5 opdecimes, zonder dat"},{"id":"e22","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"ficiënt van 2,5, waardoor de bedragen met 1,25 worden"}],"actor":{"text":"Any person.","evidenceIds":["e2"]},"action":{"text":"Does not use assault, violence, threats, gifts or promises against a person to force them to consent to the processing of their personal data.","evidenceIds":["e2"]},"conditions":[{"text":"For a natural person, a level-1 penalty under art. 36 of the Criminal Code of 29 February 2024 is one of: a fine (EUR 200 to 20,000 in the Code; here at most EUR 160,000 by derogation), a work penalty of 20 to 120 hours, a probation penalty of six to twelve months, confiscation including extended confiscation, a pecuniary penalty set on the expected or obtained benefit, or a conviction by declaration of guilt.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11"]},{"text":"For a legal person, a level-1 penalty under art. 38 of that Code is one of: a fine (same derogation), a community-service penalty valued at EUR 200 to 20,000, a probation penalty of six to twelve months, a ban of one to ten years on an activity that is part of its purpose, confiscation, a pecuniary penalty set on the benefit, closure of the establishment, or a conviction by declaration of guilt.","evidenceIds":["e12","e13","e14","e15","e16"]}],"timing":[{"text":"Penalty wording in force since 1 September 2026.","evidenceIds":["e3"]},{"text":"Until 31 August 2026 the introductory sentence of art. 227 set a fine of EUR 100 to 20,000; art. 199 of the Act of 30 March 2026 replaced those words by the level-1 penalty. The Act of 29 February 2024 introducing Book I of the Criminal Code enters into force on 1 September 2026.","evidenceIds":["e17","e18"]}],"quantities":[{"text":"Level-1 penalty, fine of at most EUR 160,000.","evidenceIds":["e1"]},{"text":"The maximum of the fine is a nominal amount: under art. 1 of the Act of 5 March 1952, in its wording in force from 1 September 2026, criminal fines pronounced under the Criminal Code and special laws are increased by 2.5 'opdecimes'; according to the explanatory memorandum of the amending bill (parliamentary document, not law) this multiplies the amounts by 1.25.","evidenceIds":["e19","e20","e21","e22"]}],"limitations":["Research package rq-4e1bd6971fdfd5ff6168c979a0d5a72a (p-456c2508f3baa14cee73b860).","Archived Justel consolidated text of the Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (privacy-act-2018, LEGISLATION; Justel header: published 5 September 2018, text updated to 2 April 2026). Regulation (EU) 2016/679 (GDPR), to which the Act refers, was not read for this proposition. The extraction replaces some characters with placeholders.","The other points of art. 227 concern titles 2 and 3 (police, intelligence and similar authorities) and were not proposed. For Flie: consent of a worker to an optional feature (for example a photo or location option) must not be obtained by promises or threats; Flie keeps such features off by default and should not tie them to benefits. Not legal advice. Whether a particular Flie feature meets the GDPR and this Act is for the company as controller and its advisor to assess.","9 December 2026, archived texts: arts. 36 and 38 of the Criminal Code of 29 February 2024 (criminal-code-book-1-introduction-act-2024-02-29) and art. 199 of the Act of 30 March 2026 (criminal-code-harmonisation-act-ii-2026-03-30) were read; what a level-1 penalty contains and the earlier fine range are now in the claims. Art. 227 derogates from arts. 36 and 38 only for the maximum of the fine; that the Code's minimum of EUR 200 remains is Fable's reading, not a quoted rule. The earlier range of EUR 100 to 20,000 was a nominal amount to which the surcharges of the Act of 5 March 1952 applied (not set out here); the new maximum is eight times the old one, an arithmetical observation only.","9 December 2026, later saved texts: the Act of 5 March 1952 on criminal surcharges (criminal-surcharges-act-1952-03-05) and the bill behind its amendment by the Act of 16 March 2026, with explanatory memorandum (chamber-doc-56-1373-001-social-penal-code-bill, parliamentary document, not law), were read. The earlier limitation mentioned surcharges only for the old fine range; they also apply to the new level-1 fine. Multiplied by 1.25, the maximum of EUR 160,000 gives EUR 200,000 (Fable's arithmetic on the memorandum's factor, not an amount stated in a saved text). The memorandum gives 8 April 2026 as the Criminal Code's entry into force; the saved consolidated texts give 1 September 2026, the date used here.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e18","e3"],"note":"The penalty levels in this record follow the new Criminal Code and the surcharges amended with it, both in force on 1 September 2026 (introductory Act to Book I, as amended). The underlying duties and offences are older. Earlier facts were punished under earlier penalty rules, which this date does not cover."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fda0a9ac-fc50-4710-bcd8-fb5612f637be

- inputSha256: `46c31a08f14d77169cede6229fcfedca4c8e6b15d93cbee1b3a77cff713387c1`
- dependencyDigests: `{}`
- passages: privacy-act-2018/p-810a48d443817788bdf19ef1 (context), privacy-act-2018/p-809b7e24d1a3a92695dfe2f3 (cited), privacy-act-2018/p-26c77fde279d2bb96bd05669 (context), gdpr-2016-679/p-b92227810ee17702c9d9d9c9 (context), gdpr-2016-679/p-974ddbe718a738e1aba65024 (cited), gdpr-2016-679/p-831e9a3e36574444e45b880f (context), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), privacy-act-2018/p-b3881941a63e92065c607bb6 (cited), privacy-act-2018/p-b904f9a5f8332dbb9aac4477 (context), privacy-act-2018/p-f73dce51b5e949546d38e9d3 (context), privacy-act-2018/p-21289a5bc73c89b6f3c174b0 (cited), privacy-act-2018/p-63bb77713923fcf94ea31bbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fda0a9ac-fc50-4710-bcd8-fb5612f637be","kind":"obligation","title":"Court may order the controller, processor or recipient to notify third parties of the restriction, rectification or erasure of inaccurate data, or of data communicated after the permitted retention period (Privacy Act art. 217)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"privacy-act-2018","passageId":"p-809b7e24d1a3a92695dfe2f3","quote":"Indien onjuiste, onvolledige of niet ter zake dienende persoonsgegevens of persoonsgegevens waarvan de bewaring verboden is, aan derden zijn medegedeeld"},{"id":"e2","sourceId":"privacy-act-2018","passageId":"p-809b7e24d1a3a92695dfe2f3","quote":"of indien een mededeling van persoonsgegevens heeft plaatsgehad na verloop van de tijd waarin de bewaring van die persoonsgegevens toegelaten is"},{"id":"e3","sourceId":"privacy-act-2018","passageId":"p-809b7e24d1a3a92695dfe2f3","quote":"kan de voorzitter van de rechtbank van eerste aanleg gelasten dat de verwerkingsverantwoordelijke, de verwerker, de ontvanger of hun gedelegeerde aan die derden kennis geeft van de beperking van de verwerking of de rectificatie of verwijdering van die persoonsgegevens."},{"id":"e4","sourceId":"gdpr-2016-679","passageId":"p-974ddbe718a738e1aba65024","quote":"De verwerkingsverantwoordelijke stelt iedere ontvanger aan wie persoonsgegevens zijn verstrekt, in kennis van elke rectificatie of wissing van persoonsgegevens of beperking van de verwerking overeenkomstig artikel 16, artikel 17, lid 1, en artikel 18, tenzij dit onmogelijk blijkt of onevenredig veel inspanning vergt."},{"id":"e5","sourceId":"gdpr-2016-679","passageId":"p-974ddbe718a738e1aba65024","quote":"De verwerkingsverantwoordelijke verstrekt de betrokkene informatie over deze ontvangers indien de betrokkene hierom verzoekt."},{"id":"e6","sourceId":"privacy-act-2018","passageId":"p-b3881941a63e92065c607bb6","quote":"Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e7","sourceId":"privacy-act-2018","passageId":"p-21289a5bc73c89b6f3c174b0","quote":"Publicatie: 5 september 2018"}],"actor":{"text":"The controller, the processor, the recipient or their delegate, when so ordered by the president of the court of first instance.","evidenceIds":["e3"]},"action":{"text":"Notifies the third parties to whom the data were communicated of the restriction of processing or the rectification or erasure of the data.","evidenceIds":["e3"]},"conditions":[{"text":"Applies where inaccurate, incomplete, irrelevant or prohibited data were communicated to third parties, or data were communicated after their permitted retention period.","evidenceIds":["e1","e2"]},{"text":"Apart from a court order, art. 19 GDPR places a standing duty on the controller: it notifies every recipient to whom the data were disclosed of each rectification, erasure or restriction, unless this proves impossible or involves disproportionate effort, and tells the data subject who those recipients are on request.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-4e1bd6971fdfd5ff6168c979a0d5a72a (p-809b7e24d1a3a92695dfe2f3).","Archived Justel consolidated text of the Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (privacy-act-2018, LEGISLATION; Justel header: published 5 September 2018, text updated to 2 April 2026). Regulation (EU) 2016/679 (GDPR), to which the Act refers, was not read for this proposition. The extraction replaces some characters with placeholders.","9 December 2026 follow-up: art. 19 GDPR (gdpr-2016-679) was read and is quoted. Art. 217 of the Privacy Act is a court-ordered measure, but the controller already has a standing duty under art. 19 GDPR to notify recipients of a rectification, erasure or restriction. For Flie: exports (payroll files, official-attendance submissions) are communications to recipients; a company that corrects or erases a worker's data needs to know what was sent to whom, which Flie's audit trail shows. Not legal advice. Whether a particular Flie feature meets the GDPR and this Act is for the company as controller and its advisor to assess.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-09-05","evidenceIds":["e6","e7"],"note":"Article 281 of the Privacy Act of 30 July 2018 puts the Act into force on the day of its publication, 5 September 2018. The archived articles relied on carry no later amendment note for the rule stated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3e12e1d5-c317-4b7a-947e-4b0028a466cf

- inputSha256: `514499bd5e73915bd7d78b2d8dc39cdfd941d78c0a11119839f36d602ad1c6f2`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-595fd861f69752e3d9d379a7 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (cited), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (context), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), public-procurement-act-2016/p-c85f2ca518b5a09cc1c9bde1 (context), public-procurement-act-2016/p-819d1f9927a5340aa9690d55 (cited), public-procurement-act-2016/p-c37cdd54468b1e4582cfce44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e12e1d5-c317-4b7a-947e-4b0028a466cf","kind":"prohibition","title":"Non-derogable provisions and payment-term protection in public contracts (royal decree of 14 January 2013, art. 9): the contract documents may not derogate from chapter 1 and listed articles (including subcontractor data, chain limits, modification clauses, late-interest and recognition of subcontractors); the payment processing terms of arts. 95 §§ 3-4, 127 and 160 may only be extended if the documents expressly provide it, it is objectively justified, it never exceeds sixty days and it is not grossly unfair; clauses excluding late-payment interest are grossly unfair and those excluding recovery costs presumed so; derogations from listed articles must be expressly motivated in the specifications or are deemed unwritten; whatever the estimated amount, art. 9 §§ 2 and 3 and art. 69 do not apply to contracts awarded by public undertakings within the special-sectors title of the Act of 17 June 2016 or title 2 of the defence and security act (art. 6 § 4)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"mag niet worden afgeweken van de bepalingen van :"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"de artikelen 12/1, 12/3, 37 tot 38/6, 38/19, 62, 62/1, 67, 69 en 78/1;"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"Elke andersluidende bepaling wordt voor niet geschreven gehouden."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"de opdrachtdocumenten voorzien uitdrukkelijk in een langere behandelingstermijn;"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"de behandelingstermijn is in geen geval langer dan zestig dagen;"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"worden als kennelijk onbillijk beschouwd, contractuele bedingen en praktijken die de betaling van intrest voor betalingsachterstand uitsluiten;"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"worden als vermoedelijk kennelijk onbillijk beschouwd, contractuele bedingen en praktijken die een vergoeding van invorderingskosten uitsluiten."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"dat nodig is om het antwoord van de opdrachtnemer te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"worden echter wel uitdrukkelijk gemotiveerd in het bestek. Indien deze motivering ontbreekt, wordt de afwijking voor niet geschreven gehouden."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"deze afwijking is objectief gerechtvaardigd op grond van de bijzondere aard of eigenschappen van de opdracht;"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"deze verlenging behelst jegens de opdrachtnemer geen kennelijke onbillijkheid als bedoeld in paragraaf 3."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-5c2d4a798845aba6825096cd","quote":"een afzonderlijke verificatietermijn van maximaal dertig dagen en een afzonderlijke betalingstermijn van zestig dagen"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Deze sanctionering geldt niet in onderstaande gevallen :"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"in geval van een door de partijen ondertekende overeenkomst;"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(5)<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Van de artikelen 38/7, 38/9, "},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"kan echter afgeweken worden in behoorlijk verantwoorde gevallen zonder dat het noodzakelijk karakter van de afwijking moet worden aangetoond."},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken en, in voorkomend geval, op elke dienstverlening in dat verband."},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Voor deze opdrachten mag afgeweken worden van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3, mits naleving van het vierde lid."},{"id":"e21","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"Ongeacht het geraamde opdrachtbedrag zijn op de opdrachten geplaatst door de overheidsbedrijven en die ressorteren onder het toepassingsgebied van titel 3 van de wet en van titel 2 van de wet defensie en veiligheid, de artikelen 9, "},{"id":"e22","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":" 2 en 3, 69, 95, 127 en 160 van dit besluit niet toepasselijk."},{"id":"e23","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e24","sourceId":"public-procurement-act-2016","passageId":"p-819d1f9927a5340aa9690d55","quote":"TITEL 3. - Overheidsopdrachten in de speciale sectoren"}],"actor":{"text":"Contracting authorities drafting contract documents for public contracts.","evidenceIds":["e1"]},"action":{"text":"Not derogate from the listed mandatory provisions; extend payment processing terms only within the art. 9 § 2 limits; motivate listed derogations expressly in the specifications.","evidenceIds":["e1","e2","e3","e4","e5","e9","e10"]},"conditions":[{"text":"Longer processing term only when expressly provided, objectively justified, not longer than sixty days and not grossly unfair.","evidenceIds":["e4","e5","e11","e12"]},{"text":"Clauses or practices excluding late-payment interest are deemed grossly unfair (and unwritten); those excluding recovery costs are presumed grossly unfair.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"For healthcare providers a separate verification term of up to thirty days plus a sixty-day payment term may apply (art. 9 § 3/1); in that regime the payment term is suspended while the authority awaits the contractor's answer on its social or tax debts under joint-liability rules.","evidenceIds":["e13","e8"]},{"text":"An unmotivated derogation from the listed articles is not deemed unwritten where the parties signed an agreement (art. 9 § 4, second paragraph, 1°).","evidenceIds":["e14","e15"]},{"text":"Arts. 38/7, 38/9, §§ 1 to 3 and 38/10, §§ 1 to 3 may be derogated from in duly justified cases without showing that the derogation is necessary (art. 9, § 4, first paragraph, second sentence); derogations from arts. 38/9 and 38/10, §§ 1 to 3 must still be expressly motivated in the specifications.","evidenceIds":["e17","e18","e9"]},{"text":"The first and second paragraphs of art. 9, § 4 (necessity of the derogation and express motivation, with its sanction) do not apply to contracts covering financing, design and execution of works together (and any related services); for those contracts the other mandatory provisions than those of §§ 2 and 3 may be derogated from, provided the list of derogations is stated at the front of the specifications.","evidenceIds":["e19","e20"]},{"text":"Whatever the estimated contract amount, art. 9, §§ 2 and 3 (payment processing terms and grossly unfair clauses) and art. 69 (as well as arts. 95, 127 and 160) do not apply to contracts awarded by public undertakings ('overheidsbedrijven') that fall within title 3 of the Act of 17 June 2016 (public contracts in the special sectors) or title 2 of the defence and security act of 13 August 2011 (art. 6, § 4, as replaced by the royal decree of 22 June 2017 with effect from 30 June 2017).","evidenceIds":["e21","e22","e23","e24"]}],"timing":[{"text":"Art. 9 §§ 2, 3 and 3/1 read as replaced by the royal decree of 12 August 2024 with effect from 1 January 2025.","evidenceIds":["e16"]}],"quantities":[{"text":"Maximum processing term sixty days.","evidenceIds":["e5"]}],"limitations":["Research package(s) of P1-074 (procurement-execution-rules-2013). Cited passages: p-5c2d4a798845aba6825096cd, p-35bfbb6cc2a21ad20599fa07.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Art. 9 § 3/1 (authorities providing healthcare, only for contracts tied to that activity) is summarised only; the quoted suspension for joint-liability enquiries belongs to that regime. The archived text marks §§ 2, 3 and 3/1 as replaced with effect from 1 January 2025 (annotation 5); the wording before that date is not stated here.","For Flie: Flie does not manage public tenders; this rule matters only where a company performs a public contract and keeps its own records in Flie. Flie stores no contract terms as rules and never claims a contract obligation is met.","Art. 9 § 1 applies 'as far as they are applicable' under arts. 5, 6 §§ 1 to 3 and 7; its 3° (arts. 38/8, 38/9 § 4, 38/10 § 4, 38/11 to 38/18) is not in the title's examples and does not apply to contracts covering financing, design and execution of works together. The list of derogations must be stated at the front of the specifications for all contracts (art. 9 § 4, last paragraph).","LR5 improvement 2026-12-11: after review A of lp-cd067dce60502866e1be7bf7 (Opus p106-a, MINOR EXCEPTIONS), the lighter derogation regime for arts. 38/7, 38/9 and 38/10 and the carve-out of art. 9, § 4, first and second paragraphs for financing-design-execution contracts were added as exceptions with quotes from passage p-35bfbb6cc2a21ad20599fa07; the title's motivation rule does not apply to those contracts.","LR5 improvement 2026-12-11: after review B of lp-ed403b57026f1b55e15cc9a8 (Opus r86-b, MAJOR EXCEPTIONS), the exclusion of art. 9, §§ 2 and 3 and art. 69 for contracts awarded by public undertakings in the special sectors (art. 6, § 4) was added as an exception and in the title, quoted from passage p-f883e0991051e43ee029f500 (the review cited the art. 5-8 heading passage p-7ea2ecf8fad23781f3bb049c); title 3 of the Act of 17 June 2016 is quoted from its heading (p-819d1f9927a5340aa9690d55). Which contracting entities are 'overheidsbedrijven' (art. 2 of the Act) was not assessed here.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e16"],"note":"The quoted wording of the royal decree of 14 January 2013 on the execution of public contracts is in force from 1 January 2025 (royal decree of 12 August 2024, art. 3). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f

- inputSha256: `73aa7685437db558e425f7e016ab58e4b004e0bb4586da69c6769a6f5784bf88`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-5e6464ec498059f16dc1e739 (context), procurement-execution-rules-2013/p-53eb6b234052217936e49e2a (cited), procurement-execution-rules-2013/p-34e0145a00c17725cb55a2f9 (context), procurement-execution-rules-2013/p-ff7b03ef762392d0bfadf8bd (context), procurement-execution-rules-2013/p-bf355b96ce2626d94c21c835 (cited), procurement-execution-rules-2013/p-8d82c9f6a3a69ce72bbd158e (context), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-d281bc665e87b0d940f4d2a4 (cited), civil-code-book-7-act-2026/p-2c26db7cc75caf9bf69ed9e2 (context), civil-code-book-7-act-2026/p-1477e804e70ba716e80208d2 (cited), civil-code-book-7-act-2026/p-4e0b07968594dcc79e269c00 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (context), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-5d7861071eca0259415835fd (context), civil-code-book-7-act-2026/p-70a9addc495eb6389eccae37 (cited), civil-code-book-7-act-2026/p-231f8eb57d4d9d76bf27b425 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f","kind":"obligation","title":"Royal decree of 14 January 2013 (general implementing rules for public contracts) art. 84 § 2: from provisional acceptance, and without prejudice to its duties during the guarantee period, the contractor of a public works contract is liable for the stability of the work and the proper execution of the works under old Civil Code arts. 1792 and 2270 (repealed from 1 September 2027 by the Act of 22 July 2026)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-53eb6b234052217936e49e2a","quote":"is de aannemer aansprakelijk voor de stevigheid van het bouwwerk en voor de goede uitvoering van de werken, overeenkomstig de artikelen 1792 en 2270 van het Burgerlijk Wetboek."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-bf355b96ce2626d94c21c835","quote":"Hetzelfde geldt wanneer de aannemer bij het verstrijken van de waarborgtermijn zijn verplichtingen overeenkomstig artikel 84, § 2, niet nakomt."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"De afwijkingen op de artikelen 10, 12, 13, 18, 25 tot 30, 38/9, §§ 1 tot 3, 38/10, §§ 1 tot 3, 44 tot 61, 66, 68, 70 tot 73, 78, 79 tot 81, 84, 86, 96, 121, 123, 151 en 154 worden echter wel uitdrukkelijk gemotiveerd in het bestek. Indien deze motivering ontbreekt, wordt de afwijking voor niet geschreven gehouden."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-d281bc665e87b0d940f4d2a4","quote":"de artikelen 1787 tot 1797;"},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-1477e804e70ba716e80208d2","quote":"artikel 2270;"},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-70a9addc495eb6389eccae37","quote":"De Koning is bevoegd om elke wettelijke bepaling te wijzigen om de verwijzing naar een bepaling van het oud Burgerlijk Wetboek te vervangen door de overeenkomstige bepalingen van het Burgerlijk Wetboek."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(4)<KB 2018-04-15/01, art. 7, 005; Inwerkingtreding : 28-04-2018>"}],"actor":{"text":"The contractor (aannemer) of a public works contract within the decree's scope.","evidenceIds":["e1","e3"]},"action":{"text":"Is liable, from provisional acceptance, for the stability of the work and the proper execution of the works, in accordance with old Civil Code arts. 1792 and 2270.","evidenceIds":["e1"]},"conditions":[{"text":"If at the end of the guarantee period the contractor does not meet its obligations under art. 84 § 2, the contracting authority may, after formal notice by report, carry out or have carried out the works for its account (art. 87 § 3, second sentence).","evidenceIds":["e2"]},{"text":"Derogation in the contract documents only in duly justified cases where the special requirements of the contract make it necessary, and expressly justified in the specifications, failing which it is deemed unwritten unless the contract is signed by the parties (art. 9 § 4).","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Applies only to public contracts within the decree's scope: contracts within titles 2 and 3 of the Public Procurement Act and title 2 of the Defence and Security Act (art. 5, first paragraph); not to contracts whose estimated amount does not reach EUR 30,000, without prejudice to art. 6 § 5 (contract documents may declare non-mandatory provisions applicable) (art. 5, second paragraph); not, whatever their amount, to the contracts listed in art. 6 § 1. Private works for private clients are outside it.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"From provisional acceptance. The referenced old Civil Code arts. 1792 and 2270 are repealed from 1 September 2027 (Act of 22 July 2026, arts. 45 and 50; art. 44 empowers the King to update references).","evidenceIds":["e1","e8","e9","e10","e11"]}],"limitations":["Civil Code references: the Act of 22 July 2026 repeals old Civil Code arts. 1787 to 1797 (thus art. 1792) and art. 2270 (art. 45, 48° and 82°) from its entry into force on the first day of the twelfth month after its publication (art. 50), i.e. 1 September 2027 given the publication on 23 September 2026 shown in its Justel header; its art. 49 keeps the previous rules for the future effects of earlier legal acts and facts and, unless the parties agree otherwise, for later acts and facts relating to an obligation arising from an earlier one; art. 44 empowers the King to replace references to the old Civil Code. The archived decree (text to 16 September 2024) still refers to arts. 1792 and 2270; no updating royal decree was found in the archive, and how the reference reads for contracts after 1 September 2027 is unknown.","The duration and content of the liability under arts. 1792 and 2270 are not restated here. Contract documents may derogate from this provision only in duly justified cases where the special requirements of the contract make it necessary (art. 9 § 4, first paragraph); the list of derogations is stated at the start of the specifications. The contract documents of a specific tender must be read for the rules that actually apply. Derogations from art. 84 must also be expressly justified in the specifications; without that justification the derogation is deemed unwritten, except in a contract signed by the parties (art. 9 § 4, third and fourth paragraphs).","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). Some quotes were cut short where an earlier extraction had decoded characters wrongly. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","For Flie: An accepted work order in Flie is an internal sign-off, not a statutory provisional or final acceptance; Flie must not label it as such. Weather days recorded in Flie are internal records.","LR5 improvement 2026-12-16: split from the compound record lk-e94a1114-409c-495b-a225-4cc82c50d931, which two blind Opus initial reviews (run-lr5-opus-w7-a55c-a and -b, package lp-a55c4221f12de617be2c7543) found combined arts. 64, 65 § 2 and 84 with different scopes, actors and triggers; this record states art. 84 § 2 (stability and proper-execution liability from provisional acceptance under old Civil Code arts. 1792 and 2270). Quotations re-checked against the archived text; the art. 5-6 scope, the art. 9 derogation rules and the 1 September 2027 Civil Code repeal are recorded. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from procurement-execution-rules-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e94a1114-409c-495b-a225-4cc82c50d931","evidenceIds":["e1"],"note":"Atomic successor: art. 84 § 2 (stability and proper-execution liability from provisional acceptance under old Civil Code arts. 1792 and 2270)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-28","evidenceIds":["e12"],"note":"Latest start among the parts: art. 9 § 4 of the royal decree of 14 January 2013 on the execution of public contracts stands in its current wording since 28 April 2018 (royal decree of 15 April 2018, art. 7), when a signed agreement became the only exception to its sanction. The other changes to art. 9 date from 30 June 2017, and the decree itself from 1 July 2013. The articles of the old Civil Code quoted for context are to be repealed on 1 September 2027. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9de2157a-52df-444b-a77d-a51e7a482bf3

- inputSha256: `d8024804f0f3b027c4f4d77f27c8d6dc32670c70de8bde5281f09a28f2a24081`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-d82ab7cbfa11005bb35240ae (context), procurement-execution-rules-2013/p-f67bacb655ca4b49d982906a (cited), procurement-execution-rules-2013/p-f70783c406067329513b0c63 (context), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-d281bc665e87b0d940f4d2a4 (cited), civil-code-book-7-act-2026/p-2c26db7cc75caf9bf69ed9e2 (context), civil-code-book-7-act-2026/p-1477e804e70ba716e80208d2 (cited), civil-code-book-7-act-2026/p-4e0b07968594dcc79e269c00 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (context), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-5d7861071eca0259415835fd (context), civil-code-book-7-act-2026/p-70a9addc495eb6389eccae37 (cited), civil-code-book-7-act-2026/p-231f8eb57d4d9d76bf27b425 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9de2157a-52df-444b-a77d-a51e7a482bf3","kind":"obligation","title":"Royal decree of 14 January 2013 (general implementing rules for public contracts) art. 64, first and second sentences: performance is accepted only after the controls, inspections and prescribed tests are satisfactory; as the case may be, a provisional acceptance follows completion of the performance and, at the end of the guarantee period, a final acceptance marks the full completion of the contract, except where old Civil Code arts. 1792 and 2270 apply (common rule for works, supplies and services within arts. 5-6)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-f67bacb655ca4b49d982906a","quote":"De prestaties worden slechts opgeleverd nadat de controles, de keuringen en de voorgeschreven proeven voldoening schenken."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-f67bacb655ca4b49d982906a","quote":"Naargelang het geval wordt in een voorlopige oplevering voorzien na afloop van de uitvoering van de prestaties die het voorwerp van de opdracht uitmaken en, bij het verstrijken van de waarborgtermijn, in een definitieve oplevering die de volledige be"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-f67bacb655ca4b49d982906a","quote":"behalve bij eventuele toepassing van de artikelen 1792 en 2270 van het Burgerlijk Wetboek op de opdrachten waarop zij betrekking hebben."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-d281bc665e87b0d940f4d2a4","quote":"de artikelen 1787 tot 1797;"},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-1477e804e70ba716e80208d2","quote":"artikel 2270;"},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-70a9addc495eb6389eccae37","quote":"De Koning is bevoegd om elke wettelijke bepaling te wijzigen om de verwijzing naar een bepaling van het oud Burgerlijk Wetboek te vervangen door de overeenkomstige bepalingen van het Burgerlijk Wetboek."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"The contracting authority (aanbesteder) and the contractor (opdrachtnemer) of a public works, supplies or services contract within the decree's scope.","evidenceIds":["e1","e4"]},"action":{"text":"Accept the performance only once the controls, inspections and prescribed tests are satisfactory; provide, as the case may be, for a provisional acceptance after completion of the performance and a final acceptance at the end of the guarantee period that marks the full completion of the contract.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Derogation in the contract documents only in duly justified cases where the special requirements of the contract make it necessary (art. 9 § 4).","evidenceIds":["e7"]}],"exceptions":[{"text":"The final acceptance does not end the contract as regards any application of old Civil Code arts. 1792 and 2270 (ten-year liability) to the contracts concerned.","evidenceIds":["e3"]},{"text":"Applies only to public contracts within the decree's scope: contracts within titles 2 and 3 of the Public Procurement Act and title 2 of the Defence and Security Act (art. 5, first paragraph); not to contracts whose estimated amount does not reach EUR 30,000, without prejudice to art. 6 § 5 (contract documents may declare non-mandatory provisions applicable) (art. 5, second paragraph); not, whatever their amount, to the contracts listed in art. 6 § 1. Private works for private clients are outside it.","evidenceIds":["e4","e5","e6"]}],"timing":[{"text":"Provisional acceptance after completion of the performance; final acceptance at the end of the guarantee period. Old Civil Code arts. 1792 and 2270 are repealed from 1 September 2027 by the Act of 22 July 2026.","evidenceIds":["e2","e8","e9","e10","e11"]}],"limitations":["Contract documents may derogate from this provision only in duly justified cases where the special requirements of the contract make it necessary (art. 9 § 4, first paragraph); the list of derogations is stated at the start of the specifications. The contract documents of a specific tender must be read for the rules that actually apply.","Civil Code references: the Act of 22 July 2026 repeals old Civil Code arts. 1787 to 1797 (thus art. 1792) and art. 2270 (art. 45, 48° and 82°) from its entry into force on the first day of the twelfth month after its publication (art. 50), i.e. 1 September 2027 given the publication on 23 September 2026 shown in its Justel header; its art. 49 keeps the previous rules for the future effects of earlier legal acts and facts and, unless the parties agree otherwise, for later acts and facts relating to an obligation arising from an earlier one; art. 44 empowers the King to replace references to the old Civil Code. The archived decree (text to 16 September 2024) still refers to arts. 1792 and 2270; no updating royal decree was found in the archive, and how the reference reads for contracts after 1 September 2027 is unknown.","Art. 64, third sentence (framework agreement with a single contractor: the last acceptance of a contract based on it counts as its acceptance unless the contract documents provide otherwise) is not stated as a claim here. The acceptance procedure for works (art. 92) is stated in lk-beb46842-420c-42b7-bdd8-ed3e7fc30815. Quote e2 stops at a damaged character ('be' for beëindiging).","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","For Flie: An accepted work order in Flie is an internal sign-off, not a statutory provisional or final acceptance; Flie must not label it as such. Weather days recorded in Flie are internal records.","LR5 improvement 2026-12-16: split from the compound record lk-e94a1114-409c-495b-a225-4cc82c50d931, which two blind Opus initial reviews (run-lr5-opus-w7-a55c-a and -b, package lp-a55c4221f12de617be2c7543) found combined arts. 64, 65 § 2 and 84 with different scopes, actors and triggers; this record states art. 64 (acceptance only after satisfactory controls; provisional and final acceptance). Quotations re-checked against the archived text; the art. 5-6 scope, the art. 9 derogation rules and the 1 September 2027 Civil Code repeal are recorded. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e94a1114-409c-495b-a225-4cc82c50d931","evidenceIds":["e1"],"note":"Atomic successor: art. 64 (acceptance only after satisfactory controls; provisional and final acceptance)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e12"],"note":"Latest start among the quoted parts of the royal decree of 14 January 2013 on the execution of public contracts: wording from the royal decree of 22 June 2017, art. 6, in force on 30 June 2017. The decree itself applies from 1 July 2013. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c2c33183-2a12-491e-8159-27e42899f26f

- inputSha256: `5503471b31280cb3d4f05b47cb962aa4163141e29ce31fef558d51c46b12f9fb`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-5e6464ec498059f16dc1e739 (context), procurement-execution-rules-2013/p-53eb6b234052217936e49e2a (cited), procurement-execution-rules-2013/p-34e0145a00c17725cb55a2f9 (context), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2c33183-2a12-491e-8159-27e42899f26f","kind":"obligation","title":"Royal decree of 14 January 2013 (general implementing rules for public contracts) art. 84 § 1, first and third sentences: the contractor of a public works contract is liable for all works carried out by it or its subcontractors until the final acceptance of the works as a whole; after provisional acceptance, however, it is not liable for damage that is not its fault","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-53eb6b234052217936e49e2a","quote":"De aannemer is aansprakelijk voor alle werken die door hem of door zijn onderaannemers zijn uitgevoerd tot de definitieve oplevering van het geheel van de werken."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-53eb6b234052217936e49e2a","quote":"Na de voorlopige oplevering is de aannemer evenwel niet aansprakelijk voor de schade waarvan de schuld niet bij hem ligt."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"De afwijkingen op de artikelen 10, 12, 13, 18, 25 tot 30, 38/9, §§ 1 tot 3, 38/10, §§ 1 tot 3, 44 tot 61, 66, 68, 70 tot 73, 78, 79 tot 81, 84, 86, 96, 121, 123, 151 en 154 worden echter wel uitdrukkelijk gemotiveerd in het bestek. Indien deze motivering ontbreekt, wordt de afwijking voor niet geschreven gehouden."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken en, in voorkomend geval, op elke dienstverlening in dat verband."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"De lijst van de bepalingen waarvan wordt afgeweken, wordt voor alle opdrachten uitdrukkelijk vooraan in het bestek vermeld."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Deze sanctionering geldt niet in onderstaande gevallen :\n1° in geval van een door de partijen ondertekende overeenkomst;"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Voor deze opdrachten mag afgeweken worden van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3, mits naleving van het vierde lid."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(4)<KB 2018-04-15/01, art. 7, 005; Inwerkingtreding : 28-04-2018>"}],"actor":{"text":"The contractor (aannemer) of a public works contract within the decree's scope.","evidenceIds":["e1","e3"]},"action":{"text":"Is liable for all works carried out by it or by its subcontractors until the final acceptance of the works as a whole.","evidenceIds":["e1"]},"conditions":[{"text":"Derogation in the contract documents only in duly justified cases where the special requirements of the contract make it necessary (art. 9 § 4, first paragraph); a derogation from art. 84 must be expressly justified in the specifications, failing which it is deemed unwritten, unless the contract is signed by the parties (art. 9 § 4, second paragraph). These two paragraphs do not apply to contracts covering the financing, the design and the execution of works (and any related services): for those, derogation from mandatory provisions other than art. 9 §§ 2 and 3 is allowed subject only to the fourth paragraph: for all contracts the list of provisions derogated from is stated expressly at the start of the specifications (art. 9 § 4, third and fourth paragraphs).","evidenceIds":["e6","e7","e10","e8","e9","e11"]}],"exceptions":[{"text":"After provisional acceptance the contractor is not liable for damage that is not its fault.","evidenceIds":["e2"]},{"text":"Applies only to public contracts within the decree's scope: contracts within titles 2 and 3 of the Public Procurement Act and title 2 of the Defence and Security Act (art. 5, first paragraph); not to contracts whose estimated amount does not reach EUR 30,000, without prejudice to art. 6 § 5 (contract documents may declare non-mandatory provisions applicable) (art. 5, second paragraph); not, whatever their amount, to the contracts listed in art. 6 § 1. Private works for private clients are outside it.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Until final acceptance of the works as a whole; the fault-based limit applies from provisional acceptance.","evidenceIds":["e1","e2"]}],"limitations":["The upkeep duty during the guarantee period (art. 84 § 1, second sentence) and the ten-year liability from provisional acceptance (art. 84 § 2) are stated in separate propositions. The contract documents of a specific tender must be read for the rules that actually apply.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","For Flie: An accepted work order in Flie is an internal sign-off, not a statutory provisional or final acceptance; Flie must not label it as such. Weather days recorded in Flie are internal records.","Split from the compound record lk-e94a1114-409c-495b-a225-4cc82c50d931, which combined arts. 64, 65 § 2 and 84 with different scopes, actors and triggers; this record states art. 84 § 1, first and third sentences. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from procurement-execution-rules-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the rule for contracts that cover financing, design and execution of works is now stated, and the paragraph references are corrected."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e94a1114-409c-495b-a225-4cc82c50d931","evidenceIds":["e1"],"note":"Atomic successor: art. 84 § 1, first and third sentences (liability until final acceptance; no liability for faultless damage after provisional acceptance)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-28","evidenceIds":["e12"],"note":"Latest start among the parts: art. 9 § 4 of the royal decree of 14 January 2013 on the execution of public contracts stands in its current wording since 28 April 2018 (royal decree of 15 April 2018, art. 7), when a signed agreement became the only exception to its sanction. The other changes to art. 9 date from 30 June 2017, and the decree itself from 1 July 2013. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e21c86f2-b8c5-437b-a5fe-6b02e6695d0e

- inputSha256: `b0ad23ed62122d340ccc6e5c4b96f4068f29cfadfa0269969ddab74377dfbd41`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-054f1f2822c6c3e3c25aaf26 (context), procurement-execution-rules-2013/p-253c21c86a32dee3d737559c (cited), procurement-execution-rules-2013/p-a67d679f6949cce4d76cffbc (context), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context), procurement-execution-rules-2013/p-9728f7c33e98572df6beb095 (cited), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (cited), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e21c86f2-b8c5-437b-a5fe-6b02e6695d0e","kind":"reference","title":"Scope of the general implementing rules for public contracts (royal decree of 14 January 2013, arts. 3 to 6): all amounts, values and costs in the decree are excluding VAT unless stated otherwise; time limits in days are calendar days unless expressly set in working days; the decree governs performance of contracts under titles 2 and 3 of the Public Procurement Act and title 2 of the defence and security act, does not apply to contracts estimated below EUR 30,000 (subject to art. 6 § 5), and art. 6 excludes listed contracts (e.g. certain negotiated supply contracts, insurance and banking services, social and other specific services) or applies only listed articles to them","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Koninklijk besluit tot bepaling van de algemene uitvoeringsregels van de overheidsopdrachten"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Inwerkingtreding : 1 juli 2013"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"tekstbijwerking tot 16-09-2024"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-9728f7c33e98572df6beb095","quote":"Elk bedrag, waarde of kost vermeld in dit besluit is een bedrag, waarde of kost zonder belasting over de toegevoegde waarde"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-2243daaf7e88c9c65cd0a3bc","quote":"zijn de in dit besluit vermelde termijnen in dagen te begrijpen als termijnen in kalenderdagen, behoudens wanneer een termijn uitdrukkelijk in werkdagen is bepaald."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"de opdrachten voor verzekeringsdiensten, bankdiensten en diensten in verband met beleggingen van financi"},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"zijn de artikelen 1 tot 9, 67, 69, 95, 120, 127, 156 en 160 van toepassing."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-9728f7c33e98572df6beb095","quote":", tenzij anders vermeld"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"Contracting authorities (aanbesteders) and contractors (opdrachtnemers) of public contracts within the decree's scope.","evidenceIds":["e6"]},"action":{"text":"Apply the decree's general performance rules, reading amounts excluding VAT and day limits as calendar days unless working days are stated.","evidenceIds":["e6","e4","e5","e11"]},"conditions":[{"text":"Only contracts with an estimated amount of at least EUR 30,000, subject to the exclusions and partial applications of art. 6.","evidenceIds":["e7","e8","e9","e10"]}],"timing":[{"text":"Decree in force from 1 July 2013; archived consolidation updated to 16 September 2024.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Threshold EUR 30,000 estimated amount; amounts excluding VAT unless stated otherwise.","evidenceIds":["e7","e4","e11"]}],"limitations":["Research package(s) of P1-074 (procurement-execution-rules-2013). Cited passages: p-253c21c86a32dee3d737559c, p-9728f7c33e98572df6beb095, p-2243daaf7e88c9c65cd0a3bc, p-f883e0991051e43ee029f500, p-13520a31e0b7068cdf33235a (art. 5, neighbouring passage outside the assigned list).","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Art. 7 (p-4444dc1806b41c544e15e9f6, framework agreements) was read but not separately proposed. The quote ending 'financi' is cut at a damaged character.","For Flie: Flie does not manage public tenders; this rule matters only where a company performs a public contract and keeps its own records in Flie. Flie stores no contract terms as rules and never claims a contract obligation is met.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e12"],"note":"Latest start among the quoted parts of the royal decree of 14 January 2013 on the execution of public contracts: wording from the royal decree of 22 June 2017, art. 6, in force on 30 June 2017. The decree itself applies from 1 July 2013. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2034f2c9-017d-4615-91ae-efea66aac9a8

- inputSha256: `b13075533fae968e64456314750d939188aee3bfb537dbb58330f2e0619bd33a`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-2a70331b81a5b42cc4c48f1e (context), programme-act-2006-12-27/p-5b614de046625d0b072833fa (cited), programme-act-2006-12-27/p-52798aee038caddda7d29100 (context), programme-act-2006-12-27/p-73553fbc96b8253da6ef50e6 (context), programme-act-2006-12-27/p-e4b315befbfbf3ab1d7d950a (cited), programme-act-2006-12-27/p-3956ef9a6ee3c373def1179f (context), vat-rates-royal-decree-20-coordinated/p-f4bd8f84065a13f5216c0a2a (context), vat-rates-royal-decree-20-coordinated/p-d3948dc55d5b40e7c952b5cd (cited), vat-rates-royal-decree-20-coordinated/p-f976c11a07282e62a04bf282 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2034f2c9-017d-4615-91ae-efea66aac9a8","kind":"amendment","title":"Programme Act (I) 2006 art. 52: replaces art. 1 of royal decree No. 20 on VAT rates: standard rate 21%, reduced rates 6% (table A) and 12% (table B); the 6% rate does not apply to table-A services that are an ancillary part of a complex contract mainly for other services (2006 wording; art. 1 later completed with a 0% rate for table C)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-5b614de046625d0b072833fa","quote":"Het normale tarief van de belasting over de toegevoegde waarde voor goederen en diensten bedoeld in het Wetboek bedraagt 21 pct."},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-5b614de046625d0b072833fa","quote":"a) 6 pct. voor de goederen en diensten opgenomen in tabel A van de bijlage bij dit besluit."},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-5b614de046625d0b072833fa","quote":"Dit verlaagd tarief mag evenwel niet toegepast worden als de diensten bedoeld in tabel A bijkomstig deel uitmaken van een complexe overeenkomst die hoofdzakelijk andere diensten tot voorwerp heeft;"},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-5b614de046625d0b072833fa","quote":"b) 12 pct. voor de goederen en diensten opgenomen in tabel B van de bijlage bij dit besluit."},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-5b614de046625d0b072833fa","quote":"wordt vervangen als volgt :"},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-e4b315befbfbf3ab1d7d950a","quote":"Inwerkingtreding : 7 januari 2007"},{"id":"e7","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-d3948dc55d5b40e7c952b5cd","quote":"werd aangevuld met de bepaling onder c), met ingang van 01.04.2019"},{"id":"e8","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-d3948dc55d5b40e7c952b5cd","quote":"c) 0 pct. voor de goederen en diensten opgenomen in tabel C van de bijlage bij dit besluit."},{"id":"e9","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-d3948dc55d5b40e7c952b5cd","quote":"a) 6 pct. voor de goederen en diensten opgenomen in tabel A van de bijlage bij dit besluit. Dit verlaagd tarief mag evenwel niet toegepast worden als de diensten bedoeld in tabel A bijkomstig deel uitmaken van een complexe overeenkomst die hoofdzakelijk andere diensten tot voorwerp heeft;"}],"actor":{"text":"Taxable persons supplying goods and services in Belgium, including construction contractors invoicing work.","evidenceIds":["e1"]},"action":{"text":"Art. 1 of royal decree No. 20 of 20 July 1970 is replaced: the standard VAT rate is 21%; by way of derogation VAT is charged at 6% on goods and services in table A and at 12% on goods and services in table B of the annex.","evidenceIds":["e1","e2","e4","e5"]},"exceptions":[{"text":"The 6% rate may not be applied where the table-A services are an ancillary part of a complex contract whose main object is other services.","evidenceIds":["e3"]}],"timing":[{"text":"No specific commencement date for art. 52 was found among the articles read; the Act's general entry into force per Justel is 7 January 2007 (not verified per article).","evidenceIds":["e6"]},{"text":"In the current unofficial coordination (no. 39) art. 1 keeps the 21%, 6% (table A, with the ancillary-service exclusion) and 12% (table B) wording and has been completed with c), a 0% rate for table C, from 1 April 2019 (royal decree of 13 April 2019).","evidenceIds":["e7","e8","e9"]}],"quantities":[{"text":"21% standard; 6% table A; 12% table B.","evidenceIds":["e1","e2","e4"]}],"limitations":["Research package rq-925921b940429a637779fcc659b1ccbc. Passage p-5b614de046625d0b072833fa (art. 52).","Instrument: Programme Act (I) of 27 December 2006 (federal statute), consolidated Justel text updated to 4 June 2024; published 28 December 2006, general entry into force 7 January 2007 per the Justel title block (p-e4b315befbfbf3ab1d7d950a), erratum Gazette 24 January 2007. The cited articles are amending provisions: the operative text sits in the amended code or decree, which may have been changed many times since 2006; the current wording of the amended provisions was not read.","The current art. 1 and tables A and B are in vat-rates-royal-decree-20-coordinated (FisconetPlus unofficial coordination no. 39, last amended by the royal decree of 14 February 2026 and the Act of 10 February 2026). Its table A holds rubric XXXI (immovable work on private dwellings) and rubric XXXVII (demolition and reconstruction of dwellings); rubric XXXVIII (renovation and repair of private dwellings) was repealed from 3 November 2022 (Act of 16 October 2022, art. 25). The 2006 wording of art. 1 quoted here is therefore historical as far as it lists only two reduced rates. VAT is a tax rule outside employment law; it matters to Flie only for quotes and invoices.","The archived Justel HTML shows replacement characters for section signs, degree signs and accented letters; quotes avoid them or keep them exactly.","For Flie (invoicing), the rate is a per-line value chosen by the company or its accountant; Flie should not infer the 6% rate from this provision.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e6","e7"],"note":"Point c) of article 1 of Royal Decree no. 20 (the 0% rate) applies from 1 April 2019, the latest of the wordings stated. The Programme Act of 27 December 2006 has 7 January 2007 as its general start date. The other rates stated may have applied before 1 April 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-51f48941-bf63-43de-b69d-6f9334ab2109

- inputSha256: `e906f6d42c24b0752086388bef7deea52ce6342ae5cd8e0a835baaa2b67fbc91`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-dd8e00660d3be5c3fae0beae (context), programme-act-2006-12-27/p-2447abbd8214799f21cc9463 (cited), programme-act-2006-12-27/p-bc2163bc961b200e72a322c6 (context), programme-act-2006-12-27/p-2580b30d47aef9daa76dee34 (context), programme-act-2006-12-27/p-ffd948d6158d0332701825ef (cited), programme-act-2006-12-27/p-94bf4ad3df8fccfbc363b83f (context), chamber-doc-51-2773-031/p-594726961c785fbd621c63cd (context), chamber-doc-51-2773-031/p-f270eaaad1fea31639de6219 (cited), chamber-doc-51-2773-031/p-472a2ccd2024f1135fcdf2ff (context), chamber-doc-51-2773-031/p-2eb9273cb1e0f77eceb10bce (cited), chamber-doc-51-2773-031/p-34ba5f9348e25dfce5f5cbd5 (cited), chamber-doc-51-2773-031/p-8954a23cc0a1ee68446066d4 (context), chamber-doc-51-2773-031/p-7bac065fbe729e301c8e44de (context), chamber-doc-51-2773-031/p-388c5aaf4a48d1356a23f2d0 (cited), chamber-doc-51-2773-031/p-3a4d3825a15536d288a25d00 (context), chamber-doc-54-2369-001/p-3dfe67c539d9f183c87f254e (context), chamber-doc-54-2369-001/p-5c2dbcb058f53c9fc2bac54e (cited), chamber-doc-54-2369-001/p-107c6ef775e8b22128f44cc2 (context), programme-act-2006-12-27/p-65abb1275e684a1b8fd347c6 (context), programme-act-2006-12-27/p-caa341a217bbd77353f137e1 (cited), programme-act-2006-12-27/p-c4d10f29ac3302e06ae61b5d (cited), programme-act-2006-12-27/p-e64b9a7ea280b2fc2c05d056 (context), asbestos-fund-royal-decree-2007-05-11/p-372108f96545e2a6aa90df35 (context), asbestos-fund-royal-decree-2007-05-11/p-af2bc776ecde7af0812ef8dc (cited), asbestos-fund-royal-decree-2007-05-11/p-f12e5ea84ae8ee23aaef5bda (cited), asbestos-fund-royal-decree-2007-05-11/p-185ba680613de663cbdf2262 (context), asbestos-fund-royal-decree-2007-05-11/p-84dc1cf6774fc94efa56cc26 (cited), asbestos-fund-royal-decree-2007-05-11/p-2002e37510ea41d615262ed3 (cited), asbestos-fund-royal-decree-2007-05-11/p-c89fd18dcaef7123967f7e8d (context), asbestos-fund-royal-decree-2007-05-11/p-0da2f6f67fb7892c56a8fec4 (context), asbestos-fund-royal-decree-2007-05-11/p-0a55103f0725ac439226b10b (context), asbestos-fund-royal-decree-2007-05-11/p-d33d5be9c1e4193480c6f80d (cited), asbestos-fund-royal-decree-2007-05-11/p-72e370cd319394e575dc218a (context), asbestos-fund-royal-decree-2007-05-11/p-935522626776296f8dbdb1ed (context), asbestos-fund-royal-decree-2007-05-11/p-0ad89dea984236ab168b6bbd (cited), asbestos-fund-royal-decree-2007-05-11/p-46fbb268d75e1061241e4ef0 (context), asbestos-fund-royal-decree-2007-05-11/p-3576f68cf1d051ff1f44c828 (cited), asbestos-fund-royal-decree-2007-05-11/p-fa5eb7adaff869176daa3635 (context), programme-act-2006-12-27-fr/p-7799fb00585e1f50f43c0fec (context), programme-act-2006-12-27-fr/p-1b28dc6df286a6ef844dc4b1 (cited), programme-act-2006-12-27-fr/p-caec3aed608f1bd84f8b41f9 (context), chamber-doc-51-2773-031/p-8036b3d5de5251e38c25d724 (context), chamber-doc-51-2773-031/p-619a6f9554ede8d2bad4aeb5 (cited), chamber-doc-51-2773-031/p-7cc4aa68fa56ead541dafdd6 (context), chamber-doc-51-2773-001/p-8d0a0a73c3bd1decebe3b923 (context), chamber-doc-51-2773-001/p-dfc02f48cf3bcca175db3c92 (cited), chamber-doc-51-2773-001/p-81afdc9f0fc83d6b6fadb971 (context), programme-act-2006-12-27-gazette/p-7c9f8e34d452e9040d8fe563 (context), programme-act-2006-12-27-gazette/p-e96ac2ff7e611dac40160f52 (cited), programme-act-2006-12-27-gazette/p-68dd9c27de4bef45ee72ceaf (context), programme-act-2006-12-27-gazette-fr/p-9c1a42c2bdbbf1bfed7caf39 (context), programme-act-2006-12-27-gazette-fr/p-fa8af1e6c989865d38304370 (cited), programme-act-2006-12-27-gazette-fr/p-ae2767822700b647e2719ef3 (context), programme-act-2006-12-27-gazette/p-2dd4bbc5a51931458d87d04f (context), programme-act-2006-12-27-gazette/p-99b110bec8d7c1674099f2f8 (cited), programme-act-2006-12-27-gazette/p-b37a19ec5316b4816b86e4f4 (context), programme-act-2006-12-27-gazette-fr/p-7e68c8141a79e39d63ed8434 (context), programme-act-2006-12-27-gazette-fr/p-ea592b9d514c4d12326f7f94 (cited), programme-act-2006-12-27-gazette-fr/p-c02ddbc4ac395659dd465de0 (context), programme-act-2006-12-27-gazette/p-3ee6d05e88ee4137e0b069e9 (cited), programme-act-2006-12-27-gazette/p-89253eb9b608b809d754831f (context), programme-act-2006-12-27-gazette-fr/p-bdf22525f564b1ff1b4f9cd7 (cited), programme-act-2006-12-27-gazette-fr/p-feb0c3a6c1ff0aae8c980371 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-51f48941-bf63-43de-b69d-6f9334ab2109","kind":"exception","title":"Programme Act (I) of 27 December 2006 art. 125, §§ 1 and 2 (in force 1 April 2007): a victim of an asbestos disease compensated by the Asbestos Fund, or the victim's dependants, cannot sue the liable third party (with its employees or agents) within the implementing decrees of art. 116, 2° and 3° for full compensation, except where the third party caused the disease intentionally, which includes continued exposure despite an unheeded asbestos order of a Belgian authority","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-2447abbd8214799f21cc9463","quote":"kunnen geen beroep instellen tegen de aansprakelijke derde voor de schade, en dit met inbegrip van zijn eventuele aangestelden of lasthebbers"},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-2447abbd8214799f21cc9463","quote":"voor zover dat deze laatste onder het toepassingsgebied van de uitvoeringsbesluiten van artikel 116"},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-2447abbd8214799f21cc9463","quote":"blijft de burgerlijke rechtsvordering mogelijk ten voordele van het slachtoffer of zijn rechthebbenden tegen de aansprakelijke derde wanneer laatstgenoemde de ziekte opzettelijk heeft veroorzaakt."},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-2447abbd8214799f21cc9463","quote":"terwijl een Belgische overheid hem een bevel met betrekking tot asbest of met een weerslag op de blootstelling aan asbest heeft gegeven en waaraan geen gevolg wordt gegeven"},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-ffd948d6158d0332701825ef","quote":"vastgesteld op 01-04-2007 door KB 2007-05-11/35, art. 19"},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-2447abbd8214799f21cc9463","quote":"(3)<W 2019-05-05/07, art. 6, 035; Inwerkingtreding : 01-06-2019>"},{"id":"e7","sourceId":"chamber-doc-51-2773-031","passageId":"p-f270eaaad1fea31639de6219","quote":"2° de opbrengst van bijdragen ten laste van de werk-"},{"id":"e8","sourceId":"chamber-doc-51-2773-031","passageId":"p-f270eaaad1fea31639de6219","quote":"leg in de Ministerraad, de categorieën van werkgevers"},{"id":"e9","sourceId":"chamber-doc-51-2773-031","passageId":"p-2eb9273cb1e0f77eceb10bce","quote":"3° ter financiering van de tussenkomst van het Scha-"},{"id":"e10","sourceId":"chamber-doc-51-2773-031","passageId":"p-34ba5f9348e25dfce5f5cbd5","quote":"zekerheid voor de zelfstandige werknemers bepalen."},{"id":"e11","sourceId":"chamber-doc-51-2773-031","passageId":"p-388c5aaf4a48d1356a23f2d0","quote":"De artikelen 116, 2° en 3°, en 125, §§ 1 en 2 treden"},{"id":"e12","sourceId":"chamber-doc-54-2369-001","passageId":"p-5c2dbcb058f53c9fc2bac54e","quote":"de bijdragen een compensatie is voor de burgerlijke"},{"id":"e13","sourceId":"chamber-doc-54-2369-001","passageId":"p-5c2dbcb058f53c9fc2bac54e","quote":"onschendbaarheid van de werkgever."},{"id":"e14","sourceId":"programme-act-2006-12-27","passageId":"p-caa341a217bbd77353f137e1","quote":"de opbrengst van de bijdragen ten laste van de werkgevers die geheel of gedeeltelijk onderworpen zijn aan de wet van 27 juni 1969"},{"id":"e15","sourceId":"programme-act-2006-12-27","passageId":"p-caa341a217bbd77353f137e1","quote":"een dotatie van de Federale Staat die, samen met de bijdrage bedoeld in de bepaling onder 1"},{"id":"e16","sourceId":"programme-act-2006-12-27","passageId":"p-caa341a217bbd77353f137e1","quote":"een financiering via het sociaal statuut van de zelfstandigen voor de tussenkomst van het Asbestfonds ten gunste van de zelfstandigen die slachtoffers zijn van asbestose"},{"id":"e17","sourceId":"programme-act-2006-12-27","passageId":"p-c4d10f29ac3302e06ae61b5d","quote":"(7)<W 2017-05-25/04, art. 5, 031; Inwerkingtreding : 01-01-2020>"},{"id":"e18","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-af2bc776ecde7af0812ef8dc","quote":"<Opgeheven bij W 2017-05-25/04, art. 6, 003; Inwerkingtreding : 01-01-2017>"},{"id":"e19","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-84dc1cf6774fc94efa56cc26","quote":"de opbrengst van een bijdrage ten laste van de werkgevers waarvan het rendement minstens gelijk is aan het bedrag bedoeld in 1"},{"id":"e20","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-2002e37510ea41d615262ed3","quote":"van werkgevers die vanaf 1 april 2007 bijdragen verschuldigd zijn ter financiering van het Asbestfonds"},{"id":"e21","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-f12e5ea84ae8ee23aaef5bda","quote":"Het Asbestfonds wordt vanaf 1 april 2007 gefinancierd door het globaal financieel beheer in het sociaal statuut der zelfstandigen"},{"id":"e22","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-d33d5be9c1e4193480c6f80d","quote":"van de programmawet treden in werking op 1 april 2007."},{"id":"e23","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-0ad89dea984236ab168b6bbd","quote":"de inwerkingtreding vastleggen van de bepalingen van de programmawet betreffende de financiering van het Asbestfonds door de werkgevers en de zelfstandigen en tevens van de bepalingen in verband met de beperking van de beroepen in burgerlijke aansprakelijkheid tegen de aansprakelijke derde."},{"id":"e24","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-3576f68cf1d051ff1f44c828","quote":"Publicatie: 29 mei 2007"},{"id":"e25","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1b28dc6df286a6ef844dc4b1","quote":"ne peuvent exercer un recours contre le tiers responsable du dommage"},{"id":"e26","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1b28dc6df286a6ef844dc4b1","quote":"que si ce dernier tombe sous le champ d'application des arrêtés d'exécution de l'article 116"},{"id":"e27","sourceId":"chamber-doc-51-2773-031","passageId":"p-619a6f9554ede8d2bad4aeb5","quote":"intégrale de celui-ci que pour"},{"id":"e28","sourceId":"chamber-doc-51-2773-031","passageId":"p-619a6f9554ede8d2bad4aeb5","quote":"autant que ce dernier tombe sous le champ"},{"id":"e29","sourceId":"chamber-doc-51-2773-001","passageId":"p-dfc02f48cf3bcca175db3c92","quote":"part du Fonds amiante ne peut plus exercer de recours"},{"id":"e30","sourceId":"chamber-doc-51-2773-001","passageId":"p-dfc02f48cf3bcca175db3c92","quote":"en contrepartie du cofinance"},{"id":"e31","sourceId":"chamber-doc-51-2773-001","passageId":"p-dfc02f48cf3bcca175db3c92","quote":"ment de 10 millions d’EUR par les employeurs ne vaut"},{"id":"e32","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-e96ac2ff7e611dac40160f52","quote":"kunnen geen beroep instellen tegen de aansprakelijke derde voor de schade, en dit met inbegrip van zijn eventuele aangestelden of lasthebbers"},{"id":"e33","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-e96ac2ff7e611dac40160f52","quote":"voor zover dat deze laatste onder het toepassingsgebied van de uitvoeringsbesluiten van artikel 116, 2° en 3°, valt."},{"id":"e34","sourceId":"programme-act-2006-12-27-gazette-fr","passageId":"p-fa8af1e6c989865d38304370","quote":"ne peuvent exercer un recours contre le tiers responsable du dommage"},{"id":"e35","sourceId":"programme-act-2006-12-27-gazette-fr","passageId":"p-fa8af1e6c989865d38304370","quote":"que si ce dernier tombe sous le champ d'application des arrêtés d'exécution de l'article 116, 2° et 3°."},{"id":"e36","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-99b110bec8d7c1674099f2f8","quote":"een jaarlijks bedrag van 10 miljoen euro;"},{"id":"e37","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-99b110bec8d7c1674099f2f8","quote":"Bij een besluit vastgesteld na overleg in de Ministerraad bepaalt de Koning uiterlijk op 31 januari van elk jaar, de bron van alsook de nadere regels voor de storting van dit bedrag."},{"id":"e38","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-99b110bec8d7c1674099f2f8","quote":"de opbrengst van bijdragen ten laste van de werkgevers waarvan het rendement ten minste gelijk is aan het bedrag bedoeld in 1"},{"id":"e39","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-99b110bec8d7c1674099f2f8","quote":"De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de categorie"},{"id":"e40","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-99b110bec8d7c1674099f2f8","quote":"ter financiering van de tussenkomst van het Schadeloosstellingfonds voor asbestslachtoffers ten gunste van de zelfstandige werknemers slachtoffers van asbestose, kan de Koning"},{"id":"e41","sourceId":"programme-act-2006-12-27-gazette-fr","passageId":"p-ea592b9d514c4d12326f7f94","quote":"détermine les catégories d'employeurs redevables de cotisations"},{"id":"e42","sourceId":"programme-act-2006-12-27-gazette-fr","passageId":"p-ea592b9d514c4d12326f7f94","quote":"prévoir un financement par le biais de la sécurité sociale des travailleurs indépendants;"},{"id":"e43","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-3ee6d05e88ee4137e0b069e9","quote":"Inhoudstafel van 28 december 2006"},{"id":"e44","sourceId":"programme-act-2006-12-27-gazette-fr","passageId":"p-bdf22525f564b1ff1b4f9cd7","quote":"Sommaire du 28 décembre 2006"}],"actor":{"text":"A victim of an asbestos disease (and the victim's dependants) compensated under the Asbestos Fund chapter or a similar foreign scheme, and the liable third party (with its employees or agents) falling within the implementing decrees referred to in art. 125 § 1.","evidenceIds":["e1","e2","e32"]},"action":{"text":"The victim and the victim's dependants cannot bring a claim against the liable third party, including its employees or agents, to obtain full compensation for the damage, insofar as that third party falls within the implementing decrees of art. 116, 2° and 3° (§ 1).","evidenceIds":["e1","e2","e32"]},"conditions":[{"text":"Scope of the protected third party: § 1 covers a third party within the implementing decrees of 'article 116, 2° and 3°'. As adopted in 2006, art. 116, 2° was the employers' contribution and 3° the financing through the social security of the self-employed. Their implementing decree is chapter II of the royal decree of 11 May 2007: art. 2 set the categories of employers liable to the contribution from 1 April 2007 and art. 3 the yearly amount from the self-employed's global financial management. The decree's report to the King ties the entry into force of the employers' and self-employed financing to that of the restriction of civil claims, and its art. 19 brought arts. 116, 2° and 3°, and 125, §§ 1 and 2 into force on 1 April 2007. The bill's explanatory memorandum says the victim can no longer sue the liable third party within those decrees and calls the immunity the counterpart of the employers' co-financing; the 2017 bill calls the contribution compensation for the employer's civil immunity. Read with that history, the immunity covers employers liable to the Asbestos Fund contribution and self-employed persons within the financing (an interpretation, see limitations). The original Gazette text (28 December 2006) confirms this numbering in both languages: art. 116 listed 1° a yearly amount of EUR 10 million whose source the King sets each year, 2° the employers' contributions, with the King determining the categories of liable employers, and 3° a financing through the social security of the self-employed for self-employed asbestosis victims. Only 2° and 3° call for decrees that identify contributors, so the reference '116, 2° and 3°' in art. 125 § 1 was coherent when published: it points at the employers and self-employed who co-finance the Fund.","evidenceIds":["e2","e7","e8","e9","e10","e11","e12","e13","e19","e20","e21","e22","e23","e29","e30","e31","e36","e37","e38","e39","e40","e41","e42","e43","e44"]},{"text":"Current text: since 1 January 2020 art. 116 lists the employers' contribution under 1° (the liable employers are named in the Act itself), a federal dotation under 2° and the self-employed financing under 3°. Art. 2 of the royal decree of 11 May 2007, which set the liable employer categories, was repealed from 1 January 2017 by the same Act of 25 May 2017; art. 3 (self-employed financing) remains. Art. 125 § 1 still cites 'article 116, 2° and 3°', so read literally it no longer points at the employers' contribution (stale cross-reference, see limitations).","evidenceIds":["e2","e14","e15","e16","e17","e18","e21"]},{"text":"Language versions: the Dutch § 1 bars the claim insofar as the third party falls within the implementing decrees. The French text reads 'ne peuvent exercer un recours ... que si ce dernier tombe sous le champ d'application' of those decrees; read literally, it allows the claim only where the third party falls within them. The divergence is in the original Gazette text of 28 December 2006 in both languages, worded as in the current Justel consolidations; the text adopted by the Chamber had 'que pour autant que' in French, with the same meaning as 'que si'. The explanatory memorandum, in both languages, describes an immunity (see limitations).","evidenceIds":["e1","e2","e25","e26","e27","e28","e29","e32","e33","e34","e35","e43","e44"]}],"exceptions":[{"text":"A civil claim remains possible where the third party caused the disease intentionally; a third party that kept exposing the victim to asbestos while not (strictly) complying with an order of a Belgian authority concerning asbestos within the set time limit is deemed to have acted intentionally.","evidenceIds":["e3","e4"]}],"timing":[{"text":"§§ 1 and 2 took effect on 1 April 2007 (art. 133, second paragraph, and royal decree of 11 May 2007, art. 19, published 29 May 2007); the disease reference in § 1 ('artikel 118') was changed by the Act of 5 May 2019, art. 6, in force 1 June 2019.","evidenceIds":["e5","e6","e22","e24"]}],"limitations":["Research package rq-fbf987722ea19012b386c1fe76c63551. Real article: art. 125 §§ 1-5.","Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. It is legislation (an Act), so no generally-binding royal decree is involved.","Stale cross-reference, unresolved: § 1 ties the immunity to third parties within the implementing decrees of 'article 116, 2° and 3°'. In 2006 those were the employers' contribution (2°) and the self-employed financing (3°), implemented by arts. 2 and 3 of the royal decree of 11 May 2007 (asbestos-fund-royal-decree-2007-05-11, Justel consolidation updated to 20 February 2023; published 29 May 2007). The Act of 25 May 2017 replaced art. 116 from 1 January 2020 (contribution now 1°, with the liable employers named in the Act; federal dotation 2°; self-employed 3°) and repealed art. 2 of the decree from 1 January 2017; art. 3 still stands. The Act of 5 May 2019 (art. 6) changed only the disease reference in art. 125 § 1 ('artikel 118'), not the reference to art. 116. Read with its history (the 2006 explanatory memorandum, the 2007 report to the King, the 2017 bill), the immunity covers employers liable to the contribution and the self-employed within the financing; read literally, the current text points at the federal dotation, which has no implementing decree defining persons, and at the self-employed financing, and the decree that defined the employer categories is repealed. No legal instrument settles this; it is a stale cross-reference inside one instrument, not a conflict between sources, and no Flie behaviour depends on it (documentation only).","Language versions differ in wording: the Dutch § 1 says the victim 'kunnen geen beroep instellen ... voor zover' the third party falls within the decrees (an immunity). The French says 'ne peuvent exercer un recours ... que si ce dernier tombe sous le champ d'application'; the text adopted by the Chamber (Chamber doc 51 2773/031) read 'que pour autant que'. Read literally, both French forms allow the claim only where the third party falls within the decrees, the reverse of the Dutch. Checked 9 December 2026 in the original Gazette of 28 December 2006 (numac 2006021362; programme-act-2006-12-27-gazette, passage p-e96ac2ff7e611dac40160f52, and programme-act-2006-12-27-gazette-fr, passage p-fa8af1e6c989865d38304370): the Gazette already published the Dutch 'kunnen geen beroep instellen ... voor zover' and the French 'ne peuvent exercer un recours ... que si', so the divergence is in the published text itself, not a Justel consolidation slip; the change from 'que pour autant que' to 'que si' between adoption and publication did not change the meaning. The explanatory memorandum, in both languages (Chamber doc 51 2773/001, then art. 122), describes an immunity ('ne peut plus exercer de recours ... pour autant que'), and art. 116 as published (2° employers' contribution, 3° self-employed financing) makes the immunity the counterpart of that co-financing, which supports the Dutch reading; no legal instrument settles it. Neither erratum of 2007 concerns art. 125 (they correct arts. 13, 29, 30, 38 and 150). Recorded as documentation only.","Some quotes stop before a sign that an earlier extraction had decoded wrongly, so article numbers such as 2° are partly paraphrased in the claims.","Currency: the archived Justel text of the Programme Act (I) of 27 December 2006 is updated to 4 June 2024. A search of later archived acts on 16 December 2026 (among them the various-tax act of 18 December 2025 and the criminal-code harmonisation acts of 3 and 30 March 2026, which mention the Act of 5 May 2019 or the Programme Act) found no amendment to art. 125; this is not a full currency check against the Official Gazette.","The subrogation of Fedris (§ 3), the victim's information and prior-approval duties (§ 4) and the five-year limitation period (§ 5) are separate records: lk-221ed8f8-4180-402c-9afc-dbee2253f082, lk-8c37a201-5531-4c46-99d3-0c6b9bcab3e8 and lk-e742b5f8-a095-451a-a00a-6f0db38473a5.","For Flie: relevant to the risk analysis of construction employers whose workers were exposed to asbestos; an asbestos order from an authority that is not followed removes the immunity. Flie should keep authority orders and their follow-up dates traceable where asbestos work is recorded.","Checked 9 December 2026: the 2006 Gazette text of arts. 116 and 125 § 1 in both languages (programme-act-2006-12-27-gazette and programme-act-2006-12-27-gazette-fr; art. 116 at p-99b110bec8d7c1674099f2f8 and p-ea592b9d514c4d12326f7f94). Not checked: amendments of the Programme Act after 4 June 2024 and of the royal decree after 20 February 2023.","LR5 improvement 2026-12-16: new record from the split of lk-fec0c2b8-a81c-4fb9-8938-0a900c0476b7 (initial reviews run-lr5-opus-w15-9e77-a f1 and f2, run-lr5-opus-w15-9e77-b f1 and f2): it keeps § 1 (civil immunity) with its § 2 exception, as reviewer b proposed; reviewer a's separate § 2 record was not made because § 2 is the exception of § 1 in the same article and is stated as this record's exception. Evidence, scope analysis and the language-version and stale-reference findings are carried over unchanged.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2006-12-27-fr, programme-act-2006-12-27-gazette, programme-act-2006-12-27-gazette-fr wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-fec0c2b8-a81c-4fb9-8938-0a900c0476b7","evidenceIds":["e1","e3"],"note":"Atomic successor: art. 125, § 1 immunity with its § 2 exception, carrying over the original's scope, language-version and stale-reference analysis."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e17"],"note":"The current text of article 116 of the Programme Act of 27 December 2006 applies from 1 January 2020 (Act of 25 May 2017, article 5), the latest start among the parts relied on. Article 125, §§ 1 and 2, applied from 1 April 2007 and the reference to disease from 1 June 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5dd3dd5d-e394-43bc-8d68-1b5a85ba19c1

- inputSha256: `5f8670ddc16385e7726a957a74b4e451e6215bd69e74013a0d93c6286cc91fbd`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-1f804ff9a5094b13174e48b7 (context), programme-act-2006-12-27/p-d623cdda17108103f282c994 (cited), programme-act-2006-12-27/p-f42e4f4d9f717333bb3a32a9 (context), astrid-act-1998/p-3500358fca9fbd291c14c3f7 (context), astrid-act-1998/p-9803644a99f0b72d98f36d15 (cited), astrid-act-1998/p-9e1f62fc8750c3d2fabfd001 (context), astrid-safety-commission-royal-decree-2008-07-25/p-9ab07592bd1dfb3e06c54ed5 (context), astrid-safety-commission-royal-decree-2008-07-25/p-2070678e1514a4aed5aef86c (cited), astrid-safety-commission-royal-decree-2008-07-25/p-4b162989cfa9a7cfda08c0d4 (context), astrid-coverage-criteria-royal-decree-2013-12-15/p-648ac594234e59763a56a371 (context), astrid-coverage-criteria-royal-decree-2013-12-15/p-dbcef822b7fc835adab00540 (cited), astrid-coverage-criteria-royal-decree-2013-12-15/p-70c67909d3109b9e0494f637 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5dd3dd5d-e394-43bc-8d68-1b5a85ba19c1","kind":"obligation","title":"Royal decree of 25 July 2008 on the ASTRID safety commission, art. 8 (amended by royal decree of 15 December 2013, from 1 May 2014): the authority that receives a planning-permit application for new construction or infrastructure works meeting the criteria of the royal decree of 15 December 2013 compiles a dossier (description and plans, works, reception capacity, activities, risk evaluation, permit deadline) and sends it to the safety commission without delay; if the authority remains inactive the commission may compile the dossier itself","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-d623cdda17108103f282c994","quote":"Nieuwe, grote bouw- en infrastructuurwerken, waarvan de radiodekking niet tot stand was gebracht in de bovenvermelde overheidsopdracht, moeten voor een veiligheidsevaluatie voorgelegd worden aan een veiligheidscommissie."},{"id":"e8","sourceId":"astrid-act-1998","passageId":"p-9803644a99f0b72d98f36d15","quote":"Nieuwe, grote bouw- en infrastructuurwerken, waarvan de radiodekking niet tot stand was gebracht in de bovenvermelde overheidsopdracht, moeten voor een veiligheidsevaluatie voorgelegd worden aan een veiligheidscommissie."},{"id":"e17","sourceId":"astrid-safety-commission-royal-decree-2008-07-25","passageId":"p-2070678e1514a4aed5aef86c","quote":"De overheid die een aanvraag voor een stedenbouwkundige vergunning heeft ontvangen voor een nieuw bouw- of infrastructuurwerk dat valt onder de criteria van het koninklijk besluit zoals bedoeld in artikel 22, derde lid, laatste zin, van de wet, maakt hiervan een dossier op en maakt het onverwijld over aan de commissie."},{"id":"e18","sourceId":"astrid-safety-commission-royal-decree-2008-07-25","passageId":"p-2070678e1514a4aed5aef86c","quote":"De commissie kan alle nuttige informatie opvragen bij de bouwheer en bij de overheid bedoeld in"},{"id":"e22","sourceId":"astrid-coverage-criteria-royal-decree-2013-12-15","passageId":"p-dbcef822b7fc835adab00540","quote":"moet worden verstaan deze waarvoor een stedenbouwkundige aanvraag werd ingediend na de inwerkingtreding van het onderhavig besluit."},{"id":"e26","sourceId":"astrid-safety-commission-royal-decree-2008-07-25","passageId":"p-2070678e1514a4aed5aef86c","quote":"<KB 2013-12-15/58, art. 3, 002; Inwerkingtreding : 01-05-2014>"},{"id":"e27","sourceId":"astrid-safety-commission-royal-decree-2008-07-25","passageId":"p-2070678e1514a4aed5aef86c","quote":"Bij stilzitten van de bevoegde overheid kan de commissie op eigen initiatief het dossier bedoeld in"},{"id":"e29","sourceId":"astrid-safety-commission-royal-decree-2008-07-25","passageId":"p-2070678e1514a4aed5aef86c","quote":"De bevoegde overheid vermeldt in het dossier de termijn waarbinnen de overheid de stedenbouwkundige vergunning dient af te leveren."},{"id":"e32","sourceId":"astrid-safety-commission-royal-decree-2008-07-25","passageId":"p-2070678e1514a4aed5aef86c","quote":"de beschrijving van het gebouw, met inbegrip van de plannen;"}],"actor":{"text":"The authority that received a planning-permit application for a new construction or infrastructure work falling under the criteria of the royal decree referred to in art. 22 of the ASTRID Act.","evidenceIds":["e17"]},"action":{"text":"Compiles a dossier on the works and sends it to the safety commission without delay; the dossier contains the description of the building including the plans, the description of the works subject to the permit, the reception capacity in persons, the activities organised and the evaluation of the risks, and states the term within which the authority must deliver the planning permit.","evidenceIds":["e17","e32","e29","e26"]},"conditions":[{"text":"The works fall under the criteria of the royal decree of 15 December 2013 (new and large works).","evidenceIds":["e17","e22"]},{"text":"If the competent authority remains inactive, the commission may compile the dossier on its own initiative; the commission may request any useful information from the bouwheer and the authority (art. 8, § 2).","evidenceIds":["e27","e18"]},{"text":"The ASTRID Act itself says only that the works 'must be submitted' to a safety commission, in the passive, without naming who submits them.","evidenceIds":["e1","e8"]}],"timing":[{"text":"The procedure of art. 8 of the royal decree of 25 July 2008 applies in the wording given by the royal decree of 15 December 2013 from 1 May 2014.","evidenceIds":["e26"]}],"limitations":["Research package rq-371ff573dd714cf19001db6c79edbbf5. Real article: art. 265 of the Programme Act (I) 2006, adding paragraphs to art. 22 of the Act of 8 June 1998 on radio communication of emergency and security services.","Current text read in the Justel consolidation of the ASTRID Act (astrid-act-1998, text updated to 25 September 2018): art. 22 keeps the paragraphs added in 2006, with one change, 'bouwheer' replaced by 'eigenaar van de voormelde bouw- en infrastructuurwerken' by the Act of 15 July 2018 (art. 1, in force 5 October 2018). Justel lists no later amendment of the Act. The implementing royal decrees are archived and read for the procedure and criteria: royal decree of 25 July 2008 on the safety commission (astrid-safety-commission-royal-decree-2008-07-25, arts. 8 and 9, art. 8 as amended by the royal decree of 15 December 2013, in force 1 May 2014) and royal decree of 15 December 2013 on the criteria (astrid-coverage-criteria-royal-decree-2013-12-15, art. 1). The royal decrees still name the bouwheer; whether they were adapted to the 2018 change to the owner was not verified. The date is corroborated by art. 4 of the 2013 decree and its publication on 4 February 2014; the official FPS Interior 2023 consolidation confirms the amendments took effect on 1 May 2014.","The extracted text renders accented characters and the section and degree signs as a replacement character; quotes keep it or stop before it, so article numbers such as 2° are partly paraphrased in the claims.","Royal decree of 25 July 2008 (astrid-safety-commission-royal-decree-2008-07-25), art. 8 as amended by the royal decree of 15 December 2013 (in force 1 May 2014); the decree still names the bouwheer; whether it was adapted to the 2018 change to the owner was not verified.","For Flie: concerns permitting authorities, not contractors; documentation only.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-15: created as an atomic successor of lk-1a816371-209e-4a16-9ce1-baeef27d87e8, split because the GPT-6.2 final review of 14 December (ATOMICITY, SPLIT disposition) found that record conflated the owner's conditional installation and maintenance duty with the permitting authority's dossier duty and the safety commission's assessment and decision, which have different actors and triggers."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1a816371-209e-4a16-9ce1-baeef27d87e8","evidenceIds":["e17"],"note":"Atomic successor: the permitting authority's dossier and transmission duty (royal decree of 25 July 2008, art. 8), which the original listed inside the owner's action."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-01","evidenceIds":["e26"],"note":"Art. 8 has its present wording since 1 May 2014 (royal decree of 15 December 2013). The 2018 change of art. 22 of the ASTRID Act concerns only who bears the installation duty (owner instead of the \"bouwheer\"), which this record does not state."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8c37a201-5531-4c46-99d3-0c6b9bcab3e8

- inputSha256: `da333f1a365f6d128ff9c49dcf7b7d37d50aa3a8c776ce1d14406e580210baa6`
- dependencyDigests: `{"lk-221ed8f8-4180-402c-9afc-dbee2253f082": "5f4f22f1a7c527928a61fdbdee5b67556dd85de9a49b89361331443b58844447"}`
- passages: programme-act-2006-12-27/p-dd8e00660d3be5c3fae0beae (context), programme-act-2006-12-27/p-2447abbd8214799f21cc9463 (cited), programme-act-2006-12-27/p-bc2163bc961b200e72a322c6 (context), programme-act-2006-12-27/p-2580b30d47aef9daa76dee34 (context), programme-act-2006-12-27/p-ffd948d6158d0332701825ef (cited), programme-act-2006-12-27/p-94bf4ad3df8fccfbc363b83f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c37a201-5531-4c46-99d3-0c6b9bcab3e8","kind":"obligation","title":"Programme Act (I) of 27 December 2006 art. 125, § 4: the asbestos victim and the victim's dependants give Fedris all information needed to exercise its subrogation right, and the victim submits any agreement with the debtor of the compensation to the Fund for approval beforehand","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-2447abbd8214799f21cc9463","quote":"Het slachtoffer en zijn rechthebbenden dienen [2 Fedris]2 alle voor de uitoefening van dit recht nodige informatie te verstrekken."},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-2447abbd8214799f21cc9463","quote":"De Koning kan de nadere regels van deze verplichting bepalen."},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-2447abbd8214799f21cc9463","quote":"Het slachtoffer moet het Fonds vooraf elke overeenkomst tussen hem en de schuldenaar van de schadeloosstelling voor akkoord voorleggen."},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-2447abbd8214799f21cc9463","quote":"(2)<KB 2017-11-23/22, art. 227, 032; Inwerkingtreding : 01-01-2017>"},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-ffd948d6158d0332701825ef","quote":"Dit hoofdstuk treedt in werking op 1 april 2007 met uitzondering van de artikelen 116, 2"}],"actor":{"text":"A victim of an asbestos disease compensated by the Asbestos Fund, and the victim's dependants.","evidenceIds":["e1","e3"]},"action":{"text":"Give Fedris all information needed to exercise its right of subrogation under § 3; the victim submits every agreement between the victim and the debtor of the compensation to the Fund for approval beforehand.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The King may set detailed rules for the information duty; whether such rules were adopted was not checked.","evidenceIds":["e2"]}],"timing":[{"text":"In force from 1 April 2007 with the rest of the chapter (art. 133, first paragraph); 'Fedris' replaced the earlier body in § 4 from 1 January 2017 (royal decree of 23 November 2017, art. 227). The prior approval must be obtained before the agreement.","evidenceIds":["e5","e4","e3"]}],"limitations":["Split in LR5 from lk-fec0c2b8-a81c-4fb9-8938-0a900c0476b7; passages p-2447abbd8214799f21cc9463 (art. 125) and p-ffd948d6158d0332701825ef (art. 133).","Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. It is legislation (an Act), so no generally-binding royal decree is involved.","Currency: the archived Justel text of the Programme Act (I) of 27 December 2006 is updated to 4 June 2024. A search of later archived acts on 16 December 2026 (among them the various-tax act of 18 December 2025 and the criminal-code harmonisation acts of 3 and 30 March 2026, which mention the Act of 5 May 2019 or the Programme Act) found no amendment to art. 125; this is not a full currency check against the Official Gazette.","The text names no sanction for a missing approval; the consequence of an agreement made without it is unknown here. The implementing royal decree of 11 May 2007 (asbestos-fund-royal-decree-2007-05-11) was not searched for rules under the second sentence.","The extracted text renders accented characters and the section and degree signs as a replacement character; quotes keep it or stop before it, so article numbers such as 2° are partly paraphrased in the claims.","For Flie: an employer that settles with an asbestos victim should expect the Fund's prior approval to be required on the victim's side; no direct feature.","LR5 improvement 2026-12-16: new record from the split of lk-fec0c2b8-a81c-4fb9-8938-0a900c0476b7 (initial reviews run-lr5-opus-w15-9e77-a f1 and run-lr5-opus-w15-9e77-b f1): the victim's information and prior-approval duties are a separate rule.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-fec0c2b8-a81c-4fb9-8938-0a900c0476b7","evidenceIds":["e3"],"note":"Atomic successor: art. 125, § 4 (victim's information and prior-approval duties)."},{"type":"DEPENDS_ON","target":"lk-221ed8f8-4180-402c-9afc-dbee2253f082","evidenceIds":["e1"],"note":"The information serves the subrogation right of § 3 stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e4"],"note":"The amendment note under article 125 of the Programme Act of 27 December 2006 gives 1 January 2017 for the change of § 4 that names Fedris (Royal Decree of 23 November 2017, article 227). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a322e43e-741e-4047-87ae-9f13d4d84f86

- inputSha256: `bdc1ef7231321ae631e9a26c8061f64043d5693ecebce27e6c5720c346253497`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-fbb20b225562a202705bfb59 (cited), programme-act-2006-12-27/p-aeeef0ced697c0a0d1007aa8 (cited), programme-act-2006-12-27/p-551e07b5f5dfff13ca796013 (cited), programme-act-2006-12-27/p-53f4d577d01610752fb647a8 (context), programme-act-2006-12-27/p-ae098b2f87ecc456bec4bbb1 (context), programme-act-2006-12-27/p-32fb0c4d6e5f9900838228e4 (cited), programme-act-2006-12-27/p-ebf4260176f58a6228b75671 (context), programme-act-2006-12-27/p-2451785af2eaf4b45001c283 (cited), programme-act-2006-12-27/p-577b34ffebd96c6c280f17ec (context), limosa-royal-decree-2007-03-20/p-7fb2897352be7e2694df91f9 (context), limosa-royal-decree-2007-03-20/p-d4495f87122afadeb081cf88 (cited), limosa-royal-decree-2007-03-20/p-023be845464bc5a72615278a (context), limosa-royal-decree-2007-03-20/p-3ce913fdb589965d704d949f (context), limosa-royal-decree-2007-03-20/p-7eba38c3e8d5524148ea23f7 (cited), limosa-royal-decree-2007-03-20/p-6db3443ed1bdfcc1fd2c2304 (context), limosa-royal-decree-2007-03-20/p-b43b63788e420f6c6a4a32e6 (context), limosa-royal-decree-2007-03-20/p-37df9272ebb51d2fc1e540d9 (cited), limosa-royal-decree-2007-03-20/p-33a20ccffeca2ab946a4ff73 (context), limosa-royal-decree-2007-03-20/p-f67faf5d2ec97be97c762f2c (context), limosa-royal-decree-2007-03-20/p-b70c63f626fb5743a6c2a04e (cited), limosa-royal-decree-2007-03-20/p-c78c15240845e3e908efda69 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a322e43e-741e-4047-87ae-9f13d4d84f86","kind":"obligation","title":"Programme Act (I) 2006 arts. 139-140 (consolidated, trainee paragraph repealed from 1 July 2013): employer of a posted employee makes the electronic Limosa declaration to RSZ before employment starts, with fax or letter fallback, receipt and a new declaration before an extended posting's declared end; categories excluded by the royal decree of 20 March 2007 art. 1 make no declaration","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-aeeef0ced697c0a0d1007aa8","quote":"Voorafgaandelijk aan de tewerkstelling van een werknemer gedetacheerd op het Belgische grondgebied moet zijn werkgever of een aangestelde of zijn lasthebber bij de Rijksdienst voor Sociale Zekerheid een elektronische melding doen"},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-aeeef0ced697c0a0d1007aa8","quote":"in de onmogelijkheid verkeren om deze melding via elektronische weg te doen, mogen zij deze zenden per fax of per brief"},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-aeeef0ced697c0a0d1007aa8","quote":"Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt de aangever een ontvangstbewijs"},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-aeeef0ced697c0a0d1007aa8","quote":"De Koning bepaalt binnen welke termijn een voorafgaande melding kan worden geannuleerd."},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-aeeef0ced697c0a0d1007aa8","quote":"Indien de detachering langer duurt dan de initieel gemelde duur, moet de aangever, voorafgaand aan het einde van de gemelde duur, een nieuwe melding doen."},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-aeeef0ced697c0a0d1007aa8","quote":"(1)<W 2013-11-11/03, art. 4, 017; Inwerkingtreding : 01-07-2013>"},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-551e07b5f5dfff13ca796013","quote":"De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 139 moeten worden opgenomen."},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-551e07b5f5dfff13ca796013","quote":"De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze groepen gegevens."},{"id":"e9","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"gedetacheerde werknemers : de personen bedoeld in punt 1"},{"id":"e10","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi"},{"id":"e11","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"zijn aangeworven in een ander land dan Belgi"},{"id":"e12","sourceId":"programme-act-2006-12-27","passageId":"p-fbb20b225562a202705bfb59","quote":"de gedetacheerde werknemers en op hun werkgevers;"},{"id":"e13","sourceId":"programme-act-2006-12-27","passageId":"p-fbb20b225562a202705bfb59","quote":"De Koning kan, in voorkomend geval, onder de voorwaarden die Hij bepaalt,"},{"id":"e14","sourceId":"programme-act-2006-12-27","passageId":"p-2451785af2eaf4b45001c283","quote":"Dit hoofdstuk treedt in werking op 1 april 2007."},{"id":"e15","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"van gedetacheerde werknemers worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :"},{"id":"e16","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"tenzij deze werknemers cabotageactiviteiten op het Belgisch grondgebied verrichten"},{"id":"e17","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;"},{"id":"e18","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"mits hun verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;"},{"id":"e19","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-7eba38c3e8d5524148ea23f7","quote":"In de zin van dit besluit wordt verstaan onder activiteiten in de bouwsector : alle activiteiten in de bouwsector die betrekking hebben op van nature onroerende goederen of op onroerende goederen door incorporatie"},{"id":"e20","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-37df9272ebb51d2fc1e540d9","quote":"Indien de detachering niet plaatsvindt in de gemelde periode, moet de aangever zijn melding annuleren"},{"id":"e21","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-37df9272ebb51d2fc1e540d9","quote":"(1)<KB 2013-03-19/01, art. 3, 003; Inwerkingtreding : 01-07-2013>"},{"id":"e22","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-b70c63f626fb5743a6c2a04e","quote":"tekstbijwerking tot 10-11-2022"},{"id":"e23","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"(1)<KB 2022-07-30/07, art. 2, 008; Inwerkingtreding : 02-02-2022>"}],"actor":{"text":"The employer of an employee posted to Belgian territory, or the employer's appointee or agent. A posted employee works in Belgium temporarily or partly and either usually works in one or more other countries or was recruited outside Belgium (art. 137, 2°).","evidenceIds":["e1","e9","e10","e11","e12"]},"action":{"text":"Before the posted employee starts work in Belgium, makes an electronic prior declaration (Limosa) to RSZ containing the data groups set by the King, whose content RSZ defines.","evidenceIds":["e1","e7","e8"]},"conditions":[{"text":"If electronic filing is impossible, the declaration may be sent by fax or letter under RSZ's arrangements; the declarant receives an acknowledgement of receipt once the declaration is made.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Royal decree of 20 March 2007 art. 1 (made under art. 138, second paragraph) excludes these categories of posted employees and their employers from the whole chapter, so no declaration is due for them: 1° international transport of persons or goods, unless the employees carry out cabotage in Belgium in a sector other than road transport; 2° initial assembly or first installation of supplied goods by the supplier's qualified staff for at most eight days, which does not apply to activities in the construction sector as defined in art. 10 (works on immovable property such as excavation, building, fitting out, renovation, repair, maintenance, demolition); 3° specialised technicians of a foreign employer doing urgent maintenance or repair of machines or equipment their employer supplied, for a stay of at most 5 days per calendar month; 4° scientific congresses; 5° closed meetings (at most 60 days per calendar year and 20 consecutive days per meeting); 6°-11° public-service employees, staff of international public-law institutions, diplomatic and consular missions, international sports competitions (at most 3 months a year), internationally renowned artists (at most 21 days a quarter) and visiting researchers (at most 3 months a year). Records: lk-64f26606-534d-467d-889d-16e7930340c6 (1°-5°) and the successors of the split lk-d2e06824-c770-4fa7-b0c5-45f93ca6e68b (6°-11°).","evidenceIds":["e13","e15","e16","e17","e18","e19","e22"]}],"timing":[{"text":"Declaration before the start of employment; if the posting lasts longer than declared, a new declaration before the end of the declared period. Art. 139 lets the King set the period within which a declaration can be cancelled; the royal decree of 20 March 2007 art. 6 (from 1 July 2013) sets no period but requires the declarant to cancel the declaration if the posting does not take place in the declared period (lk-bf2d3057-78d6-42a9-af4b-28b21dd8ed4d).","evidenceIds":["e1","e4","e5","e20","e21"]},{"text":"Chapter VIII applies from 1 April 2007; the former second paragraph on trainees and the trainee references were removed by the Act of 11 November 2013 with effect from 1 July 2013.","evidenceIds":["e6","e14"]}],"limitations":["Research package rq-fbf987722ea19012b386c1fe76c63551. Real articles: art. 139 and art. 140, read with the definitions in art. 137 and the scope in art. 138 (context passages outside the package).","Sources: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024, and Justel consolidated text of the royal decree of 20 March 2007 executing its Chapter 8 (dossier 2007-03-20/31), text updated to 10 November 2022 (headers of the archived copies); amendments after those dates were not checked. The Act is legislation; the royal decree executes it and is generally binding.","Existing propositions lk-13331255, lk-ad11ec94, lk-5f11f32e and lk-ba69f4f9 read the same articles in the original 2006 Gazette text (source programme-act-2006-limosa, SUPERSEDED). This proposition records the consolidated text: the trainee paragraph and trainee references no longer appear. It is not a duplicate of the trainee proposition, which describes repealed text.","Infringements are detected and sanctioned under the Social Penal Code (art. 156, passage p-65b7ad063f5d0db8646f82b7, context); sanction levels were not checked here.","The extracted text renders accented characters and the section and degree signs as a replacement character; quotes keep it or stop before it, so article numbers such as 2° are partly paraphrased in the claims.","For Flie: a company that posts its own workers to Belgium from abroad, or receives posted workers, needs the Limosa receipt (L-1) before work starts and a new declaration when a posting is extended. Flie should not claim a declaration was made without RSZ's receipt.","lk-99b7f10a-841d-49bc-8c25-5127eca62621 also reads the consolidated art. 139, with RSZ instructions 2026/4 as explanation; the two overlap. This record is the statute-only reading of arts. 139-140 with the royal decree; no typed relationship is recorded (schema 1.1.0).","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w13-8ada-a/-b) found that the exclusions were left as an unread delegation although the royal decree of 20 March 2007 is archived. The exception now states the art. 1 exclusions (with the construction carve-out of the eight-day assembly exclusion, art. 10), the timing adds the art. 6 duty to cancel, the source line names the decree, and the overlap with lk-99b7f10a is noted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-02-02","evidenceIds":["e23"],"note":"The current wording of article 1, 1° of the Limosa Royal Decree of 20 March 2007 has effect from 2 February 2022; the amending decree is dated 30 July 2022. This is the latest start among the texts relied on. The reporting duty in the Programme Act of 27 December 2006 is older, so an earlier wording applied before this date. Any social security web page cited is undated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### privacy-act-2018 p-603efce9e299c0f04265285e (context by lk-4498f97d-836d-4a61-a001-8927131cf47c, lk-7d1bc145-bbaf-46e6-b04c-1f9c52ba88ef)

```text
Art. 9. In uitvoering van artikel 9.4 van de Verordening neemt de verwerkingsverantwoordelijke, bij de verwerking van genetische, biometrische of gezondheidsgegevens, bovendien de volgende maatregelen :
1° hij of, in voorkomend geval, de verwerker wijst de categorieën van personen die toegang hebben tot de persoonsgegevens, aan waarbij hun hoedanigheid ten opzichte van de verwerking van de betrokken gegevens nauwkeurig wordt omschreven;
2° hij of, in voorkomend geval, de verwerker houdt de lijst van de aldus aangewezen categorieën van personen ter beschikking houden van de bevoegde toezichthoudende autoriteit;
3° hij zorgt ervoor dat de aangewezen personen door een wettelijke of statutaire verplichting, of door een evenwaardige contractuele bepaling ertoe gehouden zijn het vertrouwelijk karakter van de betrokken gegevens in acht te nemen.
```

### privacy-act-2018 p-73580544296c7dd00f07dcc2 (cited by lk-4498f97d-836d-4a61-a001-8927131cf47c, lk-7d1bc145-bbaf-46e6-b04c-1f9c52ba88ef)

```text
Art. 10. § 1. In uitvoering van artikel 10 van de Verordening wordt de verwerking van persoonsgegevens betreffende strafrechtelijke veroordelingen en strafrechtelijke inbreuken of daarmee verband houdende veiligheidsmaatregelen uitgevoerd :
1° door natuurlijke personen of door privaatrechtelijke of publiekrechtelijke rechtspersonen voor zover dat noodzakelijk is voor het beheer van hun eigen geschillen; of
2° door advocaten of andere juridische raadgevers in zoverre de verdediging van de belangen van hun cliënten dit vereist; of
3° door andere personen, indien de verwerking noodzakelijk is voor redenen van zwaarwegend algemeen belang voor het vervullen van taken van algemeen belang die door of krachtens een wet, een decreet, een ordonnantie of het recht van de Europese Unie zijn vastgesteld; of
4° voor zover de verwerking noodzakelijk is voor wetenschappelijk, historisch of statistisch onderzoek of met het oog op archivering; of
5° indien de betrokkene uitdrukkelijke schriftelijke toestemming heeft gegeven voor de verwerking van die persoonsgegevens voor een of meer welbepaalde doeleinden en de verwerking tot die doeleinden blijft beperkt; of
6° indien de verwerking betrekking heeft op de persoonsgegevens die kennelijk door de betrokkene op eigen initiatief openbaar zijn gemaakt voor een of meer welbepaalde doeleinden en de verwerking tot die doeleinden blijft beperkt.
§ 2. De verwerkingsverantwoordelijke en, in voorkomend geval, de verwerker stellen een lijst op van de categorieën van personen die toegang hebben tot de persoonsgegevens, met een beschrijving van hun hoedanigheid ten opzichte van de verwerking van de beoogde gegevens. Deze lijst wordt ter beschikking gehouden van de bevoegde toezichthoudende autoriteit.
De verwerkingsverantwoordelijke en, in voorkomend geval, de verwerker zorgen dat de aangewezen personen door een wettelijke of statutaire verplichting, of door een evenwaardige contractuele bepaling, ertoe gehouden zijn het vertrouwelijke karakter van de betrokken gegevens in acht te nemen.
```

### privacy-act-2018 p-8af5fcf072f205e6471c4881 (context by lk-4498f97d-836d-4a61-a001-8927131cf47c, lk-7d1bc145-bbaf-46e6-b04c-1f9c52ba88ef)

```text
Art. 10/1. [1 § 1. In toepassing van artikel 125, § 1, 1°, van de wet van 13 juni 2005 betreffende de elektronische communicatie en onverminderd de toepassing van de Verordening en deze wet, is de registratie van elektronische communicatie en de daarmee verband houdende verkeersgegevens uitgevoerd in het legale zakelijke verkeer ten bewijze van een commerciële transactie of van een andere zakelijke communicatie toegestaan, op voorwaarde dat de bij de communicatie betrokken partijen vóór de registratie op de hoogte gebracht worden van de registratie, de precieze doeleinden ervan en de duur van de opslag van de registratie.
De in het eerste lid bedoelde gegevens worden gewist uiterlijk op het einde van de periode waarbinnen de transactie in rechte kan worden aangevochten.
§ 2. In toepassing van artikel 125, § 1, 1°, van de wet van 13 juni 2005 betreffende de elektronische communicatie en onverminderd de toepassing van de Verordening en deze wet is het kennisnemen en registreren van elektronische communicatie en de verkeersgegevens met als enig doel de kwaliteit van de dienstverlening in callcenters te controleren, toegestaan, op voorwaarde dat de personen die werkzaam zijn in het callcenter op voorhand op de hoogte gebracht worden van de mogelijkheid tot kennisnemen en registreren, het precieze doel ervan en de duur van bewaring van de geregistreerde communicatie en gegevens. Die gegevens mogen ten hoogste gedurende één maand worden bewaard.]1
----------
(1)<Ingevoegd bij W 2021-12-21/05, art. 255, 003; Inwerkingtreding : 10-01-2022>
```

### gdpr-2016-679 p-badb9f7c819a6271f9a94245 (context by lk-4498f97d-836d-4a61-a001-8927131cf47c)

```text
i)
de verwerking is noodzakelijk om redenen van algemeen belang op het gebied van de volksgezondheid, zoals bescherming tegen ernstige grensoverschrijdende gevaren voor de gezondheid of het waarborgen van hoge normen inzake kwaliteit en veiligheid van de gezondheidszorg en van geneesmiddelen of medische hulpmiddelen, op grond van Unierecht of lidstatelijk recht waarin passende en specifieke maatregelen zijn opgenomen ter bescherming van de rechten en vrijheden van de betrokkene, met name van het beroepsgeheim;
j)
de verwerking is noodzakelijk met het oog op archivering in het algemeen belang, wetenschappelijk of historisch onderzoek of statistische doeleinden overeenkomstig artikel 89, lid 1, op grond van Unierecht of lidstatelijk recht, waarbij de evenredigheid met het nagestreefde doel wordt gewaarborgd, de wezenlijke inhoud van het recht op bescherming van persoonsgegevens wordt geëerbiedigd en passende en specifieke maatregelen worden getroffen ter bescherming van de grondrechten en de belangen van de betrokkene.
3. De in lid 1 bedoelde persoonsgegevens mogen worden verwerkt voor de in lid 2, punt h), genoemde doeleinden wanneer die gegevens worden verwerkt door of onder de verantwoordelijkheid van een beroepsbeoefenaar die krachtens Unierecht of lidstatelijk recht of krachtens door nationale bevoegde instanties vastgestelde regels aan het beroepsgeheim is gebonden, of door een andere persoon die eveneens krachtens Unierecht of lidstatelijk recht of krachtens door nationale bevoegde instanties vastgestelde regels tot geheimhouding is gehouden.
4. De lidstaten kunnen bijkomende voorwaarden, waaronder beperkingen, met betrekking tot de verwerking van genetische gegevens, biometrische gegevens of gegevens over gezondheid handhaven of invoeren.
```

### gdpr-2016-679 p-9f2240b8152a5e63d28971b0 (cited by lk-4498f97d-836d-4a61-a001-8927131cf47c)

```text
Artikel 10
Verwerking van persoonsgegevens betreffende strafrechtelijke veroordelingen en strafbare feiten
Persoonsgegevens betreffende strafrechtelijke veroordelingen en strafbare feiten of daarmee verband houdende veiligheidsmaatregelen mogen op grond van artikel 6, lid 1, alleen worden verwerkt onder toezicht van de overheid of indien de verwerking is toegestaan bij Unierechtelijke of lidstaatrechtelijke bepalingen die passende waarborgen voor de rechten en vrijheden van de betrokkenen bieden. Omvattende registers van strafrechtelijke veroordelingen mogen alleen worden bijgehouden onder toezicht van de overheid.
```

### gdpr-2016-679 p-7e74b385b64091551650f5c9 (context by lk-4498f97d-836d-4a61-a001-8927131cf47c)

```text
Artikel 11
Verwerking waarvoor identificatie niet is vereist
1. Indien de doeleinden waarvoor een verwerkingsverantwoordelijke persoonsgegevens verwerkt, niet of niet meer vereisen dat hij een betrokkene identificeert, is hij niet verplicht om, uitsluitend om aan deze verordening te voldoen, aanvullende gegevens ter identificatie van de betrokkene bij te houden, te verkrijgen of te verwerken.
2. Wanneer de verwerkingsverantwoordelijke in de in lid 1 van dit artikel bedoelde gevallen kan aantonen dat hij de betrokkene niet kan identificeren, stelt hij de betrokkene daarvan indien mogelijk in kennis. In dergelijke gevallen zijn de artikelen 15 tot en met 20 niet van toepassing, behalve wanneer de betrokkene, met het oog op de uitoefening van zijn rechten uit hoofde van die artikelen, aanvullende gegevens verstrekt die het mogelijk maken hem te identificeren.
HOOFDSTUK III
Rechten van de betrokkene
Afdeling 1
Transparantie en regelingen
```

### privacy-act-2018 p-b5d98621ecd749c2b646b1b0 (context by lk-4498f97d-836d-4a61-a001-8927131cf47c, lk-7d1bc145-bbaf-46e6-b04c-1f9c52ba88ef, lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Art. 5. De definities van de Verordening zijn van toepassing.
Voor de toepassing van deze wet wordt verstaan onder "overheid" :
1° de Federale Staat, de deelstaten en lokale overheden;
2° de rechtspersonen van publiek recht die van de Federale Staat, de deelstaten of lokale overheden afhangen;
3° de personen, ongeacht hun vorm en aard, die :
- opgericht zijn met het specifieke doel te voorzien in behoeften van algemeen belang die niet van industriële of commerciële aard zijn; en
- rechtspersoonlijkheid hebben; en
- waarvan hetzij de activiteiten in hoofdzaak door de overheden of instellingen vermeld in de bepalingen onder 1° of 2°, worden gefinancierd, hetzij het beheer onderworpen is aan toezicht door deze overheden of instellingen, hetzij de leden van het bestuursorgaan, leidinggevend orgaan of toezichthoudend orgaan voor meer dan de helft door deze overheden of instellingen zijn aangewezen;
4° de verenigingen bestaande uit één of meer overheden als bedoeld in de bepalingen onder 1°, 2° of 3°.
TITEL 1. - De bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens
HOOFDSTUK I. - Algemene bepaling
```

### privacy-act-2018 p-08d774e8e8b3e5707d4eff58 (cited by lk-4498f97d-836d-4a61-a001-8927131cf47c, lk-7d1bc145-bbaf-46e6-b04c-1f9c52ba88ef)

```text
Art. 6. Onverminderd bijzondere bepalingen, geeft deze titel uitvoering aan de Verordening.
HOOFDSTUK II. - Beginselen van verwerking
```

### privacy-act-2018 p-45546c2627a74f9236685a40 (context by lk-4498f97d-836d-4a61-a001-8927131cf47c, lk-7d1bc145-bbaf-46e6-b04c-1f9c52ba88ef)

```text
Art. 7. In uitvoering van artikel 8.1 van de Verordening is de verwerking van de persoonsgegevens van een kind met betrekking tot een rechtstreeks aanbod van diensten van de informatiemaatschappij aan een kind, rechtmatig indien de toestemming verleend wordt door kinderen van 13 jaar of ouder.
Wanneer deze verwerking betrekking heeft op de persoonsgegevens van een kind jonger dan 13 jaar, is die slechts rechtmatig indien de toestemming wordt verleend door de wettelijke vertegenwoordiger van dit kind.
```

### privacy-act-2018 p-f2ef6d307d1a8e4e246cb8ea (context by lk-4498f97d-836d-4a61-a001-8927131cf47c, lk-7d1bc145-bbaf-46e6-b04c-1f9c52ba88ef, lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Art. 3. Het vrije verkeer van persoonsgegevens wordt noch beperkt noch verboden om redenen die verband houden met de bescherming van natuurlijke personen ten aanzien van de verwerking van persoonsgegevens.
In het bijzonder kan de uitwisseling van persoonsgegevens tussen de verwerkingsverantwoordelijken, de bevoegde overheden, de diensten, organen en de ontvangers bedoeld in de titels 1 tot 3 van deze wet en die binnen het kader van de doelstellingen bedoeld in artikel 23.1.a) tot h), van de Verordening handelen, niet worden beperkt noch verboden omwille van dergelijke redenen.
Een beperking of verbod kan evenwel plaatsvinden indien er een hoog risico bestaat dat de uitwisseling van gegevens zou leiden tot het omzeilen van deze wet.
```

### privacy-act-2018 p-8b8065743395230c54491edd (cited by lk-4498f97d-836d-4a61-a001-8927131cf47c, lk-7d1bc145-bbaf-46e6-b04c-1f9c52ba88ef, lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Art. 4. § 1. Deze wet is van toepassing op de verwerking van persoonsgegevens in het kader van de activiteiten van een vestiging van een verwerkingsverantwoordelijke of een verwerker op het Belgische grondgebied, ongeacht of de verwerking al dan niet op het Belgische grondgebied plaatsvindt.
§ 2. Deze wet is van toepassing op de verwerking van persoonsgegevens van betrokkenen die zich op het Belgische grondgebied bevinden, door een niet in de Europese Unie gevestigde verwerkingsverantwoordelijke of verwerker, wanneer de verwerking verband houdt met :
1° het aanbieden van goederen of diensten aan deze betrokkenen op het Belgische grondgebied, ongeacht of een betaling door de betrokkenen is vereist; of
2° het monitoren van het gedrag van deze personen, voor zover dit gedrag op het Belgische grondgebied plaatsvindt.
§ 3. In afwijking van paragraaf 1, wanneer de verwerkingsverantwoordelijke gevestigd is in een lidstaat van de Europese Unie en beroep doet op een verwerker met vestiging op het Belgische grondgebied is het recht van de lidstaat in kwestie van toepassing op de verwerker voor zover de verwerking plaatsvindt op het grondgebied van deze lidstaat.
§ 4. Deze wet is van toepassing op de verwerking van persoonsgegevens door een verwerkingsverantwoordelijke die niet op het Belgische grondgebied is gevestigd, maar op een plaats waar krachtens het internationaal publiekrecht het Belgische recht van toepassing is.
```

### privacy-act-2018 p-4e45a3f582a2fc1f704de13e (context by lk-4498f97d-836d-4a61-a001-8927131cf47c, lk-56a3a561-77c3-4583-8142-9fce101c9ece, lk-7c3e5aa5-6b47-4b1a-b935-c0213e30a0ad, lk-7d1bc145-bbaf-46e6-b04c-1f9c52ba88ef, lk-99b692b6-083c-4646-b092-4616c441d3f7, lk-ba0a34bc-97a1-48f7-ad5d-bd4229fdf3dc, lk-e550afa5-7e37-4ec5-af33-cbb38dd7b43a, lk-fda0a9ac-fc50-4710-bcd8-fb5612f637be)

```text
Artikel 15, § 3, van de wet van 25 december 2016 betreffende de verwerking van passagiersgegevens wordt opgeheven.
HOOFDSTUK III. - Inwerkingtreding en overgangsbepalingen
```

### privacy-act-2018 p-b3881941a63e92065c607bb6 (cited by lk-4498f97d-836d-4a61-a001-8927131cf47c, lk-56a3a561-77c3-4583-8142-9fce101c9ece, lk-7c3e5aa5-6b47-4b1a-b935-c0213e30a0ad, lk-7d1bc145-bbaf-46e6-b04c-1f9c52ba88ef, lk-99b692b6-083c-4646-b092-4616c441d3f7, lk-ba0a34bc-97a1-48f7-ad5d-bd4229fdf3dc, lk-e550afa5-7e37-4ec5-af33-cbb38dd7b43a, lk-fda0a9ac-fc50-4710-bcd8-fb5612f637be)

```text
Art. 281. Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt.
In afwijking van het eerste lid treedt artikel 20 in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van zes maanden die ingaat de dag na de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### privacy-act-2018 p-b904f9a5f8332dbb9aac4477 (cited by lk-4498f97d-836d-4a61-a001-8927131cf47c, lk-56a3a561-77c3-4583-8142-9fce101c9ece, lk-7c3e5aa5-6b47-4b1a-b935-c0213e30a0ad, lk-7d1bc145-bbaf-46e6-b04c-1f9c52ba88ef, lk-99b692b6-083c-4646-b092-4616c441d3f7, lk-ba0a34bc-97a1-48f7-ad5d-bd4229fdf3dc, lk-e550afa5-7e37-4ec5-af33-cbb38dd7b43a, lk-fda0a9ac-fc50-4710-bcd8-fb5612f637be)

```text
Art. 282. De wettelijke verplichtingen zoals vastgelegd in de Verordening en in deze wet doen geen afbreuk aan de rechtsgeldigheid van de persoonsgegevensverwerkingen die de verwerkingsverantwoordelijke of de verwerker heeft verricht vóór de inwerkingtreding van voormelde verplichtingen.
```

### privacy-act-2018 p-f73dce51b5e949546d38e9d3 (context by lk-4498f97d-836d-4a61-a001-8927131cf47c, lk-56a3a561-77c3-4583-8142-9fce101c9ece, lk-7c3e5aa5-6b47-4b1a-b935-c0213e30a0ad, lk-7d1bc145-bbaf-46e6-b04c-1f9c52ba88ef, lk-99b692b6-083c-4646-b092-4616c441d3f7, lk-ba0a34bc-97a1-48f7-ad5d-bd4229fdf3dc, lk-e550afa5-7e37-4ec5-af33-cbb38dd7b43a, lk-fda0a9ac-fc50-4710-bcd8-fb5612f637be)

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
Dossiernummer : 2018073046
Naar boven
Naar boven
```

### privacy-act-2018 p-21289a5bc73c89b6f3c174b0 (cited by lk-4498f97d-836d-4a61-a001-8927131cf47c, lk-56a3a561-77c3-4583-8142-9fce101c9ece, lk-7c3e5aa5-6b47-4b1a-b935-c0213e30a0ad, lk-7d1bc145-bbaf-46e6-b04c-1f9c52ba88ef, lk-99b692b6-083c-4646-b092-4616c441d3f7, lk-ba0a34bc-97a1-48f7-ad5d-bd4229fdf3dc, lk-e550afa5-7e37-4ec5-af33-cbb38dd7b43a, lk-fda0a9ac-fc50-4710-bcd8-fb5612f637be)

```text
Titel
2018040581
30 JULI 2018. - Wet betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens(NOTA : Raadpleging van vroegere versies vanaf 05-09-2018 en tekstbijwerking tot 02-04-2026)
Bron: Justitie - Binnenlandse Zaken - Landsverdediging
Publicatie: 5 september 2018
Nummer: 2018040581
bladzijde: 68616
Dossiernummer: 2018-07-30/46
Inwerkingtreding :
5 september 2018 (Art.254) (Art.255) (Art.256) (Art.257) (Art.258) (Art.259) (Art.260 (Art.261) (Art.262) (Art.263) (Art.264) (Art.265) (Art.266) (Art.267) (Art.268) (Art.269) (Art.270) (Art.272) (Art.273) (Art.274) (Art.275) (Art.276) (Art.277) (Art.278) (Art.279) (Art.280) (Art.281) .
1 april 2019 (Art.20)
Deze tekst heeft de volgende teksten gewijzigd:
1993009167 2001009176 2003014296 2017031916 1991009963 2017010166
8 gearchiveerde versies
16 uitvoeringbesluiten
```

### privacy-act-2018 p-63bb77713923fcf94ea31bbd (context by lk-4498f97d-836d-4a61-a001-8927131cf47c, lk-56a3a561-77c3-4583-8142-9fce101c9ece, lk-7c3e5aa5-6b47-4b1a-b935-c0213e30a0ad, lk-7d1bc145-bbaf-46e6-b04c-1f9c52ba88ef, lk-99b692b6-083c-4646-b092-4616c441d3f7, lk-ba0a34bc-97a1-48f7-ad5d-bd4229fdf3dc, lk-e550afa5-7e37-4ec5-af33-cbb38dd7b43a, lk-fda0a9ac-fc50-4710-bcd8-fb5612f637be)

```text
Inhoudstafel
VOORAFGAANDE TITEL. - Inleidende bepalingen
```

### privacy-act-2018 p-7e71b83ac3b3fe58a5c94ef2 (context by lk-4498f97d-836d-4a61-a001-8927131cf47c, lk-7d1bc145-bbaf-46e6-b04c-1f9c52ba88ef)

```text
Art. 283. De internationale overeenkomsten betreffende de doorgifte van persoonsgegevens aan derde landen of internationale organisaties die zijn gesloten vóór 6 mei 2016 en die in overeenstemming zijn met de wet van 8 december 1992 tot bescherming van de persoonlijke levensfeer ten opzichte van de verwerking van persoonsgegevens en het vóór die datum van toepassing zijnde recht van de Europese Unie, blijven van kracht totdat zij worden gewijzigd, vervangen of herroepen.
```

### privacy-act-2018 p-597272f5274d4fceb529737b (context by lk-56a3a561-77c3-4583-8142-9fce101c9ece)

```text
Art. 215. De voorzitter van de rechtbank van eerste aanleg kan toestaan dat zijn beslissing of de samenvatting ervan die hij opstelt, wordt aangeplakt tijdens de door hem bepaalde termijn, zowel buiten als binnen de betrokken inrichtingen, en kan op de wijze die hij gepast acht bevelen dat zijn beschikking of de samenvatting ervan in kranten of op enige andere wijze wordt bekendgemaakt, dit alles op kosten van de in het ongelijk gestelde partij.
De in het eerste lid vermelde maatregelen van openbaarmaking mogen evenwel slechts toegestaan worden indien zij er toe kunnen bijdragen dat de gewraakte daad of de uitwerking ervan ophouden.
```

### privacy-act-2018 p-810a48d443817788bdf19ef1 (cited by lk-56a3a561-77c3-4583-8142-9fce101c9ece, lk-fda0a9ac-fc50-4710-bcd8-fb5612f637be)

```text
Art. 216. Volgend op de in artikel 209 bedoelde vordering kan de eiser een schadevergoeding vorderen overeenkomstig het contractuele of buitencontractuele aansprakelijkheidsrecht.
```

### privacy-act-2018 p-809b7e24d1a3a92695dfe2f3 (cited by lk-56a3a561-77c3-4583-8142-9fce101c9ece, lk-fda0a9ac-fc50-4710-bcd8-fb5612f637be)

```text
Art. 217. Indien onjuiste, onvolledige of niet ter zake dienende persoonsgegevens of persoonsgegevens waarvan de bewaring verboden is, aan derden zijn medegedeeld, of indien een mededeling van persoonsgegevens heeft plaatsgehad na verloop van de tijd waarin de bewaring van die persoonsgegevens toegelaten is, kan de voorzitter van de rechtbank van eerste aanleg gelasten dat de verwerkingsverantwoordelijke, de verwerker, de ontvanger of hun gedelegeerde aan die derden kennis geeft van de beperking van de verwerking of de rectificatie of verwijdering van die persoonsgegevens.
```

### privacy-act-2018 p-d2c972e0482301244bdbdc26 (cited by lk-56a3a561-77c3-4583-8142-9fce101c9ece, lk-99b692b6-083c-4646-b092-4616c441d3f7, lk-ba0a34bc-97a1-48f7-ad5d-bd4229fdf3dc)

```text
Art. 210. Vanaf het moment dat de verwerking bedoeld in artikel 209, persoonsgegevens betreft die worden verwerkt in de loop van een opsporingsonderzoek, van een gerechtelijk onderzoek, een strafrechtelijke procedure voor de bodemrechter of een procedure voor de uitvoering van een strafrechtelijk vonnis, behoort de beslissing over de rectificatie, de wissing of het verbod op gebruik van de persoonsgegevens, of de beperking van de verwerking, echter uitsluitend, naar gelang de fase van de procedure, tot het openbaar ministerie of de bevoegde strafrechter.
```

### privacy-act-2018 p-119221a0f12afff665899838 (cited by lk-56a3a561-77c3-4583-8142-9fce101c9ece, lk-99b692b6-083c-4646-b092-4616c441d3f7, lk-ba0a34bc-97a1-48f7-ad5d-bd4229fdf3dc, lk-e550afa5-7e37-4ec5-af33-cbb38dd7b43a)

```text
Art. 211. § 1. De vordering tot staking wordt ingediend bij verzoekschrift op tegenspraak, overeenkomstig de artikelen 1034ter tot 1034sexies van het Gerechtelijk Wetboek.
§ 2. In afwijking van artikel 624 van hetzelfde Wetboek kan de vordering naar keuze van de eiser worden gebracht voor de voorzitter van de rechtbank van eerste aanleg van :
1° de woonplaats of verblijfplaats van de eiser, indien de eiser of minstens één van de eisers de betrokkene is;
2° de woonplaats, verblijfplaats, zetel of plaats van vestiging van de verweerders of één van de verweerders;
3° de plaats of één van de plaatsen waar een deel of het geheel van de verwerking gebeurt.
Indien de verweerder geen woonplaats, verblijfplaats, zetel of plaats van vestiging in België heeft, wordt de vordering gebracht voor de voorzitter van de rechtbank van eerste aanleg te Brussel.
§ 3. De vordering gegrond op artikel 209 wordt ingesteld door :
1° de betrokkene;
2° de bevoegde toezichthoudende autoriteit.
```

### privacy-act-2018 p-efb5e7fc6e2442d4d3738393 (cited by lk-56a3a561-77c3-4583-8142-9fce101c9ece, lk-99b692b6-083c-4646-b092-4616c441d3f7, lk-ba0a34bc-97a1-48f7-ad5d-bd4229fdf3dc, lk-e550afa5-7e37-4ec5-af33-cbb38dd7b43a)

```text
Art. 212. Behoudens de toepassing van andersluidende bepalingen in internationale verdragen die in België van kracht zijn of in het recht van de Europese Unie, en onverminderd hun internationale rechtsmacht op grond van de bepalingen van het Wetboek van internationaal privaatrecht, hebben de Belgische hoven en rechtbanken in elk geval internationale rechtsmacht voor de in artikel 209 van deze wet bedoelde vorderingen tegen :
1° een verwerkingsverantwoordelijke of een verwerker die op Belgisch grondgebied gevestigd is of een vestiging heeft, wat betreft de verwerking van persoonsgegevens in het kader van de activiteiten van die vestiging, ongeacht de plaats waar de verwerking plaatsvindt;
2° een verwerkingsverantwoordelijke of verwerker die niet op Belgisch grondgebied gevestigd is of een vestiging heeft, wat betreft verwerkingen die gevolgen hebben voor of geheel of gedeeltelijk gericht zijn op betrokkenen die zich op het Belgisch grondgebied bevinden.
```

### privacy-act-2018 p-26c77fde279d2bb96bd05669 (context by lk-56a3a561-77c3-4583-8142-9fce101c9ece, lk-99b692b6-083c-4646-b092-4616c441d3f7, lk-ba0a34bc-97a1-48f7-ad5d-bd4229fdf3dc, lk-fda0a9ac-fc50-4710-bcd8-fb5612f637be)

```text
Art. 218. Indien dwingende redenen bestaan om te vrezen dat bewijselementen die kunnen worden aangevoerd ter ondersteuning van een vordering voorzien in dit hoofdstuk worden verheeld, verdwijnen of ontoegankelijk worden gemaakt, gelast de voorzitter van de rechtbank van eerste aanleg op eenzijdig verzoekschrift elke maatregel ter voorkoming van die verheling, verdwijning of ontoegankelijkheid.
```

### privacy-act-2018 p-1ade23382b809d9b262fbb35 (cited by lk-56a3a561-77c3-4583-8142-9fce101c9ece, lk-7c3e5aa5-6b47-4b1a-b935-c0213e30a0ad, lk-99b692b6-083c-4646-b092-4616c441d3f7, lk-ba0a34bc-97a1-48f7-ad5d-bd4229fdf3dc)

```text
Art. 219. Onverminderd artikel 210 houden de bepalingen van dit hoofdstuk geen beperking in van de bevoegdheid van de rechtbank van eerste aanleg en van de voorzitter van de rechtbank van eerste aanleg zetelend in kort geding.
HOOFDSTUK II. - Vertegenwoordiging van betrokkenen
```

### privacy-act-2018 p-264ffe75aaa351d621def37b (cited by lk-56a3a561-77c3-4583-8142-9fce101c9ece, lk-7c3e5aa5-6b47-4b1a-b935-c0213e30a0ad, lk-99b692b6-083c-4646-b092-4616c441d3f7, lk-ba0a34bc-97a1-48f7-ad5d-bd4229fdf3dc)

```text
Art. 220. § 1. De betrokkene heeft het recht om een orgaan, een organisatie, of een vereniging zonder winstoogmerk de opdracht te geven een klacht namens hem in te dienen en namens hem de administratieve of gerechtelijke beroepen uit te oefenen, hetzij aan de bevoegde toezichthoudende autoriteit, hetzij aan de rechterlijke macht als bepaald in de bijzondere wetten, het Gerechtelijk Wetboek en het Wetboek van strafvordering.
§ 2. Bij de geschillen voorzien in paragraaf 1, moet een orgaan, een organisatie of een vereniging zonder winstoogmerk :
1° op geldige wijze zijn opgericht in overeenstemming met de Belgische wetgeving;
2° rechtspersoonlijkheid bezitten;
3° statutaire doelstellingen van openbaar belang hebben;
4° actief zijn op het gebied van de bescherming van de rechten en vrijheden van de betrokkenen in het kader van de bescherming van de persoonsgegevens en dit sedert ten minste drie jaar.
§ 3. Het orgaan, de organisatie of vereniging zonder winstoogmerk bewijst door de voorlegging van haar activiteitenverslagen of van enig ander stuk, dat zijn activiteit minstens drie jaar effectief is geweest, dat het overeenstemt met haar maatschappelijk doel en dat deze activiteit betrekking heeft op de bescherming van persoonsgegevens.
TITEL 6. - Sancties
HOOFDSTUK I. - Administratieve sancties
```

### privacy-act-2018 p-5c476ae8a8995b15d860c98e (context by lk-7c3e5aa5-6b47-4b1a-b935-c0213e30a0ad, lk-99b692b6-083c-4646-b092-4616c441d3f7, lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Art. 221. § 1. De corrigerende bevoegdheden van de toezichthoudende autoriteit krachtens artikel 58.2 van de Verordening zijn tevens van toepassing op de artikelen 7 tot 10, 20 tot 24, 28 tot 70 van titel 2 en op titel 4 van deze wet.
Onverminderd bijzondere bepalingen, is het eerste lid niet van toepassing op de verwerkingen van door artikel 26, 7°, b), bedoelde bevoegde overheden in de uitoefening van hun rechterlijke taken.
§ 2. Het artikel 83 van de Verordening is niet van toepassing op de overheid en hun aangestelden of gemachtigden, tenzij het gaat om een publiekrechtelijke rechtspersoon die goederen of diensten aanbiedt op een markt.
HOOFDSTUK II. - Strafsancties
```

### gdpr-2016-679 p-1dc638bf19173ffe0ea61d07 (context by lk-7c3e5aa5-6b47-4b1a-b935-c0213e30a0ad)

```text
Artikel 79
Recht om een doeltreffende voorziening in rechte in te stellen tegen een verwerkingsverantwoordelijke of een verwerker
1. Onverminderd andere mogelijkheden van administratief of buitengerechtelijk beroep, waaronder het recht uit hoofde van artikel 77 een klacht in te dienen bij een toezichthoudende autoriteit, heeft elke betrokkene het recht een doeltreffende voorziening in rechte in te stellen indien hij van mening is dat zijn rechten uit hoofde van deze verordening geschonden zijn ten gevolge van een verwerking van zijn persoonsgegevens die niet aan deze verordening voldoet.
2. Een procedure tegen een verwerkingsverantwoordelijke of een verwerker wordt ingesteld bij de gerechten van de lidstaat waar de verwerkingsverantwoordelijke of de verwerker een vestiging heeft. Een dergelijke procedure kan ook worden ingesteld bij de gerechten van de lidstaat waar de betrokkene gewoonlijk verblijft, tenzij de verwerkingsverantwoordelijke of de verwerker een overheidsinstantie van een lidstaat is die optreedt in de uitoefening van het overheidsgezag.
```

### gdpr-2016-679 p-418f012b73025b0112a69a73 (cited by lk-7c3e5aa5-6b47-4b1a-b935-c0213e30a0ad)

```text
Artikel 80
Vertegenwoordiging van betrokkenen
1. De betrokkene heeft het recht een orgaan, organisatie of vereniging zonder winstoogmerk dat of die op geldige wijze volgens het recht van een lidstaat is opgericht, waarvan de statutaire doelstellingen het openbare belang dienen en dat of die actief is op het gebied van de bescherming van de rechten en vrijheden van de betrokkene in verband met de bescherming van diens persoonsgegevens, opdracht te geven de klacht namens hem in te dienen, namens hem de in artikelen 77, 78 en 79 bedoelde rechten uit te oefenen en namens hem het in artikel 82 bedoelde recht op schadevergoeding uit te oefenen, indien het lidstatelijke recht daarin voorziet.
2. De lidstaten kunnen bepalen dat een orgaan, organisatie of vereniging als bedoeld in lid 1 van dit artikel, over het recht beschikt om onafhankelijk van de opdracht van een betrokkene in die lidstaat klacht in te dienen bij de overeenkomstig artikel 77 bevoegde toezichthoudende autoriteit en de in de artikelen 78 en 79 bedoelde rechten uit te oefenen, indien het/zij van mening is dat de rechten van een betrokkene uit hoofde van deze verordening zijn geschonden ten gevolge van de verwerking.
```

### gdpr-2016-679 p-247c4ba1cbed0f826fd3b9ca (context by lk-7c3e5aa5-6b47-4b1a-b935-c0213e30a0ad)

```text
Artikel 81
Schorsing van de procedure
1. Indien een bevoegd gerecht van een lidstaat over informatie beschikt dat bij een gerecht van een andere lidstaat een procedure inzake verwerking betreffende dezelfde aangelegenheid en dezelfde verwerkingsverantwoordelijke of verwerker hangende is, neemt het contact op met dat gerecht in de andere lidstaat om het bestaan van die procedure te verifiëren.
2. Indien een procedure inzake verwerking met betrekking tot dezelfde aangelegenheid en dezelfde verwerkingsverantwoordelijke of verwerker hangende is bij een gerecht van een andere lidstaat, kan ieder ander bevoegd gerecht dan dat welk als eerste is aangezocht, zijn procedure schorsen.
3. Indien die procedure in eerste aanleg aanhangig is, kan elk gerecht dat niet als eerste is aangezocht, op verzoek van een van de partijen ook tot verwijzing overgaan, mits het eerst aangezochte gerecht bevoegd is om van de beide procedures kennis te nemen en zijn wetgeving de voeging daarvan toestaat.
```

### privacy-act-2018 p-8f5495ae667b7cc804271f04 (context by lk-99b692b6-083c-4646-b092-4616c441d3f7)

```text
Art. 208. De verplichting bedoeld in artikel 207 is niet van toepassing indien :
1° de betrokkene zijn toestemming heeft verleend; of
2° de gegevens door de betrokkene zelf openbaar zijn gemaakt; of
3° de gegevens nauw samenhangen met het openbare of historische karakter van de betrokkene; of
4° de gegevens nauw samenhangen met het openbare of historische karakter van feiten waarbij de betrokkene betrokken was.
TITEL 5. - Rechtsmiddelen en vertegenwoordiging van de betrokkenen
HOOFDSTUK I. - Vordering tot staking
```

### privacy-act-2018 p-1779c44e5c9d337d63b85dd6 (cited by lk-99b692b6-083c-4646-b092-4616c441d3f7)

```text
Art. 209. Onverminderd andere mogelijkheden tot rechterlijk, administratief of buitengerechtelijk beroep, stelt de voorzitter van de rechtbank van eerste aanleg, zitting houdende zoals in kort geding, het bestaan vast van een verwerking die een inbreuk uitmaakt op een wettelijke en reglementaire bepaling betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en beveelt er de staking van.
De voorzitter van de rechtbank van eerste aanleg, zitting houdende zoals in kort geding, neemt kennis van de vorderingen betreffende het door of krachtens de wet verleende recht om kennis te krijgen van persoonsgegevens, alsook van de vorderingen tot rectificatie, tot verwijdering of tot het verbieden van de aanwending van onjuiste persoonsgegevens of die gelet op het doel van de verwerking onvolledig of niet ter zake dienend zijn, dan wel waarvan de registratie de mededeling of de bewaring verboden is, tegen de verwerking waarvan de betrokkene zich heeft verzet of die langer bewaard werden dan de toegestane duur.
```

### privacy-act-2018 p-d69a791731925672e87d4297 (cited by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Art. 222.De verwerkingsverantwoordelijke of de verwerker, zijn aangestelde of gemachtigde, de bevoegde overheid, zoals bedoeld in titels 1 en 2, wordt gestraft met een [1 straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 120.000 euro bedraagt]1 wanneer :
1° de persoonsgegevens verwerkt worden zonder wettelijke basis in overeenstemming met artikel 6 van de Verordening en de artikelen 29, § 1, en 33, § 1, van deze wet, inbegrepen de voorwaarden voor de toestemming en verdere verwerking;
2° de persoonsgegevens verwerkt worden in overtreding van de voorwaarden opgelegd door artikel 5 van de Verordening en artikel 28 van deze wet, met ernstige nalatigheid of kwaadwillig;
3° de verwerking waartegen ingevolge artikel 21.1 van de Verordening bezwaar is gemaakt, wordt gehandhaafd zonder dwingende wettige redenen;
4° de doorgifte van persoonsgegevens aan een ontvanger in een derde land of een internationale organisatie, gebeurt in overtreding van de waarborgen, voorwaarden of uitzonderingen voorzien in de artikelen 44 tot 49 van de Verordening of de artikelen 66 tot 70 van deze wet met ernstige nalatigheid of kwaadwillig;
5° de door de toezichthoudende autoriteit vastgestelde corrigerende maatregel voor de tijdelijke of definitieve beperking van stromen in overeenstemming met artikel 58.2.f) van de Verordening niet wordt gerespecteerd;
6° de door de toezichthoudende autoriteit vastgestelde corrigerende maatregel in de zin van artikel 58.2.d) van de Verordening niet wordt gerespecteerd;
7° de wettelijke verificatie- en controle-opdrachten van de bevoegde toezichthoudende overheid, haar leden of deskundigen werden belemmerd;
8° weerspannigheid, in de zin van artikel 269 van het Strafwetboek, werd gepleegd ten aanzien van de leden van de toezichthoudende autoriteit;
9° de certificering bedoeld in artikel 42 van de Verordening wordt opgeëist of certificeringszegels voor gegevensbescherming worden openbaar gebruikt, ook al zijn die certificeringen, zegels of merktekens niet afgeleverd door een geaccrediteerde entiteit of worden ze gebruikt nadat de geldigheid van de certificering, de zegel of het merkteken is verlopen;
10° de certificering bedoeld in artikel 42 van de Verordening is verkregen op basis van valse documenten of onjuiste documenten;
11° taken worden uitgevoerd als een certificeringsorgaan, ook al is deze niet geaccrediteerd door de bevoegde nationale accreditatie-instantie;
12° het certificeringsorgaan niet voldoet aan de beginselen en taken waaraan het onderworpen is, zoals bepaald in de artikelen 42 en 43 van de Verordening;
13° de taken van het in artikel 41 van de Verordening bedoelde orgaan worden uitgevoerd zonder accreditatie van de bevoegde toezichthoudende autoriteit;
14° het geaccrediteerde orgaan bedoeld in artikel 41 van de Verordening niet de passende maatregelen heeft genomen in geval van een inbreuk op de gedragscode zoals bedoeld in artikel 41.4 van de Verordening.
----------
(1)<W 2026-03-30/01, art. 194, 009; Inwerkingtreding : 01-09-2026>
```

### privacy-act-2018 p-5d4a5fd7dc7660ab9e300765 (context by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Art. 223.Met een [1 straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 240.000 euro bedraagt]1 wordt de verwerkingsverantwoordelijke bedoeld in titel 1, de verwerker of de persoon die handelt onder hun gezag gestraft die :
1° de betrokkene, als gevolg van zijn nalatigheid voor zover deze ernstig is, of kwaadwillig, heeft ingelicht over het bestaan van een persoonsgegeven dat hem aangaat dat afkomstig is van een overheid bedoeld in titel 3 in overtreding van artikel 11, terwijl hij de oorsprong van het gegeven kende en hij zich niet bevond in één van de gevallen bedoeld in artikel 11, § 2, eerste lid, 1° of 2° ;
2° de betrokkene, als gevolg van zijn nalatigheid voor zover deze ernstig is, of kwaadwillig, heeft ingelicht dat een overheid bedoeld in titel 3 de ontvanger is van één van zijn persoonsgegevens in overtreding van artikel 12.
----------
(1)<W 2026-03-30/01, art. 195, 009; Inwerkingtreding : 01-09-2026>
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-99be18d55ebe3c9311fea0df (context by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Art. 193. In artikel 203, 1°, van dezelfde wet worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-2fc9fa9acc19e1dffb531618 (cited by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Art. 194. In artikel 222 van dezelfde wet worden de volgende wijzigingen aangebracht:
1° in de inleidende zin worden de woorden "geldboete van tweehonderdvijftig euro tot vijftienduizend euro" vervangen door de woorden "straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 120.000 euro bedraagt";
2° in de bepaling onder 8° worden de woorden "artikel 269" vervangen door de woorden "artikel 644, eerste lid,".
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-66411b876060585554dcd5f9 (context by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Art. 195. In artikel 223 van dezelfde wet worden de woorden "geldboete van vijfhonderd euro tot dertigduizend euro" vervangen door de woorden "straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 240.000 euro bedraagt".
```

### criminal-code-book-2-introduction-act-2024-02-29 p-c6f9b2ea986e72f02e72fb08 (context by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Art. 643. Strafuitsluitende verschoningsgrond
De gedragingen in dit hoofdstuk worden niet bestraft indien de persoon met een openbare functie die een niet-manifest onrechtmatig bevel uitvoert, heeft gehandeld op bevel van zijn meerderen, in zaken die tot hun bevoegdheid behoren en waarin hij zijn meerderen als ondergeschikte gehoorzaamheid verschuldigd was.
Hoofdstuk 5. Misdrijven tegen de rechtsbedeling
Afdeling 1. Belemmering van onderzoeksdaden en beveiligings- of bewaringsmaatregelen
Onderafdeling 1. Weerspannigheid
```

### criminal-code-book-2-introduction-act-2024-02-29 p-4c60c872ad9fd22aac21df56 (cited by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Art. 644. Weerspannigheid
Weerspannigheid is het zich opzettelijk met geweld of bedreiging verzetten tegen of aanvallen van een persoon met een openbare functie die handelt ter uitvoering van de wetten, de bevelen of de beschikkingen van het openbaar gezag of van een rechterlijke beslissing, dan wel het plegen van deze feiten ten aanzien van iedere persoon die bijstand levert aan de uitoefening van deze functie.
Als de weerspannigheid gepleegd is zonder wapens, dan wordt het misdrijf bestraft met een straf van niveau 1. Als de weerspannigheid gepleegd is met wapens, dan wordt het misdrijf bestraft met een straf van niveau 2.
Indien de weerspannigheid een ziekte of ongeschiktheid tot het verrichten van persoonlijk werk tot gevolg heeft, wordt het misdrijf bestraft met een straf van niveau 2 indien het gepleegd is zonder wapens of met een straf van niveau 3 indien het gepleegd is met wapens.
```

### criminal-code-book-2-introduction-act-2024-02-29 p-5b58c1292cb5446b400f99af (context by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Art. 645. Collectieve weerspannigheid
Indien de weerspannigheid wordt gepleegd door twee of meer personen die zich, al dan niet na een voorafgaande afspraak, daartoe verenigen, wordt dit misdrijf bestraft met een straf van niveau 3.
Bij de keuze van de straf of de maatregel en de zwaarte ervan neemt de rechter in overweging dat het misdrijf een ziekte of ongeschiktheid tot het verrichten van persoonlijk werk tot gevolg heeft.
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-8bef1c374937c6809beb111c (context by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Art. 259. De wet van 22 mei 2014 ter bestrijding van seksisme in de openbare ruimte en tot aanpassing van de wet van 10 mei 2007 ter bestrijding van discriminatie teneinde de daad van discriminatie te bestraffen wordt opgeheven.
TITEL 3. - Inwerkingtreding
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-87a02af45e3e60eec1d24311 (cited by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Art. 260. Deze wet, met uitzondering van de hoofdstukken 44 tot 49 en artikel 254, treedt in werking op de datum van de inwerkingtreding van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek.
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-8cf40e9a7992a83b34cbc211 (context by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Art. 261. Hoofdstukken 44 tot 49 en artikel 261 treden in werking op de dag die volgt op de datum van de publicatie van deze wet.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-aacf61062e4819fb2ca9069c (context by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Art. 2. De hiernavolgende bepalingen vormen boek I van het Strafwetboek:
"Boek 1. Algemene regels van het strafrecht
Hoofdstuk 1. Strafwet Artikel 1. Legaliteitsbeginsel
Niemand kan worden gestraft voor een misdrijf waarvan de bestanddelen niet in de wet worden omschreven.
Niemand kan worden gestraft met een straf waarin de wet niet voorziet.
Dit artikel staat niet in de weg aan de berechting en bestraffing van iemand die schuldig is aan een handelen of nalaten dat, ten tijde van het handelen of nalaten, een misdrijf was overeenkomstig de algemene beginselen die door de internationale volkerengemeenschap worden erkend.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-dfc34090c97f54c48e6d52ac (cited by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Art. 2. Toepassing van de strafwet in de tijd
Niemand kan worden bestraft voor een handelen of nalaten dat niet bij wet strafbaar was ten tijde van dat handelen of nalaten.
Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien.
In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c9922a455045150e2f31e77 (context by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Art. 3. Toepassing van de strafwet in de ruimte
Behoudens de bij wet bepaalde uitzonderingen wordt het misdrijf, op Belgisch grondgebied door Belgen of vreemdelingen gepleegd, bestraft overeenkomstig de bepalingen van de Belgische wetten.
Het misdrijf, buiten het Belgisch grondgebied door Belgen of vreemdelingen gepleegd, wordt in België niet bestraft, behoudens in de bij wet bepaalde gevallen.
Het misdrijf is op het grondgebied van het Rijk gepleegd wanneer een van de constitutieve of verzwarende bestanddelen ervan materieel op dat grondgebied heeft plaatsgevonden.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-09eba1770ed4e4740768fcb3 (context by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932, lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
Art. 34. Noodweerexces
Er is noodweerexces wanneer iemand op een onevenredige of niet noodzakelijke wijze reageert op een onrechtmatige, ernstige en ogenblikkelijke aanval tegen zijn persoon of tegen de persoon van een derde en deze reactie in direct causaal verband stond met de hevige gemoedsbeweging die door de aanval werd veroorzaakt.
Indien het misdrijf werd gepleegd met noodweerexces wordt de straf vervangen door een straf van niveau 3 indien op het gepleegde misdrijf een straf van niveau 8 of 7 is gesteld, door een straf van niveau 2 indien op het gepleegde misdrijf een straf van niveau 6, 5 of 4 is gesteld, en door een straf van niveau 1 indien op het gepleegde misdrijf een straf van niveau 3 of 2 is gesteld.
Indien op het gepleegde misdrijf een straf van niveau 1 is voorzien, moet de rechter die verschoningsgrond in overweging nemen bij het bepalen van de straf, die vervangen kan worden door een op het misdrijf gestelde bijkomende straf.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-7ea4c9161d0067fdb1c1ef8e (cited by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932, lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
Art. 35. Minderjarigheid
Indien de dader minderjarig is op het ogenblik van het aannemen van de strafbare gedraging, wordt de door de wet voorziene straf vervangen door een straf van het onmiddellijk lagere niveau. Indien het gaat om een misdrijf waarop in de wet een straf van niveau 1 is gesteld, spreekt de rechter deze straf uit of, wanneer de wet voorziet in een bijkomende straf, kan hij deze bijkomende straf opleggen in plaats van deze hoofdstraf indien hij dit een gepaste straf acht.
Afdeling 3. Op natuurlijke personen toepasselijke straffen
```

### criminal-code-book-1-introduction-act-2024-02-29 p-e5cdd8b34dc2904f7a1e8667 (cited by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932, lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
Art. 36. Hoofdstraffen
De straf van niveau 8 bestaat uit levenslange gevangenisstraf of een behandeling onder vrijheidsberoving van meer dan achttien jaar tot ten hoogste twintig jaar. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 7, 6, 5, 4 of 3.
De straf van niveau 7 bestaat uit een gevangenisstraf van meer dan twintig jaar tot ten hoogste dertig jaar of een behandeling onder vrijheidsberoving van meer dan zestien jaar tot ten hoogste achttien jaar. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 6, 5, 4 of 3.
De straf van niveau 6 bestaat uit een gevangenisstraf van meer dan vijftien jaar tot ten hoogste twintig jaar of een behandeling onder vrijheidsberoving van meer dan elf jaar tot ten hoogste zestien jaar. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 5, 4, 3 of 2.
De straf van niveau 5 bestaat uit een gevangenisstraf van meer dan tien jaar tot ten hoogste vijftien jaar of een behandeling onder vrijheidsberoving van meer dan zes jaar tot ten hoogste elf jaar. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 4, 3 of 2.
De straf van niveau 4 bestaat uit een gevangenisstraf van meer dan vijf jaar tot ten hoogste tien jaar of een behandeling onder vrijheidsberoving van meer dan vier jaar tot ten hoogste zes jaar. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 3 of 2.
De straf van niveau 3 bestaat uit een gevangenisstraf van meer dan drie jaar tot ten hoogste vijf jaar of een behandeling onder vrijheidsberoving van meer dan twee jaar tot ten hoogste vier jaar. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 2 of 1.
De straf van niveau 2 bestaat uit een van de volgende straffen:
1° de gevangenisstraf van zes maanden tot ten hoogste drie jaar;
2° de behandeling onder vrijheidsberoving van zes maanden tot ten hoogste twee jaar;
3° de straf onder elektronisch toezicht van een maand tot ten hoogste een jaar;
4° de werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur;
5° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar;
6° de veroordeling bij schuldigverklaring.
Bij aanneming van verzachtende omstandigheden wordt de straf van niveau 2 vervangen door een van de straffen van niveau 1.
De straf van niveau 1 bestaat uit een van de volgende straffen:
1° de geldboete van 200 euro tot ten hoogste 20.000 euro;
2° de werkstraf van twintig uur tot ten hoogste honderdtwintig uur;
3° de probatiestraf van zes maanden tot ten hoogste twaalf maanden;
4° de verbeurdverklaring, met inbegrip van de verruimde verbeurdverklaring;
```

### criminal-code-book-1-introduction-act-2024-02-29 p-09892c27c0214f81e12315f4 (cited by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932, lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
5° de geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel;
6° de veroordeling bij schuldigverklaring.
Wanneer de wet voorziet in een bijkomende straf voor een misdrijf dat wordt bestraft met een hoofdstraf van niveau 1, kan de rechter bij aanneming van verzachtende omstandigheden die bijkomende straf uitspreken in plaats van de hoofdstraf.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-528951bb091f0dbc9c5cedba (cited by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932, lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
Art. 37. Bijkomende straffen
In de door de wet bepaalde gevallen en zonder afbreuk te doen aan de in de bijzondere wetten bepaalde straffen, zijn de op de misdrijven toepasselijke bijkomende straffen:
1° de verlengde opvolging;
2° de geldboete;
3° de verbeurdverklaring;
4° de verruimde verbeurdverklaring;
5° de geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel;
6° de ontzetting uit bepaalde burgerlijke en politieke rechten;
7° het beroepsverbod;
8° de bekendmaking van de beslissing houdende veroordeling;
9° de sluiting van de inrichting;
10° het verval van het recht tot sturen;
11° het verblijfs-, plaats- of contactverbod.
Afdeling 4. Op rechtspersonen toepasselijke straffen
```

### criminal-code-book-1-introduction-act-2024-02-29 p-257c8a997bf1e58b58c4c415 (cited by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932, lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
Art. 38. Hoofdstraffen
De straf van niveau 8 bestaat uit een geldboete van meer dan 4.000.000 euro tot ten hoogste 5.760.000 euro. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 7, 6, 5, 4 of 3.
De straf van niveau 7 bestaat uit een geldboete van meer dan 1.600.000 euro tot ten hoogste 4.000.000 euro. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 6, 5, 4 of 3.
De straf van niveau 6 bestaat uit een geldboete van meer dan 1.200.000 euro tot ten hoogste 1.600.000 euro. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 5, 4, 3 of 2.
De straf van niveau 5 bestaat uit een geldboete van meer dan 800.000 euro tot ten hoogste 1.200.000 euro. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 4, 3 of 2.
De straf van niveau 4 bestaat uit een geldboete van meer dan 600.000 euro tot ten hoogste 800.000 euro. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 3 of 2.
De straf van niveau 3 bestaat uit een geldboete van meer dan 360.000 euro tot ten hoogste 600.000 euro. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 2 of 1.
De straf van niveau 2 bestaat uit een van de volgende straffen:
1° de geldboete van meer dan 20.000 euro tot ten hoogste 360.000 euro;
2° de dienstverleningsstraf ten gunste van de gemeenschap, geraamd op een bedrag van meer dan 20.000 euro tot ten hoogste 360.000 euro;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar;
4° de cumulatie van twee straffen van niveau 1;
5° de veroordeling bij schuldigverklaring.
Bij aanneming van verzachtende omstandigheden wordt de straf van niveau 2 vervangen door een van de straffen van niveau 1.
De straf van niveau 1 bestaat uit een van de volgende straffen:
1° de geldboete van 200 euro tot ten hoogste 20.000 euro;
2° de dienstverleningsstraf ten gunste van de gemeenschap, geraamd op een bedrag van 200 euro tot ten hoogste 20.000 euro;
3° de probatiestraf van zes maanden tot ten hoogste twaalf maanden;
4° het verbod om een activiteit die deel uitmaakt van het voorwerp uit te oefenen voor een periode van een jaar tot ten hoogste tien jaar;
5° de verbeurdverklaring, met inbegrip van de verruimde verbeurdverklaring;
```

### criminal-code-book-1-introduction-act-2024-02-29 p-91ad39c1d294233194014d48 (cited by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932, lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
6° de geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel;
7° de sluiting van de inrichting;
8° de veroordeling bij schuldigverklaring.
Wanneer de wet voorziet in een bijkomende straf voor een misdrijf dat wordt bestraft met een hoofdstraf van niveau 1, kan de rechter bij aanneming van verzachtende omstandigheden die bijkomende straf uitspreken in plaats van de hoofdstraf.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9d746fe6e43b8df523924aa7 (context by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932, lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
Art. 39. Bijkomende straffen
In de door de wet bepaalde gevallen en zonder afbreuk te doen aan de in de bijzondere wetten bepaalde straffen, zijn de op de misdrijven toepasselijke bijkomende straffen:
1° de geldboete;
2° de verbeurdverklaring;
3° de verruimde verbeurdverklaring;
4° de geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel;
5° het verbod om een activiteit die deel uitmaakt van het voorwerp uit te oefenen voor een periode van een jaar tot ten hoogste tien jaar;
6° de sluiting van de inrichting;
7° de bekendmaking van de beslissing houdende veroordeling.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932, lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932, lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932, lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932, lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932, lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
Artikel 1.Het bedrag der strafrechtelijke geldboeten uitgesproken door de hoven en rechtbanken krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd, zonder dat die verhoging het juridisch karakter van die boeten wijzigt. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
De hoven en rechtbanken stellen in hun arresten of vonnissen vast, dat de geldboeten ten laste van de beklaagde uitgesproken bij toepassing van het Strafwetboek, [3 wetten en]3 van de bijzondere reglementen, met [3 2,5 opdecimes]3 is verhoogd bij toepassing van deze wet; tevens wordt het uit die verhoging voortvloeiende cijfer vermeld. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
[3 Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.]3
De opdecimes worden terzelfdertijd en door dezelfde middelen als de hoofdsom geïnd, overeenkomstig de wet en het vonnis van veroordeling.
(NOTA : de opdecimes werden in het veleden verhoogd als volgt :
- 190 opdecimes bij W 1952-03-05/30, Inwerkingtreding : 13-04-1952 (oorspronkelijk aantal)
- 290 opdecimes bij W 22-12-1969, art. 1, Inwerkingtreding : 10-01-1970
- 390 opdecimes bij W 25-06-1975, art. 1, Inwerkingtreding : 03-08-1975
- 590 opdecimes bij W 02-07-1981, art. 36, Inwerkingtreding : 08-07-1981
- 790 opdecimes bij W 1989-12-22/31, art. 326, Inwerkingtreding : 09-01-1990
- 890 opdecimes bij W 1991-07-20/30, art. 48, Inwerkingtreding : 11-07-1991
- 990 opdecimes bij W 1996-06-26/30, art. 162, Inwerkingtreding : 10-07-1992
- 1490 opdecimes bij W 1993-12-24/33, art. 1, 1°, Inwerkingtreding : 01-01-1994)
----------
(1)<W 2016-12-25/01, art. 59, 010; Inwerkingtreding : 01-01-2017>
(2)<W 2025-12-19/18, art. 2, 011; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>
```

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932, lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### chamber-doc-56-1373-001-social-penal-code-bill p-dc91535363a859ccc5657335 (context by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932, lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
de opdecimes als die betreffende de toepassing van décimes additionnels et celles concernant l’application
de strafwet in de tijd. Het is echter niet de bedoeling de la loi pénale dans le temps. Cependant, l’intention
om de oude en nieuwe regels te combineren om zo n’est pas d’envisager de combiner les règles anciennes
het meest gunstige regime te verkrijgen. Het doel is et nouvelles afin d’obtenir le régime le plus favorable.
om de situatie te verduidelijken, aangezien er op korte L’objectif est de clarifier la situation, car deux changements
tijd twee wijzigingen plaatsvinden: enerzijds worden de interviennent en peu de temps: d’une part, les décimes
opdecimes verhoogd bij wet van 19 december 2025 be- sont augmentés par la loi du 19 décembre 2025 relative à
treffende de verhoging van de bijkomende opdecimes la majoration des décimes additionnels et à l’aggravation
en de verzwaring van de geldboeten in geval van een des amendes en cas d’infraction au Code pénal social
inbreuk op het Sociaal Strafwetboek begaan met een commise avec un facteur aggravant, et d’autre part, le
verzwarende omstandigheid, en anderzijds integreert het nouveau Code pénal intègre les décimes actuels dans
nieuwe Strafwetboek de huidige decimes in het bedrag le montant des amendes pénales.
van de strafrechtelijke geldboeten.
De tekst die aan de Raad van State ter advies werd Le texte soumis au Conseil d’État pour avis a été
voorgelegd, is volledig herwerkt om rekening te houden entièrement remanié afin de tenir compte des obser-
met de opmerkingen die in zijn advies zijn geformuleerd. vations formulées dans son avis.
De wijzigingen die op de wet van 5 maart 1952 worden Les modifications qui sont apportées à la loi
aangebracht, zijn als volgt: du 5 mars 1952 sont les suivantes:
In het eerste lid van de wet van 5 maart 1952 vervangt Dans l’alinéa 1er de la loi du 5 mars 1952, le projet de
het wetsontwerp de woorden “zeventig opdecimes” door loi remplace les mots “septante décimes” par les mots
```

### chamber-doc-56-1373-001-social-penal-code-bill p-12fe0c0cad775cd933962218 (cited by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932, lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
de woorden “2,5 opdecimes”. Met de inwerkingtreding “2,5 décimes”. Avec l’entrée en vigueur du nouveau
van het nieuwe Strafwetboek (8 april 2026) worden alle Code pénal (8 avril 2026), toutes les amendes pénales
strafrechtelijke geldboeten die worden opgelegd op basis prononcées sur la base du nouveau Code pénal ainsi
van het nieuwe Strafwetboek en bijzondere wetten en que des lois et règlements particuliers sont augmentées
reglementen verhoogd met 2,5 opdecimes, zonder dat de 2,5 décimes, sans que cela ne change le caractère
dit het juridisch karakter van deze straffen wijzigt. juridique de la peine.
Het bedrag van de opdecimes wordt vastgesteld op 2,5, Le montant des décimes additionnels est fixé à 2,5, dès
aangezien het nieuwe Strafwetboek alle strafrechtelijke lors que le nouveau Code pénal augmente l’ensemble
geldboeten verhoogt om de teller van de opdecimes des amendes pénales afin de remettre le compteur des
op nul te zetten ten opzichte van de huidige situatie (de décimes additionnels à zéro par rapport à la situation
geldboeten worden met 8 vermenigvuldigd) en de wet actuelle (les amendes sont multipliées par 8) et que la
van 19 december 2025 betreffende de verhoging van loi du 19 décembre 2025 relative à la majoration des
opdecimes en de verzwaring van de geldboete voor in- décimes additionnels et à l’aggravation des amendes en
breuk op het Sociaal Strafwetboek met een verzwarende cas d’infraction au Code pénal social commise avec un
factor, de opdecimes verhoogt tot 90. De combinatie van facteur aggravant augmente les décimes additionnels
deze twee elementen leidt tot een toepasselijke coëf- à 90. La combinaison de ces deux éléments conduit
ficiënt van 2,5, waardoor de bedragen met 1,25 worden à fixer le coefficient applicable à 2,5, ce qui amène à
vermenigvuldigd ((0,025 + 0,1) × 10). multiplier les montants par 1,25 ((0,025 + 0,1) × 10).
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
14 DOC 56 1373/001
```

### chamber-doc-56-1373-001-social-penal-code-bill p-cf1ed301404a73ca32a7f939 (context by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932, lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
Het wetsontwerp wijzigt ook het tweede lid van de Le projet de loi modifie également l’alinéa 2 de la loi
wet van 5 maart 1952. De wijziging heeft tot doel niet du 5 mars 1952. La modification vise à se référer non plus
langer te verwijzen naar de bijzondere wet of naar bij- à la loi spéciale ou à des règlements particuliers mais
zondere reglementen, maar naar de bijzondere wetten aux lois et règlements particuliers. Ce changement est
en reglementen. Deze wijziging wordt voorgesteld in ad- proposé par l’avis 2025/008 du 19 novembre 2025 que
vies 2025/008 van 19 november 2025 dat de Adviesraad le Conseil consultatif a rendu sur le présent projet de
heeft uitgebracht over dit wetsontwerp. De Raad vraagt loi. Le Conseil se demande s’il ne conviendrait pas
zich af of het niet aangewezen is om na te gaan of het d’examiner s’il y a réellement lieu de mentionner les
werkelijk nodig is de term “loi spéciale” te vermelden, termes “loi spéciale”, compte tenu de la définition donnée
gelet op de definitie die aan dit begrip in het Belgische à cette notion en droit belge. De plus, il est opportun
recht wordt gegeven. Bovendien is het wenselijk om de d’utiliser la notion de “lois et règlements particuliers”
term “bijzondere wetten en reglementen” te gebruiken om afin d’assurer l’harmonisation avec le reste de l’article.
de harmonisatie met de rest van het artikel te waarbor- Les termes utilisés correspondent aussi à ceux qui sont
gen. De gebruikte termen stemmen eveneens overeen repris à l’article 77 du nouveau Code pénal qui stipule
met de termen die zijn opgenomen in artikel 77 van het ce qui suit: “À défaut de dispositions contraires dans
nieuwe Strafwetboek, dat als volgt luidt: “Bij gebreke van le livre II ainsi que dans les lois et règlements particu-
andersluidende bepalingen in boek II en in de bijzondere liers, les dispositions du présent livre s’appliquent aux
wetten en verordeningen, worden de bepalingen van dit infractions prévues au livre II ainsi que dans les lois et
boek toegepast op de misdrijven die bij boek II alsook règlements particuliers.”.
bij die bijzondere wetten en verordeningen strafbaar
```

### privacy-act-2018 p-2c33957463b21d68817f9934 (context by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
```

### privacy-act-2018 p-38c8001bb3cd3598110bed43 (cited by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Art. 2. Deze wet is van toepassing op elke geheel of gedeeltelijk geautomatiseerde verwerking van persoonsgegevens, alsmede op elke niet-geautomatiseerde verwerking van persoonsgegevens die in een bestand zijn opgenomen of die bestemd zijn om daarin te worden opgenomen.
De Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van de Richtlijn 95/46/EG, hierna "de Verordening", is ook van toepassing op de verwerking van persoonsgegevens bedoeld in de artikelen 2.2.a) en 2.2.b) van de Verordening.
```

### privacy-act-2018 p-75e7efc2c2d3fd690d8bd905 (context by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932, lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
Art. 228. Onverminderd bijzondere bepalingen, is de verwerkingsverantwoordelijke, de verwerker, of zijn vertegenwoordiger in België burgerrechtelijk aansprakelijk voor de betaling van de boeten waartoe zijn aangestelde of gemachtigde is veroordeeld.
```

### privacy-act-2018 p-0fd19d3cf5c7873aa86d6461 (cited by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Art. 229. § 1. Met betrekking tot de in de artikelen 222 en 223 bedoelde inbreuken kunnen de bevoegde toezichthoudende autoriteit en het College van procureurs-generaal een protocol afsluiten voor het vastleggen van de werkafspraken tussen de toezichthoudende autoriteit en het openbaar ministerie in dossiers die betrekking hebben op feiten waarvoor de wetgeving zowel in de mogelijkheid van een administratieve geldboete als in de mogelijkheid van een strafsanctie voorziet.
De Koning legt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en het model vast van dit protocolakkoord.
Dit protocol leeft alle wettelijke bepalingen na die met name betrekking hebben op de procedures voorzien voor de overtreders en kan niet afwijken van de rechten van de overtreders.
Het protocol wordt in het Belgisch Staatsblad en op de internetsite van de bevoegde toezichthoudende autoriteit bekendgemaakt.
§ 2. Bij gebrek aan een protocol en voor de inbreuken bedoeld in de artikelen 222 en 223 beschikt de procureur des Konings over een termijn van twee maanden, te rekenen vanaf de dag van ontvangst van het origineel proces-verbaal, om aan de bevoegde toezichthoudende autoriteit mee te delen dat een opsporingsonderzoek of een gerechtelijk onderzoek werd opgestart of vervolging werd ingesteld. Deze mededeling doet de mogelijkheid vervallen voor de toezichthoudende autoriteit om haar corrigerende bevoegdheden uit te oefenen.
De bevoegde toezichthoudende autoriteit kan geen sanctie opleggen vóór het verstrijken van deze termijn. Bij gebrek aan een mededeling vanwege de procureur des Konings binnen twee maanden, kunnen de feiten enkel nog administratiefrechtelijk worden bestraft.
```

### privacy-act-2018 p-8fb3d87f69d620fae1f34fde (context by lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932)

```text
Art. 230.
<Opgeheven bij W 2026-03-30/01, art. 200, 009; Inwerkingtreding : 01-09-2026>
TITEL 7. - Controleorgaan op de politionele informatie
HOOFDSTUK I. - Samenstelling en statuut van de leden en van de dienst onderzoeken
```

### privacy-act-2018 p-946d5579f143bca8c09c0b9a (context by lk-e550afa5-7e37-4ec5-af33-cbb38dd7b43a)

```text
Art. 213. De beschikking wordt ter kennis gebracht aan de bevoegde toezichthoudende autoriteit binnen acht dagen te rekenen vanaf de uitspraak.
Bovendien licht de griffier van de rechtbank waar een beroep is ingesteld tegen de in het eerste lid bedoelde beschikking de bevoegde toezichthoudende autoriteit onverwijld.
```

### privacy-act-2018 p-ac4c231445f15ebd50f2bbd8 (context by lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
Art. 226.De verwerkingsverantwoordelijke of de persoon die handelt onder het gezag van de overheid bedoeld in titel 3 of van diens verwerker, die als gevolg van zijn nalatigheid voor zover deze ernstig is, of kwaadwillig, één van de verplichtingen van vertrouwelijkheid en veiligheid, bedoeld in de artikelen 83 tot 86, 116 tot 119, 149 tot 152, 177 en 178 niet heeft nageleefd, wordt gestraft met een [1 straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 80.000 euro bedraagt]1.
----------
(1)<W 2026-03-30/01, art. 198, 009; Inwerkingtreding : 01-09-2026>
```

### privacy-act-2018 p-456c2508f3baa14cee73b860 (cited by lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
Art. 227.Met een [1 straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 160.000 euro bedraagt]1 wordt gestraft :
1° de verwerkingsverantwoordelijke, de verwerker, de persoon die handelt onder het gezag van de overheid bedoeld in titel 3 of van de verwerker of de aangestelde die, als gevolg van zijn nalatigheid voor zover deze ernstig is, of kwaadwillig, de persoonsgegevens verwerkt buiten de gevallen bedoeld in de artikelen 74, 108, 140 en 170;
2° de verwerkingsverantwoordelijke, de verwerker of de aangestelde die persoonsgegevens verwerkt met overtreding van de voorwaarden voor de verwerking opgelegd door de artikelen 75, 109, 141 en 170 en de persoon die handelt onder het gezag van de overheid bedoeld in titel 3 of van diens verwerker, die als gevolg van zijn nalatigheid voor zover deze ernstig is, of kwaadwillig, gegevens verwerkt in overtreding van de voorwaarden opgelegd door de artikelen 75, 109, 141 en 170;
3° hij die, om een persoon te dwingen hem zijn instemming te geven met de verwerking van de hem betreffende persoonsgegevens, jegens die persoon gebruik maakt van feitelijkheden, geweld, bedreigingen, giften of beloften;
4° hij die persoonsgegevens doorgeeft, doet of laat doorgeven, als gevolg van zijn nalatigheid voor zover deze ernstig is, of kwaadwillig, naar een land dat geen lid is van de Europese Unie of een internationale organisatie zonder dat is voldaan aan de vereisten opgelegd door de artikelen 93, 94, 126, 127, 159, 160, 182 en 183;
5° elke persoon die als gevolg van zijn nalatigheid voor zover deze ernstig is, of kwaadwillig, toegang heeft tot persoonsgegevens bedoeld in artikelen 99, 132 en 162 voor historische, wetenschappelijke of statistische doeleinden, en die deze gegevens verwerkt in overtreding van de artikelen 102, 104, 135, 137, 165 of 167.
----------
(1)<W 2026-03-30/01, art. 199, 009; Inwerkingtreding : 01-09-2026>
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-bffcaf36198fe7c221bda10d (context by lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
Art. 198. In artikel 226 van dezelfde wet worden de woorden "geldboete van honderd euro tot tienduizend euro" vervangen door de woorden "straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 80.000 euro bedraagt".
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-67905d0da3e2bca2d1084cc4 (cited by lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
Art. 199. In artikel 227, inleidende zin, van dezelfde wet worden de woorden "geldboete van honderd euro tot twintigduizend euro" vervangen door de woorden "straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 160.000 euro bedraagt".
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-ccc9f967423799130eb7a666 (context by lk-f66d9fd2-8a51-405e-afbc-b6a55a031ff9)

```text
Art. 200. Artikel 230 van dezelfde wet wordt opgeheven.
```

### gdpr-2016-679 p-b92227810ee17702c9d9d9c9 (context by lk-fda0a9ac-fc50-4710-bcd8-fb5612f637be)

```text
Artikel 18
Recht op beperking van de verwerking
1. De betrokkene heeft het recht van de verwerkingsverantwoordelijke de beperking van de verwerking te verkrijgen indien een van de volgende elementen van toepassing is:
a)
de juistheid van de persoonsgegevens wordt betwist door de betrokkene, gedurende een periode die de verwerkingsverantwoordelijke in staat stelt de juistheid van de persoonsgegevens te controleren;
b)
de verwerking is onrechtmatig en de betrokkene verzet zich tegen het wissen van de persoonsgegevens en verzoekt in de plaats daarvan om beperking van het gebruik ervan;
c)
de verwerkingsverantwoordelijke heeft de persoonsgegevens niet meer nodig voor de verwerkingsdoeleinden, maar de betrokkene heeft deze nodig voor de instelling, uitoefening of onderbouwing van een rechtsvordering;
d)
de betrokkene heeft overeenkomstig artikel 21, lid 1, bezwaar gemaakt tegen de verwerking, in afwachting van het antwoord op de vraag of de gerechtvaardigde gronden van de verwerkingsverantwoordelijke zwaarder wegen dan die van de betrokkene.
2. Wanneer de verwerking op grond van lid 1 is beperkt, worden persoonsgegevens, met uitzondering van de opslag ervan, slechts verwerkt met toestemming van de betrokkene of voor de instelling, uitoefening of onderbouwing van een rechtsvordering of ter bescherming van de rechten van een andere natuurlijke persoon of rechtspersoon of om gewichtige redenen van algemeen belang voor de Unie of voor een lidstaat.
3. Een betrokkene die overeenkomstig lid 1 een beperking van de verwerking heeft verkregen, wordt door de verwerkingsverantwoordelijke op de hoogte gebracht voordat de beperking van de verwerking wordt opgeheven.
```

### gdpr-2016-679 p-974ddbe718a738e1aba65024 (cited by lk-fda0a9ac-fc50-4710-bcd8-fb5612f637be)

```text
Artikel 19
Kennisgevingsplicht inzake rectificatie of wissing van persoonsgegevens of verwerkingsbeperking
De verwerkingsverantwoordelijke stelt iedere ontvanger aan wie persoonsgegevens zijn verstrekt, in kennis van elke rectificatie of wissing van persoonsgegevens of beperking van de verwerking overeenkomstig artikel 16, artikel 17, lid 1, en artikel 18, tenzij dit onmogelijk blijkt of onevenredig veel inspanning vergt. De verwerkingsverantwoordelijke verstrekt de betrokkene informatie over deze ontvangers indien de betrokkene hierom verzoekt.
```

### gdpr-2016-679 p-831e9a3e36574444e45b880f (context by lk-fda0a9ac-fc50-4710-bcd8-fb5612f637be)

```text
Artikel 20
Recht op overdraagbaarheid van gegevens
1. De betrokkene heeft het recht de hem betreffende persoonsgegevens, die hij aan een verwerkingsverantwoordelijke heeft verstrekt, in een gestructureerde, gangbare en machineleesbare vorm te verkrijgen, en hij heeft het recht die gegevens aan een andere verwerkingsverantwoordelijke over te dragen, zonder daarbij te worden gehinderd door de verwerkingsverantwoordelijke aan wie de persoonsgegevens waren verstrekt, indien:
a)
de verwerking berust op toestemming uit hoofde van artikel 6, lid 1, punt a), of artikel 9, lid 2, punt a), of op een overeenkomst uit hoofde van artikel 6, lid 1, punt b); en
b)
de verwerking via geautomatiseerde procedés wordt verricht.
2. Bij de uitoefening van zijn recht op gegevensoverdraagbaarheid uit hoofde van lid 1 heeft de betrokkene het recht dat de persoonsgegevens, indien dit technisch mogelijk is, rechtstreeks van de ene verwerkingsverantwoordelijke naar de andere worden doorgezonden.
3. De uitoefening van het in lid 1 van dit artikel bedoelde recht laat artikel 17 onverlet. Dat recht geldt niet voor de verwerking die noodzakelijk is voor de vervulling van een taak van algemeen belang of van een taak in het kader van de uitoefening van het openbaar gezag dat aan de verwerkingsverantwoordelijke is verleend.
4. Het in lid 1 bedoelde recht doet geen afbreuk aan de rechten en vrijheden van anderen.
Afdeling 4
Recht van bezwaar en geautomatiseerde individuele besluitvorming
```

### procurement-execution-rules-2013 p-595fd861f69752e3d9d379a7 (context by lk-3e12e1d5-c317-4b7a-947e-4b0028a466cf)

```text
Art. 8.Wanneer [1 ...]1 door het in aanmerking nemen van een [1 variante of optie]1 een opdracht voor leveringen een opdracht voor diensten is geworden of omgekeerd, blijven de volgens de opdrachtdocumenten geldende uitvoeringsbepalingen in principe toepasselijk op de opdracht. Evenwel, in de mate dat de toepassing van één of meer van die bepalingen hierdoor onmogelijk zou worden, kan dit aanleiding geven tot wijzigingen die desgevallend in een bijakte worden opgenomen.
----------
(1)<KB 2017-06-22/01, art. 8, 004; Inwerkingtreding : 30-06-2017>
Afwijkingen en onbillijke bedingen
```

### procurement-execution-rules-2013 p-5c2d4a798845aba6825096cd (cited by lk-3e12e1d5-c317-4b7a-947e-4b0028a466cf, lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-9de2157a-52df-444b-a77d-a51e7a482bf3, lk-c2c33183-2a12-491e-8159-27e42899f26f)

```text
Art. 9.§ 1. [3 Voor zover ze toepasselijk zijn, overeenkomstig de artikelen 5, 6, §§ 1 tot 3, en artikel 7, mag niet worden afgeweken van de bepalingen van :
1° hoofdstuk 1;
2° de artikelen 12/1, 12/3, 37 tot 38/6, 38/19, 62, 62/1, 67, 69 en 78/1;
3° de artikelen 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/18.
Het eerste lid, 3°, is evenwel niet van toepassing is op de in paragraaf 4, derde lid, bedoelde opdrachten.]3
§ 2. [5 Tenzij wat de in paragraaf 3/1 bedoelde afwijkingsmogelijkheden betreft, mag in de opdrachtdocumenten niet worden afgeweken van de in de artikelen 95, §§ 3 en 4, 127 en 160 bedoelde termijn. Elke andersluidende bepaling wordt voor niet geschreven gehouden. Onverminderd de paragrafen 1 en 4 is het onderhavige lid echter niet toepasselijk mits voldaan is aan elk van de volgende voorwaarden:
1° de opdrachtdocumenten voorzien uitdrukkelijk in een langere behandelingstermijn;
2° deze afwijking is objectief gerechtvaardigd op grond van de bijzondere aard of eigenschappen van de opdracht;
3° de behandelingstermijn is in geen geval langer dan zestig dagen;
4° deze verlenging behelst jegens de opdrachtnemer geen kennelijke onbillijkheid als bedoeld in paragraaf 3.]5
§ 3. [5 Een contractuele bepaling of een praktijk die jegens de opdrachtnemer een kennelijke onbillijkheid behelst, zal met betrekking tot de behandelingsdatum of -termijn, de intrestvoet voor betalingsachterstand of de vergoeding van invorderingskosten voor niet geschreven worden gehouden.
Bij de beoordeling van de vraag of een contractuele bepaling of een praktijk jegens de opdrachtnemer een kennelijke onbillijkheid behelst, worden alle omstandigheden in aanmerking genomen, inzonderheid:
1° elke aanmerkelijke afwijking van de goede handelspraktijken die in strijd is met de goede trouw en de eerlijke behandeling;
2° de aard van de werken, leveringen of diensten;
3° de vraag of de aanbesteder objectieve redenen heeft om af te wijken van de in de artikelen 95, §§ 3 en 4, 127 en 160 bedoelde behandelingstermijn.
Voor de toepassing van deze paragraaf:
1° worden als kennelijk onbillijk beschouwd, contractuele bedingen en praktijken die de betaling van intrest voor betalingsachterstand uitsluiten;
2° worden als vermoedelijk kennelijk onbillijk beschouwd, contractuele bedingen en praktijken die een vergoeding van invorderingskosten uitsluiten.]5
[5 § 3/1. Voor overheidsopdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend, zij het enkel voor opdrachten in verband met die specifieke activiteit, mag de aanbesteder, via een bepaling in die zin in de opdrachtdocumenten, afwijken van de in de artikelen 95, §§ 3 en 4, 127 of 160 bedoelde termijnen en voorzien dat gewerkt wordt met een afzonderlijke verificatietermijn van maximaal dertig dagen en een afzonderlijke betalingstermijn van zestig dagen, waarbij deze laatste termijn slechts ingaat vanaf de datum van beëindiging van de verificatie, voor zover de aanbesteder over de regelmatig opgemaakte factuur en de andere vereiste documenten beschikt. In dat geval wordt door de aanbesteder in de opdrachtdocumenten de looptijd van de verificatietermijn bepaald, die dertig niet mag overschrijden.
Er mag slechts gebruik gemaakt worden van de in het eerste lid bedoelde afwijkingsmogelijkheid, voor zover in de opdrachtdocumenten daadwerkelijk voorzien wordt in een procedure voor verificatie. De in het eerste lid bedoelde verificatietermijn mag daarenboven niet louter worden aangewend om tot een langere globale betalingstermijn te komen.
```

### procurement-execution-rules-2013 p-35bfbb6cc2a21ad20599fa07 (cited by lk-3e12e1d5-c317-4b7a-947e-4b0028a466cf, lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-9de2157a-52df-444b-a77d-a51e7a482bf3, lk-c2c33183-2a12-491e-8159-27e42899f26f)

```text
Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor werken, gaat de verificatietermijn in vanaf de datum van ontvangst door de aanbesteder van de schuldvordering en de gedetailleerde staat van de gerealiseerde werken als bedoeld in artikel 95, § 1. Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor leveringen, gaat de verificatietermijn in vanaf de levering die wordt vastgesteld overeenkomstig artikel 120. Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor diensten, gaat de verificatietermijn in vanaf de datum van de volledige of gedeeltelijke beëindiging van de diensten die wordt vastgesteld overeenkomstig de bepalingen van de opdrachtdocumenten.
Indien toepassing wordt gemaakt van voornoemde afwijkingsmogelijkheid, wordt in geval van overschrijding van de toepasselijke verificatietermijn, de betalingstermijn verminderd naar rato van het aantal dagen overschrijding van de verificatietermijn. Omgekeerd wordt de betalingstermijn geschorst naar rato van het aantal dagen:
1° overschrijding van de termijn waarover de opdrachtnemer beschikt om zijn factuur in te dienen;
2° dat nodig is om het antwoord van de opdrachtnemer te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld als bedoeld in artikel 30bis, § 4, en 30ter, § 4, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, alsook in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.]5
§ 4. [3 Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken. Van de artikelen 38/7, 38/9, §§ 1 tot 3 en 38/10, §§ 1 tot 3 kan echter afgeweken worden in behoorlijk verantwoorde gevallen zonder dat het noodzakelijk karakter van de afwijking moet worden aangetoond.
De motiveringen van de afwijkingen moeten niet opgenomen worden in het bestek. De afwijkingen op de artikelen 10, 12, 13, 18, 25 tot 30, 38/9, §§ 1 tot 3, 38/10, §§ 1 tot 3, 44 tot 61, 66, 68, 70 tot 73, 78, 79 tot 81, 84, 86, 96, 121, 123, 151 en 154 worden echter wel uitdrukkelijk gemotiveerd in het bestek. Indien deze motivering ontbreekt, wordt de afwijking voor niet geschreven gehouden. Deze sanctionering geldt niet in onderstaande gevallen :
1° in geval van een door de partijen ondertekende overeenkomst;
2° [4 ...]4
Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken en, in voorkomend geval, op elke dienstverlening in dat verband. Voor deze opdrachten mag afgeweken worden van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3, mits naleving van het vierde lid.
De lijst van de bepalingen waarvan wordt afgeweken, wordt voor alle opdrachten uitdrukkelijk vooraan in het bestek vermeld.]3
----------
(1)<KB 2014-05-22/03, art. 5, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2018-04-15/01, art. 7, 005; Inwerkingtreding : 28-04-2018>
(5)<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 2. - Gemeenschappelijke bepalingen opdrachten voor werken, leveringen en diensten
Afdeling 1. - Algemeen kader
Gebruik elektronische middelen
```

### procurement-execution-rules-2013 p-d080b59fa98c13d2ec0983d5 (context by lk-3e12e1d5-c317-4b7a-947e-4b0028a466cf, lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-9de2157a-52df-444b-a77d-a51e7a482bf3, lk-c2c33183-2a12-491e-8159-27e42899f26f)

```text
Art. 10.Ongeacht of elektronische middelen worden gebruikt of niet, vindt de mededeling, uitwisseling en opslag van informatie op zodanige wijze plaats dat de integriteit en de vertrouwelijkheid van de gegevens wordt gewaarborgd.
Elk schriftelijk stuk dat met elektronische middelen werd opgesteld en dat in de ontvangen versie een macro, computervirus of andere schadelijke instructie vertoont, kan in een veiligheidsarchief worden opgenomen. Voor zover technisch noodzakelijk, kan dit stuk als niet ontvangen worden beschouwd en wordt de afzender daarvan onmiddellijk op de hoogte gebracht.
De [1 aanbesteder]1 kan het gebruik van elektronische middelen toestaan [2 middelen toestaan]2 voor het uitwisselen van schriftelijke stukken. [2 ...]2
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 10, 004; Inwerkingtreding : 30-06-2017>
Leidend ambtenaar
```

### procurement-execution-rules-2013 p-13520a31e0b7068cdf33235a (cited by lk-3e12e1d5-c317-4b7a-947e-4b0028a466cf, lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-9de2157a-52df-444b-a77d-a51e7a482bf3, lk-c2c33183-2a12-491e-8159-27e42899f26f, lk-e21c86f2-b8c5-437b-a5fe-6b02e6695d0e)

```text
Art. 5.[1 Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen.
Onverminderd artikel 6, § 5, is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-f883e0991051e43ee029f500 (cited by lk-3e12e1d5-c317-4b7a-947e-4b0028a466cf, lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-9de2157a-52df-444b-a77d-a51e7a482bf3, lk-c2c33183-2a12-491e-8159-27e42899f26f, lk-e21c86f2-b8c5-437b-a5fe-6b02e6695d0e)

```text
Art. 6.[1 § 1. Onverminderd de paragrafen 2 tot 4 is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:
1° de opdrachten voor leveringen geplaatst bij onderhandelings procedure zonder voorafgaande bekendmaking of bij onderhandelingsprocedure zonder voorafgaande oproep tot mededinging overeenkomstig de artikelen 42, § 1, 3° en 4°, c), en 124, § 1, 9° tot 11°, van de wet en artikel 25, 3°, b) en c), van de wet defensie en veiligheid ;
2° de opdrachten voor verzekeringsdiensten, bankdiensten en diensten in verband met beleggingen van financiële instellingen die vallen onder de CPV-codes 66100000-1 tot en met 66720000-3 alsook de diensten van financiële instellingen van categorie 12 van bijlage 1 van de wet defensie en veiligheid;
3° de opdrachten inzake gezondheids- en sociale diensten van categorie 25 van bijlage 2 van de wet defensie en veiligheid;
4° de in bijlage III bij de wet bedoelde sociale diensten en andere specifieke diensten, met uitzondering van deze die zijn opgenomen in de voormelde bijlage onder de omschrijvingen "Hotels en restaurants" en "Juridische dienstverlening, voor zover niet uitgesloten op grond van artikel 28, § 1, eerste lid, 4° of 108, § 1, eerste lid, 2°, samen gelezen met artikel 28, § 1, eerste lid, 4° ";
5° de samengevoegde opdrachten van aanbestedende overheden van meerdere landen;
6° de opdrachten die betrekking hebben op de oprichting en de werking van een gemengde vennootschap met het oog op de uitvoering van een opdracht;
7° de opdrachten die onder het toepassingsgebied van titel 3 van de wet vallen en worden geplaatst ofwel door personen die genieten van bijzondere of alleenrechten, ofwel door overheidsbedrijven voor opdrachten die geen betrekking hebben op hun taken van openbare dienst in de zin van een wet, een decreet of een ordonnantie;
8° de opdrachten tot aanstelling van een bedrijfsrevisor.
§ 2. Op de in paragraaf 1, 1° tot 6°, bedoelde opdrachten, zijn de artikelen 1 tot 9, 67, 69, 95, 120, 127, 156 en 160 van toepassing.
Op de in het eerste lid bedoelde opdrachten, alsook op de in paragraaf 1, 7° en 8°, bedoelde opdrachten, zijn de artikelen 12, § 4, 12/1, 37 tot 38/6, 38/19, 62, eerste lid, 1°, en tweede lid, alsook artikel 62/1, van toepassing.
§ 3. Dit besluit is van toepassing op de in bijlage III bij de wet bedoelde juridische diensten met CPV-code 79100000-5 tot en met 79140000-7 en 75231100-5, voor zover het geen diensten betreft als bedoeld in het tweede lid.
Dit besluit is niet toepasselijk op de in artikel 28, § 1, eerste lid, 4°, a) en b), van de wet bedoelde opdrachten tot aanstelling van een advocaat in het kader van een vertegenwoordiging in rechte of ter voorbereiding van een procedure in rechte. Hetzelfde geldt voor de in artikel 28, § 1, eerste lid, 4°, c) tot e), van de wet bedoelde juridische diensten.
§ 4. Ongeacht het geraamde opdrachtbedrag zijn op de opdrachten geplaatst door de overheidsbedrijven en die ressorteren onder het toepassingsgebied van titel 3 van de wet en van titel 2 van de wet defensie en veiligheid, de artikelen 9, §§ 2 en 3, 69, 95, 127 en 160 van dit besluit niet toepasselijk.
§ 5. De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-4444dc1806b41c544e15e9f6 (context by lk-3e12e1d5-c317-4b7a-947e-4b0028a466cf, lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-9de2157a-52df-444b-a77d-a51e7a482bf3, lk-c2c33183-2a12-491e-8159-27e42899f26f, lk-e21c86f2-b8c5-437b-a5fe-6b02e6695d0e)

```text
Art. 7.[1 Dit hoofdstuk en de artikelen 12, § 4, 37 tot 38/19 en 61 tot 63 zijn toepasselijk op de raamovereenkomst.
Wat de opdrachten betreft die op basis van de raamovereenkomst worden geplaatst, zijn alle bepalingen toepasselijk, onverminderd het bepaalde in de artikelen 5 en 6 en behoudens andersluidende bepaling in de opdrachtdocumenten. Voor de bedoelde opdrachten mag evenwel niet worden afgeweken van de bepalingen van de artikelen 9, §§ 2 en 3, 12/1, 37 tot 38/6, 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/19, 62, eerste lid, 1° en tweede lid, 62/1 en 69.]1
----------
(1)<KB 2017-06-22/01, art. 7, 004; Inwerkingtreding : 30-06-2017>
```

### public-procurement-act-2016 p-c85f2ca518b5a09cc1c9bde1 (context by lk-3e12e1d5-c317-4b7a-947e-4b0028a466cf)

```text
Art. 91
HOOFDSTUK 7. - Overheidsopdrachten van beperkte waarde
Bepalingen die van toepassing zijn op overheidsopdrachten van beperkte waarde - Aanvaarde factuur
```

### public-procurement-act-2016 p-819d1f9927a5340aa9690d55 (cited by lk-3e12e1d5-c317-4b7a-947e-4b0028a466cf)

```text
Art. 92
TITEL 3. - Overheidsopdrachten in de speciale sectoren
HOOFDSTUK I. - Toepassingsgebied
Afdeling 1. - Toepassingsgebied ratione personae
Toepassingsgebied - Algemeen
```

### public-procurement-act-2016 p-c37cdd54468b1e4582cfce44 (context by lk-3e12e1d5-c317-4b7a-947e-4b0028a466cf)

```text
Art. 93
Toepassingsgebied in functie van de geraamde waarde van de opdracht
```

### procurement-execution-rules-2013 p-5e6464ec498059f16dc1e739 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-c2c33183-2a12-491e-8159-27e42899f26f)

```text
Art. 83.§ 1. Een dagboek van de werken, opgemaakt in de door de [2 aanbesteder]2 aanvaarde vorm en door de aannemer geleverd, wordt op elke bouwplaats door de [2 aanbesteder]2 en uitsluitend door haar bijgehouden. Zij tekent er dagelijks onder meer de onderstaande inlichtingen in op :
1° de aanduiding van de weersomstandigheden, de werkonderbrekingen wegens ongunstige weersomstandigheden, de werkuren, het aantal en de hoedanigheid van de op de bouwplaats tewerkgestelde arbeiders, de aangevoerde materialen, het gebruikte materieel, het materieel buiten dienst, de ter plaatse gedane proeven, de verstuurde monsters, de onvoorziene omstandigheden, alsmede de louter toevallige en minder belangrijke bevelen aan de aannemer;
2° de gedetailleerde notities van alle op de bouwplaats controleerbare elementen, die nuttig zijn voor het berekenen van de aan de aannemer te verrichten betalingen, zoals uitgevoerde werken, uitgevoerde hoeveelheden, aangevoerde producten die in rekening mogen worden gebracht. Deze gedetailleerde notities maken integraal deel uit van het dagboek van de werken, maar kunnen in voorkomend geval in bijlagen van het dagboek worden opgetekend;
3° in voorkomend geval, de gegevens en opmerkingen die overeenstemmen met de inhoud van het coördinatiedagboek als bedoeld in de regelgeving betreffende de tijdelijke of mobiele bouwplaatsen.
§ 2. Onverminderd de eventuele verplichtingen inzake het bijhouden van het coördinatiedagboek, staat het de [2 aanbesteder]2 vrij geen dagboek van de werken of een gedeelte ervan bij te houden. In dat geval vermeldt zij dat in de opdrachtdocumenten.
Evenwel dienen de gedetailleerde notities steeds te worden bijgehouden ingeval van opdrachten tegen andere dan globale prijzen.
§ 3. De inlichtingen vermeld in het dagboek van de werken en in de gedetailleerde notities zijn afkomstig van de [2 aanbesteder]2, de aannemer en, in voorkomend geval, van de coördinator inzake veiligheid en gezondheid. Op verzoek van de aanbestedende overheid verstrekt de aannemer alle nuttige inlichtingen voor het regelmatig bijhouden van het dagboek van de werken.
De vermeldingen in het dagboek van de werken en in de gedetailleerde notities worden ondertekend door de [2 aanbesteder]2 en medeondertekend door de aannemer of zijn vertegenwoordiger, alsook, in voorkomend geval, door de coördinator inzake veiligheid en gezondheid.
§ 4. Indien hierover onenigheid is, maakt de aannemer bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3, verzonden binnen de vijftien dagen na de betwiste vermelding of gedetailleerde notities, zijn opmerkingen aan de [2 aanbesteder]2 bekend. Hij formuleert zijn opmerkingen op duidelijke en omstandige wijze.
Indien hij zijn opmerkingen niet mededeelt op de wijze en binnen de termijn zoals hierboven beschreven, wordt de aannemer geacht akkoord te gaan met de vermeldingen in het dagboek van de werken en in de gedetailleerde notities.
Wanneer deze opmerkingen niet als gegrond worden beschouwd, wordt de aannemer hierover per [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 ingelicht.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Aansprakelijkheid van de aannemer
```

### procurement-execution-rules-2013 p-53eb6b234052217936e49e2a (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-c2c33183-2a12-491e-8159-27e42899f26f)

```text
Art. 84. § 1. De aannemer is aansprakelijk voor alle werken die door hem of door zijn onderaannemers zijn uitgevoerd tot de definitieve oplevering van het geheel van de werken.
Gedurende de waarborgtermijn moet de aannemer, naargelang de vereisten, aan het bouwwerk al de nodige werken en herstellingen uitvoeren om het in goede staat of in goede werking te houden.
Na de voorlopige oplevering is de aannemer evenwel niet aansprakelijk voor de schade waarvan de schuld niet bij hem ligt.
§ 2. Vanaf de voorlopige oplevering en onverminderd de bepalingen van paragraaf 1 betreffende zijn verplichtingen gedurende de waarborgtermijn, is de aannemer aansprakelijk voor de stevigheid van het bouwwerk en voor de goede uitvoering van de werken, overeenkomstig de artikelen 1792 en 2270 van het Burgerlijk Wetboek.
Middelen van optreden
Vermoeden van bedrog of slecht werk
```

### procurement-execution-rules-2013 p-34e0145a00c17725cb55a2f9 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-c2c33183-2a12-491e-8159-27e42899f26f)

```text
Art. 85.Wordt bedrog of slecht werk vermoed, dan kan de aannemer verplicht worden het uitgevoerde werk geheel of gedeeltelijk te slopen en te herbouwen. De kosten van sloping en herbouw komen, naargelang het vermoeden bewaarheid wordt of niet voor rekening van de aannemer of voor de [1 aanbesteder]1.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Vertragingsboetes
```

### procurement-execution-rules-2013 p-ff7b03ef762392d0bfadf8bd (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 86. § 1. De vertragingsboetes worden berekend op grond van de formule :
R = 0,45 x ((M x n2) / N2)
waarin :
R = het bedrag van de toe te passen boete;
M = het oorspronkelijke opdrachtbedrag;
N = het aantal werkdagen vastgesteld voor de uitvoering bij de aanvang van de opdracht;
n = het aantal dagen vertraging.
Indien de factor M evenwel niet meer bedraagt dan vijfenzeventig duizend euro terwijl N niet groter is dan honderd en vijftig dagen, wordt de noemer N2 door 150 x N vervangen.
§ 2. Indien de uitvoeringstermijn een gunningscriterium van de opdracht vormt, wordt de berekeningswijze van de vertragingsboetes vastgesteld in de opdrachtdocumenten. Zo niet is de formule van paragraaf 1 van toepassing.
§ 3. Wanneer de uitvoeringstermijn niet in werkdagen is uitgedrukt, wordt het getal N in de formule conventioneel verkregen door het aantal dagen van de uitvoeringstermijn te vermenigvuldigen met 0,7. In het verkregen product wordt naar beneden afgerond.
§ 4. Wanneer de opdracht uit verschillende delen of fasen bestaat, ieder met een eigen uitvoeringstermijn N en een eigen bedrag M, wordt voor de toepassing van de boeten elk van de onderdelen met een afzonderlijke opdracht gelijkgesteld.
§ 5. Indien de opdracht niet uit delen of fasen in de zin van paragraaf 4 bestaat, doch de opdrachtdocumenten gedeeltelijke uitvoeringstermijnen bepalen zonder dat deze daarom ook bindend zijn, moeten deze termijnen als louter indicatief worden beschouwd voor de uitvoering van de opdracht en wordt voor de toepassing van de boetes alleen de eindtermijn in aanmerking genomen. Indien de opdrachtdocumenten daarentegen vermelden dat de gedeeltelijke uitvoeringstermijnen dwingend zijn, dan wordt het niet in acht nemen ervan bestraft door speciale in die documenten daartoe voorziene boetes of indien geen dergelijke bepaling voorkomt, door boetes die volgens de in de paragrafen 1 en 2 bedoelde formule zijn berekend en waarin de factoren M en N op de gehele opdracht betrekking hebben. De hoogste boete voor elke gedeeltelijke uitvoeringstermijn van P werkdagen bedraagt evenwel :
(M / 20) x (P / N)
Indien een gedeeltelijke uitvoeringstermijn niet in werkdagen is uitgedrukt, wordt paragraaf 3 toegepast.
§ 6. Het totaalbedrag van de vertragingsboetes dat op een opdracht wordt toegepast, mag niet hoger zijn dan vijf procent van het bedrag M, zoals bepaald in paragraaf 1. Wanneer de uitvoeringstermijn een gunningscriterium van de opdracht vormt, kunnen de opdrachtdocumenten het bovengenoemde percentage verhogen tot maximum tien procent. Dit percentage wordt vastgesteld in verhouding tot de relatieve belangrijkheid van het gunningscriterium betreffende de uitvoeringstermijn.
De boetes waarvan het totaal geen vijfenzeventig euro per opdracht bereikt, worden niet aangerekend.
Ambtshalve maatregelen
```

### procurement-execution-rules-2013 p-bf355b96ce2626d94c21c835 (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 87.§ 1. Wanneer wordt vastgesteld dat de aannemer in gebreke is gebleven vóór het aanvangsbevel van de werken is afgeleverd, staat het uitblijven van dit bevel de toepassing van ambtshalve maatregelen niet in de weg.
Ingeval de werken reeds aangevat zijn, legt de in gebreke gebleven aannemer zijn werken stil vanaf de dag die hem wordt aangeduid. Alle werken die daarna wordt uitgevoerd, blijven kosteloos verworven door de aanbestedende overheid.
Nadat de aannemer hiervoor wordt opgeroepen, wordt de staat van de werken, het materieel en de materialen die op de bouwplaats zijn aangevoerd, opgemaakt.
De [2 aanbesteder]2 kan overgaan tot elke bouw of sloping of tot het nemen van elke andere maatregel die zij voor het behoud en de goede uitvoering van de werken nodig acht.
Behalve bij verbreking van de opdracht, is de [2 aanbesteder]2 gerechtigd, tegen vergoeding, van het materieel en de materialen van de aannemer waarvan zij hem de lijst bezorgt, gebruik te maken om de opdracht voort te zetten of te doen voortzetten.
De aannemer is verplicht binnen de kortst mogelijke tijd zijn materieel en materialen welke de [2 aanbesteder]2 niet wenst te behouden, van de bouwplaats te verwijderen.
De aannemer mag de voor zijn rekening verrichte werken volgen, evenwel zonder de uitvoering van de bevelen van de [2 aanbesteder]2 te hinderen.
De berichten betreffende de plaats en datum voor de oplevering van het voor zijn rekening uitgevoerde bouwwerk, worden aan de in gebreke gebleven aannemer betekend, hetzij bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3, hetzij via een schriftelijk stuk waarvan de aannemer de ontvangst bevestigt.
§ 2. Ingeval de maatregelen bedoeld in artikel 47, § 2, eerste lid, 2° en 3°, worden toegepast, worden de vertragingsboetes voor hun maximum bedrag opgelegd, overeenkomstig artikel 86, § 6.
Buiten het bedrag van de straffen, de boetes wegens laattijdige uitvoering en de slopingskosten, vallen de extra kosten ingevolge de nieuwe wijze van uitvoering ten laste van de in gebreke gebleven aannemer.
De voornoemde extra kosten maken het positief verschil uit tussen, enerzijds, het bedrag van de van ambtswege uitgevoerde werken desgevallend verhoogd met de belasting op de toegevoegde waarde en, anderzijds, het bedrag desgevallend verhoogd met de belasting op de toegevoegde waarde dat door de in gebreke gebleven aannemer voor die werken zou zijn aangerekend. Indien dat verschil negatief uitvalt, blijft het verworven door de [2 aanbesteder]2.
Komen niet in aanmerking voor de berekening van de extra kosten voor de werken voor rekening van de in gebreke gebleven aannemer :
1° binnen de perken van artikel 80, § 1, de werken in meer of in min die van ambtswege door de [2 aanbesteder]2 werden bevolen na kennisgeving van de beslissing tot het nemen van maatregelen van ambtswege;
2° [4 de prijsherzieningen bedoeld in artikel 38/7, § 1;]4
3° de nieuwe eenheidsprijzen overeengekomen met de aannemer belast met de uitvoering van de opdracht voor rekening, bij toepassing van artikel 80, § 2, en 81.
Vallen eveneens voor rekening van de in gebreke gebleven aannemer, de kosten van het voor rekening aangaan van de nieuwe opdracht of opdrachten. Ongeacht de voor de opdracht of opdrachten gebruikte gunningswijze, worden deze kosten op één percent van de oorspronkelijke aannemingssom van deze opdracht of opdrachten aangerekend, zonder vijftien duizend euro te overschrijden.
§ 3. Wanneer de aannemer gedurende de waarborgtermijn zijn verplichtingen overeenkomstig artikel 84, § 1, niet nakomt, kan de [2 aanbesteder]2, na ingebrekestelling bij proces-verbaal overeenkomstig artikel 44, § 2, de herstellings- en verbouwingswerken voor rekening van de in gebreke gestelde aannemer uitvoeren of doen uitvoeren.
Hetzelfde geldt wanneer de aannemer bij het verstrijken van de waarborgtermijn zijn verplichtingen overeenkomstig artikel 84, § 2, niet nakomt.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
```

### procurement-execution-rules-2013 p-8d82c9f6a3a69ce72bbd158e (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 41, 004; Inwerkingtreding : 30-06-2017>
Inhoudingen voor niet betaalde lonen, sociale lasten en belastingen die zijn verschuldigd
```

### procurement-execution-rules-2013 p-2243daaf7e88c9c65cd0a3bc (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-9de2157a-52df-444b-a77d-a51e7a482bf3, lk-c2c33183-2a12-491e-8159-27e42899f26f, lk-e21c86f2-b8c5-437b-a5fe-6b02e6695d0e)

```text
Art. 4.Overeenkomstig [1 artikel 167 van de wet]1 en artikel 44 van de wet defensie en veiligheid zijn de in dit besluit vermelde termijnen in dagen te begrijpen als termijnen in kalenderdagen, behoudens wanneer een termijn uitdrukkelijk in werkdagen is bepaald.
----------
(1)<KB 2017-06-22/01, art. 5, 004; Inwerkingtreding : 30-06-2017>
Toepassingsgebied
```

### civil-code-book-7-act-2026 p-e0aa97535dcff3ab9446455a (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-9de2157a-52df-444b-a77d-a51e7a482bf3)

```text
20° de artikelen 1719 tot 1728;
21° artikel 1728bis, ingevoegd bij de wet van 29 december 1983 en laatstelijk gewijzigd bij de wet van 13 april 1997;
22° artikel 1728ter, ingevoegd bij de wet van 29 december 1983;
23° artikel 1728quater, ingevoegd bij de wet van 29 december 1983;
24° artikel 1729;
25° artikel 1730, vervangen bij de wet van 29 december 1983 en gewijzigd bij de wet van 25 april 2007;
26° artikel 1731, vervangen bij de wet van 29 december 1983;
27° artikel 1732;
28° artikel 1733, vervangen bij de wet van 20 februari 1991;
29° artikel 1735;
30° artikel 1736, vervangen bij de wet van 20 februari 1991;
31° artikel 1737;
32° artikel 1738, vervangen bij de wet van 20 februari 1991;
33° artikel 1739;
34° artikel 1740, vervangen bij de wet van 20 februari 1991;
35° artikel 1741;
36° artikel 1742, gewijzigd bij de wet van 4 november 1969 en de wet van 20 februari 1991;
37° artikel 1743, gewijzigd bij de wet van 20 februari 1991;
38° artikel 1744;
39° artikel 1745, gewijzigd bij de wet van 20 februari 1991;
```

### civil-code-book-7-act-2026 p-d281bc665e87b0d940f4d2a4 (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-9de2157a-52df-444b-a77d-a51e7a482bf3)

```text
40° artikel 1747;
41° artikel 1748, gewijzigd bij de wet van 7 maart 1929, de wet van 4 november 1969, en de wet van 20 februari 1991;
42° de artikelen 1749 tot 1752;
43° de artikel 1754 tot 1757;
44° artikel 1758, gewijzigd bij de wet van 20 februari 1991;
45° artikel 1760;
46° artikel 1762bis, ingevoegd bij de wet van 30 mei 1931;
47° de artikelen 1779 en 1780;
48° de artikelen 1787 tot 1797;
49° artikel 1798, vervangen bij de wet van 19 februari 1990 en gewijzigd bij de wet van 11 juli 2013;
50° artikel 1799;
51° de artikelen 1874 tot 1891;
52° artikel 1894;
53° de artikelen 1914 tot 1922;
54° artikel 1923, gewijzigd bij de wet van 10 december 1990 en het koninklijk besluit van 20 juli 2000;
55° artikel 1924, gewijzigd bij de wet van 10 december 1990 en het koninklijk besluit van 20 juli 2000;
56° de artikelen 1925 tot 1938;
57° artikel 1939, gewijzigd bij de wet van 15 december 1949;
58° artikel 1940, vervangen bij de wet van 13 februari 2003;
59° artikel 1941, gewijzigd bij de wet van 13 februari 2003;
```

### civil-code-book-7-act-2026 p-2c26db7cc75caf9bf69ed9e2 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-9de2157a-52df-444b-a77d-a51e7a482bf3)

```text
60° de artikelen 1942 tot 1949;
61° artikel 1950, gewijzigd bij de wetten van 20 maart 1948 en 10 december 1990 en het koninklijk besluit van 20 juli 2000;
62° artikel 1951;
63° de artikelen 1952 tot 1954, vervangen bij de wet van 4 juli 1972;
64° de artikelen 1954bis tot 1954quater, ingevoegd bij de wet van 4 juli 1972;
65° de artikelen 1955 tot 1963;
66° artikel 1964, gewijzigd bij de wet van 8 mei 2019;
67° artikel 1965;
68° artikel 1966, gewijzigd bij de wet van 10 januari 2010;
69° de artikelen 1967 tot 1981;
70° de artikelen 1983 en 1984;
71° artikel 1984bis, ingevoegd bij de wet van 15 mei 2024;
72° de artikelen 1985 tot 1989;
73° artikel 1990, vervangen bij de wet van 14 juli 1976;
74° de artikelen 1991 tot 2002;
75° artikel 2003, gewijzigd bij de wet van 15 december 1949, de wet van 17 maart 2013, de wet van 25 april 2014 en de wet van 21 december 2018;
76° artikel 2004;
77° artikel 2005, gewijzigd bij de wet van 25 april 2014;
78° de artikelen 2006 tot 2010;
79° artikel 2044;
```

### civil-code-book-7-act-2026 p-1477e804e70ba716e80208d2 (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-9de2157a-52df-444b-a77d-a51e7a482bf3)

```text
80° artikel 2045, laatstelijk gewijzigd bij de wet van 17 maart 2013;
81° de artikelen 2046 tot 2058;
82° artikel 2270;
83° artikel 2273.
Afdeling 2. - Opheffing van de wet van 25 augustus 1885 die de wetgeving betreffende de koopvernietigende gebreken herziet
```

### civil-code-book-7-act-2026 p-4e0b07968594dcc79e269c00 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-9de2157a-52df-444b-a77d-a51e7a482bf3)

```text
Art. 46. De wet van 25 augustus 1885 die de wetgeving betreffende de koopvernietigende gebreken herziet wordt opgeheven.
Afdeling 3. - Opheffing in het Gerechtelijk Wetboek
```

### civil-code-book-7-act-2026 p-9b050d20d4c883a5b70e6267 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-9de2157a-52df-444b-a77d-a51e7a482bf3)

```text
Art. 49. De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-7-act-2026 p-a1b1b703e0b194d9db44abbe (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-9de2157a-52df-444b-a77d-a51e7a482bf3)

```text
Art. 50. Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### civil-code-book-7-act-2026 p-5b6ea5b8f1133c3afcd8e3f1 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-9de2157a-52df-444b-a77d-a51e7a482bf3)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-0743 Integraal Verslag : 16 juli 2026
```

### civil-code-book-7-act-2026 p-5d7861071eca0259415835fd (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-9de2157a-52df-444b-a77d-a51e7a482bf3)

```text
Art. 43. In artikel 16, § 1, 15° en 17°, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen gecoördineerd op 14 juli 1994 wordt het woord "2044" telkens vervangen door het woord "7.7.9".
Afdeling 11. - Verwijzingen
```

### civil-code-book-7-act-2026 p-70a9addc495eb6389eccae37 (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-9de2157a-52df-444b-a77d-a51e7a482bf3)

```text
Art. 44. De Koning is bevoegd om elke wettelijke bepaling te wijzigen om de verwijzing naar een bepaling van het oud Burgerlijk Wetboek te vervangen door de overeenkomstige bepalingen van het Burgerlijk Wetboek.
HOOFDSTUK 4. - Opheffingsbepalingen
Afdeling 1. - Opheffingen in het oud Burgerlijk Wetboek
```

### civil-code-book-7-act-2026 p-231f8eb57d4d9d76bf27b425 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-9de2157a-52df-444b-a77d-a51e7a482bf3)

```text
Art. 45. In het oud Burgerlijk Wetboek worden de volgende artikelen opgeheven:
1° de artikelen 1582 tot 1594;
2° artikel 1596;
3° artikel 1597, gewijzigd bij de wetten van 5 juli 1963 en van 17 juni 2008;
4° de artikelen 1598 tot 1603;
5° artikel 1604, gewijzigd bij de wet van 1 september 2004;
6° de artikelen 1605 tot 1649;
7° de artikelen 1649bis tot 1649octies, ingevoegd bij de wet van 1 september 2004 en laatstelijk gewijzigd bij de wet van 21 februari 2024;
8° artikel 1649nonies, ingevoegd bij de wet van 20 maart 2022;
9° de artikelen 1650 tot 1675;
10° artikel 1676, gewijzigd bij de wetten van 13 februari 2003, 9 mei 2007 en 17 maart 2013;
11° de artikelen 1677 tot 1687;
12° artikel 1688, gewijzigd bij de wetten van 15 december 1949 en van 5 mei 2014;
13° de artikelen 1701/1 tot 1701/19, ingevoegd bij de wet van 20 maart 2022;
14° de artikelen 1702 tot 1713;
15° artikel 1714, gewijzigd bij de wet van 20 februari 1991, de wet van 25 april 2007 en de wet van 21 december 2013;
16° artikel 1714bis, ingevoegd bij de wet van 25 april 2007;
17° artikel 1715, gewijzigd bij de wet van 20 februari 1991;
18° artikel 1716, hersteld bij de wet van 25 april 2007;
19° artikel 1717, eerste lid, gewijzigd bij de wet van 20 februari 1991 en de wet van 13 april 1997;
```

### procurement-execution-rules-2013 p-d82ab7cbfa11005bb35240ae (context by lk-9de2157a-52df-444b-a77d-a51e7a482bf3)

```text
Art. 63.In de gevallen van verbreking als bedoeld in de [2 artikelen 61 tot 62/1]2, wordt de opdracht vereffend in de staat waarin die zich bevindt op basis van de uitgevoerde prestaties op de datum van verbreking.
De [2 artikelen 61 tot 62/1]2 zijn zowel van toepassing op de raamovereenkomst als op de erop volgende opdrachten die op basis van die raamovereenkomst zijn gesloten. De [1 aanbesteder]1 kan evenwel beslissen dat de verbreking van de raamovereenkomst geen gevolgen heeft voor de daarop gebaseerde lopende opdrachten.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 31, 004; Inwerkingtreding : 30-06-2017>
Opleveringen en waarborgen
```

### procurement-execution-rules-2013 p-f67bacb655ca4b49d982906a (cited by lk-9de2157a-52df-444b-a77d-a51e7a482bf3)

```text
Art. 64. De prestaties worden slechts opgeleverd nadat de controles, de keuringen en de voorgeschreven proeven voldoening schenken. Naargelang het geval wordt in een voorlopige oplevering voorzien na afloop van de uitvoering van de prestaties die het voorwerp van de opdracht uitmaken en, bij het verstrijken van de waarborgtermijn, in een definitieve oplevering die de volledige beëindiging van de opdracht aangeeft, behalve bij eventuele toepassing van de artikelen 1792 en 2270 van het Burgerlijk Wetboek op de opdrachten waarop zij betrekking hebben.
Wat de raamovereenkomst betreft die met één enkele opdrachtnemer is gesloten, geldt, behoudens andersluidende bepaling in de opdrachtdocumenten, de laatste oplevering voor een opdracht die op basis van de raamovereenkomst is gesloten als oplevering ervan.
```

### procurement-execution-rules-2013 p-f70783c406067329513b0c63 (context by lk-9de2157a-52df-444b-a77d-a51e7a482bf3)

```text
Art. 65.§ 1. De door de opdrachtnemer verstrekte waarborg wordt geregeld in de bepalingen van dit artikel en, in voorkomend geval, in de aanvullende bepalingen van de opdrachtdocumenten.
§ 2. Van iedere beschadiging of buitendienststelling moet een door de leidend ambtenaar gedateerd en ondertekend proces-verbaal worden opgemaakt.
Dat proces-verbaal moet vóór het verstrijken van de waarborgtermijn worden opgemaakt en binnen dertig dagen aan de opdrachtnemer worden betekend.
De opdrachtnemer is maar aansprakelijk zo die formaliteiten werden vervuld.
§ 3. Onverminderd het artikel 84, vervangt de opdrachtnemer op zijn kosten en binnen de opgelegde termijn, overeenkomstig de oorspronkelijke voorschriften, de producten die gebreken vertonen die geen gebruik toelaten dat in overeenstemming is met de voorwaarden van de opdracht of die buiten dienst geraken in de loop van de waarborgtermijn bij normaal dienst gebruik.
De beschadigingen die aan toeval, overmacht of abnormaal gebruik van de geleverde producten zijn te wijten, vallen niet onder de waarborg, tenzij naar aanleiding van het voorval slecht werk of een gebrek aan het licht komt dat een reden is om de vervanging te eisen.
Al de producten die uit de dienst werden genomen in de loop van de waarborgtermijn en waarvan de vervanging afhangt van de opdrachtnemer, worden te zijner beschikking gehouden en worden door hem weggehaald binnen de hem opgelegde termijn, die aanvangt de dag waarop er hem kennis is van gegeven. Na afloop van deze termijn wordt de [2 aanbesteder]2 eigenaar van deze voorwerpen, behalve zo de opdrachtnemer binnen deze termijn schriftelijk gevraagd heeft ze op zijn kosten en risico terug te sturen.
§ 4. [1 Wanneer de opdrachtnemer niet overgaat tot de in de paragraaf 3 bedoelde vervanging, betaalt hij de waarde, inclusief btw, van de producten die moeten worden vervangen en de kosten, eveneens inclusief btw, verbonden aan die vervanging.]1
De [2 aanbesteder]2 kan er echter mee instemmen dat beschadigingen die tijdens de waarborgtermijn zijn opgetreden, door de opdrachtnemer op eigen kosten wordt hersteld.
Wanneer de herstelling in de werkplaatsen van de [2 aanbesteder]2 geschiedt, omvat de rekening die moet worden overgemaakt de waarde van de grondstoffen en het arbeidsloon, vermeerderd met het overeenstemmende deel van de algemene onkosten der werkplaatsen van de [2 aanbesteder]2.
§ 5. Op de producten die ter vervanging worden geleverd, is de waarborgtermijn integraal van toepassing.
De waarborgtermijn wordt eventueel verlengd met de tijd gedurende dewelke het product niet kon worden gebruikt ten gevolge van beschadiging.
----------
(1)<KB 2014-02-07/10, art. 72, 002; Inwerkingtreding : 03-03-2014>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Afdeling 11. - Algemene betalingsvoorwaarden
```

### procurement-execution-rules-2013 p-054f1f2822c6c3e3c25aaf26 (context by lk-e21c86f2-b8c5-437b-a5fe-6b02e6695d0e)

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
Dossiernummer : 2013011409
Naar boven
Naar boven
```

### procurement-execution-rules-2013 p-253c21c86a32dee3d737559c (cited by lk-e21c86f2-b8c5-437b-a5fe-6b02e6695d0e)

```text
Titel
2013021005
14 JANUARI 2013. - [Koninklijk besluit tot bepaling van de algemene uitvoeringsregels van de overheidsopdrachten] <KB 2017-06-22/01, art. 1, 004; Inwerkingtreding : 30-06-2017> (NOTA : Raadpleging van vroegere versies vanaf 14-02-2013 en tekstbijwerking tot 16-09-2024)
Bron: Kanselarij van de Eerste Minister
Publicatie: 14 februari 2013
Nummer: 2013021005
bladzijde: 8752
Dossiernummer: 2013-01-14/09
Inwerkingtreding : 1 juli 2013
Erratum :Publicatie van 26 maart 2013, nummer 2013021021, bladzijde 19216, Rechtzetting beeld van de officiële publicatie
7 gearchiveerde versies
35 uitvoeringbesluiten
```

### procurement-execution-rules-2013 p-a67d679f6949cce4d76cffbc (context by lk-e21c86f2-b8c5-437b-a5fe-6b02e6695d0e)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
Omzetting
```

### procurement-execution-rules-2013 p-49911e86042b0a86f266739b (context by lk-e21c86f2-b8c5-437b-a5fe-6b02e6695d0e)

```text
Belasting over de toegevoegde waarde
```

### procurement-execution-rules-2013 p-9728f7c33e98572df6beb095 (cited by lk-e21c86f2-b8c5-437b-a5fe-6b02e6695d0e)

```text
Art. 3.Elk bedrag, waarde of kost vermeld in dit besluit is een bedrag, waarde of kost zonder belasting over de toegevoegde waarde [1 , tenzij anders vermeld]1 .
----------
(1)<KB 2014-02-07/10, art. 66, 002; Inwerkingtreding : 03-03-2014>
Vaststelling van de termijnen
```

### programme-act-2006-12-27 p-2a70331b81a5b42cc4c48f1e (context by lk-2034f2c9-017d-4615-91ae-efea66aac9a8)

```text
Art. 51. Artikel 79, � 2, van hetzelfde Wetboek, ingevoegd bij de wet van 20 juli 2006, wordt aangevuld met het volgende lid :
" De persoon die de belasting in aftrek heeft gebracht geheven van de goederen en de diensten die hem worden geleverd, van de goederen die hij heeft ingevoerd en van de intracommunautaire verwervingen die hij heeft verricht, is er toe gehouden de aldus afgetrokken bedragen aan de Staat terug te storten als hij, op het tijdstip waarop hij deze handeling heeft verricht, wist of moest weten dat de verschuldigde belasting, in de ketting van de handelingen, niet werd of zal worden gestort aan de Staat met de bedoeling de belasting te ontduiken. "
Afdeling 2. - Wijzigingen van het koninklijk besluit nr 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven.
```

### programme-act-2006-12-27 p-5b614de046625d0b072833fa (cited by lk-2034f2c9-017d-4615-91ae-efea66aac9a8)

```text
Art. 52. Artikel 1 van het koninklijk besluit nr 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven, gewijzigd bij de koninklijke besluiten van 27 december 1977, 19 juni 1981, 29 juli 1981, 16 november 1982, 17 maart 1992, 21 december 1993 en 20 oktober 1995, wordt vervangen als volgt :
" Artikel 1. - Het normale tarief van de belasting over de toegevoegde waarde voor goederen en diensten bedoeld in het Wetboek bedraagt 21 pct.
In afwijking van het eerste lid wordt de belasting geheven tegen het verlaagd tarief van :
a) 6 pct. voor de goederen en diensten opgenomen in tabel A van de bijlage bij dit besluit. Dit verlaagd tarief mag evenwel niet toegepast worden als de diensten bedoeld in tabel A bijkomstig deel uitmaken van een complexe overeenkomst die hoofdzakelijk andere diensten tot voorwerp heeft;
b) 12 pct. voor de goederen en diensten opgenomen in tabel B van de bijlage bij dit besluit. "
```

### programme-act-2006-12-27 p-52798aee038caddda7d29100 (context by lk-2034f2c9-017d-4615-91ae-efea66aac9a8)

```text
Art. 53. In artikel 1bis, � 1, van hetzelfde besluit, opgeheven bij het koninklijk besluit van 30 december 1999, hersteld bij het koninklijk besluit van 18 januari 2000 en gewijzigd bij de koninklijke besluiten van 19 december 2002, 14 januari 2004 en 19 januari 2006, worden de woorden " tot en met 31 december 2010 " ingevoegd tussen de woorden " vanaf 1 januari 2000 " en de woorden ", het werk in onroerende staat ".
```

### programme-act-2006-12-27 p-73553fbc96b8253da6ef50e6 (context by lk-2034f2c9-017d-4615-91ae-efea66aac9a8)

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
Dossiernummer : 2006122730
Naar boven
Naar boven
```

### programme-act-2006-12-27 p-e4b315befbfbf3ab1d7d950a (cited by lk-2034f2c9-017d-4615-91ae-efea66aac9a8)

```text
Titel
2006021362
27 DECEMBER 2006. - Programmawet (I). (NOTA : Raadpleging van vroegere versies vanaf 28-12-2006 en tekstbijwerking tot 04-06-2024)
Bron: Kanselarij van de Eerste Minister
Publicatie: 28 december 2006
Nummer: 2006021362
bladzijde: 75178
Dossiernummer: 2006-12-27/30
Inwerkingtreding : 7 januari 2007
Opheffing : 1 april 2007 (ART. 206)
Erratum :Publicatie van 24 januari 2007, nummer 2007200103, bladzijde 3067 beeld van de offici�le publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2004003022 2005003682 2006003099 2006003339 2003012228 2006022887 2003003368 1991071751 2006014273 1968080501 2005021090 1971063001 1947062660 2006202314 2005021182 1993009167 1923053150 2006022703 2000003794 2003021248 2006022732 1939121901 1991022051 1978080401 2006202312 1978102310 2002012455 1967102410 2005021099 1997003241 1996022170 2000022082 1970060309 1971041001 2003003367 2003022481 2005021175 1970072012 1865050550 1936033102 1939113002 1984021127 1965041207 2006009449 1981001048 1991003014 1997022063 2001022201 1927030201 1944122850 1967101056 1969062710 2001012803 1998021488 1994021117 1984022160 1997022010 1967111030 2002021488 1969070305 2004021170 2003012302 1991021064
49 gearchiveerde versies
111 uitvoeringbesluiten
```

### programme-act-2006-12-27 p-3956ef9a6ee3c373def1179f (context by lk-2034f2c9-017d-4615-91ae-efea66aac9a8)

```text
Inhoudstafel
TITEL I. - Algemene bepaling.
```

### vat-rates-royal-decree-20-coordinated p-f4bd8f84065a13f5216c0a2a (context by lk-2034f2c9-017d-4615-91ae-efea66aac9a8)

```text
VII.
Banden en binnenbanden.
VIII.
Brandstoffen (opgeheven bij W 18.07.2025)
IX.
Betaaltelevisie. (opgeheven bij W 28.12.2011)
X.
Huisvesting in het kader van het sociaal beleid
XI.
Huisvesting in het kader van het sociaal beleid - Privé-initiatief
Tabel C – Goederen en diensten onderworpen aan het tarief van 0 pct.
I.
Periodieke publicaties
[Top]
```

### vat-rates-royal-decree-20-coordinated p-d3948dc55d5b40e7c952b5cd (cited by lk-2034f2c9-017d-4615-91ae-efea66aac9a8)

```text
Artikel 1
(De tekst van KB nr. 20, artikel 1, werd aangevuld met de bepaling onder c), met ingang van 01.04.2019 (Art. 2, KB 13.04.2019, B.S. 26.04.2019, pg. 40552))
[historiek]
Het normale tarief van de belasting over de toegevoegde waarde voor goederen en diensten bedoeld in het Wetboek bedraagt 21 pct.
In afwijking van het eerste lid wordt de belasting geheven tegen het verlaagd tarief van:
a) 6 pct. voor de goederen en diensten opgenomen in tabel A van de bijlage bij dit besluit. Dit verlaagd tarief mag evenwel niet toegepast worden als de diensten bedoeld in tabel A bijkomstig deel uitmaken van een complexe overeenkomst die hoofdzakelijk andere diensten tot voorwerp heeft;
b) 12 pct. voor de goederen en diensten opgenomen in tabel B van de bijlage bij dit besluit.
c) 0 pct. voor de goederen en diensten opgenomen in tabel C van de bijlage bij dit besluit.
[Top]
Tijdelijke bepalingen
```

### vat-rates-royal-decree-20-coordinated p-f976c11a07282e62a04bf282 (context by lk-2034f2c9-017d-4615-91ae-efea66aac9a8)

```text
Artikel 1bis
(De tekst van KB nr. 20, artikel 1bis, is vervallen met ingang van 01.04.2023 - Het artikel was van toepassing t.e.m. 31.03.2023 (Art. 64, W 21.12.2022, B.S. 29.12.2022, pg. 102555, Numac: 2022043130). Het verlaagd tarief van 6 pct. voor de levering van elektriciteit, is vanaf 01.04.2023 opgenomen in tabel A, rubriek XIV, § 1, van de bijlage van KB nr. 20 (Art. 4, W 19.03.2023, B.S. 29.03.2023, pg. 34683, Numac: 2023030776))
[historiek]
(Vervallen)
[Top]
Artikel 1bis/1
(De tekst van KB nr. 20, artikel 1bis/1, is vervallen met ingang van 01.04.2023 - Het artikel was van toepassing t.e.m. 31.03.2023 (Art. 65, W 21.12.2022, B.S. 29.12.2022, pg. 102555, Numac: 2022043130). Het verlaagd tarief van 6 pct. voor de levering van aardgas en van warmte via warmtenetten, is vanaf 01.04.2023 opgenomen in tabel A, rubriek XIV, § 2, van de bijlage van KB nr. 20 (Art. 4, W 19.03.2023, B.S. 29.03.2023, pg. 34683, Numac: 2023030776))
[historiek]
(Vervallen)
[Top]
```

### programme-act-2006-12-27 p-dd8e00660d3be5c3fae0beae (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109, lk-8c37a201-5531-4c46-99d3-0c6b9bcab3e8)

```text
Art. 124. Tegen de beslissingen betreffende de toepassing van dit hoofdstuk kan bij de arbeidsrechtbank beroep worden ingesteld. Het moet op straffe van verval binnen drie maanden na de betekening van de bestreden beslissing worden ingediend.
```

### programme-act-2006-12-27 p-2447abbd8214799f21cc9463 (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109, lk-8c37a201-5531-4c46-99d3-0c6b9bcab3e8)

```text
Art. 125.� 1. Het slachtoffer en zijn rechthebbenden die schadeloos werden gesteld bij toepassing van dit hoofdstuk of van een gelijkaardige buitenlandse wetgeving voor ��n van de ziekten bedoeld in [3 artikel 118]3, kunnen geen beroep instellen tegen de aansprakelijke derde voor de schade, en dit met inbegrip van zijn eventuele aangestelden of lasthebbers, met als doel een integrale schadeloosstelling daarvoor te verkrijgen voor zover dat deze laatste onder het toepassingsgebied van de uitvoeringsbesluiten van artikel 116, 2� en 3�, valt.
� 2. In afwijking van � 1, blijft de burgerlijke rechtsvordering mogelijk ten voordele van het slachtoffer of zijn rechthebbenden tegen de aansprakelijke derde wanneer laatstgenoemde de ziekte opzettelijk heeft veroorzaakt.
Iedere derde aansprakelijke die het slachtoffer heeft blijven blootstellen aan het risico van bloostelling aan asbest terwijl een Belgische overheid hem een bevel met betrekking tot asbest of met een weerslag op de blootstelling aan asbest heeft gegeven en waaraan geen gevolg wordt gegeven of waarnaar hij zich niet strikt voegt en dit binnen de vastgestelde termijn, wordt beschouwd als een persoon die de ziekte opzettelijk heeft veroorzaakt.
� 3. Voor het bedrag van de tussenkomsten van het Asbestfonds, treedt [1 Fedris]1 in de rechten van het slachtoffer of zijn rechthebbenden ten opzichte van de bedoelde aansprakelijke derde voor de schade.
� 4. Het slachtoffer en zijn rechthebbenden dienen [2 Fedris]2 alle voor de uitoefening van dit recht nodige informatie te verstrekken. De Koning kan de nadere regels van deze verplichting bepalen. Het slachtoffer moet het Fonds vooraf elke overeenkomst tussen hem en de schuldenaar van de schadeloosstelling voor akkoord voorleggen.
[3 � 5. In de gevallen waarin voor het slachtoffer, op grond van de � � 1er en 2, een burgerlijke-aansprakelijkheidsvordering openstaat, verjaart de vordering tot vergoeding van de schade door letsel of overlijden door het verstrijken van vijf jaren te rekenen van de dag volgend op die waarop het slachtoffer zowel met de schade als met de daarvoor aansprakelijke persoon bekend is geworden.]3
----------
(1)<KB 2017-11-23/22, art. 226, 032; Inwerkingtreding : 01-01-2017>
(2)<KB 2017-11-23/22, art. 227, 032; Inwerkingtreding : 01-01-2017>
(3)<W 2019-05-05/07, art. 6, 035; Inwerkingtreding : 01-06-2019>
Afdeling 6. - Diverse bepalingen.
```

### programme-act-2006-12-27 p-bc2163bc961b200e72a322c6 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109, lk-8c37a201-5531-4c46-99d3-0c6b9bcab3e8)

```text
Art. 126. Artikel 579 van het Gerechtelijk Wetboek, vervangen bij de wet van 24 juni 1969 en gewijzigd bij de wetten van 16 augustus 1971 en 13 december 2005, wordt aangevuld met de volgende bepaling :
" 6� van de betwistingen in verband met de tegemoetkomingen van het Schadeloosstellingsfonds voor asbestslachtoffers, ingesteld bij de programmawet (I) van 27 december 2006 ".
```

### programme-act-2006-12-27 p-2580b30d47aef9daa76dee34 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109, lk-8c37a201-5531-4c46-99d3-0c6b9bcab3e8)

```text
Art. 132. In artikel 6 van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, wordt een 10� ingelast, luidende :
" 10� een tegemoetkoming te betalen aan de slachtoffers van asbest overeenkomstig Titel IV, Hoofdstuk VI, van de programmawet (I) van 27 december 2006 ".
Afdeling 7. - Slotbepaling.
```

### programme-act-2006-12-27 p-ffd948d6158d0332701825ef (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109, lk-8c37a201-5531-4c46-99d3-0c6b9bcab3e8)

```text
Art. 133. Dit hoofdstuk treedt in werking op 1 april 2007 met uitzondering van de artikelen 116, 2� en 3�, en 125, �� 1 en 2.
De artikelen 116, 2� en 3�, en 125, �� 1 en 2 treden gelijktijdig in werking op een, door de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, bepaalde datum.
(NOTA : Inwerkingtreding van artikelen 116, 2� en 3�, en 125, �� 1 en 2, vastgesteld op 01-04-2007 door KB 2007-05-11/35, art. 19)
HOOFDSTUK VII. - Dagbedrag van de minimum invaliditeitsuitkering.
```

### programme-act-2006-12-27 p-94bf4ad3df8fccfbc363b83f (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109, lk-8c37a201-5531-4c46-99d3-0c6b9bcab3e8)

```text
Art. 134. In artikel 87, laatste lid, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, ingevoegd bij de wet van 24 december 2002, worden de woorden " 93 en 93bis " "vervangen door de woorden " 93, 93bis en 93ter ".
```

### chamber-doc-51-2773-031 p-594726961c785fbd621c63cd (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 115 Art. 115
La gestion, la tutelle et le contrôle sur le Fonds amiante Het beheer van, het toezicht op en de controle van
s’exercent conformément aux dispositions légales et het Asbestfonds worden verricht overeenkomstig de
réglementaires qui s’appliquent à la gestion, la tutelle et wettelijke en reglementaire bepalingen van toepassing
le contrôle sur le Fonds des maladies professionnelles. op het beheer van, het toezicht op en de controle van
het Fonds voor de beroepsziekten.
CHAMBRE · 5e SESSION DE LA 51e LÉGISLATURE KAMER · 5e ZITTING VAN DE 51e ZITTINGSPERIODE
2006 2007
DOC 51 2773/031 47
La tutelle et le contrôle sur le Fonds amiante sont Het toezicht op en de controle van het Asbestfonds
exercés par les commissaires de gouvernement et par worden uitgeoefend door de regeringscommissarissen
les réviseurs désignés pour exercer la tutelle et le con- en de revisoren aangewezen om het toezicht op en de
trôle sur le Fonds des maladies professionnelles. controle van het Fonds voor de beroepsziekten uit te
oefenen.
Section 2 Afdeling 2
Financement Financiering
```

### chamber-doc-51-2773-031 p-f270eaaad1fea31639de6219 (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 116 Art. 116
Les ressources du Fonds amiante sont constituées De inkomsten van het Asbestfonds bestaan uit :
par :
1° un montant annuel de 10 millions d’euros; 1° een jaarlijks bedrag van 10 miljoen euro;
Par arrêté délibéré en Conseil des ministres, le Roi Bij een besluit vastgesteld na overleg in de Minister-
peut décider d’indexer le montant visé sous ce point en raad kan de Koning gelijktijdig met de indexering van de
même temps qu’Il indexe le montant du produit de coti- opbrengst van de bijdragen bedoeld onder punt 2°, het
sations visé sous le point 2°. onder dit punt vermeld bedrag indexeren.
Le Roi détermine, par arrêté délibéré en Conseil des Bij een besluit vastgesteld na overleg in de Minister-
ministres, et au plus tard le 31 janvier de chaque année, raad bepaalt de Koning uiterlijk op 31 januari van elk
la source et les modalités de versement de ce montant. jaar, de bron van alsook de nadere regels voor de stor-
Pour 2007, la date du 31 janvier est remplacée par celle ting van dit bedrag. Voor het jaar 2007 wordt de datum
du 1er avril; van 31 januari door deze van 1 april vervangen;
2° le produit de cotisations à charge des employeurs 2° de opbrengst van bijdragen ten laste van de werk-
dont le rendement est au moins égal au montant visé au gevers waarvan het rendement ten minste gelijk is aan
1°. het bedrag bedoeld in 1°.
Le Roi, par arrêté délibéré en Conseil des ministres, De Koning bepaalt, bij een besluit vastgesteld na over-
détermine les catégories d’employeurs redevables de leg in de Ministerraad, de categorieën van werkgevers
cotisations, le mode de calcul et d’établissement des die bijdragen verschuldigd zijn, de berekenings- en vast-
cotisations ainsi que les modalités de perception de ces stellingswijze van de bijdragen en tevens de inningswijze
```

### chamber-doc-51-2773-031 p-472a2ccd2024f1135fcdf2ff (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
cotisations. van deze bijdgragen.
Cette cotisation est payée par l’employeur à l’orga- Deze bijdrage wordt door de werkgever betaald aan
nisme compétent de perception des cotisations de sé- de bevoegde inninginstelling van de sociale zekerheids-
curité sociale, dans les mêmes délais et dans les mê- bijdragen, binnen dezelfde termijnen en onder dezelfde
mes conditions que les cotisations de sécurité sociale voorwaarden als de sociale zekerheidsbijdragen voor
pour les travailleurs salariés. de werknemers.
Le produit de la cotisation est transmis par l’organisme De opbrengst van de bijdrage wordt door de bevoegde
compétent de perception des cotisations de sécurité inninginstelling van de sociale zekerheidsbijdragen ge-
sociale au Fonds des maladies professionnelles en vue stort aan het Fonds voor de beroepsziekten met het doel
d’être affecté au Fonds d’indemnisation des victimes de om voor het Schadeloosstellingsfonds voor asbest-
l’amiante. slachtoffers bestemd te worden.
Les dispositions du régime général de la sécurité so- De bepalingen van de algemene regeling van de so-
ciale des travailleurs salariés, notamment en ce qui con- ciale zekerheid voor werknemers, met name wat betreft
cerne les déclarations avec justification des cotisations, de aangiften met verantwoording van de bijdragen, de
les délais en matière de paiement, l’application des sanc- betalingstermijnen, de toepassing van de burgerlijke
CHAMBRE · 5e SESSION DE LA 51e LÉGISLATURE KAMER ·5e ZITTING VAN DE 51e ZITTINGSPERIODE
2006 2007
48 DOC 51 2773/031
tions civiles et les dispositions pénales, le contrôle, le sancties en de strafbepalingen, het toezicht, de bevoegde
juge compétent en cas de contestation, la prescription rechter ingeval van betwisting, de verjaring inzake
```

### chamber-doc-51-2773-031 p-2eb9273cb1e0f77eceb10bce (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
en matière d’actions judiciaires, le privilège et la com- rechtsvorderingen, het voorrecht en de mededeling van
munication du montant de la créance de l’organisme het bedrag van de schuldvordering van bevoegde inning-
compétent de perception des cotisations de sécurité instelling van de sociale zekerheidsbijdragen, zijn van
sociale, sont applicables. toepassing.
Sans préjudice de l’application des autres sanctions Onverminderd de toepassing van de andere burger-
civiles et des dispositions pénales, l’employeur à l’égard lijke sancties en de strafbepalingen, is de werkgever ten
duquel il est établi qu’il a commis une ou plusieurs faus- aanzien van wie wordt vastgesteld dat hij één of meer-
ses déclarations visant à éluder le paiement de la coti- dere valse aangiften heeft gedaan om de betaling van
sation ou partie de celui-ci, est redevable d’une indem- de bijdrage of een deel ervan te ontduiken, een forfaitaire
nité forfaitaire dont le montant est égal au double des vergoeding verschuldigd waarvan het bedrag gelijk is
cotisations éludées, et dont le produit est transmis par aan het dubbel van de ontdoken bijdragen, en waarvan
l’organisme compétent de perception des cotisations de de opbrengst door bevoegde inninginstelling van de so-
sécurité sociale au Fonds des maladies professionnel- ciale zekerheidsbijdragen wordt gestort aan het Fonds
les en vue d’être affecté au Fonds d’indemnisation des voor de beroepsziekten met het doel om voor het
victimes de l’amiante. Schadeloosstellingfonds voor asbestslachtoffers be-
stemd te worden.
3° pour le financement de l’intervention du Fonds d’in- 3° ter financiering van de tussenkomst van het Scha-
demnisation des victimes de l’amiante en faveur des tra- deloosstellingfonds voor asbestslachtoffers ten gunste
vailleurs indépendants victimes de l’asbestose, le Roi van de zelfstandige werknemers slachtoffers van asbes-
peut, par arrêté délibéré en Conseil des ministres, pré- tose, kan de Koning, bij een besluit vastgesteld na over-
```

### chamber-doc-51-2773-031 p-34ba5f9348e25dfce5f5cbd5 (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
voir un financement par le biais de la sécurité sociale leg in de Ministerraad, een financiering langs de sociale
des travailleurs indépendants. zekerheid voor de zelfstandige werknemers bepalen.
4° des dotations et legs; 4° schenkingen en legaten;
5° les récupérations obtenues à la suite d’un droit de 5° de teruggevorderde bedragen bekomen ingevolge
subrogation exercé par le Fonds des maladies profes- een subrogatierecht dat het Fonds voor de beroeps-
sionnelles conformément aux dispositions de l’article 125, ziekten uitoefent overeenkomstig de bepalingen van ar-
```

### chamber-doc-51-2773-031 p-8954a23cc0a1ee68446066d4 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
§ 2. tikel 125, § 2.
```

### chamber-doc-51-2773-031 p-7bac065fbe729e301c8e44de (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 132 Art. 132
À l’article 6 des les lois relatives à la prévention des In artikel 6 van de wetten betreffende de preventie
maladies professionnelles et à la réparation des dom- van beroepsziekten en de vergoeding van de schade
mages résultant de celles-ci, coordonnées le 3 juin 1970, die uit die ziekten voortvloeit, gecoördineerd op 3 juni
est inséré un 10° rédigé comme suit : 1970, wordt een 10° ingelast, luidende :
CHAMBRE · 5e SESSION DE LA 51e LÉGISLATURE KAMER · 5e ZITTING VAN DE 51e ZITTINGSPERIODE
2006 2007
DOC 51 2773/031 55
« 10° de payer une indemnité aux victimes de l’amian- « 10° een tegemoetkoming te betalen aan de slacht-
te conformément au Titre IV, Chapitre VI, de la loi-pro- offers van asbest overeenkomstig Titel IV, Hoofdstuk VI,
gramme (I) du … ». van de programmawet (I) van … ».
Section 7 Afdeling 7
Disposition finale Slotbepaling
```

### chamber-doc-51-2773-031 p-388c5aaf4a48d1356a23f2d0 (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 133 Art. 133
Le présent chapitre entre en vigueur le 1er avril 2007 Dit hoofdstuk treedt in werking op 1 april 2007 met
à l’exception des articles 116, 2° et 3°, et 125, §§ 1 et 2. uitzondering van de artikelen 116, 2° en 3°, en 125, §§ 1
en 2.
Les articles 116, 2° et 3°, et 125, §§ 1er et 2 entrent De artikelen 116, 2° en 3°, en 125, §§ 1 en 2 treden
simultanément en vigueur à la date fixée par le Roi, par gelijktijdig in werking op een, door de Koning, bij een
arrêté délibéré en Conseil des ministres. besluit vastgesteld na overleg in de Ministerraad, be-
paalde datum.
CHAPITRE VII HOOFDSTUK VII
Montant journalier de l’indemnité Dagbedrag van de minimum
d’invalidité minimum invaliditeitsuitkering
```

### chamber-doc-51-2773-031 p-3a4d3825a15536d288a25d00 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 134 Art. 134
Dans l’article 87, dernier alinéa, de la loi relative à In artikel 87, laatste lid, van de wet betreffende de
l’assurance obligatoire soins de santé et indemnités, verplichte verzekering voor geneeskundige verzorging
coordonnée le 14 juillet 1994, inséré par la loi du 24 dé- en uitkeringen, gecoördineerd op 14 juli 1994, ingevoegd
cembre 2002, les mots « 93 et 93bis » sont remplacés bij de wet van 24 december 2002, worden de woorden
par les mots « 93, 93bis et 93ter ». « 93 en 93bis » »vervangen door de woorden « 93, 93bis
en 93ter ».
```

### chamber-doc-54-2369-001 p-3dfe67c539d9f183c87f254e (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
voor de beroepsziekten, verschillende bronnen als comme modalités de financement diverses sources.
financieringsmodaliteiten.
Vooreerst een jaarlijkse subsidie van 10 miljoen Tout d’abord, une subvention annuelle de 10 millions
euro van de Federale Staat, waarvan de bron en de d’euros de l’État fédéral, dont la source et les modalités
stortingsmodaliteiten bepaald zijn bij koninklijk besluit de versement doivent être déterminées par arrêté royal
uiterlijk op 31 januari van elk jaar. Van bij het begin wordt au plus tard le 31 janvier de chaque année. Depuis le
deze bron gevoed door de btw. Het gaat dus om een début, c’est la TVA qui alimente cette source. Il s’agit
alternatieve financiering. donc d’un financement alternatif.
Vervolgens gaat het om de opbrengst van de bijdra- Il s’agit ensuite du produit de cotisations à charge des
gen ten laste van de werkgevers waarvan het rende- employeurs dont le rendement est au moins égal à la
ment minstens gelijk is aan de subsidie van de Staat. subvention de l’État. L’arrêté royal du 11 mai 2007 por-
Het koninklijk besluit van 11 mei 2007 ter uitvoering tant exécution du chapitre VI, du titre IV, de la loi-pro-
van hoofdstuk VI, van titel IV, van de programmawet gramme (I) du 27 décembre 2006 portant création d’un
(I) van 27 december 2006 tot oprichting van een Fonds d’indemnisation des victimes de l’amiante a fixé
Schadeloosstellingsfonds voor asbestslachtoffers heeft le taux de cette cotisation à 0,01 % des rémunérations
het bedrag van deze bijdrage vastgelegd op 0,01 % prise en considération pour le calcul des cotisations de
van het loon dat in aanmerking wordt genomen voor de sécurité sociale.
berekening van de socialezekerheidsbijdragen.
Enfin, pour les travailleurs indépendants, un finan-
Tot slot wordt voor de zelfstandigen in een financiering cement via la sécurité sociale pour les travailleurs
```

### chamber-doc-54-2369-001 p-5c2dbcb058f53c9fc2bac54e (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
voorzien via de sociale zekerheid voor de zelfstandige indépendants, a été prévu, qui est fixé par un arrêté
werknemer, bij een koninklijk besluit vastgesteld na royal délibéré en Conseil des ministres, en fonction des
overleg in de Ministerraad, in functie van de reële noden. besoins réels.
De financiering van het AFA, vastgelegd bij zijn Le financement de l’AFA, fixé à sa création, se basait
oprichting, was gebaseerd op ramingen uitgevoerd op essentiellement sur des estimations réalisées sur base
basis van de beschikbare cijfers in het kankerregister des chiffres disponibles au niveau du registre du cancer
(2004 en 2005) voor mesothelioom en op basis van de (2004 et 2005) pour les mésothéliomes et sur base des
door het FBZ vergoede slachtoffers. victimes indemnisées par le FMP.
De verdeling 50/50 van de financiering vloeide voort La répartition 50/50 du financement venait quant à
uit de idee dat de ondernemingen en de Staat een elle de l’idée d’une coresponsabilité historique entre
gedeelde verantwoordelijkheid dragen voor aandoe- les entreprises et l’État dans les dommages causés par
ningen veroorzaakt door asbest en dat de betaling van l’amiante et que le paiement des cotisations constitue
de bijdragen een compensatie is voor de burgerlijke la contrepartie de l’immunité civile pour l’employeur.
onschendbaarheid van de werkgever.
Sinds enkele jaren zijn de toegenomen reserves Depuis quelques années, l’augmentation des ré-
van het fonds het voorwerp van steeds terugkerende serves du Fonds a fait l’objet de remarques récurrentes.
opmerkingen.
Zo heeft het Rekenhof in zijn Boek 2011 over de socia- La cour des comptes notamment, dans son Cahier
le zekerheid conclusies en aanbevelingen geformuleerd. 2011 relatif à la sécurité sociale a émis des conclusions
et recommandations.
```

### chamber-doc-54-2369-001 p-107c6ef775e8b22128f44cc2 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
KAMER 4e ZITTING VAN DE 54e ZITTINGSPERIODE 2016 2017 CHAMBRE 4e SESSION DE LA 54e LÉGISLATURE
DOC 54 2369/001 5
Naar aanleiding van dit verslag besliste het beheers- Suite à ce rapport, le comité de gestion du FMP a
comité van het FBZ een werkgroep op te richten om na décidé de constituer un groupe de travail en vue d’une
te denken over het gebruik van de financiële middelen réflexion sur l’utilisation des moyens financiers dont
waarover het Asbestfonds beschikt. Op basis van deze dispose le fonds Amiante. Sur base notamment de ces
denkoefening werden een aantal zaken gerealiseerd réflexions, certaines choses ont été réalisées (prise en
(tenlasteneming van geneeskundige verzorging en hulp charge des soins de santé et de l’aide de tiers à partir
aan derden vanaf 2012 voor personen met dezelfde de 2012 pour les personnes qui ne bénéficient pas de
aandoening die geen recht hebben op deze tussenkom- ces interventions, pour la même affection, en vertu des
sten, krachtens de wetten op de beroepsziekten private lois maladies professionnelles secteur privé ou secteur
sector of openbare sector, en tenlasteneming door het public et mise à charge du Fonds amiante des frais
Asbestfonds van de administratieve kosten die tot dan d’administration qui jusque là étaient à charge du FMP).
toe ten laste kwamen van het FBZ. Deze maatregelen Ces mesures étaient nécessaires et ont été positives
waren noodzakelijk en gunstig, maar vormen geen mais ne constituaient pas une réforme structurelle du
structurele hervorming van het financieringssysteem. système de financement.
Sinds 2013 vestigt het Beheerscomité bij de presen- Depuis 2013, chaque année, lors de la présentation
tatie van de begroting van het Asbestfonds elk jaar de des budgets du Fonds amiante, le Comité de gestion
aandacht op dit probleem zonder dat er een oplossing attire l’attention sur ce problème.
wordt aangereikt.
```

### programme-act-2006-12-27 p-65abb1275e684a1b8fd347c6 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 115.Het beheer van, het toezicht op en de controle van het Asbestfonds worden verricht overeenkomstig de wettelijke en reglementaire bepalingen van toepassing op het beheer van, het toezicht op en de controle van [1 Fedris]1.
Het toezicht op en de controle van het Asbestfonds worden uitgeoefend door de regeringscommissarissen en de revisoren aangewezen om het toezicht op en de controle van [1 Fedris]1 uit te oefenen.
----------
(1)<KB 2017-11-23/22, art. 226, 032; Inwerkingtreding : 01-01-2017>
Afdeling 2. - Financiering.
```

### programme-act-2006-12-27 p-caa341a217bbd77353f137e1 (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 116. [7 De inkomsten van het Asbestfonds bestaan uit :
1� de opbrengst van de bijdragen ten laste van de werkgevers die geheel of gedeeltelijk onderworpen zijn aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, de werkgevers die onderworpen zijn aan de besluitwet van 7 februari 1945 betreffende de maatschappelijke veiligheid van de zeelieden ter koopvaardij en de werkgevers van de studenten bedoeld in artikel 17bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
Het bedrag van de bijdrage wordt vastgesteld op 0,01 % van de lonen die in aanmerking worden genomen voor de berekening van de socialezekerheidsbijdragen. De Koning bepaalt jaarlijks, bij een besluit vastgesteld na overleg in de Ministerraad, ten laatste in december van het jaar dat voorafgaat, op voorstel van het Beheerscomit� voor de beroepsziekten, op basis van de begrotingsvooruitzichten, het aantal trimesters waarvoor de bijdrage verschuldigd is. Bij gebrek aan een besluit genomen binnen de voormelde termijn, is de bijdrage verschuldigd voor het eerste en het tweede trimester.
De bijdrage wordt door de werkgever betaald aan de instelling die voor de inning van de sociale zekerheidsbijdragen bevoegd is, binnen dezelfde termijnen en onder dezelfde voorwaarden als de sociale zekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdrage wordt door de instelling die voor de inning van de sociale zekerheidsbijdragen bevoegd is, gestort aan het Asbestfonds.
De bepalingen van de algemene regeling van de sociale zekerheid voor werknemers, met name wat betreft de aangiften met verantwoording van de bijdragen, de betalingstermijnen, de toepassing van de burgerlijke sancties en de strafbepalingen, het toezicht, de bevoegde rechter ingeval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de instelling die voor de inning van de sociale zekerheidsbijdragen bevoegd is, zijn van toepassing.
Onverminderd de toepassing van de andere burgerlijke sancties en de strafbepalingen, is de werkgever ten aanzien van wie wordt vastgesteld dat hij ��n of meerdere valse aangiften heeft gedaan om de betaling van de bijdrage of een deel ervan te ontduiken, een forfaitaire vergoeding verschuldigd waarvan het bedrag gelijk is aan het dubbel van de ontdoken bijdragen, en waarvan de opbrengst door de instelling die voor de inning van de sociale zekerheidsbijdragen bevoegd is, wordt gestort aan het Asbestfonds;
2� een dotatie van de Federale Staat die, samen met de bijdrage bedoeld in de bepaling onder 1�, toelaat de uitgaven van het Asbestfonds te dekken, met uitzondering, tot en met 2025, van het forfaitair bedrag bedoeld in de bepaling onder 3�, dat wordt voorafgenomen van de reserve tot stand gebracht op 1 januari 2017 in het Asbestfonds door de zelfstandigen, voor de preventieprojecten en de projecten van academisch onderzoek die verband houden met de asbestproblematiek.
Deze dotatie wordt ingeschreven op de begroting van de FOD Sociale Zekerheid. De dotatie wordt gestort per trimestri�le schijf, ten laatste op het einde van de eerste maand van het trimester, aan het Asbestfonds.
De te hoge financiering of het tekort aan financiering bij het afsluiten van de rekeningen van het Asbestfonds zal deel uitmaken van een regularisatie: in geval van een tekort aan financiering zal de dotatie van het volgende jaar worden verhoogd met het overeenkomstige bedrag; in geval van te hoge financiering zal het Asbestfonds dit terugstorten aan de Staat;
3� een financiering via het sociaal statuut van de zelfstandigen voor de tussenkomst van het Asbestfonds ten gunste van de zelfstandigen die slachtoffers zijn van asbestose, dat door de Koning kan worden vastgesteld bij een besluit vastgesteld na overleg in de Ministerraad;
4� schenkingen en legaten;
5� de teruggevorderde bedragen verkregen ingevolge een subrogatierecht dat het Federaal agentschap voor beroepsrisico's (Fedris) uitoefent overeenkomstig de bepalingen van artikel 125, � 3.]7
----------
(1)<W 2009-12-23/04, art. 99, 008; Inwerkingtreding : 01-01-2010>
(2)<W 2012-03-29/08, art. 52, 013; Inwerkingtreding : 01-01-2012 . Opheffing : 31-12-2012>
(3)<W 2013-12-21/57, art. 27, 018; Inwerkingtreding : 06-02-2014>
(4)<W 2017-04-18/07, art. 32, 030; Inwerkingtreding : 01-01-2017>
(5)<W 2017-05-25/04, art. 3, 031; Inwerkingtreding : 01-01-2015>
(6)<W 2017-05-25/04, art. 4, 031; Inwerkingtreding : 01-01-2017>
```

### programme-act-2006-12-27 p-c4d10f29ac3302e06ae61b5d (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
(7)<W 2017-05-25/04, art. 5, 031; Inwerkingtreding : 01-01-2020>
```

### programme-act-2006-12-27 p-e64b9a7ea280b2fc2c05d056 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 117. Dit fonds wordt buiten RSZ-globaal beheer zoals bedoeld in artikel 5, eerste lid, 2�, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders ingesteld.
Afdeling 3. - Toepassingsgebied en procedure.
```

### asbestos-fund-royal-decree-2007-05-11 p-372108f96545e2a6aa90df35 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Artikel 1.Voor de toepassing van dit besluit, dient men te verstaan onder :
1° "de programmawet" : de programmawet (I) van 27 december 2006;
2° "de gecoördineerde wetten" : de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeien, gecoördineerd op 3 juni 1970;
3° [1 Fedris : het Federaal agentschap voor beroepsrisico's, bedoeld in artikel 3 van de wet van 16 augustus 2016 met betrekking tot de fusie van het Fonds voor arbeidsongevallen en het Fonds voor de beroepsziekten]1
4° "aanvraag" : iedere aanvraag om een tegemoetkoming bepaald in hoofdstuk VI van titel IV van de programmawet te bekomen;
5° "Asbestfonds" : het Schadeloosstellingfonds voor asbestslachtoffers, opgericht door artikel 113 van hoofdstuk VI van titel IV van de programmawet;
6° "mesothelioom" : primaire maligne epitheliale, sarcomateuze of gemengde tumor van de pleura, het peritoneum of het pericard;
7° "asbestose" : de longfibrose veroorzaakt door asbest. Zijn voor de toepassing van onderhavig besluit gelijkgesteld aan asbesose de diffuse bilaterale pleuraverdikkingen veroorzaakt door asbest.
----------
(1)<KB 2017-11-23/22, art. 228, 004; Inwerkingtreding : 01-01-2017>
HOOFDSTUK II. - Financiering.
```

### asbestos-fund-royal-decree-2007-05-11 p-af2bc776ecde7af0812ef8dc (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 2.
<Opgeheven bij W 2017-05-25/04, art. 6, 003; Inwerkingtreding : 01-01-2017>
```

### asbestos-fund-royal-decree-2007-05-11 p-f12e5ea84ae8ee23aaef5bda (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 3.§ 1. Het Asbestfonds wordt vanaf 1 april 2007 gefinancierd door het globaal financieel beheer in het sociaal statuut der zelfstandigen ingevoerd door het koninklijk besluit van 18 november 1996 strekkende tot invoering van een globaal financieel beheer in het sociaal statuut der zelfstandigen, met toepassing van hoofdstuk I van titel VI van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, ten belope van een jaarlijks bedrag dat bepaald wordt bij dit artikel.
§ 2. [1 Het in § 1 bedoelde jaarlijks bedrag wordt door de Koning in de loop van het eerste kwartaal dat volgt op het kalenderjaar X vastgelegd bij een in Ministerraad overlegd besluit. Dit bedrag stemt overeen met de in het kalenderjaar X door het Asbestfonds werkelijk verrichte tegemoetkomingen ten voordele van zelfstandigen die getroffen zijn door asbestose. Daartoe moet het bedrag van genoemde tegemoetkomingen van het Asbestfonds voor het jaar X door het Asbestfonds uiterlijk op 31 januari van het jaar dat volgt op het jaar X worden meegedeeld aan de [2 Directie-generaal Zelfstandigen]2 van de FOD Sociale Zekerheid. De [2 Directie-generaal Zelfstandigen]2 bezorgt ten laatste op 31 maart van het jaar dat volgt op het jaar X een kopie van het in Ministerraad overlegd besluit aan het RSVZ.
Het globaal financieel beheer in het sociaal statuut der zelfstandigen, ingevoerd door het koninklijk besluit van 18 november 1996 strekkende tot invoering van een globaal financieel beheer in het sociaal statuut der zelfstandigen, met toepassing van hoofdstuk I van titel VI van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, stort dit bedrag aan het Asbestfonds, uiterlijk de vijftiende werkdag die volgt op de bekendmaking van het in het eerste lid bedoelde besluit in het Belgisch Staatsblad.]1
----------
(1)<KB 2015-08-23/15, art. 1, 002; Inwerkingtreding : 30-12-2015>
(2)<KB 2019-06-23/15, art. 32, 005; Inwerkingtreding : 01-04-2019> <KB 2019-06-23/16, art. 32, 007; Inwerkingtreding : 01-04-2019>
HOOFDSTUK III. - De indiening van de aanvragen.
```

### asbestos-fund-royal-decree-2007-05-11 p-185ba680613de663cbdf2262 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Artikel 1. Dit artikel geeft enkele definities die het begrip van het besluit kunnen vergemakkelijken. Het artikel definieert onder andere de notie van "aanvraag". Deze moet in de ruimste betekenis van het woord worden begrepen, te weten de aanvraag van het slachtoffer, maar ook die van de rechthebbenden, en zowel een eerste aanvraag als een latere aanvraag (omstandigheid die men zeker nog zal zien in het geval van asbestose omdat dit een langdurige ziekte is).
Dit artikel definieert de ziekten die schadeloos kunnen gesteld worden : het mesothelioom en de asbestose.
De diffuse bilaterale pleurale verdikkingen veroorzaakt door asbest worden met asbestose gelijkgesteld in de mate dat, de oorzaak en de gevolgen van de ziekte dezelfde zijn maar dat de medische diagnose ze onderscheidt omwille van het feit dat de lokalisatie ervan verschilt, de long voor de asbestose en de pleura voor de diffuse bilaterale pleurale verdikkingen. Het gaat hier altijd om restrictieve longfunctiestoornissen veroorzaakt door asbest, die kunnen leiden tot ademhalingsinsufficiëntie.
Hoofdstuk II behandelt de financiering
```

### asbestos-fund-royal-decree-2007-05-11 p-84dc1cf6774fc94efa56cc26 (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 2. De inkomsten van het Asbestfonds bestaan uit :
1° een jaarlijks bedrag van 10 miljoen EUR waarvan de Koning de bron bij een apart besluit vastgesteld na overleg in ministerraad zal bepalen;
2° de opbrengst van een bijdrage ten laste van de werkgevers waarvan het rendement minstens gelijk is aan het bedrag bedoeld in 1° en waarvan de modaliteiten worden bepaald door dit artikel;
3° een aandeel van het globaal financieel beheer in het sociaal statuut van de zelfstandigen dat het voorwerp uitmaakt van artikel 3 van dit besluit.
```

### asbestos-fund-royal-decree-2007-05-11 p-2002e37510ea41d615262ed3 (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Artikel 2 bepaalt de categorieën van werkgevers die vanaf 1 april 2007 bijdragen verschuldigd zijn ter financiering van het Asbestfonds. De bijdragevoet is bepaald op 0,01 % om minstens een rendement gelijk aan 10 miljoen EUR te behalen.
De schattingen van de uitgaven zijn gebaseerd op de parameters die het Beheerscomité van het Fonds voor beroepsziekten voorstelde. De schattingen zullen het voorwerp zijn van een follow-up ten laatste op het moment op het tijdstip van de begrotingsopmaak. Deze follow-up zal, wat betreft mesothelioom de "beroepsslachtoffers" en de andere slachtoffer moeten onderscheiden en, in de mate van het mogelijke, de betrokken beroepssector. Wat betreft asbestose, zal het basisonderscheid "beroeps-" en "zelfstandige slachtoffers" zijn.
Indien, naar aanleiding van de follow-up, blijkt dat in realiteit de uitgaven verschillen van de schattingen die gedaan werden op grond van de parameters die voorgesteld werden door de sociale partners in verband met het aantal slachtoffers, rechthebbenden per slachtoffer, enz.; en dat hierdoor, de inkomsten van het Asbestfonds lager zijn dan de uitgaven, zal de bijdrage onmiddellijk worden aangepast. Deze aanpassing zal niet noodzakelijk veralgemeend worden, maar zal een bepaalde doelgroep kunnen hebben of zal kunnen variëren in functie van de gegevens die verstrekt werden door het Fonds voor beroepsziekten of het Asbestfonds.
```

### asbestos-fund-royal-decree-2007-05-11 p-c89fd18dcaef7123967f7e8d (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 3. Dit artikel bepaalt dat het globaal financieel beheer in het sociaal statuut van de zelfstandigen bijdraagt in de financiering van het Asbestfonds. Het aandeel van de zelfstandigen wordt bepaald in functie van het aantal zelfstandigen die getroffen zijn door asbestose dat het Asbestfonds ten laste neemt. Voor het jaar 2007 wordt het bedrag vastgelegd op 750.000 EUR.
Indien in de toekomst op grond van resultaten van de hierboven beschreven follow-up blijkt dat in realiteit het aantal zelfstandigen die ten laste genomen worden verschilt met het geschatte aantal, kan de Koning, bij een in Ministerraad overlegd besluit, dit aantal en het financieringsbedrag vastleggen. Indien het aantal en bedrag niet bepaald worden voor 31 december van het jaar X-1, bedraagt het bedrag voor het jaar X 750.000 EUR.
Hoofdstuk III behandelt de indiening van de aanvraag
```

### asbestos-fund-royal-decree-2007-05-11 p-0da2f6f67fb7892c56a8fec4 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 4.§ 1. [5 De aanvraag om vergoeding alsmede iedere aanvraag om herziening van reeds toegekende vergoedingen, bedoeld in artikel 119, § 1, van de programmawet moeten, om ontvankelijk te zijn, ingediend worden door het slachtoffer of zijn rechthebbenden :]5
1° ofwel door middel van het gepaste formulier dat [1 Fedris]1 ter beschikking stelt van de betrokkenen. Dit formulier, waarvan het model vastgesteld wordt door het [2 beheerscomité voor de beroepsziekten]2, is samengesteld uit een administratief en een medisch deel. Het moet vergezeld gaan van de gevraagde bewijsstukken. Het moet gedateerd en ondertekend worden door het slachtoffer of, ingeval deze laatste overleden is, door zijn rechthebbenden;
2° door middel van een door het [2 beheerscomité voor de beroepsziekten]2 goedgekeurd elektronisch model. Dit model moet ingevuld worden overeenkomstig de aanwijzingen die erin voorkomen.
§ 2. In afwijking van § 1 geniet het slachtoffer, dat voor de datum van inwerkingtreding van dit besluit geniet van een schadeloosstelling voor mesothelioom bij toepassing van de gecoördineerde wetten, ambtshalve van de tussenkomst van het Asbestfonds vanaf de inwerkingtreding van dit besluit en is vrijgesteld om een aanvraag in te dienen.
In afwijking van § 1 geniet het slachtoffer, dat voor de datum van inwerkingtreding van dit besluit geniet van een schadeloosstelling voor asbestose bij toepassing van de gecoördineerde wetten, ambtshalve van de tussenkomst van het Asbestfonds vanaf de inwerkingtreding van dit besluit, voor zover deze ziekte vanaf 1 januari 2001 erkend werd en is vrijgesteld om een aanvraag in te dienen.
Het slachtoffer die van een schadeloosstelling voor asbestose geniet bij toepassing van de gecoördineerde wetten ten gevolge een erkenning van vóór 1 januari 2001 moet een aanvraag indienen. Voor zover de aanvraag vóór 1 april 2010 ingediend wordt en gegrond wordt verklaard, wordt de aanvraag beschouwd als ingediend op de datum van inwerkingtreding van dit besluit.
[3 In afwijking van § 1 geniet het slachtoffer, dat op de eerste dag van de maand volgend op deze waarop de wet van 5 mei 2019 tot verbetering van de schadeloosstelling voor asbestslachtoffers in werking treedt, van een schadeloosstelling voor larynxkanker veroorzaakt door asbest of voor longkanker veroorzaakt door asbest bij toepassing van de gecoördineerde wetten, ambtshalve van de tussenkomst van het Asbestfonds vanaf deze datum.]3
[4 In afwijking van § 1, geniet het slachtoffer dat op de eerste dag van de maand volgend op deze waarop de wet van 14 juni 2022 tot wijziging van de programmawet (I) van 27 december 2006, teneinde eierstokkanker toe te voegen aan de lijst van de ziekten die door het Asbestfonds worden vergoed, in werking treedt, geniet van een schadeloosstelling voor ovariumcarcinoom veroorzaakt door asbest bij toepassing van de gecoördineerde wetten, ambtshalve van de tussenkomst van het Asbestfonds vanaf deze datum.]4
§ 3. [1 Fedris]1 bezorgt aan de rechthebbenden van een overleden persoon die van de tegemoetkoming bedoeld in artikel 120, § 1, van de programmawet genoot, een formulier om te bewijzen dat ze de voorwaarden vereist bij artikel 120, § 2, van voormelde wet vervullen.
Dit formulier wordt ambtshalve verstuurd naar de rechthebbenden die door [1 Fedris]1 kunnen worden geïdentificeerd na raadpleging van het Rijksregister van de natuurlijke personen. In de andere gevallen verstuurt [1 Fedris]1 dit formulier op verzoek van de rechthebbenden.
----------
(1)<KB 2017-11-23/22, art. 229, 004; Inwerkingtreding : 01-01-2017>
(2)<KB 2017-11-23/22, art. 230, 004; Inwerkingtreding : 01-01-2017>
(3)<KB 2019-12-09/09, art. 1, 006; Inwerkingtreding : 01-06-2019>
(4)<KB 2022-11-07/02, art. 1, 008; Inwerkingtreding : 19-08-2022>
(5)<KB 2023-02-03/06, art. 1, 009; Inwerkingtreding : 02-03-2023>
```

### asbestos-fund-royal-decree-2007-05-11 p-0a55103f0725ac439226b10b (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 18. Het Asbestfonds wordt door de instanties bevoegd in het kader van de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg naar en van het werk en voor beroepsziekten in de overheidssector op de hoogte gesteld van de erkenningsbeslissingen van de beroepsziekten die veroorzaakt zijn door het asbest en die bedoeld zijn in artikel 118 van de programmawet.
```

### asbestos-fund-royal-decree-2007-05-11 p-d33d5be9c1e4193480c6f80d (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 19. De artikelen 116, 2° en 3°, en 125, §§ 1 en 2, van de programmawet treden in werking op 1 april 2007.
```

### asbestos-fund-royal-decree-2007-05-11 p-72e370cd319394e575dc218a (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 20. Dit besluit heeft uitwerking met ingang van 1 april 2007.
```

### asbestos-fund-royal-decree-2007-05-11 p-935522626776296f8dbdb1ed (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Gewijzigd artikel :3
```

### asbestos-fund-royal-decree-2007-05-11 p-0ad89dea984236ab168b6bbd (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
We hebben de eer aan Uwe Majesteit een ontwerp van koninklijk besluit tot uitvoering van bepaalde artikelen van hoofdstuk VI van titel IV van de programmawet (I) van 27 december 2006 ter ondertekening voor te leggen.
Dit Hoofdstuk creëert een Fonds tot schadeloosstelling van de asbestslachtoffers, dat in de teksten "Asbestfonds" zal worden genoemd.
Dit Fonds is opgericht binnen het Fonds voor beroepsziekten waarin het organiek is geïntegreerd.
Het Asbestfonds heeft geen rechtspersoonlijkheid. Bijgevolg zullen al haar taken en de uitvoering van de beslissingen genomen in toepassing van het hoofdstuk VI van de titel IV van de voormelde programmawet een nieuwe opdracht voor het Fonds voor de beroepsziekten vormen.
De wetten met betrekking tot de preventie van beroepsziekten en de schadevergoeding die hieruit voortvloeit, gecoördineerd op 3 juni 1970, werden dientengevolge gewijzigd door in artikel 6 een 10° in te voegen, die de opdracht voor het Fonds voor de beroepsziekten om "een schadevergoeding aan de asbestslachtoffers te betalen conform titel IV, hoofdstuk VI, van de programmawet (I) van 27 december 2006", toevoegt.
Het financiële, administratieve en budgettaire beheer van het Asbestfonds moet het voorwerp uitmaken van een koninklijk besluit vastgelegd na overleg in de Ministerraad. Het dagelijks bestuur, het toezicht en de controle op het Asbestfonds worden uitgeoefend conform de wettelijke bepalingen die van toepassing zijn op het Fonds voor de beroepsziekten.
De tegemoetkoming van het Asbestfonds heeft betrekking op alle personen die een ziekte hebben die verband houdt met een blootstelling aan asbest. Momenteel is die tegemoetkoming beperkt tot de slachtoffers die een mesothelioom of een asbestose hebben.
Later zullen andere ziekten waarvan is bewezen dat ze op een determinerende manier het gevolg zijn van een blootstelling aan asbest in aanmerking komen om recht te krijgen op een tegemoetkoming van het Asbestfonds. Deze uitbreiding zal dienen te gebeuren door een koninklijk besluit vastgelegd na overleg in de Ministerraad.
De tegemoetkoming van het Asbestfonds bestaat, voor het slachtoffer zelf, uit een maandelijkse forfaitaire rente, en voor zijn rechthebbenden uit een vast kapitaal.
Dit besluit heeft tot doel :
1° de modaliteiten bepalen van het aandeel van de werkgevers en de zelfstandigen in de financiering van het Asbestfonds;
2° de regels te bepalen volgens dewelke de aanvragen tot tegemoetkoming dienen te worden ingediend en onderzocht;
3° de bedragen, de toekennings- en betalingsmodaliteiten van de maandelijkse forfaitaire rente aan het slachtoffer te bepalen en de cumulatieregeling tussen die maandelijkse renten en andere schadeloosstellingen die door het slachtoffer worden ontvangen voor dezelfde aandoening;
4° het bedrag en de betalingsmodaliteiten te bepalen van het kapitaal aan de rechthebbenden;
5° de inwerkingtreding vastleggen van de bepalingen van de programmawet betreffende de financiering van het Asbestfonds door de werkgevers en de zelfstandigen en tevens van de bepalingen in verband met de beperking van de beroepen in burgerlijke aansprakelijkheid tegen de aansprakelijke derde.
COMMENTAAR VAN DE ARTIKELS
Hoofdstuk I behandelt de definities
```

### asbestos-fund-royal-decree-2007-05-11 p-46fbb268d75e1061241e4ef0 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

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
Dossiernummer : 2007051135
Naar boven
Naar boven
```

### asbestos-fund-royal-decree-2007-05-11 p-3576f68cf1d051ff1f44c828 (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Titel
2007022862
11 MEI 2007. - Koninklijk besluit ter uitvoering van hoofdstuk VI, van titel IV, van de programmawet (I) van 27 december 2006 tot oprichting van een Schadeloosstellingfonds voor asbestslachtoffers(NOTA : Raadpleging van vroegere versies vanaf 29-05-2007 en tekstbijwerking tot 20-02-2023)
Bron: Sociale Zekerheid
Publicatie: 29 mei 2007
Nummer: 2007022862
bladzijde: 28434
Dossiernummer: 2007-05-11/35
Inwerkingtreding : 1 april 2007
Erratum :Publicatie van 11 juni 2007, nummer 2007022961, bladzijde 31501 beeld van de officiële publicatie
8 gearchiveerde versies
20 uitvoeringbesluiten
```

### asbestos-fund-royal-decree-2007-05-11 p-fa5eb7adaff869176daa3635 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Inhoudstafel
HOOFDSTUK I. - Definities.
```

### programme-act-2006-12-27-fr p-7799fb00585e1f50f43c0fec (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 124. Les décisions relatives à l'application du présent chapitre peuvent faire l'objet d'un recours devant le tribunal du travail. A peine de déchéance, il doit être introduit dans les trois mois de la notification de la décision contestée.
```

### programme-act-2006-12-27-fr p-1b28dc6df286a6ef844dc4b1 (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 125.§ 1er. La victime et ses ayants droit qui ont été indemnisés en application du présent chapitre ou d'une législation étrangère équivalente pour une des maladies visées [3 à l'article 118]3, ne peuvent exercer un recours contre le tiers responsable du dommage, en ce compris ses éventuels préposés ou mandataires, aux fins d'obtenir une réparation intégrale de celui-ci que si ce dernier tombe sous le champ d'application des arrêtés d'exécution de l'article 116, 2° et 3°.
§ 2. Par dérogation au § 1er, l'action en responsabilité civile reste ouverte au profit de la victime ou de ses ayants droit contre le tiers responsable lorsque ce dernier a provoqué intentionnellement la maladie.
Est considéré comme ayant intentionnellement provoqué la maladie, tout tiers responsable qui a continué d'exposer la victime au risque d'une exposition à l'amiante, alors qu'une autorité publique lui a donné une injonction relative à l'amiante ou ayant une incidence sur l'exposition à l'amiante, à laquelle il n'a pas obtempéré ou à laquelle il ne s'est pas strictement conformé et ce dans les délais imposés.
§ 3. [1 Fedris]1 est subrogé dans les droits de la victime ou de ses ayants droit vis-à-vis du tiers responsable du dommage à concurrence du montant des interventions du Fonds amiante.
§ 4. La victime et ses ayants droit sont tenus de fournir [2 à Fedris]2 toutes les informations nécessaires à l'exercice de ce droit. Le Roi peut régler les modalités de cette obligation. La victime est tenue de soumettre préalablement au Fonds, pour accord, toute convention entre elle et le débiteur de la réparation.
[3 § 5. Dans les hypothèses où une action en responsabilité civile est ouverte à la victime en vertu des paragraphes 1er et 2, l'action en réparation du préjudice résultant des lésions corporelles ou du décès se prescrit par cinq ans à compter du jour suivant celui où la victime a eu connaissance du préjudice et de la personne qui en est responsable.]3
----------
(1)<AR 2017-11-23/22, art. 226, 032; En vigueur : 01-01-2017>
(2)<AR 2017-11-23/22, art. 227, 032; En vigueur : 01-01-2017>
(3)<L 2019-05-05/07, art. 6, 035; En vigueur : 01-06-2019>
Section 6. - Dispositions diverses.
```

### programme-act-2006-12-27-fr p-caec3aed608f1bd84f8b41f9 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 126. L'article 579 du Code judiciaire, remplacé par la loi du 24 juin 1969 et modifié par les lois des 16 août 1971 et 13 décembre 2005, est complété par la disposition suivante :
" 6° des contestations relatives aux interventions du Fonds d'indemnisation des victimes de l'amiante, crée par la loi-programme (I) du 27 décembre 2006 ".
```

### chamber-doc-51-2773-031 p-8036b3d5de5251e38c25d724 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 125 Art. 125
```

### chamber-doc-51-2773-031 p-619a6f9554ede8d2bad4aeb5 (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
§ 1er. La victime et ses ayants droit qui ont été in- § 1. Het slachtoffer en zijn rechthebbenden die scha-
demnisés en application du présent chapitre ou d’une deloos werden gesteld bij toepassing van dit hoofdstuk
législation étrangère équivalente pour une des maladies of van een gelijkaardige buitenlandse wetgeving voor
visées à l’article 118, 1° et 2°, ne peuvent exercer un één van de ziekten bedoeld in artikel 118, 1° en 2°, kun-
recours contre le tiers responsable du dommage, en ce nen geen beroep instellen tegen de aansprakelijke derde
compris ses éventuels préposés ou mandataires, aux voor de schade, en dit met inbegrip van zijn eventuele
fins d’obtenir une réparation intégrale de celui-ci que pour aangestelden of lasthebbers, met als doel een integrale
CHAMBRE · 5e SESSION DE LA 51e LÉGISLATURE KAMER · 5e ZITTING VAN DE 51e ZITTINGSPERIODE
2006 2007
DOC 51 2773/031 53
autant que ce dernier tombe sous le champ d’applica- schadeloosstelling daarvoor te verkrijgen voor zover dat
tion des arrêtés d’exécution de l’article 116, 2° et 3°. deze laatste onder het toepassingsgebied van de uit-
voeringsbesluiten van artikel 116, 2° en 3°, valt.
```

### chamber-doc-51-2773-031 p-7cc4aa68fa56ead541dafdd6 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
§ 2. Par dérogation au § 1er, l’action en responsabi- § 2. In afwijking van § 1, blijft de burgerlijke rechts-
lité civile reste ouverte au profit de la victime ou de ses vordering mogelijk ten voordele van het slachtoffer of
ayants droit contre le tiers responsable lorsque ce der- zijn rechthebbenden tegen de aansprakelijke derde wan-
nier a provoqué intentionnellement la maladie. neer laatstgenoemde de ziekte opzettelijk heeft veroor-
zaakt.
Est considéré comme ayant intentionnellement pro- Iedere derde aansprakelijke die het slachtoffer heeft
voqué la maladie, tout tiers responsable qui a continué blijven blootstellen aan het risico van bloostelling aan
d’exposer la victime au risque d’une exposition à asbest terwijl een Belgische overheid hem een bevel met
l’amiante, alors qu’une autorité publique lui a donné une betrekking tot asbest of met een weerslag op de bloot-
injonction relative à l’amiante ou ayant une incidence stelling aan asbest heeft gegeven en waaraan geen ge-
sur l’exposition à l‘amiante, à laquelle il n’a pas obtem- volg wordt gegeven of waarnaar hij zich niet strikt voegt
péré ou à laquelle il ne s’est pas strictement conformé en dit binnen de vastgestelde termijn, wordt beschouwd
et ce dans les délais imposés. als een persoon die de ziekte opzettelijk heeft veroor-
zaakt.
```

### chamber-doc-51-2773-001 p-8d0a0a73c3bd1decebe3b923 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 120 Art. 120
En cas de décès du bénéficiaire les règles relatives Ingeval van overlijden van de gerechtigde worden de
aux arrérages échus et non payés en matière de mala- regels betreffende de vervallen en niet uitgekeerde ter-
dies professionnelles s’appliquent. mijnen met betrekking tot de beroepsziekten toegepast.
Art.121 Art. 121
Cette disposition stipule que les recours contre les Deze bepaling stipuleert dat de beroepen tegen de
décisions du FMP dans le cadre de l’indemnisation ac- beslissingen getroffen door het FBZ in het kader van de
cordée par le Fonds amiante relèvent de la compétence schadeloosstelling toegekend door het Asbestfonds tot
du Tribunal du travail et doivent être introduits dans les de bevoegdheid van de arbeidsrechtbank behoren en
3 mois de la notification de la décision querellée. binnen de 3 maanden te rekenen vanaf de betekening
van de aangevochten beslissing ingediend moeten wor-
den.
```

### chamber-doc-51-2773-001 p-dfc02f48cf3bcca175db3c92 (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 122 Art. 122
Il est prévu que la victime qui perçoit une indemnisa- Er wordt voorzien dat het slachtoffer dat schadeloos
tion suite à un mésothéliome ou une asbestose de la werd gesteld door het Asbestfonds naar aanleiding van
part du Fonds amiante ne peut plus exercer de recours een mesothelioom of een asbestose geen beroep meer
contre le tiers responsable de ce dommage pour autant kan instellen tegen de voor deze schade aansprakelijke
que ce dernier tombe sous le champ d’application des derde voor zover dat deze laatste onder het toepassings-
arrêtés d’exécution de l’article 113, 2° en 3°. gebied van de uitvoeringsbesluiten van artikel 113, 2°
en 3° valt.
CHAMBRE · 5e SESSION DE LA 51e LÉGISLATURE KAMER · 5e ZITTING VAN DE 51e ZITTINGSPERIODE
2006 2007
82 DOC 51 2773/001
Un droit de subrogation dans les droits de la victime Er wordt een subrogatierecht in de rechten van het
vis-à-vis du tiers responsable est prévu en faveur du slachtoffer ten aanzien van de aansprakelijke derde in
FMP pour les indemnisations accordées par le Fonds hoofde van het FBZvoorzien voor de vergoedingen die
amiante dans l’hypothèse où le Roi étendrait le champ door het Asbestfonds betaald werden in de hypothese
d’application de la loi à d’autres maladies. En effet, l’im- dat de Koning het toepassingveld van de wet met an-
munité prévue par le § 1er en contrepartie du cofinance- dere ziekten zou uitbreiden. Inderdaad geldt de immuni-
ment de 10 millions d’EUR par les employeurs ne vaut teit voorzien in § 1 in ruil voor de cofinanciering van
que pour le mésothéliome et l’asbestose seuls couverts 10 miljoen euro ten laste van de werkgevers uitsluitend
par ce financement. L’immunité pour d’autres maladies voor mesothelioom en asbestose enige aandoeningen
```

### chamber-doc-51-2773-001 p-81afdc9f0fc83d6b6fadb971 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
qui seraient ultérieurement intégrées dans le champ d’ap- gedekt door deze cofinanciering. De immuniteit met be-
plication du chapitre par le Roi n’est pas automatique- trekking tot andere aandoeningen die later door de Ko-
ment acquise suivant le libellé du § 1er et devrait alors ning in het toepassingsgebied van het Hoofdstuk zou-
faire l’objet d’une adaptation de la loi qui devrait à ce den ingelast worden, is overeenkomstig de libellering van
moment logiquement aller de pair avec une majoration § 1 niet automatisch van toepassing en zou het voor-
de la participation par les employeurs au financement werp van een wetswijziging moeten uitmaken. Deze
des nouveaux coûts issus de cette extension. wetswijziging zou logischerwijze tegelijkertijd moeten
gepaard gaan met een verhoging van de bijdrage ten
laste van de werkgevers ter financiering van de nieuwe
kosten voortspruitend uit deze uitbreiding.
En cas de faute intentionnelle l’action en responsabi- In het geval van een opzettelijke fout blijft de burger-
lité civile reste ouverte au profit de la victime. lijke rechtsvordering mogelijk in hoofde van het slacht-
offer.
```

### programme-act-2006-12-27-gazette p-7c9f8e34d452e9040d8fe563 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 124. Tegen de beslissingen betreffende de toepassing van dit hoofdstuk kan bij de arbeidsrechtbank beroep worden ingesteld. Het moet op straffe van verval binnen drie maanden na de betekening van de bestreden beslissing worden ingediend.
```

### programme-act-2006-12-27-gazette p-e96ac2ff7e611dac40160f52 (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 125. § 1. Het slachtoffer en zijn rechthebbenden die schadeloos werden gesteld bij toepassing van dit hoofdstuk of van een gelijkaardige buitenlandse wetgeving voor één van de ziekten bedoeld in artikel 118, 1° en 2°, kunnen geen beroep instellen tegen de aansprakelijke derde voor de schade, en dit met inbegrip van zijn eventuele aangestelden of lasthebbers, met als doel een integrale schadeloosstelling daarvoor te verkrijgen voor zover dat deze laatste onder het toepassingsgebied van de uitvoeringsbesluiten van artikel 116, 2° en 3°, valt.
```

### programme-act-2006-12-27-gazette p-68dd9c27de4bef45ee72ceaf (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
§ 2. In afwijking van § 1, blijft de burgerlijke rechtsvordering mogelijk ten voordele van het slachtoffer of zijn rechthebbenden tegen de aansprakelijke derde wanneer laatstgenoemde de ziekte opzettelijk heeft veroorzaakt.
Iedere derde aansprakelijke die het slachtoffer heeft blijven blootstellen aan het risico van bloostelling aan asbest terwijl een Belgische overheid hem een bevel met betrekking tot asbest of met een weerslag op de blootstelling aan asbest heeft gegeven en waaraan geen gevolg wordt gegeven of waarnaar hij zich niet strikt voegt en dit binnen de vastgestelde termijn, wordt beschouwd als een persoon die de ziekte opzettelijk heeft veroorzaakt.
```

### programme-act-2006-12-27-gazette-fr p-9c1a42c2bdbbf1bfed7caf39 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 124. Les décisions relatives à l'application du présent chapitre peuvent faire l'objet d'un recours devant le tribunal du travail. A peine de déchéance, il doit être introduit dans les trois mois de la notification de la décision contestée.
```

### programme-act-2006-12-27-gazette-fr p-fa8af1e6c989865d38304370 (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 125. § 1er. La victime et ses ayants droit qui ont été indemnisés en application du présent chapitre ou d'une législation étrangère équivalente pour une des maladies visées à l'article 118, 1° et 2°, ne peuvent exercer un recours contre le tiers responsable du dommage, en ce compris ses éventuels préposés ou mandataires, aux fins d'obtenir une réparation intégrale de celui-ci que si ce dernier tombe sous le champ d'application des arrêtés d'exécution de l'article 116, 2° et 3°.
```

### programme-act-2006-12-27-gazette-fr p-ae2767822700b647e2719ef3 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
§ 2. Par dérogation au § 1er, l'action en responsabilité civile reste ouverte au profit de la victime ou de ses ayants droit contre le tiers responsable lorsque ce dernier a provoqué intentionnellement la maladie.
Est considéré comme ayant intentionnellement provoqué la maladie, tout tiers responsable qui a continué d'exposer la victime au risque d'une exposition à l'amiante, alors qu'une autorité publique lui a donné une injonction relative à l'amiante ou ayant une incidence sur l'exposition à lamiante, à laquelle il n'a pas obtempéré ou à laquelle il ne s'est pas strictement conformé et ce dans les délais imposés.
```

### programme-act-2006-12-27-gazette p-2dd4bbc5a51931458d87d04f (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 115. Het beheer van, het toezicht op en de controle van het Asbestfonds worden verricht overeenkomstig de wettelijke en reglementaire bepalingen van toepassing op het beheer van, het toezicht op en de controle van het Fonds voor de beroepsziekten.
Het toezicht op en de controle van het Asbestfonds worden uitgeoefend door de regeringscommissarissen en de revisoren aangewezen om het toezicht op en de controle van het Fonds voor de beroepsziekten uit te oefenen.
Afdeling 2. - Financiering
```

### programme-act-2006-12-27-gazette p-99b110bec8d7c1674099f2f8 (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 116. De inkomsten van het Asbestfonds bestaan uit :
1° een jaarlijks bedrag van 10 miljoen euro;
Bij een besluit vastgesteld na overleg in de Ministerraad kan de Koning gelijktijdig met de indexering van de opbrengst van de bijdragen bedoeld onder punt 2°, het onder dit punt vermeld bedrag indexeren.
Bij een besluit vastgesteld na overleg in de Ministerraad bepaalt de Koning uiterlijk op 31 januari van elk jaar, de bron van alsook de nadere regels voor de storting van dit bedrag. Voor het jaar 2007 wordt de datum van 31 januari door deze van 1 april vervangen;
2° de opbrengst van bijdragen ten laste van de werkgevers waarvan het rendement ten minste gelijk is aan het bedrag bedoeld in 1°.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de categorieën van werkgevers die bijdragen verschuldigd zijn, de berekenings- en vaststellingswijze van de bijdragen en tevens de inningswijze van deze bijdgragen.
Deze bijdrage wordt door de werkgever betaald aan de bevoegde inninginstelling van de sociale zekerheidsbijdragen, binnen dezelfde termijnen en onder dezelfde voorwaarden als de sociale zekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdrage wordt door de bevoegde inninginstelling van de sociale zekerheidsbijdragen gestort aan het Fonds voor de beroepsziekten met het doel om voor het Schadeloosstellingsfonds voor asbestslachtoffers bestemd te worden.
De bepalingen van de algemene regeling van de sociale zekerheid voor werknemers, met name wat betreft de aangiften met verantwoording van de bijdragen, de betalingstermijnen, de toepassing van de burgerlijke sancties en de strafbepalingen, het toezicht, de bevoegde rechter ingeval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van bevoegde inninginstelling van de sociale zekerheidsbijdragen, zijn van toepassing.
Onverminderd de toepassing van de andere burgerlijke sancties en de strafbepalingen, is de werkgever ten aanzien van wie wordt vastgesteld dat hij één of meerdere valse aangiften heeft gedaan om de betaling van de bijdrage of een deel ervan te ontduiken, een forfaitaire vergoeding verschuldigd waarvan het bedrag gelijk is aan het dubbel van de ontdoken bijdragen, en waarvan de opbrengst door bevoegde inninginstelling van de sociale zekerheidsbijdragen wordt gestort aan het Fonds voor de beroepsziekten met het doel om voor het Schadeloosstellingfonds voor asbestslachtoffers bestemd te worden.
3° ter financiering van de tussenkomst van het Schadeloosstellingfonds voor asbestslachtoffers ten gunste van de zelfstandige werknemers slachtoffers van asbestose, kan de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, een financiering langs de sociale zekerheid voor de zelfstandige werknemers bepalen;
4° schenkingen en legaten;
5° de teruggevorderde bedragen bekomen ingevolge een subrogatierecht dat het Fonds voor de beroepsziekten uitoefent overeenkomstig de bepalingen van artikel 125, § 2.
```

### programme-act-2006-12-27-gazette p-b37a19ec5316b4816b86e4f4 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 117. Dit fonds wordt buiten RSZ-globaal beheer zoals bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders ingesteld.
Afdeling 3. - Toepassingsgebied en procedure
```

### programme-act-2006-12-27-gazette-fr p-7e68c8141a79e39d63ed8434 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 115. La gestion, la tutelle et le contrôle sur le Fonds amiante s'exercent conformément aux dispositions légales et réglementaires qui s'appliquent à la gestion, la tutelle et le contrôle sur le Fonds des maladies professionnelles.
La tutelle et le contrôle sur le Fonds amiante sont exercés par les commissaires de gouvernement et par les réviseurs désignés pour exercer la tutelle et le contrôle sur le Fonds des maladies professionnelles.
Section 2. - Financement
```

### programme-act-2006-12-27-gazette-fr p-ea592b9d514c4d12326f7f94 (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 116. Les ressources du Fonds amiante sont constituées par :
1° un montant annuel de 10 millions d'euros;
Par arrêté délibéré en Conseil des ministres, le Roi peut décider d'indexer le montant visé sous ce point en même temps qu'Il indexe le montant du produit de cotisations visé sous le point 2°.
Le Roi détermine, par arrêté délibéré en Conseil des ministres, et au plus tard le 31 janvier de chaque année, la source et les modalités de versement de ce montant. Pour 2007, la date du 31 janvier est remplacée par celle du 1er avril;
2° le produit de cotisations à charge des employeurs dont le rendement est au moins égal au montant visé au 1°.
Le Roi, par arrêté délibéré en Conseil des ministres, détermine les catégories d'employeurs redevables de cotisations, le mode de calcul et d'établissement des cotisations ainsi que les modalités de perception de ces cotisations.
Cette cotisation est payée par l'employeur à l'organisme compétent de perception des cotisations de sécurité sociale, dans les mêmes délais et dans les mêmes conditions que les cotisations de sécurité sociale pour les travailleurs salariés.
Le produit de la cotisation est transmis par l'organisme compétent de perception des cotisations de sécurité sociale au Fonds des maladies professionnelles en vue d'être affecté au Fonds d'indemnisation des victimes de l'amiante.
Les dispositions du régime général de la sécurité sociale des travailleurs salariés, notamment en ce qui concerne les déclarations avec justification des cotisations, les délais en matière de paiement, l'application des sanctions civiles et les dispositions pénales, le contrôle, le juge compétent en cas de contestation, la prescription en matière d'actions judiciaires, le privilège et la communication du montant de la créance de l'organisme compétent de perception des cotisations de sécurité sociale, sont applicables.
Sans préjudice de l'application des autres sanctions civiles et des dispositions pénales, l'employeur à l'égard duquel il est établi qu'il a commis une ou plusieurs fausses déclarations visant à éluder le paiement de la cotisation ou partie de celui-ci, est redevable d'une indemnité forfaitaire dont le montant est égal au double des cotisations éludées, et dont le produit est transmis par l'organisme compétent de perception des cotisations de sécurité sociale au Fonds des maladies professionnelles en vue d'être affecté au Fonds d'indemnisation des victimes de l'amiante.
3° pour le financement de l'intervention du Fonds d'indemnisation des victimes de l'amiante en faveur des travailleurs indépendants victimes de l'asbestose, le Roi peut, par arrêté délibéré en Conseil des ministres, prévoir un financement par le biais de la sécurité sociale des travailleurs indépendants;
4° des dotations et legs;
5° les récupérations obtenues à la suite d'un droit de subrogation exercé par le Fonds des maladies professionnelles conformément aux dispositions de l'article 125, § 2.
```

### programme-act-2006-12-27-gazette-fr p-c02ddbc4ac395659dd465de0 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Art. 117. Ce fonds est créé hors ONSS-gestion globale tel que visé à l'article 5, alinéa 1er, 2°, de la loi du 27 juin 1969 révisant l'arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des travailleurs.
Section 3. - Champ d'application et procédure
```

### programme-act-2006-12-27-gazette p-3ee6d05e88ee4137e0b069e9 (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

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
Belgisch Staatsblad
Inhoudstafel van 28 december 2006
Numac : 2006021362
2006021362
```

### programme-act-2006-12-27-gazette p-89253eb9b608b809d754831f (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Federale Overheidsdienst Kanselarij van de Eerste Minister
27 DECEMBER 2006. - Programmawet (I) (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
De Kamers hebben aangenomen en Wij bekrachtigen hetgeen volgt :
TITEL I. - Algemene bepaling
```

### programme-act-2006-12-27-gazette-fr p-bdf22525f564b1ff1b4f9cd7 (cited by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
NL
FR
DE
Autres informations et services officiels: www.belgium.be
Menu
Moniteur belge
Annexe Personnes
morales
Banque de
données Justel
FAQ
Home
Moniteur belge
Sommaire du 28 décembre 2006
Numac : 2006021362
2006021362
```

### programme-act-2006-12-27-gazette-fr p-feb0c3a6c1ff0aae8c980371 (context by lk-51f48941-bf63-43de-b69d-6f9334ab2109)

```text
Service public fédéral Chancellerie du Premier Ministre
27 DECEMBRE 2006. - Loi-programme (I) (1)
ALBERT II, Roi des Belges,
A tous, présents et à venir, Salut.
Les Chambres ont adopté et Nous sanctionnons ce qui suit :
TITRE Ier. - Disposition générale
```

### programme-act-2006-12-27 p-1f804ff9a5094b13174e48b7 (context by lk-5dd3dd5d-e394-43bc-8d68-1b5a85ba19c1)

```text
Art. 264. In artikel 18 van de wet van 8 juni 1998 betreffende de radiocommunicatie van de hulp- en veiligheidsdiensten worden de volgende wijzigingen aangebracht :
1� in � 1 wordt het woord " vier " vervangen door het woord " twee ";
2� � 3 wordt vervangen als volgt :
" � 3. Een lid van het college van commissarissen wordt benoemd door het Rekenhof. Het andere lid wordt benoemd door de algemene vergadering van de aandeelhouders.
Het lid dat wordt benoemd door het Rekenhof, wordt benoemd onder de leden van het Rekenhof. Het andere lid wordt benoemd onder de leden, natuurlijke of rechtspersonen, van het Instituut der Bedrijfsrevisoren, in overeenstemming met artikel 130 van de wet van 7 mei 1999 houdende het Wetboek van vennootschappen. "
```

### programme-act-2006-12-27 p-d623cdda17108103f282c994 (cited by lk-5dd3dd5d-e394-43bc-8d68-1b5a85ba19c1)

```text
Art. 265. Artikel 22 van dezelfde wet wordt aangevuld met de volgende leden :
" Nieuwe, grote bouw- en infrastructuurwerken, waarvan de radiodekking niet tot stand was gebracht in de bovenvermelde overheidsopdracht, moeten voor een veiligheidsevaluatie voorgelegd worden aan een veiligheidscommissie. Deze veiligheidscommissie oordeelt of de voorgelegde bouw- en infrastructuurwerken uit veiligheidsoverwegingen moeten voorzien worden van ASTRID-radiodekking voor de hulp- en veiligheidsdiensten. Indien de veiligheidscommissie dit noodzakelijk oordeelt, wordt de bouwheer verplicht, te zijnen laste uitrustingen, met name radiostations in de zin van artikel 2, 38�, van de wet van 13 juni 2005 betreffende de elektronische communicatie, te installeren en te onderhouden om in deze bouw- en infrastructuurwerken een minimale radiodekking tot stand te brengen ten behoeve van het ASTRID-netwerk voor de elektronische communicatie van de hulp- en veiligheidsdiensten.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels voor de samenstelling en de werking van deze veiligheidscommissie en preciseert haar opdrachten. De Koning stelt, op advies van de commissie, eveneens bij een besluit vastgesteld na overleg in de Ministerraad, de criteria vast voor het bepalen van de bouw- en infrastructuurwerken, bedoeld in het eerste lid. "
```

### programme-act-2006-12-27 p-f42e4f4d9f717333bb3a32a9 (context by lk-5dd3dd5d-e394-43bc-8d68-1b5a85ba19c1)

```text
Art. 266. Artikel 264 treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
HOOFDSTUK III. - Federale politie.
Afdeling 1. - Wijziging van de programmawet van 31 december 2003.
```

### astrid-act-1998 p-3500358fca9fbd291c14c3f7 (context by lk-5dd3dd5d-e394-43bc-8d68-1b5a85ba19c1)

```text
Art. 21. Voor de toepassing van de wet van 2 april 1962 betreffende de Federale Investeringsmaatschappij en de gewestelijke investeringsmaatschappijen wordt de deelneming van de Federale Investeringsmaatschappij in het kapitaal van A.S.T.R.I.D. geacht te zijn verworven met toepassing van artikel 2, § 3, van dezelfde wet.
```

### astrid-act-1998 p-9803644a99f0b72d98f36d15 (cited by lk-5dd3dd5d-e394-43bc-8d68-1b5a85ba19c1)

```text
Art. 22.De lopende overheidsopdracht betreffende het digitaal trunking radiocommunicatienetwerk wordt door de Staat, vertegenwoordigd door de Minister van Binnenlandse Zaken, gegund voor rekening van A.S.T.R.I.D., overeenkomstig de wettelijke en reglementaire bepalingen waaraan deze opdracht thans is onderworpen.
(Nieuwe, grote bouw- en infrastructuurwerken, waarvan de radiodekking niet tot stand was gebracht in de bovenvermelde overheidsopdracht, moeten voor een veiligheidsevaluatie voorgelegd worden aan een veiligheidscommissie. Deze veiligheidscommissie oordeelt of de voorgelegde bouw- en infrastructuurwerken uit veiligheidsoverwegingen moeten voorzien worden van ASTRID-radiodekking voor de hulp- en veiligheidsdiensten. Indien de veiligheidscommissie dit noodzakelijk oordeelt, wordt de [1 eigenaar van de voormelde bouw- en infrastructuurwerken]1 verplicht, te zijnen laste uitrustingen, met name radiostations in de zin van artikel 2, 38°, van de wet van 13 juni 2005 betreffende de elektronische communicatie, te installeren en te onderhouden om in deze bouw- en infrastructuurwerken een minimale radiodekking tot stand te brengen ten behoeve van het ASTRID-netwerk voor de elektronische communicatie van de hulp- en veiligheidsdiensten.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels voor de samenstelling en de werking van deze veiligheidscommissie en preciseert haar opdrachten. De Koning stelt, op advies van de commissie, eveneens bij een besluit vastgesteld na overleg in de Ministerraad, de criteria vast voor het bepalen van de bouw- en infrastructuurwerken, bedoeld in het eerste lid.) <L 2006-12-27/30, art. 265, 004; Inwerkingtreding : 01-07-2007>
----------
(1)<W 2018-07-15/08, art. 1, 005; Inwerkingtreding : 05-10-2018>
```

### astrid-act-1998 p-9e1f62fc8750c3d2fabfd001 (context by lk-5dd3dd5d-e394-43bc-8d68-1b5a85ba19c1)

```text
Art. 23. Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt.
```

### astrid-safety-commission-royal-decree-2008-07-25 p-9ab07592bd1dfb3e06c54ed5 (context by lk-5dd3dd5d-e394-43bc-8d68-1b5a85ba19c1)

```text
Art. 7. § 1. Aan de leden van de commissie wordt een presentiegeld toegekend van 50 euro per vergadering van minstens twee uur.
Het federale Rijkspersoneel die lid zijn van de commissie ontvangen het presentiegeld uitsluitend voor vergaderingen die buiten de diensturen plaatshebben.
§ 2. De mobiliteitsregeling die geldt voor de wedden van het personeel van de federale overheidsdiensten is eveneens van toepassing op de presentiegelden bedoeld in § 1. Zij worden gekoppeld aan een spilindex 138,01.
```

### astrid-safety-commission-royal-decree-2008-07-25 p-2070678e1514a4aed5aef86c (cited by lk-5dd3dd5d-e394-43bc-8d68-1b5a85ba19c1)

```text
Art. 8.§ 1. De overheid die een aanvraag voor een stedenbouwkundige vergunning heeft ontvangen voor een nieuw bouw- of infrastructuurwerk dat valt onder de criteria van het koninklijk besluit zoals bedoeld in artikel 22, derde lid, laatste zin, van de wet, maakt hiervan een dossier op en maakt het onverwijld over aan de commissie.
[1 Het dossier bedoeld in het eerste lid bevat de volgende informatie :
1° de beschrijving van het gebouw, met inbegrip van de plannen;
2° de beschrijving van de bouwwerkzaamheden die het voorwerp zijn van de vergunning;
3° de onthaalcapaciteit van het bouw- of infrastructuurwerk (in aantal personen);
4° de activiteiten die georganiseerd worden in het bouw- of infrastructuurwerk;
5° de evaluatie van de risico's die aanwezig zijn in het bouw- of infrastructuurwerk.]1
De bevoegde overheid vermeldt in het dossier de termijn waarbinnen de overheid de stedenbouwkundige vergunning dient af te leveren.
§ 2. Bij stilzitten van de bevoegde overheid kan de commissie op eigen initiatief het dossier bedoeld in § 1 samenstellen.
De commissie kan alle nuttige informatie opvragen bij de bouwheer en bij de overheid bedoeld in § 1.
----------
(1)<KB 2013-12-15/58, art. 3, 002; Inwerkingtreding : 01-05-2014>
```

### astrid-safety-commission-royal-decree-2008-07-25 p-4b162989cfa9a7cfda08c0d4 (context by lk-5dd3dd5d-e394-43bc-8d68-1b5a85ba19c1)

```text
Art. 9. § 1. De commissie beslist over de mate waarin het beschouwde bouw- of infrastructuurwerk van ASTRID-radiodekking moet worden voorzien.
De beslissing van de commissie wordt ten laatste 14 dagen voor het einde van de termijn bedoeld in artikel 8, § 1, tweede lid, per aangetekende brief opgestuurd naar de bouwheer en naar de overheid bedoeld in artikel 8.
§ 2. Indien de overheid bedoeld in artikel 8 geen beslissing van de commissie heeft ontvangen binnen de termijn bedoeld in § 1, tweede lid, dient de ASTRID-radiodekking niet noodzakelijk te worden geacht.
```

### astrid-coverage-criteria-royal-decree-2013-12-15 p-648ac594234e59763a56a371 (context by lk-5dd3dd5d-e394-43bc-8d68-1b5a85ba19c1)

```text
Tekst
```

### astrid-coverage-criteria-royal-decree-2013-12-15 p-dbcef822b7fc835adab00540 (cited by lk-5dd3dd5d-e394-43bc-8d68-1b5a85ba19c1)

```text
Artikel 1. § 1. Onder "nieuwe bouw- en infrastructuurwerken", zoals bedoeld in artikel 22 van de wet van 8 juni 1998 betreffende de radiocommunicatie van de hulp- en veiligheidsdiensten, moet worden verstaan deze waarvoor een stedenbouwkundige aanvraag werd ingediend na de inwerkingtreding van het onderhavig besluit.
§ 2. Onder "grote bouw- en infrastructuurwerken", zoals bedoeld in artikel 22 van dezelfde wet moet worden verstaan :
1° voor publiek toegankelijke bouw- en infrastructuurwerken waar, omwille van de dagelijkse activiteiten of bijzondere evenementen die er plaats vinden, een toeloop van meer dan 150 mensen te verwachten valt;
2° bouw- en infrastructuurwerken die beschikken over een ondergrondse ruimte, groter dan 25 m2, die voor het publiek toegankelijk is of waarin gevaarlijke stoffen of preparaten in de zin van artikel 1, § 2, van het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan opgeslagen zijn;
3° bouw- en infrastructuurwerken die al dan niet toegankelijk zijn voor het publiek waarvan de grondoppervlakte meer dan 2 500 m bedraagt.
```

### astrid-coverage-criteria-royal-decree-2013-12-15 p-70c67909d3109b9e0494f637 (context by lk-5dd3dd5d-e394-43bc-8d68-1b5a85ba19c1)

```text
Art. 2. Artikel 6 van het koninklijk besluit van 25 juli 2008 tot vaststelling van de nadere regels voor de samenstelling en de werking van de ASTRID-veiligheidscommissie en tot precisering van de opdrachten daarvan, wordt aangevuld met een lid, luidende :
"Dit verslag kan eventueel voorstellen bevatten tot aanpassing van de criteria voor het bepalen van de bouw- en infrastructuurwerken zoals bedoeld in artikel 22 van de wet van 8 juni 1998 betreffende de radiocommunicatie van de hulp- en veiligheidsdiensten."
```

### programme-act-2006-12-27 p-fbb20b225562a202705bfb59 (cited by lk-a322e43e-741e-4047-87ae-9f13d4d84f86)

```text
Art. 138.Dit hoofdstuk is van toepassing op :
- de gedetacheerde werknemers en op hun werkgevers;
- [1 ...]1
- de gedetacheerde zelfstandigen;
- [1 ...]1
De Koning kan, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde werknemers en hun werkgevers [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
De Koning kan ook, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde zelfstandigen [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
----------
(1)<W 2013-11-11/03, art. 3, 017; Inwerkingtreding : 01-07-2013>
Afdeling 2. - De voorafgaande melding voor gedetacheerde werknemers.
Onderafdeling 1. - De voorafgaande melding.
```

### programme-act-2006-12-27 p-aeeef0ced697c0a0d1007aa8 (cited by lk-a322e43e-741e-4047-87ae-9f13d4d84f86)

```text
Art. 139.Voorafgaandelijk aan de tewerkstelling van een werknemer gedetacheerd op het Belgische grondgebied moet zijn werkgever of een aangestelde of zijn lasthebber bij de Rijksdienst voor Sociale Zekerheid een elektronische melding doen, opgemaakt overeenkomstig artikel 140, volgens de modaliteiten bepaald door de Koning.
[1 ...]1
Wanneer de werkgever of een aangestelde of zijn lasthebber [1 ...]1 in de onmogelijkheid verkeren om deze melding via elektronische weg te doen, mogen zij deze zenden per fax of per brief aan de Rijksdienst voor Sociale Zekerheid volgens de modaliteiten bepaald door deze Rijksdienst.
Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid. Indien de melding is gedaan per fax of per brief, levert de Rijksdienst voor Sociale Zekerheid een ontvangstmelding af per fax of per brief overeenkomstig een model dat hij vaststelt.
De Koning bepaalt binnen welke termijn een voorafgaande melding kan worden geannuleerd.
Indien de detachering langer duurt dan de initieel gemelde duur, moet de aangever, voorafgaand aan het einde van de gemelde duur, een nieuwe melding doen.
----------
(1)<W 2013-11-11/03, art. 4, 017; Inwerkingtreding : 01-07-2013>
```

### programme-act-2006-12-27 p-551e07b5f5dfff13ca796013 (cited by lk-a322e43e-741e-4047-87ae-9f13d4d84f86)

```text
Art. 140. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 139 moeten worden opgenomen.
De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze groepen gegevens.
Onderafdeling 2. - Verplichtingen van de eindgebruikers of opdrachtgevers.
```

### programme-act-2006-12-27 p-53f4d577d01610752fb647a8 (context by lk-a322e43e-741e-4047-87ae-9f13d4d84f86)

```text
Art. 141.Iedere persoon bij wie of voor wie door personen bedoeld in artikel 137, 2� [1 ...]1, rechtstreeks of via onderaanneming werkzaamheden verricht worden, moet via elektronische weg, voorafgaand aan het begin van de tewerkstelling van deze personen, de identiteitsgegevens van deze personen die niet in de mogelijkheid zijn het ontvangstbewijs afgeleverd overeenkomstig artikel 139, vierde lid van dit hoofdstuk, voor te leggen, melden aan de Rijksdienst voor Sociale Zekerheid, volgens de modaliteiten bepaald door de Koning.
Zodra de melding bedoeld in het vorige lid is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de voornoemde wet van 24 februari 2003.
De Koning bepaalt de modaliteiten en de groepen gegevens die moeten voorkomen in deze melding.
De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze groepen gegevens.
De Koning kan de personen aanduiden die vrijgesteld zijn van deze verplichting.
----------
(1)<W 2013-11-11/03, art. 5, 017; Inwerkingtreding : 01-07-2013>
Onderafdeling 3. - Wijzigende en schorsende bepalingen.
Onderonderafdeling 1. - Wijziging van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in Belgi� werknemers ter beschikking stellen.
```

### programme-act-2006-12-27 p-ae098b2f87ecc456bec4bbb1 (context by lk-a322e43e-741e-4047-87ae-9f13d4d84f86)

```text
Art. 136. Dit hoofdstuk treedt in werking op 1 januari 2007.
HOOFDSTUK VIII. - Voorafgaande melding voor gedetacheerde werknemers en zelfstandigen.
Afdeling 1. - Toepassingsgebied en omschrijvingen.
```

### programme-act-2006-12-27 p-32fb0c4d6e5f9900838228e4 (cited by lk-a322e43e-741e-4047-87ae-9f13d4d84f86)

```text
Art. 137. Voor de toepassing van dit hoofdstuk en zijn uitvoeringsbesluiten, wordt begrepen onder :
1� werknemers : de personen die tegen loon en onder het gezag van een andere persoon, arbeidsprestaties leveren;
2� gedetacheerde werknemers : de personen bedoeld in punt 1� die in Belgi� tijdelijk of gedeeltelijk een arbeidsprestatie leveren en die hetzij,
a) gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi�,
b) zijn aangeworven in een ander land dan Belgi�;
3� werkgevers : de natuurlijke of rechtspersonen die de in 2� bedoelde werknemers tewerkstellen;
4� [1 ...]1
5� [1 ...]1
6� [2 Risicosectoren : sectoren die vastgesteld worden door de Koning bij een besluit vastgesteld na overleg in de Ministerraad waarvoor het risico geobjectiveerd werd door de sociale inlichtingen- en opsporingsdienst als bedoeld in artikel 6 van het Sociaal Strafwetboek en die voor advies voorgelegd zijn aan de betrokken sociale partners, ieder wat zijn bevoegdheid betreft, binnen een termijn van vier maanden na de vraag om advies, overeenkomstig de procedure als bepaald door de Koning;]2
7� [3 zelfstandigen : alle natuurlijke personen die een beroepsbezigheid uitoefenen waarvoor zij niet door een arbeidsovereenkomst of door een statuut verbonden zijn;]3
8� [3 gedetacheerde zelfstandigen :
a) de personen als bedoeld in punt 7�, die in Belgi� tijdelijk of gedeeltelijk een of meerdere zelfstandige activiteiten uitoefenen, behorende tot de in punt 6� beoogde risicosectoren, zonder er permanent te verblijven en die gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi�;
b) de personen die uit het buitenland komen en zich naar Belgi� begeven om er tijdelijk een zelfstandige beroepsactiviteit uit te oefenen in ��n van de in punt 6� beoogde risicosectoren, of om er zich tijdelijk te vestigen als zelfstandige om er een activiteit uit te oefenen in ��n van de in punt 6� beoogde risicosectoren;]3
9� [1 ...]1
10� [1 ...]1
11� [1 ...]1
----------
(1)<W 2013-11-11/03, art. 2, 017; Inwerkingtreding : 01-07-2013>
(2)<W 2015-11-16/05, art. 47, 026; Inwerkingtreding : 01-01-2017
(3)<W 2015-11-16/05, art. 47, 2), 026; Inwerkingtreding : 01-01-2019>
```

### programme-act-2006-12-27 p-ebf4260176f58a6228b75671 (context by lk-a322e43e-741e-4047-87ae-9f13d4d84f86)

```text
Art. 166. Artikel 3, eerste lid, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen, gewijzigd bij de wetten van 24 mei 1994 en 25 maart 2003, wordt aangevuld als volgt :
" 14� de verblijfstoestand voor de vreemdelingen bedoeld in artikel 2. "
```

### programme-act-2006-12-27 p-2451785af2eaf4b45001c283 (cited by lk-a322e43e-741e-4047-87ae-9f13d4d84f86)

```text
Art. 167. Dit hoofdstuk treedt in werking op 1 april 2007.
HOOFDSTUK IX. - Gezinbijslag.
Afdeling 1. - Bevestiging van koninklijke besluiten.
```

### programme-act-2006-12-27 p-577b34ffebd96c6c280f17ec (context by lk-a322e43e-741e-4047-87ae-9f13d4d84f86)

```text
Art. 168. Het koninklijk besluit van 20 juli 2006 tot verhoging van de leeftijdstoeslagen bedoeld in de artikelen 44 en 44bis van de samengeordende wetten betreffende de kinderbijslag voor loonarbeiders en het koninklijk besluit van 20 juli 2006 tot verhoging van de leeftijdsbijslagen bedoeld in de artikelen 44 en 44bis van de samengeordende wetten betreffende de kinderbijslag voor loonarbeiders, en tot wijziging van het koninklijk besluit van 25 oktober 1971 tot uitvoering van de wet van 20 juli 1971 tot instelling van gewaarborgde gezinsbijslag, worden bevestigd bij deze wet.
```

### limosa-royal-decree-2007-03-20 p-7fb2897352be7e2694df91f9 (context by lk-a322e43e-741e-4047-87ae-9f13d4d84f86)

```text
Tekst
```

### limosa-royal-decree-2007-03-20 p-d4495f87122afadeb081cf88 (cited by lk-a322e43e-741e-4047-87ae-9f13d4d84f86)

```text
Artikel 1.De volgende categorieën van gedetacheerde werknemers worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :
1° De werknemers tewerkgesteld in de sector van het internationaal vervoer van personen of goederen, tenzij deze werknemers cabotageactiviteiten op het Belgisch grondgebied verrichten [1 in een andere sector dan het wegvervoer]1;
2° De werknemers die naar België worden gedetacheerd voor de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaakt van een overeenkomst voor de levering van goederen en die noodzakelijk is voor het in werking stellen van het geleverde goed en die uitgevoerd wordt door gekwalificeerde en/of gespecialiseerde werknemers van de leverende onderneming, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;
3° De werknemers die als gespecialiseerde technici tewerkgesteld worden door een in het buitenland gevestigde werkgever en naar België komen om dringende onderhoudswerken of dringende reparatiewerken uit te voeren aan machines of apparatuur die door hun werkgever geleverd werden aan de in België gevestigde onderneming in dewelke de reparaties of het onderhoud plaatsvinden, mits hun verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;
4° De werknemers die naar België komen voor het bijwonen van wetenschappelijke congressen (...); <KB 2007-08-31/34, art. 1, 1°, 002; Inwerkingtreding : 01-04-2007>
5° De werknemers die naar België komen voor het bijwonen van vergaderingen in beperkte kring, (mits hun aanwezigheid op deze vergaderingen maximum 60 dagen per kalenderjaar niet overschrijdt, met een maximum van 20 opeenvolgende kalenderdagen per vergadering); <KB 2007-08-31/34, art. 1, 2°, 002; Inwerkingtreding : 01-04-2007>
6° De werknemers die door een overheidsdienst worden tewerkgesteld;
7° De werknemers die tewerkgesteld worden door een internationale instelling van publiek recht in België gevestigd en waarvan het statuut geregeld wordt door een in werking getreden verdrag;
8° De leden van een diplomatieke of consulaire zending;
9° De werknemers die in het buitenland verblijven, er tewerkgesteld worden door een in het buitenland gevestigde werkgever en die naar België komen om aan internationale sportwedstrijden deel te nemen evenals de scheidsrechters, begeleiders, officiële vertegenwoordigers, personeelsleden en alle andere personen geaccrediteerd en/of erkend door internationale of nationale sportfederaties, voorzover hun verblijf in het land, nodig voor deze activiteiten, de duur van de sportproef en hoogstens 3 maanden per kalenderjaar niet overschrijdt;
10° De artiesten met internationale faam evenals de begeleiders waarvan de aanwezigheid vereist is voor het schouwspel op voorwaarde dat hun verblijf in België, nodig voor deze activiteiten, niet meer dan 21 dagen per kwartaal bedraagt;
11° De vorsers en de leden van een wetenschappelijk team die in het buitenland verblijven en door een universiteit of een wetenschappelijke instelling gevestigd in het buitenland worden tewerkgesteld, die in België aan een wetenschappelijk programma in een onthaaluniversiteit of een wetenschappelijke instelling deelnemen, op voorwaarde dat hun verblijf, nodig voor deze activiteiten, niet meer dan 3 maanden per kalenderjaar bedraagt.
----------
(1)<KB 2022-07-30/07, art. 2, 008; Inwerkingtreding : 02-02-2022>
```

### limosa-royal-decree-2007-03-20 p-023be845464bc5a72615278a (context by lk-a322e43e-741e-4047-87ae-9f13d4d84f86)

```text
Art. 2.De volgende categorieën van gedetacheerde zelfstandigen worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :
1° de naar België gedetacheerde zelfstandige, voor de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaakt van een overeenkomst voor de levering van goederen en die noodzakelijk is voor het in werking stellen van het geleverde goed en die uitgevoerd wordt door de zelfstandige die het goed levert, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;
2° de naar België gedetacheerde zelfstandige om dringende onderhoudswerken of dringende reparatiewerken uit te voeren aan machines of apparatuur die door hem geleverd werden aan de in België gevestigde onderneming in dewelke de reparaties of het onderhoud plaatsvinden, mits zijn verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;
3° de zelfstandigen die geen hoofdverblijfplaats in België hebben en er conferenties geven, of hieraan deelnemen (...); <KB 2007-08-31/34, art. 2, 1°, 002; Inwerkingtreding : 01-04-2007>
4° de zelfstandigen die geen hoofdverblijfplaats in België hebben en er aan vergaderingen in beperkte kring deelnemen, (mits hun aanwezigheid op deze vergaderingen maximum 60 dagen per kalenderjaar niet overschrijdt, met een maximum van 20 opeenvolgende kalenderdagen per vergadering); <KB 2007-08-31/34, art. 2, 2°, 002; Inwerkingtreding : 01-04-2007>
5° [1 ...]1
6° [1 ...]1
7° [1 ...]1
8° de zakenlui die zich naar België begeven voorzover de duur van het verblijf, nodig voor hun activiteiten, geen 5 dagen per kalendermaand overschrijdt;
9° de bestuurders en de mandatarissen van vennootschappen die zich naar België begeven om deel te nemen aan raden van bestuur en algemene vergaderingen van vennootschappen, voor zover de duur van het verblijf, nodig voor deze activiteiten, geen 5 dagen per kalendermaand overschrijdt.
----------
(1)<KB 2018-12-21/16, art. 1, 007; Inwerkingtreding : 01-01-2019>
```

### limosa-royal-decree-2007-03-20 p-3ce913fdb589965d704d949f (context by lk-a322e43e-741e-4047-87ae-9f13d4d84f86)

```text
Art. 9.Worden, onverminderd de plichten van de officieren van gerechtelijke politie, aangewezen als ambtenaren en beambten belast met het toezicht op de uitvoering van Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 :
1° [2 ...]2
2° de [1 ...]1 inspecteurs van de Algemene directie Toezicht op de Sociale Wetten van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg;
3° de sociale [1 ...]1 inspecteurs van de Algemene directie Inspectie van de Rijksdienst voor Sociale Zekerheid;
4° de [1 sociale inspecteurs]1 van de Algemene directie Toezicht op het Welzijn op het Werk van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg;
5° de [1 sociale inspecteurs]1 van de Rijksdienst voor Arbeidsvoorziening, aangewezen overeenkomstig artikel 22 van de wet van 14 februari 1961 voor economische expansie;
6° de [1 sociale inspecteurs]1 van het Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen.
Als een van deze aangewezen ambtenaren feiten vaststelt die onder de bevoegdheid vallen van een andere dienst belast met het toezicht op de huidige wet, dan maakt deze ambtenaar onmiddellijk aan de bevoegde controledienst de elementen over die nodig zijn voor de vaststelling van de inbreuk.
----------
(1)<KB 2013-03-19/01, art. 4, 003; Inwerkingtreding : 01-07-2013>
(2)<KB 2017-06-22/02, art. 23, 005; Inwerkingtreding : 01-07-2017>
```

### limosa-royal-decree-2007-03-20 p-7eba38c3e8d5524148ea23f7 (cited by lk-a322e43e-741e-4047-87ae-9f13d4d84f86)

```text
Art. 10. In de zin van dit besluit wordt verstaan onder activiteiten in de bouwsector : alle activiteiten in de bouwsector die betrekking hebben op van nature onroerende goederen of op onroerende goederen door incorporatie en die de verwezenlijking, het herstel, het onderhoud, de wijziging of de vernietiging van bouwwerken beogen, en met name de volgende werkzaamheden :
1° uitgravingswerk;
2° grondwerk;
3° opbouw;
4° montage en demontage van geprefabriceerde elementen;
5° inrichting of uitrusting;
6° verbouwing;
7° renovatie;
8° herstelling;
9° ontmanteling;
10° afbraak;
11° onderhoud;
12° onderhoud - schilder- en schoonmaakwerken;
13° sanering.
```

### limosa-royal-decree-2007-03-20 p-6db3443ed1bdfcc1fd2c2304 (context by lk-a322e43e-741e-4047-87ae-9f13d4d84f86)

```text
Art. 11. De mededeling door andere instanties van gegevens die in de gegevensbank bedoeld in artikel 163, eerste lid, van voornoemde programmawet van 27 december 2006, moeten worden opgenomen, geschiedt via de Kruispuntbank van de Sociale Zekerheid.
```

### limosa-royal-decree-2007-03-20 p-b43b63788e420f6c6a4a32e6 (context by lk-a322e43e-741e-4047-87ae-9f13d4d84f86)

```text
Art. 5.[1 Voor gedetacheerde werknemers of gedetacheerde zelfstandigen die regelmatig werkzaamheden uitoefenen op het grondgebied van België en één of meerdere andere landen kan de melding zoals voorzien in artikel 4 gedaan worden voor een periode van maximaal 12 maanden en kan deze telkens na afloop van deze periode verlengd worden voor een volgende periode van maximaal 12 maanden.
De bepalingen van dit artikel gelden evenwel niet voor activiteiten in de bouwsector of in de sector van de uitzendarbeid.
In de zin van dit besluit wordt verstaan onder regelmatig werkzaamheden uitoefenen op het grondgebied van België en één of meerdere andere landen : een activiteit die structureel in verschillende landen wordt uitgeoefend waarvan een substantieel deel in België, waardoor de betrokken persoon frequent korte periodes in België voor beroepsredenen aanwezig is.]1
----------
(1)<KB 2013-03-19/01, art. 2, 003; Inwerkingtreding : 01-07-2013>
```

### limosa-royal-decree-2007-03-20 p-37df9272ebb51d2fc1e540d9 (cited by lk-a322e43e-741e-4047-87ae-9f13d4d84f86)

```text
Art. 6.[1 Indien de detachering niet plaatsvindt in de gemelde periode, moet de aangever zijn melding annuleren]1
----------
(1)<KB 2013-03-19/01, art. 3, 003; Inwerkingtreding : 01-07-2013>
```

### limosa-royal-decree-2007-03-20 p-33a20ccffeca2ab946a4ff73 (context by lk-a322e43e-741e-4047-87ae-9f13d4d84f86)

```text
Art. 7.De melding bedoeld in artikelen 141 en 155 van voornoemde programmawet van 27 december 2006 bevat de volgende gegevens :
1° Identificatiegegevens van de aangever. In het geval dat deze reeds beschikt over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voormelde wet van 16 januari 2003, volstaat dit nummer.
2° Identificatiegegevens met betrekking tot de gedetacheerde werknemer of zelfstandige [1 ...]1. In het geval dat deze reeds beschikt over een identificatienummer van het Rijksregister of Identificatienummer van de Kruispuntbank bedoeld in artikel 8 van voornoemde wet van 15 januari 1990, volstaat dit nummer.
3° Identificatiegegevens met betrekking tot de werkgever van de gedetacheerde werknemer [1 ...]. [1 In het geval dat deze reeds beschikt]1 over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voormelde wet van 16 januari 2003, volstaat dit nummer.
----------
(1)<KB 2013-12-20/13, art. 3, 004; Inwerkingtreding : 01-07-2013>
```

### limosa-royal-decree-2007-03-20 p-f67faf5d2ec97be97c762f2c (context by lk-a322e43e-741e-4047-87ae-9f13d4d84f86)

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
Dossiernummer : 2007032031
Naar boven
Naar boven
```

### limosa-royal-decree-2007-03-20 p-b70c63f626fb5743a6c2a04e (cited by lk-a322e43e-741e-4047-87ae-9f13d4d84f86)

```text
Titel
2007022443
20 MAART 2007. - Koninklijk besluit tot uitvoering van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 tot voorafgaande melding voor gedetacheerde werknemers en zelfstandigen. (NOTA : Raadpleging van vroegere versies vanaf 28-03-2007 en tekstbijwerking tot 10-11-2022)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg - Sociale Zekerheid
Publicatie: 28 maart 2007
Nummer: 2007022443
bladzijde: 16975
Dossiernummer: 2007-03-20/31
Inwerkingtreding : 1 april 2007
8 gearchiveerde versies
8 uitvoeringbesluiten
```

### limosa-royal-decree-2007-03-20 p-c78c15240845e3e908efda69 (context by lk-a322e43e-741e-4047-87ae-9f13d4d84f86)

```text
Inhoudstafel
```

