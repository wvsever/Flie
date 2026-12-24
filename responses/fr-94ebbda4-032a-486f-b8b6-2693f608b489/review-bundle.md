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
  "seconds": 14.6,
  "detail": "run by the remote factory executor at 7de7ec7f20181b67ac0567fa2059c383dc02f5fe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.5,
  "detail": "run by the remote factory executor at 7de7ec7f20181b67ac0567fa2059c383dc02f5fe"
 }
]
```

## lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31

- inputSha256: `a5e2e88d86dc5d4518fb1d984bf10da560c7146bb2231118ed718098340f831f`
- dependencyDigests: `{"lk-51872c98-8b8b-46a9-9c52-7069f811f4d7": "f8020904abffa00bf1f0acf1aa523cdf6df2dc726c173a5668623d324c5823dd"}`
- passages: wellbeing-at-work-code-2017/p-15db2b915912afec182e4de0 (context), wellbeing-at-work-code-2017/p-a0dbedf713bfc60f880283a6 (cited), wellbeing-at-work-code-2017/p-85e8b506bc912ad98520a083 (cited), wellbeing-at-work-code-2017/p-4159bcd85783cf64eb1cbfc6 (cited), wellbeing-at-work-code-2017/p-ce88b6173587764d8cba9e3f (context), wellbeing-at-work-code-2017/p-e752788d2b1b42b4c9b44620 (context), wellbeing-at-work-code-2017/p-9e4c19e5733ef047dccdbf49 (cited), wellbeing-at-work-code-2017/p-598c73bea55d29eda00e9247 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31","kind":"obligation","title":"Where the product-directive rules do not or only partly apply (art. IV.2-12), work equipment made available to workers must meet annex IV.2-2 points 3.1 to 3.4, 3.8, 3.14 and 3.15: safety controls clearly visible, outside danger zones and safe; starting, restarting and major changes of operation only by deliberate action (except where without risk or in a normal automatic cycle); a control to stop it completely and safely, stop overriding start and drive power cut on standstill; emergency stops where needed; sturdy guards against moving parts that cannot easily be bypassed; isolation from every energy source; and the necessary warnings (Codex annex IV.2-2)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a0dbedf713bfc60f880283a6","quote":"De bedieningssystemen van een arbeidsmiddel die van invloed zijn op de veiligheid, moeten duidelijk zichtbaar en herkenbaar zijn"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a0dbedf713bfc60f880283a6","quote":"Het in werking stellen van een arbeidsmiddel mag alleen kunnen geschieden door een opzettelijk verrichte handeling met een hiervoor bestemd bedieningssysteem."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-85e8b506bc912ad98520a083","quote":"Elk arbeidsmiddel moet voorzien zijn van een bedieningssysteem waarmee het op veilige wijze binnen de kortst mogelijke tijd volledig kan worden stopgezet."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-85e8b506bc912ad98520a083","quote":"De stopopdracht aan het arbeidsmiddel moet voorrang hebben op startopdrachten."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-85e8b506bc912ad98520a083","quote":"moet een arbeidsmiddel voorzien zijn van een noodstopinrichting."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-85e8b506bc912ad98520a083","quote":"mogen niet op eenvoudige wijze omzeild of buiten werking kunnen worden gesteld;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4159bcd85783cf64eb1cbfc6","quote":"Elk arbeidsmiddel moet voorzien zijn van duidelijk identificeerbare inrichtingen waarmee het van elk van zijn krachtbronnen kan worden losgekoppeld."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4159bcd85783cf64eb1cbfc6","quote":"Arbeidsmiddelen moeten voorzien zijn van de waarschuwingen en signaliseringen die noodzakelijk zijn voor de veiligheid van de werknemers."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a0dbedf713bfc60f880283a6","quote":"vergen niet noodzakelijkerwijs dezelfde maatregelen als de essenti"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a0dbedf713bfc60f880283a6","quote":"De bedieningssystemen dienen zich buiten de gevaarlijke zones te bevinden, behalve zo nodig in bepaalde gevallen, en zodanig te zijn geplaatst dat de bediening geen extra gevaren met zich brengt."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-85e8b506bc912ad98520a083","quote":"moeten stevig zijn uitgevoerd;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a0dbedf713bfc60f880283a6","quote":"zijn van toepassing met inachtneming van de voorschriften van artikel IV.2-12 en wanneer het overeenkomstig gevaar voor het betrokken arbeidsmiddel bestaat."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-85e8b506bc912ad98520a083","quote":"Indien dit nodig is met het oog op de gevaren van het arbeidsmiddel en de normale uitschakeltijd"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-85e8b506bc912ad98520a083","quote":"moeten zij uitgerust zijn met schermen of inrichtingen waarmee de toegang tot de gevaarlijke zones wordt verhinderd of de bewegingen van gevaarlijke delen worden stilgezet voordat de gevaarlijke zones worden bereikt."},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9e4c19e5733ef047dccdbf49","quote":"moeten de arbeidsmiddelen die ter beschikking van de werknemers zijn gesteld in de onderneming of inrichting, voldoen aan de bepalingen van de besluiten genomen in uitvoering van de communautaire richtlijnen die op deze arbeidsmiddelen van toepassing zijn."},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9e4c19e5733ef047dccdbf49","quote":"Voor zover de bepalingen bedoeld in het eerste lid niet of slechts ten dele van toepassing zijn moeten de arbeidsmiddelen die ter beschikking van de werknemers zijn gesteld in de onderneming of inrichting voldoen aan de algemene minimumvoorschriften bedoeld in de bijlage IV.2-2"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-85e8b506bc912ad98520a083","quote":"behalve indien dit opnieuw inwerking stellen of deze wijziging geen risico voor de blootgestelde werknemers inhoudt."},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-85e8b506bc912ad98520a083","quote":"Het opnieuw in werking stellen of wijzigen van de werking in het kader van het normale programma van een automatische cyclus valt niet onder dit voorschrift."},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a0dbedf713bfc60f880283a6","quote":"voor het opnieuw in werking stellen na stilstand, ongeacht de oorzaak daarvan;"},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a0dbedf713bfc60f880283a6","quote":"voor het bewerkstelligen van een belangrijke wijziging in de werking"},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-85e8b506bc912ad98520a083","quote":"Wanneer het arbeidsmiddel of gevaarlijke onderdelen ervan tot stilstand zijn gekomen, moet de energievoorziening van de betrokken aandrijfmechanismen onderbroken zijn."},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer making work equipment available to workers in the undertaking or establishment.","evidenceIds":["e1","e15"]},"action":{"text":"Ensure work equipment has clearly visible safety controls placed outside the danger zones (except where necessary in certain cases) (3.1); can be started, restarted after a standstill or have its operation changed significantly only by a deliberate action on a control intended for that purpose (3.2); can be stopped completely and safely, with stop overriding start and the power supply to the drive cut once the equipment or its dangerous parts have stopped (3.3); has an emergency stop where its dangers and normal stopping time require it (3.4); where moving parts create a risk of mechanical contact, has guards or devices that are sturdy and cannot easily be bypassed (3.8); can be isolated from each energy source (3.14); carries the necessary warnings and signs (3.15).","evidenceIds":["e1","e10","e2","e19","e20","e3","e4","e21","e13","e5","e14","e11","e6","e7","e8"]},"conditions":[{"text":"Art. IV.2-12: work equipment made available to workers must first comply with the decrees implementing the EU directives applicable to it; only to the extent those do not apply or apply only partly must it meet the general minimum requirements of annex IV.2-2 (together with the applicable ARAB provisions and the specific requirements of book IV title 3 chapter I and title 4 chapter I).","evidenceIds":["e15","e16","e12"]},{"text":"The requirements apply only where the corresponding danger exists for the equipment concerned; for equipment already in use they do not necessarily require the same measures as the essential requirements for new equipment.","evidenceIds":["e12","e9"]}],"exceptions":[{"text":"Point 3.2 does not require a deliberate action for restarting or changing the operation where this involves no risk for exposed workers, nor for restarting or changes within the normal programme of an automatic cycle.","evidenceIds":["e17","e18"]}],"limitations":["Research package rq-476c5312c81a4d2bf6bedccd635ec521. Passages cited: p-a0dbedf713bfc60f880283a6, p-85e8b506bc912ad98520a083, p-4159bcd85783cf64eb1cbfc6, p-9e4c19e5733ef047dccdbf49 (art. IV.2-12).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","This record covers points 3.1 to 3.4, 3.8, 3.14 and 3.15 only, and not every sentence of them (for example the further detail of 3.1 on checking the danger zone and warning signals before start-up, the reach of stop controls in 3.3 and the other guard requirements in 3.8). Not covered here: 3.5 to 3.7 (falling or ejected objects, extraction of gas, vapour, dust and liquids, stabilisation, bursting or breaking parts), 3.9 and 3.10 (lighting, hot or cold parts), 3.11 (warning and alarm signals under book III title 6), 3.16 to 3.19 (safe access, fire, explosion, electricity). Points 3.12 (no use for unsuitable operations) and 3.13 (maintenance when switched off, prohibitions on cleaning, repairing, tightening or lubricating moving dangerous parts, maintenance logs) are record lk-a9d699c7-5309-4d6e-baf7-6425cb7fee68. Art. IV.2-12 is record lk-51872c98-8b8b-46a9-9c52-7069f811f4d7. No Flie behaviour follows directly; listed for completeness of the safety topic.","LR5 improvement 2026-12-12: after two blind Opus initial reviews (run-lr5-opus-w4-57b4-a and -b), stated the subsidiary scope of art. IV.2-12 as a condition with its own evidence and a DEPENDS_ON edge, narrowed the title from 'points 3.1 to 3.19' to the points actually covered, added the 3.2 restart and change-of-operation scope and its exceptions and the 3.3 drive power cut, and listed the points not covered.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-51872c98-8b8b-46a9-9c52-7069f811f4d7","evidenceIds":["e12","e16"],"note":"The annex applies with art. IV.2-12, which makes it subsidiary to the product-directive rules applicable to the equipment."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e22"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. NIV.2-2, Art. IV.2-12."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc

- inputSha256: `27532fb904cc74e7c1bba54090fde73e6973fc75ddc5d6e3acb0f4e2faf039f6`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-72c493d192676a8f37e35596 (context), wellbeing-at-work-code-2017/p-89e860f50072edaff5d037cc (cited), wellbeing-at-work-code-2017/p-6cb14f4490bac2715001a47c (context), wellbeing-at-work-code-2017/p-8be02572c2c98692724073dd (context), wellbeing-at-work-code-2017/p-511390b734f4f1704d5754d1 (cited), wellbeing-at-work-code-2017/p-775b658c9ba44fef40be8e37 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc","kind":"obligation","title":"For workers who habitually use display-screen equipment for a significant part of their normal working time, the employer must see to it that the worker has a special corrective device related only to the screen work, at the employer's cost, where the ophthalmological examination requires it and a normal corrective device does not allow screen work (Codex arts. VIII.2-1 and VIII.2-5, 2°)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"Deze titel is van toepassing op de werkposten uitgerust met beeldschermen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"bestuurdersplaatsen op voertuigen of machines;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"computersystemen in transportmiddelen;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"computersystemen die in de eerste plaats bestemd zijn voor gebruik door het publiek;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"zogenaamde \"draagbare\" systemen die niet aanhoudend worden gebruikt op een werkpost;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"rekenmachines, kassa's en andere apparatuur die voorzien is van een klein beeldscherm voor gegevens of hoeveelheden, dat nodig is voor het directe gebruik van die apparatuur;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"conventionele schrijfmachines met leesvenster."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"gewoonlijk en gedurende een aanzienlijk deel van hun normale werktijd gebruik maken van beeldschermapparatuur"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"moet de werkgever ervoor waken dat de volgende maatregelen worden genomen"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"als de resultaten van het oftalmologisch onderzoek het vereisen en indien een normaal correctiemiddel de uitoefening van werk op een beeldscherm niet mogelijk maakt"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"moet de werknemer beschikken over een speciaal correctiemiddel dat uitsluitend met het betrokken werk verband houdt."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"De kosten van dit speciale middel vallen ten laste van de werkgever."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer of workers who habitually and for a significant part of their normal working time use display-screen equipment.","evidenceIds":["e8","e9"]},"action":{"text":"See to it that the worker has a special corrective device related exclusively to the screen work concerned; the cost of that special device is borne by the employer.","evidenceIds":["e9","e11","e12"]},"conditions":[{"text":"Workstations equipped with display screens (art. VIII.2-1, par. 1).","evidenceIds":["e1"]},{"text":"Only for workers who use display-screen equipment habitually and for a significant part of their normal working time.","evidenceIds":["e8"]},{"text":"The special corrective device is due only if the results of the ophthalmological examination require it and a normal corrective device does not allow work at a screen; the survey trigger of art. VIII.2-5, 1° does not apply to this duty.","evidenceIds":["e10"]}],"exceptions":[{"text":"Title VIII.2 does not apply to driver positions on vehicles or machines, computer systems on means of transport, computer systems mainly intended for public use, 'portable' systems not used continuously at a workstation, calculators, cash registers and other equipment with a small display needed for its direct use, and conventional typewriters with a reading window (art. VIII.2-1, par. 2).","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 12 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","Art. VIII.2-3 was read as context: par. 1 requires a risk analysis of screen workstations at least every five years and appropriate measures; par. 2 lets that analysis be completed, where necessary, with a survey of the workers or another instrument under the occupational physician's responsibility, whose collective results go to the employer and the Committee. Those duties and the work-break measures of par. 3 are not recorded here.","Relevant to office staff rather than site workers using Flie on a phone; whether a phone or tablet is a 'portable' system not used continuously at a workstation is a reading, not verified.","LR5 improvement 2026-12-12: split from lk-b087a8d6-ddc1-4e99-8dd7-4eb518529d22, which a blind final review (run-lr5-opus-w3-finF5-b) found joined art. VIII.2-5, 1° and 2° with different triggers and consequences; this record states item 2° (special corrective device at the employer's cost). The adapted health assessment of item 1° is in lk-2806ae47-9e9f-4b92-9496-76f35b0217ea. The ophthalmological examination itself is not defined in art. VIII.2-5 and was not traced to another article. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b087a8d6-ddc1-4e99-8dd7-4eb518529d22","evidenceIds":["e9"],"note":"Atomic successor: art. VIII.2-5, 2° (special corrective device at the employer's cost)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e13"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VIII.1-6, Art. VIII.2-5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d8846aa0-8bd9-40f5-adb9-3a48f40073f3

- inputSha256: `b656cd8ae3d6ea4fed21b2fb0232eadc11d74ad2b3ae63900574d30fe733dc08`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-9680a75755740e732a5689ff (context), wellbeing-at-work-code-2017/p-8953d75623f46481b32edbc2 (cited), wellbeing-at-work-code-2017/p-144a236f295e33301f87ab61 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d8846aa0-8bd9-40f5-adb9-3a48f40073f3","kind":"obligation","title":"The employer must ensure that workers have sufficient written, understandable information and instructions on the PPE used at work: a general information note on PPE types, risks protected against, conditions of use, foreseeable abnormal situations and lessons from experience, and an instruction note per PPE type on operation, use, checks, maintenance and storage and expiry date, supplemented where needed by the prevention advisers and signed \"seen\" by the head of the internal service (Codex art. IX.2-23)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"neemt de werkgever de nodige maatregelen om ervoor te zorgen dat de werknemers over voldoende informatie en over instructies betreffende de op het werk aangewende PBM beschikken."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"Deze informatie en instructies moeten schriftelijk opgesteld worden en voor de betrokken werknemers begrijpelijk zijn."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"de diverse soorten PBM die in de onderneming of inrichting worden gebruikt of kunnen worden gebruikt;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"de risico's waartegen de PBM de werknemer beschermen;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"de omstandigheden waarin de PBM dienen te worden gebruikt zoals bepaald in artikel IX.2-5;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"de voorzienbare abnormale situaties die zich kunnen voordoen;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"de conclusies genomen op basis van ervaring bij het gebruik van PBM."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"De instructienota opgesteld voor elk type PBM dat in de onderneming wordt gebruikt bevat de nodige aanduidingen betreffende:"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"de werking;"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"het gebruik;"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"het nazicht;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"het onderhoud en de opslag;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"de vervaldatum."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"\"voor gezien\" getekend door de preventieadviseur belast met de leiding van de interne dienst"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"aangevuld door de preventieadviseur arbeidsveiligheid en de"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"The employer of workers who use PPE at work.","evidenceIds":["e2"]},"action":{"text":"Without prejudice to art. I.2-21, take the measures needed so that workers have sufficient information and instructions on the PPE used at work, drawn up in writing and understandable for them: a general information note (PPE types used or that may be used, risks protected against, conditions of use set under art. IX.2-5, foreseeable abnormal situations, conclusions drawn from experience) and an instruction note per PPE type used (operation, use, checks, maintenance and storage, expiry date).","evidenceIds":["e2","e3","e4","e10","e11","e5","e12","e6","e13","e14","e15","e7","e8"]},"conditions":[{"text":"The notes are supplemented where needed by the safety prevention adviser and the occupational physician, each for their own field, and signed \"seen\" by the prevention adviser heading the internal service (or, where applicable, the section of the internal service).","evidenceIds":["e16","e9"]}],"limitations":["Research package rq-5640b5c0df8caecf7323564ac99f7029. Passage cited: p-8953d75623f46481b32edbc2 (art. IX.2-23).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Related, read in the archived text: art. I.2-21 (p-1f85bf077645efb1a5210a7c, record lk-32193c22-fd30-45be-a27c-93517e34b6f8) is the general training duty this article applies without prejudice to; art. IX.2-5 (p-548874e8b8f10a1e24050a74, record lk-5ee40a18-b906-48e5-ae22-affa9fece317) has the employer set the conditions of use, which the general note reflects; art. IX.2-17 (p-470e9596c02fe07d0ae70c60) has the employer see to actual and correct use taking account of these instructions; the workers' duty to follow the instructions is record lk-63876a5e-1f82-4f57-9383-e00f6c771c15. Art. IX.2-23, § 3 was amended by the royal decree of 14 May 2019 (in force 21 June 2019), which is not archived.","Flie could hold the company's PPE notes as documents, but must not claim they meet these requirements.","LR5 improvement 2026-12-12: split from the compound record lk-1ccd8903-5cc9-4851-a16f-f2c5abd5341e, which two blind Opus initial reviews (run-lr5-opus-w3-0439-a and -b) found joined a worker duty (art. IX.2-22) and an employer duty (art. IX.2-23); this record states the employer duty. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1ccd8903-5cc9-4851-a16f-f2c5abd5341e","evidenceIds":["e2"],"note":"Atomic successor: the employer's information and instruction-note duty of art. IX.2-23."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. IX.2-23. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-de38d7ac-c88b-4ec9-b693-233bdb2b14b3

- inputSha256: `f118448e1905b1aa5527db0590cb1cade73c4359226bd342d5e168ac3356b875`
- dependencyDigests: `{"lk-4d04814a-a8bf-48f9-89ac-db4e7103ccc1": "fbb350f6946d80951cd809d1927c34e6f0a2a62ad263ad161ba34aa9408f42f2"}`
- passages: wellbeing-at-work-code-2017/p-b01f47a96e0ad132888118b4 (context), wellbeing-at-work-code-2017/p-ff689fac8d1002b20e3392ab (cited), wellbeing-at-work-code-2017/p-2c17d9be33ca30fd722732be (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de38d7ac-c88b-4ec9-b693-233bdb2b14b3","kind":"obligation","title":"Where the art. X.1-2 risk analysis shows that a night service involves special risks or physical or mental strain, the employer must build in safeguards such as specific health surveillance, ergonomic adaptation of workstations and limiting those risks as far as possible; the measures are first submitted to the Committee for advice and form part of the global prevention plan (Codex art. X.1-3)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ff689fac8d1002b20e3392ab","quote":"Als uit de resultaten van de in artikel X.1-2 bedoelde risicoanalyse blijkt dat een bepaalde nachtprestatie bijzondere risico's of lichamelijke of geestelijke spanningen met zich meebrengt"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ff689fac8d1002b20e3392ab","quote":"moet de werkgever maatregelen nemen door waarborgen in te bouwen, zoals:"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ff689fac8d1002b20e3392ab","quote":"zorgen voor een gezondheidstoezicht dat specifiek is afgestemd op de bijzondere risico's"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ff689fac8d1002b20e3392ab","quote":"aanpassen van de werkposten op basis van ergonomische criteria;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ff689fac8d1002b20e3392ab","quote":"de bijzondere risico's en de lichamelijke of geestelijke spanningen zo veel mogelijk beperken"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ff689fac8d1002b20e3392ab","quote":"worden vooraf ter advies voorgelegd aan het Comit"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ff689fac8d1002b20e3392ab","quote":"maken integraal deel uit van het globaal preventieplan"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer whose workers do night work or shift work.","evidenceIds":["e2"]},"action":{"text":"Take measures by building in safeguards, such as (the list is open, 'zoals'): health surveillance specifically adapted to the special risks and strain; adapting workstations on ergonomic criteria; limiting the special risks and strain as far as possible, taking account of the risks inherent in all night and shift work and of the addition and combination of their effects. Submit the measures beforehand to the Committee for advice and include them in the global prevention plan (art. I.2-8).","evidenceIds":["e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The results of the art. X.1-2 risk analysis show that a particular night service involves special risks or physical or mental strain.","evidenceIds":["e1"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 12 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","Arts. X.1-5 (prior health assessment before night or shift work; periodic assessment; targeted examinations added where the X.1-2 analysis showed special risks or strain) and X.1-7 (information to night and shift workers on the risks, the X.1-3 measures and how the service and first aid are organised) were read as context and are separate duties not recorded here. Art. X.1-4 and annex X.1-1 were not read. Night work is unusual for small construction firms but occurs on road and rail works.","LR5 improvement 2026-12-12: split from the compound record lk-1e7e6dc1-07bc-4a13-a251-6a64cc5006eb, which an independent review found joined independently amendable duties with different triggers or actors; this record is based on the archived consolidated text and the original keeps its text, evidence and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e7e6dc1-07bc-4a13-a251-6a64cc5006eb","evidenceIds":["e1"],"note":"Atomic successor of the compound record."},{"type":"DEPENDS_ON","target":"lk-4d04814a-a8bf-48f9-89ac-db4e7103ccc1","evidenceIds":["e1"],"note":"Triggered by the result of the art. X.1-2 risk analysis recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. X.1-3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34

- inputSha256: `923194d66dee0861d734797b14d1b15d6c64437b8aa7958b08be4aa2043536ce`
- dependencyDigests: `{"lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef": "781ecf278b461b5401b7a97e257f9af87d83ca49413330e2a1af563fe4cabc25"}`
- passages: wellbeing-at-work-code-2017/p-24aa1117893cacca03ac5cfc (context), wellbeing-at-work-code-2017/p-08435fca4ce01504b64dfcce (cited), wellbeing-at-work-code-2017/p-cc0af8b3e6ca4a313999728e (context), wellbeing-at-work-code-2017/p-2a917575c2fb90896b6f865c (context), wellbeing-at-work-code-2017/p-de9c96586444cd9b458b747b (cited), wellbeing-at-work-code-2017/p-8e2e757b33f065c5fb6b2145 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34","kind":"obligation","title":"Codex on well-being at work art. IX.2-9: every PPE must be suitable for the risks to be prevented without itself increasing risk, fit the prevailing workplace conditions, meet the worker's ergonomic, comfort and health requirements, and fit the wearer after adjustment; where several risks require several PPE worn together, they are compatible and remain effective","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-08435fca4ce01504b64dfcce","quote":"Ieder PBM moet in elk geval:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-08435fca4ce01504b64dfcce","quote":"geschikt zijn voor de te voorkomen risico's, zonder zelf een verhoogd risico in te houden;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-08435fca4ce01504b64dfcce","quote":"beantwoorden aan de heersende omstandigheden op de arbeidsplaats;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-08435fca4ce01504b64dfcce","quote":"afgestemd zijn op de vereisten met betrekking tot de ergonomie, het comfort en de gezondheid van de werknemer;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-08435fca4ce01504b64dfcce","quote":"na de nodige afstelling geschikt zijn voor de drager."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-08435fca4ce01504b64dfcce","quote":"Indien de aanwezigheid van meerdere risico's het nodig maakt tegelijkertijd meerdere PBM te dragen, dan zijn deze op elkaar afgestemd en blijven zij doeltreffend voor de betrokken risico's."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"Deze titel is van toepassing op de PBM bedoeld in artikel I.1-4,"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"gewone en uniforme werkkledij die niet specifiek bedoeld is om"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"PBM specifiek voor militairen, politieagenten en personeel van de ordediensten;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"PBM van wegvervoermiddelen;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"zelfverdedigings- of afschrikkingsmateriaal;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"draagbare apparaten voor het opsporen en het signaleren van risico's en belastings factoren."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"sportuitrusting;"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"<KB 2024-05-12/20, art. 127, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Every employer providing PPE (the article states requirements every PPE must meet; read with art. IX.2-8, which makes the employer the provider).","evidenceIds":["e1"]},"action":{"text":"Ensure every PPE: (1) is suitable for the risks to be prevented without itself creating an increased risk; (2) fits the prevailing conditions at the workplace; (3) meets the requirements of ergonomics, comfort and health of the worker; (4) fits the wearer after the necessary adjustment. Where several risks require wearing several PPE at the same time, they are compatible and remain effective against the risks concerned.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Scope of book IX title 2 (art. IX.2-1): PPE as defined in art. I.1-4, 27°, except (a) ordinary work clothing and uniforms not specifically meant to protect the worker's well-being, (b) PPE specific to the military, police and public-order staff, (c) PPE of road transport means, (d) sports equipment, (e) self-defence or deterrence equipment, (f) portable devices for detecting and signalling risks and nuisances.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"]}],"limitations":["LR5 improvement 2026-12-12: split from lk-b65ea80e-614c-4c88-9859-ec873451ccfe after two independent LR5 reviews (ATOMICITY, MAJOR); quotes re-verified against the archived text.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 12 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","PPE is provided by the employer free of charge to workers (art. IX.2-3, p-a78aa8bd2a3376ba5abc507d, read for this improvement); that rule is not part of this proposition.","The definition of PPE in art. I.1-4, 27°, was not read for this proposition.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b65ea80e-614c-4c88-9859-ec873451ccfe","evidenceIds":["e1"],"note":"Atomic successor: the characteristics every PPE must have under art. IX.2-9."},{"type":"DEPENDS_ON","target":"lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef","evidenceIds":["e7"],"note":"The duty applies to PPE within the scope of book IX title 2 set by art. IX.2-1, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. IX.2-1, Art. IX.2-9. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dff0b74a-1108-4865-8401-e5edad941436

- inputSha256: `69fa9deca5a6b970f2944054947dd843b9d27f21f8ae88af4b9d981222088c2f`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-420c1171c6e51b8783b725d8 (cited), wellbeing-at-work-code-2017/p-d00fbcc373fc1768252c4a41 (cited), wellbeing-at-work-code-2017/p-d2a0708a07465d43696a1539 (cited), wellbeing-at-work-code-2017/p-164ac1f41e2e040aee5046e2 (context), wellbeing-at-work-code-2017/p-734670898330594a72b68665 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dff0b74a-1108-4865-8401-e5edad941436","kind":"obligation","title":"Work clothing for soiling activities (not protective clothing, which is PPE) must offer all safety, health and quality guarantees, introduce or increase no risk, suit the activity and the working conditions, take ergonomic requirements into account, fit the worker and be non-allergenic, durable, tear-resistant and suited to the season, and its outside may show only the company name, the worker's name, function marks and a barcode (Codex arts. IX.3-1 and IX.3-2)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"alle veiligheids-, gezondheids- en kwaliteitswaarborgen bieden;"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"aangepast zijn zodat zij zelf geen risico invoert of bestaande risico's verhoogt;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"aangepast zijn aan de eisen voor het uitoefenen van de activiteiten door de werknemer en aan de geldende arbeidsvoorwaarden;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"rekening houden met de ergonomische eisen;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"aangepast zijn aan de maten van de werknemer;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"vervaardigd zijn uit niet - allergeen materiaal, slijtvast en niet scheurbaar zijn, en aangepast aan de seizoenen."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"De werkkledij mag aan de buitenkant geen opschriften vertonen, behalve, in voorkomend geval, de benaming van de onderneming, de naam van de werknemer, de merktekens van zijn functie en een \"streepjescode\"."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d2a0708a07465d43696a1539","quote":"zonder kosten voor de werknemers, werkkledij ter beschikking van de werknemers vanaf het begin van hun werkzaamheden"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"De werknemers dragen tijdens hun normale activiteiten werkkledij, indien de aard van de activiteiten bevuilend is en deze activiteiten geen risico's inhouden die het dragen van beschermende kledij noodzakelijk maken."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"De kledij die bedoeld is om de werknemer te beschermen tegen risico's, ongeacht of ze ook tegen bevuiling beschermt, is een PBM waarop de bepalingen van titel 2 van dit boek van toepassing zijn."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"wordt dit uniform of deze gestandaardiseerde kledij niet beschouwd als werkkledij, tenzij dit uniform of deze gestandaardiseerde kledij eveneens bedoeld is om te vermijden dat de werknemer zich vuil maakt door de aard van zijn activiteiten."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"(1)<KB 2023-06-11/05, art. 3, 025; Inwerkingtreding : 01-08-2023>"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"(1)<KB 2023-06-11/05, art. 2, 025; Inwerkingtreding : 01-08-2023>"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d2a0708a07465d43696a1539","quote":"<KB 2024-05-12/20, art. 129, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"<KB 2023-06-11/05, art. 3, 025; Inwerkingtreding : 01-08-2023>"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"<KB 2023-06-11/05, art. 2, 025; Inwerkingtreding : 01-08-2023>"}],"actor":{"text":"The employer, which provides the work clothing (art. IX.3-3); the requirements are stated as requirements on the clothing itself.","evidenceIds":["e8"]},"action":{"text":"Ensure the work clothing offers all safety, health and quality guarantees; introduces no risk and does not increase existing risks; is adapted to the requirements of the worker's activities and the working conditions; takes ergonomic requirements into account; fits the worker; and is made of non-allergenic, wear-resistant and tear-resistant material suited to the seasons. Its outside shows no inscriptions other than, where applicable, the company name, the worker's name, the marks of the worker's function and a barcode.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Work clothing within Book IX title 3: clothing worn during normal activities that are soiling and carry no risks requiring protective clothing. Clothing meant to protect against risks, whether or not it also protects against soiling, is PPE governed by title 2 of Book IX; a uniform or standardised clothing prescribed by royal decree or a generally binding collective agreement is not work clothing unless it is also meant to keep the worker clean (art. IX.3-1).","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"Art. IX.3-1 was replaced and item 2° of art. IX.3-2 § 1 amended by the royal decree of 11 June 2023, in force 1 August 2023.","evidenceIds":["e13","e12"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 15 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Negative scenario: clothing meant to protect against a risk on a site is PPE under Book IX title 2 and is not governed by this record, even if it also protects against soiling.","The worker's prohibition on loose work clothing near moving dangerous equipment (art. IX.3-2 § 1, last paragraph) is stated in lk-ad00aa71-f9f1-4ee2-a0fd-32f20be43b3d.","Relevance to Flie: printing a worker's name or a barcode on clothing is allowed by this text; Flie should not suggest other personal data on clothing.","LR5 improvement 2026-12-15 (Opus, run-lr5-opus-w5-2032-imp): split from the compound record lk-e27e32ef-d8a4-48d7-ad97-669173a34162, which two blind Opus initial reviews (run-lr5-opus-w5-2032-a and -b) found bundled the requirements on the work clothing provided by the employer with the separate prohibition, addressed to the worker, on wearing loose work clothing near moving dangerous equipment; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e27e32ef-d8a4-48d7-ad97-669173a34162","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e14","e15","e16"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. IX.3-3, Art. IX.3-2, Art. IX.3-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e15ff631-ff39-4f9f-9389-8932cf0e33f5

- inputSha256: `0f09f6438523c1d118c1bb46ccfe7cc015264bd5cf5c5be7a9574fe27d579699`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-44eaf19339b2822e6b3f6a27 (context), wellbeing-at-work-code-2017/p-b57d005042e78362282c4565 (cited), wellbeing-at-work-code-2017/p-bab7fd6afb7948387b197b1b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e15ff631-ff39-4f9f-9389-8932cf0e33f5","kind":"obligation","title":"Codex on well-being at work art. VI.1-27: the employer gives the Committee and the workers concerned the risk-analysis data, information on the hazardous agents present (identity, location, risks, limit values), training on precautions and self-protection, access to every safety data sheet (with a copy to workers' representatives on request) and the measurement report, in a form matching the risk and updated when circumstances change; training for diisocyanates must also meet REACH annex XVII","jurisdiction":"BE","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57d005042e78362282c4565","quote":"informatie over gevaarlijke chemische agentia op de arbeidsplaats, zoals hun identiteit en de plaats waar ze zich bevinden"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57d005042e78362282c4565","quote":"opleiding en informatie over passende voorzorgsmaatregelen en over maatregelen om zichzelf en de andere werknemers op de arbeidsplaats te beschermen;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57d005042e78362282c4565","quote":"toegang tot elk veiligheidsinformatieblad"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57d005042e78362282c4565","quote":"Op eenvoudig verzoek van de werknemersvertegenwoordigers in het Comit"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57d005042e78362282c4565","quote":"wordt steeds aangepast aan gewijzigde omstandigheden."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57d005042e78362282c4565","quote":"Voor diisocyanaten moet de opleiding eveneens voldoen aan de eisen, opgenomen in bijlage XVII bij Verordening (EG) nr. 1907/2006."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57d005042e78362282c4565","quote":"van mondelinge communicatie tot individueel onderricht en opleiding, ondersteund met schriftelijke informatie"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57d005042e78362282c4565","quote":"De werkgever draagt er zorg voor dat het Comit"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57d005042e78362282c4565","quote":"de overeenkomstig artikel VI.1-6 tot VI.1-10 verkregen gegevens"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57d005042e78362282c4565","quote":"desbetreffende grenswaarden voor beroepsmatige blootstelling en andere wettelijke bepalingen;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57d005042e78362282c4565","quote":"het verslag van de metingen bedoeld in artikel VI.1-57."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b57d005042e78362282c4565","quote":"<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>"}],"actor":{"text":"The employer, towards the Committee and the workers concerned.","evidenceIds":["e8"]},"action":{"text":"Provide the risk-analysis data, information on the hazardous agents present (identity, location, risks, limit values), training on precautions and protection, access to every safety data sheet and the measurement report.","evidenceIds":["e1","e2","e3","e9","e10","e11"]},"conditions":[{"text":"Workers' representatives get a copy of safety data sheets on simple request.","evidenceIds":["e4"]},{"text":"Form ranges from oral communication to individual training with written support, according to the risk.","evidenceIds":["e7"]},{"text":"Diisocyanate training must also meet REACH annex XVII.","evidenceIds":["e6"]}],"timing":[{"text":"Update the information whenever circumstances change.","evidenceIds":["e5"]}],"limitations":["Research package rq-ae302a8c337df511aeab04d3ce98a31b (wellbeing-at-work-code-2017). Assigned passages p-b57d005042e78362282c4565.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Diisocyanate sentence inserted by the royal decree of 16 November 2023 (in force 14 December 2023). REACH annex XVII was not read here.","For Flie: giving workers access to safety data sheets per site in the app is a plausible optional feature; storing training records (date, topic) fits existing patterns. It must not be presented as full compliance.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.1-27. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-eaa8aebf-461e-4416-8e65-b8557f9aefe6

- inputSha256: `12e272a009ae69026f469590c3dce05bdea8a142abefaf42dd1072d8c1784ae9`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-2bc10ead59aab953bb2db727 (context), wellbeing-at-work-code-2017/p-bc3bc507f3b3517f96362a78 (cited), wellbeing-at-work-code-2017/p-79646b20a768223b3f102023 (context), wellbeing-at-work-code-2017/p-c383ec9a53865e4d5f9c24d6 (context), wellbeing-at-work-code-2017/p-47958023bd3d7e37e64a6fc3 (cited), wellbeing-at-work-code-2017/p-eb446d9983ddbdc858c89cf8 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eaa8aebf-461e-4416-8e65-b8557f9aefe6","kind":"prohibition","title":"It is forbidden to use, in glue, solvents containing more than 1 % by volume of carbon disulphide (Code art. VI.1-33)","jurisdiction":"BE","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bc3bc507f3b3517f96362a78","quote":"Het is verboden in lijm oplosmiddelen te gebruiken die meer dan 1 volumeprocent koolstofdisulfide bevatten."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-47958023bd3d7e37e64a6fc3","quote":"Deze titel is van toepassing wanneer chemische agentia, die risico's opleveren die het gevolg zijn of vermoedelijk zullen zijn van de effecten van die agentia, op de arbeidsplaats aanwezig zijn of aanwezig kunnen zijn of wanneer een beroepsactiviteit wordt uitgeoefend waarbij chemische agentia betrokken zijn."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employers and workers within the scope of the Code (reading: the prohibition is impersonal and names no duty-holder); Book VI title 1 applies where chemical agents presenting risks are or may be present at the workplace or an occupational activity involves chemical agents (art. VI.1-1).","evidenceIds":["e2"]},"action":{"text":"Do not use, in glue, solvents that contain more than 1 % by volume of carbon disulphide.","evidenceIds":["e1"]},"quantities":[{"text":"More than 1 % by volume of carbon disulphide in the solvent ('meer dan': exclusive; a solvent with exactly 1 % is not covered by this prohibition).","evidenceIds":["e1"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 12 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","The ministerial derogations of arts. VI.1-30 and VI.1-31 (passages p-549a28a96db16f0ad9222642, p-c67734b92a2295b1995341e0) cover only the art. VI.1-29 prohibitions, not this article; no exception was found in the archived text. Whether REACH or product rules also restrict the substance was not checked.","This is the one of the three former prohibitions most likely to touch construction work (adhesives); Flie cannot check product composition (our inference).","LR5 improvement 2026-12-12: split from the compound record lk-84a845ab-0bb4-4cf9-b7cc-9412954faf70, which two independent reviews (run-lr5-opus-w4-fadf-a and -b) found joined independently amendable duties with different triggers or actors; this record is based on the archived consolidated text and the original keeps its text, evidence and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-84a845ab-0bb4-4cf9-b7cc-9412954faf70","evidenceIds":["e1"],"note":"Atomic successor of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e3"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VI.1-33, Art. VI.1-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f2229055-7513-4e82-b1b6-ce95891bd8fb

- inputSha256: `5d4882ef85b20aaf5ca3aa168f30c0754f37432264539384e85f6cc7105f2980`
- dependencyDigests: `{"lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b": "113f4b694cc2edb664f3d6a28daa5d5d385c00d5df3de9f3be83318864dac8fc"}`
- passages: wellbeing-at-work-code-2017/p-ac97b1ac5ba49c1cc99468f5 (context), wellbeing-at-work-code-2017/p-775d59d5ebdc98a4f22612b5 (cited), wellbeing-at-work-code-2017/p-575b3a7fbd7b03203d831793 (context), wellbeing-at-work-code-2017/p-aef756fd49661ab3563aaa0f (context), wellbeing-at-work-code-2017/p-6fac31ca15e05925591276a7 (cited), wellbeing-at-work-code-2017/p-7fd27f0124239f38da31999f (context), fps-asbestos-faq/p-2a17b2c439684ba793cd5277 (context), fps-asbestos-faq/p-b8eb4932f08e16edabcc571c (cited), fps-asbestos-faq/p-ce2aa2877a995d2315826527 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2229055-7513-4e82-b1b6-ce95891bd8fb","kind":"obligation","title":"Codex on well-being at work art. VI.3-54 (first paragraph replaced from 22 December 2025): the simple-handling technique may be used only for the cases of annex VI.3-2, A, always with the prevention measures of annex VI.3-2, B; annex VI.3-2, A is not in the archived consolidation, so its list of cases is unknown from binding text, and the FAQ's paraphrase of its point 1° (undamaged bonded asbestos with no visible free fibres whose removal does not change its state) is guidance","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-775d59d5ebdc98a4f22612b5","quote":"De techniek van de eenvoudige handelingen zijn methodes van verwijdering van asbest of asbesthoudend materiaal die uitsluitend mogen worden toegepast voor de gevallen bedoeld in bijlage VI.3-2, A."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-775d59d5ebdc98a4f22612b5","quote":"Hierbij worden steeds de preventiemaatregelen, zoals bedoeld in bijlage VI.3-2, B, in acht genomen."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-775d59d5ebdc98a4f22612b5","quote":"(1)<KB 2025-12-19/29, art. 27, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fac31ca15e05925591276a7","quote":"hechtgebonden asbest : asbestcement, asbesthoudende tegels en vloerbekledingen, asbesthoudende bitumen en roofingproducten en asbesthoudende pakkingen en dichtingen waarvan het bindmiddel bestaat uit cement, bitumen, kunststof of lijm die niet beschadigd zijn of in goede staat verkeren;"},{"id":"e5","sourceId":"fps-asbestos-faq","passageId":"p-b8eb4932f08e16edabcc571c","quote":"De techniek van de eenvoudige handelingen mag onder meer worden toegepast bij de verwijdering van hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand"},{"id":"e6","sourceId":"fps-asbestos-faq","passageId":"p-b8eb4932f08e16edabcc571c","quote":"Dit neemt niet weg dat het nog altijd verplicht is om alle mogelijke middelen in te zetten om de vrijstelling van asbeststof, dus asbestvezels, zo laag als technisch mogelijk te houden."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-775d59d5ebdc98a4f22612b5","quote":"<KB 2025-12-19/29, art. 27, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer or undertaking that removes asbestos or asbestos-containing material and chooses the simple-handling technique.","evidenceIds":["e1","e5"]},"action":{"text":"Uses the simple-handling technique only for the cases referred to in annex VI.3-2, A, and always applies the prevention measures of annex VI.3-2, B (art. VI.3-54).","evidenceIds":["e1","e2"]},"conditions":[{"text":"FAQ (guidance): annex VI.3-2, A, 1° covers among others the removal of bonded asbestos that is not damaged or shows no visible free fibres and whose removal does not change its state, provided the other conditions of the technique can be met. Bonded asbestos is defined in art. VI.3-2, 2° as asbestos cement, asbestos-containing tiles and floor coverings, bitumen and roofing products, gaskets and seals with a cement, bitumen, plastic or glue binder that are not damaged or are in good condition. The annex text itself is not archived.","evidenceIds":["e4","e5"]},{"text":"FAQ (guidance): although the former condition of less than 0.01 fibre/cm3 in ambient air was dropped for simple handling, all possible means must still be used to keep the release of asbestos fibres as low as technically possible; the binding duty to keep exposure as low as technically possible is art. VI.3-38 (lk-3541f087-b0df-4427-9c9e-23ee344c0a9c).","evidenceIds":["e6"]}],"timing":[{"text":"The first paragraph of art. VI.3-54 was replaced by the royal decree of 19 December 2025, art. 27, in force 22 December 2025.","evidenceIds":["e3"]}],"limitations":["Split in LR5 from lk-ee8c998e-b53d-482a-b09a-e4e1713bdd9a; Codex passages p-775d59d5ebdc98a4f22612b5 (art. VI.3-54) and p-6fac31ca15e05925591276a7 (art. VI.3-2); FAQ passage p-b8eb4932f08e16edabcc571c.","Annex VI.3-2 of the Codex is not in the archived Justel consolidation, and the royal decree of 19 December 2025 (asbestos-codex-amendment-royal-decree-2025-12-19) amends only its point B (art. 35); the list of cases in point A is therefore unknown from binding text, and the FAQ's paraphrase of it cannot be verified.","Art. VI.3-54 sits in chapter X of title 3 (specific technical prevention measures for demolition and removal of asbestos); who may use simple handling is in art. VI.3-50 (lk-2dc94770-8b07-43a6-ae27-e8f03239941e) and art. VI.4-20; the choice among the three techniques is in art. VI.3-53 (lk-23f17391-9753-4f84-b299-dcb9abe06448). Removal outside simple handling and the glove bag uses the hermetically sealed zone (art. VI.3-61, lk-9cfb02f4-ad6a-4fe3-9c33-6e2de2a99392).","Codex text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose notes date the wording inserted or replaced by the royal decree of 19 December 2025 from 22 December 2025; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so some quotes stop before those characters.","The FOD WASO web page 'Vragen en antwoorden over asbest' (fps-asbestos-faq, archived snapshot; the page says it was last updated on 30/06/2026) is guidance by the federal public service, not law. Where it goes beyond or differs from the Codex, the Codex leads; FAQ statements are labelled as guidance in this record.","For Flie: technique choice belongs to the removal company's work plan; Flie can at most store the plan and the technique named for a work order.","LR5 improvement 2026-12-16: new record from the split of lk-ee8c998e-b53d-482a-b09a-e4e1713bdd9a (initial reviews run-lr5-opus-w15-9e77-a f1 and f2, run-lr5-opus-w15-9e77-b f1 and f2): the scope of simple handling now rests on Codex arts. VI.3-54 and VI.3-2, 2°; annex VI.3-2, A is recorded as not archived and the FAQ paraphrase as guidance.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-ee8c998e-b53d-482a-b09a-e4e1713bdd9a","evidenceIds":["e5","e6"],"note":"Atomic successor: the general scope of simple handling (Codex art. VI.3-54), with the FAQ's paraphrase of annex VI.3-2, A, 1° as guidance."},{"type":"DEPENDS_ON","target":"lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b","evidenceIds":["e2"],"note":"The prevention measures of annex VI.3-2, B that art. VI.3-54 makes mandatory are stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e7","e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-54, Art. VI.3-2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f3123f09-40db-4803-be6c-72739041e58d

- inputSha256: `175435a4cffdae607ef5c83d4b29d75724c369ea1be89eb050ec0e6b04e5e60e`
- dependencyDigests: `{"lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef": "781ecf278b461b5401b7a97e257f9af87d83ca49413330e2a1af563fe4cabc25", "lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34": "923194d66dee0861d734797b14d1b15d6c64437b8aa7958b08be4aa2043536ce"}`
- passages: wellbeing-at-work-code-2017/p-9afd5046753ba15b713fd067 (context), wellbeing-at-work-code-2017/p-24aa1117893cacca03ac5cfc (cited), wellbeing-at-work-code-2017/p-08435fca4ce01504b64dfcce (context), wellbeing-at-work-code-2017/p-2a917575c2fb90896b6f865c (context), wellbeing-at-work-code-2017/p-de9c96586444cd9b458b747b (cited), wellbeing-at-work-code-2017/p-8e2e757b33f065c5fb6b2145 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3123f09-40db-4803-be6c-72739041e58d","kind":"obligation","title":"Codex on well-being at work art. IX.2-8: the employer may provide workers only with PPE whose design and construction meet the decrees transposing the EU directives on PPE manufacture; additions and accessories not covered by a European directive are made to the most suitable recognised rules of good workmanship; PPE put into use before 1 July 1995 that does not meet those decrees may still be provided if it meets art. IX.2-9","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-24aa1117893cacca03ac5cfc","quote":"De werkgever mag uitsluitend PBM ter beschikking stellen van de werknemers die inzake ontwerp en constructie beantwoorden aan de bepalingen van de besluiten tot omzetting van de communautaire richtlijnen betreffende de fabricage van PBM."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-24aa1117893cacca03ac5cfc","quote":"waarvan de aanvullingen of de accessoires niet onderworpen zijn aan een Europese richtlijn die betrekking heeft op hun ontwerp en hun constructie, zorgt hij ervoor dat deze aanvullingen of accessoires worden vervaardigd op basis van de meest geschikte erkende regels van goed vakmanschap."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-24aa1117893cacca03ac5cfc","quote":"1 juli 1995 en die niet in overstemming zijn met de bepalingen van de besluiten tot omzetting van de communautaire richtlijnen betreffende de fabricage van PBM, verder ter beschikking stellen van de werknemers, indien ze voldoen aan de eisen omschreven in artikel IX.2-9."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-24aa1117893cacca03ac5cfc","quote":"De werkgever mag de PBM die in gebruik genomen zijn v"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"Deze titel is van toepassing op de PBM bedoeld in artikel I.1-4,"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"gewone en uniforme werkkledij die niet specifiek bedoeld is om"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"PBM specifiek voor militairen, politieagenten en personeel van de ordediensten;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"PBM van wegvervoermiddelen;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"zelfverdedigings- of afschrikkingsmateriaal;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"draagbare apparaten voor het opsporen en het signaleren van risico's en belastings factoren."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"sportuitrusting;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"<KB 2024-05-12/20, art. 127, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Every employer providing PPE to its workers.","evidenceIds":["e1"]},"action":{"text":"Provide workers only with PPE whose design and construction meet the decrees transposing the EU directives on the manufacture of PPE; where PPE has additions or accessories not subject to a European directive on their design and construction, ensure these are made to the most suitable recognised rules of good workmanship.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope of book IX title 2 (art. IX.2-1): PPE as defined in art. I.1-4, 27°, except (a) ordinary work clothing and uniforms not specifically meant to protect the worker's well-being, (b) PPE specific to the military, police and public-order staff, (c) PPE of road transport means, (d) sports equipment, (e) self-defence or deterrence equipment, (f) portable devices for detecting and signalling risks and nuisances.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11"]}],"exceptions":[{"text":"PPE put into use before 1 July 1995 that does not meet the transposing decrees may still be provided if it meets the requirements of art. IX.2-9 (recorded in lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34).","evidenceIds":["e4","e3"]}],"limitations":["LR5 improvement 2026-12-12: split from lk-b65ea80e-614c-4c88-9859-ec873451ccfe after two independent LR5 reviews (ATOMICITY, MAJOR); quotes re-verified against the archived text.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 12 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","PPE is provided by the employer free of charge to workers (art. IX.2-3, p-a78aa8bd2a3376ba5abc507d, read for this improvement); that rule is not part of this proposition.","The definition of PPE in art. I.1-4, 27°, was not read for this proposition.","Regulation (EU) 2016/425 now governs PPE manufacture; the article still refers to the decrees transposing the directives. How the reference maps onto the Regulation was not checked.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b65ea80e-614c-4c88-9859-ec873451ccfe","evidenceIds":["e1"],"note":"Atomic successor: the conformity rule of art. IX.2-8 with its transitional exception."},{"type":"DEPENDS_ON","target":"lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef","evidenceIds":["e5"],"note":"The duty applies to PPE within the scope of book IX title 2 set by art. IX.2-1, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34","evidenceIds":["e3"],"note":"The pre-1995 transitional exception requires compliance with art. IX.2-9, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. IX.2-1, Art. IX.2-8. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f44d1176-7571-473c-a022-b1c1f1200c72

- inputSha256: `f5991c7e61664c471c21b05c7da88e0d1d0cd2be75cdc85087c7b92020d633a3`
- dependencyDigests: `{"lk-2ad3be53-a61f-4bc4-802d-704827eb38d3": "b316bb3c10a96145cc3fd334cebca1a8f6d206ecd006ca01be5ba378cc952477"}`
- passages: wellbeing-at-work-code-2017/p-0f53f90ab7c9a29334865f3a (context), wellbeing-at-work-code-2017/p-e79a34b46b31611ab3c568ac (cited), wellbeing-at-work-code-2017/p-fb78cd6c8d3c1521327196c7 (context), wellbeing-at-work-code-2017/p-c383ec9a53865e4d5f9c24d6 (context), wellbeing-at-work-code-2017/p-47958023bd3d7e37e64a6fc3 (cited), wellbeing-at-work-code-2017/p-eb446d9983ddbdc858c89cf8 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f44d1176-7571-473c-a022-b1c1f1200c72","kind":"obligation","title":"Where health surveillance shows that a worker's exposure to a hazardous chemical agent can be linked to a demonstrable disease or harmful health effects, or that a binding biological limit value is exceeded, the occupational physician informs the worker of his personal results and gives information and advice on the surveillance he should undergo after exposure ends (Code art. VI.1-42)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e79a34b46b31611ab3c568ac","quote":"op de hoogte gesteld van de uitslag die op hem persoonlijk betrekking heeft, en krijgt informatie en advies over het gezondheidstoezicht dat hij na be"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e79a34b46b31611ab3c568ac","quote":"indien uit het gezondheidstoezicht blijkt :"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e79a34b46b31611ab3c568ac","quote":"dat de blootstelling van de werknemer aan een gevaarlijk chemisch agens op het werk van die aard is dat de [1 preventieadviseur-arbeidsarts]1 een verband kan leggen tussen die blootstelling en een aantoonbare ziekte of schadelijke gevolgen voor de gezondheid ofwel"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e79a34b46b31611ab3c568ac","quote":"dat een bindende biologische grenswaarde is overschreden."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e79a34b46b31611ab3c568ac","quote":"Art. VI.1-42.De werknemer wordt door de [1 preventieadviseur-arbeidsarts]1"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-47958023bd3d7e37e64a6fc3","quote":"Deze titel is van toepassing wanneer chemische agentia, die risico's opleveren die het gevolg zijn of vermoedelijk zullen zijn van de effecten van die agentia, op de arbeidsplaats aanwezig zijn of aanwezig kunnen zijn of wanneer een beroepsactiviteit wordt uitgeoefend waarbij chemische agentia betrokken zijn."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e79a34b46b31611ab3c568ac","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e79a34b46b31611ab3c568ac","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The occupational physician (the article is phrased passively: the worker is informed by the physician).","evidenceIds":["e5"]},"action":{"text":"Inform the worker of the results that concern him personally and give him information and advice on the health surveillance he should undergo after the exposure ends.","evidenceIds":["e1","e5"]},"conditions":[{"text":"Health surveillance under art. VI.1-37 shows either (1°) that the exposure is such that the physician can link it to a demonstrable disease or harmful health effects, or (2°) that a binding biological limit value is exceeded.","evidenceIds":["e2","e3","e4"]},{"text":"Scope: title VI.1 (chemical agents, art. VI.1-1).","evidenceIds":["e6"]}],"timing":[{"text":"The physician's title was amended by the royal decree of 14 May 2019, in force 21 June 2019; no time limit for informing the worker is set in the article.","evidenceIds":["e7"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","In the same cases the employer must take the measures of art. VI.1-43 (review without delay of the risk analysis and of the measures, take account of the physician's advice including other work without exposure, continued surveillance and re-examination of similarly exposed workers). That employer duty is not stated here and no record states it yet.","For Flie: medical results are not processed; at most the office may record that art. VI.1-43 follow-up measures were started.","LR5 improvement 2026-12-16: split from lk-1d8c296b-7d98-4806-acca-83585eed0e1b, which two blind Opus reviews (run-lr5-opus-w13-874f-a and -b, 16 December 2026) found folded the occupational physician's duty of art. VI.1-42 into the employer's surveillance duty of art. VI.1-37 as a condition; this record states art. VI.1-42 only from the archived text.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1d8c296b-7d98-4806-acca-83585eed0e1b","evidenceIds":["e1","e4"],"note":"Atomic successor: art. VI.1-42 (physician informs the worker after a linked disease or an exceeded binding biological limit value)."},{"type":"DEPENDS_ON","target":"lk-2ad3be53-a61f-4bc4-802d-704827eb38d3","evidenceIds":["e2"],"note":"Triggered by the results of the health surveillance that art. VI.1-37 requires ('indien uit het gezondheidstoezicht blijkt')."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e8","e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.1-42, Art. VI.1-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f5ee77d5-f45a-4e2d-a790-d1b688e67fdc

- inputSha256: `a2ec3782ae4496c2764565d91c0feed46a9a8ab048bc2a234d01ed36dcb06952`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-3d318244f777fa2aef748ae0 (context), wellbeing-at-work-code-2017/p-8dd9b31d16f11672b1396068 (cited), wellbeing-at-work-code-2017/p-9c4ca5166393446c3050cd98 (context), wellbeing-at-work-code-2017/p-8cb19f28e8b0de08efebca09 (context), wellbeing-at-work-code-2017/p-313c70db84f1b5c0babc80f6 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-f5ee77d5-f45a-4e2d-a790-d1b688e67fdc","kind":"obligation","title":"Before chapter IX work starts (work such as repair or maintenance where the asbestos limit value is expected to be possibly exceeded despite all possible preventive technical measures, art. VI.3-41), the employer draws up a work plan covering removal of the asbestos before the work unless removal is riskier, the nature, sequence and probable duration of the work, a layout with the collective measures, the methods, the PPE, the protection and decontamination equipment and the end-of-works clearance procedure; inspectors receive a copy on request before the start, the plan is kept on site for workers, Committee and inspectors, is followed strictly and any deviation is justified in an addendum (Codex art. VI.3-43)","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"stelt de werkgever een werkplan op."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"het asbest of het asbesthoudend materiaal verwijderen voordat herstel- of onderhoudswerkzaamheden worden uitgevoerd, behalve wanneer deze verwijderingswerken voor de werknemers een groter risico zouden inhouden"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"de opgave van de aard, de opeenvolging en de waarschijnlijke duur van de werkzaamheden;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"de opgave door middel van een schema van de plaats waar de werkzaamheden worden verricht en van de collectieve preventiemaatregelen bedoeld in artikel VI.3-44;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"de opgave van de methodes die worden gebruikt wanneer met asbest of asbesthoudend materiaal wordt gewerkt;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"het verstrekken van de PBM bedoeld in artikel VI.3-47;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"de opgave van de kenmerken van de apparatuur die gebruikt wordt voor :"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"om vast te stellen dat er geen risico's van blootstelling aan asbest op de arbeidsplaats meer zijn."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"De met het toezicht belaste ambtenaren ontvangen op hun verzoek en v"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"Dit werkplan bevindt zich op de plaats waar de werkzaamheden worden uitgevoerd en kan door de werknemers, het Comit"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"Dit werkplan wordt nauwgezet gevolgd."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"wordt dit omstandig gemotiveerd in een aanvulling bij het werkplan."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-313c70db84f1b5c0babc80f6","quote":"Voor bepaalde werkzaamheden zoals herstel en onderhoud waarvan wordt verwacht dat ondanks"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-313c70db84f1b5c0babc80f6","quote":"preventieve technische maatregelen ter beperking van de asbestvezelconcentratie in de lucht, de grenswaarde kan overschreden worden, stelt de werkgever de beschermingsmaatregelen vast, bedoeld in dit hoofdstuk, en past ze toe."},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"de aanvang van de werkzaamheden stelt de werkgever een werkplan op."},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"(1)<KB 2023-02-12/02, art. 9, 021; Inwerkingtreding : 09-03-2023>"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"(2)<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-313c70db84f1b5c0babc80f6","quote":"<KB 2025-12-19/29, art. 22, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8dd9b31d16f11672b1396068","quote":"<KB 2023-02-12/02, art. 9, 021; Inwerkingtreding : 09-03-2023>"}],"actor":{"text":"The employer carrying out chapter IX work (art. VI.3-41), whatever the installation or material concerned.","evidenceIds":["e1","e13","e14"]},"action":{"text":"Draw up a work plan stating the measures taken and information given, in particular: removal of the asbestos before the repair or maintenance work unless removal would be riskier for the workers; the nature, sequence and probable duration of the work; a layout of the workplace with the collective measures of art. VI.3-44; the methods used; the PPE of art. VI.3-47; the characteristics of the equipment for protecting and decontaminating the workers and protecting other persons; and the procedure to establish at the end of the work that no exposure risk remains. Give the inspectors a copy on request before the work starts; keep the plan at the place of work, available to the workers, the Committee and the inspectors; follow it strictly and justify any deviation needed for technical or safety reasons in an addendum.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"conditions":[{"text":"Within chapter IX of title 3: work such as repair and maintenance where the limit value is expected to be possibly exceeded despite all possible preventive technical measures (art. VI.3-41).","evidenceIds":["e13","e14"]}],"timing":[{"text":"The plan is drawn up before the work starts; the inspectors' copy is given on request before the work starts.","evidenceIds":["e15","e9"]},{"text":"The duty to follow the plan strictly and the addendum rule were inserted by the royal decree of 12 February 2023, in force 9 March 2023; 'het welzijn' was substituted by the royal decree of 12 May 2024, in force 20 June 2024.","evidenceIds":["e16","e17"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 15 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Art. VI.3-41 also requires the chapter's measures to be submitted to the Committee for advice before the works start; that duty is not part of this record.","For Flie: attaching the asbestos work plan to the work order and making it visible on site in the app is a plausible optional feature; Flie must not present it as compliance.","LR5 improvement 2026-12-15 (Opus, run-lr5-opus-w5-2032-imp): split from the compound record lk-d9b41498-aa06-4f37-8ef4-eab575e7c804, which two blind Opus initial reviews (run-lr5-opus-w5-2032-a and -b) found bundled art. VI.3-42 (prior examination, limited to installations, machines, boilers and the like and to what is technically possible) with art. VI.3-43 (work plan for all chapter IX work); this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d9b41498-aa06-4f37-8ef4-eab575e7c804","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e18","e19"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-41, Art. VI.3-43. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-15db2b915912afec182e4de0 (context by lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31)

```text
Art. NIV.2-1. BIJLAGE IV.2-1
Bepalingen betreffende het gebruik van arbeidsmiddelen conform artikel IV.2-3, eerste lid
0. Voorafgaande opmerking
De bepalingen van deze bijlage en de bepalingen betreffende het gebruik van arbeidsmiddelen bedoeld in boek IV, titels 3, 4 en 5 zijn van toepassing met inachtneming van het bepaalde in boek IV, titel 2 en wanneer het overeenkomstige risico voor het betrokken arbeidsmiddel bestaat.
1. Arbeidsmiddelen moeten zodanig ge�nstalleerd, opgesteld en gebruikt worden dat de gevaren voor de gebruikers van het arbeidsmiddel en de andere blootgestelde werknemers beperkt worden, bijvoorbeeld door ervoor te zorgen dat er voldoende vrije ruimte is tussen de bewegende delen van de arbeidsmiddelen en de vaste of de bewegende delen van hun omgeving en dat alle gebruikte of geproduceerde energie�n of stoffen op veilige wijze kunnen worden aan en/of afgevoerd.
2. De montage en de demontage van arbeidsmiddelen moeten op veilige wijze plaatsvinden, met name onder naleving van de eventuele aanwijzingen van de fabrikant.
3. Arbeidsmiddelen die bij gebruik door bliksem kunnen worden getroffen, moeten door passende inrichtingen of maatregelen tegen blikseminslag worden beschermd.
```

### wellbeing-at-work-code-2017 p-a0dbedf713bfc60f880283a6 (cited by lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31)

```text
Art. NIV.2-2. BIJLAGE IV.2-2
Algemene minimumvoorschriften bedoeld in de artikelen IV.2-2 en IV.2-12
1. Voorafgaande opmerking
De in deze bijlage genoemde algemene minimumvoorschriften en de specifieke minimumvoorschriften bedoeld in boek IV, titel 3, hoofdstuk I en titel 4, hoofdstuk I zijn van toepassing met inachtneming van de voorschriften van artikel IV.2-12 en wanneer het overeenkomstig gevaar voor het betrokken arbeidsmiddel bestaat.
De onderstaande algemene minimumvoorschriften en de specifieke minimumvoorschriften bedoeld in boek IV, titel 3, hoofdstuk I en titel 4, hoofdstuk I, voor zover van toepassing op arbeidsmiddelen die in gebruik zijn, vergen niet noodzakelijkerwijs dezelfde maatregelen als de essenti�le eisen die van toepassing zijn op nieuwe arbeidsmiddelen.
2. Voor deze bijlage verstaat men onder:
2.1. gevaarlijke zone: elke zone in of rondom een arbeidsmiddel waar de aanwezigheid van een blootgestelde werknemer een gevaar voor [1 diens welzijn]1 oplevert;
2.2. bij het gebruik van een arbeidsmiddel blootgestelde werknemer: elke werknemer die zich geheel of gedeeltelijk in een gevaarlijke zone bevindt;
2.3. bediener: de werknemer(s) die tot taak heeft (hebben) een arbeidsmiddel te gebruiken.
3. Algemene minimumvoorschriften voor de arbeidsmiddelen
3.1. De bedieningssystemen van een arbeidsmiddel die van invloed zijn op de veiligheid, moeten duidelijk zichtbaar en herkenbaar zijn en, waar nodig, op passende wijze zijn gemerkt.
De bedieningssystemen dienen zich buiten de gevaarlijke zones te bevinden, behalve zo nodig in bepaalde gevallen, en zodanig te zijn geplaatst dat de bediening geen extra gevaren met zich brengt. Zij mogen bij onopzettelijke handelingen geen gevaar opleveren.
Zo nodig moet de bedienaar vanaf de hoofdbedieningspost kunnen vaststellen of zich personen in de gevaarlijke zones bevinden.
Indien dit onmogelijk is, moet elke inschakeling automatisch worden voorafgegaan door een veilig systeem zoals een waarschuwend geluids- of lichtsignaal.
De blootgestelde werknemer moet de tijd of de middelen hebben om het gevaar dat ontstaat door het starten of stoppen van het arbeidsmiddel snel te ontlopen.
De bedieningssystemen moeten veilig zijn en bij de keuze moet rekening worden gehouden met defecten, storingen en belastingen die bij het gebruik kunnen worden verwacht.
3.2. Het in werking stellen van een arbeidsmiddel mag alleen kunnen geschieden door een opzettelijk verrichte handeling met een hiervoor bestemd bedieningssysteem.
Dit geldt ook:
- voor het opnieuw in werking stellen na stilstand, ongeacht de oorzaak daarvan;
- voor het bewerkstelligen van een belangrijke wijziging in de werking (bijvoorbeeld snelheid, druk, enz. ),
```

### wellbeing-at-work-code-2017 p-85e8b506bc912ad98520a083 (cited by lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31)

```text
behalve indien dit opnieuw inwerking stellen of deze wijziging geen risico voor de blootgestelde werknemers inhoudt.
Het opnieuw in werking stellen of wijzigen van de werking in het kader van het normale programma van een automatische cyclus valt niet onder dit voorschrift.
3.3. Elk arbeidsmiddel moet voorzien zijn van een bedieningssysteem waarmee het op veilige wijze binnen de kortst mogelijke tijd volledig kan worden stopgezet.
De bediening van deze systemen moet geplaatst zijn binnen handbereik van de bediener.
Elke werkpost moet voorzien zijn van een bedieningssysteem waarmee, naargelang van het risico, hetzij het gehele arbeidsmiddel, hetzij een deel daarvan kan worden stilgelegd, zodat het arbeidsmiddel in veilige toestand is.
De stopopdracht aan het arbeidsmiddel moet voorrang hebben op startopdrachten.
Wanneer het arbeidsmiddel of gevaarlijke onderdelen ervan tot stilstand zijn gekomen, moet de energievoorziening van de betrokken aandrijfmechanismen onderbroken zijn.
3.4. Indien dit nodig is met het oog op de gevaren van het arbeidsmiddel en de normale uitschakeltijd, moet een arbeidsmiddel voorzien zijn van een noodstopinrichting.
3.5. Een arbeidsmiddel dat gevaar van vallende of wegschietende voorwerpen oplevert, moet voorzien zijn van geschikte veiligheidsinrichtingen die op dat gevaar zijn afgestemd.
Een arbeidsmiddel dat gevaar van gas-, damp- of stofontwikkeling dan wel het vrijkomen van vloeistoffen oplevert, moet voorzien zijn van geschikte opvang- of afvoerinrichtingen nabij de bron van die gevaren.
3.6. Arbeidsmiddelen en hun onderdelen moeten, door bevestiging of met andere middelen, gestabiliseerd zijn, indien zulks noodzakelijk is voor [1 het welzijn]1 van de werknemers.
3.7. Indien het risico bestaat dat delen van het arbeidsmiddel uiteenspringen of breken, waardoor re�le gevaren voor [1 het welzijn]1 van de werknemers zouden kunnen ontstaan, moeten passende beveiligingsmiddelen worden genomen.
De gereedschappen van werktuigmachines die aan de invloed van de middelpuntvliedende kracht onderworpen zijn moeten zodanig bevestigd zijn dat zij niet uitgeslingerd kunnen worden.
3.8. Wanneer bij bewegende delen van een arbeidsmiddel het risico bestaat van mechanisch contact waardoor zich ongelukken zouden kunnen voordoen, moeten zij uitgerust zijn met schermen of inrichtingen waarmee de toegang tot de gevaarlijke zones wordt verhinderd of de bewegingen van gevaarlijke delen worden stilgezet voordat de gevaarlijke zones worden bereikt.
De schermen en beveiligingsinrichtingen:
- moeten stevig zijn uitgevoerd;
- mogen geen bijkomende gevaren met zich brengen;
- mogen niet op eenvoudige wijze omzeild of buiten werking kunnen worden gesteld;
- moeten voldoende ver van de gevaarlijke zone verwijderd zijn;
- moeten het zicht op het verloop van het werk zo min mogelijk belemmeren;
```

### wellbeing-at-work-code-2017 p-4159bcd85783cf64eb1cbfc6 (cited by lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31)

```text
- moeten de noodzakelijke handelingen voor het aanbrengen of de vervanging van de delen alsmede voor de verzorgingswerkzaamheden mogelijk maken, waarbij de toegang wordt beperkt tot de sector waar het werk moet worden verricht en, zo mogelijk, demontage van het scherm of de beveiligingsinrichting niet nodig is.
3.9. De werk- en onderhoudspunten van een arbeidsmiddel moeten voor de te verrichten werkzaamheden voldoende zijn verlicht.
3.10. Delen van een arbeidsmiddel met een hoge of zeer lage temperatuur moeten zo nodig tegen gevaar van aanraking of nabijheid van werknemers zijn beveiligd.
3.11. De waarschuwings- en alarmsignalen van een arbeidsmiddel moeten overeenstemmen met de bepalingen betreffende de veiligheids- en gezondheidssignalering op het werk van titel 6 van boek III; inzonderheid moeten zij gemakkelijk en zonder onduidelijkheid waarneembaar en te begrijpen zijn.
3.12. Een arbeidsmiddel mag niet worden gebruikt voor bewerkingen en onder omstandigheden waarvoor het niet geschikt is.
3.13. Onderhoudswerkzaamheden moeten kunnen plaatsvinden wanneer het arbeidsmiddel uitgeschakeld is.
Indien dat niet mogelijk is, moeten er passende beveiligingsmaatregelen voor het verrichten van deze werkzaamheden worden genomen of moeten de werkzaamheden buiten de gevaarlijke zones kunnen plaatsvinden.
Terwijl de werktuigen of toestellen in beweging zijn, is het verboden:
- ze te reinigen of te herstellen;
- de wiggen, bouten of andere dergelijke stukken vast te draaien, wanneer deze verrichtingen ongevallen kunnen veroorzaken of indien zij op of nabij gevaarlijke, in beweging zijnde werktuigdelen moeten geschieden.
Het is insgelijks verboden de in werking zijnde gevaarlijke delen van drijfwerken, drijf- of andere machines te smeren, tenzij de daarvoor aangenomen proc�d�s al de wenselijke veiligheidswaarborgen bieden.
Bij arbeidsmiddelen horende onderhoudsboekjes dienen consequent te worden bijgehouden.
3.14. Elk arbeidsmiddel moet voorzien zijn van duidelijk identificeerbare inrichtingen waarmee het van elk van zijn krachtbronnen kan worden losgekoppeld.
De herverbinding mag geen gevaar voor de betrokken werknemers opleveren.
3.15. Arbeidsmiddelen moeten voorzien zijn van de waarschuwingen en signaliseringen die noodzakelijk zijn voor de veiligheid van de werknemers.
3.16. Voor het verrichten van productie-, afstel- en onderhoudswerkzaamheden met of aan de arbeidsmiddelen moeten de werknemers onder voortdurend veilige omstandigheden alle nodige punten kunnen bereiken.
3.17. Elk arbeidsmiddel moet de werknemers op passende wijze beschermen tegen de gevaren van brand of verhitting van de arbeidsmiddelen, gas-, stof- of dampontwikkeling dan wel het vrijkomen van vloeistoffen of andere stoffen die in het arbeidsmiddel worden gebruikt of opgeslagen of tegen schadelijke stralingen.
3.18. Elk arbeidsmiddel moet op passende wijze voorkomen dat er risico's van ontploffing van het arbeidsmiddel of van in het arbeidsmiddel vrijkomende, gebruikte of opgeslagen stoffen bestaat.
3.19. Elk arbeidsmiddel moet de blootgestelde werknemers op passende wijze beschermen tegen het gevaar van rechtstreeks of indirect contact met elektriciteit.
----------
```

### wellbeing-at-work-code-2017 p-ce88b6173587764d8cba9e3f (context by lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31)

```text
(1)<KB 2024-05-12/20, art. 104, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-e752788d2b1b42b4c9b44620 (context by lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31)

