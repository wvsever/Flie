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
  "seconds": 13.7,
  "detail": "run by the remote factory executor at 376927c8d937e166d9cd1a67866e0d504c5fc6ea"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.0,
  "detail": "run by the remote factory executor at 376927c8d937e166d9cd1a67866e0d504c5fc6ea"
 }
]
```

## lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3

- inputSha256: `f809c04debee2e9bfbe7870be23242e9e212eaedf9783e74e7fc268ce293c6c2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-12bff5a63d0fd68cf8154a56 (context), flemish-vlarem-ii-1995/p-06108d05439a19ec28b4557b (cited), flemish-vlarem-ii-1995/p-0526ab84272b6643dc045a96 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-70fa94df61a7cdb3035a659b (context), flemish-vlarem-ii-1995/p-b2ab1df428daa155fede2989 (cited), flemish-vlarem-ii-1995/p-0ff0b4b248f93a418db81c97 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3","kind":"obligation","title":"VLAREM II art. 5.2.2.4.3, second sentence (version from 1 August 2006): in an establishment for the storage and treatment of non-hazardous solid waste (subsection 5.2.2.4, rubric 2), no operation other than sorting may be carried out on the collected waste with asbestos in bonded form","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06108d05439a19ec28b4557b","versionStart":"2006-08-01","quote":"Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b2ab1df428daa155fede2989","quote":"Subafdeling 5.2.2.4. Inrichtingen voor het opslaan en behandelen van [... (geschr. BVR 3 mei 2019, art. 48, I: 1 oktober 2019)] ongevaarlijke vaste afvalstoffen"}],"actor":{"text":"Operator of an establishment classified under rubric 2 of the VLAREM classification list for the storage and treatment of non-hazardous solid waste (VLAREM II subsection 5.2.2.4) that holds collected asbestos-cement waste or other waste with asbestos in bonded form.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Carries out no operation on the asbestos-containing waste other than sorting.","evidenceIds":["e1"]},"conditions":[{"text":"The establishment falls under chapter 5.2, which applies to the establishments of rubric 2 of the classification list (art. 5.2.1.1 § 1), and under subsection 5.2.2.4 (establishments for the storage and treatment of non-hazardous solid waste), in which art. 5.2.2.4.3 is placed.","evidenceIds":["e2","e3"]},{"text":"Collected asbestos-cement waste or other asbestos-containing waste in which asbestos is present in bonded form.","evidenceIds":["e1"]}],"timing":[{"text":"Article version from 1 August 2006 in the archived text.","evidenceIds":["e1"]}],"limitations":["Archived plain-text VLAREM II version (SHA-256 1acee144…); art. 5.2.2.4.3 is shown '(vanaf 2006-08-01)' and reads the same in the archived Codex texts of 10 and 13 December 2026; later amendments, permit conditions and annexes were not verified.","Art. 5.2.2.4.3 has three sentences with separate requirements; this record holds the second sentence; the first sentence (separate storage) is lk-b772fc98-4d80-44da-80a6-1593c897dabc and the third (measures against fibre spread) lk-35492122-e6e7-4656-9d04-8586dd17b29d.","The article is placed in subsection 5.2.2.4; establishments of subsection 5.2.2.1 (recycling parks, held in lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d) and of subsection 5.2.2.4bis (installations for waste from one specific construction and demolition site or road works) have their own subsections. A contractor that keeps bonded asbestos waste on its own construction site without operating such a classified establishment is not addressed by this article; other rules (waste, transport, occupational safety) may apply and are not covered here.","Art. 5.2.1.1 § 3 disapplies the conditions on the acceptance of waste, the work plan and the establishment and infrastructure for storage of waste, pending its regular removal, in the establishment where the waste is produced; whether that covers this article was not determined.","LR5 improvement 2026-12-25: split from lk-06108d05-439a-49ec-a8b4-557ba7c49b00; the scope of chapter 5.2 (art. 5.2.1.1 § 1) and the subsection heading are cited and the actor is limited to the operator of a covered establishment.","Research proposition only, not legal advice and not an executable rule; not authorisation to remove or handle asbestos; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-06108d05-439a-49ec-a8b4-557ba7c49b00","evidenceIds":["e1"],"note":"Atomic successor (art. 5.2.2.4.3, second sentence) of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e3","e1","e2"],"note":"Start of the present heading of subsection 5.2.2.4 of VLAREM II, which fixes the establishments covered: its marker names art. 48 of the Flemish government decree of 3 May 2019, in force on 1 October 2019. Art. 5.2.2.4.3 itself is printed in its version from 1 August 2006 and art. 5.2.1.1 in its version from 4 October 2014. The same requirement applied before 1 October 2019 under an earlier heading, whose scope is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-09caff0e-076e-4cc5-aebe-028ca7c49b07

- inputSha256: `c922df8bfd55918d4a293fb0aa0036c4bec1cbd00aba9266f6d7746b834edab6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6e25512e09a647ef3cbf6ef2 (context), flemish-vlarem-ii-1995/p-09caff0e076eecc56ebe028c (cited), flemish-vlarem-ii-1995/p-789cb4cd0ac94ee33d23d38e (context), flemish-vlarem-ii-1995/p-4ae0a4f8416ac803c57031a6 (context), flemish-vlarem-ii-1995/p-0b3c68a06d6e9aa2c15e8245 (cited), flemish-vlarem-ii-1995/p-d46b0b6145524409905c326a (cited), flemish-vlarem-ii-1995/p-4b8b63a1ba713ae89208397d (context), flemish-water-codification-implementing-amendment-decree-2019-04-26/p-41d4218d5ec314eadfb6d70d (context), flemish-water-codification-implementing-amendment-decree-2019-04-26/p-7aebea939af8ab36b298b64d (cited), flemish-water-codification-implementing-amendment-decree-2019-04-26/p-57c59cd129562844ae362675 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-09caff0e-076e-4cc5-aebe-028ca7c49b07","kind":"obligation","title":"VLAREM II art. 2.3.7.8.1 (version from 15 May 2008): without prejudice to the procedure of art. 2.3.7.2.2, the Flemish Environment Agency sets up a permanent reporting point where the public can, by all possible means of communication, make proposals, comments or complaints about the state of bathing-water quality; the bathing-water section applies to designated bathing waters and not to swimming pools, spa pools and other excluded enclosed waters (art. 2.3.7.1.1)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-09caff0e076eecc56ebe028c","versionStart":"2008-05-15","quote":"Met behoud van de toepassing van de procedure vermeld in artikel 2.3.7.2.2, richt de Vlaamse Milieumaatschappij een permanent meldpunt op. Via dat meldpunt kan het publiek met alle mogelijke communicatiemiddelen voorstellen, opmerkingen of klachten formuleren over de toestand van de zwemwaterkwaliteit."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b3c68a06d6e9aa2c15e8245","versionStart":"2019-01-01","quote":"§ 2. Deze afdeling is van toepassing op alle zwemwateren, aangewezen conform de bepalingen van deze afdeling."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d46b0b6145524409905c326a","versionStart":"2019-01-01","quote":"§ 3. Deze afdeling is niet van toepassing op :"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d46b0b6145524409905c326a","versionStart":"2019-01-01","quote":"1° zwembaden en gezondheidsbaden;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d46b0b6145524409905c326a","versionStart":"2019-01-01","quote":"2° ingesloten wateren die behandeld worden of gebruikt worden voor therapeutische doeleinden;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d46b0b6145524409905c326a","versionStart":"2019-01-01","quote":"3° kunstmatig gecreëerde, van het oppervlaktewater en het grondwater gescheiden ingesloten wateren."},{"id":"e7","sourceId":"flemish-water-codification-implementing-amendment-decree-2019-04-26","passageId":"p-7aebea939af8ab36b298b64d","versionStart":"2019-01-01","quote":"In artikel 2.3.7.1.1, § 1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 21 maart 2008, wordt de zinsnede"}],"actor":{"text":"Flemish Environment Agency (VMM)","evidenceIds":["e1"]},"action":{"text":"Sets up a permanent reporting point through which the public can make proposals, comments or complaints about the state of bathing-water quality by all possible means of communication.","evidenceIds":["e1"]},"conditions":[{"text":"Without prejudice to the procedure in article 2.3.7.2.2 (public consultation on the draft list of bathing waters).","evidenceIds":["e1"]},{"text":"The section on bathing water applies to all bathing waters designated under that section (art. 2.3.7.1.1 § 2).","evidenceIds":["e2"]}],"exceptions":[{"text":"The section does not apply to swimming pools and spa pools, to enclosed waters that are treated or used for therapeutic purposes, or to artificially created enclosed waters separated from surface water and groundwater (art. 2.3.7.1.1 § 3).","evidenceIds":["e3","e4","e5","e6"]}],"timing":[{"text":"Article version from 15 May 2008 in the archived text.","evidenceIds":["e1"]}],"limitations":["Archived plain-text VLAREM II version (SHA-256 1acee144…); art. 2.3.7.8.1 is shown '(vanaf 2008-05-15)' and art. 2.3.7.1.1 '(vanaf 2019-01-01)'; art. 2.3.7.8.1 reads the same in the archived Codex texts of 10 and 13 December 2026. Later amendments were not verified.","This is a duty of the Flemish Environment Agency, not of a construction company; for construction work it is context only and creates no compliance duty for a contractor.","LR5 improvement 2026-12-25: the scope of the bathing-water section (art. 2.3.7.1.1 §§ 2-3) is added as a condition and an exception, the communication means are stated in the action, and the actor's role is stated as an agency duty.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Later than strictly necessary. VLAREM II art. 2.3.7.8.1, which holds the duty, is archived in its version from 15 May 2008. The date is that of the archived version of the scope article, art. 2.3.7.1.1; the decree that made that version changed only § 1, not §§ 2 and 3 quoted here. The duty therefore probably applied from 15 May 2008."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2

- inputSha256: `cb37989819a6e17e57af8902c2576e85d14ca8f18ec0b887c9005d2169955443`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-b6a1be1822388dd69201c618 (context), brussels-brudalex-2016/p-bcf65fbedcc451d840b1e4ab (cited), brussels-brudalex-2016/p-da344e4a8db687faaa2292fa (cited), brussels-brudalex-2016/p-3e7cb22a324b8c7f6f9c008c (context), brussels-brudalex-2016/p-ffa04b194e33f2685d9064d1 (context), brussels-brudalex-2016/p-988c73ae428f0b4152ed934a (cited), brussels-brudalex-2016/p-88fa75306343117f24b960be (cited), brussels-brudalex-2016/p-4af54cb81c573440ef962d58 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2","kind":"definition","title":"Brudalex art. 3.6.3 (future law, inserted by art. 1.15 of the decree of 24 October 2024, in force from 13 August 2027): in accordance with art. 9 of the waste ordinance, end-of-waste status is reached by a recycled aggregate that has met the obligations of chapter 8 of title IV (except a recycled aggregate in temporary use 'as referred to in art. 4.8.1 § 4') and by a soil or recycled aggregate that has met the obligations of chapter 9 of title IV; recycled aggregates and soils not used in accordance with the aggregates or soil management report drawn up by the crusher operator for the batch concerned lose end-of-waste status","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-bcf65fbedcc451d840b1e4ab","quote":"Art. 3_6.3.TOEKOMSTIG_RECHT.\n[1 § 1. Overeenkomstig artikel 9 van de ordonnantie betreffende afvalstoffen, heeft een einde-afvalfase bereikt:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-da344e4a8db687faaa2292fa","quote":"1. een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 8 van titel IV heeft voldaan, met uitzondering van een gerecycleerd granulaat in een tijdelijke toepassing zoals bedoeld in artikel 4.8.1 § 4;\n2. een grond die of een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 9 van titel IV heeft voldaan."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-da344e4a8db687faaa2292fa","quote":"§ 2. Gerecycleerde granulaten en gronden die niet zijn gebruikt in overeenstemming met het granulaten- of grondbeheerrapport voor de betrokken partij opgesteld door de uitbater van de breker, verliezen de einde-afvalfase.]1"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-da344e4a8db687faaa2292fa","quote":"(1)<BESL 2024-10-24/16, art. 1.15, 006; Inwerkingtreding : 13-08-2027>"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 5. Een tijdelijke toepassing van gerecycleerde granulaten op een werf is toegestaan op voorwaarde dat:\n1. de gerecycleerde granulaten voldoen aan de voorwaarden van afdeling 4 en 5 van dit hoofdstuk;\n2. het gebruik functioneel noodzakelijk is voor het verloop van de werf en duidelijk omschreven is in de aanvraag tot stedenbouwkundige vergunning, milieuvergunning of werftoelating;\n3. het gebruik beperkt is tot de duur van de werf en voor maximaal drie jaar. Deze termijn is niet hernieuwbaar;\n4. de gerecycleerde granulaten op het einde van de werf, en ten laatste drie jaar na hun plaatsing, volledig verwijderd worden."},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-88fa75306343117f24b960be","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Holders and users of recycled aggregates and soil in the Brussels-Capital Region; the article names no addressee other than the crusher operator who draws up the batch's management report.","evidenceIds":["e2","e3"]},"action":{"text":"Treats a recycled aggregate that has met chapter 8 of title IV (other than one in temporary use) and a soil or recycled aggregate that has met chapter 9 of title IV as having reached end-of-waste status, which is kept only if they are used in accordance with the batch's aggregates or soil management report.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Chapter 8 route (§ 1, 1): the recycled aggregate has met the obligations of chapter 8 of title IV. Chapter 9 route (§ 1, 2): the soil or recycled aggregate has met the obligations of chapter 9 of title IV.","evidenceIds":["e2"]}],"exceptions":[{"text":"A recycled aggregate in temporary use 'as referred to in art. 4.8.1 § 4' does not reach end-of-waste status under § 1, 1. In the archived art. 4.8.1 (in force from 1 August 2025) temporary use on a worksite is § 5: allowed only if the aggregates meet sections 4 and 5 of chapter 8, the use is functionally necessary for the worksite and clearly described in the application for the planning permit, environmental permit or worksite authorisation, the use is limited to the duration of the worksite and at most three years (not renewable), and the aggregates are fully removed at the end of the worksite and at the latest three years after placement.","evidenceIds":["e2","e5","e6"]},{"text":"Recycled aggregates and soils not used in accordance with the aggregates or soil management report drawn up by the crusher operator for the batch concerned lose end-of-waste status (§ 2).","evidenceIds":["e3"]}],"timing":[{"text":"Marked TOEKOMSTIG_RECHT (future law); inserted by art. 1.15 of the decree of 24 October 2024, in force from 13 August 2027.","evidenceIds":["e1","e4"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-13053c65-d842-4bc4-9978-221868590f3e (arts. 3.6.3 and 3.6.2 § 4 as amended); this record holds art. 3.6.3 §§ 1-2 (end-of-waste status and its loss), inserted by art. 1.15 of the decree of 24 October 2024. The exemption from the rubric 178 authorisation in amended art. 3.6.2 § 4 (art. 1.16) is lk-63333a69-0608-496f-94d4-5ae0e00934e0. The art. 4.8.1 § 5 conditions for temporary worksite use are added as context. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; header note 'tekstbijwerking tot 13-02-2025'), Dutch text. Its list of amending acts names a later decree of 17 September 2026 (published 30 November 2026) that amends only arts. 3.8.7, 3.8.10, 3.8.11 and 3.8.12. Future law: art. 3.6.3 enters into force on 13 August 2027 and does not apply before that date.","Art. 3.6.3 § 1, 1 refers to temporary use in 'artikel 4.8.1 § 4', but in the archived art. 4.8.1 § 4 is the written request to Leefmilieu Brussel for an application not covered by §§ 2 and 3, and temporary worksite use is § 5 (record lk-ea1f6703-466f-4629-abd5-23a848b5a1a1). The cross-reference may follow an earlier numbering; it is not corrected here.","Art. 9 of the waste ordinance of 14 June 2012 is archived (brussels-waste-ordinance-2012) but was not re-read for this record; its end-of-waste conditions are not stated here. The aggregates and soil management reports are regulated elsewhere in title IV and are not described here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-13053c65-d842-4bc4-9978-221868590f3e","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: art. 3.6.3 §§ 1-2 (end-of-waste status of recycled aggregates and soil, and its loss)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-08-13","evidenceIds":["e1","e4"],"note":"Future rule: Justel shows 13 August 2027 as the start of Art. 3.6.3 of the Brussels waste decree of 1 December 2016 (Brudalex), under Art. 1.15 of the decree of 24 October 2024. Art. 4.8.1, § 5, quoted for temporary use on a worksite, already applies from 1 August 2025; the later date is taken. A later postponement was not checked, and the amending decree, with any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a

- inputSha256: `8001490fe27241417578dd1eb9d38e933113eca9997f30389a1143b86b2ce5a8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7f38329aab915112d57ae989 (context), flemish-vlarem-ii-1995/p-101f5dba5413be6563c20ff9 (cited), flemish-vlarem-ii-1995/p-3d84d8dca872a099792e8b27 (context), flemish-vlarem-ii-1995/p-a46850660d3fb5606a479aa3 (context), flemish-vlarem-ii-1995/p-a141c62ce520c22f5603ea60 (cited), flemish-vlarem-ii-1995/p-c4bb227662c871635a9bdb4b (context), flemish-vlarem-ii-1995/p-c608d367eeaccc16ad48542e (context), flemish-vlarem-ii-1995/p-a0b74376fdcf3c78108c966e (cited), flemish-vlarem-ii-1995/p-6eb424741a9f3027c662b231 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a","kind":"financial","title":"VLAREM II art. 5.2.5.1.2 (monolandfill for dredging spoil, section 5.2.5, version from 1 March 2009): the operator ensures that at least all establishment and operation costs of the landfill, the costs of the financial security and the closure and aftercare costs are charged for disposal; unless the applicable regulations or the environmental permit provide otherwise, and the permit may derogate from section 5.2.5 if Directive 1999/31/EC is complied with","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-101f5dba5413be6563c20ff9","versionStart":"2009-03-01","quote":"De exploitant draagt er zorg voor dat minimaal de volgende kosten worden aangerekend voor het storten van de afvalstoffen op de stortplaats :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-101f5dba5413be6563c20ff9","versionStart":"2009-03-01","quote":"1° alle kosten voor de inrichting en de exploitatie van de stortplaats"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-101f5dba5413be6563c20ff9","versionStart":"2009-03-01","quote":"2° de kosten voor het stellen van de financiële zekerheid;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-101f5dba5413be6563c20ff9","versionStart":"2009-03-01","quote":"3° de kosten voor het sluiten en de nazorg."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a141c62ce520c22f5603ea60","versionStart":"2017-02-23","quote":"Tenzij anders bepaald in de toepasselijke reglementeringen of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit moeten de inrichtingen bedoeld in de rubriek 2.3.7, a) van de indelingslijst voldoen aan de door deze subafdeling vastgestelde milieuvoorwaarden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a141c62ce520c22f5603ea60","versionStart":"2017-02-23","quote":"In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van de door deze afdeling vastgestelde milieuvoorwaarden op voorwaarde dat wordt voldaan aan de bepalingen van de Europese richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a0b74376fdcf3c78108c966e","quote":"Afdeling 5.2.5. Monostortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a141c62ce520c22f5603ea60","versionStart":"2017-02-23","quote":"ART. 5.2.5.1.1. (vanaf 2017-02-23)"}],"actor":{"text":"Operator of a monolandfill for dredging spoil from surface waters of the public hydrographic network (VLAREM II section 5.2.5; installations of rubric 2.3.7, a) of the classification list).","evidenceIds":["e1","e5","e7"]},"action":{"text":"Ensure disposal charges cover at least all establishment and operation costs, financial security costs, and closure and aftercare costs.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Unless otherwise provided in the applicable regulations or in the environmental permit for the classified installation (art. 5.2.5.1.1, first paragraph).","evidenceIds":["e5"]},{"text":"The environmental permit may derogate from the environmental conditions of section 5.2.5, provided the provisions of Directive 1999/31/EC on the landfill of waste are complied with (art. 5.2.5.1.1, second paragraph).","evidenceIds":["e6"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 5.2.5.1.2 only in its version from 1 March 2009 and art. 5.2.5.1.1 in its version from 23 February 2017, with the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Scope: art. 5.2.5.1.2 is in section 5.2.5 (monolandfills for dredging spoil). The same three cost components for landfills in general are in art. 5.2.4.0.2 (section 5.2.4), which this record does not cover. Directive 1999/31/EC is not archived, so what a permit derogation must respect was not read; the text of rubric 2.3.7, a) was not read.","LR5 improvement 2026-12-25: scope narrowed to section 5.2.5 monolandfills for dredging spoil, and the reservation and permit derogation of art. 5.2.5.1.1 added as exceptions. Quotations re-checked against the archived Codex text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e8","e5","e6","e1"],"note":"Start of the archived version of VLAREM II art. 5.2.5.1.1, which holds the scope and the two exceptions the record states. The cost rule of art. 5.2.5.1.2 is printed in its version from 1 March 2009, so it applied earlier with an older wording of art. 5.2.5.1.1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae

- inputSha256: `fbca41231eb48692eb53ec6fba40b21b5b168ce9513aee83300ff27b8070e53c`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-3a3f6534a82398851bd1e4ce (context), flemish-accessibility-decree-2009/p-551ae266cc159814a4e1040d (cited), flemish-accessibility-decree-2009/p-3184c503b3c59c8b09e0be15 (cited), flemish-accessibility-decree-2009/p-44e2d38f245e10de83fc363a (context), flemish-accessibility-amendment-decree-2011-02-18/p-025a07be207aca5119898374 (context), flemish-accessibility-amendment-decree-2011-02-18/p-fff4ed9d8d426eae460b28d5 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-6613df5f6094ad8e6e3b44c9 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context), flemish-accessibility-decree-2009/p-d3addee55da6604a26ccab62 (context), flemish-accessibility-decree-2009/p-b702147b31d2a3dcc9d95d9f (cited), flemish-accessibility-decree-2009/p-aefc788aa1169633469b1af4 (context), flemish-accessibility-decree-2009/p-138719c2af8462ff183336c1 (context), flemish-accessibility-decree-2009/p-80f9a4d1c9a860251b31466c (cited), flemish-accessibility-decree-2009/p-431c2981957dfc02b77c7e86 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae","kind":"obligation","title":"Flemish accessibility regulation, art. 4 § 1 (version from 31 March 2011): for works on buildings intended for tourist accommodation with more than ten accommodations available after the works, whatever the number of tourists that can stay at the same time, the regulation applies to the common parts to be newly built, rebuilt, renovated or extended, including the access doors to each accommodation","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-551ae266cc159814a4e1040d","quote":"Artikel 4. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-3184c503b3c59c8b09e0be15","quote":"§ 1. Bij handelingen aan gebouwen die bestemd zijn voor toeristische verblijfsaccommodatie waarbij na de handelingen meer dan tien accommodaties beschikbaar zijn, ongeacht het aantal toeristen dat er gelijktijdig kan verblijven, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de toegangsdeuren tot elke accommodatie."},{"id":"e3","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-fff4ed9d8d426eae460b28d5","versionId":"1168320","versionStart":"2011-03-31","quote":"1° de woorden « toerisme of verblijfsaccommodatie » worden telkens vervangen door de woorden « toeristische verblijfsaccommodatie »;"},{"id":"e4","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-b702147b31d2a3dcc9d95d9f","quote":"Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 21/03/2011 17744"},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-80f9a4d1c9a860251b31466c","quote":"Van de toepassing van dit besluit zijn de aanvragen tot stedenbouwkundige vergunning vrijgesteld die worden ingediend voor 1 maart 2010."}],"actor":{"text":"Builders of works on buildings intended for tourist accommodation.","evidenceIds":["e2"]},"action":{"text":"Make the new, rebuilt, renovated or extended common parts, including the access doors to each accommodation, meet the regulation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"More than ten accommodations available after the works, whatever the number of tourists that can stay at the same time.","evidenceIds":["e2"]}],"quantities":[{"text":"More than ten accommodations after the works.","evidenceIds":["e2"]}],"limitations":["Passages p-551ae266… (art. 4 header) and p-3184c503… (§ 1). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","'Accommodatie' and 'toeristische verblijfsaccommodatie' are defined in art. 1, 1° and 21°. The tiers of art. 4 and art. 32 are separate records: § 1 lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae, § 2 lk-4488faed-6ddf-419f-8640-2fe9a905bd79, § 3 lk-a514d3fa-6242-49b9-b932-9462eef38539, art. 32 lk-9cf7ce52-8790-449f-9351-044013058f72.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","LR5 improvement 2026-12-25: split from the compound record lk-2f13166b-45b8-43ee-9d52-a518c56edefe; this record states the art. 4 § 1 scope rule for more than ten accommodations only. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2f13166b-45b8-43ee-9d52-a518c56edefe","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 4 § 1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e1","e3","e4","e5","e6"],"note":"Start of the archived version of Art. 4 of the accessibility regulation of 5 June 2009. Art. 4 of the decree of 18 February 2011 narrowed it to tourist accommodation; an earlier wording applied from 1 March 2010. That decree started on the tenth day after its publication of 21 March 2011 (Art. 33), and the Codex shows 31 March 2011. The date the permit was applied for matters: applications filed before 1 March 2010 are exempt (Art. 38). The archive has no rule for applications filed earlier but still open on 31 March 2011. The scope articles, which the record names only in its limitations, have some later versions (Art. 2 from 1 April 2017)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b

- inputSha256: `7642d4d7ca319223f42e3fa8968f71e8aac7b5c6286e8fd7bd05d6cf82567391`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2e50cef0a6e66de6549382e1 (context), flemish-vlarem-ii-1995/p-1a6cb9a1435e28069e6c1553 (cited), flemish-vlarem-ii-1995/p-126aea1bd03615119ea944ab (context), flemish-vlarem-ii-1995/p-ff90ccffbb3ed61b1ca7c94d (context), flemish-vlarem-ii-1995/p-8e03b3f10bf498a4c9662676 (cited), flemish-vlarem-ii-1995/p-ebe24379e89b2e39ee7ecaa0 (context), flemish-vlarem-ii-1995/p-a46850660d3fb5606a479aa3 (context), flemish-vlarem-ii-1995/p-a141c62ce520c22f5603ea60 (cited), flemish-vlarem-ii-1995/p-c4bb227662c871635a9bdb4b (context), flemish-vlarem-ii-1995/p-c608d367eeaccc16ad48542e (context), flemish-vlarem-ii-1995/p-a0b74376fdcf3c78108c966e (cited), flemish-vlarem-ii-1995/p-6eb424741a9f3027c662b231 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b","kind":"deadline","title":"VLAREM II art. 5.2.5.6.3 § 1 (monolandfill for dredging spoil, section 5.2.5, version from 1 March 2009): the aftercare period lasts at least 30 years from the date of the supervisory authority's report establishing final completion; the permit authority may extend it; the environmental permit may derogate from section 5.2.5 if Directive 1999/31/EC is complied with","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1a6cb9a1435e28069e6c1553","versionStart":"2009-03-01","quote":"§ 1. De periode van nazorg voor de monostortplaats bedraagt ten minste 30 jaar. De periode van nazorg vangt aan op datum van het proces-verbaal van de toezichthoudende overheid houdende vaststelling van de definitieve afwerking van de monostortplaats. De vergunningverlenende overheid kan de periode van nazorg verlengen op verzoek van de toezichthoudende overheid of van de Openbare Vlaamse Afvalstoffenmaatschappij en op basis van de evolutie van de grondwaterkwaliteit, het gedrag van de stortplaats, zettingen, de vorming van percolaat of stortgassen, of andere gebeurtenissen die een nadelige invloed op het milieu hebben."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8e03b3f10bf498a4c9662676","versionStart":"2017-02-23","quote":"De exploitant blijft, nadat de stortplaats definitief is gesloten, verantwoordelijk voor onderhoud, toezicht en controle in de nazorgfase zolang de vergunningverlenende overheid zulks nodig acht, rekening houdend met de tijd gedurende welke de stortplaats gevaar kan opleveren."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a141c62ce520c22f5603ea60","versionStart":"2017-02-23","quote":"In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van de door deze afdeling vastgestelde milieuvoorwaarden op voorwaarde dat wordt voldaan aan de bepalingen van de Europese richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a0b74376fdcf3c78108c966e","quote":"Afdeling 5.2.5. Monostortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a141c62ce520c22f5603ea60","versionStart":"2017-02-23","quote":"ART. 5.2.5.1.1. (vanaf 2017-02-23)"}],"actor":{"text":"Operator of a monolandfill for dredging spoil from surface waters of the public hydrographic network (VLAREM II section 5.2.5), who remains responsible for maintenance, supervision and control in the aftercare phase (art. 5.2.5.6.1 § 6).","evidenceIds":["e1","e2","e4"]},"action":{"text":"Carry out aftercare for at least the minimum period, which starts on the date of the supervisory authority's report establishing final completion of the monolandfill.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Permit authority may extend at the request of supervisory authority or OVAM based on the stated environmental and landfill factors.","evidenceIds":["e1"]}],"exceptions":[{"text":"The environmental permit may derogate from the environmental conditions of section 5.2.5, provided the provisions of Directive 1999/31/EC on the landfill of waste are complied with (art. 5.2.5.1.1, second paragraph).","evidenceIds":["e3"]}],"timing":[{"text":"At least 30 years.","evidenceIds":["e1"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 5.2.5.6.3 only in its version from 1 March 2009, art. 5.2.5.6.1 from 23 February 2017 and art. 5.2.5.1.1 from 23 February 2017, with the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Scope: art. 5.2.5.6.3 is in section 5.2.5 (monolandfills for dredging spoil); other monolandfills and landfills fall under section 5.2.4, whose aftercare rules are not covered here. Directive 1999/31/EC is not archived, so what a permit derogation must respect was not read.","LR5 improvement 2026-12-25: scope narrowed to section 5.2.5 monolandfills for dredging spoil, the operator named as actor (art. 5.2.5.6.1 § 6) and the permit derogation of art. 5.2.5.1.1 added as an exception. Quotations re-checked against the archived Codex text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e5","e3","e2","e1"],"note":"Start of the archived versions of VLAREM II arts. 5.2.5.1.1 (permit derogation) and 5.2.5.6.1 (operator's responsibility), on which the record relies. The 30-year period of art. 5.2.5.6.3 is printed in its version from 1 March 2009, so it applied earlier with older wordings of the other two articles."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-3b057a62-00fa-4777-a522-1529e3062cdf

