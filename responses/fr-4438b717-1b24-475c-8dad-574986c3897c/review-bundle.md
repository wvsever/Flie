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
  "seconds": 10.9,
  "detail": "run by the remote factory executor at 15f85b3c1fbd7c26efe61cba2f9451afa4eade97"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 15f85b3c1fbd7c26efe61cba2f9451afa4eade97"
 }
]
```

## lk-058db9fe-0956-4c07-ac48-2d51d3fc5964

- inputSha256: `3900a1f7c629d788f55a4b467023a7467e8f978de36f01ae8ac4601d4f05c37a`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-13c2e4d93ac408aec5defacd (context), dimona-royal-decree-2002-recopy-2026-12/p-7b30e2c9e38e8227f628456f (cited), dimona-royal-decree-2002-recopy-2026-12/p-071a909650e11a48bed6edf4 (context), dimona-royal-decree-2002-recopy-2026-12/p-74df6399c1a2667dab6fe47a (context), dimona-royal-decree-2002-recopy-2026-12/p-7b5cedee616e6d70f2c66c19 (cited), dimona-royal-decree-2002-recopy-2026-12/p-b1ea77811d44c9e2c62c3f86 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-058db9fe-0956-4c07-ac48-2d51d3fc5964","kind":"definition","title":"Basic Dimona entry data every employer communicates to the collecting institution","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b30e2c9e38e8227f628456f","quote":"De werkgever deelt aan de instelling, die belast is met de inning van de socialezekerheidsbijdragen, hierna de instelling genoemd, de volgende gegevens mee :"},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b30e2c9e38e8227f628456f","quote":"4° de datum van indiensttreding van de werknemer;"},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b30e2c9e38e8227f628456f","quote":"5° in voorkomend geval, het nummer van het Paritair Comité waaronder de werknemer ressorteert;"},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b5cedee616e6d70f2c66c19","quote":"Artikel 4 bevat de basisgegevens die op elke onmiddellijke aangifte van indiensttreding moeten voorkomen."},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b5cedee616e6d70f2c66c19","quote":"De formulering van het artikel laat het toekomstige gebruik van het uniek ondernemingsnummer toe voor de identificatie van een werkgever."}],"actor":{"text":"Every employer within the decree's scope.","evidenceIds":["e1","e4"]},"action":{"text":"Must communicate to the institution collecting social security contributions the basic data: employer registration number (or identification), employee's social security identification number, social identity card number, date of entry into service, where applicable the joint committee number, where applicable the exit date, and where applicable proof of electronic reading of the social identity card.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The 2002 report notes the wording allows future identification of the employer by the unique enterprise number.","evidenceIds":["e5"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","Operative art. 4 (passage p-637d76a352a16fd09b16a8c4, neighbouring) read to resolve the Report to the King passage p-207bd2b3a680052df7190ed8. Whether the social identity card items remain current is not verified. For Flie: Dimona data are personal data; collect only what the official contract requires.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-24ca045a-49c6-4a52-8e8b-182f70caabc7

- inputSha256: `74a95787f4a1e2e991daa71ccad519f209d01b4905bb5d52b8c5d0248bba0975`
- dependencyDigests: `{"lk-1a8dd339-ff40-47c9-9824-77aeb099ac62": "9011c593edb070386f6a58be7b7fa47cf740655cd9b9e9d67e69ae5b0fa097ba", "lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18": "ca1ec4bfc358d0fb938268cb315a47668e0d499c1bb618a425b28d92443165d8"}`
- passages: temporary-work-act-1987-recopy-2026-12/p-ba20600c9b24bbc92ae04aa0 (cited), temporary-work-act-1987-recopy-2026-12/p-e0b391030540aa808bfc3c8d (cited), temporary-work-act-1987-recopy-2026-12/p-d3bf8d3e6aeba27b4bbdac5e (cited), temporary-work-act-1987-recopy-2026-12/p-526a541b0af27172ebb57bf7 (context), temporary-work-act-1987-recopy-2026-12/p-e2c6661cf82ab083d844f97b (cited), temporary-work-act-1987-recopy-2026-12/p-f4404edfb00680ee60e748e6 (cited), temporary-work-act-1987-recopy-2026-12/p-a623cfed67fe2aa4855f623c (context), temporary-work-act-1987-recopy-2026-12/p-f31e0476c3561a4cfde205b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24ca045a-49c6-4a52-8e8b-182f70caabc7","kind":"definition","title":"Temporary Work Act art. 5: for a temporary-work or agency contract recorded in writing by the start (or an agency contract within the art. 8 § 3 electronic-draft carve-out), unless agreed otherwise the first three working days are a trial period; successive trial periods in the same function are prohibited","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e0b391030540aa808bfc3c8d","quote":"Behoudens strijdige overeenkomst worden de eerste drie arbeidsdagen als proeftijd beschouwd."},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e0b391030540aa808bfc3c8d","quote":"Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst beëindigen, zonder opzegging noch vergoeding."},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e0b391030540aa808bfc3c8d","quote":"op voorwaarde dat de duur van de overeengekomen proeftijd in verhouding staat tot de verwachte duur van de overeenkomst en de aard van het werk."},{"id":"e4","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e0b391030540aa808bfc3c8d","quote":"Wanneer een werknemer via opeenvolgende arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden."},{"id":"e5","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e0b391030540aa808bfc3c8d","quote":"en bij dezelfde gebruiker tewerkgesteld wordt, zijn opeenvolgende proeftermijnen verboden."},{"id":"e6","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e0b391030540aa808bfc3c8d","quote":"(2)<W 2022-10-07/09, art. 24, 032; Inwerkingtreding : 10-11-2022>"},{"id":"e7","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"De bepalingen van de artikelen 2, 3 en 5 zijn van toepassing op de arbeidsovereenkomst voor uitzendarbeid."},{"id":"e8","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-ba20600c9b24bbc92ae04aa0","quote":"Deze overeenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt."},{"id":"e9","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-ba20600c9b24bbc92ae04aa0","quote":"Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd."},{"id":"e10","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-ba20600c9b24bbc92ae04aa0","quote":"gelden voor deze overeenkomst uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten."},{"id":"e11","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"De arbeidsovereenkomst voor uitzendarbeid moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt."},{"id":"e12","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"gelden voor de arbeidsovereenkomst voor uitzendarbeid uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten."},{"id":"e13","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-d3bf8d3e6aeba27b4bbdac5e","quote":"De bepalingen van dit hoofdstuk zijn niet van toepassing op de arbeidsovereenkomst die de uitvoering van de bij artikel 1 bedoelde tijdelijke arbeid tot doel heeft wanneer de partijen overeenkomen toepassing te maken van de algemene regelingen ingesteld door andere wetten inzake arbeidsovereenkomsten."},{"id":"e14","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-ba20600c9b24bbc92ae04aa0","quote":"(2)<W 2022-10-07/09, art. 11, 032; Inwerkingtreding : 10-11-2022>"},{"id":"e15","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Het vorige lid is evenwel niet van toepassing wanneer de volgende voorwaarden cumulatief vervuld zijn:"},{"id":"e16","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"het uitzendbureau heeft voorafgaand aan de indiensttreding een ontwerp van elektronische arbeidsovereenkomst ter ondertekening toegezonden aan de uitzendkracht, doch de uitzendkracht heeft dat ontwerp van elektronische arbeidsovereenkomst niet ondertekend uiterlijk op het tijdstip waarop hij in dienst treedt;"},{"id":"e17","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"de uitzendkracht heeft zijn arbeidsprestaties bij de gebruiker aangevat op het tijdstip zoals bepaald in het ontwerp van arbeidsovereenkomst"},{"id":"e18","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"het uitzendbureau heeft de indiensttreding van de uitzendkracht aangegeven, in overeenstemming met het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling"},{"id":"e19","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"uiterlijk op het tijdstip waarop de uitzendkracht zijn arbeidsprestaties bij de gebruiker heeft aangevat."},{"id":"e20","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-f4404edfb00680ee60e748e6","quote":"(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>"},{"id":"e21","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-ba20600c9b24bbc92ae04aa0","quote":"wordt gelijkgesteld met de papieren arbeidsovereenkomst voor uitvoering van tijdelijke arbeid ondertekend door middel van een handgeschreven handtekening."},{"id":"e22","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-ba20600c9b24bbc92ae04aa0","quote":"door middel van een elektronische handtekening die voldoet aan dezelfde veiligheidswaarborgen als de elektronische handtekening die door de elektronische identiteitskaart wordt gecre"},{"id":"e23","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"wordt de elektronisch ondertekende overeenkomst beschouwd als een schriftelijke overeenkomst, op voorwaarde dat de elektronische ondertekening gebeurt"}],"actor":{"text":"Parties to a contract for temporary work (art. 2) recorded in writing by the start, and to a temporary agency work contract (art. 8 § 1) recorded in writing by the start or falling within the art. 8 § 3, second paragraph, electronic-draft carve-out.","evidenceIds":["e1","e7","e8","e11","e15"]},"action":{"text":"Unless agreed otherwise, the first three working days are a trial period during which either party may end the contract without notice or indemnity.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The contract is recorded in writing at the latest when the worker starts: art. 4 § 1, first paragraph, for a contract for temporary work, where a contract signed with the eID electronic signature or an electronic signature meeting the same safety guarantees is assimilated to a paper contract signed by hand (art. 4 § 2); art. 8 § 2 for a temporary agency work contract, where an electronically signed contract counts as a writing if signed with a qualified electronic signature or seal or another electronic signature ensuring the parties' identity, consent and integrity. Failing such a writing, exclusively the rules on open-ended employment contracts apply to the contract (art. 4 § 1; art. 8 § 3, first paragraph), so the texts leave no room for the art. 5 trial period, subject to the agency carve-out below.","evidenceIds":["e8","e10","e11","e12","e21","e22","e23"]},{"text":"Agency carve-out (art. 8 § 3, second paragraph): the open-ended consequence of art. 8 § 3, first paragraph, does not apply when, cumulatively, (2°) the agency sent the worker an electronic draft contract for signature before the start and the worker had not signed it by the start, (3°) the worker began work at the user at the time set in the draft, and (4°) the agency made the Dimona declaration of the start at the latest when the worker began work at the user. From 11 June 2026 these are the only conditions (item 1° repealed by the Act of 18 May 2026, art. 26); before that date an additional condition 1°, whose text is not in the archive, also applied. In that case art. 8 § 3 does not exclude the art. 5 trial period, which art. 8 § 1 applies to agency contracts; whether the trial-period terms of the unsigned draft bind the parties is not settled by these texts.","evidenceIds":["e15","e16","e17","e18","e19","e20","e7"]},{"text":"A different trial period may be agreed if proportionate to the expected duration of the contract and the nature of the work.","evidenceIds":["e3"]},{"text":"Since 10 November 2022 the written contract for temporary work must also state the duration and rules of the trial period (art. 4 § 1, second paragraph).","evidenceIds":["e9","e14"]}],"exceptions":[{"text":"No art. 5 trial period where the contract was not recorded in writing by the start: exclusively the open-ended contract rules apply (art. 4 § 1 for temporary-work contracts; art. 8 § 3, first paragraph, for agency contracts, unless the art. 8 § 3, second paragraph, carve-out applies). Negative scenario: an agency worker who starts work at a user without a written (or validly electronically signed) agency contract, where the agency sent no electronic draft for signature before the start (so the carve-out cannot apply), falls under the open-ended contract rules and cannot be dismissed in the first three days without notice or indemnity under art. 5. Likewise a direct temporary-work worker who starts with neither a paper contract nor one signed under art. 4 § 2.","evidenceIds":["e10","e12","e15","e16","e21"]},{"text":"For a direct contract for temporary work, chapter I of the Act, including art. 5, does not apply where the parties agree to apply the general rules of other laws on employment contracts (art. 6). Art. 6 does not reach agency contracts, to which art. 8 § 1 applies art. 5 directly.","evidenceIds":["e13","e7"]},{"text":"Successive trial periods are prohibited for successive temporary-work contracts in the same function, and for successive agency contracts in the same function with the same user.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Proportionality rule and prohibition for temporary-work contracts from 10 November 2022.","evidenceIds":["e6"]}],"quantities":[{"text":"Default trial period: first three working days.","evidenceIds":["e1"]}],"limitations":["Research package rq-01ebf463cc33d7775baa532330acd88d (p-3c05ae97a4d6be648e8c1bcb). Context passage: p-e04a92885deedab6ceea2b3f (art. 8 § 1).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, the National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read. Legislation.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-12: added the writing condition and its consequence (arts. 4 § 1 and 8 §§ 2-3: without a writing by the start, exclusively the open-ended contract rules apply, so no art. 5 trial period), the art. 6 opt-out for direct temporary-work contracts, the art. 4 § 1 requirement (from 10 November 2022) that the written contract state the trial period, a negative scenario, DEPENDS_ON links to the art. 4 and art. 8 writing records, and narrowed the title and actor. Not resolved from the texts: whether a written temporary-work contract that omits the trial-period mention counts as 'een geschrift overeenkomstig het eerste en tweede lid' (and so falls under the open-ended rules) or keeps the art. 5 default; and how art. 5 interacts with an open-ended agency contract under art. 8ter. The worker's own seven-day exit right without a writing (arts. 4 § 1 and 8 § 3) is recorded in the linked records, not here.","LR5 improvement 2026-12-12 (second round): corrected the writing condition, the first exception and its negative scenario, title and actor. Art. 8 § 3, second paragraph ('Het vorige lid is evenwel niet van toepassing') switches off the whole first paragraph, including the open-ended consequence, when conditions 2° to 4° (electronic draft sent before the start and unsigned, start at the time in the draft, Dimona at the latest at the start) all hold, as the linked record lk-3d5fe835 also states; the earlier reading that the carve-out concerned only the seven-day exit right was wrong, and the art. 5 trial period is then not excluded by art. 8 § 3. The negative scenario is narrowed to a case outside the carve-out. Added the art. 4 § 2 assimilation of an eID-equivalent electronic signature for direct temporary-work contracts and the art. 8 § 2 electronic-signature conditions for agency contracts. Not resolved: what the repealed condition 1° required before 11 June 2026, and whether the unsigned draft's trial-period terms bind.","Evidence repair, 23 December 2026: the quotations from temporary-work-act-1987 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"relationships":[{"type":"DEPENDS_ON","target":"lk-1a8dd339-ff40-47c9-9824-77aeb099ac62","evidenceIds":["e8","e10"],"note":"The art. 5 trial period for a contract for temporary work presupposes the writing required by art. 4 § 1; failing it, only the open-ended contract rules apply."},{"type":"DEPENDS_ON","target":"lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18","evidenceIds":["e11","e12"],"note":"Art. 8 § 1 applies art. 5 to agency contracts, which art. 8 §§ 2-3 require in writing by the start; failing it, only the open-ended contract rules apply."}]}
```

## lk-306decd4-8f1a-4c7a-ab60-de96a42862e9

