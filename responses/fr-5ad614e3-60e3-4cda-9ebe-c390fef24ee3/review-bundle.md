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
  "seconds": 16.5,
  "detail": "run by the remote factory executor at 71e5f056b40392de4f93623ea5f0a3a1b2c00dbc"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.1,
  "detail": "run by the remote factory executor at 71e5f056b40392de4f93623ea5f0a3a1b2c00dbc"
 }
]
```

## lk-6ceff5ed-2137-4126-a87a-ece2d342a23f

- inputSha256: `6bade2e9db13a4a15b1b60e267dafef82e37cb2a2dc663186208caf83506f86e`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-1239c96f970cc886ab040ce7 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-575aaf4277002fbabb4d47c7 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-1dc573ce51b71ec29ed9e547 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-88193af7aefeb47a68f4c0d8 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-005e7a01954ee91d154b0028 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-cdbf8898f370633049a6a5f7 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-b75e7fefba4b6b17fe10bf37 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-97783544200de0c7451cd269 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-e30bc7d353ac0c5c8c47970d (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-c1401d4044114cd1543b979d (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-41733b30e5c20a4b6b4e1de6 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-959439758e86bbbca794651b (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-3cc37f2952f12d6d2b3a73a2 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-7e72fceb7ccf284087bf1937 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-392d59bfce48ec35df9dbe03 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-b922d172c2962a9d4457bac2 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-5c92ce64cef171a2218f6d86 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-9749a58b754ce73a6f3aaa39 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-87e2dd8f98c214a041c34b22 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-00c87efe94cce066d7d86daf (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-6db9c6b5ae3836e0926f7c10 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-f10391c172b243652dedd857 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-6338035900330658213df422 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-d0eba18ae3ff0f073948c471 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-29201f2b12cd9975d529ee4f (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-b9d64b0f4581d5906ce4d5b8 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-64f96c328452505fd58f69a2 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-6d0e606b3cfe7f234ee518b7 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-ed8679f4b90e192ed02150e1 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-e1c912297a0209db010d0f21 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-0cae5599ca4090f82e80d280 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-197bb3f6cd0b9fa0383cb3a4 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-95eaf73d4cfb1e1a98ce9dcb (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-c3631077d49c41d3b74941e1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6ceff5ed-2137-4126-a87a-ece2d342a23f","kind":"deadline","title":"Brussels Planning Code arts. 178 §§ 1, 2 and 4 and 178/1 (as amended with effect from 1 September 2019): subject to the mixed-project procedure of art. 176/1, the delegated official must notify the decision granting or refusing an urban planning permit by registered letter to the applicant and the municipality at the same time, within 75 days of sending the art. 176 acknowledgement of a complete file (or of the expiry of the period for sending it) where no special publicity measures are required, 160 days where they are and 450 days where an impact study is required (with adjustments for applicants bound by public procurement rules and for studies longer than six months); the period may be extended by thirty days around the summer holidays, it is extended by the days of delay when the fire service sends its opinion late (art. 177 § 3), and it is extended by sixty days when the Royal Commission for Monuments and Sites or Brussels Mobility orders an additional study; without notification in time the permit is deemed refused, except that from 20 August 2026 an application concerning only solar installations of 100 kW or less (art. 197/19 § 1, 1°) is deemed granted as applied for when the solar capacity does not exceed the existing grid-connection capacity (art. 197/22)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-575aaf4277002fbabb4d47c7","quote":"De beslissing van de gemachtigde ambtenaar tot verlening of weigering van de vergunning wordt gelijktijdig aan de aanvrager en aan de gemeente bij een ter post aangetekende brief ter kennis gebracht."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-575aaf4277002fbabb4d47c7","quote":"Onder voorbehoud van de in artikel 176/1 bedoelde procedures betreffende de gemengde projecten, geschiedt deze]2 kennisgeving [2 ...]2 binnen volgende termijnen te rekenen vanaf de datum [1 de verzending van]1 van het ontvangstbewijs [2 voorzien in artikel 176, derde lid, of bij ontstentenis vanaf het verstrijken van de termijn voor verzending die is voorzien in deze bepaling]2 :"},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-575aaf4277002fbabb4d47c7","quote":"vijfenzeventig dagen indien de aanvraag de speciale regelen van openbaarmaking bedoeld [2 in artikel 188/7]2 niet vereist;\n2° [2 honderdzestig]2 dagen indien de aanvraag dergelijke regelen vereist [2 ;]2\n[2 3° vierhonderdvijftig dagen indien de aanvraag moet worden onderworpen aan een effectenstudie."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-575aaf4277002fbabb4d47c7","quote":"a) de aanvrager onderworpen is aan de verplichting om de regelgeving op de overheidsopdrachten te respecteren om de opdrachthouder te kiezen; deze termijn wordt gerekend vanaf de datum waarop het begeleidingscomité of de Regering de keuze van de opdrachthouder goedkeurt of, indien de Regering geen uitspraak doet binnen de in artikel 175/6 gestelde termijn, vanaf de vervaldag van deze termijn;"},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-575aaf4277002fbabb4d47c7","quote":"b) het begeleidingscomité of de Regering vanwege uitzonderlijke omstandigheden een realisatieduur van de studie vaststelt van meer dan zes maanden, wordt de onder dit streepje bedoelde termijn verlengd met evenveel dagen of maanden als het begeleidingscomité of de Regering heeft toegestaan als bijkomende termijn voor de studie."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-575aaf4277002fbabb4d47c7","quote":"De gemachtigde ambtenaar kan beslissen om deze termijn van dertig dagen te verlengen, mits kennisgeving van deze beslissing aan de aanvrager binnen de overeenkomstig het eerste lid berekende termijn :\n1° wanneer deze termijn verstrijkt tijdens de zomervakantie;\n2° wanneer volgens de bepalingen van het Wetboek de speciale regelen van openbaarmaking moeten worden uitgesteld vanwege de zomervakantie."},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-575aaf4277002fbabb4d47c7","quote":"Wanneer de Koninklijke Commissie voor Monumenten en Landschappen [2 of Brussel Mobiliteit]2 heeft besloten om [2 de in artikel 177, § 3, tweede lid bedoelde bijkomende studie]2 te laten uitvoeren, worden de termijnen bedoeld [2 in § 2]2 verlengd met zestig dagen."},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-1dc573ce51b71ec29ed9e547","quote":"Bij ontstentenis van de kennisgeving van de beslissing van de gemachtigde ambtenaar binnen de in artikel 178 gestelde termijnen, wordt de vergunning geacht geweigerd te zijn."},{"id":"e9","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-cdbf8898f370633049a6a5f7","quote":"De in artikel 178 voorziene termijn wordt opgeschort vanaf de datum van verzending van de aangetekende brief."},{"id":"e10","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e30bc7d353ac0c5c8c47970d","quote":"De termijn waarbinnen de vergunnende overheid haar beslissing moet meedelen overeenkomstig artikel 156, 178, 178/2 of 188/3, wordt opgeschort vanaf de verzending, door de overheid aan de aanvrager, van het verzoek om de vergunningsaanvraag te wjzigen."},{"id":"e11","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-959439758e86bbbca794651b","quote":"In afwijking van artikel 178, § 2, eerste lid, wordt de beslissing van de gemachtigde ambtenaar tot het verlenen of weigeren van de vergunning betekend binnen de volgende termijnen, te rekenen vanaf de verzending van het ontvangstbewijs van volledig dossier :"},{"id":"e12","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-959439758e86bbbca794651b","quote":"Artikel 178/1 is niet van toepassing"},{"id":"e13","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-392d59bfce48ec35df9dbe03","quote":"op aanvragen voor stedenbouwkundige vergunningen ingediend tussen de datum van inwerkingtreding van de ordonnantie van 28 januari 2021 tot wijziging van hoofdstuk IIIbis van Titel IV van het Brussels Wetboek van Ruimtelijke Ordening en 30 juni 2025 betreffende handelingen en werken bedoeld om de opvangcapaciteit van een schoolvoorziening"},{"id":"e14","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-9749a58b754ce73a6f3aaa39","quote":"betekent de gemachtigde ambtenaar zijn beslissing tot het verlenen of weigeren van de vergunning binnen een termijn van dertig dagen na de verzending van het in artikel 176, derde lid, bedoelde ontvangstbewijs"},{"id":"e15","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-575aaf4277002fbabb4d47c7","quote":"(2)<ORD 2017-11-30/19, art. 156, 025; Inwerkingtreding : 01-09-2019>"},{"id":"e16","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-392d59bfce48ec35df9dbe03","quote":"betreffende handelingen en werken bedoeld om een vloeroppervlakte sociale woningen te creëren die overeenkomt met minstens 25 % van de totale vloer oppervlakte van de aanvraag."},{"id":"e17","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-392d59bfce48ec35df9dbe03","quote":"(1)<ORD 2021-01-28/26, art. 2, 028; Inwerkingtreding : 13-05-2021>"},{"id":"e18","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-6db9c6b5ae3836e0926f7c10","quote":"Het onderzoek van de vergunningsaanvraag en de termijnen voorzien in artikelen 156, 178 en 178/2, worden opgeheven vanaf de kennisgeving van het ontvangstbewijs van het volledige dossier van een voorstel of aanvraag tot bescherming die volledig of gedeeltelijk het door de aanvraag beoogde onroerend goed betreft, tot de kennisgeving van de beslissing van de Regering om al dan niet de in artikelen 222, 223 en 227 beoogde beschermingsprocedure te starten."},{"id":"e19","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-6db9c6b5ae3836e0926f7c10","quote":"Een kopie van deze kennisgevingen wordt door de met de in dit hoofdstuk bedoelde vergunningsaanvraag belaste overheid naar de aanvrager verzonden. De bovengenoemde opheffing eindigt ook in de veronderstelling en op het moment dat de procedure met betrekking tot een voorstel of aanvraag tot bescherming van rechtswege nietig is met toepassing van artikel 222"},{"id":"e20","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-6db9c6b5ae3836e0926f7c10","quote":"Het onderzoek van de vergunningsaanvraag en de in artikelen 156, 178 en 178/2 gestelde termijnen kunnen worden opgeschort, op verzoek van de aanvrager of op initiatief van de bevoegde overheid, wanneer voor het onderzoek van de vergunningsaanvraag rekening moet worden gehouden met een afzonderlijke bestuurshandeling.\nDe opschorting gaat in op de datum waarop de bevoegde overheid ze aanvaardt of ertoe beslist en neemt een einde op de datum waarop de afzonderlijke bestuurshandeling definitief is goedgekeurd."},{"id":"e21","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-6db9c6b5ae3836e0926f7c10","quote":"(1)<ORD 2017-11-30/19, art. 170, 025; Inwerkingtreding : 01-09-2019>"},{"id":"e22","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-9749a58b754ce73a6f3aaa39","quote":"De artikelen 177/1, 178, § 2, tweede lid, en 191 zijn niet van toepassing tijdens de behandeling van de aanvraag."},{"id":"e23","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-87e2dd8f98c214a041c34b22","quote":"Specifiek voor aanvragen die worden bedoeld in artikel 197/19, § 1, 1°, wordt de vergunning, in afwijking van artikel 178/1, geacht te zijn verleend, in overeenstemming met de ingediende aanvraag, bij gebrek aan betekening van de beslissing van de gemachtigde ambtenaar binnen de in artikel 197/21 bedoelde termijn, op voorwaarde dat de capaciteit van de voorziening voor zonne-energie de bestaande capaciteit van de aansluiting op het distributienet niet overschrijdt. In het laatste geval blijft artikel 178/1 van toepassing."},{"id":"e24","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-87e2dd8f98c214a041c34b22","quote":"(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>"},{"id":"e25","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-9749a58b754ce73a6f3aaa39","quote":"(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>"},{"id":"e26","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-29201f2b12cd9975d529ee4f","quote":"wordt de procedure, wanneer het advies niet wordt verzonden binnen de toepasselijke termijn, voortgezet en wordt de termijn waarbinnen de vergunnende overheid zich moet uitspreken over de aanvraag, verlengd met het aantal dagen vertraging die de Dienst voor Brandbestrijding en Dringende Medische Hulp heeft opgelopen bij het verzenden van zijn advies"},{"id":"e27","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-64f96c328452505fd58f69a2","quote":"In het geval van een goed bedoeld in artikel 123/2, § 1, 3°, zijn de bepalingen van hoofdstuk IIIter slechts van toepassing voor zover zij betrekking hebben op de aanvragen bedoeld in 1°."},{"id":"e28","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-ed8679f4b90e192ed02150e1","quote":"3° wanneer zij, in haar totaliteit of voor een gedeelte, betrekking heeft op een goed dat, in zijn totaliteit of voor een gedeelte, ingeschreven is op de bewaarlijst of beschermd is of waarvan de procedure tot inschrijving of bescherming lopend is, of de handelingen en werken al dan niet betrekking hebben op de delen van het goed die staan ingeschreven op de bewaarlijst of beschermd zijn, of die het voorwerp uitmaken van een procedure tot inschrijving of bescherming."},{"id":"e29","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-197bb3f6cd0b9fa0383cb3a4","quote":"[1 De termijn voor de aflevering van de vergunning wordt opgeschort vanaf de datum waarop de aanvrager zijn voornemen om zijn aanvraag te wijzigen ter kennis brengt tot de datum van indiening van de wijzigingen.]1"},{"id":"e30","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-197bb3f6cd0b9fa0383cb3a4","quote":"§ 1. In het geval bedoeld in artikel [1 175/11, 2°]1, maakt de aanvrager, in het gevraagde aantal exemplaren, de wijzigingen in de aanvraag van attest of vergunning binnen de zes maanden na de in artikel [1 175/10]1 bedoelde kennisgeving van de sluiting van de effectenstudie over"},{"id":"e31","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-0cae5599ca4090f82e80d280","quote":"2° hetzij om ze te wijzigen zodat het project verenigbaar is met de besluiten van de effectenstudie."},{"id":"e32","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-197bb3f6cd0b9fa0383cb3a4","quote":"(1)<Ingevoegd bij ORD 2017-11-30/19, art. 121, 025; Inwerkingtreding : 01-09-2019>"},{"id":"e33","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-cdbf8898f370633049a6a5f7","quote":"In dat geval vervalt de in § 2 bedoelde schorsing en gaat, in afwijking van artikel 178, de termijn waarin de gemachtigde ambtenaar zijn beslissing openbaar moet maken, pas in vanaf de verzending van het ontvangstbewijs zoals bedoeld in § 4, eerste lid."},{"id":"e34","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e30bc7d353ac0c5c8c47970d","quote":"In dat geval, vervalt de in § 1, tweede lid bedoelde opschorting en begint, in afwijking van artikelen 156 en 178, 178/2, de termijn waarbinnen het college van burgemeester en schepenen of de gemachtigde ambtenaar zijn beslissing openbaar moet maken, pas te lopen vanaf de verzending van het ontvangstbewijs zoals bedoeld in § 3."}],"actor":{"text":"Delegated official (gemachtigde ambtenaar) deciding as permitting authority on an urban planning permit application; the applicant relies on the period.","evidenceIds":["e1"]},"action":{"text":"Notify the decision granting or refusing the permit by registered letter to the applicant and the municipality simultaneously, within the applicable period counted from the sending of the art. 176 acknowledgement of a complete file or, failing it, from the expiry of the period for sending it.","evidenceIds":["e1","e2"]},"conditions":[{"text":"75 days where the application needs no special publicity measures (art. 188/7); 160 days where it does; 450 days where it must undergo an impact study.","evidenceIds":["e3"]},{"text":"For an impact study: where the applicant must apply public procurement rules to choose the study author, the period runs from the approval of that choice by the steering committee or the Government (or from expiry of the art. 175/6 period); where the steering committee or Government sets a study duration of more than six months for exceptional circumstances, the period is extended by the same additional time.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"The delegated official may extend the period by thirty days, by a decision notified to the applicant within the period, when the period expires during the summer holidays or when the special publicity measures must be postponed because of them.","evidenceIds":["e6"]},{"text":"The periods are extended by sixty days when the Royal Commission for Monuments and Sites or Brussels Mobility has decided to have the additional study of art. 177 § 3, second paragraph, carried out.","evidenceIds":["e7"]},{"text":"Where the Fire and Emergency Medical Assistance Service (SIAMU/DBDMH) does not send its opinion within the applicable period, the procedure continues and the period within which the permitting authority must decide is extended by the number of days of delay of that service (art. 177 § 3, second paragraph, a)). That service must in principle be consulted on every application (record lk-c1b779b8-8bc2-41a0-859b-4d054b46736c), so the extension can also move the date of the deemed refusal.","evidenceIds":["e26"]},{"text":"The period is suspended from the sending of the applicant's registered letter announcing an amendment of the application (art. 177/1 § 2; see record lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef) and from the sending of the authority's request to amend it (art. 191 § 1; see record lk-b2c970c1-7804-4d19-a7c2-2bb7b87ce335). Where the amendment is more than minor and the examination acts have to be done again, the suspension lapses and the period for the decision starts only from the sending of the acknowledgement of the complete amended file (arts. 177/1 § 6 and 191 § 5).","evidenceIds":["e9","e10","e33","e34"]},{"text":"For an application with an impact study: when, after the study is closed, the applicant gives notice that the application will be amended to make the project compatible with the conclusions of the study (art. 175/11, 2°), the period for issuing the permit is suspended from that notice until the amendments are filed (art. 175/12 § 1, third paragraph, in force since 1 September 2019). The amendments must be filed within six months of the notification that the study is closed.","evidenceIds":["e29","e30","e31","e32"]},{"text":"Mixed projects needing both an urban planning permit and an environmental permit for a class 1A or 1B installation follow the art. 176/1 procedure (record lk-bab03e64-b5f4-4431-b2f2-97666a04b421).","evidenceIds":["e2"]},{"text":"Transitional chapter IIIbis: applications filed between the entry into force of the ordinance of 28 January 2021 (13 May 2021 per the Justel note) and 30 June 2025 for works creating or enlarging school capacity, or creating social housing of at least 25 % of the floor area, have periods of 50, 80 or 95 days (art. 197/13 § 1), and art. 178/1 does not apply to them (art. 197/13 § 2).","evidenceIds":["e11","e12","e13","e16","e17"]},{"text":"Chapter IIIter applications (solar and heat-pump installations only, from 20 August 2026) have periods of 30 or 90 days under art. 197/21 (record lk-ec53492b-3e83-4a90-ab4c-c4ff77db4858); arts. 177/1, 178 § 2, second paragraph, and 191 do not apply while such an application is examined (art. 197/21, third paragraph), so the suspensions for amendments listed above do not run for them. For property that is wholly or partly on the safeguard list or protected, or for which a listing or protection procedure is under way (art. 123/2 § 1, 3°), chapter IIIter covers only the applications concerning exclusively solar installations of 100 kW or less; heat-pump and combined applications for such property keep the ordinary art. 178 periods.","evidenceIds":["e14","e22","e25","e27","e28"]},{"text":"Art. 197/22 (in force since 20 August 2026): for applications concerning exclusively solar installations of 100 kW or less (art. 197/19 § 1, 1°), in derogation from art. 178/1 the permit is deemed granted as applied for if the delegated official does not notify the decision within the art. 197/21 period, provided the capacity of the solar installation does not exceed the existing capacity of the connection to the distribution grid; if it does, art. 178/1 (deemed refusal) remains applicable. The rule is stated in record lk-975381cf-f9db-4694-bbc7-f704285ed112.","evidenceIds":["e23","e24"]},{"text":"Art. 194/1 § 1 (in force since 1 September 2019): the examination of the application and the periods of arts. 156, 178 and 178/2 are suspended ('opgeheven') from the notification of the acknowledgement of a complete file of a protection proposal or request concerning all or part of the property targeted by the application until the notification of the Government's decision whether to start the protection procedure under arts. 222, 223 and 227, or until that procedure becomes void by operation of law under art. 222 § 5; the authority handling the permit sends the applicant a copy of these notifications. A deemed refusal under art. 178/1 counts only once the suspended period has run.","evidenceIds":["e18","e19","e21"]},{"text":"Art. 194/1 § 2: the examination and the periods of arts. 156, 178 and 178/2 may be suspended at the applicant's request or on the competent authority's initiative where the examination must take account of a separate administrative act; the suspension starts on the date the authority accepts or decides it and ends on the date the separate act is definitively approved.","evidenceIds":["e20","e21"]}],"timing":[{"text":"Default: without notification of the decision within the art. 178 periods, the permit is deemed refused (art. 178/1), except for the art. 197/22 deemed grant for solar-only applications within the existing grid-connection capacity and the chapter IIIbis applications to which art. 178/1 does not apply (see the exceptions); the periods are subject to the extensions and suspensions listed in the exceptions, including the delay of the fire service (art. 177 § 3), an amendment after an impact study (art. 175/12 § 1) and art. 194/1, so the deemed refusal counts only from the end of the extended or suspended period.","evidenceIds":["e8","e12","e23","e26","e29"]},{"text":"Version in force since 1 September 2019 (ORD 2017-11-30/19, art. 156), per the Justel note.","evidenceIds":["e15"]}],"quantities":[{"text":"75, 160 or 450 days; 30-day summer extension; 60-day extension for an additional study; extension by the days of delay of the fire service.","evidenceIds":["e3","e6","e7","e26"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, fresh official copy brussels-planning-code-cobat-2004-recopy-2026-12, SHA-256 bb50f23a…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","Where the delegated official decides after an automatic referral from the college (art. 156/1), art. 178/2 applies instead (45 days; record lk-f05a9841-9a3f-4582-b02b-e2929113c545). The Government decree setting the start and end dates of the summer holidays (art. 12/1) is not archived; those dates stay unknown.","Periods are counted under art. 12/1 (from the day after the triggering act; an expiry date on a Saturday, Sunday or public holiday moves to the next working day). The applicant's appeal against a deemed refusal runs thirty days from the expiry of the period (art. 188/1; record lk-986928f9-feed-44e9-9c1b-71a9707d4d34).","Art. 194/1: the Dutch text says the periods are 'opgeheven' in § 1 and 'opgeschort' in § 2; § 1 is read as a suspension because it ends on the Government's decision. The equally authentic French text is not archived. The suspension of appeal periods before the Government (§ 1, second paragraph) is outside this record, and the article does not define which separate administrative acts qualify under § 2.","Split on 16 December 2026 from the compound record lk-12d6d195-b602-4d5e-a6df-fd68db546352; this record states the delegated official's decision periods under art. 178 with the art. 178/1 deemed refusal; the college's periods are in record lk-f05a9841-9a3f-4582-b02b-e2929113c545. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","legalValidity":{"verifiedOn":"2026-12-16","entryIntoForce":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e15"],"note":"Entry into force of the current wording of art. 178 § 2 (ORD 2017-11-30/19, art. 156), per the Justel note."}},"relationships":[{"type":"SPLIT_FROM","target":"lk-12d6d195-b602-4d5e-a6df-fd68db546352","evidenceIds":["e2"],"note":"Atomic successor: art. 178 §§ 1, 2 and 4 (delegated official) with the art. 178/1 deemed refusal."}]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000111

- inputSha256: `85b6f608ad50f93a3bb56c8ecace994816ff00759243c1e3724775c566122093`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-a693cadb98dce66e578bebec (context), flemish-vlarebo-2007/p-b980c61055345a82d1d2f1a3 (cited), flemish-vlarebo-2007/p-53228315dbd0623d232b9063 (context), flemish-vlarebo-2007/p-2bce739d5710eaf5a8053cb7 (context), flemish-vlarebo-2007/p-a039d9ba1058e8421fee64fa (cited), flemish-vlarebo-2007/p-f7173ed1d6489edd21ff4997 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), flemish-soil-decree-2006/p-b87cdec89e56e0a08bd82462 (context), flemish-soil-decree-2006/p-1a4a912de91de26c4547b4e0 (cited), flemish-soil-decree-2006/p-2f68074c5652d1ca3cea9755 (context), flemish-soil-decree-2006/p-4fdadd023277946bea214c77 (context), flemish-soil-decree-2006/p-d02055c93e3680c213b808b5 (cited), flemish-soil-decree-2006/p-e033ae280449003aa490cc21 (cited), flemish-soil-decree-2006/p-00f837685556155237967b0f (context), flemish-soil-decree-2006/p-588b4b5b6e80eff19d825e68 (context), flemish-soil-decree-2006/p-409966f54ae2115b642d6c8b (cited), flemish-soil-decree-2006/p-1bf364c815944e0491f4cc2e (context), ovam-vlarem-i-annex1-2015-05-31/p-4966a958eee4a00e58a0adf7 (context), ovam-vlarem-i-annex1-2015-05-31/p-4c0298685057ec030ad75702 (cited), ovam-vlarem-i-annex1-2015-05-31/p-71d240da14eceee4bc5c2df5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000111","kind":"threshold","title":"VLAREBO Annex I, rubric 20.3.2 a): installations that produce or convert asbestos products, with industrial activities using asbestos, begun before 1 June 2015, are soil investigation category A up to and including 200 kW and category B above 200 kW","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b980c61055345a82d1d2f1a3","versionId":"1540441","versionStart":"2016-02-01","quote":"20.3.2. Inrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)\na) industriële activiteiten waarbij asbest wordt gebruikt, met een geïnstalleerde totale drijfkracht van:\n1° tot en met 200 kW A\n2° meer dan 200 kW B"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-a039d9ba1058e8421fee64fa","versionId":"1356683","versionStart":"2019-04-01","quote":"20.3.2.\nInrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)\na)\nindustriële activiteiten waarbij asbest wordt gebruikt, met een geïnstalleerde totale drijfkracht van:\n1°\ntot en met 200 kW\nA\n2°\nmeer dan 200 kW\nB"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :\n1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;\n2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;\n5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de tien jaar."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e13","sourceId":"flemish-soil-decree-2006","passageId":"p-1a4a912de91de26c4547b4e0","versionId":"1083008","versionStart":"2008-06-01","quote":"Een oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of de gemandateerde voor de overdracht van een risico-grond."},{"id":"e14","sourceId":"flemish-soil-decree-2006","passageId":"p-d02055c93e3680c213b808b5","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"§ 1. Binnen een termijn van negentig dagen na de sluiting van een risico-inrichting wordt een oriënterend bodemonderzoek uitgevoerd op de grond waar de inrichting gevestigd is of was."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-e033ae280449003aa490cc21","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek wordt op initiatief en op kosten van de exploitant uitgevoerd."},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-409966f54ae2115b642d6c8b","versionId":"1248661","versionStart":"2015-01-01","quote":"§ 1. Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond. De curator neemt het initiatief tot het uitvoeren van het oriënterend bodemonderzoek binnen een termijn van zestig dagen na zijn vaststelling dat de gefailleerde eigenaar is van een risicogrond."},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-4c0298685057ec030ad75702","quote":"20.3.2. Inrichtingen voor productie en\nomzetting van asbestproducten\n(zie ook rubriek 30.6)\na) industriële activiteiten waarbij\nasbest wordt gebruikt, met\neen geïnstalleerde totale\ndrijfkracht van:"}],"actor":{"text":"The operator of a risk installation for the production and conversion of asbestos products, for industrial activities in which asbestos is used (Annex I, heading of rubric 20.3.2 and point a).","evidenceIds":["e1","e2","e11","e12"]},"action":{"text":"Must have an exploratory soil investigation carried out at its own cost, first at the time set by its category and then periodically: every twenty years in category A and every ten years in category B. The operator must also have one carried out when the installation closes.","evidenceIds":["e1","e2","e7","e8","e11","e12","e15"]},"conditions":[{"text":"Operation of the installation began before 1 June 2015. Only then does the list in Annex I apply (art. 21, first paragraph, 1°).","evidenceIds":["e3","e6"]},{"text":"If operation began after 31 May 2015, column 8 of the classification list of art. 5.2.1, § 1, of the decree of 5 April 1995 applies instead (art. 21, first paragraph, 2°). This record says nothing about those installations.","evidenceIds":["e4"]},{"text":"The rubric number is only indicative; a later change of the VLAREM I list does not affect the duties (Annex I, footnote 1).","evidenceIds":["e9"]}],"exceptions":[{"text":"These are not risk installations (art. 21, second paragraph): installations closed before 11 February 1946; temporary installations and activities; mobile or movable installations and activities; the use of waste for a functional hardened surface on top of existing soil, if the waste is clearly distinguishable from the soil; and installations for soil remediation works whose certificate of conformity counts as a notification or environmental permit.","evidenceIds":["e5"]},{"text":"The explanations, remarks and exceptions of the matching rubric in the VLAREM I list of 31 May 2015 also apply (Annex I, footnote 4). In the unofficial consolidation of that date, rubric 20.3.2 has no exception for point a); its heading only refers to rubric 30.6.","evidenceIds":["e10","e17"]}],"timing":[{"text":"Category A: every twenty years. First periodic investigation (art. 62): before 31 December 2013 if operation began before 29 October 1995; before 31 December 2017 if it began between that date and the entry into force of VLAREBO; if it began later, within twelve years of the start, or within twenty years if the land had an exploratory soil investigation in the ten years before the start.","evidenceIds":["e7","e12"]},{"text":"Category B: every ten years. First periodic investigation (art. 61): before 31 December 2011 if operation began before 29 October 1995; before 31 December 2015 if it began between that date and the entry into force of VLAREBO; if it began later, within six years of the start, or within ten years if the land had an exploratory soil investigation in the ten years before the start.","evidenceIds":["e8","e11"]},{"text":"At closure: within ninety days of the closure, on the initiative and at the cost of the operator (Soil Decree, art. 122, §§ 1 and 2).","evidenceIds":["e7","e8","e14","e15"]},{"text":"At transfer of the risk land: on the initiative and at the cost of the transferor or the person mandated for the transfer, not of the operator as such (Soil Decree, art. 29).","evidenceIds":["e7","e8","e13"]},{"text":"At bankruptcy of a trader or company that owns the risk land: on the initiative of the trustee in bankruptcy, who acts within sixty days of establishing that the bankrupt party owns risk land (Soil Decree, art. 123, § 1).","evidenceIds":["e7","e8","e16"]}],"quantities":[{"text":"Total installed motive power up to and including 200 kW: category A. More than 200 kW: category B.","evidenceIds":["e1","e2"]}],"limitations":["The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM). The official text of that list is not archived.","Point a) stands under the heading of rubric 20.3.2. The use of asbestos in an installation that does not produce or convert asbestos products does not fall under this row.","The rubric number follows the VLAREM I list of 31 May 2015 and is only indicative (Annex I, footnote 1). The category still counts for installations whose operation began before 1 June 2015.","The letters are soil investigation categories. They are not permit classes and do not mean that an activity with asbestos is allowed.","Rubric 30.6 (mechanical working of objects that contain asbestos) and point e) of rubric 20.3.2 (treatment and processing of asbestos) are separate rows and are not stated here.","The general rules at the front of the VLAREM I list of 31 May 2015 add together the capacities of several activities of the same rubric in one establishment or place, and treat research, development and the testing of new products and processes as not classified under a rubric marked X or Y. Footnote 4 of Annex I takes over only the remarks in the description of the rubrics, so whether these general rules also count for the soil investigation category is UNKNOWN.","Art. 31 of the Soil Decree gives a separate duty to the owner of risk land on which such an installation was operated from before 29 October 1995 and for which no exploratory soil investigation is recorded. Its final dates were 31 December 2021 for category B and 31 December 2023 for category A. That duty and its exemptions are not stated here.","The exemptions and further steps in the Soil Decree for transfer, closure and bankruptcy, the cases in which VLAREBO asks for no new investigation at a transfer (art. 64, § 1), and the definitions of temporary and mobile installations in the decree of 5 April 1995, are not restated here.","The official publications of the acts behind the Codex versions are not archived.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","Change on 25 December 2026: The record now states the start condition and exclusions of art. 21, the meaning of categories A and B, the investigation schedule and the operator as the person bound.","Change on 25 December 2026: The title and the person bound now include the heading of rubric 20.3.2, and the record states who acts at closure, transfer and bankruptcy.","Change on 25 December 2026: The record now states what rubric 20.3.2 of the VLAREM I list of 31 May 2015 contains, and names art. 64, § 1, of VLAREBO."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e3"],"note":"Start of the archived Codex Vlaanderen version of art. 21, the latest version start among the quoted passages whose wording concerns this rule. An earlier version may have applied before this date. The quoted version of art. 62 starts on 6 December 2026, but compared with the archived earlier version (from 23 February 2017) only its words on the other classification list changed; the words on Annex I and the periods are the same."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked. A later version of art. 122 of the Soil Decree is archived without a start date; its §§ 1 and 2 have the same words."},"verifiedOn":"2026-12-25"}}
```