- inputSha256: `f334e64047eba0ab35cdae7aa46cffc136e803bf27469d508a8f0c0a83358cb6`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-e9c3a053333f978c381ad1ee (cited), brussels-brudalex-2016/p-9479798557988f5e681afbaa (cited), brussels-brudalex-2016/p-96bfe3910bfccad5f3425b61 (context), brussels-brudalex-2016/p-b3e09bfb412663a20dd55ada (context), brussels-brudalex-2016/p-ffa04b194e33f2685d9064d1 (context), brussels-brudalex-2016/p-988c73ae428f0b4152ed934a (cited), brussels-brudalex-2016/p-88fa75306343117f24b960be (cited), brussels-brudalex-2016/p-4af54cb81c573440ef962d58 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b057a62-00fa-4777-a522-1529e3062cdf","kind":"prohibition","title":"Brudalex art. 4.8.7 § 1 (future law, inserted by art. 2 of the decree of 24 October 2024, in force from 13 August 2027; chapter 8, section 4, subsection 1): it is prohibited to mix a batch of recycled aggregates with waste or with materials of better quality in order to meet the conditions of points 1 to 5 of § 2; this applies within the chapter 8 scope of art. 4.8.1 § 1 (recycled aggregates applied durably, bound in another material with a binder or not mixing with the soil) and not to recycled aggregates applied under chapter 9 (art. 4.8.1 § 6)","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"Art. 4.8.7.TOEKOMSTIG_RECHT.\n[1 Kwaliteit\n§ 1. Het is verboden om een partij gerecycleerde granulaten te mengen met afvalstoffen of met materialen van een betere kwaliteit om aan de voorwaarden bepaald in punten 1 tot en met 5 van paragraaf 2 te voldoen."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-e9c3a053333f978c381ad1ee","quote":"Onderafdeling 1.TOEKOMSTIG_RECHT.\n[1 - Kwaliteits- en gebruikscriteria tot het bekomen van de einde-afvalfase van gerecycleerde granulaten]1"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:\n1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;\n2. zich niet vermengen met de bodem."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 6. De gerecycleerde granulaten toegepast volgens de bepalingen van hoofdstuk 9 van titel IV voldoen aan huidig hoofdstuk, met uitzondering van onderafdeling 1 van afdeling 4 en artikelen 4.8.16 en 4.8.17, en aan hoofdstuk 9."},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-88fa75306343117f24b960be","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Whoever produces or handles a batch of recycled aggregates within the chapter 8 scope of art. 4.8.1 § 1; the paragraph names no addressee.","evidenceIds":["e1","e4"]},"action":{"text":"Does not mix a batch of recycled aggregates with waste or with materials of better quality to meet the conditions of § 2, points 1 to 5.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: art. 4.8.7 is in chapter 8, section 4, subsection 1 ('Kwaliteits- en gebruikscriteria tot het bekomen van de einde-afvalfase van gerecycleerde granulaten'). Chapter 8 applies to the production and use of recycled aggregates applied durably that are processed into another material with a binder or do not mix with the soil (art. 4.8.1 § 1). Recycled aggregates applied under chapter 9 of title IV (use in or on the soil) meet chapter 8 except subsection 1 of section 4 and arts. 4.8.16 and 4.8.17, and chapter 9 (art. 4.8.1 § 6), so this article does not apply to them.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Future law (TOEKOMSTIG_RECHT), inserted by art. 2 of the decree of 24 October 2024, in force from 13 August 2027; the scope article 4.8.1 is in force from 1 August 2025.","evidenceIds":["e1","e2","e6"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-af2562de-94e3-4296-9389-7013a199709a (art. 4.8.7); this record holds the § 1 mixing prohibition. The § 2 quality conditions with the § 3 groundwater derogation are lk-3badba59-a773-4b64-94e0-c53dcd0a4c98. The chapter 8 scope (art. 4.8.1 § 1) and the chapter 9 exclusion (art. 4.8.1 § 6) are now stated. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; header note 'tekstbijwerking tot 13-02-2025'), Dutch text. Its list of amending acts names a later decree of 17 September 2026 (published 30 November 2026) that amends only arts. 3.8.7, 3.8.10, 3.8.11 and 3.8.12. Future law: applies from 13 August 2027, not before.","Art. 4.8.1 is in force from 1 August 2025 per its archived note; its §§ 1-3 are record lk-1f2d4473-79e6-4f20-8ea6-81ce00f6c51a. Art. 4.8.1 § 5 (record lk-ea1f6703-466f-4629-abd5-23a848b5a1a1) requires recycled aggregates in temporary worksite use to meet sections 4 and 5 of chapter 8. Recycled aggregates used in or on the soil follow art. 4.9.5 § 2 instead.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-af2562de-94e3-4296-9389-7013a199709a","evidenceIds":["e1"],"note":"Atomic successor: art. 4.8.7 § 1 (prohibition to mix a batch to meet the quality conditions)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-08-13","evidenceIds":["e1","e2"],"note":"Future rule: Justel shows 13 August 2027 as the start of Art. 4.8.7 of the Brussels waste decree of 1 December 2016 (Brudalex), under Art. 2 of the decree of 24 October 2024. Art. 4.8.1, quoted for the scope, already applies from 1 August 2025; the later date is taken. A later postponement was not checked, and the amending decree, with any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-3badba59-a773-4b64-94e0-c53dcd0a4c98

- inputSha256: `54f139517c38f79a2f338632639fc8b535a74251cea032a085445035dd9bb667`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-e9c3a053333f978c381ad1ee (cited), brussels-brudalex-2016/p-9479798557988f5e681afbaa (cited), brussels-brudalex-2016/p-96bfe3910bfccad5f3425b61 (context), brussels-brudalex-2016/p-b3e09bfb412663a20dd55ada (context), brussels-brudalex-2016/p-ffa04b194e33f2685d9064d1 (context), brussels-brudalex-2016/p-988c73ae428f0b4152ed934a (cited), brussels-brudalex-2016/p-88fa75306343117f24b960be (cited), brussels-brudalex-2016/p-4af54cb81c573440ef962d58 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3badba59-a773-4b64-94e0-c53dcd0a4c98","kind":"threshold","title":"Brudalex art. 4.8.7 §§ 2-3 (future law, inserted by art. 2 of the decree of 24 October 2024, in force from 13 August 2027; chapter 8, section 4, subsection 1): within the chapter 8 scope of art. 4.8.1 § 1 and not for recycled aggregates applied under chapter 9 (art. 4.8.1 § 6), each batch of recycled aggregates meets the leaching limits for heavy metals of annex 22 (no leaching test needed if the total concentration meets the annex limit) and the other annex 22 limits, specific PAH limits for asphalt granulate, recycled bituminous granulate and asphalt screening sand (which need not meet the mineral-oil total limit), the residential-zone intervention values of the soil ordinance for suspected or known contaminants not in annex 22, and at most 5.0 cm³/kg dry matter floating, 1.0% non-floating and 2.0% glass physical contaminants; aggregates used in direct contact with groundwater meet the soil ordinance's remediation standards instead of points 1 to 4","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"§ 2. Elke partij gerecycleerde granulaten voldoet aan de volgende cumulatieve voorwaarden:\n1. de concentraties van de zware metalen voldoen aan de uitloognormen zoals opgenomen in de tabel van bijlage 22. Echter, wanneer de totaalconcentratie de norm uit deze bijlage respecteert, is de uitloogproef niet vereist;\n2. de concentraties van de overige verontreinigingen zijn lager dan de normen van bijlage 22;\n3. de totaalconcentraties van de polycyclische aromatische koolwaterstoffen (PAK) voor de stromen asfaltgranulaat, gerecycleerde bitumineuze granulaten en zeefzand van asfalt wijken af van het hierboven vermeld punt 2. De specifieke normen voor de PAK's zijn van toepassing. Daarenboven dienen deze drie stromen niet te voldoen aan de norm betreffende de totaalconcentratie van minerale oliën zoals opgenomen in bijlage 22;\n4. de verontreinigingen waarvan de uitbater de aanwezigheid vermoedt of waarvan hij, op basis; vervangen door, van eerdere onderzoeken, zelfcontrole of inventarissen, kennis heeft, én die niet opgenomen zijn in de tabel van bijlage 22, dienen te voldoen aan de interventienormen voor woonzone van de ordonnantie bodem;\n5. bevat maximaal de volgende gehalten aan fysische verontreinigingen:\na. vlottende verontreinigingen: 5,0 cm3/kg droge stof;\nb. niet-vlottende verontreinigingen: 1,0 % (massa/massa);\nc. glas: 2,0 % (massa/massa)."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"§ 3. In afwijking op de voorwaarden van § 2 punten 1 tot en met 4, respecteren de gerecycleerde granulaten die gebruikt worden in direct contact met het grondwater de saneringsnormen van de ordonnantie bodem."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"§ 4. De minister kan de tabel van bijlage 22 aanpassen aan de technische en wetenschappelijke vooruitgang of aan wijzigingen in Europese of regionale regelgevingen via een ministerieel besluit.]1"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-e9c3a053333f978c381ad1ee","quote":"Onderafdeling 1.TOEKOMSTIG_RECHT.\n[1 - Kwaliteits- en gebruikscriteria tot het bekomen van de einde-afvalfase van gerecycleerde granulaten]1"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:\n1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;\n2. zich niet vermengen met de bodem."},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 6. De gerecycleerde granulaten toegepast volgens de bepalingen van hoofdstuk 9 van titel IV voldoen aan huidig hoofdstuk, met uitzondering van onderafdeling 1 van afdeling 4 en artikelen 4.8.16 en 4.8.17, en aan hoofdstuk 9."},{"id":"e8","sourceId":"brussels-brudalex-2016","passageId":"p-88fa75306343117f24b960be","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Producer (crusher operator) of a batch of recycled aggregates within the chapter 8 scope of art. 4.8.1 § 1.","evidenceIds":["e1","e6"]},"action":{"text":"Ensures that each batch meets the cumulative quality conditions of § 2 (or, in direct contact with groundwater, the remediation standards of § 3).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope: art. 4.8.7 is in chapter 8, section 4, subsection 1 ('Kwaliteits- en gebruikscriteria tot het bekomen van de einde-afvalfase van gerecycleerde granulaten'). Chapter 8 applies to the production and use of recycled aggregates applied durably that are processed into another material with a binder or do not mix with the soil (art. 4.8.1 § 1). Recycled aggregates applied under chapter 9 of title IV (use in or on the soil) meet chapter 8 except subsection 1 of section 4 and arts. 4.8.16 and 4.8.17, and chapter 9 (art. 4.8.1 § 6), so this article does not apply to them.","evidenceIds":["e5","e6","e7"]},{"text":"Heavy metals meet the leaching limits of annex 22 (no leaching test if the total concentration meets the annex limit); other contaminants are below annex 22 limits; PAH-specific limits for asphalt granulate, recycled bituminous granulate and asphalt screening sand, which need not meet the mineral-oil total limit; suspected or known contaminants not in annex 22 meet the residential-zone intervention values of the soil ordinance. The minister may adapt the annex 22 table by ministerial decree (§ 4).","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"Aggregates used in direct contact with groundwater meet the soil ordinance's remediation standards instead of § 2, points 1-4.","evidenceIds":["e2"]}],"timing":[{"text":"Future law (TOEKOMSTIG_RECHT), in force from 13 August 2027; the scope article 4.8.1 is in force from 1 August 2025.","evidenceIds":["e1","e4","e8"]}],"quantities":[{"text":"Physical contaminants at most: floating 5.0 cm³/kg dry matter; non-floating 1.0% (mass/mass); glass 2.0% (mass/mass).","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-af2562de-94e3-4296-9389-7013a199709a (art. 4.8.7); this record holds the § 2 quality conditions and the § 3 groundwater derogation. The § 1 mixing prohibition is lk-3b057a62-00fa-4777-a522-1529e3062cdf. The chapter 8 scope (art. 4.8.1 § 1) and the chapter 9 exclusion (art. 4.8.1 § 6) are now stated, and the art. 4.9.7 cross-reference is noted. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; header note 'tekstbijwerking tot 13-02-2025'), Dutch text. Its list of amending acts names a later decree of 17 September 2026 (published 30 November 2026) that amends only arts. 3.8.7, 3.8.10, 3.8.11 and 3.8.12. Future law: applies from 13 August 2027, not before. Annex 22 (limit values) was not read.","Art. 4.8.1 is in force from 1 August 2025 per its archived note; its §§ 1-3 are record lk-1f2d4473-79e6-4f20-8ea6-81ce00f6c51a. Art. 4.8.1 § 5 (record lk-ea1f6703-466f-4629-abd5-23a848b5a1a1) requires recycled aggregates in temporary worksite use to meet sections 4 and 5 of chapter 8. Recycled aggregates used in or on the soil follow art. 4.9.5 § 2 instead.","Art. 4.9.7 (in force from 1 August 2025, record lk-cd03147d-da9a-4044-b917-e2375c56dcfd) allows soil processed into another material to be used under the conditions of art. 4.8.7, by derogation from art. 4.9.4, although art. 4.8.7 itself enters into force on 13 August 2027; how that reference applies before 13 August 2027 is not resolved here.","Point 4 contains an editing artefact in the archived text ('op basis; vervangen door, van eerdere onderzoeken'); the reading here follows the evident sense.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-af2562de-94e3-4296-9389-7013a199709a","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 4.8.7 §§ 2-3 (quality conditions and groundwater derogation)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-08-13","evidenceIds":["e4"],"note":"Future rule: Justel shows 13 August 2027 as the start of Art. 4.8.7 of the Brussels waste decree of 1 December 2016 (Brudalex), under Art. 2 of the decree of 24 October 2024. Art. 4.8.1, quoted for the scope, already applies from 1 August 2025; the later date is taken. Art. 4.9.7 already refers to Art. 4.8.7 from 1 August 2025; what that means before 13 August 2027 is not settled here. A later postponement was not checked, and the amending decree, with any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-423d6b5b-467b-4378-9b87-5bdb2f73fc94

- inputSha256: `a9ca6f923784c69e71ca288f4583aab110c454ae4d1230a311261ca64939d8e1`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-bec8aba7c02d88314b89a6c2 (context), flemish-accessibility-decree-2009/p-810cfa1fc32597900b8093c2 (cited), flemish-accessibility-decree-2009/p-f561bdab6903847be5c6061d (context), flemish-accessibility-amendment-decree-2011-02-18/p-d67f15a0aea1c61bae839947 (context), flemish-accessibility-amendment-decree-2011-02-18/p-b3e457850a6ec730829ca7a9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-1f4c06dbd6b839fff5adcc24 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context), flemish-accessibility-decree-2009/p-d3addee55da6604a26ccab62 (context), flemish-accessibility-decree-2009/p-b702147b31d2a3dcc9d95d9f (cited), flemish-accessibility-decree-2009/p-aefc788aa1169633469b1af4 (context), flemish-accessibility-decree-2009/p-138719c2af8462ff183336c1 (context), flemish-accessibility-decree-2009/p-80f9a4d1c9a860251b31466c (cited), flemish-accessibility-decree-2009/p-431c2981957dfc02b77c7e86 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-423d6b5b-467b-4378-9b87-5bdb2f73fc94","kind":"threshold","title":"Flemish accessibility regulation, art. 28 (version from 31 March 2011): where a fixed fitting for receiving the public, or an equivalent construction, is installed, a free and level turning space is needed in front of it, and it needs a lowered part with its top at most 80 cm high and an opening underneath at least 70 cm high, 90 cm wide and 60 cm deep","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-810cfa1fc32597900b8093c2","quote":"Artikel 28. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-810cfa1fc32597900b8093c2","quote":"Als een vast inrichtingselement met het oog op het onthaal van het publiek of een daarmee gelijkgestelde constructie wordt aangebracht, moet vóór dat element voor een vrije en vlakke draairuimte worden gezorgd.\nAan alle elementen als vermeld in het eerste lid moet een verlaagd gedeelte aangebracht worden. De hoogte tot de bovenzijde van het verlaagde gedeelte bedraagt hoogstens 80 cm. Onder het verlaagde gedeelte moet een opening zijn van minstens 70 cm hoog, minstens 90 cm breed en minstens 60 cm diep."},{"id":"e3","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-b3e457850a6ec730829ca7a9","versionId":"1168338","versionStart":"2011-03-31","quote":"worden de woorden « een element » vervangen door de woorden « alle elementen »."},{"id":"e4","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-b702147b31d2a3dcc9d95d9f","quote":"Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 21/03/2011 17744"},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-80f9a4d1c9a860251b31466c","quote":"Van de toepassing van dit besluit zijn de aanvragen tot stedenbouwkundige vergunning vrijgesteld die worden ingediend voor 1 maart 2010."}],"actor":{"text":"Builders and interior fitters placing reception counters or equivalent constructions in works within the regulation's scope.","evidenceIds":["e2"]},"action":{"text":"Provide a free and level turning space in front of every fixed reception element and give it a lowered part with knee space.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A fixed fitting for receiving the public, or an equivalent construction, is installed.","evidenceIds":["e2"]}],"quantities":[{"text":"Top of lowered part at most 80 cm; opening underneath at least 70 cm high, 90 cm wide, 60 cm deep.","evidenceIds":["e2"]}],"limitations":["Package rq-2a113ed10253800b7b2af5af9a3e3205 (p-810cfa1f…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","'Een daarmee gelijkgestelde constructie' (an equivalent construction) is not defined; ticket machines or service hatches may or may not count. The fixed-seating rule of art. 29 is lk-9dcc3186-d579-43aa-b2e5-99e8648be050.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","LR5 improvement 2026-12-25: split from the compound record lk-65ee9c0f-be0c-494f-b3ff-5a2e35012c30; this record states the reception-element rule of art. 28 only. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-65ee9c0f-be0c-494f-b3ff-5a2e35012c30","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 28."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e1","e3","e4","e5","e6"],"note":"Start of the archived version of Art. 28 of the accessibility regulation of 5 June 2009. Art. 22 of the decree of 18 February 2011 made the lowered part a duty for all such fittings; an earlier wording applied from 1 March 2010. That decree started on the tenth day after its publication of 21 March 2011 (Art. 33), and the Codex shows 31 March 2011. The date the permit was applied for matters: applications filed before 1 March 2010 are exempt (Art. 38). The archive has no rule for applications filed earlier but still open on 31 March 2011. The scope articles, which the record names only in its limitations, have some later versions (Art. 2 from 1 April 2017)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-4488faed-6ddf-419f-8640-2fe9a905bd79

- inputSha256: `08e5d7c4a412f646c41729faef3d26f45e2bb867860b44e7a3812ff63b741fab`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-3a3f6534a82398851bd1e4ce (context), flemish-accessibility-decree-2009/p-551ae266cc159814a4e1040d (cited), flemish-accessibility-decree-2009/p-3184c503b3c59c8b09e0be15 (context), flemish-accessibility-decree-2009/p-44e2d38f245e10de83fc363a (cited), flemish-accessibility-decree-2009/p-e8e12dbf0bda2ff645617d8f (context), flemish-accessibility-amendment-decree-2011-02-18/p-025a07be207aca5119898374 (context), flemish-accessibility-amendment-decree-2011-02-18/p-fff4ed9d8d426eae460b28d5 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-6613df5f6094ad8e6e3b44c9 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context), flemish-accessibility-decree-2009/p-d3addee55da6604a26ccab62 (context), flemish-accessibility-decree-2009/p-b702147b31d2a3dcc9d95d9f (cited), flemish-accessibility-decree-2009/p-aefc788aa1169633469b1af4 (context), flemish-accessibility-decree-2009/p-138719c2af8462ff183336c1 (context), flemish-accessibility-decree-2009/p-80f9a4d1c9a860251b31466c (cited), flemish-accessibility-decree-2009/p-431c2981957dfc02b77c7e86 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4488faed-6ddf-419f-8640-2fe9a905bd79","kind":"obligation","title":"Flemish accessibility regulation, art. 4 § 2 (version from 31 March 2011): for works on buildings intended for tourist accommodation with at most ten accommodations available after the works, the regulation applies to the common publicly accessible consumption spaces of more than 150 m² to be newly built, rebuilt, renovated or extended (upper-floor parts counted), and to their sanitary facilities and the route to them; the upper-floor parts need not comply if spaces on another floor or outdoor infrastructure fulfil the same function and comply","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-551ae266cc159814a4e1040d","quote":"Artikel 4. ( 31/03/2011 - ... )"},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-44e2d38f245e10de83fc363a","quote":"§ 2. Bij handelingen aan gebouwen die bestemd zijn voor toeristische verblijfsaccommodatie waarbij na de handelingen maximaal tien accommodaties beschikbaar zijn, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke publiek toegankelijke verbruiksruimtes van meer dan 150 m2, de niet-gelijkvloerse delen van deze ruimtes meegerekend. Het bijhorend sanitair evenals de weg ernaar toe dienen in dit geval eveneens te voldoen aan dit besluit."},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-44e2d38f245e10de83fc363a","quote":"De niet-gelijkvloerse delen dienen niet te voldoen indien de ruimtes op een andere verdieping of buiteninfrastructuur eenzelfde functie vervullen en voldoen aan de bepalingen van dit besluit."},{"id":"e8","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-fff4ed9d8d426eae460b28d5","versionId":"1168320","versionStart":"2011-03-31","quote":"2° paragraaf 2 wordt vervangen door wat volgt :\n« § 2. Bij handelingen aan gebouwen die bestemd zijn voor toeristische verblijfsaccommodatie waarbij na de handelingen maximaal tien accommodaties beschikbaar zijn"},{"id":"e9","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"},{"id":"e10","sourceId":"flemish-accessibility-decree-2009","passageId":"p-b702147b31d2a3dcc9d95d9f","quote":"Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 21/03/2011 17744"},{"id":"e11","sourceId":"flemish-accessibility-decree-2009","passageId":"p-80f9a4d1c9a860251b31466c","quote":"Van de toepassing van dit besluit zijn de aanvragen tot stedenbouwkundige vergunning vrijgesteld die worden ingediend voor 1 maart 2010."}],"actor":{"text":"Builders of works on buildings intended for tourist accommodation.","evidenceIds":["e3"]},"action":{"text":"Make the new, rebuilt, renovated or extended common publicly accessible consumption spaces over 150 m², their sanitary facilities and the route to them meet the regulation.","evidenceIds":["e1","e3"]},"conditions":[{"text":"At most ten accommodations available after the works; consumption spaces of more than 150 m², upper-floor parts counted.","evidenceIds":["e3"]}],"exceptions":[{"text":"Upper-floor parts of consumption spaces need not comply if spaces on another floor or outdoors fulfil the same function and comply.","evidenceIds":["e7"]}],"quantities":[{"text":"At most ten accommodations; more than 150 m².","evidenceIds":["e3"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-44e2d38f…); context passage p-551ae266… (art. 4 header). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Linked derogation: art. 18, fourth subparagraph, lets the application include, under arts. 33 and 34 § 1, a deviation from the lift obligation for a building intended for tourist accommodation that after the works has two or fewer building layers and at most ten accommodations (p-2fc6d698…); that rule is stated in lk-e2677e02-7bf0-48e3-92d2-237e10295b5e. The tiers of art. 4 and art. 32 are separate records: § 1 lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae, § 2 lk-4488faed-6ddf-419f-8640-2fe9a905bd79, § 3 lk-a514d3fa-6242-49b9-b932-9462eef38539, art. 32 lk-9cf7ce52-8790-449f-9351-044013058f72.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","LR5 improvement 2026-12-25: split from the compound record lk-2f13166b-45b8-43ee-9d52-a518c56edefe; this record states the art. 4 § 2 scope rule for at most ten accommodations only. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2f13166b-45b8-43ee-9d52-a518c56edefe","evidenceIds":["e1","e3","e7"],"note":"Atomic successor: art. 4 § 2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e1","e8","e9","e10","e11"],"note":"Art. 4 of the decree of 18 February 2011 replaced Art. 4, § 2 of the accessibility regulation of 5 June 2009 with this wording, including the 150 m² limit and the exception for upper floors. An earlier wording applied from 1 March 2010. That decree started on the tenth day after its publication of 21 March 2011 (Art. 33), and the Codex shows 31 March 2011. The date the permit was applied for matters: applications filed before 1 March 2010 are exempt (Art. 38). The archive has no rule for applications filed earlier but still open on 31 March 2011. The scope articles, which the record names only in its limitations, have some later versions (Art. 2 from 1 April 2017)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-46125036-5810-48d5-8deb-1a20b7c81d0f

