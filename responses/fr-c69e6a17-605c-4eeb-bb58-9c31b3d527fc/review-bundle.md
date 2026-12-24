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
  "seconds": 10.4,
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

## lk-c1325838-7886-4c24-b5df-cbf601f3c681

- inputSha256: `5af19f4a7de54ebe739d64ada86ca4bc4e270e42492ec0ff29e8871ca1fdccd1`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-05-12-basic-safety/p-b14f8248f188cd10de314836 (context), pc124-cao-2022-05-12-basic-safety/p-069cab15d631b3b09edfecee (cited), pc124-cao-2022-05-12-basic-safety/p-96e3f835cf084d42042268c6 (context), pc124-cao-2023-09-14-basic-safety/p-99c5c84c755036d3a3a3e8ba (context), pc124-cao-2023-09-14-basic-safety/p-ed1ad95963db515084fc936c (cited), pc124-cao-2023-09-14-basic-safety/p-2726273ffb67ef35f507dc50 (cited), pc124-cao-2023-09-14-basic-safety/p-4e9883341f0130ad1473d921 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c1325838-7886-4c24-b5df-cbf601f3c681","kind":"deadline","title":"PC 124 basic safety training CAO 2022 art. 8: sector entrants trained within one month of starting on site (30 September for July/August starts); from 15 April 2023 if possible before starting","actor":{"text":"New entrants to the construction sector employed by PC 124 companies.","evidenceIds":["e1"]},"action":{"text":"Must have followed the basic safety training within the month following the start of their employment on a site.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Original text: if work on site starts in July or August, by 30 September at the latest. The PC 124 agency-work CAO of 4 December 2014 art. 3 remains fully applicable.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"The original first paragraph applied only from the date fixed by art. 13, i.e. after the transition period of six months from entry into force on 1 April 2022, extendable to 31 March 2023 at the latest (art. 13, see proposition lk-768f278b-7864-45fe-bcca-b0b9298182d3).","evidenceIds":["e1"]},{"text":"From 15 April 2023 the first paragraph lapsed and the second was replaced: training if possible before starting work on the temporary or mobile site and in any case within one month of the start of employment (the July/August rule is no longer in the replaced text).","evidenceIds":["e6","e7","e8"]}],"limitations":["Research package rq-9292ad8dfcf8866c27928f3c9e5310c1 (batch P1-039).","Source is the deposited PC 124 collective agreement of 12 May 2022 on basic safety training (174204/CO/124), not legislation; declared generally binding by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17, Official Gazette 24 April 2023; not re-read here). Art. 12: indefinite, in force 1 April 2022. Amended by the agreements of 14 September 2023 (183496, in force 15 April 2023, aligning with arts. 50bis-50septies of the royal decree of 25 January 2001 as inserted by the royal decree of 7 April 2023) and 19 March 2026 (199090, in force 1 April 2026, ten-yearly refresher, binding royal decree of 3 September 2026). The statutory basic safety training under the royal decree of 7 April 2023 applies alongside and was not read here.","The rule in force since 15 April 2023 is also stated, from the amending text, in proposition lk-d756ee0c-d4ec-4833-bbdc-447092947c15 (partial overlap; this proposition adds the original 2022 wording). Not listed above: the PC 124 agreement of 26 June 2023 (181723/CO/124, in force 1 July 2023) inserted art. 8bis in this chapter, a separate 5-working-day deadline for students employed on Saturdays (proposition lk-fafd84eb-d939-435e-84af-d1551e2fb517).","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-069cab15d631b3b09edfecee","quote":"Artikel 8. Vanaf de bij artikel 13 vastgestelde Article 8. A partir de la date fixée à l'article 13, les"},{"id":"e2","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-069cab15d631b3b09edfecee","quote":"binnen de maand die volgt op het begin van hun suivant le début de leur occupation sur un chantier."},{"id":"e3","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-069cab15d631b3b09edfecee","quote":"maanden juli of augustus, moet de les mois de juillet ou août, la formation à la sécurité"},{"id":"e4","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-069cab15d631b3b09edfecee","quote":"basisveiligheidsopleiding ten laatste op 30 de base doit avoir été suivie pour le 30 septembre"},{"id":"e5","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-069cab15d631b3b09edfecee","quote":"arbeidsovereenkomst van 4 december 2014 tot de travail du 4 décembre 2014 fixant les conditions"},{"id":"e6","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"\"Vanaf 15 april 2023, zullen de sectorintreders de \"A partir du 15 avril 2023, les entrants dans le"},{"id":"e7","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"indien mogelijk vooraleer de werkzaamheden op sécurité de base si possible avant de commencer"},{"id":"e8","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-2726273ffb67ef35f507dc50","quote":"§ 2. Eerste lid van artikel8 vervalt op 15 april 2023. § 2. L'alinéa premier de l'article 8 cesse d'être en"},{"id":"e9","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-4e9883341f0130ad1473d921","quote":"onbepaalde duur. Zij treedt in werking op 15 april durée indéterminée. Elle entre en vigueur le 15"},{"id":"e10","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-4e9883341f0130ad1473d921","quote":"2023 Zij is onderworpen aan dezelfde avril 2023. Elle est soumise aux mêmes modalités"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e6","e9","e10"],"note":"Start of the replaced art. 8 (agreement of 14 September 2023). The original wording, with the 30 September limit for July and August starts, applied before and lapsed on that date; the record keeps it as history. The start of the generally binding force for employers that are not members of a signatory organisation was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d756ee0c-d4ec-4833-bbdc-447092947c15

- inputSha256: `1af88199d8a93944aeb2da45b9056fa5c377a3cf49665bb01def881e098ab8c5`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-09-14-basic-safety/p-99c5c84c755036d3a3a3e8ba (cited), pc124-cao-2023-09-14-basic-safety/p-ed1ad95963db515084fc936c (cited), pc124-cao-2023-09-14-basic-safety/p-2726273ffb67ef35f507dc50 (cited), pc124-cao-2023-09-14-basic-safety/p-4e9883341f0130ad1473d921 (cited), pc124-cao-2023-09-14-basic-safety/p-5333735d7b5b1e64ac8aee04 (cited), pc124-cao-2023-09-14-basic-safety/p-7442816d555ebd4f062826e5 (context), pc124-cao-2022-05-12-basic-safety/p-7e145d9c047ccaa6c8c68ecc (context), pc124-cao-2022-05-12-basic-safety/p-a3992c388a5891f083792ca6 (cited), pc124-cao-2022-05-12-basic-safety/p-8a99ee7ae640a11384c9d707 (context), pc124-cao-2023-09-14-basic-safety/p-50257cbc9555c43d957381b9 (context), pc124-cao-2022-05-12-basic-safety/p-3fdb61c5a1b7c6be3241d7f8 (cited), pc124-cao-2022-05-12-basic-safety/p-39892f31937d369241507dfc (context), pc124-cao-2022-05-12-basic-safety/p-b14f8248f188cd10de314836 (context), pc124-cao-2022-05-12-basic-safety/p-069cab15d631b3b09edfecee (cited), pc124-cao-2022-05-12-basic-safety/p-96e3f835cf084d42042268c6 (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (context), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (cited), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (context), pc124-basic-safety-cao-binding-2024-02-21/p-cbf01bad75754215a5b5da84 (context), pc124-basic-safety-cao-binding-2024-02-21/p-f0e70de9983ded90a29997a0 (cited), pc124-basic-safety-cao-binding-2024-02-21/p-e8e6fbefd4eaab90e1499abd (context), pc124-basic-safety-cao-binding-2024-02-21/p-d44663b779870467cbc263ea (cited), pc124-basic-safety-cao-binding-2024-02-21/p-dad394501340f0f18b9483f7 (context), pc124-basic-safety-cao-binding-2024-02-21/p-bc4991cfb8ef381c0eb2008e (cited), pc124-basic-safety-cao-binding-2024-02-21/p-6fe461a171376d6f6283c0a6 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (cited), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d756ee0c-d4ec-4833-bbdc-447092947c15","kind":"deadline","title":"PC 124 sector entrants: basic safety training before starting site work if possible, and in any case within the month after starting on a site (from 15 April 2023)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"ArtikelS. § 1. Tweede lid van artikel 8 van de cao"},{"id":"e2","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"\"Vanaf 15 april 2023, zullen de sectorintreders de"},{"id":"e3","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"basisveiligheidsopleiding gevolgd moeten hebben"},{"id":"e4","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"indien mogelijk vooraleer de werkzaamheden op"},{"id":"e5","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"de tijdelijke of mobiele bouwplaats aan te vatten,"},{"id":"e6","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"en in elk geval, binnen een termijn van de maand"},{"id":"e7","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"die volgt op het begin van hun tewerkstelling op"},{"id":"e8","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-2726273ffb67ef35f507dc50","quote":"§ 2. Eerste lid van artikel8 vervalt op 15 april 2023."},{"id":"e9","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-4e9883341f0130ad1473d921","quote":"Artikel7. Deze overeenkomst wordt gesloten voor"},{"id":"e10","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-4e9883341f0130ad1473d921","quote":"onbepaalde duur. Zij treedt in werking op 15 april"},{"id":"e11","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-5333735d7b5b1e64ac8aee04","quote":"het Bouwbedrijfressorteren en op de arbeiders die"},{"id":"e12","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-a3992c388a5891f083792ca6","quote":"bedoelde arbeiders voldoen aan de verplichting"},{"id":"e13","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-a3992c388a5891f083792ca6","quote":"indien ze het bewijs leveren dat"},{"id":"e14","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-a3992c388a5891f083792ca6","quote":"• ze reeds in het bezit zijn van een geldig VCA-"},{"id":"e15","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-99c5c84c755036d3a3a3e8ba","quote":"\"ze in de afgelopen 10 jaar ten minste 5 jaar"},{"id":"e16","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-3fdb61c5a1b7c6be3241d7f8","quote":"deze heeft geleid tot een geldig VCA-certificaat en"},{"id":"e17","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-3fdb61c5a1b7c6be3241d7f8","quote":"gelijkgesteld met de in het kader van deze"},{"id":"e18","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-069cab15d631b3b09edfecee","quote":"Deze bepaling doet geen afbreuk aan de regels die"},{"id":"e19","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-069cab15d631b3b09edfecee","quote":"125614/CO/124) die integraal van toepassing"},{"id":"e20","sourceId":"royal-decree-2001-01-25","passageId":"p-c991d05c6ff8dd53b9f60246","quote":"maand nadat deze werknemer de werkzaamheden heeft aangevat."},{"id":"e21","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"qui suit le début de leur occupation.\""},{"id":"e22","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-f0e70de9983ded90a29997a0","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 september 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen."},{"id":"e23","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-d44663b779870467cbc263ea","quote":"Publicatie van 6 maart 2024"},{"id":"e24","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-bc4991cfb8ef381c0eb2008e","quote":"Zij treedt in werking op 15 april 2023."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e26","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur."},{"id":"e27","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding \"bouw\" hebben genoten."},{"id":"e28","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-ef84c562e88cba7c27aa44d6","quote":"Beeld van het Belgisch Staatsblad (pdf) van 24 november 2015"},{"id":"e29","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."}],"actor":{"text":"Manual workers (arbeiders) who enter the sector (sectorintreders), employed by employers under Joint Committee 124; the CAO applies to those employers and the manual workers they employ. The statutory duty to give the training within one month lies with the contractor that employs them (royal decree of 25 January 2001, art. 50bis §§ 1 and 3; lk-79448326-cb1b-4a88-9693-aeafd60330cd).","evidenceIds":["e2","e11","e20"]},"action":{"text":"Must have followed the basic safety training.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Art. 6 of the 2022 CAO: manual workers meet the basic safety training obligation if they prove that they already hold a valid VCA certificate, a certificate issued or validated by Constructiv, at least five years' construction experience in the last 10 years (third bullet as replaced by art. 4 § 1 of the 2023 CAO from 15 April 2023), a construction safety training validated by Constructiv, or meet art. 3 of the temporary agency work CAO of 4 December 2014. Recorded in detail in lk-3c1ab3a6-94b1-4427-b824-2b7feb65702f and lk-3b102188-c037-49c3-877b-2961aa4166af.","evidenceIds":["e12","e13","e14","e15"]},{"text":"Art. 7 § 1 of the 2022 CAO: basic safety training followed in another EU country is assimilated when it led to a valid VCA certificate and proof is given; § 2 sets other conditions (lk-178dea15-bd6a-4026-bab9-f6c81a58f637).","evidenceIds":["e16","e17"]},{"text":"Art. 8, last paragraph, of the 2022 CAO (left unchanged by the 2023 CAO): the rule does not affect art. 3 of the temporary agency work CAO of 4 December 2014 (125614/CO/124), which remains fully applicable. Under that art. 3 the user sees to it that the agency worker can show an attest (veiligheidspas) of a safety training of at least 16 hours; it is not required of agency workers who already hold an attest issued or validated by Constructiv at the end of their apprenticeship, who have at least 5 years' experience in the construction sector in the last 15 years, or who can prove an earlier construction safety training (lk-17591583-30b3-45b8-9824-bdbf0c74d172). That agreement took effect on 1 October 2014 and was made generally binding by the royal decree of 26 October 2015 (Belgian Official Gazette of 24 November 2015), under art. 32 of the Act of 5 December 1968 from 24 November 2014 at the earliest.","evidenceIds":["e18","e19","e26","e27","e28","e29","e25"]}],"timing":[{"text":"If possible before starting work on the temporary or mobile construction site, and in any case within the month following the start of their employment on a site (Dutch text); the French text counts from the start of their occupation, without 'on a site'.","evidenceIds":["e4","e5","e6","e7","e21"]},{"text":"Replaces the second paragraph of art. 8 of the CAO of 12 May 2022 from 15 April 2023; the first paragraph of art. 8 lapses on that date.","evidenceIds":["e1","e8"]},{"text":"Amending CAO concluded for an indefinite period, in force from 15 April 2023.","evidenceIds":["e9","e10"]},{"text":"General binding force: the agreement (183496/CO/124) was made generally binding by the royal decree of 21 February 2024 (Belgian Official Gazette of 6 March 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 15 April 2023, less than a year before 6 March 2024, so it is generally binding from 15 April 2023.","evidenceIds":["e22","e23","e24","e25"]}],"quantities":[{"text":"One month after the start of employment on a site (maximum).","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-be91b64ef67cfcf8cd15135bf9d16194 (p-ed1ad95963db515084fc936c). 'Sectorintreder' (sector entrant) is not defined in the 2022 or 2023 CAO: art. 1 of each defines only 'arbeiders' and 'Constructiv'; chapter 3 of the 2022 CAO is headed 'Specifieke bepalingen voor sectorintreders'.","Computing the month: the Dutch CAO text says 'binnen een termijn van de maand die volgt op het begin van hun tewerkstelling op een bouwplaats'; the French text says 'dans un délai d'un mois qui suit le début de leur occupation', without 'sur un chantier', so the two language versions differ on what starts the period (employment on a site, or employment). The statutory text (royal decree of 25 January 2001, art. 50bis § 3, inserted by the royal decree of 7 April 2023, in force 15 April 2023) says 'binnen een termijn van één maand nadat deze werknemer de werkzaamheden heeft aangevat', a period of one month after the worker started the works. Whether the month runs to the same date of the next month or otherwise is not settled by these texts.","The royal decree has its own presumption of training (art. 50bis § 2: an attestation of other training giving the § 1 knowledge, or at least five years' experience on temporary or mobile sites in the last ten years); how it relates to the CAO's art. 6 list is not settled here. lk-c1325838-7886-4c24-b5df-cbf601f3c681 records art. 8 of the 2022 CAO with the same 2023 replacement; this record keeps the amending CAO's wording.","Not triggered: a sector entrant who proves a valid VCA certificate or one of the other art. 6 grounds already meets the obligation and has no one-month deadline; a worker of an employer outside Joint Committee 124 is not covered by this CAO (the statutory duty of art. 50bis may still apply).","Students working on Saturday have a separate 5-working-day deadline (art. 8bis inserted by the CAO of 26 June 2023).","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The amending CAO of 14 September 2023 (183496/CO/124) was declared generally binding by royal decree of 21 February 2024 (archived as pc124-basic-safety-cao-binding-2024-02-21, Official Gazette 6 March 2024); the amended CAO of 12 May 2022 by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17, Official Gazette 24 April 2023); it entered into force on 1 April 2022, more than a year earlier, so under art. 32 of the Act of 5 December 1968 it is generally binding from 24 April 2022. Evidence quotes come from the deposited copy, not from the Gazette text; the start of the general binding force is in the timing claims.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Arts. 6 and 7 and art. 8, last paragraph, of the 2022 CAO set how the obligation is otherwise met or which rules remain applicable (see exceptions). The employer's statutory duty to give the training is that of art. 50bis of the royal decree of 25 January 2001 (lk-79448326-cb1b-4a88-9693-aeafd60330cd). Whether later PC 124 agreements amended art. 3 of the agency work CAO was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e2","e9","e10","e24"],"note":"The collective agreement of 14 September 2023 (PC 124) and its art. 5 apply from 15 April 2023, so with effect before its signature. Its general binding force came later, by royal decree; the effect of the backdating on employers bound only by that decree is not settled here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-56637bd9-12f9-4482-8997-b5c8009cb75e

- inputSha256: `eae373007a0d09cc2b8b7a701e3f05d70196f12bf833fad7af70319f5f6750b0`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-03-19-safety-refresher/p-0a46e497f255a8a6d76c7e5d (context), pc124-cao-2026-03-19-safety-refresher/p-0de4de82c43787c4fa7cfe2a (cited), pc124-cao-2026-03-19-safety-refresher/p-0456e8ae4afacef362f6435f (cited), pc124-cao-2026-03-19-safety-refresher/p-5de3a6555acf30cc909a9f7a (cited), pc124-safety-cao-binding-2026-09-03/p-580f556e467b26436cc9acf9 (context), pc124-safety-cao-binding-2026-09-03/p-0ab7eb48116467c2e3840ec6 (cited), pc124-safety-cao-binding-2026-09-03/p-a794b47587c4b1359a0ba1e0 (context), pc124-safety-cao-binding-2026-09-03/p-09950557de83032859c83924 (cited), pc124-safety-cao-binding-2026-09-03/p-5dabd3bbccf46c2a792afb9f (context), pc124-safety-cao-binding-2026-09-03/p-c5490138f5b76d2b59951341 (cited), pc124-safety-cao-binding-2026-09-03/p-49ad5a807ce57d98bbe5bb28 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-56637bd9-12f9-4482-8997-b5c8009cb75e","kind":"definition","title":"PC 124 safety refresher: at least 8 hours (half general prevention, half welfare or job-specific risks); a new VCA diploma also counts","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"§ 4. Het behalen van een nieuw VCA-diploma"},{"id":"e2","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"geldt eveneens als alternatief voor de verplichte"},{"id":"e3","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"opfrissing van de (basis)veiligheidsopleiding"},{"id":"e4","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"overeenkomst bedoelde herhalingsopleiding"},{"id":"e5","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"duurt minstens 8 uur. Ze zal voor de helft"},{"id":"e6","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"belangrijkste algemene preventiemaatregelen"},{"id":"e7","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"en voor de andere helft aan thema's die zijn"},{"id":"e8","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"opgenomen in de welzijnswetgeving of te maken"},{"id":"e9","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"hebben met de risico's van het specifiek"},{"id":"e10","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0456e8ae4afacef362f6435f","quote":"het opstellen van de inhoud van een half"},{"id":"e11","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5de3a6555acf30cc909a9f7a","quote":"Artlkel 5. Deze overeenkomst wordt gesloten"},{"id":"e12","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5de3a6555acf30cc909a9f7a","quote":"1 april 2026. Zij is onderworpen aan dezelfde"},{"id":"e13","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-0ab7eb48116467c2e3840ec6","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen."},{"id":"e14","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-09950557de83032859c83924","quote":"Publicatie van 28 september 2026"},{"id":"e15","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-c5490138f5b76d2b59951341","quote":"Zij treedt in werking op 1 april 2026."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 worker subject to the 10-yearly safety refresher (art. 11/1 of the CAO of 12 May 2022 as inserted in 2026).","evidenceIds":["e1","e4"]},"action":{"text":"Meets the refresher obligation by a refresher course of at least 8 hours, or alternatively by obtaining a new VCA diploma.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Half of the course refreshes the most important general prevention measures; the other half covers themes from welfare legislation or risks of the specific occupation.","evidenceIds":["e5","e6","e7","e8","e9"]},{"text":"The Constructiv management committee drafts the content of a half-day of the course and may vary it by sub-sector.","evidenceIds":["e10"]}],"timing":[{"text":"Amending CAO concluded for an indefinite period, in force from 1 April 2026.","evidenceIds":["e11","e12"]},{"text":"General binding force: the agreement (199090/CO/124) was made generally binding by the royal decree of 3 September 2026 (Belgian Official Gazette of 28 September 2026), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 April 2026, less than a year before 28 September 2026, so it is generally binding from 1 April 2026.","evidenceIds":["e13","e14","e15","e16"]}],"quantities":[{"text":"Minimum 8 hours.","evidenceIds":["e5"]}],"limitations":["Research package rq-aa37315d9354a7e3b19d752c876ba375 (p-0de4de82c43787c4fa7cfe2a). Art. 11/2 § 2 (p-0456e8ae4afacef362f6435f) is context.","Validity period of a VCA diploma and recognition of refresher providers were not read.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The amending CAO of 19 March 2026 (199090/CO/124) was declared generally binding by royal decree of 3 September 2026 (archived as pc124-safety-cao-binding-2026-09-03, Official Gazette 28 September 2026), whose annex reproduces the agreement. The amended CAO of 12 May 2022 was declared generally binding by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17, Official Gazette 24 April 2023); it entered into force on 1 April 2022, more than a year earlier, so under art. 32 of the Act of 5 December 1968 it is generally binding from 24 April 2022. Evidence quotes come from the deposited copy, not from the Gazette text; the start of the general binding force is in the timing claims.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e12","e15"],"note":"Entry into force of the joint committee 124 agreement of 19 March 2026. The binding royal decree was published on 28 September 2026; its effect back to 1 April 2026 rests on art. 32 of the Act of 5 December 1968."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209

