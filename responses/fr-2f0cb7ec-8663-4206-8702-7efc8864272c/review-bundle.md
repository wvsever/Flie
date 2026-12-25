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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.4,
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 }
]
```

## lk-58583efa-c85d-4eba-8db6-6f0e89729f03

- inputSha256: `5e219d2f25db55210bb8254d481430675509cf677897e0a8cf1320302b113cd3`
- dependencyDigests: `{}`
- passages: accident-declaration-royal-decree-2003/p-ddb37ea9a1cf3bd9f36fdb26 (cited), accident-declaration-royal-decree-2003/p-944d2b380dbce80696c973cb (cited), accident-declaration-royal-decree-2003/p-57e16c03bc7abb13e4beefea (cited), accident-declaration-royal-decree-2003/p-f5c6c5e230aa2cc75b32aea9 (context), accident-declaration-royal-decree-2003/p-75248c1f962d00ee900c1108 (cited), accident-declaration-royal-decree-2003/p-0bf58d79d257f0a87d521748 (context), accident-declaration-royal-decree-2003/p-afaffc73a95847dbf6311859 (context), accident-declaration-royal-decree-2003/p-c3d932576ad1000bc7a31179 (context), accident-declaration-royal-decree-2003/p-82d3335aa0489de35399e972 (cited), accident-declaration-royal-decree-2003/p-c5b7b6ac8604a761a9af5db8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-58583efa-c85d-4eba-8db6-6f0e89729f03","kind":"deadline","title":"Royal decree of 12 March 2003, arts. 2, 3 and 5: the employer, its appointee or agent declares a work accident, other than a light accident recorded in the first-aid register (see the exception), to the accident insurer within eight days from the day after the accident, on the paper form or an approved electronic model, and sends the medical certificate immediately once available","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-944d2b380dbce80696c973cb","quote":"De werkgever, zijn aangestelde of lasthebber doet de aangifte, bedoeld in artikel 62 van de wet, bij de verzekeringsonderneming binnen (acht dagen), te rekenen vanaf de dag die volgt op die van het ongeval."},{"id":"e2","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-944d2b380dbce80696c973cb","quote":"<KB 2005-07-03/56, art. 1, 005 ; Inwerkingtreding : 01-01-2006>"},{"id":"e3","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-57e16c03bc7abb13e4beefea","quote":"De aangifte gebeurt ofwel op papier met het formulier"},{"id":"e4","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-57e16c03bc7abb13e4beefea","quote":"op grond van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid goedgekeurd elektronisch model."},{"id":"e5","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-75248c1f962d00ee900c1108","quote":"Van zodra hij erover beschikt maakt de werkgever aan de verzekeringsonderneming onmiddellijk een medisch attest over met een beschrijving van de vastgestelde letsels en van de gevolgen van het ongeval."},{"id":"e7","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-ddb37ea9a1cf3bd9f36fdb26","quote":"de verzekeringsonderneming : de verzekeringsonderneming bedoeld in artikel 49, eerste lid, van de wet;"},{"id":"e8","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-82d3335aa0489de35399e972","quote":"Inwerkingtreding : 1 januari 2003"},{"id":"e9","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-944d2b380dbce80696c973cb","quote":"In afwijking van het eerste lid moet het licht ongeval, dat wordt geregistreerd in het dossier bedoeld in [3 artikel I.5-6"},{"id":"e10","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-944d2b380dbce80696c973cb","quote":"van de Codex over het welzijn op het werk]3, niet worden aangegeven aan de verzekeringsonderneming."},{"id":"e11","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-944d2b380dbce80696c973cb","quote":"Als het licht ongeval nadien verergert, doet de werkgever, zijn aangestelde of lasthebber aangifte van het ongeval binnen de acht dagen te rekenen vanaf de dag die volgt op die waarop hij werd ge"},{"id":"e12","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-944d2b380dbce80696c973cb","quote":"(3)<KB 2024-04-24/04, art. 29, 009; Inwerkingtreding : 13-05-2024>"}],"actor":{"text":"Employer, or its appointee or agent, whose worker suffers a work accident.","evidenceIds":["e1"]},"action":{"text":"Declares the accident (art. 62 of the Accidents at Work Act) to the employer's accident insurer within eight days from the day after the accident, either on paper with the form set by the management committee for work accidents or with an approved electronic model, and sends the insurer a medical certificate describing the injuries and consequences immediately once available.","evidenceIds":["e1","e3","e4","e5","e7"]},"exceptions":[{"text":"A light accident (art. 1, 4°: no wage loss or incapacity for work, only care not needing a doctor, given on site) that is recorded in the file referred to in art. I.5-6 § 3 of the Code on well-being at work need not be declared to the insurer; if it later worsens, the employer, its appointee or agent declares it within eight days from the day after the day on which the employer was informed of the worsening. The exception is stated in full in lk-d3e8196d-2f40-428a-9197-6b9b682eced5.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"Eight days, counted from the day after the accident (period set at eight days by royal decree of 3 July 2005, in force 1 January 2006).","evidenceIds":["e1","e2"]},{"text":"The decree has effect from 1 January 2003.","evidenceIds":["e8"]}],"limitations":["Research package rq-3a8c6ba091f804584aeede48fb4ecad6. Arts. 1, 3 and 5 (passages p-ddb37ea9a1cf3bd9f36fdb26, p-57e16c03bc7abb13e4beefea, p-75248c1f962d00ee900c1108) are outside the package and cited for definitions, form and the medical certificate. The exception for light accidents (art. 2, third paragraph) is stated here in the exceptions and in full in the separate proposition lk-d3e8196d-2f40-428a-9197-6b9b682eced5.","LR5 improvement 2026-12-10: the light-accident derogation of art. 2, third paragraph, which was missing from the title and the exceptions, was added with verbatim evidence (e9 to e11); the title now excludes a registered light accident.","LR5 improvement 2026-12-10: the second paragraph of art. 2 binds the management committee for work accidents (Fedris), not the employer: it passes the declaration data to the employer's external prevention and protection service, within the same period as applies for the labour-welfare inspectorate (archived text: 'bezorgt de gegevens bedoeld in het tweede lid eveneens aan de externe dienst voor preventie en bescherming op het werk waarbij de werkgever is aangesloten'; the evidence item was removed because it is no longer a claim of this record). It is context only and no condition of the employer's eight-day duty.","The second paragraph of art. 2 refers to 'the data referred to in the second paragraph', which reads oddly in the consolidated text; the reference was not resolved. Art. 62 of the Act (the duty to declare) and the Fedris declaration fields were not read in this batch.","Source: royal decree of 12 March 2003 on the manner and time limit for declaring a work accident, Justel consolidated text as archived (accident-declaration-royal-decree-2003; text updated to 3 May 2024, last amendment by royal decree of 24 April 2024 in force 13 May 2024). The passages have no version ID; force on the research date (8 December 2026) and any later amendment were not verified.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them.","For Flie: the declaration is the employer's (or its agent's) act towards its accident insurer, normally electronically; Flie can at most record an incident and remind the office of the deadline, and must not present a recorded incident as a filed declaration. Flie's current scope was not compared.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-05-13","evidenceIds":["e12","e2"],"note":"Latest amendment of art. 2 of the royal decree of 12 March 2003 (Justel marker 3), which changed the reference in the light-accident exception. The period of eight days applies since 1 January 2006 and the exception itself since 20 April 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d3e8196d-2f40-428a-9197-6b9b682eced5

- inputSha256: `e7763fc98f6536b4dc931b87540f8be996fb1f83368d0f8ed2d8af53a44496d8`
- dependencyDigests: `{"lk-58583efa-c85d-4eba-8db6-6f0e89729f03": "5e219d2f25db55210bb8254d481430675509cf677897e0a8cf1320302b113cd3"}`
- passages: accident-declaration-royal-decree-2003/p-afaffc73a95847dbf6311859 (context), accident-declaration-royal-decree-2003/p-ddb37ea9a1cf3bd9f36fdb26 (cited), accident-declaration-royal-decree-2003/p-944d2b380dbce80696c973cb (cited), accident-declaration-royal-decree-2003/p-57e16c03bc7abb13e4beefea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d3e8196d-2f40-428a-9197-6b9b682eced5","kind":"exception","title":"Royal decree of 12 March 2003, arts. 1, 4° and 2: a light accident (no wage loss or incapacity, only care on site not needing a doctor) recorded in the first-aid register of Codex art. I.5-6 § 3 need not be declared to the insurer; if it later worsens, it is declared within eight days from the day after the employer learns of it","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-ddb37ea9a1cf3bd9f36fdb26","quote":"het licht ongeval : het ongeval dat noch tot een loonverlies, noch tot een arbeidsongeschiktheid heeft geleid voor het slachtoffer, maar enkel zorgen heeft vereist waarvoor de tussenkomst van een [3 arts]3 niet nodig was en die pas na het ongeval werden toegediend enkel op de plaats van uitvoering van de arbeidsovereenkomst."},{"id":"e2","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-944d2b380dbce80696c973cb","quote":"In afwijking van het eerste lid moet het licht ongeval, dat wordt geregistreerd in het dossier bedoeld in [3 artikel I.5-6"},{"id":"e3","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-944d2b380dbce80696c973cb","quote":"van de Codex over het welzijn op het werk]3, niet worden aangegeven aan de verzekeringsonderneming."},{"id":"e4","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-944d2b380dbce80696c973cb","quote":"Als het licht ongeval nadien verergert, doet de werkgever, zijn aangestelde of lasthebber aangifte van het ongeval binnen de acht dagen te rekenen vanaf de dag die volgt op die waarop hij werd ge"},{"id":"e5","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-944d2b380dbce80696c973cb","quote":"(1)<KB 2014-03-19/08, art. 2, 006; Inwerkingtreding : 20-04-2014>"},{"id":"e6","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-944d2b380dbce80696c973cb","quote":"(3)<KB 2024-04-24/04, art. 29, 009; Inwerkingtreding : 13-05-2024>"}],"actor":{"text":"Employer, or its appointee or agent, whose worker has a light accident.","evidenceIds":["e2","e4"]},"action":{"text":"Need not declare to the insurer a light accident that is recorded in the file referred to in art. I.5-6 § 3 of the Code on well-being at work; if the light accident later worsens, declares it within eight days from the day after the day on which the employer was informed of the worsening.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"A light accident is one that caused neither wage loss nor incapacity for work, and only required care not needing a doctor's intervention, given after the accident and only at the place where the employment contract is performed.","evidenceIds":["e1"]}],"timing":[{"text":"The light-accident exception applies from 20 April 2014 (royal decree of 19 March 2014); the reference to Codex art. I.5-6 § 3 was inserted by royal decree of 24 April 2024, in force 13 May 2024.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-3a8c6ba091f804584aeede48fb4ecad6. Art. 1 (passage p-ddb37ea9a1cf3bd9f36fdb26) is outside the package and cited for the definition. The word for doctor ('arts') in the definition was substituted by royal decree of 7 November 2021 (in force 12 December 2021), per the footnotes.","LR5 improvement 2026-12-10: the annual evaluation of the light-accident rules by the management committee for work accidents (Fedris) is a duty of that body, not a condition of the employer's exemption; it is context only (archived text: 'zal de toepassing van de bepalingen die de aangifte van de lichte ongevallen regelen jaarlijks evalueren'; the evidence item was removed because it is no longer a claim of this record). An EXCEPTION_TO relationship to the general declaration duty in lk-58583efa-c85d-4eba-8db6-6f0e89729f03 was added.","The Code on well-being at work is archived (wellbeing-at-work-code-2017). Its art. I.5-6 § 3 (passage p-3b85e8fa9c94d4863ee07041) requires the employer to keep a register in which the worker who gives first aid records their name, the victim's name, the place, date, time, description and circumstances of the accident or illness, the nature, date and time of the intervention and the identity of any witnesses. That article is not quoted as evidence here and its other rules were not checked. The power to exempt light accidents comes from art. 62 of the Accidents at Work Act (the King may set special rules), which is not quoted here either.","Research package rq-248abcb9f1742b5331e06a4a3f1c6b86 (royal decree of 24 April 2024) was read; its assigned passages do not contain art. 29, whose effect is cited here from the consolidated 2003 decree's footnote.","Source: royal decree of 12 March 2003 on the manner and time limit for declaring a work accident, Justel consolidated text as archived (accident-declaration-royal-decree-2003; text updated to 3 May 2024, last amendment by royal decree of 24 April 2024 in force 13 May 2024). The passages have no version ID; force on the research date (8 December 2026) and any later amendment were not verified.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them.","For Flie: the declaration is the employer's (or its agent's) act towards its accident insurer, normally electronically; Flie can at most record an incident and remind the office of the deadline, and must not present a recorded incident as a filed declaration. Flie's current scope was not compared.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-58583efa-c85d-4eba-8db6-6f0e89729f03","evidenceIds":["e2","e3"],"note":"Art. 2, third paragraph, derogates from the first paragraph (the eight-day declaration duty held in lk-58583efa-c85d-4eba-8db6-6f0e89729f03): 'In afwijking van het eerste lid' a recorded light accident is not declared."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-05-13","evidenceIds":["e6","e5"],"note":"Latest amendment of the quoted parts of the royal decree of 12 March 2003 (Justel marker 3 at art. 2: the reference to the Code). The wording 'arts' in the definition starts on 12 December 2021 (marker 3 at art. 1). The light-accident rule itself applies since 20 April 2014 (marker 1)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce

- inputSha256: `cefafc13121dbf6abea5837f23f3279087b150afdbc93394dfec843007baf9c0`
- dependencyDigests: `{}`
- passages: act-2025-12-18-various-tax/p-061a7dba723a7892c0049455 (cited), act-2025-12-18-various-tax/p-61e3ead0b2b9e15a5ae5469e (cited), act-2025-12-18-various-tax/p-a75b24105c572df84faf1043 (cited), act-2025-12-18-various-tax/p-c0b89f0149efe48f6ae5f0bd (context), act-2025-12-18-various-tax/p-a5e3e915cc623baad2d5f707 (cited), act-2025-12-18-various-tax/p-accc52ffb5293a03bfac7c3a (context), light-work-royal-decree-2026-04-19/p-2d6ec40896ad684d9c2fb554 (context), light-work-royal-decree-2026-04-19/p-adf9046920cdebdadacfcb51 (cited), light-work-royal-decree-2026-04-19/p-2706d92c379540d2ee9fe751 (context), light-work-royal-decree-2026-04-19/p-e68b83f1692f13b3a3828098 (context), light-work-royal-decree-2026-04-19/p-8a097108aae40bdc02e324af (cited), light-work-royal-decree-2026-04-19/p-4670029369e6c06c148fac5d (context), labour-act-1971/p-9ff48c2827cfa21a54d20e86 (context), labour-act-1971/p-a456173ae86363327de67984 (cited), labour-act-1971/p-5b67f18852dfb00ca8b013dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce","kind":"threshold","title":"Labour Act art. 7.15 (inserted by the Act of 18 December 2025): light work by 15-year-olds still in full-time compulsory education — 2 h per school day and 12 h per week in school periods, 8 h/40 h in school-free weeks, no overtime, no work 20:00-06:00, no Sundays or public holidays","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"act-2025-12-18-various-tax","passageId":"p-61e3ead0b2b9e15a5ae5469e","quote":"mogen minderjarigen van vijftien jaar die nog onderworpen zijn aan de voltijdse leerplicht, lichte arbeid verrichten. De Koning bepaalt welke arbeid als zodanig kan worden aangemerkt."},{"id":"e2","sourceId":"act-2025-12-18-various-tax","passageId":"p-61e3ead0b2b9e15a5ae5469e","quote":"de arbeidsduur is beperkt tot 2 uur per schooldag en 12 uur per week voor arbeid buiten schooltijd tijdens de schoolperiode; in geen geval mag per dag langer dan 8 uur worden gewerkt."},{"id":"e3","sourceId":"act-2025-12-18-various-tax","passageId":"p-61e3ead0b2b9e15a5ae5469e","quote":"Tijdens een periode van minstens een week zonder schoolactiviteit mag acht uur per dag en veertig uur per week gewerkt worden."},{"id":"e4","sourceId":"act-2025-12-18-various-tax","passageId":"p-61e3ead0b2b9e15a5ae5469e","quote":"Wanneer de betrokken minderjarige bij meerdere werkgevers in dienst is, worden de arbeidsdagen en arbeidsuren bij elkaar opgeteld;"},{"id":"e5","sourceId":"act-2025-12-18-various-tax","passageId":"p-61e3ead0b2b9e15a5ae5469e","quote":"het is verboden om de betrokken minderjarige overwerk te doen verrichten;"},{"id":"e6","sourceId":"act-2025-12-18-various-tax","passageId":"p-61e3ead0b2b9e15a5ae5469e","quote":"het is verboden om de betrokken minderjarige arbeid te laten verrichten tussen 20 uur en 6 uur;"},{"id":"e7","sourceId":"act-2025-12-18-various-tax","passageId":"p-61e3ead0b2b9e15a5ae5469e","quote":"de betrokken minderjarige mag niet meer dan vier en een half uur ononderbroken arbeid verrichten. Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen;"},{"id":"e8","sourceId":"act-2025-12-18-various-tax","passageId":"p-61e3ead0b2b9e15a5ae5469e","quote":"moet uit ten minste veertien opeenvolgende uren rust bestaan;"},{"id":"e9","sourceId":"act-2025-12-18-various-tax","passageId":"p-61e3ead0b2b9e15a5ae5469e","quote":"het is verboden om de betrokken minderjarige te werk te stellen op zon- of feestdagen;"},{"id":"e10","sourceId":"act-2025-12-18-various-tax","passageId":"p-61e3ead0b2b9e15a5ae5469e","quote":"buiten de zondagsrust moet aan de betrokken minderjarige een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag."},{"id":"e11","sourceId":"act-2025-12-18-various-tax","passageId":"p-061a7dba723a7892c0049455","quote":"Lichte arbeid door minderjarigen van 15 jaar die nog onderworpen zijn aan de voltijdse leerplicht"},{"id":"e12","sourceId":"act-2025-12-18-various-tax","passageId":"p-a75b24105c572df84faf1043","quote":"worden de woorden \"en die niet meer onderworpen zijn aan de voltijdse leerplicht\" opgeheven."},{"id":"e13","sourceId":"act-2025-12-18-various-tax","passageId":"p-a5e3e915cc623baad2d5f707","quote":"Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of lasthebber"},{"id":"e14","sourceId":"act-2025-12-18-various-tax","passageId":"p-a5e3e915cc623baad2d5f707","quote":"De geldboete wordt vermenigvuldigd met het aantal betrokken minderjarigen."},{"id":"e15","sourceId":"light-work-royal-decree-2026-04-19","passageId":"p-adf9046920cdebdadacfcb51","quote":"Onder lichte arbeid in de zin van artikel 7.15 van de arbeidswet van 16 maart 1971 moet worden verstaan: niet-industriële arbeid van lichte aard. Hiermee worden de volgende werkzaamheden bedoeld die geen specifieke scholing vergen en die niet worden verricht met of aan mechanische arbeidsmiddelen:"},{"id":"e16","sourceId":"light-work-royal-decree-2026-04-19","passageId":"p-8a097108aae40bdc02e324af","quote":"Inwerkingtreding : 14 mei 2026"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a456173ae86363327de67984","quote":"(1)<Ingevoegd bij W 2025-12-18/06, art. 122, 049; Inwerkingtreding : 09-01-2026>"}],"actor":{"text":"An employer that has light work performed by a minor aged 15 who is still subject to full-time compulsory education (typically under a student contract).","evidenceIds":["e1","e11","e12"]},"action":{"text":"Respects the working and employment conditions of art. 7.15: limited working time, no overtime, no night work between 20:00 and 06:00, breaks, 14 consecutive hours of rest, no Sunday or public-holiday work and an extra rest day adjoining Sunday.","evidenceIds":["e2","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Only work that the King designates as light work may be performed under this derogation. The royal decree of 19 April 2026, in force since 14 May 2026, designates it: non-industrial work of a light nature, limited to the activities listed in its art. 1, § 1, which need no specific training and are not done with or on mechanical work equipment.","evidenceIds":["e1","e15","e16"]},{"text":"Working days and hours with several employers are added together.","evidenceIds":["e4"]}],"timing":[{"text":"During school periods: outside school hours only; during a period of at least one week without school activity the higher daily and weekly limits apply.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"2 hours per school day and 12 hours per week during school periods, never more than 8 hours per day; 8 hours per day and 40 hours per week in school-free weeks.","evidenceIds":["e2","e3"]},{"text":"Break of 30 minutes beyond 4.5 hours of work, 1 hour beyond 6 hours (30 minutes in one go); at least 14 consecutive hours of rest between two working periods.","evidenceIds":["e7","e8"]},{"text":"Breach is a level-2 sanction under Social Penal Code art. 136/3, the fine multiplied by the number of minors concerned.","evidenceIds":["e13","e14"]}],"limitations":["Research package rq-e9d68975f493273cda3f85a6dd049193 (assigned passage: art. 122 of the Act of 18 December 2025, inserting art. 7.15 in the Labour Act of 16 March 1971). Arts. 121, 123 and 124 are context passages; art. 123 opens the student contract (art. 130bis of the Employment Contracts Act) to these minors.","Act of 18 December 2025 on various provisions (published 30 December 2025, Justel header: in force 9 January 2026, erratum of 15 January 2026). Art. 7.15 also stands, with the same wording, in the archived consolidated Labour Act (labour-act-1971, p-a456173ae86363327de67984). The current wording of the other amended acts was not checked.","No specific commencement date for title 4, chapter 1 (arts. 120-124) was found in the archived text of the Act of 18 December 2025. For art. 7.15 the archived consolidated Labour Act gives 9 January 2026 as its start (labour-act-1971, p-a456173ae86363327de67984), the same date as the general Justel header date of the act; for arts. 123 and 124 only that header date is available. The royal decree of 19 April 2026 designating light work (light-work-royal-decree-2026-04-19) was published on 4 May 2026 and is in force since 14 May 2026 according to its Justel header; its list of activities is set out in lk-719ccdda.","Construction work is not on the list of light work in art. 1, § 1, of the royal decree of 19 April 2026 (light-work-royal-decree-2026-04-19, p-adf9046920cdebdadacfcb51), which is limited to non-industrial activities. Whether a listed activity, such as logistic activities or light cleaning, may be done in a construction company depends on the facts; it must in any case not harm the minor's safety, health or development (art. 1, § 2). The prohibitions on dangerous work for young workers (codex welfare at work, book X title 3) were not read.","For Flie: if a company ever records time for such a minor, these limits would be warnings for the office, not a block on the worker; Flie implements no such rule.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-05-14","evidenceIds":["e16","e17"],"note":"Latest start among the parts: the royal decree of 19 April 2026, which names the light work allowed, starts on 14 May 2026. Art. 7.15 of the Labour Act applies since 9 January 2026 (Justel marker), but needs that list."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c51b2965-6a0b-4883-a8c7-72f4e4777864

- inputSha256: `d420f9f093c52e7a7976da51539f415725e51c1b26409a609bda5e0c10673049`
- dependencyDigests: `{}`
- passages: act-2025-12-18-various-tax/p-bc710fa268707803f4dfccf2 (cited), act-2025-12-18-various-tax/p-51997a248d0a861b387b1e58 (cited), act-2025-12-18-various-tax/p-9728c7f5af28da2cfdb1fac9 (context), act-2025-12-18-various-tax/p-424762d470c076fd307c328c (context), act-2025-12-18-various-tax/p-90ad9cad82aa1a2a3da7b084 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c51b2965-6a0b-4883-a8c7-72f4e4777864","kind":"financial","title":"Electronic meal vouchers granted from 1 January 2026: the EUR 6.91 amount in art. 38/1 § 2, first paragraph, 5° WIB 92 becomes EUR 8.91 and the amount in art. 53, 14° is raised to EUR 4 at that level (Act of 18 December 2025 arts. 111-113; meaning of the amended provisions unverified)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"act-2025-12-18-various-tax","passageId":"p-51997a248d0a861b387b1e58","quote":"De artikelen 111 en 112 treden in werking op 31 december 2025 en zijn van toepassing op de elektronische maaltijdcheques die worden toegekend vanaf 1 januari 2026."},{"id":"e2","sourceId":"act-2025-12-18-various-tax","passageId":"p-90ad9cad82aa1a2a3da7b084","quote":"worden de woorden \"6,91 euro\" vervangen door de woorden \"8,91 euro\"."},{"id":"e3","sourceId":"act-2025-12-18-various-tax","passageId":"p-90ad9cad82aa1a2a3da7b084","quote":"In artikel 38/1, "},{"id":"e4","sourceId":"act-2025-12-18-various-tax","passageId":"p-bc710fa268707803f4dfccf2","quote":"verhoogd tot 4 euro wanneer die tussenkomst het bedrag bedoeld in artikel 38/1, "},{"id":"e5","sourceId":"act-2025-12-18-various-tax","passageId":"p-bc710fa268707803f4dfccf2","quote":"Artikel 53, 14"}],"actor":{"text":"Employers granting electronic meal vouchers to workers.","evidenceIds":["e1"]},"action":{"text":"For electronic meal vouchers granted from 1 January 2026, the amount 'EUR 6.91' in art. 38/1 § 2, first paragraph, 5° of the Income Tax Code 1992 is replaced by 'EUR 8.91', and the amount in art. 53, 14° is raised to EUR 4 where the employer contribution reaches the amount of art. 38/1 § 2, first paragraph, 5°. Described by the researcher, but not verified because arts. 38/1 and 53 are not archived: the first amount is the ceiling of the employer contribution for the tax exemption and the second the employer's deductible amount per voucher.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The higher deductible amount applies only where the employer contribution reaches the amount in art. 38/1 § 2, first paragraph, 5°.","evidenceIds":["e4"]}],"timing":[{"text":"Arts. 111 and 112 enter into force on 31 December 2025 and apply to electronic meal vouchers granted from 1 January 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Amount in art. 38/1 § 2, first paragraph, 5°: EUR 8.91 per voucher (previously EUR 6.91); amount in art. 53, 14°: raised to EUR 4 per voucher at that level. Their meaning (exempt employer-contribution ceiling; employer deduction) is unverified.","evidenceIds":["e2","e4"]}],"limitations":["Research package rq-39b6ba87e3f46e4c5df93bc02e62a6a5 (assigned passage: art. 113); arts. 111 and 112 are context passages.","Act of 18 December 2025 on various provisions (published 30 December 2025, Justel header: in force 9 January 2026, erratum of 15 January 2026). The amended base acts are not archived in their consolidated versions; their current wording was not checked.","Only the income-tax side is amended here. The matching social-security exemption conditions (royal decree of 28 November 1969, art. 19bis) and the worker’s minimum contribution were not read; whether they were changed in parallel was not checked. The previous deduction amount in art. 53, 14° is not quoted in the archived text.","For Flie: a payroll export that counts meal-voucher days per worker is unaffected in structure; the amounts belong to the payroll provider and the company’s own setting, not to a rule in Flie.","Second reading of 9 December 2026: the archived amending articles only replace “6,91 euro” by “8,91 euro” in art. 38/1 and add the words “verhoogd tot 4 euro” to art. 53, 14°. That the first amount is the ceiling of the employer contribution for the tax exemption and the second the employer’s deductible amount per voucher is the researcher’s description of the amended provisions, which are not archived; it was not verified against their text.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: title, action and quantity now state only what the archived amending articles do (replace '6,91 euro' by '8,91 euro' in art. 38/1 and add 'verhoogd tot 4 euro' to art. 53, 14°) and label the description of these amounts as exempt employer-contribution ceiling and employer deduction as unverified, because the consolidated Income Tax Code 1992 arts. 38/1 and 53, 14° are not archived. Other claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1"],"note":"The changed amounts apply to electronic meal vouchers granted from 1 January 2026; arts. 111 and 112 of the Act of 18 December 2025 themselves entered into force on 31 December 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17304a14-eb60-4553-a00a-3ab63deb3822

- inputSha256: `6677d72161561d0d6776b3da7d9223385e748f69f25851a48f6f575a9c5ec5fc`
- dependencyDigests: `{}`
- passages: annual-holidays-laws-1971/p-fbf832bc071a218a617506dc (context), annual-holidays-laws-1971/p-3d97215a073559b56563ca16 (cited), annual-holidays-laws-1971/p-6ee590dbec949f5451d6fd3c (context), annual-holidays-laws-1971/p-f74582756d59661f5b26cf04 (context), annual-holidays-laws-1971/p-d156190044495989f6b7546f (cited), annual-holidays-laws-1971/p-0cdeada9c0b69d8bc7c95f07 (context), annual-holidays-laws-1971/p-79149387101701d4544feb11 (context), annual-holidays-laws-1971/p-f1fa640e9528b2542b5f049e (cited), annual-holidays-laws-1971/p-cb49f6570902d07fba1f17bf (context), flexi-job-act-2015-11-16/p-f6d788e72396472b37b7e3fc (context), flexi-job-act-2015-11-16/p-f8eae5c28d960c8654cbb1c3 (cited), flexi-job-act-2015-11-16/p-e120ea10299a8aedf7039e1f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17304a14-eb60-4553-a00a-3ab63deb3822","kind":"financial","title":"Annual holidays laws art. 18, para. 1: holiday pay (except for white-collar workers, including flexi-job workers deemed white-collar by art. 2ter, and seafaring officers) is financed by employer social security contributions; the fund also receives interest and other income after deduction of the management costs of the RJV and special holiday funds","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-laws-1971","passageId":"p-3d97215a073559b56563ca16","quote":"gefinancierd door werkgeversbijdragen in het raam van de sociale zekerheid, behalve voor hoofdarbeiders"},{"id":"e2","sourceId":"annual-holidays-laws-1971","passageId":"p-3d97215a073559b56563ca16","quote":"insgelijks gespijsd door de intresten van de met bijdragen gevormde kapitalen en de intekeningspremies en/of commissies, na aftrek van de beheerskosten van de Rijksdienst voor jaarlijkse vakantie en van de bijzondere vakantiefondsen"},{"id":"e3","sourceId":"annual-holidays-laws-1971","passageId":"p-d156190044495989f6b7546f","quote":"is de financiering van het vakantiegeld met betrekking tot de gelijkgestelde inactiviteitsdagen ten laste van de werkgever bij wie de belanghebbende werkzaam is op het tijdstip van de gebeurtenis welke de inactiviteit ten gevolge heeft."},{"id":"e4","sourceId":"annual-holidays-laws-1971","passageId":"p-f1fa640e9528b2542b5f049e","quote":"Voor de toepassing van deze wet wordt de flexi-jobwerknemer als bedoeld in artikel 3"},{"id":"e5","sourceId":"annual-holidays-laws-1971","passageId":"p-f1fa640e9528b2542b5f049e","quote":"van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken beschouwd als hoofdarbeider"},{"id":"e6","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"en dient samen met het flexiloon te worden uitbetaald aan de werknemer."},{"id":"e7","sourceId":"annual-holidays-laws-1971","passageId":"p-f1fa640e9528b2542b5f049e","quote":"(1)<Ingevoegd bij W 2015-11-16/05, art. 21, 034; Inwerkingtreding : 01-12-2015>"}],"actor":{"text":"Employers of workers other than white-collar workers (hoofdarbeiders) and seafaring officers, e.g. employers of manual (blue-collar) workers employed other than under a flexi-job contract; a flexi-job worker is deemed a hoofdarbeider for these laws (art. 2ter) and falls outside this financing whatever the work done.","evidenceIds":["e1","e4","e5"]},"action":{"text":"Holiday pay is financed by employer contributions within the social security system; the fund is also fed by interest and other income after deduction of management costs of the National Annual Holiday Office (RJV) and the special holiday funds.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Not for white-collar workers (hoofdarbeiders, other than artists covered by the workers' scheme) and seafaring officers; for them art. 21 places the cost of assimilated days on the employer (separate proposition).","evidenceIds":["e1","e3"]},{"text":"Flexi-job workers within art. 3, 3°, of the Act of 16 November 2015 are deemed hoofdarbeiders for these laws (art. 2ter, inserted by the Act of 16 November 2015, in force 1 December 2015), so the art. 18 § 1 financing by employer contributions does not cover them, including manual flexi-job workers. Their flexi-holiday pay is paid together with the flexi-wage (art. 5 § 3 of that Act: 7.67% of the flexi-wage; no separate proposition records that rule yet).","evidenceIds":["e4","e5","e6"]}],"limitations":["Justel consolidated Dutch text of the coordinated laws of 28 June 1971 as archived (text updated to 26 February 2026). Current consolidated version, later amendments, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Read with art. 12 (archived, passage p-d73ac4397e4e0c80ead390c0: 'wordt het vakantiegeld uitgekeerd door de Rijksdienst voor jaarlijkse vakantie of door de bijzondere vakantiefondsen'): for manual workers holiday pay is paid by the RJV or by the special holiday funds, not by the employer. For construction blue-collar workers the special fund is understood to be the construction holiday fund; its identity and organic decree were not verified in this archive. Flie's payroll export therefore should not compute blue-collar holiday pay as an employer payment, except for flexi-job workers, who count as hoofdarbeiders (art. 2ter, e4-e5) and receive flexi-holiday pay with the flexi-wage (e6); that is a product inference.","Art. 18 §§ 2 to 4 (same passage p-3d97215a073559b56563ca16) also feed the fund: a contribution of the RVA or the Ministry of Social Affairs for certain workers in activation schemes (§ 2), an RVA contribution for assimilated days under art. 51 of the Act of 3 July 1978, set at 10% of the unemployment benefits paid to workers whose contract was suspended under arts. 49, 50 or 51 of that Act, as amended by the Act of 11 February 2026 in force on 1 January 2026 (§ 3; 'Deze bijdrage bedraagt 10 %', footnote '(3)<W 2026-02-11/05, art. 2, 036; Inwerkingtreding : 01-01-2026>'), and an allocation from the Global Management of social security (§ 4). This proposition covers § 1 only.","LR5 improvement 2026-12-11: art. 21 is now cited from the archived text (e3, passage p-d156190044495989f6b7546f) for the exception, and art. 12 is quoted from the archived text in the limitation instead of 'Flie's legal-sources notes'; the title no longer says the fund is 'managed by' the RJV and special holiday funds, since art. 18 § 1 only deducts their management costs; a limitation names art. 18 §§ 2 to 4 with the 10% rate in force on 1 January 2026. Other claims unchanged.","Flexi-jobs in construction: the Act of 28 June 2026 (flexi-job-amendment-act-2026-06-28, art. 5, in force 1 July 2026) replaced art. 2 of the Act of 16 November 2015 so that flexi-jobs apply to all employers and workers under the Act of 27 June 1969 unless excluded by royal decree on a joint committee's unanimous request. The royal decree of 30 August 2026 (in force 1 July 2026) and its amendment of 29 November 2026 (PC 121 added from 1 January 2027), as archived, do not list PC 124. The PC 124 collective agreement of 15 October 2026 (pc124-cao-2026-10-15-flexi-jobs, replacing that of 16 July 2026, valid 1 July 2026 to 30 June 2027) excludes flexi-job work as a manual worker only for work to realise the structure on a temporary or mobile site within art. 50bis of the royal decree of 25 January 2001 for which the employer must provide basic safety training (art. 3, first paragraph), with a derogation for pensioners who meet the basic safety training conditions (art. 4), and allows flexi-job contracts for all other activities (art. 3, second paragraph). Whether that agreement has been made generally binding or included in a royal decree was not verified. Example: an ordinary manual worker of a PC 124 company remains within art. 18 § 1; a manual flexi-job worker in the same company's workshop or warehouse does not.","Art. 23 (passage p-6b3303aa3cb9a6bc43d6b855) lets the King, on a joint committee's proposal and after consulting the National Labour Council, grant some industries derogations from arts. 18 and 22; whether any such derogation covers construction was not checked.","LR5 improvement 2026-12-11: flexi-job workers added as an exception and removed from the actor, citing art. 2ter (e4-e5) and art. 5 § 3 of the Act of 16 November 2015 (e6); the art. 12 product inference no longer covers flexi-job workers; limitations added on the 2026 flexi-job scope reform and PC 124's partial exclusion, and on art. 23 derogations; title states the flexi-job and seafaring-officer exclusions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-12-01","evidenceIds":["e7"],"note":"Latest part: flexi-job workers (art. 2ter of the annual holidays laws, inserted by the Act of 16 November 2015, art. 21) from 1 December 2015. Art. 18, § 1, itself is older, so an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3c4cda48-264d-4540-9200-07570b9f7052

- inputSha256: `d1f65ff84758f1a5be7e6e22a049e8bef62e501afe08ede93119f083f8b96ac9`
- dependencyDigests: `{}`
- passages: annual-holidays-laws-1971/p-936e0c5bb5e3dd7f9fde7d2c (context), annual-holidays-laws-1971/p-567b0b5bb6ff7c0d176ee65a (cited), annual-holidays-laws-1971/p-6d0d6f6dd9798d7c19cdc3a6 (context), flexi-job-act-2015-11-16/p-f6d788e72396472b37b7e3fc (context), flexi-job-act-2015-11-16/p-f8eae5c28d960c8654cbb1c3 (cited), flexi-job-act-2015-11-16/p-e120ea10299a8aedf7039e1f (context), annual-holidays-laws-1971/p-79149387101701d4544feb11 (context), annual-holidays-laws-1971/p-f1fa640e9528b2542b5f049e (cited), annual-holidays-laws-1971/p-cb49f6570902d07fba1f17bf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3c4cda48-264d-4540-9200-07570b9f7052","kind":"financial","title":"Annual holidays laws art. 9, para. 1: holiday pay amount fixed by the King as a percentage of the service-year wages used as the contribution base (para. 2 sets flexi-holiday pay and hotel occasional workers' holiday pay otherwise)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-laws-1971","passageId":"p-567b0b5bb6ff7c0d176ee65a","quote":"Het bedrag van het vakantiegeld wordt door de Koning vastgelegd, na advies van de Nationale Arbeidsraad en van het bevoegde Beheerscomit"},{"id":"e2","sourceId":"annual-holidays-laws-1971","passageId":"p-567b0b5bb6ff7c0d176ee65a","quote":"onder de vorm van een percentage van de bezoldigingen van het vakantiedienstjaar, die als basis gediend hebben voor de berekening van de verschuldigde bijdrage voor de samenstelling van bedoeld vakantiegeld, eventueel vermeerderd door een fictieve bezoldiging voor de inactiviteitsdagen die met (dagen normale werkelijke arbeid) gelijkgesteld zijn."},{"id":"e3","sourceId":"annual-holidays-laws-1971","passageId":"p-567b0b5bb6ff7c0d176ee65a","quote":"Voor de hoofdarbeiders,"},{"id":"e4","sourceId":"annual-holidays-laws-1971","passageId":"p-567b0b5bb6ff7c0d176ee65a","quote":"en wordt het flexivakantiegeld als bedoeld in artikel 3, 6"},{"id":"e5","sourceId":"annual-holidays-laws-1971","passageId":"p-567b0b5bb6ff7c0d176ee65a","quote":"van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, bepaald overeenkomstig artikel 5"},{"id":"e6","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"bedraagt 7,67 % van het flexiloon als bedoeld in artikel 3, 2"},{"id":"e7","sourceId":"annual-holidays-laws-1971","passageId":"p-f1fa640e9528b2542b5f049e","quote":"van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken beschouwd als hoofdarbeider"},{"id":"e8","sourceId":"annual-holidays-laws-1971","passageId":"p-567b0b5bb6ff7c0d176ee65a","quote":"berekend overeenkomstig artikel 41bis van het voornoemd koninklijk besluit van 28 november 1969"},{"id":"e9","sourceId":"annual-holidays-laws-1971","passageId":"p-567b0b5bb6ff7c0d176ee65a","quote":"(2)<W 2015-11-16/05, art. 22, 034; Inwerkingtreding : 01-12-2015>"}],"actor":{"text":"The King, after advice from the National Labour Council and the competent management committee.","evidenceIds":["e1"]},"action":{"text":"Fixes the amount of holiday pay as a percentage of the remuneration of the holiday service year that served as the basis for the holiday-pay contribution, possibly increased by a fictitious remuneration for inactivity days assimilated to normal actual work days.","evidenceIds":["e2"]},"exceptions":[{"text":"For white-collar workers (hoofdarbeiders, other than artists under the workers' social security scheme) and seafaring officers and assimilated persons, the King may prescribe another basis or method of calculation.","evidenceIds":["e3"]},{"text":"§ 2, in derogation from § 1 (flexi-job wording inserted by the Act of 16 November 2015, in force 1 December 2015): the flexi-holiday pay of art. 3, 6°, of the Act of 16 November 2015 is determined under art. 5 § 3 of that Act, i.e. 7.67% of the flexi-wage, not as the percentage fixed by the King under § 1. Flexi-job workers are also deemed hoofdarbeiders for these laws (art. 2ter).","evidenceIds":["e4","e5","e6","e7"]},{"text":"§ 2 also calculates the holiday pay of occasional workers (art. 31ter, second paragraph, of the royal decree of 28 November 1969) of employers in the joint committee for the hotel industry, or of temporary-work agencies whose user is in that committee, under art. 41bis of that royal decree.","evidenceIds":["e8"]}],"limitations":["Justel consolidated Dutch text of the coordinated laws of 28 June 1971 as archived (text updated to 26 February 2026). Current consolidated version, later amendments, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","The percentage itself is set in the royal decree of 30 March 1967 (art. 14 for manual workers, 15.38% in the archived text; see the separate proposition); that percentage does not apply to flexi-holiday pay (exception 2). The heirs' right to immediate payment for deceased white-collar workers (third paragraph of § 1) is not analysed.","Flexi-jobs in construction: since the Act of 28 June 2026 (flexi-job-amendment-act-2026-06-28, art. 5, in force 1 July 2026) flexi-jobs apply to all employers and workers under the Act of 27 June 1969 unless excluded by royal decree; the archived royal decrees of 30 August 2026 and 29 November 2026 do not list PC 124. The PC 124 collective agreement of 15 October 2026 (pc124-cao-2026-10-15-flexi-jobs, valid 1 July 2026 to 30 June 2027) excludes flexi-job work as a manual worker only for work to realise the structure on a temporary or mobile site within art. 50bis of the royal decree of 25 January 2001 for which the employer must provide basic safety training (art. 3), except for pensioners meeting the basic safety training conditions (art. 4), and allows flexi-job contracts for all other activities; whether it has been made generally binding was not verified. Example: a PC 124 manual worker on an ordinary contract gets holiday pay at the § 1 percentage; a manual flexi-job worker in the same company's warehouse gets 7.67% flexi-holiday pay with the flexi-wage. No separate proposition records art. 5 § 3 of the Act of 16 November 2015 yet.","LR5 improvement 2026-12-11: § 2 is now recorded as exceptions (flexi-holiday pay under art. 5 § 3 of the Act of 16 November 2015, citing e4-e7, and hotel occasional workers, e8) instead of being dismissed as 'not relevant to construction', since flexi-jobs are possible in PC 124 from 1 July 2026 for all activities outside that exclusion; the white-collar exception now names the artists' carve-out and seafaring officers; title mentions § 2."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-12-01","evidenceIds":["e9"],"note":"Latest amendment of art. 9 of the annual holidays laws: Act of 16 November 2015, art. 22, from 1 December 2015 (flexi-jobs). An earlier wording of the general rule applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-75efdd4b-0fdb-4355-930b-32f15deacb75

- inputSha256: `d64e75847fcb6118375e010579e4b817694f119024aa9c64402c95b36f810f77`
- dependencyDigests: `{}`
- passages: annual-holidays-laws-1971/p-fbf832bc071a218a617506dc (context), annual-holidays-laws-1971/p-3d97215a073559b56563ca16 (cited), annual-holidays-laws-1971/p-6ee590dbec949f5451d6fd3c (context), annual-holidays-art-18-amendment-act-2026-02-11/p-291e9791249c92294d6d7a17 (context), annual-holidays-art-18-amendment-act-2026-02-11/p-d0e6e0096930af045ef0dd1f (cited), annual-holidays-art-18-amendment-act-2026-02-11/p-0235f0f23670132d46003379 (cited), annual-holidays-art-18-amendment-act-2026-02-11/p-911527d279f57b8f0526d099 (context), annual-holidays-art-18-amendment-act-2026-02-11/p-85792fabfe9e0b05cd28b9e9 (context), annual-holidays-art-18-amendment-act-2026-02-11/p-0e4c9a2b1142a11778d82be8 (cited), annual-holidays-art-18-amendment-act-2026-02-11/p-c88970572d1529d423dabb79 (context), employment-contracts-act-1978/p-93573d772f2e6fac88e0339b (context), employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (cited), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (cited), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (cited), employment-contracts-act-1978/p-d3080e58279770367262458f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-75efdd4b-0fdb-4355-930b-32f15deacb75","kind":"financial","title":"Annual holidays laws art. 18, para. 3: ONEM pays 10% of unemployment benefits for contracts suspended under arts. 49 to 51 of the Employment Contracts Act to finance blue-collar holiday pay for assimilated days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"annual-holidays-laws-1971","passageId":"p-3d97215a073559b56563ca16","quote":"wordt eveneens gespijsd door een bijdrage van de Rijksdienst voor Arbeidsvoorziening, teneinde bij te dragen tot de financiering van het vakantiegeld van de arbeiders voor de gelijkgestelde dagen bedoeld bij artikel 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten."},{"id":"e2","sourceId":"annual-holidays-laws-1971","passageId":"p-3d97215a073559b56563ca16","quote":"Deze bijdrage bedraagt 10 %]3 van het bedrag van de werkloosheidsuitkeringen die door de Rijksdienst voor Arbeidsvoorziening betaald worden aan de werknemers van wie de arbeidsovereenkomst werd geschorst met toepassing van de artikelen 49, 50 of 51 van bovengenoemde wet van 3 juli 1978."},{"id":"e3","sourceId":"annual-holidays-laws-1971","passageId":"p-3d97215a073559b56563ca16","quote":"(3)<W 2026-02-11/05, art. 2, 036; Inwerkingtreding : 01-01-2026>"},{"id":"e4","sourceId":"annual-holidays-art-18-amendment-act-2026-02-11","passageId":"p-d0e6e0096930af045ef0dd1f","quote":"worden de woorden \"Deze bijdrage bedraagt 6 %\" vervangen door de woorden \"Deze bijdrage bedraagt 10 %\"."},{"id":"e5","sourceId":"annual-holidays-art-18-amendment-act-2026-02-11","passageId":"p-0235f0f23670132d46003379","quote":"Deze wet heeft uitwerking met ingang van 1 januari van het vakantiejaar 2026, op basis van de gegevens betreffende het vakantiedienstjaar 2025."},{"id":"e6","sourceId":"annual-holidays-art-18-amendment-act-2026-02-11","passageId":"p-0e4c9a2b1142a11778d82be8","quote":"Publicatie: 26 februari 2026"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"bij gebrek aan werk wegens economische oorzaken, de uitvoering van de overeenkomst geheel wordt geschorst of een regeling van gedeeltelijke arbeid wordt ingevoerd."}],"actor":{"text":"The National Employment Office (Rijksdienst voor Arbeidsvoorziening, RVA/ONEM).","evidenceIds":["e1"]},"action":{"text":"Contributes to the holiday fund to help finance manual workers' holiday pay for assimilated days referred to in art. 51 of the Act of 3 July 1978 on employment contracts.","evidenceIds":["e1"]},"conditions":[{"text":"The base is the unemployment benefits paid to employees whose contract was suspended under arts. 49 (technical disruption in the undertaking), 50 (bad weather making work impossible) or 51 (lack of work for economic reasons) of the Act of 3 July 1978.","evidenceIds":["e2","e7","e8","e9"]}],"timing":[{"text":"The '10 %' replaced the former '6 %' by art. 2 of the Act of 11 February 2026 (Gazette 26 February 2026). Art. 3 gives that Act effect from 1 January of holiday year 2026, on the basis of the data for holiday service year 2025; this matches the Justel annotation 'Inwerkingtreding : 01-01-2026' in the consolidated text.","evidenceIds":["e3","e4","e5","e6"]}],"quantities":[{"text":"10% of the amount of those unemployment benefits from holiday year 2026 (service year 2025 data); 6% before that change.","evidenceIds":["e2","e4","e5"]}],"limitations":["Justel consolidated Dutch text of the coordinated laws of 28 June 1971 as archived (text updated to 26 February 2026) and the Justel text of the amending Act of 11 February 2026 (annual-holidays-art-18-amendment-act-2026-02-11, numac 2026001422). Later amendments after February 2026 and the image of the Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Financing provision between institutions; it imposes no employer action. It signals that temporary-unemployment days (including bad weather, art. 50) are treated as assimilated days for manual workers' holiday pay, but the assimilation rule itself (royal decree of 30 March 1967, art. 16, 14°, and possibly other provisions) was only partly read.","The subjects of arts. 49 to 51 of the Act of 3 July 1978 were read in the archived consolidation (employment-contracts-act-1978, evidence e7-e9); their conditions and formalities are not summarised here.","Follow-up 2026-12-10: the amending Act of 11 February 2026 is now archived and read (arts. 1 to 3): art. 2 replaces '6 %' by '10 %' in art. 18, § 3, second paragraph, and art. 3 gives effect from 1 January of holiday year 2026 on the basis of service year 2025 data. The former limitation that the previous percentage and the amending act were not verified is resolved; the earlier timing claim is confirmed and now cites the Act itself.","LR5 improvement 2026-12-10: the scope of arts. 49 to 51, formerly attributed to Flie's legal-sources notes and omitting art. 49, now rests on the Act of 3 July 1978 itself (art. 49 technical disruption, art. 50 bad weather, art. 51 economic lack of work)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e3","e5"],"note":"Annual holidays laws art. 18, § 3: the 10% rate was set by the Act of 11 February 2026, art. 2, with effect from 1 January of holiday year 2026, on the data of holiday service year 2025. Before that the rate was 6%."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1673d337-3395-40c6-9cfb-76b3098aa811

- inputSha256: `8f5b221e6fdf91f8368d8e7600ffbbc6a3e585fcf0b85d5c51ae1e54a6ec998f`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-b7ee548cc312a08296f8ac7e (context), annual-holidays-royal-decree-1967/p-774c94e04414badb26e18144 (cited), annual-holidays-royal-decree-1967/p-bd9b0845db93614fff882821 (cited), annual-holidays-royal-decree-1967/p-4eb1c4824bccd0468c942afe (context), social-security-principles-act-1981/p-d48fdc9b893a024b32ece90c (context), social-security-principles-act-1981/p-98d4334e48577c8559e3f01d (cited), social-security-principles-act-1981/p-60fb0cad2dc58da9692e1136 (context), holiday-royal-decree-2023-09-28/p-c63f90f97839e0e02b7b7316 (context), holiday-royal-decree-2023-09-28/p-bfcf92a98e2e2a957f464807 (cited), holiday-royal-decree-2023-09-28/p-ccb139501b9d650fe25c7ac1 (context), holiday-royal-decree-2023-02-08/p-a3639e9ff974d419d9b63640 (context), holiday-royal-decree-2023-02-08/p-c7b4c5d1b66217eff4bef0f5 (cited), holiday-royal-decree-2023-02-08/p-543f759d35dca2aaa04ad1dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1673d337-3395-40c6-9cfb-76b3098aa811","kind":"obligation","title":"Royal decree 30 March 1967 art. 46, § 2: holiday certificate the employer gives a white-collar worker who is called up for military service, starts a full career break or time credit, or whose contract ends, and its required contents","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"In de in § 1 bedoelde gevallen overhandigt de werkgever aan de bediende of aan de leerling-bediende voor elk dezer vakantiedienstjaren een attest, met vermelding van :"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"de periode gedurende welke de bediende of de leerling-bediende bij hem in dienst was en eventueel de gelijkgestelde periode;"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"de brutobedragen van het uitgekeerde enkel en dubbel vakantiegeld en, in voorkomend geval de periodes waarop deze bedragen betrekking hebben;"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"in voorkomend geval het aantal vakantiedagen die door de bediende reeds werden opgenomen en het regime waarin hij deze vakantiedagen heeft opgenomen."},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"het aantal overgedragen vakantiedagen krachtens artikel 64, 1°/1;"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"het gedeelte van het vakantiegeld dat overeenkomt met het normale loon van de vakantiedagen is een voorafbetaling voor bij een andere werkgever op te nemen vakantie."},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"dient het attest met betrekking tot de jaarlijkse vakantie slechts afgeleverd bij het einde van het vakantiedienstjaar"},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"de overeengekomen arbeidsduur en, in voorkomend geval zowel de wijziging(en), zoals bedoeld in § 3;"},{"id":"e9","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"de bijdragen betaald door de werkgever op de aangegeven bedragen in toepassing van artikel 23bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;"},{"id":"e10","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"de brutobedragen van het uitbetaald aanvullend vakantiegeld;"},{"id":"e11","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"het aantal dagen aanvullende vakantie reeds opgenomen door de bediende en het arbeidsstelsel waarin deze vakantiedagen werden opgenomen;"},{"id":"e12","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"Het enkel vertrekvakantiegeld betaald aan de bediende moet aangegeven worden zowel door de werkgever die het betaalt alsook door de werkgever die de bediende tewerkstelt op het ogenblik van de opname van alle of een gedeelte van de vakantiedagen gedekt door het vertrekvakantiegeld"},{"id":"e13","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"Wanneer een bediende of de leerling-bediende onder de wapens geroepen wordt of wanneer de beroepsloopbaanonderbreking zoals bepaald bij artikel 100 van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt, of wanneer een periode van tijdskrediet"},{"id":"e14","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"of wanneer zijn contract een einde neemt, betaalt zijn werkgever hem, bij zijn vertrek, 15,34 pct."},{"id":"e15","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen."},{"id":"e16","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken."},{"id":"e17","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag."},{"id":"e18","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"(8)<KB 2023-09-28/06, art. 1, 064; Inwerkingtreding : 01-01-2023>"},{"id":"e19","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bfcf92a98e2e2a957f464807","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."},{"id":"e20","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-c7b4c5d1b66217eff4bef0f5","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."}],"actor":{"text":"The employer of a white-collar worker or white-collar apprentice in the four cases of § 1: the worker is called up for military service, starts a career break under art. 100 of the Act of 22 January 1985, starts a period of time credit under art. 3, § 1, 1°, of collective agreement no. 77bis, or the contract ends. In the career-break and time-credit cases the contract does not have to end.","evidenceIds":["e1","e13","e14"]},"action":{"text":"Hands over a holiday certificate for each holiday service year concerned.","evidenceIds":["e1"]},"conditions":[{"text":"The certificate states: (1°) the period of employment and any assimilated period; (2°) the agreed working time and any changes; (3°) the gross single and double holiday pay paid and, where applicable, the periods they relate to; (4°) the contributions the employer paid on those amounts under art. 23bis of the Act of 29 June 1981; (5°) where applicable, the holiday days already taken and the regime in which they were taken; (6°) the gross supplementary holiday pay paid; (7°) the supplementary holiday days already taken and the working regime in which they were taken; (8°) the number of days carried over under art. 64, 1°/1; and (9°) that the part of the holiday pay equal to normal pay is a prepayment for holiday to be taken with another employer.","evidenceIds":["e2","e8","e3","e9","e4","e10","e11","e5","e6"]},{"text":"Item 9° also sets how the next employer uses the certificate: it pays the days taken on the basis of the certificate with a flat deduction of 90% of the gross daily wage for the month in which they are taken; in December of the holiday year, or at the earliest at the end of the contract, it corrects differences in single holiday pay; and it tells the worker the amount withheld or paid out through the payslip.","evidenceIds":["e15","e16","e17"]},{"text":"Why the certificate matters: under art. 23bis, § 3, of the Act of 29 June 1981 the single departure holiday pay must be declared both by the employer that pays it and by the employer that employs the white-collar worker when the holiday days it covers are taken; the certificate's day counts and amounts let the new employer do so (reading; art. 23bis does not name the certificate).","evidenceIds":["e12","e6"]}],"exceptions":[{"text":"For an agency (interim) white-collar worker, the certificate is delivered only at the end of the holiday service year, or at the end of the last agency assignment if earlier.","evidenceIds":["e7"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Title III concerns white-collar workers (bedienden), e.g. office or site-management staff of a construction company; it does not govern manual construction workers, whose holiday pay comes from the holiday funds.","For Flie, a departing worker's holiday days taken (from approved holiday requests) are an input to this certificate prepared by payroll; Flie itself does not issue it (product inference).","Follow-up 2026-12-10: art. 23bis of the Act of 29 June 1981 (social-security-principles-act-1981, Justel text updated to 1 June 2026) was read; § 3 explains the double declaration of single departure holiday pay that the certificate supports. The certificate's contents still rest on the royal decree of 30 March 1967 as updated to 18 October 2023; a later change was not checked.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from annual-holidays-royal-decree-1967 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the four cases of § 1 are named, the list of contents is complete and quotations run to the end of the phrase."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e18","e19","e20"],"note":"First day of holiday year 2024. Items 8° and 9° of the certificate (art. 46, § 2, of the royal decree of 30 March 1967) were added by the royal decrees of 8 February and 28 September 2023, which have effect from 1 January 2023 but apply for the first time to holiday year 2024 (holiday service year 2023). An earlier wording without these items applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-18ad57c9-a428-46a0-b930-8283186da39b

- inputSha256: `a5512768b0bd9bb2cbd0eae174a10e8adf904df1677bed78e8132d32ca7ca5ae`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-70a7ce9f545d6f1cfdfd9b95 (context), annual-holidays-royal-decree-1967/p-2c9931ca088087dbd3792716 (cited), annual-holidays-royal-decree-1967/p-3c29d8b7ca7f840b0151338a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-18ad57c9-a428-46a0-b930-8283186da39b","kind":"deadline","title":"Royal decree 30 March 1967 art. 23, para. 1: manual worker's holiday pay is paid when the holiday is taken, not before 2 May; employer tells the holiday fund the holiday date at least six weeks before","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2c9931ca088087dbd3792716","quote":"Het vakantiegeld wordt aan de arbeider uitgekeerd op het ogenblik dat hij zijn vakantie neemt en, in geval van splitsing van de vakantie naar aanleiding van zijn hoofdvakantie en, dit ten vroegste op 2 mei van het vakantiejaar."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2c9931ca088087dbd3792716","quote":"De werkgever moet de datum van de vakantie, of eventueel van de hoofdvakantie, ten minste zes weken voor het met vakantie gaan mededelen aan het vakantiefonds."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2c9931ca088087dbd3792716","quote":"wordt het vakantiegeld aan de werknemer via overschrijving uitbetaald."},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2c9931ca088087dbd3792716","quote":"In afwijking van het eerste lid kan op aanvraag van de werknemer, ingediend met een gewone brief, de betaling ook gebeuren per circulaire cheque of door middel van elk ander internationaal betaalmiddel."},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2c9931ca088087dbd3792716","quote":"De eventuele uitgiftekosten zijn ten laste van de werknemer."},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2c9931ca088087dbd3792716","quote":"(1)<KB 2011-02-03/18, art. 1, 046; Inwerkingtreding : 01-01-2011>"}],"actor":{"text":"The holiday fund (payment) and the employer of a manual worker (notice).","evidenceIds":["e1","e2"]},"action":{"text":"Holiday pay is paid to the manual worker when the holiday (or the main holiday, if split) is taken, by bank transfer unless the worker has asked for another means of payment (see the exceptions); the employer notifies the holiday fund of the holiday or main holiday date.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"At the worker's request, made by ordinary letter, holiday pay can also be paid by circular cheque or any other international means of payment; any issuing costs are borne by the worker (art. 23, § 3).","evidenceIds":["e4","e5"]}],"timing":[{"text":"Payment at the earliest on 2 May of the holiday year.","evidenceIds":["e1"]},{"text":"Employer's notice at least six weeks before the worker goes on holiday.","evidenceIds":["e2"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Whether the six-week employer notice is still applied in practice by the construction holiday fund (which may pay on a fixed date) was not verified; special holiday funds may have their own rules ('Onverminderd de bijzondere regelen' in para. 3). Para. 2 (diamond industry) and para. 4 (payment order wording) are irrelevant to construction. For Flie, approved collective or main holiday dates could inform this notice, but Flie should not send anything to a fund (product inference)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e6"],"note":"Start of the latest wording quoted from art. 23 of the royal decree of 30 March 1967: footnote (1), royal decree of 3 February 2011, in force 1 January 2011. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4490edba-5311-43c4-850e-102a492b2f1f

- inputSha256: `a847a569683d672c4d76c692500a3eb629ee5c6c3c33901c6d43c038692a7ae0`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-2a9119a5c0a42fc353d6778f (context), annual-holidays-royal-decree-1967/p-84b213d8ea46f93aac0dadcf (cited), annual-holidays-royal-decree-1967/p-86ae03a30f4919ad89c83615 (context), social-documents-royal-decree-5-1978-justel-2026-12-09/p-5def618912b75c0227d1a451 (context), social-documents-royal-decree-5-1978-justel-2026-12-09/p-72b916c29144fce8866a0fd1 (cited), social-documents-royal-decree-5-1978-justel-2026-12-09/p-17b6e326d25be2b03f625f9d (context), social-documents-royal-decree-1980-justel-2026-12-09/p-5b0c28523eb570fd9637a451 (context), social-documents-royal-decree-1980-justel-2026-12-09/p-df747e3f5b484d582ef896da (cited), social-documents-royal-decree-1980-justel-2026-12-09/p-a12d2c38de2088a7bc91a091 (context), social-documents-royal-decree-1980-justel-2026-12-09/p-3a0542255d9c3f88498beefe (cited), social-documents-royal-decree-1980-justel-2026-12-09/p-ea8259e6e30475c7a8f416f4 (context), social-documents-royal-decree-1980-justel-2026-12-09/p-9020382b12299dc8f6b69df4 (context), social-documents-royal-decree-1980-justel-2026-12-09/p-16f6336fd88748af33b6cab1 (cited), social-documents-royal-decree-1980-justel-2026-12-09/p-d8f272d4fbaa418ee716ab8f (context), social-documents-royal-decree-1980-justel-2026-12-09/p-11a0feade35936e78276a286 (context), social-documents-royal-decree-1980-justel-2026-12-09/p-0ed3daca79922aabd35902f5 (cited), social-documents-royal-decree-1980-justel-2026-12-09/p-ccd1199fe2f280bf692e7f69 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4490edba-5311-43c4-850e-102a492b2f1f","kind":"obligation","title":"Royal decree 30 March 1967 art. 71: social inspectors supervise the annual holidays rules; heads of undertakings must produce holiday documents on request and on site","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-84b213d8ea46f93aac0dadcf","quote":"worden de sociale inspecteurs [1 van de Administratie Toezicht op de Sociale wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]1 belast met het toezicht over de toepassing van de geordende wetten betreffende de jaarlijkse vakantie"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-84b213d8ea46f93aac0dadcf","quote":"De ondernemingshoofden zijn verplicht op hun verzoek en ter plaatse, alle documenten inzake jaarlijkse vakantie voor te leggen waarvan het bijhouden wordt opgelegd door de wetgeving en reglementering inzake de vereenvoudiging van documenten waarvan het bijhouden wordt opgelegd door de sociale wetgeving."},{"id":"e3","sourceId":"social-documents-royal-decree-5-1978-justel-2026-12-09","passageId":"p-72b916c29144fce8866a0fd1","quote":"De sociale documenten waarvan het bijhouden door dit besluit is opgelegd, zijn de volgende:"},{"id":"e4","sourceId":"social-documents-royal-decree-5-1978-justel-2026-12-09","passageId":"p-72b916c29144fce8866a0fd1","quote":"2. de individuele rekening"},{"id":"e5","sourceId":"social-documents-royal-decree-1980-justel-2026-12-09","passageId":"p-df747e3f5b484d582ef896da","quote":"het nummer van inschrijving bij de Rijksdienst voor jaarlijkse vakantie of bij een bijzonder vakantiefonds en de benaming ervan;"},{"id":"e6","sourceId":"social-documents-royal-decree-1980-justel-2026-12-09","passageId":"p-3a0542255d9c3f88498beefe","quote":"het aantal dagen van gewone activiteit waarop de werknemer geen arbeid heeft verricht en die als arbeidsdagen beschouwd of met arbeidsdagen gelijkgesteld worden voor de aangifte aan een instelling belast met de inning van de bijdragen voor sociale zekerheid, en de reden van de inactiviteit;"},{"id":"e7","sourceId":"social-documents-royal-decree-1980-justel-2026-12-09","passageId":"p-3a0542255d9c3f88498beefe","quote":"zoals kort verzuim, feestdagen, gewaarborgd week- en maandloon, jaarlijkse vakantie,"},{"id":"e8","sourceId":"social-documents-royal-decree-1980-justel-2026-12-09","passageId":"p-16f6336fd88748af33b6cab1","quote":"De werkgever bewaart gedurende vijf jaar"},{"id":"e9","sourceId":"social-documents-royal-decree-1980-justel-2026-12-09","passageId":"p-16f6336fd88748af33b6cab1","quote":"de individuele rekeningen en de bijlagen ervan"},{"id":"e10","sourceId":"social-documents-royal-decree-1980-justel-2026-12-09","passageId":"p-0ed3daca79922aabd35902f5","quote":"1° artikel 16, § 1, indien zij vermeld zijn in de afrekening bedoeld in artikel 15 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;"},{"id":"e11","sourceId":"social-documents-royal-decree-1980-justel-2026-12-09","passageId":"p-0ed3daca79922aabd35902f5","quote":"3° artikel 16, § 1, 2°, 3°, 4° en 5°, d, op voorwaarde dat hij, per werknemer, een tabel bijhoudt waarin hij elke dag het aantal arbeidsuren vermeldt of de reden van afwezigheid van de werknemer;"},{"id":"e12","sourceId":"social-documents-royal-decree-1980-justel-2026-12-09","passageId":"p-0ed3daca79922aabd35902f5","quote":"bijhoudt en bewaart samen met de individuele rekeningen, overeenkomstig de bepalingen van toepassing op het bijhouden en bewaren van de individuele rekeningen en dat afschrift of dat document ter beschikking houdt van de ambtenaren en beambten belast met het toezicht op de uitvoering van dit besluit."},{"id":"e13","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-84b213d8ea46f93aac0dadcf","quote":"(1)<KB 2017-06-22/02, art. 8, 055; Inwerkingtreding : 01-07-2017>"}],"actor":{"text":"Heads of undertakings (employers); social inspectors of the FPS Employment supervision service.","evidenceIds":["e1","e2"]},"action":{"text":"Must produce, at the inspectors' request and on site, all annual-holiday documents whose keeping is required by social-documents legislation.","evidenceIds":["e2"]},"conditions":[{"text":"Under the current social-documents rules the documents to keep are the personnel registers and the individual account (art. 4, § 1, of royal decree no. 5 of 23 October 1978). The individual account of the royal decree of 8 August 1980 holds the holiday-related entries: the employer's registration number with the National Annual Holiday Office or a special holiday fund (art. 14, 3°), per pay period the days not worked that count as or are assimilated to working days with the reason (art. 16, § 1, 3°), and wage components owed for annual holidays (art. 16, § 1, 5°, f). No separate 'holiday document' is named in the archived texts.","evidenceIds":["e3","e4","e5","e6","e7"]},{"text":"The employer may leave the art. 16, § 1, data out of the individual account if they are stated on the pay slip (art. 19, § 1, 1°), and the days not worked with their reason also if it keeps a table per worker showing for each day the hours worked or the reason for absence (art. 19, § 1, 3°). It must then keep a copy of the pay slip, or the table, together with the individual accounts under the same rules and hold it available to the inspectors (art. 19, § 2), so the holiday entries may be in those documents instead of in the account itself.","evidenceIds":["e10","e11","e12"]},{"text":"The employer keeps the individual accounts and their annexes for five years (art. 25 of the royal decree of 8 August 1980).","evidenceIds":["e8","e9"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Which holiday documents must be kept is read from royal decree no. 5 (art. 4) and the royal decree of 8 August 1980 (arts. 14, 16, 19 and 25), Justel texts as retrieved on 9 December 2026; the earlier copies are identical. Reading art. 71's 'documents inzake jaarlijkse vakantie' as the holiday entries of the individual account, or of the documents that replace them under art. 19, is an interpretation; holiday-fund documents for construction blue-collar workers and penal sanctions were not checked. Flie's export of approved holiday and absence records could help an employer answer such a request, but Flie is not itself the legally required document (product inference).","Follow-up 2026-12-10: the conditions now cite the current social-documents rules (Justel rechecks of 9 December 2026 of royal decree no. 5 and the royal decree of 8 August 1980), which settle the earlier 'not read here' point on which documents hold holiday data and for how long they are kept."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-07-01","evidenceIds":["e13"],"note":"Royal decree of 30 March 1967 on annual holidays, art. 71: its latest amendment marker (royal decree of 22 June 2017, art. 8) is in force from 1 July 2017. The duty to produce documents is older; an earlier wording applied before that date. A change of 8 August 2019 to art. 25 of the royal decree of 8 August 1980 only concerns mobility agreements and is not relied on."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-51c5407f-502c-4548-b249-c351142e7a03

- inputSha256: `221b41364b9192f86f5e333a8d2f97683903288a0186f7d48b059507845e80ae`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-0fb7dea9cf960da2579317a2 (context), annual-holidays-royal-decree-1967/p-1a6b6819cf7134e8e15dd991 (cited), annual-holidays-royal-decree-1967/p-58dd5f4cd45ca801a01a3195 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-51c5407f-502c-4548-b249-c351142e7a03","kind":"prohibition","title":"Royal decree 30 March 1967 art. 64, 6°: holiday may not be taken in half days, except listed cases including three days of the fourth week split into half days at the worker's request","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"mag de vakantie niet bij halve dagen genomen worden behoudens wat betreft :"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"de halve dagen vakantie die met een halve dag gewone inactiviteit aangevuld worden"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"de halve dagen aanvullende vakantie die worden aangevuld ofwel met een halve dag gewone inactiviteit, ofwel met een halve dag gewone vakantie;"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"de verdeling in halve dagen van drie dagen van de vierde vakantieweek, op aanvraag van de werknemer. De werkgever mag zich echter tegen deze verdeling verzetten, indien dit van aard is om het werk in de onderneming te storen)."},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"(1)<KB 2013-08-30/31, art. 9, 051; Inwerkingtreding : 01-01-2013>"}],"actor":{"text":"Employers and workers granting or taking holiday.","evidenceIds":["e1"]},"action":{"text":"Holiday may not be taken in half days.","evidenceIds":["e1"]},"exceptions":[{"text":"Half days completed by a half day of usual inactivity (or of supplementary holiday); half days of supplementary holiday completed by usual inactivity or ordinary holiday.","evidenceIds":["e2","e3"]},{"text":"At the worker's request, three days of the fourth holiday week may be split into half days, unless the employer objects because it would disturb work.","evidenceIds":["e4"]}],"quantities":[{"text":"Up to three days of the fourth week (six half days).","evidenceIds":["e4"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Without prejudice to the one-week and summer-block guarantees of 3° and 4°. For Flie's holiday requests, half-day requests could carry an office warning, not a block (product inference; turning a legal rule into a block needs owner approval). Whether sector agreements (PC 124) allow other splits was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-01-01","evidenceIds":["e5"],"note":"Start of the latest wording quoted from art. 64, 6° of the royal decree of 30 March 1967: footnote (1), royal decree of 30 August 2013, in force 1 January 2013. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-60f82e7a-466e-4130-808b-d53e7b2c1840

- inputSha256: `ea0fc527cac9998cf9fd3c6b932273f523a82c122bc32aa93f9c86fcba645a2e`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-43f4dc9d875626f8c4b75e87 (context), annual-holidays-royal-decree-1967/p-1e9a709e494e9fef14afc885 (cited), annual-holidays-royal-decree-1967/p-4001b1c613d01c71646293f3 (context), annual-holidays-royal-decree-1967/p-eba856fa8160e154d0de8ee3 (cited), annual-holidays-royal-decree-1967/p-7744cbff5037a04a46fdcf6a (context), programme-act-2006-12-27/p-ae015b05e67ae1587cd732cb (context), programme-act-2006-12-27/p-25bc857620e632a8490f3651 (cited), programme-act-2006-12-27/p-e288770ea066c995a51ac26e (cited), programme-act-2006-12-27/p-d9384db6978a1ffaa695e515 (context), annual-holidays-royal-decree-1967/p-713efade2b2108166422b111 (context), annual-holidays-royal-decree-1967/p-4be42df2de7fbf5dae671720 (cited), annual-holidays-royal-decree-1967/p-b91f1a86835650338c6caeba (context), programme-act-2006-12-27/p-685753d800d434167cdc1872 (context), programme-act-2006-12-27/p-d9fdfc4e1925d1945ef5e028 (cited), programme-act-2006-12-27/p-2a2d0363ae77470bf744394d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-60f82e7a-466e-4130-808b-d53e7b2c1840","kind":"obligation","title":"Royal decree of 30 March 1967 arts. 41, 17° and 42 (inserted by Programme Act (I) 2006 arts. 177-178): holiday days already covered by single departure holiday pay count as days of normal actual work for the next year's holiday pay (from 1 January 2007)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1e9a709e494e9fef14afc885","quote":"de vakantiedagen die reeds gedekt worden door het enkel vertrekvakantiegeld met toepassing van artikel 46 op het ogenblik dat die vakantiedagen opgenomen worden."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-eba856fa8160e154d0de8ee3","quote":"In afwijking van het vorige lid, worden de in artikel 41, 17"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-eba856fa8160e154d0de8ee3","quote":"bedoelde dagen van arbeidsonderbreking als dagen van normale werkelijke arbeid behandeld voor de berekening van het bedrag van het vakantiegeld."},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-25bc857620e632a8490f3651","quote":"Artikel 41 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers"},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-e288770ea066c995a51ac26e","quote":"Artikel 42 van hetzelfde besluit, vervangen bij het koninklijk besluit van 10 juni 2001, bekrachtigd bij de wet van 23 februari 2003, wordt aangevuld met het volgende lid"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-eba856fa8160e154d0de8ee3","quote":"Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft"},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1e9a709e494e9fef14afc885","quote":"Voor de berekening van het bedrag van het vakantiegeld worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen arbeidsonderbreking ingevolge"},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-4be42df2de7fbf5dae671720","quote":"De werkgever betaalt aan de bediende (en aan de leerling-bediende) die vakantie neemt :"},{"id":"e9","sourceId":"programme-act-2006-12-27","passageId":"p-d9fdfc4e1925d1945ef5e028","quote":"Dit hoofdstuk treedt in werking op 1 januari 2007 voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft."}],"actor":{"text":"The employer calculating the holiday pay of a white-collar worker who, at a new employer, takes holiday days already covered by single departure holiday pay from the former employer.","evidenceIds":["e1","e7","e8"]},"action":{"text":"Counts those holiday days as days of normal actual work, not merely as assimilated days, when calculating the amount of holiday pay.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Inserted by arts. 177 and 178 of the Programme Act (I) 2006; in force 1 January 2007 for departure holiday pay paid after 31 December 2006.","evidenceIds":["e4","e5","e6"]}],"limitations":["Research package rq-961af47ce79863919bdd4fd6384f98d6. Real articles: Programme Act arts. 177 and 178, amending arts. 41 and 42 of the royal decree of 30 March 1967; the current decree text (consolidated to 18 October 2023) shows item 17° and the second paragraph of art. 42 unchanged.","Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. It is legislation (an Act), so no generally-binding royal decree is involved. The royal decree of 30 March 1967 is a regulation implementing the coordinated Annual Holidays Acts.","Existing proposition lk-9a89874f covers art. 41 items 19°-23° and art. 42 first paragraph; it does not cover item 17°.","Arts. 38, 41 and 42 stand in title III of the royal decree of 30 March 1967 (white-collar workers and white-collar apprentices), where the employer pays the holiday pay; the holiday funds pay manual workers (title II).","For Flie: an absence calendar or payroll export should keep holiday days covered by departure holiday pay distinguishable from ordinary paid holiday, so the payroll provider can treat them as worked days. Flie does not calculate holiday pay.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-01-01","evidenceIds":["e6","e9"],"note":"Arts. 41, 17°, and 42 of the royal decree of 30 March 1967 have this wording from the Programme Act (I) of 27 December 2006 (arts. 177 and 178), in force 1 January 2007 for departure holiday pay paid after 31 December 2006 (art. 187)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-abe0e395-7735-4f33-80c0-8308ea63866e

- inputSha256: `8d9a3b207034a8e3fdeec401f4a73fcb829f35faae6b53cd5eeb19ef8192b2f7`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-e7f62625578fea8ae7a1b4e5 (context), annual-holidays-royal-decree-1967/p-b563d7be23efc5f483a5a830 (cited), annual-holidays-royal-decree-1967/p-e72a9447833bca47e7aa0279 (context), annual-holidays-royal-decree-1967/p-b3b345445c098451124d5f48 (context), annual-holidays-royal-decree-1967/p-b1c7894082b53cdb63c9edbd (cited), annual-holidays-royal-decree-1967/p-1667f3c115106c9eb61dc4d0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-abe0e395-7735-4f33-80c0-8308ea63866e","kind":"threshold","title":"Royal decree 30 March 1967 art. 19: conditions for a manual worker to obtain assimilation (contract on the day before the period; no unpaid leave during the whole part of the quarter before the period, or during the whole preceding quarter if the period starts in the first month of a quarter)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"Om gelijkstelling te bekomen moet de arbeider aan de volgende voorwaarden voldoen :"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"verbonden zijn door een arbeids- of leerovereenkomst op de dag waarop geacht wordt normale werkelijke arbeid te verrichten die de eerste dag der gelijkstelbare periode voorafgaat."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"De arbeiders worden geacht aan deze voorwaarde te voldoen, zo zij op de bij deze bepaling vastgestelde dag een vergoeding voor bestaanszekerheid"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"niet in verlof zonder wedde geweest zijn gedurende het volledig gedeelte van het kwartaal voorafgaand aan de gelijk te stellen periode"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"De in § 1 bepaalde voorwaarden zijn niet vereist voor de in artikel 16, 1°, bedoelde werknemer, wanneer een nieuwe volledige tijdelijke ongeschiktheid zich voordoet na een periode van gedeeltelijke tijdelijke ongeschiktheid tijdens welke de werknemer geen arbeid heeft kunnen verrichten."},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b1c7894082b53cdb63c9edbd","quote":"1° een arbeidsongeval of beroepsziekte, aanleiding gevend tot schadeloosstelling;"},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"en indien deze gelijk te stellen periode aanvangt in de loop van de eerste maand, niet in verlof zonder wedde geweest zijn gedurende het volledige kwartaal voorafgaand aan de gelijk te stellen periode."},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"<KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003>"}],"actor":{"text":"A manual worker seeking assimilation of interruption days.","evidenceIds":["e1"]},"action":{"text":"Must meet the listed conditions to obtain assimilation.","evidenceIds":["e1"]},"conditions":[{"text":"Bound by an employment or apprenticeship contract on the day of presumed normal work preceding the first day of the assimilable period (also met if receiving a subsistence-security allowance that day).","evidenceIds":["e2","e3"]},{"text":"Not on unpaid leave during the whole part of the quarter preceding the period to be assimilated (or, if the period starts in the first month of the quarter, not on unpaid leave during the whole preceding quarter).","evidenceIds":["e4","e7"]}],"exceptions":[{"text":"The conditions do not apply to a worker referred to in art. 16, 1° (accident at work or occupational disease giving rise to compensation) when a new full temporary incapacity follows a period of partial temporary incapacity during which the worker could not work.","evidenceIds":["e5","e6"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","The subsistence-security allowance mentioned is relevant to construction (sector fund allowances), but the fund was not identified here. Military-duty variant (30-day rule) not summarised.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from annual-holidays-royal-decree-1967 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the exception now covers occupational disease as well as accidents at work, with the text of art. 16, 1°."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e8"],"note":"Start of the latest wording quoted from art. 19 of the royal decree of 30 March 1967: royal decree of 10 June 2001, in force 1 January 2003. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d903f986-3746-4669-bc38-cacc8d055bae

- inputSha256: `6521f7bd03bbb278188e8961c47e0ddd43e389d9da4034c72c500dfd8d7de8ea`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-13448e5963882ccc56dcd0a6 (context), annual-holidays-royal-decree-1967/p-cf326c25c4ce9f8c0c8da0e1 (cited), annual-holidays-royal-decree-1967/p-9b5b3a3f2ffee5294af38ca8 (context), annual-holidays-royal-decree-1967/p-b7ee548cc312a08296f8ac7e (context), annual-holidays-royal-decree-1967/p-774c94e04414badb26e18144 (cited), annual-holidays-royal-decree-1967/p-bd9b0845db93614fff882821 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d903f986-3746-4669-bc38-cacc8d055bae","kind":"threshold","title":"Royal decree 30 March 1967 art. 3bis: conditions for supplementary (European) holiday on starting or resuming activity","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-cf326c25c4ce9f8c0c8da0e1","quote":"genieten van aanvullende vakantie, op voorwaarde :"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-cf326c25c4ce9f8c0c8da0e1","quote":"dat een activiteit in dienst van een of meerdere werkgevers wordt aangevat of hervat."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-cf326c25c4ce9f8c0c8da0e1","quote":"dat ze werkelijke arbeidsprestaties hebben verricht of een met arbeid gelijkgestelde onderbreking hebben gehad tijdens ten minste drie maanden al dan niet doorlopend gedurende eenzelfde kalenderjaar, bij een of meerdere werkgevers. Deze periode wordt \" aanloopperiode \" genoemd;"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-cf326c25c4ce9f8c0c8da0e1","quote":"dat de vakantiedagen bedoeld in artikel 3 zijn opgebruikt."},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-cf326c25c4ce9f8c0c8da0e1","quote":"De aanvatting van een activiteit loopt tot het einde van het jaar dat volgt op het jaar tijdens hetwelk deze aanvatting heeft plaatsgevonden."},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-cf326c25c4ce9f8c0c8da0e1","quote":"de deeltijdse werknemer die overschakelt naar een voltijds arbeidsstelsel tijdens het vakantiejaar;"},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-cf326c25c4ce9f8c0c8da0e1","quote":"zijn arbeidsstelsel verhoogt met ten minste 20 % van een voltijds arbeidsstelsel"},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-cf326c25c4ce9f8c0c8da0e1","quote":"de situatie van een werknemer die voor het eerst wordt tewerkgesteld bij een of meerdere werkgevers in het algemeen werknemersstelsel, en dat tot wanneer de werknemer 4 weken vakantie heeft kunnen genieten, in verhouding tot zijn arbeidsstelsel op het tijdstip waarop hij zijn vakantiedagen opneemt."},{"id":"e9","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-cf326c25c4ce9f8c0c8da0e1","quote":"De hervatting van een activiteit loopt tot het einde van het jaar dat volgt op het jaar tijdens hetwelk deze hervatting heeft plaatsgevonden."},{"id":"e10","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-cf326c25c4ce9f8c0c8da0e1","quote":"Wordt beschouwd als een werknemer die een activiteit hervat in de zin van de eerste paragraaf,"},{"id":"e11","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-cf326c25c4ce9f8c0c8da0e1","quote":"in de gevallen, voorzien in artikel 46"},{"id":"e12","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"of wanneer zijn contract een einde neemt, betaalt zijn werkgever hem, bij zijn vertrek"},{"id":"e13","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-cf326c25c4ce9f8c0c8da0e1","quote":"(2)<KB 2013-08-30/27, art. 1, 049; Inwerkingtreding : 01-01-2013>"},{"id":"e14","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-cf326c25c4ce9f8c0c8da0e1","quote":"(3)<KB 2013-08-30/27, art. 2, 049; Inwerkingtreding : 01-01-2013>"}],"actor":{"text":"Employees referred to in art. 17bis of the coordinated laws (starting or resuming an activity).","evidenceIds":["e1"]},"action":{"text":"Are entitled to supplementary holiday if conditions 1 (start or resumption of activity, which a part-time worker may also meet through the para. 2 deeming rule in condition 4), 2 (run-up period) and 3 (art. 3 days used up) are all met. Condition 4 is not a further cumulative requirement but an alternative way of meeting condition 1.","evidenceIds":["e1","e10"]},"conditions":[{"text":"Condition 1 (para. 1, 1°): an activity with one or more employers is started or resumed. 'Starting an activity' means the situation of a worker employed for the first time with one or more employers in the general employee scheme, and only until the worker has been able to enjoy four weeks of holiday in proportion to the work regime at the time the days are taken. 'Resuming an activity' means any activity of a worker who, before resuming, was in one of the listed situations (such as unemployment, sickness not assimilated, certain suspensions and parental leave). The listed situations include 'the cases provided for in article 46, § 1', which covers a white-collar worker (or white-collar apprentice) called up for military service, starting a career break or full-time time credit, or whose contract ends. On the literal text, therefore, a white-collar worker whose previous contract ended and who takes up work with a new employer may be resuming an activity; for manual workers art. 46 does not apply, so a manual worker already employed before in the general scheme who only changes employer and was in none of the other listed situations appears to be neither starting nor resuming (inference from the definitions). Official guidance on employer changes was not checked and the point is left open. Condition 4 is an alternative way of meeting this condition.","evidenceIds":["e2","e8","e11","e12"]},{"text":"At least three months, continuous or not, of actual work or assimilated interruption in the same calendar year (the 'run-up period').","evidenceIds":["e3"]},{"text":"The ordinary holiday days under art. 3 have been used up.","evidenceIds":["e4"]},{"text":"Alternative to condition 1 (para. 2, deeming rule, not a further cumulative condition): during the holiday year, a part-time worker who switches to full time (para. 2, a), or who raises the work regime by at least 20% of a full-time regime compared with the average regime(s) of the holiday service year (para. 2, b), is treated as a worker resuming activity within the meaning of para. 1, 1°. Conditions 2 and 3 still apply. The sentence that follows in item b) says the rule gives access for workers whose holiday length, calculated on the service-year regime, falls at least four days short of four weeks.","evidenceIds":["e10","e6","e7"]}],"timing":[{"text":"A start of activity runs until the end of the year following the year in which it took place, and the start lasts only until the worker has been able to enjoy four weeks of holiday in proportion to the work regime. A resumption of activity runs until the end of the year following the year in which the resumption took place.","evidenceIds":["e5","e8","e9"]}],"quantities":[{"text":"Run-up period of at least three months; regime increase of at least 20% of full time.","evidenceIds":["e3","e7"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Relevant for new construction hires (e.g. young workers or those coming from unemployment) whose ordinary holiday balance is low. The duration and pay of supplementary holiday (arts. 37quinquies to 37duodecies, same archived text) were read on 9 December 2026 (see the follow-up below). Flie's absence types would need a distinct 'supplementary holiday' category for payroll mapping; product inference only.","Second-reader check 2026-12-08: part-time condition reworded. The 20% increase is measured against the average regime of the holiday service year (omitted before), and the four-day shortfall sentence stands inside item b) of para. 2; whether it also limits item a) is not clear from the text and is left open.","Follow-up 2026-12-09: arts. 37quinquies to 37duodecies of the royal decree of 30 March 1967 are in the archived `annual-holidays-royal-decree-1967` (also covered by lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92 and lk-fa5c9cd3-bb9d-4bdb-b6ef-4ad087f11d54) and were read now. Supplementary holiday pay is 7.69% of the wages of the period giving the right (art. 37quinquies), paid at the latest in the quarter after the quarter in which the right was used (art. 37septies), granted on a form the worker hands to the National Annual Holidays Office or a special holiday fund (art. 37octies), and deducted from the next year's holiday pay up to 50% of the art. 14 amount (art. 37nonies); the duration is that of art. 35 minus the art. 3 holiday days (art. 37undecies). For manual workers the claim thus goes through the Office or a holiday fund; the articles do not name the payer expressly. Consistent with the claims, which concern art. 3bis; claims unchanged.","LR5 improvement 2026-12-11: added the archived definition of 'starting an activity' (first employment in the general employee scheme, until four weeks of holiday could be enjoyed; e8) to condition 1 and timing; recast condition 4 (para. 2) as a deeming rule that is an alternative way to meet condition 1, not a fourth cumulative condition, and changed the action accordingly (e10); cited the resumption-duration sentence verbatim (e9). No evidence removed.","LR5 improvement 2026-12-11 (second pass): condition 1 no longer says that a worker who only changes employer is neither starting nor resuming. Art. 3bis, para. 1, 1° lists 'the cases provided for in article 46, § 1' among the prior situations, and art. 46, § 1 includes the end of a white-collar worker's contract (e11, e12); the employer-change inference is now limited to manual workers and marked as an inference, and official guidance on employer changes is recorded as not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-01-01","evidenceIds":["e13","e14"],"note":"Start of the latest wording quoted from art. 3bis of the royal decree of 30 March 1967: footnotes (2) and (3), royal decree of 30 August 2013, in force 1 January 2013. Supplementary holiday itself is older (1 April 2012)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c53a394b-c673-48db-abbd-352eef4d81d3

- inputSha256: `a008bc8654b247cd5e267b5651728960baf6675f158c3c824a14c7f1ee32948f`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2023-12-15/p-223ef70bab11ccc32e565a7d (context), cao-deposit-notice-2023-12-15/p-d028f9ec1a4b05b54823d619 (cited), cao-deposit-notice-2023-12-15/p-10de4f8baeabfc96ab093ef3 (context), pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26/p-7016f27d2a72432fc33ec5b7 (context), pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26/p-f1ae2f069529a56d436275b4 (cited), pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26/p-cccd41c7071e51b3dc6ffae4 (context), pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26/p-636bcc417893d212870a7c6e (context), pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26/p-facccf0d5e534693f7175814 (cited), pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26/p-c7ef5e9eae94f2b1517792fd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-basic-safety-cao-binding-2024-02-21/p-cbf01bad75754215a5b5da84 (context), pc124-basic-safety-cao-binding-2024-02-21/p-f0e70de9983ded90a29997a0 (cited), pc124-basic-safety-cao-binding-2024-02-21/p-e8e6fbefd4eaab90e1499abd (context), pc124-basic-safety-cao-binding-2024-02-21/p-d44663b779870467cbc263ea (cited), pc124-basic-safety-cao-binding-2024-02-21/p-dad394501340f0f18b9483f7 (context), pc124-basic-safety-cao-binding-2024-02-21/p-bc4991cfb8ef381c0eb2008e (cited), pc124-basic-safety-cao-binding-2024-02-21/p-6fe461a171376d6f6283c0a6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c53a394b-c673-48db-abbd-352eef4d81d3","kind":"reference","title":"PC 124 deposit notice (2023) identifies agreements 183495 (promotion allowance) and 183496 (basic safety training)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-d028f9ec1a4b05b54823d619","quote":"PARITAIR COMITE VOOR HET BOUWBEDRIJF\nCollectieve arbeidsovereenkomst gesloten op 14/09/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.\n- onderwerp : Toekenning van een promotievergoeding voor het bouwbedrijf\n- uitvoering van overeenkomst nummer 072150 van 03/06/2004\n- vervanging van overeenkomst nummer 155203 van 30/09/2019\n- geldigheidsduur : m.i.v. 01/01/2023, voor onbepaalde duur\n- registratienummer : 183495/CO/1240000."},{"id":"e2","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-d028f9ec1a4b05b54823d619","quote":"- onderwerp : Basisveiligheidsopleidingen\n- wijziging van overeenkomst nummer 174204 van 12/05/2022\n- geldigheidsduur : m.i.v. 15/04/2023, voor onbepaalde duur\n- registratienummer : 183496/CO/1240000."},{"id":"e3","sourceId":"pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26","passageId":"p-f1ae2f069529a56d436275b4","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 14 september 2023, du 14 septembre 2023, reprise en annexe, conclue au sein de la\ngesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’octroi d’une\ntoekenning van een promotievergoeding voor het bouwbedrijf. indemnité de promotion à la construction."},{"id":"e4","sourceId":"pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26","passageId":"p-f1ae2f069529a56d436275b4","quote":"BELGISCH STAATSBLAD — 02.05.2024 — MONITEUR BELGE"},{"id":"e5","sourceId":"pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26","passageId":"p-facccf0d5e534693f7175814","quote":"Ze treedt in werking op 1 januari 2023."},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e7","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-f0e70de9983ded90a29997a0","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 september 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen."},{"id":"e8","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-d44663b779870467cbc263ea","quote":"Publicatie van 6 maart 2024"},{"id":"e9","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-bc4991cfb8ef381c0eb2008e","quote":"Zij treedt in werking op 15 april 2023."}],"actor":{"text":"PC 124 joint committee for the construction industry, as identified by the deposit notice.","evidenceIds":["e1","e2"]},"action":{"text":"The notice identifies two agreements of 14 September 2023: 183495 granting a promotion allowance for the construction industry (implementing 072150, replacing 155203) and 183496 amending agreement 174204 of 12 May 2022 on basic safety training.","evidenceIds":["e1","e2"]},"timing":[{"text":"183495: indefinite validity from 1 January 2023. 183496: indefinite validity from 15 April 2023. Both concluded 14/09/2023, deposited 18/10/2023, registered 31/10/2023.","evidenceIds":["e1","e2"]},{"text":"Agreement 183495 is generally binding from 2 May 2023: the royal decree of 26 March 2024 (Official Gazette of 2 May 2024) declares the agreement generally binding, and under art. 32 of the Act of 5 December 1968 such a decree takes effect from the date the agreement enters into force (1 January 2023), but at most one year before its publication.","evidenceIds":["e3","e4","e5","e6"]},{"text":"Agreement 183496 is generally binding from 15 April 2023: the royal decree of 21 February 2024 (Official Gazette of 6 March 2024) declares the agreement generally binding, and under art. 32 of the Act of 5 December 1968 such a decree takes effect from the date the agreement enters into force (15 April 2023), at most one year before its publication.","evidenceIds":["e7","e8","e9","e6"]}],"limitations":["Research package rq-9a4d8e79db252956a8b302383079fe47; Belgian Official Gazette notice of 15 December 2023 (NUMAC 2023205951, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","The validity dates in the notice are a summary; both agreement texts are archived, annexed to the royal decrees that make them generally binding (pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26 and pc124-basic-safety-cao-binding-2024-02-21). The promotion allowance is a contribution by Constructiv, not by the employer, to the repayment of a mortgage, green or energy loan that a worker of the sector took out for the main residence (183495, art. 2, p-de4ebca0ce588c79459eff09). The deposit notice itself states neither this nor the royal decrees, which came later. Later amendments are unverified, except agreement 199090 mentioned below. Under art. 26 of the 1968 Act (p-a697d61c3b1144682431b98f) the clauses of a joint-committee agreement on individual employment relations also bind the other employers and workers in its scope, 15 days after the notice, unless the individual contract contains a contrary written clause; for these agreements that matters only apart from the general binding force.","The 2026 notice (cao-deposit-notice-2026-04-23) lists a further amendment of 174204 (agreement 199090, from 1 April 2026), made generally binding by royal decree of 3 September 2026 (Official Gazette of 28 September 2026, pc124-safety-cao-binding-2026-09-03); it adds a compulsory refresher of the basic safety training every 10 years. Verify the consolidated basic-safety-training obligations (who, which trainings, deadlines) from the agreement texts before any qualification feature.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-05-02","evidenceIds":["e4","e6","e5","e9"],"note":"Computed date. Agreement 183495 (promotion allowance) starts on 1 January 2023, but its royal decree was published on 2 May 2024 and can work back at most one year (art. 32 of the Act of 5 December 1968), so it binds generally from 2 May 2023. Agreement 183496 (basic safety training) starts on 15 April 2023. Between their signatories the agreements apply from their own start dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1b7354a2-db77-4b8c-ab44-2eb0514bba00

- inputSha256: `9c85d80ef4f6007edc4e66d3bf1d576585b5bac2c21175fa10d460797a65762a`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-04-23/p-c4ed2da57cb0153f1f146da6 (context), cao-deposit-notice-2026-04-23/p-6d2c84fc3e7501fffe8a074b (cited), cao-deposit-notice-2026-04-23/p-304f2149250b39257009546a (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-aa493a0d36f8041619027106 (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-7992372b030b85a5940e165f (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-1b7354a2-db77-4b8c-ab44-2eb0514bba00","kind":"reference","title":"PC 124 deposit notice (2026) identifies agreement 199091 amending the 2006 new-work-arrangements agreement for ready-mix concrete undertakings","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-6d2c84fc3e7501fffe8a074b","quote":"PARITAIR COMITE VOOR HET BOUWBEDRIJF\nCollectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.\n- toepassingsgebied :\n- Ondernemingen die stortklaar beton produceren en/of leveren\n- onderwerp : Wijziging van de cao van 22 juni 2006 tot uitwerking van nieuwe arbeidsregelingen voor bepaalde ondernemingen die ressorteren onder het PC voor het bouwbedrijf\n- wijziging van overeenkomst nummer 080435 van 22/06/2006\n- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur, behoudens andersluidende bepalingen\n- registratienummer : 199091/CO/1240000."},{"id":"e2","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-6d2c84fc3e7501fffe8a074b","quote":"- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur, behoudens andersluidende bepalingen"},{"id":"e3","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-7992372b030b85a5940e165f","quote":"I<omsttreedt in werl<ing op 1 april2026. Zij heeft entre en vigueur le 1er avril 2026. Elle a une"}],"actor":{"text":"PC 124 joint committee, for undertakings producing and/or delivering ready-mix concrete.","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 199091 of 19 March 2026 amending agreement 080435 of 22 June 2006 on new work arrangements for certain PC 124 undertakings.","evidenceIds":["e1"]},"conditions":[{"text":"Scope limited to undertakings that produce and/or deliver ready-mix concrete.","evidenceIds":["e1"]}],"timing":[{"text":"Indefinite validity from 1 April 2026, save contrary provisions.","evidenceIds":["e1"]}],"limitations":["Research package rq-eb5b667d2ebdf53f20b3d1865a908e75; Belgian Official Gazette notice of 23 April 2026 (NUMAC 2026201144, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","The validity dates in the notice are a summary; the agreement text is archived (pc124-cao-2026-03-19-ready-mixed-amendment). No royal decree making 199091 generally binding was found in the archive; the FPS Employment information sheet on PC 124 (fps-employment-posting-sheet-pc124-nl, guidance, latest modification 13 October 2026) says that binding force has been requested. Later amendments are unverified. Under art. 26 of the 1968 Act (p-a697d61c3b1144682431b98f) the clauses of a joint-committee agreement on individual employment relations also bind the other employers and workers in its scope, 15 days after the notice, unless the individual contract contains a contrary written clause.","Ready-mix concrete undertakings only. Agreement 199091 changes only the meal allowances in art. 11 of agreement 80435, not its working-time arrangements: from 1 April 2026 EUR 6.00 when working time plus availability time exceeds 9 hours, rest periods not included, and a further EUR 3.25 when it exceeds 11 hours (art. 3, p-a8b019ec8bb31274bada1a60); from 1 April 2027 EUR 6.50 and EUR 3.75 (arts. 4 and 5, p-aa493a0d36f8041619027106 and p-7992372b030b85a5940e165f). The notice itself does not state these amounts.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e2","e3"],"note":"Agreement 199091 is in force from 1 April 2026: deposit notice and art. 5 of the agreement. By way of exception its art. 4, a second rise of the meal allowances that this record does not mention, starts on 1 April 2027. No royal decree declaring the agreement generally binding is archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f

- inputSha256: `cb8208b5d5ee9685f861e30088b549468ff4e8e0a4b033727aca56109929e9a0`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-04-23/p-84e7a997708db3c0f5b5373e (context), cao-deposit-notice-2026-04-23/p-c4ed2da57cb0153f1f146da6 (cited), cao-deposit-notice-2026-04-23/p-6d2c84fc3e7501fffe8a074b (cited), cao-deposit-notice-2026-04-23/p-304f2149250b39257009546a (context), pc124-safety-cao-binding-2026-09-03/p-580f556e467b26436cc9acf9 (context), pc124-safety-cao-binding-2026-09-03/p-0ab7eb48116467c2e3840ec6 (cited), pc124-safety-cao-binding-2026-09-03/p-a794b47587c4b1359a0ba1e0 (context), pc124-safety-cao-binding-2026-09-03/p-09950557de83032859c83924 (cited), pc124-safety-cao-binding-2026-09-03/p-5dabd3bbccf46c2a792afb9f (context), pc124-safety-cao-binding-2026-09-03/p-c5490138f5b76d2b59951341 (cited), pc124-safety-cao-binding-2026-09-03/p-49ad5a807ce57d98bbe5bb28 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f","kind":"reference","title":"PC 124 deposit notice (2026) identifies agreement 199090 amending the 2022 basic-safety-training agreement from 1 April 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-c4ed2da57cb0153f1f146da6","quote":"- onderwerp : Wijziging van de cao van 12 mei 2022 over de basisveiligheidsopleidingen\n- wijziging van overeenkomst nummer 174204 van 12/05/2022\n- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur"},{"id":"e2","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-6d2c84fc3e7501fffe8a074b","quote":"- registratienummer : 199090/CO/1240000."},{"id":"e3","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-0ab7eb48116467c2e3840ec6","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen."},{"id":"e4","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-09950557de83032859c83924","quote":"Publicatie van 28 september 2026"},{"id":"e5","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-c5490138f5b76d2b59951341","quote":"Zij treedt in werking op 1 april 2026."},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 joint committee for the construction industry.","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 199090 of 19 March 2026 amending agreement 174204 of 12 May 2022 on basic safety training.","evidenceIds":["e1","e2"]},"timing":[{"text":"Indefinite validity from 1 April 2026.","evidenceIds":["e1"]},{"text":"Agreement 199090 is generally binding from 1 April 2026: the royal decree of 3 September 2026 (Official Gazette of 28 September 2026) declares the agreement generally binding, and under art. 32 of the Act of 5 December 1968 such a decree takes effect from the date the agreement enters into force (1 April 2026), at most one year before its publication.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Research package rq-eb5b667d2ebdf53f20b3d1865a908e75; Belgian Official Gazette notice of 23 April 2026 (NUMAC 2026201144, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","The validity dates in the notice are a summary; the content is in the text annexed to the royal decree of 3 September 2026 (pc124-safety-cao-binding-2026-09-03). The agreement adds arts. 11/1 to 11/3 to agreement 174204: from 1 April 2026 a compulsory refresher of the (basic) safety training every 10 years, of at least 8 hours (p-0f84b284984551228da10b1c), the first time 10 years after the date on the certificate of the basic safety training (p-693d7e6daeccf45c7d3a2e20). Workers who meet the training duty through art. 6 of agreement 174204 must take the first refresher by 31 December 2035 if they entered the sector before 1 April 2026, and within 10 years of entry if they enter it after 31 March 2026 (p-b9c84aa992d9260f69a765e1). A new VCA diploma counts as an alternative (p-dab67a6a51066f89995ea90e). The deposit notice itself states neither this content nor the royal decree, which came later. Later amendments are unverified. Under art. 26 of the 1968 Act (p-a697d61c3b1144682431b98f) the clauses of a joint-committee agreement on individual employment relations also bind the other employers and workers in its scope, 15 days after the notice, unless the individual contract contains a contrary written clause; for this agreement that matters only apart from the general binding force.","174204 was earlier amended by 183496 (notice of 15 December 2023, from 15 April 2023). The training obligations themselves are in the agreements, not in the notices.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e5","e1","e6"],"note":"PC 124 agreement 199090 of 19 March 2026 is in force on 1 April 2026 (art. 5); the royal decree of 3 September 2026 makes it generally binding from that date (Act of 5 December 1968, art. 32)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### accident-declaration-royal-decree-2003 p-ddb37ea9a1cf3bd9f36fdb26 (cited by lk-58583efa-c85d-4eba-8db6-6f0e89729f03, lk-d3e8196d-2f40-428a-9197-6b9b682eced5)

```text
Artikel 1.Voor de toepassing van dit besluit wordt verstaan onder :
1° de wet : de arbeidsongevallenwet van 10 april 1971;
2° [2 Fedris : het Federaal agentschap voor beroepsrisico's;]2
3° de verzekeringsonderneming : de verzekeringsonderneming bedoeld in artikel 49, eerste lid, van de wet;
[1 4° het licht ongeval : het ongeval dat noch tot een loonverlies, noch tot een arbeidsongeschiktheid heeft geleid voor het slachtoffer, maar enkel zorgen heeft vereist waarvoor de tussenkomst van een [3 arts]3 niet nodig was en die pas na het ongeval werden toegediend enkel op de plaats van uitvoering van de arbeidsovereenkomst.]1
----------
(1)<KB 2014-03-19/08, art. 1, 006; Inwerkingtreding : 20-04-2014>
(2)<KB 2017-11-23/22, art. 188, 007; Inwerkingtreding : 01-01-2017>
(3)<KB 2021-11-07/05, art. 31, 008; Inwerkingtreding : 12-12-2021>
```

### accident-declaration-royal-decree-2003 p-944d2b380dbce80696c973cb (cited by lk-58583efa-c85d-4eba-8db6-6f0e89729f03, lk-d3e8196d-2f40-428a-9197-6b9b682eced5)

```text
Art. 2.De werkgever, zijn aangestelde of lasthebber doet de aangifte, bedoeld in artikel 62 van de wet, bij de verzekeringsonderneming binnen (acht dagen), te rekenen vanaf de dag die volgt op die van het ongeval. <KB 2005-07-03/56, art. 1, 005 ; Inwerkingtreding : 01-01-2006>
(Het [2 beheerscomité voor de arbeidsongevallen]2 bezorgt de gegevens bedoeld in het tweede lid eveneens aan de externe dienst voor preventie en bescherming op het werk waarbij de werkgever is aangesloten, binnen dezelfde termijn als deze welke geldt voor de Algemene Directie Toezicht op het Welzijn op het Werk.) <KB 2005-02-24/32, art. 18, 004; Inwerkingtreding : 14-03-2005>
[1 In afwijking van het eerste lid moet het licht ongeval, dat wordt geregistreerd in het dossier bedoeld in [3 artikel I.5-6, § 3, van de Codex over het welzijn op het werk]3, niet worden aangegeven aan de verzekeringsonderneming. Als het licht ongeval nadien verergert, doet de werkgever, zijn aangestelde of lasthebber aangifte van het ongeval binnen de acht dagen te rekenen vanaf de dag die volgt op die waarop hij werd geïnformeerd over de verergering van het licht ongeval.
Het [2 beheerscomité voor de arbeidsongevallen]2 zal de toepassing van de bepalingen die de aangifte van de lichte ongevallen regelen jaarlijks evalueren. De eerste evaluatie zal plaatsvinden twee jaar na de inwerkingtreding van dit lid.]1
----------
(1)<KB 2014-03-19/08, art. 2, 006; Inwerkingtreding : 20-04-2014>
(2)<KB 2017-11-23/22, art. 189, 007; Inwerkingtreding : 01-01-2017>
(3)<KB 2024-04-24/04, art. 29, 009; Inwerkingtreding : 13-05-2024>
```

### accident-declaration-royal-decree-2003 p-57e16c03bc7abb13e4beefea (cited by lk-58583efa-c85d-4eba-8db6-6f0e89729f03, lk-d3e8196d-2f40-428a-9197-6b9b682eced5)

```text
Art. 3.De aangifte gebeurt ofwel op papier met het formulier, waarvan het model vastgesteld wordt door het [1 beheerscomité voor de arbeidsongevallen]1 en dat ter beschikking gesteld wordt door de verzekeringsonderneming, ofwel door middel van een door het [1 beheerscomité voor de arbeidsongevallen]1 op grond van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid goedgekeurd elektronisch model.
----------
(1)<KB 2017-11-23/22, art. 189, 007; Inwerkingtreding : 01-01-2017>
```

### accident-declaration-royal-decree-2003 p-f5c6c5e230aa2cc75b32aea9 (context by lk-58583efa-c85d-4eba-8db6-6f0e89729f03)

```text
Art. 4. (Opgeheven) <KB 2005-02-24/32, art. 19, 004; Inwerkingtreding : 14-03-2005>
```

### accident-declaration-royal-decree-2003 p-75248c1f962d00ee900c1108 (cited by lk-58583efa-c85d-4eba-8db6-6f0e89729f03)

```text
Art. 5.Van zodra hij erover beschikt maakt de werkgever aan de verzekeringsonderneming onmiddellijk een medisch attest over met een beschrijving van de vastgestelde letsels en van de gevolgen van het ongeval. Het [1 beheerscomité voor de arbeidsongevallen]1 stelt dit model van attest vast.
----------
(1)<KB 2017-11-23/22, art. 189, 007; Inwerkingtreding : 01-01-2017>
```

### accident-declaration-royal-decree-2003 p-0bf58d79d257f0a87d521748 (context by lk-58583efa-c85d-4eba-8db6-6f0e89729f03)

```text
Art. 6.(In de gevallen waar het basisloon niet kan berekend worden op basis van de aangifte bedoeld in artikel 21 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, maakt de werkgever een omstandige opgave van de bruto bezoldigingen verdiend tijdens het jaar dat het ongeval voorafgaat, over aan de verzekeringsonderneming en dit binnen 10 werkdagen :
a) na de ontvangst van het verzoek van de verzekeringsonderneming of van de getroffenen gericht aan de werkgever;
b) na de ontvangst van het verzoek van de in artikel 87 van de wet bedoelde ambtenaren.) <KB 2004-06-22/31, art. 22, 003; Inwerkingtreding : 01-10-2004>
Het [1 beheerscomité voor de arbeidsongevallen]1 stelt het model van dit formulier vast. Deze opgave mag vervangen worden door een kopie van de individuele rekening.
----------
(1)<KB 2017-11-23/22, art. 189, 007; Inwerkingtreding : 01-01-2017>
```

### accident-declaration-royal-decree-2003 p-afaffc73a95847dbf6311859 (context by lk-58583efa-c85d-4eba-8db6-6f0e89729f03, lk-d3e8196d-2f40-428a-9197-6b9b682eced5)

```text
Tekst
```

### accident-declaration-royal-decree-2003 p-c3d932576ad1000bc7a31179 (context by lk-58583efa-c85d-4eba-8db6-6f0e89729f03)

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
Dossiernummer : 2003031243
Naar boven
Naar boven
```