- inputSha256: `c6d699c3eaddb6e56569ff7b52d06fe257e578f7a07f465c4c858cac39c59dd0`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-d7c4c50f28a807d814224a87 (context), flemish-accessibility-decree-2009/p-40e10803913d8acf2bec4341 (cited), flemish-accessibility-decree-2009/p-c654d07146d207e486a0db04 (context), flemish-accessibility-amendment-decree-2011-02-18/p-052acea734afd33e35bb0d59 (context), flemish-accessibility-amendment-decree-2011-02-18/p-c842de92274e05ad3a6d6b1d (cited), flemish-accessibility-amendment-decree-2011-02-18/p-de98cd00bb1baa7092e650e5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-46125036-5810-48d5-8deb-1a20b7c81d0f","kind":"definition","title":"Flemish accessibility regulation, art. 1, 10° (version from 1 January 2024): 'rebuilding' (herbouwen) means demolishing a construction completely, or demolishing more than forty percent of its outer walls, and building a new construction within the existing building volume of the wholly or partly demolished construction","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-40e10803913d8acf2bec4341","quote":"Artikel 1. ( 01/01/2024 - ... )"},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-40e10803913d8acf2bec4341","quote":"10° herbouwen : een constructie volledig afbreken, of meer dan veertig procent van de buitenmuren van een constructie afbreken, en binnen het bestaande bouwvolume van de geheel of gedeeltelijk afgebroken constructie een nieuwe constructie bouwen;"},{"id":"e6","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-c842de92274e05ad3a6d6b1d","versionId":"1168317","versionStart":"2011-03-31","quote":"10° herbouwen : een constructie volledig afbreken, of meer dan veertig procent van de buitenmuren van een constructie afbreken, en binnen het bestaande bouwvolume van de geheel of gedeeltelijk afgebroken constructie een nieuwe constructie bouwen;"}],"actor":{"text":"Anyone applying the accessibility regulation (designers, permit authorities, builders).","evidenceIds":["e1"]},"action":{"text":"Classify works as rebuilding when they meet art. 1, 10°.","evidenceIds":["e1","e5"]},"quantities":[{"text":"Rebuilding: complete demolition or demolition of more than 40% of the outer walls, with a new construction within the existing volume.","evidenceIds":["e5"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-c654d071…); context passage p-40e10803… (art. 1 header and 1° to 11°). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Art. 1 was amended by the decrees of 18 February 2011 and 12 May 2023 (Codex relations); its version from 1 January 2024 is quoted. Other art. 1 definitions are separate records: 'publicly accessible' and 'technical room' (15°, 20°) lk-4e5dfa1d-4c29-4abf-b4c6-3c3d384695c7, 'total publicly accessible area' (22°) lk-f03e23be-e943-42f5-9b06-5845831dcaaf, 'rebuilding' (10°) lk-46125036-5810-48d5-8deb-1a20b7c81d0f, 'renovating' (25°) lk-7c7bdbeb-10ac-41cd-80de-25aa0446e109, 'free and level turning space' (27°) lk-c3e90adb-0162-4c09-b9f2-2f4b88af90bc, 'multi-family dwellings' (13°) lk-8c2908b5-cf76-44a0-81fc-b87386cf5494.","Flie could use this definition when it holds the accessibility checklist for a Flemish job whose permit imposes the regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","LR5 improvement 2026-12-25: split from the compound record lk-1503c4ad-a35c-4e42-a1d5-88ba1ab8cdbe; this record states the definition of 'rebuilding' (10°) only. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1503c4ad-a35c-4e42-a1d5-88ba1ab8cdbe","evidenceIds":["e1","e5"],"note":"Atomic successor: art. 1, 10°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e1","e6"],"note":"Start of the archived version of Art. 1 of the accessibility regulation of 5 June 2009, amended by the decree of 12 May 2023 (published 10 October 2023). Later than strictly necessary: Art. 1 of the decree of 18 February 2011 already gave 10° the same words from 31 March 2011. The later version dropped the regulation's own definition of 'constructie' (3°). The decree of 2023 is not archived, so its rule for permit applications filed before 1 January 2024 was not seen; for those the 2011 wording is the same."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-4e5dfa1d-4c29-4abf-b4c6-3c3d384695c7

- inputSha256: `340e6c3ef25ee142047d005f0710d8310e9f51ff4d1290a0e7571661a6526ec9`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-d7c4c50f28a807d814224a87 (context), flemish-accessibility-decree-2009/p-40e10803913d8acf2bec4341 (cited), flemish-accessibility-decree-2009/p-c654d07146d207e486a0db04 (cited), flemish-accessibility-decree-2009/p-da6db485e37da0a5fae38768 (context), flemish-accessibility-amendment-decree-2011-02-18/p-052acea734afd33e35bb0d59 (context), flemish-accessibility-amendment-decree-2011-02-18/p-c842de92274e05ad3a6d6b1d (cited), flemish-accessibility-amendment-decree-2011-02-18/p-de98cd00bb1baa7092e650e5 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-9649990fafb8ffdb2657658a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4e5dfa1d-4c29-4abf-b4c6-3c3d384695c7","kind":"definition","title":"Flemish accessibility regulation, art. 1, 15° and 20° (version from 1 January 2024): 'publicly accessible' means a space open to the public or intended for common use, even if access is limited to certain categories of persons, excluding spaces accessible only to employees, technical rooms (rooms for the equipment needed for a construction to function, including in any case a meter room, a lift machine room or a boiler room) and storage rooms not used as archives, and the accesses and door openings, corridors, landings and level differences leading only to those spaces","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-40e10803913d8acf2bec4341","quote":"Artikel 1. ( 01/01/2024 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-c654d07146d207e486a0db04","quote":"15° publiek toegankelijk : een ruimte die openstaat voor het publiek of bedoeld is voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de ruimtes die alleen toegankelijk zijn voor werknemers, alsook van de technische ruimtes en opslagruimtes die niet dienen als archiefruimte, en van de toegangen en deuropeningen, gangen en overlopen en niveauverschillen die uitsluitend naar die ruimtes leiden;"},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-c654d07146d207e486a0db04","quote":"20° technische ruimte : ruimte voor het plaatsen van de apparatuur die noodzakelijk is voor het functioneren van een constructie, waaronder in elk geval een meterruimte, een liftmachineruimte of een stookruimte;"},{"id":"e4","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-c842de92274e05ad3a6d6b1d","versionId":"1168317","versionStart":"2011-03-31","quote":"15° publiek toegankelijk : een ruimte die openstaat voor het publiek of bedoeld is voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de ruimtes die alleen toegankelijk zijn voor werknemers, alsook van de technische ruimtes en opslagruimtes die niet dienen als archiefruimte, en van de toegangen en deuropeningen, gangen en overlopen en niveauverschillen die uitsluitend naar die ruimtes leiden;"},{"id":"e5","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-de98cd00bb1baa7092e650e5","versionId":"1168317","versionStart":"2011-03-31","quote":"20° technische ruimte : ruimte voor het plaatsen van de apparatuur die noodzakelijk is voor het functioneren van een constructie, waaronder in elk geval een meterruimte, een liftmachineruimte of een stookruimte;"}],"actor":{"text":"Anyone applying the accessibility regulation (designers, permit authorities, builders).","evidenceIds":["e1"]},"action":{"text":"Treat a space as publicly accessible under the regulation if it is open to the public or intended for common use, even with access limited to certain categories of persons.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Excluded: spaces only for employees, technical rooms (at least meter rooms, lift machine rooms and boiler rooms) and storage rooms not used as archives, and the accesses, door openings, corridors, landings and level differences leading only to them.","evidenceIds":["e2","e3"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-c654d071…); context passage p-40e10803… (art. 1 header and 1° to 11°). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Art. 1 was amended by the decrees of 18 February 2011 and 12 May 2023 (Codex relations); its version from 1 January 2024 is quoted. Other art. 1 definitions are separate records: 'publicly accessible' and 'technical room' (15°, 20°) lk-4e5dfa1d-4c29-4abf-b4c6-3c3d384695c7, 'total publicly accessible area' (22°) lk-f03e23be-e943-42f5-9b06-5845831dcaaf, 'rebuilding' (10°) lk-46125036-5810-48d5-8deb-1a20b7c81d0f, 'renovating' (25°) lk-7c7bdbeb-10ac-41cd-80de-25aa0446e109, 'free and level turning space' (27°) lk-c3e90adb-0162-4c09-b9f2-2f4b88af90bc, 'multi-family dwellings' (13°) lk-8c2908b5-cf76-44a0-81fc-b87386cf5494.","Flie could use this definition when it holds the accessibility checklist for a Flemish job whose permit imposes the regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","LR5 improvement 2026-12-25: split from the compound record lk-1503c4ad-a35c-4e42-a1d5-88ba1ab8cdbe; this record states the definition of 'publicly accessible' (15°) with the 'technical room' definition (20°) that its exclusion uses. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1503c4ad-a35c-4e42-a1d5-88ba1ab8cdbe","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: art. 1, 15° and 20°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e1","e4","e5"],"note":"Start of the archived version of Art. 1 of the accessibility regulation of 5 June 2009, amended by the decree of 12 May 2023 (published 10 October 2023). Later than strictly necessary: Art. 1 of the decree of 18 February 2011 already gave 15° and 20° the same words from 31 March 2011. The later version dropped the regulation's own definition of 'constructie' (3°). The decree of 2023 is not archived, so its rule for permit applications filed before 1 January 2024 was not seen; for those the 2011 wording is the same."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-63333a69-0608-496f-94d4-5ae0e00934e0

- inputSha256: `c1220b9de5f7028673088583009456995ab401175fd1bc52188a417c317c88c7`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-b6a1be1822388dd69201c618 (context), brussels-brudalex-2016/p-bcf65fbedcc451d840b1e4ab (cited), brussels-brudalex-2016/p-da344e4a8db687faaa2292fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-63333a69-0608-496f-94d4-5ae0e00934e0","kind":"exception","title":"Brudalex art. 3.6.2 § 4 as amended (future law, paragraph added by art. 1.16 of the decree of 24 October 2024, in force from 13 August 2027): without prejudice to the minister's list of waste streams exempted from the authorisation, the rubric 178 authorisation of art. 3.6.2 § 1 for the use of recoverable materials is not needed for (1) a recycled aggregate or a soil that meets the provisions of chapter 8 of title IV and (2) a soil or recycled aggregate that meets the provisions of chapter 9 of title IV","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-bcf65fbedcc451d840b1e4ab","quote":"Art. 3_6.2.TOEKOMSTIG_RECHT.\nGebruik van valoriseerbare materialen\n§ 1. Het gebruik van valoriseerbare materialen is onderworpen aan een toelating voor de rubriek 178, volgens het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de lijst van de inrichtingen van klasse IB, 1C, 1D, II en III in uitvoering van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-bcf65fbedcc451d840b1e4ab","quote":"§ 4. De minister kan een lijst opstellen met de stromen afvalstoffen waarvoor de toelating volgens artikel 3.6.2. § 1 niet noodzakelijk is en het Instituut publiceert deze op haar website\n[1 Onverminderd het vorige lid, is de toelating zoals bepaald in paragraaf 1 niet nodig voor de volgende stromen:\n1. een gerecycleerd granulaat of een grond die voldoet aan de bepalingen van hoofdstuk 8 van titel IV;\n2. een grond die of een gerecycleerd granulaat dat voldoet aan de bepalingen van hoofdstuk 9 van titel IV]1."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-bcf65fbedcc451d840b1e4ab","quote":"(1)<BESL 2024-10-24/16, art. 1.16, 006; Inwerkingtreding : 13-08-2027>"}],"actor":{"text":"Users of recycled aggregates or soil in the Brussels-Capital Region who would otherwise need the rubric 178 authorisation for the use of recoverable materials ('valoriseerbare materialen').","evidenceIds":["e1","e2"]},"action":{"text":"May use a recycled aggregate or soil that meets chapter 8, or a soil or recycled aggregate that meets chapter 9, of title IV without the rubric 178 authorisation of art. 3.6.2 § 1.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The stream meets the provisions of chapter 8 of title IV (point 1: 'een gerecycleerd granulaat of een grond') or of chapter 9 of title IV (point 2: 'een grond die of een gerecycleerd granulaat dat').","evidenceIds":["e2"]}],"timing":[{"text":"Marked TOEKOMSTIG_RECHT (future law); the new paragraph of § 4 was added by art. 1.16 of the decree of 24 October 2024, in force from 13 August 2027.","evidenceIds":["e1","e3"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-13053c65-d842-4bc4-9978-221868590f3e (arts. 3.6.3 and 3.6.2 § 4 as amended); this record holds the paragraph added to art. 3.6.2 § 4 by art. 1.16 of the decree of 24 October 2024 (no rubric 178 authorisation for streams meeting chapter 8 or 9). End-of-waste status under art. 3.6.3 is lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2. Unlike art. 3.6.3 § 1, 1, this paragraph contains no exclusion for recycled aggregates in temporary use on a worksite. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; header note 'tekstbijwerking tot 13-02-2025'), Dutch text. Its list of amending acts names a later decree of 17 September 2026 (published 30 November 2026) that amends only arts. 3.8.7, 3.8.10, 3.8.11 and 3.8.12. Future law: the amended art. 3.6.2 applies from 13 August 2027. Until then the current art. 3.6.2 (same passage p-bcf65fbedcc451d840b1e4ab) applies: § 1 subjects the use of recoverable materials to a rubric 178 authorisation and § 4 lets the minister list the waste streams for which that authorisation is not necessary; it has no paragraph on chapter 8 or 9 streams.","Rubric 178 of the classification list of 4 March 1999 was not read. Point 1 names 'a recycled aggregate or a soil' meeting chapter 8, although chapter 8 (art. 4.8.1 § 1) applies to the production and use of recycled aggregates; whether a soil can meet chapter 8 is not resolved here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-13053c65-d842-4bc4-9978-221868590f3e","evidenceIds":["e2"],"note":"Atomic successor: paragraph added to art. 3.6.2 § 4 (exemption from the rubric 178 authorisation)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-08-13","evidenceIds":["e1","e3"],"note":"Future rule: Justel shows 13 August 2027 as the start of the paragraph added to Art. 3.6.2, § 4 of the Brussels waste decree of 1 December 2016 (Brudalex), under Art. 1.16 of the decree of 24 October 2024. Until then the present Art. 3.6.2 applies, without this exemption. A later postponement was not checked, and the amending decree, with any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7c7bdbeb-10ac-41cd-80de-25aa0446e109

- inputSha256: `cf4adbcf3c5226c58f98d349bb8670eabf8f9566540972e6243ec4595f5b016c`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-d7c4c50f28a807d814224a87 (context), flemish-accessibility-decree-2009/p-40e10803913d8acf2bec4341 (cited), flemish-accessibility-decree-2009/p-c654d07146d207e486a0db04 (cited), flemish-accessibility-decree-2009/p-da6db485e37da0a5fae38768 (context), flemish-accessibility-amendment-decree-2011-02-18/p-c842de92274e05ad3a6d6b1d (context), flemish-accessibility-amendment-decree-2011-02-18/p-de98cd00bb1baa7092e650e5 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-9649990fafb8ffdb2657658a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7c7bdbeb-10ac-41cd-80de-25aa0446e109","kind":"definition","title":"Flemish accessibility regulation, art. 1, 25° (version from 1 January 2024): 'renovating' (verbouwen) means carrying out adaptation works within the existing building volume of a construction whose outer walls are kept for at least sixty percent","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-40e10803913d8acf2bec4341","quote":"Artikel 1. ( 01/01/2024 - ... )"},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-c654d07146d207e486a0db04","quote":"25° verbouwen : aanpassingswerken doorvoeren binnen het bestaande bouwvolume van een constructie waarvan de buitenmuren voor ten minste zestig procent behouden worden;"},{"id":"e7","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-de98cd00bb1baa7092e650e5","versionId":"1168317","versionStart":"2011-03-31","quote":"25° verbouwen : aanpassingswerken doorvoeren binnen het bestaande bouwvolume van een constructie waarvan de buitenmuren voor ten minste zestig procent behouden worden;"}],"actor":{"text":"Anyone applying the accessibility regulation (designers, permit authorities, builders).","evidenceIds":["e1"]},"action":{"text":"Classify works as renovating when they meet art. 1, 25°.","evidenceIds":["e1","e6"]},"quantities":[{"text":"Renovating: adaptation works within the existing volume, at least 60% of the outer walls kept.","evidenceIds":["e6"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-c654d071…); context passage p-40e10803… (art. 1 header and 1° to 11°). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Art. 1 was amended by the decrees of 18 February 2011 and 12 May 2023 (Codex relations); its version from 1 January 2024 is quoted. Other art. 1 definitions are separate records: 'publicly accessible' and 'technical room' (15°, 20°) lk-4e5dfa1d-4c29-4abf-b4c6-3c3d384695c7, 'total publicly accessible area' (22°) lk-f03e23be-e943-42f5-9b06-5845831dcaaf, 'rebuilding' (10°) lk-46125036-5810-48d5-8deb-1a20b7c81d0f, 'renovating' (25°) lk-7c7bdbeb-10ac-41cd-80de-25aa0446e109, 'free and level turning space' (27°) lk-c3e90adb-0162-4c09-b9f2-2f4b88af90bc, 'multi-family dwellings' (13°) lk-8c2908b5-cf76-44a0-81fc-b87386cf5494.","Flie could use this definition when it holds the accessibility checklist for a Flemish job whose permit imposes the regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","LR5 improvement 2026-12-25: split from the compound record lk-1503c4ad-a35c-4e42-a1d5-88ba1ab8cdbe; this record states the definition of 'renovating' (25°) only. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1503c4ad-a35c-4e42-a1d5-88ba1ab8cdbe","evidenceIds":["e1","e6"],"note":"Atomic successor: art. 1, 25°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e1","e7"],"note":"Start of the archived version of Art. 1 of the accessibility regulation of 5 June 2009, amended by the decree of 12 May 2023 (published 10 October 2023). Later than strictly necessary: Art. 1 of the decree of 18 February 2011 already gave 25° the same words from 31 March 2011. The later version dropped the regulation's own definition of 'constructie' (3°). The decree of 2023 is not archived, so its rule for permit applications filed before 1 January 2024 was not seen; for those the 2011 wording is the same."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-8c2908b5-cf76-44a0-81fc-b87386cf5494

- inputSha256: `a3236c1fee52912c32655a1a87c71896d523d3f70d9a6ff5ed448e63b14ebc43`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-d7c4c50f28a807d814224a87 (context), flemish-accessibility-decree-2009/p-40e10803913d8acf2bec4341 (cited), flemish-accessibility-decree-2009/p-c654d07146d207e486a0db04 (cited), flemish-accessibility-decree-2009/p-da6db485e37da0a5fae38768 (context), flemish-accessibility-amendment-decree-2011-02-18/p-052acea734afd33e35bb0d59 (context), flemish-accessibility-amendment-decree-2011-02-18/p-c842de92274e05ad3a6d6b1d (cited), flemish-accessibility-amendment-decree-2011-02-18/p-de98cd00bb1baa7092e650e5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c2908b5-cf76-44a0-81fc-b87386cf5494","kind":"definition","title":"Flemish accessibility regulation, art. 1, 13° (version from 1 January 2024): 'multi-family dwellings' (meergezinswoningen) are constructions or parts of constructions with more than two dwelling units","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-40e10803913d8acf2bec4341","quote":"Artikel 1. ( 01/01/2024 - ... )"},{"id":"e8","sourceId":"flemish-accessibility-decree-2009","passageId":"p-c654d07146d207e486a0db04","quote":"13° meergezinswoningen : constructies of delen van constructies met meer dan twee wooneenheden;"},{"id":"e9","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-c842de92274e05ad3a6d6b1d","versionId":"1168317","versionStart":"2011-03-31","quote":"13° meergezinswoningen : constructies of delen van constructies met meer dan twee wooneenheden;"}],"actor":{"text":"Anyone applying the accessibility regulation (designers, permit authorities, builders).","evidenceIds":["e1"]},"action":{"text":"Classify a construction as a multi-family dwelling when it meets art. 1, 13°.","evidenceIds":["e1","e8"]},"quantities":[{"text":"Multi-family dwelling: more than two dwelling units.","evidenceIds":["e8"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-c654d071…); context passage p-40e10803… (art. 1 header and 1° to 11°). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Art. 1 was amended by the decrees of 18 February 2011 and 12 May 2023 (Codex relations); its version from 1 January 2024 is quoted. Other art. 1 definitions are separate records: 'publicly accessible' and 'technical room' (15°, 20°) lk-4e5dfa1d-4c29-4abf-b4c6-3c3d384695c7, 'total publicly accessible area' (22°) lk-f03e23be-e943-42f5-9b06-5845831dcaaf, 'rebuilding' (10°) lk-46125036-5810-48d5-8deb-1a20b7c81d0f, 'renovating' (25°) lk-7c7bdbeb-10ac-41cd-80de-25aa0446e109, 'free and level turning space' (27°) lk-c3e90adb-0162-4c09-b9f2-2f4b88af90bc, 'multi-family dwellings' (13°) lk-8c2908b5-cf76-44a0-81fc-b87386cf5494.","Flie could use this definition when it holds the accessibility checklist for a Flemish job whose permit imposes the regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","LR5 improvement 2026-12-25: split from the compound record lk-1503c4ad-a35c-4e42-a1d5-88ba1ab8cdbe; this record states the definition of 'multi-family dwellings' (13°) only. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1503c4ad-a35c-4e42-a1d5-88ba1ab8cdbe","evidenceIds":["e1","e8"],"note":"Atomic successor: art. 1, 13°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e1","e9"],"note":"Start of the archived version of Art. 1 of the accessibility regulation of 5 June 2009, amended by the decree of 12 May 2023 (published 10 October 2023). Later than strictly necessary: Art. 1 of the decree of 18 February 2011 already gave 13° the same words from 31 March 2011. The later version dropped the regulation's own definition of 'constructie' (3°). The decree of 2023 is not archived, so its rule for permit applications filed before 1 January 2024 was not seen; for those the 2011 wording is the same."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9cf7ce52-8790-449f-9351-044013058f72

- inputSha256: `bb64b968cefde11f58854042d21242c9a938f92118d179a77b333817d4247038`
- dependencyDigests: `{"lk-a514d3fa-6242-49b9-b932-9462eef38539": "b60b045726363afcdc7d722f2ec28ca20837ff28df0ca2d0fe1b5089730e10b2"}`
- passages: flemish-accessibility-decree-2009/p-bfb4534860a7539f4c902a30 (context), flemish-accessibility-decree-2009/p-07fe64a6637a6adf5c32b65a (cited), flemish-accessibility-decree-2009/p-ed61e8530f5bd640a702a7b3 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context), flemish-accessibility-decree-2009/p-d3addee55da6604a26ccab62 (context), flemish-accessibility-decree-2009/p-b702147b31d2a3dcc9d95d9f (cited), flemish-accessibility-decree-2009/p-aefc788aa1169633469b1af4 (context), flemish-accessibility-decree-2009/p-138719c2af8462ff183336c1 (context), flemish-accessibility-decree-2009/p-80f9a4d1c9a860251b31466c (cited), flemish-accessibility-decree-2009/p-431c2981957dfc02b77c7e86 (context), flemish-accessibility-amendment-decree-2011-02-18/p-932e41df9e6488cd285feb01 (context), flemish-accessibility-amendment-decree-2011-02-18/p-dd455e29691dbea919391283 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-5ec41f6331671e215053075f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9cf7ce52-8790-449f-9351-044013058f72","kind":"obligation","title":"Flemish accessibility regulation, art. 32 (version from 31 March 2011): the toilet, washbasin and shower room available to the user of an adapted accommodation as mentioned in art. 4 must meet chapter III; if the adapted accommodation is a holiday home, an adapted parking space under art. 27 must be provided right next to its entrance","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-07fe64a6637a6adf5c32b65a","quote":"Het toilet, de wastafel en de doucheruimte die ter beschikking staan van de gebruiker van een aangepaste accommodatie, als vermeld in artikel 4, moeten aan de bepalingen van dit hoofdstuk voldoen.\nAls de aangepaste accommodatie een vakantiewoning betreft, moet vlak bij de ingang van de vakantiewoning in een aangepaste parkeerplaats worden voorzien, overeenkomstig artikel 27."},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-07fe64a6637a6adf5c32b65a","quote":"Artikel 32. ( 31/03/2011 - ... )"},{"id":"e8","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"},{"id":"e9","sourceId":"flemish-accessibility-decree-2009","passageId":"p-b702147b31d2a3dcc9d95d9f","quote":"Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 21/03/2011 17744"},{"id":"e10","sourceId":"flemish-accessibility-decree-2009","passageId":"p-80f9a4d1c9a860251b31466c","quote":"Van de toepassing van dit besluit zijn de aanvragen tot stedenbouwkundige vergunning vrijgesteld die worden ingediend voor 1 maart 2010."},{"id":"e11","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-dd455e29691dbea919391283","versionId":"1168343","versionStart":"2011-03-31","quote":"Artikel 32 van hetzelfde besluit wordt vervangen door wat volgt :"}],"actor":{"text":"Builders of adapted accommodations in tourist accommodation within scope.","evidenceIds":["e6"]},"action":{"text":"Make the toilet, washbasin and shower room of an adapted accommodation meet chapter III, and provide an adapted parking space (art. 27) next to the entrance of an adapted holiday home.","evidenceIds":["e6"]},"conditions":[{"text":"An adapted accommodation as mentioned in art. 4; the parking space applies only where the adapted accommodation is a holiday home.","evidenceIds":["e6"]}],"limitations":["Package rq-2a37569f944fddc9bee0bd87e459b267 (p-07fe64a6…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Which accommodations must be adapted follows from art. 4 § 3, stated in lk-a514d3fa-6242-49b9-b932-9462eef38539. Art. 31/1 (when a shower room counts as adapted, p-bfb45348…) was read and is not claimed here. The tiers of art. 4 and art. 32 are separate records: § 1 lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae, § 2 lk-4488faed-6ddf-419f-8640-2fe9a905bd79, § 3 lk-a514d3fa-6242-49b9-b932-9462eef38539, art. 32 lk-9cf7ce52-8790-449f-9351-044013058f72.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","LR5 improvement 2026-12-25: split from the compound record lk-2f13166b-45b8-43ee-9d52-a518c56edefe; this record states the art. 32 rule for adapted accommodations only. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2f13166b-45b8-43ee-9d52-a518c56edefe","evidenceIds":["e6"],"note":"Atomic successor: art. 32."},{"type":"DEPENDS_ON","target":"lk-a514d3fa-6242-49b9-b932-9462eef38539","evidenceIds":["e6"],"note":"Art. 32 applies to 'een aangepaste accommodatie, als vermeld in artikel 4'."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e7","e8","e9","e10","e11"],"note":"Art. 27 of the decree of 18 February 2011 replaced Art. 32 of the accessibility regulation of 5 June 2009 with this wording. Art. 4 and Art. 27, to which it refers, have a version from the same day. An earlier wording applied from 1 March 2010. That decree started on the tenth day after its publication of 21 March 2011 (Art. 33), and the Codex shows 31 March 2011. The date the permit was applied for matters: applications filed before 1 March 2010 are exempt (Art. 38). The archive has no rule for applications filed earlier but still open on 31 March 2011. The scope articles, which the record names only in its limitations, have some later versions (Art. 2 from 1 April 2017)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9dcc3186-d579-43aa-b2e5-99e8648be050

- inputSha256: `f1d810c58091f0050957e780abd3d3ef8f39eba43ab588ac8d0bda772640508e`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-810cfa1fc32597900b8093c2 (context), flemish-accessibility-decree-2009/p-f561bdab6903847be5c6061d (cited), flemish-accessibility-decree-2009/p-f06e1162a7e6fdb8df7d8e04 (context), flemish-accessibility-amendment-decree-2011-02-18/p-b3e457850a6ec730829ca7a9 (context), flemish-accessibility-amendment-decree-2011-02-18/p-1f4c06dbd6b839fff5adcc24 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-99e80ad55e8e5882f8b41f70 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context), flemish-accessibility-decree-2009/p-d3addee55da6604a26ccab62 (context), flemish-accessibility-decree-2009/p-b702147b31d2a3dcc9d95d9f (cited), flemish-accessibility-decree-2009/p-aefc788aa1169633469b1af4 (context), flemish-accessibility-decree-2009/p-138719c2af8462ff183336c1 (context), flemish-accessibility-decree-2009/p-80f9a4d1c9a860251b31466c (cited), flemish-accessibility-decree-2009/p-431c2981957dfc02b77c7e86 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9dcc3186-d579-43aa-b2e5-99e8648be050","kind":"threshold","title":"Flemish accessibility regulation, art. 29 (version from 31 March 2011): in works on indoor or outdoor spaces with fixed seating for spectators or listeners, at least two free spaces of at least 90 cm wide and 140 cm deep on a floor without level differences or slopes are reserved for persons with a disability in each room with fewer than fifty seats where a performance is offered, with at least one more from fifty seats and for each further group of fifty, and a free and level turning space on and next to the access path; if fewer seats are built or altered than the spaces to be reserved, the duty is limited to those seats","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-f561bdab6903847be5c6061d","quote":"Artikel 29. ( 31/03/2011 - ... )"},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-f561bdab6903847be5c6061d","quote":"Bij handelingen aan binnen- of buitenruimtes met vaste inrichtingselementen die dienst doen als zitplaatsen voor toeschouwers of toehoorders, moeten minstens twee vrije ruimtes gereserveerd worden voor personen met een handicap in elke ruimte met minder dan vijftig zitplaatsen waar een voorstelling wordt aangeboden. Elk van die vrije ruimtes moet minstens 90 cm breed en minstens 140 cm diep zijn en moet zich bevinden op een vloer zonder niveauverschillen of hellingen. Op het toegangspad naar die vrije ruimtes en eraan grenzend moet in een vrije en vlakke draairuimte voorzien worden.\nVanaf vijftig zitplaatsen en voor elke extra groep van vijftig zitplaatsen moet bijkomend voor minstens één extra vrije ruimte als vermeld in het eerste lid, gezorgd worden.\nAls het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden zitplaatsen minder bedraagt dan de te reserveren vrije ruimtes voor personen met een handicap als vermeld in het eerste en tweede lid, beperkt die verplichting zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden zitplaatsen."},{"id":"e5","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-1f4c06dbd6b839fff5adcc24","versionId":"1168339","versionStart":"2011-03-31","quote":"Artikel 29 van hetzelfde besluit wordt vervangen door wat volgt :"},{"id":"e6","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-b702147b31d2a3dcc9d95d9f","quote":"Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 21/03/2011 17744"},{"id":"e8","sourceId":"flemish-accessibility-decree-2009","passageId":"p-80f9a4d1c9a860251b31466c","quote":"Van de toepassing van dit besluit zijn de aanvragen tot stedenbouwkundige vergunning vrijgesteld die worden ingediend voor 1 maart 2010."}],"actor":{"text":"Builders and interior fitters placing fixed seating for spectators or listeners in works within the regulation's scope.","evidenceIds":["e4"]},"action":{"text":"Reserve free wheelchair spaces in rooms with fixed seating where a performance is offered, with a turning space on and next to their access path.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Works on indoor or outdoor spaces with fixed seating for spectators or listeners, in a room where a performance is offered.","evidenceIds":["e4"]}],"exceptions":[{"text":"If fewer seats are built, rebuilt, renovated or extended than the spaces to be reserved, the duty is limited to those seats.","evidenceIds":["e4"]}],"quantities":[{"text":"At least two spaces of 90 x 140 cm below 50 seats; at least one more from 50 seats and per extra group of 50.","evidenceIds":["e4"]}],"limitations":["Package rq-2a37569f944fddc9bee0bd87e459b267 (p-f561bdab…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","'Below fifty' combined with 'from fifty' is read as two spaces for 1-49 seats and three from 50. The reception-element rule of art. 28 is lk-423d6b5b-467b-4378-9b87-5bdb2f73fc94.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","LR5 improvement 2026-12-25: split from the compound record lk-65ee9c0f-be0c-494f-b3ff-5a2e35012c30; this record states the fixed-seating rule of art. 29 only. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-65ee9c0f-be0c-494f-b3ff-5a2e35012c30","evidenceIds":["e3","e4"],"note":"Atomic successor: art. 29."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e3","e5","e6","e7","e8"],"note":"Art. 23 of the decree of 18 February 2011 replaced Art. 29 of the accessibility regulation of 5 June 2009 with this wording, sizes and exception included. An earlier wording applied from 1 March 2010. That decree started on the tenth day after its publication of 21 March 2011 (Art. 33), and the Codex shows 31 March 2011. The date the permit was applied for matters: applications filed before 1 March 2010 are exempt (Art. 38). The archive has no rule for applications filed earlier but still open on 31 March 2011. The scope articles, which the record names only in its limitations, have some later versions (Art. 2 from 1 April 2017)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a514d3fa-6242-49b9-b932-9462eef38539

- inputSha256: `b60b045726363afcdc7d722f2ec28ca20837ff28df0ca2d0fe1b5089730e10b2`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-3a3f6534a82398851bd1e4ce (context), flemish-accessibility-decree-2009/p-551ae266cc159814a4e1040d (cited), flemish-accessibility-decree-2009/p-3184c503b3c59c8b09e0be15 (context), flemish-accessibility-decree-2009/p-44e2d38f245e10de83fc363a (context), flemish-accessibility-decree-2009/p-e8e12dbf0bda2ff645617d8f (cited), flemish-accessibility-decree-2009/p-cca9febd024cd0b9146580a3 (context), flemish-accessibility-amendment-decree-2011-02-18/p-025a07be207aca5119898374 (context), flemish-accessibility-amendment-decree-2011-02-18/p-fff4ed9d8d426eae460b28d5 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-6613df5f6094ad8e6e3b44c9 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context), flemish-accessibility-decree-2009/p-d3addee55da6604a26ccab62 (context), flemish-accessibility-decree-2009/p-b702147b31d2a3dcc9d95d9f (cited), flemish-accessibility-decree-2009/p-aefc788aa1169633469b1af4 (context), flemish-accessibility-decree-2009/p-138719c2af8462ff183336c1 (context), flemish-accessibility-decree-2009/p-80f9a4d1c9a860251b31466c (cited), flemish-accessibility-decree-2009/p-431c2981957dfc02b77c7e86 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a514d3fa-6242-49b9-b932-9462eef38539","kind":"threshold","title":"Flemish accessibility regulation, art. 4 § 3 (version from 31 March 2011): for works on buildings intended for tourist accommodation with more than ten accommodations available after the works, at least four percent of each accommodation form worked on, with a minimum of one, calculated on the total number of accommodations of that form after the works, must also meet arts. 22 to 26 and 30 to 32; if the accommodations of a form built, rebuilt, renovated or extended are fewer than four percent of that form's total after the works, the duty is limited to those accommodations, which must all comply","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-551ae266cc159814a4e1040d","quote":"Artikel 4. ( 31/03/2011 - ... )"},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-e8e12dbf0bda2ff645617d8f","quote":"§ 3. Bij handelingen aan gebouwen die bestemd zijn voor toeristische verblijfsaccommodatie waarbij na de handelingen meer dan tien accommodaties beschikbaar zijn, moet minstens vier procent van elke accommodatievorm waaraan handelingen worden uitgevoerd, met een minimum van één, berekend op het totaal aantal accommodaties van die vorm na de handelingen, eveneens voldoen aan de bepalingen van artikelen 22 tot en met 26 en van artikel 30 tot en met 32."},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-e8e12dbf0bda2ff645617d8f","quote":"Als het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden accommodaties van een bepaalde vorm minder bedraagt dan vier procent van het totale aantal accommodaties van die vorm na de handelingen, beperkt deze verplichting zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden accommodaties van die bepaalde vorm"},{"id":"e6","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-fff4ed9d8d426eae460b28d5","versionId":"1168320","versionStart":"2011-03-31","quote":"worden telkens vervangen door de woorden « de bepalingen van artikelen 22 tot en met 26 en van artikel 30 tot en met 32 »."},{"id":"e7","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"},{"id":"e8","sourceId":"flemish-accessibility-decree-2009","passageId":"p-b702147b31d2a3dcc9d95d9f","quote":"Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 21/03/2011 17744"},{"id":"e9","sourceId":"flemish-accessibility-decree-2009","passageId":"p-80f9a4d1c9a860251b31466c","quote":"Van de toepassing van dit besluit zijn de aanvragen tot stedenbouwkundige vergunning vrijgesteld die worden ingediend voor 1 maart 2010."}],"actor":{"text":"Builders of works on buildings intended for tourist accommodation.","evidenceIds":["e4"]},"action":{"text":"Make at least 4% (minimum one) of each accommodation form worked on meet arts. 22 to 26 and 30 to 32.","evidenceIds":["e1","e4"]},"conditions":[{"text":"More than ten accommodations available after the works; the share is calculated on the total of that accommodation form after the works.","evidenceIds":["e4"]}],"exceptions":[{"text":"If fewer than 4% of a form's total are built, rebuilt, renovated or extended, only those units must comply.","evidenceIds":["e5"]}],"quantities":[{"text":"4% per accommodation form worked on, minimum one.","evidenceIds":["e4"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-e8e12dbf…); context passage p-551ae266… (art. 4 header). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Rounding of 4% is not stated in the article; the 2009 explanatory report (p-9d162b7e…, read, not cited) rounds up (4% of 40 = 1.6, so 2). The sanitary and holiday-home parking rule for these adapted accommodations (art. 32) is lk-9cf7ce52-8790-449f-9351-044013058f72. The tiers of art. 4 and art. 32 are separate records: § 1 lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae, § 2 lk-4488faed-6ddf-419f-8640-2fe9a905bd79, § 3 lk-a514d3fa-6242-49b9-b932-9462eef38539, art. 32 lk-9cf7ce52-8790-449f-9351-044013058f72.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","LR5 improvement 2026-12-25: split from the compound record lk-2f13166b-45b8-43ee-9d52-a518c56edefe; this record states the art. 4 § 3 quota of adapted accommodations only. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2f13166b-45b8-43ee-9d52-a518c56edefe","evidenceIds":["e1","e4","e5"],"note":"Atomic successor: art. 4 § 3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e1","e6","e7","e8","e9"],"note":"Start of the archived version of Art. 4 of the accessibility regulation of 5 June 2009. Art. 4 of the decree of 18 February 2011 narrowed § 3 to tourist accommodation and rewrote its list of articles; an earlier wording applied from 1 March 2010. That decree started on the tenth day after its publication of 21 March 2011 (Art. 33), and the Codex shows 31 March 2011. The date the permit was applied for matters: applications filed before 1 March 2010 are exempt (Art. 38). The archive has no rule for applications filed earlier but still open on 31 March 2011. The scope articles, which the record names only in its limitations, have some later versions (Art. 2 from 1 April 2017)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-b975175c-0947-4605-a972-0fb8f089dc99

