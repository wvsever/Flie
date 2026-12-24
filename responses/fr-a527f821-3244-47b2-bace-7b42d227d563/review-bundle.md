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
  "seconds": 14.7,
  "detail": "run by the remote factory executor at 40545daa43e279e1bd5fea770e3e002ad55a5775"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.5,
  "detail": "run by the remote factory executor at 40545daa43e279e1bd5fea770e3e002ad55a5775"
 }
]
```

## lk-62f2468a-2207-45d5-8e7b-074b3bae9759

- inputSha256: `c77b60d6301ed1ac018c96ba62e429ef27707855c0fa7e0b7193427a58fa7534`
- dependencyDigests: `{"lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd": "1c48926638805a4e713ccade6edaa0830c0420c6469571d483253fe606a1efde", "lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb": "d55649844df11215a03bbb97ec1ff7d61b053581e7e5e581ebe53314ebef940e"}`
- passages: public-holidays-act-1974/p-03868b11f2d0ad2bc16bce7e (context), public-holidays-act-1974/p-fa4504dd88c364e53a767f6e (cited), public-holidays-act-1974/p-ea43371c55879a264aada94d (cited), public-holidays-act-1974/p-4877576935ea42f3aa2402aa (cited), public-holidays-act-1974/p-665fdd4a1c52ecb27e4b7de8 (context), construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (context), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (cited), construction-works-act-1960/p-66615fc5718399624c7d620f (context), royal-decree-1974-04-18/p-5d8bbdb55762c59632f0a326 (context), royal-decree-1974-04-18/p-67ecaf19a1dc2da45b7c35b7 (cited), royal-decree-1974-04-18/p-6433420fb6d929eae867e550 (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (context), labour-act-1971/p-cb2041321b97f068b281ac6e (cited), labour-act-1971/p-a78e32927b256e29166ba5f4 (context), labour-act-1971/p-eb6a6fa9842a591b0eed81f4 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (cited), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), labour-act-1971/p-a6e78a280b8b4f7b594cffef (context), labour-act-1971/p-56896541c7333c44d793c993 (cited), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-e680b244339027f674172ea0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-62f2468a-2207-45d5-8e7b-074b3bae9759","kind":"obligation","title":"Public Holidays Act 1974 arts. 10-12: work on a public holiday is allowed where Sunday work is allowed (for construction works under the Act of 6 April 1960 only through a working-time derogation, notified to the Minister unless in the work rules, and with work rules available on site; for young workers only in the cases of art. 32 of the Labour Act) and gives a right to catch-up rest (a full day if more than four hours, at least half a day otherwise; for part-time workers the actual duration worked) within six weeks, charged against working time","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"public-holidays-act-1974","passageId":"p-fa4504dd88c364e53a767f6e","quote":"De werknemer mag tijdens een feestdag tewerkgesteld worden wanneer zondagsarbeid door of krachtens de arbeidswet van 16 maart 1971 is toegestaan."},{"id":"e2","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"Wanneer een werknemer tijdens een feestdag werd tewerkgesteld, heeft hij recht op een inhaalrust."},{"id":"e3","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"De inhaalrust bedraagt een volle dag, indien de arbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd"},{"id":"e4","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"13 uur en op die dag mag niet langer dan vijf uur arbeid worden verricht."},{"id":"e5","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"De inhaalrust dient op de arbeidsduur aangerekend te worden en mag niet met deze, toegekend op grond van hoofdstuk III van de arbeidswet van 16 maart 1971, samenvallen."},{"id":"e6","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"Deze rust wordt toegekend binnen de zes weken welke op de feestdag volgen."},{"id":"e7","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"wordt zij toegekend binnen de zes weken welke respectievelijk op de verdwijning van de schorsingsoorzaken of op het einde van de tijdelijke gevolgen van het geval van overmacht volgen."},{"id":"e8","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"Indien een opzeggingstermijn tijdens de voormelde periodes loopt, moet de inhaalrust worden toegekend v"},{"id":"e9","sourceId":"public-holidays-act-1974","passageId":"p-4877576935ea42f3aa2402aa","quote":"De Koning kan, door bijzondere bepalingen voor sommige bedrijfstakken of categorie"},{"id":"e10","sourceId":"public-holidays-act-1974","passageId":"p-ea43371c55879a264aada94d","quote":"De Koning kan een andere regeling voor inhaalrust dan die bepaald in het tweede lid voorschrijven."},{"id":"e11","sourceId":"public-holidays-act-1974","passageId":"p-fa4504dd88c364e53a767f6e","quote":"De Koning bepaalt de duur of de frequentie van de toegelaten tewerkstelling tijdens de feestdagen wanneer de zondagsarbeid enkel tijdens een bepaalde periode van het jaar of volgens een beperkte frequentie is toegestaan."},{"id":"e12","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :"},{"id":"e13","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.)"},{"id":"e14","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen."},{"id":"e15","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft."},{"id":"e16","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen."},{"id":"e17","sourceId":"royal-decree-1974-04-18","passageId":"p-67ecaf19a1dc2da45b7c35b7","quote":"De deeltijdse werknemer die tijdens een feestdag wordt tewerkgesteld, heeft recht op inhaalrust waarvan de duur gelijk is aan de werkelijke duur van de op de feestdag verrichte arbeid."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"<W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"Jeugdige werknemers die arbeid op zondagen, bijkomende rustdagen of feestdagen verrichten, hebben recht op inhaalrust overeenkomstig het bepaalde respectievelijk in artikel 16 van deze wet wat betreft de zondagsrust en in de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"hebben recht op inhaalrust in de loop van de zes dagen die op de bewuste zondag volgen."},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren"},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten"}],"actor":{"text":"An employer that employs an employee on a public holiday (arts. 10 and 11 say \"feestdag\"; whether a replacement day under arts. 6 to 9 is treated the same is not stated in these articles).","evidenceIds":["e1","e2"]},"action":{"text":"Grants catch-up rest: a full day if the work lasted more than four hours, at least half a day if it lasted four hours or less (then granted before or after 13:00, with no more than five hours of work that day); the rest is charged against working time ('op de arbeidsduur aangerekend', that is, counted against working time, so taken in time that would otherwise be worked; the Act does not explain the term further, but under art. 26bis, § 1, of the Labour Act the rest days determined by the Public Holidays Act count as working time when the average weekly working time is calculated) and may not coincide with catch-up rest granted under chapter III of the Labour Act of 16 March 1971 (working time and rest), that is the catch-up rest for Sunday work (art. 16) and also the other catch-up rest of that chapter, such as that for overtime (art. 26bis).","evidenceIds":["e2","e3","e4","e5","e26","e27","e29","e30"]},"conditions":[{"text":"Work on a public holiday is only allowed where Sunday work is allowed by or under the Labour Act of 16 March 1971 (for young workers, see the exceptions). Where Sunday work is allowed only during a certain period of the year or at a limited frequency, the King sets the allowed duration or frequency of work on public holidays (art. 10, second paragraph).","evidenceIds":["e1","e11"]},{"text":"For works covered by the Act of 6 April 1960 on the execution of construction works (the works listed in its art. 1, minus the exclusions of art. 3), art. 4, 4°, forbids carrying them out on a public holiday or on a replacement day for which the person concerned is paid under the Public Holidays Act. Art. 5 keeps the derogations in the laws and decrees on working time and rest days (such as allowed Sunday work), but when works are carried out outside the art. 4 limits under such a derogation, the Minister must be informed in the manner and within the time set by the King, unless the work schedule is one provided in the work rules; an employer that has no work rules available at the place where the works are carried out cannot invoke those derogations. The notice details are in the linked record on art. 5 and the royal decree of 30 May 1960.","evidenceIds":["e12","e13","e14","e15","e16"]}],"exceptions":[{"text":"The King may set other catch-up rest arrangements, generally or for particular sectors or categories of workers, but may not change the duration except to set it at the actual duration of the work.","evidenceIds":["e9","e10"]},{"text":"The King has used this power for part-time workers: a part-time worker employed on a public holiday is entitled to catch-up rest equal to the actual duration of the work done on the holiday, not to the full or half day of art. 11, second paragraph (royal decree of 18 April 1974, art. 1bis, inserted by the royal decree of 12 August 1981).","evidenceIds":["e10","e17"]},{"text":"Young workers (art. 2 of the Labour Act: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) may work on a public holiday only in the cases of art. 12, 3° (work to deal with an accident that happened or threatens) and 4° (urgent work on machines or equipment and work required by an unforeseen necessity) of the Labour Act, in so far as the normal operation of the business does not make it possible to do that work on another day of the week (art. 12, first paragraph), with written notice within three days to the official designated by the King (art. 32, § 1, of the Labour Act, in this wording since 1 May 1995), or where the King allows it (§ 2; see lk-06622683-8fe8-435f-9497-52d3f0bf22d9). The other cases in which Sunday work is allowed are therefore not open to them unless the King allows it. Their catch-up rest for work on a public holiday follows arts. 11 and 12 of the Public Holidays Act (art. 33, § 2, second paragraph, of the Labour Act).","evidenceIds":["e18","e19","e20","e21","e22","e23","e24","e25","e28"]}],"timing":[{"text":"Within six weeks after the holiday; if suspension of the contract or force majeure prevents this, within six weeks after the cause ends; if a notice period runs, before the notice period expires.","evidenceIds":["e6","e7","e8"]}],"quantities":[{"text":"Full day if more than 4 hours worked; at least half a day if 4 hours or less; at most 5 hours of work on a half catch-up day; 6 weeks to grant. Part-time workers: catch-up rest equal to the actual duration of the work on the holiday.","evidenceIds":["e3","e4","e6","e17"]}],"limitations":["Research package rq-099416cf3914d26b5aee403d7cd9335a. Real articles: art. 11 (package passage), with art. 10 and art. 12 (context passages).","Source: Justel consolidated Dutch text of the Act of 4 January 1974 on public holidays (dossier 1974-01-04/01), in force 1 February 1974, text updated to 31 December 2020 (header of the archived copy); later amendments were not checked. It is legislation; the dates of the ten holidays are in the royal decree of 18 April 1974. That decree (Justel text updated to 14 February 2008) is cited here only for its art. 1bis on part-time workers; later amendments to it were not checked. The Act of 6 April 1960 is cited from the Justel text updated to 1 June 2026.","The extracted text renders accented characters and the section and degree signs as a replacement character (for example in 'vóór'); quotes stop before it, so those words are paraphrased in the claims.","Sector rules for construction under art. 12 of this Act or under the Labour Act (for example joint committee 124 agreements) were not checked here; the Act of 6 April 1960 on construction works is covered in the conditions.","For Flie: when a worker checks in on a public holiday, Flie can show the office that catch-up rest is owed and track a six-week deadline as a warning; it must not refuse the check-in.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 11, fourth paragraph, says only that the catch-up rest is charged against working time ('op de arbeidsduur aangerekend'). That it counts as working time for the average weekly working time is read from art. 26bis, § 1, seventh paragraph, of the Labour Act, which speaks of the rest days determined by the Public Holidays Act ('rustdagen bepaald bij de wet van 4 januari 1974') without naming catch-up rest separately; whether it counts for other purposes was not checked.","The notice of holiday work to the official designated by the King (art. 13, § 3, of the Public Holidays Act) is recorded in lk-d9e04195-0f4b-406d-a01f-bf8703a478b6, not here.","Royal decree under art. 32, § 2, of the Labour Act: reported by secondary sources, not verified in the archive, that the royal decree of 23 May 1972 on Sunday and public-holiday work of young workers, as amended by a royal decree of 19 April 2026, allows such work among others in retail shops, care homes and for lifeguards. No source seen mentions construction works."],"relationships":[{"type":"DEPENDS_ON","target":"lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd","evidenceIds":["e12","e13","e14"],"note":"For construction works under the Act of 6 April 1960, holiday work is allowed only within the art. 4, 4°, ban and the derogations art. 5 preserves, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb","evidenceIds":["e15","e16"],"note":"Using a working-time derogation to work on a holiday on a construction site requires the notice or work-rules regime of art. 5 of the Act of 6 April 1960, detailed in the target."}]}
```

