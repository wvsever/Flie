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
  "seconds": 11.6,
  "detail": "run by the remote factory executor at e89ac8b43572e521f22434ac7658e7ec19df8146"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at e89ac8b43572e521f22434ac7658e7ec19df8146"
 }
]
```

## lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b

- inputSha256: `ad1db7ef81132c59feb9a82bb2943b11cb00bb47ea0afbc9fb4c0f0da0347b4e`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-69e9b2cb1999c7f1260ef6d6 (context), wellbeing-at-work-code-2017/p-46ea56786f99c24dd80e85a9 (cited), wellbeing-at-work-code-2017/p-cf5ef35f1200c6b1839999de (cited), wellbeing-at-work-code-2017/p-078125df03800fbb177ac49e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b","kind":"obligation","title":"Codex on well-being at work arts. VII.1-59 and VII.1-60: before vaccinating or testing, the vaccinating doctor asks whether the worker was recently vaccinated (asking for a medical statement of type and date) and checks contra-indications, and schedules vaccinations according to each vaccine's timetable so immunisation is valid","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46ea56786f99c24dd80e85a9","quote":"de betrokken werknemers vragen of zij onlangs geen inenting hebben ondergaan"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46ea56786f99c24dd80e85a9","quote":"zich ervan vergewissen of er geen contra-indicaties zijn."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cf5ef35f1200c6b1839999de","quote":"voeren de artsen-inenters de inentingen of hernieuwde inentingen uit volgens het voor elk vaccin passende tijdschema"}],"actor":{"text":"The vaccinating doctor.","evidenceIds":["e1"]},"action":{"text":"Ask about recent vaccinations, check contra-indications and follow each vaccine's timetable.","evidenceIds":["e1","e2","e3"]},"limitations":["Research package rq-48642e6b823a86991b5dd6da7ca7661a (wellbeing-at-work-code-2017). Assigned passages p-46ea56786f99c24dd80e85a9, p-cf5ef35f1200c6b1839999de.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Medical matter; no Flie feature.","Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c

- inputSha256: `e4352844851e2948a950d2270f5dd30b67925902f1bc3b52a9e5a10c1b1a0839`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-e7005e9e7291c5af686c8f12 (context), wellbeing-at-work-code-2017/p-5ebf4230e5610c2c0e0eaf06 (cited), wellbeing-at-work-code-2017/p-0ecf1865ee92b2d5d6d85987 (cited), wellbeing-at-work-code-2017/p-44781ddc99bef33ea9477538 (cited), wellbeing-at-work-code-2017/p-3f3e8ac18137d616e24b1270 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c","kind":"threshold","title":"Codex on well-being at work arts. VII.1-20 to VII.1-22: isolation units with patients or animals infected with group 3 or 4 agents use containment measures from annex VII.1-2 column A; laboratories and animal rooms work with a group 2, 3 or 4 agent only in zones of at least containment level 2, 3 or 4 respectively (the highest group for several agents), with at least level 2 where it is uncertain whether pathogens are present; industrial processes using group 2 to 4 agents apply the same principles with annex VII.1-3","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5ebf4230e5610c2c0e0eaf06","quote":"moeten passende beheersingsmaatregelen uit bijlage VII.1-2, kolom A, worden gekozen"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"voor een biologisch agens van groep 3, in werkzones met ten minste een beheersingsniveau 3;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"mogen slechts worden uitgevoerd in werkzones met ten minste een beheersingsniveau overeenstemmend met het biologisch agens van de hoogste groep;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"dient ten minste beheersingsniveau 2 in aanmerking te worden genomen."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-44781ddc99bef33ea9477538","quote":"gelden de beginselen inzake niveau van beheersing uiteengezet in artikel VII.1-21,"}],"actor":{"text":"Employers running isolation units, laboratories, animal rooms or industrial processes with biological agents.","evidenceIds":["e1","e2"]},"action":{"text":"Match the containment level to the agent group.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"At least level 2 where pathogens may be present but are not deliberately handled.","evidenceIds":["e4"]}],"quantities":[{"text":"Group 2, 3 or 4 agent: containment level at least 2, 3 or 4.","evidenceIds":["e2"]}],"limitations":["Research package rq-30aa1fb2b6778c3cda35e4dccadc0ea8 (wellbeing-at-work-code-2017). Assigned passages p-0ecf1865ee92b2d5d6d85987, p-44781ddc99bef33ea9477538, p-5ebf4230e5610c2c0e0eaf06.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Not a typical construction situation; recorded for completeness (for example construction work inside a hospital isolation unit or laboratory may need to respect the operator's containment). Annexes VII.1-2 and VII.1-3 were not read.","Art. VII.1-26 (assigned, no proposition) concerns sharp medical instruments in health care and is not relevant to construction.","Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd

- inputSha256: `6dbd1f4ac4e7356d2bc78c9304e66ea0ffe41316a5757b94c2abbcf82bd3aa24`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-d28563fbd22cdab8c909bdcd (context), economic-law-code-2013/p-4cd6bfec28816eb40214cf42 (cited), economic-law-code-2013/p-eecbf18074f3cb448e70b4e7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd","kind":"definition","title":"Mortgage credit agreements are concluded by handwritten or electronic signature: a qualified e-signature or seal, or another e-signature that ensures identity, consent and integrity, proven by the lender if disputed (Code of Economic Law art. VII.134 § 1)","actor":{"text":"Lenders and consumers concluding a mortgage credit agreement under Book VII, Title 4, Chapter 2.","evidenceIds":["e1"]},"action":{"text":"Conclude the agreement on a durable medium by handwritten signature or electronic signing of all contracting parties; electronic signing is either a qualified electronic signature or qualified electronic seal under Regulation (EU) No 910/2014, or another electronic signature that ensures the parties' identity, their consent to the content and the preservation of the agreement's integrity; each party with a distinct interest receives a copy.","evidenceIds":["e1","e2","e3","e5","e7"]},"conditions":[{"text":"The King may set criteria for the other electronic signature.","evidenceIds":["e6"]},{"text":"If disputed, the lender must prove that the non-qualified electronic signature actually performs those functions.","evidenceIds":["e4"]}],"limitations":["Research package rq-f3485cbd214c5a10d9553f85c990d02e (art. VII.134, p-4cd6bfec28816eb40214cf42). The article sits in the mortgage credit chapter; the consumer-credit counterpart (art. VII.78) was not read. Amendment footnotes for the signature wording were not traced; no royal decree with criteria was found.","This is a sector rule for credit agreements, not a general Belgian rule for contracts or work-order confirmations; it does not show what a construction customer's signature proves. Civil Code Book 8 and eIDAS govern that question (REG-50f8ba6a).","For Flie: it illustrates the functions Belgian law can require of a non-qualified e-signature (identity, consent to content, integrity) and that the relying party may bear the burden of proof; Flie's finger-drawn confirmation is not claimed to meet them.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026; it already shows amendments by the Act of 20 July 2026 with later commencement dates). The passage has no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"jurisdiction":"BE","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"De kredietovereenkomst wordt gesloten door de handmatige handtekening of de elektronische ondertekening, van alle contracterende partijen"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"of door een andere elektronische handtekening, die de identiteit van de partijen, hun instemming met de inhoud van de kredietovereenkomst en het behoud van de integriteit van deze overeenkomst verzekert."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"In geval van betwisting is het aan de kredietgever om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"Elke overeenkomstsluitende partij die een onderscheiden belang heeft, krijgt een exemplaar van de kredietovereenkomst."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"De Koning kan hiertoe criteria bepalen."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"en wordt opgesteld op een [3 duurzame gegevensdrager]3"}]}
```

## lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18