### accident-declaration-royal-decree-2003 p-82d3335aa0489de35399e972 (cited by lk-58583efa-c85d-4eba-8db6-6f0e89729f03)

```text
Titel
2003022292
12 MAART 2003. - Koninklijk besluit tot vaststelling van de wijze en van de termijn van aangifte van een arbeidsongeval. (NOTA : Raadpleging van vroegere versies vanaf 02-04-2003 en tekstbijwerking tot 03-05-2024)
Bron: Sociale Zekerheid
Publicatie: 2 april 2003
Nummer: 2003022292
bladzijde: 16676
Dossiernummer: 2003-03-12/43
Inwerkingtreding : 1 januari 2003
Deze tekst wijzigt de volgende tekst:
1971122809
8 gearchiveerde versies
6 uitvoeringbesluiten
```

### accident-declaration-royal-decree-2003 p-c5b7b6ac8604a761a9af5db8 (context by lk-58583efa-c85d-4eba-8db6-6f0e89729f03)

```text
Inhoudstafel
```

### act-2025-12-18-various-tax p-061a7dba723a7892c0049455 (cited by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Art. 121. In hoofdstuk II, afdeling 1, van de arbeidswet van 16 maart 1971, wordt een onderafdeling 5 ingevoegd, luidende:
"Onderafdeling 5. Lichte arbeid door minderjarigen van 15 jaar die nog onderworpen zijn aan de voltijdse leerplicht".
```

### act-2025-12-18-various-tax p-61e3ead0b2b9e15a5ae5469e (cited by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Art. 122. In onderafdeling 5 van de arbeidswet van 16 maart 1971, ingevoegd bij artikel 121, wordt een artikel 7.15 ingevoegd, luidende:
"Art. 7.15. In afwijking van artikel 7.1.1 mogen minderjarigen van vijftien jaar die nog onderworpen zijn aan de voltijdse leerplicht, lichte arbeid verrichten. De Koning bepaalt welke arbeid als zodanig kan worden aangemerkt.
Wanneer in toepassing van dit artikel arbeid wordt verricht door minderjarigen van vijftien jaar die nog onderworpen zijn aan de voltijdse leerplicht, moeten de volgende arbeids- en tewerkstellingsvoorwaarden worden nageleefd:
1° de arbeidsduur is beperkt tot 2 uur per schooldag en 12 uur per week voor arbeid buiten schooltijd tijdens de schoolperiode; in geen geval mag per dag langer dan 8 uur worden gewerkt.
Tijdens een periode van minstens een week zonder schoolactiviteit mag acht uur per dag en veertig uur per week gewerkt worden.
Wanneer de betrokken minderjarige bij meerdere werkgevers in dienst is, worden de arbeidsdagen en arbeidsuren bij elkaar opgeteld;
2° het is verboden om de betrokken minderjarige overwerk te doen verrichten;
3° het is verboden om de betrokken minderjarige arbeid te laten verrichten tussen 20 uur en 6 uur;
4° de betrokken minderjarige mag niet meer dan vier en een half uur ononderbroken arbeid verrichten. Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen;
5° de tijd tussen de beëindiging en de hervatting van de arbeid moet uit ten minste veertien opeenvolgende uren rust bestaan;
6° het is verboden om de betrokken minderjarige te werk te stellen op zon- of feestdagen;
7° buiten de zondagsrust moet aan de betrokken minderjarige een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.".
```

