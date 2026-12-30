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
  "seconds": 13.9,
  "detail": "run by the remote factory executor at d223127d71f49dec9b9fe7a89bc318fa5a0bcced"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.7,
  "detail": "run by the remote factory executor at d223127d71f49dec9b9fe7a89bc318fa5a0bcced"
 }
]
```

## lk-17c166dd-a6bf-4232-8c42-6e737ce5b625

- inputSha256: `81abbabf54063c3cccbcf4c54f0fdbbd7f637d4eb96b685548c68c38c438dfca`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-98724888ed0aa3d04568cd3d (cited), employment-contracts-act-1978-recopy-2026-12/p-6ec5aac7c38660c45f086607 (cited), employment-contracts-act-1978-recopy-2026-12/p-12f1f784d99167a8ef655d55 (context), employment-contracts-act-1978-recopy-2026-12/p-31d9ac01945dff6c62706898 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17c166dd-a6bf-4232-8c42-6e737ce5b625","kind":"obligation","title":"Employment Contracts Act art. 51, § 2bis: on the day of the notice of an economic suspension of manual workers the employer gives the economic reasons to the works council or, failing one, the union delegation","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"(§ 2bis. Dezelfde dag van de bij § 1, tweede lid, 1°, en van de bij § 2, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een stelsel van gedeeltelijke arbeid rechtvaardigen.)"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-98724888ed0aa3d04568cd3d","quote":"<W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"<W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"<KB254 1983-12-31/49, art. 2, D, 007>"}],"actor":{"text":"Employer that gives notice to manual workers of a full suspension or partial work for economic reasons, under a royal decree based on § 1 or under the default regime of § 2.","evidenceIds":["e1"]},"action":{"text":"Communicates the economic reasons to the works council or, if there is none, to the union delegation.","evidenceIds":["e1"]},"timing":[{"text":"On the same day as the notice to the workers.","evidenceIds":["e1"]}],"limitations":["Read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978-recopy-2026-12, Dutch, text updated to 15 June 2026). The Belgian Official Gazette was not checked.","For joint committee 124 the same duty is recorded in lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e, with the particulars of that sector.","What applies where the undertaking has neither a works council nor a union delegation is not stated in § 2bis.","Split on 29 December 2026 from lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e; this record states only the information of the works council or union delegation.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2002-11-18","evidenceIds":["e1","e2","e3","e4"],"note":"Latest dated part that the duty relies on: the notices of § 1, second paragraph, 1°, and § 2, second paragraph, to which § 2bis refers, stand in the text of the Act of 30 December 2001, art. 71, in force on 18 November 2002. § 2bis itself was inserted by royal decree no. 254 of 31 December 1983; Justel gives no start date for it, but it is older, so the duty very probably applied before this date. Later changes to the content of the notices do not touch § 2bis."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-30"},"relationships":[{"type":"SPLIT_FROM","target":"lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e","evidenceIds":["e1"],"note":"Atomic successor: the information of the works council or union delegation."}]}
```

## lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec

- inputSha256: `21a01c13a241ccb7b88ce4a07cad7c84ce8031caf9dd8ac8fc380f1a65e3a43d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3e2f212336cc5af7e07b22e (context), flemish-vlarem-ii-1995/p-d19519476fa43ea7b7859d92 (cited), flemish-vlarem-ii-1995/p-14f68a05ebbfc4eda9101c12 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-24292b5f03511cb97089a07d (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9b3fbbe5cbf3bdf1f9459557 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-d068d903097e2479e2759400 (context), flemish-vlarem-ii-1995/p-bd79acb8b16ec50968d6c9bf (context), flemish-vlarem-ii-1995/p-e8b83401d97fa00c81dfe5af (cited), flemish-vlarem-ii-1995/p-a0649d6b6fa10acd6ef4d3a1 (context), flemish-vlarem-ii-1995/p-1ce457a30a0f6481d4c2aad8 (context), flemish-vlarem-ii-1995/p-fce2e3f7324c91f7f0319923 (cited), flemish-vlarem-ii-1995/p-2bcd47de3844143682b768fd (context), flemish-vlarem-ii-1995/p-3242571d3cdc4d56eee8bb10 (cited), flemish-vlarem-ii-1995/p-e69e5ce90cac69c18c5c68d3 (cited), flemish-vlarem-ii-1995/p-6443a96caf29a84e5a5ab3f1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-dc8d2cb94192ad6fa5cd1400 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f04d32729cf3b375c9e2131 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-dccb79e114de04d02ebf69f3 (context), flemish-vlarem-ii-1995/p-18903fae03549973a4549dcc (context), flemish-vlarem-ii-1995/p-3f691722ff6d3e4d0f7793f9 (context), flemish-vlarem-ii-1995/p-7fddc94ac28e98cde4e68c4b (cited), flemish-vlarem-ii-1995/p-f19c3bab77373071b816d016 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec","kind":"exception","title":"VLAREM II, art. 5.2.4.1.9, § 6: building material with bound asbestos on a category 1 landfill whose conditions for fitting-out and finishing the permit may relax; the category 3 conditions always apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"§ 6. Afvalstoffen bestaande uit asbesthoudende bouwmaterialen waarbij asbestvezels in gebonden vorm aanwezig zijn, kunnen worden gestort op stortplaatsen of delen van stortplaatsen die beantwoorden aan de bepalingen voor categorie 1-stortplaatsen, behalve voor wat betreft de voorwaarden inzake inrichting en afwerking met inbegrip van de financiële zekerheid, meer bepaald zoals bedoeld in artikel 5.2.4.3.3, artikel 5.2.4.5.2 en artikel 5.2.4.7.1, waarvoor in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mits naleving van de hierna vermelde voorwaarden inzake inrichting en afwerking die gelden voor categorie 1-stortplaatsen, kunnen worden afgezwakt."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"Aan de voorwaarden die gelden voor de inrichting en afwerking van categorie 3-stortplaatsen moet in ieder geval worden voldaan."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, meer bepaald asbestcement in de vorm van dakleien, golfplaten, buizen, ..., of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"2° de afvalstoffen dienen te voldoen aan de criteria voor het storten van afvalstoffen op categorie 3-stortplaatsen zoals bedoeld in artikel 5.2.4.1.7, § 4; in het geval van afvalstoffen bestaande uit asbestcement zijn de afvalstoffen aanvaardbaar zonder tests zoals bedoeld in artikel 5.2.4.1.7, § 3; andere asbesthoudende materialen moeten worden onderworpen aan de procedure bepaald in punt A van deze subafdeling om te bepalen of ze voldoen aan de criteria voor afvalstoffen die aanvaardbaar zijn op categorie 3-stortplaatsen zoals bepaald onder artikel 5.2.4.1.7, § 4;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"3° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal; dit afval mag ook in een afzonderlijke cel van een stortplaats worden gestort, als deze cel voldoende geïsoleerd is;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"4° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld; voor de dagelijkse afdek wordt bij voorkeur gebruik gemaakt van daartoe geschikte inerte afvalstoffen; indien dergelijke afvalstoffen niet beschikbaar zijn, worden bodemmaterialen aangewend; het gebruik van afvalstoffen als afdek wordt in het werkplan bepaald;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"5° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;\n6° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben; (bvb het boren van gaten);"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"7° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard waarop is aangegeven waar er asbestafval is gestort;\n8° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken ten einde te voorkomen dat mensen in contact met het afval komen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"als uitzondering op het verbod om plastiek en andere kunststoffen gebruikt in de bouwsector te storten op een stortplaats voor inert afval, mag het afval zowel in geval van afvalstoffen bestaande uit asbestcement, als in geval van andere asbesthoudende bouwmaterialen, worden aanvaard in een verpakking bestaande uit kunststof; de verpakking moet een vlotte controle van de inhoud ervan toelaten;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9b3fbbe5cbf3bdf1f9459557","versionStart":"2019-10-01","quote":"§ 6. Afvalstoffen bestaande uit asbesthoudende bouwmaterialen waarbij asbestvezels in gebonden vorm aanwezig zijn, kunnen worden gestort"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8b83401d97fa00c81dfe5af","versionStart":"2013-09-20","quote":"De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fce2e3f7324c91f7f0319923","versionStart":"2019-10-01","quote":"§ 2. Als beperking op § 1 mogen op een categorie 1 stortplaats slechts die afvalstoffen worden aanvaard die uitdrukkelijk in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn toegelaten."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e69e5ce90cac69c18c5c68d3","versionStart":"2019-10-01","quote":"§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1, kunnen, voorzover uitdrukkelijk bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, op een stortplaats van categorie 2, bedoeld in subrubriek 2.3.6, b).6), van de indelingslijst, ook gevaarlijke afvalstoffen worden gestort die beantwoorden aan de voorwaarden bepaald in dit artikel."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f04d32729cf3b375c9e2131","versionStart":"2017-02-23","quote":"§ 1. De volgende afvalstoffen mogen niet op een stortplaats worden aanvaard :\n1° afvalstoffen waarvoor krachtens het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten een stortverbod geldt;"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f04d32729cf3b375c9e2131","versionStart":"2017-02-23","quote":"2° vloeibare afvalstoffen of afvalstoffen met onvoldoende draagkracht"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f04d32729cf3b375c9e2131","versionStart":"2017-02-23","quote":"3° afvalstoffen die onder de op de stortplaats heersende omstandigheden ontplofbaar, corrosief, oxiderend, licht ontvlambaar of ontvlambaar zijn"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3242571d3cdc4d56eee8bb10","versionStart":"2019-10-01","quote":"ART. 5.2.4.1.9. (vanaf 2019-10-01)"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-14f68a05ebbfc4eda9101c12","versionStart":"2019-10-01","quote":"ART. 5.2.4.1.10. (vanaf 2019-10-01)"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7fddc94ac28e98cde4e68c4b","versionStart":"2024-04-08","quote":"ART. 5.2.4.1.7. (vanaf 2024-04-08)"}],"actor":{"text":"The operator of a landfill, or part of a landfill, that receives waste consisting of building material in which asbestos fibres are present in bound form.","evidenceIds":["e1"]},"action":{"text":"May have that waste deposited on a landfill or part of a landfill that meets the provisions for category 1 landfills. The environmental permit for the operation may relax the conditions for fitting-out and finishing, including the financial security (arts. 5.2.4.3.3, 5.2.4.5.2 and 5.2.4.7.1).","evidenceIds":["e1"]},"conditions":[{"text":"The section on landfills applies to the establishments of headings 2.3.6 and 2.4.4 of the classification list (art. 5.2.4.0.1).","evidenceIds":["e11"]},{"text":"Permit: a category 1 landfill may accept only waste that the environmental permit for the operation expressly allows (art. 5.2.4.1.10, § 2). Art. 5.2.4.1.9, § 1, also requires an express provision in the permit for hazardous waste on a category 2 landfill of subheading 2.3.6, b).6).","evidenceIds":["e12","e13"]},{"text":"The conditions for fitting-out and finishing of category 3 landfills must be met in every case.","evidenceIds":["e2"]},{"text":"The waste contains no hazardous substances other than bound asbestos: asbestos cement such as roof slates, corrugated sheets and pipes, or other building material in which asbestos is present in bound form.","evidenceIds":["e3"]},{"text":"The waste meets the category 3 criteria of art. 5.2.4.1.7, § 4. Asbestos cement is acceptable without tests as meant in art. 5.2.4.1.7, § 3. Other material containing asbestos must go through the procedure of point A of the subsection to determine whether it meets those criteria.","evidenceIds":["e4"]},{"text":"The landfill accepts only building material containing asbestos. A separate cell is also allowed if it is sufficiently isolated.","evidenceIds":["e5"]},{"text":"The deposit area is covered with suitable material every day and before each compaction, and is sprinkled regularly if the waste is not packed. For the daily cover suitable inert waste is preferred; if it is not available, soil materials are used. The work plan sets the use of waste as cover.","evidenceIds":["e6"]},{"text":"The landfill or cell is finally covered completely, and no work that can release fibres, such as drilling holes, is done on it.","evidenceIds":["e7"]},{"text":"After closure a plan of the site is kept that shows where asbestos waste was deposited, and suitable measures limit the possible use of the site so that people do not come into contact with the waste.","evidenceIds":["e8"]}],"exceptions":[{"text":"Plastic packaging: by way of exception to the ban on depositing plastics used in construction on a landfill for inert waste, both asbestos cement and other building material containing asbestos may be accepted in plastic packaging. The packaging must allow an easy check of the contents.","evidenceIds":["e9"]},{"text":"Waste that art. 5.2.4.1.2, § 1, bars from every landfill stays barred. That list includes waste under a landfill ban of the decree of 23 December 2011 or its implementing decrees, waste with insufficient bearing capacity, and waste that is explosive, corrosive, oxidising or flammable under landfill conditions.","evidenceIds":["e14","e15","e16"]}],"timing":[{"text":"The article version applies from 1 October 2019 and is still shown in the archived copy of the Codex of 13 December 2026.","evidenceIds":["e1","e10"]}],"limitations":["Read from the archived Codex text of VLAREM II, version marked as in force from 1 October 2019. The archived copy of 13 December 2026 shows the same article version. The authentic Gazette text was not read.","A rule on what a landfill may accept and how its operator runs it. It gives a contractor no right to have the waste accepted, and it sets no rule on removal, packing or transport by the contractor.","§ 6 does not repeat the need for an express permission in the permit. That it also holds for a landfill or cell of § 6 is a reading of § 6 together with arts. 5.2.4.1.9, § 1, and 5.2.4.1.10, § 2.","Whether a landfill ban of the decree of 23 December 2011 or its implementing decrees covers a particular asbestos waste was not checked and stays UNKNOWN.","The limit values of art. 5.2.4.1.7, § 4, the procedure of point A and the category 1 and 3 conditions for fitting-out and finishing are not restated here.","Split on 29 December 2026 from lk-19502389-9964-4096-aa79-87a759e5f83c; this record states only the route of § 6, for building material with bound asbestos under relaxed category 1 conditions.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-19502389-9964-4096-aa79-87a759e5f83c","evidenceIds":["e1"],"note":"Atomic successor: the route of § 6, for building material with bound asbestos under relaxed category 1 conditions."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e17","e18","e19"],"note":"Start of the version of art. 5.2.4.1.9 of VLAREM II printed in the archived Codex text; art. 5.2.4.1.10, quoted for the permit, has the same start. The other quoted articles are older versions. Art. 5.2.4.1.7, to which § 6 refers for the category 3 criteria, is archived in its version from 8 April 2024; its limit values are not stated here, and other values may have applied before. An earlier version of art. 5.2.4.1.9 may have applied before 1 October 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date for this article version, and the copy of 13 December 2026 still shows it; later amendments not checked.","evidenceIds":["e10"]},"verifiedOn":"2026-12-30"}}
```

## lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff

- inputSha256: `02d8f76ac36656da6998532dc3c63790fc2b218e7ae87ad9549e8f3abdd5c991`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-b347b80d5d4aa0bf68482a0f (context), employment-contracts-act-1978-recopy-2026-12/p-3ab0087e69161397c2035a5f (cited), employment-contracts-act-1978-recopy-2026-12/p-3059d93f15fd968f86804121 (cited), employment-contracts-act-1978-recopy-2026-12/p-3be9e4e8ed77da626ecc1883 (context), nar-cao-109-dismissal-reasons/p-36859db499de89a68ad1d5b2 (context), nar-cao-109-dismissal-reasons/p-208e795a7c32474db21f15f4 (cited), nar-cao-109-dismissal-reasons/p-d39da17e794af514572cdda7 (context), nar-cao-109-dismissal-reasons/p-840ed908412a804d28794948 (context), nar-cao-109-dismissal-reasons/p-ae65c5808c6452481b27a4c6 (cited), nar-cao-109-dismissal-reasons/p-b73a39b9a5b6a5a186d632b4 (context), nar-cao-109-dismissal-reasons/p-a509baabd1c7420ec511d431 (context), nar-cao-109-dismissal-reasons/p-98689c7ea4e988a7caf6f0fe (cited), nar-cao-109-dismissal-reasons/p-8f5afe53e5d2c9cdd3e3ae91 (cited), unified-status-act-2013-12-26/p-6efb3adcc3ce869b178623ed (context), unified-status-act-2013-12-26/p-e82ddfc15d8441bdd1e2682b (cited), unified-status-act-2013-12-26/p-4c027d84e4578f15233aa089 (context), nar-cao-109-binding-royal-decree-2014/p-3a24d59f036d073436036dac (cited), nar-cao-109-binding-royal-decree-2014/p-da3b5e1e460203e411b387e7 (context), nar-cao-109-binding-royal-decree-2014/p-f2cb1514f2744d57181fc38c (cited), nar-cao-109-binding-royal-decree-2014/p-2ca2aaa81c304d77a957baaa (context), nar-cao-109-binding-royal-decree-2014/p-98c9e184f691e891dd0e6460 (context), nar-cao-109-binding-royal-decree-2014/p-a2dab88958050437ee185623 (cited), nar-cao-109-binding-royal-decree-2014/p-0e566c6a583f800a6c8993a7 (context), nar-cao-109-binding-royal-decree-2014/p-441fd2be0a1b3982a1d9788c (cited), nar-cao-109-binding-royal-decree-2014/p-90f332eff092f6f8dafae858 (context), nar-cao-109-binding-royal-decree-2014/p-6696a03341862c57c3549c1a (context), nar-cao-109-binding-royal-decree-2014/p-1b854b9991a4b249d511fe95 (cited), unified-status-act-2013-12-26/p-4d493570f69d3307b88bc988 (context), unified-status-act-2013-12-26/p-550aad9ed9b25c6984267dea (cited), unified-status-act-2013-12-26/p-c9cd0a92de19154975e37885 (cited), unified-status-act-2013-12-26/p-68cf02870ed91a1991a423aa (cited), unified-status-act-2013-12-26/p-2185028e0bced4241a3cb164 (context), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), constitutional-court-2015-116/p-88779b5e1217cd4d5e8ce74d (context), constitutional-court-2015-116/p-3041e85f02dd30bae228e576 (cited), constitutional-court-2015-116/p-32179704e45a5f775762fa7c (context), constitutional-court-2015-116/p-4b1ccc6a444fcf524d21d737 (cited), constitutional-court-2015-116/p-244a23eedb0ee4a2d1f06acf (context), constitutional-court-2015-116/p-b755c158de6423e079a6d212 (cited), constitutional-court-2015-116/p-e088739f40863104e812e940 (cited), constitutional-court-2015-116/p-04f2eac140e5506cc09c02e7 (context), constitutional-court-2015-116/p-ccad7cc2c821ba34e3fa8dcd (context), pc124-notice-periods-royal-decree-2012-12-10/p-1e057708ac0fd05e2eec56ea (context), pc124-notice-periods-royal-decree-2012-12-10/p-676732458d29506b6de052a1 (cited), pc124-notice-periods-royal-decree-2012-12-10/p-7c5f1fb00b86ec934fb4eb8d (context), pc124-notice-periods-royal-decree-2012-12-10/p-f06ab04bd63ccfcf82a88f9c (context), pc124-notice-periods-royal-decree-2012-12-10/p-e8d4f85cd8962edc7235f595 (cited), pc124-notice-periods-royal-decree-2012-12-10/p-af5aa594a086e68e700c36ca (context), pc124-notice-periods-royal-decree-2012-12-10/p-992ffe177a4a1bda34ca0446 (context), pc124-notice-periods-royal-decree-2012-12-10/p-29227defb532b364e6fda99e (cited), pc124-notice-periods-royal-decree-2012-12-10/p-2b23f06e9cb8cb77e06104d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff","kind":"financial","title":"Historical, dismissals before 1 April 2014 (Employment Contracts Act art. 63, employers under the Act of 5 December 1968, including joint committee 124): arbitrary dismissal of a manual worker hired for an indefinite period cost the employer six months' wage, and the employer had to prove the reasons","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3ab0087e69161397c2035a5f","quote":"het ontslag van een werkman die is aangeworven voor een onbepaalde tijd, om redenen die geen verband houden met de geschiktheid of het gedrag van de werkman of die niet berusten op de noodwendigheden inzake de werking van de onderneming, de instelling of de dienst."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3ab0087e69161397c2035a5f","quote":"Bij betwisting behoort het aan de werkgever het bewijs te leveren van de voor het ontslag ingeroepen redenen."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3ab0087e69161397c2035a5f","quote":"een vergoeding moeten betalen die overeenstemt met het loon van zes maanden, behalve indien een andere vergoeding is vastgesteld door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3059d93f15fd968f86804121","quote":"1° voor wat betreft de werkgevers die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad"},{"id":"e5","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-208e795a7c32474db21f15f4","quote":"wet van 3 juli 1978 met betrekking tot de willekeurige afdanking, dat alleen voor de werklieden gold, zal hier-"},{"id":"e6","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-208e795a7c32474db21f15f4","quote":"verkorte opzegging van toepassing is in het kader van artikel 70, § 4 van de wet van 26 december 2013, blijft de"},{"id":"e7","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-208e795a7c32474db21f15f4","quote":"inhoud van artikel 63 van de wet van 3 juli 1978 verder gelden."},{"id":"e8","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-ae65c5808c6452481b27a4c6","quote":"alleen hoofdstuk V van deze collectieve arbeidsovereenkomst van toepassing."},{"id":"e9","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-ae65c5808c6452481b27a4c6","quote":"70, § 1 van de wet van 26 december 2013 is tot 31 december 2015 alleen hoofdstuk V van deze collectie-"},{"id":"e10","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-98689c7ea4e988a7caf6f0fe","quote":"overeenstemt met het loon van 6 maanden, behalve indien een andere vergoeding is vastgesteld door een door de"},{"id":"e11","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-98689c7ea4e988a7caf6f0fe","quote":"Bij betwisting behoort het aan de werkgever het bewijs te leveren van de voor het ontslag ingeroepen redenen."},{"id":"e12","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-8f5afe53e5d2c9cdd3e3ae91","quote":"Deze collectieve arbeidsovereenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 1 april"},{"id":"e13","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-8f5afe53e5d2c9cdd3e3ae91","quote":"2014 voor de ontslagen gegeven of betekend vanaf die datum."},{"id":"e14","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-8f5afe53e5d2c9cdd3e3ae91","quote":"paritaire comités, vraagt de Nationale Arbeidsraad dat deze overeenkomst bij koninklijk besluit algemeen ver-"},{"id":"e15","sourceId":"unified-status-act-2013-12-26","passageId":"p-e82ddfc15d8441bdd1e2682b","quote":"Artikel 63 van dezelfde wet, gewijzigd bij de wet van 22 januari 1985 en het koninklijk besluit van 21 mei 1991, houdt op van toepassing te zijn :"},{"id":"e16","sourceId":"unified-status-act-2013-12-26","passageId":"p-e82ddfc15d8441bdd1e2682b","quote":"vanaf de inwerkingtreding van een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad, algemeen verbindend verklaard door de Koning, betreffende de motivering van het ontslag door de werkgever;"},{"id":"e17","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-3a24d59f036d073436036dac","quote":"9 MAART 2014. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e18","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-f2cb1514f2744d57181fc38c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e19","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-f2cb1514f2744d57181fc38c","quote":"overgenomen collectieve arbeidsovereenkomst nr. 109 van"},{"id":"e20","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-3a24d59f036d073436036dac","quote":"BELGISCH STAATSBLAD — 20.03.2014 − Ed. 2 — MONITEUR BELGE"},{"id":"e21","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-a2dab88958050437ee185623","quote":"onbepaalde duur. Zij treedt in werking op 1 april 2014 voor de"},{"id":"e22","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-441fd2be0a1b3982a1d9788c","quote":"§ 5. Voor de werknemers waarvoor structureel een verkorte opzeg-"},{"id":"e23","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-441fd2be0a1b3982a1d9788c","quote":"carenzdag en begeleidende maatregelen is alleen hoofdstuk V van deze"},{"id":"e24","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-1b854b9991a4b249d511fe95","quote":"Art. 11. Voor de bij artikel 2, § 5, bedoelde werknemers waarop dit"},{"id":"e25","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"In afwijking van paragraaf 1, zijn de opzeggingstermijnen bepaald in paragraaf 2 van toepassing, op de werkgevers en de werknemers, indien cumulatief aan de volgende voorwaarden is voldaan :"},{"id":"e26","sourceId":"unified-status-act-2013-12-26","passageId":"p-c9cd0a92de19154975e37885","quote":"de opzeggingstermijn werd op 31 december 2013 vastgesteld door de Koning op basis van de artikelen 61 of 65/3,"},{"id":"e27","sourceId":"unified-status-act-2013-12-26","passageId":"p-c9cd0a92de19154975e37885","quote":"de werknemer heeft geen vaste plaats van tewerkstelling;"},{"id":"e28","sourceId":"unified-status-act-2013-12-26","passageId":"p-c9cd0a92de19154975e37885","quote":"de werknemer voert gewoonlijk op tijdelijke en mobiele werkplaatsen"},{"id":"e29","sourceId":"unified-status-act-2013-12-26","passageId":"p-c9cd0a92de19154975e37885","quote":"h) bouwwerken;"},{"id":"e30","sourceId":"unified-status-act-2013-12-26","passageId":"p-68cf02870ed91a1991a423aa","quote":"bij arrest nr 116/2015 van 17-09-2015"},{"id":"e31","sourceId":"unified-status-act-2013-12-26","passageId":"p-68cf02870ed91a1991a423aa","quote":"handhaaft de gevolgen van de vernietigde bepalingen tot 31 december 2017"},{"id":"e32","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"voor de opzeggingen ter kennis gebracht tussen 1 januari 2014 en 31 december 2017"},{"id":"e33","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e34","sourceId":"constitutional-court-2015-116","passageId":"p-3041e85f02dd30bae228e576","quote":"- vernietigt artikel 70, § 4, van de wet van 26 december 2013 betreffende de invoering"},{"id":"e35","sourceId":"constitutional-court-2015-116","passageId":"p-3041e85f02dd30bae228e576","quote":"- vernietigt in artikel 97 van dezelfde wet, het lid « De werknemer op wie artikel 70 van"},{"id":"e36","sourceId":"constitutional-court-2015-116","passageId":"p-3041e85f02dd30bae228e576","quote":"- handhaaft de gevolgen van de vernietigde bepalingen tot 31 december 2017."},{"id":"e37","sourceId":"constitutional-court-2015-116","passageId":"p-4b1ccc6a444fcf524d21d737","quote":"B.19. De gevolgen van het vernietigde artikel 70, § 4, moeten derhalve tot uiterlijk\n31 december 2017 worden gehandhaafd."},{"id":"e38","sourceId":"constitutional-court-2015-116","passageId":"p-e088739f40863104e812e940","quote":"Voor de arbeiders die ressorteerden uit de bouwsector (paritair comité nr. 124) waren er\ndus op 31 december 2013 opzeggingstermijnen die lager waren dan die welke zijn vastgesteld\nbij artikel 70, § 2, van de Wet Eenheidsstatuut."},{"id":"e39","sourceId":"constitutional-court-2015-116","passageId":"p-b755c158de6423e079a6d212","quote":"Bij koninklijk besluit van 10 december 2012 « tot vaststelling van de"},{"id":"e40","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-676732458d29506b6de052a1","quote":"10 DECEMBER 2012. - Koninklijk besluit tot vaststelling van de opzeggingstermijnen voor de werklieden, waarop artikel 65/1 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten van toepassing is, van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren (PC 124)"},{"id":"e41","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-676732458d29506b6de052a1","quote":"Inwerkingtreding : 1 januari 2013"},{"id":"e42","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-e8d4f85cd8962edc7235f595","quote":"Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de artikelen 61, § 1 en 64, genummerd bij de wet van 20 juli 1991;"},{"id":"e43","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-29227defb532b364e6fda99e","quote":"wanneer de opzegging van de werkgever uitgaat, de te geven opzeggingstermijn bij het beëindigen van de arbeidsovereenkomst voor werklieden, gesloten voor onbepaalde tijd, vastgesteld op :"},{"id":"e44","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-29227defb532b364e6fda99e","quote":"a) vier werkdagen wat de werklieden betreft die minder dan zes maanden anciënniteit in de onderneming tellen"},{"id":"e45","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-29227defb532b364e6fda99e","quote":"b) zestien dagen wat de werklieden betreft die tussen zes maanden en minder dan drie jaren anciënniteit in de onderneming tellen"},{"id":"e46","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-29227defb532b364e6fda99e","quote":"c) tweeëndertig dagen wat de werklieden betreft die tussen drie en minder dan twintig jaren anciënniteit in de onderneming tellen"},{"id":"e47","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-29227defb532b364e6fda99e","quote":"d) vierenzestig dagen wat de werklieden betreft die twintig of meer jaren anciënniteit in de onderneming tellen"},{"id":"e48","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"- twee weken wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;"},{"id":"e49","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;"},{"id":"e50","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"- vijf weken wat de werknemers betreft die tussen zes maanden en minder dan vijf jaar anciënniteit tellen;"},{"id":"e51","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"- zestien weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.\nDe na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werknemer in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :\n- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;"},{"id":"e52","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3ab0087e69161397c2035a5f","quote":"om redenen die geen verband houden met de geschiktheid of het gedrag van de werkman of die niet berusten op de noodwendigheden inzake de werking van de onderneming, de instelling of de dienst."},{"id":"e53","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3ab0087e69161397c2035a5f","quote":"De in het derde lid bedoelde vergoeding is verschuldigd onafgezien van het feit of de werkman al dan niet met inachtneming van een opzeggingstermijn werd afgedankt; zij kan niet samen genoten worden met de vergoedingen bedoeld in artikel 39"},{"id":"e54","sourceId":"unified-status-act-2013-12-26","passageId":"p-e82ddfc15d8441bdd1e2682b","quote":"2° voor wat betreft de werkgevers die niet onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een regeling vergelijkbaar met deze bepaald bij de collectieve arbeidsovereenkomst bedoeld in 1°."},{"id":"e55","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3ab0087e69161397c2035a5f","quote":"<KB 1991-05-21/31, art. 7, 022; Inwerkingtreding : 01-05-1991>"}],"actor":{"text":"Employer under the Act of 5 December 1968 on collective agreements and joint committees that dismissed a manual worker hired for an indefinite period before 1 April 2014. Other employers are not covered by the end date of this record (see the exceptions).","evidenceIds":["e1","e4","e13","e15","e16"]},"action":{"text":"Owed an indemnity equal to six months' wage when the dismissal was arbitrary, and had to prove the reasons in a dispute. For dismissals given or notified from 1 April 2014 art. 63 no longer applies to these employers.","evidenceIds":["e2","e3","e13","e15","e16","e21"]},"conditions":[{"text":"Arbitrary: dismissal for reasons unrelated to the worker's aptitude or conduct, or not based on the operational needs of the undertaking, institution or service. The text says \"or\" (of); how the two parts relate was not established from case law.","evidenceIds":["e1","e52"]},{"text":"Due whether or not notice was observed; it cannot be combined with the indemnities of art. 39 §§ 2 and 3 of the Act or the other protection indemnities that art. 63 lists.","evidenceIds":["e53"]}],"exceptions":[{"text":"Another amount may be set by a collective agreement made binding by royal decree.","evidenceIds":["e3"]},{"text":"Article 63 ceases to apply to employers within the 1968 collective agreements law, and their workers, from the entry into force of a binding National Labour Council agreement on the motivation of dismissal (Act of 26 December 2013, art. 38). NLC agreement no. 109 of 12 February 2014 says it implements that provision and that art. 63 will thereby cease to apply; it enters into force on 1 April 2014 for dismissals given or notified from that date. The royal decree of 9 March 2014 (Belgian Official Gazette of 20 March 2014, second edition) declared agreement no. 109 generally binding, before the agreement's start. The condition of art. 38, 1° was therefore met on 1 April 2014: for dismissals given or notified from that date art. 63 of the Employment Contracts Act itself no longer applies to employers under the 1968 Act and their workers, which includes the employers and manual workers of joint committee 124.","evidenceIds":["e4","e5","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"Employers outside the Act of 5 December 1968, and their workers: for them art. 63 did not end on 1 April 2014. It stops applying only when a scheme comparable to that collective agreement enters into force (Act of 26 December 2013, art. 38, 2°). The archive does not show whether and when that happened, so whether art. 63 still applies to them is unknown here.","evidenceIds":["e54"]},{"text":"For dismissals from 1 April 2014 agreement no. 109 itself, not art. 63, kept the content of art. 63 for two groups, through its chapter V (art. 11: same definition of arbitrary dismissal, burden of proof on the employer, six months' wage): workers to whom a structurally shortened notice applies under art. 70 § 4 of the Act of 26 December 2013, for whom only chapter V applies (art. 70 § 4 was annulled, with its effects kept until 31 December 2017; which rule covers these workers for later dismissals is not settled in the archive); and, until 31 December 2015 only, workers with a temporarily shortened notice under art. 70 § 1 of that Act, who fall under the rest of the agreement from 1 January 2016.","evidenceIds":["e6","e7","e8","e9","e10","e11","e34","e36"]},{"text":"Who has a structurally shortened notice under art. 70 § 4 of the Act of 26 December 2013 (the group for which art. 2 § 5 and art. 11 of agreement no. 109, as published with the royal decree, keep the art. 63 rule): three cumulative conditions. (1) On 31 December 2013 the notice period was fixed by royal decree under art. 61 or art. 65/3 § 2 of the Employment Contracts Act and was shorter than the periods of art. 70 § 2. (2) The worker has no fixed place of work. (3) The worker habitually carries out, on temporary and mobile work sites, one or more listed activities, among them excavation, earthworks, foundation works, road works, construction works ('bouwwerken'), assembly of prefabricated elements, renovation, repair, demolition, maintenance, painting and cleaning works. The Constitutional Court annulled art. 70 § 4 by judgment no. 116/2015 of 17 September 2015 (recorded in Justel's note under art. 70 and read in the archived judgment): the operative part annuls art. 70 § 4 and, in art. 97 of the same Act, the paragraph that excluded workers under art. 70 from the dismissal compensation indemnity, and keeps the effects of the annulled provisions until 31 December 2017. In its reasoning the Court finds that condition (1) was met for the manual workers of joint committee 124: their notice periods, fixed by the royal decrees of 13 January 1982 and 10 December 2012, were on 31 December 2013 lower than those of art. 70 § 2. The judgment decides on notice periods and the dismissal compensation indemnity only; it does not rule on art. 63, art. 38 of the Act or agreement no. 109. Art. 70 § 1 (temporarily shortened notice) only covers notices given between 1 January 2014 and 31 December 2017. The royal decree of 10 December 2012 (in force 1 January 2013), issued under art. 61 § 1 of the Employment Contracts Act, fixed the employer's notice for PC 124 manual workers to whom art. 65/1 of that Act applied at four working days (under six months of seniority), sixteen days (six months to under three years), thirty-two days (three to under twenty years) and sixty-four days (twenty years or more); each is shorter than the corresponding art. 70 § 2 period (two weeks under three months, four weeks from three to under six months, five weeks from six months to under five years, rising to sixteen weeks from twenty years).","evidenceIds":["e22","e23","e24","e25","e26","e27","e28","e29","e30","e31","e32","e34","e35","e36","e37","e38","e39","e40","e41","e42","e43","e44","e45","e46","e47","e48","e49","e50","e51"]}],"timing":[{"text":"NLC agreement no. 109 applies to dismissals given or notified from 1 April 2014.","evidenceIds":["e12","e13"]},{"text":"Art. 63 ceased to apply on 1 April 2014 to employers under the Act of 5 December 1968 and their workers: the Act of 26 December 2013 (in force 1 January 2014) ties the end of art. 63 to the entry into force of a generally binding National Labour Council agreement on the motivation of dismissal; agreement no. 109 was declared binding by the royal decree of 9 March 2014 and entered into force on 1 April 2014.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e33"]}],"quantities":[{"text":"Six months' wage.","evidenceIds":["e3"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 63 and the note following it. The note is the only transitional rule on art. 63 in the archived text of the Act; it refers to art. 38 of the Act of 26 December 2013, which is archived since 9 December 2026 as unified-status-act-2013-12-26 and has the same wording.","The start and end dates rest on the amendment footnotes in the archived consolidated text, the Act of 26 December 2013 and agreement no. 109 with its royal decree. The amending acts of 1985 and 1991 were not read in full. No executable rule; empty collections do not imply absence.","Agreement no. 109's own rules on manifestly unreasonable dismissal (chapters III and IV), which replace art. 63 for most manual workers, are not described here. For employers outside the Act of 5 December 1968, secondary sources report an Act of 13 March 2024 on the motivation of dismissals of contractual staff in the public sector; it is not archived, and whether and when it ended art. 63 for them is not verified. Do not use this record alone to decide which regime applies to a given dismissal.","Update 2026-12-09: two texts are now archived and were read: the Act of 26 December 2013 (unified-status-act-2013-12-26, Justel consolidated text updated to 23 November 2023), the royal decree of 9 March 2014 declaring NLC agreement no. 109 generally binding with the agreement as annex (nar-cao-109-binding-royal-decree-2014, Gazette of 20 March 2014, second edition, pages 22613 and following). They settle the three points left open on 8 December. (1) The binding royal decree exists and predates 1 April 2014, so art. 38, 1° of the Act took effect on that date: art. 63 of the Employment Contracts Act as such no longer applies to joint committee 124 employers and workers for dismissals from 1 April 2014. (2) Art. 70 § 4 covers workers without a fixed place of work who habitually do listed works on temporary and mobile sites, construction works included, when their notice had been fixed by royal decree on 31 December 2013 below the art. 70 § 2 periods; for them agreement no. 109 kept the same rule as art. 63 in its own art. 11 (same definition, burden of proof on the employer, six months' wage), not art. 63 itself. (3) Art. 70 § 4 is no longer in force: Justel notes its annulment by the Constitutional Court (no. 116/2015) with effects kept until 31 December 2017. Title, exceptions and timing were updated with quotes. Still open, and left as a legal judgement for the reviewer: (a) [settled by the second update of 2026-12-09 below] the royal decree that fixed the notice periods of joint committee 124 on 31 December 2013 is not archived, so that construction workers in fact met condition (1) between 2014 and 2017 is likely from the activity list but not shown; (b) what applies to such workers dismissed from 1 January 2018: art. 2 § 5 of agreement no. 109 still refers to art. 70 § 4, and the archive holds neither an amended version of the agreement, nor case law (the judgment is archived since the second update below and is silent on this), so whether they now fall under the general regime of chapters III and IV (reasons on request, manifestly unreasonable dismissal, 3 to 17 weeks' wage) or still under art. 11 cannot be decided from the texts; (c) [settled by the second update below] Justel's note on the annulment is garbled in the archived copy and the judgment itself was not read. The earlier instruction stands: do not use this proposition to decide which regime applies to a given dismissal.","Update 2026-12-09 (second): Constitutional Court judgment no. 116/2015 of 17 September 2015 is now archived (constitutional-court-2015-116, Dutch text) and was read in full. It settles two of the three points left open earlier that day. Point (c): the operative part annuls art. 70 § 4 of the Act of 26 December 2013 and, in art. 97, only the paragraph excluding workers under art. 70 from the dismissal compensation indemnity, and keeps the effects of both until 31 December 2017 (B.19 and B.30); art. 70 § 1 was not challenged and is untouched. Point (a): the Court itself states (B.9) that the notice periods of joint committee 124 manual workers were fixed by the royal decrees of 13 January 1982 and 10 December 2012 and were lower on 31 December 2013 than those of art. 70 § 2, so condition (1) of art. 70 § 4 was met for them; conditions (2) and (3) (no fixed place of work, habitual work on temporary and mobile sites) remain facts of each case, and the Court notes that art. 70 § 1 will in any case apply to most construction workers. Quotes were added to the exception on art. 70 § 4. Point (b) is NOT settled and stays a legal judgement for the reviewer: the judgment says nothing on the motivation of dismissal. Art. 63, art. 38 of the Act and agreement no. 109 appear only once, in the summary of an intervening party's argument (A.9, page 13 of the judgment: workers under art. 70 § 4 keep the protection against arbitrary dismissal now in art. 11 of agreement no. 109; workers under art. 70 § 1 keep it until 31 December 2015 and then fall under the rules on manifestly unreasonable dismissal); the Court does not take this up in part B and neither annuls nor interprets art. 38 or the agreement. What follows for dismissals from 1 January 2018 is therefore an inference, not a finding in any archived text: once art. 70 § 4 has no effects, no worker has a shortened notice 'under art. 70 § 4', so on its wording art. 2 § 5 and art. 11 of agreement no. 109 would no longer cover anyone and the general regime of chapters III and IV would apply to construction workers as well; whether the National Labour Council amended the agreement, and how the labour courts read it, is not in the archive. The earlier instruction stands: do not use this proposition to decide which regime applies to a given dismissal.","LR5 improvement 2026-12-25: the title names both groups; the literal \"or\", the rule on notice and the ban on combination added.","Update 2026-12-10: the royal decree of 10 December 2012 fixing the notice periods of PC 124 manual workers (pc124-notice-periods-royal-decree-2012-12-10, Justel, numac 2012206733, Gazette of 2 January 2013, in force 1 January 2013) and the royal decree of 2 June 2013 (pc124-notice-periods-royal-decree-2013-06-02, in force 27 June 2013, which repeals art. 3 of the royal decree of 13 January 1982 fixing notice periods in PC 124) are now archived and were read. The 2012 decree confirms from the decree itself what the Constitutional Court stated in B.9 for condition (1) of art. 70 § 4: it is based on art. 61 § 1 of the Employment Contracts Act (one of the two bases art. 70 names) and each of its employer notice periods is below the art. 70 § 2 period for the same seniority; quotes were added to the exception on art. 70 § 4. Limits: the 2012 decree covers only manual workers to whom art. 65/1 of the Act applied (a provision inserted in 2011 and repealed from 1 January 2014; its wording is not archived, so which workers it covered is not shown here); the royal decree of 13 January 1982 for the other PC 124 manual workers is not archived, and the 2013 decree only repeals its art. 3 without stating its content; nothing in the archive shows a later amendment or repeal of the 2012 decree before 31 December 2013. Point (b) of the update of 9 December (which regime applies to such workers dismissed from 1 January 2018) is not touched by these decrees and remains a legal judgement for the reviewer.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from pc124-notice-periods-royal-decree-2012-12-10, unified-status-act-2013-12-26 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected.","Correction 2026-12-30: the record is now stated as a past rule with an end date of 1 April 2014 for employers under the Act of 5 December 1968; before, the title and action read as a current duty."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1991-05-01","evidenceIds":["e53","e55"],"note":"Start of the wording quoted: the list of indemnities that cannot be combined with this one (art. 63, fourth paragraph) was last changed by the royal decree of 21 May 1991, art. 7, in force on 1 May 1991. The definition, burden of proof and amount carry no amendment marker and are older."},"applicationUntil":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e4","e15","e16","e17","e18","e19","e21","e13"],"note":"Exclusive. Under art. 38, 1°, of the Act of 26 December 2013 art. 63 stops applying to employers under the Act of 5 December 1968, and their workers, when a generally binding National Labour Council agreement on the reasons for dismissal enters into force. That is agreement no. 109, made binding by the royal decree of 9 March 2014 and in force on 1 April 2014 for dismissals given or notified from that date."},"verifiedOn":"2026-12-30"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### employment-contracts-act-1978-recopy-2026-12 p-98724888ed0aa3d04568cd3d (cited by lk-17c166dd-a6bf-4232-8c42-6e737ce5b625)

```text
Art. 51.§ 1. (Op advies van het paritair comité of van de Nationale Arbeidsraad, kan de Koning de voorwaarden bepalen waaronder bij gebrek aan werk wegens economische oorzaken, de uitvoering van de overeenkomst geheel wordt geschorst of een regeling van gedeeltelijke arbeid wordt ingevoerd.
Het koninklijk besluit vermeldt :
1° de wijze waarop en de termijn waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht;
2° de duur van de nieuwe regeling;
3° het maximum aantal werkloosheidsdagen.
[2 Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2.
De Koning kan, na advies van het Beheerscomité van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers en de Nationale Arbeidsraad, de minimale termijn bepalen waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht.
[2 De in het tweede lid, 1°, bedoelde kennisgeving en de in het derde lid bedoelde mededeling vermelden :
1° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan en de datum waarop die schorsing of die regeling een einde zal nemen;
2° de data waarop de werklieden werkloos zullen zijn. De in het derde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst.]2
[2 De in het derde lid bedoelde mededeling vermeldt daarenboven :
1° de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen;
2° hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
[6 3° De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
§ 2. Bij ontstentenis van de bij § 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd. Wanneer de volledige schorsing van de uitvoering van de overeenkomst de maximumduur van vier weken heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een nieuwe volledige schorsing of een regeling van gedeeltelijke arbeid kan ingaan.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
[2 De kennisgeving moet vermelden :
1° hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;
2° het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn; de in het vijfde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst;
3° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;]2
```

### employment-contracts-act-1978-recopy-2026-12 p-6ec5aac7c38660c45f086607 (cited by lk-17c166dd-a6bf-4232-8c42-6e737ce5b625; excerpt; retrieve the complete passage with source.passages)

```text
[6 4° De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
De aanplakking kan worden vervangen door een geschreven kennisgeving aan ieder werkloos gestelde werknemer, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2° [6 , 3° en 4°]6, bedoelde vermeldingen aangeven.
[2 Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(In deze mededeling vermeldt de werkgever daarenboven de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen.) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(§ 2bis. Dezelfde dag van de bij § 1, tweede lid, 1°, en van de bij § 2, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een stelsel van gedeeltelijke arbeid rechtvaardigen.) <KB254 1983-12-31/49, art. 2, D, 007>
§ 3. De in §§ 1 en 2 bedoelde regeling van gedeeltelijke arbeid kan worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan één arbeidsweek per twee weken omvat. Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een volledige schorsing of een nieuwe regeling van gedeeltelijke arbeid kan ingaan. De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, van deze bepaling afwijken, wanneer wegens uitzonderlijke omstandigheden de regeling van gedeeltelijke arbeid onvermijdelijk voor een langere duur dan drie maanden moet worden ingevoerd.
(Wanneer de regeling van gedeeltelijke arbeid minder dan één arbeidsweek per twee weken omvat, moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, wordt de duur van de regeling van gedeeltelijke arbeid geregeld door de bepalingen van § 2 die van toepassing zijn op de volledige schorsing van de uitvoering van de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van § 1.) ((De Koning kan, na advies van het Beheerscomité van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermi
[... 4092 characters after]
```

### employment-contracts-act-1978-recopy-2026-12 p-12f1f784d99167a8ef655d55 (context by lk-17c166dd-a6bf-4232-8c42-6e737ce5b625)

```text
(De werkgever die zich niet gedraagt naar de bepalingen van § 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in § 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
[1 § 8. De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst, voor elke dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen.
Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50.]1
[4De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het tweede en het vijfde lid voor elke werkloosheidsdag in toepassing van de artikelen 49, 50 of dit artikel tijdens de welke de werkman geen recht heeft gehad uit hoofde van de werkgever op de in artikel 51ter, tweede lid, bedoelde opleiding]4
----------
(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>
(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >
(5)<W 2013-12-26/08, art. 30, 080; Inwerkingtreding : 01-01-2014>
(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-31d9ac01945dff6c62706898 (context by lk-17c166dd-a6bf-4232-8c42-6e737ce5b625)

```text
Art. 50.Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden.
(Voor de toepassing van dit artikel kan de Koning, na advies van het Beheerscomité van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, opgericht bij artikel [4 27 van de wet van 26 juni 2002 betreffende de sluiting van ondernemingen]4, en van de Nationale Arbeidsraad, bepalen wat moet worden verstaan onder het slechte weer dat het werk onmogelijk maakt.) <W 1992-06-26/30, art. 98, 028; Inwerkingtreding : 10-07-1992>
([1 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende het bewijs van het slechte weder en betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49, § 2, eerste lid, of]2 van artikel 51, § 3quater, eerste lid.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
Maakt het weder het werk opnieuw mogelijk, dan moet de werkman verwittigd worden dat het werk wordt hervat.
[5 ...]5
(De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
----------
(1)<W 2011-07-04/03, art. 6, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 11, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(3)<W 2012-12-27/06, art. 46, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 17, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2013-12-26/08, art. 29, 080; Inwerkingtreding : 01-01-2014>
```

### flemish-vlarem-ii-1995 p-e3e2f212336cc5af7e07b22e (context by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
§ 5. Bouwmateriaal dat asbest bevat en ander geschikt asbestafval mogen zonder tests op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort wanneer ze in overeenstemming zijn met de bepalingen van artikel 6, c),i ii) van de EG-richtlijn 1999/31/EG die luiden als volgt :
1° het betreft stabiele, niet-reactieve gevaarlijke afvalstoffen met een uitlooggedrag dat gelijkwaardig is aan dat van de aanvaardingscriteria op stortplaatsen voor niet gevaarlijk afval;
2° ze moeten voldoen aan de relevante aanvaardingscriteria;
3° deze gevaarlijke afvalstoffen worden niet gestort in cellen die zijn bestemd voor biologisch afbreekbare niet gevaarlijke afvalstoffen.
Voor stortplaatsen die asbest bevattend bouwmateriaal en ander geschikt asbestafval ontvangen, moet aan de volgende eisen zijn voldaan :
1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, met inbegrip van door een bindmiddel gebonden of in kunststof verpakte asbestvezels;
2° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal en ander geschikt asbestafval; dat afval mag ook in een afzonderlijke cel van een stortplaats voor niet gevaarlijke afvalstoffen worden gestort, als die cel voldoende geïsoleerd is;
3° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld;
4° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;
5° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben (bv - het boren van gaten);
6° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard, waarop is aangegeven dat er asbestafval is gestort;
7° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken teneinde te voorkomen dat mensen in contact met het afval komen.
```

### flemish-vlarem-ii-1995 p-d19519476fa43ea7b7859d92 (cited by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
§ 6. Afvalstoffen bestaande uit asbesthoudende bouwmaterialen waarbij asbestvezels in gebonden vorm aanwezig zijn, kunnen worden gestort op stortplaatsen of delen van stortplaatsen die beantwoorden aan de bepalingen voor categorie 1-stortplaatsen, behalve voor wat betreft de voorwaarden inzake inrichting en afwerking met inbegrip van de financiële zekerheid, meer bepaald zoals bedoeld in artikel 5.2.4.3.3, artikel 5.2.4.5.2 en artikel 5.2.4.7.1, waarvoor in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mits naleving van de hierna vermelde voorwaarden inzake inrichting en afwerking die gelden voor categorie 1-stortplaatsen, kunnen worden afgezwakt. Aan de voorwaarden die gelden voor de inrichting en afwerking van categorie 3-stortplaatsen moet in ieder geval worden voldaan.
Voorwaarden waaronder voor de inrichting en afwerking van stortplaatsen die asbest bevattend bouwmateriaal ontvangen, de voorwaarden die gelden voor categorie 1-stortplaatsen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen worden afgezwakt :
1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, meer bepaald asbestcement in de vorm van dakleien, golfplaten, buizen, ..., of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is;
2° de afvalstoffen dienen te voldoen aan de criteria voor het storten van afvalstoffen op categorie 3-stortplaatsen zoals bedoeld in artikel 5.2.4.1.7, § 4; in het geval van afvalstoffen bestaande uit asbestcement zijn de afvalstoffen aanvaardbaar zonder tests zoals bedoeld in artikel 5.2.4.1.7, § 3; andere asbesthoudende materialen moeten worden onderworpen aan de procedure bepaald in punt A van deze subafdeling om te bepalen of ze voldoen aan de criteria voor afvalstoffen die aanvaardbaar zijn op categorie 3-stortplaatsen zoals bepaald onder artikel 5.2.4.1.7, § 4; als uitzondering op het verbod om plastiek en andere kunststoffen gebruikt in de bouwsector te storten op een stortplaats voor inert afval, mag het afval zowel in geval van afvalstoffen bestaande uit asbestcement, als in geval van andere asbesthoudende bouwmaterialen, worden aanvaard in een verpakking bestaande uit kunststof; de verpakking moet een vlotte controle van de inhoud ervan toelaten;
3° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal; dit afval mag ook in een afzonderlijke cel van een stortplaats worden gestort, als deze cel voldoende geïsoleerd is;
4° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld; voor de dagelijkse afdek wordt bij voorkeur gebruik gemaakt van daartoe geschikte inerte afvalstoffen; indien dergelijke afvalstoffen niet beschikbaar zijn, worden bodemmaterialen aangewend; het gebruik van afvalstoffen als afdek wordt in het werkplan bepaald;
5° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;
6° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben; (bvb het boren van gaten);
7° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard waarop is aangegeven waar er asbestafval is gestort;
8° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken ten einde te voorkomen dat mensen in contact met het afval komen.
```

### flemish-vlarem-ii-1995 p-14f68a05ebbfc4eda9101c12 (cited by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
ART. 5.2.4.1.10. (vanaf 2019-10-01)
Criteria voor afval dat aanvaardbaar is op stortplaatsen voor gevaarlijke afvalstoffen
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-24292b5f03511cb97089a07d (context by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
§ 5. Bouwmateriaal dat asbest bevat en ander geschikt asbestafval mogen zonder tests op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort wanneer ze in overeenstemming zijn met de bepalingen van artikel 6, c),i ii) van de EG-richtlijn 1999/31/EG die luiden als volgt :
1° het betreft stabiele, niet-reactieve gevaarlijke afvalstoffen met een uitlooggedrag dat gelijkwaardig is aan dat van de aanvaardingscriteria op stortplaatsen voor niet gevaarlijk afval;
2° ze moeten voldoen aan de relevante aanvaardingscriteria;
3° deze gevaarlijke afvalstoffen worden niet gestort in cellen die zijn bestemd voor biologisch afbreekbare niet gevaarlijke afvalstoffen.
Voor stortplaatsen die asbest bevattend bouwmateriaal en ander geschikt asbestafval ontvangen, moet aan de volgende eisen zijn voldaan :
1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, met inbegrip van door een bindmiddel gebonden of in kunststof verpakte asbestvezels;
2° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal en ander geschikt asbestafval; dat afval mag ook in een afzonderlijke cel van een stortplaats voor niet gevaarlijke afvalstoffen worden gestort, als die cel voldoende geïsoleerd is;
3° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld;
4° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;
5° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben (bv - het boren van gaten);
6° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard, waarop is aangegeven dat er asbestafval is gestort;
7° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken teneinde te voorkomen dat mensen in contact met het afval komen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9b3fbbe5cbf3bdf1f9459557 (cited by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
§ 6. Afvalstoffen bestaande uit asbesthoudende bouwmaterialen waarbij asbestvezels in gebonden vorm aanwezig zijn, kunnen worden gestort op stortplaatsen of delen van stortplaatsen die beantwoorden aan de bepalingen voor categorie 1-stortplaatsen, behalve voor wat betreft de voorwaarden inzake inrichting en afwerking met inbegrip van de financiële zekerheid, meer bepaald zoals bedoeld in artikel 5.2.4.3.3, artikel 5.2.4.5.2 en artikel 5.2.4.7.1, waarvoor in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mits naleving van de hierna vermelde voorwaarden inzake inrichting en afwerking die gelden voor categorie 1-stortplaatsen, kunnen worden afgezwakt. Aan de voorwaarden die gelden voor de inrichting en afwerking van categorie 3-stortplaatsen moet in ieder geval worden voldaan.
Voorwaarden waaronder voor de inrichting en afwerking van stortplaatsen die asbest bevattend bouwmateriaal ontvangen, de voorwaarden die gelden voor categorie 1-stortplaatsen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen worden afgezwakt :
1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, meer bepaald asbestcement in de vorm van dakleien, golfplaten, buizen, ..., of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is;
2° de afvalstoffen dienen te voldoen aan de criteria voor het storten van afvalstoffen op categorie 3-stortplaatsen zoals bedoeld in artikel 5.2.4.1.7, § 4; in het geval van afvalstoffen bestaande uit asbestcement zijn de afvalstoffen aanvaardbaar zonder tests zoals bedoeld in artikel 5.2.4.1.7, § 3; andere asbesthoudende materialen moeten worden onderworpen aan de procedure bepaald in punt A van deze subafdeling om te bepalen of ze voldoen aan de criteria voor afvalstoffen die aanvaardbaar zijn op categorie 3-stortplaatsen zoals bepaald onder artikel 5.2.4.1.7, § 4; als uitzondering op het verbod om plastiek en andere kunststoffen gebruikt in de bouwsector te storten op een stortplaats voor inert afval, mag het afval zowel in geval van afvalstoffen bestaande uit asbestcement, als in geval van andere asbesthoudende bouwmaterialen, worden aanvaard in een verpakking bestaande uit kunststof; de verpakking moet een vlotte controle van de inhoud ervan toelaten;
3° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal; dit afval mag ook in een afzonderlijke cel van een stortplaats worden gestort, als deze cel voldoende geïsoleerd is;
4° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld; voor de dagelijkse afdek wordt bij voorkeur gebruik gemaakt van daartoe geschikte inerte afvalstoffen; indien dergelijke afvalstoffen niet beschikbaar zijn, worden bodemmaterialen aangewend; het gebruik van afvalstoffen als afdek wordt in het werkplan bepaald;
5° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;
6° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben; (bvb het boren van gaten);
7° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard waarop is aangegeven waar er asbestafval is gestort;
8° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken ten einde te voorkomen dat mensen in contact met het afval komen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-d068d903097e2479e2759400 (context by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
ART. 5.2.4.1.10. (vanaf 2019-10-01)
Criteria voor afval dat aanvaardbaar is op stortplaatsen voor gevaarlijke afvalstoffen
```

### flemish-vlarem-ii-1995 p-bd79acb8b16ec50968d6c9bf (context by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
ART. 5.2.3bis.4.22. (vanaf 2013-09-20)
...
```

### flemish-vlarem-ii-1995 p-e8b83401d97fa00c81dfe5af (cited by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
ART. 5.2.4.0.1. (vanaf 2013-09-20)
De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-a0649d6b6fa10acd6ef4d3a1 (context by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
ART. 5.2.4.1.11/1. (vanaf 2013-09-20)
Criteria voor de tijdelijke opslag van metallisch kwik gedurende meer dan een jaar
```

### flemish-vlarem-ii-1995 p-1ce457a30a0f6481d4c2aad8 (context by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1, kunnen op een stortplaats van categorie 1 als vermeld in subrubriek 2.3.6, c), van de indelingslijst, volgende afvalstoffen, die voldoen aan de hierna vermelde criteria, worden gestort :
1° reststoffen van de verbranding en/of behandeling van afvalstoffen;
2° gevaarlijke afvalstoffen die de nodige voorbehandeling hebben ondergaan;
3° gevaarlijke asbesthoudende afvalstoffen die niet voldoen aan de aanvaardingscriteria voor stortplaatsen van categorie 2. Het gaat meer bepaald om :
a) afvalstoffen die vrije asbestvezels bevatten zoals spuitasbest, asbestisolatiemateriaal, asbeststof met inbegrip van bodemmaterialen en andere afvalstoffen verontreinigd met vrije asbestvezels in concentraties > 0,1 Gew.- % of waarin duidelijk asbestvlokken waarneembaar zijn;
b) verpakkingsafval en plastiekafval dat met asbest verontreinigd is;
c) niet vershredderbaar materiaal zoals metalen onderdelen dat met asbest of asbesthoudend materiaal bedekt of bekleed is. Onder niet vershredderbaar materiaal wordt verstaan materiaal waarbij met toepassing van de best beschikbare technieken het asbestgedeelte niet of zeer moeilijk kan gescheiden worden van het dragermateriaal;
d) onder asbesthoudende afvalstoffen worden tevens begrepen : afvalstoffen geheel of gedeeltelijk bestaande uit keramische vezels met gelijkaardige carcinogene eigenschappen;
e) afvalstoffen bestaande uit asbesthoudende bouwmaterialen waarbij asbestvezels in gebonden vorm aanwezig zijn.
In het geval, vermeld in het eerste lid, 3°, kan dat alleen met naleving van de volgende voorwaarden:
1° a) afvalstoffen die vrije asbestvezels of asbeststof bevatten mogen pas worden gestort als de afvalstoffen zodanig worden behandeld dat er geen asbestdeeltjes in het milieu kunnen terechtkomen. Daarvoor worden de afvalstoffen gecementeerd zodat de aanwezige asbestvezels in een matrix worden ingekapseld. Het asbestafval moet homogeen in het gecementeerd materiaal verspreid zijn. De in het gecementeerde materiaal aanwezige asbestvlokken of brokstukken mogen maximaal 1 cm groot zijn. Het gecementeerd materiaal wordt verpakt in een stofdichte plastiekverpakking met de nodige asbestetikettering;
b) verpakkings-l en plasticafval dat verontreinigd is met asbest, wordt samengeperst met een dichtheid van minstens 400 kg/m³. Het samengeperste materiaal wordt verpakt in een stofdichte plastiekverpakking met de nodige asbestetikettering;
c) niet-vershredderbaar materiaal dat met asbest of asbesthoudend materiaal bedekt of bekleed is, wordt verpakt in een dubbelwandige stofdichte plasticverpakking met de nodige asbestetikettering.
2° asbesthoudende afvalstoffen worden zo behandeld en gestort dat er geen asbestvezels of asbeststof kunnen vrijkomen in de lucht en geen vloeistoffen worden verloren die asbestvezels of asbeststof kunnen bevatten. De met het oog op het storten noodzakelijke voorbehandelingen worden in een daarvoor geschikte inrichting uitgevoerd.
```

### flemish-vlarem-ii-1995 p-fce2e3f7324c91f7f0319923 (cited by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
§ 2. Als beperking op § 1 mogen op een categorie 1 stortplaats slechts die afvalstoffen worden aanvaard die uitdrukkelijk in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn toegelaten.
```