## lk-a3b802ef-1f73-4246-a2e8-dea784f72702

- inputSha256: `1b1fa2fb71d9901527178096f10eb6f9c3de553533782be68efcd25addf01b52`
- dependencyDigests: `{}`
- passages: brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-470e225771e99474dc5ffa15 (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-6c8fe7553485afb497c37a37 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-2ab4bbef3a0bc34d9536efa4 (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1d1b5280e369e0b2e0b13704 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1bf95df9c7645498b0f1d041 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-61e0b2fe9401e92b4d4c3984 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-38e1f34dccaab145f18c3283 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-246b6f50028dbb9fcf406175 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-3ae87e5cc3a63808568a17ee (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2e84ba9eb92ad5172f43d09f (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1b75a4eea255ee87f4f2f51e (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1df1cf17a6d90d8a1cdb4b28 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-0751ae05edb8f84ad187c0db (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-fe2aa46caee05496187bbdf7 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-e8f1d06b6d9570c3fbbf0afa (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-c6ee3ae67817e82cdcc296f0 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-6a99fa788cb4d2418dfb6fcd (context), be-2025004846-gazette-article/p-5d9347c7312f7f1af1b54b40 (context), be-2025004846-gazette-article/p-d762a05e2b1854400262cb36 (cited), be-2025004846-gazette-article/p-2d2e72f3654888c3226df1cd (cited), be-2025004846-gazette-article/p-2a56dc71ccbbe0992e2ab35e (cited), be-2025004846-gazette-article/p-6ad281109c8b0f5e9f503074 (cited), be-2025004846-gazette-article/p-1205f5616da05ab6e96af28b (cited), be-2025004846-gazette-article/p-55f5f3e5999a7dc9452e9c67 (context), be-2025004846-gazette-article/p-f7e37c92bc722c863bc8fbd7 (cited), be-2025004846-gazette-article/p-be477f84e6dfd3c3f42e51f7 (context), be-2025004846-gazette-article/p-37c0be171ae4a9fcd4a1b6c9 (cited), be-2025004846-gazette-article/p-d74425156ccc1559a29679c2 (cited), be-2025004846-gazette-article/p-ec4b87f3b5b69f56b0b19905 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-a3b802ef-1f73-4246-a2e8-dea784f72702","kind":"reference","title":"Brussels compensation for shops affected by road works (ministerial decree of 4 April 2019, art. 7): power of the Director-General to carry out the recovery of aid that must be paid back","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-6c8fe7553485afb497c37a37","quote":"1° \" le Directeur général \" : le Directeur général de Bruxelles Economie et Emploi du Service public régional de Bruxelles ;"},{"id":"e2","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1bf95df9c7645498b0f1d041","quote":"Art. 7. Pour l'exécution de la restitution des aides visées à l'article 6, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signature est accordée au Directeur général, sans limitation de montant."},{"id":"e3","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1d1b5280e369e0b2e0b13704","quote":"Art. 6. Pour la confirmation des infractions ainsi que pour la détermination des modalités de contrôle et les conditions de restitutions des aides visées par les articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3ae87e5cc3a63808568a17ee","quote":"Art. 84. § 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85."},{"id":"e5","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-61e0b2fe9401e92b4d4c3984","quote":"Art. 8. Les délégations accordées par le présent arrêté au Directeur général sont également accordées à l'agent chargé de la suppléance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'empêchement, et ce, conformément aux dispositions de l'article 7 de l'arrêté du 25 mars 1999."},{"id":"e6","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1df1cf17a6d90d8a1cdb4b28","quote":"Art. 10. Les compétences déléguées par le présent arrêté le sont également à tous les chefs hiérarchiques du Directeur général."},{"id":"e7","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-0751ae05edb8f84ad187c0db","quote":"Art. 11. Le Directeur général peut déléguer tout ou partie des compétences qui lui ont été déléguées par le présent arrêté, et ce, conformément aux dispositions de l'arrêté du 25 mars 1999.\nLa délégation a lieu par le biais d'un acte écrit que le Directeur général communique sans délai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et à la Cour des Comptes."},{"id":"e8","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1b75a4eea255ee87f4f2f51e","quote":"Art. 9. Lorsque le Directeur général utilise les compétences déléguées par le présent arrêté, il fait précéder la mention de son grade et sa signature de la formule \" Au nom du Ministre \"."},{"id":"e9","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-fe2aa46caee05496187bbdf7","quote":"Art. 12. Les compétences déléguées visées par le présent arrêté sont accordées sous réserve du droit d'évocation du Ministre ayant l'Economie dans ses attributions."},{"id":"e10","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-c6ee3ae67817e82cdcc296f0","quote":"Art. 14. Le présent arrêté entre en vigueur le 4 avril 2019."},{"id":"e11","sourceId":"be-2025004846-gazette-article","passageId":"p-d762a05e2b1854400262cb36","quote":"1° Directeur-generaal: de Directeur-generaal van Brussel Economie en Werkgelegenheid van de Gewestelijke Overheidsdienst Brussel;"},{"id":"e12","sourceId":"be-2025004846-gazette-article","passageId":"p-2d2e72f3654888c3226df1cd","quote":"Art. 3. In het kader van de artikelen 84 tot 86 van de ordonnantie van 3 mei 2018 en het besluit van 14 februari 2019 wordt delegatie van bevoegdheid en handtekening verleend aan de Directeur-generaal, voor:"},{"id":"e13","sourceId":"be-2025004846-gazette-article","passageId":"p-1205f5616da05ab6e96af28b","quote":"Art. 9. Dit besluit treedt in werking op de dag na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e14","sourceId":"be-2025004846-gazette-article","passageId":"p-f7e37c92bc722c863bc8fbd7","quote":"Inhoudstafel van 1 juli 2025"},{"id":"e15","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3ae87e5cc3a63808568a17ee","quote":"Met \" handelszaak \" wordt elke onderneming bedoeld die, op het moment van de aanvraag, minder dan tien voltijdse werknemers in dienst heeft met uitzondering van de uitzendkrachten en de studenten, en waarvan het jaarlijkse omzetcijfer of de jaarlijkse financiële balans twee miljoen euro niet overschrijdt."},{"id":"e16","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3ae87e5cc3a63808568a17ee","quote":"De handelszaken hebben als hoofdactiviteit de directe verkoop van producten of het aanbieden van diensten aan consumenten of aan kleine gebruikers, waarbij een direct en persoonlijk contact met de klanten plaatsvindt, in normale omstandigheden, binnen een gebouw."},{"id":"e17","sourceId":"be-2025004846-gazette-article","passageId":"p-37c0be171ae4a9fcd4a1b6c9","quote":"Art. 5. De bij dit besluit aan de Directeur-generaal verleende delegaties worden eveneens verleend aan de ambtenaar die met de waarneming van het ambt van de titularis is belast of die hem vervangt bij tijdelijke afwezigheid of verhindering."},{"id":"e18","sourceId":"be-2025004846-gazette-article","passageId":"p-37c0be171ae4a9fcd4a1b6c9","quote":"In geval van tijdelijke afwezigheid of verhindering plaatst de betrokken ambtenaar, boven de vermelding van zijn graad en handtekening, de formule \"voor de Directeur-generaal, afwezig\"."},{"id":"e19","sourceId":"be-2025004846-gazette-article","passageId":"p-d74425156ccc1559a29679c2","quote":"Art. 6. De bij dit besluit gedelegeerde bevoegdheden worden eveneens verleend aan alle hiërarchische meerderen van de Directeur-generaal."},{"id":"e20","sourceId":"be-2025004846-gazette-article","passageId":"p-ec4b87f3b5b69f56b0b19905","quote":"Art. 7. De Directeur-generaal is gemachtigd om de bij dit besluit aan hem verleende delegaties volledig of gedeeltelijk te delegeren aan de ambtenaren die onder zijn hiërarchisch gezag vallen.\nDe delegatie gebeurt door middel van een geschreven akte die de Directeur-generaal meedeelt aan de Minister bevoegd voor Economie en aan de Minister bevoegd voor Openbare Werken."},{"id":"e21","sourceId":"be-2025004846-gazette-article","passageId":"p-2a56dc71ccbbe0992e2ab35e","quote":"Art. 4. De Directeur-generaal die gebruik maakt van de bij dit besluit gedelegeerde bevoegdheden, plaatst boven de vermelding van zijn graad en handtekening, de formule \"Namens de Minister\"."},{"id":"e22","sourceId":"be-2025004846-gazette-article","passageId":"p-6ad281109c8b0f5e9f503074","quote":"Art. 8. De gedelegeerde bevoegdheden als bedoeld in dit besluit worden toegekend onder voorbehoud van het evocatierecht van de Minister bevoegd voor Economie en de Minister bevoegd voor Openbare Werken."},{"id":"e23","sourceId":"be-2025004846-gazette-article","passageId":"p-2d2e72f3654888c3226df1cd","quote":"4° de bevestiging van de inbreuken alsook voor de bepaling van de nadere voorwaarden voor de controle op en de terugbetaling van de steun;"},{"id":"e24","sourceId":"be-2025004846-gazette-article","passageId":"p-2d2e72f3654888c3226df1cd","quote":"5° de briefwisseling betreffende de verrichtingen bedoeld in 1° tot en met 4°."},{"id":"e25","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-61e0b2fe9401e92b4d4c3984","quote":"En cas d'absence temporaire ou d'empêchement, l'agent concerné indique au-dessus de la mention de son grade et de sa signature, la formule \" pour le Directeur général, absent \"."},{"id":"e26","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3ae87e5cc3a63808568a17ee","quote":"De overheidsbedrijven, de ondernemingen die opdrachten van algemeen belang vervullen, de ondernemingen waarvan het sociaal oogmerk geen economisch en commercieel karakter heeft en de ondernemingen waarvan de overheidsfinanciering het vastgestelde percentage door de overheid overschrijdt, zijn geen handelszaken in de zin van huidig boek."},{"id":"e27","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3ae87e5cc3a63808568a17ee","quote":"De Regering kan de sectoren vaststellen die uitgesloten zijn van een forfaitaire schadevergoeding."}],"actor":{"text":"The Director-General of Brussels Economy and Employment (Bruxelles Economie et Emploi), Brussels regional public service.","evidenceIds":["e1","e2","e11"]},"action":{"text":"Carries out the repayment of the aid and signs the related letters, without a limit on the amount.","evidenceIds":["e2"]},"conditions":[{"text":"The aid is the aid of art. 6, which also covers the conditions for repayment.","evidenceIds":["e3"]},{"text":"The aid is the flat-rate compensation that the Brussels Government can grant to small retail and service businesses in or beside a level 2 worksite on the public road (art. 84 of the ordinance of 3 May 2018). Such a business has fewer than ten full-time workers, not counting agency workers and students, and a yearly turnover or balance sheet total of at most two million euro. Its main activity is selling products or offering services directly to consumers or small users, normally in a building. Public undertakings, undertakings with tasks of general interest, undertakings whose social purpose is not economic and commercial, and undertakings with public funding above the set percentage are excluded. The Government can also exclude sectors.","evidenceIds":["e4","e15","e16","e26","e27"]},{"text":"The same powers belong to the official who acts in the post of the Director-General or who replaces the Director-General during a temporary absence or when prevented (2019 decree, art. 8; 2025 decree, art. 5), and to all hierarchical superiors of the Director-General (2019 decree, art. 10; 2025 decree, art. 6). In case of temporary absence or being prevented, the official concerned signs with words that say that the Director-General is absent: \"pour le Directeur général, absent\" (2019 decree, art. 8), \"voor de Directeur-generaal, afwezig\" (2025 decree, art. 5).","evidenceIds":["e5","e6","e17","e18","e19","e25"]},{"text":"The Director-General may pass on all or part of these powers by a written act. Under the 2025 decree (art. 7) this can be to officials under the authority of the Director-General, and the act is sent to the ministers for the economy and for public works. Under the 2019 decree (art. 11) this happens in accordance with the decree of 25 March 1999, and the act goes without delay to the ministers for the economy, for finance and budget and for the civil service, and to the Court of Audit.","evidenceIds":["e7","e20"]},{"text":"The Director-General signs in the name of the minister: \"Au nom du Ministre\" (2019 decree, art. 9), \"Namens de Minister\" (2025 decree, art. 4).","evidenceIds":["e8","e21"]},{"text":"The decree of 18 June 2025 names the power to set the further conditions for paying back the aid, and the related letters (art. 3, 4° and 5°). It does not name carrying out the recovery itself. The rules of the 2025 decree on replacement, superiors, passing on powers, signature and taking over a file therefore apply to this power only if it still exists under that decree, which is UNKNOWN.","evidenceIds":["e12","e23","e24"]}],"exceptions":[{"text":"The minister for the economy keeps the right to take over a file (2019 decree, art. 12). Under the 2025 decree the minister for public works has that right as well (art. 8).","evidenceIds":["e9","e22"]}],"timing":[{"text":"The decree of 4 April 2019 started on that day (art. 14).","evidenceIds":["e10"]},{"text":"The decree of 18 June 2025 started on 2 July 2025, the day after its publication in the Belgian Official Gazette of 1 July 2025 (art. 9).","evidenceIds":["e13","e14"]}],"limitations":["Whether the Director-General can still carry out the recovery since 2 July 2025, on the basis of the 2019 decree or of the wording of the 2025 decree, is UNKNOWN.","Art. 86, § 3, of the ordinance applies the ordinance of 8 October 2015 on withholding and recovering subsidies; that ordinance was not read.","The decree of 18 June 2025 (NUMAC 2025004846) covers the same articles of the ordinance. It does not repeal the decree of 4 April 2019 and does not mention it. Whether the 2019 decree still applies beside it is UNKNOWN. An act of the Director-General of 25 March 2025 that passes on powers for aid to businesses is not archived.","The aid goes to affected shops and similar businesses, not to the contractor that carries out the works. A contractor can only refer a shopkeeper to Brussels Economy and Employment.","Arts. 84 to 86 of the ordinance set the conditions of the aid and the control. The Brussels Government decree of 14 February 2019, with the amounts and the procedure, is not archived.","Arts. 8 and 11 of the 2019 decree apply the replacement and delegation rules of the Brussels Government decree of 25 March 1999. The preamble of the 2025 decree names a decree of 12 November 2020 on the delegation of powers. Neither is archived; they were not read, and what the later one means for the earlier one is UNKNOWN.","Of the 2019 decree only the French text is archived; of the 2025 decree only the Dutch text.","Split on 24 December 2026 from lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c; this record states only the power to carry out the recovery of the aid.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","Change on 25 December 2026: The decree of 18 June 2025 is now included, with its start date and the points where it differs from the decree of 4 April 2019."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-04","evidenceIds":["e10"],"note":"Start of the 2019 decree (art. 14), published only on 17 May 2021 (NUMAC 2021041400); its effect on third parties before that day is UNKNOWN. The 2025 decree started on 2 July 2025."},"applicationUntil":{"status":"UNKNOWN","note":"The decree of 18 June 2025 has no end date in its text and no repeal clause. Whether the 2019 decree ended when it started is UNKNOWN."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c","evidenceIds":["e2"],"note":"Atomic successor: the power to carry out the recovery of the aid."}]}
```

## lk-bbfa0f92-4dcf-410b-92bd-001784cbc984

- inputSha256: `79053cbb809c6c7937acd03e7f5e2deaf349de779fadc0a03ee24191086a2dda`
- dependencyDigests: `{"lk-d10a5c87-8c07-4a60-9b74-d1321434d7e8": "53f654149126b005cf376cd1ae330582ba035c30b3cfaa341c53a24b95026694"}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-f00488dae282b22f62f09f76 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-c6dada2869b25d7df4ba84df (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-9cf84f0e196c86d1cb10fcee (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-3e695e24fd2478a02ea3febe (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-b30b4a2b7a457310c52c1338 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-2d0658cf287a25b0f33b3d66 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-8ba0fad6d088164a6ff2e6ee (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-e2935b3554a9df53d7a722a2 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-f5d0b3e9d4f25844c48c4934 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-eec2b77c66db91a1f9068101 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-1a6ac01a69d6f69ae2216960 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-6d0ac2d0ea1e2ae21bcc8af8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bbfa0f92-4dcf-410b-92bd-001784cbc984","kind":"obligation","title":"Brussels Planning Code art. 175/7 (in force since 1 September 2019): for a project subject to an impact study (annex A projects, art. 175/2, and annex B projects for which the Government orders a study in exceptional circumstances, art. 175/21), the cost of the study is borne by the applicant, and the contract between the applicant and the consultant must respect the decisions taken by the steering committee under art. 175/5 or by the Government under art. 175/6","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-c6dada2869b25d7df4ba84df","quote":"De kosten van de effectenstudie komen ten laste van de aanvrager."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-c6dada2869b25d7df4ba84df","quote":"In de overeenkomst tussen de aanvrager en de opdrachthouder moeten de beslissingen die overeenkomstig artikel [1 175/5]1, of artikel [1 175/6]1, zijn genomen, worden nageleefd."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-b30b4a2b7a457310c52c1338","quote":"Voor de projecten vermeld in bijlage A van dit Wetboek is een effectenstudie vereist."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-c6dada2869b25d7df4ba84df","quote":"(1)<Ingevoegd bij ORD 2017-11-30/19, art. 116, 025; Inwerkingtreding : 01-09-2019>"},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e2935b3554a9df53d7a722a2","quote":"§ 1. In uitzonderlijke omstandigheden kan de overlegcommissie in een bijzonder met redenen omkleed advies, de Regering aanbevelen een effectenstudie te laten verrichten.\n[1 Onder uitzonderlijke omstandigheden moet worden begrepen elk aanzienlijk negatief effect dat een project, opgenomen in bijlage B, kan hebben op een of meer van de factoren, opgenomen in artikel 175/1, § 2,"},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e2935b3554a9df53d7a722a2","quote":"§ 2. Wanneer de Regering van mening is dat een effectenstudie dient te worden verricht, brengt ze haar beslissing ter kennis van de aanvrager [1 en van de gemachtigde ambtenaar]1 binnen dertig dagen vanaf de ontvangst van het dossier.\n[1 In dit geval wordt de procedure voortgezet overeenkomstig artikelen 175/5 en volgende.]1"},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-1a6ac01a69d6f69ae2216960","quote":"§ 2. Wanneer de aanvraag voor een stedenbouwkundig attest werd onderworpen aan een effectenbeoordeling en de vergunningsaanvraag die werd ingediend binnen de in artikel 204 ingestelde termijn overeenstemt met het afgegeven attest of er enkel van afwijkt voor aspecten die niet vallen onder het toepassingsgebied van bijlage A of B van onderhavig Wetboek, wordt de vergunningsaanvraag vrijgesteld van de formaliteiten inzake de effectenbeoordeling."},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-1a6ac01a69d6f69ae2216960","quote":"- bijlage A van onderhavig Wetboek, is de vergunningsaanvraag onderworpen aan een effectenbeoordeling overeenkomstig de artikelen 175/2 en volgende;"}],"actor":{"text":"The permit applicant whose project is subject to an impact study, including the applicant of an annex B project for which the Government orders a study.","evidenceIds":["e1","e3","e5","e6"]},"action":{"text":"Bears the cost of the impact study, and must respect, in its contract with the consultant, the decisions of the steering committee (art. 175/5) or the Government (art. 175/6).","evidenceIds":["e1","e2"]},"conditions":[{"text":"The project is subject to an impact study: a project listed in annex A of the Code (art. 175/2), or a project listed in annex B for which the Government, in exceptional circumstances and on a specially reasoned recommendation of the consultation committee, considers that a study must be made; the procedure then continues under arts. 175/5 and following (art. 175/21).","evidenceIds":["e3","e5","e6"]}],"exceptions":[{"text":"Art. 205 § 2: where the application for an urban planning certificate was already subject to an impact assessment, and the permit application, filed within the period of art. 204, matches the certificate or departs from it only on aspects outside annexes A and B, the permit application is exempt from the impact assessment formalities. If changes made after the certificate fall under annex A, the application is subject to an assessment under arts. 175/2 and following. See record lk-50472125-f40c-4fac-849b-855fe40a869f.","evidenceIds":["e7","e8"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, fresh official copy brussels-planning-code-cobat-2004-recopy-2026-12, SHA-256 bb50f23a…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","The steering committee's decision (art. 175/5) and the study's minimum contents (art. 175/8) are separate records (same split).","Split on 16 December 2026 from the compound record lk-b0124cbe-1a39-4fda-b0ef-06b14d42c9cf; this record states the applicant's cost burden and contract duty under art. 175/7. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"verifiedOn":"2026-12-16","entryIntoForce":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e4"],"note":"Inserted by ORD 2017-11-30/19, art. 116, per the Justel note."}},"relationships":[{"type":"SPLIT_FROM","target":"lk-b0124cbe-1a39-4fda-b0ef-06b14d42c9cf","evidenceIds":["e1"],"note":"Atomic successor: art. 175/7 (applicant bears the cost; contract respects the decisions)."},{"type":"DEPENDS_ON","target":"lk-d10a5c87-8c07-4a60-9b74-d1321434d7e8","evidenceIds":["e2"],"note":"The contract must respect the steering committee's decisions taken under art. 175/5."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-planning-code-cobat-2004-recopy-2026-12 p-1239c96f970cc886ab040ce7 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 177/3. [1 De behandeling van de aanvragen van verkavelingsvergunningen is onderworpen aan hierna vernoemde bijkomende formaliteiten :
1° de aanvraag is onderworpen aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7;
2° de gemeenteraad neemt kennis van het resultaat van het onderzoek en delibereert over de zaak van de wegen vooraleer de vergunnende overheid over de vergunningsaanvraag een beslissing neemt.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 173, 025; Inwerkingtreding : 01-09-2019>
Onderafdeling IV. [1 - Beslissing van de gemachtigde ambtenaar.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 155, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-575aaf4277002fbabb4d47c7 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 178.§ 1. De beslissing van de gemachtigde ambtenaar tot verlening of weigering van de vergunning wordt gelijktijdig aan de aanvrager en aan de gemeente bij een ter post aangetekende brief ter kennis gebracht.
§ 2. [2 Onder voorbehoud van de in artikel 176/1 bedoelde procedures betreffende de gemengde projecten, geschiedt deze]2 kennisgeving [2 ...]2 binnen volgende termijnen te rekenen vanaf de datum [1 de verzending van]1 van het ontvangstbewijs [2 voorzien in artikel 176, derde lid, of bij ontstentenis vanaf het verstrijken van de termijn voor verzending die is voorzien in deze bepaling]2 :
1° vijfenzeventig dagen indien de aanvraag de speciale regelen van openbaarmaking bedoeld [2 in artikel 188/7]2 niet vereist;
2° [2 honderdzestig]2 dagen indien de aanvraag dergelijke regelen vereist [2 ;]2
[2 3° vierhonderdvijftig dagen indien de aanvraag moet worden onderworpen aan een effectenstudie. Een uitzondering op dit beginsel geldt wanneer :
a) de aanvrager onderworpen is aan de verplichting om de regelgeving op de overheidsopdrachten te respecteren om de opdrachthouder te kiezen; deze termijn wordt gerekend vanaf de datum waarop het begeleidingscomité of de Regering de keuze van de opdrachthouder goedkeurt of, indien de Regering geen uitspraak doet binnen de in artikel 175/6 gestelde termijn, vanaf de vervaldag van deze termijn;
b) het begeleidingscomité of de Regering vanwege uitzonderlijke omstandigheden een realisatieduur van de studie vaststelt van meer dan zes maanden, wordt de onder dit streepje bedoelde termijn verlengd met evenveel dagen of maanden als het begeleidingscomité of de Regering heeft toegestaan als bijkomende termijn voor de studie.]2
[2 De gemachtigde ambtenaar kan beslissen om deze termijn van dertig dagen te verlengen, mits kennisgeving van deze beslissing aan de aanvrager binnen de overeenkomstig het eerste lid berekende termijn :
1° wanneer deze termijn verstrijkt tijdens de zomervakantie;
2° wanneer volgens de bepalingen van het Wetboek de speciale regelen van openbaarmaking moeten worden uitgesteld vanwege de zomervakantie.]2
[2 ...]2
§ 3. [2 ...]2
§ 4. [2 ...]2
Wanneer de Koninklijke Commissie voor Monumenten en Landschappen [2 of Brussel Mobiliteit]2 heeft besloten om [2 de in artikel 177, § 3, tweede lid bedoelde bijkomende studie]2 te laten uitvoeren, worden de termijnen bedoeld [2 in § 2]2 verlengd met zestig dagen.
§ 5. De Regering [2 kan]2 de nadere regels voor de uitvoering van dit artikel [2 vaststellen]2. (374)
----------
(1)<ORD 2009-05-14/09, art. 86, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 156, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-1dc573ce51b71ec29ed9e547 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 178/1. [1 Bij ontstentenis van de kennisgeving van de beslissing van de gemachtigde ambtenaar binnen de in artikel 178 gestelde termijnen, wordt de vergunning geacht geweigerd te zijn.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 157, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-88193af7aefeb47a68f4c0d8 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 178/2. [1 § 1. In afwijking van de artikelen 178 en 178/1 en onder voorbehoud van de volgende paragrafen, betekent de gemachtigde ambtenaar, wanneer hij automatisch conform artikel 156/1 met het dossier belast wordt, gelijktijdig aan de aanvrager en aan het college van burgemeester en schepenen zijn beslissing over de toekenning of de weigering van de vergunning binnen vijfenveertig dagen te rekenen vanaf de datum van aanhangigmaking.
Bij ontstentenis van de kennisgeving van de beslissing van de gemachtigde ambtenaar binnen deze termijn, wordt de vergunning geacht geweigerd te zijn.
§ 2. Indien de gemachtigde ambtenaar vaststelt dat het college van burgemeester en schepenen :
1° niettegenstaande dat verplicht is, de aanvraag niet ter advies voorgelegd heeft aan besturen en instanties, vraagt hij zelf deze adviezen en brengt hij het college en de aanvrager hiervan op de hoogte;
2° de aanvraag niet aan de vereiste speciale regelen van openbaarmaking onderworpen heeft, verzoekt hij het college deze maatregelen binnen de tien dagen na zijn vraag te nemen.
Indien de gemachtigde ambtenaar overgaat tot de ene en/of andere maatregel, bedoeld in het eerste lid, wordt de termijn van vijfenveertig dagen voorzien in § 1, met dertig dagen verlengd.
Aanvullend bij het tweede lid, indien de gemachtigde ambtenaar overgaat tot de maatregel, bedoeld in het eerste lid, 2°, en het onderzoek van de speciale regelen van openbaarmaking tijdens de schoolvakantie valt, wordt de termijn die in § 1 voorzien wordt, bovendien verlengd met :
- tien dagen voor de paas- of kerstvakantie;
- vijfenveertig dagen voor de zomervakantie.
§ 3. Aanvullend bij de algemene bepalingen die op alle procedures van toepassing zijn, zijn van toepassing in de procedure die in dit artikel bedoeld wordt :
1° artikel 177/1, onder voorbehoud van de verwijzingen die erin gemaakt worden naar artikel 178, die hier vervangen worden door verwijzingen naar dit artikel;
2° artikel 188.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 158, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-005e7a01954ee91d154b0028 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
(1)<ORD 2017-11-30/19, art. 153, 025; Inwerkingtreding : 01-09-2019>
(2)<ORD 2019-05-16/65, art. 24, 027; Inwerkingtreding : 01-01-2020>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-cdbf8898f370633049a6a5f7 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 177/1.[1 § 1. Voorafgaand aan de beslissing van de gemachtigde ambtenaar, kan de aanvrager zijn vergunningsaanvraag wijzigen.
Wanneer de vergunningsaanvraag echter onderworpen is aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7, mag de aanvraag niet worden gewijzigd tussen de ontvangst van het ontvangstbewijs bedoeld in artikel 176, derde lid, en het einde van de speciale maatregelen van openbaarmaking of de vervaldag van hun realisatietermijn bedoeld in artikel 188/8 of 188/9.
§ 2. De aanvrager verwittigt de gemachtigde ambtenaar bij aangetekende brief van zijn voornemen om zijn vergunningsaanvraag te wijzigen. De in artikel 178 voorziene termijn wordt opgeschort vanaf de datum van verzending van de aangetekende brief.
§ 3. Binnen een termijn van zes maanden te rekenen vanaf de kennisgeving aan de gemachtigde ambtenaar, worden de wijzigingen ingediend door de aanvrager.
Na deze termijn vervalt de vergunningsaanvraag.
§ 4 Binnen dertig dagen na ontvangst van de gewijzigde aanvraag, gaat de gemachtigde ambtenaar na of het dossier volledig is en of de gewijzigde aanvraag opnieuw moet worden onderworpen aan onderzoekshandelingen, gelet op de voorwaarden bedoeld in § 5, en stuurt hij de aanvrager bij aangetekende brief een ontvangstbewijs als het dossier volledig is. In het andere geval deelt hij hem op dezelfde wijze mee dat zijn dossier niet volledig is, met vermelding van de ontbrekende documenten of inlichtingen; de gemachtigde ambtenaar levert het ontvangstbewijs af binnen dertig dagen na de ontvangst van deze documenten of inlichtingen.
Indien de aanvrager binnen zes maanden na de kennisgeving van het feit dat het dossier onvolledig is, geen enkel van de ontbrekende documenten of inlichtingen aflevert, dan vervalt de vergunningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn de bepalingen van deze paragraaf opnieuw van toepassing.
Indien er geen ontvangstbewijs of geen kennisgeving van het onvolledige karakter van het dossier wordt afgeleverd binnen de in het eerste lid bedoelde termijnen, wordt de in § 2 bedoelde schorsing opgeheven en begint de termijn waarbinnen de gemachtigde ambtenaar zijn beslissing ter kennis moet brengen overeenkomstig artikel 178, opnieuw te lopen op de dag volgend op de vervaldag van de in dit lid bedoelde termijn.
§ 5. Wanneer de door de aanvrager aangebrachte wijzigingen geen invloed hebben op het voorwerp van het project, van bijkomstig belang zijn en bedoeld zijn tegemoet te komen aan de bezwaren die het oorspronkelijk project opriep, of wanneer ze de afwijkingen van het oorspronkelijk project bedoeld in artikel 126, § 11 uit de aanvraag willen schrappen, dan neemt de gemachtigde ambtenaar een beslissing over de gewijzigde aanvraag, zonder dat deze opnieuw moet worden onderworpen aan de reeds uitgevoerde onderzoekshandelingen.
De in § 2 bedoelde opschorting wordt opgeheven op de datum van verzending van het ontvangstbewijs van het volledige dossier bedoeld in § 4, en de termijn waarbinnen de gemachtigde ambtenaar zijn beslissing moet betekenen overeenkomstig artikel 178, gaat opnieuw in.
§ 6. Wanneer de door de aanvrager aangebrachte wijzigingen niet beantwoorden aan de in § 5 bedoelde voorwaarden, dan wordt de gewijzigde aanvraag opnieuw onderworpen aan onderzoekshandelingen die de gemachtigde ambtenaar zelf bepaalt.
In dat geval vervalt de in § 2 bedoelde schorsing en gaat, in afwijking van artikel 178, de termijn waarin de gemachtigde ambtenaar zijn beslissing openbaar moet maken, pas in vanaf de verzending van het ontvangstbewijs zoals bedoeld in § 4, eerste lid.]1
----------
(1)<ORD 2017-11-30/19, art. 154, 025; Inwerkingtreding : 01-09-2019>
Onderafdeling III [1 - Bijzondere bepalingen van de verkavelingsvergunning.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 173, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-b75e7fefba4b6b17fe10bf37 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 177/2. [1 Indien de inhoud van de aanvraag om verkavelingsvergunning strijdig is met door 's mensen toedoen gevestigde erfdienstbaarheden of met bij overeenkomst vastgestelde verplichtingen met betrekking tot het grondgebruik, wordt het bestaan hiervan in de aanvraag vermeld.
In dit geval wordt de aanvraag onderworpen aan de speciale regelen van openbaarmaking bedoeld [1 in artikel 188/7]1. De eigenaars van de goederen waarop de vermelde erfdienstbaarheden of verplichtingen betrekking hebben, worden door de aanvrager per aangetekende brief op de hoogte gesteld van de indiening van de aanvraag. Deze kennisgeving geschiedt voor de indiening van het dossier. De afgiftebewijzen van de aangetekende brieven worden bij het dossier van de aanvraag gevoegd. De bezwaren worden, schriftelijk en binnen dertig dagen na de datum van de ter post aangetekende brieven, bij het college van burgemeester en schepenen, ingediend.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 173, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-97783544200de0c7451cd269 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 190/1. [1 § 1. Voor de toepassing van dit artikel moet worden verstaan onder:
1° "wettige activiteit": de uitbating van de inrichting die geluidsoverlast veroorzaakt conform de bestemming ervan in de zin van artikel 98, § 1, 5°, a);
2° "beoogde inrichting die geluidsoverlast veroorzaakt": de discotheken, muziekhallen, feestzalen en concertzalen, waar zich clubbing-activiteiten kunnen voordoen, zoals bedoeld in de rubrieken 135A en 135B van de bijlage bij het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, en de inrichtingen waar zich clubbing-activiteiten kunnen voordoen bedoeld in de rubriek 135C van dezelfde bijlage, met uitzondering van tijdelijke inrichtingen en evenementen buiten.
Met clubbing wordt de nachtelijke praktijk bedoeld, meestal tussen 22.00 uur en 8.00 uur, van het uitgaan naar een publiek toegankelijke inrichting om zich te amuseren, collectief naar muziek te luisteren, te dansen en te interageren met andere mensen. Om clubbing mogelijk te maken, zijn een dansvloer en een muzikale programmering met versterkt geluid onontbeerlijk;
3° "straal van twintig meter": de straal van twintig meter wordt berekend tussen de perimeters van de kadastrale planpercelen van het betrokken gebouw en de beoogde inrichting die geluidsoverlast veroorzaakt;
De Regering is gemachtigd om de straal van twintig meter geval per geval op nauwkeurige en gemotiveerde wijze uit te breiden vanwege de bijzondere ligging van het betrokken gebouw en de beoogde inrichting die geluidsoverlast veroorzaakt.
§ 2. Elke aanvraag voor een stedenbouwkundige vergunning voor handelingen en werken die ertoe strekken een beoogde inrichting die geluidsoverlast veroorzaakt te bouwen of grondig te renoveren, bevat afdoende maatregelen om de geluidsoverlast die het project zou kunnen veroorzaken voor naburige wettige activiteiten binnen een straal van twintig meter errond te voorkomen of te verminderen, met inachtneming van de toepasselijke normen inzake versterkt geluid en buurtlawaai.
De normen inzake versterkt geluid zijn vastgelegd in het besluit van de Brusselse Hoofdstedelijke Regering van 26 januari 2017 tot vaststelling van de voorwaarden voor het verspreiden van versterkt geluid in voor publiek toegankelijke inrichtingen.
De normen inzake buurtlawaai zijn vastgelegd in het besluit van de Brusselse Hoofdstedelijke Regering van 21 november 2002 betreffende de strijd tegen buurtlawaai en het besluit van de Brusselse Hoofdstedelijke Regering van 21 november 2002 betreffende de strijd tegen de geluids- en trillingenhinder voortgebracht door de ingedeelde inrichtingen.
§ 3. Elke aanvraag voor een stedenbouwkundige vergunning voor een volledige of gedeeltelijke woon- en/of hotelbestemming die betrekking heeft op een project voor bouw, afbraak-wederopbouw of grondige renovatie voorziet in aangepaste en effectieve maatregelen om de geluidsoverlast van naburige wettige activiteiten van de beoogde inrichtingen die geluidsoverlast veroorzaken in een straal van twintig meter rond het project te voorkomen of te beperken, om de toekomstige bewoners ertegen te beschermen met inachtneming van de toepasselijke geluidsnormen voor buurtlawaai.
Onder "grondige renovatie" wordt verstaan een substantiële wijziging van een gebouw waarvan enkel de structuur of het geraamte behouden blijft.
§ 4. De Regering kan de handelingen en werken preciseren die binnen het toepassingsgebied van de paragrafen 2 en 3 vallen en/of de handelingen en werken bepalen die wegens hun geringe omvang of het gebrek aan relevantie van deze vereiste voor de desbetreffende handelingen en werken, niet binnen het toepassingsgebied van de paragrafen 2 en 3 vallen.]1
----------
(1)<Ingevoegd bij ORD 2026-06-18/03, art. 3, 031; Inwerkingtreding : 06-07-2026>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-e30bc7d353ac0c5c8c47970d (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 191.[1 § 1. De vergunnende overheid kan voorwaarden opleggen die wijzigingen aan de vergunningsaanvraag impliceren.
De termijn waarbinnen de vergunnende overheid haar beslissing moet meedelen overeenkomstig artikel 156, 178, 178/2 of 188/3, wordt opgeschort vanaf de verzending, door de overheid aan de aanvrager, van het verzoek om de vergunningsaanvraag te wjzigen.
§ 2. De aanvrager stelt de vergunnende overheid in kennis van de gewijzigde aanvraag, binnen de zes maanden gerekend vanaf de verzending van het in § 1, tweede lid bedoelde verzoek. Bij ontstentenis, mag de vergunnende overheid een beslissing nemen over de aanvraag in haar ongewijzigde vorm.
§ 3. Binnen de dertig dagen na ontvangst van de gewijzigde aanvraag, gaat de vergunnende overheid na of het dossier volledig is en of de gewijzigde aanvraag opnieuw moet onderworpen worden aan onderzoekshandelingen, volgens de voorwaarden bedoeld in § 4 en stuurt ze de aanvrager bij aangetekende brief een ontvangstbewijs als het dossier volledig is. In het andere geval, laat ze aan de aanvrager onder dezelfde voorwaarden weten dat zijn dossier niet volledig is, met vermelding van de ontbrekende documenten of inlichtingen; de vergunnende overheid levert het ontvangstbewijs af binnen dertig dagen vanaf de ontvangst van deze documenten of inlichtingen.
Indien de aanvrager binnen zes maanden na kennisgeving van het onvolledige karakter van het dossier, geen enkel van de ontbrekende documenten of inlichtingen meedeelt, dan vervalt de vergunningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn de bepalingen van deze paragraaf opnieuw van toepassing.
Indien het ontvangstbewijs niet is verzonden of de onvolledigheid van het dossier niet is meegedeeld binnen de in het eerste lid bedoelde termijnen, wordt de in § 1, tweede lid bedoelde opschorting opgeheven en begint de termijn waarbinnen de vergunnende overheid haar beslissing moet meedelen overeenkomstig artikel 156, 178, 178/2 of 188/3 opnieuw te lopen vanaf de dag volgend op het verstrijken van de in het eerste lid bedoelde termijn.
§ 4. Wanneer de wijzigingen geen invloed hebben op het voorwerp van het project, van bijkomstig belang zijn en bedoeld zijn om tegemoet te komen aan de bezwaren die het oorspronkelijk project opriep, of wanneer ze de afwijkingen van het oorspronkelijk project bedoeld in artikel 126 § 11 uit de aanvraag willen schrappen, dan neemt de vergunnende overheid een beslissing over de gewijzigde aanvraag, zonder dat deze opnieuw moet worden onderworpen aan de reeds uitgevoerde onderzoekshandelingen.
De in § 1, tweede lid bedoelde opschorting wordt opgeheven op de datum van verzending van het ontvangstbewijs van het volledige dossier, bedoeld in § 3, en de termijn waarbinnen de vergunnende overheid haar beslissing moet meedelen overeenkomstig artikel 156, 178, 178/2 of 188/3 begint opnieuw te lopen.
§ 5. Wanneer de wijzigingen die in het project werden aangebracht op initiatief van het college van burgemeester en schepenen of de gemachtigde ambtenaar niet voldoen aan de in § 4 bedoelde voorwaarden, dan wordt de gewijzigde aanvraag opnieuw onderworpen aan onderzoekshandelingen die de vergunnende overheid bepaalt.
In dat geval, vervalt de in § 1, tweede lid bedoelde opschorting en begint, in afwijking van artikelen 156 en 178, 178/2, de termijn waarbinnen het college van burgemeester en schepenen of de gemachtigde ambtenaar zijn beslissing openbaar moet maken, pas te lopen vanaf de verzending van het ontvangstbewijs zoals bedoeld in § 3.
§ 6. In afwijking van de voorgaande paragrafen, wanneer de Regering de aanvrager wenst te verzoeken om in de vergunningsaanvraag wijzigingen aan te brengen die niet voldoen aan de in § 4 bedoelde voorwaarden, weigert zij de vergunning en verzoekt ze de aanvrager om een nieuwe vergunningsaanvraag in te dienen bij de in eerste instantie bevoegde vergunnende overheid.]1
----------
(1)<ORD 2017-11-30/19, art. 168, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-c1401d4044114cd1543b979d (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 192.Aan de vergunning kan een planning worden gekoppeld waarin de volgorde wordt opgelegd waarin de toegelaten werken, daarin begrepen de eventuele stedenbouwkundige lasten, moeten worden uitgevoerd en de termijn waarin aan de voorwaarden van de vergunning en de stedenbouwkundige lasten moet worden voldaan.
De naleving van de planning kan worden verzekerd door financiële waarborgen. Wanneer de planning niet wordt nageleefd, zijn de financiële waarborgen verworven door de overheid die de vergunning heeft afgegeven. In dat geval zal het bedrag van deze waarborg bij voorrang worden gebruikt op de site van het prijsgegeven project, in overleg met de betrokken gemeente.
In geval van onvoorziene omstandigheden en op een met redenen omkleed verzoek van de vergunninghouder, kan de planning worden herzien door de overheid die de vergunning heeft afgegeven.
[1 Wanneer de vergunning wordt afgeleverd om een einde te maken aan één van de in artikel 300 bedoelde misdrijven, regelt deze de termijn waarbinnen de werken die nodig zijn om een einde te maken aan het misdrijf opgestart en voltooid dienen te worden.]1 (402)
----------
(1)<ORD 2014-04-03/22, art. 6, 016; Inwerkingtreding : 01-08-2014>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-41733b30e5c20a4b6b4e1de6 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197/12.
<Opgeheven bij ORD 2017-11-30/19, art. 178, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-959439758e86bbbca794651b (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197/13.[§ 1. In afwijking van artikel 178, § 2, eerste lid, wordt de beslissing van de gemachtigde ambtenaar tot het verlenen of weigeren van de vergunning betekend binnen de volgende termijnen, te rekenen vanaf de verzending van het ontvangstbewijs van volledig dossier :
1° 50 dagen indien de aanvraag geen openbaar onderzoek vereist en niet overeenkomt met een van de gevallen waarop de Regering de termijn van 60 dagen toepasbaar gemaakt heeft binnen dewelke de Dienst voor Brandweer en Dringende Medische Hulp zijn advies dient uit te brengen ;
2° 80 dagen indien de aanvraag geen openbaar onderzoek vereist, maar overeenkomt met een van de gevallen waarop de Regering de termijn van 60 dagen toepasbaar gemaakt heeft binnen dewelke de Dienst voor Brandweer en Dringende Medische Hulp zijn advies dient uit te brengen als dit advies vereist is ;
3° 95 dagen in de andere gevallen.
§ 2. Artikel 178/1 is niet van toepassing]1.
----------
(1)<ORD 2021-01-28/26, art. 10, 028; Inwerkingtreding : 13-05-2021>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-3cc37f2952f12d6d2b3a73a2 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197/14.
<Opgeheven bij ORD 2021-01-28/26, art. 11, 028; Inwerkingtreding : 13-05-2021>
Afdeling III. - [1 Beroep bij de Regering]1
----------
(1)<Ingevoegd bij ORD 2014-04-03/22, art. 22, 016; Inwerkingtreding : 01-04-2014>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-7e72fceb7ccf284087bf1937 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197.
<Opgeheven bij ORD 2017-11-30/19, art. 173, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK IIIbis. - [1 Speciale regelen voor de indiening en behandeling van [3 bepaalde aanvragen tot stedenbouwkundige vergunning en van de bijhorende beroepen]3]2]1
----------
(1)<Ingevoegd bij ORD 2014-04-03/22, art. 22, 016; Inwerkingtreding : 01-04-2014>
(2)<ORD 2017-11-30/19, art. 174, 025; Inwerkingtreding : 01-09-2019>
(3)<ORD 2021-01-28/26, art. 2, 028; Inwerkingtreding : 13-05-2021>
Afdeling I. - [1 Strekking van hoofdstuk IIIbis]1
----------
(1)<Ingevoegd bij ORD 2014-04-03/22, art. 22, 016; Inwerkingtreding : 01-04-2014>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-392d59bfce48ec35df9dbe03 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197/1.[1 De bepalingen van hoofdstuk IIIbis zijn van toepassing :
1° op aanvragen voor stedenbouwkundige vergunningen ingediend tussen de datum van inwerkingtreding van de ordonnantie van 28 januari 2021 tot wijziging van hoofdstuk IIIbis van Titel IV van het Brussels Wetboek van Ruimtelijke Ordening en 30 juni 2025 betreffende handelingen en werken bedoeld om de opvangcapaciteit van een schoolvoorziening, d.w.z. een inrichting van het kleuter-, basis- en/of middelbaar onderwijs, met inbegrip van het bijzonder onderwijs, te creëren of te vergroten ;
2° op aanvragen voor stedenbouwkundige vergunningen ingediend tussen de datum van inwerkingtreding van de ordonnantie van 28 januari 2021 tot wijziging van hoofdstuk IIIbis van Titel IV van het Brussels Wetboek van Ruimtelijke Ordening en 30 juni 2025 betreffende handelingen en werken bedoeld om een vloeroppervlakte sociale woningen te creëren die overeenkomt met minstens 25 % van de totale vloer oppervlakte van de aanvraag. De sociale woning wordt gedefinieerd in artikel 2, § 1, 20°, van de Brusselse Huisvestingscod.]1
[1 De bepalingen van hoofdstuk III van deze titel zijn van toepassing op deze vergunningsaanvragen voor wat niet uitdrukkelijk door dit hoofdstuk geregeld wordt]1
----------
(1)<ORD 2021-01-28/26, art. 2, 028; Inwerkingtreding : 13-05-2021>
Afdeling Ibis. [1 Het advies van de Bouwmeester ]1
----------
(1)<Ingevoegd bij ORD 2021-01-28/26, art. 4, 028; Inwerkingtreding : 13-05-2021>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-b922d172c2962a9d4457bac2 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197/1bis [1 In de gevallen bedoeld in artikel 11/1, wordt de termijn bedoeld in paragraaf 3 van deze bepaling, tot dertig dagen herleid ]1
----------
(1)<Ingevoegd bij ORD 2021-01-28/26, art. 4, 028; Inwerkingtreding : 13-05-2021>
Afdeling II. - [1 Indiening en behandeling van de vergunningsaanvraag]1
----------
(1)<Ingevoegd bij ORD 2014-04-03/22, art. 22, 016; Inwerkingtreding : 01-04-2014>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-5c92ce64cef171a2218f6d86 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197/20. [1 In het geval dat de aanvraag niet elektronisch wordt ingediend, geeft de aanvrager bij de indiening van de aanvraag uitdrukkelijk aan of hij ermee instemt dat elke latere communicatie over zijn aanvraag langs elektronische weg plaatsvindt overeenkomstig de ordonnantie van 13 februari 2014 betreffende de communicatie langs elektronische weg in het kader van de betrekkingen met de overheden van het Brussels Hoofdstedelijk Gewest. Wanneer de aanvrager van de vergunning die communicatiewijze heeft gekozen, wordt die communicatiewijze gebruikt voor alle communicatie, adviezen en betekeningen die door het bestuur aan de aanvrager van de vergunning worden toegezonden.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-9749a58b754ce73a6f3aaa39 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197/21. [1 Voor de in artikel 197/19, 1° tot en met 3° bedoelde aanvragen, betekent de gemachtigde ambtenaar zijn beslissing tot het verlenen of weigeren van de vergunning binnen een termijn van dertig dagen na de verzending van het in artikel 176, derde lid, bedoelde ontvangstbewijs of, bij gebreke daarvan, na het verstrijken van de in die bepaling bedoelde termijn voor verzending.
Voor de in artikel 197/19, 4° bedoelde aanvragen, betekent de gemachtigde ambtenaar zijn beslissing tot het verlenen of weigeren van de vergunning binnen een termijn van negentig dagen na de verzending van het in artikel 176, derde lid, bedoelde ontvangstbewijs of, bij gebreke daarvan, na het verstrijken van de in die bepaling bedoelde termijn voor verzending.
De artikelen 177/1, 178, § 2, tweede lid, en 191 zijn niet van toepassing tijdens de behandeling van de aanvraag.
In afwijking van de artikelen 126, § 11, 177, § 2, 207 § 3 en 237 § 1, wordt de aanvraag, voor de in artikel 197/19, 1° tot en met 3° bedoelde aanvragen, niet voorgelegd aan de besturen en adviesinstanties of, in voorkomend geval, aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-87e2dd8f98c214a041c34b22 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197/22. [1 Specifiek voor aanvragen die worden bedoeld in artikel 197/19, § 1, 1°, wordt de vergunning, in afwijking van artikel 178/1, geacht te zijn verleend, in overeenstemming met de ingediende aanvraag, bij gebrek aan betekening van de beslissing van de gemachtigde ambtenaar binnen de in artikel 197/21 bedoelde termijn, op voorwaarde dat de capaciteit van de voorziening voor zonne-energie de bestaande capaciteit van de aansluiting op het distributienet niet overschrijdt. In het laatste geval blijft artikel 178/1 van toepassing.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
HOOFDSTUK IV. - Stedenbouwkundig attest.
Afdeling I. - Begrip.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-00c87efe94cce066d7d86daf (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 194.§ 1. [2 Het college van burgemeester en schepenen, de gemachtigde ambtenaar en de Regering weigeren de vergunning wanneer de aanvraag niet conform de voorwaarden is van een besluit van de Regering tot weigering van het instellen van de beschermingsprocedure of van een besluit van de Regering tot weigering van de bescherming van een goed dat het voorwerp uitmaakt van de aanvraag.]2
[2 Het college van burgemeester en schepenen, de gemachtigde ambtenaar en de Regering]2 kunnen de vergunning weigeren met name :
1° wanneer de Regering beslist heeft het gewestelijk bestemmingsplan [2 of het richtplan van aanleg]2 te wijzigen door, indien nodig, af te wijken van de bepalingen die men beslist heeft te wijzigen en er, voor het grondgebied waarop het goed gelegen is, geen geldend bijzonder bestemmingsplan of niet-vervallen verkavelingsvergunning bestaat;
2° wanneer zij van mening zijn dat de in de vergunningsaanvraag voorziene werken van die aard zijn dat ze de goede plaatselijke ordening in het gedrang brengen, van zodra [2 de gemeenteraad]2 beslist heeft het bijzonder bestemmingsplan te wijzigen of een bijzonder bestemmingsplan op te maken met als gevolg dat de op de vergunningsaanvraag toepasselijke verkavelingsvergunning gewijzigd of vernietigd wordt.
§ 2. De op de voorgaande motieven gebaseerde weigering van vergunning vervalt :
1° [2 ...]2
2° [2 ...]2
3° in het geval bedoeld in 1° van het tweede lid van de eerste paragraaf, wanneer het nieuw plan niet in werking is getreden binnen de twee jaar vanaf de inwerkingtreding van het besluit van de Regering houdende beslissing tot wijziging ervan;
4° [2 in het geval bedoeld in het 2° van het tweede lid van de eerste paragraaf, wanneer het plan niet in werking is getreden binnen drie jaar na de beslissing van de gemeenteraad tot opmaak of wijziging van een bijzonder bestemmingsplan.]2
In dat geval is het oorspronkelijk verzoek, op aanvraag van de verzoeker, het voorwerp van een nieuwe beslissing die, in het geval van een weigering, niet meer op voormeld motief gegrond kan worden. (406)
----------
(1)<ORD 2009-05-14/09, art. 95, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 169, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-6db9c6b5ae3836e0926f7c10 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 194/1.[1 § 1. Het onderzoek van de vergunningsaanvraag en de termijnen voorzien in artikelen 156, 178 en 178/2, worden opgeheven vanaf de kennisgeving van het ontvangstbewijs van het volledige dossier van een voorstel of aanvraag tot bescherming die volledig of gedeeltelijk het door de aanvraag beoogde onroerend goed betreft, tot de kennisgeving van de beslissing van de Regering om al dan niet de in artikelen 222, 223 en 227 beoogde beschermingsprocedure te starten. Een kopie van deze kennisgevingen wordt door de met de in dit hoofdstuk bedoelde vergunningsaanvraag belaste overheid naar de aanvrager verzonden. De bovengenoemde opheffing eindigt ook in de veronderstelling en op het moment dat de procedure met betrekking tot een voorstel of aanvraag tot bescherming van rechtswege nietig is met toepassing van artikel 222, § 5.
Wanneer bij de Regering, met toepassing van afdeling III van dit hoofdstuk, reeds beroep is aangetekend op het moment waarop de ontvangst bevestigd is van het volledig dossier van een voorstel of aanvraag tot bescherming, dan worden het onderzoek van de aanvraag en de in de vernoemde afdeling III gestelde termijnen geschorst vanaf de kennisgeving van dit ontvangstbewijs tot de kennisgeving van de beslissing van de Regering om wel of niet de beschermingsprocedure te starten of tot het moment waarop de procedure van rechtswege nietig is met toepassing van artikel 222, § 5. Hetzelfde geldt wanneer de ontvangst van het volledige dossier wordt bevestigd tijdens de termijn geopend om het beroep bij de Regering aan te tekenen.
§ 2. Het onderzoek van de vergunningsaanvraag en de in artikelen 156, 178 en 178/2 gestelde termijnen kunnen worden opgeschort, op verzoek van de aanvrager of op initiatief van de bevoegde overheid, wanneer voor het onderzoek van de vergunningsaanvraag rekening moet worden gehouden met een afzonderlijke bestuurshandeling.
De opschorting gaat in op de datum waarop de bevoegde overheid ze aanvaardt of ertoe beslist en neemt een einde op de datum waarop de afzonderlijke bestuurshandeling definitief is goedgekeurd.]1
----------
(1)<ORD 2017-11-30/19, art. 170, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-f10391c172b243652dedd857 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 194/2.[1 Een mededeling die te kennen geeft dat de vergunning afgegeven is, moet op het terrein worden aangeplakt door de aanvrager, hetzij, wanneer het werken betreft, vóór de aanvang van de werken en tijdens de hele duur ervan, hetzij, in de overige gevallen, vanaf de voorbereidingen voor de handeling of handelingen en tijdens de hele uitvoering ervan.
Gedurende die tijd, moet de vergunning en het bijhorende dossier, of een door het gemeentebestuur of de gemachtigde ambtenaar gewaarmerkt afschrift van deze stukken, voortdurend ter beschikking van de in [2 artikel 301]2 aangewezen ambtenaren liggen, op de plaats waar de werken worden uitgevoerd en de handeling of handelingen worden verricht.
De houder van de vergunning moet het college van burgemeester en schepenen en de gemachtigde ambtenaar per aangetekend schrijven op de hoogte brengen van de aanvang van de toegestane werken of handelingen alsook van de in het eerste lid bedoelde aanplakking, ten minste acht dagen alvorens de werken aan te vatten.
De Regering stelt de nadere regels voor de toepassing van dit artikel vast.]1
----------
(1)<Ingevoegd bij ORD 2009-05-14/09, art. 97, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 171, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-6338035900330658213df422 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 198. Het stedebouwkundig attest is een document dat mag aangevraagd worden vóór de stedenbouwkundige vergunning of vóór de verkavelingsvergunning en dat niet tot vrijstelling van het verkrijgen van deze vergunningen leidt. (414)
Afdeling II. - Afgifteprocedure.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-d0eba18ae3ff0f073948c471 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 176/1. [1 In het geval van een gemengd project, met name een project dat op het ogenblik van zijn indiening zowel een milieuvergunning met betrekking tot de installatie van klasse 1 A of 1 B als een stedenbouwkundige vergunning vereist :
1° moeten de aanvragen om stedenbouwkundig attest of om stedenbouwkundige vergunning [1 en om milieu-attest of milieuvergunning]1 gelijktijdig [1 bij de gemachtigde ambtenaar]1 worden ingediend, hetzij in de vorm van een milieuattest en stedenbouwkundig attest, hetzij in de vorm van een milieuvergunning en een stedenbouwkundige vergunning; [1 na ontvangst van de aanvragen, stuurt de gemachtigde ambtenaar de aanvraag om een milieuattest of om een milieuvergunning door naar het Brussels Instituut voor Milieubeheer;]1
2° is het dossier van de aanvraag om stedenbouwkundig attest of om stedenbouwkundige vergunning onvolledig bij gebrek aan indiening van de overeenkomstige aanvraag om milieuattest of milieuvergunning, vereist door de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
3° [1 elk van de in artikel 177, § 2 bedoelde besturen en instanties die worden geraadpleegd in het kader van de beide aanvragen, brengt een gezamenlijk advies uit over de beide aanvragen;]1
4° de aanvragen om stedenbouwkundige vergunning of stedenbouwkundig attest [1 en milieuvergunning of milieu-attest ]1 worden gezamenlijk onderworpen aan de speciale regelen van openbaarmaking [1 zodra deze vereiste van toepassing is op minstens een van de beide aanvragen]1;
5° de aanvragen om stedenbouwkundig attest of om milieuvergunning en milieuattest of milieuvergunning maken, [1 in voorkomend geval]1, [1 het voorwerp uit [1 een advies van de Dienst voor Brandbestrijding en Dringende Medische Hulp,]1 van één effectenverslag of van één voorbereidende nota op de effectenstudie, [1 ...]1 en één effectenstudie]1;
6° de bevoegde overheden gaan, krachtens dit Wetboek en de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, [1 tegelijkertijd]1 over tot het onderzoek van de aanvragen om stedenbouwkundig attest of stedenbouwkundige vergunning en milieuattest of -vergunning; de Regering regelt de modaliteiten van deze samenwerking.
7° [1 De termijn voor de aflevering van de vergunning [1 of van het stedenbouwkundig attest]1, begint pas te lopen vanaf de datum van afgifte van het laatste ontvangstbewijs [1 van het volledige dossier]1 of de datum waarop dat ontvangstbewijs afgegeven had moeten zijn krachtens de vigerende regels van dit Wetboek of van de ordonnantie van 5 juni 1997 houdende de milieuvergunningen.]1
8° [1 ...]1
[1 9° wanneer de afleveringstermijn van de milieuvergunning wordt opgeschort in toepassing van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, wordt de afleveringstermijn van de stedenbouwkundige vergunning automatisch opgeschort gedurende dezelfde periode;
10° de aanvragen tot verlenging van de uitvoeringstermijn van de stedenbouwkundige vergunning en van de milieuvergunning, worden ingediend bij de gemachtigde ambtenaar.]1
Een afschrift van alle administratieve stukken of documenten die door [1 ...]1 de gemachtigde ambtenaar naar de aanvrager worden verstuurd, wordt tegelijkertijd door hen verzonden naar het Brusselse Instituut voor Milieubeheer dat bevoegd is om de milieuattesten en milieuvergunningen af te geven.
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 104,2°, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-29201f2b12cd9975d529ee4f (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 177.[1 § 1. Op hetzelfde moment dat het bewijs van ontvangst van het volledige dossier wordt verzonden, stuurt de gemachtigde ambtenaar een adviesaanvraag naar de besturen en de instellingen waarvan het advies vereist is met toepassing van het Wetboek of de toepassingsbesluiten ervan en hij voegt er een kopie van het aanvraagdossier bij.
§ 2. Onder voorbehoud van § 4 moeten de volgende besturen en instellingen worden geraadpleegd in de volgende hypothesen :
1° de Dienst voor Brandbestrijding en Dringende Medische Hulp in alle gevallen;
2° de Koninklijke Commissie voor Monumenten en Landschappen, indien de aanvraag betrekking heeft op handelingen en werken betreffende de beschermde delen van een goed dat op de bewaarlijst ingeschreven is of beschermd is, of waarvoor de inschrijvings- of beschermingsprocedure geopend is; dit advies is in zoverre eensluidend voor de gemachtigd ambtenaar;
3° Brussel Mobiliteit, indien de aanvraag handelingen en werken aan wegen en openbare ruimten betreft zoals bedoeld in artikel 189/1. Het advies gaat over de overeenstemming van de aanvraag met het gewestelijke en het gemeentelijke mobiliteitsplan;
4° het Brussels Instituut voor Milieubeheer, indien de aanvraag :
a) betrekking heeft op een onroerend goed dat gelegen is in een gebied waar inrichtingen gevestigd kunnen worden die een hoog risico vormen voor personen, goederen of het leefmilieu in de zin van het samenwerkingsakkoord van 16 februari 2016 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken, of nabij een dergelijke inrichting, of betrekking heeft op een dergelijke inrichting;
b) werd onderworpen aan een passende beoordeling van de effecten ervan in overeenstemming met de ordonnantie van 1 maart 2012 betreffende het natuurbehoud.
[2 c) betrekking heeft op handelingen en werken waarvoor uit het milieueffectenstudie of -rapport blijkt dat ze een invloed kunnen hebben op de ecologische en/of hydraulische kwaliteit van een onbevaarbare waterloop en/of een gewestelijke vijver in de zin van de ordonnantie van 16 mei 2019 houdende het beheer en de bescherming van onbevaarbare waterlopen en vijvers.]2
5° het college van burgemeester en schepenen. In afwijking van § 1, als de aanvraag is onderworpen aan een openbaar onderzoek, brengt het college van burgemeester en schepenen op eigen initiatief zijn advies uit na de afsluiting van dit onderzoek.
Indien de aanvraag aan een effectenstudie onderworpen werd en het project werd gewijzigd om rekening te houden met de aanbevelingen van deze studie, dan vraagt de gemachtigde ambtenaar een nieuw advies aan de besturen en de instellingen die voor de oorspronkelijke aanvraag werden geraadpleegd.
§ 3. Indien, onder voorbehoud van de veronderstellingen bedoeld in het tweede lid, het geraadpleegde bestuur of instelling niet binnen de dertig dagen na ontvangst van de adviesaanvraag zijn advies naar de gemachtigde ambtenaar heeft verzonden of, in de hypothese bedoeld in § 2, 5°, indien het college van burgemeester en schepenen niet binnen vijfenveertig dagen na afsluiting van het openbaar onderzoek zijn advies naar de gemachtigde ambtenaar heeft verzonden, dan wordt de procedure voortgezet zonder dat enig advies dat na die termijn werd uitgebracht, in aanmerking moet worden genomen.
In afwijking van het eerste lid :
a) kan de vergunning niet worden uitgereikt zonder het advies van de Dienst voor Brandbestrijding en Dringende Medische Hulp. In dit verband :
- bepaalt de Regering in welke gevallen, vanwege de graad van complexiteit van het project op het vlak van brandpreventie, de termijn waarbinnen het advies moet worden verzonden, zestig dagen bedraagt;
- wordt de procedure, wanneer het advies niet wordt verzonden binnen de toepasselijke termijn, voortgezet en wordt de termijn waarbinnen de vergunnende overheid zich moet uitspreken over de aanvraag, verlengd met het aantal dagen vertraging die de Dienst voor Brandbestrijding en Dringende Medische Hulp heeft opgelopen bij het verzenden van zijn advies;
b) kunnen de Koninklijke Commissie voor Monumenten en Landschappen en Brussel Mobiliteit, elk voor wat hen betreft, binnen de in het eerste lid bedoelde termijn beslissen om een aanvullende studie te laten uitvoeren. In dat geval wordt hun een bijkomende termijn van zestig dagen gegeven om hun advies op te sturen. Indien deze termijn niet wordt gerespecteerd, wordt de procedure voortgezet zonder dat een laattijdig uitgebracht advies nog in aanmerking moet worden genomen.
§ 4. De Regering kan, nadat ze het advies van de betrokken besturen en instellingen heeft verzameld, de lijst van handelingen en werken openbaar maken die wegens hun geringe omvang, of omdat ze niet relevant zijn voor de in beschouwing genomen handelingen en werken, volledig of gedeeltelijk vrijgesteld worden van het met toepassing van dit artikel vereiste advies.
§ 5. De Regering kan de lijst vaststellen van de handelingen en werken die zijn vrijgesteld van de in artikel 188/7 bedoelde speciale regelen van openbaarmaking vanwege hun geringe omvang of omdat het geheel of een deel van deze regelen niet relevant is voor de beschouwde handelingen en werken.]1
----------
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-b9d64b0f4581d5906ce4d5b8 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197/18. [1 Indien de aanvraag in de loop van de procedure niet langer beantwoordt aan de voorwaarden bedoeld in artikel 197/1, eerste lid, 1° of 2°, wordt zij vervallen verklaard. ]1
----------
(1)<Ingevoegd bij ORD 2021-01-28/26, art. 1, 028; Inwerkingtreding : 13-05-2021>
HOOFDSTUK IIIter. [1 Speciale regelen voor de indiening en behandeling van aanvragen tot stedenbouwkundige vergunning die uitsluitend betrekking hebben op installaties voor hernieuwbare energie.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
Afdeling I. [1 Toepassingsgebied van hoofdstuk IIIter.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-64f96c328452505fd58f69a2 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 197/19. [1 § 1. De bepalingen van hoofdstuk IIIter zijn van toepassing op aanvragen tot stedenbouwkundige vergunning:
1° die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van voorzieningen voor zonne-energie met een vermogen van 100kW of minder, inclusief voor zelfverbruikers van hernieuwbare energie en hernieuwbare energiegemeenschappen;
2° die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van niet-geothermische warmtepompen van minder dan 50MW;
3° die betrekking hebben op een combinatie van de handelingen en werken bedoeld onder 1° en 2° ;
4° die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van geothermische warmtepompen.
In het geval van een goed bedoeld in artikel 123/2, § 1, 3°, zijn de bepalingen van hoofdstuk IIIter slechts van toepassing voor zover zij betrekking hebben op de aanvragen bedoeld in 1°.
§ 2. De bepalingen van hoofdstuk III van titel IV van het Wetboek zijn van toepassing op de vergunningsaanvragen bedoeld in § 1 voor zover niet uitdrukkelijk geregeld in dit hoofdstuk.
§ 3. Onder voorzieningen voor zonne-energie worden alle voorzieningen begrepen die zonne-energie omzetten in thermische of elektrische energie, in het bijzonder voorzieningen voor thermische en fotovoltaïsche zonne-energie.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
Afdeling II. [1 Indiening en behandeling van de aanvraag.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-6d0e606b3cfe7f234ee518b7 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 123/1. [1 Behalve in de veronderstellingen waar het Wetboek deze bevoegdheid overdraagt aan een andere overheid, levert het college van burgemeester en schepenen de stedenbouwkundige vergunning af.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
Afdeling II. [1 - De gemachtigde ambtenaar.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-ed8679f4b90e192ed02150e1 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 123/2.[1 § 1. In de volgende gevallen levert de gemachtigde ambtenaar de stedenbouwkundige vergunning af :
1° wanneer zij volledig of gedeeltelijk wordt aangevraagd door een door de Regering aangewezen publiekrechtelijk rechtspersoon, op voorwaarde dat de handelingen en werken in rechtstreeks verband staan met de uitoefening van zijn opdrachten;
2° wanneer zij, in haar totaliteit of voor een gedeelte, betrekking heeft op handelingen en werken van openbaar nut, bepaald door de Regering;
3° wanneer zij, in haar totaliteit of voor een gedeelte, betrekking heeft op een goed dat, in zijn totaliteit of voor een gedeelte, ingeschreven is op de bewaarlijst of beschermd is of waarvan de procedure tot inschrijving of bescherming lopend is, of de handelingen en werken al dan niet betrekking hebben op de delen van het goed die staan ingeschreven op de bewaarlijst of beschermd zijn, of die het voorwerp uitmaken van een procedure tot inschrijving of bescherming. In deze veronderstelling wordt de vergunningsaanvraag onderzocht en is ze het voorwerp van een beslissing genomen door de gemachtigde ambtenaar voor het erfgoed, beoogd in artikel 5, lid 1;
4° wanneer zij in totaliteit of voor een gedeelte een in de inventaris opgenomen niet-uitgebate bedrijfsruimte betreft;
5° wanneer zij betrekking heeft op handelingen en werken die onderworpen zijn aan de effectenbeoordeling volgens dit Wetboek, of die deel uitmaken van een gemengd project overeenkomstig artikel 176/1[2 ;]2
[2 6° wanneer zij uitsluitend betrekking heeft op de plaatsing van voorzieningen voor zonne-energie met een vermogen van 100kW of minder of een warmtepomp, zoals bedoeld in hoofdstuk IIIter van Titel IV.]2
§ 2. De gemachtigde ambtenaar levert de verkavelingsvergunning af.
§ 3. Indien het college van burgemeester en schepenen, dat bevoegd is krachtens artikel 123/1, geen uitspraak doet binnen de aan dat college toegekende termijn, geeft de gemachtigde ambtenaar de vergunning af in uitvoering van artikel 156/1.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
(2)<BESL 2026-07-09/28, art. 2, 032; Inwerkingtreding : 20-08-2026>
Afdeling III. [1 - De Regering.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-e1c912297a0209db010d0f21 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 123/3. [1 De Regering is bevoegd om de stedenbouwkundige en de verkavelingsvergunningen af te leveren in beroep.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK III. - Indiening en behandeling van de vergunningsaanvragen en beroepen.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-0cae5599ca4090f82e80d280 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 175/11. (oud artikel 138) [1 De aanvrager wordt geacht zijn aanvraag te behouden tenzij hij, binnen vijftien dagen na de bekendmaking van de beslissing van het begeleidingscomité, of bij ontstentenis de Regering om de studie te sluiten, het [1 bestuur balast met stedenbouw]1 op de hoogte brengt van zijn beslissing :
1° hetzij om zijn aanvraag in te trekken;
2° hetzij om ze te wijzigen zodat het project verenigbaar is met de besluiten van de effectenstudie.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 120, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-197bb3f6cd0b9fa0383cb3a4 (cited by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 175/12. (oud artikel 139) [1 § 1. In het geval bedoeld in artikel [1 175/11, 2°]1, maakt de aanvrager, in het gevraagde aantal exemplaren, de wijzigingen in de aanvraag van attest of vergunning binnen de zes maanden na de in artikel [1 175/10]1 bedoelde kennisgeving van de sluiting van de effectenstudie over aan het [1 bestuur belast met stedenbouw]1.
Indien de aanvrager de wijzigingen in zijn aanvraag om [1 ...]1 vergunning niet binnen de in het eerste lid bepaalde termijn [1 vervalt de vergunningsaanvraag]1.
[1 De termijn voor de aflevering van de vergunning wordt opgeschort vanaf de datum waarop de aanvrager zijn voornemen om zijn aanvraag te wijzigen ter kennis brengt tot de datum van indiening van de wijzigingen.]1
§ 2. Binnen de vijf dagen hetzij na het verstrijken van de in artikel [1 175/11]1 bedoelde termijn van vijftien dagen, hetzij na de ontvangst van de wijzigingen die overeenkomstig artikel [1 § 1, eerste lid van van dit artikel]1 door de aanvrager zijn overgemaakt, verzoekt het [1 bestuur belast met stedenbouw]1 het college van burgemeester en schepenen van iedere gemeente waarvoor het project gevolgen inhoudt, de bijzondere regelen van openbaarmaking te treffen en, in het geval bedoeld in artikel [1 175/11]1, zendt het de door de aanvrager voorgestelde wijzigingen over. Het Bestuur bezorgt tevens aan het begeleidingscomité en aan de leden van het overlegcomité de exemplaren van de wijzigingen die hen toekomen.]1
[1 § 3. Wanneer de aanvrager aanvullende elementen bij de effectenstudie laat realiseren die betrekking hebben op het geheel of een deel van de in artikel 175/11, 2° bedoelde wijzigingen, worden deze aanvullende elementen gerealiseerd door de opdrachthouder die de effectenstudie heeft uitgevoerd en maken ze wezenlijk deel uit van de overgemaakte wijzigingen. Deze aanvullende elementen moeten niet worden voorgelegd aan het begeleidingscomité.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 121, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-95eaf73d4cfb1e1a98ce9dcb (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 175/13. (oud artikel 140) [1 Het aan het openbaar onderzoek onderworpen dossier moet bestaan uit :
1° [1 de aanvankelijke vergunningsaanvraag]1;
2° [1 het typebestek van de effectenstudie, vastgesteld door de Regering]1;
[1 2° /1 de in artikel 175/5, § 1 bedoelde beslissing van het begeleidingscomité of, in voorkomend geval, de in artikel 175/6 bedoelde beslissing van de Regering;]1
3° de effectenstudie;
4° de beslissing tot afsluiting van de effectenstudie;
5° in voorkomend geval, de beslissing van de aanvrager om de aanvraag om [1 ...]1 vergunning te bevestigen of te wijzigen of de vaststelling dat de in artikel [1 175/11]1 bedoelde termijn van vijftien dagen overschreden is;
6° [1 de in artikel [1 175/12]1 aangehaalde eventuele wijzigingen aan de aanvraag om [1 ...]1 vergunning.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 122, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-c3631077d49c41d3b74941e1 (context by lk-6ceff5ed-2137-4126-a87a-ece2d342a23f)

```text
Art. 175/10. (oud artikel 137) [1 Wanneer het begeleidingscomité van oordeel is dat de effectenstudie volledig is, moet het binnen dertig dagen na ontvangst van bedoelde studie :
1° de effectenstudie sluiten :
2° [1 de lijst vastleggen van de gemeenten van het Gewest betrokken bij de gevolgen van het project]1 en waarin het openbaar onderzoek moet plaatshebben;
3° zijn beslissing aan de aanvrager ter kennis brengen met opgave van het aantal exemplaren van het in artikel [1 175/13]1, bedoelde dossier die aan het [1 bestuur belast met stedenbouw]1 geleverd moeten worden met het oog op het openbaar onderzoek.
Indien het begeleidingscomité beslist dat de effectenstudie niet in overeenstemming is met het bestek, deelt het binnen dezelfde termijn aan de aanvrager mede welke aanvullende elementen bestudeerd moeten worden of welke wijzigingen in de studie moeten worden aangebracht en verantwoordt het zijn beslissing. In dit geval deelt het aan de aanvrager [1 de termijn mee binnen dewelke deze overgemaakt moeten worden]1.
Indien het begeleidingscomité de termijn bedoeld in het eerste en in het tweede lid niet in acht neemt, kan de aanvrager zijn dossier bij de Regering aanhangig maken. Hij kan dit eveneens wanneer de beslissing van het begeleidingscomité de effectenstudie onvolledig verklaart. De Regering treedt in de plaats van het begeleidingscomité. De Regering deelt haar beslissing mede binnen dertig dagen na de aanhangigmaking.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 119, 025; Inwerkingtreding : 01-09-2019>
```

### flemish-vlarebo-2007 p-a693cadb98dce66e578bebec (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
20.2.2. De productie van ruw ijzer of staal (primaire of secundaire smelting) met inbegrip van continugieten met een capaciteit van:
1° 500 kg tot 2,5 ton per uur O
2° meer dan 2,5 ton per uur A
20.2.3. Het smelten van ferrometalen met een productiecapaciteit per dag van:
1° 1 ton tot en met 5 ton O
2° meer dan 5 ton tot en met 20 ton O
3° meer dan 20 ton A
20.2.4. Het smelten, met inbegrip van het legeren, van non-ferrometalen, inclusief terugwinningsproducten en het gieten van non-ferrometalen met een smeltcapaciteit per dag van:
a) voor lood en cadmium:
1° 20 kg tot en met 1 ton A, I
2° meer dan 1 ton tot en met 4 ton B, I
3° meer dan 4 ton B, I
b) voor andere metalen:
2° meer dan 0,5 ton tot en met 20 ton A
3° meer dan 20 ton A
20.2.5. De productie van ruwe non-ferrometalen uit erts, concentraat of secundaire grondstoffen met metallurgische, chemische of elektrolytische procedés B, I
20.2.6. Installaties voor de productie van ruwijzer of staal (primaire of secundaire smelting), met inbegrip van continugieten, met een productiecapaciteit van 100.000 ton per jaar of meer. B, I
20.2.7. Installaties voor het smelten (met inbegrip van het legeren), het (vorm)gieten, walsen (koud- en warmwalsen), het trekken van non-ferrometalen, met uitzondering van edele metalen - inclusief terugwinningsproducten (affineren, vormgieten, enz.) - met een productiecapaciteit van 50.000 ton per jaar of meer. B, I
20.2.8. Productie van aluminium
1° productie van primair aluminium B, I
```

### flemish-vlarebo-2007 p-b980c61055345a82d1d2f1a3 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
2° productie van secundair aluminium waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt B, I
20.2.9. Productie of bewerking van ferrometalen, inclusief ferrolegeringen, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt. De bewerking bevat onder meer walserijen, herverhitters, gloeiovens, smederijen, gieterijen, coating en beitsen. B, I
20.2.10. Productie of bewerking van non-ferrometalen, met inbegrip van de productie van legeringen, raffinage, gieterijen enzovoort, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen (met inbegrip van brandstoffen die als reductoren worden ingezet) van meer dan 20 MW worden gebruikt B, I
20.3. Industrieën op het gebied van niet-metaalachtige minerale producten
20.3.1. Installaties voor de productie van cement:
1° Inrichtingen voor de productie van cement en kalk door middel van draaiovens met een geïnstalleerde totale drijfkracht:
b) 1) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
2) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
c) 1) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
2) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° Installaties voor de vervaardiging van cement met een productiecapaciteit van 150.000 ton per jaar of meer O
20.3.2. Inrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)
a) industriële activiteiten waarbij asbest wordt gebruikt, met een geïnstalleerde totale drijfkracht van:
1° tot en met 200 kW A
2° meer dan 200 kW B
b) Fabricage van asbestcement niet begrepen in sub d) hierna B
c) Productie van asbestpapier of asbestkarton niet begrepen in sub d) hierna B
d) De winning van asbest of de fabricage van asbestproducten B
e) Installaties voor de behandeling en de verwerking van asbest en asbesthoudende producten :
1° voor producten van asbestcement, met een jaarproductie van:
```

### flemish-vlarebo-2007 p-53228315dbd0623d232b9063 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
a) minder dan 10.000 ton eindproducten O
b) 10.000 ton eindproducten en meer A
2° voor remvoeringen, met een jaarproductie van:
a) minder dan 25 ton eindproducten O
b) 25 ton eindproducten en meer A
3° alsmede- voor andere toepassingsmogelijkheden van asbest- met een gebruik van:
a) minder dan 100 ton per jaar O
b) 100 ton per jaar en meer A
20.3.4. De fabricage van glas:
1° de fabricage van glas, met inbegrip van installaties voor de fabricage van glasvezels,
met een smeltcapaciteit per dag van:
a) 4 ton tot en met 20 ton O
b) meer dan 20 ton A
2° installaties voor het vervaardigen en behandelen van glas (met inbegrip van glasvezels) met een productie-capaciteit van 30.000 ton per jaar of meer. A
20.3.5. Het fabriceren van keramische producten door middel van verhitting, met name dakpannen, bakstenen, vuurvaste stenen, tegels, aardewerk of porselein met:
a) een totaal geïnstalleerde drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW als de inrichting volledig in een industriegebied ligt A
b) meer dan 100 kW tot en met 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt A
3° a) meer dan 1.000 kW als de inrichting volledig in een industriegebied ligt A
b) meer dan 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt A
```

### flemish-vlarebo-2007 p-2bce739d5710eaf5a8053cb7 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
B,I
20.3.
Industrieën op het gebied van niet-metaalachtige minerale producten
20.3.1.
Installaties voor de productie van cement:
1°
Inrichtingen voor de productie van cement en kalk door middel van draaiovens met een geïnstalleerde totale drijfkracht:
b)
1)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
2)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
c)
1)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
2)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
```

### flemish-vlarebo-2007 p-a039d9ba1058e8421fee64fa (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
O
2°
Installaties voor de vervaardiging van cement met een productiecapaciteit van 150.000 ton per jaar of meer
O
20.3.2.
Inrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)
a)
industriële activiteiten waarbij asbest wordt gebruikt, met een geïnstalleerde totale drijfkracht van:
1°
tot en met 200 kW
A
2°
meer dan 200 kW
B
b)
Fabricage van asbestcement niet begrepen in sub d) hierna
B
c)
Productie van asbestpapier of asbestkarton niet begrepen in sub d) hierna
B
```

### flemish-vlarebo-2007 p-f7173ed1d6489edd21ff4997 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
d)
De winning van asbest of de fabricage van asbestproducten
B
e)
Installaties voor de behandeling en de verwerking van asbest en asbesthoudende producten :
1°
voor producten van asbestcement, met een jaarproductie van:
a)
minder dan 10.000 ton eindproducten
O
b)
10.000 ton eindproducten en meer
A
2°
voor remvoeringen, met een jaarproductie van:
a)
minder dan 25 ton eindproducten
O
b)
25 ton eindproducten en meer
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
De lijst van risico-inrichtingen wordt vastgesteld als volgt:
1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;
2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;
3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd.
De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :
1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;
2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;
5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning.
In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld.
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1)
Omschrijving en Subrubrieken (2) (3) (4)
Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1.
Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.)
B
1.2.
Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg
A
1.3.
Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt
B
1.4.
Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer
```

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
B
1.5.
Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond
B
Rubriek 2. AFVALSTOFFEN
2.
Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1
Opslag en overslag van afvalstoffen
2.1.1.
Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden
A
2.1.2.
Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b)
meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten
A
c)
meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
```

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
B
59.16
Extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën
1°
met een jaarlijks oplosmiddelverbruik van meer dan 10 ton
A
59.17
Vervaardiging van geneesmiddelen
1°
met een jaarlijks oplosmiddelverbruik van meer dan 50 ton
B
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
60
Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers
2°
met een capaciteit van meer dan 10.000 m³
O
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m® O
Toelichting
```

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
Bijlage II
```

### flemish-vlarebo-2007 p-670f7b4066f693413d7e9a50 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
In de gemeentelijke inventaris wordt minstens de volgende informatie over een grond opgenomen en beheerd :
1° de ligging van de grond : de kadastrale gegevens van de grond of een duidelijke ruimtelijke afbakening van de grond op basis van het coördinatenstelsel dat in het Vlaamse Gewest gehanteerd wordt en dat onweerlegbaar de ligging ten opzichte van de perceelgrenzen bepaalt;
2° de inrichtingen, vermeld in artikel 22, die op de grond gevestigd zijn of waren :
a) nummer, beschrijving en categorie van de inrichting, zoals ingedeeld in de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
b) start- en einddatum van de exploitatie van de inrichting, als die informatie beschikbaar is;
3° de identiteit van de eigenaar.
```

### flemish-vlarebo-2007 p-30d19601cf2c99135f1bf068 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de tien jaar.
```

### flemish-vlarebo-2007 p-5c3e48a5bca3b385c4cebe29 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO' met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-3cd2049d10a34e66593de49b (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
29.5.8. Inrichting voor het uitstampen van metalen door middel van springstoffen O
29.5.9. Installaties voor de verwerking van ferrometalen door:
- warmwalsen;
- koudwalsen van vlakke platen;
- smeden met hamers;
- het aanbrengen van deklagen van gesmolten metaal;
met een productiecapaciteit van 100.000 ton per jaar of meer. B
29.5.10. Thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
2° Overige:
a) tot en met 0,2 MW, waarbij wel een of meer van de in 29.5.10.2.1° vermelde verwijderingsactiviteiten plaatsvinden; O
b) meer dan 0,2 MW. A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-7c728a530bf1d49eef8e78a9 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-045fe57661a60ca50b4c3485 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-soil-decree-2006 p-b87cdec89e56e0a08bd82462 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
De bepalingen van artikel 13 tot en met 15 zijn van overeenkomstige toepassing.
```

### flemish-soil-decree-2006 p-1a4a912de91de26c4547b4e0 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
Een oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of de gemandateerde voor de overdracht van een risico-grond.
```

### flemish-soil-decree-2006 p-2f68074c5652d1ca3cea9755 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
Een oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de exploitant naar aanleiding van de sluiting van een risico-inrichting.
```

### flemish-soil-decree-2006 p-4fdadd023277946bea214c77 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
De bepalingen van artikel 54 zijn van overeenkomstige toepassing.
```

### flemish-soil-decree-2006 p-d02055c93e3680c213b808b5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
§ 1. Binnen een termijn van negentig dagen na de sluiting van een risico-inrichting wordt een oriënterend bodemonderzoek uitgevoerd op de grond waar de inrichting gevestigd is of was.
```

### flemish-soil-decree-2006 p-e033ae280449003aa490cc21 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
§ 2. Het oriënterend bodemonderzoek wordt op initiatief en op kosten van de exploitant uitgevoerd.
```

### flemish-soil-decree-2006 p-00f837685556155237967b0f (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
§ 3. De exploitant meldt aan de OVAM de sluiting van de risico-inrichting binnen de termijn, vermeld in § 1. Op straffe van niet-ontvankelijkheid wordt uiterlijk op de datum van de melding aan de OVAM een verslag van het oriënterende bodemonderzoek of, in voorkomend geval, een verslag van het oriënterende en het beschrijvende bodemonderzoek bezorgd. De melding moet, op straffe van niet-ontvankelijkheid, gedaan worden met een volledig ingevuld, gedagtekend en ondertekend meldingsformulier voor sluiting.
De Vlaamse Regering kan nadere regelen vaststellen betreffende de modaliteiten van deze melding.
```

### flemish-soil-decree-2006 p-588b4b5b6e80eff19d825e68 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
...
```

### flemish-soil-decree-2006 p-409966f54ae2115b642d6c8b (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
§ 1. Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond. De curator neemt het initiatief tot het uitvoeren van het oriënterend bodemonderzoek binnen een termijn van zestig dagen na zijn vaststelling dat de gefailleerde eigenaar is van een risicogrond.
```

### flemish-soil-decree-2006 p-1bf364c815944e0491f4cc2e (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
§ 2. ...
```

### ovam-vlarem-i-annex1-2015-05-31 p-4966a958eee4a00e58a0adf7 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
volledig is gelegen in
een industriegebied
2) meer dan 100 kW tot 2 A O
en met 500 kW,
wanneer de inrichting
volledig of gedeeltelijk
is gelegen in een gebied
ander dan
industriegebied
c) 1) meer dan 1.000 kW, 1 M A P J O
wanneer de inrichting
volledig is gelegen in
een industriegebied
2) meer dan 500 kW, 1 M A P J O
wanneer de inrichting
volledig of gedeeltelijk
is gelegen in een gebied
ander dan
industriegebied
2° Installaties voor de 1 M A P J O
```

### ovam-vlarem-i-annex1-2015-05-31 p-4c0298685057ec030ad75702 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
vervaardiging van cement met
een productiecapaciteit van
150.000 ton per jaar of meer
20.3.2. Inrichtingen voor productie en
omzetting van asbestproducten
(zie ook rubriek 30.6)
a) industriële activiteiten waarbij
asbest wordt gebruikt, met
een geïnstalleerde totale
drijfkracht van:
1° tot en met 200 kW 2 A
2° meer dan 200 kW 1 G,M A P J B
b) Fabricage van asbestcement 2 G B
niet begrepen in sub d) hierna
c) Productie van asbestpapier of 2 G B
asbestkarton niet begrepen in
sub d) hierna
d) De winning van asbest of de 1 G,M,X A P J, R B
fabricage van asbestproducten
e) Installaties voor de
```

### ovam-vlarem-i-annex1-2015-05-31 p-71d240da14eceee4bc5c2df5 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
behandeling en de verwerking
van asbest en
asbesthoudende producten :
1° voor producten van
asbestcement, met een
jaarproductie van:
a) minder dan 10.000 ton 2 A,G O
eindproducten
b) 10.000 ton 1 G,M A P J A
eindproducten en meer
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 93/199
2° voor remvoeringen, met
een jaarproductie van:
a) minder dan 25 ton 2 A,G O
eindproducten
b) 25 ton eindproducten 1 G,M A P J A
en meer
3° alsmede- voor andere
toepassingsmogelijkheden
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-470e225771e99474dc5ffa15 (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Article 1er. Le présent arrêté s'applique à Bruxelles Economie et Emploi du Service public régional de Bruxelles, chargé de l'exécution des compétences relatives à l'économie, visée par l'article 6, § 1er, VI, tels que modifié à ce jour.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6c8fe7553485afb497c37a37 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 2. Pour l'application du présent arrêté, l'on entend par :
1° " le Directeur général " : le Directeur général de Bruxelles Economie et Emploi du Service public régional de Bruxelles ;
2° " l'ordonnance du 3 mai 2018 " : l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique ;
3° " l'arrêté du 25 mars 1999 " : l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 25 mars 1999 relatif aux délégations de signature en matières financières accordées aux fonctionnaires généraux du Ministère de la Région de Bruxelles-Capitale ;
4° " l'arrêté du 14 février 2019 " : l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 14 février 2019 relatif à l'indemnisation forfaitaire des commerces impactés par un chantier en voirie publique.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-2ab4bbef3a0bc34d9536efa4 (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 3. Pour la décision d'octroi ou de refus des aides en exécution et en application des articles 84 à 86 l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1d1b5280e369e0b2e0b13704 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 6. Pour la confirmation des infractions ainsi que pour la détermination des modalités de contrôle et les conditions de restitutions des aides visées par les articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
On entend par confirmation de l'infraction, la décision du Directeur général par laquelle l'existence d'une infraction est reconnue.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1bf95df9c7645498b0f1d041 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 7. Pour l'exécution de la restitution des aides visées à l'article 6, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signature est accordée au Directeur général, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-61e0b2fe9401e92b4d4c3984 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 8. Les délégations accordées par le présent arrêté au Directeur général sont également accordées à l'agent chargé de la suppléance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'empêchement, et ce, conformément aux dispositions de l'article 7 de l'arrêté du 25 mars 1999.
En cas d'absence temporaire ou d'empêchement, l'agent concerné indique au-dessus de la mention de son grade et de sa signature, la formule " pour le Directeur général, absent ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-38e1f34dccaab145f18c3283 (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 5. Pour les refus de demandes en obtention ou en liquidation des aides motivés par leur irrecevabilité ou non-fondé en vertu des articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-246b6f50028dbb9fcf406175 (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 83. De administratieve boete dient te worden betaald binnen een termijn van twee maanden, te tellen vanaf de mededeling van de beslissing van de sanctionerend ambtenaar of van de in kracht van gewijsde gegane beslissing van de burgerlijke rechtbank.
BOEK VIII. - VERGOEDING AAN DE HANDELAARS
Recht op schadevergoeding
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-3ae87e5cc3a63808568a17ee (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 84. § 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85.
Met " handelszaak " wordt elke onderneming bedoeld die, op het moment van de aanvraag, minder dan tien voltijdse werknemers in dienst heeft met uitzondering van de uitzendkrachten en de studenten, en waarvan het jaarlijkse omzetcijfer of de jaarlijkse financiële balans twee miljoen euro niet overschrijdt.
De overheidsbedrijven, de ondernemingen die opdrachten van algemeen belang vervullen, de ondernemingen waarvan het sociaal oogmerk geen economisch en commercieel karakter heeft en de ondernemingen waarvan de overheidsfinanciering het vastgestelde percentage door de overheid overschrijdt, zijn geen handelszaken in de zin van huidig boek.
De handelszaken hebben als hoofdactiviteit de directe verkoop van producten of het aanbieden van diensten aan consumenten of aan kleine gebruikers, waarbij een direct en persoonlijk contact met de klanten plaatsvindt, in normale omstandigheden, binnen een gebouw.
De Regering kan de sectoren vaststellen die uitgesloten zijn van een forfaitaire schadevergoeding.
§ 2. De Regering bepaalt het bedrag van de forfaitaire schadevergoeding, in verhouding tot het aantal voltijdse werknemers, met de uitzondering van uitzendkrachten en studenten die in dienst zijn van de handelszaak.
§ 3. De Regering bepaalt de procedure en de termijnen voor het indienen van dossiers tot aanvraag van een forfaitaire schadevergoeding, en voor de uitbetaling van de forfaitaire schadevergoeding.
§ 4. Artikel 9 is niet van toepassing op huidig boek.
§ 5. De handelszaken kunnen, voor eenzelfde werf, een nieuwe aanvraag indienen honderdtachtig dagen na ontvangstdatum van hun voorgaande aanvraag tot schadevergoeding.
Niveaus van overlast
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2e84ba9eb92ad5172f43d09f (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 85. De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting van de circulatie onderbreken gedurende minstens vijftien opeenvolgende kalenderdagen zijn werven van niveau 1 voor de betreffende fase(s).
De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting onderbreken gedurende minstens negenentwintig opeenvolgende kalenderdagen zijn werven van niveau 2 voor de betreffende fase(s).
De uitvoeringsvergunning van de werf of de gewijzigde vergunning preciseert, in voorkomende gevallen, welke fase(s) van de werf behoort (behoren) tot één van de categorieën, beschreven in de voorgaande leden.
Controle en restitutie van de vergoeding
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1b75a4eea255ee87f4f2f51e (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 9. Lorsque le Directeur général utilise les compétences déléguées par le présent arrêté, il fait précéder la mention de son grade et sa signature de la formule " Au nom du Ministre ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1df1cf17a6d90d8a1cdb4b28 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 10. Les compétences déléguées par le présent arrêté le sont également à tous les chefs hiérarchiques du Directeur général.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-0751ae05edb8f84ad187c0db (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 11. Le Directeur général peut déléguer tout ou partie des compétences qui lui ont été déléguées par le présent arrêté, et ce, conformément aux dispositions de l'arrêté du 25 mars 1999.
La délégation a lieu par le biais d'un acte écrit que le Directeur général communique sans délai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et à la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-fe2aa46caee05496187bbdf7 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 12. Les compétences déléguées visées par le présent arrêté sont accordées sous réserve du droit d'évocation du Ministre ayant l'Economie dans ses attributions.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-e8f1d06b6d9570c3fbbf0afa (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 13. Le présent arrêté est communiqué au Ministre ayant les Finances et le Budget dans ses attributions, ainsi qu'au Ministre ayant la Fonction publique dans ses attributions, et à la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-c6ee3ae67817e82cdcc296f0 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 14. Le présent arrêté entre en vigueur le 4 avril 2019.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6a99fa788cb4d2418dfb6fcd (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Signatures
Bruxelles, le 4 avril 2019.
Le Ministre du Gouvernement de la Région de Bruxelles-Capitale chargé de l'Economie,
D. GOSUIN
```

