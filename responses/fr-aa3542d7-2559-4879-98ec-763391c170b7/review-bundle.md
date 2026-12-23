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

## lk-cf434c02-6499-45eb-a250-046101bf72c4

- inputSha256: `e9bb5785d93525ef708ec430be4b89a6dc2775bee3969d14fb39f0ec92686bae`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-8316f83e0704611da62bc454 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0c237156d1c4842af08d0c8 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-824536317db737657474fcad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cf434c02-6499-45eb-a250-046101bf72c4","kind":"financial","title":"Brussels road works ordinance art. 81 § 2: an administrative fine of 100 to 18,750 euro applies to anyone who starts a site exempt from an execution permit without submitting the site execution declaration (art. 47) or without respecting the declaration period (art. 49), or who ignores the rules of art. 63 § 1 or any other rule of an execution permit or of specific execution conditions, the site hours of art. 64 § 1 or the rules of art. 65 § 1","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0c237156d1c4842af08d0c8","quote":"Is beboetbaar met een administratieve boete van 100 euro tot 18.750 euro, eenieder die :"},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0c237156d1c4842af08d0c8","quote":"een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de verklaring van uitvoering van de bouwplaats te hebben bezorgd zoals bedoeld in artikel 47 ;"},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0c237156d1c4842af08d0c8","quote":"een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de aangiftetermijn te hebben gerespecteerd zoals bedoeld in artikel 49 ;"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0c237156d1c4842af08d0c8","quote":"op welke wijze dan ook de voorschriften negeert die bedoeld zijn in artikel 63, § 1, of elk ander voorschrift dat deel uitmaakt van een uitvoeringsvergunning of van bijzondere uitvoeringsvoorwaarden ;"},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0c237156d1c4842af08d0c8","quote":"op welke wijze dan ook de werfuren negeert die bedoeld zijn in artikel 64, "},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0c237156d1c4842af08d0c8","quote":"zich niet houdt aan de voorschriften als bedoeld in artikel 65"}],"actor":{"text":"Anyone starting or carrying out a road works site in the Brussels-Capital Region.","evidenceIds":["e1"]},"action":{"text":"Risks an administrative fine of 100 to 18,750 euro.","evidenceIds":["e1"]},"conditions":[{"text":"Starting a site exempt from an execution permit without having submitted the site execution declaration of art. 47.","evidenceIds":["e2"]},{"text":"Starting a site exempt from an execution permit without respecting the declaration period of art. 49.","evidenceIds":["e3"]},{"text":"Ignoring in any way the rules of art. 63 § 1 or any other rule forming part of an execution permit or of specific execution conditions.","evidenceIds":["e4"]},{"text":"Ignoring in any way the site hours (werfuren) of art. 64 § 1.","evidenceIds":["e5"]},{"text":"Not complying with the rules of art. 65 § 1.","evidenceIds":["e6"]}],"quantities":[{"text":"Fine range 100 euro to 18,750 euro.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…). The archive shows general entry into force on 1 October 2019 with listed exceptions; amendments after the archive date and the text in force on 9 December 2026 were not verified.","The content of arts. 47, 49, 63 § 1, 64 § 1 and 65 § 1 is outside this batch and is recorded elsewhere: declaration and declaration period (lk-9a681e76), site management duties (lk-8c1151bc), duty to use the widest authorised site hours (lk-00ffdbce), clearing the site within three working days after the works (lk-5c098515). Art. 64 § 1 itself sets no hours; the hours are in art. 39 of the implementing decree of 4 April 2019 (lk-693a8863), which was read for this review only for arts. 29, 42 to 45 and 49.","Cumulation cap and repeat-offence rules are in §§ 6-7 (separate propositions). Art. 81 § 8 lets the Government index the amounts, and art. 44 of the archived implementing decree of 4 April 2019 (brussels-road-works-implementing-decree-2019-04-04, French text) does so: the amount of the fine is multiplied by the consumer price index of the month in which the fine is imposed and divided by the index of the month in which that decree was published (April 2019). The amounts quoted here are therefore base amounts; the index figures and the amounts applying on 10 December 2026 were not verified.","Check wording against the authentic Moniteur belge publication or the French text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4

- inputSha256: `9eee2bd741bac05c0dcedd6fc036f6d95afdf98e8c3b001fedd095e618761f8f`
- dependencyDigests: `{"lk-1c37d8a1-e197-4268-94bd-fae2ce96723b": "e77efe01820d23bc352d84a81aa41dab47d519a36e069bf575e5ae4aad56e328"}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-ed4bc65e7a2c1fb0498aba35 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-9ccb05175debab7a4e21ac1b (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-d64ea5c1be382591640aaf39 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-48c52cb02a0ad50d49ef815a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-bf1e836742e6b8e9d9425bc1 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-c2d00bf3583fe2d48b68c72c (context), brussels-road-works-implementing-decree-2019-04-04/p-c9c14daf0807501e45b8d666 (context), brussels-road-works-implementing-decree-2019-04-04/p-858044432f0a2192f1583ca4 (cited), brussels-road-works-implementing-decree-2019-04-04/p-5a2a07d7d8478d7442d84e68 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4","kind":"obligation","title":"Brussels road works ordinance art. 75: after summoning the parties to be heard, the Conciliation Committee sits within ten days of receiving the conciliation request, may obtain any information and documents it needs and hear any witness, and meets behind closed doors under confidentiality, without passing on what it gathers to third parties unconnected with the request","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-9ccb05175debab7a4e21ac1b","quote":"Art. 75. Na de partijen te hebben opgeroepen om gehoord te worden, houdt het Comité zitting binnen tien dagen volgend op de ontvangst van de aanvraag."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-9ccb05175debab7a4e21ac1b","quote":"Het Comité kan zich alle inlichtingen en documenten die het nodig acht voor het onderzoek van de verzoeningsaanvraag laten bezorgen en alle getuigen horen."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-9ccb05175debab7a4e21ac1b","quote":"vergadert met gesloten deuren en is verplicht tot geheimhouding ; de informatie die het verzamelt of de vaststellingen die het doet, mogen niet worden doorgegeven aan derden die niets met de verzoeningsaanvraag te maken hebben."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-bf1e836742e6b8e9d9425bc1","quote":"Art. 4. Bij gebrek aan andersluidende bepaling, worden de door de huidige ordonnantie voorziene termijnen berekend in werkdagen, te rekenen vanaf de validering, in het informaticasysteem, van de betrokken stap in de procedure."},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-858044432f0a2192f1583ca4","quote":"Dans les 7 jours ouvrables de l'introduction de la demande en conciliation dans le système informatique, le Président de la Commission désigne les trois assesseurs visés à l'article 73, § 1er, de l'ordonnance."}],"actor":{"text":"The Conciliation Committee set up within the Coordination Commission (chair of the Commission and three assessors).","evidenceIds":["e1","e5"]},"action":{"text":"Summon the parties to be heard and sit; it may obtain information and documents and hear witnesses; it meets in closed session and keeps the information and findings confidential from unconnected third parties.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"A conciliation request has been received (art. 74).","evidenceIds":["e1"]}],"timing":[{"text":"The Committee sits within ten days following receipt of the request ('tien dagen'; whether these are working days under art. 4 is not settled).","evidenceIds":["e1","e4"]},{"text":"Implementing decree art. 43, § 1: the chair designates the three assessors within 7 working days of entry of the request in the IT system.","evidenceIds":["e5"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…) and archived French Justel text of the implementing decree of the Brussels Government of 4 April 2019 (SHA-256 a66d566b…). Amendments after the archive date and the text in force on 16 December 2026 were not verified.","Entry into force: art. 49, § 1 of the archived implementing decree of 4 April 2019 puts the ordinance in force on 1 October 2019 except for listed provisions (Book II title 4 on coordination, the delegation subsection, arts. 45 and 62, Book VI on appeals, art. 80, § 4, second paragraph, and part of art. 91); art. 75 (Book V, conciliation) is not among them.","Art. 75 says 'tien dagen', not 'werkdagen'. Art. 4 computes the ordinance's deadlines in working days unless otherwise provided; whether 'tien dagen' derogates from that default (calendar days) is not settled by the text, so the period is stated as written.","Art. 43 of the implementing decree also has the permanent secretariat load the minutes of the meeting in the IT system within 5 working days and gives access to a record of agreement within 20 working days in listed cases; art. 76 (record of agreement, or reasoned opinion within five working days) follows. These are not stated here.","LR5 improvement 2026-12-16: split from lk-5c340243-cd8a-4451-996e-b490d2f3c652, which two blind Opus initial reviews (run-lr5-opus-w21-f64c-a and -b, package lp-f64cc47fcd1d3a09e15da830, 16 December 2026) found joined independently amendable rules with different actors, triggers or consequences; this record states art. 75 (the Committee's hearing, investigation and confidentiality) only, re-read in the archived text.","Check wording against the authentic Moniteur belge publication or the other language version.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5c340243-cd8a-4451-996e-b490d2f3c652","evidenceIds":["e1"],"note":"Atomic successor: art. 75 (Committee sits within ten days, investigation powers, closed doors and confidentiality)."},{"type":"DEPENDS_ON","target":"lk-1c37d8a1-e197-4268-94bd-fae2ce96723b","evidenceIds":["e1"],"note":"The procedure starts on receipt of the conciliation request lodged under art. 74, stated in the target."}]}
```

## lk-d8636ea6-6919-4084-b3a7-5b48d42a0c93

- inputSha256: `a0577e04d7d83c05b77819338987eac2c8af61a0805bfda3451c91c9e8616e52`
- dependencyDigests: `{"lk-3952a88c-5694-4e8d-ad71-0283ff75b183": "95347b3160c723bdc18865a597cf158180a457543a3e2e6676d46afea01d06b0", "lk-8aea765c-fc7d-472a-a8ac-382f32afd595": "7f42de5c1b2446fb94783428e84ca60b0fa47373ced31c5730de784a4c2565cd", "lk-ef39a076-254d-4aa7-875f-ca1915f10af8": "a89d910494f95afbb7e8cd46eb20424217019b73a91e1cad671c7ce7339dc95b"}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-515b8ca33a641d5dedb66233 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-66de411bd26843e83d2078b4 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-440d51020dac4837e1b37828 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-90f4fab4d6b58adc941136ad (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2685dba3ebb3079dbf1ff40a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4b39e28126627cbeb5b30fe7 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-d2e208f2c7bdf76ec888fb17 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-f4b96d892df1e98172168d51 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2e5872a7ce922a8a74a8ed76 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-01e1dec4a5fa7d85221b3d40 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d8636ea6-6919-4084-b3a7-5b48d42a0c93","kind":"deadline","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 36, § 2 (in force since 1 October 2019): if the road manager gives no decision on an execution permit application within the art. 36, § 1 period, the permit is refused; but for applications referred to the Coordination Commission, a favourable advice the Commission gave within its period then counts as the decision","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-66de411bd26843e83d2078b4","quote":"Het gebrek aan beslissing binnen de termijn zoals bepaald in § 1 komt overeen met een weigering van uit-voeringsvergunning."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-66de411bd26843e83d2078b4","quote":"In afwijking van het eerste lid, voor de dossiers die om advies aan de Commissie worden voorgelegd, bij gebrek aan beslissing binnen de termijn zoals bepaald in § 1, wanneer de Commissie binnen de opgelegde termijn een gunstig advies heeft verleend, geldt dit advies als beslissing."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-515b8ca33a641d5dedb66233","quote":"In geval van overschrijding van de termijn zoals bedoeld in § 1, wordt het advies van de Commissie geacht gunstig te zijn."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-66de411bd26843e83d2078b4","quote":"Zonder afbreuk te doen aan het in artikel 77 bedoelde beroep bij de Regering, kan de aanvrager de beslissing van de wegbestuurder, zelfs indien zij stilzwijgend is, aanhangig maken bij het Verzoeningscomité, met inachtneming van artikel 74."},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b39e28126627cbeb5b30fe7","quote":"Art. 11. § 1. Behoudens in de in § 2 bedoelde hypothesen, mag niemand een bouwplaats uitvoeren zonder uitvoeringsvergunning."},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"},{"id":"e7","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2e5872a7ce922a8a74a8ed76","quote":"Op initiatief van een van hen, wijzen de gecoördineerde verzoekers in hun midden de persoon aan die, in hun collectieve naam, belast zal worden met het indienen van de aanvraag tot uitvoeringsvergunning"},{"id":"e8","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2e5872a7ce922a8a74a8ed76","quote":"De aangestelde verzoeker wordt de leidende verzoeker genoend."},{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;"},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"5° Le livre VI, relatif aux recours;"}],"actor":{"text":"'De aanvrager' (the applicant): the person who filed the execution permit application and bears the consequence of the road manager's silence; the rule does not reach other verzoekers of art. 2, 6° (such as a contractor) unless they filed the application. On a coordinated worksite art. 29 has the coordinated verzoekers designate the lead verzoeker, who files the application in their collective name (art. 29 belongs to Book II, title 4, whose entry into force was deferred). The road manager (bestuurder), whose silence is deemed a refusal.","evidenceIds":["e1","e4","e7","e8","e9"]},"action":{"text":"Treat the absence of a decision within the art. 36, § 1 period as a refusal of the execution permit, unless the favourable-advice exception applies.","evidenceIds":["e1"]},"conditions":[{"text":"Trigger: no decision within the art. 36, § 1 period (lk-3952a88c-5694-4e8d-ad71-0283ff75b183) on an application for the execution permit that art. 11 requires.","evidenceIds":["e1","e5"]},{"text":"The silent refusal is a decision that the applicant can bring before the Conciliation Committee under art. 74 (lk-1c37d8a1-e197-4268-94bd-fae2ce96723b), without prejudice to the appeal to the Government of art. 77. Art. 77 belongs to Book VI (appeals), whose entry into force the decree of 4 April 2019 (art. 49, § 1, 5°) deferred to a date still to be set; no later commencement was found in the archive, so on the archived texts the art. 77 appeal is not yet in force.","evidenceIds":["e4","e10"]}],"exceptions":[{"text":"For applications referred to the Commission: where the Commission gave a favourable advice within its period, that advice counts as the decision. The text requires an advice the Commission 'gave' within the period; whether an advice deemed favourable under art. 35, § 2 because that period was exceeded also counts is not stated, and the wording suggests it does not; this is left open.","evidenceIds":["e2","e3"]}],"timing":[{"text":"In force since 1 October 2019 (decree of 4 April 2019, art. 49, § 1); art. 36 is not among the deferred provisions.","evidenceIds":["e6"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road (Dutch, SHA-256 4b17bfff…); Justel records no amendments and no text update; the French text is not archived. Implementing rules read in the archived French text of the Brussels Government decree of 4 April 2019 (brussels-road-works-implementing-decree-2019-04-04, SHA-256 a66d566b…).","Entry into force: art. 49, § 1 of the decree of 4 April 2019 (passage p-3545b53a685f09a3a77e9b16; lk-13e180eb-6e26-4309-a46a-b70024a7049e) puts the ordinance in force on 1 October 2019 except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph and part of art. 91, which take effect on a date still to be set; the Justel note under art. 95 repeats this. Art. 36 is not among those exceptions. Later amendments were not found in the archive.","Art. 49, § 1, 5° of the decree of 4 April 2019 defers Book VI of the ordinance (appeals, arts. 77-79) to a date still to be set; the archived Justel lists of implementing decrees name no later commencement decree, so the art. 77 appeal is treated as not yet in force; a commencement decree not in the archive would change this. The Dutch text of art. 49, § 1, 5° in the archived Gazette copy reads 'Boek V, betreffende het beroep', but the French text names Book VI and both describe the appeals, which form Book VI (arts. 77-79) of the ordinance; Book V (conciliation, arts. 72-76) is not among the deferred provisions: art. 74 is in lk-1c37d8a1-e197-4268-94bd-fae2ce96723b and art. 75 in lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4 (successors of the split lk-5c340243-cd8a-4451-996e-b490d2f3c652).","Transitional: art. 93, § 1 keeps the rules of the ordinance of 3 July 2008 for the content of files that received an acknowledgement of a complete file under art. 36 of that ordinance; such files date from before 1 October 2019. The Justel lists of implementing decrees name special-powers decrees 2020/034 and 2020/048 of the Brussels Government on an exceptional regime for execution permits (2020); they are not archived and their effect and duration are unknown.","Context: an execution permit is required for any worksite on the public road unless urgent necessity is reasoned in the execution declaration or the Government exempted the worksite (art. 11; lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded). The related steps are split into lk-582adf48-2868-4479-8889-d0ddd9e9845c (acknowledgement, art. 31), lk-8aea765c-fc7d-472a-a8ac-382f32afd595 (Commission referral scope, art. 32), lk-1d94110c-0f79-47c7-980f-bef50c984c5c (road manager's proposal, art. 33), lk-ef39a076-254d-4aa7-875f-ca1915f10af8 (Commission advice period, arts. 34-35), lk-3952a88c-5694-4e8d-ad71-0283ff75b183 (decision periods, art. 36, § 1) and lk-d8636ea6-6919-4084-b3a7-5b48d42a0c93 (silence, art. 36, § 2).","A planning tool could show these periods as an estimate of when a decision can be expected; it must not treat a missed deadline as a permit except in the favourable-advice case of art. 36, § 2.","LR5 improvement 2026-12-16: split from lk-2517d7ce-33da-46a8-bd10-1651d0206841 after a blind Opus review (run-lr5-opus-w21-03e4-a) found it joined four separately amendable rules with different actors and triggers (arts. 31, 32-35, 36 § 1 and 36 § 2); the other review (run-lr5-opus-w21-03e4-b) accepted the compound as one timeline, but the different actors (road manager, Commission) and consequences decide for the split. This record holds art. 36, § 2; the question whether a deemed favourable advice counts was raised by review run-lr5-opus-w21-03e4-b and is left open.","LR5 improvement 2026-12-16: after final review run-lr5-opus-w21-r1-fa (twin records lk-4417537f and lk-217578b3; verified by the orchestrator) found that 'applicant' hid who is bound, the actor now states precisely that art. 36, § 2 concerns 'de aanvrager', the person who filed the application (not every verzoeker of art. 2, 6°), and notes the art. 29 lead verzoeker who files for a coordinated worksite, with the deferral of Book II, title 4 (decree art. 49, § 1, 1°).","LR5 improvement 2026-12-16: after blind final reviews run-lr5-opus-w21-r2-fa and -fb (stale pointer to the split lk-5c340243; art. 77 appeal called 'not settled') and the orchestrator's graph check (DEPENDS_ON to the split lk-f86f7b55), the conciliation pointers now name lk-1c37d8a1 (art. 74) and lk-d4dcefa8 (art. 75); the record states that Book VI (appeals, including art. 77) was deferred by decree art. 49, § 1, 5° with no commencement found in the archive (evidence e10); the Commission-advice dependency is retargeted to lk-ef39a076 (arts. 34-35: the advice period and the deemed favourable advice) and lk-8aea765c (art. 32: which applications are referred to the Commission). Actor wording unchanged.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fw-fix): after blind final review run-lr5-opus-w21-r4-fa (f1 MINOR, stale note) the context note lists the successors lk-8aea765c (art. 32), lk-1d94110c (art. 33) and lk-ef39a076 (arts. 34-35) directly instead of the split lk-f86f7b55. Dependency lk-8aea765c changed (decree art. 20, 2° gloss corrected) without effect on this record. Actor wording unchanged.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2517d7ce-33da-46a8-bd10-1651d0206841","evidenceIds":["e1","e2"],"note":"Atomic successor holding art. 36, § 2 (silence is refusal; favourable advice in time counts as decision)."},{"type":"DEPENDS_ON","target":"lk-3952a88c-5694-4e8d-ad71-0283ff75b183","evidenceIds":["e1"],"note":"The silence is measured against the art. 36, § 1 decision period."},{"type":"DEPENDS_ON","target":"lk-ef39a076-254d-4aa7-875f-ca1915f10af8","evidenceIds":["e2","e3"],"note":"The exception requires a favourable Commission advice given within the art. 35, § 1 period; art. 35, § 2 deems the advice favourable when that period is exceeded."},{"type":"DEPENDS_ON","target":"lk-8aea765c-fc7d-472a-a8ac-382f32afd595","evidenceIds":["e2"],"note":"The exception applies only to applications submitted to the Commission for advice, which art. 32 determines."}]}
```

## lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa

- inputSha256: `a4d939f81f0c8f32251d8e42f4c344cdbf8c147f70a456c71057801d086bceac`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-54591f88ea5c27f95dc9aee6 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2cec99e5b92639e48b193f36 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-ab607145f308f01766a85681 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-ff20c5ac6ad70f6daebdb5d8 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-53e0b300bd5d64efde8a6603 (context), brussels-road-works-implementing-decree-2019-04-04/p-b2ea597fe431a8a735bf41af (context), brussels-road-works-implementing-decree-2019-04-04/p-b774b981fd1356c7cd9919fe (cited), brussels-road-works-implementing-decree-2019-04-04/p-040749da36fb7d940c0050d3 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa","kind":"obligation","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 48: the competent road manager may impose special execution conditions on a worksite that is the subject of an execution declaration, and those conditions may relate only to the usability (leefbaarheid) of the public road; worksites the Government exempts from special execution conditions (decree of 4 April 2019, art. 24) are excluded; in the ordinary procedure the manager communicates them within seven working days of the declaration (art. 50, § 1)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2cec99e5b92639e48b193f36","quote":"Behalve in de gevallen bedoeld in § 2, kan de bevoegde bestuurder bijzondere uitvoeringsvoorwaarden opleggen voor de bouwplaats die het voorwerp is van een uitvoeringsverklaring. Deze voorwaarden houden uitsluitend verband met de leefbaarheid van de openbare weg."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2cec99e5b92639e48b193f36","quote":"De Regering mag de bouwplaatsen van geringe omvang of die waarvoor het opleggen van dergelijke voorwaarden niet relevant is vrijstellen van bijzondere uitvoeringsvoorwaarden."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-ff20c5ac6ad70f6daebdb5d8","quote":"Behalve in het kader van de spoedprocedure en vereenvoudigde procedure zoals respectievelijk bedoeld in de artikelen 51 en 52, geeft de betrokken bestuurder de aangever binnen zeven werkdagen vanaf de indiening van de uitvoeringsverklaring kennis van het feit dat hij akte neemt van zijn uitvoeringsverklaring en deelt hij desgevallend de bijzondere uitvoeringsvoorwaarden mee die hij oplegt."},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"Sous réserve de l'alinéa 2, sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :\n1° Présenter une emprise située entièrement en dehors de la chaussée et de la piste cyclable et couvrir une zone de travail de maximum 50 m2;\n2° Etre exécuté en vingt-quatre heures maximum;\n3° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier, à la condition que, dans l'intervalle, la zone concernée soit franchissable.\nCette dispense n'est accordée à un même impétrant, au même endroit, que pour trois déclarations par trimestre."},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"}],"actor":{"text":"The road manager (bestuurder: the Brussels-Capital Region for a regional road, the municipality for a municipal road) competent for a road concerned by a declared worksite.","evidenceIds":["e1"]},"action":{"text":"May impose special execution conditions on the declared worksite; the conditions must relate exclusively to the usability of the public road.","evidenceIds":["e1"]},"conditions":[{"text":"The worksite is the subject of an execution declaration (art. 47; recorded in lk-ca781ef3).","evidenceIds":["e1"]}],"exceptions":[{"text":"Art. 48, § 2: the Government may exempt worksites of small size, or for which such conditions are not relevant, from special execution conditions; it did so in art. 24 of the implementing decree of 4 April 2019 (recorded in lk-7b86797a). No conditions may then be imposed and no intervention of the manager is required (art. 52, lk-ff6b0fe2).","evidenceIds":["e2","e4"]}],"timing":[{"text":"Ordinary procedure: within seven working days of the filing of the declaration the manager notifies the declarant that it takes note of the declaration and communicates any special execution conditions it imposes; this term does not apply to the urgent and simplified procedures (arts. 51 and 52).","evidenceIds":["e3"]},{"text":"Applies since 1 October 2019, when the ordinance entered into force (decree of 4 April 2019, art. 49, § 1); neither art. 48 nor art. 50 is not among the provisions deferred to a later date.","evidenceIds":["e5"]}],"limitations":["Archived Justel text of the ordinance of 3 May 2018 (Dutch) and of the implementing decree of 4 April 2019 (French). Entry into force: art. 49, § 1 of the implementing decree of 4 April 2019 (archived, quoted) puts the ordinance in force on 1 October 2019, except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91, which take effect on a date still to be set (no such date is archived). The articles relied on here are not among those exceptions. Justel records no amendment of the ordinance in the archived copy; later amendments and the text in force on 16 December 2026 were not verified.","Art. 2, 1° defines the road manager (read, not quoted). Art. 50, § 3 (read): if the manager misses the seven-working-day term the declarant may start as declared; whether special conditions can still be imposed afterwards is not stated and was not established.","Breach of a special execution condition is fined at 100 to 18,750 euro under art. 81, § 2, 3° (lk-cf434c02).","Check wording against the authentic Moniteur belge publication.","LR5 improvement 2026-12-16: split from lk-9a681e76-15af-468c-adfd-c95a13b17563 after two blind Opus reviews (run-lr5-opus-w21-1dd8-a and -b) found the road manager's art. 48 power a separate rule with a different actor; the decree art. 24 exemption and the art. 50, § 1 term were added from the archived texts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9a681e76-15af-468c-adfd-c95a13b17563","evidenceIds":["e1","e2"],"note":"Atomic successor holding art. 48 (special execution conditions on a declared worksite)."}]}
```

## lk-dec57884-3c9f-4f5f-bf25-5470d0cff9fd

- inputSha256: `0ab6583874bb5872229775ccded58bab7a5e0b4c305401250ea37f935c305308`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-8316f83e0704611da62bc454 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0c237156d1c4842af08d0c8 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-824536317db737657474fcad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0b37f4f11e61ebaedc4d10b4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dec57884-3c9f-4f5f-bf25-5470d0cff9fd","kind":"threshold","title":"Brussels road works ordinance art. 81 § 6: where several infringements under art. 81 §§ 1 to 4 are combined, the administrative fines are added up but may not exceed 50,000 euro in total (higher caps of 100,000 and 150,000 euro apply where repeat offences under § 7 are combined)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0c237156d1c4842af08d0c8","quote":"In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 50.000 euro mogen overschrijden."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-824536317db737657474fcad","quote":"In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen en van herhaaldelijke overtredingen in de zin van het eerste lid, worden de bedragen van de administratieve boeten samengeteld, zonder dat ze echter het bedrag van 100.000 euro mogen overschrijden."}],"actor":{"text":"The sanctioning official imposing administrative fines under art. 81 §§ 1 to 4 (art. 82); the offender benefits from the cap.","evidenceIds":["e1"]},"action":{"text":"Add up the fines for several combined infringements under §§ 1 to 4, without exceeding 50,000 euro.","evidenceIds":["e1"]},"conditions":[{"text":"Several infringements under art. 81 §§ 1 to 4 are combined.","evidenceIds":["e1"]}],"exceptions":[{"text":"Where combined infringements include repeat offences under § 7, the higher caps of § 7 (100,000 euro after a second identical infringement, 150,000 euro after further repeats) apply instead; § 7 is stated in lk-9fea7664-bb8f-4c6d-b47c-6c1d9e2381d6.","evidenceIds":["e2"]}],"quantities":[{"text":"Cap of 50,000 euro on the sum of the fines.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…) and archived French Justel text of the implementing decree of the Brussels Government of 4 April 2019 (SHA-256 a66d566b…). Amendments after the archive date and the text in force on 16 December 2026 were not verified.","Entry into force: art. 49, § 1 of the archived implementing decree of 4 April 2019 puts the ordinance in force on 1 October 2019 except for listed provisions (Book II title 4 on coordination, the delegation subsection, arts. 45 and 62, Book VI on appeals, art. 80, § 4, second paragraph, and part of art. 91); art. 81, § 6 is not among them.","These are administrative fines imposed by the sanctioning official under art. 82 of the ordinance, not criminal fines; Criminal Code surcharges or multipliers do not apply to them.","The cap covers §§ 1 to 4 only; on the wording the § 5 bank-guarantee fine (double the guarantee, 100,000 euro on the flat 50,000 euro guarantee) is outside it. Whether the indexation of art. 81 § 8 and decree art. 44 also applies to the cap was not established.","LR5 improvement 2026-12-16: split from lk-40976c29-05d4-4edc-a317-16c993a4360b, which two blind Opus initial reviews (run-lr5-opus-w21-f64c-a and -b, package lp-f64cc47fcd1d3a09e15da830, 16 December 2026) found joined independently amendable rules with different actors, triggers or consequences; this record states art. 81, § 6 (cap on cumulated fines) only, re-read in the archived text.","Check wording against the authentic Moniteur belge publication or the other language version.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-40976c29-05d4-4edc-a317-16c993a4360b","evidenceIds":["e1"],"note":"Atomic successor: art. 81, § 6 (50,000 euro cap on cumulated §§ 1-4 fines)."}]}
```

## lk-e94d35d1-4855-4613-814b-cecb678e494b

- inputSha256: `12e30d90e9f7afbda2962506be869e876da23e2a716766b87e4e63dec822a7d2`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0c237156d1c4842af08d0c8 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-824536317db737657474fcad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0b37f4f11e61ebaedc4d10b4 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-8316f83e0704611da62bc454 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e94d35d1-4855-4613-814b-cecb678e494b","kind":"financial","title":"Brussels road works ordinance art. 81, § 7: when a second identical infringement is committed within one year after a final administrative conviction, the minimum and maximum administrative fines of §§ 1 to 4 are doubled, and for each further infringement within one year after the final conviction for that second infringement they are tripled; combined with several infringements of §§ 1 to 4 the fines are added up to at most 100,000 euro (doubled level) or 150,000 euro (tripled level)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-824536317db737657474fcad","quote":"Wanneer een tweede inbreuk wordt gepleegd binnen het jaar dat volgt op een definitieve administratieve veroordeling voor een identieke inbreuk, worden de minimum- en maximumbedragen van de administratieve boetes voorzien in de §§ 1 tot 4 verdubbeld."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-824536317db737657474fcad","quote":"Voor elke nieuwe inbreuk die wordt gepleegd binnen het jaar dat volgt op de definitieve administratieve veroordeling uit hoofde van een tweede inbreuk bedoeld in het vorige lid, worden de minimum- en maximumbedragen van de administratieve boeten voorzien in de §§ 1 tot 4 verdrievoudigd."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-824536317db737657474fcad","quote":"herhaaldelijke overtredingen in de zin van het eerste lid, worden de bedragen van de administratieve boeten samengeteld, zonder dat ze echter het bedrag van 100.000 euro mogen overschrijden."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-824536317db737657474fcad","quote":"herhaaldelijke overtredingen in de zin van het tweede lid, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 150.000 euro mogen overschrijden."},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0c237156d1c4842af08d0c8","quote":"In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 50.000 euro mogen overschrijden."},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"}],"actor":{"text":"A person fined under art. 81, §§ 1 to 4 of the ordinance (the offender) who commits a further infringement.","evidenceIds":["e1","e2"]},"action":{"text":"Faces doubled minimum and maximum fines for a second identical infringement and tripled minimum and maximum fines for each further infringement within the one-year windows; the sanctioning official sets the fine within that range.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Doubling: a second infringement identical to one for which a final administrative conviction was given, committed within the year following that conviction.","evidenceIds":["e1"]},{"text":"Tripling: each new infringement committed within the year following the final administrative conviction for the second infringement referred to in the first paragraph.","evidenceIds":["e2"]}],"timing":[{"text":"The repeat window is one year from the final administrative conviction.","evidenceIds":["e1","e2"]},{"text":"Applies since 1 October 2019, when the ordinance entered into force (decree of 4 April 2019, art. 49, § 1); art. 81 is not among the provisions deferred to a later date.","evidenceIds":["e6"]}],"quantities":[{"text":"Cumulation of several infringements of §§ 1 to 4 with repeat infringements of the first paragraph: total capped at 100,000 euro; with repeat infringements of the second paragraph: capped at 150,000 euro. Without repeat infringement the cap is 50,000 euro (§ 6).","evidenceIds":["e3","e4","e5"]}],"limitations":["Archived Justel text of the ordinance of 3 May 2018 (Dutch, SHA-256 4b17bfff…). Entry into force: art. 49, § 1 of the implementing decree of 4 April 2019 (archived, quoted) puts the ordinance in force on 1 October 2019, except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91, which take effect on a date still to be set (no such date is archived). The articles relied on here are not among those exceptions. Justel records no amendment of the ordinance in the archived copy; later amendments and the text in force on 16 December 2026 were not verified.","The base ranges of §§ 1 to 4 (250 to 25,000, 100 to 18,750, 100 to 12,500 and 100 to 6,250 euro) are recorded in separate art. 81 records (including lk-cf434c02). The fine of § 5 (double the bank guarantee) is not among the amounts doubled. These administrative fines follow the ordinance and its procedure (arts. 82 to 86: sanctioning official, five-year limitation, appeal to the civil court within two months); they are not criminal fines and Criminal Code art. 78 does not apply to them.","Whether the 100,000 and 150,000 euro caps are indexed with the amounts (art. 81, § 8 and decree art. 44; lk-bda88f6e) is not stated and was not established. 'Final' (definitief) conviction was read as a decision no longer open to appeal under art. 82, § 4; this reading was not verified against case law.","Check wording against the authentic Moniteur belge publication.","LR5 improvement 2026-12-16: split from lk-9fea7664-bb8f-4c6d-b47c-6c1d9e2381d6 after two blind Opus reviews (run-lr5-opus-w21-1dd8-a and -b) found it compound; this successor keeps § 7 only and adds the § 6 base cap as context; indexation and joint liability are separate successors.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9fea7664-bb8f-4c6d-b47c-6c1d9e2381d6","evidenceIds":["e1","e2"],"note":"Atomic successor holding the art. 81, § 7 repeat-offence rule and caps."}]}
```

## lk-ec2d91ea-9d62-49fb-9a85-f10e8be8f944

- inputSha256: `2ad50059af373535c10e1fe9dfb9199ea07eab217b83df5bc018ce0828528300`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-61c678e37032ae026816a900 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b16f69443a65b86f904b37fa (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4b4b4352cffcf2d6be29d10a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-7d8a34fd5ad3e97b6db051e5 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0cffdbec3f23f698ee8e3028 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0feb4e2c164e7e1facb1785 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cb3c02aa292529715ed5aeb0 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-8316f83e0704611da62bc454 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0c237156d1c4842af08d0c8 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-824536317db737657474fcad (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4badd7aecc225654b2b96b1e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec2d91ea-9d62-49fb-9a85-f10e8be8f944","kind":"obligation","title":"Brussels road works ordinance art. 63 § 2: during the works, where the usability of the public road requires it, the road manager may by a duly reasoned order require a verzoeker (anyone who carries out the worksite or for whose account it is carried out, art. 2, 6°) to stop its works and, where appropriate, resume them on a date the road manager sets; ignoring such an order is liable to an administrative fine of 250 to 25,000 euro (art. 81 § 1, 1°, b))","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b16f69443a65b86f904b37fa","quote":"Tijdens de werken en voor zover de leefbaarheid van de openbare weg dit vereist, mag de bestuurder, mits gegronde motivering, aan een verzoeker bevelen zijn werken stil te leggen en ze, in voorkomend geval, te hervatten op de door hem bepaalde datum."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-0cffdbec3f23f698ee8e3028","quote":"Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0feb4e2c164e7e1facb1785","quote":"- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0c237156d1c4842af08d0c8","quote":"b) op welke wijze ook, de voorschriften van artikel 68, eerste en tweede lid, alsook de bevelen van de bestuurder bedoeld in de artikelen 51, 63, § 2, en 68, negeert ;"},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0c237156d1c4842af08d0c8","quote":"Is beboetbaar met een administratieve boete van 250 euro tot 25.000 euro :"},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e7","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-cb3c02aa292529715ed5aeb0","quote":"Art. 55. Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats zijn solidair aansprakelijk voor de uitvoering van de verplichtingen zoals bedoeld in dit Boek."}],"actor":{"text":"The road manager (bestuurder: the Region for a regional road, the municipality for a municipal road) orders; the verzoeker to whom the order is addressed must comply. Art. 2, 6° defines the verzoeker (French: impétrant) as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite will be, is or was carried out, so the order can be addressed to the person executing the works (for example the contractor) as well as to the person for whose account they are carried out. For a coordinated worksite the Book III duties fall on the lead verzoeker (art. 54); all persons who are verzoeker on the same site are jointly liable for the Book III duties (art. 55).","evidenceIds":["e1","e3","e6","e7"]},"action":{"text":"The road manager may order a verzoeker to stop the works and, where appropriate, resume them on the date it sets; that verzoeker must comply with the order.","evidenceIds":["e1","e4"]},"conditions":[{"text":"During the works and insofar as the usability of the public road requires it.","evidenceIds":["e1"]},{"text":"The order must be duly reasoned (mits gegronde motivering).","evidenceIds":["e1"]}],"exceptions":[{"text":"Not applicable, unless stated otherwise, to sites exempt from both the execution permit and specific execution conditions (art. 53, scope of Book III).","evidenceIds":["e2"]}],"timing":[{"text":"Resumption, where appropriate, on the date set by the road manager.","evidenceIds":["e1"]}],"quantities":[{"text":"Ignoring the order: administrative fine of 250 euro to 25,000 euro (base amounts, indexed under art. 81 § 8 and art. 44 of the implementing decree; art. 81 § 1 is stated in lk-38a3ecd7-2d32-48ec-9b7f-c50ec3a6c258).","evidenceIds":["e4","e5"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…) and archived French Justel text of the implementing decree of the Brussels Government of 4 April 2019 (SHA-256 a66d566b…). Amendments after the archive date and the text in force on 16 December 2026 were not verified.","Entry into force: art. 49, § 1 of the archived implementing decree of 4 April 2019 puts the ordinance in force on 1 October 2019 except for listed provisions (Book II title 4 on coordination, the delegation subsection, arts. 45 and 62, Book VI on appeals, art. 80, § 4, second paragraph, and part of art. 91); art. 63 is not among them.","The article sets no minimum notice, no compensation for the verzoeker and no specific appeal against the order; the general conciliation of art. 74 and the appeal of art. 77 (deferred) were not examined for this order.","LR5 improvement 2026-12-16: split from lk-8c1151bc-22c6-4a65-a561-1ac48ddad778, which two blind Opus initial reviews (run-lr5-opus-w21-f64c-a and -b, package lp-f64cc47fcd1d3a09e15da830, 16 December 2026) found joined independently amendable rules with different actors, triggers or consequences; this record states art. 63, § 2 (the road manager's reasoned stop order) only, re-read in the archived text.","Check wording against the authentic Moniteur belge publication or the other language version.","LR5 improvement 2026-12-16: after final review run-lr5-opus-w21-r1-fa (twin records lk-4417537f and lk-217578b3; verified by the orchestrator) found that translating verzoeker as 'applicant' hides that the duty also binds the person carrying out the worksite (e.g. the contractor) and the person for whose account it is carried out, the title, actor and action now use verzoeker with the art. 2, 6° definition quoted (e6) and art. 55 joint liability quoted (e7); art. 54 (lead verzoeker) was already cited. The lead verzoeker is designated under art. 29, in the deferred Book II, title 4.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-8c1151bc-22c6-4a65-a561-1ac48ddad778","evidenceIds":["e1"],"note":"Atomic successor: art. 63, § 2 (road manager's reasoned stop order and resumption date)."}]}
```