- inputSha256: `546b3e2bcc82469284a6b743d48f600d3dbf94a8d39a9792167c8b22d40e1e0a`
- dependencyDigests: `{"lk-5976040d-b174-4945-9125-c4cc4f8054ba": "ee52c145326391656ca6b6ef30bf7627f0e92cf84bc79d18195f9b4371e7f4d9"}`
- passages: temporary-work-act-1987-recopy-2026-12/p-74deed30c992bece48b4a3a3 (context), temporary-work-act-1987-recopy-2026-12/p-dc5cfe930ce3c27fa8ff9673 (cited), temporary-work-act-1987-recopy-2026-12/p-1c162a9192154bf61bd1d1b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-306decd4-8f1a-4c7a-ab60-de96a42862e9","kind":"obligation","title":"Temporary Work Act art. 32 § 2: the conditions and duration of a making-available under art. 32 § 1 must be set, before it starts, in a writing signed by the employer, the user and the worker; the worker's written consent is not needed where tacit consent is customary in the sector","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-dc5cfe930ce3c27fa8ff9673","quote":"De voorwaarden en de duur van de periode van het in"},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-dc5cfe930ce3c27fa8ff9673","quote":"moeten worden vastgelegd in een geschrift ondertekend door de werkgever, de gebruiker en de werknemer."},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-dc5cfe930ce3c27fa8ff9673","quote":"Dit geschrift moet worden opgesteld vóór het begin van het ter beschikking stellen."},{"id":"e4","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-dc5cfe930ce3c27fa8ff9673","quote":"Het geschreven akkoord van de werknemer is evenwel niet vereist wanneer de stilzwijgende toestemming een gewoonte is in de bedrijfstak"}],"actor":{"text":"The employer, the user and the worker in a making-available under art. 32 § 1 (with authorisation or in the exempted cases).","evidenceIds":["e1","e2"]},"action":{"text":"Set the conditions and the duration of the making-available in a writing signed by the employer, the user and the worker.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The worker's written agreement is not required where tacit consent is customary in the branch of activity in which the worker is employed.","evidenceIds":["e4"]}],"timing":[{"text":"The writing must be drawn up before the making-available begins.","evidenceIds":["e3"]}],"limitations":["Research package rq-005719b7e473404a6e94f2dfaf32a7f4 (p-598b965f8dfca25343727884).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, the National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read unless stated. Legislation.","The consequence of a missing writing and any criminal sanction for it were not researched and remain unknown. For Flie, lending crew to another company should keep the signed writing with the assignment; no feature is derived.","LR5 improvement 2026-12-16: split from lk-380fd0bf-7b24-4aa1-a9a0-a3197031a05d after a blind Opus review (run-lr5-opus-w13-fe9d-b) found it compound; this record holds the tripartite writing of art. 32 § 2.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: the quotations from temporary-work-act-1987 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"relationships":[{"type":"SPLIT_FROM","target":"lk-380fd0bf-7b24-4aa1-a9a0-a3197031a05d","evidenceIds":["e2","e3"],"note":"Atomic successor holding art. 32 § 2."},{"type":"DEPENDS_ON","target":"lk-5976040d-b174-4945-9125-c4cc4f8054ba","evidenceIds":["e1"],"note":"The writing concerns 'het in § 1 bedoelde ter beschikking stellen', the making-available permitted by art. 32 § 1 (with authorisation or in the exempted cases)."}]}
```

## lk-314efe34-7305-40a1-a776-a3e3875e9034

- inputSha256: `a260dfbc124d373a948eadee70730e64ba42e0b912ad7d68ac2466f24c7e163d`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-259f507f60119ae7f872150c (context), dimona-royal-decree-2002-recopy-2026-12/p-c853d16bdc6bb72302deda07 (cited), dimona-royal-decree-2002-recopy-2026-12/p-43466fcadae227899e930923 (context), dimona-royal-decree-2002-recopy-2026-12/p-b1ea77811d44c9e2c62c3f86 (context), dimona-royal-decree-2002-recopy-2026-12/p-4bc846c9af1845cb1018ac01 (cited), dimona-royal-decree-2002-recopy-2026-12/p-e8ef23566071f98b5a8578c1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-314efe34-7305-40a1-a776-a3e3875e9034","kind":"obligation","title":"Agency employers add user-company data to the Dimona; open-ended agency contracts declared at the latest at start of work","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"Samen met de gegevens opgesomd in de artikelen 4 en 5 deelt de werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid de volgende gegevens mee :"},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"1° de datum van aanvang van tewerkstelling bij de gebruiker;"},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"3° het nummer waaronder de gebruiker is ingeschreven bij de instelling."},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"ten laatste op het moment waarop de werknemer zijn prestaties aanvat, de in artikel 4 en 5 opgesomde gegevens mee."},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-4bc846c9af1845cb1018ac01","quote":"Artikel 6 stelt een set van gegevens vast die, samen met de basisgegevens, moeten worden medegedeeld door werkgevers uit de uitzendsector."}],"actor":{"text":"Employers under the joint committee for agency work (temporary-work agencies).","evidenceIds":["e1","e5"]},"action":{"text":"Must communicate, with the art. 4 and 5 data, the start and end dates of employment with the user, the user's registration number, the agency joint committee number and, where applicable, proof of electronic reading of the social identity card.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"For an open-ended agency contract under art. 8ter of the Act of 24 July 1987: art. 4 and 5 data at the latest when the worker starts.","evidenceIds":["e4"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","For Flie: when a construction company uses agency workers, the agency (not the user) files Dimona and names the user; the user's own obligations (e.g. attendance registration) are separate.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-371f255e-45f2-42fe-afd7-792b08a1b634

- inputSha256: `299279f4a7a318cf58005166dc1d2fa8bc28d74e6a7a13e8bd84d91d863710d2`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-f48006e290af3d316467fcbf (context), dimona-royal-decree-2002-recopy-2026-12/p-c4683509efbd2f7a14b3bff5 (cited), dimona-royal-decree-2002-recopy-2026-12/p-4d4631a2ca2e563c7240151e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-371f255e-45f2-42fe-afd7-792b08a1b634","kind":"deadline","title":"Institution confirms registered Dimona data within ten working days; uncontested within five working days they become final proof","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c4683509efbd2f7a14b3bff5","quote":"Uiterlijk tien werkdagen na ontvangst van de aangifte wordt door de instelling een bericht opgesteld met het nummer, bedoeld in artikel 10, en met de geregistreerde gegevens."},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c4683509efbd2f7a14b3bff5","quote":"Indien de werkgever de in dit bericht vermelde gegevens niet betwist binnen vijf werkdagen na de toezending van het bericht, worden deze definitief, behoudens materiële vergissing, en gelden zij als bewijs van de aangifte."},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c4683509efbd2f7a14b3bff5","quote":"De berichten worden aan de werkgever ter beschikking gesteld in de vorm en volgens de nadere regelen bepaald door de instelling."}],"actor":{"text":"The collecting institution (RSZ/ONSS) and the employer.","evidenceIds":["e1","e2"]},"action":{"text":"The institution issues a notice with the Dimona number and the registered data; the employer may contest it; uncontested data become final, save material error, and serve as proof of the declaration.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Notice at the latest ten working days after receipt; contest within five working days after the notice is sent.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"10 working days; 5 working days.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","For Flie: only the institution's notice is proof of a declaration; an adapter must treat a Dimona as confirmed only on positive confirmation and surface the contest window. Current delivery channel of the notices not verified.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6

- inputSha256: `da5c6ad19e2559512522c36fab956fb4827baf7bb9b06885d44422837e7b3a76`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-b1ea77811d44c9e2c62c3f86 (context), dimona-royal-decree-2002-recopy-2026-12/p-4bc846c9af1845cb1018ac01 (cited), dimona-royal-decree-2002-recopy-2026-12/p-e8ef23566071f98b5a8578c1 (context), dimona-royal-decree-2002-recopy-2026-12/p-c853d16bdc6bb72302deda07 (context), dimona-royal-decree-2002-recopy-2026-12/p-43466fcadae227899e930923 (cited), dimona-royal-decree-2002-recopy-2026-12/p-2ab64161192e2c7cd12e682d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6","kind":"definition","title":"Students: extra Dimona data, including the workplace address replacing sending the contract to inspection (2002 report)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-4bc846c9af1845cb1018ac01","quote":"De gegevens opgesomd in artikel 7 moeten enkel worden opgegeven indien het een aangifte van een student betreft."},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-4bc846c9af1845cb1018ac01","quote":"De melding van het adres van de plaats van tewerkstelling laat toe dat een kopie van de arbeidsovereenkomst voor studenten niet langer moet worden opgestuurd naar de inspectiediensten."},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-43466fcadae227899e930923","quote":"deelt de werkgever voor de personen, bedoeld in artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de volgende gegevens mee :"},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-43466fcadae227899e930923","quote":"2° het adres van de plaats van de uitvoering van de overeenkomst, indien dit adres verschilt van"},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-43466fcadae227899e930923","quote":"ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17bis van voormeld koninklijk besluit van 28 november 1969, waarop de student zal worden tewerkgesteld."}],"actor":{"text":"Employers declaring a student.","evidenceIds":["e1"]},"action":{"text":"Must give the art. 7 data only for students; the workplace address in the declaration replaces sending a copy of the student contract to the inspection services.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Operative art. 7 as archived (consolidated to 31 March 2022): for persons referred to in art. 120 of the Employment Contracts Act, the employer adds the student capacity, the address of the place of performance only if it differs from the registered-office address recorded in the Crossroads Bank for Enterprises, the end date of the contract, and the planned hours per calendar quarter.","evidenceIds":["e3","e4","e5"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","Operative art. 7 (current wording) not in the package and not read; student declarations have since changed (e.g. hour quotas), not verified here.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Second-reader check 2026-12-08: operative art. 7 is in the archive (passage p-ab1b07d6d360e4e5b819fcb8) and was read; added it as evidence and as a condition, because the report-only wording omitted that the address is required only when it differs from the registered office and that hours per quarter are now declared. The statement that the address replaces sending the contract to the inspection is still report-only.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-764001e2-cfd2-473a-a933-8f079270ef98

- inputSha256: `47fa7e48c0efdc293917c27826632521969214db088cd780741b098b6c926b79`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-4a0d41b744b731813a52d157 (context), dimona-royal-decree-2002-recopy-2026-12/p-e74d69280d4e4abef0f43563 (cited), dimona-royal-decree-2002-recopy-2026-12/p-74df6399c1a2667dab6fe47a (context), dimona-royal-decree-2002-recopy-2026-12/p-aa67cabb87bb556af21aff77 (context), dimona-royal-decree-2002-recopy-2026-12/p-4d9dd2329f1d5d5dfc0d6ebe (cited), dimona-royal-decree-2002-recopy-2026-12/p-f96bb6e19d102acafe9002eb (context), dimona-royal-decree-2002-recopy-2026-12/p-13c2e4d93ac408aec5defacd (cited), dimona-royal-decree-2002-recopy-2026-12/p-7b30e2c9e38e8227f628456f (context), dimona-royal-decree-2002-recopy-2026-12/p-56686a83a32a56b95e63cd88 (context), dimona-royal-decree-2002-recopy-2026-12/p-66c7682040fae864da1cabc1 (cited), dimona-royal-decree-2002-recopy-2026-12/p-31060e4fc903d2499f3e8644 (context), dimona-royal-decree-2002-recopy-2026-12/p-2ab64161192e2c7cd12e682d (context), dimona-royal-decree-2002-recopy-2026-12/p-65ade6229837ffa353b2111d (cited), dimona-royal-decree-2002-recopy-2026-12/p-71dd376c2bb5f7468353ed45 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-764001e2-cfd2-473a-a933-8f079270ef98","kind":"definition","title":"Dimona scope as explained in 2002: all employers and employees, with listed exclusions and a temporary exclusion for occasional workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-e74d69280d4e4abef0f43563","quote":"De aangifte wordt in beginsel verplicht voor alle werkgevers en alle werknemers, dit zowel in de privé-sector als in de publieke sector."},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-e74d69280d4e4abef0f43563","quote":"De gelijkstellingen, opgesomd in artikel 2, zijn geënt op het toepassingsgebied van de regelgeving die het opstellen, bijhouden en bewaren van sociale documenten verplicht stelt."},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-e74d69280d4e4abef0f43563","quote":"Meer bepaald worden uit het toepassingsgebied uitgesloten :"},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-e74d69280d4e4abef0f43563","quote":"- stagiairs, voor zover de prestaties die worden verricht zich bevinden binnen de grenzen van de stageovereenkomst."},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-e74d69280d4e4abef0f43563","quote":"Verder voorziet artikel 3 in een tijdelijke uitsluiting voor gelegenheidswerknemers in de tuinbouwsector en in de horeca"},{"id":"e6","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-e74d69280d4e4abef0f43563","quote":"Op die manier biedt de Dimona-aangifte aan de werkgevers ook een instrument van personeelsbeheer."},{"id":"e7","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-4d9dd2329f1d5d5dfc0d6ebe","quote":"Dit besluit is van toepassing op de werkgevers en op de werknemers."},{"id":"e8","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"Evenwel worden uit het toepassingsgebied uitgesloten :"},{"id":"e9","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"2° de personen bedoeld in de artikelen 16, 16bis,"},{"id":"e10","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"3° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>"},{"id":"e11","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-66c7682040fae864da1cabc1","quote":"ophouden uitwerking te hebben op (1 januari 2005)."},{"id":"e12","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-65ade6229837ffa353b2111d","quote":"deelt de werkgever voor de personen, bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van voormeld koninklijk besluit van 28 november 1969, de volgende gegevens mee"}],"actor":{"text":"All employers and employees, private and public sector, with assimilations following the social-documents rules.","evidenceIds":["e1","e2"]},"action":{"text":"Must make the immediate declaration of employment, save the exclusions of art. 3 as explained in 2002 (miners, merchant seamen, occasional work, PWA contracts, socio-cultural work under 25 days a year, volunteers, non-resident domestic staff with limited work, trainees within their traineeship). This is the list of the 2002 report; the archived consolidated art. 3, § 1 keeps only point 2° (see conditions).","evidenceIds":["e1","e3","e4","e7","e8"]},"conditions":[{"text":"The report presents Dimona also as a personnel-management tool allowing online consultation of the declaration result.","evidenceIds":["e6"]},{"text":"Operative text as archived (consolidated to 31 March 2022): art. 1 applies the decree to employers and employees; art. 3, § 1 keeps only point 2° (persons referred to in arts. 16, 16bis, 17ter § 1, 17quinquies, 17sexies and 18 of the royal decree of 28 November 1969), while points 1° and 3° to 6° are shown as repealed or removed. Art. 7/2 (in force 1 January 2022) requires Dimona data for persons referred to in art. 17, § 1 of that 1969 decree.","evidenceIds":["e7","e8","e9","e12"]}],"exceptions":[{"text":"Temporary exclusion of occasional workers in horticulture and hotel and catering: art. 13 as archived says art. 3, § 1, 3° and 4° ceased to have effect on 1 January 2005, while the annotations in art. 3 show those points removed by the royal decree of 14 October 2005 with effect from 1 July 2006; the exact end date is not settled here.","evidenceIds":["e5","e11","e10"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","The exclusion list is the 2002 explanation; operative art. 3 (current wording) was not in the package and must be read before relying on any exclusion. Construction workers are not excluded by any item listed.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Second-reader check 2026-12-08: operative arts. 1, 3, 7/2 and 13 are in the archive and were read. The 2002 exclusion list no longer matches art. 3, § 1 as archived (only point 2° remains), so the action now says it is the 2002 list, a condition records the archived operative text, and the temporary-exclusion end date is stated with both archived dates. Which 2002 items correspond to the 1969-decree articles named in point 2° was not verified (that decree was not read).","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-839c9a72-6a92-4c64-995f-db19ae4c18dd

- inputSha256: `8c01e126519cf3caa2a563a99f8a8c9edb929abbe0010abd1d5493a44c0b0a6c`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-569bc181cc893cf95c1797aa (context), dimona-royal-decree-2002-recopy-2026-12/p-c3660cddf9e2792b12c6f822 (cited), dimona-royal-decree-2002-recopy-2026-12/p-5ec629dd18f0fae0430c3462 (context), dimona-royal-decree-2002-recopy-2026-12/p-56686a83a32a56b95e63cd88 (context), dimona-royal-decree-2002-recopy-2026-12/p-66c7682040fae864da1cabc1 (cited), dimona-royal-decree-2002-recopy-2026-12/p-31060e4fc903d2499f3e8644 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-839c9a72-6a92-4c64-995f-db19ae4c18dd","kind":"reference","title":"Dimona royal decree of 5 November 2002: publication, entry into force and consolidation date of the archived copy","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c3660cddf9e2792b12c6f822","quote":"5 NOVEMBER 2002. - Koninklijk besluit tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996"},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c3660cddf9e2792b12c6f822","quote":"Publicatie: 20 november 2002"},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c3660cddf9e2792b12c6f822","quote":"tekstbijwerking tot 31-03-2022"},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-66c7682040fae864da1cabc1","quote":"Dit besluit treedt in werking op 1 januari 2003, met uitzondering van artikel 3, § 1, 3° en 4°, welke bepalingen in werking treden op 1 januari 2003 en ophouden uitwerking te hebben op (1 januari 2005)."}],"actor":{"text":"Researchers relying on this archived copy.","evidenceIds":["e1"]},"action":{"text":"Treat the source as the royal decree of 5 November 2002 introducing the immediate declaration of employment under art. 38 of the Act of 26 July 1996, published 20 November 2002, consolidated to 31 March 2022.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"In force 1 January 2003; art. 3, para. 1, 3° and 4° (temporary exclusions) applied from 1 January 2003 and ceased to have effect on 1 January 2005.","evidenceIds":["e4"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Metadata and entry-into-force article only.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-a1937daa-f687-42d0-a662-ea1e46788ed1

- inputSha256: `1019006565580e4832b153dc0e0b2bcf020e956b7bfa4298e52cd870177bc0ac`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987-recopy-2026-12/p-dc5cfe930ce3c27fa8ff9673 (context), temporary-work-act-1987-recopy-2026-12/p-1c162a9192154bf61bd1d1b8 (cited), temporary-work-act-1987-recopy-2026-12/p-edbe74ae499af1dc83cf9441 (cited), temporary-work-act-1987-recopy-2026-12/p-4a31b288a09e92b258220061 (context), special-act-institutional-reform-1980-08-08/p-752970ddee3515a20a7e4605 (context), special-act-institutional-reform-1980-08-08/p-118839aca43a2b1cecc96324 (cited), special-act-institutional-reform-1980-08-08/p-ea40487da96632fac0ac0c86 (context), special-act-institutional-reform-1980-08-08/p-b3248eb598da08206257e4ba (context), special-act-institutional-reform-1980-08-08/p-9ed12691025f1ef4842e925e (cited), special-act-institutional-reform-1980-08-08/p-b3f1fe098bf4bb0cefced2dc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a1937daa-f687-42d0-a662-ea1e46788ed1","kind":"exception","title":"Temporary Work Act art. 32bis: workers hired in a regionally recognised employment trajectory may be made available to a user for a limited time with 24 hours' notice, an approved writing and joint liability","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"In afwijking van artikel 31 kan een werkgever door hem tewerkgestelde werknemers voor een beperkte tijd ter beschikking stellen van een gebruiker in het kader van een tewerkstellingstraject erkend door het gewest"},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"zijn niet-werkende werkzoekenden of leefloontrekkers die in het kader van vermeld tewerkstellingstraject worden aangeworven door de werkgever."},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"verwittigt minstens 24 uren voorafgaand aan de terbeschikkingstelling de door de Koning aangewezen ambtenaar en stelt tevens de vakbondsafvaardiging hiervan in kennis."},{"id":"e4","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"De gebruiker mag de ter beschikking gestelde werknemers niet inschakelen ter vervanging van werknemers die hij in dienst heeft."},{"id":"e5","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"goedgekeurd door de gewestelijke bemiddelingsdienst en ondertekend door de werkgever, de gebruiker en de werknemer nog voor het begin van de terbeschikkingstelling."},{"id":"e6","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"de gebruiker wordt echter hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die daaruit volgen."},{"id":"e7","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-edbe74ae499af1dc83cf9441","quote":"worden die gebruiker en die werknemers beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd vanaf het begin der uitvoering van de arbeid."},{"id":"e8","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-edbe74ae499af1dc83cf9441","quote":"(4)<DDG 2023-11-13/19, art. 10, 034; Inwerkingtreding : 01-01-2024>"},{"id":"e9","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"is de gebruiker verantwoordelijk voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid, die gelden op de plaats van het werk zoals bedoeld bij artikel 19."},{"id":"e10","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"De arbeidsovereenkomst tussen de werkgever en de werknemer die ter beschikking zal worden gesteld moet schriftelijk worden vastgesteld voor het ogenblik waarop de uitvoering van deze overeenkomst een aanvang neemt."},{"id":"e11","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"In geen geval mogen die lonen, vergoedingen en voordelen lager zijn dan die welke de werknemers ontvangen die dezelfde functies in de onderneming van de gebruiker uitoefenen."},{"id":"e12","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"<ingevoegd bij W 2005-12-23/30, art. 56 ; Inwerkingtreding : 01-08-2006>"},{"id":"e13","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"zijn hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die uit de in het eerste lid van deze paragraaf bedoelde overeenkomst voortvloeien."},{"id":"e14","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-1c162a9192154bf61bd1d1b8","quote":"De werknemers kunnen evenwel de overeenkomst beëindigen zonder opzegging, noch vergoeding."},{"id":"e15","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-118839aca43a2b1cecc96324","quote":"13° de voorwaarden volgens dewelke gebruik kan worden gemaakt van uitzendarbeid in het kader van tewerkstellingstrajecten."},{"id":"e16","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-9ed12691025f1ef4842e925e","quote":"(12)<W 2014-01-06/54, art. 22, 046; Inwerkingtreding : 01-07-2014>"}],"actor":{"text":"An employer that hired non-working job seekers or social-integration-income recipients in a regionally recognised employment trajectory, and the user.","evidenceIds":["e1","e2"]},"action":{"text":"May make those workers available to a user for a limited time; the user notifies the designated official and the union delegation at least 24 hours before, and conditions, duration and the task are set in a writing approved by the regional employment service and signed by all three before the start.","evidenceIds":["e1","e3","e5"]},"conditions":[{"text":"The user may not use them to replace its own workers; during the period it is responsible for applying the labour regulation and protection rules that apply at the place of work, as meant in art. 19, and it is jointly liable for the contributions, wages, allowances and benefits arising from the worker's contract with the employer.","evidenceIds":["e4","e9","e6"]},{"text":"The employment contract between the employer and the worker must be in writing before its performance starts and must state that it is concluded with a view to making the worker available to users.","evidenceIds":["e10"]},{"text":"Wages, allowances and benefits may in no case be lower than those of workers in the same functions in the user's undertaking.","evidenceIds":["e11"]},{"text":"Competence: the conditions under which agency work can be used within employment trajectories are a regional matter of employment policy (Special Act of 8 August 1980, art. 6 § 1, IX, 13°, inserted with effect from 1 July 2014). The item speaks of agency work ('uitzendarbeid'); art. 32bis itself concerns making workers available.","evidenceIds":["e15","e16"]}],"exceptions":[{"text":"If used in breach of the article, the user and the workers are deemed bound by an open-ended contract from the start of work; the workers may end that contract without notice or indemnity until the date the making-available would normally have ended, and the user and the person who made the workers available are jointly liable for the contributions, wages, allowances and benefits under it.","evidenceIds":["e7","e14","e13"]}],"timing":[{"text":"Art. 32bis was inserted by the Act of 23 December 2005 with effect from 1 August 2006.","evidenceIds":["e12"]},{"text":"The German-speaking Community version was last amended with effect from 1 January 2024.","evidenceIds":["e8"]}],"limitations":["Research package rq-005719b7e473404a6e94f2dfaf32a7f4 (p-85756fcbde62f72ba8d52384, p-c5322080fa5d3738ea359a1d).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, further National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read unless stated below. Legislation.","9 December 2026, archived texts: the Special Act of 8 August 1980 is archived (source special-act-institutional-reform-1980-08-08) and its art. 6 § 1, IX, 13° is recorded. Whether that item, worded for agency work, is the basis on which art. 32bis became regional is a reading the text does not settle; the archived Act does hold a German-speaking Community version of art. 32bis and Walloon and Brussels versions of art. 35/1 (supervision). The Special Act as read holds no rule in art. 6 § 1, IX on which region is competent for a given undertaking or person (place of residence, establishment or work). Which regional version applies to a given establishment unit was therefore not determined. Low relevance for a typical construction employer.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: the quotations from temporary-work-act-1987 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from special-act-institutional-reform-1980-08-08 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d

- inputSha256: `46635dc44f87c81b86becee0110078b60bbbdedeb59e650cb88f49ade852a20c`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987-recopy-2026-12/p-f9f1432145494899631dbfce (context), temporary-work-act-1987-recopy-2026-12/p-b9d68836c526187c0ac97194 (cited), temporary-work-act-1987-recopy-2026-12/p-724010f7078cfeb44b4529a0 (cited), temporary-work-act-1987-recopy-2026-12/p-1aeb5583bec4e4a40371c13e (context), temporary-work-act-1987-recopy-2026-12/p-5375cf025f5b74b0a17111d1 (cited), temporary-work-act-1987-recopy-2026-12/p-3a607250f2490c6e0d10905e (context), pc124-agency-work-binding-2015-10-26/p-f22077f6985fe543f1326528 (context), pc124-agency-work-binding-2015-10-26/p-8948372cbdd1714f4734e43e (cited), pc124-agency-work-binding-2015-10-26/p-8f31fbdc11c6f97d4e641d8a (cited), nar-cao-table-2026-04/p-e9b29f8ab1f67c39c515832d (context), nar-cao-table-2026-04/p-6e9be9126afa307334abd45a (cited), nar-cao-table-2026-04/p-b237403bf7baf1a15f91e78d (context), nar-cao-108-temporary-work-coordinated/p-a18cd34f3949bfd235a7ad80 (context), nar-cao-108-temporary-work-coordinated/p-6bb8afec6307f1b31b379a9b (cited), nar-cao-108-temporary-work-coordinated/p-054acb0e74e41511bdc10c13 (context), nar-cao-108-temporary-work-coordinated/p-9b42a833cb8b312d7942f7e3 (context), nar-cao-108-temporary-work-coordinated/p-681903adfa6167632bf3be74 (cited), nar-cao-108-temporary-work-coordinated/p-7b96ed8eecb11e197539b1b3 (context), nar-cao-108-temporary-work-coordinated/p-e777438428110c081d684b6d (cited), nar-cao-108-temporary-work-coordinated/p-fe61edf3c28bb0671d044d90 (context), nar-cao-108-temporary-work-coordinated/p-53600d6e6dfbd82210da08f9 (context), nar-cao-108-temporary-work-coordinated/p-bad5a13b0c4fa487853a39fe (cited), nar-cao-108-temporary-work-coordinated/p-9ce80c73366a236fcae2029c (context), nar-cao-108-temporary-work-coordinated/p-475640c7e5bb9df96eef118c (context), nar-cao-108-temporary-work-coordinated/p-48b47c72d8c8851a90e278bb (cited), nar-cao-108-temporary-work-coordinated/p-f436b8c4d08253bf2248289e (cited), nar-cao-108-temporary-work-coordinated/p-a4aeb31fe532be6672503d39 (context), nar-cao-108-temporary-work-coordinated/p-250f2dee20ae3823a1c11069 (context), nar-cao-108-temporary-work-coordinated/p-3f42e6502d22a659f9a8bdda (cited), nar-cao-108-temporary-work-coordinated/p-b0b869de6fdacfd6e283e798 (cited), nar-cao-108-temporary-work-coordinated/p-32372adc565cf99577b97e49 (context), nar-cao-108-temporary-work-coordinated/p-a8c3897d91738003654b3b5e (context), nar-cao-108-temporary-work-coordinated/p-0a3fe81f43e9b68c13499ae7 (cited), nar-cao-108-temporary-work-coordinated/p-9c46e56f355fb9393d9ec7d1 (context), temporary-work-act-1987-recopy-2026-12/p-ca8de52067cd476553ffed1e (context), temporary-work-act-1987-recopy-2026-12/p-5de8614079e51e679288c0b0 (context), temporary-work-act-1987-recopy-2026-12/p-5ec1a1609dfd6d21edcfb5c3 (cited), temporary-work-act-1987-recopy-2026-12/p-71af273be8985f2f39b9e53a (context), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (context), nar-cao-108-temporary-work-coordinated/p-9d414fa2ec0ba5d065f66d2d (context), nar-cao-108-temporary-work-coordinated/p-a533d12b2cc87b0e69fa385a (cited), nar-cao-108-temporary-work-coordinated/p-79067585ff06d18e2dad1ae9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","kind":"definition","title":"Temporary Work Act art. 1: temporary work means replacing a permanent worker, a temporary increase in work, exceptional work or (via an agency) filling a vacancy for permanent hire; replacing workers suspended for economic reasons or bad weather is excluded","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk."},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking."},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;"},{"id":"e4","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren."},{"id":"e5","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld."},{"id":"e6","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :"},{"id":"e7","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-5375cf025f5b74b0a17111d1","quote":"Inwerkingtreding : 30 augustus 1987"},{"id":"e8","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-5375cf025f5b74b0a17111d1","quote":"tekstbijwerking tot 01-06-2026"},{"id":"e9","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is beëindigd."},{"id":"e10","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;"},{"id":"e11","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten."},{"id":"e12","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"kan in geval van tijdelijke werkloosheid in de onderneming geen beroep gedaan worden op uitzendkrachten voor het werk dat normaal verricht wordt door de werknemers die tijdelijk werkloos gesteld zijn."},{"id":"e13","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"Bij collectief ontslag in de onderneming kan deze geen beroep doen op uitzendkrachten binnen een termijn van 6 maanden volgend op dit collectief ontslag."},{"id":"e14","sourceId":"nar-cao-table-2026-04","passageId":"p-6e9be9126afa307334abd45a","quote":"108 16.07.2013 Cao betreffende de tijdelijke arbeid en de uitzendarbeid 25.07.2013 Algemeen verbindend verklaard bij KB van 26"},{"id":"e15","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-6bb8afec6307f1b31b379a9b","quote":"§ 1. Deze overeenkomst regelt de na te leven procedure en de duur van de tijdelijke arbeid in de volgende"},{"id":"e16","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-681903adfa6167632bf3be74","quote":"schorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandig-"},{"id":"e17","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-e777438428110c081d684b6d","quote":"een opzeggingstermijn is de duur van de vervanging beperkt tot een periode van drie maanden, die ingaat bij"},{"id":"e18","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"§ 1. Bij tijdelijke vermeerdering van werk is tijdelijke arbeid toegelaten met de voorafgaande instemming van de"},{"id":"e19","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-48b47c72d8c8851a90e278bb","quote":"§ 1. Voor zover het gaat om werkzaamheden die niet behoren tot de gewone bedrijvigheden van de werkgever"},{"id":"e20","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f436b8c4d08253bf2248289e","quote":"§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden."},{"id":"e21","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-3f42e6502d22a659f9a8bdda","quote":"§ 1. Tussen het uitzendbureau en de uitzendkracht kan er geen dagcontract voor uitzendarbeid worden"},{"id":"e22","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-b0b869de6fdacfd6e283e798","quote":"§ 2. In geval van tijdelijke vermeerdering van werk mag de duur van de tewerkstelling van de uitzendkracht"},{"id":"e23","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-b0b869de6fdacfd6e283e798","quote":"in de bouwsector in hetzelfde bouwbedrijf geen zes maanden overschrijden."},{"id":"e24","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd."},{"id":"e25","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker"},{"id":"e26","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken."},{"id":"e27","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"De tewerkstelling in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt kan tijdelijke arbeid uitmaken voorzover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd"},{"id":"e28","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-724010f7078cfeb44b4529a0","quote":"De duur van de tijdelijke arbeid is beperkt tot een periode van zes maand, verlenging met een totale duur van zes maand is mogelijk mits volgens de procedure nader bepaald door de Koning."},{"id":"e29","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-5ec1a1609dfd6d21edcfb5c3","quote":"Verboden zijn de bepalingen in collectieve arbeidsovereenkomsten die voor bepaalde bedrijfstakken een algemeen verbod op de tewerkstelling van uitzendkrachten instellen."},{"id":"e30","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-5ec1a1609dfd6d21edcfb5c3","quote":"<W 2018-03-26/01, art. 5, 028; Inwerkingtreding : 09-04-2018>"},{"id":"e31","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8f31fbdc11c6f97d4e641d8a","quote":"Art. 13. Een bouwonderneming kan een arbeider niet als uitzendkracht tewerkstellen indien hij in de loop van de 12 maanden voorafgaand aan de aanvraag, door deze onderneming werd ontslagen."},{"id":"e32","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"bruiker zijn verbonden door een arbeidsovereenkomst voor onbepaalde tijd in de navolgende gevallen :"},{"id":"e33","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker in strijd met de bepalingen van de artikelen 5, 10 en 11, § 2 een uitzendkracht tewerkstelt of\nblijft tewerkstellen bij tijdelijke vermeerdering van werk;"}],"actor":{"text":"Employers hiring temporary workers directly and users of temporary agency workers.","evidenceIds":["e1","e2"]},"action":{"text":"Temporary work is work under an employment contract to replace a permanent worker, meet a temporary increase in work or perform exceptional work; agency work also qualifies when it aims at filling a vacancy with the intention that the user hires the agency worker permanently for that post. Art. 1 also lets artistic performances or works paid by wage for an occasional employer or user be temporary work (§ 6), and employment in a regionally recognised employment trajectory under an agency contract, after prior notice, for six months renewable by six (§ 7); § 5bis leaves the procedure, duration and numbers for the vacancy-filling reason to a generally binding National Labour Council agreement.","evidenceIds":["e1","e2","e25","e26","e27","e28"]},"conditions":[{"text":"Replacing a permanent worker covers the temporary replacement of a worker whose contract is suspended, but not a suspension for lack of work for economic reasons or for bad weather; of a worker whose contract has ended; of a person with public-law status who does not or only partly exercises the function; and of a worker who reduced working time under art. 102 of the Recovery Act of 22 January 1985, where the change was not agreed for an indefinite time.","evidenceIds":["e3","e9","e10","e11"]},{"text":"A replacement temporary worker must belong to the same occupational category (only blue-collar or white-collar).","evidenceIds":["e4","e5"]},{"text":"Procedure and duration for replacing a dismissed worker, a temporary increase in work and strike or lock-out cases are set by a generally binding National Labour Council collective agreement. The Council's own table names it: agreement no. 108 of 16 July 2013 on temporary work and temporary agency work, registered 25 July 2013 and made generally binding (the table gives the royal decree of 26 January 2014, Gazette 10 February 2014).","evidenceIds":["e6","e14"]},{"text":"Construction (PC 124 agreement of 4 December 2014, art. 12, generally binding): during temporary unemployment in the undertaking no agency workers may be used for the work normally done by the temporarily unemployed workers, and after a collective dismissal none for six months. Art. 12 refers to National Labour Council agreement no. 53 and covers any temporary unemployment, which is wider than the exclusion in art. 1 § 2, 1° of the Act (suspension for lack of work for economic reasons or for bad weather). Art. 13 of the same agreement bars a construction undertaking from employing as an agency worker a worker it dismissed in the 12 months before the request. The same agreement allows agency work at a PC 124 user in three cases only (see lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5); art. 23 of the Act, in force 9 April 2018, forbids collective-agreement provisions that impose a general ban on agency work in a sector, and how it bears on that restriction is analysed in lk-c6511ff1-f178-42db-a812-00269de912c9, not here.","evidenceIds":["e12","e13","e31","e29","e30"]},{"text":"National Labour Council agreement no. 108 (coordinated text with no. 108/2 of 24 July 2018, concluded for an indefinite period) sets the procedure and duration the Act refers to. Its art. 2 § 2, 1° repeats the exclusion of replacing a worker suspended for lack of work for economic reasons or for bad weather. For temporary work without an agency: replacing a worker dismissed with notice is limited to three months from the end of the contract (art. 3 § 1); a temporary increase in work needs the prior consent of the union delegation (art. 5 § 1); exceptional work is a list of works outside the employer's ordinary activities (art. 6 § 1) and may not exceed three months (art. 6 § 2). The further durations, the procedure without a union delegation and the agency-work rules of arts. 7 to 18 are not recorded here.","evidenceIds":["e15","e16","e17","e18","e19","e20","e24"]},{"text":"Construction under agreement no. 108, art. 11 (agency work at undertakings of Joint Committee 124): no daily agency contract can be concluded between the agency and the agency worker (§ 1), and for a temporary increase in work an agency worker may not be employed longer than six months in the same construction undertaking (§ 2). A user that employs or keeps employing an agency worker for a temporary increase in work contrary to arts. 5, 10 and 11, § 2 is bound to that worker by an open-ended employment contract, and the agency contract ends (art. 41).","evidenceIds":["e21","e22","e23","e32","e33"]}],"timing":[{"text":"The Act entered into force on 30 August 1987; the archived consolidated text is updated to 1 June 2026.","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-01ebf463cc33d7775baa532330acd88d (p-808c90888fb96b2b1e5b75f3, p-39a3c8128c903413f00bfe78).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, further National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read unless stated below. Legislation.","9 December 2026, archived texts: National Labour Council agreement no. 108 of 16 July 2013, coordinated with no. 108/2 of 24 July 2018, is archived (source nar-cao-108-temporary-work-coordinated) and was read; its arts. 1 to 6, 11 and 43 are recorded in two conditions. The saved file is the Council's coordinated text, not the Gazette publication of the binding royal decree, and it carries the Council's own commentary, which is not part of the binding text. For construction, the PC 124 collective agreement of 4 December 2014 on agency work is archived (sources pc124-agency-work-cao-2014-12-04 and pc124-agency-work-binding-2015-10-26) and allows agency work in three cases only; see proposition lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5. Art. 7 § 4 of agreement no. 108 says its section on agency replacement of a worker whose contract ended cannot be applied to agency work for Joint Committee 124 undertakings; what that means next to the three cases of the PC 124 agreement was not analysed. For Flie, a temporary or agency worker cannot be planned as replacement for crew members on economic or bad-weather temporary unemployment.","9 December 2026 follow-up: art. 12 of the PC 124 agency-work agreement and the identification of agreement no. 108 were added from archived texts.","9 December 2026, later saved texts: National Labour Council agreement no. 108/3 of 29 November 2022 is archived (source nar-cao-108-3-temporary-agency-work-2022) and was read in full. It changes only art. 34 § 1, 2° of agreement no. 108 (information on successive daily contracts) from 1 January 2023, so the provisions recorded here from the coordinated text up to no. 108/2 (arts. 1 to 6, 11 and 43) are not affected by it. The royal decree making no. 108/3 generally binding is not archived.","LR5 improvement 2026-12-11: the PC 124 art. 12 condition no longer says it matches art. 1 § 2 of the Act (art. 12 covers any temporary unemployment); added PC 124 art. 13 (no agency use of a worker dismissed in the previous 12 months), art. 23 of the Act (in force 9 April 2018) with a pointer to its analysis, agreement no. 108 art. 41 (open-ended contract with the user when the six-month construction cap is exceeded), and art. 1 §§ 5bis, 6 and 7 of the Act. Still unknown: the Joint Committee 322 agreement of 10 December 2001 is archived only as a scan without a text layer and cannot be quoted, so its bearing on these rules is not recorded; the royal decrees making agreements no. 108 and 108/2 generally binding and the royal decrees implementing §§ 6 and 7 are not archived.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: the quotations from temporary-work-act-1987 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-c488298d-5570-48e2-bc30-45b080afd54f

- inputSha256: `0f3cea36b50e967462712d6f74db304d35a68b0d060c1b5ea8f5d38715bab5bb`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-3acbd24a28a2bdcbe73d4688 (context), dimona-royal-decree-2002-recopy-2026-12/p-46ec6ae27090d7d094a5af1c (cited), dimona-royal-decree-2002-recopy-2026-12/p-ac61e8c9cd0d57003c5f7a6f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c488298d-5570-48e2-bc30-45b080afd54f","kind":"deadline","title":"Dimona working-time data may be corrected until end of the calendar day if the worker stops earlier","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-46ec6ae27090d7d094a5af1c","quote":"kunnen worden gewijzigd door de werkgever tot het einde van de kalenderdag waarop ze betrekking hebben wanneer de werknemer zijn prestaties vroeger beëindigt dan voorzien."},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-46ec6ae27090d7d094a5af1c","quote":"De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de termijn waarbinnen de werkgever zijn aangifte moet wijzigen wanneer de werknemer zijn prestaties verlengt"},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-46ec6ae27090d7d094a5af1c","quote":"De gegevens bedoeld in artikel 7, 4°, kunnen worden gewijzigd door de werkgever, tot het einde van de termijn bedoeld in artikel 21, laatste lid van de voormelde wet van 27 juni 1969."}],"actor":{"text":"Employer that declared working-time data (arts. 5bis, 6, 6°, 7/1) in the Dimona.","evidenceIds":["e1"]},"action":{"text":"May modify those working-time data until the end of the calendar day concerned when the worker ends work earlier than planned; the King sets the deadline for extensions; art. 7, 4° data may be modified until the end of the term in art. 21 of the Act of 27 June 1969.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Until the end of the calendar day to which the data relate.","evidenceIds":["e1"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Applies only to the hour-based declarations (occasional workers, agency occasional workers, art. 7/1); not a general Dimona correction rule.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-deca7c41-a81c-4364-8a62-6d92a942a210

- inputSha256: `8af6ad194116467ce77b6e20e648a5f89169b5a00ccd0e6253bd3d414c539360`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-71dd376c2bb5f7468353ed45 (context), dimona-royal-decree-2002-recopy-2026-12/p-bc2be6fcbda8be688d4cb848 (cited), dimona-royal-decree-2002-recopy-2026-12/p-3acbd24a28a2bdcbe73d4688 (context), dimona-royal-decree-2002-recopy-2026-12/p-e8ef23566071f98b5a8578c1 (context), dimona-royal-decree-2002-recopy-2026-12/p-35a907dd92427f0c86b72a36 (cited), dimona-royal-decree-2002-recopy-2026-12/p-e02fbe7f9759104c6ca3c2a8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-deca7c41-a81c-4364-8a62-6d92a942a210","kind":"deadline","title":"Dimona exit declaration due by the first working day after employment ends, unless the exit date was already declared; electronic filing","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-bc2be6fcbda8be688d4cb848","quote":"Uiterlijk de eerste werkdag die volgt op de beëindiging van de aangegeven tewerkstelling deelt de werkgever aan de instelling de volgende gegevens mee :"},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-35a907dd92427f0c86b72a36","quote":"Artikel 9 bepaalt dat de aangifte dient te gebeuren ten laatste op de werkdag die volgt op deze waarop de werknemer uit dienst treedt."},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-35a907dd92427f0c86b72a36","quote":"De aangifte van uitdiensttreding dient echter niet te worden verricht indien de werkgever de datum van de uitdiensttreding reeds heeft medegedeeld naar aanleiding van de aangifte van indiensttreding."},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-35a907dd92427f0c86b72a36","quote":"De Dimona-aangifte moet verricht worden langs elektronische weg."}],"actor":{"text":"Employer whose declared employment ends.","evidenceIds":["e1"]},"action":{"text":"Must communicate the Dimona number of the entry declaration (or identification data) and the exit date to the institution; the declaration is made electronically.","evidenceIds":["e1","e2","e4"]},"exceptions":[{"text":"No exit declaration where the exit date does not differ from the date already declared with the entry.","evidenceIds":["e3"]}],"timing":[{"text":"At the latest on the first working day after the end of the declared employment.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","Operative art. 9 (passage p-d3c39f5d951b9639cf9a23fe, neighbouring) read with the report passage. Whether 'working day' excludes Saturdays for this purpose is not verified.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-e4957e58-817e-4dd6-b01e-abfd13b62785

- inputSha256: `35c1548bf918a57cba8868e75641effdb6bf5da42482414c20f73703a3d3f987`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-7b5cedee616e6d70f2c66c19 (context), dimona-royal-decree-2002-recopy-2026-12/p-b1ea77811d44c9e2c62c3f86 (cited), dimona-royal-decree-2002-recopy-2026-12/p-4bc846c9af1845cb1018ac01 (context), dimona-royal-decree-2002-recopy-2026-12/p-7b30e2c9e38e8227f628456f (context), dimona-royal-decree-2002-recopy-2026-12/p-071a909650e11a48bed6edf4 (cited), dimona-royal-decree-2002-recopy-2026-12/p-259f507f60119ae7f872150c (context), unemployment-royal-decree-1991/p-03f9c371ff57b0670446cdde (context), unemployment-royal-decree-1991/p-fa5594792b199fce636e992f (cited), unemployment-royal-decree-1991/p-57d9ed6000c604059b6d5265 (cited), unemployment-royal-decree-1991/p-6cd4076fd47c97fcff5be809 (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-6189440733cb90049faa1a93 (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-9751d0a51633fe1f252ccadd (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-6022aee4de900ae6d242bb4b (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-a207500da48dcebe32b0579d (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ad82bdd618fcca0120e2e2fd (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-88dc21c9f1afd68c8a069119 (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ce4dbde25e4ffa6388fe6d64 (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-65314ef2051f38a3b72de3a2 (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-f02a2257cbb6323fe11f64db (context), rsz-royal-decree-1969/p-1bb61bc59121d1554434762b (context), rsz-royal-decree-1969/p-5a267ed9c0bc49212df1983b (cited), rsz-royal-decree-1969/p-ec942b7da81af09616be6777 (context), rsz-royal-decree-1969/p-e5b4ea8013efe96c543edc68 (context), rsz-royal-decree-1969/p-31eb33aa4714c070f7f2c9a4 (cited), rsz-royal-decree-1969/p-eaa01d816f871706b590a854 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e4957e58-817e-4dd6-b01e-abfd13b62785","kind":"obligation","title":"PC 124 employers give additional Dimona data: card numbers under a since-repealed unemployment provision (current status unknown) and an apprentice indication","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-b1ea77811d44c9e2c62c3f86","quote":"Artikel 5 bevat de gegevens die bijkomend moeten worden medegedeeld door de werkgevers die ressorteren onder het paritair comité voor het bouwbedrijf, waar het hun arbeiders betreft."},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-071a909650e11a48bed6edf4","quote":"Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf de volgende gegevens mee :"},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-071a909650e11a48bed6edf4","quote":"de nummers van de kaarten, bedoeld in artikel 137, § 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;"},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-071a909650e11a48bed6edf4","quote":"een aanduiding van de hoedanigheid van de werknemer, indien het gaat om personen bedoeld in artikel 4 van voormeld koninklijk besluit van 28 november 1969."},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-071a909650e11a48bed6edf4","quote":"<Ingevoegd bij KB 2005-10-14/38, art. 2; Inwerkingtreding : 01-01-2006>"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-fa5594792b199fce636e992f","quote":"(§ 4. [11 ...]11"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-57d9ed6000c604059b6d5265","quote":"(11)<KB 2024-07-09/07, art. 3, 326; Inwerkingtreding : 01-01-2025>"},{"id":"e8","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-9751d0a51633fe1f252ccadd","quote":"Koninklijk besluit tot wijziging van de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering"},{"id":"e9","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-ad82bdd618fcca0120e2e2fd","quote":"paragraaf 4 wordt opgeheven."},{"id":"e10","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"Dit besluit treedt in werking op 1 januari 2025."},{"id":"e11","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"van toepassing op de werkgevers en de werknemers in geval van tijdelijke werkloosheid tot en met 30 juni 2025"},{"id":"e12","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"de in de paragrafen 2 en 3 vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025."},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-5a267ed9c0bc49212df1983b","quote":"De toepassing van de wet wordt beperkt tot de regeling betreffende de jaarlijkse vakantie van de werknemers, wat de leerlingen betreft, en dit tot 31 december van het jaar waarin ze de leeftijd van achttien jaar bereiken."},{"id":"e14","sourceId":"rsz-royal-decree-1969","passageId":"p-31eb33aa4714c070f7f2c9a4","quote":"Koninklijk besluit tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders."}],"actor":{"text":"The employer under the Joint Committee for construction (PC 124), as named in operative art. 5, which names no narrower group of workers. The Report to the King on the original 2002 decree describes art. 5 as concerning these employers' manual workers (arbeiders); that is explanatory guidance, not the binding scope.","evidenceIds":["e2","e1"]},"action":{"text":"Per the archived Dimona text (consolidated to 31 March 2022), must communicate, together with the art. 4 data: 1° the numbers of the cards referred to in art. 137, para. 4, second subpara. of the royal decree of 25 November 1991 on unemployment; and 2° an indication of the worker's capacity where the person is one referred to in art. 4 of the royal decree of 28 November 1969, which concerns apprentices. Art. 137, para. 4 of the 1991 decree was repealed by art. 3, 4° of the royal decree of 9 July 2024, in force 1 January 2025; whether Dimona still requires item 1° since then is unknown, and the archive shows neither that the duty ended nor that it continues.","evidenceIds":["e2","e3","e4","e6","e7","e8","e9","e10","e13"]},"conditions":[{"text":"Item 2° applies only where the worker is a person referred to in art. 4 of the royal decree of 28 November 1969: apprentices (leerlingen), for whom the social-security law applies only to the annual-holiday scheme until 31 December of the year they turn 18 (archived 1969 decree, consolidated to 17 July 2026; art. 4 as replaced from 1 July 2015).","evidenceIds":["e4","e13","e14"]}],"timing":[{"text":"Current art. 5 inserted by royal decree of 14 October 2005, in force 1 January 2006.","evidenceIds":["e5"]},{"text":"The provision item 1° refers to (art. 137, para. 4 of the royal decree of 25 November 1991) is repealed by art. 3, 4° of the royal decree of 9 July 2024, in force 1 January 2025. Under art. 7, paras. 2-3 of that decree, art. 137 as it applied before that date stays applicable for temporary unemployment until 30 June 2025 where the paper-control-card conditions are met; the Minister may replace that date with one no later than 31 December 2025. The effect on the Dimona item is unknown.","evidenceIds":["e6","e7","e9","e10","e11","e12"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","The archived unemployment regulation (consolidated to 14 October 2026) shows art. 137, para. 4 repealed from 1 January 2025; its former wording, and therefore what the cards in item 1° were, is not shown in the archive. The archived Dimona text stops at 31 March 2022, so whether art. 5, 1° was amended, repealed or is still applied by RSZ/ONSS after 1 January 2025 is unknown. Art. 4 of the 1969 decree was read in its archived consolidation.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","LR5 improvement 2026-12-11: item 1° no longer stated as a current obligation; added the repeal of art. 137, para. 4 of the royal decree of 25 November 1991 by art. 3, 4° of the royal decree of 9 July 2024 (in force 1 January 2025, with the transitional rule of its art. 7) and stated that the present Dimona status of item 1° is unknown, neither ended nor continuing.","LR5 improvement 2026-12-11: item 2° now states that art. 4 of the royal decree of 28 November 1969 concerns apprentices, from the archived 1969 decree.","LR5 improvement 2026-12-11: actor aligned with operative art. 5, which names the employer under the Joint Committee for construction without restricting the data to manual workers. The Report to the King on the original 2002 art. 5 (e1: 'waar het hun arbeiders betreft') is kept as explanatory guidance only, not as the binding scope.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from unemployment-royal-decree-1991 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### dimona-royal-decree-2002-recopy-2026-12 p-13c2e4d93ac408aec5defacd (cited by lk-058db9fe-0956-4c07-ac48-2d51d3fc5964, lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 3.§ 1. Evenwel worden uit het toepassingsgebied uitgesloten :
1° [3 ...]3
2° de personen bedoeld in de artikelen 16, 16bis, [2 ...]2 (17ter, § 1er,) 17quinquies (,17 sexies) en 18 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders; <KB 2003-03-27/54, art. 2, 002; Inwerkingtreding : 01-01-2003> <KB 2005-07-03/49 art. 2, 006 ; Inwerkingtreding : 01-07-2004>
3° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>
4° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>
5° [1 [4 ...]4;]1
[1 6° [4 ...]4.]1
§ 2. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in § 1 bedoelde toepassingsgebied wijzigen.
----------
(1)<KB 2013-01-14/05, art. 2, 011; Inwerkingtreding : 01-01-2013>
(2)<W 2016-12-25/48, art. 23, 018; Inwerkingtreding : 01-01-2017>
(3)<KB 2018-05-15/05, art. 28, 020; Inwerkingtreding : 01-01-2018>
(4)<W 2018-12-21/49, art. 23, 021; Inwerkingtreding : 01-01-2020>
HOOFDSTUK II. - Gegevens op de aangifte.
Afdeling I. - Aangifte van indiensttreding.
```