- inputSha256: `ca1ec4bfc358d0fb938268cb315a47668e0d499c1bb618a425b28d92443165d8`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987/p-0bd06f56040565c07efd725f (context), temporary-work-act-1987/p-e04a92885deedab6ceea2b3f (cited), temporary-work-act-1987/p-004a668fe9eaa50f9aba4cb3 (cited), temporary-work-act-1987/p-e5de4690e307dfe89bd5fd83 (context), labour-act-2026-05-18/p-ba1bc6233da001780d4fc2d0 (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (cited), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18","kind":"obligation","title":"Temporary Work Act art. 8: the temporary agency contract must be in writing (or qualifying e-signature) by the start; electronically signed contracts archived five years","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987","passageId":"p-e04a92885deedab6ceea2b3f","quote":"De arbeidsovereenkomst voor uitzendarbeid moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt."},{"id":"e2","sourceId":"temporary-work-act-1987","passageId":"p-e04a92885deedab6ceea2b3f","quote":"door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel"},{"id":"e3","sourceId":"temporary-work-act-1987","passageId":"p-e04a92885deedab6ceea2b3f","quote":"In geval van betwisting is het aan het uitzendbureau om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert."},{"id":"e4","sourceId":"temporary-work-act-1987","passageId":"p-e04a92885deedab6ceea2b3f","quote":"gelden voor de arbeidsovereenkomst voor uitzendarbeid uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten."},{"id":"e5","sourceId":"temporary-work-act-1987","passageId":"p-e04a92885deedab6ceea2b3f","quote":"het uitzendbureau heeft voorafgaand aan de indiensttreding een ontwerp van elektronische arbeidsovereenkomst ter ondertekening toegezonden aan de uitzendkracht"},{"id":"e6","sourceId":"temporary-work-act-1987","passageId":"p-e04a92885deedab6ceea2b3f","quote":"de uitzendkracht heeft zijn arbeidsprestaties bij de gebruiker aangevat op het tijdstip zoals bepaald in het ontwerp van arbeidsovereenkomst"},{"id":"e7","sourceId":"temporary-work-act-1987","passageId":"p-e04a92885deedab6ceea2b3f","quote":"uiterlijk op het tijdstip waarop de uitzendkracht zijn arbeidsprestaties bij de gebruiker heeft aangevat."},{"id":"e8","sourceId":"temporary-work-act-1987","passageId":"p-e04a92885deedab6ceea2b3f","quote":"dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het einde van de arbeidsovereenkomst voor uitzendarbeid is verstreken."},{"id":"e9","sourceId":"temporary-work-act-1987","passageId":"p-004a668fe9eaa50f9aba4cb3","quote":"(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>"},{"id":"e10","sourceId":"temporary-work-act-1987","passageId":"p-e04a92885deedab6ceea2b3f","quote":"Geen bewijs wordt toegelaten tegen het vermoeden dat de overeenkomst bedoeld onder artikel 7,"},{"id":"e11","sourceId":"temporary-work-act-1987","passageId":"p-e04a92885deedab6ceea2b3f","quote":"of door een andere elektronische handtekening die toelaat de identiteit van de partijen, hun instemming met de inhoud van de overeenkomst en het behoud van de integriteit van die overeenkomst te verzekeren."},{"id":"e12","sourceId":"temporary-work-act-1987","passageId":"p-e04a92885deedab6ceea2b3f","quote":"In dat geval kan de uitzendkracht echter binnen zeven dagen na de indiensttreding, zonder opzegging noch vergoeding, een einde maken aan de overeenkomst."},{"id":"e13","sourceId":"labour-act-2026-05-18","passageId":"p-ddac4ba095c1cfb9a5c6b7ed","quote":"a) in paragraaf 2 wordt het eerste lid opgeheven;\nb) in paragraaf 2, derde lid, worden de woorden \"de vorige twee leden\" vervangen door de woorden \"het eerste lid\";\nc) in paragraaf 3, tweede lid, wordt de bepaling onder 1"},{"id":"e14","sourceId":"temporary-work-act-1987","passageId":"p-e04a92885deedab6ceea2b3f","quote":"Het vorige lid is evenwel niet van toepassing wanneer de volgende voorwaarden cumulatief vervuld zijn:"}],"actor":{"text":"Temporary work agency employing an agency worker.","evidenceIds":["e1"]},"action":{"text":"Records the agency contract in writing at the latest when the agency worker starts; an electronic signature counts if it is qualified or otherwise ensures identity, consent and integrity, which the agency must prove if disputed.","evidenceIds":["e1","e2","e11","e3"]},"conditions":[{"text":"The agency contract is irrebuttably presumed to be an employment contract.","evidenceIds":["e10"]},{"text":"Without a writing, open-ended contract rules apply (the agency worker may leave within seven days without notice or indemnity).","evidenceIds":["e4","e12"]}],"exceptions":[{"text":"The open-ended consequence does not apply when, cumulatively, the agency sent an electronic draft before the start, the worker started at the user at the time in the draft without signing, and the agency made the Dimona declaration at the latest when work started.","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"Electronically signed agency contracts are archived free of charge for at least five years after the contract ends.","evidenceIds":["e8"]},{"text":"Art. 26 of the Act of 18 May 2026 (in force 11 June 2026 according to Justel) repealed the first paragraph of § 2 and item 1° of the cumulative conditions in § 3, second paragraph, and adjusted a cross-reference. The archived consolidated text already shows these changes (the repealed parts appear as '[2 ...]2'), so the exception list recorded here is the current one, with three remaining cumulative conditions.","evidenceIds":["e9","e13","e14"]}],"limitations":["Research package rq-01ebf463cc33d7775baa532330acd88d (p-e04a92885deedab6ceea2b3f). Context passage: p-004a668fe9eaa50f9aba4cb3 (footnote of art. 8).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, the National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","The obligation rests on the agency, not the user; for Flie it matters only as onboarding evidence that an agency worker on site has a valid contract.","9 December 2026 follow-up: the Act of 18 May 2026 is archived (source labour-act-2026-05-18, art. 26) and was compared with the consolidated art. 8; the consolidation includes it. What the repealed first paragraph of § 2 and item 1° said is not in the archive (an earlier Justel version of art. 8 would show it); it no longer applies.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2

- inputSha256: `207a783dd8a3e4c9f85f4d90de1ec5570aaf0dea3fabc929c3c65934c0d13b6f`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987/p-1be59d853ac438320f9e79d5 (context), temporary-work-act-1987/p-136acb4e7fc0f1e45e27952e (cited), temporary-work-act-1987/p-7a9fc93e6cefcc431efdb4f3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2","kind":"obligation","title":"Temporary Work Act art. 9: the agency contract must state the user, reason, duration, qualification, workplace, working-time schedule, agreed wage, allowances and trial period","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987","passageId":"p-136acb4e7fc0f1e45e27952e","quote":"De arbeidsovereenkomst voor uitzendarbeid moet melding maken van de naam van de gebruiker, de reden, alsmede in voorkomend geval, de duur van de overeenkomst en de reden van de vervanging"},{"id":"e2","sourceId":"temporary-work-act-1987","passageId":"p-136acb4e7fc0f1e45e27952e","quote":"de beroepskwalificatie van de uitzendkracht, de plaats van tewerkstelling en de arbeidstijdregeling, het bedongen loon en de vergoedingen waarop de uitzendkracht recht heeft."},{"id":"e3","sourceId":"temporary-work-act-1987","passageId":"p-136acb4e7fc0f1e45e27952e","quote":"Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd."},{"id":"e4","sourceId":"temporary-work-act-1987","passageId":"p-136acb4e7fc0f1e45e27952e","quote":"(1)<W 2022-10-07/09, art. 12, 032; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"Temporary work agency.","evidenceIds":["e1"]},"action":{"text":"States in the agency contract the user's name, the reason and, where applicable, duration and replacement reason, the agency worker's qualification, the place of work, the working-time schedule, the agreed wage and allowances, and the trial period's duration and rules.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Trial-period statement from 10 November 2022.","evidenceIds":["e4"]}],"limitations":["Research package rq-01ebf463cc33d7775baa532330acd88d (p-136acb4e7fc0f1e45e27952e).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, the National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","The user supplies much of this information under art. 17; Flie's site and schedule data could feed that exchange.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6

- inputSha256: `9a478a4024d23a1e9a70cff0d9f1ad101dae0d5984cb331b0c8d192d184750d6`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-3f73265bba38a975990ac238 (context), programme-act-2006-12-27/p-39379c05d5e325b280478863 (cited), programme-act-2006-12-27/p-62418202d38e9469b65bb537 (context), programme-act-2006-12-27/p-e64b9a7ea280b2fc2c05d056 (context), programme-act-2006-12-27/p-6fdc9ccd29811a01a3e27779 (cited), programme-act-2006-12-27/p-e5b33c7758c2bc53eba3362a (cited), programme-act-2006-12-27/p-03792bb698542c5cca248282 (cited), programme-act-2006-12-27/p-483b8286f2733f901325bea1 (context), programme-act-2006-12-27/p-dbbbe3624ac733f12718dfd1 (context), programme-act-2006-12-27/p-dd8e00660d3be5c3fae0beae (cited), programme-act-2006-12-27/p-2447abbd8214799f21cc9463 (context), programme-act-2006-12-27/p-2580b30d47aef9daa76dee34 (context), programme-act-2006-12-27/p-ffd948d6158d0332701825ef (cited), programme-act-2006-12-27/p-94bf4ad3df8fccfbc363b83f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","kind":"financial","title":"Programme Act (I) 2006 arts. 113 and 118-120 (Asbestos Fund): monthly flat-rate allowance for asbestos diseases with exposure in Belgium, EUR 10,000 capital for mesothelioma, survivors' capital and funeral costs; appeal within three months (from 1 April 2007)","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-39379c05d5e325b280478863","quote":"Het Asbestfonds heeft tot doel, onder de in dit hoofdstuk bepaalde voorwaarden, een vergoeding toe te kennen als schadeloosstelling voor de schade voortvloeiend uit een blootstelling aan asbest."},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-6fdc9ccd29811a01a3e27779","quote":"Kunnen aanspraak maken op een tegemoetkoming door het Asbestfonds"},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-6fdc9ccd29811a01a3e27779","quote":"mesothelioom;"},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-6fdc9ccd29811a01a3e27779","quote":"asbestose;"},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-6fdc9ccd29811a01a3e27779","quote":"larynxkanker veroorzaakt door asbest;"},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-6fdc9ccd29811a01a3e27779","quote":"longkanker veroorzaakt door asbest;"},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-6fdc9ccd29811a01a3e27779","quote":"eierstokkanker veroorzaakt door asbest."},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-e5b33c7758c2bc53eba3362a","quote":"De aanvragers moeten het bewijs leveren van de blootstelling in Belgi"},{"id":"e9","sourceId":"programme-act-2006-12-27","passageId":"p-e5b33c7758c2bc53eba3362a","quote":"Deze aanvragen worden schriftelijk of door middel van een elektronische techniek aan het Fonds gericht."},{"id":"e10","sourceId":"programme-act-2006-12-27","passageId":"p-03792bb698542c5cca248282","quote":"De tegemoetkoming is een maandelijkse forfaitaire rente die verschuldigd is vanaf de eerste dag van de maand waarin het bestaan van de erkende ziekte werd geobjectiveerd."},{"id":"e11","sourceId":"programme-act-2006-12-27","passageId":"p-03792bb698542c5cca248282","quote":"De schadeloosstelling kan evenwel niet eerder van start gaan dan de eerste dag van de vierde maand die voorafgaat aan de maand waarin de aanvraag werd ingediend."},{"id":"e12","sourceId":"programme-act-2006-12-27","passageId":"p-03792bb698542c5cca248282","quote":"wordt de maand volgend op de positieve beslissing een kapitaal van 10 000 euro gestort."},{"id":"e13","sourceId":"programme-act-2006-12-27","passageId":"p-03792bb698542c5cca248282","quote":"keert het Asbestfonds een vergoeding voor begrafeniskosten uit die overeenkomt met de werkelijke kosten, met een maximum van 1 000,00 euro"},{"id":"e14","sourceId":"programme-act-2006-12-27","passageId":"p-03792bb698542c5cca248282","quote":"beschikken de rechthebbenden over een termijn van zes maanden te rekenen van het overlijden van het slachtoffer om een aanvraag in te dienen"},{"id":"e15","sourceId":"programme-act-2006-12-27","passageId":"p-dd8e00660d3be5c3fae0beae","quote":"Het moet op straffe van verval binnen drie maanden na de betekening van de bestreden beslissing worden ingediend."},{"id":"e16","sourceId":"programme-act-2006-12-27","passageId":"p-ffd948d6158d0332701825ef","quote":"Dit hoofdstuk treedt in werking op 1 april 2007"},{"id":"e17","sourceId":"programme-act-2006-12-27","passageId":"p-03792bb698542c5cca248282","quote":"omgekeerd evenredig met de geleden schade verminderd."}],"actor":{"text":"Fedris, through the Asbestos Fund (Asbestfonds) set up within it, deciding on claims by persons suffering from an asbestos-related disease and their dependants.","evidenceIds":["e1","e2","e9"]},"action":{"text":"Grants compensation for damage from asbestos exposure: a monthly flat-rate allowance (rente) from the first day of the month in which the recognised disease was objectified, a one-off capital of EUR 10,000 in the month after a positive decision for mesothelioma, a capital for dependent survivors and a refund of funeral costs.","evidenceIds":["e1","e10","e12","e13"]},"conditions":[{"text":"The person suffers from mesothelioma, asbestosis, another disease designated by royal decree, or (since 1 June 2019 / 19 August 2022) asbestos-caused laryngeal, lung or ovarian cancer.","evidenceIds":["e3","e4","e5","e6","e7"]},{"text":"The applicant proves exposure to the asbestos risk in Belgium; the claim is filed in writing or electronically.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"For the diseases other than mesothelioma the monthly allowance is reduced in inverse proportion to the damage suffered, under criteria set by royal decree.","evidenceIds":["e17"]}],"timing":[{"text":"The allowance cannot start earlier than the first day of the fourth month before the month in which the application was filed.","evidenceIds":["e11"]},{"text":"Survivors of a victim who filed no application have six months from the death to apply (deaths after 31 March 2007).","evidenceIds":["e14"]},{"text":"An appeal to the labour court must be filed within three months of notification of the decision, on pain of forfeiture.","evidenceIds":["e15"]},{"text":"The chapter entered into force on 1 April 2007.","evidenceIds":["e16"]}],"quantities":[{"text":"EUR 10,000 capital for mesothelioma; funeral costs refunded up to EUR 1,000.00; allowance amounts are set by royal decree (not in this passage).","evidenceIds":["e12","e13"]}],"limitations":["Research package rq-fbf987722ea19012b386c1fe76c63551. Real articles: art. 113 (creation and purpose of the Asbestos Fund), art. 118 (diseases), art. 119 (application and proof of exposure), art. 120 (allowance, capital, survivors, funeral costs, indexation), art. 124 (appeal) and art. 133 (entry into force), all in Title IV, chapter VI.","Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. It is legislation (an Act), so no generally-binding royal decree is involved. Amendments shown in the consolidated text include the Acts of 11 May 2007, 25 May 2017, 5 May 2019 (in force 1 June 2019), 28 February 2022 and 14 June 2022 (ovarian cancer, in force 19 August 2022) and the royal decree of 23 November 2017 (Fedris).","The monthly allowance amounts and the survivors' capital are fixed by royal decree, which is not archived; the benefits are indexed (art. 120 § 4). Not verified.","The extracted text renders accented characters and the section and degree signs as a replacement character; quotes keep it or stop before it, so article numbers such as 2° are partly paraphrased in the claims.","For Flie: this is a benefit paid by Fedris to victims, not an employer payment; relevant for construction companies only as context for asbestos exposure records and worker information. Employer contributions financing the Fund (art. 116) belong to another package.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-c76a76de-f1ba-43c6-a357-aa779370d306

- inputSha256: `cfe9045c3e1511e1a077a71b41e35441f439fc847e60f95f7b4d51011b3e28d6`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-483b8286f2733f901325bea1 (context), programme-act-2006-12-27/p-67449a80ee99bd5ed5fc619f (cited), programme-act-2006-12-27/p-f75d55c62e8e2b079e2777b1 (cited), programme-act-2006-12-27/p-dbbbe3624ac733f12718dfd1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c76a76de-f1ba-43c6-a357-aa779370d306","kind":"financial","title":"Programme Act (I) 2006 arts. 121-122: Asbestos Fund compensation fully cumulable for mesothelioma, flat-rate reduction for other asbestos diseases when other compensation is received, and not counted as income for means-tested benefits","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-67449a80ee99bd5ed5fc619f","quote":"De tegemoetkoming van het Asbestfonds ten gunste van de slachtoffers van mestohelioom is volledig cumuleerbaar met elke andere uitkering die krachtens een Belgische of buitenlandse wetgeving wordt toegekend."},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-67449a80ee99bd5ed5fc619f","quote":"maakt het voorwerp van een forfaitaire vermindering uitgedrukt in percentage van de tussenkomst van het Asbestfonds uit wanneer de slachtoffer van deze ziekte geniet van een schadeloosstelling"},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-67449a80ee99bd5ed5fc619f","quote":"hetzij een schadevergoeding gestort in het kader van een gerechtelijke procedure of een dading door de onderneming verantwoordelijk voor de schade."},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-67449a80ee99bd5ed5fc619f","quote":"De Koning bepaalt de berekeningswijze van de in het tweede lid bedoelde forfaitaire vermindering."},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-f75d55c62e8e2b079e2777b1","quote":"De tegemoetkoming van het Asbestfonds wordt niet in aanmerking genomen voor de bepaling van de inkomsten waarmee rekening wordt gehouden voor de toekenning van sociale prestaties afhankelijk van het inkomen"}],"actor":{"text":"Fedris (Asbestos Fund) when calculating compensation, and institutions granting means-tested social benefits.","evidenceIds":["e1","e5"]},"action":{"text":"Pays mesothelioma compensation in full alongside any other Belgian or foreign benefit; for the other asbestos diseases applies a flat-rate percentage reduction when the victim also receives compensation for the same condition; the Fund's payment is disregarded as income for means-tested benefits.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"The reduction applies where, for the same condition, the victim receives occupational-disease or work-accident compensation, sickness or invalidity benefits (Belgian or similar foreign schemes), public-sector absence pay, or damages paid in court proceedings or a settlement by the undertaking responsible for the damage.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"The percentage of the flat-rate reduction is set by royal decree.","evidenceIds":["e4"]}],"limitations":["Research package rq-fbf987722ea19012b386c1fe76c63551. Real articles: art. 121 (cumulation) and art. 122 (income disregard). Art. 121 was amended by the Acts of 5 May 2019 and 14 June 2022 to extend the reduction to the laryngeal, lung and ovarian cancers added to art. 118. The Dutch text spells 'mestohelioom'; the quote keeps the typo.","Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. It is legislation (an Act), so no generally-binding royal decree is involved.","The royal decree setting the reduction percentage is not archived; not verified.","For Flie: background only. A settlement paid by the responsible undertaking reduces the Fund's allowance; no employer duty is created here.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-69e9b2cb1999c7f1260ef6d6 (context by lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b)