```text
Art. IV.2-11. De documenten en attesten bedoeld in de artikelen IV.2-6, IV.2-7, IV.2-8, IV.2-9 en IV.2-10 worden ter beschikking gehouden van de met het toezicht belaste ambtenaren en medegedeeld aan het Comit�.
```

### wellbeing-at-work-code-2017 p-9e4c19e5733ef047dccdbf49 (cited by lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31)

```text
Art. IV.2-12. Onverminderd de bepalingen van artikel IV.2-1, moeten de arbeidsmiddelen die ter beschikking van de werknemers zijn gesteld in de onderneming of inrichting, voldoen aan de bepalingen van de besluiten genomen in uitvoering van de communautaire richtlijnen die op deze arbeidsmiddelen van toepassing zijn.
Voor zover de bepalingen bedoeld in het eerste lid niet of slechts ten dele van toepassing zijn moeten de arbeidsmiddelen die ter beschikking van de werknemers zijn gesteld in de onderneming of inrichting voldoen aan de algemene minimumvoorschriften bedoeld in de bijlage IV.2-2, aan de bepalingen van het ARAB die er op van toepassing zijn en aan de specifieke minimumvoorschriften die er op van toepassing zijn bedoeld in titel 3, hoofdstuk I en titel 4, hoofdstuk I van dit boek.
```