### flemish-vlarem-ii-1995 p-2bcd47de3844143682b768fd (context by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
§ 3. De afvalstoffen, vermeld in § 1, afkomstig van de fysico-chemische immobilisatiebehandeling van afvalstoffen mogen met het oog op de uitharding in brij- of pasteuze vorm op de stortplaats worden gestort voor zover die afvalstoffen uitdrukkelijk in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn toegelaten en mits naleving van de daartoe in de vergunning gestelde bijzondere voorwaarden.
```

### flemish-vlarem-ii-1995 p-3242571d3cdc4d56eee8bb10 (cited by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
ART. 5.2.4.1.9. (vanaf 2019-10-01)
Criteria voor gevaarlijke afvalstoffen die aanvaardbaar zijn op stortplaatsen voor niet gevaarlijke afvalstoffen
```

### flemish-vlarem-ii-1995 p-e69e5ce90cac69c18c5c68d3 (cited by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1, kunnen, voorzover uitdrukkelijk bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, op een stortplaats van categorie 2, bedoeld in subrubriek 2.3.6, b).6), van de indelingslijst, ook gevaarlijke afvalstoffen worden gestort die beantwoorden aan de voorwaarden bepaald in dit artikel.
```

### flemish-vlarem-ii-1995 p-6443a96caf29a84e5a5ab3f1 (context by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
§ 2. Stabiel, niet-reactief betekent dat het uitlooggedrag van het afval op lange termijn onder de ontwerpomstandigheden van de stortplaats of bij voorzienbare calamiteiten niet in ongunstige zin verandert :
1° in het afval zelf (bijvoorbeeld door biologische afbraak);
2° onder invloed van omgevingsomstandigheden op lange termijn (bijvoorbeeld water, lucht, temperatuur, mechanische invloeden);
3° onder invloed van andere afvalstoffen (met inbegrip van afvalproducten zoals percolaat en gas).
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-dc8d2cb94192ad6fa5cd1400 (context by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
ART. 5.2.4.1.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3f04d32729cf3b375c9e2131 (cited by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
§ 1. De volgende afvalstoffen mogen niet op een stortplaats worden aanvaard :
1° afvalstoffen waarvoor krachtens het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten een stortverbod geldt;
2° vloeibare afvalstoffen of afvalstoffen met onvoldoende draagkracht, uitgezonderd :
a) hydraulisch getransporteerde afvalstoffen die gestort worden in functie van de ontwatering ervan, in een daartoe ingericht en vergund ontwateringsbekken al dan niet deel uitmakend van de stortplaats;
b) afvalstoffen in brij- of pasteuze vorm afkomstig van de fysico-chemische immobilisatiebehandeling van afvalstoffen met het oog op de uitharding voor zover die afvalstoffen uitdrukkelijk in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn toegelaten en mits naleving van de daartoe in de vergunning gestelde bijzondere voorwaarden;
3° afvalstoffen die onder de op de stortplaats heersende omstandigheden ontplofbaar, corrosief, oxiderend, licht ontvlambaar of ontvlambaar zijn, zoals omschreven in [het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
4° afvalstoffen die meer dan 0,1% acuut toxische organische stoffen van gevarencategorie 1 en 2 volgens de CLP-verordening bevatten, uitgedrukt op de watervrije afvalstof;
5° ...;
6° afvalstoffen waarvan het percolaat, rekeninghoudend met mogelijke interacties met het percolaat van andere gestorte afvalstoffen, de afsluitlaag of de percolaatdrainage zou kunnen aantasten of de goede werking ervan zou kunnen schaden;
7° ziekenhuisafval en andere klinische afvalstoffen, afkomstig van medische of diergeneeskundige instellingen, die infectueus zijn zoals omschreven in Richtlijn 91/689/EEG (eigenschap H9 van bijlage III), en afvalstoffen behorende tot categorie 14 (bijlage I, deel A) van die Richtlijn;
8° gebruikte banden; deze verbodsbepaling geldt niet voor fietsbanden en banden met een buitendiameter van meer dan 1.400 mm;
9° alle andere soorten afvalstoffen die niet voldoen aan de geldende aanvaardingscriteria; het is verboden afvalstoffen te verdunnen of te vermengen uitsluitend om aan de aanvaardingscriteria te voldoen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-dccb79e114de04d02ebf69f3 (context by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
§2. Met behoud van toepassing van de bepalingen van de verordening (EG) nr. 1102/2008 van het Europees Parlement en de Raad van 22 oktober 2008 inzake het verbod op de uitvoer van metallisch kwik en andere kwikverbindingen en - mengsels en de veilige opslag van metallisch kwik kunnen afvalstoffen die, uitgedrukt op de watervrije afvalstof:
1° ...
2° giftige anorganische stoffen bevatten in concentraties groter dan de drempelwaarde waarbij aan mengsels ervan de gevarenklassen en categorieën acute toxiciteit, categorie 1, 2 of 3, specifieke doelorgaantoxiciteit na eenmalige blootstelling categorie 1 of specifieke doelorgaantoxiciteit bij herhaalde blootstelling categorie 1 op basis van de toxicologische eigenschappen van de stoffen (met gevaarsaanduiding H300, H301, H310, H311, H330, H331, H370, of H372) wordt gegeven (verordening 1272/2008 van 16 december 2008), slechts gestort worden met naleving van de volgende voorwaarden:
a) om de risico’s voor mens en milieu tot een strikt minimum te beperken en om aan de geldende aanvaardingscriteria te voldoen, kan het noodzakelijk zijn om de afvalstoffen voor te behandelen zodat de aanwezige giftige verbindingen zo goed mogelijk worden omgelegd naar minder giftige verbindingen, waarbij evenwel de verkregen chemische vorm van het giftig metaal minder uitloogbaar moet zijn;
b) de afvalstoffen worden in zoutcelcondities op een categorie 1-stortplaats gestort, zodat in alle opzichten een nulemissie wordt bereikt. Daaronder wordt verstaan dat de afvalstoffen fysisch worden ingekapseld. Er mag meer bepaald geen enkele emissie optreden door manipulatie van de afvalstoffen, door percolaat of door verspreiding van stof of dergelijke.
```