### be-2025004846-gazette-article p-5d9347c7312f7f1af1b54b40 (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Artikel 1. Dit besluit is van toepassing op Brussel Economie en Werkgelegenheid van de Gewestelijke Overheidsdienst Brussel, belast met de uitvoering van de bevoegdheden inzake economie, als bedoeld in artikel 6, § 1, VI, van de bijzondere wet tot hervorming der instellingen van 8 augustus 1980, zoals tot op heden gewijzigd.
```

### be-2025004846-gazette-article p-d762a05e2b1854400262cb36 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 2. Voor de toepassing van dit besluit wordt verstaan onder:
1° Directeur-generaal: de Directeur-generaal van Brussel Economie en Werkgelegenheid van de Gewestelijke Overheidsdienst Brussel;
2° "de ordonnantie van 3 mei 2018": de ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op de openbare weg;
3° "het besluit van 14 februari 2019": het besluit van de Brusselse Hoofdstedelijke Regering van 14 februari 2019 betreffende de forfaitaire schadevergoeding voor handelszaken die getroffen worden door een bouwplaats op de openbare weg.
```

### be-2025004846-gazette-article p-2d2e72f3654888c3226df1cd (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 3. In het kader van de artikelen 84 tot 86 van de ordonnantie van 3 mei 2018 en het besluit van 14 februari 2019 wordt delegatie van bevoegdheid en handtekening verleend aan de Directeur-generaal, voor:
1° de beslissing van toekenning of weigering van steun;
2° de vastlegging en de vereffening van kredieten ;
3° de weigering van de aanvragen of van de vereffening van steun wegens niet-ontvankelijkheid of ongegrondheid;
4° de bevestiging van de inbreuken alsook voor de bepaling van de nadere voorwaarden voor de controle op en de terugbetaling van de steun;
5° de briefwisseling betreffende de verrichtingen bedoeld in 1° tot en met 4°.
```

### be-2025004846-gazette-article p-2a56dc71ccbbe0992e2ab35e (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 4. De Directeur-generaal die gebruik maakt van de bij dit besluit gedelegeerde bevoegdheden, plaatst boven de vermelding van zijn graad en handtekening, de formule "Namens de Minister".
```

