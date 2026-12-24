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
  "seconds": 10.1,
  "detail": "run by the remote factory executor at 50c1c711fba127848c9c63296472d5d099a4ad16"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at 50c1c711fba127848c9c63296472d5d099a4ad16"
 }
]
```

## lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1

- inputSha256: `f9db1a9caa09eff5a3f1dd79e3b01936be9ac68549c65687b8948b042bccf155`
- dependencyDigests: `{}`
- passages: nar-cao-68-binding-royal-decree-1998/p-a6b88e1ce70bfeefe8ad41bd (context), nar-cao-68-binding-royal-decree-1998/p-e199a659cb6c3b67cf764de5 (cited), nar-cao-68-binding-royal-decree-1998/p-39f85eb7cf1a3cb37530764e (cited), nar-cao-68-camera-surveillance/p-e3a407b7f26357dedbe71dbe (context), nar-cao-68-camera-surveillance/p-2e08c593d02d57f45d815c49 (cited), nar-cao-68-camera-surveillance/p-31429841d49c91bbf249d713 (context), nar-cao-68-camera-surveillance/p-a67d90916909908d9d240e0d (cited), nar-cao-68-camera-surveillance/p-97f79dd0a2376f305cb10864 (cited), nar-cao-68-binding-royal-decree-1998/p-56f296b6bbf50a2c47cfb9df (cited), nar-cao-68-binding-royal-decree-1998/p-902950b8e432b48666947111 (cited), nar-cao-68-binding-royal-decree-1998/p-a4c765aa9a80d3aef8cc6e38 (context), nar-cao-68-camera-surveillance/p-1368a30838b1ef61987a445f (context), nar-cao-68-binding-royal-decree-1998/p-31eac5397b0fc4067c503a82 (context), nar-cao-68-binding-royal-decree-1998/p-aac54a04598046209726d291 (cited), nar-cao-68-binding-royal-decree-1998/p-45f80c78add78a1c55a4c5f8 (context), nar-cao-68-binding-royal-decree-1998/p-50f63c3d2d75aa830d973c33 (context), nar-cao-68-binding-royal-decree-1998/p-290442e3a81537f9bd75e0da (cited), nar-cao-68-binding-royal-decree-1998/p-9672f24ca24cef99a7a281ae (context), collective-agreements-act-1968/p-70eb1d9c62e2200d41a2baf9 (context), collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (cited), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), nar-cao-68-camera-surveillance/p-9a1faa638abfa3610349e701 (context), nar-cao-68-camera-surveillance/p-c42fb73db974039f0691e929 (cited), nar-cao-68-binding-royal-decree-1998/p-688ed51529c9f329a84313f3 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1","kind":"obligation","title":"NLC collective agreement no. 68, art. 9: before and when starting camera surveillance the employer informs the works council (or else the prevention committee, the union delegation or the workers), and at the start informs the workers concerned, at least of the purpose, image storage, number and placement of cameras and operating periods","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-e199a659cb6c3b67cf764de5","quote":"moet de werkgever de ondernemingsraad over alle aspecten van de camerabewaking informatie verschaffen"},{"id":"e2","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-2e08c593d02d57f45d815c49","quote":"§ 1. Voorafgaandelijk en bij het opstarten van de camerabewaking moet de werkgever de ondernemings-"},{"id":"e3","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-e199a659cb6c3b67cf764de5","quote":"aan de vakbondsafvaardiging van de onderneming of, bij ontstentenis daarvan, aan de werknemers."},{"id":"e4","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-a67d90916909908d9d240e0d","quote":"§ 3. Bij het opstarten van de camerabewaking moet de werkgever de betrokken werknemers informatie"},{"id":"e5","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-56f296b6bbf50a2c47cfb9df","quote":"moet de werkgever de betrokken werknemers informatie verschaffen over alle aspecten van de camerabewaking, zoals bepaald in § 4."},{"id":"e6","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-902950b8e432b48666947111","quote":"- het nagestreefde doeleinde;"},{"id":"e7","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-902950b8e432b48666947111","quote":"- het feit of de beeldgegevens al dan niet bewaard worden;"},{"id":"e8","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-97f79dd0a2376f305cb10864","quote":"- het aantal en de plaatsing van de camera"},{"id":"e9","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-97f79dd0a2376f305cb10864","quote":"- de betrokken periode of perioden gedurende dewelke de camera"},{"id":"e10","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-39f85eb7cf1a3cb37530764e","quote":"verschaft de werkgever deze informatie in het kader van de procedure bepaald bij artikel 11 en verder van de wet van 8 april 1965 betreffende de arbeidsreglementen."},{"id":"e11","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-39f85eb7cf1a3cb37530764e","quote":"meer bepaald de meting en de controle met het oog op het bepalen van het loon"},{"id":"e12","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-902950b8e432b48666947111","quote":"De bij dit artikel bedoelde informering heeft tot doel om de transparantie met betrekking tot de camerabewaking te vergroten"},{"id":"e13","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-aac54a04598046209726d291","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 68 van 16 juni 1998"},{"id":"e14","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-290442e3a81537f9bd75e0da","quote":"Deze overeenkomst is gesloten voor onbepaalde duur."},{"id":"e15","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-290442e3a81537f9bd75e0da","quote":"met inachtneming van een opzeggingstermijn van zes maanden."},{"id":"e16","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-902950b8e432b48666947111","quote":"heeft betrekking op minstens de volgende aspecten van de camerabewaking"},{"id":"e17","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-e199a659cb6c3b67cf764de5","quote":"Bij ontstentenis van een ondernemingsraad wordt deze informatie verschaft aan het comit"},{"id":"e18","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-39f85eb7cf1a3cb37530764e","quote":"of implicaties heeft ten aanzien van de rechten en verplichtingen van het toezichthoudend personeel"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e21","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-c42fb73db974039f0691e929","quote":"Gedaan te Brussel, op zestien juni negentienhonderd achtennegentig."},{"id":"e22","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-688ed51529c9f329a84313f3","quote":"Inhoudstafel van 2 oktober 1998"}],"actor":{"text":"Employer that introduces camera surveillance at the workplace.","evidenceIds":["e1","e2"]},"action":{"text":"Informs the works council about all aspects of the surveillance before and when it starts, and informs the workers concerned when it starts; the information covers at least the purpose, whether images are stored, the number and placement of the cameras and the period or periods during which they operate.","evidenceIds":["e1","e2","e4","e5","e6","e7","e8","e9","e16"]},"conditions":[{"text":"Without a works council, the information goes to the committee for prevention and protection at work, failing that to the union delegation, and failing that to the workers.","evidenceIds":["e17","e3"]},{"text":"When the surveillance aims to control work performance, in particular measurement and control to determine pay, or has implications for the rights and duties of supervisory staff, the employer gives this information through the work-rules procedure of art. 11 ff. of the law of 8 April 1965.","evidenceIds":["e10","e11","e18"]},{"text":"According to the commentary, the information aims at transparency and dialogue so that surveillance is introduced in a climate of trust.","evidenceIds":["e12"]}],"timing":[{"text":"Collective agreement no. 68 of 16 June 1998 was declared generally binding by royal decree of 20 September 1998; it is concluded for an indefinite period and can be revised or terminated with six months' notice (art. 15).","evidenceIds":["e13","e14","e15"]}],"limitations":["Research packages rq-77ad53e4179e6e58584efe3bd4f0e8b4 and rq-83dd3c11a1a9dd1411c8c23587508231. Art. 9 § 2 (passage p-39f85eb7cf1a3cb37530764e) is outside the packages and cited for the work-rules route.","The GDPR's own information duties (arts. 13-14) apply in addition; their interplay with this agreement was not analysed.","Source: royal decree of 20 September 1998 making National Labour Council collective agreement no. 68 of 16 June 1998 generally binding, Justel text as archived (nar-cao-68-binding-royal-decree-1998; Official Gazette image dated 2 October 1998 per the page links), and the Council's own Dutch text of the agreement (nar-cao-68-camera-surveillance, PDF extraction with gaps). The passages have no version ID; amendments after 1998 and force on the research date (8 December 2026) were not verified.","The agreement concretises the law of 8 December 1992 on privacy. Art. 280 of the law of 30 July 2018 (archived as privacy-act-2018) repealed that law, and its art. 253 says that existing laws, royal decrees and any other regulation referring to the 1992 law are deemed to refer to the 2018 law or, where applicable, the GDPR. Whether that covers a collective agreement, and which current provisions correspond to those the agreement names, was not worked out. The camera act of 21 March 2007 is archived (camera-act-2007): its art. 3, second paragraph, 2° (passage p-ff8ae742e8c66b49f580cf5f) says that act does not apply to surveillance cameras at the workplace for safety and health, protection of company property, control of the production process and control of the worker's work, which are the four purposes of this agreement. The rest of that act was not read.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them, and the NLC text is quoted line by line because the PDF extraction breaks lines.","Flie does not operate surveillance cameras. On the definition's wording, photos that a worker takes of a work order are not monitoring from a remote point, but this was not verified. A company that uses site or depot cameras must apply this agreement outside Flie.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1998-06-16","evidenceIds":["e19","e20","e21","e22"],"note":"Collective agreement no. 68 was concluded on 16 June 1998 and names no start date. Under art. 16, 6° of the Act of 5 December 1968 an agreement states a start date only if it does not start on the day it is concluded, so it applies from 16 June 1998. The royal decree making it generally binding was published on 2 October 1998; under art. 32 of the Act it takes effect from the same day. The start is derived from these texts; the agreement itself does not print it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-26483e4d-0bd4-4e10-a242-5756205c0238

- inputSha256: `96bf579887e299d9abbb308169d68974f7e06402fb6c6252d79a746cfc517f93`
- dependencyDigests: `{}`
- passages: nar-cao-68-binding-royal-decree-1998/p-dff2b67d66295bad017807ef (context), nar-cao-68-binding-royal-decree-1998/p-8c82c59b9cac0de71aefb133 (cited), nar-cao-68-binding-royal-decree-1998/p-c0364480ff1656ffb936254e (cited), nar-cao-68-binding-royal-decree-1998/p-312c82d6dc4f19243a144d1d (cited), nar-cao-68-binding-royal-decree-1998/p-aff521d1c2e662ba20ed303e (cited), nar-cao-68-binding-royal-decree-1998/p-a8f1310ee8e79f96d1e19a10 (context), nar-cao-68-binding-royal-decree-1998/p-31eac5397b0fc4067c503a82 (context), nar-cao-68-binding-royal-decree-1998/p-aac54a04598046209726d291 (cited), nar-cao-68-binding-royal-decree-1998/p-45f80c78add78a1c55a4c5f8 (context), nar-cao-68-binding-royal-decree-1998/p-50f63c3d2d75aa830d973c33 (context), nar-cao-68-binding-royal-decree-1998/p-290442e3a81537f9bd75e0da (cited), nar-cao-68-binding-royal-decree-1998/p-9672f24ca24cef99a7a281ae (context), collective-agreements-act-1968/p-70eb1d9c62e2200d41a2baf9 (context), collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (cited), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), nar-cao-68-camera-surveillance/p-9a1faa638abfa3610349e701 (context), nar-cao-68-camera-surveillance/p-c42fb73db974039f0691e929 (cited), nar-cao-68-binding-royal-decree-1998/p-688ed51529c9f329a84313f3 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-26483e4d-0bd4-4e10-a242-5756205c0238","kind":"prohibition","title":"NLC collective agreement no. 68, arts. 5-6: continuous camera surveillance is allowed only for safety and health, property protection and machine-only production control; surveillance aimed at workers (production control of workers or control of their work) may only be temporary","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-8c82c59b9cac0de71aefb133","quote":"De camerabewaking is voortdurend als de camera of camera"},{"id":"e2","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-312c82d6dc4f19243a144d1d","quote":"de controle van het productieproces die enkel betrekking heeft op de machines."},{"id":"e3","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-aff521d1c2e662ba20ed303e","quote":"de controle van het productieproces die betrekking heeft op de werknemers;"},{"id":"e4","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-aff521d1c2e662ba20ed303e","quote":"de controle van de arbeid van de werknemer."},{"id":"e5","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-aff521d1c2e662ba20ed303e","quote":"Dat wil zeggen dat voortdurende camerabewaking van de werknemer niet toegelaten is en voortdurende camerabewaking van machines enkel toegelaten is in de mate dat het niet de bedoeling is om de werknemer te viseren."},{"id":"e6","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-c0364480ff1656ffb936254e","quote":"Naar gelang het nagestreefde doeleinde is camerabewaking voortdurend of tijdelijk."},{"id":"e7","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-312c82d6dc4f19243a144d1d","quote":"de bescherming van de goederen van de onderneming;"},{"id":"e8","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-aff521d1c2e662ba20ed303e","quote":"Camerabewaking mag enkel tijdelijk zijn als"},{"id":"e9","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-aac54a04598046209726d291","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 68 van 16 juni 1998"},{"id":"e10","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-290442e3a81537f9bd75e0da","quote":"Deze overeenkomst is gesloten voor onbepaalde duur."},{"id":"e11","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-290442e3a81537f9bd75e0da","quote":"met inachtneming van een opzeggingstermijn van zes maanden."},{"id":"e12","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-312c82d6dc4f19243a144d1d","quote":"- de veiligheid en gezondheid;"},{"id":"e13","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-8c82c59b9cac0de71aefb133","quote":"De camerabewaking is tijdelijk als de camera of camera"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e16","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-c42fb73db974039f0691e929","quote":"Gedaan te Brussel, op zestien juni negentienhonderd achtennegentig."},{"id":"e17","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-688ed51529c9f329a84313f3","quote":"Inhoudstafel van 2 oktober 1998"}],"actor":{"text":"Employer operating workplace camera surveillance.","evidenceIds":["e6"]},"action":{"text":"Runs cameras continuously only for safety and health, protection of company property or production control limited to machines; for production control aimed at workers and for control of the worker's work, runs them only temporarily (during one or more periods).","evidenceIds":["e1","e2","e7","e3","e4","e8","e6","e12","e13"]},"conditions":[{"text":"According to the commentary, continuous surveillance of the worker is not allowed, and continuous surveillance of machines only insofar as it does not target the worker.","evidenceIds":["e5"]}],"timing":[{"text":"Collective agreement no. 68 of 16 June 1998 was declared generally binding by royal decree of 20 September 1998; it is concluded for an indefinite period and can be revised or terminated with six months' notice (art. 15).","evidenceIds":["e9","e10","e11"]}],"limitations":["Research package rq-77ad53e4179e6e58584efe3bd4f0e8b4 (context). Arts. 5 and 6 (passages p-8c82c59b9cac0de71aefb133, p-c0364480ff1656ffb936254e, p-312c82d6dc4f19243a144d1d, p-aff521d1c2e662ba20ed303e) are outside the assigned passages; they were read because art. 7 and art. 8 depend on them.","Source: royal decree of 20 September 1998 making National Labour Council collective agreement no. 68 of 16 June 1998 generally binding, Justel text as archived (nar-cao-68-binding-royal-decree-1998; Official Gazette image dated 2 October 1998 per the page links), and the Council's own Dutch text of the agreement (nar-cao-68-camera-surveillance, PDF extraction with gaps). The passages have no version ID; amendments after 1998 and force on the research date (8 December 2026) were not verified.","The agreement concretises the law of 8 December 1992 on privacy. Art. 280 of the law of 30 July 2018 (archived as privacy-act-2018) repealed that law, and its art. 253 says that existing laws, royal decrees and any other regulation referring to the 1992 law are deemed to refer to the 2018 law or, where applicable, the GDPR. Whether that covers a collective agreement, and which current provisions correspond to those the agreement names, was not worked out. The camera act of 21 March 2007 is archived (camera-act-2007): its art. 3, second paragraph, 2° (passage p-ff8ae742e8c66b49f580cf5f) says that act does not apply to surveillance cameras at the workplace for safety and health, protection of company property, control of the production process and control of the worker's work, which are the four purposes of this agreement. The rest of that act was not read.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them, and the NLC text is quoted line by line because the PDF extraction breaks lines.","Flie does not operate surveillance cameras. On the definition's wording, photos that a worker takes of a work order are not monitoring from a remote point, but this was not verified. A company that uses site or depot cameras must apply this agreement outside Flie.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1998-06-16","evidenceIds":["e14","e15","e16","e17"],"note":"Collective agreement no. 68 was concluded on 16 June 1998 and names no start date. Under art. 16, 6° of the Act of 5 December 1968 an agreement states a start date only if it does not start on the day it is concluded, so it applies from 16 June 1998. The royal decree making it generally binding was published on 2 October 1998; under art. 32 of the Act it takes effect from the same day. The start is derived from these texts; the agreement itself does not print it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4

- inputSha256: `eed72e36f898aeb2e8953e4ee381f2a3277c62eae86e08fe1bf88c50afefa1f0`
- dependencyDigests: `{}`
- passages: nar-cao-68-binding-royal-decree-1998/p-630710db24f62f8b29f32fdd (context), nar-cao-68-binding-royal-decree-1998/p-cbd51fd51de9e9850aac2956 (cited), nar-cao-68-binding-royal-decree-1998/p-4e9ae1cfcd6028e415541539 (cited), nar-cao-68-camera-surveillance/p-cbf079d739a28ad7b90c9966 (context), nar-cao-68-camera-surveillance/p-b4c48c61cc9b39d025e12e7f (cited), nar-cao-68-camera-surveillance/p-bd0d70191941531769e066fd (context), nar-cao-68-binding-royal-decree-1998/p-162d40b56936133eaf07d3b2 (cited), nar-cao-68-camera-surveillance/p-1d7344fbe0fa4b0b576c25e4 (cited), nar-cao-68-camera-surveillance/p-1f08bb4b9db2ca8cfd180f7f (cited), nar-cao-68-binding-royal-decree-1998/p-50f63c3d2d75aa830d973c33 (cited), nar-cao-68-camera-surveillance/p-9a1faa638abfa3610349e701 (context), nar-cao-68-binding-royal-decree-1998/p-290442e3a81537f9bd75e0da (cited), nar-cao-68-binding-royal-decree-1998/p-31eac5397b0fc4067c503a82 (context), nar-cao-68-binding-royal-decree-1998/p-aac54a04598046209726d291 (cited), nar-cao-68-binding-royal-decree-1998/p-45f80c78add78a1c55a4c5f8 (context), nar-cao-68-binding-royal-decree-1998/p-9672f24ca24cef99a7a281ae (context), nar-cao-68-camera-surveillance/p-c42fb73db974039f0691e929 (cited), collective-agreements-act-1968/p-70eb1d9c62e2200d41a2baf9 (context), collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (cited), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), nar-cao-68-binding-royal-decree-1998/p-688ed51529c9f329a84313f3 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4","kind":"obligation","title":"NLC collective agreement no. 68, arts. 12-14: when images are stored, the employer processes them in good faith and in line with the stated purpose; using them for another purpose requires compatibility with the original purpose and measures against misinterpretation; workers may exercise their data-protection rights with union assistance","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-cbd51fd51de9e9850aac2956","quote":"dient camerabewaking met bewaring van de beeldgegevens bovendien te voldoen aan de artikelen 13 en 14."},{"id":"e2","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-b4c48c61cc9b39d025e12e7f","quote":"Onverminderd de bepalingen van afdeling I, dient camerabewaking met bewaring van de beeldgegevens boven-"},{"id":"e3","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-4e9ae1cfcd6028e415541539","quote":"De werkgever moet de verkregen beelden te goeder trouw en in overeenstemming met het eraan gegeven doeleinde verwerken."},{"id":"e4","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-1d7344fbe0fa4b0b576c25e4","quote":"§ 1. De werkgever moet de verkregen beelden te goeder trouw en in overeenstemming met het eraan gegeven"},{"id":"e5","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-162d40b56936133eaf07d3b2","quote":"dan moet de werkgever ervoor zorgen dat dit gebruik verenigbaar is met het oorspronkelijke doeleinde en dat alle maatregelen genomen worden om, gelet op de context, interpretatiefouten te vermijden."},{"id":"e6","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-1f08bb4b9db2ca8cfd180f7f","quote":"spronkelijke doeleinde en dat alle maatregelen genomen worden om, gelet op de context, interpretatiefouten"},{"id":"e7","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-50f63c3d2d75aa830d973c33","quote":"De werknemers kunnen op elk moment beroep doen op de bepalingen van de artikelen 10, 12 en 13 van de wet van 8 december 1992."},{"id":"e8","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-50f63c3d2d75aa830d973c33","quote":"Zij hebben bij de uitoefening van deze rechten, recht op bijstand van hun vakbondsafgevaardigde."},{"id":"e9","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-aac54a04598046209726d291","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 68 van 16 juni 1998"},{"id":"e10","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-290442e3a81537f9bd75e0da","quote":"Deze overeenkomst is gesloten voor onbepaalde duur."},{"id":"e11","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-c42fb73db974039f0691e929","quote":"Deze overeenkomst is gesloten voor onbepaalde duur."},{"id":"e12","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-290442e3a81537f9bd75e0da","quote":"met inachtneming van een opzeggingstermijn van zes maanden."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-c42fb73db974039f0691e929","quote":"Gedaan te Brussel, op zestien juni negentienhonderd achtennegentig."},{"id":"e16","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-688ed51529c9f329a84313f3","quote":"Inhoudstafel van 2 oktober 1998"}],"actor":{"text":"Employer that stores images obtained by workplace camera surveillance.","evidenceIds":["e1","e2"]},"action":{"text":"Processes the stored images in good faith and in line with the purpose given to the surveillance; if it uses them for another purpose, ensures that use is compatible with the original purpose and takes all measures to avoid misinterpretation in context.","evidenceIds":["e3","e4","e5","e6"]},"conditions":[{"text":"These rules apply in addition to the general conditions of section I (arts. 4 to 11).","evidenceIds":["e1","e2"]},{"text":"Workers may at any time invoke arts. 10, 12 and 13 of the law of 8 December 1992 (a law since repealed; see the limitation on how such references now read) and are entitled to assistance from their union representative when exercising those rights.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Collective agreement no. 68 of 16 June 1998 was declared generally binding by royal decree of 20 September 1998; it is concluded for an indefinite period and can be revised or terminated with six months' notice (art. 15).","evidenceIds":["e9","e10","e12"]},{"text":"The NLC text records the same indefinite duration.","evidenceIds":["e11"]}],"limitations":["Research packages rq-77ad53e4179e6e58584efe3bd4f0e8b4 and rq-83dd3c11a1a9dd1411c8c23587508231. Art. 14 (passage p-50f63c3d2d75aa830d973c33) is outside the packages.","The agreement sets no image retention period; the retention limits in the camera act of 21 March 2007 and the GDPR storage-limitation principle were not read in this batch.","Source: royal decree of 20 September 1998 making National Labour Council collective agreement no. 68 of 16 June 1998 generally binding, Justel text as archived (nar-cao-68-binding-royal-decree-1998; Official Gazette image dated 2 October 1998 per the page links), and the Council's own Dutch text of the agreement (nar-cao-68-camera-surveillance, PDF extraction with gaps). The passages have no version ID; amendments after 1998 and force on the research date (8 December 2026) were not verified.","The agreement concretises the law of 8 December 1992 on privacy. Art. 280 of the law of 30 July 2018 (archived as privacy-act-2018) repealed that law, and its art. 253 says that existing laws, royal decrees and any other regulation referring to the 1992 law are deemed to refer to the 2018 law or, where applicable, the GDPR. Whether that covers a collective agreement, and which current provisions correspond to those the agreement names, was not worked out. The camera act of 21 March 2007 is archived (camera-act-2007): its art. 3, second paragraph, 2° (passage p-ff8ae742e8c66b49f580cf5f) says that act does not apply to surveillance cameras at the workplace for safety and health, protection of company property, control of the production process and control of the worker's work, which are the four purposes of this agreement. The rest of that act was not read.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them, and the NLC text is quoted line by line because the PDF extraction breaks lines.","Flie does not operate surveillance cameras. On the definition's wording, photos that a worker takes of a work order are not monitoring from a remote point, but this was not verified. A company that uses site or depot cameras must apply this agreement outside Flie.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1998-06-16","evidenceIds":["e13","e14","e15","e16"],"note":"Collective agreement no. 68 was concluded on 16 June 1998 and names no start date. Under art. 16, 6° of the Act of 5 December 1968 an agreement states a start date only if it does not start on the day it is concluded, so it applies from 16 June 1998. The royal decree making it generally binding was published on 2 October 1998; under art. 32 of the Act it takes effect from the same day. The start is derived from these texts; the agreement itself does not print it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6c71177c-8925-4af7-bda0-6519cc0db700

- inputSha256: `05e42bf931ee93af567f1bea27335d7e355fa191a9c08cfc1bf7089169414a9b`
- dependencyDigests: `{}`
- passages: nar-cao-68-binding-royal-decree-1998/p-5e4f74aed70f9648d39a63fd (context), nar-cao-68-binding-royal-decree-1998/p-102bdf1dc17fe68004e82955 (cited), nar-cao-68-binding-royal-decree-1998/p-dff2b67d66295bad017807ef (cited), nar-cao-68-camera-surveillance/p-f14f67be61148daa10c23e57 (context), nar-cao-68-camera-surveillance/p-3d03531952417ff630340957 (cited), nar-cao-68-camera-surveillance/p-1e12ade286f8f4427f66f6fb (cited), nar-cao-68-binding-royal-decree-1998/p-8c82c59b9cac0de71aefb133 (context), nar-cao-68-camera-surveillance/p-409247c3f089f5873b49e3a0 (context), nar-cao-68-binding-royal-decree-1998/p-31eac5397b0fc4067c503a82 (context), nar-cao-68-binding-royal-decree-1998/p-aac54a04598046209726d291 (cited), nar-cao-68-binding-royal-decree-1998/p-45f80c78add78a1c55a4c5f8 (context), nar-cao-68-binding-royal-decree-1998/p-50f63c3d2d75aa830d973c33 (context), nar-cao-68-binding-royal-decree-1998/p-290442e3a81537f9bd75e0da (cited), nar-cao-68-binding-royal-decree-1998/p-9672f24ca24cef99a7a281ae (context), collective-agreements-act-1968/p-70eb1d9c62e2200d41a2baf9 (context), collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (cited), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), nar-cao-68-camera-surveillance/p-9a1faa638abfa3610349e701 (context), nar-cao-68-camera-surveillance/p-c42fb73db974039f0691e929 (cited), nar-cao-68-binding-royal-decree-1998/p-688ed51529c9f329a84313f3 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-6c71177c-8925-4af7-bda0-6519cc0db700","kind":"prohibition","title":"NLC collective agreement no. 68, art. 4: workplace camera surveillance is allowed only for safety and health, protection of company property, control of the production process or control of the worker's work; the employer defines the purpose clearly and explicitly, and decisions may not rest solely on camera data","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-102bdf1dc17fe68004e82955","quote":"Camerabewaking op de arbeidsplaats is enkel toegelaten voor het nastreven van"},{"id":"e2","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-3d03531952417ff630340957","quote":"1° de veiligheid en gezondheid;"},{"id":"e3","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-102bdf1dc17fe68004e82955","quote":"de bescherming van de goederen van de onderneming;"},{"id":"e4","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-102bdf1dc17fe68004e82955","quote":"de controle van het productieproces."},{"id":"e5","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-3d03531952417ff630340957","quote":"4° de controle van de arbeid van de werknemer conform artikel 9, § 2."},{"id":"e6","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-102bdf1dc17fe68004e82955","quote":"Het nastreven van dit doeleinde mag niet tot gevolg hebben dat beslissingen en beoordelingen door de werkgever enkel gebaseerd worden op gegevens die via camerabewaking verkregen werden."},{"id":"e7","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-102bdf1dc17fe68004e82955","quote":"Als de controle betrekking heeft op de werknemers, betreft zij de evaluatie en verbetering van de werkorganisatie;"},{"id":"e8","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-dff2b67d66295bad017807ef","quote":"De werkgever dient het doeleinde van de camerabewaking duidelijk en expliciet te omschrijven."},{"id":"e9","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-1e12ade286f8f4427f66f6fb","quote":"§ 2. De werkgever dient het doeleinde van de camerabewaking duidelijk en expliciet te omschrijven."},{"id":"e10","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-dff2b67d66295bad017807ef","quote":"aangezien dit geen bewaking betreft."},{"id":"e11","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-dff2b67d66295bad017807ef","quote":"bij geheime camerabewaking de bepalingen van het strafwetboek gelden"},{"id":"e12","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-dff2b67d66295bad017807ef","quote":"niet om de werknemer voortdurend in beeld te brengen."},{"id":"e13","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-aac54a04598046209726d291","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 68 van 16 juni 1998"},{"id":"e14","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-290442e3a81537f9bd75e0da","quote":"Deze overeenkomst is gesloten voor onbepaalde duur."},{"id":"e15","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-290442e3a81537f9bd75e0da","quote":"met inachtneming van een opzeggingstermijn van zes maanden."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-c42fb73db974039f0691e929","quote":"Gedaan te Brussel, op zestien juni negentienhonderd achtennegentig."},{"id":"e19","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-688ed51529c9f329a84313f3","quote":"Inhoudstafel van 2 oktober 1998"}],"actor":{"text":"Employer that installs camera surveillance at the workplace.","evidenceIds":["e1","e8"]},"action":{"text":"Uses camera surveillance only for one of four purposes: (1) safety and health; (2) protection of the company's property; (3) control of the production process (machines, or workers for evaluating and improving work organisation); (4) control of the worker's work under the procedure of art. 9 § 2; and defines the purpose clearly and explicitly.","evidenceIds":["e1","e2","e3","e4","e5","e7","e8","e9"]},"conditions":[{"text":"When the purpose is control of the worker's work, decisions and assessments by the employer may not be based solely on data obtained by camera surveillance.","evidenceIds":["e6"]},{"text":"According to the commentary, purpose 4 is not meant to keep the worker permanently in view.","evidenceIds":["e12"]}],"exceptions":[{"text":"According to the commentary, cameras used for training are not surveillance and are not restricted by the agreement.","evidenceIds":["e10"]},{"text":"According to the commentary, covert camera surveillance falls under the Criminal Code and may only be introduced in line with the Code of Criminal Procedure.","evidenceIds":["e11"]}],"timing":[{"text":"Collective agreement no. 68 of 16 June 1998 was declared generally binding by royal decree of 20 September 1998; it is concluded for an indefinite period and can be revised or terminated with six months' notice (art. 15).","evidenceIds":["e13","e14","e15"]}],"limitations":["Research packages rq-77ad53e4179e6e58584efe3bd4f0e8b4 and rq-83dd3c11a1a9dd1411c8c23587508231. Whether the published commentary binds like the articles was not verified.","Source: royal decree of 20 September 1998 making National Labour Council collective agreement no. 68 of 16 June 1998 generally binding, Justel text as archived (nar-cao-68-binding-royal-decree-1998; Official Gazette image dated 2 October 1998 per the page links), and the Council's own Dutch text of the agreement (nar-cao-68-camera-surveillance, PDF extraction with gaps). The passages have no version ID; amendments after 1998 and force on the research date (8 December 2026) were not verified.","The agreement concretises the law of 8 December 1992 on privacy. Art. 280 of the law of 30 July 2018 (archived as privacy-act-2018) repealed that law, and its art. 253 says that existing laws, royal decrees and any other regulation referring to the 1992 law are deemed to refer to the 2018 law or, where applicable, the GDPR. Whether that covers a collective agreement, and which current provisions correspond to those the agreement names, was not worked out. The camera act of 21 March 2007 is archived (camera-act-2007): its art. 3, second paragraph, 2° (passage p-ff8ae742e8c66b49f580cf5f) says that act does not apply to surveillance cameras at the workplace for safety and health, protection of company property, control of the production process and control of the worker's work, which are the four purposes of this agreement. The rest of that act was not read.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them, and the NLC text is quoted line by line because the PDF extraction breaks lines.","Flie does not operate surveillance cameras. On the definition's wording, photos that a worker takes of a work order are not monitoring from a remote point, but this was not verified. A company that uses site or depot cameras must apply this agreement outside Flie.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1998-06-16","evidenceIds":["e16","e17","e18","e19"],"note":"Collective agreement no. 68 was concluded on 16 June 1998 and names no start date. Under art. 16, 6° of the Act of 5 December 1968 an agreement states a start date only if it does not start on the day it is concluded, so it applies from 16 June 1998. The royal decree making it generally binding was published on 2 October 1998; under art. 32 of the Act it takes effect from the same day. The start is derived from these texts; the agreement itself does not print it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b5cc2297-8db3-40ef-b790-d1416d7de616

- inputSha256: `d4ad73325b29087bca0bd34cd366af83771e08ca1850f86c050276cddbae06f5`
- dependencyDigests: `{}`
- passages: nar-cao-68-binding-royal-decree-1998/p-aff521d1c2e662ba20ed303e (context), nar-cao-68-binding-royal-decree-1998/p-a8f1310ee8e79f96d1e19a10 (cited), nar-cao-68-binding-royal-decree-1998/p-a6b88e1ce70bfeefe8ad41bd (cited), nar-cao-68-binding-royal-decree-1998/p-e199a659cb6c3b67cf764de5 (context), nar-cao-68-camera-surveillance/p-0de054e83e5928ecf5809770 (context), nar-cao-68-camera-surveillance/p-7fa5b9cb23a29f8b08e124ca (cited), nar-cao-68-camera-surveillance/p-7e0b43416f575e3ac91f797e (cited), nar-cao-68-camera-surveillance/p-e3a407b7f26357dedbe71dbe (context), nar-cao-68-binding-royal-decree-1998/p-31eac5397b0fc4067c503a82 (context), nar-cao-68-binding-royal-decree-1998/p-aac54a04598046209726d291 (cited), nar-cao-68-binding-royal-decree-1998/p-45f80c78add78a1c55a4c5f8 (context), nar-cao-68-binding-royal-decree-1998/p-50f63c3d2d75aa830d973c33 (context), nar-cao-68-binding-royal-decree-1998/p-290442e3a81537f9bd75e0da (cited), nar-cao-68-binding-royal-decree-1998/p-9672f24ca24cef99a7a281ae (context), collective-agreements-act-1968/p-70eb1d9c62e2200d41a2baf9 (context), collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (cited), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), nar-cao-68-camera-surveillance/p-9a1faa638abfa3610349e701 (context), nar-cao-68-camera-surveillance/p-c42fb73db974039f0691e929 (cited), nar-cao-68-binding-royal-decree-1998/p-688ed51529c9f329a84313f3 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-b5cc2297-8db3-40ef-b790-d1416d7de616","kind":"obligation","title":"NLC collective agreement no. 68, arts. 7-8: camera surveillance may not be used incompatibly with its explicit purpose, must be adequate, relevant and not excessive, and in principle may not interfere with workers' privacy; any interference must be kept to a minimum through the consultation procedure of arts. 10-11","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-a8f1310ee8e79f96d1e19a10","quote":"De werkgever mag de camerabewaking niet aanwenden op een wijze die onverenigbaar is met het uitdrukkelijk omschreven doeleinde."},{"id":"e2","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-a8f1310ee8e79f96d1e19a10","quote":"De camerabewaking dient, uitgaande van dit doeleinde, toereikend, ter zake dienend en niet overmatig te zijn."},{"id":"e3","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-a6b88e1ce70bfeefe8ad41bd","quote":"In principe mag de camerabewaking geen inmenging in de persoonlijke levenssfeer van de werknemer tot gevolg hebben."},{"id":"e4","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-a6b88e1ce70bfeefe8ad41bd","quote":"moet de inmenging tot een minimum beperkt worden. Met het oog hierop moet de procedure bepaald in de artikelen 10 t.e.m. 11 nageleefd worden."},{"id":"e5","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-7fa5b9cb23a29f8b08e124ca","quote":"De werkgever mag de camerabewaking niet aanwenden op een wijze die onverenigbaar is met het uitdruk-"},{"id":"e6","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-7e0b43416f575e3ac91f797e","quote":"In principe mag de camerabewaking geen inmenging in de persoonlijke levenssfeer van de werknemer tot"},{"id":"e7","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-aac54a04598046209726d291","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 68 van 16 juni 1998"},{"id":"e8","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-290442e3a81537f9bd75e0da","quote":"Deze overeenkomst is gesloten voor onbepaalde duur."},{"id":"e9","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-290442e3a81537f9bd75e0da","quote":"met inachtneming van een opzeggingstermijn van zes maanden."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e12","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-c42fb73db974039f0691e929","quote":"Gedaan te Brussel, op zestien juni negentienhonderd achtennegentig."},{"id":"e13","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-688ed51529c9f329a84313f3","quote":"Inhoudstafel van 2 oktober 1998"}],"actor":{"text":"Employer operating workplace camera surveillance.","evidenceIds":["e1","e5"]},"action":{"text":"Does not use the surveillance in a way incompatible with the explicitly defined purpose, keeps it adequate, relevant and not excessive for that purpose, and organises it so that in principle it does not interfere with workers' privacy.","evidenceIds":["e1","e2","e3","e5","e6"]},"conditions":[{"text":"If the surveillance does interfere with a worker's privacy, the interference must be minimised, following the procedure of arts. 10 and 11.","evidenceIds":["e4"]}],"timing":[{"text":"Collective agreement no. 68 of 16 June 1998 was declared generally binding by royal decree of 20 September 1998; it is concluded for an indefinite period and can be revised or terminated with six months' notice (art. 15).","evidenceIds":["e7","e8","e9"]}],"limitations":["Research packages rq-77ad53e4179e6e58584efe3bd4f0e8b4 and rq-83dd3c11a1a9dd1411c8c23587508231.","Source: royal decree of 20 September 1998 making National Labour Council collective agreement no. 68 of 16 June 1998 generally binding, Justel text as archived (nar-cao-68-binding-royal-decree-1998; Official Gazette image dated 2 October 1998 per the page links), and the Council's own Dutch text of the agreement (nar-cao-68-camera-surveillance, PDF extraction with gaps). The passages have no version ID; amendments after 1998 and force on the research date (8 December 2026) were not verified.","The agreement concretises the law of 8 December 1992 on privacy. Art. 280 of the law of 30 July 2018 (archived as privacy-act-2018) repealed that law, and its art. 253 says that existing laws, royal decrees and any other regulation referring to the 1992 law are deemed to refer to the 2018 law or, where applicable, the GDPR. Whether that covers a collective agreement, and which current provisions correspond to those the agreement names, was not worked out. The camera act of 21 March 2007 is archived (camera-act-2007): its art. 3, second paragraph, 2° (passage p-ff8ae742e8c66b49f580cf5f) says that act does not apply to surveillance cameras at the workplace for safety and health, protection of company property, control of the production process and control of the worker's work, which are the four purposes of this agreement. The rest of that act was not read.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them, and the NLC text is quoted line by line because the PDF extraction breaks lines.","Flie does not operate surveillance cameras. On the definition's wording, photos that a worker takes of a work order are not monitoring from a remote point, but this was not verified. A company that uses site or depot cameras must apply this agreement outside Flie.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1998-06-16","evidenceIds":["e10","e11","e12","e13"],"note":"Collective agreement no. 68 was concluded on 16 June 1998 and names no start date. Under art. 16, 6° of the Act of 5 December 1968 an agreement states a start date only if it does not start on the day it is concluded, so it applies from 16 June 1998. The royal decree making it generally binding was published on 2 October 1998; under art. 32 of the Act it takes effect from the same day. The start is derived from these texts; the agreement itself does not print it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11

- inputSha256: `8d5ecbfeeeb56d26b6869381562bb4a9fdbe6c62642cb7dc3e5d86bb81df7b20`
- dependencyDigests: `{}`
- passages: nar-cao-68-binding-royal-decree-1998/p-902950b8e432b48666947111 (context), nar-cao-68-binding-royal-decree-1998/p-a4c765aa9a80d3aef8cc6e38 (cited), nar-cao-68-binding-royal-decree-1998/p-e84dca620541e6a068fa41e1 (cited), nar-cao-68-camera-surveillance/p-1368a30838b1ef61987a445f (context), nar-cao-68-camera-surveillance/p-fbc1562f18db785b626072a6 (cited), nar-cao-68-camera-surveillance/p-a7d7cce70f9fce9149564078 (context), nar-cao-68-binding-royal-decree-1998/p-630710db24f62f8b29f32fdd (cited), nar-cao-68-binding-royal-decree-1998/p-cbd51fd51de9e9850aac2956 (context), nar-cao-68-camera-surveillance/p-cbf079d739a28ad7b90c9966 (cited), nar-cao-68-camera-surveillance/p-b4c48c61cc9b39d025e12e7f (context), nar-cao-68-binding-royal-decree-1998/p-31eac5397b0fc4067c503a82 (context), nar-cao-68-binding-royal-decree-1998/p-aac54a04598046209726d291 (cited), nar-cao-68-binding-royal-decree-1998/p-45f80c78add78a1c55a4c5f8 (context), nar-cao-68-binding-royal-decree-1998/p-50f63c3d2d75aa830d973c33 (context), nar-cao-68-binding-royal-decree-1998/p-290442e3a81537f9bd75e0da (cited), nar-cao-68-binding-royal-decree-1998/p-9672f24ca24cef99a7a281ae (context), collective-agreements-act-1968/p-70eb1d9c62e2200d41a2baf9 (context), collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (cited), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), nar-cao-68-camera-surveillance/p-9a1faa638abfa3610349e701 (context), nar-cao-68-camera-surveillance/p-c42fb73db974039f0691e929 (cited), nar-cao-68-binding-royal-decree-1998/p-688ed51529c9f329a84313f3 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11","kind":"obligation","title":"NLC collective agreement no. 68, arts. 10-11: where the information shows possible privacy implications, the works council (or else the prevention committee) examines measures to minimise interference; it also evaluates the surveillance systems regularly and proposes revisions in line with technology","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-a4c765aa9a80d3aef8cc6e38","quote":"Als naar aanleiding van de informatie bedoeld bij artikel 9 blijkt dat de camerabewaking implicaties voor de persoonlijke levenssfeer van"},{"id":"e2","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-a4c765aa9a80d3aef8cc6e38","quote":"een onderzoek aan de maatregelen die dienen genomen te worden om de inmenging in de persoonlijke levenssfeer tot een minimum te beperken zoals voorgeschreven in artikel 8."},{"id":"e3","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-fbc1562f18db785b626072a6","quote":"§ 1. Als naar aanleiding van de informatie bedoeld bij artikel 9 blijkt dat de camerabewaking implicaties"},{"id":"e4","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-e84dca620541e6a068fa41e1","quote":"wordt het onderzoek bedoeld in de vorige paragraaf in samenspraak tussen de werkgever en de vakbondsafvaardiging uitgevoerd."},{"id":"e5","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-630710db24f62f8b29f32fdd","quote":"moet bovendien regelmatig de gehanteerde bewakingssystemen evalueren en voorstellen doen met het oog op herziening in functie van de technologische ontwikkelingen."},{"id":"e6","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-cbf079d739a28ad7b90c9966","quote":"moet bovendien regelmatig de gehanteerde bewakingssystemen evalueren en voorstellen doen met het oog"},{"id":"e7","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-e84dca620541e6a068fa41e1","quote":"Indien de camerabewaking ingevoerd wordt met het oog op"},{"id":"e8","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-aac54a04598046209726d291","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 68 van 16 juni 1998"},{"id":"e9","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-290442e3a81537f9bd75e0da","quote":"Deze overeenkomst is gesloten voor onbepaalde duur."},{"id":"e10","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-290442e3a81537f9bd75e0da","quote":"met inachtneming van een opzeggingstermijn van zes maanden."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e13","sourceId":"nar-cao-68-camera-surveillance","passageId":"p-c42fb73db974039f0691e929","quote":"Gedaan te Brussel, op zestien juni negentienhonderd achtennegentig."},{"id":"e14","sourceId":"nar-cao-68-binding-royal-decree-1998","passageId":"p-688ed51529c9f329a84313f3","quote":"Inhoudstafel van 2 oktober 1998"}],"actor":{"text":"Works council or, failing that, the committee for prevention and protection at work, together with the employer that provides the information.","evidenceIds":["e1","e5"]},"action":{"text":"Examines the measures needed to keep interference with workers' privacy to a minimum when the information under art. 9 shows that the surveillance may affect the privacy of one or more workers, and regularly evaluates the surveillance systems in use and proposes revisions in line with technological developments.","evidenceIds":["e1","e2","e3","e5","e6"]},"conditions":[{"text":"For surveillance of workers' production or work (purposes of art. 6 § 3) in a company without a works council or prevention committee, the examination is carried out jointly by the employer and the union delegation.","evidenceIds":["e4","e7"]}],"timing":[{"text":"Collective agreement no. 68 of 16 June 1998 was declared generally binding by royal decree of 20 September 1998; it is concluded for an indefinite period and can be revised or terminated with six months' notice (art. 15).","evidenceIds":["e8","e9","e10"]}],"limitations":["Research packages rq-77ad53e4179e6e58584efe3bd4f0e8b4 and rq-83dd3c11a1a9dd1411c8c23587508231. Art. 10 § 2 (passage p-e84dca620541e6a068fa41e1) is outside the packages.","Small construction companies often have none of these bodies; what applies then, beyond the union-delegation route of art. 10 § 2, was not verified.","Source: royal decree of 20 September 1998 making National Labour Council collective agreement no. 68 of 16 June 1998 generally binding, Justel text as archived (nar-cao-68-binding-royal-decree-1998; Official Gazette image dated 2 October 1998 per the page links), and the Council's own Dutch text of the agreement (nar-cao-68-camera-surveillance, PDF extraction with gaps). The passages have no version ID; amendments after 1998 and force on the research date (8 December 2026) were not verified.","The agreement concretises the law of 8 December 1992 on privacy. Art. 280 of the law of 30 July 2018 (archived as privacy-act-2018) repealed that law, and its art. 253 says that existing laws, royal decrees and any other regulation referring to the 1992 law are deemed to refer to the 2018 law or, where applicable, the GDPR. Whether that covers a collective agreement, and which current provisions correspond to those the agreement names, was not worked out. The camera act of 21 March 2007 is archived (camera-act-2007): its art. 3, second paragraph, 2° (passage p-ff8ae742e8c66b49f580cf5f) says that act does not apply to surveillance cameras at the workplace for safety and health, protection of company property, control of the production process and control of the worker's work, which are the four purposes of this agreement. The rest of that act was not read.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them, and the NLC text is quoted line by line because the PDF extraction breaks lines.","Flie does not operate surveillance cameras. On the definition's wording, photos that a worker takes of a work order are not monitoring from a remote point, but this was not verified. A company that uses site or depot cameras must apply this agreement outside Flie.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1998-06-16","evidenceIds":["e11","e12","e13","e14"],"note":"Collective agreement no. 68 was concluded on 16 June 1998 and names no start date. Under art. 16, 6° of the Act of 5 December 1968 an agreement states a start date only if it does not start on the day it is concluded, so it applies from 16 June 1998. The royal decree making it generally binding was published on 2 October 1998; under art. 32 of the Act it takes effect from the same day. The start is derived from these texts; the agreement itself does not print it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4

- inputSha256: `dad80aebd9b85cd4e7a7cf45a07f000db23475cad47f61988fa651ec589d03ae`
- dependencyDigests: `{}`
- passages: nar-cao-81-binding-royal-decree-2002/p-b9a85312913f67aa87c8ddf8 (cited), nar-cao-81-binding-royal-decree-2002/p-0d68118933b7bd6d0f52c2cf (cited), nar-cao-81-binding-royal-decree-2002/p-774758d72427992f23fb11ff (context), nar-cao-81-binding-royal-decree-2002/p-cbbfd7064c25e248386dfd03 (cited), nar-cao-81-binding-royal-decree-2002/p-7f564e18e0f64de072e09f27 (cited), nar-cao-81-binding-royal-decree-2002/p-63944a967923426fe179b3d9 (cited), nar-cao-81-online-communication-monitoring/p-109f497eec53b13f126b6774 (context), nar-cao-81-online-communication-monitoring/p-138b8d0b6e2f4484b0ef8f54 (cited), nar-cao-81-online-communication-monitoring/p-c26e64812115738e89aa9d2f (context), nar-cao-81-binding-royal-decree-2002/p-f5c2e476d647a7f1fc66ddca (cited), nar-cao-81-binding-royal-decree-2002/p-47cee3b95c45c25a059a23d5 (context), nar-cao-81-online-communication-monitoring/p-8170383df9e10d748a90f6b8 (context), nar-cao-81-online-communication-monitoring/p-d7fc76c7340bc5ee2fbdfbc2 (cited), nar-cao-81-online-communication-monitoring/p-92b641f3e90bf427def66ab4 (context), nar-cao-81-binding-royal-decree-2002/p-c636d701caa1ef5238d9abfe (context), nar-cao-81-online-communication-monitoring/p-b624201c1aa7bbc4e5d96ac3 (context), nar-cao-81-online-communication-monitoring/p-0ec901f5e0a06d83c099b18e (cited), nar-cao-81-online-communication-monitoring/p-411c8d618cee01b3e28234ef (context), nar-cao-81-online-communication-monitoring/p-16f33acd6d414c9805057217 (context), nar-cao-81-online-communication-monitoring/p-4b293f8c933318ffc118da68 (cited), nar-cao-81-online-communication-monitoring/p-ca6cc5da164e79eabb7b21cb (context), nar-cao-81-online-communication-monitoring/p-d73f77a61438a3230b622a48 (cited), nar-cao-81-online-communication-monitoring/p-08cfb05355fb3f0df1a480a0 (context), nar-cao-81-online-communication-monitoring/p-1099e8aceb530fa7ddd2aad3 (context), nar-cao-81-online-communication-monitoring/p-987541a7482e6217e5d78570 (cited), nar-cao-81-online-communication-monitoring/p-9a55abb56d65b8cfcb94d41e (context), nar-cao-81-binding-royal-decree-2002/p-1e1e85717a13edb40a568a3c (context), nar-cao-81-binding-royal-decree-2002/p-1f9af2582c7d995199eb4e31 (cited), nar-cao-81-binding-royal-decree-2002/p-804a49a709224ec622311cd3 (context), nar-cao-81-binding-royal-decree-2002/p-79d620853941f695259f7584 (context), nar-cao-81-binding-royal-decree-2002/p-3f084c844621fc5bc1dea868 (cited), nar-cao-81-binding-royal-decree-2002/p-19867b7d234e0f0863d699f9 (context), nar-cao-81-binding-royal-decree-2002/p-4fffed4202fc607fe4ab5efc (context), nar-cao-81-binding-royal-decree-2002/p-4f11c1751a1a9db6047fb8c1 (cited), nar-cao-81-binding-royal-decree-2002/p-762fd2486480b5d596ae4fe3 (context), collective-agreements-act-1968/p-70eb1d9c62e2200d41a2baf9 (context), collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (cited), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), nar-cao-81-online-communication-monitoring/p-147889fb90c5d5428425572d (context), nar-cao-81-online-communication-monitoring/p-0057849e9aad3b579e78df22 (cited), nar-cao-81-binding-royal-decree-2002/p-e502120f24cf2a0a2b96c9e0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4","kind":"obligation","title":"NLC collective agreement no. 81, arts. 11-14: attributing collected online communication data to an identified or identifiable worker (individualisation) must be done in good faith, in line with the control's purpose and only for necessary, adequate, relevant and not excessive data; use for another purpose must be compatible and avoid misinterpretation; according to the report, the content may not be individualised without the worker's agreement","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-0d68118933b7bd6d0f52c2cf","quote":"te verwerken om ze aan een ge"},{"id":"e2","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-cbbfd7064c25e248386dfd03","quote":"De werkgever individualiseert de elektronische on-linecommunicatiegegevens te goeder trouw en overeenkomstig de door deze controle nagestreefde doelstelling(en)."},{"id":"e3","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-7f564e18e0f64de072e09f27","quote":"moet de werkgever ervoor zorgen dat een en ander verenigbaar is met het oorspronkelijke doel en alle maatregelen nemen die nodig zijn om interpretatiefouten te vermijden."},{"id":"e4","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-138b8d0b6e2f4484b0ef8f54","quote":"§ 2. Als de verzamelde elektronische on-linecommunicatiegegevens voor andere doeleinden worden ver-"},{"id":"e5","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-63944a967923426fe179b3d9","quote":"De werkgever mag de bij een controle verkregen elektronische on-linecommunicatiegegevens niet individualiseren op een manier die onverenigbaar is met de in artikel 5"},{"id":"e6","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-f5c2e476d647a7f1fc66ddca","quote":"Ze dienen uitgaande van deze doelstelling(en) toereikend, ter zake dienend en niet overmatig te zijn."},{"id":"e7","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-d7fc76c7340bc5ee2fbdfbc2","quote":"§ 2. De elektronische on-linecommunicatiegegevens die noodzakelijk zijn voor de door de controle nage-"},{"id":"e8","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-b9a85312913f67aa87c8ddf8","quote":"Deze afdeling is niet van toepassing op het onderwerp en de inhoud van de elektronische on-linecommunicatiegegevens waarvan het beroepsmatige karakter door de werknemer niet in twijfel wordt getrokken."},{"id":"e9","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-0ec901f5e0a06d83c099b18e","quote":"De tenuitvoerlegging ervan mag niet leiden tot de ondoelmatigheid van de waarborgen die deze collectieve ar-"},{"id":"e10","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-4b293f8c933318ffc118da68","quote":"In ieder geval mogen alleen de elektronische communicatiegegevens worden geïndividualiseerd. De inhoud"},{"id":"e11","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-4b293f8c933318ffc118da68","quote":"ervan mag niet worden geïndividualiseerd, tenzij de partijen en zeker de werknemer ermee akkoord gaan"},{"id":"e12","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-d73f77a61438a3230b622a48","quote":"wordt verduidelijkt. In dit geval geldt de individualiseringsprocedure voor de gegevens in kwestie, maar van de"},{"id":"e13","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-d73f77a61438a3230b622a48","quote":"inhoud mag geen kennis worden genomen."},{"id":"e14","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-987541a7482e6217e5d78570","quote":"Dit artikel verbiedt derden kennis te nemen en gebruik te maken van gegevens die door telecommunicatie"},{"id":"e15","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-d73f77a61438a3230b622a48","quote":"trokken, zal de werkgever zonder enige procedure kennis kunnen nemen van deze gegevens. De goede werking"},{"id":"e16","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-1f9af2582c7d995199eb4e31","quote":"In deze fase vindt de zogenaamde individualisering van de elektronische communicatiegegevens plaats."},{"id":"e17","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-3f084c844621fc5bc1dea868","quote":"Algemeen verbindend wordt verklaard de als bijlage opgenomen collectieve arbeidsovereenkomst nr. 81 gesloten op 26 april 2002 in de Nationale Arbeidsraad"},{"id":"e18","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-4f11c1751a1a9db6047fb8c1","quote":"Deze overeenkomst is gesloten voor onbepaalde tijd."},{"id":"e19","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-4f11c1751a1a9db6047fb8c1","quote":"met inachtneming van een opzeggingstermijn van zes maanden."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;"},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e22","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-0057849e9aad3b579e78df22","quote":"Gedaan te Brussel, op zesentwintig april tweeduizend en twee."},{"id":"e23","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-e502120f24cf2a0a2b96c9e0","quote":"Inhoudstafel van 29 juni 2002"}],"actor":{"text":"Employer that processes collected online communication data to attribute them to an identified or identifiable worker.","evidenceIds":["e1","e16"]},"action":{"text":"Individualises the data in good faith and in line with the purpose(s) of the control, never in a way incompatible with the purposes of art. 5 § 1, and only the data necessary for those purposes, which must be adequate, relevant and not excessive; when processing the data for another purpose than the one for which the control was installed, ensures compatibility with the original purpose and takes all measures needed to avoid misinterpretation.","evidenceIds":["e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Section II does not apply to the subject and content of communications whose professional character the worker does not dispute; according to the report, the employer may then read them without any procedure. Giving all data an exclusively professional or private character may not empty the agreement's guarantees.","evidenceIds":["e8","e9","e15"]},{"text":"According to the report, only communication data may be individualised, not their content, unless the parties and in particular the worker agree, in line with the 1991 telecommunications-secrecy law (which forbids third parties to take note of transmitted data without the consent of all persons involved) and the 1992 privacy law; where private content is claimed (for example by marking the subject), the procedure applies but the content may not be read.","evidenceIds":["e10","e11","e12","e13","e14"]}],"timing":[{"text":"Collective agreement no. 81 of 26 April 2002 was declared generally binding by royal decree of 12 June 2002; it is concluded for an indefinite period and can be revised or terminated with six months' notice (art. 18).","evidenceIds":["e17","e18","e19"]}],"limitations":["Research packages rq-b17a055f5c70858e3fff34b65322a478 and rq-3896bfdfbbc937a30c1a9585817d76bc. Arts. 12 § 1, 13 § 1 and 14 § 1 (passages p-0d68118933b7bd6d0f52c2cf, p-cbbfd7064c25e248386dfd03, p-63944a967923426fe179b3d9) are outside the packages and cited because the assigned paragraphs depend on them.","The rule on content comes from the report accompanying the agreement, not from its articles; its legal force rests on the underlying statutes, whose current versions were not verified.","Source: royal decree of 12 June 2002 making National Labour Council collective agreement no. 81 of 26 April 2002 generally binding, Justel text as archived (nar-cao-81-binding-royal-decree-2002; Official Gazette of 29 June 2002 per the page header), and the Council's own Dutch text with its report (nar-cao-81-online-communication-monitoring). The passages have no version ID; amendments after 2002 and force on the research date (8 December 2026) were not verified.","The agreement builds on the law of 8 December 1992 on privacy and on art. 109ter D of the law of 21 March 1991 on secrecy of telecommunications. Art. 280 of the law of 30 July 2018 (archived as privacy-act-2018) repealed the 1992 law, and its art. 253 says that existing laws, royal decrees and any other regulation referring to it are deemed to refer to the 2018 law or, where applicable, the GDPR. Art. 155, 3° of the electronic communications act of 13 June 2005 (archived as electronic-communications-act-2005) repealed arts. 105bis to 109terF of the 1991 law; art. 124 of the 2005 act now forbids intentionally taking note of electronically sent information without the consent of all persons concerned. Whether art. 253 covers a collective agreement, and which current provisions correspond to those the agreement names, was not worked out.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them, and the NLC text is quoted line by line because the PDF extraction breaks lines.","For Flie: the agreement concerns the employer's control of electronic online communication data (e-mail, internet and similar) that workers send or receive in their employment. Whether usage or audit data generated by workers in Flie fall within that notion, and whether an office feature that shows an individual worker's app activity would be 'individualisation', was not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2002-04-26","evidenceIds":["e20","e21","e22","e23"],"note":"Collective agreement no. 81 was concluded on 26 April 2002 and names no start date. Under art. 16, 6° of the Act of 5 December 1968 an agreement states a start date only if it does not start on the day it is concluded, so it applies from 26 April 2002. The royal decree making it generally binding was published on 29 June 2002; under art. 32 of the Act it takes effect from the same day. The start is derived from these texts; the agreement itself does not print it. The report explains the rule on content with acts of 1991 and 1992 whose relevant provisions were later repealed (see limitations); that does not change the start of the agreement."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3e26750c-3862-4998-a4df-0f468e39f90d

- inputSha256: `1c94a35efcc92cd9ee721fa9cf04f3ecdd0f6f9303502cc8c7cc760777f0dc80`
- dependencyDigests: `{}`
- passages: nar-cao-81-binding-royal-decree-2002/p-65f8e27b19feeee303d8e051 (context), nar-cao-81-binding-royal-decree-2002/p-6a51b508aba02305da7593ff (cited), nar-cao-81-binding-royal-decree-2002/p-381e29ca93aa1943340af182 (cited), nar-cao-81-binding-royal-decree-2002/p-2a11f79fceb378af31ddc126 (cited), nar-cao-81-binding-royal-decree-2002/p-ec388b01ec3915e6131d4482 (cited), nar-cao-81-binding-royal-decree-2002/p-e7b73a08cd0fce3d80707a84 (cited), nar-cao-81-online-communication-monitoring/p-496ca81c2184eded7e3167b4 (context), nar-cao-81-online-communication-monitoring/p-4a03fb3ba8f26a5627213124 (cited), nar-cao-81-online-communication-monitoring/p-f5707748ff1e1b1df56b5298 (cited), nar-cao-81-binding-royal-decree-2002/p-273bf39765bbf7383e4321b5 (cited), nar-cao-81-online-communication-monitoring/p-29bfc38727485614a4da0901 (context), nar-cao-81-binding-royal-decree-2002/p-84b58fb86729ca780a32263c (cited), nar-cao-81-binding-royal-decree-2002/p-c636d701caa1ef5238d9abfe (cited), nar-cao-81-online-communication-monitoring/p-c0a5056c9099557200ab9e91 (context), nar-cao-81-online-communication-monitoring/p-b357bd1fe5587487a9257517 (cited), nar-cao-81-online-communication-monitoring/p-b624201c1aa7bbc4e5d96ac3 (context), nar-cao-81-binding-royal-decree-2002/p-b9a85312913f67aa87c8ddf8 (context), nar-cao-81-online-communication-monitoring/p-83a474610ee89b321161e963 (context), nar-cao-81-online-communication-monitoring/p-16f33acd6d414c9805057217 (cited), nar-cao-81-online-communication-monitoring/p-4b293f8c933318ffc118da68 (context), nar-cao-81-binding-royal-decree-2002/p-79d620853941f695259f7584 (context), nar-cao-81-binding-royal-decree-2002/p-3f084c844621fc5bc1dea868 (cited), nar-cao-81-binding-royal-decree-2002/p-19867b7d234e0f0863d699f9 (context), nar-cao-81-binding-royal-decree-2002/p-4fffed4202fc607fe4ab5efc (context), nar-cao-81-binding-royal-decree-2002/p-4f11c1751a1a9db6047fb8c1 (cited), nar-cao-81-binding-royal-decree-2002/p-762fd2486480b5d596ae4fe3 (context), collective-agreements-act-1968/p-70eb1d9c62e2200d41a2baf9 (context), collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (cited), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), nar-cao-81-online-communication-monitoring/p-147889fb90c5d5428425572d (context), nar-cao-81-online-communication-monitoring/p-0057849e9aad3b579e78df22 (cited), nar-cao-81-binding-royal-decree-2002/p-e502120f24cf2a0a2b96c9e0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-3e26750c-3862-4998-a4df-0f468e39f90d","kind":"obligation","title":"NLC collective agreement no. 81, arts. 7-10: an employer installing control of online communication data informs the works council (or else the prevention committee, union delegation or workers) and each worker concerned, effectively, understandably and up to date, about the control policy, purposes, storage of personal data (place and duration) and whether control is permanent; systems are evaluated regularly","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-6a51b508aba02305da7593ff","quote":"licht de ondernemingsraad in over alle aspecten van de controle"},{"id":"e2","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-381e29ca93aa1943340af182","quote":"Als er geen ondernemingsraad is, wordt deze informatie verstrekt aan het comit"},{"id":"e3","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-381e29ca93aa1943340af182","quote":"aan de vakbondsafvaardiging of, bij ontstentenis ervan, aan de werknemers."},{"id":"e4","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-2a11f79fceb378af31ddc126","quote":"licht de werkgever de betrokken werknemers in over alle aspecten van de controle"},{"id":"e5","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-ec388b01ec3915e6131d4482","quote":"De informatie moet effectief, begrijpelijk en bijgewerkt zijn. De keuze van de informatiedrager wordt aan de werkgever overgelaten."},{"id":"e6","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-4a03fb3ba8f26a5627213124","quote":"§ 2. De informatie moet effectief, begrijpelijk en bijgewerkt zijn. De keuze van de informatiedra-"},{"id":"e7","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-e7b73a08cd0fce3d80707a84","quote":"Deze informatie ontslaat de partijen niet van de verplichting dat ze de overeenkomsten te goeder trouw moeten uitvoeren."},{"id":"e8","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-e7b73a08cd0fce3d80707a84","quote":"door instructies bij ieder gebruik van de instrumenten"},{"id":"e9","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-f5707748ff1e1b1df56b5298","quote":"- door vermelding in het arbeidsreglement;"},{"id":"e10","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-273bf39765bbf7383e4321b5","quote":"het controlebeleid en de prerogatieven van de werkgever en het toezichthoudend personeel;"},{"id":"e11","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-273bf39765bbf7383e4321b5","quote":"het feit of persoonsgegevens al dan niet worden bewaard, de plaats en de duur van bewaring;"},{"id":"e12","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-273bf39765bbf7383e4321b5","quote":"het al dan niet permanente karakter van de controle."},{"id":"e13","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-84b58fb86729ca780a32263c","quote":"het gebruik van de instrumenten die de werknemer voor de uitvoering van zijn werk ter beschikking worden gesteld, inclusief de beperkingen wat het gebruik in het kader van de functie betreft;"},{"id":"e14","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-84b58fb86729ca780a32263c","quote":"de in het arbeidsreglement bepaalde straffen wanneer de regels niet in acht worden genomen."},{"id":"e15","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-b357bd1fe5587487a9257517","quote":"- de rechten, plichten, verplichtingen van de werknemers en de eventuele verboden inzake"},{"id":"e16","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-c636d701caa1ef5238d9abfe","quote":"met het oog op voorstellen om ze aan te passen aan de technologische ontwikkelingen."},{"id":"e17","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-16f33acd6d414c9805057217","quote":"De voorlichting gebeurt zowel individueel als collectief en geldt voor alle doelstellingen."},{"id":"e18","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-273bf39765bbf7383e4321b5","quote":"de nagestreefde doelstelling(en);"},{"id":"e19","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-3f084c844621fc5bc1dea868","quote":"Algemeen verbindend wordt verklaard de als bijlage opgenomen collectieve arbeidsovereenkomst nr. 81 gesloten op 26 april 2002 in de Nationale Arbeidsraad"},{"id":"e20","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-4f11c1751a1a9db6047fb8c1","quote":"Deze overeenkomst is gesloten voor onbepaalde tijd."},{"id":"e21","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-4f11c1751a1a9db6047fb8c1","quote":"met inachtneming van een opzeggingstermijn van zes maanden."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e24","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-0057849e9aad3b579e78df22","quote":"Gedaan te Brussel, op zesentwintig april tweeduizend en twee."},{"id":"e25","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-e502120f24cf2a0a2b96c9e0","quote":"Inhoudstafel van 29 juni 2002"}],"actor":{"text":"Employer that wants to install a system controlling electronic online communication data.","evidenceIds":["e1","e4"]},"action":{"text":"Informs the works council about all aspects of the control, and informs the workers concerned when the system is installed; the collective and individual information covers the control policy and the prerogatives of the employer and supervisory staff, the purpose(s), whether personal data are stored and where and for how long, and whether the control is permanent.","evidenceIds":["e1","e4","e10","e11","e12","e18","e17"]},"conditions":[{"text":"Without a works council, the collective information goes to the committee for prevention and protection at work, failing that to the union delegation, and failing that to the workers.","evidenceIds":["e2","e3"]},{"text":"Individual information must be effective, understandable and up to date; the employer chooses the medium (for example general instructions, the work rules, the employment contract or on-screen messages), and it does not relieve the parties of performing their contracts in good faith.","evidenceIds":["e5","e6","e7","e8","e9"]},{"text":"Individual information also covers the use of the tools provided, including limits on use in the job, the workers' rights, duties and any prohibitions on using the company's online tools, and the sanctions in the work rules.","evidenceIds":["e13","e14","e15"]},{"text":"The installed control systems are evaluated regularly in the works council, the prevention committee or with the union delegation, with a view to adapting them to technological developments (art. 10).","evidenceIds":["e16"]}],"timing":[{"text":"Collective agreement no. 81 of 26 April 2002 was declared generally binding by royal decree of 12 June 2002; it is concluded for an indefinite period and can be revised or terminated with six months' notice (art. 18).","evidenceIds":["e19","e20","e21"]}],"limitations":["Research packages rq-b17a055f5c70858e3fff34b65322a478 and rq-3896bfdfbbc937a30c1a9585817d76bc. Arts. 7, 8 § 1, 9 § 1 and 10 (passages p-6a51b508aba02305da7593ff, p-381e29ca93aa1943340af182, p-2a11f79fceb378af31ddc126, p-273bf39765bbf7383e4321b5, p-c636d701caa1ef5238d9abfe) are outside the packages and cited because the assigned paragraphs depend on them.","The GDPR's information duties (arts. 13-14) apply in addition; their interplay was not analysed.","Source: royal decree of 12 June 2002 making National Labour Council collective agreement no. 81 of 26 April 2002 generally binding, Justel text as archived (nar-cao-81-binding-royal-decree-2002; Official Gazette of 29 June 2002 per the page header), and the Council's own Dutch text with its report (nar-cao-81-online-communication-monitoring). The passages have no version ID; amendments after 2002 and force on the research date (8 December 2026) were not verified.","The agreement builds on the law of 8 December 1992 on privacy and on art. 109ter D of the law of 21 March 1991 on secrecy of telecommunications. Art. 280 of the law of 30 July 2018 (archived as privacy-act-2018) repealed the 1992 law, and its art. 253 says that existing laws, royal decrees and any other regulation referring to it are deemed to refer to the 2018 law or, where applicable, the GDPR. Art. 155, 3° of the electronic communications act of 13 June 2005 (archived as electronic-communications-act-2005) repealed arts. 105bis to 109terF of the 1991 law; art. 124 of the 2005 act now forbids intentionally taking note of electronically sent information without the consent of all persons concerned. Whether art. 253 covers a collective agreement, and which current provisions correspond to those the agreement names, was not worked out.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them, and the NLC text is quoted line by line because the PDF extraction breaks lines.","For Flie: the agreement concerns the employer's control of electronic online communication data (e-mail, internet and similar) that workers send or receive in their employment. Whether usage or audit data generated by workers in Flie fall within that notion, and whether an office feature that shows an individual worker's app activity would be 'individualisation', was not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2002-04-26","evidenceIds":["e22","e23","e24","e25"],"note":"Collective agreement no. 81 was concluded on 26 April 2002 and names no start date. Under art. 16, 6° of the Act of 5 December 1968 an agreement states a start date only if it does not start on the day it is concluded, so it applies from 26 April 2002. The royal decree making it generally binding was published on 29 June 2002; under art. 32 of the Act it takes effect from the same day. The start is derived from these texts; the agreement itself does not print it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8164fa99-86e9-4bcc-ad15-621143253fd6

- inputSha256: `269b4bc337b735409fa359fd5bf84d65fa12b3fd9a640679be983e5872ad2afe`
- dependencyDigests: `{}`
- passages: nar-cao-81-binding-royal-decree-2002/p-c76146d76baeac716b7404ce (context), nar-cao-81-binding-royal-decree-2002/p-f2f73cbd40137e34195d4746 (cited), nar-cao-81-binding-royal-decree-2002/p-04d68e6dd5c6305f506429f2 (cited), nar-cao-81-binding-royal-decree-2002/p-6cc4cbfba565a5496fc0b564 (cited), nar-cao-81-binding-royal-decree-2002/p-65f8e27b19feeee303d8e051 (cited), nar-cao-81-binding-royal-decree-2002/p-6a51b508aba02305da7593ff (context), nar-cao-81-online-communication-monitoring/p-b446153004923f5d9b320696 (context), nar-cao-81-online-communication-monitoring/p-af0e72daff554aa47cc11e5d (cited), nar-cao-81-online-communication-monitoring/p-666832e17ed37836da516e74 (context), nar-cao-81-online-communication-monitoring/p-e40040d827cef9b4ca8364b5 (context), nar-cao-81-online-communication-monitoring/p-83a474610ee89b321161e963 (cited), nar-cao-81-online-communication-monitoring/p-16f33acd6d414c9805057217 (context), nar-cao-81-binding-royal-decree-2002/p-79d620853941f695259f7584 (context), nar-cao-81-binding-royal-decree-2002/p-3f084c844621fc5bc1dea868 (cited), nar-cao-81-binding-royal-decree-2002/p-19867b7d234e0f0863d699f9 (context), nar-cao-81-binding-royal-decree-2002/p-4fffed4202fc607fe4ab5efc (context), nar-cao-81-binding-royal-decree-2002/p-4f11c1751a1a9db6047fb8c1 (cited), nar-cao-81-binding-royal-decree-2002/p-762fd2486480b5d596ae4fe3 (context), collective-agreements-act-1968/p-70eb1d9c62e2200d41a2baf9 (context), collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (cited), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), nar-cao-81-online-communication-monitoring/p-147889fb90c5d5428425572d (context), nar-cao-81-online-communication-monitoring/p-0057849e9aad3b579e78df22 (cited), nar-cao-81-binding-royal-decree-2002/p-e502120f24cf2a0a2b96c9e0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-8164fa99-86e9-4bcc-ad15-621143253fd6","kind":"prohibition","title":"NLC collective agreement no. 81, arts. 4-6: control of online communication data is allowed only for preventing unlawful or defamatory acts, protecting confidential business interests, IT security and proper functioning (including costs), or good-faith compliance with company IT rules; the purpose must be stated clearly and explicitly, and privacy interference must be nil in principle or minimal","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-f2f73cbd40137e34195d4746","quote":"De controle op de elektronische on-linecommunicatiegegevens wordt slechts toegestaan voorzover voldaan wordt aan de finaliteits- en proportionaliteitsbeginselen"},{"id":"e2","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-04d68e6dd5c6305f506429f2","quote":"De controle op de elektronische on-linecommunicatiegegevens is maar toegestaan mits een of meer van de volgende doeleinden worden nagestreefd"},{"id":"e3","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-04d68e6dd5c6305f506429f2","quote":"het voorkomen van ongeoorloofde of lasterlijke feiten, feiten die strijdig zijn met de goede zeden of de waardigheid van een andere persoon kunnen schaden;"},{"id":"e4","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-04d68e6dd5c6305f506429f2","quote":"belangen van de onderneming die vertrouwelijk zijn alsook het tegengaan van ermee in strijd zijnde praktijken;"},{"id":"e5","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-04d68e6dd5c6305f506429f2","quote":"de veiligheid en/of de goede technische werking van de IT-netwerksystemen van de onderneming, met inbegrip van de controle op de kosten die ermee gepaard gaan alsook de fysieke bescherming van de installaties van de onderneming;"},{"id":"e6","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-04d68e6dd5c6305f506429f2","quote":"het te goeder trouw naleven van de in de onderneming geldende beginselen en regels voor het gebruik van on-linetechnologie"},{"id":"e7","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-6cc4cbfba565a5496fc0b564","quote":"De werkgever omschrijft duidelijk en expliciet de doelstelling(en) van de controle."},{"id":"e8","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-65f8e27b19feeee303d8e051","quote":"In principe mag de controle op de elektronische on-linecommunicatiegegevens geen inmenging in de persoonlijke levenssfeer van de werknemer tot gevolg hebben."},{"id":"e9","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-65f8e27b19feeee303d8e051","quote":"Als de controle toch een inmenging in de persoonlijke levenssfeer van de werknemer tot gevolg heeft, moet deze inmenging tot een minimum beperkt worden."},{"id":"e10","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-65f8e27b19feeee303d8e051","quote":"het verzamelen van de gegevens over de duur van de aansluiting per werkpost en niet de individualisering van de bezochte sites"},{"id":"e11","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-af0e72daff554aa47cc11e5d","quote":"b. Het gaat meer bepaald in het kader van de toepassing van dit artikel om het verzamelen van globale"},{"id":"e12","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-83a474610ee89b321161e963","quote":"- Wat het finaliteitsbeginsel betreft, geeft zij een limitatieve lijst van de doelstellingen waarvoor de controle van"},{"id":"e13","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-6cc4cbfba565a5496fc0b564","quote":"In geval van geheim toezicht op de elektronische on-linecommunicatiegegevens zijn de bepalingen van het Strafwetboek van toepassing"},{"id":"e14","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-6cc4cbfba565a5496fc0b564","quote":"controles op elektronische on-linecommunicatiegegevens uit te voeren voor opleidingsdoeleinden, vermits het hier niet om toezicht gaat."},{"id":"e15","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-af0e72daff554aa47cc11e5d","quote":"Als de controle toch een inmenging in de persoonlijke levenssfeer van de werknemer tot gevolg heeft, moet"},{"id":"e16","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-3f084c844621fc5bc1dea868","quote":"Algemeen verbindend wordt verklaard de als bijlage opgenomen collectieve arbeidsovereenkomst nr. 81 gesloten op 26 april 2002 in de Nationale Arbeidsraad"},{"id":"e17","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-4f11c1751a1a9db6047fb8c1","quote":"Deze overeenkomst is gesloten voor onbepaalde tijd."},{"id":"e18","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-4f11c1751a1a9db6047fb8c1","quote":"met inachtneming van een opzeggingstermijn van zes maanden."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e21","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-0057849e9aad3b579e78df22","quote":"Gedaan te Brussel, op zesentwintig april tweeduizend en twee."},{"id":"e22","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-e502120f24cf2a0a2b96c9e0","quote":"Inhoudstafel van 29 juni 2002"}],"actor":{"text":"Employer that installs control of workers' electronic online communication data.","evidenceIds":["e1","e2"]},"action":{"text":"Installs control only for one or more of the listed purposes (prevention of unlawful or defamatory acts or acts contrary to morality or harmful to another's dignity; protection of confidential economic, commercial and financial interests; security and proper technical functioning of IT network systems, including cost control and physical protection of installations; good-faith compliance with company rules on online technology), defines the purpose clearly and explicitly, and ensures the control in principle causes no interference with privacy, or only minimal interference.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e15"]},"conditions":[{"text":"Control is allowed only if the finality and proportionality principles and the transparency procedures are respected.","evidenceIds":["e1"]},{"text":"The list of purposes is limitative according to the report.","evidenceIds":["e12"]},{"text":"According to the commentary, this stage covers collecting global company data (for example connection time per workstation, not the sites visited); attributing data to a person is governed by section II.","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"According to the commentary, checks for training purposes are not surveillance; covert monitoring falls under the Criminal Code and the Code of Criminal Procedure.","evidenceIds":["e13","e14"]}],"timing":[{"text":"Collective agreement no. 81 of 26 April 2002 was declared generally binding by royal decree of 12 June 2002; it is concluded for an indefinite period and can be revised or terminated with six months' notice (art. 18).","evidenceIds":["e16","e17","e18"]}],"limitations":["Research packages rq-b17a055f5c70858e3fff34b65322a478 and rq-3896bfdfbbc937a30c1a9585817d76bc. Arts. 4 and 5 (passages p-f2f73cbd40137e34195d4746, p-04d68e6dd5c6305f506429f2, p-6cc4cbfba565a5496fc0b564) are outside the packages and cited because art. 6 depends on them.","Source: royal decree of 12 June 2002 making National Labour Council collective agreement no. 81 of 26 April 2002 generally binding, Justel text as archived (nar-cao-81-binding-royal-decree-2002; Official Gazette of 29 June 2002 per the page header), and the Council's own Dutch text with its report (nar-cao-81-online-communication-monitoring). The passages have no version ID; amendments after 2002 and force on the research date (8 December 2026) were not verified.","The agreement builds on the law of 8 December 1992 on privacy and on art. 109ter D of the law of 21 March 1991 on secrecy of telecommunications. Art. 280 of the law of 30 July 2018 (archived as privacy-act-2018) repealed the 1992 law, and its art. 253 says that existing laws, royal decrees and any other regulation referring to it are deemed to refer to the 2018 law or, where applicable, the GDPR. Art. 155, 3° of the electronic communications act of 13 June 2005 (archived as electronic-communications-act-2005) repealed arts. 105bis to 109terF of the 1991 law; art. 124 of the 2005 act now forbids intentionally taking note of electronically sent information without the consent of all persons concerned. Whether art. 253 covers a collective agreement, and which current provisions correspond to those the agreement names, was not worked out.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them, and the NLC text is quoted line by line because the PDF extraction breaks lines.","For Flie: the agreement concerns the employer's control of electronic online communication data (e-mail, internet and similar) that workers send or receive in their employment. Whether usage or audit data generated by workers in Flie fall within that notion, and whether an office feature that shows an individual worker's app activity would be 'individualisation', was not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2002-04-26","evidenceIds":["e19","e20","e21","e22"],"note":"Collective agreement no. 81 was concluded on 26 April 2002 and names no start date. Under art. 16, 6° of the Act of 5 December 1968 an agreement states a start date only if it does not start on the day it is concluded, so it applies from 26 April 2002. The royal decree making it generally binding was published on 29 June 2002; under art. 32 of the Act it takes effect from the same day. The start is derived from these texts; the agreement itself does not print it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d

- inputSha256: `eac46f5234d77215d14aa0b045c5e44e4c688b572aaa75826966334d0fc9bffd`
- dependencyDigests: `{}`
- passages: nar-cao-81-binding-royal-decree-2002/p-0d68118933b7bd6d0f52c2cf (context), nar-cao-81-binding-royal-decree-2002/p-774758d72427992f23fb11ff (cited), nar-cao-81-binding-royal-decree-2002/p-cbbfd7064c25e248386dfd03 (context), nar-cao-81-binding-royal-decree-2002/p-f5c2e476d647a7f1fc66ddca (context), nar-cao-81-binding-royal-decree-2002/p-47cee3b95c45c25a059a23d5 (cited), nar-cao-81-binding-royal-decree-2002/p-78cf3fa0aefee4554cc23550 (cited), nar-cao-81-binding-royal-decree-2002/p-d09463ec36810e0f0a18934e (cited), nar-cao-81-binding-royal-decree-2002/p-231bc430723975e6d2fa8480 (context), nar-cao-81-online-communication-monitoring/p-69d60f8f3c07577ad5efc31f (context), nar-cao-81-online-communication-monitoring/p-38eac210f2e1a728b6cae33b (cited), nar-cao-81-online-communication-monitoring/p-66e6761394c800311356818a (context), nar-cao-81-online-communication-monitoring/p-4b293f8c933318ffc118da68 (context), nar-cao-81-online-communication-monitoring/p-ca6cc5da164e79eabb7b21cb (cited), nar-cao-81-online-communication-monitoring/p-d73f77a61438a3230b622a48 (context), nar-cao-81-binding-royal-decree-2002/p-1f9af2582c7d995199eb4e31 (context), nar-cao-81-binding-royal-decree-2002/p-804a49a709224ec622311cd3 (cited), nar-cao-81-binding-royal-decree-2002/p-ddce91405a04f155eb26473a (context), nar-cao-81-binding-royal-decree-2002/p-79d620853941f695259f7584 (context), nar-cao-81-binding-royal-decree-2002/p-3f084c844621fc5bc1dea868 (cited), nar-cao-81-binding-royal-decree-2002/p-19867b7d234e0f0863d699f9 (context), nar-cao-81-binding-royal-decree-2002/p-4fffed4202fc607fe4ab5efc (context), nar-cao-81-binding-royal-decree-2002/p-4f11c1751a1a9db6047fb8c1 (cited), nar-cao-81-binding-royal-decree-2002/p-762fd2486480b5d596ae4fe3 (context), collective-agreements-act-1968/p-70eb1d9c62e2200d41a2baf9 (context), collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (cited), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), nar-cao-81-online-communication-monitoring/p-147889fb90c5d5428425572d (context), nar-cao-81-online-communication-monitoring/p-0057849e9aad3b579e78df22 (cited), nar-cao-81-binding-royal-decree-2002/p-e502120f24cf2a0a2b96c9e0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d","kind":"obligation","title":"NLC collective agreement no. 81, arts. 12 § 2, 15 and 16: individualisation is direct (without prior formality) when control pursues the first three purposes of art. 5, but for the purpose of good-faith compliance with company IT rules it requires a prior warning phase telling workers clearly about the irregularity and that data will be individualised if it recurs","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-774758d72427992f23fb11ff","quote":"Het gaat om een indirecte procedure wanneer er een voorafgaande voorlichtingsfase mee gepaard gaat."},{"id":"e2","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-47cee3b95c45c25a059a23d5","quote":"De directe individualisering van de elektronische on-linecommunicatiegegevens is toegestaan als de controle een of meer van de in artikel 5"},{"id":"e3","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-78cf3fa0aefee4554cc23550","quote":"De individualisering van de elektronische on-linecommunicatiegegevens is maar toegestaan mits een voorafgaande voorlichtingsfase in acht wordt genomen wanneer de controle de in artikel 5"},{"id":"e4","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-d09463ec36810e0f0a18934e","quote":"De voorlichting als bedoeld in § 1 heeft tot doel de werknemer(s) op een duidelijke en begrijpelijke wijze in te lichten over het bestaan van de onregelmatigheid"},{"id":"e5","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-38eac210f2e1a728b6cae33b","quote":"on-linecommunicatiegegevens geïndividualiseerd zullen worden wanneer opnieuw een dergelijke"},{"id":"e6","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-38eac210f2e1a728b6cae33b","quote":"beginselen en regels in herinnering worden gebracht of worden gepreciseerd, zodat een nieuwe onregel-"},{"id":"e7","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-ca6cc5da164e79eabb7b21cb","quote":"regels en beginselen inzake het gebruik van de technologie, moet een alarmbelprocedure in acht worden geno-"},{"id":"e8","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-804a49a709224ec622311cd3","quote":"de veiligheid en/of de goede technische werking van het geheel van IT-netwerksystemen van de onderneming"},{"id":"e9","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-47cee3b95c45c25a059a23d5","quote":"teneinde de identiteit van de verantwoordelijke persoon of personen te kunnen opsporen."},{"id":"e10","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-3f084c844621fc5bc1dea868","quote":"Algemeen verbindend wordt verklaard de als bijlage opgenomen collectieve arbeidsovereenkomst nr. 81 gesloten op 26 april 2002 in de Nationale Arbeidsraad"},{"id":"e11","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-4f11c1751a1a9db6047fb8c1","quote":"Deze overeenkomst is gesloten voor onbepaalde tijd."},{"id":"e12","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-4f11c1751a1a9db6047fb8c1","quote":"met inachtneming van een opzeggingstermijn van zes maanden."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-0057849e9aad3b579e78df22","quote":"Gedaan te Brussel, op zesentwintig april tweeduizend en twee."},{"id":"e16","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-e502120f24cf2a0a2b96c9e0","quote":"Inhoudstafel van 29 juni 2002"}],"actor":{"text":"Employer that individualises online communication data after detecting an irregularity.","evidenceIds":["e2","e3"]},"action":{"text":"May individualise directly, to identify the person or persons responsible, when the control pursues purposes 1° to 3° of art. 5 § 1 (unlawful acts, confidential business interests, IT security and functioning); when the control pursues purpose 4° (good-faith compliance with company rules on online technology), first runs a warning phase that informs the worker(s) clearly and understandably of the irregularity and that data will be individualised if such an irregularity is found again.","evidenceIds":["e2","e3","e4","e5","e8","e9"]},"conditions":[{"text":"A procedure is indirect when it includes a prior information phase.","evidenceIds":["e1"]},{"text":"According to the commentary and report, the warning recalls or clarifies the company's rules so that a new irregularity of the same kind is prevented (an 'alarm bell' procedure).","evidenceIds":["e6","e7"]}],"timing":[{"text":"Collective agreement no. 81 of 26 April 2002 was declared generally binding by royal decree of 12 June 2002; it is concluded for an indefinite period and can be revised or terminated with six months' notice (art. 18).","evidenceIds":["e10","e11","e12"]}],"limitations":["Research packages rq-b17a055f5c70858e3fff34b65322a478 and rq-3896bfdfbbc937a30c1a9585817d76bc. Arts. 12 § 2, 15 and 16 § 1 (passages p-774758d72427992f23fb11ff, p-47cee3b95c45c25a059a23d5, p-78cf3fa0aefee4554cc23550) are outside the packages and cited because art. 16 § 2 depends on them.","Source: royal decree of 12 June 2002 making National Labour Council collective agreement no. 81 of 26 April 2002 generally binding, Justel text as archived (nar-cao-81-binding-royal-decree-2002; Official Gazette of 29 June 2002 per the page header), and the Council's own Dutch text with its report (nar-cao-81-online-communication-monitoring). The passages have no version ID; amendments after 2002 and force on the research date (8 December 2026) were not verified.","The agreement builds on the law of 8 December 1992 on privacy and on art. 109ter D of the law of 21 March 1991 on secrecy of telecommunications. Art. 280 of the law of 30 July 2018 (archived as privacy-act-2018) repealed the 1992 law, and its art. 253 says that existing laws, royal decrees and any other regulation referring to it are deemed to refer to the 2018 law or, where applicable, the GDPR. Art. 155, 3° of the electronic communications act of 13 June 2005 (archived as electronic-communications-act-2005) repealed arts. 105bis to 109terF of the 1991 law; art. 124 of the 2005 act now forbids intentionally taking note of electronically sent information without the consent of all persons concerned. Whether art. 253 covers a collective agreement, and which current provisions correspond to those the agreement names, was not worked out.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them, and the NLC text is quoted line by line because the PDF extraction breaks lines.","For Flie: the agreement concerns the employer's control of electronic online communication data (e-mail, internet and similar) that workers send or receive in their employment. Whether usage or audit data generated by workers in Flie fall within that notion, and whether an office feature that shows an individual worker's app activity would be 'individualisation', was not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2002-04-26","evidenceIds":["e13","e14","e15","e16"],"note":"Collective agreement no. 81 was concluded on 26 April 2002 and names no start date. Under art. 16, 6° of the Act of 5 December 1968 an agreement states a start date only if it does not start on the day it is concluded, so it applies from 26 April 2002. The royal decree making it generally binding was published on 29 June 2002; under art. 32 of the Act it takes effect from the same day. The start is derived from these texts; the agreement itself does not print it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d5b958d4-79cc-40e5-8574-5932b00c1aab

- inputSha256: `f69a69b5b2827b82a9a64d40a9f5d9754d7445026a02a9443a5c38e16fb0e54d`
- dependencyDigests: `{}`
- passages: nar-cao-81-binding-royal-decree-2002/p-d09463ec36810e0f0a18934e (context), nar-cao-81-binding-royal-decree-2002/p-231bc430723975e6d2fa8480 (cited), nar-cao-81-binding-royal-decree-2002/p-4fffed4202fc607fe4ab5efc (cited), nar-cao-81-binding-royal-decree-2002/p-4f11c1751a1a9db6047fb8c1 (cited), nar-cao-81-online-communication-monitoring/p-7c728b7b28bc5fc8f99faab0 (context), nar-cao-81-online-communication-monitoring/p-147889fb90c5d5428425572d (cited), nar-cao-81-online-communication-monitoring/p-0057849e9aad3b579e78df22 (cited), nar-cao-81-online-communication-monitoring/p-4b293f8c933318ffc118da68 (context), nar-cao-81-online-communication-monitoring/p-ca6cc5da164e79eabb7b21cb (cited), nar-cao-81-online-communication-monitoring/p-d73f77a61438a3230b622a48 (context), nar-cao-81-binding-royal-decree-2002/p-79d620853941f695259f7584 (context), nar-cao-81-binding-royal-decree-2002/p-3f084c844621fc5bc1dea868 (cited), nar-cao-81-binding-royal-decree-2002/p-19867b7d234e0f0863d699f9 (context), nar-cao-81-binding-royal-decree-2002/p-762fd2486480b5d596ae4fe3 (context), nar-cao-81-binding-royal-decree-2002/p-1f9af2582c7d995199eb4e31 (context), nar-cao-81-binding-royal-decree-2002/p-804a49a709224ec622311cd3 (cited), nar-cao-81-binding-royal-decree-2002/p-ddce91405a04f155eb26473a (context), collective-agreements-act-1968/p-70eb1d9c62e2200d41a2baf9 (context), collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (cited), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), nar-cao-81-binding-royal-decree-2002/p-e502120f24cf2a0a2b96c9e0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-d5b958d4-79cc-40e5-8574-5932b00c1aab","kind":"obligation","title":"NLC collective agreement no. 81, art. 17: a worker held responsible for an irregularity after indirect individualisation is invited by the employer to an interview before any decision or evaluation that may affect them individually, to state objections and justify their use of the tools; not required while the employment contract is suspended","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-231bc430723975e6d2fa8480","quote":"wordt door de werkgever uitgenodigd voor een gesprek."},{"id":"e2","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-231bc430723975e6d2fa8480","quote":"Dit gesprek heeft plaats voor iedere beslissing of evaluatie die de werknemer individueel kan raken."},{"id":"e3","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-231bc430723975e6d2fa8480","quote":"Het gesprek heeft tot doel de werknemer de kans te bieden zijn bezwaren met betrekking tot de voorgenomen beslissing of evaluatie uiteen te zetten"},{"id":"e4","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-4fffed4202fc607fe4ab5efc","quote":"Paragraaf 1 is niet van toepassing in geval van schorsing van de uitvoering van de arbeidsovereenkomst, ongeacht het motief van de schorsing."},{"id":"e5","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-147889fb90c5d5428425572d","quote":"§ 2. Paragraaf 1 is niet van toepassing in geval van schorsing van de uitvoering van de arbeidsovereen-"},{"id":"e6","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-ca6cc5da164e79eabb7b21cb","quote":"digde kunnen laten bijstaan."},{"id":"e7","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-4fffed4202fc607fe4ab5efc","quote":"Dit artikel heeft tot doel te voorzien in een gesprek waartoe de werknemer door de werkgever wordt uitgenodigd om eventuele misverstanden te kunnen voorkomen"},{"id":"e8","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-231bc430723975e6d2fa8480","quote":"De werknemer die bij toepassing van de procedure van indirecte individualisering als bedoeld in artikel 16 verantwoordelijk wordt gesteld"},{"id":"e9","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-3f084c844621fc5bc1dea868","quote":"Algemeen verbindend wordt verklaard de als bijlage opgenomen collectieve arbeidsovereenkomst nr. 81 gesloten op 26 april 2002 in de Nationale Arbeidsraad"},{"id":"e10","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-4f11c1751a1a9db6047fb8c1","quote":"Deze overeenkomst is gesloten voor onbepaalde tijd."},{"id":"e11","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-4f11c1751a1a9db6047fb8c1","quote":"met inachtneming van een opzeggingstermijn van zes maanden."},{"id":"e12","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-804a49a709224ec622311cd3","quote":"De werknemer zal zich desgewenst door zijn vakbondsafgevaardigde kunnen laten bijstaan."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-0057849e9aad3b579e78df22","quote":"Gedaan te Brussel, op zesentwintig april tweeduizend en twee."},{"id":"e16","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-e502120f24cf2a0a2b96c9e0","quote":"Inhoudstafel van 29 juni 2002"}],"actor":{"text":"Employer that, after indirect individualisation (art. 16), holds a worker responsible for an irregularity in using the online communication tools.","evidenceIds":["e8"]},"action":{"text":"Invites the worker to an interview before taking any decision or making any evaluation that may affect the worker individually, giving the worker the opportunity to set out objections to the intended decision or evaluation and to justify the use made of the tools.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"According to the report, the worker may be assisted by a union representative; according to the commentary, the interview aims to avoid misunderstandings and restore trust.","evidenceIds":["e12","e6","e7"]}],"exceptions":[{"text":"The interview duty does not apply while the performance of the employment contract is suspended, whatever the reason.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Collective agreement no. 81 of 26 April 2002 was declared generally binding by royal decree of 12 June 2002; it is concluded for an indefinite period and can be revised or terminated with six months' notice (art. 18).","evidenceIds":["e9","e10","e11"]}],"limitations":["Research packages rq-b17a055f5c70858e3fff34b65322a478 and rq-3896bfdfbbc937a30c1a9585817d76bc. Art. 17 § 1 (passage p-231bc430723975e6d2fa8480) is outside the packages. The report sentence on union assistance is cut at a line break: 'De werknemer zal zich desgewenst door zijn vakbondsafgevaar-' / 'digde kunnen laten bijstaan.'","The agreement does not say whether the interview applies to direct individualisation (art. 15); on its wording art. 17 covers only the indirect procedure. Not verified in case law.","Source: royal decree of 12 June 2002 making National Labour Council collective agreement no. 81 of 26 April 2002 generally binding, Justel text as archived (nar-cao-81-binding-royal-decree-2002; Official Gazette of 29 June 2002 per the page header), and the Council's own Dutch text with its report (nar-cao-81-online-communication-monitoring). The passages have no version ID; amendments after 2002 and force on the research date (8 December 2026) were not verified.","The agreement builds on the law of 8 December 1992 on privacy and on art. 109ter D of the law of 21 March 1991 on secrecy of telecommunications. Art. 280 of the law of 30 July 2018 (archived as privacy-act-2018) repealed the 1992 law, and its art. 253 says that existing laws, royal decrees and any other regulation referring to it are deemed to refer to the 2018 law or, where applicable, the GDPR. Art. 155, 3° of the electronic communications act of 13 June 2005 (archived as electronic-communications-act-2005) repealed arts. 105bis to 109terF of the 1991 law; art. 124 of the 2005 act now forbids intentionally taking note of electronically sent information without the consent of all persons concerned. Whether art. 253 covers a collective agreement, and which current provisions correspond to those the agreement names, was not worked out.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them, and the NLC text is quoted line by line because the PDF extraction breaks lines.","For Flie: the agreement concerns the employer's control of electronic online communication data (e-mail, internet and similar) that workers send or receive in their employment. Whether usage or audit data generated by workers in Flie fall within that notion, and whether an office feature that shows an individual worker's app activity would be 'individualisation', was not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2002-04-26","evidenceIds":["e13","e14","e15","e16"],"note":"Collective agreement no. 81 was concluded on 26 April 2002 and names no start date. Under art. 16, 6° of the Act of 5 December 1968 an agreement states a start date only if it does not start on the day it is concluded, so it applies from 26 April 2002. The royal decree making it generally binding was published on 29 June 2002; under art. 32 of the Act it takes effect from the same day. The start is derived from these texts; the agreement itself does not print it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89

- inputSha256: `b2cad5088051661c337334834eb77a7a4d3fdc18a1fecb95307c30e3afdd1c1c`
- dependencyDigests: `{}`
- passages: nar-cao-81-binding-royal-decree-2002/p-ddce91405a04f155eb26473a (context), nar-cao-81-binding-royal-decree-2002/p-b4896a59299c131116f7665c (cited), nar-cao-81-binding-royal-decree-2002/p-aff830256e4db33de90b4a7c (cited), nar-cao-81-binding-royal-decree-2002/p-d34f2cde0bb3b638bbe795f7 (cited), nar-cao-81-binding-royal-decree-2002/p-c76146d76baeac716b7404ce (cited), nar-cao-81-binding-royal-decree-2002/p-f2f73cbd40137e34195d4746 (context), nar-cao-81-online-communication-monitoring/p-9a55abb56d65b8cfcb94d41e (context), nar-cao-81-online-communication-monitoring/p-e40040d827cef9b4ca8364b5 (cited), nar-cao-81-online-communication-monitoring/p-83a474610ee89b321161e963 (cited), nar-cao-81-online-communication-monitoring/p-16f33acd6d414c9805057217 (context), nar-cao-81-binding-royal-decree-2002/p-c3197c97e6e3a82af1be81cf (context), nar-cao-81-binding-royal-decree-2002/p-1e1e85717a13edb40a568a3c (cited), nar-cao-81-binding-royal-decree-2002/p-1f9af2582c7d995199eb4e31 (context), nar-cao-81-binding-royal-decree-2002/p-3f084c844621fc5bc1dea868 (cited), nar-cao-81-binding-royal-decree-2002/p-19867b7d234e0f0863d699f9 (cited), nar-cao-81-binding-royal-decree-2002/p-837549a839dd17c7e5e43f53 (context), nar-cao-81-online-communication-monitoring/p-147889fb90c5d5428425572d (context), nar-cao-81-online-communication-monitoring/p-0057849e9aad3b579e78df22 (cited), nar-cao-81-binding-royal-decree-2002/p-79d620853941f695259f7584 (context), nar-cao-81-binding-royal-decree-2002/p-4fffed4202fc607fe4ab5efc (context), nar-cao-81-binding-royal-decree-2002/p-4f11c1751a1a9db6047fb8c1 (cited), nar-cao-81-binding-royal-decree-2002/p-762fd2486480b5d596ae4fe3 (context), collective-agreements-act-1968/p-70eb1d9c62e2200d41a2baf9 (context), collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (cited), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), nar-cao-81-binding-royal-decree-2002/p-e502120f24cf2a0a2b96c9e0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89","kind":"definition","title":"NLC collective agreement no. 81 (monitoring of online communication data), arts. 1-3: it governs the purposes, proportionality and transparency of employer control of workers' electronic online communication data, whatever the medium, and the rules for attributing them to a worker; rules on access to and use of the tools remain the employer's prerogative","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-b4896a59299c131116f7665c","quote":"te bepalen voor welke doeleinden en onder welke proportionaliteits- en transparantievoorwaarden een controle op de elektronische on-linecommunicatiegegevens kan worden ge"},{"id":"e2","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-aff830256e4db33de90b4a7c","quote":"Deze collectieve arbeidsovereenkomst heeft geen betrekking op de regels voor de toegang tot en/of het gebruik van de elektronische on-linecommunicatiemiddelen van de onderneming, welke regels het prerogatief van de werkgever zijn."},{"id":"e3","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-d34f2cde0bb3b638bbe795f7","quote":"ongeacht de drager via welke een en ander door een werknemer wordt overgebracht of ontvangen in het kader van de dienstbetrekking."},{"id":"e4","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-c76146d76baeac716b7404ce","quote":"de werknemers erkennen het beginsel volgens hetwelk de werkgever het recht heeft controle uit te oefenen op het werkinstrument en op het gebruik dat de werknemer ervan maakt in het kader van de uitvoering van zijn contractuele verplichtingen, ook wanneer dit gebruik binnen de persoonlijke levenssfeer valt"},{"id":"e5","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-c76146d76baeac716b7404ce","quote":"de werkgevers eerbiedigen het recht van de werknemers op bescherming van hun persoonlijke levenssfeer in het kader van de dienstbetrekking"},{"id":"e6","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-b4896a59299c131116f7665c","quote":"Zij doet geen afbreuk aan gunstiger bepalingen op het niveau van de paritaire comit"},{"id":"e7","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-e40040d827cef9b4ca8364b5","quote":"De vaststelling van deze regels behoort tot de prerogatieven van de werkgever."},{"id":"e8","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-e40040d827cef9b4ca8364b5","quote":"Ten slotte blijven de beginselen van de artikelen 16, 17 en 18 van de wet van 3 juli 1978 betreffende de arbeids-"},{"id":"e9","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-83a474610ee89b321161e963","quote":"Deze basisnormen kunnen op sector- en/of ondernemingsniveau worden verduidelijkt, aangevuld en/of aange-"},{"id":"e10","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-1e1e85717a13edb40a568a3c","quote":"De overeenkomst heeft geen betrekking op en doet dus evenmin afbreuk aan de in de onderneming bestaande regels en praktijken wat de uitoefening van de vakbondsactiviteiten betreft."},{"id":"e11","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-19867b7d234e0f0863d699f9","quote":"Hierdoor kan de werkgever controle uitoefenen op elektronische communicatiegegevens die de werknemer verstuurt of ontvangt via het netwerk van de onderneming."},{"id":"e12","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-0057849e9aad3b579e78df22","quote":"Deze overeenkomst is gesloten voor onbepaalde tijd."},{"id":"e13","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-3f084c844621fc5bc1dea868","quote":"Algemeen verbindend wordt verklaard de als bijlage opgenomen collectieve arbeidsovereenkomst nr. 81 gesloten op 26 april 2002 in de Nationale Arbeidsraad"},{"id":"e14","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-4f11c1751a1a9db6047fb8c1","quote":"Deze overeenkomst is gesloten voor onbepaalde tijd."},{"id":"e15","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-4f11c1751a1a9db6047fb8c1","quote":"met inachtneming van een opzeggingstermijn van zes maanden."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"nar-cao-81-online-communication-monitoring","passageId":"p-0057849e9aad3b579e78df22","quote":"Gedaan te Brussel, op zesentwintig april tweeduizend en twee."},{"id":"e19","sourceId":"nar-cao-81-binding-royal-decree-2002","passageId":"p-e502120f24cf2a0a2b96c9e0","quote":"Inhoudstafel van 29 juni 2002"}],"actor":{"text":"Employer that controls electronic online communication data of its workers, and the workers concerned.","evidenceIds":["e1","e11"]},"action":{"text":"Applies the agreement's purpose, proportionality and transparency conditions when installing control of electronic online communication data, which covers such data sent or received by a worker in the employment whatever the medium; workers accept the employer's right to control the work tool and its use, and the employer respects workers' privacy in the employment.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"Rules on access to and use of the company's online communication tools are outside the agreement and remain the employer's prerogative; existing information or consultation practices and union-activity rules are unaffected.","evidenceIds":["e2","e7","e10"]},{"text":"More favourable provisions at joint-committee or company level are unaffected, and the base rules may be clarified, supplemented or adapted at sector or company level.","evidenceIds":["e6","e9"]},{"text":"According to the report, the duties of employer and worker in arts. 16, 17 and 18 of the Employment Contracts Act of 3 July 1978 continue to apply.","evidenceIds":["e8"]}],"timing":[{"text":"Collective agreement no. 81 of 26 April 2002 was declared generally binding by royal decree of 12 June 2002; it is concluded for an indefinite period and can be revised or terminated with six months' notice (art. 18).","evidenceIds":["e13","e14","e15"]},{"text":"The NLC text records the same indefinite duration.","evidenceIds":["e12"]}],"limitations":["Research packages rq-b17a055f5c70858e3fff34b65322a478, rq-3896bfdfbbc937a30c1a9585817d76bc and rq-1998562fffe28d015bc9a30d26695f14. Arts. 1-3 and art. 1 of the royal decree (passages p-b4896a59299c131116f7665c, p-aff830256e4db33de90b4a7c, p-d34f2cde0bb3b638bbe795f7, p-c76146d76baeac716b7404ce, p-3f084c844621fc5bc1dea868) are outside the packages and cited for scope; the report passages are explanatory.","Source: royal decree of 12 June 2002 making National Labour Council collective agreement no. 81 of 26 April 2002 generally binding, Justel text as archived (nar-cao-81-binding-royal-decree-2002; Official Gazette of 29 June 2002 per the page header), and the Council's own Dutch text with its report (nar-cao-81-online-communication-monitoring). The passages have no version ID; amendments after 2002 and force on the research date (8 December 2026) were not verified.","The agreement builds on the law of 8 December 1992 on privacy and on art. 109ter D of the law of 21 March 1991 on secrecy of telecommunications. Art. 280 of the law of 30 July 2018 (archived as privacy-act-2018) repealed the 1992 law, and its art. 253 says that existing laws, royal decrees and any other regulation referring to it are deemed to refer to the 2018 law or, where applicable, the GDPR. Art. 155, 3° of the electronic communications act of 13 June 2005 (archived as electronic-communications-act-2005) repealed arts. 105bis to 109terF of the 1991 law; art. 124 of the 2005 act now forbids intentionally taking note of electronically sent information without the consent of all persons concerned. Whether art. 253 covers a collective agreement, and which current provisions correspond to those the agreement names, was not worked out.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them, and the NLC text is quoted line by line because the PDF extraction breaks lines.","For Flie: the agreement concerns the employer's control of electronic online communication data (e-mail, internet and similar) that workers send or receive in their employment. Whether usage or audit data generated by workers in Flie fall within that notion, and whether an office feature that shows an individual worker's app activity would be 'individualisation', was not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2002-04-26","evidenceIds":["e16","e17","e18","e19"],"note":"Collective agreement no. 81 was concluded on 26 April 2002 and names no start date. Under art. 16, 6° of the Act of 5 December 1968 an agreement states a start date only if it does not start on the day it is concluded, so it applies from 26 April 2002. The royal decree making it generally binding was published on 29 June 2002; under art. 32 of the Act it takes effect from the same day. The start is derived from these texts; the agreement itself does not print it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-94e7144e-621f-4435-9685-b63fd5a5b392

- inputSha256: `5c5457e595edccb90e644bd7f85b910a887dbce08477394d112118bffa57635d`
- dependencyDigests: `{}`
- passages: nar-cao-98bis-binding-royal-decree/p-c645a61b5706043d231463a8 (context), nar-cao-98bis-binding-royal-decree/p-931175570bd6c4dd2ebc1dda (cited), nar-cao-98bis-binding-royal-decree/p-0f5f516315c3c3dbf240a331 (cited), nar-cao-98bis-binding-royal-decree/p-a223af9fdb541f796edc7bd8 (context), nar-cao-98bis-binding-royal-decree/p-0325a09598a7521f177c334c (context), nar-cao-98bis-binding-royal-decree/p-8f064015c3def3e5ce308fdd (cited), nar-cao-98bis-binding-royal-decree/p-76449a3798067eaa40976d30 (context), nar-cao-98bis-binding-royal-decree/p-43b41a0812ed56aa7fc19e24 (cited), nar-cao-98bis-binding-royal-decree/p-cfff90b2af1812ffddc76f8f (context), nar-cao-98-eco-cheques-coordinated/p-d25e2e943f07592df04ef24c (context), nar-cao-98-eco-cheques-coordinated/p-639bf1442b17d71fe1f5834f (cited), nar-cao-98-eco-cheques-coordinated/p-aca41d850a24ab74d1ce55da (context), rsz-royal-decree-1969/p-baae330effe622dcc1d59cd0 (context), rsz-royal-decree-1969/p-2a2eaf8e54e41145fe7ae473 (cited), rsz-royal-decree-1969/p-07b3d2990cf0800dbe7b6f71 (cited), nar-cao-98bis-binding-royal-decree/p-0bf548b4b8466329d4433128 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), rsz-royal-decree-1969/p-24bfc322aa12f17f5075c825 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-94e7144e-621f-4435-9685-b63fd5a5b392","kind":"exception","title":"National CAO no. 98 art. 6bis (98bis, generally binding, from 1 January 2011): if the eco-cheques due for a reference period total less than EUR 10, the employer may either issue them or add that amount plus 50% to the pay","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-931175570bd6c4dd2ebc1dda","quote":"Tussen de hoofdstukken V en VI van dezelfde collectieve arbeidsovereenkomst wordt een hoofdstuk Vbis ingevoegd met een artikel 6bis."},{"id":"e2","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-0f5f516315c3c3dbf240a331","quote":"Art. 6bis. Wanneer voor de referteperiode waarvoor ecocheques worden toegekend, het totale bedrag van die ecocheques minder dan 10 EUR bedraagt, kan de werkgever naar keuze die ecocheques effectief afgeven of dat bedrag, verhoogd met 50 pct., toevoegen aan het loon."},{"id":"e3","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-8f064015c3def3e5ce308fdd","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010"},{"id":"e4","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-43b41a0812ed56aa7fc19e24","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e5","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-639bf1442b17d71fe1f5834f","quote":"minder dan 10 euro bedraagt, kan de werkgever naar keuze die ecocheques effectief afgeven of dat bedrag, ver-"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"De ecocheques kunnen geheel noch gedeeltelijk voor geld omgeruild worden;"},{"id":"e7","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-0bf548b4b8466329d4433128","quote":"Inhoudstafel van 8 april 2011"},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-07b3d2990cf0800dbe7b6f71","quote":"(1)<Ingevoegd bij KB 2009-04-14/40, art. 1, 143; Inwerkingtreding : 01-03-2009>"}],"actor":{"text":"The employer that grants eco-cheques.","evidenceIds":["e2","e3"]},"action":{"text":"May choose, when the total of the eco-cheques for the reference period is below EUR 10, to issue them or to add the amount, increased by 50%, to the pay.","evidenceIds":["e2","e5"]},"conditions":[{"text":"Only when the total amount of eco-cheques for the reference period for which they are granted is below EUR 10.","evidenceIds":["e2"]}],"exceptions":[{"text":"The option sits beside the rule of art. 19quater, § 2, 5°, of the RSZ royal decree that eco-cheques may not be exchanged for money, in whole or in part: the amount is added to the pay instead of being issued as eco-cheques (its treatment as pay is an inference, see limitations).","evidenceIds":["e2","e6"]}],"timing":[{"text":"Inserted as chapter Vbis by art. 4 of 98bis, in force 1 January 2011, made generally binding by royal decree of 24 March 2011; unchanged by later amendments (coordinated text).","evidenceIds":["e1","e3","e4","e5"]}],"quantities":[{"text":"Threshold: total below EUR 10 for the reference period; uplift: 50% of that amount.","evidenceIds":["e2"]}],"limitations":["Sources: nar-cao-98bis-binding-royal-decree (arts. 4 and 6 of 98bis, with art. 6bis), nar-cao-98-eco-cheques-coordinated (art. 6bis), rsz-royal-decree-1969 (art. 19quater). Read 9 December 2026.","That the amount added to pay is subject to social security contributions and tax like other pay is an inference (it no longer meets the art. 19quater conditions); not confirmed by a source read here. The 'reference period' is defined by the granting sector or company agreement, not by CAO 98.","For Flie: out of scope; payroll context only. Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e4","e7","e8","e9"],"note":"Art. 6 of agreement no. 98bis: in force 1 January 2011, including art. 4, which inserts art. 6bis. The royal decree making it generally binding was published on 8 April 2011 and takes effect from the same day (art. 32 of the Act of 5 December 1968). The rule in art. 19quater of the RSZ royal decree that eco-cheques may not be exchanged for money is older: Justel dates the inserted article 1 March 2009 and shows no later marker on that sentence."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e

- inputSha256: `05f7af85ec0263a874aae1b6717e81e9c17d93ab064a0ab05951b43855256d5e`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-05327ad65df6b7beca0dec82 (context), pc124-agency-work-binding-2015-10-26/p-6d469053bd19b9c942a87a5d (cited), pc124-agency-work-binding-2015-10-26/p-f22077f6985fe543f1326528 (context), nar-cao-108-temporary-work-coordinated/p-250f2dee20ae3823a1c11069 (cited), nar-cao-108-temporary-work-coordinated/p-3f42e6502d22a659f9a8bdda (cited), nar-cao-108-temporary-work-coordinated/p-b0b869de6fdacfd6e283e798 (cited), nar-cao-108-temporary-work-coordinated/p-32372adc565cf99577b97e49 (context), nar-cao-108-temporary-work-coordinated/p-e0a8e7dc3ebd6aace781b787 (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), nar-cao-108-temporary-work-coordinated/p-a8c3897d91738003654b3b5e (context), nar-cao-108-temporary-work-coordinated/p-0a3fe81f43e9b68c13499ae7 (cited), nar-cao-108-temporary-work-coordinated/p-9c46e56f355fb9393d9ec7d1 (context), temporary-work-act-1987/p-808c90888fb96b2b1e5b75f3 (context), temporary-work-act-1987/p-c29996c6903bb427b9276670 (cited), temporary-work-act-1987/p-bb07aad8446456c000b6324d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e","kind":"prohibition","title":"PC 124 agency work: no one-day contracts and 6-month cap for workload increase","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-6d469053bd19b9c942a87a5d","quote":"De arbeidsovereenkomst voor uitzendarbeid die wordt gesloten tussen een bouwbedrijf en het uitzendkantoor bouw kan geen prestaties omvatten voor slechts"},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-6d469053bd19b9c942a87a5d","quote":"In het kader van de tijdelijke vermeerdering van het werkvolume mag een uitzendkracht maximaal 6 maanden tewerkgesteld worden als uitzendkracht in dezelfde onderneming."},{"id":"e3","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-3f42e6502d22a659f9a8bdda","quote":"§ 1. Tussen het uitzendbureau en de uitzendkracht kan er geen dagcontract voor uitzendarbeid worden"},{"id":"e4","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-b0b869de6fdacfd6e283e798","quote":"§ 2. In geval van tijdelijke vermeerdering van werk mag de duur van de tewerkstelling van de uitzendkracht"},{"id":"e5","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-b0b869de6fdacfd6e283e798","quote":"in de bouwsector in hetzelfde bouwbedrijf geen zes maanden overschrijden."},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-250f2dee20ae3823a1c11069","quote":"Wanneer de uitzendarbeid betrekking heeft op ondernemingen die ressorteren onder het paritair comité nr. 124"},{"id":"e7","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e8","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e10","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Ze treedt in werking op dezelfde datum als de bepalingen tot wijziging van de wet van 24 juli 1987 betreffende"},{"id":"e11","sourceId":"temporary-work-act-1987","passageId":"p-c29996c6903bb427b9276670","quote":"(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>"}],"actor":{"text":"Construction undertakings and construction temporary work agencies (PC 124).","evidenceIds":["e1"]},"action":{"text":"The agency-work contract may not cover performances for only one day, and for a temporary workload increase an agency worker may work at most 6 months in the same undertaking.","evidenceIds":["e1","e2"]},"conditions":[{"text":"National agreement no. 108, art. 11, §§ 1 and 2, sets the same two limits for agency work in PC 124 undertakings: no daily contract between the agency and the agency worker, and for a temporary increase in work no more than six months in the same construction undertaking.","evidenceIds":["e3","e4","e5","e6"]}],"quantities":[{"text":"Maximum 6 months in the same undertaking (temporary workload increase).","evidenceIds":["e2"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","The archived text has encoding defects in 'één dag'; the quote stops before them. The commentary (non-normative) links this to Art. 11 of national CAO No. 108, which is now archived and says the same (see the follow-up of 2026-12-10).","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-10: the national agreement no. 108 is now archived and was read; a condition quotes art. 11, §§ 1 and 2, which contain both limits recorded here, so they also rest on the national agreement (lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d and lk-c6511ff1-f178-42db-a812-00269de912c9 quote the same paragraphs for the Temporary Work Act). The national agreement no. 108 is read in the NAR's coordinated text (nar-cao-108-temporary-work-coordinated: no. 108 of 16 July 2013 as amended by no. 108/2 of 24 July 2018; status CAO). Its own amendment no. 108/3 of 29 November 2022 (nar-cao-108-3-temporary-agency-work-2022, in force 1 January 2023) only replaces art. 34, § 1, 2° on successive daily contracts and does not touch the articles cited here. Whether no. 108 and its amendments were made generally binding by royal decree was not checked in the archive; the 'Commentaar' paragraphs of the NAR text are explanation, not operative provisions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e7","e8","e9","e10","e11"],"note":"Start date that art. 17 of the PC 124 agreement of 4 December 2014 sets for itself, before the day it was concluded. The royal decree of 26 October 2015 makes it generally binding only from 24 November 2014 at the earliest: under art. 32 of the Act of 5 December 1968 it cannot reach back more than one year before its publication on 24 November 2015. The quoted parts of national agreement no. 108 are older: its art. 43 ties its start to the amended Temporary Work Act, whose amendments Justel dates 1 September 2013, and the coordinated text shows no 2018 amendment on the parts quoted here. An earlier PC 124 agreement may have held similar rules before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d

- inputSha256: `f08f858436698498a142880c41f7458e33895036bd4f9ebcc1f6c1aff26a9414`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-c198da84ead0a28a907b5eee (context), pc124-agency-work-binding-2015-10-26/p-df0003c42b20e391a06576f5 (cited), pc124-agency-work-binding-2015-10-26/p-258fb3e61696574336d6bee5 (context), nar-cao-108-temporary-work-coordinated/p-964cc172b2276c6afe8b0083 (context), nar-cao-108-temporary-work-coordinated/p-f96d0b70f3bd9acd107471b3 (cited), nar-cao-108-temporary-work-coordinated/p-301c604c0e1bde1c7dae28e8 (context), nar-cao-108-temporary-work-coordinated/p-05b606ac8ea91f4445b79921 (context), nar-cao-108-temporary-work-coordinated/p-f74993c612f3d1b2b192d10e (cited), nar-cao-108-temporary-work-coordinated/p-894e9ac215f908f661112226 (context), nar-cao-108-temporary-work-coordinated/p-eb644c969871ccb5b7e2fd5b (cited), nar-cao-108-temporary-work-coordinated/p-a4b85b766fbb5c57039ba74c (context), nar-cao-108-temporary-work-coordinated/p-c51bd03dda9fa3a206d3888e (context), nar-cao-108-temporary-work-coordinated/p-0e83c399a4c001477383671a (cited), nar-cao-108-temporary-work-coordinated/p-34a8871027cb8423c8de31ac (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), nar-cao-108-temporary-work-coordinated/p-a8c3897d91738003654b3b5e (context), nar-cao-108-temporary-work-coordinated/p-0a3fe81f43e9b68c13499ae7 (cited), nar-cao-108-temporary-work-coordinated/p-9c46e56f355fb9393d9ec7d1 (context), temporary-work-act-1987/p-808c90888fb96b2b1e5b75f3 (context), temporary-work-act-1987/p-c29996c6903bb427b9276670 (cited), temporary-work-act-1987/p-bb07aad8446456c000b6324d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d","kind":"obligation","title":"PC 124 agency work for inflow requires prior information and consultation","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-df0003c42b20e391a06576f5","quote":"kan de werkgever een beroep doen op uitzendarbeid indien hij de vakbondsafvaardiging heeft ge"},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-df0003c42b20e391a06576f5","quote":"Die informatieverstrekking en raadpleging hebben betrekking op de motivering om een beroep te doen op dat motief, op de betrokken werkpost(en) en op de betrokken functie(s) die duidelijk moeten worden beschreven."},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-df0003c42b20e391a06576f5","quote":"Onverminderd is de werkgever ertoe gehouden om aan de syndicale afvaardiging de informatie te bezorgen vermeld in artikelen 22 en 26 van collectieve arbeidsovereenkomst nr. 108"},{"id":"e4","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f96d0b70f3bd9acd107471b3","quote":"De gebruiker moet de vakbondsafvaardiging informeren en raadplegen vooraleer een beroep wordt gedaan op"},{"id":"e5","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f74993c612f3d1b2b192d10e","quote":"§ 1. De gebruiker zal de ondernemingsraad of, bij ontstentenis ervan, de vakbondsafvaardiging om de zes"},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f74993c612f3d1b2b192d10e","quote":"maanden een globale informatie bezorgen, uitgesplitst per motief, over het aantal uitzendkrachten en hun"},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-eb644c969871ccb5b7e2fd5b","quote":"§ 1. Per werkpost zijn niet meer dan drie pogingen voor maximaal zes maanden per uitzendkracht toegestaan"},{"id":"e8","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-eb644c969871ccb5b7e2fd5b","quote":"binnen een periode die in totaal niet langer mag zijn dan negen maanden."},{"id":"e9","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0e83c399a4c001477383671a","quote":"De vakbondsafvaardiging wordt ge"},{"id":"e10","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f96d0b70f3bd9acd107471b3","quote":"2. Dit artikel organiseert een voorafgaande informatieverstrekking en raadpleging, en geen voorafgaande in-"},{"id":"e11","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e12","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e14","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Ze treedt in werking op dezelfde datum als de bepalingen tot wijziging van de wet van 24 juli 1987 betreffende"},{"id":"e15","sourceId":"temporary-work-act-1987","passageId":"p-c29996c6903bb427b9276670","quote":"(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>"}],"actor":{"text":"PC 124 employer using agency work to fill a vacant post with a view to permanent hiring (inflow).","evidenceIds":["e1"]},"action":{"text":"Must inform and consult the union delegation before invoking the inflow motive, and also provide the information required by Arts. 22 and 26 of national CAO No. 108.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The information and consultation cover the reasons for invoking the motive and the workstation(s) and function(s) concerned, clearly described.","evidenceIds":["e2"]},{"text":"The information required by arts. 22 and 26 of national agreement no. 108: every six months, global information per motive on the number of agency workers and their work, given to the works council or, without one, the union delegation (art. 22, § 1); and information to the union delegation on compliance with the inflow limits of art. 26, § 1 (at most three attempts per workstation, at most six months per agency worker, within at most nine months in total) (art. 26, § 4).","evidenceIds":["e5","e6","e7","e8","e9"]},{"text":"Art. 25 of national agreement no. 108 itself requires the user to inform and consult the union delegation before invoking the inflow motive, on the same subjects; its commentary says this is prior information and consultation, not prior consent.","evidenceIds":["e4","e10"]}],"timing":[{"text":"Before agency work is used on the inflow motive.","evidenceIds":["e1"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","The archived text has an encoding defect in the word 'geïnformeerd'; quote truncated accordingly. National CAO No. 108: see the follow-up of 2026-12-10.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-10: the national agreement no. 108 is now archived and was read; two conditions quote arts. 22, 25 and 26. The sector rule repeats art. 25 of no. 108 and refers to its arts. 22 and 26 for the further information. The inflow limits of art. 26, § 1 also bind PC 124 users; they were not separately recorded as a proposition. The national agreement no. 108 is read in the NAR's coordinated text (nar-cao-108-temporary-work-coordinated: no. 108 of 16 July 2013 as amended by no. 108/2 of 24 July 2018; status CAO). Its own amendment no. 108/3 of 29 November 2022 (nar-cao-108-3-temporary-agency-work-2022, in force 1 January 2023) only replaces art. 34, § 1, 2° on successive daily contracts and does not touch the articles cited here. Whether no. 108 and its amendments were made generally binding by royal decree was not checked in the archive; the 'Commentaar' paragraphs of the NAR text are explanation, not operative provisions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e11","e12","e13","e14","e15"],"note":"Start date that art. 17 of the PC 124 agreement of 4 December 2014 sets for itself, before the day it was concluded. The royal decree of 26 October 2015 makes it generally binding only from 24 November 2014 at the earliest: under art. 32 of the Act of 5 December 1968 it cannot reach back more than one year before its publication on 24 November 2015. The quoted parts of national agreement no. 108 are older: its art. 43 ties its start to the amended Temporary Work Act, whose amendments Justel dates 1 September 2013, and the coordinated text shows no 2018 amendment on the parts quoted here. An earlier PC 124 agreement may have held similar rules before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2e855129-66b8-459f-a097-dd8b58d67281

- inputSha256: `ceab19207d56a2c8672bb73868870736457d20184c878819c2e53d843ff6071c`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-15bd395b4ba12898092f47ff (context), pc124-agency-work-binding-2015-10-26/p-8fda164f08f57466303ad630 (cited), pc124-agency-work-binding-2015-10-26/p-c198da84ead0a28a907b5eee (context), nar-cao-108-temporary-work-coordinated/p-eddb797ce9a752b9b496feeb (context), nar-cao-108-temporary-work-coordinated/p-381bc7d030a8c47e3746ed9c (cited), nar-cao-108-temporary-work-coordinated/p-a28af2f0aa0f02a143b2ef44 (context), nar-cao-108-temporary-work-coordinated/p-e0a8e7dc3ebd6aace781b787 (context), nar-cao-108-temporary-work-coordinated/p-250f2dee20ae3823a1c11069 (cited), nar-cao-108-temporary-work-coordinated/p-3f42e6502d22a659f9a8bdda (context), nar-cao-108-temporary-work-coordinated/p-b0b869de6fdacfd6e283e798 (context), nar-cao-108-temporary-work-coordinated/p-32372adc565cf99577b97e49 (cited), nar-cao-108-temporary-work-coordinated/p-ead71f56e1520e0997933cdd (cited), nar-cao-108-temporary-work-coordinated/p-d4d92bb925ae3108b47eac70 (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), nar-cao-108-temporary-work-coordinated/p-a8c3897d91738003654b3b5e (context), nar-cao-108-temporary-work-coordinated/p-0a3fe81f43e9b68c13499ae7 (cited), nar-cao-108-temporary-work-coordinated/p-9c46e56f355fb9393d9ec7d1 (context), temporary-work-act-1987/p-808c90888fb96b2b1e5b75f3 (context), temporary-work-act-1987/p-c29996c6903bb427b9276670 (cited), temporary-work-act-1987/p-bb07aad8446456c000b6324d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2e855129-66b8-459f-a097-dd8b58d67281","kind":"obligation","title":"PC 124 agency work for temporary workload increase needs union delegation consent","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8fda164f08f57466303ad630","quote":"Bij tijdelijke vermeerdering van het werkvolume, kan de werkgever een beroep doen op uitzendarbeid indien hij daaromtrent de toestemming heeft van de meerderheid van de syndicale afvaardiging van de onderneming."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8fda164f08f57466303ad630","quote":"Bij ontstentenis van een syndicale afvaardiging, dient het uitzendkantoor aan het sociaal fonds van de uitzendarbeid te melden dat er een beroep wordt gedaan op uitzendarbeid."},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8fda164f08f57466303ad630","quote":"De toestemming van de syndicale afvaardiging heeft betrekking zowel op het aantal betrokken werknemers als op de periode gedurende welke de uitzendarbeid zal worden uitgeoefend"},{"id":"e4","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-381bc7d030a8c47e3746ed9c","quote":"§ 1. Bij tijdelijke vermeerdering van werk is uitzendarbeid toegelaten met de voorafgaande instemming van de"},{"id":"e5","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-381bc7d030a8c47e3746ed9c","quote":"bij artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengen."},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-250f2dee20ae3823a1c11069","quote":"Wanneer de uitzendarbeid betrekking heeft op ondernemingen die ressorteren onder het paritair comité nr. 124"},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-32372adc565cf99577b97e49","quote":"is de gebruiker die ressorteert onder het paritair comité nr. 124 voor het bouwbedrijf vrijgesteld van de"},{"id":"e8","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-32372adc565cf99577b97e49","quote":"de RSZ werd medegedeeld als onderaannemer, overeenkomstig de bepalingen van artikel 30 bis, §§ 7 tot"},{"id":"e9","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-ead71f56e1520e0997933cdd","quote":"vakbondsafvaardiging, moet het Fonds voor bestaanszekerheid voor de uitzendkrachten binnen dezelfde"},{"id":"e10","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-ead71f56e1520e0997933cdd","quote":"termijn een kopie van de mededeling, ontvangen van het uitzendbureau, bezorgen aan het Provinciaal"},{"id":"e11","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e12","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e14","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Ze treedt in werking op dezelfde datum als de bepalingen tot wijziging van de wet van 24 juli 1987 betreffende"},{"id":"e15","sourceId":"temporary-work-act-1987","passageId":"p-c29996c6903bb427b9276670","quote":"(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>"}],"actor":{"text":"PC 124 employer using agency work for a temporary increase in workload.","evidenceIds":["e1"]},"action":{"text":"Must have the consent of the majority of the union delegation, covering both the number of workers and the period of agency work.","evidenceIds":["e1","e3"]},"conditions":[{"text":"National agreement no. 108, art. 10, § 1: agency work for a temporary increase in work needs the prior consent of the union delegation, and the user must inform the official referred to in art. 4, § 2 within three working days of receiving it. Art. 11, § 3 exempts a PC 124 user from informing that official (not from obtaining the consent) where the construction agency was notified to RSZ as a subcontractor under art. 30bis, §§ 7 to 9 of the Act of 27 June 1969.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"National agreement no. 108, art. 11, § 4: in a PC 124 undertaking without a union delegation, the Fund for agency workers must send a copy of the agency's notification to the Provincial Construction Platform within the same period.","evidenceIds":["e6","e9","e10"]}],"exceptions":[{"text":"Without a union delegation, the temporary work agency must notify the social fund for agency work that agency work is used.","evidenceIds":["e2"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","Art. 9 (normal functions and work rules) and Art. 10-11 limits also apply to this case; national CAO No. 108 procedure: see the follow-up of 2026-12-10.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-10: the national agreement no. 108 is now archived and was read; two conditions quote arts. 10, § 1 and 11, §§ 3 and 4. They match the sector rule (prior consent of the union delegation, notification through the Fund without one) and add the information duty towards the official and its PC 124 exemption. Art. 10, § 2 of no. 108 (without a delegation: at most six months, extendable, through the art. 8 procedure) is general; for PC 124, art. 11, § 2 caps the assignment at six months in the same construction undertaking (lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e). The Temporary Work Act of 24 July 1987 is archived (temporary-work-act-1987); its art. 23 and the PC 124 agreement are discussed in lk-c6511ff1-f178-42db-a812-00269de912c9. The national agreement no. 108 is read in the NAR's coordinated text (nar-cao-108-temporary-work-coordinated: no. 108 of 16 July 2013 as amended by no. 108/2 of 24 July 2018; status CAO). Its own amendment no. 108/3 of 29 November 2022 (nar-cao-108-3-temporary-agency-work-2022, in force 1 January 2023) only replaces art. 34, § 1, 2° on successive daily contracts and does not touch the articles cited here. Whether no. 108 and its amendments were made generally binding by royal decree was not checked in the archive; the 'Commentaar' paragraphs of the NAR text are explanation, not operative provisions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e11","e12","e13","e14","e15"],"note":"Start date that art. 17 of the PC 124 agreement of 4 December 2014 sets for itself, before the day it was concluded. The royal decree of 26 October 2015 makes it generally binding only from 24 November 2014 at the earliest: under art. 32 of the Act of 5 December 1968 it cannot reach back more than one year before its publication on 24 November 2015. The quoted parts of national agreement no. 108 are older: its art. 43 ties its start to the amended Temporary Work Act, whose amendments Justel dates 1 September 2013, and the coordinated text shows no 2018 amendment on the parts quoted here. An earlier PC 124 agreement may have held similar rules before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### nar-cao-68-binding-royal-decree-1998 p-a6b88e1ce70bfeefe8ad41bd (cited by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1, lk-b5cc2297-8db3-40ef-b790-d1416d7de616)

```text
Art. 8. In principe mag de camerabewaking geen inmenging in de persoonlijke levenssfeer van de werknemer tot gevolg hebben.
Als de camerabewaking wel een inmenging in de persoonlijke levenssfeer van de werknemer tot gevolg heeft, moet de inmenging tot een minimum beperkt worden. Met het oog hierop moet de procedure bepaald in de artikelen 10 t.e.m. 11 nageleefd worden.
Onderafdeling 2. - Procedurevoorwaarden
3. Informatie
```

### nar-cao-68-binding-royal-decree-1998 p-e199a659cb6c3b67cf764de5 (cited by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1, lk-b5cc2297-8db3-40ef-b790-d1416d7de616)

```text
Art. 9. § 1.Voorafgaandelijk en bij het opstarten van de camerabewaking moet de werkgever de ondernemingsraad over alle aspecten van de camerabewaking informatie verschaffen, zoals bepaald in § 4 en overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 9 van 9 maart 1972 houdende ordening van de in de Nationale Arbeidsraad gesloten nationale akkoorden en collectieve arbeidsovereenkomsten betreffende de ondernemingsraden.
Bij ontstentenis van een ondernemingsraad wordt deze informatie verschaft aan het comité voor preventie en bescherming op het werk of, bij ontstentenis daarvan, aan de vakbondsafvaardiging van de onderneming of, bij ontstentenis daarvan, aan de werknemers.
```

### nar-cao-68-binding-royal-decree-1998 p-39f85eb7cf1a3cb37530764e (cited by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1)

```text
§ 2. Wanneer de camerabewaking de controle van de arbeidsprestaties tot doel heeft, en meer bepaald de meting en de controle met het oog op het bepalen van het loon of implicaties heeft ten aanzien van de rechten en verplichtingen van het toezichthoudend personeel, verschaft de werkgever deze informatie in het kader van de procedure bepaald bij artikel 11 en verder van de wet van 8 april 1965 betreffende de arbeidsreglementen.
```

### nar-cao-68-camera-surveillance p-e3a407b7f26357dedbe71dbe (context by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1, lk-b5cc2297-8db3-40ef-b790-d1416d7de616)

```text
Artikel 9
```

### nar-cao-68-camera-surveillance p-2e08c593d02d57f45d815c49 (cited by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1)

```text
§ 1. Voorafgaandelijk en bij het opstarten van de camerabewaking moet de werkgever de ondernemings-
raad over alle aspecten van de camerabewaking informatie verschaffen, zoals bepaald in § 4 en over-
eenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 9 van 9 maart 1972 houdende
ordening van de in de Nationale Arbeidsraad gesloten nationale akkoorden en collectieve arbeidsover-
eenkomsten betreffende de ondernemingsraden.
c.a.o. 68/6. 16.6.1998
Bij ontstentenis van een ondernemingsraad wordt deze informatie verschaft aan het comité voor pre-
ventie en bescherming op het werk of, bij ontstentenis daarvan, aan de vakbondsafvaardiging van de
onderneming of, bij ontstentenis daarvan, aan de werknemers.
```

### nar-cao-68-camera-surveillance p-31429841d49c91bbf249d713 (context by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1)

```text
§ 2. Wanneer de camerabewaking de controle van de arbeidsprestaties tot doel heeft, en meer bepaald de
meting en de controle met het oog op het bepalen van het loon of implicaties heeft ten aanzien van de
rechten en verplichtingen van het toezichthoudend personeel, verschaft de werkgever deze informatie
in het kader van de procedure bepaald bij artikel 11 en verder van de wet van 8 april 1965 betreffende
de arbeidsreglementen.
```

### nar-cao-68-camera-surveillance p-a67d90916909908d9d240e0d (cited by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1)

```text
§ 3. Bij het opstarten van de camerabewaking moet de werkgever de betrokken werknemers informatie
verschaffen over alle aspecten van de camerabewaking, zoals bepaald in § 4.
```

### nar-cao-68-camera-surveillance p-97f79dd0a2376f305cb10864 (cited by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1)

```text
§ 4. De informatie die krachtens dit artikel moet verschaft worden, heeft betrekking op minstens de vol-
gende aspecten van de camerabewaking :
- het nagestreefde doeleinde ;
- het feit of de beeldgegevens al dan niet bewaard worden ;
- het aantal en de plaatsing van de camera(‟s) ;
- de betrokken periode of perioden gedurende dewelke de camera(„s) functioneert (functioneren).
Commentaar
De bij dit artikel bedoelde informering heeft tot doel om de transparantie met betrekking tot de camerabe-
waking te vergroten en een dialoog mogelijk te maken en zodoende de invoering ervan in een klimaat van
vertrouwen te laten plaats hebben.
In het in § 2 bedoelde specifieke geval van meting en controle met het oog op het bepalen van het loon of
van implicaties ten aanzien van de rechten en verplichtingen van het toezichthoudend personeel, gelden
krachtens de wet van 8 april 1965 betreffende de arbeidsreglementen specifieke regels. De werknemer kan
meer bepaald op elk ogenblik en zonder tussenpersoon - onverminderd het recht op bijstand van zijn vak-
bondsafgevaardigde - inzage nemen van het arbeidsreglement en de wijzigingen eraan. De werkgever geeft
hem hier bovendien een afschrift van.
4. Consultatie
```

### nar-cao-68-binding-royal-decree-1998 p-56f296b6bbf50a2c47cfb9df (cited by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1)

```text
§ 3. Bij het opstarten van de camerabewaking moet de werkgever de betrokken werknemers informatie verschaffen over alle aspecten van de camerabewaking, zoals bepaald in § 4.
```

### nar-cao-68-binding-royal-decree-1998 p-902950b8e432b48666947111 (cited by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11)

```text
§ 4. De informatie die krachtens dit artikel moet verschaft worden, heeft betrekking op minstens de volgende aspecten van de camerabewaking :
- het nagestreefde doeleinde;
- het feit of de beeldgegevens al dan niet bewaard worden;
- het aantal en de plaatsing van de camera('s);
- de betrokken periode of perioden gedurende dewelke de camera(`s) functioneert (functioneren).
Commentaar
De bij dit artikel bedoelde informering heeft tot doel om de transparantie met betrekking tot de camerabewaking te vergroten en een dialoog mogelijk te maken en zodoende de invoering ervan in een klimaat van vertrouwen te laten plaats hebben.
In het in § 2 bedoelde specifieke geval van meting en controle met het oog op het bepalen van het loon of van implicaties ten aanzien van de rechten en verplichtingen van het toezichthoudend personeel, gelden krachtens de wet van 8 april 1965 betreffende de arbeidsreglementen specifieke regels. De werknemer kan meer bepaald op elk ogenblik en zonder tussenpersoon - onverminderd het recht op bijstand van zijn vakbondsafgevaardigde - inzage nemen van het arbeidsreglement en de wijzigingen eraan. De werkgever geeft hem hier bovendien een afschrift van.
4. Consultatie
```

### nar-cao-68-binding-royal-decree-1998 p-a4c765aa9a80d3aef8cc6e38 (cited by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11)

```text
Art. 10. § 1. Als naar aanleiding van de informatie bedoeld bij artikel 9 blijkt dat de camerabewaking implicaties voor de persoonlijke levenssfeer van één of meerdere werknemers kan hebben, wijdt de ondernemingsraad of, bij ontstentenis daarvan, het comité voor preventie en bescherming op het werk, een onderzoek aan de maatregelen die dienen genomen te worden om de inmenging in de persoonlijke levenssfeer tot een minimum te beperken zoals voorgeschreven in artikel 8.
```

### nar-cao-68-camera-surveillance p-1368a30838b1ef61987a445f (context by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11)

```text
Artikel 10
```

### nar-cao-68-binding-royal-decree-1998 p-31eac5397b0fc4067c503a82 (context by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1, lk-26483e4d-0bd4-4e10-a242-5756205c0238, lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4, lk-6c71177c-8925-4af7-bda0-6519cc0db700, lk-b5cc2297-8db3-40ef-b790-d1416d7de616, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11)

```text
MINISTERIE VAN TEWERKSTELLING en ARBEID
20 SEPTEMBER 1998. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 68 van 16 juni 1998 gesloten in de Nationale Arbeidsraad, betreffende de bescherming van de persoonlijke levenssfeer van de werknemers ten opzichte van de camerabewaking op de arbeidsplaats (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkoms-ten en de paritaire comités, inzonderheid op de artikelen 18 en 28;
Gelet op de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van de persoonsgegevens;
Gelet op de richtlijn 95/46/EG van 24 oktober 1995 van het Europees parlement en de Raad betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrij verkeer van die gegevens;
Gelet op de gedragscode inzake de bescherming van de persoonsgegevens van de werknemers aangenomen door de Raad van Bestuur van de IAO tijdens zijn 267ste zitting van november 1996;
Gelet op het verzoek van de Nationale Arbeidsraad;
Overwegende dat het noodzakelijk is, onverminderd de toepassing van de regels bedoeld in de voormelde wet van 8 december 1992, die betrekkingen hebben op camerabewaking, voor zover beelden met identificeerbare persoonsgegevens bewaard worden, een aantal specifieke waarborgen voor het gebruik van camerabewaking op de arbeidsplaats uit te werken;
Overwegende dat het eveneens noodzakelijk is de specifieke rol van de ondernemingsraad te benadrukken, zoals ook is gebeurd in de collectieve arbeidsovereenkomst nr. 39 van 13 december 1983 betreffende de voorlichting en het overleg inzake de sociale gevolgen van de invoering van nieuwe technologiëen; dat dit gebeurt, rekening houdend met de collectieve arbeidsovereenkomst nr. 9 van 9 maart 1972 houdende ordening van de in de Nationale Arbeidsraad gesloten nationale akkoorden en collectieve arbeidsovereenkomsten betreffende de ondernemingsraden;
Overwegende dat rekening moet gehouden worden met een aantal specifieke informatie- en consultatieprocedures inzake de wijziging van het arbeidsreglement, zoals bepaald in de wet van 8 april 1965 tot instelling van de arbeidsreglementen;
Op de voordracht van Onze Minister van Tewerkstelling en Arbeid,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-68-binding-royal-decree-1998 p-aac54a04598046209726d291 (cited by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1, lk-26483e4d-0bd4-4e10-a242-5756205c0238, lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4, lk-6c71177c-8925-4af7-bda0-6519cc0db700, lk-b5cc2297-8db3-40ef-b790-d1416d7de616, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 68 van 16 juni 1998, gesloten in de Nationale Arbeidsraad, betreffende de bescherming van de persoonlijke levenssfeer van de werknemers ten opzichte van de camerabewaking op de arbeidsplaats.
```

### nar-cao-68-binding-royal-decree-1998 p-45f80c78add78a1c55a4c5f8 (context by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1, lk-26483e4d-0bd4-4e10-a242-5756205c0238, lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4, lk-6c71177c-8925-4af7-bda0-6519cc0db700, lk-b5cc2297-8db3-40ef-b790-d1416d7de616, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11)

```text
Art. 2. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 20 september 1998.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
_______
Nota
(1) Verwijzingen naar het Belgisch Staatsblad :
Wet van 8 april 1965, Belgisch Staatsblad van 5 mei 1965.
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Wet van 8 december 1992, Belgisch Staatsblad van 18 maart 1993.
Koninklijk besluit van 12 september 1972, Belgisch Staatsblad van 25 november 1972.
Koninklijk besluit van 25 januari 1984, Belgisch Staatsblad van 8 februari 1984.
Richtlijn 95/46/CE, Publikatieblad van 23 november 1995.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 68 van 16 juni 1998 gesloten in de Nationale Arbeidsraad, betreffende de bescherming van de persoonlijke levenssfeer van de werknemers ten opzichte van de camerabewaking op de arbeidsplaats
Geregistreerd op 13 juli 1998 onder het nr. 48678/CO/300
HOOFDSTUK I. - Draagwijdte
```

### nar-cao-68-binding-royal-decree-1998 p-50f63c3d2d75aa830d973c33 (cited by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1, lk-26483e4d-0bd4-4e10-a242-5756205c0238, lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4, lk-6c71177c-8925-4af7-bda0-6519cc0db700, lk-b5cc2297-8db3-40ef-b790-d1416d7de616, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11)

```text
Art. 14. De werknemers kunnen op elk moment beroep doen op de bepalingen van de artikelen 10, 12 en 13 van de wet van 8 december 1992.
Zij hebben bij de uitoefening van deze rechten, recht op bijstand van hun vakbondsafgevaardigde.
HOOFDSTUK IV. - Slotbepalingen
```

### nar-cao-68-binding-royal-decree-1998 p-290442e3a81537f9bd75e0da (cited by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1, lk-26483e4d-0bd4-4e10-a242-5756205c0238, lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4, lk-6c71177c-8925-4af7-bda0-6519cc0db700, lk-b5cc2297-8db3-40ef-b790-d1416d7de616, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11)

```text
Art. 15. Deze overeenkomst is gesloten voor onbepaalde duur.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden.
De organisatie die het initiatief tot herziening of opzegging neemt, moet de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden er zich toe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 1998.
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### nar-cao-68-binding-royal-decree-1998 p-9672f24ca24cef99a7a281ae (context by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1, lk-26483e4d-0bd4-4e10-a242-5756205c0238, lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4, lk-6c71177c-8925-4af7-bda0-6519cc0db700, lk-b5cc2297-8db3-40ef-b790-d1416d7de616, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/1998/09/20/1998012677/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 2 oktober 1998
JUSTEL - Geconsolideerde wetgeving
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### collective-agreements-act-1968 p-70eb1d9c62e2200d41a2baf9 (context by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1, lk-26483e4d-0bd4-4e10-a242-5756205c0238, lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4, lk-6c71177c-8925-4af7-bda0-6519cc0db700, lk-b5cc2297-8db3-40ef-b790-d1416d7de616, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11, lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-3e26750c-3862-4998-a4df-0f468e39f90d, lk-8164fa99-86e9-4bcc-ad15-621143253fd6, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
Art. 15. De overeenkomst wordt gesloten voor bepaalde tijd, voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
Behoudens andersluidend beding in de overeenkomst kan elke partij de overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding opzeggen. Gedeeltelijke opzegging is alleen mogelijk indien de overeenkomst zulks uitdrukkelijk bepaalt.
Opzegging geschiedt, op straffe van nietigheid, schriftelijk.
```

### collective-agreements-act-1968 p-7e3db4a46db79635f21cedba (cited by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1, lk-26483e4d-0bd4-4e10-a242-5756205c0238, lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4, lk-6c71177c-8925-4af7-bda0-6519cc0db700, lk-b5cc2297-8db3-40ef-b790-d1416d7de616, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11, lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-3e26750c-3862-4998-a4df-0f468e39f90d, lk-8164fa99-86e9-4bcc-ad15-621143253fd6, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
Art. 16.In de overeenkomst moet het volgende voorkomen :
1. de benaming van de organisaties die de overeenkomst aangaan;
2. de benaming van het paritair orgaan, indien de overeenkomst in zulk orgaan wordt aangegaan;
3. de identiteit van de personen die de overeenkomst sluiten en, indien zij buiten een paritair orgaan wordt aangegaan, de hoedanigheid waarin die personen optreden en eventueel de functie die zij in hun organisatie bekleden;
4. de personen, de bedrijfstak of de ondernemingen en het gebied waarvoor de overeenkomst geldt, tenzij deze toepassing vindt op alle werkgevers en werknemers die ressorteren onder het paritair orgaan waarin de overeenkomst is gesloten;
5. de geldigheidsduur van de overeenkomst voor bepaalde tijd of de wijze en termijnen van opzegging van de overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding;
6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;
7. de datum waarop de overeenkomst wordt gesloten;
8. de handtekening van de personen die overeenkomstig artikel 14 tot ondertekenen bevoegd zijn of de in dit artikel bedoelde vermelding;
[1 9. het ondernemingsnummer of de ondernemingsnummers voor overeenkomsten gesloten voor een onderneming of voor een groep van ondernemingen;
de vestigingseenheidsnummers van de entiteiten waar de overeenkomst van toepassing is, in de gevallen dat de onderneming of de ondernemingen uit meerdere zelfstandige entiteiten bestaat.]1
[2 10. de datum en het registratienummer van de voorheen neergelegde collectieve arbeidsovereenkomst of collectieve arbeidsovereenkomsten die door de overeenkomst worden gewijzigd, verlengd of opgeheven.]2
----------
(1)<W 2010-04-28/01, art. 109, 023; Inwerkingtreding : 10-05-2010>
(2)<W 2012-03-29/01, art. 55, 025; Inwerkingtreding : 09-04-2012>
```

### collective-agreements-act-1968 p-0515610c7e946541a576bd85 (context by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1, lk-26483e4d-0bd4-4e10-a242-5756205c0238, lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4, lk-6c71177c-8925-4af7-bda0-6519cc0db700, lk-b5cc2297-8db3-40ef-b790-d1416d7de616, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11, lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-3e26750c-3862-4998-a4df-0f468e39f90d, lk-8164fa99-86e9-4bcc-ad15-621143253fd6, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
Art. 17. Organisaties en werkgevers die de overeenkomst niet hebben aangegaan, kunnen steeds tot de overeenkomst toetreden met instemming van alle partijen die ze hebben aangegaan, tenzij de overeenkomst er anders over beschikt.
Toetreding geschiedt, op straffe van nietigheid, schriftelijk.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1, lk-26483e4d-0bd4-4e10-a242-5756205c0238, lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4, lk-6c71177c-8925-4af7-bda0-6519cc0db700, lk-b5cc2297-8db3-40ef-b790-d1416d7de616, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11, lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-3e26750c-3862-4998-a4df-0f468e39f90d, lk-8164fa99-86e9-4bcc-ad15-621143253fd6, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89, lk-94e7144e-621f-4435-9685-b63fd5a5b392, lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e, lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1, lk-26483e4d-0bd4-4e10-a242-5756205c0238, lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4, lk-6c71177c-8925-4af7-bda0-6519cc0db700, lk-b5cc2297-8db3-40ef-b790-d1416d7de616, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11, lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-3e26750c-3862-4998-a4df-0f468e39f90d, lk-8164fa99-86e9-4bcc-ad15-621143253fd6, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89, lk-94e7144e-621f-4435-9685-b63fd5a5b392, lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e, lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1, lk-26483e4d-0bd4-4e10-a242-5756205c0238, lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4, lk-6c71177c-8925-4af7-bda0-6519cc0db700, lk-b5cc2297-8db3-40ef-b790-d1416d7de616, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11, lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-3e26750c-3862-4998-a4df-0f468e39f90d, lk-8164fa99-86e9-4bcc-ad15-621143253fd6, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89, lk-94e7144e-621f-4435-9685-b63fd5a5b392, lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e, lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### nar-cao-68-camera-surveillance p-9a1faa638abfa3610349e701 (context by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1, lk-26483e4d-0bd4-4e10-a242-5756205c0238, lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4, lk-6c71177c-8925-4af7-bda0-6519cc0db700, lk-b5cc2297-8db3-40ef-b790-d1416d7de616, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11)

```text
Artikel 14
De werknemers kunnen op elk moment beroep doen op de bepalingen van de artikelen 10, 12 en 13 van de wet
van 8 december 1992.
Zij hebben bij de uitoefening van deze rechten, recht op bijstand van hun vakbondsafgevaardigde.
HOOFDSTUK IV : SLOTBEPALINGEN
```

### nar-cao-68-camera-surveillance p-c42fb73db974039f0691e929 (cited by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1, lk-26483e4d-0bd4-4e10-a242-5756205c0238, lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4, lk-6c71177c-8925-4af7-bda0-6519cc0db700, lk-b5cc2297-8db3-40ef-b790-d1416d7de616, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11)

```text
Artikel 15
Deze overeenkomst is gesloten voor onbepaalde duur.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming
van een opzeggingstermijn van zes maanden.
De organisatie die het initiatief tot herziening of opzegging neemt, moet de redenen ervan aangeven en amende-
mentsvoorstellen indienen; de andere organisaties verbinden er zich toe deze binnen een maand na ontvangst
ervan in de Nationale Arbeidsraad te bespreken.
Gedaan te Brussel, op zestien juni negentienhonderd achtennegentig.
x x x
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritai-
re comités, vragen de in de Nationale Arbeidsraad vertegenwoordigde werkgevers- en werknemersorganisaties dat
deze overeenkomst bij koninklijk besluit algemeen verbindend wordt verklaard.
-----------------------
c.a.o. 68/8. 16.6.1998
```

### nar-cao-68-binding-royal-decree-1998 p-688ed51529c9f329a84313f3 (cited by lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1, lk-26483e4d-0bd4-4e10-a242-5756205c0238, lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4, lk-6c71177c-8925-4af7-bda0-6519cc0db700, lk-b5cc2297-8db3-40ef-b790-d1416d7de616, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11)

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
Inhoudstafel van 2 oktober 1998
Numac : 1998012677
1998012677
```

### nar-cao-68-binding-royal-decree-1998 p-dff2b67d66295bad017807ef (cited by lk-26483e4d-0bd4-4e10-a242-5756205c0238, lk-6c71177c-8925-4af7-bda0-6519cc0db700)

```text
§ 2. De werkgever dient het doeleinde van de camerabewaking duidelijk en expliciet te omschrijven.
Commentaar :
Deze collectieve arbeidsovereenkomst laat de mogelijkheid voor het gebruik van camera's voor opleidingsdoeleinden onverlet aangezien dit geen bewaking betreft.
Er moet bovendien opgemerkt worden dat bij geheime camerabewaking de bepalingen van het strafwetboek gelden en dat deze vorm van bewaking enkel in overeenstemming met de voorschriften van het wetboek van strafvordering kan ingevoerd worden.
Tenslotte beoogt artikel 4, § 1, 4° niet om de werknemer voortdurend in beeld te brengen.
```

### nar-cao-68-binding-royal-decree-1998 p-8c82c59b9cac0de71aefb133 (cited by lk-26483e4d-0bd4-4e10-a242-5756205c0238, lk-6c71177c-8925-4af7-bda0-6519cc0db700)

```text
Art. 5. De camerabewaking is voortdurend als de camera of camera's op permanente wijze functioneren.
De camerabewaking is tijdelijk als de camera of camera's hetzij tijdelijk hetzij vast geïnstalleerd zijn maar slechts gedurende één of meerdere perioden functioneren.
```

### nar-cao-68-binding-royal-decree-1998 p-c0364480ff1656ffb936254e (cited by lk-26483e4d-0bd4-4e10-a242-5756205c0238)

```text
Art. 6. § 1. Naar gelang het nagestreefde doeleinde is camerabewaking voortdurend of tijdelijk.
```

### nar-cao-68-binding-royal-decree-1998 p-312c82d6dc4f19243a144d1d (cited by lk-26483e4d-0bd4-4e10-a242-5756205c0238)

```text
§ 2. Camerabewaking mag voortdurend of tijdelijk zijn indien één van de volgende doeleinden nagestreefd wordt :
- de veiligheid en gezondheid;
- de bescherming van de goederen van de onderneming;
- de controle van het productieproces die enkel betrekking heeft op de machines.
```

### nar-cao-68-binding-royal-decree-1998 p-aff521d1c2e662ba20ed303e (cited by lk-26483e4d-0bd4-4e10-a242-5756205c0238, lk-b5cc2297-8db3-40ef-b790-d1416d7de616)

```text
§ 3. Camerabewaking mag enkel tijdelijk zijn als één van de volgende doeleinden nagestreefd wordt :
- de controle van het productieproces die betrekking heeft op de werknemers;
- de controle van de arbeid van de werknemer.
Commentaar :
Voortdurende camerabewaking is enkel toegelaten met het oog op de veiligheid en gezondheid, met het oog op de bescherming van de goederen van de onderneming en met het oog op de controle van het productieproces, die enkel betrekking heeft op de machines.
Dat wil zeggen dat voortdurende camerabewaking van de werknemer niet toegelaten is en voortdurende camerabewaking van machines enkel toegelaten is in de mate dat het niet de bedoeling is om de werknemer te viseren.
Onder dezelfde voorwaarden is tijdelijke camerabewaking met het oog op de veiligheid en gezondheid, met het oog op de bescherming van de goederen van de onderneming en met het oog op de controle van het productieproces, die enkel betrekking heeft op de machines, toegelaten.
2. Proportionaliteit
```

### nar-cao-68-binding-royal-decree-1998 p-a8f1310ee8e79f96d1e19a10 (cited by lk-26483e4d-0bd4-4e10-a242-5756205c0238, lk-b5cc2297-8db3-40ef-b790-d1416d7de616)

```text
Art. 7. De werkgever mag de camerabewaking niet aanwenden op een wijze die onverenigbaar is met het uitdrukkelijk omschreven doeleinde.
De camerabewaking dient, uitgaande van dit doeleinde, toereikend, ter zake dienend en niet overmatig te zijn.
```

### nar-cao-68-binding-royal-decree-1998 p-630710db24f62f8b29f32fdd (cited by lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11)

```text
Art. 11. De ondernemingsraad of, bij ontstentenis daarvan, het comité voor preventie en bescherming op het werk moet bovendien regelmatig de gehanteerde bewakingssystemen evalueren en voorstellen doen met het oog op herziening in functie van de technologische ontwikkelingen.
Afdeling II. - Specifieke toepassingsmodaliteiten
```

### nar-cao-68-binding-royal-decree-1998 p-cbd51fd51de9e9850aac2956 (cited by lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11)

```text
Art. 12. Onverminderd de bepalingen van afdeling I, dient camerabewaking met bewaring van de beeldgegevens bovendien te voldoen aan de artikelen 13 en 14.
```

### nar-cao-68-binding-royal-decree-1998 p-4e9ae1cfcd6028e415541539 (cited by lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4)

```text
Art. 13. § 1. De werkgever moet de verkregen beelden te goeder trouw en in overeenstemming met het eraan gegeven doeleinde verwerken.
```

### nar-cao-68-camera-surveillance p-cbf079d739a28ad7b90c9966 (cited by lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11)

```text
Artikel 11
De ondernemingsraad of, bij ontstentenis daarvan, het comité voor preventie en bescherming op het werk
moet bovendien regelmatig de gehanteerde bewakingssystemen evalueren en voorstellen doen met het oog
op herziening in functie van de technologische ontwikkelingen.
Afdeling II - Specifieke toepassingsmodaliteiten
```

### nar-cao-68-camera-surveillance p-b4c48c61cc9b39d025e12e7f (cited by lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4, lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11)

```text
Artikel 12
Onverminderd de bepalingen van afdeling I, dient camerabewaking met bewaring van de beeldgegevens boven-
dien te voldoen aan de artikelen 13 en 14.
```

### nar-cao-68-camera-surveillance p-bd0d70191941531769e066fd (context by lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4)

```text
Artikel 13
```

### nar-cao-68-binding-royal-decree-1998 p-162d40b56936133eaf07d3b2 (cited by lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4)

```text
§ 2. Indien de verkregen beelden gebruikt worden voor andere doeleinden dan deze waarvoor de camerabewaking ingevoerd werd, dan moet de werkgever ervoor zorgen dat dit gebruik verenigbaar is met het oorspronkelijke doeleinde en dat alle maatregelen genomen worden om, gelet op de context, interpretatiefouten te vermijden.
```

### nar-cao-68-camera-surveillance p-1d7344fbe0fa4b0b576c25e4 (cited by lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4)

```text
§ 1. De werkgever moet de verkregen beelden te goeder trouw en in overeenstemming met het eraan gegeven
doeleinde verwerken.
```

### nar-cao-68-camera-surveillance p-1f08bb4b9db2ca8cfd180f7f (cited by lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4)

```text
§ 2. Indien de verkregen beelden gebruikt worden voor andere doeleinden dan deze waarvoor de camerabewa-
king ingevoerd werd, dan moet de werkgever ervoor zorgen dat dit gebruik verenigbaar is met het oor-
spronkelijke doeleinde en dat alle maatregelen genomen worden om, gelet op de context, interpretatiefouten
te vermijden.
```

### nar-cao-68-binding-royal-decree-1998 p-5e4f74aed70f9648d39a63fd (context by lk-6c71177c-8925-4af7-bda0-6519cc0db700)

```text
Art. 3. Camerabewaking op de arbeidsplaats met of zonder bewaring van de beeldgegevens is enkel toegelaten voor zover voldaan is aan de voorwaarden zoals bepaald in de artikelen 4 tot en met 11.
Onderafdeling 1. - Finaliteits- en proportionaliteitsprincipe
1. Finaliteit
```

### nar-cao-68-binding-royal-decree-1998 p-102bdf1dc17fe68004e82955 (cited by lk-6c71177c-8925-4af7-bda0-6519cc0db700)

```text
Art. 4. § 1.Camerabewaking op de arbeidsplaats is enkel toegelaten voor het nastreven van één van de volgende doeleinden :
1° de veiligheid en gezondheid;
2° de bescherming van de goederen van de onderneming;
3° de controle van het productieproces.
De controle van het productieproces kan betrekking hebben op zowel de machines als op de werknemers.
Als de controle enkel betrekking heeft op de machines, beoogt zij de goede werking ervan na te gaan.
Als de controle betrekking heeft op de werknemers, betreft zij de evaluatie en verbetering van de werkorganisatie;
4° de controle van de arbeid van de werknemer conform artikel 9, § 2.
Het nastreven van dit doeleinde mag niet tot gevolg hebben dat beslissingen en beoordelingen door de werkgever enkel gebaseerd worden op gegevens die via camerabewaking verkregen werden.
```

### nar-cao-68-camera-surveillance p-f14f67be61148daa10c23e57 (context by lk-6c71177c-8925-4af7-bda0-6519cc0db700)

```text
Artikel 4
```

### nar-cao-68-camera-surveillance p-3d03531952417ff630340957 (cited by lk-6c71177c-8925-4af7-bda0-6519cc0db700)

```text
§ 1. Camerabewaking op de arbeidsplaats is enkel toegelaten voor het nastreven van één van de volgende
doeleinden :
1° de veiligheid en gezondheid;
c.a.o. 68/4. 16.6.1998
2° de bescherming van de goederen van de onderneming;
3° de controle van het productieproces.
De controle van het productieproces kan betrekking hebben op zowel de machines als op de
werknemers.
Als de controle enkel betrekking heeft op de machines, beoogt zij de goede werking ervan na te
gaan.
Als de controle betrekking heeft op de werknemers, betreft zij de evaluatie en verbetering van de
werkorganisatie;
4° de controle van de arbeid van de werknemer conform artikel 9, § 2.
Het nastreven van dit doeleinde mag niet tot gevolg hebben dat beslissingen en beoordelingen
door de werkgever enkel gebaseerd worden op gegevens die via camerabewaking verkregen wer-
den.
```

### nar-cao-68-camera-surveillance p-1e12ade286f8f4427f66f6fb (cited by lk-6c71177c-8925-4af7-bda0-6519cc0db700)

```text
§ 2. De werkgever dient het doeleinde van de camerabewaking duidelijk en expliciet te omschrijven.
Commentaar :
Deze collectieve arbeidsovereenkomst laat de mogelijkheid voor het gebruik van camera‟s voor opleidings-
doeleinden onverlet aangezien dit geen bewaking betreft.
Er moet bovendien opgemerkt worden dat bij geheime camerabewaking de bepalingen van het strafwetboek
gelden en dat deze vorm van bewaking enkel in overeenstemming met de voorschriften van het wetboek van
strafvordering kan ingevoerd worden.
Tenslotte beoogt artikel 4, § 1, 4° niet om de werknemer voortdurend in beeld te brengen.
```

### nar-cao-68-camera-surveillance p-409247c3f089f5873b49e3a0 (context by lk-6c71177c-8925-4af7-bda0-6519cc0db700)

```text
Artikel 5
De camerabewaking is voortdurend als de camera of camera‟s op permanente wijze functioneren.
De camerabewaking is tijdelijk als de camera of camera‟s hetzij tijdelijk hetzij vast geïnstalleerd zijn maar
slechts gedurende één of meerdere perioden functioneren.
```

### nar-cao-68-camera-surveillance p-0de054e83e5928ecf5809770 (context by lk-b5cc2297-8db3-40ef-b790-d1416d7de616)

```text
§ 3. Camerabewaking mag enkel tijdelijk zijn als één van de volgende doeleinden nagestreefd wordt :
- de controle van het productieproces die betrekking heeft op de werknemers ;
- de controle van de arbeid van de werknemer.
Commentaar :
Voortdurende camerabewaking is enkel toegelaten met het oog op de veiligheid en gezondheid, met het oog
op de bescherming van de goederen van de onderneming en met het oog op de controle van het productie-
proces, die enkel betrekking heeft op de machines.
Dat wil zeggen dat voortdurende camerabewaking van de werknemer niet toegelaten is en voortdurende ca-
merabewaking van machines enkel toegelaten is in de mate dat het niet de bedoeling is om de werknemer te
viseren.
Onder dezelfde voorwaarden is tijdelijke camerabewaking met het oog op de veiligheid en gezondheid, met
het oog op de bescherming van de goederen van de onderneming en met het oog op de controle van het pro-
ductieproces, die enkel betrekking heeft op de machines, toegelaten.
2. Proportionaliteit
```

### nar-cao-68-camera-surveillance p-7fa5b9cb23a29f8b08e124ca (cited by lk-b5cc2297-8db3-40ef-b790-d1416d7de616)

```text
Artikel 7
De werkgever mag de camerabewaking niet aanwenden op een wijze die onverenigbaar is met het uitdruk-
kelijk omschreven doeleinde.
De camerabewaking dient, uitgaande van dit doeleinde, toereikend, ter zake dienend en niet overmatig te
zijn.
```

### nar-cao-68-camera-surveillance p-7e0b43416f575e3ac91f797e (cited by lk-b5cc2297-8db3-40ef-b790-d1416d7de616)

```text
Artikel 8
In principe mag de camerabewaking geen inmenging in de persoonlijke levenssfeer van de werknemer tot
gevolg hebben.
Als de camerabewaking wel een inmenging in de persoonlijke levenssfeer van de werknemer tot gevolg
heeft, moet de inmenging tot een minimum beperkt worden. Met het oog hierop moet de procedure bepaald
in de artikelen 10 t.e.m. 11 nageleefd worden.
Onderafdeling 2 - Procedurevoorwaarden
3. Informatie
```

### nar-cao-68-binding-royal-decree-1998 p-e84dca620541e6a068fa41e1 (cited by lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11)

```text
§ 2. Indien de camerabewaking ingevoerd wordt met het oog op één van de doelstellingen vermeld in artikel 6, § 3 en bij ontstentenis van een ondernemingsraad of een comité voor preventie en bescherming op het werk, wordt het onderzoek bedoeld in de vorige paragraaf in samenspraak tussen de werkgever en de vakbondsafvaardiging uitgevoerd.
```

### nar-cao-68-camera-surveillance p-fbc1562f18db785b626072a6 (cited by lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11)

```text
§ 1. Als naar aanleiding van de informatie bedoeld bij artikel 9 blijkt dat de camerabewaking implicaties
voor de persoonlijke levenssfeer van één of meerdere werknemers kan hebben, wijdt de ondernemings-
raad of, bij ontstentenis daarvan, het comité voor preventie en bescherming op het werk, een onder-
zoek aan de maatregelen die dienen genomen te worden om de inmenging in de persoonlijke levens-
sfeer tot een minimum te beperken zoals voorgeschreven in artikel 8.
```

### nar-cao-68-camera-surveillance p-a7d7cce70f9fce9149564078 (context by lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11)

```text
§ 2. Indien de camerabewaking ingevoerd wordt met het oog op één van de doelstellingen vermeld in arti-
kel 6 § 3 en bij ontstentenis van een ondernemingsraad of een comité voor preventie en bescherming
op het werk, wordt het onderzoek bedoeld in de vorige paragraaf in samenspraak tussen de werkgever
en de vakbondsafvaardiging uitgevoerd.
c.a.o. 68/7. 16.6.1998
```

### nar-cao-81-binding-royal-decree-2002 p-b9a85312913f67aa87c8ddf8 (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-3e26750c-3862-4998-a4df-0f468e39f90d)

```text
Art. 11. Deze afdeling heeft tot doel de regels voor de individualisering van de elektronische on-linecommunicatiegegevens vast te stellen.
De tenuitvoerlegging ervan mag niet leiden tot de ondoelmatigheid van de waarborgen die deze collectieve arbeidsovereenkomst aan de werkgevers en de werknemers biedt door het verlenen van een uitsluitend beroepsmatig of privé-karakter aan het geheel van elektronische on-linecommunicatiegegevens.
Deze afdeling is niet van toepassing op het onderwerp en de inhoud van de elektronische on-linecommunicatiegegevens waarvan het beroepsmatige karakter door de werknemer niet in twijfel wordt getrokken.
```

### nar-cao-81-binding-royal-decree-2002 p-0d68118933b7bd6d0f52c2cf (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d)

```text
Art. 12. § 1. Onder individualisering van de elektronische on-linecommunicatiegegevens wordt in het kader van deze overeenkomst verstaan, de handeling die tot doel heeft elektronische on-linecommunicatiegegevens die tijdens een door de werkgever geïnstalleerde controle werden verzameld, te verwerken om ze aan een geïdentificeerde of identificeerbare persoon toe te schrijven.
```

### nar-cao-81-binding-royal-decree-2002 p-774758d72427992f23fb11ff (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d)

```text
§ 2. De individualisering van de elektronische on-linecommunicatiegegevens gebeurt, naar gelang het doel van de door de werkgever geïnstalleerde controle :
- in het kader van een directe procedure, overeenkomstig artikel 15;
- in het kader van een indirecte procedure, overeenkomstig de artikelen 16 en 17.
Het gaat om een indirecte procedure wanneer er een voorafgaande voorlichtingsfase mee gepaard gaat.
Onderafdeling 2. - Beginselen
1. Finaliteitsbeginsel
```

### nar-cao-81-binding-royal-decree-2002 p-cbbfd7064c25e248386dfd03 (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d)

```text
Art. 13. § 1. De werkgever individualiseert de elektronische on-linecommunicatiegegevens te goeder trouw en overeenkomstig de door deze controle nagestreefde doelstelling(en).
```

### nar-cao-81-binding-royal-decree-2002 p-7f564e18e0f64de072e09f27 (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4)

```text
§ 2. Als de verzamelde elektronische on-linecommunicatiegegevens voor andere doeleinden worden verwerkt dan het doel waarvoor de controle werd geïnstalleerd, moet de werkgever ervoor zorgen dat een en ander verenigbaar is met het oorspronkelijke doel en alle maatregelen nemen die nodig zijn om interpretatiefouten te vermijden.
2. Proportionaliteitsbeginsel
```

### nar-cao-81-binding-royal-decree-2002 p-63944a967923426fe179b3d9 (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4)

```text
Art. 14. § 1. De werkgever mag de bij een controle verkregen elektronische on-linecommunicatiegegevens niet individualiseren op een manier die onverenigbaar is met de in artikel 5, § 1 bepaalde doelstelling(en).
```

### nar-cao-81-online-communication-monitoring p-109f497eec53b13f126b6774 (context by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4)

```text
§ 1. De werkgever individualiseert de elektronische on-linecommunicatiegegevens te goeder trouw en
overeenkomstig de door deze controle nagestreefde doelstelling(en).
```

### nar-cao-81-online-communication-monitoring p-138b8d0b6e2f4484b0ef8f54 (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4)

```text
§ 2. Als de verzamelde elektronische on-linecommunicatiegegevens voor andere doeleinden worden ver-
werkt dan het doel waarvoor de controle werd geïnstalleerd, moet de werkgever ervoor zorgen dat een
en ander verenigbaar is met het oorspronkelijke doel en alle maatregelen nemen die nodig zijn om in-
terpretatiefouten te vermijden.
c.a.o. 81/13. 26.4.2002
2. Proportionaliteitsbeginsel
```

### nar-cao-81-online-communication-monitoring p-c26e64812115738e89aa9d2f (context by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4)

```text
Artikel 14
```

### nar-cao-81-binding-royal-decree-2002 p-f5c2e476d647a7f1fc66ddca (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d)

```text
§ 2. De elektronische on-linecommunicatiegegevens die noodzakelijk zijn voor de door de controle nagestreefde doelstelling(en) mogen worden geïndividualiseerd. Ze dienen uitgaande van deze doelstelling(en) toereikend, ter zake dienend en niet overmatig te zijn.
3. Procedurevoorwaarden
a . Directe individualisering van de elektronische on-linecommunicatiegegevens
```

### nar-cao-81-binding-royal-decree-2002 p-47cee3b95c45c25a059a23d5 (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d)

```text
Art. 15. De directe individualisering van de elektronische on-linecommunicatiegegevens is toegestaan als de controle een of meer van de in artikel 5, § 1, 1°, 2° en 3° vermelde doeleinden nastreeft.
Commentaar
Dit artikel heeft tot doel de werkgever die bij het nastreven van de in dit artikel opgesomde doeleinden een onregelmatigheid vaststelt, de mogelijkheid te bieden om in het licht van de algemene gegevens waarover hij beschikt, direct over te gaan tot een individualisering van de elektronische on-linecommunicatiegegevens, als bedoeld in artikel 14, § 2 van deze overeenkomst, teneinde de identiteit van de verantwoordelijke persoon of personen te kunnen opsporen.
In de praktijk kunnen de eventuele onregelmatigheden worden geconstateerd door de elektronische on-linecommunicatiegegevens die in de onderneming worden verzameld (bijvoorbeeld statistische gegevens), geregeld te raadplegen of door gebruik te maken van elke andere informatiebron.
Dit artikel doet geen afbreuk aan de toepassing van de collectieve arbeidsovereenkomst nr. 5 van 24 mei 1971 betreffende het statuut van de syndicale afvaardigingen van het personeel der ondernemingen, met name artikel 13 ervan.
b . Indirecte individualisering van de elektronische on-linecommunicatiegegevens met inachtneming van een voorafgaande voorlichtingsfase
```

### nar-cao-81-online-communication-monitoring p-8170383df9e10d748a90f6b8 (context by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4)

```text
§ 1. De werkgever mag de bij een controle verkregen elektronische on-linecommunicatiegegevens niet in-
dividualiseren op een manier die onverenigbaar is met de in artikel 5, § 1 bepaalde doelstelling(en).
```

### nar-cao-81-online-communication-monitoring p-d7fc76c7340bc5ee2fbdfbc2 (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4)

```text
§ 2. De elektronische on-linecommunicatiegegevens die noodzakelijk zijn voor de door de controle nage-
streefde doelstelling(en) mogen worden geïndividualiseerd. Ze dienen uitgaande van deze doelstel-
ling(en) toereikend, ter zake dienend en niet overmatig te zijn.
3. Procedurevoorwaarden
a. Directe individualisering van de elektronische on-linecommunicatiegegevens
```

### nar-cao-81-online-communication-monitoring p-92b641f3e90bf427def66ab4 (context by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4)

```text
Artikel 15
De directe individualisering van de elektronische on-linecommunicatiegegevens is toegestaan als de
controle een of meer van de in artikel 5, § 1, 1°, 2° en 3° vermelde doeleinden nastreeft.
Commentaar
Dit artikel heeft tot doel de werkgever die bij het nastreven van de in dit artikel opgesomde doeleinden
een onregelmatigheid vaststelt, de mogelijkheid te bieden om in het licht van de algemene gegevens
waarover hij beschikt, direct over te gaan tot een individualisering van de elektronische on-
linecommunicatiegegevens, als bedoeld in artikel 14, § 2 van deze overeenkomst, teneinde de identiteit
van de verantwoordelijke persoon of personen te kunnen opsporen.
In de praktijk kunnen de eventuele onregelmatigheden worden geconstateerd door de elektronische on-
linecommunicatiegegevens die in de onderneming worden verzameld (bijvoorbeeld statistische gege-
vens), geregeld te raadplegen of door gebruik te maken van elke andere informatiebron.
Dit artikel doet geen afbreuk aan de toepassing van de collectieve arbeidsovereenkomst nr. 5 van 24 mei
1971 betreffende het statuut van de syndicale afvaardigingen van het personeel der ondernemingen, met
name artikel 13 ervan.
b. Indirecte individualisering van de elektronische on-linecommunicatiegegevens met inachtneming van
een voorafgaande voorlichtingsfase
```

### nar-cao-81-binding-royal-decree-2002 p-c636d701caa1ef5238d9abfe (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-3e26750c-3862-4998-a4df-0f468e39f90d)

```text
Art. 10. Bovendien worden de geïnstalleerde controlesystemen regelmatig geëvalueerd, naar gelang het geval in de ondernemingsraad, het comité voor preventie en bescherming op het werk of met de vakbondsafvaardiging, met het oog op voorstellen om ze aan te passen aan de technologische ontwikkelingen.
Afdeling II. - Regels voor de individualisering van de elektronische on-linecommunicatiegegevens
Onderafdeling 1. - Algemene bepalingen
```

### nar-cao-81-online-communication-monitoring p-b624201c1aa7bbc4e5d96ac3 (context by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-3e26750c-3862-4998-a4df-0f468e39f90d)

```text
Artikel 10
Bovendien worden de geïnstalleerde controlesystemen regelmatig geëvalueerd, naar gelang het geval in
de ondernemingsraad, het comité voor preventie en bescherming op het werk of met de vakbondsaf-
vaardiging, met het oog op voorstellen om ze aan te passen aan de technologische ontwikkelingen.
Afdeling II - Regels voor de individualisering van de elektronische on-linecommunicatiegegevens
Onderafdeling 1 - Algemene bepalingen
```

### nar-cao-81-online-communication-monitoring p-0ec901f5e0a06d83c099b18e (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4)

```text
Artikel 11
Deze afdeling heeft tot doel de regels voor de individualisering van de elektronische on-
linecommunicatiegegevens vast te stellen.
De tenuitvoerlegging ervan mag niet leiden tot de ondoelmatigheid van de waarborgen die deze collectieve ar-
beidsovereenkomst aan de werkgevers en de werknemers biedt door het verlenen van een uitsluitend beroepsma-
tig of privé-karakter aan het geheel van elektronische on-linecommunicatiegegevens.
Deze afdeling is niet van toepassing op het onderwerp en de inhoud van de elektronische on-
linecommunicatiegegevens waarvan het beroepsmatige karakter door de werknemer niet in twijfel wordt getrok-
ken.
```

### nar-cao-81-online-communication-monitoring p-411c8d618cee01b3e28234ef (context by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4)

```text
Artikel 12
```

### nar-cao-81-online-communication-monitoring p-16f33acd6d414c9805057217 (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-3e26750c-3862-4998-a4df-0f468e39f90d, lk-8164fa99-86e9-4bcc-ad15-621143253fd6, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
- Wat het proportionaliteitsbeginsel betreft, bepaalt zij overeenkomstig de voornoemde wet van 8 december
1992 dat de controle, uitgaande van doelstelling(en), in alle gevallen toereikend, ter zake dienend en niet
overmatig dient te zijn.
- Wat het transparantiebeginsel betreft, voorziet de overeenkomst in de procedures die de werkgever bij de
installatie van het controlesysteem in acht moet nemen met betrekking tot de voorlichting en de raadpleging
van de werknemers.
De voorlichting gebeurt zowel individueel als collectief en geldt voor alle doelstellingen.
* Op individueel vlak gebeurt deze voorlichting door middel van een drager waarvan de keuze aan de
werkgever wordt overgelaten, voorzover de informatie effectief, begrijpelijk en bijgewerkt is.
* Op collectief vlak wordt de klemtoon gelegd op de CAO-bepalingen die op het gebied van de voorlichting
van de werknemersvertegenwoordigers van kracht zijn, met een expliciete verwijzing naar de procedures
vastgesteld in de collectieve arbeidsovereenkomst nr. 9 van 9 maart 1972 houdende ordening van de in de
Nationale Arbeidsraad gesloten nationale akkoorden en collectieve arbeidsovereenkomsten betreffende de
ondernemingsraden.
c.a.o. 81/4. 26.4.2002
De geïnstalleerde controlesystemen worden regelmatig geëvalueerd, naar gelang het geval in de onderne-
mingsraad, het comité voor preventie en bescherming op het werk of met de vakbondsafvaardiging, om na
te gaan of het dankzij de technologische ontwikkelingen niet mogelijk is de beoogde doelstelling van niet-
inmenging of minimale inmenging in de persoonlijke levenssfeer van de werknemers beter te bereiken.
Deze drie beginselen zullen vervolgens in acht moeten worden genomen op het ogenblik dat de elektronische on-
```

### nar-cao-81-online-communication-monitoring p-4b293f8c933318ffc118da68 (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-3e26750c-3862-4998-a4df-0f468e39f90d, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab)

```text
linecommunicatiegegevens die met het oog op een controle worden verzameld, verwerkt worden om ze aan een
geïdentificeerde of identificeerbare persoon toe te schrijven. In deze fase vindt de zogenaamde individualisering
van de elektronische communicatiegegevens plaats.
- Wat het finaliteitsbeginsel betreft, bepaalt de overeenkomst dat de individualisering moet gebeuren in het licht
van de doelstelling die de door de werkgever geïnstalleerde controle nastreeft.
De gegevensverwerking moet conform deze doelstelling zijn en als de individualisering gebeurt in het kader
van een andere doelstelling, moet een en ander verenigbaar zijn met de oorspronkelijke doelstelling en moet
de werkgever alle maatregelen nemen om interpretatiefouten te vermijden.
- Wat het proportionaliteitsbeginsel betreft, spreekt het vanzelf dat alleen de elektronische communicatiegege-
vens die uitgaande van de doelstelling toereikend, ter zake dienend en niet overmatig zijn, verwerkt en bijge-
volg geïndividualiseerd mogen worden.
In ieder geval mogen alleen de elektronische communicatiegegevens worden geïndividualiseerd. De inhoud
ervan mag niet worden geïndividualiseerd, tenzij de partijen en zeker de werknemer ermee akkoord gaan
overeenkomstig de voornoemde wetten van 21 maart 1991 en 8 december 1992.
- Wat het transparantiebeginsel betreft, wordt een directe of indirecte individualiseringsprocedure vastgesteld.
Het directe of indirecte karakter hangt af van het gestelde doel.
De individualisering kan zonder enige andere formaliteit plaatsvinden als de doelstelling van de controle ver-
band houdt met:
1° het voorkomen van ongeoorloofde feiten, feiten die strijdig zijn met de goede zeden of de waardigheid
van een andere persoon kunnen schaden;
```

### nar-cao-81-online-communication-monitoring p-ca6cc5da164e79eabb7b21cb (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab)

```text
2° de bescherming van de economische, handels- en financiële belangen van de onderneming die vertrouwe-
lijk zijn alsook het tegengaan van ermee in strijd zijnde praktijken;
3° de veiligheid en/of de goede technische werking van het geheel van IT-netwerksystemen van de onder-
neming, met inbegrip van de controle op de kosten die ermee gepaard gaan alsook de fysieke bescherming
van de installaties van de onderneming.
Als de doelstelling echter verband houdt met het te goeder trouw naleven van de in de onderneming geldende
regels en beginselen inzake het gebruik van de technologie, moet een alarmbelprocedure in acht worden geno-
men die hoofdzakelijk tot doel heeft de werknemers op de hoogte te brengen van een onregelmatigheid en van
het feit dat een individualisering zal plaatshebben wanneer een nieuwe onregelmatigheid wordt vastgesteld.
De werknemer die bij toepassing van de individualiseringsprocedure verantwoordelijk wordt gesteld voor een
onregelmatigheid bij het gebruik van de elektronische on-linecommunicatiemiddelen, wordt uitgenodigd voor
een gesprek vóór iedere beslissing of evaluatie die hem individueel kan raken; deze procedure op tegenspraak zal
de werknemer in staat stellen het gebruik van de hem ter beschikking gestelde elektronische on-
linecommunicatiemiddelen te rechtvaardigen. De werknemer zal zich desgewenst door zijn vakbondsafgevaar-
digde kunnen laten bijstaan.
c.a.o. 81/5. 26.4.2002
Het betreft hier duidelijk het naleven van de (grond)wettelijke beginselen inzake bescherming van de persoonlij-
ke levenssfeer en geheimhouding van de telecommunicatie. Aanpassingen moeten mogelijk zijn, maar dan wel
strikt wat de tenuitvoerlegging op de werkplek betreft. Deze aanpassingen houden verband met het beroepsmati-
ge of privé-karakter van de inhoud van de elektronische on-linecommunicatiegegevens, met dien verstande dat
```

### nar-cao-81-online-communication-monitoring p-d73f77a61438a3230b622a48 (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab)

```text
het verlenen van een beroepsmatig of privé-karakter aan het geheel van de elektronische on-
linecommunicatiegegevens niet mag leiden tot de ondoelmatigheid van de collectieve arbeidsovereenkomst ten
aanzien van de waarborgen die ze aan de werkgevers en de werknemers biedt.
Tegen deze achtergrond en wanneer het onderwerp en de inhoud van de elektronische on-
linecommunicatiegegevens een beroepsmatig karakter hebben dat door de werknemer niet in twijfel wordt ge-
trokken, zal de werkgever zonder enige procedure kennis kunnen nemen van deze gegevens. De goede werking
van de onderneming moet gewaarborgd blijven.
De zaken liggen anders wanneer het privé-karakter van de inhoud van deze gegevens wordt aangevoerd, met
name door een vermelding in die zin in het onderwerp, waardoor de omvang van de controle door de werkgever
wordt verduidelijkt. In dit geval geldt de individualiseringsprocedure voor de gegevens in kwestie, maar van de
inhoud mag geen kennis worden genomen.
Voor het overige is uiteraard het gemene recht van toepassing.
x x x
c.a.o. 81/6. 26.4.2002
COLLECTIEVE ARBEIDSOVEREENKOMST Nr. 81 VAN 26 APRIL 2002 TOT BESCHERMING
VAN DE PERSOONLIJKE LEVENSSFEER VAN DE WERKNEMERS TEN
OPZICHTE VAN DE CONTROLE OP DE ELEKTRONISCHE
ON-LINECOMMUNICATIEGEGEVENS
--------------------
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
```

### nar-cao-81-online-communication-monitoring p-08cfb05355fb3f0df1a480a0 (context by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4)

```text
Gelet op de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven, in
het bijzonder artikel 109 ter D.;
Gelet op de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de ver-
werking van persoonsgegevens;
Gelet op richtlijn 95/46/EG van het Europees Parlement en van de Raad van 24 oktober 1995 betreffende de
bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het
vrije verkeer van die gegevens;
Overwegende dat de wet van 8 april 1965 tot instelling van de arbeidsreglementen voorziet in een aantal speci-
fieke voorlichtings- en raadplegingsprocedures inzake de wijziging van het arbeidsreglement;
Overwegende dat de collectieve arbeidsovereenkomst nr. 5 van 24 mei 1971 betreffende het statuut van de syn-
dicale afvaardigingen van het personeel der ondernemingen de essentiële beginselen vaststelt inzake bevoegd-
heid en werking van de vakbondsafvaardigingen;
Overwegende dat de collectieve arbeidsovereenkomst nr. 9 van 9 maart 1972 houdende ordening van de in de
Nationale Arbeidsraad gesloten nationale akkoorden en collectieve arbeidsovereenkomsten betreffende de on-
dernemingsraden, de rol van de ondernemingsraad op algemene wijze regelt;
Overwegende dat de collectieve arbeidsovereenkomst nr. 39 van 13 december 1983 betreffende de voorlichting
en het overleg inzake de sociale gevolgen van de invoering van nieuwe technologieën de ondernemingsraad een
specifieke opdracht toebedeelt inzake de invoering van nieuwe technologieën;
Overwegende dat de raad van bestuur van de IAO tijdens zijn 267ste zitting in november 1996 een verzameling
van praktische richtlijnen heeft aangenomen betreffende de bescherming van de persoonsgegevens van de werk-
```

### nar-cao-81-online-communication-monitoring p-1099e8aceb530fa7ddd2aad3 (context by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4)

```text
het vrije verkeer van die gegevens.
...en ook op Belgisch niveau...
Een aantal instrumenten die in het Belgische rechtssysteem zijn aangenomen hebben rechtstreeks betrekking op
de eerbiediging van de persoonlijke levenssfeer en liggen in de natuurlijke sfeer van de desbetreffende internati-
onale en Europese bepalingen en zijn er in sommige gevallen zelfs de concretisering van.
Het betreft meer bepaald:
- artikel 22 van de Grondwet dat bepaalt dat "ieder recht heeft op eerbiediging van zijn privé-leven en zijn ge-
zinsleven, behoudens in de gevallen en onder de voorwaarden door de wet bepaald".
- de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven, i.c.
```

### nar-cao-81-online-communication-monitoring p-987541a7482e6217e5d78570 (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4)

```text
artikel 109 ter D inzake de geheimhouding van telecommunicatie.
Dit artikel verbiedt derden kennis te nemen en gebruik te maken van gegevens die door telecommunicatie
worden overgebracht, behoudens toestemming van alle personen die bij de communicatie betrokken zijn.
- de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking
van persoonsgegevens.
Via de wijzigingen die de wet van 11 december 1998 in deze wetgeving heeft aangebracht, werd de voor-
noemde Europese richtlijn nr. 95/46 van 24 oktober 1995 omgezet.
De wet stelt voornamelijk de algemene voorwaarden vast waaronder de verwerking van persoonsgegevens is
toegestaan.
* Artikel 5 bepaalt de gevallen waarin de verwerking van persoonsgegevens is toegestaan.
* Artikel 4 stelt de voorwaarden vast waaraan deze verwerking moet voldoen:
"§ 1. Persoonsgegevens dienen:
1° eerlijk en rechtmatig te worden verwerkt;
2° voor welbepaalde, uitdrukkelijk omschreven en gerechtvaardigde doeleinden te worden verkregen en niet
verder te worden verwerkt op een wijze die, rekening houdend met alle relevante factoren, met name met
de redelijke verwachtingen van de betrokkene en met de toepasselijke wettelijke en reglementaire bepalin-
gen, onverenigbaar is met die doeleinden. (…);
c.a.o. 81/2. 26.4.2002
3° toereikend, terzake dienend en niet overmatig te zijn, uitgaande van de doeleinden waarvoor zij worden
verkregen of waarvoor zij verder worden verwerkt. (...)
```

### nar-cao-81-online-communication-monitoring p-9a55abb56d65b8cfcb94d41e (context by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
§ 2. Op de verantwoordelijke voor de verwerking rust de plicht om voor de naleving van het bepaalde in § 1
zorg te dragen."
De wet bevat ook bepalingen met betrekking tot:
* de rechten van de betrokkene, als bepaald in de artikelen 9 tot 15 en inzonderheid het recht van toegang tot en
verbetering van persoonsgegevens;
* de gewaarborgde vertrouwelijkheid en beveiliging van de verwerking, als bepaald in artikel 16;
* de aangiften die moeten gebeuren door de verantwoordelijke voor de verwerking (houder van het bestand) of,
in voorkomend geval, zijn vertegenwoordiger bij de Commissie voor de bescherming van de persoonlijke le-
venssfeer en de vermeldingen die erin moeten voorkomen, als bepaald in de artikelen 17 tot 20.
...om te concluderen dat het nuttig is een collectieve arbeidsovereenkomst te sluiten die ingaat op het specifie-
ke karakter van de dienstbetrekking...
...die duidelijk binnen de toepassingssfeer van de bestaande rechtsnormen valt...
Na hun analyse hebben de in de Nationale Arbeidsraad vertegenwoordigde werknemers- en werkgeversorganisa-
ties het nuttig geacht een collectieve arbeidsovereenkomst te sluiten om de bestaande rechtsnormen te verduide-
lijken en toch de nodige soepelheid te bieden om zo goed mogelijk in te spelen op de feitelijke situatie van de
werkgevers, de werknemers en/of hun vertegenwoordigers.
De actie van deze organisaties ligt dus rechtstreeks in de sfeer van de (grond)wettelijke bepalingen die op Bel-
gisch niveau en met verwijzing naar de internationale en Europese regels het recht op de eerbiediging van de
persoonlijke levenssfeer waarborgen.
Dit impliceert dat artikel 109 ter D van de wet van 21 maart 1991 betreffende de hervorming van sommige eco-
```

### nar-cao-81-binding-royal-decree-2002 p-1e1e85717a13edb40a568a3c (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
§ 2. Op de verantwoordelijke voor de verwerking rust de plicht om voor de naleving van het bepaalde in § 1 zorg te dragen. »
De wet bevat ook bepalingen met betrekking tot :
* de rechten van de betrokkene, als bepaald in de artikelen 9 tot 15 en inzonderheid het recht van toegang tot en verbetering van persoonsgegevens;
* de gewaarborgde vertrouwelijkheid en beveiliging van de verwerking, als bepaald in artikel 16;
* de aangiften die moeten gebeuren door de verantwoordelijke voor de verwerking (houder van het bestand) of, in voorkomend geval, zijn vertegenwoordiger bij de Commissie voor de bescherming van de persoonlijke levenssfeer en de vermeldingen die erin moeten voorkomen, als bepaald in de artikelen 17 tot 20.
... om te concluderen dat het nuttig is een collectieve arbeidsovereenkomst te sluiten die ingaat op het specifieke karakter van de dienstbetrekking...
... die duidelijk binnen de toepassingssfeer van de bestaande rechtsnormen valt...
Na hun analyse hebben de in de Nationale Arbeidsraad vertegenwoordigde werknemers- en werkgeversorganisaties het nuttig geacht een collectieve arbeidsovereenkomst te sluiten om de bestaande rechtsnormen te verduidelijken en toch de nodige soepelheid te bieden om zo goed mogelijk in te spelen op de feitelijke situatie van de werkgevers, de werknemers en/of hun vertegenwoordigers.
De actie van deze organisaties ligt dus rechtstreeks in de sfeer van de (grond)wettelijke bepalingen die op Belgisch niveau en met verwijzing naar de internationale en Europese regels het recht op de eerbiediging van de persoonlijke levenssfeer waarborgen.
Dit impliceert dat artikel 109ter D van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven en de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens van toepassing zijn en blijven, met name wat de voornoemde bepalingen betreft, zonder dat ze in de collectieve arbeidsovereenkomst moeten worden gepreciseerd.
Ten slotte blijven de beginselen van de artikelen 16, 17 en 18 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten bij uitstek gelden als de uitdrukking van de verplichtingen van de werknemer en de werkgever in het kader van de dienstbetrekking. Uiteraard moet de collectieve arbeidsovereenkomst worden opgevat met naleving van deze grondregels.
... die maar één aspect regelt, namelijk de waarborging van het recht op bescherming van de persoonlijke levenssfeer van de werknemer wanneer op zijn werkplek elektronische communicatiegegevens worden verzameld om ze te controleren en te verwerken zodat ze aan een werknemer kunnen worden toegeschreven...
Er moet in de eerste plaats worden gewezen op het feit dat de collectieve arbeidsovereenkomst niet de regels vaststelt voor de toegang tot en/of het gebruik van de elektronische on-linecommunicatiemiddelen in de onderneming.
De vaststelling van deze regels behoort tot de prerogatieven van de werkgever.
De in de Nationale Arbeidsraad vertegenwoordigde werknemers- en werkgeversorganisaties laten dus de eventueel in de ondernemingen bestaande praktijken onverlet, met name wanneer de werkgever bij het vaststellen van deze regels de werknemers en/of hun vertegenwoordigers inlicht en zelfs raadpleegt.
De overeenkomst heeft geen betrekking op en doet dus evenmin afbreuk aan de in de onderneming bestaande regels en praktijken wat de uitoefening van de vakbondsactiviteiten betreft.
Het enige doel van de collectieve arbeidsovereenkomst is ervoor te zorgen dat de persoonlijke levenssfeer van de werknemer wordt geëerbiedigd bij het verzamelen van elektronische on-linecommunicatiegegevens op de werkplek om ze te controleren en te verwerken zodat ze aan een werknemer kunnen worden toegeschreven.
De collectieve arbeidsovereenkomst bevat dan ook enkel en alleen de normen die nodig zijn om deze doelstelling te bereiken.
Deze basisnormen kunnen op sector- en/of ondernemingsniveau worden verduidelijkt, aangevuld en/of aangepast rekening houdend met de specifieke situatie.
Zij doen dus evenmin afbreuk aan de toepassing van gunstiger bepalingen die reeds op deze niveaus zijn vastgesteld.
```

### nar-cao-81-binding-royal-decree-2002 p-1f9af2582c7d995199eb4e31 (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
... en die de noodzakelijke regels vaststelt om de grondwettelijke en wettelijke rechtsnormen te verduidelijken.
De collectieve arbeidsovereenkomst bevestigt de beginselen van de voornoemde wet van 8 december 1992. Zij bepaalt hoe de finaliteits-, proportionaliteits- en transparantiebeginselen in het kader van de dienstbetrekking moeten worden toegepast, in de eerste plaats ten aanzien van de installatie van de controle.
- Wat het finaliteitsbeginsel betreft, geeft zij een limitatieve lijst van de doelstellingen waarvoor de controle van de werkgever op de elektronische on-linecommunicatiegegevens is toegestaan.
Opgemerkt dient te worden, dat geen onderscheid wordt gemaakt naar gelang het al dan niet permanente karakter van de controle. Aangezien de controlefunctie nagenoeg onlosmakelijk verbonden is met de netwerksystemen waarlangs elektronische communicatiegegevens worden overgebracht, is gebleken dat dit onderscheid kunstmatig kan zijn en de voorkeur ging uit naar de verwerking zelf, waarvoor de overeenkomst duidelijk de grenzen vastlegt ten aanzien van de inhoud van de gegevens.
- Wat het proportionaliteitsbeginsel betreft, bepaalt zij overeenkomstig de voornoemde wet van 8 december 1992 dat de controle, uitgaande van doelstelling(en), in alle gevallen toereikend, terzake dienend en niet overmatig dient te zijn.
- Wat het transparantiebeginsel betreft, voorziet de overeenkomst in de procedures die de werkgever bij de installatie van het controlesysteem in acht moet nemen met betrekking tot de voorlichting en de raadpleging van de werknemers.
De voorlichting gebeurt zowel individueel als collectief en geldt voor alle doelstellingen.
* Op individueel vlak gebeurt deze voorlichting door middel van een drager waarvan de keuze aan de werkgever wordt overgelaten, voorzover de informatie effectief, begrijpelijk en bijgewerkt is.
* Op collectief vlak wordt de klemtoon gelegd op de CAO-bepalingen die op het gebied van de voorlichting van de werknemersvertegenwoordigers van kracht zijn, met een expliciete verwijzing naar de procedures vastgesteld in de collectieve arbeidsovereenkomst nr. 9 van 9 maart 1972 houdende ordening van de in de Nationale Arbeidsraad gesloten nationale akkoorden en collectieve arbeidsovereenkomsten betreffende de ondernemingsraden.
De geïnstalleerde controlesystemen worden regelmatig geëvalueerd, naar gelang het geval in de ondernemingsraad, het comité voor preventie en bescherming op het werk of met de vakbondsafvaardiging, om na te gaan of het dankzij de technologische ontwikkelingen niet mogelijk is de beoogde doelstelling van niet-inmenging of minimale inmenging in de persoonlijke levenssfeer van de werknemers beter te bereiken.
Deze drie beginselen zullen vervolgens in acht moeten worden genomen op het ogenblik dat de elektronische on-linecommunicatiegegevens die met het oog op een controle worden verzameld, verwerkt worden om ze aan een geïdentificeerde of identificeerbare persoon toe te schrijven. In deze fase vindt de zogenaamde individualisering van de elektronische communicatiegegevens plaats.
- Wat het finaliteitsbeginsel betreft, bepaalt de overeenkomst dat de individualisering moet gebeuren in het licht van de doelstelling die de door de werkgever geïnstalleerde controle nastreeft.
De gegevensverwerking moet conform deze doelstelling zijn en als de individualisering gebeurt in het kader van een andere doelstelling, moet een en ander verenigbaar zijn met de oorspronkelijke doelstelling en moet de werkgever alle maatregelen nemen om interpretatiefouten te vermijden.0
- Wat het proportionaliteitsbeginsel betreft, spreekt het vanzelf dat alleen de elektronische communicatiegegevens die uitgaande van de doelstelling toereikend, ter zake dienend en niet overmatig zijn, verwerkt en bijgevolg geïndividualiseerd mogen worden.
In ieder geval mogen alleen de elektronische communicatiegegevens worden geïndividualiseerd. De inhoud ervan mag niet worden geïndividualiseerd, tenzij de partijen en zeker de werknemer ermee akkoord gaan overeenkomstig de voornoemde wetten van 21 maart 1991 en 8 december 1992.
- Wat het transparantiebeginsel betreft, wordt een directe of indirecte individualiseringsprocedure vastgesteld.
Het directe of indirecte karakter hangt af van het gestelde doel.
De individualisering kan zonder enige andere formaliteit plaatsvinden als de doelstelling van de controle verband houdt met :
1° het voorkomen van ongeoorloofde feiten, feiten die strijdig zijn met de goede zeden of de waardigheid van een andere persoon kunnen schaden;
2° de bescherming van de economische, handels- en financiële belangen van de onderneming die vertrouwelijk zijn alsook het tegengaan van ermee in strijd zijnde praktijken;
```

### nar-cao-81-binding-royal-decree-2002 p-804a49a709224ec622311cd3 (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab)

```text
3° de veiligheid en/of de goede technische werking van het geheel van IT-netwerksystemen van de onderneming, met inbegrip van de controle op de kosten die ermee gepaard gaan alsook de fysieke bescherming van de installaties van de onderneming.
Als de doelstelling echter verband houdt met het te goeder trouw naleven van de in de onderneming geldende regels en beginselen inzake het gebruik van de technologie, moet een alarmbelprocedure in acht worden genomen die hoofdzakelijk tot doel heeft de werknemers op de hoogte te brengen van een onregelmatigheid en van het feit dat een individualisering zal plaatshebben wanneer een nieuwe onregelmatigheid wordt vastgesteld.
De werknemer die bij toepassing van de individualiseringsprocedure verantwoordelijk wordt gesteld voor een onregelmatigheid bij het gebruik van de elektronische on-linecommunicatiemiddelen, wordt uitgenodigd voor een gesprek vóór iedere beslissing of evaluatie die hem individueel kan raken; deze procedure op tegenspraak zal de werknemer in staat stellen het gebruik van de hem ter beschikking gestelde elektronische on-linecommunicatiemiddelen te rechtvaardigen. De werknemer zal zich desgewenst door zijn vakbondsafgevaardigde kunnen laten bijstaan.
Het betreft hier duidelijk het naleven van de (grond)wettelijke beginselen inzake bescherming van de persoonlijke levenssfeer en geheimhouding van de telecommunicatie. Aanpassingen moeten mogelijk zijn, maar dan wel strikt wat de tenuitvoerlegging op de werkplek betreft. Deze aanpassingen houden verband met het beroepsmatige of privé-karakter van de inhoud van de elektronische on-linecommunicatiegegevens, met dien verstande dat het verlenen van een beroepsmatig of privé-karakter aan het geheel van de elektronische on-linecommunicatiegegevens niet mag leiden tot de ondoelmatigheid van de collectieve arbeidsovereenkomst ten aanzien van de waarborgen die ze aan de werkgevers en de werknemers biedt.
Tegen deze achtergrond en wanneer het onderwerp en de inhoud van de elektronische on-linecommunicatiegegevens een beroepsmatig karakter hebben dat door de werknemer niet in twijfel wordt getrokken, zal de werkgever zonder enige procedure kennis kunnen nemen van deze gegevens. De goede werking van de onderneming moet gewaarborgd blijven.
De zaken liggen anders wanneer het privé-karakter van de inhoud van deze gegevens wordt aangevoerd, met name door een vermelding in die zin in het onderwerp, waardoor de omvang van de controle door de werkgever wordt verduidelijkt. In dit geval geldt de individualiseringsprocedure voor de gegevens in kwestie, maar van de inhoud mag geen kennis worden genomen.
Voor het overige is uiteraard het gemene recht van toepassing.
Collectieve arbeidsovereenkomst nr. 81 van 26 april 2002, gesloten in de Nationale Arbeidsraad, tot bescherming van de persoonlijke levenssfeer van de werknemers ten opzichte van de controle op de elektronische on-linecommunicatiegegevens
Geregistreerd op 07/05/2002 onder het nr. 62432/CO/300
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven, in het bijzonder artikel 109ter D. ;
Gelet op de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens;
Gelet op richtlijn 95/46/EG van het Europees Parlement en van de Raad van 24 oktober 1995 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens;
Overwegende dat de wet van 8 april 1965 tot instelling van de arbeidsreglementen voorziet in een aantal specifieke voorlichtings- en raadplegingsprocedures inzake de wijziging van het arbeidsreglement;
Overwegende dat de collectieve arbeidsovereenkomst nr. 5 van 24 mei 1971 betreffende het statuut van de syndicale afvaardigingen van het personeel der ondernemingen de essentiële beginselen vaststelt inzake bevoegdheid en werking van de vakbondsafvaardigingen;
Overwegende dat de collectieve arbeidsovereenkomst nr. 9 van 9 maart 1972 houdende ordening van de in de Nationale Arbeidsraad gesloten nationale akkoorden en collectieve arbeidsovereenkomsten betreffende de ondernemingsraden, de rol van de ondernemingsraad op algemene wijze regelt;
Overwegende dat de collectieve arbeidsovereenkomst nr. 39 van 13 december 1983 betreffende de voorlichting en het overleg inzake de sociale gevolgen van de invoering van nieuwe technologieën de ondernemingsraad een specifieke opdracht toebedeelt inzake de invoering van nieuwe technologieën;
Overwegende dat de raad van bestuur van de IAO tijdens zijn 267ste zitting in november 1996 een verzameling van praktische richtlijnen heeft aangenomen betreffende de bescherming van de persoonsgegevens van de werknemers;
Overwegende dat de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens de controle op de elektronische communicatiegegevens aan een aantal regels onderwerpt voorzover identificeerbare persoonsgegevens worden bewaard;
Overwegende dat, onverminderd de toepassing van deze bepalingen, een aantal specifieke garanties moeten worden ingebouwd wat betreft de controle op de on-linecommunicatiegegevens op de werkplek zonder dat daarbij afbreuk wordt gedaan aan het grondrecht van de werknemer op eerbiediging van zijn persoonlijke levenssfeer;
```

### nar-cao-81-binding-royal-decree-2002 p-79d620853941f695259f7584 (context by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-3e26750c-3862-4998-a4df-0f468e39f90d, lk-8164fa99-86e9-4bcc-ad15-621143253fd6, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
MINISTERIE VAN TEWERKSTELLING en ARBEID
12 JUNI 2002. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 81 van 26 april 2002, gesloten in de Nationale Arbeidsraad, tot bescherming van de persoonlijke levenssfeer van de werknemers ten opzichte van de controle op de elektronische on-linecommunicatiegegevens (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op richtlijn 95/46/EG van het Europees Parlement en van de Raad van 24 oktober 1995 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens;
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op de artikelen 18 en 28;
Gelet op de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven, inzonderheid op het artikel 109ter D .;
Gelet op de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van Onze Minister van Werkgelegenheid,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-81-binding-royal-decree-2002 p-3f084c844621fc5bc1dea868 (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-3e26750c-3862-4998-a4df-0f468e39f90d, lk-8164fa99-86e9-4bcc-ad15-621143253fd6, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage opgenomen collectieve arbeidsovereenkomst nr. 81 gesloten op 26 april 2002 in de Nationale Arbeidsraad, tot bescherming van de persoonlijke levenssfeer van de werknemers ten opzichte van de controle op de elektronische on-linecommunicatiegegevens.
```

### nar-cao-81-binding-royal-decree-2002 p-19867b7d234e0f0863d699f9 (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-3e26750c-3862-4998-a4df-0f468e39f90d, lk-8164fa99-86e9-4bcc-ad15-621143253fd6, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
Art. 2. Onze Minister van Werkgelegenheid is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 12 juni 2002.
ALBERT
Van Koningswege :
De Minister van Werkgelegenheid,
Mevr. L. ONKELINX
_______
Nota
(1) Verwijzingen naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Wet van 21 maart 1991, Belgisch Staatsblad van 27 maart 1991.
Wet van 8 december 1992, Belgisch Staatsblad van 18 maart 1993.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 81 van 26 april 2002, gesloten in de Nationale Arbeidsraad, tot bescherming van de persoonlijke levenssfeer van de werknemers ten opzichte van de controle op de elektronische on-linecommunicatiegegevens
VERSLAG
Een eerste feitelijke vaststelling...
De jongste jaren is het gebruik van elektronische on-linecommunicatiemiddelen in de ondernemingen sterk toegenomen. Vandaag hebben steeds meer werknemers in het kader van hun dienstbetrekking toegang tot deze communicatiemiddelen, vooral elektronische post (e-mail) en internet.
Tegelijk werden er controlemiddelen ontwikkeld die vaak inherent zijn aan het beheer van het informaticasysteem zelf en die bijvoorbeeld dienen om de goede werking van het netwerk te waarborgen door onder andere overbelasting of virusproblemen te voorkomen.
Hierdoor kan de werkgever controle uitoefenen op elektronische communicatiegegevens die de werknemer verstuurt of ontvangt via het netwerk van de onderneming.
```

### nar-cao-81-binding-royal-decree-2002 p-4fffed4202fc607fe4ab5efc (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-3e26750c-3862-4998-a4df-0f468e39f90d, lk-8164fa99-86e9-4bcc-ad15-621143253fd6, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
§ 2. Paragraaf 1 is niet van toepassing in geval van schorsing van de uitvoering van de arbeidsovereenkomst, ongeacht het motief van de schorsing.
Commentaar
Dit artikel heeft tot doel te voorzien in een gesprek waartoe de werknemer door de werkgever wordt uitgenodigd om eventuele misverstanden te kunnen voorkomen en ervoor te zorgen dat het vertrouwen tussen de werkgever en de werknemer wordt hersteld.
Het gesprek heeft in de praktijk plaats wanneer de werknemer die voor een onregelmatigheid verantwoordelijk is, wordt geïdentificeerd en gaat dus samen met de individualisering van de gegevens.
Dit artikel doet geen afbreuk aan de toepassing van de collectieve arbeidsovereenkomst nr. 5 van 24 mei 1971 betreffende het statuut van de syndicale afvaardigingen van het personeel der ondernemingen, met name artikel 13 ervan.
HOOFDSTUK V. - Slotbepalingen
```

### nar-cao-81-binding-royal-decree-2002 p-4f11c1751a1a9db6047fb8c1 (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-3e26750c-3862-4998-a4df-0f468e39f90d, lk-8164fa99-86e9-4bcc-ad15-621143253fd6, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
Art. 18. Deze overeenkomst is gesloten voor onbepaalde tijd.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden.
De organisatie die het initiatief tot herziening of opzegging neemt, moet de redenen ervan aangeven en amendementsvoorstellen indienen. De andere organisaties verbinden zich ertoe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Gedaan te Brussel, op zesentwintig april tweeduizend en twee.
Gezien om te worden gevoegd bij het koninklijk besluit van 12 juni 2002.
De Minister van Werkgelegenheid,
Mevr. L. ONKELINX
```

### nar-cao-81-binding-royal-decree-2002 p-762fd2486480b5d596ae4fe3 (context by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-3e26750c-3862-4998-a4df-0f468e39f90d, lk-8164fa99-86e9-4bcc-ad15-621143253fd6, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2002/06/12/2002012699/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 29 juni 2002
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-81-online-communication-monitoring p-147889fb90c5d5428425572d (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-3e26750c-3862-4998-a4df-0f468e39f90d, lk-8164fa99-86e9-4bcc-ad15-621143253fd6, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
§ 2. Paragraaf 1 is niet van toepassing in geval van schorsing van de uitvoering van de arbeidsovereen-
komst, ongeacht het motief van de schorsing.
Commentaar
Dit artikel heeft tot doel te voorzien in een gesprek waartoe de werknemer door de werkgever wordt uit-
genodigd om eventuele misverstanden te kunnen voorkomen en ervoor te zorgen dat het vertrouwen tus-
sen de werkgever en de werknemer wordt hersteld.
Het gesprek heeft in de praktijk plaats wanneer de werknemer die voor een onregelmatigheid verant-
woordelijk is, wordt geïdentificeerd en gaat dus samen met de individualisering van de gegevens.
Dit artikel doet geen afbreuk aan de toepassing van de collectieve arbeidsovereenkomst nr. 5 van 24 mei
1971 betreffende het statuut van de syndicale afvaardigingen van het personeel der ondernemingen, met
name artikel 13 ervan.
HOOFDSTUK V - SLOTBEPALINGEN
```

### nar-cao-81-online-communication-monitoring p-0057849e9aad3b579e78df22 (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-3e26750c-3862-4998-a4df-0f468e39f90d, lk-8164fa99-86e9-4bcc-ad15-621143253fd6, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
Artikel 18
Deze overeenkomst is gesloten voor onbepaalde tijd.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming
van een opzeggingstermijn van zes maanden.
De organisatie die het initiatief tot herziening of opzegging neemt, moet de redenen ervan aangeven en amende-
mentsvoorstellen indienen. De andere organisaties verbinden zich ertoe deze binnen een maand na ontvangst
ervan in de Nationale Arbeidsraad te bespreken.
Gedaan te Brussel, op zesentwintig april tweeduizend en twee.
x x x
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritai-
re comités, vraagt de Nationale Arbeidsraad dat deze overeenkomst bij koninklijk besluit algemeen verbindend wordt
verklaard.
-----------------------
c.a.o. 81/15. 26.4.2002
```

### nar-cao-81-binding-royal-decree-2002 p-e502120f24cf2a0a2b96c9e0 (cited by lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4, lk-3e26750c-3862-4998-a4df-0f468e39f90d, lk-8164fa99-86e9-4bcc-ad15-621143253fd6, lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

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
Inhoudstafel van 29 juni 2002
Numac : 2002012699
2002012699
```

### nar-cao-81-binding-royal-decree-2002 p-65f8e27b19feeee303d8e051 (cited by lk-3e26750c-3862-4998-a4df-0f468e39f90d, lk-8164fa99-86e9-4bcc-ad15-621143253fd6)

```text
Art. 6. In principe mag de controle op de elektronische on-linecommunicatiegegevens geen inmenging in de persoonlijke levenssfeer van de werknemer tot gevolg hebben.
Als de controle toch een inmenging in de persoonlijke levenssfeer van de werknemer tot gevolg heeft, moet deze inmenging tot een minimum beperkt worden.
Commentaar
a . De in dit artikel opgesomde beginselen houden in dat alleen worden verwerkt en hier meer bepaald met het oog op een controle worden verzameld, de elektronische on-linecommunicatiegegevens die noodzakelijk zijn voor de controle, d.w.z. de gegevens die gezien het gerechtvaardigde doel van de controle, een zo gering mogelijke inmenging in de persoonlijke levenssfeer van de werknemer tot gevolg hebben.
b . Het gaat meer bepaald in het kader van de toepassing van dit artikel om het verzamelen van globale gegevens van de onderneming. De procedure voor de verwerking of de individualisering van deze gegevens wordt niet hier, maar wel in afdeling II van deze overeenkomst behandeld.
In de praktijk gaat het hier bijvoorbeeld om :
- wat de controle op internetsites betreft, het verzamelen van de gegevens over de duur van de aansluiting per werkpost en niet de individualisering van de bezochte sites, wat wordt geregeld in afdeling II;
- wat de controle op het gebruik van de elektronische post betreft, het verzamelen van gegevens over het aantal per werkpost uitgaande berichten en het volume ervan en niet de identificatie van de werknemer die ze verstuurt, wat wordt geregeld in afdeling II.
3. Procedurevoorwaarden
a . Informatie
1) Collectieve informatie
```

### nar-cao-81-binding-royal-decree-2002 p-6a51b508aba02305da7593ff (cited by lk-3e26750c-3862-4998-a4df-0f468e39f90d, lk-8164fa99-86e9-4bcc-ad15-621143253fd6)

```text
Art. 7. § 1. De werkgever die een systeem voor controle op elektronische on-linecommunicatiegegevens wil installeren, licht de ondernemingsraad in over alle aspecten van de controle, als bedoeld in artikel 9, § 1 van deze overeenkomst, in overeenstemming met de bepalingen van de collectieve arbeidsovereenkomst nr. 9 van 9 maart 1972 houdende ordening van de in de Nationale Arbeidsraad gesloten nationale akkoorden en collectieve arbeidsovereenkomsten betreffende de ondernemingsraden.
```

### nar-cao-81-binding-royal-decree-2002 p-381e29ca93aa1943340af182 (cited by lk-3e26750c-3862-4998-a4df-0f468e39f90d)

```text
§ 2. Als er geen ondernemingsraad is, wordt deze informatie verstrekt aan het comité voor preventie en bescherming op het werk of, bij ontstentenis ervan, aan de vakbondsafvaardiging of, bij ontstentenis ervan, aan de werknemers.
2) Individuele informatie
```

### nar-cao-81-binding-royal-decree-2002 p-2a11f79fceb378af31ddc126 (cited by lk-3e26750c-3862-4998-a4df-0f468e39f90d)

```text
Art. 8. § 1. Wanneer een systeem voor controle op elektronische on-linecommunicatiegegevens wordt geïnstalleerd, licht de werkgever de betrokken werknemers in over alle aspecten van de controle, als bedoeld in artikel 9, §§ 1 en 2.
```

### nar-cao-81-binding-royal-decree-2002 p-ec388b01ec3915e6131d4482 (cited by lk-3e26750c-3862-4998-a4df-0f468e39f90d)

```text
§ 2. De informatie moet effectief, begrijpelijk en bijgewerkt zijn. De keuze van de informatiedrager wordt aan de werkgever overgelaten.
```

### nar-cao-81-binding-royal-decree-2002 p-e7b73a08cd0fce3d80707a84 (cited by lk-3e26750c-3862-4998-a4df-0f468e39f90d)

```text
§ 3. Deze informatie ontslaat de partijen niet van de verplichting dat ze de overeenkomsten te goeder trouw moeten uitvoeren.
Commentaar
De in § 2 van dit artikel bedoelde informatie kan bijvoorbeeld worden verstrekt :
- in het kader van algemene instructies (circulaires, aanplakking, enz.);
- door vermelding in het arbeidsreglement;
- door vermelding in de individuele arbeidsovereenkomst;
- door instructies bij ieder gebruik van de instrumenten (boodschappen op het scherm wanneer de werkpost wordt aangezet en/of bepaalde programma's worden geactiveerd).
Uiteraard blijft voor § 2 van dit artikel de desbetreffende regelgeving gelden volgens welke verplichte vermeldingen in het arbeidsreglement moeten worden opgenomen, bijvoorbeeld wat de straffen betreft.
3) Inhoud van de informatie
```

### nar-cao-81-online-communication-monitoring p-496ca81c2184eded7e3167b4 (context by lk-3e26750c-3862-4998-a4df-0f468e39f90d)

```text
§ 1. Wanneer een systeem voor controle op elektronische on-linecommunicatiegegevens wordt
geïnstalleerd, licht de werkgever de betrokken werknemers in over alle aspecten van de con-
trole, als bedoeld in artikel 9, §§ 1 en 2.
```

### nar-cao-81-online-communication-monitoring p-4a03fb3ba8f26a5627213124 (cited by lk-3e26750c-3862-4998-a4df-0f468e39f90d)

```text
§ 2. De informatie moet effectief, begrijpelijk en bijgewerkt zijn. De keuze van de informatiedra-
ger wordt aan de werkgever overgelaten.
```

### nar-cao-81-online-communication-monitoring p-f5707748ff1e1b1df56b5298 (cited by lk-3e26750c-3862-4998-a4df-0f468e39f90d)

```text
§ 3. Deze informatie ontslaat de partijen niet van de verplichting dat ze de overeenkomsten te
goeder trouw moeten uitvoeren.
c.a.o. 81/11. 26.4.2002
Commentaar
De in § 2 van dit artikel bedoelde informatie kan bijvoorbeeld worden verstrekt:
- in het kader van algemene instructies (circulaires, aanplakking, enz.);
- door vermelding in het arbeidsreglement;
- door vermelding in de individuele arbeidsovereenkomst;
- door instructies bij ieder gebruik van de instrumenten (boodschappen op het scherm wanneer de
werkpost wordt aangezet en/of bepaalde programma's worden geactiveerd).
Uiteraard blijft voor § 2 van dit artikel de desbetreffende regelgeving gelden volgens welke ver-
plichte vermeldingen in het arbeidsreglement moeten worden opgenomen, bijvoorbeeld wat de
straffen betreft.
3) Inhoud van de informatie
```

### nar-cao-81-binding-royal-decree-2002 p-273bf39765bbf7383e4321b5 (cited by lk-3e26750c-3862-4998-a4df-0f468e39f90d)

```text
Art. 9. § 1. De collectieve en individuele informatie als bedoeld in de artikelen 7 en 8 slaat op de volgende aspecten van de controle op de elektronische on-linecommunicatiegegevens :
- het controlebeleid en de prerogatieven van de werkgever en het toezichthoudend personeel;
- de nagestreefde doelstelling(en);
- het feit of persoonsgegevens al dan niet worden bewaard, de plaats en de duur van bewaring;
- het al dan niet permanente karakter van de controle.
```

### nar-cao-81-online-communication-monitoring p-29bfc38727485614a4da0901 (context by lk-3e26750c-3862-4998-a4df-0f468e39f90d)

```text
Artikel 9
```

### nar-cao-81-binding-royal-decree-2002 p-84b58fb86729ca780a32263c (cited by lk-3e26750c-3862-4998-a4df-0f468e39f90d)

```text
§ 2. Bovendien slaat de individuele informatie als bedoeld in artikel 8 op :
- het gebruik van de instrumenten die de werknemer voor de uitvoering van zijn werk ter beschikking worden gesteld, inclusief de beperkingen wat het gebruik in het kader van de functie betreft;
- de rechten, plichten, verplichtingen van de werknemers en de eventuele verboden inzake het gebruik van de elektronische on-linecommunicatiemiddelen van de onderneming;
- de in het arbeidsreglement bepaalde straffen wanneer de regels niet in acht worden genomen.
Commentaar
De in dit artikel bedoelde informatie heeft tot doel de transparantie met betrekking tot de controle op de elektronische on-linecommunicatiegegevens te vergroten en een dialoog mogelijk te maken tussen de werkgever en de door hem tewerkgestelde werknemers, individueel genomen, opdat het toezicht in een vertrouwensklimaat kan worden ingesteld.
b . Raadpleging
```

### nar-cao-81-online-communication-monitoring p-c0a5056c9099557200ab9e91 (context by lk-3e26750c-3862-4998-a4df-0f468e39f90d)

```text
§ 1. De collectieve en individuele informatie als bedoeld in de artikelen 7 en 8 slaat op de volgen-
de aspecten van de controle op de elektronische on-linecommunicatiegegevens :
- het controlebeleid en de prerogatieven van de werkgever en het toezichthoudend perso-
neel;
- de nagestreefde doelstelling(en);
- het feit of persoonsgegevens al dan niet worden bewaard, de plaats en de duur van bewa-
ring;
- het al dan niet permanente karakter van de controle.
```

### nar-cao-81-online-communication-monitoring p-b357bd1fe5587487a9257517 (cited by lk-3e26750c-3862-4998-a4df-0f468e39f90d)

```text
§ 2. Bovendien slaat de individuele informatie als bedoeld in artikel 8 op :
- het gebruik van de instrumenten die de werknemer voor de uitvoering van zijn werk ter be-
schikking worden gesteld, inclusief de beperkingen wat het gebruik in het kader van de
functie betreft;
- de rechten, plichten, verplichtingen van de werknemers en de eventuele verboden inzake
het gebruik van de elektronische on-linecommunicatiemiddelen van de onderneming;
- de in het arbeidsreglement bepaalde straffen wanneer de regels niet in acht worden geno-
men.
Commentaar
De in dit artikel bedoelde informatie heeft tot doel de transparantie met betrekking tot de controle
op de elektronische on-linecommunicatiegegevens te vergroten en een dialoog mogelijk te maken
tussen de werkgever en de door hem tewerkgestelde werknemers, individueel genomen, opdat het
toezicht in een vertrouwensklimaat kan worden ingesteld.
c.a.o. 81/12. 26.4.2002
b. Raadpleging
```

### nar-cao-81-online-communication-monitoring p-83a474610ee89b321161e963 (cited by lk-3e26750c-3862-4998-a4df-0f468e39f90d, lk-8164fa99-86e9-4bcc-ad15-621143253fd6, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
Het enige doel van de collectieve arbeidsovereenkomst is ervoor te zorgen dat de persoonlijke levenssfeer van de
werknemer wordt geëerbiedigd bij het verzamelen van elektronische on-linecommunicatiegegevens op de werk-
plek om ze te controleren en te verwerken zodat ze aan een werknemer kunnen worden toegeschreven.
De collectieve arbeidsovereenkomst bevat dan ook enkel en alleen de normen die nodig zijn om deze doelstel-
ling te bereiken.
Deze basisnormen kunnen op sector- en/of ondernemingsniveau worden verduidelijkt, aangevuld en/of aange-
past rekening houdend met de specifieke situatie.
Zij doen dus evenmin afbreuk aan de toepassing van gunstiger bepalingen die reeds op deze niveaus zijn vastge-
steld.
...en die de noodzakelijke regels vaststelt om de grondwettelijke en wettelijke rechtsnormen te verduidelijken.
De collectieve arbeidsovereenkomst bevestigt de beginselen van de voornoemde wet van 8 december 1992. Zij
bepaalt hoe de finaliteits-, proportionaliteits- en transparantiebeginselen in het kader van de dienstbetrekking
moeten worden toegepast, in de eerste plaats ten aanzien van de installatie van de controle.
- Wat het finaliteitsbeginsel betreft, geeft zij een limitatieve lijst van de doelstellingen waarvoor de controle van
de werkgever op de elektronische on-linecommunicatiegegevens is toegestaan.
Opgemerkt dient te worden, dat geen onderscheid wordt gemaakt naar gelang het al dan niet permanente ka-
rakter van de controle. Aangezien de controlefunctie nagenoeg onlosmakelijk verbonden is met de netwerk-
systemen waarlangs elektronische communicatiegegevens worden overgebracht, is gebleken dat dit onder-
scheid kunstmatig kan zijn en de voorkeur ging uit naar de verwerking zelf, waarvoor de overeenkomst duide-
lijk de grenzen vastlegt ten aanzien van de inhoud van de gegevens.
```

### nar-cao-81-binding-royal-decree-2002 p-c76146d76baeac716b7404ce (cited by lk-8164fa99-86e9-4bcc-ad15-621143253fd6, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
Art. 3. De ondertekenende partijen bevestigen de volgende beginselen :
- de werknemers erkennen het beginsel volgens hetwelk de werkgever het recht heeft controle uit te oefenen op het werkinstrument en op het gebruik dat de werknemer ervan maakt in het kader van de uitvoering van zijn contractuele verplichtingen, ook wanneer dit gebruik binnen de persoonlijke levenssfeer valt, rekening houdend met de in deze overeenkomst bepaalde toepassingsregels;
- de werkgevers eerbiedigen het recht van de werknemers op bescherming van hun persoonlijke levenssfeer in het kader van de dienstbetrekking en de rechten en verplichtingen die er voor iedere partij uit voortvloeien.
HOOFDSTUK IV. - Toepassingsregels
Afdeling I. - Regels voor de controle op de elektronische on-linecommunicatiegegevens
Onderafdeling 1. - Algemene bepalingen
```

### nar-cao-81-binding-royal-decree-2002 p-f2f73cbd40137e34195d4746 (cited by lk-8164fa99-86e9-4bcc-ad15-621143253fd6, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
Art. 4. De controle op de elektronische on-linecommunicatiegegevens wordt slechts toegestaan voorzover voldaan wordt aan de finaliteits- en proportionaliteitsbeginselen als bepaald in de punten 1 en 2 van onderafdeling 2 verderop, alsook aan het transparantiebeginsel, zoals gewaarborgd door de procedurevoorwaarden in punt 3 van dezelfde onderafdeling.
Commentaar
De werkgever heeft de mogelijkheid controle te verrichten op persoonlijke elektronische on-linecommunicatiegegevens, voor een of meer doeleinden die door deze overeenkomst als gerechtvaardigd worden erkend.
Onderafdeling 2. - Beginselen
1. Finaliteitsbeginsel
```

### nar-cao-81-binding-royal-decree-2002 p-04d68e6dd5c6305f506429f2 (cited by lk-8164fa99-86e9-4bcc-ad15-621143253fd6)

```text
Art. 5. § 1. De controle op de elektronische on-linecommunicatiegegevens is maar toegestaan mits een of meer van de volgende doeleinden worden nagestreefd :
1° het voorkomen van ongeoorloofde of lasterlijke feiten, feiten die strijdig zijn met de goede zeden of de waardigheid van een andere persoon kunnen schaden;
2°de bescherming van de economische, handels- en financiële belangen van de onderneming die vertrouwelijk zijn alsook het tegengaan van ermee in strijd zijnde praktijken;
3° de veiligheid en/of de goede technische werking van de IT-netwerksystemen van de onderneming, met inbegrip van de controle op de kosten die ermee gepaard gaan alsook de fysieke bescherming van de installaties van de onderneming;
4° het te goeder trouw naleven van de in de onderneming geldende beginselen en regels voor het gebruik van on-linetechnologieën.
```

### nar-cao-81-binding-royal-decree-2002 p-6cc4cbfba565a5496fc0b564 (cited by lk-8164fa99-86e9-4bcc-ad15-621143253fd6)

```text
§ 2. De werkgever omschrijft duidelijk en expliciet de doelstelling(en) van de controle.
Commentaar
a . Ongeoorloofde of lasterlijke feiten, feiten die strijdig zijn met de goede zeden of de waardigheid van een andere persoon kunnen schaden, als bedoeld in § 1, 1° van dit artikel, kunnen met name bestaan in het kraken van computers, waaronder het op ongeoorloofde wijze kennis nemen van elektronische on-linecommunicatiegegevens inzake personeelsbeheer of vertrouwelijke medische bestanden of nog het raadplegen van pornografische of pedofiele sites alsook van sites die aanzetten tot discriminatie, rassenscheiding, haat of geweld jegens een groep, een gemeenschap of de leden ervan, wegens ras, huidskleur, afkomst, religie of nationale of etnische afstamming van deze leden of van sommigen onder hen.
De praktijken die in strijd zijn met de financiële, economische en handelsbelangen van de onderneming, als bedoeld in § 1, 2° van dit artikel, kunnen met name de vorm aannemen van afbrekende reclame als bepaald in artikel 23, 6° van de wet van 14 juli 1991 betreffende de handelspraktijken en de voorlichting en bescherming van de consument, verspreiding van bestanden en schending van zakengeheimen, met inbegrip van onderzoek en ontwikkeling, productieprocessen en alle mogelijke vertrouwelijke gegevens.
b . Paragraaf 2 van dit artikel laat de mogelijkheid onverlet om controles op elektronische on-linecommunicatiegegevens uit te voeren voor opleidingsdoeleinden, vermits het hier niet om toezicht gaat.
In geval van geheim toezicht op de elektronische on-linecommunicatiegegevens zijn de bepalingen van het Strafwetboek van toepassing en deze vorm van toezicht kan alleen worden ingevoerd in overeenstemming met de voorschriften van het Wetboek van Strafvordering.
2. Proportionaliteitsbeginsel
```

### nar-cao-81-online-communication-monitoring p-b446153004923f5d9b320696 (context by lk-8164fa99-86e9-4bcc-ad15-621143253fd6)

```text
van het Strafwetboek van toepassing en deze vorm van toezicht kan alleen worden ingevoerd in over-
eenstemming met de voorschriften van het Wetboek van Strafvordering.
2. Proportionaliteitsbeginsel
```

### nar-cao-81-online-communication-monitoring p-af0e72daff554aa47cc11e5d (cited by lk-8164fa99-86e9-4bcc-ad15-621143253fd6)

```text
Artikel 6
In principe mag de controle op de elektronische on-linecommunicatiegegevens geen inmenging in de per-
soonlijke levenssfeer van de werknemer tot gevolg hebben.
Als de controle toch een inmenging in de persoonlijke levenssfeer van de werknemer tot gevolg heeft, moet
deze inmenging tot een minimum beperkt worden.
c.a.o. 81/10. 26.4.2002
Commentaar
a. De in dit artikel opgesomde beginselen houden in dat alleen worden verwerkt en hier meer bepaald met
het oog op een controle worden verzameld, de elektronische on-linecommunicatiegegevens die nood-
zakelijk zijn voor de controle, d.w.z. de gegevens die gezien het gerechtvaardigde doel van de controle,
een zo gering mogelijke inmenging in de persoonlijke levenssfeer van de werknemer tot gevolg heb-
ben.
b. Het gaat meer bepaald in het kader van de toepassing van dit artikel om het verzamelen van globale
gegevens van de onderneming. De procedure voor de verwerking of de individualisering van deze ge-
gevens wordt niet hier, maar wel in afdeling II van deze overeenkomst behandeld.
In de praktijk gaat het hier bijvoorbeeld om :
- wat de controle op internetsites betreft, het verzamelen van de gegevens over de duur van de aanslui-
ting per werkpost en niet de individualisering van de bezochte sites, wat wordt geregeld in afdeling
II;
- wat de controle op het gebruik van de elektronische post betreft, het verzamelen van gegevens over
```

### nar-cao-81-online-communication-monitoring p-666832e17ed37836da516e74 (context by lk-8164fa99-86e9-4bcc-ad15-621143253fd6)

```text
het aantal per werkpost uitgaande berichten en het volume ervan en niet de identificatie van de
werknemer die ze verstuurt, wat wordt geregeld in afdeling II.
3. Procedurevoorwaarden
a. Informatie
1) Collectieve informatie
```

### nar-cao-81-online-communication-monitoring p-e40040d827cef9b4ca8364b5 (cited by lk-8164fa99-86e9-4bcc-ad15-621143253fd6, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
nomische overheidsbedrijven en de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer
ten opzichte van de verwerking van persoonsgegevens van toepassing zijn en blijven, met name wat de voor-
noemde bepalingen betreft, zonder dat ze in de collectieve arbeidsovereenkomst moeten worden gepreciseerd.
Ten slotte blijven de beginselen van de artikelen 16, 17 en 18 van de wet van 3 juli 1978 betreffende de arbeids-
overeenkomsten bij uitstek gelden als de uitdrukking van de verplichtingen van de werknemer en de werkgever
in het kader van de dienstbetrekking. Uiteraard moet de collectieve arbeidsovereenkomst worden opgevat met
naleving van deze grondregels.
...die maar één aspect regelt, namelijk de waarborging van het recht op bescherming van de persoonlijke le-
venssfeer van de werknemer wanneer op zijn werkplek elektronische communicatiegegevens worden verza-
meld om ze te controleren en te verwerken zodat ze aan een werknemer kunnen worden toegeschreven...
Er moet in de eerste plaats worden gewezen op het feit dat de collectieve arbeidsovereenkomst niet de regels
vaststelt voor de toegang tot en/of het gebruik van de elektronische on-linecommunicatiemiddelen in de onder-
neming.
De vaststelling van deze regels behoort tot de prerogatieven van de werkgever.
c.a.o. 81/3. 26.4.2002
De in de Nationale Arbeidsraad vertegenwoordigde werknemers- en werkgeversorganisaties laten dus de eventu-
eel in de ondernemingen bestaande praktijken onverlet, met name wanneer de werkgever bij het vaststellen van
deze regels de werknemers en/of hun vertegenwoordigers inlicht en zelfs raadpleegt.
De overeenkomst heeft geen betrekking op en doet dus evenmin afbreuk aan de in de onderneming bestaande
regels en praktijken wat de uitoefening van de vakbondsactiviteiten betreft.
```

### nar-cao-81-binding-royal-decree-2002 p-78cf3fa0aefee4554cc23550 (cited by lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d)

```text
Art. 16. § 1. De individualisering van de elektronische on-linecommunicatiegegevens is maar toegestaan mits een voorafgaande voorlichtingsfase in acht wordt genomen wanneer de controle de in artikel 5, § 1, 4° vermelde doelstelling nastreeft.
```

### nar-cao-81-binding-royal-decree-2002 p-d09463ec36810e0f0a18934e (cited by lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab)

```text
§ 2. De voorlichting als bedoeld in § 1 heeft tot doel de werknemer(s) op een duidelijke en begrijpelijke wijze in te lichten over het bestaan van de onregelmatigheid en over het feit dat de elektronische on-linecommunicatiegegevens geïndividualiseerd zullen worden wanneer opnieuw een dergelijke onregelmatigheid wordt vastgesteld.
Commentaar
De in § 2 van dit artikel bedoelde voorlichting moet erin bestaan dat de in de onderneming vastgestelde beginselen en regels in herinnering worden gebracht of worden gepreciseerd, zodat een nieuwe onregelmatigheid van dezelfde aard voorkomen wordt.
```

### nar-cao-81-binding-royal-decree-2002 p-231bc430723975e6d2fa8480 (cited by lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab)

```text
Art. 17. § 1. De werknemer die bij toepassing van de procedure van indirecte individualisering als bedoeld in artikel 16 verantwoordelijk wordt gesteld voor een onregelmatigheid bij het gebruik van de elektronische on-linecommunicatiemiddelen, wordt door de werkgever uitgenodigd voor een gesprek.
Dit gesprek heeft plaats voor iedere beslissing of evaluatie die de werknemer individueel kan raken.
Het gesprek heeft tot doel de werknemer de kans te bieden zijn bezwaren met betrekking tot de voorgenomen beslissing of evaluatie uiteen te zetten en het gebruik van de hem ter beschikking gestelde elektronische on-linecommunicatiemiddelen te rechtvaardigen.
```

### nar-cao-81-online-communication-monitoring p-69d60f8f3c07577ad5efc31f (context by lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d)

```text
§ 1. De individualisering van de elektronische on-linecommunicatiegegevens is maar toegestaan mits
een voorafgaande voorlichtingsfase in acht wordt genomen wanneer de controle de in artikel 5, § 1,
4° vermelde doelstelling nastreeft.
```

### nar-cao-81-online-communication-monitoring p-38eac210f2e1a728b6cae33b (cited by lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d)

```text
§ 2. De voorlichting als bedoeld in § 1 heeft tot doel de werknemer(s) op een duidelijke en begrijpelijke
wijze in te lichten over het bestaan van de onregelmatigheid en over het feit dat de elektronische
on-linecommunicatiegegevens geïndividualiseerd zullen worden wanneer opnieuw een dergelijke
onregelmatigheid wordt vastgesteld.
Commentaar
De in § 2 van dit artikel bedoelde voorlichting moet erin bestaan dat de in de onderneming vastgestelde
beginselen en regels in herinnering worden gebracht of worden gepreciseerd, zodat een nieuwe onregel-
matigheid van dezelfde aard voorkomen wordt.
c.a.o. 81/14. 26.4.2002
```

### nar-cao-81-online-communication-monitoring p-66e6761394c800311356818a (context by lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d)

```text
Artikel 17
```

### nar-cao-81-binding-royal-decree-2002 p-ddce91405a04f155eb26473a (context by lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d, lk-d5b958d4-79cc-40e5-8574-5932b00c1aab, lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
Overwegende dat voor de uitvoering van de beginselen van de voornoemde wet van 21 maart 1991 op het stuk van de arbeidsverhoudingen aangepaste bijzondere toepassingsregels nodig zijn;
Overwegende dat de ondertekenende partijen vinden dat de materie van de controle op de elektronische on-linecommunicatiegegevens op de werkplek tot de autonomie van de sociale gesprekspartners behoort;
Overwegende dat deze materie bijgevolg moet worden geregeld in een collectieve arbeidsovereenkomst die de smeltkroes zal zijn van deze specifieke garanties en bijzondere toepassingsregels;
Hebben de navolgende interprofessionele organisaties van werkgevers en van werknemers :
- het Verbond van Belgische Ondernemingen;
- de nationale middenstandsorganisaties erkend overeenkomstig de wetten betreffende de organisatie van de Middenstand, gecoördineerd op 28 mei 1979;
- de Boerenbond;
- "la Fédération wallonne de l'Agriculture";
- het Algemeen Christelijk Vakverbond van België;
- het Algemeen Belgisch Vakverbond;
- de Algemene Centrale der Liberale Vakbonden van België,
op 26 april 2002 in de Nationale Arbeidsraad de volgende collectieve arbeidsovereenkomst gesloten.
HOOFDSTUK I. - Draagwijdte
```

### nar-cao-81-online-communication-monitoring p-7c728b7b28bc5fc8f99faab0 (context by lk-d5b958d4-79cc-40e5-8574-5932b00c1aab)

```text
artikel 16 verantwoordelijk wordt gesteld voor een onregelmatigheid bij het gebruik van de elek-
tronische on-linecommunicatiemiddelen, wordt door de werkgever uitgenodigd voor een gesprek.
Dit gesprek heeft plaats voor iedere beslissing of evaluatie die de werknemer individueel kan ra-
ken.
Het gesprek heeft tot doel de werknemer de kans te bieden zijn bezwaren met betrekking tot de
voorgenomen beslissing of evaluatie uiteen te zetten en het gebruik van de hem ter beschikking ge-
stelde elektronische on-linecommunicatiemiddelen te rechtvaardigen.
```

### nar-cao-81-binding-royal-decree-2002 p-b4896a59299c131116f7665c (cited by lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereenkomst heeft tot doel het grondrecht van de werknemers op de eerbiediging van hun persoonlijke levenssfeer in het kader van de dienstbetrekking te waarborgen door, rekening houdend met de behoeften voor een goede werking van de onderneming, te bepalen voor welke doeleinden en onder welke proportionaliteits- en transparantievoorwaarden een controle op de elektronische on-linecommunicatiegegevens kan worden geïnstalleerd en volgens welke regels de individualisering van deze gegevens is toegestaan.
Zij doet geen afbreuk aan gunstiger bepalingen op het niveau van de paritaire comités en de ondernemingen.
```

### nar-cao-81-binding-royal-decree-2002 p-aff830256e4db33de90b4a7c (cited by lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
§ 2. Deze collectieve arbeidsovereenkomst heeft geen betrekking op de regels voor de toegang tot en/of het gebruik van de elektronische on-linecommunicatiemiddelen van de onderneming, welke regels het prerogatief van de werkgever zijn. Deze overeenkomst laat dus de eventueel in de ondernemingen geldende regels en praktijken op het gebied van voorlichting en zelfs raadpleging onverlet.
Zij doet evenmin afbreuk aan de in de ondernemingen bestaande regels en praktijken wat de uitoefening van de vakbondsactiviteiten betreft.
Commentaar
Deze collectieve arbeidsovereenkomst ligt in de sfeer van artikel 109ter D van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven en de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens; zij heeft met betrekking tot de controle op de elektronische on-linecommunicatiegegevens die onder het toepassingsgebied ervan valt, alleen tot doel de toepassing van deze wetten in het kader van de dienstbetrekking te waarborgen en de beginselen ervan te concretiseren, inzonderheid de beginselen bepaald in de wet van 8 december 1992, namelijk het finaliteitsbeginsel, het proportionaliteitsbeginsel en het transparantiebeginsel.
Zij heeft tot doel een strikt evenwicht tot stand te brengen tussen deze beginselen van de voornoemde wetten van 21 maart 1991 en 8 december 1992, die als essentiële garanties worden beschouwd voor de bescherming van de persoonlijke levenssfeer van de werknemer op de werkplek, en de prerogatieven die het de werkgever mogelijk maken de goede werking van de onderneming te waarborgen.
HOOFDSTUK II. - Definitie
```

### nar-cao-81-binding-royal-decree-2002 p-d34f2cde0bb3b638bbe795f7 (cited by lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
Art. 2. Voor de toepassing van deze collectieve arbeidsovereenkomst wordt onder elektronische on-linecommunicatiegegevens verstaan, de elektronische on-linecommunicatiegegevens s.l. ongeacht de drager via welke een en ander door een werknemer wordt overgebracht of ontvangen in het kader van de dienstbetrekking.
Commentaar
Deze collectieve arbeidsovereenkomst wil een kader vaststellen dat ruim genoeg is om alle on-linetechnologieën te omvatten, rekening houdend met de toenemende verwevenheid en de snelle ontwikkeling van deze technologieën en de drager die wordt gebruikt. Zij is dan ook van toepassing ongeacht deze drager.
Zij viseert bovendien de elektronische on-linecommunicatie, zowel intern als extern.
HOOFDSTUK III. - Verbintenis van de partijen
```

### nar-cao-81-binding-royal-decree-2002 p-c3197c97e6e3a82af1be81cf (context by lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
* Artikel 5 bepaalt de gevallen waarin de verwerking van persoonsgegevens is toegestaan.
* Artikel 4 stelt de voorwaarden vast waaraan deze verwerking moet voldoen :
« § 1. Persoonsgegevens dienen :
1° eerlijk en rechtmatig te worden verwerkt;
2° voor welbepaalde, uitdrukkelijk omschreven en gerechtvaardigde doeleinden te worden verkregen en niet verder te worden verwerkt op een wijze die, rekening houdend met alle relevante factoren, met name met de redelijke verwachtingen van de betrokkene en met de toepasselijke wettelijke en reglementaire bepalingen, onverenigbaar is met die doeleinden. (...);
3° toereikend, terzake dienend en niet overmatig te zijn, uitgaande van de doeleinden waarvoor zij worden verkregen of waarvoor zij verder worden verwerkt. (...)
```

### nar-cao-81-binding-royal-decree-2002 p-837549a839dd17c7e5e43f53 (context by lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89)

```text
Wanneer deze controle betrekking heeft op persoonsgegevens moet een en ander verenigbaar zijn met de basisnormen die het recht voor elk individu op de eerbiediging van zijn persoonlijke levenssfeer waarborgen.
Gezien het specifieke karakter van de dienstbetrekking hebben de in de Nationale Arbeidsraad vertegenwoordigde werknemers- en werkgeversorganisaties besloten na te gaan in hoeverre deze basisnormen niet moeten worden verduidelijkt zodat ze effectief toegepast kunnen worden in de onderneming.
Hiervoor zijn ze uitgegaan van het recht dat in deze materie van toepassing is en hebben ze dus eerst het positieve recht grondig geanalyseerd.
Vervolgens hebben ze onderzocht hoe concreet een meerwaarde kan worden gegeven aan de wettelijke bepalingen die in België van kracht zijn.
... die uitmondt in een omstandige analyse van het rechtskader...
... op internationaal en Europees niveau...
Uit de analyse van de Nationale Arbeidsraad blijkt dat op internationaal en Europees niveau bijzondere aandacht werd geschonken aan het opstellen van regels tot bescherming van de persoonsgegevens.
Op internationaal niveau heeft de raad van bestuur van de IAO tijdens zijn 267ste zitting in november 1996 een verzameling van praktische richtlijnen aangenomen betreffende de bescherming van de persoonsgegevens van de werknemers. De Nationale Arbeidsraad heeft ter voorbereiding hiervan op 23 juli 1996 advies nr. 1.160 uitgebracht.
Op Europees niveau kan in het bijzonder worden gewezen op :
- artikel 8 van het Europees Verdrag tot bescherming van de rechten van de mens, dat voorziet in het beginsel dat eenieder recht heeft op eerbiediging van zijn privé-leven, zijn gezinsleven, zijn huis en zijn briefwisseling;
- de Europese richtlijn nr. 95/46 van het Europees Parlement en de Raad van 24 oktober 1995 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens.
... en ook op Belgisch niveau...
Een aantal instrumenten die in het Belgische rechtssysteem zijn aangenomen hebben rechtstreeks betrekking op de eerbiediging van de persoonlijke levenssfeer en liggen in de natuurlijke sfeer van de desbetreffende internationale en Europese bepalingen en zijn er in sommige gevallen zelfs de concretisering van.
Het betreft meer bepaald :
- artikel 22 van de Grondwet dat bepaalt dat "ieder recht heeft op eerbiediging van zijn privé-leven en zijn gezinsleven, behoudens in de gevallen en onder de voorwaarden door de wet bepaald".
- de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven, i.c. artikel 109ter D inzake de geheimhouding van telecommunicatie.
Dit artikel verbiedt derden kennis te nemen en gebruik te maken van gegevens die door telecommunicatie worden overgebracht, behoudens toestemming van alle personen die bij de communicatie betrokken zijn.
- de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens.
Via de wijzigingen die de wet van 11 december 1998 in deze wetgeving heeft aangebracht, werd de voornoemde Europese richtlijn nr. 95/46 van 24 oktober 1995 omgezet.
De wet stelt voornamelijk de algemene voorwaarden vast waaronder de verwerking van persoonsgegevens is toegestaan.
```

### nar-cao-98bis-binding-royal-decree p-c645a61b5706043d231463a8 (context by lk-94e7144e-621f-4435-9685-b63fd5a5b392)

```text
Art. 3. In artikel 6, § 3, eerste alinea van dezelfde collectieve arbeidsovereenkomst worden de woorden "of vakantiegeld" opgeheven en wordt de zin verder aangevuld als volgt : "of het aantal dagen tijdens welke de uitvoering van de arbeidsovereenkomst is geschorst ingevolge artikel 28, 1°, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten"
Commentaar
De dagen tijdens welke de uitvoering van de arbeidsovereenkomst is geschorst ingevolge artikel 28, 1°, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, worden geacht de periodes te omvatten die gedekt zijn door een jeugdvakantie-uitkering of een seniorvakantie-uitkering.
```

### nar-cao-98bis-binding-royal-decree p-931175570bd6c4dd2ebc1dda (cited by lk-94e7144e-621f-4435-9685-b63fd5a5b392)

```text
Art. 4. Tussen de hoofdstukken V en VI van dezelfde collectieve arbeidsovereenkomst wordt een hoofdstuk Vbis ingevoegd met een artikel 6bis.
"HOOFDSTUK Vbis. - Bijzondere betalingswijzen
```

### nar-cao-98bis-binding-royal-decree p-0f5f516315c3c3dbf240a331 (cited by lk-94e7144e-621f-4435-9685-b63fd5a5b392)

```text
Art. 6bis. Wanneer voor de referteperiode waarvoor ecocheques worden toegekend, het totale bedrag van die ecocheques minder dan 10 EUR bedraagt, kan de werkgever naar keuze die ecocheques effectief afgeven of dat bedrag, verhoogd met 50 pct., toevoegen aan het loon."
```

### nar-cao-98bis-binding-royal-decree p-a223af9fdb541f796edc7bd8 (context by lk-94e7144e-621f-4435-9685-b63fd5a5b392)

```text
Art. 5. De lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, welke lijst bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques is gevoegd, wordt vervangen door de lijst die als bijlage bij deze collectieve arbeidsovereenkomst is opgenomen.
```

### nar-cao-98bis-binding-royal-decree p-0325a09598a7521f177c334c (context by lk-94e7144e-621f-4435-9685-b63fd5a5b392)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
24 MAART 2011. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98bis-binding-royal-decree p-8f064015c3def3e5ce308fdd (cited by lk-94e7144e-621f-4435-9685-b63fd5a5b392)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98bis-binding-royal-decree p-76449a3798067eaa40976d30 (context by lk-94e7144e-621f-4435-9685-b63fd5a5b392)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 24 maart 2011.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
(Overeenkomst geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques;
Overwegende dat een aantal punten van de voornoemde collectieve arbeidsovereenkomst nr. 98 moeten worden verduidelijkt;
Overwegende dat daarnaast de lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, bevestigd dient te worden en dat er een aantal verduidelijkingen in aangebracht moeten worden om ervoor te zorgen dat die lijst in de praktijk wordt nageleefd;
```

### nar-cao-98bis-binding-royal-decree p-43b41a0812ed56aa7fc19e24 (cited by lk-94e7144e-621f-4435-9685-b63fd5a5b392)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011, met uitzondering van de artikelen 2 en 3, die van toepassing zijn op de ecocheques die vanaf 1 januari 2011 worden afgegeven.
Zij heeft dezelfde geldigheidsduur en kan volgens dezelfde termijnen en nadere regels worden opgezegd als de collectieve arbeidsovereenkomst die ze wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 24 maart 2011.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
Bijlage 1 aan de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
LIJST VAN ECOLOGISCHE PRODUCTEN EN DIENSTEN DIE MET ECOCHEQUES AANGEKOCHT KUNNEN WORDEN
I. Energiebesparing
A. Aankoop en/of plaatsing (door geregistreerde aannemers) van producten en diensten die voldoen aan de criteria van de in artikel 145, 24°, van het Wetboek Inkomstenbelastingen bepaalde federale fiscale verminderingen met het oog op energiebesparing;
B. Producten en diensten die in een van de Gewesten op 30 september 2010 of later in aanmerking komen voor regionale subsidies in het kader van het beleid inzake rationeel energiegebruik, met inbegrip van de regionale subsidies voor de aankoop van energiezuinige elektrische apparaten;
C. Aankoop van producten die specifiek zijn bestemd voor de isolatie van woningen;
D. Aankoop van spaarlampen, tl-lampen en led-verlichting;
E. Elektrische apparaten die uitsluitend werken op zonne-energie of op handmatig geproduceerde energie;
F. Aankoop en plaatsing van beheerssystemen voor ventilatie van woningen, die voldoen aan de norm NBN 50-001 types C (met vraagsturing) en D (met warmteterugwinning).
II. Waterbesparing
A. Spaardouchekop;
B. Recuperatietank voor regenwater;
C. Hulpstuk voor waterbesparing op kranen;
D. Spoelbak voor toiletten met spaarknop.
III. Bevordering duurzame mobiliteit
```

### nar-cao-98bis-binding-royal-decree p-cfff90b2af1812ffddc76f8f (context by lk-94e7144e-621f-4435-9685-b63fd5a5b392)

```text
A. Plaatsing van roetfilters in personendieselwagens met bouwjaar tot en met 2005;
B. Plaatsing LPG-installatie in personenwagens;
C. Vervoersbewijzen voor openbaar vervoer, met uitzondering van abonnementen;
D. Aankoop en onderhoud van fietsen, met inbegrip van fietsen uitsluitend ondersteund door een elektrische hulpmotor, fietsonderdelen en fietstoebehoren; aankoop en onderhoud van elektrische scooters;
E. Cursussen ecodriving;
F. Verplaatsingen met de autocar.
IV. Afvalbeheer
A. Aankoop van oplaadbare, draagbare NiMH-batterijen en van oplaadtoestellen voor dergelijke batterijen;
B. Compostvat of compostbak;
C. Producten die volledig bestaan uit composteerbaar of biologisch afbreekbaar materiaal, die voldoen aan de norm NBN EN 13432, alsook wasbare luiers;
D. Papier dat voor 100 pct. gerecycleerd is en dat ongebleekt of TCF-gebleekt is.
V. Bevordering van ecodesign : producten en diensten met het Europese ecolabel of het EU-logo voor biologische productie
VI. Bevordering van de aandacht voor de natuur
A. Aankoop van duurzaam geëxploiteerd hout (FSC of PEFC) of houtproducten gemaakt uit duurzaam geëxploiteerd hout, alsook papier dat geproduceerd is met gerecycleerde vezels of met verse vezels afkomstig van duurzaam geëxploiteerd hout;
B. Aankoop van bomen en buitenplanten, bloembollen en zaden voor buiten, niet gemotoriseerde tuingereedschappen, potgrond, teelaarde en compost die voldoet aan de door de Gewesten gestelde voorwaarden, alsook meststoffen met biogarantie.
Gezien om te worden gevoegd bij het koninklijk besluit van 24 maart 2011.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
Bijlage 2 aan de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
WIJZIGING VAN DE COMMENTAAR BIJ DE COLLECTIEVE ARBEIDSOVEREENKOMST NR. 98 VAN 20 FEBRUARI 2009 BETREFFENDE DE ECOCHEQUES
```

### nar-cao-98-eco-cheques-coordinated p-d25e2e943f07592df04ef24c (context by lk-94e7144e-621f-4435-9685-b63fd5a5b392)

```text
van 3 juli 1978 betreffende de arbeidsovereenkomsten, worden geacht de periodes te omvatten die gedekt zijn door
een jeugdvakantie-uitkering of een seniorvakantie-uitkering.]6
3 Aldus gewijzigd door collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010 (artikel 1).
4 Aldus gewijzigd door collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010 (artikel 2).
5 Aldus gewijzigd door collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010 (artikel 3).
6 Ingevoegd door collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010 (artikel 3).
cao 98/3. 15.07.2025
[HOOFDSTUK V BIS – BIJZONDERE BETALINGSWIJZEN
```

### nar-cao-98-eco-cheques-coordinated p-639bf1442b17d71fe1f5834f (cited by lk-94e7144e-621f-4435-9685-b63fd5a5b392)

```text
Artikel 6 bis
Wanneer voor de referteperiode waarvoor ecocheques worden toegekend, het totale bedrag van die ecocheques
minder dan 10 euro bedraagt, kan de werkgever naar keuze die ecocheques effectief afgeven of dat bedrag, ver-
hoogd met 50 %, toevoegen aan het loon.] 7
HOOFDSTUK VI - SLOTBEPALINGEN
```

### nar-cao-98-eco-cheques-coordinated p-aca41d850a24ab74d1ce55da (context by lk-94e7144e-621f-4435-9685-b63fd5a5b392)

```text
Artikel 7
Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd. Zij treedt in werking op dezelfde dag als
de bepalingen van het koninklijk besluit tot invoeging van een artikel 19 quater in het koninklijk besluit van 28
november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
betreffende de maatschappelijke zekerheid der arbeiders.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van
een opzeggingstermijn van twaalf maanden.
Bij een opzegging blijft de in artikel 3 van deze overeenkomst genoemde lijst na de opzegging in ieder geval
gelden voor de ecocheques die al aan de werknemers werden toegekend.
De organisatie die het initiatief tot herziening of opzegging neemt, moet de redenen ervan aangeven en amende-
mentsvoorstellen indienen; de andere organisaties verbinden zich ertoe deze binnen een maand na ontvangst ervan
in de Nationale Arbeidsraad te bespreken.
Gedaan te Brussel, op twintig februari tweeduizend en negen.
***
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de
paritaire comités, vraagt de Nationale Arbeidsraad dat deze overeenkomst bij koninklijk besluit algemeen verbin-
dend wordt verklaard, met uitzondering van artikel 4.
***
Inwerkingtreding van de collectieve arbeidsovereenkomsten tot wijziging van de cao nr. 98 :
- cao nr. 98 bis : 1 januari 2011, met uitzondering van de artikelen 2 en 3, die van toepassing zijn op de
```

### rsz-royal-decree-1969 p-baae330effe622dcc1d59cd0 (context by lk-94e7144e-621f-4435-9685-b63fd5a5b392)

```text
5° de elektronische sport/cultuurcheques kunnen enkel ter beschikking gesteld worden door een erkende uitgever, zoals bepaald in bovenvermeld koninklijk besluit van 12 oktober 2010;
6° het gebruik van de elektronische sport/cultuurcheques mag geen kosten voor de werknemer teweegbrengen, behalve in geval van diefstal of verlies onder de voorwaarden vast te stellen bij collectieve arbeidsovereenkomst op sectoraal of ondernemingsvlak, of in het arbeidsreglement wanneer de toekenning van elektronische sport/cultuurcheques geregeld is door een individuele schriftelijke overeenkomst. In ieder geval kan de kost van de vervangende drager in geval van diefstal of verlies de nominale waarde van één maaltijdcheque niet overschrijden indien in de onderneming zowel elektronische maaltijdcheques als elektronische sport/cultuurcheques worden toegekend. Indien in de onderneming echter enkel elektronische sport/cultuurcheques worden toegekend, mag de kost van de vervangende drager niet meer bedragen dan 5 euro.
Alle elektronische sport/cultuurcheques die niet voldoen aan alle in deze paragraaf opgesomde voorwaarden, worden als loon beschouwd.
Elektronische sport/cultuurcheques, uitgegeven door een uitgever wiens erkenning werd ingetrokken of vervallen is overeenkomstig de bepalingen van bovenvermeld koninklijk besluit van 12 oktober 2010, blijven geldig tot de vervaldag van hun geldigheidsduur.]5
----------
(1)<KB 2013-12-11/02, art. 63, 164; Inwerkingtreding : 01-01-2014>
(2)<KB 2020-05-20/10, art. 3, 211; Inwerkingtreding : 01-03-2020>
(3)<KB 2020-12-22/17, art. 3, 216; Inwerkingtreding : 01-11-2020>
(4)<KB 2021-11-28/06, art. 1, 222; Inwerkingtreding : 30-09-2021>
(5)<KB 2024-06-02/05, art. 2, 252; Inwerkingtreding : 01-07-2024>
```

### rsz-royal-decree-1969 p-2a2eaf8e54e41145fe7ae473 (cited by lk-94e7144e-621f-4435-9685-b63fd5a5b392)

```text
Art. 19quater.[1 § 1. Het voordeel toegekend onder de vorm van een ecocheque wordt als loon beschouwd.
Indien een ecocheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of van enig ander voordeel of van een aanvulling bij het voorgaande, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet van toepassing. [2 § 2 is echter wel toepasselijk op ecocheques die worden verleend ter vervanging of ter omzetting van maaltijdcheques die niet bijdrageplichtig voor de sociale zekerheid zijn.]2
§ 2. Opdat zij niet als loon worden beschouwd, moeten [8 elektronische ecocheques]8 terzelfder tijd aan alle volgende voorwaarden voldoen :
1° De toekenning van de ecocheque moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak. Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de ecocheque mag niet hoger zijn dan dat voorzien bij collectieve arbeidsovereenkomst in dezelfde onderneming;
Alle ecocheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, worden als loon beschouwd;
2° De collectieve arbeidsovereenkomst of individuele overeenkomst bepaalt de hoogste nominale waarde van de echocheque, met een maximum van 10 euro per ecocheque, evenals de frequentie van toekenning ervan gedurende een kalenderjaar;
[3 [8 De elektronische ecocheques]8 worden geacht te zijn toegekend aan de werknemer op het moment waarop diens ecochequerekening wordt gecrediteerd. De ecochequerekening is een databank waarop voor een werknemer een aantal elektronische ecocheques zullen worden opgeslagen en die beheerd wordt door een uitgever erkend volgens de modaliteiten voorzien in het koninklijk besluit van 12 oktober 2010 [10 tot vaststelling van de erkenningsvoorwaarden en erkenningsprocedure voor uitgevers van maaltijd-, sport/cultuur-, eco- en consumptiecheques in een elektronische vorm, tot uitvoering van artikelen 183 tot 185 van de wet van 30 december 2009 houdende diverse bepalingen]10.]3
3° De ecocheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en de daarop betrekking hebbende gegevens (aantal ecocheques, bedrag van de ecocheque) voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
Alle ecocheques toegekend zonder dat deze voorwaarde vervuld is worden als loon beschouwd;
4° [8 ...]8
[8 ...]8
[3 [8 De elektronische ecocheque heeft een geldigheidsduur beperkt]8 tot 24 maanden te rekenen vanaf het ogenblik dat de elektronische ecocheque op de ecochequerekening wordt geplaatst en mag [8 ...]8 enkel worden gebruikt voor de aankoop van producten en diensten met een ecologisch karakter die zijn opgenomen in de lijst bij de collectieve arbeidsovereenkomst n° 98 gesloten in de Nationale Arbeidsraad.]3
[8 ...]8
[11 ...]11
[8 ...]8
[11 ...]11
[9 Binnen drie maanden na de vervaldatum van de ecocheques kan de werknemer de uitgever van de ecocheques een eenmalig aanvraag doen tot reactivering. De eerste reactiveringsaanvraag van de werknemer is gratis ongeacht het aantal ecocheques waarvoor de activering wordt gevraagd. Eventuele latere aanvragen om reactivering kunnen worden onderworpen, ongeacht het aantal ecocheques waarop de aanvraag betrekking heeft, aan de betaling van een maximumbedrag van 5 euro ten laste van de werknemer tenzij de werknemer overmacht kan aantonen. Gereactiveerde ecocheques hebben een geldigheidsduur van drie maanden. De uitgevers van de ecocheques moeten ervoor zorgen dat de reactiveringsprocedure wordt meegedeeld zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010. Bovendien moeten de betrokken werknemers, bij elke reactiveringsaanvraag, op de hoogte worden gebracht van de reactiveringsvoorwaarden zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010;]9
5° De ecocheques kunnen geheel noch gedeeltelijk voor geld omgeruild worden;
6° [8 Het totale bedrag van de door de werkgever toegekende ecocheques mag niet meer bedragen dan 250 euro per jaar en per werknemer. De Koning kan het bedrag van 250 euro aanpassen op basis van een unaniem advies van de Nationale Arbeidsraad;]8]1
[8 7° Het brutobedrag van de ecocheques in een elektronische vorm wordt vermeld op de afrekening, bedoeld in artikel 15, eerste lid, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;
```

### rsz-royal-decree-1969 p-07b3d2990cf0800dbe7b6f71 (cited by lk-94e7144e-621f-4435-9685-b63fd5a5b392)

```text
8° Vóór het gebruik van de ecocheques in een elektronische vorm kan de werknemer het saldo en de geldigheidsduur nagaan van de ecocheques die hem werden toegekend en die nog niet gebruikt werden;
9° De ecocheques in een elektronische vorm kunnen enkel ter beschikking gesteld worden door een uitgever gezamenlijk erkend door de minister bevoegd voor Sociale Zaken, de minister bevoegd voor Werk, de minister bevoegd voor Zelfstandigen en de minister bevoegd voor Economische Zaken, zoals bepaald in bovenvermeld koninklijk besluit van 12 oktober 2010;
10° Het gebruik van de ecocheques in een elektronische vorm mag geen kosten voor de werknemer teweegbrengen, behalve in geval van diefstal of verlies onder de voorwaarden vast te stellen bij collectieve arbeidsovereenkomst op sectoraal of ondernemingsvlak, of in het arbeidsreglement wanneer [10 de toekenning van elektronische ecocheques]10 geregeld is door een individuele schriftelijke overeenkomst. In ieder geval kan de kost van de vervangende drager in geval van diefstal of verlies de nominale waarde van één maaltijdcheque niet overschrijden indien in de onderneming zowel elektronische maaltijdcheques als elektronische ecocheques worden toegekend. Indien in de onderneming echter enkel elektronische ecocheques worden toegekend, mag de kost van de vervangende drager niet meer bedragen dan 5 euro.]8
[8 Alle ecocheques in een elektronische vorm die niet voldoen aan alle in deze paragraaf opgesomde voorwaarden worden als loon beschouwd.
Ecocheques in een elektronische vorm, uitgegeven door een uitgever wiens erkenning werd ingetrokken of vervallen is overeenkomstig de bepalingen van bovenvermeld koninklijk besluit van 12 oktober 2010, blijven geldig tot de vervaldag van hun geldigheidsduur.]8
[3 § 3. [8 ...]8]3
----------
(1)<Ingevoegd bij KB 2009-04-14/40, art. 1, 143; Inwerkingtreding : 01-03-2009>
(2)<KB 2012-01-20/06, art. 2, 154; Inwerkingtreding : 01-10-2011>
(3)<KB 2015-12-16/16, art. 1, 181; Inwerkingtreding : 01-01-2016>
(4)<KB 2020-05-20/10, art. 4, 211; Inwerkingtreding : 01-03-2020>
(5)<W 2020-12-20/09, art. 56, 215; Inwerkingtreding : 30-12-2020>
(6)<KB 2020-12-22/17, art. 4, 216; Inwerkingtreding : 01-11-2020>
(7)<W 2021-12-27/01, art. 152, 225; Inwerkingtreding : 31-12-2021>
(8)<KB 2022-03-31/11, art. 1, 230; Inwerkingtreding : 01-01-2022>
(9)<KB 2022-11-22/01, art. 2, 235; Inwerkingtreding : 01-12-2022>
(10)<KB 2024-06-02/05, art. 3, 252; Inwerkingtreding : 01-07-2024>
(11)<W 2024-03-29/20, art. 7, 253; Inwerkingtreding : 01-07-2024>
```

### nar-cao-98bis-binding-royal-decree p-0bf548b4b8466329d4433128 (cited by lk-94e7144e-621f-4435-9685-b63fd5a5b392)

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
Inhoudstafel van 8 april 2011
Numac : 2011200818
2011200818
```

### rsz-royal-decree-1969 p-24bfc322aa12f17f5075c825 (context by lk-94e7144e-621f-4435-9685-b63fd5a5b392)

```text
Art. 19quinquies.[1 § 1. Het voordeel toegekend onder de vorm van een consumptiecheque wordt als loon beschouwd.
Indien een consumptiecheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of van enig ander voordeel of van een aanvulling bij het voorgaande, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet van toepassing.
§ 2. Opdat zij niet als loon worden beschouwd, moeten consumptiecheques [2 afgeleverd op papieren drager of in een elektronische vorm]2 terzelfder tijd aan alle volgende voorwaarden voldoen :
1° De toekenning van de consumptiecheques moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak. Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de consumptiecheque mag niet hoger zijn dan dat voorzien bij collectieve arbeidsovereenkomst in dezelfde onderneming. Voor de openbare sector moet de toekenning van de consumptiecheque het voorwerp hebben uitgemaakt van een onderhandeling in het daarvoor bevoegde onderhandelingscomité.
Alle consumptiecheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, of die voor wat betreft de openbare sector niet werden onderhandeld in het onderhandelingscomité, worden als loon beschouwd;
2° De collectieve arbeidsovereenkomst of individuele overeenkomst of de reglementaire handeling die onderhandeld werd in het bevoegde onderhandelingscomité, bepaalt de hoogste nominale waarde van de consumptiecheque, met een maximum van 10 euro per consumptiecheque;
[2 2°/1 De consumptiecheques in elektronische vorm worden geacht te zijn toegekend aan de werknemer op het moment waarop diens consumptiechequerekening wordt gecrediteerd. De consumptiechequerekening is een databank waarop voor een werknemer een aantal elektronische consumptiecheques zullen worden opgeslagen en die beheerd wordt door een uitgever erkend volgens de modaliteiten voorzien in het koninklijk besluit van 12 oktober 2010 [10 tot vaststelling van de erkenningsvoorwaarden en erkenningsprocedure voor uitgevers van maaltijd-, sport/cultuur-, eco- en consumptiecheques in een elektronische vorm, tot uitvoering van artikelen 183 tot 185 van de wet van 30 december 2009 houdende diverse bepalingen]10;]2
3° De consumptiecheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en [2 het totale bedrag aan consumptiecheques]2 voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
Alle consumptiecheques toegekend zonder dat deze voorwaarde vervuld is worden als loon beschouwd;
4° [2 Op de consumptiecheque op papieren drager staat duidelijk vermeld dat hij geldig is tot [3 31 december 2021]3. De consumptiecheque op papieren drager vermeld ook de datum waarop hij werd uitgereikt. Hij mag uitgereikt worden tot en met 31 december 2020. De consumptiecheque op papieren drager vermeld tevens dat hij slechts mag besteed worden :
a) [8 ter betaling van een eetmaal of voor de aankoop van verbruiksklare voeding, of;]8
b) [8 voor de aankoop van producten en diensten met een ecologisch karakter die zijn opgenomen in de lijst bij de collectieve arbeidsovereenkomst n° 98 gesloten in de Nationale Arbeidsraad.]8
c) [8 ...]8
[4 d) [8 ...]8]4
Alle consumptiecheques op papieren drager waar deze informatie niet op voorkomt, worden als loon beschouwd.
Indien de consumptiecheque een elektronische vorm heeft, is hij geldig tot [3 [4 31 december 2022]4]3. Hij mag uitgereikt worden tot en met 31 december 2020. De consumptiecheque in elektronische vorm mag enkel worden besteed in de inrichtingen of verenigingen vermeld in het eerste lid;]2
[3 De geldigheidsduur van de consumptiecheque op papieren drager waarop vermeld staat dat hij geldig is tot 7 juni 2021, wordt verlengd tot en met [4 31 december 2022]4.
In afwijking van het eerste en derde lid, mag de consumptiecheque, op papieren drager of in elektronische vorm, uitgereikt worden tot en met 30 juni 2021 in de sectoren die beslist hebben over de toekenning van een consumptiecheque na een financieringsbeslissing van de subsidiërende federale overheid of gefedereerde entiteit in de periode van 1 november 2020 tot en met 31 december 2020.]3
[4 De consumptiecheques op papieren drager, die geldig zijn tot en met 31 december 2021, worden verlengd tot en met 31 december 2022.]4
[7 Binnen drie maanden na de vervaldatum van de comsumptiecheques kan de werknemer de uitgever van de comsumptiecheques een eenmalig aanvraag doen tot reactivering. De eerste reactiveringsaanvraag van de werknemer is gratis ongeacht het aantal comsumptiecheques waarvoor de activering wordt gevraagd. Eventuele latere aanvragen om reactivering kunnen worden onderworpen, ongeacht het aantal comsumptiecheques waarop de aanvraag betrekking heeft, aan de betaling van een maximumbedrag van 5 euro ten laste van de werknemer tenzij de werknemer overmacht kan aantonen. Gereactiveerde comsumptiecheques hebben een geldigheidsduur van drie maanden. De uitgevers van de consumptiecheques moeten ervoor zorgen dat de reactiveringsprocedure wordt meegedeeld zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010. Bovendien moeten de betrokken werknemers, bij elke reactiveringsaanvraag, op de hoogte worden gebracht van reactiveringsvoorwaarden zoals bepaald in artikel 2, 15°, van bovenvermeld koninklijk besluit van 12 oktober 2010;]7
```

### pc124-agency-work-binding-2015-10-26 p-05327ad65df6b7beca0dec82 (context by lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e)

```text
Art. 10. Voor de ondernemingen die meer dan 10 arbeiders tewerkstellen op het ogenblik van de aanvraag voor uitzendkrachten, is het aantal dagprestaties dat door uitzendkrachten, in het kader van de tijdelijke vermeerdering van het werkvolume, kan worden gepresteerd beperkt. Het maximale aantal toegelaten dagprestaties bedraagt 10 pct. van de totale werkbare mandagen van het voorafgaande kalenderjaar.
Het aantal werkbare mandagen is het resultaat van de formule :
(aantal arbeiders x het aantal maanden ingeschreven in de onderneming) gedeeld door 12 en vermenigvuldigd met 219. Elke begonnen maand wordt beschouwd als een volledige maand.
```

### pc124-agency-work-binding-2015-10-26 p-6d469053bd19b9c942a87a5d (cited by lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e)

```text
Art. 11. De arbeidsovereenkomst voor uitzendarbeid die wordt gesloten tussen een bouwbedrijf en het uitzendkantoor bouw kan geen prestaties omvatten voor slechts één dag.
In het kader van de tijdelijke vermeerdering van het werkvolume mag een uitzendkracht maximaal 6 maanden tewerkgesteld worden als uitzendkracht in dezelfde onderneming.
Commentaar
Artikelen 10 en 11 van deze collectieve arbeidsovereenkomst zijn genomen in uitvoering van artikel 11 van collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid die voorziet in bijzondere voorwaarden en modaliteiten die in acht moeten genomen worden wat de duur en de procedure van uitzendarbeid in het kader van tijdelijke vermeerdering van het werkvolume in ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
Meer bepaalt voorziet artikel 11, § 1 van de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid in het verbod van afsluiten van dagcontracten tussen het uitzendkantoor en de uitzendkracht.
```

### pc124-agency-work-binding-2015-10-26 p-f22077f6985fe543f1326528 (context by lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e)

```text
Artikel 11, § 2 van dezelfde collectieve arbeidsovereenkomst voorziet dat de duur van de tewerkstelling van de uitzendkracht in de bouwsector in hetzelfde bouwbedrijf geen 6 maanden mag overschrijden.
```

### nar-cao-108-temporary-work-coordinated p-250f2dee20ae3823a1c11069 (cited by lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e, lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
Artikel 11
Wanneer de uitzendarbeid betrekking heeft op ondernemingen die ressorteren onder het paritair comité nr. 124
voor het bouwbedrijf, moeten de navolgende bijzondere voorwaarden en modaliteiten in acht worden genomen
wat de duur en de procedure van die tijdelijke arbeid betreft.
```

### nar-cao-108-temporary-work-coordinated p-3f42e6502d22a659f9a8bdda (cited by lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e, lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
§ 1. Tussen het uitzendbureau en de uitzendkracht kan er geen dagcontract voor uitzendarbeid worden
gesloten.
```

### nar-cao-108-temporary-work-coordinated p-b0b869de6fdacfd6e283e798 (cited by lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e, lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
§ 2. In geval van tijdelijke vermeerdering van werk mag de duur van de tewerkstelling van de uitzendkracht
in de bouwsector in hetzelfde bouwbedrijf geen zes maanden overschrijden.
cao 108/9. 24.07.2018
```

### nar-cao-108-temporary-work-coordinated p-32372adc565cf99577b97e49 (cited by lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e, lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
§ 3. In afwijking van artikel 10, § 1, dat van toepassing is op ondernemingen met een vakbondsafvaardiging,
is de gebruiker die ressorteert onder het paritair comité nr. 124 voor het bouwbedrijf vrijgesteld van de
verplichting om de ambtenaar bedoeld in artikel 4, § 2 van de voorafgaande instemming van de
vakbondsafvaardiging op de hoogte te brengen, indien het uitzendbureau actief in het bouwbedrijf aan
de RSZ werd medegedeeld als onderaannemer, overeenkomstig de bepalingen van artikel 30 bis, §§ 7 tot
9 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de
maatschappelijke zekerheid der arbeiders.
```

### nar-cao-108-temporary-work-coordinated p-e0a8e7dc3ebd6aace781b787 (context by lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e, lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
§ 3. Indien het beroep op uitzendarbeid de bij de vorige paragraaf bedoelde globale termijn van achttien
maanden overschrijdt of de termijnen overschrijdt die krachtens de bij dezelfde paragraaf bedoelde pro-
cedure verkort zijn, moet de procedure bedoeld bij artikel 5, § 2 van deze overeenkomst worden nage-
leefd.
Voor de toepassing van die procedure is de in artikel 5 bedoelde werkgever de gebruiker.
Commentaar
Voor de toepassing van dit artikel dient in herinnering te worden gebracht :
- eensdeels dat, overeenkomstig artikel 21 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de
uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, de uitzendbureaus
alleen dan uitzendkrachten ter beschikking van gebruikers mogen stellen en deze alleen dan uitzendkrachten
mogen tewerkstellen wanneer het gaat om de uitvoering van een in artikel 1 van die wet bedoelde of
toegelaten tijdelijke arbeid;
- anderdeels dat, wanneer een beroep wordt gedaan op uitzendarbeid om te beantwoorden aan een tijdelijke
vermeerdering van werk voor een periode die zes maanden, mogelijk te verlengen met twaalf maanden,
overschrijdt, de procedure van artikel 5, § 2 van deze overeenkomst van toepassing is.
De mogelijkheid om de duur van de uitzendarbeid van zes maanden te verlengen met twaalf maanden is
ingegeven door de bekommernis eenzelfde uitzendkracht aan het werk te kunnen houden na het verstrijken van
zes maanden tewerkstelling. Op deze manier wordt immers vermeden dat na zes maanden tewerkstelling
uitzendarbeid voortgezet wordt met een andere uitzendkracht.
```

### pc124-agency-work-binding-2015-10-26 p-678d0f38b769f0c626480bac (context by lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e, lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
Art. 16. Het Paritair Comité voor het bouwbedrijf dient jaarlijks het activiteitenverslag, opgesteld door de uitzendkantoren, te ontvangen. Deze verslagen dienen als basis voor de evaluatie van de uitzendarbeid bouw.
Het Paritair Comité voor het bouwbedrijf zal de uitzendarbeid in de bouwsector evalueren.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-agency-work-binding-2015-10-26 p-f5954f81477001ba9dd045d4 (cited by lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e, lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
Art. 17. Deze collectieve arbeidsovereenkomst vervangt deze van 24 juni 2005, gesloten in het Paritair Comité voor het bouwbedrijf, houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 76243/CO/124) en deze van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 24 juni 2005 houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 116030/CO/124).
Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur.
Zij kan door elk van de ondertekenende partijen worden opgezegd mits inachtneming van een opzeggingstermijn van 12 maanden bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 oktober 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-agency-work-binding-2015-10-26 p-ef84c562e88cba7c27aa44d6 (context by lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e, lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2015-11-24&lg_txt=n&numac_search=2015204214 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 24 november 2015
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-agency-work-binding-2015-10-26 p-3dc95ee99b1598d91ac941d2 (cited by lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e, lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-2e855129-66b8-459f-a097-dd8b58d67281)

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
Inhoudstafel van 24 november 2015
Numac : 2015204214
2015204214
```

### pc124-agency-work-binding-2015-10-26 p-63336353d48f250131c92cca (context by lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e, lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
26 OKTOBER 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-108-temporary-work-coordinated p-a8c3897d91738003654b3b5e (context by lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e, lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
§ 2. De collectieve arbeidsovereenkomst nr. 58 van 7 juli 1994 tot vervanging van de collectieve arbeidsover-
eenkomst nr. 47 van 18 december 1990 betreffende de na te leven procedure en de duur van de tijdelijke
arbeid, gewijzigd door de collectieve arbeidsovereenkomsten nr. 58 bis van 25 juni 1997 en nr. 58 ter van
19 december 2001, wordt opgeheven en vervangen door deze overeenkomst.
6
Ingevoegd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 4).
cao 108/20. 24.07.2018
HOOFDSTUK IX - SLOTBEPALINGEN
```

### nar-cao-108-temporary-work-coordinated p-0a3fe81f43e9b68c13499ae7 (cited by lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e, lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
Artikel 43
Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd.
Ze treedt in werking op dezelfde datum als de bepalingen tot wijziging van de wet van 24 juli 1987 betreffende
de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers,
met uitzondering van § 2 van artikel 28, die in werking zal treden op hetzelfde ogenblik als de wetsbepalingen
die zijn aangenomen naar aanleiding van arrest nr. 125/2011 van 7 juli 2011 van het Grondwettelijk Hof.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming
van een opzeggingstermijn van zes maanden.
Gedaan te Brussel, op zestien juli tweeduizend dertien.
x x x
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de
paritaire comités vraagt de Nationale Arbeidsraad dat deze overeenkomst bij koninklijk besluit algemeen verbin-
dend wordt verklaard, met uitzondering van de artikelen 9 en 40.
------------------------
cao 108/21. 24.07.2018
BIJLAGE 1: OVEREENSTEMMINGSTABEL
Cao nr. 108 Cao nr. 36/cao nr. 58/nieuwe bepalingen
```

### nar-cao-108-temporary-work-coordinated p-9c46e56f355fb9393d9ec7d1 (context by lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e, lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
Artikel 1, § 1 Artikel 2, § 5 I.A cao nr. 36 (opschrift) ; artikel 1
cao nr. 58 ; nieuwe bepaling
```

### temporary-work-act-1987 p-808c90888fb96b2b1e5b75f3 (context by lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e, lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
Artikel 1.� 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 � 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
� 2. Onder vervanging van een vaste werknemer wordt verstaan :
1� de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2� de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is be�indigd.
(3� de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4� de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
� 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
� 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
� 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst be�indigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 � 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
(� 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(� 7. De tewerkstelling in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt kan tijdelijke arbeid uitmaken voorzover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en mits voorafgaandelijk wordt ter kennis gebracht volgens door de Koning bepaalde procedure.
```

### temporary-work-act-1987 p-c29996c6903bb427b9276670 (cited by lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e, lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
De duur van de tijdelijke arbeid is beperkt tot een periode van zes maand, verlenging met een totale duur van zes maand is mogelijk mits volgens de procedure nader bepaald door de Koning.
De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, betreffen de niet-werkende werkzoekende en de leefloontrekkers. De Koning kan de doelgroepen wijzigen na overleg in de Ministerraad.) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
Art. 1_DUITSTALIGE_GEMEENSCHAP.
� 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 � 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
� 2. Onder vervanging van een vaste werknemer wordt verstaan :
1� de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2� de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is be�indigd.
(3� de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4� de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
� 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
� 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
� 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst be�indigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 � 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
```

### temporary-work-act-1987 p-bb07aad8446456c000b6324d (context by lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e, lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
(� 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(� 7. [2 De tewerkstelling in het kader van een tewerkstellingstraject erkend door de [3 door de Regering bepaalde dienst]3 kan tijdelijke arbeid uitmaken voor zover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en op voorwaarde dat zij voorafgaandelijk ter kennis wordt gebracht volgens de door de Regering bepaalde procedure.]2
[2 De duur van de tijdelijke arbeid is beperkt tot een periode van zes maanden; verlenging met een totale duur van zes maanden is mogelijk volgens de door de Regering bepaalde procedure.]2
[2 De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, zijn de niet-werkende werkzoekenden en de leefloontrekkers. De Regering kan de doelgroepen wijzigen.]2) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
(2)<DDG 2016-04-25/10, art. 31, 022; Inwerkingtreding : 01-01-2016>
(3)<DDG 2023-11-13/19, art. 9, 034; Inwerkingtreding : 01-01-2024>
Afdeling 2. - De arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
```

### pc124-agency-work-binding-2015-10-26 p-c198da84ead0a28a907b5eee (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d, lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
§ 3. Uitzendarbeid bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom)
```

### pc124-agency-work-binding-2015-10-26 p-df0003c42b20e391a06576f5 (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
Art. 6. Bij uitzendarbeid met het oog op het invullen van een vacante betrekking met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de ondernemingen bedoeld in artikel 1, kan de werkgever een beroep doen op uitzendarbeid indien hij de vakbondsafvaardiging heeft geïnformeerd en geraadpleegd vooraleer een beroep wordt gedaan op het motief instroom.
Die informatieverstrekking en raadpleging hebben betrekking op de motivering om een beroep te doen op dat motief, op de betrokken werkpost(en) en op de betrokken functie(s) die duidelijk moeten worden beschreven.
Onverminderd is de werkgever ertoe gehouden om aan de syndicale afvaardiging de informatie te bezorgen vermeld in artikelen 22 en 26 van collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid die voorziet in bijzondere voorwaarden en modaliteiten die in acht moeten genomen worden wat de duur en de procedure van uitzendarbeid in het kader van tijdelijke vermeerdering van het werkvolume betreft.
HOOFDSTUK III. - Voorwaarden waaraan de onderneming moet voldoen
```

### pc124-agency-work-binding-2015-10-26 p-258fb3e61696574336d6bee5 (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
Art. 7. Opdat een werkgever van een onderneming een beroep kan doen op uitzendkrachten, ter beschikking gesteld door een uitzendkantoor bouw, dient hij te ressorteren onder het Paritair Comité voor het bouwbedrijf.
Bovendien dient deze onderneming aan te tonen dat de voorwaarden betreffende de toegang tot het beroep in voorkomend geval vervuld zijn volgens de bepalingen van het koninklijk besluit van 29 januari 2007.
Deze onderneming mag ook niet het voorwerp uitmaken van een inhoudingsplicht zoals bepaald door het artikel 30bis, § 4, 1ste lid van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en het artikel 403, § 1 van het Wetboek van inkomstenbelasting 1992.
De bouwondernemingen kunnen enkel een beroep doen op een bouwuitzendkantoor dat op het ogenblik van het afsluiten van de overeenkomst in het bezit is van de vereiste gewestelijke erkenning als uitzendkantoor, zo deze erkenning voorgeschreven is. De overeenkomst tussen het bouwuitzendkantoor en de bouwonderneming vermeldt het erkenningsnummer van het uitzendkantoor.
Voor de toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en artikel 400 en volgende van het Wetboek van inkomstenbelasting 1992 heeft het bouwuitzendkantoor dat uitzendkrachten ter beschikking stelt van een bouwonderneming voor het uitvoeren van werken in onroerende staat, de hoedanigheid van onderaannemer van die bouwonderneming.
```

### nar-cao-108-temporary-work-coordinated p-964cc172b2276c6afe8b0083 (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
Artikel 24
Overeenkomstig artikel 1, § 1 bis van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid
en het ter beschikking stellen van werknemers ten behoeve van gebruikers is tijdelijke arbeid tevens de activiteit
die op grond van een overeenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht
ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om
na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de ge-
bruiker voor diezelfde betrekking.
Commentaar
1. De bepalingen van dit hoofdstuk wijzigen geenszins dat voor het motief vervanging van een vaste werknemer
wiens arbeidsovereenkomst geschorst is, noch een procedure, noch een termijn vereist is.
2. Bij de terbeschikkingstelling van een uitzendkracht aan een gebruiker in de zin van artikel 24 is het de bedoe-
ling een vacante betrekking in te vullen waarbij een uitzendkracht de kans gegeven wordt om kennis te ma-
ken met een bepaalde werkomgeving en de gebruiker de kans gegeven wordt om kennis te maken met de
competenties en de attitudes van een bepaalde uitzendkracht.
Het is de bedoeling van de terbeschikkingstelling van een uitzendkracht aan een gebruiker in de zin van arti-
kel 24 om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen
door de gebruiker voor diezelfde betrekking. Met “vaste” indienstneming wordt een indienstneming met een
arbeidsovereenkomst in de zin van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten bedoeld.
cao 108/13. 24.07.2018
Afdeling II - Voorafgaande informatieverstrekking en raadpleging
```

### nar-cao-108-temporary-work-coordinated p-f96d0b70f3bd9acd107471b3 (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
Artikel 25
De gebruiker moet de vakbondsafvaardiging informeren en raadplegen vooraleer een beroep wordt gedaan op
het motief instroom. Die informatieverstrekking en raadpleging hebben betrekking op de motivering om een
beroep te doen op dat motief, de betrokken werkpost of werkposten, de betrokken functie of functies, die duide-
lijk moeten worden beschreven.
Commentaar
1. Onverminderd de collectieve arbeidsovereenkomst nr. 9 van 9 maart 1972 houdende ordening van de in de
Nationale Arbeidsraad gesloten nationale akkoorden en collectieve arbeidsovereenkomsten betreffende de
ondernemingsraden hebben de in dit artikel vastgestelde informatieverstrekking en raadpleging tot doel de
vakbondsafvaardiging te informeren en te raadplegen over het gebruik dat wordt gemaakt van het motief in-
stroom en over de betrokken werkpost(en) en functie(s), om een eventueel carrouseleffect te vermijden, dat
wil zeggen dat steeds weer een beroep wordt gedaan op het motief instroom voor dezelfde werkpost en de-
zelfde functie.
2. Dit artikel organiseert een voorafgaande informatieverstrekking en raadpleging, en geen voorafgaande in-
stemming van de vakbondsafvaardiging.
Afdeling III - Maximale aantal pogingen en maximumduur van de tewerkstelling in de instroom
```

### nar-cao-108-temporary-work-coordinated p-301c604c0e1bde1c7dae28e8 (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
Artikel 26
```

### nar-cao-108-temporary-work-coordinated p-05b606ac8ea91f4445b79921 (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
Artikel 22
```

### nar-cao-108-temporary-work-coordinated p-f74993c612f3d1b2b192d10e (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
§ 1. De gebruiker zal de ondernemingsraad of, bij ontstentenis ervan, de vakbondsafvaardiging om de zes
maanden een globale informatie bezorgen, uitgesplitst per motief, over het aantal uitzendkrachten en hun
prestaties tijdens de in § 2 bedoelde periodes.
```

### nar-cao-108-temporary-work-coordinated p-894e9ac215f908f661112226 (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
§ 2. De in § 1 bedoelde informatie heeft betrekking op de periode van 1 januari tot 30 juni en op de periode
van 1 juli tot 31 december.
Commentaar
De globale en niet-nominatieve informatie waarin artikel 22 voorziet, doet geen afbreuk aan de informatie die
moet worden verstrekt overeenkomstig de collectieve arbeidsovereenkomsten nr. 5 van 24 mei 1971 betreffende
het statuut van de syndicale afvaardigingen van het personeel der ondernemingen en nr. 9 van 9 maart 1972 hou-
dende ordening van de in de Nationale Arbeidsraad gesloten nationale akkoorden en collectieve arbeidsovereen-
komsten betreffende de ondernemingsraden.
cao 108/12. 24.07.2018
```

### nar-cao-108-temporary-work-coordinated p-eb644c969871ccb5b7e2fd5b (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
§ 1. Per werkpost zijn niet meer dan drie pogingen voor maximaal zes maanden per uitzendkracht toegestaan
binnen een periode die in totaal niet langer mag zijn dan negen maanden.
```

### nar-cao-108-temporary-work-coordinated p-a4b85b766fbb5c57039ba74c (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
§ 2. Voor de berekening van de maximale duur van negen maanden zoals bedoeld in § 1 dient rekening te
worden gehouden met de periodes van activiteit van de uitzendkracht bij het uitzendbureau voor de invul-
ling van de werkpost bij de gebruiker.
```

### nar-cao-108-temporary-work-coordinated p-c51bd03dda9fa3a206d3888e (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
§ 3. Voor de toepassing van § 1 en § 2 worden niet in aanmerking genomen:
- de periodes van activiteit wanneer de uitzendkracht de overeenkomst voor uitzendarbeid eenzijdig
verbreekt;
- de periodes van activiteit wanneer de uitzendkracht wordt ontslagen om dringende reden.
```

### nar-cao-108-temporary-work-coordinated p-0e83c399a4c001477383671a (cited by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
§ 4. De vakbondsafvaardiging wordt geïnformeerd over de naleving van § 1 en § 3.
```

### nar-cao-108-temporary-work-coordinated p-34a8871027cb8423c8de31ac (context by lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d)

```text
§ 5. De gebruiker deelt aan het uitzendbureau mee of het om een eerste, tweede of derde tewerkstellingspo-
ging in het kader van instroom gaat.
Het uitzendbureau vermeldt in de overeenkomst voor uitzendarbeid over de hoeveelste poging het gaat.
Het uitzendbureau is niet aansprakelijk voor de juistheid van deze informatie. In geval van schending van
deze bepaling kan het uitzendbureau niet gesanctioneerd worden.
Commentaar
1. Voor de berekening van de maximale duur van negen maanden, bepaald in § 1, dient rekening te worden
gehouden met de periodes van activiteit van de uitzendkracht bij het uitzendbureau voor de invulling van
een werkpost bij de gebruiker, in het kader van het motief instroom.
cao 108/14. 24.07.2018
Voor de berekening van het maximale aantal pogingen en van de maximale duur van negen maanden wordt
met die periodes van activiteit echter geen rekening gehouden wanneer de uitzendkracht het initiatief neemt
om een einde te maken aan de aan de gang zijnde poging of wanneer de uitzendkracht wordt ontslagen om
dringende reden.
2. De wijze waarop de in § 4 bedoelde informatieverstrekking wordt georganiseerd, kan op ondernemingsni-
veau worden bepaald.
3. De Commissie van goede diensten kan, overeenkomstig artikel 23, § 3 van deze overeenkomst, ook aanvul-
lende informatie vragen over de naleving inzake de toepassing van dit artikel.
Afdeling IV - Duur van de overeenkomst voor uitzendarbeid
```

### pc124-agency-work-binding-2015-10-26 p-15bd395b4ba12898092f47ff (context by lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
§ 2. Uitzendarbeid bij een tijdelijke vermeerdering van het werkvolume
```

### pc124-agency-work-binding-2015-10-26 p-8fda164f08f57466303ad630 (cited by lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
Art. 5. Bij tijdelijke vermeerdering van het werkvolume, kan de werkgever een beroep doen op uitzendarbeid indien hij daaromtrent de toestemming heeft van de meerderheid van de syndicale afvaardiging van de onderneming. Bij ontstentenis van een syndicale afvaardiging, dient het uitzendkantoor aan het sociaal fonds van de uitzendarbeid te melden dat er een beroep wordt gedaan op uitzendarbeid.
De toestemming van de syndicale afvaardiging heeft betrekking zowel op het aantal betrokken werknemers als op de periode gedurende welke de uitzendarbeid zal worden uitgeoefend, rekening houdend met de bepalingen van artikel 9.
```

### nar-cao-108-temporary-work-coordinated p-eddb797ce9a752b9b496feeb (context by lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
Artikel 10
```

### nar-cao-108-temporary-work-coordinated p-381bc7d030a8c47e3746ed9c (cited by lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
§ 1. Bij tijdelijke vermeerdering van werk is uitzendarbeid toegelaten met de voorafgaande instemming van de
vakbondsafvaardiging. Binnen drie werkdagen na de ontvangst van die instemming moet de gebruiker de
bij artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengen.
De gebruiker moet in zijn aanvraag het aantal betrokken uitzendkrachten vermelden evenals de periode ge-
durende welke de uitzendarbeid zal worden uitgeoefend.
De aanvraag mag een periode van meer dan één kalendermaand bestrijken; ze is telkens hernieuwbaar.
cao 108/8. 24.07.2018
De instemming van de vakbondsafvaardiging heeft zowel betrekking op het aantal betrokken uitzendkrach-
ten als op de periode gedurende welke de uitzendarbeid uitgeoefend zal worden.
```

### nar-cao-108-temporary-work-coordinated p-a28af2f0aa0f02a143b2ef44 (context by lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
§ 2. Bij ontstentenis van een vakbondsafvaardiging zal alleen een beroep kunnen worden gedaan op
uitzendarbeid om te beantwoorden aan een tijdelijke vermeerdering van werk voor een periode van ten
hoogste zes maanden, verlengbaar met een duur van zes maanden, voor zover dezelfde procedure wordt
nageleefd als deze bepaald in artikel 8, §§ 3 tot 7 van deze overeenkomst.
Het uitzendbureau dat de terbeschikkingstelling van een uitzendkracht wegens tijdelijke vermeerdering
van werk na twaalf maanden met een maximum van zes maanden wenst te verlengen, moet daartoe een
aanvraag indienen bij de Commissie van goede diensten uiterlijk de 20e van de kalendermaand waarin de
uitzendkracht tien maanden is tewerkgesteld.
Naast de naam en het adres van de gebruiker alsook het nummer van het paritair comité waaronder deze
laatste ressorteert, vermeldt de aanvraag de reden van de verlenging van de terbeschikkingstelling.
Vanaf het ogenblik dat de representatieve werknemersorganisaties die vertegenwoordigd zijn in de
Commissie van goede diensten, op de hoogte zijn van de aanvraag beschikken zij over een termijn van
drie weken om hun instemming te verlenen of zich tegen de verlenging te verzetten. Bij ontstentenis van
een antwoord binnen de vastgestelde termijn wordt de aanvraag geacht te zijn toegestaan.
```

### nar-cao-108-temporary-work-coordinated p-ead71f56e1520e0997933cdd (cited by lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
§ 4. In het kader van de procedure bedoeld bij artikel 10, § 2, dat van toepassing is bij ontstentenis van een
vakbondsafvaardiging, moet het Fonds voor bestaanszekerheid voor de uitzendkrachten binnen dezelfde
termijn een kopie van de mededeling, ontvangen van het uitzendbureau, bezorgen aan het Provinciaal
Bouwplatform, ingesteld door de collectieve arbeidsovereenkomst van 22 november 2001 tot
vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf.
Commentaar
In het paritair comité nr. 124 voor het bouwbedrijf is op 22 november 2001 een collectieve arbeidsovereenkomst
gesloten waarin de voorwaarden en modaliteiten zijn bepaald voor de invoering van de uitzendarbeid in die
sector.
Om rekening te kunnen houden met de specifieke aspecten van die regeling werden in de collectieve
arbeidsovereenkomst nr. 58 van 7 juli 1994 uitzonderlijk een aantal aanpassingen aangebracht die op de
genoemde bedrijfstak betrekking hebben; die aanpassingen blijven behouden in deze overeenkomst.
Dienaangaande valt inzonderheid op te merken :
- dat paragraaf 3 van artikel 11 de gebruiker niet vrijstelt van de verplichting de voorafgaande instemming van
de vakbondsafvaardiging te vragen, maar enkel van de verplichting die voorafgaande instemming aan de bij
```

### nar-cao-108-temporary-work-coordinated p-d4d92bb925ae3108b47eac70 (context by lk-2e855129-66b8-459f-a097-dd8b58d67281)

```text
artikel 4 bedoelde ambtenaar mee te delen;
- dat paragraaf 4 een bijkomende verplichting oplegt aan het Fonds voor bestaanszekerheid voor de
uitzendkrachten: wanneer de tijdelijke vermeerdering van werk betrekking heeft op een onderneming zonder
vakbondsafvaardiging, die ressorteert onder het paritair comité nr. 124 voor het bouwbedrijf, moet de
mededeling, ontvangen van het uitzendbureau actief in het bouwbedrijf, aan het Provinciaal Bouwplatform
van de sector worden toegestuurd.
De aandacht wordt erop gevestigd dat het paritair comité voor het bouwbedrijf negen maanden na de
inwerkingtreding van de voornoemde sectorale overeenkomst de invoering van de uitzendarbeid in de sector
heeft willen evalueren.
Afdeling III - Uitvoering van een uitzonderlijk werk
```