### flemish-vlarem-ii-1995 p-18903fae03549973a4549dcc (context by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
ART. 5.2.3bis.4.3. (vanaf 2019-10-01)
In een verbrandings- of meeverbrandingsinstallatie voor biomassa-afval kunnen alleen die afvalstoffen worden verbrand of meeverbrand die uitdrukkelijk vermeld zijn in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-3f691722ff6d3e4d0f7793f9 (context by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
§ 6. De opslaghandelingen worden zodanig verricht dat schade aan onderdelen die vloeistoffen bevatten of aan onderdelen voor nuttige toepassing en reserveonderdelen voorkomen wordt.
```

### flemish-vlarem-ii-1995 p-7fddc94ac28e98cde4e68c4b (cited by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
ART. 5.2.4.1.7. (vanaf 2024-04-08)
Criteria voor stortplaatsen voor inerte afvalstoffen
```

### flemish-vlarem-ii-1995 p-f19c3bab77373071b816d016 (context by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1 kunnen op een categorie 3 stortplaats als vermeld in subrubriek 2.3.6, a) van de indelingslijst, inerte afvalstoffen, zoals gedefinieerd in artikel 1.1.2 « Definities afvalstoffenverwerking », die voldoen aan de in § 4 vermelde criteria, worden gestort.
Het betreft meer bepaald volgende afvalstoffen :
1° afvalstoffen, afkomstig van de bouw, de afbraak, de herstelling en het onderhoud van gebouwen, wegen, constructies en kunstwerken met uitzondering van asbesthoudende afvalstoffen, asfalt, hout, plastiek en andere kunststoffen aangewend in de bouwsector;
2° afvalstoffen, afkomstig van het uitgraven van materialen of stoffen in hun natuurlijke staat, voor zover ze afkomstig zijn van geologische afzettingen die tot het tertiair of kwartair tijdperk behoren (zand-, klei-, leem, mergel en grindafzettingen);
3° andere inerte afvalstoffen die voldoen aan de criteria, vermeld in § 4;
```

### employment-contracts-act-1978-recopy-2026-12 p-b347b80d5d4aa0bf68482a0f (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 62.
<Opgeheven bij W 2013-12-26/08, art. 37, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-3ab0087e69161397c2035a5f (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 63.Onder willekeurige afdanking wordt, voor de toepassing van dit artikel, verstaan, het ontslag van een werkman die is aangeworven voor een onbepaalde tijd, om redenen die geen verband houden met de geschiktheid of het gedrag van de werkman of die niet berusten op de noodwendigheden inzake de werking van de onderneming, de instelling of de dienst.
Bij betwisting behoort het aan de werkgever het bewijs te leveren van de voor het ontslag ingeroepen redenen.
Onverminderd artikel 39, § 1, zal de werkgever die een voor een onbepaalde tijd aangeworven werkman op willekeurige wijze afdankt, aan deze werkman een vergoeding moeten betalen die overeenstemt met het loon van zes maanden, behalve indien een andere vergoeding is vastgesteld door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
De in het derde lid bedoelde vergoeding is verschuldigd onafgezien van het feit of de werkman al dan niet met inachtneming van een opzeggingstermijn werd afgedankt; zij kan niet samen genoten worden met de vergoedingen bedoeld in artikel 39, §§ 2 en 3, van deze wet, (in de artikelen 16 tot 18 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden,) (of in artikel 118,§3, van de herstelwet van 22 januari 1985 houdende sociale bepalingen). <KB 1991-05-21/31, art. 7, 022; Inwerkingtreding : 01-05-1991> <W 1985-01-22/30, art. 139, § 2, 009>
(NOTA :
```

### employment-contracts-act-1978-recopy-2026-12 p-3059d93f15fd968f86804121 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 63 , gewijzigd bij de wet van 22 januari 1985 en het koninklijk besluit van 21 mei 1991, houdt op van toepassing te zijn :
1° voor wat betreft de werkgevers die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad, algemeen verbindend verklaard door de Koning, betreffende de motivering van het ontslag door de werkgever;
2° voor wat betreft de werkgevers die niet onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een regeling vergelijkbaar met deze bepaald bij de collectieve arbeidsovereenkomst bedoeld in 1°;
zie <W 2013-12-26/08, art. 38, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-3be9e4e8ed77da626ecc1883 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 64.
<Opgeheven bij W 2013-12-26/08, art. 39, 080; Inwerkingtreding : 01-01-2014>
```

### nar-cao-109-dismissal-reasons p-36859db499de89a68ad1d5b2 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
De sociale partners menen dat het recht voor een werknemer om de concrete redenen die geleid hebben tot zijn
ontslag te kennen een preventief effect kan hebben ten aanzien van procedures ter betwisting van een ontslag.
Wanneer de werknemer immers geïnformeerd wordt over de concrete redenen die aan de grondslag liggen van
zijn ontslag, zal hij kunnen beoordelen of hij dit ontslag kan aanvechten op basis van de ervoor gegeven redenen
of dat hij vrede kan nemen met de ontslagbeslissing van de werkgever. De werkgever wordt er toe aangezet om
zijn beweegredenen te verduidelijken en de werknemer zal zich een geïnformeerd oordeel kunnen vormen,
waardoor gerechtelijke procedures kunnen vermeden worden.
Het recht voor een werknemer om de concrete redenen die geleid hebben tot zijn ontslag te kennen, zal er tevens
voor zorgen dat hij meer concrete elementen in handen kan hebben wanneer hij zijn ontslag aanvecht. Het zal
zodoende voor de werknemer die zijn recht geactiveerd heeft door een verzoek aan de werkgever te richten de
rechtstoegang voor een betwisting van zijn ontslag vergemakkelijken.
Het kennelijk onredelijk ontslag
De tweede krachtlijn van onderhavige collectieve arbeidsovereenkomst bestaat er in dat een schadevergoeding
wordt voorzien voor een werknemer die het slachtoffer is van een kennelijk onredelijk ontslag.
Een kennelijk onredelijk ontslag is een ontslag van een werknemer die is aangeworven voor onbepaalde tijd, dat
gebaseerd is op redenen die geen verband houden met de geschiktheid, of het gedrag van de werknemer, of die
niet berusten op de noodwendigheden inzake de werking van de onderneming, de instelling of de dienst en waar-
toe nooit beslist zou zijn door een normale en redelijke werkgever.
Bovendien wordt de uitoefening van het ontslagrecht van de werkgever afgetoetst aan hetgeen de uitoefening
ervan zou zijn door een normale en redelijke werkgever. De werkgever heeft een beleidsvrijheid wat betreft de
```

### nar-cao-109-dismissal-reasons p-208e795a7c32474db21f15f4 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
leiding van zijn onderneming en kan een keuze maken tussen redelijke beleidsalternatieven. De toevoeging van
het woord “kennelijk” aan de notie “onredelijk” wil precies wijzen op de beleidsvrijheid van de werkgever en de
toetsing in de marge.
Door de notie kennelijk onredelijk ontslag tonen de sociale partners hun wil om te innoveren, daarbij evenwel
aansluitend bij begrippen die reeds in rechtspraak en rechtsleer ingang hadden gevonden. Het artikel 63 van de
wet van 3 juli 1978 met betrekking tot de willekeurige afdanking, dat alleen voor de werklieden gold, zal hier-
mee ophouden van toepassing te zijn. Evenwel blijft de inhoud van artikel 63 van de wet van 3 juli 1978 behou-
den tot 31 december 2015 voor de werknemers waarvoor tijdelijk een verkorte opzegging van toepassing is in
het kader van artikel 70, § 1 van de wet van 26 december 2013. Vanaf 1 januari 2016 zijn de bepalingen van
deze collectieve arbeidsovereenkomst op hen van toepassing. Voor de werknemers waarvoor structureel een
verkorte opzegging van toepassing is in het kader van artikel 70, § 4 van de wet van 26 december 2013, blijft de
inhoud van artikel 63 van de wet van 3 juli 1978 verder gelden.
cao 109/2. 12.02.2014
De werknemer kan evenwel nog steeds misbruik van het ontslagrecht door de werkgever inroepen als toepassing
van de burgerrechtelijke theorie van het rechtsmisbruik indien hij de bestanddelen ervan kan bewijzen. Eveneens
moet de werknemer dan het verband tussen de wijze van het ontslag en de schade en de omvang van de geleden
schade bewijzen.
De collectieve arbeidsovereenkomst is niet van toepassing op de werknemers die het voorwerp uitmaken van een
ontslag waarvoor de werkgever een bijzondere ontslagprocedure vastgelegd bij de wet of een collectieve ar-
beidsovereenkomst moet naleven. Voor de andere ontslagbeschermingen (bv. moederschapsbescherming) geldt
```

### nar-cao-109-dismissal-reasons p-d39da17e794af514572cdda7 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
dat de vergoedingen niet kunnen gecumuleerd worden met de schadevergoeding toegekend voor een kennelijk
onredelijk ontslag. Deze collectieve arbeidsovereenkomst raakt dus uiteraard niet aan de bestaande ontslagbe-
schermingen voorzien in specifieke wetgevingen.
Aangezien de toetsing van de kennelijke onredelijkheid van het ontslag enkel betrekking heeft op de redenen die
geleid hebben tot het ontslag, maakt het recht van de werknemer om de redenen die tot het ontslag hebben geleid
te kennen hier onlosmakelijk deel van uit.
Een aantal specifieke regels ondersteunen, naast de burgerlijke boete die de collectieve arbeidsovereenkomst
hiervoor voorziet, dat de werknemer ook werkelijk kennis krijgt van de redenen die geleid hebben tot zijn ont-
slag, zij het op eigen initiatief van de werkgever of in antwoord op een verzoek van de werknemer.
Bij een betwisting of het ontslag al dan niet kennelijk onredelijk is, wordt een regeling voorzien inzake de be-
wijslast.
Indien de werkgever de redenen van het ontslag heeft meegedeeld met inachtneming van de betreffende bepalin-
gen van de collectieve arbeidsovereenkomst, dan draagt de partij die iets aanvoert daarvan de bewijslast.
Evenwel behoort het aan de werkgever om het bewijs te leveren van de voor het ontslag ingeroepen redenen die
hij niet aan de werknemer heeft meegedeeld met inachtneming van de betreffende bepalingen van de collectieve
arbeidsovereenkomst en die aantonen dat het ontslag niet kennelijk onredelijk is.
Daarnaast behoort het aan de werknemer om het bewijs te leveren van elementen die wijzen op de kennelijke
onredelijkheid van het ontslag wanneer hij geen verzoek heeft ingediend om de redenen van zijn ontslag te ken-
nen met inachtneming van de betreffende bepalingen van de collectieve arbeidsovereenkomst.
x x x
```

### nar-cao-109-dismissal-reasons p-840ed908412a804d28794948 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
§ 5. Voor de werknemers waarvoor structureel een verkorte opzegging van toepassing is in het kader van
```

### nar-cao-109-dismissal-reasons p-ae65c5808c6452481b27a4c6 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
artikel 70, § 4 van de wet van 26 december 2013 betreffende de invoering van een eenheidsstatuut tussen
arbeiders en bedienden inzake de opzeggingstermijnen en de carenzdag en begeleidende maatregelen is
alleen hoofdstuk V van deze collectieve arbeidsovereenkomst van toepassing.
Voor de werknemers waarvoor tijdelijk een verkorte opzegging van toepassing is in het kader van artikel
70, § 1 van de wet van 26 december 2013 is tot 31 december 2015 alleen hoofdstuk V van deze collectie-
ve arbeidsovereenkomst van toepassing. Vanaf 1 januari 2016 vallen deze werknemers onder de toepas-
sing van deze collectieve arbeidsovereenkomst, met uitzondering van hoofdstuk V.
Commentaar
De uitsluiting van ontslagen met het oog op werkloosheid met bedrijfstoeslag en in het kader van een collectief
ontslag voorzien in § 2 doet geen afbreuk aan de gebruikelijke procedures die terzake voorzien zijn in de toepas-
selijke collectieve arbeidsovereenkomsten en regelgeving.
Met “bijzondere ontslagprocedures vastgelegd bij wet” in § 3 worden bijvoorbeeld bedoeld: de procedure die
dient gevolgd te worden voor een ontslag van de werknemersvertegenwoordigers in de ondernemingsraad of in
het Comité voor Preventie en Bescherming op het Werk of de niet-verkozen kandidaten voor deze organen op
basis van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden van
de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede
voor de kandidaat-personeelsafgevaardigden of de procedure die dient gevolgd te worden voor een ontslag van
de preventieadviseurs op basis van de wet van 20 december 2002 betreffende de bescherming van de preventie-
adviseurs.
HOOFDSTUK III – HET RECHT OM DE CONCRETE REDENEN DIE TOT HET ONTSLAG HEBBEN
```

### nar-cao-109-dismissal-reasons p-b73a39b9a5b6a5a186d632b4 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
GELEID TE KENNEN
```

### nar-cao-109-dismissal-reasons p-a509baabd1c7420ec511d431 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 10
Bij betwisting wordt de bewijslast tussen de werkgever en de werknemer als volgt geregeld:
- Indien de werkgever de redenen van het ontslag heeft meegedeeld met inachtneming van artikel 5 of 6, draagt
de partij die iets aanvoert daarvan de bewijslast.
- Het behoort aan de werkgever om het bewijs te leveren van de voor het ontslag ingeroepen redenen die hij
niet aan de werknemer heeft meegedeeld met inachtneming van artikel 5 of 6 en die aantonen dat het ontslag
niet kennelijk onredelijk is.
- Het behoort aan de werknemer om het bewijs te leveren van elementen die wijzen op de kennelijke onrede-
lijkheid van het ontslag wanneer hij geen verzoek heeft ingediend om de redenen van zijn ontslag te kennen
met inachtneming van artikel 4.
cao 109/7. 12.02.2014
HOOFDSTUK V – OVERIGE BEPALINGEN
```

### nar-cao-109-dismissal-reasons p-98689c7ea4e988a7caf6f0fe (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 11
Voor de bij artikel 2, § 5 bedoelde werknemers waarop dit hoofdstuk van toepassing is wordt onder willekeurige
afdanking verstaan een ontslag van een werknemer die is aangeworven voor een onbepaalde tijd, om redenen die
geen verband houden met de geschiktheid of het gedrag van de werknemer of die niet berusten op de noodwen-
digheden inzake de werking van de onderneming, de instelling of de dienst.
Bij betwisting behoort het aan de werkgever het bewijs te leveren van de voor het ontslag ingeroepen redenen.
Onverminderd artikel 39, § 1 van de wet van 3 juli 1978, zal de werkgever die een voor een onbepaalde tijd
aangeworven werknemer op willekeurige wijze afdankt, aan deze werknemer een vergoeding moeten betalen die
overeenstemt met het loon van 6 maanden, behalve indien een andere vergoeding is vastgesteld door een door de
Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
De in het derde lid bedoelde vergoeding is verschuldigd onafgezien van het feit of de werknemer al dan niet met
inachtneming van een opzeggingstermijn werd afgedankt; zij kan niet samen genoten worden met de vergoeding
voorzien in artikel 40 van de Arbeidswet van 16 maart 1971, in de artikelen 16 tot 18 van de wet van 19 maart
1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de
comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-
personeelsafgevaardigden of in artikel 118, § 3, van de herstelwet van 22 januari 1985 houdende sociale bepa-
lingen.
HOOFDSTUK VI – INWERKINGTREDING
```

### nar-cao-109-dismissal-reasons p-8f5afe53e5d2c9cdd3e3ae91 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 12
Deze collectieve arbeidsovereenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 1 april
2014 voor de ontslagen gegeven of betekend vanaf die datum.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd met inachtneming
van een opzeggingstermijn van zes maanden.
De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de Voorzitter
van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen. De andere orga-
nisaties verbinden zich ertoe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespre-
ken.
Gedaan te Brussel, op twaalf februari tweeduizend veertien.
x x x
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de
paritaire comités, vraagt de Nationale Arbeidsraad dat deze overeenkomst bij koninklijk besluit algemeen ver-
bindend wordt verklaard.
-----------------------------
cao 109/8. 12.02.2014
```

### unified-status-act-2013-12-26 p-6efb3adcc3ce869b178623ed (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 37. Artikel 62 van dezelfde wet, gewijzigd bij de wet van 17 juli 1985, wordt opgeheven.
```

### unified-status-act-2013-12-26 p-e82ddfc15d8441bdd1e2682b (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 38. Artikel 63 van dezelfde wet, gewijzigd bij de wet van 22 januari 1985 en het koninklijk besluit van 21 mei 1991, houdt op van toepassing te zijn :
1° voor wat betreft de werkgevers die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad, algemeen verbindend verklaard door de Koning, betreffende de motivering van het ontslag door de werkgever;
2° voor wat betreft de werkgevers die niet onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een regeling vergelijkbaar met deze bepaald bij de collectieve arbeidsovereenkomst bedoeld in 1°.
```

### unified-status-act-2013-12-26 p-4c027d84e4578f15233aa089 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 39. Artikel 64 van dezelfde wet, gewijzigd bij de wet van 18 juli 1985, wordt opgeheven.
```

### nar-cao-109-binding-royal-decree-2014 p-3a24d59f036d073436036dac (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
BELGISCH STAATSBLAD — 20.03.2014 − Ed. 2 — MONITEUR BELGE 22613
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2014/201545] [2014/201545]
9 MAART 2014. — Koninklijk besluit waarbij algemeen verbindend 9 MARS 2014. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst nr. 109 van collective de travail n° 109 du 12 février 2014, conclue au sein du
12 februari 2014, gesloten in de Nationale Arbeidsraad, betreffende Conseil national du Travail, concernant la motivation du licencie-
de motivering van het ontslag (1) ment (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### nar-cao-109-binding-royal-decree-2014 p-da3b5e1e460203e411b387e7 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad; Vu la demande du Conseil national du Travail;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### nar-cao-109-binding-royal-decree-2014 p-f2cb1514f2744d57181fc38c (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst nr. 109 van no 109 du 12 février 2014, reprise en annexe, conclue au sein du Conseil
12 februari 2014, gesloten in de Nationale Arbeidsraad, betreffende de national du Travail, concernant la motivation du licenciement.
motivering van het ontslag.
```

### nar-cao-109-binding-royal-decree-2014 p-2ca2aaa81c304d77a957baaa (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 9 maart 2014. Donné à Bruxelles, le 9 mars 2014.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, La Ministre de l’Emploi,
Mevr. M. DE CONINCK Mme M. DE CONINCK
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Nationale Arbeidsraad Conseil national du Travail
Collectieve arbeidsovereenkomst nr. 109 van 12 februari 2014 Convention collective de travail no 109 du 12 février 2014
Motivering van het ontslag Motivation du licenciement
(Overeenkomst geregistreerd op 18 februari 2014 (Convention enregistrée le 18 février 2014
onder het nummer 119415/CO/300) sous le numéro 119415/CO/300)
VERSLAG RAPPORT
Tengevolge van het arrest van het Grondwettelijk Hof van 7 juli 2011 A la suite de l’arrêt de la Cour constitutionnelle du 7 juillet 2011
inzake de opzeggingstermijnen en de carenzdag startten onderhande- relatif aux délais de préavis et au jour de carence, les partenaires
lingen tussen de sociale partners en de regering over het wegwerken sociaux et le gouvernement ont entamé des négociations concernant la
```

### nar-cao-109-binding-royal-decree-2014 p-98c9e184f691e891dd0e6460 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
houdende bijzondere ontslagregeling voor de personeelsafgevaardig- délégués du personnel aux conseils d’entreprise et aux comités de
den in de ondernemingsraden en in de comités voor veiligheid, sécurité, d’hygiène et d’embellissement des lieux de travail, ainsi que
gezondheid en verfraaiing van de werkplaatsen alsmede voor de pour les candidats-délégués du personnel, ou à l’article 118, § 3, de
kandidaat-personeelsafgevaardigden of in artikel 118, § 3, van de la loi de redressement du 22 janvier 1985 portant des dispositions
herstelwet van 22 januari 1985 houdende sociale bepalingen. sociales.
HOOFDSTUK VI. — Inwerkingstreding CHAPITRE VI. — Entrée en vigueur
```

### nar-cao-109-binding-royal-decree-2014 p-a2dab88958050437ee185623 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 12. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 12. La présente convention collective de travail est conclue
onbepaalde duur. Zij treedt in werking op 1 april 2014 voor de pour une durée indéterminée. Elle entre en vigueur le 1er avril 2014
ontslagen gegeven of betekend vanaf die datum pour les congés donnés ou notifiés à partir de cette date.
Zij kan op verzoek van de meest gerede ondertekenende partij Elle pourra être révisée ou dénoncée à la demande de la partie
worden herzien of opgezegd met inachtneming van een opzeggingster- signataire la plus diligente, moyennant un préavis de six mois.
mijn van zes maanden.
De organisatie die het initiatief tot herziening of opzegging neemt, L’organisation qui prend l’initiative de la révision ou de la dénon-
moet in een gewone brief aan de Voorzitter van de Nationale ciation doit indiquer, par lettre ordinaire adressée au Président du
Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen Conseil national du Travail, les motifs et déposer des propositions
indienen. De andere organisaties verbinden zich ertoe deze binnen een d’amendements que les autres organisations s’engagent à discuter
maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken. au sein du Conseil national du Travail dans le délai d’un mois de
leur réception.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 9 mars 2014.
9 maart 2014.
De Minister van Werk, La Ministre de l’Emploi,
Mevr. M. DE CONINCK Mme M. DE CONINCK
```

### nar-cao-109-binding-royal-decree-2014 p-0e566c6a583f800a6c8993a7 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
§ 4. Hoofdstuk III van deze collectieve arbeidsovereenkomst is niet § 4. Le chapitre III de la présente convention collective de travail
van toepassing wanneer toepassing wordt gemaakt van artikel 35 van ne s’applique pas lorsque l’article 35 de la loi du 3 juillet 1978 relative
de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten. aux contrats de travail est appliqué.
```

### nar-cao-109-binding-royal-decree-2014 p-441fd2be0a1b3982a1d9788c (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
§ 5. Voor de werknemers waarvoor structureel een verkorte opzeg- § 5. Pour les travailleurs auxquels s’applique structurellement un
ging van toepassing is in het kader van artikel 70, § 4, van de wet van préavis réduit dans le cadre de l’article 70, § 4, de la loi du
26 december 2013 betreffende de invoering van een eenheidsstatuut 26 décembre 2013 concernant l’introduction d’un statut unique entre
tussen arbeiders en bedienden inzake de opzeggingstermijnen en de ouvriers et employés en ce qui concerne les délais de préavis et le jour
carenzdag en begeleidende maatregelen is alleen hoofdstuk V van deze de carence ainsi que de mesures d’accompagnement, seul le chapitre V
collectieve arbeidsovereenkomst van toepassing. de la présente convention collective de travail s’applique.
Voor de werknemers waarvoor tijdelijk een verkorte opzegging van Pour les travailleurs auxquels s’applique temporairement un préavis
toepassing is in het kader van artikel 70, § 1, van de wet van réduit dans le cadre de l’article 70, § 1er, de la loi du 26 décembre 2013,
26 december 2013 is tot 31 december 2015 alleen hoofdstuk V van deze seul le chapitre V de la présente convention collective de travail
collectieve arbeidsovereenkomst van toepassing. Vanaf 1 januari 2016 s’applique jusqu’au 31 décembre 2015. A partir du 1er janvier 2016,
vallen deze werknemers onder de toepassing van deze collectieve ces travailleurs tombent sous l’application de la présente convention
arbeidsovereenkomst, met uitzondering van hoofdstuk V. collective de travail, à l’exception du chapitre V.
Commentaar Commentaire
De uitsluiting van ontslagen met het oog op werkloosheid met L’exclusion des licenciements en vue du chômage avec complément
bedrijfstoeslag en in het kader van een collectief ontslag voorzien in § 2 d’entreprise et dans le cadre d’un licenciement collectif qui est prévue
doet geen afbreuk aan de gebruikelijke procedures die terzake voorzien au § 2 ne porte pas préjudice aux procédures habituelles prévues en la
zijn in de toepasselijke collectieve arbeidsovereenkomsten en regelge- matière dans les conventions collectives de travail et la réglementation
ving. applicables.
Met ″bijzondere ontslagprocedures vastgelegd bij wet″ in § 3 worden Par « procédure spéciale de licenciement fixée par la loi » au § 3,
bijvoorbeeld bedoeld: de procedure die dient gevolgd te worden voor on entend par exemple : la procédure qui doit être suivie pour le
```

### nar-cao-109-binding-royal-decree-2014 p-90f332eff092f6f8dafae858 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
een ontslag van de werknemersvertegenwoordigers in de onderne- licenciement des représentants des travailleurs au conseil d’entreprise
mingsraad of in het Comité voor Preventie en Bescherming op het Werk et au comité pour la prévention et la protection au travail ainsi que des
of de niet-verkozen kandidaten voor deze organen op basis van de wet candidats non élus à ces organes sur la base de la loi du 19 mars 1991
van 19 maart 1991 houdende bijzondere ontslagregeling voor de portant un régime de licenciement particulier pour les délégués du
personeelsafgevaardigden van de ondernemingsraden en in de comités personnel aux conseils d’entreprise et aux comités de sécurité, d’hygiène
voor veiligheid, gezondheid en verfraaiing van de werkplaatsen et d’embellissement des lieux de travail, ainsi que pour les candidats
alsmede voor de kandidaat-personeelsafgevaardigden of de procedure délégués du personnel, ou la procédure qui doit être suivie pour le
die dient gevolgd te worden voor een ontslag van de preventieadvi- licenciement des conseillers en prévention sur la base de la loi du
seurs op basis van de wet van 20 december 2002 betreffende de 20 décembre 2002 portant protection des conseillers en prévention.
bescherming van de preventieadviseurs.
HOOFDSTUK III. — Het recht om de concrete redenen CHAPITRE III. — Le droit de connaître les motifs concrets
die tot het ontslag hebben geleid te kennen qui ont conduit au licenciement
```

### nar-cao-109-binding-royal-decree-2014 p-6696a03341862c57c3549c1a (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 10. Bij betwisting wordt de bewijslast tussen de werkgever en Art. 10. En cas de contestation, la charge de la preuve entre
de werknemer als volgt geregeld : l’employeur et le travailleur est réglée de la manière suivante :
- Indien de werkgever de redenen van het ontslag heeft meegedeeld - Si l’employeur a communiqué les motifs du licenciement dans le
met inachtneming van artikel 5 of 6, draagt de partij die iets aanvoert respect de l’article 5 ou de l’article 6, la partie qui allègue des faits
daarvan de bewijslast. en assume la charge de la preuve.
- Het behoort aan de werkgever om het bewijs te leveren van de voor - Il appartient à l’employeur de fournir la preuve des motifs du
het ontslag ingeroepen redenen die hij niet aan de werknemer heeft licenciement invoqués qu’il n’a pas communiqués au travailleur dans
meegedeeld met inachtneming van artikel 5 of 6 en die aantonen dat het le respect de l’article 5 ou de l’article 6 et qui démontrent que le
ontslag niet kennelijk onredelijk is. licenciement n’est pas manifestement déraisonnable.
- Het behoort aan de werknemer om het bewijs te leveren van - Il appartient au travailleur de fournir la preuve d’éléments qui
elementen die wijzen op de kennelijke onredelijkheid van het ontslag indiquent le caractère manifestement déraisonnable du licenciement
wanneer hij geen verzoek heeft ingediend om de redenen van zijn lorsqu’il n’a pas introduit de demande visant à connaître les motifs
ontslag te kennen met inachtneming van artikel 4. de son licenciement dans le respect de l’article 4.
HOOFDSTUK V. — Overige bepalingen CHAPITRE V. — Autres dispositions
```

### nar-cao-109-binding-royal-decree-2014 p-1b854b9991a4b249d511fe95 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 11. Voor de bij artikel 2, § 5, bedoelde werknemers waarop dit Art. 11. Pour les travailleurs visés à l’article 2, § 5, auxquels le
hoofdstuk van toepassing is wordt onder willekeurige afdanking présent chapitre s’applique, on entend par licenciement abusif le
verstaan een ontslag van een werknemer die is aangeworven voor een licenciement d’un travailleur engagé pour une durée indéterminée
onbepaalde tijd, om redenen die geen verband houden met de pour des motifs qui n’ont aucun lien avec l’aptitude ou la conduite
geschiktheid of het gedrag van de werknemer of die niet berusten op de du travailleur ou qui ne sont pas fondés sur les nécessités du
noodwendigheden inzake de werking van de onderneming, de instel- fonctionnement de l’entreprise, de l’établissement ou du service.
ling of de dienst.
Bij betwisting behoort het aan de werkgever het bewijs te leveren van En cas de contestation, il appartient à l’employeur de fournir la
de voor het ontslag ingeroepen redenen. preuve des motifs invoqués pour le licenciement.
Onverminderd artikel 39, § 1, van de wet van 3 juli 1978, zal de Sans préjudice de l’article 39, § 1er, de la loi du 3 juillet 1978,
werkgever die een voor een onbepaalde tijd aangeworven werknemer l’employeur qui licencie abusivement un travailleur engagé pour une
op willekeurige wijze afdankt, aan deze werknemer een vergoeding durée indéterminée est tenu de payer à ce travailleur une indemnité
moeten betalen die overeenstemt met het loon van 6 maanden, behalve correspondant à six mois de rémunération, sauf si une autre indemni-
indien een andere vergoeding is vastgesteld door een door de Koning sation est prévue par une convention collective de travail rendue
algemeen verbindend verklaarde collectieve arbeidsovereenkomst. obligatoire par le Roi.
De in het derde lid bedoelde vergoeding is verschuldigd onafgezien L’indemnité visée au troisième alinéa est due indépendamment
van het feit of de werknemer al dan niet met inachtneming van een du fait que le travailleur a été licencié avec ou sans préavis; elle ne
opzeggingstermijn werd afgedankt; zij kan niet samen genoten worden peut être cumulée avec l’indemnité prévue à l’article 40 de la loi
met de vergoeding voorzien in artikel 40 van de Arbeidswet van du 16 mars 1971 sur le travail, aux articles 16 à 18 de la loi du
16 maart 1971, in de artikelen 16 tot 18 van de wet van 19 maart 1991 19 mars 1991 portant un régime de licenciement particulier pour les
```

### unified-status-act-2013-12-26 p-4d493570f69d3307b88bc988 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 69.Het tweede deel wordt berekend in functie van de ononderbroken dienstanciënniteit verworven vanaf 1 januari 2014.
De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging.
[1 ...]1
----------
(1)<W 2023-03-20/07, art. 4, 003; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-550aad9ed9b25c6984267dea (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 70.§ 1. In afwijking van artikel 37/2, §§ 1 en 2, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en artikel 67, moeten, voor de opzeggingen ter kennis gebracht tussen 1 januari 2014 en 31 december 2017, de opzeggingstermijnen bepaald in paragraaf 2 worden nageleefd, indien de opzeggingstermijn, in geval van opzegging gegeven door de werkgever, op 31 december 2013 werd vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en op die datum lager was dan de termijn bepaald in paragraaf 2, eerste lid.
Het eerste lid is niet van toepassing wanneer de opzeggingstermijn, vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en lager dan paragraaf 2, eerste lid, slechts betrekking heeft op een anciënniteit beperkt tot één jaar.
Dit artikel is evenwel niet van toepassing op de bij koninklijk besluit vastgestelde opzeggingstermijnen in het kader van een herstructurering, met het oog op een rustpensioen of in het kader van een stelsel van werkloosheid met bedrijfstoeslag.
§ 2. De na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werkgever in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :
- twee weken wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen zes maanden en minder dan vijf jaar anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen vijf jaar en minder dan tien jaar anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen tien jaar en minder dan vijftien jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen vijftien jaar en minder dan twintig jaar anciënniteit tellen;
- zestien weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.
De na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werknemer in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :
- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- twee weken wat de werknemers betreft die tussen drie maanden en minder dan vijf jaar anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen vijf jaar en minder dan tien jaar anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen tien jaar en minder dan vijftien jaar anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen vijftien jaar en minder dan twintig jaar anciënniteit tellen;
- acht weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.
§ 3. Bij collectieve arbeidsovereenkomst gesloten in een paritair comité of een paritair subcomité kunnen de bij paragraaf 2 bepaalde opzeggingstermijnen sneller evolueren in de richting van de opzeggingstermijnen bepaald in artikel 37/2, §§ 1 en 2 van voornoemde wet van 3 juli 1978.
§ 4. In afwijking van paragraaf 1, zijn de opzeggingstermijnen bepaald in paragraaf 2 van toepassing, op de werkgevers en de werknemers, indien cumulatief aan de volgende voorwaarden is voldaan :
```

### unified-status-act-2013-12-26 p-c9cd0a92de19154975e37885 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
1° de opzeggingstermijn werd op 31 december 2013 vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en was op die datum lager dan de termijn bepaald in de tweede paragraaf;
2° de werknemer heeft geen vaste plaats van tewerkstelling;
3° de werknemer voert gewoonlijk op tijdelijke en mobiele werkplaatsen één of meer van volgende activiteiten uit :
a) graafwerken;
b) grondwerken;
c) funderings- en verstevigingswerken;
d) waterbouwkundige werken;
e) wegenwerken;
f) landbouwwerken;
g) plaatsing van nutsleidingen;
h) bouwwerken;
i) montage en demontage van, inzonderheid geprefabriceerde elementen, liggers en kolommen;
j) inrichtings- of uitrustingswerken;
k) verbouwingswerken;
l) vernieuwbouw;
m) herstellingswerken;
n) ontmantelingswerken;
o) sloopwerken;
p) instandhoudingswerken;
q) onderhouds-, schilder- en reinigingswerken;
```

### unified-status-act-2013-12-26 p-68cf02870ed91a1991a423aa (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
r) saneringswerken;
s) afwerkingswerkzaamheden behorende bij één of meer werken bedoeld in de punten a) tot r).
(NOTA : bij arrest nr 116/2015 van 17-09-2015 (B.St. 13-11-2015,p. 68497), heeft het Grondwettelijk Hof dit artikel 70,§4 vernietigd en bediende inzake de opzegginstermijnen en de carenzdag en handhaaft de gevolgen van de vernietigde bepalingen tot 31 december 2017)
Afdeling 2. - Begeleidende maatregelen
```

### unified-status-act-2013-12-26 p-2185028e0bced4241a3cb164 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 71. De proefbedingen opgenomen in een arbeidsovereenkomst waarvan de uitvoering een aanvang heeft genomen vóór 1 januari 2014, blijven hun gevolgen behouden tot het verstrijken van deze bedingen en de regels die gelden tot 31 december 2013 worden toegepast op deze proefbedingen tot het verstrijken van deze bedingen.
```