- inputSha256: `c40279a3e6497dcfc148f65a4354a64df1547161928f3e1a363ae61bf971bded`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-2444e9624e1a0c87e4110dee (context), flemish-accessibility-decree-2009/p-a3fdeaa6fc535c96101b8f9c (cited), flemish-accessibility-decree-2009/p-90f8705c877880c34acf2e13 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91f67b2d9e94366d8661bad2 (context), flemish-accessibility-amendment-decree-2011-02-18/p-1e123ec65e3df0d5c3aa7a6c (cited), flemish-accessibility-amendment-decree-2011-02-18/p-4ca6f487bffb101492a60dd3 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context), flemish-accessibility-decree-2009/p-d3addee55da6604a26ccab62 (context), flemish-accessibility-decree-2009/p-b702147b31d2a3dcc9d95d9f (cited), flemish-accessibility-decree-2009/p-aefc788aa1169633469b1af4 (context), flemish-accessibility-decree-2009/p-138719c2af8462ff183336c1 (context), flemish-accessibility-decree-2009/p-80f9a4d1c9a860251b31466c (cited), flemish-accessibility-decree-2009/p-431c2981957dfc02b77c7e86 (context), flemish-accessibility-decree-2009/p-1b34f09dc182689f4435c2bb (context), flemish-accessibility-decree-2009/p-86f1ea86b01b2451b022e817 (cited), flemish-accessibility-decree-2009/p-0ddbd4a04389aa4f9f7d576c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b975175c-0947-4605-a972-0fb8f089dc99","kind":"obligation","title":"Flemish accessibility regulation, art. 9 (version from 31 March 2011): if the existing access to the publicly accessible parts of a construction does not meet art. 12 and arts. 22 to 25 and no works on that access are planned, extension or renovation works must guarantee an access to the publicly accessible parts that meets those articles; a deviation is possible under arts. 33 and 34 § 1, among others where the works do not touch the facade or no link to the public domain can be made from the part worked on","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-a3fdeaa6fc535c96101b8f9c","quote":"Artikel 9. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-a3fdeaa6fc535c96101b8f9c","quote":"Als de bestaande toegang tot de publiek toegankelijke delen van een constructie niet voldoet aan de bepalingen van artikel 12 en van artikelen 22 tot en met 25 en als er geen handelingen aan die toegang gepland zijn, moet bij uitbreidings- of verbouwingswerken een toegang tot de publiek toegankelijke delen van de constructie die voldoet aan de bepalingen van artikel 12 en van artikelen 22 tot en met 25, gegarandeerd worden."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-a3fdeaa6fc535c96101b8f9c","quote":"Onder andere als de geplande handelingen niet raken aan de gevel van de constructie of als het onmogelijk is een ontsluiting naar het openbaar domein te realiseren vanuit het deel waaraan handelingen uitgevoerd worden, kan met toepassing van artikel 33 en artikel 34, § 1, van die verplichting worden afgeweken."},{"id":"e4","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-1e123ec65e3df0d5c3aa7a6c","versionId":"1168324","versionStart":"2011-03-31","quote":"Artikel 9 van hetzelfde besluit wordt vervangen door wat volgt :"},{"id":"e5","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-b702147b31d2a3dcc9d95d9f","quote":"Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 21/03/2011 17744"},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-80f9a4d1c9a860251b31466c","quote":"Van de toepassing van dit besluit zijn de aanvragen tot stedenbouwkundige vergunning vrijgesteld die worden ingediend voor 1 maart 2010."},{"id":"e8","sourceId":"flemish-accessibility-decree-2009","passageId":"p-86f1ea86b01b2451b022e817","quote":"Voor vergunningsaanvragen die ingediend zijn voor 1 januari 2013, zijn, in afwijking van artikel 5, artikelen 15, 16 en artikelen 18 tot en met 26, alleen van toepassing bij handelingen aan meergezinswoningen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan drie niveaus en minstens zes wooneenheden bevat"}],"actor":{"text":"Builders of extension or renovation works on publicly accessible constructions within scope.","evidenceIds":["e2"]},"action":{"text":"Guarantee, during the extension or renovation works, an access to the publicly accessible parts that meets art. 12 and arts. 22 to 25.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The existing access to the publicly accessible parts does not meet art. 12 and arts. 22 to 25, and no works on that access are planned.","evidenceIds":["e2"]}],"exceptions":[{"text":"Deviation possible under arts. 33 and 34 § 1, among others where the works do not touch the facade or no link to the public domain can be made from the part worked on.","evidenceIds":["e3"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-a3fdeaa6…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Explanatory-report illustration, not an operative condition: the 2009 explanatory report on art. 9 (p-517bff10…, read, not cited) gives the example of two rooms added at the back of a hotel whose existing access does not comply and is not worked on; a compliant access to the two new rooms must then be made through the extension. The report explains the 2009 text, which referred to art. 12 § 2; the amended article refers to art. 12 as a whole.","The access-path rule of art. 10, which also applies in the cases where art. 9 applies, is lk-2dffccb9-02ac-4e59-8bfc-46670e4b1c60.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","LR5 improvement 2026-12-25: split from the compound record lk-177535e9-511c-4845-8301-6906772d0081; this record states the art. 9 duty only; the report example is now a limitation. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-177535e9-511c-4845-8301-6906772d0081","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: art. 9 (compliant access during extension or renovation and its deviation route)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e1","e4","e5","e6","e7","e8"],"note":"Art. 8 of the decree of 18 February 2011 replaced Art. 9 of the accessibility regulation of 5 June 2009 with this wording, exception included. An earlier wording applied from 1 March 2010. That decree started on the tenth day after its publication of 21 March 2011 (Art. 33), and the Codex shows 31 March 2011. The date the permit was applied for matters: applications filed before 1 March 2010 are exempt (Art. 38). The archive has no rule for applications filed earlier but still open on 31 March 2011. For applications filed before 1 January 2013, Art. 35/1 limited Arts. 22 to 25, to which this article refers, for apartment buildings, student housing and some institutions. The scope articles, which the record names only in its limitations, have some later versions (Art. 2 from 1 April 2017)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c3e90adb-0162-4c09-b9f2-2f4b88af90bc

- inputSha256: `943de2c551c0050d0d566e5a3c60c1082687363497d6fe357050bb7e18ea8191`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-d7c4c50f28a807d814224a87 (context), flemish-accessibility-decree-2009/p-40e10803913d8acf2bec4341 (cited), flemish-accessibility-decree-2009/p-c654d07146d207e486a0db04 (cited), flemish-accessibility-decree-2009/p-da6db485e37da0a5fae38768 (context), flemish-accessibility-amendment-decree-2011-02-18/p-c842de92274e05ad3a6d6b1d (context), flemish-accessibility-amendment-decree-2011-02-18/p-de98cd00bb1baa7092e650e5 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-9649990fafb8ffdb2657658a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3e90adb-0162-4c09-b9f2-2f4b88af90bc","kind":"definition","title":"Flemish accessibility regulation, art. 1, 27° (version from 1 January 2024): a 'free and level turning space' is a space free of obstacles, level differences or steps with a diameter of at least 150 cm after finishing and fixed fitting, measured outside the swing of any doors, gates or wickets, that a wheelchair user can use to change direction","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-40e10803913d8acf2bec4341","quote":"Artikel 1. ( 01/01/2024 - ... )"},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-c654d07146d207e486a0db04","quote":"27° vrije en vlakke draairuimte : een ruimte, vrij van obstakels, niveauverschillen of treden, die minstens, na de afwerking en vaste inrichting ervan, een diameter heeft van 150 cm, gemeten buiten het draaivlak van eventuele deuren, poorten of hekjes, en die een rolstoelgebruiker kan benutten om van richting te veranderen;"},{"id":"e8","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-de98cd00bb1baa7092e650e5","versionId":"1168317","versionStart":"2011-03-31","quote":"27° vrije en vlakke draairuimte : een ruimte, vrij van obstakels, niveauverschillen of treden, die minstens, na de afwerking en vaste inrichting ervan, een diameter heeft van 150 cm, gemeten buiten het draaivlak van eventuele deuren, poorten of hekjes, en die een rolstoelgebruiker kan benutten om van richting te veranderen;"}],"actor":{"text":"Anyone applying the accessibility regulation (designers, permit authorities, builders).","evidenceIds":["e1"]},"action":{"text":"Dimension a free and level turning space as defined in art. 1, 27°.","evidenceIds":["e1","e7"]},"quantities":[{"text":"Diameter at least 150 cm after finishing and fixed fittings, measured outside the swing of doors, gates or wickets.","evidenceIds":["e7"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-c654d071…); context passage p-40e10803… (art. 1 header and 1° to 11°). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Art. 1 was amended by the decrees of 18 February 2011 and 12 May 2023 (Codex relations); its version from 1 January 2024 is quoted. Other art. 1 definitions are separate records: 'publicly accessible' and 'technical room' (15°, 20°) lk-4e5dfa1d-4c29-4abf-b4c6-3c3d384695c7, 'total publicly accessible area' (22°) lk-f03e23be-e943-42f5-9b06-5845831dcaaf, 'rebuilding' (10°) lk-46125036-5810-48d5-8deb-1a20b7c81d0f, 'renovating' (25°) lk-7c7bdbeb-10ac-41cd-80de-25aa0446e109, 'free and level turning space' (27°) lk-c3e90adb-0162-4c09-b9f2-2f4b88af90bc, 'multi-family dwellings' (13°) lk-8c2908b5-cf76-44a0-81fc-b87386cf5494.","Flie could use this definition when it holds the accessibility checklist for a Flemish job whose permit imposes the regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","LR5 improvement 2026-12-25: split from the compound record lk-1503c4ad-a35c-4e42-a1d5-88ba1ab8cdbe; this record states the definition of 'free and level turning space' (27°) only. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1503c4ad-a35c-4e42-a1d5-88ba1ab8cdbe","evidenceIds":["e1","e7"],"note":"Atomic successor: art. 1, 27°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e1","e8"],"note":"Start of the archived version of Art. 1 of the accessibility regulation of 5 June 2009, amended by the decree of 12 May 2023 (published 10 October 2023). Later than strictly necessary: Art. 1 of the decree of 18 February 2011 already gave 27° the same words from 31 March 2011. The later version dropped the regulation's own definition of 'constructie' (3°). The decree of 2023 is not archived, so its rule for permit applications filed before 1 January 2024 was not seen; for those the 2011 wording is the same."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7

- inputSha256: `f62dcbaca770ca6fc1bea12ee52d416814ef22fc52e087d727235097f639a68d`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-4e6a34cf6ec23c2011c86144 (context), flemish-accessibility-decree-2009/p-7f7a1f926ff3dc7c40f21ce6 (cited), flemish-accessibility-decree-2009/p-2ef0e44ff55c68c369ffa050 (context), flemish-accessibility-decree-2009/p-6d217b58a290960f84f697ce (cited), flemish-accessibility-decree-2009/p-7ff963a30fc70ab59fab7c1d (context), flemish-accessibility-amendment-decree-2011-02-18/p-fff4ed9d8d426eae460b28d5 (context), flemish-accessibility-amendment-decree-2011-02-18/p-6613df5f6094ad8e6e3b44c9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-2fa02857e1c67dc59951e200 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context), flemish-accessibility-decree-2009/p-d3addee55da6604a26ccab62 (context), flemish-accessibility-decree-2009/p-b702147b31d2a3dcc9d95d9f (cited), flemish-accessibility-decree-2009/p-aefc788aa1169633469b1af4 (context), flemish-accessibility-decree-2009/p-138719c2af8462ff183336c1 (context), flemish-accessibility-decree-2009/p-80f9a4d1c9a860251b31466c (cited), flemish-accessibility-decree-2009/p-431c2981957dfc02b77c7e86 (context), flemish-accessibility-decree-2009/p-1b34f09dc182689f4435c2bb (context), flemish-accessibility-decree-2009/p-86f1ea86b01b2451b022e817 (cited), flemish-accessibility-decree-2009/p-0ddbd4a04389aa4f9f7d576c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7","kind":"threshold","title":"Flemish accessibility regulation, art. 22 § 2 (version from 31 March 2011): accesses and door openings have shell dimensions at least 105 cm wide so that at least 90 cm free and level passage remains after finishing; for the access doors mentioned in art. 5, first to third subparagraphs, 100 cm shell suffices if at least 85 cm free and level passage remains after finishing","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-7f7a1f926ff3dc7c40f21ce6","quote":"Artikel 22. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-6d217b58a290960f84f697ce","quote":"§ 2. De ruwbouwmaten van toegangen of deuropeningen moeten minstens 105 cm breed zijn, zodat na afwerking een vrije en vlakke doorgangsbreedte van minstens 90 cm gegarandeerd wordt.\nVoor wat de ruwbouwmaten betreft van toegangsdeuren als vermeld in artikel 5 alinea 1, 2 en 3 kan een minimale breedte van 100 cm volstaan, mits na afwerking een vrije en vlakke doorgangsbreedte van minstens 85 cm gegarandeerd wordt."},{"id":"e3","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-6613df5f6094ad8e6e3b44c9","versionId":"1168321","versionStart":"2011-03-31","quote":"Artikel 5 van hetzelfde besluit wordt vervangen door wat volgt :"},{"id":"e4","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-b702147b31d2a3dcc9d95d9f","quote":"Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 21/03/2011 17744"},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-80f9a4d1c9a860251b31466c","quote":"Van de toepassing van dit besluit zijn de aanvragen tot stedenbouwkundige vergunning vrijgesteld die worden ingediend voor 1 maart 2010."},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-86f1ea86b01b2451b022e817","quote":"Voor vergunningsaanvragen die ingediend zijn voor 1 januari 2013, zijn, in afwijking van artikel 5, artikelen 15, 16 en artikelen 18 tot en met 26, alleen van toepassing bij handelingen aan meergezinswoningen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan drie niveaus en minstens zes wooneenheden bevat"}],"actor":{"text":"Builders and door installers in works within the regulation's scope.","evidenceIds":["e2"]},"action":{"text":"Make access and door openings at least 105 cm wide in shell so that at least 90 cm free and level passage width remains after finishing.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Access doors as mentioned in art. 5, first to third subparagraphs (the doors to each dwelling unit or room in multi-family dwellings, rooming and student houses and institutions): 100 cm shell suffices if at least 85 cm free and level passage remains after finishing.","evidenceIds":["e2"]}],"quantities":[{"text":"105 / 90 cm; 100 / 85 cm for the art. 5 unit and room access doors (shell / finished).","evidenceIds":["e2"]}],"limitations":["Package rq-2a113ed10253800b7b2af5af9a3e3205 (p-6d217b58…); context passage p-7f7a1f92… (art. 22 header). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Art. 22 § 1 (free passage height of at least 2.09 m after finishing, p-2ef0e44f…) is not claimed here. The revolving-door rule of art. 23 is lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","LR5 improvement 2026-12-25: split from the compound record lk-075e9aba-b73a-4a72-9173-63ff4c25c9a2; this record states the door-width rule of art. 22 § 2 only. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-075e9aba-b73a-4a72-9173-63ff4c25c9a2","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 22 § 2 (shell and finished widths of accesses and door openings)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e1","e3","e4","e5","e6","e7"],"note":"Start of the archived version of Art. 22 of the accessibility regulation of 5 June 2009. The decree of 18 February 2011 changed only § 1 there, so the widths of § 2 very probably applied from 1 March 2010; but the exception refers to Art. 5, which that decree replaced. That decree started on the tenth day after its publication of 21 March 2011 (Art. 33), and the Codex shows 31 March 2011. The date the permit was applied for matters: applications filed before 1 March 2010 are exempt (Art. 38). The archive has no rule for applications filed earlier but still open on 31 March 2011. For applications filed before 1 January 2013, Art. 35/1 limited this article for apartment buildings, student housing and some institutions. For the access to buildings under 150 m² it applies through Art. 3, third paragraph, whose version starts on 21 September 2011. The scope articles, which the record names only in its limitations, have some later versions (Art. 2 from 1 April 2017)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d