- inputSha256: `d84671c351f7de14cd470e78f929511b229a50e6b55e2aec34ba34d202604a73`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-03-19-safety-refresher/p-c9c1dbb72ed187b97a391bc1 (context), pc124-cao-2026-03-19-safety-refresher/p-38c8db9108822a7fc4463fa5 (cited), pc124-cao-2026-03-19-safety-refresher/p-eb5fee3748cd0d2f04168e9f (cited), pc124-cao-2026-03-19-safety-refresher/p-5493d6dd668d969204b44ab9 (cited), pc124-cao-2026-03-19-safety-refresher/p-9e1d23ab0625e152f92765f6 (cited), pc124-cao-2026-03-19-safety-refresher/p-0a46e497f255a8a6d76c7e5d (cited), pc124-cao-2026-03-19-safety-refresher/p-0de4de82c43787c4fa7cfe2a (cited), pc124-cao-2026-03-19-safety-refresher/p-0456e8ae4afacef362f6435f (context), pc124-cao-2026-03-19-safety-refresher/p-5de3a6555acf30cc909a9f7a (cited), pc124-cao-2022-05-12-basic-safety/p-08c5b326d37ea8a81584a5f9 (cited), pc124-cao-2022-05-12-basic-safety/p-91124188e214001beb8fd084 (context), pc124-safety-cao-binding-2026-09-03/p-580f556e467b26436cc9acf9 (context), pc124-safety-cao-binding-2026-09-03/p-0ab7eb48116467c2e3840ec6 (cited), pc124-safety-cao-binding-2026-09-03/p-a794b47587c4b1359a0ba1e0 (context), pc124-safety-cao-binding-2026-09-03/p-09950557de83032859c83924 (cited), pc124-safety-cao-binding-2026-09-03/p-5dabd3bbccf46c2a792afb9f (context), pc124-safety-cao-binding-2026-09-03/p-c5490138f5b76d2b59951341 (cited), pc124-safety-cao-binding-2026-09-03/p-49ad5a807ce57d98bbe5bb28 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209","kind":"obligation","title":"PC 124 workers must refresh their basic safety training every 10 years from 1 April 2026; transitional deadline 31 December 2035 for workers exempted under art. 6 who entered before 1 April 2026","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-38c8db9108822a7fc4463fa5","quote":"overeenkomstig de wet van 4 augustus 1996"},{"id":"e2","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-38c8db9108822a7fc4463fa5","quote":"\"Artil<el 11/1. § 1. Vanaf 1 april 2026 zijn de"},{"id":"e3","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-eb5fee3748cd0d2f04168e9f","quote":"collectieve overeenkomst verplicht orn, naar"},{"id":"e4","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-eb5fee3748cd0d2f04168e9f","quote":"analogie met de verplichte hernieuwing van"},{"id":"e5","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-eb5fee3748cd0d2f04168e9f","quote":"VCA-diploma's, een opfrissing van de"},{"id":"e6","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-eb5fee3748cd0d2f04168e9f","quote":"(basis)veiligheidsopleiding te volgen."},{"id":"e7","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5493d6dd668d969204b44ab9","quote":"(basis)veiligheidsopleiding moet elke 10 jaar"},{"id":"e8","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5493d6dd668d969204b44ab9","quote":"plaatsvinden. De eerste maal 10 jaar nadat de"},{"id":"e9","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5493d6dd668d969204b44ab9","quote":"veiligheid is gevolgd. Deze termijn van 10 jaar"},{"id":"e10","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5493d6dd668d969204b44ab9","quote":"gaat in op de datum die vermeld staat op het"},{"id":"e11","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5493d6dd668d969204b44ab9","quote":"attest dat is afgegeven bij het volgen van de"},{"id":"e12","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"de (basis)veiligheidsopleiding geldt ook voor de"},{"id":"e13","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"overeenkomst die overeenkomstig artikel 6"},{"id":"e14","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"paragraaf die vcor 1 april 2026 in de sector zijn"},{"id":"e15","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"van de (basis) veiligheidsopleiding uiterlijk op 31"},{"id":"e16","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"december 2035 plaatsvinden. Vervolgens"},{"id":"e17","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"paragraaf die na 31 maart 2026 in de sector"},{"id":"e18","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"uiterlijk 10 jaar na hun intrede in de sector."},{"id":"e19","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0a46e497f255a8a6d76c7e5d","quote":"Vervolgens moeten zij elke 10 jaar een nieuwe"},{"id":"e20","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0a46e497f255a8a6d76c7e5d","quote":"verplichte opfrissing van de (basis)"},{"id":"e21","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5de3a6555acf30cc909a9f7a","quote":"geïntegreerd in deze verplichte bijscholings- of"},{"id":"e22","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5de3a6555acf30cc909a9f7a","quote":"Artlkel 5. Deze overeenkomst wordt gesloten"},{"id":"e23","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5de3a6555acf30cc909a9f7a","quote":"1 april 2026. Zij is onderworpen aan dezelfde"},{"id":"e24","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"§ 4. Het behalen van een nieuw VCA-diploma"},{"id":"e25","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"geldt eveneens als alternatief voor de verplichte"},{"id":"e26","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-08c5b326d37ea8a81584a5f9","quote":"het Bouwbedrijf ressorteren en op de arbeiders die"},{"id":"e27","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-0ab7eb48116467c2e3840ec6","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen."},{"id":"e28","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-09950557de83032859c83924","quote":"Publicatie van 28 september 2026"},{"id":"e29","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-c5490138f5b76d2b59951341","quote":"Zij treedt in werking op 1 april 2026."},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Manual workers (arbeiders) employed by PC 124 employers: art. 1 of the basic safety training CAO of 12 May 2022, which this CAO amends, limits it to those employers and the manual workers they employ.","evidenceIds":["e2","e3","e26"]},"action":{"text":"Must follow a refresher of the (basic) safety training, by analogy with the mandatory renewal of VCA diplomas.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Workers who followed the basic safety training: first refresher 10 years after that training, counted from the date on the attestation issued for it (chapter 2 of the 2022 CAO), then every 10 years.","evidenceIds":["e7","e8","e9","e10","e11"]},{"text":"The refresher also applies to workers who meet the basic safety training obligation through art. 6 of the 2022 CAO (exemptions such as VCA or experience).","evidenceIds":["e12","e13"]},{"text":"For those art. 6 workers who entered the sector before 1 April 2026: first refresher by 31 December 2035 at the latest; for those entering after 31 March 2026: within 10 years of entering the sector; then every 10 years.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20"]},{"text":"Posted workers: the Constructiv management committee of art. 23 of its statutes is tasked with analysing how they can be integrated into the refresher (art. 11/3); this is not an exception, and their coverage is not settled.","evidenceIds":["e21"]}],"exceptions":[{"text":"Obtaining a new VCA diploma is also a valid alternative to the mandatory refresher (art. 11/1 § 4). The refresher's minimum content and duration (at least 8 hours, art. 11/2) are recorded in lk-56637bd9-12f9-4482-8997-b5c8009cb75e.","evidenceIds":["e24","e25"]}],"timing":[{"text":"Amending CAO concluded for an indefinite period, in force from 1 April 2026.","evidenceIds":["e22","e23"]},{"text":"Obligation applies from 1 April 2026.","evidenceIds":["e2"]},{"text":"General binding force: the agreement (199090/CO/124) was made generally binding by the royal decree of 3 September 2026 (Belgian Official Gazette of 28 September 2026), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 April 2026, less than a year before 28 September 2026, so it is generally binding from 1 April 2026.","evidenceIds":["e27","e28","e29","e30"]}],"quantities":[{"text":"Every 10 years; transitional deadline 31 December 2035.","evidenceIds":["e7","e15","e16"]}],"limitations":["Research package rq-aa37315d9354a7e3b19d752c876ba375 (p-38c8db9108822a7fc4463fa5, p-eb5fee3748cd0d2f04168e9f, p-5493d6dd668d969204b44ab9, p-9e1d23ab0625e152f92765f6, p-0a46e497f255a8a6d76c7e5d).","The CAO does not state who bears the cost or whether refresher time is paid working time in the passages read. The Constructiv management committee is to analyse how posted workers can be integrated (art. 11/3, context); posted workers are not clearly covered yet.","The statutory basic safety training also has a repetition duty: under the royal decree of 25 January 2001, art. 50bis § 3, second paragraph (inserted by the royal decree of 7 April 2023), the training is repeated at regular intervals unless the employer can show that the workers' knowledge stays current (lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9). The 10-year refresher here is the sectoral CAO duty. For Flie, the attestation date and sector-entry date per worker would drive a refresher deadline.","Not settled by the text: for workers who followed the basic safety training itself and whose attestation is more than 10 years old on 1 April 2026, § 2 gives no transitional deadline (the 31 December 2035 deadline of § 3 covers only the art. 6 workers). Not triggered: a worker who obtains a new VCA diploma meets the refresher through § 4; a white-collar employee is outside the CAO.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The amending CAO of 19 March 2026 (199090/CO/124) was declared generally binding by royal decree of 3 September 2026 (archived as pc124-safety-cao-binding-2026-09-03, Official Gazette 28 September 2026), whose annex reproduces the agreement. The amended CAO of 12 May 2022 was declared generally binding by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17, Official Gazette 24 April 2023); it entered into force on 1 April 2022, more than a year earlier, so under art. 32 of the Act of 5 December 1968 it is generally binding from 24 April 2022. Evidence quotes come from the deposited copy, not from the Gazette text; the start of the general binding force is in the timing claims.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","The exception for a new VCA diploma rests on art. 11/1 § 4. The posted-workers point of art. 11/3 is an open point, not an exception (see conditions)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e2","e23","e29"],"note":"Art. 11/1 applies from 1 April 2026 under the agreement of 19 March 2026. The binding royal decree was published on 28 September 2026; its effect back to 1 April 2026 rests on art. 32 of the Act of 5 December 1968."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0690b856-e4bd-4894-867a-9ff050e5a16c

- inputSha256: `defd94ab95b0f55ac95a3b875f10ef3d2c47f8bbc9c3e67dae0d8cbc09692fda`
- dependencyDigests: `{"lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771": "35289d6b499180b58496bcfa9950a829e18b8bf21389a1a0acb3ed20958e4a0e", "lk-8635ea07-6f3a-409a-822e-9314a02154ac": "04a91c2a8ccc40b77e0466cadc5a520f87fe14fe0ad1b76d9e0d31cba503fee2"}`
- passages: pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (cited), rva-infoblad-e21-construction-economic/p-32cbec45529fd8e9af412372 (context), rva-infoblad-e21-construction-economic/p-1975136a24302829b5c280c6 (cited), rva-infoblad-e21-construction-economic/p-fe98225187c2166cd187ef44 (cited), rva-infoblad-e21-construction-economic/p-c951b3ea754e0deebe715131 (context), rva-infoblad-e21-construction-economic/p-42619382434cd9ab831386a3 (cited), rva-infoblad-e21-construction-economic/p-e2beb41e3c7d6a06c1d4bfdd (context), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (cited), pc124-economic-unemployment-royal-decree-2010/p-3d3e89c08df0e2067bb0d40b (cited), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (cited), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (context), pc124-economic-unemployment-royal-decree-2010/p-68f45fba816c17bac0bfe17e (cited), pc124-economic-unemployment-royal-decree-2010/p-4acfbb25dc46a4c863219571 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0690b856-e4bd-4894-867a-9ff050e5a16c","kind":"obligation","title":"PC 124 economic temporary unemployment at the end of a notified regime: no formality when work resumes normally (RVA E21 guidance); a following regime needs its own notice and, after the four-week or three-month maximum, a full work week of full work first (royal decree of 30 July 2010 arts. 2 to 4; Act of 3 July 1978 art. 51 § 3)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comit"},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-1975136a24302829b5c280c6","quote":"Als het werk normaal kan worden hervat, hoeft u niets te doen."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-fe98225187c2166cd187ef44","quote":"U moet eerst gedurende een volledige werkweek de volledige arbeidsregeling terug invoeren vooraleer u een nieuwe regeling (dezelfde of een andere) kunt invoeren."},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-42619382434cd9ab831386a3","quote":"Indien u een nieuwe tijdige mededeling verstuurt, kunt u een nieuwe regeling (ongeacht welke) invoeren."},{"id":"e5","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-f433197792a43328bd0072b8","quote":"Wanneer de volledige schorsing van de uitvoering van de arbeidsovereenkomst de voorziene duur van vier weken heeft bereikt, moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren alvorens een nieuwe termijn van volledige schorsing kan ingaan."},{"id":"e6","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren, alvorens een nieuwe regeling van gedeeltelijke arbeid kan ingaan."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een volledige schorsing of een nieuwe regeling van gedeeltelijke arbeid kan ingaan."},{"id":"e8","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"geldt geen maximumduur. De werkgever bepaalt in dat geval vrij de duur van de regeling van gedeeltelijke arbeid bij de voorafgaande kennisgeving."},{"id":"e9","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"Bij ontstentenis hiervan, is de duur van de regeling van gedeeltelijke arbeid maximum vier weken."},{"id":"e10","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"Bij gebrek aan werk wegens economische oorzaken, mag de uitvoering van de arbeidsovereenkomst voor werklieden volledig worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd, mits er kennisgeving wordt gedaan"},{"id":"e11","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-42619382434cd9ab831386a3","quote":"Voorbeeld: u hebt een kleine schorsing aangekondigd voor 12 maanden. Na afloop daarvan kunt u aansluitend een nieuwe regeling van kleine schorsing aanvragen voor 12 maanden."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>"},{"id":"e13","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-68f45fba816c17bac0bfe17e","quote":"Dit besluit treedt in werking op 3 september 2010."}],"actor":{"text":"Employer in the construction joint committee (PC 124; royal decree of 30 July 2010, art. 1) whose notified economic-unemployment regime for manual workers has come to its end.","evidenceIds":["e1","e2"]},"action":{"text":"Guidance only (E21): if work can resume normally, nothing has to be done; no binding provision read requires a formality at the normal end of a notified regime. If lack of work continues, a following regime is a new regime that may start only on a new notice (art. 2 of the royal decree), with the communication to the RVA.","evidenceIds":["e2","e10","e4"]},"conditions":[{"text":"After a full suspension has reached four weeks, full work must be reinstated for a full work week before a new period of full suspension can start (art. 3, second paragraph). The decree names only a new full suspension; E21 applies the work week before any new regime ('dezelfde of een andere'), which for a following partial-work regime is the leaflet's reading.","evidenceIds":["e5","e3"]},{"text":"After a partial-work regime of fewer than three working days a week or less than one work week in two has reached three months (four weeks where the working week has fewer than two working days), full work must be reinstated for a full work week before a new partial-work regime (art. 4, second and third paragraphs) or a full suspension (art. 51 § 3, first paragraph, of the Act, which covers partial work under §§ 1 and 2) can start.","evidenceIds":["e6","e9","e7"]},{"text":"A partial-work regime of at least three working days a week or one work week in two has no maximum duration (art. 4, fourth paragraph), so no work week is required after it; E21: a new regime of any kind can follow directly with a new timely communication (example: a new twelve-month small suspension after a twelve-month one). The twelve-month end date is RVA practice, not in the decree.","evidenceIds":["e8","e4","e11"]}],"limitations":["Guidance source: RVA/ONEM employer leaflet E21 on economic temporary unemployment in construction (rva-infoblad-e21-construction-economic, INSTRUCTION, update of 18 March 2025). It describes RVA practice, is cited only for the points marked as guidance and is not law; later versions of the leaflet were not checked.","Binding texts read: arts. 1 to 4 of the royal decree of 30 July 2010 (in force 3 September 2010) and art. 51 §§ 2, 3 and 3bis of the Act of 3 July 1978 (Justel consolidated text updated to 15 June 2026). Which absences count as reinstating full work during the work week is defined by the royal decree of 3 May 1999 (lk-70f10500-b052-48d8-abb9-aaa47da89cef, scope for a § 1 full suspension unknown). Continuing a regime below its maximum is recorded in lk-641b22c9-7d03-4991-a69d-6d2168c6e1d7; ending one early in lk-7fd207e3-a390-4eb1-ae76-70f527cf98db.","LR5 improvement 2026-12-16: created by splitting lk-490a6f73-3365-4d57-982e-7c2f09d66f73 after two blind Opus initial reviews (run-lr5-opus-w14-955a-a and -b, 16 December 2026); it states the end of a regime and the conditions for a following one, with the mandatory work week taken from the binding text and linked to the records that hold it (lk-8635ea07-6f3a-409a-822e-9314a02154ac, lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771); the leaflet passage on regimes without a maximum, earlier noted as unread, is now read and cited.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-490a6f73-3365-4d57-982e-7c2f09d66f73","evidenceIds":["e2","e3"],"note":"Atomic successor: end of a regime and a following regime (the original's evidence e1 and e2), rebuilt on the binding text."},{"type":"DEPENDS_ON","target":"lk-8635ea07-6f3a-409a-822e-9314a02154ac","evidenceIds":["e5"],"note":"Four-week maximum of a PC 124 full suspension and the work week after it (royal decree of 30 July 2010, art. 3)."},{"type":"DEPENDS_ON","target":"lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771","evidenceIds":["e6","e8"],"note":"PC 124 partial-work durations and the work week after the maximum (royal decree of 30 July 2010, art. 4)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-10-01","evidenceIds":["e12","e13"],"note":"Latest start among the parts stated here: the electronic notice to the RVA in art. 51 § 2 of the Employment Contracts Act of 3 July 1978 (Act of 4 July 2011, art. 7) applies from 1 October 2011. The PC 124 royal decree of 30 July 2010 itself applies from 3 September 2010 (art. 6), so an earlier wording applied before this date. Where the record also quotes the RVA leaflet, that is guidance without a start date of its own (update of 18 March 2025)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771

- inputSha256: `35289d6b499180b58496bcfa9950a829e18b8bf21389a1a0acb3ed20958e4a0e`
- dependencyDigests: `{}`
- passages: pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (context), pc124-economic-unemployment-royal-decree-2010/p-3d3e89c08df0e2067bb0d40b (cited), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (context), pc124-economic-unemployment-royal-decree-2010/p-68f45fba816c17bac0bfe17e (cited), pc124-economic-unemployment-royal-decree-2010/p-4acfbb25dc46a4c863219571 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771","kind":"threshold","title":"PC 124 economic temporary unemployment: partial-work regime durations","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"Art. 4. Een regeling van gedeeltelijke arbeid mag worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan"},{"id":"e2","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren, alvorens een nieuwe regeling van gedeeltelijke arbeid kan ingaan."},{"id":"e3","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"Bij ontstentenis hiervan, is de duur van de regeling van gedeeltelijke arbeid maximum vier weken."},{"id":"e4","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"De werkgever bepaalt in dat geval vrij de duur van de regeling van gedeeltelijke arbeid bij de voorafgaande kennisgeving."},{"id":"e5","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-68f45fba816c17bac0bfe17e","quote":"Dit besluit treedt in werking op 3 september 2010."}],"actor":{"text":"PC 124 employer introducing a partial-work regime for economic reasons.","evidenceIds":["e1"]},"action":{"text":"Must respect the maximum durations that depend on how many working days the regime keeps.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Regime with fewer than three working days per week or less than one working week per two weeks: maximum three months, then one full working week before a new regime.","evidenceIds":["e1","e2"]},{"text":"Where the regime has less than one working week per two weeks, the working week must contain at least two working days; otherwise the maximum is four weeks.","evidenceIds":["e3"]},{"text":"Regime with at least three working days per week or one working week per two weeks: no maximum duration; the employer sets the duration in the prior notification.","evidenceIds":["e4"]}],"quantities":[{"text":"Three months; four weeks; at least two working days; three working days per week.","evidenceIds":["e1","e3"]}],"limitations":["Archived Justel text of the royal decree of 30 July 2010 (published 12 August 2010, in force 3 September 2010 per the archive). Later amendments, the current consolidated version and the interaction with Art. 51 of the Employment Contracts Act of 3 July 1978 and with ONEM/RVA formalities (electronic notification to the unemployment office) were not verified.","Encoding defects ('één') in the archived text truncate some quotations; read the full Art. 4 in the original.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-09-03","evidenceIds":["e5"],"note":"Start of the royal decree of 30 July 2010 on economic unemployment in PC 124 (art. 6). The archived text shows no amendment marker on the quoted articles. An earlier decree may have contained the same rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-641b22c9-7d03-4991-a69d-6d2168c6e1d7

- inputSha256: `f1b7973f2b8b7e6e786b4fb28dd3062391d7249eebac84de80e4e12c777e6e07`
- dependencyDigests: `{}`
- passages: pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (cited), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (cited), pc124-economic-unemployment-royal-decree-2010/p-3d3e89c08df0e2067bb0d40b (cited), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (cited), pc124-economic-unemployment-royal-decree-2010/p-68f45fba816c17bac0bfe17e (cited), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (cited), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (cited), pc124-economic-unemployment-royal-decree-2010/p-4acfbb25dc46a4c863219571 (context), rva-infoblad-e21-construction-economic/p-fe98225187c2166cd187ef44 (context), rva-infoblad-e21-construction-economic/p-c951b3ea754e0deebe715131 (cited), rva-infoblad-e21-construction-economic/p-42619382434cd9ab831386a3 (context), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-641b22c9-7d03-4991-a69d-6d2168c6e1d7","kind":"obligation","title":"PC 124 economic temporary unemployment: continuing a regime beyond its notified end date, within the maximum duration, needs a new notice to the workers and a same-day communication to the RVA (royal decree of 30 July 2010 arts. 2 and 5; Act of 3 July 1978 art. 51 §§ 1, 5 and 6; RVA E21 practice marked as guidance)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comit"},{"id":"e2","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"Bij gebrek aan werk wegens economische oorzaken, mag de uitvoering van de arbeidsovereenkomst voor werklieden volledig worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd, mits er kennisgeving wordt gedaan"},{"id":"e3","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-7a3402840c7199f4b1e01110","quote":"de datum waarop deze schorsing of deze regeling van gedeeltelijke arbeid een einde zal nemen, alsook de data waarop de werklieden werkloos zullen zijn."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aangeduid."},{"id":"e7","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-f433197792a43328bd0072b8","quote":"De duur van de volledige schorsing van de uitvoering van de arbeidsovereenkomst voor werklieden bij gebrek aan werk wegens economische oorzaken mag vier weken niet overschrijden."},{"id":"e8","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"Een regeling van gedeeltelijke arbeid mag worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan"},{"id":"e9","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-3d3e89c08df0e2067bb0d40b","quote":"Bij ontstentenis hiervan, is de duur van de regeling van gedeeltelijke arbeid maximum vier weken."},{"id":"e10","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"In geval van volledige schorsing van de uitvoering van de arbeidsovereenkomst, moet de kennisgeving ten laatste vier werkdagen op voorhand gebeuren, opdat de schorsing de vijfde dag kan beginnen lopen."},{"id":"e11","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"In geval van invoering van een regeling van gedeeltelijke arbeid moet de kennisgeving ten minste zeven dagen vooraf gebeuren, de dag van de aanplakking niet inbegrepen."},{"id":"e12","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-68f45fba816c17bac0bfe17e","quote":"Dit besluit treedt in werking op 3 september 2010."},{"id":"e13","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-c951b3ea754e0deebe715131","quote":"Een verlenging is mogelijk tot de toegelaten maximumduur."},{"id":"e14","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-c951b3ea754e0deebe715131","quote":"Aangezien het gaat om werkloosheid die nog niet aangekondigd was, moet u daarvoor een nieuwe tijdige mededeling versturen."},{"id":"e15","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-c951b3ea754e0deebe715131","quote":"Voorbeeld: u deelt een volledige schorsing mee van 2 weken. U kunt nog een volledige schorsing voor twee weken aanvragen, de vijfde week is een verplichte werkweek."},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>"}],"actor":{"text":"Employer in the construction joint committee (PC 124; royal decree of 30 July 2010, art. 1, in force 3 September 2010) whose notified full suspension or partial-work regime for manual workers reaches its notified end date while the lack of work for economic reasons continues and the maximum duration has not been reached.","evidenceIds":["e1","e12","e13"]},"action":{"text":"To keep the workers unemployed after the notified end date, must give a new notice to the workers under art. 2 of the royal decree (a suspension is allowed only on notice, and the notice states its start and end dates and the unemployment days, art. 5) and communicate it electronically to the RVA on the same day (art. 51 § 1, third paragraph); an increase of the originally planned unemployment days likewise requires compliance with § 1 again (art. 51 § 5). E21: an extension up to the maximum is possible with a new timely communication because the unemployment was not yet announced.","evidenceIds":["e2","e3","e4","e5","e13","e14"]},"conditions":[{"text":"The notified regime and its continuation together stay within the PC 124 maxima: full suspension at most four weeks (art. 3); partial work of fewer than three working days a week or less than one work week in two at most three months (art. 4, first paragraph), or four weeks where the working week has fewer than two working days (art. 4, third paragraph). The duration counts as stated in the employer's notices (art. 51 § 6, first paragraph).","evidenceIds":["e7","e8","e9","e6"]},{"text":"Guidance example (E21): after a notified two-week full suspension, a further two weeks of full suspension can be requested; the fifth week is then a mandatory work week.","evidenceIds":["e15"]}],"timing":[{"text":"PC 124 notice periods (art. 2): full suspension at the latest four working days in advance so that it can start on the fifth day; partial work at least seven days in advance, the day of posting not included; the RVA communication on the day of the notice.","evidenceIds":["e10","e11","e4"]}],"limitations":["Guidance source: RVA/ONEM employer leaflet E21 on economic temporary unemployment in construction (rva-infoblad-e21-construction-economic, INSTRUCTION, update of 18 March 2025). It describes RVA practice, is cited only for the points marked as guidance and is not law; later versions of the leaflet were not checked.","Binding texts read: art. 51 §§ 1, 5 and 6 of the Act of 3 July 1978 (Justel consolidated text updated to 15 June 2026) and arts. 1 to 6 of the royal decree of 30 July 2010. The Act does not use the word 'extension'; that days after the notified end date need a new notice follows from arts. 2 and 5 of the decree and art. 51 § 5, and E21 says so expressly. The wage due beyond a notified end date is recorded in lk-82f0edcc-1a02-44c3-b45d-36398fe86dc3; the mandatory work week in lk-8635ea07-6f3a-409a-822e-9314a02154ac and lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771.","LR5 improvement 2026-12-16: created by splitting lk-490a6f73-3365-4d57-982e-7c2f09d66f73 after two blind Opus initial reviews (run-lr5-opus-w14-955a-a and -b, 16 December 2026); it states only the continuation of a regime that has not reached its maximum, on the binding text.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-490a6f73-3365-4d57-982e-7c2f09d66f73","evidenceIds":["e13","e14"],"note":"Atomic successor: continuing a regime below its maximum (the original's evidence e3 and e4), rebuilt on the binding text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-10-01","evidenceIds":["e16","e12"],"note":"Latest start among the parts stated here: the electronic notice to the RVA in art. 51 § 2 of the Employment Contracts Act of 3 July 1978 (Act of 4 July 2011, art. 7) applies from 1 October 2011. The PC 124 royal decree of 30 July 2010 itself applies from 3 September 2010 (art. 6), so an earlier wording applied before this date. Where the record also quotes the RVA leaflet, that is guidance without a start date of its own (update of 18 March 2025)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-742b6ea0-c85c-451b-a551-3b5b56f56587

