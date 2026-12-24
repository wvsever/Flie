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
  "seconds": 12.5,
  "detail": "run by the remote factory executor at 7e904f5385cfc887c01725618427c7e735e78742"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 7e904f5385cfc887c01725618427c7e735e78742"
 }
]
```

## lk-9cfb02f4-ad6a-4fe3-9c33-6e2de2a99392

- inputSha256: `8d341467ce25cd023651e356f6a7a88030af3c0d7b04d95f23051f6c8ef9df4f`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-296fdba47166381747822a1e (context), wellbeing-at-work-code-2017/p-59ab263d900a790e2990faf5 (cited), wellbeing-at-work-code-2017/p-fff5aa897918b53ab0eca300 (context), wellbeing-at-work-code-2017/p-664fcdd9241fe12fd83e120d (context), wellbeing-at-work-code-2017/p-2e13fc2b194c1e38eafd1c97 (cited), wellbeing-at-work-code-2017/p-8662a5687d6e965715d351ce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9cfb02f4-ad6a-4fe3-9c33-6e2de2a99392","kind":"obligation","title":"Codex on well-being at work arts. VI.3-61 and VI.3-73: all asbestos demolition and removal not covered by simple operations or the glove-bag method uses the hermetically sealed zone, with the measures of annex VI.3-4 1.A; for special structures where such a zone is technically impossible another method may be used after approval by the TWW head official on a justification, a description showing equivalent protection and a work plan, the approval being attached to the work plan, the works notified under art. VI.3-27 and the approval valid only for that company and site; separately, a new method that guarantees a better result and equal or better protection may be approved by the TWW head official as a derogation from title 3 (art. VI.3-73, from 22 December 2025); where the construction requires staff with special competences, their details and asbestos training are listed in the work plan","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"worden uitgevoerd volgens de methode van de hermetisch afgesloten zone."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"waarvan de inhoud is bepaald in bijlage VI.3-4, 1.A."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"kan een andere methode toegepast worden indien het bijzondere constructies betreft waar de opstelling van een hermetische zone technisch niet haalbaar is."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"een beschrijving van de andere methode die hij zal toepassen en een motivering die aantoont dat deze andere methode minstens een equivalent beschermingsniveau garandeert;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"Deze goedkeuring is enkel geldig voor de onderneming die deze heeft aangevraagd en voor de werf waarvoor deze werd aangevraagd."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"eveneens in het werkplan vermeld."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"ter goedkeuring voor aan de leidend ambtenaar TWW"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"Alle sloop- en verwijderingswerkzaamheden van asbest of asbesthoudende materialen die niet voorzien zijn in de afdelingen 3 en 4 van dit hoofdstuk"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"Nadat de goedkeuring bedoeld in het tweede lid werd verkregen, wordt deze gevoegd bij het werkplan, en worden de werken gemeld overeenkomstig artikel VI.3-27."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"Indien door de aard van de constructie een beroep moet gedaan worden op medewerkers met bijzondere competenties, worden de gegevens van deze medewerkers en de relevante opleiding met betrekking tot het uitvoeren van werken met mogelijke blootstelling aan asbest die ze gevolgd hebben of voor de aanvang van de werken zullen volgen"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2e13fc2b194c1e38eafd1c97","quote":"Indien een nieuwe methode of werkwijze een beter resultaat waarborgt en de bescherming van de werknemer bij toepassing ervan gelijkwaardig of beter is en deze methode niet conform is met"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2e13fc2b194c1e38eafd1c97","quote":"bepalingen in deze titel, kan er een afwijking gevraagd worden aan de leidend ambtenaar TWW."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2e13fc2b194c1e38eafd1c97","quote":"een lijst van de bepalingen waarvan wordt afgeweken;"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2e13fc2b194c1e38eafd1c97","quote":"De leidend ambtenaar TWW kan de werkgever vragen om een voorstel voor een proefwerf waar de nieuwe methode zal worden uitgevoerd en gevalideerd"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2e13fc2b194c1e38eafd1c97","quote":"Deze goedkeuring wordt uitsluitend verleend aan de onderneming die deze heeft aangevraagd en voor de werf waarvoor deze werd aangevraagd of, indien uitdrukkelijk vermeld, voor andere werven van dezelfde onderneming."},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2e13fc2b194c1e38eafd1c97","quote":"Nadat de goedkeuring bedoeld in het tweede lid, werd verkregen, wordt deze gevoegd bij het werkplan, en worden de werken gemeld overeenkomstig artikel VI.3-27."},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"<KB 2025-12-19/29, art. 30, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2e13fc2b194c1e38eafd1c97","quote":"<Ingevoegd bij KB 2025-12-19/29, art. 33, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"Employers carrying out asbestos demolition or removal outside simple operations and the glove-bag method.","evidenceIds":["e8"]},"action":{"text":"Use the hermetically sealed zone with the measures of annex VI.3-4 1.A. Where the nature of the construction requires staff with special competences, state those staff's details and their relevant asbestos training (followed or to be followed before the works start) in the work plan.","evidenceIds":["e1","e2","e10","e6"]},"exceptions":[{"text":"Special structures (art. VI.3-61, § 2): another method where a sealed zone is technically impossible, after approval by the TWW head official on a justification, a description showing at least equivalent protection and a work plan; once approved, the approval is attached to the work plan and the works are notified under art. VI.3-27; the approval is valid only for the requesting company and the site concerned.","evidenceIds":["e3","e4","e7","e9","e5"]},{"text":"New method (art. VI.3-73, inserted by the royal decree of 19 December 2025, in force 22 December 2025): where a new method or way of working guarantees a better result and equal or better protection but does not conform to one or more provisions of title 3 (such as the sealed-zone requirement), a derogation may be requested from the TWW head official with a detailed description, a list of the provisions derogated from, a justification and a work plan; the head official may ask for a pilot site; once approved, the approval is attached to the work plan and the works are notified under art. VI.3-27; the approval is granted only for the requesting company and site or, if expressly stated, for other sites of the same company.","evidenceIds":["e11","e12","e13","e14","e16","e15"]}],"limitations":["Research package rq-088a12889ab6324717d205eaac3460c0 (wellbeing-at-work-code-2017). Assigned passages p-59ab263d900a790e2990faf5; context passage p-2e13fc2b194c1e38eafd1c97 (art. VI.3-73) added in the LR5 improvement.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","§§ 2-3 inserted or amended by the royal decrees of 12 February 2023 and 19 December 2025. Annex VI.3-4 was not read.","Overlap: existing proposition lk-3aed2585-4d3c-4f77-bf4b-1d5fdc684b18 covers art. VI.3-61 §§ 2-3 (approval attached to the work plan, valid for one company and site; specialist staff in the work plan) from the amending royal decree of 19 December 2025 (asbestos-codex-amendment-royal-decree-2025-12-19).","LR5 improvement 2026-12-12: added the title-wide derogation of art. VI.3-73 (new method approved by the TWW head official, possibly after a pilot site) as a second exception and removed 'only' from the title; added to the special-structures exception that the approval is attached to the work plan and the works are notified under art. VI.3-27; made the listing of specialist staff conditional on the nature of the construction requiring staff with special competences (§ 3). The overlap with lk-3aed2585-4d3c-4f77-bf4b-1d5fdc684b18 (§§ 2-3) and the notice rule in lk-9712fb75-c4c4-4342-86ac-2ef2135376a4 (art. VI.3-27) remain; no merge was made.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e17","e18"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-61, Art. VI.3-73. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c55d8418-e48e-475c-a095-feb18a8ac2e2

- inputSha256: `d2ae9b554566af043e2cbd47b9d0583f0784c2741f753cfe9cbdd03f160262b6`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-d55ee9a89590e3a251763476 (context), working-time-definitions-royal-decree-2001/p-89dd4f980dffb05748376fcb (cited), working-time-definitions-royal-decree-2001/p-b31334d08435636060638ecd (context), working-time-definitions-royal-decree-2001/p-9300d3f67fbf3c5461be9250 (context), working-time-definitions-royal-decree-2001/p-6ee9a9d11cedd3aa16bafe17 (cited), working-time-definitions-royal-decree-2001/p-ebf5eac054d4e8cd8e2d0e45 (context), labour-act-1971/p-556855eba5bccfe33a59db75 (context), labour-act-1971/p-18982cf9c145b3edc33bfa04 (cited), labour-act-1971/p-9bdf5f20376c001a03a4afce (cited), labour-act-1971/p-5da024104fd972fcea367939 (context), health-insurance-royal-decree-1996-07-03/p-c6b871aa99c5cc9ee9e0963f (context), health-insurance-royal-decree-1996-07-03/p-388f82c6f62020a408995c50 (cited), health-insurance-royal-decree-1996-07-03/p-6634ce232207dc3009f4e290 (context), working-time-definitions-royal-decree-2001/p-7075ec7f0a738456d2069621 (context), working-time-definitions-royal-decree-2001/p-8f8c9cd6ff9171d075425776 (cited), working-time-definitions-royal-decree-2001/p-0e66122979d603b3a634418c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c55d8418-e48e-475c-a095-feb18a8ac2e2","kind":"definition","title":"Royal decree of 10 June 2001 art. 32: adapted work with loss of wage, as a maternity-protection measure or after a work accident or occupational disease (incapacity of at least 30%) or with the medical adviser's consent; per the Report, the nature of the risk is not asked of the employer except for maternity protection","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-89dd4f980dffb05748376fcb","quote":"\" aangepaste arbeid met loonverlies als maatregel van moederschapsbescherming \" : het verrichten van de arbeidsprestaties van de zwangere of reeds bevallen werkneemster of de werkneemster die haar kind borstvoeding geeft"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-89dd4f980dffb05748376fcb","quote":"waarvoor de werkgever aan de betrokken werkneemster een loon verschuldigd is dat lager ligt dan het loon uit haar gewone activiteit;"},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-89dd4f980dffb05748376fcb","quote":"\" andere aangepaste arbeid met loonverlies \" : het verrichten van arbeidsprestaties door een slachtoffer van een arbeidsongeval, een ongeval overkomen op weg van of naar het werk of van een beroepsziekte van wie de arbeidsongeschiktheid ten minste 30 pct. bedraagt"},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-89dd4f980dffb05748376fcb","quote":"of door een werknemer die in staat van primaire ongeschiktheid of van invaliditeit is en die arbeid verricht met toestemming van de adviserende geneesheer"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-6ee9a9d11cedd3aa16bafe17","quote":"Met uitzondering van aangepaste arbeid in het kader van moederschapsbescherming, dient de aard van het risico waaraan de betrokkene blootgesteld is, niet meegedeeld te worden aangezien het niet aangewezen is deze informatie aan de werkgever op te vragen."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-18982cf9c145b3edc33bfa04","quote":"een tijdelijke aanpassing van de arbeidsomstandigheden of van de risicogebonden werktijden van de betrokken werkneemster;"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-18982cf9c145b3edc33bfa04","quote":"zorgt de werkgever ervoor dat de betrokken werkneemster andere in haar toestand toelaatbare arbeid kan verrichten;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"overplaatsing naar werk overdag;"},{"id":"e9","sourceId":"health-insurance-royal-decree-1996-07-03","passageId":"p-388f82c6f62020a408995c50","quote":"en van wie het loon, ontvangen na de aanpassing van de arbeidsomstandigheden of de risicogebonden werktijden of na de verandering van arbeidsplaats, lager ligt dan het loon uit haar gewone activiteit, kan aanspraak maken op een moederschapsuitkering waarvan het bedrag wordt vastgesteld op 60 % van het verschil"},{"id":"e10","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-89dd4f980dffb05748376fcb","quote":"of artikel 43bis, tweede lid, van de arbeidswet van 16 maart 1971"},{"id":"e11","sourceId":"health-insurance-royal-decree-1996-07-03","passageId":"p-388f82c6f62020a408995c50","quote":"<KB 2018-02-04/01, art. 1, 263; Inwerkingtreding : 01-01-2018>"},{"id":"e12","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Inwerkingtreding : 1 januari 2003 (ART. (1))"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-18982cf9c145b3edc33bfa04","quote":"<W 1995-04-03/44, art. 5, 014; Inwerkingtreding : 15-05-1995>"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"<W 1995-04-03/44, art. 6, 014; Inwerkingtreding : 15-05-1995>"}],"actor":{"text":"Employers of workers doing adapted work at a lower wage.","evidenceIds":["e2"]},"action":{"text":"Declare adapted work with loss of wage in two kinds: as a maternity-protection measure for a pregnant, recently delivered or breastfeeding worker, and other adapted work by a victim of a work or commuting accident or occupational disease with at least 30% incapacity, or by a worker in primary incapacity or invalidity working with the consent of the medical adviser, in each case for a wage lower than that of the usual activity.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"According to the Report, except for maternity protection the nature of the risk is not communicated, as it is not appropriate to ask the employer for it.","evidenceIds":["e5"]},{"text":"The maternity-protection measures are those of arts. 42 and 43 of the Labour Act: where a risk is found, a temporary adaptation of working conditions or risk-related working hours or, failing that, other permitted work (art. 42, § 1, 1° and 2°), and a transfer to day work for a worker who may not be required to work at night (art. 43); art. 32 also cites art. 43bis, second paragraph, of the Labour Act, which is not set out here.","evidenceIds":["e6","e7","e8","e10"]},{"text":"Where the wage after such a maternity-protection measure (adapted working conditions or hours, or another workplace) is lower than the wage from her usual activity, the worker can claim a maternity benefit of 60 pct. of the difference between the lost wage and the occupational income she receives after the measure (art. 219ter, § 1 of the royal decree of 3 July 1996).","evidenceIds":["e9"]}],"quantities":[{"text":"Incapacity of at least 30% for adapted work after a work accident, commuting accident or occupational disease.","evidenceIds":["e3"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-89dd4f980dffb05748376fcb). Research package rq-aab06618621564e72f7a608365cdb8d6 (p-6ee9a9d11cedd3aa16bafe17, report on arts. 31 to 34).","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022). The extraction replaces some characters with placeholders.","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026 follow-up: arts. 42, 43 and 43bis of the Labour Act (labour-act-1971) were read. They oblige the employer to adapt the work or give other work; whether the wage drops is not in those articles. Where neither measure is possible the contract is suspended (art. 42, § 1, 3°), which is not adapted work.","9 December 2026, archived texts: art. 219ter of the royal decree of 3 July 1996 implementing the Health Insurance Act (health-insurance-royal-decree-1996-07-03, Justel, text updated to 23 November 2026) was read: it gives the benefit that tops up a lower wage after a measure under arts. 42, § 1, first paragraph, 1° or 2°, or 43, § 1, second paragraph, 1° of the Labour Act. The ceiling on the difference (art. 87 of the coordinated Act) and the definition of the lost wage (art. 113) were not read. Art. 219bis of the same decree (benefit of 78.237 pct. where the contract is suspended) concerns the case that is not adapted work.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: such workers could have reduced planned hours, but Flie should not store the medical reason; this is health data under the GDPR and the Privacy Act.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-01-01","evidenceIds":["e11","e12","e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 219ter, Art. 32, Art. 42, Art. 43. An earlier wording may have applied before this date. The other quote from the royal decree of 10 June 2001 comes from the Report to the King, which was published with it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527

- inputSha256: `bd9ec628d3d987e83bbb956ee74e5929b970f4523e0d33b73174398561d4898e`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-0607278c8995da0bec129e00 (context), wellbeing-at-work-code-2017/p-4ac301ea67946bf09c997a19 (cited), wellbeing-at-work-code-2017/p-0316f9bfcfcf57a498a7b09f (cited), wellbeing-at-work-code-2017/p-8647453ddc771bdab898e1b9 (context), wellbeing-at-work-code-2017/p-e4f88de8c78c2ea7342936c2 (cited), wellbeing-at-work-code-2017/p-2a7609ac4c0ff3053431146d (cited), wellbeing-at-work-code-2017/p-b17d63d0d85663519fc68876 (context), wellbeing-at-work-code-2017/p-d8830999138076d0b85675dd (cited), wellbeing-at-work-code-2017/p-6feae6c64c281cf6426a2ea8 (cited), wellbeing-at-work-code-2017/p-52af36501fe69342716f2e37 (context), wellbeing-at-work-code-2017/p-ae887d5765e7c311a3191580 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527","kind":"reference","title":"A group of employers may set up a common internal prevention service if the chapter II conditions are met and it offers demonstrable added value; it is 'large' with more than ten employers, more than 2000 workers or its own medical department, otherwise 'small'; a small service is notified to the HUA directorate with a current list of employers, a large service needs the Minister's authorisation on the responsible employer's application on the FPS form (Code arts. II.2-1, II.2-2, II.2-4, II.2-5, II.2-9, II.2-10)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4ac301ea67946bf09c997a19","quote":"De groep van werkgevers bestaat uit meer dan tien werkgevers;"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4ac301ea67946bf09c997a19","quote":"De groep van werkgevers stelt in totaal meer dan 2000 werknemers tewerk"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4ac301ea67946bf09c997a19","quote":"De groep van werkgevers beschikt over een eigen departement belast met het medisch toezicht."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0316f9bfcfcf57a498a7b09f","quote":"op voorwaarde dat deze gemeenschappelijke interne dienst een aantoonbare meerwaarde biedt voor het preventiebeleid van de betrokken werkgevers"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2a7609ac4c0ff3053431146d","quote":"een actuele lijst van alle bij de gemeenschappelijke interne dienst betrokken werkgevers, hun hoofdactiviteit en aantal werknemers;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0316f9bfcfcf57a498a7b09f","quote":"kunnen werkgevers een gemeenschappelijke interne dienst voor preventie en bescherming op het werk oprichten overeenkomstig de bepalingen in deze titel"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4ac301ea67946bf09c997a19","quote":"opgericht door een groep van werkgevers die aan geen van de criteria bedoeld in 1"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6feae6c64c281cf6426a2ea8","quote":"meldt de oprichting van de gemeenschappelijke interne dienst zo snel mogelijk aan de algemene directie HUA, en maakt eveneens een actuele lijst van alle betrokken werkgevers over"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e4f88de8c78c2ea7342936c2","quote":"De Minister kan aan de verantwoordelijke werkgever, die optreedt namens een groep van werkgevers"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e4f88de8c78c2ea7342936c2","quote":"de toelating geven om voor de groep van werkgevers een grote gemeenschappelijke interne dienst op te richten overeenkomstig de procedure bepaald in dit hoofdstuk"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2a7609ac4c0ff3053431146d","quote":"De verantwoordelijke werkgever dient de aanvraag tot oprichting van een gemeenschappelijke interne dienst in bij de algemene directie HUA aan de hand van het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0316f9bfcfcf57a498a7b09f","quote":"en voor het bevorderen van het welzijn op het werk van hun werknemers"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0316f9bfcfcf57a498a7b09f","quote":"Een groep van werkgevers mag een kleine gemeenschappelijke interne dienst oprichten als:"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0316f9bfcfcf57a498a7b09f","quote":"de procedure bepaald in hoofdstuk III van deze titel gevolgd wordt;"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0316f9bfcfcf57a498a7b09f","quote":"Een groep van werkgevers mag een grote gemeenschappelijke interne dienst oprichten als:"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0316f9bfcfcf57a498a7b09f","quote":"de procedure bepaald in hoofdstuk IV van deze titel wordt gevolgd;"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0316f9bfcfcf57a498a7b09f","quote":"de werkingsregels bepaald in hoofdstuk V van deze titel worden nageleefd."},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"Een groep van werkgevers mag een gemeenschappelijke interne dienst oprichten als de volgende voorwaarden vervuld zijn:"},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"de gemeenschappelijke interne dienst is bevoegd voor alle werknemers die door de betrokken werkgevers worden tewerkgesteld;"},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"er bestaat een juridische, economische, geografische of technische band tussen de betrokken werkgevers;"},{"id":"e23","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"er wordt aangetoond dat de gemeenschappelijke interne dienst een duidelijke meerwaarde heeft voor de betrokken werkgevers en een effici"},{"id":"e24","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"er bestaat een akkoord tussen de betrokken werkgevers over de organisatie van de gemeenschappelijke interne dienst"},{"id":"e25","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"minstens de helft van een voltijdse betrekking bedraagt;"},{"id":"e26","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"elke betrokken werkgever duidt een contactpersoon aan die tewerkgesteld is in de onderneming of instelling van die werkgever"},{"id":"e27","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"er bestaat een akkoord tussen de betrokken werkgevers als zij een beroep wensen te doen op de deskundigheden ergonomie, arbeidshygi"},{"id":"e28","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"er bestaat een akkoord van alle betrokken Comit"},{"id":"e29","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"vragen de betrokken werkgevers de tussenkomst van de ambtenaar belast met het toezicht."},{"id":"e30","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"neemt de ambtenaar een gemotiveerde beslissing over de oprichting van de gemeenschappelijke interne dienst"},{"id":"e31","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4ac301ea67946bf09c997a19","quote":"berekend overeenkomstig artikel II.1-2"},{"id":"e32","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4ac301ea67946bf09c997a19","quote":"<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>"},{"id":"e33","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"<Ingevoegd bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"A group of employers wishing to set up a common internal service for prevention and protection at work.","evidenceIds":["e4"]},"action":{"text":"May set up a common internal service if the conditions below are met. Small service: one of the employers notifies the establishment to the HUA directorate-general as soon as possible and sends a current list of all the employers concerned; the archived text provides for a notification only, with no authorisation step. Large service: the Minister may authorise it; the responsible employer, acting for the group, files the application with the HUA directorate-general on the FPS form, attaching the documents showing that the chapter II conditions are met, a current list of the employers concerned with their main activity and headcount and, where applicable, the agreements on an existing medical department and on a management committee.","evidenceIds":["e8","e10","e11","e12","e13","e6"]},"conditions":[{"text":"A large common service is one whose group has more than ten employers, more than 2000 workers in total (counted under art. II.1-2 par. 2) or its own medical-surveillance department; any other is small. A small service follows the procedure of chapter III of title 2 (notification), a large one that of chapter IV (authorisation).","evidenceIds":["e1","e2","e31","e3","e9","e16","e18"]},{"text":"A common service must offer demonstrable added value for the prevention policy of the employers concerned and for promoting the well-being at work of their workers.","evidenceIds":["e4","e14"]},{"text":"A group may set up a small service only if the chapter II conditions are met, the chapter III procedure is followed and the chapter V operating rules are complied with; it may set up a large service only if the chapter II conditions are met, the chapter IV procedure is followed and the chapter V operating rules are complied with (art. II.2-2 pars. 2 and 3).","evidenceIds":["e15","e16","e17","e18","e19"]},{"text":"The chapter II conditions of art. II.2-4 are cumulative: the service is competent for all workers of the employers concerned; there is a legal, economic, geographical or technical link between the employers; a clear added value and a more efficient prevention policy than separate internal services are shown; the employers agree on the organisation of the service, with a minimum time for its advisers such that the sole or leading prevention adviser spends at least half of a full-time post on prevention tasks; each employer designates a contact person; the employers agree where they wish to use the ergonomics, occupational hygiene or psychosocial expertise of workers of one or more of them; and all the Committees concerned agree on the establishment, the appointment of the advisers and their working time. Failing the Committees' agreement the employers ask the inspector to intervene, who hears the parties and, if no conciliation is reached, takes a reasoned decision on the establishment.","evidenceIds":["e20","e21","e22","e23","e24","e25","e26","e27","e28","e29","e30"]}],"limitations":["Research package rq-2cfdb43305d825c446dd2d314ea1d92a (wellbeing-at-work-code-2017). Passages: p-4ac301ea67946bf09c997a19 (Art. II.2-1), p-0316f9bfcfcf57a498a7b09f (Art. II.2-2), p-8647453ddc771bdab898e1b9 (Art. II.2-3), p-2a7609ac4c0ff3053431146d (Art. II.2-10); also read: p-d8830999138076d0b85675dd (Art. II.2-4), p-6feae6c64c281cf6426a2ea8 (Art. II.2-5), p-e4f88de8c78c2ea7342936c2 (Art. II.2-9). Revised after an independent review (Fable, 10 December 2026); the review no longer binds and a new review is needed.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Title 2 was replaced by the royal decree of 26 March 2024 (in force 1 July 2024 per the Justel footnotes). Chapter III and IV procedures were read only in arts. II.2-5, II.2-9 and II.2-10; arts. II.2-6 (change of the service, agreement of all employers and Committees) and II.2-7 (notification of a changed employer list; duty to apply for authorisation when a large-service criterion is met), arts. II.2-11 to II.2-16 (rest of the large-service procedure) and II.2-17 (operating rules, one shared external service) were seen or skimmed and are not separately proposed. The public-sector case of art. II.2-2 par. 4 (an employer obliged to set up several internal services under art. 36 of the Act) is not proposed.","Unresolved currency doubt (bounded): the archived art. II.2-3 (an application 'tot oprichting van een gemeenschappelijke interne dienst' by 'de aanvrager' on the FPS form) carries a footnote of the royal decree of 12 May 2024 (art. 54, in force 20 June 2024) and stands under a chapter heading marked repealed, while the rest of title 2 carries the replacement by the royal decree of 26 March 2024. Its wording does not fit the new structure, in which a small service is notified (art. II.2-5) and a large one is applied for by the responsible employer (art. II.2-10 par. 1). It is therefore unknown whether art. II.2-3 is the text in force after 1 July 2024 or a remnant of the old title shown by the consolidation; the two royal decrees as published in the Belgian Official Gazette are not archived and were not read. This proposition does not rely on art. II.2-3 (passage p-8647453ddc771bdab898e1b9) and does not state that an application is required for a small service.","Relevance to Flie: low; noted for completeness. One company per installation, so Flie would not model a group of employers.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e32","e33"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. II.2-1, Art. II.2-2, Art. II.2-10, Art. II.2-5, Art. II.2-9, Art. II.2-4. An earlier wording may have applied before this date. The date concerns setting up a service under this wording. Common services authorised before 1 July 2024 may fall under transitional rules of the royal decree of 26 March 2024; that decree is not archived, so those rules are not verified and not stated here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e3e7bea6-80c6-41ed-a268-6188c62f2e78

- inputSha256: `5d0f384b1368dc5294575ec4419ede3c23a23b915b8b42cbf8a2a9bfdd56a1b8`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-83e3c7eb5cc3c4b521dabe11 (context), wellbeing-at-work-code-2017/p-faa609bd6e87ac040d9373a1 (cited), wellbeing-at-work-code-2017/p-335635e5d58af47e72689924 (context), wellbeing-at-work-code-2017/p-57086ee801c6694d84929f27 (context), wellbeing-at-work-code-2017/p-bfa6bf639d29fe79f662dfb4 (cited), wellbeing-at-work-code-2017/p-dafa1b60548aeb55877dde80 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e3e7bea6-80c6-41ed-a268-6188c62f2e78","kind":"obligation","title":"Codex on well-being at work arts. VI.4-13, § 1 and VI.4-16, 2°: a first asbestos removal recognition is valid for two years, during which the recognised company must make at least one notification under arts. VI.3-27 and VI.3-28 of activity in its domain, undergo at least two inspections by the TWW directorate on that activity and undergo two inspections by the accredited certification body; if within two years of the grant it has notified and carried out no activity in its domain, the recognition lapses ex officio","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faa609bd6e87ac040d9373a1","quote":"geldt voor twee jaar."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faa609bd6e87ac040d9373a1","quote":"Gedurende deze periode is de erkende onderneming verplicht :"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faa609bd6e87ac040d9373a1","quote":"melding te doen, bedoeld in de artikelen VI.3-27 en VI.3-28 betreffende de uitoefening van de activiteit in het domein waarop de erkenning betrekking heeft;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faa609bd6e87ac040d9373a1","quote":"ten minste twee onderzoeken te ondergaan uitgevoerd door de algemene directie TWW; deze onderzoeken betreffen de uitoefening van de activiteit in het domein waarop de erkenning betrekking heeft;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faa609bd6e87ac040d9373a1","quote":"twee onderzoeken te ondergaan uitgevoerd door de geaccrediteerde certificatie-instelling."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bfa6bf639d29fe79f662dfb4","quote":"De erkenning vervalt ambtshalve indien"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bfa6bf639d29fe79f662dfb4","quote":"gedurende een periode van twee jaar te rekenen vanaf het toekennen van de erkenning, de erkende onderneming geen enkele activiteit heeft"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bfa6bf639d29fe79f662dfb4","quote":"gemeld en"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bfa6bf639d29fe79f662dfb4","quote":"uitgeoefend in het domein waarop zijn erkenning betrekking heeft."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faa609bd6e87ac040d9373a1","quote":"<KB 2025-12-19/29, art. 51, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bfa6bf639d29fe79f662dfb4","quote":"<KB 2025-12-19/29, art. 53, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"A company holding a first recognition under book VI title 4 chapter I.","evidenceIds":["e1","e2"]},"action":{"text":"During the two-year period of the first recognition: make at least one notification under arts. VI.3-27 and VI.3-28 concerning the exercise of the activity in the domain of the recognition; undergo at least two inspections by the TWW directorate general concerning that activity; and undergo two inspections by the accredited certification body.","evidenceIds":["e2","e3","e4","e5"]},"timing":[{"text":"The first recognition granted on an application under this chapter is valid for two years (art. VI.4-13, § 1, first paragraph).","evidenceIds":["e1"]},{"text":"Consequence: the recognition lapses ex officio if, during two years from its grant, the recognised company has notified and carried out no activity in the domain of its recognition (art. VI.4-16, 2°, as amended on 22 December 2025).","evidenceIds":["e6","e7","e8","e9"]}],"quantities":[{"text":"At least one notification; at least two TWW inspections; two certification-body inspections; a two-year period.","evidenceIds":["e1","e3","e4","e5"]}],"limitations":["Split on 2026-12-12 from lk-9600e4d0-c017-47b9-bc73-85f56f15b096 (research package rq-088a12889ab6324717d205eaac3460c0, passages p-57086ee801c6694d84929f27, p-83e3c7eb5cc3c4b521dabe11, p-faa609bd6e87ac040d9373a1).","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Arts. VI.4-12, VI.4-13 and VI.4-15 to VI.4-16 carry amendments by the royal decree of 19 December 2025 (arts. 50 to 53), in force 22 December 2025 according to the Justel notes; the archived amending decree (asbestos-codex-amendment-royal-decree-2025-12-19) was not re-read for this split.","'ten minste' before 'één melding' is not quoted because 'één' carries U+FFFD in the extraction; the minimum of one notification is read from passage p-faa609bd6e87ac040d9373a1.","Art. VI.4-16, 2° speaks of a period of two years from the grant of 'the recognition' and is not limited by its wording to a first recognition.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9600e4d0-c017-47b9-bc73-85f56f15b096","evidenceIds":["e1"],"note":"Atomic successor: the first-recognition period and its minimum duties under art. VI.4-13, § 1, with the ex officio lapse of art. VI.4-16, 2° that follows from them."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.4-13, Art. VI.4-16. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804

- inputSha256: `163ea7391c1974e5cbc8d46fa261c9d012af81c3f387a03d5f8e2f508c1b7fd3`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-552098d552bba887c88bed4a (context), working-time-definitions-royal-decree-2001/p-a909060b424871d0979ccf92 (cited), working-time-definitions-royal-decree-2001/p-58507b0d92d4972d5cb7cae8 (cited), working-time-definitions-royal-decree-2001/p-3d7e94dbbc22c8ec3682e51b (context), working-time-definitions-royal-decree-2001/p-dbe47cd5b70a99de4907cc79 (cited), working-time-definitions-royal-decree-2001/p-7d34726c0c99748eabbf6b6f (context), royal-decree-1974-04-18/p-db7e52db2677454f22c87610 (context), royal-decree-1974-04-18/p-3b339fa4ead9d3403e6bd58c (cited), royal-decree-1974-04-18/p-1a3a0aea0b02f5cc1199aad9 (context), working-time-definitions-royal-decree-2001/p-0a65b2d00d68638a4ec1e2ac (context), working-time-definitions-royal-decree-2001/p-7075ec7f0a738456d2069621 (context), working-time-definitions-royal-decree-2001/p-8f8c9cd6ff9171d075425776 (cited), working-time-definitions-royal-decree-2001/p-0e66122979d603b3a634418c (context), royal-decree-1974-04-18/p-cc4c193a9bbd16927ad85d89 (context), royal-decree-1974-04-18/p-d8d77d7092eecf5d04fad503 (cited), royal-decree-1974-04-18/p-2bb3f827087fe27af07f8232 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804","kind":"definition","title":"Royal decree of 10 June 2001 art. 21: replacement day for a public holiday that falls on a Sunday or a usual day of inactivity; per the Report, the employer keeps paying replacement days within 30 days after a suspension for illness, accident or maternity starts","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-a909060b424871d0979ccf92","quote":"Onder \" vervangingsdag van een feestdag \" wordt verstaan de afwezigheid op het werk ingevolge vervanging van een feestdag die samenvalt met een zondag of een gewone inactiviteitsdag, overeenkomstig de bepalingen van afdeling 2, hoofdstuk II van de wet van 4 januari 1974 betreffende de feestdagen"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-a909060b424871d0979ccf92","quote":"met uitzondering van de vervangingsdag bedoeld in artikel 22."},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-dbe47cd5b70a99de4907cc79","quote":"De vervangingsdag van een feestdag wordt afzonderlijk gedefinieerd aangezien de werkgever ertoe gehouden is het loon verder te betalen voor vervangingsdagen die zich situeren in de periode van dertig dagen die volgt op de aanvang van de schorsing van de arbeidsovereenkomst ingevolge ziekte of ongeval van gemeen recht, arbeidsongeval of beroepsziekte, of bevallingsrust."},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-dbe47cd5b70a99de4907cc79","quote":"Voor deze dagen worden geen uitkeringen toegekend."},{"id":"e5","sourceId":"royal-decree-1974-04-18","passageId":"p-3b339fa4ead9d3403e6bd58c","quote":"in de periode van dertig dagen die volgt op de aanvang van de schorsing der uitvoering van de arbeidsovereenkomst, zo die schorsing het gevolg is van :"},{"id":"e6","sourceId":"royal-decree-1974-04-18","passageId":"p-3b339fa4ead9d3403e6bd58c","quote":"a) een ziekte of een ongeval;"},{"id":"e7","sourceId":"royal-decree-1974-04-18","passageId":"p-3b339fa4ead9d3403e6bd58c","quote":"De werknemer behoudt het recht op het loon voor de feestdagen die vallen :"},{"id":"e8","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-58507b0d92d4972d5cb7cae8","quote":"bedoelde dag die gelegen is in een periode van tijdelijke werkloosheid en waarvoor de werkgever loon verschuldigd is"},{"id":"e9","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Inwerkingtreding : 1 januari 2003 (ART. (1))"},{"id":"e10","sourceId":"royal-decree-1974-04-18","passageId":"p-d8d77d7092eecf5d04fad503","quote":"Inwerkingtreding : 24 april 1974"}],"actor":{"text":"Employers declaring replacement days for public holidays.","evidenceIds":["e1"]},"action":{"text":"Declare as a replacement day the absence on a day that replaces a public holiday coinciding with a Sunday or a usual day of inactivity, under section 2 of chapter II of the Public Holidays Act.","evidenceIds":["e1"]},"conditions":[{"text":"According to the Report, the replacement day is defined separately because the employer must keep paying wage for replacement days in the thirty days after the start of a suspension for illness, accident, occupational disease or maternity rest, and no benefits are granted for those days.","evidenceIds":["e3","e4"]},{"text":"The thirty-day rule the Report refers to is art. 12, 3° of the royal decree of 18 April 1974: the worker keeps the wage for the public holidays falling in the thirty days after the start of a suspension caused by illness or accident, by a work accident or occupational disease with total incapacity, by pregnancy or maternity rest, or by a strike or lock-out meeting art. 11.","evidenceIds":["e7","e5","e6"]}],"exceptions":[{"text":"A replacement day in a period of temporary unemployment is covered by art. 22.","evidenceIds":["e2","e8"]}],"quantities":[{"text":"Thirty days after the start of the suspension (Report).","evidenceIds":["e3"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-a909060b424871d0979ccf92, p-dbe47cd5b70a99de4907cc79).","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022). The extraction replaces some characters with placeholders.","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026 follow-up: art. 12 of the royal decree of 18 April 1974 (royal-decree-1974-04-18) was read: it sets the thirty-day rule (3°) and a fourteen-day rule for other suspensions (4°). Art. 12 speaks of public holidays; that a replacement day is treated as the public holiday it replaces follows from the Public Holidays Act (public-holidays-act-1974), which was not re-read here.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: replacement days chosen by the company (or by PC 124 agreement) could be recorded as their own calendar entries.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e9","e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 21, Art. 22, Art. 12. The other quotes from the royal decree of 10 June 2001 come from the Report to the King, which was published with it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e8a0b04a-db53-4498-8c0e-ae7a842bba10

- inputSha256: `6574c8d1bd6c56de58d9ec87feb19e41c7ba1ed58d2f907f8f2b6d37e5c88097`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-0cdaf297960b780ba2c8398b (context), wellbeing-at-work-code-2017/p-46c0052a3dd4d3e67ad3d1b2 (cited), wellbeing-at-work-code-2017/p-32946baade452e2bca4537df (context), wellbeing-at-work-code-2017/p-c6ff6a29780dc041bb94340f (context), wellbeing-at-work-code-2017/p-1c91bbd6631bd448a4cfb83a (cited), wellbeing-at-work-code-2017/p-de461527ff030cc0d5f9a92b (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8a0b04a-db53-4498-8c0e-ae7a842bba10","kind":"obligation","title":"On the results of a periodic health assessment, where the worker's health requires it, the occupational physician proposes to the employer appropriate individual and collective prevention or protection measures (such as reduced exposure, workstation adaptation, training, assessing similarly exposed workers, a new risk analysis, ending exposure or temporary transfer); individual measures follow chapter V of book I title 4 and collective measures taken are notified to the Committee (Code art. I.4-33)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46c0052a3dd4d3e67ad3d1b2","quote":"Op grond van de resultaten van de periodieke gezondheidsbeoordeling, en wanneer de gezondheidstoestand van de werknemer dit vereist, stelt de [1 preventieadviseur-arbeidsarts]1 aan de werkgever alle gepaste individuele en collectieve preventie- of beschermingsmaatregelen voor."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46c0052a3dd4d3e67ad3d1b2","quote":"de duur, intensiteit of frequentie van de blootstelling aan dergelijke agentia of belasting te verminderen;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46c0052a3dd4d3e67ad3d1b2","quote":"de risicoanalyse opnieuw uit te voeren met betrekking tot de specifieke risico's van de werkpost of activiteit"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46c0052a3dd4d3e67ad3d1b2","quote":"de betrokken werknemer niet meer bloot te stellen aan een agens of belasting bedoeld in artikel I.4-1"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46c0052a3dd4d3e67ad3d1b2","quote":"De maatregelen betreffende elke individuele werknemer worden genomen overeenkomstig de bepalingen van hoofdstuk V van deze titel die de beslissingen van de [1 preventieadviseur-arbeidsarts]1 regelen."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46c0052a3dd4d3e67ad3d1b2","quote":"De collectieve maatregelen die genomen zijn worden ter kennis gebracht van het Comit"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1c91bbd6631bd448a4cfb83a","quote":"Onverminderd de specifieke of aanvullende verplichtingen die in andere bepalingen van deze codex worden opgelegd, is deze titel van algemene toepassing."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46c0052a3dd4d3e67ad3d1b2","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The occupational physician, who proposes the measures to the employer.","evidenceIds":["e1"]},"action":{"text":"Propose to the employer all appropriate individual and collective prevention or protection measures, which may consist of: reducing the duration, intensity or frequency of exposure; reorganising or adapting the workstation, activity, work methods or conditions; training or information; assessing the health of similarly exposed workers; redoing the risk analysis; no longer exposing the worker or temporarily transferring him.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"On the basis of the results of the periodic health assessment and where the worker's health requires it.","evidenceIds":["e1"]},{"text":"Measures concerning an individual worker are taken under chapter V of book I title 4 (decisions of the occupational physician); collective measures that were taken are notified to the Committee (the text does not name who notifies).","evidenceIds":["e5","e6"]},{"text":"Scope: book I, title 4 (health surveillance) applies generally, without prejudice to specific or additional obligations in other provisions of the Code (art. I.4-1, § 1).","evidenceIds":["e7"]}],"timing":[{"text":"Amended by the royal decree of 14 May 2019 (physician's title), in force 21 June 2019; the later marker in the passage (royal decree of 17 December 2025, in force 1 January 2026) concerns the following section heading, not this article.","evidenceIds":["e8"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","Chapter V of book I title 4 (procedures for the physician's decisions, consultation and appeal) is not stated in this record.","For Flie: no medical data; at most an office-entered note that a collective measure was notified to the Committee.","LR5 improvement 2026-12-16: split from lk-000ce0a7-da59-44f1-bef6-44afa214abb7, which two blind Opus reviews (run-lr5-opus-w13-874f-a and -b, 16 December 2026) found joined four rules of arts. I.4-32 and I.4-33 with different actors and triggers; this record states art. I.4-33 only from the archived text.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-000ce0a7-da59-44f1-bef6-44afa214abb7","evidenceIds":["e1","e6"],"note":"Atomic successor: art. I.4-33 (physician's proposals of measures, collective measures notified to the Committee)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e8","e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. I.4-33, Art. I.4-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9

- inputSha256: `f3bbdfb4259ab6423b75b41a8988210f79557242f8e871c534fc60167c080371`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-d9fce468d5aea4f4d689be6f (context), working-time-definitions-royal-decree-2001/p-1dba838aa51da8aac7c180d1 (cited), working-time-definitions-royal-decree-2001/p-77612cd457f3cdae436b6fdf (cited), working-time-definitions-royal-decree-2001/p-7969b13e5276744cd56138c7 (cited), working-time-definitions-royal-decree-2001/p-847b83319552133cb977c80f (context), rsz-dmfa-working-time-codification/p-fd695a8eae795d1f432dd1c3 (context), rsz-dmfa-working-time-codification/p-d5e68ef60a65925295f74e91 (cited), rsz-dmfa-working-time-codification/p-2acf779e02f5e3d7af1e1f17 (context), working-time-definitions-royal-decree-2001/p-7075ec7f0a738456d2069621 (context), working-time-definitions-royal-decree-2001/p-8f8c9cd6ff9171d075425776 (cited), working-time-definitions-royal-decree-2001/p-0e66122979d603b3a634418c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9","kind":"reference","title":"Report to the King on the royal decree of 10 June 2001: the employer is the authentic source of working-time data on the performance, suspension and end of the employment contract, declared once and electronically in the multifunctional declaration","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-1dba838aa51da8aac7c180d1","quote":"De invoering van een multifunctionele aangifte heeft als doel de werkgever toe te laten de gegevens inzake lonen en arbeidstijden van werknemers, nodig voor de berekening en de inning van de bijdragen en de berekening van uitkeringen van sociale zekerheid, eenmalig en elektronisch mee te delen."},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-1dba838aa51da8aac7c180d1","quote":"De bedoeling is dat eenmaal gegevens meegedeeld zijn, ze via het netwerk van de Kruispuntbank voor alle sectoren van sociale zekerheid beschikbaar zijn."},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-77612cd457f3cdae436b6fdf","quote":"Op basis van de analyses van de arbeidstijdgegevens werd immers vastgesteld dat de huidige begrippen zoals arbeidsdag, gewerkte dag, bezoldigde dag, gelijkgestelde dag per sector een andere betekenis hebben."},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-77612cd457f3cdae436b6fdf","quote":"arbeidstijdgegevens die betrekking hebben op de schorsing van de uitvoering van de arbeidsovereenkomst;"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-7969b13e5276744cd56138c7","quote":"Voor voormelde soorten arbeidstijdgegevens wordt de werkgever beschouwd als zijnde de authentieke bron van informatie."},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-7969b13e5276744cd56138c7","quote":"Voor deze gegevens wordt de werkgever niet geacht de bron van informatie te zijn. Zij zijn niet opgenomen in onderstaand besluit."},{"id":"e7","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-7969b13e5276744cd56138c7","quote":"Er dient te worden opgemerkt dat het aantal gedefinieerde arbeidstijdgegevens niet overeenstemt met het aantal codes voorzien in de aangifte"},{"id":"e8","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-77612cd457f3cdae436b6fdf","quote":"arbeidstijdgegevens die betrekking hebben op de uitvoering van de arbeidsovereenkomst;"},{"id":"e9","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-d5e68ef60a65925295f74e91","quote":"Voor de gewone codes is de werkgever de authentieke bron: enkel hij kan aanduiden om welk soort arbeidstijdgegeven het gaat."},{"id":"e10","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-d5e68ef60a65925295f74e91","quote":"waarvoor de werkgever wel de authentieke bron is voor het aantal dagen of uren afwezigheid, maar meestal niet voor de kwalificatie ervan."},{"id":"e11","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Inwerkingtreding : 1 januari 2003 (ART. (1))"}],"actor":{"text":"Employer of employees covered by the employee social-security schemes.","evidenceIds":["e1","e5"]},"action":{"text":"Is regarded as the authentic source of the working-time data on the performance, suspension and end of the employment contract, which it communicates once and electronically so that they are available to all social-security sectors through the Crossroads Bank network.","evidenceIds":["e1","e2","e8","e4","e5"]},"conditions":[{"text":"The harmonised definitions replace sector-specific notions such as working day, worked day, paid day and assimilated day, which had different meanings per sector.","evidenceIds":["e3"]},{"text":"RSZ guidance (DmfA instructions 2026/4, not law) keeps this principle: for the ordinary codes the employer is the authentic source of the kind of working-time data; for the indicative codes (for example a day of temporary unemployment) the employer is the authentic source of the number of days or hours of absence but usually not of their qualification.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Data held by a social-security institution or another authority (for example controlled unemployment days or days covered by a health-insurance benefit) are not sourced from the employer and are not in the decree.","evidenceIds":["e6"]}],"quantities":[{"text":"The number of defined working-time data items does not match the number of codes in the declaration.","evidenceIds":["e7"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-1dba838aa51da8aac7c180d1, p-77612cd457f3cdae436b6fdf, p-7969b13e5276744cd56138c7).","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022). The extraction replaces some characters with placeholders.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026 follow-up: the current RSZ instructions on the codification of working-time data (rsz-dmfa-working-time-codification, instructions 2026/4, guidance, not law) were read and confirm the Report's principle. The Report describes the situation in 2001 and the planned multifunctional declaration; the number of defined data items does not match the number of declaration codes.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: Flie is not the employer's declaration channel; its time and absence records could feed a payroll provider, but Flie must not present them as the declared social-security data.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e11"],"note":"Entry into force of the royal decree of 10 June 2001 according to Justel. The quotes from this decree come from the Report to the King, which was published with it, not from an article."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f5160b47-311e-44eb-8a47-5bdfef88eb8a

- inputSha256: `9739dc3bf864bc44ae7a9691bde4abeb7dafc2a0dd822807e52e2213a35fd448`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-62176f84d4d93e814357c1a1 (context), wellbeing-at-work-code-2017/p-016aa41f3613553dd0a09e31 (cited), wellbeing-at-work-code-2017/p-3f497cb7b25809e29fedae82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f5160b47-311e-44eb-8a47-5bdfef88eb8a","kind":"prohibition","title":"Student workers may not operate motorised equipment for moving, lifting, stacking or storing loads or loading and unloading lorries, except that from 18 they may drive a platform truck or pallet truck (max. 6 km/h pedestrian-controlled, 16 km/h rider-controlled) and from 16 a pedestrian-controlled pallet truck (max. 6 km/h), with dead-man controls, responsible and trained operators, supervision and prior advice of the Committee and prevention adviser (Codex art. X.3-11/1)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"De bediening van gemotoriseerde toestellen die dienen voor het verplaatsen, heffen, stapelen, stockeren of destockeren van lasten of voor het laden en lossen van vrachtwagens"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"is verboden voor de personen bedoeld in artikel X.3-2,"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"die tenminste 18 jaar oud zijn, een platformtruck of een transpallet bedienen, onder de volgende voorwaarden :"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"de snelheid van het rijden in onbelaste toestand met deze toestellen en op vlak terrein is beperkt tot 6 km per uur voor toestellen met meelopende bestuurder en tot 16 km per uur voor de toestellen met meerijdende bestuurder;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"die tenminste 16 jaar oud zijn, een transpallet bedienen, onder de volgende voorwaarden :"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"het gaat om een toestel met meelopende bestuurder, waarvan de snelheid beperkt is tot 6 km per uur;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"voldoende zin voor verantwoordelijkheid hebben en een adequate opleiding hebben gekregen voor het veilig besturen ervan;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"de bedieningsorganen van de toestellen zijn van een type dat een permanente actie van de bestuurder vereist"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"de werkgever vraagt, vooraleer deze personen te werk te stellen, het advies van het comit"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-10,"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"in de ondernemingen of opslagplaatsen, alsook op de plaatsen die periodiek of tijdelijk worden gebruikt voor de organisatie van evenementen"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"<Ingevoegd bij KB 2019-05-22/18, art. 5, 009; Inwerkingtreding : 30-06-2019>"}],"actor":{"text":"Employer of student workers (art. X.3-2, 1°, e).","evidenceIds":["e2"]},"action":{"text":"Do not let student workers operate motorised equipment for moving, lifting, stacking, storing or de-storing loads or loading and unloading lorries in undertakings, warehouses or event sites.","evidenceIds":["e1","e11","e2"]},"exceptions":[{"text":"From 18: a platform truck or pallet truck, unladen travel speed on flat ground limited to 6 km/h (pedestrian-controlled) or 16 km/h (rider-controlled), hold-to-run controls returning to neutral and braking, operators with sufficient responsibility and adequate training, the supervision measures of art. X.3-10 and prior advice of the Committee and prevention adviser.","evidenceIds":["e3","e4","e8","e7","e10","e9"]},{"text":"From 16: a pedestrian-controlled pallet truck limited to 6 km/h under the same conditions.","evidenceIds":["e5","e6","e8","e7","e10","e9"]}],"quantities":[{"text":"Speed limits 6 km/h and 16 km/h; minimum ages 16 and 18.","evidenceIds":["e4","e6"]}],"limitations":["Research package rq-e3e825f55ceb9b19d50b069430a659ed. Passages cited: p-016aa41f3613553dd0a09e31.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The article names undertakings, warehouses and event sites; whether a construction site counts as an undertaking under this article was not checked. Telehandlers and forklifts on sites are not covered by the exceptions.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-30","evidenceIds":["e12"],"note":"Start of Art. X.3-11/1, which the royal decree of 22 May 2019 (art. 5) inserted in the Codex."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ffd44207-075e-4225-85eb-2c519d82b381

- inputSha256: `9d364800d67f579efc020f6aaef9025615b593eabe7a013f6c7664d40c5e91c3`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-9140e9aa2f60ee217c371b38 (context), working-time-definitions-royal-decree-2001/p-45625552f7df22d516941265 (cited), working-time-definitions-royal-decree-2001/p-6f3af85f22f83b110646401b (context), working-time-definitions-royal-decree-2001/p-f9f8e881c92a8b86d322a4b0 (context), working-time-definitions-royal-decree-2001/p-ef00b64a8c9a60772b1f4775 (cited), working-time-definitions-royal-decree-2001/p-7eb2119fa33bdadfc8a5719e (context), working-time-definitions-royal-decree-2001/p-9300d3f67fbf3c5461be9250 (context), working-time-definitions-royal-decree-2001/p-6ee9a9d11cedd3aa16bafe17 (cited), working-time-definitions-royal-decree-2001/p-ebf5eac054d4e8cd8e2d0e45 (cited), working-time-definitions-royal-decree-2001/p-44ecc03c887f0a7defe74706 (context), employment-contracts-act-1978/p-93573d772f2e6fac88e0339b (context), employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (cited), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context), working-time-definitions-royal-decree-2001/p-7075ec7f0a738456d2069621 (context), working-time-definitions-royal-decree-2001/p-8f8c9cd6ff9171d075425776 (cited), working-time-definitions-royal-decree-2001/p-0e66122979d603b3a634418c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ffd44207-075e-4225-85eb-2c519d82b381","kind":"definition","title":"Royal decree of 10 June 2001 art. 53: temporary unemployment for technical breakdown under art. 49 of the Employment Contracts Act, excluding the period in which the manual worker keeps the normal wage (art. 36)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-45625552f7df22d516941265","quote":"Onder \" tijdelijke werkloosheid ingevolge technische stoornis \" wordt verstaan de afwezigheid op het werk wegens schorsing van de uitvoering van de arbeidsovereenkomst krachtens artikel 49 van de wet van 3 juli 1978"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-45625552f7df22d516941265","quote":"met uitzondering van de periode waarbinnen de werkman het recht op normaal loon behoudt."},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-ef00b64a8c9a60772b1f4775","quote":"Onder \" technische stoornis in de onderneming \" wordt verstaan de afwezigheid op het werk ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst met behoud van het normaal loon in toepassing van artikel 49"},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-6ee9a9d11cedd3aa16bafe17","quote":"niet ten laste kan worden genomen door de werkloosheidsverzekering."},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-ebf5eac054d4e8cd8e2d0e45","quote":"\" tijdelijke werkloosheid ingevolge technische stoornis \" (artikel 53)"},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-ebf5eac054d4e8cd8e2d0e45","quote":"De aangifte ervan moet de sector de mogelijkheid bieden een beslissing te nemen inzake de toekenning ervan."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"moet beschouwd worden als de eerste dag van de periode van zeven dagen."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"wanneer hij weigert elk vervangingswerk te aanvaarden"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>"},{"id":"e14","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Inwerkingtreding : 1 januari 2003 (ART. (1))"},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"<W 2011-07-04/03, art. 5, 073; Inwerkingtreding : 01-10-2011>"}],"actor":{"text":"Employers whose workers' contracts are suspended for a technical breakdown in the company.","evidenceIds":["e1"]},"action":{"text":"Temporary unemployment for technical breakdown means the absence under art. 49 of the Employment Contracts Act after the period in which the manual worker keeps the normal wage; the paid period itself is technical breakdown with normal wage, defined separately in art. 36.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"According to the Report, temporary unemployment under arts. 51 to 60 (including art. 53) can be borne by unemployment insurance and its declaration lets the sector decide on the benefit, whereas the paid technical-breakdown absence of art. 36 cannot.","evidenceIds":["e4","e5","e6"]},{"text":"Under art. 49 of the Employment Contracts Act the manual worker keeps the normal wage for seven days from the date of the technical breakdown; the working day interrupted by the breakdown and paid under art. 27 counts as the first of the seven days. The worker loses that wage by refusing suitable replacement work.","evidenceIds":["e7","e8","e9"]},{"text":"The employer notifies the National Employment Office (RVA) electronically of the date and nature of the breakdown and the start of the suspension at the latest on the first working day after the breakdown, and sends the list of the workers concerned within six days; an employer who does not, or does so late, owes the normal wage for six days from the first day of unemployment (art. 49).","evidenceIds":["e10","e11","e12"]}],"quantities":[{"text":"Seven days of normal wage from the date of the breakdown; notification by the first working day after it and list of workers within six days; six days of normal wage as the sanction for a missing or late notification (art. 49 of the Employment Contracts Act).","evidenceIds":["e7","e10","e11","e12"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-45625552f7df22d516941265). Research package rq-aab06618621564e72f7a608365cdb8d6 (p-6ee9a9d11cedd3aa16bafe17, p-ebf5eac054d4e8cd8e2d0e45, report on arts. 35 to 60). Art. 36 (p-ef00b64a8c9a60772b1f4775) lies outside the packages and is cited as context.","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022). The extraction replaces some characters with placeholders.","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026 follow-up: art. 49 of the Employment Contracts Act (employment-contracts-act-1978) was read and its paid period and notifications are now in the claims. The King's detailed rules for the electronic notification, and the director's refusal to recognise a breakdown (in which case the wage stays due for the whole suspension), were not read further. PC 124 rules on recovering allowances for technical, weather and economic unemployment are covered by the P1-040 propositions on the supplementary unemployment CAO.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: a site stop for a breakdown could be recorded with its own reason so that paid days and temporary-unemployment days can be separated in the export; Flie must not file the unemployment declaration.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10: the action was reworded from an instruction (\"Declare as ...\") to the definition art. 53 gives; the art. 49 duties in the conditions repeat lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055 for context and are left unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-10-01","evidenceIds":["e15","e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 49, § 1 of the Employment Contracts Act and of Art. 53 and Art. 36 of the royal decree of 10 June 2001. The footnote of 1 October 2012 concerns Art. 49, § 2, which this record does not state. The other quotes from the royal decree come from the Report to the King, which was published with it. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-76f0d7ef-7dd1-4e78-b995-4162e662d93b

- inputSha256: `8c4b1b25a23a43a971f1ae7de7ce572ea68b6d9b0cd59dd33069a302d449d8ed`
- dependencyDigests: `{}`
- passages: accident-declaration-royal-decree-2003/p-75248c1f962d00ee900c1108 (context), accident-declaration-royal-decree-2003/p-0bf58d79d257f0a87d521748 (cited), accident-declaration-royal-decree-2003/p-2ce63a16611b3a1427f7b643 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-76f0d7ef-7dd1-4e78-b995-4162e662d93b","kind":"deadline","title":"Royal decree of 12 March 2003, art. 6: when the base wage cannot be computed from the employer's social security (DmfA) declaration, the employer sends the insurer a detailed statement of gross pay earned in the year before the accident within 10 working days of a request by the insurer, the victim or an inspector; a copy of the individual account may replace it","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-0bf58d79d257f0a87d521748","quote":"In de gevallen waar het basisloon niet kan berekend worden op basis van de aangifte bedoeld in artikel 21 van de wet van 27 juni 1969"},{"id":"e2","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-0bf58d79d257f0a87d521748","quote":"maakt de werkgever een omstandige opgave van de bruto bezoldigingen verdiend tijdens het jaar dat het ongeval voorafgaat, over aan de verzekeringsonderneming en dit binnen 10 werkdagen :"},{"id":"e3","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-0bf58d79d257f0a87d521748","quote":"a) na de ontvangst van het verzoek van de verzekeringsonderneming of van de getroffenen gericht aan de werkgever;"},{"id":"e4","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-0bf58d79d257f0a87d521748","quote":"b) na de ontvangst van het verzoek van de in artikel 87 van de wet bedoelde ambtenaren."},{"id":"e5","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-0bf58d79d257f0a87d521748","quote":"Deze opgave mag vervangen worden door een kopie van de individuele rekening."},{"id":"e6","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-0bf58d79d257f0a87d521748","quote":"<KB 2004-06-22/31, art. 22, 003; Inwerkingtreding : 01-10-2004>"},{"id":"e7","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-0bf58d79d257f0a87d521748","quote":"stelt het model van dit formulier vast."},{"id":"e8","sourceId":"accident-declaration-royal-decree-2003","passageId":"p-0bf58d79d257f0a87d521748","quote":"<KB 2017-11-23/22, art. 189, 007; Inwerkingtreding : 01-01-2017>"}],"actor":{"text":"Employer of a work-accident victim.","evidenceIds":["e2"]},"action":{"text":"Where the base wage cannot be calculated from the social security declaration (art. 21 of the law of 27 June 1969), sends the insurer a detailed statement of the gross pay earned in the year before the accident, on the model set by the management committee, or a copy of the individual account instead.","evidenceIds":["e1","e2","e5","e7"]},"timing":[{"text":"Within 10 working days after receiving the request of the insurer or of the victim(s), or of the officials referred to in art. 87 of the Act.","evidenceIds":["e2","e3","e4"]},{"text":"Wording in force since 1 October 2004 (royal decree of 22 June 2004).","evidenceIds":["e6"]}],"quantities":[{"text":"The statement covers gross pay earned during the year preceding the accident.","evidenceIds":["e2"]}],"limitations":["Research package rq-3a8c6ba091f804584aeede48fb4ecad6.","The 'individual account' is understood to be the employer's individual wage account per worker under the social documents rules; not verified in this batch. What counts as pay for this purpose follows art. 35 of the Act (separate proposition).","Source: royal decree of 12 March 2003 on the manner and time limit for declaring a work accident, Justel consolidated text as archived (accident-declaration-royal-decree-2003; text updated to 3 May 2024, last amendment by royal decree of 24 April 2024 in force 13 May 2024). The passages have no version ID; force on the research date (8 December 2026) and any later amendment were not verified.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them.","For Flie: the declaration is the employer's (or its agent's) act towards its accident insurer, normally electronically; Flie can at most record an incident and remind the office of the deadline, and must not present a recorded incident as a filed declaration. Flie's current scope was not compared.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e8","e6"],"note":"Start of the full wording quoted in this record. The duty itself (art. 6, first paragraph) has applied since 1 October 2004 (royal decree of 22 June 2004, art. 22); the change with effect from 1 January 2017 only touched the name of the management committee that sets the form."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-96341ae9-bc33-407f-9f6e-d04b1cca2ac0

- inputSha256: `a1bd05164708577f0754e8d46c7ca62a1e050486da9140bde318a64d2fa8172b`
- dependencyDigests: `{}`
- passages: accidents-at-work-act-1971/p-73b058cbe9f191d69c3845b8 (context), accidents-at-work-act-1971/p-7c1fbed08a351178779ef9ac (cited), accidents-at-work-act-1971/p-a828203a57dc251368efad8a (cited), accidents-at-work-act-1971/p-5913f94b2ed9c87a0e671b3f (context), accidents-at-work-act-1971/p-54a1afb2af3d02befd526561 (cited), accidents-at-work-act-1971/p-2e3f355c676558b3b214c873 (context), accidents-at-work-act-1971/p-580946cf9499e940a5342ec2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-96341ae9-bc33-407f-9f6e-d04b1cca2ac0","kind":"definition","title":"Accidents at Work Act art. 8 § 1: an accident on the way to and from work is a work accident; the way is the normal route between residence and workplace (from leaving to re-crossing the threshold), including reasonable detours for car-pooling and taking children to childcare or school; the worker is deemed at work during union or works-council duties, training in working hours and visits to the occupational physician","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"Wordt eveneens als arbeidsongeval aangezien het ongeval dat zich voordoet op de weg naar en van het werk."},{"id":"e2","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"Onder de weg naar en van het werk wordt verstaan het normale trajekt dat de werknemer moet afleggen om zich van zijn verblijfplaats te begeven naar de plaats waar hij werkt, en omgekeerd."},{"id":"e3","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"in het kader van gemeenschappelijk woon-werkverkeer"},{"id":"e4","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"met het oog op het wegbrengen of ophalen van de kinderen naar of van de kinderopvangplaats of de school."},{"id":"e5","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"Het trajekt van of naar de verblijfplaats begint zodra de werknemer de dorpel van zijn hoofd- of tweede verblijf verlaat en eindigt zodra deze weer overschreden wordt."},{"id":"e6","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"De werknemer wordt geacht zich eveneens op de plaats waar hij werkt te bevinden, wanneer hij onder meer:"},{"id":"e7","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"met de uitdrukkelijke of stilzwijgende toelating van de werkgever vormingslessen bijwoont welke tijdens de normale arbeidsuren plaatshebben."},{"id":"e8","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"een vergadering van de ondernemingsraad of het veiligheidscomit"},{"id":"e9","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"zich aanmeldt bij de [3 preventieadviseur-arbeidsarts]3"},{"id":"e10","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"Het traject blijft normaal indien de werknemer de nodige en redelijkerwijze te verantwoorden omwegen maakt"},{"id":"e11","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"met de uitdrukkelijke of stilzwijgende toelating van de werkgever een opdracht als vakbondsafgevaardigde of vertegenwoordiger van de werknemers vervult;"},{"id":"e12","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"voor een spontane raadpleging in toepassing van de wetgeving op het gezondheidstoezicht van de werknemers;"},{"id":"e13","sourceId":"accidents-at-work-act-1971","passageId":"p-7c1fbed08a351178779ef9ac","quote":"<W 1991-07-12/33, art. 1, 019; Inwerkingtreding : 06-10-1991>"},{"id":"e14","sourceId":"accidents-at-work-act-1971","passageId":"p-54a1afb2af3d02befd526561","quote":"Inwerkingtreding : 1 januari 1972"},{"id":"e15","sourceId":"accidents-at-work-act-1971","passageId":"p-a828203a57dc251368efad8a","quote":"<KB 2021-11-07/05, art. 6, 098; Inwerkingtreding : 12-12-2021>"}],"actor":{"text":"Worker travelling between residence and workplace, and the employer, insurer and courts applying the Act.","evidenceIds":["e1","e2"]},"action":{"text":"Treats an accident on the way to and from work as a work accident; the way is the normal route the worker must take from residence to workplace and back, starting when the worker leaves the threshold of the main or second residence and ending when it is crossed again.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"The route stays normal with necessary and reasonably justified detours for joint commuting with others in a vehicle, or to take children to or collect them from childcare or school.","evidenceIds":["e10","e3","e4","e13"]},{"text":"The worker is also deemed to be at the workplace when, among other things, carrying out union-delegate or worker-representative duties there with the employer's express or tacit permission, attending a works-council or safety-committee meeting, attending training during normal working hours with the employer's permission, or reporting to the occupational physician for a spontaneous consultation or a pre-return visit.","evidenceIds":["e6","e11","e8","e7","e12","e9"]}],"timing":[{"text":"The Act is in force from 1 January 1972; the detour rules from 6 October 1991.","evidenceIds":["e14","e13"]}],"limitations":["Research package rq-50f15b9e0deb27b3de740630c9923881. Art. 8 § 2 (assimilated routes) is a separate proposition.","Source: Accidents at Work Act of 10 April 1971, Justel consolidated text as archived (accidents-at-work-act-1971; text updated to 5 June 2024). The passages have no version ID; force on the research date (8 December 2026) and later amendments were not verified. The title notes that several articles (22bis, 22ter, 23, 25, 32bis, 73, 77bis) were amended by the law of 13 July 2006 with an undetermined commencement date.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them.","Whether a given event is a work accident is decided by the insurer, Fedris or the labour court, not by the employer or Flie.","For Flie: Flie does not track location; any route or travel-time record (for example mobility allowances or travel time under PC 124) is a separate record and does not establish the 'normal route'.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-12-12","evidenceIds":["e15","e9","e14","e13"],"note":"Start of the full wording quoted in this record. The change of 12 December 2021 only touched the words 'preventieadviseur-arbeidsarts' (occupational physician). The commuting rule and the detour rules are older: the Act has been in force since 1 January 1972 and the quoted detour amendment since 6 October 1991."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf

- inputSha256: `f6a6415222a7760bf88a89176d4722134b1cc2a1db5aa8ec601baac9f24493a2`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-6cd4e6139391e95c7e14a58e (context), annual-holidays-royal-decree-1967/p-13448e5963882ccc56dcd0a6 (cited), annual-holidays-royal-decree-1967/p-cf326c25c4ce9f8c0c8da0e1 (context), annual-holidays-royal-decree-1967/p-23da641cab9149f5d3e9fb50 (context), annual-holidays-royal-decree-1967/p-a3947e53321173d3d4dc5a2c (cited), annual-holidays-royal-decree-1967/p-2dea5fa6fff1957683c97cf1 (context), holiday-royal-decree-2023-02-08/p-a3639e9ff974d419d9b63640 (context), holiday-royal-decree-2023-02-08/p-c7b4c5d1b66217eff4bef0f5 (cited), holiday-royal-decree-2023-02-08/p-543f759d35dca2aaa04ad1dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf","kind":"definition","title":"Royal decree 30 March 1967 art. 3: legal holiday length is pro rata to days actually worked plus assimilated days in the holiday service year (the preceding calendar year)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-13448e5963882ccc56dcd0a6","quote":"wordt vastgesteld naar rata van het aantal effectief gewerkte dagen, vervat in het vakantiedienstjaar en de in dit dienstjaar met (dagen normale werkelijke arbeid) gelijkgestelde dagen van arbeidsonderbreking."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-13448e5963882ccc56dcd0a6","quote":"Onder vakantiedienstjaar wordt verstaan het kalenderjaar dat het jaar voorafgaat waarin de vakantie dient te worden toegekend."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-13448e5963882ccc56dcd0a6","quote":"laat de overdracht van vakantie de definities van de begrippen \"vakantiedienstjaar\" en \"vakantiejaar\" onverlet."},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-a3947e53321173d3d4dc5a2c","quote":"Voor de berekening van de duur van de vakantie, worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen van arbeidsonderbreking die voor de berekening van het vakantiegeld in aanmerking komen krachtens de artikelen 16 tot 19"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-a3947e53321173d3d4dc5a2c","quote":"de dagen inhaalrust in de sector bouwbedrijf en de dagen inhaalrust in het kader van arbeidsduurvermindering"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-13448e5963882ccc56dcd0a6","quote":"<KB 2023-02-08/08, art. 1, 063; Inwerkingtreding : 01-01-2023>"},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-a3947e53321173d3d4dc5a2c","quote":"<KB 2004-06-22/31, art. 5, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje>"},{"id":"e8","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-c7b4c5d1b66217eff4bef0f5","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."}],"actor":{"text":"Employees subject to the annual holidays rules (general provisions, title I).","evidenceIds":["e1"]},"action":{"text":"The length of legal holiday is set pro rata to the number of days actually worked in the holiday service year and the days of interruption assimilated to normal actual work days in that year.","evidenceIds":["e1"]},"conditions":[{"text":"Holiday service year means the calendar year preceding the year in which holiday must be granted; carry-over of holiday does not change the definitions of holiday service year and holiday year.","evidenceIds":["e2","e3"]},{"text":"Art. 36 (manual workers, legislation, as amended with effect from 1 January 2003): for the length of holiday, normal work days include the interruption days that count for holiday pay under arts. 16 to 19, other paid absences on which holiday contributions are due, legal and collectively agreed holiday days, supplementary holiday, construction catch-up rest days and working-time-reduction rest days.","evidenceIds":["e4","e5"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","The day-count table converting worked and assimilated days into legal holiday days is in art. 35 (not in this package). Art. 36, read on 2026-12-08, counts construction catch-up rest days and working-time-reduction rest days as normal work days for holiday length (see conditions). For Flie, a worker's current-year holiday entitlement is based on the previous calendar year and cannot be derived from current-year attendance alone."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e6","e7","e8"],"note":"Start of the wording quoted in this record (art. 3, as amended by the royal decree of 8 February 2023). That decree has effect from 1 January 2023 and applies for the first time to holiday year 2024, holiday service year 2023, so the sentence on carrying over holiday does not cover holiday year 2023. The pro rata rule itself is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-03ea1704-403a-4a01-a5a0-d98df80867da

- inputSha256: `d640912fd501a1bdd701e254614cb6dbba41d4ab89c65ca6c5969dad8f6b7aed`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-7369491d43cda0a5e5d451d5 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-315c51ec6cab8ff62f0daab3 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-94209ac941dae1ea04ef90b7 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-b71187adbaffdb127bcf4121 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-60b78326c55fad5a9e8590ab (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-f75ff931aeaab6924f4fc05a (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), wellbeing-at-work-code-2017/p-746fca20efb77037e88be0e6 (context), wellbeing-at-work-code-2017/p-d4673e9953f63912e2780462 (cited), wellbeing-at-work-code-2017/p-68cf8520ac43b9878181fc89 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-40150918f1635f8b4c68b2ca (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-246245d79da2a371dbd4dbc0 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-dded9c9ab39f889abf1e7af9 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-18ded2ce21651ace0752c31a (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-d33f837697dd3ed0a0aece45 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-ff160017e4fe7cdd94711b66 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03ea1704-403a-4a01-a5a0-d98df80867da","kind":"obligation","title":"In a hermetically sealed asbestos zone no worker may work more than two hours without interruption unless the occupational physician advises favourably on well-defined conditions; working time is organised on the basis of a risk analysis with breaks against physical strain, and visual and auditory contact with someone outside the zone must always be possible (Codex annex VI.3-4, point 3 and 4, replaced by royal decree of 19 December 2025, annex II)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"De organisatie van de arbeidstijd, bedoeld in artikel VI.3-66"},{"id":"e2","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"De organisatie van de arbeidstijd is het voorwerp van een risicoanalyse, die rekening houdt met de bijzondere arbeidsomstandigheden."},{"id":"e3","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"Geen enkele werknemer mag langer dan twee uur ononderbroken in een hermetisch afgesloten zone werken."},{"id":"e4","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"Mits gunstig advies van de preventieadviseur-arbeidsarts mag onder welomschreven voorwaarden gedurende langere periodes worden gewerkt."},{"id":"e5","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"Pauzes worden ingelast om te vermijden dat er een belasting ontstaat ten gevolge van de zwaarte van het werk."},{"id":"e6","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-315c51ec6cab8ff62f0daab3","quote":"Visueel contact met de plaatsen waar de werken worden uitgevoerd en auditief contact met een persoon buiten de hermetische zone is op elk ogenblik mogelijk."},{"id":"e7","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-60b78326c55fad5a9e8590ab","quote":"2.3.20 Organisatie van de arbeidstijd Beschrijving van de maatregelen i.v.m. de organisatie van de arbeidstijd, met name in functie van de fysische belasting, schriftelijk advies van de preventieadviseur-arbeidsarts, controles. S"},{"id":"e8","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4673e9953f63912e2780462","quote":"De werkgever organiseert de arbeidstijd volgens de bepalingen van bijlage VI.3-4, 3, na voorafgaand advies van het Comit"},{"id":"e10","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e12","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-246245d79da2a371dbd4dbc0","quote":"In dezelfde codex wordt de bijlage VI.3-4 vervangen door de bijlage II gevoegd bij dit besluit."},{"id":"e13","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-d33f837697dd3ed0a0aece45","quote":"In dezelfde codex wordt de bijlage VI.4-2 vervangen door de bijlage III bij dit besluit."}],"actor":{"text":"Employer whose workers work in a hermetically sealed asbestos zone.","evidenceIds":["e1","e3","e9"]},"action":{"text":"Organises working time on the basis of a risk analysis of the particular conditions, lets no worker work more than two hours without interruption in the zone, and builds in breaks to avoid strain; visual contact (windows or cameras) and auditory contact with a person outside the zone are possible at all times.","evidenceIds":["e2","e3","e5","e6"]},"conditions":[{"text":"The employer organises the working time after prior advice of the Committee for prevention and protection at work (Codex art. VI.3-66).","evidenceIds":["e9"]},{"text":"Recognised companies document their working-time measures, including the occupational physician's written advice, in the technical referential kept at the head office.","evidenceIds":["e7"]}],"exceptions":[{"text":"Longer periods are allowed under well-defined conditions with the favourable advice of the prevention adviser-occupational physician.","evidenceIds":["e4"]}],"timing":[{"text":"In force from 22 December 2025.","evidenceIds":["e8"]}],"limitations":["Source: royal decree of 19 December 2025 amending the Codex on well-being at work with regard to asbestos (asbestos-codex-amendment-royal-decree-2025-12-19), archived Justel text of the amending decree. Its art. 64 sets entry into force on 22 December 2025; the FPS guidance states it was published in the Belgian Official Gazette on 30 December 2025. The Justel consolidated Codex is also archived (wellbeing-at-work-code-2017) and shows book VI, titles 3 and 4, and annexes VI.3-4 and VI.4-2 as amended by this decree; annex VI.3-2 is not reproduced there (image not included). Unamended surrounding provisions not named in this proposition were not read. Later amendments were not verified.","The extracted text replaces accented characters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-sentence. Read the original before relying on the wording.","Art. VI.3-66 is read from the archived consolidated Codex (wellbeing-at-work-code-2017); it refers to annex VI.3-4, point 3, for the rule itself.","Relevance for Flie: a time record could show continuous periods in a zone, but Flie does not track zone entries and must not add worker-screen steps by default; continuous location tracking is out of scope.","Flie does not plan or supervise asbestos removal; the relevance is records the company may keep in Flie (site, people present, training, notifications). Asbestos removal needs a recognised or listed company and a specialist prevention set-up that Flie does not replace.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e8","e10","e11","e12","e13"],"note":"Entry into force of the royal decree of 19 December 2025 (art. 64). The quoted rules are in annex VI.3-4, points 3 and 4 (replaced by art. 36 and annex II of that decree) and annex VI.4-2 (replaced by art. 57 and annex III). Art. VI.3-66 of the Codex, which refers to annex VI.3-4, is older: Justel shows 12 June 2017 as the start of the Codex."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cd667035-d177-4513-9c71-46c59c7edbbd

- inputSha256: `7ec8bef4cfcf040a83f9792576dc4e66ab4ff0765c0bbce296276a867ca86c26`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-70eb1d9c62e2200d41a2baf9 (context), collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (cited), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (cited), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cd667035-d177-4513-9c71-46c59c7edbbd","kind":"obligation","title":"Mandatory contents of a collective labour agreement, including entry-into-force date and amended agreements","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"In de overeenkomst moet het volgende voorkomen :"},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"4. de personen, de bedrijfstak of de ondernemingen en het gebied waarvoor de overeenkomst geldt"},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"5. de geldigheidsduur van de overeenkomst voor bepaalde tijd of de wijze en termijnen van opzegging"},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"6. de datum van inwerkingtreding, indien de overeenkomst niet in werking treedt op de datum waarop zij wordt gesloten;"},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"7. de datum waarop de overeenkomst wordt gesloten;"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"10. de datum en het registratienummer van de voorheen neergelegde collectieve arbeidsovereenkomst of collectieve arbeidsovereenkomsten die door de overeenkomst worden gewijzigd, verlengd of opgeheven."},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-a3ad05756a53178d34f9bc2b","quote":"De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16."},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-a3ad05756a53178d34f9bc2b","quote":"<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>"},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-7e3db4a46db79635f21cedba","quote":"<W 2012-03-29/01, art. 55, 025; Inwerkingtreding : 09-04-2012>"}],"actor":{"text":"Parties concluding a collective labour agreement.","evidenceIds":["e1"]},"action":{"text":"Must state in the agreement: the organisations, the joint body, the signatories, the scope (persons, sector, undertakings, territory), duration or termination terms, the entry-into-force date if different from conclusion, the conclusion date, signatures, enterprise numbers for company agreements, and the date and registration number of agreements it amends, extends or repeals.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Scope need not be stated where the agreement applies to all employers and employees under the joint body that concluded it.","evidenceIds":["e2"]}],"exceptions":[{"text":"An agreement that does not meet art. 16 (or arts. 13 and 14) is refused for deposit.","evidenceIds":["e7"]}],"timing":[{"text":"If no separate date is stated, the agreement enters into force on its conclusion date.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","Useful for Flie's agreement metadata (registration number, conclusion date, entry into force, duration, amended agreements). The art. 16 items are read from the agreement text itself; Gazette deposit notices (art. 25) only summarise them. Deposit is refused for non-compliance (art. 18, para. 2).","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-03-01","evidenceIds":["e8","e9"],"note":"Start of the wording of art. 18 (refusal of deposit) quoted in this record. The mandatory contents of art. 16 are older: the last change that Justel shows in that article, item 10, started on 9 April 2012."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e9e2edd6-2348-40be-80e8-20c20f4fed19

- inputSha256: `c7674e3797c7a85d55b7dddc5f6e6149c9c6d0a82255e3c5bb1679a76a9a3ec3`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-bfc5ba70d9236c2d317a7fe8 (context), collective-agreements-act-1968/p-70eb1d9c62e2200d41a2baf9 (cited), collective-agreements-act-1968/p-7e3db4a46db79635f21cedba (context), collective-agreements-act-1968/p-0515610c7e946541a576bd85 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (cited), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (context), collective-agreements-act-1968/p-eda07039b3a7c3ce65c89b6d (context), collective-agreements-act-1968/p-0ce0a2af631d6b3b043b734b (cited), collective-agreements-act-1968/p-8506a55283c4d0b9a3f7fc13 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e9e2edd6-2348-40be-80e8-20c20f4fed19","kind":"obligation","title":"Duration of a collective agreement and written termination on pain of nullity","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-70eb1d9c62e2200d41a2baf9","quote":"De overeenkomst wordt gesloten voor bepaalde tijd, voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-70eb1d9c62e2200d41a2baf9","quote":"Behoudens andersluidend beding in de overeenkomst kan elke partij de overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding opzeggen."},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-70eb1d9c62e2200d41a2baf9","quote":"Gedeeltelijke opzegging is alleen mogelijk indien de overeenkomst zulks uitdrukkelijk bepaalt."},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-70eb1d9c62e2200d41a2baf9","quote":"Opzegging geschiedt, op straffe van nietigheid, schriftelijk."},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-a3ad05756a53178d34f9bc2b","quote":"en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-a3ad05756a53178d34f9bc2b","quote":"<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>"},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Inwerkingtreding : 15 juli 1969"}],"actor":{"text":"Each party to a collective agreement.","evidenceIds":["e2"]},"action":{"text":"May terminate an open-ended agreement or a fixed-term agreement with renewal clause, unless the agreement provides otherwise; termination must be in writing on pain of nullity and is deposited under art. 18.","evidenceIds":["e2","e4","e5"]},"conditions":[{"text":"The agreement is concluded for a fixed term, an indefinite term, or a fixed term with renewal clause.","evidenceIds":["e1"]}],"exceptions":[{"text":"Partial termination only where the agreement expressly allows it.","evidenceIds":["e3"]},{"text":"The agreement itself may exclude or regulate termination.","evidenceIds":["e2"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","Notice periods and modalities depend on each agreement (art. 16, 5°). For Flie: an agreement's end date or termination must be checked against the agreement and its deposit, not assumed.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-03-01","evidenceIds":["e6","e7"],"note":"Start of the wording of art. 18 (deposit) quoted in this record. Art. 15, on duration and written termination, shows no amendment in the archived text; the Act has been in force since 15 July 1969."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-db28f869-44f3-4ffa-ac97-b79c43071bfc

- inputSha256: `1b3deb1b5b5c81d227747dfabfca2a887189b9e035f2a8b5a2758c5942c1828a`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002/p-7744be163d22f8d3dce2fd99 (context), dimona-royal-decree-2002/p-c9add839c3a5e69398edb453 (cited), dimona-royal-decree-2002/p-383c723c1867d3d705485d7c (context), dimona-royal-decree-2002/p-ceebf788a16547c797f1671e (context), dimona-royal-decree-2002/p-f125515e82f072faaa76d961 (cited), dimona-royal-decree-2002/p-85480e90dbf748cb10295dcc (context), dimona-royal-decree-2002/p-45118158c16774ab680d4ca8 (context), dimona-royal-decree-2002/p-afcc666280f409bcce311959 (cited), dimona-royal-decree-2002/p-059f4452a729911af3bc6887 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db28f869-44f3-4ffa-ac97-b79c43071bfc","kind":"reference","title":"The King may change the Dimona scope and the declared data by deliberated royal decree","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002","passageId":"p-c9add839c3a5e69398edb453","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het toepassingsgebied wijzigen."},{"id":"e2","sourceId":"dimona-royal-decree-2002","passageId":"p-c9add839c3a5e69398edb453","quote":"de in de artikelen 4 tot en met 9 bedoelde gegevens wijzigen en bepalen dat bijkomende gegevens in de aangifte moeten worden opgenomen."},{"id":"e3","sourceId":"dimona-royal-decree-2002","passageId":"p-f125515e82f072faaa76d961","quote":"In het besluit wordt aan de Koning de mogelijkheid ingeschreven om het toepassingsgebied van de onmiddellijke aangifte te wijzigen."},{"id":"e4","sourceId":"dimona-royal-decree-2002","passageId":"p-c9add839c3a5e69398edb453","quote":"<Ingevoegd bij W 2002-12-24/31, art. 206; Inwerkingtreding : 01-01-2003>"},{"id":"e5","sourceId":"dimona-royal-decree-2002","passageId":"p-afcc666280f409bcce311959","quote":"Inwerkingtreding : 1 januari 2003"}],"actor":{"text":"The King, by royal decree deliberated in the Council of Ministers.","evidenceIds":["e1"]},"action":{"text":"May change the scope and the data referred to in arts. 4 to 9, and require additional data.","evidenceIds":["e1","e2","e3"]},"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked. The archived HTML renders legacy-encoded characters as U+FFFD; quotes keep them.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","Inserted by Act of 24 December 2002, in force 1 January 2003. Any implementing decree after 31 March 2022 is not in the archive; the data set must be taken from the current official Dimona contract.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e4","e5"],"note":"Art. 12ter was inserted by the Act of 24 December 2002 with effect from 1 January 2003, the same day that the Justel title block gives as the entry into force of the decree. Justel shows no later amendment of the article."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1632c950-82b8-460c-a6ee-a6130e87be84

- inputSha256: `7df4b430923f0846b967593f1e4c278fa7a2135a1be0402a86163098afb704fd`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-c9caaca4f9d198e00dbe85e2 (context), employment-contracts-act-1978/p-41a4f362b8056ac07e725614 (cited), employment-contracts-act-1978/p-4d23906ceec946edee0900ec (context), employment-contracts-act-1978/p-b1bb079d828144efa40a1912 (context), employment-contracts-act-1978/p-b501366fff4b81727ff0aaee (cited), employment-contracts-act-1978/p-b4588adc6f6c492c1cfe8cb1 (cited), employment-contracts-act-1978/p-2f23e22860dc770fe9c88976 (context), employment-contracts-act-1978/p-6e84e365305c5a137ed37b5f (context), employment-contracts-act-1978/p-2400fd446a6de41f5c360b48 (cited), employment-contracts-act-1978/p-9f8478b4d71842e23bc0c19b (cited), employment-contracts-act-1978/p-b94c2313351d6a3e81d08133 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1632c950-82b8-460c-a6ee-a6130e87be84","kind":"financial","title":"White-collar employee keeps the wage for the first thirty days of incapacity, subject to the exceptions of arts. 70, 73 and 73/1 and the refusal grounds of art. 31 §§ 3/1 and 4","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-41a4f362b8056ac07e725614","quote":"De bediende die is aangeworven voor onbepaalde tijd, voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, behoudt het recht op zijn loon gedurende de eerste dertig dagen van arbeidsongeschiktheid wegens ziekte of ongeval."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-41a4f362b8056ac07e725614","quote":"geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-41a4f362b8056ac07e725614","quote":"met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-b501366fff4b81727ff0aaee","quote":"is het in de artikelen 70 en 71 bedoelde loon niet opnieuw verschuldigd als een nieuwe arbeidsongeschiktheid zich voordoet in de eerste [1 acht weken]1 na het einde van een periode van arbeidsongeschiktheid waarvoor het in de artikelen 70 en 71 bedoelde loon wordt betaald."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-b501366fff4b81727ff0aaee","quote":"voor het nog te lopen gedeelte van de periode van dertig of (veertien) dagen, als de eerste periode van arbeidsongeschiktheid geen aanleiding gaf tot betaling van het in de artikelen 70 en 71 bedoelde loon tijdens de periode van dertig of (veertien) dagen;"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-b501366fff4b81727ff0aaee","quote":"als de bediende een geneeskundig getuigschrift overlegt waaruit blijkt dat de nieuwe arbeidsongeschiktheid aan een andere ziekte of een ander ongeval is te wijten."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-b501366fff4b81727ff0aaee","quote":"(1)<W 2025-12-19/20, art. 38, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-b501366fff4b81727ff0aaee","quote":"is het in de artikelen 70 en 71 bedoelde loon niet verschuldigd aan de bediende :"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-b501366fff4b81727ff0aaee","quote":"die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-b501366fff4b81727ff0aaee","quote":"wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-b4588adc6f6c492c1cfe8cb1","quote":"van een aangepast of ander werk met toepassing van artikel 100, � 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte die geen beroepsziekte is, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-b4588adc6f6c492c1cfe8cb1","quote":"(3)<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-2400fd446a6de41f5c360b48","quote":"kan het recht worden ontzegd op het in de artikelen 52, 70, 71 en 112 bedoelde loon voor de dagen van ongeschiktheid die de dag van deze verwittiging, voorlegging of controle voorafgaan."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-2400fd446a6de41f5c360b48","quote":"in strijd met paragraaf 2, eerste lid, behoudens overmacht, nalaat zijn werkgever onmiddellijk op de hoogte te brengen van zijn arbeidsongeschiktheid of;"},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-2400fd446a6de41f5c360b48","quote":"in strijd met paragraaf 2, derde lid, nalaat om het geneeskundig getuigschrift binnen de voorgeschreven termijn voor te leggen of;"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-2400fd446a6de41f5c360b48","quote":"in strijd met paragraaf 3, behoudens wettige reden, zich aan de controle onttrekt,"},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-9f8478b4d71842e23bc0c19b","quote":"(1)<W 2013-12-26/08, art. 61, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-2400fd446a6de41f5c360b48","quote":"Vanaf de datum van het eerste controleonderzoek waartoe de werknemer werd uitgenodigd of de datum van het eerste huisbezoek van de controlearts, kan aan de werknemer het recht worden ontzegd op het in de artikelen 52, 70, 71, 112, 119.10 en 119.12 bedoelde loon, met uitzondering van de periode van arbeidsongeschiktheid waarover er geen betwisting is."},{"id":"e19","sourceId":"employment-contracts-act-1978","passageId":"p-9f8478b4d71842e23bc0c19b","quote":"is het recht op het in de artikelen 52, 70, 71, 112, 119.10 en 119.12 bedoelde loon verschuldigd voor de periode dat de werknemer als arbeidsongeschikt werd erkend naar aanleiding van de beslechting van het geschil."},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-b501366fff4b81727ff0aaee","quote":"<W 2025-12-19/20, art. 38, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-b4588adc6f6c492c1cfe8cb1","quote":"<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e22","sourceId":"employment-contracts-act-1978","passageId":"p-41a4f362b8056ac07e725614","quote":"<W 2022-03-17/11, art. 6, 102; Inwerkingtreding : 01-01-2022>"},{"id":"e23","sourceId":"employment-contracts-act-1978","passageId":"p-9f8478b4d71842e23bc0c19b","quote":"<W 2013-12-26/08, art. 61, 080; Inwerkingtreding : 01-01-2014>"}],"actor":{"text":"Employer of a white-collar employee (bediende) hired for an indefinite period, or for at least three months, or for a defined job normally requiring at least three months.","evidenceIds":["e1"]},"action":{"text":"Continues to pay the wage for the first thirty days of incapacity due to illness or accident.","evidenceIds":["e1"]},"exceptions":[{"text":"Art. 70, third paragraph: a white-collar employee employed under art. 17 § 1, first paragraph, 1° and 3° to 7°, of the royal decree of 28 November 1969, and in compliance with all the conditions laid down in art. 17 of that royal decree, has no right to wage for incapacity due to an illness other than an occupational disease or an accident other than a work accident or a commuting accident, unless a collective agreement declared generally binding by the King provides it.","evidenceIds":["e2","e3"]},{"text":"Art. 73 § 1, first paragraph: for incapacity due to an illness other than an occupational disease or an accident other than a work accident or a commuting accident, the art. 70 wage is not owed again when a new incapacity occurs within the first eight weeks after the end of a period of incapacity for which the art. 70 or 71 wage was paid. The words 'eight weeks' were inserted by the Act of 19 December 2025 (W 2025-12-19/20, art. 38), in force 1 January 2026 per the archived footnote; that Act and any transitional rules are not archived.","evidenceIds":["e4","e7"]},{"text":"Art. 73 § 1, second paragraph (exception to the relapse rule): the wage is nevertheless owed (1°) for the remaining part of the thirty-day period if the first period of incapacity did not give rise to payment of the wage for the whole thirty days, and (2°) if the employee produces a medical certificate showing that the new incapacity is due to another illness or another accident.","evidenceIds":["e5","e6"]},{"text":"Art. 73 § 2: for incapacity due to an illness other than an occupational disease or an accident other than a work accident or a commuting accident, the art. 70 wage is not owed to the employee (a) who had an accident during physical exercise in a sports competition or exhibition for which the organiser charges admission and the participants receive pay in any form, or (b) whose incapacity results from a serious fault (zware fout) the employee committed.","evidenceIds":["e8","e9","e10"]},{"text":"Art. 73/1: by derogation from the preceding provisions of the chapter, no wage is payable by the employer during the period of performing adapted or other work under art. 100 § 2 of the coordinated Health Insurance Act of 14 July 1994 for incapacity due to an illness other than an occupational disease, or an accident other than a work accident or commuting accident, that arose during that period. The words 'tijdens de periode van uitvoering' were inserted by W 2025-12-19/20, art. 41, in force 1 January 2026 per the archived footnote. This exclusion is also stated in lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a.","evidenceIds":["e11","e12"]},{"text":"Art. 31 § 3/1 (inserted by W 2013-12-26/08, art. 61, in force 1 January 2014 per the archived footnote): the right to the art. 70 wage may be refused (the text uses the passive 'kan ... worden ontzegd', a discretionary refusal, not an automatic loss) for the days of incapacity preceding the day of the notification, submission or control, when the employee, contrary to art. 31 § 2, first paragraph, and save force majeure, fails to inform the employer immediately of the incapacity; or, contrary to art. 31 § 2, third paragraph, fails to submit the medical certificate within the prescribed period; or, contrary to art. 31 § 3, and save legitimate reason, evades the medical control. Any one of the three grounds suffices. The notification and certificate duties themselves are stated in lk-5a9b2e15-d768-4124-95d3-d6ce682831ea.","evidenceIds":["e13","e14","e15","e16","e17"]},{"text":"Art. 31 § 4, third sentence: from the date of the first control examination to which the employee was invited, or of the control doctor's first home visit, the right to the art. 70 wage may be refused, except for the period of incapacity that is not disputed. Art. 31 § 6: without prejudice to § 4, the wage is owed for the period for which the employee was recognised as unfit for work following the settlement of the medical dispute (arbitration under art. 31 § 5).","evidenceIds":["e18","e19"]}],"timing":[{"text":"First 30 days of incapacity.","evidenceIds":["e1"]}],"quantities":[{"text":"Wage for 30 days.","evidenceIds":["e1"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 70. Article 71 (short employee contracts) and 73 were not read. Bereavement-day counting is in a separate proposition.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Review 2026-12-10 (Fable, against the saved texts): the proposition carried no register entry; REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns pay kept during a white-collar employee's incapacity, which is part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed.","LR5 improvement 2026-12-11: after the reviews in package lp-87cd247232a376b63cf73938, arts. 73 (p-b501366fff4b81727ff0aaee) and 73/1 (p-b4588adc6f6c492c1cfe8cb1) of the archived consolidated text were read and their limits on the art. 70 wage added as exceptions with verbatim quotes (e4-e12); the art. 70, third paragraph exception now states its condition of compliance with all conditions of art. 17 of the royal decree of 28 November 1969 (e3); the title no longer presents that exception as the only one. The Act of 19 December 2025 (W 2025-12-19/20), which set the eight-week relapse window in art. 73 § 1 and amended art. 73/1 from 1 January 2026, is not archived: its wording of the former rule and any transitional rules (for example for incapacities or earlier guaranteed-wage periods before 1 January 2026) are unverified and stay unknown. Earlier limitation 'Article 71 (short employee contracts) and 73 were not read' is superseded for art. 73; art. 71 remains outside this proposition. Existing quotes e1 and e2 are unchanged.","LR5 improvement 2026-12-11: after the reviews in package lp-b8b2e2e71d662febcac0f2ed, art. 31 §§ 3/1, 4 and 6 of the archived consolidated text (p-2400fd446a6de41f5c360b48, p-9f8478b4d71842e23bc0c19b) were read and added as limits on the art. 70 wage with verbatim quotes (e13-e19); the title now names them. Both are refusal powers ('kan ... worden ontzegd'), not automatic exclusions; whether a refusal is justified in a given case (force majeure, legitimate reason, the prescribed certificate period set by collective agreement or work rules) is a fact to be established and stays unknown here. Other limits may exist outside the articles read (for example art. 71 for short contracts, art. 31/2 on incapacity during annual holiday, collective agreements); the listed exceptions are not exhaustive."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e20","e21","e22","e23"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of arts. 70, 73, 73/1 and 31. An earlier wording may have applied before this date. The federal employment service (FOD WASO, news page on the return-to-work policy from 1 January 2026, read on 24 December 2026) says that the eight-week relapse period and the rule for incapacity during adapted work apply to incapacities that occur from 1 January 2026, and that a period of guaranteed wage already running is not interrupted. The Act of 19 December 2025 itself is not archived, so this first-application rule is not verified in the law."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-296fdba47166381747822a1e (context by lk-9cfb02f4-ad6a-4fe3-9c33-6e2de2a99392)

```text
Art. VI.3-60. De werkgever stelt, v��r de uitvoering van de werken, de maatregelen vast die zullen genomen worden in noodsituaties.
Het is verboden de werken aan te vatten of verder te zetten wanneer vastgesteld wordt dat niet voldaan is aan de voorwaarden zoals bedoeld in artikel VI.3-55, � 1.
Afdeling 5. - De hermetisch afgesloten zone
```

### wellbeing-at-work-code-2017 p-59ab263d900a790e2990faf5 (cited by lk-9cfb02f4-ad6a-4fe3-9c33-6e2de2a99392)

```text
Art. VI.3-61.[1 � 1.]1 Alle sloop- en verwijderingswerkzaamheden van asbest of asbesthoudende materialen die niet voorzien zijn in de afdelingen 3 en 4 van dit hoofdstuk, worden uitgevoerd volgens de methode van de hermetisch afgesloten zone.
Hiertoe neemt de werkgever preventiemaatregelen met betrekking tot de werkzone, waarvan de inhoud is bepaald in bijlage VI.3-4, 1.A.
[1 � 2. In afwijking van paragraaf 1, kan een andere methode toegepast worden indien het bijzondere constructies betreft waar de opstelling van een hermetische zone technisch niet haalbaar is.
In dat geval legt de werkgever die de sloop- en verwijderingswerken zal uitvoeren de volgende documenten ter goedkeuring voor aan de leidend ambtenaar TWW [2 ...]2:
1� de motivering waarom de opstelling van een hermetische zone technisch niet haalbaar is;
2� een beschrijving van de andere methode die hij zal toepassen en een motivering die aantoont dat deze andere methode minstens een equivalent beschermingsniveau garandeert;
3� een werkplan.
[2 Nadat de goedkeuring bedoeld in het tweede lid werd verkregen, wordt deze gevoegd bij het werkplan, en worden de werken gemeld overeenkomstig artikel VI.3-27.
Deze goedkeuring is enkel geldig voor de onderneming die deze heeft aangevraagd en voor de werf waarvoor deze werd aangevraagd.]2]1
[2 � 3. Indien door de aard van de constructie een beroep moet gedaan worden op medewerkers met bijzondere competenties, worden de gegevens van deze medewerkers en de relevante opleiding met betrekking tot het uitvoeren van werken met mogelijke blootstelling aan asbest die ze gevolgd hebben of voor de aanvang van de werken zullen volgen, eveneens in het werkplan vermeld.]2
----------
(1)<KB 2023-02-12/02, art. 11, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 30, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-fff5aa897918b53ab0eca300 (context by lk-9cfb02f4-ad6a-4fe3-9c33-6e2de2a99392)

