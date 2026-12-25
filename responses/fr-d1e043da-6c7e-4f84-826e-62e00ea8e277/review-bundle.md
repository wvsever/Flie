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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.5,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 }
]
```

## lk-3c073326-274c-41a4-b7e3-217331ef2a2a

- inputSha256: `518a4fa714eda607830c4233659bbdf51b1113e726132b96c3f33e01ab8753f8`
- dependencyDigests: `{}`
- passages: royal-decree-2026-09-16/p-f52df19615d30c8ddf5c4a05 (cited), royal-decree-2026-09-16/p-ed566d012352c4f1d697d32c (context), checkinatwork-amendment-royal-decree-2026-09-16/p-b27de0daeb5fe0ee8a278c1e (context), checkinatwork-amendment-royal-decree-2026-09-16/p-0fe97914b0906c9da9b863e0 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-c1242918a01ddb28eb6199dd (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (cited), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-e05b5ba62f63ddd734aa2c24 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-3f238f838f8bc4529a23abea (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-c603c4996ac6e7824e269587 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-8277d5f64c7644bb84f890c4 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-f546d0b63c25d6d5a5e07ee9 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-4ee23068a98e01805696b683 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-e13d5c7e2ad47ec29a7c9659 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-ce19e5229ae3e1ee49ea98b4 (context), programme-act-2026/p-25f371e1113041ed758bc460 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (cited), programme-act-2026/p-6393a50b6bff817441c78085 (cited), programme-act-2026/p-53b2450c31c8663d5ce8efed (cited), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (cited), programme-act-2026/p-28c919c227d4b4a905e3c395 (cited), programme-act-2026/p-6f45c7903d3e138bf58d2fab (cited), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (cited), programme-act-2026/p-06a50aa47a73d628a4081a40 (cited), programme-act-2026/p-9d8091907b19bcb1f392e609 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), liantis-checkinatwork-postponement-2026-09-11/p-d7f9be2af68f26dd193d4337 (context), liantis-checkinatwork-postponement-2026-09-11/p-11c7b10b1ca25d1f0689c960 (cited), liantis-checkinatwork-postponement-2026-09-11/p-21f732a0a8e2cc773b8ef4da (context), liantis-checkinatwork-postponement-2026-09-11/p-f6c14bf57f398e5839c4c493 (context), liantis-checkinatwork-postponement-2026-09-11/p-7f9e5914699349f4138ce20a (cited), liantis-checkinatwork-postponement-2026-09-11/p-b9e15aa6f19403b036ecdf39 (context), news-construction-check-out-2026-02-14/p-86fb15875223b8fe6e2ff18a (cited), hrpbw-advice-281-check-out-construction/p-14d60db53a48869ba5d70323 (context), hrpbw-advice-281-check-out-construction/p-a88c1f49963a53d3602439b5 (cited), hrpbw-advice-281-check-out-construction/p-d84646e9001b33a9e79f8fb3 (context), hrpbw-advice-281-check-out-construction/p-b3433341fcc687975bc0415e (context), hrpbw-advice-281-check-out-construction/p-3b680f377d402f932ce39af3 (cited), hrpbw-advice-281-check-out-construction/p-23fbd5817c4c90410a355e2d (cited), nar-advice-2465-attendance-registration/p-b9aa19ddf939783e8d85abfa (cited), nar-advice-2465-attendance-registration/p-9a3725d80fd54c835bfa2c88 (cited), nar-advice-2465-attendance-registration/p-9f023fc84b0818ad77c1bd57 (context), nar-advice-2465-attendance-registration/p-1f4a58d40d77313b6530b667 (context), chamber-dossier-56k1378-programme-act-2026/p-14d7ef59d61e463a7ac28092 (context), chamber-dossier-56k1378-programme-act-2026/p-906b1be9578167fef9fab092 (cited), chamber-dossier-56k1378-programme-act-2026/p-85f98caa57279dcd536f683d (context), beswic-check-out-at-work-2026-10-09/p-4e0469e6a7a23e68b9093a41 (context), beswic-check-out-at-work-2026-10-09/p-2930d3634d838e7ad836b8fe (cited), beswic-check-out-at-work-2026-10-09/p-2dba88609328825894a05e79 (context), beswic-check-out-at-work-2026-10-09/p-b278fda4a3de262f73aafe01 (cited), beswic-check-out-at-work-2026-10-09/p-04779ecbd71dc9f6868c6033 (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-eac31bd69687c59e441c5132 (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-264ef9a640accfa1e686f2dc (cited), council-of-state-advice-79084-checkinatwork-2026-04-15/p-b58dcf3132c395b2bf5f883b (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-7afb3b54ec56f29da1ac85f2 (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-fce0ffc083ee50d5236494c6 (cited), council-of-state-advice-79084-checkinatwork-2026-04-15/p-47238a5ef17df6a6de24514b (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-4507aefd9b2661495eef0229 (cited), council-of-state-advice-79084-checkinatwork-2026-04-15/p-91c7af8b7b9eb5b1af06f69c (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-8682cab9d0bf2bdcb82cb559 (cited), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-72772a730fffdeb02506a31c (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-382351b3d3131cc0fede9024 (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-b4bdfe12e05e792dfd89132c (cited), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-7fc486dba6e7deb19aa02d81 (cited), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-8022941ba2ffba6aede46692 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3c073326-274c-41a4-b7e3-217331ef2a2a","kind":"amendment","title":"Royal decree of 16 September 2026 (Gazette 25 September 2026) amending the royal decree of 11 February 2014 on electronic presence registration: full title, amended articles and entry into force on 1 January 2027","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2026-09-16","passageId":"p-f52df19615d30c8ddf5c4a05","quote":"SOCIALE ZEKERHEID SECURITE SOCIALE"},{"id":"e2","sourceId":"royal-decree-2026-09-16","passageId":"p-f52df19615d30c8ddf5c4a05","quote":"16 SEPTEMBER 2026. — Koninklijk besluit tot wijziging van het"},{"id":"e3","sourceId":"royal-decree-2026-09-16","passageId":"p-f52df19615d30c8ddf5c4a05","quote":"koninklijk besluit van 11 februari 2014 tot uitvoering van de"},{"id":"e4","sourceId":"royal-decree-2026-09-16","passageId":"p-f52df19615d30c8ddf5c4a05","quote":"artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde"},{"id":"e5","sourceId":"royal-decree-2026-09-16","passageId":"p-f52df19615d30c8ddf5c4a05","quote":"van 27 december 2012 tot invoering van de elektronische registratie"},{"id":"e6","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-0fe97914b0906c9da9b863e0","quote":"16 SEPTEMBER 2026. - Koninklijk besluit tot wijziging van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter"},{"id":"e7","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-0fe97914b0906c9da9b863e0","quote":"van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen"},{"id":"e8","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-0fe97914b0906c9da9b863e0","quote":"Publicatie: 25 september 2026"},{"id":"e9","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-0fe97914b0906c9da9b863e0","quote":"Inwerkingtreding : 1 januari 2027"},{"id":"e10","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e11","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e12","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e13","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e14","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-3f238f838f8bc4529a23abea","quote":"Artikel 1. In artikel 1, eerste lid, van het koninklijk besluit van 11 februari 2014"},{"id":"e15","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-c603c4996ac6e7824e269587","quote":"Art. 2. In artikel 4 van hetzelfde besluit"},{"id":"e16","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-8277d5f64c7644bb84f890c4","quote":"Art. 3. In artikel 7, 4"},{"id":"e17","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-f546d0b63c25d6d5a5e07ee9","quote":"Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6"},{"id":"e18","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-4ee23068a98e01805696b683","quote":"Art. 5. In artikel 9 van hetzelfde besluit"},{"id":"e19","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-e13d5c7e2ad47ec29a7c9659","quote":"Art. 6. Artikel 10 van hetzelfde besluit wordt opgeheven."},{"id":"e20","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-d5b36c8d95586fed9cdd8a1f","quote":"Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5"},{"id":"e21","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-98b23182f24e79625c7b15d8","quote":"belast met de uitvoering van dit besluit"},{"id":"e22","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen"},{"id":"e23","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;"},{"id":"e24","sourceId":"programme-act-2026","passageId":"p-53b2450c31c8663d5ce8efed","quote":"verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats."},{"id":"e25","sourceId":"programme-act-2026","passageId":"p-641cebde95f9dd3aa4ddd8f1","quote":"zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten."},{"id":"e26","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"paragraaf 1 wordt aangevuld met de woorden \"bij elke aankomst en vertrek\";"},{"id":"e27","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"zelf over een registratiemiddel beschikken."},{"id":"e28","sourceId":"programme-act-2026","passageId":"p-6f45c7903d3e138bf58d2fab","quote":"een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit"},{"id":"e29","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."},{"id":"e30","sourceId":"programme-act-2026","passageId":"p-b279b0d240c651b857093dd1","quote":"op de bouwplaats registreert bij elke aankomst en elk vertrek"},{"id":"e31","sourceId":"programme-act-2026","passageId":"p-06a50aa47a73d628a4081a40","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum, en uiterlijk op 1 januari 2027."},{"id":"e32","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e33","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e34","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e35","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Meer informatie volgt binnenkort op de portaalpagina van Check in and out at work."},{"id":"e36","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-11c7b10b1ca25d1f0689c960","quote":"intussen heeft de RSZ bevestigd dat de inwerkingtreding wordt verschoven naar 1 april 2027"},{"id":"e37","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-7f9e5914699349f4138ce20a","quote":"Tot en met 31 maart 2027 blijft het huidige systeem van aanwezigheidsregistratie van toepassing."},{"id":"e38","sourceId":"liantis-checkinatwork-postponement-2026-09-11","passageId":"p-7f9e5914699349f4138ce20a","quote":"Vanaf 1 april 2027 zullen de nieuwe regels effectief van kracht worden."},{"id":"e39","sourceId":"news-construction-check-out-2026-02-14","passageId":"p-86fb15875223b8fe6e2ff18a","quote":"De ministerraad keurt een ontwerp van koninklijk besluit goed dat de elektronische registratie van werknemers bij het verlaten van een tijdelijke of mobiele bouwplaats verplicht."},{"id":"e40","sourceId":"news-construction-check-out-2026-02-14","passageId":"p-86fb15875223b8fe6e2ff18a","quote":"De registratie moet onmiddellijk en ter plaatse gebeuren."},{"id":"e41","sourceId":"news-construction-check-out-2026-02-14","passageId":"p-86fb15875223b8fe6e2ff18a","quote":"Het ontwerp van koninklijk besluit wordt ter advies voorgelegd aan de Gegevensbeschermingsautoriteit, de Hoge Raad voor Preventie en Bescherming op het werk, en de Raad van State."},{"id":"e42","sourceId":"hrpbw-advice-281-check-out-construction","passageId":"p-a88c1f49963a53d3602439b5","quote":"De Hoge Raad voor Preventie en Bescherming op het Werk brengt een unaniem positief advies uit over het"},{"id":"e43","sourceId":"hrpbw-advice-281-check-out-construction","passageId":"p-3b680f377d402f932ce39af3","quote":"Het OKB brengt terminologische wijzigingen aan in het KB van 11 februari 20141, teneinde het aan te passen"},{"id":"e44","sourceId":"hrpbw-advice-281-check-out-construction","passageId":"p-23fbd5817c4c90410a355e2d","quote":"overgangstermijn, zodat alle betrokken partijen tijdig kunnen worden geïnformeerd en de noodzakelijke"},{"id":"e45","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-9a3725d80fd54c835bfa2c88","quote":"uiterlijk op 1 januari 2027 is vastgesteld."},{"id":"e46","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-b9aa19ddf939783e8d85abfa","quote":"van koninklijk besluit artikel 4 van het koninklijk besluit van 11 februari 2014 aanpast"},{"id":"e47","sourceId":"chamber-dossier-56k1378-programme-act-2026","passageId":"p-906b1be9578167fef9fab092","quote":"Indieningsdatum 23/02/2026"},{"id":"e48","sourceId":"chamber-dossier-56k1378-programme-act-2026","passageId":"p-906b1be9578167fef9fab092","quote":"Stemming Kamer 28/05/2026"},{"id":"e49","sourceId":"chamber-dossier-56k1378-programme-act-2026","passageId":"p-906b1be9578167fef9fab092","quote":"Staatsblad datum 01/06/2026"},{"id":"e50","sourceId":"beswic-check-out-at-work-2026-10-09","passageId":"p-2930d3634d838e7ad836b8fe","quote":"De regelgeving wordt nu verder uitgebreid met een verplichte registratie bij het verlaten van de werf vanaf 1 april 2027: Check Out at Work."},{"id":"e51","sourceId":"beswic-check-out-at-work-2026-10-09","passageId":"p-b278fda4a3de262f73aafe01","quote":"Dit besluit past het bestaande KB van 11 februari 2014 aan de nieuwe wettelijke context aan en legt de praktische regels vast voor de IN- en OUT-registratie."},{"id":"e52","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-264ef9a640accfa1e686f2dc","quote":"Het advies, waarvan de tekst hierna volgt, is gegeven op 15 april 2026."},{"id":"e53","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-fce0ffc083ee50d5236494c6","quote":"anticipatieve registratie uit te sluiten."},{"id":"e54","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-fce0ffc083ee50d5236494c6","quote":"Het ontwerp vindt rechtsgrond in het in de aanhef vermelde artikel 31ter, §§ 1,"},{"id":"e55","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-fce0ffc083ee50d5236494c6","quote":"Gegevensbeschermingsautoriteit werden gevraagd, maar nog"},{"id":"e56","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-4507aefd9b2661495eef0229","quote":"de Koning te bepalen datum en uiterlijk op 1 januari 2027"},{"id":"e57","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-4507aefd9b2661495eef0229","quote":"datum in werking te laten treden als de bepalingen van hoofdstuk 1 van titel 6 van de voormelde,"},{"id":"e58","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-4507aefd9b2661495eef0229","quote":"werking te laten treden bij het thans te nemen besluit,"},{"id":"e59","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-8682cab9d0bf2bdcb82cb559","quote":"20 maart 2026 20 mars 2026"},{"id":"e60","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-b4bdfe12e05e792dfd89132c","quote":"een check-out in real time voorziet en dat op 1 januari"},{"id":"e61","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-b4bdfe12e05e792dfd89132c","quote":"2027 in werking zou treden, moet daarom zorgen voor"},{"id":"e62","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-7fc486dba6e7deb19aa02d81","quote":"De voorafgaande registratie zal worden afge-"},{"id":"e63","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-7fc486dba6e7deb19aa02d81","quote":"ringsbesluit werd reeds in eerste lezing goedgekeurd"},{"id":"e64","sourceId":"programme-act-2026","passageId":"p-53b2450c31c8663d5ce8efed","quote":"het tweede lid wordt opgeheven"},{"id":"e65","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"paragraaf 3 wordt opgeheven"},{"id":"e66","sourceId":"programme-act-2026","passageId":"p-641cebde95f9dd3aa4ddd8f1","quote":"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt"}],"actor":{"text":"Royal decree of 16 September 2026, published under the Federal Public Service Social Security heading in the Gazette of 25 September 2026; the ministers for Work, Social Affairs and Combating Social Fraud are charged with its implementation.","evidenceIds":["e1","e2","e6","e8","e21"]},"action":{"text":"Amends the royal decree of 11 February 2014 implementing arts. 31ter, 31quinquies, 31sexies and 31septies of the Act of 4 August 1996 on well-being at work and art. 13 of the Act of 27 December 2012 introducing electronic presence registration on temporary or mobile construction sites: art. 1 (database security standard), art. 4 (simultaneous and anticipatory registration wording removed), art. 7, 4° (last sentence repealed), art. 8, 6° (replaced), art. 9 (immediate registration only), art. 10 (repealed) and art. 11, 5° (repealed). Its art. 8 also brings into force title 6, chapter 1 of the Programme Act of 30 May 2026 (arts. 124 to 131), which amends the Welfare Act of 4 August 1996: registration data include the time of each arrival on and each departure from the site (art. 31ter, § 2, 6°, with new 5° and 7°; art. 124); the persons of art. 31quater, § 1 are responsible for delivering, placing and keeping the on-site device working, and the second paragraph of art. 31quater, § 2 is repealed (art. 125; the content of the repealed paragraph is not read here); contractors and subcontractors make sure each person who enters the site on their behalf (in zijn opdracht) can register before entering or leaving the site, and data are sent immediately (art. 126); registration is at each arrival and departure instead of daily, with the social security online application each person must have own registration means, and paragraph 3 of art. 31sexies is repealed (art. 127, 4°; the content of the repealed paragraph is not read here); access to the data needs a prior deliberation of the information security committee instead of an authorisation of the sectoral committee (art. 128); and Social Penal Code art. 132/1 follows the arrival-and-departure wording (art. 130).","evidenceIds":["e2","e3","e4","e5","e6","e7","e14","e15","e16","e17","e18","e19","e20","e22","e23","e24","e25","e26","e27","e28","e30","e64","e65","e66"]},"timing":[{"text":"Art. 8: this decree and title 6, chapter 1 of the Programme Act of 30 May 2026 enter into force on 1 January 2027; the 2014 wording stays in force until 31 December 2026. Justel's metadata gives the same date.","evidenceIds":["e9","e10","e11","e12","e13"]},{"text":"Programme Act arts. 129 and 131 leave the entry into force of sections 1 (Welfare Act) and 2 (Social Penal Code) to a date set by the King and at the latest 1 January 2027; art. 8, 1° of this decree sets 1 January 2027 for the whole of chapter 1, so both sections and this decree start on the same day.","evidenceIds":["e11","e29","e31"]},{"text":"RSZ guidance (Checkinatwork portal notice of 30 July 2026, INSTRUCTION, not law): the IN and OUT registration obligation of title 6, chapter 1 of the Programme Act will only take effect on 1 April 2027, to ensure a fully working application, and from that date works in immovable property can no longer be registered in Check in at work; more information is to follow on the Check in and out at work portal page. This differs from the 1 January 2027 that art. 8 of this decree (legislation) sets.","evidenceIds":["e32","e33","e34","e35"]},{"text":"SECONDARY commentary (Liantis, 11 September 2026, not law): RSZ confirmed that the entry into force moves to 1 April 2027 and the current system applies until 31 March 2027; no legal instrument for 1 April 2027 is named. Art. 8 of this decree (legislation) still sets 1 January 2027.","evidenceIds":["e36","e37","e38"]},{"text":"Preparatory history (not law): the Council of Ministers approved the draft royal decree on 13 February 2026 (government press release, news.belgium.be, INSTRUCTION) and sent it for advice to the Data Protection Authority, the High Council for Prevention and Protection at Work and the Council of State; the High Council gave a unanimous positive advice on 2 June 2026, describing the draft as terminological changes adapting the 2014 decree to the Programme Act, and asked for a sufficiently broad transitional period; the National Labour Council (advice 2.465 of 21 October 2025) noted that the draft decree's entry into force was set at the latest on 1 January 2027. The Programme Act bill was filed on 23 February 2026, adopted by the Chamber on 28 May 2026 and published in the Gazette on 1 June 2026 (Chamber dossier 56K1378).","evidenceIds":["e39","e40","e41","e42","e43","e44","e45","e46","e47","e48","e49"]},{"text":"FOD WASO guidance (Beswic, 9 October 2026, INSTRUCTION, not law): describes this decree as adapting the 2014 decree to the new legal context and laying down the practical rules for IN and OUT registration, and puts compulsory registration on leaving the site from 1 April 2027; it names no text for the April date. Art. 8 of this decree (legislation) sets 1 January 2027.","evidenceIds":["e50","e51"]},{"text":"Council of State, advice 79.084/16 of 15 April 2026 (not law): the draft aims to exclude anticipatory registration and has its legal basis in Welfare Act art. 31ter, §§ 1, second paragraph, and 3; the advices of the High Council and of the Data Protection Authority had been requested but not yet received; draft art. 7 set entry into force on a date set by the King and at the latest 1 January 2027, which the Council found pointless as a delegation to the King himself; the delegate confirmed the aim was the same date as title 6, chapter 1 of the Programme Act, and the Council advised that the decree itself bring those provisions into force if that was intended. Art. 8 of the signed decree does that, setting 1 January 2027 for both.","evidenceIds":["e52","e53","e54","e55","e56","e57","e58"]},{"text":"Social Affairs committee report of 20 March 2026 (doc 56-1378/024, parliamentary record, not law): the minister says the system with check-in and check-out in real time would enter into force on 1 January 2027, that prior registration will be abolished, and that the implementing decree had been approved in first reading by the Council of Ministers.","evidenceIds":["e59","e60","e61","e62","e63"]}],"limitations":["Verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998) and the Gazette excerpt royal-decree-2026-09-16 (printed pages 51471 and 51472): full title, operative arts. 1 to 9 and entry into force on 1 January 2027 (art. 8). The two texts agree; the Justel metadata line \"Inwerkingtreding\" is publisher metadata, art. 8 is the legislation.","Programme Act of 30 May 2026, title 6, chapter 1 (chapter heading and arts. 124 to 131) read in programme-act-2026 (Justel page as published); it shows the amending instructions, not the consolidated Welfare Act or Social Penal Code. The detailed claims are in separate propositions (arts. 124 to 127 and 130 to 131 from other batches, art. 128 in lk-d952d541-6347-4755-81a0-72dac444becd).","The decree contains no transitional provision. Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8. Still open after the RSZ pages, the Beswic article, the National Labour Council and High Council advices and the Liantis commentary: which legal rules apply to registrations between 1 January and 31 March 2027 (Liantis, SECONDARY, says only that the current system stays in place until 31 March 2027; the RSZ notice says only that from 1 April 2027 works in immovable property can no longer be registered in Check in at work, implying that service stays in use until then); the technical channel and data for a departure (OUT) (RSZ guidance in rsz-ciao-leaflet-construction and rsz-ciao-employer-page now says the person registers their own arrival and departure immediately and on site; no interface specification was archived); and how anticipatory registrations made before 1 January 2027 for later days are treated.","Justel has no consolidated version of the 2014 decree from 2027 yet; the archived base text royal-decree-2014-02-11 stops at 19 December 2022. The decree of 16 September 2026 does not add departure registration to the decree's own art. 7; departure registration rests on the Act (art. 31ter, § 2, 6° and art. 31sexies, § 1 as amended).","Gazette PDF is two-column (Dutch and French interleaved in extraction); the archived copy is an excerpt of the edition (PDF pages 37 and 38; ADR 0055).","The preparatory texts were read as archived: the press release of 14 February 2026 (news-construction-check-out-2026-02-14) and High Council advice 281 describe the draft, not the signed decree; the National Labour Council advice 2.465 cites draft article numbers (draft arts. 1, 4 and 5 for arts. 4, 9 and 10 of the 2014 decree) that differ from the signed decree (arts. 2, 5 and 6); the Council of State's advice 79.084/16 is now archived and read (council-of-state-advice-79084-checkinatwork-2026-04-15); the Data Protection Authority's advice 142/2026 of 1 July 2026 on the draft decree is archived (dpa-advice-2026-142-construction-attendance-royal-decree, French, not law; not used as evidence for the claims): it had no particular data-protection observation on the draft, referred back to its advice 24/2026 on the Programme Act, and asked to delete the reference in art. 1 of the 2014 decree to security standards set by the Authority, because it is not competent to set them; art. 1 of the signed decree replaces that reference by measures under art. 32 of Regulation (EU) 2016/679.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: Council of State advice 79.084/16 and committee report 024 are archived and read; two timing claims were added and the limitation that said the advice and the reports were not read was corrected. Both give only 1 January 2027; the advice explains why art. 8 itself brings the Act's chapter into force. No text gives a legal basis for 1 April 2027; the Data Protection Authority's advice 142/2026 (dpa-advice-2026-142-construction-attendance-royal-decree) names no start date.","LR5 improvement 2026-12-10: action now also records art. 125, 2° (repeal of the second paragraph of art. 31quater, § 2), art. 127, 4° (repeal of paragraph 3 of art. 31sexies) and the words 'in zijn opdracht' of art. 126, with new evidence from the Programme Act of 30 May 2026; what the repealed paragraphs said is not stated here because their text is not quoted in this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10","e11","e12"],"note":"Art. 8 of the royal decree of 16 September 2026: the decree and title 6, chapter 1 of the Programme Act of 30 May 2026 enter into force on 1 January 2027. RSZ guidance gives 1 April 2027 for the registration duty; it does not amend art. 8 (see timing)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text."},"verifiedOn":"2026-12-25"}}
```