```text
Art. VII.1-58. De keuzemogelijkheid bedoeld in artikel VII.1-57 is evenwel afhankelijk van de voorwaarde dat de andere arts zich volkomen richt naar de in dit hoofdstuk opgelegde verplichtingen en formaliteiten.
Wanneer de werknemers van deze mogelijkheid gebruik maken, moeten zij zelf de kosten van bovengenoemde handelingen dragen en mag de tijd die zij er gedurende de werktijd aan besteden, worden afgetrokken van hun effectieve werkuren en moet die geenszins worden bezoldigd of vergoed.
```

### wellbeing-at-work-code-2017 p-46ea56786f99c24dd80e85a9 (cited by lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b)

```text
Art. VII.1-59. Vooraleer zij de inentingen of testen verrichten, moeten de artsen-inenters:
1� de betrokken werknemers vragen of zij onlangs geen inenting hebben ondergaan en, zo ja, hen om een geneeskundige verklaring verzoeken waarin de aard en de datum van die inenting is vermeld;
2� zich ervan vergewissen of er geen contra-indicaties zijn.
```

### wellbeing-at-work-code-2017 p-cf5ef35f1200c6b1839999de (cited by lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b)

```text
Art. VII.1-60. Wanneer de werknemers onlangs een inenting hebben ondergaan of wanneer zij aan verplichte inentingen of hernieuwde inentingen tegen verschillende ziekten moeten worden onderworpen, voeren de artsen-inenters de inentingen of hernieuwde inentingen uit volgens het voor elk vaccin passende tijdschema, zodat de verwerving van immunisatie geldig is.
```