- inputSha256: `ac4de006401f6233713327362ffdced8950351324309cb1466d3258dbc4e5063`
- dependencyDigests: `{"lk-278071f6-16fb-4e55-9016-5439013ddf0f": "28ec97d907998fc81752012f9c7d6e319d9ab18d01573c85818e0a0aa1498f51", "lk-af24bb53-dc42-4d59-bed9-dac3b857de36": "c5d9f7e8c962fd8170e41a0d054f583923cef1f6deaf07ae46ce6d61f7d07fe5"}`
- passages: flemish-rainwater-decree-2023/p-641c0b256ecdd9d03acdab91 (cited), flemish-rainwater-decree-2023/p-984a8ea5d8c4c9b46133884a (cited), flemish-rainwater-decree-2023/p-b09ec17a05dacada80469ba9 (context), flemish-rainwater-decree-2023/p-91c8bfc5127ad0734c6b1e24 (context), flemish-rainwater-decree-2023/p-c80f7293c32cac4ca86e5134 (context), flemish-rainwater-decree-2023/p-b966857a560e7c6807187f90 (cited), flemish-rainwater-decree-2023/p-5a6d41f43628ca1f7ebce54c (context), flemish-rainwater-decree-2023/p-7f7c3c0f6cd4cf1c1043fac6 (context), flemish-rainwater-decree-2023/p-ee8b8648599b4ed5b6bd6ebb (cited), flemish-rainwater-decree-2023/p-b3b325da54cf5b29399eb0f7 (context), flemish-rainwater-decree-2023/p-18a7fac83783015e8050afec (context), flemish-rainwater-decree-2023/p-e230f7c7fa07d865dd073e3a (cited), flemish-rainwater-decree-2023/p-0b10f6680b331fa6ea4ad361 (context), flemish-rainwater-decree-2023/p-e3688f1408c29b7fd82ba8d4 (context), flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (cited), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context), flemish-rainwater-decree-2023/p-0df3d7900a5b86d2279d7853 (context), flemish-rainwater-decree-2023/p-80ac819dd79e2985fc3d1a7e (cited), flemish-rainwater-decree-2023/p-71f295c02bdfd03acc21c734 (cited), flemish-rainwater-decree-2023/p-39d3675dfb606ce6eb9d117b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d","kind":"threshold","title":"Rainwater Regulation 2023 art. 7 § 1 (in force from 2 October 2023): new building, rebuilding, renovation with drainage works or extension of a building with one dwelling requires one or more rainwater tanks of at least 5,000 litres for a horizontal roof area below 80 m², 7,500 litres from 80 to below 120 m², 10,000 litres from 120 to below 200 m², and from 200 m² at least 100 litres per m² unless the application shows the use possibilities are out of proportion; no extra tank is required for rebuilding, renovation or extension when a tank already serves the existing building; not where the rainwater infiltrates on own land (art. 4), not for applications and notifications filed, or exempt works started, before 2 October 2023 (art. 21), and subject to an exception granted under art. 12; green-roof parts need not be connected (art. 7 § 5) and the roof area counted for sizing follows art. 7 § 6","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-984a8ea5d8c4c9b46133884a","quote":"§1. Bij nieuwbouw of herbouw van een gebouw, bij verbouwing van een bestaand gebouw met werken aan de afwatering of uitbreiding van een bestaand gebouw, dat een woongelegenheid bevat, is de plaatsing van een of meer hemelwaterputten verplicht."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-984a8ea5d8c4c9b46133884a","quote":"1° bij een horizontale dakoppervlakte kleiner dan 80 vierkante meter: 5000 liter;\n2° bij een horizontale dakoppervlakte vanaf 80 vierkante meter, maar kleiner dan 120 vierkante meter: 7500 liter;\n3° bij een horizontale dakoppervlakte vanaf 120 vierkante meter, maar kleiner dan 200 vierkante meter: 10.000 liter;\n4° bij een horizontale dakoppervlakte vanaf 200 vierkante meter: minimaal 100 liter per vierkante meter horizontale dakoppervlakte tenzij uit de aanvraag blijkt dat de gebruiksmogelijkheden niet in verhouding zijn tot het vastgelegde volume."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-984a8ea5d8c4c9b46133884a","quote":"Als het een herbouw of verbouwing met werken aan de afwatering of uitbreiding betreft en er al een hemelwaterput voor het bestaande gebouw aanwezig is, dan is de plaatsing van een bijkomende hemelwaterput niet verplicht."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-641c0b256ecdd9d03acdab91","quote":"Artikel 7. ( 02/10/2023 - ... )"},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-b966857a560e7c6807187f90","quote":"- alle gebouwen, zodra ze juist 1 woongelegenheid bevatten. Dus ook op een groot gebouw met een inpandige conciërgewoning. ( § 1)"},{"id":"e6","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"Tenzij het hemelwater dat erop valt op eigen terrein in de onverharde zone infiltreert zonder dat hiervoor een afvoersysteem moet worden aangelegd, met uitzondering van dakgoten en standpijpen, is dit besluit van toepassing op volgende handelingen op privaat en openbaar domein"},{"id":"e7","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"De onverharde zone, vermeld in het eerste lid, heeft een minimale oppervlakte van een vierde van de afwaterende oppervlakte, vermeld in artikel 8, §2."},{"id":"e8","sourceId":"flemish-rainwater-decree-2023","passageId":"p-e230f7c7fa07d865dd073e3a","quote":"kan de bevoegde overheid, vermeld in artikel 15 of 52 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van dit besluit als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is."},{"id":"e9","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4d314f3b8558fb42708b064a","quote":"Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend."},{"id":"e10","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4d314f3b8558fb42708b064a","quote":"Dit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat."},{"id":"e11","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."},{"id":"e12","sourceId":"flemish-rainwater-decree-2023","passageId":"p-80ac819dd79e2985fc3d1a7e","quote":"§5. Voor de delen van het dakoppervlak die voorzien zijn van een groendak, is de aansluiting op een hemelwaterput niet verplicht."},{"id":"e13","sourceId":"flemish-rainwater-decree-2023","passageId":"p-71f295c02bdfd03acc21c734","quote":"§6. De in rekening te brengen afwaterende oppervlakte voor de dimensionering van een hemelwaterput is de som van de horizontale dakoppervlakten van de nieuw te bouwen of de te herbouwen of verbouwen overdekte constructies of de horizontale dakoppervlakte van de uitbreiding van de overdekte constructies."},{"id":"e14","sourceId":"flemish-rainwater-decree-2023","passageId":"p-71f295c02bdfd03acc21c734","quote":"Bij uitbreiding van bestaande dakoppervlakten wordt de oppervlakte vermeld in het eerste lid vermeerderd met minimaal twee keer de oppervlakte vermeld in het eerste lid, maar nooit meer dan de volledige horizontale dakoppervlakte van de bestaande constructie waar tegenaan gebouwd wordt."},{"id":"e15","sourceId":"flemish-rainwater-decree-2023","passageId":"p-71f295c02bdfd03acc21c734","quote":"Om de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste en tweede lid, te bepalen, worden de horizontale dakoppervlakten van de delen van de daken die zijn uitgerust met een groendak met een minimale opslagcapaciteit van 50 liter per vierkante meter door twee gedeeld."},{"id":"e16","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden."}],"actor":{"text":"Builder or renovator of a building containing one dwelling (per the report, any building with exactly one dwelling, such as a large building with a caretaker's flat).","evidenceIds":["e1","e5"]},"action":{"text":"Installs one or more rainwater tanks of at least the volume set by the horizontal roof area.","evidenceIds":["e1","e2"]},"conditions":[{"text":"New building, rebuilding, renovation with drainage works, or extension.","evidenceIds":["e1"]}],"exceptions":[{"text":"No additional tank is required for rebuilding, renovation with drainage works or extension if a tank already exists for the existing building.","evidenceIds":["e3"]},{"text":"From 200 m² the 100 l/m² minimum yields if the application shows the use possibilities are out of proportion.","evidenceIds":["e2"]},{"text":"The regulation does not apply where the rainwater infiltrates on own land in the unpaved zone without a drainage system other than gutters and downpipes; that unpaved zone is at least a quarter of the draining surface of art. 8 § 2 (art. 4, first and second paragraphs).","evidenceIds":["e6","e7"]},{"text":"The regulation does not apply to permit applications and notifications filed before its entry into force on 2 October 2023, nor to permit-exempt acts started before that date (arts. 21 and 22).","evidenceIds":["e9","e10","e11"]},{"text":"The competent authority may, at the reasoned request of the permit applicant and when assessing an environmental permit application, grant exceptions for specific reasons of use possibilities, legal rules or local site features (art. 12).","evidenceIds":["e8"]},{"text":"Roof parts with a green roof need not be connected to a rainwater tank (art. 7 § 5).","evidenceIds":["e12"]}],"timing":[{"text":"Article version from 2 October 2023.","evidenceIds":["e4"]}],"quantities":[{"text":"5,000 l (< 80 m²), 7,500 l (80 to < 120 m²), 10,000 l (120 to < 200 m²), 100 l/m² (≥ 200 m²).","evidenceIds":["e2"]},{"text":"Draining surface counted for sizing (art. 7 § 6): the sum of the horizontal roof areas of the covered constructions to be newly built, rebuilt or converted, or the horizontal roof area of the extension; for an extension of existing roofs, that area plus at least twice it, never more than the full horizontal roof area of the existing construction built against; parts with a green roof of at least 50 l/m² storage capacity count for half.","evidenceIds":["e13","e14","e15"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 10 February 2023 establishing a regional urban-development regulation on rainwater (Hemelwaterverordening van 2023), 'Geconsolideerde versie die geldt op 07/12/2026' (SHA-256 c9b2685c…). The articles are shown as '( 02/10/2023 - ... )'; any amendment after the archive date was not verified.","Quotations from the report to the Flemish Government and the Council of State advice reproduced in the same Codex document are explanatory legislative history, not binding text; the operative article governs where they differ.","Art. 7 § 7 defines existing buildings or covered constructions for this article as mainly permitted or deemed permitted ones built at the time of the application (or, for exempt works, at their start); § 4 (pump installation, supply pipes to toilets, washing machine and garden) is held in lk-ad6fc243-c570-4930-b2a9-a1bbc78b7784.","A renovation or installation company could record the installed tank volume and roof area per job as its own delivery record; whether the building's permit or regulation is met is for the client and the permitting authority.","LR5 improvement 2026-12-25: the scope exclusion of art. 4, the transitional rule of art. 21, the exception power of art. 12, the green-roof rule of art. 7 § 5 and the counted surface of art. 7 § 6 are added, with dependencies on the art. 4 and arts. 21-22 records.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-278071f6-16fb-4e55-9016-5439013ddf0f","evidenceIds":["e6"],"note":"That record holds the scope of the regulation (art. 4)."},{"type":"DEPENDS_ON","target":"lk-af24bb53-dc42-4d59-bed9-dac3b857de36","evidenceIds":["e9","e11"],"note":"That record holds the entry into force and transitional rules (arts. 21-22)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-10-02","evidenceIds":["e4","e9","e10","e11","e16"],"note":"The rainwater regulation of 10 February 2023 entered into force on this day (Art. 22), and the Codex shows every quoted article from the same date. It does not cover permit applications and notifications filed before that day, or exempt works begun before it (Art. 21). On public domain it applies to permit applications filed from 7 January 2025, with an exception for plot-division permits (Art. 22, second paragraph); for a building there, use that later date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f03e23be-e943-42f5-9b06-5845831dcaaf

- inputSha256: `1cd107694771faaacf2e8b8f447efeb488b83b80665f520723f68be3dd4c744c`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-d7c4c50f28a807d814224a87 (context), flemish-accessibility-decree-2009/p-40e10803913d8acf2bec4341 (cited), flemish-accessibility-decree-2009/p-c654d07146d207e486a0db04 (cited), flemish-accessibility-decree-2009/p-da6db485e37da0a5fae38768 (context), flemish-accessibility-amendment-decree-2011-02-18/p-c842de92274e05ad3a6d6b1d (context), flemish-accessibility-amendment-decree-2011-02-18/p-de98cd00bb1baa7092e650e5 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-9649990fafb8ffdb2657658a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f03e23be-e943-42f5-9b06-5845831dcaaf","kind":"definition","title":"Flemish accessibility regulation, art. 1, 22° (version from 1 January 2024): the 'total publicly accessible area' is the sum of the publicly accessible areas of the indoor spaces, measured between the inner faces of the outer walls and including the area taken by the inner walls, of the whole construction after any works, including annexes","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-40e10803913d8acf2bec4341","quote":"Artikel 1. ( 01/01/2024 - ... )"},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-c654d07146d207e486a0db04","quote":"22° totale publiek toegankelijke oppervlakte : de som van de voor het publiek toegankelijke oppervlaktes van de binnenruimtes, berekend tussen de binnenzijden van de buitenmuren, inclusief de oppervlakte die door de binnenmuren zelf wordt ingenomen, van de hele constructie na eventuele werken, inclusief bijgebouwen;"},{"id":"e5","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-de98cd00bb1baa7092e650e5","versionId":"1168317","versionStart":"2011-03-31","quote":"22° totale publiek toegankelijke oppervlakte : de som van de voor het publiek toegankelijke oppervlaktes van de binnenruimtes, berekend tussen de binnenzijden van de buitenmuren, inclusief de oppervlakte die door de binnenmuren zelf wordt ingenomen, van de hele constructie na eventuele werken, inclusief bijgebouwen;"}],"actor":{"text":"Anyone applying the accessibility regulation (designers, permit authorities, builders).","evidenceIds":["e1"]},"action":{"text":"Calculate the total publicly accessible area as defined in art. 1, 22°.","evidenceIds":["e1","e4"]},"quantities":[{"text":"Indoor publicly accessible areas between the inner faces of the outer walls, including inner walls and annexes, for the whole construction after the works.","evidenceIds":["e4"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-c654d071…); context passage p-40e10803… (art. 1 header and 1° to 11°). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Art. 1 was amended by the decrees of 18 February 2011 and 12 May 2023 (Codex relations); its version from 1 January 2024 is quoted. Other art. 1 definitions are separate records: 'publicly accessible' and 'technical room' (15°, 20°) lk-4e5dfa1d-4c29-4abf-b4c6-3c3d384695c7, 'total publicly accessible area' (22°) lk-f03e23be-e943-42f5-9b06-5845831dcaaf, 'rebuilding' (10°) lk-46125036-5810-48d5-8deb-1a20b7c81d0f, 'renovating' (25°) lk-7c7bdbeb-10ac-41cd-80de-25aa0446e109, 'free and level turning space' (27°) lk-c3e90adb-0162-4c09-b9f2-2f4b88af90bc, 'multi-family dwellings' (13°) lk-8c2908b5-cf76-44a0-81fc-b87386cf5494.","Flie could use this definition when it holds the accessibility checklist for a Flemish job whose permit imposes the regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","LR5 improvement 2026-12-25: split from the compound record lk-1503c4ad-a35c-4e42-a1d5-88ba1ab8cdbe; this record states the definition of 'total publicly accessible area' (22°) only. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1503c4ad-a35c-4e42-a1d5-88ba1ab8cdbe","evidenceIds":["e1","e4"],"note":"Atomic successor: art. 1, 22°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e1","e5"],"note":"Start of the archived version of Art. 1 of the accessibility regulation of 5 June 2009, amended by the decree of 12 May 2023 (published 10 October 2023). Later than strictly necessary: Art. 1 of the decree of 18 February 2011 already gave 22° the same words from 31 March 2011. The later version dropped the regulation's own definition of 'constructie' (3°). The decree of 2023 is not archived, so its rule for permit applications filed before 1 January 2024 was not seen; for those the 2011 wording is the same."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-12bff5a63d0fd68cf8154a56 (context by lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3)

```text
ART. 2.7.1.2. (vanaf 2006-08-01)
Overeenkomstig de Beschikking van de Raad 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen, en meer bepaald punt 2 van de bijlage ervan, stelt de OVAM jaarlijks een verslag op over het aantal vergunningen die krachtens de bepalingen van artikel 5.2.4.1.6, § 2, zijn afgegeven.
Die verslagen worden om de drie jaar door de OVAM via de geëigende kanalen aan de Europese Commissie toegezonden als onderdeel van de rapportage bedoeld in artikel 2.7.1.1.
```

### flemish-vlarem-ii-1995 p-06108d05439a19ec28b4557b (cited by lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3)

```text
ART. 5.2.2.4.3. (vanaf 2006-08-01)
Het ingezamelde asbestcementafval of andere asbesthoudende afval waarin asbest in gebonden vorm aanwezig is, dient gescheiden van de rest van het bouw- en sloopafval te worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen.
```

### flemish-vlarem-ii-1995 p-0526ab84272b6643dc045a96 (context by lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3)

```text
ART. 5.2.4.1.1. (vanaf 2006-08-01)
```

### flemish-vlarem-ii-1995 p-35ade0d11276f3da02893ce9 (context by lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3)

```text
ART. 5.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-577faf214a349a9bf2fde6ea (cited by lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-d57f2bcad2753e59ab08f457 (context by lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten.
```

### flemish-vlarem-ii-1995 p-70fa94df61a7cdb3035a659b (context by lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3)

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

### flemish-vlarem-ii-1995 p-b2ab1df428daa155fede2989 (cited by lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3)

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

### flemish-vlarem-ii-1995 p-0ff0b4b248f93a418db81c97 (context by lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3)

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

### flemish-water-codification-implementing-amendment-decree-2019-04-26 p-41d4218d5ec314eadfb6d70d (context by lk-09caff0e-076e-4cc5-aebe-028ca7c49b07)

```text
ART 12. (vanaf 2019-01-01)
In artikel 2.3.6.3, § 3, tweede lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011, wordt de zinsnede "artikel 25 van het decreet van 18 juli 2003 betreffende het Integraal Waterbeleid" vervangen door de zinsnede "artikel 1.5.2.2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018".
```

### flemish-water-codification-implementing-amendment-decree-2019-04-26 p-7aebea939af8ab36b298b64d (cited by lk-09caff0e-076e-4cc5-aebe-028ca7c49b07)

```text
ART 13. (vanaf 2019-01-01)
In artikel 2.3.7.1.1, § 1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 21 maart 2008, wordt de zinsnede "artikel 51bis van het decreet van 18 juli 2003 betreffende het integraal waterbeleid" vervangen door de zinsnede "artikel 1.7.2.2.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018".
```

### flemish-water-codification-implementing-amendment-decree-2019-04-26 p-57c59cd129562844ae362675 (context by lk-09caff0e-076e-4cc5-aebe-028ca7c49b07)

```text
ART 14. (vanaf 2019-01-01)
In artikel 2.4.1.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 21 mei 2010 en gewijzigd bij het besluit van de Vlaamse Regering van 27 februari 2015, worden de volgende wijzigingen aangebracht:
1° in paragraaf 4 wordt de zinsnede "artikel 60 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid" vervangen door de zinsnede "artikel 1.7.3.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018";
2° in paragraaf 5, eerste lid, wordt de zinsnede "vermeld in artikel 60 van hetzelfde decreet, of uit de meetprogramma's, vermeld in artikel 67 van voormelde decreet" vervangen door de zinsnede "vermeld in artikel 1.7.3.1 van hetzelfde decreet, of uit de meetprogramma's, vermeld in artikel 1.7.5.1 van voormelde decreet";
3° in paragraaf 5, tweede lid, wordt de zinsnede "vermeld in artikel 71 van hetzelfde decreet" vervangen door de zinsnede "vermeld in artikel 1.7.6.1 van hetzelfde decreet";
4° in paragraaf 5, derde lid, wordt de zinsnede "overeenkomstig artikelen 53, 54 en 56 van hetzelfde decreet" vervangen door de zinsnede "overeenkomstig artikelen 1.7.2.5.1, 1.7.2.5.2 en 1.7.2.5.4 van hetzelfde decreet".
```

### brussels-brudalex-2016 p-b6a1be1822388dd69201c618 (context by lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2, lk-63333a69-0608-496f-94d4-5ae0e00934e0)

```text
Art. 3.6.1. Bekomen van einde-afvalfase binnen een geklasseerde inrichting
§ 1. De uitbater van een inrichting die de einde-afvalfase heeft bekomen voor een stroom in overeenstemming met artikel 9 § 1 van de ordonnantie afvalstoffen, meldt dit aan het Instituut.
§ 2. De uitbater van een inrichting voor nuttige toepassing van afvalstoffen die de einde-afvalfase wil bekomen voor bepaalde afvalstoffen conform artikel 9. § 3.3° van de ordonnantie afvalstoffen, voldoet aan de vereisten vastgelegd door kader VI van bijlage 9.
§ 3. Het Instituut stelt een lijst ter beschikking op haar website van de inrichtingen die de einde-afvalfase hebben bekomen volgens § 1 en § 2.
```

### brussels-brudalex-2016 p-bcf65fbedcc451d840b1e4ab (cited by lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2, lk-63333a69-0608-496f-94d4-5ae0e00934e0)

```text
Art. 3.6.2. Gebruik van valoriseerbare materialen
§ 1. Het gebruik van valoriseerbare materialen is onderworpen aan een toelating voor de rubriek 178, volgens het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de lijst van de inrichtingen van klasse IB, 1C, 1D, II en III in uitvoering van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen.
§ 2. De valoriseerbare materialen zijn niet langer afvalstoffen op de site waarvoor de toelating vermeld in paragraaf 1 bekomen werd en voor het vervoer naar de site.
§ 3. De aanvraag gebeurt met behulp van het formulier waarvan de inhoud is vastgelegd in bijlage 10.
Het Instituut kan dit formulier aanpassen aan de technische en wetenschappelijke vooruitgang of aan wijzigingen in de Europese regelgeving.
§ 4. De minister kan een lijst opstellen met de stromen afvalstoffen waarvoor de toelating volgens artikel 3.6.2. § 1 niet noodzakelijk is en het Instituut publiceert deze op haar website.
Art. 3_6.2.TOEKOMSTIG_RECHT.
Gebruik van valoriseerbare materialen
§ 1. Het gebruik van valoriseerbare materialen is onderworpen aan een toelating voor de rubriek 178, volgens het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de lijst van de inrichtingen van klasse IB, 1C, 1D, II en III in uitvoering van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen.
§ 2. De valoriseerbare materialen zijn niet langer afvalstoffen op de site waarvoor de toelating vermeld in paragraaf 1 bekomen werd en voor het vervoer naar de site.
§ 3. De aanvraag gebeurt met behulp van het formulier waarvan de inhoud is vastgelegd in bijlage 10.
Het Instituut kan dit formulier aanpassen aan de technische en wetenschappelijke vooruitgang of aan wijzigingen in de Europese regelgeving.
§ 4. De minister kan een lijst opstellen met de stromen afvalstoffen waarvoor de toelating volgens artikel 3.6.2. § 1 niet noodzakelijk is en het Instituut publiceert deze op haar website
[1 Onverminderd het vorige lid, is de toelating zoals bepaald in paragraaf 1 niet nodig voor de volgende stromen:
1. een gerecycleerd granulaat of een grond die voldoet aan de bepalingen van hoofdstuk 8 van titel IV;
2. een grond die of een gerecycleerd granulaat dat voldoet aan de bepalingen van hoofdstuk 9 van titel IV]1.
----------
(1)<BESL 2024-10-24/16, art. 1.16, 006; Inwerkingtreding : 13-08-2027>
Art. 3_6.3.TOEKOMSTIG_RECHT.
[1 § 1. Overeenkomstig artikel 9 van de ordonnantie betreffende afvalstoffen, heeft een einde-afvalfase bereikt:
```

### brussels-brudalex-2016 p-da344e4a8db687faaa2292fa (cited by lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2, lk-63333a69-0608-496f-94d4-5ae0e00934e0)

```text
1. een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 8 van titel IV heeft voldaan, met uitzondering van een gerecycleerd granulaat in een tijdelijke toepassing zoals bedoeld in artikel 4.8.1 § 4;
2. een grond die of een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 9 van titel IV heeft voldaan.
§ 2. Gerecycleerde granulaten en gronden die niet zijn gebruikt in overeenstemming met het granulaten- of grondbeheerrapport voor de betrokken partij opgesteld door de uitbater van de breker, verliezen de einde-afvalfase.]1
----------
(1)<BESL 2024-10-24/16, art. 1.15, 006; Inwerkingtreding : 13-08-2027>
HOOFDSTUK 7. - Gescheiden inzameling van afvalstoffen andere dan huishoudelijke
```

### brussels-brudalex-2016 p-3e7cb22a324b8c7f6f9c008c (context by lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2)

```text
Art. 3.7.1.§ 1.[1 . Conform artikel 19 van de ordonnantie afvalstoffen sorteert de afvalstoffenhouder van andere dan huishoudelijke afvalstoffen de volgende stromen:
1. afvalstoffen van PMD-verpakkingen zonder inhoud met een maximumvolume van 8 liter: plastic verpakkingen, metalen verpakkingen en drankkartons;
2. afvalstoffen van papier en karton, droog en proper;
3. afvalstoffen van kleurloos en gekleurd verpakkingsglas;
4. bioafval bestaande uit volgende fracties:
a) biologisch afbreekbaar tuin- en parkafval;
b) levensmiddelen- en keukenafval van kantoren, restaurants, groothandel, kantines, cateringfaciliteiten en winkels en vergelijkbare afvalstoffen van de levensmiddelenindustrie;
5. gevaarlijke afvalstoffen;
6. afvalstoffen die selectief ingezameld moeten worden in het kader van de uitgebreide producentenverantwoordelijkheid conform titel II van dit besluit en de afgewerkte voedingsolie en -vetten;
7. textielafvalstoffen;
8. metaalafvalstoffen;
9. houtafvalstoffen;
10. afvalstoffen van harde kunststoffen;
11. afvalstoffen van geëxpandeerd polystyreen;
12. afvalstoffen van plasticfolie andere dan de afvalstoffen bedoeld in punt 1;
13. afvalstoffen van plastic spanbanden;
14. dierlijke bijproducten, andere dan de afvalstoffen bedoeld in punten 4 en 6, volgens de bepalingen van hoofdstuk 5 van titel IV;
15. risicohoudende afvalstoffen van de zorg, volgens de bepalingen van hoofdstuk 7 van titel IV;
16. puin]1.
§ 2. De afvalstoffenhouder sorteert de afvalstoffen opgenomen in hoofdstuk 17 van de lijst van afvalstoffen of vervoert ze of laat ze vervoeren naar een toegelaten verwerkingsinrichting voor uitsortering.
```

### brussels-brudalex-2016 p-ffa04b194e33f2685d9064d1 (context by lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2, lk-3b057a62-00fa-4777-a522-1529e3062cdf, lk-3badba59-a773-4b64-94e0-c53dcd0a4c98)

```text
Art. 4.7.14. [1 Inrichting voor de verwerking door desinfectie
§ 1. De inrichting voor verwerking door desinfectie voldoet minimum aan de volgende vereisten:
1. de reductie van het aantal micro-organismen, gemeten door telling van de levensvatbare aerobe bacterieflora, is gelijk aan of hoger dan 5 log10;
2. het monster omvat geen specifieke bacteriële indicatoren zoals enterobacteriën, Staphylococcus aureus, Pseudomonas aeruginosa, en andere indicator micro-organismes als daartoe aanleiding is;
3. indien de wijziging van het uitzicht van de afvalstoffen wordt veroorzaakt door vermaling, heeft minstens 80 % van het verwerkte afval een granulometrie kleiner dan 30 mm.
§ 2. De inrichting voor de verwerking door desinfectie is uitgerust met middelen voor continue controle van het goede procesverloop. Een alarmsysteem meldt alle onregelmatigheden. In het geval van een onregelmatigheid en/of wanneer het resultaat van de verwerking door desinfectie niet gegarandeerd kan worden, wordt de afvalstoffen verwerkt als risicohoudende afvalstoffen van de zorg.
§ 3. In de inrichting voor de verwerking door desinfectie mogen enkel risicohoudende afvalstoffen van de zorg worden gehanteerd die verpakt zijn conform bijlage 18.
§ 4. De verwerking door desinfectie van risicohoudende afvalstoffen van de zorg vindt plaats binnen een termijn die toelaat dat alle gevaar en hinder voor het leefmilieu en de volksgezondheid vermeden wordt.
§ 5. Er wordt een register van verwerking van risicohoudende afvalstoffen van de zorg bijgehouden. Voor elke cyclus van de verwerking door desinfectie vermeldt het:
1. de registratie van gedetailleerde gegevens betreffende de kritieke parameters voor beheersing van de behandeling;
2. het verslag van de vastgestelde technische problemen en de eventueel uitgevoerde herstellingen.
De gegevens worden geregistreerd voor elke cyclus en bijgehouden op zodanige manier dat de exploitant en de bevoegde overheid de werking van de inrichting kunnen controleren. ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 7, 005; Inwerkingtreding : 29-07-2023>
HOOFDSTUK 8. [1 - Gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-988c73ae428f0b4152ed934a (cited by lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2, lk-3b057a62-00fa-4777-a522-1529e3062cdf, lk-3badba59-a773-4b64-94e0-c53dcd0a4c98)

```text
Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:
1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;
2. zich niet vermengen met de bodem.
§ 2. De aard van het bindmiddel van de gerecycleerde granulaten die overeenkomstig paragraaf 1, punt 1, worden gebruikt, voorkomt dat de gerecycleerde granulaten zich vermengen met en uitlogen naar de bodem of het grondwater. Het bindmiddel zelf dat wordt gebruikt bij het toepassen van de gerecycleerde granulaten vermengt zich niet met, of loogt niet uit naar de bodem of het grondwater.
§ 3. De gerecycleerde granulaten die overeenkomstig paragraaf 1, punt 2, worden gebruikt, voldoen aan de volgende cumulatieve voorwaarden:
1. ze brengen geen bodem- en grondwaterverontreiniging teweeg in de zin van de ordonnantie bodem;
2. ze komen niet in contact met het afstromend water en het grondwater. De verharding of de afdekking is zo aangebracht dat het water maximaal wegstroomt van het toepassingsgebied;
3. ze zijn duidelijk te onderscheiden van de onderliggende en omringende bodem, zodanig dat ze eenvoudig en afzonderlijk te verwijderen zijn bij het wegvallen van de functie;
4. ze hebben een stabiliserende of dragende functie voor de constructie;
5. ze hebben een functionele toepassing en waarvan de dikte gemotiveerd is in de aanvraag van stedenbouwvergunning, milieuvergunning of, in voorkomend geval, in het typebestek;
6. deze voorwaarden worden vermeld in het typebestek indien aanwezig.
§ 4. Wie beroep wilt doen op een toepassing die niet is opgenomen in paragraaf 2 of 3, dient een schriftelijke aanvraag in bij Leefmilieu Brussel. De aanvraag bevat een gedetailleerde beschrijving van de geplande toepassing van gerecycleerde granulaten en een rechtvaardiging waaruit blijkt dat de toepassing geen bodem- en grondwaterverontreiniging teweegbrengt. Leefmilieu Brussel beschikt over 30 dagen om de aanvraag goed te keuren of te weigeren.
§ 5. Een tijdelijke toepassing van gerecycleerde granulaten op een werf is toegestaan op voorwaarde dat:
1. de gerecycleerde granulaten voldoen aan de voorwaarden van afdeling 4 en 5 van dit hoofdstuk;
2. het gebruik functioneel noodzakelijk is voor het verloop van de werf en duidelijk omschreven is in de aanvraag tot stedenbouwkundige vergunning, milieuvergunning of werftoelating;
3. het gebruik beperkt is tot de duur van de werf en voor maximaal drie jaar. Deze termijn is niet hernieuwbaar;
4. de gerecycleerde granulaten op het einde van de werf, en ten laatste drie jaar na hun plaatsing, volledig verwijderd worden.
§ 6. De gerecycleerde granulaten toegepast volgens de bepalingen van hoofdstuk 9 van titel IV voldoen aan huidig hoofdstuk, met uitzondering van onderafdeling 1 van afdeling 4 en artikelen 4.8.16 en 4.8.17, en aan hoofdstuk 9.
§ 7. Tenzij anders of specifiek bepaald, zijn titels I en III van toepassing.]1
----------
```

### brussels-brudalex-2016 p-88fa75306343117f24b960be (cited by lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2, lk-3b057a62-00fa-4777-a522-1529e3062cdf, lk-3badba59-a773-4b64-94e0-c53dcd0a4c98)

```text
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 2. [1 - Toelatingen voor de productie van gerecycleerde granulaten met behulp van een breker]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-4af54cb81c573440ef962d58 (context by lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2, lk-3b057a62-00fa-4777-a522-1529e3062cdf, lk-3badba59-a773-4b64-94e0-c53dcd0a4c98)

```text
Art. 4.8.2. [1 § 1. De uitbating van een vaste breker binnen het Brussels Hoofdstedelijk Gewest is onderworpen aan milieuvergunning voor de rubriek 48 van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III in uitvoering van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen.
§ 2. Laat zich registreren volgens de voorwaarden van de ordonnantie betreffende de milieuvergunningen en de voorwaarden van artikel 4.8.3, de natuurlijke of rechtspersoon die:
1. een mobiele breker op een bouw- en sloopwerf uitbaat binnen het Brussels Hoofdstedelijk Gewest;
2. een mobiele of vaste breker uitbaat buiten het Brussels Hoofdstedelijk Gewest en die de einde-afvalfase wil bekomen voor gerecycleerde granulaten voor gebruik in het Brussels Hoofdstedelijk Gewest.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### flemish-vlarem-ii-1995 p-7f38329aab915112d57ae989 (context by lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a)

```text
ART. 5.2.3bis.1.37. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-101f5dba5413be6563c20ff9 (cited by lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a)

```text
ART. 5.2.5.1.2. (vanaf 2009-03-01)
Kosten van het storten
De exploitant draagt er zorg voor dat minimaal de volgende kosten worden aangerekend voor het storten van de afvalstoffen op de stortplaats :
1° alle kosten voor de inrichting en de exploitatie van de stortplaats
2° de kosten voor het stellen van de financiële zekerheid;
3° de kosten voor het sluiten en de nazorg.
```

### flemish-vlarem-ii-1995 p-3d84d8dca872a099792e8b27 (context by lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a)

```text
ART. 5.2.5.2.3. (vanaf 2009-03-01)
Verificatie ter plaatse
```

### flemish-vlarem-ii-1995 p-a46850660d3fb5606a479aa3 (context by lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a, lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
§ 10. Het proces-verbaal, vermeld in § 7, 8 en 9 dient door de toezichthoudende overheid te worden opgesteld binnen de 90 werkdagen na ontvangst van de vraag van de exploitant.
```

### flemish-vlarem-ii-1995 p-a141c62ce520c22f5603ea60 (cited by lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a, lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
ART. 5.2.5.1.1. (vanaf 2017-02-23)
Tenzij anders bepaald in de toepasselijke reglementeringen of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit moeten de inrichtingen bedoeld in de rubriek 2.3.7, a) van de indelingslijst voldoen aan de door deze subafdeling vastgestelde milieuvoorwaarden.
In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van de door deze afdeling vastgestelde milieuvoorwaarden op voorwaarde dat wordt voldaan aan de bepalingen van de Europese richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen.
```

### flemish-vlarem-ii-1995 p-c4bb227662c871635a9bdb4b (context by lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a, lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
ART. 5.2.5.5.1. (vanaf 2017-02-23)
In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden opgelegd dat een installatie voor wielwassing, al of niet manueel te bedienen, aan de uitrit wordt geïnstalleerd. In bevestigend geval waakt de exploitant er over dat de wielwassing wordt uitgevoerd.
Het indringen van grondwater of afvloeiwater van naburige percelen wordt voorkomen. Dat kan gebeuren door het aanleggen van een kwelsloot rond de stortplaats of een drainagesysteem. De diepte en de plaats van de kwelsloot of de uitvoering van het drainagesysteem worden bepaald op basis van de hydrogeologische toestand van de vestigingsplaats zoals deze blijkt uit de hydrogeologische studie en/of het aanvraagdossier, en desgevallend nader in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is bepaald.
```

### flemish-vlarem-ii-1995 p-c608d367eeaccc16ad48542e (context by lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a, lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
5.2.4.5.2.
5.2.4.5.2. (23/02/2017 - ...)
5.2.4.5.3.
5.2.4.5.3. (23/02/2017 - ...)
5.2.4.5.4.
5.2.4.5.4. (20/09/2013 - ...)
[Subafdeling 5.2.4.6. Controle- en toezichtsprocedures in de exploitatie- en nazorgfase]
5.2.4.6.1.
5.2.4.6.1. (21/05/2008 - ...)
5.2.4.6.2.
5.2.4.6.2. (04/10/2014 - ...)
5.2.4.6.3.
5.2.4.6.3. (23/02/2017 - ...)
5.2.4.6.4.
5.2.4.6.4. (... - ...)
5.2.4.6.6.
5.2.4.6.6. (20/09/2013 - ...)
5.2.4.6.5.
5.2.4.6.5. (01/10/2019 - ...)
[Subafdeling 5.2.4.7 Financiële zekerheid]
```

### flemish-vlarem-ii-1995 p-a0b74376fdcf3c78108c966e (cited by lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a, lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
5.2.4.7.1.
5.2.4.7.1. (23/02/2017 - ...)
5.2.4.7.2.
5.2.4.7.2. (21/05/2008 - ...)
[Afdeling 5.2.5. Monostortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net (ing. BVR 19 september 2008)]
Subafdeling 5.2.5.1. Algemene bepalingen
5.2.5.1.1.
5.2.5.1.1. (23/02/2017 - ...)
5.2.5.1.2.
5.2.5.1.2. (01/03/2009 - ...)
Subafdeling 5.2.5.2. De aanvaarding van baggerspecie op de monostortplaats
5.2.5.2.1.
5.2.5.2.1. (01/06/2015 - ...)
5.2.5.2.2.
5.2.5.2.2. (01/06/2012 - ...)
5.2.5.2.3.
5.2.5.2.3. (01/03/2009 - ...)
Subafdeling 5.2.5.3. Criteria voor de aanvaarding van baggerspecie
5.2.5.3.1.
5.2.5.3.1. (25/07/2009 - ...)
```

### flemish-vlarem-ii-1995 p-6eb424741a9f3027c662b231 (context by lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a, lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
5.2.5.3.2.
5.2.5.3.2. (08/04/2024 - ...)
5.2.5.3.3.
5.2.5.3.3. (01/10/2019 - ...)
Subafdeling 5.2.5.4. Werkplan
5.2.5.4.1.
5.2.5.4.1. (20/09/2013 - ...)
5.2.5.4.2.
5.2.5.4.2. (... - ...)
5.2.5.4.3.
5.2.5.4.3. (... - ...)
5.2.5.4.4.
5.2.5.4.4. (... - ...)
5.2.5.4.5.
5.2.5.4.5. (... - ...)
5.2.5.4.6.
5.2.5.4.6. (... - ...)
Subafdeling 5.2.5.5. Inrichting, infrastructuur en afwerking van de stortplaats
5.2.5.5.1.
5.2.5.5.1. (23/02/2017 - ...)
```

### flemish-accessibility-decree-2009 p-3a3f6534a82398851bd1e4ce (context by lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae, lk-4488faed-6ddf-419f-8640-2fe9a905bd79, lk-a514d3fa-6242-49b9-b932-9462eef38539)

```text
Artikel 3. ( 21/09/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 3.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 3.
Inhoud
Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5 is dit besluit van toepassing bij handelingen waarbij de totale publiek toegankelijke oppervlakte groter is dan 400m2, op alle nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies.
Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5 is dit besluit van toepassing bij handelingen waarbij de totale voor het publiek toegankelijke oppervlakte kleiner is dan of gelijk is aan 400m2, op :
1° de gelijkvloerse nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies;
2° de niet-gelijkvloerse nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies, tenzij een vertrek op een andere verdieping of buiteninfrastructuur eenzelfde functie vervult en voldoet aan de bepalingen van dit besluit.
Dit besluit is niet van toepassing op handelingen aan gebouwen, waarbij de totale publiek toegankelijke oppervlakte kleiner is dan 150 m2. Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5, zijn de bepalingen van artikel 10, § 1, artikel 12 tot en met 14, artikelen 16, 18, 19, artikel 22 tot en met 25 en artikel 33 wel van toepassing op de toegang tot die gebouwen. Die verplichting geldt niet bij verbouwingswerken als de normen alleen gehaald kunnen worden door werkzaamheden die constructief niet in verhouding staan tot de gevraagde verbouwing.
```

### flemish-accessibility-decree-2009 p-551ae266cc159814a4e1040d (cited by lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae, lk-4488faed-6ddf-419f-8640-2fe9a905bd79, lk-a514d3fa-6242-49b9-b932-9462eef38539)

```text
Artikel 4. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 4.
Inhoud
```

### flemish-accessibility-decree-2009 p-3184c503b3c59c8b09e0be15 (cited by lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae, lk-4488faed-6ddf-419f-8640-2fe9a905bd79, lk-a514d3fa-6242-49b9-b932-9462eef38539)

```text
§ 1. Bij handelingen aan gebouwen die bestemd zijn voor toeristische verblijfsaccommodatie waarbij na de handelingen meer dan tien accommodaties beschikbaar zijn, ongeacht het aantal toeristen dat er gelijktijdig kan verblijven, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de toegangsdeuren tot elke accommodatie.
```

### flemish-accessibility-decree-2009 p-44e2d38f245e10de83fc363a (cited by lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae, lk-4488faed-6ddf-419f-8640-2fe9a905bd79, lk-a514d3fa-6242-49b9-b932-9462eef38539)

```text
§ 2. Bij handelingen aan gebouwen die bestemd zijn voor toeristische verblijfsaccommodatie waarbij na de handelingen maximaal tien accommodaties beschikbaar zijn, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke publiek toegankelijke verbruiksruimtes van meer dan 150 m2, de niet-gelijkvloerse delen van deze ruimtes meegerekend. Het bijhorend sanitair evenals de weg ernaar toe dienen in dit geval eveneens te voldoen aan dit besluit. De niet-gelijkvloerse delen dienen niet te voldoen indien de ruimtes op een andere verdieping of buiteninfrastructuur eenzelfde functie vervullen en voldoen aan de bepalingen van dit besluit.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-025a07be207aca5119898374 (context by lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae, lk-4488faed-6ddf-419f-8640-2fe9a905bd79, lk-a514d3fa-6242-49b9-b932-9462eef38539)

```text
In artikel 3 van hetzelfde besluit worden de volgende wijzigingen aangebracht :
1° de woorden « een constructie » worden telkens vervangen door de woorden « een of meerdere constructies »;
2° er wordt een derde lid toegevoegd, dat luidt als volgt :
« Dit besluit is niet van toepassing op handelingen aan gebouwen, waarbij de totale publiek toegankelijke oppervlakte kleiner is dan 150 m2. Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5, zijn de bepalingen van artikel 10, § 1, artikel 12 tot en met 14, artikelen 16, 18, 19, artikel 22 tot en met 25 en artikel 33 wel van toepassing op de toegang tot die gebouwen. Die verplichting geldt niet bij verbouwingswerken als de normen alleen gehaald kunnen worden door werkzaamheden die constructief niet in verhouding staan tot de gevraagde verbouwing.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-fff4ed9d8d426eae460b28d5 (cited by lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae, lk-4488faed-6ddf-419f-8640-2fe9a905bd79, lk-a514d3fa-6242-49b9-b932-9462eef38539, lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7)

```text
In artikel 4 van hetzelfde besluit worden de volgende wijzigingen aangebracht :
1° de woorden « toerisme of verblijfsaccommodatie » worden telkens vervangen door de woorden « toeristische verblijfsaccommodatie »;
2° paragraaf 2 wordt vervangen door wat volgt :
« § 2. Bij handelingen aan gebouwen die bestemd zijn voor toeristische verblijfsaccommodatie waarbij na de handelingen maximaal tien accommodaties beschikbaar zijn, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke publiek toegankelijke verbruiksruimtes van meer dan 150 m2, de niet-gelijkvloerse delen van deze ruimtes meegerekend. Het bijhorend sanitair evenals de weg ernaar toe dienen in dit geval eveneens te voldoen aan dit besluit. De niet-gelijkvloerse delen dienen niet te voldoen indien de ruimtes op een andere verdieping of buiteninfrastructuur eenzelfde functie vervullen en voldoen aan de bepalingen van dit besluit. »;
3° de woorden « de bepalingen van artikelen 22 tot en met 26, 30, 31 en 32 » worden telkens vervangen door de woorden « de bepalingen van artikelen 22 tot en met 26 en van artikel 30 tot en met 32 ».
```

### flemish-accessibility-amendment-decree-2011-02-18 p-6613df5f6094ad8e6e3b44c9 (cited by lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae, lk-4488faed-6ddf-419f-8640-2fe9a905bd79, lk-a514d3fa-6242-49b9-b932-9462eef38539, lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7)

```text
Artikel 5 van hetzelfde besluit wordt vervangen door wat volgt :
« Art. 5. Bij handelingen aan meergezinswoningen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan twee niveaus en minstens zes wooneenheden bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de publieke zijde van de toegangsdeuren tot elke wooneenheid. Voor die gebouwen, die uit verschillende aansluitende delen bestaan, zijn de bepalingen van de verordening die gelden voor de verdiepingen en voor de trappen naar andere niveaus alleen van toepassing op de onderdelen die toegangsdeuren tot wooneenheden op meer dan twee niveaus hebben.
Bij handelingen aan kamerwoningen, studentenhuizen en studentengemeenschapshuizen, waarbij het gebouw toegangsdeuren tot kamers op meer dan twee niveaus en, na de handelingen, minstens twintig kamers bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de publieke zijde van de toegangsdeuren tot elke kamer. Voor die gebouwen, die uit verschillende aansluitende delen bestaan, zijn de bepalingen van de verordening die gelden voor de verdiepingen en voor de trappen naar andere niveaus alleen van toepassing op de onderdelen die toegangsdeuren tot wooneenheden op meer dan twee niveaus hebben.
Bij handelingen aan gezondheidsinstellingen met kamers of wooneenheden, welzijnsinstellingen met kamers of wooneenheden, internaten die verbonden zijn aan onderwijsinstellingen, internaten die onder de bevoegdheid vallen van het Vlaams Agentschap voor Personen met een Handicap of strafinrichtingen, waarbij het gebouw toegangsdeuren tot kamers of wooneenheden op meer dan twee niveaus en, na de handelingen, minstens twintig kamers of wooneenheden bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de toegangsdeuren tot elke kamer of wooneenheid. »
Voor de toepassing van de bepalingen van dit artikel moeten de wooneenheden of kamers van alle gebouwen die één fysiek aansluitend geheel vormen, ondanks eventuele verschillende toegangen, samengeteld worden.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-91aeb26acb5764c0bdb2c0e6 (context by lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae, lk-423d6b5b-467b-4378-9b87-5bdb2f73fc94, lk-4488faed-6ddf-419f-8640-2fe9a905bd79, lk-9cf7ce52-8790-449f-9351-044013058f72, lk-9dcc3186-d579-43aa-b2e5-99e8648be050, lk-a514d3fa-6242-49b9-b932-9462eef38539, lk-b975175c-0947-4605-a972-0fb8f089dc99, lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7)

```text
In hoofdstuk IV van hetzelfde besluit wordt een artikel 37/1 ingevoegd, dat luidt als volgt :
Art. 37/1. De Vlaamse Regering evalueert twee jaar na de inwerkingtreding de werking van dit besluit. De uitgangspunten bij deze evaluatie zijn enerzijds het streven naar integrale toegankelijkheid en anderzijds het streven naar een effectieve en efficiënte regelgeving.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-61f19299a479d57c05e657b9 (cited by lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae, lk-423d6b5b-467b-4378-9b87-5bdb2f73fc94, lk-4488faed-6ddf-419f-8640-2fe9a905bd79, lk-9cf7ce52-8790-449f-9351-044013058f72, lk-9dcc3186-d579-43aa-b2e5-99e8648be050, lk-a514d3fa-6242-49b9-b932-9462eef38539, lk-b975175c-0947-4605-a972-0fb8f089dc99, lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7)

```text
Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van artikel 3, 2° dat in werking treedt zes maand na de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-31127e0a193f59980d01f5bc (context by lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae, lk-423d6b5b-467b-4378-9b87-5bdb2f73fc94, lk-4488faed-6ddf-419f-8640-2fe9a905bd79, lk-9cf7ce52-8790-449f-9351-044013058f72, lk-9dcc3186-d579-43aa-b2e5-99e8648be050, lk-a514d3fa-6242-49b9-b932-9462eef38539, lk-b975175c-0947-4605-a972-0fb8f089dc99, lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7)

```text
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het gelijkekansenbeleid zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-accessibility-decree-2009 p-d3addee55da6604a26ccab62 (context by lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae, lk-423d6b5b-467b-4378-9b87-5bdb2f73fc94, lk-4488faed-6ddf-419f-8640-2fe9a905bd79, lk-9cf7ce52-8790-449f-9351-044013058f72, lk-9dcc3186-d579-43aa-b2e5-99e8648be050, lk-a514d3fa-6242-49b9-b932-9462eef38539, lk-b975175c-0947-4605-a972-0fb8f089dc99, lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7)

```text
Relaties
```

### flemish-accessibility-decree-2009 p-b702147b31d2a3dcc9d95d9f (cited by lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae, lk-423d6b5b-467b-4378-9b87-5bdb2f73fc94, lk-4488faed-6ddf-419f-8640-2fe9a905bd79, lk-9cf7ce52-8790-449f-9351-044013058f72, lk-9dcc3186-d579-43aa-b2e5-99e8648be050, lk-a514d3fa-6242-49b9-b932-9462eef38539, lk-b975175c-0947-4605-a972-0fb8f089dc99, lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7)

```text
Relaties naar documenten
Type Datum Opschrift Datum BS Pagina BS
Gewijzigd bij 04/12/2009 Besluit van de Vlaamse Regering houdende wijziging van de benaming van het agentschap Ruimtelijke Ordening en Onroerend Erfgoed in het agentschap Ruimte en Erfgoed 11/01/2010 833
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 21/03/2011 17744
Gewijzigd bij 10/06/2011 Besluit van de Vlaamse Regering houdende wijziging van diverse besluiten wat betreft de wijziging van de benaming van het Agentschap Ruimte en Erfgoed in het Agentschap Ruimtelijke Ordening en bijkomende taken voor het Vlaams Instituut voor het Onroerend Erfgoed 02/08/2011 44040
Gewijzigd bij 16/05/2014 Besluit van de Vlaamse Regering betreffende de uitvoering van het Onroerenderfgoeddecreet van 12 juli 2013 (citeeropschrift: "het Onroerenderfgoedbesluit van 16 mei 2014") 27/10/2014 82555
Gewijzigd bij 24/02/2017 Besluit van de Vlaamse Regering tot wijziging van diverse besluiten, wat betreft het beleidsdomein Omgeving 28/03/2017 40136
Gewijzigd bij 12/05/2023 Besluit van de Vlaamse Regering tot vaststelling van een gewestelijke stedenbouwkundige verordening voor publiciteitsinrichtingen, tot wijziging van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening inzake toegankelijkheid en het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is en tot opheffing van diverse besluiten (citeeropschrift: "de Publiciteitsverordening van 12 mei 2023") 10/10/2023 85264
Zie ook 15/05/2009 Gecodificeerd Decreet Vlaamse Codex Ruimtelijke Ordening [citeeropschrift: "Vlaamse Codex Ruimtelijke Ordening", afgekort "VCRO"] 20/08/2009 54890
Wijzigt 28/05/2004 Besluit van de Vlaamse Regering betreffende de dossiersamenstelling van de aanvraag voor een stedenbouwkundige vergunning 26/11/2004 78139
Heft op 09/05/1977 Koninklijk Besluit genomen in uitvoering van de wet van 17 juli 1975 betreffende de toegang van gehandicapten tot gebouwen toegankelijk voor het publiek 08/06/1977 7650
```

### flemish-accessibility-decree-2009 p-aefc788aa1169633469b1af4 (context by lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae, lk-423d6b5b-467b-4378-9b87-5bdb2f73fc94, lk-4488faed-6ddf-419f-8640-2fe9a905bd79, lk-9cf7ce52-8790-449f-9351-044013058f72, lk-9dcc3186-d579-43aa-b2e5-99e8648be050, lk-a514d3fa-6242-49b9-b932-9462eef38539, lk-b975175c-0947-4605-a972-0fb8f089dc99, lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7)

```text
Inhoud
( ... - ... )
VERSLAG AAN DE VLAAMSE REGERING
De viceminister-president van de Vlaamse Regering en Vlaamse minister van Financiën en Begroting en Ruimtelijke Ordening en de Vlaamse minister van Mobiliteit, Sociale Economie en Gelijke Kansen
1. Situering
Voor personen met een beperking - men denke daarbij aan personen met een handicap, maar evengoed aan ouderen, papa's of mama's met een buggy, iemand wiens arm in de gips zit, ... - is het essentieel dat onze bebouwde leefomgeving bereikbaar, betreedbaar en bruikbaar is, of m.a.w. toegankelijk'. Alleen een dergelijke toegankelijke leefomgeving garandeert het recht om autonoom en op een gelijkwaardige manier te kunnen deelnemen aan het maatschappelijke leven, of het nu gaat om werk, onderwijs, culturele activiteiten,...
De architectuur van een gebouw heeft een doorslaggevende impact op de toegankelijkheid ervan. Daarom moet al in het stadium van het ontwerpen van een gebouw rekening gehouden worden met de toegankelijkheidsaspecten.
Vlaanderen is de enige regio in België waar nog gewerkt wordt met de federale wet van 17 juli 1975 betreffende de toegang van gehandicapten tot gebouwen toegankelijk voor het publiek. Vooral bij gebrek aan sanctionering en controle bleef deze wet tot op heden in hoge mate dode letter. Daarenboven dringt een actualisering van de normen uit deze wet zich op, gezien de techniek sindsdien niet heeft stilgestaan zodat bijvoorbeeld de erin gestipuleerde afmetingen niet meer afgestemd zijn op o.a. de nieuwste modellen van rolstoelen.
Met het decreet van 18 mei 1999 houdende de organisatie van de ruimtelijke ordening werd een eerste stap gezet in een betere integratie van de toegankelijkheidsregelgeving in de wetgeving op de ruimtelijke ordening. Artikel 54 van dit decreet voorziet immers dat de toegankelijkheid van publieke gebouwen geregeld kan worden in een stedenbouwkundige verordening, waardoor, in tegenstelling tot de wet van 1975, een betere sanctionering en controle gegarandeerd kan worden. Artikel 100, § 4 bepaalt, naar analogie met de wet van 1975, dat een stedenbouwkundige vergunning geweigerd dient te worden indien niet voldaan is aan de regels inzake toegankelijkheid. Het wijzigingsdecreet ruimtelijke ordening, dat in het Vlaams Parlement behandeld wordt voorziet een gelijkaardige regeling in artikel 123 : « De stedenbouwkundige vergunning voor de handelingen, vermeld in artikel 93, 1°, 6°, 7° en 8°, wordt niet verleend wanneer niet is voldaan aan de bij of krachtens de wet of het decreet gestelde regelen betreffende toegang van personen met een functiebeperking tot openbare wegen en tot voor het publiek toegankelijke onroerende goederen. »
Dit wijzigingsdecreet voorziet ook in de opheffing van de wet van 17 juli 1975, vanaf de inwerkingtreding van deze verordening.
In deze context is het tenslotte niet onbelangrijk dat België op 30 maart 2007 de Conventie van de Verenigde Naties met betrekking tot de rechten van personen met een handicap heeft ondertekend, dat de verdragsluitende staten o.a. verplicht om de nodige maatregelen te nemen om minimale standaardregels en richtlijnen inzake de toegankelijkheid van diensten en voorzieningen, toegankelijk voor het publiek, te ontwikkelen, te promoten en op naleving te controleren.
2. Artikelsgewijze toelichting
```

### flemish-accessibility-decree-2009 p-138719c2af8462ff183336c1 (context by lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae, lk-423d6b5b-467b-4378-9b87-5bdb2f73fc94, lk-4488faed-6ddf-419f-8640-2fe9a905bd79, lk-9cf7ce52-8790-449f-9351-044013058f72, lk-9dcc3186-d579-43aa-b2e5-99e8648be050, lk-a514d3fa-6242-49b9-b932-9462eef38539, lk-b975175c-0947-4605-a972-0fb8f089dc99, lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7)

```text
Artikel 37/1. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Ingevoegd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 32.
Inhoud
De Vlaamse Regering evalueert twee jaar na de inwerkingtreding de werking van dit besluit. De uitgangspunten bij deze evaluatie zijn enerzijds het streven naar integrale toegankelijkheid en anderzijds het streven naar een effectieve en efficiënte regelgeving.
```

### flemish-accessibility-decree-2009 p-80f9a4d1c9a860251b31466c (cited by lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae, lk-423d6b5b-467b-4378-9b87-5bdb2f73fc94, lk-4488faed-6ddf-419f-8640-2fe9a905bd79, lk-9cf7ce52-8790-449f-9351-044013058f72, lk-9dcc3186-d579-43aa-b2e5-99e8648be050, lk-a514d3fa-6242-49b9-b932-9462eef38539, lk-b975175c-0947-4605-a972-0fb8f089dc99, lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7)

```text
Artikel 38. ( 01/03/2010 - ... )
Dit besluit treedt in werking op 1 maart 2010. Van de toepassing van dit besluit zijn de aanvragen tot stedenbouwkundige vergunning vrijgesteld die worden ingediend voor 1 maart 2010.
```

### flemish-accessibility-decree-2009 p-431c2981957dfc02b77c7e86 (context by lk-112b7dcf-75cc-4a1b-a262-d2dfc206dcae, lk-423d6b5b-467b-4378-9b87-5bdb2f73fc94, lk-4488faed-6ddf-419f-8640-2fe9a905bd79, lk-9cf7ce52-8790-449f-9351-044013058f72, lk-9dcc3186-d579-43aa-b2e5-99e8648be050, lk-a514d3fa-6242-49b9-b932-9462eef38539, lk-b975175c-0947-4605-a972-0fb8f089dc99, lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7)

```text
Artikel 39. ( 01/03/2010 - ... )
De Vlaamse minister bevoegd voor gelijke kansen bepaalt de voorwaarden en procedure van de erkenning van de instanties die adviezen kunnen uitbrengen conform artikel 34. Artikel 34 en artikel 36 treden in werking op de eerste dag van de derde maand nadat de instanties in kwestie erkend werden.
```

### flemish-vlarem-ii-1995 p-2e50cef0a6e66de6549382e1 (context by lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
ART. 5.2.5.6.3. (vanaf 2009-03-01)
```

### flemish-vlarem-ii-1995 p-1a6cb9a1435e28069e6c1553 (cited by lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
§ 1. De periode van nazorg voor de monostortplaats bedraagt ten minste 30 jaar. De periode van nazorg vangt aan op datum van het proces-verbaal van de toezichthoudende overheid houdende vaststelling van de definitieve afwerking van de monostortplaats. De vergunningverlenende overheid kan de periode van nazorg verlengen op verzoek van de toezichthoudende overheid of van de Openbare Vlaamse Afvalstoffenmaatschappij en op basis van de evolutie van de grondwaterkwaliteit, het gedrag van de stortplaats, zettingen, de vorming van percolaat of stortgassen, of andere gebeurtenissen die een nadelige invloed op het milieu hebben.
```

### flemish-vlarem-ii-1995 p-126aea1bd03615119ea944ab (context by lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
§ 2. De nazorgactiviteiten omvatten minstens de volgende punten :
1° de instandhouding en het onderhoud van de volgende infrastructuur : de omheining en toegangspoorten; de wegenis op het afgewerkte terrein;
2° het beheer van de begroeiing;
3° de regelmatige controle van de toestand van de afwerkingslagen, stortdijken en taluds eventuele zettingen en erosie na te gaan, met inbegrip van eventuele herstelwerkzaamheden;
4° de instandhouding en het onderhoud van de drainagesystemen met inbegrip van het afpompen en het zuiveren van het nog gevormde percolaat;
5° de instandhouding, het onderhoud en de exploitatie van de ontgassingsinfrastructuur, met inbegrip van de gasfakkel;
6° de instandhouding en het onderhoud van de meetputten voor grondwater met inbegrip van het uitvoeren van de in de vergunning opgelegde controles en metingen;
7° de jaarlijkse rapportering zoals opgelegd in de vergunning.
```

### flemish-vlarem-ii-1995 p-ff90ccffbb3ed61b1ca7c94d (context by lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
§ 5. Een stortplaats of een gedeelte daarvan wordt pas als definitief afgewerkt beschouwd, wanneer de toezichthoudende overheid na het uitvoeren van een eindinspectie ter plaatse en na het beoordelen van alle verslagen die de exploitant heeft ter beschikking gesteld, een proces-verbaal houdende definitieve afwerking van de stortplaats opgesteld heeft.
De toezichthoudende overheid bezorgt de exploitant een kopie van dit proces-verbaal. Een en ander doet in geen geval af aan de verantwoordelijkheid van de exploitant uit hoofde van de vergunningsvoorwaarden.
```

### flemish-vlarem-ii-1995 p-8e03b3f10bf498a4c9662676 (cited by lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
§ 6. De exploitant blijft, nadat de stortplaats definitief is gesloten, verantwoordelijk voor onderhoud, toezicht en controle in de nazorgfase zolang de vergunningverlenende overheid zulks nodig acht, rekening houdend met de tijd gedurende welke de stortplaats gevaar kan opleveren. De exploitant van de stortplaats is verantwoordelijk voor toezicht op en analyse van het stortplaatsgas, het stortplaatspercolaat en het grondwater in de omgeving van de stortplaats, zolang de vergunningverlenende overheid van oordeel is dat een stortplaats gevaar voor het milieu kan opleveren en onverminderd eventuele andere wetgeving met betrekking tot de aansprakelijkheid van de houder van het afval. De exploitant stelt de toezichthoudende overheid en de Openbare Vlaamse Afvalstoffenmaatschappij in kennis van alle significante nadelige milieueffecten die bij de controleprocedures aan het licht zijn gekomen en geeft gevolg aan het besluit van de bevoegde autoriteit omtrent de aard en het tijdstip van de uit te voeren corrigerende maatregelen.
```

### flemish-vlarem-ii-1995 p-ebe24379e89b2e39ee7ecaa0 (context by lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
ART. 5.2.5.6.2. (vanaf 2017-02-23)
```

### brussels-brudalex-2016 p-e9c3a053333f978c381ad1ee (cited by lk-3b057a62-00fa-4777-a522-1529e3062cdf, lk-3badba59-a773-4b64-94e0-c53dcd0a4c98)

```text
Art. 4.8.6.TOEKOMSTIG_RECHT.
[1 Algemene voorwaarden
§ 1. De breker voldoet aan artikel 3.5.2.
§ 2. De uitbater van de breker is steeds aangesloten bij een geregistreerde beheerorganisatie.
§ 3. De uitbater van de breker beschikt over voldoende en gekwalificeerd personeel om:
1. asbest en andere gevaarlijke stoffen te herkennen;
2. doeltreffend in te staan voor het toezicht op en de controle van de productie van gerecycleerde granulaten.
§ 4. De uitbater van de breker beschikt over het certificaat, zoals vermeld in artikel 4.8.28, voor de productie van gerecycleerde granulaten voor gebruik in het Brussels Hoofdstedelijk Gewest.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
Afdeling 4.TOEKOMSTIG_RECHT.
[1 - Voorwaarden voor gebruik van gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
Onderafdeling 1.TOEKOMSTIG_RECHT.
[1 - Kwaliteits- en gebruikscriteria tot het bekomen van de einde-afvalfase van gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-9479798557988f5e681afbaa (cited by lk-3b057a62-00fa-4777-a522-1529e3062cdf, lk-3badba59-a773-4b64-94e0-c53dcd0a4c98)

```text
Art. 4.8.7.TOEKOMSTIG_RECHT.
[1 Kwaliteit
§ 1. Het is verboden om een partij gerecycleerde granulaten te mengen met afvalstoffen of met materialen van een betere kwaliteit om aan de voorwaarden bepaald in punten 1 tot en met 5 van paragraaf 2 te voldoen.
§ 2. Elke partij gerecycleerde granulaten voldoet aan de volgende cumulatieve voorwaarden:
1. de concentraties van de zware metalen voldoen aan de uitloognormen zoals opgenomen in de tabel van bijlage 22. Echter, wanneer de totaalconcentratie de norm uit deze bijlage respecteert, is de uitloogproef niet vereist;
2. de concentraties van de overige verontreinigingen zijn lager dan de normen van bijlage 22;
3. de totaalconcentraties van de polycyclische aromatische koolwaterstoffen (PAK) voor de stromen asfaltgranulaat, gerecycleerde bitumineuze granulaten en zeefzand van asfalt wijken af van het hierboven vermeld punt 2. De specifieke normen voor de PAK's zijn van toepassing. Daarenboven dienen deze drie stromen niet te voldoen aan de norm betreffende de totaalconcentratie van minerale oliën zoals opgenomen in bijlage 22;
4. de verontreinigingen waarvan de uitbater de aanwezigheid vermoedt of waarvan hij, op basis; vervangen door, van eerdere onderzoeken, zelfcontrole of inventarissen, kennis heeft, én die niet opgenomen zijn in de tabel van bijlage 22, dienen te voldoen aan de interventienormen voor woonzone van de ordonnantie bodem;
5. bevat maximaal de volgende gehalten aan fysische verontreinigingen:
a. vlottende verontreinigingen: 5,0 cm3/kg droge stof;
b. niet-vlottende verontreinigingen: 1,0 % (massa/massa);
c. glas: 2,0 % (massa/massa).
§ 3. In afwijking op de voorwaarden van § 2 punten 1 tot en met 4, respecteren de gerecycleerde granulaten die gebruikt worden in direct contact met het grondwater de saneringsnormen van de ordonnantie bodem.
§ 4. De minister kan de tabel van bijlage 22 aanpassen aan de technische en wetenschappelijke vooruitgang of aan wijzigingen in Europese of regionale regelgevingen via een ministerieel besluit.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-96bfe3910bfccad5f3425b61 (context by lk-3b057a62-00fa-4777-a522-1529e3062cdf, lk-3badba59-a773-4b64-94e0-c53dcd0a4c98)

```text
Art. 4.8.8.TOEKOMSTIG_RECHT.
[1 Gebruik
§ 1. Het gebruik van gerecycleerde granulaten in een "Bijzondere zone", zoals bepaald in bijlage 3 van het besluit van de Brusselse Hoofdstedelijke Regering van 29 maart 2018 tot vaststelling van de interventienormen en saneringsnormen, is verboden.
§ 2. De dikte van de aangebrachte laag van gerecycleerde granulaten is beperkt tot het strikt noodzakelijke in het kader van het bouwproject.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
Onderafdeling 2.TOEKOMSTIG_RECHT.
[1 - Controle van gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-b3e09bfb412663a20dd55ada (context by lk-3b057a62-00fa-4777-a522-1529e3062cdf, lk-3badba59-a773-4b64-94e0-c53dcd0a4c98)

```text
Art. 4.8.5.TOEKOMSTIG_RECHT.
[1 Kwaliteitbeheersysteem
§ 1. De uitbater van de breker beschikt over een kwaliteitbeheersysteem zoals bepaald in artikel 3.5.4 en dit bevat bijkomend volgende elementen:
1. acceptatiecriteria en -procedure;
2. strategie voor staalname en analyses;
3. procedure bij aanlevering van afvalstoffen die niet voldoen aan de acceptatiecriteria.
§ 2. De acceptatiecriteria zijn op elk moment beschikbaar voor de afvalstoffenhouder en worden aan iedere offerte toegevoegd.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### flemish-accessibility-decree-2009 p-bec8aba7c02d88314b89a6c2 (context by lk-423d6b5b-467b-4378-9b87-5bdb2f73fc94)

```text
Afdeling VI. Bepalingen met betrekking tot vaste inrichtingselementen (... - ...)
```

### flemish-accessibility-decree-2009 p-810cfa1fc32597900b8093c2 (cited by lk-423d6b5b-467b-4378-9b87-5bdb2f73fc94, lk-9dcc3186-d579-43aa-b2e5-99e8648be050)

```text
Artikel 28. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 22.
Inhoud
Als een vast inrichtingselement met het oog op het onthaal van het publiek of een daarmee gelijkgestelde constructie wordt aangebracht, moet vóór dat element voor een vrije en vlakke draairuimte worden gezorgd.
Aan alle elementen als vermeld in het eerste lid moet een verlaagd gedeelte aangebracht worden. De hoogte tot de bovenzijde van het verlaagde gedeelte bedraagt hoogstens 80 cm. Onder het verlaagde gedeelte moet een opening zijn van minstens 70 cm hoog, minstens 90 cm breed en minstens 60 cm diep.
```

### flemish-accessibility-decree-2009 p-f561bdab6903847be5c6061d (cited by lk-423d6b5b-467b-4378-9b87-5bdb2f73fc94, lk-9dcc3186-d579-43aa-b2e5-99e8648be050)

```text
Artikel 29. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 23.
Inhoud
Bij handelingen aan binnen- of buitenruimtes met vaste inrichtingselementen die dienst doen als zitplaatsen voor toeschouwers of toehoorders, moeten minstens twee vrije ruimtes gereserveerd worden voor personen met een handicap in elke ruimte met minder dan vijftig zitplaatsen waar een voorstelling wordt aangeboden. Elk van die vrije ruimtes moet minstens 90 cm breed en minstens 140 cm diep zijn en moet zich bevinden op een vloer zonder niveauverschillen of hellingen. Op het toegangspad naar die vrije ruimtes en eraan grenzend moet in een vrije en vlakke draairuimte voorzien worden.
Vanaf vijftig zitplaatsen en voor elke extra groep van vijftig zitplaatsen moet bijkomend voor minstens één extra vrije ruimte als vermeld in het eerste lid, gezorgd worden.
Als het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden zitplaatsen minder bedraagt dan de te reserveren vrije ruimtes voor personen met een handicap als vermeld in het eerste en tweede lid, beperkt die verplichting zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden zitplaatsen.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-d67f15a0aea1c61bae839947 (context by lk-423d6b5b-467b-4378-9b87-5bdb2f73fc94)

```text
In artikel 27 van hetzelfde besluit worden de volgende wijzigingen aangebracht :
1° tussen het tweede en het derde lid wordt een lid ingevoegd, dat luidt als volgt :
« Als het totale aantal nieuw aan te leggen parkeerplaatsen minder bedraagt dan zes procent van het totale aantal parkeerplaatsen, beperkt de verplichting van het eerste en het tweede lid zich tot de nieuw aan te leggen parkeerplaatsen. »;
2° in het bestaande derde lid, dat het vierde lid wordt, wordt punt 2° vervangen door wat volgt :
« 2° bij dwarsparkeren en schuinparkeren bedraagt de breedte van de aangepaste parkeerplaats minstens 350 cm en bij langsparkeren bedraagt de lengte van de aangepaste parkeerplaats minstens 600 cm; »;
3° het bestaande vierde lid, dat het vijfde lid wordt, wordt vervangen door wat volgt :
« Om als voorbehouden parkeerplaats in aanmerking te komen, moet een parkeerplaats aan de bepalingen van de derde alinea voldoen en voorbehouden worden voor personen met een handicap, conform het koninklijk besluit houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg van 1 december 1975, en aangegeven volgens de bepalingen van het voormelde koninklijk besluit en het ministerieel besluit van 11 oktober 1976 waarbij de minimumafmetingen en de bijzondere plaatsingsvoorwaarden van de verkeerstekens worden bepaald.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-b3e457850a6ec730829ca7a9 (cited by lk-423d6b5b-467b-4378-9b87-5bdb2f73fc94, lk-9dcc3186-d579-43aa-b2e5-99e8648be050)

```text
In artikel 28, tweede lid, van hetzelfde besluit worden de woorden « een element » vervangen door de woorden « alle elementen ».
```

### flemish-accessibility-amendment-decree-2011-02-18 p-1f4c06dbd6b839fff5adcc24 (cited by lk-423d6b5b-467b-4378-9b87-5bdb2f73fc94, lk-9dcc3186-d579-43aa-b2e5-99e8648be050)

```text
Artikel 29 van hetzelfde besluit wordt vervangen door wat volgt :
« Art. 29. Bij handelingen aan binnen- of buitenruimtes met vaste inrichtingselementen die dienst doen als zitplaatsen voor toeschouwers of toehoorders, moeten minstens twee vrije ruimtes gereserveerd worden voor personen met een handicap in elke ruimte met minder dan vijftig zitplaatsen waar een voorstelling wordt aangeboden. Elk van die vrije ruimtes moet minstens 90 cm breed en minstens 140 cm diep zijn en moet zich bevinden op een vloer zonder niveauverschillen of hellingen. Op het toegangspad naar die vrije ruimtes en eraan grenzend moet in een vrije en vlakke draairuimte voorzien worden.
Vanaf vijftig zitplaatsen en voor elke extra groep van vijftig zitplaatsen moet bijkomend voor minstens één extra vrije ruimte als vermeld in het eerste lid, gezorgd worden.
Als het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden zitplaatsen minder bedraagt dan de te reserveren vrije ruimtes voor personen met een handicap als vermeld in het eerste en tweede lid, beperkt die verplichting zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden zitplaatsen. »
```

### flemish-accessibility-decree-2009 p-e8e12dbf0bda2ff645617d8f (cited by lk-4488faed-6ddf-419f-8640-2fe9a905bd79, lk-a514d3fa-6242-49b9-b932-9462eef38539)

```text
§ 3. Bij handelingen aan gebouwen die bestemd zijn voor toeristische verblijfsaccommodatie waarbij na de handelingen meer dan tien accommodaties beschikbaar zijn, moet minstens vier procent van elke accommodatievorm waaraan handelingen worden uitgevoerd, met een minimum van één, berekend op het totaal aantal accommodaties van die vorm na de handelingen, eveneens voldoen aan de bepalingen van artikelen 22 tot en met 26 en van artikel 30 tot en met 32.
Als het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden accommodaties van een bepaalde vorm minder bedraagt dan vier procent van het totale aantal accommodaties van die vorm na de handelingen, beperkt deze verplichting zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden accommodaties van die bepaalde vorm, in die zin dat de genoemde accommodaties alle moeten voldoen aan de bepalingen van artikelen 22 tot en met 26 en van artikel 30 tot en met 32.
```

### flemish-accessibility-decree-2009 p-d7c4c50f28a807d814224a87 (context by lk-46125036-5810-48d5-8deb-1a20b7c81d0f, lk-4e5dfa1d-4c29-4abf-b4c6-3c3d384695c7, lk-7c7bdbeb-10ac-41cd-80de-25aa0446e109, lk-8c2908b5-cf76-44a0-81fc-b87386cf5494, lk-c3e90adb-0162-4c09-b9f2-2f4b88af90bc, lk-f03e23be-e943-42f5-9b06-5845831dcaaf)

```text
HOOFDSTUK I. Definities (... - ...)
```

### flemish-accessibility-decree-2009 p-40e10803913d8acf2bec4341 (cited by lk-46125036-5810-48d5-8deb-1a20b7c81d0f, lk-4e5dfa1d-4c29-4abf-b4c6-3c3d384695c7, lk-7c7bdbeb-10ac-41cd-80de-25aa0446e109, lk-8c2908b5-cf76-44a0-81fc-b87386cf5494, lk-c3e90adb-0162-4c09-b9f2-2f4b88af90bc, lk-f03e23be-e943-42f5-9b06-5845831dcaaf)

```text
Artikel 1. ( 01/01/2024 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 1.
Gewijzigd bij 12/05/2023 Besluit van de Vlaamse Regering tot vaststelling van een gewestelijke stedenbouwkundige verordening voor publiciteitsinrichtingen, tot wijziging van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening inzake toegankelijkheid en het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is en tot opheffing van diverse besluiten (citeeropschrift: "de Publiciteitsverordening van 12 mei 2023") 14.
Inhoud
In dit besluit wordt verstaan onder :
1° accommodatie : elk onderdeel van een toeristische verblijfsaccommodatie dat als aparte eenheid in zijn geheel voor tijdelijk verblijf wordt verhuurd, zoals, doch niet uitsluitend, eenpersoonskamers, tweepersoonskamers, slaapzalen, bungalows, chalets, vakantiestudio's en trekkershutten, ongeacht het aantal personen dat er gelijktijdig kan verblijven;
2° buiteninfrastructuur : het totaal van de onroerende voorzieningen in de openlucht;
3° ...;
4° doucheruimte : ruimte, bestemd voor het douchen, uitgerust met een douchezone;
5° douchezone : het gedeelte binnen de doucheruimte dat bestemd is voor het douchen;
6° functie : het feitelijke gebruik van een constructie of een gedeelte daarvan;
7° gesloten trappenhal : door wanden en deuren afgesloten ruimte waarin alleen een trap is ondergebracht;
8° gezondheidsinstelling : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
9° handelingen : werkzaamheden, wijzigingen of activiteiten met ruimtelijke implicaties;
10° herbouwen : een constructie volledig afbreken, of meer dan veertig procent van de buitenmuren van een constructie afbreken, en binnen het bestaande bouwvolume van de geheel of gedeeltelijk afgebroken constructie een nieuwe constructie bouwen;
11° kamer : woning waarin één of meer van de volgende voorzieningen ontbreken en waarvan de bewoners voor deze voorzieningen afhankelijk zijn van de gemeenschappelijke ruimten in of aansluitend bij het gebouw waarvan de woning deel uitmaakt :
a) wc;
b) bad of douche;
```

### flemish-accessibility-decree-2009 p-c654d07146d207e486a0db04 (cited by lk-46125036-5810-48d5-8deb-1a20b7c81d0f, lk-4e5dfa1d-4c29-4abf-b4c6-3c3d384695c7, lk-7c7bdbeb-10ac-41cd-80de-25aa0446e109, lk-8c2908b5-cf76-44a0-81fc-b87386cf5494, lk-c3e90adb-0162-4c09-b9f2-2f4b88af90bc, lk-f03e23be-e943-42f5-9b06-5845831dcaaf)

```text
c) kookgelegenheid;
12° kamerwoning : elk gebouw dat bestaat uit een of meer te huur gestelde of verhuurde kamers en gemeenschappelijke ruimtes;
13° meergezinswoningen : constructies of delen van constructies met meer dan twee wooneenheden;
14° onderwijsinstelling : een school, internaat, centrum voor volwassenenonderwijs of voor basiseducatie, centrum voor leerlingenbegeleiding, hogeschool, universiteit of onderzoeksinstelling, gefinancierd, gesubsidieerd of erkend door het Vlaams Ministerie van Onderwijs en Vorming, of gefinancierd, gesubsidieerd of erkend door het Vlaams ministerie van Wetenschap en Innovatie;
15° publiek toegankelijk : een ruimte die openstaat voor het publiek of bedoeld is voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de ruimtes die alleen toegankelijk zijn voor werknemers, alsook van de technische ruimtes en opslagruimtes die niet dienen als archiefruimte, en van de toegangen en deuropeningen, gangen en overlopen en niveauverschillen die uitsluitend naar die ruimtes leiden;
16° sanitair blok : geheel van sanitaire voorzieningen dat bestaat uit een of meer toiletten of uit een of meer douches;
17° strafinrichting : een constructie om gedetineerden in bewaring te stellen of in hechtenis te nemen;
18° studentengemeenschapshuis : elk gebouw of deel van een gebouw dat door een of meer personen integraal wordt gehuurd en (onder)verhuurd aan een of meer studenten;
19° studentenhuis : elk gebouw of deel van een gebouw waarin een of meer kamers te huur worden gesteld of worden verhuurd aan een of meer studenten, met inbegrip van de gemeenschappelijke ruimtes;
20° technische ruimte : ruimte voor het plaatsen van de apparatuur die noodzakelijk is voor het functioneren van een constructie, waaronder in elk geval een meterruimte, een liftmachineruimte of een stookruimte;
21° toeristische verblijfsaccommodatie : alle gebouwen waar personen, al dan niet om toeristische en eventueel professionele redenen, tijdelijk verblijven zonder dat ze in de bevolkingsregisters ingeschreven zijn;
22° totale publiek toegankelijke oppervlakte : de som van de voor het publiek toegankelijke oppervlaktes van de binnenruimtes, berekend tussen de binnenzijden van de buitenmuren, inclusief de oppervlakte die door de binnenmuren zelf wordt ingenomen, van de hele constructie na eventuele werken, inclusief bijgebouwen;
23° transferzone : de vrije ruimte die nodig is om een zijdelingse of voorwaartse verplaatsing uit te voeren tussen rolstoel enerzijds, en toiletpot, douchezitje of pashokje anderzijds;
24° tussenbordes : een ruimte, vrij van obstakels, niveauverschillen of treden, die gebruikers een rustpunt biedt en rolstoelgebruikers bij hellingen toelaat van richting te veranderen;
25° verbouwen : aanpassingswerken doorvoeren binnen het bestaande bouwvolume van een constructie waarvan de buitenmuren voor ten minste zestig procent behouden worden;
26° vrije en vlakke doorgangsbreedte : een doorgang, gang of toegang, vrij van obstakels, niveauverschillen of treden, die gebruikers toelaat zich zonder hinder in en langs constructies, delen van constructies of buiteninfrastructuren te verplaatsen;
27° vrije en vlakke draairuimte : een ruimte, vrij van obstakels, niveauverschillen of treden, die minstens, na de afwerking en vaste inrichting ervan, een diameter heeft van 150 cm, gemeten buiten het draaivlak van eventuele deuren, poorten of hekjes, en die een rolstoelgebruiker kan benutten om van richting te veranderen;
28° welzijnsinstelling : een organisatie die erkend is door de Vlaamse Gemeenschap en die activiteiten uitoefent op het gebied van het gezin, het maatschappelijk welzijn, het onthaal en de integratie van immigranten, de mindervaliden, de bejaarden, de jeugdbescherming en de sociale hulpverlening aan gedetineerden, met het oog op hun sociale re-integratie, vermeld in artikel 5, § 1, II, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-052acea734afd33e35bb0d59 (context by lk-46125036-5810-48d5-8deb-1a20b7c81d0f, lk-4e5dfa1d-4c29-4abf-b4c6-3c3d384695c7, lk-8c2908b5-cf76-44a0-81fc-b87386cf5494)

```text
De Vlaamse Regering,
Gelet op de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, artikel 2.3.1;
Gelet op het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid;
Gelet op het advies van de Inspectie van Financiën, gegeven op 15 juni 2010;
Gelet op de overlegvergadering met vertegenwoordigers van VVSG en VVP, gehouden op 8 juli 2010;
Gelet op het advies van de Vlaamse Commissie voor Ruimtelijke Ordening, gegeven op 8 september 2010;
Gelet op advies 48.987/1 van de Raad van State, gegeven op 16 december 2010 met toepassing van artikel 84, § 1, eerste lid, 1°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op voorstel van de Vlaamse minister van Financiën, Begroting, Werk, Ruimtelijke Ordening en Sport en de Vlaamse minister van Onderwijs, Jeugd, Gelijke Kansen en Brussel;
Na beraadslaging,
Besluit :
```

### flemish-accessibility-amendment-decree-2011-02-18 p-c842de92274e05ad3a6d6b1d (cited by lk-46125036-5810-48d5-8deb-1a20b7c81d0f, lk-4e5dfa1d-4c29-4abf-b4c6-3c3d384695c7, lk-7c7bdbeb-10ac-41cd-80de-25aa0446e109, lk-8c2908b5-cf76-44a0-81fc-b87386cf5494, lk-c3e90adb-0162-4c09-b9f2-2f4b88af90bc, lk-f03e23be-e943-42f5-9b06-5845831dcaaf)

```text
Artikel 1 van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid wordt vervangen door wat volgt :
Artikel 1. In dit besluit wordt verstaan onder :
1° accommodatie : elk onderdeel van een toeristische verblijfsaccommodatie dat als aparte eenheid in zijn geheel voor tijdelijk verblijf wordt verhuurd, zoals, doch niet uitsluitend, eenpersoonskamers, tweepersoonskamers, slaapzalen, bungalows, chalets, vakantiestudio's en trekkershutten, ongeacht het aantal personen dat er gelijktijdig kan verblijven;
2° buiteninfrastructuur : het totaal van de onroerende voorzieningen in de openlucht;
3° constructie : een gebouw, een bouwwerk, een vaste inrichting, een verharding, een publiciteitsinrichting of uithangbord, al dan niet bestaande uit duurzame materialen, in de grond ingebouwd, aan de grond bevestigd of op de grond steunend omwille van de stabiliteit, en bestemd om ter plaatse te blijven staan of liggen, ook al kan het goed uit elkaar genomen worden, verplaatst worden, of is het goed volledig ondergronds;
4° doucheruimte : ruimte, bestemd voor het douchen, uitgerust met een douchezone;
5° douchezone : het gedeelte binnen de doucheruimte dat bestemd is voor het douchen;
6° functie : het feitelijke gebruik van een constructie of een gedeelte daarvan;
7° gesloten trappenhal : door wanden en deuren afgesloten ruimte waarin alleen een trap is ondergebracht;
8° gezondheidsinstelling : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
9° handelingen : werkzaamheden, wijzigingen of activiteiten met ruimtelijke implicaties;
10° herbouwen : een constructie volledig afbreken, of meer dan veertig procent van de buitenmuren van een constructie afbreken, en binnen het bestaande bouwvolume van de geheel of gedeeltelijk afgebroken constructie een nieuwe constructie bouwen;
11° kamer : woning waarin één of meer van de volgende voorzieningen ontbreken en waarvan de bewoners voor deze voorzieningen afhankelijk zijn van de gemeenschappelijke ruimten in of aansluitend bij het gebouw waarvan de woning deel uitmaakt :
a) wc;
b) bad of douche;
c) kookgelegenheid;
12° kamerwoning : elk gebouw dat bestaat uit een of meer te huur gestelde of verhuurde kamers en gemeenschappelijke ruimtes;
13° meergezinswoningen : constructies of delen van constructies met meer dan twee wooneenheden;
14° onderwijsinstelling : een school, internaat, centrum voor volwassenenonderwijs of voor basiseducatie, centrum voor leerlingenbegeleiding, hogeschool, universiteit of onderzoeksinstelling, gefinancierd, gesubsidieerd of erkend door het Vlaams Ministerie van Onderwijs en Vorming, of gefinancierd, gesubsidieerd of erkend door het Vlaams ministerie van Wetenschap en Innovatie;
15° publiek toegankelijk : een ruimte die openstaat voor het publiek of bedoeld is voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de ruimtes die alleen toegankelijk zijn voor werknemers, alsook van de technische ruimtes en opslagruimtes die niet dienen als archiefruimte, en van de toegangen en deuropeningen, gangen en overlopen en niveauverschillen die uitsluitend naar die ruimtes leiden;
```

### flemish-accessibility-amendment-decree-2011-02-18 p-de98cd00bb1baa7092e650e5 (cited by lk-46125036-5810-48d5-8deb-1a20b7c81d0f, lk-4e5dfa1d-4c29-4abf-b4c6-3c3d384695c7, lk-7c7bdbeb-10ac-41cd-80de-25aa0446e109, lk-8c2908b5-cf76-44a0-81fc-b87386cf5494, lk-c3e90adb-0162-4c09-b9f2-2f4b88af90bc, lk-f03e23be-e943-42f5-9b06-5845831dcaaf)

```text
16° sanitair blok : geheel van sanitaire voorzieningen dat bestaat uit een of meer toiletten of uit een of meer douches;
17° strafinrichting : een constructie om gedetineerden in bewaring te stellen of in hechtenis te nemen;
18° studentengemeenschapshuis : elk gebouw of deel van een gebouw dat door een of meer personen integraal wordt gehuurd en (onder)verhuurd aan een of meer studenten;
19° studentenhuis : elk gebouw of deel van een gebouw waarin een of meer kamers te huur worden gesteld of worden verhuurd aan een of meer studenten, met inbegrip van de gemeenschappelijke ruimtes;
20° technische ruimte : ruimte voor het plaatsen van de apparatuur die noodzakelijk is voor het functioneren van een constructie, waaronder in elk geval een meterruimte, een liftmachineruimte of een stookruimte;
21° toeristische verblijfsaccommodatie : alle gebouwen waar personen, al dan niet om toeristische en eventueel professionele redenen, tijdelijk verblijven zonder dat ze in de bevolkingsregisters ingeschreven zijn;
22° totale publiek toegankelijke oppervlakte : de som van de voor het publiek toegankelijke oppervlaktes van de binnenruimtes, berekend tussen de binnenzijden van de buitenmuren, inclusief de oppervlakte die door de binnenmuren zelf wordt ingenomen, van de hele constructie na eventuele werken, inclusief bijgebouwen;
23° transferzone : de vrije ruimte die nodig is om een zijdelingse of voorwaartse verplaatsing uit te voeren tussen rolstoel enerzijds, en toiletpot, douchezitje of pashokje anderzijds;
24° tussenbordes : een ruimte, vrij van obstakels, niveauverschillen of treden, die gebruikers een rustpunt biedt en rolstoelgebruikers bij hellingen toelaat van richting te veranderen;
25° verbouwen : aanpassingswerken doorvoeren binnen het bestaande bouwvolume van een constructie waarvan de buitenmuren voor ten minste zestig procent behouden worden;
26° vrije en vlakke doorgangsbreedte : een doorgang, gang of toegang, vrij van obstakels, niveauverschillen of treden, die gebruikers toelaat zich zonder hinder in en langs constructies, delen van constructies of buiteninfrastructuren te verplaatsen;
27° vrije en vlakke draairuimte : een ruimte, vrij van obstakels, niveauverschillen of treden, die minstens, na de afwerking en vaste inrichting ervan, een diameter heeft van 150 cm, gemeten buiten het draaivlak van eventuele deuren, poorten of hekjes, en die een rolstoelgebruiker kan benutten om van richting te veranderen;
28° welzijnsinstelling : een organisatie die erkend is door de Vlaamse Gemeenschap en die activiteiten uitoefent op het gebied van het gezin, het maatschappelijk welzijn, het onthaal en de integratie van immigranten, de mindervaliden, de bejaarden, de jeugdbescherming en de sociale hulpverlening aan gedetineerden, met het oog op hun sociale re-integratie, vermeld in artikel 5, § 1, II, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.
```

### flemish-accessibility-decree-2009 p-da6db485e37da0a5fae38768 (context by lk-4e5dfa1d-4c29-4abf-b4c6-3c3d384695c7, lk-7c7bdbeb-10ac-41cd-80de-25aa0446e109, lk-8c2908b5-cf76-44a0-81fc-b87386cf5494, lk-c3e90adb-0162-4c09-b9f2-2f4b88af90bc, lk-f03e23be-e943-42f5-9b06-5845831dcaaf)

```text
HOOFDSTUK II. Toepassingsgebied (... - ...)
```

### flemish-accessibility-amendment-decree-2011-02-18 p-9649990fafb8ffdb2657658a (context by lk-4e5dfa1d-4c29-4abf-b4c6-3c3d384695c7, lk-7c7bdbeb-10ac-41cd-80de-25aa0446e109, lk-c3e90adb-0162-4c09-b9f2-2f4b88af90bc, lk-f03e23be-e943-42f5-9b06-5845831dcaaf)

```text
In artikel 2 van hetzelfde besluit, worden de volgende wijzigingen aangebracht :
1° aan paragraaf 1 worden de woorden « of een meldingsplicht geldt » toegevoegd;
2° in paragraaf 2, gewijzigd bij het besluit van de Vlaamse Regering van 4 december 2009, wordt punt 4 opgeheven.
```

### flemish-accessibility-decree-2009 p-bfb4534860a7539f4c902a30 (context by lk-9cf7ce52-8790-449f-9351-044013058f72)

```text
Artikel 31/1. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Ingevoegd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 26.
Inhoud
Een doucheruimte is pas aangepast als het een vlakke drempelloze ruimte is en als de ruimte voorzien is van een vrije en vlakke draairuimte.
De douchezone moet bovendien een slipvrij oppervlak hebben, dat gelijkloopt met de vloer en dat maximaal twee procent helt.
```

### flemish-accessibility-decree-2009 p-07fe64a6637a6adf5c32b65a (cited by lk-9cf7ce52-8790-449f-9351-044013058f72)

```text
Artikel 32. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 27.
Inhoud
Het toilet, de wastafel en de doucheruimte die ter beschikking staan van de gebruiker van een aangepaste accommodatie, als vermeld in artikel 4, moeten aan de bepalingen van dit hoofdstuk voldoen.
Als de aangepaste accommodatie een vakantiewoning betreft, moet vlak bij de ingang van de vakantiewoning in een aangepaste parkeerplaats worden voorzien, overeenkomstig artikel 27.
```

### flemish-accessibility-decree-2009 p-ed61e8530f5bd640a702a7b3 (context by lk-9cf7ce52-8790-449f-9351-044013058f72)

```text
Afdeling VIII. Bepalingen met betrekking tot afwijkingen en advisering (... - ...)
```

### flemish-accessibility-amendment-decree-2011-02-18 p-932e41df9e6488cd285feb01 (context by lk-9cf7ce52-8790-449f-9351-044013058f72)

```text
In hetzelfde besluit wordt een artikel 31/1 ingevoegd, dat luidt als volgt :
« Art. 31/1. Een doucheruimte is pas aangepast als het een vlakke drempelloze ruimte is en als de ruimte voorzien is van een vrije en vlakke draairuimte.
De douchezone moet bovendien een slipvrij oppervlak hebben, dat gelijkloopt met de vloer en dat maximaal twee procent helt. »
```

### flemish-accessibility-amendment-decree-2011-02-18 p-dd455e29691dbea919391283 (cited by lk-9cf7ce52-8790-449f-9351-044013058f72)

```text
Artikel 32 van hetzelfde besluit wordt vervangen door wat volgt :
Art. 32. Het toilet, de wastafel en de doucheruimte die ter beschikking staan van de gebruiker van een aangepaste accommodatie, als vermeld in artikel 4, moeten aan de bepalingen van dit hoofdstuk voldoen.
Als de aangepaste accommodatie een vakantiewoning betreft, moet vlak bij de ingang van de vakantiewoning in een aangepaste parkeerplaats worden voorzien, overeenkomstig artikel 27.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-5ec41f6331671e215053075f (context by lk-9cf7ce52-8790-449f-9351-044013058f72)