### unified-status-act-2013-12-26 p-edf99391c00c44c565054b5d (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 109. Artikel 103, § 1, 3°, van dezelfde wet, gewijzigd bij het koninklijk besluit van 5 november 2002, wordt aangevuld met de woorden ", of op een ontslagcompensatievergoeding bedoeld in artikel 7, § 1, derde lid, zf), van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
HOOFDSTUK 6. - Inwerkingtreding en slotbepalingen
```

### unified-status-act-2013-12-26 p-5c4a9b47f4d1d138bbea1eca (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 110.Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96, dat in werking treedt op een datum bepaald door de Koning.
(NOTA : Inwerkingtreding van art. 96 vastgesteld op 01-01-2016 door KB 2014-04-24/47, art. 6, 1°)
```

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 111. De opzeggingen betekend vóór de inwerkingtreding van deze wet blijven al hun gevolgen behouden.
```

### constitutional-court-2015-116 p-88779b5e1217cd4d5e8ce74d (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
ertoe strekt de niet-toepassing van de nieuwe termijnen voor de periode die aan die datum
voorafgaat, te compenseren.
B.26.4. De Ministerraad voert nog aan dat de arbeiders die vallen onder de afwijkende
regeling van artikel 70 van de Wet Eenheidsstatuut bepaalde voordelen blijven genieten, zoals
de bij de wet van 12 april 2011 ingevoerde ontslaguitkering (artikel 98 van de Wet
Eenheidsstatuut) en eventuele aanvullende vergoedingen (artikel 94 van de Wet
Eenheidsstatuut). Het volstaat evenwel niet om te wijzen op een aantal maatregelen die in
45
bepaalde omstandigheden in het voordeel kunnen zijn van die werknemers om te dezen het
verschil in behandeling wat de ontslagcompensatievergoeding betreft te kunnen
verantwoorden.
B.27. De bestreden maatregel berust derhalve niet op een redelijke verantwoording.
Het tweede middel is gegrond in zoverre het de schending aanvoert van de artikelen 10 en
11 van de Grondwet. In artikel 97 van de Wet Eenheidsstatuut dient het volgende lid te
worden vernietigd : « De werknemer op wie artikel 70 van voormelde wet van toepassing is,
is uitgesloten van het toepassingsgebied van de ontslagcompensatievergoeding ».
B.28. Nu een onderzoek van de overige in het tweede middel aangehaalde
referentienormen niet kan leiden tot een ruimere vernietiging, is er geen aanleiding om het
middel in dat opzicht te onderzoeken.
B.29. De Ministerraad en de tussenkomende partij vragen dat het Hof, indien het zou
```