### wellbeing-at-work-code-2017 p-078125df03800fbb177ac49e (context by lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b)

```text
Art. VII.1-61. Werknemers aan wie wordt ontraden een inenting of test te ondergaan, mogen, zolang die tijdelijke contra-indicatie er is, het in dit hoofdstuk bedoelde werk verrichten of blijven verrichten zonder zich aan die medische handelingen te moeten onderwerpen.
De arts-inenter moet de betrokken werknemer te gepasten tijde opnieuw ontbieden om hem zo spoedig mogelijk de gewenste immuniteit te verstrekken.
Art. VII.[2 Zodra hij de gevraagde handelingen heeft verricht, bezorgt de door de werknemer gekozen arts-inenter die niet de preventieadviseur-arbeidsarts is het "Bewijs van inenting en tuberculinetest" aan de preventieadviseur-arbeidsarts, op een manier die de vertrouwelijkheid van de medische en persoonsgegevens waarborgt.]2
Bij contra-indicatie geeft hij in het vak "Opmerkingen" van dat document, de reden van zijn beslissing. Hij vermeldt eveneens de datum waarop hij de betrokken werknemer zal weerzien.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 122, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-e7005e9e7291c5af686c8f12 (context by lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c)

```text
Art. VII.1-19.In diensten op het gebied van de gezondheidszorg en de diergeneeskunde omvatten de maatregelen voor een adequate bescherming van [1 het welzijn]1 van de betrokken werknemers inzonderheid:
1� de omschrijving van passende ontsmettings- en desinfectieprocedures;
2� de uitwerking van procedures voor veilige omgang met en verwijdering van besmette afvalmaterialen.
----------
(1)<KB 2024-05-12/20, art. 118, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-5ebf4230e5610c2c0e0eaf06 (cited by lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c)

```text
Art. VII.1-20. In isolatieafdelingen met pati�nten of dieren die besmet zijn of zouden zijn met biologische agentia van groep 3 of 4 moeten passende beheersingsmaatregelen uit bijlage VII.1-2, kolom A, worden gekozen om de kans op infectie tot een minimum te beperken.
```

### wellbeing-at-work-code-2017 p-0ecf1865ee92b2d5d6d85987 (cited by lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c)

```text
Art. VII.1-21. In laboratoria, met inbegrip van diagnoselaboratoria, en verblijven voor proefdieren die opzettelijk zijn besmet met biologische agentia van de groepen 2, 3 of 4 dan wel dragers zijn of zouden zijn van die agentia, dienen de volgende maatregelen te worden getroffen:
1� op grond van de risicoanalyse moeten in overeenstemming met bijlage VII.1-2 maatregelen worden vastgesteld, nadat het voor de biologische agentia vereiste fysieke beheersingsniveau is vastgesteld op basis van de classificatie bedoeld in artikel VII.1-3.
Activiteiten waarbij wordt gewerkt met een biologisch agens mogen slechts worden uitgevoerd:
- voor een biologisch agens van groep 2, in werkzones met ten minste een beheersingsniveau 2;
- voor een biologisch agens van groep 3, in werkzones met ten minste een beheersingsniveau 3;
- voor een biologisch agens van groep 4, in werkzones met ten minste een beheersingsniveau 4.
Activiteiten waarbij wordt gewerkt met meerdere biologische agentia mogen slechts worden uitgevoerd in werkzones met ten minste een beheersingsniveau overeenstemmend met het biologisch agens van de hoogste groep;
2� in de laboratoria die werkzaamheden verrichten waarbij met biologische agentia van de groepen 2, 3 of 4 wordt gewerkt met het oog op onderzoek, ontwikkeling, onderwijs of diagnose, moeten in overeenstemming met bijlage VII.1-2, beheersingsmaatregelen vastgesteld worden, om de kans op infectie tot een minimum te beperken;
3� in de laboratoria waar wordt omgegaan met materialen waarvan het onzeker is of hierin voor de mens mogelijk ziekteverwekkende biologische agentia aanwezig zijn, maar die zich niet ten doel stellen om met die biologische agentia als zodanig te werken (dat wil zeggen deze te kweken of te concentreren), dient ten minste beheersingsniveau 2 in aanmerking te worden genomen. Indien nodig moet beheersingsniveau 3 of 4 gelden wanneer bekend is of vermoed wordt dat dit noodzakelijk is, tenzij de Minister, op advies van de algemene directie TWW, bepaalt in welke gevallen en onder welke voorwaarden een lager beheersingsniveau mag worden gebruikt.
```

### wellbeing-at-work-code-2017 p-44781ddc99bef33ea9477538 (cited by lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c)

```text
Art. VII.1-22. Wanneer industri�le proced�s biologische agentia van de groepen 2, 3 of 4 gebruiken, moeten de volgende maatregelen worden genomen:
1� uitgaande van de materi�le en procedurele maatregelen van bijlage VII.1-3 gelden de beginselen inzake niveau van beheersing uiteengezet in artikel VII.1-21, 1�, tweede lid ook voor industri�le proced�s;
2� op grond van de risicobeoordeling in verband met het gebruik van biologische agentia van de groepen 2, 3 of 4 kan de Minister op advies van de door hem als bevoegd beschouwde instanties beslissen tot passende maatregelen die moeten worden toegepast op het industri�le gebruik van die biologische agentia.
```

### wellbeing-at-work-code-2017 p-3f3e8ac18137d616e24b1270 (context by lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c)

```text
Art. VII.1-23. Alle onder de artikelen VII.1-21 en VII.1-22 vallende werkzaamheden waaromtrent nog geen definitieve beoordeling van een biologisch agens mogelijk is geweest, maar waarvoor wel aanwijzingen bestaan dat het voorgenomen gebruik ervan tot een ernstig risico voor de gezondheid van de werknemers kan leiden, mogen slechts worden uitgevoerd op arbeidsplaatsen met ten minste een beheersingsniveau 3.
```

### economic-law-code-2013 p-d28563fbd22cdab8c909bdcd (context by lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd)

```text
Onderafdeling 8. - [1 Sluiten van de kredietovereenkomst.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
```

### economic-law-code-2013 p-4cd6bfec28816eb40214cf42 (cited by lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd)

```text
Art. VII.134.[1 � 1. De kredietovereenkomst wordt gesloten door de handmatige handtekening of de elektronische ondertekening, van alle contracterende partijen en wordt opgesteld op een [3 duurzame gegevensdrager]3 die het geheel van alle contractuele voorwaarden en vermeldingen bedoeld in dit artikel bevat. Elke overeenkomstsluitende partij die een onderscheiden belang heeft, krijgt een exemplaar van de kredietovereenkomst. De kredietbemiddelaar ontvangt een afschrift van het kredietaanbod of, desgevallend, van de kredietovereenkomst.
De elektronische ondertekening bedoeld in het eerste lid gebeurt :
[2 - door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel, bedoeld in respectievelijk artikel 3.12. en 3.27. van verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG;
- of door een andere elektronische handtekening, die de identiteit van de partijen, hun instemming met de inhoud van de kredietovereenkomst en het behoud van de integriteit van deze overeenkomst verzekert. De Koning kan hiertoe criteria bepalen. In geval van betwisting is het aan de kredietgever om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert.]2
Het aflossingsplan bedoeld in � 3, 4�, van dit artikel, maakt integraal deel uit van de kredietovereenkomst.
Bij een kredietopening met een roerende bestemming en onderworpen aan het herroepingsrecht, laat de consument zijn handtekening voorafgaan door de vermelding van het kredietbedrag : "Gelezen en goedgekeurd voor... euro op krediet.". Bij alle overige kredietovereenkomsten met een roerende bestemming en onderworpen aan het herroepingsrecht laat de consument zijn handtekening voorafgaan door de vermelding van het totale door de consument terug te betalen bedrag : "Gelezen en goedgekeurd voor... euro terug te betalen.". In beide gevallen vermeldt de consument de datum en het juiste adres van de ondertekening van het contract.
� 2. De kredietovereenkomst of, desgevallend, het kredietaanbod, vermeldt op beknopte en duidelijke wijze :
1� het soort krediet;
2� de naam, voornaam, geboorteplaats en -datum alsook de woonplaats van de consument en, desgevallend, de personen die een zekerheid stellen;
3� de identiteit van de kredietgever met inbegrip van zijn ondernemingsnummer, zijn geografisch adres dat relevant is voor de betrekkingen met de consument evenals de benaming en het adres van het bevoegde toezichthoudend bestuur bij de FOD Economie;
4� desgevallend, de identiteit van de kredietbemiddelaar met inbegrip van zijn ondernemingsnummer, zijn geografisch adres dat relevant is voor de betrekkingen met de consument evenals de benaming en het adres van het bevoegde toezichthoudend bestuur bij de FOD Economie;
5� de duur van de kredietovereenkomst;
6� het kredietbedrag en de voorwaarden voor kredietopneming;
7� de periodieke rentevoet, de debetrentevoet, de voorwaarden die de toepassing van deze rentevoeten regelen en, bij veranderlijke rentevoeten de oorspronkelijke waarde van de referte-index of debetrentevoet, en de termijnen, voorwaarden en procedures voor wijziging ervan. Indien naargelang van de verschillende omstandigheden verschillende debetrentevoeten worden toegepast, wordt deze informatie met betrekking tot alle toepasselijke rentevoeten verstrekt;
8� het jaarlijkse kostenpercentage en het totale door de consument te betalen bedrag, berekend bij het sluiten van de kredietovereenkomst. Alle bij de berekening van dit percentage gebruikte veronderstellingen worden vermeld. De vermelding in het door het consument aanvaarde kredietaanbod van het jaarlijkse kostenpercentage met alle veronderstellingen volstaat en dient niet hernieuwd te worden in de authentieke akte die de totstandkoming van de kredietovereenkomst bevestigt;
9� de te volgen procedure om een einde te stellen aan de kredietovereenkomst;
10� de clausule : "Deze overeenkomst maakt het voorwerp uit van registratie in de Centrale voor Kredieten aan Particulieren overeenkomstig artikel VII.148 van boek VII van het Wetboek van economisch recht";
11� de doeleinden van de verwerking in de Centrale;
12� de naam van de Centrale;
13� het bestaan van een recht op toegang, op verbetering en op uitwissing van de gegevens alsook de bewaartermijnen van deze laatste;
```