```text
In artikel 33 van hetzelfde besluit wordt de zin « Het advies moet steeds binnen dertig dagen na ontvangst van de adviesvraag, verstuurd zijn. » vervangen als volgt :
De adviezen worden uitgebracht binnen een termijn van 30 dagen, ingaand de dag na deze van ontvangst van de adviesvraag. Indien deze termijn wordt overschreden, kan aan de adviesvereiste voorbij worden gegaan.
```

### flemish-accessibility-decree-2009 p-f06e1162a7e6fdb8df7d8e04 (context by lk-9dcc3186-d579-43aa-b2e5-99e8648be050)

```text
Afdeling VII. Bepalingen met betrekking tot het aangepast karakter van constructies of delen van constructies (... - ...)
```

### flemish-accessibility-amendment-decree-2011-02-18 p-99e80ad55e8e5882f8b41f70 (context by lk-9dcc3186-d579-43aa-b2e5-99e8648be050)

```text
In hoofdstuk III, afdeling VII van hetzelfde besluit worden een artikelen 29/1 en 29/2 ingevoegd, die luiden als volgt :
« Art. 29/1. Bij handelingen aan publiek toegankelijke kleedruimtes of pashokjes moet minstens vier procent van het totale aantal kleedruimtes of pashokjes na de handelingen aan de bepalingen van artikel 12 en van artikelen 22 tot en met 26 voldoen. Ongeacht het totale aantal kleedruimtes of pashokjes na de handelingen moet minstens één kleedruimte of pashokje aan de bepalingen van artikel 12 en van artikelen 22 tot en met 26 voldoen.
Bij aparte kleedruimtes of pashokjes die alleen voor vrouwen of alleen voor mannen bestemd zijn, moet telkens minstens één kleedruimte of pashokje in elke ruimte voldoen aan de bepalingen van artikel 12 en artikelen 22 tot en met 26, tenzij de aangepaste kleedruimte of het aangepaste pashokje, bestemd voor zowel vrouwen als mannen, zich in een zone bevindt die niet gereserveerd is voor mannen dan wel vrouwen.
Als het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden kleedruimtes of pashokjes minder bedraagt dan vier procent van het totale aantal kleedruimtes of pashokjes, beperkt de verplichting van paragraaf 1 zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden kleedruimtes of pashokjes.
Art. 29/2. Bij handelingen aan publiek toegankelijke toiletten moet in elk sanitair blok minstens één toilet voldoen aan de bepalingen van artikel 12, 30, eerste lid en artikel 31, inzonderheid 1° en 2°.
Bij handelingen aan publiek toegankelijke doucheruimtes, moet in elk sanitair blok minstens één douche voldoen aan de bepalingen van artikelen 12, 30, tweede en derde lid, artikel 31, inzonderheid 1° en 3°, en artikel 31/1.
Bij aparte toiletten of doucheruimtes die alleen voor vrouwen of alleen voor mannen bestemd zijn, moet telkens minstens één toilet of doucheruimte in elke zone voldoen aan de bepalingen van artikel 12 en artikelen 30 tot en met 31/1, tenzij het aangepaste toilet of de aangepaste doucheruimte, bestemd voor zowel vrouwen als mannen, zich in een zone bevindt die niet gereserveerd is voor mannen dan wel vrouwen.
```

