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
  "detail": "run by the remote factory executor at a1e375f364ef201d015b6f6a1c66078b04528960"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.0,
  "detail": "run by the remote factory executor at a1e375f364ef201d015b6f6a1c66078b04528960"
 }
]
```

## lk-06108d05-439a-49ec-a8b4-557ba7c49b00

- inputSha256: `da9952f1a42e0ea7152aaad45feb6867e2ef65181a7cb41ffa72dcbb7c53c346`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-12bff5a63d0fd68cf8154a56 (context), flemish-vlarem-ii-1995/p-06108d05439a19ec28b4557b (cited), flemish-vlarem-ii-1995/p-0526ab84272b6643dc045a96 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-06108d05-439a-49ec-a8b4-557ba7c49b00","kind":"obligation","title":"Separate storage and limited processing of collected bonded asbestos waste","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06108d05439a19ec28b4557b","versionStart":"2006-08-01","quote":"Het ingezamelde asbestcementafval of andere asbesthoudende afval waarin asbest in gebonden vorm aanwezig is, dient gescheiden van de rest van het bouw- en sloopafval te worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen."}],"actor":{"text":"Operator handling collected bonded asbestos-containing construction and demolition waste","evidenceIds":["e1"]},"action":{"text":"Store collected bonded asbestos waste separately; do not process it except sorting; prevent asbestos fibre dispersion.","evidenceIds":["e1"]},"conditions":[{"text":"Collected asbestos cement or other waste containing asbestos in bonded form.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule.","Not authorisation to remove or handle asbestos: occupational health, waste transport, contractor certification and current rules must be verified separately.","LR5 improvement 2026-12-25: split by sentence into lk-b772fc98-4d80-44da-80a6-1593c897dabc (separate storage), lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3 (no operation other than sorting) and lk-35492122-e6e7-4656-9d04-8586dd17b29d (measures against fibre spread); the successors cite the scope of chapter 5.2 (art. 5.2.1.1 § 1) and subsection 5.2.2.4 and limit the actor to the operator of a covered establishment. The original text is kept for history and must not be used."],"lifecycle":{"state":"SPLIT","reason":"Art. 5.2.2.4.3 has three sentences with separate, independently amendable requirements (separate storage, no operation other than sorting, measures against fibre spread); the actor also read wider than subsection 5.2.2.4. Original meaning and history are kept.","successorIds":["lk-b772fc98-4d80-44da-80a6-1593c897dabc","lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3","lk-35492122-e6e7-4656-9d04-8586dd17b29d"]}}
```

## lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3

- inputSha256: `9c5cc20c36ff3e356ac81a2bda9b7aa271e5caec526928e484c65f2fe5b9fdb6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-12bff5a63d0fd68cf8154a56 (context), flemish-vlarem-ii-1995/p-06108d05439a19ec28b4557b (cited), flemish-vlarem-ii-1995/p-0526ab84272b6643dc045a96 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-70fa94df61a7cdb3035a659b (context), flemish-vlarem-ii-1995/p-b2ab1df428daa155fede2989 (cited), flemish-vlarem-ii-1995/p-0ff0b4b248f93a418db81c97 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3","kind":"obligation","title":"VLAREM II art. 5.2.2.4.3, second sentence (version from 1 August 2006): in an establishment for the storage and treatment of non-hazardous solid waste (subsection 5.2.2.4, rubric 2), no operation other than sorting may be carried out on the collected waste with asbestos in bonded form","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06108d05439a19ec28b4557b","versionStart":"2006-08-01","quote":"Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b2ab1df428daa155fede2989","quote":"Subafdeling 5.2.2.4. Inrichtingen voor het opslaan en behandelen van [... (geschr. BVR 3 mei 2019, art. 48, I: 1 oktober 2019)] ongevaarlijke vaste afvalstoffen"}],"actor":{"text":"Operator of an establishment classified under rubric 2 of the VLAREM classification list for the storage and treatment of non-hazardous solid waste (VLAREM II subsection 5.2.2.4) that holds collected asbestos-cement waste or other waste with asbestos in bonded form.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Carries out no operation on the asbestos-containing waste other than sorting.","evidenceIds":["e1"]},"conditions":[{"text":"The establishment falls under chapter 5.2, which applies to the establishments of rubric 2 of the classification list (art. 5.2.1.1 § 1), and under subsection 5.2.2.4 (establishments for the storage and treatment of non-hazardous solid waste), in which art. 5.2.2.4.3 is placed.","evidenceIds":["e2","e3"]},{"text":"Collected asbestos-cement waste or other asbestos-containing waste in which asbestos is present in bonded form.","evidenceIds":["e1"]}],"timing":[{"text":"Article version from 1 August 2006 in the archived text.","evidenceIds":["e1"]}],"limitations":["Archived plain-text VLAREM II version (SHA-256 1acee144…); art. 5.2.2.4.3 is shown '(vanaf 2006-08-01)' and reads the same in the archived Codex texts of 10 and 13 December 2026; later amendments, permit conditions and annexes were not verified.","Art. 5.2.2.4.3 has three sentences with separate requirements; this record holds the second sentence; the first sentence (separate storage) is lk-b772fc98-4d80-44da-80a6-1593c897dabc and the third (measures against fibre spread) lk-35492122-e6e7-4656-9d04-8586dd17b29d.","The article is placed in subsection 5.2.2.4; establishments of subsection 5.2.2.1 (recycling parks, held in lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d) and of subsection 5.2.2.4bis (installations for waste from one specific construction and demolition site or road works) have their own subsections. A contractor that keeps bonded asbestos waste on its own construction site without operating such a classified establishment is not addressed by this article; other rules (waste, transport, occupational safety) may apply and are not covered here.","Art. 5.2.1.1 § 3 disapplies the conditions on the acceptance of waste, the work plan and the establishment and infrastructure for storage of waste, pending its regular removal, in the establishment where the waste is produced; whether that covers this article was not determined.","LR5 improvement 2026-12-25: split from lk-06108d05-439a-49ec-a8b4-557ba7c49b00; the scope of chapter 5.2 (art. 5.2.1.1 § 1) and the subsection heading are cited and the actor is limited to the operator of a covered establishment.","Research proposition only, not legal advice and not an executable rule; not authorisation to remove or handle asbestos; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-06108d05-439a-49ec-a8b4-557ba7c49b00","evidenceIds":["e1"],"note":"Atomic successor (art. 5.2.2.4.3, second sentence) of the compound original, from the same archived text."}]}
```

## lk-09caff0e-076e-4cc5-aebe-028ca7c49b07