### wellbeing-at-work-code-2017 p-598c73bea55d29eda00e9247 (context by lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31)

```text
Art. IV.2-13. De werkgever neemt de nodige maatregelen om ervoor te zorgen dat de arbeidsmiddelen door een adequaat onderhoud in zodanige staat worden gehouden dat zij tijdens de gehele gebruiksduur voldoen aan de toepasselijke bepalingen.
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31, lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc, lk-de38d7ac-c88b-4ec9-b693-233bdb2b14b3, lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34, lk-eaa8aebf-461e-4416-8e65-b8557f9aefe6, lk-f2229055-7513-4e82-b1b6-ce95891bd8fb, lk-f3123f09-40db-4803-be6c-72739041e58d, lk-f44d1176-7571-473c-a022-b1c1f1200c72)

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
Dossiernummer : 2017042827
Naar boven
Naar boven
```

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31, lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc, lk-de38d7ac-c88b-4ec9-b693-233bdb2b14b3, lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34, lk-eaa8aebf-461e-4416-8e65-b8557f9aefe6, lk-f2229055-7513-4e82-b1b6-ce95891bd8fb, lk-f3123f09-40db-4803-be6c-72739041e58d, lk-f44d1176-7571-473c-a022-b1c1f1200c72)

```text
Titel
2017A10461
28 APRIL 2017. - Codex over het welzijn op het werk (2017)(NOTA : Raadpleging van vroegere versies vanaf 02-06-2017 en tekstbijwerking tot 03-06-2026)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 juni 2017
Nummer: 2017A10461
bladzijde: 60905
Dossiernummer: 2017-04-28/27
Inwerkingtreding : 12 juni 2017
33 gearchiveerde versies
24 uitvoeringbesluiten
```

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31, lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc, lk-de38d7ac-c88b-4ec9-b693-233bdb2b14b3, lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34, lk-eaa8aebf-461e-4416-8e65-b8557f9aefe6, lk-f2229055-7513-4e82-b1b6-ce95891bd8fb, lk-f3123f09-40db-4803-be6c-72739041e58d, lk-f44d1176-7571-473c-a022-b1c1f1200c72)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### wellbeing-at-work-code-2017 p-72c493d192676a8f37e35596 (context by lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc)