### act-2025-12-18-various-tax p-a75b24105c572df84faf1043 (cited by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Art. 123. In artikel 130bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gewijzigd bij wet van 21 maart 1995, worden de woorden "en die niet meer onderworpen zijn aan de voltijdse leerplicht" opgeheven.
```

### act-2025-12-18-various-tax p-c0b89f0149efe48f6ae5f0bd (context by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Art. 120. Dit hoofdstuk voorziet in de gedeeltelijke omzetting van Richtlijn 94/33/EG van de Raad van 22 juni 1994 betreffende de bescherming van jongeren op het werk.
```

### act-2025-12-18-various-tax p-a5e3e915cc623baad2d5f707 (cited by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Art. 124. In boek 2, hoofdstuk 1, afdeling 4, van het Sociaal Strafwetboek wordt een artikel 136/3 ingevoegd, luidende:
"Art. 136/3. Lichte arbeid door minderjarigen van 15 jaar die nog onderworpen zijn aan de voltijdse leerplicht
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of lasthebber die, buiten de voorwaarden van de arbeidswet van 16 maart 1971 en zijn uitvoeringsbesluiten, lichte arbeid heeft doen of laten verrichten door een minderjarige van 15 jaar die nog onderworpen is aan de voltijdse leerplicht.
De geldboete wordt vermenigvuldigd met het aantal betrokken minderjarigen.".
HOOFDSTUK 2. - Startbaanverplichting - Wijziging van de wet van 24 december 1999 ter bevordering van de werkgelegenheid
```

### act-2025-12-18-various-tax p-accc52ffb5293a03bfac7c3a (context by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Art. 125. In titel II, hoofdstuk VIII van de wet van 24 december 1999 ter bevordering van de werkgelegenheid, laatst gewijzigd bij de wet van 12 december 2021, worden opgeheven:
in afdeling 1:
- onderafdeling 3, die de artikelen 39 tot 42 bevat;
- onderafdeling 3/1, die artikel 42/1 bevat;
- onderafdeling 3/2, die artikel 42/2 bevat;
- onderafdeling 5;
- in onderafdeling 7: artikel 47;
- onderafdeling 8, die artikel 48 bevat.
```