- inputSha256: `ec6da20070e1fb60df5777a411cd456d123dc8e28e0a845e52b5d84a8f2c2d67`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6e25512e09a647ef3cbf6ef2 (context), flemish-vlarem-ii-1995/p-09caff0e076eecc56ebe028c (cited), flemish-vlarem-ii-1995/p-789cb4cd0ac94ee33d23d38e (context), flemish-vlarem-ii-1995/p-4ae0a4f8416ac803c57031a6 (context), flemish-vlarem-ii-1995/p-0b3c68a06d6e9aa2c15e8245 (cited), flemish-vlarem-ii-1995/p-d46b0b6145524409905c326a (cited), flemish-vlarem-ii-1995/p-4b8b63a1ba713ae89208397d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-09caff0e-076e-4cc5-aebe-028ca7c49b07","kind":"obligation","title":"VLAREM II art. 2.3.7.8.1 (version from 15 May 2008): without prejudice to the procedure of art. 2.3.7.2.2, the Flemish Environment Agency sets up a permanent reporting point where the public can, by all possible means of communication, make proposals, comments or complaints about the state of bathing-water quality; the bathing-water section applies to designated bathing waters and not to swimming pools, spa pools and other excluded enclosed waters (art. 2.3.7.1.1)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-09caff0e076eecc56ebe028c","versionStart":"2008-05-15","quote":"Met behoud van de toepassing van de procedure vermeld in artikel 2.3.7.2.2, richt de Vlaamse Milieumaatschappij een permanent meldpunt op. Via dat meldpunt kan het publiek met alle mogelijke communicatiemiddelen voorstellen, opmerkingen of klachten formuleren over de toestand van de zwemwaterkwaliteit."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b3c68a06d6e9aa2c15e8245","versionStart":"2019-01-01","quote":"§ 2. Deze afdeling is van toepassing op alle zwemwateren, aangewezen conform de bepalingen van deze afdeling."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d46b0b6145524409905c326a","versionStart":"2019-01-01","quote":"§ 3. Deze afdeling is niet van toepassing op :"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d46b0b6145524409905c326a","versionStart":"2019-01-01","quote":"1° zwembaden en gezondheidsbaden;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d46b0b6145524409905c326a","versionStart":"2019-01-01","quote":"2° ingesloten wateren die behandeld worden of gebruikt worden voor therapeutische doeleinden;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d46b0b6145524409905c326a","versionStart":"2019-01-01","quote":"3° kunstmatig gecreëerde, van het oppervlaktewater en het grondwater gescheiden ingesloten wateren."}],"actor":{"text":"Flemish Environment Agency (VMM)","evidenceIds":["e1"]},"action":{"text":"Sets up a permanent reporting point through which the public can make proposals, comments or complaints about the state of bathing-water quality by all possible means of communication.","evidenceIds":["e1"]},"conditions":[{"text":"Without prejudice to the procedure in article 2.3.7.2.2 (public consultation on the draft list of bathing waters).","evidenceIds":["e1"]},{"text":"The section on bathing water applies to all bathing waters designated under that section (art. 2.3.7.1.1 § 2).","evidenceIds":["e2"]}],"exceptions":[{"text":"The section does not apply to swimming pools and spa pools, to enclosed waters that are treated or used for therapeutic purposes, or to artificially created enclosed waters separated from surface water and groundwater (art. 2.3.7.1.1 § 3).","evidenceIds":["e3","e4","e5","e6"]}],"timing":[{"text":"Article version from 15 May 2008 in the archived text.","evidenceIds":["e1"]}],"limitations":["Archived plain-text VLAREM II version (SHA-256 1acee144…); art. 2.3.7.8.1 is shown '(vanaf 2008-05-15)' and art. 2.3.7.1.1 '(vanaf 2019-01-01)'; art. 2.3.7.8.1 reads the same in the archived Codex texts of 10 and 13 December 2026. Later amendments were not verified.","This is a duty of the Flemish Environment Agency, not of a construction company; for construction work it is context only and creates no compliance duty for a contractor.","LR5 improvement 2026-12-25: the scope of the bathing-water section (art. 2.3.7.1.1 §§ 2-3) is added as a condition and an exception, the communication means are stated in the action, and the actor's role is stated as an agency duty.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-35492122-e6e7-4656-9d04-8586dd17b29d

- inputSha256: `6f8546fe6d3e99f6089ca681750a49ea28f1b6c99b4dc6d05632063ec17f6973`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-12bff5a63d0fd68cf8154a56 (context), flemish-vlarem-ii-1995/p-06108d05439a19ec28b4557b (cited), flemish-vlarem-ii-1995/p-0526ab84272b6643dc045a96 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-70fa94df61a7cdb3035a659b (context), flemish-vlarem-ii-1995/p-b2ab1df428daa155fede2989 (cited), flemish-vlarem-ii-1995/p-0ff0b4b248f93a418db81c97 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35492122-e6e7-4656-9d04-8586dd17b29d","kind":"obligation","title":"VLAREM II art. 5.2.2.4.3, third sentence (version from 1 August 2006): in an establishment for the storage and treatment of non-hazardous solid waste (subsection 5.2.2.4, rubric 2) that holds collected waste with asbestos in bonded form, all necessary measures are taken to prevent the spread of asbestos fibres","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06108d05439a19ec28b4557b","versionStart":"2006-08-01","quote":"Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b2ab1df428daa155fede2989","quote":"Subafdeling 5.2.2.4. Inrichtingen voor het opslaan en behandelen van [... (geschr. BVR 3 mei 2019, art. 48, I: 1 oktober 2019)] ongevaarlijke vaste afvalstoffen"}],"actor":{"text":"Operator of an establishment classified under rubric 2 of the VLAREM classification list for the storage and treatment of non-hazardous solid waste (VLAREM II subsection 5.2.2.4) that holds collected asbestos-cement waste or other waste with asbestos in bonded form.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Takes all necessary measures to prevent the spread of asbestos fibres.","evidenceIds":["e1"]},"conditions":[{"text":"The establishment falls under chapter 5.2, which applies to the establishments of rubric 2 of the classification list (art. 5.2.1.1 § 1), and under subsection 5.2.2.4 (establishments for the storage and treatment of non-hazardous solid waste), in which art. 5.2.2.4.3 is placed.","evidenceIds":["e2","e3"]},{"text":"Collected asbestos-cement waste or other asbestos-containing waste in which asbestos is present in bonded form.","evidenceIds":["e1"]}],"timing":[{"text":"Article version from 1 August 2006 in the archived text.","evidenceIds":["e1"]}],"limitations":["Archived plain-text VLAREM II version (SHA-256 1acee144…); art. 5.2.2.4.3 is shown '(vanaf 2006-08-01)' and reads the same in the archived Codex texts of 10 and 13 December 2026; later amendments, permit conditions and annexes were not verified.","Art. 5.2.2.4.3 has three sentences with separate requirements; this record holds the third sentence; the first sentence (separate storage) is lk-b772fc98-4d80-44da-80a6-1593c897dabc and the second (no operation other than sorting) lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3.","The article is placed in subsection 5.2.2.4; establishments of subsection 5.2.2.1 (recycling parks, held in lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d) and of subsection 5.2.2.4bis (installations for waste from one specific construction and demolition site or road works) have their own subsections. A contractor that keeps bonded asbestos waste on its own construction site without operating such a classified establishment is not addressed by this article; other rules (waste, transport, occupational safety) may apply and are not covered here.","Art. 5.2.1.1 § 3 disapplies the conditions on the acceptance of waste, the work plan and the establishment and infrastructure for storage of waste, pending its regular removal, in the establishment where the waste is produced; whether that covers this article was not determined.","LR5 improvement 2026-12-25: split from lk-06108d05-439a-49ec-a8b4-557ba7c49b00; the scope of chapter 5.2 (art. 5.2.1.1 § 1) and the subsection heading are cited and the actor is limited to the operator of a covered establishment.","Research proposition only, not legal advice and not an executable rule; not authorisation to remove or handle asbestos; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-06108d05-439a-49ec-a8b4-557ba7c49b00","evidenceIds":["e1"],"note":"Atomic successor (art. 5.2.2.4.3, third sentence) of the compound original, from the same archived text."}]}
```

## lk-4d20ec79-f562-4588-93fe-8b6808ce782e

- inputSha256: `6af5f34dfe1e220ce1e9b5aac460e844c11557ff47744b7a9ca06e0e1e69ca29`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-4c1f84f6cbdfd12e5ce64fdd (context), flemish-permit-government-decree-2015/p-1e1387f6ab0fb476f20e5e6d (cited), flemish-permit-government-decree-2015/p-bf41269b50a6c999837ff4ac (cited), flemish-permit-government-decree-2015/p-9866069a63e559d5b7a456a5 (context), flemish-permit-government-decree-2015/p-ad48a4af4c997e9ac0b3dca8 (cited), flemish-permit-government-decree-2015/p-f502453b0b7e5f00cb55615d (context), flemish-permit-government-decree-2015/p-8ceb41955f3238539e2dced1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4d20ec79-f562-4588-93fe-8b6808ce782e","kind":"obligation","title":"Omgevingsvergunningsbesluit addendum R53B question 9 (version from 3 November 2026): for a temporary or permanent dewatering whose water is returned underground (question 7), the file states the minimum flow to be returned and the quality of the dewatering water and, where relevant, describes the treatment installation and its removal efficiency if known; to use the VLAREM II adjustment option on the quality of the returned water (art. 5.53.6.1.3 § 2 or art. 5.53.6.1/1.3 § 3) the applicant adds a study of its effects and a Q2 request for adjustment of the sectoral conditions, and to use the adjustment option on the duty to return water (art. 5.53.6.1.3 § 2) a Q2 request","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-1e1387f6ab0fb476f20e5e6d","versionId":"1552759","versionStart":"2026-11-03","quote":"weer in de ondergrond brengen. Vul vraag 8 en 9 in."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"bij een proefbemaling (indelingsrubriek 53.1.1°): vraag 1, 2, 4, 5, 11, 12 en 13;\nbij een tijdelijke bemaling (indelingsrubriek 53.2): vraag 1, en 4 tot en met 13;\nbij een permanente bemaling (indelingsrubriek 53.5): vraag 3 tot en met 13, en 16 tot en met 18;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"9 Geef een beschrijving van het weer in de ondergrond brengen van bemalingswater.\nSpecificeer het debiet dat u minimaal beoogt weer in de ondergrond te brengen, en de kwaliteit van het bemalingswater. Geef, als dat relevant is, een beschrijving van de zuiveringsinstallatie en vermeld het verwijderingsrendement als dat bekend is."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §2, of van artikel 5.53.6.1/1.3, §3, van titel II van VLAREM met betrekking tot de kwaliteit van het weer in de ondergrond gebrachte bemalingswater, voegt u een studie toe waarin de effecten van het weer in de ondergrond gebrachte bemalingswater op de omgeving beschreven worden. De studie bevat minstens de volgende gegevens: de kwaliteit van de watervoerende laag waarin het bemalingswater zal worden teruggebracht en de verwachte kwaliteit van het bemalingswater (gestaafd met analyses), een beschrijving van de omgeving van de retourzone en de verwachte effecten van de retour (kwaliteitsverandering van het ontvangende grondwater). De studie bevat een voorstel van kwaliteitsnormen waaraan het bemalingswater dat weer in de ondergrond wordt gebracht, moet voldoen, en, als dat relevant is, een analyse- en monitoringsprotocol. Aanvullend moet een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §2, van titel II van VLAREM met betrekking tot de verplichting om bemalingswater weer in de ondergrond te brengen, moet ook een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden."}],"actor":{"text":"Applicant or notifier for a temporary (rubric 53.2) or permanent (rubric 53.5) dewatering whose water is returned underground.","evidenceIds":["e1","e2"]},"action":{"text":"Describes the return of dewatering water underground: the minimum flow to be returned, the quality of the dewatering water and, where relevant, the treatment installation and its removal efficiency if known; adds the study and Q2 request when using a VLAREM II adjustment option.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Only where question 7 indicates that dewatering water is returned underground.","evidenceIds":["e1"]},{"text":"Asked for temporary (rubric 53.2) and permanent (rubric 53.5) dewatering; not for a test dewatering (rubric 53.1.1°).","evidenceIds":["e2"]},{"text":"Adjustment on the quality of the returned water (art. 5.53.6.1.3 § 2 or art. 5.53.6.1/1.3 § 3 of VLAREM II): a study of the effects on the surroundings with at least the quality of the receiving aquifer and the expected quality of the dewatering water (backed by analyses), a description of the surroundings of the return zone and the expected effects of the return, a proposal of quality norms and, where relevant, an analysis and monitoring protocol, plus a Q2 request for adjustment of the sectoral conditions.","evidenceIds":["e4"]},{"text":"Adjustment on the duty to return dewatering water underground (art. 5.53.6.1.3 § 2 of VLAREM II): a Q2 request for adjustment of the sectoral conditions.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text of addendum R53B in annex 2, Codex version 1552759 from 3 November 2026, which shows no end date in the archive. Later amendments were not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. It is not itself the source of the underlying obligations.","The VLAREM II articles referred to are recorded from VLAREM II itself, for example art. 5.53.6.1.3 § 2 in lk-f8974110-ec62-46e8-80b9-dbe599716ce6 and lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434 and art. 5.53.6.1/1.3 §§ 3 to 5 in lk-864c8646-c0df-43cf-a00f-48977a8401b6; this record states only what the file must contain. The adjustment itself is decided in the permit, not by the form.","Question 8 (the places where the water is returned) is not covered here. Question 10 on useful use of dewatering water is recorded in lk-b4268068-fa6c-4cde-9d98-9a2643991009.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-97593bd2-9af9-49e3-bf11-6beece4b87f2","evidenceIds":["e1","e3"],"note":"Question 9 (return underground) of the original record, from the same archived form text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015 (version 3 November 2026), the form library that holds addendum R53B. The act that made this version is not archived, so it is not verified whether files lodged earlier keep the old form, and an earlier wording may have applied before. The VLAREM II adjustment options referred to have their own start, not dated here."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-52be1a2a-50e5-4df6-aacf-57b2f1316c3f

- inputSha256: `2fafdafa53d8b54fd127263efc5e179ca6717ca971e03751dfd533165b3bd8af`
- dependencyDigests: `{"lk-827f6d2e-8ad9-45f7-b71c-033530861c5d": "efc879ee86cfce0749d2e31a59e397c4f9ea9c02c6d01c075ae5b592cf629991"}`
- passages: flemish-permit-government-decree-2015/p-76849167ca202f83d6c86e9e (context), flemish-permit-government-decree-2015/p-9f4c4da3c6656edeb33363b6 (cited), flemish-permit-government-decree-2015/p-740e8953309035019e1cdb5e (context), flemish-permit-annexes-ministerial-amendment-2025-11-21/p-60fe2b56aaa37f10dac36447 (context), flemish-permit-annexes-ministerial-amendment-2025-11-21/p-ae27f9f84c4f58008ac03cef (cited), flemish-permit-annexes-ministerial-amendment-2025-11-21/p-bc5a3b6907b37eb83303e94a (context), flemish-rainwater-decree-2023/p-18a7fac83783015e8050afec (context), flemish-rainwater-decree-2023/p-e230f7c7fa07d865dd073e3a (cited), flemish-rainwater-decree-2023/p-0b10f6680b331fa6ea4ad361 (context), flemish-permit-government-decree-2015/p-ff03da5f38063fdd9f952554 (cited), flemish-permit-government-decree-2015/p-212daf195571fd61271f5526 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52be1a2a-50e5-4df6-aacf-57b2f1316c3f","kind":"threshold","title":"Omgevingsvergunningsbesluit addendum B25a questions 22 to 26 (version from 1 December 2025): where an infiltration facility can be built, the form asks for the regulation's minimum volume (33 litres per m² of draining surface Z) and minimum area (8% of Z, that is Z divided by 12.5) and for the volume, area and depth of the facility to be built, with a reasoned document if it falls short of either minimum; when Z exceeds 1000 m² and the facility is deeper than 50 cm the application shows with a groundwater-level measurement and at least three infiltration tests that the construction is sound; an underground facility needs a reasoned document showing that underground construction is unavoidable","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9f4c4da3c6656edeb33363b6","versionId":"1534814","versionStart":"2025-12-01","quote":"22 Kunt u om technische redenen geen infiltratievoorziening plaatsen?"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9f4c4da3c6656edeb33363b6","versionId":"1534814","versionStart":"2025-12-01","quote":"nee. Ga naar vraag 23.\n23 Hoeveel bedragen volgens de verordening het minimale buffervolume en de minimale oppervlakte van de infiltratievoorziening?\nHet volume van de infiltratievoorziening bedraagt minimaal 33 liter per m² afwaterende oppervlakte Z, berekend in vraag 21.\nDe oppervlakte van de infiltratievoorziening bedraagt minimaal 8 procent van de afwaterende oppervlakte Z, berekend in vraag 21. Om de minimale oppervlakte te berekenen, deelt u oppervlakte Z door 12,5."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9f4c4da3c6656edeb33363b6","versionId":"1534814","versionStart":"2025-12-01","quote":"Als uw voorziening het minimale volume of de minimale oppervlakte, vermeld in vraag 23, niet bereikt, toont u gemotiveerd aan dat de oplossing die u voorstelt, een afdoende buffer- en infiltratiecapaciteit heeft. Neem die motivering op in een document dat u bij dit formulier voegt."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9f4c4da3c6656edeb33363b6","versionId":"1534814","versionStart":"2025-12-01","quote":"Als de afwaterende oppervlakte Z, berekend in vraag 21, groter dan 1000 vierkante meter is, en de infiltratievoorziening dieper dan 50 centimeter is, wordt in de vergunningsaanvraag aan de hand van een grondwaterpeilmeting en minstens drie infiltratieproeven aangetoond dat de wijze van aanleg verantwoord is.\nNeem de metingen op in een document dat u bij dit formulier voegt."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9f4c4da3c6656edeb33363b6","versionId":"1534814","versionStart":"2025-12-01","quote":"Infiltratievoorzieningen worden bovengronds aangelegd, tenzij u gemotiveerd aantoont dat de ondergrondse aanleg onvermijdbaar is."},{"id":"e6","sourceId":"flemish-permit-annexes-ministerial-amendment-2025-11-21","passageId":"p-ae27f9f84c4f58008ac03cef","quote":"Op vergunningsaanvragen die zijn ingediend vóór 1 december 2025, zijn de bijlagen bij het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, zoals van kracht op 30 november 2025, van toepassing."},{"id":"e7","sourceId":"flemish-rainwater-decree-2023","passageId":"p-e230f7c7fa07d865dd073e3a","quote":"Op gemotiveerd verzoek van de vergunningsaanvrager, kan de bevoegde overheid, vermeld in artikel 15 of 52 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van dit besluit als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ff03da5f38063fdd9f952554","versionId":"1534814","versionStart":"2025-12-01","quote":"30 Vraagt u een uitzondering op de verplichtingen van de verordening?\nOp uw gemotiveerd verzoek kan de bevoegde overheid bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van de verordening als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is."}],"actor":{"text":"Applicant or notifier of acts subject to the Rainwater Regulation 2023 who must provide an infiltration facility and answers in question 22 that one can be built.","evidenceIds":["e1","e2"]},"action":{"text":"States the regulation's minimum volume and area of the infiltration facility and the volume, area and depth of the facility to be built, and attaches the documents the form names.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Questions 23 to 26 follow the answer 'no' to question 22 (no technical reason prevents an infiltration facility).","evidenceIds":["e1","e2"]},{"text":"Groundwater-level measurement and at least three infiltration tests, in an attached document, when Z exceeds 1000 m² and the facility is deeper than 50 cm.","evidenceIds":["e4"]},{"text":"Underground construction only with a reasoned demonstration, in an attached document, that it is unavoidable.","evidenceIds":["e5"]},{"text":"If the facility to be built does not reach the minimum volume or area of question 23, the form asks for a reasoned demonstration, in an attached document, that the proposed solution has sufficient buffer and infiltration capacity. This is a form instruction, not a derogation: art. 8 of the Rainwater Regulation 2023 sets the minimums without such an option.","evidenceIds":["e3"]}],"exceptions":[{"text":"Under art. 12 of the Rainwater Regulation 2023 the competent authority may, at the applicant's reasoned request and when assessing the permit application, grant exceptions to the regulation's obligations where specific reasons relating to use possibilities, legal rules or local site characteristics justify or require it; the form asks for such a request in question 30.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Infiltration facility: volume at least 33 litres per m² of Z; area at least 8% of Z (Z divided by 12.5). Tests above 1000 m² of Z with a depth over 50 cm.","evidenceIds":["e2","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text of addendum B25a in annex 2, Codex version 1534814 from 1 December 2025, which shows no end date in the archive. Later amendments were not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. It is not itself the source of the underlying obligations.","The binding rules are art. 8 §§ 3 and 4 of the Rainwater Regulation 2023 (lk-827f6d2e-8ad9-45f7-b71c-033530861c5d) and, for exceptions, its art. 12; where the form and the regulation differ, the regulation governs. Art. 8 § 4 sets the same figures (infiltration surface at least 8%, buffer volume at least 33 litres per m² of the counted draining surface, measurement and at least three infiltration tests above 1000 m² and deeper than 50 cm) and art. 8 § 3 the above-ground rule.","Art. 8 § 1 of the regulation leaves out properties whose cadastral parcels together are smaller than 120 m²; the form asks this in question 17, which this record does not cover. The draining surface Z is calculated in form questions 18 to 21 (counted surface of art. 8 § 2, lk-67c68819-9177-47c4-a7f1-f42e255d3157), also not covered here.","Where an infiltration facility cannot be built for technical reasons, form questions 22, 27 and 28 on the buffer facility apply instead; they are recorded in lk-c3f4bec7-a797-4768-b4d0-394e484ab431.","A display in Flie could at most reproduce the company's own design figures; it must not compute or claim compliance of a design.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9357d3ca-2b90-4708-91bf-53b088598a04","evidenceIds":["e1","e2"],"note":"Infiltration branch (questions 22 'no' to 26) of the original record, from the same archived form text."},{"type":"DEPENDS_ON","target":"lk-827f6d2e-8ad9-45f7-b71c-033530861c5d","evidenceIds":["e2"],"note":"Question 23 asks for the minimums 'volgens de verordening'; the binding minimums, the test duty and the above-ground rule are art. 8 §§ 3 and 4 of the Rainwater Regulation 2023, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e2","e6"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015 that holds addendum B25a. Under Art. 8 of the Ministerial Decree of 21 November 2025, permit applications filed before 1 December 2025 keep the annexes as in force on 30 November 2025. The sizing rules of art. 8 of the Rainwater Regulation 2023 apply from 2 October 2023, and the earlier form may have asked the same."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9357d3ca-2b90-4708-91bf-53b088598a04

- inputSha256: `850eeafa373a49d92ca2460911fc5095d826549433e71d3b6d2a7358ab548f2d`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-76849167ca202f83d6c86e9e (context), flemish-permit-government-decree-2015/p-9f4c4da3c6656edeb33363b6 (cited), flemish-permit-government-decree-2015/p-740e8953309035019e1cdb5e (cited), flemish-permit-government-decree-2015/p-ff03da5f38063fdd9f952554 (context), flemish-permit-annexes-ministerial-amendment-2025-11-21/p-60fe2b56aaa37f10dac36447 (context), flemish-permit-annexes-ministerial-amendment-2025-11-21/p-ae27f9f84c4f58008ac03cef (cited), flemish-permit-annexes-ministerial-amendment-2025-11-21/p-bc5a3b6907b37eb83303e94a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9357d3ca-2b90-4708-91bf-53b088598a04","kind":"threshold","title":"Omgevingsvergunningsbesluit addendum B25a questions 22-28 (version from 1 December 2025): the form sizes the infiltration facility at a minimum of 33 litres per m² of draining surface Z and a minimum area of 8% of Z (Z divided by 12.5), requires a groundwater-level measurement and at least three infiltration tests when Z exceeds 1000 m² and the facility is deeper than 50 cm, asks for justification of an underground facility, and where infiltration is technically impossible and Z exceeds 1000 m² requires a buffer of at least 43 litres per m² with a maximum discharge of 5 l/s/ha","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9f4c4da3c6656edeb33363b6","versionId":"1534814","versionStart":"2025-12-01","quote":"Het volume van de infiltratievoorziening bedraagt minimaal 33 liter per m² afwaterende oppervlakte Z, berekend in vraag 21.\nDe oppervlakte van de infiltratievoorziening bedraagt minimaal 8 procent van de afwaterende oppervlakte Z, berekend in vraag 21. Om de minimale oppervlakte te berekenen, deelt u oppervlakte Z door 12,5."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9f4c4da3c6656edeb33363b6","versionId":"1534814","versionStart":"2025-12-01","quote":"Als de afwaterende oppervlakte Z, berekend in vraag 21, groter dan 1000 vierkante meter is, en de infiltratievoorziening dieper dan 50 centimeter is, wordt in de vergunningsaanvraag aan de hand van een grondwaterpeilmeting en minstens drie infiltratieproeven aangetoond dat de wijze van aanleg verantwoord is."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9f4c4da3c6656edeb33363b6","versionId":"1534814","versionStart":"2025-12-01","quote":"Infiltratievoorzieningen worden bovengronds aangelegd, tenzij u gemotiveerd aantoont dat de ondergrondse aanleg onvermijdbaar is."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-740e8953309035019e1cdb5e","versionId":"1534814","versionStart":"2025-12-01","quote":"U moet een buffervoorziening plaatsen waarvan het maximale lozingsdebiet 5 l/s/ha bedraagt van de in rekening te brengen afwaterende oppervlakte Z. Het volume van de buffervoorziening bedraagt minimaal 43 liter per m² afwaterende oppervlakte Z."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-740e8953309035019e1cdb5e","versionId":"1534814","versionStart":"2025-12-01","quote":"U hebt aangegeven dat u om technische redenen geen infiltratievoorziening kunt plaatsen en dat de afwaterende oppervlakte groter dan 1000 m² is."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9f4c4da3c6656edeb33363b6","versionId":"1534814","versionStart":"2025-12-01","quote":"Als uw voorziening het minimale volume of de minimale oppervlakte, vermeld in vraag 23, niet bereikt, toont u gemotiveerd aan dat de oplossing die u voorstelt, een afdoende buffer- en infiltratiecapaciteit heeft."},{"id":"e7","sourceId":"flemish-permit-annexes-ministerial-amendment-2025-11-21","passageId":"p-ae27f9f84c4f58008ac03cef","quote":"Op vergunningsaanvragen die zijn ingediend vóór 1 december 2025, zijn de bijlagen bij het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, zoals van kracht op 30 november 2025, van toepassing."}],"actor":{"text":"Applicant or notifier of acts subject to the Rainwater Regulation 2023 who must provide an infiltration or buffer facility.","evidenceIds":["e1","e5"]},"action":{"text":"Dimensions the infiltration facility (or, where infiltration is technically impossible above 1000 m², the buffer facility) and justifies deviations in an attached document.","evidenceIds":["e1","e4","e6"]},"conditions":[{"text":"Groundwater-level measurement and at least three infiltration tests when Z > 1000 m² and depth > 50 cm.","evidenceIds":["e2"]},{"text":"Underground construction only with a reasoned demonstration that it is unavoidable.","evidenceIds":["e3"]}],"exceptions":[{"text":"A smaller facility may be proposed with reasons showing sufficient buffer and infiltration capacity.","evidenceIds":["e6"]}],"quantities":[{"text":"Infiltration: at least 33 l/m² of Z and 8% of Z. Buffer: at least 43 l/m² of Z with a maximum discharge of 5 l/s/ha.","evidenceIds":["e1","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 1 December 2025. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The binding sizing rules are arts. 8 and 9 of the Rainwater Regulation 2023, recorded from the regulation itself in lk-67c68819-9177-47c4-a7f1-f42e255d3157, lk-827f6d2e-8ad9-45f7-b71c-033530861c5d and lk-40b5938b-1243-48cf-b897-09b963cab401. The form's figures match them, with two differences. Art. 9 requires the buffer facility where the draining surface is 1000 m² or more ('groter dan of gelijk is aan 1000 vierkante meter'), while the form says larger than 1000 m². And arts. 8 and 9 contain no option of a smaller facility with reasons (form questions 24 and 28); the regulation's own route for deviating is an exception granted by the competent authority on a reasoned request under art. 12. The regulation is the legal instrument where they differ. Art. 8 § 1 also leaves out properties whose cadastral parcels are together smaller than 120 m², which these form questions do not repeat. The draining surface Z is calculated in earlier questions of the form that were not all part of this batch.","A display in Flie could at most reproduce the company's own design figures; it must not compute or claim compliance of a design.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","The binding sizing rules are arts. 8 and 9 of the Rainwater Regulation 2023, which are in another research batch and were only read as context here (they match the form's figures, except that art. 9 requires the buffer facility from a counted surface 'groter dan of gelijk aan 1000 vierkante meter', where the form says 'groter dan 1000 m²'; the article governs). The draining surface Z is calculated in earlier questions of the form that were not all part of this batch."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e1","e4","e7"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015 that holds addendum B25a. Under Art. 8 of the Ministerial Decree of 21 November 2025, permit applications filed before 1 December 2025 keep the earlier annexes. The sizing rules in Arts. 8 and 9 of the Rainwater Regulation 2023 are older, and the earlier form may have asked the same."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"},"lifecycle":{"state":"SPLIT","reason":"Split by form branch: questions 22 to 26 (infiltration facility, mirroring art. 8 of the Rainwater Regulation 2023) and questions 22, 27 and 28 (buffer facility where infiltration is technically impossible and Z exceeds 1000 m², mirroring art. 9) have separate triggers and consequences. Original text and history are kept.","successorIds":["lk-52be1a2a-50e5-4df6-aacf-57b2f1316c3f","lk-c3f4bec7-a797-4768-b4d0-394e484ab431"]}}
```

## lk-97593bd2-9af9-49e3-bf11-6beece4b87f2

- inputSha256: `0f77d6486342c4740e7246d8877748f68456c58c5ba33a17bd61815f1c59090c`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-1e1387f6ab0fb476f20e5e6d (cited), flemish-permit-government-decree-2015/p-bf41269b50a6c999837ff4ac (cited), flemish-permit-government-decree-2015/p-8ceb41955f3238539e2dced1 (context), flemish-permit-government-decree-2015/p-4c1f84f6cbdfd12e5ce64fdd (context), flemish-permit-government-decree-2015/p-9866069a63e559d5b7a456a5 (context), flemish-permit-government-decree-2015/p-ad48a4af4c997e9ac0b3dca8 (cited), flemish-permit-government-decree-2015/p-f502453b0b7e5f00cb55615d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-97593bd2-9af9-49e3-bf11-6beece4b87f2","kind":"obligation","title":"Omgevingsvergunningsbesluit addendum R53B questions 9-10 (version from 3 November 2026): the file for a temporary or permanent dewatering states, where water is returned underground, the minimum flow to be returned and its quality and, where water is put to use, how and for what; an applicant who wants to use the VLAREM II adjustment options on the quality of returned water, on the duty to return water, on useful use of water from parcels with expected groundwater pollution or on the hours in which water may be made available adds the study, evidence or hindrance measures the form names and a Q2 request for adjustment of the sectoral conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Specificeer het debiet dat u minimaal beoogt weer in de ondergrond te brengen, en de kwaliteit van het bemalingswater."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"De studie bevat minstens de volgende gegevens: de kwaliteit van de watervoerende laag waarin het bemalingswater zal worden teruggebracht en de verwachte kwaliteit van het bemalingswater (gestaafd met analyses), een beschrijving van de omgeving van de retourzone en de verwachte effecten van de retour (kwaliteitsverandering van het ontvangende grondwater). De studie bevat een voorstel van kwaliteitsnormen waaraan het bemalingswater dat weer in de ondergrond wordt gebracht, moet voldoen, en, als dat relevant is, een analyse- en monitoringsprotocol. Aanvullend moet een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §2, van titel II van VLAREM met betrekking tot de verplichting om bemalingswater weer in de ondergrond te brengen, moet ook een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §3, of van artikel 5.53.6.1/1.3, §4, van titel II van VLAREM met betrekking tot het nuttige gebruik van bemalingswater, afkomstig van percelen waar verontreiniging in het grondwater wordt verwacht, voegt u bewijsstukken toe waaruit blijkt dat de kwaliteit van het bemalingswater geschikt is voor nuttig gebruik."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §3, of van artikel 5.53.6.1/1.3, §4, van titel II van VLAREM met betrekking tot de uren waarin het bemalingswater ter beschikking mag worden gesteld, duidt u welke maatregelen genomen worden om de hinder te beperken."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-1e1387f6ab0fb476f20e5e6d","versionId":"1552759","versionStart":"2026-11-03","quote":"weer in de ondergrond brengen. Vul vraag 8 en 9 in.\nnuttige aanwending van bemalingswater. Vul vraag 10 in."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"bij een proefbemaling (indelingsrubriek 53.1.1°): vraag 1, 2, 4, 5, 11, 12 en 13;\nbij een tijdelijke bemaling (indelingsrubriek 53.2): vraag 1, en 4 tot en met 13;\nbij een permanente bemaling (indelingsrubriek 53.5): vraag 3 tot en met 13, en 16 tot en met 18;"},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Beschrijf hoe en waarvoor het bemalingswater nuttig aangewend zal worden."}],"actor":{"text":"Applicant or notifier for a temporary (rubric 53.2) or permanent (rubric 53.5) dewatering.","evidenceIds":["e1","e7"]},"action":{"text":"Describes the return of dewatering water underground and its useful use, and adds the required study, evidence and Q2 request when deviating from the VLAREM II sectoral conditions.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Question 9 only where water is returned underground; question 10 only where it is put to use.","evidenceIds":["e6","e8"]},{"text":"Neither question is asked for a test dewatering (rubric 53.1.1°).","evidenceIds":["e7"]},{"text":"Quality deviation for returned water: study with quality of the aquifer and of the water, the surroundings and expected effects, proposed quality norms and, where relevant, an analysis and monitoring protocol.","evidenceIds":["e2"]},{"text":"Useful use of water from parcels with expected groundwater pollution: evidence that the quality is suitable.","evidenceIds":["e4"]},{"text":"Deviation on the hours water may be made available: measures to limit hindrance.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The VLAREM II articles referred to (5.53.6.1.3 §§ 2-3 and 5.53.6.1/1.3 §§ 3-4) are covered by existing propositions from batch P1-090 (for example lk-864c8646-c0df-43cf-a00f-48977a8401b6); this proposition records only what the file must contain to ask for an adjustment.","LR5 improvement 2026-12-24: the two questions are limited to the dewaterings that must answer them, and the quote on the content of the study is extended.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e5","e8"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015 (version 3 November 2026), the form library that holds questions 9 and 10 of addendum R53B. The act that made this version is not archived, so it is not verified whether files lodged earlier keep the old form, and an earlier wording may have applied before. The adjustment options in VLAREM II section 5.53.6.1 have their own start, not dated here."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"},"lifecycle":{"state":"SPLIT","reason":"Split by question: question 9 (return of dewatering water underground) and question 10 (useful use) are separate branches chosen in question 7, with separate VLAREM II adjustment options. Original text and history are kept.","successorIds":["lk-4d20ec79-f562-4588-93fe-8b6808ce782e","lk-b4268068-fa6c-4cde-9d98-9a2643991009"]}}
```

## lk-b4268068-fa6c-4cde-9d98-9a2643991009

- inputSha256: `9a7e3b8be94e0f088c2629a5c532fbb1bad153b0c398c7147ff32a9d85ffb366`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-4c1f84f6cbdfd12e5ce64fdd (context), flemish-permit-government-decree-2015/p-1e1387f6ab0fb476f20e5e6d (cited), flemish-permit-government-decree-2015/p-bf41269b50a6c999837ff4ac (cited), flemish-permit-government-decree-2015/p-9866069a63e559d5b7a456a5 (context), flemish-permit-government-decree-2015/p-ad48a4af4c997e9ac0b3dca8 (cited), flemish-permit-government-decree-2015/p-f502453b0b7e5f00cb55615d (context), flemish-permit-government-decree-2015/p-8ceb41955f3238539e2dced1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4268068-fa6c-4cde-9d98-9a2643991009","kind":"obligation","title":"Omgevingsvergunningsbesluit addendum R53B question 10 (version from 3 November 2026): for a temporary or permanent dewatering whose water is put to useful use (question 7), the file describes how and for what the water will be used; to use the VLAREM II adjustment option (art. 5.53.6.1.3 § 3 or art. 5.53.6.1/1.3 § 4) on useful use of water from parcels where groundwater pollution is expected the applicant adds evidence that its quality is suitable, to use it on the hours in which the water may be made available the applicant states the measures to limit hindrance, and the form adds a Q2 request for adjustment of the sectoral conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-1e1387f6ab0fb476f20e5e6d","versionId":"1552759","versionStart":"2026-11-03","quote":"nuttige aanwending van bemalingswater. Vul vraag 10 in."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"bij een proefbemaling (indelingsrubriek 53.1.1°): vraag 1, 2, 4, 5, 11, 12 en 13;\nbij een tijdelijke bemaling (indelingsrubriek 53.2): vraag 1, en 4 tot en met 13;\nbij een permanente bemaling (indelingsrubriek 53.5): vraag 3 tot en met 13, en 16 tot en met 18;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"10 Beschrijf hoe en waarvoor het bemalingswater nuttig aangewend zal worden."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §3, of van artikel 5.53.6.1/1.3, §4, van titel II van VLAREM met betrekking tot het nuttige gebruik van bemalingswater, afkomstig van percelen waar verontreiniging in het grondwater wordt verwacht, voegt u bewijsstukken toe waaruit blijkt dat de kwaliteit van het bemalingswater geschikt is voor nuttig gebruik."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §3, of van artikel 5.53.6.1/1.3, §4, van titel II van VLAREM met betrekking tot de uren waarin het bemalingswater ter beschikking mag worden gesteld, duidt u welke maatregelen genomen worden om de hinder te beperken.\nAanvullend moet een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden."}],"actor":{"text":"Applicant or notifier for a temporary (rubric 53.2) or permanent (rubric 53.5) dewatering whose water is put to useful use.","evidenceIds":["e1","e2"]},"action":{"text":"Describes how and for what the dewatering water will be used and adds the evidence, hindrance measures and Q2 request when using a VLAREM II adjustment option.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Only where question 7 indicates useful use of dewatering water.","evidenceIds":["e1"]},{"text":"Asked for temporary (rubric 53.2) and permanent (rubric 53.5) dewatering; not for a test dewatering (rubric 53.1.1°).","evidenceIds":["e2"]},{"text":"Adjustment on useful use of water from parcels where groundwater pollution is expected (art. 5.53.6.1.3 § 3 or art. 5.53.6.1/1.3 § 4 of VLAREM II): evidence that the quality of the dewatering water is suitable for useful use.","evidenceIds":["e4"]},{"text":"Adjustment on the hours in which the water may be made available (same articles): the measures taken to limit hindrance.","evidenceIds":["e5"]},{"text":"After these two adjustment options the form adds that a Q2 request for adjustment of the sectoral conditions must be attached.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text of addendum R53B in annex 2, Codex version 1552759 from 3 November 2026, which shows no end date in the archive. Later amendments were not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. It is not itself the source of the underlying obligations.","The VLAREM II articles referred to are recorded from VLAREM II itself, for example art. 5.53.6.1.3 § 3 in lk-98170aa2-3ec1-4caa-988e-5c9479d78173 and art. 5.53.6.1/1.3 §§ 3 to 5 in lk-864c8646-c0df-43cf-a00f-48977a8401b6; this record states only what the file must contain. The adjustment itself is decided in the permit, not by the form.","Question 9 on returning dewatering water underground is recorded in lk-4d20ec79-f562-4588-93fe-8b6808ce782e.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-97593bd2-9af9-49e3-bf11-6beece4b87f2","evidenceIds":["e1","e3"],"note":"Question 10 (useful use) of the original record, from the same archived form text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015 (version 3 November 2026), the form library that holds addendum R53B. The act that made this version is not archived, so it is not verified whether files lodged earlier keep the old form, and an earlier wording may have applied before. The VLAREM II adjustment options referred to have their own start, not dated here."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-b772fc98-4d80-44da-80a6-1593c897dabc

- inputSha256: `a900812cd01c58817dfee90ce8af30daf246194681552c96866964c551303ef2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-12bff5a63d0fd68cf8154a56 (context), flemish-vlarem-ii-1995/p-06108d05439a19ec28b4557b (cited), flemish-vlarem-ii-1995/p-0526ab84272b6643dc045a96 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-70fa94df61a7cdb3035a659b (context), flemish-vlarem-ii-1995/p-b2ab1df428daa155fede2989 (cited), flemish-vlarem-ii-1995/p-0ff0b4b248f93a418db81c97 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b772fc98-4d80-44da-80a6-1593c897dabc","kind":"obligation","title":"VLAREM II art. 5.2.2.4.3, first sentence (version from 1 August 2006): in an establishment for the storage and treatment of non-hazardous solid waste (subsection 5.2.2.4, rubric 2), collected asbestos-cement waste and other waste with asbestos in bonded form is stored separately from the rest of the construction and demolition waste","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06108d05439a19ec28b4557b","versionStart":"2006-08-01","quote":"Het ingezamelde asbestcementafval of andere asbesthoudende afval waarin asbest in gebonden vorm aanwezig is, dient gescheiden van de rest van het bouw- en sloopafval te worden opgeslagen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b2ab1df428daa155fede2989","quote":"Subafdeling 5.2.2.4. Inrichtingen voor het opslaan en behandelen van [... (geschr. BVR 3 mei 2019, art. 48, I: 1 oktober 2019)] ongevaarlijke vaste afvalstoffen"}],"actor":{"text":"Operator of an establishment classified under rubric 2 of the VLAREM classification list for the storage and treatment of non-hazardous solid waste (VLAREM II subsection 5.2.2.4) that holds collected asbestos-cement waste or other waste with asbestos in bonded form.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Stores the collected asbestos-cement waste and other waste with bonded asbestos separately from the rest of the construction and demolition waste.","evidenceIds":["e1"]},"conditions":[{"text":"The establishment falls under chapter 5.2, which applies to the establishments of rubric 2 of the classification list (art. 5.2.1.1 § 1), and under subsection 5.2.2.4 (establishments for the storage and treatment of non-hazardous solid waste), in which art. 5.2.2.4.3 is placed.","evidenceIds":["e2","e3"]},{"text":"Collected asbestos-cement waste or other asbestos-containing waste in which asbestos is present in bonded form.","evidenceIds":["e1"]}],"timing":[{"text":"Article version from 1 August 2006 in the archived text.","evidenceIds":["e1"]}],"limitations":["Archived plain-text VLAREM II version (SHA-256 1acee144…); art. 5.2.2.4.3 is shown '(vanaf 2006-08-01)' and reads the same in the archived Codex texts of 10 and 13 December 2026; later amendments, permit conditions and annexes were not verified.","Art. 5.2.2.4.3 has three sentences with separate requirements; this record holds the first sentence; the second sentence (no operation other than sorting) is lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3 and the third (measures against fibre spread) lk-35492122-e6e7-4656-9d04-8586dd17b29d.","The article is placed in subsection 5.2.2.4; establishments of subsection 5.2.2.1 (recycling parks, held in lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d) and of subsection 5.2.2.4bis (installations for waste from one specific construction and demolition site or road works) have their own subsections. A contractor that keeps bonded asbestos waste on its own construction site without operating such a classified establishment is not addressed by this article; other rules (waste, transport, occupational safety) may apply and are not covered here.","Art. 5.2.1.1 § 3 disapplies the conditions on the acceptance of waste, the work plan and the establishment and infrastructure for storage of waste, pending its regular removal, in the establishment where the waste is produced; whether that covers this article was not determined.","LR5 improvement 2026-12-25: split from lk-06108d05-439a-49ec-a8b4-557ba7c49b00; the scope of chapter 5.2 (art. 5.2.1.1 § 1) and the subsection heading are cited and the actor is limited to the operator of a covered establishment.","Research proposition only, not legal advice and not an executable rule; not authorisation to remove or handle asbestos; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-06108d05-439a-49ec-a8b4-557ba7c49b00","evidenceIds":["e1"],"note":"Atomic successor (art. 5.2.2.4.3, first sentence) of the compound original, from the same archived text."}]}
```

## lk-c3f4bec7-a797-4768-b4d0-394e484ab431

- inputSha256: `2d93435a0a9f4a79e273dd7851cc9501a3df325f2e79b4b0dca8f5963206dc29`
- dependencyDigests: `{"lk-40b5938b-1243-48cf-b897-09b963cab401": "60b7304d8223e66f8d443622638fb787c6b74d832458e6e50d270e88eecd9841"}`
- passages: flemish-permit-government-decree-2015/p-76849167ca202f83d6c86e9e (context), flemish-permit-government-decree-2015/p-9f4c4da3c6656edeb33363b6 (cited), flemish-permit-government-decree-2015/p-740e8953309035019e1cdb5e (cited), flemish-permit-government-decree-2015/p-ff03da5f38063fdd9f952554 (cited), flemish-rainwater-decree-2023/p-50078d8aa3150b14ad0ac494 (context), flemish-rainwater-decree-2023/p-c00a75c77bfe7fca58bfa324 (cited), flemish-rainwater-decree-2023/p-b9bb62197a1b895e2d3ed92c (context), flemish-permit-annexes-ministerial-amendment-2025-11-21/p-60fe2b56aaa37f10dac36447 (context), flemish-permit-annexes-ministerial-amendment-2025-11-21/p-ae27f9f84c4f58008ac03cef (cited), flemish-permit-annexes-ministerial-amendment-2025-11-21/p-bc5a3b6907b37eb83303e94a (context), flemish-rainwater-decree-2023/p-18a7fac83783015e8050afec (context), flemish-rainwater-decree-2023/p-e230f7c7fa07d865dd073e3a (cited), flemish-rainwater-decree-2023/p-0b10f6680b331fa6ea4ad361 (context), flemish-permit-government-decree-2015/p-212daf195571fd61271f5526 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3f4bec7-a797-4768-b4d0-394e484ab431","kind":"threshold","title":"Omgevingsvergunningsbesluit addendum B25a questions 22, 27 and 28 (version from 1 December 2025): where an infiltration facility cannot be built for technical reasons, the applicant explains those reasons in an attached document and, if the draining surface Z exceeds 1000 m², the form requires a buffer facility with a maximum discharge of 5 l/s/ha of Z and a volume of at least 43 litres per m² of Z, asks for the volume to be built and for a reasoned document if it falls short; art. 9 of the Rainwater Regulation 2023, which governs, requires the buffer facility from 1000 m² (larger than or equal to) and sets its volume at 43 litres per m²","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9f4c4da3c6656edeb33363b6","versionId":"1534814","versionStart":"2025-12-01","quote":"22 Kunt u om technische redenen geen infiltratievoorziening plaatsen?\nja. Licht die technische redenen toe in een document dat u bij dit formulier voegt. Als de afwaterende oppervlakte Z groter is dan 1000 m², gaat u naar vraag 27. Anders gaat u naar opmerking 29."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-740e8953309035019e1cdb5e","versionId":"1534814","versionStart":"2025-12-01","quote":"27 Hoeveel bedragen volgens de verordening het maximale lozingsdebiet en het minimale volume van de buffervoorziening?\nU hebt aangegeven dat u om technische redenen geen infiltratievoorziening kunt plaatsen en dat de afwaterende oppervlakte groter dan 1000 m² is. U moet een buffervoorziening plaatsen waarvan het maximale lozingsdebiet 5 l/s/ha bedraagt van de in rekening te brengen afwaterende oppervlakte Z. Het volume van de buffervoorziening bedraagt minimaal 43 liter per m² afwaterende oppervlakte Z."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-740e8953309035019e1cdb5e","versionId":"1534814","versionStart":"2025-12-01","quote":"28 Hoeveel bedraagt het volume van de buffervoorziening die u gaat plaatsen?\nAls uw voorziening het minimale buffervolume, vermeld in vraag 27, niet bereikt, toont u gemotiveerd aan dat de oplossing die u voorstelt, een afdoende buffercapaciteit heeft. Neem die motivering op in een document dat u bij dit formulier voegt."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-c00a75c77bfe7fca58bfa324","quote":"Als er om technische redenen geen infiltratievoorziening kan worden aangelegd, wordt een buffervoorziening aangelegd als de in rekening te brengen afwaterende oppervlakte groter dan of gelijk is aan 1000 vierkante meter. Het volume van de buffervoorziening bedraagt 43 liter per vierkante meter van de in rekening te brengen afwaterende oppervlakte, die is bepaald conform artikel 8, §2, met een maximaal lozingsdebiet van 5 l/s/ha van de in rekening te brengen afwaterende oppervlakte, die is bepaald conform artikel 8, §2."},{"id":"e5","sourceId":"flemish-permit-annexes-ministerial-amendment-2025-11-21","passageId":"p-ae27f9f84c4f58008ac03cef","quote":"Op vergunningsaanvragen die zijn ingediend vóór 1 december 2025, zijn de bijlagen bij het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, zoals van kracht op 30 november 2025, van toepassing."},{"id":"e6","sourceId":"flemish-rainwater-decree-2023","passageId":"p-e230f7c7fa07d865dd073e3a","quote":"Op gemotiveerd verzoek van de vergunningsaanvrager, kan de bevoegde overheid, vermeld in artikel 15 of 52 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van dit besluit als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ff03da5f38063fdd9f952554","versionId":"1534814","versionStart":"2025-12-01","quote":"30 Vraagt u een uitzondering op de verplichtingen van de verordening?\nOp uw gemotiveerd verzoek kan de bevoegde overheid bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van de verordening als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is."}],"actor":{"text":"Applicant or notifier of acts subject to the Rainwater Regulation 2023 who answers in question 22 that an infiltration facility cannot be built for technical reasons.","evidenceIds":["e1"]},"action":{"text":"Explains the technical reasons in an attached document and, where Z exceeds 1000 m², states the regulation's maximum discharge and minimum volume of the buffer facility and the volume of the buffer facility to be built.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Questions 27 and 28 follow the answer 'yes' to question 22 only where Z exceeds 1000 m²; otherwise the form moves on to remark 29 without a buffer question.","evidenceIds":["e1"]},{"text":"The form's boundary is larger than 1000 m² ('groter is dan 1000 m²'). Art. 9 of the Rainwater Regulation 2023 requires the buffer facility where the counted draining surface is larger than or equal to 1000 m² ('groter dan of gelijk is aan 1000 vierkante meter'), so at exactly 1000 m² the regulation requires a buffer facility that the form does not ask for; the regulation governs.","evidenceIds":["e1","e4"]},{"text":"If the buffer facility to be built does not reach the minimum volume of question 27, the form asks for a reasoned demonstration, in an attached document, that the proposed solution has sufficient buffer capacity. This is a form instruction, not a derogation: art. 9 of the regulation sets the volume without such an option.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Under art. 12 of the Rainwater Regulation 2023 the competent authority may, at the applicant's reasoned request and when assessing the permit application, grant exceptions to the regulation's obligations where specific reasons relating to use possibilities, legal rules or local site characteristics justify or require it; the form asks for such a request in question 30.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"Buffer facility: maximum discharge 5 l/s/ha of Z; the form says a volume of at least ('minimaal') 43 litres per m² of Z, while art. 9 of the regulation says the volume is ('bedraagt') 43 litres per m² of the counted draining surface.","evidenceIds":["e2","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text of addendum B25a in annex 2, Codex version 1534814 from 1 December 2025, which shows no end date in the archive. Later amendments were not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. It is not itself the source of the underlying obligations.","The binding rule is art. 9 of the Rainwater Regulation 2023 (lk-40b5938b-1243-48cf-b897-09b963cab401) and, for exceptions, its art. 12; where the form and the regulation differ, the regulation governs. Art. 9 also says how the buffer volume is measured and how the emergency overflow is built, which these form questions do not repeat.","The draining surface Z is calculated in form questions 18 to 21 (counted surface of art. 8 § 2 of the regulation), which this record does not cover.","Where an infiltration facility can be built, form questions 23 to 26 apply instead; they are recorded in lk-52be1a2a-50e5-4df6-aacf-57b2f1316c3f.","A display in Flie could at most reproduce the company's own design figures; it must not compute or claim compliance of a design.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9357d3ca-2b90-4708-91bf-53b088598a04","evidenceIds":["e1","e2"],"note":"Buffer branch (questions 22 'yes', 27 and 28) of the original record, from the same archived form text."},{"type":"DEPENDS_ON","target":"lk-40b5938b-1243-48cf-b897-09b963cab401","evidenceIds":["e2","e4"],"note":"Question 27 asks for the maximum discharge and minimum volume 'volgens de verordening'; the binding rule is art. 9 of the Rainwater Regulation 2023, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e2","e5"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015 that holds addendum B25a. Under Art. 8 of the Ministerial Decree of 21 November 2025, permit applications filed before 1 December 2025 keep the annexes as in force on 30 November 2025. Art. 9 of the Rainwater Regulation 2023 applies from 2 October 2023, and the earlier form may have asked the same."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d

- inputSha256: `1d3a0046b9e13fb8b7c75bfbc50e5506a7445bab74322908aa644d18118ae84a`
- dependencyDigests: `{"lk-278071f6-16fb-4e55-9016-5439013ddf0f": "28ec97d907998fc81752012f9c7d6e319d9ab18d01573c85818e0a0aa1498f51", "lk-af24bb53-dc42-4d59-bed9-dac3b857de36": "c5d9f7e8c962fd8170e41a0d054f583923cef1f6deaf07ae46ce6d61f7d07fe5"}`
- passages: flemish-rainwater-decree-2023/p-641c0b256ecdd9d03acdab91 (cited), flemish-rainwater-decree-2023/p-984a8ea5d8c4c9b46133884a (cited), flemish-rainwater-decree-2023/p-b09ec17a05dacada80469ba9 (context), flemish-rainwater-decree-2023/p-91c8bfc5127ad0734c6b1e24 (context), flemish-rainwater-decree-2023/p-c80f7293c32cac4ca86e5134 (context), flemish-rainwater-decree-2023/p-b966857a560e7c6807187f90 (cited), flemish-rainwater-decree-2023/p-5a6d41f43628ca1f7ebce54c (context), flemish-rainwater-decree-2023/p-7f7c3c0f6cd4cf1c1043fac6 (context), flemish-rainwater-decree-2023/p-ee8b8648599b4ed5b6bd6ebb (cited), flemish-rainwater-decree-2023/p-b3b325da54cf5b29399eb0f7 (context), flemish-rainwater-decree-2023/p-18a7fac83783015e8050afec (context), flemish-rainwater-decree-2023/p-e230f7c7fa07d865dd073e3a (cited), flemish-rainwater-decree-2023/p-0b10f6680b331fa6ea4ad361 (context), flemish-rainwater-decree-2023/p-e3688f1408c29b7fd82ba8d4 (context), flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (cited), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context), flemish-rainwater-decree-2023/p-0df3d7900a5b86d2279d7853 (context), flemish-rainwater-decree-2023/p-80ac819dd79e2985fc3d1a7e (cited), flemish-rainwater-decree-2023/p-71f295c02bdfd03acc21c734 (cited), flemish-rainwater-decree-2023/p-39d3675dfb606ce6eb9d117b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d","kind":"threshold","title":"Rainwater Regulation 2023 art. 7 § 1 (in force from 2 October 2023): new building, rebuilding, renovation with drainage works or extension of a building with one dwelling requires one or more rainwater tanks of at least 5,000 litres for a horizontal roof area below 80 m², 7,500 litres from 80 to below 120 m², 10,000 litres from 120 to below 200 m², and from 200 m² at least 100 litres per m² unless the application shows the use possibilities are out of proportion; no extra tank is required for rebuilding, renovation or extension when a tank already serves the existing building; not where the rainwater infiltrates on own land (art. 4), not for applications and notifications filed, or exempt works started, before 2 October 2023 (art. 21), and subject to an exception granted under art. 12; green-roof parts need not be connected (art. 7 § 5) and the roof area counted for sizing follows art. 7 § 6","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-984a8ea5d8c4c9b46133884a","quote":"§1. Bij nieuwbouw of herbouw van een gebouw, bij verbouwing van een bestaand gebouw met werken aan de afwatering of uitbreiding van een bestaand gebouw, dat een woongelegenheid bevat, is de plaatsing van een of meer hemelwaterputten verplicht."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-984a8ea5d8c4c9b46133884a","quote":"1° bij een horizontale dakoppervlakte kleiner dan 80 vierkante meter: 5000 liter;\n2° bij een horizontale dakoppervlakte vanaf 80 vierkante meter, maar kleiner dan 120 vierkante meter: 7500 liter;\n3° bij een horizontale dakoppervlakte vanaf 120 vierkante meter, maar kleiner dan 200 vierkante meter: 10.000 liter;\n4° bij een horizontale dakoppervlakte vanaf 200 vierkante meter: minimaal 100 liter per vierkante meter horizontale dakoppervlakte tenzij uit de aanvraag blijkt dat de gebruiksmogelijkheden niet in verhouding zijn tot het vastgelegde volume."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-984a8ea5d8c4c9b46133884a","quote":"Als het een herbouw of verbouwing met werken aan de afwatering of uitbreiding betreft en er al een hemelwaterput voor het bestaande gebouw aanwezig is, dan is de plaatsing van een bijkomende hemelwaterput niet verplicht."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-641c0b256ecdd9d03acdab91","quote":"Artikel 7. ( 02/10/2023 - ... )"},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-b966857a560e7c6807187f90","quote":"- alle gebouwen, zodra ze juist 1 woongelegenheid bevatten. Dus ook op een groot gebouw met een inpandige conciërgewoning. ( § 1)"},{"id":"e6","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"Tenzij het hemelwater dat erop valt op eigen terrein in de onverharde zone infiltreert zonder dat hiervoor een afvoersysteem moet worden aangelegd, met uitzondering van dakgoten en standpijpen, is dit besluit van toepassing op volgende handelingen op privaat en openbaar domein"},{"id":"e7","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"De onverharde zone, vermeld in het eerste lid, heeft een minimale oppervlakte van een vierde van de afwaterende oppervlakte, vermeld in artikel 8, §2."},{"id":"e8","sourceId":"flemish-rainwater-decree-2023","passageId":"p-e230f7c7fa07d865dd073e3a","quote":"kan de bevoegde overheid, vermeld in artikel 15 of 52 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van dit besluit als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is."},{"id":"e9","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4d314f3b8558fb42708b064a","quote":"Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend."},{"id":"e10","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4d314f3b8558fb42708b064a","quote":"Dit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat."},{"id":"e11","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."},{"id":"e12","sourceId":"flemish-rainwater-decree-2023","passageId":"p-80ac819dd79e2985fc3d1a7e","quote":"§5. Voor de delen van het dakoppervlak die voorzien zijn van een groendak, is de aansluiting op een hemelwaterput niet verplicht."},{"id":"e13","sourceId":"flemish-rainwater-decree-2023","passageId":"p-71f295c02bdfd03acc21c734","quote":"§6. De in rekening te brengen afwaterende oppervlakte voor de dimensionering van een hemelwaterput is de som van de horizontale dakoppervlakten van de nieuw te bouwen of de te herbouwen of verbouwen overdekte constructies of de horizontale dakoppervlakte van de uitbreiding van de overdekte constructies."},{"id":"e14","sourceId":"flemish-rainwater-decree-2023","passageId":"p-71f295c02bdfd03acc21c734","quote":"Bij uitbreiding van bestaande dakoppervlakten wordt de oppervlakte vermeld in het eerste lid vermeerderd met minimaal twee keer de oppervlakte vermeld in het eerste lid, maar nooit meer dan de volledige horizontale dakoppervlakte van de bestaande constructie waar tegenaan gebouwd wordt."},{"id":"e15","sourceId":"flemish-rainwater-decree-2023","passageId":"p-71f295c02bdfd03acc21c734","quote":"Om de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste en tweede lid, te bepalen, worden de horizontale dakoppervlakten van de delen van de daken die zijn uitgerust met een groendak met een minimale opslagcapaciteit van 50 liter per vierkante meter door twee gedeeld."}],"actor":{"text":"Builder or renovator of a building containing one dwelling (per the report, any building with exactly one dwelling, such as a large building with a caretaker's flat).","evidenceIds":["e1","e5"]},"action":{"text":"Installs one or more rainwater tanks of at least the volume set by the horizontal roof area.","evidenceIds":["e1","e2"]},"conditions":[{"text":"New building, rebuilding, renovation with drainage works, or extension.","evidenceIds":["e1"]}],"exceptions":[{"text":"No additional tank is required for rebuilding, renovation with drainage works or extension if a tank already exists for the existing building.","evidenceIds":["e3"]},{"text":"From 200 m² the 100 l/m² minimum yields if the application shows the use possibilities are out of proportion.","evidenceIds":["e2"]},{"text":"The regulation does not apply where the rainwater infiltrates on own land in the unpaved zone without a drainage system other than gutters and downpipes; that unpaved zone is at least a quarter of the draining surface of art. 8 § 2 (art. 4, first and second paragraphs).","evidenceIds":["e6","e7"]},{"text":"The regulation does not apply to permit applications and notifications filed before its entry into force on 2 October 2023, nor to permit-exempt acts started before that date (arts. 21 and 22).","evidenceIds":["e9","e10","e11"]},{"text":"The competent authority may, at the reasoned request of the permit applicant and when assessing an environmental permit application, grant exceptions for specific reasons of use possibilities, legal rules or local site features (art. 12).","evidenceIds":["e8"]},{"text":"Roof parts with a green roof need not be connected to a rainwater tank (art. 7 § 5).","evidenceIds":["e12"]}],"timing":[{"text":"Article version from 2 October 2023.","evidenceIds":["e4"]}],"quantities":[{"text":"5,000 l (< 80 m²), 7,500 l (80 to < 120 m²), 10,000 l (120 to < 200 m²), 100 l/m² (≥ 200 m²).","evidenceIds":["e2"]},{"text":"Draining surface counted for sizing (art. 7 § 6): the sum of the horizontal roof areas of the covered constructions to be newly built, rebuilt or converted, or the horizontal roof area of the extension; for an extension of existing roofs, that area plus at least twice it, never more than the full horizontal roof area of the existing construction built against; parts with a green roof of at least 50 l/m² storage capacity count for half.","evidenceIds":["e13","e14","e15"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 10 February 2023 establishing a regional urban-development regulation on rainwater (Hemelwaterverordening van 2023), 'Geconsolideerde versie die geldt op 07/12/2026' (SHA-256 c9b2685c…). The articles are shown as '( 02/10/2023 - ... )'; any amendment after the archive date was not verified.","Quotations from the report to the Flemish Government and the Council of State advice reproduced in the same Codex document are explanatory legislative history, not binding text; the operative article governs where they differ.","Art. 7 § 7 defines existing buildings or covered constructions for this article as mainly permitted or deemed permitted ones built at the time of the application (or, for exempt works, at their start); § 4 (pump installation, supply pipes to toilets, washing machine and garden) is held in lk-ad6fc243-c570-4930-b2a9-a1bbc78b7784.","A renovation or installation company could record the installed tank volume and roof area per job as its own delivery record; whether the building's permit or regulation is met is for the client and the permitting authority.","LR5 improvement 2026-12-25: the scope exclusion of art. 4, the transitional rule of art. 21, the exception power of art. 12, the green-roof rule of art. 7 § 5 and the counted surface of art. 7 § 6 are added, with dependencies on the art. 4 and arts. 21-22 records.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-278071f6-16fb-4e55-9016-5439013ddf0f","evidenceIds":["e6"],"note":"That record holds the scope of the regulation (art. 4)."},{"type":"DEPENDS_ON","target":"lk-af24bb53-dc42-4d59-bed9-dac3b857de36","evidenceIds":["e9","e11"],"note":"That record holds the entry into force and transitional rules (arts. 21-22)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-12bff5a63d0fd68cf8154a56 (context by lk-06108d05-439a-49ec-a8b4-557ba7c49b00, lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3, lk-35492122-e6e7-4656-9d04-8586dd17b29d, lk-b772fc98-4d80-44da-80a6-1593c897dabc)

```text
ART. 2.7.1.2. (vanaf 2006-08-01)
Overeenkomstig de Beschikking van de Raad 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen, en meer bepaald punt 2 van de bijlage ervan, stelt de OVAM jaarlijks een verslag op over het aantal vergunningen die krachtens de bepalingen van artikel 5.2.4.1.6, § 2, zijn afgegeven.
Die verslagen worden om de drie jaar door de OVAM via de geëigende kanalen aan de Europese Commissie toegezonden als onderdeel van de rapportage bedoeld in artikel 2.7.1.1.
```

### flemish-vlarem-ii-1995 p-06108d05439a19ec28b4557b (cited by lk-06108d05-439a-49ec-a8b4-557ba7c49b00, lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3, lk-35492122-e6e7-4656-9d04-8586dd17b29d, lk-b772fc98-4d80-44da-80a6-1593c897dabc)

```text
ART. 5.2.2.4.3. (vanaf 2006-08-01)
Het ingezamelde asbestcementafval of andere asbesthoudende afval waarin asbest in gebonden vorm aanwezig is, dient gescheiden van de rest van het bouw- en sloopafval te worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen.
```

### flemish-vlarem-ii-1995 p-0526ab84272b6643dc045a96 (context by lk-06108d05-439a-49ec-a8b4-557ba7c49b00, lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3, lk-35492122-e6e7-4656-9d04-8586dd17b29d, lk-b772fc98-4d80-44da-80a6-1593c897dabc)

```text
ART. 5.2.4.1.1. (vanaf 2006-08-01)
```

### flemish-vlarem-ii-1995 p-35ade0d11276f3da02893ce9 (context by lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3, lk-35492122-e6e7-4656-9d04-8586dd17b29d, lk-b772fc98-4d80-44da-80a6-1593c897dabc)

```text
ART. 5.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-577faf214a349a9bf2fde6ea (cited by lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3, lk-35492122-e6e7-4656-9d04-8586dd17b29d, lk-b772fc98-4d80-44da-80a6-1593c897dabc)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-d57f2bcad2753e59ab08f457 (context by lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3, lk-35492122-e6e7-4656-9d04-8586dd17b29d, lk-b772fc98-4d80-44da-80a6-1593c897dabc)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten.
```

### flemish-vlarem-ii-1995 p-70fa94df61a7cdb3035a659b (context by lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3, lk-35492122-e6e7-4656-9d04-8586dd17b29d, lk-b772fc98-4d80-44da-80a6-1593c897dabc)

```text
5.2.2.3.2.
5.2.2.3.2. (01/03/2009 - ...)
5.2.2.3.3.
5.2.2.3.3. (31/03/2012 - ...)
5.2.2.3.4.
5.2.2.3.4. (01/03/2009 - ...)
5.2.2.3.5.
5.2.2.3.5. (01/10/2019 - ...)
Inrichtingen voor het composteren van uitsluitend groenafval
5.2.2.3.6.
5.2.2.3.6. (01/03/2009 - ...)
Inrichtingen voor het composteren van groente-, fruit- en tuinafval (GFT-afval)
5.2.2.3.7.
5.2.2.3.7. (23/02/2017 - ...)
5.2.2.3.8.
5.2.2.3.8. (23/02/2017 - ...)
Inrichtingen voor het composteren van organisch-biologische bedrijfsafvalstoffen
5.2.2.3.9.
5.2.2.3.9. (23/02/2017 - ...)
[Subafdeling 5.2.2.3bis. (verv. BVR 19 september 2008)]
```

### flemish-vlarem-ii-1995 p-b2ab1df428daa155fede2989 (cited by lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3, lk-35492122-e6e7-4656-9d04-8586dd17b29d, lk-b772fc98-4d80-44da-80a6-1593c897dabc)

```text
5.2.2.3bis. 1.
5.2.2.3bis. 1. (01/03/2009 - ...)
5.2.2.3bis. 2.
5.2.2.3bis. 2. (01/03/2009 - ...)
5.2.2.3bis. 3.
5.2.2.3bis. 3. (01/03/2009 - ...)
5.2.2.3bis. 4.
5.2.2.3bis. 4. (25/07/2009 - ...)
5.2.2.3bis. 5.
5.2.2.3bis. 5. (01/03/2009 - ...)
5.2.2.3bis. 6.
5.2.2.3bis. 6. (01/03/2009 - ...)
[Subafdeling 5.2.2.3ter. Opslag en biologische behandeling van niet gevaarlijke afvalstoffen (ing. BVR 16 mei 2014, art. 98, I: 4 oktober 2014)]
5.2.2.3ter.1.
5.2.2.3ter.1. (04/10/2014 - ...)
5.2.2.3ter.2.
5.2.2.3ter.2. (04/10/2014 - ...)
5.2.2.3ter.3.
5.2.2.3ter.3. (04/10/2014 - ...)
Subafdeling 5.2.2.4. Inrichtingen voor het opslaan en behandelen van [... (geschr. BVR 3 mei 2019, art. 48, I: 1 oktober 2019)] ongevaarlijke vaste afvalstoffen
```

### flemish-vlarem-ii-1995 p-0ff0b4b248f93a418db81c97 (context by lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3, lk-35492122-e6e7-4656-9d04-8586dd17b29d, lk-b772fc98-4d80-44da-80a6-1593c897dabc)

```text
De aanvaarding van afvalstoffen
5.2.2.4.1.
5.2.2.4.1. (01/10/2019 - ...)
De uitbating
5.2.2.4.2.
5.2.2.4.2. (01/10/2019 - ...)
5.2.2.4.3.
5.2.2.4.3. (01/08/2006 - ...)
[Subafdeling 5.2.2.4bis. Inrichtingen voor het opslaan en behandelen van afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50 % van de stoffen na behandeling nuttig worden aangewend op de plaats van ontstaan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1 000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf (ing. BVR 23 december 2011, art. 58, I: 31 maart 2012)]
5.2.2.4bis.1.
5.2.2.4bis.1. (31/03/2012 - ...)
5.2.2.4bis.2.
5.2.2.4bis.2. (31/03/2012 - ...)
5.2.2.4bis.3.
5.2.2.4bis.3. (31/03/2012 - ...)
5.2.2.4bis.4.
5.2.2.4bis.4. (31/03/2012 - ...)
5.2.2.4bis.5.
5.2.2.4bis.5. (31/03/2012 - ...)
5.2.2.4bis.6.
```

### flemish-vlarem-ii-1995 p-6e25512e09a647ef3cbf6ef2 (context by lk-09caff0e-076e-4cc5-aebe-028ca7c49b07)

```text
ART. 2.3.7.6.1. (vanaf 2008-05-15)
Als de situatie in een stroomgebied grensoverschrijdende effecten heeft op de zwemwaterkwaliteit, werken de bevoegde instanties naar behoren samen, onder meer door passende informatie-uitwisseling en gezamenlijk optreden om die effecten te beheersen. De Vlaamse Milieumaatschappij] neemt daartoe in voorkomend geval de nodige initiatieven in relatie tot de samenwerkingsorganen die werden belast met taken inzake het waterkwaliteitsbeheer van de internationale stroomgebieden ingevolge internationale verdragen waarbij het Vlaamse Gewest partij is.
```

### flemish-vlarem-ii-1995 p-09caff0e076eecc56ebe028c (cited by lk-09caff0e-076e-4cc5-aebe-028ca7c49b07)

```text
ART. 2.3.7.8.1. (vanaf 2008-05-15)
Met behoud van de toepassing van de procedure vermeld in artikel 2.3.7.2.2, richt de Vlaamse Milieumaatschappij een permanent meldpunt op. Via dat meldpunt kan het publiek met alle mogelijke communicatiemiddelen voorstellen, opmerkingen of klachten formuleren over de toestand van de zwemwaterkwaliteit.
```

### flemish-vlarem-ii-1995 p-789cb4cd0ac94ee33d23d38e (context by lk-09caff0e-076e-4cc5-aebe-028ca7c49b07)

```text
ART. 2.3.7.9.1. (vanaf 2008-05-15)
```

### flemish-vlarem-ii-1995 p-4ae0a4f8416ac803c57031a6 (context by lk-09caff0e-076e-4cc5-aebe-028ca7c49b07)

```text
§ 1. Deze afdeling heeft, overeenkomstig Richtlijn 2006/7/EG van 15 februari 2006 betreffende het beheer van de zwemwaterkwaliteit en tot intrekking van Richtlijn 76/160/EEG en overeenkomstig artikel 1.7.2.2.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, als algemene doelstelling het behoud, de bescherming en de verbetering van de milieukwaliteit en de bescherming van de gezondheid van de mens, en is aanvullend op de andere doelstellingen van dit hoofdstuk.
```

### flemish-vlarem-ii-1995 p-0b3c68a06d6e9aa2c15e8245 (cited by lk-09caff0e-076e-4cc5-aebe-028ca7c49b07)

```text
§ 2. Deze afdeling is van toepassing op alle zwemwateren, aangewezen conform de bepalingen van deze afdeling.
```

### flemish-vlarem-ii-1995 p-d46b0b6145524409905c326a (cited by lk-09caff0e-076e-4cc5-aebe-028ca7c49b07)

```text
§ 3. Deze afdeling is niet van toepassing op :
1° zwembaden en gezondheidsbaden;
2° ingesloten wateren die behandeld worden of gebruikt worden voor therapeutische doeleinden;
3° kunstmatig gecreëerde, van het oppervlaktewater en het grondwater gescheiden ingesloten wateren.
```

### flemish-vlarem-ii-1995 p-4b8b63a1ba713ae89208397d (context by lk-09caff0e-076e-4cc5-aebe-028ca7c49b07)

```text
ART. 2.6.0.1. (vanaf 2019-01-01)
De bepalingen van dit hoofdstuk worden vastgesteld in uitvoering van titel III, hoofdstuk 2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en van de wet van 28 december 1964 op de bestrijding van de luchtverontreiniging.
```

### flemish-permit-government-decree-2015 p-4c1f84f6cbdfd12e5ce64fdd (context by lk-4d20ec79-f562-4588-93fe-8b6808ce782e, lk-97593bd2-9af9-49e3-bf11-6beece4b87f2, lk-b4268068-fa6c-4cde-9d98-9a2643991009)

```text
Gebruik voor de HCOV-code de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM.
Voor de rubrieken 53.1.1°, 53.2, 53.5.1°, 53.5.3° en 53.11.1° vult u een nettodebiet in, voor de rubrieken 53.5.2° en 53.11.2° vult u een brutodebiet in. Het jaardebiet is het debiet per kalenderjaar, behalve voor de rubrieken 53.1.1° en 53.2. Bij de rubrieken 53.1.1° en 53.2 gebruikt u het volume per IIOA.
watervoerende lagen
HCOV: HCOV: HCOV: HCOV:
indelingsrubriek
maximaal dagdebiet m³/dag m³/dag m³/dag m³/dag
maximaal jaardebiet (permanente bemalingen) m³/jaar m³/jaar m³/jaar m³/jaar
maximaal volume per IIOA (proef- en tijdelijke bemalingen) m³ m³ m³ m³
3
6 Geef een beschrijving van de bemaling.
Pas de bemalingscascade toe en beschrijf ze. Beschrijf de maatregelen, met inbegrip van de beste beschikbare technieken, die worden ingezet om de effecten op de omgeving te voorkomen of te beperken. Baseer u hiervoor in voorkomend geval op de resultaten van de debiet-, peilmetingen en kwaliteitsanalyses, uitgevoerd conform de bijzondere en sectorale vergunningsvoorwaarden van de bestaande vergunning.
Onderbouw het aangevraagde debiet en de aangevraagde maximale verlaging van het grondwaterpeil en geef aan op welke wijze die werden berekend. Geef aan wat er met de bemaling wordt beoogd en gedurende welke periode de bemaling wordt uitgevoerd. De onderbouwing van het gevraagde debiet en de verlaging van het grondwaterpeil bevat minstens de berekeningswijze.
Bepaal het zettingsrisico. Het zettingsrisico wordt bepaald op basis van de berekende invloedstraal en de aanwezigheid van zettingsgevoelige gronden, constructies … binnen de invloedstraal. Als een zettingsrisico bestaat, moet een berekening toegevoegd worden.
Bevinden er zich binnen de invloedstraal verdrogingsgevoelige elementen? Bepaal de verwachte verlaging van het grondwaterpeil ter plaatse.
Gebeurt de bemaling in (mogelijk) verzilt gebied? Bepaal het risico op verstoring van het contactvlak tussen zoet en zout grondwater.
Geef aan of de bemalingsfilters of onttrekkingspunten hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel waar verontreiniging in het grondwater verwacht kan worden (zie artikel 5.53.6.1.6 van titel II van het VLAREM).
Bepaal het effect van de bemaling op de bekende bodemverontreinigingen binnen de invloedstraal.
Elke berekening vermeldt de gebruikte formule, aannames en variabele parameters. Als een bemalingsnota of rekennota is opgemaakt, moet die toegevoegd worden.
OS3 7 Wat gebeurt er met het bemalingswater?
U kunt een of meer hokjes aankruisen.
```

### flemish-permit-government-decree-2015 p-1e1387f6ab0fb476f20e5e6d (cited by lk-4d20ec79-f562-4588-93fe-8b6808ce782e, lk-97593bd2-9af9-49e3-bf11-6beece4b87f2, lk-b4268068-fa6c-4cde-9d98-9a2643991009)

```text
weer in de ondergrond brengen. Vul vraag 8 en 9 in.
nuttige aanwending van bemalingswater. Vul vraag 10 in.
lozing in oppervlaktewater of in een kunstmatige afvoerweg voor hemelwater. Vul vraag 11 en 12 in.
lozing in de openbare riolering. Vul vraag 11, 12 en 13 in.
OS3
8 Vul de gegevens in over de plaats waar het bemalingswater weer in de ondergrond wordt gebracht.
Vul een nieuwe kolom in per plaats.
Bij naam mag u een vrij te kiezen naam invullen.
Bij locatie beschrijft u de plaats waar het bemalingswater weer in de ondergrond wordt gebracht.
Bij type vermeldt u retourput, infiltratie of ander type van weer in de ondergrond brengen.
Bij maximale diepte geeft u het diepste punt op van de plaats waar het bemalingswater weer in de ondergrond wordt gebracht ten opzichte van het maaiveld.
Gebruik voor de HCOV-code de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM.
Geef aan of het een nieuwe plaats betreft, een bestaande waar niets aan veranderd wordt, een verandering, of een (gedeeltelijke) stopzetting van een plaats.
plaats waar het bemalingswater weer in de ondergrond wordt gebracht
naam: naam: naam: naam:
locatie
type
maximale diepte (m)
watervoerende laag (HCOV)
3
```

### flemish-permit-government-decree-2015 p-bf41269b50a6c999837ff4ac (cited by lk-4d20ec79-f562-4588-93fe-8b6808ce782e, lk-97593bd2-9af9-49e3-bf11-6beece4b87f2, lk-b4268068-fa6c-4cde-9d98-9a2643991009)

```text
9 Geef een beschrijving van het weer in de ondergrond brengen van bemalingswater.
Specificeer het debiet dat u minimaal beoogt weer in de ondergrond te brengen, en de kwaliteit van het bemalingswater. Geef, als dat relevant is, een beschrijving van de zuiveringsinstallatie en vermeld het verwijderingsrendement als dat bekend is.
Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §2, of van artikel 5.53.6.1/1.3, §3, van titel II van VLAREM met betrekking tot de kwaliteit van het weer in de ondergrond gebrachte bemalingswater, voegt u een studie toe waarin de effecten van het weer in de ondergrond gebrachte bemalingswater op de omgeving beschreven worden. De studie bevat minstens de volgende gegevens: de kwaliteit van de watervoerende laag waarin het bemalingswater zal worden teruggebracht en de verwachte kwaliteit van het bemalingswater (gestaafd met analyses), een beschrijving van de omgeving van de retourzone en de verwachte effecten van de retour (kwaliteitsverandering van het ontvangende grondwater). De studie bevat een voorstel van kwaliteitsnormen waaraan het bemalingswater dat weer in de ondergrond wordt gebracht, moet voldoen, en, als dat relevant is, een analyse- en monitoringsprotocol. Aanvullend moet een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden.
Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §2, van titel II van VLAREM met betrekking tot de verplichting om bemalingswater weer in de ondergrond te brengen, moet ook een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden.
3
10 Beschrijf hoe en waarvoor het bemalingswater nuttig aangewend zal worden.
Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §3, of van artikel 5.53.6.1/1.3, §4, van titel II van VLAREM met betrekking tot het nuttige gebruik van bemalingswater, afkomstig van percelen waar verontreiniging in het grondwater wordt verwacht, voegt u bewijsstukken toe waaruit blijkt dat de kwaliteit van het bemalingswater geschikt is voor nuttig gebruik.
Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §3, of van artikel 5.53.6.1/1.3, §4, van titel II van VLAREM met betrekking tot de uren waarin het bemalingswater ter beschikking mag worden gesteld, duidt u welke maatregelen genomen worden om de hinder te beperken.
Aanvullend moet een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden.
OS3 11 Is de lozing van bemalingswater ingedeeld in de indelingsrubriek 3.8?
ja. Duid bij de eerste vraag het vierde hokje ‘bij een lozing van bemalingswater (indelingsrubriek 3.8)’ aan en ga vervolgens naar vraag 16 in geval van een permanente bemaling.
nee. Vul vraag 12 in en ga vervolgens naar vraag 16 in geval van een permanente bemaling.
3
12 Geef aan waarom de lozing van bemalingswater niet ingedeeld is in indelingsrubriek 3.8.
In alle vermelde mogelijkheden mag het bemalingswater eerst behandeld worden in een afvalwaterzuiveringsinstallatie.
De vermelde mogelijkheden zijn de uitzonderingen, zoals opgenomen in de rubriek 3.8 van bijlage 1 van titel II van het VLAREM.
Het bemalingswater bevat geen gevaarlijke stoffen als vermeld in bijlage 2C van titel II van het VLAREM in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van titel II van het VLAREM.
Het bemalingswater bevat geen gevaarlijke stoffen als vermeld in bijlage 2C van titel II van het VLAREM in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van titel II van het VLAREM, en het lozingsdebiet is maximaal 1000 m³ per dag, en de bemaling duurt maximaal zes maanden.
Het bemalingswater is geen potentieel verontreinigd bemalingswater, het wordt geloosd met een debiet van maximaal 1000 m³ per dag, en de bemaling duurt maximaal zes maanden.
Het bemalingswater is geen potentieel verontreinigd bemalingswater, het wordt geloosd met een debiet van maximaal 1000 m³ per dag, en de bemaling is nodig voor de aanleg van lijninfrastructuur met openbaar karakter.
```

### flemish-permit-government-decree-2015 p-9866069a63e559d5b7a456a5 (context by lk-4d20ec79-f562-4588-93fe-8b6808ce782e, lk-97593bd2-9af9-49e3-bf11-6beece4b87f2, lk-b4268068-fa6c-4cde-9d98-9a2643991009)

```text
U kunt hiervoor de onderstaande tabel gebruiken.
Als er verschillende peilputten zijn, gebruikt u een kolom per peilput.
Bij naam gebruikt u dezelfde naam als in vraag 12.
Conform bijlage 5.53.1 van titel II van het VLAREM voegt u een boorverslag en putschema toe als de put al geboord is. De gegevens die hierop te vinden zijn, hoeven niet bijkomend in de tabel te worden opgenomen.
peilputten
naam: naam:
nummer op het uitvoeringsplan
(verwachte) datum aanleg
(verwachte) boorfirma
boorverslag ja nee ja nee
putschema ja nee ja nee
3 14 Voeg bij het formulier de resultaten van de debiet-, peil- en temperatuursmetingen en kwaliteitsanalyses, uitgevoerd conform de bijzondere vergunningsvoorwaarden van de bestaande vergunning, of ter uitvoering van artikel 5.53.6.2.9 en artikel 5.53.6.4.5 van titel II van het VLAREM, voor zover van toepassing. De resultaten worden toegevoegd in overzichtelijke tabellen en grafieken. U hoeft deze bijlage alleen toe te voegen als die resultaten niet gerapporteerd zijn via het IMJV.
15 Heeft de aanvraag betrekking op de winning van grondwater die behoort tot een grondwaterwinningseenheid met een totale capaciteit, inclusief de geplande grondwaterwinning, van meer dan 2500 m³ per dag of van meer dan 500.000 m³ per jaar?
De bemaling voor het verwezenlijken van werken of de aanleg van nutsvoorzieningen, of een proefbemaling, hoeft niet meegeteld te worden in de totale capaciteit. Een drainering behoort niet tot de grondwaterwinningseenheid.
ja. Voeg de volgende documenten bij het formulier:
een hydrogeologische studie. Voeg die studie toe als bijlage RH, zoals beschreven in addendum RH;
een technisch rapport waarin het effect, met inbegrip van de gevolgen op de natuur en het natuurlijk milieu, van de geplande grondwaterwinning op de openbare en private bovengrondse eigendommen is bestudeerd en omschreven.
nee
```

### flemish-permit-government-decree-2015 p-ad48a4af4c997e9ac0b3dca8 (cited by lk-4d20ec79-f562-4588-93fe-8b6808ce782e, lk-97593bd2-9af9-49e3-bf11-6beece4b87f2, lk-b4268068-fa6c-4cde-9d98-9a2643991009)

```text
Addendum R53B Bemalingen
Voeg de gegevens als bijlage R53B bij het formulier.
U moet de volgende vragen beantwoorden:
bij een proefbemaling (indelingsrubriek 53.1.1°): vraag 1, 2, 4, 5, 11, 12 en 13;
bij een tijdelijke bemaling (indelingsrubriek 53.2): vraag 1, en 4 tot en met 13;
bij een permanente bemaling (indelingsrubriek 53.5): vraag 3 tot en met 13, en 16 tot en met 18;
bij een lozing van bemalingswater (indelingsrubriek 3.8): vraag 14 tot en met 15.
OS3 1 Vul de gegevens van de proef- en tijdelijke bemaling in.
Vul een nieuwe kolom in per bemalingseenheid. Een bemalingseenheid bestaat uit bemalingsinstallaties van hetzelfde type die uit dezelfde watervoerende laag grondwater onttrekken en die in dezelfde rubriek ingedeeld zijn. Voor bemalingsinstallaties van hetzelfde type moeten dus meerdere kolommen ingevuld worden, als ze bijvoorbeeld grondwater oppompen uit een andere watervoerende laag. De contour van de bemalingseenheid moet de zone omvatten waarbinnen de bemalingsfilters, bemalingsputten of drains zich bevinden, en moet binnen de contour van de IIOA gelegen zijn.
Bij naam mag u een vrij te kiezen naam invullen.
Bij type vermeldt u spanningsbemaling of ander type bemaling.
Bij maximale diepte bemalingseenheid geeft u het diepste punt op van de bemalingseenheid ten opzichte van het maaiveld.
De maximale verlaging van het grondwaterpeil wordt gedefinieerd als de verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf. U geeft die weer in meter onder het maaiveld.
Bij watervoerende laag (HCOV) gebruikt u de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM.
Voor de indelingsrubrieken 53.1.1°, 53.2 en 53.11.1° vult u een nettodebiet in, voor de indelingsrubriek 53.11.2° vult u bijkomend een brutodebiet in. Het nettodebiet is het volume opgepompt grond- of bemalingswater, verminderd met het volume grond- of bemalingswater dat in dezelfde watervoerende laag wordt teruggebracht als waaruit het is opgepompt, per tijdseenheid.
Geef aan of het een nieuwe bemalingseenheid betreft, een bestaande waar niets aan veranderd wordt, een verandering, of een (gedeeltelijke) stopzetting van een bemalingseenheid.
bemalingseenheden
naam: naam: naam: naam:
type
maximale diepte bemalingseenheid (m)
```

### flemish-permit-government-decree-2015 p-f502453b0b7e5f00cb55615d (context by lk-4d20ec79-f562-4588-93fe-8b6808ce782e, lk-97593bd2-9af9-49e3-bf11-6beece4b87f2, lk-b4268068-fa6c-4cde-9d98-9a2643991009)

```text
maximale verlaging van het grondwaterpeil (m)
watervoerende laag (HCOV)
maximaal netto dagdebiet (m³/dag)
maximaal bruto dagdebiet (m³/dag)
termijn (aantal dagen)
indelingsrubriek
ook ingedeeld in 53.11
3
2 Geef aan wat er met het onttrokken grondwater, afkomstig van de proefbemaling (indelingsrubriek 53.1.1°), gebeurt.
weer in de ondergrond brengen
nuttig gebruik
lozing in oppervlaktewater of kunstmatige afvoerweg voor hemelwater. Ga naar vraag 11.
lozing in openbare riolering. Ga naar vraag 11.
Motiveer de bovenstaande keuze.
Bespreek de noodzaak van de proefbemaling, en welke parameters u zult onderzoeken.
OS3 3 Vul de gegevens van de permanente bemaling in.
Vul een nieuwe kolom in per bemalingseenheid. Een bemalingseenheid bestaat uit bemalingsinstallaties van hetzelfde type die uit dezelfde watervoerende laag grondwater onttrekken en die in dezelfde rubriek ingedeeld zijn. Voor bemalingsinstallaties van hetzelfde type moeten dus meerdere kolommen ingevuld worden, als ze bijvoorbeeld grondwater oppompen uit een andere watervoerende laag. De contour van de bemalingseenheid moet de zone omvatten waarbinnen de bemalingsfilters, bemalingsputten of drains zich bevinden, en moet binnen de contour van de IIOA gelegen zijn.
Bij naam mag u een vrij te kiezen naam invullen.
Bij type vermeldt u verbuisde boorput, niet-verbuisde boorput, filterput, batterij, ringput/steenput, drainagebuis of ander type.
Bij maximale diepte bemalingseenheid geeft u het diepste punt op van de bemalingseenheid ten opzichte van het maaiveld.
```

### flemish-permit-government-decree-2015 p-8ceb41955f3238539e2dced1 (context by lk-4d20ec79-f562-4588-93fe-8b6808ce782e, lk-97593bd2-9af9-49e3-bf11-6beece4b87f2, lk-b4268068-fa6c-4cde-9d98-9a2643991009)

```text
Motiveer bijkomend.
Voeg bijvoorbeeld analyseresultaten toe als die beschikbaar zijn. Geef een beschrijving van de lozing. Verduidelijk hier bijvoorbeeld waarin het bemalingswater geloosd wordt (welke openbare riolering, kunstmatige afvoerweg hemelwater, oppervlaktewater …). Gebruik dezelfde namen die u bij het overzicht van de bemalingseenheden hebt ingevuld.
Geef daarbij ook een beschrijving van de eventuele zuiveringsinstallatie als die al bekend is.
Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit mag niet geloosd worden in de openbare riolering als via openbaar domein een kunstmatige afvoer voor hemelwater of oppervlaktewater bereikt kan worden door een leiding van maximaal 200 meter, te rekenen vanaf de locatie waar de bemalingspomp staat. Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §5, van titel II van VLAREM, moet een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden.
O3 13 Als u voor de lozing van bemalingswater over een saneringscontract met Aquafin beschikt, geef dan het referentienummer op (zie punt 8. Kennisgeving van het contract).
OS3
14 Geef een overzicht van de lozingspunten.
Vul een nieuwe kolom in per lozingspunt.
Bij naam mag u een vrij te kiezen naam invullen.
Druk de coördinaten uit in Lambertcoördinaten.
Bij medium waarin geloosd wordt vermeldt u oppervlaktewater, kunstmatige afvoerweg voor hemelwater, het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, openbare riolering of andere.
Bij benaming riolering/oppervlaktewater vermeldt u naargelang het geval de straat waar de riolering zich bevindt, of de naam van het oppervlaktewater.
Geef aan of het een nieuw lozingspunt betreft, een bestaand waar niets aan veranderd wordt, een verandering, of een (gedeeltelijke) stopzetting van een lozingspunt.
lozingspunten
naam: naam: naam: naam:
X-coördinaat
Y-coördinaat
medium waarin wordt geloosd
benaming riolering/waterloop
aangevraagd maximaal dagdebiet (m³/dag)
```

### flemish-permit-government-decree-2015 p-76849167ca202f83d6c86e9e (context by lk-52be1a2a-50e5-4df6-aacf-57b2f1316c3f, lk-9357d3ca-2b90-4708-91bf-53b088598a04, lk-c3f4bec7-a797-4768-b4d0-394e484ab431)

```text
Oppervlakte T is drie keer oppervlakte QU als oppervlakte R kleiner is dan of gelijk is aan oppervlakte S.
m². Dat is oppervlakte T.
19 Wat is de som van oppervlakte GN, QN en T, vermeld in vraag 16 en 18?
m². Dat is oppervlakte X.
20 Betreft het een project met nieuwe of opnieuw aan te leggen publiek toegankelijke wegen, waarvoor geen verkavelingsaanvraag ingediend hoeft te worden?
ja. Als het een project met nieuwe of opnieuw aan te leggen publiek toegankelijke wegen betreft, vermeerder dan de afwaterende oppervlakte X met 80 vierkante meter per bebouwbaar perceel binnen het project of per bebouwbaar perceel dat grenst aan het openbaar domein.
Oppervlakte Y is de som van (het aantal bebouwbare percelen maal 80 m²) en oppervlakte X.
aantal bebouwbare percelen
m². Dat is oppervlakte Y.
nee. Oppervlakte X is gelijk aan oppervlakte Y.
21 Voorziet u in een grotere hemelwaterput dan vereist is door de verordening en in een groter gebruik van het hemelwater in de hemelwaterput dan normaal?
ja. De in rekening te brengen afwaterende oppervlakte Y (voor de bepaling van de afmetingen van de infiltratie- of buffervoorziening) wordt volgens u verminderd naar m². Dat is oppervlakte Z. Neem de motivering daarvoor op in een document dat u bij dit formulier voegt.
nee. Oppervlakte Z is gelijk aan oppervlakte Y.
```

### flemish-permit-government-decree-2015 p-9f4c4da3c6656edeb33363b6 (cited by lk-52be1a2a-50e5-4df6-aacf-57b2f1316c3f, lk-9357d3ca-2b90-4708-91bf-53b088598a04, lk-c3f4bec7-a797-4768-b4d0-394e484ab431)

```text
Afmetingen van de infiltratie- en buffervoorziening
22 Kunt u om technische redenen geen infiltratievoorziening plaatsen?
ja. Licht die technische redenen toe in een document dat u bij dit formulier voegt. Als de afwaterende oppervlakte Z groter is dan 1000 m², gaat u naar vraag 27. Anders gaat u naar opmerking 29.
nee. Ga naar vraag 23.
23 Hoeveel bedragen volgens de verordening het minimale buffervolume en de minimale oppervlakte van de infiltratievoorziening?
Het volume van de infiltratievoorziening bedraagt minimaal 33 liter per m² afwaterende oppervlakte Z, berekend in vraag 21.
De oppervlakte van de infiltratievoorziening bedraagt minimaal 8 procent van de afwaterende oppervlakte Z, berekend in vraag 21. Om de minimale oppervlakte te berekenen, deelt u oppervlakte Z door 12,5.
liter
m²
24 Hoeveel bedragen het buffervolume en de oppervlakte van de infiltratievoorziening die u gaat plaatsen?
Het buffervolume en de infiltratieoppervlakte van de infiltratievoorziening worden bepaald tussen de laagst gelegen afvoer en de gemiddelde hoogste grondwaterstand of de bodem van de infiltratievoorziening als die zich boven de gemiddelde hoogste grondwaterstand bevindt. Tot op een diepte van 50 centimeter wordt geacht dat de bodem boven de gemiddelde hoogste grondwaterstand gelegen is, tenzij uit metingen blijkt dat dit anders is.
Als uw voorziening het minimale volume of de minimale oppervlakte, vermeld in vraag 23, niet bereikt, toont u gemotiveerd aan dat de oplossing die u voorstelt, een afdoende buffer- en infiltratiecapaciteit heeft. Neem die motivering op in een document dat u bij dit formulier voegt.
liter
m²
25 Hoeveel bedraagt de diepte van de infiltratievoorziening die u gaat plaatsen?
Als de afwaterende oppervlakte Z, berekend in vraag 21, groter dan 1000 vierkante meter is, en de infiltratievoorziening dieper dan 50 centimeter is, wordt in de vergunningsaanvraag aan de hand van een grondwaterpeilmeting en minstens drie infiltratieproeven aangetoond dat de wijze van aanleg verantwoord is.
Neem de metingen op in een document dat u bij dit formulier voegt.
centimeter
26 Wordt de infiltratievoorziening bovengronds aangelegd?
Infiltratievoorzieningen worden bovengronds aangelegd, tenzij u gemotiveerd aantoont dat de ondergrondse aanleg onvermijdbaar is.
```

### flemish-permit-government-decree-2015 p-740e8953309035019e1cdb5e (cited by lk-52be1a2a-50e5-4df6-aacf-57b2f1316c3f, lk-9357d3ca-2b90-4708-91bf-53b088598a04, lk-c3f4bec7-a797-4768-b4d0-394e484ab431)

```text
ja. Ga naar opmerking 29.
nee. Neem de motivering op in een document dat u bij dit formulier voegt. Ga naar opmerking 29.
27 Hoeveel bedragen volgens de verordening het maximale lozingsdebiet en het minimale volume van de buffervoorziening?
U hebt aangegeven dat u om technische redenen geen infiltratievoorziening kunt plaatsen en dat de afwaterende oppervlakte groter dan 1000 m² is. U moet een buffervoorziening plaatsen waarvan het maximale lozingsdebiet 5 l/s/ha bedraagt van de in rekening te brengen afwaterende oppervlakte Z. Het volume van de buffervoorziening bedraagt minimaal 43 liter per m² afwaterende oppervlakte Z.
maximaal lozingsdebiet liter/seconde
minimaal volume liter
28 Hoeveel bedraagt het volume van de buffervoorziening die u gaat plaatsen?
Als uw voorziening het minimale buffervolume, vermeld in vraag 27, niet bereikt, toont u gemotiveerd aan dat de oplossing die u voorstelt, een afdoende buffercapaciteit heeft. Neem die motivering op in een document dat u bij dit formulier voegt.
liter
29 Opmerking over collectieve voorzieningen
Als u, met toepassing van artikel 11 van de gewestelijke Hemelwaterverordening, ervoor kiest om aan de verplichtingen gedeeltelijk of volledig collectief te voldoen, moet u dat afdoende aantonen. Motiveer in een apart document welke oppervlakten al zijn aangesloten op de collectieve voorziening om te garanderen dat er nog voldoende ruimte beschikbaar is. Op basis van de voormelde oplijsting wordt gegarandeerd dat de totale afstroming nog altijd in overeenstemming is met de normen, vermeld in artikel 7, 8 en 9 van de verordening.
```

### flemish-permit-annexes-ministerial-amendment-2025-11-21 p-60fe2b56aaa37f10dac36447 (context by lk-52be1a2a-50e5-4df6-aacf-57b2f1316c3f, lk-9357d3ca-2b90-4708-91bf-53b088598a04, lk-c3f4bec7-a797-4768-b4d0-394e484ab431)

```text
Artikel 7. ( 01/12/2025 - ... )
Bijlage 20 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 10 februari 2017 en het laatst gewijzigd bij het ministerieel besluit van 30 september 2024, wordt vervangen door bijlage 6, die bij dit besluit is gevoegd.
```

### flemish-permit-annexes-ministerial-amendment-2025-11-21 p-ae27f9f84c4f58008ac03cef (cited by lk-52be1a2a-50e5-4df6-aacf-57b2f1316c3f, lk-9357d3ca-2b90-4708-91bf-53b088598a04, lk-c3f4bec7-a797-4768-b4d0-394e484ab431)

```text
Artikel 8. ( 01/12/2025 - ... )
Op vergunningsaanvragen die zijn ingediend vóór 1 december 2025, zijn de bijlagen bij het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, zoals van kracht op 30 november 2025, van toepassing.
```

### flemish-permit-annexes-ministerial-amendment-2025-11-21 p-bc5a3b6907b37eb83303e94a (context by lk-52be1a2a-50e5-4df6-aacf-57b2f1316c3f, lk-9357d3ca-2b90-4708-91bf-53b088598a04, lk-c3f4bec7-a797-4768-b4d0-394e484ab431)

```text
Artikel 9. ( 01/12/2025 - ... )
Dit besluit treedt in werking op 1 december 2025.
BIJLAGE 1 ( 01/12/2025 - ... )
Vervanging van bijlage 1 bij het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning
Aanvraag van een omgevingsvergunning voor:
- stedenbouwkundige handelingen
- de exploitatie van een ingedeelde inrichting of activiteit
- kleinhandelsactiviteiten
- vegetatiewijzigingen
OV-01-20251201
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Waarvoor dient dit formulier?
Met dit formulier kunt u een vergunning aanvragen voor de uitvoering van stedenbouwkundige handelingen, voor kleinhandelsactiviteiten of voor vegetatiewijzigingen.
Bij de exploitatie van een ingedeelde inrichting of activiteit van klasse 1 of 2 kunt u met dit formulier een vergunning aanvragen voor:
de exploitatie van een nieuwe ingedeelde inrichting of activiteit;
de hernieuwing van een vergunning voor de exploitatie van een bestaande ingedeelde inrichting of activiteit;
een verandering van de exploitatie van een ingedeelde inrichting of activiteit;
de exploitatie van een uitsluitend tijdelijk ingedeelde inrichting of activiteit;
de exploitatie van een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door een aanvulling of wijziging van de indelingslijst.
U kunt met dit formulier ook een vergunning aanvragen voor:
```

### flemish-rainwater-decree-2023 p-18a7fac83783015e8050afec (context by lk-52be1a2a-50e5-4df6-aacf-57b2f1316c3f, lk-c3f4bec7-a797-4768-b4d0-394e484ab431, lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
Artikel 11. ( 02/10/2023 - ... )
Aan de bepalingen van dit besluit kan worden voldaan door de aanleg van afzonderlijke voorzieningen of door de aanleg van collectieve voorzieningen voor verschillende overdekte constructies of verhardingen. Collectieve voorzieningen worden gedimensioneerd op basis van de som van de oppervlakten die erop aangesloten worden. Het geheel van afzonderlijke voorzieningen die onderling uitwisselbaar zijn, wordt beschouwd als collectieve voorziening.
Als de aanvrager ervoor kiest om aan de verplichtingen, opgenomen in dit besluit, gedeeltelijk of volledig collectief te voldoen, wordt dat in de omgevingsvergunningsaanvraag afdoende aangetoond. In de aanvraag wordt bijgevolg duidelijk opgenomen welke oppervlakten al zijn aangesloten op de collectieve voorziening om te garanderen dat er nog voldoende ruimte beschikbaar is. Op basis van de voormelde oplijsting wordt gegarandeerd dat de totale afstroming nog altijd in overeenstemming is met de normen, vermeld in artikel 7, 8 en 9.
Voor elk project met nieuwe of her aan te leggen wegenis is een collectieve infiltratievoorziening verplicht, gedimensioneerd conform artikel 8, §4. Als er om technische redenen geen collectieve infiltratievoorziening kan worden aangelegd, wordt een collectieve buffervoorziening, gedimensioneerd conform artikel 9, aangelegd als de in rekening te brengen afwaterende oppervlakte groter dan of gelijk is aan 1000 vierkante meter. De afwaterende oppervlakte is gelijk aan de aan te sluiten wegverharding vermeerderd met 80 vierkante meter per bebouwbaar perceel binnen het project of per bebouwbaar perceel dat grenst aan het openbaar domein. De verplichtingen op de individuele percelen, vermeld in de artikelen 7, 8 en 9 van dit besluit, blijven van toepassing.
```