```text
Art. VIII.1-5. [1 Onverminderd de artikelen I.2-16 tot I.2-21, draagt de werkgever er zorg voor dat de werknemers en het Comit� informatie en een passende opleiding ontvangen inzake de musculoskeletale risico's op het werk, in het bijzonder betreffende:
1� de aard van de risico's en de biomechanische en andere risicofactoren zoals bedoeld in artikel VIII.1-1, evenals de mogelijke gevolgen voor de gezondheid, zoals MSA;
2� de getroffen preventiemaatregelen en de passende werkmethodes, evenals de wijze waarop deze worden toegepast;
3� de rol van de hi�rarchische lijn bij de toepassing en opvolging van de preventiemaatregelen;
4� het gezondheidstoezicht;
5� de werkwijze voor de opsporing en de melding van MSA of andere gezondheidsproblemen die door musculoskeletale risico's op het werk worden veroorzaakt.]1
----------
(1)<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>
Hoofdstuk III. [1 Gezondheidstoezicht]1
----------
(1)<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>
```

### wellbeing-at-work-code-2017 p-89e860f50072edaff5d037cc (cited by lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc)

```text
Art. VIII.1-6. [1 De werkgever neemt de nodige maatregelen om de werknemers die worden blootgesteld aan musculoskeletale risico's op het werk zoals bedoeld in artikel I.4-1, � 2, 3�, b) te onderwerpen aan een passend gezondheidstoezicht.
Het gezondheidstoezicht wordt uitgevoerd volgens de bepalingen van boek I, titel 4.]1
----------
(1)<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>
TITEL 2. - BEELDSCHERMEN
Art.VIII.2-1 . � 1. Deze titel is van toepassing op de werkposten uitgerust met beeldschermen.
� 2. Deze titel is niet van toepassing op :
1� bestuurdersplaatsen op voertuigen of machines;
2� computersystemen in transportmiddelen;
3� computersystemen die in de eerste plaats bestemd zijn voor gebruik door het publiek;
4� zogenaamde "draagbare" systemen die niet aanhoudend worden gebruikt op een werkpost;
5� rekenmachines, kassa's en andere apparatuur die voorzien is van een klein beeldscherm voor gegevens of hoeveelheden, dat nodig is voor het directe gebruik van die apparatuur;
6� conventionele schrijfmachines met leesvenster.
```