### light-work-royal-decree-2026-04-19 p-2d6ec40896ad684d9c2fb554 (context by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Tekst
```

### light-work-royal-decree-2026-04-19 p-adf9046920cdebdadacfcb51 (cited by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Artikel 1. § 1. Onder lichte arbeid in de zin van artikel 7.15 van de arbeidswet van 16 maart 1971 moet worden verstaan: niet-industriële arbeid van lichte aard. Hiermee worden de volgende werkzaamheden bedoeld die geen specifieke scholing vergen en die niet worden verricht met of aan mechanische arbeidsmiddelen:
- Hulp aan onthaal en aangestelde in een vestiaire;
- Vakkenvuller;
- Verkoopsassistent in kleinhandelszaken;
- Logistieke activiteiten, zijnde: ontvangst, opslag, weging, verpakking, etikettering, voorbereiding van bestellingen, beheer van voorraden of verzending van grondstoffen, goederen of producten;
- Lichte schoonmaaktaken, zijnde taken die een lage fysieke belasting met zich meebrengen, weinig kracht vereisen en van korte duur zijn waaronder afstoffen, afwassen, stofzuigen of dweilen van kleine ruimtes, prullenbak legen, ramen wassen op handhoogte, sanitair licht reinigen;
- Lichte organisatorische activiteiten in de zorgsector, zijnde: bedelen en afruimen van maaltijden en dranken.
§ 2. De in paragraaf 1 vermelde activiteiten mogen geen afbreuk doen aan de veiligheid, gezondheid of ontwikkeling van de personen bedoeld in artikel 7.15 van de arbeidswet van 16 maart 1971. Daarnaast mogen deze activiteiten hun regelmatig schoolbezoek, hun deelname aan door de bevoegde overheid goedgekeurde programma's voor beroepskeuzevoorlichting of beroepsopleiding, noch hun mogelijkheden om ten volle te profiteren van het verstrekte onderwijs, niet belemmeren.
```

### light-work-royal-decree-2026-04-19 p-2706d92c379540d2ee9fe751 (context by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Nota
(1) Verwijzingen naar het Belgisch Staatsblad:
Wet van 16 maart 1971, Belgisch Staatsblad van 30 maart 1971.
```

### light-work-royal-decree-2026-04-19 p-e68b83f1692f13b3a3828098 (context by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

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
Dossiernummer : 2026041903
Naar boven
Naar boven
```

### light-work-royal-decree-2026-04-19 p-8a097108aae40bdc02e324af (cited by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Titel
2026201020
19 APRIL 2026. - Koninklijk besluit tot bepaling van het begrip lichte arbeid als bedoeld in artikel 7.15 van de arbeidswet van 16 maart 1971
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 4 mei 2026
Nummer: 2026201020
bladzijde: 24432
Dossiernummer: 2026-04-19/03
Inwerkingtreding : 14 mei 2026
```

### light-work-royal-decree-2026-04-19 p-4670029369e6c06c148fac5d (context by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Inhoudstafel
```

### labour-act-1971 p-9ff48c2827cfa21a54d20e86 (context by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Art. 7.14. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Buiten het loon in geld of de in geld waardeerbare voordelen bedoeld bij artikel 7.12, mogen naar aanleiding van het uitvoeren van een werkzaamheid door het kind, enkel de gebruikelijke geschenken worden gegeven, mits deze aan de leeftijd, de ontwikkeling en de vorming van het kind zijn aangepast.
Onderafdeling 5. [1 Lichte arbeid door minderjarigen van 15 jaar die nog onderworpen zijn aan de voltijdse leerplicht]1
----------
(1)<Ingevoegd bij W 2025-12-18/06, art. 122, 049; Inwerkingtreding : 09-01-2026>
```

### labour-act-1971 p-a456173ae86363327de67984 (cited by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Art. 7.15. [1 In afwijking van artikel 7.1.1 mogen minderjarigen van vijftien jaar die nog onderworpen zijn aan de voltijdse leerplicht, lichte arbeid verrichten. De Koning bepaalt welke arbeid als zodanig kan worden aangemerkt.
Wanneer in toepassing van dit artikel arbeid wordt verricht door minderjarigen van vijftien jaar die nog onderworpen zijn aan de voltijdse leerplicht, moeten de volgende arbeids- en tewerkstellingsvoorwaarden worden nageleefd:
1° de arbeidsduur is beperkt tot 2 uur per schooldag en 12 uur per week voor arbeid buiten schooltijd tijdens de schoolperiode; in geen geval mag per dag langer dan 8 uur worden gewerkt.
Tijdens een periode van minstens een week zonder schoolactiviteit mag acht uur per dag en veertig uur per week gewerkt worden.
Wanneer de betrokken minderjarige bij meerdere werkgevers in dienst is, worden de arbeidsdagen en arbeidsuren bij elkaar opgeteld;
2° het is verboden om de betrokken minderjarige overwerk te doen verrichten;
3° het is verboden om de betrokken minderjarige arbeid te laten verrichten tussen 20 uur en 6 uur;
4° de betrokken minderjarige mag niet meer dan vier en een half uur ononderbroken arbeid verrichten. Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen;
5° de tijd tussen de beëindiging en de hervatting van de arbeid moet uit ten minste veertien opeenvolgende uren rust bestaan;
6° het is verboden om de betrokken minderjarige te werk te stellen op zon- of feestdagen;
7° buiten de zondagsrust moet aan de betrokken minderjarige een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.]1
----------
(1)<Ingevoegd bij W 2025-12-18/06, art. 122, 049; Inwerkingtreding : 09-01-2026>
Afdeling 2. _ Verbod om bepaalde arbeid te verrichten.
```

### labour-act-1971 p-5b67f18852dfb00ca8b013dd (context by lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce)

```text
Art. 8.[1 De jeugdige werknemers mogen geen ondergrondse arbeid verrichten in mijnen, groeven en graverijen.]1
De Koning kan het verrichten van ondergrondse arbeid die niet in de mijnen, graverijen en groeven wordt verricht, aan jeugdige werknemers verbieden, of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen.
----------
(1)<W 2010-04-28/01, art. 115, 029; Inwerkingtreding : 20-05-2010>
```

### act-2025-12-18-various-tax p-bc710fa268707803f4dfccf2 (cited by lk-c51b2965-6a0b-4883-a8c7-72f4e4777864)

```text
Art. 112. Artikel 53, 14°, van hetzelfde Wetboek, vervangen bij de wet van 22 december 2009 en gewijzigd bij de wet van 6 december 2015, wordt aangevuld met de woorden ", verhoogd tot 4 euro wanneer die tussenkomst het bedrag bedoeld in artikel 38/1, § 2, eerste lid, 5°, bereikt".
```

### act-2025-12-18-various-tax p-51997a248d0a861b387b1e58 (cited by lk-c51b2965-6a0b-4883-a8c7-72f4e4777864)

```text
Art. 113. De artikelen 111 en 112 treden in werking op 31 december 2025 en zijn van toepassing op de elektronische maaltijdcheques die worden toegekend vanaf 1 januari 2026.
TITEL 3. - VOLKSGEZONDHEID
HOOFDSTUK 1. - Wijzigingen van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen gecoördineerd op 14 juli 1994
Afdeling 1. - Groeinorm
```

### act-2025-12-18-various-tax p-9728c7f5af28da2cfdb1fac9 (context by lk-c51b2965-6a0b-4883-a8c7-72f4e4777864)

```text
Art. 114. Artikel 40, § 1, vijfde lid, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, ingevoegd bij de wet van 20 december 2020 en laatstelijk gewijzigd bij de wet van 26 december 2022, wordt aangevuld met de volgende zinnen:
"Vanaf 2026 stemt het bedrag van de globale jaarlijkse begrotingsdoelstelling overeen met het bedrag van de globale jaarlijkse begrotingsdoelstelling van het vorige jaar, vermeerderd met een reële groeinorm van 2 pct. en vermeerderd met het bedrag dat overeenstemt met de meerkosten in het begrotingsjaar van de indexering van de lonen, verzekeringstegemoetkomingen, tarieven en prijzen bepaald bij of krachtens deze gecoördineerde wet. In 2028 stemt het bedrag van de globale jaarlijkse begrotingsdoelstelling overeen met het bedrag van de globale jaarlijkse begrotingsdoelstelling van het vorige jaar, vermeerderd met een reële groeinorm van 2,6 pct. en vermeerderd met het bedrag dat overeenstemt met de meerkosten in het begrotingsjaar van de indexering van de lonen, verzekeringstegemoetkomingen, tarieven en prijzen bepaald bij of krachtens deze gecoördineerde wet. In 2029 stemt het bedrag van de globale jaarlijkse begrotingsdoelstelling overeen met het bedrag van de globale jaarlijkse begrotingsdoelstelling van het vorige jaar, vermeerderd met een reële groeinorm van 3 pct. en vermeerderd met het bedrag dat overeenstemt met de meerkosten in het begrotingsjaar van de indexering van de lonen, verzekeringstegemoetkomingen, tarieven en prijzen bepaald bij of krachtens deze gecoördineerde wet.".
Afdeling 2. - Economische bijdrage
```

### act-2025-12-18-various-tax p-424762d470c076fd307c328c (context by lk-c51b2965-6a0b-4883-a8c7-72f4e4777864)

```text
Art. 110. De bepalingen van dit hoofdstuk treden in werking op 1 december 2026.
De eerste mededeling door de informatieplichtigen van de saldi van de effectenrekeningen en van de crypto-activarekeningen zal op de saldi van deze rekeningen op datum 31 december 2025 en 30 juni 2026 slaan.
HOOFDSTUK 6. - Maaltijdcheques
```

### act-2025-12-18-various-tax p-90ad9cad82aa1a2a3da7b084 (cited by lk-c51b2965-6a0b-4883-a8c7-72f4e4777864)

```text
Art. 111. In artikel 38/1, § 2, eerste lid, 5°, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 22 december 2009 en gewijzigd bij de wet van 6 december 2015, worden de woorden "6,91 euro" vervangen door de woorden "8,91 euro".
```

### annual-holidays-laws-1971 p-fbf832bc071a218a617506dc (context by lk-17304a14-eb60-4553-a00a-3ab63deb3822, lk-75efdd4b-0fdb-4355-930b-32f15deacb75)

```text
Art. 17bis.[1 Per periode van drie maanden activiteit [2 gedurende de periode van begin of van hervatting van een activiteit]2, kan de werknemer aanspraak maken op een week aanvullende vakantie vanaf de laatste week van de betreffende periode van drie maanden. De werknemer heeft recht op een bedrag gelijk aan zijn normale loon tijdens deze week vakantie. Het vakantiegeld, toegekend aan het begin of bij de hervatting van de activiteit, wordt gefinancierd door een aftrek, uitgevoerd op het gedeelte van het wettelijk vakantiegeld dat niet overeenstemt met het normale loon voor de vakantiedagen. De Koning bepaalt wanneer de aftrek gebeurt, het bedrag en de duur ervan.
Hij bepaalt de voorwaarden en de toepassingsmodaliteiten van deze bepaling.]1
[2 Hij bepaalt wat moet worden verstaan onder 'begin van een activiteit' en 'hervatting van een activiteit'.]2
----------
(1)<Ingevoegd bij W 2012-03-29/01, art. 58, 030; Inwerkingtreding : 09-04-2012>
(2)<W 2014-04-25/77, art. 30, 032; Inwerkingtreding : 01-04-2012>
HOOFDSTUK IV- Financiering.
```

### annual-holidays-laws-1971 p-3d97215a073559b56563ca16 (cited by lk-17304a14-eb60-4553-a00a-3ab63deb3822, lk-75efdd4b-0fdb-4355-930b-32f15deacb75)

```text
Art. 18.<W 2001-05-22/36, art. 7, 019; Inwerkingtreding : 01-01-2001> § 1. Het vakantiegeld wordt, onverminderd de bijzondere bijdragen die mochten voortvloeien uit de toepassing van de artikelen 6 en 14, gefinancierd door werkgeversbijdragen in het raam van de sociale zekerheid, behalve voor hoofdarbeiders (met uitzondering van de personen onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hen geleverde artistieke prestaties en/of de door hen geproduceerde artistieke werken,) en voor zeevarende officieren en daarmede gelijkgestelde personen. <W 2002-12-24/31, art. 178, 023; Inwerkingtreding : 01-07-2003>
Onverminderd de toepassing van de artikelen 35 en 45 wordt het fonds gevormd met de bijdragen bepaald in het eerste lid, insgelijks gespijsd door de intresten van de met bijdragen gevormde kapitalen en de intekeningspremies en/of commissies, na aftrek van de beheerskosten van de Rijksdienst voor jaarlijkse vakantie en van de bijzondere vakantiefondsen als bepaald bij koninklijk besluit.
§ 2. Het in de § 1, tweede lid, bedoelde fonds wordt eveneens gespijsd door een tegemoetkoming van de Rijksdienst voor Arbeidsvoorziening of van het Ministerie van Sociale Zaken, Volksgezondheid en Leefmilieu, Bestuur van Maatschappelijke Integratie, teneinde bij te dragen tot de financiering van het vakantiegeld van bepaalde arbeiders, tewerkgesteld in een stelsel van activering van werkloosheidsuitkeringen, respectievelijk betaansminimum.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag en de wijze van betaling van deze tegemoetkoming.
§ 3. Het in de § 1, tweede lid, bedoelde fonds wordt eveneens gespijsd door een bijdrage van de Rijksdienst voor Arbeidsvoorziening, teneinde bij te dragen tot de financiering van het vakantiegeld van de arbeiders voor de gelijkgestelde dagen bedoeld bij artikel 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
[3 Deze bijdrage bedraagt 10 %]3 van het bedrag van de werkloosheidsuitkeringen die door de Rijksdienst voor Arbeidsvoorziening betaald worden aan de werknemers van wie de arbeidsovereenkomst werd geschorst met toepassing van de artikelen 49, 50 of 51 van bovengenoemde wet van 3 juli 1978.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad, de betalingsmodaliteiten van deze bijdragen.
[1 § 4. [2 Het fonds bedoeld in § 1 wordt eveneens gespijsd door de tegemoetkoming van de financiële middelen van het Globaal Beheer, bedoeld in artikel 22, § 2, a), van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, als bijzondere toewijzing ter compensatie van de verminderde driemaandelijkse vakantiebijdrage.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag en de wijze van betaling van deze tegemoetkoming.]2 ]1
----------
(1)<W 2013-12-26/08, art. 106, 031; Inwerkingtreding : 01-01-2014>
(2)<W 2015-04-23/01, art. 16, 033; Inwerkingtreding : 01-04-2015>
(3)<W 2026-02-11/05, art. 2, 036; Inwerkingtreding : 01-01-2026>
```