- inputSha256: `370fc74398c5e674565beafb0d52d8b68209e9fa7ef61e68a3f125e5a9dab632`
- dependencyDigests: `{}`
- passages: pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (context), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (cited), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (context), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (context), pc124-economic-unemployment-royal-decree-2010/p-68f45fba816c17bac0bfe17e (cited), pc124-economic-unemployment-royal-decree-2010/p-4acfbb25dc46a4c863219571 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-742b6ea0-c85c-451b-a551-3b5b56f56587","kind":"deadline","title":"PC 124 economic temporary unemployment: notice periods","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"In geval van volledige schorsing van de uitvoering van de arbeidsovereenkomst, moet de kennisgeving ten laatste vier werkdagen op voorhand gebeuren, opdat de schorsing de vijfde dag kan beginnen lopen."},{"id":"e2","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"In geval van invoering van een regeling van gedeeltelijke arbeid moet de kennisgeving ten minste zeven dagen vooraf gebeuren, de dag van de aanplakking niet inbegrepen."},{"id":"e3","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-68f45fba816c17bac0bfe17e","quote":"Dit besluit treedt in werking op 3 september 2010."}],"actor":{"text":"PC 124 employer notifying economic temporary unemployment of blue-collar workers.","evidenceIds":["e1","e2"]},"action":{"text":"Must give the notification in advance within the stated periods.","evidenceIds":["e1","e2"]},"timing":[{"text":"Full suspension: notification at the latest four working days in advance, so that the suspension can start on the fifth day.","evidenceIds":["e1"]},{"text":"Partial-work regime: notification at least seven days in advance, not counting the day of posting.","evidenceIds":["e2"]}],"limitations":["Archived Justel text of the royal decree of 30 July 2010 (published 12 August 2010, in force 3 September 2010 per the archive). Later amendments, the current consolidated version and the interaction with Art. 51 of the Employment Contracts Act of 3 July 1978 and with ONEM/RVA formalities (electronic notification to the unemployment office) were not verified.","Definition of 'werkdagen' and counting conventions were not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-09-03","evidenceIds":["e3"],"note":"Start of the royal decree of 30 July 2010 on economic unemployment in PC 124 (art. 6). The archived text shows no amendment marker on the quoted articles. An earlier decree may have contained the same rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8635ea07-6f3a-409a-822e-9314a02154ac

- inputSha256: `04a91c2a8ccc40b77e0466cadc5a520f87fe14fe0ad1b76d9e0d31cba503fee2`
- dependencyDigests: `{}`
- passages: pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (context), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (cited), pc124-economic-unemployment-royal-decree-2010/p-3d3e89c08df0e2067bb0d40b (context), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (context), pc124-economic-unemployment-royal-decree-2010/p-68f45fba816c17bac0bfe17e (cited), pc124-economic-unemployment-royal-decree-2010/p-4acfbb25dc46a4c863219571 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8635ea07-6f3a-409a-822e-9314a02154ac","kind":"threshold","title":"PC 124 economic temporary unemployment: four-week maximum full suspension","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-f433197792a43328bd0072b8","quote":"De duur van de volledige schorsing van de uitvoering van de arbeidsovereenkomst voor werklieden bij gebrek aan werk wegens economische oorzaken mag vier weken niet overschrijden."},{"id":"e2","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-f433197792a43328bd0072b8","quote":"moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren alvorens een nieuwe termijn van volledige schorsing kan ingaan."},{"id":"e3","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-68f45fba816c17bac0bfe17e","quote":"Dit besluit treedt in werking op 3 september 2010."}],"actor":{"text":"PC 124 employer applying full suspension for economic reasons.","evidenceIds":["e1"]},"action":{"text":"Must not exceed four weeks of full suspension and must reinstate full work for a complete working week before a new period of full suspension.","evidenceIds":["e1","e2"]},"quantities":[{"text":"Maximum four weeks; one full working week of full work in between.","evidenceIds":["e1","e2"]}],"limitations":["Archived Justel text of the royal decree of 30 July 2010 (published 12 August 2010, in force 3 September 2010 per the archive). Later amendments, the current consolidated version and the interaction with Art. 51 of the Employment Contracts Act of 3 July 1978 and with ONEM/RVA formalities (electronic notification to the unemployment office) were not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-09-03","evidenceIds":["e3"],"note":"Start of the royal decree of 30 July 2010 on economic unemployment in PC 124 (art. 6). The archived text shows no amendment marker on the quoted articles. An earlier decree may have contained the same rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a6280b58-3113-428d-9920-2a4757b43f3b

- inputSha256: `fc3ca95fcbdbcbeffa83573d013422463a137b64650cf844bc716bad3a8eca95`
- dependencyDigests: `{}`
- passages: pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (context), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (cited), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (context), pc124-economic-unemployment-royal-decree-2010/p-3d3e89c08df0e2067bb0d40b (context), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (cited), pc124-economic-unemployment-royal-decree-2010/p-68f45fba816c17bac0bfe17e (cited), pc124-economic-unemployment-royal-decree-2010/p-4acfbb25dc46a4c863219571 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6280b58-3113-428d-9920-2a4757b43f3b","kind":"obligation","title":"PC 124 economic temporary unemployment: notification by posting or written notice","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"Bij gebrek aan werk wegens economische oorzaken, mag de uitvoering van de arbeidsovereenkomst voor werklieden volledig worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd, mits er kennisgeving wordt gedaan"},{"id":"e2","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"hetzij door aanplakking van een bericht, wanneer alle werklieden van de onderneming of van een bouwplaats collectief werkloos worden gesteld"},{"id":"e3","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"hetzij door overhandiging aan de werkman van een geschrift, wanneer slechts een gedeelte van de werklieden van de onderneming of van een bepaalde bouwplaats werkloos worden gesteld."},{"id":"e4","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"Het geschrift wordt per post verstuurd aan de werkman, die wegens gerechtvaardigde afwezigheid geen kennis kon nemen van het bericht, of het geschrift niet in ontvangst kon nemen."},{"id":"e5","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-7a3402840c7199f4b1e01110","quote":"vermeldt de in artikel 2 bedoelde kennisgeving de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, de datum waarop deze schorsing of deze regeling van gedeeltelijke arbeid een einde zal nemen, alsook de data waarop de werklieden werkloos zullen zijn."},{"id":"e6","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-68f45fba816c17bac0bfe17e","quote":"Dit besluit treedt in werking op 3 september 2010."}],"actor":{"text":"Employers of PC 124 undertakings suspending blue-collar workers' contracts for lack of work for economic reasons.","evidenceIds":["e1"]},"action":{"text":"May fully suspend the contract or introduce a partial-work regime only after notification to the workers concerned.","evidenceIds":["e1"]},"conditions":[{"text":"Posting a notice when all workers of the undertaking or of a building site are collectively made unemployed.","evidenceIds":["e2"]},{"text":"Handing a written notice to the worker when only part of the workers of the undertaking or of a given site are made unemployed.","evidenceIds":["e3"]},{"text":"The written notice is sent by post to a worker who, due to justified absence, could not see the notice or receive the document.","evidenceIds":["e4"]},{"text":"The notification states the start date, the end date and the dates on which the workers will be unemployed.","evidenceIds":["e5"]}],"limitations":["Archived Justel text of the royal decree of 30 July 2010 (published 12 August 2010, in force 3 September 2010 per the archive). Later amendments, the current consolidated version and the interaction with Art. 51 of the Employment Contracts Act of 3 July 1978 and with ONEM/RVA formalities (electronic notification to the unemployment office) were not verified.","Art. 5 (content of the notification) is outside the assigned passages but cited for context.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-09-03","evidenceIds":["e6"],"note":"Start of the royal decree of 30 July 2010 on economic unemployment in PC 124 (art. 6). The archived text shows no amendment marker on the quoted articles. An earlier decree may have contained the same rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1e8885a9-388a-47ef-940a-b6c3cc909f87

- inputSha256: `058d0aab1e217f62769bbce6d4853bf98289aaf0ccaa4b398d0d37ca2030113e`
- dependencyDigests: `{}`
- passages: plant-protection-sustainable-use-royal-decree-2013-03-19/p-ab38cf7e3fffe736e0c32668 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-e5925d8675fa9c3bf01c4863 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-0ecb8a2972fcdad0799fd35c (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-e6ef52f608b3e8f731040cd1 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-2385c5aab363991831f34174 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-86d12103bc62f336a7f13c58 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-138507b0152a03c63b2b6479 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-63d3d9deb5bcfcc82236f4f1 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-33796a5c7216dbf0f80d8240 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-b600c202122cca67e32fc22a (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-c7e818cb971c65570caa385e (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-f49c1344034bc5e67204fb94 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-29e2627cbdd6553b8d565e67 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-c5c90a63552db5ca5d966da3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e8885a9-388a-47ef-940a-b6c3cc909f87","kind":"obligation","title":"Royal decree of 19 March 2013 on the sustainable use of plant protection products, arts. 2, 3, 20 and 22 (Justel text updated to 1 July 2025): products for professional use (plant protection products authorised for professional use, and adjuvants) are used only by professional users — anyone using products in their professional activity, in agriculture or any other sector, including operators, technicians, employers and the self-employed — and a professional user holds a phytolicence 'Assistant professional use' (P1), 'Professional use' (P2) or 'Distribution/Advice' (P3), or 'Specific professional use' for products whose authorisation reserves use to it; young workers and trainees may derogate from the rule that only professional users use the products","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e5925d8675fa9c3bf01c4863","quote":"producten voor professioneel gebruik : gewasbeschermingsmiddelen erkend voor professioneel gebruik en toevoegingsstoffen;"},{"id":"e2","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e5925d8675fa9c3bf01c4863","quote":"professionele gebruiker : elke persoon die, in de landbouwsector of in een andere sector, producten gebruikt in het kader van zijn beroepsactiviteiten, met inbegrip van bedieners van toepassingsapparatuur, technici, werkgevers en zelfstandigen;"},{"id":"e3","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e5925d8675fa9c3bf01c4863","quote":"fytolicentie : certificaat voor professioneel gebruik, distributie of voorlichting van producten;"},{"id":"e4","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-2385c5aab363991831f34174","quote":"Producten voor professioneel gebruik worden uitsluitend gebruikt door professionele gebruikers."},{"id":"e5","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-2385c5aab363991831f34174","quote":"wordt een afwijking van paragraaf 1 toegestaan aan jongeren op het werk, zoals gedefinieerd in het voornoemde besluit van 3 mei 1999, en stagiairs, zoals gedefinieerd in het voornoemde besluit van 21 september 2004."},{"id":"e6","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-2385c5aab363991831f34174","quote":"Professionele gebruikers beschikken, voor wat betreft producten voor professioneel gebruik, over een fytolicentie \" Assistent professioneel gebruik \", \" Professioneel gebruik \" of \" Distributie/Voorlichting \"."},{"id":"e7","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-138507b0152a03c63b2b6479","quote":"beschikken professionele gebruikers van producten voor professioneel gebruik waarvan op de [1 erkennings-, toelatings- of vergunningsakte]1 wordt vermeld dat gebruik uitsluitend is voorbehouden voor houders van een fytolicentie \" Specifiek professioneel gebruik \", over een fytolicentie \" Specifiek professioneel gebruik \"."},{"id":"e8","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-b600c202122cca67e32fc22a","quote":"Dit besluit is van toepassing onverminderd de bepalingen van het algemeen reglement voor de arbeidsbescherming en de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en haar uitvoeringsbesluiten."},{"id":"e9","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-29e2627cbdd6553b8d565e67","quote":"De artikelen 12 tot en met 30, de artikelen 40 tot en met 44, en de artikelen 46 en 47 treden in werking op 25 november 2015."},{"id":"e10","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-138507b0152a03c63b2b6479","quote":"(1)<KB 2019-02-27/20, art. 16, 002; Inwerkingtreding : 15-04-2019>"}],"actor":{"text":"A professional user of products for professional use: any person, in agriculture or another sector, who uses products in the course of professional activities, including operators of application equipment, technicians, employers and the self-employed (art. 2).","evidenceIds":["e2","e1"]},"action":{"text":"Holds a phytolicence 'Assistent professioneel gebruik', 'Professioneel gebruik' or 'Distributie/Voorlichting' for products for professional use (art. 20 § 3); products for professional use are used only by professional users (art. 20 § 1).","evidenceIds":["e6","e3","e4"]},"conditions":[{"text":"For products whose authorisation reserves use to holders of a 'Specifiek professioneel gebruik' licence, the professional user holds that licence instead (art. 22, derogating from art. 20 § 3).","evidenceIds":["e7"]},{"text":"The decree applies without prejudice to the general regulation on labour protection and the Well-being at Work Act of 4 August 1996 and its implementing decrees (art. 3).","evidenceIds":["e8"]}],"exceptions":[{"text":"Young workers and trainees, as defined in the royal decrees of 3 May 1999 and 21 September 2004, may derogate from § 1 (use only by professional users), without prejudice to those decrees (art. 20 § 2). The derogation is from § 1 only: the text does not exempt them from § 3 (holding a licence), from art. 22 (products reserved to the 'Specifiek professioneel gebruik' licence) or from any restriction in a product's authorisation, and it is no blanket permission to use products.","evidenceIds":["e5"]}],"timing":[{"text":"Arts. 20 and 22 apply from 25 November 2015 (art. 57); the wording of art. 22 on the 'erkennings-, toelatings- of vergunningsakte' dates from the royal decree of 27 February 2019 (in force 15 April 2019).","evidenceIds":["e9"]}],"limitations":["Quoted from the Justel consolidation of the royal decree of 19 March 2013 on the sustainable use of plant protection products and adjuvants (source plant-protection-sustainable-use-royal-decree-2013-03-19, Dutch, text updated to 1 July 2025). Justel pages carry no version dates, so the check reports this proposition as UNDATED. The copy also holds 'TOEKOMSTIG RECHT' versions of art. 2 and art. 9/1 from the royal decree of 3 June 2025 (in force 1 January 2026: a definition of sprayers subject to inspection and a 75% drift-reduction minimum); they do not change the articles quoted here, and amendments after 1 July 2025 were not verified.","The phytolicence is a federal certificate issued and renewed by the FPS Public Health; the regions add their own rules (in Brussels the ordinance of 20 June 2013 and the decree of 31 March 2017; Flanders and Wallonia were not read). Plant protection products are defined by Regulation (EC) No 1107/2009, not read here; whether a given weedkiller or moss killer a field-service or construction company uses is a product for professional use is on its authorisation, not in this source.","The decree applies without prejudice to the general regulation on labour protection and the Well-being at Work Act (art. 3); duties of the employer under those rules (risk analysis, protective equipment) were not read for this proposition.","Not triggered: a worker who uses no product for professional use (for example only products authorised for non-professional use, or none at all) needs no licence under art. 20 § 3; whether a product is for professional use is on its authorisation, not in this source.","The abbreviations P1, P2, P3 and P2s are those of the Brussels ordinance of 20 June 2013 (art. 14) and the Brussels decree of 31 March 2017; the royal decree names the licences in words. Grant, renewal, change reporting and withdrawal are in the successors of lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d; storage, registers and calibration in the successors of lk-1496ae6b-3eb7-4a2f-98ef-ce9afb892b0b; the Brussels knowledge requirement in lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed.","For Flie: a company whose workers apply weedkillers or other plant protection products (for example on paving, verges or green areas next to a site) could record each worker's phytolicence type, number and expiry as a qualification held by the company; Flie never decides that a product or a job needs a licence.","LR5 improvement 2026-12-11: split from the compound record lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b, which two independent reviews found joined duties of different actors (the professional user's licence duty, the P2 or P3 holder's authority relationship with P1 holders, and the seller's sales restriction). This record states who must hold which licence to use products for professional use (arts. 2, 3, 20 and 22); the original keeps its text, evidence and history.","LR5 improvement 2026-12-15: after the independent final review, the art. 20 § 2 derogation is stated as limited to § 1 (no exemption from § 3, art. 22 or a product's authorisation), and the entry into force of arts. 20 and 22 on 25 November 2015 (art. 57) is added. Art. 20 § 2 still names the royal decrees of 3 May 1999 (young workers) and 21 September 2004 (trainees); the rules on young workers now appear in the Code on well-being at work, book X, title 3 (archived only as a ministry consolidation, fod-waso-codex-book-x-title-3-young-workers, not analysed here) and those on trainees in its title 4 (not archived). Which current provisions the reference points to, and whether they forbid young workers or trainees particular work with these products, was not verified and stays unknown. A 'Assistent professioneel gebruik' (P1) holder uses products only under the authority of a P2 or P3 holder (art. 21, lk-3eabb200-f6ba-477f-b7b7-c04d806b00a8); for products reserved to the 'Specifiek professioneel gebruik' licence, art. 41, 2°, of the same decree separately obliges employers to entrust their use only to holders of that licence (not analysed here).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b","evidenceIds":["e6"],"note":"Atomic successor for the professional user's licence duty, which the original stated as its action."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-15","evidenceIds":["e10"],"note":"Rests on the Justel amendment marker(s) of the royal decree of 27 February 2019 (art. 16, on art. 22), in force 15 April 2019, the latest change to the wording this record states. Under art. 57 of the royal decree of 19 March 2013 these articles first applied from 25 November 2015. An earlier wording may have applied before; its text is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1f0fa8a6-5424-40f0-92be-75198743443d

- inputSha256: `d2234cb59708e40555db322d58979614c32d85c4552fa051f01e4d1d5e0437fb`
- dependencyDigests: `{}`
- passages: plant-protection-sustainable-use-royal-decree-2013-03-19/p-63d3d9deb5bcfcc82236f4f1 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-112e958d123bfbf6fdbf20b0 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-1dac543f03a668e62a3d844b (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-f49c1344034bc5e67204fb94 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-29e2627cbdd6553b8d565e67 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-c5c90a63552db5ca5d966da3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1f0fa8a6-5424-40f0-92be-75198743443d","kind":"obligation","title":"Royal decree of 19 March 2013 on the sustainable use of plant protection products, art. 24 (Justel text updated to 1 July 2025): professional users keep registers for the products as provided by Regulation (EC) No 1107/2009, can give the identity and residence of the person for whose account a product was used, keep these registers and data in an orderly way for the period that Regulation sets and show them on request of the inspecting official; each use of a product reserved to the 'Specific professional use' licence is recorded by that licence holder in a separate register","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-112e958d123bfbf6fdbf20b0","quote":"Professionele gebruikers houden voor producten registers bij zoals voorzien door de verordening."},{"id":"e2","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-112e958d123bfbf6fdbf20b0","quote":"Professionele gebruikers zijn in staat de identiteit en de woonplaats op te geven van de persoon voor rekening van wie een product werd gebruikt."},{"id":"e3","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-112e958d123bfbf6fdbf20b0","quote":"Professionele gebruikers bewaren deze registers en gegevens zoals bedoeld in de paragrafen 1, 2 en 3, op ordentelijke wijze gedurende een termijn zoals bepaald in de verordening. Op vraag van de ambtenaar die belast is met de controle op de toepassing van de bepalingen van dit besluit worden deze gegevens voorgelegd."},{"id":"e4","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-112e958d123bfbf6fdbf20b0","quote":"wordt door de houder van de fytolicentie \" Specifiek professioneel gebruik \" bijgehouden in een afzonderlijk register, bevattend de gegevens vermeld in de paragrafen 1 en 2."},{"id":"e5","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-29e2627cbdd6553b8d565e67","quote":"De artikelen 12 tot en met 30, de artikelen 40 tot en met 44, en de artikelen 46 en 47 treden in werking op 25 november 2015."},{"id":"e6","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-112e958d123bfbf6fdbf20b0","quote":"(1)<KB 2019-02-27/20, art. 16, 002; Inwerkingtreding : 15-04-2019>"}],"actor":{"text":"Professional users of products (plant protection products and adjuvants) in their professional activity; for § 3, the holder of the 'Specifiek professioneel gebruik' licence.","evidenceIds":["e1","e4"]},"action":{"text":"Keep registers for the products as provided by the Regulation (§ 1); be able to give the identity and residence of the person for whose account a product was used (§ 2); keep the registers and data of §§ 1 to 3 in an orderly way for the period set by the Regulation and show them on request of the official responsible for enforcing the decree (§ 4).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Each use of a product for professional use whose authorisation reserves its use to holders of a 'Specifiek professioneel gebruik' licence is recorded by that licence holder in a separate register containing the data of §§ 1 and 2 (§ 3).","evidenceIds":["e4"]}],"timing":[{"text":"Retention: for the period set by the Regulation; the decree itself gives no number.","evidenceIds":["e3"]},{"text":"Art. 24 applies from 25 November 2015 (art. 57); the wording of § 3 on the 'erkennings-, toelatings- of vergunningsakte' dates from the royal decree of 27 February 2019 (in force 15 April 2019).","evidenceIds":["e5"]}],"limitations":["Quoted from the Justel consolidation of the royal decree of 19 March 2013 on the sustainable use of plant protection products and adjuvants (source plant-protection-sustainable-use-royal-decree-2013-03-19, Dutch, text updated to 1 July 2025). Justel pages carry no version dates, so the check reports this proposition as UNDATED. The copy also holds 'TOEKOMSTIG RECHT' versions of art. 2 and art. 9/1 from the royal decree of 3 June 2025 (in force 1 January 2026: a definition of sprayers subject to inspection and a 75% drift-reduction minimum); they do not change the articles quoted here, and amendments after 1 July 2025 were not verified.","The content of the registers and the retention period are set by Regulation (EC) No 1107/2009 (art. 67), which is not read here; they stay unknown in this record. Regional rules on use may add registers: the Brussels ordinance of 20 June 2013 is recorded in lk-b732cdf1-5d71-4ab1-ad75-2731b24f7e0f; Flemish and Walloon rules were not read.","Not triggered: a company that does not use plant protection products or adjuvants in its professional activity has no register under art. 24; § 3 applies only to uses of products reserved to the 'Specifiek professioneel gebruik' licence.","For Flie: a work order on which a product was applied could hold the product, the date and the customer as the company's own record; whether that record meets the Regulation was not verified, and Flie never claims it does.","LR5 improvement 2026-12-11: split from the compound record lk-1496ae6b-3eb7-4a2f-98ef-ce9afb892b0b, which two independent reviews found joined three independently amendable obligations (storage, arts. 27 to 29; registers, art. 24; calibration, art. 25). This record states the registers of art. 24, including § 3, which the original left out; the original keeps its text, evidence and history.","LR5 improvement 2026-12-15: after the independent final review, which reported that the records under Regulation (EC) No 1107/2009 are now specified by Commission Implementing Regulation (EU) 2023/564 (as amended by Implementing Regulation (EU) 2025/2203), with additional data from 2026, and that FPS guidance of July 2026 describes a phased electronic transfer (a choice between paper and electronic records in 2026, electronic transfer before 31 January following the year of use in 2027 to 2029, within 30 days from 2030): none of these texts is archived, so the data fields, the retention period, the electronic format and those dates stay unknown in this record and are not stated as law. A record of them needs the primary EU texts and the Belgian legal basis of any phasing, read separately from guidance. The entry into force of art. 24 on 25 November 2015 (art. 57) is added.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1496ae6b-3eb7-4a2f-98ef-ce9afb892b0b","evidenceIds":["e1"],"note":"Atomic successor for the register duty of art. 24, which the original combined with storage and calibration."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-15","evidenceIds":["e6"],"note":"Rests on the Justel amendment marker(s) of the royal decree of 27 February 2019 (art. 16, on art. 24), in force 15 April 2019, the latest change to the wording this record states. Under art. 57 of the royal decree of 19 March 2013 these articles first applied from 25 November 2015. An earlier wording may have applied before; its text is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3a3c004a-b05d-4661-81bb-0c73395f029a

- inputSha256: `93b6fb97167f74344b9bda8ffa42e1b617f1b592304c9db39efedabf6af7141f`
- dependencyDigests: `{}`
- passages: plant-protection-sustainable-use-royal-decree-2013-03-19/p-8500c178114b0084da7cbfeb (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-e17c5e617a4b56cb2cc30fa5 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-01938f4f90145db42b517a21 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3a3c004a-b05d-4661-81bb-0c73395f029a","kind":"deadline","title":"Royal decree of 19 March 2013 on the sustainable use of plant protection products, art. 34 §§ 2 and 7 (Justel text updated to 1 July 2025): the holder of a phytolicence reports to the FPS Public Health within twenty calendar days any change of the data of the application (identity, age, residence, where applicable the company for which the holder works and the profession)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e17c5e617a4b56cb2cc30fa5","quote":"De houder van een fytolicentie deelt elke wijziging van de in paragraaf 2 bedoelde gegevens binnen twintig kalenderdagen aan de Federale Overheidsdienst Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu mee;"},{"id":"e2","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e17c5e617a4b56cb2cc30fa5","quote":"de benaming en adres van de onderneming waarvoor de aanvrager de bedrijvigheid uitoefent waarvoor hij een fytolicentie vraagt of voornemens is deze bedrijvigheid uit te oefenen, in voorkomend geval;"},{"id":"e3","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e17c5e617a4b56cb2cc30fa5","quote":"de identiteit, leeftijd en woonplaats van de aanvrager;"},{"id":"e4","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e17c5e617a4b56cb2cc30fa5","quote":"het beroep van de aanvrager, in voorkomend geval."},{"id":"e5","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e17c5e617a4b56cb2cc30fa5","quote":"(1)<KB 2019-02-27/20, art. 13, 002; Inwerkingtreding : 15-04-2019>"}],"actor":{"text":"The holder of a phytolicence.","evidenceIds":["e1"]},"action":{"text":"Report every change of the data referred to in art. 34 § 2 to the FPS Public Health within twenty calendar days.","evidenceIds":["e1"]},"conditions":[{"text":"The data of art. 34 § 2: identity, age and residence; where applicable the name and address of the company for which the holder carries out or intends to carry out the activity; where applicable the profession.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Within twenty calendar days. Art. 34 § 7 names no starting event; counting from the change itself is an inferred reading, not stated in the text.","evidenceIds":["e1"]}],"quantities":[{"text":"Twenty calendar days.","evidenceIds":["e1"]}],"limitations":["Quoted from the Justel consolidation of the royal decree of 19 March 2013 on the sustainable use of plant protection products and adjuvants (source plant-protection-sustainable-use-royal-decree-2013-03-19, Dutch, text updated to 1 July 2025). Justel pages carry no version dates, so the check reports this proposition as UNDATED. The copy also holds 'TOEKOMSTIG RECHT' versions of art. 2 and art. 9/1 from the royal decree of 3 June 2025 (in force 1 January 2026: a definition of sprayers subject to inspection and a 75% drift-reduction minimum); they do not change the articles quoted here, and amendments after 1 July 2025 were not verified.","Consequence: under art. 39 § 2 the delegated official may withdraw the licence or give a warning where there are indications that art. 34 § 7 is not complied with; see lk-431c47ac-671b-4d0b-ae3c-94c8781f690e.","Not triggered: a change of data not listed in art. 34 § 2 (for example a new site) does not need to be reported under § 7. A worker who changes employer changes the company data where it was given.","For Flie: when a worker with a recorded phytolicence leaves or joins the company, an office note could remind the company that the holder reports the change; Flie reports nothing to the FPS.","LR5 improvement 2026-12-11: split from the compound record lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d, which two independent reviews found joined eligibility, validity and renewal, change reporting and withdrawal, with different triggers and actors. This record states the duty to report changes within twenty calendar days (art. 34 § 7); the original keeps its text, evidence and history.","LR5 improvement 2026-12-15: after a GPT-6.2 final review (gpt62-pesticide-federal10, 14 December 2026, minor currency finding), the timing now marks the starting point of the twenty days as inferred rather than stated. The archived Justel consolidation is updated to 1 July 2025; whether art. 34 §§ 2 and 7 were amended after that date, and the authentic current version, remain unverified.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d","evidenceIds":["e1"],"note":"Atomic successor for the duty to report changes, which the original stored as timing of the application duty."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-15","evidenceIds":["e5"],"note":"Rests on the Justel amendment marker(s) of the royal decree of 27 February 2019 (art. 13, on art. 34), in force 15 April 2019, the latest change to the wording this record states. The royal decree of 19 March 2013 as a whole started earlier (art. 57), so an earlier version of the rule applied before. An earlier wording may have applied before; its text is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-431c47ac-671b-4d0b-ae3c-94c8781f690e

- inputSha256: `6a5d0ffdc201d7b63e8a7129ed205c4c0cd39d77534e007a82638365ffad0643`
- dependencyDigests: `{}`
- passages: plant-protection-sustainable-use-royal-decree-2013-03-19/p-1bb9359e2d99570ebfc866f9 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-54236a3c751d516e19213135 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-67c07ca3dc599de29dace65f (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-4775b7e2266822a4df13efab (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-5a1f0b52c7ea9b9b5ff46310 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-431c47ac-671b-4d0b-ae3c-94c8781f690e","kind":"reference","title":"Royal decree of 19 March 2013 on the sustainable use of plant protection products, arts. 39 § 2 and 40 (Justel text updated to 1 July 2025): the minister or delegated official may withdraw a phytolicence or give the holder a warning where there are indications that the holder breaches art. 4 or arts. 9 to 31 of the decree or the other listed rules (art. 40 § 1), and the delegated official may do so where the proof of art. 34 §§ 3 or 4 is invalid or art. 34 § 7 is not complied with (art. 39 § 2); the decision is sent by registered letter, a withdrawal takes effect on the sixtieth calendar day after it unless the official annuls it because its reason has gone or, on the holder's reasoned request, extends that period at most until the end of the objection procedure, the holder may object to a withdrawal by a registered letter, reasoned in fact and in law with supporting documents, within thirty calendar days and is heard or properly summoned before the approval committee advises, the minister decides on the objection, and the licence may be suspended immediately where public health or the environment requires it, with notice by registered letter without delay and the withdrawal procedure then started","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-54236a3c751d516e19213135","quote":"De minister of de hiertoe gemachtigde ambtenaar kan de fytolicentie intrekken of een waarschuwing geven aan de houder van de fytolicentie wanneer er een aanwijzing bestaat dat de houder minstens"},{"id":"e2","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-54236a3c751d516e19213135","quote":"artikel 4 en de artikelen 9 tot en met 31 van dit besluit;"},{"id":"e3","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-1bb9359e2d99570ebfc866f9","quote":"kan de door de minister gemachtigde ambtenaar beslissen de fytolicentie in te trekken of een waarschuwing te geven aan de houder van de fytolicentie."},{"id":"e4","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-54236a3c751d516e19213135","quote":"De intrekking van de fytolicentie heeft uitwerking de zestigste kalenderdag na het versturen van dit ter post aangetekend schrijven."},{"id":"e5","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-54236a3c751d516e19213135","quote":"binnen dertig kalenderdagen na het versturen van het in 2"},{"id":"e6","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-54236a3c751d516e19213135","quote":"onderzoekt de zaak neutraal en onafhankelijk binnen zestig kalenderdagen na ontvangst van het bezwaarschrift"},{"id":"e7","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-54236a3c751d516e19213135","quote":"Wanneer de volksgezondheid of het leefmilieu zulks vereist kan de minister of de door de minister gemachtigde ambtenaar de fytolicentie met onmiddellijke ingang schorsen."},{"id":"e8","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-1bb9359e2d99570ebfc866f9","quote":"Wanneer er een aanwijzing bestaat dat het bewijs zoals bedoeld in artikel 34, "},{"id":"e9","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-54236a3c751d516e19213135","quote":"Is inmiddels gebleken dat de reden van de intrekking is weggevallen, dan kan de door de minister gemachtigde ambtenaar de beslissing tot intrekking annuleren"},{"id":"e10","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-54236a3c751d516e19213135","quote":"De voornoemde ambtenaar kan op gemotiveerd verzoek van de betrokkene de in 2"},{"id":"e11","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-54236a3c751d516e19213135","quote":"bedoelde termijn hoogstens verlengen tot afloop van de in 4"},{"id":"e12","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-54236a3c751d516e19213135","quote":"de betrokkene kan beroep instellen tegen een beslissing tot intrekking van de fytolicentie."},{"id":"e13","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-54236a3c751d516e19213135","quote":"de minister brengt de beslissing bij een ter post aangetekend schrijven ter kennis van de betrokkene."},{"id":"e14","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-54236a3c751d516e19213135","quote":"Het bezwaarschrift is gemotiveerd in feite en rechte en vergezeld van alle nuttige bewijsstukken."},{"id":"e15","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-54236a3c751d516e19213135","quote":"De betrokkene wordt gehoord of tenminste behoorlijk opgeroepen voordat een advies wordt verleend, waarbij de betrokkene zich kan laten bijstaan of vertegenwoordigen door een advocaat of een hiertoe toegelaten gevolmachtigde."},{"id":"e16","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-54236a3c751d516e19213135","quote":"onverwijld de beslissing tot onmiddellijke schorsing ter kennis van de betrokkene bij een ter post aangetekend schrijven en stelt de bij de paragrafen 1 en 2 bepaalde procedure van intrekking in."},{"id":"e17","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-1bb9359e2d99570ebfc866f9","quote":"(1)<KB 2019-02-27/20, art. 14, 002; Inwerkingtreding : 15-04-2019>"},{"id":"e18","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-67c07ca3dc599de29dace65f","quote":"(1)<KB 2019-02-27/20, art. 15, 002; Inwerkingtreding : 15-04-2019>"}],"actor":{"text":"The minister or the official delegated by the minister for the grounds of art. 40 § 1; only the delegated official for the grounds of art. 39 § 2 (the authority, not the holder). The minister decides on an objection (art. 40 § 2, 5°).","evidenceIds":["e1","e3","e13"]},"action":{"text":"May withdraw the phytolicence or give the holder a warning where there are indications that the holder does not comply with at least one obligation of the listed provisions, among them art. 4 and arts. 9 to 31 of the decree (art. 40 § 1, minister or delegated official), or that the proof under art. 34 §§ 3 or 4 is invalid or art. 34 § 7 is not complied with (art. 39 § 2, delegated official only).","evidenceIds":["e1","e2","e3","e8"]},"conditions":[{"text":"Art. 40 § 1 also lists provisions of the royal decrees of 28 February 1994, 14 January 1992 and 13 March 2011 and art. 55 of Regulation (EC) No 1107/2009; those texts were not read.","evidenceIds":["e1"]}],"exceptions":[{"text":"The delegated official may annul a withdrawal decision where it has meanwhile appeared that the reason for the withdrawal has gone (art. 40 § 2, 2°).","evidenceIds":["e9"]},{"text":"On the holder's reasoned request, the delegated official may extend the sixty-day period of § 2, 2° at most until the end of the objection procedure of § 2, 4° and 5° (art. 40 § 2, 3°).","evidenceIds":["e10","e11"]}],"timing":[{"text":"A withdrawal takes effect on the sixtieth calendar day after the registered letter is sent (art. 40 § 2, 2°), unless it is annulled or the period is extended (see exceptions).","evidenceIds":["e4","e9","e10","e11"]},{"text":"The holder may lodge an objection against a withdrawal decision (not a warning) by registered letter within thirty calendar days after that letter; the objection is reasoned in fact and in law and accompanied by all useful supporting documents (§ 2, 3°). The approval committee examines it within sixty calendar days of receipt and advises the minister within thirty calendar days after that; before the advice the holder is heard or at least properly summoned and may be assisted or represented by a lawyer or an authorised proxy (§ 2, 4°). The minister notifies the decision by registered letter (§ 2, 5°).","evidenceIds":["e12","e5","e14","e6","e15","e13"]},{"text":"Where public health or the environment requires it, the licence may be suspended with immediate effect; the minister or delegated official then notifies the suspension without delay by registered letter and starts the withdrawal procedure of §§ 1 and 2 (§ 3).","evidenceIds":["e7","e16"]}],"limitations":["Quoted from the Justel consolidation of the royal decree of 19 March 2013 on the sustainable use of plant protection products and adjuvants (source plant-protection-sustainable-use-royal-decree-2013-03-19, Dutch, text updated to 1 July 2025). Justel pages carry no version dates, so the check reports this proposition as UNDATED. The copy also holds 'TOEKOMSTIG RECHT' versions of art. 2 and art. 9/1 from the royal decree of 3 June 2025 (in force 1 January 2026: a definition of sprayers subject to inspection and a 75% drift-reduction minimum); they do not change the articles quoted here, and amendments after 1 July 2025 were not verified.","Kind 'reference': the schema has no kind for an authority's power; this record describes a possible sanction and its procedure, not a duty of the holder. Art. 39 § 2 applies the rules of art. 40 § 2, 2° to 5°. The extraction garbles the paragraph signs and the word 'Erkenningscomité', so quotes stop before them.","Not triggered: an indication of a breach allows, but does not require, a withdrawal or warning ('kan'); without such an indication art. 40 § 1 gives no ground. Flie never presents a withdrawal or warning as likely or certain.","For Flie: if a company records that a worker's licence was withdrawn or suspended, an office view could show the licence as no longer valid from the date the company enters; Flie does not infer a withdrawal.","LR5 improvement 2026-12-11: split from the compound record lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d, which two independent reviews found joined eligibility, validity and renewal, change reporting and withdrawal, with different triggers and actors. This record states withdrawal, warning and suspension (arts. 39 § 2 and 40 §§ 1 to 3, the procedure added), which the original listed as an exception; the original keeps its text, evidence and history.","LR5 improvement 2026-12-11: after final review, added the annulment of a withdrawal whose reason has gone (art. 40 § 2, 2°) and the extension of the sixty-day period on reasoned request until the end of the objection procedure (§ 2, 3°) as exceptions to the day-sixty effect; limited the art. 39 § 2 power to the delegated official; stated that the objection lies against a withdrawal, not a warning, and that the minister decides on it (§ 2, 5°).","LR5 improvement 2026-12-15: after the independent final review, added the safeguards of art. 40 § 2, 3° and 4° (objection reasoned in fact and in law with all useful supporting documents; hearing or proper summons before the committee's advice, with assistance or representation by a lawyer or authorised proxy) and the duty of § 3 to notify an immediate suspension without delay by registered letter and start the withdrawal procedure. These are procedural rules for the authority and safeguards for the holder, not duties of the holder.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d","evidenceIds":["e1"],"note":"Atomic successor for the authority's withdrawal, warning and suspension power, which the original recorded as an exception to the holder's duties."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-15","evidenceIds":["e17","e18"],"note":"Rests on the Justel amendment marker(s) of the royal decree of 27 February 2019 (arts. 14 and 15, on arts. 39 and 40), in force 15 April 2019, the latest change to the wording this record states. The royal decree of 19 March 2013 as a whole started earlier (art. 57), so an earlier version of the rule applied before. An earlier wording may have applied before; its text is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4be84188-b0f6-4d44-9349-21caf578763f

- inputSha256: `861a28099c113d60f8c67487ed29e4e1b2b92d30139852c9399f7e07484fb1a2`
- dependencyDigests: `{}`
- passages: plant-protection-sustainable-use-royal-decree-2013-03-19/p-4ff4f1b7f73bf156b0f06d4a (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-01737e112189c2e7b7b6987f (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-e73c67c514c20a207c977999 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-9f36198d10ba0f85ba77244a (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-9d9509a3f0de662320da1776 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-7ea5fbe14f95ed6f482ec263 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-34a0f060d14d5696b9b7cb32 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-f49c1344034bc5e67204fb94 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-29e2627cbdd6553b8d565e67 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-c5c90a63552db5ca5d966da3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4be84188-b0f6-4d44-9349-21caf578763f","kind":"obligation","title":"Royal decree of 19 March 2013 on the sustainable use of plant protection products, arts. 27 to 30/1 (Justel text updated to 1 July 2025): products for professional use are stored in a dry, properly ventilated, well-maintained, clean and locked room or cabinet laid out so that the products are kept in good condition whose entrance shows 'verboden toegang voor onbevoegden' with an equivalent symbol and the identity, phytolicence number and contact details of its manager, a P2 or P3 licence holder; no medicines, food, feed or other products for human or animal consumption are stored there; only P1, P2 or P3 holders have access, or others in the presence of one, and at points of sale non-professional users have no access to products for professional use; when the professional user is absent at delivery, unopened products may be left for at most seventy-two hours in another lockable room or cabinet meeting art. 27 § 1, 1° and 3° and § 2; a product's authorisation may add storage conditions for products reserved to the 'Specific professional use' licence; and the location of each room or cabinet is given on request of the inspecting official","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-01737e112189c2e7b7b6987f","quote":"Producten voor professioneel gebruik worden opgeslagen]1 in een lokaal dat of een kast die voldoet aan volgende voorwaarden :"},{"id":"e2","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-01737e112189c2e7b7b6987f","quote":"het lokaal of de kast is droog, doelmatig verlucht en in goede staat van onderhoud en netheid."},{"id":"e3","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-01737e112189c2e7b7b6987f","quote":"het lokaal of de kast is op slot;"},{"id":"e4","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-01737e112189c2e7b7b6987f","quote":"verboden toegang voor onbevoegden"},{"id":"e5","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-01737e112189c2e7b7b6987f","quote":"identiteit, het nummer van de fytolicentie en de contactgegevens]1 van de in artikel 29 bedoelde beheerder van het lokaal of de kast."},{"id":"e6","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-01737e112189c2e7b7b6987f","quote":"Geneesmiddelen, voedingsstoffen, eetwaren, diervoeders of andere middelen die bestemd zijn om te worden opgenomen door mens of dier worden niet opgeslagen in het lokaal of de kast zoals bedoeld in paragraaf 1."},{"id":"e7","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-01737e112189c2e7b7b6987f","quote":"Het lokaal of de kast zoals bedoeld in paragraaf 1 is uitsluitend toegankelijk voor :"},{"id":"e8","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-01737e112189c2e7b7b6987f","quote":"houders van een fytolicentie \" Assistent professioneel gebruik \", \" Professioneel gebruik \" of \" Distributie/Voorlichting \";"},{"id":"e9","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-01737e112189c2e7b7b6987f","quote":"andere personen, mits aanwezigheid van minstens"},{"id":"e10","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-9f36198d10ba0f85ba77244a","quote":"Het lokaal of de kast zoals bedoeld in de artikels 27 en 28, inclusief de aanwezige producten, wordt beheerd door een houder van een fytolicentie \" Professioneel gebruik \" of \" Distributie/Voorlichting \"."},{"id":"e11","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e73c67c514c20a207c977999","quote":"uitsluitend bij hun afwezigheid bij levering van producten voor professioneel gebruik, deze ongeopende producten laten opslaan in een afsluitbaar lokaal of een afsluitbare kast"},{"id":"e12","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e73c67c514c20a207c977999","quote":"gedurende een maximale tijdsduur van twee"},{"id":"e13","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e73c67c514c20a207c977999","quote":"verschillend van het lokaal of de kast zoals bedoeld in artikel 27, dat voldoet aan de voorwaarden van artikel 27, "},{"id":"e14","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-9d9509a3f0de662320da1776","quote":"kunnen er aanvullende opslagvoorwaarden worden opgelegd in de erkennings-, toelatings- of vergunningsakte van het betrokken product."},{"id":"e15","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-7ea5fbe14f95ed6f482ec263","quote":"wordt de locatie van elk lokaal en elke kast zoals bedoeld in de artikelen 26 tot en met 30 meegedeeld of voorgelegd."},{"id":"e16","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-01737e112189c2e7b7b6987f","quote":"De inrichting is doelmatig, zodanig dat de goede bewaring van de opgeslagen producten is verzekerd;"},{"id":"e17","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-01737e112189c2e7b7b6987f","quote":"waarbij geldt dat in verkooppunten de producten voor professioneel gebruik niet toegankelijk zijn voor niet-professionele gebruikers."},{"id":"e18","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-29e2627cbdd6553b8d565e67","quote":"De artikelen 12 tot en met 30, de artikelen 40 tot en met 44, en de artikelen 46 en 47 treden in werking op 25 november 2015."},{"id":"e19","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-01737e112189c2e7b7b6987f","quote":"(1)<KB 2019-02-27/20, art. 8, 002; Inwerkingtreding : 15-04-2019>"},{"id":"e20","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-7ea5fbe14f95ed6f482ec263","quote":"(1)<Ingevoegd bij KB 2019-02-27/20, art. 10, 002; Inwerkingtreding : 15-04-2019>"}],"actor":{"text":"Whoever stores products for professional use: art. 27 is phrased passively ('worden opgeslagen') and its § 3 also covers points of sale; for a company that uses such products, the company and the P2 ('Professioneel gebruik') or P3 ('Distributie/Voorlichting') licence holder who manages the room or cabinet and the products in it (art. 29).","evidenceIds":["e1","e10"]},"action":{"text":"Store products for professional use in a room or cabinet that meets the conditions of art. 27 and is managed, with the products in it, by a holder of a P2 or P3 licence (art. 29).","evidenceIds":["e1","e10"]},"conditions":[{"text":"The room or cabinet is dry, properly ventilated and in a good state of maintenance and cleanliness, and its layout is suitable so that the stored products are kept in good condition (§ 1, 1°), and locked (§ 1, 2°).","evidenceIds":["e1","e2","e16","e3"]},{"text":"Its entrance shows the text 'verboden toegang voor onbevoegden' with an equivalent symbol and the identity, phytolicence number and contact details of the manager of art. 29 (§ 1, 3°).","evidenceIds":["e4","e5"]},{"text":"Medicines, food, feed and other products meant for human or animal consumption are not stored in it (§ 2).","evidenceIds":["e6"]},{"text":"It is accessible only to holders of a P1 ('Assistent professioneel gebruik'), P2 or P3 licence, or to other persons in the presence of at least one of them; at points of sale, products for professional use are not accessible to non-professional users (§ 3).","evidenceIds":["e7","e8","e9","e17"]},{"text":"For products whose authorisation reserves use to the 'Specifiek professioneel gebruik' licence, the authorisation may impose additional storage conditions (art. 30).","evidenceIds":["e14"]},{"text":"The location of each room or cabinet of arts. 26 to 30 is communicated or shown on request of the official responsible for enforcing the decree (art. 30/1).","evidenceIds":["e15"]}],"exceptions":[{"text":"Only when the professional user is absent at delivery, unopened products may be stored in another lockable room or cabinet, different from that of art. 27, that meets art. 27 § 1, 1° and 3° and § 2, for at most seventy-two hours (art. 28). The text does not apply § 1, 2° ('op slot') or § 3 (access) to that store, though it must be lockable ('afsluitbaar'); art. 29 makes a P2 or P3 holder its manager too.","evidenceIds":["e11","e12","e13","e10"]}],"timing":[{"text":"Delivery store under art. 28: at most seventy-two ('tweeënzeventig') hours.","evidenceIds":["e12"]},{"text":"Arts. 27 to 30 apply from 25 November 2015 (art. 57); art. 30/1 and the amended wording of art. 27 date from the royal decree of 27 February 2019 (in force 15 April 2019).","evidenceIds":["e18"]}],"limitations":["Quoted from the Justel consolidation of the royal decree of 19 March 2013 on the sustainable use of plant protection products and adjuvants (source plant-protection-sustainable-use-royal-decree-2013-03-19, Dutch, text updated to 1 July 2025). Justel pages carry no version dates, so the check reports this proposition as UNDATED. The copy also holds 'TOEKOMSTIG RECHT' versions of art. 2 and art. 9/1 from the royal decree of 3 June 2025 (in force 1 January 2026: a definition of sprayers subject to inspection and a 75% drift-reduction minimum); they do not change the articles quoted here, and amendments after 1 July 2025 were not verified.","The quote for the seventy-two hours ends before the word 'tweeënzeventig', whose diaeresis the extraction garbles; the number was read in the passage. The paragraph signs in art. 28 are garbled in the extraction, so the e13 quote stops before them; the passage reads 'artikel 27, §§ 1, 1° en 3°, en 2'.","Not triggered: the art. 28 derogation applies only when the professional user is absent at delivery and only to unopened products; a delivery accepted in person goes straight to the art. 27 store. Art. 26 (storage of products for non-professional use) is not covered here.","For Flie: a company's store of weedkillers could be recorded with its manager's phytolicence; Flie never claims the store complies. Who needs which licence is in the successors of lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b.","LR5 improvement 2026-12-11: split from the compound record lk-1496ae6b-3eb7-4a2f-98ef-ce9afb892b0b, which two independent reviews found joined three independently amendable obligations (storage, arts. 27 to 29; registers, art. 24; calibration, art. 25). This record states the storage rules of arts. 27 to 29 with the art. 28 delivery derogation, and adds arts. 30 and 30/1, which the original left out; the original keeps its text, evidence and history.","LR5 improvement 2026-12-15: after the independent final review, added the layout requirement of art. 27 § 1, 1° (second sentence) and the rule of § 3, 2° that at points of sale products for professional use are not accessible to non-professional users, and the entry into force of arts. 27 to 30 on 25 November 2015 (art. 57). The art. 28 delivery store must meet § 1, 1°, including the layout requirement, but not the locked-store and access rules. For products reserved to the 'Specifiek professioneel gebruik' licence, art. 41, 2°, b), of the same decree obliges employers to entrust their storage ('bewaring') only to holders of that licence or of 'Distributie/Voorlichting', which is narrower than the art. 29 manager rule for those products; it is not analysed further here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1496ae6b-3eb7-4a2f-98ef-ce9afb892b0b","evidenceIds":["e1"],"note":"Atomic successor for the storage rules of arts. 27 to 30/1, which the original combined with registers and calibration."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-15","evidenceIds":["e19","e20"],"note":"Rests on the Justel amendment marker(s) of the royal decree of 27 February 2019 (arts. 8 and 10, on arts. 27 and 30/1), in force 15 April 2019, the latest change to the wording this record states. Under art. 57 of the royal decree of 19 March 2013 these articles first applied from 25 November 2015. An earlier wording may have applied before; its text is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4c427278-054e-4c17-9253-92dc37b8511a

- inputSha256: `8770941f9a5cef39ab37658439662e8e36ec26fccf8865496ace694c23305a58`
- dependencyDigests: `{}`
- passages: plant-protection-sustainable-use-royal-decree-2013-03-19/p-2385c5aab363991831f34174 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-86d12103bc62f336a7f13c58 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-138507b0152a03c63b2b6479 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4c427278-054e-4c17-9253-92dc37b8511a","kind":"obligation","title":"Royal decree of 19 March 2013 on the sustainable use of plant protection products, art. 21, § 1, second paragraph (inserted by the royal decree of 27 February 2019, in force 15 April 2019; Justel text updated to 1 July 2025): the holder of a 'Professional use' (P2) or 'Distribution/Advice' (P3) phytolicence under whose authority a holder of an 'Assistant professional use' (P1) phytolicence uses products for professional use records that authority relationship in a declaration in duplicate on the model of annex 2 or in another document of his choice, dated and signed by both parties, and hands the original to the P1 holder; each party must be able to show the declaration or document on request of the inspecting official","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-86d12103bc62f336a7f13c58","quote":"Houders van een fytolicentie \" Assistent professioneel gebruik \" gebruiken producten voor professioneel gebruik uitsluitend onder het gezag van een houder van een fytolicentie \" Professioneel gebruik \" of \" Distributie/Voorlichting \"."},{"id":"e2","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-86d12103bc62f336a7f13c58","quote":"maakt een verklaring in tweevoud op naar het model in bijlage 2 of legt in een ander document naar keuze de gezagsrelatie uit het eerste lid vast. Deze verklaring of dit document wordt gedagtekend en ondertekend door beide partijen en het origineel wordt aan de houder van de fytolicentie"},{"id":"e3","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-86d12103bc62f336a7f13c58","quote":"Op vraag van de ambtenaar die belast is met de controle op de toepassing van de bepalingen van dit besluit dient elke partij deze verklaring of dit document te kunnen voorleggen."},{"id":"e4","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-86d12103bc62f336a7f13c58","quote":"(1)<KB 2019-02-27/20, art. 7, 002; Inwerkingtreding : 15-04-2019>"}],"actor":{"text":"The P2 or P3 holder under whose authority a P1 holder uses products for professional use draws up the declaration; both parties date and sign it, and each party must be able to show it on request.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Draws up a declaration in duplicate on the model of annex 2, or records the authority relationship of § 1, first paragraph, in another document of choice; the declaration or document is dated and signed by both parties and the original is handed to the P1 holder; each party must be able to show it on request of the official in charge of inspecting the application of the decree.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Applies where a P1 holder uses products for professional use under the authority of the P2 or P3 holder (§ 1, first paragraph).","evidenceIds":["e1"]}],"timing":[{"text":"The second paragraph of § 1 was inserted by the royal decree of 27 February 2019, art. 7, in force 15 April 2019 (Justel annotation); before that date art. 21 did not require the declaration.","evidenceIds":["e4"]}],"limitations":["Quoted from the Justel consolidation of the royal decree of 19 March 2013 on the sustainable use of plant protection products and adjuvants (source plant-protection-sustainable-use-royal-decree-2013-03-19, Dutch, text updated to 1 July 2025). Justel pages carry no version dates, so the check reports this proposition as UNDATED. The copy also holds 'TOEKOMSTIG RECHT' versions of art. 2 and art. 9/1 from the royal decree of 3 June 2025 (in force 1 January 2026: a definition of sprayers subject to inspection and a 75% drift-reduction minimum); they do not change the articles quoted here, and amendments after 1 July 2025 were not verified.","Annex 2 (the model declaration) was not analysed; the content an 'other document' must hold beyond the authority relationship, the date and both signatures is not stated in art. 21. The royal decree of 27 February 2019 itself is not archived; its insertion and entry-into-force date are read from the Justel annotation.","Kept as one record although each party must be able to show the declaration: the showing duty attaches to the same document of the same paragraph and is amended with it.","Not triggered: a P2 or P3 holder under whose authority no P1 holder uses products for professional use draws up no declaration. The P1 holder's own use restriction and the cap of ten are held in lk-ee277b34-ed2f-4c56-828c-d849b35ccbb6.","For Flie: a company could keep the date of the signed declaration and a reference to the document as its own data; Flie does not decide whether the declaration is valid.","LR5 improvement 2026-12-15: split from lk-3eabb200-f6ba-477f-b7b7-c04d806b00a8, which two independent reviews found joined the P1 holder's use restriction with the P2 or P3 holder's declaration duty; this record holds the declaration duty and its entry into force on 15 April 2019.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3eabb200-f6ba-477f-b7b7-c04d806b00a8","evidenceIds":["e2"],"note":"Atomic successor for the P2 or P3 holder's declaration duty (art. 21, § 1, second paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-15","evidenceIds":["e4"],"note":"Rests on the Justel amendment marker(s) of the royal decree of 27 February 2019 (art. 7, on art. 21), in force 15 April 2019, the latest change to the wording this record states. Under art. 57 of the royal decree of 19 March 2013 these articles first applied from 25 November 2015. An earlier wording may have applied before; its text is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-656adefd-04f1-472c-b156-3cbf7e990400

- inputSha256: `366a4aa391f31ae7ca3c9876c27d44d62c0e25c0f1dcd69598ba5f0f8e45a391`
- dependencyDigests: `{}`
- passages: plant-protection-sustainable-use-royal-decree-2013-03-19/p-5284658070b2ae87342e7430 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-f1745532dc5726ec5f5d50ac (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-4775b7e2266822a4df13efab (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-8500c178114b0084da7cbfeb (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-e17c5e617a4b56cb2cc30fa5 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-01938f4f90145db42b517a21 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-1bb9359e2d99570ebfc866f9 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-de5b3799e99f5d5c9c4eef2b (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-24144c6660cac53ccd44004e (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-56a6aec1b245f343a7d01c6d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-656adefd-04f1-472c-b156-3cbf7e990400","kind":"deadline","title":"Royal decree of 19 March 2013 on the sustainable use of plant protection products, arts. 34 §§ 1, 2, 4 and 5, 36 § 2, 37 and 38 (Justel text updated to 1 July 2025): a phytolicence is granted for six years and can be renewed without limit for six years each time, although a grant or renewal of a 'Specific professional use' licence may be limited to a certain duration (art. 36 § 2); the holder applies to the FPS Public Health for renewal at the latest 30 calendar days before the end of its validity, with at least the data of art. 34 § 2 and proof of the continuing training of art. 38 (two, three, two, four and six training activities for the NP, P1, P2s, P2 and P3 licences)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-f1745532dc5726ec5f5d50ac","quote":"Een fytolicentie wordt toegekend voor een duur van zes jaar."},{"id":"e2","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-f1745532dc5726ec5f5d50ac","quote":"Een fytolicentie kan een onbeperkt aantal keer worden vernieuwd voor een duur van telkens zes jaar."},{"id":"e3","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e17c5e617a4b56cb2cc30fa5","quote":"Een aanvraag tot een toekenning of een vernieuwing van een fytolicentie wordt gericht aan de Federale overheidsdienst Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu."},{"id":"e4","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e17c5e617a4b56cb2cc30fa5","quote":"Onverminderd paragraaf 2 bevat een aanvraag tot een vernieuwing van een fytolicentie het bewijs dat de houder van de fytolicentie heeft deelgenomen aan de in artikel 38 bedoelde aanvullende opleiding."},{"id":"e5","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e17c5e617a4b56cb2cc30fa5","quote":"Een aanvraag tot vernieuwing van een fytolicentie wordt tijdig ingediend bij de Federale Overheidsdienst Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu, te weten uiterlijk 30 kalenderdagen voor de einddatum van de geldigheidsduur van de fytolicentie."},{"id":"e6","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-4775b7e2266822a4df13efab","quote":"De aanvullende opleiding betreffende de fytolicentie \" Distributie/Voorlichting producten voor niet-professioneel gebruik \", \" Assistent professioneel gebruik \", \" Specifiek professioneel gebruik \", \" Professioneel gebruik \", of \" Distributie/Voorlichting \" omvat deelname aan respectievelijk twee, drie, twee, vier en zes vormingsactiviteiten"},{"id":"e7","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-24144c6660cac53ccd44004e","quote":"gelden volgende geldigheidsduren voor fytolicenties, aangevraagd in toepassing van de in de artikels 51 tot en met 56 bedoelde overgangsmaatregelen :"},{"id":"e8","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e17c5e617a4b56cb2cc30fa5","quote":"Een aanvraag tot een toekenning of vernieuwing van een fytolicentie bevat minstens :"},{"id":"e9","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-5284658070b2ae87342e7430","quote":"Een toekenning of vernieuwing van een fytolicentie \" Specifiek professioneel gebruik \" kan worden beperkt tot :"},{"id":"e10","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-5284658070b2ae87342e7430","quote":"een bepaalde duur."},{"id":"e11","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e17c5e617a4b56cb2cc30fa5","quote":"(1)<KB 2019-02-27/20, art. 13, 002; Inwerkingtreding : 15-04-2019>"},{"id":"e12","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-5284658070b2ae87342e7430","quote":"(1)<KB 2019-02-27/20, art. 16, 002; Inwerkingtreding : 15-04-2019>"}],"actor":{"text":"The holder of a phytolicence who wants it renewed.","evidenceIds":["e3","e4"]},"action":{"text":"Apply to the FPS Public Health for renewal in time, at the latest 30 calendar days before the end of the licence's validity, with at least the data of art. 34 § 2 (identity, age and residence; where applicable the company and the profession) and proof of participation in the continuing training of art. 38 (art. 34 §§ 1, 2, 4 and 5).","evidenceIds":["e3","e8","e4","e5"]},"conditions":[{"text":"The continuing training consists of two, three, two, four and six training activities for the licences 'Distributie/Voorlichting producten voor niet-professioneel gebruik' (NP), 'Assistent professioneel gebruik' (P1), 'Specifiek professioneel gebruik' (P2s), 'Professioneel gebruik' (P2) and 'Distributie/Voorlichting' (P3), on one or more annex 3 subjects.","evidenceIds":["e6"]}],"exceptions":[{"text":"Historical: licences applied for under the transitional measures of arts. 51 to 56 had a validity of seven, six or five years depending on the application period between 1 September 2013 and 31 August 2015 (art. 50, derogating from art. 37 § 1).","evidenceIds":["e7"]},{"text":"A grant or renewal of a 'Specifiek professioneel gebruik' licence may be limited, among other things, to a certain duration (art. 36 § 2, 5°); such a licence may then end before six years, and the renewal deadline runs from its own end date. This is a power of the delegated official (art. 36 § 1), not a choice of the holder.","evidenceIds":["e9","e10"]}],"timing":[{"text":"A licence is granted for six years and can be renewed an unlimited number of times, each time for six years (art. 37).","evidenceIds":["e1","e2"]},{"text":"Renewal application at the latest 30 calendar days before the end date of the validity period (art. 34 § 5).","evidenceIds":["e5"]}],"quantities":[{"text":"Six years per grant or renewal; 30 calendar days before expiry; two, three, two, four and six training activities for NP, P1, P2s, P2 and P3.","evidenceIds":["e1","e5","e6"]}],"limitations":["Quoted from the Justel consolidation of the royal decree of 19 March 2013 on the sustainable use of plant protection products and adjuvants (source plant-protection-sustainable-use-royal-decree-2013-03-19, Dutch, text updated to 1 July 2025). Justel pages carry no version dates, so the check reports this proposition as UNDATED. The copy also holds 'TOEKOMSTIG RECHT' versions of art. 2 and art. 9/1 from the royal decree of 3 June 2025 (in force 1 January 2026: a definition of sprayers subject to inspection and a 75% drift-reduction minimum); they do not change the articles quoted here, and amendments after 1 July 2025 were not verified.","That the art. 38 activities must fall within the six-year validity period is the reading of art. 34 § 4 with art. 37; the text does not say so in one sentence. The text read does not state what happens to a renewal application filed later than 30 calendar days before expiry; that stays unknown. In Brussels the training activities are organised under the ordinance of 20 June 2013 and the decree of 31 March 2017 (lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed).","Not triggered: a holder who does not seek renewal has no renewal deadline; the licence then ends at the end of its validity. The art. 50 validity periods concern only licences applied for between 1 September 2013 and 31 August 2015.","For Flie: an office reminder could show a worker's phytolicence expiry and the renewal deadline 30 calendar days before it, and count the training certificates the company records, as the company's own data; Flie files nothing with the FPS and does not decide whether a renewal will be granted.","LR5 improvement 2026-12-11: split from the compound record lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d, which two independent reviews found joined eligibility, validity and renewal, change reporting and withdrawal, with different triggers and actors. This record states validity and renewal (arts. 34 §§ 1, 4 and 5, 37 and 38, with the historical art. 50 derogation added); the original keeps its text, evidence and history.","LR5 improvement 2026-12-15: after the independent final review, added that a renewal application also contains at least the data of art. 34 § 2 ('Onverminderd paragraaf 2', § 4) and that a grant or renewal of a 'Specifiek professioneel gebruik' licence may be limited to a certain duration (art. 36 § 2, 5°), which qualifies the general six-year period of art. 37 for that licence. The 30-day deadline and the training counts are unchanged.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d","evidenceIds":["e5"],"note":"Atomic successor for validity and the renewal deadline, which the original stated as its main timing."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-15","evidenceIds":["e11","e12"],"note":"Rests on the Justel amendment marker(s) of the royal decree of 27 February 2019 (arts. 13 and 16, on arts. 34 and 36), in force 15 April 2019, the latest change to the wording this record states. The royal decree of 19 March 2013 as a whole started earlier (art. 57), so an earlier version of the rule applied before. An earlier wording may have applied before; its text is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b3abddd1-7d2e-4d94-9039-8a706817e531

- inputSha256: `09bdb4c77f1e0983ae417c90440de76c2a8161483694bbcd4cb8f05f66ef1208`
- dependencyDigests: `{}`
- passages: plant-protection-sustainable-use-royal-decree-2013-03-19/p-7ea5fbe14f95ed6f482ec263 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-34a0f060d14d5696b9b7cb32 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-3b29656c30d8fcd8d5f76907 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-8500c178114b0084da7cbfeb (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-e17c5e617a4b56cb2cc30fa5 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-01938f4f90145db42b517a21 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-5284658070b2ae87342e7430 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-f1745532dc5726ec5f5d50ac (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-4775b7e2266822a4df13efab (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-1bb9359e2d99570ebfc866f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b3abddd1-7d2e-4d94-9039-8a706817e531","kind":"obligation","title":"Royal decree of 19 March 2013 on the sustainable use of plant protection products, arts. 31, 32, 34 §§ 1 to 3 and 36 (Justel text updated to 1 July 2025): to be granted an NP, P1, P2 or P3 phytolicence the applicant must be an adult natural person with thorough knowledge of the annex 3 subjects, shown by an exam or a diploma or certificate covering them (after a failed exam, only after the basic training); for the 'Specific professional use' licence a natural person aged at least 21 who holds a P2 or P3 licence and passed an exam before a jury; if the exam or diploma is more than six years old, participation in the art. 38 training activities must also be shown; the application goes to the FPS Public Health with the applicant's identity, age, residence, where applicable the company and profession, and proof of these conditions; the delegated official grants it and may limit a 'Specific professional use' licence","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-34a0f060d14d5696b9b7cb32","quote":"moet de aanvrager de volgende voorwaarden verenigen :"},{"id":"e2","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-34a0f060d14d5696b9b7cb32","quote":"een natuurlijk persoon zijn;"},{"id":"e3","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-34a0f060d14d5696b9b7cb32","quote":"meerderjarig zijn;"},{"id":"e4","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-34a0f060d14d5696b9b7cb32","quote":"De grondige kennis wordt aangetoond door middel van slagen voor een examen dat deze onderwerpen omhelst of door middel van het behalen van een diploma of getuigschrift dat deze onderwerpen omhelst."},{"id":"e5","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-34a0f060d14d5696b9b7cb32","quote":"Een persoon die niet slaagt voor het examen kan zich slechts opnieuw voor dit examen aanbieden nadat hij de in artikel 33 bedoelde basisopleiding op regelmatige wijze heeft gevolgd."},{"id":"e6","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-34a0f060d14d5696b9b7cb32","quote":"Indien het succesvol afgelegde examen of het behaalde diploma of getuigschrift langer dan zes jaar voorafgaand aan de aanvraag tot toekenning van een bepaalde fytolicentie werd behaald, dient de aanvrager tevens de deelname aan het in artikel 38 bedoelde aantal vormingsactiviteiten, naargelang de fytolicentie die wordt aangevraagd, aan te tonen."},{"id":"e7","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-3b29656c30d8fcd8d5f76907","quote":"minstens eenentwintig jaar oud zijn;"},{"id":"e8","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-3b29656c30d8fcd8d5f76907","quote":"beschikken over een fytolicentie \" Professioneel gebruik \" of \" Distributie/Voorlichting \"."},{"id":"e9","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-3b29656c30d8fcd8d5f76907","quote":"De grondige kennis wordt aangetoond door middel van slagen voor een examen voor de jury, samengesteld uit tenminste :"},{"id":"e10","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e17c5e617a4b56cb2cc30fa5","quote":"Een aanvraag tot een toekenning of een vernieuwing van een fytolicentie wordt gericht aan de Federale overheidsdienst Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu."},{"id":"e11","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e17c5e617a4b56cb2cc30fa5","quote":"de benaming en adres van de onderneming waarvoor de aanvrager de bedrijvigheid uitoefent waarvoor hij een fytolicentie vraagt of voornemens is deze bedrijvigheid uit te oefenen, in voorkomend geval;"},{"id":"e12","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-34a0f060d14d5696b9b7cb32","quote":"een grondige kennis bezitten van de onderwerpen in bijlage 3, rekening houdend met de specifieke taken en verantwoordelijkheden die de bepaalde fytolicentie omvat."},{"id":"e13","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-3b29656c30d8fcd8d5f76907","quote":"Indien het succesvol afgelegde examen langer dan zes jaar voorafgaand aan de aanvraag tot toekenning van een fytolicentie \" Specifiek professioneel gebruik \" werd behaald, dient de aanvrager tevens de deelname aan het in artikel 38 bedoelde aantal vormingsactiviteiten aan te tonen.]1"},{"id":"e14","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e17c5e617a4b56cb2cc30fa5","quote":"de identiteit, leeftijd en woonplaats van de aanvrager;"},{"id":"e15","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e17c5e617a4b56cb2cc30fa5","quote":"het beroep van de aanvrager, in voorkomend geval."},{"id":"e16","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e17c5e617a4b56cb2cc30fa5","quote":"bevat een aanvraag tot een toekenning van een fytolicentie het bewijs dat de aanvrager voldoet aan de voorwaarden bepaald bij de artikels 31 of 32, naargelang de fytolicentie die wordt aangevraagd."},{"id":"e17","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-5284658070b2ae87342e7430","quote":"Een fytolicentie wordt toegekend of vernieuwd door de door de minister gemachtigde ambtenaar."},{"id":"e18","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-5284658070b2ae87342e7430","quote":"Een toekenning of vernieuwing van een fytolicentie \" Specifiek professioneel gebruik \" kan worden beperkt tot :"},{"id":"e19","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-4775b7e2266822a4df13efab","quote":"omvat deelname aan respectievelijk twee, drie, twee, vier en zes vormingsactiviteiten"},{"id":"e20","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-3b29656c30d8fcd8d5f76907","quote":"een ambtenaar van de Federale Overheidsdienst Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu;"},{"id":"e21","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-3b29656c30d8fcd8d5f76907","quote":"een ambtenaar van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg."},{"id":"e22","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-3b29656c30d8fcd8d5f76907","quote":"(1)<KB 2019-02-27/20, art. 11, 002; Inwerkingtreding : 15-04-2019>"},{"id":"e23","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-e17c5e617a4b56cb2cc30fa5","quote":"(1)<KB 2019-02-27/20, art. 13, 002; Inwerkingtreding : 15-04-2019>"}],"actor":{"text":"A person applying for a phytolicence (for a company: each worker who needs one).","evidenceIds":["e1","e10"]},"action":{"text":"To be granted a phytolicence, meet the conditions of art. 31 or art. 32 for the licence applied for and apply to the FPS Public Health with the data of art. 34 § 2 and proof of those conditions (art. 34 §§ 1 to 3).","evidenceIds":["e1","e10","e16"]},"conditions":[{"text":"NP, P1, P2 and P3 licences (art. 31): a natural person, of age, with thorough knowledge of the annex 3 subjects given the tasks and responsibilities of the licence.","evidenceIds":["e1","e2","e3","e12"]},{"text":"For art. 31, the knowledge is shown by passing an exam or obtaining a diploma or certificate covering those subjects; a person who fails the exam may sit it again only after regularly following the basic training of art. 33.","evidenceIds":["e4","e5"]},{"text":"'Specifiek professioneel gebruik' licence (art. 32): a natural person, at least twenty-one, with thorough knowledge of the annex 3 subjects shown by an exam before a jury composed of at least an official of the FPS Public Health, Food Chain Safety and Environment and an official of the FPS Employment, Labour and Social Dialogue, who holds a P2 ('Professioneel gebruik') or P3 ('Distributie/Voorlichting') licence.","evidenceIds":["e7","e8","e9","e20","e21"]},{"text":"If the exam, diploma or certificate (art. 31) or the exam (art. 32) dates from more than six years before the application, the applicant also shows participation in the number of training activities of art. 38 for that licence (two, three, two, four and six for NP, P1, P2s, P2 and P3).","evidenceIds":["e6","e13","e19"]},{"text":"The application contains at least the applicant's identity, age and residence and, where applicable, the name and address of the company for which the applicant works or intends to work, and the applicant's profession (art. 34 § 2).","evidenceIds":["e11","e14","e15"]},{"text":"Grant decision (not an applicant exemption): the official delegated by the minister grants the licence (art. 36 § 1) and, at the authority's discretion, may limit a grant or renewal of a 'Specifiek professioneel gebruik' licence to one or more products reserved to it, a use, a place, a quantity or a duration (art. 36 § 2).","evidenceIds":["e17","e18"]}],"quantities":[{"text":"Minimum age 21 for the 'Specifiek professioneel gebruik' licence; six years as the age of the exam or diploma beyond which training activities must also be shown.","evidenceIds":["e7","e6","e13"]}],"limitations":["Quoted from the Justel consolidation of the royal decree of 19 March 2013 on the sustainable use of plant protection products and adjuvants (source plant-protection-sustainable-use-royal-decree-2013-03-19, Dutch, text updated to 1 July 2025). Justel pages carry no version dates, so the check reports this proposition as UNDATED. The copy also holds 'TOEKOMSTIG RECHT' versions of art. 2 and art. 9/1 from the royal decree of 3 June 2025 (in force 1 January 2026: a definition of sprayers subject to inspection and a 75% drift-reduction minimum); they do not change the articles quoted here, and amendments after 1 July 2025 were not verified.","The abbreviations NP, P1, P2, P2s and P3 are those of the Brussels ordinance of 20 June 2013; the royal decree names the licences in words. Annex 3 (the subjects), art. 33 (basic training) and the exam organisation were not analysed. In Brussels the exams and training are organised under the decree of 31 March 2017 (lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed and the successors of lk-9414c3b6-9096-44a9-bbfe-e0fe263f151c).","Not triggered: the six-year training proof applies only when the exam or diploma is more than six years older than the application; a person who passed the exam last year shows the exam alone. A refusal is notified under art. 39 § 1 (not analysed).","For Flie: an office page could record a worker's licence type and the documents the company holds; Flie files nothing with the FPS and does not decide whether a licence will be granted.","LR5 improvement 2026-12-11: split from the compound record lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d, which two independent reviews found joined eligibility, validity and renewal, change reporting and withdrawal, with different triggers and actors. This record states eligibility for a grant and the application for it (arts. 31, 32, 34 §§ 1 to 3 and 36, the last added); the original keeps its text, evidence and history.","LR5 improvement 2026-12-15: after the independent final review, the art. 32 jury is described with its minimum composition (an official of the FPS Public Health and one of the FPS Employment), and art. 36 is moved from exceptions to conditions as the authority's grant decision and discretionary limitation, not an exemption for the applicant; the minimum age of 21 now cites e7 instead of e8.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d","evidenceIds":["e1"],"note":"Atomic successor for the conditions of a grant and the application for it, which the original combined with renewal, change reporting and withdrawal."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-15","evidenceIds":["e22","e23"],"note":"Rests on the Justel amendment marker(s) of the royal decree of 27 February 2019 (art. 11, on art. 32; art. 13, on art. 34), in force 15 April 2019, the latest change to the wording this record states. The royal decree of 19 March 2013 as a whole started earlier (art. 57), so an earlier version of the rule applied before. An earlier wording may have applied before; its text is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c19b80a5-e68e-4cbc-a7e7-029b1a4847e8

- inputSha256: `7d703e45892c5fff36fdfa2a1735108cc45d0694adb3b013a78bdaad60aaed88`
- dependencyDigests: `{}`
- passages: plant-protection-sustainable-use-royal-decree-2013-03-19/p-939c7717cd1fed9448c3b63a (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-9cd44caf423fc9b4fbfdab3c (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-d65c939148b93528db4d4065 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-cf148bb367c8797c8e17a3fd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c19b80a5-e68e-4cbc-a7e7-029b1a4847e8","kind":"prohibition","title":"Royal decree of 19 March 2013 on the sustainable use of plant protection products, arts. 14 and 15 (Justel text updated to 1 July 2025): products for professional use are sold only to holders of a P2 or P3 licence (products reserved to the 'Specific professional use' licence only to holders of that licence or of a P3 licence); products sold under art. 14 § 1 (not the reserved products) may be collected by an adult acting on the instructions of the P2 or P3 holder, whom the distributor informs of the risks in a signed statement, and who hands them to a P1, P2 or P3 holder or stores them in the art. 28 delivery store","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-9cd44caf423fc9b4fbfdab3c","quote":"Producten voor professioneel gebruik worden uitsluitend verkocht aan houders van een fytolicentie \" Professioneel gebruik \" of \" Distributie/Voorlichting \"."},{"id":"e2","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-9cd44caf423fc9b4fbfdab3c","quote":"uitsluitend verkocht aan houders van een fytolicentie \" Specifiek professioneel gebruik \" of \" Distributie/Voorlichting \"."},{"id":"e3","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-d65c939148b93528db4d4065","quote":"bedoelde producten voor professioneel gebruik mogen worden afgehaald door een meerderjarig persoon, handelend in opdracht van een in artikel 14, "},{"id":"e4","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-d65c939148b93528db4d4065","quote":"De distributeur brengt deze meerderjarige persoon op de hoogte van de gevaren die verbonden zijn aan deze producten voor professioneel gebruik, en van de voorzorgen die bij hun transport en opslag moeten worden in acht genomen. De distributeur legt dit vast in een verklaring die door de meerderjarige persoon wordt ondertekend.]1"},{"id":"e5","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-d65c939148b93528db4d4065","quote":"overhandigt de voornoemde persoon deze aan een houder van een fytolicentie \" Assistent professioneel gebruik \", \" Professioneel gebruik \" of \" Distributie/Voorlichting \" of slaat deze op in het lokaal of de kast zoals bedoeld in artikel 28."},{"id":"e6","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-d65c939148b93528db4d4065","quote":"In voorkomend geval verstuurt de distributeur de factuur naar de in artikel 14, "},{"id":"e7","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-9cd44caf423fc9b4fbfdab3c","quote":"(1)<KB 2019-02-27/20, art. 16, 002; Inwerkingtreding : 15-04-2019>"},{"id":"e8","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-d65c939148b93528db4d4065","quote":"(1)<KB 2019-02-27/20, art. 5, 002; Inwerkingtreding : 15-04-2019>"}],"actor":{"text":"Whoever sells products for professional use (the distributor); for collection, also the adult who collects on behalf of the licence holder.","evidenceIds":["e1","e4"]},"action":{"text":"Sell products for professional use only to holders of a 'Professioneel gebruik' (P2) or 'Distributie/Voorlichting' (P3) licence (art. 14 § 1).","evidenceIds":["e1"]},"conditions":[{"text":"Products whose authorisation reserves use to the 'Specifiek professioneel gebruik' licence are sold only to holders of that licence or of a 'Distributie/Voorlichting' licence (art. 14 § 2, derogating from § 1).","evidenceIds":["e2"]},{"text":"Products sold under art. 14 § 1 may be collected by an adult acting on the instructions of the P2 or P3 holder; the distributor informs that person of the risks of the products and the precautions for transport and storage, recorded in a statement signed by that person (art. 15 § 1).","evidenceIds":["e3","e4"]},{"text":"Where applicable, the distributor sends the invoice to the person or company for whom the art. 14 § 1 licence holder buys the products (art. 15 § 1, third sentence); this is the distributor's step, separate from the collector's.","evidenceIds":["e6"]},{"text":"The person who collected the products hands them to a P1, P2 or P3 holder or stores them in the room or cabinet of art. 28 (art. 15 § 2).","evidenceIds":["e5"]}],"limitations":["Quoted from the Justel consolidation of the royal decree of 19 March 2013 on the sustainable use of plant protection products and adjuvants (source plant-protection-sustainable-use-royal-decree-2013-03-19, Dutch, text updated to 1 July 2025). Justel pages carry no version dates, so the check reports this proposition as UNDATED. The copy also holds 'TOEKOMSTIG RECHT' versions of art. 2 and art. 9/1 from the royal decree of 3 June 2025 (in force 1 January 2026: a definition of sprayers subject to inspection and a 75% drift-reduction minimum); they do not change the articles quoted here, and amendments after 1 July 2025 were not verified.","Distributors' other duties in the decree were not read for this proposition.","Not triggered: a construction company that buys only products authorised for non-professional use is not restricted by art. 14; the restriction binds the seller, and a company buying products for professional use needs a P2 or P3 holder as buyer or principal of the collector.","For Flie: a company could note which P2 or P3 holder buys or orders collection of products for professional use; Flie does not check sales.","LR5 improvement 2026-12-11: split from the compound record lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b, which two independent reviews found joined duties of different actors (the professional user's licence duty, the P2 or P3 holder's authority relationship with P1 holders, and the seller's sales restriction). This record states the sales restriction of art. 14 and the collection rules of art. 15, which the original stored as a condition of the licence duty of users; the original keeps its text, evidence and history.","LR5 improvement 2026-12-11: title corrected. It suggested that products reserved to the 'Specifiek professioneel gebruik' licence (art. 14 § 2) may also be collected by an adult without a licence; art. 15 § 1 allows collection only of 'de in artikel 14, § 1, bedoelde producten' on the instructions of 'een in artikel 14, § 1, bedoelde houder' (P2 or P3), as the conditions already stated.","LR5 improvement 2026-12-11: linked distributor duties not stated in this record: art. 16 (p-cf148bb367c8797c8e17a3fd) requires the distributor to make sure that the buyer holds the art. 14 qualification, and art. 17 (p-ac64a7b6134e62ff2364f4a3) requires it to record at each sale the date, product name and quantity, the licence holder's identity and licence number, the company for which the holder buys where applicable, and the identity and signed statement of the art. 15 collector, kept for the period set by the regulation and shown to the inspector on request.","LR5 improvement 2026-12-11: the collector's art. 15 § 2 duty (hand the products to a P1, P2 or P3 holder or store them in the art. 28 room or cabinet) binds a different actor from the seller and is kept here only as the closing step of the collection arrangement that art. 15 § 1 permits as a modality of a sale under art. 14 § 1; it applies only when products are collected under § 1 ('In voorkomend geval ... door een in paragraaf 1 bedoelde meerderjarig persoon'). It is not a separate executable rule; a future record that needs it on its own should split it out.","LR5 improvement 2026-12-15: after the independent final review, the conditional invoicing step of art. 15 § 1 ('In voorkomend geval verstuurt de distributeur de factuur ...') is stated as a condition of the distributor, not as a permission left unanalysed; seller and collector stay distinct actors, and art. 15 still covers only products of art. 14 § 1, not the reserved products of § 2.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b","evidenceIds":["e1"],"note":"Atomic successor for the seller's sales restriction (art. 14), which the original stored as a condition of the user's licence duty; art. 15 added."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-15","evidenceIds":["e7","e8"],"note":"Rests on the Justel amendment marker(s) of the royal decree of 27 February 2019 (arts. 16 and 5, on arts. 14 and 15), in force 15 April 2019, the latest change to the wording this record states. Under art. 57 of the royal decree of 19 March 2013 these articles first applied from 25 November 2015. An earlier wording may have applied before; its text is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-df3eb193-1062-4d05-a58a-60b12efc2ff6

- inputSha256: `a13e579b8efd6139109a05debb8a85b22f728c91808b6f5fbd5c039675147715`
- dependencyDigests: `{}`
- passages: plant-protection-sustainable-use-royal-decree-2013-03-19/p-112e958d123bfbf6fdbf20b0 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-1dac543f03a668e62a3d844b (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-4ff4f1b7f73bf156b0f06d4a (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-f49c1344034bc5e67204fb94 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-29e2627cbdd6553b8d565e67 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-c5c90a63552db5ca5d966da3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df3eb193-1062-4d05-a58a-60b12efc2ff6","kind":"obligation","title":"Royal decree of 19 March 2013 on the sustainable use of plant protection products, art. 25 (Justel text updated to 1 July 2025): professional users regularly calibrate and technically check the equipment they use to apply plant protection products and adjuvants; the text sets no interval","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-1dac543f03a668e62a3d844b","quote":"Professionele gebruikers voeren regelmatig kalibraties en technische controles uit aan de apparatuur voor de toepassing van producten."},{"id":"e2","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-29e2627cbdd6553b8d565e67","quote":"De artikelen 12 tot en met 30, de artikelen 40 tot en met 44, en de artikelen 46 en 47 treden in werking op 25 november 2015."}],"actor":{"text":"Professional users of products (plant protection products and adjuvants).","evidenceIds":["e1"]},"action":{"text":"Regularly carry out calibrations and technical checks of the equipment used to apply products.","evidenceIds":["e1"]},"timing":[{"text":"'Regelmatig' (regularly); no interval is set in art. 25.","evidenceIds":["e1"]}],"limitations":["Quoted from the Justel consolidation of the royal decree of 19 March 2013 on the sustainable use of plant protection products and adjuvants (source plant-protection-sustainable-use-royal-decree-2013-03-19, Dutch, text updated to 1 July 2025). Justel pages carry no version dates, so the check reports this proposition as UNDATED. The copy also holds 'TOEKOMSTIG RECHT' versions of art. 2 and art. 9/1 from the royal decree of 3 June 2025 (in force 1 January 2026: a definition of sprayers subject to inspection and a 75% drift-reduction minimum); they do not change the articles quoted here, and amendments after 1 July 2025 were not verified.","The compulsory inspection of sprayers is governed by the royal decree of 13 March 2011 (cited in art. 40 § 1, 5°), which was not read; neither was the future art. 2 definition of sprayers subject to inspection (royal decree of 3 June 2025). Art. 25 does not say who may carry out the checks or how they are recorded.","Not triggered: a company that applies no products with application equipment has nothing to calibrate under art. 25.","For Flie: a company could record the dates of its own calibrations and checks of spraying equipment; Flie does not decide what 'regularly' means.","LR5 improvement 2026-12-11: split from the compound record lk-1496ae6b-3eb7-4a2f-98ef-ce9afb892b0b, which two independent reviews found joined three independently amendable obligations (storage, arts. 27 to 29; registers, art. 24; calibration, art. 25). This record states the calibration and technical-check duty of art. 25; the original keeps its text, evidence and history.","LR5 improvement 2026-12-15: after the independent final review: art. 25 sets no interval, and none is inferred. It is distinct from the compulsory inspection of sprayers (royal decree of 13 March 2011, not read) and from the future art. 9/1 of the decree (royal decree of 3 June 2025, in force 1 January 2026: a minimum drift reduction of seventy-five percent in the cases of art. 8, 3° and 4°, with which every sprayer subject to inspection complies), which concern inspection and drift reduction, not calibration. Amendments to art. 25 after the 1 July 2025 consolidation were not verified.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1496ae6b-3eb7-4a2f-98ef-ce9afb892b0b","evidenceIds":["e1"],"note":"Atomic successor for the calibration duty of art. 25, which the original combined with storage and registers."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-11-25","evidenceIds":["e2"],"note":"Royal decree of 19 March 2013, art. 57: arts. 12 to 30 enter into force on 25 November 2015. Art. 25 shows no amendment marker in the archived consolidation."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-cao-2022-05-12-basic-safety p-b14f8248f188cd10de314836 (context by lk-c1325838-7886-4c24-b5df-cbf601f3c681, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### pc124-cao-2022-05-12-basic-safety p-069cab15d631b3b09edfecee (cited by lk-c1325838-7886-4c24-b5df-cbf601f3c681, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### pc124-cao-2022-05-12-basic-safety p-96e3f835cf084d42042268c6 (context by lk-c1325838-7886-4c24-b5df-cbf601f3c681, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### pc124-cao-2023-09-14-basic-safety p-99c5c84c755036d3a3a3e8ba (cited by lk-c1325838-7886-4c24-b5df-cbf601f3c681, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Artikel 4. § 1. In artikel 6 van de cao van 12 mei Article 4. § 1. La 3ème boule de l'article 6 de la cet
2022 wordt 3de bullet vervangen door volgende du 12 mai 2022 est remplacé par la disposition
bepaling: suivante:
.. "ze in de afgelopen 10 jaar ten minste 5 jaar Il "qu'ils ont au moins 5 ans d'expérience dans
ervaring in de bouwsector hebben opgedaan, le secteur de la construction dans les 10
of". dernières années, ou".
Wijziging cao basisveiligheidsopleidingen-CAO - 14/09/2023 - CCT -Modification cet formations sécurité base- 1
```

### pc124-cao-2023-09-14-basic-safety p-ed1ad95963db515084fc936c (cited by lk-c1325838-7886-4c24-b5df-cbf601f3c681, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### pc124-cao-2023-09-14-basic-safety p-2726273ffb67ef35f507dc50 (cited by lk-c1325838-7886-4c24-b5df-cbf601f3c681, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
§ 2. Eerste lid van artikel8 vervalt op 15 april 2023. § 2. L'alinéa premier de l'article 8 cesse d'être en
vigueur le 15 avril 2023.
```

### pc124-cao-2023-09-14-basic-safety p-4e9883341f0130ad1473d921 (cited by lk-c1325838-7886-4c24-b5df-cbf601f3c681, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### pc124-cao-2023-09-14-basic-safety p-5333735d7b5b1e64ac8aee04 (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Neerlegging-Dépôt: 18/10/2023
RegisL-Enregistr.: 31/10/2023
W: 183496/CO/124
PARITAIR COMITE VOOR HET BOUWBEDRIJF COMMISSION PARITAIRE DE LA CONSTRUCTION
CAO van 14 september 2023 CCT du 14 septembre 2023
Wijziging van de cao van 12 mei 2022 over de Modification de la CCT du 12 mai 2022 sur les
basisveiligheidsopleidingen formations à la sécurité de base
Artikell. Deze collectieve arbeidsovereenkomst is Article 1er• Cette convention collective de travail
van toepassing op de werkgevers van de s'applique aux employeurs des entreprises
ondernemingen die onder het Paritair Comité voor ressortissant à la Commission paritaire de la
het Bouwbedrijfressorteren en op de arbeiders die construction et aux ouvriers qu'ils occupent.
zij tewerkstellen.
In deze CAO verstaat men onder: Dans cette CCT, on entend par:
• arbeiders: de arbeiders en arbeidsters; .. ouvriers: les ouvriers et les ouvrières;
• Constructiv: het fonds voor bestaanszekerheid Il Constructiv: le fonds de sécurité d'existence
opgericht voor de bouwsector (PC 124). institué pour le secteur de la construction (CP
124).
Artikel2. Deze overeenkomst heeft tot doel de cao Article 2. Cette convention a pour but de modifier
van 12 mei 2022 over de basisveiligheidsoplei- la cet du 12 mai 2022 sur les formations à la
dingen te wijzigen (registratienummer sécurité de base (numéro d'enregistrement
```

### pc124-cao-2023-09-14-basic-safety p-7442816d555ebd4f062826e5 (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### pc124-cao-2022-05-12-basic-safety p-7e145d9c047ccaa6c8c68ecc (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
organiseren, richt zich tot een opleidingscentrum base en interne s'adresse à un centre de formation
erkend door het Beheerscomité bedoeld bij artikel agréé par le Comité de gestion visé à l'article 23
23 van de statuten van Constructiv. des statuts de Constructiv.
Afdeling 4. Vrijstellingen - gelijkstellingen en Section 4. Dispenses - équivalences et
assimilaties assimilations
```

### pc124-cao-2022-05-12-basic-safety p-a3992c388a5891f083792ca6 (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### pc124-cao-2022-05-12-basic-safety p-8a99ee7ae640a11384c9d707 (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
december 2014 tot vaststelling van de du 4 décembre 2014 fixant les conditions et les
voorwaarden en modaliteiten van de modalités du travail intérimaire dans la
uitzendarbeid in het bouwbedrijf (registratienr. construction (n° d'enregistrement
125614/CO/124). 125614/CO/124).
```

### pc124-cao-2023-09-14-basic-safety p-50257cbc9555c43d957381b9 (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Artikel 3. Artikei 4 van de cao van 12 mei 2022 Article 3. L'article 4 de la cet du 12 mai 2022 est
wordt door volgende bepaling vervolledigd: complété par l'alinéa suivant:
"Conform artikel 50quater van het koninklijk "Conformément à l'article 50quater de l'arrêté
besluit van 25 januari 2001, moeten de door vorige royal du 25 janvier 2001, les centres de formation
lid geviseerde opleidingscentra een visés à l'alinéa précédent doivent aussi appliquer
kwaliteitsborgingssysteem toepassen." un système de contrôle de la qualité."
```

### pc124-cao-2022-05-12-basic-safety p-3fdb61c5a1b7c6be3241d7f8 (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Artikel 7. § 1. Wanneer de basisveiligheidsoplei- Article 7. § 1er. Lorsque la formation à la sécurité
ding in een ander EU-land is gevolgd, wordt deze de base a été suivie dans un autre pays de l'Union
gelijkgesteld met de in het kader van deze européenne, elle est assimilée aux formations
overeenkomst georganiseerde opleiding indien organisées par cette convention lorsqu'elle a donné
deze heeft geleid tot een geldig VCA-certificaat en lieu à une attestation VCA en cours de validité et
daarvan een bewijs wordt voorgelegd. que la preuve en est apportée.
```

### pc124-cao-2022-05-12-basic-safety p-39892f31937d369241507dfc (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### royal-decree-2001-01-25 p-919cede66e6cf5a677f21423 (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### royal-decree-2001-01-25 p-7d9f59110285e28a51b491d7 (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de
bouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een
tijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel
degelijk hebben ontvangen en begrepen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### pc124-basic-safety-cao-binding-2024-02-21 p-cbf01bad75754215a5b5da84 (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### pc124-basic-safety-cao-binding-2024-02-21 p-f0e70de9983ded90a29997a0 (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 september 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen.
```

### pc124-basic-safety-cao-binding-2024-02-21 p-e8e6fbefd4eaab90e1499abd (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### pc124-basic-safety-cao-binding-2024-02-21 p-d44663b779870467cbc263ea (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### pc124-basic-safety-cao-binding-2024-02-21 p-dad394501340f0f18b9483f7 (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Art. 6. Artikel 14 van de voormelde collectieve arbeidsovereenkomst van 12 mei 2002 wordt vervangen door de volgende bepaling :
"Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv wordt belast met een evaluatie om de 2 jaar van de toepassing van deze overeenkomst en van de opleidingen die door deze overeenkomst worden georganiseerd.".
```

### pc124-basic-safety-cao-binding-2024-02-21 p-bc4991cfb8ef381c0eb2008e (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Art. 7. Deze overeenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 15 april 2023. Zij is onderworpen aan dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 21 februari 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-basic-safety-cao-binding-2024-02-21 p-6fe461a171376d6f6283c0a6 (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15, lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15, lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15, lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-agency-work-binding-2015-10-26 p-b8253394cb8ee94ef9ec5fbd (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Art. 2. Deze collectieve arbeidsovereenkomst stelt de voorwaarden en de modaliteiten vast waarbij uitzendarbeid in het bouwbedrijf toegelaten is en bepaalt de voorwaarden waaraan de gebruikers moeten voldoen.
```

### pc124-agency-work-binding-2015-10-26 p-502fe3da9537254ce449a857 (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### pc124-agency-work-binding-2015-10-26 p-b17925d98682f03f4cfb403c (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
§ 1. De vervanging van een werkonbekwame vaste arbeider
```

### pc124-agency-work-binding-2015-10-26 p-f5954f81477001ba9dd045d4 (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Art. 17. Deze collectieve arbeidsovereenkomst vervangt deze van 24 juni 2005, gesloten in het Paritair Comité voor het bouwbedrijf, houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 76243/CO/124) en deze van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 24 juni 2005 houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 116030/CO/124).
Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur.
Zij kan door elk van de ondertekenende partijen worden opgezegd mits inachtneming van een opzeggingstermijn van 12 maanden bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 oktober 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-agency-work-binding-2015-10-26 p-ef84c562e88cba7c27aa44d6 (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### pc124-agency-work-binding-2015-10-26 p-678d0f38b769f0c626480bac (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Art. 16. Het Paritair Comité voor het bouwbedrijf dient jaarlijks het activiteitenverslag, opgesteld door de uitzendkantoren, te ontvangen. Deze verslagen dienen als basis voor de evaluatie van de uitzendarbeid bouw.
Het Paritair Comité voor het bouwbedrijf zal de uitzendarbeid in de bouwsector evalueren.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-cao-2026-03-19-safety-refresher p-0a46e497f255a8a6d76c7e5d (cited by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Vervolgens moeten zij elke 10 jaar een nieuwe leur entrée dans le secteur. Ils doivent ensuite
suivre tous les 10 ans une nouvelle remise à
Opfrissing basisveiligheidsopleiding - cao -19/03/2026 - CCT - Remise à jour formation à la sécurité de base - 2
verplichte opfrissing van de (basis) jour obligatoire de la formation (de base) en
veiligheidsopleiding volgen. sécurité.
```

### pc124-cao-2026-03-19-safety-refresher p-0de4de82c43787c4fa7cfe2a (cited by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
§ 4. Het behalen van een nieuw VCA-diploma § 4. L'obtentiond'un nouveau diplôme VCA est
geldt eveneens als alternatief voor de verplichte également une alternative valable à la remise à
opfrissing van de (basis)veiligheidsopleiding jour obligatoire de la formation (de base) en
bedoeld in dit hoofdstuk. sécurité visée par le présent chapitre.
Artikel11/2. § 1. De in artikel 11/1 van deze "Article 11/2. § 1. La formation de recyclage
overeenkomst bedoelde herhalingsopleiding visée à l'article 11/1 de cette convention aura
duurt minstens 8 uur. Ze zal voor de helft une durée d'au moins 8 heures. Elle sera
worden gewijd aan de opfrissing van de consacrée pour moitié à la remise à jour des
belangrijkste algemene preventiemaatregelen mesures générales de prévention les plus
en voor de andere helft aan thema's die zijn importantes et pour l'autre moitié à des thèmes
opgenomen in de welzijnswetgeving of te maken qui sont repris dans la législation sur le bien-
hebben met de risico's van het specifiek être ou qui sont liés aux risques de la
uitgeoefende beroep. profession spécifiquement exercée."
```

### pc124-cao-2026-03-19-safety-refresher p-0456e8ae4afacef362f6435f (cited by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
§ 2. Het beheerscomité bedoeld in artikel23 van § 2. Le comité de gestion visé à l'article 23 des
de statuten van Constructiv, op advies van zijn statuts de Constructiv, sur avis de son groupe
technische stuurgroep, is verantwoordelijk voor de pilotage technique, est chargé d'élaborer le
het opstellen van de inhoud van een half contenu d'une demi-journée de ce cours de
dagdeel van deze opfrissingscursus en kunnen remise à niveau et peuvent développer
verschillende leerinhouden in functie van différents contenus de formation en fonction
subsectoren ontwikkelen. Onder subsectoren des sous-secteurs. Par sous-secteurs, il y a lieu
worden verstaan de activiteiten die worden d'entendre les activités énumérées à l'article 9
opgesomd in artikel 9 van deze overeenkomst. de la présente convention. Le comité de
Het beheerscomité bedoeld in artikel 23 van de gestion visé à l'article 23 des statuts de
statuten van Constructiv kan als nodig andere Constructiv peut si nécessaire rajouter
act~~e~entoevoegen. d'autres activités.
Artlkel 11/3. Het beheerscomité bedoeld in Article 11/3. Le comité de gestion vise a
```

### pc124-cao-2026-03-19-safety-refresher p-5de3a6555acf30cc909a9f7a (cited by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
artikel 23 van de statuten van Constructiv is l'article 23 des statuts de Constructiv est
belast met de taak om te analyseren hoe chargé d'analyser comment les travailleurs
gedetacheerde werknemers kunnen worden détachés peuvent être intégrés dans cette
geïntegreerd in deze verplichte bijscholings- of formation complémentaire ou de remise à
opfrissingscursus." niveau obligatoire."
Artlkel 5. Deze overeenkomst wordt gesloten Article 5. Cette convention est conclue pour
voor onbepaalde duur. Zij treedt in werking op une durée indéterminée. Elle entre en vigueur
1 april 2026. Zij is onderworpen aan dezelfde le 1er avril 2026. Elle est soumise aux mêmes
opzeggingsmodaliteiten als de collectieve modalités de dénonciation que la convention
arbeidsovereenkomst die zij wijzigt. collective de travail qu'elle modifie.
Opfrissing basisveiligheidsopleiding - cao - 19/03/2026 - CCT - Remise à jour formation à la sécurité de base 3
```

### pc124-safety-cao-binding-2026-09-03 p-580f556e467b26436cc9acf9 (context by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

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

### pc124-safety-cao-binding-2026-09-03 p-0ab7eb48116467c2e3840ec6 (cited by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen.
```

### pc124-safety-cao-binding-2026-09-03 p-a794b47587c4b1359a0ba1e0 (context by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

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

### pc124-safety-cao-binding-2026-09-03 p-09950557de83032859c83924 (cited by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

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

### pc124-safety-cao-binding-2026-09-03 p-5dabd3bbccf46c2a792afb9f (context by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Art. 11/3. Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv is belast met de taak om te analyseren hoe gedetacheerde werknemers kunnen worden geïntegreerd in deze verplichte bijscholings- of opfrissingscursus.".
```

### pc124-safety-cao-binding-2026-09-03 p-c5490138f5b76d2b59951341 (cited by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Art. 5. Deze overeenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 1 april 2026. Zij is onderworpen aan dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 3 september 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-safety-cao-binding-2026-09-03 p-49ad5a807ce57d98bbe5bb28 (context by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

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

### pc124-cao-2026-03-19-safety-refresher p-c9c1dbb72ed187b97a391bc1 (context by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
bestaanszekerheid opgericht voor de d'existence institué pour le secteur de la
bouwsector (PC 124). construction (CP 124).
Artikel2. § 1. Deze overeenkomst heeft tot doel Article 2. § 1er• Cette convention a pour but de
de collectieve arbeidsovereenkomst van 12 mei modifier la convention collective de travail du
2022 over de basisveiligheidsopleidingen te 12 mai 2022 sur les formations de base en
wijzigen (registratienummer 174204/CO/124) sécurité de base (numéro d'enregistrement
om daarin een nieuwe verplichting op te nemen 174204/CO/ 124) afin d'y intégrer une nouvelle
tot opfrissing van de basisveiligheidsopleiding obligation de remise à niveau de la formation
zoals geregeld in deze collectieve de base en sécurité organisée par cette
arbeidsovereenkomst van 12 mei 2022. convention collective de travail du 12 mai 2022.
```

### pc124-cao-2026-03-19-safety-refresher p-38c8db9108822a7fc4463fa5 (cited by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
§ 2. Deze overeenkomst is gesloten § 2. Cette convention est conclue en exécution
overeenkomstig de wet van 4 augustus 1996 de la loi du 4 août 1996 relative au bien-être des
betreffende het welzijn van de werknemers bij travailleurs lors de l'exécution de leurtravail, loi
de uitvoering van hun werk, die de kaderrichtlijn qui transpose en droit belge de la directive
89/391/EEG van de Raad van 12 juni 1989 cadre 89/391/CEE du Conseil du 12 juin 1989
betreffende de tenuitvoerlegging van concernant la mise en œuvre des mesures
maatregelen ter bevordering van de verbetering visant à promouvoir l'amélioration de la
van de veiligheid en de gezondheid van de sécurité et de la santé des travailleurs au
werknemers op het werk, in Belgisch recht travail.
omzet.
Opfrissing basisveiligheidsopleiding cao - 19/03/2026 - CCT - Remise à jour formation à la sécurité de base-1
Artil<el3. Een nieuw hoctdstuk 4bis met de titel Article 3. Un nouveau Chapitre 4bis intitulé
"Verplichte opfrissing van de « Remise à jour obligatoire de la formation (de
(basis)veiligheidsopleiding" wordt tcegevoegd base) en sécurité » est ajouté dans la
aan de bovengenoemde collectieve convention collective de travail précitée du 12
arbeidsovereenkomst van 12 mei 2022. mai 2022.
Artil<el4. In dit nieuwe hoofdstuk 4bis worden Article 4. Dans ce nouveau Chapitre 4bis, les
de artikelen 11/1, 11/2 en 11/3 toegevoegd, die articles 11/1, 11/2 et 11/3 sont ajoutés, rédigés
als volgt luiden: comme suit:
"Artil<el 11/1. § 1. Vanaf 1 april 2026 zijn de "Article 11/1. § 1. A partir du 1er avril 2026, les
```

### pc124-cao-2026-03-19-safety-refresher p-eb5fee3748cd0d2f04168e9f (cited by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
arbeiders bedoeld in artikel 1 van deze ouvriers visés à l'article 1er de cette convention
collectieve overeenkomst verplicht orn, naar collective sont tenus, à l'instar du
analogie met de verplichte hernieuwing van renouvellement obligatoire des diplômes VCA,
VCA-diploma's, een opfrissing van de de suivre une remise à jour de la formation (de
(basis)veiligheidsopleiding te volgen. base) en sécurité.
```

### pc124-cao-2026-03-19-safety-refresher p-5493d6dd668d969204b44ab9 (cited by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
§ 2. Deze verplichte opfrissing van de § 2. Cette remise a Jour obligatoire de la
(basis)veiligheidsopleiding moet elke 10 jaar formation (de base) en sécurité doit avoir lieu
plaatsvinden. De eerste maal 10 jaar nadat de tous les 10 ans. La première fois 10 ans après
verplichte basisopleiding op het gebied van que la formation de base obligatoire en matière
veiligheid is gevolgd. Deze termijn van 10 jaar de sécurité a été suivie. Ce délai de 10 ans
gaat in op de datum die vermeld staat op het prend cours à la date figurant sur l'attestation
attest dat is afgegeven bij het volgen van de délivrée lors du suivi de la formation de base en
basisveiligheidsopleiding bedoeld in sécurité visée par le Chapitre 2 de cette
hoofdstuk 2 van deze collectieve arbeids- convention collective de travail. Ensuite, tous
overeenkomst. Vervolgens moet elke 10 jaar les 10 ans, une nouvelle remise à jour
een nieuwe verplichte opfrissing van de obligatoire de la formation (de base) en
(basis)veiligheidsopleiding gevolgd worden. sécurité doit être suivie.
```

### pc124-cao-2026-03-19-safety-refresher p-9e1d23ab0625e152f92765f6 (cited by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
§ 3. Het volgen van een verplichte opfrissing van § 3. La remise à jour obligatoire de la formation
de (basis)veiligheidsopleiding geldt ook voor de (de base) en sécurité s'applique également aux
arbeiders bedoeld in artikel 1 van deze ouvriers visés à l'article 1er de cette convention
overeenkomst die overeenkomstig artikel 6 collective de travail qui, conformément à
voldoen aan de verplichting een l'article 6, répondent à l'obligation d'avoir suivi
basisveiligheidsopleiding te hebben gevolgd. une formation de base en sécurité.
Voor de arbeiders bedoeld in het 1e lid van deze Pour les ouvriers visés à l'alinéa 1er de ce
paragraaf die vcor 1 april 2026 in de sector zijn paragraphe qui sont entrés dans le secteur
getreden moet de eerste verplichte opfrissing avant le 1er avril 2026, la première remise à jour
van de (basis) veiligheidsopleiding uiterlijk op 31 obligatoire de la formation (de base) en
december 2035 plaatsvinden. Vervolgens sécurité doit avoir lieu au plus tard le 31
moeten zij elke 10 jaar een nieuwe verplichte décembre 2035. Ils doivent ensuite suivre tous
opfrissing van de (basis) veiligheidsopleiding les 10 ans une nouvelle remise à jour
volgen. obligatoire de la formation (de base) en
sécurité.
Voor de arbeiders bedoeld in het 1e lid van deze Pour les ouvriers vises à l'alinéa 'l " de ce
paragraaf die na 31 maart 2026 in de sector paragraphe qui entrent dans le secteur après le
treden moeten een eerste verplichte opfrissing 31 mars 2026, la première remise à jour
van de (basis) veiligheidsopleiding plaatsvinden obligatoire de la formation (de base) en
uiterlijk 10 jaar na hun intrede in de sector. sécurité doit avoir lieu au plus tard 10 ans après
```

### pc124-cao-2022-05-12-basic-safety p-08c5b326d37ea8a81584a5f9 (cited by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Neerlegging-Dépôt: 20/05/2022
Regist.-Enregistr.: 18/07/2022
W: 174204/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 12 mei 2022 CCT du 12 mai 2022
Basisveiligheidsopleidingen Formations à la sécurité de base
Hoofdstuk 1 - Toepassingsgebied Chapitre 1er - Champ d'application
Artikel1. Deze collectieve arbeidsovereenkomst is Article 1er. Cette convention collective de travail
van toepassing op de werkgevers van de s'applique aux employeurs des entreprises
ondernemingen die onder het Paritair Comité voor ressortissant à la Commission paritaire de la
het Bouwbedrijf ressorteren en op de arbeiders die construction et aux ouvriers qu'ils occupent.
zij tewerkstellen.
In deze CAO verstaat men onder: Dans cette CCT, on entend par:
• arbeiders: de arbeiders en arbeidsters; • ouvriers: les ouvriers et les ouvrières;
• Constructiv: het fonds voor bestaanszekerheid • Constructiv: le fonds de sécurité d'existence
opgericht voor de bouwsector (PC 124). institué pour le secteur de la construction (CP
124).
```

### pc124-cao-2022-05-12-basic-safety p-91124188e214001beb8fd084 (context by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Artikel 2. § 1. Deze overeenkomst heeft tot doel de Article 2. § 1er. Cette convention a pour but de
bijzondere regelgevingsbepalingen vast te stellen fixer les dispositions réglementaires particulières
betreffende de basisveiligheidsopleidingen voor de relatives aux formations à la sécurité de base pour
arbeiders bedoeld bij artikel 1 van deze les ouvriers visés à l'article 1er de cette convention.
overeenkomst.
```

### pc124-economic-unemployment-royal-decree-2010 p-6970cae28ef32fd25596e58c (context by lk-0690b856-e4bd-4894-867a-9ff050e5a16c, lk-641b22c9-7d03-4991-a69d-6d2168c6e1d7)

```text
Tekst
```

### pc124-economic-unemployment-royal-decree-2010 p-9caaef7af09dd9cb99d5bb2b (cited by lk-0690b856-e4bd-4894-867a-9ff050e5a16c, lk-641b22c9-7d03-4991-a69d-6d2168c6e1d7, lk-742b6ea0-c85c-451b-a551-3b5b56f56587, lk-a6280b58-3113-428d-9920-2a4757b43f3b)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
```

### pc124-economic-unemployment-royal-decree-2010 p-5f875f1ea355f55e1ae571d2 (cited by lk-0690b856-e4bd-4894-867a-9ff050e5a16c, lk-641b22c9-7d03-4991-a69d-6d2168c6e1d7, lk-742b6ea0-c85c-451b-a551-3b5b56f56587, lk-8635ea07-6f3a-409a-822e-9314a02154ac, lk-a6280b58-3113-428d-9920-2a4757b43f3b)

```text
Art. 2. Bij gebrek aan werk wegens economische oorzaken, mag de uitvoering van de arbeidsovereenkomst voor werklieden volledig worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd, mits er kennisgeving wordt gedaan, hetzij door aanplakking van een bericht, wanneer alle werklieden van de onderneming of van een bouwplaats collectief werkloos worden gesteld, hetzij door overhandiging aan de werkman van een geschrift, wanneer slechts een gedeelte van de werklieden van de onderneming of van een bepaalde bouwplaats werkloos worden gesteld.
Het geschrift wordt per post verstuurd aan de werkman, die wegens gerechtvaardigde afwezigheid geen kennis kon nemen van het bericht, of het geschrift niet in ontvangst kon nemen.
In geval van volledige schorsing van de uitvoering van de arbeidsovereenkomst, moet de kennisgeving ten laatste vier werkdagen op voorhand gebeuren, opdat de schorsing de vijfde dag kan beginnen lopen.
In geval van invoering van een regeling van gedeeltelijke arbeid moet de kennisgeving ten minste zeven dagen vooraf gebeuren, de dag van de aanplakking niet inbegrepen.
```

### rva-infoblad-e21-construction-economic p-32cbec45529fd8e9af412372 (context by lk-0690b856-e4bd-4894-867a-9ff050e5a16c)

```text
Kan de arbeidsovereenkomst beëindigd worden tijdens de schorsing?
De arbeider heeft het recht zijn arbeidsovereenkomst zonder opzegging te beëindigen tijdens een lopende periode van schorsing van zijn arbeidsovereenkomst wegens werkgebrek (volledige schorsing of regeling van gedeeltelijke arbeid). Voorwaarde is dat de schorsing reeds effectief is ingegaan. Indien de arbeider zijn opzeg gegeven heeft vóór de aanvang van de schorsing, loopt de opzeggingstermijn verder tijdens de schorsing.
Indien u de opzeg geeft aan de arbeider voor of tijdens de schorsing, stopt de opzeggingstermijn te lopen tijdens de schorsing.
Normale inactiviteitsperiodes (bv. het weekend of gewone inactiviteitsdagen bij deeltijdse tewerkstelling) werken slechts verlengend indien ze voorafgegaan en gevolgd worden door tijdelijke werkloosheid ingevolge werkgebrek.
Bv. u voert een regeling van volledige schorsing in voor één week. De opzeggingstermijn van de arbeider wordt verlengd met 5 dagen (en niet met 7 dagen);
```

### rva-infoblad-e21-construction-economic p-1975136a24302829b5c280c6 (cited by lk-0690b856-e4bd-4894-867a-9ff050e5a16c)

```text
Welke formaliteiten moet u vervullen OP HET EINDE van de periode van tijdelijke werkloosheid ?
Als het werk normaal kan worden hervat, hoeft u niets te doen.
Als er nog steeds een gebrek is aan werk, kunt u een nieuwe regeling aanvragen, rekening houdend met de volgende zaken:
```

### rva-infoblad-e21-construction-economic p-fe98225187c2166cd187ef44 (cited by lk-0690b856-e4bd-4894-867a-9ff050e5a16c, lk-641b22c9-7d03-4991-a69d-6d2168c6e1d7)

```text
De maximumduur van 4 weken of 3 maanden werd bereikt:
U moet eerst gedurende een volledige werkweek de volledige arbeidsregeling terug invoeren vooraleer u een nieuwe regeling (dezelfde of een andere) kunt invoeren.
```

### rva-infoblad-e21-construction-economic p-c951b3ea754e0deebe715131 (cited by lk-0690b856-e4bd-4894-867a-9ff050e5a16c, lk-641b22c9-7d03-4991-a69d-6d2168c6e1d7)

```text
De maximumduur van 4 weken of 3 maanden werd niet bereikt:
Een verlenging is mogelijk tot de toegelaten maximumduur.
Aangezien het gaat om werkloosheid die nog niet aangekondigd was, moet u daarvoor een nieuwe tijdige mededeling versturen.
Voorbeeld: u deelt een volledige schorsing mee van 2 weken. U kunt nog een volledige schorsing voor twee weken aanvragen, de vijfde week is een verplichte werkweek.
```

### rva-infoblad-e21-construction-economic p-42619382434cd9ab831386a3 (cited by lk-0690b856-e4bd-4894-867a-9ff050e5a16c, lk-641b22c9-7d03-4991-a69d-6d2168c6e1d7)

```text
Het betreft een regeling waarvoor geen maximumduur geldt:
Indien u een nieuwe tijdige mededeling verstuurt, kunt u een nieuwe regeling (ongeacht welke) invoeren.
Voorbeeld: u hebt een kleine schorsing aangekondigd voor 12 maanden. Na afloop daarvan kunt u aansluitend een nieuwe regeling van kleine schorsing aanvragen voor 12 maanden.
```

### rva-infoblad-e21-construction-economic p-e2beb41e3c7d6a06c1d4bfdd (context by lk-0690b856-e4bd-4894-867a-9ff050e5a16c)

```text
Wat indien u de mededelingen niet, voortijdig of laattijdig verstuurd heeft aan de RVA?
Zowel de voorafgaandelijke mededeling als de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag moeten tijdig aan de RVA worden verstuurd. De wet voorziet in loonsancties indien een van die mededelingen of beide niet of laattijdig verstuurd worden.
```

### pc124-economic-unemployment-royal-decree-2010 p-f433197792a43328bd0072b8 (cited by lk-0690b856-e4bd-4894-867a-9ff050e5a16c, lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771, lk-641b22c9-7d03-4991-a69d-6d2168c6e1d7, lk-742b6ea0-c85c-451b-a551-3b5b56f56587, lk-8635ea07-6f3a-409a-822e-9314a02154ac, lk-a6280b58-3113-428d-9920-2a4757b43f3b)

```text
Art. 3. De duur van de volledige schorsing van de uitvoering van de arbeidsovereenkomst voor werklieden bij gebrek aan werk wegens economische oorzaken mag vier weken niet overschrijden.
Wanneer de volledige schorsing van de uitvoering van de arbeidsovereenkomst de voorziene duur van vier weken heeft bereikt, moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren alvorens een nieuwe termijn van volledige schorsing kan ingaan.
```

### pc124-economic-unemployment-royal-decree-2010 p-3d3e89c08df0e2067bb0d40b (cited by lk-0690b856-e4bd-4894-867a-9ff050e5a16c, lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771, lk-641b22c9-7d03-4991-a69d-6d2168c6e1d7, lk-8635ea07-6f3a-409a-822e-9314a02154ac, lk-a6280b58-3113-428d-9920-2a4757b43f3b)

```text
Art. 4. Een regeling van gedeeltelijke arbeid mag worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan één arbeidsweek per twee weken omvat.
Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren, alvorens een nieuwe regeling van gedeeltelijke arbeid kan ingaan.
Wanneer de regeling van gedeeltelijke arbeid minder dan één arbeidsweek per twee weken omvat, moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, is de duur van de regeling van gedeeltelijke arbeid maximum vier weken.
Wanneer de regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of één arbeidsweek per twee weken omvat, geldt geen maximumduur. De werkgever bepaalt in dat geval vrij de duur van de regeling van gedeeltelijke arbeid bij de voorafgaande kennisgeving.
```

### pc124-economic-unemployment-royal-decree-2010 p-7a3402840c7199f4b1e01110 (cited by lk-0690b856-e4bd-4894-867a-9ff050e5a16c, lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771, lk-641b22c9-7d03-4991-a69d-6d2168c6e1d7, lk-742b6ea0-c85c-451b-a551-3b5b56f56587, lk-8635ea07-6f3a-409a-822e-9314a02154ac, lk-a6280b58-3113-428d-9920-2a4757b43f3b)

```text
Art. 5. Met toepassing van artikel 51, § 1, vijfde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten vermeldt de in artikel 2 bedoelde kennisgeving de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, de datum waarop deze schorsing of deze regeling van gedeeltelijke arbeid een einde zal nemen, alsook de data waarop de werklieden werkloos zullen zijn.
```

### employment-contracts-act-1978 p-00f7f97073566f20f03da580 (cited by lk-0690b856-e4bd-4894-867a-9ff050e5a16c, lk-641b22c9-7d03-4991-a69d-6d2168c6e1d7)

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

### employment-contracts-act-1978 p-d3080e58279770367262458f (cited by lk-0690b856-e4bd-4894-867a-9ff050e5a16c, lk-641b22c9-7d03-4991-a69d-6d2168c6e1d7; excerpt; retrieve the complete passage with source.passages)

```text
[... 482 characters before]
lakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(In deze mededeling vermeldt de werkgever daarenboven de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen.) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(� 2bis. Dezelfde dag van de bij � 1, tweede lid, 1�, en van de bij � 2, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een stelsel van gedeeltelijke arbeid rechtvaardigen.) <KB254 1983-12-31/49, art. 2, D, 007>
� 3. De in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid kan worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan ��n arbeidsweek per twee weken omvat. Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een volledige schorsing of een nieuwe regeling van gedeeltelijke arbeid kan ingaan. De Koning kan, na advies van het bevoegde paritair comit� of van de Nationale Arbeidsraad, van deze bepaling afwijken, wanneer wegens uitzonderlijke omstandigheden de regeling van gedeeltelijke arbeid onvermijdelijk voor een langere duur dan drie maanden moet worden ingevoerd.
(Wanneer de regeling van gedeeltelijke arbeid minder dan ��n arbeidsweek per twee weken omvat, moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, wordt de duur van de regeling van gedeeltelijke arbeid geregeld door de bepalingen van � 2 die van toepassing zijn op de volledige schorsing van de uitvoering van de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van � 1.) ((De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermijn vastleggen voor deze regeling van gedeeltelijke arbeid.)) <W 1990-12-29/30, art. 147, 021; Inwerkingtreding : 1991-01-19> <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
Wanneer de in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of ��n arbeidsweek per twee weken omvat, kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden.
(� 3bis. De Koning kan bepalen wat voor de toepassing van dit artikel en de uitvoeringsbesluiten ervan onder he
[... 185 characters]
 advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, kan de Koning, per jaar, de duur beperken van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regelingen van gedeeltelijke arbeid, geregeld door of krachtens dit artikel.) <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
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

### employment-contracts-act-1978 p-1b253d1764db47c90e70bbce (cited by lk-0690b856-e4bd-4894-867a-9ff050e5a16c, lk-641b22c9-7d03-4991-a69d-6d2168c6e1d7)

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

### employment-contracts-act-1978 p-1480a7883b2375ca735b67a7 (context by lk-0690b856-e4bd-4894-867a-9ff050e5a16c, lk-641b22c9-7d03-4991-a69d-6d2168c6e1d7)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, � 3 en 8, � 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### pc124-economic-unemployment-royal-decree-2010 p-68f45fba816c17bac0bfe17e (cited by lk-0690b856-e4bd-4894-867a-9ff050e5a16c, lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771, lk-641b22c9-7d03-4991-a69d-6d2168c6e1d7, lk-742b6ea0-c85c-451b-a551-3b5b56f56587, lk-8635ea07-6f3a-409a-822e-9314a02154ac, lk-a6280b58-3113-428d-9920-2a4757b43f3b)

```text
Art. 6. Dit besluit treedt in werking op 3 september 2010.
```

### pc124-economic-unemployment-royal-decree-2010 p-4acfbb25dc46a4c863219571 (context by lk-0690b856-e4bd-4894-867a-9ff050e5a16c, lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771, lk-641b22c9-7d03-4991-a69d-6d2168c6e1d7, lk-742b6ea0-c85c-451b-a551-3b5b56f56587, lk-8635ea07-6f3a-409a-822e-9314a02154ac, lk-a6280b58-3113-428d-9920-2a4757b43f3b)

```text
Art. 7. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 30 juli 2010.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
```

### employment-contracts-act-1978 p-14098c14dd502a9c0e98ccc2 (context by lk-641b22c9-7d03-4991-a69d-6d2168c6e1d7)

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

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-ab38cf7e3fffe736e0c32668 (context by lk-1e8885a9-388a-47ef-940a-b6c3cc909f87)

```text
Artikel 1. Dit besluit voorziet in de gedeeltelijke omzetting van de Richtlijn 2009/128/EG van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van een kader voor communautaire actie ter verwezenlijking van een duurzaam gebruik van pesticiden.
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-e5925d8675fa9c3bf01c4863 (cited by lk-1e8885a9-388a-47ef-940a-b6c3cc909f87)

```text
Art. 2.Voor de toepassing van dit besluit wordt verstaan onder :
1° verordening : verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
2° gewasbeschermingsmiddelen : de gewasbeschermingsmiddelen zoals gedefinieerd door de verordening;
3° toevoegingsstoffen : de toevoegingsstoffen zoals gedefinieerd door de verordening;
4° producten : gewasbeschermingsmiddelen en toevoegingsstoffen;
5° producten voor professioneel gebruik : gewasbeschermingsmiddelen erkend voor professioneel gebruik en toevoegingsstoffen;
6° producten voor niet-professioneel gebruik : gewasbeschermingsmiddelen erkend voor niet-professioneel gebruik;
7° professionele gebruiker : elke persoon die, in de landbouwsector of in een andere sector, producten gebruikt in het kader van zijn beroepsactiviteiten, met inbegrip van bedieners van toepassingsapparatuur, technici, werkgevers en zelfstandigen;
8° niet-professionele gebruiker : elke persoon die producten gebruikt maar niet beantwoordt aan de definitie van 7° ;
9° distributeur : elke natuurlijke of rechtspersoon die ervoor zorgt dat producten in de handel verkrijgbaar zijn, met inbegrip van groothandelaren, detailhandelaren, verkopers en leveranciers;
10° voorlichter : elke persoon die over voldoende verworven kennis beschikt en beroepsmatig of in het kader van een commerciële dienst advies verstrekt over de bestrijding van plagen en het veilig gebruik van producten, in voorkomend geval met inbegrip van [1 particuliere zelfstandige en openbare voorlichtingsdiensten]1, handelsagenten, levensmiddelenproducenten en detailhandelaren;
11° fytolicentie : certificaat voor professioneel gebruik, distributie of voorlichting van producten;
12° spuiten vanuit de lucht : alle toepassingen van producten vanuit luchtvaartuigen (vliegtuigen of helikopters);
13° apparatuur voor de toepassing van producten : apparaat dat specifiek is bestemd voor de toepassing van producten, inclusief hulpstukken die essentieel zijn voor de doeltreffende werking daarvan, zoals spuitdoppen, manometers, filters, zeven en toebehoren voor het schoonmaken van tanks;
14° minister : desgevallend, de federale minister bevoegd voor Landbouw, en/of Volksgezondheid, en/of Werk en/of de staatssecretaris voor Leefmilieu;
15° dienst : de Dienst Pesticiden en Meststoffen van het Directoraat-Generaal Dier, Plant en Voeding van de Federale Overheidsdienst Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu;
16° erkenningscomité : het Erkenningscomité bedoeld in artikel 9 van het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik;
17° oppervlaktewater : binnenwateren, met uitzondering van grondwater; overgangswater en kustwateren en, voor zover het de chemische toestand betreft, ook territoriale wateren;
18° grondwater : al het water dat zich onder het bodemoppervlak in de verzadigde zone bevindt en dat in direct contact met de bodem of ondergrond staat;
19° binnenwateren : al het stilstaande of stromende water op het landoppervlak en al het grondwater aan de landzijde van de basislijn vanwaar de breedte van de territoriale wateren wordt gemeten;
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-0ecb8a2972fcdad0799fd35c (context by lk-1e8885a9-388a-47ef-940a-b6c3cc909f87)

```text
20° overgangswater : een oppervlaktewaterlichaam in de nabijheid van een riviermonding dat gedeeltelijk zout is door de nabijheid van kustwateren, maar dat in belangrijke mate door zoetwaterstromen beïnvloed wordt;
21° kustwateren : de oppervlaktewateren, gelegen aan de landzijde van een lijn waarvan elk punt zich op een afstand bevindt van één zeemijl zeewaarts van het dichtstbijzijnde punt van de basislijn vanwaar de breedte van de territoriale wateren wordt gemeten, zo nodig uitgebreid tot de buitengrens van een overgangswater;
22° rivier : een binnenwaterlichaam dat grotendeels bovengronds stroomt, maar dat voor een deel van zijn traject ondergronds kan stromen;
23° tuinbouwsector : groente-, fruit-, en sierteeltsector.
----------
(1)<KB 2019-02-27/20, art. 2, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-e6ef52f608b3e8f731040cd1 (context by lk-1e8885a9-388a-47ef-940a-b6c3cc909f87)

```text
Art. 19. § 1. Voorlichters beschikken, voor wat betreft producten voor niet-professioneel gebruik, over een fytolicentie " Distributie/Voorlichting producten voor niet-professioneel gebruik " of " Distributie/Voorlichting ".
§ 2. Distributeurs van producten voor niet-professioneel gebruik hebben voldoende voorlichters in dienst die op het tijdstip van verkoop beschikbaar zijn om klanten voldoende informatie te verschaffen over het gebruik van producten voor niet-professioneel gebruik, de risico's voor de menselijke gezondheid en het milieu alsmede de veiligheidsinstructies voor de omgang met die risico's.
De minister kan nader bepalen op welke wijze aan deze bepaling wordt voldaan.
Afdeling 3. - Professioneel gebruik
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-2385c5aab363991831f34174 (cited by lk-1e8885a9-388a-47ef-940a-b6c3cc909f87, lk-4c427278-054e-4c17-9253-92dc37b8511a)

```text
Art. 20. § 1. Producten voor professioneel gebruik worden uitsluitend gebruikt door professionele gebruikers.
§ 2. Onverminderd de bepalingen van het koninklijk besluit van 3 mei 1999 betreffende de bescherming van jongeren op het werk en van het koninklijk besluit van 21 september 2004 betreffende de bescherming van stagiairs wordt een afwijking van paragraaf 1 toegestaan aan jongeren op het werk, zoals gedefinieerd in het voornoemde besluit van 3 mei 1999, en stagiairs, zoals gedefinieerd in het voornoemde besluit van 21 september 2004.
§ 3. Professionele gebruikers beschikken, voor wat betreft producten voor professioneel gebruik, over een fytolicentie " Assistent professioneel gebruik ", " Professioneel gebruik " of " Distributie/Voorlichting ".
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-86d12103bc62f336a7f13c58 (cited by lk-1e8885a9-388a-47ef-940a-b6c3cc909f87, lk-4c427278-054e-4c17-9253-92dc37b8511a)

```text
Art. 21.§ 1. Houders van een fytolicentie " Assistent professioneel gebruik " gebruiken producten voor professioneel gebruik uitsluitend onder het gezag van een houder van een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting ".
[1 De houder van de fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting " maakt een verklaring in tweevoud op naar het model in bijlage 2 of legt in een ander document naar keuze de gezagsrelatie uit het eerste lid vast. Deze verklaring of dit document wordt gedagtekend en ondertekend door beide partijen en het origineel wordt aan de houder van de fytolicentie " Assistent professioneel gebruik " overhandigd. Op vraag van de ambtenaar die belast is met de controle op de toepassing van de bepalingen van dit besluit dient elke partij deze verklaring of dit document te kunnen voorleggen.]1
§ 2. Onverminderd paragraaf 1 is in de landbouw- en tuinbouwsector het gebruik van producten voor professioneel gebruik door een houder van een fytolicentie " Assistent professioneel gebruik " uitsluitend toegestaan indien de voornoemde persoon de producten voor professioneel gebruik gebruikt onder het gezag van een houder van een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting " die zelf het te behandelen perceel of teelt beheert.
§ 3. Maximaal tien houders van een fytolicentie " Assistent professioneel gebruik " gebruiken producten voor professioneel gebruik onder het gezag van eenzelfde houder van een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting ".
----------
(1)<KB 2019-02-27/20, art. 7, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-138507b0152a03c63b2b6479 (cited by lk-1e8885a9-388a-47ef-940a-b6c3cc909f87, lk-4c427278-054e-4c17-9253-92dc37b8511a)

```text
Art. 22.In afwijking van artikel 20, § 3, beschikken professionele gebruikers van producten voor professioneel gebruik waarvan op de [1 erkennings-, toelatings- of vergunningsakte]1 wordt vermeld dat gebruik uitsluitend is voorbehouden voor houders van een fytolicentie " Specifiek professioneel gebruik ", over een fytolicentie " Specifiek professioneel gebruik ".
----------
(1)<KB 2019-02-27/20, art. 16, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-63d3d9deb5bcfcc82236f4f1 (context by lk-1e8885a9-388a-47ef-940a-b6c3cc909f87, lk-1f0fa8a6-5424-40f0-92be-75198743443d)

```text
Art. 23. Niet-erkende producten bestemd voor een proef of experiment voor onderzoek- of ontwikkelingsdoeleinden waarbij het middel in het milieu wordt gebracht worden uitsluitend gebruikt door houders van een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting ", tenzij anders bepaald door de minister.
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-33796a5c7216dbf0f80d8240 (context by lk-1e8885a9-388a-47ef-940a-b6c3cc909f87)

```text
19° binnenwateren : al het stilstaande of stromende water op het landoppervlak en al het grondwater aan de landzijde van de basislijn vanwaar de breedte van de territoriale wateren wordt gemeten;
20° overgangswater : een oppervlaktewaterlichaam in de nabijheid van een riviermonding dat gedeeltelijk zout is door de nabijheid van kustwateren, maar dat in belangrijke mate door zoetwaterstromen beïnvloed wordt;
21° kustwateren : de oppervlaktewateren, gelegen aan de landzijde van een lijn waarvan elk punt zich op een afstand bevindt van één zeemijl zeewaarts van het dichtstbijzijnde punt van de basislijn vanwaar de breedte van de territoriale wateren wordt gemeten, zo nodig uitgebreid tot de buitengrens van een overgangswater;
22° rivier : een binnenwaterlichaam dat grotendeels bovengronds stroomt, maar dat voor een deel van zijn traject ondergronds kan stromen;
23° tuinbouwsector : groente-, fruit-, en sierteeltsector;
[2 24° aan keuring onderworpen spuittoestel: apparatuur voor de toepassing van producten die aan keuring onderworpen wordt zoals bepaald door het koninklijk besluit van 13 maart 2011 betreffende de verplichte keuring van spuittoestellen en tot wijziging van het koninklijk besluit van 10 november 2005 betreffende retributies bepaald bij artikel 5 van de wet van 9 december 2004 houdende de financiering van het Federaal Agentschap voor de Veiligheid van de Voedselketen]2.
----------
(1)<KB 2019-02-27/20, art. 2, 002; Inwerkingtreding : 15-04-2019>
(2)<KB 2025-06-03/03, art. 2, 003; Inwerkingtreding : 01-01-2026>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-b600c202122cca67e32fc22a (cited by lk-1e8885a9-388a-47ef-940a-b6c3cc909f87)

```text
Art. 3. Dit besluit is van toepassing onverminderd de bepalingen van het algemeen reglement voor de arbeidsbescherming en de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en haar uitvoeringsbesluiten.
HOOFDSTUK 2. - Specifieke praktijken en toepassingen
Afdeling 1. - Spuiten vanuit de lucht
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-c7e818cb971c65570caa385e (context by lk-1e8885a9-388a-47ef-940a-b6c3cc909f87)

```text
Art. 4. Spuiten vanuit de lucht is verboden. De minister kan afwijkingen op dit verbod toestaan mits wordt voldaan aan de in bijlage 1 bepaalde voorwaarden.
Afdeling 2. - Specifieke maatregelen ter bescherming van het aquatische milieu en het drinkwater
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-f49c1344034bc5e67204fb94 (context by lk-1e8885a9-388a-47ef-940a-b6c3cc909f87, lk-1f0fa8a6-5424-40f0-92be-75198743443d, lk-4be84188-b0f6-4d44-9349-21caf578763f, lk-df3eb193-1062-4d05-a58a-60b12efc2ff6)

```text
Art. 56. § 1. Gedurende de overgangsperiode worden de natuurlijke personen die in het kader van hun beroepsactiviteit beschikken over minimum twee jaar erkende ervaring in verband met het gebruik van bestrijdingsmiddelen voor landbouwkundig gebruik behorend tot klasse A of B, of bestrijdingsmiddelen voor landbouwkundig gebruik erkend voor professioneel gebruik, in toepassing van het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik, beschouwd als te voldoen aan artikel 34, § 3, bij aanvraag van een fytolicentie " Assistent professioneel gebruik " of " Professioneel gebruik ".
§ 2. Gedurende de overgangsperiode worden de natuurlijke personen die beschikken over een geschikt en overeenkomstig het koninklijk besluit van 14 november 2003 betreffende autocontrole, meldingsplicht en traceerbaarheid in de voedselketen gevalideerd autocontrolesysteem, beschouwd als te voldoen aan artikel 34, § 3, bij aanvraag van een fytolicentie " Assistent professioneel gebruik " of " Professioneel gebruik ".
§ 3. Een aanvraag tot een toekenning van een fytolicentie " Assistent professioneel gebruik " gebeurt door de in artikel 21, § 1, bedoelde houder van een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting ".
HOOFDSTUK 10. - Slotbepalingen
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-29e2627cbdd6553b8d565e67 (cited by lk-1e8885a9-388a-47ef-940a-b6c3cc909f87, lk-1f0fa8a6-5424-40f0-92be-75198743443d, lk-4be84188-b0f6-4d44-9349-21caf578763f, lk-df3eb193-1062-4d05-a58a-60b12efc2ff6)

```text
Art. 57. De artikelen 12 tot en met 30, de artikelen 40 tot en met 44, en de artikelen 46 en 47 treden in werking op 25 november 2015.
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-c5c90a63552db5ca5d966da3 (context by lk-1e8885a9-388a-47ef-940a-b6c3cc909f87, lk-1f0fa8a6-5424-40f0-92be-75198743443d, lk-4be84188-b0f6-4d44-9349-21caf578763f, lk-df3eb193-1062-4d05-a58a-60b12efc2ff6)

```text
Art. 58. De ministers kunnen de bijlagen bij dit besluit aanvullen en wijzigen om ze gelijkvormig te maken met de akten van de instellingen van de Europese Unie.
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-112e958d123bfbf6fdbf20b0 (cited by lk-1f0fa8a6-5424-40f0-92be-75198743443d, lk-df3eb193-1062-4d05-a58a-60b12efc2ff6)

```text
Art. 24.§ 1. Professionele gebruikers houden voor producten registers bij zoals voorzien door de verordening.
§ 2. Professionele gebruikers zijn in staat de identiteit en de woonplaats op te geven van de persoon voor rekening van wie een product werd gebruikt.
§ 3. Elk gebruik van producten voor professioneel gebruik waarvan op de [1 erkennings-, toelatings- of vergunningsakte]1 wordt vermeld dat gebruik uitsluitend is voorbehouden voor houders van een fytolicentie Specifiek professioneel gebruik wordt door de houder van de fytolicentie " Specifiek professioneel gebruik " bijgehouden in een afzonderlijk register, bevattend de gegevens vermeld in de paragrafen 1 en 2.
§ 4. Professionele gebruikers bewaren deze registers en gegevens zoals bedoeld in de paragrafen 1, 2 en 3, op ordentelijke wijze gedurende een termijn zoals bepaald in de verordening. Op vraag van de ambtenaar die belast is met de controle op de toepassing van de bepalingen van dit besluit worden deze gegevens voorgelegd.
----------
(1)<KB 2019-02-27/20, art. 16, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-1dac543f03a668e62a3d844b (cited by lk-1f0fa8a6-5424-40f0-92be-75198743443d, lk-df3eb193-1062-4d05-a58a-60b12efc2ff6)

```text
Art. 25. Professionele gebruikers voeren regelmatig kalibraties en technische controles uit aan de apparatuur voor de toepassing van producten.
HOOFDSTUK 4. - Opslag van producten
Afdeling 1. - Opslag van producten voor niet-professioneel gebruik
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-8500c178114b0084da7cbfeb (context by lk-3a3c004a-b05d-4661-81bb-0c73395f029a, lk-656adefd-04f1-472c-b156-3cbf7e990400, lk-b3abddd1-7d2e-4d94-9039-8a706817e531)

```text
Art. 33.[1 De basisopleiding betreffende de fytolicentie "Distributie/Voorlichting producten voor niet-professioneel gebruik", "Assistent professioneel gebruik", "Professioneel gebruik", of "Distributie/Voorlichting" duurt respectievelijk minimaal zestien, zestien, zestig en honderdtwintig uur en omvat minstens de onderwerpen in bijlage 3, rekening houdend met de taken en de verantwoordelijkheden van de houder van de fytolicentie.]1
----------
(1)<KB 2019-02-27/20, art. 12, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-e17c5e617a4b56cb2cc30fa5 (cited by lk-3a3c004a-b05d-4661-81bb-0c73395f029a, lk-656adefd-04f1-472c-b156-3cbf7e990400, lk-b3abddd1-7d2e-4d94-9039-8a706817e531)

```text
Art. 34.§ 1. Een aanvraag tot een toekenning of een vernieuwing van een fytolicentie wordt gericht aan de Federale overheidsdienst Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu.
§ 2. Een aanvraag tot een toekenning of vernieuwing van een fytolicentie bevat minstens :
1° de identiteit, leeftijd en woonplaats van de aanvrager;
2° de benaming en adres van de onderneming waarvoor de aanvrager de bedrijvigheid uitoefent waarvoor hij een fytolicentie vraagt of voornemens is deze bedrijvigheid uit te oefenen, in voorkomend geval;
3° [1 ...]1
4° het beroep van de aanvrager, in voorkomend geval.
§ 3. Onverminderd paragraaf 2 bevat een aanvraag tot een toekenning van een fytolicentie het bewijs dat de aanvrager voldoet aan de voorwaarden bepaald bij de artikels 31 of 32, naargelang de fytolicentie die wordt aangevraagd.
§ 4. Onverminderd paragraaf 2 bevat een aanvraag tot een vernieuwing van een fytolicentie het bewijs dat de houder van de fytolicentie heeft deelgenomen aan de in artikel 38 bedoelde aanvullende opleiding.
§ 5. Een aanvraag tot vernieuwing van een fytolicentie wordt tijdig ingediend bij de Federale Overheidsdienst Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu, te weten uiterlijk 30 kalenderdagen voor de einddatum van de geldigheidsduur van de fytolicentie.
§ 6. [1 ...]1
§ 7. De houder van een fytolicentie deelt elke wijziging van de in paragraaf 2 bedoelde gegevens binnen twintig kalenderdagen aan de Federale Overheidsdienst Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu mee;
[1 ...]1
----------
(1)<KB 2019-02-27/20, art. 13, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-01938f4f90145db42b517a21 (context by lk-3a3c004a-b05d-4661-81bb-0c73395f029a, lk-656adefd-04f1-472c-b156-3cbf7e990400, lk-b3abddd1-7d2e-4d94-9039-8a706817e531)

```text
Art. 35. De door de minister gemachtigde ambtenaar onderzoekt de aanvraag tot toekenning of tot vernieuwing van een fytolicentie zoals bedoeld in artikel 34. De daartoe gemachtigde ambtenaar kan zich laten bijstaan door ambtenaren van de Federale Overheidsdienst Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu en van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, daartoe door hun respectievelijke ministers aangewezen.
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-1bb9359e2d99570ebfc866f9 (cited by lk-431c47ac-671b-4d0b-ae3c-94c8781f690e, lk-656adefd-04f1-472c-b156-3cbf7e990400, lk-b3abddd1-7d2e-4d94-9039-8a706817e531)

```text
Art. 39.§ 1. Wanneer een gevraagde toekenning of vernieuwing van een fytolicentie niet wordt toegestaan, brengt de door de minister gemachtigde ambtenaar de beslissing van weigering van toekenning of vernieuwing [1 ...]1 ter kennis van de betrokkene.
§ 2. [1 Wanneer er een aanwijzing bestaat dat het bewijs zoals bedoeld in artikel 34, §§ 3 of 4, ongeldig is of dat de verplichting van artikel 34, § 7, niet wordt nageleefd, kan de door de minister gemachtigde ambtenaar beslissen de fytolicentie in te trekken of een waarschuwing te geven aan de houder van de fytolicentie. Hierbij zijn de regels zoals bepaald in artikel 40, § 2, 2°, 3°, 4° en 5°, van toepassing.]1
§ 3. [1 ...]1
§ 4. [1 ...]1
----------
(1)<KB 2019-02-27/20, art. 14, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-54236a3c751d516e19213135 (cited by lk-431c47ac-671b-4d0b-ae3c-94c8781f690e)

```text
Art. 40.§ 1. [1 De minister of de hiertoe gemachtigde ambtenaar kan de fytolicentie intrekken of een waarschuwing geven aan de houder van de fytolicentie wanneer er een aanwijzing bestaat dat de houder minstens één van de voorziene verplichtingen van de volgende artikelen niet naleeft :
1° artikel 4 en de artikelen 9 tot en met 31 van dit besluit;
2° de artikelen 53, 54, 55 en 59 van het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik;
3° de artikelen 5, 6, 7 tot en met 20, en 23 van het koninklijk besluit van 14 januari 1992 houdende reglementering van begassingen;
4° artikel 55 van de verordening;
5° de artikelen 2 en 3 van het koninklijk besluit van 13 maart 2011 betreffende de verplichte keuring van spuittoestellen en tot wijziging van het koninklijk besluit van 10 november 2005 betreffende retributies bepaald bij artikel 5 van de wet van 9 december 2004 houdende de financiering van het Federaal Agentschap voor de Veiligheid van de Voedselketen.]1
§ 2. In de in paragraaf 1 bedoelde gevallen, leeft de minister of de hiertoe gemachtigde ambtenaar de volgende regels na :
1° de door de bevoegde controledienst relevante verstrekte informatie wordt geëvalueerd door de door de minister gemachtigde ambtenaar. Deze ambtenaar kan zich bij de evaluatie laten bijstaan door ambtenaren van de bevoegde controledienst en door ambtenaren van de Federale Overheidsdienst Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu en de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, daartoe door hun respectievelijke ministers aangewezen;
2° de door de minister gemachtigde ambtenaar brengt een beslissing tot het geven van een waarschuwing of tot intrekking van de fytolicentie bij een ter post aangetekend schrijven ter kennis van de betrokkene.
De intrekking van de fytolicentie heeft uitwerking de zestigste kalenderdag na het versturen van dit ter post aangetekend schrijven.
Is inmiddels gebleken dat de reden van de intrekking is weggevallen, dan kan de door de minister gemachtigde ambtenaar de beslissing tot intrekking annuleren;
3° de betrokkene kan beroep instellen tegen een beslissing tot intrekking van de fytolicentie. Daartoe dient de betrokkene een bezwaarschrift tegen die beslissing in dat deze bij een ter post aangetekend schrijven binnen dertig kalenderdagen na het versturen van het in 2° bedoelde ter post aangetekend schrijven aan de door de minister gemachtigde ambtenaar richt. Het bezwaarschrift is gemotiveerd in feite en rechte en vergezeld van alle nuttige bewijsstukken.
De voornoemde ambtenaar kan op gemotiveerd verzoek van de betrokkene de in 2° bedoelde termijn hoogstens verlengen tot afloop van de in 4° en 5° bedoelde procedure.
Het bezwaarschrift wordt zonder uitstel voor advies meegedeeld aan het Erkenningscomité;
4° [1 het Erkenningscomité onderzoekt de zaak neutraal en onafhankelijk binnen zestig kalenderdagen na ontvangst van het bezwaarschrift, op dag en uur door haar voorzitter vastgesteld. Binnen dertig kalenderdagen daarop volgend deelt het Erkenningscomité haar advies mee aan de minister.
De betrokkene wordt gehoord of tenminste behoorlijk opgeroepen voordat een advies wordt verleend, waarbij de betrokkene zich kan laten bijstaan of vertegenwoordigen door een advocaat of een hiertoe toegelaten gevolmachtigde.
Het Erkenningscomité kan alle betrokken partijen horen of om aanvullende inlichtingen vragen en beroep doen op de medewerking van andere bevoegde personen;]1
5° de minister brengt de beslissing bij een ter post aangetekend schrijven ter kennis van de betrokkene.
§ 3. Wanneer de volksgezondheid of het leefmilieu zulks vereist kan de minister of de door de minister gemachtigde ambtenaar de fytolicentie met onmiddellijke ingang schorsen. In dat geval brengt de minister of de door de minister gemachtigde ambtenaar onverwijld de beslissing tot onmiddellijke schorsing ter kennis van de betrokkene bij een ter post aangetekend schrijven en stelt de bij de paragrafen 1 en 2 bepaalde procedure van intrekking in.
----------
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-67c07ca3dc599de29dace65f (cited by lk-431c47ac-671b-4d0b-ae3c-94c8781f690e)

```text
(1)<KB 2019-02-27/20, art. 15, 002; Inwerkingtreding : 15-04-2019>
HOOFDSTUK 6. - Bepalingen betreffende de maatregelen tot bescherming van werknemers
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-4775b7e2266822a4df13efab (cited by lk-431c47ac-671b-4d0b-ae3c-94c8781f690e, lk-656adefd-04f1-472c-b156-3cbf7e990400, lk-b3abddd1-7d2e-4d94-9039-8a706817e531)

```text
Art. 38. De aanvullende opleiding betreffende de fytolicentie " Distributie/Voorlichting producten voor niet-professioneel gebruik ", " Assistent professioneel gebruik ", " Specifiek professioneel gebruik ", " Professioneel gebruik ", of " Distributie/Voorlichting " omvat deelname aan respectievelijk twee, drie, twee, vier en zes vormingsactiviteiten, handelend over één of meerdere onderwerpen van bijlage 3, rekening houdend met de taken en de verantwoordelijkheden van de houder van de fytolicentie.
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-5a1f0b52c7ea9b9b5ff46310 (context by lk-431c47ac-671b-4d0b-ae3c-94c8781f690e)

```text
Art. 41.De werkgevers en de daarmee gelijkgestelde personen, bedoeld in artikel 2 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, zijn verplicht volgende bijzondere voorschriften in acht te nemen :
1° wat betreft producten :
a) producten worden in hun oorspronkelijke verpakking behouden;
b) onverminderd de bepalingen van het koninklijk besluit van 13 juni 2005 betreffende het gebruik van persoonlijke beschermingsmiddelen, beschikken de werknemers die bij de behandeling met producten zijn betrokken of aan de werking van producten kunnen blootstaan, minstens over de beschermingsuitrusting die vermeld is op de verpakking, op het op de verpakking bevestigde etiket of op de bijsluiter;
c) elk werktuig, voorwerp of voertuig dat een bezoedeling door een product vertoont, wordt na afloop van gebruik van een product zodoende gereinigd om de risico's voor de gezondheid en de veiligheid van de werknemers op te heffen of tot een minimum te verkleinen;
d) de ledig gemaakte verpakkingen worden onschadelijk gemaakt op de wijze die aangeduid is op de verpakking of op de aan de verpakking gehechte afzonderlijke bijsluiter;
e) het waswater en de behandelingsoverschotten worden opgevangen en behandeld zodoende de risico's voor de gezondheid en de veiligheid van de werknemers op te heffen of tot een minimum te verkleinen;
f) onverminderd de bepalingen van het koninklijk besluit van 11 maart 2002 betreffende de bescherming van de gezondheid en de veiligheid van de werknemers tegen de risico's van chemische agentia op het werk, de werknemers die aan de werking van producten kunnen blootstaan inlichten over de in acht te nemen veiligheids- en gezondheidsmaatregelen;
2° wat betreft producten voor professioneel gebruik waarvan op de [1 erkennings-, toelatings- of vergunningsakte]1 wordt vermeld dat gebruik uitsluitend is toegelaten voor de houders van de fytolicentie " Specifiek professioneel gebruik " :
a) het gebruik en de behandeling van deze producten enkel toevertrouwen aan personen die beschikken over de fytolicentie " Specifiek professioneel gebruik ";
b) de bewaring van deze producten enkel toevertrouwen aan personen die beschikken over de fytolicentie " Specifiek professioneel gebruik " of " Distributie/Voorlichting ";
c) werknemers die niet beschikken over de fytolicentie " Specifiek professioneel gebruik " of " Distributie/Voorlichting " verbieden deel te nemen aan de werkzaamheden en de kans op blootstelling aan de gevaren die deze producten eigen zijn, opheffen of tot een minimum herleiden.
----------
(1)<KB 2019-02-27/20, art. 16, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-4ff4f1b7f73bf156b0f06d4a (context by lk-4be84188-b0f6-4d44-9349-21caf578763f, lk-df3eb193-1062-4d05-a58a-60b12efc2ff6)

```text
Art. 26. Producten voor niet-professioneel gebruik worden opgeslagen in een ruimte die droog, doelmatig verlucht en in goede staat van onderhoud en netheid is. De inrichting is doelmatig, zodanig dat de goede bewaring van de opgeslagen producten is verzekerd.
Afdeling 2. - Opslag van producten voor professioneel gebruik
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-01737e112189c2e7b7b6987f (cited by lk-4be84188-b0f6-4d44-9349-21caf578763f)

```text
Art. 27.§ 1. [1 Producten voor professioneel gebruik worden opgeslagen]1 in een lokaal dat of een kast die voldoet aan volgende voorwaarden :
1° het lokaal of de kast is droog, doelmatig verlucht en in goede staat van onderhoud en netheid. De inrichting is doelmatig, zodanig dat de goede bewaring van de opgeslagen producten is verzekerd;
2° het lokaal of de kast is op slot;
3° de toegang tot het lokaal of de kast wordt voorzien van :
a) de tekst, verboden toegang voor onbevoegden' en gelijkwaardig symbool;
b) [1 ...]1
c) de [1 identiteit, het nummer van de fytolicentie en de contactgegevens]1 van de in artikel 29 bedoelde beheerder van het lokaal of de kast.
§ 2. Geneesmiddelen, voedingsstoffen, eetwaren, diervoeders of andere middelen die bestemd zijn om te worden opgenomen door mens of dier worden niet opgeslagen in het lokaal of de kast zoals bedoeld in paragraaf 1.
§ 3. Het lokaal of de kast zoals bedoeld in paragraaf 1 is uitsluitend toegankelijk voor :
1° houders van een fytolicentie " Assistent professioneel gebruik ", " Professioneel gebruik " of " Distributie/Voorlichting ";
2° andere personen, mits aanwezigheid van minstens één in 1° bedoelde persoon, waarbij geldt dat in verkooppunten de producten voor professioneel gebruik niet toegankelijk zijn voor niet-professionele gebruikers.
----------
(1)<KB 2019-02-27/20, art. 8, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-e73c67c514c20a207c977999 (cited by lk-4be84188-b0f6-4d44-9349-21caf578763f)

```text
Art. 28. In afwijking van artikel 27 mogen professionele gebruikers, uitsluitend bij hun afwezigheid bij levering van producten voor professioneel gebruik, deze ongeopende producten laten opslaan in een afsluitbaar lokaal of een afsluitbare kast, verschillend van het lokaal of de kast zoals bedoeld in artikel 27, dat voldoet aan de voorwaarden van artikel 27, §§ 1, 1° en 3°, en 2, gedurende een maximale tijdsduur van tweeënzeventig uur.
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-9f36198d10ba0f85ba77244a (cited by lk-4be84188-b0f6-4d44-9349-21caf578763f)

```text
Art. 29. Het lokaal of de kast zoals bedoeld in de artikels 27 en 28, inclusief de aanwezige producten, wordt beheerd door een houder van een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting ".
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-9d9509a3f0de662320da1776 (cited by lk-4be84188-b0f6-4d44-9349-21caf578763f)

```text
Art. 30.[1 Voor producten voor professioneel gebruik waarvan op de erkennings-, toelatings- of vergunningsakte wordt vermeld dat gebruik uitsluitend is toegelaten door houders van een fytolicentie " Specifiek professioneel gebruik " kunnen er aanvullende opslagvoorwaarden worden opgelegd in de erkennings-, toelatings- of vergunningsakte van het betrokken product.]1
----------
(1)<KB 2019-02-27/20, art. 9, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-7ea5fbe14f95ed6f482ec263 (cited by lk-4be84188-b0f6-4d44-9349-21caf578763f, lk-b3abddd1-7d2e-4d94-9039-8a706817e531)

```text
Art. 30/1. [1 Op vraag van de ambtenaar die belast is met de controle op de toepassing van de bepalingen van dit besluit wordt de locatie van elk lokaal en elke kast zoals bedoeld in de artikelen 26 tot en met 30 meegedeeld of voorgelegd.]1
----------
(1)<Ingevoegd bij KB 2019-02-27/20, art. 10, 002; Inwerkingtreding : 15-04-2019>
HOOFDSTUK 5. - Voorwaarden voor aanvraag, toekenning en vernieuwing van een fytolicentie
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-34a0f060d14d5696b9b7cb32 (cited by lk-4be84188-b0f6-4d44-9349-21caf578763f, lk-b3abddd1-7d2e-4d94-9039-8a706817e531)

```text
Art. 31. Om in aanmerking te komen voor een toekenning van een fytolicentie " Distributie/Voorlichting producten voor niet-professioneel gebruik ", " Assistent professioneel gebruik ", " Professioneel gebruik " of " Distributie/Voorlichting ", moet de aanvrager de volgende voorwaarden verenigen :
1° een natuurlijk persoon zijn;
2° meerderjarig zijn;
3° een grondige kennis bezitten van de onderwerpen in bijlage 3, rekening houdend met de specifieke taken en verantwoordelijkheden die de bepaalde fytolicentie omvat.
De grondige kennis wordt aangetoond door middel van slagen voor een examen dat deze onderwerpen omhelst of door middel van het behalen van een diploma of getuigschrift dat deze onderwerpen omhelst.
Een persoon die niet slaagt voor het examen kan zich slechts opnieuw voor dit examen aanbieden nadat hij de in artikel 33 bedoelde basisopleiding op regelmatige wijze heeft gevolgd.
Indien het succesvol afgelegde examen of het behaalde diploma of getuigschrift langer dan zes jaar voorafgaand aan de aanvraag tot toekenning van een bepaalde fytolicentie werd behaald, dient de aanvrager tevens de deelname aan het in artikel 38 bedoelde aantal vormingsactiviteiten, naargelang de fytolicentie die wordt aangevraagd, aan te tonen.
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-5284658070b2ae87342e7430 (cited by lk-656adefd-04f1-472c-b156-3cbf7e990400, lk-b3abddd1-7d2e-4d94-9039-8a706817e531)

```text
Art. 36.§ 1. Een fytolicentie wordt toegekend of vernieuwd door de door de minister gemachtigde ambtenaar.
§ 2. Een toekenning of vernieuwing van een fytolicentie " Specifiek professioneel gebruik " kan worden beperkt tot :
1° één of meerdere producten voor professioneel gebruik waarvan op de [1 erkennings-, toelatings- of vergunningsakte]1 wordt vermeld dat gebruik uitsluitend is toegelaten voor houders van een fytolicentie " Specifiek professioneel gebruik ";
2° een bepaald gebruik;
3° een bepaalde plaats;
4° een bepaalde hoeveelheid;
5° een bepaalde duur.
----------
(1)<KB 2019-02-27/20, art. 16, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-f1745532dc5726ec5f5d50ac (cited by lk-656adefd-04f1-472c-b156-3cbf7e990400, lk-b3abddd1-7d2e-4d94-9039-8a706817e531)

```text
Art. 37. § 1. Een fytolicentie wordt toegekend voor een duur van zes jaar.
§ 2. Een fytolicentie kan een onbeperkt aantal keer worden vernieuwd voor een duur van telkens zes jaar.
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-de5b3799e99f5d5c9c4eef2b (context by lk-656adefd-04f1-472c-b156-3cbf7e990400)

```text
Art. 49. § 1. De begindatum van de fytolicenties die conform artikel 34, §§ 2 en 3, worden aangevraagd gedurende de overgangsperiode, is 25 november 2015.
§ 2. De overgangsperiode geldt van 1 september 2013 tot 31 augustus 2015.
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-24144c6660cac53ccd44004e (cited by lk-656adefd-04f1-472c-b156-3cbf7e990400)

```text
Art. 50. In afwijking van artikel 37, § 1, gelden volgende geldigheidsduren voor fytolicenties, aangevraagd in toepassing van de in de artikels 51 tot en met 56 bedoelde overgangsmaatregelen :
1° zeven jaar voor de fytolicenties aangevraagd in de periode 1 september 2013 tot en met 31 augustus 2014;
2° zes jaar voor de fytolicenties aangevraagd in de periode 1 september 2014 tot en met 28 februari 2015;
3° vijf jaar voor de fytolicenties aangevraagd in de periode 1 maart 2015 tot en met 31 augustus 2015.
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-56a6aec1b245f343a7d01c6d (context by lk-656adefd-04f1-472c-b156-3cbf7e990400)

```text
Art. 51. Gedurende de overgangsperiode worden de natuurlijke personen die genieten van een erkenning als " erkend verkoper ", die beschikken over een diploma dat in aanmerking komt voor het bekomen van een erkenning als " erkend verkoper ", of die als verantwoordelijk personeelslid worden vermeld op een erkenning als " erkend verkoper " verleend aan een rechtspersoon, afgeleverd in toepassing van het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik, beschouwd als te voldoen aan artikel 34, § 3, bij aanvraag van een fytolicentie " Distributie/Voorlichting producten voor niet-professioneel gebruik " of " Distributie/Voorlichting ".
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-3b29656c30d8fcd8d5f76907 (cited by lk-b3abddd1-7d2e-4d94-9039-8a706817e531)

```text
Art. 32.[1 Om in aanmerking te komen voor een toekenning van een fytolicentie " Specifiek professioneel gebruik ", moet de aanvrager de volgende voorwaarden verenigen :
1° een natuurlijk persoon zijn;
2° minstens eenentwintig jaar oud zijn;
3° een grondige kennis bezitten van de onderwerpen in bijlage 3, rekening houdend met de specifieke taken en verantwoordelijkheden die de fytolicentie " Specifiek professioneel gebruik " omvat;
4° beschikken over een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting ".
De grondige kennis wordt aangetoond door middel van slagen voor een examen voor de jury, samengesteld uit tenminste :
a) een ambtenaar van de Federale Overheidsdienst Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu;
b) een ambtenaar van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Deze jury kan een beroep doen op de medewerking van andere bevoegde personen.
De Dienst regelt de inrichting, de samenstelling en de werking van de jury alsmede de wijze waarop het examen verloopt.
Indien het succesvol afgelegde examen langer dan zes jaar voorafgaand aan de aanvraag tot toekenning van een fytolicentie " Specifiek professioneel gebruik " werd behaald, dient de aanvrager tevens de deelname aan het in artikel 38 bedoelde aantal vormingsactiviteiten aan te tonen.]1
----------
(1)<KB 2019-02-27/20, art. 11, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-939c7717cd1fed9448c3b63a (context by lk-c19b80a5-e68e-4cbc-a7e7-029b1a4847e8)

```text
Art. 13. § 1. Distributeurs beschikken, voor wat betreft producten voor niet-professioneel gebruik, over een fytolicentie " Distributie/Voorlichting producten voor niet-professioneel gebruik " of " Distributie/Voorlichting ".
§ 2. Per verkooppunt van producten voor niet-professioneel gebruik voldoet er minstens één persoon aan paragraaf 1.
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-9cd44caf423fc9b4fbfdab3c (cited by lk-c19b80a5-e68e-4cbc-a7e7-029b1a4847e8)

```text
Art. 14.§ 1. Producten voor professioneel gebruik worden uitsluitend verkocht aan houders van een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting ".
§ 2. In afwijking van paragraaf 1 worden producten voor professioneel gebruik waarvan op de [1 erkennings-, toelatings- of vergunningsakte]1 wordt vermeld dat gebruik uitsluitend is voorbehouden voor houders van een fytolicentie " Specifiek professioneel gebruik ", uitsluitend verkocht aan houders van een fytolicentie " Specifiek professioneel gebruik " of " Distributie/Voorlichting ".
----------
(1)<KB 2019-02-27/20, art. 16, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-d65c939148b93528db4d4065 (cited by lk-c19b80a5-e68e-4cbc-a7e7-029b1a4847e8)

```text
Art. 15.§ 1. De in artikel 14, § 1, bedoelde producten voor professioneel gebruik mogen worden afgehaald door een meerderjarig persoon, handelend in opdracht van een in artikel 14, § 1, bedoelde houder van een fytolicentie.
[1 De distributeur brengt deze meerderjarige persoon op de hoogte van de gevaren die verbonden zijn aan deze producten voor professioneel gebruik, en van de voorzorgen die bij hun transport en opslag moeten worden in acht genomen. De distributeur legt dit vast in een verklaring die door de meerderjarige persoon wordt ondertekend.]1
In voorkomend geval verstuurt de distributeur de factuur naar de in artikel 14, § 1, bedoelde persoon of onderneming voor wie de in artikel 14 § 1, bedoelde persoon de producten voor professioneel gebruik aankoopt. [1 ...]1
[1 ...]1
§ 2. In voorkomend geval dat producten voor professioneel gebruik worden afgehaald door een in paragraaf 1 bedoelde meerderjarig persoon, overhandigt de voornoemde persoon deze aan een houder van een fytolicentie " Assistent professioneel gebruik ", " Professioneel gebruik " of " Distributie/Voorlichting " of slaat deze op in het lokaal of de kast zoals bedoeld in artikel 28.
----------
(1)<KB 2019-02-27/20, art. 5, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-cf148bb367c8797c8e17a3fd (context by lk-c19b80a5-e68e-4cbc-a7e7-029b1a4847e8)

```text
Art. 16. De distributeur vergewist zich ervan dat de persoon aan wie de producten voor professioneel gebruik worden verkocht, de in artikel 14 bedoelde vereiste kwalificatie bezit.
```