### wellbeing-at-work-code-2017 p-6cb14f4490bac2715001a47c (context by lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc)

```text
Art. VIII.2-2. Voor de toepassing van deze titel wordt verstaan onder :
a) beeldscherm: een alfanumeriek of grafisch scherm, ongeacht het gebruikte afbeeldingsproc�d�;
b) beeldschermwerkpost: het geheel dat bestaat uit beeldschermapparatuur, in voorkomend geval voorzien van een toetsenbord of voorziening voor gegevensinvoer of de interface mens/machine bepalende programmatuur, facultatieve accessoires, nevenapparatuur met inbegrip van de schijveneenheid, een telefoon, een modem, een printer, een documenthouder, een stoel en een werktafel of werkvlak, alsmede de onmiddellijke werkomgeving.
```

### wellbeing-at-work-code-2017 p-8be02572c2c98692724073dd (context by lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc)

```text
Art. VIII.2-4.� 1. Onverminderd de bepalingen van artikel I.2-21 moet iedere werknemer een voorafgaande opleiding krijgen betreffende de wijze van gebruik van de beeldschermwerkpost en telkens wanneer de organisatie ervan ingrijpend wordt gewijzigd.
� 2.Onverminderd de bepalingen van artikel I.2-16 moeten de werknemers alle informatie ontvangen over alles wat verband houdt met [1 het welzijn]1 op hun beeldschermwerkpost en inzonderheid over de maatregelen die krachtens de artikelen VIII.2-3, VIII.2-5 en I.4-5 worden genomen.
----------
(1)<KB 2024-05-12/20, art. 125, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-511390b734f4f1704d5754d1 (cited by lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc)

```text
Art. VIII.2-5.Voor de werknemers die gewoonlijk en gedurende een aanzienlijk deel van hun normale werktijd gebruik maken van beeldschermapparatuur, moet de werkgever ervoor waken dat de volgende maatregelen worden genomen :
1� indien uit de bevraging of het ander instrument bedoeld in artikel VIII.2-3, � 2 blijkt dat er mogelijke gezondheidsproblemen zijn, wordt de betrokken werknemer door de [1 preventieadviseur-arbeidsarts]1 onderworpen aan een aangepaste gezondheidsbeoordeling;
2� als de resultaten van het oftalmologisch onderzoek het vereisen en indien een normaal correctiemiddel de uitoefening van werk op een beeldscherm niet mogelijk maakt, moet de werknemer beschikken over een speciaal correctiemiddel dat uitsluitend met het betrokken werk verband houdt. De kosten van dit speciale middel vallen ten laste van de werkgever.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Art.VIII.2-6 . De werkgever neemt passende maatregelen opdat de beeldschermwerkposten voldoen aan de minimumvoorschriften in bijlage VIII.2-1.
TITEL 3. - MANUEEL HANTEREN VAN LASTEN
```

### wellbeing-at-work-code-2017 p-775b658c9ba44fef40be8e37 (context by lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc)

```text
Art. VIII.3-1. Voor de toepassing van deze titel wordt onder manueel hanteren van lasten verstaan, elke handeling waarbij een last door ��n of meer werknemers wordt vervoerd of ondersteund, zoals het optillen, neerzetten, duwen, trekken, dragen of verplaatsen van een last, en die vanwege de kenmerken ervan of ergonomisch ongunstige omstandigheden risico's inhoudt voor de werknemers, met name voor rugletsels.
```

### wellbeing-at-work-code-2017 p-9680a75755740e732a5689ff (context by lk-d8846aa0-8bd9-40f5-adb9-3a48f40073f3)

```text
Art. IX.2-22. De werknemers moeten gebruik maken van de PBM waarover zij krachtens deze codex moeten beschikken, en zich gedragen naar de instructies die hun in dit verband worden gegeven.
Afdeling 8. - Informatie en opleiding van de werknemers
```

### wellbeing-at-work-code-2017 p-8953d75623f46481b32edbc2 (cited by lk-d8846aa0-8bd9-40f5-adb9-3a48f40073f3)

```text
Art. IX.2-23.� 1. Onverminderd de bepalingen van artikel I.2-21, neemt de werkgever de nodige maatregelen om ervoor te zorgen dat de werknemers over voldoende informatie en over instructies betreffende de op het werk aangewende PBM beschikken.
Deze informatie en instructies moeten schriftelijk opgesteld worden en voor de betrokken werknemers begrijpelijk zijn.
� 2. De algemene informatienota bevat alle nuttige aanduidingen betreffende:
1� de diverse soorten PBM die in de onderneming of inrichting worden gebruikt of kunnen worden gebruikt;
2� de risico's waartegen de PBM de werknemer beschermen;
3� de omstandigheden waarin de PBM dienen te worden gebruikt zoals bepaald in artikel IX.2-5;
4� de voorzienbare abnormale situaties die zich kunnen voordoen;
5� de conclusies genomen op basis van ervaring bij het gebruik van PBM.
De aanduidingen bedoeld in het eerste lid, 1� stellen het Comit� in staat deel te nemen aan de beoordeling bedoeld in artikel IX.2-10, � 1.
De instructienota opgesteld voor elk type PBM dat in de onderneming wordt gebruikt bevat de nodige aanduidingen betreffende:
1� de werking;
2� het gebruik;
3� het nazicht;
4� het onderhoud en de opslag;
5� de vervaldatum.
� 3. De algemene informatienota en de instructienota's worden, zo nodig, aangevuld door de preventieadviseur arbeidsveiligheid en de [1 preventieadviseur-arbeidsarts]1, elk wat hem betreft, rekening houdend met de eisen betreffende het welzijn op het werk.
Ze worden "voor gezien" getekend door de preventieadviseur belast met de leiding van de interne dienst of, in voorkomend geval, van de afdeling van de interne dienst.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-144a236f295e33301f87ab61 (context by lk-d8846aa0-8bd9-40f5-adb9-3a48f40073f3)

```text
Art. IX.2-24. De werkgever zorgt voor een opleiding en organiseert, in voorkomend geval, een trainingscursus voor het gebruik van de PBM.
HOOFDSTUK II. - Specifieke bepalingen betreffende de PBM tegen het vallen
```

### wellbeing-at-work-code-2017 p-b01f47a96e0ad132888118b4 (context by lk-de38d7ac-c88b-4ec9-b693-233bdb2b14b3)

```text
Art. X.1-2-. � 1. Onverminderd de toepassing van artikel I.2-6, verricht de werkgever een risicoanalyse van alle nacht- en ploegenarbeid om te achterhalen welke nachtprestaties bijzondere risico's of lichamelijke of geestelijke spanningen voor de werknemer met zich meebrengen, en rekening houdend met de risico's inherent aan nacht- of ploegenarbeid.
� 2. Om de prestaties te achterhalen die bijzondere risico's of lichamelijke of geestelijke spanningen met zich meebrengen moet de werkgever in zijn risicoanalyse volgende punten vaststellen, nader bepalen en evalueren :
1� de oorzaken en de graad van de verminderde waakzaamheid van de werknemer, die reeds zelf is verminderd omwille van de biologische desactivering tijdens de nacht;
2� de oorzaken en graad van de verhoging van de biologische activering, veroorzaakt door de nachtprestatie die bijzondere risico's of lichamelijke of geestelijke spanningen met zich meebrengt.
Een indicatieve lijst van de onder 1� en 2� bedoelde prestaties is opgenomen in bijlage X.1-1.
```

### wellbeing-at-work-code-2017 p-ff689fac8d1002b20e3392ab (cited by lk-de38d7ac-c88b-4ec9-b693-233bdb2b14b3)

```text
Art. X.1-3. � 1. Als uit de resultaten van de in artikel X.1-2 bedoelde risicoanalyse blijkt dat een bepaalde nachtprestatie bijzondere risico's of lichamelijke of geestelijke spanningen met zich meebrengt, moet de werkgever maatregelen nemen door waarborgen in te bouwen, zoals:
1� zorgen voor een gezondheidstoezicht dat specifiek is afgestemd op de bijzondere risico's en op de lichamelijke of geestelijke spanningen bedoeld in artikel X.1-2, � 2;
2� aanpassen van de werkposten op basis van ergonomische criteria;
3� de risico's inherent aan alle nacht- en ploegenarbeid in overweging nemende, de bijzondere risico's en de lichamelijke of geestelijke spanningen zo veel mogelijk beperken, rekening houdend met de toevoeging van die risico's en de samenvoeging van hun effecten.
� 2. De door de werkgever te nemen maatregelen zoals bepaald in � 1 worden vooraf ter advies voorgelegd aan het Comit� en maken integraal deel uit van het globaal preventieplan, zoals bedoeld in artikel I.2-8.
```

### wellbeing-at-work-code-2017 p-2c17d9be33ca30fd722732be (context by lk-de38d7ac-c88b-4ec9-b693-233bdb2b14b3)

```text
Art. X.1-4. De nachtarbeiders of de werknemers in ploegendienst zijn werknemers die een activiteit met welbepaald risico uitoefenen zoals bepaald in artikel I.4-1, � 2, 3�.
```

### wellbeing-at-work-code-2017 p-24aa1117893cacca03ac5cfc (cited by lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34, lk-f3123f09-40db-4803-be6c-72739041e58d)

```text
Art. IX.2-8. De werkgever mag uitsluitend PBM ter beschikking stellen van de werknemers die inzake ontwerp en constructie beantwoorden aan de bepalingen van de besluiten tot omzetting van de communautaire richtlijnen betreffende de fabricage van PBM.
Wanneer de werkgever PBM ter beschikking moet stellen van zijn werknemers, waarvan de aanvullingen of de accessoires niet onderworpen zijn aan een Europese richtlijn die betrekking heeft op hun ontwerp en hun constructie, zorgt hij ervoor dat deze aanvullingen of accessoires worden vervaardigd op basis van de meest geschikte erkende regels van goed vakmanschap.
De werkgever mag de PBM die in gebruik genomen zijn v��r 1 juli 1995 en die niet in overstemming zijn met de bepalingen van de besluiten tot omzetting van de communautaire richtlijnen betreffende de fabricage van PBM, verder ter beschikking stellen van de werknemers, indien ze voldoen aan de eisen omschreven in artikel IX.2-9.
```

### wellbeing-at-work-code-2017 p-08435fca4ce01504b64dfcce (cited by lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34, lk-f3123f09-40db-4803-be6c-72739041e58d)

```text
Art. IX.2-9. Ieder PBM moet in elk geval:
1� geschikt zijn voor de te voorkomen risico's, zonder zelf een verhoogd risico in te houden;
2� beantwoorden aan de heersende omstandigheden op de arbeidsplaats;
3� afgestemd zijn op de vereisten met betrekking tot de ergonomie, het comfort en de gezondheid van de werknemer;
4� na de nodige afstelling geschikt zijn voor de drager.
Indien de aanwezigheid van meerdere risico's het nodig maakt tegelijkertijd meerdere PBM te dragen, dan zijn deze op elkaar afgestemd en blijven zij doeltreffend voor de betrokken risico's.
Afdeling 5. - Keuze van PBM
```

### wellbeing-at-work-code-2017 p-cc0af8b3e6ca4a313999728e (context by lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34)