### be-2025004846-gazette-article p-6ad281109c8b0f5e9f503074 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 8. De gedelegeerde bevoegdheden als bedoeld in dit besluit worden toegekend onder voorbehoud van het evocatierecht van de Minister bevoegd voor Economie en de Minister bevoegd voor Openbare Werken.
```

### be-2025004846-gazette-article p-1205f5616da05ab6e96af28b (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 9. Dit besluit treedt in werking op de dag na de bekendmaking ervan in het Belgisch Staatsblad.
Brussel, 18 juni 2025.
De Minister van de Brusselse Hoofdstedelijke Regering bevoegd voor Economie,
A. MARON
De Minister van de Brusselse Hoofdstedelijke Regering bevoegd voor Openbare Werken,
E. VAN DEN BRANDT
```

### be-2025004846-gazette-article p-55f5f3e5999a7dc9452e9c67 (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2025/06/18/2025004846/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 1 juli 2025
JUSTEL - Geconsolideerde wetgeving
```

### be-2025004846-gazette-article p-f7e37c92bc722c863bc8fbd7 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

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
Inhoudstafel van 1 juli 2025
Numac : 2025004846
2025004846
```

### be-2025004846-gazette-article p-be477f84e6dfd3c3f42e51f7 (context by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Gewestelijke Overheidsdienst Brussel
18 JUNI 2025. - Ministerieel besluit houdende delegatie van bevoegdheden en handtekeningen inzake de artikelen 84 tot 86 van de ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op de openbare weg aan de ambtenaren-generaal van de Gewestelijke Overheidsdienst Brussel
De Minister van de Brusselse Hoofdstedelijke Regering belast met Economie,
De Minister van de Brusselse Hoofdstedelijke Regering bevoegd voor Openbare Werken,
Gelet op de bijzondere wet van 12 januari 1989 met betrekking tot de Brusselse Instellingen, artikel 40, § 1;
Gelet op de ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op de openbare weg;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 18 juli 2000 tot regeling van haar werkwijze en tot regeling van de ondertekening van de akten van de Regering, de artikelen 5, 8°, en 10;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 14 februari 2019 betreffende de forfaitaire schadevergoeding voor handelszaken die getroffen worden door een bouwplaats op de openbare weg;
Overwegende de ordonnantie van 4 april 2024 houdende de Codex van de openbare financiën van het Brussels Hoofdstedelijk Gewest;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 19 oktober 2006 betreffende de financiële actoren;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 21 maart 2018 houdende het administratief statuut en de bezoldigingsregeling van de ambtenaren van het Ministerie van het Brussels Hoofdstedelijk Gewest, de artikelen 23 en 24;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 12 november 2020 houdende delegatie van bevoegdheden, van tekenbevoegdheden en de aanwijzing van ordonnateurs bij de diensten van de Brusselse Hoofdstedelijke Regering;
Overwegende het besluit van de Brusselse Hoofdstedelijke Regering van 30 mei 2024 betreffende de administratieve en begrotingscontrole van de gewestelijke entiteit;
Overwegende dat de Ministers van de Brusselse Hoofdstedelijke Regering bepaalde van hun bevoegdheden kunnen delegeren aan de ambtenaren-generaal van de Gewestelijke Overheidsdienst Brussel;
Overwegende dat de Ministers de ambtenaren-generaal kunnen machtigen om die bevoegdheden verder te delegeren en te laten subdelegeren aan vastbenoemde en contractuele ambtenaren die onderworpen zijn aan hun hiërarchisch gezag, op voorwaarde dat zij hiervan kennis geven;
Overwegende dat voor een doelmatige, klantvriendelijke en slagvaardige vervulling van de opdrachten, de delegatie van beslissings- en tekenbevoegdheden op operationeel vlak aan de ambtenaren-generaal onontbeerlijk is;
Overwegende dat het om dezelfde redenen aangewezen is voor de ambtenaren-generaal om de hun gedelegeerde bevoegdheden te subdelegeren, tot op het meest functionele niveau;
Overwegende dat de gedelegeerde beslissingen steeds genomen moeten worden binnen de perken en met inachtneming van de voorwaarden en nadere regels zoals vastgelegd in de desbetreffende reglementering die door de Brusselse Hoofdstedelijke Regering is uitgevaardigd,
Besluit :
```

### be-2025004846-gazette-article p-37c0be171ae4a9fcd4a1b6c9 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 5. De bij dit besluit aan de Directeur-generaal verleende delegaties worden eveneens verleend aan de ambtenaar die met de waarneming van het ambt van de titularis is belast of die hem vervangt bij tijdelijke afwezigheid of verhindering.
In geval van tijdelijke afwezigheid of verhindering plaatst de betrokken ambtenaar, boven de vermelding van zijn graad en handtekening, de formule "voor de Directeur-generaal, afwezig".
```