### dimona-royal-decree-2002-recopy-2026-12 p-7b30e2c9e38e8227f628456f (cited by lk-058db9fe-0956-4c07-ac48-2d51d3fc5964, lk-764001e2-cfd2-473a-a933-8f079270ef98, lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 4. De werkgever deelt aan de instelling, die belast is met de inning van de socialezekerheidsbijdragen, hierna de instelling genoemd, de volgende gegevens mee :
1° het nummer waaronder de werkgever is ingeschreven bij de instelling. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn identificatienummer van de sociale zekerheid, bedoeld in artikel 1, 4° van het koninklijk besluit van 18 december 1996 houdende maatregelen met het oog op de invoering van een sociale identiteitskaart ten behoeve van alle sociaal verzekerden, met toepassing van de artikelen 38, 40, 41 en 49 van de wet van 26 juli 1996 houdende de modernisering van de sociale zekerheid en tot vrijwaring van de wettelijke pensioenstelsels of, bij ontbreken daarvan, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;
2° het identificatienummer van de sociale zekerheid van de werknemer, bedoeld in artikel 1, 4° van voormeld koninklijk besluit van 18 december 1996, of, zo dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer;
3° het nummer van de sociale identiteitskaart, bedoeld in artikel 2, derde lid, 7°, van voormeld koninklijk besluit van 18 december 1996;
4° de datum van indiensttreding van de werknemer;
5° in voorkomend geval, het nummer van het Paritair Comité waaronder de werknemer ressorteert;
6° in voorkomend geval, de datum van uitdiensttreding van de werknemer;
7° in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen.
```

### dimona-royal-decree-2002-recopy-2026-12 p-071a909650e11a48bed6edf4 (cited by lk-058db9fe-0956-4c07-ac48-2d51d3fc5964, lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 5. <Ingevoegd bij KB 2005-10-14/38, art. 2; Inwerkingtreding : 01-01-2006> Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf de volgende gegevens mee :
1° de nummers van de kaarten, bedoeld in artikel 137, § 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
2° een aanduiding van de hoedanigheid van de werknemer, indien het gaat om personen bedoeld in artikel 4 van voormeld koninklijk besluit van 28 november 1969.
```

### dimona-royal-decree-2002-recopy-2026-12 p-74df6399c1a2667dab6fe47a (context by lk-058db9fe-0956-4c07-ac48-2d51d3fc5964, lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
In de artikelen 4 tot en met 8 wordt bepaald wat wordt verstaan onder een aangifte van indiensttreding.
```

### dimona-royal-decree-2002-recopy-2026-12 p-7b5cedee616e6d70f2c66c19 (cited by lk-058db9fe-0956-4c07-ac48-2d51d3fc5964, lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Artikel 4 bevat de basisgegevens die op elke onmiddellijke aangifte van indiensttreding moeten voorkomen.
Deze gegevens wijzigen niet ten opzichte van wat in het huidige systeem reeds wordt gevraagd.
De formulering van het artikel laat het toekomstige gebruik van het uniek ondernemingsnummer toe voor de identificatie van een werkgever.
```