```text
Art. IX.2-10.� 1. De werkgever maakt, alvorens een PBM te kiezen, een beoordeling van het PBM dat hij van plan is te gebruiken om na te gaan in hoeverre dit beantwoordt aan de in de artikelen IX.2-8 en IX.2-9 gestelde voorwaarden.
Bij deze beoordeling houdt de werkgever, in voorkomend geval, rekening met de personen die een handicap of een lichamelijk gebrek hebben, zodat bijvoorbeeld rekening gehouden wordt met de noodzaak om correctieglazen of orthopedische schoenen te dragen.
Deze beoordeling omvat:
1� een analyse van de risico's die niet met andere middelen kunnen worden voorkomen;
2� de omschrijving van de kenmerken die de PBM moeten bezitten om de onder 1� vermelde risico's te kunnen ondervangen, rekening houdend met eventuele risicobronnen die de PBM zelf kunnen vormen;
3� de evaluatie van de kenmerken van de PBM die beschikbaar zijn, in vergelijking met de in 2� vermelde kenmerken.
De in deze paragraaf bedoelde beoordeling wordt herzien telkens een wijziging optreedt in ��n van de onderdelen van deze beoordeling.
� 2. Voor het opstellen van de in � 1 bedoelde beoordeling, vraagt de werkgever het advies van de preventieadviseur arbeidsveiligheid, evenals dat van de [1 preventieadviseur-arbeidsarts]1.
� 3. De verslagen en de elementen waarop deze beoordeling is gebaseerd, worden ter beschikking gehouden van de met het toezicht belaste ambtenaren.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-2a917575c2fb90896b6f865c (context by lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34, lk-f3123f09-40db-4803-be6c-72739041e58d)

```text
Art. IX.1-20.� 1. De werkgever neemt de nodige maatregelen opdat de werknemers over adequate informatie en, in voorkomend geval, over instructies beschikken die tot doel hebben ervoor te zorgen dat de werknemers over alle vereiste kennis beschikken betreffende het juiste gebruik van de CBM.
Deze informatie en deze instructies bevatten ten minste:
1� de omstandigheden waaronder de CBM dienen te worden gebruikt;
2� de voorzienbare abnormale situaties die zich kunnen voordoen;
3� de conclusies die, in voorkomend geval, kunnen worden getrokken uit de bij het gebruik van CBM opgedane ervaringen.
Deze informatie en deze instructies moeten voor de betrokken werknemers begrijpelijk zijn.
Voor elk CBM moeten schriftelijke instructies bestaan die nodig zijn voor:
a) zijn installatie;
b) zijn gebruikswijze;
c) zijn onderhoud;
d) zijn nazicht en controle.
� 2. De nota's die de inlichtingen en de instructies bevatten worden, zo nodig, aangevuld door de preventieadviseur arbeidsveiligheid en de [1 preventieadviseur-arbeidsarts]1, elk wat hem betreft, rekening houdend met de eisen betreffende het welzijn op het werk.
Ze worden "voor gezien" getekend door de preventieadviseur belast met de leiding van de interne dienst of, in voorkomend geval, van de afdeling van de interne dienst.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
TITEL 2. - PERSOONLIJKE BESCHERMINGSMIDDELEN
HOOFDSTUK I. - Algemene bepalingen
Afdeling 1. - Toepassings gebied
```

### wellbeing-at-work-code-2017 p-de9c96586444cd9b458b747b (cited by lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34, lk-f3123f09-40db-4803-be6c-72739041e58d)

```text
Art. IX.2-1.Deze titel is van toepassing op de PBM bedoeld in artikel I.1-4, 27�, met uitzondering van:
a) gewone en uniforme werkkledij die niet specifiek bedoeld is om [1 het welzijn]1 van de werknemer te beschermen;
b) PBM specifiek voor militairen, politieagenten en personeel van de ordediensten;
c) PBM van wegvervoermiddelen;
d) sportuitrusting;
e) zelfverdedigings- of afschrikkingsmateriaal;
f) draagbare apparaten voor het opsporen en het signaleren van risico's en belastings factoren.
----------
(1)<KB 2024-05-12/20, art. 127, 029; Inwerkingtreding : 20-06-2024>
Afdeling 2. - Algemene beginselen
```

### wellbeing-at-work-code-2017 p-8e2e757b33f065c5fb6b2145 (context by lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34, lk-f3123f09-40db-4803-be6c-72739041e58d)

```text
Art. IX.2-2.De werkgever is er, overeenkomstig de bepalingen van artikel 5 van de wet en de artikelen I.2-6 en I.2-7, toe gehouden de risico's inherent aan de arbeid op te sporen en de ge�igende materi�le maatregelen te treffen om hieraan te verhelpen.
Wanneer de risico's niet uitgeschakeld kunnen worden aan de bron of niet voldoende beperkt kunnen worden met maatregelen, methodes of proced�s op het gebied van de arbeidsorganisatie of met collectieve technische beschermingsmiddelen, [1 worden de PBM gebruikt waarvan een niet uitputtende lijst is opgenomen in de bijlage IX.2-3]1.
----------
(1)<KB 2021-10-17/05, art. 2, 017; Inwerkingtreding : 14-11-2021>
```

### wellbeing-at-work-code-2017 p-420c1171c6e51b8783b725d8 (cited by lk-dff0b74a-1108-4865-8401-e5edad941436)

```text
Art. IX.3-1.[1 � 1. De werknemers dragen tijdens hun normale activiteiten werkkledij, indien de aard van de activiteiten bevuilend is en deze activiteiten geen risico's inhouden die het dragen van beschermende kledij noodzakelijk maken.
De kledij die bedoeld is om de werknemer te beschermen tegen risico's, ongeacht of ze ook tegen bevuiling beschermt, is een PBM waarop de bepalingen van titel 2 van dit boek van toepassing zijn.
� 2. Indien de werknemers, hetzij wegens de uitoefening van een overheidsfunctie, hetzij wegens gebruiken die eigen zijn aan het beroep en die toegelaten zijn door het bevoegd paritair comit�, verplicht zijn een uniform of gestandaardiseerde kledij te dragen die voorgeschreven is door een koninklijk besluit of een algemeen verbindend verklaarde collectieve arbeidsovereenkomst, wordt dit uniform of deze gestandaardiseerde kledij niet beschouwd als werkkledij, tenzij dit uniform of deze gestandaardiseerde kledij eveneens bedoeld is om te vermijden dat de werknemer zich vuil maakt door de aard van zijn activiteiten.]1
----------
(1)<KB 2023-06-11/05, art. 2, 025; Inwerkingtreding : 01-08-2023>
HOOFDSTUK II. - Technische voorwaarden
```

### wellbeing-at-work-code-2017 p-d00fbcc373fc1768252c4a41 (cited by lk-dff0b74a-1108-4865-8401-e5edad941436)

```text
Art. IX.3-2.� 1. De werkkledij moet:
1� alle veiligheids-, gezondheids- en kwaliteitswaarborgen bieden;
2� [1 aangepast zijn zodat zij zelf geen risico invoert of bestaande risico's verhoogt;]1
3� aangepast zijn aan de eisen voor het uitoefenen van de activiteiten door de werknemer en aan de geldende arbeidsvoorwaarden;
4� rekening houden met de ergonomische eisen;
5� aangepast zijn aan de maten van de werknemer;
6� vervaardigd zijn uit niet - allergeen materiaal, slijtvast en niet scheurbaar zijn, en aangepast aan de seizoenen.
Een werknemer die in de nabijheid komt van in beweging zijnde arbeidsmiddelen of in beweging zijnde onderdelen van arbeidsmiddelen die een gevaar inhouden, mag geen loshangende werkkledij dragen.
� 2. De werkkledij mag aan de buitenkant geen opschriften vertonen, behalve, in voorkomend geval, de benaming van de onderneming, de naam van de werknemer, de merktekens van zijn functie en een "streepjescode".
----------
(1)<KB 2023-06-11/05, art. 3, 025; Inwerkingtreding : 01-08-2023>
HOOFDSTUK III. - Gebruiksvoorwaarden
```

### wellbeing-at-work-code-2017 p-d2a0708a07465d43696a1539 (cited by lk-dff0b74a-1108-4865-8401-e5edad941436)

```text
Art. IX.3-3.[1 [2 De werkgever stelt]2 zonder kosten voor de werknemers, werkkledij ter beschikking van de werknemers vanaf het begin van hun werkzaamheden en zorgt ten gepaste tijde voor de hernieuwing ervan. Hij blijft eigenaar van die werkkledij.
Rekening houdend met de criteria vastgelegd in artikel IX.3-2, � 1, betrekt de werkgever de bevoegde preventieadviseur alsook het Comit� bij de keuze van de werkkledij.
Zonder afbreuk te doen aan dit artikel, kan een collectieve arbeidsovereenkomst nadere regels bepalen betreffende de aard van de werkkledij en de frequentie voor de hernieuwing ervan, of een premie of vergoeding vaststellen voor het aanschaffen of hernieuwen van deze werkkledij.]1
----------
(1)<KB 2023-06-11/05, art. 4, 025; Inwerkingtreding : 01-08-2023>
(2)<KB 2024-05-12/20, art. 129, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-164ac1f41e2e040aee5046e2 (context by lk-dff0b74a-1108-4865-8401-e5edad941436)

```text
Art. IX.3-4.[1 � 1. De werkgever zorgt, of laat op zijn kosten zorgen, voor de reiniging van de werkkledij door middel van producten die zo weinig mogelijk allergeen zijn en voor de herstelling en het onderhoud in de normale staat van gebruik.
� 2. Het is verboden de werknemer zelf te laten instaan voor de reiniging, de herstelling en het onderhoud van zijn werkkledij, zelfs tegen de betaling van een premie of vergoeding.
� 3. In afwijking van � 2, kan een collectieve arbeidsovereenkomst toelaten dat de werknemers zelf instaan voor de reiniging, de herstelling en het onderhoud van hun werkkledij tegen betaling van een premie of vergoeding, indien de volgende voorwaarden worden vervuld:
1� uit de resultaten van de risicoanalyse blijkt dat de stoffen waaraan de werknemer tijdens het werk wordt blootgesteld en die ook aanwezig kunnen zijn op de werkkledij van deze werknemer, geen risico kunnen vormen voor de werknemer, andere personen of het milieu, indien de werknemer deze werkkledij mee naar huis neemt;
2� de bevoegde preventieadviseur en het Comit� geven een voorafgaand advies over de toelating voor de werknemer om zelf in te staan voor de reiniging, de herstelling of het onderhoud van de werkkledij;
3� de werknemers hebben de nodige instructies ontvangen om de reiniging, de herstelling en het onderhoud van de werkkledij adequaat te verrichten.
De bepalingen betreffende de reiniging, de herstelling en het onderhoud van de werkkledij door de werknemers zelf die zijn opgenomen in een algemeen verbindend verklaarde collectieve arbeidsovereenkomst die werd gesloten v��r 1 augustus 2023, blijven van toepassing na die datum, voor zover de werkgever de bepalingen van deze paragraaf toepast.]1
----------
(1)<KB 2023-06-11/05, art. 5, 025; Inwerkingtreding : 01-08-2023>
```

### wellbeing-at-work-code-2017 p-734670898330594a72b68665 (context by lk-dff0b74a-1108-4865-8401-e5edad941436)

```text
Art. IX.2-26. � 1. Onverminderd de controle opgelegd door artikel IX.2-21 bij elk gebruik, zijn de PBM tegen het vallen onderworpen aan een onderzoek door een EDTC, erkend voor de controle van hefwerktuigen:
1� wanneer deze PBM blijvend bevestigd zijn: telkens de betrokken PBM de val van een persoon hebben gestuit;
2� wanneer deze PBM niet blijvend bevestigd zijn: ten minste om de twaalf maanden en telkens de betrokken PBM de val van een persoon hebben gestuit.
Deze onderzoeken worden uitgevoerd overeenkomstig de instructies inzake controle bepaald in de gebruiksaanwijzing van de fabrikant van het PBM.
� 2. De EDTC stelt een verslag op van zijn vaststellingen.
Dit verslag vermeldt inzonderheid dat elke uitrusting die geen voldoende veiligheidswaarborgen meer biedt buiten dienst moet worden gesteld.
� 3. De werkgever houdt het in � 2 vermelde verslag ter beschikking van de met het toezicht belaste ambtenaar.
TITEL 3. - WERKKLEDIJ
HOOFDSTUK I. - Algemene beginselen
```

### wellbeing-at-work-code-2017 p-44eaf19339b2822e6b3f6a27 (context by lk-e15ff631-ff39-4f9f-9389-8932cf0e33f5)

```text
Art. VI.1-26. De werkgever draagt er zorg voor dat informatie over noodmaatregelen terzake van gevaarlijke chemische agentia beschikbaar is.
De interne en externe diensten die bij ongevallen en noodsituaties optreden ontvangen een afschrift van deze informatie, die is vastgesteld in een document, dat deel uitmaakt van het noodplan.
Deze informatie omvat :
1� voorafgaande melding van relevante gevaren van de werkzaamheid, maatregelen voor het vaststellen van gevaren, voorzorgsmaatregelen en ter zake doende procedures, zodat de nooddiensten hun eigen procedures om in te grijpen en voorzorgsmaatregelen kunnen voorbereiden en
2� alle beschikbare informatie over specifieke gevaren die ontstaan of vermoedelijk zullen ontstaan bij een ongeval of noodsituatie, met inbegrip van informatie over procedures die overeenkomstig de artikelen VI.1-21 tot VI.1-26 zijn vastgesteld.
HOOFDSTUK VI. Informatie en opleiding van de werknemers
```

### wellbeing-at-work-code-2017 p-b57d005042e78362282c4565 (cited by lk-e15ff631-ff39-4f9f-9389-8932cf0e33f5)

```text
Art. VI.1-27.De werkgever draagt er zorg voor dat het Comit� en de betrokken werknemers worden voorzien van :
1� de overeenkomstig artikel VI.1-6 tot VI.1-10 verkregen gegevens, en dat ze opnieuw op de hoogte worden gebracht telkens wanneer een verandering op de arbeidsplaats een wijziging van die gegevens ten gevolge heeft;
2� informatie over gevaarlijke chemische agentia op de arbeidsplaats, zoals hun identiteit en de plaats waar ze zich bevinden, de risico's voor [2 het welzijn]2, desbetreffende grenswaarden voor beroepsmatige blootstelling en andere wettelijke bepalingen;
3� opleiding en informatie over passende voorzorgsmaatregelen en over maatregelen om zichzelf en de andere werknemers op de arbeidsplaats te beschermen;
4� toegang tot elk veiligheidsinformatieblad bedoeld in artikel 31 van Verordening (EG) nr. 1907/2006, in het koninklijk besluit van 7 september 2012 tot vaststelling van de taal op het etiket en op het veiligheidsinformatieblad van stoffen en mengsels, en tot aanwijzing van het Nationaal Centrum ter voorkoming en behandeling van intoxicaties als orgaan bedoeld in artikel 45 van Verordening (EG) nr. 1272/2008, en tot de informatie bedoeld in artikel 7 van de wet van 21 december 1998 betreffende de productnormen ter bevordering van duurzame productie- en consumptiepatronen en ter bescherming van het leefmilieu, de volksgezondheid en de werknemers, en verkregen van de leverancier. Op eenvoudig verzoek van de werknemersvertegenwoordigers in het Comit� wordt hen hiervan een afschrift bezorgd;
5� het verslag van de metingen bedoeld in artikel VI.1-57.
Deze voorlichting :
1� wordt verstrekt op een wijze die past bij de uitslag van de in de artikelen VI.1-6 tot VI.1-10 bedoelde risicoanalyse : van mondelinge communicatie tot individueel onderricht en opleiding, ondersteund met schriftelijke informatie, afhankelijk van de aard en de omvang van het risico dat is gebleken bij de in voornoemde bepalingen voorgeschreven risicoanalyse;
2� wordt steeds aangepast aan gewijzigde omstandigheden.
[1 Voor diisocyanaten moet de opleiding eveneens voldoen aan de eisen, opgenomen in bijlage XVII bij Verordening (EG) nr. 1907/2006.]1
----------
(1)<KB 2023-11-16/13, art. 5, 026; Inwerkingtreding : 14-12-2023>
(2)<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-bab7fd6afb7948387b197b1b (context by lk-e15ff631-ff39-4f9f-9389-8932cf0e33f5)

```text
Art. VI.1-28.Wanneer recipi�nten en leidingen voor op de arbeidsplaats gebruikte gevaarlijke chemische agentia niet zijn voorzien van veiligheidsaanduidingen overeenkomstig Verordening (EG) nr. 1272/2008, dan zorgt de werkgever ervoor dat onverminderd de afwijkingen die in bovengenoemde wetgeving zijn voorzien, de inhoud van deze recipi�nten en leidingen, samen met de aard van die inhoud en daarmee verband houdende gevaren, duidelijk aangeduid worden door middel van een eensluidende veiligheidsaanduiding als deze voorzien in de voornoemde verordening.
Voor vaste tanks met een inhoud van meer dan 500 liter wordt hieraan voldaan wanneer aan iedere aftapinrichting een etiket aangebracht is met de naam van de stof of het mengsel, het gevarenpictogram, de gevarenaanduidingen (H-zinnen) en de veiligheidsaanbevelingen (P-zinnen).
Voor laboratoriumglaswerk wordt hieraan voldaan wanneer het gemarkeerd wordt op een zodanige manier dat informatie over de inhoud en de eventuele gevaren ervan onmiddellijk beschikbaar is voor de werknemers.
HOOFDSTUK VII. - Verbodsbepalingen
```

### wellbeing-at-work-code-2017 p-2bc10ead59aab953bb2db727 (context by lk-eaa8aebf-461e-4416-8e65-b8557f9aefe6)

```text
Art. VI.1-32. Het is verboden wittefosforhoudende lucifers te vervaardigen, te gebruiken en in voorraad te houden.
```

### wellbeing-at-work-code-2017 p-bc3bc507f3b3517f96362a78 (cited by lk-eaa8aebf-461e-4416-8e65-b8557f9aefe6)

```text
Art. VI.1-33. Het is verboden in lijm oplosmiddelen te gebruiken die meer dan 1 volumeprocent koolstofdisulfide bevatten.
```

### wellbeing-at-work-code-2017 p-79646b20a768223b3f102023 (context by lk-eaa8aebf-461e-4416-8e65-b8557f9aefe6)

```text
Art. VI.1-34. Het is verboden berylliumverbindingen te gebruiken bij de fabricage van verlichtingslampen, buislampen en fluorescerende schermen, alsmede bij elektronische buizen.
```

### wellbeing-at-work-code-2017 p-c383ec9a53865e4d5f9c24d6 (context by lk-eaa8aebf-461e-4416-8e65-b8557f9aefe6, lk-f44d1176-7571-473c-a022-b1c1f1200c72)

```text
Art. V.7-41. Wanneer tijdens de duurtijd van de afwijking, hetzij de werkgever, hetzij de met het toezicht belaste ambtenaar, vaststelt dat de omstandigheden die de afwijking rechtvaardigden, ophouden te bestaan, stellen zij hiervan de leidend ambtenaar HUA, onverwijld schriftelijk in kennis.
Nadat, in voorkomend geval, de werkgever werd gehoord, wordt de verleende toelating tot afwijking opgeheven.
De werkgever wordt in kennis gesteld van de gemotiveerde beslissing tot opheffing van de afwijking.
BOEK VI. [1 - Chemische, kankerverwekkende, mutagene en reprotoxische agentia en agentia met hormoonontregelende eigenschappen]1
----------
(1)<KB 2023-07-02/02, art. 1, 024; Inwerkingtreding : 28-07-2023>
TITEL 1. - CHEMISCHE AGENTIA
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-47958023bd3d7e37e64a6fc3 (cited by lk-eaa8aebf-461e-4416-8e65-b8557f9aefe6, lk-f44d1176-7571-473c-a022-b1c1f1200c72)

```text
Art. VI.1-1. Deze titel is van toepassing wanneer chemische agentia, die risico's opleveren die het gevolg zijn of vermoedelijk zullen zijn van de effecten van die agentia, op de arbeidsplaats aanwezig zijn of aanwezig kunnen zijn of wanneer een beroepsactiviteit wordt uitgeoefend waarbij chemische agentia betrokken zijn.
```

### wellbeing-at-work-code-2017 p-eb446d9983ddbdc858c89cf8 (context by lk-eaa8aebf-461e-4416-8e65-b8557f9aefe6, lk-f44d1176-7571-473c-a022-b1c1f1200c72)

```text
Art. VI.1-2. Deze titel doet geen afbreuk aan de bepalingen betreffende chemische agentia waarop maatregelen voor stralingsbescherming van toepassing zijn uit hoofde van het algemeen reglement ioniserende stralingen.
```

### wellbeing-at-work-code-2017 p-ac97b1ac5ba49c1cc99468f5 (context by lk-f2229055-7513-4e82-b1b6-ce95891bd8fb)

```text
Art. VI.3-53.Al naargelang de toestand waarin het asbest of het asbesthoudend materiaal zich bevindt, past de werkgever ��n van de volgende technieken toe :
1� eenvoudige handelingen;
2� de couveusezak-methode;
3� de hermetisch afgesloten zone.
De werkgever die de sloop- of asbestverwijderingswerken zal uitvoeren, vraagt aan zijn [1 preventieadviseur-arbeidsarts]1 en aan zijn preventieadviseur arbeidsveiligheid een advies over de keuze van de te gebruiken technieken.
Hij informeert zijn Comit� en de werkgever bij wie de werkzaamheden worden verricht over de gekozen techniek.
Deze laatste werkgever informeert op zijn beurt zijn [1 preventieadviseur-arbeidsarts]1 en zijn preventieadviseur arbeidsveiligheid, en zijn Comit�.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 3. - Eenvoudige handelingen
```

### wellbeing-at-work-code-2017 p-775d59d5ebdc98a4f22612b5 (cited by lk-f2229055-7513-4e82-b1b6-ce95891bd8fb)

```text
Art. VI.3-54.[1 De techniek van de eenvoudige handelingen zijn methodes van verwijdering van asbest of asbesthoudend materiaal die uitsluitend mogen worden toegepast voor de gevallen bedoeld in bijlage VI.3-2, A.]1
Hierbij worden steeds de preventiemaatregelen, zoals bedoeld in bijlage VI.3-2, B, in acht genomen.
----------
(1)<KB 2025-12-19/29, art. 27, 033; Inwerkingtreding : 22-12-2025>
Afdeling 4. - De Couveusezak-methode
```

### wellbeing-at-work-code-2017 p-575b3a7fbd7b03203d831793 (context by lk-f2229055-7513-4e82-b1b6-ce95891bd8fb)

```text
Art. VI.3-55.� 1. Het verwijderen van de isolatie rond leidingen die losgebonden asbest bevat, mag uitgevoerd worden door middel van de couveusezak-methode indien het werken in open lucht betreft en voor zover de volgende voorwaarden vervuld zijn :
1� de totale diameter van de leiding, inclusief de isolatie, is ten hoogste 60 cm;
2� het gaat om een enkelvoudige leiding die gemakkelijk bereikbaar is;
3� de temperatuur van de leiding bedraagt zowel intern als extern maximum 30 � C;
4� de isolatie is nauwelijks of niet noemenswaardig beschadigd of er zijn weinig vezels zichtbaar en kleine beschadigingen moeten van die aard zijn dat ze door kleefband kunnen worden gedicht;
5� de isolatie is niet omgeven door een harde mantel;
6� de isolatie bevat geen structuren die onverenigbaar zijn met het vlotte gebruik van de couveusezak;
7� de couveusezak moet zonder problemen rond de leiding kunnen aangebracht worden;
8� de concentratie aan asbestvezels in de omgevingslucht is niet hoger dan [1 ��n tiende van de grenswaarde]1.
� 2. In afwijking van het bepaalde in � 1, mag de couveusezak-methode voor het verwijderen van de isolatie rond leidingen die losgebonden asbest bevat, eveneens worden toegepast in gesloten ruimten indien aan volgende bijkomende voorwaarden is voldaan :
1� uit de in de artikelen VI.3-15 en VI.3-16 bedoelde risicoanalyse blijkt dat de toepassing van deze methode betere garanties biedt voor het welzijn van de werknemers dan de toepassing van enige andere methode;
2� de afwijking wordt vermeld en omstandig gemotiveerd in de melding, bedoeld in artikel VI.3-27 [1 , alsook de voorziene maatregelen in geval zich een incident zou voordoen]1.
----------
(1)<KB 2025-12-19/29, art. 28, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-aef756fd49661ab3563aaa0f (context by lk-f2229055-7513-4e82-b1b6-ce95891bd8fb)

```text
Art. VI.3-1.Onverminderd het toepassingsgebied bedoeld in artikel I.1-2, is deze titel eveneens van toepassing op de erkende ondernemingen bedoeld in artikel 6bis van de wet [1 en op de ondernemingen opgenomen in de lijst bedoeld in artikel VI.4-23]1.
----------
(1)<KB 2025-12-19/29, art. 3, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-6fac31ca15e05925591276a7 (cited by lk-f2229055-7513-4e82-b1b6-ce95891bd8fb)

```text
Art. VI.3-2.Voor de toepassing van deze titel wordt verstaan onder :
1� asbest : [1 de volgende vezelachtige silicaten die op grond van deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 als kankerverwekkende stoffen van categorie 1A zijn ingedeeld]1 :
a) actinoliet, CAS-nummer 77536-66-4**;
b) [1 amosiet (bruine asbest), CAS-nummer 12172-73-5*;]1
c) anthofylliet, CAS-nummer 77536-67-5**;
d) chrysotiel, CAS-nummer 12001-29-5**;
e) crocidoliet, CAS-nummer 12001-28-4**;
f) tremoliet, CAS-nummer 77536-68-6**;
2� hechtgebonden asbest : asbestcement, asbesthoudende tegels en vloerbekledingen, asbesthoudende bitumen en roofingproducten en asbesthoudende pakkingen en dichtingen waarvan het bindmiddel bestaat uit cement, bitumen, kunststof of lijm die niet beschadigd zijn of in goede staat verkeren;
3� losgebonden asbest : alle andere asbesthoudende materialen;
4� [1 grenswaarde: de concentratie van asbestvezels in de lucht die gelijk is aan 0,002 vezel per cm3, berekend als tijdgewogen gemiddelde (TGG) over een periode van 8 uur;]1
[1 4/1� in afwijking van het bepaalde onder 4�, gelden de volgende grenswaarden:
a) tot en met 20 december 2025: de concentratie van asbestvezels in de lucht die gelijk is aan 0,1 vezel per cm3, berekend als tijdgewogen gemiddelde (TGG) over een periode van 8 uur;
b) met ingang van 21 december 2025 tot en met 20 december 2029: de concentratie van asbestvezels in de lucht die gelijk is aan 0,01 vezel per cm3, berekend als tijdgewogen gemiddelde (TGG) over een periode van 8 uur;]1
5� werknemer blootgesteld aan asbest : werknemer die tijdens zijn werk wordt of kan worden blootgesteld aan vezels afkomstig van asbest of van asbesthoudende materialen;
6� blootstelling aan asbest : blootstelling aan vezels afkomstig van asbest of van asbesthoudende materialen;
7� meting : de monsterneming, de analyse en de berekening van het resultaat;
8� koninklijk besluit van 23 oktober 2001 : het koninklijk besluit van 23 oktober 2001 tot beperking van het op de markt brengen en van het gebruik van bepaalde gevaarlijke stoffen en preparaten (asbest);
[1 9� expert in asbestinventarisering: een persoon die beschikt over een grondige actuele kennis van asbestmaterialen en -toepassingen in gebouwen en in technische installaties en van de risicobeheersmaatregelen tijdens de monsterneming; met name: een bevoegd persoon van een laboratorium, erkend voor de identificatie van asbestvezels in materialen, een preventieadviseur arbeidshygi�ne of een andere persoon die op basis van de toepasselijke gewestelijke regelgeving bevoegd is om te inventariseren.]1
----------
```

### wellbeing-at-work-code-2017 p-7fd27f0124239f38da31999f (context by lk-f2229055-7513-4e82-b1b6-ce95891bd8fb)

```text
(1)<KB 2025-12-19/29, art. 4, 033; Inwerkingtreding : 22-12-2025>
Art. VI_3-2.TOEKOMSTIG_RECHT.
Voor de toepassing van deze titel wordt verstaan onder :
1� asbest : [1 de volgende vezelachtige silicaten die op grond van deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 als kankerverwekkende stoffen van categorie 1A zijn ingedeeld]1 :
a) actinoliet, CAS-nummer 77536-66-4**;
b) [1 amosiet (bruine asbest), CAS-nummer 12172-73-5*;]1
c) anthofylliet, CAS-nummer 77536-67-5**;
d) chrysotiel, CAS-nummer 12001-29-5**;
e) crocidoliet, CAS-nummer 12001-28-4**;
f) tremoliet, CAS-nummer 77536-68-6**;
2� hechtgebonden asbest : asbestcement, asbesthoudende tegels en vloerbekledingen, asbesthoudende bitumen en roofingproducten en asbesthoudende pakkingen en dichtingen waarvan het bindmiddel bestaat uit cement, bitumen, kunststof of lijm die niet beschadigd zijn of in goede staat verkeren;
3� losgebonden asbest : alle andere asbesthoudende materialen;
4� [1 grenswaarde: de concentratie van asbestvezels in de lucht die gelijk is aan 0,002 vezel per cm3, berekend als tijdgewogen gemiddelde (TGG) over een periode van 8 uur;]1
[1 4/1� [2 ...]2]1
5� werknemer blootgesteld aan asbest : werknemer die tijdens zijn werk wordt of kan worden blootgesteld aan vezels afkomstig van asbest of van asbesthoudende materialen;
6� blootstelling aan asbest : blootstelling aan vezels afkomstig van asbest of van asbesthoudende materialen;
7� meting : de monsterneming, de analyse en de berekening van het resultaat;
8� koninklijk besluit van 23 oktober 2001 : het koninklijk besluit van 23 oktober 2001 tot beperking van het op de markt brengen en van het gebruik van bepaalde gevaarlijke stoffen en preparaten (asbest);
[1 9� expert in asbestinventarisering: een persoon die beschikt over een grondige actuele kennis van asbestmaterialen en -toepassingen in gebouwen en in technische installaties en van de risicobeheersmaatregelen tijdens de monsterneming; met name: een bevoegd persoon van een laboratorium, erkend voor de identificatie van asbestvezels in materialen, een preventieadviseur arbeidshygi�ne of een andere persoon die op basis van de toepasselijke gewestelijke regelgeving bevoegd is om te inventariseren.]1
----------
```

### fps-asbestos-faq p-2a17b2c439684ba793cd5277 (context by lk-f2229055-7513-4e82-b1b6-ce95891bd8fb)

```text
Melding
Moet de jaarlijkse melding voor asbestinventariseringswerkzaamheden, metingen van de asbestvezelconcentratie in de werkplaatsatmosfeer, analyses van asbest in materialen en ontvangst en/of verwerking van asbestafval in recyclagefaciliteiten in het kader van Art. VI.3-27, § 3 gebeuren t.o.v. alle regionale directies waar mogelijke activiteiten plaatsvinden?
Neen.
Het volstaat om de jaarmelding te richten aan één regionale directie van Toezicht op het Welzijn op het Werk, namelijk die waar de sociale zetel van uw onderneming gevestigd is.
Metingen
Wie kan de blootstelling aan asbest meten? Kan ik een meting aanvragen en over de resultaten ervan geïnformeerd worden?
De werkgever is verantwoordelijk voor de meting van de blootstelling aan asbest. Hij doet daarvoor een beroep op een erkend laboratorium. Vanaf 21 december 2029 zal dit een erkend en geaccrediteerd laboratorium moeten zijn.
Werknemers krijgen inzage in de resultaten van de verrichte metingen en krijgen uitleg over de betekenis ervan.
Wanneer u zich afvraagt of er metingen moeten gebeuren, kan u zich in eerste instantie via uw hiërarchische lijn informeren.
Indien dat geen bevredigend resultaat oplevert, kan u zich wenden tot het Comité voor preventie en bescherming op het werk van uw bedrijf (of, indien dat er niet is, de vakbondsafvaardiging), of tot de diensten voor Preventie en Bescherming op het werk, die allen betrokken zijn bij het risicobeheersingssysteem in uw bedrijf en u steeds over de resultaten van de risicoanalyse kunnen inlichten.
In het geval u na contact met bovengenoemde instanties nog twijfels hebt, kan u met uw vragen steeds terecht bij de regionale directie van het Toezicht op het Welzijn op het Werk die bevoegd is voor uw werkgever.
Is het toegestaan om voor luchtmetingen op asbestvezels de monsternemingen te laten uitvoeren door de Externe Preventiedienst, indien de analyse van de monsters gebeurt door een erkend laboratorium?
Neen, titel 3 betreffende asbest van boek VI van de codex (art. VI.3-2, 7°) zegt duidelijk dat de meting bestaat uit de monsterneming, de analyse, en de berekening van het resultaat.
Wanneer een meting door een erkend laboratorium vereist is wil dat dus zeggen dat datzelfde labo de monsterneming moet uitvoeren.
Asbestverwijdering: Eenvoudige handelingen
Hoe kan ik opgenomen worden in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen?
Via het formulier ‘Melding m.b.t. de opname in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen (DOCX, 105.54 KB)’. Vul dit formulier in en stuur het naar het adres dat op het formulier vermeld staat.
Moet een onderneming die op de lijst voor eenvoudige handelingen wil komen ook over een kwaliteitsborgingssysteem beschikken?
Een dergelijke onderneming moet niet over een formeel kwaliteitssysteem beschikken; de naleving van het referentieel in bijlage VI.4-2 garandeert een bepaalde kwaliteitsgarantie.
Verwijderen van hechtgebonden asbest binnenshuis (asbestcement) vastgehecht d.m.v. schroeven: mag dat volgens de techniek van de eenvoudige handelingen gebeuren?
```

### fps-asbestos-faq p-b8eb4932f08e16edabcc571c (cited by lk-f2229055-7513-4e82-b1b6-ce95891bd8fb)

```text
De techniek van de eenvoudige handelingen mag onder meer worden toegepast bij de verwijdering van hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand (bijlage VI.3-2, A, 1° van de codex) en als kan voldaan worden aan de andere voorwaarden voor het gebruik van deze techniek.
Specifiek voor schroeven kan dat enkel als het over harde platen gaat en de schroeven eenvoudig kunnen losgedraaid worden zonder vezels in de omgeving te verspreiden. Bij verroeste schroeven en schroeven die blokkeren kan dit zeker niet. Enkel als men in de risicoanalyse kan aantonen dat deze techniek minder risico’s voor de werknemers meebrengt, kan dit toegepast worden.
Waarom werd de bepaling van “< 0,01 vezel/cm³ in de omgevingslucht” weggelaten voor eenvoudige handelingen?
Wegens de toenemende verwering van de bestaande asbestcementen toepassingen die inmiddels minimaal bijna 30 jaar oud zijn, zal de omgevingsconcentratie van minder dan 0,01 vezel/cm³ in een aantal gevallen niet meer gehaald kunnen worden. Dit neemt niet weg dat het nog altijd verplicht is om alle mogelijke middelen in te zetten om de vrijstelling van asbeststof, dus asbestvezels, zo laag als technisch mogelijk te houden.
Asbestverwijdering: De couveusezak-methode
Wat verstaat men onder "open lucht", betekent dit bijvoorbeeld werken uit te voeren zonder dak boven de werkplaats? Is een afdak waaronder zich een leiding bevindt, "open lucht"? Is een gebouw waar de gevel is verwijderd, "open lucht"?
Voor het verwijderen van isolatie rond leidingen die losgebonden asbest bevat, kan de couveusezak-methode worden toegepast in de open lucht (dus: in buitenlucht, onder de blote hemel) voor zover de gebruiksvoorwaarden, zoals vermeld in artikel VI.3-55 van de codex, worden vervuld. De bedoeling is dat de buitenlucht vrij spel heeft op de plaats van de verwijdering zodat er geen ophoping van vezels kan ontstaan bij incidenten met asbestzakken.
In gesloten ruimten mag de couveusezak-methode enkel worden toegepast indien dezelfde gebruiksvoorwaarden worden vervuld en indien uit de risicoanalyse volgt dat de toepassing van deze methode betere garanties biedt voor het welzijn van de werknemers dan de techniek van de hermetisch afgesloten zone.
De hermetisch afgesloten zone
Is het noodzakelijk dat de mensen na 2 uur uit de zone komen (heel de procedure moeten volgen), of kan er in zone een rustpauze worden ingelast en hoelang is deze dan?
Ja: geen enkele werknemer mag langer dan 2 uur ononderbroken in een hermetisch afgesloten zone werken. Men begint te werken binnen de zone vanaf het moment dat men de individuele beschermingsmiddelen draagt.
Onder bepaalde voorwaarden zijn echter uitzonderingen mogelijk. De preventieadviseur-arbeidsarts moet hiervoor dan wel een gunstig advies geven.
Soms wordt er als argument aangehaald dat het in de winter oncomfortabel is voor de werknemers om elke 2 uur een douche te nemen. Daarom willen wij er de aandacht op vestigen dat de douches aan bepaalde comfortregels moeten voldoen (b.v. de temperatuur van de douchecabine 22°C en de temperatuur van het water 36 tot 38°C).
Daarnaast moet er in dit verband altijd een procedure bestaan voor situaties van overmatige warmte of koude.
Kan er uitzonderlijk afgeweken worden van het plaatsen van een materiaalsas en mag het asbestafval bijgevolg in de hermetische zone bewaard worden tot na de vrijgave (visuele inspectie en vrijgavemetingen)?
Er moet, zoals de wetgeving het voorziet, altijd een afzonderlijke materiaalsas voorzien worden indien de techniek van de hermetische zone wordt toegepast (Bijlage VI.3-4 Punt 1.A,5°).
De inspecteurs van TWW kunnen in zeer specifieke gevallen geen gevolg verbinden aan het ontbreken van een materiaalsas, indien het aangetoond kan worden dat het om technische redenen niet mogelijk is om een materiaalsas te plaatsen en wanneer dit uitvoerig geargumenteerd is in het werkplan.
Wanneer in uitzonderlijke situaties het personeelssas toch dienst moet doen als materiaalsas, zal dat ook moeten blijken in de verslagen van de luchtmetingen. Opdat de metingen tijdens de werken representatief zouden zijn, dienen de handelingen waarbij het asbestafval en materiaal via het personeelssas naar binnen of naar buiten wordt gedragen inbegrepen te zijn in de periode waarin de metingen tijdens de werken vallen. Hiervoor zullen concrete afspraken moeten gemaakt worden tussen het erkende labo en de asbestverwijderaar.
In het werkplan moet ook beschreven staan op welke manier de “personeelsstroom” en de “materiaal/afvalstroom” tijdens de werken (strikt) gescheiden wordt.
Het asbestafval mag nooit in de hermetische zone gestapeld blijven op het moment van de visuele inspectie en van de vrijgavemeting.
```

### fps-asbestos-faq p-ce2aa2877a995d2315826527 (context by lk-f2229055-7513-4e82-b1b6-ce95891bd8fb)

```text
Wat met de “semi-hermetische” zones? Hoe staat de welzijnsinspectie hier tegenover?
Titel 3 betreffende asbest van boek VI van de codex onderscheidt maar drie technieken voor asbestverwijdering: eenvoudige handelingen, couveusezak of hermetisch afgesloten zone. Het begrip semi-hermetische zone komt hierin niet voor en wordt niet als dusdanig aanvaard.
Indien deze techniek gebruikt wordt als bijkomende collectieve preventiemaatregel (isolering) is dit vanzelfsprekend niet verboden. Maar het mag natuurlijk niet gebruikt worden als rechtvaardiging om onveilige werkmethoden toe te passen of inspecteurs de toegang tot de werkplaats te ontzeggen.
Voor herstel ‑ of onderhoudswerkzaamheden waarbij verwacht wordt dat, ondanks preventieve technische maatregelen, de grenswaarde kan worden overschreden, bepaalt titel 3 dat wanneer de werkzaamheden in een afgesloten ruimte plaatsvinden, deze ruimte luchtdicht moet worden gemaakt en mechanisch moeten worden geventileerd door middel van extractie. Let wel: deze maatregel is echter niet dezelfde als een hermetisch afgesloten zone bij asbestverwijdering: voor deze laatste wordt in titel 3 een uitgebreider en technisch specifieker kader vastgelegd. Natuurlijk kan dit kader ook worden toegepast in het kader van herstel ‑ of onderhoudswerken.
Ondernemingen die asbest verwijderen
Is een Tijdelijke Maatschap tussen 2 of meerdere asbestverwijderaars mogelijk?
Ja: Maar alle ondernemingen die asbestverwijdering doen moeten wel erkend zijn of op de lijst eenvoudige handelingen staan. Als meerdere ondernemingen, erkend en/of opgenomen in de lijst, op eenzelfde werf werkzaam zijn (in om het even welke samenwerkingsvorm), moeten de zones en taken van elke onderneming duidelijk afgebakend zijn. Wanneer meerdere erkende ondernemingen op dezelfde werf actief zijn, moet bovendien elke erkende onderneming een eigen werfleider inzetten.
Kan een sloopbedrijf dat enkel geregistreerd is voor eenvoudige handeling, maar een contract heeft inclusief werken in hermetische zone, deze werken uitgeven in onderaanneming aan een erkende asbestverwijderaar?
Neen, een werkgever-opdrachtgever moet voor de verwijdering van asbest in hermetische zone een beroep doen op een erkende onderneming (art. 6bis van de welzijnswet). Als een erkende onderneming een beroep doet op onderaanneming moet de onderaannemer eveneens een erkende onderneming zijn.
Dienen zelfstandige ondernemingen, waarbij de zelfstandig aannemer, zelf de sloop- en verwijderingswerken van asbest of asbesthoudende materiaal uitvoert, zonder hiervoor beroep te doen op werknemers eveneens te zijn erkend overeenkomstig titel 4 van boek VI van de codex? Idem voor wat het uitvoeren van de eenvoudige handelingen betreft, die door de zelfstandig aannemer zelf worden uitgevoerd zonder hiervoor beroep te doen op werknemers. Dient deze zelfstandig aannemer te zijn opgenomen in de lijst bedoeld in art. VI.4-23?
Het antwoord op deze vraag is ja, in zoverre deze werken betrekking hebben op plaatsen waar werknemers, worden of kunnen worden blootgesteld aan asbest.
Immers voor wat sloop en verwijderingswerken betreft, (waarbij belangrijke hoeveelheden asbest kunnen vrijkomen) stelt artikel 6bis van de welzijnswet in samenhang met artikel VI.3-50 van de Codex dat deze ondernemingen moeten erkend zijn overeenkomstig hoofdstuk I van titel 4 van boek VI en waarbij het toepassingsgebied van titel 3 inzake asbest eveneens van toepassing gemaakt wordt op erkende en op de in de lijst opgenomen ‘ondernemingen’, onafgezien of deze ondernemingen ressorteren onder het reguliere toepassingsgebied van werkgevers, die werknemers tewerkstellen.
Hetzelfde geldt voor ondernemingen die eenvoudige handelingen toepassen: uit art. VI.3-50, tweede lid, en het toepassingsgebied het toepassingsgebied van titel 3 van boek VI volgt dat een zelfstandig verwijderaar die eenvoudige handelingen toepast op de desbetreffende lijst zal moeten zijn opgenomen, wil de zelfstandig aannemer deze werken uitvoeren op plaatsen waar werknemers worden of kunnen worden blootgesteld.
Hierbij is het van belang dat deze mogelijke blootstelling van werknemers, niet alleen betrekking heeft op de werknemers, die zich simultaan op de arbeidsplaats zouden kunnen bevinden op het moment van de verwijderingswerken, doch ook op werknemers die na de verwijderingswerken, werkzaamheden zouden verrichten
Dit gebeurt in uitvoering van artikel 15 van Richtlijn (EU) 2023/2668, dat ondernemingen – ongeacht of zij personeel hebben – verplicht om vóór de start van sloop- of asbestverwijderingswerkzaamheden een vergunning van de bevoegde autoriteit te verkrijgen.
Enkele voorbeelden ter illustratie:
Een zelfstandig verwijderaar, die bij een particulier een asbesthoudend dak verwijdert, waarna eveneens een zelfstandig dakwerker, zonder tussenkomst van personeel, een nieuw dak legt: opname van de zelfstandig verwijderaar eenvoudige handelingen op de lijst is niet verplicht.
De dakwerken werden uitgevoerd door dezelfde zelfstandige verwijderaar, doch bijgestaan door één of meerdere van zijn werknemers: verplichte opname op de lijst en moet zich uiteraard ook strikt aan de bepalingen van titel 3 van boek VI houden.
Diezelfde verwijderaar gaat de stal van een zelfstandige landbouwer zonder personeel in dienst verwijderen, waarna een nieuw dak wordt gelegd, waarvoor beroep gedaan wordt op 3 onderscheiden aannemers voor respectievelijk het dak-, zink- en schrijnwerk, waarbij het werk telkens door ploegen van 2 werknemers worden uitgevoerd: verplichte opname op de lijst.
Hoe kan een zelfstandig asbestverwijderaar zonder personeel weten of er na de werken nog werknemers op de werf zullen komen?
```

### wellbeing-at-work-code-2017 p-9afd5046753ba15b713fd067 (context by lk-f3123f09-40db-4803-be6c-72739041e58d)

```text
Art. IX.2-7. De werkgever betrekt het Comit� bij de risicoanalyse, inzonderheid door voorafgaandelijk hierover zijn advies te vragen.
Afdeling 4. - Voorwaarden waaraan PBM moeten beantwoorden
```

### wellbeing-at-work-code-2017 p-0f53f90ab7c9a29334865f3a (context by lk-f44d1176-7571-473c-a022-b1c1f1200c72)

```text
Art. VI.1-41.Deze gezondheidsdossiers bevatten naast de uitslagen van het uitgeoefende gezondheidstoezicht eveneens alle bewakingsgegevens die representatief zijn voor de blootstelling van de individuele werknemer.
Het uitgevoerde biologisch toezicht en daarmee verband houdende voorschriften maken deel uit van het gezondheidstoezicht.
De blootstellingsgegevens zijn een onderdeel van het gezondheidsdossier en worden, met inachtneming van het medisch geheim, bewaard door het departement of de afdeling belast met het medisch toezicht.
Indien, rekening houdend met het aantal blootgestelde werknemers, het medisch beroepsgeheim kan worden verzekerd, stelt de [1 preventieadviseur-arbeidsarts]1 de anoniem gemaakte blootstellingsgegevens ter beschikking van het Comit�.
De gezondheidsdossiers worden bewaard volgens de bepalingen van de artikelen I.4-88 tot I.4-91.
De [1 artsen]1 sociaal inspecteurs van de algemene directie TWW hebben toegang tot de gezondheidsdossiers en ontvangen er desgevraagd een afschrift van.
Elke werknemer heeft op zijn verzoek toegang tot zijn gezondheidsdossier.
Indien een onderneming haar werkzaamheden staakt, worden de gezondheidsdossiers door de afdeling of het departement belast met het medisch toezicht verder bewaard of behandeld volgens de bepalingen van de artikelen I.4-88 tot I.4-91.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-e79a34b46b31611ab3c568ac (cited by lk-f44d1176-7571-473c-a022-b1c1f1200c72)

```text
Art. VI.1-42.De werknemer wordt door de [1 preventieadviseur-arbeidsarts]1 op de hoogte gesteld van de uitslag die op hem persoonlijk betrekking heeft, en krijgt informatie en advies over het gezondheidstoezicht dat hij na be�indiging van de blootstelling zou moeten ondergaan, indien uit het gezondheidstoezicht blijkt :
1� dat de blootstelling van de werknemer aan een gevaarlijk chemisch agens op het werk van die aard is dat de [1 preventieadviseur-arbeidsarts]1 een verband kan leggen tussen die blootstelling en een aantoonbare ziekte of schadelijke gevolgen voor de gezondheid ofwel
2� dat een bindende biologische grenswaarde is overschreden.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-fb78cd6c8d3c1521327196c7 (context by lk-f44d1176-7571-473c-a022-b1c1f1200c72)

```text
Art. VI.1-43.In de gevallen bedoeld in artikel VI.1-42 treft de werkgever de volgende maatregelen :
1� hij herziet onverwijld de risicoanalyse die overeenkomstig artikel VI.1-6 is uitgevoerd;
2� hij herziet onverwijld de maatregelen die overeenkomstig de artikelen VI.1-11 tot VI.1-20 genomen zijn om het risico op te heffen of te verkleinen;
3� hij houdt rekening met het advies van de [1 preventieadviseur-arbeidsarts]1 en desgevallend van de met het toezicht belaste ambtenaar bij het nemen van maatregelen die nodig zijn om het risico op te heffen of te verkleinen in overeenstemming met de artikelen VI.1-15 tot VI.1-20, met inbegrip van het eventueel geven van ander werk aan de werknemer waarbij geen blootstellingsrisico meer bestaat; en
4� hij zorgt voor voortgezet gezondheidstoezicht en treft maatregelen voor een heronderzoek van de gezondheidstoestand van elke andere werknemer die op soortgelijke wijze is blootgesteld. In dergelijke gevallen kunnen de [1 preventieadviseur-arbeidsarts]1, dan wel de met het toezicht belaste ambtenaar voorstellen de blootgestelde personen een medisch onderzoek te laten ondergaan.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK X. - Grenswaarden voor beroepsmatige blootstelling
```

### wellbeing-at-work-code-2017 p-3d318244f777fa2aef748ae0 (context by lk-f5ee77d5-f45a-4e2d-a790-d1b688e67fdc)

```text
Art. VI.3-42.V��r het uitvoeren van de eigenlijke werkzaamheden en voor zover dit technisch mogelijk is, bij werken aan installaties, machines, ketels, enz., onderzoekt de werkgever of en in hoeverre het asbest of het asbesthoudend materiaal eerst moet worden [1 behandeld, waarbij hij prioriteit geeft aan de verwijdering van het asbest of de asbesthoudende materialen boven andere vormen van behandeling, zoals herstelling of inkapseling]1.
Indien het asbest moet verwijderd worden, past hij de bepalingen van hoofdstuk X van deze titel toe.
----------
(1)<KB 2025-12-19/29, art. 23, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-8dd9b31d16f11672b1396068 (cited by lk-f5ee77d5-f45a-4e2d-a790-d1b688e67fdc)

```text
Art. VI.3-43.V��r de aanvang van de werkzaamheden stelt de werkgever een werkplan op.
Dit werkplan vermeldt de maatregelen die worden genomen en de informatie die wordt verstrekt om [2 het welzijn]2 van de werknemers te waarborgen, inzonderheid :
a) het asbest of het asbesthoudend materiaal verwijderen voordat herstel- of onderhoudswerkzaamheden worden uitgevoerd, behalve wanneer deze verwijderingswerken voor de werknemers een groter risico zouden inhouden dan het asbest of de asbesthoudende materialen niet te verwijderen;
b) de opgave van de aard, de opeenvolging en de waarschijnlijke duur van de werkzaamheden;
c) de opgave door middel van een schema van de plaats waar de werkzaamheden worden verricht en van de collectieve preventiemaatregelen bedoeld in artikel VI.3-44;
d) de opgave van de methodes die worden gebruikt wanneer met asbest of asbesthoudend materiaal wordt gewerkt;
e) het verstrekken van de PBM bedoeld in artikel VI.3-47;
f) de opgave van de kenmerken van de apparatuur die gebruikt wordt voor :
1� de bescherming en ontsmetting van de met de werkzaamheden belaste werknemers;
2� de bescherming van de andere personen die zich op of nabij de arbeidsplaats bevinden;
g) de opgave van de procedure die zal worden gevolgd wanneer de herstelwerkzaamheden of onderhoudswerkzaamheden be�indigd zijn, om vast te stellen dat er geen risico's van blootstelling aan asbest op de arbeidsplaats meer zijn.
De met het toezicht belaste ambtenaren ontvangen op hun verzoek en v��r aanvang van de werkzaamheden een kopie van het werkplan.
Dit werkplan bevindt zich op de plaats waar de werkzaamheden worden uitgevoerd en kan door de werknemers, het Comit� en de met het toezicht belaste ambtenaren worden ingezien.
[1 Dit werkplan wordt nauwgezet gevolgd. Indien tijdens de uitvoering van de werken blijkt dat er, om technische of om veiligheidsredenen, van dit plan moet afgeweken worden, wordt dit omstandig gemotiveerd in een aanvulling bij het werkplan.]1
----------
(1)<KB 2023-02-12/02, art. 9, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-9c4ca5166393446c3050cd98 (context by lk-f5ee77d5-f45a-4e2d-a790-d1b688e67fdc)