## lk-ef39a076-254d-4aa7-875f-ca1915f10af8

- inputSha256: `a89d910494f95afbb7e8cd46eb20424217019b73a91e1cad671c7ce7339dc95b`
- dependencyDigests: `{"lk-1d94110c-0f79-47c7-980f-bef50c984c5c": "5d8ffde2175678ae05a9111b56f62072b592e61f65b6c2bfe6d1e1f40404c20b", "lk-8aea765c-fc7d-472a-a8ac-382f32afd595": "7f42de5c1b2446fb94783428e84ca60b0fa47373ced31c5730de784a4c2565cd"}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6d4439d88143469adb516c8b (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-02719c6c4855e4d1575c017f (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-dcb8e05d8c7da1b42350b20c (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-90f4fab4d6b58adc941136ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-515b8ca33a641d5dedb66233 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-66de411bd26843e83d2078b4 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-63bd9d1523fbc46c063470d3 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef39a076-254d-4aa7-875f-ca1915f10af8","kind":"deadline","title":"Brussels ordinance of 3 May 2018 on works on the public road, arts. 34 and 35 (in force since 1 October 2019): the Coordination Commission gives its advice on a referred execution permit application within thirty working days of the road manager's proposal or of the end of the art. 33 period, or from a hearing or the filing of additional information or an advice under art. 34 (it must hear the applicant and road manager on request and, for a worksite in a hypercoordination zone, obtain the hyperpilot's advice); if the period is exceeded, the advice is deemed favourable","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-02719c6c4855e4d1575c017f","quote":"Tenzij de Regering de bouwplaats daarvan vrijstelt wegens zijn geringe omvang of het gebrek aan relevantie van dit advies voor de bewuste bouwplaats, wordt het dossier van uitvoeringsvergunningsaanvraag om advies voorgelegd aan de Commissie wanneer de bouwplaats volledig of gedeeltelijk gelegen is :\n1° op een gewestweg ;\n2° op een gemeentelijke weg van duidelijk gewestelijk belang op het vlak van mobiliteit of met een belangrijke lijn van het openbaar vervoer ;\n3° in een hypercoördinatiezone."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-515b8ca33a641d5dedb66233","quote":"De Commissie verleent haar advies binnen dertig werkdagen vanaf de indiening van het voorstel van de bestuurder of vanaf de einddatum van de termijn zoals bedoeld in artikel 33."},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-515b8ca33a641d5dedb66233","quote":"Wanneer, bij toepassing van artikel 34, een hoorzitting heeft plaatsgevonden of bijkomende informatie of een advies is ingediend, dan begint de termijn zoals bedoeld in het eerste lid te lopen vanaf de hoorzitting of de indiening van de bijkomende informatie of het advies."},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-515b8ca33a641d5dedb66233","quote":"- als de hoorzitting niet plaatsvindt op de voorziene datum, dan begint de termijn zoals bedoeld in het eerste lid toch te lopen vanaf de voorziene datum ;\n- indien de bijkomende informatie of het advies zoals gevraagd door de Commissie niet wordt ingediend of verzonden binnen twintig werkdagen na de indiening of de verzending van het verzoek van de Commissie, dan begint de termijn zoals bedoeld in het eerste lid te lopen vanaf de einddatum van deze termijn van twintig werkdagen."},{"id":"e7","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-515b8ca33a641d5dedb66233","quote":"In geval van overschrijding van de termijn zoals bedoeld in § 1, wordt het advies van de Commissie geacht gunstig te zijn."},{"id":"e8","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-90f4fab4d6b58adc941136ad","quote":"2° hoort, op hun verzoek, de aanvrager en de bestuurder(s) ;"},{"id":"e11","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"10° Werkdag : elke dag met uitzondering van zaterdagen, zondagen en wettelijke feestdagen ;"},{"id":"e12","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"},{"id":"e13","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-90f4fab4d6b58adc941136ad","quote":"4° kan het advies vragen van iedere andere bij de bouwplaats betrokken persoon dan de aanvrager, de eventuele gecoördineerde verzoekers en de bestuurder(s)."},{"id":"e14","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"7° Gecoördineerde verzoeker : de verzoeker die deelneemt aan een coördinatieprocedure ;"},{"id":"e15","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-90f4fab4d6b58adc941136ad","quote":"Heeft de aanvraag betrekking op een bouwplaats binnen een hypercoördinatiezone, dan is het advies van de hyperpiloot vereist."}],"actor":{"text":"The Coordination Commission, which gives its advice on an application referred under art. 32. 'De aanvrager' (the applicant), meaning the person who filed the application, and the road manager(s) may ask to be heard (art. 34, 2°). Art. 34, 4° distinguishes the aanvrager from any coordinated verzoekers (art. 2, 7°: verzoekers taking part in a coordination procedure), whose advice the Commission may request; the hearing right is the aanvrager's, not that of every verzoeker of art. 2, 6°.","evidenceIds":["e4","e8","e13","e14"]},"action":{"text":"Give the advice within thirty working days; where art. 34 applies, after hearing the applicant and road manager(s) on request and, for a worksite in a hypercoordination zone, with the hyperpilot's advice.","evidenceIds":["e4","e8","e15"]},"conditions":[{"text":"Only for applications submitted to the Commission under art. 32 (lk-8aea765c-fc7d-472a-a8ac-382f32afd595).","evidenceIds":["e1","e4"]},{"text":"Where the Commission holds a hearing or receives additional information or an advice under art. 34, its thirty-working-day period runs from the hearing or the filing; if the hearing does not take place on the set date, from that date; if the requested information or advice is not filed within twenty working days of the request, from the end of those twenty working days.","evidenceIds":["e5","e6"]},{"text":"Where the application concerns a worksite within a hypercoordination zone, the advice of the hyperpilot is required (art. 34, 4°, second sentence).","evidenceIds":["e15"]}],"timing":[{"text":"Advice within thirty working days of the road manager's proposal or of the end of the art. 33 period (or of the later start points of art. 35, § 1, second and third paragraphs); if that period is exceeded, the advice is deemed favourable (art. 35, § 2).","evidenceIds":["e4","e5","e6","e7"]},{"text":"In force since 1 October 2019 (decree of 4 April 2019, art. 49, § 1); arts. 34 and 35 are not among the deferred provisions.","evidenceIds":["e12"]}],"quantities":[{"text":"Working days exclude Saturdays, Sundays and public holidays.","evidenceIds":["e11"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road (Dutch, SHA-256 4b17bfff…); Justel records no amendments and no text update; the French text is not archived. Implementing rules read in the archived French text of the Brussels Government decree of 4 April 2019 (brussels-road-works-implementing-decree-2019-04-04, SHA-256 a66d566b…).","Entry into force: art. 49, § 1 of the decree of 4 April 2019 (passage p-3545b53a685f09a3a77e9b16; lk-13e180eb-6e26-4309-a46a-b70024a7049e) puts the ordinance in force on 1 October 2019 except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph and part of art. 91, which take effect on a date still to be set; the Justel note under art. 95 repeats this. Subsection 2 (arts. 32 to 35) is not among those exceptions. Later amendments were not found in the archive.","What follows from the advice for the decision period and from silence is in lk-3952a88c-5694-4e8d-ad71-0283ff75b183 and lk-d8636ea6-6919-4084-b3a7-5b48d42a0c93. Commission fees under art. 87 are in other records. Who the hyperpilot is and where hypercoordination zones lie is not stated in this record. Art. 34 is kept with art. 35 because its hearings, information and advice set the start of the art. 35 period.","Transitional: art. 93, § 1 keeps the rules of the ordinance of 3 July 2008 for the content of files that received an acknowledgement of a complete file under art. 36 of that ordinance; such files date from before 1 October 2019. The Justel lists of implementing decrees name special-powers decrees 2020/034 and 2020/048 of the Brussels Government on an exceptional regime for execution permits (2020); they are not archived and their effect and duration are unknown.","Context: an execution permit is required for any worksite on the public road unless urgent necessity is reasoned in the execution declaration or the Government exempted the worksite (art. 11; lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded). The steps of the permit procedure are in lk-582adf48-2868-4479-8889-d0ddd9e9845c (acknowledgement, art. 31), lk-8aea765c-fc7d-472a-a8ac-382f32afd595 (Commission referral scope, art. 32), lk-1d94110c-0f79-47c7-980f-bef50c984c5c (road manager's proposal, art. 33), lk-ef39a076-254d-4aa7-875f-ca1915f10af8 (Commission advice period, arts. 34-35), lk-3952a88c-5694-4e8d-ad71-0283ff75b183 (decision periods, art. 36, § 1) and lk-d8636ea6-6919-4084-b3a7-5b48d42a0c93 (silence, art. 36, § 2).","A planning tool could show these periods as an estimate of when a decision can be expected; it must not treat a missed deadline as a permit except in the favourable-advice case of art. 36, § 2.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fz-fix): split from lk-f86f7b55-8b74-403b-a413-75b8c1f41f1f after blind final review run-lr5-opus-w21-r3-fa (f1 MAJOR, ATOMICITY) found that record joined the referral scope (art. 32), the road manager's proposal duty (art. 33) and the Commission's advice duty (arts. 34-35) with different actors and consequences; the other review (run-lr5-opus-w21-r3-fb) accepted the compound. This record holds arts. 34 and 35; the art. 34, 4° hyperpilot-advice requirement (e15) is added after review run-lr5-opus-w21-r3-fb (f1 MINOR); quotations re-checked in the archived texts.","LR5 improvement 2026-12-16 (carried over from the split original): after final review run-lr5-opus-w21-r1-fa (twin records lk-4417537f and lk-217578b3; verified by the orchestrator) found that 'applicant' hid who is bound, the actor states that the hearing right of art. 34, 2° belongs to 'de aanvrager', the person who filed the application, and quotes art. 34, 4° (e13) and art. 2, 7° (e14) for the separate position of coordinated verzoekers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-f86f7b55-8b74-403b-a413-75b8c1f41f1f","evidenceIds":["e4","e7"],"note":"Atomic successor holding arts. 34 and 35 (Commission advice period, start points, deemed favourable advice)."},{"type":"DEPENDS_ON","target":"lk-1d94110c-0f79-47c7-980f-bef50c984c5c","evidenceIds":["e4"],"note":"The thirty-working-day period runs from the road manager's art. 33 proposal or the end of the art. 33 period."},{"type":"DEPENDS_ON","target":"lk-8aea765c-fc7d-472a-a8ac-382f32afd595","evidenceIds":["e1","e4"],"note":"The Commission advises only on applications referred under art. 32."}]}
```

## lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded

- inputSha256: `a2a07ef703cc9b54d13bb3d100b7b4c8cdfbe2a6eaaed00ecfb582a0aac8734f`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2685dba3ebb3079dbf1ff40a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4b39e28126627cbeb5b30fe7 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-d2e208f2c7bdf76ec888fb17 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-63bd9d1523fbc46c063470d3 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-48c52cb02a0ad50d49ef815a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-515b8ca33a641d5dedb66233 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-66de411bd26843e83d2078b4 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-440d51020dac4837e1b37828 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded","kind":"obligation","title":"Brussels ordinance of 3 May 2018 on works on the public road, arts. 2 and 11: nobody may carry out a worksite (any work under, on or above the public road affecting its usability) without an execution permit, except in duly reasoned urgent necessity stated in the execution declaration or for worksites exempted by the Government as minor","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b39e28126627cbeb5b30fe7","quote":"Behoudens in de in § 2 bedoelde hypothesen, mag niemand een bouwplaats uitvoeren zonder uitvoeringsvergunning."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b39e28126627cbeb5b30fe7","quote":"1° in geval van dringende noodzakelijkheid die naar behoren is gemotiveerd in de uitvoeringsaangifte van de bouwplaats bedoeld in Titel 5, hoofdstuk 3 ;\n2° voor de bouwplaatsen die de Regering heeft vrijgesteld van deze verplichting omwille van hun minieme belang of het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"2° Bouwplaats : ieder geïsoleerd werk of elk geheel van werken onder, op of boven de openbare weg die een impact hebben op de leefbaarheid van de openbare weg ;"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"1° Bestuurder : de overheid die verantwoordelijk is voor de orde op de bouwplaats, te weten :\na) het Brussels Hoofdstedelijk Gewest, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gewestweg is ;\nb) de gemeente, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gemeenteweg is ;"},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-63bd9d1523fbc46c063470d3","quote":"17° Openbare weg : de openbare verkeersweg te land en de aanhorigheden en bovengrondse en ondergrondse ruimtes ;"},{"id":"e7","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-66de411bd26843e83d2078b4","quote":"De bestuurder verleent zijn beslissing :"}],"actor":{"text":"Every 'verzoeker': anyone who intends to carry out, carries out or has carried out a worksite on the public road, or for whose account it is carried out, which covers both the client and the executing contractor.","evidenceIds":["e4"]},"action":{"text":"Must hold an execution permit (uitvoeringsvergunning) before carrying out a worksite on the public road.","evidenceIds":["e1"]},"conditions":[{"text":"A worksite is any isolated work or set of works under, on or above the public road (including its appurtenances and above- and underground spaces) affecting the usability of the public road.","evidenceIds":["e3","e6"]},{"text":"The permit is issued by the road manager (bestuurder): the Region for regional roads, the municipality for municipal roads.","evidenceIds":["e5","e7"]}],"exceptions":[{"text":"Urgent necessity, duly reasoned in the execution declaration.","evidenceIds":["e2"]},{"text":"Worksites exempted by the Government because of minimal importance or lack of relevance.","evidenceIds":["e2"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road (SHA-256 4b17bfff…); Justel records no amendments and no text update. Entry into force: the Justel note under art. 95 and art. 49, § 1 of the implementing decree of 4 April 2019 (archived; proposition lk-13e180eb) put the ordinance in force on 1 October 2019, except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91, which take effect on a date still to be set; arts. 2 and 11 are not among those exceptions. Later amendments were not verified.","The Government's exemptions are in art. 10 of the implementing decree of 4 April 2019 (archived; proposition lk-feb5532c for §§ 1 and 2). Exempted worksites still need an execution declaration (art. 47).","Placing a container, scaffold or site hut on the road may also need other authorisations (municipal police, parking), which this ordinance does not address.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-f456eb77-f2b9-4ad8-b89c-4bac2252d513

- inputSha256: `998fab76fa70ea8eeff5240b9fe3d6b5ed13be79a2d4e714cde5c2914dab7780`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cb3c02aa292529715ed5aeb0 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4badd7aecc225654b2b96b1e (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2d6a8ce5cd4f5cb02199ae9e (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0cffdbec3f23f698ee8e3028 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0feb4e2c164e7e1facb1785 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-7d8a34fd5ad3e97b6db051e5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f456eb77-f2b9-4ad8-b89c-4bac2252d513","kind":"deadline","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 56: the holder of an execution permit or its delegate must file, at the latest five working days before the start, either a start notice with the exact start date or a notice of abandonment; while a request to change the start date is pending, the worksite may not start, and after a changed permit a modified start notice is filed immediately","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4badd7aecc225654b2b96b1e","quote":"De verzoeker of zijn afgevaardigde die de uitvoeringsvergunning heeft gekregen dient ten laatste vijf werkdagen vóór de start van de bouwplaats het volgende document in :\n- ofwel een bericht van opstarting van de bouwplaats, met vermelding van de exacte datum van het begin van de bouwplaats ;\n- ofwel een bericht van afzien van de bouwplaats."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4badd7aecc225654b2b96b1e","quote":"Wordt er, vóór aanvang van de bouwplaats, een verzoek of een voorstel ingediend tot wijziging van de begindatum van de bouwplaats zoals voorzien in de uitvoeringsvergunning, dan mag de bouwplaats niet beginnen zolang er geen uitspraak is gedaan over dit verzoek of dit voorstel."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4badd7aecc225654b2b96b1e","quote":"dient de verzoeker of zijn afgevaardigde die naderhand een gewijzigde uitvoeringsvergunning wat betreft de begindatum van de bouwplaats heeft ontvangen onmiddellijk een wijzigingsbericht van opstarting van bouwplaats in"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0feb4e2c164e7e1facb1785","quote":"- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;"},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-0cffdbec3f23f698ee8e3028","quote":"Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."}],"actor":{"text":"The applicant who obtained the execution permit, or its delegate (which can be the contractor); for coordinated worksites, the lead applicant.","evidenceIds":["e1","e4"]},"action":{"text":"File a start notice with the exact start date, or a notice of abandonment.","evidenceIds":["e1"]},"conditions":[{"text":"A pending request or proposal to change the permitted start date blocks the start until decided.","evidenceIds":["e2"]}],"exceptions":[{"text":"The Book's provisions do not apply, unless stated otherwise, to worksites exempt from both the execution permit and special execution conditions.","evidenceIds":["e5"]}],"timing":[{"text":"At the latest five working days before the start.","evidenceIds":["e1"]},{"text":"Immediately after receiving a permit amended as to the start date.","evidenceIds":["e3"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road (SHA-256 4b17bfff…); Justel records no amendments and no text update. Entry into force: the Justel note under art. 95 and art. 49, § 1 of the implementing decree of 4 April 2019 (archived; proposition lk-13e180eb) put the ordinance in force on 1 October 2019, except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91, which take effect on a date still to be set; art. 56 is not among those exceptions. Later amendments were not verified.","The article does not say through which channel the notice is filed; time limits run from validation in the information system (art. 4). Starting a permitted worksite without the start notice, or abandoning it without the notice of abandonment, is subject to an administrative fine (art. 81 § 3, proposition lk-96cad648), and art. 26 of the implementing decree of 4 April 2019 has the site manager named at the latest in the start notice (lk-23cf63e2).","A site plan in Flie could show the latest filing day as a reminder; the filing itself remains in the official system.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-8316f83e0704611da62bc454 (context by lk-cf434c02-6499-45eb-a250-046101bf72c4, lk-dec57884-3c9f-4f5f-bf25-5470d0cff9fd, lk-e94d35d1-4855-4613-814b-cecb678e494b, lk-ec2d91ea-9d62-49fb-9a85-f10e8be8f944)

```text
Art. 80. § 1. Onverminderd de bevoegdheden van de politiediensten, stelt de Regering de ambtenaren en gewestelijke personeelsleden aan die bevoegd zijn om toezicht te houden op de uitvoering van onderhavige ordonnantie. Het college van burgemeester en schepenen doet hetzelfde met de gemeentelijke ambtenaren en personeelsleden.
De ambtenaren en personeelsleden waarvan sprake in het eerste lid, hebben de hoedanigheid van agenten of officieren van de gerechtelijke politie en dienen een eed af te leggen, conform de van kracht zijnde wetten en verordeningen.
§ 2. De ambtenaren en personeelsleden bedoeld in § 1 kunnen, in de uitoefening van hun opdracht :
1° op ieder uur van de dag en de nacht, het terrein betreden, op voorwaarde dat het geen woonplaats is in de betekenis van artikel 15 van de Grondwet ;
2° de politiediensten oproepen om hen bij te staan ;
3° zich laten vergezellen door experten ;
4° overgaan tot ieder onderzoek, iedere controle, iedere ondervraging en alle informatie verzamelen, en meer in het bijzonder :
a) iedere persoon ondervragen ;
b) ieder document of ieder stuk opsporen, raadplegen of opvragen zonder verplaatsing ;
c) foto's of andere kopieën nemen van de gevraagde documenten, of ze meenemen tegen ontvangstbewijs.
§ 3. In geval van overtreding op deze ordonnantie, kunnen de politiediensten en de ambtenaren en personeelsleden bedoeld in § 1 :
1° een verwittiging geven aan de overtreder en een termijn vastleggen, bedoeld om hem de tijd te geven de vastgestelde overtreding te beëindigen ; indien de verwittiging mondeling wordt gegeven, moeten zij deze, binnen vijf dagen, bevestigen bij aangetekende zending of tegen ontvangstbewijs ;
2° een rechtsgeldig proces-verbaal opstellen tot het tegendeel is bewezen ; dit proces-verbaal wordt aan de overtreder bezorgd, op straffe van nietigheid, bij aangetekende zending of tegen ontvangstbewijs en dit binnen tien werkdagen volgend op de dag waarop het werd opgesteld of op de vervaldag van de in 1° bedoelde termijn.
§ 4. De politiediensten, de ambtenaar of het personeelslid bedoeld in § 1 voert/voeren in het computersysteem de waarschuwingen in die worden bedoeld in § 3, 1°, alsook de processen-verbaal bedoeld in § 3, 2°.
Het computersysteem verwittigt de bestuurder en de Commissie van deze gegevensinvoer en van het feit dat zij toegang hebben tot het ingevoerde document.
Overtredingen en sancties
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-e0c237156d1c4842af08d0c8 (cited by lk-cf434c02-6499-45eb-a250-046101bf72c4, lk-dec57884-3c9f-4f5f-bf25-5470d0cff9fd, lk-e94d35d1-4855-4613-814b-cecb678e494b, lk-ec2d91ea-9d62-49fb-9a85-f10e8be8f944)

```text
Art. 81. § 1. Is beboetbaar met een administratieve boete van 250 euro tot 25.000 euro :
1° eenieder die :
a) een bouwplaats opstart zonder uitvoeringsvergunning ;
b) op welke wijze ook, de voorschriften van artikel 68, eerste en tweede lid, alsook de bevelen van de bestuurder bedoeld in de artikelen 51, 63, § 2, en 68, negeert ;
2° de institutionele verzoeker die een gecoördineerde bouwplaats start op een plaats waar een verbod op gecoördineerde bouwplaatsuitvoering van kracht is, zoals bedoeld in artikel 67, § 1.
§ 2. Is beboetbaar met een administratieve boete van 100 euro tot 18.750 euro, eenieder die :
1° een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de verklaring van uitvoering van de bouwplaats te hebben bezorgd zoals bedoeld in artikel 47 ;
2° een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de aangiftetermijn te hebben gerespecteerd zoals bedoeld in artikel 49 ;
3° op welke wijze dan ook de voorschriften negeert die bedoeld zijn in artikel 63, § 1, of elk ander voorschrift dat deel uitmaakt van een uitvoeringsvergunning of van bijzondere uitvoeringsvoorwaarden ;
4° op welke wijze dan ook de werfuren negeert die bedoeld zijn in artikel 64, § 1 ;
5° zich niet houdt aan de voorschriften als bedoeld in artikel 65, § 1.
§ 3. Is beboetbaar met een administratieve boete van 100 euro tot 12.500 euro, eenieder die :
1° een bouwplaats opstart zonder de weggebruikers en omwonenden op de hoogte te hebben gebracht in overeenstemming met artikel 57 ;
2° een bouwplaats gedekt door een uitvoeringsvergunning opstart, zonder evenwel het bericht van de opstarting van de bouwplaats te hebben ingediend conform artikel 56 ;
3° afziet van de uitvoering van een bouwplaats die wordt gedekt door een uitvoeringsvergunning, zonder evenwel de kennisgeving van verzaking van de bouwplaats te hebben ingediend conform artikel 56 ;
4° de realtime informatieverplichtingen niet naleeft zoals wordt bepaald door artikel 59 ;
5° zijn informatieverplichtingen verzaakt die hem ten deel vallen krachtens onderhavige ordonnantie en wel op een dusdanige wijze dat de maatschappijen voor openbaar vervoer, het Gewestelijk Agentschap voor Netheid en/of de Dienst voor Brandbestrijding en Dringende Medische Hulp hun verplaatsingen moeten reorganiseren aan of in de omgeving van het terrein van de betrokken bouwplaats.
§ 4. Is beboetbaar met een administratieve boete van 100 euro tot 6.250 euro, hij die een bouwplaats uitvoert zonder de kopie van de uitvoeringsvergunning of de bouwplaatsaangifte te kunnen voorleggen, in voorkomend geval aangevuld met de bijzondere opgelegde uitvoeringsvoorwaarden, alsook het bericht van de opstart van de bouwplaats conform artikel 61.
§ 5. Is beboetbaar met een administratieve boete waarvan het bedrag gelijk is aan het dubbele van het bedrag van de bankwaarborg, eenieder die een bouwplaats start, zonder de bankwaarborg te hebben gesteld zoals bepaald door artikel 58.
§ 6. In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 50.000 euro mogen overschrijden.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-824536317db737657474fcad (cited by lk-cf434c02-6499-45eb-a250-046101bf72c4, lk-dec57884-3c9f-4f5f-bf25-5470d0cff9fd, lk-e94d35d1-4855-4613-814b-cecb678e494b, lk-ec2d91ea-9d62-49fb-9a85-f10e8be8f944)

```text
§ 7. Wanneer een tweede inbreuk wordt gepleegd binnen het jaar dat volgt op een definitieve administratieve veroordeling voor een identieke inbreuk, worden de minimum- en maximumbedragen van de administratieve boetes voorzien in de §§ 1 tot 4 verdubbeld.
Voor elke nieuwe inbreuk die wordt gepleegd binnen het jaar dat volgt op de definitieve administratieve veroordeling uit hoofde van een tweede inbreuk bedoeld in het vorige lid, worden de minimum- en maximumbedragen van de administratieve boeten voorzien in de §§ 1 tot 4 verdrievoudigd.
In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen en van herhaaldelijke overtredingen in de zin van het eerste lid, worden de bedragen van de administratieve boeten samengeteld, zonder dat ze echter het bedrag van 100.000 euro mogen overschrijden.
In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen en van herhaaldelijke overtredingen in de zin van het tweede lid, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 150.000 euro mogen overschrijden.
§ 8. De Regering kan de bedragen voorzien in onderhavig artikel aanpassen aan de evolutie van het indexcijfer der consumptieprijzen.
§ 9. Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats dienen solidair in te staan voor de betaling van de boeten bedoeld in onderhavig artikel.
Procedure
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-ed4bc65e7a2c1fb0498aba35 (context by lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4)

```text
Art. 74. Er wordt bij het Comité een verzoeningsaanvraag aanhangig gemaakt binnen tien werkdagen die volgen op de betwiste beslissing of op de vervaldag van de termijn binnen welke deze beslissing had moeten worden ingevoerd in het informaticasysteem.
Onderzoek van de verzoeningsaanvraag
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-9ccb05175debab7a4e21ac1b (cited by lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4)

```text
Art. 75. Na de partijen te hebben opgeroepen om gehoord te worden, houdt het Comité zitting binnen tien dagen volgend op de ontvangst van de aanvraag.
Het Comité kan zich alle inlichtingen en documenten die het nodig acht voor het onderzoek van de verzoeningsaanvraag laten bezorgen en alle getuigen horen.
Het Comité vergadert met gesloten deuren en is verplicht tot geheimhouding ; de informatie die het verzamelt of de vaststellingen die het doet, mogen niet worden doorgegeven aan derden die niets met de verzoeningsaanvraag te maken hebben.
Conclusies van de verzoening
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-d64ea5c1be382591640aaf39 (context by lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4)

```text
Art. 76. § 1. In geval van verzoening, stelt het Comité een proces-verbaal van overeenkomst op, dat door de partijen en de voorzitter wordt ondertekend.
Wanneer de verzoening leidt tot het afgeven van de uitvoeringsvergunning, wordt het proces-verbaal van overeenkomst gemotiveerd en bevat het de in artikel 42 bedoelde vermeldingen.
§ 2. Bij gebrek aan verzoening, brengt het Comité een met redenen omkleed advies uit binnen vijf werkdagen volgend op de zitting zoals bedoeld in artikel 75.
Het advies herhaalt de argumenten van de partijen.
BOEK VI. - BEROEPEN
Indiening van een beroep
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-48c52cb02a0ad50d49ef815a (context by lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4, lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
Art. 3. De bestuurders delen aan de Commissie de identiteit en de coördinaten mee van de personen belast met hun vertegenwoordiging in het kader van de huidige ordonnantie.
De bestuurders mogen hiervoor geen medewerkers of ambtenaren aanwijzen die voor een gewestelijke of gemeentelijke verzoeker werken.
Berekening van de termijnen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-bf1e836742e6b8e9d9425bc1 (cited by lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4)

```text
Art. 4. Bij gebrek aan andersluidende bepaling, worden de door de huidige ordonnantie voorziene termijnen berekend in werkdagen, te rekenen vanaf de validering, in het informaticasysteem, van de betrokken stap in de procedure.
TITEL 3. - De Coördinatiecommissie van de bouwplaatsen
Opdrachten
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-c2d00bf3583fe2d48b68c72c (context by lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4)

```text
Art. 5. § 1. Er wordt een Coördinatiecommissie van de bouwplaatsen in het leven geroepen, hierna genoemd de Commissie, die als opdracht heeft :
1° om het register van de institutionele verzoekers bij te houden en ter beschikking te stellen van deze personen en van de bestuurders ;
2° om een advies uit te brengen over de aanvragen voor uitvoeringsvergunningen of wijzigingsvergunning in de gevallen beoogd in artikel 32 ;
3° om toe te zien op de invoering, de werking, de update van het informaticasysteem en op de communicatie over het gebruik van deze tool ;
4° om de in Boek V bedoelde verzoening te organiseren via het Verzoeningscomité ;
5° om, op eigen initiatief of op verzoek hetzij van de Regering, hetzij van een gemeente van het Brussels Hoofdstedelijk Gewest :
- een advies uit te brengen over de aanvragen voor uitvoeringsvergunningen of wijzigingsvergunning in de gevallen die niet voorzien zijn in artikel 32 ;
- opmerkingen te formuleren en suggesties of algemene voorstellen te doen met betrekking tot iedere vraag over de bouwplaatsen ;
6° om hypercoördinatiezones voor te stellen en de supervisie over de hypercoördinatieprocedure te verzekeren overeenkomstig Boek II, Titel 2 ;
7° om de aanvragen voor het opheffen van het verbod bedoeld in artikel 67, § 1, te behandelen ;
8° om een jaarverslag over de activiteiten op te stellen ;
9° om de eindejaarsperiode vast te leggen gedurende welke, behalve de uitzonderingen bepaald door de Regering, de bouwplaatsen die onderworpen zijn aan de uitvoeringsvergunning niet mogen beginnen of mogen geschorst worden overeenkomstig de door de Regering bepaalde modaliteiten ;
10° de strategische kruispunten te bepalen waar de aanwezigheid van politie gewenst is om de verkeersvlotheid te waarborgen in geval van een bouwplaats die hinder veroorzaakt, en die informatie door te spelen aan de politiezones in kwestie.
§ 2. De vergaderingen van de Commissie zijn openbaar, behalve als deze bij wijze van uitzondering en op gemotiveerde wijze beslist om met gesloten deuren te werken. Het tijdschema en de agenda van de Commissie worden bekendgemaakt op de website van de Commissie.
De Regering kan de vertrouwelijkheidsregels die de Commissie in de uitoefening van haar opdrachten moet naleven, bepalen.
Samenstelling
```

### brussels-road-works-implementing-decree-2019-04-04 p-c9c14daf0807501e45b8d666 (context by lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4)

```text
Art. 42. Remboursement
L'administrateur notifie à l'impétrant, par le biais du système informatique, le décompte des frais qu'il a exposés au titre des mesures d'office.
L'impétrant rembourse dans les 30 jours ouvrables à compter de la validation du décompte dans le système informatique.
A défaut, le montant exigé est automatiquement majoré d'un forfait de 15 % destiné à couvrir les frais de recouvrement.
LIVRE IV. - CONCILIATION
```

### brussels-road-works-implementing-decree-2019-04-04 p-858044432f0a2192f1583ca4 (cited by lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4)

```text
Art. 43. Fonctionnement et organisation du comité de conciliation
§ 1er. Dans les 7 jours ouvrables de l'introduction de la demande en conciliation dans le système informatique, le Président de la Commission désigne les trois assesseurs visés à l'article 73, § 1er, de l'ordonnance.
En cas d'absence du Président, celui-ci peut être remplacé par tout membre de la Commission nommé sur présentation du Ministre ayant les Travaux Publics dans ses attributions.
§ 2. Le comité de conciliation par le biais du système informatique, donne accès au constat d'accord à toutes les personnes concernées, dans les 20 jours ouvrables suivant la date de la réunion de conciliation, lorsque le constat emporte :
1° Reconnaissance de la fin de la défaillance de l'impétrant;
2° Délivrance ou modification de l'autorisation d'exécution de chantier ou des conditions particulières d'exécution.
§ 3. Le Secrétariat permanent charge le procès-verbal de la réunion dans le système informatique au plus tard 5 jours ouvrables après la date de la réunion.
LIVRE V. - LES SANCTIONS
```

### brussels-road-works-implementing-decree-2019-04-04 p-5a2a07d7d8478d7442d84e68 (context by lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4)

```text
Art. 44. Amendes administratives
Le montant des amendes prévues à l'article 81 de l'ordonnance est indexé suivant la formule suivante :
" [montant de l'amende x IPC indice du mois de l'imposition de l'amende] / IPC indice du mois de publication du présent arrêté au Moniteur belge] ".
LIVRE VI. - DISPOSITIONS FINALES, MODIFICATIVES ET TRANSITOIRES
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-515b8ca33a641d5dedb66233 (cited by lk-d8636ea6-6919-4084-b3a7-5b48d42a0c93, lk-ef39a076-254d-4aa7-875f-ca1915f10af8, lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
Art. 35. § 1. De Commissie verleent haar advies binnen dertig werkdagen vanaf de indiening van het voorstel van de bestuurder of vanaf de einddatum van de termijn zoals bedoeld in artikel 33.
Wanneer, bij toepassing van artikel 34, een hoorzitting heeft plaatsgevonden of bijkomende informatie of een advies is ingediend, dan begint de termijn zoals bedoeld in het eerste lid te lopen vanaf de hoorzitting of de indiening van de bijkomende informatie of het advies.
In afwijking van het vorige lid :
- als de hoorzitting niet plaatsvindt op de voorziene datum, dan begint de termijn zoals bedoeld in het eerste lid toch te lopen vanaf de voorziene datum ;
- indien de bijkomende informatie of het advies zoals gevraagd door de Commissie niet wordt ingediend of verzonden binnen twintig werkdagen na de indiening of de verzending van het verzoek van de Commissie, dan begint de termijn zoals bedoeld in het eerste lid te lopen vanaf de einddatum van deze termijn van twintig werkdagen.
§ 2. In geval van overschrijding van de termijn zoals bedoeld in § 1, wordt het advies van de Commissie geacht gunstig te zijn.
Subafdeling 3. - Beslissing van de bestuurder
Afgifte van de beslissing
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-66de411bd26843e83d2078b4 (cited by lk-d8636ea6-6919-4084-b3a7-5b48d42a0c93, lk-ef39a076-254d-4aa7-875f-ca1915f10af8, lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
Art. 36. § 1. De bestuurder verleent zijn beslissing :
1° wanneer de aanvraag niet om advies aan de Commissie wordt voorgelegd, binnen dertig werkdagen vanaf het ontvangstbewijs of de einddatum van de termijn zoals bedoeld in artikel 31, § 1 ;
2° wanneer de aanvraag om advies aan de Commissie wordt voorgelegd, binnen twintig werkdagen vanaf de ontvangst van het advies of de einddatum van de termijn zoals bedoeld in artikel 35, § 1.
§ 2. Het gebrek aan beslissing binnen de termijn zoals bepaald in § 1 komt overeen met een weigering van uit-voeringsvergunning.
In afwijking van het eerste lid, voor de dossiers die om advies aan de Commissie worden voorgelegd, bij gebrek aan beslissing binnen de termijn zoals bepaald in § 1, wanneer de Commissie binnen de opgelegde termijn een gunstig advies heeft verleend, geldt dit advies als beslissing.
§ 3. De bestuurder motiveert zijn beslissing gelet op het advies van de Commissie.
§ 4. Zonder afbreuk te doen aan het in artikel 77 bedoelde beroep bij de Regering, kan de aanvrager de beslissing van de wegbestuurder, zelfs indien zij stilzwijgend is, aanhangig maken bij het Verzoeningscomité, met inachtneming van artikel 74.
§ 5. De Regering bepaalt de inhoud van de uitvoeringsvergunning.
Subafdeling 4. - Mogelijkheid van delegatie aan de Commissie
Principe
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-440d51020dac4837e1b37828 (context by lk-d8636ea6-6919-4084-b3a7-5b48d42a0c93, lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
Art. 37. § 1. Wordt het dossier van uitvoeringsvergunningsaanvraag om advies voorgelegd aan de Commissie, dan kan de bestuurder belast met de afgifte van de vergunning beslissen om aan de Commissie de bevoegdheden over te dragen die hem worden toegewezen door de subafdelingen 1 tot 3.
Deze delegatie kan :
- algemeen zijn ;
- betrekking hebben op een of meer categorieën van bouwplaatsen zoals bepaald door de Regering ;
- beperkt zijn tot een bijzondere vergunningsaanvraag.
§ 2. Neemt de bestuurder deze beslissing in het kader van een bijzonder aanvraagdossier, dan dient hij de aan-vrager en de Commissie binnen tien werkdagen kennis te geven van de indiening van het dossier van uitvoeringsvergunningsaanvraag. De beslissing van de bestuurder is onherroepelijk.
In de overige gevallen, brengt de bestuurder de Commissie onverwijld op de hoogte van zijn beslissing. De beslissing van de bestuurder kan eender wanneer worden herroepen, maar de Commissie blijft bevoegd voor de dossiers die zij volledig en conform heeft verklaard.
Ontvangstbewijs van dossier
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-90f4fab4d6b58adc941136ad (cited by lk-d8636ea6-6919-4084-b3a7-5b48d42a0c93, lk-ef39a076-254d-4aa7-875f-ca1915f10af8)

```text
Art. 34. De Commissie :
1° kan, op eigen initiatief, de aanvrager, de bestuurder(s) alsook iedere expert horen ;
2° hoort, op hun verzoek, de aanvrager en de bestuurder(s) ; wanneer een van deze personen vraagt om gehoord te worden, dan worden de andere personen uitgenodigd om te verschijnen ;
3° kan de aanvrager en de bestuurder vragen om haar bijkomende informatie te verschaffen, binnen de termijn die zij vaststelt ;
4° kan het advies vragen van iedere andere bij de bouwplaats betrokken persoon dan de aanvrager, de eventuele gecoördineerde verzoekers en de bestuurder(s). Heeft de aanvraag betrekking op een bouwplaats binnen een hypercoördinatiezone, dan is het advies van de hyperpiloot vereist.
Overmaking van het advies
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2685dba3ebb3079dbf1ff40a (context by lk-d8636ea6-6919-4084-b3a7-5b48d42a0c93, lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
Art. 10. § 1. De terbeschikkingstelling van het informaticasysteem geeft recht op de inning, ten bate van het Gewest, van een jaarlijkse variabele heffing, ten laste van de institutionele verzoekers.
Zijn vrijgesteld van deze heffing, de verzoekers waarvan het budget deel uitmaakt van het budget van het Brussels Hoofdstedelijk Gewest of van het budget van een van de gemeenten van het Gewest.
§ 2. De heffing dient om de jaarlijkse kosten te dekken in verband met :
1° het onderhoud ;
2° kleine wijzigingen ;
3° het technisch beheer ;
4° de bijstand ;
5° de beveiliging.
De Regering legt het bedrag van de heffing en de modaliteiten vast. Ze bepaalt ook de betalingswijze en -termijn.
BOEK II. - VERPLICHTINGEN VOORAFGAAND AAN DE UITVOERING VAN EEN BOUWPLAATS
TITEL 1. - Algemene bepalingen
Principe
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-4b39e28126627cbeb5b30fe7 (cited by lk-d8636ea6-6919-4084-b3a7-5b48d42a0c93, lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
Art. 11. § 1. Behoudens in de in § 2 bedoelde hypothesen, mag niemand een bouwplaats uitvoeren zonder uitvoeringsvergunning.
§ 2. Een uitvoeringsvergunning is niet vereist :
1° in geval van dringende noodzakelijkheid die naar behoren is gemotiveerd in de uitvoeringsaangifte van de bouwplaats bedoeld in Titel 5, hoofdstuk 3 ;
2° voor de bouwplaatsen die de Regering heeft vrijgesteld van deze verplichting omwille van hun minieme belang of het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats.
§ 3. De beheerders van kabels, buizen en leidingen, in de zin van de ordonnantie van 26 juli 2013 betreffende de toegang tot en de uitwisseling van informatie over de ondergrondse kabels, buizen en leidingen, contacteren elkaar vóór elke uitvoering van werken teneinde na te gaan of, in de voor de werken geplande zone, de toegang tot de fysieke aanwezige infrastructuur, volgens nadere door de beheerder in kwestie vastgestelde billijke en redelijke re-gels en voorwaarden, met inbegrip van de hoogte van de prijs, technisch mogelijk of pertinent is en economisch redelijk.
Elke weigering van toegang is gebaseerd op objectieve, transparante en proportionele criteria, zoals inzonderheid de technische capaciteit van de infrastructuur in kwestie, de beschikbare ruimte, overwegingen inzake veiligheid en volksgezondheid, de integriteit en de veiligheid van het netwerk, het gevaar voor ernstige interferenties.
Elke beheerder van kabels, buizen en leidingen kan het orgaan voor de geschillenregeling, opgericht bij het samenwerkingsakkoord tussen de federale Staat, de Gemeenschappen en Gewesten in het kader van de omzetting van de richtlijn 2014/61/EU, inschakelen.
Onder fysieke infrastructuur in de zin van het eerste lid, wordt verstaan : elk onderdeel van een netwerk dat bestemd is voor andere onderdelen van een netwerk zonder zelf een actief onderdeel van dat netwerk te worden, zoals buizen, masten, sleuven, putten voor het trekken van kabels, kijkkamers, mangaten, kasten, gebouwen of toegangen tot gebouwen, installaties verbonden met antennes, torens en palen.
TITEL 2. - De hypercoördinatie
Planningsverplichting
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-d2e208f2c7bdf76ec888fb17 (context by lk-d8636ea6-6919-4084-b3a7-5b48d42a0c93, lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
Art. 12. § 1. Onder voorbehoud van § 2, kondigen de institutionele verzoekers hun prioritaire doelstellingen aan in het kader van een vijfjarenplanning.
§ 2. De planningsverplichting heeft geen betrekking op de bouwplaatsen van de institutionele verzoekers voor activiteiten die deze verzoekers uitoefenen in een sector met vrije concurrentie, of activiteiten die onder de nationale defensie of de binnenlandse veiligheid vallen.
De Regering mag andere bouwplaatsen van institutionele verzoekers vrijstellen van de planningsverplichting omwille van hun miniem belang of omwille van het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats.
Planningsperiode
```

### brussels-road-works-implementing-decree-2019-04-04 p-dd8a89de1a2e778e114add9f (context by lk-d8636ea6-6919-4084-b3a7-5b48d42a0c93, lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa, lk-e94d35d1-4855-4613-814b-cecb678e494b, lk-ef39a076-254d-4aa7-875f-ca1915f10af8)

```text
Art. 48. Disposition transitoire
Les dossiers de demande d'autorisation d'exécution de chantier qui ont fait l'objet d'un accusé de réception de dossier complet conformément à l'article 36 de l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie sont instruits conformément aux dispositions de l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 30 janvier 2014 relatif à la coordination des chantiers en voirie exécutant le Livre II, Titre 4, CHAPITRE 1er et CHAPITRE 2, section 1re et section 2 de cette ordonnance. Pour le surplus, les dispositions du présent arrêté leur sont applicables.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3545b53a685f09a3a77e9b16 (cited by lk-d8636ea6-6919-4084-b3a7-5b48d42a0c93, lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa, lk-e94d35d1-4855-4613-814b-cecb678e494b, lk-ef39a076-254d-4aa7-875f-ca1915f10af8)

```text
Art. 49. Entrée en vigueur
§ 1er. L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement :
1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;
2° Dans le livre II, titre 5, chapitre 1er, section 1re, la sous-section 4, relative à la possibilité de délégation à la Commission;
3° L'article 45, relatif à la demande d'autorisation modificative introduite par un impétrant non coordonné;
4° L'article 62, relatif à l'identification du matériel;
5° Le livre VI, relatif aux recours;
6° L'article 80, § 4, alinéa 2; relatif à l'avertissement de l'administrateur et de la Commission lors du chargement dans le système informatique d'un avertissement ou d'un procès-verbal;
7° L'article 91 en ce qu'il abroge, dans l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie :
a) le titre 3, relatif à la coordination des chantiers;
b) le livre V relatif aux recours.
§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :
1° Dans l'article 39, § 1er, le point 1° et le point 2°, a), entrent en vigueur le 1er décembre 2020;
2° Les dispositions suivantes entreront en vigueur à une date à déterminer ultérieurement :
a) L'article 8, relatif aux autres décisions à charger dans le système informatique;
b) Dans le livre II, le titre 4, relatif à la coordination des chantiers;
c) L'article 33, relatif à l'identification du matériel;
d) L'article 46, § 2, 2°.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3a510a8eda572446286a27ed (context by lk-d8636ea6-6919-4084-b3a7-5b48d42a0c93, lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa, lk-e94d35d1-4855-4613-814b-cecb678e494b, lk-ef39a076-254d-4aa7-875f-ca1915f10af8)