## lk-b18f1288-1abf-4994-9411-b8616a268719

- inputSha256: `1c47b5839a9ce09554983e958faee2fe38e2d59bed4d7533f15b4497deb23d6c`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-0f3516436078da9655d7fa8a (cited), fps-employment-posting-sheet-pc124-en/p-8f994aea36f0b3fb7f786498 (cited), fps-employment-posting-sheet-pc124-en/p-da3dbf7067a2ca7d7b5ae579 (cited), fps-employment-posting-sheet-pc124-en/p-9f688e26c6ad8890ce8c5ea4 (context), fps-employment-posting-sheet-pc124-en/p-b44440f33bf8ec0b7fe32e8f (cited), fps-employment-posting-sheet-pc124-en/p-719be04aa876464aca2df40d (cited), fps-employment-posting-sheet-pc124-en/p-aa030808effcd61b2fe65905 (context), fps-employment-posting-sheet-pc124-en/p-dac06528176c6ee3041c7ed8 (context), pc124-cao-2005-12-22-working-time/p-8afbcd50ed5009305b0cc396 (cited), pc124-cao-2005-12-22-working-time/p-cf2f751f43d0143cd8c7a445 (cited), pc124-cao-2005-12-22-working-time/p-754ec217d2a1f4ba5a2c3ba9 (context), pc124-cao-2005-12-22-working-time/p-b0d2593af847ed46c9083ad6 (context), pc124-cao-2005-12-22-working-time/p-d5ababe5f83bce3283636483 (cited), pc124-cao-2005-12-22-working-time/p-8c773676840b4835506e28fe (context), pc124-cao-2005-12-22-working-time/p-d4115ea9d46aa56f7158a392 (context), pc124-cao-2005-12-22-working-time/p-a69b4039acd31f4d4a276269 (cited), pc124-cao-2005-12-22-working-time/p-a3dc2c4bcb7313d4faed831d (cited), pc124-cao-2005-12-22-working-time/p-b329a3d546e3e5d554a6434c (context), pc124-cao-2005-12-22-working-time/p-c9193ac3896d8796b5a6f5c2 (cited), pc124-cao-2005-12-22-working-time/p-13557efdf521117ee6a05f38 (context), pc124-cao-2005-12-22-working-time/p-8f4ee4c3eddcd42a66f77c33 (context), pc124-cao-2005-12-22-working-time/p-63d3123d63bc90c984f5ded3 (cited), pc124-cao-2005-12-22-working-time/p-48b823c28ee12ee5dd86147b (cited), pc124-cao-2005-12-22-working-time/p-491c64f5ab751b917871e70c (context), pc124-cao-2005-12-22-working-time/p-a20fc9ad7ae77bdaffa6e630 (cited), pc124-cao-2005-12-22-working-time/p-80a71aaa840cbd68dfb3dad1 (context), pc124-cao-2005-12-22-working-time/p-b86231c5b42aec4efa9d70cb (context), pc124-cao-2005-12-22-working-time/p-914ef690f303c9b0135d8c17 (cited), pc124-cao-2005-12-22-working-time/p-27762598926a4a6086a1fe8e (cited), pc124-cao-2005-12-22-working-time/p-e5361f062f926b56d3ab0dac (cited), pc124-cao-2005-12-22-working-time/p-ac96c6fd42bc4b2bc5562810 (cited), pc124-cao-2005-12-22-working-time/p-ff4fab2d9dc9040a3b4f4f8e (cited), pc124-cao-2005-12-22-working-time/p-7926c6e52eb96b8d735a488d (cited), pc124-cao-2005-12-22-working-time/p-b699af3c3138ed6b484961c7 (cited), pc124-cao-2005-12-22-working-time/p-e6c928bee848122efab82903 (cited), pc124-cao-2005-12-22-working-time/p-f9067ba0ac580f4270931905 (cited), fps-employment-posting-sheet-pc124-en/p-3f38561865cc3f8c9e2292f7 (context), pc124-cao-2005-12-22-working-time/p-c32737637b3f1b2b4519b300 (cited), pc124-cao-2005-12-22-working-time/p-5c90e93e41e1fa77bf18743b (cited), pc124-cao-2005-12-22-working-time/p-e5d66ea11cd43200b45c0dd7 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2005-12-22-working-time/p-15d624a7b82bc7bb327799d3 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-d5e1d28f638854e61cbfb27a (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-28031d8c22c31a45f70a32f1 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b18f1288-1abf-4994-9411-b8616a268719","kind":"exception","title":"PC 124 sectoral flexible week (CLA 78810 arts. 14-20 and 36-50): after accession and approval, the employer may raise the 40-hour week by up to 5 hours to meet production needs, at most 1 extra hour a day Monday to Friday; the 40-hour average over 12 months is kept by full paid rest days (one per 8 extra hours, granted as art. 17 prescribes); extra hours are paid at the normal rate when the rest days are granted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-8f994aea36f0b3fb7f786498","quote":"Art. 16. By applying the sectorial regulation of the flexible working week, the employer may adjust the"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-8f994aea36f0b3fb7f786498","quote":"increase up to 5 hours."},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-8f994aea36f0b3fb7f786498","quote":"to Friday, extending the working hours up to 1 hour per day as compared to the daily working hours"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-da3dbf7067a2ca7d7b5ae579","quote":"Art. 17. § 1. Compliance with the weekly duration referred to in Article 8 shall be done by granting full"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-719be04aa876464aca2df40d","quote":"Art. 49. The additional hours of the week credit referred to in Art.16 or Art.30 shall be paid at the"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-719be04aa876464aca2df40d","quote":"The wage for these additional hours will be paid at the moment the full rest days are granted."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0f3516436078da9655d7fa8a","quote":"Art. 14. The sectorial regulation of flexible working week is an alternative to the scheme organized by"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"visées à l'article 1 e r , après que l'employeur ait"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"adhéré au régime sectoriel conformément aux"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d5ababe5f83bce3283636483","quote":"§ 4. L'employeur joint à son formulaire d'adhésion"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"est considéré comme ayant été approuvé."},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"En cas de refus motivé d'approbation dans le délai"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9193ac3896d8796b5a6f5c2","quote":"dans un délai de six semaines à"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-63d3123d63bc90c984f5ded3","quote":"semaine de travail flexible entraîne renonciation,"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-63d3123d63bc90c984f5ded3","quote":"régime général visé à l'article 12."},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"d'un contrat de travail à durée indéterminée ou"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"d'un contrat de travail pour un travail nettement"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"s'engage à maintenir le niveau de l'emploi dans"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"Article 47. § 1 e r . L'employeur joint les horaires de"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e5361f062f926b56d3ab0dac","quote":"§ 2. Les ouvriers sont préalablement informés, par"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e5361f062f926b56d3ab0dac","quote":"la voie d'affichage dans les locaux de l'entreprise"},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"§ 2. La compensation s'opère à raison d'un jour de"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"repos par tranche de 8 heures complémentaires"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"mois visée à l'article 48 dès que survient:"},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"• une ou plusieurs journées d'intempéries qui, à"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"• une période de manque de travail pour causes"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"§ 3. Le repos ne peut être octroyé à d'autres"},{"id":"e28","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"• la limite interne de 65 heures visée à l'article"},{"id":"e29","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"le solde d'heures complémentaires avant la fin"},{"id":"e30","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e6c928bee848122efab82903","quote":"17 doit coïncider avec un jour durant lequel"},{"id":"e31","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b44440f33bf8ec0b7fe32e8f","quote":"Art. 48. The average working week of 40 hours shall be observed over a continuous period of 12"},{"id":"e32","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b44440f33bf8ec0b7fe32e8f","quote":"so, the period is determined from 1 April to 31 March of the following year."},{"id":"e33","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"période est fixée du 1 e r avril au 31 mars de l'année"},{"id":"e34","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5c90e93e41e1fa77bf18743b","quote":"être payée au plus tard au premier jour de paie qui"},{"id":"e35","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"concurrence d'un nombre maximum de 5 heures."},{"id":"e36","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"du lundi au vendredi à raison d'une heure par jour"},{"id":"e37","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"rémunérées au taux normal du salaire horaire de"},{"id":"e38","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"semaine de travail flexible permet à l'employeur"},{"id":"e39","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"l'article 8 aux besoins de la production, en"},{"id":"e40","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ff4fab2d9dc9040a3b4f4f8e","quote":"de jours complets de repos rémunérés."},{"id":"e41","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e42","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la\ngesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du\narbeidstijdorganisatie. temps de travail."},{"id":"e43","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"72200 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e44","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e45","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f9067ba0ac580f4270931905","quote":"porte pas préjudice à l'application de la limite"},{"id":"e46","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f9067ba0ac580f4270931905","quote":"interne des 130 heures déterminée par l'article 3"},{"id":"e47","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8afbcd50ed5009305b0cc396","quote":"de la convention collective de travail du 29"},{"id":"e48","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8afbcd50ed5009305b0cc396","quote":"septembre 2005 portant exécution de l'article 26bis"},{"id":"e49","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-27762598926a4a6086a1fe8e","quote":"comportant au minimum une période d'application"},{"id":"e50","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-27762598926a4a6086a1fe8e","quote":"et au maximum deux périodes d'application"},{"id":"e51","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-27762598926a4a6086a1fe8e","quote":"période ininterrompue de 12 mois visée à l'article"},{"id":"e52","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e53","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e54","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e55","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren."},{"id":"e56","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-d5e1d28f638854e61cbfb27a","quote":"§ 3. De collectieve arbeidsovereenkomst van 29 september 2005 tot uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971 (geregistreerd onder het nr. 77062/CO/124) wordt opgeheven op de datum waarop deze collectieve arbeidsovereenkomst van kracht wordt."},{"id":"e57","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e58","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>"}],"actor":{"text":"PC 124 employer applying the sectoral flexible working week (alternative to Labour Act article 20bis) to manual workers who are employed full-time (art. 5 of the CLA of 22 December 2005).","evidenceIds":["e1","e7","e52","e53","e54"]},"action":{"text":"May adapt the 40-hour week of art. 8 to the needs of production by raising it by up to 5 hours; the week credit is used Monday to Friday, at most 1 hour a day above the daily hours in the work rules. Compliance with the art. 8 weekly duration is achieved by granting full paid rest days.","evidenceIds":["e1","e2","e3","e4","e35","e36","e38","e39","e40"]},"conditions":[{"text":"The regime applies only after the employer has acceded to it under the procedures of chapter 6 (art. 20): act of accession or joint accession agreement, with a document listing the schedules that may be applied (art. 40 § 4), approved by the Restricted Committee, which decides within six weeks of the complete file (extendable by two); without a decision in time the accession is deemed approved, after a reasoned refusal it does not count as made under the CLA (arts. 45-46). The accession is temporary: it covers at least one and at most two application periods, each the uninterrupted 12-month period of art. 48 (art. 39).","evidenceIds":["e8","e9","e10","e11","e12","e13","e49","e50","e51"]},{"text":"Using the sectoral flexible week means waiving, during the application period, the general flexible-week regime of Labour Act art. 20bis (arts. 14-15).","evidenceIds":["e7","e14","e15"]},{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5); it gives no basis to use this regime for part-time workers.","evidenceIds":["e52","e53","e54"]},{"text":"The workers concerned must be employed under an open-ended contract or a contract for clearly defined work (art. 36), and the firm undertakes to maintain its level of employment during the application period (art. 38).","evidenceIds":["e16","e17","e18"]},{"text":"The schedules are added to the work rules, which amends them for the application period, and the workers are informed beforehand, by posting in the firm's premises or on the sites, of the weekly schedule resulting from the use of the credit (art. 47).","evidenceIds":["e19","e20","e21"]}],"timing":[{"text":"One rest day per 8 extra hours worked, granted during the uninterrupted 12-month period of art. 48 as soon as one or more bad-weather days, or a period of lack of work for economic reasons, occur that would otherwise have justified temporary unemployment of these workers (art. 17 § 2).","evidenceIds":["e22","e23","e24","e25","e26"]},{"text":"Rest may be granted at other moments only if the internal limit of Labour Act art. 26bis is reached, or the days of § 2 are insufficient to clear the balance of extra hours before the end of the 12-month period (art. 17 § 3). Art. 17 § 3 gives that limit as 65 hours, the figure in the 2005 text; since 1 February 2017 art. 26bis, § 1bis, of the Act itself has set the internal limit at 143 hours. Whether the 65 hours of art. 17 § 3 follow the Act or remain a fixed sector figure is UNKNOWN: the agreement does not say. Art. 19 keeps the internal limit of 130 hours of art. 3 of the agreement of 29 September 2005 (77062/CO/124), but that agreement was repealed from 1 January 2014 by art. 14 § 3 of the agreement of 12 June 2014 (123050/CO/124), so the 130 hours are historical and are not a current limit.","evidenceIds":["e27","e28","e29","e45","e46","e47","e48","e55","e56","e57","e58"]},{"text":"The rest day must fall on a day on which the worker would normally have worked (art. 18).","evidenceIds":["e30"]},{"text":"The 40-hour average is respected over an uninterrupted period of 12 months whose start and end the employer sets in the application deed; failing that, 1 April to 31 March of the following year (art. 48).","evidenceIds":["e31","e32","e33"]},{"text":"If the rest cannot be granted before the employment contract ends, the extra hours are paid at the latest on the first pay day after the contract ends (art. 50).","evidenceIds":["e34"]}],"quantities":[{"text":"Up to 5 extra hours a week, at most 1 extra hour a day, Monday to Friday.","evidenceIds":["e2","e3","e35","e36"]},{"text":"Extra week-credit hours are paid at the normal hourly rate when the rest days are granted (art. 49).","evidenceIds":["e5","e6","e37"]}],"limitations":["Research packages rq-5b9b1c7013e48234863d6b173d10278e, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-0f3516436078da9655d7fa8a.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Working-time organisation CLA of 22 December 2005 (78810), amended by CLAs of 8 October 2009 (96322) and 26 June 2023 (181723), as summarised on the sheet.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","LR5 improvement 2026-12-11: the kind is now 'exception' (the regime permits a derogation from the art. 8 weekly duration; the schema has no permission kind); the employer's duties are the rest days and payment. The conditions and timing of arts. 15, 17 §§ 2-3, 18, 20, 36, 38, 40 § 4, 45-48 and 50 are added from the deposited CLA of 22 December 2005 (78810/CO/124, pc124-cao-2005-12-22-working-time), and art. 16 now reads 'needs of production' instead of 'increased production'. The internal limits of 65 hours (art. 17 § 3) and 130 hours (art. 19) are the wording of the 2005 agreement. The agreement on which the 130 hours rest is repealed, and the statutory internal limit is now 143 hours; how the 65 hours of art. 17 § 3 are to be read today is unresolved (see timing). The monthly statements, Fund control and the employer's specific advantage (arts. 21-28, 51-52) are not part of this record; related records: lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-f7267aaa-4d51-433a-84a9-945468ee851d, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09. The royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006) declares CLA 78810 generally binding, with effect from 1 January 2006 (art. 32 of the Act of 5 December 1968)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e41","e42","e43","e44","e56"],"note":"Start date that the CLA of 22 December 2005 sets for itself. The royal decree of 24 September 2006 makes the CLA generally binding from the same date: it was published on 15 December 2006, less than one year after 1 January 2006 (art. 32 of the Act of 5 December 1968). The archived amending CLAs of 8 October 2009, 1 July 2011, 12 June 2014 and 26 June 2023 do not change the articles quoted here. The agreement of 12 June 2014 repeals the agreement of 29 September 2005 (77062/CO/124), to which art. 19 refers."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### public-holidays-act-1974 p-03868b11f2d0ad2bc16bce7e (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 9. Wanneer de vervangingsdag niet overeenkomstig het bepaalde in deze afdeling werd vastgesteld, wordt de feestdag vervangen door de eerste gewone activiteitsdag die in de onderneming op die feestdag volgt.
Afdeling 3. _ Tewerkstelling tijdens een feestdag.
```

### public-holidays-act-1974 p-fa4504dd88c364e53a767f6e (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 10. De werknemer mag tijdens een feestdag tewerkgesteld worden wanneer zondagsarbeid door of krachtens de arbeidswet van 16 maart 1971 is toegestaan.
De Koning bepaalt de duur of de frequentie van de toegelaten tewerkstelling tijdens de feestdagen wanneer de zondagsarbeid enkel tijdens een bepaalde periode van het jaar of volgens een beperkte frequentie is toegestaan.
Afdeling 4. _ Inhaalrust.
```