### constitutional-court-2015-116 p-3041e85f02dd30bae228e576 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
besluiten tot de vernietiging van de bestreden bepaling, de gevolgen ervan zou handhaven
gedurende een zekere tijd.
B.30. Rekening houdend met het feit dat de gevolgen van artikel 70, § 4, van de Wet
Eenheidsstatuut worden gehandhaafd tot 31 december 2017, dienen de gevolgen van het
vernietigde lid van artikel 97 tot die datum te worden gehandhaafd.
46
Om die redenen,
het Hof
- vernietigt artikel 70, § 4, van de wet van 26 december 2013 betreffende de invoering
van een eenheidsstatuut tussen arbeiders en bedienden inzake de opzeggingstermijnen en de
carenzdag en begeleidende maatregelen;
- vernietigt in artikel 97 van dezelfde wet, het lid « De werknemer op wie artikel 70 van
voormelde wet van toepassing is, is uitgesloten van het toepassingsgebied van de
ontslagcompensatievergoeding. »;
- handhaaft de gevolgen van de vernietigde bepalingen tot 31 december 2017.
Aldus gewezen in het Nederlands, het Frans en het Duits, overeenkomstig artikel 65 van
de bijzondere wet van 6 januari 1989 op het Grondwettelijk Hof, op 17 september 2015.
De griffier, De voorzitter,
P.-Y. Dutilleux A. Alen
```

### constitutional-court-2015-116 p-32179704e45a5f775762fa7c (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
gesloten in een paritair comité of in een paritair subcomité « sneller [kunnen] evolueren in de
richting van de opzeggingstermijnen bepaald in artikel 37/2, §§ 1 en 2 van voornoemde wet
van 3 juli 1978 », maar met die loutere mogelijkheid wordt de discriminatie van de overige
arbeiders nochtans niet verholpen.
B.16. De bestreden maatregel van artikel 70, § 4, van de Wet Eenheidsstatuut – die een
permanent verschil in behandeling laat voortbestaan tussen arbeiders en bedienden wat de
opzeggingstermijnen betreft – berust niet op een redelijke verantwoording.
Het eerste middel is gegrond in zoverre het de schending aanvoert van de artikelen 10 en
11 van de Grondwet. Artikel 70, § 4, van de Wet Eenheidsstatuut dient te worden vernietigd.
B.17. Nu een onderzoek van de overige in het eerste middel aangehaalde
referentienormen niet kan leiden tot een ruimere vernietiging, is er geen aanleiding om het
middel in dat opzicht te onderzoeken.
38
B.18.1. De Ministerraad en de tussenkomende partij vragen dat het Hof, indien het zou
besluiten tot de vernietiging van de bestreden bepaling, de gevolgen ervan zou handhaven
gedurende een zekere tijd.
B.18.2. Er blijft krachtens de huidige regeling van artikel 70, § 1, van de Wet
Eenheidsstatuut nog altijd een substantieel verschil bestaan tussen arbeiders en bedienden wat
hun opzeggingstermijnen betreft, maar dat verschil houdt ten minste op te bestaan op
1 januari 2018. De regeling van dat artikel zal in ieder geval op de meeste arbeiders uit de
```