## lk-4329f37d-1c9d-493b-8e5b-54a35a662124

- inputSha256: `c446e20c9e011d03f71f93438ec5dd392d25d24a6975221b5230c89cc1cd8f9e`
- dependencyDigests: `{}`
- passages: rsz-ciao-who/p-487602b358727ca124d4c4dc (context), rsz-ciao-who/p-1a5c618601d342f94901b74c (cited), rsz-ciao-who/p-bfa84f645166527572e18812 (context), chamber-doc-56-1378-001-programme-act-bill/p-57fe24a02968b59a674e9171 (context), chamber-doc-56-1378-001-programme-act-bill/p-b44acee27e44d941da2e6c1a (cited), chamber-doc-56-1378-001-programme-act-bill/p-5a2801dc268be09cbf4422a3 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), rsz-ciao-employer-page/p-0641e6d451465f0caf204963 (context), rsz-ciao-employer-page/p-1bf8629313e90e92cfb2937d (cited), rsz-ciao-employer-page/p-73690db743d47a0ba420829d (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), programme-act-2026/p-25f371e1113041ed758bc460 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (cited), programme-act-2026/p-6393a50b6bff817441c78085 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4329f37d-1c9d-493b-8e5b-54a35a662124","kind":"obligation","title":"RSZ guidance (not law): Check in and out at work (from 1 January 2027 under the royal decree of 16 September 2026; RSZ guidance: from 1 April 2027): a self-employed person who uses subcontractors is bound by the same registration rules as employers","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-ciao-who","passageId":"p-1a5c618601d342f94901b74c","quote":"Zelfstandigen die beroep doen op onderaannemers zijn gebonden aan dezelfde regels als werkgevers."},{"id":"e2","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-b44acee27e44d941da2e6c1a","quote":"een badgesysteem waarvoor de aannemer-werkgever"},{"id":"e3","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-b44acee27e44d941da2e6c1a","quote":"zijn werknemer of de zelfstandige die in zijn opdracht"},{"id":"e4","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-b44acee27e44d941da2e6c1a","quote":"goed gebeuren door een QR-code."},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e6","sourceId":"rsz-ciao-employer-page","passageId":"p-1bf8629313e90e92cfb2937d","quote":"Vanaf 1 april 2027 wordt deze verplichte aanwezigheidsregistratie uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton, voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag, exclusief btw, gelijk is aan of hoger is dan 500.000 euro."},{"id":"e7","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e8","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e9","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen"}],"actor":{"text":"Self-employed persons who use subcontractors (RSZ guidance for Check in and out at work).","evidenceIds":["e1"]},"action":{"text":"Are bound by the same rules as employers for presence registration in Check in and out at work; those employer duties (registration system for subcontractors, compatible registration means, informing staff, correct and immediate transmission, no registration in advance for others) are stated in lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad.","evidenceIds":["e1"]},"conditions":[{"text":"Explanatory memorandum to the Programme Act bill (doc 56-1378/001, not law): with a badge system the contractor-employer must make a badge available to its employee or to the self-employed person who enters the workplace on its behalf; registration can equally be done with a QR code.","evidenceIds":["e2","e3","e4"]},{"text":"Only for works on temporary or mobile construction sites whose total amount excluding VAT is EUR 500,000 or more (Welfare Act, art. 31bis, § 2; the RSZ employer page gives the same amount).","evidenceIds":["e5","e6"]}],"timing":[{"text":"Legislation (default): from 1 January 2027, the date on which the royal decree of 16 September 2026, art. 8, puts chapter 1 of title 6 of the Programme Act of 30 May 2026 in force. Until then the current Checkinatwork rule applies (lk-0dd3bfbc-e2c5-4335-88f9-7a843cbdf592).","evidenceIds":["e7","e8","e9"]},{"text":"RSZ guidance (INSTRUCTION, not law): the IN and OUT registration for works in immovable property applies from 1 April 2027. Guidance does not amend art. 8 of the royal decree.","evidenceIds":["e6"]}],"limitations":["Source of the claim is RSZ guidance (rsz-ciao-who, INSTRUCTION) and the bill's explanatory memorandum (preparatory), not law. The binding texts from 1 January 2027 are stated in lk-57eb9e5f-8aba-4471-a767-051a1448963e (data to register), lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc (registration device), lk-8d0d007c-fcb1-432b-9199-299fdf755dfe (each contractor and subcontractor takes the measures so that each person entering on its instructions can register) and lk-47f4364c-db3f-4846-b262-8988321a843c (registration at each arrival and departure). The page does not list which employer rules a self-employed person without employees must apply.","Date conflict: this is conflict 1 of open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, covered by decision D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc. Under D-047877e9-2593-41f5-8123-bc55b8264a28 the default is the date of the instrument in force: the Check in and out at work rules apply from 1 January 2027 (royal decree of 16 September 2026, art. 8, putting chapter 1 of title 6 of the Programme Act of 30 May 2026 in force), so the current Checkinatwork rule ends on 31 December 2026. RSZ's 1 April 2027 is guidance only and does not amend art. 8; the company's administrator sets the date it applies, recorded as the company's own unvalidated value. The sources for both readings are recorded in lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1.","The self-employed person's own registration (immediately and on site, no advance registration, changes to its registrations requested from RSZ) is stated in lk-967f1df8-7ac8-4563-b2f0-690eba381d53 and is not repeated here.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","LR5 improvement 2026-12-10: split from lk-b34262d6-dd5d-434e-b92f-52bb2a26f8e6, which mixed this rule with the current Checkinatwork rule without dates. This record keeps the Check in and out at work point specific to a self-employed person who uses subcontractors and the bill memorandum on badges, dated under D-047877e9-2593-41f5-8123-bc55b8264a28, and adds the art. 31bis, § 2 threshold."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b34262d6-dd5d-434e-b92f-52bb2a26f8e6","evidenceIds":["e1","e3"],"note":"Successor for the Check in and out at work period, taken from evidence e4 and e7 of the original (same passages)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e7","e8","e9"],"note":"Date in the law: the royal decree of 16 September 2026, art. 8, puts chapter 1 of title 6 of the Programme Act of 30 May 2026 in force on 1 January 2027. The record itself is RSZ guidance about those rules; RSZ gives 1 April 2027 for works in immovable property (e6). That is guidance and does not change art. 8; the company's administrator sets the date it applies (D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Programme Act or royal decree; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-acf396ee-61f0-4885-9c8e-2e95433f5aff

- inputSha256: `a861e8045a4cfd62969d3747c882b481528ab629bfca5d9d8353bd58e0f6a59c`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-13b09560f1ab1d8787bbded3 (context), pc124-cao-2005-12-22-working-time/p-1de8b83df9bf153836d7bebf (cited), pc124-cao-2005-12-22-working-time/p-4722a4a5a9950d808c06d5d2 (cited), pc124-cao-2005-12-22-working-time/p-c5c056a7dfb5d1b566f24184 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-f3bbac31fd30bbde2ace9ece (cited), labour-act-2026-05-18/p-85e756603e1922d816b60b99 (cited), labour-act-2026-05-18/p-76ba830dd18525c1bbaad57c (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (cited), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-acf396ee-61f0-4885-9c8e-2e95433f5aff","kind":"threshold","title":"PC 124 working-time CAO 2005 art. 55 (full-time workers): working-day limits 06:00-19:00 set by derogation from art. 4 of the Act of 6 April 1960 (art. 4, 1° and 4bis repealed from 1 June 2026; effect since then unknown); building-materials delivery 05:00-19:30 from April to October on request","actor":{"text":"PC 124 undertakings (art. 1) and their full-time manual workers (art. 5).","evidenceIds":["e4","e15"]},"action":{"text":"As written, by derogation from art. 4 of the Act of 6 April 1960 on the execution of construction works, the CAO sets the limits for the start and end of the working day at 06:00 and 19:00. Art. 4, 1° and art. 4bis of that Act were repealed from 1 June 2026, so whether these limits have any effect from that date is unknown.","evidenceIds":["e1","e2","e3","e4","e5","e6","e18","e19","e20","e21","e22"]},"exceptions":[{"text":"Building-materials trading undertakings: for workers delivering building materials, the limits are 05:00 and 19:30 from 1 April to 31 October inclusive, but only once the employer has filed a request with the joint committee.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"]}],"timing":[{"text":"Seasonal exception 1 April - 31 October; CAO in force 1 January 2006.","evidenceIds":["e9","e10","e14"]},{"text":"Art. 4, 1° and art. 4bis of the Act of 6 April 1960 repealed from 1 June 2026 (Act of 18 May 2026, arts. 19, 20 and 27); effect of the art. 55 limits from that date unknown.","evidenceIds":["e18","e19","e20","e21","e22"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e23","e24","e25","e26","e27","e28","e29","e30","e31"]}],"quantities":[{"text":"06:00-19:00 generally; 05:00-19:30 for delivery workers in the season.","evidenceIds":["e5","e6","e10"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Art. 4, 1° and art. 4bis of the Act of 6 April 1960 (source construction-works-act-1960), from which art. 55 derogates, were repealed from 1 June 2026 by arts. 19 and 20 of the Act of 18 May 2026 (source labour-act-2026-05-18); the saved copy no longer shows what they said, so whether the limits of art. 55 still have any effect was not settled; the CAO of 12 June 2014 adds an art. 53bis that also derogates from art. 4, 2° of that Act for Saturday student work. Municipal noise or working-hour rules (REG-bc1cc87f) are separate. Flie may show an office-side note for check-ins outside these limits; never a block.","LR5 improvement 2026-12-11: currency. Title, action and timing now say that the 06:00-19:00 limits are the CAO's limits by derogation from art. 4 of the Act of 6 April 1960, whose 1° and art. 4bis were repealed by arts. 19 and 20 of the Act of 18 May 2026 with effect from 1 June 2026 (art. 27; consolidated 1960 Act notes) (e18, e19, e20, e21, e22); the effect of the limits from 1 June 2026 stays unknown.","LR5 improvement 2026-12-11: scope. Art. 5 of the CAO (e15) makes its provisions apply only to the art. 1 workers employed full time (\"werknemers die voltijds zijn tewerkgesteld\"); part-time workers fall outside this CAO rule.","LR5 improvement 2026-12-11: the archived FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-nl, guidance only, last changed 13 October 2026, section 4.4, passage p-1f1f4f0674cc2537d0a4b3e0) lists the CAO of 22 December 2005 (78810) with a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006) and the amending CAO of 26 June 2023 (181723) with a royal decree of 25 December 2023 (Gazette 23 January 2024). Both royal decrees are archived (pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 and pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25) and confirm these dates; the general binding force of the CAO of 22 December 2005 rests on the first (see timing), not on the posting sheet, which is guidance."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1de8b83df9bf153836d7bebf","quote":"Artikel 55. §1. In afwijking op artikel 4 van de wet"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1de8b83df9bf153836d7bebf","quote":"van 6 april 1960 betreffende de uitvoering van"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1de8b83df9bf153836d7bebf","quote":"bouwwerken, worden de grenzen voor het begin"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1de8b83df9bf153836d7bebf","quote":"en het einde van de arbeidsdag voor de in artikel 1"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1de8b83df9bf153836d7bebf","quote":"bedoelde ondernemingen, vastgesteld op 6 uur en"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1de8b83df9bf153836d7bebf","quote":"19 uur."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4722a4a5a9950d808c06d5d2","quote":"§ 2. In afwijking van §1 worden de grenzen voor"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4722a4a5a9950d808c06d5d2","quote":"ondernemingen van de bouwmaterialenhandel,"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4722a4a5a9950d808c06d5d2","quote":"vastgesteld, tijdens de période gaande van 1 april"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4722a4a5a9950d808c06d5d2","quote":"tôt en met 31 oktober op 5 uur en 19 u 30 uur voor"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4722a4a5a9950d808c06d5d2","quote":"de arbeiders die betrokken worden bij de levering"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4722a4a5a9950d808c06d5d2","quote":"maar ingaan indien de werkgever daaromtrent een"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4722a4a5a9950d808c06d5d2","quote":"aanvraag heeft ingediend bij het Paritair Comité"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e18","sourceId":"labour-act-2026-05-18","passageId":"p-f3bbac31fd30bbde2ace9ece","quote":"Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1"},{"id":"e19","sourceId":"labour-act-2026-05-18","passageId":"p-85e756603e1922d816b60b99","quote":"Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven."},{"id":"e20","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e21","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e22","sourceId":"construction-works-act-1960","passageId":"p-971950b6d9bd33b7075df9f9","quote":"<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e28","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e31","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e14","e28"],"note":"Art. 58: the agreement is in force from 1 January 2006, and generally binding from the same day (see timing)."},"applicationUntil":{"status":"UNKNOWN","note":"The agreement has no end date, but its limits derogate from art. 4 of the Act of 6 April 1960, whose 1° and art. 4bis were repealed from 1 June 2026 (arts. 19, 20 and 27 of the Act of 18 May 2026). No archived text says whether the limits still have effect from that day."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2026-09-16 p-f52df19615d30c8ddf5c4a05 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
BELGISCH STAATSBLAD — 25.09.2026 — MONITEUR BELGE 51471
FEDERALE OVERHEIDSDIENST SERVICE PUBLIC FEDERAL
SOCIALE ZEKERHEID SECURITE SOCIALE
[2026/201998] [2026/201998]
16 SEPTEMBER 2026. — Koninklijk besluit tot wijziging van het 16 SEPTEMBRE 2026. — Arrêté royal modifiant l’arrêté royal du
koninklijk besluit van 11 februari 2014 tot uitvoering van de 11 février 2014 portant exécution des articles 31ter, § 1er, alinéa 2 et
artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde § 3, alinéa 1er, 31quinquies, alinéa 4, 31sexies, § 2, alinéas 3 et 4 et
lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de 31septies, alinéa 3 de la loi du 4 août 1996 relative au bien-être des
wet van 4 augustus 1996 betreffende het welzijn van de werkne- travailleurs lors de l’exécution de leur travail et de l’article 13 de la
mers bij de uitvoering van hun werk en van artikel 13 van de wet loi du 27 décembre 2012 établissant l’enregistrement électronique
van 27 december 2012 tot invoering van de elektronische registratie des présences sur les chantiers temporaires ou mobiles
van aanwezigheden op tijdelijke of mobiele bouwplaatsen
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 4 augustus 1996 betreffende het welzijn van de Vu la loi du 4 août 1996 relative au bien-être des travailleurs lors de
werknemers bij de uitvoering van hun werk, artikel 31ter, § 1, l’exécution de leur travail, l’article 31ter, § 1er, alinéa 2, inséré par la loi
tweede lid, ingevoegd bij de wet van 8 december 2013, en § 3, du 8 décembre 2013, et § 3, inséré par la loi du 8 décembre 2013 et
ingevoegd bij de wet van 8 december 2013 en gewijzigd bij de wet van modifié par la loi du 26 décembre 2022;
26 december 2022;
Gelet op het koninklijk besluit van 11 februari 2014 tot uitvoering van Vu l’arrêté royal du 11 février 2014 portant exécution des arti-
```

### royal-decree-2026-09-16 p-ed566d012352c4f1d697d32c (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, cles 31ter, § 1er, alinéa 2 et § 3, alinéa 1er, 31quinquies, alinéa 4, 31sexies,
vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de § 2, alinéas 3 et 4 et 31septies, alinéa 3 de la loi du 4 août 1996 relative
wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij au bien-être des travailleurs lors de l’exécution de leur travail et de
de uitvoering van hun werk en van artikel 13 van de wet van l’article 13 de la loi du 27 décembre 2012 établissant l’enregistrement
27 december 2012 tot invoering van de elektronische registratie van électronique des présences sur les chantiers temporaires ou mobiles;
aanwezigheden op tijdelijke of mobiele bouwplaatsen;
Gelet op het advies van de inspecteur van Financiën, gegeven op Vu l’avis de l’Inspecteur des Finances, donnés le 10 juillet 2025;
10 juli 2025;
Gelet op het advies nr. 2.465 van de Nationale Arbeidsraad, gegeven Vu l’avis du Conseil national du travail, no 2.465 donné le
op 21 oktober 2025; 21 octobre 2025;
Gelet op de akkoordbevinding van de Minister van Begroting, Vu l’accord du Ministre du Budget, donné le 12 février 2026;
d.d. 12 februari 2026;
Gelet op advies nr. 281 van de Hoge Raad voor Preventie en Vu l’avis no 281 du Conseil supérieur pour la prévention et la
Bescherming op het werk, gegeven op 2 juni 2026; protection au travail, donné le 2 juin 2026;
Gelet op het advies van de Gegevensbeschermingsautoriteit Vu l’avis de l’Autorité de protection des données no 142/2026, donné
nr. 142/2026, gegeven op 1 juli 2026; le 1er juillet 2026;
Gelet op de regelgevingsimpactanalyse uitgevoerd op 4 februari 2026 Vu l’analyse d’impact de la réglementation réalisée le 4 février 2026
overeenkomstig artikelen 6 en 7 van de wet van 15 december 2013 conformément aux articles 6 et 7 de la loi du 15 décembre 2013 portant
houdende diverse bepalingen inzake administratieve vereenvoudiging; des dispositions diverses concernant la simplification administrative;
Gelet op advies nr. 79.084/16 van de Raad van State, gegeven op Vu l’avis no 79.084/16 du Conseil d’État, donné le 15 avril 2026, en
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-b27de0daeb5fe0ee8a278c1e (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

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
Dossiernummer : 2026091601
Naar boven
Naar boven
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-0fe97914b0906c9da9b863e0 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Titel
2026201998
16 SEPTEMBER 2026. - Koninklijk besluit tot wijziging van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen
Bron: Sociale Zekerheid
Publicatie: 25 september 2026
Nummer: 2026201998
bladzijde: 51471
Dossiernummer: 2026-09-16/01
Inwerkingtreding : 1 januari 2027
Deze tekst heeft de volgende teksten gewijzigd:
2014201196 2026003986
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-c1242918a01ddb28eb6199dd (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Inhoudstafel
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-d5b36c8d95586fed9cdd8a1f (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5° opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-58a882a36626cf89fd8e3060 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 8. Treden in werking op 1 januari 2027:
1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;
2° dit besluit.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-98b23182f24e79625c7b15d8 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### royal-decree-2026-09-16 p-4617b88c54dead12f42851db (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-4329f37d-1c9d-493b-8e5b-54a35a662124)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5 Art. 7. Dans l’article 11 du même arrêté, le 5o est abrogé.
opgeheven.
```

### royal-decree-2026-09-16 p-234af3c95525b1b18e73b4d0 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-4329f37d-1c9d-493b-8e5b-54a35a662124)

```text
Art. 8. Treden in werking op 1 januari 2027: Art. 8. Entrent en vigueur le 1er janvier 2027 :
1o Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 1o le Chapitre 1er du Titre 6 de la loi-programme du 30 mai 2026;
o
2 dit besluit. 2o le présent arrêté.
```

### royal-decree-2026-09-16 p-6175793e8ece9fa4d3e1ed76 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-4329f37d-1c9d-493b-8e5b-54a35a662124)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Art. 9. Le ministre qui a l’Emploi dans ses attributions, le ministre
Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding qui a les Affaires sociales dans ses attributions et le ministre qui a la
zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit. Lutte contre la Fraude sociale dans ses attributions sont chargés, chacun
en ce qui le concerne, de l’exécution du présent arrêté.
Gegeven te Brussel, 16 september 2026. Donné à Bruxelles, le 16 septembre 2026.
FILIP PHILIPPE
Van Koningswege: Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
D. CLARINVAL D. CLARINVAL
De Minister van Sociale Zaken, Le Ministre des Affaires sociales,
F. VANDENBROUCKE F. VANDENBROUCKE
De Minister van Sociale Fraudebestrijding, Le Ministre de la Lutte contre la Fraude sociale,
R. BEENDERS R. BEENDERS
*
FEDERALE OVERHEIDSDIENST ECONOMIE, SERVICE PUBLIC FEDERAL ECONOMIE,
K.M.O., MIDDENSTAND EN ENERGIE P.M.E., CLASSES MOYENNES ET ENERGIE
[C − 2026/006891] [C − 2026/006891]
7 SEPTEMBER 2026. — Koninklijk besluit tot wijziging van het 7 SEPTEMBRE 2026. — Arrêté royal modifiant l’arrêté royal du
koninklijk besluit van 12 maart 2002 betreffende de nadere regels 12 mars 2002 relatif aux modalités de pose de câbles qui pénètrent
voor het leggen van kabels die in de territoriale zee of het nationaal dans la mer territoriale ou dans le territoire national ou qui sont
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-e05b5ba62f63ddd734aa2c24 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Tekst
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-3f238f838f8bc4529a23abea (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Artikel 1. In artikel 1, eerste lid, van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen, gewijzigd bij het koninklijk besluit van 22 november 2022, worden de woorden "de door de Gegevensbeschermingsautoriteit vastgestelde veiligheidsstandaarden" vervangen door de woorden "passende technische en organisatorische maatregelen overeenkomstig artikel 32 van de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG".
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-c603c4996ac6e7824e269587 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 2. In artikel 4 van hetzelfde besluit, worden de woorden "tegelijk" en de woorden "wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996", opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-8277d5f64c7644bb84f890c4 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 3. In artikel 7, 4°, van hetzelfde besluit wordt de laatste zin, die aanvangt met de woorden "Wanneer een registratie" en eindigt met de woorden "te worden meegedeeld.", opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-f546d0b63c25d6d5a5e07ee9 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6° vervangen als volgt:
"6° het tijdstip van de registratie: het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.".
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-4ee23068a98e01805696b683 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 5. In artikel 9 van hetzelfde besluit worden de woorden "hetzij onmiddellijk hetzij anticipatief" vervangen door het woord "onmiddellijk".
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-e13d5c7e2ad47ec29a7c9659 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 6. Artikel 10 van hetzelfde besluit wordt opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-ce19e5229ae3e1ee49ea98b4 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Handtekening
Gegeven te Brussel, 16 september 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
De Minister van Sociale Zaken,
F. VANDENBROUCKE
De Minister van Sociale Fraudebestrijding,
R. BEENDERS
```

### programme-act-2026 p-25f371e1113041ed758bc460 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-4329f37d-1c9d-493b-8e5b-54a35a662124)

```text
Art. 122. In het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, wordt het artikel 6/5, ingevoegd bij het koninklijk besluit van 12 mei 2019, opgeheven.
```

### programme-act-2026 p-217a232c81a3b94c5be967dc (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-4329f37d-1c9d-493b-8e5b-54a35a662124)

```text
Art. 123. Dit hoofdstuk treedt in werking op 1 juli 2026.
Wat echter artikel 6/5 van het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van sociaal strafrecht betreft, blijft dit van toepassing op overtredingen die vóór die datum zijn begaan, zelfs als ze worden vastgesteld vanaf 1 juli 2026.
TITEL 6. - Strijd tegen sociale fraude
HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen
Afdeling 1. - Wijziging van hoofdstuk 5 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### programme-act-2026 p-6393a50b6bff817441c78085 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a, lk-4329f37d-1c9d-493b-8e5b-54a35a662124)

```text
Art. 124. In artikel 31ter, § 2, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
a) de bepaling onder 5° wordt vervangen als volgt:
"5° wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;";
b) de bepaling onder 6° wordt vervangen als volgt:
"6° het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;";
c) het lid wordt aangevuld met de bepaling onder 7°, luidende:
"7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.".
```

### programme-act-2026 p-53b2450c31c8663d5ce8efed (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 125. In artikel 31quater, § 2, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd door de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt vervangen als volgt:
"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.";
2° het tweede lid wordt opgeheven.
```

### programme-act-2026 p-641cebde95f9dd3aa4ddd8f1 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 126. In artikel 31quinquies, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "onmiddellijk worden" ingevoegd tussen de woorden "geregistreerd en" en de woorden "doorgestuurd naar";
2° het derde lid wordt vervangen als volgt:
"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.".
```

### programme-act-2026 p-28c919c227d4b4a905e3c395 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 127. In artikel 31sexies van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd bij de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, worden de woorden "en dagelijks" opgeheven;
2° paragraaf 1 wordt aangevuld met de woorden "bij elke aankomst en vertrek";
3° paragraaf 2 wordt aangevuld met een lid, luidende als volgt:
"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.";
4° paragraaf 3 wordt opgeheven.
```

### programme-act-2026 p-6f45c7903d3e138bf58d2fab (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 128. In artikel 31septies, eerste lid, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de woorden "een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet" vervangen door de woorden "een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité bedoeld in artikel 41 van voormelde wet".
```

### programme-act-2026 p-47597634d45b168bbc6e784a (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 129. Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027.
Afdeling 2. - Wijziging van het Sociaal Strafwetboek
```

### programme-act-2026 p-b279b0d240c651b857093dd1 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 130. In artikel 132/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 29 februari 2016, worden de woorden "en dagelijks registreert op de bouwplaats" vervangen door de woorden "op de bouwplaats registreert bij elke aankomst en elk vertrek".
```

### programme-act-2026 p-06a50aa47a73d628a4081a40 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 131. Deze afdeling treedt in werking op de door de Koning te bepalen datum, en uiterlijk op 1 januari 2027.
HOOFDSTUK 2. - Verlies van het voordeel van RSZ-bijdrageverminderingen
```

### programme-act-2026 p-9d8091907b19bcb1f392e609 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Art. 132. In boek 1, titel 6, hoofdstuk 2, van het Sociaal Strafwetboek, wordt een artikel 107/1/1 ingevoegd, luidende:
"Art. 107/1/1. Verlies van het voordeel van bijdrageverminderingen
Voor de opzettelijk gepleegde inbreuken bedoeld in artikel 181 en 181/1 alsook voor de inbreuken bedoeld in de artikelen 232, 234 en 235, die opzettelijk werden begaan door de werkgever, zijn aangestelde of zijn lasthebber, kan de rechter beslissen om de werkgever bijkomend het voordeel te ontnemen van de toepassing van artikel 38, § 1, tweede en vierde lid, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers en van de bijdrageverminderingen bedoeld in afdeling 2 en in onderafdeling 4, 6, 9 en 16 van afdeling 3 van hoofdstuk 7 van titel IV van de programmawet (I) van 24 december 2002 voor de werknemers waarvoor en de kwartalen waarin voor deze werknemers de inbreuk werd vastgesteld.
In voorkomend geval wordt de Rijksdienst voor Sociale Zekerheid gelast om namens het openbaar ministerie het ontnomen voordeel te innen bij de veroordeelde werkgever overeenkomstig de bepalingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van de uitvoeringsbesluiten ervan.".
```

### rsz-checkinatwork-portal p-09f1c32cefff2cab45e67547 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-checkinatwork-portal p-acdc708404197f2bf4df9764 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Checkinatwork
Info
23/10/2026 ‘Check in at work’: wijzigingen in de toegangsrechten
Op 13/08/2026 heeft de RSZ de zichtbaarheid van de aanwezigheidsregistraties in ‘Check in at work’ aangepast conform de GDPR-regels die van kracht zijn voor de verschillende betrokkenen die in de Aangifte van werken zijn opgenomen. Elke onderneming die aangemeld is als (onder)aannemer in de Aangifte van werken kan de registraties voor de eigen personeelsleden en die van zijn eigen onderaannemers raadplegen en opvolgen.
Voor de opdrachtgevers was er geen consultatietoegang meer voorzien, maar die wordt in de loop van de maand oktober hersteld.
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131 verplicht de aanwezigheidsregistratie IN en OUT voor werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton. Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro.
Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt.
Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027.
Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren.
Meer informatie volgt binnenkort op de portaalpagina van Check in and out at work.
Checkinatwork is de onlinedienst voor de aanwezigheidsregistratie bij werken in onroerende staat (met uitzondering van schoonmaakactiviteiten en bepaalde activiteiten uit de land- , tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied) de levering van stortklaar beton en activiteiten die behoren tot de vleessector. Het gaat om de registratie van:
iedereen die werken in onroerende staat uitvoert (met uitzondering van schoonmaakactiviteiten) op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag, en
iedereen die activiteiten uitvoert in verband met vleesbereidingen of vleesproducten en het slachten of uitsnijden van hoefdieren, gevogelte en konijnen in inrichtingen onderworpen aan de erkenning (erkenningen, toelatingen en voorafgaande registraties) van het Federaal Agentschap voor de Veiligheid van de Voedselketen (FAVV).
Via Checkinatwork registreren werkgevers en aannemers de aanwezigheid van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers. De werknemers of zelfstandige onderaannemers kunnen zich ook zelf in het systeem aanmelden.
De registratie moet dagelijks gebeuren, en wel vóór de persoon die de werken uitvoert aan het werk gaat.
De werkplaatsen die vallen onder de verplichte aanwezigheidsregistratie via Checkinatwork moeten aangegeven zijn in de Aangifte van werken.
Verbeteringen in Checkinatwork
Release note versie 1.13 (06/02/2020) Release note versie 1.12 (20/06/2019) Release note versie 1.11 (09/11/2017) Release note versie 1.10 (25/07/2017) Release note versie 1.8 (30/08/2016) Release note versie 1.7 (17/12/2015) Release note versie 1.6 (01/09/2015) Release note versie 1.5 (15/05/2015) Release note versie 1.4 (16/12/2014) Release note versie 1.3 (28/08/2014)
Go!
```

### rsz-checkinatwork-portal p-28b27154dc40c3df74ea3f01 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Checkinatwork
```

### liantis-checkinatwork-postponement-2026-09-11 p-d7f9be2af68f26dd193d4337 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Meest gezocht
hervorming vennootschapsrecht
Klantenadviseur
mobiliteitsbudget
ondernemingsnummer aanvragen
zaak starten
My Liantis
Kruimelpad
/
Nieuws /
Uitstel uitbreiding verplichte aanwezigheidsregistratie bij werken in onroerende staat
```

### liantis-checkinatwork-postponement-2026-09-11 p-11c7b10b1ca25d1f0689c960 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Uitstel uitbreiding verplichte aanwezigheidsregistratie bij werken in onroerende staat
De uitbreiding van de verplichte aanwezigheidsregistratie (IN én OUT) bij werken in onroerende staat wordt uitgesteld. Eerder was voorzien dat de nieuwe regels vanaf 1 januari 2027 zouden gelden, maar intussen heeft de RSZ bevestigd dat de inwerkingtreding wordt verschoven naar 1 april 2027.
2 minuten leestijd 11 september 2026
```

### liantis-checkinatwork-postponement-2026-09-11 p-21f732a0a8e2cc773b8ef4da (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Wat verandert er ook alweer?
De Programmawet van 30 mei 2026 voert voor bouwwerkzaamheden in onroerende staat (met uitzondering van schoonmaakactiviteiten, want daar geldt dit al) een systeem van verplichte aanwezigheidsregistratie in bij aankomst én vertrek. De verplichting geldt op tijdelijke of mobiele bouwplaatsen waar de totale waarde van de werken minstens 500.000 euro exclusief btw bedraagt.
Daarbij zal het niet langer mogelijk zijn om personen vooraf te registreren. De registratie moet gebeuren op het moment dat de betrokkene de werf betreedt en opnieuw wanneer hij de werf verlaat. Het gaat dus om een verstrenging. De verplichting geldt niet alleen voor werknemers, maar ook voor zelfstandigen en onderaannemers.
```

### liantis-checkinatwork-postponement-2026-09-11 p-f6c14bf57f398e5839c4c493 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Waarom dit uitstel?
Volgens de RSZ is het uitstel bedoeld om voldoende tijd te bieden voor de verdere ontwikkeling en uitrol van de nodige toepassingen en om ondernemingen de kans te geven zich praktisch voor te bereiden op de nieuwe verplichtingen.
```

### liantis-checkinatwork-postponement-2026-09-11 p-7f9e5914699349f4138ce20a (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Wat betekent dit voor werkgevers?
Tot en met 31 maart 2027 blijft het huidige systeem van aanwezigheidsregistratie van toepassing. Werkgevers, aannemers en onderaannemers krijgen zo drie maanden extra om hun registratieprocessen, interne afspraken en eventuele technische oplossingen af te stemmen op de nieuwe IN- en OUT-registratieverplichting. Vanaf 1 april 2027 zullen de nieuwe regels effectief van kracht worden.
```

### liantis-checkinatwork-postponement-2026-09-11 p-b9e15aa6f19403b036ecdf39 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Vragen?
Heb je hier vragen over? Aarzel dan niet om ons te contacteren.
```

### news-construction-check-out-2026-02-14 p-86fb15875223b8fe6e2ff18a (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Verplichting inzake elektronische registratie bij het verlaten van een bouwplaats
14 februari 2026. Hoort bij Ministerraad van 13 februari 2026
De ministerraad keurt een ontwerp van koninklijk besluit goed dat de elektronische registratie van werknemers bij het verlaten van een tijdelijke of mobiele bouwplaats verplicht.
Naar analogie met de aanwezigheidsregistratie voor onderhouds- en reinigingsactiviteiten en voor verhuisactiviteiten voert het voorontwerp van programmawet een verplichte OUT-registratie voor bouwwerkzaamheden in onroerende staat in.
Naast de reeds bestaande registratie bij aankomst op de bouwplaats wordt nu ook een registratie bij vertrek verplicht. De registratie moet onmiddellijk en ter plaatse gebeuren. Op die manier kan op elk ogenblik de reële aanwezigheid van de betrokken personen geverifieerd worden.
Het ontwerp van koninklijk besluit wordt ter advies voorgelegd aan de Gegevensbeschermingsautoriteit, de Hoge Raad voor Preventie en Bescherming op het werk, en de Raad van State.
Ontwerp van koninklijk besluit tot wijziging van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen
Gepubliceerd door FOD Kanselarij van de Eerste Minister - algemene directie Externe Communicatie
```

### hrpbw-advice-281-check-out-construction p-14d60db53a48869ba5d70323 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele
bouwplaatsen
-2-
De nieuwe maatregel past in het kader van de optimalisering van de strijd tegen sociale fraude en oneerlijke
concurrentie, en beoogt tevens de veiligheid op de arbeidsplaats te verbeteren.
De Nationale Arbeidsraad (NAR) heeft over het voorontwerp van wet en dit OKB reeds zijn advies verstrekt op
21 oktober 2025 (zie advies nr. 2.465).
Gelet op de hoogdringendheid, gemotiveerd door:
- het feit dat de maatregel intrinsiek verbonden is met de programmawet;
- het feit dat de juridische modaliteiten van de maatregel zo spoedig mogelijk duidelijk moeten worden
vastgesteld, zodat, met het oog op de rechtszekerheid, de betrokken werknemers kennis kunnen nemen van
de maatregel en deze zo snel mogelijk kunnen toepassen,
wordt het advies gevraagd binnen een termijn van 2 maanden.
Behandeling van het ontwerp van koninklijk besluit binnen de Hoge Raad en zijn organen
Het ontwerp van koninklijk besluit (OKB) werd op 19 mei 2026 aan het uitvoerend bureau voorgelegd (PPT/PBW
– D299 – BE1951).
De leden van het uitvoerend bureau hebben tijdens de vergadering van het uitvoerend bureau van 19 mei 2026
besloten om, gelet op de hoogdringendheid, hun eventuele bemerkingen en aanvullingen op het voorontwerp van
advies op elektronische wijze te bezorgen aan het secretariaat van de Hoge Raad tegen uiterlijk 27 mei 2026 en
vervolgens het ontwerp van koninklijk besluit ter advies voor te leggen aan de plenaire vergadering van de Hoge
```

### hrpbw-advice-281-check-out-construction p-a88c1f49963a53d3602439b5 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Raad voor Preventie en Bescherming op het Werk van 2 juni 2026 (PPT/PBW – D299 – 943).
De Hoge Raad heeft nota genomen van de bekommernissen van de leden van het uitvoerend bureau en hun
bemerkingen en aanvullingen.
De Hoge Raad voor Preventie en Bescherming op het Werk heeft zijn advies geformuleerd tijdens de plenaire
vergadering van 2 juni 2026.
II. ADVIES VAN DE HOGE RAAD VAN 2 JUNI 2026
De Hoge Raad voor Preventie en Bescherming op het Werk brengt een unaniem positief advies uit over het
ontwerp van koninklijk besluit (OKB) tot wijziging van het koninklijk besluit tot uitvoering van de artikelen
31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies,
derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun
werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van
aanwezigheden op tijdelijke of mobiele bouwplaatsen.
Dit advies vormt een aanvulling op het eerdere advies nr. 2.465 van de Nationale Arbeidsraad (NAR). Beide
adviezen zijn complementair aan elkaar, waarbij er niet wordt geraakt aan de eerder ingenomen (unanieme en
verdeelde) standpunten.
De Hoge Raad kan zich aansluiten bij de doelstellingen van de nieuwe maatregel nl. het bestrijden van sociale
dumping en oneerlijke concurrentie, alsook het verhogen van de veiligheid op de werven en wenst bijkomend
een aantal opmerkingen te formuleren.
De Hoge Raad:
-3-
```

### hrpbw-advice-281-check-out-construction p-d84646e9001b33a9e79f8fb3 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
- herinnert eraan dat de werknemers moeten worden geïnformeerd betreffende het registratiesysteem zoals
bedoeld in artikel II.1-4, 9° van de codex over het welzijn op het werk;
- merkt op dat, ten gevolge van het afschaffen van de mogelijkheid voor werkgevers om op voorhand vanop
afstand de aanwezigheid van hun werknemers te registreren, het moeilijk is voor buitenlandse werkkrachten
om zich op de bouwplaats te registeren wanneer er geen registratieapparaat ter plaatse is. Het zou immers op
dit ogenblik technisch niet mogelijk zijn om de mobiele applicatie te gebruiken.
Hij wenst bijgevolg dat er specifieke aandacht wordt besteed aan personen voor wie de Checkin@Work- app
niet toegankelijk is en die, door het wegvallen van de mogelijkheid tot voorafgaande registratie, moeilijkheden
kunnen ondervinden om hun aanwezigheid (IN-OUT) op de bouwplaats in real time te registreren wanneer er
geen registratieapparaat ter plaatse beschikbaar is.
Hij stelt daarom voor om, in navolging van het door de NAR in zijn advies nr. 2465 geformuleerde punt 2.2.6
met betrekking tot de digitale inclusie, in overleg met de betrokken sectoren:
o oplossingen uit te werken om ervoor te zorgen dat die personen kunnen voldoen aan de verplichting om
hun aanwezigheid (IN-OUT) op bouwplaatsen te registreren;
o deze oplossingen op een precieze en formele wijze uit te werken en vast te leggen zodat elk risico op
juridische onduidelijkheid zoveel mogelijk uitgesloten wordt;
- wijst erop dat er ook voldoende aandacht moet worden geschonken aan de zeer kleine ondernemingen die
wellicht nog niet over alle elektronische mogelijkheden beschikken om aan de nieuwe registratie-eisen te
voldoen;
- uit zijn bekommernis over het feit dat niet elke betrokken werkgever op de hoogte zal zijn van de nieuwe
```

### hrpbw-advice-281-check-out-construction p-b3433341fcc687975bc0415e (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
FEDERALE OVERHEIDSDIENST
WERKGELEGENHEID, ARBEID EN
SOCIAAL OVERLEG
------
Hoge Raad voor Preventie en Bescherming
op het werk
------
Advies nr. 281 van 2 juni 2026 over het ontwerp van koninklijk besluit tot wijziging van het koninklijk
besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid,
31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4
augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel
13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op
tijdelijke of mobiele bouwplaatsen (D299).
I. VOORSTEL EN MOTIVERING
Bij brief van 1 april 2026 hebben de Minister van Consumentenbescherming, Sociale Fraude-bestrijding,
Personen met een handicap en Gelijke Kansen en de Minister van Werk, het ontwerp van koninklijk besluit
(OKB) tot wijziging van het koninklijk besluit tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste
lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus
1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van
27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele
```

### hrpbw-advice-281-check-out-construction p-3b680f377d402f932ce39af3 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
bouwplaatsen overgemaakt met de vraag hierover een advies te geven.
Toelichting betreffende het ontwerp van koninklijk besluit (hieronder OKB)
Dit OKB houdt rechtstreeks verband met Titel 6 “Strijd tegen sociale fraude”, Hoofdstuk 1 “Wijzigingen
betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen”, van de programmawet van 30 mei
2026 (B.S. van 1 juni 2026), meer bepaald de wijziging van de wet van 4 augustus 1996 betreffende het welzijn
van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot
invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen.
Het OKB brengt terminologische wijzigingen aan in het KB van 11 februari 20141, teneinde het aan te passen
aan de wijzigingen die werden ingevoerd door de programmawet.
Verder geeft het OKB uitvoering aan het federaal regeerakkoord 2025–2029 (p. 27), dat voorziet in de invoering
van een verplichte registratie bij het verlaten van de werf, naar het voorbeeld van hetgeen reeds werd beslist voor
de schoonmaak- en verhuissector, met als doel sociale dumping te bestrijden en de veiligheid op de werven te
verhogen.
Naast de invoering van de “OUT”-registratie werd ook het basisprincipe gewijzigd. Voortaan is het niet langer
mogelijk dat de registratie vooraf door de werkgever gebeurt. De uitgebreide registratie moet voortaan in real
time worden uitgevoerd door de betrokken persoon zelf, op de arbeidsplaats, bij het begin en het einde van de
activiteit.
1 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en
31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van
```

### hrpbw-advice-281-check-out-construction p-23fbd5817c4c90410a355e2d (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
regelgeving bij de inwerkingtreding ervan. De Hoge Raad verzoekt dan ook te voorzien in een voldoende ruime
overgangstermijn, zodat alle betrokken partijen tijdig kunnen worden geïnformeerd en de noodzakelijke
aanpassingen kunnen doorvoeren met het oog op de naleving van de nieuwe regelgeving door alle betrokken
personen;
- onderstreept dat de AVG moet worden gerespecteerd door alle betrokkenen.
III. BESLISSING
Overmaken van het advies aan de Minister van Consumentenbescherming, Sociale Fraude-bestrijding, Personen
met een handicap en Gelijke Kansen en de Minister van Werk.
```

### nar-advice-2465-attendance-registration p-b9aa19ddf939783e8d85abfa (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Artikel 4 van het koninklijk besluit van 11 februari 20141 bepaalt immers het volgende:
"De gegevensbank maakt tegelijk een onmiddellijke registratie mogelijk wanneer die
op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaats-
vindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4
augustus 1996.
De registratiegegevens moeten zijn overgezonden en het voorwerp hebben uitge-
maakt van een ontvangstbewijs naar het registratieapparaat, indien dit apparaat in
die mogelijkheid voorziet, op het ogenblik dat de betrokkene de arbeidsplaats be-
treedt."
De Raad stelt in dit verband vast dat artikel 1 van het ter advies voorgelegde ontwerp
van koninklijk besluit artikel 4 van het koninklijk besluit van 11 februari 2014 aanpast
door de mogelijkheid van een anticipatieve registratie van de aanwezigheid uit de
regelgeving te schrappen.
```

### nar-advice-2465-attendance-registration p-9a3725d80fd54c835bfa2c88 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Artikel 4 van het ontwerp van koninklijk besluit schrapt die mogelijkheid ook uit arti-
kel 9 van het koninklijk besluit van 11 februari 2014. Artikel 10 van het koninklijk be-
sluit van 11 februari 2014, dat betrekking heeft op het begrip "anticipatieve registra-
tie", wordt opgeheven door artikel 5 van het ontwerp van koninklijk besluit.
De Raad merkt ook op dat de inwerkingtreding van het ontwerp van koninklijk besluit
uiterlijk op 1 januari 2027 is vastgesteld.
2.1.3 Wijziging van het Sociaal Strafwetboek
De Raad stelt vast dat niet-naleving van de registratieplicht op tijdelijke of mobiele
bouwplaatsen kan worden bestraft met een sanctie zoals bedoeld in artikel 132/1 van
het Sociaal Strafwetboek.
1 Koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3,
eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de
wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie
van aanwezigheden op tijdelijke of mobiele bouwplaatsen.
Advies nr. 2.465 4
```

### nar-advice-2465-attendance-registration p-9f023fc84b0818ad77c1bd57 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Artikel 132/1 van het Sociaal Strafwetboek bepaalt het volgende: "Met een sanctie
van niveau 1 wordt bestraft elke persoon die zich, in strijd met artikel 31sexies, § 1,
van voormelde wet van 4 augustus 1996, aanbiedt op een tijdelijke of mobiele bouw-
plaats en zijn aanwezigheid niet onmiddellijk en dagelijks registreert op de bouw-
plaats."
In het kader van zijn werkzaamheden werd de Raad er door de vertegenwoordiger
van de beleidscel van de minister belast met Sociale Fraudebestrijding van in kennis
gesteld dat een sanctie van niveau 1 overeenkomt met een administratieve boete. In
de praktijk blijkt dat de administratieve boetes die voortvloeien uit de toepassing van
```

### nar-advice-2465-attendance-registration p-1f4a58d40d77313b6530b667 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
ken een verband te leggen met de 183-dagenregel, volgens welke beroepsinkomsten
worden belast in het land van verblijf van de betrokken werknemer, op voorwaarde
dat hij minder dan 183 dagen in het land van tewerkstelling verblijft.
Advies nr. 2.465 3
Hij merkt bovendien op dat de hervorming uiterlijk op 1 januari 2027 in werking treedt.
2.1.2 Afschaffing van de voorafgaande registratie
De Raad stelt vast dat de aanwezigheidsregistratie ook kan gebeuren door middel
van een voorafgaande registratie.
```

### chamber-dossier-56k1378-programme-act-2026 p-14d7ef59d61e463a7ac28092 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Parlementair Document 56K1378
```

### chamber-dossier-56k1378-programme-act-2026 p-906b1be9578167fef9fab092 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Ontwerp van programmawet.
Volledige Fiche
AANGENOMEN KAMER
Indieningsdatum 23/02/2026
Artikel Grondwet 74 monocamerale procedure
Stemming Kamer 28/05/2026
Datum wet 30/05/2026
Staatsblad datum 01/06/2026
Staatsblad nr. 119
Hoofddocumenten 00/000-K1378/001-2025/2026-0
Document Kamer 56K1378001 9643 Kb
WETSONTWERP - KAMER
Zittingsperiode : 56 - Zitting : 2025/2026-0
Indieningsdatum 23/02/2026
Document type 02 WETSONTWERP
Datum ronddeling 23/02/2026
Verzendingsdatum 23/02/2026
Auteur(s) Gouvernement/Regering (AUTEUR)
Einddatum 28/05/2026
Status 16 AANGENOMEN
```

### chamber-dossier-56k1378-programme-act-2026 p-85f98caa57279dcd536f683d (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Subdocumenten
002 [207 Kb] 25/02/2026 AMENDEMENT
Datum ronddeling 02/03/2026
Auteur(s) Charlotte, Verkeyn N-VA (AUTEUR)
Beno�t, Piedboeuf MR (AUTEUR)
St�phane, Lasseaux Les Engag�s (AUTEUR)
Niels, Tas Vooruit (AUTEUR)
Steven, Mathe� cd&v (AUTEUR)
003 [91 Kb] 02/03/2026 AMENDEMENT
Datum ronddeling 03/03/2026
Auteur(s) Vincent, Van Quickenborne Anders. (AUTEUR)
004 [213 Kb] 02/03/2026 AMENDEMENT
Datum ronddeling 05/03/2026
Auteur(s) Dieter, Vanbesien Ecolo-Groen (AUTEUR)
Sarah, Schlitz Ecolo-Groen (AUTEUR)
Hugues, Bayet PS (AUTEUR)
Fr�d�ric, Daerden PS (AUTEUR)
Vincent, Van Quickenborne Anders. (AUTEUR)
Charlotte, Verkeyn N-VA (AUTEUR)
Beno�t, Piedboeuf MR (AUTEUR)
```

### beswic-check-out-at-work-2026-10-09 p-4e0469e6a7a23e68b9093a41 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Regelgeving
Parlementaire vragen
Home
Nieuws en evenementen
Current Page:Check Out at Work: uitvoeringsbesluit verschenen
Print
RSS
```

### beswic-check-out-at-work-2026-10-09 p-2930d3634d838e7ad836b8fe (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Check Out at Work: uitvoeringsbesluit verschenen
09.10.2026
Sinds 2014 geldt in België een systeem van elektronische aanwezigheidsregistratie op tijdelijke of mobiele bouwplaatsen, beter bekend als “Checkinatwork”. Dit systeem werd ingevoerd om sociale fraude en illegale tewerkstelling te bestrijden en om meer transparantie te creëren over wie zich op een bouwplaats bevindt.
De regelgeving wordt nu verder uitgebreid met een verplichte registratie bij het verlaten van de werf vanaf 1 april 2027: Check Out at Work.
```

### beswic-check-out-at-work-2026-10-09 p-2dba88609328825894a05e79 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Van Check In at Work naar Check Out at Work
De wettelijke basis van de verplichte aanwezigheidsregistratie werd gelegd door de wet van 8 december 2013, die de bepalingen inzake elektronische aanwezigheidsregistratie invoegde in de welzijnswet van 4 augustus 1996. De praktische modaliteiten werden vervolgens vastgelegd in het Koninklijk besluit van 11 februari 2014 tot uitvoering van de betrokken artikelen van de welzijnswet. Hierdoor werd de elektronische registratie verplicht voor personen die werkzaamheden uitvoeren op bepaalde tijdelijke of mobiele bouwplaatsen.
Van 1 april 2014 tot en met 29 februari 2016 was dit verplicht vanaf een totale werfwaarde van 800.000 euro. Vanaf 1 maart 2016 werd dit verlaagd naar 500.000 euro.
```

### beswic-check-out-at-work-2026-10-09 p-b278fda4a3de262f73aafe01 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Programmawet van 30 mei 2026 en uitvoeringsbesluit
Met de Programmawet van 30 mei 2026 heeft de federale wetgever het systeem grondig hervormd. Titel 6, hoofdstuk 1, artikelen 124 tot 131 van deze wet voeren een verplichte IN- én OUT-registratie in voor werken in onroerende staat. Hierdoor wordt niet alleen geregistreerd wanneer iemand een werf betreedt, maar ook wanneer die persoon de werf verlaat. Met deze artikelen worden de welzijnswet en het Sociaal Strafwetboek aangepast.
Daarnaast wijzigt de Programmawet een fundamenteel uitgangspunt van het bestaande systeem: de registratie moet voortaan in real time door de betrokken persoon zelf worden uitgevoerd op de arbeidsplaats. De mogelijkheid voor werkgevers om werknemers vooraf of op afstand te registreren (de zogenaamde anticipatieve registratie) wordt afgeschaft. Het is de verantwoordelijkheid van de (onder)aannemer om ervoor te zorgen dat de elektronische check-out in de praktijk mogelijk is.
De nieuwe wettelijke bepalingen werden verder uitgewerkt in het Koninklijk besluit van 16 september 2026. Dit besluit past het bestaande KB van 11 februari 2014 aan de nieuwe wettelijke context aan en legt de praktische regels vast voor de IN- en OUT-registratie. Het besluit zorgt er onder meer voor dat de terminologie van de regelgeving wordt afgestemd op de wijzigingen uit de Programmawet en operationaliseert de nieuwe verplichting tot registratie bij het verlaten van de bouwplaats.
De maatregel past binnen het bredere federale beleid inzake de bestrijding van sociale fraude en moet tegelijk bijdragen tot een betere kennis van wie zich op elk moment op een bouwplaats bevindt, wat ook vanuit het oogpunt van veiligheid en noodsituaties een belangrijke meerwaarde biedt.
```

### beswic-check-out-at-work-2026-10-09 p-04779ecbd71dc9f6868c6033 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Meer informatie
Meer uitleg over de applicatie is beschikbaar op de portaalsite van de Federale Overheidsdienst Sociale Zekerheid:
voor de burger:
Checkinatwork (werken in onroerende staat),
Check In and Out at Work (schoonmaak);
voor de werkgever:
checkinatwork,
Check In and Out at Work.
Het advies van de Nationale Arbeidsraad (NAR) hierover kwam aan bod in volgend artikel: Bouwsector: adviezen rond asbest (HRPBW) en de aanwezigheidsregistratie voor werken in onroerende staat (NAR).
Op 2 juni 2026 gaf de Hoge Raad voor Preventie en Bescherming op het Werk (HRPBW) volgend advies: Advies nr. 281 van 2 juni 2026 over het ontwerp van koninklijk besluit tot wijziging van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen (PDF, 223 KB).
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-eac31bd69687c59e441c5132 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
RAAD VAN STATE CONSEIL D’ÉTAT
afdeling Wetgeving section de législation
advies 79.084/16 avis 79.084/16
van 15 april 2026 du 15 avril 2026
over sur
een ontwerp van koninklijk besluit ‘tot un projet d’arrêté ‘royal modifiant
wijziging van het koninklijk besluit van l’arrêté royal du 11 février 2014 portant
11 februari 2014 tot uitvoering van de exécution des articles 31ter, § 1er,
artikelen 31ter, § 1, tweede lid en § 3, alinéa 2 et § 3, alinéa 1er, 31quinquies,
eerste lid, 31quinquies, vierde lid, alinéa 4, 31sexies, § 2, alinéas 3 et 4 et
31sexies, § 2, derde en vierde lid en 31septies, alinéa 3 de la loi du
31septies, derde lid van de wet van 4 août 1996 relative au bien-être des
4 augustus1996 betreffende het welzijn travailleurs lors de l’exécution de leur
van de werknemers bij de uitvoering travail et de l’article 13 de la loi du
van hun werk en van artikel 13 van de 27 décembre 2012 établissant
wet van 27 december 2012 tot l’enregistrement électronique des
invoering van de elektronische présences sur les chantiers temporaires
‡LW-CBE[OEEAE-HJAIEUQ‡
registratie van aanwezigheden op ou mobiles’
tijdelijke of mobiele bouwplaatsen’
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-264ef9a640accfa1e686f2dc (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
2/6 advies Raad van State/avis du Conseil d’État 79.084/16
Op 19 maart 2026 is de Raad van State, afdeling Wetgeving, door de Minister van
Sociale Fraudebestrijding verzocht binnen een termijn van dertig dagen een advies te verstrekken
over een ontwerp van koninklijk besluit ‘tot wijziging van het koninklijk besluit van
11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies,
vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus1996
betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de
wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op
tijdelijke of mobiele bouwplaatsen’.
Het ontwerp is door de zestiende kamer onderzocht op 7 april 2026. De kamer was
samengesteld uit Pierre LEFRANC, kamervoorzitter, Koen MUYLLE en Toon MOONEN, staatsraden,
en Wim GEURTS, griffier.
Het verslag is uitgebracht door Laurens LAVRYSEN, adjunct-auditeur.
De overeenstemming tussen de Franse en de Nederlandse tekst van het advies is
nagezien onder toezicht van Toon MOONEN, staatsraad.
Het advies, waarvan de tekst hierna volgt, is gegeven op 15 april 2026.
*
Le 19 mars 2026, le Conseil d’État, section de législation, a été invité par le Ministre
de la Lutte contre la Fraude sociale, à communiquer un avis dans un délai de trente jours, sur un
projet d’arrêté royal ‘modifiant l’arrêté royal du 11 février 2014 portant exécution des
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-b58dcf3132c395b2bf5f883b (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
articles 31ter, § 1er, alinéa 2 et § 3, alinéa 1er, 31quinquies, alinéa 4, 31sexies, § 2, alinéas 3 et 4
et 31septies, alinéa 3 de la loi du 4 août 1996 relative au bien-être des travailleurs lors de
l’exécution de leur travail et de l’article 13 de la loi du 27 décembre 2012 établissant
l’enregistrement électronique des présences sur les chantiers temporaires ou mobiles’.
Le projet a été examiné par la seizième chambre le 7 avril 2026. La chambre était
composée de Pierre LEFRANC, président de chambre, Koen MUYLLE et Toon MOONEN, conseillers
d’État, et Wim GEURTS, greffier.
Le rapport a été présenté par Laurens LAVRYSEN, auditeur adjoint.
La concordance entre la version française et la version néerlandaise de l’avis a été
vérifiée sous le contrôle de Toon MOONEN, conseiller d’État.
L’avis, dont le texte suit, a été donné le 15 avril 2026.
‡LW-CBE[OEEAE-HJAIEUQ‡
*
79.084/16 advies Raad van State/avis du Conseil d’État 3/6
1. Met toepassing van artikel 84, § 3, eerste lid, van de wetten op de Raad van State,
gecoördineerd op 12 januari 1973, heeft de afdeling Wetgeving zich toegespitst op het onderzoek
van de bevoegdheid van de steller van de handeling, van de rechtsgrond, alsmede van de vraag of
aan de te vervullen vormvereisten is voldaan.
*
STREKKING EN RECHTSGROND VAN HET ONTWERP
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-7afb3b54ec56f29da1ac85f2 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
2. Het voor advies voorgelegde ontwerp van koninklijk besluit wijzigt het koninklijk
besluit van 11 februari 2014 ‘tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid,
31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van
4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-fce0ffc083ee50d5236494c6 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van
aanwezigheden op tijdelijke of mobiele bouwplaatsen’ teneinde de mogelijkheid van een
anticipatieve registratie uit te sluiten.1
3. Het ontwerp vindt rechtsgrond in het in de aanhef vermelde artikel 31ter, §§ 1,
tweede lid, en 3,2 van de wet van 4 augustus 1996. Deze bepalingen machtigen de Koning om de
voorwaarden en de nadere regels te bepalen waaraan een elektronisch
aanwezigheidsregistratiesysteem moet beantwoorden, evenals de gelijkwaardige waarborgen
waaraan een alternatieve automatische registratiewijze moet beantwoorden.
Zoals de gemachtigde bevestigde, moet geen beroep worden gedaan op de algemene
uitvoeringsbevoegdheid die de Koning ontleent aan artikel 108 van de Grondwet.
VORMVEREISTEN
4. De gemachtigde bevestigde dat de adviezen van de Hoge Raad voor Preventie en
Bescherming op het Werk en van de Gegevensbeschermingsautoriteit werden gevraagd, maar nog
niet ontvangen.
Indien de aan de Raad van State voorgelegde tekst ten gevolge van het inwinnen van
de voornoemde adviezen nog wijzigingen zou ondergaan,3 moeten de gewijzigde of toegevoegde
bepalingen, ter inachtneming van het voorschrift van artikel 3, § 1, eerste lid, van de wetten op de
Raad van State, aan de afdeling Wetgeving worden voorgelegd.
‡LW-CBE[OEEAE-HJAIEUQ‡
1
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-47238a5ef17df6a6de24514b (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Deze maatregel hangt samen met de wijzigingen die worden aangebracht in de wet van 4 augustus 1996 ‘betreffende
het welzijn van de werknemers bij de uitvoering van hun werk’ en in het Sociaal Strafwetboek bij de artikelen 120
tot 127 van het door de commissies van de Kamer van volksvertegenwoordigers aangenomen ontwerp van
programmawet (Parl.St. Kamer 2025-26, nr. 56-1378/28).
2
Vermits die paragraaf slechts één lid telt, is het niet zinvol om in de aanhef te verwijzen naar het eerste lid ervan.
3
Namelijk andere wijzigingen dan deze waarvan in dit advies melding wordt gemaakt of dan deze die ertoe strekken
tegemoet te komen aan hetgeen in dit advies wordt opgemerkt.
4/6 advies Raad van State/avis du Conseil d’État 79.084/16
ONDERZOEK VAN DE TEKST
Aanhef
5. De aanhef van het ontwerp dient in overeenstemming te worden gebracht met wat
hiervoor werd opgemerkt over de rechtsgrond ervan.
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-4507aefd9b2661495eef0229 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Artikel 7
6. Luidens artikel 7 van het ontwerp treedt het te nemen besluit in werking “op de door
de Koning te bepalen datum en uiterlijk op 1 januari 2027”. Het is echter niet zinvol voor de Koning
om zichzelf een machtiging te verlenen.
De gemachtigde bevestigde dat wordt beoogd om het te nemen besluit op dezelfde
datum in werking te laten treden als de bepalingen van hoofdstuk 1 van titel 6 van de voormelde,
nog aan te nemen programmawet. Indien het de bedoeling is om die wettelijke bepalingen in
werking te laten treden bij het thans te nemen besluit,4 moet dat zo worden bepaald in de tekst en
moet de datum van inwerkingtreding ervan daarop worden afgestemd. Indien dat niet de bedoeling
is, kan bepaald worden dat het te nemen besluit in werking treedt op de datum van inwerkingtreding
van de betrokken artikelen van de programmawet.
*
‡LW-CBE[OEEAE-HJAIEUQ‡
4
Daarvoor kan als rechtsgrond een beroep worden gedaan op de artikelen 125 en 127 van het ontwerp van
programmawet, volgens dewelke de afdelingen 1 en 2 van hoofdstuk 1 van titel 6 ervan in werking treden “op de door
de Koning te bepalen datum en uiterlijk op 1 januari 2027”.
79.084/16 advies Raad van State/avis du Conseil d’État 5/6
1. En application de l’article 84, § 3, alinéa 1er, des lois sur le Conseil d’État,
coordonnées le 12 janvier 1973, la section de législation a fait porter son examen essentiellement
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-91c7af8b7b9eb5b1af06f69c (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
sur la compétence de l’auteur de l’acte, le fondement juridique et l’accomplissement des formalités
prescrites.
*
PORTÉE ET FONDEMENT JURIDIQUE DU PROJET
2. Le projet d’arrêté royal soumis pour avis modifie l’arrêté royal du 11 février 2014
‘portant exécution des articles 31ter, § 1er, alinéa 2 et § 3, alinéa 1er, 31quinquies, alinéa 4, 31sexies,
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-8682cab9d0bf2bdcb82cb559 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
DOC 56 1378/024 DOC 56 1378/024
Belgische Kamer van Chambre des représentants
volksvertegenwoordigers de Belgique
20 maart 2026 20 mars 2026
ONTWERP VAN PROGRAMMAWET PROJET DE LOI-PROGRAMME
(art. 116 tot 129) (art. 116 à 129)
Verslag Rapport
namens de commissie fait au nom de la commission
voor Sociale Zaken, Werk en des Affaires sociales, de l’Emploi et
Pensioenen des Pensions
uitgebracht door par
mevrouw Ellen Samyn Mme Ellen Samyn
Inhoud Blz. Sommaire Pages
I. Inleidende uiteenzetting..................................................3 I. Exposé introductif............................................................3
II. Algemene bespreking......................................................4 II. Discussion générale........................................................4
A. Vragen van de leden...................................................4 A. Questions des membres.............................................4
B. Antwoorden van de minister.......................................5 B. Réponses du ministre.................................................5
C. Replieken van de leden..............................................6 C. Répliques des membres.............................................6
III. Stemmingen....................................................................6 III. Votes................................................................................6
Zie: Voir:
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-72772a730fffdeb02506a31c (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
Doc 56 1378/ (2025/2026): Doc 56 1378/ (2025/2026):
001: Ontwerp van programmawet. 001: Projet de loi-programme.
002: Amendementen (Financiën). 002: Amendements (Finances).
003: Amendement (Sociale Zaken). 003: Amendement (Affaires sociales).
004: Amendementen (Financiën). 004: Amendements (Finances).
005 en 006: Bijlagen. 005 et 006: Annexes.
007 en 008: Amendementen. 007 et 008: Amendements.
009: Verslag van de eerste lezing (Pensioenen). 009: Rapport de la première lecture (Pensions).
010: Artikelen aangenomen in eerste lezing (Pensioenen). 010: Articles adoptés en première lecture (Pensions).
011: Verslag van de eerste lezing (Financiën). 011: Rapport de la première lecture (Finances).
012: Artikelen aangenomen in eerste lezing (Financiën). 012: Articles adoptés en première lecture (Finances).
013: Verslag (Economie). 013: Rapport (Économie).
014: Verslag van de eerste lezing (Werk). 014: Rapport de la première lecture (Emploi).
015: Artikelen aangenomen in eerste lezing (Sociale Zaken). 015: Articles adoptés en première lecture (Affaires sociales).
016: Verslag (Energie). 016: Rapport (Énergie).
017 tot 019: Amendementen. 017 à 019: Amendements.
020: Verslag (Mobiliteit). 020: Rapport (Mobilité).
021: Verslag (Gezondheid). 021: Rapport (Santé publique).
022: Verslag (Sociale Zaken). 022: Rapport (Affaires sociales).
023: Verslag (Zelfstandigen). 023: Rapport (Indépendants).
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-382351b3d3131cc0fede9024 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
COM Commissievergadering COM Réunion de commission
Motions déposées en conclusion d’interpellations
MOT Moties tot besluit van interpellaties (beigekleurig papier) MOT
(papier beige)
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1378/024 3
Dames en Heren, Mesdames, Messieurs,
Uw commissie heeft de artikelen 116 tot 129 van het Votre commission a examiné les articles 116 à 129
ontwerp van programmawet besproken tijdens haar du projet de la loi-programme au cours de sa réunion
vergadering van 3 maart 2026. du 3 mars 2026.
I. — INLEIDENDE UITEENZETTING I. — EXPOSÉ INTRODUCTIF
De heer Rob Beenders, minister van Consumenten- M. Rob Beenders, ministre de la Protection des
bescherming, Sociale Fraudebestrijding, Personen consommateurs, de la Lutte contre la fraude sociale, des
met een handicap en Gelijke Kansen, stelt het ontwerp Personnes handicapées et de l’Égalité des chances,
van programmawet titel 6 voor en geeft aan dat dit drie présente le projet de loi-programme titre 6 et indique qu’il
maatregelen bevat die tot doel hebben de strijd tegen contient trois mesures visant à renforcer la lutte contre
sociale fraude te versterken en de efficiëntie van de la fraude sociale et à améliorer l’efficacité des contrôles.
controles te verbeteren.
Het eerste luik betreft de invoering van een check- Le premier volet concerne l’introduction d’un système
outsysteem dat het reeds bestaande verplichte check- d’enregistrement au départ du chantier (check-OUT)
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-b4bdfe12e05e792dfd89132c (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
insysteem aanvult, dat sinds 2014 van toepassing is qui viendra compléter le système d’enregistrement des
boven een bepaalde financiële drempel. Deze drempel présences (check-IN) obligatoire déjà en vigueur depuis
werd in de loop der jaren geleidelijk verlaagd. Het huidige 2014 au-delà d’un certain seuil financier. Ce seuil a été
systeem laat toe de aankomst van werknemers op een progressivement abaissé au fil des ans. Le système
werf of werkplaats te registreren, maar maakt het niet actuel permet d’enregistrer l’arrivée des travailleurs sur
mogelijk om nauwkeurig vast te stellen wanneer een un chantier ou un lieu de travail, mais il ne permet pas
werknemer de werkplaats daadwerkelijk verlaat. De de déterminer avec précision le moment où un travailleur
invoering van een systeem dat zowel een check-in als quitte effectivement le lieu de travail. La mise en place
een check-out in real time voorziet en dat op 1 januari d’un système prévoyant à la fois un enregistrement à
2027 in werking zou treden, moet daarom zorgen voor l’arrivée et au départ, en temps réel, qui entrerait en
een betere traceerbaarheid van de aanwezigheid van vigueur le 1er janvier 2027, devrait donc permettre une
werknemers op de werkplaats. meilleure traçabilité de la présence des travailleurs sur
le lieu de travail.
De minister verduidelijkt dat deze maatregel een Le ministre précise que cette mesure vise un objectif
dubbel doel heeft. Enerzijds zal hij bijdragen tot een double. D’une part, elle contribuera à renforcer la lutte
versterking van de strijd tegen sociale fraude doordat contre la fraude sociale en donnant aux services d’ins-
de inspectiediensten een nauwkeuriger beeld krijgen pection une image plus précise des prestations réellement
van de werkelijk geleverde prestaties. Anderzijds moet effectuées. D’autre part, elle devrait également améliorer
de maatregel ook de veiligheid op de werkplaatsen la sécurité sur les lieux de travail. En cas d’incident ou
verbeteren. In geval van een incident of ongeval is het d’accident, il est en effet essentiel de pouvoir déterminer
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-7fc486dba6e7deb19aa02d81 (cited by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
immers essentieel om snel te kunnen vaststellen welke rapidement quelles personnes se trouvaient à un endroit
personen zich op een bepaalde locatie bevinden. Het donné. Le nouveau système permettra aux services
nieuwe systeem zal de controlediensten in staat stel- d’inspection de disposer d’informations plus complètes
len om over meer volledige informatie te beschikken en et d’effectuer des contrôles plus ciblés.
gerichtere controles uit te voeren.
De minister voegt eraan toe dat de hervorming even- Le ministre ajoute que la réforme devrait éga-
eens tot een administratieve vereenvoudiging moet lement conduire à une simplification administrative.
leiden. De voorafgaande registratie zal worden afge- L’enregistrement préalable sera supprimé et la responsa-
schaft en de verantwoordelijkheid van de werkgever bilité de l’employeur consistera essentiellement à veiller
zal er in hoofdzaak in bestaan erop toe te zien dat de à ce que le travailleur soit correctement informé de la
werknemer correct geïnformeerd is over de procedure procédure et à ce qu’il respecte l’obligation d’enregistre-
en dat hij de registratieverplichting naleeft. Het uitvoe- ment. L’arrêté d’exécution a déjà été adopté en première
ringsbesluit werd reeds in eerste lezing goedgekeurd lecture par le Conseil des ministres et sera encore soumis
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
4 DOC 56 1378/024
door de Ministerraad en zal nog worden voorgelegd aux instances compétentes, notamment eu égard à la
aan de bevoegde instanties, met name wat betreft de protection des données à caractère personnel.
bescherming van persoonsgegevens.
Het tweede luik van het ontwerp heeft betrekking op Le deuxième volet du projet concerne les règles
de regels inzake verminderingen van sociale bijdra- relatives à la perte de l’avantage des réductions de
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-8022941ba2ffba6aede46692 (context by lk-3c073326-274c-41a4-b7e3-217331ef2a2a)

```text
gen in geval van fraude. De minister herinnert eraan cotisations sociales en cas de fraude sociale. Le ministre
dat de huidige wetgeving in bepaalde gevallen toelaat rappelle que la législation actuelle permet dans certains
dat een werkgever die schuldig wordt bevonden aan cas à un employeur reconnu coupable de fraude sociale
sociale fraude, bij een regularisatie toch nog bepaalde de bénéficier malgré tout de certaines réductions de
bijdrageverminderingen kan genieten. Volgens hem cotisations lors d’une régularisation. Selon lui, cette
is deze situatie moeilijk te verantwoorden en creëert situation est difficilement justifiable et elle crée une
zij een ongelijke behandeling tussen werkgevers. De inégalité de traitement entre les employeurs. C’est
nieuwe regeling zal daarom de rechter de mogelijk- pourquoi, la nouvelle réglementation permettra au juge
heid bieden om, naast de bestaande sancties, ook het de prononcer, en plus des sanctions existantes, la perte
verlies van de betrokken bijdrageverminderingen uit te des réductions de cotisations concernées. Dans ce cas,
spreken. In dat geval zal de RSZ deze verminderingen l’ONSS ne pourra plus appliquer ces réductions lors du
niet langer kunnen toepassen bij de herberekening van recalcul des cotisations dues.
de verschuldigde bijdragen.
Het derde luik heeft betrekking op de versterking van Le troisième volet concerne le renforcement de la lutte
de strijd tegen sociale dumping in de transportsector. contre le dumping social dans le secteur des transports.
De bevoegde sociaalinspecteurs zullen de hoedanigheid Les inspecteurs sociaux compétents obtiendront la qualité
van officier van gerechtelijke politie krijgen, waardoor zij d’officier de police judiciaire, grâce à laquelle ils pourront
onder meer onmiddellijk geldboeten zullen kunnen innen notamment percevoir ou consigner immédiatement des
of consigneren in geval van een inbreuk. De minister amendes en cas d’infraction. Le ministre souligne que
onderstreept dat sommige buitenlandse ondernemingen certaines entreprises étrangères échappent aujourd’hui à
```

### rsz-ciao-who p-487602b358727ca124d4c4dc (context by lk-4329f37d-1c9d-493b-8e5b-54a35a662124)

```text
Fouten in de registratie melden
Neem binnen de 30 dagen na de registratiedatum contact op met de RSZ om wijzigingen aan registraties van uw eigen personeel aan te vragen. U moet daarbij ook de nodige bewijsstukken leveren.
```

### rsz-ciao-who p-1a5c618601d342f94901b74c (cited by lk-4329f37d-1c9d-493b-8e5b-54a35a662124)

```text
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten, en stagiairs gebruiken Check in and out at work om:
zichzelf onmiddellijk en ter plaatse te registreren, en
hun eigen registraties te raadplegen.
Zelfstandigen die beroep doen op onderaannemers zijn gebonden aan dezelfde regels als werkgevers.
Organisaties die gebruik maken van een uitzendkracht moeten het registratiemiddel ter beschikking stellen aan die uitzendkracht, en/of de registratiemethode contractueel vastleggen.
```

### rsz-ciao-who p-bfa84f645166527572e18812 (context by lk-4329f37d-1c9d-493b-8e5b-54a35a662124)

```text
Fouten in de registratie melden
Werknemers die een fout zien in hun registratie, moeten die binnen de 30 dagen na de registratiedatum aan hun werkgever melden.
Zelfstandigen nemen contact op met de RSZ voor eventuele wijzigingen in hun registraties.
```

### chamber-doc-56-1378-001-programme-act-bill p-57fe24a02968b59a674e9171 (context by lk-4329f37d-1c9d-493b-8e5b-54a35a662124)

```text
Art. 117 Art. 117
De aanwezigheidsregistratie op de werf dient in real L’enregistrement des présences sur le chantier doit se
time ter plaatse te gebeuren. De registratie kan niet lan- faire en temps réel sur place. L’inscription ne peut plus
ger vanop een andere plaats gebeuren. Artikel 31quater, se faire à partir d’un autre lieu. L’article 31quater, § 2,
```

### chamber-doc-56-1378-001-programme-act-bill p-b44acee27e44d941da2e6c1a (cited by lk-4329f37d-1c9d-493b-8e5b-54a35a662124)

```text
§ 2, eerste en tweede lid, van de Welzijnswet wordt in alinéas, 1er et 2, de la loi sur le bien-être des travailleurs
die zin aangepast. De registratie kan niet langer vooraf est adapté en ce sens. L’enregistrement ne peut plus
door de werkgever worden gedaan in de plaats van de être effectué à l’avance par l’employeur à la place du
werknemer. De werknemer zelf is verantwoordelijk voor travailleur. Le travailleur est lui-même responsable de
het registreren van zijn aanwezigheid op de arbeidsplaats, l’enregistrement de sa présence sur le lieu de travail, au
op het moment van de activiteit. De registratie moet moment de l’activité. L’enregistrement doit être effectué
worden uitgevoerd door de werknemer zelf. par le travailleur lui-même.
De aanduiding van de actoren verantwoordelijk voor La désignation des acteurs responsables de la livrai-
de levering, de plaatsing en de goede werking van het son, de l’installation et du bon fonctionnement de l’appa-
registratieapparaat op de bouwplaats blijft onveranderd. reil d’enregistrement sur le chantier reste inchangée.
De bestaande bewoordingen van de wet zijn techno- Les termes actuels de la loi sont neutres sur le plan
logieneutraal en geschikt voor toekomstige technolo- technologique et appropriés aux technologies futures.
gieën. Zo kan de registratie bv. klassiek gebeuren via Ainsi, l’enregistrement peut par exemple se faire de
een badgesysteem waarvoor de aannemer-werkgever manière classique via un système de badges, pour
dan ook een badge ter beschikking moet stellen aan lequel l’entrepreneur-employeur doit alors mettre un
zijn werknemer of de zelfstandige die in zijn opdracht badge à la disposition de son employé ou du travailleur
de arbeidsplaats betreedt maar de registratie kan even indépendant qui accède au lieu de travail pour son
goed gebeuren door een QR-code. compte, mais l’enregistrement peut tout aussi bien se
faire via un code QR.
Ook de sancties voor de werkgever, zijn aangestelde of Les sanctions pour l’employeur, son préposé ou son
```

### chamber-doc-56-1378-001-programme-act-bill p-5a2801dc268be09cbf4422a3 (context by lk-4329f37d-1c9d-493b-8e5b-54a35a662124)

```text
lasthebber, blijven ongewijzigd. Het niet-naleven van de mandataire restent aussi inchangées. Le non-respect
verplichtingen uit hoofde van de Welzijnswet kan worden des obligations en vertu de la loi sur le bien-être des
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1378/001 93
bestraft met een sanctie van niveau 3 of 4 (art. 132 van travailleurs sont passibles d’une sanction de niveau 3
Sociaal Strafwetboek). ou 4 (art. 132 du Code pénal social).
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (context by lk-4329f37d-1c9d-493b-8e5b-54a35a662124)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-4329f37d-1c9d-493b-8e5b-54a35a662124)

```text
Art. 31bis.[1 § 1. Deze afdeling is van toepassing op :
1° de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers;
3° de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, § 1, 8° ;
5° de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, § 1, 9° ;
6° de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, § 1, 10° ;
7° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12° ;
8° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 13°.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
§ 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 7, 026; Inwerkingtreding : 01-04-2014>
(2)<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>
```

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (context by lk-4329f37d-1c9d-493b-8e5b-54a35a662124)

```text
Art. 31ter.[1 § 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, § 1, eerste lid, geregistreerd :
1° door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2° door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1° en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2° bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1°, omvat :
1° een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2° een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3° een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
§ 2. Het registratiesysteem bedoeld in § 1, eerste lid, 1°, en de registratiewijze, bedoeld in § 1, eerste lid, 2°, geeft de volgende gegevens weer :
1° de identificatiegegevens van de natuurlijke persoon;
2° al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5° [4 wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;]4
6° [4 het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;]4
[4 7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]4
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de [2 verwerkingsverantwoordelijke zoals bedoeld in artikel 4, 7), van de verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming)]2.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### rsz-ciao-employer-page p-0641e6d451465f0caf204963 (context by lk-4329f37d-1c9d-493b-8e5b-54a35a662124)

```text
Wat houdt de registratie in Check in and out at work precies in?
De verantwoordelijkheid voor de registratie ligt zowel bij u als ondernemer die iemand aan het werk zet, als bij de persoon die het werk uitvoert.
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. De registratie kan niet op voorhand gebeuren.
Er zijn twee soorten registraties: in en out. Het moment waarop de registraties precies moeten gebeuren, zal afhangen van het werk dat wordt uitgevoerd.
```

### rsz-ciao-employer-page p-1bf8629313e90e92cfb2937d (cited by lk-4329f37d-1c9d-493b-8e5b-54a35a662124)

```text
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Vanaf 1 april 2027 wordt deze verplichte aanwezigheidsregistratie uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton, voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag, exclusief btw, gelijk is aan of hoger is dan 500.000 euro.
Er zal een ‘in’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert op de werkplaats aankomt. Er zal een ‘out’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert de werkplaats verlaat. Rustpauzes moeten niet geregistreerd worden.
```

### rsz-ciao-employer-page p-73690db743d47a0ba420829d (context by lk-4329f37d-1c9d-493b-8e5b-54a35a662124)

```text
Informeer uw medewerkers
Breng uw medewerkers op de hoogte van de verplichting tot registratie en de manier waarop ze zich kunnen registreren:
Brochure voor medewerkers .pdf - Nieuw venster
Poster 1 voor de werkplaats .pdf - Nieuw venster
Poster 2 voor de werkplaats .pdf - Nieuw venster
```

### pc124-cao-2005-12-22-working-time p-13b09560f1ab1d8787bbded3 (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Hoofdstuk 8 - Verlegging van de grenzen Chapitre 8 - Elargissement des limites de
van het begin en het einde van de arbeids- début et de fin de la journée de travail
dag
```

### pc124-cao-2005-12-22-working-time p-1de8b83df9bf153836d7bebf (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Artikel 55. §1. In afwijking op artikel 4 van de wet Article 55. § 1 e r . Par dérogation à l'article 4 de la
van 6 april 1960 betreffende de uitvoering van loi du 6 avril 1960 concernant l'exécution des
bouwwerken, worden de grenzen voor het begin travaux de construction, les limites de début et de
en het einde van de arbeidsdag voor de in artikel 1 fin de la journée de travail dans les entreprises
bedoelde ondernemingen, vastgesteld op 6 uur en visées à l'article 1 e r , sont fixées à 6 heures et à 19
19 uur. heures.
```

### pc124-cao-2005-12-22-working-time p-4722a4a5a9950d808c06d5d2 (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
§ 2. In afwijking van §1 worden de grenzen voor § 2. Par dérogation au § 1 e r , les limites de début et
het begin en einde van de arbeidsdag voor de de fin de la journée de travail dans les entreprises
ondernemingen van de bouwmaterialenhandel, du négoce des matériaux de construction, sont
vastgesteld, tijdens de période gaande van 1 april fixées, pendant la période allant du 1 er avril au 31
tôt en met 31 oktober op 5 uur en 19 u 30 uur voor octobre inclus, à 5 heures et 19 heures 30 pour les
de arbeiders die betrokken worden bij de levering ouvriers préposés à la livraison des matériaux de
van de bouwmaterialen. Deze regeling kan echter construction. Ce régime ne peut cependant être
maar ingaan indien de werkgever daaromtrent een appliqué que si l'employeur en a introduit la
aanvraag heeft ingediend bij het Paritair Comité demande auprès de la Commission paritaire de la
voor het Bouwbedrijf. Construction.
Hoofdstuk 9 - Slotbepalingen Chapitre 9 - Dispositions finales
```

### pc124-cao-2005-12-22-working-time p-c5c056a7dfb5d1b566f24184 (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Artikel 56. De volgende bepalingen worden opge- Article 56. Les dispositions suivantes sont
heven op de datum van inwerkingtreding van deze abrogées à la date d'entrée en vigueur de cette
collectieve arbeidsovereenkomst: convention collective de travail:
• collectieve arbeidsovereenkomst van 6 de- • convention collective du travail du 6 décembre
cember 1973 betreffende de arbeidsduur, 1973 relative à la durée du travail,
• artikel 2 van de collectieve arbeidsovereen- • article 2 de la convention collective de travail
komst van 4 oktober 2001 tôt uitvoering van du 4 octobre 2001 portant exécution de
sommige bepalingen van het sectoraal ak- certaines dispositions de l'accord sectoriel
koord 2001-2004 van 5 april en 28 juni 2001, 2001-2002 des 5 avril et 28 juin 2001, conclu
gesloten in het Paritair Comité voor het Bouw- au sein de la Commission paritaire de la
bedrijf Construction.
CAO 22/12/2005 16 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Artikel 57. De collectieve arbeidsovereenkomst Article 57. La convention collective de travail du 5
van 5 juli 2001 betreffende de organisatie van de juillet 2001 portant organisation du régime sectoriel
sectorale regeling van de flexibele arbeidsweek, de la semaine flexible, prolongée pour une durée
verlengd voor een jaar van 1 juli 2005 tôt 30 juni d'un an du 1 e r juillet 2005 au 30 juin 2006, par la
2006 door de collectieve arbeidsovereenkomst van convention collective de travail du 24 juin 2005 est
24 juni 2005, wordt opgeheven op de datum van abrogée à la date d'entrée en vigueur de la cette
inwerkingtreding van deze collectieve arbeidsover- convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldig- Elle reste toutefois d'application pendant la durée
heidsduur tôt 31 december 2007 voor aile goedge- de validité jusqu'au 31 décembre 2007 pour toutes
keurde toetredingen die vôôr 2 december 2005 les adhésions approuvées qui ont été introduites
werden ingediend. avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectie- La prolongation d'un acte ou d'une convention
ve toetredingsovereenkomst gebeurt overeenkom- collective d'adhésion s'effectue conformément aux
stig de bepalingen van deze collectieve arbeids- dispositions de cette convention collective de
overeenkomst. travail.
```

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Artikel 58. Deze collectieve arbeidsovereenkomst Article 58. La présente convention collective de
treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est
gesloten voor een onbepaalde tijd. conclue pour une durée indéterminée.
Zij kan worden opgezegd door één der partijen met Elle peut être dénoncée par chacune des parties
een opzegtermijn van zes maanden betekend bij moyennant un préavis de six mois notifié par lettre
een ter post aangetekende brief gericht aan de recommandée adressée au Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la construction.
Bouwbedrijf.
CAO 22/12/2005 17 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
COLLECTIEVE TOETREDINGSOVEREENKOMST TOT DE
SECTORALE REGELING VAN DE 10 UREN PER DAG1
2
Collectieve toetredingsovereenkomst van van
de onderneming
Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in
dubbel exemplaar (origineel en een door de werkgever voor eensluidend verkiaarde kopie),
voor goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
worden verstuurd naar:
```

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time p-f434cf5c2271793cda31e142 (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Artikel 4. De bepalingen van deze collectieve Article 4. Les dispositions de cette convention
overeenkomst doen geen afbreuk aan de beschik- collective ne portent pas préjudice au temps de
baarheidstijd zoals vastgesteld door het koninklijk disponibilité tel que défini par l'arrêté royal du 10
besluit van 10 augustus 2005. août 2005.
```

### pc124-cao-2005-12-22-working-time p-4cbccd595557cf3aa1728443 (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Artikel 5. De bepalingen van deze overeenkomst Article 5. Les dispositions de cette convention
zijn van toepassing op de in artikel 1 bedoelde s'appliquent aux travailleurs visés à l'article 1 e r qui
werknemers die voltijds zijn tewerkgesteld. sont occupés dans un régime de travail à temps
plein.
```

### pc124-cao-2005-12-22-working-time p-fae96c201b46df57eaa899fc (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Artikel 6. Mits naleving van de toepasselijke pro- Article 6. Dans le respect des procédures
cédures kan de werkgever de productietijd, de applicables, l'employeur peut adapter le temps de
werktijd en de in de onderneming toegepaste uur- production, la durée du travail et les horaires de
regelingen aanpassen aan de schommelingen in travail appliqués dans l'entreprise en fonction des
de activiteit van de onderneming. variations dans l'activité de l'entreprise.
```

### labour-act-2026-05-18 p-0e2672651bd0c1030ac0dcd7 (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 18. Hoofdstuk 7 van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen, dat de artikelen 27 en 28 bevat, wordt opgeheven.
Onderafdeling 4. - Wijziging van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-f3bbac31fd30bbde2ace9ece (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven.
```

### labour-act-2026-05-18 p-85e756603e1922d816b60b99 (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven.
Onderafdeling 5. - Wijziging van het koninklijk besluit van 30 mei 1960 getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-76ba830dd18525c1bbaad57c (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 21. Artikel 1bis van het koninklijk besluit van 30 mei 1960, getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, ingevoegd bij koninklijk besluit van 20 mei 1980, wordt opgeheven.
Onderafdeling 6. - Wijziging van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

### construction-works-act-1960 p-0c102377645fc933f9e8f671 (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 3. Deze wet is niet van toepassing op :
1° De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4° graad;
2° De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;
3° De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;
4° De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;) <KBN5 23-10-1978, art. 21.>5° de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze.
```

### construction-works-act-1960 p-986609faabbe7913c762783c (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :
1°[1 ...]1
2° 's zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde (in het paritair comité gesloten collectieve arbeidsovereenkomst) aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan; <KB 01-03-1971, art. 11>
3° 's zondags;
4° op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.) <KBN5 23-10-1978, art. 22.>
----------
(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-971950b6d9bd33b7075df9f9 (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 4bis.
<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-fe1d1ca5e81626ec3fc990c0 (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 5. Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen.
Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft. <KBN5 23-10-1978, art. 24, § 1>
(De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen.) <KBN5 23-10-1978, art. 24, § 2.>
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-cfa653571ac8d1b9138c018e (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
72200 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2006 — 5091 [C − 2006/12428] F. 2006 — 5091 [C − 2006/12428]
24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen 24 SEPTEMBRE 2006. — Arrêté royal rendant obligatoire la conven-
verbindend wordt verklaard de collectieve arbeidsovereenkomst tion collective de travail du 22 décembre 2005, conclue au sein de la
van 22 december 2005, gesloten in het Paritair Comité voor het Commission paritaire de la construction, relative à l’organisation
bouwbedrijf, betreffende de arbeidstijdorganisatie (1) du temps de travail (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b705527a45529e9b8f0c366d (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7b8f1f72cfec6d4f68f80c (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du
arbeidstijdorganisatie. temps de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-87feb53f60354fd0b4c92e82 (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargé de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 24 september 2006. Donné à Bruxelles, le 24 septembre 2006.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
Nota’s Notes
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 22 december 2005 Convention collective de travail du 22 décembre 2005
Arbeidstijdorganisatie (Overeenkomst geregistreerd Organisation du temps de travail (Convention enregistrée
op 23 februari 2006 onder het nummer 78810/CO/124) le 23 février 2006 sous le numéro 78810/CO/124)
HOOFDSTUK I. — Algemene beginselen CHAPITRE Ier. — Principes généraux
er
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-74f189313191ff89daab2d55 (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1 . La présente convention collective de travail s’applique
de werkgevers en de arbeiders van de ondernemingen die onder de aux employeurs et aux ouvriers des entreprises qui ressortissent à la
bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren. Commission paritaire de la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en de arbeidsters. Par ″ouvriers″, on entend : les ouvriers et les ouvrières.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-66a1e38918ef52bef0ce542a (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 57. De collectieve arbeidsovereenkomst van 5 juli 2001 betref- Art. 57. La convention collective de travail du 5 juillet 2001 portant
fende de organisatie van de sectorale regeling van de flexibele organisation du régime sectoriel de la semaine flexible, prolongée pour
arbeidsweek, verlengd voor een jaar van 1 juli 2005 tot 30 juni 2006 door une durée d’un an du 1er juillet 2005 au 30 juin 2006, par la convention
de collectieve arbeidsovereenkomst van 24 juni 2005, wordt opgeheven collective de travail du 24 juin 2005 est abrogée à la date d’entrée en
op de datum van inwerkingtreding van deze collectieve arbeidsover- vigueur de la présente convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldigheidsduur tot Elle reste toutefois d’application pendant la durée de validité
31 december 2007 voor alle goedgekeurde toetredingen die vóór jusqu’au 31 décembre 2007 pour toutes les adhésions approuvées qui
2 december 2005 werden ingediend. ont été introduites avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectieve toetredingsover- La prolongation d’un acte ou d’une convention collective d’adhésion
eenkomst gebeurt overeenkomstig de bepalingen van deze collectieve s’effectue conformément aux dispositions de cette convention collective
arbeidsovereenkomst. de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-5c09db3f4534820de13fceff (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 58. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 58. La présente convention collective de travail entre en vigueur
1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd. le 1er janvier 2006. Elle est conclue pour une durée indéterminée.
Zij kan worden opgezegd door één van de partijen met een Elle peut être dénoncée par chacune des parties moyennant un
opzegtermijn van zes maanden betekend bij een ter post aangetekende préavis de six mois notifié par lettre recommandée adressée au
brief gericht aan de voorzitter van het Paritair Comité voor het président de la Commission paritaire de la construction.
bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 24 septembre 2006.
24 september 2006.
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
72208 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72209
72210 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72211
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72212 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72213
72214 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-3edf293105fda25cbf24b70d (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72215
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72216 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72217
72218 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72219
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72220 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72221
72222 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72223
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72224 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72225
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-acf396ee-61f0-4885-9c8e-2e95433f5aff)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