```text
Art. VI.3-44. De werkgever neemt collectieve preventiemaatregelen zoals de isolering, ventilatie, afzuiging, bevochtiging, onderhoud van de lokalen, keuze van de technieken, apparatuur en gereedschap, en het ter beschikking stellen van sanitaire installaties.
```

### wellbeing-at-work-code-2017 p-8cb19f28e8b0de08efebca09 (context by lk-f5ee77d5-f45a-4e2d-a790-d1b688e67fdc)

```text
Art. VI.3-40.
<Opgeheven bij KB 2025-12-19/29, art. 21, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK IX. - Specifieke technische preventiemaatregelen bij herstel- of onderhoudswerkzaamheden waarbij verwacht wordt dat ondanks preventieve technische maatregelen de grenswaarde kan overschreden worden
```

### wellbeing-at-work-code-2017 p-313c70db84f1b5c0babc80f6 (cited by lk-f5ee77d5-f45a-4e2d-a790-d1b688e67fdc)

```text
Art. VI.3-41.Voor bepaalde werkzaamheden zoals herstel en onderhoud waarvan wordt verwacht dat ondanks [1 het treffen van alle mogelijke]1 preventieve technische maatregelen ter beperking van de asbestvezelconcentratie in de lucht, de grenswaarde kan overschreden worden, stelt de werkgever de beschermingsmaatregelen vast, bedoeld in dit hoofdstuk, en past ze toe.
Deze maatregelen worden v��r de aanvang van de werken voorgelegd voor advies aan het Comit�.
----------
(1)<KB 2025-12-19/29, art. 22, 033; Inwerkingtreding : 22-12-2025>
```

