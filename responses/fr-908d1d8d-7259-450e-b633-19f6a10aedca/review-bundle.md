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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 }
]
```

## lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4

- inputSha256: `035eb179d41fba35518789f15e235fb257cbf05a53a64d8ac5f423994b9cbbf5`
- dependencyDigests: `{}`
- passages: normal-wage-bad-weather-royal-decree-1999-05-03/p-35347c55252aeb07af5a9e2c (context), normal-wage-bad-weather-royal-decree-1999-05-03/p-8299b4540343c7ce4c2921ec (cited), normal-wage-bad-weather-royal-decree-1999-05-03/p-f9a720149dbb3562e262ba60 (cited), normal-wage-bad-weather-royal-decree-1999-05-03/p-7d58d48e9283405b15862a02 (context), normal-wage-bad-weather-royal-decree-1999-05-03/p-c7bf94eeb64e80ef78a8dd5e (cited), normal-wage-bad-weather-royal-decree-1999-05-03/p-a24ed7b704ece09c4bf9986e (context), employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (context), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (cited), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4","kind":"financial","title":"Royal decree of 3 May 1999 (bad weather): \"normal wage\" owed under art. 50, last paragraph, Employment Contracts Act — 7 days full, then capped","actor":{"text":"Employer of a manual worker whose contract is suspended for bad weather (art. 50 of the Employment Contracts Act of 3 July 1978) and that owes the \"normal wage\" under art. 50, last paragraph, because it did not make, or made late, the monthly first-day communication to the RVA of art. 50, third paragraph. Not a wage owed on every bad-weather day.","evidenceIds":["e1","e4","e7","e8"]},"action":{"text":"The \"normal wage\" means: for seven days from the first day of actual suspension, the normal wage within the meaning of art. 56 of the Act; for the following period, for the days of actual suspension, the art. 56 normal wage capped at the wage ceiling used to calculate unemployment benefits.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only for days on which execution of the contract is actually suspended under art. 50 of the Act of 3 July 1978.","evidenceIds":["e2","e3"]},{"text":"Trigger (art. 50, last paragraph): the employer did not comply with the third paragraph, i.e. did not communicate immediately and electronically to the RVA the first day of actual suspension for bad weather in each calendar month; the Act then makes the normal wage owed for the days actually suspended and leaves its definition to the King (this decree).","evidenceIds":["e7","e8","e11"]},{"text":"Late compliance: if the employer makes the communication late, the obligation to pay the wage covers only the period before the communication.","evidenceIds":["e9"]}],"exceptions":[{"text":"No art. 50 communication (and so no sanction for its absence) is required for a worker for whom a communication under art. 49, § 2, first paragraph, or art. 51, § 3quater, first paragraph, was already made in that calendar month.","evidenceIds":["e10"]}],"timing":[{"text":"In force from 1 January 1999 (art. 2), the date from which art. 50, last paragraph (inserted by the Act of 26 March 1999) applies according to the preamble.","evidenceIds":["e4","e5","e6"]}],"quantities":[{"text":"Seven days at the full art. 56 normal wage, counted from the first day of actual suspension; thereafter capped at the unemployment-benefit wage ceiling (amount not stated in this decree).","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-93873222bd115482d6156fa72841be8d; archived Justel text of the royal decree of 3 May 1999 (NUMAC 1999012344, Gazette 23 June 1999), a generally binding royal decree. Evidence e6 (art. 2) is a context passage outside the package.","The trigger was read in art. 50 of the archived consolidated Act of 3 July 1978 (employment-contracts-act-1978); the third and last paragraphs (Act of 26 March 1999, art. 124, applicable from 1 January 1999; third paragraph replaced by the Act of 4 July 2011 from 1 October 2011) still refer to the King's definition of normal wage. The sentence on a training plan in the third paragraph (Act of 27 December 2012, art. 46) has entry into force 'onbepaald' and is not in force. The day and window of the communication are set by the royal decree of 14 November 2011, art. 1bis (record lk-56619d5f; obligation record lk-c158fddb).","The archived Justel text of this decree lists no amendments; art. 5 of the royal decree of 14 November 2011 repeals a different royal decree of 3 May 1999 (implementing art. 50, third paragraph), not this one. Whether \"seven days\" are calendar days is not stated, and the current unemployment-benefit wage ceiling is not archived (unknown). Flie computes no pay; no executable rule. Empty collections do not imply absence.","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w14-2980-a and -b) found the trigger missing and the Act wrongly marked as unread. The actor and conditions now state the art. 50 third and last paragraph trigger and the late-communication limit, and an exception adds the same-month exemption (e7 to e11 from the archived Act); the 'not verified' limitations were replaced."],"jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-8299b4540343c7ce4c2921ec","quote":"Artikel 1. Voor de toepassing van artikel 50, laatste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :"},{"id":"e2","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-8299b4540343c7ce4c2921ec","quote":"- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 50 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;"},{"id":"e3","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-8299b4540343c7ce4c2921ec","quote":"- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 50 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen."},{"id":"e4","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-c7bf94eeb64e80ef78a8dd5e","quote":"Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, inzonderheid op artikel 50, laatste lid, ingevoegd door de wet van 26 maart 1999;"},{"id":"e5","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-c7bf94eeb64e80ef78a8dd5e","quote":"daar deze bepaling sinds 1 januari 1999 van toepassing is."},{"id":"e6","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-f9a720149dbb3562e262ba60","quote":"Art. 2. Dit besluit treedt in werking met ingang van 1 januari 1999."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49, � 2, eerste lid, of]2 van artikel 51, � 3quater, eerste lid."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"(5)<W 2013-12-26/08, art. 29, 080; Inwerkingtreding : 01-01-2014>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e12"],"note":"Employment Contracts Act, art. 50: latest marker in force is the Act of 26 December 2013, from 1 January 2014. The definition in the royal decree of 3 May 1999 has applied since 1 January 1999; electronic notice dates from 1 October 2011 and the art. 49 exemption from 1 October 2012. Marker 3 (training plan) has no date and is not relied on."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9e084cd6-adbe-47bd-971f-faa71e0311ae

- inputSha256: `8990ce84ade54c0f5a31c863e79b7ef474275346a5b4414955714fd6f75316e8`
- dependencyDigests: `{}`
- passages: normal-wage-economic-unemployment-royal-decree-1999-05-03/p-6c6b76ed41ce718d7db95f45 (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-72bb3360559ae8b088937b7e (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-1987e33ea5989f40f4481755 (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-ad04da36f1ab1ed76026bcbd (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-7efe7040072c97d8690e0a87 (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-3f335ebb50353caef4f52e16 (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-efe0fea9da9f85170e17e22f (cited), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (cited), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e084cd6-adbe-47bd-971f-faa71e0311ae","kind":"financial","title":"Royal decree of 3 May 1999 (economic unemployment): \"normal wage\" under art. 51, § 7, third and fourth paragraphs, Employment Contracts Act — 7 days full, then capped","actor":{"text":"Employer of a manual worker whose contract is suspended for lack of work for economic reasons (art. 51 of the Employment Contracts Act) and that owes the \"normal wage\" as a sanction under art. 51, § 7, third paragraph (it did not make, or made late, the monthly first-day communication to the RVA of § 3quater) or fourth paragraph (it also failed the notice formalities). Not a wage owed on every economic-unemployment day.","evidenceIds":["e1","e4","e9","e10","e12"]},"action":{"text":"For those paragraphs, \"normal wage\" means: for seven days from the first day of actual suspension under art. 51, the art. 56 normal wage; thereafter, for the days of actual suspension, the art. 56 normal wage capped at the unemployment-benefit wage ceiling.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only for days of actual suspension under art. 51 of the Act of 3 July 1978.","evidenceIds":["e2","e3"]},{"text":"Trigger (art. 51, § 7, third paragraph): the employer did not comply with § 3quater, i.e. did not communicate immediately and electronically to the RVA the first day of actual suspension in each calendar month; the Act then makes the normal wage owed for the days actually suspended, and leaves its definition to the King (this decree, art. 1).","evidenceIds":["e9","e10","e1"]},{"text":"Late compliance: if the employer makes the § 3quater communication late, the obligation to pay the wage covers only the period before the communication (art. 51, § 7, third paragraph; the fourth paragraph has the same limit).","evidenceIds":["e11"]}],"exceptions":[{"text":"No § 3quater communication (and so no sanction for its absence) is required for a worker for whom a communication under art. 49, § 2, first paragraph, or art. 50, third paragraph, was already made in that calendar month.","evidenceIds":["e14"]},{"text":"Combined failure (art. 51, § 7, fourth paragraph): an employer that failed both the notice formalities of §§ 1, 2 and 5 (first paragraph) and § 3quater (third paragraph) owes seven days of normal wage and, afterwards, a normal wage whose amount the King sets. Art. 2 of this decree sets that scale: art. 56 normal wage for seven days, again for the next seven days of actual suspension, and only then capped at the unemployment-benefit wage ceiling. Art. 1 also names the fourth paragraph; reading art. 2 as the specific scale for the combined failure is ours.","evidenceIds":["e12","e13","e7","e8"]}],"timing":[{"text":"In force on 1 October 1999 (art. 3); the preamble cites art. 51, § 7, third and fourth paragraphs, inserted by the Act of 26 March 1999, and the urgency of informing employers and workers. The consolidated Act gives those paragraphs an entry into force of 1 January 1999.","evidenceIds":["e4","e5","e6","e15"]}],"quantities":[{"text":"Seven days at full art. 56 normal wage, then capped at the unemployment-benefit wage ceiling (amount not stated).","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-2fe8b20383e7285dc34b192cae0a27f9; archived Justel text of the royal decree of 3 May 1999 (NUMAC 1999012341, Gazette 23 June 1999), a generally binding royal decree. Arts. 2 and 3 (e6-e8) are context passages outside the package.","The quotes stop before the section sign rendered as U+FFFD (\"51, � 7\"). Art. 51, § 3quater and § 7 were read in the archived consolidated Act of 3 July 1978 (employment-contracts-act-1978): the sanction paragraphs still carry the 1999 wording and still refer to the King's definition of normal wage. Art. 77/4, § 6, third and fourth paragraphs, applies the normal wage as determined by the King for art. 51, § 7, third paragraph, to white-collar employees (record lk-e723b887). The archived Justel text of this decree lists no amendments. The day and window of the § 3quater communication are set by the royal decree of 14 November 2011, art. 1ter (record lk-3b38bf97).","The PC 124 royal decree of 30 July 2010 (archived as pc124-economic-unemployment-royal-decree-2010) implements art. 51, § 1 (notice, durations, notice contents) and contains no normal-wage rule, so it does not displace art. 51, § 7 or this decree for construction manual workers. The current amount of the unemployment-benefit wage ceiling is not archived (unknown). Flie computes no pay; no executable rule. Empty collections do not imply absence.","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w14-2980-a and -b) found the trigger missing and the Act wrongly marked as unread. The actor now states the art. 51, § 7, third and fourth paragraph triggers, conditions add the § 3quater duty and the late-communication limit, an exception adds the same-month exemption, and art. 2 is placed as the scale for the combined failure (e9 to e15 from the archived Act); the 'not verified' and PC 124 limitations were replaced."],"jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :"},{"id":"e2","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;"},{"id":"e3","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen."},{"id":"e4","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-7efe7040072c97d8690e0a87","quote":"derde en vierde lid, ingevoegd door de wet van 26 maart 1999;"},{"id":"e5","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-7efe7040072c97d8690e0a87","quote":"Overwegende dat het noodzakelijk is de werkgevers en de werknemers die zij tewerkstellen onverwijld op de hoogte te brengen van wat"},{"id":"e6","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-efe0fea9da9f85170e17e22f","quote":"Art. 3. Dit besluit treedt in werking op 1 oktober 1999."},{"id":"e7","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-1987e33ea5989f40f4481755","quote":"Art. 2. De werkgever die zich niet gedraagt naar de in artikel 51,"},{"id":"e8","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-1987e33ea5989f40f4481755","quote":"- in de daaropvolgende periode van zeven dagen, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"De werkgever die zich niet gedraagt naar de bepalingen van � 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"Leeft de werkgever de in � 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever die zich niet gedraagt naar de bepalingen van �� 1, 2 en 5 betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, � 2, eerste lid, of]3 van artikel 50, derde lid."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"<W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-10-01","evidenceIds":["e16","e6"],"note":"Latest start of the parts: art. 51 of the Act of 3 July 1978 has the wording used here from 1 October 2012 (Act of 22 June 2012, art. 12). The definition of normal wage in the royal decree of 3 May 1999 applies from 1 October 1999."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-80371164-5b0f-4e8e-91a3-55fcd80abd89

- inputSha256: `bcbc29bd902a32afa1b6879bc4d1abb4d4b1267d20187829bb70059768468adc`
- dependencyDigests: `{}`
- passages: order-of-architects-act-1963-06-26/p-54b2cfe404c28d8510163ee1 (cited), order-of-architects-act-1963-06-26/p-dd872e07c798716436ee401d (cited), order-of-architects-act-1963-06-26/p-c8a0e262b41672c13b6e87c5 (context), order-of-architects-act-1963-06-26/p-1e0b5c71e87e13b5fccdd5c1 (context), order-of-architects-act-1963-06-26/p-2dfd5aba76330a34938bb83b (context), order-of-architects-act-1963-06-26/p-cbb20bb88262eb4fdb5b50a1 (cited), order-of-architects-act-1963-06-26/p-a424a3175c5157e54d82a602 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-80371164-5b0f-4e8e-91a3-55fcd80abd89","kind":"obligation","title":"Act of 26 June 1963 establishing an Order of Architects, art. 2, first paragraph, last sentence: the Order of Architects reports to the judicial authority every infringement of the laws and regulations protecting the title and the profession of architect","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-dd872e07c798716436ee401d","quote":"Zij doet aangifte bij de rechterlijke overheid van elke inbreuk op de wetten en reglementen tot bescherming van de titel en van het beroep van architect."},{"id":"e2","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-54b2cfe404c28d8510163ee1","quote":"Er wordt een Orde van architecten ingesteld. Zij bezit rechtspersoonlijkheid."},{"id":"e3","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-cbb20bb88262eb4fdb5b50a1","quote":"Inwerkingtreding : 15 juli 1963"}],"actor":{"text":"The Order of Architects, a body with legal personality (art. 1).","evidenceIds":["e1","e2"]},"action":{"text":"Report every infringement of the laws and regulations protecting the title and profession of architect to the judicial authority.","evidenceIds":["e1"]},"conditions":[{"text":"An infringement of the laws and regulations protecting the architect's title or profession (such as arts. 1, 4 and 10 of the Act of 20 February 1939 or art. 5 of the 1963 Act).","evidenceIds":["e1"]}],"timing":[{"text":"Original wording of art. 2, first paragraph; the Act is in force since 15 July 1963. The later paragraphs of art. 2 (personal data, added by the Act of 9 October 2023, in force 23 December 2023) do not change this duty.","evidenceIds":["e3"]}],"limitations":["Quoted from the Justel consolidation of the Act of 26 June 1963 establishing an Order of Architects (order-of-architects-act-1963-06-26, Dutch, text updated to 31 July 2026). Force on 16 December 2026 was not verified. The extractor renders some accented characters as U+FFFD.","The text sets no time limit or form for the report and does not make prosecution depend on it.","For Flie: none; this duty lies on the Order, not on a construction company.","LR5 improvement 2026-12-16: split from the compound record lk-d381f601-52f4-4f51-a519-d5ce1a64a1a3, which two blind Opus initial reviews (run-lr5-opus-w8-58a7-a and -b, package lp-58a7aea2d560a08c9ca49124) found had filed the Order's reporting duty as a condition of the title prohibition; this record states it as the Order's own obligation.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d381f601-52f4-4f51-a519-d5ce1a64a1a3","evidenceIds":["e1"],"note":"Atomic successor: Act of 26 June 1963, art. 2 (Order's duty to report infringements)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1963-07-15","evidenceIds":["e3"],"note":"Act of 26 June 1963 establishing an Order of Architects, art. 2, first paragraph: no amendment marker; the header gives entry into force on 15 July 1963."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a6059478-43a5-400a-9658-6b7ec5d20957

- inputSha256: `ca87b9c764e726052838f67b5901843cbfb5faababd6457ed9adc66bb3cce547`
- dependencyDigests: `{}`
- passages: order-of-architects-act-1963-06-26/p-84632d6e690f26e0fe30a3f4 (context), order-of-architects-act-1963-06-26/p-db7b54f9ea423c72f88ba466 (cited), order-of-architects-act-1963-06-26/p-b542e324c18318d5bfaab5d1 (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (context), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), order-of-architects-act-1963-06-26/p-2dfd5aba76330a34938bb83b (context), order-of-architects-act-1963-06-26/p-cbb20bb88262eb4fdb5b50a1 (cited), order-of-architects-act-1963-06-26/p-a424a3175c5157e54d82a602 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6059478-43a5-400a-9658-6b7ec5d20957","kind":"financial","title":"Order of Architects Act of 26 June 1963, art. 53 (Justel text updated to 31 July 2026): anyone who, without being entered on a roll of the Order, a list of trainees or the register of art. 8, without authorisation or while suspended, draws up plans for which the law requires an architect's cooperation is punishable by eight days to three months' imprisonment and a fine of EUR 200 to 1,000, or one of these; legal persons are civilly liable for the fines and remedial measures imposed on their organs and appointees (aangestelden); for facts from 1 September 2026, Criminal Code Book I art. 78 reads this penalty as a level-1 penalty with the special-law fine minimum and maximum multiplied by 8 (EUR 1,600 to 8,000), and the judge may not impose a heavier penalty than the special law sets; for earlier facts the fine is increased by the surcharges (opdeciemen) applicable at the time of the facts","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-db7b54f9ea423c72f88ba466","quote":"Met gevangenisstraf van acht dagen tot drie maanden en een geldboete van 200 euro tot 1 000 euro, of slechts"},{"id":"e2","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-db7b54f9ea423c72f88ba466","quote":"degenen die, zonder ingeschreven te zijn op een tabel van de Orde of op een lijst van stagiairs of in het register waarvan sprake is in artikel 8, of zonder daartoe gemachtigd te zijn of tijdens de duur van de schorsing, plannen opmaken waarvoor wettelijk de medewerking van een architect is vereist."},{"id":"e3","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-db7b54f9ea423c72f88ba466","quote":"De rechtspersonen zijn burgerlijk aansprakelijk voor de betaling van de geldboeten en het uitvoeren van de herstelmaatregelen die aan hun organen en aangestelde worden opgelegd."},{"id":"e4","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-db7b54f9ea423c72f88ba466","quote":"W 2006-02-15/45, art. 15, 008; Inwerkingtreding : 01-07-2007"},{"id":"e5","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:"},{"id":"e6","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1;"},{"id":"e7","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e8","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e9","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e10","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"De poging tot het plegen van het misdrijf bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6"},{"id":"e11","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e12","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-cbb20bb88262eb4fdb5b50a1","quote":"Inwerkingtreding : 15 juli 1963"},{"id":"e13","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-cbb20bb88262eb4fdb5b50a1","quote":"tekstbijwerking tot 31-07-2026"}],"actor":{"text":"Anyone who draws up plans for which the law requires an architect's cooperation; the legal person whose organs or appointees are sentenced, as civilly liable party.","evidenceIds":["e2","e3"]},"action":{"text":"Drawing up such plans without being entered on a roll of the Order, a list of trainees or the register of art. 8, without authorisation, or during a suspension, is a criminal offence; the legal person is civilly liable for the fines and remedial measures imposed on its organs and appointees.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The plans are plans for which an architect's cooperation is legally required, and the person drawing them up is not registered, entered in the art. 8 register or authorised, or is suspended.","evidenceIds":["e2"]}],"timing":[{"text":"Art. 53 in its current wording dates from the Act of 15 February 2006, in force 1 July 2007 according to the Justel annotation; the Act of 1963 entered into force on 15 July 1963; text updated to 31 July 2026.","evidenceIds":["e4","e12","e13"]},{"text":"Criminal Code Book I enters into force on 1 September 2026 (art. 38 of the Act of 29 February 2024 introducing it, as amended). Art. 78 § 1 converts the special-law penalty for facts from that date; for facts before it the fine is instead increased by the surcharges applicable at the time of the facts under art. 1 of the Act of 5 March 1952.","evidenceIds":["e11","e7","e8"]}],"quantities":[{"text":"Penalty in the 1963 Act: imprisonment of eight days to three months and a fine of EUR 200 to 1,000, or one of these penalties.","evidenceIds":["e1"]},{"text":"Reading under Criminal Code Book I art. 78 § 1 for facts from 1 September 2026: art. 53 does not describe its penalty as a level 1 to 8; its maximum of three months' imprisonment falls under 8° (eight days to at most twelve months), so it is read as a level-1 penalty; the fine bounds are the special-law amounts multiplied by 8, which gives EUR 1,600 to 8,000 (own arithmetic). Under art. 78 § 6 the judge imposes no heavier penalty than the special law sets, and under § 3 an attempt is not punishable for penalties of 6° to 9°.","evidenceIds":["e5","e6","e7","e9","e10"]}],"limitations":["Passages: p-db7b54f9ea423c72f88ba466 (art. 53), p-cbb20bb88262eb4fdb5b50a1 (Justel header), criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (Book I art. 78) and p-f0803676ea34e8a468ce19c1 (art. 38, commencement).","Quoted from the Justel consolidation of the Act of 26 June 1963 establishing an Order of Architects (source order-of-architects-act-1963-06-26, Dutch, 'Inwerkingtreding : 15 juli 1963', text updated to 31 July 2026, 21 archived versions). Justel pages carry no version dates, so the check reports this proposition as UNDATED; amendments after 31 July 2026 were not verified. The extraction garbles some characters (é, ë, §, °) as U+FFFD; quotes stop before them.","Criminal Code Book I is read in the archived Justel text of the Act of 29 February 2024 introducing it (criminal-code-book-1-introduction-act-2024-02-29). Which level-1 penalties the judge may choose (Book I arts. 36 ff.) and the surcharge rate in force at the time of earlier facts (Act of 5 March 1952, archived as criminal-surcharges-act-1952-03-05) were not read for this record; no payable amount is computed beyond the multiplication by 8 that art. 78 states. The words 'één van deze twee straffen' are cut from the quote where the extraction garbles 'één'.","The Order's task under art. 2 to report every infringement of the laws and regulations protecting the architect's title and profession to the judicial authority (p-dd872e07c798716436ee401d) is context, not a condition of the offence; Constitutional Court judgment no. 31/2017 (lk-02ac03a7-a9e6-4d9a-aeb8-0ea53d99161f) reads art. 2 as letting the Order itself bring proceedings. The prohibition of art. 5 is lk-ee9340db-eb91-48f7-9aa7-a29517a19227 and the registration duty of art. 8 § 1 is lk-a9d52fd4-3b35-40e7-997e-3d24155b2ae4.","What design-and-build means for these rules is not settled by the text: the Act of 20 February 1939 makes the architect's profession incompatible with that of contractor (lk-a7163e7d-c744-4b58-a599-e08dcae2f116) and requires an architect for permit works (lk-6d292207-ef99-486d-8fdc-0b5d02c312dc, with the exemptions of lk-8ed02982-9ce2-4a39-8fc7-c392d497b816). The protected title is in lk-d381f601-52f4-4f51-a519-d5ce1a64a1a3. Staff of a construction or design-and-build company who draw up such plans are covered like anyone else; the text names no category of company.","Register: filed under REG-600e2dda-9c52-4d23-9743-554e20fddcca (contracts, insurance and handover) like the reviewed propositions on the Act of 20 February 1939; the review decisions on P1-111 to P1-115 found that no register entry clearly covers the protection of the architect's title and profession, so a fitting entry may be missing. That is for the register owner; no register was edited here.","For Flie: a company offering design-and-build could at most note on a project which registered architect drew the permit plans, as its own record; Flie never decides whether a plan needs an architect.","LR5 improvement 2026-12-16: split from the compound record lk-21bc765f-e615-4abd-a257-d3775ca82f8b, which two blind Opus initial reviews (run-lr5-opus-w10-3952-a and -b, package lp-39527d3e18ec24aaaafe1b52) found joined the art. 5 prohibition, the art. 8 § 1 registration duty, the art. 53 offence and the Order's art. 2 reporting task; this record states only the art. 53 offence and the civil liability of legal persons, with the penalty read under Criminal Code Book I art. 78 for facts from 1 September 2026. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-21bc765f-e615-4abd-a257-d3775ca82f8b","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 53 (offence of drawing up plans without registration; civil liability of legal persons)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e11"],"note":"The penalty levels in this record follow the new Criminal Code and the surcharges amended with it, both in force on 1 September 2026 (introductory Act to Book I, as amended). The underlying duties and offences are older. Earlier facts were punished under earlier penalty rules, which this date does not cover."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a9d52fd4-3b35-40e7-997e-3d24155b2ae4

- inputSha256: `96a24b16ded3081158eb375a6e56cc5f6dff98a792fe8670508dd33f173c7d12`
- dependencyDigests: `{}`
- passages: order-of-architects-act-1963-06-26/p-0e0b77ec88c859dc4b0fb49c (context), order-of-architects-act-1963-06-26/p-38975c63abf6b13b410af6ef (cited), order-of-architects-act-1963-06-26/p-b6a894a8c3275769186462cc (context), order-of-architects-act-1963-06-26/p-2dfd5aba76330a34938bb83b (context), order-of-architects-act-1963-06-26/p-cbb20bb88262eb4fdb5b50a1 (cited), order-of-architects-act-1963-06-26/p-a424a3175c5157e54d82a602 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9d52fd4-3b35-40e7-997e-3d24155b2ae4","kind":"obligation","title":"Order of Architects Act of 26 June 1963, art. 8 § 1 (Justel text updated to 31 July 2026): nationals of member states (states to which Directive 2005/36/EC applies) authorised to practise as architect under art. 1 of the Act of 20 February 1939, and third-country nationals authorised under art. 8 of that Act, who wish to practise and establish the seat of their activity in Belgium permanently or temporarily, must first apply to the competent council of the Order for entry on the roll or on the list of trainees, following art. 7; the same duty applies to the legal persons of art. 2 § 2 of the Act of 20 February 1939","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-38975c63abf6b13b410af6ef","quote":"Wanneer zij wensen het beroep uit te oefenen en, hetzij blijvend, hetzij tijdelijk, de zetel van hun activiteit in Belgi"},{"id":"e2","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-38975c63abf6b13b410af6ef","quote":"die gemachtigd zijn tot het uitoefenen van het beroep van architect krachtens artikel 1 van de wet van 20 februari 1939"},{"id":"e3","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-38975c63abf6b13b410af6ef","quote":"die gemachtigd zijn tot het uitoefenen van het beroep van architect in Belgi"},{"id":"e4","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-38975c63abf6b13b410af6ef","quote":"verplicht vooraf hun inschrijving op de tabel van de Orde of op de lijst van de stagiairs bij de bevoegde raad van de Orde aan te vragen"},{"id":"e5","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-38975c63abf6b13b410af6ef","quote":"overeenkomstig de in artikel 7 bepaalde voorschriften"},{"id":"e6","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-38975c63abf6b13b410af6ef","quote":"Die verplichting geldt eveneens voor de rechtspersonen bedoeld in artikel 2,"},{"id":"e7","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-38975c63abf6b13b410af6ef","quote":"zijn verplicht zich daartoe vooraf te doen machtigen door de raad van de Orde van het gebied waarin zij voornemens zijn hun activiteit uit te oefenen."},{"id":"e8","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-38975c63abf6b13b410af6ef","quote":"stellen zij de Orde van Architecten hiervan vooraf in kennis door middel van een schriftelijke verklaring"},{"id":"e9","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-cbb20bb88262eb4fdb5b50a1","quote":"Inwerkingtreding : 15 juli 1963"},{"id":"e10","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-cbb20bb88262eb4fdb5b50a1","quote":"tekstbijwerking tot 31-07-2026"},{"id":"e11","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-38975c63abf6b13b410af6ef","quote":"(4)<W 2024-05-03/40, art. 4, 021; Inwerkingtreding : 22-06-2024>"}],"actor":{"text":"Persons authorised to practise as architect under art. 1 (nationals of member states) or art. 8 (third-country nationals) of the Act of 20 February 1939 who wish to practise and establish their seat of activity in Belgium; and the legal persons of art. 2 § 2 of that Act.","evidenceIds":["e1","e2","e3","e6"]},"action":{"text":"Apply beforehand to the competent council of the Order for entry on the roll or the list of trainees, following the rules of art. 7.","evidenceIds":["e4","e5"]},"conditions":[{"text":"The person wishes to practise the profession and to establish the seat of the activity in Belgium, permanently or temporarily.","evidenceIds":["e1"]}],"exceptions":[{"text":"Art. 8 § 2 instead requires prior authorisation for a third-country national practising abroad who wishes to practise occasionally in Belgium, and a prior written declaration for a national of a member state providing temporary and occasional services; these persons are not covered by the § 1 application duty.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Before practising: the application is made beforehand ('vooraf'). The Act entered into force on 15 July 1963; art. 8 carries several later amendments according to the Justel annotations; text updated to 31 July 2026.","evidenceIds":["e4","e9","e10"]}],"limitations":["Passages: p-38975c63abf6b13b410af6ef (art. 8), p-cbb20bb88262eb4fdb5b50a1 (Justel header).","Quoted from the Justel consolidation of the Act of 26 June 1963 establishing an Order of Architects (source order-of-architects-act-1963-06-26, Dutch, 'Inwerkingtreding : 15 juli 1963', text updated to 31 July 2026, 21 archived versions). Justel pages carry no version dates, so the check reports this proposition as UNDATED; amendments after 31 July 2026 were not verified. The extraction garbles some characters (é, ë, §, °) as U+FFFD; quotes stop before them.","Art. 7 (the application procedure) and art. 2 § 2 of the Act of 20 February 1939 (which legal persons may practise) were not re-read for this record. The prohibition on practising without registration is art. 5 (lk-ee9340db-eb91-48f7-9aa7-a29517a19227); the offence of drawing up plans without registration is art. 53 (lk-a6059478-43a5-400a-9658-6b7ec5d20957).","What design-and-build means for these rules is not settled by the text: the Act of 20 February 1939 makes the architect's profession incompatible with that of contractor (lk-a7163e7d-c744-4b58-a599-e08dcae2f116) and requires an architect for permit works (lk-6d292207-ef99-486d-8fdc-0b5d02c312dc, with the exemptions of lk-8ed02982-9ce2-4a39-8fc7-c392d497b816). The protected title is in lk-d381f601-52f4-4f51-a519-d5ce1a64a1a3.","Register: filed under REG-600e2dda-9c52-4d23-9743-554e20fddcca (contracts, insurance and handover) like the reviewed propositions on the Act of 20 February 1939; the review decisions on P1-111 to P1-115 found that no register entry clearly covers the protection of the architect's title and profession, so a fitting entry may be missing. That is for the register owner; no register was edited here.","For Flie: a company offering design-and-build could at most note on a project which registered architect drew the permit plans, as its own record; Flie never decides whether a plan needs an architect.","LR5 improvement 2026-12-16: split from the compound record lk-21bc765f-e615-4abd-a257-d3775ca82f8b, which two blind Opus initial reviews (run-lr5-opus-w10-3952-a and -b, package lp-39527d3e18ec24aaaafe1b52) found joined the art. 5 prohibition, the art. 8 § 1 registration duty, the art. 53 offence and the Order's art. 2 reporting task; this record states only the art. 8 § 1 duty to apply for registration beforehand, including legal persons. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-21bc765f-e615-4abd-a257-d3775ca82f8b","evidenceIds":["e4","e6"],"note":"Atomic successor: art. 8 § 1 (duty to apply beforehand for entry on the roll or list of trainees)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e11"],"note":"Act of 26 June 1963, art. 8: latest marker is the Act of 3 May 2024, art. 4, in force on 22 June 2024. Later than strictly necessary: the main wording of § 1 dates from 11 August 2017 and art. 5 from 21 February 2009. Art. 7, only referred to, was amended from 10 August 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ee9340db-eb91-48f7-9aa7-a29517a19227

- inputSha256: `4a443963d3ba7f962d61fb6602289d4d00555a3533fb5194e7a73420e7146ca0`
- dependencyDigests: `{}`
- passages: order-of-architects-act-1963-06-26/p-0ed6c0c4cb759f69931e1f9d (context), order-of-architects-act-1963-06-26/p-37cbe24db9da2f18bc559084 (cited), order-of-architects-act-1963-06-26/p-4c27794ec4c2e08a8ecbeea1 (context), order-of-architects-act-1963-06-26/p-0e0b77ec88c859dc4b0fb49c (context), order-of-architects-act-1963-06-26/p-38975c63abf6b13b410af6ef (cited), order-of-architects-act-1963-06-26/p-b6a894a8c3275769186462cc (context), order-of-architects-act-1963-06-26/p-2dfd5aba76330a34938bb83b (context), order-of-architects-act-1963-06-26/p-cbb20bb88262eb4fdb5b50a1 (cited), order-of-architects-act-1963-06-26/p-a424a3175c5157e54d82a602 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee9340db-eb91-48f7-9aa7-a29517a19227","kind":"prohibition","title":"Order of Architects Act of 26 June 1963, art. 5 (Justel text updated to 31 July 2026): no one may practise the profession of architect in Belgium in any capacity unless entered on one of the rolls (tabellen) of the Order or on a list of trainees, or, for a person covered by art. 8 § 2, first or second paragraph (occasional practice by a third-country national after prior authorisation; temporary and occasional services by a national of a member state after a prior written declaration), having complied with that paragraph","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-37cbe24db9da2f18bc559084","quote":"het beroep van architect in welke hoedanigheid ook uitoefenen als hij niet op"},{"id":"e2","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-37cbe24db9da2f18bc559084","quote":"van de tabellen van de Orde of op een lijst van stagiairs is ingeschreven"},{"id":"e3","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-37cbe24db9da2f18bc559084","quote":"of indien hij niet heeft voldaan aan de bepalingen van het (eerste of tweede lid van "},{"id":"e4","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-37cbe24db9da2f18bc559084","quote":"W 2008-11-21/50, art. 5, 013; Inwerkingtreding : 21-02-2009"},{"id":"e5","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-38975c63abf6b13b410af6ef","quote":"zijn verplicht zich daartoe vooraf te doen machtigen door de raad van de Orde van het gebied waarin zij voornemens zijn hun activiteit uit te oefenen."},{"id":"e6","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-38975c63abf6b13b410af6ef","quote":"stellen zij de Orde van Architecten hiervan vooraf in kennis door middel van een schriftelijke verklaring"},{"id":"e7","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-38975c63abf6b13b410af6ef","quote":"Deze onderdanen worden door de Orde van Architecten ingeschreven in het register van de dienstverrichting."},{"id":"e8","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-cbb20bb88262eb4fdb5b50a1","quote":"Inwerkingtreding : 15 juli 1963"},{"id":"e9","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-cbb20bb88262eb4fdb5b50a1","quote":"tekstbijwerking tot 31-07-2026"},{"id":"e10","sourceId":"order-of-architects-act-1963-06-26","passageId":"p-38975c63abf6b13b410af6ef","quote":"(4)<W 2024-05-03/40, art. 4, 021; Inwerkingtreding : 22-06-2024>"}],"actor":{"text":"Anyone who practises the profession of architect in Belgium, in any capacity.","evidenceIds":["e1"]},"action":{"text":"Does not practise the profession of architect in Belgium without being entered on a roll of the Order or a list of trainees, or without complying with art. 8 § 2, first or second paragraph, where that paragraph applies.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Art. 8 § 2: a third-country national who practises abroad and wishes to practise occasionally in Belgium must first obtain authorisation from the council of the Order of the area concerned; a national of a member state who comes to Belgium for the first time to provide temporary and occasional services gives the Order a prior written declaration and is entered in the register of service provision. Art. 5 names compliance with art. 8 § 2, first or second paragraph, alongside entry on a roll or list.","evidenceIds":["e5","e6","e7","e3"]}],"timing":[{"text":"The Act entered into force on 15 July 1963; the reference to art. 8 in art. 5 was last amended by the Act of 21 November 2008, in force 21 February 2009 according to the Justel annotation; text updated to 31 July 2026.","evidenceIds":["e8","e9","e4"]}],"limitations":["Passages: p-37cbe24db9da2f18bc559084 (art. 5), p-38975c63abf6b13b410af6ef (art. 8), p-cbb20bb88262eb4fdb5b50a1 (Justel header).","Quoted from the Justel consolidation of the Act of 26 June 1963 establishing an Order of Architects (source order-of-architects-act-1963-06-26, Dutch, 'Inwerkingtreding : 15 juli 1963', text updated to 31 July 2026, 21 archived versions). Justel pages carry no version dates, so the check reports this proposition as UNDATED; amendments after 31 July 2026 were not verified. The extraction garbles some characters (é, ë, §, °) as U+FFFD; quotes stop before them.","Who may be entered on a roll (art. 8 § 1, lk-a9d52fd4-3b35-40e7-997e-3d24155b2ae4) and which works need an architect (Act of 20 February 1939) are separate records. The criminal offence of art. 53 (lk-a6059478-43a5-400a-9658-6b7ec5d20957) covers drawing up plans for which an architect's cooperation is legally required without registration, authorisation or during suspension; whether other breaches of art. 5 are criminally punishable was not researched. The word 'België' and 'één' are garbled in the extraction and not quoted.","What design-and-build means for these rules is not settled by the text: the Act of 20 February 1939 makes the architect's profession incompatible with that of contractor (lk-a7163e7d-c744-4b58-a599-e08dcae2f116) and requires an architect for permit works (lk-6d292207-ef99-486d-8fdc-0b5d02c312dc, with the exemptions of lk-8ed02982-9ce2-4a39-8fc7-c392d497b816). The protected title is in lk-d381f601-52f4-4f51-a519-d5ce1a64a1a3.","Register: filed under REG-600e2dda-9c52-4d23-9743-554e20fddcca (contracts, insurance and handover) like the reviewed propositions on the Act of 20 February 1939; the review decisions on P1-111 to P1-115 found that no register entry clearly covers the protection of the architect's title and profession, so a fitting entry may be missing. That is for the register owner; no register was edited here.","For Flie: a company offering design-and-build could at most note on a project which registered architect drew the permit plans, as its own record; Flie never decides whether a plan needs an architect.","LR5 improvement 2026-12-16: split from the compound record lk-21bc765f-e615-4abd-a257-d3775ca82f8b, which two blind Opus initial reviews (run-lr5-opus-w10-3952-a and -b, package lp-39527d3e18ec24aaaafe1b52) found joined the art. 5 prohibition, the art. 8 § 1 registration duty, the art. 53 offence and the Order's art. 2 reporting task; this record states only the art. 5 prohibition with the art. 8 § 2 routes for service providers. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-21bc765f-e615-4abd-a257-d3775ca82f8b","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 5 (prohibition on practising as an architect without registration)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e10"],"note":"Act of 26 June 1963, art. 8: latest marker is the Act of 3 May 2024, art. 4, in force on 22 June 2024. Later than strictly necessary: the main wording of § 1 dates from 11 August 2017 and art. 5 from 21 February 2009. Art. 7, only referred to, was amended from 10 August 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0449aa30-2e2b-4a11-9fec-35d0a74d18ad

- inputSha256: `10683f886db9c8cf55d51ce3c59eea2b509aa0c09d1d34ed05a9acd70c3cdaca`
- dependencyDigests: `{}`
- passages: pc124-basic-safety-cao-binding-2023-02-17/p-c7980e7aac062f34d613907a (context), pc124-basic-safety-cao-binding-2023-02-17/p-d66fa6fc9b939b184143b3e6 (cited), pc124-basic-safety-cao-binding-2023-02-17/p-c67938cd770fab8bc4ffd229 (context), pc124-basic-safety-cao-binding-2023-02-17/p-a43633d23f1dcaf078e8eba9 (cited), pc124-basic-safety-cao-binding-2023-02-17/p-7ef5f5aecb9df77b3b37590c (cited), pc124-basic-safety-cao-binding-2023-02-17/p-e9ec1e765e8492caca75ca2b (context), pc124-basic-safety-cao-binding-2023-02-17/p-16f45454e1bbba0147a397d8 (cited), pc124-basic-safety-cao-binding-2023-02-17/p-073fd42fb36d3093f47ed18f (context), pc124-basic-safety-cao-binding-2023-02-17/p-cafe608f19836975f51d89ce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0449aa30-2e2b-4a11-9fec-35d0a74d18ad","kind":"reference","title":"PC 124 basic safety CAO arts. 9-11: Constructiv's 8-hour sector-adapted basic safety course by trade group, content changes from 1 January, and the management committee decides how completion is proven","actor":{"text":"Constructiv and its management committee (art. 23 of the Constructiv statutes), for PC 124 employers and workers under the generally binding CAO.","evidenceIds":["e1","e10","e12"]},"action":{"text":"Constructiv develops an 8-hour basic safety training adapted to the sector with practical additions per trade group: shell construction, finishing, roofing, road construction, joinery, and other trades. The management committee may take further measures and in particular determines how completion of the basic safety training must be proven.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e9","e10"]},"timing":[{"text":"The management committee had to decide on the content within 3 months after the CAO entered into force (1 April 2022); later content changes enter into force on 1 January of the year following the change.","evidenceIds":["e11","e8","e13"]}],"quantities":[{"text":"Course duration 8 hours; six trade groups.","evidenceIds":["e1","e2","e7"]}],"limitations":["Research package rq-62b060c8e763d287cede15fa0015f2e7 (arts. 9 and 11). The CAO of 12 May 2022 (174204/CO/124) was made generally binding by the royal decree of 17 February 2023 (archived Gazette text, source pc124-basic-safety-cao-binding-2023-02-17); the CAO states entry into force on 1 April 2022 (art. 12). The archived Gazette page gives publication on 24 April 2023. The register notes binding effect from 24 April 2022 (Act of 5 December 1968, art. 32); that date was not verified here.","The CAO was amended by the CAO of 14 September 2023 (binding royal decree of 21 February 2024, in force 15 April 2023) and by the CAO of 19 March 2026 (binding royal decree of 3 September 2026: periodic refresher training), and the CAO of 26 June 2023 on working-time organisation adds an art. 8bis for Saturday students. Only the 2024 decree was read for this proposition; the 2026 amendment was not checked against this article.","Art. 10 (recognition of equivalent courses from sector-recognised training centres) is a context passage not cited. What the management committee has decided on proof of completion (e.g. a register or card) is not in the archived sources read; Flie should store the proof type the company records, not assume one. Not a duty on a Flie user by itself. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from pc124-basic-safety-cao-binding-2023-02-17 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-d66fa6fc9b939b184143b3e6","quote":"Art. 9. Constructiv wordt belast met het ontwikkelen van een basisveiligheidsopleiding met een duur van 8 uur."},{"id":"e2","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-d66fa6fc9b939b184143b3e6","quote":"- basisveiligheidsopleiding voor de ruwbouwberoepen;"},{"id":"e3","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-d66fa6fc9b939b184143b3e6","quote":"- basisveiligheidsopleiding voor de afwerkingsberoepen;"},{"id":"e4","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-d66fa6fc9b939b184143b3e6","quote":"- basisveiligheidsopleiding voor de dakwerkberoepen;"},{"id":"e5","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-d66fa6fc9b939b184143b3e6","quote":"- basisveiligheidsopleiding voor de wegenbouwberoepen;"},{"id":"e6","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-d66fa6fc9b939b184143b3e6","quote":"- basisveiligheidsopleiding voor de schrijnwerkberoepen;"},{"id":"e7","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-d66fa6fc9b939b184143b3e6","quote":"- basisveiligheidsopleiding voor niet hierboven vermelde beroepen."},{"id":"e8","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-d66fa6fc9b939b184143b3e6","quote":"Toekomstige en/of noodzakelijke aanpassingen aan de inhoud van deze opleidingen zullen steeds op 1 januari van het jaar volgend op de doorgevoerde aanpassingen in werking treden."},{"id":"e9","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-a43633d23f1dcaf078e8eba9","quote":"In het bijzonder is het aan dit comité om aan te geven hoe de voltooiing van deze basisveiligheidsopleiding zal moeten worden aangetoond."},{"id":"e10","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-a43633d23f1dcaf078e8eba9","quote":"is gemachtigd alle aanvullende maatregelen te nemen die niet in deze overeenkomst zijn vastgesteld, of deze nader te omschrijven."},{"id":"e11","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-d66fa6fc9b939b184143b3e6","quote":"moet binnen de 3 maanden na de inwerkingtreding van deze collectieve arbeidsovereenkomst een besluit nemen over de inhoud van deze basisveiligheidsopleiding."},{"id":"e12","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-16f45454e1bbba0147a397d8","quote":"Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e13","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-7ef5f5aecb9df77b3b37590c","quote":"Zij treedt in werking op 1 april 2022."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-01","evidenceIds":["e13"],"note":"The collective agreement of PC 124 of 12 May 2022 on basic safety training is in force from 1 April 2022 (art. 12). This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2923c245-9283-416e-a1dc-8292bf0b2186

- inputSha256: `63a55e7fede2e5476eef99c7f702f4176ae86441c8425ea807f0a9a1b8b34132`
- dependencyDigests: `{}`
- passages: pc124-basic-safety-cao-binding-2023-02-17/p-1c2fc0dd9fb7313422cb9af7 (context), pc124-basic-safety-cao-binding-2023-02-17/p-42e6e062171a3b447879a82f (cited), pc124-basic-safety-cao-binding-2023-02-17/p-abe992c504468f975cc8d216 (context), pc124-basic-safety-cao-binding-2023-02-17/p-08546f96345aea0ace976af8 (context), pc124-basic-safety-cao-binding-2023-02-17/p-3e3e7cc14ac054ace4ce94e7 (cited), pc124-basic-safety-cao-binding-2023-02-17/p-3e5edb304551f208e3752f96 (context), pc124-basic-safety-cao-binding-2023-02-17/p-e9ec1e765e8492caca75ca2b (context), pc124-basic-safety-cao-binding-2023-02-17/p-16f45454e1bbba0147a397d8 (cited), pc124-basic-safety-cao-binding-2023-02-17/p-073fd42fb36d3093f47ed18f (context), pc124-basic-safety-cao-binding-2023-02-17/p-a43633d23f1dcaf078e8eba9 (context), pc124-basic-safety-cao-binding-2023-02-17/p-7ef5f5aecb9df77b3b37590c (cited), pc124-basic-safety-cao-binding-2023-02-17/p-cafe608f19836975f51d89ce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2923c245-9283-416e-a1dc-8292bf0b2186","kind":"definition","title":"PC 124 basic safety training CAO of 12 May 2022 art. 3: definition of basic safety training (at least 8 hours) and the Constructiv list","actor":{"text":"PC 124 employers and the manual workers they employ; the Constructiv management committee (art. 23 of its statutes) for the list of qualifying trainings.","evidenceIds":["e5","e4"]},"action":{"text":"\"Basic safety training\" is a training that makes participants aware of the risks they may face on a construction site, from their own activity or from other construction activities nearby, and includes basic knowledge of statutory prevention principles, appropriate prevention measures and safe behaviour on site.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The Constructiv management committee draws up, validates and checks the list of basic safety trainings that meet these requirements.","evidenceIds":["e4"]}],"timing":[{"text":"CAO in force on 1 April 2022, made generally binding by the royal decree of 17 February 2023.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"Total duration of at least 8 hours.","evidenceIds":["e3"]}],"limitations":["Research package rq-62b060c8e763d287cede15fa0015f2e7. The CAO of 12 May 2022 (174204/CO/124) was made generally binding by the royal decree of 17 February 2023 (archived Gazette text, source pc124-basic-safety-cao-binding-2023-02-17); the CAO states entry into force on 1 April 2022 (art. 12). The archived Gazette page gives publication on 24 April 2023. The register notes binding effect from 24 April 2022 (Act of 5 December 1968, art. 32); that date was not verified here.","The CAO was amended by the CAO of 14 September 2023 (binding royal decree of 21 February 2024, in force 15 April 2023) and by the CAO of 19 March 2026 (binding royal decree of 3 September 2026: periodic refresher training), and the CAO of 26 June 2023 on working-time organisation adds an art. 8bis for Saturday students. Only the 2024 decree was read for this proposition; the 2026 amendment was not checked against this article.","Statutory basis outside the CAO: arts. 50bis to 50septies of the royal decree of 25 January 2001 on temporary or mobile construction sites (inserted by the royal decree of 7 April 2023, in force 15 April 2023) set a general basic-safety-training duty; the CAO is sector-specific. Flie may record certificate status and dates for advice only; it does not decide equivalence or block a worker. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from pc124-basic-safety-cao-binding-2023-02-17 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-42e6e062171a3b447879a82f","quote":"Art. 3. Onder \"basisveiligheidsopleiding\" wordt verstaan : een opleiding die bedoeld is om de deelnemers bewust te maken van de risico's waarmee zij op een bouwplaats kunnen worden geconfronteerd, ongeacht of deze risico's voortvloeien uit hun eigen activiteit dan wel uit andere bouwactiviteiten die in hun omgeving worden verricht."},{"id":"e2","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-42e6e062171a3b447879a82f","quote":"Ook basiskennis van de wettelijke preventieprincipes, de toepassing van aangepaste preventiemaatregelen en het veilig gedrag op een bouwplaats maken deel uit van deze basisveiligheidsopleiding."},{"id":"e3","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-42e6e062171a3b447879a82f","quote":"Deze opleiding moet een totale duur van ten minste 8 uur hebben."},{"id":"e4","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-42e6e062171a3b447879a82f","quote":"is belast met het opstellen, valideren en controleren van de lijst van basisveiligheidsopleidingen die voldoen aan de in het eerste lid van dit artikel vastgestelde eisen."},{"id":"e5","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-3e3e7cc14ac054ace4ce94e7","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen."},{"id":"e6","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-16f45454e1bbba0147a397d8","quote":"Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e7","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-7ef5f5aecb9df77b3b37590c","quote":"Zij treedt in werking op 1 april 2022."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-01","evidenceIds":["e7"],"note":"The collective agreement of PC 124 of 12 May 2022 on basic safety training is in force from 1 April 2022 (art. 12). This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-56295ff7-2ede-456e-8504-adf770c5602c

- inputSha256: `d0acab94273f383444b024d661d7ad142c8a5caaccddc06075c04100a214c69c`
- dependencyDigests: `{}`
- passages: pc124-basic-safety-cao-binding-2023-02-17/p-abe992c504468f975cc8d216 (context), pc124-basic-safety-cao-binding-2023-02-17/p-c97fa6069e0c752861bd8cb8 (cited), pc124-basic-safety-cao-binding-2023-02-17/p-abb01d0f12b8298090ad777c (cited), pc124-basic-safety-cao-binding-2023-02-17/p-e9ec1e765e8492caca75ca2b (context), pc124-basic-safety-cao-binding-2023-02-17/p-16f45454e1bbba0147a397d8 (cited), pc124-basic-safety-cao-binding-2023-02-17/p-073fd42fb36d3093f47ed18f (context), pc124-basic-safety-cao-binding-2023-02-17/p-a43633d23f1dcaf078e8eba9 (context), pc124-basic-safety-cao-binding-2023-02-17/p-7ef5f5aecb9df77b3b37590c (cited), pc124-basic-safety-cao-binding-2023-02-17/p-cafe608f19836975f51d89ce (context), pc124-basic-safety-cao-binding-2023-02-17/p-08546f96345aea0ace976af8 (context), pc124-basic-safety-cao-binding-2023-02-17/p-3e3e7cc14ac054ace4ce94e7 (cited), pc124-basic-safety-cao-binding-2023-02-17/p-3e5edb304551f208e3752f96 (context), pc124-basic-safety-cao-binding-2023-02-17/p-54e9b07bb94761a21a63fa0b (context), pc124-basic-safety-cao-binding-2023-02-17/p-8ac3abfd0ba41c0e74324dbd (context), pc124-basic-safety-cao-binding-2023-02-17/p-be96b5989740ebfad73651cb (cited), pc124-basic-safety-cao-binding-2023-02-17/p-c7980e7aac062f34d613907a (context), pc124-basic-safety-cao-binding-2024-02-21/p-f9a7648cdb89092beb297a46 (context), pc124-basic-safety-cao-binding-2024-02-21/p-c08b3b04c5ff1bf98a1fe0d0 (cited), pc124-basic-safety-cao-binding-2024-02-21/p-6ee794f8fcc2a2ba34ab52df (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-224633bbed8d3ab9f5692e2f (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-5564e5bcf0aaf1a7edf03b8c (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-19d76d8d6c7e89ed79ec3554 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-2041d9f2eef38fbfa6259bbb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-56295ff7-2ede-456e-8504-adf770c5602c","kind":"obligation","title":"PC 124 basic safety CAO art. 5: on other sites basic safety training (8 hours) by a competent internal person with the Constructiv programme, or by a recognised centre","actor":{"text":"PC 124 undertaking whose manual workers work on sites where a safety coordinator is not mandatory.","evidenceIds":["e1","e8"]},"action":{"text":"The basic safety training may be given internally by a competent internal person using the Constructiv training programme (to safeguard its quality, the internal prevention adviser is, where possible and applicable, one of the possible competent persons); an undertaking that will not or cannot organise it internally turns to a training centre recognised by the Constructiv management committee.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The internal training must meet arts. 3 and/or 9 of the CAO; Constructiv safeguards its quality.","evidenceIds":["e1","e5"]}],"exceptions":[{"text":"Workers who prove one of the art. 6 equivalences (as amended in 2023) meet the training duty; training followed in another EU country can be assimilated under art. 7, and a worker for whom neither applies follows the training under art. 4 or art. 5 as the site requires within the month after starting on a site (art. 7 § 3). Held in lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de, lk-178dea15-bd6a-4026-bab9-f6c81a58f637 and lk-9c22cd0e-38b7-4367-9da8-55d17be233e9.","evidenceIds":["e9","e10"]}],"timing":[{"text":"CAO in force 1 April 2022, generally binding by royal decree of 17 February 2023.","evidenceIds":["e6","e7"]},{"text":"Sector entrants follow the training if possible before starting work on the temporary or mobile site and in any case within the month after starting employment on a construction site (art. 8 as replaced from 15 April 2023, held in lk-a670ca14-5318-49a0-8a91-bf5046f3ce73); students employed on Saturdays within 5 working days of their work regime (art. 8bis, from 1 July 2023, held in lk-fafd84eb-d939-435e-84af-d1551e2fb517).","evidenceIds":["e11","e12"]}],"quantities":[{"text":"The internal training lasts at least 8 hours in total.","evidenceIds":["e3"]}],"limitations":["Research package rq-62b060c8e763d287cede15fa0015f2e7. The CAO of 12 May 2022 (174204/CO/124) was made generally binding by the royal decree of 17 February 2023 (archived Gazette text, source pc124-basic-safety-cao-binding-2023-02-17); the CAO states entry into force on 1 April 2022 (art. 12). The archived Gazette page gives publication on 24 April 2023. The register notes binding effect from 24 April 2022 (Act of 5 December 1968, art. 32); that date was not verified here.","The CAO was amended by the CAO of 14 September 2023 (binding royal decree of 21 February 2024, in force 15 April 2023) and by the CAO of 19 March 2026 (binding royal decree of 3 September 2026), and the CAO of 26 June 2023 on working-time organisation (binding royal decree of 25 December 2023, in force 1 July 2023) inserts an art. 8bis for Saturday students. The 2026 CAO, as annexed to the archived binding decree, only adds chapter IVbis (arts. 11/1 to 11/3: a refresher of the basic safety training every 10 years from 1 April 2026, held in lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209) and does not amend art. 5.","Statutory basis outside the CAO: arts. 50bis to 50septies of the royal decree of 25 January 2001 on temporary or mobile construction sites (inserted by the royal decree of 7 April 2023, in force 15 April 2023) set a general basic-safety-training duty; the CAO is sector-specific. Flie may record certificate status and dates for advice only; it does not decide equivalence or block a worker. No executable rule; empty collections do not imply absence.","Read with art. 4: the text implies that on these \"other\" sites workers also need basic safety training, but the operative duty is phrased through the training arrangements. Art. 50quater of the royal decree of 25 January 2001 (inserted by the royal decree of 7 April 2023, in force 15 April 2023) requires contractors to ensure the basic safety training is followed with organisers applying a quality-assurance system (passage p-33cb258f1f8e074dfe7b2d65 of source royal-decree-2001-01-25). The amending CAO of 14 September 2023 wrote this into art. 4 only, not art. 5; whether internal art. 5 training by a competent internal person meets art. 50quater is not stated in the texts read and is not decided here.","LR5 improvement 2026-12-11: exceptions and timing pointers added (art. 6 and 7 equivalences, art. 8 and 8bis entrant deadlines); the prevention-adviser wording aligned with the text ('one of the possible competent persons, where possible and applicable'); the unverified interaction with the royal decree replaced by the art. 50quater quality-assurance point, left open; the 2026 refresher CAO checked: it does not amend art. 5.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from pc124-basic-safety-cao-binding-2023-02-17 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-c97fa6069e0c752861bd8cb8","quote":"Art. 5. Voor de overige bouwplaatsen ontwikkelt Constructiv een opleidingsprogramma voor de in artikel 1 bedoelde bedrijven om een bevoegde interne persoon in staat te stellen een basisveiligheidsopleiding te geven die voldoet aan de voorwaarden gesteld bij artikelen 3 en/of 9 van deze overeenkomst."},{"id":"e2","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-c97fa6069e0c752861bd8cb8","quote":"is de interne preventieadviseur, daar waar mogelijk en van toepassing,"},{"id":"e3","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-c97fa6069e0c752861bd8cb8","quote":"Deze interne basisveiligheidsopleiding, die wordt verzorgd door een bevoegde interne persoon, met behulp van het opleidingsprogramma zoals bedoeld in het eerste lid, moet een totale duur van ten minste 8 uur hebben."},{"id":"e4","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-c97fa6069e0c752861bd8cb8","quote":"Een onderneming bedoeld bij artikel 1 die deze basisveiligheidsopleidingen niet intern wil of kan organiseren, richt zich tot een opleidingscentrum erkend door het beheerscomité bedoeld bij artikel 23 van de statuten van Constructiv."},{"id":"e5","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-c97fa6069e0c752861bd8cb8","quote":"In elk geval zal de kwaliteit van de basisveiligheidsopleiding door Constructiv worden gevrijwaard."},{"id":"e6","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-16f45454e1bbba0147a397d8","quote":"Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e7","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-7ef5f5aecb9df77b3b37590c","quote":"Zij treedt in werking op 1 april 2022."},{"id":"e8","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-3e3e7cc14ac054ace4ce94e7","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen."},{"id":"e9","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-abb01d0f12b8298090ad777c","quote":"Art. 6. De bij artikel 1 van deze overeenkomst bedoelde arbeiders voldoen aan de verplichting een basisveiligheidsopleiding te hebben gevolgd indien ze het bewijs leveren dat :"},{"id":"e10","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-be96b5989740ebfad73651cb","quote":"Naargelang het geval wordt deze basisveiligheidsopleiding verstrekt volgens de regels van artikel 4"},{"id":"e11","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-c08b3b04c5ff1bf98a1fe0d0","quote":"\"Vanaf 15 april 2023, zullen de sector intreders de basisveiligheidsopleiding gevolgd moeten hebben indien mogelijk vooraleer de werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van de maand die volgt op het begin van hun tewerkstelling op een bouwplaats.\""},{"id":"e12","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-5564e5bcf0aaf1a7edf03b8c","quote":"Voor de studenten die op zaterdag worden tewerkgesteld conform de regels bepaald door artikel 53bis van de collectieve arbeidsovereenkomst van 22 december 2005 - Arbeidstijdorganisatie, moet de basisveiligheidsopleiding gevolgd worden binnen de 5 werkdagen zoals door bepaald door het arbeidsregime van deze student, onverminderd de bepalingen van het koninklijk besluit van 7 april 2023"},{"id":"e13","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-19d76d8d6c7e89ed79ec3554","quote":"Ze treedt in werking op 1 juli 2023."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-01","evidenceIds":["e13","e12"],"note":"Latest start among the parts: the exception for students working on Saturdays rests on the PC 124 agreement of 26 June 2023, in force on 1 July 2023. The core rule applies from 1 April 2022 and the rule for new entrants from 15 April 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f

- inputSha256: `a498ac4b961a10437c1197041743e2fc76d16d298e2f4c67feb3e72b7a754793`
- dependencyDigests: `{}`
- passages: pc124-basic-safety-cao-binding-2023-02-17/p-42e6e062171a3b447879a82f (context), pc124-basic-safety-cao-binding-2023-02-17/p-abe992c504468f975cc8d216 (cited), pc124-basic-safety-cao-binding-2023-02-17/p-c97fa6069e0c752861bd8cb8 (context), pc124-basic-safety-cao-binding-2024-02-21/p-53446c0a1c721871eb1c1e9d (context), pc124-basic-safety-cao-binding-2024-02-21/p-e93b822744bb31839a0ecbea (cited), pc124-basic-safety-cao-binding-2024-02-21/p-c3964d893c86fb56cd8f344a (context), pc124-basic-safety-cao-binding-2024-02-21/p-dad394501340f0f18b9483f7 (context), pc124-basic-safety-cao-binding-2024-02-21/p-bc4991cfb8ef381c0eb2008e (cited), pc124-basic-safety-cao-binding-2024-02-21/p-6fe461a171376d6f6283c0a6 (context), pc124-basic-safety-cao-binding-2023-02-17/p-e9ec1e765e8492caca75ca2b (context), pc124-basic-safety-cao-binding-2023-02-17/p-16f45454e1bbba0147a397d8 (cited), pc124-basic-safety-cao-binding-2023-02-17/p-073fd42fb36d3093f47ed18f (context), pc124-basic-safety-cao-binding-2023-02-17/p-a43633d23f1dcaf078e8eba9 (context), pc124-basic-safety-cao-binding-2023-02-17/p-7ef5f5aecb9df77b3b37590c (cited), pc124-basic-safety-cao-binding-2023-02-17/p-cafe608f19836975f51d89ce (context), pc124-basic-safety-cao-binding-2023-02-17/p-08546f96345aea0ace976af8 (context), pc124-basic-safety-cao-binding-2023-02-17/p-3e3e7cc14ac054ace4ce94e7 (cited), pc124-basic-safety-cao-binding-2023-02-17/p-3e5edb304551f208e3752f96 (context), pc124-basic-safety-cao-binding-2024-02-21/p-f9a7648cdb89092beb297a46 (context), pc124-basic-safety-cao-binding-2024-02-21/p-c08b3b04c5ff1bf98a1fe0d0 (cited), pc124-basic-safety-cao-binding-2024-02-21/p-6ee794f8fcc2a2ba34ab52df (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-224633bbed8d3ab9f5692e2f (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-5564e5bcf0aaf1a7edf03b8c (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-19d76d8d6c7e89ed79ec3554 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-2041d9f2eef38fbfa6259bbb (context), pc124-basic-safety-cao-binding-2023-02-17/p-8ac3abfd0ba41c0e74324dbd (context), pc124-basic-safety-cao-binding-2023-02-17/p-be96b5989740ebfad73651cb (cited), pc124-basic-safety-cao-binding-2023-02-17/p-c7980e7aac062f34d613907a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f","kind":"obligation","title":"PC 124 basic safety CAO art. 4: on sites requiring a safety coordinator every worker needs basic VCA or equivalent training at a recognised centre (quality assurance added 2023)","actor":{"text":"PC 124 employers whose manual workers work on a construction site where a safety coordinator is mandatory.","evidenceIds":["e1","e8"]},"action":{"text":"All their manual workers must have completed a basic VCA training or an equivalent training meeting art. 3 (at least 8 hours), at a training centre recognised by the Constructiv management committee.","evidenceIds":["e1"]},"conditions":[{"text":"Only on sites where a safety coordinator is mandatory under the Welfare at Work Code and the royal decree of 25 January 2001 on temporary or mobile construction sites.","evidenceIds":["e1","e2"]},{"text":"From the 2023 amendment: the recognised training centres must apply a quality-assurance system in accordance with art. 50quater of the royal decree of 25 January 2001.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Equivalences and exemptions are in art. 6 and 7 (separate propositions).","evidenceIds":["e1"]}],"timing":[{"text":"CAO in force 1 April 2022 (binding royal decree of 17 February 2023); quality-assurance addition in force 15 April 2023 (CAO of 14 September 2023, binding royal decree of 21 February 2024).","evidenceIds":["e5","e6","e7"]},{"text":"The duty is not immediate for every worker: sector entrants follow the training if possible before starting work on the temporary or mobile site and in any case within the month after starting employment on a construction site (art. 8 as replaced from 15 April 2023, held in lk-a670ca14-5318-49a0-8a91-bf5046f3ce73); students employed on Saturdays within 5 working days of their work regime (art. 8bis, from 1 July 2023, held in lk-fafd84eb-d939-435e-84af-d1551e2fb517); a worker whose training in another EU country is not assimilated and who cannot invoke an art. 6 equivalence within the month after starting on a site (art. 7 § 3, held in lk-9c22cd0e-38b7-4367-9da8-55d17be233e9).","evidenceIds":["e9","e10","e11","e12"]}],"limitations":["Research packages rq-62b060c8e763d287cede15fa0015f2e7 and rq-f6be660d2d75e722a1996b9f13fd2686 (art. 3 of the amending CAO). The CAO of 12 May 2022 (174204/CO/124) was made generally binding by the royal decree of 17 February 2023 (archived Gazette text, source pc124-basic-safety-cao-binding-2023-02-17); the CAO states entry into force on 1 April 2022 (art. 12). The archived Gazette page gives publication on 24 April 2023. The register notes binding effect from 24 April 2022 (Act of 5 December 1968, art. 32); that date was not verified here.","The CAO was amended by the CAO of 14 September 2023 (binding royal decree of 21 February 2024, in force 15 April 2023) and by the CAO of 19 March 2026 (binding royal decree of 3 September 2026), and the CAO of 26 June 2023 on working-time organisation (binding royal decree of 25 December 2023, in force 1 July 2023) inserts an art. 8bis for Saturday students. The 2026 CAO, as annexed to the archived binding decree, only adds chapter IVbis (arts. 11/1 to 11/3: a refresher of the basic safety training every 10 years from 1 April 2026, held in lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209) and does not amend art. 4.","Statutory basis outside the CAO: arts. 50bis to 50septies of the royal decree of 25 January 2001 on temporary or mobile construction sites (inserted by the royal decree of 7 April 2023, in force 15 April 2023) set a general basic-safety-training duty; the CAO is sector-specific. Flie may record certificate status and dates for advice only; it does not decide equivalence or block a worker. No executable rule; empty collections do not imply absence.","Whether a site legally requires a safety coordinator depends on the royal decree of 25 January 2001 and is not determined here. Evidence e5 (art. 7 of the amending CAO) is a context passage outside the packages.","LR5 improvement 2026-12-11: timing pointers added for the sector-entrant deadline (art. 8 as replaced), the Saturday-student deadline (art. 8bis) and the art. 7 § 3 one-month deadline, so the record does not read as requiring completed training from the first day; the 2026 refresher CAO checked: it does not amend art. 4.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from pc124-basic-safety-cao-binding-2023-02-17 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-abe992c504468f975cc8d216","quote":"moeten op bouwplaatsen waar een veiligheidscoördinator verplicht is alle arbeiders van de bedrijven bedoeld bij artikel 1 van deze collectieve arbeidsovereenkomst een basisopleiding VCA of een gelijkwaardige opleiding gevolgd hebben die voldoet aan de voorwaarden gesteld bij artikel 3 van deze overeenkomst in een opleidingscentrum dat erkend is door het beheerscomité bedoeld bij artikel 23 van de statuten van Constructiv."},{"id":"e2","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-abe992c504468f975cc8d216","quote":"Art. 4. Overeenkomstig de bepalingen die staan in de Codex Welzijn op het werk en het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke en mobiele bouwplaatsen"},{"id":"e3","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-e93b822744bb31839a0ecbea","quote":"Art. 3. Artikel 4 van de collectieve arbeidsovereenkomst van 12 mei 2022 wordt door volgende bepaling vervolledigd :"},{"id":"e4","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-e93b822744bb31839a0ecbea","quote":"\"Conform artikel 50quater van het koninklijk besluit van 25 januari 2001, moeten de door vorige lid geviseerde opleidingscentra een kwaliteitsborgingssysteem toepassen.\"."},{"id":"e5","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-bc4991cfb8ef381c0eb2008e","quote":"Zij treedt in werking op 15 april 2023."},{"id":"e6","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-16f45454e1bbba0147a397d8","quote":"Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e7","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-7ef5f5aecb9df77b3b37590c","quote":"Zij treedt in werking op 1 april 2022."},{"id":"e8","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-3e3e7cc14ac054ace4ce94e7","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen."},{"id":"e9","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-c08b3b04c5ff1bf98a1fe0d0","quote":"\"Vanaf 15 april 2023, zullen de sector intreders de basisveiligheidsopleiding gevolgd moeten hebben indien mogelijk vooraleer de werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van de maand die volgt op het begin van hun tewerkstelling op een bouwplaats.\""},{"id":"e10","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-5564e5bcf0aaf1a7edf03b8c","quote":"Voor de studenten die op zaterdag worden tewerkgesteld conform de regels bepaald door artikel 53bis van de collectieve arbeidsovereenkomst van 22 december 2005 - Arbeidstijdorganisatie, moet de basisveiligheidsopleiding gevolgd worden binnen de 5 werkdagen zoals door bepaald door het arbeidsregime van deze student, onverminderd de bepalingen van het koninklijk besluit van 7 april 2023"},{"id":"e11","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-19d76d8d6c7e89ed79ec3554","quote":"Ze treedt in werking op 1 juli 2023."},{"id":"e12","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-be96b5989740ebfad73651cb","quote":"moet een basisveiligheidsopleiding die voldoet aan de voorwaarden van deze overeenkomst door de werknemer worden gevolgd binnen de maand die volgt op het begin van de tewerkstelling op een bouwplaats."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-01","evidenceIds":["e11"],"note":"The PC 124 agreement of 26 June 2023 on the organisation of working time is in force from 1 July 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a670ca14-5318-49a0-8a91-bf5046f3ce73

- inputSha256: `d0c3e2a1dd482f97e854c81b3832e3a94ea0db7f0d33b1235beaf82ca58b2eb5`
- dependencyDigests: `{}`
- passages: pc124-basic-safety-cao-binding-2023-02-17/p-be96b5989740ebfad73651cb (context), pc124-basic-safety-cao-binding-2023-02-17/p-c7980e7aac062f34d613907a (cited), pc124-basic-safety-cao-binding-2023-02-17/p-d66fa6fc9b939b184143b3e6 (context), pc124-basic-safety-cao-binding-2024-02-21/p-f9a7648cdb89092beb297a46 (context), pc124-basic-safety-cao-binding-2024-02-21/p-c08b3b04c5ff1bf98a1fe0d0 (cited), pc124-basic-safety-cao-binding-2024-02-21/p-6ee794f8fcc2a2ba34ab52df (cited), pc124-basic-safety-cao-binding-2024-02-21/p-dad394501340f0f18b9483f7 (context), pc124-basic-safety-cao-binding-2024-02-21/p-bc4991cfb8ef381c0eb2008e (cited), pc124-basic-safety-cao-binding-2024-02-21/p-6fe461a171376d6f6283c0a6 (context), pc124-basic-safety-cao-binding-2023-02-17/p-e9ec1e765e8492caca75ca2b (context), pc124-basic-safety-cao-binding-2023-02-17/p-16f45454e1bbba0147a397d8 (cited), pc124-basic-safety-cao-binding-2023-02-17/p-073fd42fb36d3093f47ed18f (context), pc124-basic-safety-cao-binding-2023-02-17/p-08546f96345aea0ace976af8 (context), pc124-basic-safety-cao-binding-2023-02-17/p-3e3e7cc14ac054ace4ce94e7 (cited), pc124-basic-safety-cao-binding-2023-02-17/p-3e5edb304551f208e3752f96 (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-224633bbed8d3ab9f5692e2f (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-5564e5bcf0aaf1a7edf03b8c (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-19d76d8d6c7e89ed79ec3554 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-2041d9f2eef38fbfa6259bbb (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-2508c7e43975513fcf6270e4 (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-9afaa515fc4c689bd0e3cc7a (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-4ff111a395ef8108b12423c4 (context), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-basic-safety-cao-binding-2023-02-17/p-c97fa6069e0c752861bd8cb8 (context), pc124-basic-safety-cao-binding-2023-02-17/p-abb01d0f12b8298090ad777c (cited), pc124-basic-safety-cao-binding-2023-02-17/p-54e9b07bb94761a21a63fa0b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a670ca14-5318-49a0-8a91-bf5046f3ce73","kind":"deadline","title":"PC 124 basic safety CAO art. 8 (as amended 2023): sector entrants follow basic safety training before starting on site if possible, in any case within one month","actor":{"text":"Sector entrant (new manual worker in the construction sector) employed by a PC 124 employer.","evidenceIds":["e1","e5","e9"]},"action":{"text":"From 15 April 2023 the sector entrant must have followed the basic safety training, if possible before starting work on the temporary or mobile construction site, and in any case within the month after the start of employment on a construction site.","evidenceIds":["e4","e5"]},"exceptions":[{"text":"Agency workers remain subject in full to art. 3 of the PC 124 agency-work CAO of 4 December 2014 (made generally binding by royal decree of 26 October 2015), under which the user ensures that the agency worker can show a certificate (safety passport) of a safety training of at least 16 hours.","evidenceIds":["e3","e14"]},{"text":"Students employed on Saturdays under art. 53bis of the working-time CAO of 22 December 2005: from 1 July 2023 the basic safety training must be followed within 5 working days as set by the student's work regime, without prejudice to the royal decree of 7 April 2023 (art. 8bis, inserted in the same chapter III on sector entrants by art. 7 of the CAO of 26 June 2023, made generally binding by royal decree of 25 December 2023). The rule is held in lk-fafd84eb-d939-435e-84af-d1551e2fb517.","evidenceIds":["e10","e11","e12","e13"]},{"text":"Workers who prove one of the art. 6 equivalences (as amended in 2023) meet the training duty; training followed in another EU country can be assimilated under art. 7 (held in lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de and lk-178dea15-bd6a-4026-bab9-f6c81a58f637).","evidenceIds":["e15"]}],"timing":[{"text":"Original rule (art. 8, first and second paragraphs, before 15 April 2023): training within the month after the start of employment on site, or by 30 September at the latest if employment started in July or August. The first paragraph lapses and the second is replaced from 15 April 2023.","evidenceIds":["e1","e2","e4","e6","e7"]},{"text":"CAO of 12 May 2022 made generally binding by royal decree of 17 February 2023; amendment in force 15 April 2023 (binding royal decree of 21 February 2024).","evidenceIds":["e8","e7"]}],"quantities":[{"text":"One month after the start of employment on a construction site.","evidenceIds":["e5"]}],"limitations":["Research packages rq-62b060c8e763d287cede15fa0015f2e7 (art. 8) and rq-f6be660d2d75e722a1996b9f13fd2686 (amending art. 5 § 1); e6 and e7 are context passages outside the packages. The CAO of 12 May 2022 (174204/CO/124) was made generally binding by the royal decree of 17 February 2023 (archived Gazette text, source pc124-basic-safety-cao-binding-2023-02-17); the CAO states entry into force on 1 April 2022 (art. 12). The archived Gazette page gives publication on 24 April 2023. The register notes binding effect from 24 April 2022 (Act of 5 December 1968, art. 32); that date was not verified here.","The CAO was amended by the CAO of 14 September 2023 (binding royal decree of 21 February 2024, in force 15 April 2023) and by the CAO of 19 March 2026 (binding royal decree of 3 September 2026), and the CAO of 26 June 2023 on working-time organisation (binding royal decree of 25 December 2023, in force 1 July 2023) inserts an art. 8bis for Saturday students. The 2026 CAO, as annexed to the archived binding decree, only adds chapter IVbis (arts. 11/1 to 11/3: a refresher of the basic safety training every 10 years from 1 April 2026, held in lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209) and does not amend art. 8.","Statutory basis outside the CAO: arts. 50bis to 50septies of the royal decree of 25 January 2001 on temporary or mobile construction sites (inserted by the royal decree of 7 April 2023, in force 15 April 2023) set a general basic-safety-training duty; the CAO is sector-specific. Flie may record certificate status and dates for advice only; it does not decide equivalence or block a worker. No executable rule; empty collections do not imply absence.","The July/August exception (e2) was in the second paragraph that the 2023 amendment replaced; on this reading it no longer applies from 15 April 2023. \"Sector entrant\" is not defined in the passages read. How the 5-working-day period of art. 8bis relates to the one-month period for a Saturday student (which ends first, and whether the one-month rule still applies to them) is not stated in the text and is not decided here.","LR5 improvement 2026-12-11: art. 8bis (Saturday students, 5 working days, in force 1 July 2023) added as an exception from the archived binding text of the CAO of 26 June 2023 instead of the earlier 'not read' note; the 16-hour safety passport now cites art. 3 of the binding agency-work CAO; a pointer to the art. 6 and 7 equivalences added; the 2026 refresher CAO checked: it does not amend art. 8.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from pc124-basic-safety-cao-binding-2023-02-17 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-c7980e7aac062f34d613907a","quote":"Art. 8. Vanaf de bij artikel 13 vastgestelde datum zullen de sectorintreders de basisveiligheidsopleiding moeten hebben gevolgd binnen de maand die volgt op het begin van hun tewerkstelling op een bouwplaats."},{"id":"e2","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-c7980e7aac062f34d613907a","quote":"In afwijking van vorig lid, wanneer het begin van de tewerkstelling op de bouwplaats plaats grijpt in de maanden juli of augustus, moet de basisveiligheidsopleiding ten laatste op 30 september gevolgd zijn."},{"id":"e3","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-c7980e7aac062f34d613907a","quote":"Deze bepaling doet geen afbreuk aan de regels die staan bij artikel 3 van de collectieve arbeidsovereenkomst van 4 december 2014 tot vaststelling van de voorwaarden en modaliteiten van uitzendarbeid in het bouwbedrijf (registratienr. 125614/CO/124) die integraal van toepassing blijven."},{"id":"e4","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-c08b3b04c5ff1bf98a1fe0d0","quote":"Art. 5. § 1. Tweede lid van artikel 8 van de collectieve arbeidsovereenkomst van 12 mei 2022 wordt door volgende bepaling vervangen :"},{"id":"e5","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-c08b3b04c5ff1bf98a1fe0d0","quote":"\"Vanaf 15 april 2023, zullen de sector intreders de basisveiligheidsopleiding gevolgd moeten hebben indien mogelijk vooraleer de werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van de maand die volgt op het begin van hun tewerkstelling op een bouwplaats.\"."},{"id":"e6","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-6ee794f8fcc2a2ba34ab52df","quote":"§ 2. Eerste lid van artikel 8 vervalt op 15 april 2023."},{"id":"e7","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-bc4991cfb8ef381c0eb2008e","quote":"Zij treedt in werking op 15 april 2023."},{"id":"e8","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-16f45454e1bbba0147a397d8","quote":"Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e9","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-3e3e7cc14ac054ace4ce94e7","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen."},{"id":"e10","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-5564e5bcf0aaf1a7edf03b8c","quote":"Een artikel 8bis wordt in hoofdstuk III (Specifieke bepalingen voor sectorintreders) van de collectieve arbeidsovereenkomst van 12 mei 2022 - Basisveiligheidsopleidingen toegevoegd."},{"id":"e11","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-5564e5bcf0aaf1a7edf03b8c","quote":"Voor de studenten die op zaterdag worden tewerkgesteld conform de regels bepaald door artikel 53bis van de collectieve arbeidsovereenkomst van 22 december 2005 - Arbeidstijdorganisatie, moet de basisveiligheidsopleiding gevolgd worden binnen de 5 werkdagen zoals door bepaald door het arbeidsregime van deze student, onverminderd de bepalingen van het koninklijk besluit van 7 april 2023"},{"id":"e12","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-19d76d8d6c7e89ed79ec3554","quote":"Ze treedt in werking op 1 juli 2023."},{"id":"e13","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-9afaa515fc4c689bd0e3cc7a","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e14","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur."},{"id":"e15","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-abb01d0f12b8298090ad777c","quote":"Art. 6. De bij artikel 1 van deze overeenkomst bedoelde arbeiders voldoen aan de verplichting een basisveiligheidsopleiding te hebben gevolgd indien ze het bewijs leveren dat :"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-01","evidenceIds":["e12"],"note":"Latest start among the parts: the PC 124 agreement of 26 June 2023 on the organisation of working time, in force from 1 July 2023. The core rule on basic safety training for new entrants applies from 15 April 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de

- inputSha256: `e4ffefcf21e0f61947ea50461140e4452cfc3a51deb8293843265608401bce46`
- dependencyDigests: `{}`
- passages: pc124-basic-safety-cao-binding-2023-02-17/p-c97fa6069e0c752861bd8cb8 (context), pc124-basic-safety-cao-binding-2023-02-17/p-abb01d0f12b8298090ad777c (cited), pc124-basic-safety-cao-binding-2023-02-17/p-54e9b07bb94761a21a63fa0b (context), pc124-basic-safety-cao-binding-2024-02-21/p-e93b822744bb31839a0ecbea (context), pc124-basic-safety-cao-binding-2024-02-21/p-c3964d893c86fb56cd8f344a (cited), pc124-basic-safety-cao-binding-2024-02-21/p-f9a7648cdb89092beb297a46 (cited), pc124-basic-safety-cao-binding-2024-02-21/p-c08b3b04c5ff1bf98a1fe0d0 (context), pc124-basic-safety-cao-binding-2023-02-17/p-e9ec1e765e8492caca75ca2b (context), pc124-basic-safety-cao-binding-2023-02-17/p-16f45454e1bbba0147a397d8 (cited), pc124-basic-safety-cao-binding-2023-02-17/p-073fd42fb36d3093f47ed18f (context), pc124-basic-safety-cao-binding-2023-02-17/p-a43633d23f1dcaf078e8eba9 (context), pc124-basic-safety-cao-binding-2023-02-17/p-7ef5f5aecb9df77b3b37590c (cited), pc124-basic-safety-cao-binding-2023-02-17/p-cafe608f19836975f51d89ce (context), pc124-basic-safety-cao-binding-2024-02-21/p-dad394501340f0f18b9483f7 (context), pc124-basic-safety-cao-binding-2024-02-21/p-bc4991cfb8ef381c0eb2008e (cited), pc124-basic-safety-cao-binding-2024-02-21/p-6fe461a171376d6f6283c0a6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de","kind":"exception","title":"PC 124 basic safety CAO art. 6 (as amended in 2023): equivalences — valid VCA, Constructiv certificate, 5 years in construction in the last 10 years, validated training, agency CAO art. 3","actor":{"text":"Manual worker of a PC 124 employer subject to the basic-safety-training duty.","evidenceIds":["e1"]},"action":{"text":"Meets the duty to have followed basic safety training if the worker proves any one of: a valid VCA certificate; a certificate issued or validated by Constructiv showing an art. 3-compliant training; at least 5 years of construction experience in the last 10 years (originally 15 years); a Constructiv-validated construction safety training; or compliance with art. 3 of the PC 124 agency-work CAO of 4 December 2014.","evidenceIds":["e1","e2","e3","e5","e6","e7","e8"]},"conditions":[{"text":"The worker must provide proof (bewijs) of the ground relied on.","evidenceIds":["e1"]}],"exceptions":[{"text":"From 15 April 2023, workers who met the old experience criterion (5 years within 15) but not the new one (5 years within 10) must follow a basic safety training.","evidenceIds":["e9","e12"]}],"timing":[{"text":"Original art. 6 in force 1 April 2022; experience bullet replaced with effect from 15 April 2023 by the CAO of 14 September 2023 (binding royal decree of 21 February 2024).","evidenceIds":["e10","e11","e7","e12"]}],"quantities":[{"text":"Experience threshold: at least 5 years in the construction sector within the last 10 years (before 15 April 2023: within the last 15 years).","evidenceIds":["e4","e8"]}],"limitations":["Research packages rq-62b060c8e763d287cede15fa0015f2e7 (art. 6) and rq-f6be660d2d75e722a1996b9f13fd2686 (amending art. 4). The CAO of 12 May 2022 (174204/CO/124) was made generally binding by the royal decree of 17 February 2023 (archived Gazette text, source pc124-basic-safety-cao-binding-2023-02-17); the CAO states entry into force on 1 April 2022 (art. 12). The archived Gazette page gives publication on 24 April 2023. The register notes binding effect from 24 April 2022 (Act of 5 December 1968, art. 32); that date was not verified here.","The CAO was amended by the CAO of 14 September 2023 (binding royal decree of 21 February 2024, in force 15 April 2023) and by the CAO of 19 March 2026 (binding royal decree of 3 September 2026: periodic refresher training), and the CAO of 26 June 2023 on working-time organisation adds an art. 8bis for Saturday students. Only the 2024 decree was read for this proposition; the 2026 amendment was not checked against this article.","Statutory basis outside the CAO: arts. 50bis to 50septies of the royal decree of 25 January 2001 on temporary or mobile construction sites (inserted by the royal decree of 7 April 2023, in force 15 April 2023) set a general basic-safety-training duty; the CAO is sector-specific. Flie may record certificate status and dates for advice only; it does not decide equivalence or block a worker. No executable rule; empty collections do not imply absence.","Evidence e4 is the original (superseded) 15-year wording, kept to show the change. Whether the statutory regime (royal decree of 25 January 2001, art. 50bis-50septies) accepts the same equivalences, and how experience must be proven, were not verified; art. 11 leaves proof of completion to the Constructiv management committee. The CAO of 19 March 2026 (archived, source pc124-safety-cao-binding-2026-09-03) leaves art. 6 itself unchanged but its new art. 11/1 § 3 makes the 10-year refresher also apply to workers who meet the duty through an art. 6 equivalence (first refresher by 31 December 2035 for those who entered the sector before 1 April 2026)."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-abb01d0f12b8298090ad777c","quote":"Art. 6. De bij artikel 1 van deze overeenkomst bedoelde arbeiders voldoen aan de verplichting een basisveiligheidsopleiding te hebben gevolgd indien ze het bewijs leveren dat :"},{"id":"e2","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-abb01d0f12b8298090ad777c","quote":"- ze reeds in het bezit zijn van een geldig VCAcertificaat; of"},{"id":"e3","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-abb01d0f12b8298090ad777c","quote":"- dat ze reeds in het bezit zijn van een door Constructiv afgegeven of gevalideerd getuigschrift waaruit blijkt dat de gevolgde basisveiligheidsopleiding voldoet aan de voorwaarden bepaald door artikel 3 van deze overeenkomst; of"},{"id":"e4","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-abb01d0f12b8298090ad777c","quote":"- ze in de afgelopen 15 jaar ten minste 5 jaar ervaring in de bouwsector hebben opgedaan; of"},{"id":"e5","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-abb01d0f12b8298090ad777c","quote":"- ze reeds een door Constructiv gevalideerde veiligheidsopleiding voor de bouw hebben gevolgd; of"},{"id":"e6","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-abb01d0f12b8298090ad777c","quote":"- ze voldoen aan de voorwaarden van artikel 3 van de collectieve arbeidsovereenkomst van 4 december 2014 tot vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienr. 125614/CO/124)."},{"id":"e7","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-c3964d893c86fb56cd8f344a","quote":"Art. 4. § 1. In artikel 6 van de collectieve arbeidsovereenkomst van 12 mei 2022 wordt 3de bullet vervangen door volgende bepaling :"},{"id":"e8","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-c3964d893c86fb56cd8f344a","quote":"O \"ze in de afgelopen 10 jaar ten minste 5 jaar ervaring in de bouwsector hebben opgedaan, of\"."},{"id":"e9","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-f9a7648cdb89092beb297a46","quote":"§ 2. Vanaf 15 april 2023 moeten de arbeiders tewerkgesteld in bedrijven, bedoeld in artikel 1, die aan de voorwaarden van de oude 3de bullet voldeden (5 jaar binnen 15 jaar), maar niet aan de nieuwe voorwaarde (5 jaar binnen 10 jaar), een basisveiligheidsopleiding volgen."},{"id":"e10","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-16f45454e1bbba0147a397d8","quote":"Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e11","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-7ef5f5aecb9df77b3b37590c","quote":"Zij treedt in werking op 1 april 2022."},{"id":"e12","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-bc4991cfb8ef381c0eb2008e","quote":"Zij treedt in werking op 15 april 2023."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e12"],"note":"The PC 124 agreement amending the agreement of 12 May 2022 on basic safety training is in force from 15 April 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-178dea15-bd6a-4026-bab9-f6c81a58f637

- inputSha256: `7d526fe5472f56edf360f558d9876b817a7f013ada6b1a96a447e4f57ff14a85`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-05-12-basic-safety/p-8a99ee7ae640a11384c9d707 (context), pc124-cao-2022-05-12-basic-safety/p-3fdb61c5a1b7c6be3241d7f8 (cited), pc124-cao-2022-05-12-basic-safety/p-39892f31937d369241507dfc (cited), pc124-cao-2022-05-12-basic-safety/p-b7f88d85d9372fdccd495b21 (context), pc124-cao-2022-05-12-basic-safety/p-23ba29215566651968521fb0 (cited), pc124-cao-2022-05-12-basic-safety/p-b14f8248f188cd10de314836 (context), pc124-cao-2022-05-12-basic-safety/p-03770896fc3d27b981ffc195 (context), pc124-cao-2022-05-12-basic-safety/p-7e8e1fcdf379eb6302e309f5 (cited), pc124-cao-2022-05-12-basic-safety/p-9cb1eaad4f7c6e38afeb1a0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-178dea15-bd6a-4026-bab9-f6c81a58f637","kind":"exception","title":"PC 124 basic safety training CAO 2022 art. 7 §§ 1-2: training followed in another EU country assimilated if it led to a valid VCA or covers the listed topics with attestation","actor":{"text":"Worker who followed basic safety training in another EU country.","evidenceIds":["e1","e2"]},"action":{"text":"The training is assimilated if it led to a valid VCA certificate and proof is given (§ 1); otherwise it must give the basic prevention knowledge and skills listed in § 2 (legal principles, risk analysis, preventive measures, signs, PPE, lifting and machinery, work at height, hazardous products, electrical installations, fire, emergency procedures, order and cleanliness).","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"For § 2, the conditions must be attested by the approved trainer, the umbrella body or a prevention institute in the EU country where the worker usually works, and proof must be given.","evidenceIds":["e6"]}],"limitations":["Research package rq-9292ad8dfcf8866c27928f3c9e5310c1 (batch P1-039).","Source is the deposited PC 124 collective agreement of 12 May 2022 on basic safety training (174204/CO/124), not legislation; declared generally binding by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17, Official Gazette 24 April 2023; not re-read here). Art. 12: indefinite, in force 1 April 2022. Amended by the agreements of 26 June 2023 (181723, in force 1 July 2023, inserting art. 8bis on students working on Saturdays), 14 September 2023 (183496, in force 15 April 2023, aligning with arts. 50bis-50septies of the royal decree of 25 January 2001 as inserted by the royal decree of 7 April 2023; binding royal decree of 21 February 2024, archived as pc124-basic-safety-cao-binding-2024-02-21) and 19 March 2026 (199090, in force 1 April 2026, ten-yearly refresher, binding royal decree of 3 September 2026). The statutory basic safety training under the royal decree of 7 April 2023 applies alongside and was not read here.","Only § 2 passages p-39892f31937d369241507dfc (and § 3) were assigned; § 1 and the end of § 2 are context. The list of topics continues in p-b7f88d85d9372fdccd495b21 (context).","Art. 7 does not mention posted workers; its relevance to posting (the worker \"usually works\" in another EU country, § 2) is an inference, not a statement of the text. Art. 7 § 3 (not covered here): if the foreign training does not meet § 2, is not proven, or no art. 6 ground applies, the worker must follow a compliant basic safety training within the month after starting on a site.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-3fdb61c5a1b7c6be3241d7f8","quote":"Artikel 7. § 1. Wanneer de basisveiligheidsoplei- Article 7. § 1er. Lorsque la formation à la sécurité"},{"id":"e2","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-39892f31937d369241507dfc","quote":"§ 2. Wanneer een basisveiligheidsopleiding in een § 2. Lorsque la formation à la sécurité de base"},{"id":"e3","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-39892f31937d369241507dfc","quote":"ander EU-land niet heeft geleid tot een VCA- suivie dans un autre pays de l'Union européenne"},{"id":"e4","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-39892f31937d369241507dfc","quote":"nodige basiskennis en -vaardigheden bezorgen VCA, elle doit procurer aux participants les"},{"id":"e5","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-39892f31937d369241507dfc","quote":"• het belang van risicoanalyse voor aanvang van • l'importance de l'analyse des risques avant le"},{"id":"e6","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-23ba29215566651968521fb0","quote":"preventie-instituut in het EU-land waar de prévention du pays de l'Union européenne dans"},{"id":"e7","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-7e8e1fcdf379eb6302e309f5","quote":"1 april 2022. en vigueur le 1er avril 2022."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-01","evidenceIds":["e7"],"note":"Art. 12 of the joint committee 124 agreement of 12 May 2022 brings it into force on 1 April 2022. Art. 13 of the agreement allowed a transition until 31 March 2023 at the latest. The start of the generally binding force for employers that are not members of a signatory organisation was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3b102188-c037-49c3-877b-2961aa4166af

- inputSha256: `ff7502f0755dfe08aa9665e8eba0171391c1186ccadfeaf12fe7e2c394257489`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-05-12-basic-safety/p-7e145d9c047ccaa6c8c68ecc (context), pc124-cao-2022-05-12-basic-safety/p-a3992c388a5891f083792ca6 (cited), pc124-cao-2022-05-12-basic-safety/p-8a99ee7ae640a11384c9d707 (context), pc124-cao-2023-09-14-basic-safety/p-50257cbc9555c43d957381b9 (context), pc124-cao-2023-09-14-basic-safety/p-99c5c84c755036d3a3a3e8ba (cited), pc124-cao-2023-09-14-basic-safety/p-ed1ad95963db515084fc936c (cited), pc124-cao-2023-09-14-basic-safety/p-2726273ffb67ef35f507dc50 (context), pc124-cao-2023-09-14-basic-safety/p-4e9883341f0130ad1473d921 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), pc124-basic-safety-cao-binding-2024-02-21/p-cbf01bad75754215a5b5da84 (context), pc124-basic-safety-cao-binding-2024-02-21/p-f0e70de9983ded90a29997a0 (cited), pc124-basic-safety-cao-binding-2024-02-21/p-e8e6fbefd4eaab90e1499abd (cited), pc124-basic-safety-cao-binding-2024-02-21/p-d44663b779870467cbc263ea (cited), pc124-basic-safety-cao-binding-2024-02-21/p-e0359f6decdf1e23a8871772 (context), pc124-basic-safety-cao-binding-2024-02-21/p-dad394501340f0f18b9483f7 (context), pc124-basic-safety-cao-binding-2024-02-21/p-bc4991cfb8ef381c0eb2008e (cited), pc124-basic-safety-cao-binding-2024-02-21/p-6fe461a171376d6f6283c0a6 (context), pc124-basic-safety-cao-binding-2023-02-17/p-16f45454e1bbba0147a397d8 (context), pc124-basic-safety-cao-binding-2023-02-17/p-073fd42fb36d3093f47ed18f (cited), pc124-basic-safety-cao-binding-2023-02-17/p-08546f96345aea0ace976af8 (context), pc124-basic-safety-cao-binding-2023-02-17/p-e9ec1e765e8492caca75ca2b (cited), pc124-basic-safety-cao-binding-2023-02-17/p-a43633d23f1dcaf078e8eba9 (context), pc124-basic-safety-cao-binding-2023-02-17/p-7ef5f5aecb9df77b3b37590c (cited), pc124-basic-safety-cao-binding-2023-02-17/p-cafe608f19836975f51d89ce (context), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (cited), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b102188-c037-49c3-877b-2961aa4166af","kind":"exception","title":"PC 124 basic safety training: experience-based exemption narrowed to 5 years in the last 10 years from 15 April 2023","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-a3992c388a5891f083792ca6","quote":"indien ze het bewijs leveren dat"},{"id":"e2","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-a3992c388a5891f083792ca6","quote":"• ze in de afgelopen 15 jaar ten minste 5 jaar"},{"id":"e3","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-99c5c84c755036d3a3a3e8ba","quote":"Artikel 4. § 1. In artikel 6 van de cao van 12 mei"},{"id":"e4","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-99c5c84c755036d3a3a3e8ba","quote":"2022 wordt 3de bullet vervangen door volgende"},{"id":"e5","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-99c5c84c755036d3a3a3e8ba","quote":"ze in de afgelopen 10 jaar ten minste 5 jaar"},{"id":"e6","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-99c5c84c755036d3a3a3e8ba","quote":"ervaring in de bouwsector hebben opgedaan,"},{"id":"e7","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"§ 2. Vanaf 15 april 2023 moeten de arbeiders"},{"id":"e8","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"die aan de voorwaarden van de oude 3e bullet"},{"id":"e9","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"voldeden (5 jaar binnen 15 jaar), maar niet aan de"},{"id":"e10","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"nieuwe voorwaarde (5 jaar binnen 10 jaar), een"},{"id":"e11","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"basisveiligheidsopleiding volgen."},{"id":"e12","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-a3992c388a5891f083792ca6","quote":"• ze reeds in het bezit zijn van een geldig VCA-"},{"id":"e13","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-4e9883341f0130ad1473d921","quote":"Artikel7. Deze overeenkomst wordt gesloten voor"},{"id":"e14","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-4e9883341f0130ad1473d921","quote":"onbepaalde duur. Zij treedt in werking op 15 april"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e18","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-f0e70de9983ded90a29997a0","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 september 2023"},{"id":"e19","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-d44663b779870467cbc263ea","quote":"Publicatie van 6 maart 2024"},{"id":"e20","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-e8e6fbefd4eaab90e1499abd","quote":"(Overeenkomst geregistreerd op 31 oktober 2023 onder het nummer 183496/CO/124)"},{"id":"e21","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-bc4991cfb8ef381c0eb2008e","quote":"Zij treedt in werking op 15 april 2023."},{"id":"e22","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-073fd42fb36d3093f47ed18f","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e23","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-e9ec1e765e8492caca75ca2b","quote":"Publicatie van 24 april 2023"},{"id":"e24","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-7ef5f5aecb9df77b3b37590c","quote":"Zij treedt in werking op 1 april 2022."},{"id":"e25","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te\nbeschikken over de in dit artikel bedoelde basisveiligheidsopleiding"},{"id":"e26","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het\nvolgen van een andere opleiding;"},{"id":"e27","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven"},{"id":"e28","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats."}],"actor":{"text":"PC 124 worker relying on construction experience to meet the basic safety training obligation (third bullet of art. 6 of the CAO of 12 May 2022).","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Is treated as meeting the basic safety training obligation only with proof of at least 5 years of construction-sector experience in the last 10 years (previously 15 years).","evidenceIds":["e1","e2","e4","e5","e6"]},"conditions":[{"text":"Workers who met the old condition (5 years within 15) but not the new one (5 years within 10) must follow basic safety training from 15 April 2023.","evidenceIds":["e7","e8","e9","e10","e11"]},{"text":"Other exemption routes in art. 6 (for example a valid VCA certificate) are not changed by this amendment.","evidenceIds":["e12"]},{"text":"Law that applies alongside, royal decree of 25 January 2001, art. 50bis, § 2 (in force 15 April 2023): a worker is presumed to have the basic safety training with a certificate showing that the knowledge was acquired through another training, or on showing at least five years of experience in the last ten years from work on a temporary or mobile site. The agreement speaks more broadly of experience in the construction sector.","evidenceIds":["e25","e26","e27","e28","e5","e6"]}],"timing":[{"text":"Amending CAO concluded for an indefinite period, in force from 15 April 2023.","evidenceIds":["e13","e14"]},{"text":"Binding force of the amendment: the agreement of 14 September 2023 (183496/CO/124) was made generally binding by the royal decree of 21 February 2024 (art. 1), published in the Belgian Official Gazette of 6 March 2024. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 15 April 2023, less than a year before 6 March 2024, so it is generally binding from 15 April 2023 for all employers and workers within its scope (art. 31).","evidenceIds":["e18","e19","e20","e21","e15","e16","e17"]},{"text":"Binding force of the amended agreement: the agreement of 12 May 2022 (174204/CO/124), with the earlier condition of 5 years within 15, entered into force on 1 April 2022 and was made generally binding by the royal decree of 17 February 2023, published in the Belgian Official Gazette of 24 April 2023; because of the one-year limit of art. 32 it is generally binding only from 24 April 2022.","evidenceIds":["e22","e23","e24","e15","e16"]}],"quantities":[{"text":"At least 5 years of experience within the last 10 years.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-be91b64ef67cfcf8cd15135bf9d16194 (p-99c5c84c755036d3a3a3e8ba, p-ed1ad95963db515084fc936c). Context: art. 6 of the CAO of 12 May 2022 (p-a3992c388a5891f083792ca6).","The royal decree of 7 April 2023 (arts. 50bis-50septies of the royal decree of 25 January 2001, in force 15 April 2023) sets the statutory basic safety training regime. Art. 50quinquies (p-b2a40388aa5d26d62593c74e) lets a collective agreement set the conditions for exempting workers who can show that they acquired the knowledge and skills in another way, without prejudice to art. 50bis, § 2; art. 50ter leaves stricter rules of a sector or undertaking in place. Art. 3 of the 2023 decree (p-6fe996fac710615354b96193) gave persons already active on temporary or mobile sites on 15 April 2023 until 15 April 2024 to have followed the training; how that period relates to art. 4, § 2, of the agreement, which requires the training from 15 April 2023, is not settled by the texts read. The royal decree of 2001 was read in a Justel text of 18 April 2023; later amendments were not checked.","The CAO of 19 March 2026 adds a 10-yearly refresher obligation that also applies to workers who meet the obligation via art. 6 (see the separate proposition on the refresher).","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 12 May 2022 (174204/CO/124) was declared generally binding by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17, Official Gazette 24 April 2023) and the amending CAO of 14 September 2023 (183496/CO/124) was declared generally binding by royal decree of 21 February 2024 (archived as pc124-basic-safety-cao-binding-2024-02-21, Official Gazette 6 March 2024). Evidence quotes come from the deposited copy, not from the Gazette text. For the dates of general binding force see timing.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e13","e14","e7"],"note":"The collective agreement of 14 September 2023 (PC 124) enters into force on 15 April 2023 (art. 7), so with effect before its signature. Its general binding force came later, by royal decree; the effect of the backdating on employers bound only by that decree is not settled here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3c1ab3a6-94b1-4427-b824-2b7feb65702f

- inputSha256: `60c401b69c483c985e5f7a3946ef8ade99f850767fcb99676b81a6e498e38f6f`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-05-12-basic-safety/p-7e145d9c047ccaa6c8c68ecc (context), pc124-cao-2022-05-12-basic-safety/p-a3992c388a5891f083792ca6 (cited), pc124-cao-2022-05-12-basic-safety/p-8a99ee7ae640a11384c9d707 (context), pc124-cao-2023-09-14-basic-safety/p-50257cbc9555c43d957381b9 (context), pc124-cao-2023-09-14-basic-safety/p-99c5c84c755036d3a3a3e8ba (cited), pc124-cao-2023-09-14-basic-safety/p-ed1ad95963db515084fc936c (cited), pc124-cao-2023-09-14-basic-safety/p-2726273ffb67ef35f507dc50 (context), pc124-cao-2023-09-14-basic-safety/p-4e9883341f0130ad1473d921 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-3c1ab3a6-94b1-4427-b824-2b7feb65702f","kind":"exception","title":"PC 124 basic safety training CAO 2022 art. 6: workers deemed trained (valid VCA, Constructiv attestation, 5 years' experience, validated construction safety training, agency rules)","actor":{"text":"PC 124 blue-collar workers subject to the basic safety training obligation.","evidenceIds":["e1"]},"action":{"text":"Meet the obligation if they prove: a valid VCA certificate; a Constructiv-issued or validated attestation of training meeting art. 3; at least 5 years' construction-sector experience in the last 10 years (from 15 April 2023; from 1 April 2022 to 14 April 2023 the text read 'in the last 15 years'); a Constructiv-validated construction safety training; or the conditions of art. 3 of the PC 124 agency-work CAO of 4 December 2014.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"timing":[{"text":"From 15 April 2023 the experience criterion became 5 years in the last 10 years; workers meeting only the old 5-in-15 criterion must follow basic safety training.","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-9292ad8dfcf8866c27928f3c9e5310c1 (batch P1-039).","Source is the deposited PC 124 collective agreement of 12 May 2022 on basic safety training (174204/CO/124), not legislation; declared generally binding by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17, Official Gazette 24 April 2023; not re-read here). Art. 12: indefinite, in force 1 April 2022. Amended by the agreements of 26 June 2023 (181723, in force 1 July 2023, inserting art. 8bis on students working on Saturdays), 14 September 2023 (183496, in force 15 April 2023, aligning with arts. 50bis-50septies of the royal decree of 25 January 2001 as inserted by the royal decree of 7 April 2023; binding royal decree of 21 February 2024, archived as pc124-basic-safety-cao-binding-2024-02-21) and 19 March 2026 (199090, in force 1 April 2026, ten-yearly refresher, binding royal decree of 3 September 2026). The statutory basic safety training under the royal decree of 7 April 2023 (arts. 50bis-50septies of the royal decree of 25 January 2001, archived) applies alongside; it is recorded in propositions lk-79448326-cb1b-4a88-9693-aeafd60330cd (art. 50bis, 50quater) and lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01 (arts. 50quinquies, 50septies).","From 1 April 2026 these workers are also subject to the ten-yearly refresher (CAO 19 March 2026), not covered here. The 2023 narrowing of the experience criterion is treated in detail by proposition lk-3b102188-c037-49c3-877b-2961aa4166af; this proposition covers the full list of art. 6 grounds.","The statutory presumptions of art. 50bis § 2 of the royal decree of 25 January 2001 (an attestation of another training giving the § 1 knowledge, or at least five years' experience in the last ten years of work on temporary or mobile sites) apply alongside these grounds, and art. 50quinquies, second paragraph, lets a collective agreement exempt only workers who show they acquired the knowledge and skills otherwise (propositions lk-79448326-cb1b-4a88-9693-aeafd60330cd and lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01). Whether each art. 6 ground (for example construction-sector experience rather than experience of work on temporary or mobile sites) also meets the statutory presumption or that condition was not verified and stays unknown.","LR5 improvement 2026-12-11: the action now states the experience ground as in force from 15 April 2023 (5 years in the last 10, CAO of 14 September 2023 art. 4 § 1), with the 5-in-15 wording kept as historical; the statutory presumptions are cross-referenced instead of marked unread.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-a3992c388a5891f083792ca6","quote":"Artikel 6. De bij artikel t van deze overeenkomst Article 6. Les ouvriers visés à l'article 1er de cette"},{"id":"e2","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-a3992c388a5891f083792ca6","quote":"• ze reeds in het bezit zijn van een geldig VCA- • qu'ils sont déjà en possession d'une attestation"},{"id":"e3","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-a3992c388a5891f083792ca6","quote":"• dat ze reeds in het bezit zijn van een door • qu'ils sont déjà détenteurs d'une attestation"},{"id":"e4","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-a3992c388a5891f083792ca6","quote":"• ze in de afgelopen 15 jaar ten minste 5 jaar • qu'ils ont au moins 5 ans d'expérience dans le"},{"id":"e5","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-a3992c388a5891f083792ca6","quote":"• ze reeds een door Constructiv gevalideerde • qu'ils ont déjà bénéficié d'une formation à la"},{"id":"e6","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-a3992c388a5891f083792ca6","quote":"• ze voldoen aan de voorwaarden van artikel 3 • qu'ils répondent aux conditions fixées par"},{"id":"e7","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-99c5c84c755036d3a3a3e8ba","quote":".. \"ze in de afgelopen 10 jaar ten minste 5 jaar Il \"qu'ils ont au moins 5 ans d'expérience dans"},{"id":"e8","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"§ 2. Vanaf 15 april 2023 moeten de arbeiders § 2. A partir du 15 avril 2023, les ouvriers occupés"},{"id":"e9","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-4e9883341f0130ad1473d921","quote":"onbepaalde duur. Zij treedt in werking op 15 april durée indéterminée. Elle entre en vigueur le 15"},{"id":"e10","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-4e9883341f0130ad1473d921","quote":"2023 Zij is onderworpen aan dezelfde avril 2023. Elle est soumise aux mêmes modalités"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e8","e9","e10"],"note":"The present wording of art. 6 § 2 comes from the agreement of 14 September 2023, in force 15 April 2023 (its art. 7). The 2022 agreement held an earlier wording from 1 April 2022. The start of the generally binding force for employers that are not members of a signatory organisation was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4477b684-159e-4e70-bf47-9667d3bf0e7a

- inputSha256: `addb2f14b254f4a84bae56b73e9bcf95b4e20b7ca35c99bf46d1edf6a977020f`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-05-12-basic-safety/p-069cab15d631b3b09edfecee (context), pc124-cao-2022-05-12-basic-safety/p-96e3f835cf084d42042268c6 (cited), pc124-cao-2022-05-12-basic-safety/p-4f39a32b838f0dd035f7998a (cited), pc124-cao-2022-05-12-basic-safety/p-03770896fc3d27b981ffc195 (cited), pc124-cao-2022-05-12-basic-safety/p-7e8e1fcdf379eb6302e309f5 (cited), pc124-cao-2022-05-12-basic-safety/p-9cb1eaad4f7c6e38afeb1a0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4477b684-159e-4e70-bf47-9667d3bf0e7a","kind":"reference","title":"PC 124 basic safety training CAO 2022 arts. 9-11: Constructiv develops a sector-adapted 8-hour training by trade group; content changes apply from 1 January of the next year","actor":{"text":"Constructiv and its management committee (art. 23 of its statutes).","evidenceIds":["e1","e4"]},"action":{"text":"Constructiv develops an 8-hour basic safety training adapted to the sector with practical trade supplements, grouped as shell construction, finishing, roofing, road building, joinery and other trades; the committee decides its content within 3 months of entry into force.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The committee may recognise a training by a sector-approved centre as equivalent (art. 10) and may take complementary measures, notably specifying how completion of the training is to be proven (art. 11).","evidenceIds":["e6","e7"]}],"timing":[{"text":"Future or necessary content changes enter into force on 1 January of the year following the changes.","evidenceIds":["e5"]}],"limitations":["Research package rq-9292ad8dfcf8866c27928f3c9e5310c1 (batch P1-039).","Source is the deposited PC 124 collective agreement of 12 May 2022 on basic safety training (174204/CO/124), not legislation; declared generally binding by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17, Official Gazette 24 April 2023; not re-read here). Art. 12: indefinite, in force 1 April 2022. Amended by the agreements of 26 June 2023 (181723, in force 1 July 2023, inserting art. 8bis on students working on Saturdays), 14 September 2023 (183496, in force 15 April 2023, aligning with arts. 50bis-50septies of the royal decree of 25 January 2001 as inserted by the royal decree of 7 April 2023; binding royal decree of 21 February 2024, archived as pc124-basic-safety-cao-binding-2024-02-21) and 19 March 2026 (199090, in force 1 April 2026, ten-yearly refresher, binding royal decree of 3 September 2026). The statutory basic safety training under the royal decree of 7 April 2023 applies alongside and was not read here.","The form of the attestation of completion is left to the committee; not researched. Relevant to any Flie qualification record but not an employer obligation by itself.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-96e3f835cf084d42042268c6","quote":"Artikel 9. Constructiv wordt belast met het Article 9. Constructiv est chargé de développer"},{"id":"e2","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-96e3f835cf084d42042268c6","quote":"een duur van 8 uur. Deze opleiding zal aangepast 8 heures. Cette formation devra être adaptée au"},{"id":"e3","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-96e3f835cf084d42042268c6","quote":"• basisveiligheidsopleiding voor de ruwbouw- • formation à la sécurité de base pour les"},{"id":"e4","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-4f39a32b838f0dd035f7998a","quote":"maanden na de inwerkingtreding van deze sur le contenu de cette formation à la sécurité de"},{"id":"e5","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-4f39a32b838f0dd035f7998a","quote":"op 1 januari van het jaar volgend op de 1er janvier de l'année qui suit les adaptations"},{"id":"e6","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-03770896fc3d27b981ffc195","quote":"besluiten de basisveiligheidsopleiding te erkennen une formation à la sécurité de base comme"},{"id":"e7","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-03770896fc3d27b981ffc195","quote":"In het bijzonder is het aan dit Comité om aan te II lui appartient notamment de préciser comment le"},{"id":"e8","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-7e8e1fcdf379eb6302e309f5","quote":"1 april 2022. en vigueur le 1er avril 2022."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-01","evidenceIds":["e8"],"note":"Art. 12 of the joint committee 124 agreement of 12 May 2022 brings it into force on 1 April 2022. Art. 13 of the agreement allowed a transition until 31 March 2023 at the latest. The start of the generally binding force for employers that are not members of a signatory organisation was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-699fbb53-1aca-46b6-bb0c-50ebf9ff4d2d

- inputSha256: `b00aa6d28273d531a9ded13fbc9e94b239893d29c5097c8d77aaeca7406e868c`
- dependencyDigests: `{"lk-79448326-cb1b-4a88-9693-aeafd60330cd": "100a1cdd4e32e8d6fcaac4a9312ed3e603e5f19ca51953cbf1cbb1059c1c93db"}`
- passages: pc124-cao-2022-05-12-basic-safety/p-a6fae2eced797018dbc5cbf3 (context), pc124-cao-2022-05-12-basic-safety/p-af66b3ce54dcd2c97c2f6831 (cited), pc124-cao-2022-05-12-basic-safety/p-e5373ed3db9979cb66c970c6 (cited), pc124-cao-2022-05-12-basic-safety/p-7e145d9c047ccaa6c8c68ecc (cited), pc124-cao-2022-05-12-basic-safety/p-a3992c388a5891f083792ca6 (context), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (context), royal-decree-2001-01-25/p-33cb258f1f8e074dfe7b2d65 (cited), royal-decree-2001-01-25/p-b2a40388aa5d26d62593c74e (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (context), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (cited), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (context), pc124-cao-2023-09-14-basic-safety/p-7442816d555ebd4f062826e5 (context), pc124-cao-2023-09-14-basic-safety/p-50257cbc9555c43d957381b9 (cited), pc124-cao-2023-09-14-basic-safety/p-99c5c84c755036d3a3a3e8ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-699fbb53-1aca-46b6-bb0c-50ebf9ff4d2d","kind":"obligation","title":"PC 124 basic safety training CAO 2022 art. 5: on other sites, training by a competent internal person with a Constructiv programme (at least 8 hours) or at a recognised centre","actor":{"text":"PC 124 companies whose workers work on sites where no safety coordinator is mandatory.","evidenceIds":["e1"]},"action":{"text":"Where it must give these workers basic safety training, either has a competent internal person give it (meeting arts. 3 and/or 9) using the training programme developed by Constructiv, the internal prevention adviser being, where possible and applicable, one of the competent persons and Constructiv safeguarding quality; or, if it will not or cannot organise the training internally, goes to a training centre recognised by Constructiv's management committee.","evidenceIds":["e1","e2","e3","e4","e5","e7"]},"conditions":[{"text":"From 15 April 2023 the contractor ensures that the basic safety training is followed with organisers that apply a quality-assurance system (royal decree of 25 January 2001 art. 50quater, inserted by the royal decree of 7 April 2023). The text makes no exception for internal training; the CAO of 14 September 2023 wrote this requirement into art. 4 for recognised centres only and left art. 5 unchanged, so how an internal organiser meets it is not stated (unknown).","evidenceIds":["e8","e11"]},{"text":"The contractor must be able to show at any time that the basic safety training its workers followed meets the objectives of art. 50bis § 1, third paragraph, of that royal decree (including basic knowledge of the roles of the site actors and of organising cooperation on site; proposition lk-79448326-cb1b-4a88-9693-aeafd60330cd). Whether a training meeting only CAO arts. 3 and 9 meets those objectives was not verified.","evidenceIds":["e9","e10"]}],"quantities":[{"text":"Internal training: total duration at least 8 hours.","evidenceIds":["e6"]}],"limitations":["Research package rq-9292ad8dfcf8866c27928f3c9e5310c1 (batch P1-039).","Source is the deposited PC 124 collective agreement of 12 May 2022 on basic safety training (174204/CO/124), not legislation; declared generally binding by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17, Official Gazette 24 April 2023; not re-read here). Art. 12: indefinite, in force 1 April 2022. Amended by the agreements of 26 June 2023 (181723, in force 1 July 2023, inserting art. 8bis on students working on Saturdays), 14 September 2023 (183496, in force 15 April 2023, aligning with arts. 50bis-50septies of the royal decree of 25 January 2001 as inserted by the royal decree of 7 April 2023; binding royal decree of 21 February 2024, archived as pc124-basic-safety-cao-binding-2024-02-21) and 19 March 2026 (199090, in force 1 April 2026, ten-yearly refresher, binding royal decree of 3 September 2026). The statutory basic safety training under the royal decree of 7 April 2023 (arts. 50bis-50septies of the royal decree of 25 January 2001, archived) applies alongside; it is recorded in propositions lk-79448326-cb1b-4a88-9693-aeafd60330cd (art. 50bis, 50quater) and lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01 (arts. 50quinquies, 50septies).","LR5 improvement 2026-12-11: added the statutory conditions of arts. 50quater and 50bis § 1 of the royal decree of 25 January 2001 (in force 15 April 2023), replacing the 'not verified' note; the recognised-centre route moved from exceptions into the action, as an alternative way of giving the same training.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-af66b3ce54dcd2c97c2f6831","quote":"Artikel 5. Voor de overige bouwplaatsen ontwikkelt Article 5. Pour les autres chantiers, Constructiv"},{"id":"e2","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-e5373ed3db9979cb66c970c6","quote":"artikel 1 bedoelde bedrijven om een bevoegde entreprises visées à l'article 1er, afin de permettre à"},{"id":"e3","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-e5373ed3db9979cb66c970c6","quote":"interne persoon in staat te stellen een une personne interne compétente de dispenser"},{"id":"e4","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-e5373ed3db9979cb66c970c6","quote":"preventieadviseur, daar waar mogelijk en van prévention est, là où c'est possible et applicable,"},{"id":"e5","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-e5373ed3db9979cb66c970c6","quote":"door Constructiv worden gevrijwaard. Constructiv."},{"id":"e6","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-e5373ed3db9979cb66c970c6","quote":"ten minste 8 uur hebben. d'au moins 8 heures."},{"id":"e7","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-7e145d9c047ccaa6c8c68ecc","quote":"organiseren, richt zich tot een opleidingscentrum base en interne s'adresse à un centre de formation"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-33cb258f1f8e074dfe7b2d65","quote":"Art. 50quater. [1 De aannemers zorgen ervoor dat de basisveiligheidsopleiding wordt gevolgd bij organisatoren"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-e5fae1dd03b7a050504d5ff7","quote":"De aannemer moet op elk ogenblik kunnen aantonen dat de basisveiligheidsopleiding die zijn werknemers"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-e5fae1dd03b7a050504d5ff7","quote":"1° beschikken over een basiskennis van de rol en de taken van de actoren betrokken bij tijdelijke of mobiele"},{"id":"e11","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-50257cbc9555c43d957381b9","quote":"besluit van 25 januari 2001, moeten de door vorige royal du 25 janvier 2001, les centres de formation"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-33cb258f1f8e074dfe7b2d65","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"}],"relationships":[{"type":"DEPENDS_ON","target":"lk-79448326-cb1b-4a88-9693-aeafd60330cd","evidenceIds":["e8","e9"],"note":"The internal route is subject to the statutory training duty of arts. 50bis and 50quater of the royal decree of 25 January 2001 recorded in the target: quality-assured organisers and objectives the contractor can prove at any time."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e12"],"note":"Latest start among the parts used: the quality-assurance duty of art. 50quater of the royal decree of 25 January 2001, in force 15 April 2023. Art. 5 of the agreement itself applies since 1 April 2022 and was not changed in 2023. Art. 13 of the agreement allowed a transition until 31 March 2023 at the latest. The start of the generally binding force for employers that are not members of a signatory organisation was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6f550ea3-3117-43ca-8134-3481e5497472

- inputSha256: `d2e61301a8d1157d06b4573b0f6ad5d719935cfaac89e8e3604173a17d12c0e1`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-05-12-basic-safety/p-346fb06d606aba0a2be3474d (context), pc124-cao-2022-05-12-basic-safety/p-ac14ef07f236cf588660c34a (cited), pc124-cao-2022-05-12-basic-safety/p-0fa0685116ca1e8053f0f133 (context), pc124-cao-2022-05-12-basic-safety/p-03770896fc3d27b981ffc195 (context), pc124-cao-2022-05-12-basic-safety/p-7e8e1fcdf379eb6302e309f5 (cited), pc124-cao-2022-05-12-basic-safety/p-9cb1eaad4f7c6e38afeb1a0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f550ea3-3117-43ca-8134-3481e5497472","kind":"definition","title":"PC 124 basic safety training CAO 2022 art. 3: definition and minimum duration of 8 hours; list kept by the Constructiv management committee","actor":{"text":"PC 124 employers and blue-collar workers; Constructiv's management committee (art. 23 of its statutes).","evidenceIds":["e1","e5"]},"action":{"text":"Basic safety training means training that makes participants aware of risks on a construction site, whether from their own or neighbouring construction activities, including basic knowledge of legal prevention principles, appropriate prevention measures and safe behaviour on site.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The management committee draws up, validates and monitors the list of basic safety trainings that meet these requirements.","evidenceIds":["e5"]}],"quantities":[{"text":"Total duration at least 8 hours.","evidenceIds":["e4"]}],"limitations":["Research package rq-9292ad8dfcf8866c27928f3c9e5310c1 (batch P1-039).","Source is the deposited PC 124 collective agreement of 12 May 2022 on basic safety training (174204/CO/124), not legislation; declared generally binding by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17, Official Gazette 24 April 2023; not re-read here). Art. 12: indefinite, in force 1 April 2022. Amended by the agreements of 26 June 2023 (181723, in force 1 July 2023, inserting art. 8bis on students working on Saturdays), 14 September 2023 (183496, in force 15 April 2023, aligning with arts. 50bis-50septies of the royal decree of 25 January 2001 as inserted by the royal decree of 7 April 2023; binding royal decree of 21 February 2024, archived as pc124-basic-safety-cao-binding-2024-02-21) and 19 March 2026 (199090, in force 1 April 2026, ten-yearly refresher, binding royal decree of 3 September 2026). The statutory basic safety training under the royal decree of 7 April 2023 applies alongside and was not read here.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-ac14ef07f236cf588660c34a","quote":"Artikel 3. Onder basisveiligheidsopleiding wordt Article 3. Par formation à la sécurité de base, on"},{"id":"e2","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-ac14ef07f236cf588660c34a","quote":"deelnemers bewust te maken van de risico's participants aux risques qu'ils peuvent rencontrer"},{"id":"e3","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-ac14ef07f236cf588660c34a","quote":"preventieprincipes, de toepassing van aangepaste mesures de prévention appropriées et un"},{"id":"e4","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-ac14ef07f236cf588660c34a","quote":"een totale duur van ten minste 8 uur hebben. durée totale d'au moins 8 heures."},{"id":"e5","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-ac14ef07f236cf588660c34a","quote":"Het in artikel 23 van de statuten van Constructiv Le Comité de gestion visé à l'article 23 des statuts"},{"id":"e6","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-7e8e1fcdf379eb6302e309f5","quote":"1 april 2022. en vigueur le 1er avril 2022."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-01","evidenceIds":["e6"],"note":"Art. 12 of the joint committee 124 agreement of 12 May 2022 brings it into force on 1 April 2022. Art. 13 of the agreement allowed a transition until 31 March 2023 at the latest. The start of the generally binding force for employers that are not members of a signatory organisation was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c

- inputSha256: `52a5022356f1be535733a9ae15a608d343dbc899ab21ac55bee3e000aece7a2a`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-05-12-basic-safety/p-ac14ef07f236cf588660c34a (context), pc124-cao-2022-05-12-basic-safety/p-0fa0685116ca1e8053f0f133 (cited), pc124-cao-2022-05-12-basic-safety/p-ad9afc4f96ab8250a964f87c (cited), pc124-cao-2022-05-12-basic-safety/p-a6fae2eced797018dbc5cbf3 (context), pc124-cao-2023-09-14-basic-safety/p-7442816d555ebd4f062826e5 (context), pc124-cao-2023-09-14-basic-safety/p-50257cbc9555c43d957381b9 (cited), pc124-cao-2023-09-14-basic-safety/p-99c5c84c755036d3a3a3e8ba (context), pc124-cao-2022-05-12-basic-safety/p-23ba29215566651968521fb0 (context), pc124-cao-2022-05-12-basic-safety/p-b14f8248f188cd10de314836 (cited), pc124-cao-2022-05-12-basic-safety/p-069cab15d631b3b09edfecee (context), pc124-cao-2023-09-14-basic-safety/p-ed1ad95963db515084fc936c (cited), pc124-cao-2023-09-14-basic-safety/p-2726273ffb67ef35f507dc50 (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (context), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (cited), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (context), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (cited), pc124-cao-2023-09-14-basic-safety/p-4e9883341f0130ad1473d921 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c","kind":"obligation","title":"PC 124 basic safety training CAO 2022 art. 4: on sites requiring a safety coordinator all PC 124 workers must have basic VCA or equivalent training from a recognised centre","actor":{"text":"Blue-collar workers of PC 124 companies working on temporary or mobile sites where a safety coordinator is mandatory (royal decree of 25 January 2001); the statutory duty to give the training lies on the contractor (art. 50bis § 1 of that royal decree, proposition lk-79448326-cb1b-4a88-9693-aeafd60330cd).","evidenceIds":["e1","e2","e3","e13"]},"action":{"text":"Must have followed a basic VCA training or an equivalent training meeting art. 3, in a training centre recognised by Constructiv's management committee.","evidenceIds":["e4","e5"]},"conditions":[{"text":"Since the 2023 amendment, those centres must also apply a quality assurance system (art. 50quater of the royal decree of 25 January 2001).","evidenceIds":["e6"]}],"exceptions":[{"text":"Exemptions and assimilations under arts. 6-7 (separate propositions).","evidenceIds":["e2"]}],"timing":[{"text":"Art. 4 is not a precondition on the first day: where no art. 6 exemption or art. 7 assimilation applies, the training is followed within the month following the start of employment on a site, under the rules of art. 4 on coordinator sites (art. 7 § 3, proposition lk-b9a475b8-33e5-48ff-8abb-9f6bcd9380d5); from 15 April 2023 sector entrants follow it if possible before starting work on the site and in any case within that month (art. 8 as replaced, proposition lk-c1325838-7886-4c24-b5df-cbf601f3c681); students working on Saturdays have the period of art. 8bis (proposition lk-fafd84eb-d939-435e-84af-d1551e2fb517); the royal decree likewise requires the training if possible before and in any case within one month after the worker starts (art. 50bis § 3).","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"limitations":["Research package rq-9292ad8dfcf8866c27928f3c9e5310c1 (batch P1-039).","Source is the deposited PC 124 collective agreement of 12 May 2022 on basic safety training (174204/CO/124), not legislation; declared generally binding by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17, Official Gazette 24 April 2023; not re-read here). Art. 12: indefinite, in force 1 April 2022. Amended by the agreements of 26 June 2023 (181723, in force 1 July 2023, inserting art. 8bis on students working on Saturdays), 14 September 2023 (183496, in force 15 April 2023, aligning with arts. 50bis-50septies of the royal decree of 25 January 2001 as inserted by the royal decree of 7 April 2023; binding royal decree of 21 February 2024, archived as pc124-basic-safety-cao-binding-2024-02-21) and 19 March 2026 (199090, in force 1 April 2026, ten-yearly refresher, binding royal decree of 3 September 2026). The statutory basic safety training under the royal decree of 7 April 2023 (arts. 50bis-50septies of the royal decree of 25 January 2001, archived) applies alongside; it is recorded in propositions lk-79448326-cb1b-4a88-9693-aeafd60330cd (art. 50bis, 50quater) and lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01 (arts. 50quinquies, 50septies).","p-0fa0685116ca1e8053f0f133 is only the section heading for coordinator sites; it carries no separate claim. Whether a coordinator is mandatory on a site follows from the royal decree of 25 January 2001, not from this CAO.","LR5 improvement 2026-12-11: added the one-month training window of CAO arts. 7 § 3 and 8 (as replaced from 15 April 2023) and of art. 50bis § 3 of the royal decree of 25 January 2001, so that art. 4 is not read as barring an untrained worker from a coordinator site on day one, and named the contractor's statutory duty in the actor.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-0fa0685116ca1e8053f0f133","quote":"veiligheidscoördinator verplicht is sécurité est obligatoire"},{"id":"e2","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-ad9afc4f96ab8250a964f87c","quote":"Artikel 4. Overeenkomstig de bepalingen die staan Article 4. Conformément aux dispositions prévues"},{"id":"e3","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-ad9afc4f96ab8250a964f87c","quote":"bouwplaatsen waar een veiligheidscoördinator sécurité est obligatoire, les ouvriers des"},{"id":"e4","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-ad9afc4f96ab8250a964f87c","quote":"arbeidsovereenkomst een basisopleiding VCA of VCA ou une formation équivalente répondant aux"},{"id":"e5","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-ad9afc4f96ab8250a964f87c","quote":"dat erkend is door het Beheerscomité bedoeld bij Constructiv."},{"id":"e6","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-50257cbc9555c43d957381b9","quote":"besluit van 25 januari 2001, moeten de door vorige royal du 25 janvier 2001, les centres de formation"},{"id":"e7","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-b14f8248f188cd10de314836","quote":"wanneer een van de door artikel 6 van deze qu'une des dispenses prévues par l'article 6 de"},{"id":"e8","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-b14f8248f188cd10de314836","quote":"binnen de maand die volgt op het begin van de de l'occupation sur un chantier. Selon le cas, cette"},{"id":"e9","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-b14f8248f188cd10de314836","quote":"tewerkstelling op een bouwplaats. Naargelang het formation à la sécurité de base sera dispensée"},{"id":"e10","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"indien mogelijk vooraleer de werkzaamheden op sécurité de base si possible avant de commencer"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-c991d05c6ff8dd53b9f60246","quote":"§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-c991d05c6ff8dd53b9f60246","quote":"werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één"},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-e5fae1dd03b7a050504d5ff7","quote":"het realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een"},{"id":"e14","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-4e9883341f0130ad1473d921","quote":"onbepaalde duur. Zij treedt in werking op 15 april durée indéterminée. Elle entre en vigueur le 15"},{"id":"e15","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-4e9883341f0130ad1473d921","quote":"2023 Zij is onderworpen aan dezelfde avril 2023. Elle est soumise aux mêmes modalités"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e14","e15"],"note":"Latest start among the quoted parts: the changes by the agreement of 14 September 2023, in force 15 April 2023 (its art. 7). Art. 4 itself applies since 1 April 2022. The record also points to art. 8bis on students, reported to apply from 1 July 2023; that agreement was not found in the archive and this date does not cover it. The start of the generally binding force for employers that are not members of a signatory organisation was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b9a475b8-33e5-48ff-8abb-9f6bcd9380d5

- inputSha256: `abec1d5b005215d85b4931995c318f1312e257ba292051585e59aec9d0c62790`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-05-12-basic-safety/p-23ba29215566651968521fb0 (context), pc124-cao-2022-05-12-basic-safety/p-b14f8248f188cd10de314836 (cited), pc124-cao-2022-05-12-basic-safety/p-069cab15d631b3b09edfecee (context), pc124-cao-2022-05-12-basic-safety/p-7e8e1fcdf379eb6302e309f5 (cited), pc124-cao-2022-05-12-basic-safety/p-9cb1eaad4f7c6e38afeb1a0e (cited), pc124-cao-2022-05-12-basic-safety/p-03770896fc3d27b981ffc195 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b9a475b8-33e5-48ff-8abb-9f6bcd9380d5","kind":"deadline","title":"PC 124 basic safety training CAO 2022 art. 7 § 3: without a valid exemption or assimilation, the worker follows compliant training within one month of starting on a site","actor":{"text":"Worker whose EU training does not meet § 2, who gives no proof, or who cannot invoke an art. 6 exemption.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Must follow a basic safety training meeting this CAO, given under art. 4 (coordinator sites) or art. 5 (other sites).","evidenceIds":["e3","e5"]},"timing":[{"text":"Within the month following the start of employment on a construction site.","evidenceIds":["e4"]}],"limitations":["Research package rq-9292ad8dfcf8866c27928f3c9e5310c1 (batch P1-039).","Source is the deposited PC 124 collective agreement of 12 May 2022 on basic safety training (174204/CO/124), not legislation; declared generally binding by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17, Official Gazette 24 April 2023; not re-read here). Art. 12: indefinite, in force 1 April 2022. Amended by the agreements of 14 September 2023 (183496, in force 15 April 2023, aligning with arts. 50bis-50septies of the royal decree of 25 January 2001 as inserted by the royal decree of 7 April 2023) and 19 March 2026 (199090, in force 1 April 2026, ten-yearly refresher, binding royal decree of 3 September 2026). The statutory basic safety training under the royal decree of 7 April 2023 applies alongside and was not read here.","For sector entrants the 2023 amendment changed art. 8 (training if possible before starting work); whether art. 7 § 3's one-month window still applies alongside the royal decree of 7 April 2023 is unverified.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-b14f8248f188cd10de314836","quote":"§ 3. Wanneer de in een ander land van de EU § 3. Lorsque la formation à la sécurité de base"},{"id":"e2","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-b14f8248f188cd10de314836","quote":"wanneer het bewijs daarvan niet is voorgelegd of article ou que la preuve n'en a pas été apportée ou"},{"id":"e3","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-b14f8248f188cd10de314836","quote":"wanneer een van de door artikel 6 van deze qu'une des dispenses prévues par l'article 6 de"},{"id":"e4","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-b14f8248f188cd10de314836","quote":"binnen de maand die volgt op het begin van de de l'occupation sur un chantier. Selon le cas, cette"},{"id":"e5","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-b14f8248f188cd10de314836","quote":"tewerkstelling op een bouwplaats. Naargelang het formation à la sécurité de base sera dispensée"},{"id":"e6","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-9cb1eaad4f7c6e38afeb1a0e","quote":"geen gevallanger duren dan tot 31 maart 2023. dépasser le 31 mars 2023."},{"id":"e7","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-7e8e1fcdf379eb6302e309f5","quote":"1 april 2022. en vigueur le 1er avril 2022."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-01","evidenceIds":["e6","e7"],"note":"Day after the latest possible end of the transition of art. 13 (31 March 2023), chosen cautiously. The agreement itself is in force since 1 April 2022, so the rule may have applied earlier to some employers. The start of the generally binding force for employers that are not members of a signatory organisation was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### normal-wage-bad-weather-royal-decree-1999-05-03 p-35347c55252aeb07af5a9e2c (context by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Tekst
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-8299b4540343c7ce4c2921ec (cited by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Artikel 1. Voor de toepassing van artikel 50, laatste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 50 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 50 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-f9a720149dbb3562e262ba60 (cited by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Art. 2. Dit besluit treedt in werking met ingang van 1 januari 1999.
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-7d58d48e9283405b15862a02 (context by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Art. 3. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 mei 1999.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-c7bf94eeb64e80ef78a8dd5e (cited by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, inzonderheid op artikel 50, laatste lid, ingevoegd door de wet van 26 maart 1999;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen door de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Gelet op de dringende noodzakelijkheid;
Overwegende dat het noodzakelijk is de werkgevers en de werknemers die zij tewerkstellen onverwijld op de hoogte te brengen van wat, voor de toepassing van artikel 50, laatste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, onder normaal loon moet worden verstaan, daar deze bepaling sinds 1 januari 1999 van toepassing is.
Op de voordracht van Onze Minister van Tewerkstelling en Arbeid,
Hebben Wij besloten en besluiten Wij :
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-a24ed7b704ece09c4bf9986e (context by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/1999/05/03/1999012344/justel Link kopiëren
Beeld van de officiële publicatie
```