### be-2025004846-gazette-article p-d74425156ccc1559a29679c2 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 6. De bij dit besluit gedelegeerde bevoegdheden worden eveneens verleend aan alle hiërarchische meerderen van de Directeur-generaal.
```

### be-2025004846-gazette-article p-ec4b87f3b5b69f56b0b19905 (cited by lk-a3b802ef-1f73-4246-a2e8-dea784f72702)

```text
Art. 7. De Directeur-generaal is gemachtigd om de bij dit besluit aan hem verleende delegaties volledig of gedeeltelijk te delegeren aan de ambtenaren die onder zijn hiërarchisch gezag vallen.
De delegatie gebeurt door middel van een geschreven akte die de Directeur-generaal meedeelt aan de Minister bevoegd voor Economie en aan de Minister bevoegd voor Openbare Werken.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-f00488dae282b22f62f09f76 (context by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 175/6. (oud artikel133) [1 [1 Indien het begeleidingscomité zijn beslissing niet heeft medegedeeld binnen de termijn bedoeld in artikel 175/5, en evenmin de maximale onderzoeksduur heeft verlengd wegens uitzonderlijke omstandigheden overeenkomstig artikel 175/5, § 1, tweede lid, 3°, kan de aanvrager het dossier aanhangig maken bij de Regering.]1
Binnen zestig dagen te rekenen vanaf de aanhangigmaking spreekt de Regering zich uit [1 ...]1 en brengt zij haar beslissing ter kennis van de aanvrager.
Wanneer de Regering de keuze van de opdrachthouder niet goedkeurt, verzoekt zij de aanvrager haar nieuwe voorstellen te laten geworden. De Regering beslist over de keuze van opdrachthouder en maakt haar beslissing kenbaar aan de aanvrager binnen vijftien dagen na de ontvangst van de nieuwe voorstellen.
Wanneer de Regering haar beslissing niet kenbaar maakt binnen de termijnen, kan de aanvrager, per aangetekend schrijven, een rappelbrief richten aan de Regering. [1 Wanneer er opnieuw dertig dagen verstreken zijn na het indienen bij de post van de aangetekend te verzenden rappelbrief en]1, dan [1 wordt de door de aanvrager voorgestelde opdrachthouder van de studie geacht benoemd te zijn en komt het aan hem toe de kenmerken van de studie te bepalen, zoals bedoeld in artikel 175/5, § 1, tweede lid, 1° en 2°]1 De termijn binnen dewelke de effectenstudie moet uitgevoerd worden, bedraagt maximum zes maanden.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 115, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-c6dada2869b25d7df4ba84df (cited by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 175/7. (oud artikel 134) [1 In de overeenkomst tussen de aanvrager en de opdrachthouder moeten de beslissingen die overeenkomstig artikel [1 175/5]1, of artikel [1 175/6]1, zijn genomen, worden nageleefd.
De kosten van de effectenstudie komen ten laste van de aanvrager.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 116, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-9cf84f0e196c86d1cb10fcee (context by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 175/8. [1 De effectenstudie moet minstens de volgende elementen bevatten :
1° een beschrijving van het project en van zijn doelstellingen, met informatie over de site, de conceptie, de afmetingen en andere relevante kenmerken van het project en van het bouwterrein, met inbegrip van het tijdschema voor de uitvoering;
2° een beschrijving van de vermoedelijke aanzienlijke milieueffecten van het project en van het bouwterrein, met inbegrip van de beschrijving van de elementen en van het geografische gebied die effecten kunnen ondervinden;
3° een beschrijving van de kenmerken van het project en/of de geplande maatregelen om de vermoedelijke aanzienlijke negatieve milieueffecten van het project en van het bouwterrein te vermijden, te voorkomen of te beperken en indien mogelijk te compenseren, met inbegrip van de beoordeling van de doeltreffendheid van deze maatregelen, meer bepaald tegenover de bestaande normen;
4° een beschrijving van de redelijke alternatieve oplossingen die de aanvrager heeft onderzocht met het oog op het project en zijn specifieke kenmerken, en een indicatie van de voornaamste redenen voor zijn keuze, gelet op de milieueffecten van het project en van het bouwterrein, met inbegrip, in voorkomend geval, van de verzaking aan het project;
5° wanneer deze vereist is, de gepaste effectenbeoordeling, opgelegd door de gewestelijke wetgeving aangaande het natuurbehoud;
6° alle aanvullende informatie, verduidelijkt in bijlage F van het Wetboek, afhankelijk van de specifieke kenmerken van het project of projecttype en van de milieuelementen die effecten zouden kunnen ondervinden. De bevoegde overheden kunnen deze aanvullende informatie eisen tijdens de behandeling van de vergunningsaanvraag indien zij van oordeel zijn dat deze informatie rechtstreeks nuttig is voor de beoordeling van de aanzienlijke milieueffecten van het projet;
7° de opgave van de voltooide prestaties, de vermelding van de gebruikte analysemethodes en de beschrijving van de ondervonden moeilijkheden met inbegrip van de gegevens gevraagd door de opdrachthouder van de studie en die de aanvrager, zonder rechtvaardiging, niet heeft meegedeeld;
8° een niet-technische samenvatting van de bovenvermelde elementen;
De Regering kan de elementen bedoeld in het eerste lid nader bepalen en aanvullen. Zij kan ook de modaliteiten voor de presentatie van de effectenstudie bepalen.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 117, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-3e695e24fd2478a02ea3febe (context by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
2° mogen de ontwerpers van voorafgaande milieueffectenrapporten zich niet verzetten tegen het hergebruik, in het raam van later volgende voorafgaande milieueffectenrapporten, van de informatie in de voorafgaande milieueffectenrapporten waarvan zij de ontwerpers zijn en die aan een vergunningsaanvraag werden toegevoegd.
De Regering kan de modaliteiten voor de aanwending van deze paragraaf uitvaardigen.
§ 6. De voorafgaande effectenbeoordeling in het kader van een vergunningsaanvraag is beperkt tot de specifieke aspecten van de aanvraag die niet al in aanmerking werden genomen wanneer de hierna volgende omstandigheden zich voordeden :
1° het beschouwde project situeert zich binnen de perimeter van een planologisch instrument of een stedenbouwkundige verordening die was onderworpen aan een milieueffectenrapport of binnen de perimeter van een verkavelingsvergunning die was onderworpen aan de voorafgaande effectenbeoordeling;
2° het beschouwde project is conform dit planologisch instrument, deze verordening of deze verkavelingsvergunning;
3° dit planologisch instrument of deze verordening is in werking getreden, of deze verkavelingsvergunning werd afgeleverd, minder dan vijf jaar vóór de indiening van de vergunningsaanvraag voor het beschouwde project.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 109, 025; Inwerkingtreding : 01-09-2019>
Onderonderafdeling 1.2. [1 - Aanvragen onderworpen aan een effectenstudie.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 108, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-b30b4a2b7a457310c52c1338 (cited by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 175/2. (oud artikel 128) [1 § 1. Voor de projecten vermeld in bijlage A van dit Wetboek is een effectenstudie vereist.
[1 De lijst van de projecten hernomen in bijlage A wordt vastgelegd rekening houdend met hun aard, hun afmetingen of hun ligging, evenals met de selectiecriteria opgesomd in bijlage E.]1
§ 2. [1 ...]1]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 110, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-2d0658cf287a25b0f33b3d66 (context by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 175/3. (oud artikel 129) [1 § 1. [1 Bij de vergunningsaanvraag voor een in bijlage A van dit Wetboek vermeld project, wordt een voorbereidende nota voor de effectenstudie gevoegd, die ten minste uit de volgende elementen bestaat :
1° een beschrijving van het project en van zijn doelstellingen, met informatie over de site, de conceptie, de afmetingen en andere relevante kenmerken van het project en van het bouwterrein, met inbegrip van het tijdschema voor de uitvoering;
2° de beschrijving van de bestaande toestand, dat wil zeggen de elementen en het geografische gebied waarvoor het project gevolgen kan hebben;
3° een eerste inventaris van de vermoedelijke aanzienlijke milieueffecten van het project en van het bouwterrein;
4° een beschrijving van de kenmerken van het project en/of de geplande maatregelen om de vermoedelijke aanzienlijke negatieve milieueffecten van het project en van het bouwterrein te vermijden, te voorkomen of te beperken en indien mogelijk te compenseren;
5° een beschrijving van de redelijke alternatieven die de aanvrager heeft onderzocht met het oog op het project en zijn specifieke kenmerken, en een indicatie van de voornaamste redenen voor zijn keuze, gelet op de milieueffecten van het project en het bouwterrein;
6° het EPB-voorstel dat eventueel wordt geëist krachtens de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing;
7° alle aanvullende informatie, verduidelijkt in bijlage F van het Wetboek, afhankelijk van de specifieke kenmerken van het project of projecttype en van de milieuelementen die effecten zouden kunnen ondergaan. De bevoegde overheden kunnen deze aanvullende informatie eisen tijdens de behandeling van de vergunningsaanvraag indien zij van oordeel zijn dat deze informatie rechtstreeks nuttig is voor de beoordeling van de aanzienlijke milieueffecten van het project;
8° een niet-technische samenvatting van de bovenvermelde elementen;
9° het typebestek voor de effectenstudie, uitgevaardigd door de Regering, dat toepasselijk is op het project;
10° de identiteit en de gegevens van de voorgestelde opdrachthouder voor de realisatie van de effectenstudie.]1
De Regering kan de in het eerste lid bedoelde elementen nader bepalen en aanvullen; ze kan tevens de voorstellingsmodaliteiten van de voorbereidende nota bepalen.
De aanvrager kan, voorafgaandelijk aan de indiening van de aanvraag [1 ...]1 vergunning, de bevoegde overheid om advies vragen over de in het kader van de effectenevaluatieprocedure te verschaffen inlichtingen. Daartoe raadpleegt de bevoegde overheid het bestuur over de aard en de omvang van de vereiste inlichtingen. Het bestuur maakt zijn advies over aan de aanvrager en aan de bevoegde overheid binnen dertig dagen na de overdracht van de aanvraag en de bevoegde overheid brengt haar advies uit binnen vijfenveertig dagen van de aanvraag. Bij ontstentenis van een advies van de bevoegde overheid binnen de toegestane termijn, baseert de aanvrager zich op het advies van het bestuur.
Het feit dat de bevoegde overheid een advies heeft uitgebracht over de in het kader van de effectenevaluatieprocedure te verschaffen inlichtingen, belet de bevoegde overheid of de bestuursorganen die in de effectenevaluatieprocedure tussenbeide komen niet om de bouwheer later te vragen bijkomende inlichtingen voor te leggen.
§ 2. De [1 vergunningsaanvraag]1 wordt samen met de voorbereidende nota ingediend overeenkomstig de bepalingen [1 an artikel 176, onder voorbehoud van de bijzondere bepalingen die volgen]1.
[1 ...]1]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 111, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-8ba0fad6d088164a6ff2e6ee (context by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 175/20. (oud artikel 147) [1 § 1. Het college van burgemeester en schepenen van elke betrokken gemeente onderwerpt het dossier aan de speciale regelen van openbaarmaking binnen vijftien dagen na de ontvangst van het dossier.
Het openbaar onderzoek wordt in elke gemeente gehouden en duurt [1 dertig]1 dagen.
Het [1 bestuur belast met stedenbouw]1 bepaalt de datum waarop de verschillende openbare onderzoeken uiterlijk moeten gesloten worden.
§ 2. Het college van burgemeester en schepenen van de gemeente op wier grondgebied het belangrijkste gedeelte van het project moet worden uitgevoerd, maakt binnen vijftien dagen na de sluiting van het openbaar onderzoek het dossier aanhangig bij [1 de overlegcommissie die uitgebreid wordt met de vertegenwoordigers]1 van elke gemeente die betrokken is bij de effecten van het project.
De overlegcommissie brengt haar advies uit [1 ...]1 binnen [1 vijfenveertig]1 dagen na het beëindigen van het openbaar onderzoek.
[1 Wanneer de overlegcommissie haar advies niet kenbaar heeft gemaakt binnen de in het voorgaande lid voorziene termijn van vijfenveertig dagen, wordt de procedure voortgezet zonder dat rekening moet worden gehouden met het advies uitgebracht na deze termijn.]1
[1 De gemeente bezorgt de gemachtigde ambtenaar een afschrift van het advies van de overlegcommissie en publiceert dit advies tegelijkertijd op haar website.]1]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 129, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-e2935b3554a9df53d7a722a2 (cited by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 175/21. (oud artikel 148) [1 § 1. In uitzonderlijke omstandigheden kan de overlegcommissie in een bijzonder met redenen omkleed advies, de Regering aanbevelen een effectenstudie te laten verrichten.
[1 Onder uitzonderlijke omstandigheden moet worden begrepen elk aanzienlijk negatief effect dat een project, opgenomen in bijlage B, kan hebben op een of meer van de factoren, opgenomen in artikel 175/1, § 2, en waarvan de vermoedelijke omvang van dien aard is dat het gerechtvaardigd is om een effectenbeoordeling van het project te laten opmaken door een erkende opdrachthouder voor effectenstudies, onder toezicht van een begeleidingscomité]1
§ 2. Wanneer de Regering van mening is dat een effectenstudie dient te worden verricht, brengt ze haar beslissing ter kennis van de aanvrager [1 en van de gemachtigde ambtenaar]1 binnen dertig dagen vanaf de ontvangst van het dossier.
[1 In dit geval wordt de procedure voortgezet overeenkomstig artikelen 175/5 en volgende.]1
§ 2/1. Wanneer de Regering een dergelijke studie niet geschikt acht, omkleedt zij haar beslissing met redenen en zendt zij het dossier binnen de in het eerste lid van § 2 bedoelde termijn aan de uitreikende overheid.
§ 3. Het stilzwijgen van de Regering na het verstrijken van de in § 2 bedoelde termijn geldt als een weigering om de effectenstudie te laten uitvoeren.
§ 4. Wanneer de effectenstudie is uitgevoerd, moet het dossier dat overeenkomstig artikel [1 175/13]1, aan het openbaar onderzoek wordt onderworpen, bovendien volgende gegevens bevatten :
1° de bezwaren en de opmerkingen die in het kader van het in artikelen [1 175/19 en 175/20]1, bedoelde openbaar onderzoek aan het college van burgemeester en schepenen werden gericht, alsmede het proces-verbaal van sluiting van dit onderzoek;
2° de notulen van de overlegcommissie;
3° het in § 1 bedoeld advies van de overlegcommissie.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 130, 025; Inwerkingtreding : 01-09-2019>
Onderafdeling II. [1 - Indiening en behandeling van de aanvragen.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 151, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-f5d0b3e9d4f25844c48c4934 (context by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 176.[1 De vergunningsaanvraag alsmede een volledig dossier overeenkomstig artikel 124, worden bij aangetekende brief aan de gemachtigde ambtenaar toegezonden of ter attentie van de gemachtigde ambtenaar afgegeven bij zijn administratie. In het laatste geval wordt hiervoor onmiddellijk een afgiftebewijs afgeleverd.
Wanneer de aanvraag niet van rechtswege is onderworpen aan een milieueffectstudie zoals bedoeld in het Wetboek, gaat de gemachtigde ambtenaar vooraleer hij het ontvangstbewijs voor de vergunningsaanvraag aflevert, volgens de modaliteiten voorzien in artikel 61 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud, na of het project, afzonderlijk of in combinatie met andere plannen en projecten, significante gevolgen kan hebben voor een natuurreservaat, een bosreservaat of een Natura 2000-gebied. In dat geval verzoekt hij de aanvrager een passende beoordeling uit te voeren. Hiertoe kan hij het advies van het Brussels Instituut voor Milieubeheer vragen.
Binnen vijfenveertig dagen na ontvangst van de aanvraag zendt de gemachtigde ambtenaar aan de aanvrager bij ter post aangetekende brief een ontvangstbewijs, indien zijn dossier volledig is. Is dat niet het geval, dan stelt hij hem op dezelfde wijze in kennis dat zijn dossier niet volledig is met vermelding van de ontbrekende documenten of inlichtingen; de gemachtigde ambtenaar levert het ontvangstbewijs af binnen vijfenveertig dagen na ontvangst van deze documenten of inlichtingen.
Indien de aanvrager binnen zes maanden na ontvangst van de kennisgeving dat het dossier niet volledig is, geen enkel van de ontbrekende documenten of inlichtingen indient, vervalt de vergunningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn het derde lid en dit lid opnieuw van toepassing.
In de hypothese dat het dossier moet worden onderworpen aan een openbaar onderzoek overeenkomstig artikel 188/8, stuurt de gemachtigde ambtenaar de uitnodiging tot organisatie van het openbaar onderzoek naar het (de) betrokken college(s) van burgemeester en schepenen tegelijk met de verzending van het ontvangstbewijs van het volledige dossier.]1
----------
(1)<ORD 2017-11-30/19, art. 152, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-eec2b77c66db91a1f9068101 (context by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 204. § 1. Het stedenbouwkundig attest vervalt wanneer er, binnen de twee jaar na de afgifte ervan, geen enkele aanvraag om vergunning is ingediend of wanneer de binnen die termijn ingediende aanvraag om vergunning achteraf het voorwerp is van een definitieve beslissing tot weigering.
§ 2. Betreft het een gemengd project, dan wordt het stedenbouwkundig attest geschorst zolang geen definitief milieuattest verkregen werd.
Het afgeven van een negatief milieuattest houdt van rechtswege de nietigheid van het stedenbouwkundig attest in.
De in § 1 bedoelde termijn van twee jaar wordt geschorst zolang het overeenkomstige definitieve milieuattest niet is verkregen. (426)
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-1a6ac01a69d6f69ae2216960 (cited by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 205.[1 § 1.]1 Wanneer de aanvraag om een stedenbouwkundig attest aan speciale regelen van openbaarmaking is onderworpen, is de vergunningsaanvraag daarvan vrijgesteld, op voorwaarde dat er geen nieuwe redenen die dergelijke maatregelen zouden rechtvaardigen, zijn ontstaan. Het advies van de overlegcommissie blijft evenwel vereist indien dat wordt voorgeschreven door een in een plan, of in een stedenbouwkundige verordening opgenomen bepaling.
[1 § 2. Wanneer de aanvraag voor een stedenbouwkundig attest werd onderworpen aan een effectenbeoordeling en de vergunningsaanvraag die werd ingediend binnen de in artikel 204 ingestelde termijn overeenstemt met het afgegeven attest of er enkel van afwijkt voor aspecten die niet vallen onder het toepassingsgebied van bijlage A of B van onderhavig Wetboek, wordt de vergunningsaanvraag vrijgesteld van de formaliteiten inzake de effectenbeoordeling.
Wanneer de wijzigingen die in het project werden aangebracht tussen de afgifte van het attest en de indiening van de in het voorgaande lid bedoelde vergunningsaanvraag, vallen onder het toepassingsgebied van :
- bijlage A van onderhavig Wetboek, is de vergunningsaanvraag onderworpen aan een effectenbeoordeling overeenkomstig de artikelen 175/2 en volgende;
- bijlage B van onderhavig Wetboek, moet bij de vergunningsaanvraag een effectenrapport worden gevoegd overeenkomstig de artikelen 175/15 en volgende.]1
----------
(1)<ORD 2017-11-30/19, art. 183, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK V.
<Opgeheven bij ORD 2017-11-30/19, art. 184, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-6d0ac2d0ea1e2ae21bcc8af8 (context by lk-bbfa0f92-4dcf-410b-92bd-001784cbc984)

```text
Art. 205/1.
<Opgeheven bij ORD 2017-11-30/19, art. 184, 025; Inwerkingtreding : 01-09-2019>
TITEL V. - BESCHERMING VAN HET ONROERENDE ERFGOED.
HOOFDSTUK I. - Algemeen.
```