```text
Art. 50. Le Ministre ayant la Mobilité dans ses attributions est chargé de l'exécution du présent arrêté.
ANNEXES.
Art. N.
(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2019, p. 41263)
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-f4b96d892df1e98172168d51 (context by lk-d8636ea6-6919-4084-b3a7-5b48d42a0c93)

```text
Art. 28. Als een aanvraag tot uitvoeringsvergunning niet binnen honderdvijftig dagen na de datum van het coördinatierapport wordt ingediend, moet de coördinatieprocedure worden overgedaan.
Afdeling 4. - De aanwijzing van de leidende verzoeker
Aanwijzing van de leidende verzoeker
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2e5872a7ce922a8a74a8ed76 (cited by lk-d8636ea6-6919-4084-b3a7-5b48d42a0c93)

```text
Art. 29. Op initiatief van een van hen, wijzen de gecoördineerde verzoekers in hun midden de persoon aan die, in hun collectieve naam, belast zal worden met het indienen van de aanvraag tot uitvoeringsvergunning in de gehele coördinatiezone of in een deel van de zone wanneer uit de kenmerken van de betrokken openbare wegen en de in het coördinatierapport beschreven interventies blijkt dat dit deel onafhankelijk kan worden uitgevoerd. De aangestelde verzoeker wordt de leidende verzoeker genoend.
De leidende verzoeker wordt aangesteld binnen tien werkdagen na het initiatief dat in die zin door een van de gecoördineerde verzoekers genomen wordt.
Is er binnen deze termijn niemand aangewezen, dan wordt de verzoeker die dit initiatief genomen heeft, aangewezen als leidende verzoeker.
De Regering kan de vorm van de aanstelling van de leidende verzoeker bepalen.
TITEL 5. - De uitvoeringsvergunning en de uitvoeringsverklaring
HOOFDSTUK 1. - De uitvoeringsvergunning
Afdeling 1. - De vergunningsprocedure
Subafdeling 1. - Indiening van de aanvraag
Dossier van aanvraag van uitvoeringsvergunning
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-01e1dec4a5fa7d85221b3d40 (context by lk-d8636ea6-6919-4084-b3a7-5b48d42a0c93)

```text
Art. 30. De Regering bepaalt de inhoud van het dossier van uitvoeringsvergunningsaanvraag.
Om de duur en de gevolgen van de werken op de openbare weg te beperken, voegen de beheerders van kabels, buizen en leidingen, in de zin van de ordonnantie van 26 juli 2013 betreffende de toegang tot en de uitwisseling van informatie over de ondergrondse kabels, buizen en leidingen, bij hun aanvraagdossier de elementen die bewijzen dat de in artikel 11, § 3 van deze ordonnantie vastgestelde procedure is gevolgd.
Ontvangstbewijs van het dossier
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-54591f88ea5c27f95dc9aee6 (context by lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa)