### employment-contracts-act-1978 p-8be670a9a4bfd16086a6af7f (context by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Art. 49.[2 � 1.]2 In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon.
De arbeidsdag die onderbroken werd wegens deze technische stoornis en die aan de werkman betaald wordt ingevolge het bepaalde in artikel 27, moet beschouwd worden als de eerste dag van de periode van zeven dagen.
De werkman verliest zijn recht op het bij het eerste lid vastgestelde loon, wanneer hij weigert elk vervangingswerk te aanvaarden dat overeenstemt met zijn lichamelijke en verstandelijke geschiktheden en verenigbaar is met zijn beroepskwalificatie. Nochtans is die weigering op zichzelf geen dringende reden die de be�indiging van de overeenkomst rechtvaardigt.
(([1 Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, het volgende mee aan de Rijksdienst voor Arbeidsvoorziening :
1� de datum en de aard van de technische stoornis;
2� de datum van het begin van de schorsing van de uitvoering van de arbeidsovereenkomst.
Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, aan de Rijksdienst voor Arbeidsvoorziening een lijst mee met de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werklieden van wie de arbeidsovereenkomst in haar uitvoering is geschorst.]1
De directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is betekent, binnen de door de Koning vastgestelde voorwaarden en nadere regelen, zijn weigering tot erkenning van de ingeroepen omstandigheden die een technische stoornis vormen in de zin van deze wet.) <W 2001-12-30/30, art. 69, 050; Inwerkingtreding : 18-11-2002>
In dat geval blijft het loon van de werknemer ten laste van de werkgever voor de volledige duur van de schorsing van de uitvoering van de arbeidsovereenkomst.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
(De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
Uiterlijk de vierde dag die de datum van de technische stoornis volgt, deelt de werkgever aan de ondernemingsraad of, bij onstentenis van een ondernemingsraad aan de vakbondsafvaardiging de aard van de technische stoornis mee die deze periode van werkloosheid rechtvaardigt.) <KB254 1983-12-31/49, art. 1, 007>
[1 De Koning bepaalt de voorwaarden waaronder de elektronische mededeling, bedoeld in het vierde en het vijfde lid, vervangen kan worden door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[2 � 2. De werkgever is eveneens verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing van artikel 50, derde lid, of artikel 51, � 3quater, eerste lid.
Als de werkgever zich niet naar de bepalingen van het eerste lid gedraagt of er zich te laat naar gedraagt, zijn de bepalingen van � 1, zevende lid, van toepassing.]2
----------
(1)<W 2011-07-04/03, art. 5, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 45, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978 p-14098c14dd502a9c0e98ccc2 (cited by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4)

```text
Art. 50.Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden.
(Voor de toepassing van dit artikel kan de Koning, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, opgericht bij artikel [4 27 van de wet van 26 juni 2002 betreffende de sluiting van ondernemingen]4, en van de Nationale Arbeidsraad, bepalen wat moet worden verstaan onder het slechte weer dat het werk onmogelijk maakt.) <W 1992-06-26/30, art. 98, 028; Inwerkingtreding : 10-07-1992>
([1 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende het bewijs van het slechte weder en betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49, � 2, eerste lid, of]2 van artikel 51, � 3quater, eerste lid.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
Maakt het weder het werk opnieuw mogelijk, dan moet de werkman verwittigd worden dat het werk wordt hervat.
[5 ...]5
(De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
----------
(1)<W 2011-07-04/03, art. 6, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 11, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 46, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 17, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2013-12-26/08, art. 29, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-00f7f97073566f20f03da580 (context by lk-a63db3cc-dbc8-4edc-ac6d-055db10894d4, lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 51.� 1. (Op advies van het paritair comit� of van de Nationale Arbeidsraad, kan de Koning de voorwaarden bepalen waaronder bij gebrek aan werk wegens economische oorzaken, de uitvoering van de overeenkomst geheel wordt geschorst of een regeling van gedeeltelijke arbeid wordt ingevoerd.
Het koninklijk besluit vermeldt :
1� de wijze waarop en de termijn waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht;
2� de duur van de nieuwe regeling;
3� het maximum aantal werkloosheidsdagen.
[2 Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2.
De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers en de Nationale Arbeidsraad, de minimale termijn bepalen waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht.
[2 De in het tweede lid, 1�, bedoelde kennisgeving en de in het derde lid bedoelde mededeling vermelden :
1� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan en de datum waarop die schorsing of die regeling een einde zal nemen;
2� de data waarop de werklieden werkloos zullen zijn. De in het derde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst.]2
[2 De in het derde lid bedoelde mededeling vermeldt daarenboven :
1� de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen;
2� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
[6 3� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
� 2. Bij ontstentenis van de bij � 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd. Wanneer de volledige schorsing van de uitvoering van de overeenkomst de maximumduur van vier weken heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een nieuwe volledige schorsing of een regeling van gedeeltelijke arbeid kan ingaan.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
[2 De kennisgeving moet vermelden :
1� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;
2� het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn; de in het vijfde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst;
3� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;]2
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-6c6b76ed41ce718d7db95f45 (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Tekst
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-72bb3360559ae8b088937b7e (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Artikel 1. Voor de toepassing van artikel 51, § 7, derde en vierde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-1987e33ea5989f40f4481755 (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 2. De werkgever die zich niet gedraagt naar de in artikel 51, § 7, eerste en derde lid van de wet van 3 juli 1978 bedoelde bepalingen, is gehouden aan de werkman :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;
- in de daaropvolgende periode van zeven dagen, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, zijn normaal loon in de zin van artikel 56 van dezelfde wet te betalen, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-ad04da36f1ab1ed76026bcbd (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 4. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 mei 1999.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-7efe7040072c97d8690e0a87 (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, inzonderheid op artikel 51, § 7, derde en vierde lid, ingevoegd door de wet van 26 maart 1999;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen door de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Gelet op de dringende noodzakelijkheid;
Overwegende dat het noodzakelijk is de werkgevers en de werknemers die zij tewerkstellen onverwijld op de hoogte te brengen van wat, voor de toepassing van artikel 51, § 7, derde en vierde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, onder normaal loon moet worden verstaan;
Op de voordracht van Onze Minister van Tewerkstelling en Arbeid,
Hebben Wij besloten en besluiten Wij :
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-3f335ebb50353caef4f52e16 (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/1999/05/03/1999012341/justel Link kopiëren
Beeld van de officiële publicatie
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-efe0fea9da9f85170e17e22f (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 3. Dit besluit treedt in werking op 1 oktober 1999.
```

### employment-contracts-act-1978 p-d3080e58279770367262458f (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae; excerpt; retrieve the complete passage with source.passages)

```text
[... 2908 characters before]
an de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van � 1.) ((De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermijn vastleggen voor deze regeling van gedeeltelijke arbeid.)) <W 1990-12-29/30, art. 147, 021; Inwerkingtreding : 1991-01-19> <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
Wanneer de in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of ��n arbeidsweek per twee weken omvat, kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden.
(� 3bis. De Koning kan bepalen wat voor de toepassing van dit artikel en de uitvoeringsbesluiten ervan onder het opnieuw invoeren gedurende een volledige arbeidsweek van de regeling van volledige arbeid, wordt verstaan.) <W 1989-12-22/31, art. 151, 019; Inwerkingtreding : 09-01-1990>
(� 3ter. Na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, kan de Koning, per jaar, de duur beperken van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regelingen van gedeeltelijke arbeid, geregeld door of krachtens dit artikel.) <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
(� 3quater. [3 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]3
[4 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]4
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, � 2, eerste lid, of]3 van artikel 50, derde lid.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
� 4. [5 ...]5
� 5. Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van �� 1 of 2 van dit artikel na te leven.
� 5bis. [2 ...]2.
� 6. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken, indien hij hiervan door aanplakking of individuele kennisgeving aan de werklieden mededeling doet, en indien hij ten minste zeven dagen v��r het verstrijken van de bij of krachtens � 1, � 2, eerste lid en � 3, eerste lid, bepaalde periodes de regeling van volledige arbeid opnieuw invoert. Mededeling van de aanplakking of van de individuele kennisgeving moet in de bij (� 2, vijfde lid), bepaalde vormen aan de Rijksdienst voor Arbeidsvoorziening worden gezonden. <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
� 7. De werkgever die zich niet gedraagt naar de bepalingen van �� 1, 2 en 5 betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij of ter uitvoering van � 1, � 2, eerste lid, en � 3, eerste lid, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de werkman te betalen gedurende de periode die deze grenzen te buiten gaat.
```

### employment-contracts-act-1978 p-1b253d1764db47c90e70bbce (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
(De werkgever die zich niet gedraagt naar de bepalingen van � 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in � 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
[1 � 8. De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst, voor elke dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen.
Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50.]1
[4De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het tweede en het vijfde lid voor elke werkloosheidsdag in toepassing van de artikelen 49, 50 of dit artikel tijdens de welke de werkman geen recht heeft gehad uit hoofde van de werkgever op de in artikel 51ter, tweede lid, bedoelde opleiding]4
----------
(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>
(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >
(5)<W 2013-12-26/08, art. 30, 080; Inwerkingtreding : 01-01-2014>
(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-1480a7883b2375ca735b67a7 (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, � 3 en 8, � 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### order-of-architects-act-1963-06-26 p-54b2cfe404c28d8510163ee1 (cited by lk-80371164-5b0f-4e8e-91a3-55fcd80abd89)

```text
Artikel 1. Er wordt een Orde van architecten ingesteld. Zij bezit rechtspersoonlijkheid.
```

### order-of-architects-act-1963-06-26 p-dd872e07c798716436ee401d (cited by lk-80371164-5b0f-4e8e-91a3-55fcd80abd89)

```text
Art. 2.De Orde van architecten heeft tot taak de voorschriften van de plichtenleer voor het beroep van architect te bepalen en ze te doen naleven. Zij houdt toezicht op de eer, de discretie en de waardigheid van de leden van de Orde in de uitoefening of naar aanleiding van de uitoefening van hun beroep. Zij doet aangifte bij de rechterlijke overheid van elke inbreuk op de wetten en reglementen tot bescherming van de titel en van het beroep van architect.
[1 De Orde van architecten verwerkt de persoonsgegevens die nodig zijn voor de uitoefening van haar opdrachten in overeenstemming met Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG, hierna te noemen "de algemene verordening gegevensbescherming". De Orde van architecten is de verwerkingsverantwoordelijke bedoeld in die verordening.
De Orde van architecten duidt een functionaris voor gegevensbescherming aan die belast is met de functie en de opdrachten bedoeld in de algemene verordening gegevensbescherming.
In het kader van haar opdrachten, en met name het identificeren en contacteren van haar leden en het verzekeren van de regelmatigheid van de verkiezingen door de hoedanigheid van de kiezers en de kandidaten te controleren, kan de Orde gebruikmaken van het identificatienummer in het Rijksregister of van het identificatienummer in de Kruispuntbank van de Sociale Zekerheid of, in bijkomende orde, de naam, de voornaam, de geboortedatum, het beroepsadres, de woonplaats en de contactgegevens van haar leden verzamelen.
Alleen de naam, de voornaam, het beroepsadres en de professionele contactgegevens mogen worden gepubliceerd om een bij de Orde ingeschreven persoon te identificeren.
De persoonsgegevens die door de Orde worden verwerkt, mogen gedurende maximaal tien jaar na de weglating van de ingeschreven persoon bewaard worden, tenzij die gegevens verband houden met het beheer van een lopend geschil en voor zover die gegevens strikt noodzakelijk zijn voor het beheer van dat geschil en gedurende de tijd die strikt noodzakelijk is voor het beheer van dat geschil.
De Koning kan specifieke bewaartermijnen voor gegevens vaststellen op basis van het doel en de aard van de betrokken gegevens, zonder dat deze termijnen de in het zesde lid bedoelde maximumtermijn mogen overschrijden.]1
----------
(1)<W 2023-10-09/06, art. 2, 019; Inwerkingtreding : 23-12-2023>
```

### order-of-architects-act-1963-06-26 p-c8a0e262b41672c13b6e87c5 (context by lk-80371164-5b0f-4e8e-91a3-55fcd80abd89)

```text
Art. 3. De Orde van architecten omvat al de personen die op één van de tabellen van de Orde of op een lijst van stagiairs zijn ingeschreven.
```

### order-of-architects-act-1963-06-26 p-1e0b5c71e87e13b5fccdd5c1 (context by lk-80371164-5b0f-4e8e-91a3-55fcd80abd89)

```text
Tekst
HOOFDSTUK I. - Benaming, opdracht en samenstelling van de Orde.
```

### order-of-architects-act-1963-06-26 p-2dfd5aba76330a34938bb83b (context by lk-80371164-5b0f-4e8e-91a3-55fcd80abd89, lk-a6059478-43a5-400a-9658-6b7ec5d20957, lk-a9d52fd4-3b35-40e7-997e-3d24155b2ae4, lk-ee9340db-eb91-48f7-9aa7-a29517a19227)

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
Dossiernummer : 1963062630
Naar boven
Naar boven
```

### order-of-architects-act-1963-06-26 p-cbb20bb88262eb4fdb5b50a1 (cited by lk-80371164-5b0f-4e8e-91a3-55fcd80abd89, lk-a6059478-43a5-400a-9658-6b7ec5d20957, lk-a9d52fd4-3b35-40e7-997e-3d24155b2ae4, lk-ee9340db-eb91-48f7-9aa7-a29517a19227)

```text
Titel
1963062602
26 JUNI 1963. - Wet tot instelling van een orde van architecten. (NOTA : Raadpleging van vroegere versies vanaf 20-05-1989 en tekstbijwerking tot 31-07-2026)
Publicatie: 5 juli 1963
Nummer: 1963062602
bladzijde: 6945
Dossiernummer: 1963-06-26/30
Inwerkingtreding : 15 juli 1963
21 gearchiveerde versies
17 uitvoeringbesluiten
```

### order-of-architects-act-1963-06-26 p-a424a3175c5157e54d82a602 (context by lk-80371164-5b0f-4e8e-91a3-55fcd80abd89, lk-a6059478-43a5-400a-9658-6b7ec5d20957, lk-a9d52fd4-3b35-40e7-997e-3d24155b2ae4, lk-ee9340db-eb91-48f7-9aa7-a29517a19227)

```text
Inhoudstafel
HOOFDSTUK I. - Benaming, opdracht en samenstelling van de Orde.
```

### order-of-architects-act-1963-06-26 p-84632d6e690f26e0fe30a3f4 (context by lk-a6059478-43a5-400a-9658-6b7ec5d20957)

```text
Art. 52.[1 § 1. De Raden van de Orde kennen automatisch een vrijstelling van de stage bedoeld in artikel 50 toe aan de onderdanen van de lidstaten die een diploma, certificaat of andere akten bezitten, bedoeld in artikel 1, §§ 2 tot en met 2/3, van de wet van 20 februari 1939 op de bescherming van den titel en van het beroep van architect. Ze kennen dergelijke vrijstelling ook toe wanneer ze vaststellen dat de diploma's, certificaten of andere titels voldoen aan de voorwaarden vermeld in bijlage 1a van de wet van 20 februari 1939 op de bescherming van den titel en van het beroep van architect.
Het eerste lid is niet van toepassing op diploma's, certificaten of andere akten afgeleverd door een Belgische instelling bedoeld in bijlage 1b en 2a van de wet van 20 februari 1939 op de bescherming van den titel en van het beroep van architect.
§ 2. De Raden van de Orde kunnen volgens de voorwaarden bepaald door de Koning, een gehele of gedeeltelijke vrijstelling van stage verlenen aan de volgende personen :
1° de onderdanen van lidstaten die in het buitenland prestaties hebben geleverd die gelijkwaardig met de stage worden geacht;
2° de onderdanen van derde landen die het beroep in het buitenland gedurende meer dan twee jaar hebben uitgeoefend.
In dat geval zijn de voor de tuchtstraffen geldende regels inzake rechtspleging en beroep van toepassing.]1
----------
(1)<W 2017-07-21/32, art. 10, 017; Inwerkingtreding : 11-08-2017>
HOOFDSTUK V. - Strafbepaling.
```

### order-of-architects-act-1963-06-26 p-db7b54f9ea423c72f88ba466 (cited by lk-a6059478-43a5-400a-9658-6b7ec5d20957)

```text
Art. 53. <KB 1990-09-12/31, art. 8, 003; Inwerkingtreding : 29-10-1990> (Met gevangenisstraf van acht dagen tot drie maanden en een geldboete van 200 euro tot 1 000 euro, of slechts één van deze twee straffen, worden gestraft) degenen die, zonder ingeschreven te zijn op een tabel van de Orde of op een lijst van stagiairs of in het register waarvan sprake is in artikel 8, of zonder daartoe gemachtigd te zijn of tijdens de duur van de schorsing, plannen opmaken waarvoor wettelijk de medewerking van een architect is vereist. <W 2006-02-15/45, art. 15, 008; Inwerkingtreding : 01-07-2007>
(De rechtspersonen zijn burgerlijk aansprakelijk voor de betaling van de geldboeten en het uitvoeren van de herstelmaatregelen die aan hun organen en aangestelde worden opgelegd.) <W 2006-02-15/45, art. 15, 008; Inwerkingtreding : 01-07-2007>
HOOFDSTUK VI. - Opheffingsbepaling.
```

### order-of-architects-act-1963-06-26 p-b542e324c18318d5bfaab5d1 (context by lk-a6059478-43a5-400a-9658-6b7ec5d20957)

```text
Art. 54. <opheffingsbepaling: KB 1939-02-20/30, art. 9>
HOOFDSTUK VII. - Overgangsbepalingen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (context by lk-a6059478-43a5-400a-9658-6b7ec5d20957)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (cited by lk-a6059478-43a5-400a-9658-6b7ec5d20957)

```text
Art. 78. Omzetting en bepaling van de strafmaat in bijzondere wetten die geen strafniveau bepalen
§ 1. Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:
1° indien het maximum van de hoofdstraf bestaat uit levenslange opsluiting of levenslange hechtenis, moet dit worden gelezen als een straf van niveau 8;
2° indien het maximum van de hoofdstraf bestaat uit meer dan twintig jaar opsluiting of hechtenis tot ten hoogste dertig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 7;
3° indien het maximum van de hoofdstraf bestaat uit meer dan vijftien jaar opsluiting of hechtenis tot ten hoogste twintig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 5;
4° indien het maximum van de hoofdstraf bestaat uit meer dan tien jaar opsluiting of hechtenis tot ten hoogste vijftien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 4;
5° indien het maximum van de hoofdstraf bestaat uit vijf jaar opsluiting of hechtenis tot ten hoogste tien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 3;
6° indien het maximum van de hoofdstraf bestaat uit meer dan drie jaar gevangenisstraf tot ten hoogste vijf jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 3;
7° indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2;
8° indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1;
9° indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1.
In afwijking van artikel 36, achtste lid, 1°, en artikel 38, negende lid, 1°, bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
Indien het maximum van de hoofdstraf bestaat uit een gevangenisstraf van ten hoogste zeven dagen of een geldboete van ten hoogste 25 euro, moet de strafbaarstelling als opgeheven worden beschouwd.
§ 2. Indien naast de hoofdstraffen bedoeld in paragraaf 1, eerste lid, 1° tot 8°, de bijzondere wet voorziet in een geldboete als bijkomende straf, bestaat het minimale en maximale bedrag van de geldboete, in afwijking van artikel 52, § 1, uit het bedrag dat in de bijzondere wet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete dat in de bijzondere wet respectievelijk is bepaald, verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
§ 3. De poging tot het plegen van het misdrijf bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°, is niet strafbaar.
§ 4. Behoudens indien de bijzondere strafwet een bepaling bevat die hoofdstuk VII van boek 1 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, is artikel 19 niet van toepassing op de misdrijven bestraft met een straf omschreven in paragraaf 1, eerste lid, 1° tot 8°.
§ 5. Behoudens indien de bijzondere strafwet een bepaling bevat die artikel 85 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°.
§ 6. Bij de keuze van de straf en de strafmaat binnen het na de toepassing van deze bepaling verkregen strafniveau legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald.
§ 7. Indien de bijzondere strafwet verwijst naar "misdaden", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 4, 5, 6, 7 of 8 is gesteld".
Indien de bijzondere strafwet verwijst naar "wanbedrijven", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 1, 2 of 3 is gesteld".
```

### criminal-code-book-1-introduction-act-2024-02-29 p-106075a4d6f6db30207f0222 (context by lk-a6059478-43a5-400a-9658-6b7ec5d20957)

```text
§ 8. Behoudens indien de wet anders bepaalt, moet in de wettelijke bepalingen die voor hun toepassing verwijzen naar een strafdrempel van een gevangenisstraf van minimum een jaar, deze verwijzing worden gelezen als een verwijzing naar een gevangenisstraf van niveau 2, bepaald door artikel 36."
HOOFDSTUK 3. - Wijzigingsbepalingen
Afdeling 1.
<Opgeheven bij W 2026-03-16/08, art. 125, 003; Inwerkingtreding : 31-08-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-a6059478-43a5-400a-9658-6b7ec5d20957)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-a6059478-43a5-400a-9658-6b7ec5d20957)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-a6059478-43a5-400a-9658-6b7ec5d20957)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### order-of-architects-act-1963-06-26 p-0e0b77ec88c859dc4b0fb49c (context by lk-a9d52fd4-3b35-40e7-997e-3d24155b2ae4, lk-ee9340db-eb91-48f7-9aa7-a29517a19227)

```text
Art. 7.In iedere provincie is er een raad van de Orde met rechtsmacht over de leden van de Orde, die in deze provincie de (hoofdzetel van hun activiteit indien het gaat om een natuurlijke persoon of hun [2 ...]2 zetel als het gaat om een rechtspersoon) gevestigd hebben. Voor de stagiairs wordt als zodanig beschouwd, de zetel van het lid van de Orde bij wie zij hun stage doormaken [2 of, als die zetel niet in België is gevestigd, de plaats waar de stagiair zijn woonplaats of hoofdverblijfplaats heeft in België]2. [2 Bij gebrek daaraan valt de stagiair onder de raad van de Orde van zijn keuze zoals vermeld in zijn aanvraag, onder de raden die de taal gebruiken waarin hij zijn aanvraag heeft ingediend.]2 <W 2006-02-15/45, art. 8, 008; Inwerkingtreding : 01-07-2007>
In de provincies [1 Vlaams-Brabant,]1 Antwerpen, Limburg, Oost-Vlaanderen en West-Vlaanderen is de door de raden van de Orde gebruikte taal het Nederlands.
In de provincies [1 Waals-Brabant,]1 Henegouwen, Luik, Luxemburg en Namen is de door de raden van de Orde gebruikte taal het Frans.
[1 ...]1
[1 De leden natuurlijk persoon en de leden rechtspersoon die respectievelijk de hoofdzetel van hun activiteit of hun zetel gevestigd hebben in de gemeenten van de Brusselse agglomeratie ressorteren naar keuze onder de raad van de Orde van Vlaams-Brabant en Brussel-Hoofdstad of onder de raad van de Orde van Brussel-Hoofdstad en Waals-Brabant.]1
In afwijking van de regels inzake de territoriale bevoegdheid van de raden van de Orde, zoals deze in dit artikel zijn bepaald, kan elk lid dat geen voldoende kennis heeft van de door de raad van de Orde, waaronder hij normaal ressorteert, bij de rechtspleging gebruikte taal, bij de aanvang van het tegen hem ingestelde onderzoek vragen dat de rechtspleging in de andere taal wordt voortgezet. Over deze aanvraag wordt beslist bij een met redenen omklede beslissing, vatbaar voor hoger beroep, ingesteld door het betrokken lid.
Zo daartoe aanleiding bestaat, wordt betrokkene bij de beslissing verwezen naar de meest nabije raad van de Orde die gebruik maakt van de andere taal.
----------
(1)<W 2024-02-09/19, art. 67, 020; Inwerkingtreding : 31-03-2024>
(2)<W 2026-07-20/03, art. 2, 022; Inwerkingtreding : 10-08-2026>
```

### order-of-architects-act-1963-06-26 p-38975c63abf6b13b410af6ef (cited by lk-a9d52fd4-3b35-40e7-997e-3d24155b2ae4, lk-ee9340db-eb91-48f7-9aa7-a29517a19227; excerpt; retrieve the complete passage with source.passages)

```text
Art. 8.<KB 1990-12-09/31, art. 2, 003; Inwerkingtreding : 29-10-1990> (§ 1.) <W 2008-11-21/50, art. 8, 1°, 013; Inwerkingtreding : 21-02-2009> Wanneer zij wensen het beroep uit te oefenen en, hetzij blijvend, hetzij tijdelijk, de zetel van hun activiteit in België te vestigen, zijn [2 de onderdanen van de lidstaten van de Europese Unie alsook de andere staten waarop richtlijn 2005/36/EG van het Europees Parlement en de Raad van 7 september 2005 betreffende de erkenning van beroepskwalificaties, laatst gewijzigd bij richtlijn 2013/55/EU van het Europees Parlement en de Raad van 20 november 2013 van toepassing is, hierna "de lidstaten" genoemd die gemachtigd zijn tot het uitoefenen van het beroep van architect krachtens artikel 1 van de wet van 20 februari 1939 op de bescherming van den titel en van het beroep van architect, alsmede de onderdanen van derde landen]2 die gemachtigd zijn tot het uitoefenen van het beroep van architect in België krachtens artikel 8 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect, verplicht vooraf hun inschrijving op de tabel van de Orde of op de lijst van de stagiairs bij de bevoegde raad van de Orde aan te vragen overeenkomstig de in artikel 7 bepaalde voorschriften. (Die verplichting geldt eveneens voor de rechtspersonen bedoeld in artikel 2, § 2, van de wet van 20 februari 1939.) <W 1998-02-10/33, art. 55, 005; Inwerkingtreding : 11-10-2000> <W 2006-02-15/45, art. 9, 008; Inwerkingtreding : 01-07-2007>
(§ 2.) <W 2008-11-21/50, art. 6, 2°, 013; Inwerkingtreding : 21-02-2009> De [2 onderdanen van derde landen]2 die het beroep van architect in het buitenland uitoefenen en hun beroep bij gelegenheid in België wensen uit te oefenen, zijn verplicht zich daartoe vooraf te doen machtigen door de raad van de Orde van het gebied waarin zij voornemens zijn hun activiteit uit te oefenen. <W 1998-02-10/33, art. 55, 005; Inwerkingtreding : 11-10-2000>
[2 Wanneer de onderdanen van de lidstaten zich in het kader van het vrij verrichten van diensten, voor het eerst naar België begeven om er tijdelijk en incidenteel het beroep van architect uit te oefenen, stellen zij de Orde van Architecten hiervan vooraf in kennis door middel van een schriftelijke verklaring, met daarin de gegevens betreffende verzekeringsdekking of soortgelijke individuele of collectieve vormen van bescherming inzake beroepsaansprakelijkheid. [3 ...]3 [3 Het tijdelijke en incidentele karakter van de dienstverrichting wordt per geval beoordeeld, met name in het licht van de duur, frequentie, regelmaat en continuïteit van de verrichting.]3 Deze onderdanen worden door de Orde van Architecten ingeschreven in het register van de dienstverrichting. De verklaring wordt eenmaal per jaar verlengd indien de dienstverrichter voornemens is om gedurende dat jaar in België tijdelijke of incidentele diensten te verrichten. De dienstverrichter mag de verklaring met alle middelen aanleveren.]2
[2 Bij de eerste dienstverrichting of indien zich een wezenlijke verandering heeft voorgedaan, moet deze verklaring vergezeld zijn van :]2
1° een attest waaruit blijkt dat de betrokkene de desbetreffende werkzaamheden wettig uitoefent in de Lid-Staat waar hij gevestigd is;
2° een attest waaruit blijkt dat de betrokkene één van de diploma's, certificaten of andere titels bezit, [2 bedoeld in artikel 1, §§ 2 [4 tot en met 3]4, [3 of in bijlage 1a,]3]2 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect [4 , of een andere beroepskwalificatie bedoeld in artikel 9, § 2, c), van de wet van 12 februari 2008 tot instelling van een algemeen kader voor de erkenning van EU-beroepskwalificaties]4;
3° (in het geval noch het beroep noch de opleiding die toegang verleent tot het beroep gereglementeerd is in de lidstaat van vestiging, een attest waaruit blijkt dat de dienstverrichter het beroep van architect in de tien jaren die voorafgaan aan de dienstverrichting gedurende ten minste [2 één]2 jaar heeft uitgeoefend;) <W 2008-11-21/50, art. 6, 4°, 013; Inwerkingtreding : 21-02-2009>
4° [2 ...]2
(5° een bewijs van de nationaliteit van de dienstverrichter.) <W 2008-11-21/50, art. 6, 5°, 013; Inwerkingtreding : 21-02
[... 1651 characters]
staten als bedoeld in paragraaf 1 met uitzondering van België, waar de dienstverrichter wettelijk gevestigd is.
Bovendien wanneer de dienstverrichter niet over een diploma, certificaat of andere akten beschikt bedoeld in artikel 1, §§ 1 tot en met 2/3, van de wet van 20 februari 1939 op de bescherming van den titel en van het beroep van architect, kan de Orde, volgens de voorwaarden en nadere regels voorzien in artikel 9, § 4, van de wet van 12 februari 2008 tot instelling van een algemeen kader voor de erkenning van EU-beroepskwalificaties, voor de eerste dienstverrichting de beroepskwalificaties van de dienstverrichter controleren en, in voorkomend geval hem een proeve van bekwaamheid opleggen.
De bepalingen inzake de gedeeltelijke toegang bedoeld in artikel 5/9 van de wet van 12 februari 2008 tot instelling van een algemeen kader voor de erkenning van EU-beroepskwalificaties, zijn van toepassing indien de dienstverrichter het beroep van architect gedeeltelijk wenst uit te oefenen. De bepalingen betreffende het waarschuwingsmechanisme, de centrale toegang tot informatie en elektronische procedures bedoeld in de artikelen 27/1 en 27/2 van de wet van 12 februari 2008 tot instelling van een algemeen kader voor de erkenning van EU-beroepskwalificaties zijn van toepassing.]2
----------
(1)<W 2009-12-30/01, art. 79, 015; Inwerkingtreding : 10-01-2010>
(2)<W 2017-07-21/32, art. 6, 017; Inwerkingtreding : 11-08-2017>
(3)<W 2021-08-29/23, art. 4, 018; Inwerkingtreding : 07-10-2021>
(4)<W 2024-05-03/40, art. 4, 021; Inwerkingtreding : 22-06-2024>
```

### order-of-architects-act-1963-06-26 p-b6a894a8c3275769186462cc (context by lk-a9d52fd4-3b35-40e7-997e-3d24155b2ae4, lk-ee9340db-eb91-48f7-9aa7-a29517a19227)

```text
Art. 8/1. [1 De bevoegde raad van de Orde bevestigt binnen één maand de ontvangst van het dossier van de aanvrager, en deelt in voorkomend geval mee welke documenten ontbreken.
De procedure voor de behandeling van een aanvraag om een gereglementeerd beroep te mogen uitoefenen, moet uiterlijk drie maanden na de indiening van het volledige dossier van de betrokkene door een met redenen omkleed besluit van de bevoegde raad van de Orde worden afgesloten. Deze uiterste datum kan echter met één maand worden verlengd indien de betrokkene geen diploma, certificaat of andere titel bezit, bedoeld in artikel 1, §§ 2 tot en met 2/3, of in bijlage 1a, van de wet van 20 februari 1939 op de bescherming van den titel en van het beroep van architect.]1
----------
(1)<Ingevoegd bij W 2021-08-29/23, art. 5, 018; Inwerkingtreding : 07-10-2021>
```

### order-of-architects-act-1963-06-26 p-0ed6c0c4cb759f69931e1f9d (context by lk-ee9340db-eb91-48f7-9aa7-a29517a19227)

```text
Art. 4. Niemand mag op een tabel van de Orde of op een lijst van stagiairs worden ingeschreven als hij niet voldoet aan de voorwaarden gesteld bij de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect.
```

### order-of-architects-act-1963-06-26 p-37cbe24db9da2f18bc559084 (cited by lk-ee9340db-eb91-48f7-9aa7-a29517a19227)

```text
Art. 5. Niemand mag in België het beroep van architect in welke hoedanigheid ook uitoefenen als hij niet op één van de tabellen van de Orde of op een lijst van stagiairs is ingeschreven (of indien hij niet heeft voldaan aan de bepalingen van het (eerste of tweede lid van § 2) van artikel 8). <KB 1990-09-12/31, art. 1, 003; Inwerkingtreding : 29-10-1990> <W 2008-11-21/50, art. 5, 013; Inwerkingtreding : 21-02-2009>
```

### order-of-architects-act-1963-06-26 p-4c27794ec4c2e08a8ecbeea1 (context by lk-ee9340db-eb91-48f7-9aa7-a29517a19227)

```text
Art. 5/1. [1 De persoonsgegevens van de tabel en van de lijst van stagiairs die gepubliceerd worden op de internetsite van de Orde van architecten zijn de volgende:
1° de naam en de voornaam van de ingeschreven persoon;
2° de contactgegevens;
3° het inschrijvingsnummer op de tabel of op de lijst van stagiairs van de raad van de Orde bedoeld in artikel 7 waarop de persoon is ingeschreven.]1
----------
(1)<Ingevoegd bij W 2023-10-09/06, art. 3, 019; Inwerkingtreding : 23-12-2023>
HOOFDSTUK II. - De organen van de Orde.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-c7980e7aac062f34d613907a (cited by lk-0449aa30-2e2b-4a11-9fec-35d0a74d18ad, lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73)

```text
Art. 8. Vanaf de bij artikel 13 vastgestelde datum zullen de sectorintreders de basisveiligheidsopleiding moeten hebben gevolgd binnen de maand die volgt op het begin van hun tewerkstelling op een bouwplaats.
In afwijking van vorig lid, wanneer het begin van de tewerkstelling op de bouwplaats plaats grijpt in de maanden juli of augustus, moet de basisveiligheidsopleiding ten laatste op 30 september gevolgd zijn.
Deze bepaling doet geen afbreuk aan de regels die staan bij artikel 3 van de collectieve arbeidsovereenkomst van 4 december 2014 tot vaststelling van de voorwaarden en modaliteiten van uitzendarbeid in het bouwbedrijf (registratienr. 125614/CO/124) die integraal van toepassing blijven.
HOOFDSTUK IV. - Basisveiligheidsopleiding beter aangepast aan de sector
```

### pc124-basic-safety-cao-binding-2023-02-17 p-d66fa6fc9b939b184143b3e6 (cited by lk-0449aa30-2e2b-4a11-9fec-35d0a74d18ad, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73)

```text
Art. 9. Constructiv wordt belast met het ontwikkelen van een basisveiligheidsopleiding met een duur van 8 uur. Deze opleiding zal aangepast aan de sector moeten zijn en zal praktische aanvullingen omvatten die aangepast zijn aan de beroepen. Daartoe zullen de beroepen worden gegroepeerd in de volgende categorieën :
- basisveiligheidsopleiding voor de ruwbouwberoepen;
- basisveiligheidsopleiding voor de afwerkingsberoepen;
- basisveiligheidsopleiding voor de dakwerkberoepen;
- basisveiligheidsopleiding voor de wegenbouwberoepen;
- basisveiligheidsopleiding voor de schrijnwerkberoepen;
- basisveiligheidsopleiding voor niet hierboven vermelde beroepen.
Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv moet binnen de 3 maanden na de inwerkingtreding van deze collectieve arbeidsovereenkomst een besluit nemen over de inhoud van deze basisveiligheidsopleiding. Binnen dezelfde termijn neemt het tevens een besluit over voorstellen tot aanpassing van de inhoud van deze opleiding.
Toekomstige en/of noodzakelijke aanpassingen aan de inhoud van deze opleidingen zullen steeds op 1 januari van het jaar volgend op de doorgevoerde aanpassingen in werking treden.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-c67938cd770fab8bc4ffd229 (context by lk-0449aa30-2e2b-4a11-9fec-35d0a74d18ad)

```text
Art. 10. Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv kan, op basis van een dossier dat is ingediend door een opleidingscentrum met sectorale erkenning op basis van de bepalingen van de collectieve arbeidsovereenkomst van 16 december 2021 - Organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 170940/CO/124), besluiten de basisveiligheidsopleiding te erkennen als gelijkwaardig aan de opleiding die is ontwikkeld op basis van artikel 9 van deze overeenkomst.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-a43633d23f1dcaf078e8eba9 (cited by lk-0449aa30-2e2b-4a11-9fec-35d0a74d18ad, lk-2923c245-9283-416e-a1dc-8292bf0b2186, lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de, lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Art. 11. Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv is gemachtigd alle aanvullende maatregelen te nemen die niet in deze overeenkomst zijn vastgesteld, of deze nader te omschrijven.
In het bijzonder is het aan dit comité om aan te geven hoe de voltooiing van deze basisveiligheidsopleiding zal moeten worden aangetoond.
HOOFDSTUK V. - Overgangs- en slotbepalingen
```

### pc124-basic-safety-cao-binding-2023-02-17 p-7ef5f5aecb9df77b3b37590c (cited by lk-0449aa30-2e2b-4a11-9fec-35d0a74d18ad, lk-2923c245-9283-416e-a1dc-8292bf0b2186, lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de, lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Art. 12. Deze overeenkomst wordt gesloten voor onbepaalde duur met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten. Zij treedt in werking op 1 april 2022.
Ze kan worden opgezegd door één der partijen met inachtneming van een opzeggingstermijn van 6 maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-e9ec1e765e8492caca75ca2b (cited by lk-0449aa30-2e2b-4a11-9fec-35d0a74d18ad, lk-2923c245-9283-416e-a1dc-8292bf0b2186, lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73, lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de, lk-3b102188-c037-49c3-877b-2961aa4166af)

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
Inhoudstafel van 0 x
Zoeken
Lijst
Numac : 2023200455
Publicatie van 24 april 2023
2023200455
```

### pc124-basic-safety-cao-binding-2023-02-17 p-16f45454e1bbba0147a397d8 (cited by lk-0449aa30-2e2b-4a11-9fec-35d0a74d18ad, lk-2923c245-9283-416e-a1dc-8292bf0b2186, lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73, lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de, lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
17 FEBRUARI 2023. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de basisveiligheidsopleidingen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-basic-safety-cao-binding-2023-02-17 p-073fd42fb36d3093f47ed18f (cited by lk-0449aa30-2e2b-4a11-9fec-35d0a74d18ad, lk-2923c245-9283-416e-a1dc-8292bf0b2186, lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73, lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de, lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de basisveiligheidsopleidingen.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-cafe608f19836975f51d89ce (context by lk-0449aa30-2e2b-4a11-9fec-35d0a74d18ad, lk-2923c245-9283-416e-a1dc-8292bf0b2186, lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de, lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Art. 13. Om alle personen op wie de bepalingen van deze overeenkomst van toepassing zijn de gelegenheid te geven aan deze nieuwe verplichting te voldoen, geldt een overgangsperiode van 6 maanden vanaf de inwerkingtreding van deze overeenkomst.
Indien het om objectieve en/of praktische organisatorische redenen voor de betrokkenen niet mogelijk is uiterlijk binnen de 6 maanden zoals bedoeld in vorig lid aan de overeenkomst te voldoen, kan deze termijn in overleg met de syndicale afvaardiging met maximaal 6 maanden worden verlengd. Voor bedrijven die niet over een syndicale afvaardiging beschikken, kan deze termijn mits melding aan Constructiv met maximaal 6 maanden worden verlengd. Dit uitstel mag in geen geval langer duren dan tot 31 maart 2023.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-1c2fc0dd9fb7313422cb9af7 (context by lk-2923c245-9283-416e-a1dc-8292bf0b2186)

```text
§ 3. Ze doet geen afbreuk aan de bepalingen betreffende de veiligheidsopleidingen bepaald door de collectieve arbeidsovereenkomst van 16 december 2021 - Organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 170940/CO/124).
HOOFDSTUK II. - Regels voor de basisveiligheidsopleidingen
Afdeling 1. - Principe
```

### pc124-basic-safety-cao-binding-2023-02-17 p-42e6e062171a3b447879a82f (cited by lk-2923c245-9283-416e-a1dc-8292bf0b2186, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f)

```text
Art. 3. Onder "basisveiligheidsopleiding" wordt verstaan : een opleiding die bedoeld is om de deelnemers bewust te maken van de risico's waarmee zij op een bouwplaats kunnen worden geconfronteerd, ongeacht of deze risico's voortvloeien uit hun eigen activiteit dan wel uit andere bouwactiviteiten die in hun omgeving worden verricht. Ook basiskennis van de wettelijke preventieprincipes, de toepassing van aangepaste preventiemaatregelen en het veilig gedrag op een bouwplaats maken deel uit van deze basisveiligheidsopleiding. Deze opleiding moet een totale duur van ten minste 8 uur hebben.
Het in artikel 23 van de statuten van Constructiv bedoelde beheerscomité is belast met het opstellen, valideren en controleren van de lijst van basisveiligheidsopleidingen die voldoen aan de in het eerste lid van dit artikel vastgestelde eisen.
Afdeling 2. - Bouwplaatsen waar een veiligheidscoördinator verplicht is
```

### pc124-basic-safety-cao-binding-2023-02-17 p-abe992c504468f975cc8d216 (cited by lk-2923c245-9283-416e-a1dc-8292bf0b2186, lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f)

```text
Art. 4. Overeenkomstig de bepalingen die staan in de Codex Welzijn op het werk en het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke en mobiele bouwplaatsen moeten op bouwplaatsen waar een veiligheidscoördinator verplicht is alle arbeiders van de bedrijven bedoeld bij artikel 1 van deze collectieve arbeidsovereenkomst een basisopleiding VCA of een gelijkwaardige opleiding gevolgd hebben die voldoet aan de voorwaarden gesteld bij artikel 3 van deze overeenkomst in een opleidingscentrum dat erkend is door het beheerscomité bedoeld bij artikel 23 van de statuten van Constructiv.
Afdeling 3. - Andere bouwplaatsen waarvoor een veiligheidscoördinator niet verplicht is
```

### pc124-basic-safety-cao-binding-2023-02-17 p-08546f96345aea0ace976af8 (context by lk-2923c245-9283-416e-a1dc-8292bf0b2186, lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73, lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 17 februari 2023.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 mei 2022
Basisveiligheidsopleidingen (Overeenkomst geregistreerd op 18 juli 2022 onder het nummer 174204/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-basic-safety-cao-binding-2023-02-17 p-3e3e7cc14ac054ace4ce94e7 (cited by lk-2923c245-9283-416e-a1dc-8292bf0b2186, lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de bouwsector (PC 124).
```

### pc124-basic-safety-cao-binding-2023-02-17 p-3e5edb304551f208e3752f96 (context by lk-2923c245-9283-416e-a1dc-8292bf0b2186, lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73)

```text
Art. 2. § 1. Deze overeenkomst heeft tot doel de bijzondere regelgevingsbepalingen vast te stellen betreffende de basisveiligheidsopleidingen voor de arbeiders bedoeld bij artikel 1 van deze overeenkomst.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-c97fa6069e0c752861bd8cb8 (cited by lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73, lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de)

```text
Art. 5. Voor de overige bouwplaatsen ontwikkelt Constructiv een opleidingsprogramma voor de in artikel 1 bedoelde bedrijven om een bevoegde interne persoon in staat te stellen een basisveiligheidsopleiding te geven die voldoet aan de voorwaarden gesteld bij artikelen 3 en/of 9 van deze overeenkomst.
Om de kwaliteit van deze interne basisveiligheidsopleiding te vrijwaren is de interne preventieadviseur, daar waar mogelijk en van toepassing, één van de mogelijke bevoegde personen om deze opleiding te geven. In elk geval zal de kwaliteit van de basisveiligheidsopleiding door Constructiv worden gevrijwaard.
Deze interne basisveiligheidsopleiding, die wordt verzorgd door een bevoegde interne persoon, met behulp van het opleidingsprogramma zoals bedoeld in het eerste lid, moet een totale duur van ten minste 8 uur hebben.
Een onderneming bedoeld bij artikel 1 die deze basisveiligheidsopleidingen niet intern wil of kan organiseren, richt zich tot een opleidingscentrum erkend door het beheerscomité bedoeld bij artikel 23 van de statuten van Constructiv.
Afdeling 4. - Vrijstellingen - gelijkstellingen en assimilaties
```

### pc124-basic-safety-cao-binding-2023-02-17 p-abb01d0f12b8298090ad777c (cited by lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73, lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de)

```text
Art. 6. De bij artikel 1 van deze overeenkomst bedoelde arbeiders voldoen aan de verplichting een basisveiligheidsopleiding te hebben gevolgd indien ze het bewijs leveren dat :
- ze reeds in het bezit zijn van een geldig VCAcertificaat; of
- dat ze reeds in het bezit zijn van een door Constructiv afgegeven of gevalideerd getuigschrift waaruit blijkt dat de gevolgde basisveiligheidsopleiding voldoet aan de voorwaarden bepaald door artikel 3 van deze overeenkomst; of
- ze in de afgelopen 15 jaar ten minste 5 jaar ervaring in de bouwsector hebben opgedaan; of
- ze reeds een door Constructiv gevalideerde veiligheidsopleiding voor de bouw hebben gevolgd; of
- ze voldoen aan de voorwaarden van artikel 3 van de collectieve arbeidsovereenkomst van 4 december 2014 tot vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienr. 125614/CO/124).
```

### pc124-basic-safety-cao-binding-2023-02-17 p-54e9b07bb94761a21a63fa0b (context by lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73, lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de)

```text
Art. 7. § 1. Wanneer de basisveiligheidsopleiding in een ander Europese Unie-land is gevolgd, wordt deze gelijkgesteld met de in het kader van deze overeenkomst georganiseerde opleiding indien deze heeft geleid tot een geldig VCA-certificaat en daarvan een bewijs wordt voorgelegd.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-8ac3abfd0ba41c0e74324dbd (context by lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f)

```text
§ 2. Wanneer een basisveiligheidsopleiding in een ander Europese Unie-land niet heeft geleid tot een VCA-certificaat, moet deze opleiding de deelnemers de nodige basiskennis en -vaardigheden bezorgen inzake preventie en bescherming op bouwplaatsen, meer bepaald in verband met :
- de wettelijke principes en hiërarchie van preventiemaatregelen;
- het belang van risicoanalyse voor aanvang van werken;
- de mogelijke preventieve maatregelen bij risico's op de bouwplaats;
- het veiligstellen van de werkplek en desgevallend de installatie;
- de gebods-, verbods- en waarschuwingsborden;
- de aangepaste persoonlijke beschermingsmiddelen voor het uitvoeren van een taak;
- het veilig werken met hefwerktuigen, aanslagmaterieel, vaste en draagbare machines, alsook met handgereedschap;
- de noodzakelijke preventiemaatregelen bij het uitvoeren van werkzaamheden op hoogte;
- de pictogrammen van producten met gevaarlijke eigenschappen;
- de risico's en de preventiemaatregelen bij het werken met producten met gevaarlijke eigenschappen;
- de preventiemaatregelen met betrekking tot risico's van elektrische werfinstallaties;
- de juiste handelswijze in geval van een brand op de bouwplaats;
- de noodprocedures op de bouwplaats;
- het belang van gedrag, orde en netheid op het veilig werken op de bouwplaats.
Wanneer deze voorwaarden zijn geattesteerd door de erkende opleider die de opleiding heeft verstrekt of door het overkoepelend orgaan of door een preventie-instituut in het Europese Unie-land waar de werknemer gewoonlijk werkzaam is, en daarvan een bewijs is voorgelegd, wordt deze opleiding gelijkgesteld met een door deze overeenkomst georganiseerde opleiding.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-be96b5989740ebfad73651cb (cited by lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73)

```text
§ 3. Wanneer de in een ander land van de Europese Unie gevolgde basisveiligheidsopleiding niet voldoet aan de door § 2 van dit artikel bepaalde voorwaarden of wanneer het bewijs daarvan niet is voorgelegd of wanneer een van de door artikel 6 van deze overeenkomst voorziene gelijkstellingen niet kan worden ingeroepen, moet een basisveiligheidsopleiding die voldoet aan de voorwaarden van deze overeenkomst door de werknemer worden gevolgd binnen de maand die volgt op het begin van de tewerkstelling op een bouwplaats. Naargelang het geval wordt deze basisveiligheidsopleiding verstrekt volgens de regels van artikel 4 (bouwplaatsen waar een veiligheidscoördinator verplicht is) of artikel 5 (andere bouwplaatsen waarvoor een veiligheidscoördinator niet verplicht is) van deze overeenkomst.
HOOFDSTUK III. - Specifieke bepalingen voor sectorintreders
```

### pc124-basic-safety-cao-binding-2024-02-21 p-f9a7648cdb89092beb297a46 (cited by lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73, lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de)

```text
§ 2. Vanaf 15 april 2023 moeten de arbeiders tewerkgesteld in bedrijven, bedoeld in artikel 1, die aan de voorwaarden van de oude 3de bullet voldeden (5 jaar binnen 15 jaar), maar niet aan de nieuwe voorwaarde (5 jaar binnen 10 jaar), een basisveiligheidsopleiding volgen.
```

### pc124-basic-safety-cao-binding-2024-02-21 p-c08b3b04c5ff1bf98a1fe0d0 (cited by lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73, lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de)

```text
Art. 5. § 1. Tweede lid van artikel 8 van de collectieve arbeidsovereenkomst van 12 mei 2022 wordt door volgende bepaling vervangen :
"Vanaf 15 april 2023, zullen de sector intreders de basisveiligheidsopleiding gevolgd moeten hebben indien mogelijk vooraleer de werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van de maand die volgt op het begin van hun tewerkstelling op een bouwplaats.".
```

### pc124-basic-safety-cao-binding-2024-02-21 p-6ee794f8fcc2a2ba34ab52df (cited by lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73)

```text
§ 2. Eerste lid van artikel 8 vervalt op 15 april 2023.
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-224633bbed8d3ab9f5692e2f (context by lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73)

```text
Art. 6. Een artikel 8bis wordt op het einde van hoofdstuk IV (Veiligheidsregels) van de collectieve arbeidsovereenkomst van 11 september 2014 - Studentenarbeid op zaterdag in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf ingevoegd. Dit artikel luidt als volgt :
"Art. 8bis. De bepalingen van dit hoofdstuk doen geen afbreuk aan de bepalingen over de basisveiligheidsopleidingen bepaald door de collectieve arbeidsovereenkomst van 12 mei 2022 en door het koninklijk besluit van 7 april 2023 (opleiding basisveiligheid tijdelijke en mobiele bouwplaatsen).".
HOOFDSTUK V. - Wijziging aan de collectieve arbeidsovereenkomst van 12 mei 2022
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-5564e5bcf0aaf1a7edf03b8c (cited by lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73)

```text
Art. 7. Een artikel 8bis wordt in hoofdstuk III (Specifieke bepalingen voor sectorintreders) van de collectieve arbeidsovereenkomst van 12 mei 2022 - Basisveiligheidsopleidingen toegevoegd. Dit artikel luidt als volgt :
"Art. 8bis. Voor de studenten die op zaterdag worden tewerkgesteld conform de regels bepaald door artikel 53bis van de collectieve arbeidsovereenkomst van 22 december 2005 - Arbeidstijdorganisatie, moet de basisveiligheidsopleiding gevolgd worden binnen de 5 werkdagen zoals door bepaald door het arbeidsregime van deze student, onverminderd de bepalingen van het koninklijk besluit van 7 april 2023 (opleiding basisveiligheid tijdelijke en mobiele bouwplaatsen).".
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-19d76d8d6c7e89ed79ec3554 (cited by lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73)

```text
Art. 8. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 juli 2023. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 25 december 2023.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-2041d9f2eef38fbfa6259bbb (context by lk-56295ff7-2ede-456e-8504-adf770c5602c, lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2024-01-23&lg_txt=n&numac_search=2023206413 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 23 januari 2024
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

### pc124-basic-safety-cao-binding-2024-02-21 p-53446c0a1c721871eb1c1e9d (context by lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f)

```text
Art. 2. Deze overeenkomst heeft tot doel de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen te wijzigen (registratienummer 174204/CO/124) om haar in overeenstemming te brengen met de artikelen 50bis tot en met 50septies van het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen, zoals toegevoegd door het koninklijk besluit van 7 april 2023 tot vaststelling van een basisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen en tot verbetering van de communicatie op tijdelijke of mobiele bouwplaatsen (Belgisch Staatsblad van 14 april 2023).
```

### pc124-basic-safety-cao-binding-2024-02-21 p-e93b822744bb31839a0ecbea (cited by lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de)

```text
Art. 3. Artikel 4 van de collectieve arbeidsovereenkomst van 12 mei 2022 wordt door volgende bepaling vervolledigd :
"Conform artikel 50quater van het koninklijk besluit van 25 januari 2001, moeten de door vorige lid geviseerde opleidingscentra een kwaliteitsborgingssysteem toepassen.".
```

### pc124-basic-safety-cao-binding-2024-02-21 p-c3964d893c86fb56cd8f344a (cited by lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de)

```text
Art. 4. § 1. In artikel 6 van de collectieve arbeidsovereenkomst van 12 mei 2022 wordt 3de bullet vervangen door volgende bepaling :
O "ze in de afgelopen 10 jaar ten minste 5 jaar ervaring in de bouwsector hebben opgedaan, of".
```

### pc124-basic-safety-cao-binding-2024-02-21 p-dad394501340f0f18b9483f7 (context by lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73, lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de, lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Art. 6. Artikel 14 van de voormelde collectieve arbeidsovereenkomst van 12 mei 2002 wordt vervangen door de volgende bepaling :
"Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv wordt belast met een evaluatie om de 2 jaar van de toepassing van deze overeenkomst en van de opleidingen die door deze overeenkomst worden georganiseerd.".
```

### pc124-basic-safety-cao-binding-2024-02-21 p-bc4991cfb8ef381c0eb2008e (cited by lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73, lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de, lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Art. 7. Deze overeenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 15 april 2023. Zij is onderworpen aan dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 21 februari 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-basic-safety-cao-binding-2024-02-21 p-6fe461a171376d6f6283c0a6 (context by lk-6404a2e4-13fa-4376-a6f7-3fe3b407697f, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73, lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de, lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2024-03-06&lg_txt=N&numac_search=2024200697 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 6 maart 2024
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

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-2508c7e43975513fcf6270e4 (context by lk-a670ca14-5318-49a0-8a91-bf5046f3ce73)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
25 DECEMBER 2023. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-9afaa515fc4c689bd0e3cc7a (cited by lk-a670ca14-5318-49a0-8a91-bf5046f3ce73)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-4ff111a395ef8108b12423c4 (context by lk-a670ca14-5318-49a0-8a91-bf5046f3ce73)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 25 december 2023.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 26 juni 2023
Wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181723/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-agency-work-binding-2015-10-26 p-b8253394cb8ee94ef9ec5fbd (context by lk-a670ca14-5318-49a0-8a91-bf5046f3ce73)

```text
Art. 2. Deze collectieve arbeidsovereenkomst stelt de voorwaarden en de modaliteiten vast waarbij uitzendarbeid in het bouwbedrijf toegelaten is en bepaalt de voorwaarden waaraan de gebruikers moeten voldoen.
```

### pc124-agency-work-binding-2015-10-26 p-502fe3da9537254ce449a857 (cited by lk-a670ca14-5318-49a0-8a91-bf5046f3ce73)

```text
Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :
- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;
- bij tijdelijke vermeerdering van het werkvolume;
- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom).
In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur.
Het programma voor deze veiligheidsopleidingen wordt opgesteld en het attest wordt afgeleverd door navb-cnac Constructiv.
Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding "bouw" hebben genoten.
Daarenboven moet de uitzendkracht in het bezit zijn van een C 3.2 A werkloosheidsdocument dat afgeleverd werd door fbz-fse Constructiv op naam van het uitzendkantoor en door hen vervolledigd wordt met de naam en het adres van de uitzendkracht.
Commentaar
Onderhavige collectieve arbeidsovereenkomst geldt als verduidelijking van de beperkingen en voorwaarden vastgelegd in de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid. Overeenkomstig de bepalingen van deze collectieve arbeidsovereenkomst kunnen de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst enkel beroep doen op uitzendkrachten in de drie opgesomde gevallen.
De beperkingen op het gebruik van uitzendarbeid in de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst zijn ingegeven door veiligheidsoverwegingen als bescherming van de uitzendkracht. Zo is het noodzakelijk dat de uitzendkracht een attest kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding bouw heeft gevolgd. Het programma van deze veiligheidsopleidingen wordt opgesteld door het sectoraal instituut voor de veiligheid en de preventie in de bouwsector "navb-cnac Constructiv".
De statistieken arbeidsongevallen tonen aan dat de ongevallen zich vooral situeren in sectoren waar voornamelijk handenarbeid wordt verricht. Arbeiders die actief zijn in de bouwsector en de uitzendsector lopen een groter risico op arbeidsongevallen dan arbeiders tewerkgesteld in andere minder arbeidsintensieve sectoren.
Bovendien tonen dezelfde statistieken aan dat uitzendkrachten twee keer meer kansen hebben op een arbeidsongeval dan een vaste arbeider. Zo lag in 2012 het aantal arbeidsongevallen bij de uitzendkrachten op 129 voor 1000 uitzendkrachten terwijl het aantal arbeidsongevallen amper op 64 voor 1000 arbeiders ligt bij de bedrijven van de privésector zonder uitzendkrachten.
Deze vaststellingen rechtvaardigen het nemen van bijzondere maatregelen ter bescherming van de veiligheid en de gezondheid van de uitzendkrachten.
```

### pc124-agency-work-binding-2015-10-26 p-b17925d98682f03f4cfb403c (context by lk-a670ca14-5318-49a0-8a91-bf5046f3ce73)

```text
§ 1. De vervanging van een werkonbekwame vaste arbeider
```

### pc124-cao-2022-05-12-basic-safety p-8a99ee7ae640a11384c9d707 (context by lk-178dea15-bd6a-4026-bab9-f6c81a58f637, lk-3b102188-c037-49c3-877b-2961aa4166af, lk-3c1ab3a6-94b1-4427-b824-2b7feb65702f)

```text
december 2014 tot vaststelling van de du 4 décembre 2014 fixant les conditions et les
voorwaarden en modaliteiten van de modalités du travail intérimaire dans la
uitzendarbeid in het bouwbedrijf (registratienr. construction (n° d'enregistrement
125614/CO/124). 125614/CO/124).
```

### pc124-cao-2022-05-12-basic-safety p-3fdb61c5a1b7c6be3241d7f8 (cited by lk-178dea15-bd6a-4026-bab9-f6c81a58f637)

```text
Artikel 7. § 1. Wanneer de basisveiligheidsoplei- Article 7. § 1er. Lorsque la formation à la sécurité
ding in een ander EU-land is gevolgd, wordt deze de base a été suivie dans un autre pays de l'Union
gelijkgesteld met de in het kader van deze européenne, elle est assimilée aux formations
overeenkomst georganiseerde opleiding indien organisées par cette convention lorsqu'elle a donné
deze heeft geleid tot een geldig VCA-certificaat en lieu à une attestation VCA en cours de validité et
daarvan een bewijs wordt voorgelegd. que la preuve en est apportée.
```

### pc124-cao-2022-05-12-basic-safety p-39892f31937d369241507dfc (cited by lk-178dea15-bd6a-4026-bab9-f6c81a58f637)

```text
§ 2. Wanneer een basisveiligheidsopleiding in een § 2. Lorsque la formation à la sécurité de base
ander EU-land niet heeft geleid tot een VCA- suivie dans un autre pays de l'Union européenne
certificaat, moet deze opleiding de deelnemers de n'a pas donné lieu à délivrance d'une attestation
nodige basiskennis en -vaardigheden bezorgen VCA, elle doit procurer aux participants les
connaissances et compétences de base
Basisveiligheidsopleidingen - CAO -12/05/2022 - CCT - Formations à la sécurité de base - 3
inzake preventie en bescherming op bouwplaatsen, nécessaires en matière de prévention et de
meer bepaald in verband met: protection sur les chantiers, notamment en ce qui
concerne:
• de wettelijke principes en hiërarchie van • les principes juridiques et la hiérarchie des
preventiemaatregelen; mesures de prévention;
• het belang van risicoanalyse voor aanvang van • l'importance de l'analyse des risques avant le
werken; début des travaux;
• de mogelijke preventieve maatregelen bij • les mesures de prévention possibles en cas de
risico's op de bouwplaats; risques sur le chantier;
• het veilig stellen van de werkplek en • le fait de rendre sûr le lieu de travail et si
desgevallend de installatie; nécessaire l'installation;
• de gebods-, verbods- en waarschuwings- • les panneaux d'obligation, d'interdiction et
borden; d'avertissement;
• de aangepaste persoonlijke beschermings- • l'équipement de protection individuelle
```

### pc124-cao-2022-05-12-basic-safety p-b7f88d85d9372fdccd495b21 (context by lk-178dea15-bd6a-4026-bab9-f6c81a58f637)

```text
middelen voor het uitvoeren van een taak; approprié pour l'exécution d'une tâche;
• het veilig werken met hefwerktuigen, • l'utilisation en toute sécurité des appareils de
aanslagmaterieel, vaste en draagbare levage, des dispositifs d'ancrage, des machines
machines, alsook met handgereedschap; fixes et portables et des outils à main;
• de noodzakelijke preventiemaatregelen bij het • les mesures de prévention nécessaires lors de
uitvoeren van werkzaamheden op hoogte; travaux en hauteur;
• de pictogrammen van producten met • les pictogrammes des produits présentant des
gevaarlijke eigenschappen; caractéristiques dangereuses;
• de risico's en de preventiemaatregelen bij het • les risques et les mesures de prévention à
werken met producten met gevaarlijke prendre lors du travail avec des produits
eigenschappen; présentant des caractéristiques dangereuses;
• de preventiemaatregelen met betrekking tot • les mesures de prévention relatives aux risques
risico's van elektrische werfinstallaties; liés aux équipements électriques de chantier;
• de juiste handelswijze in geval van een brand • le comportement à adopter en cas d'incendie
op de bouwplaats; sur le chantier;
• de noodprocedures op de bouwplaats; • les procédures d'urgence sur chantier;
• het belang van gedrag, orde en netheid op het • l'importance du comportement, de l'ordre et de
veilig werken op de bouwplaats. la propreté pour un travail sûr sur le chantier.
Wanneer deze voorwaarden zijn geattesteerd door Lorsque ces conditions ont été attestées par le
de erkende opleider die de opleiding heeft verstrekt formateur agréé qui a dispensé cette formation ou
```

### pc124-cao-2022-05-12-basic-safety p-23ba29215566651968521fb0 (cited by lk-178dea15-bd6a-4026-bab9-f6c81a58f637, lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c, lk-b9a475b8-33e5-48ff-8abb-9f6bcd9380d5)

```text
of door het overkoepelend orgaan of door een par l'organisme coupole ou par un Institut de
preventie-instituut in het EU-land waar de prévention du pays de l'Union européenne dans
werknemer gewoonlijk werkzaam is, en daarvan lequel le travailleur est habituellement occupé et
een bewijs is voorgelegd, wordt deze opleiding que la preuve en est apportée, cette formation est
gelijkgesteld met een door deze overeenkomst assimilée aux formations organisées par cette
georganiseerde opleiding. convention.
```

### pc124-cao-2022-05-12-basic-safety p-b14f8248f188cd10de314836 (cited by lk-178dea15-bd6a-4026-bab9-f6c81a58f637, lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c, lk-b9a475b8-33e5-48ff-8abb-9f6bcd9380d5)

```text
§ 3. Wanneer de in een ander land van de EU § 3. Lorsque la formation à la sécurité de base
gevolgde basisveiligheidsopleiding niet voldoet aan suivie dans un autre pays de l'Union européenne ne
de door § 2 van dit artikel bepaalde voorwaarden of répond pas aux conditions définies au § 2 de cet
wanneer het bewijs daarvan niet is voorgelegd of article ou que la preuve n'en a pas été apportée ou
wanneer een van de door artikel 6 van deze qu'une des dispenses prévues par l'article 6 de
overeenkomst voorziene gelijkstellingen niet kan cette convention ne peut être invoquée, une
worden ingeroepen, moet een basisveiligheids- formation à la sécurité de base répondant aux
opleiding die voldoet aan de voorwaarden van deze conditions prévues dans cette convention doit être
overeenkomst door de werknemer worden gevolgd suivie par le travailleur dans le mois suivant le début
binnen de maand die volgt op het begin van de de l'occupation sur un chantier. Selon le cas, cette
tewerkstelling op een bouwplaats. Naargelang het formation à la sécurité de base sera dispensée
Basisveiligheidsopleidingen - CAO -12/05/2022 - CCT - Formations à la sécurité de base - 4
geval wordt deze basisveiligheidsopleiding verstrekt conformément aux règles fixées à l'article 4
volgens de regels van artikel 4 (bouwplaatsen waar (chantier où un coordinateur de sécurité est
een veiligheidscoördinator verplicht is) of artikel 5 obligatoire) ou à l'article 5 (autres chantiers pour
(andere bouwplaatsen waarvoor een lesquels un coordinateur de sécurité n'est pas
veiligheidscoördinator niet verplicht is) van deze obligatoire) de cette convention.
overeenkomst.
Hoofdstuk 3 - Specifieke bepalingen voor Chapitre 3 - Dispositions spécifiques pour
sectorintreders les entrants dans le secteur
```

### pc124-cao-2022-05-12-basic-safety p-03770896fc3d27b981ffc195 (cited by lk-178dea15-bd6a-4026-bab9-f6c81a58f637, lk-4477b684-159e-4e70-bf47-9667d3bf0e7a, lk-6f550ea3-3117-43ca-8134-3481e5497472, lk-b9a475b8-33e5-48ff-8abb-9f6bcd9380d5)

```text
besluiten de basisveiligheidsopleiding te erkennen une formation à la sécurité de base comme
als gelijkwaardig aan de opleiding die is ontwikkeld équivalente à la formation développée sur la base
op basis van artikel 9 van deze overeenkomst. de l'article 9 de cette convention.
Artikel11. Het Beheerscomité bedoeld in artikel23 Article 11. Le comité de gestion visé à l'article 23
van de statuten van Constructiv is gemachtigd alle des statuts de Constructiv est habilité à prendre
aanvullende maatregelen te nemen die niet in deze toutes les mesures complémentaires qui n'auraient
overeenkomst zijn vastgesteld, of deze nader te pas été fixées dans cette convention ou à les
omschrijven. préciser.
In het bijzonder is het aan dit Comité om aan te II lui appartient notamment de préciser comment le
geven hoe de voltooiing van deze suivi de cette formation à la sécurité de base devra
basisveiligheidsopleiding zal moeten worden être attesté.
aangetoond.
Hoofdstuk 5 - Overgangs- en Chapitre 5 - Dispositions transitoires et
slotbepalingen finales
```

### pc124-cao-2022-05-12-basic-safety p-7e8e1fcdf379eb6302e309f5 (cited by lk-178dea15-bd6a-4026-bab9-f6c81a58f637, lk-4477b684-159e-4e70-bf47-9667d3bf0e7a, lk-6f550ea3-3117-43ca-8134-3481e5497472, lk-b9a475b8-33e5-48ff-8abb-9f6bcd9380d5)

```text
Artikel 12. Deze overeenkomst wordt gesloten Article 12. Cette convention est conclue pour une
voor onbepaalde duur met dien verstande dat ze te durée indéterminée, étant entendu qu'elle peut, en
allen tijde kan worden aangepast aan bepalingen tout temps, être mise en concordance avec les
van andere in het Paritair Comité voor het dispositions d'autres CCT conclues au sein de la
bouwbedrijf gesloten cao's. Zij treedt in werking op Commission paritaire de la construction. Elle entre
1 april 2022. en vigueur le 1er avril 2022.
Ze kan worden opgezegd door één der partijen Elle peut être dénoncée par une des parties,
met inachtneming van een opzeggingstermijn van moyennant un préavis de 6 mois. La dénonciation
6 maanden. De opzegging wordt betekend bij est signifiée par lettre recommandée, adressée au
aangetekend schrijven, gericht aan de Voorzitter Président de la Commission paritaire de la
van het Paritair Comité voor het bouwbedrijf. construction.
Basisveiligheidsopleidingen - CAO -12/05/2022 - CCT - Formations à la sécurité de base - 6
Artikel13. Om alle personen op wie de bepalingen Article 13. Afin de donner la possibilité à toutes les
van deze overeenkomst van toepassing zijn de personnes concernées par les dispositions de
gelegenheid te geven aan deze nieuwe cette convention de se mettre en règle avec cette
verplichting te voldoen, geldt een nouvelle obligation, une période transitoire de 6
overgangsperiode van 6 maanden vanaf de mois à compter de l'entrée en vigueur de cette
inwerkingtreding van deze overeenkomst. convention est d'application.
Indien het om objectieve en/of praktische Si, pour des raisons objectives et/ou d'organisation
organisatorische redenen voor de betrokkenen niet pratique, il n'est pas possible pour les personnes
```

### pc124-cao-2022-05-12-basic-safety p-9cb1eaad4f7c6e38afeb1a0e (cited by lk-178dea15-bd6a-4026-bab9-f6c81a58f637, lk-4477b684-159e-4e70-bf47-9667d3bf0e7a, lk-6f550ea3-3117-43ca-8134-3481e5497472, lk-b9a475b8-33e5-48ff-8abb-9f6bcd9380d5)

```text
mogelijk is uiterlijk binnen de 6 maanden zoals concernées de se mettre en règle au plus tard dans
bedoeld in vorig lid aan de overeenkomst te les 6 mois visés à l'alinéa précédent, il est permis
voldoen, kan deze termijn in overleg met de de reporter cette échéance de maximum 6 mois
syndicale afvaardiging met maximaal 6 maanden moyennant accord avec la délégation syndicale.
worden verlengd. Voor bedrijven die niet over een Pour les entreprises qui n'ont pas de délégation
syndicale afvaardiging beschikken, kan deze syndicale, il est permis de reporter cette échéance
termijn mits melding aan Constructiv met maximaal de maximum 6 mois moyennant notification à
6 maanden worden verlengd. Dit uitstel mag in Constructiv. En aucun cas, ce report ne peut
geen gevallanger duren dan tot 31 maart 2023. dépasser le 31 mars 2023.
Artikel14. Het Beheerscomité bedoeld in artikel23 Article 14. Le Comité de gestion prévu à l'article
van de statuten van Constructiv wordt belast met 23 des statuts de Constructiv est chargé de
de evaluatie van de opleidingen die door deze l'évaluation des formations organisées par cette
overeenkomst worden georganiseerd. convention.
Basisveiligheidsopleidingen - CAO -12/05/2022 - CCT - Formations à la sécurité de base - 7
```

### pc124-cao-2022-05-12-basic-safety p-7e145d9c047ccaa6c8c68ecc (cited by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-3c1ab3a6-94b1-4427-b824-2b7feb65702f, lk-699fbb53-1aca-46b6-bb0c-50ebf9ff4d2d)

```text
organiseren, richt zich tot een opleidingscentrum base en interne s'adresse à un centre de formation
erkend door het Beheerscomité bedoeld bij artikel agréé par le Comité de gestion visé à l'article 23
23 van de statuten van Constructiv. des statuts de Constructiv.
Afdeling 4. Vrijstellingen - gelijkstellingen en Section 4. Dispenses - équivalences et
assimilaties assimilations
```

### pc124-cao-2022-05-12-basic-safety p-a3992c388a5891f083792ca6 (cited by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-3c1ab3a6-94b1-4427-b824-2b7feb65702f, lk-699fbb53-1aca-46b6-bb0c-50ebf9ff4d2d)

```text
Artikel 6. De bij artikel t van deze overeenkomst Article 6. Les ouvriers visés à l'article 1er de cette
bedoelde arbeiders voldoen aan de verplichting convention répondent à l'obligation d'avoir suivi
een basisveiligheidsopleiding te hebben gevolgd une formation à la sécurité de base lorsqu'ils
indien ze het bewijs leveren dat apportent la preuve:
• ze reeds in het bezit zijn van een geldig VCA- • qu'ils sont déjà en possession d'une attestation
certificaat, of VCA en cours de validité, ou
• dat ze reeds in het bezit zijn van een door • qu'ils sont déjà détenteurs d'une attestation
Constructiv afgegeven of gevalideerd délivrée par ou validée par Constructiv dont il
getuigschrift waaruit blijkt dat de gevolgde ressort que la formation à la sécurité de base
basisveiligheidsopleiding voldoet aan de suivie répond aux conditions fixées par
voorwaarden bepaald door artikel 3 van deze l'article 3 de cette convention, ou
overeenkomst, of
• ze in de afgelopen 15 jaar ten minste 5 jaar • qu'ils ont au moins 5 ans d'expérience dans le
ervaring in de bouwsector hebben opgedaan, secteur de la construction dans les 15
of dernières années, ou
• ze reeds een door Constructiv gevalideerde • qu'ils ont déjà bénéficié d'une formation à la
veiligheidsopleiding voor de bouw hebben sécurité "construction" validée par Constructiv,
gevolgd, of ou
• ze voldoen aan de voorwaarden van artikel 3 • qu'ils répondent aux conditions fixées par
van de collectieve arbeidsovereenkomst van 4 l'article 3 de la convention collective de travail
```

### pc124-cao-2023-09-14-basic-safety p-50257cbc9555c43d957381b9 (cited by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-3c1ab3a6-94b1-4427-b824-2b7feb65702f, lk-699fbb53-1aca-46b6-bb0c-50ebf9ff4d2d, lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c)

```text
Artikel 3. Artikei 4 van de cao van 12 mei 2022 Article 3. L'article 4 de la cet du 12 mai 2022 est
wordt door volgende bepaling vervolledigd: complété par l'alinéa suivant:
"Conform artikel 50quater van het koninklijk "Conformément à l'article 50quater de l'arrêté
besluit van 25 januari 2001, moeten de door vorige royal du 25 janvier 2001, les centres de formation
lid geviseerde opleidingscentra een visés à l'alinéa précédent doivent aussi appliquer
kwaliteitsborgingssysteem toepassen." un système de contrôle de la qualité."
```

### pc124-cao-2023-09-14-basic-safety p-99c5c84c755036d3a3a3e8ba (cited by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-3c1ab3a6-94b1-4427-b824-2b7feb65702f, lk-699fbb53-1aca-46b6-bb0c-50ebf9ff4d2d, lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c)

```text
Artikel 4. § 1. In artikel 6 van de cao van 12 mei Article 4. § 1. La 3ème boule de l'article 6 de la cet
2022 wordt 3de bullet vervangen door volgende du 12 mai 2022 est remplacé par la disposition
bepaling: suivante:
.. "ze in de afgelopen 10 jaar ten minste 5 jaar Il "qu'ils ont au moins 5 ans d'expérience dans
ervaring in de bouwsector hebben opgedaan, le secteur de la construction dans les 10
of". dernières années, ou".
Wijziging cao basisveiligheidsopleidingen-CAO - 14/09/2023 - CCT -Modification cet formations sécurité base- 1
```

### pc124-cao-2023-09-14-basic-safety p-ed1ad95963db515084fc936c (cited by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-3c1ab3a6-94b1-4427-b824-2b7feb65702f, lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c)

```text
§ 2. Vanaf 15 april 2023 moeten de arbeiders § 2. A partir du 15 avril 2023, les ouvriers occupés
tewerkgesteld in bedrijven, bedoeld in artikel l, par les entreprises visées à l'article 1er de cette
die aan de voorwaarden van de oude 3e bullet convention qui répondaient aux conditions fixées
voldeden (5 jaar binnen 15 jaar), maar niet aan de
par l'ancien 3ème bullet (5 ans dans les 15 ans) mais
nieuwe voorwaarde (5 jaar binnen 10 jaar), een
qui ne répondent pas à la nouvelle condition (5
basisveiligheidsopleiding volgen.
ans dans les 10 ans) doivent suivre une formation
à la sécurité de base.
ArtikelS. § 1. Tweede lid van artikel 8 van de cao Article 5. § 1. L'alinéa 2 de l'article 8 de la cct du
van 12 mei 2022 wordt door volgende bepaling 12 mai 2022 est remplacé par la disposition
vervangen: suivante:
"Vanaf 15 april 2023, zullen de sectorintreders de "A partir du 15 avril 2023, les entrants dans le
basisveiligheidsopleiding gevolgd moeten hebben secteur devront avoir suivi la formation à la
indien mogelijk vooraleer de werkzaamheden op sécurité de base si possible avant de commencer
de tijdelijke of mobiele bouwplaats aan te vatten, les travaux sur le chantier temporaire ou mobile
en in elk geval, binnen een termijn van de maand et, en tout état de cause, dans un délai d'un mois
die volgt op het begin van hun tewerkstelling op qui suit le début de leur occupation."
een bouwplaats."
```

### pc124-cao-2023-09-14-basic-safety p-2726273ffb67ef35f507dc50 (context by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-3c1ab3a6-94b1-4427-b824-2b7feb65702f, lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c)

```text
§ 2. Eerste lid van artikel8 vervalt op 15 april 2023. § 2. L'alinéa premier de l'article 8 cesse d'être en
vigueur le 15 avril 2023.
```

### pc124-cao-2023-09-14-basic-safety p-4e9883341f0130ad1473d921 (cited by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-3c1ab3a6-94b1-4427-b824-2b7feb65702f, lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c)

```text
Artikel 6. Artikel 14 van de voormelde cao van 12 Article 6. L'article 14 de la CCT du 12 mai 2022
mei 2002 wordt vervangen door de volgende précitée est remplacé par la disposition suivante:
bepaling:
"Het Beheerscomité bedoeld in artikel 23 van de "Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv wordt belast met een statuts de Constructiv est chargé d'une évaluation
evaluatie om de 2 jaar van de toepassing van deze tous les 2 ans de l'application de cette convention
overeenkomst en van de opleidingen die door deze et des formations organisées par cette
overeenkomst worden georganiseerd." convention."
Artikel7. Deze overeenkomst wordt gesloten voor Article 7. Cette convention est conclue pour une
onbepaalde duur. Zij treedt in werking op 15 april durée indéterminée. Elle entre en vigueur le 15
2023 Zij is onderworpen aan dezelfde avril 2023. Elle est soumise aux mêmes modalités
opzeggingsmodaliteiten als de cao die zij wijzigt. de dénonciation que la cet qu'elle modifie.
Wijziging cao basisveiligheidsopleidingen-CAO - 14/09/2023 - CCT -Modification cet formations sécurité base- 2
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### pc124-basic-safety-cao-binding-2024-02-21 p-cbf01bad75754215a5b5da84 (context by lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
21 FEBRUARI 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 14 september 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-basic-safety-cao-binding-2024-02-21 p-f0e70de9983ded90a29997a0 (cited by lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 september 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen.
```

### pc124-basic-safety-cao-binding-2024-02-21 p-e8e6fbefd4eaab90e1499abd (cited by lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 21 februari 2024.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 14 september 2023
Wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen (Overeenkomst geregistreerd op 31 oktober 2023 onder het nummer 183496/CO/124)
```

### pc124-basic-safety-cao-binding-2024-02-21 p-d44663b779870467cbc263ea (cited by lk-3b102188-c037-49c3-877b-2961aa4166af)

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
Inhoudstafel van 0 x
Zoeken
Lijst
Numac : 2024200697
Publicatie van 6 maart 2024
2024200697
```

### pc124-basic-safety-cao-binding-2024-02-21 p-e0359f6decdf1e23a8871772 (context by lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de bouwsector (PC 124).
```

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (cited by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-699fbb53-1aca-46b6-bb0c-50ebf9ff4d2d, lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c)

```text
Art. 50bis. [1 § 1. Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot
het realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een
basisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen te verstrekken.
Deze basisveiligheidsopleiding heeft tot doel de werknemers bewust te maken van de risico's die aanwezig
kunnen zijn op een tijdelijke of mobiele bouwplaats, ongeacht of deze risico's voortvloeien uit hun eigen
activiteiten of uit de activiteiten van andere aannemers die aanwezig zijn of zullen zijn op de bouwplaats.
Zonder afbreuk te doen aan de eventuele wettelijke verplichting tot het volgen van een specifieke opleiding,
beoogt deze basisveiligheidsopleiding ten minste de volgende doelstellingen:
1° beschikken over een basiskennis van de rol en de taken van de actoren betrokken bij tijdelijke of mobiele
bouwplaatsen;
2° beschikken over een basiskennis betreffende de organisatie van een efficiënte samenwerking op een
tijdelijke of mobiele bouwplaats, met het oog op de veiligheid en gezondheid op de bouwplaats en het welzijn op
het werk;
3° beschikken over een basiskennis van de algemene preventiebeginselen bedoeld in artikel 5 van de wet;
4° kennis hebben van de toepassing van de passende preventiemaatregelen;
5° inzicht hebben in en toepassen van veilig en gezond gedrag op een tijdelijke of mobiele bouwplaats.
De aannemer moet op elk ogenblik kunnen aantonen dat de basisveiligheidsopleiding die zijn werknemers
hebben gevolgd, beantwoordt aan de in het derde lid beoogde doelstellingen.
Deze opleiding heeft een totale duur van tenminste acht uur.
```

### royal-decree-2001-01-25 p-919cede66e6cf5a677f21423 (cited by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-699fbb53-1aca-46b6-bb0c-50ebf9ff4d2d, lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c)

```text
§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te
beschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is
vervuld:
1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het
volgen van een andere opleiding;
2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven
Pagina 16 van 37 Copyright Belgisch S taatsblad 18-04-2023
door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats.
```

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (cited by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### pc124-cao-2022-05-12-basic-safety p-069cab15d631b3b09edfecee (context by lk-4477b684-159e-4e70-bf47-9667d3bf0e7a, lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c, lk-b9a475b8-33e5-48ff-8abb-9f6bcd9380d5)

```text
Artikel 8. Vanaf de bij artikel 13 vastgestelde Article 8. A partir de la date fixée à l'article 13, les
datum zullen de sectorintreders de entrants dans le secteur devront avoir suivi la
basisveiligheidsopleiding moeten hebben gevolgd formation à la sécurité de base dans le mois
binnen de maand die volgt op het begin van hun suivant le début de leur occupation sur un chantier.
tewerkstelling op een bouwplaats.
In afwijking van vorig lid, wanneer het begin van de Par dérogation à l'alinéa précédent, lorsque le
tewerkstelling op de bouwplaats plaats grijpt in de début de l'occupation sur chantier a lieu pendant
maanden juli of augustus, moet de les mois de juillet ou août, la formation à la sécurité
basisveiligheidsopleiding ten laatste op 30 de base doit avoir été suivie pour le 30 septembre
september gevolgd zijn. au plus tard.
Deze bepaling doet geen afbreuk aan de regels die Cette disposition ne porte pas préjudice aux règles
staan bij artikel 3 van de collectieve prévues par l'article 3 de la convention collective
arbeidsovereenkomst van 4 december 2014 tot de travail du 4 décembre 2014 fixant les conditions
vaststelling van de voorwaarden en modaliteiten et les modalités du travail intérimaire dans la
van uitzendarbeid in het bouwbedrijf (registratienr. construction (n° d'enregistrement 125614/CO/124)
125614/CO/124) die integraal van toepassing qui restent intégralement d'application.
blijven.
Hoofdstuk 4 - Basisveiligheidsopleiding Chapitre 4 - Formation à la sécurité de
beter aangepast aan de sector base mieux adaptée au secteur
```

### pc124-cao-2022-05-12-basic-safety p-96e3f835cf084d42042268c6 (cited by lk-4477b684-159e-4e70-bf47-9667d3bf0e7a)

```text
Artikel 9. Constructiv wordt belast met het Article 9. Constructiv est chargé de développer
ontwikkelen van een basisveiligheidsopleiding met une formation à la sécurité de base d'une durée de
een duur van 8 uur. Deze opleiding zal aangepast 8 heures. Cette formation devra être adaptée au
aan de sector moeten zijn en zal praktische secteur et comprendra des compléments pratiques
aanvullingen omvatten die aangepast zijn aan de adaptés aux métiers. A cette fin, les métiers seront
beroepen. Daartoe zullen de beroepen worden regroupés sous les catégories suivantes:
gegroepeerd in de volgende categorieën:
• basisveiligheidsopleiding voor de ruwbouw- • formation à la sécurité de base pour les
beroepen; métiers du gros-œuvre;
• basisveiligheidsopleiding voor de afwerkings- • formation à la sécurité de base pour les
beroepen; métiers du parachèvement;
• basisveiligheidsopleiding voor de dakwerk- • formation à la sécurité de base pour les
beroepen; métiers de la toiture;
• basisveiligheidsopleiding voor de wegenbouw- • formation à la sécurité de base pour les
beroepen; métiers de la voirie;
• basisveiligheidsopleiding voor de schrijnwerk- • formation à la sécurité de base pour les
beroepen; métiers de la menuiserie
• basisveiligheidsopleiding voor niet hierboven • formation à la sécurité de base pour les
vermelde beroepen métiers qui ne sont pas mentionnés ci-dessus.
Basisveiligheidsopleidingen - CAO -12/05/2022 - CCT - Formations à la sécurité de base - 5
```

### pc124-cao-2022-05-12-basic-safety p-4f39a32b838f0dd035f7998a (cited by lk-4477b684-159e-4e70-bf47-9667d3bf0e7a)

```text
Het Beheerscomité bedoeld in artikel 23 van de Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv moet binnen de 3 statuts de Constructiv est chargé de se prononcer
maanden na de inwerkingtreding van deze sur le contenu de cette formation à la sécurité de
collectieve arbeidsovereenkomst een besluit base dans les 3 mois qui suivent l'entrée en
nemen over de inhoud van deze vigueur de cette convention collective. II se
basisveiligheidsopleiding. Binnen dezelfde termijn prononce également dans le même délai sur les
neemt het tevens een besluit over voorstellen tot propositions d'adaptations de contenu de cette
aanpassing van de inhoud van deze opleiding. formation.
Toekomstige en/of noodzakelijke aanpassingen Les adaptations futures et/ou nécessaires au
aan de inhoud van deze opleidingen zullen steeds contenu de ces formations entreront en vigueur le
op 1 januari van het jaar volgend op de 1er janvier de l'année qui suit les adaptations
doorgevoerde aanpassingen in werking treden. apportées.
Artikel10. Het Beheerscomité bedoeld in artikel23 Article 10. Le Comité de gestion prévu à l'article
van de statuten van Constructiv kan, op basis van 23 des statuts de Constructiv peut décider, sur la
een dossier dat is ingediend door een base d'un dossier introduit par un centre de
opleidingscentrum met sectorale erkenning op formation disposant d'un agrément sectoriel sur la
basis van de bepalingen van de collectieve base des dispositions de la convention collective
arbeidsovereenkomst van 16 december 2021 - de travail du 16 décembre 2021 - Organisation des
Organisatie van opleidings- en tewerkstellings- régimes de formation et d'emploi (numéro
stelsels (registratienummer: 170940/CO/124), d'enregistrement: 170940/CO/124), de reconnaître
```

### pc124-cao-2022-05-12-basic-safety p-a6fae2eced797018dbc5cbf3 (context by lk-699fbb53-1aca-46b6-bb0c-50ebf9ff4d2d, lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c)

```text
artikel 23 van de statuten van Constructiv.
Afdeling 3. Andere bouwplaatsen waarvoor een Section 3. Autres chantiers pour lesquels un
veiligheidscoördinator nÎet verplicht is coordinateur de sécurité n'est pas obligatoire
```

### pc124-cao-2022-05-12-basic-safety p-af66b3ce54dcd2c97c2f6831 (cited by lk-699fbb53-1aca-46b6-bb0c-50ebf9ff4d2d)

```text
Artikel 5. Voor de overige bouwplaatsen ontwikkelt Article 5. Pour les autres chantiers, Constructiv
Constructiv een opleidingsprogramma voor de in développe un programme de formation pour les
```

### pc124-cao-2022-05-12-basic-safety p-e5373ed3db9979cb66c970c6 (cited by lk-699fbb53-1aca-46b6-bb0c-50ebf9ff4d2d)

```text
artikel 1 bedoelde bedrijven om een bevoegde entreprises visées à l'article 1er, afin de permettre à
interne persoon in staat te stellen een une personne interne compétente de dispenser
basisveiligheidsopleiding te geven die voldoet aan une formation à la sécurité de base qui répond aux
de voorwaarden gesteld bij artikelen 3 en/of 9 van conditions fixées par les articles 3 et/ou 9 de cette
deze overeenkomst. convention.
Om de kwaliteit van deze interne Afin d'assurer la qualité de cette formation interne
basisveiligheidsopleiding te vrijwaren is de interne à la sécurité de base, le conseiller interne en
preventieadviseur, daar waar mogelijk en van prévention est, là où c'est possible et applicable,
toepassing, één van de mogelijke bevoegde l'une des personnes compétente pour dispenser
personen om deze opleiding te geven. In elk geval cette formation. Dans tous les cas, la qualité de la
zal de kwaliteit van de basisveiligheidsopleiding formation à la sécurité de base sera assurée par
door Constructiv worden gevrijwaard. Constructiv.
Basisveiligheidsopleidingen - CAO -12/05/2022 - CCT - Formations à la sécurité de base - 2
Deze interne basisveiligheidsopleiding, die wordt Cette formation interne à la sécurité de base, qui
verzorgd door een bevoegde interne persoon, met est prise en charge par une personne interne
behulp van het opleidingsprogramma zoals compétente, à l'aide du programme de formation
bedoeld in het eerste lid, moet een totale duur van visé à l'alinéa premier, doit avoir une durée totale
ten minste 8 uur hebben. d'au moins 8 heures.
Een onderneming bedoeld bij artikel 1 die deze L'entreprise visée à l'article 1er qui ne veut ou ne
basisveiligheidsopleidingen niet intern wil of kan peut pas organiser ces formations à la sécurité de
```

### royal-decree-2001-01-25 p-17981b81b30bf843149fd866 (context by lk-699fbb53-1aca-46b6-bb0c-50ebf9ff4d2d)

```text
Art. 50ter. [1 De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van
toepassing zijn:
1° in een bepaalde sector of onderneming;
2° op de werknemers van een opdrachtgever die werkzaamheden verrichten op een tijdelijke of mobiele
bouwplaats die zich bevindt in de inrichting van de opdrachtgever.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-33cb258f1f8e074dfe7b2d65 (cited by lk-699fbb53-1aca-46b6-bb0c-50ebf9ff4d2d)

```text
Art. 50quater. [1 De aannemers zorgen ervoor dat de basisveiligheidsopleiding wordt gevolgd bij organisatoren
die een kwaliteitsborgingssysteem toepassen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-b2a40388aa5d26d62593c74e (context by lk-699fbb53-1aca-46b6-bb0c-50ebf9ff4d2d)

```text
Art. 50quinquies. [1 De inhoud en de nadere regels betreffende de in artikel 50bis bedoelde
basisveiligheidsopleiding kunnen vastgesteld worden in een collectieve arbeidsovereenkomst die gesloten wordt
in elk paritair comité dat bevoegd is voor de werkgevers en werknemers die activiteiten uitvoeren op de
bouwplaats, waardoor zij vallen onder het ressort van dat paritair comité.
Zonder afbreuk te doen aan de bepaling van artikel 50bis, § 2, kan de in het eerste lid bedoelde collectieve
arbeidsovereenkomst de voorwaarden bepalen waaronder werknemers kunnen worden vrijgesteld van het
volgen van de basisveiligheidsopleiding, voor zover deze werknemers kunnen aantonen dat zij de door de
basisveiligheidsopleiding bedoelde kennis en vaardigheden op een andere wijze hebben verworven.
Indien de in het eerste lid bedoelde paritaire comités beschikken over een sectorale vormingsinstelling, kan
deze instelling belast worden met het organiseren en geven van deze basisveiligheidsopleiding
De vormingsinstellingen bedoeld in het derde lid zijn verplicht om ook zelfstandigen toe te laten tot de
basisveiligheidsopleiding die zij verstrekken.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-fa36f16447307b86d6f1f33a (context by lk-699fbb53-1aca-46b6-bb0c-50ebf9ff4d2d, lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c)

```text
Art. 50. Onverminderd de verplichtingen die zij hebben ingevolge andere bepalingen inzake het welzijn van de
werknemers bij de uitvoering van hun werk, passen de aannemers de algemene preventiebeginselen toe bedoeld
in artikel 5 van de wet, inzonderheid wat betreft :
1° het in goede orde en met voldoende bescherming van de gezondheid in stand houden van de bouwplaats;
2° de keuze van de plaatsing van de werkplekken rekening houdend met de toegangsmogelijkheden tot de
werkplekken, en de vaststelling van verplaatsings- of verkeerswegen of -zones;
3° de voorwaarden van intern transport en interne behandeling van de materialen en het materieel;
4° het onderhoud, de controle vóór inbedrijfstelling en de periodieke controle van de installaties en toestellen,
ten einde gebreken te voorkomen die de veiligheid en gezondheid van werknemers in gevaar kunnen brengen;
5° de afbakening en inrichting van zones voor definitieve en tussenopslag van verschillende materialen, in het
bijzonder wanneer het gaat om gevaarlijke materialen of stoffen;
6° de voorwaarden voor de verwijdering van gevaarlijke materialen;
7° de opslag en de verwijdering of afvoer van afval en puin;
8° de aanpassing van de daadwerkelijke duur van de verschillende soorten werken of werkfasen, afhankelijk
van de evolutie van de bouwplaats;
9° de samenwerking tussen de aannemers;
10° de wederzijdse inwerkingen met exploitatie- of andere activiteiten ter plaatse op, of in de nabijheid van, de
bouwplaats.
Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere
bepalingen zijn die zijn vastgesteld in uitvoering van de wet.
```

### pc124-cao-2023-09-14-basic-safety p-7442816d555ebd4f062826e5 (context by lk-699fbb53-1aca-46b6-bb0c-50ebf9ff4d2d, lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c)

```text
174204/CO/124) om haar in overeenstemming te 174204/CO/124) afin de la mettre en conformité
brengen met de artikelen 50bis t.e.m. 50septies aux articles 50bis à 50septies de l'arrêté royal du
van het koninklijk besluit van 25 januari 2001 25 janvier 2001 concernant les chantiers
betreffende de tijdelijke of mobiele bouwplaatsen, temporaires ou mobiles, tels qu'ajoutés par
zoals toegevoegd door het koninklijk besluit van 7 l'arrêté royal du 7 avril 2023 fixant une formation
april 2023 tot vaststelling van een de base en sécurité concernant les chantiers
basisveiligheidsopleiding met betrekking tot temporaires ou mobiles et visant l'amélioration
tijdelijke of mobiele bouwplaatsen en tot de la communication sur les chantiers
verbetering van de communicatie op tijdelijke of temporaires ou mobiles (Moniteur du 14 avril
mobiele bouwplaatsen (Staatsblad van 14 april 2023).
2023).
```

### pc124-cao-2022-05-12-basic-safety p-346fb06d606aba0a2be3474d (context by lk-6f550ea3-3117-43ca-8134-3481e5497472)

```text
§ 3. Ze doet geen afbreuk aan de bepalingen § 3. Elle ne porte pas préjudice aux dispositions
betreffende de veiligheidsopleidingen bepaald door relatives aux formations à la sécurité définies par
de collectieve arbeidsovereenkomst van 16 la convention collective de travail du 16 décembre
december 2021 - Organisatie van opleidings- en 2021 - Organisation des régimes de formation et
tewerkstellingsstelsels (registratienummer: d'emploi (numéro d'enregistrement:
170940/CO/124 ), 170940/CO/124 ).
Hoofdstuk 2 - Regels voor de Chapitre 2 - Règles applicables aux
bas isveil igheidsopleid ingen formations à la sécurité de base
Afdeling 1. Principe Section 1. Principe
```

### pc124-cao-2022-05-12-basic-safety p-ac14ef07f236cf588660c34a (cited by lk-6f550ea3-3117-43ca-8134-3481e5497472, lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c)

```text
Artikel 3. Onder basisveiligheidsopleiding wordt Article 3. Par formation à la sécurité de base, on
verstaan een opleiding die bedoeld is om de entend une formation destinée à sensibiliser les
Basisveiligheidsopleidingen - CAO -12/05/2022 - CCT - Formations à la sécurité de base - 1
deelnemers bewust te maken van de risico's participants aux risques qu'ils peuvent rencontrer
waarmee zij op een bouwplaats kunnen worden sur un chantier de construction, que ces risques
geconfronteerd, ongeacht of deze risico's découlent de leur propre activité ou d'autres
voortvloeien uit hun eigen activiteit dan wel uit activités de construction menées dans leur
andere bouwactiviteiten die in hun omgeving voisinage. Les connaissances de base des
worden verricht. Ook basiskennis van de wettelijke principes légaux de prévention, l'application de
preventieprincipes, de toepassing van aangepaste mesures de prévention appropriées et un
preventiemaatregelen en het veilig gedrag op een comportement sûr sur un chantier de construction
bouwplaats maken deel uit van deze font également partie de cette formation à la
basisveiligheidsopleiding. Deze opleiding moet sécurité de base. Cette formation doit avoir une
een totale duur van ten minste 8 uur hebben. durée totale d'au moins 8 heures.
Het in artikel 23 van de statuten van Constructiv Le Comité de gestion visé à l'article 23 des statuts
bedoelde Beheerscomité is belast met het de Constructivest chargé d'élaborer, de valider et
opstellen, valideren en controleren van de lijst van d'assurer le suivi de la liste des formations à la
basisveiligheidsopleidingen die voldoen aan de in sécurité de base qui répondent aux exigences
het eerste lid van dit artikel vastgestelde eisen. fixées par le premier alinéa de cet article.
Afdeling 2. Bouwplaatsen waar een Section 2. Chantiers où un coordinateur de
```

### pc124-cao-2022-05-12-basic-safety p-0fa0685116ca1e8053f0f133 (cited by lk-6f550ea3-3117-43ca-8134-3481e5497472, lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c)

```text
veiligheidscoördinator verplicht is sécurité est obligatoire
```

### pc124-cao-2022-05-12-basic-safety p-ad9afc4f96ab8250a964f87c (cited by lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c)

```text
Artikel 4. Overeenkomstig de bepalingen die staan Article 4. Conformément aux dispositions prévues
in de Codex Welzijn op het werk en het koninklijk par le Code du bien-être au travail et l'arrêté royal
besluit van 25 januari 2001 betreffende de tijdelijke du 25 janvier 2001 sur les chantiers temporaires et
en mobiele bouwplaatsen moeten op mobile, sur les chantiers où un coordinateur de
bouwplaatsen waar een veiligheidscoördinator sécurité est obligatoire, les ouvriers des
verplicht is alle arbeiders van de bedrijven bedoeld entreprises visées à l'article 1er de cette convention
bij artikel 1 van deze collectieve collective doivent avoir suivi une formation de base
arbeidsovereenkomst een basisopleiding VCA of VCA ou une formation équivalente répondant aux
een gelijkwaardige opleiding gevolgd hebben die conditions fixées par l'article 3 de cette convention
voldoet aan de voorwaarden gesteld bij artikel 3 dans un centre de formation agréé par le Comité
van deze overeenkomst in een opleidingscentrum de gestion visé à l'article 23 des statuts de
dat erkend is door het Beheerscomité bedoeld bij Constructiv.
```

### royal-decree-2001-01-25 p-7d9f59110285e28a51b491d7 (context by lk-7c2c2d55-b8df-49f1-a9e3-348c1e27429c)

```text
§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de
bouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een
tijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel
degelijk hebben ontvangen en begrepen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