### flemish-rainwater-decree-2023 p-e230f7c7fa07d865dd073e3a (cited by lk-52be1a2a-50e5-4df6-aacf-57b2f1316c3f, lk-c3f4bec7-a797-4768-b4d0-394e484ab431, lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
Artikel 12. ( 02/10/2023 - ... )
Op gemotiveerd verzoek van de vergunningsaanvrager, kan de bevoegde overheid, vermeld in artikel 15 of 52 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van dit besluit als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is.
De bevoegde overheid houdt daarbij rekening met de bepalingen vermeld in titel I van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de uitvoeringsbesluiten ervan, in het bijzonder met de bepalingen vermeld in artikel 1.3.1.1 van het voormelde decreet wat de watertoets betreft.
```

### flemish-rainwater-decree-2023 p-0b10f6680b331fa6ea4ad361 (context by lk-52be1a2a-50e5-4df6-aacf-57b2f1316c3f, lk-c3f4bec7-a797-4768-b4d0-394e484ab431, lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
Hoofdstuk 5. Wijzigingsbepalingen (... - ...)
```

### flemish-permit-government-decree-2015 p-ff03da5f38063fdd9f952554 (cited by lk-52be1a2a-50e5-4df6-aacf-57b2f1316c3f, lk-9357d3ca-2b90-4708-91bf-53b088598a04, lk-c3f4bec7-a797-4768-b4d0-394e484ab431)