### annual-holidays-laws-1971 p-6ee590dbec949f5451d6fd3c (context by lk-17304a14-eb60-4553-a00a-3ab63deb3822, lk-75efdd4b-0fdb-4355-930b-32f15deacb75)

```text
Art. 19. <W. 13-5-1976, art. 1> § 1er. Het vakantiegeld voor gelijkgestelde dagen wordt gefinancierd :
1° door een fonds gestijfd door een inhouding op het brutobedrag van de vakantiegelden (...) die worden uitbetaald door de Rijksdienst voor jaarlijkse vakantie, de bijzondere vakantiefondsen of door de Compensatiedienst voor betaald verlof der zeelieden; de Koning stelt het bedrag van deze inhouding vast; <W 1999-05-03/32, art. 1, 017; Inwerkingtreding : 01-01-1999>
2° door het fonds bedoeld bij artikel 18.
(De bij het eerste lid, 1°, bedoelde inhouding is bestemd voor de financiering van de vakantiegelden voor (voor de gelijkgestelde dagen ingevolge staking en militieverplichtingen). <KB 2001-06-10/58, art. 17, 020; Inwerkingtreding : 01-01-2003>
De vakantiegelden voor de overige gelijkgestelde dagen worden gefinancierd uit het bij het eerste lid, 2°, bedoelde fonds.) <KB409 1986-04-18/35, art. 1, 004>
(De bijkomende uitgaven, die het gevolg zijn van de wijziging aangebracht in de berekeningswijze van het fictief loon voor gelijkgestelde dagen (voortvloeiend uit de interprofessionele akkoorden 1993-1994 en 1995-1996) zullen gedragen worden door de in het eerste lid, 1° en 2°, bedoelde fondsen, in evenredigheid met hun reserves op het einde van het vakantiedienstjaar.) <W 1993-06-10/32, art. 17, 009; Inwerkingtreding : 01-01-1993> <W 1995-04-03/35, art. 25, 010; Inwerkingtreding : 01-04-1995>
(Lid 5 opgeheven) <W 1999-01-25/32, art. 158, 014; Inwerkingtreding : 01-01-1999>
§ 2. Behalve wat de Compensatiedienst voor betaald verlof der zeelieden betreft maken de in § 1, eerste lid, 1°, bedoelde inhoudingen en de door de werkgevers in het raam van de sociale zekerheid overeenkomstig artikel 18 verschuldigde bijdragen respectievelijk het voorwerp uit van een nationale verevening door toedoen van de Rijksdienst voor jaarlijkse vakantie die van elke der voornoemde inkomsten afzonderlijk boekhoudt.
De Rijksdienst houdt tevens afzonderlijk boek van de vakantiegelden voor gelijkgestelde dagen naargelang het gaat om degene die gefinancierd worden door het in § 1, eerste lid, 1° of 2°, bedoelde fonds.
§ 3. Tot dekking van de uitgaven verbonden aan het in aanmerking nemenn gelijkgestelde dagen, bedoeld bij § 1, derde lid, kan de Koning bij een in Ministerraad overlegd besluit :
(1° de bijdrage voor de jaarlijkse vakantie, vastgesteld bij de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, wijzigen; in dat geval past Hij de nog van kracht zijnde bepalingen van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, betreffende deze bijdrage, aan;) <W 1999-03-26/30, art. 116, 015; Inwerkingtreding : 01-01-1999>
2° de bijdrage voor de jaarlijkse vakantie, vastgesteld bij de besluitwet van 7 februari 1945 betreffende de maatschappelijke veiligheid van de zeelieden ter koopvaardij wijzigen.
```

### annual-holidays-laws-1971 p-f74582756d59661f5b26cf04 (context by lk-17304a14-eb60-4553-a00a-3ab63deb3822)

```text
Art. 20. Op voorstel van het betrokken paritair orgaan en na raadpleging van de Nationale Arbeidsraad, kan de Koning aan sommige nijverheidstakken afwijkingen toestaan van de bepalingen van artikel 19.
```

### annual-holidays-laws-1971 p-d156190044495989f6b7546f (cited by lk-17304a14-eb60-4553-a00a-3ab63deb3822)

```text
Art. 21. Voor de hoofdarbeiders (, met uitzondering van de personen onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hen geleverde artistieke prestaties en/of de door hen geproduceerde artistieke werken,) en voor de zeevarende officieren en daarmede gelijkgestelde personen is de financiering van het vakantiegeld met betrekking tot de gelijkgestelde inactiviteitsdagen ten laste van de werkgever bij wie de belanghebbende werkzaam is op het tijdstip van de gebeurtenis welke de inactiviteit ten gevolge heeft. <W 2002-12-24/31, art. 179, 023; Inwerkingtreding : 01-07-2003>
```

### annual-holidays-laws-1971 p-0cdeada9c0b69d8bc7c95f07 (context by lk-17304a14-eb60-4553-a00a-3ab63deb3822)

```text
Art. 22. (Opgeheven) <W 2001-05-22/36, art. 18, 019; Inwerkingtreding : 01-01-2001>
```

### annual-holidays-laws-1971 p-79149387101701d4544feb11 (context by lk-17304a14-eb60-4553-a00a-3ab63deb3822, lk-3c4cda48-264d-4540-9200-07570b9f7052)

```text
Art. 2bis. <ingevoegd bij KB 2001-06-10/58, art. 11; Inwerkingtreding : 01-01-2003> Voor de toepassing van deze gecoördineerde wetten en de uitvoeringsbesluiten ervan gelden de definities van de arbeidstijdgegevens zoals vastgesteld bij koninklijk besluit van 10 juni 2001 tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
```

### annual-holidays-laws-1971 p-f1fa640e9528b2542b5f049e (cited by lk-17304a14-eb60-4553-a00a-3ab63deb3822, lk-3c4cda48-264d-4540-9200-07570b9f7052)

```text
Art. 2ter. [1 Voor de toepassing van deze wet wordt de flexi-jobwerknemer als bedoeld in artikel 3, 3°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken beschouwd als hoofdarbeider.]1
----------
(1)<Ingevoegd bij W 2015-11-16/05, art. 21, 034; Inwerkingtreding : 01-12-2015>
HOOFDSTUK II_ Duur en tijdstip van de vakantie.
```

### annual-holidays-laws-1971 p-cb49f6570902d07fba1f17bf (context by lk-17304a14-eb60-4553-a00a-3ab63deb3822, lk-3c4cda48-264d-4540-9200-07570b9f7052)

```text
Art. 3. De duur van de vakantie wordt bepaald per vakantiedienstjaar op basis van de duur van de in de loop van dit dienstjaar verrichte prestaties. De Koning mag nochtans voor sommige bedrijfstakken of voor sommige categorieën werknemers waarop deze berekeningsbasis van de duur van de vakantie niet toepasselijk is, de berekening toelaten volgens het tijdens het vakantiedienstjaar verdiende loon.
De vakantieduur moet ten minste (vierentwintig) dagen bedragen voor twaalf maanden arbeid, met inbegrip van de inactiviteitsdagen die bij koninklijk besluit met (de dagen normale werkelijke arbeid) zijn gelijkgesteld. Wordt als dienstjaar beschouwd voor de berekening van deze duur het kalenderjaar dat het jaar voorafgaat waarin de vakantie dient toegekend. <W. 28-3-1975, art. 1> <KB 2001-06-10/58, art. 12, 020; Inwerkingtreding : 01-01-2003>
(Ten aanzien van de werknemers die zijn overgegaan van het stelsel van deeltijdse arbeid naar dat van voltijdse of omgekeerd, kan de Koning, in de gevallen en voorwaarden die Hij bepaalt, vaststellen in welke mate deze overgang een weerslag heeft op de berekeningswijze van de duurtijd van de vakantie.)<KB4 1982-02-15/02,art. 2, 003> (Nota : artikel 3 van KB4 1982-02-15/02 bepaalt : "Dit besluit is van toepassing op de vakanties die moeten genomen worden vanaf 1983")
```

### flexi-job-act-2015-11-16 p-f6d788e72396472b37b7e3fc (context by lk-17304a14-eb60-4553-a00a-3ab63deb3822, lk-3c4cda48-264d-4540-9200-07570b9f7052)

```text
(2)<W 2022-04-01/09, art. 2, 009; Inwerkingtreding : 07-05-2022>
(3)<W 2023-12-22/06, art. 183, 014; Inwerkingtreding : 01-01-2024>
(4)<W 2026-06-28/03, art. 6, 019; Inwerkingtreding : 01-07-2026>
```

### flexi-job-act-2015-11-16 p-f8eae5c28d960c8654cbb1c3 (cited by lk-17304a14-eb60-4553-a00a-3ab63deb3822, lk-3c4cda48-264d-4540-9200-07570b9f7052)

```text
Art. 5.§ 1. [6 Het flexiloon als bedoeld in artikel 3, 2°, met uitsluiting van de vergoedingen, premies en voordelen toegekend bij wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten, mag niet meer bedragen dan 150 % van het minimale basisloon zoals bepaald in paragraaf 2.
In afwijking van het eerste lid mag, voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302), het flexiloon niet meer bedragen dan 21 euro per uur. Dit bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de Openbare Schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmede rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld. Het aanvangsindexcijfer is dat van de maand van inwerkingtreding van deze bepaling]6.
§ 2. [4 Het basisloon als bedoeld in artikel 3, 2°, is minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de flexi-jobwerknemer uitgeoefende functie en dat is bepaald door een collectieve arbeidsovereenkomst.
Voor de flexi-jobwerknemers die niet onderworpen zijn aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de werknemer uitgeoefende functie overeenkomstig de rechtspositieregeling die op hem van toepassing is.
Voor de flexi-jobwerknemers waarvoor geen baremiek loon is vastgesteld, is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het gewaarborgd gemiddeld minimum maandinkomen zoals bepaald in de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988 betreffende de waarborg van een gemiddeld minimum maandinkomen.
In afwijking van het eerste lid bedraagt het basisloon als bedoeld in artikel 3, 2°, minimaal [5 11,19]5 euro per uur voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302). [6 Dit minimaal bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de voormelde wet van 2 augustus 1971. Het aanvangsindexcijfer is dat van de maand januari 2024]6.]4
§ 3. Het flexivakantiegeld als bedoeld in artikel 3, 6°, bedraagt 7,67 % van het flexiloon als bedoeld in artikel 3, 2°, en dient samen met het flexiloon te worden uitbetaald aan de werknemer.
----------
(1)<W 2015-12-26/03, art. 91, 002; Inwerkingtreding : 01-12-2015>
(2)<W 2022-12-26/01, art. 147, 011; Inwerkingtreding : 01-01-2023>
(3)<W 2023-10-16/03, art. 17, 013; Inwerkingtreding : 01-01-2023>
(4)<W 2023-12-22/06, art. 184, 014; Inwerkingtreding : 01-01-2024>
(5)<W 2024-03-21/22, art. 31, 015; Inwerkingtreding : 01-01-2024>
(6)<W 2026-06-28/03, art. 7, 019; Inwerkingtreding : 01-07-2026>
Afdeling 2/1. [1 - Toezicht van het toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2022-12-26/01, art. 148, 011; Inwerkingtreding : 01-01-2023>
```

### flexi-job-act-2015-11-16 p-e120ea10299a8aedf7039e1f (context by lk-17304a14-eb60-4553-a00a-3ab63deb3822, lk-3c4cda48-264d-4540-9200-07570b9f7052)

```text
Art. 5/1. [1 De Rijksdienst voor Sociale Zekerheid controleert of de werknemer, aangeworven in het kader van een flexi-job, niet wordt aangeworven bij een werkgever of voor functies die vallen buiten het toepassingsgebied zoals bepaald in artikel 2.
Daartoe kan de Rijksdienst voor Sociale Zekerheid de databanken raadplegen van de werknemers die een artistieke, artistiek-technische of artistiek-ondersteunende functie uitoefenen of een activiteit die onder het materiële toepassingsgebied van de gecoördineerde wet van 10 mei 2015 betreffende de uitoefening van de gezondheidszorgberoepen valt.
De Rijksdienst voor Sociale Zekerheid verwerkt de volgende persoonsgegevens en categorieën van persoonsgegevens van de werknemer:
- de naam;
- de voornaam;
- het geslacht;
- de geboortedatum;
- de taal;
- het identificatienummer van de sociale zekerheid INSZ (rijksregisternummer of nummer in het BIS-register);
- het adres;
- het e-mailadres;
- het telefoonnummer;
- de categorieën van gegevens betreffende de uitgevoerde activiteit binnen het paritair comité voor het vermakelijkheidsbedrijf (PC 304) of het paritair comité voor gezondheidsinrichtingen en diensten (PC 330) en van de publieke zorgsector.
De verwerking van deze gegevens is noodzakelijk voor de adequate uitoefening van de wettelijke opdrachten van de Rijksdienst van Sociale Zekerheid.
Deze persoonsgegevens evenals de categorieën van persoonsgegevens worden bewaard gedurende een periode die niet langer is dan de verjaringstermijn voor de erkenning van de rechten van de flexi-jobwerknemer of voor de vorderingen tot terugvordering van onverschuldigde betalingen.
De in het derde lid vermelde persoonsgegevens en categorieën van persoonsgegevens worden geschrapt na het verstrijken van de verjaringstermijn, bedoeld in het vijfde lid.
De Rijksdienst voor Sociale Zekerheid is verantwoordelijk voor de naleving van het in artikel 2 bepaalde materiële toepassingsgebied.]1
----------
(1)<Ingevoegd bij W 2022-12-26/01, art. 149, 011; Inwerkingtreding : 01-01-2023>
Afdeling 3. - Wijzigingen inzake het arbeidsrecht [1 betreffende de uitoefening van een flexi-job]1
```

### annual-holidays-laws-1971 p-936e0c5bb5e3dd7f9fde7d2c (context by lk-3c4cda48-264d-4540-9200-07570b9f7052)

```text
Art. 8. De algemene toepassingsmodaliteiten van bovenstaande bepalingen worden bij koninklijk besluit bepaald.
De Koning kan de beslissingen algemeen verbindend verklaren die door een paritair orgaan getroffen zijn en waarbij worden aangenomen hetzij modaliteiten voor de verdeling van de vakantie hetzij een periode of data van de vakantie die afwijken van deze, op grond van voorgaand lid, vastgesteld.
HOOFDSTUK III- Vakantiegeld.
```

### annual-holidays-laws-1971 p-567b0b5bb6ff7c0d176ee65a (cited by lk-3c4cda48-264d-4540-9200-07570b9f7052)

```text
Art. 9.[1 § 1.]1 (Het bedrag van het vakantiegeld wordt door de Koning vastgelegd, na advies van de Nationale Arbeidsraad en van het bevoegde Beheerscomité, onder de vorm van een percentage van de bezoldigingen van het vakantiedienstjaar, die als basis gediend hebben voor de berekening van de verschuldigde bijdrage voor de samenstelling van bedoeld vakantiegeld, eventueel vermeerderd door een fictieve bezoldiging voor de inactiviteitsdagen die met (dagen normale werkelijke arbeid) gelijkgesteld zijn.) <W 2001-05-22/36, art. 5, 019; Inwerkingtreding : 01-01-2001> <KB 2002-11-05/43, art. 12, 022; Inwerkingtreding : 01-01-2003>
Voor de hoofdarbeiders, (met uitzondering van de personen onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hen geleverde artistieke prestaties en/of de door hen geproduceerde artistieke werken,) de zeevarende officieren en daarmede gelijkgestelde personen (...), mag de Koning in de door Hem bepaalde gevallen en onder de door Hem vastgestelde voorwaarden een andere basis of wijze van berekening voorschrijven dan deze welke bepaald zijn bij het vorig lid. <W 2001-05-22/36, art. 5, 019; Inwerkingtreding : 01-01-2001> <W 2002-12-24/31, art. 176, 023; Inwerkingtreding : 01-07-2003>
De rechthebbenden van een overleden (hoofdarbeider) (,behalve wanneer het gaat om een persoon onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hem geleverde artistieke prestaties en/of de door hem geproduceerde artistieke werken,) kunnen onmiddellijk betaling vragen van elk vakantiegeld verworven gedurende het lopend dienstjaar en van dat verworven gedurende het verlopen dienstjaar, indien ze hem nog niet werden uitbetaald. <W 1998-02-22/43, art. 187, 013; Inwerkingtreding : 13-03-1998> <W 2002-12-24/31, art. 176, 023; Inwerkingtreding : 01-07-2003>
[1 § 2. In afwijking van § 1, wordt het vakantiegeld van de gelegenheidsarbeiders, in de zin van artikel 31ter, tweede lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot her-ziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, van de werkgevers die onder het paritair comité voor het hotelbedrijf ressorteren of die onder het paritair comité voor de uitzendarbeid ressorteren, wanneer de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf, berekend overeenkomstig artikel 41bis van het voornoemd koninklijk besluit van 28 november 1969 [2 en wordt het flexivakantiegeld als bedoeld in artikel 3, 6°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, bepaald overeenkomstig artikel 5, § 3, van dezelfde wet]2.]1
----------
(1)<W 2014-04-25/77, art. 33, 032; Inwerkingtreding : 01-10-2013>
(2)<W 2015-11-16/05, art. 22, 034; Inwerkingtreding : 01-12-2015>
```

### annual-holidays-laws-1971 p-6d0d6f6dd9798d7c19cdc3a6 (context by lk-3c4cda48-264d-4540-9200-07570b9f7052)

```text
Art. 9bis. <W 2002-12-24/31, art. 169, 023; Inwerkingtreding : 10-01-2003> De Koning bepaalt de personen aan wie het vakantiegeld van een overleden arbeider of leerling-arbeider wordt uitbetaald, de volgorde waarin die personen dat voordeel kunnen genieten, alsmede de na te leven vormvereisten voor het verkrijgen van kwestieuze betaling en de termijn waarin de eventuele aanvraag moet worden ingediend.
```

### annual-holidays-art-18-amendment-act-2026-02-11 p-291e9791249c92294d6d7a17 (context by lk-75efdd4b-0fdb-4355-930b-32f15deacb75)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
```

### annual-holidays-art-18-amendment-act-2026-02-11 p-d0e6e0096930af045ef0dd1f (cited by lk-75efdd4b-0fdb-4355-930b-32f15deacb75)

```text
Art. 2. In artikel 18, § 3, tweede lid, van de wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971, vervangen bij de wet van 22 mei 2001, worden de woorden "Deze bijdrage bedraagt 6 %" vervangen door de woorden "Deze bijdrage bedraagt 10 %".
```

### annual-holidays-art-18-amendment-act-2026-02-11 p-0235f0f23670132d46003379 (cited by lk-75efdd4b-0fdb-4355-930b-32f15deacb75)

```text
Art. 3. Deze wet heeft uitwerking met ingang van 1 januari van het vakantiejaar 2026, op basis van de gegevens betreffende het vakantiedienstjaar 2025.
```

### annual-holidays-art-18-amendment-act-2026-02-11 p-911527d279f57b8f0526d099 (context by lk-75efdd4b-0fdb-4355-930b-32f15deacb75)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken. - 1257 Integraal Verslag : 29 januari 2026
```

### annual-holidays-art-18-amendment-act-2026-02-11 p-85792fabfe9e0b05cd28b9e9 (context by lk-75efdd4b-0fdb-4355-930b-32f15deacb75)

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
Dossiernummer : 2026021105
Naar boven
Naar boven
```

### annual-holidays-art-18-amendment-act-2026-02-11 p-0e4c9a2b1142a11778d82be8 (cited by lk-75efdd4b-0fdb-4355-930b-32f15deacb75)

```text
Titel
2026001422
11 FEBRUARI 2026. - Wet tot wijziging van artikel 18, § 3, tweede lid, van de wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 26 februari 2026
Nummer: 2026001422
bladzijde: 11986
Dossiernummer: 2026-02-11/05
Inwerkingtreding : 1 januari 2026
Deze tekst wijzigt de volgende tekst:
1971062850
```

### annual-holidays-art-18-amendment-act-2026-02-11 p-c88970572d1529d423dabb79 (context by lk-75efdd4b-0fdb-4355-930b-32f15deacb75)

```text
Inhoudstafel
```

### employment-contracts-act-1978 p-93573d772f2e6fac88e0339b (context by lk-75efdd4b-0fdb-4355-930b-32f15deacb75)

```text
Art. 48.
<Opgeheven bij W 2013-12-26/08, art. 28, 080; Inwerkingtreding : 01-01-2014>
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978 p-8be670a9a4bfd16086a6af7f (cited by lk-75efdd4b-0fdb-4355-930b-32f15deacb75)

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

### employment-contracts-act-1978 p-14098c14dd502a9c0e98ccc2 (cited by lk-75efdd4b-0fdb-4355-930b-32f15deacb75)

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

### employment-contracts-act-1978 p-00f7f97073566f20f03da580 (cited by lk-75efdd4b-0fdb-4355-930b-32f15deacb75)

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

### employment-contracts-act-1978 p-d3080e58279770367262458f (context by lk-75efdd4b-0fdb-4355-930b-32f15deacb75; excerpt; retrieve the complete passage with source.passages)

```text
[6 4� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
De aanplakking kan worden vervangen door een geschreven kennisgeving aan ieder werkloos gestelde werknemer, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2� [6 , 3� en 4�]6, bedoelde vermeldingen aangeven.
[2 Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(In deze mededeling vermeldt de werkgever daarenboven de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen.) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(� 2bis. Dezelfde dag van de bij � 1, tweede lid, 1�, en van de bij � 2, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een stelsel van gedeeltelijke arbeid rechtvaardigen.) <KB254 1983-12-31/49, art. 2, D, 007>
� 3. De in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid kan worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan ��n arbeidsweek per twee weken omvat. Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een volledige schorsing of een nieuwe regeling van gedeeltelijke arbeid kan ingaan. De Koning kan, na advies van het bevoegde paritair comit� of van de Nationale Arbeidsraad, van deze bepaling afwijken, wanneer wegens uitzonderlijke omstandigheden de regeling van gedeeltelijke arbeid onvermijdelijk voor een langere duur dan drie maanden moet worden ingevoerd.
(Wanneer de regeling van gedeeltelijke arbeid minder dan ��n arbeidsweek per twee weken omvat, moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, wordt de duur van de regeling van gedeeltelijke arbeid geregeld door de bepalingen van � 2 die van toepassing zijn op de volledige schorsing van de uitvoering van de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van � 1.) ((De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermijn vastleggen voor deze regeling van gedeeltelijke arbeid.)) <W 1990-12-29/30, art. 147, 021; Inwerkingtreding : 1991-01-19> <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
Wanneer de in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of ��n arbeidsweek per twee weken omvat, kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden.
(� 3bis. De Koning kan bepalen wat voor de toepassing van dit artikel en de uitvoeringsbesluiten ervan onder het opnieuw invoeren gedurende een volledige arbeidsweek van de regeling van volledige arbeid, wordt verstaan.) <W 1989-12-22/31, art. 151, 019; Inwerkingtreding : 09-01-1990>
(� 3ter. Na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, kan de Koning, per jaar, de duur beperken van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regelingen van gedeeltelijke arbeid, geregeld door of krachtens dit artikel.) <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
(� 3quater. [3 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]3
[4 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]4
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, � 2, eerste lid, of]3 van artikel 50, derde lid.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
� 4. [5 ...]5
� 5. Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van �� 1 of 2 van dit artikel na te leven.
� 5bis. [2 ...]2.
� 6. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aange
[... 1343 more characters]
```

### annual-holidays-royal-decree-1967 p-b7ee548cc312a08296f8ac7e (context by lk-1673d337-3395-40c6-9cfb-76b3098aa811, lk-d903f986-3746-4669-bc38-cacc8d055bae)

```text
Art. 45. Behalve in de gevallen bedoeld bij de artikelen 46 en 47, betaalt de werkgever aan zijn bediende (of aan zijn leerling-bediende) : <KB 1995-05-15/48, art. 7, 019; Inwerkingtreding : 10-12-1995>
op de gewone datum het deel van het vakantiegeld beoogd bij artikel 38, 1°, en/of met de andere commissiegelden der maand waarin de hoofdvakantie ingaat, het deel bedoeld bij artikel 39, eerste lid;
wanneer de hoofdvakantie wordt verleend, het deel van het vakantiegeld bedoeld bij artikel 38, 2°, (en/of artikel 39, derde lid.) <KB 1993-12-23/46, art. 2, 017; Inwerkingtreding : 20-05-1990>
```

### annual-holidays-royal-decree-1967 p-774c94e04414badb26e18144 (cited by lk-1673d337-3395-40c6-9cfb-76b3098aa811, lk-d903f986-3746-4669-bc38-cacc8d055bae)

```text
Art. 46.<W 2006-12-27/30, art. 179, 043; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187> § 1. Wanneer een bediende of de leerling-bediende onder de wapens geroepen wordt of wanneer de beroepsloopbaanonderbreking zoals bepaald bij artikel 100 van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt, of wanneer een periode van tijdskrediet zoals bepaald in artikel 3, § 1, 1°, van de collectieve arbeidsovereenkomst nr. 77bis van 19 december 2001 in vervanging van de collectieve arbeidsovereenkomst nr 77 van 14 februari 2001 tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en vermindering van de arbeidsprestaties tot een halftijdse betrekking, zoals beoogd in artikel 103bis van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt of wanneer zijn contract een einde neemt, betaalt zijn werkgever hem, bij zijn vertrek, 15,34 pct. der bij hem tijdens het lopend vakantiedienstjaar verdiende brutowedde, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
Heeft de bediende of de leerling-bediende de op vorig dienstjaar betrekking hebbende vakantie nog niet genoten, dan betaalt de werkgever hem bovendien 15,34 pct. der bij hem tijdens dat vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
De vorige leden zijn ook van toepassing op de bedienden tewerkgesteld in het kader van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
[6 § 1/1. Voor de betaalde voetbalspelers die gebonden zijn door een arbeidsovereenkomst volgens de wet van 24 februari 1978 betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars wordt het enkel vertrekvakantiegeld en het dubbel vertrekvakantiegeld als volgt berekend:
1° Het enkel vertrekvakantiegeld is gelijk aan de helft van:
- Voor het vast gedeelte van de wedde: per werkelijk gepresteerde of ermee gelijkgestelde maand in de loop van het vakantiejaar bij de huidige werkgever een toeslag gelijk aan 1/12 van 100 pct. van de normaal verdiende vaste brutowedde van de maand van vertrek;
- Voor het veranderlijk gedeelte van de wedde: per gepresteerde of daarmee gelijkgestelde maand tijdens het vakantiejaar bij de huidige werkgever een toeslag van 1/12 van de volledige contractuele of overeengekomen bruto winstpremie van de eerste ploeg in de Belgische nationale competitie van toepassing op de eerste competitiewedstrijd van het nieuwe seizoen in het vakantiedienstjaar, ongeacht het feit of de speler effectief aan deze wedstrijd heeft deelgenomen. In geval de betaalde voetbalspeler op dat ogenblik niet in dienst was van de huidige werkgever dient de berekening te gebeuren op de eerste normale verschuldigde winstpremie.
Het enkel vertrekvakantiegeld bedraagt echter minimum 1/12 van het minimumloon voor betaalde voetbalspelers.
In geval van onvolledige prestaties tijdens een maand gebeurt de berekening pro rata de werkelijke gepresteerde of gelijkgestelde dagen in de loop van die maand.
2° Het bedrag van het dubbel vertrekvakantiegeld is gelijk aan het bedrag van het enkel vertrekvakantiegeld.]6
§ 2. In de in § 1 bedoelde gevallen overhandigt de werkgever aan de bediende of aan de leerling-bediende voor elk dezer vakantiedienstjaren een attest, met vermelding van :
1° de periode gedurende welke de bediende of de leerling-bediende bij hem in dienst was en eventueel de gelijkgestelde periode;
2° de overeengekomen arbeidsduur en, in voorkomend geval zowel de wijziging(en), zoals bedoeld in § 3;
3° de brutobedragen van het uitgekeerde enkel en dubbel vakantiegeld en, in voorkomend geval de periodes waarop deze bedragen betrekking hebben;
4° de bijdragen betaald door de werkgever op de aangegeven bedragen in toepassing van artikel 23bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;
5° in voorkomend geval het aantal vakantiedagen die door de bediende reeds werden opgenomen en het regime waarin hij deze vakantiedagen heeft opgenomen.
[3 6° de brutobedragen van het uitbetaald aanvullend vakantiegeld;
7° het aantal dagen aanvullende vakantie reeds opgenomen door de bediende en het arbeidsstelsel waarin deze vakantiedagen werden opgenomen;]3
[7 8° het aantal overgedragen vakantiedagen krachtens artikel 64, 1°/1;]7
[8 9° het gedeelte van het vakantiegeld dat overeenkomt met het normale loon van de vakantiedagen is een voorafbetaling voor bij een andere werkgever op te nemen vakantie. De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen. In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.]8
```

### annual-holidays-royal-decree-1967 p-bd9b0845db93614fff882821 (cited by lk-1673d337-3395-40c6-9cfb-76b3098aa811, lk-d903f986-3746-4669-bc38-cacc8d055bae)