### public-holidays-act-1974 p-ea43371c55879a264aada94d (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 11. Wanneer een werknemer tijdens een feestdag werd tewerkgesteld, heeft hij recht op een inhaalrust.
De inhaalrust bedraagt een volle dag, indien de arbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd; in dit laatste geval moet de inhaalrust worden verleend vóór of na 13 uur en op die dag mag niet langer dan vijf uur arbeid worden verricht.
De Koning kan een andere regeling voor inhaalrust dan die bepaald in het tweede lid voorschrijven. Hij mag evenwel de daarin voorziene duur van de inhaalrust niet wijzigen, tenzij om deze vast te stellen op de werkelijke duur van de verrichte arbeid.
De inhaalrust dient op de arbeidsduur aangerekend te worden en mag niet met deze, toegekend op grond van hoofdstuk III van de arbeidswet van 16 maart 1971, samenvallen.
Deze rust wordt toegekend binnen de zes weken welke op de feestdag volgen.
In het geval waarin de inhaalrust niet tijdens bovenvermelde periode kan verleend worden, hetzij ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst, zo het de bij artikel 1, eerste lid, bedoelde werknemers betreft, hetzij ingevolge de tijdelijke gevolgen van een geval van overmacht, zo het de bij artikel 1, tweede lid, 1°, bedoelde werknemers betreft, wordt zij toegekend binnen de zes weken welke respectievelijk op de verdwijning van de schorsingsoorzaken of op het einde van de tijdelijke gevolgen van het geval van overmacht volgen.
Indien een opzeggingstermijn tijdens de voormelde periodes loopt, moet de inhaalrust worden toegekend vóór het verstrijken van die termijn.
```

### public-holidays-act-1974 p-4877576935ea42f3aa2402aa (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 12. De Koning kan, door bijzondere bepalingen voor sommige bedrijfstakken of categorieën van werknemers, andere dan de bij artikel 11 bedoelde toekenningsregelen van de inhaalrust vaststellen.
Afdeling 5. _ Bekendmaking.
```