```text
Uitzonderingen op de verplichtingen van de verordening
30 Vraagt u een uitzondering op de verplichtingen van de verordening?
Op uw gemotiveerd verzoek kan de bevoegde overheid bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van de verordening als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is. De bevoegde overheid houdt daarbij rekening met de wettelijke bepalingen rond de watertoets.
ja. Neem de motivering waarom u een uitzondering aanvraagt, op in een document dat u bij dit formulier voegt.
nee
```

### flemish-permit-government-decree-2015 p-212daf195571fd61271f5526 (context by lk-52be1a2a-50e5-4df6-aacf-57b2f1316c3f, lk-c3f4bec7-a797-4768-b4d0-394e484ab431)

```text
Bij te voegen bewijsstukken
31 Kruis alle bewijsstukken aan die u bij dit formulier voegt.
Als u geen bewijsstukken bij dit formulier voegt, kruist u geen enkel hokje aan.
een document waarin u aantoont dat bepaalde delen niet onder het toepassingsgebied van de Hemelwaterverordening van 2023 vallen (zie vraag 1)
een document waarin u gemotiveerd aantoont dat het een gebouw betreft dat of een constructie die geen enkele woongelegenheid bevat, en dat er geen gebruiksmogelijkheden zijn voor het hemelwater (zie vraag 8)
een document waarin u gemotiveerd aantoont dat het een gebouw betreft dat of een constructie die geen enkele woongelegenheid bevat, en dat de gebruiksmogelijkheden niet in verhouding zijn tot het vastgelegde volume (zie vraag 10)
een document waarin u aantoont dat u een grotere hemelwaterput plaatst dan vereist en een groter hemelwatergebruik zult hebben dan normaal, wat leidt tot een overeenkomstige vermindering van de te infiltreren oppervlakte (zie vraag 21)
een document met de technische redenen waarom u geen infiltratievoorziening kunt plaatsen (zie vraag 22)
een document waarin u gemotiveerd aantoont dat de oplossing die u voorstelt, een afdoende buffer- en infiltratiecapaciteit heeft (zie vraag 24 en 29)
de metingen (zie vraag 25)
een document met de redenen waarom een ondergrondse aanleg van de infiltratievoorziening onvermijdbaar is (zie vraag 26)
een nota met een verantwoording voor de gevraagde collectieve voorzieningen, zoals vermeld in artikel 11 van de Hemelwaterverordening van 2023 (zie vraag 29)
een nota met een verantwoording voor de gevraagde uitzondering (zie vraag 30)
```