### dimona-royal-decree-2002-recopy-2026-12 p-b1ea77811d44c9e2c62c3f86 (cited by lk-058db9fe-0956-4c07-ac48-2d51d3fc5964, lk-314efe34-7305-40a1-a776-a3e3875e9034, lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6, lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Artikel 5 bevat de gegevens die bijkomend moeten worden medegedeeld door de werkgevers die ressorteren onder het paritair comité voor het bouwbedrijf, waar het hun arbeiders betreft.
```

### temporary-work-act-1987-recopy-2026-12 p-ba20600c9b24bbc92ae04aa0 (cited by lk-24ca045a-49c6-4a52-8e8b-182f70caabc7; excerpt; retrieve the complete passage with source.passages)

```text
Art. 4.(§ 1.) Deze overeenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt. <W 2007-06-03/81, art. 8, 014; Inwerkingtreding : 02-08-2007>
De reden, alsmede in voorkomend geval, de duur van de overeenkomst en de reden van de vervanging moeten in de bij het eerste lid bedoelde overeenkomst worden opgenomen. [2 Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd.]2
Bij ontstentenis van een geschrift overeenkomstig het eerste en tweede lid, gelden voor deze overeenkomst uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de werknemer echter binnen zeven dagen na de indiensttreding zonder opzegging noch vergoeding een einde maken aan de overeenkomst.
(§ 2. De arbeidsovereenkomst voor uitvoering van tijdelijke arbeid ondertekend met behulp van de elektronische handtekening die wordt gecreëerd door de elektronische identiteitskaart of door middel van een elektronische handtekening die voldoet aan dezelfde veiligheidswaarborgen als de elektronische handtekening die door de elektronische identiteitskaart wordt gecreëerd, wordt gelijkgesteld met de papieren arbeidsovereenkomst voor uitvoering van tijdelijke arbeid ondertekend door middel van een handgeschreven handtekening.
De Koning kan bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad bepalen aan welke veiligheidswaarborgen andere systemen van elektronische handtekening dan de elektronische handtekening die door de elektronische identiteitskaart wordt gecreëerd dienen te voldoen.
Alle aanbieders van een systeem voor het gebruik van de elektronische handtekening kunnen door het Beheerscomité van de Kruispuntbank voor Sociale Zekerheid laten vaststellen dat hun systeem beantwoordt aan de voorwaarden gesteld door het in het vorige lid genoemd koninklijk besluit. Een lijst van aanbieders van een systeem voor het gebruik van de elektronische handtekening die hun vrijwillige aangifte voor een opname op deze lijst hebben gedaan en wier aangifte aanvaard is wordt door het Beheerscomité van de Kruispuntbank voor Sociale Zekerheid opgemaakt en ter bekrachtiging doorgestuurd naar de minister die Werk onder zijn bevoegdheid heeft. Indien de minister die Werk onder zijn bevoegdheid heeft, geen opmerkingen formuleert binnen een termijn van vijftien dagen te rekenen vanaf de datum van het versturen van de lijst, wordt ze als bekrachtigd beschouwd. De lijst wordt bekendgemaakt op de website van de Kruispuntbank voor Sociale Zekerheid.
Voor de toepassing van deze paragraaf worden verstaan onder :
1° " aanbieder van een systeem voor het gebruik van een elektronische handtekening " : elke natuurlijke of rechtspersoon die een systeem voor het gebruik van de elekt
[... 1881 characters]
er 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken en de werkgever niet beschikt over een eigen elektronisch opgeslagen exemplaar van dezelfde arbeidsovereenkomst dat onmiddellijk kan worden voorgelegd, dan moet de werkgever onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan de door de Koning aangewezen ambtenaren kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, § 1, 17°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Voor de toepassing van deze paragraaf wordt onder " verlener van een elektronische archiveringsdienst " verstaan : elke natuurlijke of rechtspersoon die, op verzoek van de werkgever, een dienst verleent in verband met het bewaren van elektronische gegevens, waarbij het bewaren van die elektronische gegevens een essentieel element uitmaakt van de aangeboden dienst.
De verlener van een elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake het verlenen van diensten [1 van gekwalificeerde elektronische archivering die gesteld worden door boek XII, titel 2, van het Wetboek van economisch recht]1.) <W 2007-06-03/81, art. 8, 014; Inwerkingtreding : 02-08-2007>
----------
(1)<W 2016-07-21/40, art. 38, 026; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
(2)<W 2022-10-07/09, art. 11, 032; Inwerkingtreding : 10-11-2022>
```

### temporary-work-act-1987-recopy-2026-12 p-e0b391030540aa808bfc3c8d (cited by lk-24ca045a-49c6-4a52-8e8b-182f70caabc7)

```text
Art. 5.Behoudens strijdige overeenkomst worden de eerste drie arbeidsdagen als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst beëindigen, zonder opzegging noch vergoeding.
[2 De overeenkomst bedoeld in het eerste lid kan een afwijkende proeftijd voorzien op voorwaarde dat de duur van de overeengekomen proeftijd in verhouding staat tot de verwachte duur van de overeenkomst en de aard van het werk.]2
[1 Ingeval een uitzendkracht, via opeenvolgende arbeidsovereenkomsten voor uitzendarbeid, in dezelfde functie [2 ...]2 en bij dezelfde gebruiker tewerkgesteld wordt, zijn opeenvolgende proeftermijnen verboden.]1
[2 Wanneer een werknemer via opeenvolgende arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 74, 019; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 24, 032; Inwerkingtreding : 10-11-2022>
```

### temporary-work-act-1987-recopy-2026-12 p-d3bf8d3e6aeba27b4bbdac5e (cited by lk-24ca045a-49c6-4a52-8e8b-182f70caabc7)

```text
Art. 6. De bepalingen van dit hoofdstuk zijn niet van toepassing op de arbeidsovereenkomst die de uitvoering van de bij artikel 1 bedoelde tijdelijke arbeid tot doel heeft wanneer de partijen overeenkomen toepassing te maken van de algemene regelingen ingesteld door andere wetten inzake arbeidsovereenkomsten.
HOOFDSTUK II. - Reglementering van de uitzendarbeid.
Afdeling 1. - Arbeidsovereenkomst voor uitzendarbeid.
```

### temporary-work-act-1987-recopy-2026-12 p-526a541b0af27172ebb57bf7 (context by lk-24ca045a-49c6-4a52-8e8b-182f70caabc7)

```text
Art. 7. Voor de toepassing van deze wet, wordt verstaan onder :
1° uitzendbureau : de onderneming waarvan de activiteit erin bestaat uitzendkrachten in dienst te nemen om hen ter beschikking van gebruikers te stellen met het oog op de uitvoering van een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid;
2° arbeidsovereenkomst voor uitzendarbeid : de overeenkomst waarbij een uitzendkracht zich tegenover een uitzendbureau verbindt om, tegen loon, een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid bij een gebruiker te verrichten;
3° uitzendkracht : de werknemer die zich door een arbeidsovereenkomst voor uitzendarbeid verbindt om ter beschikking van één of meer gebruikers te worden gesteld.
```

### temporary-work-act-1987-recopy-2026-12 p-e2c6661cf82ab083d844f97b (cited by lk-24ca045a-49c6-4a52-8e8b-182f70caabc7)

```text
Art. 8.[1 § 1. Geen bewijs wordt toegelaten tegen het vermoeden dat de overeenkomst bedoeld onder artikel 7, 2°, een arbeidsovereenkomst is.
De bepalingen van de artikelen 2, 3 en 5 zijn van toepassing op de arbeidsovereenkomst voor uitzendarbeid.
§ 2.[2 ...]2
De arbeidsovereenkomst voor uitzendarbeid moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt.
Voor de toepassing van [2 het eerste lid]2 wordt de elektronisch ondertekende overeenkomst beschouwd als een schriftelijke overeenkomst, op voorwaarde dat de elektronische ondertekening gebeurt :
- door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel, bedoeld in respectievelijk artikel 3.12. en 3.27. van Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG,
- of door een andere elektronische handtekening die toelaat de identiteit van de partijen, hun instemming met de inhoud van de overeenkomst en het behoud van de integriteit van die overeenkomst te verzekeren. In geval van betwisting is het aan het uitzendbureau om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert.
§ 3. Bij ontstentenis van een geschrift overeenkomstig de bepalingen van paragraaf 2 gelden voor de arbeidsovereenkomst voor uitzendarbeid uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de uitzendkracht echter binnen zeven dagen na de indiensttreding, zonder opzegging noch vergoeding, een einde maken aan de overeenkomst.
Het vorige lid is evenwel niet van toepassing wanneer de volgende voorwaarden cumulatief vervuld zijn:
1° [2 ...]2
2° het uitzendbureau heeft voorafgaand aan de indiensttreding een ontwerp van elektronische arbeidsovereenkomst ter ondertekening toegezonden aan de uitzendkracht, doch de uitzendkracht heeft dat ontwerp van elektronische arbeidsovereenkomst niet ondertekend uiterlijk op het tijdstip waarop hij in dienst treedt;
3° de uitzendkracht heeft zijn arbeidsprestaties bij de gebruiker aangevat op het tijdstip zoals bepaald in het ontwerp van arbeidsovereenkomst als bedoeld in de bepaling onder 2°;
4° het uitzendbureau heeft de indiensttreding van de uitzendkracht aangegeven, in overeenstemming met het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling en met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, uiterlijk op het tijdstip waarop de uitzendkracht zijn arbeidsprestaties bij de gebruiker heeft aangevat.
§ 4. Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid wordt opgeslagen bij een verlener van een elektronische archiveringsdienst die of bij een uitzendbureau dat voor eigen rekening dergelijke dienst verleent. Deze elektronische opslag is kosteloos in hoofde van de uitzendkracht en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het einde van de arbeidsovereenkomst voor uitzendarbeid is verstreken. De toegang van de uitzendkracht tot het bewaarde exemplaar wordt op elk moment gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst of het uitzendbureau aan de uitzendkracht, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid.
Wanneer de uitzendkracht dit wenst, maakt de verlener van de elektronische archiveringsdienst of het uitzendbureau dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken, dan moet het uitzendbureau onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan hen kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, § 1, 17°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, of bij haarzelf.
Voor de toepassing van deze paragraaf wordt onder "elektronische archiveringsdienst" verstaan: een dienst zoals bepaald bij artikel I.18.17° en 18°, van het Wetboek van economisch recht.
De elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake gekwalificeerde elektronische archivering die vastgesteld worden door boek XII, titel 2, van het Wetboek van economisch recht.]1
----------
(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>
```

### temporary-work-act-1987-recopy-2026-12 p-f4404edfb00680ee60e748e6 (cited by lk-24ca045a-49c6-4a52-8e8b-182f70caabc7)

```text
(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>
```

### temporary-work-act-1987-recopy-2026-12 p-a623cfed67fe2aa4855f623c (context by lk-24ca045a-49c6-4a52-8e8b-182f70caabc7)

```text
Art. 3. Wanneer de partijen, met inachtneming van de bepalingen van dit hoofdstuk, opeenvolgende arbeidsovereenkomsten sluiten voor de uitvoering van tijdelijke arbeid in de zin van deze wet, worden zij niet verondersteld een overeenkomst voor onbepaalde tijd te hebben aangegaan.
```

### temporary-work-act-1987-recopy-2026-12 p-f31e0476c3561a4cfde205b0 (context by lk-24ca045a-49c6-4a52-8e8b-182f70caabc7)

```text
Art. 8bis. [1 Opeenvolgende dagcontracten voor uitzendarbeid bij eenzelfde gebruiker zijn toegestaan voor zover de nood aan flexibiliteit voor het gebruik van dergelijke opeenvolgende dagcontracten kan worden aangetoond door de gebruiker. De nadere regels en voorwaarden waaronder de gebruiker de nood aan flexibiliteit kan aantonen worden bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.
Wanneer de gebruiker de nood aan flexibiliteit niet kan aantonen overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid, is het uitzendbureau aan de uitzendkracht die werd tewerkgesteld met opeenvolgende dagcontracten voor uitzendarbeid behalve het loon ook een vergoeding verschuldigd die overeenstemt met het loon dat had moeten worden betaald indien een arbeidsovereenkomst voor uitzendarbeid van twee weken zou zijn gesloten.
Onder opeenvolgende dagcontracten voor uitzendarbeid wordt verstaan de arbeidsovereenkomsten voor uitzendarbeid bij eenzelfde gebruiker die elk een looptijd van 24 uur niet overschrijden en die elkaar onmiddellijk opvolgen of hooguit gescheiden worden door een feestdag of door de gewone inactiviteitsdagen die binnen de onderneming van de gebruiker gelden voor de categorie van werknemers waartoe de uitzendkracht behoort.]1
----------
(1)<Ingevoegd bij W 2013-06-26/04, art. 3, 018; Inwerkingtreding : 01-09-2013>
```

### temporary-work-act-1987-recopy-2026-12 p-74deed30c992bece48b4a3a3 (context by lk-306decd4-8f1a-4c7a-ab60-de96a42862e9)

```text
Art. 31.§ 1. Verboden is de activiteit die buiten de in de hoofdstukken I en II voorgeschreven regels, door een natuurlijke persoon of een rechtspersoon wordt uitgeoefend om door hen in dienst genomen werknemers ter beschikking te stellen van derden die deze werknemers gebruiken en over hen enig gedeelte van het gezag uitoefenen dat normaal aan de werkgever toekomt, (...). <W 1998-02-13/32, art. 71, 007; Inwerkingtreding : 01-03-1998>
[1 Geldt voor de toepassing van dit artikel evenwel niet als de uitoefening van enig gedeelte van het werkgeversgezag door de derde, het naleven door deze derde van de verplichtingen die op hem rusten inzake het welzijn op het werk.]1
[1 Geldt voor de toepassing van dit artikel evenmin als de uitoefening van enig gedeelte van het werkgeversgezag door de derde, de instructies die door de derde worden gegeven aan de werknemers van de werkgever in uitvoering van een geschreven overeenkomst tussen de derde en de werkgever, op voorwaarde dat in deze geschreven overeenkomst uitdrukkelijk en gedetailleerd is bepaald welke instructies precies door de derde kunnen worden gegeven aan de werknemers van de werkgever, dat dit instructierecht van de derde het werkgeversgezag van de werkgever op geen enkele wijze uitholt en dat de feitelijke uitvoering van deze overeenkomst tussen de derde en de werkgever volledig overeenstemt met de uitdrukkelijke bepalingen van voormelde geschreven overeenkomst.
Geldt voor de toepassing van dit artikel daarentegen wel als de uitoefening van enig gedeelte van het werkgeversgezag door de derde, eender welke instructie, andere dan deze bepaald in het tweede lid, die gegeven wordt hetzij zonder dat er tussen de derde en de werkgever een geschreven overeenkomst bestaat, hetzij wanneer de tussen de derde en de werkgever gesloten geschreven overeenkomst niet voldoet aan de in het voorgaande lid bepaalde vereisten, hetzij wanneer de feitelijke uitvoering van de tussen de derde en de werkgever gesloten geschreven overeenkomst niet overeenstemt met de in deze overeenkomst opgenomen uitdrukkelijke bepalingen.
Wanneer, overeenkomstig de bepalingen van het derde lid, tussen een derde en een werkgever een overeenkomst wordt afgesloten waarin wordt bepaald welke instructies in uitvoering van die overeenkomst door de derde kunnen worden gegeven aan de werknemers van de werkgever, brengt de derde onverwijld zijn ondernemingsraad op de hoogte van het bestaan van deze overeenkomst. De derde bezorgt vervolgens aan de leden van zijn ondernemingsraad die hierom verzoeken een afschrift van het gedeelte van de voormelde overeenkomst waarin de instructies zijn bepaald die door de derde aan de werknemers van de werkgever kunnen worden gegeven. Wanneer de derde, na hiertoe een verzoek te hebben ontvangen, weigert om het bedoelde afschrift van de overeenkomst over te maken, wordt een geschreven overeenkomst voor de toepassing van dit artikel geacht niet te bestaan. Bij ontstentenis van ondernemingsraad wordt de in dit lid bedoelde informatie verstrekt aan het comité voor preventie en bescherming op het werk en, bij ontstentenis hiervan, aan de leden van de vakbondsafvaardiging. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de procedure volgens dewelke de in dit lid bepaalde informatieverplichtingen worden nageleefd.]1
§ 2. De overeenkomst waarbij een werknemer in dienst werd genomen om ter beschikking te worden gesteld van een gebruiker in strijd met de bepaling van § 1, is nietig vanaf het begin der uitvoering van de arbeid bij laatstgenoemde.
§ 3. Wanneer een gebruiker arbeid laat uitvoeren door werknemers die te zijner beschikking werden gesteld in strijd met de bepaling van § 1, worden die gebruiker en die werknemers beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd vanaf het begin der uitvoering van de arbeid.
De werknemers kunnen evenwel de overeenkomst beëindigen zonder opzegging, noch vergoeding. Van dit recht kunnen zij gebruik maken tot op de datum waarop zij normaal niet meer ter beschikking van de gebruiker zouden zijn gesteld.
§ 4. De gebruiker en de persoon die werknemers ter beschikking stelt van de gebruiker in strijd met de bepaling van § 1, zijn hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die uit de bij § 3 bedoelde overeenkomst voortvloeien.
----------
(1)<W 2012-12-27/06, art. 21, 017; Inwerkingtreding : 10-01-2013>
```

### temporary-work-act-1987-recopy-2026-12 p-dc5cfe930ce3c27fa8ff9673 (cited by lk-306decd4-8f1a-4c7a-ab60-de96a42862e9, lk-a1937daa-f687-42d0-a662-ea1e46788ed1)

```text
Art. 32.§ 1. (In afwijking van artikel 31 kan een werkgever, naast zijn gewone activiteit(en), zijn vaste werknemers voor een beperkte tijd ter beschikking stellen van een gebruiker als hij vooraf de toestemming van de door de Koning aangewezen ambtenaar heeft verkregen.) (Een collectieve arbeidsovereenkomst gesloten in de schoot van de Nationale Arbeidsraad kan het begrip beperkte tijd preciseren). <W 1998-02-13/32, art. 72, 007; Inwerkingtreding : 01-03-1998> <W 2000-08-12/62, art. 182, 1°, 009; Inwerkingtreding : 10-09-2000>
De voorafgaande toestemming bedoeld in het eerste lid is echter niet vereist wanneer een vaste werknemer die met zijn werkgever verbonden blijkt krachtens zijn oorspronkelijke arbeidsovereenkomst, uitzonderlijk ter beschikking wordt gesteld van een gebruiker :
a) in het kader van de samenwerking tussen de ondernemingen van eenzelfde economische en financiële entiteit;
b) met het oog op de kortstondige uitvoering van gespecialiseerde opdrachten die een bijzondere beroepsbekwaamheid vereisen; (een collectieve arbeidsovereenkomst gesloten in de schoot van de Nationale Arbeidsraad kan de begrippen kortstondige uitvoering en gespecialiseerde opdrachten die een bijzondere beroepsbekwaamheid vereisen, preciseren). <W 2000-08-12/62, art. 182, 2°, 009; Inwerkingtreding : 10-09-2000>
In die gevallen verwittigt de gebruiker minstens 24 uren vooraf de door de Koning aangewezen ambtenaar.
(De beperkte duur van de terbeschikkingstelling van werknemers is niet vereist wanneer het mindervalide werknemers betreft die zijn tewerkgesteld door een beschermde werkplaats die erkend is op grond van de reglementering betreffende de sociale reclassering van de mindervaliden.) <W 1998-02-13/32, art. 72, 007; Inwerkingtreding : 01-03-1998>
§ 2. De voorwaarden en de duur van de periode van het in § 1 bedoelde ter beschikking stellen moeten worden vastgelegd in een geschrift ondertekend door de werkgever, de gebruiker en de werknemer. Het geschreven akkoord van de werknemer is evenwel niet vereist wanneer de stilzwijgende toestemming een gewoonte is in de bedrijfstak waar de werknemer wordt tewerkgesteld.
Dit geschrift moet worden opgesteld vóór het begin van het ter beschikking stellen.
§ 3. De bij § 1 bedoelde toestemming wordt enkel verleend na akkoord tussen de gebruiker en de vakbondsafvaardiging van het personeel van zijn onderneming of, bij ontstentenis van die afvaardiging, de werknemersorganisaties die zijn vertegenwoordigd in het paritair comité waaronder zijn onderneming ressorteert. In geval van onenigheid bij de vakbondsafvaardiging kan dit akkoord verleend worden door het bevoegd paritair comité.
§ 4. De overeenkomst die de werknemer met zijn werkgever verbindt, blijft gelden tijdens de periode van het in § 1 bedoelde ter beschikking stellen; de gebruiker wordt echter hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die daaruit volgen.
(De verplichtingen bedoeld bij artikel 19, eerste en tweede lid, zijn eveneens van toepassing in geval van de terbeschikkingstelling van een werknemer ten behoeve van een gebruiker.) <W 1998-02-13/32, art. 72, 007; Inwerkingtreding : 01-03-1998>
In geen geval mogen die lonen, vergoedingen en voordelen lager zijn dan die welke de werknemers ontvangen die dezelfde functies in de onderneming van de gebruiker uitoefenen.
Wanneer evenwel het vierde lid van § 1 wordt toegepast, stelt de door de Koning aangewezen ambtenaar de lonen, vergoedingen en voordelen vast welke aan de betrokken minder-valide werknemers worden uitgekeerd; het loon mag in geen geval minder bedragen dan het minimum dat is vastgesteld ter uitvoering van artikel 23 van de wet van 16 april 1963 betreffende de sociale reclassering van de minder-validen.
[1 § 5. Wanneer arbeidsprestaties moeten worden verricht in Zwitserland of in een andere lidstaat van de Europese Economische Ruimte dan België door een werknemer die, overeenkomstig paragraaf 1, ter beschikking werd gesteld van een in België gevestigde gebruiker, dan moet de gebruiker de werkgever van de werknemer, voorafgaand aan de uitvoering van de arbeidsprestaties, via geschrift op papier of op elektronische wijze, meedelen in welke andere staat of staten dan België deze arbeidsprestaties zullen worden verricht.
[2 ...]2]1
----------
(1)<W 2020-06-12/05, art. 15, 030; Inwerkingtreding : 30-07-2020>
(2)<W 2022-06-19/01, art. 26, 031; Inwerkingtreding : 11-07-2022>
```

### temporary-work-act-1987-recopy-2026-12 p-1c162a9192154bf61bd1d1b8 (cited by lk-306decd4-8f1a-4c7a-ab60-de96a42862e9, lk-a1937daa-f687-42d0-a662-ea1e46788ed1; excerpt; retrieve the complete passage with source.passages)

```text
Art. 32bis.<ingevoegd bij W 2005-12-23/30, art. 56 ; Inwerkingtreding : 01-08-2006> § 1. In afwijking van artikel 31 kan een werkgever door hem tewerkgestelde werknemers voor een beperkte tijd ter beschikking stellen van een gebruiker in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt. De Koning kan het begrip beperkte tijd preciseren.
§ 2. De werknemers die in het kader van § 1 ter beschikking kunnen worden gesteld ten behoeve van gebruikers zijn niet-werkende werkzoekenden of leefloontrekkers die in het kader van vermeld tewerkstellingstraject worden aangeworven door de werkgever. De Koning kan de doelgroepen wijzigen na overleg in de Ministerraad. De arbeidsovereenkomst tussen de werkgever en de werknemer die ter beschikking zal worden gesteld moet schriftelijk worden vastgesteld voor het ogenblik waarop de uitvoering van deze overeenkomst een aanvang neemt. In de overeenkomst moet worden verduidelijkt dat zij gesloten wordt met het oog op het ter beschikking stellen van de werknemers ten behoeve van gebruikers.
§ 3. De gebruiker die arbeid laat uitvoeren door werknemers die te zijner beschikking worden gesteld, verwittigt minstens 24 uren voorafgaand aan de terbeschikkingstelling de door de Koning aangewezen ambtenaar en stelt tevens de vakbondsafvaardiging hiervan in kennis. Bij ontstentenis van die afvaardiging stelt de gebruiker de werknemersorganisaties in kennis die zijn vertegenwoordigd in het paritair comité waaronder zijn onderneming ressorteert. De gebruiker mag de ter beschikking gestelde werknemers niet inschakelen ter vervanging van werknemers die hij in dienst heeft.
§ 4. Gedurende de periode waarin de werknemer ter beschikking van de gebruiker wordt gesteld is de gebruiker verantwoordelijk voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid, die gelden op de plaats van het werk zoals bedoeld bij artikel 19.
§ 5. De voorwaarden en de duur van de terbeschikkingstelling evenals de aard van de opdracht moeten worden vastgesteld in een geschrift, goedgekeurd door de gewestelijke bemiddelingsdienst en ondertekend door de werkgever, de gebruiker en de werknemer nog voor het begin van de terbeschikkingstelling.
§ 6. De overeenkomst die de werknemer met zijn werkgever verbindt, blijft gelden, tijdens de periode van het in § 1 bedoelde ter beschikking stellen; de gebruiker wordt echter hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die daaruit volgen. In geen geval mogen die lonen, vergoedingen en voordelen lager zijn dan die welke de werknemers ontvangen die dezelfde functies in de onderneming van de gebruiker uitoefenen.
§ 7. Wanneer een gebruiker arbeid laat uitvoeren door werknemers die te zijner beschikking werden gesteld in strijd met de bepalingen van dit artikel, worden die gebruiker en die werknemers beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd vanaf het begin der uitvoering van de arbeid. De werknemers kunnen evenwel de overeenkomst beëindigen zonder opzegging, noch vergoeding. Van dit recht kunnen zij gebruik maken tot op de datum waarop zij normaal niet meer ter beschikking van de gebruiker zouden zijn gesteld.
De gebruiker en de persoon die werknemers ter beschikking stelt van de gebruiker in strijd met de bepalingen van dit artikel, zijn hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die uit de in het eerste lid van deze paragraaf bedoelde overeenkomst voortvloeien.
[1 § 8. Wanneer arbeidsprestaties moeten worden verricht in Zwitserland of in een andere lidstaat van de Europese Economische Ruimte dan België door een werknemer die, overeenkomstig paragraaf 1, ter beschikking werd gesteld van een in België gevestigde gebruiker, dan moet de gebruiker de werkgever van de werknemer, voorafgaand aan de uitvoering van de arbeidsprestaties, via geschrift op papier of op elektronische wijze, meedelen in welke andere staat of staten dan België deze arbeidsprestaties zullen worden verricht.
[2 ...]2]1
----------
(1)<W 2020-06-12/05, art. 16, 030; Inwerkingtreding : 30-07-2020>
(2)<W 2022-06-19/01, art. 27, 031; Inwerkingtreding : 11-07-2022>
Art. 32bis_DUITSTALIGE_GEMEENSCHAP.
<ingevoegd bij W 2005-12-23/30, art. 56 ; Inwerkingtreding : 01-08-2006> § 1. [1 In afwijking van artikel 31 kan een werkgever door hem tewerkgestelde werknemers voor een beperkte tijd ter beschikking stellen van een gebruiker in het kader van een tewerkstellingstraject erkend door de [4 door de Regering bepaalde dienst]4. De Regering kan het begrip "voor een beperkte tijd" preciseren.]1
§ 2. De werknemers die in het kader van § 1 ter beschikking kunnen worden gesteld ten behoeve van gebruikers zijn niet-werkende werkzoekenden of leefloontrekkers die in het kader van vermeld tewerkstellingstraject worden aangeworven door de werkgever. [1 De Regering kan de doelgroepen wijzigen.]1 De arbeidsovereenkomst tussen de werkgever en de werknemer die ter beschikking zal worden gestel
[... 1952 characters after]
```

### dimona-royal-decree-2002-recopy-2026-12 p-259f507f60119ae7f872150c (context by lk-314efe34-7305-40a1-a776-a3e3875e9034, lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 5bis.[1 § 1. [2 Voor de toepassing van dit besluit wordt verstaan onder gelegenheidswerknemers, de werknemers bedoeld bij [3 artikel 2/4 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en bij]3 artikel 8bis en artikel 31ter, eerste lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]2
§ 2. De werkgever die ressorteert onder het Paritair Comité [3 voor het tuinbouwbedrijf, het paritair comité voor de landbouw, het paritair comité voor de begrafenisondernemingen]3 of onder het paritair comité voor de uitzendarbeid, deelt, voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1° het tijdstip van het begin van de prestatie;
2° het tijdstip van het einde van de prestatie.
§ 3. [2 De werkgever die ressorteert onder het Paritair Comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het Paritair Comité voor het hotelbedrijf, deelt, voor de gelegenheidswerknemers zoals bedoeld in artikel 31ter van het koninklijk besluit van 28 november 1969, die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1° ofwel het tijdstip van het begin van de prestatie en het tijdstip van het einde van de prestatie;
2° ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok.
Een dagblok stemt overeen met prestaties van 6 uur en meer.
De werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid en die gelegenheidswerknemers tewerkstelt bij een gebruiker die ressorteert onder het paritair comité voor het hotelbedrijf, moet het ondernemingsnummer en het Paritair Comité van de gebruiker vermelden.]2 ]1
[3 § 4. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren.]3
----------
(1)<KB 2007-04-30/42, art. 5, 008; Inwerkingtreding : 01-07-2007>
(2)<KB 2013-11-12/06, art. 6, 013; Inwerkingtreding : 01-10-2013>
(3)<W 2018-12-21/49, art. 50, 021; Inwerkingtreding : 01-04-2019>
```

### dimona-royal-decree-2002-recopy-2026-12 p-c853d16bdc6bb72302deda07 (cited by lk-314efe34-7305-40a1-a776-a3e3875e9034, lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6)

```text
Art. 6.[1 § 1.]1 Samen met de gegevens opgesomd in de artikelen 4 en 5 deelt de werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid de volgende gegevens mee :
1° de datum van aanvang van tewerkstelling bij de gebruiker;
2° de datum van het einde van de tewerkstelling bij de gebruiker;
3° het nummer waaronder de gebruiker is ingeschreven bij de instelling. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;
4° het nummer van het Paritair Comité voor de uitzendarbeid;
5° in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen.
(6° per dag, indien de uitzendkracht is tewerkgesteld als gelegenheidswerknemer bij een gebruiker die ressorteert onder het paritair comité van het hotelbedrijf, de landbouw of het tuinbouwbedrijf :
1° het tijdstip van het begin van de prestaties;
2° het tijdstip van het einde van de prestaties.) <KB 2005-10-14/38, art. 3, 007; Inwerkingtreding : 01-07-2006>
[1 § 2. In afwijking van paragraaf 1 deelt de werkgever die onder het Paritair Comité voor uitzendarbeid valt en die een werknemer aanwerft met een overeenkomst voor onbepaalde duur met toepassing van artikel 8ter van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laatste op het moment waarop de werknemer zijn prestaties aanvat, de in artikel 4 en 5 opgesomde gegevens mee.
Voor uitzendopdrachten toevertrouwd aan een werknemer met een overeenkomst voor onbepaalde duur deelt de werkgever het identificatienummer van de werknemer, bedoeld in artikel 8 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, of, indien dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer mee, evenals de in § 1 opgesomde gegevens, met uitzondering van de gegevens die reeds in het bezit zijn van de instelling die de bijdragen int.]1
----------
(1)<W 2017-09-30/01, art. 42, 019; Inwerkingtreding : 16-10-2017>
```

### dimona-royal-decree-2002-recopy-2026-12 p-43466fcadae227899e930923 (cited by lk-314efe34-7305-40a1-a776-a3e3875e9034, lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6)

```text
Art. 7.Samen met de gegevens opgesomd in de artikelen 4 tot en met 6, deelt de werkgever voor de personen, bedoeld in artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de volgende gegevens mee :
1° een aanduiding van de hoedanigheid van student;
2° het adres van de plaats van de uitvoering van de overeenkomst, indien dit adres verschilt van (het adres van de maatschappelijke zetel van de werkgever dat in de Kruispuntbank van Ondernemingen wordt ingeschreven); <KB 2005-10-14/38, art. 4, 007; Inwerkingtreding : 01-07-2006>
3° de datum van het einde van de uitvoering van de overeenkomst.
[2 4° ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17bis van voormeld koninklijk besluit van 28 november 1969, waarop de student zal worden tewerkgesteld.]2
----------
(1)<W 2011-07-28/07, art. 3, 010; Inwerkingtreding : 01-01-2012>
(2)<W 2016-12-01/13, art. 2,1°, 016; Inwerkingtreding : 01-12-2016>
```

### dimona-royal-decree-2002-recopy-2026-12 p-4bc846c9af1845cb1018ac01 (cited by lk-314efe34-7305-40a1-a776-a3e3875e9034, lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6, lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Artikel 6 stelt een set van gegevens vast die, samen met de basisgegevens, moeten worden medegedeeld door werkgevers uit de uitzendsector.
De gegevens opgesomd in artikel 7 moeten enkel worden opgegeven indien het een aangifte van een student betreft. De melding van het adres van de plaats van tewerkstelling laat toe dat een kopie van de arbeidsovereenkomst voor studenten niet langer moet worden opgestuurd naar de inspectiediensten.
```

### dimona-royal-decree-2002-recopy-2026-12 p-e8ef23566071f98b5a8578c1 (context by lk-314efe34-7305-40a1-a776-a3e3875e9034, lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6, lk-deca7c41-a81c-4364-8a62-6d92a942a210)

```text
Artikel 8 stelt het principe vast dat de aangifte moet worden ingediend uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat.
De aangifte van een uitdiensttreding wordt beschreven in een volgende afdeling.
```

### dimona-royal-decree-2002-recopy-2026-12 p-f48006e290af3d316467fcbf (context by lk-371f255e-45f2-42fe-afd7-792b08a1b634)

```text
Art. 10. Na ontvangst van de aangifte van indiensttreding, bedoeld in de artikelen 4 tot en met 8, deelt de instelling onmiddellijk een Dimona-nummer mee aan de werkgever.
```

### dimona-royal-decree-2002-recopy-2026-12 p-c4683509efbd2f7a14b3bff5 (cited by lk-371f255e-45f2-42fe-afd7-792b08a1b634)

```text
Art. 11. Uiterlijk tien werkdagen na ontvangst van de aangifte wordt door de instelling een bericht opgesteld met het nummer, bedoeld in artikel 10, en met de geregistreerde gegevens.
Indien de werkgever de in dit bericht vermelde gegevens niet betwist binnen vijf werkdagen na de toezending van het bericht, worden deze definitief, behoudens materiële vergissing, en gelden zij als bewijs van de aangifte.
De berichten worden aan de werkgever ter beschikking gesteld in de vorm en volgens de nadere regelen bepaald door de instelling.
HOOFDSTUK IV. - Toezicht.
```

### dimona-royal-decree-2002-recopy-2026-12 p-4d4631a2ca2e563c7240151e (context by lk-371f255e-45f2-42fe-afd7-792b08a1b634)

```text
Art. 12. [1 De inbreuken op de bepalingen van dit koninklijk besluit en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van dit koninklijk besluit en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 96, 009; Inwerkingtreding : 01-07-2011>
HOOFDSTUK IVbis. - <Ingevoegd bij W 2002-12-24/31, 205art. ; Inwerkingtreding : 01-01-2003> Strafbepalingen.
```

### dimona-royal-decree-2002-recopy-2026-12 p-2ab64161192e2c7cd12e682d (context by lk-3b3d3879-f11b-4cae-9537-3b8110b1e1c6, lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 7/1. [1 De werkgever die flexi-jobwerknemers tewerkstelt als bedoeld in artikel 3, 3°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, deelt voor deze werknemers per kwartaal dat vervat is in de duurtijd van de arbeidsovereenkomst, de gegevens mee opgesomd in artikel 4, aangevuld met de hoedanigheid van flexi-jobwerknemer.
Gaat het om een arbeidsovereenkomst van bepaalde duur die mondeling wordt gesloten, dan worden de gegevens opgesomd in artikel 4 meegedeeld per dag, aangevuld met de hoedanigheid van flexi-jobwerknemer en het tijdstip van het begin en einde van de prestatie.]1
----------
(1)<Ingevoegd bij W 2015-11-16/05, art. 23, 015; Inwerkingtreding : 01-12-2015>
```

### dimona-royal-decree-2002-recopy-2026-12 p-4a0d41b744b731813a52d157 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het koninklijk besluit dat U ter ondertekening wordt voorgelegd, beoogt de veralgemening van de Onmiddellijke Aangifte van Tewerkstelling zoals deze werd ingevoerd door middel van twee Koninklijke Besluiten :
1. het Koninklijk Besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, dat de onmiddellijke aangifte invoerde voor de bouwsector en de sector van het personenvervoer;
2. het Koninklijk Besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
Oorspronkelijk was de Dimona-aangifte slechts verplicht voor bepaalde werknemers binnen deze sectoren.
Het initiële toepassingsgebied van de Dimona-aangifte werd inmiddels geleidelijk verder uitgebreid, zodat de aangifte nu bestaat voor alle werknemers in de bouwsector, de sector van het vervoer, en de uitzendsector, en voor de werknemers die in dienst zijn van werkgevers die op vrijwillige basis in het systeem ingestapt zijn.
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

### dimona-royal-decree-2002-recopy-2026-12 p-e74d69280d4e4abef0f43563 (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Concrete oplossingen voor de betrokken sectoren zullen geen afbreuk doen aan het principe van de veralgemening van de onmiddellijke aangifte.
In het besluit wordt aan de Koning de mogelijkheid ingeschreven om het toepassingsgebied van de onmiddellijke aangifte te wijzigen.
Tenslotte laat de veralgemeende Dimona-aangifte, door het vaststellen van de relatie tussen een werknemer en een werkgever, toe dat er een interactief gegevensverkeer ontstaat tussen de werkgever en de instellingen van sociale zekerheid.
Nu reeds kan een werkgever die de aangifte verricht het resultaat van deze aangifte on-line consulteren via het internet. Andere interactieve toepassingen worden in het vooruitzicht gesteld.
Op die manier biedt de Dimona-aangifte aan de werkgevers ook een instrument van personeelsbeheer.
Onderzoek van de artikelen :
Artikelen 1, 2 en 3. Deze artikelen bepalen het toepassingsgebied van de verplichting tot Onmiddellijke Aangifte van Tewerkstelling.
De aangifte wordt in beginsel verplicht voor alle werkgevers en alle werknemers, dit zowel in de privé-sector als in de publieke sector.
De gelijkstellingen, opgesomd in artikel 2, zijn geënt op het toepassingsgebied van de regelgeving die het opstellen, bijhouden en bewaren van sociale documenten verplicht stelt.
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
Verder voorziet artikel 3 in een tijdelijke uitsluiting voor gelegenheidswerknemers in de tuinbouwsector en in de horeca, conform het advies van de Nationale Arbeidsraad. In deze sectoren is het immers om technische redenen niet haalbaar de aangifteverplichting in te voeren vóór 1 januari 2004.
```

### dimona-royal-decree-2002-recopy-2026-12 p-aa67cabb87bb556af21aff77 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Tekst
HOOFDSTUK I. - Toepassingsgebied.
```

### dimona-royal-decree-2002-recopy-2026-12 p-4d9dd2329f1d5d5dfc0d6ebe (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en op de werknemers.
```

### dimona-royal-decree-2002-recopy-2026-12 p-f96bb6e19d102acafe9002eb (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 2.Voor de toepassing van dit besluit worden gelijkgesteld met :
1° werknemers :
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon;
b) de personen die geen arbeid verrichten onder het gezag van een ander persoon maar die geheel of gedeeltelijk onderworpen zijn aan de sociale zekerheid van de werknemers;
c) [2 de leerlingen zoals bepaald in uitvoering van artikel 1, § 1, derde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;]2
[1 d) [3 de personen bedoeld in artikel 1/1 van de arbeidsongevallenwet van 10 april 1971;]3
e) [3 de personen bedoeld in artikel 1ter van de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg van en naar het werk en voor beroepsziekten in de overheidssector.]3.]1
2° werkgevers : de personen die de onder 1° genoemde personen tewerkstellen of die met werkgevers worden gelijkgesteld in de gevallen en onder de voorwaarden bepaald bij de socialezekerheidswetgeving.
----------
(1)<KB 2013-01-14/05, art. 1, 011; Inwerkingtreding : 01-01-2013>
(2)<W 2014-05-15/02, art. 25, 014; Inwerkingtreding : 01-07-2015>
(3)<W 2018-12-21/49, art. 22, 021; Inwerkingtreding : 01-01-2020>
```

### dimona-royal-decree-2002-recopy-2026-12 p-56686a83a32a56b95e63cd88 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98, lk-839c9a72-6a92-4c64-995f-db19ae4c18dd)

```text
Art. 12quater. <Ingevoegd bij W 2002-12-24/31, art. 207; Inwerkingtreding : 01-01-2003> Het koninklijk besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
Het koninklijk besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
```

### dimona-royal-decree-2002-recopy-2026-12 p-66c7682040fae864da1cabc1 (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98, lk-839c9a72-6a92-4c64-995f-db19ae4c18dd)

```text
Art. 13. Dit besluit treedt in werking op 1 januari 2003, met uitzondering van artikel 3, § 1, 3° en 4°, welke bepalingen in werking treden op 1 januari 2003 en ophouden uitwerking te hebben op (1 januari 2005). <W 2004-06-23/47, art. 2, 004 ; Inwerkingtreding : 01-01-2004>
```

### dimona-royal-decree-2002-recopy-2026-12 p-31060e4fc903d2499f3e8644 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98, lk-839c9a72-6a92-4c64-995f-db19ae4c18dd)

```text
Art. 14. Onze Minister van Werkgelegenheid en Onze Minister van Sociale Zaken en Pensioenen zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### dimona-royal-decree-2002-recopy-2026-12 p-65ade6229837ffa353b2111d (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 7/2. [1 Samen met de gegevens opgesomd in artikel 4, deelt de werkgever voor de personen, bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van voormeld koninklijk besluit van 28 november 1969, de volgende gegevens mee, niet vroeger dan 15 dagen voor het begin van elk kwartaal:
1° ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17, § 1, derde lid, van voormeld koninklijk besluit van 28 november 1969, waarop de werknemer zal worden tewerkgesteld;
2° de datum van indiensttreding en de datum van uitdiensttreding van de werknemer per kwartaal;
3° de aard van de gewerkte prestatie van de werknemer zoals bedoeld in artikel 17, § 1, eerste lid, 2°, of in het derde lid, 1° en 2°, van voormeld koninklijk besluit van 28 november 1969, volgens de door de Rijksdienst voor Sociale Zekerheid bepaalde modaliteiten.
De Rijksdienst voor Sociale Zekerheid treedt op als verwerkingsverantwoordelijke voor de persoonsgegevens bedoeld in het eerste lid.]1
----------
(1)<Ingevoegd bij KB 2021-12-23/09, art. 4, 022; Inwerkingtreding : 01-01-2022>
```

### dimona-royal-decree-2002-recopy-2026-12 p-71dd376c2bb5f7468353ed45 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98, lk-deca7c41-a81c-4364-8a62-6d92a942a210)

```text
Art. 8. De gegevens opgesomd in deze afdeling worden meegedeeld uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat.
Afdeling II. - Aangifte van uitdiensttreding.
```

### dimona-royal-decree-2002-recopy-2026-12 p-569bc181cc893cf95c1797aa (context by lk-839c9a72-6a92-4c64-995f-db19ae4c18dd)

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

### dimona-royal-decree-2002-recopy-2026-12 p-c3660cddf9e2792b12c6f822 (cited by lk-839c9a72-6a92-4c64-995f-db19ae4c18dd)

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
Opheffing : 1 januari 2005 (ART. 3,§1,3$
22 gearchiveerde versies
13 uitvoeringbesluiten
```

### dimona-royal-decree-2002-recopy-2026-12 p-5ec629dd18f0fae0430c3462 (context by lk-839c9a72-6a92-4c64-995f-db19ae4c18dd)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### temporary-work-act-1987-recopy-2026-12 p-edbe74ae499af1dc83cf9441 (cited by lk-a1937daa-f687-42d0-a662-ea1e46788ed1)

```text
§ 7. Wanneer een gebruiker arbeid laat uitvoeren door werknemers die te zijner beschikking werden gesteld in strijd met de bepalingen van dit artikel, worden die gebruiker en die werknemers beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd vanaf het begin der uitvoering van de arbeid. De werknemers kunnen evenwel de overeenkomst beëindigen zonder opzegging, noch vergoeding. Van dit recht kunnen zij gebruik maken tot op de datum waarop zij normaal niet meer ter beschikking van de gebruiker zouden zijn gesteld.
De gebruiker en de persoon die werknemers ter beschikking stelt van de gebruiker in strijd met de bepalingen van dit artikel, zijn hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die uit de in het eerste lid van deze paragraaf bedoelde overeenkomst voortvloeien.
[2 § 8. Wanneer arbeidsprestaties moeten worden verricht in Zwitserland of in een andere lidstaat van de Europese Economische Ruimte dan België door een werknemer die, overeenkomstig paragraaf 1, ter beschikking werd gesteld van een in België gevestigde gebruiker, dan moet de gebruiker de werkgever van de werknemer, voorafgaand aan de uitvoering van de arbeidsprestaties, via geschrift op papier of op elektronische wijze, meedelen in welke andere staat of staten dan België deze arbeidsprestaties zullen worden verricht.
[3 ...]3]2
----------
(1)<DDG 2016-04-25/10, art. 32, 022; Inwerkingtreding : 01-01-2016>
(2)<W 2020-06-12/05, art. 16, 030; Inwerkingtreding : 30-07-2020>
(3)<W 2022-06-19/01, art. 27, 031; Inwerkingtreding : 11-07-2022>
(4)<DDG 2023-11-13/19, art. 10, 034; Inwerkingtreding : 01-01-2024>
HOOFDSTUK IV. - Algemene bepaling.
```

### temporary-work-act-1987-recopy-2026-12 p-4a31b288a09e92b258220061 (context by lk-a1937daa-f687-42d0-a662-ea1e46788ed1)

```text
Art. 33. Alle met de bepalingen van deze wet en van haar uitvoeringsbesluiten strijdige bedingen zijn nietig voor zover zij ertoe strekken de rechten van de werknemers in te korten of hun verplichtingen te verzwaren.
HOOFDSTUK V. - Toezicht en strafbepalingen.
HOOFDSTUK V. WAALS_GEWEST. - Toezicht [1 strafbepalingen en administratieve geldboetes]1.
----------
(1)<DWG 2019-02-28/25, art. 98, 029; Inwerkingtreding : 01-07-2019>
HOOFDSTUK V. BRUSSELS_HOOFDSTEDELIJK_GEWEST. - Toezicht [1 , strafbepalingen en administratieve geldboeten]1.
----------
(1)<ORD 2015-07-09/04, art. 36, 024; Inwerkingtreding : 01-09-2016 (BESL 2016-07-14/05, art. 10,1°)>
Afdeling 1. - Toezicht.
```

### special-act-institutional-reform-1980-08-08 p-752970ddee3515a20a7e4605 (context by lk-a1937daa-f687-42d0-a662-ea1e46788ed1)

```text
[12 ...]12
[12 ...]12
[12 ...]12
[12 2°/1 de tewerkstelling van personen die het recht op maatschappelijke integratie of het recht op financiële maatschappelijke hulp genieten;]12
3° [12 3° de tewerkstelling van buitenlandse arbeidskrachten, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen en de vrijstellingen van beroepskaarten verbonden aan de specifieke verblijfssituatie van de betrokken personen.
De vaststelling van de inbreuken kan eveneens worden verricht door de daartoe door de federale overheid gemachtigde ambtenaren.]12
[12 4° de toepassing van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen. Het toezicht op de naleving van deze normen behoort tot de bevoegdheid van de federale overheid. De vaststelling van de inbreuken kan eveneens worden verricht door de daartoe door de gewesten gemachtigde ambtenaren;
5° de beslissings- en uitvoeringsbevoegdheid om de actieve en passieve beschikbaarheid van de werklozen te controleren en het opleggen van sancties dienaangaande.
De federale overheid blijft bevoegd voor het normatief kader voor de regelgeving inzake passende betrekking, actief zoekgedrag, administratieve controle en sancties, en voor de materiële uitvoering van de sancties, en dit zonder afbreuk te doen aan de gewestelijke bevoegdheid bedoeld in 6°.
Het gewest kan de uitoefening van zijn bevoegdheid inzake de controle op de actieve beschikbaarheid delegeren aan de federale overheid tegen betaling. In dat geval sluiten de gewestregering en de federale overheid voorafgaandelijk een overeenkomst om de kost van deze dienst te bepalen;
6° het bepalen van de voorwaarden waaronder vrijstellingen van beschikbaarheid voor de arbeidsmarkt voor uitkeringsgerechtigde werklozen met behoud van de uitkeringen in geval van studiehervatting, het volgen van een beroepsopleiding of een stage kunnen worden toegekend en de beslissing om deze vrijstelling al dan niet toe te kennen.
Voor het bepalen van de soort rechthebbende werkzoekende die voor de in eerste lid bedoelde vrijstelling in aanmerking komt, is het eensluidend advies van de Ministerraad vereist.
De gewesten kennen een financiële tegemoetkoming toe aan de federale overheid voor de in het eerste lid bedoelde vrijstellingen wanneer het percentage van vrijgestelde dagen in de loop van één jaar omwille van beroepsopleiding, studiehervatting of stage in verhouding tot het totaal aantal vergoede dagen werkloosheid van hetzelfde jaar, 12 % overschrijdt in dit gewest. De vrijstellingen voor beroepsopleidingen die voorbereiden op een knelpuntberoep en de vrijstellingen toegekend in het kader van een activiteitencoöperatie worden niet in aanmerking genomen in dit mechanisme;
7° het doelgroepenbeleid :
a) de verminderingen van de werkgeversbijdragen voor de sociale zekerheid die vastgesteld worden in functie van de eigen kenmerken van de werknemers.
De federale overheid is niet bevoegd om vermindering van werkgeversbijdragen in te voeren die vastgesteld worden in functie van de eigen kenmerken van de werknemers.
De federale overheid blijft echter bevoegd voor de structurele verminderingen van werkgeversbijdragen voor de sociale zekerheid, voor de verminderingen van werknemersbijdragen alsook voor de vermindering van werkgeversbijdragen voor de sociale zekerheid die vastgesteld worden in functie van de eigen kenmerken van de werkgever of in functie van de activiteitensector.
Evenwel zijn de gewesten bevoegd voor :
- de verminderingen voor de bagger- en sleepvaartsector en voor de koopvaardij, met uitzondering van de vermindering van werknemersbijdragen voor de sociale zekerheid voor de bagger- en sleepvaartsector;
- de verminderingen voor de sector van de sociale economie;
```

### special-act-institutional-reform-1980-08-08 p-118839aca43a2b1cecc96324 (cited by lk-a1937daa-f687-42d0-a662-ea1e46788ed1)

```text
- de verminderingen voor onthaalouders;
- de verminderingen voor huispersoneel;
- de verminderingen voor kunstenaars.
De federale instellingen bevoegd voor de socialezekerheidsbijdragen, zijn de enige administratieve en technische operatoren.
b) de activering van de uitkeringen toegekend door de werkloosheidsverzekering of van de financiële maatschappelijke bijstand, in geval van werkhervatting, met het behoud van een uitkering die door de werkgever in mindering wordt gebracht van het loon.
De federale instellingen bevoegd voor werkloosheidsuitkeringen of bevoegd voor financiële maatschappelijke bijstand, zijn de enige administratieve en technische operatoren.
c) de toekenning van premies aan uitkeringsgerechtigde werklozen die het werk hervatten of die een beroepsopleiding hebben gevolgd;
d) de toekenning van premies aan de werkgevers en de leerlingen in het kader van stelsels van alternerend leren;
8° de bevordering van de buurtdiensten en -banen;
9° de toekenning van toelagen die tot doel hebben de bevordering van de arbeidsmogelijkheden van de oudere werknemers, de kwaliteit van de arbeidsvoorwaarden van de oudere werknemers en de organisatie van de arbeid van oudere werknemers;
10° het stelsel waarbij werknemers het recht hebben om op het werk afwezig te zijn met behoud van hun loon voor het volgen van erkende opleidingen;
11° de plaatselijke werkgelegenheidsagentschappen (PWA).
Zolang de gewesten een PWA-systeem behouden, zet de federale overheid de bestaande betaling van de werkloosheidsuitkeringen van de werknemers tewerkgesteld in het kader van een plaatselijk werkgelegenheidsagentschap voort. Indien het aantal personen dat in het PWA-systeem is tewerkgesteld gemiddeld over het jaar hoger is dan 7 291 gerechtigden wat betreft het Vlaamse Gewest en 7 466 gerechtigden wat betreft het Waalse Gewest, dan is het betrokken gewest een responsabiliseringsbijdrage verschuldigd overeenkomstig artikel 35nonies, § 3, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de gemeenschappen en gewesten;
12° in de aangelegenheid van de outplacement, de terugbetaling van de outplacementkosten aan de werkgevers, het opleggen van sancties aan de werkgevers bij gebrek aan outplacement en het opleggen van andere vereisten dan deze die het voorwerp uitmaken van de collectieve arbeidsovereenkomst nr. 51 van 10 februari 1992 betreffende outplacement, gesloten in de schoot van de Nationale Arbeidsraad, en bindend verklaard bij het koninklijk besluit van 10 april 1992 en de collectieve arbeidsovereenkomst nr. 82 van 10 juli 2002 betreffende outplacement voor werknemers van vijfenveertig jaar en ouder die worden ontslagen, bindend verklaard bij het koninklijk besluit van 20 september 2002, zoals gewijzigd bij de collectieve arbeidsovereenkomst nr. 82bis, gesloten in de schoot van de Nationale Arbeidsraad op 17 juli 2007 en bindend verklaard bij het koninklijk besluit van 3 oktober 2007;
13° de voorwaarden volgens dewelke gebruik kan worden gemaakt van uitzendarbeid in het kader van tewerkstellingstrajecten.]12
X. (Wat de openbare werken en het vervoer betreft :
1° de wegen en hun aanhorigheden;
2° de waterwegen en hun aanhorigheden;
(2°bis het juridisch stelsel van de land- en waterwegenis, welke ook de beheerder ervan zij, met uitzondering van de spoorwegen beheerd door de Nationale Maatschappij der Belgische Spoorwegen.) <W 1993-07-16/30, art. 2, § 9, 006; Inwerkingtreding : 1993-07-30>
3° de havens en hun aanhorigheden;
```

### special-act-institutional-reform-1980-08-08 p-ea40487da96632fac0ac0c86 (context by lk-a1937daa-f687-42d0-a662-ea1e46788ed1)

```text
4° de zeewering;
5° de dijken;
6° de veerdiensten;
7° de uitrusting en de uitbating van de luchthavens en de openbare vliegvelden, met uitzondering van de luchthaven Brussel-Nationaal;
8° het gemeenschappelijk stads- en streekvervoer, met inbegrip van de bijzondere vormen van geregeld vervoer(, het taxivervoer en het verhuren van auto's met chauffeur;) <W 1993-07-16/30, art. 2, § 10, 006; Inwerkingtreding : 1993-07-30>
9° de loodsdiensten en de bebakeningsdiensten van en naar de havens, evenals de reddings- en sleepdiensten op zee.
[13 10° de regels van politie over het verkeer op waterwegen, met uitsluiting van de regelgeving inzake het vervoer van dierlijke stoffen die een gevaar vormen voor de bevolking, het vervoer van radioactieve stoffen en het vervoer van ontplofbare stoffen;
11° de regels met betrekking tot de bemanningsvoorschriften inzake de binnenvaart en de regels inzake de veiligheid van binnenschepen en binnenschepen die ook voor niet-internationale reizen op zee worden gebruikt;
12° de minimale technische veiligheidsnormen inzake het bouwen en onderhouden van wegen en hun aanhorigheden, en van waterwegen en hun aanhorigheden;
13° de reglementering inzake het vervoer van gevaarlijke goederen en uitzonderlijk vervoer over de weg, met uitsluiting van de regelgeving inzake nucleair vervoer, het vervoer van explosieven en het vervoer van dierlijke stoffen die een gevaar vormen voor de bevolking;
14° onder de voorwaarde van het afsluiten van een samenwerkingsakkoord overeenkomstig artikel 92bis, § 4nonies, en voor een periode die beperkt is tot de duur ervan, de bijkomende financiering voor investeringen in de aanleg, aanpassing of modernisering van de spoorlijnen, alsook van de bijkomende uitrusting op de onbewaakte stopplaatsen, om hun zichtbaarheid en intermodaliteit met openbaar vervoer, actieve vervoerswijzen, taxi's en autodelen te verbeteren voor zover deze verder gaan dan de investeringen die voorzien zijn in een meerjareninvesteringsplan dat effectief in voldoende financiering door de federale overheid voorziet teneinde een aantrekkelijk en performant aanbod voor het spoorvervoer dat goed aansluit op de andere vervoermiddelen te verzekeren op het gehele grondgebied, en in een door het bovengenoemde samenwerkingsakkoord vastgelegde evenredigheid ten opzichte van de federale financiering.]13
De bevoegdheden bedoeld in 2°, 3°, 4° en 9°, houden het recht in om in de territoriale wateren en op het continentaal plat de werken en aktiviteiten uit te voeren, met inbegrip van het baggeren, die noodzakelijk zijn voor de uitoefening van deze bevoegdheden.) <W 1988-08-08/30, art. 4, § 11, 002; Inwerkingtreding : 1989-01-01>
[14 XI. Het dierenwelzijn.]14
[15 XII. Wat het verkeersveiligheidsbeleid betreft :
1° het bepalen van de snelheidsbeperkingen op de openbare wegen, met uitzondering van de autosnelwegen zoals gedefinieerd in artikel 1, j), van het verdrag inzake het wegverkeer, gedaan te Wenen op 8 november 1968;
2° de regelgeving inzake het plaatsen en de technische eisen, evenals de controle op de verkeerstekens, met uitzondering van de verkeerstekens met betrekking tot douanestroken, aan overwegen en kruisingen met spoorwegen en op de militaire wegen;
3° de regelgeving inzake maximaal toegelaten massa en massa's over de assen van de voertuigen die gebruik maken van de openbare wegen, evenals de ladingzekering en de afmetingen en de signalisatie van de lading;
4° het toezicht op de naleving van de technische federale voorschriften voor voertuigen met het oog op hun inverkeerstelling en de technische keuring van voertuigen die op de weg rijden in toepassing van de federale normen, met dien verstande dat de natuurlijke en rechtspersonen gevestigd in een gewest vrij zijn om hun voertuig te laten controleren in een centrum voor technische keuring dat in een ander gewest is gelegen;
5° de homologatie van radars en andere instrumenten die gelinkt zijn met de gewestelijke bevoegdheden;
6° de reglementering inzake de scholing en examens betreffende de kennis en de vaardigheid die nodig zijn voor het besturen van voertuigen van elke categorie, met inbegrip van de organisatie en erkenningsvoorwaarden van rijscholen en examencentra en met inbegrip van het toezicht op de rijgeschiktheid van de bestuurders en de kandidaat-bestuurders die lijden aan een vermindering van hun functionele vaardigheden, met uitzondering van de federale bevoegdheid inzake het bepalen van de kennis en de vaardigheden die nodig zijn voor het besturen van voertuigen, met dien verstande dat de inwoners van een gewest vrij zijn om een rijschool te kiezen die, of examen af te leggen in een centrum dat in een ander gewest is gelegen en met dien verstande dat een in een bepaald gewest erkende rijschool eveneens in de andere gewesten werkzaam mag zijn;
```

### special-act-institutional-reform-1980-08-08 p-b3248eb598da08206257e4ba (context by lk-a1937daa-f687-42d0-a662-ea1e46788ed1)

```text
3° de samenwerking tussen de spoorwegen, enerzijds, en de maatschappijen voor stads- en streekvervoer, anderzijds, met het oog op de coördinatie en de bevordering van het openbaar vervoer;) <W 1988-08-08/30, art. 4, § 15, 002; Inwerkingtreding : 1989-01-01
4° [18 de wijziging van de opdrachten bedoeld in artikel 5, § 1, III, tweede lid;]18
(5° de maatregelen die een weerslag hebben op het landbouwbeleid.) <W 1993-07-16/30, art. 2, § 12, 006; Inwerkingtreding : 1993-07-30>
[18 6° het vaststellen van de regels van politie over het verkeer op waterwegen.]18
§ 4. (De (Regeringen) worden betrokken bij : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° (het ontwerpen van de federale regelingen inzake produktnormen [19 ...]19 , bedoeld in § 1, II, tweede lid, 1° [19 ...]19 .) <W 1993-07-16/30, art. 2, § 13, 006; Inwerkingtreding : 1994-05-07>
2° (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
3° het ontwerpen van de regels van de algemene politie [19 met uitzondering van de regels van politie over het verkeer op waterwegen bedoeld in § 1, X, 10°,]19 en de reglementering op het verkeer en vervoer, alsook van de technische voorschriften inzake verkeers- en vervoermiddelen;
[19 Indien, wat de opstelling van de politieregels voor het wegverkeer betreft, in het kader van deze betrokkenheid een ongunstig advies wordt uitgebracht door een van de betrokken regeringen, organiseert de bevoegde federale overheid een interministeriële conferentie alvorens een beslissing te nemen. Bij gebrek aan een akkoord, neemt de federale Ministerraad de uiteindelijke beslissing.
Elke gewestregering kan wijzigingen aan de politieregels voor het wegverkeer voorstellen. De bevoegde federale overheid legt die ter overleg voor aan de regeringen van de drie gewesten. In geval van een consensus over die wijzigingen, neemt de Koning ze aan of dient Hij ze in de Kamer van volksvertegenwoordigers.]19
4° het ontwerpen van de regels betreffende de organisatie en de uitwerking van de veiligheid van het luchtverkeer op de regionale luchthavens en de openbare vliegvelden;
5° de uitwerking van [19 de studies over de perspectieven van energiebevoorrading]19 bedoeld in artikel 6, § 1, VII, tweede lid.) <W 1988-08-08/30, art. 4, § 16, 002; Inwerkingtreding : 1989-01-01>
(6° het ontwerpen van de federale algemene bepalingen bedoeld in artikel 9, § 1, tweede lid, van de wet van 31 december 1963 betreffende de civiele bescherming;
7° het ontwerpen van federale algemene bepalingen bedoeld in artikel 189 van de nieuwe gemeentewet.) <W 1993-07-16/30, art. 2, § 13, b), 006; Inwerkingtreding : 1993-07-30>
[19 8° het ontwerpen van de regels betreffende de organisatie en de werking van het nationaal crisiscentrum.]19
[20 § 4bis. De federale overheid wordt betrokken bij het sluiten van het samenwerkingsakkoord bedoeld in artikel 92bis, § 2, i).]20
§ 5. (De federale overheid en de betrokken Gewestregeringen bepalen in overleg de wijze waarop het beleid inzake in-, uit-, en doorvoer van afvalstoffen kan worden gecoördineerd.) <W 1993-07-16/30, art. 2, § 14, 006; Inwerkingtreding : 1993-07-30>
[21 § 5bis. Alvorens de toestemming kan worden gegeven voor een handelsvestiging, bedoeld in artikel 6, § 1, VI, eerste lid, 6°, met een netto-handelsoppervlakte van meer dan 20 000 m2 gelegen op een afstand van minder dan twintig kilometer van een ander gewest of van verschillende andere gewesten, geeft de regering van het gewest op het grondgebied waar de handelsvestiging gelegen is, kennis van het ontwerp van handelsvestiging aan de regering van elk betrokken gewest.
Indien de regering van een betrokken gewest hierom verzoekt, wordt er tussen de betrokken regeringen overleg gepleegd.]21
§ 6. De (Regeringen) geven inlichtingen : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
```

### special-act-institutional-reform-1980-08-08 p-9ed12691025f1ef4842e925e (cited by lk-a1937daa-f687-42d0-a662-ea1e46788ed1)

```text
1° Aan de Minister tot wiens bevoegdheid de energie behoort, over het beheer van de verenigingen van gemeenten voor gas- en electriciteitsvoorziening;
2° (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
[22 § 6bis. In de aangelegenheden die tot de bevoegdheid van de federale overheid behoren, vereisen de individuele erkenning of de erkenning van rechtswege van één of meer plaatsen als toeristisch of gelijkaardig centrum, en de wijziging van de desbetreffende normering, het eensluidend advies van het betrokken gewest of de betrokken gewesten.]22
§ 7. De (Regeringen) bedoeld in de § 2 tot 6 zijn de (Regeringen) bepaald in deze wet alsmede de overheid die bevoegd is voor het andere grondgebied dan dat van het Vlaamse Gewest of het Waalse Gewest.
§ 8. (Indien een voorstel van wet, decreet of ordonnantie een materie betreft, bedoeld in de §§ 2, 2bis, 3, 3bis, 4, 5, en in artikel 11, tweede lid, vindt het overleg, de betrokkenheid of de adviesverlening van de federale overheid en de betrokken Gemeenschaps- of Gewestregeringen plaats volgens de regelen bepaald in het reglement van de Wetgevende Kamer of (het Parlement) waarbij het voorstel van wet, decreet of ordonnantie wordt ingediend.) <W 1993-07-16/30, art. 2, § 15, 006; Inwerkingtreding : 1993-07-30> <W 2006-03-27/33, art. 2, B, 032; Inwerkingtreding : 21-04-2006>
----------
(1)<W 2010-02-21/01, art. 2, 037; Inwerkingtreding : 08-03-2010>
(2)<W 2012-07-19/27, art. 5, 042; Inwerkingtreding : 14-10-2012>
(3)<W 2012-07-19/27, art. 6, 042; Inwerkingtreding : 14-10-2012>
(4)<W 2014-01-06/54, art. 14, 046; Inwerkingtreding : 01-07-2014>
(5)<W 2014-01-06/54, art. 15, 046; Inwerkingtreding : 01-07-2014>
(6)<W 2014-01-06/54, art. 16, 046; Inwerkingtreding : 01-07-2014>
(7)<W 2014-01-06/54, art. 17, 046; Inwerkingtreding : 01-07-2014>
(8)<W 2014-01-06/54, art. 18, 046; Inwerkingtreding : 01-07-2014>
(9)<W 2014-01-06/54, art. 19, 046; Inwerkingtreding : 01-07-2014>
(10)<W 2014-01-06/54, art. 20, 046; Inwerkingtreding : 01-07-2014>
(11)<W 2014-01-06/54, art. 21, 046; Inwerkingtreding : 01-07-2014>
(12)<W 2014-01-06/54, art. 22, 046; Inwerkingtreding : 01-07-2014>
(13)<W 2014-01-06/54, art. 23, 046; Inwerkingtreding : 01-07-2014>
(14)<W 2014-01-06/54, art. 24, 046; Inwerkingtreding : 01-07-2014>
```

### special-act-institutional-reform-1980-08-08 p-b3f1fe098bf4bb0cefced2dc (context by lk-a1937daa-f687-42d0-a662-ea1e46788ed1)

```text
(15)<W 2014-01-06/54, art. 25, 046; Inwerkingtreding : 01-07-2014>
(16)<W 2014-01-06/54, art. 26, 046; Inwerkingtreding : 01-07-2014>
(17)<W 2014-01-06/54, art. 27, 046; Inwerkingtreding : 01-07-2014>
(18)<W 2014-01-06/54, art. 28, 046; Inwerkingtreding : 01-07-2014>
(19)<W 2014-01-06/54, art. 29, 046; Inwerkingtreding : 01-07-2014>
(20)<W 2014-01-06/54, art. 30, 046; Inwerkingtreding : 01-07-2014>
(21)<W 2014-01-06/54, art. 31, 046; Inwerkingtreding : 01-07-2014>
(22)<W 2014-01-06/54, art. 32, 046; Inwerkingtreding : 01-07-2014>
(23)<W 2014-01-06/54, art. 46, 046; Inwerkingtreding : 01-07-2014>
(24)<W 2018-07-30/32, art. 2, 050; Inwerkingtreding : 06-09-2018>
```

### temporary-work-act-1987-recopy-2026-12 p-f9f1432145494899631dbfce (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Tekst
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### temporary-work-act-1987-recopy-2026-12 p-b9d68836c526187c0ac97194 (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Artikel 1.§ 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
§ 2. Onder vervanging van een vaste werknemer wordt verstaan :
1° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is beëindigd.
(3° de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4° de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
§ 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
§ 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
§ 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst beëindigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
(§ 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(§ 7. De tewerkstelling in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt kan tijdelijke arbeid uitmaken voorzover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en mits voorafgaandelijk wordt ter kennis gebracht volgens door de Koning bepaalde procedure.
```

### temporary-work-act-1987-recopy-2026-12 p-724010f7078cfeb44b4529a0 (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
De duur van de tijdelijke arbeid is beperkt tot een periode van zes maand, verlenging met een totale duur van zes maand is mogelijk mits volgens de procedure nader bepaald door de Koning.
De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, betreffen de niet-werkende werkzoekende en de leefloontrekkers. De Koning kan de doelgroepen wijzigen na overleg in de Ministerraad.) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
Art. 1_DUITSTALIGE_GEMEENSCHAP.
§ 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
§ 2. Onder vervanging van een vaste werknemer wordt verstaan :
1° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is beëindigd.
(3° de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4° de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
§ 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
§ 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
§ 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst beëindigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
```

### temporary-work-act-1987-recopy-2026-12 p-1aeb5583bec4e4a40371c13e (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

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
Dossiernummer : 1987072431
Naar boven
Naar boven
```

### temporary-work-act-1987-recopy-2026-12 p-5375cf025f5b74b0a17111d1 (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Titel
1987012597
24 JULI 1987. - Wet betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers. (NOTA : Raadpleging van vroegere versies vanaf 30-12-1989 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid - Sociale Voorzorg
Publicatie: 20 augustus 1987
Nummer: 1987012597
bladzijde: 12405
Dossiernummer: 1987-07-24/31
Inwerkingtreding : 30 augustus 1987
Deze tekst wijzigt de volgende tekst:
1971063001
34 gearchiveerde versies
51 uitvoeringbesluiten
```

### temporary-work-act-1987-recopy-2026-12 p-3a607250f2490c6e0d10905e (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Inhoudstafel
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### pc124-agency-work-binding-2015-10-26 p-f22077f6985fe543f1326528 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Artikel 11, § 2 van dezelfde collectieve arbeidsovereenkomst voorziet dat de duur van de tewerkstelling van de uitzendkracht in de bouwsector in hetzelfde bouwbedrijf geen 6 maanden mag overschrijden.
```

### pc124-agency-work-binding-2015-10-26 p-8948372cbdd1714f4734e43e (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Art. 12. Overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 53 van de Nationale Arbeidsraad van 23 februari 1993 kan in geval van tijdelijke werkloosheid in de onderneming geen beroep gedaan worden op uitzendkrachten voor het werk dat normaal verricht wordt door de werknemers die tijdelijk werkloos gesteld zijn.
Bij collectief ontslag in de onderneming kan deze geen beroep doen op uitzendkrachten binnen een termijn van 6 maanden volgend op dit collectief ontslag.
```

### pc124-agency-work-binding-2015-10-26 p-8f31fbdc11c6f97d4e641d8a (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Art. 13. Een bouwonderneming kan een arbeider niet als uitzendkracht tewerkstellen indien hij in de loop van de 12 maanden voorafgaand aan de aanvraag, door deze onderneming werd ontslagen.
```

### nar-cao-table-2026-04 p-e9b29f8ab1f67c39c515832d (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
103/6 27.09.2022 Cao tot aanpassing van de cao nr. 103 van 27 juni 2012 tot 19.10.2022 Algemeen verbindend verklaard bij KB van 7
invoering van een stelsel van tijdskrediet, loopbaanvermindering november 2022 (BS van 19 december 2022)
en landingsbanen
103/7 21.10.2025 Cao tot aanpassing van de cao nr. 103 van 27 juni 2012 tot 14.11.2025 Algemeen verbindend verklaard bij KB van 19
invoering van een stelsel van tijdskrediet, loopbaanvermindering december 2025 (BS van 31 december 2025)
en landingsbanen
104 27.06.2012 Cao over de uitvoering van een werkgelegenheidsplan oudere 18.07.2012 Algemeen verbindend verklaard bij KB van 24
werknemers in de onderneming oktober 2012 (BS van 8 november 2012)
105 28.03.2013 Cao tot vaststelling van de voorwaarden voor de toekenning van een 10.04.2013 Algemeen verbindend verklaard bij KB van 14
aanvullende vergoeding in het kader van de werkloosheid met oktober 2013 (BS van 24 oktober 2013)
bedrijfstoeslag voor sommige oudere mindervalide werknemers en
werknemers met ernstige lichamelijke problemen, indien zij worden
ontslagen
50.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
106 28.03.2013 Cao tot vaststelling, voor 2013 en 2014, van de voorwaarden voor 10.04.2013 Algemeen verbindend verklaard bij KB van 14
de toekenning van een aanvullende vergoeding in het kader van de oktober 2013 (BS van 24 oktober 2013)
regeling van werkloosheid met bedrijfstoeslag voor sommige
oudere werknemers die worden ontslagen en die 20 jaar
```

### nar-cao-table-2026-04 p-6e9be9126afa307334abd45a (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
nachtarbeid hebben verricht of tewerkgesteld zijn in het
bouwbedrijf en arbeidsongeschikt zijn
107 28.03.2013 Cao betreffende het kliksysteem voor het behoud van de 10.04.2013 Algemeen verbindend verklaard bij KB van 7
aanvullende vergoeding in het kader van bepaalde stelsels van november 2013 (BS van 21 november 2013)
werkloosheid met bedrijfstoeslag
108 16.07.2013 Cao betreffende de tijdelijke arbeid en de uitzendarbeid 25.07.2013 Algemeen verbindend verklaard bij KB van 26
januari 2014 (BS van 10 februari 2014)
108/2 24.07.2018 Cao tot aanpassing van de cao nr. 108 van 16 juli 2013 betreffende 07.11.2018 Algemeen verbindend verklaard bij KB van 20
de tijdelijke arbeid en de uitzendarbeid januari 2019 (BS van 4 februari 2019)
108/3 29.11.2022 Cao tot wijziging van de cao nr. 108 van 16 juli 2013 betreffende 22.12.2022 Algemeen verbindend verklaard bij KB van 15
de tijdelijke arbeid en de uitzendarbeid januari 2023 (BS van 27 maart 2023)
109 12.02.2014 Cao betreffende de motivering van het ontslag 18.02.2014 Algemeen verbindend verklaard bij KB van 9
maart 2014 (BS van 20 maart 2014)
110 12.02.2014 Cao betreffende de techniek voor de omrekening van het "gezond- 18.02.2014 Algemeen verbindend verklaard bij KB van 9
heidsindexcijfer" (basis 2004 = 100) naar het "gezondheidsindex- maart 2014 (BS van 20 maart 2014)
cijfer" (basis 2013 = 100) in de collectieve arbeidsovereenkomsten
51.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
111 27.04.2015 Cao tot vaststelling, voor 2015 en 2016, van de voorwaarden voor 19.05.2015 Algemeen verbindend verklaard bij KB van 19
```

### nar-cao-table-2026-04 p-b237403bf7baf1a15f91e78d (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
de toekenning van een bedrijfstoeslag in het kader van het stelsel juni 2015 (BS van 15 juli 2015)
van werkloosheid met bedrijfstoeslag voor sommige oudere
werknemers die worden ontslagen en die 20 jaar hebben gewerkt in
een regeling van nachtarbeid, die hebben gewerkt in een zwaar
beroep of die hebben gewerkt in het bouwbedrijf en arbeids-
ongeschikt zijn
112 27.04.2015 Cao tot vaststelling op interprofessioneel niveau, voor 2015 en 19.05.2015 Algemeen verbindend verklaard bij KB van 19
2016, van de leeftijd vanaf welke een stelsel van werkloosheid met juni 2015 (BS van 15 juli 2015)
bedrijfstoeslag kan worden toegekend aan sommige oudere
werknemers die worden ontslagen en die 20 jaar hebben gewerkt in
een regeling van nachtarbeid, die hebben gewerkt in een zwaar
beroep of die hebben gewerkt in het bouwbedrijf en
arbeidsongeschikt zijn
113 27.04.2015 Cao tot vaststelling op interprofessioneel niveau, voor 2015-2016, 19.05.2015 Algemeen verbindend verklaard bij KB van 19
van de leeftijd vanaf welke een stelsel van werkloosheid met juni 2015 (BS van 15 juli 2015)
bedrijfstoeslag kan worden toegekend aan sommige oudere
werknemers in een zwaar beroep die worden ontslagen
114 27.04.2015 Cao tot vaststelling van de voorwaarden voor de toekenning van 19.05.2015 Algemeen verbindend verklaard bij KB van 19
een bedrijfstoeslag in het kader van de werkloosheid met juni 2015 (BS van 15 juli 2015)
bedrijfstoeslag voor sommige oudere mindervalide werknemers en
```

### nar-cao-108-temporary-work-coordinated p-a18cd34f3949bfd235a7ad80 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Artikel 1
```

### nar-cao-108-temporary-work-coordinated p-6bb8afec6307f1b31b379a9b (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 1. Deze overeenkomst regelt de na te leven procedure en de duur van de tijdelijke arbeid in de volgende
gevallen:
- vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd;
- tijdelijke vermeerdering van werk;
- uitvoering van een uitzonderlijk werk;
- staking of lock-out bij de gebruiker, bedoeld door de bepalingen van de hoofdstukken II en III van de
wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen
van werknemers ten behoeve van gebruikers.
```

### nar-cao-108-temporary-work-coordinated p-054acb0e74e41511bdc10c13 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 2. Deze overeenkomst regelt de na te leven informatieverstrekking en controle wanneer de activiteit wordt
uitgeoefend in het kader van een overeenkomst voor uitzendarbeid voor de vervanging van een vaste
werknemer, bij tijdelijke vermeerdering van werk, voor de uitvoering van een uitzonderlijk werk of in ge-
val van instroom.
```

### nar-cao-108-temporary-work-coordinated p-9b42a833cb8b312d7942f7e3 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 1. Tijdelijke arbeid in de zin van deze overeenkomst is de activiteit die op grond van een arbeidsovereen-
komst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te be-
antwoorden aan een tijdelijke vermeerdering van werk of te zorgen voor de uitvoering van een uitzonder-
lijk werk.
```

### nar-cao-108-temporary-work-coordinated p-681903adfa6167632bf3be74 (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 2. Onder vervanging van een vaste werknemer wordt verstaan:
1° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is ge-
schorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandig-
heden;
2° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd:
- door ontslag met een opzeggingstermijn;
- door ontslag om dringende reden;
3° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan
door ontslag met een opzeggingstermijn of door ontslag om dringende reden.
cao 108/2. 24.07.2018
Afdeling II - Tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd
```

### nar-cao-108-temporary-work-coordinated p-7b96ed8eecb11e197539b1b3 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Artikel 3
```

### nar-cao-108-temporary-work-coordinated p-e777438428110c081d684b6d (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 1. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag met
een opzeggingstermijn is de duur van de vervanging beperkt tot een periode van drie maanden, die ingaat bij
de beëindiging van de overeenkomst.
```

### nar-cao-108-temporary-work-coordinated p-fe61edf3c28bb0671d044d90 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 2. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag om
dringende reden is de duur van de vervanging beperkt tot een periode van zes maanden, die ingaat bij de be-
eindiging van de overeenkomst.
```

### nar-cao-108-temporary-work-coordinated p-53600d6e6dfbd82210da08f9 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Artikel 5
```

### nar-cao-108-temporary-work-coordinated p-bad5a13b0c4fa487853a39fe (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 1. Bij tijdelijke vermeerdering van werk is tijdelijke arbeid toegelaten met de voorafgaande instemming van de
vakbondsafvaardiging. Binnen drie werkdagen na de ontvangst van die instemming moet de werkgever de
bij artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengen.
De werkgever moet in zijn aanvraag het aantal betrokken werknemers vermelden evenals de periode gedu-
rende welke de tijdelijke arbeid zal worden uitgeoefend. Bovendien mag de aanvraag nooit betrekking heb-
ben op een periode van meer dan één kalendermaand; ze is telkens hernieuwbaar.
```

### nar-cao-108-temporary-work-coordinated p-9ce80c73366a236fcae2029c (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 2. Bij ontstentenis van een vakbondsafvaardiging moet de werkgever vooraf de instemming vragen van de
representatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair comité waaronder de on-
derneming ressorteert. Bij ontstentenis van een bevoegd paritair comité of indien het bestaande paritair co-
mité niet werkt, moet de werkgever vooraf de instemming vragen van de representatieve werknemersor-
ganisaties die vertegenwoordigd zijn in de Nationale Arbeidsraad.
Bij instemming van de organisaties waarvan sprake in het vorige lid of bij ontstentenis van een antwoord
binnen een termijn van zeven dagen die volgen op de aanvraag, kan de werkgever een beroep doen op tijde-
lijke arbeid, op voorwaarde dat hij de in artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengt bin-
nen een termijn van drie werkdagen die aanvangt hetzij vanaf de ontvangst van de instemming, hetzij na ver-
loop van de termijn van zeven dagen.
In geval van onenigheid tussen de organisaties waarvan sprake in het eerste lid van deze paragraaf, medege-
deeld binnen zeven dagen die volgen op de aanvraag, verwittigt de werkgever binnen een termijn van drie
werkdagen de in artikel 4, § 2 bedoelde ambtenaar met het verzoek de uiteenlopende standpunten te verzoe-
nen.
Bij mislukking van de verzoening vraagt de werkgever het advies van die ambtenaar. Het advies van die
ambtenaar bindt de betrokken partijen.
Bij gebrek aan een gunstig advies binnen een termijn van zeven dagen nadat die ambtenaar van de onenig-
heid tussen de organisaties verwittigd werd, mag de werkgever geen beroep doen op tijdelijke arbeid.
cao 108/4. 24.07.2018
```

### nar-cao-108-temporary-work-coordinated p-475640c7e5bb9df96eef118c (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Artikel 6
```

### nar-cao-108-temporary-work-coordinated p-48b47c72d8c8851a90e278bb (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 1. Voor zover het gaat om werkzaamheden die niet behoren tot de gewone bedrijvigheden van de werkgever
wordt als uitzonderlijk werk beschouwd:
1° de werkzaamheden in verband met de voorbereiding, de werking en de voltooiing van jaarbeurzen, sa-
lons, congressen, studiedagen, seminaries, openbare manifestaties, stoeten, tentoonstellingen, recep-
ties, marktstudies, enquêtes, verkiezingen, speciale promoties, vertaling, verhuizingen;
2° het lossen van vrachtwagens, op voorwaarde dat de vakbondsafvaardiging van de onderneming die
een beroep doet op tijdelijke arbeid vooraf haar akkoord heeft betuigd;
3° secretariaatswerk voor zakenlui die tijdelijk in België verblijven;
4° werkzaamheden voor ambassades, consulaten en internationale organen, op voorwaarde dat de Belgi-
sche representatieve werknemersorganisaties vooraf toelating hebben verleend;
5° werkzaamheden met het oog op de kortstondige uitvoering van gespecialiseerde opdrachten die een
bijzondere beroepsbekwaamheid vereisen;
6° werkzaamheden bedoeld bij artikel 26 van de arbeidswet van 16 maart 1971;
7° de werken van inventarissen en balansen: de duur van de uitvoering van die werken is beperkt tot ze-
ven dagen per kalenderjaar.
```

### nar-cao-108-temporary-work-coordinated p-f436b8c4d08253bf2248289e (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden.
```

### nar-cao-108-temporary-work-coordinated p-a4aeb31fe532be6672503d39 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 3. In het geval bedoeld in § 1, 5° verwittigt de werkgever ten minste 24 uur vooraf de ambtenaar bedoeld bij
het koninklijk besluit van 9 december 1987 tot aanwijzing van de ambtenaren belast met het toezicht op
de uitvoering van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter be-
schikking stellen van werknemers ten behoeve van gebruikers en van de uitvoeringsbesluiten ervan en
met het verlenen van de machtigingen bedoeld in deze wet.
cao 108/5. 24.07.2018
De werkgever mag deze werkzaamheden niet door werknemers laten uitvoeren zonder vooraf een beroep
te hebben gedaan op de directeur van de subregionale tewerkstellingsdienst van de plaats waar de werk-
gever gevestigd is.
De werkgever bedoeld in het eerste en tweede lid van deze paragraaf is de gebruiker in geval van een be-
roep op uitzendarbeid.
Daarenboven wordt de voorafgaande instemming gevraagd van de vakbondsafvaardiging of, bij ontsten-
tenis daarvan, van de representatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair
comité waaronder de onderneming die een beroep doet op tijdelijke arbeid ressorteert. In geval van on-
enigheid binnen de vakbondsafvaardiging kan dit akkoord verleend worden door het bevoegde paritair
comité.
HOOFDSTUK III - NA TE LEVEN PROCEDURE EN DUUR VAN DE TIJDELIJKE ARBEID IN HET KA-
DER VAN UITZENDARBEID
Afdeling I - Tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd
```

### nar-cao-108-temporary-work-coordinated p-250f2dee20ae3823a1c11069 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Artikel 11
Wanneer de uitzendarbeid betrekking heeft op ondernemingen die ressorteren onder het paritair comité nr. 124
voor het bouwbedrijf, moeten de navolgende bijzondere voorwaarden en modaliteiten in acht worden genomen
wat de duur en de procedure van die tijdelijke arbeid betreft.
```

### nar-cao-108-temporary-work-coordinated p-3f42e6502d22a659f9a8bdda (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 1. Tussen het uitzendbureau en de uitzendkracht kan er geen dagcontract voor uitzendarbeid worden
gesloten.
```

### nar-cao-108-temporary-work-coordinated p-b0b869de6fdacfd6e283e798 (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 2. In geval van tijdelijke vermeerdering van werk mag de duur van de tewerkstelling van de uitzendkracht
in de bouwsector in hetzelfde bouwbedrijf geen zes maanden overschrijden.
cao 108/9. 24.07.2018
```

### nar-cao-108-temporary-work-coordinated p-32372adc565cf99577b97e49 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 3. In afwijking van artikel 10, § 1, dat van toepassing is op ondernemingen met een vakbondsafvaardiging,
is de gebruiker die ressorteert onder het paritair comité nr. 124 voor het bouwbedrijf vrijgesteld van de
verplichting om de ambtenaar bedoeld in artikel 4, § 2 van de voorafgaande instemming van de
vakbondsafvaardiging op de hoogte te brengen, indien het uitzendbureau actief in het bouwbedrijf aan
de RSZ werd medegedeeld als onderaannemer, overeenkomstig de bepalingen van artikel 30 bis, §§ 7 tot
9 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de
maatschappelijke zekerheid der arbeiders.
```

### nar-cao-108-temporary-work-coordinated p-a8c3897d91738003654b3b5e (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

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

### nar-cao-108-temporary-work-coordinated p-0a3fe81f43e9b68c13499ae7 (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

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

### nar-cao-108-temporary-work-coordinated p-9c46e56f355fb9393d9ec7d1 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Artikel 1, § 1 Artikel 2, § 5 I.A cao nr. 36 (opschrift) ; artikel 1
cao nr. 58 ; nieuwe bepaling
```

### temporary-work-act-1987-recopy-2026-12 p-ca8de52067cd476553ffed1e (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
(§ 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(§ 7. [2 De tewerkstelling in het kader van een tewerkstellingstraject erkend door de [3 door de Regering bepaalde dienst]3 kan tijdelijke arbeid uitmaken voor zover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en op voorwaarde dat zij voorafgaandelijk ter kennis wordt gebracht volgens de door de Regering bepaalde procedure.]2
[2 De duur van de tijdelijke arbeid is beperkt tot een periode van zes maanden; verlenging met een totale duur van zes maanden is mogelijk volgens de door de Regering bepaalde procedure.]2
[2 De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, zijn de niet-werkende werkzoekenden en de leefloontrekkers. De Regering kan de doelgroepen wijzigen.]2) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
(2)<DDG 2016-04-25/10, art. 31, 022; Inwerkingtreding : 01-01-2016>
(3)<DDG 2023-11-13/19, art. 9, 034; Inwerkingtreding : 01-01-2024>
Afdeling 2. - De arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
```

### temporary-work-act-1987-recopy-2026-12 p-5de8614079e51e679288c0b0 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Art. 22.De Koning kan, op voorstel van het paritair comité waaronder de gebruikende ondernemingen ressorteren of van de Nationale Arbeidsraad indien geen paritair comité werd opgericht, indien het paritair comité niet werkt of indien het gaat om verschillende bedrijfstakken, bepalen dat de prestaties van de door een gebruiker tewerkgestelde uitzendkrachten vergeleken met de prestaties van het vast personeel van die gebruiker, niet hoger mogen liggen dan een bepaald aantal, uitgedrukt in absolute cijfers, in een percentage of een combinatie van die twee formules.
```

### temporary-work-act-1987-recopy-2026-12 p-5ec1a1609dfd6d21edcfb5c3 (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Art. 23.[1 Verboden zijn de bepalingen in collectieve arbeidsovereenkomsten die voor bepaalde bedrijfstakken een algemeen verbod op de tewerkstelling van uitzendkrachten instellen.]1
----------
(1)<W 2018-03-26/01, art. 5, 028; Inwerkingtreding : 09-04-2018>
```

### temporary-work-act-1987-recopy-2026-12 p-71af273be8985f2f39b9e53a (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Art. 24. De Koning kan, na advies van het Paritair Comité voor de uitzendarbeid of van de Nationale Arbeidsraad indien het paritair comité niet werkt, het maximum bepalen van het tarief van de commissielonen of van enige andere vergoeding die het uitzendbureau van de gebruiker mag vorderen.
In geen geval mag van de uitzendkracht direct of indirect een financiële bijdrage worden gevorderd.
Afdeling 5. - Bijzondere modaliteiten van de arbeidswetgeving.
```

### pc124-agency-work-binding-2015-10-26 p-31d75e5b863cdd6875d7c201 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Art. 14. De bepalingen van het koninklijk besluit van 19 februari 1997 tot vaststelling van de maatregelen betreffende de veiligheid en de gezondheid op het werk van uitzendkrachten zijn onverkort van toepassing.
Meer bepaald, moet de gebruiker vóór de terbeschikkingstelling van een uitzendkracht, aan het uitzendkantoor bouw een nauwkeurige omschrijving geven van de verlangde beroepskwalificatie en de specifieke kenmerken van de in te nemen werkpost, evenals van het resultaat van de aan het uit te voeren werk verbonden risicoanalyse bedoeld in de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, en haar uitvoeringsbesluiten.
Meer bepaald, dienen de uitzendkrachten over dezelfde werkkleding en de gepaste persoonlijke beschermingsmiddelen te beschikken als de andere werknemers die aan dezelfde gevaren blootgesteld zijn, zodanig dat de uitzendkracht hetzelfde niveau van bescherming geniet als de andere werknemers van de onderneming.
De verantwoordelijkheid voor het leveren en het behoud in gebruiksklare staat van de werkkleding en de gepaste persoonlijke beschermingsmiddelen ligt bij de gebruiker bij wie de uitzendkracht ter beschikking wordt gesteld.
De gebruiker die uitzendkrachten tewerkstelt zal bij een arbeidsongeval van de uitzendkracht de wettelijke verplichte meldingen verrichten en het arbeidsongeval opnemen in zijn statistieken.
HOOFDSTUK IV. - Sancties
```

### nar-cao-108-temporary-work-coordinated p-9d414fa2ec0ba5d065f66d2d (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Artikel 40
De ondertekenende organisaties verbinden er zich toe het gebruik van opeenvolgende dagcontracten voor uit-
zendarbeid om de twee jaar te evalueren.
3
Aldus gewijzigd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 3).
4
Opgeheven door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 3).
5
Tekst van § 3 is § 2 geworden door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 3).
cao 108/19. 24.07.2018
[Deze evaluatie gebeurt op basis van onder meer de trimestriële schriftelijke rapportering van de RSZ-gegevens
aan de Nationale Arbeidsraad.]6
HOOFDSTUK VII - ARBEIDSOVEREENKOMST VOOR ONBEPAALDE TIJD
```

### nar-cao-108-temporary-work-coordinated p-a533d12b2cc87b0e69fa385a (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Artikel 41
De arbeidsovereenkomst tussen het uitzendbureau en de uitzendkracht is beëindigd en die werknemer en de ge-
bruiker zijn verbonden door een arbeidsovereenkomst voor onbepaalde tijd in de navolgende gevallen :
- indien de gebruiker in strijd met de bepalingen van de artikelen 4 en 8 een uitzendkracht tewerkstelt of blijft
tewerkstellen om een werknemer wiens arbeidsovereenkomst werd beëindigd te vervangen;
- indien de gebruiker in strijd met de bepalingen van de artikelen 5, 10 en 11, § 2 een uitzendkracht tewerkstelt of
blijft tewerkstellen bij tijdelijke vermeerdering van werk;
- indien de gebruiker een uitzendkracht blijft tewerkstellen nadat het uitzendbureau kennis heeft gegeven van zijn
beslissing die werknemer, met toepassing van artikel 19, terug te trekken bij staking of lock-out;
- indien de gebruiker in strijd met de artikelen 26 en 27 een uitzendkracht tewerkstelt of blijft tewerkstellen in
het kader van het motief instroom;
- indien de gebruiker in strijd met de bepalingen van artikel 21 van de wet van 24 juli 1987 betreffende de tijde-
lijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers een
uitzendkracht die hem ter beschikking is gesteld door een uitzendbureau tewerkstelt zonder dat er een arbeids-
overeenkomst is gesloten en/of met het oog op het verrichten van een andere dan de bij artikel 1 van de ge-
noemde wet en deze collectieve arbeidsovereenkomst bedoelde of toegelaten tijdelijke arbeid;
- indien de gebruiker een uitzendkracht tewerkstelt in strijd met de bepalingen van artikel 23 van de wet van 24
juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten
behoeve van gebruikers.
HOOFDSTUK VIII - OPHEFFINGSBEPALINGEN
```