### public-holidays-act-1974 p-665fdd4a1c52ecb27e4b7de8 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 13. § 1. De data van de feestdagen die bij koninklijk besluit worden bepaald moeten in het arbeidsreglement worden vermeld.
De werkgevers zijn verplicht vóór 15 december van elk jaar in de lokalen van hun onderneming een ondertekend en gedagtekend bericht aan te plakken waarin worden vermeld:
1° de bij de artikelen 7 en 8 bepaalde vervangingsdagen van de feestdagen;
2° de toepassingsregelen van de in afdeling 4 bedoelde inhaalrust.
Een kopie van dit bericht wordt aan het arbeidsreglement gehecht.
§ 2. De werkgevers die niet verplicht zijn tot het opstellen van een arbeidsreglement, zijn verplicht vóór 15 december van elk jaar in de lokalen van hun onderneming, een ondertekend en gedagtekend bericht aan te plakken waarin worden vermeld :
1° de data van de bij koninklijk besluit bepaalde feestdagen;
2° de bij de artikelen 7 en 8 bepaalde vervangingsdagen van de feestdagen;
3° de toepassingsregelen van de in afdeling 4 bedoelde inhaalrust.
§ 3. De door de Koning aangewezen ambtenaar moet door de werkgever uiterlijk acht dagen na de feestdag tijdens welke een werknemer tewerkgesteld werd, en in ieder geval vóór de dag waarop de inhaalrust verleend wordt, verwittigd worden. Dezelfde ambtenaar moet eveneens een afschrift ontvangen van het bericht bedoeld in § 2.
HOOFDSTUK III. _ Loon voor feestdagen.
```

### construction-works-act-1960 p-0c102377645fc933f9e8f671 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 3. Deze wet is niet van toepassing op :
1° De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4° graad;
2° De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;
3° De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;
4° De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;) <KBN5 23-10-1978, art. 21.>5° de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze.
```