### flemish-rainwater-decree-2023 p-50078d8aa3150b14ad0ac494 (context by lk-c3f4bec7-a797-4768-b4d0-394e484ab431)

```text
§6. De noodoverlaat van infiltratievoorzieningen wordt aangelegd conform artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, met uitzondering van de verplichting voor gebruik. De noodoverlaat bevindt zich op minder dan 30 centimeter onder het maaiveld.
```

### flemish-rainwater-decree-2023 p-c00a75c77bfe7fca58bfa324 (cited by lk-c3f4bec7-a797-4768-b4d0-394e484ab431)

```text
Artikel 9. ( 02/10/2023 - ... )
Als er om technische redenen geen infiltratievoorziening kan worden aangelegd, wordt een buffervoorziening aangelegd als de in rekening te brengen afwaterende oppervlakte groter dan of gelijk is aan 1000 vierkante meter. Het volume van de buffervoorziening bedraagt 43 liter per vierkante meter van de in rekening te brengen afwaterende oppervlakte, die is bepaald conform artikel 8, §2, met een maximaal lozingsdebiet van 5 l/s/ha van de in rekening te brengen afwaterende oppervlakte, die is bepaald conform artikel 8, §2.
Het volume van de buffervoorziening wordt bepaald tussen de hoogte van de noodoverlaat en de vertraagde afvoer.
De noodoverlaat van de buffervoorziening wordt aangelegd conform artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, met uitzondering van de verplichting voor gebruik.
```