```text
Art. 47. De bouwplaatsen die vrijgesteld zijn van uitvoeringsvergunning met toepassing van artikel 11, § 2, moeten het voorwerp zijn van een uitvoeringsverklaring die bestemd is voor elke bestuurder die bevoegd is voor een weg be-trokken bij het terrein van de bouwplaats.
De Regering bepaalt de inhoud van de uitvoeringsvergunning die ten minste de volgende elementen moet bevatten :
- de begin- en einddatum van de bouwplaatsperiode en de duur van de bouwplaats ;
- de werkzone.
Bijzondere uitvoeringsvoorwaarden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2cec99e5b92639e48b193f36 (cited by lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa)

```text
Art. 48. § 1. Behalve in de gevallen bedoeld in § 2, kan de bevoegde bestuurder bijzondere uitvoeringsvoorwaarden opleggen voor de bouwplaats die het voorwerp is van een uitvoeringsverklaring. Deze voorwaarden houden uitsluitend verband met de leefbaarheid van de openbare weg.
§ 2. De Regering mag de bouwplaatsen van geringe omvang of die waarvoor het opleggen van dergelijke voorwaarden niet relevant is vrijstellen van bijzondere uitvoeringsvoorwaarden.
Termijnen om een verklaring in te dienen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-ab607145f308f01766a85681 (context by lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa)