### economic-law-code-2013 p-eecbf18074f3cb448e70b4e7 (context by lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd)

```text
14� desgevallend, de dossierkosten.
� 3. Naast de informatie bedoeld in � 2, vermeldt de kredietovereenkomst of, desgevallend het kredietaanbod, op beknopte en duidelijke wijze :
1� indien over het krediet door middel van een betaalinstrument kan worden beschikt, de regelen toepasselijk krachtens de wetgeving op de betalingsdiensten in geval van verlies, diefstal of onrechtmatig gebruik van de kaart of titel, evenals, desgevallend, het maximum bedrag ten belope waarvan de consument het risico draagt voortvloeiend uit onrechtmatig gebruik ervan door een derde;
2� in geval van een krediet in de vorm van uitstel van betaling voor een goed of een dienst of van gelieerde kredietovereenkomsten, het goed of de dienst en de contante prijs daarvan;
3� de termijnbedragen, de betalingstermijnen en het aantal van de door de consument te verrichten betalingen, met inbegrip van een eventueel voorschot en, in voorkomend geval, de volgorde waarin de betalingen aan de verschillende openstaande saldi tegen verschillende debetrentevoeten worden toegerekend met het oog op aflossing;
4� in geval van aflossing van kapitaal, de termijnbedragen bestaande uit de aflossingsstorting en de intresten evenals de tijdstippen waarop en de voorwaarden waaronder deze bedragen moeten worden betaald. Het bijgevoegde aflossingsplan geeft de samenstelling van ieder termijnbedrag aan, alsook het verschuldigd blijvend saldo na iedere betaling.
Wanneer een vermindering van de periodieke rentevoet wordt toegestaan, geeft het aflossingsplan de te betalen termijnbedragen evenals de verschuldigde saldi aan, rekening houdend met die vermindering. Wijzigt de vermindering, dan wordt een nieuw aflossingsplan medegedeeld, dat met de wijzigingen rekening houdt;
5� bij wedersamenstelling van het kapitaal, de tijdstippen waarop en de voorwaarden waaronder de intresten dienen betaald en de wedersamenstellende betalingen dienen uitgevoerd te worden en de verbintenis dat het kapitaal van het toegevoegd contract zal aangewend worden voor de terugbetaling van het opgenomen kredietbedrag.
Indien voor eenzelfde kapitaal meerdere wijzen van aflossing of wedersamenstelling worden gebruikt, duidt de kredietovereenkomst aan op welk gedeelte van het kapitaal elke wijze betrekking heeft.
Wanneer noch aflossing noch wedersamenstelling van het kapitaal is bedongen, vermeldt de kredietovereenkomst de tijdstippen en de voorwaarden van betaling van de intresten en terugkerende en niet terugkerende kosten;
6� de eventuele kosten voor het aanhouden van een of meer rekeningen voor de boeking van zowel betalingen als kredietopnemingen, tenzij het openen van een rekening facultatief is, tezamen met de kosten voor het gebruik van een betaalmiddel voor zowel betalingen als kredietopnemingen, andere uit de kredietovereenkomst voortvloeiende kosten, alsmede de voorwaarden waaronder die kosten kunnen worden gewijzigd overeenkomstig artikel VII.145;
7� de op het tijdstip van het sluiten van de kredietovereenkomst geldende nalatigheidsintrestvoet ingeval van betalingsachterstand, de wijzigingsmodaliteiten van deze rentevoet en, in voorkomend geval, de kosten van niet-nakoming;
8� een waarschuwing betreffende de gevolgen van wanbetaling;
9� desgevallend, dat notariskosten in rekening worden gebracht;
10� desgevallend, de gevraagde zekerheden en verzekeringen;
11� het al dan niet bestaan van een herroepingsrecht en de termijn voor de uitoefening daarvan, alsmede andere uitoefeningsvoorwaarden, zoals informatie over de verplichting voor de consument om overeenkomstig artikel VII.138, het opgenomen kapitaal en de rente terug te betalen en het bedrag van de rente per dag;
12� informatie over de uit artikel VII.147/6 voortvloeiende rechten en de voorwaarden voor de uitoefening daarvan;
13� het recht op vervroegde terugbetaling, de te volgen procedure alsmede, in voorkomend geval, informatie over het recht van de kredietgever op een vergoeding en de wijze waarop deze vergoeding wordt bepaald met inbegrip van de modaliteiten bedoeld in artikel VII.147/11, � 3, in geval van wedersamenstelling van het kapitaal;
14� de klachten- en de buitengerechtelijke beroepsprocedures die voor de consument overeenkomstig boek XVI openstaan met inbegrip van het geografisch adres van de instelling waartoe de consument zijn klachten kan richten, waaronder de benaming en het adres van de Algemene Directie Economische Inspectie bij de FOD Economie;
15� in voorkomend geval, de overige bedingen en contractvoorwaarden.
```

### temporary-work-act-1987 p-0bd06f56040565c07efd725f (context by lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18)

```text
Art. 7. Voor de toepassing van deze wet, wordt verstaan onder :
1� uitzendbureau : de onderneming waarvan de activiteit erin bestaat uitzendkrachten in dienst te nemen om hen ter beschikking van gebruikers te stellen met het oog op de uitvoering van een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid;
2� arbeidsovereenkomst voor uitzendarbeid : de overeenkomst waarbij een uitzendkracht zich tegenover een uitzendbureau verbindt om, tegen loon, een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid bij een gebruiker te verrichten;
3� uitzendkracht : de werknemer die zich door een arbeidsovereenkomst voor uitzendarbeid verbindt om ter beschikking van ��n of meer gebruikers te worden gesteld.
```

### temporary-work-act-1987 p-e04a92885deedab6ceea2b3f (cited by lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18)

```text
Art. 8.[1 � 1. Geen bewijs wordt toegelaten tegen het vermoeden dat de overeenkomst bedoeld onder artikel 7, 2�, een arbeidsovereenkomst is.
De bepalingen van de artikelen 2, 3 en 5 zijn van toepassing op de arbeidsovereenkomst voor uitzendarbeid.
� 2.[2 ...]2
De arbeidsovereenkomst voor uitzendarbeid moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt.
Voor de toepassing van [2 het eerste lid]2 wordt de elektronisch ondertekende overeenkomst beschouwd als een schriftelijke overeenkomst, op voorwaarde dat de elektronische ondertekening gebeurt :
- door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel, bedoeld in respectievelijk artikel 3.12. en 3.27. van Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG,
- of door een andere elektronische handtekening die toelaat de identiteit van de partijen, hun instemming met de inhoud van de overeenkomst en het behoud van de integriteit van die overeenkomst te verzekeren. In geval van betwisting is het aan het uitzendbureau om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert.
� 3. Bij ontstentenis van een geschrift overeenkomstig de bepalingen van paragraaf 2 gelden voor de arbeidsovereenkomst voor uitzendarbeid uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de uitzendkracht echter binnen zeven dagen na de indiensttreding, zonder opzegging noch vergoeding, een einde maken aan de overeenkomst.
Het vorige lid is evenwel niet van toepassing wanneer de volgende voorwaarden cumulatief vervuld zijn:
1� [2 ...]2
2� het uitzendbureau heeft voorafgaand aan de indiensttreding een ontwerp van elektronische arbeidsovereenkomst ter ondertekening toegezonden aan de uitzendkracht, doch de uitzendkracht heeft dat ontwerp van elektronische arbeidsovereenkomst niet ondertekend uiterlijk op het tijdstip waarop hij in dienst treedt;
3� de uitzendkracht heeft zijn arbeidsprestaties bij de gebruiker aangevat op het tijdstip zoals bepaald in het ontwerp van arbeidsovereenkomst als bedoeld in de bepaling onder 2�;
4� het uitzendbureau heeft de indiensttreding van de uitzendkracht aangegeven, in overeenstemming met het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling en met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, uiterlijk op het tijdstip waarop de uitzendkracht zijn arbeidsprestaties bij de gebruiker heeft aangevat.
� 4. Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid wordt opgeslagen bij een verlener van een elektronische archiveringsdienst die of bij een uitzendbureau dat voor eigen rekening dergelijke dienst verleent. Deze elektronische opslag is kosteloos in hoofde van de uitzendkracht en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het einde van de arbeidsovereenkomst voor uitzendarbeid is verstreken. De toegang van de uitzendkracht tot het bewaarde exemplaar wordt op elk moment gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst of het uitzendbureau aan de uitzendkracht, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid.
Wanneer de uitzendkracht dit wenst, maakt de verlener van de elektronische archiveringsdienst of het uitzendbureau dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken, dan moet het uitzendbureau onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan hen kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, � 1, 17�, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, of bij haarzelf.
Voor de toepassing van deze paragraaf wordt onder "elektronische archiveringsdienst" verstaan: een dienst zoals bepaald bij artikel I.18.17� en 18�, van het Wetboek van economisch recht.
De elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake gekwalificeerde elektronische archivering die vastgesteld worden door boek XII, titel 2, van het Wetboek van economisch recht.]1
----------
(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>
```