### flemish-rainwater-decree-2023 p-b9bb62197a1b895e2d3ed92c (context by lk-c3f4bec7-a797-4768-b4d0-394e484ab431)

```text
Artikel 10. ( 02/10/2023 - ... )
Met betrekking tot het aansluiten van daken en verhardingen op de geplande voorzieningen zijn de volgende regels van toepassing.
Een deel van of alle daken van de overdekte constructie of het gebouw in kwestie, met inbegrip van de bestaande daken, voor zover deze nog niet zijn aangesloten, worden op de hemelwaterput, de infiltratievoorziening of de buffervoorziening aangesloten, behalve als daarvoor bijkomende leidingen onder of door bestaande gebouwen moeten worden aangelegd of als dat door andere regelgeving wordt verboden. Het aan te sluiten deel is minstens zo groot als de in rekening te brengen afwaterende oppervlakte van de daken, berekend overeenkomstig artikel 8, §2, 2°.
Een deel van of alle verhardingen, met inbegrip van de bestaande verhardingen, voor zover deze nog niet zijn aangesloten, worden op de infiltratievoorziening of de buffervoorziening aangesloten, behalve als daarvoor bijkomende leidingen onder of door bestaande gebouwen moeten worden aangelegd of als dat door andere regelgeving wordt verboden. Het aan te sluiten deel is minstens zo groot als de in rekening te brengen afwaterende oppervlakte van de verhardingen, berekend overeenkomstig artikel 8, §2, 1°.
```