### constitutional-court-2015-116 p-4b1ccc6a444fcf524d21d737 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
bouwsector van toepassing zijn.
Wat het voorliggende verschil in behandeling betreft, zou een niet-gemoduleerde
vernietiging van het bestreden artikel 70, § 4, leiden tot een aanzienlijke rechtsonzekerheid en
een groot aantal werkgevers die, door die vernietiging, onmiddellijk zouden worden
geconfronteerd met de verplichting om heel wat langere opzeggingstermijnen dan die welke
bij de bestreden bepaling zijn vastgesteld in acht te nemen, in ernstige financiële
moeilijkheden kunnen brengen.
B.19. De gevolgen van het vernietigde artikel 70, § 4, moeten derhalve tot uiterlijk
31 december 2017 worden gehandhaafd.
Ten aanzien van artikel 97 van de wet van 26 december 2013
Wat de bestreden bepaling betreft
B.20. In het tweede middel, gericht tegen artikel 97 van de Wet Eenheidsstatuut, klagen
de verzoekende partijen aan dat zowel de werknemers die vallen onder de regeling van
```

### constitutional-court-2015-116 p-244a23eedb0ee4a2d1f06acf (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
artikel 70, § 4, van die wet als de werknemers die vallen onder de regeling van artikel 70, § 1
ervan worden uitgesloten van de ontslagcompensatievergoeding die krachtens de bestreden
bepaling aan andere werknemers wordt toegekend. Werknemers die vallen onder de regeling
van artikel 70, § 1, van de Wet Eenheidsstatuut, blijven tot 31 december 2017 verstoken van
die vergoeding, terwijl werknemers die vallen onder de regeling van artikel 70, § 4, van die
wet voor onbepaalde tijd worden uitgesloten.
39
De verzoekende partijen voeren een schending aan van de artikelen 10, 11 en 23 van de
Grondwet, al dan niet in samenhang gelezen met artikel 26 van het Internationaal Verdrag
inzake burgerrechten en politieke rechten, met artikel 4, lid 4, van het herziene Europees
Sociaal Handvest, met artikel 31 van het Handvest van de grondrechten van de Europese Unie
en met artikel 7 van het Internationaal Verdrag inzake economische, sociale en culturele
rechten.
B.21. Artikel 97 van de Wet Eenheidsstatuut bepaalt :
« In artikel 7 van de besluitwet van 28 december 1944 betreffende de maatschappelijke
zekerheid der arbeiders, laatstelijk gewijzigd bij de wet van 1 februari 2011, worden de
volgende wijzigingen aangebracht :
1° § 1, derde lid, wordt aangevuld met de bepalingen onder zf), luidende :
‘ zf) met behulp van de instellingen opgericht krachtens punt i), onder de voorwaarden
en de nadere regels die door de Koning worden vastgesteld, de uitbetaling verzekeren van een
```