```text
Art. VI.3-62.[1 Tijdens de werken worden dagelijks metingen van de concentratie aan asbestvezels in de omgevingslucht uitgevoerd, volgens de bepalingen van de bijlage VI.3-4, 1.B, alsook de andere metingen vermeld in deze bijlage.
Wanneer de werken uitgevoerd worden bij een werkgever, stelt de werkgever-opdrachtgever het [2 laboratorium of de laboratoria bedoeld in artikel VI.3-18]2 voor deze metingen aan. Voorafgaand aan deze aanstelling wordt advies aan het Comit� gevraagd. De werkgever die de sloop- en verwijderingswerken zal uitvoeren kan de werken niet beginnen indien de werkgever-opdrachtgever geen laboratorium heeft aangesteld.]1
----------
(1)<KB 2023-02-12/02, art. 12, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 31, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-664fcdd9241fe12fd83e120d (context by lk-9cfb02f4-ad6a-4fe3-9c33-6e2de2a99392)

```text
Art. VI.3-72. [1 De organisator van de basisopleiding en de bijscholing bedoeld in deze afdeling stelt een jaarverslag op van zijn activiteiten aan de hand van het model dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld, en maakt dit over aan de algemene directie HUA ten laatste op 1 maart van het jaar dat volgt op dat waarop het betrekking heeft.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 32, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK XI. [1 - Aanpassingen aan de stand van de techniek]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 33, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-2e13fc2b194c1e38eafd1c97 (cited by lk-9cfb02f4-ad6a-4fe3-9c33-6e2de2a99392)

```text
Art. VI.3-73. [1 Indien een nieuwe methode of werkwijze een beter resultaat waarborgt en de bescherming van de werknemer bij toepassing ervan gelijkwaardig of beter is en deze methode niet conform is met ��n of meerdere bepalingen in deze titel, kan er een afwijking gevraagd worden aan de leidend ambtenaar TWW.
In dat geval legt de werkgever die de werken zal uitvoeren de volgende documenten ter goedkeuring voor aan de leidend ambtenaar TWW:
1� een gedetailleerde beschrijving van de nieuwe methode of werkwijze, gebruikte installaties en werktuigen, en de structuren/materialen waarop deze zal toegepast worden;
2� een lijst van de bepalingen waarvan wordt afgeweken;
3� een motivering die aantoont dat deze nieuwe methode een beter resultaat waarborgt en minstens een equivalent beschermingsniveau garandeert;
4� een werkplan.
De leidend ambtenaar TWW kan de werkgever vragen om een voorstel voor een proefwerf waar de nieuwe methode zal worden uitgevoerd en gevalideerd, in de aanwezigheid van een met het toezicht belaste ambtenaar. Na uitvoering van de proefwerf wordt de validering van de methode voorgelegd aan de leidend ambtenaar TWW.
Nadat de goedkeuring bedoeld in het tweede lid, werd verkregen, wordt deze gevoegd bij het werkplan, en worden de werken gemeld overeenkomstig artikel VI.3-27.
Deze goedkeuring wordt uitsluitend verleend aan de onderneming die deze heeft aangevraagd en voor de werf waarvoor deze werd aangevraagd of, indien uitdrukkelijk vermeld, voor andere werven van dezelfde onderneming.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 33, 033; Inwerkingtreding : 22-12-2025>
TITEL 4. [1 - Specifieke bepalingen voor asbestverwijderaars]1
----------
(1)<KB 2025-12-19/29, art. 38, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK I. [1 - Erkenning van ondernemingen die sloop- of verwijderingswerkzaamheden uitvoeren waarbij belangrijke hoeveelheden asbest kunnen vrijkomen]1
----------
(1)<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
Afdeling 1. [1 - Algemene bepalingen en definities]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-8662a5687d6e965715d351ce (context by lk-9cfb02f4-ad6a-4fe3-9c33-6e2de2a99392)

```text
Art. VI.4-1.Voor de toepassing van [1 dit hoofdstuk]1 wordt verstaan onder :
1� de aanvrager : elke onderneming [1 ...]1, die een erkenning of een hernieuwing van erkenning aanvraagt om de in artikel 6bis, eerste en tweede lid van de wet bedoelde werkzaamheden te mogen uitvoeren;
2� sloop- of verwijderingswerkzaamheden : sloop- of verwijderingswerkzaamheden waarbij belangrijke hoeveelheden asbest kunnen vrijkomen;
3� soorten technieken voor sloop- of asbestverwijderingswerken : de technieken voor sloop - of asbestverwijderingswerken bedoeld in titel 3 van dit boek.
----------
(1)<KB 2025-12-19/29, art. 40, 033; Inwerkingtreding : 22-12-2025>
```

### working-time-definitions-royal-decree-2001 p-d55ee9a89590e3a251763476 (context by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2)

```text
Art. 31. Onder " volledige werkverwijdering als maatregel van moederschapsbescherming" wordt verstaan de afwezigheid op het werk, zonder behoud van loon, van de zwangere of reeds bevallen werkneemster of de werkneemster die haar kind borstvoeding geeft, ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst in toepassing van artikel 42, § 1, eerste lid, 3°, artikel 43, § 1, tweede lid, 2°, of artikel 43bis, tweede lid, van de arbeidswet van 16 maart 1971.
```

### working-time-definitions-royal-decree-2001 p-89dd4f980dffb05748376fcb (cited by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2)

```text
Art. 32. Onder " aangepaste arbeid met loonverlies " wordt verstaan :
1° " aangepaste arbeid met loonverlies als maatregel van moederschapsbescherming " : het verrichten van de arbeidsprestaties van de zwangere of reeds bevallen werkneemster of de werkneemster die haar kind borstvoeding geeft, in toepassing van artikel 42, § 1, eerste lid, 1° en 2°, artikel 43, § 1, tweede lid, 1°, of artikel 43bis, tweede lid, van de arbeidswet van 16 maart 1971, waarvoor de werkgever aan de betrokken werkneemster een loon verschuldigd is dat lager ligt dan het loon uit haar gewone activiteit;
2° " andere aangepaste arbeid met loonverlies " : het verrichten van arbeidsprestaties door een slachtoffer van een arbeidsongeval, een ongeval overkomen op weg van of naar het werk of van een beroepsziekte van wie de arbeidsongeschiktheid ten minste 30 pct. bedraagt, of door een werknemer die in staat van primaire ongeschiktheid of van invaliditeit is en die arbeid verricht met toestemming van de adviserende geneesheer, waarvoor de werkgever aan de betrokken werknemer een loon verschuldigd is dat lager ligt dan het loon uit zijn gewone activiteit.
```

### working-time-definitions-royal-decree-2001 p-b31334d08435636060638ecd (context by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2)

```text
Art. 33. Onder " moederschapsrust " wordt verstaan de afwezigheid van de werkneemster op het werk, zonder behoud van loon, ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst wegens voor- en nabevallingsrust in toepassing van artikel 39 van de arbeidswet van 16 maart 1971.
```

### working-time-definitions-royal-decree-2001 p-9300d3f67fbf3c5461be9250 (context by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2, lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Artikel 29 bepaalt wat begrepen wordt onder " arbeidsongeschiktheid met arbeidsongevallenvergoeding in toepassing van artikel 54 van de Arbeidsongevallenwet ".
```

### working-time-definitions-royal-decree-2001 p-6ee9a9d11cedd3aa16bafe17 (cited by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2, lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Artikel 54 Arbeidsongevallenwet laat toe dat de statuten van een gemeenschappelijke kas bepalen dat de vergoedingen wegens tijdelijke arbeidsongeschiktheid voor een periode van ten hoogste 6 maanden rechtstreeks aan de getroffene worden betaald door de werkgever voor rekening van een gemeenschappelijke kas.
In dit geval moet de vergoeding ten laste van de werkgever worden gezien als een voorschot op een sociale zekerheidsuitkering die door de verzekeraar aan de werkgever terugbetaald wordt.
Aangezien de afrekening tussen de werkgever en de verzekeraar slechts na verloop van tijd gebeurt en de sector arbeidsongevallen deze informatie slechts laattijdig aan het netwerk kan aanbieden, wordt deze informatie in eerste instantie bij de werkgever opgevraagd.
" Afwezigheden zonder behoud van loon wegens arbeidsongeschiktheid of ingevolge profylactisch verlof " worden gedefinieerd in artikel 30. Het betreft hier arbeidstijd - die niet ten laste valt van de werkgever en waarvoor de betrokkene een uitkering kan ontvangen ten laste van de ziekte- en invaliditeitsverzekering, de arbeidsongevallen- of beroepsziekteverzekering.
Artikelen 31 tot 34
Deze artikelen betreffen arbeidstijd die geheel of gedeeltelijk ten laste kan worden genomen door de verplichte ziekte- en invaliditeitsverzekering of de beroepsziekteverzekering : nl. de " volledige werkverwijdering als maatregel van moederschapsbescherming " (artikel 31), " aangepaste arbeid met loonverlies " (artikel 32), " moederschapsrust " (artikel 33) en " vaderschapsverlof " (artikel 34).
Anders dan de in artikelen 25 tot 30 gedefinieerde afwezigheden betreft het hier arbeidstijd die ingevolge de wet van 22 december 1989 en de wet van 4 augustus 1996 niet meer kan beschouwd worden als zijnde " arbeidsongeschiktheid ".
Het moederschaps- en vaderschapsverlof zijn dagen die ten laste genomen worden door de sector geneeskundige verzorging en uitkeringen.
De arbeidstijd overeenstemmende met volledige werkverwijdering of aangepaste arbeid met loonverlies, betreft arbeidstijd die naargelang de situatie, door de sector geneeskundige verzorging en uitkeringen, door de sector arbeidsongevallen of door de sector beroepsziekten ten laste kan worden genomen.
De aangifte van deze arbeidstijd door de werkgever onder een tweetal codes moet de sector die deze ten laste kan nemen, de mogelijkheid bieden een beslissing te nemen inzake de toekenning van uitkeringen.
Wat betreft de " aangepaste arbeid met loonverlies " wordt een onderscheid gemaakt tussen deze in het kader van een maatregel van moederschapsbescherming en overige aangepaste arbeid met loonverlies.
Met uitzondering van aangepaste arbeid in het kader van moederschapsbescherming, dient de aard van het risico waaraan de betrokkene blootgesteld is, niet meegedeeld te worden aangezien het niet aangewezen is deze informatie aan de werkgever op te vragen.
In geval van moederschapsbescherming daarentegen dient de informatie wel aan de werkgever gevraagd te worden aangezien de maatregel uitgaat van de werkgever.
Artikelen 35 tot 38
De voormelde artikelen betreffen afwezigheden op het werk met behoud van loon om een andere reden dan wegens jaarlijkse vakantie, arbeidsongeschiktheid, moederschap, beëindiging van de arbeidsovereenkomst of inhaalrust.
Hieronder wordt o.a. begrepen : " kort verzuim " (artikel 35), " technische stoornis in de onderneming " (artikel 36), " dwingende redenen met behoud van loon " (artikel 37) en " sluiting van de onderneming ter bescherming van het leefmilieu " (artikel 38).
Afwezigheden om dwingende redenen met behoud van loon worden afzonderlijk gedefinieerd ten behoeve van de sector geneeskundige verzorging en uitkeringen met het oog op de verlenging van de nabevallingsrust.
Er wordt opgemerkt dat de afwezigheid om reden van " sluiting van de onderneming ter bescherming van het leefmilieu " of " technische stoornis in de onderneming " - anders dan de in artikelen 51 en 53 gedefinieerde arbeidstijd - niet ten laste kan worden genomen door de werkloosheidsverzekering.
Artikelen 39 tot 50
Deze artikelen bevatten een aantal definities van afwezigheden zonder behoud van loon die in principe niet ten laste worden genomen door de sociale zekerheid.
```

### working-time-definitions-royal-decree-2001 p-ebf5eac054d4e8cd8e2d0e45 (cited by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2, lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Hieronder wordt o.a. begrepen : " burgerplichten zonder behoud van loon " (artikel 39), " functie van rechter in sociale zaken " (artikel 40), " syndicale opdracht " (artikel 41), " staking " (artikel 42), " lock-out " (artikel 43), " sociale promotie " (artikel 44), " militieverplichtingen " (artikel 45), " verlof om dwingende redenen zonder behoud van loon " (artikel 46), " openbaar mandaat " (artikel 47), " verlof zonder wedde " (artikel 48) en " voorlopige hechtenis " (artikel 49) en " vrijheidsberoving " (artikel 50).
Er wordt opgemerkt dat de afwezigheid om reden van " staking " of " lock-out " deze betreft welke - anders dan de in artikel 56 gedefinieerde arbeidstijd - niet ten laste wordt genomen door de werkloosheidsverzekering.
Wat betreft de definiëring van het begrip " staking " in artikel 42 is dezelfde graad van precisie behouden als in de huidige reglementering.
Wat betreft de notie " militieverplichtingen " wordt geen onderscheid gemaakt naargelang de aard van de militaire verplichting (oproeping, wederoproeping, civiele bescherming,...) aangezien de werkgever hiervan niet de authentieke bron van informatie is.
De afwezigheid op het werk om reden van verblijf in een recruterings- en selectiecentrum wordt niet begrepen onder de in artikel 45 bedoelde " militieverplichtingen ". Deze afwezigheid wordt in dit besluit gekwalificeerd als " kort verzuim " zoals gedefinieerd in artikel 35.
Artikelen 51 tot 67
Het betreft hier arbeidstijd waarvoor de werknemer een werkloosheids- of onderbrekingsuitkering kan ontvangen.
De artikelen 51 tot 60 definiëren de arbeidstijd die ten laste kan worden genomen door de werkloosheidsverzekering : nl. " tijdelijke werkloosheid ingevolge overmacht " (artikel 51), " tijdelijke werkloosheid ingevolge medische overmacht " (artikel 52), " tijdelijke werkloosheid ingevolge technische stoornis " (artikel 53), " tijdelijke werkloosheid ingevolge slecht weer " (artikel 54), " tijdelijke werkloosheid ingevolge gebrek aan werk wegens economische redenen " (artikel 55), " tijdelijke werkloosheid ingevolge staking of lock-out " (artikel 56), " tijdelijke werkloosheid in geval van ontslag van beschermde werknemers " (artikel 57), " tijdelijke werkloosheid ingevolge sluiting van de onderneming wegens jaarlijkse vakantie " (artikel 58), " tijdelijke werkloosheid ingevolge sluiting van de onderneming wegens vakantie krachtens een algemeen verbindend verklaarde collectieve arbeidsovereenkomst " (artikel 59), " tijdelijke werkloosheid ingevolge sluiting van de onderneming wegens inhaalrust in het kader van een arbeidsduurvermindering " (artikel 60).
De aangifte ervan moet de sector de mogelijkheid bieden een beslissing te nemen inzake de toekenning ervan.
De artikelen 61 en 62 definiëren de arbeidstijd die niet ten laste is van de werkloosheidsverzekering, maar waarvoor een onderbrekingsuitkering kan toegekend worden : " volledige beroepsloopbaanonderbreking " (artikel 61), " gedeeltelijke beroepsloopbaanonderbreking " (artikel 62).
Artikelen 64 tot 68
Deze artikelen definiëren deze arbeidstijd gedurende dewelke de werknemer ten laste is van de werkgever in geval van beëindiging van de arbeidsovereenkomst door opzegging of verbreking : nl. " opzeggingstermijn " (artikel 64), " beëindiging van de arbeidsovereenkomst in gemeenschappelijk akkoord " (artikel 65), " onregelmatige beëindiging van de arbeidsovereenkomst " (artikel 66), " eenzijdige beëindiging van de arbeidsovereenkomst voor personeelsafgevaardigden " (artikel 67) en " eenzijdige beëindiging van de arbeidsovereenkomst voor syndicale afgevaardigden " (artikel 68).
Ofschoon een vijftal definities voorzien worden voor arbeidstijd n.a.v. beëindiging van de arbeidsovereenkomst, volstaat het dat de werkgever deze aangeeft onder twee codes.
Er wordt in de aangifte geen onderscheid gemaakt binnen de in artikelen 65, 66, 67 en 68 gedefinieerde arbeidstijd aangezien de sectoren deze op dezelfde wijze behandelen.
Er wordt opgemerkt dat de in artikel 68 bedoelde periode geacht wordt onmiddellijk in te gaan na het verstrijken van de in artikel 64 of 65 bedoelde periode.
De periodes gedekt door loon of door een vergoeding wegens onregelmatige verbreking van de arbeidsovereenkomst kunnen dus niet meer overlappen met de periode die wordt gedekt door een vergoeding aan beschermde werknemers.
```

### labour-act-1971 p-556855eba5bccfe33a59db75 (context by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2)

```text
Art. 41bis. <ingevoegd bij W 1995-04-03/44, art. 4, 014; Inwerkingtreding : 15-05-1995> De bepalingen van de artikelen 42, 43 en 44 zijn van toepassing op de zwangere werkneemsters, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand.
De bepalingen van de artikelen 42, 43, 43bis en 44 zijn van toepassing op de werkneemsters tijdens de lactatie, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand.
```

### labour-act-1971 p-18982cf9c145b3edc33bfa04 (cited by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2)

```text
Art. 42. <W 1995-04-03/44, art. 5, 014; Inwerkingtreding : 15-05-1995> § 1. Wanneer er met toepassing van artikel 41 een risico is vastgesteld, neemt de werkgever, rekening houdend met het resultaat van de evaluatie één van de volgende maatregelen aangepast aan het geval van de betrokken werkneemster zodat de blootstelling van de werkneemster aan dit risico wordt vermeden :
1° een tijdelijke aanpassing van de arbeidsomstandigheden of van de risicogebonden werktijden van de betrokken werkneemster;
2° indien een aanpassing van de arbeidsomstandigheden of van de risicogebonden werktijden technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijze niet kan worden verlangd, zorgt de werkgever ervoor dat de betrokken werkneemster andere in haar toestand toelaatbare arbeid kan verrichten;
3° indien overplaatsing technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijs niet kan worden verlangd, wordt de uitvoering van de arbeidsovereenkomst van de betrokken werkneemster geschorst of wordt de persoon wiens rechtspositie eenvoudig door de overheid is geregeld vrijgesteld van arbeid.
Voor risico's waaraan elke blootstelling moet worden verboden en waarvan de lijst is vastgesteld door de Koning, moet de werkgever één van de in het eerste lid bedoelde maatregelen onmiddellijk toepassen.
Eén van de in het eerste lid bedoelde maatregelen wordt eveneens toegepast wanneer de werkneemster een gevaar of aandoening aanvoert die met haar toestand verband houdt en aan het verrichten van arbeid kan te wijten zijn, op voorwaarde dat de arbeidsgeneesheer tot wie zij zich richt een risico bedoeld in dit artikel vaststelt.
Onverminderd de bepalingen van artikel 43bis, moet de werkneemster zodra de periode waarvoor één van de in het eerste lid bedoelde maatregelen van toepassing is verstreken is, onder dezelfde voorwaarden als tevoren worden te werk gesteld.
§ 2. De in § 1 bedoelde maatregelen worden voorgesteld door de arbeidsgeneesheer of door een andere geneesheer in de ondernemingen waarin geen beroep op een arbeidsgeneesheer moet worden gedaan. De kosten zijn ten laste van de werkgever.
§ 3. De Koning bepaalt de voorwaarden en de nadere regels betreffende de toepassing van de in dit artikel bedoelde maatregelen.
Hij bepaalt tevens de voorwaarden en de nadere regels volgens welke de werkneemster de verklaring tot ongeschiktheid van de geneesheer kan betwisten.
```

### labour-act-1971 p-9bdf5f20376c001a03a4afce (cited by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2)

```text
Art. 43. <W 1995-04-03/44, art. 6, 014; Inwerkingtreding : 15-05-1995> § 1. De werkneemsters mogen niet verplicht worden nachtarbeid te verrichten :
1° gedurende een periode van acht weken vóór de vermoedelijke datum van de bevalling;
2° op voorlegging van een geneeskundig getuigschrift waarin de noodzaak daarvan in verband met de veiligheid of de gezondheid van de werkneemster of de gezondheid van het kind wordt bevestigd :
a) gedurende andere periodes tijdens de zwangerschap;
b) gedurende een periode van maximum vier werken die onmiddellijk volgt na de beëindiging van het verlof bedoeld in artikel 39, tweede lid.
In de gevallen bedoeld in het eerste lid neemt de werkgever één van de volgende maatregelen :
1° overplaatsing naar werk overdag;
2° wanneer overplaatsing naar werk overdag technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijs niet kan worden verlangd, wordt de uitvoering van de arbeidsovereenkomst van de betrokken werkneemster geschorst of wordt de persoon wiens rechtspositie eenzijdig door de overheid is geregeld vrijgesteld van arbeid.
In afwijking van het tweede lid, 2°, wordt aan de werkneemster evenwel het verlof bedoeld in artikel 39, eerste lid, toegekend vanaf de zevende week, vóór de vermoedelijke datum van de bevalling.
Onverminderd de bepalingen van artikel 43bis moet de werkneemster zodra de periode waarvoor één van de in deze paragraaf bedoelde maatregelen van toepassing is verstreken is, onder dezelfde voorwaarden als tevoren worden tewerkgesteld.
Voor de toepassing van deze paragraaf wordt onder nachtarbeid verstaan, de arbeid die hoofdzakelijk wordt verricht tussen 20 en 6 uur.
De Koning bepaalt de voorwaarden en de nadere regels betreffende de toepassing van deze paragraaf.
§ 2. De bepalingen van § 1 doen geen afbreuk aan de toepassing van gelijkwaardige of strengere waarborgen, bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
```

### labour-act-1971 p-5da024104fd972fcea367939 (context by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2)

```text
Art. 43bis. <ingevoegd bij W 1995-04-03/44, art. 7, 014; Inwerkingtreding : 15-05-1995> De werkneemsters voor wie één van de in de artikelen 42 of 43 bedoelde maatregelen genomen werden en die bevallen zijn moeten zo vlug mogelijk en uiterlijk acht dagen na het hervatten van het werk, een geneeskundig onderzoek ondergaan.
Naar aanleiding van dit geneeskundig onderzoek kan de geneesheer voorstellen dat één van de in de artikelen 42 of 43 bedoelde maatregelen wordt toegepast, wanneer hij vaststelt dat er nog steeds een risico is voor de veiligheid of de gezondheid van de betrokken werkneemster.
De Koning bepaalt de voorwaarden en de nadere regels, voor de toepassing van dit artikel.
```

### health-insurance-royal-decree-1996-07-03 p-c6b871aa99c5cc9ee9e0963f (context by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2)

```text
Art. 219bis.[1 § 1. De zwangere gerechtigde, voor wie de uitvoering van de arbeidsovereenkomst is geschorst of die van arbeid is vrijgesteld krachtens de artikelen 42, § 1 eerste lid, 3° of 43, § 1, tweede lid, 2° van de arbeidswet van 16 maart 1971 kan aanspraak maken op een moederschapsuitkering waarvan het bedrag vastgesteld is op 78,237 pct. van het gederfde loon, bedoeld in artikel 113, derde lid, van de gecoördineerde wet. [2 ...]2
[2 ...]2
§ 2. De bevallen gerechtigde, of de gerechtigde die borstvoeding geeft, voor wie de uitvoering van de arbeidsovereenkomst is geschorst of die van arbeid is vrijgesteld krachtens de artikelen 42, § 1 eerste lid, 3°, 43, § 1, tweede lid, 2° en 43bis, tweede lid, van de arbeidswet van 16 maart 1971 kan aanspraak maken op een moederschapsuitkering, waarvan het bedrag vastgesteld is op 60 pct. van het gederfde loon, bedoeld in artikel 113, derde lid, van de gecoördineerde wet.
Het tijdvak waarover de gerechtigde die borstvoeding geeft, aanspraak kan maken op de bovenvermelde moederschapsuitkering, mag een periode van vijf maanden vanaf de dag van de bevalling niet overschrijden.
§ 3. De aligneringsmaatregel bepaald in artikel 217 is eveneens van toepassing op de deeltijdse werkneemsters met behoud van rechten, die een inkomensgarantieuitkering ontvangen overeenkomstig de bepalingen van artikel 131bis van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering [3 , evenals op de vrijwillig deeltijds werkneemsters die halve uitkeringen ontvangen overeenkomstig de bepalingen van artikel 104, § 1 van het voormelde koninklijk besluit van 25 november 1991 en op de vrijwillig deeltijds werkneemsters die een inkomensgarantie-uitkering ontvangen overeenkomstig de bepalingen van artikel 104, § 1bis, van het voormelde koninklijk besluit van 25 november 1991]3.]1
----------
(1)<KB 2010-04-18/05, art. 1, 174; Inwerkingtreding : 01-01-2010>
(2)<W 2020-06-12/06, art. 5, 283; Inwerkingtreding : 01-03-2020>
(3)<KB 2023-02-26/03, art. 2, 307; Inwerkingtreding : 01-01-2023>
```

### health-insurance-royal-decree-1996-07-03 p-388f82c6f62020a408995c50 (cited by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2)

```text
Art. 219ter.<ingevoegd bij KB 1997-04-13/51, art. 9, 007; Inwerkingtreding : 06-10-1996> § 1. [2 De zwangere of bevallen gerechtigde of de gerechtigde die borstvoeding geeft, die onder een maatregel valt als bedoeld in de artikelen 42, § 1, eerste lid, 1° of 2° of 43, § 1, tweede lid, 1°, van de voormelde wet van 16 maart 1971 en van wie het loon, ontvangen na de aanpassing van de arbeidsomstandigheden of de risicogebonden werktijden of na de verandering van arbeidsplaats, lager ligt dan het loon uit haar gewone activiteit, kan aanspraak maken op een moederschapsuitkering waarvan het bedrag wordt vastgesteld op 60 % van het verschil, tussen, enerzijds, het gederfde loon bedoeld in artikel 113, derde lid, van de gecoördineerde wet, zonder echter de toepassing van het maximumbedrag bedoeld in artikel 87, eerste lid, van de gecoördineerde wet, dat zij verdiende vóór de aanpassing van de arbeidsomstandigheden of de risicogebonden werktijden of vóór de verandering van arbeidsplaats en, anderzijds, het bedrag van het in werkdagen gewaardeerde beroepsinkomen, dat de gerechtigde ontvangt, hetzij na de aanpassing van de arbeidsomstandigheden of de risicogebonden werktijden, hetzij na de verandering van de arbeidsplaats. Het maximumbedrag tot beloop waarvan dat verschil in aanmerking wordt genomen, is het bedrag dat is vastgesteld krachtens artikel 87, eerste lid, van de gecoördineerde wet.
Onder "beroepsinkomen" als bedoeld in het eerste lid, moet worden verstaan de bezoldigingen en andere voordelen die kunnen in aanmerking genomen worden om het gederfde loon, bedoeld in artikel 113, derde lid, van de gecoördineerde wet te bepalen, evenals het gewaarborgd loon tweede week en de vergoeding bedoeld in de collectieve arbeidsovereenkomsten nr. 12bis en nr. 13bis. Elke uitkering, vergoeding of rente die haar wegens het derven van dat inkomen wordt verleend, wordt eveneens in aanmerking genomen.]2
[6 ...]6
§ 2. De zwangere of bevallen gerechtigde, of de gerechtigde die borstvoeding geeft, die meerdere activiteiten in loondienst uitoefent en voor wie de schorsing van de uitvoering van de arbeidsovereenkomst of de vrijstelling van arbeid krachtens de artikelen 42, § 1, eerste lid, 3°, 43, § 1, tweede lid, 2°, of 43bis, tweede lid, van de voormelde wet van 16 maart 1971 slechts betrekking heeft op één of meerdere maar niet op al die activiteiten, heeft aanspraak op een moederschapsuitkering waarvan het bedrag wordt vastgesteld op 60 pct. van het gederfd loon, bedoeld in artikel 113, derde lid van de gecoördineerde wet, dat voortvloeit uit de activiteit of activiteiten die de gerechtigde onderbroken heeft.
[2 ...]2
(Lid 3 opgeheven) <KB 2006-02-02/38, art. 1, 4°, 125 ; Inwerkingtreding : 01-01-2005>
§ 3. De (aligneringsmaatregel) bepaald in artikel 217 is eveneens van toepassing voor de deeltijdse werkneemsters met behoud van rechten, die een inkomensgarantieuitkering ontvangen overeenkomstig de bepalingen van artikel 131bis van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering [5 , evenals op de vrijwillig deeltijds werkneemsters die halve uitkeringen ontvangen overeenkomstig de bepalingen van artikel 104, § 1 van het voormelde koninklijk besluit van 25 november 1991 en op de vrijwillig deeltijds werkneemsters die een inkomensgarantie-uitkering ontvangen overeenkomstig de bepalingen van artikel 104, § 1bis, van het voormelde koninklijk besluit van 25 november 1991]5. <KB 2003-07-11/66, art. 3, 097; Inwerkingtreding : 01-01-2003>
§ 4. (...) <KB 2006-02-02/38, art. 1, 5°, 125 ; Inwerkingtreding : 01-01-2005>
§ 5. (De moederschapsuitkeringen bedoeld in deze afdeling zijn niet verschuldigd aan de zwangere of bevallen gerechtigden, of de gerechtigden die borstvoeding geven, die een activiteit aanvangen of verder zetten die niet onderworpen is aan de bepalingen van de arbeidswet van 16 maart 1971.
In afwijking van de bepalingen van het eerste lid mogen de moederschapsuitkeringen echter toegekend worden aan de gerechtigde die tijdens het tijdvak van moederschapsbescherming als bedoeld in artikel 114bis van de gecoördineerde wet, de zelfstandige activiteit verder zet die zij uitoefende onmiddellijk voorafgaand aan het bedoelde tijdvak van moederschapsbescherming. Hiertoe moet zij de voorafgaandelijke toestemming vragen aan de adviserend [4 arts]4 van haar verzekeringsinstelling [1 ...]1. Bovendien moet zij een geneeskundig attest voorleggen waaruit blijkt dat deze activiteit geen risico inhoudt voor haar gezondheid of deze van haar kind. Zij mag deze activiteit niet uitoefenen op de dagen of uren waarop zij normaal gewerkt zou hebben, indien er geen maatregel inzake moederschapsbescherming was genomen.
[1 De toelating van de adviserend [4 arts]4 geeft de aard, het volume en de voorwaarden van de zelfstandige activiteit nader op. Deze toelating wordt in het geneeskundig en administratief dossier van de betrokkene bij de verzekeringsinstelling opgenomen. De toelating wordt ter kennis van de gerechtigde gebracht.]1
In dat geval wordt het bedrag van de moederschapsuitkering, waarop betrokkene aanspraak kan maken met toepassing van artikel 219bis of 219ter, verminderd met 10 pct.) <KB 2000-02-04/34, art. 1, 047; Inwerkingtreding : 2000-04-01>
----------
(1)<KB 2013-03-12/12, art. 2, 199; Inwerkingtreding : 12-04-2013>
(2)<KB 2018-02-04/01, art. 1, 263; Inwerkingtreding : 01-01-2018>
(3)<KB 2018-06-27/06, art. 5, 267; Inwerkingtreding : 01-01-2018>
(4)<KB 2018-06-27/06, art. 7, 267; Inwerkingtreding : 19-07-2018>
(5)<KB 2023-02-26/03, art. 3, 307; Inwerkingtreding : 01-01-2023>
(6)<KB 2024-04-24/09, art. 1, 325; Inwerkingtreding : 01-01-2024>
Afdeling VIII. - De verlenging van de nabevallingsrust.
```

### health-insurance-royal-decree-1996-07-03 p-6634ce232207dc3009f4e290 (context by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2)

```text
Art. 220.<KB 2001-06-10/60, art. 40, 063; Inwerkingtreding : 01-01-2003> Voor het verlengen van de nabevallingsrust met toepassing van artikel 114, tweede lid, van de gecoördineerde wet, wordt gelijkgesteld met een periode tijdens welke de gerechtigde is blijven doorwerken :
1° [2 de perioden wettelijke vakantie, waaronder begrepen de periode gedekt door de uitgestelde bezoldiging verleend aan de tijdelijke of interim leerkrachten na het einde van de arbeidsovereenkomst of van de tijdelijke aanwijzing, de perioden vakantie krachtens een algemeen verbindend verklaarde collectieve arbeidsovereenkomst, de perioden bijkomende vakantie en de perioden aanvullende vakantie;]2
2° de periode functie van rechter in sociale zaken;
3° de dagen kort verzuim;
4° de dagen dwingende redenen met behoud van loon en de dagen verlof om dwingende redenen zonder behoud van loon;
5° de dagen afwezigheid met gewaarborgd dagloon;
6° [3 de perioden technische stoornis in de onderneming, tijdelijke werkloosheid ingevolge overmacht, tijdelijke werkloosheid ingevolge technische stoornis, tijdelijke werkloosheid ingevolge slecht weer, tijdelijke werkloosheid ingevolge gebrek aan werk wegens economische redenen, evenals de perioden van schorsing van de uitvoering van de overeenkomst en van gedeeltelijke arbeid bedoeld in de artikelen 77/1 tot 77/8 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;]3
7° de periode sluiting van de onderneming ter bescherming van het leefmilieu;
8° de feestdagen tijdens de arbeidsovereenkomst, de vervangingsdagen van een feestdag en de feestdagen of vervangingsdagen tijdens een periode van tijdelijke werkloosheid;
9° voor de gerechtigde die afwisselend volgens de vijfdagen- en de zesdagenweekregeling arbeidt, de dag in de week van de vijfdaagse arbeidsregeling waarop er normaal zou zijn gearbeid indien die dag in een week van zesdaagse arbeidsregeling was gevallen;
10° de dagen inhaalrust;
(11° de vakantiedagen en wettelijke feestdagen van de onthaalouders zonder opvang van kinderen, bedoeld in artikel 203, vierde lid, 14;) <KB 2004-04-25/61, art. 2, 107; Inwerkingtreding : 01-04-2003>
[1 12° De perioden waarin de werkneemster één of meerdere activiteiten tijdens een periode van moederschapsbescherming bedoeld in artikel 114bis van de gecoördineerde wet heeft uitgeoefend of één of meerdere activiteiten tijdens haar arbeidsongeschiktheid onder de voorwaarden bedoeld in artikel 100, § 2 van de gecoördineerde wet heeft hervat;]1
[3 13° de dagen van arbeidsongeschiktheid zoals omschreven in artikel 100, § 1, van de gecoördineerde wet;
14° de periode van volledige werkverwijdering als maatregel van moederschapsbescherming.]3
----------
(1)<KB 2014-07-09/01, art. 2, 221; Inwerkingtreding : 16-06-2014>
(2)<KB 2015-12-06/13, art. 2, 237; Inwerkingtreding : 01-04-2012>
(3)<W 2020-06-12/06, art. 4, 283; Inwerkingtreding : 01-03-2020>
Afdeling IX. - [1 Omgezet moederschapsverlof in geval van overlijden of hospitalisatie van de moeder]1
```

### working-time-definitions-royal-decree-2001 p-7075ec7f0a738456d2069621 (context by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2, lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804, lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9, lk-ffd44207-075e-4225-85eb-2c519d82b381)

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
Dossiernummer : 2001061057
Naar boven
Naar boven
```

### working-time-definitions-royal-decree-2001 p-8f8c9cd6ff9171d075425776 (cited by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2, lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804, lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9, lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Titel
2001022461
10 JUNI 2001. - Koninklijk besluit tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels. (NOTA : Raadpleging van vroegere versies vanaf 31-07-2001 en tekstbijwerking tot 09-03-2022)
Bron: Sociale Zaken - Volksgezondheid en Leefmilieu - Tewerkstelling en Arbeid
Publicatie: 31 juli 2001
Nummer: 2001022461
bladzijde: 25794
Dossiernummer: 2001-06-10/57
Inwerkingtreding : 1 januari 2003 (ART. (1))
Erratum :Publicatie van 14 september 2001, nummer 2001022638, bladzijde 30818, Errata beeld van de officiële publicatie
7 gearchiveerde versies
12 uitvoeringbesluiten
```

### working-time-definitions-royal-decree-2001 p-0e66122979d603b3a634418c (context by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2, lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804, lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9, lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### wellbeing-at-work-code-2017 p-0607278c8995da0bec129e00 (context by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.1-25.De preventieadviseurs hebben het recht en de plicht alle contacten die nodig zijn voor de uitvoering van hun opdrachten te onderhouden met de externe dienst, de EDTC en alle andere diensten of instellingen die gespecialiseerd zijn of bijzonder bevoegd zijn op het gebied van arbeidsveiligheid, gezondheid, arbeidshygi�ne, ergonomie, leefmilieu en psychosociale aspecten van de arbeid of op het gebied van de [1 personen met een handicap]1, onder dezelfde voorwaarden als deze bepaald in artikel II.1-3, vierde lid.
----------
(1)<KB 2024-05-12/20, art. 53, 029; Inwerkingtreding : 20-06-2024>
TITEL 2. - DE GEMEENSCHAPPELIJKE INTERNE DIENST VOOR PREVENTIE EN BESCHERMING OP HET WERK
HOOFDSTUK I. [1 - Algemene bepalingen en definities]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-4ac301ea67946bf09c997a19 (cited by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.2-1.[1 Voor de toepassing van de bepalingen van deze titel wordt verstaan onder:
1� een grote gemeenschappelijke interne dienst: een gemeenschappelijke interne dienst voor preventie en bescherming op het werk, opgericht door een groep van werkgevers die minstens aan ��n van de volgende criteria beantwoordt:
- De groep van werkgevers bestaat uit meer dan tien werkgevers;
- De groep van werkgevers stelt in totaal meer dan 2000 werknemers tewerk, berekend overeenkomstig artikel II.1-2, � 2;
- De groep van werkgevers beschikt over een eigen departement belast met het medisch toezicht.
2� een kleine gemeenschappelijke interne dienst: een gemeenschappelijke interne dienst voor preventie en bescherming op het werk, opgericht door een groep van werkgevers die aan geen van de criteria bedoeld in 1� beantwoordt.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
HOOFDSTUK II.
<Opgeheven bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-0316f9bfcfcf57a498a7b09f (cited by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.2-2.[1 � 1. In toepassing van artikel 38, � 1 van de wet, kunnen werkgevers een gemeenschappelijke interne dienst voor preventie en bescherming op het werk oprichten overeenkomstig de bepalingen in deze titel, op voorwaarde dat deze gemeenschappelijke interne dienst een aantoonbare meerwaarde biedt voor het preventiebeleid van de betrokken werkgevers en voor het bevorderen van het welzijn op het werk van hun werknemers.
� 2. Een groep van werkgevers mag een kleine gemeenschappelijke interne dienst oprichten als:
- de voorwaarden bepaald in hoofdstuk II van deze titel vervuld zijn;
- de procedure bepaald in hoofdstuk III van deze titel gevolgd wordt;
- de werkingsregels bepaald in hoofdstuk V van deze titel worden nageleefd.
� 3. Een groep van werkgevers mag een grote gemeenschappelijke interne dienst oprichten als:
- de voorwaarden bepaald in hoofdstuk II van deze titel vervuld zijn;
- de procedure bepaald in hoofdstuk IV van deze titel wordt gevolgd;
- de werkingsregels bepaald in hoofdstuk V van deze titel worden nageleefd.
� 4. Een werkgever in de publieke sector die meerdere interne diensten moet oprichten krachtens artikel 36 van de wet mag eveneens een gemeenschappelijke interne dienst oprichten onder de voorwaarden bepaald in � 2 of � 3 al naargelang het geval.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
HOOFDSTUK III.
<Opgeheven bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-8647453ddc771bdab898e1b9 (context by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.2-3.[1 De aanvrager dient een aanvraag tot oprichting van een gemeenschappelijke interne dienst, evenals de erbij horende stukken, in bij de algemene directie HUA, en gebruikt hiertoe het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.]1
----------
(1)<KB 2024-05-12/20, art. 54, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK II. [1 - Voorwaarden voor de oprichting van een gemeenschappelijke interne dienst]1
----------
(1)<Ingevoegd bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-e4f88de8c78c2ea7342936c2 (cited by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.2-9.[1 De Minister kan aan de verantwoordelijke werkgever, die optreedt namens een groep van werkgevers zoals bedoeld in artikel II.2-1, 1�, de toelating geven om voor de groep van werkgevers een grote gemeenschappelijke interne dienst op te richten overeenkomstig de procedure bepaald in dit hoofdstuk.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-2a7609ac4c0ff3053431146d (cited by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.2-10.[1 � 1. De verantwoordelijke werkgever dient de aanvraag tot oprichting van een gemeenschappelijke interne dienst in bij de algemene directie HUA aan de hand van het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.
� 2. De verantwoordelijke werkgever voegt bij de aanvraag:
1� de vereiste documenten om aan te tonen dat de voorwaarden bedoeld in hoofdstuk II vervuld zijn;
2� een actuele lijst van alle bij de gemeenschappelijke interne dienst betrokken werkgevers, hun hoofdactiviteit en aantal werknemers;
3� in voorkomend geval, het akkoord tussen de betrokken werkgevers dat zij de opname wensen in de gemeenschappelijke interne dienst van een bestaand departement belast met het medisch toezicht, evenals de erkenning van dit departement door de bevoegde overheden;
4� in voorkomend geval, het akkoord van de betrokken werkgevers en van de betrokken Comit�s over de oprichting en de bevoegdheden van een beheerscomit� voor de gemeenschappelijke interne dienst. Dit beheerscomit� bestaat uit alle betrokken werkgevers en uit vertegenwoordigers van de werknemers, en kan inzonderheid worden belast met:
- het aanstellen, vervangen en verwijderen van de preventieadviseurs, en hun prestatieduur;
- het toetreden van werkgevers tot de gemeenschappelijke dienst en zich terugtrekken van werkgevers uit de gemeenschappelijke interne dienst;
- het ontbinden van de gemeenschappelijke interne dienst;
- financieel beheer van de gemeenschappelijke interne dienst;
- het toezicht op het beleid en de activiteiten van de gemeenschappelijke interne dienst.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
HOOFDSTUK VII.
<Opgeheven bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-b17d63d0d85663519fc68876 (context by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.2-11.[1 De algemene directie TWW onderzoekt de aanvraag, en geeft een gemotiveerd advies over de oprichting van de gemeenschappelijke interne dienst.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-d8830999138076d0b85675dd (cited by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.2-4.[1 Een groep van werkgevers mag een gemeenschappelijke interne dienst oprichten als de volgende voorwaarden vervuld zijn:
1� de gemeenschappelijke interne dienst is bevoegd voor alle werknemers die door de betrokken werkgevers worden tewerkgesteld;
2� er bestaat een juridische, economische, geografische of technische band tussen de betrokken werkgevers;
3� er wordt aangetoond dat de gemeenschappelijke interne dienst een duidelijke meerwaarde heeft voor de betrokken werkgevers en een effici�nter preventiebeleid mogelijk maakt ten opzichte van de afzonderlijke interne diensten van deze werkgevers, inzonderheid omdat:
- er een groter aantal preventieadviseurs aanwezig is;
- er een groter aantal preventiedisciplines vertegenwoordigd is;
- de preventieadviseurs beschikken over een hoger niveau van aanvullende vorming;
- er meer tijd aan preventietaken wordt besteed;
4� er bestaat een akkoord tussen de betrokken werkgevers over de organisatie van de gemeenschappelijke interne dienst, met inbegrip van het aantal preventieadviseurs, hun niveau van vorming en de leiding van de gemeenschappelijke interne dienst. De minimumprestatieduur van de preventieadviseurs van de gemeenschappelijke interne dienst wordt bepaald zodat de aan de interne dienst toegewezen opdrachten en taken bij alle betrokken werkgevers te allen tijde volledig en doeltreffend worden vervuld, en zodat de tijdsbesteding voor preventietaken van de enige of leidinggevende preventieadviseur van de gemeenschappelijke interne dienst minstens de helft van een voltijdse betrekking bedraagt;
5� elke betrokken werkgever duidt een contactpersoon aan die tewerkgesteld is in de onderneming of instelling van die werkgever, en die
- hetzij een preventieadviseur is die deel uitmaakt van de gemeenschappelijke interne dienst,
- hetzij een ander personeelslid dat minstens beschikt over een voldoende kennis van de wetgeving inzake het welzijn op het werk zoals bedoeld in artikel II.1-20;
6� er bestaat een akkoord tussen de betrokken werkgevers als zij een beroep wensen te doen op de deskundigheden ergonomie, arbeidshygi�ne of psychosociale aspecten van de arbeid, voor zover werknemers van ��n of meerdere betrokken werkgevers over de deskundigheid beschikken bedoeld in artikel II.3-30, � 1, eerste lid, 3�, 4� of 5�;
7� er bestaat een akkoord van alle betrokken Comit�s zoals bedoeld in artikel I.1-3, 14�, met betrekking tot de oprichting van de gemeenschappelijke interne dienst, de aanstelling van de preventieadviseurs en hun prestatieduur.
Bij gebrek aan een akkoord van alle betrokken Comit�s zoals bedoeld in 7�, vragen de betrokken werkgevers de tussenkomst van de ambtenaar belast met het toezicht. Deze ambtenaar hoort de betrokken partijen en poogt de standpunten met elkaar te verzoenen. Als er geen verzoening wordt bereikt, neemt de ambtenaar een gemotiveerde beslissing over de oprichting van de gemeenschappelijke interne dienst en bezorgt deze aan de betrokken werkgevers, die de betrokken Comit�s hiervan zo snel mogelijk in kennis stellen.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
HOOFDSTUK III. [1 - Procedure voor de oprichting en wijziging van een kleine gemeenschappelijke interne dienst]1
----------
(1)<Ingevoegd bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-6feae6c64c281cf6426a2ea8 (cited by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.2-5.[1 E�n van de betrokken werkgevers meldt de oprichting van de gemeenschappelijke interne dienst zo snel mogelijk aan de algemene directie HUA, en maakt eveneens een actuele lijst van alle betrokken werkgevers over.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-52af36501fe69342716f2e37 (context by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.2-6.[1 Bij elke wijziging die een impact kan hebben op de gemeenschappelijke interne dienst, wordt nagegaan of de voorwaarden bedoeld in hoofdstuk II nog steeds vervuld zijn, en indien nodig wordt de organisatie van de gemeenschappelijke interne dienst aangepast. Over deze aanpassingen is een akkoord vereist van alle betrokken werkgevers en van de betrokken Comit�s.
Dit is ook van toepassing wanneer een werkgever wil toetreden of zich wil terugtrekken uit een bestaande gemeenschappelijke interne dienst.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
HOOFDSTUK IV.
<Opgeheven bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-ae887d5765e7c311a3191580 (context by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.2-8.[1 � 1. De groep van werkgevers mag een beroep doen op deze gemeenschappelijke interne dienst zolang de voorwaarden bepaald in hoofdstuk II en III vervuld zijn; indien deze voorwaarden niet of niet langer vervuld zijn, zijn alle betrokken werkgevers ertoe gehouden te beschikken over een eigen interne dienst zoals bepaald in artikel 33 van de wet.
� 2. De ontbinding van de gemeenschappelijke interne dienst vereist een akkoord van alle betrokken werkgevers en van de betrokken Comit�s. E�n van de betrokken werkgevers meldt dit zo snel mogelijk aan de algemene directie HUA.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
HOOFDSTUK VI.
<Opgeheven bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
HOOFDSTUK IV. [1 - Procedure voor de oprichting en wijziging van een grote gemeenschappelijke interne dienst]1
----------
(1)<Ingevoegd bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-83e3c7eb5cc3c4b521dabe11 (context by lk-e3e7bea6-80c6-41ed-a268-6188c62f2e78)

```text
Art. VI.4-12.[1 � 1. De erkenning is beperkt tot de soorten technieken voor sloop- of verwijderingswerkzaamheden die in het erkenningsbesluit zijn vermeld.
� 2. Met uitzondering van de werkgevers bedoeld in artikel VI.4-2, tweede lid, worden de ondernemingen die erkend zijn voor het uitvoeren van sloop- en verwijderingswerkzaamheden overeenkomstig dit hoofdstuk, opgenomen in de lijst van erkende ondernemingen op de website van de FOD Werkgelegenheid, met vermelding van de soorten technieken waarvoor de erkenning geldt.]1
----------
(1)<KB 2025-12-19/29, art. 50, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-faa609bd6e87ac040d9373a1 (cited by lk-e3e7bea6-80c6-41ed-a268-6188c62f2e78)

```text
Art. VI.4-13.� 1. De eerste erkenning die wordt verleend op basis van een aanvraag tot erkenning met toepassing van de bepalingen van [1 dit hoofdstuk]1, geldt voor twee jaar.
Gedurende deze periode is de erkende onderneming verplicht :
1� ten minste ��n melding te doen, bedoeld in de artikelen VI.3-27 en VI.3-28 betreffende de uitoefening van de activiteit in het domein waarop de erkenning betrekking heeft;
2� ten minste twee onderzoeken te ondergaan uitgevoerd door de algemene directie TWW; deze onderzoeken betreffen de uitoefening van de activiteit in het domein waarop de erkenning betrekking heeft;
3� twee onderzoeken te ondergaan uitgevoerd door de geaccrediteerde certificatie-instelling.
� 2. Elke aanvraag tot hernieuwing van de erkenning wordt ten laatste [1 zes]1 maanden voor het verstrijken van de lopende erkenningsduur ingediend, zo niet vervalt de erkenning op de datum van verstrijking.
Bij de aanvraag tot hernieuwing van de erkenning moeten de stukken bedoeld in [1 artikel VI.4-5, � 1]1 niet meer gevoegd worden voor zover er zich betreffende deze stukken geen wijzigingen hebben voorgedaan.
De hernieuwing van de erkenning wordt verleend voor een duur van maximum vijf jaar, voor zover deze periode volledig gedekt is door een certificaat of certificaten bedoeld in artikel VI.4-4, 2�, tweede lid.
� 3. [1 Indien de aanvraag tot hernieuwing van de erkenning binnen de termijn vermeld in paragraaf 2 werd ingediend, mag de onderneming haar werkzaamheden na het verstrijken van de erkenning blijven uitvoeren totdat de beslissing over de hernieuwing van de erkenning is genomen, tenzij de algemene directie TWW heeft meegedeeld dat dit verboden is.]1
[1 � 4. Indien de onderneming, na niet-hernieuwing van de vorige erkenning, een nieuwe erkenningsaanvraag indient, dient zij aan te tonen dat zij de nodige maatregelen heeft getroffen om ervoor te zorgen dat de redenen die aanleiding hebben gegeven tot de niet-hernieuwing van de vorige erkenning zonder voorwerp zijn geworden.]1
----------
(1)<KB 2025-12-19/29, art. 51, 033; Inwerkingtreding : 22-12-2025>
Afdeling 4. [1 - Wijzigingen tijdens een lopende erkenning]1
----------
(1)<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-335635e5d58af47e72689924 (context by lk-e3e7bea6-80c6-41ed-a268-6188c62f2e78)

```text
Art. VI.4-14. De erkende onderneming of werkgever deelt aan de algemene directie HUA, op eigen initiatief en onverwijld, elke beduidende wijziging mee van de gegevens bedoeld in artikel VI.4-4, die zich voordoet tijdens de duur van de erkenning.
Afdeling 5. [1 - Toezicht en sancties]1
----------
(1)<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-57086ee801c6694d84929f27 (context by lk-e3e7bea6-80c6-41ed-a268-6188c62f2e78)

```text
Art. VI.4-15.Indien de met het toezicht belaste ambtenaar vaststelt dat de erkende onderneming [1 ...]1 niet meer voldoet aan ��n van de bepalingen van artikel VI.4-4 betreffende de erkenningsvoorwaarden of indien hij vaststelt dat deze niet voldoet aan de verplichtingen die voortvloeien uit titel 3 van dit boek, kan hij een termijn vaststellen binnen welke de betrokken onderneming [1 ...]1 zich in regel moet stellen.
De leidend ambtenaar HUA brengt de certificatie-instelling van de betrokken onderneming [1 ...]1 op de hoogte van al de punten die relevant zijn voor de certificatie.
----------
(1)<KB 2025-12-19/29, art. 52, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-bfa6bf639d29fe79f662dfb4 (cited by lk-e3e7bea6-80c6-41ed-a268-6188c62f2e78)

```text
Art. VI.4-16.[1 De erkenning vervalt ambtshalve indien]1 :
1� de certificatie-instelling bedoeld in artikel VI.4-4, 2�, b) de certificatie van de erkende onderneming [1 ...]1 heeft ingetrokken of niet heeft hernieuwd;
2� gedurende een periode van twee jaar te rekenen vanaf het toekennen van de erkenning, de erkende onderneming geen enkele activiteit heeft [1 gemeld en]1 uitgeoefend in het domein waarop zijn erkenning betrekking heeft.
----------
(1)<KB 2025-12-19/29, art. 53, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-dafa1b60548aeb55877dde80 (context by lk-e3e7bea6-80c6-41ed-a268-6188c62f2e78)

```text
Art. VI.4-17.Na advies van de algemene directie [1 TWW]1 kan de Minister de erkenning schorsen of intrekken :
1� ingeval de voorwaarden van de erkenning niet worden nageleefd;
2� wanneer de onderneming werkzaamheden uitvoert waarvoor de erkenning niet is toegekend;
3� wanneer de inhoud van de in artikel VI.4-5 bedoelde documenten, bewijsstukken en inlichtingen op beduidende wijze zijn gewijzigd zonder dat de algemene directie HUA ervan werd verwittigd;
4� wanneer [1 ...]1 dit nodig is op grond van de melding van een beduidende wijziging van de gegevens, bedoeld in artikel VI.4-4;
5� ingeval de bepalingen van [1 titel 3 van dit boek]1 niet worden nageleefd;
6� ingeval de bepaling van artikel X.2-16, 1� niet wordt nageleefd.
----------
(1)<KB 2025-12-19/29, art. 54, 033; Inwerkingtreding : 22-12-2025>
```

### working-time-definitions-royal-decree-2001 p-552098d552bba887c88bed4a (context by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Art. 20. Onder " feestdag " wordt verstaan :
1° "de feestdag tijdens de arbeidsovereenkomst" : de afwezigheid op het werk overeenkomstig de bepalingen van de wet van 4 januari 1974 betreffende de feestdagen, met behoud van het normaal loon in toepassing van de artikelen 9, 11, 12 en 13, § 1, van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen, met uitzondering van de feestdag bedoeld in artikel 22;
2° "de feestdag na beëindiging van de arbeidsovereenkomst" : de dag waarvoor de werkgever na beëindiging van de arbeidsovereenkomst aan de werknemer loon verschuldigd is in toepassing van artikel 14 van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen.
```

### working-time-definitions-royal-decree-2001 p-a909060b424871d0979ccf92 (cited by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Art. 21. Onder " vervangingsdag van een feestdag " wordt verstaan de afwezigheid op het werk ingevolge vervanging van een feestdag die samenvalt met een zondag of een gewone inactiviteitsdag, overeenkomstig de bepalingen van afdeling 2, hoofdstuk II van de wet van 4 januari 1974 betreffende de feestdagen, met uitzondering van de vervangingsdag bedoeld in artikel 22.
```

### working-time-definitions-royal-decree-2001 p-58507b0d92d4972d5cb7cae8 (cited by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Art. 22. Onder " feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid " wordt verstaan de in de artikelen 20, 1°, en 21 bedoelde dag die gelegen is in een periode van tijdelijke werkloosheid en waarvoor de werkgever loon verschuldigd is in toepassing van artikel 13, § 2, van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen.
```

### working-time-definitions-royal-decree-2001 p-3d7e94dbbc22c8ec3682e51b (context by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Over hoeveel dagen en over welke dagen van de week deze uren gespreid zijn, wordt aangeduid in het in artikel 8 gedefinieerde werkrooster.
De hoeveelheid te presteren arbeid zoals aangeduid in het werkrooster voor een bepaald tijdvak stemt niet noodzakelijk overeen met het " normaal gemiddeld aantal uren per week ". Het werkrooster kan zodanig opgesteld zijn dat gedurende een bepaald tijdvak gemiddeld 40 uren per week gearbeid wordt terwijl het " normaal gemiddeld aantal uren per week " slechts 38 bedraagt. Door toekenning van inhaalrustdagen voorzien in het werkrooster blijft de gemiddelde wekelijkse arbeidsduur gehandhaafd. De werkgever dient deze tijdelijke wijziging van de gemiddelde wekelijkse arbeidsduur niet aan te geven; zij zal niettemin blijken uit de opgave van het werkrooster voor een bepaalde tijdseenheid.
De artikelen 9 en 10 definiëren wat begrepen wordt onder voltijdse en deeltijdse werknemer.
Onder " voltijdse werknemer " wordt verstaan de werknemer wiens normale contractuele arbeidsduur overeenstemt met de maximale arbeidsduur die in de onderneming geldt krachtens wet.
De maximale wettelijke arbeidsduur kan worden ingekort bij al dan niet algemeen verbindend verklaarde sectoriële cao, bij cao op het niveau van de onderneming, bij andere akkoorden of bij arbeidsreglement. In ondernemingen waar geen arbeidsreglement kan worden opgelegd kan de maximale wettelijke arbeidsduur worden ingekort voor een groep werknemers bij individuele overeenkomsten.
Onder " deeltijdse werknemer " wordt verstaan de werknemer wiens normale contractuele arbeidsduur gemiddeld lager is dan de arbeidsduur van de maatpersoon.
Tenslotte wordt in artikel 11 ten behoeve van een aantal sectoren de notie vaste arbeidsregeling gedefinieerd. De aangifte ervan is cruciaal om de sectoren toe te laten de nodige conversies te doen naar het totaal in aanmerking te nemen dagen.
Artikelen 12 tot 15
In deze artikelen worden een viertal soorten arbeidsprestaties gedefinieerd : " normale werkelijke arbeid " (artikel 12), " meerprestaties zonder inhaalrust " (artikel 13), " meerprestaties mits inhaalrust " (artikel 14) en " andere meerprestaties mits inhaalrust " (artikel 15).
Met " normale werkelijke arbeid " wordt bedoeld : prestaties die geen aanleiding geven tot overloon, noch tot inhaalrust.
Meerprestaties daarentegen worden hier gedefinieerd als zijnde de prestaties die aanleiding geven tot overloon en/of inhaalrust.
Binnen de meerprestaties die recht geven op overloon wordt een onderscheid gemaakt tussen " meerprestaties zonder inhaalrust " (b.v. dringende arbeid aan machines, arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval), en " meerprestaties mits inhaalrust " (b.v. werken aan inventarissen en balansen, voorbereidend werk of nawerk,...).
Tenslotte zijn er de " andere meerprestaties mits inhaalrust " waarvoor geen overloon verschuldigd is omdat deze deel uitmaken van een regeling van de arbeid, maar wél aanleiding geven tot inhaalrust (b.v. in het kader van ploegenarbeid).
De aangifte van de inhaalrust veronderstelt dat de in de artikelen 14 en 15 bedoelde meerprestaties onbetaald zijn en in principe niet aangegeven worden.
Niettemin wordt voorgesteld dat de werkgever in dit geval toch aangifte doet van deze meerprestaties en wel om de hierna vermelde reden.
Op het moment van het risico moeten de betrokken sectoren kunnen nagaan voor hoeveel arbeidstijd de betrokkene nog ten laste is van de werkgever.
```

### working-time-definitions-royal-decree-2001 p-dbe47cd5b70a99de4907cc79 (cited by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Artikel 16
De eerste bepaling van dit artikel definieert wat moet worden begrepen onder inhaalrust. Hierbij wordt geen onderscheid gemaakt naargelang deze inhaalrust toegekend wordt ingevolge de prestaties bedoeld in artikel 14, of ingevolge prestaties bedoeld in artikel 15.
Ten behoeve van de sociale zekerheid is het irrelevant onderscheid te maken binnen de inhaalrust naargelang de aard van de prestaties : in beide gevallen betreft het immers arbeidstijd, overeenstemmende met de in artikel 14 en/of 15 omschreven prestaties, die bezoldigd is en niet ten laste kan worden genomen door de sociale zekerheid.
De inhaalrustdagen waarop de werknemer recht heeft in het kader van een vermindering van de arbeidsduur (artikel 16, 3°), worden afzonderlijk gedefinieerd aangezien zij voor de vaststelling van het loon en voor de toekenning van sociale prestaties op een specifieke wijze behandeld worden. Anders dan de in artikel 16, 2° bedoelde inhaalrust zijn zij niet sowieso bezoldigd.
De afwezigheidsdagen die toegekend worden in de bouwsector op grond van het koninklijk besluit nr. 213 van 26 september 1983 of bij een binnen het paritair comité voor het bouwbedrijf afgesloten C.A.O. - in de huidige praktijk niet zelden verkeerdelijk als " vakantiedagen " gekwalificeerd - worden voortaan gedefinieerd als " inhaalrust bouwbedrijf " (artikel 16, 2°). Zij worden toegekend in het kader van een regeling van arbeidsduurvermindering.
In haar advies over het koninklijk besluit tot het in overeenstemming brengen van sommige koninklijke besluiten merkt de Raad van State op dat de wijzigingen ingevolge de eenvormige definiëring geen voldoende rechtsgrond vinden in artikel 39 van de wet van 26 juli 1996.
Nochtans heeft de Ministerraad met het oog op vereenvoudiging en harmonisering eertijds geopteerd de bestaande regeling inzake vrijstelling van sociale zekerheidsbijdragen te behouden, met dien verstande dat zowel de inhaalrustdagen-K.B. als de inhaalrustdagen-C.A.O. beschouwd worden als gelijkgestelde dagen.
Dit impliceert niet alleen dat bedoelde dagen eenvormig gedefinieerd worden; maar dat zij tevens in de bestaande reglementeringen gelijkgesteld worden.
Artikelen 17, 18 en 19
Voormelde artikelen definiëren wat begrepen wordt onder afwezigheid op het werk wegens jaarlijkse vakantie. Er wordt een onderscheid gemaakt tussen " wettelijke vakantie " (artikel 17), " vakantie krachtens algemeen verbindend verklaarde C.A.O. " (artikel 18) en " bijkomende vakantie " (artikel 19).
De wettelijke vakantie wordt als dusdanig gedefinieerd omwille van de verschillende betalingsbron naargelang het gaat om een arbeider of een bediende (vakantiekassen of werkgever).
Bovendien kunnen de wettelijke vakantiedagen - anders dan de aanvullende of bijkomende vakantie - in de onderscheiden reglementeringen niet beschouwd worden als een loutere afwezigheid met behoud van loon.
Zo bijvoorbeeld gelden specifieke regels wat betreft de uitputting ervan alvorens ten laste te vallen van de sociale zekerheid.
De vakantiedagen toegekend bij algemeen verbindend verklaarde C.A.O. o.b.v. van artikel 6 van de gecoördineerde wetten op de jaarlijkse vakantie worden afzonderlijk gedefinieerd in artikel 18.
Aangezien de kwalificatie van de Vacantex-vakantiedagen als conventioneel aanvullende vakantiedagen een loonkostenverhoging van ongeveer 1 % zou betekenen, werd eertijds geopteerd de bestaande regeling te behouden.
De in artikel 19 gedefinieerde vakantie wordt aangeduid met de notie " bijkomende vakantie " om verwarring te vermijden met de notie " aanvullende vakantie voor jeugdige werknemers " zoals omschreven in de gecoördineerde wetten op de jaarlijkse vakantie. Er wordt geen onderscheid gemaakt naargelang deze vakantie toegekend wordt bij C.A.O. al dan niet afgesloten in een paritair orgaan.
Artikelen 20, 21 en 22
In de voormelde artikelen worden een viertal soorten feestdagen onderscheiden : " de feestdag tijdens de arbeidsovereenkomst " (artikel 20, 1°), " de vervangingsdag van een feestdag " (artikel 21), " de feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid " (artikel 22) en " de feestdag na beëindiging van de arbeidsovereenkomst " (artikel 20, 2°).
De vervangingsdag van een feestdag wordt afzonderlijk gedefinieerd aangezien de werkgever ertoe gehouden is het loon verder te betalen voor vervangingsdagen die zich situeren in de periode van dertig dagen die volgt op de aanvang van de schorsing van de arbeidsovereenkomst ingevolge ziekte of ongeval van gemeen recht, arbeidsongeval of beroepsziekte, of bevallingsrust. Voor deze dagen worden geen uitkeringen toegekend.
De " feestdag na beëindiging van de arbeidsovereenkomst " en de " feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid " betreffen twee bijzondere types van dagen die ten behoeve van de sociale zekerheid onderscheiden worden van overige feestdagen en vervangingsdagen.
```

### working-time-definitions-royal-decree-2001 p-7d34726c0c99748eabbf6b6f (context by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Ofschoon deze dagen zich situeren in een periode waarin betrokkene in principe ten laste is van de sociale zekerheid worden voor deze dagen geen uitkeringen toegekend aangezien de werkgever verplicht is loon te betalen voor deze dagen.
De sector werkloosheid en de sector geneeskundige verzorging en uitkeringen brengen deze wel in rekening voor de berekening van de wachttijd.
```

### royal-decree-1974-04-18 p-db7e52db2677454f22c87610 (context by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Art. 11. Als gerechtvaardigd wordt beschouwd, het afwezig zijn dat ontstaat door :
1� de oorzaken die de schorsing medebrengen van de uitvoering der overeenkomst in de gevallen waarin wordt voorzien bij de wetsbepalingen met betrekking tot de arbeidsovereenkomsten;
2� de vervulling van vakbondsverplichtingen op grond van een behoorlijk gerechtvaardigde opdracht;
3� van een staking in de onderneming :
a) voor de werknemers die eraan hebben deelgenomen op voorwaarde dat deze staking de instemming of de steun heeft bekomen van ��n van de in de Nationale Arbeidsraad vertegenwoordigde interprofessionnele vakverenigingen;
b) voor de werknemers aan wie de hoedanigheid van werkloze werd toegekend op grond van artikel 129 van het koninklijk besluit van 20 december 1963 betreffende de arbeidsvoorziening en de werkloosheid;
(4� een lock-out) <KB 9-1-1975>;
5� elk geval van overmacht;
6� elke reden die vooraf door de werkgever wordt aanvaard;
7� de deelneming aan stages of studiedagen die gewijd zijn aan de arbeidersopvoeding of de vakbondsopleiding en die georganiseerd worden door de representatieve werknemersorganisaties of door gespecialiseerde instellingen die daartoe erkend zijn door de Minister van Tewerkstelling en Arbeid of de Minister van Sociale Voorzorg. In dit geval is de afwezigheid alleen tot beloop van twaalf al of niet opeenvolgende dagen per jaar gerechtvaardigd tenzij een collectieve arbeidsovereenkomst in een langere duur voorziet;
8� verlof dat genomen wordt ingevolge de wet van 10 april 1973 waarbij aan de werknemers kredieturen worden toegekend met het oog op hun sociale promotie, en de uitvoeringsbesluiten daarvan.
Uiterlijk de dag v��r zijn afwezigheid, ingeval hij vooraf weet dat hij afwezig moet zijn, en zo vlug mogelijk en ten laatste op de dag van zijn terugkeer in de andere gevallen, dient de werknemer wil hij zijn afwezigheid niet als ongerechtvaardigd beschouwd zien, zijn werkgever of diens vertegenwoordiger van zijn afwezigheid te verwittigen.
```

### royal-decree-1974-04-18 p-3b339fa4ead9d3403e6bd58c (cited by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Art. 12. De werknemer behoudt het recht op het loon voor de feestdagen die vallen :
1� in de duur van de vakantie die wordt toegekend bij toepassing van de wettelijke of conventionele bepalingen met betrekking tot de jaarlijkse vakantie van de werknemers;
2� in de duur van de wederoproeping onder de wapens, behalve wanneer die gebeurt om tuchtredenen;
3� in de periode van dertig dagen die volgt op de aanvang van de schorsing der uitvoering van de arbeidsovereenkomst, zo die schorsing het gevolg is van :
a) een ziekte of een ongeval;
b) een arbeidsongeval of een beroepsziekte die een algehele arbeidsongeschiktheid medebrengt;
c) een periode van zwangerschaps- of bevallingsrust;
d) een werkstaking of een uitsluiting die beantwoordt aan de voorwaarden die daaromtrent in artikel 11 worden bepaald;
4� in de periode van veertien dagen die volgt op de aanvang van :
a) de overige schorsingen der uitvoering van de overeenkomst, die omschreven worden bij de wetsbepalingen met betrekking tot de arbeidsovereenkomsten;
b) de schorsing van de verrichting van de arbeid wegens de tijdelijke gevolgen van een geval van overmacht.
```

### royal-decree-1974-04-18 p-1a3a0aea0b02f5cc1199aad9 (context by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Art. 13. <KB 1984-01-06/30, art. 1, 003> � 1. Onverminderd de toepassing van de bepalingen van dit hoofdstuk, blijft de werkgever ertoe gehouden het loon te betalen van de feestdag die samenvalt met een werkloosheidsdag en die valt tijdens een regeling van gedeeltelijke werkloosheid bij toepassing van de artikelen 49 tot 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
� 2. (In afwijking op � 1, is het loon verschuldigd door de werkgever beperkt tot het brutoloon van de feestdag, verminderd met de sociale zekerheidsbijdragen bedoeld in artikel 38, � 2, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid der werknemers voor ��n, twee, drie, vier, vijf, zes, zeven, acht, negen feestdagen die met een werkloosheidsdag samenvallen vanaf respectievelijk de 26e, 51e, 76e, 101e, 126e, 151e, 176e, 201e en 226e dag gedeeltelijke werkloosheid gedurende hetzelfde kalenderjaar of vanaf respectievelijk de 31e, 61e, 91e, 121e, 151e, 181e, 211e, 241e, 271e dag gedeeltelijke werkloosheid gedurende hetzelfde kalenderjaar wanneer het een arbeidsregeling van zes dagen per week betreft.) <KB 1989-03-23/30, art. 1, 004; Inwerkingtreding : 1989-01-01>
� 3. (opgeheven) <KB 1989-03-23/30, art. 2, 004; Inwerkingtreding : 1989-01-01>
```

### working-time-definitions-royal-decree-2001 p-0a65b2d00d68638a4ec1e2ac (context by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Art. 23. Onder " afwezigheid met gewaarborgd dagloon " wordt verstaan :
1° "afwezigheid met gewaarborgd dagloon wegens arbeidsongeschiktheid" : de afwezigheid op het werk wegens onmogelijkheid voor de werknemer om zijn werk te verrichten ten gevolge van ziekte of ongeval, waarvoor aan de werknemer in toepassing van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het loon wordt betaald dat hem zou toegekomen zijn, indien hij zijn dagtaak normaal had kunnen volbrengen;
2° "afwezigheid met gewaarborgd dagloon wegens een andere reden dan arbeidsongeschiktheid" : de afwezigheid op het werk wegens het niet of niet tijdig aanvatten of voortzetten van het werk om een andere reden dan de in de 1° bedoelde, en waarvoor aan de werknemer in toepassing van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten het loon wordt betaald dat hem zou toegekomen zijn, indien hij zijn dagtaak normaal had kunnen volbrengen;
3° "afwezigheid eerste dag wegens slecht weer bouwbedrijf" : de afwezigheid op het werk waarvoor aan de werknemer, in afwijking van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en in toepassing van artikel 2 van het koninklijk besluit van 16 december 1981 betreffende het loon van de werklieden uit het bouwbedrijf voor de ingevolge slecht weder verloren arbeidsuren, de helft van het normaal loon wordt betaald, indien hij het werk waaraan hij bezig was niet kan verder zetten.
```

### royal-decree-1974-04-18 p-cc4c193a9bbd16927ad85d89 (context by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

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
Dossiernummer : 1974041802
Naar boven
Naar boven
```

### royal-decree-1974-04-18 p-d8d77d7092eecf5d04fad503 (cited by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Titel
1974041801
18 APRIL 1974. - Koninklijk besluit tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen. (NOTA : Raadpleging van vroegere versies vanaf 01-03-1982 en tekstbijwerking tot 14-02-2008)
Publicatie: 24 april 1974
Nummer: 1974041801
bladzijde: 5840
Dossiernummer: 1974-04-18/02
Inwerkingtreding : 24 april 1974
4 gearchiveerde versies
5 uitvoeringbesluiten
```

### royal-decree-1974-04-18 p-2bb3f827087fe27af07f8232 (context by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Inhoudstafel
HOOFDSTUK I. _ Bepaling van de feestdagen.
```

### wellbeing-at-work-code-2017 p-0cdaf297960b780ba2c8398b (context by lk-e8a0b04a-db53-4498-8c0e-ae7a842bba10)

```text
Art. I.4-32.[1 � 1. De frequentie van de periodieke gezondheidsbeoordeling en van de aanvullende medische handelingen is vastgelegd in bijlage I.4-5 in functie van de aard, de mate en de duur van de blootstelling aan het risico.
Wanneer een werknemer is blootgesteld aan meerdere risico's waarvoor een verschillende frequentie van periodieke gezondheidsbeoordeling geldt, wordt de hoogste frequentie gevolgd.
� 2. Wanneer de aanvullende medische handelingen die in de periode tussen twee periodieke gezondheidsbeoordelingen plaatsvinden, een ongewoon resultaat vertonen, neemt de preventieadviseur-arbeidsarts contact op met de betrokken werknemer om na te gaan of een gezondheidsbeoordeling noodzakelijk is. Hiertoe kan de preventieadviseur-arbeidsarts, telkens hij het nuttig acht en met de toestemming van de werknemer, zich informeren bij zijn behandelend arts.
In dat geval kan de preventieadviseur-arbeidsarts, afhankelijk van de concrete omstandigheden, ��n of meerdere van de volgende beslissingen nemen:
1� hij onderwerpt de betrokken werknemer aan een gezondheidsbeoordeling;
2� hij onderwerpt alle of bepaalde werknemers die worden blootgesteld aan hetzelfde risico, eveneens aan een gezondheidsbeoordeling;
3� hij verhoogt de frequentie van de periodieke gezondheidsbeoordelingen en/of van de aanvullende medische handelingen voor de betrokken werknemer, en eventueel ook voor alle of bepaalde werknemers die aan hetzelfde risico worden blootgesteld. De hogere frequentie wordt aangehouden totdat de preventieadviseur-arbeidsarts oordeelt dat het risico onder controle is.
De preventieadviseur-arbeidsarts motiveert zijn beslissing in een document dat door hem wordt ondertekend en dat ter beschikking wordt gehouden van de arts sociaal inspecteur van de algemene directie TWW.
� 3. In afwijking van de frequentie bedoeld in bijlage I.4-5, kan de preventieadviseur-arbeidsarts, al dan niet tijdelijk, een hogere frequentie van periodieke gezondheidsbeoordelingen en/of aanvullende medische handelingen vastleggen voor specifieke situaties die volgens zijn oordeel een negatieve impact hebben of kunnen hebben op de gezondheid van de werknemer, bijvoorbeeld omdat de werknemer behoort tot een specifieke risicogroep, of omwille van wijzigingen aan de werkpost of activiteit, of wegens incidenten of ongevallen die zich hebben voorgedaan, of omwille van een overschrijding van actiewaarden.
De preventieadviseur-arbeidsarts motiveert zijn beslissing in een document dat door hem wordt ondertekend en dat ter beschikking wordt gehouden van de arts sociaal inspecteur van de algemene directie TWW.
� 4. De arts sociaal inspecteur van de algemene directie TWW kan, zo hij het nodig acht, een hogere frequentie van periodieke gezondheidsbeoordelingen en/of van de aanvullende medische handelingen opleggen, of de inhoud en het tijdstip van de aanvullende medische handelingen aanpassen.
� 5. De werknemer die getroffen is door een beroepsgebonden aandoening waarvan de diagnose aan de hand van de in artikel I.4-27 bepaalde handelingen niet voldoende kan worden gesteld, wordt onderworpen aan elk bijkomend onderzoek dat de preventieadviseur-arbeidsarts of de arts sociaal inspecteur van de algemene directie TWW nodig acht.
� 6. De preventieadviseur-arbeidsarts verstrekt regelmatig, en minstens ��n keer per jaar, aan de werkgever en aan het comit� een globale rapportering over de resultaten van het periodiek gezondheidstoezicht met het oog op het eventueel voorstellen of aanpassen van preventiemaatregelen.]1
----------
(1)<KB 2019-05-14/07, art. 9, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-46c0052a3dd4d3e67ad3d1b2 (cited by lk-e8a0b04a-db53-4498-8c0e-ae7a842bba10)

```text
Art. I.4-33.� 1. Op grond van de resultaten van de periodieke gezondheidsbeoordeling, en wanneer de gezondheidstoestand van de werknemer dit vereist, stelt de [1 preventieadviseur-arbeidsarts]1 aan de werkgever alle gepaste individuele en collectieve preventie- of beschermingsmaatregelen voor.
� 2. Die maatregelen kunnen er in bestaan :
1� de duur, intensiteit of frequentie van de blootstelling aan dergelijke agentia of belasting te verminderen;
2� een herinrichting of aanpassing van de werkpost of activiteit en/of de werkmethodes en/of de arbeidsomstandigheden voor te stellen;
3� vorming of informatie te verstrekken over de algemene preventie- en beschermingsmaatregelen die moeten worden toegepast;
4� de gezondheid te beoordelen van alle werknemers die een analoge blootstelling hebben ondergaan of die werden tewerkgesteld aan gelijkaardige activiteiten;
5� de risicoanalyse opnieuw uit te voeren met betrekking tot de specifieke risico's van de werkpost of activiteit, inzonderheid bij toepassing van een nieuwe techniek, het gebruik van een nieuw product of de verhoging van het werkritme;
6� de betrokken werknemer niet meer bloot te stellen aan een agens of belasting bedoeld in artikel I.4-1, � 2, 3� of de werknemer tijdelijk over te plaatsen van zijn werkpost of de uitgeoefende activiteit.
De maatregelen betreffende elke individuele werknemer worden genomen overeenkomstig de bepalingen van hoofdstuk V van deze titel die de beslissingen van de [1 preventieadviseur-arbeidsarts]1 regelen.
De collectieve maatregelen die genomen zijn worden ter kennis gebracht van het Comit�.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 3. - Onderzoek bij werkhervatting [1 ...]1
----------
(1)<KB 2025-12-17/05, art. 3, 032; Inwerkingtreding : 01-01-2026>
```

### wellbeing-at-work-code-2017 p-32946baade452e2bca4537df (context by lk-e8a0b04a-db53-4498-8c0e-ae7a842bba10)

```text
Art. I.4-34.Na minstens vier opeenvolgende weken afwezigheid wegens om het even welke ziekte, aandoening of ongeval of wegens bevalling, worden de werknemers tewerkgesteld aan een veiligheidsfunctie, een functie met verhoogde waakzaamheid of een activiteit met welbepaald risico verplicht aan een onderzoek bij werkhervatting onderworpen. Mits toestemming van de werknemer kan de [1 preventieadviseur-arbeidsarts]1 overleg plegen met de behandelende arts en/of de adviserend [1 arts]1.
Op verzoek van de werknemer of wanneer de [1 preventieadviseur-arbeidsarts]1 het nodig oordeelt wegens de aard van de ziekte, de aandoening of het ongeval, kan het onderzoek bij werkhervatting plaatsvinden na een afwezigheid van kortere duur.
Dit onderzoek gebeurt ten vroegste op de dag waarop het werk of de dienst wordt hernomen en ten laatste op de tiende werkdag daarna.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-c6ff6a29780dc041bb94340f (context by lk-e8a0b04a-db53-4498-8c0e-ae7a842bba10)

```text
Art. I.3-66. De algemene directie HUA wordt aangeduid om de beslissingen van de rechtsmachten betreffende hoofdstuk Vbis van de wet, zoals voorzien in artikel 32octiesdecies van de wet, in ontvangst te nemen.
TITEL 4. - MAATREGELEN IN VERBAND MET HET GEZONDHEIDSTOEZICHT OP DE WERKNEMERS
HOOFDSTUK I. - Toepassingsgebied, definities en doelstellingen
```

### wellbeing-at-work-code-2017 p-1c91bbd6631bd448a4cfb83a (cited by lk-e8a0b04a-db53-4498-8c0e-ae7a842bba10)

```text
Art. I.4-1.� 1. Onverminderd de specifieke of aanvullende verplichtingen die in andere bepalingen van deze codex worden opgelegd, is deze titel van algemene toepassing.
� 2. Voor de toepassing van de bepalingen van deze titel wordt verstaan onder :
1� veiligheidsfunctie : elke werkpost waar gebruik wordt gemaakt van arbeidsmiddelen, waar motorvoertuigen, kranen, rolbruggen, hijstoestellen van welke aard ook, of machines die gevaarlijke installaties of toestellen in werking zetten, bestuurd worden of nog waar dienstwapens worden gedragen, voor zover het gebruik van die arbeidsmiddelen, het besturen van die werktuigen en installaties of het dragen van die wapens [2 het welzijn]2 van andere werknemers van de onderneming of van ondernemingen van buitenaf, in gevaar kan brengen;
2� functie met verhoogde waakzaamheid : elke werkpost die bestaat uit het permanent toezicht op de werking van een installatie en waar een gebrek aan waakzaamheid tijdens de uitvoering van het toezicht, [2 het welzijn]2 van andere werknemers van de onderneming of van ondernemingen van buitenaf in gevaar kan brengen;
3� activiteit met welbepaald risico : elke activiteit of werkpost waarvoor uit de resultaten van de risicoanalyse het bestaan blijkt van :
a) een identificeerbaar risico voor de gezondheid van de werknemer, te wijten aan de blootstelling aan een fysisch agens, een biologisch agens of een chemisch agens;
b) een verband tussen de blootstelling aan een belasting van ergonomische aard of die verbonden is aan de zwaarte van het werk of aan monotoon en tempogebonden werk en een identificeerbaar risico op een fysieke of mentale werkbelasting voor de werknemer;
c) een identificeerbaar risico voor de gezondheid van de werknemer, te wijten aan de verhoogde blootstelling aan psychosociale risico's op het werk;
4� de adviserend [1 arts]1 : elke [1 arts]1 die tussenkomt bij de beoordeling van de medische geschiktheid van de werknemer overeenkomstig de desbetreffende sociale zekerheidsreglementering.
[3 5� Arbeidspotentieel: het veronderstelde vermogen van een arbeidsongeschikte werknemer om aangepast of ander werk te verrichten, beoordeeld op basis van informatie over de gezondheidstoestand en de mogelijkheden van de werknemer, met het oog op het eventueel opstarten van een re-integratietraject door de werkgever.]3
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 15, 029; Inwerkingtreding : 20-06-2024>
(3)<KB 2025-12-17/05, art. 1, 032; Inwerkingtreding : 01-01-2026>
```

### wellbeing-at-work-code-2017 p-de461527ff030cc0d5f9a92b (context by lk-e8a0b04a-db53-4498-8c0e-ae7a842bba10)

```text
Art. I.4-2.Het gezondheidstoezicht op de werknemers heeft tot doel de gezondheid van de werknemers te bevorderen en te behouden door risico's te voorkomen. Dit gebeurt door het stellen van preventieve handelingen, waardoor de [1 preventieadviseur-arbeidsarts]1 in staat is om :
a) de tewerkstellingskansen te bevorderen voor iedereen, inzonderheid door het voorstellen aan de werkgever van aangepaste werkmethodes, van aanpassingen van de werkpost en door het zoeken naar aangepast werk, ook voor werknemers met een beperkte arbeidsgeschiktheid;
b) zo vroeg mogelijk beroepsziekten en arbeidsgebonden aandoeningen op te sporen;
c) de werknemers te informeren en te adviseren over de aandoeningen en gebreken waardoor zij eventueel zijn getroffen;
d) mee te werken aan het opsporen en het onderzoeken van de risicofactoren voor beroepsziekten en arbeidsgebonden aandoeningen;
e) te vermijden dat werknemers worden tewerkgesteld aan taken waarvan zij, wegens hun gezondheidstoestand, normaal de risico's niet kunnen dragen;
f) te vermijden dat personen tot het werk worden toegelaten die getroffen zijn door ernstige besmettelijke aandoeningen of die een gevaar betekenen voor de veiligheid van de andere werknemers;
g) de beslissing inzake de arbeidsgeschiktheid van een werknemer op het ogenblik van het medisch onderzoek te staven, door rekening te houden met :
1� de veiligheidsfunctie of functie met verhoogde waakzaamheid die hij daadwerkelijk uitoefent of zal uitoefenen, en die de gezondheid en veiligheid van andere werknemers in gevaar kan brengen;
2� de activiteit met welbepaald risico die zijn gezondheid aantast of kan aantasten.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK II. - Verplichtingen van de werkgever in verband met de toepassing en de uitvoering van het gezondheidstoezicht
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-e8a0b04a-db53-4498-8c0e-ae7a842bba10, lk-03ea1704-403a-4a01-a5a0-d98df80867da)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-e8a0b04a-db53-4498-8c0e-ae7a842bba10, lk-03ea1704-403a-4a01-a5a0-d98df80867da)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-e8a0b04a-db53-4498-8c0e-ae7a842bba10, lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### working-time-definitions-royal-decree-2001 p-d9fce468d5aea4f4d689be6f (context by lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9)

```text
11; 19BIS; 34-34TER; 61; 62
```

### working-time-definitions-royal-decree-2001 p-1dba838aa51da8aac7c180d1 (cited by lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het koninklijk besluit dat U ter ondertekening wordt voorgelegd, beoogt uitvoering te geven aan artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
1. Situering
Voormelde wet voorziet in de nodige wettelijke basis voor een harmonisatie van de basisbegrippen met het oog op een grondige vereenvoudiging van de administratieve verplichtingen inzake de wijze van inzameling van gegevens nodig voor de toepassing van de sociale zekerheid.
Zij bepaalt tevens dat het beheer van de gegevens gebeurt overeenkomstig de bepalingen van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, waarin deze belast wordt met de uitwisseling en de inzameling van sociale gegevens.
In uitvoering van de nota van de Ministerraad van juli 1996 betreffende " de krachtlijnen m.b.t. de vereenvoudiging van de administratieve verplichtingen van de werkgevers en de werknemers " werden een aantal projecten op gang gebracht waaronder de invoering van een eenmalige, multifunctionele inzameling van loon- en arbeidstijdgegevens.
De invoering van een multifunctionele aangifte heeft als doel de werkgever toe te laten de gegevens inzake lonen en arbeidstijden van werknemers, nodig voor de berekening en de inning van de bijdragen en de berekening van uitkeringen van sociale zekerheid, eenmalig en elektronisch mee te delen.
Voor het ogenblik moet de werkgever driemaandelijks aangifte doen van de loon- en arbeidstijdgegevens van de door hem tewerkgestelde werknemers aan de RSZ.
Daarnaast moet de werkgever, wanneer zich een sociaal risico voordoet, talrijke papieren formulieren invullen waarop nogmaals loon- en arbeidstijdinformatie wordt opgevraagd.
Door de eenmalige multifunctionele aangifte wordt de werkgever ontlast van deze meervoudige administratieve formaliteiten.
De bedoeling is dat eenmaal gegevens meegedeeld zijn, ze via het netwerk van de Kruispuntbank voor alle sectoren van sociale zekerheid beschikbaar zijn.
Tal van papieren formulieren kunnen aldus afgeschaft (1) of sterk vereenvoudigd (2) worden.
( (1) 1.057.077 formulieren per jaar (het cijfer is het resultaat van schattingen door de sectoren.) )
( (2) 5.259.206 formulieren per jaar (het cijfer is het resultaat van schattingen door de sectoren.) )
Naast een kwantitatieve vereenvoudiging wordt bovendien door een eenvormige en duidelijke conceptie van de multifunctionele aangifte de kwaliteit van de gegevens dermate verbeterd dat de werkgever niet telkens moet herinterpreteren in functie van de verschillende reglementeringen.
Deze kwalitatieve vereenvoudiging gaat gepaard met de nodige zorg voor neutraliteit zowel vanuit het oogpunt van de rechten van de sociaal verzekerden als vanuit het oogpunt van de specifieke regels binnen de onderscheiden reglementeringen.
2. Methodologie
In opdracht van de werkgroep belast met de voorbereiding van de vereenvoudiging en modernisering van de administratieve verplichtingen, heeft de Kruispuntbank een stapsgewijze methodologie uitgewerkt ter voorbereiding van de invoering van de multifunctionele aangifte.
```

### working-time-definitions-royal-decree-2001 p-77612cd457f3cdae436b6fdf (cited by lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9)

```text
Deze methodologie is erop gericht op een pragmatische wijze, aan de hand van de bestaande formulieren de informatiebehoeften over de sectoren heen te definiëren, en in functie daarvan, na wegwerking van een aantal complicerende factoren die niet meer te verantwoorden zijn, een totaal nieuwe set aan (elektronische) opvraagformulieren te definiëren.
De methode bevat verscheidene fasen die stapsgewijze gerealiseerd worden :
- opstellen van een inventaris van de gegevens die zich op de formulieren uitgaande van de sectoren van sociale zekerheid bevinden en die door de werkgever ingevuld moeten worden;
- analyse van de opgevraagde gegevens en opdeling ervan in basiscomponenten (looncomponenten, arbeidstijdcomponenten, andere componenten);
- uitwerking van voorstellen tot vereenvoudiging en harmonisatie;
- opstelling van een gegevensmodel (entiteiten-relatiemodel) aan de hand van voormelde voorstellen;
- opstellen van nieuwe elektronische formulieren.
Voorliggend besluit betreft één bepaald aspect van het gegevensmodel; meer bepaald de invoering van nieuwe eenduidige begrippen m.b.t. arbeidstijdgegevens.
Er dient te worden vermeld dat de Nationale Arbeidsraad van bij de aanvang nauw betrokken werd bij de evolutie van het dossier. De krachtlijnennota werd aan de Raad voorgesteld en er werd toelichting gegeven bij de voorgestelde methodologie.
De voorbereidende documenten m.b.t. arbeidstijdgegevens werden ter beschikking gesteld van de Raad.
3. Doel van dit besluit
Gelet op de situering in het kader van vereenvoudiging van administratieve verplichtingen, geeft voorliggend ontwerp van besluit uitvoering aan artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
Het heeft tot doel een eenvormige definiëring te geven van begrippen met betrekking tot één soort gegevens van het gegevensmodel, nl. arbeidstijdgegevens.
Op basis van de analyses van de arbeidstijdgegevens werd immers vastgesteld dat de huidige begrippen zoals arbeidsdag, gewerkte dag, bezoldigde dag, gelijkgestelde dag per sector een andere betekenis hebben.
Teneinde een eenmalige inzameling van tewerkstellings-, loon- en arbeidstijdinformatie te kunnen waarborgen, is het nodig een harmonisatie door te voeren van sommige basisbegrippen met betrekking tot arbeidstijdgegevens.
Deze harmonisatie vergt de bereidheid om af te stappen van voormelde noties en in de plaats daarvan nieuwe eenduidige begrippen in te voeren die door alle sectoren van de sociale zekerheid gehanteerd kunnen worden voor de berekening en de inning van de sociale zekerheidsbijdragen, alsook voor de berekening van arbeidstijdgerelateerde uitkeringen van de sociale zekerheid.
Naast het toepassingsgebied en een aantal algemene beginselen, worden in onderstaand besluit een drietal soorten arbeidstijdgegevens behandeld :
- arbeidstijdgegevens die betrekking hebben op de uitvoering van de arbeidsovereenkomst;
- arbeidstijdgegevens die betrekking hebben op de schorsing van de uitvoering van de arbeidsovereenkomst;
- arbeidstijdgegevens die betrekking hebben op de beëindiging van de arbeidsovereenkomst.
```

### working-time-definitions-royal-decree-2001 p-7969b13e5276744cd56138c7 (cited by lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9)

```text
Voor voormelde soorten arbeidstijdgegevens wordt de werkgever beschouwd als zijnde de authentieke bron van informatie.
Daarnaast bestaat eveneens behoefte aan gegevens die geen betrekking hebben op de uitvoering, schorsing of beëindiging van de arbeidsovereenkomst en die ter beschikking zijn van een sociale zekerheidsinstelling (b.v. dagen gecontroleerde werkloosheid, dagen gedekt door een ZIV-uitkering,...) of een andere overheidsinstelling (b.v. afwezigheden wegens oproeping, wederoproeping, dienst gewetensbezwaarde,...).
Voor deze gegevens wordt de werkgever niet geacht de bron van informatie te zijn. Zij zijn niet opgenomen in onderstaand besluit.
Er dient te worden opgemerkt dat het aantal gedefinieerde arbeidstijdgegevens niet overeenstemt met het aantal codes voorzien in de aangifte - hetzij de trimestriële, hetzij bij wijze van bijlage bij de aangifte van een sociaal risico. Sommige definities zijn bedoeld met het oog op de aangifte ervan bij middel van bijlage bij de aangifte van een sociaal risico, niettegenstaande voor de trimestriële RSZ-aangifte geen aparte codes noodzakelijk zijn. Zo bijvoorbeeld worden verschillende soorten arbeidstijd gedekt door loon gedefinieerd (kort verzuim, dwingende reden, gewaarborgd dagloon, technische stoornis en sluiting leefmilieu), niettegenstaande deze onder één code aangegeven kunnen worden.
4. Onderzoek van de artikelen
```

### working-time-definitions-royal-decree-2001 p-847b83319552133cb977c80f (context by lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9)

```text
Artikel 1
Dit artikel bepaalt het materieel toepassingsgebied van het besluit, meer bepaald ten behoeve van welke sociale zekerheidsregelingen arbeidstijdgegevens eenvormig gedefinieerd worden.
De notie " sociale zekerheid " wordt hier beperkt opgevat en bevat :
- de regeling betreffende de heffing en de inning van de bijdragen;
- de zeven takken van het algemene werknemersstelsel (arbeidsongevallen, beroepsziekten, gezinsbijslagen, jaarlijkse vakantie, rust- en overlevingspensioenen, werkloosheid en verplichte verzekering voor geneeskundige verzorging en uitkeringen).
De wijziging van deze regelingen in functie van deze eenvormige definiëring maakt het voorwerp uit van twee afzonderlijke koninklijke besluiten en een ministerieel besluit tot het in overeenstemming brengen van de sociale zekerheid.
Behoren geenszins tot de " sociale zekerheid " bedoeld in artikel 1 :
- het stelsel der zelfstandigen;
- de overzeese sociale zekerheid;
- de sociale bijstandsregelingen.
De eenvormige definiëring strekt zich niet uit tot voormelde regelingen.
De Raad van State wijst op de rechtsonzekerheid die de toepassing van dit besluit kan meebrengen gelet op het materieel toepassingsgebied. Dit lijkt ons nochtans voldoende afgebakend aangezien het aansluit bij de regelingen bedoeld in artikel 2, eerste lid, 1°, a) en g) van de Kruispuntbankwet.
Ratione personae strekt onderstaand besluit zich uit tot de werknemers die door een arbeidsovereenkomst verbonden zijn en op wie de wet van 27 juni 1969 toepassing vindt.
Voor de toepassing van onderstaand besluit worden de personen waarvan de onderwerping aan het stelsel van de sociale zekerheid der werknemers volgt uit artikel 1, § 1, tweede lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der arbeiders, geacht werknemers of werkgevers te zijn en geacht partij te zijn bij een arbeidsovereenkomst.
Deze bepaling heeft in de eerste plaats tot gevolg dat het personeel toepassingsgebied van onderstaand besluit volledig afgestemd wordt op het personeel toepassingsgebied van de wet van 27 juni 1969. Bovendien wordt zo vermeden dat in elk artikel moet worden verwezen naar de specifieke modaliteiten en regelgeving voor de personen waartoe de wet van 27 juni 1969 wordt uitgebreid.
```

### rsz-dmfa-working-time-codification p-fd695a8eae795d1f432dd1c3 (context by lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9)

```text
Codering van de arbeidstijdgegevens
```

### rsz-dmfa-working-time-codification p-d5e68ef60a65925295f74e91 (cited by lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9)

```text
Inhoudstafel
Manier van aangeven van de prestaties van de werknemers
Codering van de arbeidstijdgegevens
Alle arbeidstijdgegevens worden voor de aangifte gegroepeerd in codes. Dat betekent dat u niet elke component uit de code apart moet aangeven, maar dat u deze componenten moet samenvoegen en aangeven onder de voorgeschreven code. Hierbij wordt nogmaals herhaald dat het essentieel is dat de prestaties (net als de lonen die erop betrekking hebben) opgesplitst worden per tewerkstellingslijn.
Op die manier hebben alle sectoren van sociale zekerheid voldoende gegevens om hun opdracht te vervullen. Enkel waar er zich in de loop van een kwartaal een sociaal risico voordoet moeten bijkomende gegevens worden doorgestuurd, via de aangifte van een sociaal risico. Verder is het belangrijk te weten dat een bepaalde dag of periode slechts één keer wordt aangegeven. U kan dus nooit een bepaalde dag onder meer dan één code plaatsen.
De codes zijn opgedeeld in "gewone codes" en " indicatieve codes". Voor de gewone codes is de werkgever de authentieke bron: enkel hij kan aanduiden om welk soort arbeidstijdgegeven het gaat. Met de indicatieve codes duidt men bepaalde toestanden aan, waarvoor de werkgever wel de authentieke bron is voor het aantal dagen of uren afwezigheid, maar meestal niet voor de kwalificatie ervan. Zo kan een werkgever enkel aanduiden dat het gaat om een dag waarop er zich een situatie van tijdelijke werkloosheid heeft voorgedaan. Hij weet echter niet altijd zeker of die dag ook effectief zal worden vergoed. Het gebruik van indicatieve codes laat toe dat de verschillende instellingen van sociale zekerheid die bepaalde dag kunnen terugvinden in de aangifte. Ze zijn daarnaast ook van belang in het kader van de bijdrageverminderingen.
Om de bespreking van de codes niet te verzwaren wordt bij de codes steeds gesproken van de aangifte van dagen. Het zal duidelijk zijn dat voor de werknemers voor wie zowel dagen als uren moeten worden aangegeven (o.a. deeltijdse werknemers), per code ook het aantal uren moet worden meegedeeld.
Een aantal prestatiecodes die alleen gelden voor de overheid worden uitgelegd bij de bespreking van Capelo
Gewone codes
CODE 1
normale werkelijke arbeid (ook aangepaste arbeid met loonverlies);
meerprestaties zonder inhaalrust;
inhaalrust andere dan inhaalrust bouwbedrijf en inhaalrust in het kader van arbeidsduurvermindering (zie echter code 20 voor inhaalrust met het systeem van verhoogd uurloon);
arbeidsongeschiktheid met gewaarborgd loon 1ste week of gewaarborgd maandloon;
periode van opzegtermijn of periode gedekt door de verbrekingsvergoeding of de inschakelingsvergoeding;
kort verzuim;
dwingende reden met behoud van loon;
afwezigheid met gewaarborgd dagloon wegens arbeidsongeschiktheid;
gewaarborgd dagloon wegens een andere reden dan arbeidsongeschiktheid;
technische stoornis in de onderneming;
```

### rsz-dmfa-working-time-codification p-2acf779e02f5e3d7af1e1f17 (context by lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9)

```text
sluiting van de onderneming ter bescherming van het leefmilieu;
feestdagen tijdens de arbeidsovereenkomst, feestdagen na beëindiging van de arbeidsovereenkomst en vervangingsdagen van een feestdag;
andere afwezigheid met behoud van normaal loon met RSZ-bijdragen (b.v. toegestane afwezigheid met behoud van loon, politiek verlof, ...);
wettelijke en bijkomende vakantie voor bedienden.
Deze code bevat alle dagen waarvoor er een loon wordt betaald waarop RSZ-bijdragen verschuldigd zijn, en die niet apart moeten worden opgegeven. Elke dag waarvoor u een loon heeft betaald en die u niet onder een andere code kan plaatsen, wordt in deze code gegroepeerd.
Ook de periode waarin het gaat om de verbreking van de arbeidsovereenkomst met betaling van een verbrekingsvergoeding wordt onder deze code aangegeven als volgt:
op de eerste tewerkstellingslijn de dagen die overeenstemmen met de periode van tewerkstelling;
op een tweede tewerkstellingslijn de dagen die overeenstemmen met het gedeelte van de verbrekingsvergoeding m.b.t. het kwartaal van de verbreking;
op een volgende tewerkstellingslijn de dagen die overeenstemmen met het gedeelte van de vergoeding m.b.t. de overige kwartalen van het lopende kalenderjaar;
enz. voor elk der latere kalenderjaren
De aanduiding van de periode waarop de vergoeding betrekking heeft (d.w.z. de begin- en einddatum van iedere tewerkstellingslijn), gebeurt dus altijd op het moment waarop de vergoeding zelf wordt aangegeven.
De periode gedekt door een verbrekingsvergoeding die in maandelijkse termijnen wordt uitbetaald en de periode gedekt door een inschakelingsvergoeding toegekend in het kader van een herstructurering, worden gespreid aangegeven over de verschillende kwartalen waarin de vergoeding wordt betaald. Indien de vergoeding dus meerdere kwartalen dekt, wordt per volledig kwartaal voor de begin- en einddatum van de tewerkstellingslijn de begin- en einddatum van dit kwartaal vermeld, zodat de begin- en einddatum van de periode gedekt door de verbrekingsvergoeding slechts voorkomen in respectievelijk het eerste en laatste kwartaal van de gedekte periode
Zoals reeds gezegd wordt een feestdag die de werkgever moet betalen en die valt na het einde van de arbeidsovereenkomst, steeds vermeld op de aangifte van het kwartaal waarin de arbeidsovereenkomst eindigt, zelfs als die feestdag in het daaropvolgende kw artaal valt
Wat betreft de afwezigheden met gewaarborgd loon is het belangrijk te noteren dat bij herval na een werkhervatting in geval van een ziekte van gemeen recht of een ongeval dat geen arbeidsongeval is, er slechts opnieuw gewaarborgd loon verschuldigd is indien de herneming ten minste veertien dagen duurt. Bij een arbeidsongeval en bij beroepsziekte daarentegen is er bij herval na een werkhervatting steeds opnieuw gewaarborgd loon verschuldigd
De wettelijke vakantiedagen die een bediende niet heeft kunnen opnemen omwille van arbeidsongeschiktheid, mogen niet onder deze code worden aangegeven. U moet ze aangeven met de indicatieve code voor de arbeidsongeschiktheid.
CODE 101
vaartdagen zeevarenden
Omwille van de bijzondere pensioenregeling van zeevarenden moet de werkgever de vaartdagen aangeven onder deze code en niet onder code 1. De standby-dagen, de bijwerkdagen en de dagen waarvoor een opzeggingsvergoeding verschuldigd is, blijven aangegeven onder prestatiecode 1.
CODE 102
opgenomen vakantiedagen zeevarenden
```

### wellbeing-at-work-code-2017 p-62176f84d4d93e814357c1a1 (context by lk-f5160b47-311e-44eb-8a47-5bdfef88eb8a)

```text
Art. X.3-11.[1 Het verbod bedoeld in artikel X.3-8 is niet van toepassing op de personen bedoeld in artikel X.3-2, 1�, e), indien de volgende voorwaarden worden vervuld :
1� deze personen zijn tenminste 18 jaar oud;
2� deze personen volgen een studierichting die overeenstemt met de werkzaamheden waarvoor de verbodsbepaling geldt;
3� de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-10, � 1, 3� en 4�;
4� de werkgever vraagt, vooraleer deze personen te werk te stellen, het advies van het comit� en van de bevoegde preventieadviseur.]1
----------
(1)<KB 2019-05-22/18, art. 4, 009; Inwerkingtreding : 30-06-2019>
```

### wellbeing-at-work-code-2017 p-016aa41f3613553dd0a09e31 (cited by lk-f5160b47-311e-44eb-8a47-5bdfef88eb8a)

```text
Art. X.3-11/1. [1 � 1. De bediening van gemotoriseerde toestellen die dienen voor het verplaatsen, heffen, stapelen, stockeren of destockeren van lasten of voor het laden en lossen van vrachtwagens, in de ondernemingen of opslagplaatsen, alsook op de plaatsen die periodiek of tijdelijk worden gebruikt voor de organisatie van evenementen, is verboden voor de personen bedoeld in artikel X.3-2, 1�, e).
� 2. In afwijking van de bepaling van paragraaf 1, mogen de personen bedoeld in artikel X.3-2, 1�, e) die tenminste 18 jaar oud zijn, een platformtruck of een transpallet bedienen, onder de volgende voorwaarden :
1� de snelheid van het rijden in onbelaste toestand met deze toestellen en op vlak terrein is beperkt tot 6 km per uur voor toestellen met meelopende bestuurder en tot 16 km per uur voor de toestellen met meerijdende bestuurder;
2� de bedieningsorganen van de toestellen zijn van een type dat een permanente actie van de bestuurder vereist en keren, wanneer ze aan zichzelf overgelaten worden, automatisch in de neutrale stand terug en stellen de rem in werking;
3� de werkgever neemt de nodige maatregelen om er zich van te verzekeren dat de personen die belast worden met de bediening van deze toestellen voldoende zin voor verantwoordelijkheid hebben en een adequate opleiding hebben gekregen voor het veilig besturen ervan;
4� de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-10, � 1, 3� en 4�;
5� de werkgever vraagt, vooraleer deze personen te werk te stellen, het advies van het comit� en van de bevoegde preventieadviseur.
� 3. In afwijking van de bepaling van paragraaf 1, mogen de personen bedoeld in artikel X.3-2, 1�, e) die tenminste 16 jaar oud zijn, een transpallet bedienen, onder de volgende voorwaarden :
1� het gaat om een toestel met meelopende bestuurder, waarvan de snelheid beperkt is tot 6 km per uur;
2� de bedieningsorganen van het toestel zijn van een type dat een permanente actie van de bestuurder vereist en keren, wanneer ze aan zichzelf overgelaten worden, automatisch in de neutrale stand terug en stellen de rem in werking;
3� de werkgever neemt de nodige maatregelen om er zich van te verzekeren dat de personen die belast worden met de bediening van dit toestel voldoende zin voor verantwoordelijkheid hebben en een adequate opleiding hebben gekregen voor het veilig besturen ervan;
4� de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-10, � 1, 3� en 4�;
5� de werkgever vraagt, vooraleer deze personen te werk te stellen, het advies van het comit� en van de bevoegde preventieadviseur.
� 4. Voor de toepassing van dit artikel wordt verstaan onder :
1� platformtruck: een transportwerktuig waarbij de last op een vast platform of op een andere niet-hefbare inrichting wordt vervoerd;
2� transpallet : een pallettruck, d.w.z. een toestel dat de last op een hoogte heft die juist voldoende is om deze last vrij te kunnen vervoeren en die uitgerust is met een gesteunde vork voor het vervoer van palletten.]1
----------
(1)<Ingevoegd bij KB 2019-05-22/18, art. 5, 009; Inwerkingtreding : 30-06-2019>
HOOFDSTUK V. - Gezondheidstoezicht
```

### wellbeing-at-work-code-2017 p-3f497cb7b25809e29fedae82 (context by lk-f5160b47-311e-44eb-8a47-5bdfef88eb8a)

```text
Art. X.3-12. � 1. De werkgever zorgt voor passend gezondheidstoezicht op de jongeren op het werk, overeenkomstig de bepalingen van boek I, titel 4 en staat in voor de kosten ervan.
� 2. Bovendien onderwerpt de werkgever voor het begin van de tewerkstelling de volgende jongeren steeds aan een voorafgaande gezondheidsbeoordeling bedoeld in artikel I.4-27 :
1� de jongeren op het werk die op het ogenblik van het begin van hun tewerkstelling de leeftijd van 18 jaar nog niet bereikt hebben;
2� de jongeren op het werk die nachtarbeid verrichten;
3� de jongeren op het werk die in toepassing van hoofdstuk IV, blootgesteld worden aan de agentia en proc�d�s of tewerkgesteld worden aan de werkzaamheden of op de plaatsen waar er een specifiek risico bestaat voor hun gezondheid en waarvan de niet-limitatieve lijst is opgenomen in bijlage X.3-1.
De in het eerste lid bedoelde jongeren worden onderworpen aan een periodieke gezondheidsboordeling overeenkomstig de bepalingen van boek I, titel 4, hoofdstuk IV, afdeling 2.
� 3. De bepalingen van dit artikel treden, wat de toepassing ervan op de leerlingen en studenten bedoeld in artikel X.3-2, 1�, d) betreft, in werking op de datum bepaald door de Koning.
TITEL 4. - STAGIAIRS
HOOFDSTUK I. - Toepassingsgebied en definities
```

### working-time-definitions-royal-decree-2001 p-9140e9aa2f60ee217c371b38 (context by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 52. Onder " tijdelijke werkloosheid ingevolge medische overmacht " wordt verstaan :
1° de afwezigheid van het werk wegens schorsing van de uitvoering van de arbeidsovereenkomst in geval de werknemer in toepassing van de wetgeving betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen als arbeidsgeschikt werd verklaard doch deze beslissing betwist voor de bevoegde rechtsmacht;
2° de afwezigheid van het werk ingevolge het advies van een arbeidsgeneesheer of een door het werkloosheidsbureau erkende geneesheer volgens hetwelk de werknemer tijdelijk arbeidsongeschikt is voor de overeengekomen functie.
```

### working-time-definitions-royal-decree-2001 p-45625552f7df22d516941265 (cited by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 53. Onder " tijdelijke werkloosheid ingevolge technische stoornis " wordt verstaan de afwezigheid op het werk wegens schorsing van de uitvoering van de arbeidsovereenkomst krachtens artikel 49 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten met uitzondering van de periode waarbinnen de werkman het recht op normaal loon behoudt.
```

### working-time-definitions-royal-decree-2001 p-6f3af85f22f83b110646401b (context by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 54. Onder " tijdelijke werkloosheid ingevolge slecht weer " wordt verstaan de afwezigheid op het werk wegens schorsing van de uitvoering van de arbeidsovereenkomst ingevolge ongunstige weersomstandigheden die de uitvoering van het werk volledig onmogelijk maken met toepassing van artikel 50 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### working-time-definitions-royal-decree-2001 p-f9f8e881c92a8b86d322a4b0 (context by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 35. Onder " kort verzuim " wordt verstaan de afwezigheid op het werk ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst met behoud van het normaal loon door of krachtens de bepalingen van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van de werklieden, de dienstboden, de bedienden en de werknemers aangeworven voor de dienst op binnenschepen, ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten.
```

### working-time-definitions-royal-decree-2001 p-ef00b64a8c9a60772b1f4775 (cited by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 36. Onder " technische stoornis in de onderneming " wordt verstaan de afwezigheid op het werk ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst met behoud van het normaal loon in toepassing van artikel 49 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### working-time-definitions-royal-decree-2001 p-7eb2119fa33bdadfc8a5719e (context by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 37. Onder " dwingende redenen met behoud van loon " wordt verstaan de afwezigheid op het werk met behoud van het normaal loon ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst in toepassing van artikel 30bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### working-time-definitions-royal-decree-2001 p-44ecc03c887f0a7defe74706 (context by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Artikel 69
Dit artikel bepaalt dat de in dit besluit gedefinieerde arbeidstijdgegevens van rechtswege vervangen worden in de regelingen opgenomen in artikel 1.
De Raad van State wijst op de rechtsonzekerheid die deze bepaling kan meebrengen aangezien het niet altijd even duidelijk zal zijn welk begrip in de plaats komt van een ander.
De begrippen opgenomen in onderstaand besluit worden geacht een multifunctioneel karakter te hebben en zijn zodanig gedefinieerd dat ze inhoudelijk een minimum lading dekken.
Het is dus in principe uitgesloten dat een begrip dat gedefinieerd wordt in onderstaand koninklijk besluit, in een sectoriële regeling in meer beperkte of ruime betekenis gehanteerd wordt, tenzij in de basisreglementering een afwijking of een mogelijkheid tot afwijken van het begrippenapparaat opgenomen wordt.
De Koning kan afwijkingen bepalen op de in dit besluit genomen definities.
Afwijkingen zijn slechts toegelaten na een met redenen omkleed advies van de Nationale Arbeidsraad en van het Algemeen Coördinatiecomité bij de Kruispuntbank, het orgaan waarin in onderling overleg tussen vertegenwoordigers van instellingen van sociale zekerheid de organisatie en de uitbouw van het netwerk wordt voorbereid en een oplossing gezocht wordt voor alle ermee verwante problemen.
De Raad van State merkt op dat de Koning in geen geval bevoegd is om af te wijken van het begrippenkader o.b.v. de respectievelijke sectoriële wettelijke machtigingen.
```

### employment-contracts-act-1978 p-93573d772f2e6fac88e0339b (context by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 48.
<Opgeheven bij W 2013-12-26/08, art. 28, 080; Inwerkingtreding : 01-01-2014>
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978 p-8be670a9a4bfd16086a6af7f (cited by lk-ffd44207-075e-4225-85eb-2c519d82b381)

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

### employment-contracts-act-1978 p-14098c14dd502a9c0e98ccc2 (context by lk-ffd44207-075e-4225-85eb-2c519d82b381)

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

### accident-declaration-royal-decree-2003 p-75248c1f962d00ee900c1108 (context by lk-76f0d7ef-7dd1-4e78-b995-4162e662d93b)

```text
Art. 5.Van zodra hij erover beschikt maakt de werkgever aan de verzekeringsonderneming onmiddellijk een medisch attest over met een beschrijving van de vastgestelde letsels en van de gevolgen van het ongeval. Het [1 beheerscomité voor de arbeidsongevallen]1 stelt dit model van attest vast.
----------
(1)<KB 2017-11-23/22, art. 189, 007; Inwerkingtreding : 01-01-2017>
```

### accident-declaration-royal-decree-2003 p-0bf58d79d257f0a87d521748 (cited by lk-76f0d7ef-7dd1-4e78-b995-4162e662d93b)

```text
Art. 6.(In de gevallen waar het basisloon niet kan berekend worden op basis van de aangifte bedoeld in artikel 21 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, maakt de werkgever een omstandige opgave van de bruto bezoldigingen verdiend tijdens het jaar dat het ongeval voorafgaat, over aan de verzekeringsonderneming en dit binnen 10 werkdagen :
a) na de ontvangst van het verzoek van de verzekeringsonderneming of van de getroffenen gericht aan de werkgever;
b) na de ontvangst van het verzoek van de in artikel 87 van de wet bedoelde ambtenaren.) <KB 2004-06-22/31, art. 22, 003; Inwerkingtreding : 01-10-2004>
Het [1 beheerscomité voor de arbeidsongevallen]1 stelt het model van dit formulier vast. Deze opgave mag vervangen worden door een kopie van de individuele rekening.
----------
(1)<KB 2017-11-23/22, art. 189, 007; Inwerkingtreding : 01-01-2017>
```

### accident-declaration-royal-decree-2003 p-2ce63a16611b3a1427f7b643 (context by lk-76f0d7ef-7dd1-4e78-b995-4162e662d93b)

```text
Art. 7. Het koninklijk besluit van 28 december 1971 tot vaststelling van het model en de termijn van aangifte van een arbeidsongeval wordt opgeheven.
```

### accidents-at-work-act-1971 p-73b058cbe9f191d69c3845b8 (context by lk-96341ae9-bc33-407f-9f6e-d04b1cca2ac0)

```text
Art. 7.Voor de toepassing van deze wet wordt als arbeidsongeval aangezien elk ongeval dat een werknemer tijdens en door het feit van de uitvoering van de arbeidsovereenkomst overkomt en dat een letsel veroorzaakt.
Het ongeval overkomen tijdens de uitvoering van de overeenkomst wordt, behoudens tegenbewijs, geacht als overkomen door het feit van de uitvoering van die overeenkomst.
[Het ongeval veroorzaakt door terrorisme, zoals bepaald in de wet van [5 ... betreffende de schadeloosstelling van slachtoffers van een daad van terrorisme en betreffende de verzekering tegen schade veroorzaakt door terrorisme]5, en overkomen tijdens de uitvoering van de arbeidsovereenkomst, wordt geacht te zijn overkomen door het feit van de uitvoering van die arbeidsovereenkomst.] <W 2007-04-01/51, art. 21, 056; Inwerkingtreding : onbepaald en uiterlijk op 01-05-2008>
[2 Wordt eveneens als arbeidsongeval aangezien, het ongeval dat een werknemer buiten de uitoefening van zijn overeenkomst is overkomen maar dat veroorzaakt is door een derde wegens de uitvoering van de overeenkomst.]2
[1 [3 Het ongeval overkomen aan de telewerker wordt, behoudens tegenbewijs, geacht overkomen te zijn tijdens de uitvoering van de arbeidsovereenkomst :
1° wanneer het ongeval gebeurt op de plaats of de plaatsen die schriftelijk zijn vermeld als de plaats om zijn werk te verrichten, in een telewerkovereenkomst of in enig ander document dat het telewerk generiek of punctueel, collectief of individueel, toelaat.
Als de plaats(en) niet werd(en) vermeld, zal het vermoeden van toepassing zijn op [4 de verblijfplaats]4 of de plaats(en) waar het telewerk gewoonlijk wordt uitgevoerd;
en
2° wanneer het ongeval gebeurt tijdens de periode van de dag die is vermeld in een document zoals bedoeld in 1° als periode waarin arbeid kan verricht worden. Bij ontstentenis van dergelijke vermelding in de schriftelijke overeenkomst zal het vermoeden van toepassing zijn tijdens de werkuren die de telewerker zou moeten presteren indien hij in de lokalen van de werkgever zou zijn tewerkgesteld.]3]1
----------
(1)<W 2009-05-06/03, art. 58, 065; Inwerkingtreding : 29-05-2009>
(2)<W 2013-12-21/57, art. 6, 077; Inwerkingtreding : 06-02-2014>
(3)<W 2018-12-21/49, art. 26, 095; Inwerkingtreding : 27-01-2019>
(4)<W 2022-02-28/04, art. 6, 100; Inwerkingtreding : 19-03-2022>
(5)<W 2024-05-03/25, art. 41, 106; Inwerkingtreding : 15-06-2024>
```

### accidents-at-work-act-1971 p-7c1fbed08a351178779ef9ac (cited by lk-96341ae9-bc33-407f-9f6e-d04b1cca2ac0)

```text
Art. 8.§ 1. Wordt eveneens als arbeidsongeval aangezien het ongeval dat zich voordoet op de weg naar en van het werk.
Onder de weg naar en van het werk wordt verstaan het normale trajekt dat de werknemer moet afleggen om zich van zijn verblijfplaats te begeven naar de plaats waar hij werkt, en omgekeerd. (Het traject blijft normaal indien de werknemer de nodige en redelijkerwijze te verantwoorden omwegen maakt :
1° langs de verschillende verblijfs- en arbeidsplaatsen of op- en afstapplaatsen om zich, in het kader van gemeenschappelijk woon-werkverkeer, samen met een of meer andere personen met een of meer andere personen met een voertuig te verplaatsen;
2° met het oog op het wegbrengen of ophalen van de kinderen naar of van de kinderopvangplaats of de school.) <W 1991-07-12/33, art. 1, 019; Inwerkingtreding : 06-10-1991>
De werknemer wordt geacht zich eveneens op de plaats waar hij werkt te bevinden, wanneer hij onder meer:
1° aldaar, zelfs buiten de arbeidsuren, met de uitdrukkelijke of stilzwijgende toelating van de werkgever een opdracht als vakbondsafgevaardigde of vertegenwoordiger van de werknemers vervult;
2° een vergadering van de ondernemingsraad of het veiligheidscomité bijwoont;
3° met de uitdrukkelijke of stilzwijgende toelating van de werkgever vormingslessen bijwoont welke tijdens de normale arbeidsuren plaatshebben.
Het trajekt van of naar de verblijfplaats begint zodra de werknemer de dorpel van zijn hoofd- of tweede verblijf verlaat en eindigt zodra deze weer overschreden wordt.
(4° [1 zich aanmeldt bij de [3 preventieadviseur-arbeidsarts]3
a) voor een spontane raadpleging in toepassing van de wetgeving op het gezondheidstoezicht van de werknemers;
b) voor een bezoek vóór de werkhervatting in het kader van het gezondheidstoezicht op de werknemers; dat bezoek kan plaatshebben vóór de werkelijke werkhervatting gedurende de periode van arbeidsongeschiktheid.]1 ) <W 2006-07-13/68, art. 45, 052; Inwerkingtreding : 22-06-2007>
§ 2. Met weg naar en van het werk wordt (onder meer) gelijkgesteld het trajekt afgelegd: <W 1981-07-22/01, art. 1, 1°, 003>
1° van de plaats waar hij werkt [2 of van de woonplaats van de telewerker indien het telewerk op de woonplaats wordt uitgevoerd]2 naar de plaats waar hij zijn eetmaal neemt of het zich aanschaft, en omgekeerd;
2° van de plaats waar hij werkt naar de plaats waar hij leergangen volgt met het oog op zijn beroepsopleiding en van die plaats naar zijn verblijfplaats;
3° van de plaats waar hij werkt in uitvoering van een arbeidsovereenkomst met een werkgever, naar de plaats waar hij zal werken in uitvoering van een arbeidsovereenkomst met een andere werkgever;
4° van de plaats waar hij werkt naar de plaats waar hij zijn loon of het daarmee overeenstemmende bedrag in speciën geheel of gedeeltelijk int, en omgekeerd;
5° om tijdens de opzeggingstermijn, binnen de grenzen vastgesteld door de wetgeving op de arbeidsovereenkomsten en met toestemming van de werkgever een nieuwe betrekking te zoeken;
6° om zich, zelfs buiten de werkuren, van zijn verblijfplaats of van de plaats waar hij aan het werk is naar zijn vroegere werkgever te begeven met het oog op het afgeven of het afhalen van bescheiden opgelegd door de sociale wetgeving, klederen of werkgerief, en omgekeerd;
7° van de aanwervingsplaats naar de plaats waar het werk dient te worden uitgevoerd door de werknemer in dienst van ondernemingen voor het laden, lossen en behandelen van waren in de havens, in de opslagplaatsen en de stations en van de werkgevers die zich bezighouden met scheepsherstelling, als vooraf geen arbeidsovereenkomst is gesloten;
```

### accidents-at-work-act-1971 p-a828203a57dc251368efad8a (cited by lk-96341ae9-bc33-407f-9f6e-d04b1cca2ac0)

```text
8° door de zeelieden met het oog op hun aanmonstering van het aanwervingsbureau voor zeelieden naar het waterschoutsambt;
9° van de plaats waar de huisarbeider grondstoffen of gedeeltelijk afgewerkte produkten bewerkt die een werkgever hem heeft toevertrouwd naar de plaats waar hij die grondstoffen of produkten afhaalt of aflevert, en omgekeerd.
10° (van de plaats waar de werknemer wegens het uitvoeren van een opdracht is of moet verblijven , naar de plaats waar hij zijn ontspanning neemt en omgekeerd , mits de werkgever het niet uitdrukkelijk verbood.) <W 1981-07-22/01, art. 1, 2°, 003>
(11°) door de werknemer die, in zijn hoedanigheid van vakbondsafgevaardigde of vertegenwoordiger van de werknemers, syndicale vormingslessen volgt, van zijn verblijfplaats of van zijn arbeidsplaats naar het vormingscentrum waar hij de lessen volgt, en omgekeerd.) <W 1989-12-22/31, art. 36, 015; Inwerkingtreding : 09-01-1990>
[2 12° van de woonplaats van de telewerker naar de school of opvangplaats van zijn kinderen en omgekeerd, indien het telewerk op de woonplaats wordt uitgevoerd.]2
----------
(1)<W 2014-04-25/77, art. 13, 078; Inwerkingtreding : 16-06-2014>
(2)<W 2018-12-21/49, art. 27, 095; Inwerkingtreding : 27-01-2019>
(3)<KB 2021-11-07/05, art. 6, 098; Inwerkingtreding : 12-12-2021>
```

### accidents-at-work-act-1971 p-5913f94b2ed9c87a0e671b3f (context by lk-96341ae9-bc33-407f-9f6e-d04b1cca2ac0)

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
Dossiernummer : 1971041001
Naar boven
Naar boven
```

### accidents-at-work-act-1971 p-54a1afb2af3d02befd526561 (cited by lk-96341ae9-bc33-407f-9f6e-d04b1cca2ac0)

```text
Titel
1971041001
10 APRIL 1971. - Arbeidsongevallenwet. (NOTA : art. 22bis, 22ter, 23, 25, 32bis, 73, 77bis gewijzigd met ingang op een onbepaalde datum bij W 2006-07-13/68, art. 72 tot 79, 052; Inwerkingtreding : onbepaald ) (NOTA : Raadpleging van vroegere versies vanaf 08-07-1981 en tekstbijwerking tot 05-06-2024)
Publicatie: 24 april 1971
Nummer: 1971041001
bladzijde: 5201
Dossiernummer: 1971-04-10/01
Inwerkingtreding : 1 januari 1972
105 gearchiveerde versies
264 uitvoeringbesluiten
```

### accidents-at-work-act-1971 p-2e3f355c676558b3b214c873 (context by lk-96341ae9-bc33-407f-9f6e-d04b1cca2ac0)

```text
Inhoudstafel
HOOFDSTUK I. _ Inleidende bepalingen.
Eerste Afdeling. _ Toepassingsgebied.
```

### accidents-at-work-act-1971 p-580946cf9499e940a5342ec2 (context by lk-96341ae9-bc33-407f-9f6e-d04b1cca2ac0)

```text
Art. 9. Wanneer de getroffene of zijn rechthebbenden benevens het bestaan van het letsel, een plotselinge gebeurtenis aanwijzen, wordt het letsel, behoudens tegenbewijs, vermoed door een ongeval te zijn veroorzaakt.
HOOFDSTUK II. _ Schadeloosstelling.
Afdeling I. _ Dodelijk arbeidsongeval.
```

### annual-holidays-royal-decree-1967 p-6cd4e6139391e95c7e14a58e (context by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 2. Onverminderd bijzondere bepalingen die ten aanzien van afzonderlijke bedrijfstakken kunnen genomen worden, wordt de vakantie toegekend en het er bijhorend vakantiegeld uitgekeerd volgens de modaliteiten zoals vastgesteld in dit besluit.
```

### annual-holidays-royal-decree-1967 p-13448e5963882ccc56dcd0a6 (cited by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 3.De duur van de (wettelijke vakantie) wordt vastgesteld naar rata van het aantal effectief gewerkte dagen, vervat in het vakantiedienstjaar en de in dit dienstjaar met (dagen normale werkelijke arbeid) gelijkgestelde dagen van arbeidsonderbreking. <KB 2001-06-10/60, art. 10, 034; Inwerkingtreding : 01-01-2003>
Onder vakantiedienstjaar wordt verstaan het kalenderjaar dat het jaar voorafgaat waarin de vakantie dient te worden toegekend. [1 Wat de toepassing betreft van de artikelen betreffende de overdracht van vakantie, laat de overdracht van vakantie de definities van de begrippen "vakantiedienstjaar" en "vakantiejaar" onverlet.]1
----------
(1)<KB 2023-02-08/08, art. 1, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-cf326c25c4ce9f8c0c8da0e1 (context by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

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

### annual-holidays-royal-decree-1967 p-23da641cab9149f5d3e9fb50 (context by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
van 39 tot 47 3
van 20 tot 38 2
van 10 tot 19 1
van 0 tot 9 0
]1
Het totaal aantal normale werkelijke arbeidsdagen en gelijkgestelde dagen, bedoeld in artikel 36, wordt bepaald door de som van de dagen in elke tewerkstellingssituatie tijdens het vakantiedienstjaar, en omgezet in het standaardarbeidsstelsel van vijf dagen per week, vermenigvuldigd met de tewerkstellingsbreuk van de werknemer, volgens volgende formule :
A x 5/R x Q/S
*A : totaal aantal dagen omschreven in artikel 36 voor de in overweging genomen tewerkstellingssituatie;
*R : gemiddeld aantal dagen per week waarin de werknemer geacht wordt te werken op basis van zijn contract;
*Q : gemiddeld aantal uren per week waarin de werknemer geacht wordt te werken op basis van zijn contract;
*S : gemiddeld aantal uren per week waarin de voltijdse maatman van de werknemer geacht wordt te werken.
De resultaten van de verschillende tewerkstellingssituaties van een vakantiedienstjaar, uitgedrukt in dagen met twee decimalen, worden opgeteld.
Indien een werknemer tijdens éénzelfde vakantiedienstjaar volgens verschillende arbeidsstelsels tewerkgesteld werd, dan wordt enkel het eindresultaat afgerond. In zo'n geval zal er geen rekening gehouden worden met kleinere decimalen dan vijftig. In geval van decimalen, hoger dan of gelijk aan vijftig, zullen ze op basis van de hogere eenheid afgerond worden.
§ 2. De wettelijke vakantie mag geen vier weken overstijgen [2 , behalve in de gevallen van de overdracht voorzien bij artikel 64, 1°/1.]2.
----------
(1)<KB 2012-06-19/03, art. 2, 048; Inwerkingtreding : onbepaald , dat in werking treedt vanaf het vakantiedienstjaar 2012 - vakantiejaar 2013, wat betreft de vakantie bedoeld in artikel 3 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers>
(2)<KB 2023-02-08/08, art. 2, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-a3947e53321173d3d4dc5a2c (cited by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 36. <KB 2003-03-12/42, art. 8, 034; Inwerkingtreding : 01-01-2003> Voor de berekening van de duur van de vakantie, worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen van arbeidsonderbreking die voor de berekening van het vakantiegeld in aanmerking komen krachtens de artikelen 16 tot 19, de andere dagen afwezigheid waarvoor een loon verschuldigd is dat in aanmerking genomen wordt voor de berekening van de bijdragen voor de wettelijke vakantie en de dagen wettelijke vakantie, vakantie krachtens een algemeen verbindend verklaarde collectieve arbeidsovereenkomst, de bijkomende vakantie (, de dagen inhaalrust in de sector bouwbedrijf en de dagen inhaalrust in het kader van arbeidsduurvermindering). <KB 2004-06-22/31, art. 5, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje>
Afdeling II- Aanvullende vakantie der jeugdige arbeiders.
```

### annual-holidays-royal-decree-1967 p-2dea5fa6fff1957683c97cf1 (context by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 37. (Opgeheven) <KB 2001-06-13/32, art. 10, 032; Inwerkingtreding : 01-01-2001>
HOOFDSTUK IV. - <Ingevoegd bij KB 1992-12-17/41, art. 3, 015; Inwerkingtreding : 01-04-1993> Inzameling van de informatiegegevens.
```

### holiday-royal-decree-2023-02-08 p-a3639e9ff974d419d9b63640 (context by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 8. In artikel 68 van hetzelfde besluit, laatst gewijzigd bij het koninklijk besluit van 20 december 2019, wordt de bepaling onder 2° vervangen als volgt :
"2° a) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 1° tot en met 4°, 10°, 15°, 18°, 19°, 22° en 24°, en 41, 1° tot en met 4°, 10°, 13°, 15°, 16°, 21° en 23°;
b) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 5° tot en met 9°, 12°, 16° en 23°, en 41, 5° tot en met 9°, 12°, 14° en 22°, tenzij deze oorzaak zich voordoet tijdens de vakantie;".
```

### holiday-royal-decree-2023-02-08 p-c7b4c5d1b66217eff4bef0f5 (cited by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 9. Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023.
```

### holiday-royal-decree-2023-02-08 p-543f759d35dca2aaa04ad1dd (context by lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf)

```text
Art. 10. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-7369491d43cda0a5e5d451d5 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
1.C Gebruik van ademhalingstoestellen, zoals bedoeld in artikel VI.3-63
De ademhalingstoestellen zijn ofwel van het onafhankelijke type, ofwel werken zij met luchttoevoer, ofwel bieden zij een evenwaardige bescherming door een combinatie van overdruk met totale filtering van de lucht.
De werkgever stelt voor de ademhalingstoestellen een sluitende procedure op die garanties biedt voor de individuele en volledige bescherming van elke werknemer, alsook een onderhoudsprocedure die volledige garanties biedt voor een correct functioneren ervan tussen de onderhoudsbeurten. Deze procedures worden schriftelijk vastgesteld en gemotiveerd. Ze worden voor advies aan het Comité voorgelegd.
1.D Te volgen werkwijze bij verwijdering
1° de stofemissie binnen de werkzone wordt zoveel mogelijk beperkt. Dit betekent inzonderheid dat het materiaal grondig wordt bevochtigd vóór het verwijderd wordt. Bij het bevochtigen wordt de hoeveelheid water zo gedoseerd dat geen water vanuit de werkzone naar buiten dringt en dat er geen plassen in de werkzone blijven staan. Indien om technische redenen of veiligheidsredenen het vochtig verwijderen niet uitvoerbaar is, wordt dit omstandig in het werkplan gemotiveerd;
2° er wordt gelijke tred gehouden met het losmaken van het materiaal en het verwijderen ervan door opzuigen of verpakken zodat verder geen verontreiniging binnen de werkzone wordt veroorzaakt;
3° het asbestafval wordt verpakt in stofdichte verpakkingen. Deze worden gesloten en door manuele druk voldoende ontlucht om het risico op scheuren te voorkomen. Dit afval wordt verwijderd langs een andere weg dan die welke door de werknemers wordt gebruikt om zich in en uit de hermetische zone te begeven, en met name via een materiaalsluis met watergordijn. De verpakkingen worden vervolgens van een tweede verpakking voorzien. Die dubbele verpakking wordt hermetisch gesloten, geëtiketteerd volgens de bijlage van het koninklijk besluit van 23 oktober 2001 en volledig stofvrij en zonder beschadiging buiten de materiaalsluis opgevangen.
Alle in de werkzone gebruikt materiaal dat niet gemakkelijk ontstoft kan worden, wordt als afval beschouwd.
2. Inhoud van het werfregister, zoals bedoeld in artikel VI.3-65
Het werfregister bevat de volgende rubrieken:
1. de identiteit van de persoon belast met de leiding van de werkzaamheden op de bouwplaats;
2. een afschrift van de formulieren voor de gezondheidsbeoordeling van alle werknemers die betrokken zijn bij de sloop of verwijdering van asbest of asbesthoudende materialen, uitgevoerd met de techniek van de hermetisch afgesloten zone;
3. de vaststellingen gemaakt tijdens de rooktest, bedoeld in punt 1.A, 6° van deze bijlage;
4. de bijzondere maatregelen die door de ambtenaar belast met het toezicht worden opgelegd of toegelaten, rekening houdend met de technische kenmerken van de bouwplaats of het uit te voeren werk en met de aard van het risico voor de werknemers;
5. de verslagen van de metingen, bedoeld in punt 1.A, 11°, derde streep en punt 1.B;
6. het verslag van de incidenten die zich tijdens de werkzaamheden hebben voorgedaan en die een besmetting van de inkomsluizen of aangrenzende zones of een blootstelling van de werknemers hebben veroorzaakt;
7. de overschrijdingen van één tiende van de grenswaarde en van de grenswaarde uitgedrukt als bovengrens van het betrouwbaarheidsinterval en de maatregelen die werden genomen;
8. de dagelijkse vermelding van de naam van de werknemers die op de bouwplaats aanwezig zijn, alsook van het beginuur en het einduur van hun dagtaken en van de aard van de uitgevoerde activiteit;
9. de naam van de bezoekers en hun functie;
10. eventuele opmerkingen van de met het toezicht belaste ambtenaren.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-315c51ec6cab8ff62f0daab3 (cited by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
3. De organisatie van de arbeidstijd, bedoeld in artikel VI.3-66
De organisatie van de arbeidstijd is het voorwerp van een risicoanalyse, die rekening houdt met de bijzondere arbeidsomstandigheden. Geen enkele werknemer mag langer dan twee uur ononderbroken in een hermetisch afgesloten zone werken.
Mits gunstig advies van de preventieadviseur-arbeidsarts mag onder welomschreven voorwaarden gedurende langere periodes worden gewerkt.
Pauzes worden ingelast om te vermijden dat er een belasting ontstaat ten gevolge van de zwaarte van het werk.
4. Contact met de plaatsen waar de werken worden uitgevoerd
Visueel contact met de plaatsen waar de werken worden uitgevoerd en auditief contact met een persoon buiten de hermetische zone is op elk ogenblik mogelijk.
Visueel contact wordt gewaarborgd door het installeren van kijkvensters in de hermetische afsluiting of van camera's op de plaatsen waar de werken worden uitgevoerd."
Gezien om gevoegd te worden bij ons besluit van 19 december 2025 tot wijziging van de codex over het welzijn op het werk met betrekking tot asbest.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
Art. N3. Bijlage 3.
BIJLAGE III BIJ HET KONINKLIJK BESLUIT VAN 19 DECEMBER 2025 TOT WIJZIGING VAN DE CODEX OVER HET WELZIJN OP HET WERK MET BETREKKING TOT ASBEST
"BIJLAGE VI.4-2
Technisch referentieel bedoeld in artikel VI.4-4, 3°
1. Algemene vereisten
Documenten, procedures of specifieke instructies moeten voor elk van de volgende bepalingen schriftelijk worden vastgelegd.
1.1. Normen
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-94209ac941dae1ea04ef90b7 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
1.1 De van toepassing zijnde normen. In een toegankelijke vorm. S
1.2. Informatie en opleiding voor werknemers die sloop- en verwijderingswerken uitvoeren
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
1.2.1 Opleidingsprogramma. De lijst van werknemers en functies die een specifieke bekwaamheid vereisen (asbestverwijderaar, werfleider, ...).
Een basisopleiding (32u voor de techniek van de couveusezak en de hermetische zone, 8u voor de techniek van de eenvoudige handelingen).
Een jaarlijkse bijscholing (8u).
Een theoretisch gedeelte.
Een praktisch gedeelte.
Een inhoud van de opleidingen die ten minste betrekking heeft op:
- de eigenschappen van asbest en de effecten van asbest op de gezondheid, met inbegrip van het synergetische effect van roken;
- de soorten producten of materialen die asbest kunnen bevatten en hun aanwending in installaties en gebouwen;
- de handelingen die zouden kunnen leiden tot blootstelling aan asbest en het belang van preventieve controles om zulke blootstelling tot een minimum te beperken;
- de vereisten en voorschriften inzake het gezondheidstoezicht;
- de veilige werkmethoden en meettechnieken;
- het dragen en gebruiken van PBM met inbegrip van de rol, de keuze, de beperkingen, het juiste gebruik en praktische kennis ervan, met bijzondere aandacht voor ademhalingstoestellen en de specifieke regels die voortvloeien uit het feit dat het gaat om sloop- en verwijderingswerkzaamheden;
- de noodprocedures, met inbegrip van eerste hulp op de bouwplaats en de specifieke regels die voortvloeien uit het feit dat het gaat om sloop- en verwijderingswerkzaamheden;
- de ontsmettingsprocedures en de specifieke regels die voortvloeien uit het feit dat het gaat om sloop- en verwijderingswerkzaamheden;
- de reglementering inzake sloop en verwijdering van asbest of asbesthoudende materialen;
- de technieken voor sloop en verwijdering van asbest of asbesthoudende materialen en de daaraan verbonden risico's voor de veiligheid en gezondheid;
- het gebruik van technologische apparatuur en machines om het vrijkomen en de verspreiding van asbestvezels tijdens de arbeidsprocessen te beperken;
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-b71187adbaffdb127bcf4121 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
2.3.7 Test op luchtdichtheid Werkwijzen en controles. S
2.3.8 Onderdruk en luchtverversing Eigenschappen, onderhoud en periodieke controle van de extractoren. S
Eigenschappen, onderhoud en periodieke controle van de meetapparatuur. S
Opstellen van een rekenblad met het aëraulische overzicht. S
Controle van de onderdruk en de filterefficiëntie, alsook correctieve maatregelen, vervanging van de filters, middelen om het behoud van de onderdruk doorlopend te garanderen. S
2.3.9 Procedure voor het betreden van de zone S
2.3.10 Procedure voor het verlaten van de zone S
2.3.11 Metingen Monsternemingsstrategie (werkwijzen, plaatsen, frequentie, ...), controles. S
2.3.12 Maatregelen bij overschrijding van één tiende van de grenswaarde Beschrijving van de correctieve maatregelen. S
2.3.13 Visuele inspectie Omstandigheden, controles, ... S
2.3.14 Vrijgavemetingen Omstandigheden, controles, ... S
2.3.15 Verwijdering van de luchtdichte afsluiting S
2.3.16 PBM Beschrijving van de PBM en onderhoudsprocedures. S
2.3.16.1 Ademhalingstoestellen Eigenschappen van de ademhalingstoestellen. S
Beoordelingsrapport van de ademhalingstoestellen, met het advies van de preventieadviseur-arbeidsarts. S
Gebruiksprocedure (waaronder fit tests en fit checks) met visum van de preventieadviseur-arbeidsarts S
Onderhoudsprocedure met advies van het Comité en met visum van de preventieadviseur-arbeidsarts, controles. S
Procedure voor periodieke controle met advies van het Comité en het visum van de preventieadviseur-arbeidsarts, controles. S
2.3.17 Werkmethode Beschrijving van de algemene werkmethode. S
2.3.18 Algemene procedure voor de ontsmetting en de verwijdering van de uitrusting Ontsmetting en verwijdering van het afval uit de zone. Ontsmetting van het materiaal en de uitrusting in zone.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-60b78326c55fad5a9e8590ab (cited by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Ontsmetting van het materiaal en de uitrusting bij onderhoud en herstelling in het bedrijf. S
2.3.19 Werfregister Beschrijving van de inhoud van het register, de bewaarmodaliteiten, de opvolging en de controle. S
2.3.20 Organisatie van de arbeidstijd Beschrijving van de maatregelen i.v.m. de organisatie van de arbeidstijd, met name in functie van de fysische belasting, schriftelijk advies van de preventieadviseur-arbeidsarts, controles. S
2.3.21 Afval Beschrijving van de werkwijzen voor de verpakking, de tijdelijke opslag en de verwijdering van het afval. S
2.3.22 Noodprocedures Beschrijving van de noodprocedures op de werf, o.a. afmetingen van de noodtoegangen, eerste hulp, beschermingsmiddelen voor hulpverleners, maatregelen om te verhinderen of te beperken dat hulpverleners en hun uitrusting besmet worden, enz... S
2.3.23 Toegangsprocedure voor bezoekers in de hermetisch afgesloten zone Beschrijving van de manier waarop de bezoekers geïnformeerd worden en waarop PBM ter beschikking worden gesteld. S
2.3.24 Controle op de afwezigheid van het asbestrisico bij het beëindigen van de activiteiten. Verantwoordelijkheden, werkwijzen en beschrijving van de te verrichten controles. S
2.3.25 Risicoanalyse (specifiek) Voor elke specifieke werksituatie (werf) wordt een rapport opgesteld volgens de in het document bedoeld in punt 1.4 beschreven methode. De analyse betreft alle fasen van de werf, inbegrepen de voorbereiding. C
2.3.26 Werkplan (specifiek) Het werkplan, dat telkens aan de specifieke omstandigheden van de werf in kwestie moet worden aangepast, omvat:
- de aard, opeenvolging, duur van de activiteiten;
- een schema van de lokalisatie van de ABM(3) en van de CBM;
- de collectieve bescherming (*) Afsluiting, Verwijdering of verpakking van het materiaal, Uitschakeling elektriciteitsnet, Inkomsluis, Materiaalsluis, Test luchtdichtheid, Onderdruk en verversing van de lucht, Procedure voor het betreden van de werkzone, Procedure voor het verlaten van de werkzone, Metingen, Te nemen maatregelen bij overschrijding van één tiende van de grenswaarde, Verwijdering;
- de voorafgaande schriftelijke verantwoording voor het eventueel niet naleven van de reglementaire vereisten, met name: - de afsluiting van de zone met een dubbele laag; - het uitschakelen van het elektriciteitsnet; - de luchtverversingssnelheid;
wegens gegronde technische of veiligheidsredenen die berusten op concrete, bewezen elementen, evenals de beschrijving van de preventiemaatregelen die dientengevolge genomen zullen worden.
- de PBM (*);
- de CBM (*);
- de werkmethode en de instructies voor de werknemers, aangepast aan de specifieke situatie van de werf en betrekking hebbende op alle fasen van de uitvoering van de werken;
- de specifieke noodmaatregelen voor de welbepaalde situatie;
- de procedure om bij het einde van de werkzaamheden aan te tonen dat er geen asbestrisico meer aanwezig is (*).
(*) Er kan worden gerefereerd naar procedures of overeenkomstige instructies indien de kopieën daarvan op de werf ter beschikking zijn.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-f75ff931aeaab6924f4fc05a (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Elke wijziging aan de procedures moet worden gemotiveerd en omschreven C
2.3.27 Werfregister (specifiek) Het werfregister bevat de volgende rubrieken:
de identiteit van de persoon belast met de leiding van de werkzaamheden op de bouwplaats;
- een afschrift van de formulieren voor de gezondheidsbeoordeling van alle werknemers die betrokken zijn bij de sloop of verwijdering van asbest of asbesthoudende materialen;
- de vaststellingen gemaakt tijdens de rooktest;
- de bijzondere maatregelen die door de ambtenaar belast met het toezicht worden opgelegd of toegelaten, rekening houdend met de technische kenmerken van de bouwplaats of het uit te voeren werk en met de aard van het risico voor de werknemers;
- de verslagen van de metingen;
- het verslag van de incidenten die zich tijdens de werkzaamheden hebben voorgedaan en die een besmetting van de inkomsluizen of aangrenzende zones of een blootstelling van de werknemers hebben veroorzaakt;
- de overschrijdingen van één tiende van de grenswaarde en van de grenswaarde uitgedrukt als bovengrens van het betrouwbaarheidsinterval en de maatregelen die werden genomen;
- de dagelijkse vermelding van de naam van de werknemers die op de bouwplaats aanwezig zijn, alsook van het beginuur en het einduur van hun dagtaken en van de aard van de uitgevoerde activiteit;
- de namen van de bezoekers en hun functie;
- eventuele opmerkingen van de met het toezicht belaste ambtenaren. C
(1) S: wil zeggen dat de documenten op de hoofdzetel van het bedrijf of bij zijn procuratiehouder of vertegenwoordiger in België beschikbaar moeten zijn.
(2) C: wil zeggen dat de documenten op de werf in kwestie beschikbaar moeten zijn en daarna bewaard worden op S(1) gedurende een periode van minimum 3 jaar.
(3) ABM: asbest bevattend materialen
(4) Methode van de couveuse-zak: methode om asbest en ABM(3) te verwijderen, beschreven in boek VI, titel 3, hoofdstuk X, afdeling 4.
(5) Methode van de hermetisch afgesloten zone: methode om asbest en ABM(3) te verwijderen, beschreven in boek VI, titel 3, hoofdstuk X, afdeling 5."
Gezien om gevoegd te worden bij ons besluit van 19 december 2025 tot wijziging van de codex over het welzijn op het werk met betrekking tot asbest.
FILIP
Van Koningswege :
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-0cc1987e56eea22086438cbd (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. 63. In de bijlage VI.3-4 van dezelfde codex, vervangen bij dit besluit, wordt de zin "Voor metingen uitgevoerd volgens de norm NBN T96-102 bedraagt de minimum monsternemingsduur vier uur en het minimaal aangezogen volume 0,48 kubieke meter." telkens opgeheven met ingang van 21 december 2027.
HOOFDSTUK VI. - Inwerkingtreding
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-045c78685d1a0fd3205db4b9 (cited by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. 64. Dit besluit treedt in werking op 22 december 2025.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-1c0597f8381199cfb901d061 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. 65. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Nota
(1) Verwijzingen naar het Belgisch Staatsblad:
Wet van 4 augustus 1996,
Belgisch Staatsblad van 18 september 1996;
Wet van 7 april 1999,
Belgisch Staatsblad van 20 april 1999;
Wet van 10 januari 2007,
Belgisch Staatsblad van 6 juni 2007;
Wet van 28 februari 2014,
Belgisch Staatsblad van 28 april 2014;
Wet van 20 december 2020,
Belgisch Staatsblad van 30 december 2020;
Codex over het welzijn op het werk,
Belgisch Staatsblad van 2 juni 2017;
Koninklijk besluit van 14 mei 2019,
Belgisch Staatsblad van 11 juni 2019.
BIJLAGEN.
Art. N1. Bijlage 1.
BIJLAGE I BIJ HET KONINKLIJK BESLUIT VAN 19 DECEMBER 2025 TOT WIJZIGING VAN DE CODEX OVER HET WELZIJN OP HET WERK MET BETREKKING TOT ASBEST
```

### wellbeing-at-work-code-2017 p-746fca20efb77037e88be0e6 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. VI.3-65. Tijdens de werkzaamheden houdt de werkgever die de werken uitvoert op de arbeidsplaats een werfregister bij. De inhoud is bepaald in bijlage VI.3-4, 2.
Dit werfregister wordt ter beschikking gehouden van het Comit� voor inzage.
```

### wellbeing-at-work-code-2017 p-d4673e9953f63912e2780462 (cited by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. VI.3-66. De werkgever organiseert de arbeidstijd volgens de bepalingen van bijlage VI.3-4, 3, na voorafgaand advies van het Comit�.
Afdeling 6. [1 - Specifieke opleiding voor werknemers belast met het slopen en verwijderen van asbest of asbesthoudende materialen]1
----------
(1)<KB 2025-12-19/29, art. 32, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-68cf8520ac43b9878181fc89 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. VI.3-67.[1 � 1. Alle werknemers die sloop- en verwijderingswerkzaamheden van asbest of asbesthoudende materialen uitvoeren, met inbegrip van werfleiders, volgen de basisopleiding bedoeld in deze afdeling vooraleer deze werkzaamheden aan te vatten.
Zij volgen eveneens een jaarlijkse bijscholing. Werknemers die de jaarlijkse bijscholing niet hebben gevolgd, mogen deze werkzaamheden niet langer uitvoeren tot zij opnieuw de basisopleiding gevolgd hebben.
� 2. Voor het verstrekken van de basisopleiding en de bijscholing doet de werkgever een beroep op een externe organisator die vermeld is op de "lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering" bedoeld in artikel VI.3-71.]1
----------
(1)<KB 2025-12-19/29, art. 32, 033; Inwerkingtreding : 22-12-2025>
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-660f71dbe15d7ccba0ab2768 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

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
Dossiernummer : 2025121929
Naar boven
Naar boven
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-8e061aaeb0b8b2b35102ca90 (cited by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Titel
2025009525
19 DECEMBER 2025. - Koninklijk besluit tot wijziging van de codex over het welzijn op het werk met betrekking tot asbest
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 30 december 2025
Nummer: 2025009525
bladzijde: 98810
Dossiernummer: 2025-12-19/29
Inwerkingtreding : 22 december 2025
Deze tekst wijzigt de volgende tekst:
2017A10461
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-7bd2a642b9440042f2fe8897 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Inhoudstafel
HOOFDSTUK I. - Inleidende bepaling
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-40150918f1635f8b4c68b2ca (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. 35. In punt B van bijlage VI.3-2 van dezelfde codex, worden de volgende wijzigingen aangebracht:
1° de bepaling onder 2° wordt vervangen als volgt:
"2° de techniek voor de uitvoering van de werken werd overeenkomstig hoofdstuk VI, geëvalueerd door luchtmetingen uitgevoerd door het laboratorium met toepassing van artikel VI.3-18;";
2° de bepaling onder 3° wordt vervangen als volgt:
"3° indien de grenswaarde wordt overschreden, wordt de werkmethode aangepast of een andere techniek toegepast;";
3° de bepaling onder 4° wordt vervangen als volgt:
"4° bij het uitvoeren van de werkzaamheden dragen de werknemers een motoraangedreven volgelaatsmasker met P3 filter of elk ander toestel met een gelijkwaardige of hogere doelmatigheid, tenzij uit de risicoanalyse blijkt dat een lagere doelmatigheid voldoende is; er worden douches voorzien tenzij uit de risicoanalyse blijkt dat die niet vereist zijn.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-246245d79da2a371dbd4dbc0 (cited by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. 36. In dezelfde codex wordt de bijlage VI.3-4 vervangen door de bijlage II gevoegd bij dit besluit.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-dded9c9ab39f889abf1e7af9 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. 37. In bijlage VI.3-5 van dezelfde codex, worden de volgende wijzigingen aangebracht:
1° het opschrift wordt vervangen als volgt:
"Werkwijze bij monsternemingen in het kader van de inventarisatie";
2° in het tweede lid van de Nederlandse tekst wordt het woord "Stanleymes" vervangen door het woord "breekmes";
3° in het vijfde lid wordt het woord "aanwijzingen" vervangen door de woorden "methodes en procedures".
HOOFDSTUK IV. - Wijzigingen in boek VI, titel 4 van de codex over het welzijn op het werk
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-18ded2ce21651ace0752c31a (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. VI.4-24.-. De onderneming wordt van de in artikel VI.4-23 bedoelde lijst geschrapt:
1° indien blijkt dat de onderneming niet meer voldoet aan de voorwaarden gesteld in artikel VI.4-21;
2° indien de onderneming de bepalingen van titel 3 en titel 4 van dit boek niet naleeft;
3° indien de onderneming gedurende een periode van twee jaar, te rekenen vanaf de opname in de lijst, geen sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen heeft gemeld aan de algemene directie TWW overeenkomstig artikel VI.3-27;
4° indien de algemene directie TWW heeft vastgesteld dat de onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen heeft uitgevoerd zonder de melding zoals bedoeld in artikel VI.3-27 te doen.
Alvorens de onderneming van de in artikel VI.4-23 bedoelde lijst wordt geschrapt, wordt zij in de gelegenheid gesteld toelichting te verschaffen."
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-d33f837697dd3ed0a0aece45 (cited by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. 57. In dezelfde codex wordt de bijlage VI.4-2 vervangen door de bijlage III bij dit besluit.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-ff160017e4fe7cdd94711b66 (context by lk-03ea1704-403a-4a01-a5a0-d98df80867da)

```text
Art. 58. In titel 4 van boek VI van dezelfde codex wordt een bijlage VI.4-3 ingevoegd die als bijlage IV is gevoegd bij dit besluit.
HOOFDSTUK V. - Opheffingsbepalingen
```

### collective-agreements-act-1968 p-70eb1d9c62e2200d41a2baf9 (cited by lk-cd667035-d177-4513-9c71-46c59c7edbbd, lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Art. 15. De overeenkomst wordt gesloten voor bepaalde tijd, voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
Behoudens andersluidend beding in de overeenkomst kan elke partij de overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding opzeggen. Gedeeltelijke opzegging is alleen mogelijk indien de overeenkomst zulks uitdrukkelijk bepaalt.
Opzegging geschiedt, op straffe van nietigheid, schriftelijk.
```

### collective-agreements-act-1968 p-7e3db4a46db79635f21cedba (cited by lk-cd667035-d177-4513-9c71-46c59c7edbbd, lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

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

### collective-agreements-act-1968 p-0515610c7e946541a576bd85 (context by lk-cd667035-d177-4513-9c71-46c59c7edbbd, lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Art. 17. Organisaties en werkgevers die de overeenkomst niet hebben aangegaan, kunnen steeds tot de overeenkomst toetreden met instemming van alle partijen die ze hebben aangegaan, tenzij de overeenkomst er anders over beschikt.
Toetreding geschiedt, op straffe van nietigheid, schriftelijk.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (cited by lk-cd667035-d177-4513-9c71-46c59c7edbbd, lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (context by lk-cd667035-d177-4513-9c71-46c59c7edbbd, lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-bfc5ba70d9236c2d317a7fe8 (context by lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Art. 14. De overeenkomst wordt ondertekend door de personen die ze namens hun organisatie of in eigen naam aangaan. Deze handtekeningen kunnen worden vervangen door :
1. de vermelding dat de voorzitter en de secretaris van het paritair orgaan de door de leden goedgekeurde notulen van de vergadering hebben ondertekend;
2. de handtekening van een lid van elke organisatie die vertegenwoordigd is in het paritair orgaan waarin de overeenkomst is gesloten;
3. de handtekening van degene die de partijen bij een arbeidsgeschil heeft verzoend en die bevestigt dat de partijen hun instemming met het protocol van verzoening hebben betuigd.
```

### collective-agreements-act-1968 p-eda07039b3a7c3ce65c89b6d (context by lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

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
Dossiernummer : 1968120501
Naar boven
Naar boven
```

### collective-agreements-act-1968 p-0ce0a2af631d6b3b043b734b (cited by lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Titel
1968120503
5 DECEMBER 1968. - Wet betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. (NOTA : Raadpleging van vroegere versies vanaf 20-10-1984 en tekstbijwerking tot 27-01-2023)
Publicatie: 15 januari 1969
Nummer: 1968120503
bladzijde: 267
Dossiernummer: 1968-12-05/01
Inwerkingtreding : 15 juli 1969
Erratum :Publicatie van 4 maart 1969, nummer 1968120509, ERRATUM
33 gearchiveerde versies
7896 uitvoeringbesluiten
```

### collective-agreements-act-1968 p-8506a55283c4d0b9a3f7fc13 (context by lk-e9e2edd6-2348-40be-80e8-20c20f4fed19)

```text
Inhoudstafel
HOOFDSTUK I. _ INLEIDENDE BEPALINGEN.
```

### dimona-royal-decree-2002 p-7744be163d22f8d3dce2fd99 (context by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc)

```text
Art. 12bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 51�, 009; Inwerkingtreding : 01-07-2011>
HOOFDSTUK V. - Slotbepalingen.
```

### dimona-royal-decree-2002 p-c9add839c3a5e69398edb453 (cited by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc)

```text
Art. 12ter. <Ingevoegd bij W 2002-12-24/31, art. 206; Inwerkingtreding : 01-01-2003> De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het toepassingsgebied wijzigen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de in de artikelen 4 tot en met 9 bedoelde gegevens wijzigen en bepalen dat bijkomende gegevens in de aangifte moeten worden opgenomen.
```

### dimona-royal-decree-2002 p-383c723c1867d3d705485d7c (context by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc)

```text
Art. 12quater. <Ingevoegd bij W 2002-12-24/31, art. 207; Inwerkingtreding : 01-01-2003> Het koninklijk besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
Het koninklijk besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
```

### dimona-royal-decree-2002 p-ceebf788a16547c797f1671e (context by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het koninklijk besluit dat U ter ondertekening wordt voorgelegd, beoogt de veralgemening van de Onmiddellijke Aangifte van Tewerkstelling zoals deze werd ingevoerd door middel van twee Koninklijke Besluiten :
1. het Koninklijk Besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, dat de onmiddellijke aangifte invoerde voor de bouwsector en de sector van het personenvervoer;
2. het Koninklijk Besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
Oorspronkelijk was de Dimona-aangifte slechts verplicht voor bepaalde werknemers binnen deze sectoren.
Het initi�le toepassingsgebied van de Dimona-aangifte werd inmiddels geleidelijk verder uitgebreid, zodat de aangifte nu bestaat voor alle werknemers in de bouwsector, de sector van het vervoer, en de uitzendsector, en voor de werknemers die in dienst zijn van werkgevers die op vrijwillige basis in het systeem ingestapt zijn.
De geleidelijke uitbreiding ging gepaard met een gerichte informatie- en sensibiliseringscampagne naar de werkgevers toe.
Voorliggend ontwerp vormt de volgende stap in deze geleidelijke uitbreiding : de veralgemening van de Dimona-aangifte tot alle werknemers en werkgevers.
In uitvoering van de nota van de Ministerraad van juli 1996 betreffende " de krachtlijnen m.b.t. de vereenvoudiging van de administratieve verplichtingen van de werkgevers en de werknemers " werden een aantal projecten op gang gebracht waaronder de invoering van een eenmalige, multifunctionele inzameling van loon- en arbeidstijdgegevens.
Ook de veralgemening van de Dimona-aangifte kadert in dit project, dat tot doel heeft tegen 1 januari 2003 de administratieve verplichtingen voor werkgevers op het vlak van de sociale zekerheid drastisch te vereenvoudigen via een doorgedreven informatisering van het beheer van de sociale zekerheid.
De veralgemeende Dimona-aangifte garandeert immers een juiste en snelle identificatie van werknemers en stelt op ondubbelzinnige en uniforme wijze de band vast tussen een werknemer en diens werkgever. Beide elementen zijn onontbeerlijk in een gemoderniseerd beheer van de sociale zekerheid.
Bovendien laat de veralgemening van de Dimona-aangifte toe dat een aantal verplichtingen op het vlak van sociale documenten worden vereenvoudigd.
Zo kunnen worden gerealiseerd :
- de afschaffing van het personeelsregister;
- de afschaffing van het individueel document;
- de vereenvoudiging van het speciaal personeelsregister;
- de afschaffing van de verplichting tot het toezenden van een kopie van de arbeidsovereenkomst voor studenten aan de Inspectie van de sociale wetten.
In welbepaalde sectoren is het om technische redenen nodig de invoering van de onmiddellijke aangifte uit te stellen. Dit is het geval voor de tijdelijke werknemers in de tuinbouwsector en de gelegenheidswerknemers in de horeca.
```

### dimona-royal-decree-2002 p-f125515e82f072faaa76d961 (cited by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc)

```text
Concrete oplossingen voor de betrokken sectoren zullen geen afbreuk doen aan het principe van de veralgemening van de onmiddellijke aangifte.
In het besluit wordt aan de Koning de mogelijkheid ingeschreven om het toepassingsgebied van de onmiddellijke aangifte te wijzigen.
Tenslotte laat de veralgemeende Dimona-aangifte, door het vaststellen van de relatie tussen een werknemer en een werkgever, toe dat er een interactief gegevensverkeer ontstaat tussen de werkgever en de instellingen van sociale zekerheid.
Nu reeds kan een werkgever die de aangifte verricht het resultaat van deze aangifte on-line consulteren via het internet. Andere interactieve toepassingen worden in het vooruitzicht gesteld.
Op die manier biedt de Dimona-aangifte aan de werkgevers ook een instrument van personeelsbeheer.
Onderzoek van de artikelen :
Artikelen 1, 2 en 3. Deze artikelen bepalen het toepassingsgebied van de verplichting tot Onmiddellijke Aangifte van Tewerkstelling.
De aangifte wordt in beginsel verplicht voor alle werkgevers en alle werknemers, dit zowel in de priv�-sector als in de publieke sector.
De gelijkstellingen, opgesomd in artikel 2, zijn ge�nt op het toepassingsgebied van de regelgeving die het opstellen, bijhouden en bewaren van sociale documenten verplicht stelt.
De uitzonderingen waarin artikel 3 voorziet betreffen personen die niet aan de toepassing van de sociale zekerheid der werknemers onderworpen zijn, of situaties waar de invoering van de onmiddellijke aangifte op geen enkele wijze de vooropgestelde doelstellingen zou dienen.
Meer bepaald worden uit het toepassingsgebied uitgesloten :
- de mijnwerkers;
- de zeelieden ter koopvaardij;
- werknemers die occasionele arbeid verrichten, zoals dit gedefinieerd wordt in het Koninklijk Besluit van 28 november 1969 dat het toepassingsgebied van de sociale zekerheid voor werknemers regelt;
- werknemers die arbeidsprestaties verrichten in het kader van een P.W.A.-arbeidsovereenkomst;
- werknemers die minder dan 25 dagen per jaar zijn tewerkgesteld in de socio-culturele sector;
- vrijwilligers, zoals gedefinieerd in het voornoemd Besluit van 1969;
- niet-inwonende dienstboden met beperkte prestaties;
- stagiairs, voor zover de prestaties die worden verricht zich bevinden binnen de grenzen van de stageovereenkomst.
Verder voorziet artikel 3 in een tijdelijke uitsluiting voor gelegenheidswerknemers in de tuinbouwsector en in de horeca, conform het advies van de Nationale Arbeidsraad. In deze sectoren is het immers om technische redenen niet haalbaar de aangifteverplichting in te voeren v��r 1 januari 2004.
```

### dimona-royal-decree-2002 p-85480e90dbf748cb10295dcc (context by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc)

```text
In de artikelen 4 tot en met 8 wordt bepaald wat wordt verstaan onder een aangifte van indiensttreding.
```

### dimona-royal-decree-2002 p-45118158c16774ab680d4ca8 (context by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc)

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
Dossiernummer : 2002110542
Naar boven
Naar boven
```

### dimona-royal-decree-2002 p-afcc666280f409bcce311959 (cited by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc)

```text
Titel
2002022901
5 NOVEMBER 2002. - Koninklijk besluit tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels (NOTA : Raadpleging van vroegere versies vanaf 20-11-2002 en tekstbijwerking tot 31-03-2022)
Bron: Sociale Zaken - Volksgezondheid en Leefmilieu - Tewerkstelling en Arbeid
Publicatie: 20 november 2002
Nummer: 2002022901
bladzijde: 51778
Dossiernummer: 2002-11-05/42
Inwerkingtreding : 1 januari 2003
Opheffing : 1 januari 2005 (ART. 3,�1,3$
22 gearchiveerde versies
13 uitvoeringbesluiten
```

### dimona-royal-decree-2002 p-059f4452a729911af3bc6887 (context by lk-db28f869-44f3-4ffa-ac97-b79c43071bfc)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### employment-contracts-act-1978 p-c9caaca4f9d198e00dbe85e2 (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 69.In afwijking van artikel 13 is het scheidsrechterlijk beding geldig voor de bediende waarvan het jaarloon hoger is dan ((32 200) EUR) en die met het dagelijks beheer van de onderneming is belast of in een afdeling of bedrijfseenheid van de onderneming beheersverantwoordelijkheid heeft die kan worden vergeleken met die voor de gehele onderneming. <KB 1984-12-14/33, art. 3, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 50 554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 51 842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 52 836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag 32.200 EUR worden bij indexering gebracht op 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 55 193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 61.071 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 64.508 EUR<VARIA 2012-10-23/04, art. M, 079; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978 p-41a4f362b8056ac07e725614 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 70.De bediende die is aangeworven voor onbepaalde tijd, voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, behoudt het recht op zijn loon gedurende de eerste dertig dagen van arbeidsongeschiktheid wegens ziekte of ongeval.
[1 In geval de arbeidsongeschiktheid ten gevolge van ziekte andere dan een beroepsziekte, of ten gevolge van een ongeval, ander dan een arbeidsongeval of een ongeval van of naar het werk aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden deze dagen van afwezigheid die op grond van artikel 2, 5�, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachtenartikel worden toegekend, vanaf de vierde dag aangerekend op de periode van dertig dagen bedoeld in het eerste lid, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5�, van het voormelde koninklijk besluit.]1 [3 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in de eerste zin.]3
[2 In afwijking van de voorgaande leden heeft de bediende die wordt tewerkgesteld in toepassing van artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]2
----------
(1)<W 2021-06-27/18, art. 7, 100; Inwerkingtreding : 25-07-2021>
(2)<W 2022-03-17/11, art. 6, 102; Inwerkingtreding : 01-01-2022>
(3)<W 2022-11-28/01, art. 2, 109; Inwerkingtreding : 01-03-2023>
```

### employment-contracts-act-1978 p-4d23906ceec946edee0900ec (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 71.De bediende die is aangeworven [1 ...]1 voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, heeft recht, in geval van arbeidsongeschiktheid wegens ziekte ander dan een beroepsziekte of wegens ongeval ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, op (...) zijn loon voor een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 3, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
De bepalingen van de [3 artikelen 52, � � 1, 6, en 7,]3 en 53 gelden voor dat loon.
----------
(1)<W 2013-12-26/08, art. 42, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2021-06-27/18, art. 8, 100; Inwerkingtreding : 25-07-2021>
(3)<W 2022-03-17/11, art. 7, 102; Inwerkingtreding : 01-01-2022>
```

### employment-contracts-act-1978 p-b1bb079d828144efa40a1912 (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 72. De bediende als bedoeld in artikel 71 heeft, in geval van arbeidsongeschiktheid wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk, recht op zijn (...) loon voor een periode van zeven dagen die aanvangt met de eerste dag van de arbeidsongeschiktheid. <W 1985-07-17/41, art. 12, 010>
De arbeidsdag die onderbroken wordt wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk en die aan de bediende wordt uitbetaald krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van die periode.
De bepalingen van artikel 54, � 2, eerste en tweede lid, gelden voor dat loon.
```

### employment-contracts-act-1978 p-b501366fff4b81727ff0aaee (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 73.� 1. In geval van arbeidsongeschiktheid wegens ziekte, ander dan een beroepsziekte, of wegens ongeval, ander dan arbeidsongeval of een ongeval op de weg naar of van het werk, is het in de artikelen 70 en 71 bedoelde loon niet opnieuw verschuldigd als een nieuwe arbeidsongeschiktheid zich voordoet in de eerste [1 acht weken]1 na het einde van een periode van arbeidsongeschiktheid waarvoor het in de artikelen 70 en 71 bedoelde loon wordt betaald.
Het in de artikelen 70 en 71 bedoelde loon is echter verschuldigd :
1� voor het nog te lopen gedeelte van de periode van dertig of (veertien) dagen, als de eerste periode van arbeidsongeschiktheid geen aanleiding gaf tot betaling van het in de artikelen 70 en 71 bedoelde loon tijdens de periode van dertig of (veertien) dagen; <KB465 1986-10-01/30, art. 4, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
2� als de bediende een geneeskundig getuigschrift overlegt waaruit blijkt dat de nieuwe arbeidsongeschiktheid aan een andere ziekte of een ander ongeval is te wijten.
� 2. In geval van arbeidsongeschiktheid wegens ziekte ander dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, is het in de artikelen 70 en 71 bedoelde loon niet verschuldigd aan de bediende :
a) die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;
b) wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.
----------
(1)<W 2025-12-19/20, art. 38, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978 p-b4588adc6f6c492c1cfe8cb1 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 73/1.[1 In afwijking van de voorgaande bepalingen van dit hoofdstuk is [3 tijdens de periode van uitvoering]3 van een aangepast of ander werk met toepassing van artikel 100, � 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte die geen beroepsziekte is, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.]1
----------
(1)<Ingevoegd bij W 2016-12-20/03, art. 5, 084; Inwerkingtreding : 09-01-2017>
(2)<W 2022-10-30/03, art. 5, 107; Inwerkingtreding : 28-11-2022>
(3)<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978 p-2f23e22860dc770fe9c88976 (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 74. In geval van arbeidsongeschiktheid wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte gelden de bepalingen van artikel 54, � 2, eerste en tweede lid, voor het loon waarop de bediende als bedoeld in artikel 70, recht heeft.
```

### employment-contracts-act-1978 p-6e84e365305c5a137ed37b5f (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn.
indien de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het loon voor drie maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding mag evenwel niet worden samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.
� 6. Voor de toepassing van dit artikel wordt onder langdurige pleegzorg verstaan : pleegzorg waarvan bij aanvang duidelijk is dat het kind voor minstens zes maanden in hetzelfde pleeggezin bij dezelfde pleegouder of dezelfde pleegouders zal verblijven.
De Koning kan voor de toepassing van dit artikel de begrippen onthaal en langdurige pleegzorg verder verduidelijken.]1
----------
(1)<Ingevoegd bij W 2018-09-06/12, art. 3, 092; Inwerkingtreding : 01-01-2019>
```

### employment-contracts-act-1978 p-2400fd446a6de41f5c360b48 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84; excerpt; retrieve the complete passage with source.passages)

```text
[... 1856 characters before]
rknemer niet weigeren een door de werkgever gemachtigd en betaald arts die voldoet aan de bepalingen van de wet van 13 juni 1999 betreffende de controlegeneeskunde, hierna controlearts genoemd, te ontvangen, noch zich door deze te laten onderzoeken. Behoudens wanneer diegene die het geneeskundig getuigschrift aan de werknemer heeft afgeleverd oordeelt dat zijn gezondheidstoestand hem niet toelaat zich naar een andere plaats te begeven, moet de werknemer zich desgevraagd bij de controlearts aanbieden. De reiskosten van de werknemer zijn ten laste van de werkgever.
[1 Een collectieve arbeidsovereenkomst gesloten hetzij in een paritair comit� of subcomit�, hetzij buiten een paritair orgaan, of het arbeidsreglement kan een dagdeel bepalen van maximum 4 aaneengesloten uren die zich tussen 7 uur en 20 uur bevinden, gedurende hetwelk de werknemer zich in zijn woonplaats of een aan de werkgever meegedeelde verblijfplaats ter beschikking houdt voor een bezoek van een controlearts.]1
De controlearts gaat na of de werknemer werkelijk arbeidsongeschikt is, verifieert de waarschijnlijke duur van de arbeidsongeschiktheid en, in voorkomend geval, de andere medische gegevens voorzover die noodzakelijk zijn voor de toepassing van de bepalingen van deze wet; alle andere vaststellingen blijven onder het beroepsgeheim.
De controlearts oefent zijn opdracht uit overeenkomstig de bepalingen van artikel 3 van de wet van 13 juni 1999 betreffende de controlegeneeskunde.
[1 � 3/1. De werknemer die :
- in strijd met paragraaf 2, eerste lid, behoudens overmacht, nalaat zijn werkgever onmiddellijk op de hoogte te brengen van zijn arbeidsongeschiktheid of;
- in strijd met paragraaf 2, derde lid, nalaat om het geneeskundig getuigschrift binnen de voorgeschreven termijn voor te leggen of;
- in strijd met paragraaf 3, behoudens wettige reden, zich aan de controle onttrekt,
kan het recht worden ontzegd op het in de artikelen 52, 70, 71 en 112 bedoelde loon voor de dagen van ongeschiktheid die de dag van deze verwittiging, voorlegging of controle voorafgaan.]1
� 4. De controlearts overhandigt zo spoedig mogelijk, eventueel na raadpleging van diegene die het in � 2 bedoelde geneeskundig getuigschrift heeft afgeleverd, zijn bevindingen schriftelijk aan de werknemer. Indien de werknemer op dat ogenblik kenbaar maakt dat hij niet akkoord gaat met de bevindingen van de controlearts, wordt dit door deze laatste vermeld op voornoemd geschrift. Vanaf de datum van het eerste controleonderzoek waartoe de werknemer werd uitgenodigd of de datum van het eerste huisbezoek van de controlearts, kan aan de werknemer het recht worden ontzegd op het in de artikelen 52, 70, 71, 112, 119.10 en 119.12 bedoelde loon, met uitzondering van de periode van arbeidsongeschiktheid waarover er geen betwisting is.
� 5. Onverminderd de bevoegdheid van de hoven en rechtbanken worden de geschillen van medische aard welke rijzen tussen de werknemer en de controlearts bij wijze van scheidsrechterlijke procedure beslecht. De beslissing die voortvloeit uit deze scheidsrechterlijke procedure is definitief en bindt de partijen.
Binnen twee werkdagen na de overhandiging van de in � 4 bedoelde bevindingen door de controlearts, kan de meest gerede partij met het oog op het beslechten van het medisch geschil een arts-scheidsrechter aanwijzen die voldoet aan de bepalingen van de wet van 13 juni 1999 betreffende de controlegeneeskunde en voorkomt op de lijst die in uitvoering van voornoemde wet werd vastgesteld, voorzover over de aanwijzing van de arts-scheidsrechter binnen voornoemde termijn geen akkoord kon worden bereikt. De werkgever kan de controlearts en de werknemer diegene die hem het geneeskundig getuigschrift overhandigd heeft, uitdrukkelijk machtiging geven om de arts-scheidsrechter aan te wijzen.
De arts-scheidsrechter voert het medisch onderzoek uit en beslist in het medisch geschil binnen drie werkdagen na zijn aanwijzing. Alle andere vaststellingen blijven onder het beroepsgeheim.
De kosten van deze procedure, alsmede de eventuele verplaatsingskosten van de werknemer, vallen ten laste van de verliezende partij. De Koning bepaalt de kosten van de procedure.
```

### employment-contracts-act-1978 p-9f8478b4d71842e23bc0c19b (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
De arts-scheidsrechter brengt diegene die het geneeskundig getuigschrift heeft afgeleverd en de controlearts op de hoogte van zijn beslissing. De werkgever en de werknemer worden schriftelijk bij een ter post aangetekende brief verwittigd.
� 6. Onverminderd het bepaalde in � 4, is het recht op het in de artikelen 52, 70, 71, 112, 119.10 en 119.12 bedoelde loon verschuldigd voor de periode dat de werknemer als arbeidsongeschikt werd erkend naar aanleiding van de beslechting van het geschil.
� 7. De Koning kan na advies van het bevoegd paritair orgaan een scheidsrechterlijke procedure instellen die afwijkt van het bepaalde in � 5.
� 8. Voor de werkgevers en hun werknemers die niet vallen onder de bepalingen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s, kan de Koning een procedure instellen die afwijkt van het bepaalde in � 2.
----------
(1)<W 2013-12-26/08, art. 61, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-30/03, art. 2, 107; Inwerkingtreding : 28-11-2022>
(3)<W 2025-12-19/20, art. 33, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978 p-b94c2313351d6a3e81d08133 (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 31/1. [1 � 1. De uitvoering van de arbeidsovereenkomst wordt niet geschorst wanneer de werknemer, die als arbeidsongeschikte werknemer is erkend overeenkomstig artikel 100, � 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, en die de toelating heeft gekregen om het werk te hervatten overeenkomstig deze bepalingen, tijdelijk met akkoord van de werkgever een aangepast of ander werk uitvoert.
� 2. De arbeidsrelatie die bestond v��r de uitvoering van het aangepast of ander werk wordt op weerlegbare wijze vermoed te zijn behouden, ondanks de uitvoering van het aangepast of ander werk of het sluiten of uitvoeren van de bijlage bedoeld in paragraaf 3.
Tijdens de uitvoering van het aangepast of ander werk behoudt de werknemer alle bij de werkgever verworven voordelen verbonden aan de arbeidsrelatie bedoeld in het eerste lid, behoudens andersluidende bepalingen overeengekomen tussen werkgever en werknemer met toepassing van paragraaf 3.
� 3. Voor de periode van het uitvoeren van het aangepast of ander werk kunnen de werknemer en de werkgever, als daar reden toe is, een bijlage bij de arbeidsovereenkomst afsluiten die de nadere regels bevat die ze hebben overeengekomen met betrekking tot bijvoorbeeld de volgende punten :
- het volume van het aangepast of ander werk;
- de uurroosters van het aangepast of ander werk;
- de aard van het aangepast of ander werk;
- het loon voor het aangepast of ander werk;
- de duur van de geldigheid van de bijlage.
De bijlage eindigt onmiddellijk wanneer de werknemer niet langer voldoet aan de voorwaarden bepaald bij artikel 100, � 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994. Van zodra de werknemer niet meer voldoet aan deze voorwaarden informeert hij zijn werkgever over deze toestand.]1
----------
(1)<Ingevoegd bij W 2016-12-20/03, art. 2, 084; Inwerkingtreding : 09-01-2017>
```