```text
Art. 49. De aanvrager dient de uitvoeringsverklaring in binnen de hierna bepaalde termijn :
1° bij spoedeisendheid : ten laatste de eerste werkdag die volgt op het begin van de bouwplaats ;
2° voor de bouwplaatsen vrijgesteld van bijzondere uitvoeringsvoorwaarden : uiterlijk de dag waarop de bouwplaats van start gaat ;
3° in de overige gevallen : uiterlijk tien werkdagen vóór de start van de bouwplaats.
Gewone procedure
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-ff20c5ac6ad70f6daebdb5d8 (cited by lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa)

```text
Art. 50. § 1. Behalve in het kader van de spoedprocedure en vereenvoudigde procedure zoals respectievelijk bedoeld in de artikelen 51 en 52, geeft de betrokken bestuurder de aangever binnen zeven werkdagen vanaf de indiening van de uitvoeringsverklaring kennis van het feit dat hij akte neemt van zijn uitvoeringsverklaring en deelt hij desgevallend de bijzondere uitvoeringsvoorwaarden mee die hij oplegt.
§ 2. De bestuurder mag het gebruik van de procedure van uitvoeringsverklaring betwisten indien hij meent dat er voor de beschreven bouwplaats een uitvoeringsvergunning vereist is.
In dit geval, maakt de bestuurder de zaak binnen de termijn zoals bedoeld in § 1 aanhangig bij het Arbitragecomité en brengt hij tegelijk de aangever op de hoogte.
Het Arbitragecomité wordt samengesteld op basis van dezelfde principes als die welke toepasselijk zijn voor de samenstelling van het Verzoeningscomité.
Binnen twintig werkdagen na de aanhangigmaking, hoort het Arbitragecomité de verzoeker en de bestuurder en beslist het of er voor de betrokken bouwplaats al dan niet een uitvoeringsvergunning vereist is. Is dit niet het geval, dan neemt het Arbitragecomité akte van de uitvoeringsverklaring en deelt het desgevallend mee welke bijzondere uitvoeringsvoorwaarden het oplegt.
§ 3. Neemt de bestuurder de termijn niet in acht zoals bedoeld in § 1, dan mag de aangever de bouwplaats opstarten overeenkomstig de informatie die hij in zijn aangifte verstrekt.
Spoedprocedure
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-53e0b300bd5d64efde8a6603 (context by lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa)