### flemish-accessibility-decree-2009 p-cca9febd024cd0b9146580a3 (context by lk-a514d3fa-6242-49b9-b932-9462eef38539)

```text
Artikel 5. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 5.
Inhoud
Bij handelingen aan meergezinswoningen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan twee niveaus en minstens zes wooneenheden bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de publieke zijde van de toegangsdeuren tot elke wooneenheid. Voor die gebouwen, die uit verschillende aansluitende delen bestaan, zijn de bepalingen van de verordening die gelden voor de verdiepingen en voor de trappen naar andere niveaus alleen van toepassing op de onderdelen die toegangsdeuren tot wooneenheden op meer dan twee niveaus hebben.
Bij handelingen aan kamerwoningen, studentenhuizen en studentengemeenschapshuizen, waarbij het gebouw toegangsdeuren tot kamers op meer dan twee niveaus en, na de handelingen, minstens twintig kamers bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de publieke zijde van de toegangsdeuren tot elke kamer. Voor die gebouwen, die uit verschillende aansluitende delen bestaan, zijn de bepalingen van de verordening die gelden voor de verdiepingen en voor de trappen naar andere niveaus alleen van toepassing op de onderdelen die toegangsdeuren tot wooneenheden op meer dan twee niveaus hebben.
Bij handelingen aan gezondheidsinstellingen met kamers of wooneenheden, welzijnsinstellingen met kamers of wooneenheden, internaten die verbonden zijn aan onderwijsinstellingen, internaten die onder de bevoegdheid vallen van het Vlaams Agentschap voor Personen met een Handicap of strafinrichtingen, waarbij het gebouw toegangsdeuren tot kamers of wooneenheden op meer dan twee niveaus en, na de handelingen, minstens twintig kamers of wooneenheden bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de toegangsdeuren tot elke kamer of wooneenheid. »
Voor de toepassing van de bepalingen van dit artikel moeten de wooneenheden of kamers van alle gebouwen die één fysiek aansluitend geheel vormen, ondanks eventuele verschillende toegangen, samengeteld worden.
```