```text
Wat de bediende interimaris betreft bedoeld bij artikel 3, 3°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, dient het attest met betrekking tot de jaarlijkse vakantie slechts afgeleverd bij het einde van het vakantiedienstjaar; indien zijn laatste tewerkstelling in hoedanigheid van interimaris echter voorkomt voor het einde van het vakantiedienstjaar, dient het attest hem afgeleverd bij het einde van deze tewerkstelling.
§ 3. [5 Wanneer een bediende, die tewerkgesteld is bij een zelfde werkgever, zijn gemiddeld aantal te presteren uren per week verlaagt, behandelt deze werkgever, met de uitbetaling van de maand december van het vakantiejaar, de betaling van het vakantiegeld zoals vermeld in de volgende leden.
De werkgever betaalt de bediende het enkel vakantiegeld met betrekking tot de niet opgenomen vakantiedagen. Dit enkel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking, verminderd met het enkel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt.
De werkgever betaalt eveneens met de uitbetaling van de maand december van het vakantiejaar, het dubbel vakantiegeld. Dit dubbel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen, verminderd met het dubbel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt.]5
De vaste eindejaarpremies worden niet in aanmerking genomen, dit wil zeggen de premies waarvan de toekenning niet gekoppeld is aan een beoordeling van de prestaties van de bediende, aan zijn productiviteit, aan het resultaat van de onderneming of van een afdeling ervan of aan ieder criterium dat de betaling ervan onzeker en wisselend maakt.
[1 De vorige leden zijn niet van toepassing op de maatregelen voor arbeidsduurverkorting vermeld in de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis [2 en op de maatregelen inzake arbeidsduurvermindering zoals [4 bedoeld in hoofdstuk II/1 van Titel III van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten]4.]2]1
----------
(1)<KB 2009-12-30/06, art. 9, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2012-03-04/15, art. 3, 047; Inwerkingtreding : 01-02-2011>
(3)<KB 2012-06-19/03, art. 3, 048; Inwerkingtreding : 01-04-2012>
(4)<KB 2013-08-30/31, art. 7, 051; Inwerkingtreding : 01-01-2012>
(5)<KB 2013-11-07/26, art. 1, 052; Inwerkingtreding : 01-01-2014>
(6)<KB 2022-11-23/02, art. 1, 062; Inwerkingtreding : 01-01-2022; Opheffing : 01-01-2023>
(7)<KB 2023-02-08/08, art. 3, 063; Inwerkingtreding : 01-01-2023>
(8)<KB 2023-09-28/06, art. 1, 064; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-4eb1c4824bccd0468c942afe (context by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
Art. 47. Het dagelijks bedrag der fictieve wedde voor met (dagen normale werkelijke arbeid) gelijkgestelde dagen van arbeidsonderbreking is gelijk aan de aan de bediende (of aan de leerling-bediende) verschuldigde dagelijkse wedde op het ogenblik dat de tot gelijkstelling aanleiding gevende gebeurtenis zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995> <KB 2001-06-10/60, art. 27, 034; Inwerkingtreding : 01-01-2003>
Voor de bedienden wier wedde evenwel volledig veranderlijk is (provisies, premiën, percenten, kortingen, enz.), is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde die effectief verdiend werd in de loop der twaalf maanden die voorafgaan aan de maand waarin de gebeurtenis die tot gelijkstelling aanleiding geeft, zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995>
Is de bediende minder dan twaalf maanden werkzaam geweest bij de werkgever die hem op het ogenblik van de tot gelijkstelling aanleiding gevende gebeurtenis in dienst heeft, dan is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde bij deze werkgever verdiend gedurende de maanden die de maand voorafgaan waarin de tot gelijkstelling aanleiding gevende gebeurtenis zich voorgedaan heeft.
Voor de bedienden wier wedde slechts voor een gedeelte veranderlijk is, worden voor het vast gedeelte de bepalingen van het eerste lid van dit artikel toegepast en voor het veranderlijk gedeelte de bepalingen van het tweede en het derde lid, onder voorbehoud van andere bepalingen die bij collectieve overeenkomst worden getroffen.
```

### social-security-principles-act-1981 p-d48fdc9b893a024b32ece90c (context by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
Art. 23.De sociale zekerheidsbijdragen worden berekend op basis van het loon van de werknemer.
Het begrip loon wordt bepaald bij artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers. Evenwel kan de Koning het aldus bepaalde begrip, bij een in Ministerraad overlegd besluit, verruimen of beperken. (De voordelen zoals bedoeld in hoofdstuk II van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008, en in Titel XIII, Enig Hoofdstuk " Invoering van een stelsel van niet-recurrente resultaatsgebonden voordelen voor de autonome overheidsbedrijven " van de wet van 24 juli 2008 houdende diverse bepalingen (I) zijn uitgesloten uit het loonbegrip ten belope van het in artikel 38, § 3novies, bepaalde bedrag.) <W 2008-07-24/35, art. 165, 080; Inwerkingtreding : 01-01-2008>
[3 Het flexiloon als bedoeld in artikel 3, 2°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, het flexivakantiegeld als bedoeld in artikel 3, 6°, van dezelfde wet en de netto-vergoedingen voor de overuren in de horecasector, zoals omschreven in artikel 3, 5°, van dezelfde wet, zijn uitgesloten uit het loonbegrip.]3
[4 De bedragen die toegekend worden als mobiliteitsvergoeding overeenkomstig de bepalingen van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding zijn uitgesloten uit het loonbegrip.]4
[5 Het saldo van het mobiliteitsbudget dat overeenkomstig artikel 8, § 3, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget ter beschikking wordt gesteld van de werknemer, wordt uitgesloten uit het loonbegrip.]5
[1 Bij betwisting van de realiteit van de kosten ten laste van de werkgever, dient de werkgever de realiteit van deze kosten aan te tonen door middel van bewijsstukken of, ingeval zulks niet mogelijk is, door alle andere door het gemeen recht toegelaten bewijsmiddelen, met uitzondering van de eed.
Bij gebreke aan bewijskrachtige gegevens aangeleverd door de werkgever, kan de Rijksdienst voor sociale zekerheid, op voorstel van de bevoegde inspectiediensten die de werkgever gehoord hebben, ambtshalve een bijkomende aangifte uitvoeren, rekening houdende met alle nuttige inlichtingen waarover hij beschikt.]1
Bij wet kan het loon echter voor het geheel van de sociale zekerheid of voor één of meer regelingen ervan of voor bepaalde categorieën van werknemers worden aangepast door toepassing van een coëfficiënt, die rekening houdt met het belang van de factor arbeid in het geheel van de produktiekosten. Het loon kan ook geheel of gedeeltelijk worden vervangen door een andere basis van berekening op grond van de aangewende produktiefaktoren in de onderneming of de resultaten ervan.
(De bijdragen bedoeld in artikel 38, § 2, 1° tot 4° en [2 § 3, 1° of 2° of 3°]2 worden met het oog op de verdeling onder de regelingen en takken bedoeld in artikel 21, § 2 samengevoegd tot een globale bijdrage, met uitzondering van de patronale sociale zekerheidsbijdragen [6 , met uitzondering van de patronale sociale zekerheidsbijdragen, berekend op het tweede deel van de vergoeding bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.]6. (...).) <KB 1997-08-08/42, art. 7, 037; Inwerkingtreding : 01-07-1997> <W 2002-12-24/31, art. 217, 059; Inwerkingtreding : 01-01-2005>
----------
(1)<W 2009-12-23/04, art. 65, 087; Inwerkingtreding : 01-01-2010>
(2)<W 2014-04-25/77, art. 50, 106; Inwerkingtreding : 01-01-2015>
(3)<W 2015-11-16/05, art. 15, 113; Inwerkingtreding : 01-12-2015>
(4)<W 2018-03-30/32, art. 21, 128; Inwerkingtreding : 01-01-2018>
(5)<W 2019-03-17/05, art. 21, 132; Inwerkingtreding : 01-03-2019>
(6)<W 2022-10-03/06, art. 25, 144; Inwerkingtreding : 01-01-2023>
```

### social-security-principles-act-1981 p-98d4334e48577c8559e3f01d (cited by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
Art. 23bis.<Ingevoegd bij W 2006-12-27/30, art. 176; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187> § 1. Voor de toepassing van dit artikel dient te worden verstaan onder :
1° bediende : de hoofdarbeider bedoeld in artikel 9 van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971;
2° vertrekvakantiegeld : het vakantiegeld betaald aan een bediende in uitvoering van artikel 46 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
3° enkel vertrekvakantiegeld : het gedeelte van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die de wedden vormen bedoeld bij artikel 46 van het voornoemd koninklijk besluit van 30 maart 1967;
4° dubbel vertrekvakantiegeld : het deel van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die wedden zijn bedoeld bij artikel 46 van voormeld koninklijk besluit van 30 maart 1967.
§ 2. In afwijking van artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is het enkel vertrekvakantiegeld betaald aan een bediende loon in de zin van artikel 23 van deze wet op het moment dat het wordt uitbetaald, met uitzondering van het enkel vertrekvakantiegeld uitbetaald aan [1 1° de bedienden tewerkgesteld in het kader van een overeenkomst bedoeld bij de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers;
2° de bedienden tewerkgesteld als gesubsidieerde contractuele onder de voorwaarden van hoofdstuk 2 van titel III van de programmawet van 30 december 1988;
3° de bedienden tewerkgesteld ter vervanging van de ambtenaren die de loopbaanonderbreking genieten, ingevoerd door de artikelen 99 tot 107 van de herstelwet van 22 januari 1985 houdende sociale bepalingen;
4° de bedienden bedoeld in artikel 9, § 1, artikel 10quater, § 1, en artikel 12, § 1, van de wet van 10 april 1995 betreffende de herverdeling van de arbeid in de openbare sector;
5° de bedienden tewerkgesteld ter vervanging van de personeelsleden bedoeld in artikel 4 van de wet van 19 juli 2012 betreffende de vierdagenweek en het halftijds werken vanaf 50 of 55 jaar in de openbare sector;
6° de gesubsidieerde contractuelen tewerkgesteld onder de voorwaarden van het koninklijk besluit nr. 474 van 28 oktober 1986 tot opzetting van een stelsel van door de Staat gesubsidieerde contractuelen bij sommige plaatselijke besturen;
7° de werknemers tewerkgesteld met toepassing van artikel 60, § 7, van de organieke wet van 8 juli 1976 betreffende de openbare centra voor maatschappelijk welzijn onder de voorwaarden van het koninklijk besluit van 2 april 1998 tot uitvoering van artikel 33 van de wet van 22 december 1995 houdende maatregelen tot uitvoering van het meerjarenplan voor werkgelegenheid.]1
[1 Wanneer de bediende die valt onder de uitzonderingen bedoeld in het eerste lid, vakantie neemt, wordt het normale loon betreffende de vakantiedagen dat door het enkel vertrekvakantiegeld is gedekt, evenwel beschouwd als loon.]1
§ 3. Het enkel vertrekvakantiegeld betaald aan de bediende moet aangegeven worden zowel door de werkgever die het betaalt alsook door de werkgever die de bediende tewerkstelt op het ogenblik van de opname van alle of een gedeelte van de vakantiedagen gedekt door het vertrekvakantiegeld, onder de voorwaarden bedoeld in artikel 21 van wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
§ 4. Zonder afbreuk te doen aan de toepassing van artikel 2, eerste lid, van de wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971, wat de bedienden betreft voor wie de aftrek werd verricht bedoeld bij de artikelen 48 of 49 van het voornoemd koninklijk besluit van 30 maart 1967, zijn de bijdragen verschuldigd op het bedrag van het normaal loon voor de vakantiedagen, verminderd met :
1° het bedrag van het enkel vertrekvakantiegeld dat hierop in mindering werd gebracht;
2° het bedrag waarop reeds bijdragen zijn betaald bij toepassing van artikel 19, § 1, tweede lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het vorig lid zijn niet van toepassing op werknemers [1 die vallen onder de uitzonderingen vermeld in paragraaf 2]1.
§ 5. De in artikel 39 bedoelde inhouding is eveneens van toepassing op het in § 1, 4°, bedoelde deel van het vakantiegeld, met uitzondering van het deel dat overeenstemt met het dubbel vertrekvakantiegeld vanaf de derde dag van de vierde week.
§ 6. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, de bepalingen van dit artikel wijzigen, aanvullen en opheffen.
```

### social-security-principles-act-1981 p-60fb0cad2dc58da9692e1136 (context by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
----------
(1)<W 2015-07-20/13, art. 12, 112; Inwerkingtreding : 01-01-2014>
```

### holiday-royal-decree-2023-09-28 p-c63f90f97839e0e02b7b7316 (context by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
Art. 3. Artikel 49 van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 15 mei 1995, wordt vervangen als volgt:
"De werkgever betaalt de bediende of een leerling-bediende die in de loop van het vakantiedienstjaar werd tewerkgesteld in de hoedanigheid van arbeider of leerling-arbeider het enkel vakantiegeld uit met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt en na de afhouding voorzien bij artikel 15 te hebben gedaan.
Wanneer een bediende of een leerling-bediende in hoedanigheid van arbeider of leerling-arbeider in de loop van het vakantiedienstjaar werd te werk gesteld, betaalt zijn werkgever hem het dubbel vakantiegeld, berekend overeenkomstig de bepalingen van de artikelen 38 of 39, na aftrek van het brutobedrag van het dubbel vakantiegeld dat aan de arbeider door het vakantiefonds betaald werd, na de afhouding voorzien bij artikel 15 te hebben gedaan.
Deze aftrek mag niet meer bedragen dan het vakantiegeld dat door de werkgever die de bediende of de leerling-bediende op het ogenblik van de vakantie in dienst heeft zou verschuldigd geweest zijn indien de arbeider in zijn dienst gewerkt had in hoedanigheid van bediende of van leerling-bediende.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij het vakantiefonds verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door het vakantiefonds betaalde enkel vakantiegeld werd afgetrokken en na de inhouding voorzien bij artikel 15 te hebben gedaan. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
```

### holiday-royal-decree-2023-09-28 p-bfcf92a98e2e2a957f464807 (cited by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
Art. 4. Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023.
```

### holiday-royal-decree-2023-09-28 p-ccb139501b9d650fe25c7ac1 (context by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
Art. 5. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### holiday-royal-decree-2023-02-08 p-a3639e9ff974d419d9b63640 (context by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
Art. 8. In artikel 68 van hetzelfde besluit, laatst gewijzigd bij het koninklijk besluit van 20 december 2019, wordt de bepaling onder 2° vervangen als volgt :
"2° a) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 1° tot en met 4°, 10°, 15°, 18°, 19°, 22° en 24°, en 41, 1° tot en met 4°, 10°, 13°, 15°, 16°, 21° en 23°;
b) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 5° tot en met 9°, 12°, 16° en 23°, en 41, 5° tot en met 9°, 12°, 14° en 22°, tenzij deze oorzaak zich voordoet tijdens de vakantie;".
```

### holiday-royal-decree-2023-02-08 p-c7b4c5d1b66217eff4bef0f5 (cited by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
Art. 9. Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023.
```

### holiday-royal-decree-2023-02-08 p-543f759d35dca2aaa04ad1dd (context by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
Art. 10. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### annual-holidays-royal-decree-1967 p-70a7ce9f545d6f1cfdfd9b95 (context by lk-18ad57c9-a428-46a0-b930-8283186da39b)

```text
Art. 22. Het vakantiegeld wordt uitgekeerd door toedoen van het vakantiefonds waarbij de werkgever is aangesloten voor het betrokken vakantiedienstjaar.
```

### annual-holidays-royal-decree-1967 p-2c9931ca088087dbd3792716 (cited by lk-18ad57c9-a428-46a0-b930-8283186da39b)

```text
Art. 23.<KB 22-6-1979, art. 1> § 1. (Het vakantiegeld wordt aan de arbeider uitgekeerd op het ogenblik dat hij zijn vakantie neemt en, in geval van splitsing van de vakantie naar aanleiding van zijn hoofdvakantie en, dit ten vroegste op 2 mei van het vakantiejaar.) <KB 1997-04-23/50, art. 1, 021; Inwerkingtreding : 01-01-1997>
De werkgever moet de datum van de vakantie, of eventueel van de hoofdvakantie, ten minste zes weken voor het met vakantie gaan mededelen aan het vakantiefonds.
§ 2. In afwijking van § 1, zal in de ondernemingen die ressorteren onder het Paritair Comité van diamantnijverheid en handel het vakantiegeld ter dekking van de vierde vakantieweek aan de handarbeiders worden uitgekeerd op het tijdstip dat deze vakantie genomen wordt.
§ 3. [1 Onverminderd de bijzondere regelen waarin kan worden voorzien door de organieke besluiten der bijzondere vakantiefondsen, wordt het vakantiegeld aan de werknemer via overschrijving uitbetaald.
In afwijking van het eerste lid kan op aanvraag van de werknemer, ingediend met een gewone brief, de betaling ook gebeuren per circulaire cheque of door middel van elk ander internationaal betaalmiddel.
De eventuele uitgiftekosten zijn ten laste van de werknemer.]1
(§ 4. De verplichte vermeldingen die moeten voorkomen in de mededelingszone van de betalingsorders van de Rijksdienst voor jaarlijkse vakantie en de bijzondere vakantiefondsen zijn de naam en voornaam van de rechthebbende, de aard en de periode waarop de betaling betrekking heeft, evenals het referentienummer.) <KB 1997-11-24/48, art. 1, 022; Inwerkingtreding : 01-01-1997>
----------
(1)<KB 2011-02-03/18, art. 1, 046; Inwerkingtreding : 01-01-2011>
```

### annual-holidays-royal-decree-1967 p-3c29d8b7ca7f840b0151338a (context by lk-18ad57c9-a428-46a0-b930-8283186da39b)

```text
Art. 24. <KB 2003-11-09/35, art. 1, 036; Inwerkingtreding : 01-01-2004> In geval van overlijden van de gerechtigde op een vakantiegeld voor arbeider of leerling-arbeider wordt het verschuldigde vakantiegeld uitbetaald in volgende orde :
1° aan de echtgenoot met wie de arbeider of de leerling-arbeider samenleefde op het ogenblik van zijn overlijden;
2° aan de kinderen met wie de arbeider of de leerling-arbeider samenleefde op het ogenblik van zijn overlijden;
3° aan ieder persoon met wie de arbeider of leerling-arbeider samenleefde op het ogenblik van zijn overlijden;
4° aan de persoon die in de verplegingskosten tussengekomen is, beperkt tot het bedrag van de werkelijk gedragen kosten;
5° aan de persoon die de begrafeniskosten heeft betaald, beperkt tot het bedrag van de werkelijk gedragen kosten.
Het verschuldigd vakantiegeld wordt van ambtswege aan de in het eerste lid, 1°, beoogde rechthebbende en, bij ontstentenis van deze, aan de in het eerste lid, 2°, beoogde rechthebbenden uitbetaald. Het bewijs wordt, wat de voorwaarde van samenleving betreft, gehaald uit de informatiegegevens die in het Rijksregister opgenomen en bewaard worden krachtens artikel 3, eerste lid, 5° van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen, behoudens de gevallen waarin uit andere hiertoe aangevoerde bewijsmiddelen blijkt dat de in aanmerking te nemen toestand niet of niet langer meer overeenstemt met voornoemde vermeldingen in het Rijksregister.
De overige hierboven vermelde rechthebbenden die dit vakantiegeld te hunnen voordele wensen te bekomen, richten een aanvraag rechtstreeks tot de Rijksdienst voor jaarlijkse vakantie of het bevoegd Bijzonder vakantiefonds. De aanvraag, gedateerd en ondertekend, wordt opgemaakt op een formulier conform het door het Beheerscomité van de Rijksdienst voor jaarlijkse vakantie, goedgekeurd model. De burgemeester van de gemeente waar de overledene zijn hoofdverblijfplaats had of de burgemeester van de gemeente waar de overledene samenleefde met één der in het eerste lid, 3°, bedoelde personen bevestigt de juistheid van de op dit formulier vermelde gegevens en ondertekent dit mede. De personen bedoeld in het eerste lid, 4° en 5°, kunnen de aanvraag laten ondertekenen door de burgemeester van hun hoofdverblijfplaats.
Op straffe van verval worden de aanvragen tot uitbetaling van het vakantiegeld ingediend binnen een termijn van één jaar. Die termijn gaat in op de dag van het overlijden van de gerechtigde of op de dag van de verzending van de kennisgeving van de beslissing indien dit plaats had na het overlijden.
Wanneer de kennisgeving aan de afzender teruggezonden wordt wegens het overlijden van de gerechtigde, wordt bij ontstentenis van de in het eerste lid, 1° en 2° bedoelde personen, een nieuwe kennisgeving gezonden aan de burgemeester van de gemeente waar de overledene zijn hoofdverblijfplaats had. De burgemeester bezorgt die kennisgeving aan de persoon die, krachtens het eerste lid, voor de uitbetaling van dit vakantiegeld in aanmerking komt.
Afdeling II- Aanvullende vakantie voor jeugdige arbeiders.
```

### annual-holidays-royal-decree-1967 p-2a9119a5c0a42fc353d6778f (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 70. <KB 29-5-1973, art. 1> Indien geen overeenkomst wordt bereikt omtrent de datum van de vakantie en de verdeling ervan, wordt het geschil beslecht door de arbeidsrechtbanken.
TITEL V_ CONTROLE EN SANCTIES.
```

### annual-holidays-royal-decree-1967 p-84b213d8ea46f93aac0dadcf (cited by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 71.Onverminderd de plichten van de officieren van gerechtelijke politie, worden de sociale inspecteurs [1 van de Administratie Toezicht op de Sociale wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]1 belast met het toezicht over de toepassing van de geordende wetten betreffende de jaarlijkse vakantie der loonarbeiders en van de krachtens deze wetten genomen besluiten.
De ondernemingshoofden zijn verplicht op hun verzoek en ter plaatse, alle documenten inzake jaarlijkse vakantie voor te leggen waarvan het bijhouden wordt opgelegd door de wetgeving en reglementering inzake de vereenvoudiging van documenten waarvan het bijhouden wordt opgelegd door de sociale wetgeving.
----------
(1)<KB 2017-06-22/02, art. 8, 055; Inwerkingtreding : 01-07-2017>
```

### annual-holidays-royal-decree-1967 p-86ae03a30f4919ad89c83615 (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 72. De werkgever is verplicht in zijn arbeidsreglement de benaming van het vakantiefonds waarbij hij aangesloten is te vermelden.
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-5def618912b75c0227d1a451 (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 3. Dit besluit is niet van toepassing op de aan een statuut onderworpen werknemers die zijn tewerkgesteld door het Rijk, de provincies, de agglomeraties, de federaties van gemeenten en de gemeenten.
De Koning kan, na advies van de Nationale Arbeidsraad, hetzij eenvoudigweg, hetzij met inachtneming van bepaalde regels, sommige categorieën van personen waarvoor dit besluit geldt aan de toepassing van het geheel of een gedeelte ervan onttrekken.
Hoofdstuk II- Sociale documenten.
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-72b916c29144fce8866a0fd1 (cited by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 4. § 1. De sociale documenten waarvan het bijhouden door dit besluit is opgelegd, zijn de volgende:
1. (het algemeen personeelsregister en het speciaal personeelsregister;) <W 2003-01-24/33, art. 2, 011; Inwerkingtreding : 01-01-2003>soneelsregister;
2. de individuele rekening (, hetzij in papieren vorm, hetzij in elektronische vorm " ingevoegd na " rekening). <W 2007-06-03/81, art. 23, 014; Inwerkingtreding : 02-08-2007>
(§ 1bis. De Koning kan de werkgevers, die de gegevens zoals door Hem bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, moeten mededelen aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, vrijstellen van de verplichting om een algemeen personeelsregister bij te houden voor de werknemers wier gegevens medegedeeld worden.) <W 2003-01-24/33, art. 2, 011; Inwerkingtreding : 01-01-2003>
(§ 2. Wordt bovendien beschouwd als sociaal document waarvan het bijhouden voorgeschreven is door dit besluit, het aanwezigheidsregister dat moet worden bijgehouden in de bedrijfstakken of de categorieën van ondernemingen bepaald door de Koning bij een in Ministerraad overlegd besluit.
De Koning bepaalt eveneens bij een in Ministerraad overlegd besluit welke personen ertoe gehouden zijn een aanwezigheidsregister bij te houden, alsmede de werknemers die erin vermeld zullen moeten worden.) <W 1999-03-26/30, art. 79, 008; Inwerkingtreding : 01-01-1999>
§ 3. (Wordt eveneens beschouwd als sociaal document waarvan het bijhouden voorgeschreven is door dit besluit, het register voor werktijdregeling dat moet worden bijgehouden in de bedrijfstakken of de categorieën van ondernemingen bepaald door de Koning bij een besluit vastgesteld na overleg in de Ministerraad.
De Koning bepaalt eveneens bij een besluit vastgesteld na overleg in de Ministerraad welke personen ertoe gehouden zijn een register voor werktijdregeling bij te houden, alsmede de werknemers die erin vermeld zullen moeten worden.) <Hersteld bij W 2007-03-01/37, art. 77, 013; Inwerkingtreding : 24-03-2007>
(§ 4. De Koning bepaalt de sociale documenten die moeten worden bijgehouden in het kader van de tewerkstelling van werknemers die verbonden zijn door een PWA-arbeidsovereenkomst alsook de persoon die deze documenten zal moeten bijhouden.) <W 1999-04-07/32, art. 26, 009; Inwerkingtreding : 01-01-2000>
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-17b6e326d25be2b03f625f9d (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 5. De Koning bepaalt de inhoud van de sociale documenten, hun vorm, het tijdstip waarop zij moeten worden opgemaakt en aangevuld, het tijdperk gedurende hetwelk zij dienen te worden bewaard, de plaats waar zij moeten worden opgeborgen en bewaard en elke andere modaliteit voor het bijhouden van deze documenten.
Hij bepaalt ook de documenten waarvan een afschrift aan de werknemers dient te worden bezorgd, de gezette tijden waarop en de termijnen waarbinnen dat afschrift moet worden bezorgd.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-5b0c28523eb570fd9637a451 (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 13. Het begrip loon wordt voor de toepassing van deze afdeling, bepaald door artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-df747e3f5b484d582ef896da (cited by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 14. De individuele rekening vermeldt voor de werkgever:
1° de naam, voornaam en woonplaats of de maatschappelijke naam en zetel en, in voorkomend geval, de benaming waaronder de werkgever zich tot het publiek richt;
2° het nummer waaronder hij in België ingeschreven is bij een instelling belast met de inning van de bijdragen voor sociale zekerheid;
3° het nummer van inschrijving bij de Rijksdienst voor jaarlijkse vakantie of bij een bijzonder vakantiefonds en de benaming ervan;
4° de benaming van de verzekeringsinstelling waarbij de werkgever tegen arbeidsongevallen verzekerd is, en het nummer van de verzekeringspolis;
5° het nummer van inschrijving bij een kinderbijslagfonds en de benaming ervan;
6° de benaming van het erkend sociaal secretariaat van werkgevers waarbij de werkgever eventueel aangesloten is, en het nummer van aansluiting;
7° de benaming van het bevoegde paritair comité en, eventueel, van het bevoegde paritair subcomité.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-a12d2c38de2088a7bc91a091 (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 15. (§ 1.) De individuele rekening vermeldt voor de werknemer: <KB 2003-06-26/43, art. 1, 010 ; Inwerkingtreding : 25-10-2002>
1° de naam en voornaam;
2° de geboortedatum;
3° het geslacht;
4° de woonplaats;
5° de burgerlijke staat;
6° het aantal personen die fiscaal ten laste zijn;
7° het nummer van de individuele pensioenrekening bij de Algemene Spaar- en Lijfrentekas (voor de individuele rekeningen die worden opgesteld voor de prestaties van het jaar 2003 en van de daaropvolgende jaren, wordt dit nummer vervangen door het identificatienummer van de sociale zekerheid van de werknemer, bedoeld in artikel 1, 4° van het voormeld koninklijk besluit van 18 december 1996;) <KB 2003-02-25/31, art. 7, 009; Inwerkingtreding : 01-01-2003>
8° het nummer van inschrijving in het personeelsregister;
9° de juridische aard van de overeenkomst;
10° het nummer van de leerovereenkomst erkend door de Minister bevoegd voor de voortdurende vorming van de middenstand, of van de leerovereenkomst gesloten onder toezicht van het Paritair Comité voor de diamantnijverheid en -handel;
11° (de functie die hij hoofdzakelijk uitoefent bij de werkgever, evenals de titel, rang, hoedanigheid of categorie van de arbeid van de werknemer, of de beknopte kenmerken of omschrijving van de arbeid;) <KB 2001-10-02/30, art. 1, 007; Inwerkingtreding : 01-01-2002>
12° de beroepskwalificatie die hem door de werkgever wordt toegekend, overeenkomstig de beschikkingen van de collectieve arbeidsovereenkomsten tot vaststelling van de arbeids- en loonsvoorwaarden, of overeenkomstig de bepalingen van de besluiten waarbij forfaitaire lonen worden bepaald voor de toepassing van de wetgeving op de sociale zekerheid;
13° de aanvangsdatum van de tewerkstelling;
14° de datum van de beëindiging van de overeenkomst.
(15° de plaats van het werk; indien het werk niet op een vaste plaats of hoofdzakelijk op een vaste plaats verricht wordt, de vermelding dat de werknemer zijn arbeid op verschillende plaatsen verricht;) <KB 2001-10-02/30, art. 1, 007; Inwerkingtreding : 01-01-2002>
(16° het aanvangsbedrag, de overige bestanddelen en de periodiciteit van de betalingen van het loon waarop de werknemer recht heeft.) <KB 2001-10-02/30, art. 1, 007; Inwerkingtreding : 01-01-2002>
(§ 2. In de uitzendbureaus zijn de werkgevers vrijgesteld, voor het personeel dat ze tewerkstellen in de hoedanigheid van uitzendkracht, van de verplichting tot het vermelden van de gegevens opgesomd in § 1, 11° en 15°.) <KB 2003-06-26/43, art. 1, 010 ; Inwerkingtreding : 25-10-2002>
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-3a0542255d9c3f88498beefe (cited by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 16. De individuele rekening vermeldt betreffende de sommen betaald of verschuldigd aan de werknemer:
§ 1. per uitbetalingsperiode:
1° de uitbetalingsperiode;
2° het aantal dagen waarop werkelijk arbeid verricht werd;
3° het aantal dagen van gewone activiteit waarop de werknemer geen arbeid heeft verricht en die als arbeidsdagen beschouwd of met arbeidsdagen gelijkgesteld worden voor de aangifte aan een instelling belast met de inning van de bijdragen voor sociale zekerheid, en de reden van de inactiviteit;
4° het aantal dagen van gewone activiteit waarop de werknemer geen arbeid heeft verricht en die niet als arbeidsdagen beschouwd noch met arbeidsdagen gelijkgesteld worden voor de aangifte aan een instelling belast met de inning van de bijdragen voor sociale zekerheid, en de reden van de inactiviteit;
5° de loonbestanddelen:
a. het bedrag van het basisloon, ongeacht de toegepaste meeteenheid, zoals: uur, dag, week, maand, stuk, prestatie;
b. de toegepaste meeteenheid van het loon en het aantal eenheden;
c. het aantal normale arbeidsuren, namelijk deze waarvoor geen verhoging van het loon verschuldigd is krachtens artikel 29 van de arbeidswet van 16 maart 1971;
d. het aantal arbeidsuren per dag, indien dit aantal nodig is om de verhoging van het loon te berekenen verschuldigd krachtens artikel 29 van de arbeidswet van 16 maart 1971;
e. het aantal uren waarvoor een verhoging van het loon wordt betaald, ingedeeld volgens de toegepaste verhogingspercentages;
(ebis. het aantal uren waarvoor de betaling van het gewone loon uitgesteld wordt krachtens artikel 9bis,§1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.) <KB 1984-01-20/35,art. 1,1°, 002>
f. voor de andere loonbestanddelen, met inbegrip van onder meer voordelen, vergoedingen en premies die als tegenprestaties voor verrichte arbeid verschuldigd zijn: alle elementen die nodig zijn om elk van deze loonbestanddelen te berekenen. Deze bestanddelen moeten vermeld worden ongeacht de reden waarom ze verschuldigd zijn, zoals kort verzuim, feestdagen, gewaarborgd week- en maandloon, jaarlijkse vakantie, of als vergoeding wegens beëindiging van de overeenkomst, dertiende maand, eindejaarspremie, voordelen ter aanvulling van de uitkeringen voor sociale zekerheid en van de vergoedingen inzake arbeidsongevallen en beroepsziekten ,(de sommen betaald op basis van artikel 9bis,§1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers) <KB 1984-01-20/35, art. 1, 2°, 002>;
g. de opsomming van de voordelen in natura die als loon verstrekt worden, alsmede het bedrag waarop ze geraamd worden;
h. de forfaitaire lonen of de dagelijkse minimumlonen die voor de berekening van de bijdragen voor sociale zekerheid in aanmerking genomen zijn;
6° de verschillende sommen die worden verkregen uit elk van de loonbestanddelen of bedragen bedoeld in 5°, met vermelding van de aard ervan;
7° de volgende gegevens voor de berekening van het bedrag van het loon en van elk ander bedrag dat aan de werknemer verschuldigd is:
a. het totaal van de bedragen waarop de bijdragen voor sociale zekerheid moeten berekend worden;
b. het totaal van de forfaitaire lonen of van de minimumlonen waarop de bijdragen voor sociale zekerheid moeten berekend worden;
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-ea8259e6e30475c7a8f416f4 (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
c. de begrensde bedragen voor de berekening van de bijdragen voor sociale zekerheid;
d. het bedrag van de werknemersbijdrage voor sociale zekerheid;
e. de belastbare bedragen waarop geen bijdragen voor sociale zekerheid moeten berekend worden;
f. het belastbaar bedrag;
g. het bedrag van de bedrijfsvoorheffing;
h. het bedrag van het loon en van elke andere som, na aftrek van de bijdrage voor sociale zekerheid en van de bedrijfsvoorheffing;
i. het bedrag van de raming van de voordelen in natura;
j. de afzonderlijke bedragen van de beslagleggingen, overdrachten en van de andere in mindering gebrachte sommen, alsmede de reden ervan;
k. het bedrag in geld dat aan de werknemer moet betaald worden;
8° de reden en het bedrag van elke betaling die de werkgever aan de werknemer heeft gedaan, hetzij ingevolge zijn dienstbetrekking, zoals de vergoeding voor reis- of verblijfskosten of het sociaal abonnement, hetzij buiten elke wettelijke of contractuele verplichting om, zoals de gratificaties, zelfs indien deze ter gelegenheid van zekere gebeurtenissen verleend werden.
§ 2. per kwartaal:
1° het aantal dagen waarop werkelijk arbeid verricht werd;
2° het aantal dagen van inactiviteit bedoeld in § 1, 3° en 4°, ingedeeld volgens de redenen van de inactiviteit;
3° het totaal van de bedragen en eventueel van de forfaitaire lonen of van de minimumlonen waarop de bijdragen voor sociale zekerheid moeten berekend worden;
4° de begrensde bedragen voor de berekening van de bijdragen voor sociale zekerheid;
5° het bedrag van de werknemersbijdrage voor sociale zekerheid.
Onder kwartaal, wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in éénzelfde kalenderkwartaal is gelegen. Wanneer de laatste dag van deze periode onmiddellijk wordt gevolgd door één of meer normale rustdagen wordt de rustdag die geen zondag is, mede in aanmerking genomen.
§ 3. jaarlijks:
1° het totaal van de bedragen waarop de bijdragen voor sociale zekerheid moeten berekend worden;
2° de begrensde bedragen voor de berekening van de bijdragen van sociale zekerheid;
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-9020382b12299dc8f6b69df4 (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 24. De werkgever mag de sociale documenten in elke reproductievorm bewaren, op voorwaarde dat ze goed leesbaar zijn en dat de gebruikte reproductievorm een doelmatig toezicht toelaat.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-16f6336fd88748af33b6cab1 (cited by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 25.<KB 2002-11-29/36, art. 3, 008; Inwerkingtreding : 01-09-2002> De werkgever bewaart gedurende vijf jaar (het algemeen personeelsregister en het speciaal personeelsregister), de speciale personeelsregisters, de individuele rekeningen en de bijlagen ervan, de overeenkomsten voor tewerkstelling van studenten, de overeenkomsten voor tewerkstelling van huisarbeiders [1 , de overeenkomst over de mobiliteitsvergoeding met toepassing van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding, de overeenkomst over het mobiliteitsbudget met toepassing van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget]1 en de beroepsinlevingsovereenkomsten. <KB 2003-02-25/31, art. 8, 009; Inwerkingtreding : 01-01-2003>
----------
(1)<KB 2019-07-17/01, art. 6, 011; Inwerkingtreding : 08-08-2019>
HOOFDSTUK IV. - ALGEMENE EN SLOTBEPALINGEN.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-d8f272d4fbaa418ee716ab8f (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 26. De sociale documenten voorgeschreven door de wet van 26 januari 1951 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving is opgelegd, gewijzigd bij de wet van 28 mei 1953, worden bewaard overeenkomstig de bepalingen van dit besluit.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-11a0feade35936e78276a286 (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 18. De werkgever moet de individuele rekeningen bijhouden ofwel:
1° op het adres waaronder hij in België ingeschreven is bij een instelling belast met de inning van de bijdragen voor sociale zekerheid;
2° op één van de plaatsen van het werk;
3° in zijn woonplaats of op de maatschappelijke zetel indien deze in België gevestigd zijn; bij gebreke hiervan, in de in België gelegen woonplaats van een natuurlijk persoon die, als lasthebber of aangestelde van de werkgever, de individuele rekeningen bijhoudt;
4° op de zetel van het erkend sociaal secretariaat van werkgevers waarbij hij aangesloten is.
De werkgever die de individuele rekeningen op één van de in het eerste lid, 2°, 3° of 4° bedoelde plaatsen zal bijhouden of zal doen bijhouden, brengt dit vooraf bij een ter post aangetekende brief ter kennis van de inspecteur-districtshoofd van de inspectie van de sociale wetten van het Ministerie van Tewerkstelling en Arbeid in wiens district de individuele rekeningen zullen bijgehouden worden.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-0ed3daca79922aabd35902f5 (cited by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 19. § 1. De werkgever moet op de individuele rekening de gegevens niet vermelden bedoeld in:
1° artikel 16, § 1, indien zij vermeld zijn in de afrekening bedoeld in artikel 15 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;
2° artikel 16, § 1, 5°, d, op voorwaarde dat hij andere, per uitbetalingsperiode samengevoegde documenten bijhoudt waarin alle gegevens vermeld zijn die voor de berekening van de verhoging van het loon nodig zijn;
3° artikel 16, § 1, 2°, 3°, 4° en 5°, d, op voorwaarde dat hij, per werknemer, een tabel bijhoudt waarin hij elke dag het aantal arbeidsuren vermeldt of de reden van afwezigheid van de werknemer;
4° artikel 16, § 1, 5°, wat de werknemers betreft die worden betaald met commissielonen, aandelen in de winst, per stuk of per prestatie, op voorwaarde dat hij een document bijhoudt waarin alle gegevens voorkomen die voor de berekening van die prestaties nodig zijn, en op voorwaarde dat voor een handelsvertegenwoordiger bedoeld in artikel 4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, deze gegevens overeenstemmen met de vermeldingen die voorkomen op de staten en documenten bedoeld in artikel 97 van voormelde wet van 3 juli 1978.
§ 2. De werkgever kan de bepalingen van § 1 slechts inroepen indien hij een afschrift van het document bedoeld in § 1, 1° of het document bedoeld in § 1, 2°, 3° of 4° bijhoudt en bewaart samen met de individuele rekeningen, overeenkomstig de bepalingen van toepassing op het bijhouden en bewaren van de individuele rekeningen en dat afschrift of dat document ter beschikking houdt van de ambtenaren en beambten belast met het toezicht op de uitvoering van dit besluit.
```

