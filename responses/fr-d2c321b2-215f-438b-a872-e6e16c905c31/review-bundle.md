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
  "seconds": 12.4,
  "detail": "run by the remote factory executor at b1458f87a8f74cd70e53520dfa0a3565735d1429"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at b1458f87a8f74cd70e53520dfa0a3565735d1429"
 }
]
```

## lk-29bdf983-193c-40df-b0f2-19f0f3b24cde

- inputSha256: `c3c59e0599ac719eecee5823994fc284a7cbbcf185277bc7f3594a54a8420d6a`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018-consolidated-2026-11/p-61ad6382c8ce2c216485d577 (context), brussels-lez-decree-2018-consolidated-2026-11/p-756546e065983f62f9a84f8a (cited), brussels-lez-decree-2018-consolidated-2026-11/p-376702a5e35ed2a1a0106489 (context), brussels-lez-decree-2018-consolidated-2026-11/p-f1f5bee5814e62d1fd64763c (context), brussels-lez-decree-2018-consolidated-2026-11/p-08b48fca1c29a01c1fee4e64 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-7fa82446d7246fa19a251258 (context), brussels-lez-amendment-2026-09-17/p-aebe422b496f183e3712dfc0 (context), brussels-lez-amendment-2026-09-17/p-3c0ca8afe16d6b981922df71 (cited), brussels-lez-amendment-2026-09-17/p-2c4495a53d3f7230d872dda9 (context), brussels-lez-amendment-2026-09-17/p-07cadd71f198a9ebb05dc3a7 (context), brussels-lez-amendment-2026-09-17/p-c3c607b823e188b555f77704 (cited), brussels-lez-amendment-2026-09-17/p-f678d05191f5f7381ef98ead (context)

```json
{"schemaVersion":"1.2.0","id":"lk-29bdf983-193c-40df-b0f2-19f0f3b24cde","kind":"deadline","title":"Brussels LEZ decree of 25 January 2018 art. 8, third and fourth paragraphs: Brussel Fiscaliteit decides on a derogation request within 62 days counted from the seventh day after receipt; without a decision notified within that period the derogation counts as refused","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"Brussel Fiscaliteit spreekt zich uit over de afwijkingsaanvraag binnen een termijn van 62 dagen, te rekenen vanaf de zevende dag volgend op de ontvangst van het verzoek door de voormelde ambtenaar."},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"Het uitblijven van een beslissing betekend binnen deze termijn wordt gelijkgesteld met een weigering van de afwijking."},{"id":"e3","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-08b48fca1c29a01c1fee4e64","quote":"gedaan via de eBox van de geadresseerde wanneer deze heeft ingestemd met de elektronische ontvangst van berichten via de eBox."},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-08b48fca1c29a01c1fee4e64","quote":"(1)<Ingevoegd bij BESL 2026-06-25/04, art. 4, 010; Inwerkingtreding : 15-07-2026>"},{"id":"e5","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"[3 Brussel Fiscaliteit kent afwijkingen toe met betrekking tot de voertuigen opgenomen in artikel 5, § 2, 1° (indien de voertuigen ingeschreven zijn in België), 5°, 6°, en 15° tot en met 18° op basis van de informatie opgenomen in artikel 17, 1° en 5°."},{"id":"e6","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-3c0ca8afe16d6b981922df71","quote":"wordt bepaald door de minister die bevoegd is voor het openbaar Ambt of de minister die bevoegd is voor de Financiën, in uitvoering van artikel 23, § 2, van het voormelde besluit, of bij ontstentenis van dergelijke beslissing, op 1 januari 2027 in uitvoering van artikel 23, § 3, van het voormelde besluit."},{"id":"e7","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-c3c607b823e188b555f77704","quote":"worden de woorden \"Gewestelijke Overheidsdienst Brussel Fiscaliteit\" vervangen door de woorden \"het departement Fiscale Diensten van Atlas.brussels\"."}],"actor":{"text":"Brussel Fiscaliteit.","evidenceIds":["e1"]},"action":{"text":"Decides on the derogation request and notifies the decision within the period.","evidenceIds":["e1","e2"]},"conditions":[{"text":"From 15 July 2026 notifications by Brussel Fiscaliteit go to the eBox of the addressee who has agreed to receive messages electronically through it.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The period does not concern the derogations that Brussel Fiscaliteit grants without a request.","evidenceIds":["e5"]}],"timing":[{"text":"62 days, counted from the seventh day after receipt of the request. No decision notified within that period equals a refusal.","evidenceIds":["e1","e2"]},{"text":"The decree of 17 September 2026 replaces, in art. 1, 2° of the decree, the name 'Gewestelijke Overheidsdienst Brussel Fiscaliteit' by the tax department of Atlas.brussels. It applies on the date set by the competent minister or, without such a decision, on 1 January 2027. The rule itself does not change.","evidenceIds":["e7","e6"]}],"quantities":[{"text":"62 days, starting from the seventh day after receipt.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the decree of the Brussels Government of 25 January 2018 on the low-emission zone, in Dutch (brussels-lez-decree-2018-consolidated-2026-11), text updated to 9 July 2026. The French text of art. 8 was not compared. Whether a minister set an earlier date for the new name of the authority was not established.","The same effect of silence is set by art. 3.2.23 § 1, second paragraph, of the Brussels Air, Climate and Energy Code (record lk-81aea9df-539a-4573-9f86-473fe6a61a75). This record states the rule of the Government decree, which also sets the period for deciding.","Whether the days are calendar days, and how the seventh day is counted, is not stated in art. 8: UNKNOWN.","The request is in record lk-0e109133-60be-467e-acc4-311aaf612c7a and the appeal against a refusal, also a silent one, in lk-d4dc3699-a4ab-494a-83d1-1365660dd1fd.","Split on 25 December 2026 from lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee; this record states only the decision period and the refusal by silence.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"verifiedOn":"2026-12-25","entryIntoForce":{"status":"UNKNOWN","note":"The quoted paragraphs of art. 8 carry no amendment mark; their start date was not established. The eBox rule applies from 15 July 2026 per the Justel note."}},"relationships":[{"type":"SPLIT_FROM","target":"lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee","evidenceIds":["e1"],"note":"Atomic successor: the decision period and the refusal by silence."}]}
```

## lk-795a4740-e72d-4e6d-9140-d53c55624b16

- inputSha256: `88433e5e012cf15d9a82849576dec02d45fb51a4da14e9bd3e340887d8e02c84`
- dependencyDigests: `{"lk-67c6cd40-fa67-4f18-96ce-bde1be3473f1": "cc8a75ac4b97b6a0c6bf9b175c2b9c5c2a56562fc9e03c774feab51cc8085879", "lk-fe8d191a-c7a9-4b84-8dc0-a61d20e0956e": "42d7049e976b225f6fb4ac066576e8652929b5f2412c7b01275b9dca8e7779b7"}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-c14af0b5baa6e098ed6a4a52 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-e0bcf817923ee73e712d3411 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-e52bb8dc05982b3ed862156e (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-d85ece0e0894d4c2608dbede (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-11d433fa985feb906a92b875 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-ba9119d9bf65fb46f2f5540a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-795a4740-e72d-4e6d-9140-d53c55624b16","kind":"financial","title":"Brussels Planning Code art. 305 § 2 (in force since 1 August 2014, amended with effect from 1 September 2019): if the restoration or the conformity works are not carried out within the period set under § 1, or where applicable the period set by the sanctioning official under art. 313/5 § 1, first paragraph, 2°, the college of mayor and aldermen or the delegated official may have the works carried out ex officio at the expense of the defaulting party, may sell, remove, store or destroy the resulting materials, and the offender must repay all costs less the sale price of the materials; repayment is claimed by registered letter and, if the debtor defaults, a Government-designated official may issue an enforceable writ (dwangbevel)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e0bcf817923ee73e712d3411","quote":"§ 2. Indien het herstel in de oorspronkelijke staat of de werken om de plaats in overeenstemming te brengen met de vergunning niet zijn uitgevoerd binnen de termijn vastgesteld in toepassing van § 1 of in voorkomend geval van artikel 313/5, [2 § 1,]2 eerste lid, 2°, dan kan het college van burgemeester en schepenen of de gemachtigde ambtenaar van ambtswege de werken laten uitvoeren, ten laste van de in gebreke blijvende partij."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e0bcf817923ee73e712d3411","quote":"Het college van burgemeester en schepenen en de gemachtigde ambtenaar hebben het recht materialen en voorwerpen te verkopen die voortkomen uit het herstel in de oorspronkelijke staat of de werken om de plaats in overeenstemming te brengen met de vergunning, deze te vervoeren, op te slaan of te vernietigen op een plaats die zij hiervoor bepalen."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e0bcf817923ee73e712d3411","quote":"De overtreder is verplicht alle kosten voor de uitvoering terug te betalen na aftrek van de verkoopprijs van de materialen en voorwerpen. De terugbetaling van de bedragen die de overtreder aan het Bestuur verschuldigd is, wordt gevorderd op initiatief van het Bestuur bij een ter post aangetekend schrijven."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e0bcf817923ee73e712d3411","quote":"Indien de schuldenaar in gebreke blijft voor de betaling van de kosten kan een door de Regering aangestelde ambtenaar een dwangbevel uitvaardigen. Het uitgevaardigde dwangbevel wordt geviseerd en uitvoerbaar gesteld door de voormelde ambtenaar."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-11d433fa985feb906a92b875","quote":"2° de uitspraak van zijn beslissing opschorten tot na het verstrijken van een termijn die hij zelf vaststelt, waarbij deze termijn door de overtreder benut dient te worden, hetzij om een einde te maken aan het misdrijf indien er handelingen of werken werden uitgevoerd zonder stedenbouwkundige vergunning door de plaats volledig te herstellen in de oorspronkelijke staat indien de toestand geen stedenbouwkundige vergunning vereist, hetzij om een volledig aanvraagdossier voor een stedenbouwkundige vergunning in te dienen bij de bevoegde overheid; bij het verstrijken van de vastgestelde termijn hervat de sanctionerende ambtenaar de procedure;"},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e0bcf817923ee73e712d3411","quote":"(1)<ORD 2014-04-03/22, art. 15, 016; Inwerkingtreding : 01-08-2014>"},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e0bcf817923ee73e712d3411","quote":"(2)<ORD 2017-11-30/19, art. 221, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"The college of mayor and aldermen or the delegated official (power to act ex officio); the defaulting party or offender (duty to repay the costs).","evidenceIds":["e1","e3"]},"action":{"text":"The authority may have the restoration or conformity works carried out ex officio at the expense of the defaulting party; the offender must repay all costs of execution less the sale price of the materials and objects. The college and the delegated official may also sell, transport, store or destroy the materials and objects resulting from the works at a place they choose.","evidenceIds":["e1","e3","e2"]},"conditions":[{"text":"The restoration or conformity works were not carried out within the period set under § 1, or where applicable within the period set by the sanctioning official under art. 313/5 § 1, first paragraph, 2° (suspension of the decision to let the offender restore the site or file a complete permit application).","evidenceIds":["e1","e5"]}],"timing":[{"text":"Repayment is claimed on the administration's initiative by registered letter; if the debtor defaults, a Government-designated official may issue a writ of execution, endorsed and declared enforceable by that official.","evidenceIds":["e3","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","The reference to art. 313/5 '§ 1,' was inserted by ORD 2017-11-30/19, art. 221 (in force 1 September 2019, e7). Art. 312 (read in passage p-c67cbe411a37c5072b3b8784, not part of the evidence) secures by a legal mortgage the claim that arises when the college or the delegated official has to provide for the execution of the judgment ('tenuitvoerlegging van het vonnis') because the offender defaults. It does not name the costs of ex officio execution under art. 305 § 2; whether the mortgage also covers those costs is UNKNOWN. The restoration and conformity duties of § 1 are separate records of the same split.","Split on 16 December 2026 from the compound record lk-91dc686e-466d-4842-9c87-c2922329fdaf; this record states the authority's ex officio execution and the recovery of its costs under art. 305 § 2. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","legalValidity":{"verifiedOn":"2026-12-16","entryIntoForce":{"status":"KNOWN","value":"2014-08-01","evidenceIds":["e6"],"note":"Art. 305 replaced by ORD 2014-04-03/22, art. 15, per the Justel note."},"intervals":[{"from":"2019-09-01","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"AMENDMENT","evidenceIds":["e7"]}]},"relationships":[{"type":"SPLIT_FROM","target":"lk-91dc686e-466d-4842-9c87-c2922329fdaf","evidenceIds":["e1"],"note":"Atomic successor: art. 305 § 2 (ex officio execution and cost recovery)."},{"type":"DEPENDS_ON","target":"lk-67c6cd40-fa67-4f18-96ce-bde1be3473f1","evidenceIds":["e1"],"note":"Ex officio execution follows a restoration not carried out within the period set under § 1."},{"type":"DEPENDS_ON","target":"lk-fe8d191a-c7a9-4b84-8dc0-a61d20e0956e","evidenceIds":["e1"],"note":"Ex officio execution follows conformity works not carried out within the period set under § 1."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-lez-decree-2018-consolidated-2026-11 p-61ad6382c8ce2c216485d577 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 7. De in artikel 3.2.16 § 2, 3e lid van het Wetboek bedoelde contractuele of statutaire ambtenaar zijn de ambtenaren die deel uitmaken van de directie inkohiering van Brussel Fiscaliteit.
Deze personen moeten de in artikel 3.2.19 van het Wetboek bedoelde eed hebben afgelegd in de handen van de Directeur-generaal van Gewestelijke Overheidsdienst Brussel Fiscaliteit.
Afdeling 2. - Afwijkingen
```

### brussels-lez-decree-2018-consolidated-2026-11 p-756546e065983f62f9a84f8a (cited by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 8.Elke aanvraag tot afwijking [3 met betrekking tot een voertuig opgenomen in artikel 5, § 2, 1° (indien het voertuig niet ingeschreven is in België), 2°[4 2° /1,]4 , 3°, 4° en 7° tot en met 14°]3 dient vooraf aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier.
De bewijsstukken van de afwijkingsaanvraag worden bij het formulier gevoegd.
Brussel Fiscaliteit spreekt zich uit over de afwijkingsaanvraag binnen een termijn van 62 dagen, te rekenen vanaf de zevende dag volgend op de ontvangst van het verzoek door de voormelde ambtenaar.
Het uitblijven van een beslissing betekend binnen deze termijn wordt gelijkgesteld met een weigering van de afwijking.
Zolang geen definitieve beslissing werd genomen door Brussel Fiscaliteit omtrent de aanvraag tot afwijking, kan een boete zoals bedoeld in artikel 3.4.1/1 van het Wetboek worden opgelopen.
In geval van weigering, eventueel stilzwijgend, kan de aanvrager schriftelijk beroep instellen bij de Directeur-generaal van Brussel Fiscaliteit zoals bepaald in artikel 3.2.23 § 1, 2de alinea van het Wetboek. Dit beroep moet ingesteld worden binnen een termijn van 30 dagen te rekenen vanaf de zevende dag volgend op de beslissing van weigering tot afwijking bedoeld in artikel 3.2.16, § 2.
De afwijking is geldig voor zover de aanvrager blijft voldoen aan de voorwaarden, en dit gedurende [2 vijf]2 jaar volgend op de datum van toekenning.
De aanvraag om de afwijking te verlengen, moet minstens drie maanden vóór het verstrijken van de afwijking ingediend worden volgens dezelfde procedure.
De aanvrager brengt Brussel Fiscaliteit onverwijld op de hoogte indien hij niet langer voldoet aan de voorwaarden van de afwijking.
[3 Brussel Fiscaliteit kent afwijkingen toe met betrekking tot de voertuigen opgenomen in artikel 5, § 2, 1° (indien de voertuigen ingeschreven zijn in België), 5°, 6°, en 15° tot en met 18° op basis van de informatie opgenomen in artikel 17, 1° en 5°. Brussel Fiscaliteit publiceert de afwijkingen op zijn website.]3
In geval van fraude met betrekking tot de afwijking legt een ambtenaar aangesteld krachtens artikel 3.2.19, § 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek.
----------
(1)<BESL 2020-05-20/07, art. 2, 004; Inwerkingtreding : 28-05-2020>
(2)<BESL 2020-12-17/21, art. 3, 005; Inwerkingtreding : 08-01-2021>
(3)<BESL 2022-06-30/02, art. 5, 008; Inwerkingtreding : 11-07-2022>
(4)<BESL 2024-03-14/05, art. 5, 009; Inwerkingtreding : 05-04-2024>
Afdeling 3. - Registratie
```

### brussels-lez-decree-2018-consolidated-2026-11 p-376702a5e35ed2a1a0106489 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 9.In uitvoering van artikel 3.2.16 van het Wetboek is de registratie bij Brussel Fiscaliteit verplicht voor voertuigen met een buitenlandse nummerplaat [5 ...]5.
Deze registratie gebeurt op basis van de volgende documenten:
1° Het inschrijvingsbewijs;
2° [1 ...]1
3° Elk ander document dat informatie bevat om de juistheid van de meegedeelde gegevens te controleren.
[1 [4 Elke registratie dient, voordat het betrokken voertuig in de lage-emissiezone rijdt, aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. Indien de bestuurder in de onmogelijkheid was om zich vooraf te registreren, kan de registratie, nog worden aangevraagd uiterlijk de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse.]4.
De hiervoor vermelde documenten moeten bij het registratieformulier worden gevoegd.
De registratie is geldig voor zover de nummerplaat van het voertuig niet wijzigt en dit gedurende [3 vijf]3 jaar.
De registratie van de in het buitenland ingeschreven voertuigen is niet verplicht voor de nummerplaten ingeschreven in landen waarvan Brussel Fiscaliteit beschikt over de informatie die noodzakelijk is om de toegangscriteria te controleren, met name in het kader van internationale akkoorden. Deze landen worden aangeduid in het informaticaportaal van de aanvragen tot registratie.
Indien de in het kader van de registratie verstrekte informatie onjuist/onvolledig is legt een ambtenaar aangesteld krachtens artikel 3.2.19, § 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek.
----------
(1)<BESL 2019-12-12/22, art. 3, 003; Inwerkingtreding : 01-01-2020>
(2)<BESL 2020-05-20/07, art. 3, 004; Inwerkingtreding : 28-05-2020>
(3)<BESL 2021-09-22/07, art. 1, 007; Inwerkingtreding : 14-10-2021>
(4)<BESL 2024-03-14/05, art. 6,b, 009; Inwerkingtreding : 26-03-2024>
(5)<BESL 2024-03-14/05, art. 6,a, 009; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 4. - Controle
Afdeling 1. - Aangeduiding van de personeelsleden
```

### brussels-lez-decree-2018-consolidated-2026-11 p-f1f5bee5814e62d1fd64763c (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 14/1. [1 Elk statutair of contractueel personeelslid van Brussel Fiscaliteit kan de verschijning in persoon verzekeren in naam van het Brussels Hoofdstedelijk Gewest in het kader van:
1) betwistingen met betrekking tot de toepassing van de bepalingen van het Wetboek en dit besluit;
2) betwistingen met betrekking tot de dwangbevelen uitgevaardigd door het bevoegd personeelslid;
3) betwistingen met betrekking tot de uitvoering van door het bevoegd personeelslid uitgevaardigde dwangbevelen.
Het Brussels Hoofdstedelijk Gewest neemt de volledige aansprakelijkheid op zich van de in dit kader door deze personeelsleden uitgevoerde handelingen.]1
----------
(1)<Ingevoegd bij BESL 2020-12-17/21, art. 4, 005; Inwerkingtreding : 08-01-2021>
Hoofdstuk 5/1. [1 - Gebruik van de eBox]1
----------
(1)<Ingevoegd bij BESL 2026-06-25/04, art. 4, 010; Inwerkingtreding : 15-07-2026>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-08b48fca1c29a01c1fee4e64 (cited by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 14/2. [1 Voor de toepassing van dit artikel wordt onder "eBox" verstaan de dienst bedoeld in artikel 2, 3°, van de wet van 27 februari 2019 inzake de elektronische uitwisseling van berichten via de eBox.
Onverminderd de modaliteiten bedoeld in artikel 6, § 4, voor de uitreiking van LEZ-dagpassen, worden de kennisgevingen van Brussel Fiscaliteit, waarnaar in dit besluit wordt verwezen of ter uitvoering van de artikelen 3.2.16 tot en met 3.2.26 en 3.4.1/1 van het Wetboek, gedaan via de eBox van de geadresseerde wanneer deze heeft ingestemd met de elektronische ontvangst van berichten via de eBox.
Kennisgevingen via de eBox hebben dezelfde rechtsgevolgen als niet-elektronische kennisgevingen.
Kennisgevingen via de eBox eindigen wanneer de geadresseerde zijn toestemming voor de elektronische ontvangst van berichten via de eBox intrekt of wanneer zijn eBox wordt gedeactiveerd met toepassing van artikel 6, vijfde lid, van wet van 27 februari 2019 inzake de elektronische uitwisseling van berichten via de eBox.]1
----------
(1)<Ingevoegd bij BESL 2026-06-25/04, art. 4, 010; Inwerkingtreding : 15-07-2026>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-7fa82446d7246fa19a251258 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 14/2 TOEKOMSTIG RECHT.
[1 Voor de toepassing van dit artikel wordt onder "eBox" verstaan de dienst bedoeld in artikel 2, 3°, van de wet van 27 februari 2019 inzake de elektronische uitwisseling van berichten via de eBox.
Onverminderd de modaliteiten bedoeld in artikel 6, § 4, voor de uitreiking van LEZ-dagpassen, worden de kennisgevingen van Brussel Fiscaliteit, waarnaar in dit besluit wordt verwezen of ter uitvoering van de artikelen 3.2.16 tot en met 3.2.26 en 3.4.1/1 van het Wetboek, gedaan via de eBox van de geadresseerde wanneer deze heeft ingestemd met de elektronische ontvangst van berichten via de eBox.
[2 Wanneer een bepaling waarnaar in dit besluit of in de artikelen 3.2.16 tot en met 3.2.26 en 3.4.1/1 van het Wetboek wordt verwezen, vereist dat een aangetekende postzending of een aangetekende brief per post wordt verzonden, voert de fiscale administratie de aangetekende zending uitsluitend uit door middel van een elektronische aangetekende zending via de eBox van de geadresseerde onder dezelfde voorwaarden als die waarnaar in het tweede lid wordt verwezen.]2
Kennisgevingen via de eBox hebben dezelfde rechtsgevolgen als niet-elektronische kennisgevingen.
Kennisgevingen via de eBox eindigen wanneer de geadresseerde zijn toestemming voor de elektronische ontvangst van berichten via de eBox intrekt of wanneer zijn eBox wordt gedeactiveerd met toepassing van artikel 6, vijfde lid, van wet van 27 februari 2019 inzake de elektronische uitwisseling van berichten via de eBox.]1
----------
(1)<Ingevoegd bij BESL 2026-06-25/04, art. 4, 010; Inwerkingtreding : 15-07-2026>
(2)<BESL 2026-06-25/04, art. 4,L3, 010; Inwerkingtreding : onbepaald >
HOOFDSTUK 6. - Privéleven en persoonsgegevens
Afdeling 1. - Betrokken partijen
```

### brussels-lez-amendment-2026-09-17 p-aebe422b496f183e3712dfc0 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 47. In de artikelen 1 en 2 van het besluit van de Brusselse Hoofdstedelijke Regering van 20 maart 2025 tot aanwijzing van de ambtenaren bevoegd voor de inning en de invordering van bepaalde bedragen, gewijzigd bij het besluit van 7 mei 2026, worden de woorden "de Gewestelijke Overheidsdienst Brussel Fiscaliteit" telkens vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
HOOFDSTUK 36. - Slotbepalingen
```

### brussels-lez-amendment-2026-09-17 p-3c0ca8afe16d6b981922df71 (cited by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 48. Dit besluit treedt, met uitzondering van de artikelen 11, 14 en 20, in werking op de datum van integratie van de opdrachten bedoeld in artikel 8 van het besluit van de Brusselse Hoofdstedelijke Regering van 9 juli 2026 tot oprichting van een regionale ondersteunende dienst Atlas.brussels binnen het departement Fiscale Diensten van Atlas.brussels, die wordt bepaald door de minister die bevoegd is voor het openbaar Ambt of de minister die bevoegd is voor de Financiën, in uitvoering van artikel 23, § 2, van het voormelde besluit, of bij ontstentenis van dergelijke beslissing, op 1 januari 2027 in uitvoering van artikel 23, § 3, van het voormelde besluit.
```

### brussels-lez-amendment-2026-09-17 p-2c4495a53d3f7230d872dda9 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 49. De minister bevoegd voor het Openbaar Ambt en de minister bevoegd voor de Financiën zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### brussels-lez-amendment-2026-09-17 p-07cadd71f198a9ebb05dc3a7 (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 28. In de artikelen 1, 2, 3, gewijzigd bij het besluit van 13 september 2018, 4, gewijzigd bij het besluit van 13 september 2018, 5, 6, gewijzigd bij het besluit van 7 mei 2026, 7, gewijzigd bij het besluit van 7 mei 2026, 8, 9, 10, 11 en 12 van het besluit van de Brusselse Hoofdstedelijke Regering van 30 november 2017 inzake de aanstelling van ambtenaren in het kader van de overname van de dienst onroerende voorheffing op 1 januari 2018 worden de woorden "de Gewestelijke Overheidsdienst Brussel Fiscaliteit" telkens vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
HOOFDSTUK 21. - Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone
```

### brussels-lez-amendment-2026-09-17 p-c3c607b823e188b555f77704 (cited by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 29. In artikel 1, 2°, van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone worden de woorden "Gewestelijke Overheidsdienst Brussel Fiscaliteit" vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
```

### brussels-lez-amendment-2026-09-17 p-f678d05191f5f7381ef98ead (context by lk-29bdf983-193c-40df-b0f2-19f0f3b24cde)

```text
Art. 30. In artikel 7, tweede lid, van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° in de Franse versie worden de woorden "du Service public régional" vervangen door de woorden "de";
2° in de Nederlandse versie worden de woorden "Gewestelijke Overheidsdienst" opgeheven.
HOOFDSTUK 22. - Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 22 februari 2018 tot uitvoering van de ordonnantie van 23 november 2017 houdende wetgevende aanpassingen met het oog op de overname van de dienst onroerende voorheffing door het Brussels Hoofdstedelijk Gewest
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-c14af0b5baa6e098ed6a4a52 (context by lk-795a4740-e72d-4e6d-9140-d53c55624b16)

```text
Art. 304.
<Opgeheven bij ORD 2014-04-03/22, art. 14, 016; Inwerkingtreding : 01-08-2014>
Afdeling IV. - Ambtshalve uitvoering.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-e0bcf817923ee73e712d3411 (cited by lk-795a4740-e72d-4e6d-9140-d53c55624b16)

```text
Art. 305.[1 § 1. Bij het verstrijken van de geldigheidsduur van de stedenbouwkundige vergunningen bedoeld in artikel 102 of wanneer de aan een voorafgaande stedenbouwkundige vergunning onderworpen handelingen of werken zonder vergunning zijn uitgevoerd, dient de verantwoordelijke persoon die de plaats niet in haar oorspronkelijke staat hersteld heeft dit alsnog te doen op eenvoudig verzoek van het college van burgemeester en schepenen of van de gemachtigde ambtenaar binnen de termijn die zij hiervoor vaststellen. Alvorens dit verzoek bekend te maken, licht het college of de gemachtigde ambtenaar de betrokken persoon in betreffende zijn intentie, door hem te verzoeken om binnen de maand zijn opmerkingen bij een ter post aangetekende brief bekend te maken.
De vergunninghouder die werken heeft uitgevoerd die niet beantwoorden aan de vergunning die hem werd uitgereikt, dient de werken om de plaats in overeenstemming te brengen met de vergunning uit te voeren op eenvoudig verzoek van het college van burgemeester en schepenen of van de gemachtigde ambtenaar binnen de termijn die zij hiervoor vaststellen. Alvorens dit verzoek bekend te maken, licht het college of de gemachtigde ambtenaar de betrokken persoon in betreffende zijn intentie, door hem te verzoeken om binnen de maand zijn opmerkingen bij een ter post aangetekende brief bekend te maken.
§ 2. Indien het herstel in de oorspronkelijke staat of de werken om de plaats in overeenstemming te brengen met de vergunning niet zijn uitgevoerd binnen de termijn vastgesteld in toepassing van § 1 of in voorkomend geval van artikel 313/5, [2 § 1,]2 eerste lid, 2°, dan kan het college van burgemeester en schepenen of de gemachtigde ambtenaar van ambtswege de werken laten uitvoeren, ten laste van de in gebreke blijvende partij.
Het college van burgemeester en schepenen en de gemachtigde ambtenaar hebben het recht materialen en voorwerpen te verkopen die voortkomen uit het herstel in de oorspronkelijke staat of de werken om de plaats in overeenstemming te brengen met de vergunning, deze te vervoeren, op te slaan of te vernietigen op een plaats die zij hiervoor bepalen.
De overtreder is verplicht alle kosten voor de uitvoering terug te betalen na aftrek van de verkoopprijs van de materialen en voorwerpen. De terugbetaling van de bedragen die de overtreder aan het Bestuur verschuldigd is, wordt gevorderd op initiatief van het Bestuur bij een ter post aangetekend schrijven.
Indien de schuldenaar in gebreke blijft voor de betaling van de kosten kan een door de Regering aangestelde ambtenaar een dwangbevel uitvaardigen. Het uitgevaardigde dwangbevel wordt geviseerd en uitvoerbaar gesteld door de voormelde ambtenaar.]1
----------
(1)<ORD 2014-04-03/22, art. 15, 016; Inwerkingtreding : 01-08-2014>
(2)<ORD 2017-11-30/19, art. 221, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK II. - Strafbepalingen.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-e52bb8dc05982b3ed862156e (context by lk-795a4740-e72d-4e6d-9140-d53c55624b16)

```text
Art. 306.Met een gevangenisstraf [1 van acht dagen tot een jaar en een geldboete van 100 tot 25.000 euro]1 of met één van deze straffen alleen worden gestraft, zij die één van de bij artikel 300 bepaalde misdrijven hebben begaan.
De straffen zijn echter een gevangenisstraf [1 van vijftien dagen tot twee jaar gevangenisstraf en een geldboete van 500 tot 50.000 euro]1 , of één van deze straffen alleen, indien de schuldigen aan de in het artikel 300 omschreven misdrijven, personen zijn die wegens hun beroep of activiteit onroerende goederen kopen, verkavelen, te koop of te huur stellen, verkopen of verhuren, bouwen of vaste of verplaatsbare inrichtingen opstellen. Hetzelfde geldt voor degenen die bij die verrichtingen als tussenpersoon optreden.
De misdrijven begaan bij het gebruik van een grond voor het opstellen van een vaste of verplaatsbare inrichting, kunnen ten laste worden gelegd van degene die ze heeft opgesteld, alsook van de eigenaar die de opstelling heeft toegestaan of gedoogd.
Alle bepalingen van het eerste boek van het Strafwetboek, met inbegrip van hoofdstuk VII en van artikel 85, zijn van toepassing op bovenbedoelde misdrijven evenals op die welke [2 in artikel 300]2 zijn omschreven. (666)
----------
(1)<ORD 2014-04-03/22, art. 16, 016; Inwerkingtreding : 01-08-2014>
(2)<ORD 2017-11-30/19, art. 222, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-d85ece0e0894d4c2608dbede (context by lk-795a4740-e72d-4e6d-9140-d53c55624b16)

```text
Art. 313/4.[1 § 1. Na ontvangst van de in artikel 300/1, derde lid, bedoelde beslissing van de Procureur des Konings of bij het verstrijken van de termijn die hierin is vastgesteld, kan de sanctionerende ambtenaar de procedure voor de administratieve geldboete instellen.
§ 2. [2 Na zijn beslissing om de procedure voor de administratieve geldboete in te stellen, maakt de sanctionerende ambtenaar zijn beslissing bekend, hetzij aan het college van burgemeester en schepenen van de gemeente op wier grondgebied het goed waarvoor een overtreding is vastgesteld gelegen is, hetzij aan de gemachtigde ambtenaar, afhankelijk van het feit of de eerste dan wel de tweede in dit geval de bevoegde autoriteit is voor het afleveren van een stedenbouwkundige vergunning. Tegelijkertijd informeert hij ook de overtreder.
Het bevoegde college van burgemeester en schepenen of de gemachtigde ambtenaar beschikt over een termijn van dertig dagen, te tellen vanaf de ontvangst van de in het eerste lid bedoelde kennisgeving, om de sanctionerende ambtenaar kennis te geven van zijn beslissing om met de overtreder een verzoeningspoging te ondernemen. Indien de sanctionerende ambtenaar binnen de voornoemde termijn geen dergelijke kennisgeving ontvangt, wordt de procedure voortgezet.
Indien door de bevoegde autoriteit beslist wordt tot een verzoeningspoging overeenkomstig het tweede lid, wordt de procedure voor de administratieve boete opgeschort, tot de kennisgeving, aan de sanctionerende ambtenaar en aan de overtreder, van de beslissing van het bevoegde college of de gemachtigde ambtenaar waarin ofwel wordt vastgesteld dat de verzoening mislukt is of dat een akkoord bereikt is met de overtreder. Indien de sanctionerende ambtenaar echter geen kennisgeving ontvangt van de voornoemde beslissing binnen negentig dagen, te tellen vanaf de ontvangst door de sanctionerende ambtenaar van de beslissing om een verzoeningspoging te ondernemen, wordt de procedure voortgezet.
De verzoening betreft de verwezenlijking, door de overtreder en binnen een welbepaalde termijn, van de werken die nodig zijn om een einde te stellen aan de overtreding. Ze kan ook de indiening inhouden van een volledige en ontvankelijke aanvraag tot stedenbouwkundige vergunning binnen een door de bevoegde autoriteit bepaalde termijn die evenwel niet langer mag zijn dan zes maanden, of een jaar, als het om een beschermd goed gaat. In dat geval, dienen de aard van de uit te voeren werken en de termijn voor de uitvoering en afwerking ervan in de vergunning opgegeven te worden. De termijn voor de voltooiing van de werken moet in verhouding staan tot de uit te voeren aanpassingen zonder evenwel de duur van een jaar te kunnen overschrijden, te tellen vanaf de kennisgeving van de vergunning gericht op het laten ophouden van de overtredingen. De procedure van de administratieve boete wordt opgeschort voor de hele duur van de hierboven opgegeven termijn maar gaat opnieuw lopen indien de overtreder een van de termijnen die in de vergunning worden opgelegd niet zou naleven.
Wanneer de verzoening geslaagd is en de in dat kader overeengekomen werken verwezenlijkt werden, wordt een proces-verbaal opgesteld inzake het niet langer bestaan van de overtreding overeenkomstig artikel 300/2 en wordt de procedure voor de administratieve boete stopgezet door de sanctionerende ambtenaar die de overtreder kan oproepen om gehoord te worden voorafgaand aan het nemen van een beslissing overeenkomstig artikel 313/5, § 1, 6°.
In alle andere gevallen, wordt de procedure voor de administratieve boete hervat.]2
§ 3. [2 Na de fase van de in § 2 bedoelde verzoening, maar vóór hij een beslissing neemt, deelt de sanctionerende ambtenaar de overtreder bij aangetekende brief met ontvangstbewijs mee dat de tegen hem ingestelde procedure wordt hervat. De aangetekende brief van de sanctionerende ambtenaar somt de betreffende misdrijven en de gelopen risico's op, nodigt de overtreder uit om middelen tot zijn verdediging aan te voeren en preciseert dat hij kan vragen om gehoord te worden.]2 Deze middelen ter verdediging moeten binnen dertig dagen na ontvangst [2 van de aangetekende brief van de sanctionerende ambtenaar]2 bekendgemaakt worden [2 ...]2. In dat geval wordt de overtreder opgeroepen om door de sanctionerende ambtenaar te worden gehoord.
Wanneer hij de overtreder de in het eerste lid bedoelde brief stuurt, zendt de sanctionerende ambtenaar tegelijkertijd een kopie ervan per aangetekende brief met ontvangstbevestiging aan het college van burgemeester en schepenen van de gemeente op wier grondgebied het goed waarvoor een overtreding is vastgesteld is gelegen.]1
[2 Indien de overtreder vraagt om gehoord te worden zal de in artikel 313/5, § 2 bedoelde termijn met vijftien dagen verlengd worden.]2
----------
(1)<Ingevoegd bij ORD 2014-04-03/22, art. 18, 016; Inwerkingtreding : 01-08-2014>
(2)<ORD 2017-11-30/19, art. 225, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-11d433fa985feb906a92b875 (cited by lk-795a4740-e72d-4e6d-9140-d53c55624b16)

```text
Art. 313/5.[1 § 1. De sanctionerende ambtenaar kan al naar gelang van de omstandigheden :
1° een administratieve geldboete opleggen uit hoofde van het gepleegde misdrijf;
2° de uitspraak van zijn beslissing opschorten tot na het verstrijken van een termijn die hij zelf vaststelt, waarbij deze termijn door de overtreder benut dient te worden, hetzij om een einde te maken aan het misdrijf indien er handelingen of werken werden uitgevoerd zonder stedenbouwkundige vergunning door de plaats volledig te herstellen in de oorspronkelijke staat indien de toestand geen stedenbouwkundige vergunning vereist, hetzij om een volledig aanvraagdossier voor een stedenbouwkundige vergunning in te dienen bij de bevoegde overheid; bij het verstrijken van de vastgestelde termijn hervat de sanctionerende ambtenaar de procedure;
3° de uitspraak van zijn beslissing opschorten als de bevoegde overheid een stedenbouwkundige vergunning heeft uitgereikt, en dit tot de termijnen verstrijken die deze laatste vermeldt voor het aanvatten van de vergunde werken enerzijds en deze te voltooien anderzijds; bij het verstrijken van deze termijnen hervat de sanctionerende ambtenaar de procedure;
4° [2 een administratieve geldboete opleggen met een onderscheid tussen het deel van het boetebedrag dat betaald dient te worden overeenkomstig artikel 313/6 en de delen van de boete die slechts verschuldigd zijn als de overtreder geen of geen volledig einde maakt aan het misdrijf, hetzij bij het verstrijken van de termijnen opgelegd overeenkomstig het 2°, hetzij bij het verstrijken van de termijnen bepaald in de stedenbouwkundige vergunning overeenkomstig het 3°. Het bepalen van de bedragen van de eventuele achtereenvolgende gedeelten van de boete, verbonden met de verschillende opgelegde termijnen, zal rekening kunnen houden met de al uitgevoerde handelingen en werken met het oog op het beëindigen van de overtreding;]2
5° beslissen dat geen administratieve geldboete moet worden opgelegd omdat het misdrijf niet rechtsgeldig is aangetoond of om uitzonderlijke, behoorlijk gemotiveerde redenen van de overtreder;
6° beslissen, indien er gedurende de procedure een eind gemaakt werd aan de overtreding, om een administratieve geldboete op te leggen, die vastgelegd is op een bedrag dat rekening houdt met deze stopzetting van het misdrijf [2 die is vastgesteld overeenkomstig artikel 300/2]2.
De sanctionerende ambtenaar kan, in alle gevallen, verzachtende omstandigheden in overweging nemen waardoor het bedrag van de administratieve geldboete verlaagd kan worden, indien nodig onder de minima die vastgelegd werden in de artikelen 313/1 en 313/2.
[2 In alle gevallen, kan de sanctionerende ambtenaar beslissen dat zijn beslissing tot oplegging van een administratieve boete niet of slechts gedeeltelijk zal worden ten uitvoer gelegd gedurende een referentieperiode van minstens één jaar en maximaal drie jaar vanaf de datum van kennisgeving van zijn beslissing. Het uitstel wordt van rechtswege herroepen ingeval gedurende de referentieperiode een nieuwe inbreuk begaan wordt die de toepassing meebrengt van een administratieve boete van een hoger niveau dan de administratieve boete die tevoren gepaard ging met uitstel. De gemachtigde ambtenaar kan beslissen om het uitstel te herroepen ingeval gedurende de referentieperiode een nieuwe inbreuk begaan is die de toepassing meebrengt van een administratieve boete van een gelijk of een lager niveau dan de administratieve boete die tevoren gepaard ging met uitstel. De administratieve boete die uitvoerbaar wordt als gevolg van de herroeping van het uitstel, wordt zonder beperking samengevoegd met die welke opgelegd is wegens de nieuwe inbreuk.]2
De sanctionerende ambtenaar betekent een afschrift van zijn beslissing aan de gemeente of de gemeenten op het grondgebied waarvan het goed is gelegen. Hij verstuurt een afschrift hiervan naar de gemachtigde ambtenaar.
§ 2. Indien de sanctionerende ambtenaar binnen [2 vier maanden]2 na de verzending, aan het college van burgemeester en schepenen van de betrokken gemeente, van het in artikel 313/4, § 3, tweede lid, bedoelde schrijven, die gemeente geen kennis heeft gegeven van zijn overeenkomstig § 1 genomen beslissing, kan het college van burgemeester en schepenen beslissen om zelf de procedure voor de administratieve geldboete in te leiden en in de plaats van de sanctionerende ambtenaar te treden. In dat geval handelt het college van burgemeester en schepenen overeenkomstig de artikelen 313/4, § 3, en 313/5, § 1, in de plaats van de sanctionerende ambtenaar. De artikelen 313/6 tot 313/11 zijn van toepassing op de beslissing van het college van burgemeester en schepenen.]1
----------
(1)<Ingevoegd bij ORD 2014-04-03/22, art. 18, 016; Inwerkingtreding : 01-08-2014>
(2)<ORD 2017-11-30/19, art. 226, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-ba9119d9bf65fb46f2f5540a (context by lk-795a4740-e72d-4e6d-9140-d53c55624b16)

```text
Art. 313/6. [1 De beslissing die een administratieve geldboete oplegt, bepaalt het bedrag hiervan en verzoekt de overtreder de boete te betalen binnen een termijn van zestig dagen na de betekening door storting op de rekening van het Brussels Hoofdstedelijk Gewest vermeld op het hieraan toegevoegde formulier.]1
----------
(1)<Ingevoegd bij ORD 2014-04-03/22, art. 18, 016; Inwerkingtreding : 01-08-2014>
```