### nar-cao-108-temporary-work-coordinated p-79067585ff06d18e2dad1ae9 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Artikel 42
```

### dimona-royal-decree-2002-recopy-2026-12 p-3acbd24a28a2bdcbe73d4688 (context by lk-c488298d-5570-48e2-bc30-45b080afd54f, lk-deca7c41-a81c-4364-8a62-6d92a942a210)

```text
Art. 9bis.<Ingevoegd bij W 2002-12-24/31, art. 204; Inwerkingtreding : 01-01-2003> [4 § 1.]4 De werkgever verricht de in dit besluit bedoelde aangiften langs elektronische weg, in de vorm en volgens de nadere regelen bepaald door de instelling.
[1 Een elektronische toepassing wordt door de instelling ter beschikking gesteld :
1° om aan de in artikel 7 bedoelde werknemers, tewerkgesteld in het statuut zoals bedoeld in artikel 17bis van voormeld koninklijk besluit van 28 november 1969, toe te staan de in artikel 7 bedoelde gegevens en de aanpassingen ervan in toepassing van artikel 9ter, derde lid, te raadplegen;
2° om aan de werkgevers bedoeld in artikel 7 toe te staan het aantal [3 uren]3 te raadplegen waarop de student nog kan worden tewerkgesteld in het statuut zoals bedoeld in artikel 17bis van voormeld koninklijk besluit van 28 november 1969.]1
[2 Een elektronische toepassing wordt door de instelling ter beschikking gesteld :
1° om aan de in artikel 5bis, § 3, bedoelde werknemers, tewerkgesteld in het statuut zoals bedoeld in artikel 31ter van het voormelde koninklijk besluit van 28 november 1969, toe te staan de in artikel 5bis, § 3, bedoelde gegevens te consulteren;
2° om aan de werkgevers bedoeld in artikel 5bis, § 3, toe te staan het aantal dagen waarop de gelegenheidswerknemer nog kan worden tewerkgesteld in het statuut als bedoeld in artikel 31ter van het voormelde koninklijk besluit van 28 november 1969 te consulteren, evenals het aantal dagen waarop hij zelf nog gelegenheidswerknemers tewerk kan stellen overeenkomstig artikel 31ter van hetzelfde koninklijk besluit van 28 november 1969.]2
[4 § 2. Een elektronische toepassing wordt door de Rijksdienst voor Sociale Zekerheid ter beschikking gesteld:
1° om aan de werknemers bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van het voormelde koninklijk besluit van 28 november 1969 toe te staan de in artikel 7/2 van dit besluit bedoelde gegevens te raadplegen;
2° om aan de werkgevers die een werknemer tewerkstellen bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van het voormelde koninklijk besluit van 28 november 1969 toe te staan het aantal uren te raadplegen waarop hun werknemer nog kan worden tewerkgesteld.
De Rijksdienst voor Sociale Zekerheid treedt op als verwerkingsverantwoordelijke voor de persoonsgegevens bedoeld in het eerste lid.]4
----------
(1)<W 2011-07-28/07, art. 4, 010; Inwerkingtreding : 01-01-2012>
(2)<W 2013-11-11/01, art. 3, 012; Inwerkingtreding : 01-10-2013>
(3)<W 2016-12-01/13, art. 2,2°, 016; Inwerkingtreding : 01-12-2016>
(4)<W 2022-03-17/11, art. 2, 023; Inwerkingtreding : 01-01-2022>
```

### dimona-royal-decree-2002-recopy-2026-12 p-46ec6ae27090d7d094a5af1c (cited by lk-c488298d-5570-48e2-bc30-45b080afd54f)

```text
Art. 9ter.<ingevoegd bij W 2005-07-20/41, art. 100 ; Inwerkingtreding : 01-07-2005> De gegevens inzake arbeidstijd bedoeld in [2 artikel 5bis, § 2, 2°, en § 3, eerste lid, 1°, artikel 6, 6°, 2° en artikel 7/1, tweede lid]2, kunnen worden gewijzigd door de werkgever tot het einde van de kalenderdag waarop ze betrekking hebben wanneer de werknemer zijn prestaties vroeger beëindigt dan voorzien.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de termijn waarbinnen de werkgever zijn aangifte moet wijzigen wanneer de werknemer zijn prestaties verlengt ten opzichte van het einduur dat werd aangegeven bij het begin van de dag.
[1 De gegevens bedoeld in artikel 7, 4°, kunnen worden gewijzigd door de werkgever, tot het einde van de termijn bedoeld in artikel 21, laatste lid van de voormelde wet van 27 juni 1969.]1
----------
(1)<W 2011-07-28/07, art. 5, 010; Inwerkingtreding : 01-01-2012>
(2)<W 2016-12-01/13, art. 2,3°, 016; Inwerkingtreding : 16-12-2016>
```

### dimona-royal-decree-2002-recopy-2026-12 p-ac61e8c9cd0d57003c5f7a6f (context by lk-c488298d-5570-48e2-bc30-45b080afd54f)

```text
Art. 9quater. <ingevoegd b ij W 2005-07-20/41, art. 101 ; Inwerkingtreding : 01-07-2005> De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, binnen welke termijn een DIMONA kan worden geannuleerd.
```

### dimona-royal-decree-2002-recopy-2026-12 p-bc2be6fcbda8be688d4cb848 (cited by lk-deca7c41-a81c-4364-8a62-6d92a942a210)

```text
Art. 9.Uiterlijk de eerste werkdag die volgt op de beëindiging van de aangegeven tewerkstelling deelt de werkgever aan de instelling de volgende gegevens mee :
1° het nummer dat de aangifte van indiensttreding identificeert, bedoeld in artikel 10, of, indien dit nummer niet bestaat, de gegevens bedoeld in artikel 4, a) tot en met c) ;
2° de datum van uitdiensttreding van de werknemer.
De werkgever bedoeld in de artikelen 4, (5bis,) [1 6, 7 [2 , 7/1 en 7/2]2]1 verricht deze aangifte evenwel niet indien de datum bedoeld in 2° niet verschilt van de datum die reeds werd aangegeven met toepassing van [1 artikel 4, 6°, artikel 6, 2°, artikel 5bis, § 2, 2° en § 3, eerste lid, 1°, artikel 7, 3°, [2 artikel 7/1, of artikel 7/2]2]1. <KB 2005-10-14/38, art. 5, 007; Inwerkingtreding : 01-07-2006>
----------
(1)<KB 2016-12-13/02, art. 2, 017; Inwerkingtreding : 19-12-2016>
(2)<KB 2021-12-23/09, art. 6, 022; Inwerkingtreding : 01-01-2022>
HOOFDSTUK III. - Nadere regels betreffende de aangifte.
```

### dimona-royal-decree-2002-recopy-2026-12 p-35a907dd92427f0c86b72a36 (cited by lk-deca7c41-a81c-4364-8a62-6d92a942a210)

```text
Artikel 9 bepaalt dat de aangifte dient te gebeuren ten laatste op de werkdag die volgt op deze waarop de werknemer uit dienst treedt. De aangifte van uitdiensttreding dient echter niet te worden verricht indien de werkgever de datum van de uitdiensttreding reeds heeft medegedeeld naar aanleiding van de aangifte van indiensttreding.
De Dimona-aangifte moet verricht worden langs elektronische weg.
```

### dimona-royal-decree-2002-recopy-2026-12 p-e02fbe7f9759104c6ca3c2a8 (context by lk-deca7c41-a81c-4364-8a62-6d92a942a210)

```text
Artikel 10 regelt de verzending van een Dimona-nummer door de Rijksdienst voor Sociale Zekerheid. Dit nummer kan later worden gebruikt om de aangifte te identificeren, wat de behandeling in geval van wijzigingen en annulaties nog eenvoudiger maakt.
```

### unemployment-royal-decree-1991 p-03f9c371ff57b0670446cdde (context by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 137.§ 1. De werkgever overhandigt uit eigen beweging:
1° (een "werkloosheidsbewijs", aan de werknemer wiens arbeidsovereenkomst, niet bedoeld in artikel 79, § 4, een einde heeft genomen, uiterlijk de laatste arbeidsdag;) <KB 1999-06-13/48, art. 5, 085; Inwerkingtreding : 01-01-2000>
2° (aan de werknemer wiens arbeidsprestaties tijdelijk verminderd of geschorst zijn in toepassing van de artikelen 26, 28, 1°, 49, [3 50, 51 of 77/4]3 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten of van artikel 5 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden :
a) [11 ...]11
b) een " bewijs van tijdelijke werkloosheid " vermeldend de uren van werkloosheid, na het verstrijken van de maand;
c) in de gevallen (bedoeld in artikel 133, § 1, 4°, a), b) en c) [8 ...]8 een tweede exemplaar van het " bewijs van tijdelijke werkloosheid ", vermeldend de gegevens vereist voor de uitkeringsaanvraag;) <KB 2004-06-22/31, art. 10, 1°, 134; Inwerkingtreding : 01-01-2004> <KB 2006-09-24/46, art. 3, a), 157; Inwerkingtreding : 01-10-2006>
3° (en "prestatiestaat" aan de werknemer die het in § 2, 1° vermelde "werkloosheidsbewijs voor de inactiviteitsuren" heeft gevraagd en gerichtigd is op uitkerringen na het verstrijken van iedere maand.) <KB 1993-05-25/30, art. 17, 021; Inwerkingtreding : 01-03-1993>
4° [4 aan de werknemer die tewerkgesteld wordt in een tewerkstelling met activeringsuitkeringen bedoeld in artikel 152quater, het "bewijs van aanvang van een tewerkstelling met activeringsuitkeringen", bij de aanvang van de tewerkstelling; dit document bevat eveneens de verklaring van de werkgever bedoeld in artikel 152quater, § 7";] (Erratum, zie B.St. 30-03-2017, p. 42699);]4
5°[4 aan de werknemer bedoeld in 4°, het "activeringsvergoedingsbewijs", na het verstrijken van elke kalendermaand. Dit bewijs vervangt de controlekaart voor de toepassing van artikel 160;]4
6° [9 aan de werknemer bedoeld in artikel 71bis, § 5, een "prestatiestaat", na het verstrijken van elke kalendermaand.]9
7° (...) <KB 2004-06-22/31, art. 10, 2°, 134; Inwerkingtreding : 01-01-2004>
[5 In afwijking van het eerste lid, 1°, is de werkgever er niet toe gehouden het "werkloosheidsbewijs" te overhandigen aan de werknemer wiens arbeidsovereenkomst een einde heeft genomen wanneer hij is tewerkgesteld in het kader van ononderbroken opeenvolgende deeltijdse tewerkstellingen en een nieuwe arbeidsovereenkomst wordt gesloten bij dezelfde werkgever, zonder dat er een onderbreking is tussen de twee arbeidsovereenkomsten.
Voor de toepassing van het tweede lid wordt verstaan onder "ononderbroken opeenvolgende deeltijdse tewerkstellingen", een deeltijdse tewerkstelling op basis van meerdere arbeidsovereenkomsten bij dezelfde werkgever, die slechts worden onderbroken door een weekend, een feestdag of een compenserende rustdag en waarbij de factor S bedoeld in artikel 99, eerste lid, 2°, identiek is voor elk van deze arbeidsovereenkomsten.]5
§ 2. De werkgever overhandigt op verzoek van de werknemer:
1° (een "werkloosheidsbewijs voor de inactiviteitsuren", aan (...) de deeltijdse werknemer [2 ...]2 wanneer een arbeidsovereenkomst voor deeltijdse arbeid gesloten wordt en bij iedere verlaging van de overeengekomen arbeidsduur;) <KB 1993-05-25/30, art. 17, 021; Inwerkingtreding : 01-03-1993> <KB 1995-11-22/31, art. 43, 051; Inwerkingtreding : 01-01-1996>
2° een "arbeidsbewijs" betreffende de tewerkstellingsperiode;
[6 2°bis in de situatie bedoeld in § 1, tweede lid, een "werkloosheidsbewijs" aan de werknemer wiens arbeidsovereenkomst een einde heeft genomen, wanneer hij is tewerkgesteld in het kader van ononderbroken opeenvolgende deeltijdse tewerkstellingen zoals bedoeld in § 1, derde lid.]6
3° (aan de werknemer [8 ...]8 wiens werkloosheid het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out :
a) [11 ...]11
b) een " bewijs van tijdelijke werkloosheid " vermeldend de uren van werkloosheid, na het verstrijken van de maand;
```