### social-documents-royal-decree-1980-justel-2026-12-09 p-ccd1199fe2f280bf692e7f69 (context by lk-4490edba-5311-43c4-850e-102a492b2f1f)

```text
Art. 20. § 1. Voor de werknemers die op een door hen gekozen plaats grondstoffen of gedeeltelijk afgewerkte produkten bewerken die één of meerdere handelaars hun hebben toevertrouwd en die alleen werken of gewoonlijk ten hoogste vier werknemers tewerkstellen moet de werkgever de gegevens opgesomd in artikel 16, § 1, 5, a tot e en 6° op de individuele rekening niet inschrijven.
Op het ogenblik dat hij een werkbestelling bij de werknemer doet, moet hij evenwel op de individuele rekening de volgende vermeldingen inschrijven:
1° de datum waarop de grondstoffen of produkten aan de werknemer bezorgd zijn;
2° de hoeveelheid en de aard van de stukken;
3° de prijs overeengekomen per eenheid;
4° de vergoeding overeengekomen voor de goederen die de werknemer moet leveren;
5° de vergoeding overeengekomen voor het gebruik van de werkplaats, van het materieel, of om gelijk welke andere reden.
De werkgever overhandigt bij elke werkbestelling aan de werknemer een afschrift van de in het tweede lid opgesomde vermeldingen.
Op het ogenblik dat hem de afgewerkte stukken bezorgd worden vermeldt de werkgever de datum ervan in de individuele rekening.
§ 2. De werkgever die werknemers tewerkstelt bedoeld in § 1, moet de vermeldingen van het tweede en vierde lid van dezelfde paragraaf niet in de individuele rekening inschrijven, indien hij ze op een afzonderlijke document inschrijft en op voorwaarde dat hij:
1° in het document inschrijft, benevens de vermeldingen opgesomd in § 1, tweede lid en vierde lid:
a. zijn naam, voornaam en woonplaats of de maatschappelijke naam en zetel en, in voorkomend geval, de benaming waaronder hij zich tot het publiek richt;
b. de naam, voornaam en woonplaats van de werknemer;
2° een afschrift van dit document aan de werknemer overhandigt op het ogenblik van elke werkbestelling;
3° het document samen met de individuele rekening bewaart;
4° het document ter beschikking houdt van de ambtenaren en beambten belast met het toezicht op de uitvoering van dit besluit.
```

### annual-holidays-royal-decree-1967 p-0fb7dea9cf960da2579317a2 (context by lk-51c5407f-502c-4548-b249-c351142e7a03)

```text
Art. 63. De paritaire comités kunnen beslissingen treffen omtrent de datum van de vakantie en de eventuele verdeling ervan. De Minister van Sociale Voorzorg moet ten laatste op 31 december van het jaar dat datgene voorafgaat waarin de vakantie moet worden genomen, over deze beslissingen worden ingelicht.
Indien het paritair comité zijn beslissing op genoemde datum niet heeft meegedeeld, mag de ondernemingsraad omtrent ditzelfde object beslissingen treffen. Bij ontstentenis van ondernemingsraad of indien de ondernemingsraad geen beslissing heeft getroffen mogen de regelingen op het vlak van de onderneming getroffen worden tussen de werkgever eendeels en de syndicale afvaardiging anderdeels of bij ontstentenis van deze laatste, de werknemers. Indien op deze verschillende vlakken geen beslissing wordt genomen, worden de regelingen getroffen bij individueel akkoord tussen de werkgever en de werknemer.
```

### annual-holidays-royal-decree-1967 p-1a6b6819cf7134e8e15dd991 (cited by lk-51c5407f-502c-4548-b249-c351142e7a03)

```text
Art. 64.Navolgende regels zijn van toepassing zowel voor de collectieve maatregelen als voor de individuele akkoorden :
1° de vakantie moet worden toegekend binnen de twaalf maanden die op het einde van het vakantiedienstjaar volgen;
[2 1°/1 onverminderd de bepaling onder 1°, moet de nog op te nemen vakantie ingevolge één der oorzaken van de schorsingen voorzien in de artikelen 16, 1°, 2°, 3°, 4°, 15°, 18°, 19°, 22° en 24°, en 41, 1°, 2°, 3°, 4°, 13°, 15°, 16°, 21° en 23°, worden opgenomen in de vierentwintig maanden die volgen op het einde van het vakantiejaar waarop deze nog te nemen vakantiedagen betrekking hebben;]2
2° wanneer het om gezinshoofden gaat, wordt de vakantie bij voorkeur toegekend tijdens de schoolvakantie;
3° een ononderbroken vakantieperiode van een week moet in elk geval worden gewaarborgd;
4° een ononderbroken periode van drie weken en van twee weken vakantie, moet tussen 1 mei en 31 oktober worden gewaarborgd respectievelijk aan de werknemers die geen 18 jaar oud zijn bij het verstrijken van het vakantiedienstjaar en aan de andere werknemers, behoudens andersluidend verzoek van de betrokkenen;
5° (met betrekking tot de vakantieperiode buiten de eerste twee of drie weken, naargelang de werknemers bij het verstrijken van het vakantiedienstjaar ten minste 18 jaar zijn of jonger, dienen de toekenningsmodaliteiten van dien aard te zijn dat de globale aan de produktie bestede tijd maximaal wordt gevrijwaard; indien mogelijk dienen deze vakantiedagen opgenomen te worden tijdens de periodes van afnemende aktiviteit, of naar aanleiding van gewestelijke, plaatselijke of andere feestdagen;) <KB 9-4-1975, art. 8>
6° (onverminderd de bepalingen bedoeld sub 3° en 4° mag de vakantie niet bij halve dagen genomen worden behoudens wat betreft :
a) de halve dagen vakantie die met een halve dag gewone inactiviteit aangevuld worden [1 of met een halve dag aanvullende vakantie]1;
[1 a/1 de halve dagen aanvullende vakantie die worden aangevuld ofwel met een halve dag gewone inactiviteit, ofwel met een halve dag gewone vakantie;]1
b) de verdeling in halve dagen van drie dagen van de vierde vakantieweek, op aanvraag van de werknemer. De werkgever mag zich echter tegen deze verdeling verzetten, indien dit van aard is om het werk in de onderneming te storen). <KB 17-7-1979, art. 7>
----------
(1)<KB 2013-08-30/31, art. 9, 051; Inwerkingtreding : 01-01-2013>
(2)<KB 2023-02-08/08, art. 5, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-58dd5f4cd45ca801a01a3195 (context by lk-51c5407f-502c-4548-b249-c351142e7a03)

```text
Art. 65. Bij ontstentenis van beslissing of van collectief akkoord omtrent de data van de vakantie en de eventuele verdeling ervan, kan de werknemer die 18 jaar oud is bij het verstrijken van het vakantiedienstjaar vragen dat de derde vakantieweek bij de eerste twee wordt gevoegd; de werkgever kan zich hiertegen evenwel verzetten, indien zulks de organisatie van het werk zou kunnen verstoren.
(De vierde week kan op dezelfde wijze bij de andere vakantieweken gevoegd worden, ongeacht de leeftijd van de werknemer.) <KB 9-4-1975, art. 9>
```

### annual-holidays-royal-decree-1967 p-43f4dc9d875626f8c4b75e87 (context by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 40. Op advies van het bevoegd paritair comité, kunnen voor sommige bedienden wier wedde hetzij geheel, hetzij voor een deel veranderlijk is, andere wijzen van berekening van het vakantiegeld dan in de artikelen 38 en 39 bepaald is, door Ons worden toegestaan.
```

### annual-holidays-royal-decree-1967 p-1e9a709e494e9fef14afc885 (cited by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 41.<KB 2004-06-22/31, art. 6, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> Voor de berekening van het bedrag van het vakantiegeld worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen arbeidsonderbreking ingevolge :
1° een arbeidsongeval of beroepsziekte, aanleiding gevend tot schadeloosstelling;
2° een ongeval of ziekte niet bedoeld sub 1°;
3° de moederschapsrust;
4° het vaderschapsverlof bedoeld in de arbeidswet van 16 maart 1971;
5° het vervullen van militieverplichtingen.
Het voordeel van de gelijkstelling wordt ook toegekend aan de werknemer van vreemde nationaliteit, onderdaan van één der Lid-Staten van de Europese Unie, die in zijn land opgeroepen wordt in vredestijd;
6° het vervullen van burgerplichten zonder behoud van loon;
7° het vervullen van een openbaar mandaat;
8° de uitoefening van de functie van rechter in sociale zaken;
9° het vervullen van een syndicale opdracht;
10° de deelneming aan cursussen of studiedagen gewijd aan sociale promotie;
11° de deelname aan een staking die zich voordoet in de schoot van de onderneming;
12° een lock-out;
13° een profylactisch verlof;
14° de volledige werkverwijdering als maatregel van moederschapsbescherming;
15° een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [6 ...]6 (...); <KB 2006-02-14/39, art. 5, 1°, 041; Inwerkingtreding : 25-07-2004>
(16° een adoptieverlof.) <KB 2006-02-14/39, art. 5, 2°, 041; Inwerkingtreding : 25-07-2004>
(17° de vakantiedagen die reeds gedekt worden door het enkel vertrekvakantiegeld met toepassing van artikel 46 op het ogenblik dat die vakantiedagen opgenomen worden.) <W 2006-12-27/30, art. 177, 043; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187>
[1 18° de periodes van tijdelijke aanpassing van de arbeidsduur met een vierde of een vijfde, voorzien bij artikel 353bis /3 van de programmawet van 24 december 2002;
```

### annual-holidays-royal-decree-1967 p-4001b1c613d01c71646293f3 (context by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
19° de periodes van vermindering van de arbeidsprestaties met 1/5e of 1/2, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis;
20° de periodes van gehele of gedeeltelijke schorsing van de uitvoering van de arbeidsovereenkomst, bedoeld in artikel 23 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis.]1
[3 20°bis de periodes van gehele of gedeeltelijke schorsing van de uitvoering van de arbeidsovereenkomst, [4 bedoeld in hoofdstuk II/1 van Titel III van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten]4;]3
[2 21° het verlof voor pleegzorg en bedoeld bij artikel 30quater van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;]2
[5 22° het gecumuleerde totaal van de borstvoedingspauzes zoals voorzien bij de collectieve arbeidsovereenkomst nr. 80 van 27 november 2001, gesloten in de Nationale Arbeidsraad en bindend verklaard bij koninklijk besluit van 21 januari 2002, die een recht op borstvoedingspauzes invoert;]5
[7 23° pleegouderverlof bedoeld in artikel 30sexies van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.]7
----------
(1)<KB 2009-12-30/06, art. 7, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 9, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2012-03-04/15, art. 1, 047; Inwerkingtreding : 01-02-2011>
(4)<KB 2013-08-30/31, art. 5,1°, 051; Inwerkingtreding : 01-01-2012>
(5)<KB 2013-08-30/31, art. 5,2°, 051; Inwerkingtreding : 01-01-2013>
(6)<KB 2015-10-12/04, art. 3, 053; Inwerkingtreding : 11-08-2013>
(7)<KB 2019-12-20/31, art. 5, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-eba856fa8160e154d0de8ee3 (cited by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 42. <KB 2001-06-10/60, art. 23, 034; Inwerkingtreding : 01-01-2003> De in artikel 41 opgesomde dagen van arbeidsonderbreking worden, voor de berekening van het bedrag van het vakantiegeld, niet als gelijkgestelde doch als dagen normale werkelijke arbeid behandeld, zo de werkgever verplicht is hun bezoldiging aan te geven voor de berekening van de bijdragen.
(In afwijking van het vorige lid, worden de in artikel 41, 17°, bedoelde dagen van arbeidsonderbreking als dagen van normale werkelijke arbeid behandeld voor de berekening van het bedrag van het vakantiegeld.) <W 2006-12-27/30, art. 178, 043; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187>
```

### annual-holidays-royal-decree-1967 p-7744cbff5037a04a46fdcf6a (context by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 43.<KB 2004-06-22/31, art. 7, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> De duur van de gelijkstelling wordt beperkt :
1° bij arbeidsongeval of beroepsziekte aanleiding gevend tot schadeloosstelling;
a) tot de periode van tijdelijke algehele ongeschiktheid;
b) tot de eerste twaalf maanden der periode van tijdelijke gedeeltelijke ongeschiktheid volgend op een tijdelijke algehele ongeschiktheid op voorwaarde dat het erkende percentage van tijdelijke gedeeltelijke ongeschiktheid minstens 66 pct. weze [7 in geval van toepassing van artikel 34 van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, gecoördineerd op 3 juni 1970 voor wat betreft de beroepsziekten en van artikel 23 van de Arbeidsongevallenwet van 10 april 1971 voor wat betreft de arbeidsongevallen is de voorwaarde van het percentage van tijdelijke gedeeltelijke ongeschiktheid van 66 % niet van toepassing]7;
2° bij ongeval niet bedoeld sub 1° : tot de eerste twaalf maanden van de arbeidsonderbreking.
Elke nieuwe arbeidsonderbreking welke zich wegens ongeval voordoet, na een werkhervatting waarvan de duur geen veertien dagen bereikt, wordt aangezien als de voortzetting van de vorige arbeidsonderbreking;
3° bij ziekte niet bedoeld sub 1° : tot de eerste twaalf maanden van de arbeidsonderbreking.
Elke nieuwe arbeidsonderbreking welke zich wegens ziekte voordoet, na een werkhervatting waarvan de duur geen veertien dagen bereikt, wordt aangezien als de voortzetting van de vorige arbeidsonderbreking;
4° bij moederschapsrust of vaderschapsverlof bedoeld in de arbeidswet van 16 maart 1971 : tot de periodes van arbeidsonderbreking bij toepassing van artikel 39 van de arbeidswet van 16 maart 1971;
5° in het geval voorzien bij artikel 41, 5° : tot de laatste twaalf maanden van de arbeidsonderbreking. Wat echter de werknemers betreft wier normale diensttijd minder dan twaalf maanden beloopt en die, wegens tuchtredenen, voor een langere termijn onder de wapens worden gehouden, wordt de gelijkstelling beperkt tot de periode die de terugzending naar hun haardstede voorafgaat en die overeenstemt met de normale duur van hun diensttijd;
6° in geval van borstvoeding zoals voorzien bij artikel 41, 14° : tot de periode waarover de gerechtigde die borstvoeding geeft kan aanspraak maken op de moederschapsuitkering, bedoeld in artikel 219bis, tweede lid van het koninklijk besluit van 3 juli 1996 tot uitvoering van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994;
7° in geval van vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [6 ...]6 (...) : tot de periodes van arbeidsonderbreking bij toepassing van artikel 30, § 2 (...) van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [6 ...]6; <KB 2006-02-14/39, art. 6, 1°, 041; Inwerkingtreding : 25-07-2004>
(8° in geval van adoptieverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [6 ...]6 : tot de periodes van arbeidsonderbreking bij toepassing van artikel 30ter, § 1, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [6 ...]6.) <KB 2006-02-14/39, art. 6, 2°, 041; Inwerkingtreding : 25-07-2004>
[1 9° tot de periodes van tijdelijke aanpassing van de arbeidsduur met een vierde of een vijfde, voorzien bij artikel 353bis /3 van de programmawet van 24 december 2002;
10° tot de periodes van vermindering van de arbeidsprestaties met 1/5e of 1/2, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis;
11° tot de periodes van gehele of gedeeltelijke schorsing van de uitvoering van de arbeidsovereenkomst, bedoeld in artikel 23 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis;]1
[3 11°bis tot de periodes van gehele of gedeeltelijke schorsing van de uitvoering van de arbeidsovereenkomst, [4 bedoeld in hoofdstuk II/1 van Titel III van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten]4;]3
[2 12° in geval van verlof voor pleegzorg bedoeld bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten : tot de periodes van arbeidsonderbreking bij toepassing van artikel 30quater van de voormelde wet van 3 juli 1978;]2
[5 13° in geval van borstvoedingspauze zoals voorzien bij artikel 41, 22° : tot de periode voorzien in artikel 6 van de collectieve arbeidsovereenkomst nr. 80 van 27 november 2001, die een recht op borstvoedingspauzes invoert;]5
[8 14° in geval van pleegouderverlof bedoeld bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten : tot de periodes van arbeidsonderbreking bij toepassing van artikel 30sexies van de voormelde wet van 3 juli 1978.]8
```

### programme-act-2006-12-27 p-ae015b05e67ae1587cd732cb (context by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 176. In de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, zoals laatst gewijzigd bij de wet van 28 juli 2006, wordt een artikel 23bis ingevoegd, luidende :
" Art. 23bis. - � 1. Voor de toepassing van dit artikel dient te worden verstaan onder :
1� bediende : de hoofdarbeider bedoeld in artikel 9 van de wetten betreffende de jaarlijkse vakantie van de werknemers, geco�rdineerd op 28 juni 1971;
2� vertrekvakantiegeld : het vakantiegeld betaald aan een bediende in uitvoering van artikel 46 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
3� enkel vertrekvakantiegeld : het gedeelte van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die de wedden vormen bedoeld bij artikel 46 van het voornoemd koninklijk besluit van 30 maart 1967;
4� dubbel vertrekvakantiegeld : het deel van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die wedden zijn bedoeld bij artikel 46 van voormeld koninklijk besluit van 30 maart 1967.
� 2. In afwijking van artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is het enkel vertrekvakantiegeld betaald aan een bediende loon in de zin van artikel 23 van deze wet op het moment dat het wordt uitbetaald, met uitzondering van het enkel vertrekvakantiegeld uitbetaald aan bedienden tewerkgesteld in het kader van een overeenkomst bedoeld bij de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
Wanner de bij voormelde wet van 24 juli 1987 bedoelde bediende zijn vakantie neemt, wordt het normaal loon betreffende de vakantiedagen dat door het enkel vertrekvakantiegeld is gedekt, evenwel beschouwd als loon.
� 3. Het enkel vertrekvakantiegeld betaald aan de bediende moet aangegeven worden zowel door de werkgever die het betaalt alsook door de werkgever die de bediende tewerkstelt op het ogenblik van de opname van alle of een gedeelte van de vakantiedagen gedekt door het vertrekvakantiegeld, onder de voorwaarden bedoeld in artikel 21 van wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
� 4. Zonder afbreuk te doen aan de toepassing van artikel 2, eerste lid, van de wetten betreffende de jaarlijkse vakantie van de werknemers geco�rdineerd op 28 juni 1971, wat de bedienden betreft voor wie de aftrek werd verricht bedoeld bij de artikelen 48 of 49 van het voornoemd koninklijk besluit van 30 maart 1967, zijn de bijdragen verschuldigd op het bedrag van het normaal loon voor de vakantiedagen, verminderd met :
1� het bedrag van het enkel vertrekvakantiegeld dat hierop in mindering werd gebracht;
2� het bedrag waarop reeds bijdragen zijn betaald bij toepassing van artikel 19, � 1, tweede lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het vorig lid zijn niet van toepassing op werknemers bedoeld bij de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
� 5. De in artikel 39 bedoelde inhouding is eveneens van toepassing op het in � 1, 4�, bedoelde deel van het vakantiegeld, met uitzondering van het deel dat overeenstemt met het dubbel vertrekvakantiegeld vanaf de derde dag van de vierde week.
� 6. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, de bepalingen van dit artikel wijzigen, aanvullen en opheffen. ".
Afdeling 2. - Wijziging van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers.
```

### programme-act-2006-12-27 p-25bc857620e632a8490f3651 (cited by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 177. Artikel 41 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers, vervangen bij het koninklijk besluit van 22 juni 2004 en gewijzigd bij het koninklijk besluit van 14 februari 2006, wordt aangevuld als volgt :
" 17� de vakantiedagen die reeds gedekt worden door het enkel vertrekvakantiegeld met toepassing van artikel 46 op het ogenblik dat die vakantiedagen opgenomen worden. "
```

### programme-act-2006-12-27 p-e288770ea066c995a51ac26e (cited by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 178. Artikel 42 van hetzelfde besluit, vervangen bij het koninklijk besluit van 10 juni 2001, bekrachtigd bij de wet van 23 februari 2003, wordt aangevuld met het volgende lid :
" In afwijking van het vorige lid, worden de in artikel 41, 17�, bedoelde dagen van arbeidsonderbreking als dagen van normale werkelijke arbeid behandeld voor de berekening van het bedrag van het vakantiegeld. "
```

### programme-act-2006-12-27 p-d9384db6978a1ffaa695e515 (context by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 179. Artikel 46 van hetzelfde besluit, zoals laatst gewijzigd door het koninklijk besluit van 21 januari 2003, wordt vervangen door de volgende bepaling :
" Art. 46. - � 1. Wanneer een bediende of de leerling-bediende onder de wapens geroepen wordt of wanneer de beroepsloopbaanonderbreking zoals bepaald bij artikel 100 van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt, of wanneer een periode van tijdskrediet zoals bepaald in artikel 3, � 1, 1�, van de collectieve arbeidsovereenkomst nr. 77bis van 19 december 2001 in vervanging van de collectieve arbeidsovereenkomst nr 77 van 14 februari 2001 tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en vermindering van de arbeidsprestaties tot een halftijdse betrekking, zoals beoogd in artikel 103bis van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt of wanneer zijn contract een einde neemt, betaalt zijn werkgever hem, bij zijn vertrek, 15,34 pct. der bij hem tijdens het lopend vakantiedienstjaar verdiende brutowedde, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
Heeft de bediende of de leerling-bediende de op vorig dienstjaar betrekking hebbende vakantie nog niet genoten, dan betaalt de werkgever hem bovendien 15,34 pct. der bij hem tijdens dat vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
De vorige leden zijn ook van toepassing op de bedienden tewerkgesteld in het kader van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
� 2. In de in � 1 bedoelde gevallen overhandigt de werkgever aan de bediende of aan de leerling-bediende voor elk dezer vakantiedienstjaren een attest, met vermelding van :
1� de periode gedurende welke de bediende of de leerling-bediende bij hem in dienst was en eventueel de gelijkgestelde periode;
2� de overeengekomen arbeidsduur en, in voorkomend geval zowel de wijziging(en), zoals bedoeld in � 3;
3� de brutobedragen van het uitgekeerde enkel en dubbel vakantiegeld en, in voorkomend geval de periodes waarop deze bedragen betrekking hebben;
4� de bijdragen betaald door de werkgever op de aangegeven bedragen in toepassing van artikel 23bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;
5� in voorkomend geval het aantal vakantiedagen die door de bediende reeds werden opgenomen en het regime waarin hij deze vakantiedagen heeft opgenomen.
Wat de bediende interimaris betreft bedoeld bij artikel 3, 3�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, dient het attest met betrekking tot de jaarlijkse vakantie slechts afgeleverd bij het einde van het vakantiedienstjaar; indien zijn laatste tewerkstelling in hoedanigheid van interimaris echter voorkomt voor het einde van het vakantiedienstjaar, dient het attest hem afgeleverd bij het einde van deze tewerkstelling.
� 3. Wanneer een werkgever met een bij hem tewerkgestelde bediende een nieuwe arbeidsovereenkomst sluit die als gevolg heeft dat het gemiddeld aantal te presteren uren per week verlaagt, behandelt deze werkgever, met de uitbetaling van de maand december van het jaar waarin deze vermindering plaatsgevonden heeft, de betaling van het vakantiegeld zoals vermeld in � 1.
De vaste eindejaarpremies worden niet in aanmerking genomen, dit wil zeggen de premies waarvan de toekenning niet gekoppeld is aan een beoordeling van de prestaties van de bediende, aan zijn productiviteit, aan het resultaat van de onderneming of van een afdeling ervan of aan ieder criterium dat de betaling ervan onzeker en wisselend maakt. ".
```

### annual-holidays-royal-decree-1967 p-713efade2b2108166422b111 (context by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 37duodecies. [1 Voor de berekening van de duur van de aanvullende vakantie worden als arbeidsdagen beschouwd :
1° de dagen arbeidsonderbreking bedoeld in artikel 16 volgens de modaliteiten bedoeld in artikelen 17 tot en met 21;
2° de vakantiedagen bedoeld in artikel 35 alsook de aanvullende vakantie.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 6, 048; Inwerkingtreding : 01-04-2012>
TITEL III- BEDIENDEN EN LEERLING-BEDIENDEN. <KB 1995-05-15/48, art. 3, 019; Inwerkingtreding : 10-12-1995>
HOOFDSTUK I- Vakantiegeld.
Afdeling I- Gewone vakantie.
```

### annual-holidays-royal-decree-1967 p-4be42df2de7fbf5dae671720 (cited by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 38. De werkgever betaalt aan de bediende (en aan de leerling-bediende) die vakantie neemt : <KB 1995-05-15/48, art. 4, 019; Inwerkingtreding : 10-12-1995>
1° de normale bezoldiging in overeenkomst met de vakantiedagen;
2° per maand in de loop van het vakantiedienstjaar gepresteerde of daarmede gelijkgestelde dienst, een toeslag die gelijk is aan (1/12 van 92 pct.) van de brutowedde der maand waarin de vakantie ingaat. <KB 2001-06-13/32, art. 4, 032; Inwerkingtreding : 01-01-2001>
```

### annual-holidays-royal-decree-1967 p-b91f1a86835650338c6caeba (context by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 38bis.<ingevoegd bij KB 2003-02-18/35, art. 1 ; Inwerkingtreding : 16-03-2003> Voor de toepassing van deze afdeling wordt het deel van de bezoldiging dat niet als basis dient voor de berekening van de sociale zekerheidsbijdragen bedoeld in artikel 38, § 2 of § 3, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers niet in aanmerking genomen voor het berekenen van het bedrag van het vakantiegeld [1 evenals de loontoeslag voorzien bij de collectieve arbeidsovereenkomst gesloten krachtens artikel 353bis /4 van de programmawet van 24 december 2002 gedurende de periodes van tijdelijke aanpassing van de crisisarbeidsduur]1.
----------
(1)<KB 2009-12-30/06, art. 6, 044; Inwerkingtreding : 01-07-2009>
```

### programme-act-2006-12-27 p-685753d800d434167cdc1872 (context by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 186. De Koning kan de bepalingen van artikelen 183 en 185 wijzigen, aanvullen en opheffen.
```

### programme-act-2006-12-27 p-d9fdfc4e1925d1945ef5e028 (cited by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 187. Dit hoofdstuk treedt in werking op 1 januari 2007 voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft.
HOOFDSTUK XII. - Wetenschappelijk onderzoek.
```