### flemish-rainwater-decree-2023 p-641c0b256ecdd9d03acdab91 (cited by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
Artikel 7. ( 02/10/2023 - ... )
```

### flemish-rainwater-decree-2023 p-984a8ea5d8c4c9b46133884a (cited by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
§1. Bij nieuwbouw of herbouw van een gebouw, bij verbouwing van een bestaand gebouw met werken aan de afwatering of uitbreiding van een bestaand gebouw, dat een woongelegenheid bevat, is de plaatsing van een of meer hemelwaterputten verplicht.
Het minimale volume van de hemelwaterput of hemelwaterputten bedraagt:
1° bij een horizontale dakoppervlakte kleiner dan 80 vierkante meter: 5000 liter;
2° bij een horizontale dakoppervlakte vanaf 80 vierkante meter, maar kleiner dan 120 vierkante meter: 7500 liter;
3° bij een horizontale dakoppervlakte vanaf 120 vierkante meter, maar kleiner dan 200 vierkante meter: 10.000 liter;
4° bij een horizontale dakoppervlakte vanaf 200 vierkante meter: minimaal 100 liter per vierkante meter horizontale dakoppervlakte tenzij uit de aanvraag blijkt dat de gebruiksmogelijkheden niet in verhouding zijn tot het vastgelegde volume.
Als het een herbouw of verbouwing met werken aan de afwatering of uitbreiding betreft en er al een hemelwaterput voor het bestaande gebouw aanwezig is, dan is de plaatsing van een bijkomende hemelwaterput niet verplicht.
```

### flemish-rainwater-decree-2023 p-b09ec17a05dacada80469ba9 (context by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
§2. Bij nieuwbouw of herbouw van een gebouw, bij verbouwing van een bestaand gebouw met werken aan de afwatering of uitbreiding van een bestaand gebouw, met meerdere woongelegenheden is de plaatsing van een of meer hemelwaterputten verplicht.
Het volume van de hemelwaterput of hemelwaterputten bedraagt minimaal 100 liter per vierkante meter horizontale dakoppervlakte. Per overschreden schijf putvolume van 5000 liter wordt minimaal een woongelegenheid op de hemelwaterput aangesloten, met een minimum van één, voor zover er voldoende woongelegenheden aanwezig zijn.
Als het een herbouw of verbouwing met werken aan de afwatering of uitbreiding betreft en er al een hemelwaterput voor het bestaande gebouw aanwezig is, dan is de plaatsing van een bijkomende hemelwaterput niet verplicht.
```

### flemish-rainwater-decree-2023 p-91c8bfc5127ad0734c6b1e24 (context by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
Hoofdstuk 4. Normen voor de verplichte plaatsing van een hemelwaterput, infiltratievoorziening of buffervoorziening met vertraagde afvoer (... - ...)
```