### flemish-accessibility-decree-2009 p-2444e9624e1a0c87e4110dee (context by lk-b975175c-0947-4605-a972-0fb8f089dc99)

```text
Artikel 8. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Opgeheven bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 7.
Inhoud
...
```

### flemish-accessibility-decree-2009 p-a3fdeaa6fc535c96101b8f9c (cited by lk-b975175c-0947-4605-a972-0fb8f089dc99)

```text
Artikel 9. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 8.
Inhoud
Als de bestaande toegang tot de publiek toegankelijke delen van een constructie niet voldoet aan de bepalingen van artikel 12 en van artikelen 22 tot en met 25 en als er geen handelingen aan die toegang gepland zijn, moet bij uitbreidings- of verbouwingswerken een toegang tot de publiek toegankelijke delen van de constructie die voldoet aan de bepalingen van artikel 12 en van artikelen 22 tot en met 25, gegarandeerd worden. Onder andere als de geplande handelingen niet raken aan de gevel van de constructie of als het onmogelijk is een ontsluiting naar het openbaar domein te realiseren vanuit het deel waaraan handelingen uitgevoerd worden, kan met toepassing van artikel 33 en artikel 34, § 1, van die verplichting worden afgeweken.
```

### flemish-accessibility-decree-2009 p-90f8705c877880c34acf2e13 (context by lk-b975175c-0947-4605-a972-0fb8f089dc99)

```text
Artikel 10. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 9.
Inhoud
```

### flemish-accessibility-amendment-decree-2011-02-18 p-91f67b2d9e94366d8661bad2 (context by lk-b975175c-0947-4605-a972-0fb8f089dc99)

```text
Artikel 7 en 8 van hetzelfde besluit worden opgeheven.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-1e123ec65e3df0d5c3aa7a6c (cited by lk-b975175c-0947-4605-a972-0fb8f089dc99)

```text
Artikel 9 van hetzelfde besluit wordt vervangen door wat volgt :
« Art. 9. Als de bestaande toegang tot de publiek toegankelijke delen van een constructie niet voldoet aan de bepalingen van artikel 12 en van artikelen 22 tot en met 25 en als er geen handelingen aan die toegang gepland zijn, moet bij uitbreidings- of verbouwingswerken een toegang tot de publiek toegankelijke delen van de constructie die voldoet aan de bepalingen van artikel 12 en van artikelen 22 tot en met 25, gegarandeerd worden. Onder andere als de geplande handelingen niet raken aan de gevel van de constructie of als het onmogelijk is een ontsluiting naar het openbaar domein te realiseren vanuit het deel waaraan handelingen uitgevoerd worden, kan met toepassing van artikel 33 en artikel 34, § 1, van die verplichting worden afgeweken.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-4ca6f487bffb101492a60dd3 (context by lk-b975175c-0947-4605-a972-0fb8f089dc99)

```text
In artikel 10, § 2, van hetzelfde besluit wordt het woord « parkeergelegenheid » telkens vervangen door het woord « parkeervoorziening ».
```

### flemish-accessibility-decree-2009 p-1b34f09dc182689f4435c2bb (context by lk-b975175c-0947-4605-a972-0fb8f089dc99, lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7)

```text
Artikel 35/1. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Ingevoegd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 30.
Inhoud
```

### flemish-accessibility-decree-2009 p-86f1ea86b01b2451b022e817 (cited by lk-b975175c-0947-4605-a972-0fb8f089dc99, lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7)

```text
§ 1. Voor vergunningsaanvragen die ingediend zijn voor 1 januari 2013, zijn, in afwijking van artikel 5, artikelen 15, 16 en artikelen 18 tot en met 26, alleen van toepassing bij handelingen aan meergezinswoningen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan drie niveaus en minstens zes wooneenheden bevat en bij handelingen aan kamerwoningen, studentenhuizen en studentengemeenschapshuizen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan drie niveaus en minstens twintig kamers bevat. Voor de gelijkvloerse verdieping, met uitzondering van trappen naar andere niveaus, blijven de toepassingsvoorwaarden van artikel 5 onverkort gelden.
```

### flemish-accessibility-decree-2009 p-0ddbd4a04389aa4f9f7d576c (context by lk-b975175c-0947-4605-a972-0fb8f089dc99, lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7)

```text
§ 2. Wanneer het vergunningsaanvragen betreft, ingediend voor 1 januari 2013, met betrekking tot handelingen aan gezondheidsinstellingen met kamers of wooneenheden, welzijnsinstellingen met kamers of wooneenheden, internaten die verbonden zijn aan onderwijsinstellingen, internaten die onder de bevoegdheid vallen van het Vlaams Agentschap voor Personen met een Handicap of strafinrichtingen, zijn, in afwijking van artikel 5, artikelen 15, 16 en artikelen 18 tot en met 26, alleen van toepassing als na de handelingen de constructie toegangsdeuren tot wooneenheden bevat op meer dan drie niveaus en minstens twintig kamers bevat. Voor de gelijkvloerse verdieping, met uitzondering van trappen naar andere niveaus, blijven de toepassingsvoorwaarden van artikel 5 onverkort gelden.
```

### flemish-accessibility-decree-2009 p-4e6a34cf6ec23c2011c86144 (context by lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7)

```text
Afdeling IV. Bepalingen met betrekking tot toegangen en deuropeningen (... - ...)
```

### flemish-accessibility-decree-2009 p-7f7a1f926ff3dc7c40f21ce6 (cited by lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7)

```text
Artikel 22. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 17.
Inhoud
```

### flemish-accessibility-decree-2009 p-2ef0e44ff55c68c369ffa050 (context by lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7)

```text
§ 1. Voor toegangen of deuropeningen moet, na afwerking, een vrije doorgangshoogte van minstens 2,09 meter gegarandeerd worden.
```

### flemish-accessibility-decree-2009 p-6d217b58a290960f84f697ce (cited by lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7)

```text
§ 2. De ruwbouwmaten van toegangen of deuropeningen moeten minstens 105 cm breed zijn, zodat na afwerking een vrije en vlakke doorgangsbreedte van minstens 90 cm gegarandeerd wordt.
Voor wat de ruwbouwmaten betreft van toegangsdeuren als vermeld in artikel 5 alinea 1, 2 en 3 kan een minimale breedte van 100 cm volstaan, mits na afwerking een vrije en vlakke doorgangsbreedte van minstens 85 cm gegarandeerd wordt.
```

### flemish-accessibility-decree-2009 p-7ff963a30fc70ab59fab7c1d (context by lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7)

```text
Artikel 23. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 18.
Inhoud
Bij elke draaideur, moet er gezorgd worden voor een alternatieve toegang of deur, die niet draait. Deze verplichting geldt niet bij draaideuren die uitgerust zijn met mechanismen die het gebruik door personen met een handicap garanderen.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-2fa02857e1c67dc59951e200 (context by lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7)

```text
Artikel 6 van hetzelfde besluit wordt vervangen door wat volgt :
« Art. 6. In afwijking van artikelen 3 tot en met 5 en met toepassing van artikelen 33 en 34, § 1, is, bij handelingen aan een publiek toegankelijke verbruiksruimte, namelijk een vertrek of een deel ervan dat bestemd is voor het verbruik van drank of voedsel, die zich over verschillende niveaus uitstrekt, dit besluit alleen van toepassing op de verbruiksruimte op één niveau, op voorwaarde dat op dat niveau dezelfde functies aangeboden worden als op de andere niveaus, zelfs als de totale voor het publiek toegankelijke oppervlakte groter is dan 400 m2. »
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

### flemish-rainwater-decree-2023 p-18a7fac83783015e8050afec (context by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
Artikel 11. ( 02/10/2023 - ... )
Aan de bepalingen van dit besluit kan worden voldaan door de aanleg van afzonderlijke voorzieningen of door de aanleg van collectieve voorzieningen voor verschillende overdekte constructies of verhardingen. Collectieve voorzieningen worden gedimensioneerd op basis van de som van de oppervlakten die erop aangesloten worden. Het geheel van afzonderlijke voorzieningen die onderling uitwisselbaar zijn, wordt beschouwd als collectieve voorziening.
Als de aanvrager ervoor kiest om aan de verplichtingen, opgenomen in dit besluit, gedeeltelijk of volledig collectief te voldoen, wordt dat in de omgevingsvergunningsaanvraag afdoende aangetoond. In de aanvraag wordt bijgevolg duidelijk opgenomen welke oppervlakten al zijn aangesloten op de collectieve voorziening om te garanderen dat er nog voldoende ruimte beschikbaar is. Op basis van de voormelde oplijsting wordt gegarandeerd dat de totale afstroming nog altijd in overeenstemming is met de normen, vermeld in artikel 7, 8 en 9.
Voor elk project met nieuwe of her aan te leggen wegenis is een collectieve infiltratievoorziening verplicht, gedimensioneerd conform artikel 8, §4. Als er om technische redenen geen collectieve infiltratievoorziening kan worden aangelegd, wordt een collectieve buffervoorziening, gedimensioneerd conform artikel 9, aangelegd als de in rekening te brengen afwaterende oppervlakte groter dan of gelijk is aan 1000 vierkante meter. De afwaterende oppervlakte is gelijk aan de aan te sluiten wegverharding vermeerderd met 80 vierkante meter per bebouwbaar perceel binnen het project of per bebouwbaar perceel dat grenst aan het openbaar domein. De verplichtingen op de individuele percelen, vermeld in de artikelen 7, 8 en 9 van dit besluit, blijven van toepassing.
```

### flemish-rainwater-decree-2023 p-e230f7c7fa07d865dd073e3a (cited by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
Artikel 12. ( 02/10/2023 - ... )
Op gemotiveerd verzoek van de vergunningsaanvrager, kan de bevoegde overheid, vermeld in artikel 15 of 52 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van dit besluit als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is.
De bevoegde overheid houdt daarbij rekening met de bepalingen vermeld in titel I van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de uitvoeringsbesluiten ervan, in het bijzonder met de bepalingen vermeld in artikel 1.3.1.1 van het voormelde decreet wat de watertoets betreft.
```

### flemish-rainwater-decree-2023 p-0b10f6680b331fa6ea4ad361 (context by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
Hoofdstuk 5. Wijzigingsbepalingen (... - ...)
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