```text
Art. 51. Uiterlijk de werkdag die volgt op de indiening van de uitvoeringsverklaring waarin er sprake is van een spoed-procedure, kan de betrokken bestuurder de grond van de ingeroepen spoed betwisten.
In dit geval, beveelt hij de verzoeker de bouwplaats stil te leggen en, zo er redenen zijn die dat rechtvaardigen, het terrein van de bouwplaats en zijn directe omgeving in hun oorspronkelijke staat te herstellen binnen de termijn die hij vaststelt ; bij gebrek daaraan, kan de bestuurder van ambtswege voorzien in de uitvoering van de werken ten laste en op kosten en risico van de verzoeker.
Voor het overige, wordt de procedure voortgezet overeenkomstig de gewone procedure, onder voorbehoud van het feit dat, in geval van toepassing van het tweede lid door de bestuurder, de betrokken verzoeker de zaak aanhangig kan maken bij het Arbitragecomité.
Vereenvoudigde procedure
```

### brussels-road-works-implementing-decree-2019-04-04 p-b2ea597fe431a8a735bf41af (context by lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa)

```text
Art. 23. Contenu de la déclaration d'exécution de chantier
§ 1er. Le dossier de déclaration d'exécution de chantier contient les informations suivantes :
1° La nature du chantier;
2° Les limites de l'emprise du chantier envisagée;
3° La ou les zone(s) de travail;
4° La période d'exécution envisagée;
La durée estimée du chantier.
§ 2. Le cas échéant, le dossier de déclaration d'exécution de chantier contient les informations complémentaires suivantes :
1° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement réservé aux taxis ou sur un arrêt d'une ligne de transports en commun : la localisation de l'emplacement ou de l'arrêt de substitution temporaire éventuellement proposé par l'impétrant et l'avis de la Direction des Taxis de Bruxelles Mobilité à ce sujet. A défaut d'avis rendu dans les dix jours ouvrables de la demande, cette exigence est levée;
2° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement ou sur un arrêt réservé une autre catégorie de véhicules que celles visées au point précédent ou sur un emplacement ou une installation (rampe, accès aux édicules des transports en commun...) destiné(e) aux PMR : la localisation de l'emplacement, de l'arrêt ou de l'installation de substitution temporaire éventuellement proposé(e) par l'impétrant.
```

### brussels-road-works-implementing-decree-2019-04-04 p-b774b981fd1356c7cd9919fe (cited by lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa)

```text
Art. 24. Dispense de conditions particulières d'exécution
§ 1er. Sous réserve de l'alinéa 2, sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :
1° Présenter une emprise située entièrement en dehors de la chaussée et de la piste cyclable et couvrir une zone de travail de maximum 50 m2;
2° Etre exécuté en vingt-quatre heures maximum;
3° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier, à la condition que, dans l'intervalle, la zone concernée soit franchissable.
Cette dispense n'est accordée à un même impétrant, au même endroit, que pour trois déclarations par trimestre.
§ 2. Sont dispensées de conditions particulières d'exécution les interventions ponctuelles visées à l'article 10, § 2, dans les conditions prévues par cette disposition.
LIVRE III. - EXECUTION D'UN CHANTIER
TITRE 1er. . - DISPOSITIONS GENERALES
```

### brussels-road-works-implementing-decree-2019-04-04 p-040749da36fb7d940c0050d3 (context by lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa)

```text
Art. 25. Obligation générale de sécurité et de praticabilité
Les impétrants se conforment aux obligations que leur impose le présent Livre en assurant, en toutes circonstances, la sécurité des usagers et des riverains de la voirie.
En outre, les impétrants placent toute la signalisation et tous les panneaux d'information de manière à ne pas gêner les usagers et les riverains de la voirie ou, à tout le moins, à limiter autant que possible la gêne occasionnée.
TITRE 2. - OBLIGATIONS DE CHANTIER
CHAPITRE 1er. . - Avant le début du chantier
Section 1ère. - Information active
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-0b37f4f11e61ebaedc4d10b4 (context by lk-dec57884-3c9f-4f5f-bf25-5470d0cff9fd, lk-e94d35d1-4855-4613-814b-cecb678e494b)

```text
Art. 82. § 1. Voor de inning van de administratieve boeten, stelt iedere bestuurder een afgevaardigde aan die geen van de in artikel 80, § 1 bedoelde beambten of ambtenaren mag zijn. Deze afgevaardigde wordt " sanctionerend ambtenaar " genoemd.
§ 2. De sanctionerend ambtenaar beslist, nadat hij de overtreder in staat heeft gesteld om schriftelijk zijn verdedigingsmiddelen voor te stellen binnen vijftien werkdagen na ontvangst van de uitnodiging die aan hem werd gericht, of er een administratieve boete dient opgelegd te worden uit hoofde van de overtreding.
De gemotiveerde beslissing van de sanctionerend ambtenaar bepaalt het bedrag van de administratieve geldboete. Ze wordt aan de overtreder meegedeeld per ter post aangetekende zending, samen met een uitnodiging om de boete te betalen binnen de in artikel 83 bedoelde termijn. De sanctionerend ambtenaar voert zijn beslissing in het computersysteem.
De betaling van de boete beëindigt het optreden van de administratie.
§ 3. De administratieve beslissing die de administratieve boete oplegt, kan niet meer worden genomen vijf jaar na het feit van de overtreding.
De uitnodiging aan de overtreder om de in § 2, eerste lid bedoelde verdedigingsmiddelen voor te stellen binnen de in dat eerste lid bedoelde termijn, onderbreekt het verloop van de verjaring. Deze daad doet een nieuwe termijn ingaan van gelijke duur.
§ 4. De overtreder die de beslissing van de sanctionerend ambtenaar betwist, moet binnen twee maanden na de kennisgeving van de beslissing bij wijze van verzoek een beroep instellen vóór de burgerlijke rechtbank, op straffe van verval. Dat beroep schort de uitvoering van de beslissing op.
Inning
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-61c678e37032ae026816a900 (context by lk-ec2d91ea-9d62-49fb-9a85-f10e8be8f944)

```text
Art. 62. Alle afsluitings- en signalisatiematerieel alsook alle elementen die toelaten de verplaatsingen van de actieve gebruikers te verzekeren moeten voorzien zijn van een inrichting die toelaat hun eigenaar of de verantwoordelijke persoon te identificeren.
De Regering kan deze verplichting uitbreiden tot ander materieel dat op de bouwplaats aanwezig is.
Afdeling 3. - Bouwplaatsbeheer
Bouwplaatsbeheer
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-b16f69443a65b86f904b37fa (cited by lk-ec2d91ea-9d62-49fb-9a85-f10e8be8f944)

```text
Art. 63. § 1. Vanaf de start tot het einde van de bouwplaats is de verzoeker verantwoordelijk voor het beheer ervan om de leefbaarheid van de openbare weg te vrijwaren.
Te dien einde moet de verzoeker :
1° het terrein van de bouwplaats afsluiten met afsluitingen ;
2° de aanhorigheden van de openbare weg gelegen op het terrein van de bouwplaats en in de onmiddellijke omgeving, beschermen ;
3° het terrein van de bouwplaats en de onmiddellijke omgeving in goede staat houden wat betreft orde en netheid ;
4° signalisatie aanbrengen op zijn terrein en in de omgeving ;
5° verlichting aanbrengen op zijn terrein en in de onmiddellijke omgeving ;
6° indien nodig, de bouwplaats in fasen uitvoeren ;
7° het verkeer van de bouwplaatsvoertuigen over vastgestelde routes regelen ;
8° langs het terrein van de bouwplaats, op de openbare weg, de ruimte aangeven die is voorbehouden voor de verplaatsingen van de actieve gebruikers ;
9° langs het terrein van de bouwplaats en de onmiddellijke omgeving, het verkeer verzekeren van voertuigen die een openbare dienst verzekeren ;
10° de toegang tot de naburige gebouwen verzekeren ;
11° zorgen voor de toegang tot de ingangen van metrostations, haltes van het openbaar vervoer, taxistandplaatsen, zones voor het laden en lossen van goederen en plaatsen en installaties voor personen met beperkte mobiliteit ;
12° geen enkel materiaal, materieel, toestel of voertuig van de bouwplaats buiten zijn terrein plaatsen.
De Regering kan de bovenstaande voorschriften nader bepalen en eender welk ander voorschrift vaststellen dat van aard is de leefbaarheid van de openbare weg te verzekeren en de afsluitingen en de omgeving van de bouwplaats te verfraaien.
§ 2. Tijdens de werken en voor zover de leefbaarheid van de openbare weg dit vereist, mag de bestuurder, mits gegronde motivering, aan een verzoeker bevelen zijn werken stil te leggen en ze, in voorkomend geval, te hervatten op de door hem bepaalde datum.
Werfuren
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-4b4b4352cffcf2d6be29d10a (context by lk-ec2d91ea-9d62-49fb-9a85-f10e8be8f944)

```text
Art. 64. § 1. De verzoeker is gehouden op alle werven werken te organiseren op een manier waardoor de duur van de werken wordt beperkt ; in dit verband moet hij gebruik maken van de meest uitgebreid mogelijke werfuren waarbinnen hij geautoriseerd is te werken. De Regering kan bepaalde werven vrijstellen van deze verplichting wegens van hun miniem belang of wegens van het gebrek aan pertinentie van deze vereiste voor de betrokken werf.
De wegbestuurder kan op elk moment aan de verzoeker vragen om het voorgaande lid te rechtvaardigen.
§ 2. Bij gebrek aan specificaties in geval van hoogdringendheid, kan de Regering de werfuren vaststellen waarbinnen de werken kunnen en/of moeten plaatsvinden.
Binnen dit kader, kan een onderscheid gemaakt worden tussen verschillende categorieën van werken, zoals :
- de werken die plaatsvinden in een tunnel ;
- de werken in open lucht met betrekking tot tramlijnen ;
- andere werken in open lucht ;
- onafhankelijk van de omgeving waarin ze plaatsvinden, de werken die geen geluidsoverlast en/of trillingen veroorzaken.
§ 3. De burgemeester kan een uitzondering toestaan waarbij wordt toegelaten buiten de vastgestelde werfuren te werken met toepassing van § 2.
In dit kader, dient de verzoeker :
- de motieven op te geven die verband houden met de betrokken werf en die aan de grondslag liggen van de uitzonderingsaanvraag ;
- ter plaatse het besluit van de burgemeester die deze uitzondering toekent, uit te hangen, op een zichtbare en leesbare manier, uiterlijk op de dag van het begin van de toelating en tijdens de duur hiervan.
HOOFDSTUK 3. - Aan het einde van de bouwplaats
Einde van de bouwplaats
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-7d8a34fd5ad3e97b6db051e5 (context by lk-ec2d91ea-9d62-49fb-9a85-f10e8be8f944, lk-f456eb77-f2b9-4ad8-b89c-4bac2252d513)

```text
Art. 52. Voor de bouwplaatsen die vrijgesteld zijn van bijzondere uitvoeringsvoorwaarden, is geen enkele interventie van de betrokken bestuurder vereist.
De aangever voltooit zijn bouwplaats op dezelfde dag als de dag waarop hij die bouwplaats opstart.
BOEK III. - UITVOERING VAN EEN BOUWPLAATS
TITEL 1. - Algemene bepalingen
Toepassingsgebied
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-0cffdbec3f23f698ee8e3028 (cited by lk-ec2d91ea-9d62-49fb-9a85-f10e8be8f944, lk-f456eb77-f2b9-4ad8-b89c-4bac2252d513)