### temporary-work-act-1987 p-004a668fe9eaa50f9aba4cb3 (cited by lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18)

```text
(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>
```

### temporary-work-act-1987 p-e5de4690e307dfe89bd5fd83 (context by lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18)

```text
Art. 8bis. [1 Opeenvolgende dagcontracten voor uitzendarbeid bij eenzelfde gebruiker zijn toegestaan voor zover de nood aan flexibiliteit voor het gebruik van dergelijke opeenvolgende dagcontracten kan worden aangetoond door de gebruiker. De nadere regels en voorwaarden waaronder de gebruiker de nood aan flexibiliteit kan aantonen worden bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.
Wanneer de gebruiker de nood aan flexibiliteit niet kan aantonen overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid, is het uitzendbureau aan de uitzendkracht die werd tewerkgesteld met opeenvolgende dagcontracten voor uitzendarbeid behalve het loon ook een vergoeding verschuldigd die overeenstemt met het loon dat had moeten worden betaald indien een arbeidsovereenkomst voor uitzendarbeid van twee weken zou zijn gesloten.
Onder opeenvolgende dagcontracten voor uitzendarbeid wordt verstaan de arbeidsovereenkomsten voor uitzendarbeid bij eenzelfde gebruiker die elk een looptijd van 24 uur niet overschrijden en die elkaar onmiddellijk opvolgen of hooguit gescheiden worden door een feestdag of door de gewone inactiviteitsdagen die binnen de onderneming van de gebruiker gelden voor de categorie van werknemers waartoe de uitzendkracht behoort.]1
----------
(1)<Ingevoegd bij W 2013-06-26/04, art. 3, 018; Inwerkingtreding : 01-09-2013>
```

### labour-act-2026-05-18 p-ba1bc6233da001780d4fc2d0 (context by lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18)

```text
Art. 25. Deze afdeling treedt in werking op 1 juni 2026.
Afdeling 6. - Uitzendarbeid
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (cited by lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (context by lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### temporary-work-act-1987 p-1be59d853ac438320f9e79d5 (context by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2)

```text
Art. 8ter. [1 � 1. Een uitzendbureau kan met een uitzendkracht een arbeidsovereenkomst voor onbepaalde tijd afsluiten met het oog op het uitvoeren van opeenvolgende uitzendopdrachten bij een of meer gebruikers. Onder "uitzendopdrachten" verstaat men de periodes gedurende dewelke de uitzendkracht door het uitzendbureau ter beschikking wordt gesteld van een gebruiker met het oog op het uitvoeren van een bij of krachtens hoofdstuk I toegelaten tijdelijke arbeid.
De uitzendarbeidsovereenkomst voor onbepaalde tijd moet melding maken van de algemene voorwaarden met betrekking tot de uitvoering van de uitzendopdrachten en de arbeidsduur van de uitzendkracht, alsook een beschrijving bevatten van de betrekkingen waarvoor de uitzendkracht kan worden ingezet en die in overeenstemming zijn met zijn beroepskwalificatie.
Bij iedere uitzendopdracht die wordt uitgevoerd in het raam van een arbeidsovereenkomst voor onbepaalde tijd moet :
1� de bij artikel 17 bedoelde overeenkomst worden afgesloten tussen het uitzendbureau en de gebruiker;
2� door het uitzendbureau aan de uitzendkracht een zendingsbrief worden overhandigd, die de vermeldingen bevat die worden voorgeschreven door artikel 9 en, in voorkomend geval, door artikel 9bis. Deze zendingsbrief moet uiterlijk bij de aanvang van de uitzendopdracht aan de uitzendkracht worden bezorgd.
� 2. De in paragraaf 1 bedoelde arbeidsovereenkomst is onderworpen aan de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten, ingesteld door de algemene wetgeving betreffende de arbeidsovereenkomsten, onder voorbehoud van hetgeen waarin door dit artikel is voorzien.
Deze arbeidsovereenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt van het uitzendbureau, volgens het model dat door het Paritair Comit� voor de uitzendarbeid wordt bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Voor de toepassing van het tweede lid wordt de elektronisch ondertekende arbeidsovereenkomst beschouwd als een schriftelijke overeenkomst, onder dezelfde voorwaarden als bepaald bij artikel 8.
Een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst kan voor de uitzendkrachten afwijkingen bepalen van de algemene regels inzake opzegging van arbeidsovereenkomsten voor onbepaalde tijd.
� 3. De in paragraaf 1 bedoelde arbeidsovereenkomst kan voorzien in periodes van onderbreking tussen twee uitzendopdrachten, die "periodes zonder uitzendopdracht" worden genoemd. Deze periodes worden gelijkgesteld met periodes van activiteit voor de vaststelling van de rechten inzake jaarlijkse vakantie, de berekening van de ancienniteit en de toepassing van de bepalingen van de wetten en overeenkomsten die rekening houden met de anci�nniteit van de werknemer in de onderneming.
Tijdens periodes zonder uitzendopdracht heeft de uitzendkracht recht op een minimum gewaarborgd uurloon voor elk uur van een voltijdse werkdag of -week dat hij niet wordt ter beschikking gesteld van een gebruiker. Het bedrag van dit uurloon, alsook de voltijdse dagelijkse en wekelijkse arbeidsduur die als referentie dient voor de berekening van het gewaarborgd loon, wordt door het Paritair Comit� voor de uitzendarbeid vastgesteld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Tijdens periodes zonder uitzendopdracht kan de uitvoering van de arbeidsovereenkomst niet worden geschorst omwille van gebrek aan werk wegens economische oorzaken.
Het Paritair Comit� voor de uitzendarbeid legt in een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst de nadere regels vast met betrekking tot de wijze waarop de uitzendkracht wordt verwittigd van iedere nieuwe uitzendopdracht die zich aandient op het einde van een periode zonder uitzendopdracht.
� 4. Tijdens periodes waarin de uitzendkracht, die met het uitzendbureau is verbonden door een arbeidsovereenkomst voor onbepaalde tijd, wordt ter beschikking gesteld van een gebruiker gelden de bepalingen van dit hoofdstuk, met dien verstande dat in artikel 9 en 9bis de woorden "arbeidsovereenkomst voor uitzendarbeid" worden begrepen als "zendingsbrief".
� 5. De mogelijkheid om een arbeidsovereenkomst voor onbepaalde tijd te sluiten, zoals bepaald bij dit artikel, kan slechts worden toegepast voor zover de in de paragrafen 2 en 3 bedoelde en door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomsten zijn vastgesteld.]1
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 32, 027; Inwerkingtreding : 01-02-2017>
```

### temporary-work-act-1987 p-136acb4e7fc0f1e45e27952e (cited by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2)

```text
Art. 9.De arbeidsovereenkomst voor uitzendarbeid moet melding maken van de naam van de gebruiker, de reden, alsmede in voorkomend geval, de duur van de overeenkomst en de reden van de vervanging, de beroepskwalificatie van de uitzendkracht, de plaats van tewerkstelling en de arbeidstijdregeling, het bedongen loon en de vergoedingen waarop de uitzendkracht recht heeft. [1 Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd.]1
----------
(1)<W 2022-10-07/09, art. 12, 032; Inwerkingtreding : 10-11-2022>
```

### temporary-work-act-1987 p-7a9fc93e6cefcc431efdb4f3 (context by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2)

```text
Art. 9bis. [1 Indien de arbeidsovereenkomst voor uitzendarbeid wordt aangegaan voor de reden bedoeld in artikel 1, � 1bis, deelt de gebruiker aan het uitzendbureau het aantal uitzendkrachten mee, berekend overeenkomstig een in de Nationale Arbeidsraad afgesloten en door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, die voorheen reeds te zijner beschikking werden gesteld met het oog op de invulling van de betrokken vacante betrekking. Deze informatie wordt door het uitzendbureau opgenomen in de arbeidsovereenkomst voor uitzendarbeid.]1
----------
(1)<Ingevoegd bij W 2013-06-26/04, art. 4, 018; Inwerkingtreding : 01-09-2013>
```

### programme-act-2006-12-27 p-3f73265bba38a975990ac238 (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 112. Artikel 55, tweede lid, van de programmawet van 20 juli 2006 wordt aangevuld als volgt :
" In 2007 zal een transfer zoals bedoeld in de vorige zin ten gunste van de werknemers van de private en publieke sector uitgevoerd worden en 6.717. 000 euro bedragen. "
HOOFDSTUK VI. - Schadeloosstellingfonds voor asbestslachtoffers.
Afdeling 1. - Opdracht en werking van het Asbestfonds.
```