### unemployment-royal-decree-1991 p-fa5594792b199fce636e992f (cited by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
c) [8 in de gevallen bedoeld in artikel 133, § 1, 4°, a), b) en c), voor de maand waarin de werkloosheid ingevolge staking of lock-out een aanvang kent, een tweede exemplaar van het "bewijs van tijdelijke werkloosheid", vermeldend de gegevens vereist voor de uitkeringsaanvraag;]8
(4° een "bewijs van jeugdvakantie" aan de jonge werknemer bedoeld (in artikel 78bis, § 1), die aanspraak maakt op de jeugdvakantie-uitkering; het bewijs wordt in dubbel afgeleverd de maand waarin de jongere in het vakantiejaar voor het eerst jeugdvakantiedagen neemt;) <KB 2001-06-13/31, art. 9, 096; Inwerkingtreding : 01-01-2001> <AR 2007-01-24/32, art. 7, 160; Inwerkingtreding : 01-01-2007>
(5° een "bewijs van seniorvakantie" aan de werknemer bedoeld in artikel 78bis, § 2, die aanspraak maakt op de seniorvakantie-uitkering; het bewijs wordt in dubbel afgeleverd de maand waarin de werknemer in het vakantiejaar voor het eerst seniorvakantiedagen neemt.) <AR 2007-01-24/32, art. 6, 160; Inwerkingtreding : 01-01-2007>
§ 3. [11 ...]11
[3 Voor de leerling bedoeld in artikel 27, 2°, c, dient de werkgever de formaliteiten na te leven inzake aangifte van de tijdelijke werkloosheid, toepasbaar in geval van schorsing van de arbeidsovereenkomst.]3
(§ 4. [11 ...]11
[3 § 5. Voor de toepassing van de vorige paragrafen alsook voor de toepassing van de uitvoeringsbepalingen genomen krachtens de vorige paragrafen, wordt de leerling bedoeld in artikel 27, 2°, c, van wie de overeenkomst wordt geschorst omwille van gelijkaardige redenen als deze voorzien in deze bepalingen, gelijkgesteld met een werknemer.]3
[8 § 6. De werkgever is er toe gehouden de tijdelijke werkloosheid die het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out, mee te delen aan de Rijksdienst.
De mededeling vermeldt inzonderheid de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werknemer die werkloos is zonder loon ten gevolge van een staking of een lock-out en die overeenkomstig § 2, 3°, de werkgever verzocht heeft een controleformulier te ontvangen;
3° de eerste dag, niet gedekt door loon, waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt als rechtstreeks of onrechtstreeks gevolg van een staking of een lock-out;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben;
5° de omschrijving en de aard van de staking of lock-out;
6° het feit of de werknemer behoort tot de stakende eenheid en tewerkgesteld is in de stakende eenheid;
7° in voorkomend geval, de omstandigheden waardoor het voor de werknemer onmogelijk is om de arbeidsovereenkomst uit te voeren.
De mededeling wordt verricht op elektronische wijze, gebruik makend van het daartoe door het beheerscomité vastgestelde elektronisch adres en van de aldaar geldende identificatieprocedure, aanvaard door het beheerscomité, die moet toelaten dat de werkgever met zekerheid wordt geïdentificeerd en geauthentificeerd.
De mededeling gebeurt door het invullen van een elektronisch formulier, dat beschikbaar wordt gesteld via het in het vorig lid bedoelde elektronisch adres, en waarvan de inhoud door het beheerscomité wordt vastgesteld of, vanaf het tijdstip waarop het beheerscomité deze techniek voorziet, door transmissie van de betreffende gegevens via een gegevensbestand.
De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer dat gebruikt kan worden om ten aanzien van de instellingen bevoegd voor werkloosheidsverzekering aan te tonen dat de mededeling voor de betreffende werknemer werd verricht.
In afwijking van het derde lid, kan de mededeling gebeuren bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :
```

### unemployment-royal-decree-1991 p-57d9ed6000c604059b6d5265 (cited by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
1° het betreft de eerste mededeling ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst. Voor de toepassing van deze voorwaarde wordt geen rekening gehouden met de mededelingen die werden verstuurd buiten de periode van 24 maanden, gerekend van datum tot datum, voorafgaand aan het tijdstip van de nieuwe mededeling, noch met de mededeling bedoeld in 2°;
2° de mededeling gebeurt in een periode van vrijstelling van mededeling op elektronische wijze, toegekend door de directeur van het werkloosheidsbureau van de plaats waar de onderneming gevestigd is. De directeur kent de vrijstelling toe voor een periode van 24 maanden indien de werkgever aantoont dat hij niet over de nodige geïnformatiseerde middelen beschikt om een mededeling op elektronische wijze te verzenden. Mits indiening van een nieuwe aanvraag kan het voordeel van deze bepaling opnieuw worden toegekend;
3° de mededeling kan ingevolge technische problemen, waarvan het bewijs wordt toegevoegd in het ter post aangetekend schrijven betreffende de mededeling, niet via elektronische weg worden verricht.
Voor de toepassing van het vorige lid wordt een faxbericht gelijkgesteld met een ter post aangetekende brief.]8
----------
(1)<KB 2009-05-31/05, art. 2, 183; Inwerkingtreding : 01-07-2009>
(2)<KB 2013-06-07/03, art. 12, 216; Inwerkingtreding : 01-07-2013>
(3)<KB 2014-07-01/09, art. 16, 237; Inwerkingtreding : 01-07-2015>
(4)<KB 2015-07-17/06, art. 9, 242; Inwerkingtreding : 01-08-2015>
(5)<KB 2014-08-31/13, art. 2, 244; Inwerkingtreding : 01-01-2016>
(6)<KB 2014-08-31/13, art. 3, 244; Inwerkingtreding : 01-01-2016>
(7)<KB 2016-07-12/03, art. 3, 254; Inwerkingtreding : 01-08-2016>
(8)<KB 2017-06-14/11, art. 3, 263; Inwerkingtreding : 01-01-2018>
(9)<KB 2017-10-22/06, art. 2, 271; Inwerkingtreding : 18-04-2017>
(10)<KB 2022-12-11/03, art. 2, 308; Inwerkingtreding : 26-12-2022>
(11)<KB 2024-07-09/07, art. 3, 326; Inwerkingtreding : 01-01-2025>
```

### unemployment-royal-decree-1991 p-6cd4076fd47c97fcff5be809 (context by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 138. De Minister bepaalt na advies van het beheerscomité:
1° de stukken die als uitkeringsaanvraag gelden;
2° welke stukken het dossier inzonderheid moet bevatten om volledig te zijn;
3° wat moet worden verstaan onder een onderbreking van het genot van de uitkeringen bedoeld in artikel 133, § 1, 2°;
4° de wijze waarop en de termijnen waarbinnen de stukken bedoeld in de artikelen 133 tot 135 door de werkloze aan de uitbetalingsinstelling, en door deze aan het werkloosheidsbureau worden bezorgd.
Het beheerscomité bepaalt (...) de inhoud en het model van de stukken bedoeld in de artikelen 133 tot 137. <KB 2003-03-12/42, art. 17, 126; Inwerkingtreding : 01-01-2003>
(Voor de toepassing van artikel 11bis van het Handvest worden de procedure en de termijnen bepaald krachtens het eerste lid, 1°, 2° en 4°, in samenlezing met de artikelen 145 en 167, §§ 3 en 4, en met de bepalingen opgenomen in of uitgevaardigd krachtens artikel 147 van onderhavig besluit, geacht minstens gelijkwaardige waarborgen te bieden voor de werkloze. De voormelde procedure en termijnen treden dus in de plaats van deze vermeld in de artikelen 10 en 11 van het Handvest.) <KB 1999-04-30/33, art. 1, 080; Inwerkingtreding : 01-01-1997>
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-6189440733cb90049faa1a93 (context by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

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
Dossiernummer : 2024070907
Naar boven
Naar boven
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-9751d0a51633fe1f252ccadd (cited by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Titel
2024203552
9 JULI 2024. - Koninklijk besluit tot wijziging van de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering betreffende de verplichting van het gebruik van een elektronische controlekaart door de tijdelijk werklozen
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 16 juli 2024
Nummer: 2024203552
bladzijde: 85499
Dossiernummer: 2024-07-09/07
Inwerkingtreding : 1 januari 2025
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-6022aee4de900ae6d242bb4b (context by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Inhoudstafel
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-a207500da48dcebe32b0579d (context by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 2. In artikel 71ter van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 23 augustus 2014 en gewijzigd bij de koninklijke besluiten van 12 juli 2016 en 11 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, derde lid, wordt het woord "volledig" ingevoegd tussen de woorden "de" en "werkloze" en worden de woorden "Een volledige herroeping is niet mogelijk in de situatie bedoeld in artikel 71ter, § 4, eerste lid, 1°." geschrapt;
2° in paragraaf 3 worden in het eerste en in het tweede lid de woorden ", een telefaxbericht" geschrapt;
3° paragraaf 4 wordt vervangen als volgt:
" § 4. De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing, waarvan de modaliteiten worden bepaald overeenkomstig de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.
De bepalingen van de paragrafen 2 en 3, met uitzondering van paragraaf 2, tweede lid, zijn van toepassing op de in het eerste lid bedoelde tijdelijk werkloze.".
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-ad82bdd618fcca0120e2e2fd (cited by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 3. In artikel 137 van hetzelfde besluit, laatst gewijzigd bij het besluit van 11 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt in het eerste lid de bepaling onder 2°, a) opgeheven;
2° in paragraaf 2 wordt de bepaling onder 3°, a) opgeheven;
3° in paragraaf 3 wordt het eerste lid opgeheven;
4° paragraaf 4 wordt opgeheven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-88dc21c9f1afd68c8a069119 (context by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 4. In artikel 138bis, § 1, van het hetzelfde besluit, vervangen bij het besluit van 20 januari 2017 en gewijzigd bij de koninklijke besluiten van 22 oktober 2017 en 2 mei 2019, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "artikel 137, § § 1, 2 en 4" vervangen door de woorden "artikel 137, § § 1 en 2";
2° in het tweede lid wordt de bepaling onder 1° opgeheven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-ce4dbde25e4ffa6388fe6d64 (context by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 6. Dit besluit is niet van toepassing op de werkgevers en de werknemers die ressorteren onder het paritair comité voor de beschutte werkplaatsen, de sociale werkplaatsen en de maatwerkbedrijven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-65314ef2051f38a3b72de3a2 (cited by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 7. § 1. Dit besluit treedt in werking op 1 januari 2025.
§ 2. In afwijking van paragraaf 1 blijven na de inwerkingtreding van onderhavig besluit de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, zoals van toepassing vóór de inwerkingtreding van onderhavig besluit, van toepassing op de werkgevers en de werknemers in geval van tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:
1° de werknemer is tewerkgesteld bij een werkgever die bij het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening, bevoegd voor de plaats waar de maatschappelijke zetel van de onderneming is gevestigd, door middel van een formulier, waarvan de inhoud door deze Rijksdienst wordt bepaald, een gemotiveerde aanvraag heeft ingediend om in geval van tijdelijke werkloosheid de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 te laten vervullen door het gebruik van een papieren controlekaart;
2° de in 1° bedoelde aanvraag moet op het werkloosheidsbureau toekomen uiterlijk de eerste dag gelegen na 31 december 2024 waarop de uitvoering van een arbeidsovereenkomst van een door de werkgever tewerkgestelde werknemer wordt geschorst in toepassing van de artikelen 26, 49, 50, 51 of 77/4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
3° de werkgever heeft de werknemers van het verrichten van deze aanvraag ingelicht.
De directeur van het werkloosheidsbureau beoordeelt de aanvraag, inzonderheid rekening houdend met het door de werkgever leveren van voldoende inspanningen in de begeleiding van de werknemers in het gebruik van de toepassing om de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 op elektronische wijze te vervullen.
De aanvraag kan worden toegestaan voor de maand waarin zich de eerste dag van tijdelijke werkloosheid bevindt en de twee daaropvolgende maanden en is hernieuwbaar na een nieuwe aanvraag door de werkgever.
§ 3. In afwijking van paragraaf 1 blijven na de inwerkingtreding van onderhavig besluit de artikelen 71, 71ter, 137, 138bis en 154 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vóór de inwerkingtreding van onderhavig besluit, van toepassing op de werkgevers en de werknemers voor de tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:
1° De werknemer heeft aan de werkgever door middel van een tegen ontvangstbewijs te overhandigen of aangetekend te versturen formulier, waarvan de inhoud door de Rijksdienst voor Arbeidsvoorziening wordt bepaald, te kennen gegeven dat hij in geval van tijdelijke werkloosheid de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 wenst te vervullen door het gebruik van een papieren controlekaart;
2° Uiterlijk op de dertigste dag van de maand volgend op de maand waarin de werknemer na 31 december 2024 voor het eerst tijdelijk werkloos werd gesteld, deelt de werknemer met een formulier, waarvan de inhoud door de Rijksdienst voor Arbeidsvoorziening wordt bepaald, aan zijn uitbetalingsinstelling en aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening bevoegd voor zijn woonplaats mee dat hij aan zijn werkgever te kennen heeft gegeven in geval van tijdelijke werkloosheid voor het vervullen van de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 gebruik te willen maken van een papieren controlekaart;
3° De werknemer heeft in toepassing van artikel 71ter, § 1, tweede lid, het voormelde koninklijk besluit van 25 november 1991 als tijdelijk werkloze nog geen keuze gemaakt voor het gebruik van een elektronische techniek.
Indien de voormelde voorwaarden zijn vervuld, wordt aan de werknemer toegestaan om voor de maand waarin de eerste dag van tijdelijke werkloosheid na 31 december 2024 is gelegen en de twee daaropvolgende maanden de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 te vervullen door middel van een papieren controlekaart.
De werknemer die zijn werkgever daarvan in kennis heeft gesteld kan uiterlijk op de dertigste dag van de maand volgend op de maand waarin hij na afloop van de periode van toelating voor het eerst tijdelijk werkloos werd gesteld onder dezelfde modaliteiten een aanvraag tot verlenging van de toelating indienen.
Indien de voorwaarden vermeld in het eerste lid, 1° tot 3°, niet zijn vervuld en voor zover paragraaf 2 niet van toepassing is, deelt de Rijksdienst voor Arbeidsvoorziening aan de werknemer en aan de werkgever mee dat deze laatste er vanaf de maand volgend op deze mededeling in geval van tijdelijke werkloosheid niet langer toe gehouden is aan de werknemer een papieren controlekaart af te leveren.
§ 4. De Minister kan, op eensluidend advies van het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, de in de paragrafen 2 en 3 vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-f02a2257cbb6323fe11f64db (context by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 8. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### rsz-royal-decree-1969 p-1bb61bc59121d1554434762b (context by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 3bis.<KB 2003-03-26/61, art. 1, 116; Inwerkingtreding : 01-07-2003> De toepassing van de wet wordt verruimd tot de gerechtigden op een doctoraatsbeurs, die in toepassing van de fiscale wetgeving vrijgesteld is van belasting, en tot de gerechtigden op een postdoctoraatsbeurs, voor zover de doctoraats- of postdoctoraatsbeurs toegekend wordt door een door private personen ingerichte universitaire instelling, bedoeld bij artikel 1 van het decreet van de Franse Gemeenschap van 5 september 1994 tot regeling van de universitaire studies en de academische graden of bij artikel 3 van het decreet van de Vlaamse Gemeenschap van 12 juni 1991 betreffende de universiteiten in de Vlaamse Gemeenschap; deze instelling wordt beschouwd als hun werkgever.
[2 Wat betreft de doctoraatsbeurs of de postdoctoraatsbeurs, die aan bovenvermelde voorwaarden voldoet, maar die toegekend wordt aan personen die niet in aanmerking komen voor de toepassing van de Europese verordeningen betreffende de sociale zekerheid, noch voor de toepassing van de internationale overeenkomsten inzake sociale zekerheid waar België door gebonden is, wordt de toepassing van de wet beperkt tot de regeling inzake verplichte verzekering tegen ziekte en invaliditeit, sector van de geneeskundige verzorging en uitkeringen, en tot de regeling betreffende de jaarlijkse vakantie van de werknemers.]2
----------
(1)<KB 2014-04-28/13, art. 1, 173; Inwerkingtreding : 01-01-2015>
(2)<KB 2022-10-07/12, art. 5, 234; Inwerkingtreding : 01-01-2021>
```

### rsz-royal-decree-1969 p-5a267ed9c0bc49212df1983b (cited by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 4.[1 De toepassing van de wet wordt beperkt tot de regeling betreffende de jaarlijkse vakantie van de werknemers, wat de leerlingen betreft, en dit tot 31 december van het jaar waarin ze de leeftijd van achttien jaar bereiken.]1
----------
(1)<KB 2014-06-29/21, art. 2, 176; Inwerkingtreding : 01-07-2015. Zie ook art. 3>
```

### rsz-royal-decree-1969 p-ec942b7da81af09616be6777 (context by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Art. 5.
<Opgeheven bij KB 2014-07-13/04, art. 2, 172; Inwerkingtreding : 01-10-2014>
```

### rsz-royal-decree-1969 p-e5b4ea8013efe96c543edc68 (context by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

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
Dossiernummer : 1969112801
Naar boven
Naar boven
```

### rsz-royal-decree-1969 p-31eb33aa4714c070f7f2c9a4 (cited by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Titel
1969112813
28 NOVEMBER 1969. - Koninklijk besluit tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders. (NOTA : Raadpleging van vroegere versies vanaf 27-01-1984 en tekstbijwerking tot 17-07-2026)
Publicatie: 5 december 1969
Nummer: 1969112813
bladzijde: 11753
Dossiernummer: 1969-11-28/01
Inwerkingtreding : 1 januari 1970
Erratum :Publicatie van 22 december 1970, nummer 1969112812, ERRATUM
Deze tekst wijzigt de volgende tekst:
1969112813
259 gearchiveerde versies
268 uitvoeringbesluiten
```

### rsz-royal-decree-1969 p-eaa01d816f871706b590a854 (context by lk-e4957e58-817e-4dd6-b01e-abfd13b62785)

```text
Inhoudstafel
```