### construction-works-act-1960 p-986609faabbe7913c762783c (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :
1°[1 ...]1
2° 's zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde (in het paritair comité gesloten collectieve arbeidsovereenkomst) aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan; <KB 01-03-1971, art. 11>
3° 's zondags;
4° op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.) <KBN5 23-10-1978, art. 22.>
----------
(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-971950b6d9bd33b7075df9f9 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 4bis.
<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-fe1d1ca5e81626ec3fc990c0 (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 5. Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen.
Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft. <KBN5 23-10-1978, art. 24, § 1>
(De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen.) <KBN5 23-10-1978, art. 24, § 2.>
```

### construction-works-act-1960 p-66615fc5718399624c7d620f (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 6.[1 De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 42, 004; Inwerkingtreding : 01-07-2011>
```

### royal-decree-1974-04-18 p-5d8bbdb55762c59632f0a326 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Artikel 1. De tien feestdagen tijdens welke de werknemers krachtens de wet van 4 januari 1974 niet mogen worden tewerkgesteld, zijn :
1 januari;
Paasmaandag;
1 mei;
Hemelvaartsdag; (NOTA : vervangen door "2 mei" voor wat het jaar 2008 betreft <KB 2008-02-10/31, art. 1; Inwerkingtreding : 14-02-2008>)
Pinkstermaandag;
21 juli;
Tenhemelopneming;
Allerheiligen;
11 november;
Kerstmis.
Wanneer een of meer van die feestdagen voor bepaalde bedrijfstakken worden vervangen, mogen die vervangingen jaarlijks geen verplichting meebrengen om voor een kleiner aantal feestdagen loon uit te betalen.
Hoofdstuk Ibis. _ <KB 1981-08-12/01, art. 3, 002> Particuliere regels inzake de inhaalrust voor deeltijdse arbeid.
```

### royal-decree-1974-04-18 p-67ecaf19a1dc2da45b7c35b7 (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 1bis. <KB 1981-08-12, art. 3, 002> De deeltijdse werknemer die tijdens een feestdag wordt tewerkgesteld, heeft recht op inhaalrust waarvan de duur gelijk is aan de werkelijke duur van de op de feestdag verrichte arbeid.
HOOFDSTUK II. _ Betaling van het loon.
```

### royal-decree-1974-04-18 p-6433420fb6d929eae867e550 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 2. Het loon voor elke feestdag, vervangingsdag of inhaalrustdag wordt bepaald overeenkomstig de regels van dit artikel en de bij artikelen 3 tot 8 van dit hoofdstuk voorgeschreven bijzondere berekeningen.
Het loon omvat de geldpremies en de voordelen in natura die eventueel aan de werknemers worden toegekend. De voordelen in natura worden forfaitair geschat op de bedragen vastgesteld voor de toepassing van de wetten betreffende de jaarlijkse vakantie van werknemers geco�rdineerd op 28 juni 1971.
Premies en andere voordelen die, zelfs wanneer zij op de beschouwde periode betrekking hebben, op het einde van het jaar worden betaald, zijn in het loon niet begrepen.
Wanneer de arbeidsprestaties voor een bij overeenkomst bepaalde duur omvat, wordt het voor een feestdag verschuldigde loon vastgesteld in verhouding tot de arbeidsuren die gedurende die dag normaal zouden zijn gepresteerd indien deze dag een werkdag was geweest.
```

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld met:
1° werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° werkgevers: de personen die de onder 1°, genoemde personen tewerkstellen;
3° een bedrijfstak: de groepen van werkgevers en met werkgevers gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
4° een bedrijf: de inrichtingen van de werkgevers en met werkgevers gelijkgestelde personen, die een activiteit buiten het bedrijfsleven uitoefenen.
----------
(1)<W 2018-07-18/03, art. 33, 040; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 49, 044; Inwerkingtreding : 01-01-2021>
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 3. § 1. De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>
1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;
2° (Opgeheven) <W 1996-12-06/30, art. 5, 016; Inwerkingtreding : 03-01-1997>;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
4° (...); <W 2005-07-20/41, art. 93, 025; Inwerkingtreding : 01-10-2005>
5° het varend personeel van de visserijbedrijven (...); <W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>
6° (...) <W 2002-08-02/45, art. 92, 022 Inwerkingtreding : 29-08-2002>
§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:
1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;
2° de werknemers tewerkgesteld in onderwijsinstellingen.
§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op: <W 1998-12-04/31, art. 2, 2°, 019; Inwerkingtreding : 27-12-1998>
1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;
2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;
3° de handelsvertegenwoordigers.
```

### labour-act-1971 p-5159e3ed5a47f964ed97d39d (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 31. <W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995> De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week. De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26.
```

### labour-act-1971 p-267d9e455235e379c9137f5f (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 32. § 1. (Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.
Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26.) <W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>
De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
§ 2. Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
§ 3. In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar.
```

### labour-act-1971 p-d4ab5a3e7943bd6840216d67 (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 33. § 1. Jeugdige werknemers die overwerk verrichten, hebben recht op inhaalrust, waarvan de duur gelijk is aan die van het verrichte overwerk. De inhaalrust wordt op de arbeidsduur aangerekend.
Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht.
§ 2. (Wanneer jeugdige werknemers op zondagen of op bijkomende rustdagen tewerkgesteld worden, mag de inhaalrust niet minder bedragen dan zesendertig opeenvolgende uren.
Jeugdige werknemers die arbeid op zondagen, bijkomende rustdagen of feestdagen verrichten, hebben recht op inhaalrust overeenkomstig het bepaalde respectievelijk in artikel 16 van deze wet wat betreft de zondagsrust en in de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen.) <W 1995-03-21/32, art. 9, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-c7f7c64dcd1660ca97aed747 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 11. Het is verboden werknemers 's zondags tewerk te stellen.
```

### labour-act-1971 p-cb2041321b97f068b281ac6e (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 12. Volgende werkzaamheden mogen 's zondags worden uitgevoerd in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren :
1° toezicht op de bedrijfsruimte;
2° schoonmaken, herstellen en onderhouden, in zover deze werkzaamheden voor de regelmatige voortzetting van het bedrijf nodig zijn, alsmede de werkzaamheden buiten de produktie, die nodig zijn voor de regelmatige hervatting van het bedrijf de volgende dag;
3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;
5° arbeid om beschadiging van grondstoffen of voortbrengselen te voorkomen.
De werkzaamheden bedoeld in het eerste lid mogen zowel door de werknemers van het bedrijf als door andere werknemers worden uitgevoerd.
De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-a78e32927b256e29166ba5f4 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 13. De werknemers mogen 's zondags tewerkgesteld worden in de bedrijven of voor het uitvoeren van werken aangewezen door de Koning.
```

### labour-act-1971 p-eb6a6fa9842a591b0eed81f4 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 34. Jeugdige werknemers mogen niet meer dan vier en een half uur ononderbroken arbeid verrichten.
Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen.
De Koning kan bijzondere regelingen ten aanzien van de voorgeschreven rust treffen, zonder de duur ervan te verminderen. Hij kan niettemin, met instemming van het bevoegde paritair comité, de rusttijd van een uur tot een half uur verminderen, wanneer zulks om technische redenen noodzakelijk is, inzonderheid wanneer ploegenarbeid wordt verricht.
```

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 26bis.<KBN 07-12-1983, art. 6> (§ 1. De overschrijdingen bedoeld in de artikelen 22, 1° en 2°, 23, 24, 25, en 26, § 1, 3°, en § 2, zijn enkel toegelaten op voorwaarde dat gedurende een periode van een trimester, gemiddeld niet langer dan 40 uren per week wordt gewerkt.
Die bepaling is eveneens van toepassing op de overschrijdingen begaan in strijd met de bepalingen van deze wet of van andere wetsbepalingen.
De referteperiode van een trimester kan worden verlengd tot ten hoogste een jaar :
- door de Koning;
- door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- of bij ontstentenis, door het arbeidsreglement (....) <W 1996-07-26/32, art. 38, 015; Inwerkingtreding : onbepaald >
(Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4.) <W 1998-12-04/31, art. 5, 1°, 019; Inwerkingtreding : 27-12-1998>
In geval van toepassing van de door artikel 20bis bepaalde afwijking, is de periode bedoeld in het eerste lid, voor de toepassing van de artikelen 25 en 26, dezelfde als de periode vastgesteld door de collectieve arbeidsovereenkomst of het arbeidsreglement.
Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26, § 1, 1° en 2°.
De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de rustdagen toegekend met toepassing van artikel 29, § 4, van deze wet, gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid.
[1 Achtste lid opgeheven.]1
Onder trimester in de zin van dit artikel wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen.) <W 1994-12-21/31, art. 79, 011; Inwerkingtreding : 02-01-1995>
[1 § 1bis. [2 In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren.
Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen.
[3 ...]3.]2]1
§ 2. De bij artikel 22, 3°, bedoelde overschrijdingen zijn enkel toegelaten op voorwaarde dat de inhaalrust die overeenstemt met de overschrijdingen van de bij artikel 19 vastgestelde grens van de wekelijkse arbeidsduur, toegekend worden binnen dertien weken die volgen op die overschrijdingen.
§ 2bis. [1 Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, § 1, 3°, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis.
De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is.
Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning. In het kader van deze procedures kan de Koning toelaten om af te wijken van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Bij de toepassing van deze procedures, zal bijzondere aandacht besteed worden aan de werkgelegenheid, de gezondheid en veiligheid van de werknemers en de kwaliteit van de arbeid.]1
§ 3. (In geval van toepassing van de artikelen 25 en 26, § 2, en voor zover er niet gelijktijdig gebruik wordt gemaakt van de afwijking bedoeld bij artikel 20bis, mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode, volgend op de bij § 1 bedoelde periode waarin de overschrijding is gebeurd). <W 1985-01-22/30, art. 80, 002>
```

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-46e096d631cc5f1c5a58fbb5 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 26ter. (opgeheven) <W 1996-07-26/32, art. 39, 015; Inwerkingtreding : onbepaald >
```

### labour-act-1971 p-a6e78a280b8b4f7b594cffef (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 15. De Koning kan toestaan dat de werknemers twaalf maal per jaar 's zondags tewerkgesteld worden, zonder dat evenwel meer dan vier opeenvolgende weken van dit recht mag gebruik worden gemaakt :
1° in bedrijven die gedurende slechts een gedeelte van het jaar werken of waarin gedurende zekere seizoenen van het jaar intenser wordt gewerkt;
2° in bedrijven die in openlucht worden uitgeoefend en waarin de arbeid kan worden belemmerd door ongunstig weder.
De werkgever die zondagsarbeid met toepassing van het eerste lid doet verrichten, brengt dit binnen vierentwintig uur ter kennis van de door de Koning aangewezen ambtenaar.
```

### labour-act-1971 p-56896541c7333c44d793c993 (cited by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 16. De werknemers die zondagsarbeid verrichten met toepassing van de artikelen 12, 13, 14 en 15, hebben recht op inhaalrust in de loop van de zes dagen die op de bewuste zondag volgen.
De rusttijd bedraagt een volle dag, indien de zondagsarbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd; in dit laatste geval moet de inhaalrust worden verleend vóór of na 13 uur en op die dag mag niet langer dan vijf uur arbeid worden verricht.
De Koning kan een andere regeling voor inhaalrust voorschrijven. Hij mag evenwel de in het tweede lid bepaalde duur van de inhaalrust niet wijzigen, tenzij om deze vast te stellen op de werkelijke duur van de verrichte zondagsarbeid.
```

### labour-act-1971 p-30572a674f52503287340477 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-62f2468a-2207-45d5-8e7b-074b3bae9759, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 26. <KBN225 07-12-1983,art. 5> § 1. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen door de werknemers van de onderneming overschreden worden voor het verrichten van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de arbeidsuren onontbeerlijk is om een ernstige belemmering van de normale werking van het bedrijf te voorkomen;
3° arbeid die door een onvoorziene noodzakelijkheid wordt vereist mits het voorafgaande akkoord van de vakbondsafvaardiging van de onderneming of indien men in de onmogelijkheid is om het akkoord te vragen, mits mededeling achteraf; de door de Koning aangewezen ambtenaar wordt in beide gevallen op de hoogte gebracht.
§ 2. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen worden overschreden voor de uitvoering voor rekening van een derde van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel.
§ 3. De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### fps-employment-posting-sheet-pc124-en p-0f3516436078da9655d7fa8a (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 14. The sectorial regulation of flexible working week is an alternative to the scheme organized by
Art.20bis of the labour Act of 16 March 1971.
4.4.4.2.2 Subsection 2. Additional hours
```

### fps-employment-posting-sheet-pc124-en p-8f994aea36f0b3fb7f786498 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 16. By applying the sectorial regulation of the flexible working week, the employer may adjust the
working week as referred to in Article 8, to the needs of the increasing production by a weekly duration
increase up to 5 hours.
JC 124 28
Latest modification: 13/10/2026
The week credit of additional hours referred to in paragraph 1 shall be used in the course of Monday
to Friday, extending the working hours up to 1 hour per day as compared to the daily working hours
provided for in the work rules.
```

### fps-employment-posting-sheet-pc124-en p-da3dbf7067a2ca7d7b5ae579 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 17. § 1. Compliance with the weekly duration referred to in Article 8 shall be done by granting full
paid rest days.
4.4.5 10 hours a day
4.4.5.1 Principles
```

### fps-employment-posting-sheet-pc124-en p-9f688e26c6ad8890ce8c5ea4 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 29. By applying the sectorial regulation of 10 hours per day, the employer may adjust the working
week referred to in Article 8 to the needs of production by increasing or reducing the maximum weekly
working time by 10 hours.
4.4.5.2 The additional hours.
```

### fps-employment-posting-sheet-pc124-en p-b44440f33bf8ec0b7fe32e8f (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 48. The average working week of 40 hours shall be observed over a continuous period of 12
months.
The employer determines the beginning and end of this period in his application deed, if he fails to do
so, the period is determined from 1 April to 31 March of the following year.
```

### fps-employment-posting-sheet-pc124-en p-719be04aa876464aca2df40d (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 49. The additional hours of the week credit referred to in Art.16 or Art.30 shall be paid at the
normal rate of the hourly wage of the worker concerned.
The wage for these additional hours will be paid at the moment the full rest days are granted.
4.4.7 Other work regimes
```

### fps-employment-posting-sheet-pc124-en p-aa030808effcd61b2fe65905 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 53. The weekly working hours specified in Article 8 should be spread over the 6 days of the week
according to an agreement between the employer and the Trade Union delegation in the following
cases:
• Work undergoing the influence of the tides;
• Work which, because of its special nature, is subject to interruptions of varying duration;
JC 124 29
Latest modification: 13/10/2026
• Work carried out by specialized teams for the maintenance and repair of company equipment.
In the absence of a Trade Union delegation, the spreading referred to in paragraph 1 shall be done
according to an agreement between the employer and the blue collar worker.
```

### fps-employment-posting-sheet-pc124-en p-dac06528176c6ee3041c7ed8 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 12. This Agreement does not change the free choice of the companies to apply the general regime
of the flexible working week, as organized by the provisions of art.20bis of the Labour Act of 16 March
1971.
4.4.4.2 Sectorial regulation
4.4.4.2.1 Subsection 1. Principle
```

### pc124-cao-2005-12-22-working-time p-8afbcd50ed5009305b0cc396 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
artikel 3 van de collectieve arbeidsovereenkomst de la convention collective de travail du 29
van 29 september 2005 ter uitvoering van artikel septembre 2005 portant exécution de l'article 26bis
26bis van de arbeidswet van 16 maart 1971. de la loi du 16 mars 1971 sur le travail.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Onderafdelinci 3. ToepassinQsvoorwaarden Sous-section 3. Conditions d'application du régime
```

### pc124-cao-2005-12-22-working-time p-cf2f751f43d0143cd8c7a445 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 20. Het sectoraal stelsel van de flexibele Article 20. Le régime sectoriel de la semaine de
werkweek is van toepassing in de ondernemingen travail flexible est applicable dans les entreprises
bedoeld in artikel 1, nadat de werkgever tôt de visées à l'article 1 e r , après que l'employeur ait
sectorale regeling is toegetreden volgens de pro- adhéré au régime sectoriel conformément aux
cédures en regels van hoofdstuk 6. procédures et modalités déterminées par le
chapitre 6.
```

### pc124-cao-2005-12-22-working-time p-754ec217d2a1f4ba5a2c3ba9 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 21. De toetreding tôt de sectorale regeling Article 21. L'adhésion du régime sectoriel de la
van de flexibele arbeidsweek houdt in dat de semaine de travail flexible comporte l'engagement
werkgever er zich toe verbindt de contrôle- de l'employeur de respecter les procédures de
procédures op de compensatie van het bij artikel contrôle de la compensation du crédit d'heures
16 bedoelde urenkrediet en de toekenning van het visé à l'article 16 et de l'octroi de l'avantage
bij artikel 24 bedoelde specifiek voordeel, na te spécifique visé à l'article 24.
leven.
Onderafdelinq 4. Regels voor het toezicht op de Sous-section 4. Modalités de contrôle de la
compensatie van de biikomende uren compensation des heures complémentaires
```

### pc124-cao-2005-12-22-working-time p-b0d2593af847ed46c9083ad6 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 3. De andere ondernemingen gebruiken het ad § 3. Les autres entreprises utilisent le formulaire
hoc-toetredingsformulier met het opschrift "collec- d'adhésion ad hoc intitulé "convention collective
tieve toetredingsovereenkomst" d'adhésion
```

### pc124-cao-2005-12-22-working-time p-d5ababe5f83bce3283636483 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 4. De werkgever voegt bij zijn toetredings- § 4. L'employeur joint à son formulaire d'adhésion
formulier een document dat de verschillende uur- un document comportant les différents horaires de
roosters bevat die in toepassing van de sectorale travail susceptibles d'être appliqués dans
regeling van de flexibele arbeidsweek in de onder- l'entreprise.
neming kunnen worden toegepast.
```

### pc124-cao-2005-12-22-working-time p-8c773676840b4835506e28fe (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 42. § 1. In de ondernemingen bedoeld bij Article 42. § 1 e r . Pour les entreprises visées à
```

### pc124-cao-2005-12-22-working-time p-d4115ea9d46aa56f7158a392 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 3. De bevoegdheid van het Beperkt Comité is § 3. La compétence du Comité restreint est
strikt beperkt tôt het nazicht van de conformiteit strictement limitée à la vérification de la conformité
van de toetredingsovereenkomsten en -akten met des actes et des conventions d'adhésion aux
de bepalingen van deze overeenkomst. dispositions de cette convention.
```

### pc124-cao-2005-12-22-working-time p-a69b4039acd31f4d4a276269 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 46. De Voorzitter van het Paritair comité Article 46. Le président de la Commission paritaire
brengt de werkgever binnen 8 dagen op de hoogte informe l'employeur dans les 8 jours de la décision
van de beslissing van het beperkt comité. arrêtée par le Comité restreint.
Indien binnen de in artikel 45 bedoelde termijn A défaut d'une décision dans le délai visé à l'article
geen beslissing wordt genomen, wordt de toetre- 45, la convention d'adhésion ou l'acte d'adhésion
dingsovereenkomst of -akte als goedgekeurd be- est considéré comme ayant été approuvé.
schouwd.
In geval van een gemotiveerde weigering tôt goed- En cas de refus motivé d'approbation dans le délai
keuring binnen de in artikel 45 bedoelde termijn, visé à l'article 45, la convention ou l'acte d'adhé-
kan de toetredingsovereenkomst of -akte niet wor- sion ne peuvent être considérés comme ayant été
den beschouwd als opgesteld in uitvoering van établis en exécution de cette convention.
huidige overeenkomst.
Onderafdelina 3 Uitvoehna Sous-section 3. Mise en oeuvre
```

### pc124-cao-2005-12-22-working-time p-a3dc2c4bcb7313d4faed831d (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 47 § 1. De werkgever voegt de uurroosters Article 47. § 1 e r . L'employeur joint les horaires de
bij zijn arbeidsreglement. Die toevoeging brengt, travail à son règlement de travail. Cet ajout
tijdens de toepassingsduur, van rechtswege de entraîne de plein droit modification du règlement
wijziging van het arbeidsreglement mee. de travail pendant la période d'application.
```

### pc124-cao-2005-12-22-working-time p-b329a3d546e3e5d554a6434c (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 44. Het bestaan van het Beperkt Comité, Article 44. L'existence du Comité restreint, institué
bij artikel 56 van de collectieve arbeidsovereen- au sein de la Commission paritaire de la
komst van *11 mei 1995 betreffende de bevordering construction par l'article 56 de la convention
van de tewerkstelling in 1995-1996 opgericht bin- collective de travail du 11 mai 1995 relative à la
nen het Paritair Comité voor het Bouwbedrijf, wordt promotion de l'emploi en 1995 et 1996, est
voor de geldigheidsduur van deze collectieve ar- prolongée pour la durée de validité de cette
beidsovereenkomst verlengd. Dit Comité beslist convention collective. Ce Comité se prononce sur
over de aanvragen tôt goedkeuring van de toetre- les demandes d'approbation des actes et
dingsakten en -overeenkomsten tôt de sectorale conventions d'adhésion aux régimes sectoriels.
regelingen.
CAO 22/12/2005 12 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-c9193ac3896d8796b5a6f5c2 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 45. § 1. Het Beperkt Comité spreekt zich uit Article 45. § 1 e r . Le Comité restreint se prononce
bij gemotiveerde beslissing. par décision motivée.
Deze beslissing wordt genomen bij eenparigheid Cette décision est prise, à l'unanimité des mem-
van de aanwezige leden, binnen een termijn van bres présents, dans un délai de six semaines à
zes weken vanaf de datum waarop de Voorzitter dater du jour de la réception, par le Président de la
van het Paritair comité het volledige dossier heeft Commission paritaire, du dossier complet tel que
ontvangen, zoals omschreven in paragraaf 2. défini au paragraphe 2.
Op gemotiveerd verzoek van een lid van het Be- Sur demande motivée d'un membre du Comité
perkt Comité, kan de bij lid 1 bedoelde termijn van restreint, le délai de six semaines visé à l'alinéa 1 e '
zes weken met twee weken worden verlengd. De peut être prolongé d'une période de deux semai-
Voorzitter van het Paritair comité brengt de werk- nes. Le Président de la Commission paritaire in-
gever op de hoogte van de verlenging van de ter- forme l'employeur de la prolongation du délai.
mijn.
```

### pc124-cao-2005-12-22-working-time p-13557efdf521117ee6a05f38 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2. Het dossier is volledig wanneer het aile in § 2. Le dossier est complet lorsqu'il comporte tous
deze overeenkomst vastgestelde documenten en les documents et éléments déterminés par la
elementen bevat. présente convention.
```

### pc124-cao-2005-12-22-working-time p-8f4ee4c3eddcd42a66f77c33 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 14. De sectorale regeling van de flexibele Article 14. Le régime sectoriel de la semaine de
arbeidsweek is een alternatief voor de regeling die travail flexible est une alternative au régime
door artikel 20bis van de arbeidswet van 16 maart organisé par l'article 20bis de la loi du 16 mars
1971 wordt georganiseerd. 1971 sur le travail.
```

### pc124-cao-2005-12-22-working-time p-63d3123d63bc90c984f5ded3 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 15. De toepassing van de sectorale Article 15. L'utilisation du régime sectoriel de la
regeling van de flexibele arbeidsweek impliceert semaine de travail flexible entraîne renonciation,
dat gedurende de toepassingsperiode afstand durant la période d'application, à l'application du
wordt gedaan van de toepassing van de in artikel régime général visé à l'article 12.
12 bedoelde algemene regeling.
Onderafdeling 2 Biikomende uren Sous-section 2. Les heures complémentaires
```

### pc124-cao-2005-12-22-working-time p-48b823c28ee12ee5dd86147b (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 16. Door de toepassing van de sectorale Article 16. L'application du régime sectoriel de la
regeling van de flexibele arbeidsweek mag de semaine de travail flexible permet à l'employeur
werkgever de bij artikel 8 bedoelde wekelijkse d'adapter la durée hebdomadaire de travail visée à
arbeidsduur aanpassen aan de behoeften van de l'article 8 aux besoins de la production, en
productie door deze wekelijkse duur met maximum augmentant cette durée hebdomadaire à
5 uur te verhogen concurrence d'un nombre maximum de 5 heures.
Het in lid 1 bedoelde weekkrediet aan bijkomende Le crédit hebdomadaire d'heures complémentaires
uren wordt gebruikt in de loop van maandag tôt visé à l'alinéa 1 e r est utilisé au cours des journées
vrijdag, ten beloop van maximaal 1 uur per dag ten du lundi au vendredi à raison d'une heure par jour
opzichte van de in het arbeidsreglement voorziene au maximum par rapport à la durée journalière de
dagelijkse arbeidsduur. travail inscrite dans le règlement de travail.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-491c64f5ab751b917871e70c (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 35. Het sectoraal stelsel van de 10 uren Article 35. Le régime sectoriel des 10 heures par
per dag is van toepassing in de ondernemingen jour est applicable dans les entreprises visées à
bedoeld in artikel 1, nadat de werkgever tôt de l'article 1 e r , après que l'employeur ait adhéré au
sectorale regeling is toegetreden volgens de régime sectoriel conformément aux procédures et
procédures en regels van hoofdstuk 6. modalités déterminées par le chapitre 6.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
t
Hoofdstuk 6 - Gemeenschappelijke bepa- Chapitre 6 - Dispositions communes aux
lingen voor de flexibele arbeidsregelingen régimes de travail flexibles
Afdeling 1. Beainselen Section 1. Principes
```

### pc124-cao-2005-12-22-working-time p-a20fc9ad7ae77bdaffa6e630 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 36. De arbeiders die betrokken zijn bij de Article 36. Les ouvriers concernés par l'application
toepassing van een in hoofdstuk 4, afdeling 2, of d'un régime de travail visé au chapitre 4, section 2
hoofdstuk 5 bedoelde arbeidsregeling, moeten ou chapitre 5 doivent être occupés dans le cadre
worden tewerkgesteld met een arbeidsovereen- d'un contrat de travail à durée indéterminée ou
komst voor onbepaalde tijd of een arbeidsovereen- d'un contrat de travail pour un travail nettement
komst voor een duidelijk omschreven werk. défini.
```

### pc124-cao-2005-12-22-working-time p-80a71aaa840cbd68dfb3dad1 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 37. § 1. Bij schorsing van de uitvoering van Article 37. § 1 e r . En cas de suspension de
de arbeidsovereenkomst wegens arbeidsonge- l'exécution du contrat de travail pour cause
schiktheid, is het gewaarborgd loon ten laste van d'incapacité de travail, la rémunération garantie
de werkgever gelijk aan een vijfde van het loon due à charge de l'employeur est égale à un
voor de in artikel 8 bedoelde wekelijkse arbeids- cinquième de la rémunération afférente à la durée
duur. de travail hebdomadaire visée à l'art. 8.
```

### pc124-cao-2005-12-22-working-time p-b86231c5b42aec4efa9d70cb (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2 De in §1 voorgeschreven regel, geldt onder § 2 La règle définie au § 1 e r s'applique notamment
meer voor: à:
• het loon verloren wegens de carensdag zoals • la rémunération perdue en raison du jour de
bepaald in artikel 52, §1, tweede lid van de wet carence prévu à l'article 52, § 1 e r , deuxième
van 3 juli 1978 betreffende de arbeidsovereen- alinéa, de la loi du 3 juillet 1978 relative aux
komsten; contrats de travail;
• het loon verschuldigd voor een afwezigheids- • la rémunération due pour un jour d'absence
dag bedoeld bij artikel 30 van voornoemde wet visé à l'article 30 de la loi du 3 juillet 1978
van 3 juli 1978 (kort verzuim); précitée (petits chômages);
• het loon verschuldigd voor een feestdag over- • la rémunération due pour un jour férié en
eenkomstig artikel 14 van de wet van 4 januari application de l'article 14 de la loi du 4 janvier
1974 betreffende de feestdagen. 1974 relative aux jours fériés.
```

### pc124-cao-2005-12-22-working-time p-914ef690f303c9b0135d8c17 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 38. Tijdens de toepassing van een in Article 38. Pendant la durée d'application d'un
hoofdstuk 4, afdeling 2, of hoofdstuk 5 bedoelde régime de travail visé au chapitre 4, section 2 ou
arbeidsregeling, moet de in artikel 1 bedoelde on- au chapitre 5, l'entreprise visée à l'article 1 e r
dememing zich ertoe verbinden het tewerkstel- s'engage à maintenir le niveau de l'emploi dans
lingspeil in de onderneming te behouden geduren- l'entreprise durant la période d'application.
de de toepassingsperiode.
Afdelina 2 Toetredinqsprocedure Section 2. Procédure d'adhésion
Onderafdelinq 1. ToetredinQsmodaliteiten Sous-section 1. Modalités d'adhésion
```

### pc124-cao-2005-12-22-working-time p-27762598926a4a6086a1fe8e (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 39. De toetreding gebeurt voor een période Article 39. L'adhésion s'opère pour une durée
die minimum 1 en maximum 2 toepassingsperio- comportant au minimum une période d'application
den bevat. Onder toepassingsperiode van de rege- et au maximum deux périodes d'application Par
ling, verstaat men de bij artikel 48 bedoelde onon- période d'application du régime, on entend la
derbroken période van 12 maanden. période ininterrompue de 12 mois visée à l'article
48.
CAO 22/12/2005 10 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-e5361f062f926b56d3ab0dac (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2. De arbeiders worden voorafgaandelijk, via § 2. Les ouvriers sont préalablement informés, par
aanplakking in de gebouwen van de onderneming la voie d'affichage dans les locaux de l'entreprise
of op de bouwplaatsen, ingelicht over het ou sur les chantiers, de l'horaire hebdomadaire de
wekelijkse uurrooster dat voortvloeit uit het gebruik travail résultant de l'utilisation du crédit visé à
van het bij artikel 16 of 30 bedoelde krediet. l'article 16 ou à l'article 30.
CAO 22/12/2005 13 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Afdeling 3. Naleving van de gemiddelde Section 3. Respect de la durée moyenne de travail
arbeidsduur
```

### pc124-cao-2005-12-22-working-time p-ac96c6fd42bc4b2bc5562810 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 48. De gemiddelde wekelijkse arbeidsduur Article 48. La durée hebdomadaire moyenne de
van 40 uur moet worden nageleefd over een travail de 40 heures doit être respectée sur une
ononderbroken période van 12 maanden. période ininterrompue de 12 mois.
De werkgever bepaalt begin en einde van deze L'employeur détermine le début et la fin de cette
période in zijn toepassingsakte; indien hij dit période dans son acte d'application; à défaut, la
nalaat, wordt de période vastgesteld van 1 april tôt période est fixée du 1 e r avril au 31 mars de l'année
31 maart van het volgende jaar. suivante.
```

### pc124-cao-2005-12-22-working-time p-ff4fab2d9dc9040a3b4f4f8e (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 17. § 1. De naleving van de bij artikel 8 Article 17. § 1 e r . Le respect de la durée
bedoelde wekelijkse duur gebeurt door de hebdomadaire fixée à l'article 8 s'opère par l'octroi
toekenning van volledige betaalde rustdagen. de jours complets de repos rémunérés.
```

### pc124-cao-2005-12-22-working-time p-7926c6e52eb96b8d735a488d (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2. De compensatie gebeurt door één inhaalrust- § 2. La compensation s'opère à raison d'un jour de
dag per 8 bijkomende uren die werden gepres- repos par tranche de 8 heures complémentaires
teerd. Zij moet aan de betrokken arbeiders worden prestées. Elle doit être octroyée aux ouvriers
toegekend tijdens de ononderbroken période van concernés durant la période ininterrompue de 12
12 maanden, bedoeld in artikel 48, zodra: mois visée à l'article 48 dès que survient:
• één of meerdere dagen slecht weer voor- • une ou plusieurs journées d'intempéries qui, à
komen die, indien er geen rustdagen waren défaut de repos, auraient justifié la mise en
geweest, de tijdelijke werkloosheid van deze chômage temporaire de ces ouvriers;
arbeiders zouden gerechtvaardigd hebben;
• zich een période van gebrek aan werk om • une période de manque de travail pour causes
economische redenen aandient die, indien er économiques qui, à défaut de repos, aurait
geen rustdagen waren geweest, de tijdelijke justifié la mise en chômage temporaire de ces
werkloosheid van deze arbeiders zou ouvriers.
gerechtvaardigd hebben.
```

### pc124-cao-2005-12-22-working-time p-b699af3c3138ed6b484961c7 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 3. De rust mag slechts op andere ogenblikken § 3. Le repos ne peut être octroyé à d'autres
dan bedoeld in paragraaf 2 worden toegekend moments que ceux visés au paragraphe 2 que
wanneer: dans les cas où:
• de interne limiet van 65 uren, bedoeld in artikel • la limite interne de 65 heures visée à l'article
26bis van de arbeidswet van 16 maart 1971, 26bis de la loi du 16 mars 1971 sur le travail
werd bereikt; est atteinte;
• de dagen of périodes die in paragraaf 2 wor- • les journées ou périodes déterminées par le
den bepaald, onvoldoende zijn om het saldo paragraphe 2 sont insuffisantes pour résorber
van bijkomende uren weg te werken vôôr het le solde d'heures complémentaires avant la fin
einde van de ononderbroken période van 12 de la période ininterrompue de 12 mois visée à
maanden, bedoeld in artikel 48. l'article 48.
```

### pc124-cao-2005-12-22-working-time p-e6c928bee848122efab82903 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 18. De bij artikel 17 bedoelde inhaalrust Article 18. Le repos compensatoire visé à l'article
moet samenvallen met een dag waarop de 17 doit coïncider avec un jour durant lequel
arbeider normaal zou hebben gewerkt indien deze l'ouvrier aurait normalement travaillé si cet ouvrier
arbeider geen inhaalrust overeenkomstig de n'avait pas bénéficié du repos compensatoire
bepalingen van dit artikel 17 had genoten. conformément aux dispositions de cet article 17.
```

### pc124-cao-2005-12-22-working-time p-f9067ba0ac580f4270931905 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 19. De bepaling van artikel 17, § 3 doet Article 19. La disposition de l'article 17, § 3 ne
geen afbreuk aan de toepassing van de regel van porte pas préjudice à l'application de la limite
de interne grens van 130 uren, vastgesteld bij interne des 130 heures déterminée par l'article 3
```

### fps-employment-posting-sheet-pc124-en p-3f38561865cc3f8c9e2292f7 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 36. The blue collar workers involved in the application of labour legislation referred to in Chapter
IV, Section 2, or Chapter V, shall be employed with a permanent employment contract or an
employment contract for a specific project.
4.4.6.2 Compliance with the average working hours
```

### pc124-cao-2005-12-22-working-time p-c32737637b3f1b2b4519b300 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 49. De bijkomende uren van het bij artikel Article 49. Les heures complémentaires du crédit
16 of bij artikel 30 bedoelde weekkrediet worden hebdomadaire visé aux articles 16 ou 30 sont
betaald aan het normale tarief van het uurloon van rémunérées au taux normal du salaire horaire de
de betrokken arbeider. l'ouvrier concerné.
Het loon voor deze bijkomende uren wordt betaald La rémunération de ces heures complémentaires
op het ogenblik dat de in artikel 17 of 32, § 2 en 3 est payée au moment de l'octroi des jours com-
bedoelde volledige rustdagen worden toegekend. plets de repos visés aux articles 17 ou 32, § 2 et 3.
```

### pc124-cao-2005-12-22-working-time p-5c90e93e41e1fa77bf18743b (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 50. Indien de inhaalrust niet kan worden Article 50. Lorsque le repos compensatoire ne
toegekend vôôr het einde van de arbeids- peut être octroyé avant la fin du contrat de travail,
overeenkomst moet het loon voor de bijkomende la rémunération des heures complémentaires doit
uren worden betaald, uiterlijk op de eerste être payée au plus tard au premier jour de paie qui
betaaldag die volgt op de datum waarop de suit la date à laquelle le contrat de travail a pris fin.
arbeidsovereenkomst eindigt.
Afdeling 4. Loondocumenten Section 4. Documents de paie
```

### pc124-cao-2005-12-22-working-time p-e5d66ea11cd43200b45c0dd7 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 51. Bij elke definitieve betaling van het Article 51. Lors de chaque règlement définitif de la
maandloon: rémunération du mois, l'employeur:
• vermeldt de werkgever in de afrekening voor • mentionne dans le décompte remis à l'ouvrier
de arbeider het aantal bijkomende uren waar- le nombre d'heures complémentaires pour
voor de betaling is uitgesteld overeenkomstig lequel la rémunération est différée
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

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

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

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

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b705527a45529e9b8f0c366d (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7b8f1f72cfec6d4f68f80c (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du
arbeidstijdorganisatie. temps de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-87feb53f60354fd0b4c92e82 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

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

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-cfa653571ac8d1b9138c018e (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-cao-2005-12-22-working-time p-15d624a7b82bc7bb327799d3 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 40. § 1. De werkgever die tôt de sectorale Article 40. § 1 e r . L'employeur qui adhère au
regeling toetreedt gebruikt, afhankelijk van het régime sectoriel utilise, selon le cas, le formulaire
geval, het toetredingsformulier met als opschrift d'adhésion intitulé "acte d'adhésion" ou
"toetredingsakte" of "collectieve toetredings- "convention collective d'adhésion", dont les
overeenkomst" waarvan de modellen bij deze modèles sont joints en annexe à la présente
overeenkomst zijn gevoegd. convention.
```

### pc124-cao-2005-12-22-working-time p-f434cf5c2271793cda31e142 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 4. De bepalingen van deze collectieve Article 4. Les dispositions de cette convention
overeenkomst doen geen afbreuk aan de beschik- collective ne portent pas préjudice au temps de
baarheidstijd zoals vastgesteld door het koninklijk disponibilité tel que défini par l'arrêté royal du 10
besluit van 10 augustus 2005. août 2005.
```

### pc124-cao-2005-12-22-working-time p-4cbccd595557cf3aa1728443 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 5. De bepalingen van deze overeenkomst Article 5. Les dispositions de cette convention
zijn van toepassing op de in artikel 1 bedoelde s'appliquent aux travailleurs visés à l'article 1 e r qui
werknemers die voltijds zijn tewerkgesteld. sont occupés dans un régime de travail à temps
plein.
```

### pc124-cao-2005-12-22-working-time p-fae96c201b46df57eaa899fc (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 6. Mits naleving van de toepasselijke pro- Article 6. Dans le respect des procédures
cédures kan de werkgever de productietijd, de applicables, l'employeur peut adapter le temps de
werktijd en de in de onderneming toegepaste uur- production, la durée du travail et les horaires de
regelingen aanpassen aan de schommelingen in travail appliqués dans l'entreprise en fonction des
de activiteit van de onderneming. variations dans l'activité de l'entreprise.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-901c244c7e09e0ba09998904 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2. Artikel 12 van deze collectieve arbeidsovereenkomst treedt in werking op hetzelfde ogenblik als de collectieve arbeidsovereenkomst over de procedureregels en de bijzondere voorwaarden voor de tewerkstelling op zaterdag van studenten die bouwonderwijs volgen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-d5e1d28f638854e61cbfb27a (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 3. De collectieve arbeidsovereenkomst van 29 september 2005 tot uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971 (geregistreerd onder het nr. 77062/CO/124) wordt opgeheven op de datum waarop deze collectieve arbeidsovereenkomst van kracht wordt.
Gezien om te worden gevoegd bij het koninklijk besluit van 10 april 2015.
De Minister van Werk,
K. PEETERS
Bijlage 1 aan de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf
Paritair Comité voor het bouwbedrijf
Toetredingsakte van . . . . . (1) van de onderneming . . . . .
Deze behoorlijk ingevulde, gedateerde en ondertekende toetredingsakte moet in tweevoud (origineel en door de werkgever eensluidend verklaarde kopie) worden verzonden, ter goedkeuring, naar het Beperkt Comité van het Paritair Comité voor het bouwbedrijf, ter attentie van
De voorzitter van het Paritair Comité voor het bouwbedrijf
Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf
Koningsstraat 132 bus 1
1000 BRUSSEL
1. Identificatie van de werkgever
Naam en voornaam of handelsnaam : . . . . .
. . . . .
Woonplaats of maatschappelijke zetel : Straat . . . . .
. . . . . . . . . . n° . . . . .
Postcode : . . . . . Gemeente : . . . . . . . . . .
Telefoon : . . . . .
Identiteit van de werkgever(2) : . . . . .
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-28031d8c22c31a45f70a32f1 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Functie : . . . . .
Inschrijvingsnummer bij de R.S.Z. : . . . . .
Aantal bij de R.S.Z. aangegeven werknemers (arbeiders en bedienden) (op 30 juni van het jaar voorafgaand aan het jaar van toetreding : . . . . .
2. Tenuitvoerlegging van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 (verhoging van de interne grens)
In uitvoering van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 wordt de interne grens verhoogd van 91 uur tot maximaal 143 uur op jaarbasis.
3. Tenuitvoerlegging van artikel 26bis, § 2bis van de arbeidswet van 16 maart 1971 (verhoging van het quotum overuren)
In uitvoering van artikel 26bis, § 2bis van de arbeidswet van 16 maart 1971 wordt de interne grens verhoogd van 91 uur tot 143 uur op voorwaarde dat de overuren gebaseerd zijn op artikel 25 (buitengewone vermeerdering van werk) of op artikel 26, § 1, 30 (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de arbeidswet van 16 maart 1971.
Het aantal overuren op basis van artikel 25 (buitengewone vermeerdering van werk) of van artikel 26, § 1, 30 (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de arbeidswet van 16 maart 1971 dat de arbeider mag kiezen om niet te recupereren bij toepassing van artikel 26bis, § 2bis, van dezelfde wet, wordt op maximaal 143 uur per jaar gebracht.
4. Geldigheidsduur van de toetredingsakte(3)
Deze toetredingsakte is geldig
O( voor onbepaalde duur. De akte kan worden opgezegd per aangetekend van één jaar, zoals bepaald door artikel 6 van de collectieve arbeidsovereenkomst van 12 juni 2014, naar de werkgever wordt verzonden.
O( voor een bepaalde duur van 2 jaar. De akte wordt stilzwijgend verlengd, behoudens verzet per aangetekend schrijven dat ten laatste 6 maanden vóór het einde van elke referentieperiode van één jaar, zoals bepaald door artikel 6 van de collectieve arbeidsovereenkomst van 12 juni 2014, naar de werkgever wordt verzonden.
O( voor een duur beperkt tot 2 jaar zonder stilzwijgende verlenging. In dit geval is een nieuwe toetredingsakte vereist om artikel 26bis van de wet van 16 maart 1971 opnieuw te doen uitvoeren binnen de onderneming.
Deze akte wordt opgemaakt onder voorbehoud van zijn goedkeuring door het beperkt comité van het Paritair Comité voor het bouwbedrijf. De akte treedt in werking op
5. Verklaringen van de werkgever
Ondergetekende bevestigt dat er geen vakbondsdelegatie is in de onderneming en dat de procedure van raadpleging van de arbeiders van de onderneming werd toegepast overeenkomstig de bepalingen van artikel 7 van de collectieve arbeidsovereenkomst van 12 juni 2014.
Ondergetekende verbindt zich ertoe om de toetredingsakte, goedgekeurd door het Beperkt Comité van het Paritair Comité voor het bouwbedrijf, bij het arbeidsreglement te voegen.
6. Bijlagen
Ondergetekende voegt hierbij het register van opmerkingen dat ter beschikking van de arbeiders werd gesteld tijdens de raadplegingsprocedure die werd georganiseerd bij toepassing van artikel 8 van de collectieve arbeidsovereenkomst van 12 juni 2014.
Ik verklaar op mijn erewoord dat deze verklaring oprecht en volledig is.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-78c6857f57648896d8929002 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 13. In het 2de lid van artikel 4 van de collectieve arbeidsovereenkomst van 27 november 2008 worden de termen "koninklijk besluit van 12 augustus 2008" vervangen door "koninklijk besluit van 12 juli 2009". Deze wijziging treedt in werking op de datum waarop het koninklijk besluit van 12 juli 2009 van kracht wordt.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-7608da496ba98b97c7b804da (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 14. § 1. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 januari 2014. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