### programme-act-2006-12-27 p-39379c05d5e325b280478863 (cited by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 113.[2 Bij Fedris]2, bedoeld bij de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, wordt een " Schadeloosstellingfonds voor asbestslachtoffers " opgericht, hierna " het Asbestfonds " genoemd.
Het Asbestfonds heeft tot doel, onder de in dit hoofdstuk bepaalde voorwaarden, een vergoeding toe te kennen als schadeloosstelling voor de schade voortvloeiend uit een blootstelling aan asbest.
[1 Het Asbestfonds kan eveneens, op voorstel van het Beheerscomit� voor de beroepsziekten, [3 preventieprojecten en/of projecten ter begeleiding van de slachtoffers, alsook projecten van academisch onderzoek]3 financieren die verband houden met de asbestproblematiek binnen de grenzen bedoeld in artikel 116, eerste lid, 1�.
Een forfaitair bedrag van [3 ...]3 650 000 euro, voorafgenomen op de inkomsten bedoeld in artikel 116, eerste lid, 1�, 2� en 3�, kan jaarlijks besteed worden aan deze projecten, op voorstel van het Beheerscomit� voor de beroepsziekten[3 ...]3.
[3 Op voorstel van het Beheerscomit� voor de beroepsziekten kan aan deze projecten jaarlijks meer worden besteed dan het in het vierde lid bedoelde bedrag, bij een besluit vastgesteld na overleg in de Ministerraad.]3
Het bedrag voorafgenomen op de inkomsten bedoeld in artikel 116, eerste lid, 3�, is gelijk aan 5 % van het forfaitair bedrag bedoeld in het vierde lid en mag jaarlijks 50 000 euro niet overschrijden. Dit bedrag wordt tot en met 2025 gefinancierd met de financieringsoverschotten die voortkomen uit de reserve van het Asbestfonds dat tot stand werd gebracht door het globaal financieel beheer van het sociaal statuut van de zelfstandigen, bedoeld in artikel 2, eerste lid, van het koninklijk besluit van 18 november 1996 strekkende tot invoering van een globaal financieel beheer in het sociaal statuut der zelfstandigen, met toepassing van hoofdstuk I van titel VI van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
Op 1 januari 2019 wordt het forfaitair bedrag van 650 000 euro bedoeld in het vierde lid, gekoppeld aan het spilindexcijfer van kracht tijdens de maand december 2018.
Vanaf 2020 wordt het jaarlijks op 1 januari ge�ndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.]1
----------
(1)<W 2017-05-25/04, art. 2, 031; Inwerkingtreding : 01-01-2017>
(2)<KB 2017-11-23/22, art. 225, 032; Inwerkingtreding : 01-01-2017>
(3)<W 2019-05-05/07, art. 2, 035; Inwerkingtreding : 01-06-2019>
```

### programme-act-2006-12-27 p-62418202d38e9469b65bb537 (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 114.� 1. [1 Het Asbestfonds is organiek opgenomen in [2 Fedris]2.
De administratiekosten nodig voor de opdrachten van het Asbestfonds komen ten laste van [3 ditzelfde Fonds]3.]1
� 2. [1 ...]1
----------
(1)<W 2015-07-20/13, art. 40, 024; Inwerkingtreding : 01-01-2015>
(2)<KB 2017-11-23/22, art. 226, 032; Inwerkingtreding : 01-01-2017>
(3)<KB 2024-02-08/08, art. 1, 048; Inwerkingtreding : 01-01-2017>
```

### programme-act-2006-12-27 p-e64b9a7ea280b2fc2c05d056 (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 117. Dit fonds wordt buiten RSZ-globaal beheer zoals bedoeld in artikel 5, eerste lid, 2�, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders ingesteld.
Afdeling 3. - Toepassingsgebied en procedure.
```

### programme-act-2006-12-27 p-6fdc9ccd29811a01a3e27779 (cited by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 118.Kunnen aanspraak maken op een tegemoetkoming door het Asbestfonds, onder de voorwaarden bepaald bij of krachtens deze wet de personen - alsook de rechthebbenden van deze personen - die getroffen zijn door :
1� mesothelioom;
2� asbestose;
3� andere ziekten bepaald door de Koning bij een besluit vastgesteld na overleg in de Ministerraad en waarvan is bewezen dat ze op een beslissende manier het gevolg zijn van een blootstelling aan asbest.
[1 4� larynxkanker veroorzaakt door asbest;]1
[1 5� longkanker veroorzaakt door asbest;]1
[2 6� eierstokkanker veroorzaakt door asbest.]2
[1 Aangaande de in 4� en 5�, bedoelde ziekten wordt met het oog op de tegemoetkoming van het Asbestfonds verondersteld dat het slachtoffer op gelijkaardige wijze aan asbest werd blootgesteld als vereist voor de erkenning van deze aandoeningen als beroepsziekten.]1
----------
(1)<W 2019-05-05/07, art. 3, 035; Inwerkingtreding : 01-06-2019>
(2)<W 2022-06-14/14, art. 2, 043; Inwerkingtreding : 19-08-2022>
```

### programme-act-2006-12-27 p-e5b33c7758c2bc53eba3362a (cited by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 119.� 1. [1 Fedris]1 doet uitspraak bij toepassing van de bepalingen van deze wet over iedere aanvraag om vergoeding [2 alsmede over iedere aanvraag om herziening van reeds toegekende vergoedingen]2 ingediend door de personen bedoeld in artikel 118. Deze aanvragen worden schriftelijk of door middel van een elektronische techniek aan het Fonds gericht.
[2 De Koning stelt de nadere regels vast volgens dewelke de aanvragen om vergoeding of herziening worden ingediend en onderzocht, alsmede de nadere regels volgens dewelke Fedris de herziening ambtshalve kan uitvoeren.]2
� 2. De aanvragers moeten het bewijs leveren van de blootstelling in Belgi� aan het asbestrisico. Behoudens indien de aanvrager door een mesothelioom getroffen is, moet het bewijs geleverd worden ten aanzien van de criteria van blootstelling aan het asbestrisico of de diagnostische criteria zoals bepaald door [1 Fedris]1.
De Koning kan voor de toepassing van dit hoofdstuk, bij een besluit vastgesteld na overleg in de Ministerraad, na advies van het Beheerscomit�, de in het vorige lid bedoelde criteria bepalen. De blootstellingcriteria kunnen verschillen volgens het type van blootstelling aan het risico.
----------
(1)<KB 2017-11-23/22, art. 226, 032; Inwerkingtreding : 01-01-2017>
(2)<W 2022-02-28/04, art. 30, 041; Inwerkingtreding : 19-03-2022>
Afdeling 4. - De tegemoetkoming van het Asbestfonds.
```

### programme-act-2006-12-27 p-03792bb698542c5cca248282 (cited by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 120.� 1. Het Asbestfonds komt tegemoet ten voordele van iedere persoon getroffen door een ziekte die verband houdt met asbest en wiens aanvraag uitmondt op een positieve beslissing.
[2 De tegemoetkoming is een maandelijkse forfaitaire rente die verschuldigd is vanaf de eerste dag van de maand waarin het bestaan van de erkende ziekte werd geobjectiveerd. De schadeloosstelling kan evenwel niet eerder van start gaan dan de eerste dag van de vierde maand die voorafgaat aan de maand waarin de aanvraag werd ingediend.]2
[2 Onder de voorwaarden en volgens de criteria die de Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad, wordt de maandelijkse forfaitaire rente voor de in artikel 118, 2�, 3�, [3 4�, 5� en 6�]3, bedoelde ziekten omgekeerd evenredig met de geleden schade verminderd.]2
Bij een besluit vastgesteld na overleg in de Ministerraad bepaalt de Koning de bedragen, de voorwaarden en de nadere regels voor de toekenning en de betaling van deze rente.
[1 Het Asbestfonds betaalt het aandeel van de met de in het artikel 118 bedoelde ziekte verband houdende kosten voor geneeskundige verzorging terug dat, volgens de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen geco�rdineerd op 14 juli 1994 en na de krachtens deze laatste wet toegekende tegemoetkoming, ten laste is van de persoon die getroffen wordt door deze ziekte voor zover de persoon niet geniet van de terugbetaling van de gezondheidszorgen voor dezelfde aandoening op grond van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, of van de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg naar en van het werk en voor beroepsziekten in de overheidssector.
Indien de toestand van de persoon die door de in artikel 118 bedoelde ziekte getroffen wordt, de geregelde hulp van een andere persoon volstrekt noodzakelijk maakt, kan hij vanaf de dag van de aanvraag aanspraak maken op een bijkomende vergoeding, vastgesteld in functie van de noodzakelijkheid van deze hulp, op basis van het gewaarborgd gemiddeld maandelijks minimumloon, zoals voor een voltijds werknemer is vastgesteld bij collectieve arbeidsovereenkomst gesloten in de schoot van de Nationale Arbeidsraad en van toepassing is op de datum waarop de bijkomende vergoeding wordt toegekend, voor zover die persoon geen vergoeding geniet voor dezelfde aandoening op grond van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, of van de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg naar en van het werk en voor beroepsziekten in de overheidssector.]1
[2 In geval van een in artikel 118, 1�, bedoelde ziekte wordt de maand volgend op de positieve beslissing een kapitaal van 10 000 euro gestort.]2
� 2. (Indien het slachtoffer overlijdt ingevolge de in artikel 118 bedoelde ziekte, komt het Asbestfonds tegemoet ten voordele van de rechthebbenden van het slachtoffer die op het tijdstip van zijn overlijden te zijnen laste zijn. Onder rechthebbende ten laste van het slachtoffer moet worden verstaan :
1� de echtgenoot die op het tijdstip van het overlijden noch uit de echt, noch van tafel en bed gescheiden is, dan wel de partner die op het tijdstip van het overlijden van het slachtoffer wettelijk met hem samenwoonde en, overeenkomstig artikel 1478 van het Burgerlijk Wetboek, met hem een overeenkomst had gesloten die beide partijen tot wederzijdse bijstand verplicht en die, zelfs na een eventuele breuk, financi�le gevolgen kan hebben, alsook op voorwaarde dat :
a) het huwelijk werd gesloten of de wettelijke samenwoning is aangevangen op een tijdstip dat het slachtoffer nog geen aanspraak maakte op de bij deze wet georganiseerde schadeloosstelling, of
b) het huwelijk werd gesloten of de wettelijke samenwoning aanving na het tijdstip waarop het slachtoffer aanspraak is beginnen te maken op de bij deze wet georganiseerde schadeloosstelling, voor zover dat huwelijk is gesloten of die wettelijke samenwoning is aangevangen ten minste 365 dagen v��r het overlijden van het slachtoffer, of
c) uit het huwelijk of de wettelijke samenwoning een kind geboren is, of
d) de echtgenoten of de wettelijk samenwonenden op het tijdstip van het overlijden een kind ten laste hadden, voor wie een van beiden kinderbijslag ontving;
2� de langstlevende echtgenoot die uit de echt of van tafel en bed is gescheiden en die wettelijk of conventioneel onderhoudsgeld genoot ten laste van het slachtoffer, alsook, in het kader van een ontbonden wettelijke samenwoning, de langstlevende partner die conventioneel onderhoudsgeld genoot ten laste van het slachtoffer;
3� de kinderen, zolang ze recht hebben op kinderbijslag en in elk geval tot de leeftijd van 18 jaar.
De tegemoetkoming is een kapitaal. Bij een besluit vastgesteld na overleg in de Ministerraad bepaalt de Koning de nadere regels voor de betaling en het bedrag van dat kapitaal, dat kan vari�ren naar gelang van de ziekte waaraan het slachtoffer leed, alsook naar gelang van de categorie waaronder de begunstigde rechthebbende ressorteert.
Indien het slachtoffer geen aanvraag heeft ingediend met toepassing van deze wet, beschikken de rechthebbenden over een termijn van zes maanden te rekenen van het overlijden van het slachtoffer om een aanvraag in te dienen, voor zover het overlijden na 31 maart 2007 heeft plaatsgevonden.) <W 2007-05-11/53, art. 18, 003; Inwerkingtreding : 01-04-2007>
[2 � 3. Indien het slachtoffer overlijdt ingevolge de in artikel 118 bedoelde ziekte, keert het Asbestfonds een vergoeding voor begrafeniskosten uit die overeenkomt met de werkelijke kosten, met een maximum van 1 000,00 euro, aan de persoon die deze heeft gedragen, op voorwaarde dat geen enkele vergoeding als dusdanig werd toegekend krachtens de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, noch krachtens de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg naar en van het werk en voor beroepsziekten in de overheidssector.]2
[2 � 4. oud � 3]2 [2 De in de � � 1, 2 en 3 bedoelde tegemoetkomingen]2 van het Asbestfonds worden ge�ndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
----------
```