### flemish-rainwater-decree-2023 p-c80f7293c32cac4ca86e5134 (context by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
Artikel 6(Verhouding met afvalwater)
Dit artikel bevat de verplichting van gescheiden afvoer van hemelwater en afvalwater.
Voor wat verstaan moet worden onder afvalwater wordt aangesloten bij de definitie van VLAREM.
Pro memorie:
- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen;
Dit artikel omvat geen belangrijke wijzigingen. Er wordt enkel wel verduidelijkt wat er in dit artikel (en enkel in dit artikel) met bestaande gebouwen wordt bedoeld, namelijk deze bebouwing die reeds aanwezig was voor de vorige verordening uit 2004 in voege was getreden.
Aldus is deze bepaling afgestemd met VLAREM en worden twee verschillende bepalingen voor dezelfde ingreep vermeden.
Dit artikel is toegevoegd om te vermijden dat voor gebouwen die reeds onderworpen waren aan de hemelwaterverordening bijkomende maatregelen genomen moeten worden. In dat opzicht kan deze bepaling niet geschrapt worden.
Systemen inzake grijs- of zwartwaterrecuperatie zijn niet gevat door de verordening. Dit zit grotendeels nog in de proefprojectfase en kan via een uitzondering opgevangen worden. Het is aangewezen om dergelijke zaken in het technisch achtergronddocument al kort aan te halen.
Dit artikel moet gelezen worden samen met het toepassingsgebied van de verordening.
Hoofstuk 4. Normen inzake de verplichte plaatsing van een hemelwaterput, infiltratievoorziening of buffervoorziening met vertraagde afvoer
```

### flemish-rainwater-decree-2023 p-b966857a560e7c6807187f90 (cited by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
Artikel 7(Hemelwaterput)
Het artikel 7 van de Hemelwaterverordening van 2013 wordt sterk uitgebreid om enerzijds het opvangvolume van regenwaterputten te vergroten om droogteperiodes te kunnen overbruggen en anderzijds om maximaal gebruik van regenwater op te leggen. In de huidige situatie volstaat één aftappunt, bijvoorbeeld een buitenkraantje, waardoor de functie van hemelwaterputten in het integrale waterbeheer uiterst beperkt is.
•Verplichting bij welbepaalde handelingen
De plaatsing van een of meer hemelwaterputten is verplicht bij:
- nieuwbouw of herbouw van een overdekte constructie
- verbouwing van een bestaande overdekte constructie, met werken aan de afwatering
In de realiteit blijkt bij renovatie het gebruik van regenwater voor sanitair e.d. vandaag de dag niet systematisch ingebouwd te worden. Het is echter van belang om van deze gelegenheid gebruik te maken om dit gebruik mee te voorzien. Indien gebruik niet mogelijk blijkt omwille van technische redenen, kan dit natuurlijk steeds via een uitzonderingsaanvraag gemotiveerd worden.
- uitbreiding van een bestaande overdekte constructie.
Hierbij wordt een onderscheid gemaakt tussen
- alle gebouwen, zodra ze juist 1 woongelegenheid bevatten. Dus ook op een groot gebouw met een inpandige conciërgewoning. ( § 1)
- alle gebouwen die meerdere woongelegenheden bevatten, ook als ze andere functies omvatten. ( § 2)
- alle overdekte constructies die geen enkele woongelegenheid bevatten. ( § 3)
Bij kleine constructies zoals tuinhuizen en carports wordt uiteraard de voorkeur gegeven aan infiltratie ter plekke.
De hemelwaterverordening 2013 verplichtte een hemelwaterput bij nieuwbouw of herbouw. Hierbij werd geen uitzondering gemaakt voor bestaande, onvergunde gebouwen. Met andere woorden, de verordening 2013 was ook van toepassing bij regularisatie-aanvragen.
Het is niet de bedoeling om bestaande, onvergunde overdekte constructies of gebouwen buiten het toepassingsgebied van de Hemelwaterverordening 2023 te laten vallen.
Vandaar dat verduidelijkt wordt wat onder bestaande gebouwen of bestaande overdekte constructies moet worden begrepen, nl. de hoofdzakelijk vergunde of vergund geachte gebouwen of hoofdzakelijk vergunde of vergund geachte overdekte constructies die gebouwd zijn op het ogenblik van de vergunningsaanvraag of, als het over van vergunning vrijstelde handelingen betreft, op het ogenblik van de start van deze vrijgestelde handelingen. ( § 6)
Deze definitie is bewust verschillend van de definitie in artikel 6, waar het gaat over de verplichting van gescheiden afvoer van hemelwater en afvalwater.
De SARO vindt het positief dat de plaatsing van een hemelwaterput ook in het geval van uitbreidingen en verbouwingen met werken aan de afwatering wordt verplicht. De raad merkt op dat de plaatsing van een hemelwaterput bij een bestaande constructie technisch niet altijd evident is, en vindt het positief dat voorliggend besluit hiertoe afwijkingsmogelijkheden voorziet.
Wat betreft de vraag tot verdere verduidelijking van de begrippen `verbouwen' en `uitbreiden', wordt verwezen naar de bespreking van artikel 4. (SARO randnr. 12)
•Minimaal volume van de hemelwaterput
```

### flemish-rainwater-decree-2023 p-5a6d41f43628ca1f7ebce54c (context by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
De minimale volumes van hemelwaterputten worden gekoppeld aan de horizontale dakoppervlaktes bij nieuwbouw of herbouw.
Er wordt een minimaal volume vastgelegd voor ééngezinswoningen ( § 1) dat afgestemd is op de beschikbare klimaatscenario's en een standaard verbruik. Hierbij is een getrapt systeem ingeschreven waarbij bij grotere dakoppervlaktes ook grotere hemelwaterputten worden opgelegd.
Het is steeds toegestaan om grotere putten te installeren, maar op basis van modelleringen blijkt dat dit niet steeds nuttig is. In bepaalde situaties is de grootte van de dakoppervlakte limiterend voor de waterbeschikbaarheid en niet het volume van de hemelwaterput.
De regelgeving voorziet dus niet dat een grotere opvang verplicht is als uit de aanvraag blijkt dat de gebruiksmogelijkheden niet in verhouding zijn tot het vastgelegde volume.
Dit biedt een voldoende garantie dat er geen nodeloze investeringen gebeuren en in specifieke situaties kan altijd steeds via een uitzondering gemotiveerd worden waarom voor een bepaalde oplossing gekozen is.
Hoewel de berekening van de inhoud volgens sommigen zorgt voor onlogische situaties, is dit het gevolg van het werken met sprongen. Een regeling met bv. een minimaal bijkomend volume per vierkante meter horizontale dakoppervlakte maakt de berekening alleen maar complex. Op basis van het huidige voorstel is het heel duidelijk hoeveel volume hemelwaterput er bij een bepaalde woning moet voorzien worden.
Hoewel een hemelwaterput van 5 000 liter bij een woning tot 80 m2 klein lijkt, en niet aangepast aan de klimaatverandering, wordt niet verplicht om een grotere put te plaatsen bij een gebouw kleiner dan 80 m2 omdat de toevoerende dakoppervlakte anders te beperkt is om de put te vullen.
Er wordt bij de berekening geen variatie in gezinsgrootte in rekening gebracht. Hoewel bij grotere gezinnen meer gebruik mogelijk zal zijn dan bij kleinere gezinnen, is er geen relatie te leggen tussen gezinsgrootte en dakoppervlakte. Het is echter steeds toegelaten om grotere regenwaterputten te steken als men verwacht dat er veel meer hergebruik is. Hierbij moet er rekening mee gehouden worden dat de toevoerende dakoppervlakte eveneens maatgevend is om een vulling van de regenwaterputten te krijgen.
Daarnaast wordt aangegeven dat bij verbouwingen met werken aan de afwatering of uitbreidingen een bijkomende hemelwaterput niet verplicht is als er al een hemelwaterput voor het bestaande gebouw aanwezig is.
Er is voor gebouwen met meerdere woongelegenheden ( § 2) eveneens een aparte passage opgenomen. De gebruiksmogelijkheden bij nieuwbouw of herbouw zijn hier zeer groot, maar vaak worden deze sterk onderbenut. Gezien de ligging in vaak meer verstedelijkt gebied met soms weinig andere mogelijkheden voor opvang van hemelwater, is een maximale inzet op gebruik van hemelwater aan de orde.
Er wordt een minimaal volume voorzien per vierkante meter horizontale dakoppervlakte.
Per begonnen putvolume van 5000 liter wordt minimaal een wooneenheid op de hemelwaterput aangesloten, voor zover er voldoende wooneenheden aanwezig zijn. Zo zal een tweegezinswoning met een dak van 110 m2 een put moeten voorzien van 11.000 liter, maar zullen er slechts 2 woongelegenheden op aangesloten worden. Bij een appartementsgebouw met 7 woongelegenheden en een dak van 110 m2 moet ook een put voorzien worden van 11.000 liter, maar moeten minstens 3 woongelegenheden worden aangesloten.
Het spreekt voor zich dat de verplichting tot maximaal hergebruik ( § 5) van toepassing is op elke aangesloten wooneenheid, en niet op de niet-aangesloten wooneenheden.
Bij verbouwingen met werken aan de afwatering of uitbreidingen waar er al een hemelwaterput voor het bestaande gebouw aanwezig is, is een bijkomende hemelwaterput niet verplicht.
Ook voor andere overdekte constructies die geen enkele woongelegenheid bevatten ( § 3), is de plaatsing van een of meer hemelwaterputten verplicht. Van het verplichte minimale volume kan worden afgeweken als uit de aanvraag blijkt dat de hergebruiksmogelijkheden niet in verhouding zijn tot het voorziene volume.
Als er geen gebruiksmogelijkheden zijn en ook in de toekomst redelijkerwijze niet beschikbaar zullen zijn, moet het water geïnfiltreerd of gebufferd worden.
Hier geldt dat bij een verbouwing met werken aan de afwatering of uitbreiding waar er al een hemelwaterput voor het bestaande gebouw aanwezig is, een bijkomende hemelwaterput pas verplicht is als hij minimaal 10.000 liter groot zou moeten zijn. Deze bijkomende hemelwaterput dient het bijkomend volume te bevatten.
•Gebruik van het opgevangen hemelwater ( § 4)
Zoals aangegeven is hemelwater een belangrijke bron van water die het gebruik van andere hoogwaardige waterbronnen kan beperken. Vandaar dat maximaal moet worden ingezet op het gebruik van hemelwater, waar dit omwille van kwaliteitsredenen mogelijk is.
Om dit mogelijk te maken wordt voorzien dat elke hemelwaterput moet worden uitgerust met een operationele pompinstallatie en een of meer aftappunten die het gebruik van het opgevangen hemelwater mogelijk maken, tenzij de aftappunten gravitair gevoed kunnen worden.
```

### flemish-rainwater-decree-2023 p-7f7c3c0f6cd4cf1c1043fac6 (context by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
Artikel 3. ( 02/10/2023 - ... )
Deze verordening bevat bepalingen over:
1° het omgaan met hemelwater en de scheiding van hemelwater en afvalwater;
2° het gebruik van hemelwater;
3° de infiltratie, buffering en lozing van hemelwater afkomstig van verhardingen en overdekte constructies.
```

### flemish-rainwater-decree-2023 p-ee8b8648599b4ed5b6bd6ebb (cited by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
Artikel 4. ( 02/10/2023 - ... )
Tenzij het hemelwater dat erop valt op eigen terrein in de onverharde zone infiltreert zonder dat hiervoor een afvoersysteem moet worden aangelegd, met uitzondering van dakgoten en standpijpen, is dit besluit van toepassing op volgende handelingen op privaat en openbaar domein:
1° overdekte constructies bouwen of herbouwen, bestaande overdekte constructies verbouwen met werken aan de afwatering of uitbreiden;
2° verhardingen aanleggen, heraanleggen of uitbreiden;
3° het aanleggen van een afwatering voor de constructies of de verhardingen vermeld in punt 1° of 2°, waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde.
De onverharde zone, vermeld in het eerste lid, heeft een minimale oppervlakte van een vierde van de afwaterende oppervlakte, vermeld in artikel 8, §2. De oppervlakte waaronder zich ondergrondse constructies bevinden, die verhinderen dat het hemelwater infiltreert, wordt niet in rekening gebracht bij de onverharde zone.
Als hemelwater door contact met delen van de verharding zo vervuild is dat het als afvalwater wordt beschouwd, vallen die delen niet onder dit besluit.
Het vervangen van de afwerkingslaag van een verharding wordt niet beschouwd als het heraanleggen van een verharding, als een funderingslaag aanwezig is en behouden blijft.
Handelingen op openbaar domein die volledig van vergunning vrijgesteld zijn op basis van artikel 10 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, vallen niet onder dit besluit. Deze handelingen worden uitgevoerd conform het ministerieel besluit van 20 augustus 2012 tot vaststelling van een code van goede praktijk voor het ontwerp en de aanleg van rioleringssystemen in uitvoering van artikel 2.3.6.3, § 3, tweede lid, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne.
```

### flemish-rainwater-decree-2023 p-b3b325da54cf5b29399eb0f7 (context by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
Hoofdstuk 3. Algemene bepalingen (... - ...)
```

### flemish-rainwater-decree-2023 p-e3688f1408c29b7fd82ba8d4 (context by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 16.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 13.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 14.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 17.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 18.
Inhoud
Het besluit van de Vlaamse Regering van 5 juli 2013 houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016 en 26 april 2019, wordt opgeheven.
```

### flemish-rainwater-decree-2023 p-4d314f3b8558fb42708b064a (cited by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
Artikel 21. ( 02/10/2023 - ... )
Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend.
Dit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat.
```

### flemish-rainwater-decree-2023 p-79831a29e6baba146fb84b03 (cited by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
Artikel 22. ( 02/10/2023 - ... )
Dit besluit treedt in werking op 2 oktober 2023.
De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden.
```

### flemish-rainwater-decree-2023 p-d136b0b9ac76a72317a40337 (context by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
Artikel 23. ( 02/10/2023 - ... )
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Vlaamse Codex, officiële website van de Vlaamse Overheid - https://codex.vlaanderen.be
Geconsolideerde versie die geldt op 07/12/2026
```

### flemish-rainwater-decree-2023 p-0df3d7900a5b86d2279d7853 (context by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
§4. Elke hemelwaterput wordt uitgerust met een operationele pompinstallatie en een of meer aftappunten die het gebruik van het opgevangen hemelwater mogelijk maken, tenzij de aftappunten gravitair gevoed kunnen worden. Er worden aanvoerleidingen aangelegd naar elk toilet en naar de plaats waar de wasmachine is gepland, van elke aan te sluiten woongelegenheid, en naar de tuin, indien aanwezig. Het opgevangen hemelwater wordt maximaal gebruikt voor toepassingen waar geen drinkwaterkwaliteit voor nodig is, waaronder toiletspoeling, poetswater, wasmachine en gebruik buiten.
De noodoverlaat van de hemelwaterput wordt aangesloten op een infiltratievoorziening of een buffervoorziening als die aanwezig of verplicht is conform artikel 8 of 9 van dit besluit. Als dat niet het geval is, voldoet de noodoverlaat aan de bepalingen, vermeld in artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne.
Het volume van de hemelwaterput wordt bepaald als het volledige volume water dat opgevangen kan worden onder de noodoverlaat of onder het peil waarop het water op een andere wijze de hemelwaterput kan verlaten in geval van gecombineerde voorzieningen.
```

### flemish-rainwater-decree-2023 p-80ac819dd79e2985fc3d1a7e (cited by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
§5. Voor de delen van het dakoppervlak die voorzien zijn van een groendak, is de aansluiting op een hemelwaterput niet verplicht.
```

### flemish-rainwater-decree-2023 p-71f295c02bdfd03acc21c734 (cited by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
§6. De in rekening te brengen afwaterende oppervlakte voor de dimensionering van een hemelwaterput is de som van de horizontale dakoppervlakten van de nieuw te bouwen of de te herbouwen of verbouwen overdekte constructies of de horizontale dakoppervlakte van de uitbreiding van de overdekte constructies.
Bij uitbreiding van bestaande dakoppervlakten wordt de oppervlakte vermeld in het eerste lid vermeerderd met minimaal twee keer de oppervlakte vermeld in het eerste lid, maar nooit meer dan de volledige horizontale dakoppervlakte van de bestaande constructie waar tegenaan gebouwd wordt.
Om de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste en tweede lid, te bepalen, worden de horizontale dakoppervlakten van de delen van de daken die zijn uitgerust met een groendak met een minimale opslagcapaciteit van 50 liter per vierkante meter door twee gedeeld.
```

### flemish-rainwater-decree-2023 p-39d3675dfb606ce6eb9d117b (context by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
§7. In dit artikel wordt verstaan onder bestaande gebouwen of bestaande overdekte constructies: de hoofdzakelijk vergunde of vergund geachte gebouwen of hoofdzakelijk vergunde of vergund geachte overdekte constructies die gebouwd zijn op het ogenblik van de vergunningsaanvraag of, als het over van vergunning vrijstelde handelingen betreft, op het ogenblik van de start van deze vrijgestelde handelingen.
```