```text
Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden.
Terminologie
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-e0feb4e2c164e7e1facb1785 (cited by lk-ec2d91ea-9d62-49fb-9a85-f10e8be8f944, lk-f456eb77-f2b9-4ad8-b89c-4bac2252d513)

```text
Art. 54. Behoudens andersluidende vermelding :
- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van gecoördineerde bouwplaats, ten laste van de leidende verzoeker ;
- zijn de bepalingen van dit Boek betreffende de bouwplaats, voor de bouwplaatsen die meerdere fasen omvatten, toepasselijk op elk van die fasen.
Aansprakelijkheid van de verzoekers
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-cb3c02aa292529715ed5aeb0 (cited by lk-ec2d91ea-9d62-49fb-9a85-f10e8be8f944, lk-f456eb77-f2b9-4ad8-b89c-4bac2252d513)

```text
Art. 55. Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats zijn solidair aansprakelijk voor de uitvoering van de verplichtingen zoals bedoeld in dit Boek.
TITEL 2. - Bouwplaatsverplichtingen
HOOFDSTUK 1. - Vóór het begin van de bouwplaats
Afdeling 1. - Actieve informatie
Informatie van de overheden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-6c4b405c4040499ddbc00aee (context by lk-ec2d91ea-9d62-49fb-9a85-f10e8be8f944, lk-ef39a076-254d-4aa7-875f-ca1915f10af8, lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
Artikel 1. Deze ordonnantie regelt een aangelegenheid als bedoeld in artikel 39 van de Grondwet.
Ze beoogt meer in bijzonderheid de gedeeltelijke omzetting van de Richtlijn 2014/61/EU van het Europees Parlement en de Raad van 15 mei 2014 inzake maatregelen ter verlaging van de kosten van de aanleg van elektronische communicatienetwerken met hoge snelheid.
Definities
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-b51de4c08855bebdeffe11ad (cited by lk-ec2d91ea-9d62-49fb-9a85-f10e8be8f944, lk-ef39a076-254d-4aa7-875f-ca1915f10af8, lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
Art. 2. Voor de toepassing van deze ordonnantie wordt begrepen onder :
1° Bestuurder : de overheid die verantwoordelijk is voor de orde op de bouwplaats, te weten :
a) het Brussels Hoofdstedelijk Gewest, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gewestweg is ;
b) de gemeente, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gemeenteweg is ;
2° Bouwplaats : ieder geïsoleerd werk of elk geheel van werken onder, op of boven de openbare weg die een impact hebben op de leefbaarheid van de openbare weg ;
3° Gecoördineerde bouwplaats : een bouwplaats die meerdere verzoekers heeft, en in het kader waarvan de verschil-lende administratieve en technische taken van elk van deze verzoeker gecoördineerd worden ;
4° Terrein : de oppervlakte van de openbare weg, voorgesteld door een convexe polygoon, die de werkzone en de ruimtes omvat waarvan de leefbaarheid aangetast wordt of moet worden wegens de indirecte behoeftes van de uitvoering van de bouwplaats omgeeft, hierbij inbegrepen :
- de los- en laadzones voor materialen en bouwplaatsmaterialen ;
- de parkeerplaatsen voor toestellen en voertuigen voor de bouwplaats ;
- wanneer de bouwplaats wordt uitgevoerd onder of boven de openbare weg, de orthogonaal op de oppervlakte van de openbare weg geprojecteerde zones ;
5° Regering : de Brusselse Hoofdstedelijke Regering ;
6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;
7° Gecoördineerde verzoeker : de verzoeker die deelneemt aan een coördinatieprocedure ;
8° Institutionele verzoeker : een van de volgende personen :
a) de verzoekers die afhangen van een federale, gewestelijke, gemeenschaps-, provinciale of gemeentelijke administratie ;
b) de politiezones ;
c) de MIVB ;
d) Vivaqua ;
e) de Haven van Brussel ;
f) Leefmilieu Brussel-BIM ;
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-5d800fe704f720602f9ff44a (cited by lk-ec2d91ea-9d62-49fb-9a85-f10e8be8f944, lk-ef39a076-254d-4aa7-875f-ca1915f10af8, lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
g) Beliris ;
h) de naamloze vennootschap van publiek recht Infrabel ;
i) de naamloze vennootschap van publiek recht Citeo ;
j) de verzoekers waarvoor een wetgeving of sectorale reglementering het recht erkent om werken op de openbare weg uit te voeren ;
9° Installaties :
a) de kabels, wachtleidingen, bovengrondse kabels of kabelkanalen, hierbij inbegrepen de verwante uitrustingen en bouwwerken ervan ;
b) de basisstations, steunen, antennes en telefoon- en semafoonantennesites, in de betekenis van de wet van 13 juni 2005 betreffende de elektronische communicatie ;
10° Werkdag : elke dag met uitzondering van zaterdagen, zondagen en wettelijke feestdagen ;
11° Uitvoeringsperiode : de periode van het jaar tijdens welke de bouwplaats wordt uitgevoerd, bepaald in uur, dag, week, halve maand, maand of trimester ;
12° Omwonende : iedere persoon die, voor private of professionele doeleinden, een gebouw of een gedeelte van een gebouw bezet langs het gedeelte van de openbare weg dat het voorwerp is van de bouwplaats ;
13° Informaticasysteem : het informaticasysteem dat door artikel 9 van de huidige ordonnantie wordt ingesteld ;
14° Dringende noodzakelijkheid : situatie waarin er
a) een risico bestaat op aantasting :
- hetzij van de integriteit van de personen ;
- hetzij van de integriteit van de goederen wanneer een imminent risico inzake de stabiliteit, hygiënische toestand of veiligheid ervan wordt bevestigd door een hulpdienst, een erkende deskundige of de wegbestuurder ;
- hetzij van de continuïteit van één van de overheidsdiensten waarvoor een recht van gebruik van de openbare weg erkend wordt door artikel 89 van de huidige ordonnantie of door een andere wettelijke bepaling ;
- hetzij van de continuïteit van de hulpdiensten ;
- hetzij van het milieu, op voorwaarde dat de dringende interventie toelaat het geconstateerde risico of de aanzienlijke verergering van de reeds gepleegde inbreuk te verhinderen ;
b) een bouwplaats moet onverwijld en zonder onderbreking uitgevoerd worden. Wordt niet als een onderbreking beschouwd, het feit om de rijweg definitief opnieuw te plaveien binnen de vijf dagen die volgen op het einde van de interventie waarvoor het noodzakelijk was om de openbare weg open te maken, op voorwaarde dat, in de tussentijd, de werkzone voorlopig opnieuw in orde gemaakt is om de leefbaarheid van de openbare weg te verzekeren ;
15° Actieve gebruikers : de voetgangers, de personen met beperkte mobiliteit, de fietsers en de gebruikers van een voertuig om zich te verplaatsen, in de zin van artikel 2.15.2 van de wegcode ;
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-4badd7aecc225654b2b96b1e (cited by lk-ec2d91ea-9d62-49fb-9a85-f10e8be8f944, lk-f456eb77-f2b9-4ad8-b89c-4bac2252d513)

```text
Art. 56. § 1. De verzoeker of zijn afgevaardigde die de uitvoeringsvergunning heeft gekregen dient ten laatste vijf werkdagen vóór de start van de bouwplaats het volgende document in :
- ofwel een bericht van opstarting van de bouwplaats, met vermelding van de exacte datum van het begin van de bouwplaats ;
- ofwel een bericht van afzien van de bouwplaats.
§ 2. Wordt er, vóór aanvang van de bouwplaats, een verzoek of een voorstel ingediend tot wijziging van de begindatum van de bouwplaats zoals voorzien in de uitvoeringsvergunning, dan mag de bouwplaats niet beginnen zolang er geen uitspraak is gedaan over dit verzoek of dit voorstel.
§ 3. Is de begindatum van de bouwplaats al meegedeeld overeenkomstig § 1, dan dient de verzoeker of zijn afgevaardigde die naderhand een gewijzigde uitvoeringsvergunning wat betreft de begindatum van de bouwplaats heeft ontvangen onmiddellijk een wijzigingsbericht van opstarting van bouwplaats in en bevestigt hij opnieuw, desgevallend, dat de einddatum van de werken wordt vastgesteld overeenkomstig hetgeen wordt opgelegd door de gewijzigde uitvoeringsvergunning.
Informatie aan weggebruikers en omwonenden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-6d4439d88143469adb516c8b (context by lk-ef39a076-254d-4aa7-875f-ca1915f10af8)

```text
Art. 31. § 1. Binnen dertig werkdagen vanaf de indiening van het dossier van uitvoeringsvergunningsaanvraag, bezorgt de bestuurder :
1° ofwel een ontvangstbewijs van volledig en conform dossier ;
2° ofwel een ontvangstbewijs van onvolledig of niet-conform dossier dat aan de aanvrager aangeeft welke inlichtingen of documenten ontbreken en/of welke aanvullende informatie de bestuurder noodzakelijk acht om de aanvraag te begrijpen en die hij de aanvrager verzoekt in te dienen.
§ 2. De aanvrager dient de ontbrekende inlichtingen en/of documenten in. De bepalingen van § 1 zijn opnieuw toepasselijk.
Subafdeling 2. - Het advies van de Commissie
Toepassingsgebied
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-02719c6c4855e4d1575c017f (cited by lk-ef39a076-254d-4aa7-875f-ca1915f10af8)

```text
Art. 32. Tenzij de Regering de bouwplaats daarvan vrijstelt wegens zijn geringe omvang of het gebrek aan relevantie van dit advies voor de bewuste bouwplaats, wordt het dossier van uitvoeringsvergunningsaanvraag om advies voorgelegd aan de Commissie wanneer de bouwplaats volledig of gedeeltelijk gelegen is :
1° op een gewestweg ;
2° op een gemeentelijke weg van duidelijk gewestelijk belang op het vlak van mobiliteit of met een belangrijke lijn van het openbaar vervoer ;
3° in een hypercoördinatiezone.
De Regering stelt de lijst op van de gemeentelijke wegen zoals bedoeld in het eerste lid, 2°, na het advies van de gemeenten te hebben gevraagd. De gemeente die haar advies niet geeft binnen een termijn van zestig werkdagen vanaf de invoering van de adviesaanvraag in het informaticasysteem, wordt geacht een gunstig advies te hebben gegeven.
In geval van latere wijziging van de lijst zoals bedoeld in het vorige lid, wordt de termijn binnen welke de gemeenten hun advies dienen te geven beperkt tot twintig werkdagen.
Aanhangigmaking voor de Commissie
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-dcb8e05d8c7da1b42350b20c (context by lk-ef39a076-254d-4aa7-875f-ca1915f10af8)

```text
Art. 33. Met het oog op de voorlegging om advies van de Commissie, dient de bestuurder een voorstel van beslissing in binnen twintig werkdagen vanaf de uitgiftedatum van het ontvangstbewijs van volledig en conform dossier of vanaf de einddatum van de termijn zoals bedoeld in artikel 31, § 1.
Hoorzitting, bijkomende informatie en advies
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-63bd9d1523fbc46c063470d3 (cited by lk-ef39a076-254d-4aa7-875f-ca1915f10af8, lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
16° Leefbaarheid van de openbare weg : de geschiktheid van de openbare weg om alle functies voor de weggebruikers te verzekeren ;
17° Openbare weg : de openbare verkeersweg te land en de aanhorigheden en bovengrondse en ondergrondse ruimtes ;
18° Werkzone : de oppervlakte van de openbare weg, voorgesteld door een convexe polygoon, waarvan de leefbaarheid aangetast wordt of moet worden wegens de directe behoeftes van de uitvoering van de bouwplaats.
TITEL 2. - Algemene beginselen
Onafhankelijkheid
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2d6a8ce5cd4f5cb02199ae9e (context by lk-f456eb77-f2b9-4ad8-b89c-4bac2252d513)

```text
Art. 57. De verzoeker of zijn afgevaardigde deelt aan de betrokken omwonenden en de weggebruikers ten minste de volgende informatie mee :
- de kenmerken van de bouwplaats, de impact ervan op de leefbaarheid van de openbare weg, met inbegrip van de aanzienlijke wijzigingen van die impact en het voorlopige tijdschema van die wijzigingen, en, desgevallend, de voorziene begeleidingsmaatregelen ;
- zijn contactgegevens en die van de onderneming die belast is met de uitvoering van de bouwplaats ;
- de verschillende mogelijkheden waarover de omwonenden en de gebruikers beschikken om hun klachten, suggesties en opmerkingen over het beheer van de voorlopige inrichtingen in het kader van de werken te formuleren ;
- desgevallend, de aanvullende informatie zoals bedoeld in de uitvoeringsvergunning of in de bijzondere uitvoeringsvoorwaarden.
De informatie wordt ten laatste meegedeeld :
- tien dagen voor het begin van de werken, voor de bouwplaatsen waarvoor de programmatie vereist is ;
- drie werkdagen vóór het begin van de werken, voor de bouwplaatsen waarvoor een uitvoeringsvergunning vereist is ;
- de dag voorafgaand aan de dag waarop de werken van start gaan, voor de bouwplaatsen die vrijgesteld zijn van uitvoeringsvergunning, met uitzondering van de spoedgevallen ;
- de eerste werkdag die volgt op het begin van de bouwplaats, in spoedgevallen.
Voor de bouwplaatsen waarvoor de programmatie vereist is, deelt de verzoeker of zijn afgevaardigde de omwonenden en de weggebruikers uiterlijk veertig werkdagen voor het begin van de werken mee wanneer hij van plan is om daarmee van start te gaan. Die bepaling heeft geen betrekking op de mogelijkheden voorzien in het derde streepje van het eerste lid.
De Regering bepaalt de vorm en de nadere voorschriften voor deze informatieplicht.
Afdeling 2. - Bankwaarborg
Bankwaarborg
```