### programme-act-2006-12-27 p-483b8286f2733f901325bea1 (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6, lk-c76a76de-f1ba-43c6-a357-aa779370d306)

```text
(1)<W 2014-02-26/08, art. 2, 019; Inwerkingtreding : 01-04-2014>
(2)<W 2019-05-05/07, art. 4, 035; Inwerkingtreding : 01-06-2019>
(3)<W 2022-06-14/14, art. 3, 043; Inwerkingtreding : 19-08-2022>
```

### programme-act-2006-12-27 p-dbbbe3624ac733f12718dfd1 (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6, lk-c76a76de-f1ba-43c6-a357-aa779370d306)

```text
Art. 123. Ingeval van overlijden van een gerechtigde op een in dit hoofdstuk voorziene uitkering, worden de vervallen en niet uitgekeerde termijnen uitbetaald overeenkomstig artikel 64bis van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970.
Afdeling 5. - Geschillen en verjaring.
```

### programme-act-2006-12-27 p-dd8e00660d3be5c3fae0beae (cited by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 124. Tegen de beslissingen betreffende de toepassing van dit hoofdstuk kan bij de arbeidsrechtbank beroep worden ingesteld. Het moet op straffe van verval binnen drie maanden na de betekening van de bestreden beslissing worden ingediend.
```

### programme-act-2006-12-27 p-2447abbd8214799f21cc9463 (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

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

### programme-act-2006-12-27 p-2580b30d47aef9daa76dee34 (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 132. In artikel 6 van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, wordt een 10� ingelast, luidende :
" 10� een tegemoetkoming te betalen aan de slachtoffers van asbest overeenkomstig Titel IV, Hoofdstuk VI, van de programmawet (I) van 27 december 2006 ".
Afdeling 7. - Slotbepaling.
```

### programme-act-2006-12-27 p-ffd948d6158d0332701825ef (cited by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 133. Dit hoofdstuk treedt in werking op 1 april 2007 met uitzondering van de artikelen 116, 2� en 3�, en 125, �� 1 en 2.
De artikelen 116, 2� en 3�, en 125, �� 1 en 2 treden gelijktijdig in werking op een, door de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, bepaalde datum.
(NOTA : Inwerkingtreding van artikelen 116, 2� en 3�, en 125, �� 1 en 2, vastgesteld op 01-04-2007 door KB 2007-05-11/35, art. 19)
HOOFDSTUK VII. - Dagbedrag van de minimum invaliditeitsuitkering.
```

### programme-act-2006-12-27 p-94bf4ad3df8fccfbc363b83f (context by lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6)

```text
Art. 134. In artikel 87, laatste lid, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, ingevoegd bij de wet van 24 december 2002, worden de woorden " 93 en 93bis " "vervangen door de woorden " 93, 93bis en 93ter ".
```

### programme-act-2006-12-27 p-67449a80ee99bd5ed5fc619f (cited by lk-c76a76de-f1ba-43c6-a357-aa779370d306)

```text
Art. 121.De tegemoetkoming van het Asbestfonds ten gunste van de slachtoffers van mestohelioom is volledig cumuleerbaar met elke andere uitkering die krachtens een Belgische of buitenlandse wetgeving wordt toegekend.
De tussenkomst van het Asbestfonds ten gunste van de slachtoffers van een ziekte bedoeld in of krachtens [1 artikel 118, 2�, 3�, [2 4�, 5� en 6�]2]1 maakt het voorwerp van een forfaitaire vermindering uitgedrukt in percentage van de tussenkomst van het Asbestfonds uit wanneer de slachtoffer van deze ziekte geniet van een schadeloosstelling, uitgezonderd deze die op de terugbetaling van gezondheidszorgen betrekking hebben, voor dezelfde aandoening krachtens :
- hetzij de wetten betreffende de schadeloosstelling voor beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970 of van de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg naar en van het werk en voor beroepsziekten in de overheidssector of van een gelijkaardige buitenlandse wetgeving;
- hetzij de vergoedingen wegens primaire arbeidsongeschiktheid of invaliditeit toegekend in het kader van de verplichte verzekering gezondheidszorgen en invaliditeit of in een gelijkaardige buitenlandse wetgeving;
- hetzij elke wetgeving of reglementering met betrekking tot afwezigheden wegens ziekte of invaliditeit van toepassing in de overheidssector;
- hetzij een schadevergoeding gestort in het kader van een gerechtelijke procedure of een dading door de onderneming verantwoordelijk voor de schade.
De Koning bepaalt de berekeningswijze van de in het tweede lid bedoelde forfaitaire vermindering.
----------
(1)<W 2019-05-05/07, art. 5, 035; Inwerkingtreding : 01-06-2019>
(2)<W 2022-06-14/14, art. 4, 043; Inwerkingtreding : 19-08-2022>
```

### programme-act-2006-12-27 p-f75d55c62e8e2b079e2777b1 (cited by lk-c76a76de-f1ba-43c6-a357-aa779370d306)

```text
Art. 122. De tegemoetkoming van het Asbestfonds wordt niet in aanmerking genomen voor de bepaling van de inkomsten waarmee rekening wordt gehouden voor de toekenning van sociale prestaties afhankelijk van het inkomen van een begunstigde, zijn partner, samenwonende, huishouden of persoon ten laste.
Dat beginsel geldt inzonderheid voor :
1� de vergoeding voor primaire arbeidsongeschiktheid of voor invaliditeit, toegekend in het kader van de verplichte verzekering voor geneeskundige verzorging en uitkeringen;
2� de tegemoetkomingen voor personen met een handicap;
3� het leefloon;
4� de sociale bijstand;
5� de inkomensgarantie voor ouderen.
```