### programme-act-2006-12-27 p-2a2d0363ae77470bf744394d (context by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 188. In de zin van dit hoofdstuk, wordt verstaan onder :
1� " werkgevers actief in de sector van het fundamenteel onderzoek " : le Fonds national de la recherche scientifique (FNRS), het Fonds voor Wetenschappelijk Onderzoek - Vlaanderen (FWO);
2� " werknemers " : de onderzoekers in dienst genomen om fundamenteel onderzoek te doen. De onderzoekers moeten de begunstigde zijn van een mandaat van doctorandus of post-doctorandus;
3� " fundamenteel onderzoek " : een activiteit die het verleggen van de wetenschappelijke en technische kennis zonder industri�le of commerci�le doelstellingen beoogt.
```

### annual-holidays-royal-decree-1967 p-e7f62625578fea8ae7a1b4e5 (context by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
----------
(1)<KB 2009-12-30/06, art. 3, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 6, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 2, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2015-10-12/04, art. 2, 053; Inwerkingtreding : 11-08-2013>
(5)<KB 2018-06-07/05, art. 2, 056; Inwerkingtreding : 01-01-2018>
(6)<KB 2019-12-20/31, art. 2, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-b563d7be23efc5f483a5a830 (cited by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
Art. 19. <KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003> § 1.Om gelijkstelling te bekomen moet de arbeider aan de volgende voorwaarden voldoen :
a) verbonden zijn door een arbeids- of leerovereenkomst op de dag waarop geacht wordt normale werkelijke arbeid te verrichten die de eerste dag der gelijkstelbare periode voorafgaat.
De arbeiders worden geacht aan deze voorwaarde te voldoen, zo zij op de bij deze bepaling vastgestelde dag een vergoeding voor bestaanszekerheid of door de Pool der zeelieden ter koopvaardij uitgekeerde wachtgelden genieten.
In de bij artikel 16, 5° bedoelde gevallen, tewerkgesteld zijn onder de binding van een arbeidsovereenkomst of een leercontract tenminste één dag gedurende de periode van 30 dagen voorafgaand aan de gelijkstelbare periode.
b) niet in verlof zonder wedde geweest zijn gedurende het volledig gedeelte van het kwartaal voorafgaand aan de gelijk te stellen periode, en indien deze gelijk te stellen periode aanvangt in de loop van de eerste maand, niet in verlof zonder wedde geweest zijn gedurende het volledige kwartaal voorafgaand aan de gelijk te stellen periode. <KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003>
(NOTA : Voor de wijziging gebracht door artikel 1 van KB 2003-01-22/35, Inwerkingtreding : 01-01-2002 en deze is voor het eerst van toepassing voor het vakantiedienstjaar 2002, vakantiejaar 2003, zie versie 033 van archiefverwerking)
(Lid 2 opgeheven) <KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003>
§ 2. De in § 1 bepaalde voorwaarden zijn niet vereist voor de in artikel 16, 1°, bedoelde werknemer, wanneer een nieuwe volledige tijdelijke ongeschiktheid zich voordoet na een periode van gedeeltelijke tijdelijke ongeschiktheid tijdens welke de werknemer geen arbeid heeft kunnen verrichten.
```

### annual-holidays-royal-decree-1967 p-e72a9447833bca47e7aa0279 (context by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
Art. 20.<KB 2004-06-22/31, art. 3, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> De juistheid van het aantal dagen van arbeidsonderbreking wordt bevestigd :
1° door de verzekeringsinstelling of door de werkgever al naar gelang een verzekeringscontract aangegaan werd of niet voor de in artikel 16, 1°, bedoelde arbeidsonderbrekingen;
2° door de verzekeringsinstelling of door de werkgever naargelang de arbeider een schadeloosstelling geniet of niet krachtens een bepaling van de wetgeving op de sociale zekerheid, voor de in artikel 16, 2°, 3°, 4°, 15°, 16° (, 18° [3 , 19°, [4 23° en 24°]4]3) bedoelde arbeidsonderbrekingen; <KB 2006-02-14/39, art. 3, 041; Inwerkingtreding : 25-07-2004>
3° voor de arbeidsonderbrekingen bedoeld bij artikel 16, 5°, door de bevoegde overheid, en desnoods door het gemeentebestuur;
4° door het secretariaat of de griffie van het organisme, de instelling, het rechtscollege of de betrokken vakvereniging voor de in artikel 16, 6° tot 11°, bedoelde arbeidsonderbrekingen;
5° (door de werkgever, voor de in artikel 16, 12° en 14° bedoelde arbeidsonderbrekingen.
De bevestiging wat artikel 16, 14° betreft, bedoeld in het eerste lid, geschiedt overeenkomstig het bepaalde bij artikel 21, § 3. De Rijksdienst voor jaarlijkse vakantie evenals de Bijzondere vakantiefondsen verifiëren en beoordelen op een zelfstandige manier de overeenstemming van de aangifte van deze dagen arbeidsonderbreking met de uit onderhavig besluit voortvloeiende regels;) <KB 2004-11-10/35, art. 1, 040; Inwerkingtreding : 03-12-2004>
6° door de Rijksdienst voor arbeidsvoorziening voor de arbeidsonderbrekingen bedoeld bij artikel 16, 13°.
[1 7° voor de in artikel 16, 20° bedoelde arbeidsonderbrekingen, door de werkgever (voor de periodes van tijdelijke aanpassing van de crisisarbeidsduur voorzien in artikel 353bis /3 van de programmawet van 24 december 2002);
8° voor de in artikel 16, 21°, bedoelde arbeidsonderbrekingen, door de Rijksdienst voor arbeidsvoorziening (voor de periodes van vermindering van de arbeidsprestaties met 1/5e of 1/2, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis);]1
[2 9° door de Rijksdienst voor Arbeidsvoorziening of door de werkgever naar gelang de werknemer een uitkering geniet of niet, voor de in artikel 16, 22°, bedoelde arbeidsonderbrekingen.]2
----------
(1)<KB 2009-12-30/06, art. 4, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 7, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 3, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2019-12-20/31, art. 3, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-b3b345445c098451124d5f48 (context by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
Art. 15. <KB 2001-06-13/32, art. 3, 032; Inwerkingtreding : 01-01-2001> Het bedrag van de inhouding bedoeld in artikel 19, § 1, eerste lid, 1°, van de gecoördineerde wetten is op 1 pct. vastgesteld.
```

### annual-holidays-royal-decree-1967 p-b1c7894082b53cdb63c9edbd (cited by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
Art. 16.<KB 2004-06-22/31, art. 1, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> Voor de berekening van het bedrag van het vakantiegeld worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen arbeidsonderbreking ingevolge :
1° een arbeidsongeval of beroepsziekte, aanleiding gevend tot schadeloosstelling;
2° een ongeval of ziekte niet bedoeld sub 1°;
3° de moederschapsrust;
4° het vaderschapsverlof bedoeld in de arbeidswet van 16 maart 1971;
5° het vervullen van militieverplichtingen.
Het voordeel van de gelijkstelling wordt beperkt tot de werknemer van vreemde nationaliteit, onderdaan van één der Lid-Staten van de Europese Unie, die in zijn land opgeroepen wordt in vredestijd;
6° het vervullen van burgerplichten zonder behoud van loon;
7° het vervullen van een openbaar mandaat;
8° de uitoefening van de functie van rechter in sociale zaken;
9° het vervullen van een syndicale opdracht;
10° de deelneming aan cursussen of studiedagen gewijd aan sociale promotie;
11° de deelname aan een staking die zich voordoet in de schoot van de onderneming voor de werknemers die er aan hebben deelgenomen, op voorwaarde dat deze staking de instemming of de steun van een der interprofessionele syndicale organisaties, vertegenwoordigd bij de Nationale arbeidsraad, bekomen heeft;
12° een lock-out;
13° de tijdelijke werkloosheid ingevolge staking voor de werknemers aan wie de hoedanigheid van werkloze werd toegekend ingevolge artikel 73 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering en mits toestemming van het Beheerscomité van de Rijksdienst voor Jaarlijkse Vakantie;
14° (een schorsing van de arbeidsovereenkomst of van het leercontract [5 van de leerling bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders]5 wegens tijdelijke werkloosheid ingevolge gebrek aan werk wegens economische oorzaken.
De gelijkstelling in het eerste lid, wordt evenwel geweigerd wanneer blijkt dat de schorsing van de arbeidsovereenkomst hetzij is ingevoerd zonder dat de verplichtingen inzake notificatie of werkhervatting werden nageleefd, hetzij een deeltijds werk, een vooropzegperiode of tijdelijke werkloosheid wegens andere oorzaken maskeert, hetzij voortvloeit uit het seizoensgebonden karakter van de onderneming, hetzij het gevolg is van een gebrekkige organisatie of van slecht beheer van de onderneming, hetzij van structurele aard is.
Kan namelijk worden beschouwd als van structurele aard, het gebrek aan werk dat eigen is aan de aard van de werkzaamheid van het bedrijf of van de sector of dat ertoe strekt permanent te worden doordat het over meerdere dienstjaren quasi ononderbroken aanhoudt of een onevenwicht vertoont ten opzichte van de arbeidsprestaties van dezelfde werknemers;) <KB 2004-11-10/35, art. 1, 040; Inwerkingtreding : 03-12-2004>
15° een profylactisch verlof;
16° de volledige werkverwijdering als maatregel van moederschapsbescherming;
```

### annual-holidays-royal-decree-1967 p-1667f3c115106c9eb61dc4d0 (context by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
17° de feestdagen en vervangingsdagen tijdens een periode van tijdelijke werkloosheid, bedoeld in artikel 13, § 2, van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen;
18° een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [4 ...]4 (...); <KB 2006-02-14/39, art. 1, 1°, 041; Inwerkingtreding : 25-07-2004>
(19° een adoptieverlof.) <KB 2006-02-14/39, art. 1, 2°, 041; Inwerkingtreding : 25-07-2004>
[1 20° de periodes van tijdelijke aanpassing van de arbeidsduur, voorzien bij artikel 353bis /3 van de programmawet van 24 december 2002;
21° de periodes van vermindering van de arbeidsprestaties, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis.]1
[2 22° het verlof voor pleegzorg bedoeld bij artikel 30quater van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;]2
[3 23° het gecumuleerde totaal van de borstvoedingspauzes zoals voorzien bij de collectieve arbeidsovereenkomst nr. 80 van 27 november 2001, gesloten in de Nationale Arbeidsraad en bindend verklaard bij koninklijk besluit van 21 januari 2002, die een recht op borstvoedingspauzes invoert;]3
[6 24° pleegouderverlof bedoeld in artikel 30sexies van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;]6
----------
(1)<KB 2009-12-30/06, art. 2, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 5, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 1, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2015-10-12/04, art. 1, 053; Inwerkingtreding : 11-08-2013>
(5)<KB 2017-02-09/18, art. 1, 054; Inwerkingtreding : 01-07-2015>
(6)<KB 2019-12-20/31, art. 1, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-13448e5963882ccc56dcd0a6 (context by lk-d903f986-3746-4669-bc38-cacc8d055bae)

```text
Art. 3.De duur van de (wettelijke vakantie) wordt vastgesteld naar rata van het aantal effectief gewerkte dagen, vervat in het vakantiedienstjaar en de in dit dienstjaar met (dagen normale werkelijke arbeid) gelijkgestelde dagen van arbeidsonderbreking. <KB 2001-06-10/60, art. 10, 034; Inwerkingtreding : 01-01-2003>
Onder vakantiedienstjaar wordt verstaan het kalenderjaar dat het jaar voorafgaat waarin de vakantie dient te worden toegekend. [1 Wat de toepassing betreft van de artikelen betreffende de overdracht van vakantie, laat de overdracht van vakantie de definities van de begrippen "vakantiedienstjaar" en "vakantiejaar" onverlet.]1
----------
(1)<KB 2023-02-08/08, art. 1, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-cf326c25c4ce9f8c0c8da0e1 (cited by lk-d903f986-3746-4669-bc38-cacc8d055bae)

```text
Art. 3bis.[3 § 1.]3 [1 De werknemers bedoeld in artikel 17bis van de gecoördineerde wetten genieten van aanvullende vakantie, op voorwaarde :
1° dat een activiteit in dienst van een of meerdere werkgevers wordt aangevat of hervat.
[2 Onder "aanvatten van een activiteit" moet worden verstaan, de situatie van een werknemer die voor het eerst wordt tewerkgesteld bij een of meerdere werkgevers in het algemeen werknemersstelsel, en dat tot wanneer de werknemer 4 weken vakantie heeft kunnen genieten, in verhouding tot zijn arbeidsstelsel op het tijdstip waarop hij zijn vakantiedagen opneemt. De aanvatting van een activiteit loopt tot het einde van het jaar dat volgt op het jaar tijdens hetwelk deze aanvatting heeft plaatsgevonden.]2
Onder " hervatten van een activiteit " moet worden verstaan, iedere activiteit van een werknemer die, vóór het hervatten van de activiteit, bedoeld was in :
- artikel 27, 1°, a) van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
- artikel 100 van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994 en de uitvoeringsbesluiten ervan, voor de dagen arbeidsonderbreking die niet gelijkgesteld zijn met dagen normale werkelijke arbeid;
- in de gevallen, voorzien in artikel 46, § 1;
- de schorsing van de uitvoering van de arbeidsovereenkomst in artikel 48 van het koninklijk besluit van 10 juni 2001 tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels heeft genomen;
[4 - artikel 2 van het koninklijk besluit van 29 oktober 1997 tot invoering van een recht op ouderschapsverlof in het kader van de onderbreking van de beroepsloopbaan.]4
[2 De hervatting van een activiteit loopt tot het einde van het jaar dat volgt op het jaar tijdens hetwelk deze hervatting heeft plaatsgevonden.]2
2° dat ze werkelijke arbeidsprestaties hebben verricht of een met arbeid gelijkgestelde onderbreking hebben gehad tijdens ten minste drie maanden al dan niet doorlopend gedurende eenzelfde kalenderjaar, bij een of meerdere werkgevers. Deze periode wordt " aanloopperiode " genoemd;
3° dat de vakantiedagen bedoeld in artikel 3 zijn opgebruikt.]1
[3 § 2. Wordt beschouwd als een werknemer die een activiteit hervat in de zin van de eerste paragraaf, 1° :
a) de deeltijdse werknemer die overschakelt naar een voltijds arbeidsstelsel tijdens het vakantiejaar;
b) de deeltijdse werknemer die, tijdens het vakantiejaar, zijn arbeidsstelsel verhoogt met ten minste 20 % van een voltijds arbeidsstelsel ten opzichte van het gemiddelde van zijn arbeidsstelsel(s) tijdens het vakantiedienstjaar. Deze regel geldt voor de toegang tot het stelsel van de aanvullende vakantie van de werknemers voor wie de berekening van de duur van de vakantie ten opzichte van zijn arbeidsstelsel tijdens het vakantiedienstjaar leidt tot een tekort van ten minste vier dagen vakantie om aanspraak te kunnen maken op vier weken vakantie.]3
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 1, 048; Inwerkingtreding : 01-04-2012>
(2)<KB 2013-08-30/27, art. 1, 049; Inwerkingtreding : 01-01-2013>
(3)<KB 2013-08-30/27, art. 2, 049; Inwerkingtreding : 01-01-2013>
(4)<KB 2013-08-30/30, art. 1, 050; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-9b5b3a3f2ffee5294af38ca8 (context by lk-d903f986-3746-4669-bc38-cacc8d055bae)

```text
Art. 3ter. [1 In geval van beroepsziekte en arbeidsongeval wordt, voor de berekening van de vakantieduur en het bedrag van het vakantiegeld, rekening gehouden met de niet-gepresteerde daggedeelten.
In geval van ziekte en ongeval, andere dan deze voorzien in het eerste lid, wordt voor de berekening van de vakantieduur en het bedrag van het vakantiegeld rekening gehouden met de niet-gepresteerde daggedeelten in geval van toepassing van artikel 100, § 2, eerste lid van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen gecoördineerd op 14 juli 1994.]1
----------
(1)<Ingevoegd bij KB 2018-06-07/05, art. 1, 056; Inwerkingtreding : 01-01-2018>
TITEL II_ ARBEIDERS EN LEERLING-ARBEIDERS. <KB 1995-05-15/48, art. 1, 019; Inwerkingtreding : 10-12-1995>
HOOFDSTUK I_ Bijdragen.
Afdeling I_ Sociaal verzekeringsplichtigen.
```

### cao-deposit-notice-2023-12-15 p-223ef70bab11ccc32e565a7d (context by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183491/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Landingsbanen
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183492/CO/1020100.
PARITAIR SUBCOMITE VOOR DE DIENSTEN VOOR GEZINS- EN BEJAARDENHULP VAN DE VLAAMSE GEMEENSCHAP
Collectieve arbeidsovereenkomst gesloten op 12/10/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Landingsbaan
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183493/CO/3180200.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 12/10/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2025-2026
- vervanging van overeenkomst nummer 181693 van 26/06/2023
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 183494/CO/1240000.
```

### cao-deposit-notice-2023-12-15 p-d028f9ec1a4b05b54823d619 (cited by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 14/09/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Toekenning van een promotievergoeding voor het bouwbedrijf
- uitvoering van overeenkomst nummer 072150 van 03/06/2004
- vervanging van overeenkomst nummer 155203 van 30/09/2019
- geldigheidsduur : m.i.v. 01/01/2023, voor onbepaalde duur
- registratienummer : 183495/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 14/09/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Basisveiligheidsopleidingen
- wijziging van overeenkomst nummer 174204 van 12/05/2022
- geldigheidsduur : m.i.v. 15/04/2023, voor onbepaalde duur
- registratienummer : 183496/CO/1240000.
PARITAIR COMITE VOOR DE METAAL-, MACHINE- EN ELEKTRISCHE BOUW
Collectieve arbeidsovereenkomst gesloten op 09/10/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.
- toepassingsgebied :
- Ondernemingen welke bruggen en metalen gebinten monteren
- niet van toepassing op :
- Ondernemingen die tot de sector van de metaalverwerking behoren
- onderwerp : Nationaal akkoord 2023-2024
```

### cao-deposit-notice-2023-12-15 p-10de4f8baeabfc96ab093ef3 (context by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
- verlenging van overeenkomst nummer 173795 van 21/02/2022
- verlenging van overeenkomst nummer 174554 van 16/05/2022
- geldigheidsduur : van 01/07/2023 tot 31/12/2024
- registratienummer : 183497/CO/1110000.
PARITAIR COMITE VOOR DE METAAL-, MACHINE- EN ELEKTRISCHE BOUW
Collectieve arbeidsovereenkomst gesloten op 09/10/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.
- toepassingsgebied :
- Ondernemingen welke bruggen en metalen gebinten monteren
- niet van toepassing op :
- Sector van de ondernemingen der metaalverwerking
- onderwerp : Koopkrachtpremie
- geldigheidsduur : van 31/08/2023 tot 31/12/2023
- registratienummer : 183498/CO/1110000.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN METALEN
Collectieve arbeidsovereenkomst gesloten op 14/09/2023, neergelegd op 26/09/2023 en geregistreerd op 07/11/2023.
- onderwerp : Vorming en opleiding/ingroeibanen
- vervanging van overeenkomst nummer 172493 van 20/01/2022
- uitvoering van overeenkomst nummer 183189 van 14/09/2023
- geldigheidsduur : m.i.v. 01/01/2023, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 183581/CO/1420100.
```

### pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26 p-7016f27d2a72432fc33ec5b7 (context by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26 p-f1ae2f069529a56d436275b4 (cited by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 14 september 2023, du 14 septembre 2023, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’octroi d’une
toekenning van een promotievergoeding voor het bouwbedrijf. indemnité de promotion à la construction.
BELGISCH STAATSBLAD — 02.05.2024 — MONITEUR BELGE 48943
```

### pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26 p-cccd41c7071e51b3dc6ffae4 (context by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 26 maart 2024. Donné à Bruxelles, le 26 mars 2024.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 14 september 2023 Convention collective de travail du 14 septembre 2023
Toekenning van een promotievergoeding voor het bouwbedrijf Octroi d’une indemnité de promotion à la construction (Convention
(Overeenkomst geregistreerd op 31 oktober 2023 onder het nummer enregistrée le 31 octobre 2023 sous le numéro 183495/CO/124)
183495/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26 p-636bcc417893d212870a7c6e (context by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
Art. 18. De promotievergoeding wordt gefinancierd door de for- Art. 18. L’indemnité de promotion est financée par la cotisation
faitaire bijdrage verschuldigd aan Constructiv (collectieve arbeidsover- forfaitaire due à Constructiv (convention collective de travail du
eenkomst van 3 juni 2004 tot vaststelling van de forfaitaire bijdrage aan 3 juin 2004 fixant la cotisation forfaitaire due à Constructiv; numéro
het Constructiv; registratienummer: 72150/CO/124). d’enregistrement 72150/CO/124).
HOOFDSTUK VIII. — Geldigheidsduur CHAPITRE VIII. — Durée de validité
```

### pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26 p-facccf0d5e534693f7175814 (cited by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
Art. 19. Deze collectieve arbeidsovereenkomst vervangt de collec- Art. 19. Cette convention collective de travail remplace la conven-
tieve arbeidsovereenkomst van 30 september 2019 betreffende de tion collective de travail du 30 septembre 2019 relative à l’octroi d’une
toekenning van een promotievergoeding voor het bouwbedrijf (regis- indemnité de promotion à la construction (numéro d’enregistrement :
tratienummer: 155203/CO/124). Ze treedt in werking op 1 januari 2023. 155203/CO/124). Elle entre en vigueur le 1er janvier 2023. Cela veut
Dit betekent concreet dat de aanpassing van het maximumbedrag van dire concrètement que l’adaptation du montant maximal de l’indemnité
de vergoeding en de nieuwe toekenningsvoorwaarden voor een groene et les nouvelles conditions d’octroi pour un prêts vert ou énergie fixées
en energielening bepaald bij deze collectieve arbeidsovereenkomst par cette convention collective de travail s’appliquent à l’octroi de
gelden voor de toekenning van de promotievergoeding voor de l’indemnité de promotion pour les exercices 2022 (payable en 2023) et
ultérieurs.
dienstjaren 2022 (betaalbaar in 2023) en later.
Zij wordt gesloten voor een onbepaalde tijd en kan bij eenparig Elle est conclue pour une durée indéterminée et peut être dénoncée
akkoord van de partijen worden opgezegd met in achtneming van een de l’accord unanime des parties moyennant un préavis de six mois. La
opzeggingstermijn van zes maanden. De opzegging wordt betekend bij dénonciation est signifiée par lettre recommandée, adressée au prési-
aangetekende schrijven, gericht aan de voorzitter van het Paritair dent de la Commission paritaire de la construction.
Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit Vu pour être annexé à l’arrêté royal du 26 mars 2024.
van 26 maart 2024.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
*
```

### pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26 p-c7ef5e9eae94f2b1517792fd (context by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2024/201538] [2024/201538]
26 MAART 2024. — Koninklijk besluit waarbij algemeen verbindend 26 MARS 2024. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 16 okto- collective de travail du 16 octobre 2023, conclue au sein de la
ber 2023, gesloten in het Paritair Subcomité voor de terugwinning Sous-commission paritaire pour la récupération de chiffons, rela-
van lompen, betreffende SWT- zwaar beroep en nachtarbeid (1) tive au RCC - métier lourd et travail de nuit (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-c53a394b-c673-48db-abbd-352eef4d81d3, lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-c53a394b-c673-48db-abbd-352eef4d81d3, lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-c53a394b-c673-48db-abbd-352eef4d81d3, lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-basic-safety-cao-binding-2024-02-21 p-cbf01bad75754215a5b5da84 (context by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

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

### pc124-basic-safety-cao-binding-2024-02-21 p-f0e70de9983ded90a29997a0 (cited by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 september 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen.
```

### pc124-basic-safety-cao-binding-2024-02-21 p-e8e6fbefd4eaab90e1499abd (context by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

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

### pc124-basic-safety-cao-binding-2024-02-21 p-d44663b779870467cbc263ea (cited by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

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

### pc124-basic-safety-cao-binding-2024-02-21 p-dad394501340f0f18b9483f7 (context by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
Art. 6. Artikel 14 van de voormelde collectieve arbeidsovereenkomst van 12 mei 2002 wordt vervangen door de volgende bepaling :
"Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv wordt belast met een evaluatie om de 2 jaar van de toepassing van deze overeenkomst en van de opleidingen die door deze overeenkomst worden georganiseerd.".
```

### pc124-basic-safety-cao-binding-2024-02-21 p-bc4991cfb8ef381c0eb2008e (cited by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
Art. 7. Deze overeenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 15 april 2023. Zij is onderworpen aan dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 21 februari 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-basic-safety-cao-binding-2024-02-21 p-6fe461a171376d6f6283c0a6 (context by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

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

### cao-deposit-notice-2026-04-23 p-c4ed2da57cb0153f1f146da6 (cited by lk-1b7354a2-db77-4b8c-ab44-2eb0514bba00, lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
- registratienummer : 199087/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
- Studenten en arbeiders tewerkgesteld in het kader van een flexi-jobarbeidsovereenkomst
- onderwerp : Toekenning van maaltijdcheques en opheffing van de sectorale ecocheques
- opheffing van overeenkomst nummer 181687 van 26/06/2023
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 199088/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Wijziging van de cao van 12 juni 2014 betreffende de sectorale loonschalen
- wijziging van overeenkomst nummer 123027 van 12/06/2014
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 199089/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Wijziging van de cao van 12 mei 2022 over de basisveiligheidsopleidingen
- wijziging van overeenkomst nummer 174204 van 12/05/2022
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
```

### cao-deposit-notice-2026-04-23 p-6d2c84fc3e7501fffe8a074b (cited by lk-1b7354a2-db77-4b8c-ab44-2eb0514bba00, lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
- registratienummer : 199090/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- Ondernemingen die stortklaar beton produceren en/of leveren
- onderwerp : Wijziging van de cao van 22 juni 2006 tot uitwerking van nieuwe arbeidsregelingen voor bepaalde ondernemingen die ressorteren onder het PC voor het bouwbedrijf
- wijziging van overeenkomst nummer 080435 van 22/06/2006
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 199091/CO/1240000.
PARITAIR COMITE VOOR HET DRUKKERIJ-, GRAFISCHE KUNST- EN DAGBLADBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 26/02/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- ondernemingen die onder de toepassing vallen van de cao van 18/10/2007 (ondernemingen van de dagbladpers)
- onderwerp : Tijdskrediet voor zorgmotieven
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/01/2026 tot 31/12/2026, met opzeggingsbeding
- registratienummer : 199092/CO/1300000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : anciënniteitsverlof
```

### cao-deposit-notice-2026-04-23 p-304f2149250b39257009546a (context by lk-1b7354a2-db77-4b8c-ab44-2eb0514bba00, lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199093/CO/3330000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Vorming van de syndicale mandatarissen
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199094/CO/3330000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Arbeidsduur en arbeidsregelingen
- wijziging van overeenkomst nummer 094391 van 15/06/2009
- geldigheidsduur : m.i.v. 01/03/2026, voor onbepaalde duur
- registratienummer : 199095/CO/3330000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Vervoer tussen woonplaats en werkplaats
- wijziging van overeenkomst nummer 186595 van 13/02/2024
- geldigheidsduur : m.i.v. 01/03/2026, voor onbepaalde duur
- registratienummer : 199096/CO/3330000.
PARITAIR COMITE VOOR DE BEDIENDEN VAN HET KLEDING- EN CONFECTIEBEDRIJF
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-aa493a0d36f8041619027106 (context by lk-1b7354a2-db77-4b8c-ab44-2eb0514bba00)

```text
Artikel 4. Vanaf 1 april 2027 worden de Article 4. A partir du 1er avril 2027, les montants
bedragen bepaald in artil<el 11 van de définis à l'article 11 de la CCT du 22 juin 2006
bovengenoemde cao van 22 juni 2006 verhoogd précitée sont augmentés de 0,50 €. A cette fin,
met € 0,50. Daartoe wordt artil<el 11 vervangen l'article 11 est remplacé par la disposition
door de volgende bepaling: suivante:
"Artikel11. Een maaltijdvergoeding van € 6,50 "Article 11. Une indemnité de repas d'un
wordt uitbetaald tell<ens de arbeidstijd montant de 6,50 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de 9 temps de travail cumulé au temps de
uur overschrijdt, rusttijden niet inbegrepen. disponibilité dépasse 9 heures par jour, non
compris les temps de repos.
Een bijl<omende maaltijdvergoeding van € 3,75 Une indemnité complémentaire de repas d'un
wordt uitbetaald, indien de arbeidstijd montant de 3,75 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de temps de travail cumulé au temps de
11 uur overschrijdt." disponibilité dépasse 11 heures par jour."
Hootdstuk 3 - Slotbepalingen Chapitre 3 - Dispositions finales
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-7992372b030b85a5940e165f (cited by lk-1b7354a2-db77-4b8c-ab44-2eb0514bba00)

```text
Artikel 5. Deze collectieve arbeidsovereen- Article 5. Cette convention collective de travail
I<omsttreedt in werl<ing op 1 april2026. Zij heeft entre en vigueur le 1er avril 2026. Elle a une
dezelfde geldigheidsduur en dezelfde durée identique et des modalités de préavis
opzeggingsmodaliteiten als de collectieve identiques à la convention collective de travail
arbeidsovereenl<omst die zij wijzigt. qu'elle modifie.
ln afwijl<ing op het vorige lid treedt artil<el4 van Par dérogation à l'alinéa précédent, l'article 4
deze collectieve arbeidsovereenl<omst in de cette convention collective de travail entre
werl<ing op 1 april2027. en vigueur le 1er avril 2027.
Nieuwe arbeidsregelingen betoncentrales - CAO - 19/03/2026 CCT - Nouveaux régimes de travail centrales à béton - 2
```

### cao-deposit-notice-2026-04-23 p-84e7a997708db3c0f5b5373e (context by lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
- geldigheidsduur : van 01/01/2028 tot 30/06/2029
- registratienummer : 199084/CO/1020600.
PARITAIR SUBCOMITE VOOR HET WEGVERVOER EN DE LOGISTIEK VOOR REKENING VAN DERDEN
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- Arbeiders en arbeidsters met uitzondering van de studenten aangegeven onder de werknemerscode 840, behorende tot het niet-rijdend personeel, met inbegrip van het garagepersoneel
- onderwerp : Invoering en verhoging van een maaltijdcheque en omzetting van de ecocheques
- vervanging van overeenkomst nummer 171618 van 20/01/2022
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199085/CO/1400300.
PARITAIR SUBCOMITE VOOR DE VERHUIZING
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Sectorale invoering of verhoging van de maaltijdcheque
- vervanging van overeenkomst nummer 197104 van 18/12/2025
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199086/CO/1400500.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Aanvullende vergoeding ten laste van Constructiv bij een landingsbaan met 1/5de tijdskrediet
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
```

### pc124-safety-cao-binding-2026-09-03 p-580f556e467b26436cc9acf9 (context by lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
3 SEPTEMBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-safety-cao-binding-2026-09-03 p-0ab7eb48116467c2e3840ec6 (cited by lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen.
```

### pc124-safety-cao-binding-2026-09-03 p-a794b47587c4b1359a0ba1e0 (context by lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 september 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 19 maart 2026
Wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen (Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199090/CO/124)
```

### pc124-safety-cao-binding-2026-09-03 p-09950557de83032859c83924 (cited by lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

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
Numac : 2026202192
Publicatie van 28 september 2026
2026202192
```

### pc124-safety-cao-binding-2026-09-03 p-5dabd3bbccf46c2a792afb9f (context by lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
Art. 11/3. Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv is belast met de taak om te analyseren hoe gedetacheerde werknemers kunnen worden geïntegreerd in deze verplichte bijscholings- of opfrissingscursus.".
```

### pc124-safety-cao-binding-2026-09-03 p-c5490138f5b76d2b59951341 (cited by lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
Art. 5. Deze overeenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 1 april 2026. Zij is onderworpen aan dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 3 september 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-safety-cao-binding-2026-09-03 p-49ad5a807ce57d98bbe5bb28 (context by lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-09-28&lg_txt=N&numac_search=2026202192 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 28 september 2026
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