### constitutional-court-2015-116 p-b755c158de6423e079a6d212 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 2 van het koninklijk besluit van 13 januari 1982 « tot vaststelling van de
opzeggingstermijnen in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf
ressorteren » bepaalde :
« Is de overeenkomst voor onbepaalde tijd gesloten, dan heeft ieder der partijen het recht
om die te beëindigen door opzegging aan de andere onder de volgende voorwaarden :
a) wanneer het werklieden betreft die minder dan zes maand ononderbroken in dienst
van dezelfde onderneming zijn, is de door de werkgever in acht te nemen opzeggingstermijn
op drie dagen en deze welke door de werkman dient nageleefd, op één werkdag vastgesteld;
b) wanneer het werklieden betreft die van zes maand tot minder dan drie jaar
ononderbroken in dienst van dezelfde onderneming zijn, is de door de werkgever in acht te
nemen opzeggingstermijn op veertien dagen en deze welke door de werkman dient nageleefd,
op zeven dagen vastgesteld.
[…] ».
Bij koninklijk besluit van 10 december 2012 « tot vaststelling van de
opzeggingstermijnen voor de werklieden, waarop artikel 65/1 van de wet van 3 juli 1978
betreffende de arbeidsovereenkomsten van toepassing is, van de ondernemingen die onder het
Paritair Comité voor het bouwbedrijf ressorteren (PC 124) », dat in werking is getreden op
1 januari 2013, werden de opzeggingstermijnen voor die arbeiders bepaald als volgt :
« Art. 3. In afwijking van de bepalingen van artikel 59, tweede en derde lid, van de wet
van 3 juli 1978 betreffende de arbeidsovereenkomsten wordt, wanneer de opzegging van de
```

### constitutional-court-2015-116 p-e088739f40863104e812e940 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
werkgever uitgaat, de te geven opzeggingstermijn bij het beëindigen van de
arbeidsovereenkomst voor werklieden, gesloten voor onbepaalde tijd, vastgesteld op :
a) vier werkdagen wat de werklieden betreft die minder dan zes maanden anciënniteit in
de onderneming tellen;
b) zestien dagen wat de werklieden betreft die tussen zes maanden en minder dan drie
jaren anciënniteit in de onderneming tellen;
c) tweeëndertig dagen wat de werklieden betreft die tussen drie en minder dan twintig
jaren anciënniteit in de onderneming tellen;
33
d) vierenzestig dagen wat de werklieden betreft die twintig of meer jaren anciënniteit in
de onderneming tellen. Voor de toepassing van dit artikel wordt als werkdag beschouwd,
iedere kalenderdag, met uitzondering van de zondagen, feestdagen en dagen waarop,
krachtens de voor de bouwnijverheid geldende reglementering, niet mag worden gewerkt ».
Voor de arbeiders die ressorteerden uit de bouwsector (paritair comité nr. 124) waren er
dus op 31 december 2013 opzeggingstermijnen die lager waren dan die welke zijn vastgesteld
bij artikel 70, § 2, van de Wet Eenheidsstatuut.
B.10. De toepassing van het eerste criterium van artikel 70, § 4, van de Wet
Eenheidsstatuut heeft betrekking op werknemers die ressorteren onder een van de paritaire
comités in sectoren waarvoor opzeggingstermijnen zijn vastgesteld die op 31 december 2013
lager waren dan die van de sectoren waarvoor de op 10 februari 2000 bij koninklijk besluit
```

### constitutional-court-2015-116 p-04f2eac140e5506cc09c02e7 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
algemeen bindend verklaarde collectieve arbeidsovereenkomst nr. 75, gesloten in de
Nationale Arbeidsraad, betreffende de opzeggingstermijnen van de werklieden (Belgisch
Staatsblad, 26 februari 2000), van toepassing was, nu de opzeggingstermijnen van die cao
nr. 75 bij ontslag door de werkgever voor een arbeider met een anciënniteit van zes maanden
of meer, dezelfde zijn als die van artikel 70, § 2, van de Wet Eenheidsstatuut alsook van het
vroegere artikel 59 van de Arbeidsovereenkomstenwet, zoals aangevuld bij artikel 4 van de
wet van 22 april 2003, wanneer de opzegging uitging van een werkgever die niet onder het
toepassingsgebied valt van de wet van 5 december 1968 betreffende de collectieve
arbeidsovereenkomsten en de paritaire comités.
Die regelingen hebben alle gemeen dat zij betrekking hebben op de situatie van arbeiders
(werklieden), niet van bedienden, wat de opzeggingstermijnen betreft.
Het door de wetgever gekozen eerste criterium van artikel 70, § 4, van de Wet
Eenheidsstatuut blijft derhalve, zij het onrechtstreeks, gebaseerd op het onderscheid tussen
arbeiders en bedienden.
B.11. Het eerste criterium van artikel 70, § 4, van de Wet Eenheidsstatuut, in de
hypothese van een opzegging door de werkgever, is hetzelfde als dat voor de toepassing van
```

### constitutional-court-2015-116 p-ccad7cc2c821ba34e3fa8dcd (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
van de artikelen 61 of 65/3, § 2, van de Arbeidsovereenkomstenwet een opzeggingstermijn
was bepaald die lager was dan de termijn bepaald in artikel 70, § 2, van de Wet
Eenheidsstatuut.
32
Op basis van artikel 61 van de Arbeidsovereenkomstenwet waren voor de arbeiders uit de
bouwsector specifieke, van artikel 59, tweede en derde lid, van die wet afwijkende
opzeggingstermijnen vastgesteld.
```

### pc124-notice-periods-royal-decree-2012-12-10 p-1e057708ac0fd05e2eec56ea (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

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
Dossiernummer : 2012121009
Naar boven
Naar boven
```

### pc124-notice-periods-royal-decree-2012-12-10 p-676732458d29506b6de052a1 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Titel
2012206733
10 DECEMBER 2012. - Koninklijk besluit tot vaststelling van de opzeggingstermijnen voor de werklieden, waarop artikel 65/1 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten van toepassing is, van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren (PC 124)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 januari 2013
Nummer: 2012206733
bladzijde: 4
Dossiernummer: 2012-12-10/09
Inwerkingtreding : 1 januari 2013
```

### pc124-notice-periods-royal-decree-2012-12-10 p-7c5f1fb00b86ec934fb4eb8d (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Inhoudstafel
```

### pc124-notice-periods-royal-decree-2012-12-10 p-f06ab04bd63ccfcf82a88f9c (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 7. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 december 2012.
ALBERT
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-notice-periods-royal-decree-2012-12-10 p-e8d4f85cd8962edc7235f595 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de artikelen 61, § 1 en 64, genummerd bij de wet van 20 juli 1991;
Gelet op het voorstel van het Paritair Comité voor het bouwbedrijf;
Gelet op advies 52.017/1 van de Raad van State, gegeven op 4 oktober 2012 met toepassing van artikel 84, § 1, eerste lid, 1°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-notice-periods-royal-decree-2012-12-10 p-af5aa594a086e68e700c36ca (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2012/12/10/2012206733/justel Link kopiëren
Beeld van de officiële publicatie
```

### pc124-notice-periods-royal-decree-2012-12-10 p-992ffe177a4a1bda34ca0446 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 2. Voor de toepassing van dit besluit, verstaat men onder werklieden, de werklieden en de werksters waarop artikel 65/1 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten van toepassing is.
```

### pc124-notice-periods-royal-decree-2012-12-10 p-29227defb532b364e6fda99e (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 3. In afwijking van de bepalingen van artikel 59, tweede en derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten wordt, wanneer de opzegging van de werkgever uitgaat, de te geven opzeggingstermijn bij het beëindigen van de arbeidsovereenkomst voor werklieden, gesloten voor onbepaalde tijd, vastgesteld op :
a) vier werkdagen wat de werklieden betreft die minder dan zes maanden anciënniteit in de onderneming tellen;
b) zestien dagen wat de werklieden betreft die tussen zes maanden en minder dan drie jaren anciënniteit in de onderneming tellen;
c) tweeëndertig dagen wat de werklieden betreft die tussen drie en minder dan twintig jaren anciënniteit in de onderneming tellen;
d) vierenzestig dagen wat de werklieden betreft die twintig of meer jaren anciënniteit in de onderneming tellen. Voor de toepassing van dit artikel wordt als werkdag beschouwd, iedere kalenderdag, met uitzondering van de zondagen, feestdagen en dagen waarop, krachtens de voor de bouwnijverheid geldende reglementering, niet mag worden gewerkt.
```

### pc124-notice-periods-royal-decree-2012-12-10 p-2b23f06e9cb8cb77e06104d2 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 4. In de gevallen bedoeld onder artikel 3, a., mag de werknemer met behoud van loon van het werk wegblijven gedurende een halve arbeidsdag om een nieuwe dienstbetrekking te zoeken.
```

