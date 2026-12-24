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
  "seconds": 11.5,
  "detail": "run by the remote factory executor at fdf9e3f8660f6f86edfd4d01502936e77aa1efbe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at fdf9e3f8660f6f86edfd4d01502936e77aa1efbe"
 }
]
```

## lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7

- inputSha256: `c039012b799fc0eff3ae555e161d91fa44095d148f2ee263ad63f9f5f27a31d8`
- dependencyDigests: `{}`
- passages: inasti-withholding-fr/p-76fa335e298d15b4d7d190f3 (context), inasti-withholding-fr/p-9abccf9af6f20288f620af35 (cited), inasti-withholding-fr/p-9d1f1c72098520b1cefc4554 (context), embuild-antwerpen-rsvz-withholding-2026-10-30/p-80441ba2c5f1825b1d9f9567 (context), embuild-antwerpen-rsvz-withholding-2026-10-30/p-5b021e0f261028693e46417c (cited), embuild-antwerpen-rsvz-withholding-2026-10-30/p-c3d029fc6cad0cc67570d7b6 (context), royal-decree-38-1967/p-4c6c87b18309417acc0e3a2c (context), royal-decree-38-1967/p-480d18105e50960318975559 (cited), royal-decree-38-1967/p-072f5b1e24ca60449d04edec (cited), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (context), royal-decree-38-1967/p-2f2ee966dc507a7bc4fe10a6 (cited), royal-decree-38-1967/p-0f8b25bafad149baef83f111 (context), royal-decree-38-1967/p-1021c54531de4522bf34e157 (context), royal-decree-38-1967/p-18a048a20d4381df95883dd1 (cited), royal-decree-38-1967/p-a6871f1e056673b13f961a38 (context), rsvz-index-royal-decree-2025-11-25/p-36536957895e4e7b599e5155 (context), rsvz-index-royal-decree-2025-11-25/p-81cb17e8ca081ab0a73e28b2 (cited), rsvz-index-royal-decree-2025-11-25/p-cb7f929800f8beb7018a62ca (context), royal-decree-38-1967/p-c287c94742d6a704410f9234 (cited), royal-decree-38-1967/p-c86bfa37bb258569bb146e84 (context), royal-decree-38-1967/p-c9843e905de211d1e55aaaf6 (cited), royal-decree-38-1967/p-6f73017ee65383cf65a7c6d6 (context), rsvz-withholding/p-c3fc03a5300664c21c6d5630 (context), rsvz-withholding/p-1240245f018e3618a0ddb72c (cited), rsvz-withholding/p-9bddda8c5a96cc9e748a5eaf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7","kind":"financial","title":"RSVZ withholding sanction: administrative fine of the art. 15/1, § 6 amount (15% of the amount owed excluding VAT) per infringement, capped at EUR 2,232.14, indexed each 1 January (for 2026 only: EUR 10,578.23 per RSVZ guidance), and possible red status of the defaulting company","actor":{"text":"Principal or contractor that has not made the payment over required by art. 15/1, § 6 of royal decree no. 38 (the 15% withheld from the amount paid to a contractor or subcontractor with social debts), where the infringement has been established by a competent official of the RSVZ (INASTI supervises, per guidance).","evidenceIds":["e1","e5","e6"]},"action":{"text":"Is liable to an administrative fine of the amount referred to in art. 15/1, § 6 per established infringement, limited to the indexed cap (statute: 'loopt ... een administratieve geldboete ... op'; guidance: the fine 'peut être infligée'). Guidance only: the fine may in turn make the company show red in the Check withholding obligation service.","evidenceIds":["e2","e3","e5","e6"]},"timing":[{"text":"The possibility of imposing the fine must be notified at the latest within twelve months after the establishment of the infringement (art. 17ter, for the cases of art. 17bis, §§ 1ter, 1quater or 1quinquies).","evidenceIds":["e9","e10"]}],"quantities":[{"text":"Per established infringement: the amount referred to in art. 15/1, § 6 (15 pct. of the amount owed, excluding VAT), limited to EUR 2,232.14; that amount is linked to the index of art. 14, § 1 and adjusted each 1 January.","evidenceIds":["e5","e6"]},{"text":"Guidance wording: 15% of the total invoice amount, maximum EUR 10,578.23 from 1 January to 31 December 2026 only, indexed annually (INASTI page; Embuild item). The base 'total invoice amount' is the guidance's wording, not the statutory base (the amount owed excluding VAT); the EUR 10,578.23 cap is the indexed statutory EUR 2,232.14 for 2026 as published by RSVZ. From 1 January 2027 a new indexed amount applies, which is not in the archive.","evidenceIds":["e2","e4","e5","e11","e12"]},{"text":"Mitigating circumstances: the fine may be set below the art. 17bis, § 1quinquies amount, but not lower than 40 pct. of that amount.","evidenceIds":["e7"]},{"text":"Repetition within the year following notification of the decision imposing the § 1quinquies fine: a fine of double the amount referred to in art. 15/1, § 6 may be imposed; the passage states no cap for it.","evidenceIds":["e8"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","INASTI/RSVZ web page (French), administrative guidance, not law. It names the Programme Act of 22 December 2023 (arts. 65 to 78) and royal decree no. 38 of 27 July 1967 as sources; read art. 15/1 and art. 17bis of royal decree no. 38 and the implementing royal decree of 17 July 2024 before relying on any element.","Embuild Antwerpen news item of 30 October 2026: a trade federation's secondary commentary, not law and not an official administrative position.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 17bis, § 1quinquies (passage p-480d18105e50960318975559) sets the fine for not transferring the withholding at the amount referred to in art. 15/1, § 6 (15% of the amount owed, excluding VAT) per infringement, capped at EUR 2,232.14 linked to the art. 14, § 1 index; § 2 (p-072f5b1e24ca60449d04edec) allows a reduction to 40% for mitigating circumstances; § 2/1 (p-2f2ee966dc507a7bc4fe10a6) allows double the § 6 amount on repetition within a year. RSVZ guidance (rsvz-withholding p-cad576cd9653848a9dc1675c) states a cap of EUR 10,578.23 for 2026; 10,578.23/2,232.14 is about 4.739, the same ratio as the 2026 threshold to EUR 558.55, consistent with indexation of the statutory base amount. Correction 2026-12-08: the coefficient is archived (rsvz-index-royal-decree-2025-11-25, see the index cross-check line). Current force not certified. The statutory base is the withholding amount (15% of the amount owed excluding VAT), not 15% of the total invoice including VAT; the guidance wording 'totaalbedrag van de factuur' should be read with that. The fine is itself a social debt under art. 15/1, § 1, 5° (p-2568cc1f49a6be9966f4b97e), which can explain a later red status.","Cross-check 2026-12-08: rsvz-index-royal-decree-2025-11-25 (royal decree of 25 November 2025, Belgian Official Gazette 5 December 2025, in force 1 January 2026; title p-a1ccda9c0691cabdda4fbbec, art. 2 p-cb7f929800f8beb7018a62ca) art. 1, 2° (p-81cb17e8ca081ab0a73e28b2) sets the fraction of royal decree no. 38 art. 14, § 1 for the contributions due for 2026 at 676.50/142.75 (about 4.73905). royal-decree-38-1967 art. 14, § 1 (p-c52c3e95f94f083526d91b76) ties its amounts to index 142.75 and multiplies them each year by that fraction; art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) and art. 17bis, § 1quinquies (p-480d18105e50960318975559) link EUR 558.55 and EUR 2,232.14 to the art. 14, § 1 index and adjust them each 1 January. EUR 558.55 × 676.50/142.75 = EUR 2,646.9988 (EUR 2,647.00 rounded) and EUR 2,232.14 × 676.50/142.75 = EUR 10,578.2326 (EUR 10,578.23 rounded), which are the RSVZ guidance figures for 2026. The index decree names only arts. 11 and 14 of royal decree no. 38, not arts. 15/1 or 17bis, and no archived text states the rounding; that this fraction is the coefficient for these two amounts follows from the 'gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1' wording and is confirmed by the arithmetic and the guidance. The fraction covers 2026 only; each later year needs its own decree. Current force not certified.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-7c1d5dff22339172a4742dfb) gives the fine as 15% of the invoice amount, capped at EUR 10,578.23 for 2026, doubled without cap on repeated non-compliance, and a red status for a principal in the construction or cleaning sector that leaves the fine unpaid. The cap matches the RSVZ guidance and the index computation; the doubling matches royal-decree-38-1967 art. 17bis, § 2/1 (p-2f2ee966dc507a7bc4fe10a6: double the art. 15/1, § 6 amount on repetition within a year, no cap stated).","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-a1c29d4f3fec3af9eb3cc400, p-7c1d5dff22339172a4742dfb) says a principal that does not apply the RSVZ withholding can also be held liable for the (sub)contractor's debts, whereas royal-decree-38-1967 art. 15/1 (p-2568cc1f49a6be9966f4b97e to p-d1fd1bc5f33efbce48d7361d) contains no joint liability of the principal and art. 17bis, § 1quinquies (p-480d18105e50960318975559) provides only the fine. No archived text found supports DLPA's statement; it is private commentary and does not override the law text.","Cross-check 2026-12-08: liantis-rsvz-withholding (guidance, not law; p-b8c2a48ad25602f8c4d9af8a) gives the fine as 15% of the invoice amount (with a cap), doubled without cap on repeated non-compliance, and warns that a principal in construction or cleaning that leaves the fine unpaid can itself show red. oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-d18d3bac23a17600b926177c, p-30d77c2f99fc61e4d60d94c2) cites INASTI for 15% of the total invoice amount capped at EUR 10,578.23 for 2026, indexed each year; it says the base (excluding or including VAT) must be checked against the consolidated art. 15/1, that the preliminary draft before the General Management Committee (opinion 2023/17) set the fine equal to the amount that should have been withheld, and that an unpaid fine is itself a counted social debt. The archived art. 17bis, § 1quinquies (royal-decree-38-1967 p-480d18105e50960318975559) answers OECCBB's open point: the fine is the art. 15/1, § 6 amount (15% excluding VAT) per infringement, capped at indexed EUR 2,232.14, and § 2/1 (p-2f2ee966dc507a7bc4fe10a6) doubles it on repetition within a year. Neither guidance source mentions joint liability of the principal, which supports the law text against DLPA's statement.","Cross-check 2026-12-09 (RSZ notice, not law; rsz-withholding-contractors-clients-notice p-40118ea9112b643eccb7f27c): RSZ confirms that the RSVZ fine for not withholding 'kan ervoor zorgen dat men op de website www.checkinhoudingsplicht.be wordt weergegeven als zijnde onderworpen aan de inhoudingsplicht', i.e. the fine counts as a social debt of the payer itself. For the self-employed part the notice names only this fine; it describes the equal surcharge and the joint liability under the RSZ regime. It gives no amount or cap.","Cross-check 2026-12-10 (Council of State advice 74.803, not law; council-of-state-advice-74803-programme-act-2023 passages p-086577b3c47f9ec9b3087019, p-6e5d74321a09477b0ccc47c0): the preliminary draft set the fine at the amount to be withheld 'waarbij niet in een maximumgrens voor het boetebedrag wordt voorzien'; the Council found the delegate's justification unconvincing and said that, if the fine stays linked to the withholding, 'zal in elk geval een maximumplafond moeten worden bepaald'. The enacted art. 17bis, § 1quinquies caps the fine at EUR 2,232.14, indexed (programme-act-2023-12-22 passage p-094699b71f8780533071e873). That indexed cap is the EUR 10,578.23 the guidance gives for 2026 (see the index line above). The cap is consistent with that remark, but no saved text states that it was added because of it; the advice adds no rule."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"inasti-withholding-fr","passageId":"p-9abccf9af6f20288f620af35","quote":"L'INASTI est chargé de veiller au respect de cette nouvelle obligation."},{"id":"e2","sourceId":"inasti-withholding-fr","passageId":"p-9abccf9af6f20288f620af35","quote":"une amende administrative d'un montant équivalent à 15% du montant total de la facture peut être infligée au donneur d'ordre, entrepreneur ou sous-traitant n'ayant pas effectué la retenue sur facture avec un maximum de 10.578,23 euros pour 2026 (à indexer chaque année)."},{"id":"e3","sourceId":"inasti-withholding-fr","passageId":"p-9abccf9af6f20288f620af35","quote":"Cette amende peut avoir pour conséquence que votre société apparaitra en rouge"},{"id":"e4","sourceId":"embuild-antwerpen-rsvz-withholding-2026-10-30","passageId":"p-5b021e0f261028693e46417c","quote":"riskeert uw onderneming een administratieve geldboete van 15% van het totale factuurbedrag, met een maximum van 10.578,23 euro in 2026."},{"id":"e5","sourceId":"royal-decree-38-1967","passageId":"p-480d18105e50960318975559","quote":"§ 1quinquies. Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op\nper vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of\naannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft en wanneer deze inbreuk vastgesteld is\ndoor een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen. Het bedrag\nvan 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar\naangepast."},{"id":"e6","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"is verplicht bij die betaling 15\npct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden\nen te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning\nbepaalde regels."},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-072f5b1e24ca60449d04edec","quote":"kan, wanneer verzachtende omstandigheden aanwezig zijn, een\nadministratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in §\n1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag."},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-2f2ee966dc507a7bc4fe10a6","quote":"Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de\nadministratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het\nbedrag bedoeld in artikel 15/1, § 6, worden opgelegd."},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-18a048a20d4381df95883dd1","quote":"De kennisgeving van de mogelijkheid tot het opleggen van de administratieve geldboete dient te gebeuren\nuiterlijk binnen een termijn van twaalf maanden na:"},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-18a048a20d4381df95883dd1","quote":"- de vaststelling van de inbreuk, voor wat betreft de gevallen bedoeld in artikel 17bis, §§ 1ter, 1quater of\n1quinquies."},{"id":"e11","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"Met het oog op de berekening van de bijdragen verschuldigd voor het jaar 2026:"},{"id":"e12","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"vastgesteld op 676,50/142,75."},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-c287c94742d6a704410f9234","quote":"(5)<W 2023-12-22/06, art. 66, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-c9843e905de211d1e55aaaf6","quote":"(5)<W 2023-12-22/06, art. 67, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e15","sourceId":"rsvz-withholding","passageId":"p-1240245f018e3618a0ddb72c","quote":"De inhoudingsplicht in het sociaal statuut van de zelfstandigen zal van toepassing zijn vanaf 30 oktober 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e13","e14","e15"],"note":"Art. 66 of the Programme Act of 22 December 2023 inserted art. 17bis, § 1quinquies and art. 67 the twelve-month limit of art. 17ter; both in force on 1 July 2024. The amount of EUR 10,578.23 has its own period: 1 January to 31 December 2026. The legal start is 1 July 2024; RSVZ guidance (not law) says that the withholding itself, whose omission is fined, applies from 30 October 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text for the fine and its base cap of EUR 2,232.14. The indexed cap of EUR 10,578.23 ends on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-84e79a18-becc-44f6-898b-3fd67e750169

- inputSha256: `683de3a546a698b0e7fcd86eb36f37952af338f391fd4c1356daf99410e5376d`
- dependencyDigests: `{}`
- passages: pc124-rest-days-royal-decree-2025-12-19/p-8faa034acf42d86a62788408 (context), pc124-rest-days-royal-decree-2025-12-19/p-41c72e425c35f42875cc8335 (cited), pc124-rest-days-royal-decree-2025-12-19/p-4445f23544d2cb2c5bb50673 (context), pc124-rest-days-royal-decree-2025-12-19/p-c52c8a328f854f99ec96e303 (context), pc124-rest-days-royal-decree-2025-12-19/p-3d7cc53f22a05f2740c3ed79 (cited), pc124-rest-days-royal-decree-2025-12-19/p-434c3cbca9e2e4d28ee78350 (context), pc124-rest-days-royal-decree-2025-12-19/p-71864037bbc0eadad8ae945c (context), pc124-rest-days-royal-decree-2025-12-19/p-aeba983b1a1251111f33ccb1 (cited), pc124-rest-days-royal-decree-2025-12-19/p-b77c62d8c5af58b4949e4b7b (context), pc124-rest-days-royal-decree-2022-05-18/p-f12dc18943440b7ffdd44159 (context), pc124-rest-days-royal-decree-2022-05-18/p-bf374bde85103a0ca1f338b4 (cited), pc124-rest-days-royal-decree-2022-05-18/p-2c36c4fe39bf7cee89c37692 (context), pc124-rest-days-royal-decree-2022-05-18/p-7f851a1becaa2ebb324233f3 (context), pc124-rest-days-royal-decree-2022-05-18/p-d89d3a448645f87f15680173 (cited), pc124-rest-days-royal-decree-2022-05-18/p-720fc553b142a43acb602594 (context), pc124-rest-days-royal-decree-2022-05-18-gazette/p-6a799a0cff7b7e811fd45088 (cited), pc124-rest-days-royal-decree-2022-05-18-gazette/p-b28de64fe9fb24b0f15740e3 (cited), pc124-rest-days-royal-decree-2022-05-18-gazette/p-33f939b22492849e6ce8a6ea (cited), pc124-rest-days-royal-decree-2022-05-18-gazette/p-f3594ab1c4b4292c6904e68d (context), pc124-rest-days-royal-decree-2022-05-18-gazette/p-bff3ef8bc73ba278dec80c54 (cited), pc124-rest-days-royal-decree-2022-05-18-gazette/p-b00824fef66d410d8cb3561a (context), pc124-rest-days-royal-decree-2022-05-18-gazette/p-d1241ae30d7caee5f46bf4e4 (context), pc124-rest-days-royal-decree-2026-10-04/p-827331443ac378eeec1ae4e7 (context), pc124-rest-days-royal-decree-2026-10-04/p-145d096e0144318fa6bec905 (cited), pc124-rest-days-royal-decree-2026-10-04/p-d8c2dd6136c5b4474ae5be2d (cited), pc124-rest-days-royal-decree-2026-10-04/p-9bb84bbb7e549e934f60179a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-84e79a18-becc-44f6-898b-3fd67e750169","kind":"obligation","title":"PC 124 statutory rest days for the calendar year 2026 only (until 31 December 2026): under the original art. 5 of the royal decree of 18 May 2022 (in force until 9 January 2026) 2 January, 7 and 8 April, 15 May, 21 and 22 December; the royal decree of 19 December 2025, in force 10 January 2026, replaced them by Friday 2 January, Friday 15 May and Monday 21 to Thursday 24 December. 2 January 2026 was a rest day under both versions","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-rest-days-royal-decree-2025-12-19","passageId":"p-41c72e425c35f42875cc8335","quote":"19 DECEMBER 2025. - Koninklijk besluit tot wijziging van het koninklijk besluit van 18 mei 2022"},{"id":"e2","sourceId":"pc124-rest-days-royal-decree-2025-12-19","passageId":"p-41c72e425c35f42875cc8335","quote":"Publicatie: 31 december 2025"},{"id":"e3","sourceId":"pc124-rest-days-royal-decree-2025-12-19","passageId":"p-41c72e425c35f42875cc8335","quote":"Inwerkingtreding : 10 januari 2026"},{"id":"e4","sourceId":"pc124-rest-days-royal-decree-2025-12-19","passageId":"p-3d7cc53f22a05f2740c3ed79","quote":"Artikel 1. Artikel 5 van het koninklijk besluit van 18 mei 2022"},{"id":"e5","sourceId":"pc124-rest-days-royal-decree-2025-12-19","passageId":"p-3d7cc53f22a05f2740c3ed79","quote":"wordt vervangen als volgt:"},{"id":"e6","sourceId":"pc124-rest-days-royal-decree-2025-12-19","passageId":"p-3d7cc53f22a05f2740c3ed79","quote":"hebben in 2026 recht op zes rustdagen, als volgt vastgesteld:\n- vrijdag 2 januari;\n- vrijdag 15 mei;\n- maandag 21 december;\n- dinsdag 22 december;\n- woensdag 23 december;\n- donderdag 24 december."},{"id":"e7","sourceId":"pc124-rest-days-royal-decree-2025-12-19","passageId":"p-aeba983b1a1251111f33ccb1","quote":"artikel 2, zesde lid, ingevoegd bij de wet van 12 augustus 2000;"},{"id":"e8","sourceId":"pc124-rest-days-royal-decree-2025-12-19","passageId":"p-aeba983b1a1251111f33ccb1","quote":"gegeven op 28 oktober 2025;"},{"id":"e9","sourceId":"pc124-rest-days-royal-decree-2025-12-19","passageId":"p-aeba983b1a1251111f33ccb1","quote":"Gelet op advies nr. 78.431/16 van de Raad van State, gegeven op 24 november 2025"},{"id":"e10","sourceId":"pc124-rest-days-royal-decree-2022-05-18","passageId":"p-bf374bde85103a0ca1f338b4","quote":"Dit besluit is van toepassing op de werkgevers die onder het Paritair"},{"id":"e11","sourceId":"pc124-rest-days-royal-decree-2022-05-18","passageId":"p-d89d3a448645f87f15680173","quote":"(1)<KB 2025-12-19/37, art. 1, 002; Inwerkingtreding : 10-01-2026>"},{"id":"e12","sourceId":"pc124-rest-days-royal-decree-2022-05-18-gazette","passageId":"p-6a799a0cff7b7e811fd45088","quote":"Inhoudstafel van 13 juni 2022"},{"id":"e13","sourceId":"pc124-rest-days-royal-decree-2022-05-18-gazette","passageId":"p-b28de64fe9fb24b0f15740e3","quote":"18 MEI 2022. - Koninklijk besluit tot vaststelling van de rustdagen als vermindering van de arbeidsduur"},{"id":"e14","sourceId":"pc124-rest-days-royal-decree-2022-05-18-gazette","passageId":"p-bff3ef8bc73ba278dec80c54","quote":"Art. 5. De werklieden, bedoeld in artikel 1, hebben in 2026 recht op zes rustdagen, als volgt vastgesteld :\n- 2 januari;\n- 7 april;\n- 8 april;\n- 15 mei;\n- 21 december;\n- 22 december."},{"id":"e15","sourceId":"pc124-rest-days-royal-decree-2022-05-18-gazette","passageId":"p-33f939b22492849e6ce8a6ea","quote":"Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het Paritair"},{"id":"e16","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-145d096e0144318fa6bec905","quote":"Art. 2. De werklieden, bedoeld in artikel 1, hebben in 2027 recht op zes rustdagen, als volgt vastgesteld:"},{"id":"e17","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-d8c2dd6136c5b4474ae5be2d","quote":"Art. 3. De werklieden, bedoeld in artikel 1, hebben in 2028 recht op zes rustdagen, als volgt vastgesteld:"}],"actor":{"text":"Employers within Joint Committee 124 and the manual workers they employ (art. 1 of the royal decree of 18 May 2022).","evidenceIds":["e10","e15"]},"action":{"text":"Grant six statutory rest days in 2026 on the dates fixed by art. 5 of the royal decree of 18 May 2022: as originally published until 9 January 2026, and as replaced by the royal decree of 19 December 2025 from 10 January 2026.","evidenceIds":["e1","e4","e5","e6","e14"]},"conditions":[{"text":"Fixed under art. 2, sixth paragraph, of royal decree no. 213, after the advice of Joint Committee 124 of 28 October 2025 and advice 78.431/16 of the Council of State of 24 November 2025.","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"Original art. 5 of the royal decree of 18 May 2022 (Official Gazette 13 June 2022, numac 2022202768): 2026 rest days 2 January, 7 April, 8 April, 15 May, 21 December and 22 December 2026. This text was in force on 2 January 2026, so 2 January 2026 was a statutory rest day under the decree in force that day.","evidenceIds":["e12","e13","e14"]},{"text":"New art. 5, in force from 10 January 2026: 2026 rest days Friday 2 January, Friday 15 May, Monday 21, Tuesday 22, Wednesday 23 and Thursday 24 December 2026.","evidenceIds":["e6","e3"]},{"text":"Amending decree published 31 December 2025 and in force 10 January 2026; the Justel consolidation of the 2022 decree records the same entry-into-force date for new art. 5. The first 2026 rest day (2 January) precedes that date.","evidenceIds":["e2","e3","e11"]},{"text":"Effect of the replacement from 10 January 2026: 2 January, 15 May, 21 and 22 December are kept; 7 and 8 April are dropped and 23 and 24 December added. Every changed date falls after 10 January 2026, so the replacing decree needed no retroactivity and 2 January 2026 is a rest day under both texts.","evidenceIds":["e14","e6","e3"]}],"quantities":[{"text":"Six rest days in 2026.","evidenceIds":["e6"]}],"limitations":["Research package rq-4dd882f831ac2087ef1c2ec2eb28a5df (assigned passages p-41c72e425c35f42875cc8335, p-3d7cc53f22a05f2740c3ed79, p-aeba983b1a1251111f33ccb1, all cited). The consolidated art. 1 and art. 5 of the royal decree of 18 May 2022 (p-bf374bde85103a0ca1f338b4, p-d89d3a448645f87f15680173) are context.","Royal decree (legislation) taken under art. 2, sixth paragraph, of royal decree no. 213; no general-binding step is needed. Archived from Justel (consolidated HTML).","Settled 9 December 2026 from the original publication (pc124-rest-days-royal-decree-2022-05-18-gazette, Gazette 13 June 2022): the amending decree has only arts. 1-2 and no entry-into-force or retroactivity clause, so it entered into force on 10 January 2026 by default (Justel's date), after 2 January 2026; on 2 January 2026 the original art. 5 applied, and it lists 2 januari among the 2026 rest days. The original decree has no entry-into-force clause either; it was published in 2022, long before 2026. Art. 8 of the generally binding PC 124 agreement of 10 February 2022 (pc124-cao-2022-02-10-rest-days, see lk-b7fcb44c) suspends notice periods during the rest days granted under that agreement and royal decree no. 213 'In de periode van 22 december 2025 tot en met 2 januari 2026', while that agreement's own 2025 days end on 31 December 2025 (art. 2); this agrees with the original art. 5. No Flie behaviour depends on it (documentation only).","Statutory basis: royal decree no. 213 of 26 September 1983 (archived as royal-decree-213-1983), art. 2: for every year after 2000 the workers have six rest days and the King fixes their dates after the joint committee's advice; these rest days are assimilated with working days for social security. Arts. 3-4 of the same decree (a ban with two exceptions, compensatory rest within six weeks) refer literally only to the 1987-1992 dates. Whether they cover these days is an open question (see lk-c9bcbdb4); Social Penal Code art. 156 assumes a ban. The decree also suspends the contract on these days with a flat daily wage equal to the unemployment benefit plus Constructiv's supplement, paid by Constructiv (art. 5). Those articles are batch P1-045's material and were read here only as context.","These statutory rest days are separate from, and in addition to, the six collective rest days of the PC 124 working-time-reduction CAOs: CAO of 10 February 2022 (172954/CO/124) for 2023-2026, made generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), see proposition lk-ef4f5403-e1af-454e-9e3e-3148464036c2; its 2026 dates were replaced by regimes A and B (CAO of 28 October 2025, made binding by royal decree of 5 March 2026, archived as pc124-rest-days-cao-binding-2026-03-05, Official Gazette 17 March 2026), see proposition lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6. A PC 124 calendar therefore needs both sets (twelve rest days a year). In 2026 none of the statutory days coincides with the regime A or B days (7-8 or 29-30 April and 28-31 December); 21-24 December are statutory and 28-31 December are collective.","For Flie: the 2026 sector calendar of non-working days for all PC 124 manual workers combines these six statutory days with the six regime A or B days applying to the worker's establishment unit.","Observation, not stated in either decree: the dropped original dates 7 and 8 April 2026 coincide with the regime A collective rest days of 7 and 8 April 2026 (lk-f6b5eca5); the replacement removes that overlap. The archived Gazette page of the original decree is the first publication only; it shows the 2023-2025 dates of arts. 2-4 as originally fixed, which later decrees may have changed (not checked here).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e14"],"note":"Art. 5 fixes the rest days for the calendar year 2026, both in its original and in its replaced wording. The original wording applied until 9 January 2026, the current wording from 10 January 2026; see the intervals. The original decree itself is in force since 23 June 2022 according to Justel."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e6","e16","e17"],"note":"Exclusive. The article fixes days for the calendar year 2026 only; the last one is 24 December 2026. The rest days for 2027 and 2028 are fixed by the royal decree of 4 October 2026, see lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57."},"intervals":[{"from":"2026-01-01","until":"2026-01-10","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"HISTORICAL_VERSION","evidenceIds":["e14","e3"]},{"from":"2026-01-10","until":"2027-01-01","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"AMENDMENT","evidenceIds":["e3","e6"]}],"verifiedOn":"2026-12-24"}}
```

## lk-53ac5bda-c125-4904-aa32-7f38eac2e830

- inputSha256: `e0c652f49676c211402c3c6868ea91e145e240fcc20bf23ac4cc0a83310e15ff`
- dependencyDigests: `{"lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c": "f923557d903284114dd1cf673d3ba645974d07a2b35037961803590021ccb2c3"}`
- passages: flemish-permit-decree-2014/p-68dc43fc54eb7879ec94127b (context), flemish-permit-decree-2014/p-6f46bbba925346795895dd90 (cited), flemish-permit-decree-2014/p-2cf5ce0b2338df0fb7bf02f0 (context), flemish-permit-decree-2014/p-b2c06420749bd1db6615ee92 (context), flemish-permit-decree-2014/p-ee5bdd5c2b1652da4e1b9e70 (cited), flemish-permit-decree-2014/p-2b4c22afa9172f5baf77c1bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-53ac5bda-c125-4904-aa32-7f38eac2e830","kind":"deadline","title":"Environmental Permit Decree art. 99, § 1, second and third subparagraphs (version from 20 August 2026): at the holder's request the two-year start period can be extended by two years if the holder shows that non-execution results from an external cause not attributable to him; the request must be sent by secured mail at least three months before the original two-year period ends, on pain of lapse; the authority refuses only for lack of such a cause or conflict with since-changed planning or subdivision rules, and a missing decision by the end of the original period counts as approval; an approved extension also extends the periods of the first subparagraph, points 3° to 6° (the five-year periods), by two years, but the text does not list the three-year interruption period of point 2°","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"De termijn, vermeld in het eerste lid, 1°, kan evenwel, op verzoek van de vergunninghouder, voor een periode van twee jaar verlengd worden als hij aantoont dat de niet-verwezenlijking het gevolg is van een vreemde oorzaak die hem niet kan worden toegerekend."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"De vergunninghouder dient de aanvraag van de verlenging, op straffe van verval, met een beveiligde zending en minstens drie maanden vóór het verstrijken van de oorspronkelijke vervaltermijn van twee jaar in bij de overheid die de vergunning heeft verleend."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"Die overheid weigert de aanvraag van de verlenging alleen als:\n1° er geen sprake is van een vreemde oorzaak die niet aan de vergunninghouder kan worden toegerekend;\n2° de aangevraagde en vergunde handelingen strijdig zijn met inmiddels gewijzigde stedenbouwkundige voorschriften of verkavelingsvoorschriften."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"De overheid bezorgt haar beslissing uiterlijk de dag van het verstrijken van de oorspronkelijke vervaltermijn van twee jaar. Bij ontstentenis van een beslissing wordt de verlenging geacht te zijn goedgekeurd. Als de verlenging wordt goedgekeurd, worden de termijnen, vermeld in het eerste lid, 3°, 4°, 5° en 6°, ook met twee jaar verlengd."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"2° als het uitvoeren van de vergunde stedenbouwkundige handelingen meer dan drie opeenvolgende jaren wordt onderbroken;"},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-ee5bdd5c2b1652da4e1b9e70","versionId":"1548812","versionStart":"2026-08-20","quote":"Artikel 99, § 1, 6°, en artikel 102, § 1, eerste lid, 3°, en § 2, eerste lid, 4°, zijn van toepassing op vergunningsaanvragen die ingediend zijn vanaf 1 januari 2024."}],"actor":{"text":"Holder of the environmental permit (vergunninghouder), who files the request with the authority that granted the permit.","evidenceIds":["e1","e2"]},"action":{"text":"May request a two-year extension of the period for starting the permitted urban-development works.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The holder shows that the works were not carried out because of an external cause (vreemde oorzaak) not attributable to him.","evidenceIds":["e1"]}],"exceptions":[{"text":"The authority refuses only if there is no such external cause or if the requested and permitted acts conflict with planning or subdivision rules that have since changed.","evidenceIds":["e3"]}],"timing":[{"text":"The request is filed by secured mail (beveiligde zending) at least three months before the original two-year period ends, on pain of lapse.","evidenceIds":["e2"]},{"text":"The authority sends its decision at the latest on the day the original two-year period ends; without a decision the extension is deemed approved.","evidenceIds":["e4"]}],"quantities":[{"text":"Extension of two years; an approved extension also extends the periods of § 1, first subparagraph, 3° to 6° (wind-tight, operation, retail, charges) by two years; point 2° (interruption for more than three consecutive years) is not among the listed periods.","evidenceIds":["e1","e4","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 99 is shown in its version from 20 August 2026 (Codex version 1548810, no end date given). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","Subparagraphs are counted in the layout of the archived Codex text: the second subparagraph holds the extension, the request and the two refusal grounds, the third the decision, the deemed approval and the extension of points 3° to 6°. The per-phase counting rule in the last subparagraph of § 1 is in lk-1dfe4d18-8eed-411b-9edc-86d4393d72e7; the original compound record lk-b9f100f9-527d-4020-9add-1587b770eb6b called these the second to fifth subparagraphs.","The lapse grounds themselves are in lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c (art. 99, § 1, first subparagraph); the suspension grounds of art. 101 are in lk-1540ffdd-bf51-4d78-8f1a-af465ebbf1c7. What counts as an external cause was not researched.","No extension follows from delay alone: the holder must request it in time and show an external cause not attributable to him. Whether the suspension grounds of art. 101 affect the calculation was not researched.","For Flie: an office reminder could be derived from the final permit date (two years minus three months), shown as the company's own planning aid; Flie must not file the request or claim that an extension was granted or deemed granted.","LR5 improvement 2026-12-23: split from lk-b9f100f9-527d-4020-9add-1587b770eb6b after an Opus final review (claude-w25-rev-b) found that it joined the extension procedure with the separate per-phase counting rule; this successor keeps the extension, its request, refusal grounds, deemed approval and consequence for points 3° to 6°.","Research proposition checked against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b9f100f9-527d-4020-9add-1587b770eb6b","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor: art. 99, § 1, second and third subparagraphs (extension of the two-year start period)."},{"type":"DEPENDS_ON","target":"lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c","evidenceIds":["e1","e4"],"note":"The extension applies to the period of the first subparagraph, 1°, and extends the periods of 3° to 6°, which are stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 99. An earlier version may have applied before this date. Point 6° (charges not carried out within five years) applies only to permit applications filed from 1 January 2024 (art. 393/1); for older applications there is no period of point 6° to extend. Not archived and therefore unverified (Codex Vlaanderen website, read on 24 December 2026): art. 128 of the decree of 26 June 2026 added points 5° and 6° to the periods that an approved extension also extends. Art. 140 of that decree applies this to extension requests filed from 1 August 2026, so also to requests filed from 1 to 19 August 2026. For earlier requests an approved extension extends only the periods of points 3° and 4°."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-052e3860-bb4c-4e09-8704-623372a565d2

- inputSha256: `a15900b1aa7c7589ec306ede3bb551dd0319a14a78ed0b507cbaffe65366d520`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-38bab989024fd1bf158785ea (context), flemish-vlarema-2012/p-0ef908ddeedf1dfae5ab60ee (cited), flemish-vlarema-2012/p-f2c604880d50caedc44bab7d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-052e3860-bb4c-4e09-8704-623372a565d2","kind":"obligation","title":"VLAREMA art. 2.4.2.6, third paragraph (version from 29 March 2025): the holder of a raw material declaration lays down the conditions of use of the raw material stated in the declaration in a written agreement signed by the holder and by every user; a change of conditions is communicated to every user and leads to an amended written agreement signed by the holder and by every user that wants to keep using the raw material","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-0ef908ddeedf1dfae5ab60ee","versionId":"1499141","versionStart":"2025-03-29","quote":"De houder van de grondstofverklaring neemt de voorwaarden voor het gebruik van de grondstof, vermeld in de grondstofverklaring, op in een schriftelijke overeenkomst die wordt ondertekend door de houder van de grondstofverklaring en door elke gebruiker van de grondstof. Een wijziging van de voorwaarden moet meegedeeld worden aan elke gebruiker, en resulteert in een aanpassing van de schriftelijke overeenkomst die ondertekend wordt door de houder van de grondstofverklaring en door elke gebruiker van de grondstof die verder gebruik wil maken van de grondstof."}],"actor":{"text":"The holder of the raw material declaration, with each user of the raw material (for example a contractor using a declared secondary material).","evidenceIds":["e1"]},"action":{"text":"Records the conditions of use stated in the raw material declaration in a written agreement signed by the declaration holder and by each user of the raw material.","evidenceIds":["e1"]},"conditions":[{"text":"When the conditions change, the change is communicated to every user and the written agreement is amended and signed by the declaration holder and by every user that wants to keep using the raw material.","evidenceIds":["e1"]}],"limitations":["Split from lk-59ea2b7f-79ab-493d-b767-30e6d2771e6b (LR5 improvement 2026-12-16); sibling successor lk-57e7a309-2e42-4a49-a5c7-c999839c8d09 (proof of the declaration on request during transport and storage).","Archived Codex Vlaanderen consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 2.4.2.6 is shown in Codex version 1499141 'vanaf 2025-03-29' with no end date; the LR5 initial reviews of 16 December 2026 found no later or future version and found that the amending decree of 5 June 2026 does not touch this article. Official Gazette text not checked.","The fourth paragraph says raw material declarations are available in OVAM's online counter and register (art. 2.4.3.2) (not quoted here); that is information, not a condition of this duty. The article sets no deadline for signing or amending the agreement.","For Flie: a site could store the signed user agreement and declaration number of a secondary material as documents; Flie does not check the OVAM register.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-59ea2b7f-79ab-493d-b767-30e6d2771e6b","evidenceIds":["e1"],"note":"Successor for art. 2.4.2.6 al. 3 (written user agreement) of the compound original, from the same archived passage."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-03-29","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 2.4.2.6, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0a12c7f7-44c2-42e4-8313-388173041193

- inputSha256: `785b14037b2e1f4623c2b0a3c075fd51055c49d99f6c35908500e04224f46111`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-art-1-1-2-2026-12-12/p-58d80095f69d3ade95b76b0f (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-318b775b2aa503d04fa0bc85 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0a12c7f7-44c2-42e4-8313-388173041193","kind":"definition","title":"VLAREM II art. 1.1.2, general definitions (version from 12 December 2026, Codex version 1533300; wording unchanged since 3 November 2026): a 'code of good practice' is the written, publicly accessible rules on building, transporting, placing, operating, maintaining and dismantling an installation or part of it, including product standards and generally accepted rules of good workmanship; in any case these include, in this order of precedence where they conflict, Belgian laws, decrees and orders, Belgian standards, CEN standards, VITO standards, ISO standards, rules of recognised inspection bodies or recognised environmental experts, and rules of manufacturers or distributors","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e5","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-58d80095f69d3ade95b76b0f","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"code van goede praktijk\": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap."},{"id":"e6","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-58d80095f69d3ade95b76b0f","versionId":"1533300","versionStart":"2026-12-12","quote":"Worden in elk geval beschouwd als code van goede praktijk:\na. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,\nb. de Belgische normen,\nc. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),\nd. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),\ne. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),\nf. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,\ng. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;\nin geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-58d80095f69d3ade95b76b0f","versionId":"1533300","versionStart":"2026-12-12","quote":"Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen."}],"actor":{"text":"Operators and installers who must build, place, maintain or inspect a classified installation (for example a tank or bund) according to a 'code of good practice' under VLAREM II.","evidenceIds":["e5","e7"]},"action":{"text":"Identify the applicable code of good practice as the written, publicly accessible rules on building, transport, placing, operating, maintaining and dismantling the installation, including product standards and accepted rules of good workmanship, and apply the listed sources in the stated order of precedence when they conflict.","evidenceIds":["e5","e6"]},"conditions":[{"text":"The listed sources always count as a code of good practice: (a) applicable Belgian laws, decrees and orders, (b) Belgian standards, (c) CEN standards, (d) VITO standards, (e) ISO standards, (f) rules of recognised inspection bodies or recognised environmental experts, (g) rules of manufacturers or distributors.","evidenceIds":["e6"]}],"exceptions":[{"text":"The definitions apply throughout the order unless a provision states otherwise.","evidenceIds":["e7"]}],"timing":[{"text":"The definition is cited from the version of art. 1.1.2 in force from 12 December 2026 (Codex version 1533300, no end date in the archived copy).","evidenceIds":["e5","e6","e7"]}],"limitations":["Read in the archived Codex Vlaanderen article version of art. 1.1.2 from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12, version 1533300, no end date), whose definition of 'code van goede praktijk', list a. to g. with the order of precedence and the sentence on application to other parts of the text were compared word for word with the version from 3 November to 10 December 2026 (flemish-vlarem-ii-1995, SHA-256 1acee144…) and with the one-day version of 11 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-11, version 1553446): the wording is identical. The table of contents of the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 1.1.2 as '12/12/2026 - ...'. The amending decrees of 1 October 2026 (air quality) and 12 September 2025 (waste gas, chemical sector) change other definitions only. Later amendments and the Belgian Official Gazette text were not verified.","The list is not exhaustive ('in elk geval'); which code applies to a given tank, pipe or installation is set in the sectoral articles and the permit. Flie should not pick a standard on the company's behalf.","LR5 improvement 2026-12-23: two blind Opus reviews (claude-w25-rev-a and -b) found the record bound to the version of art. 1.1.2 that ended on 10 December 2026 (flemish-vlarem-ii-1995, passage p-48da6d7684e6d9148a1ac489) with a stale limitation. The definition is now cited only from the version from 12 December 2026 (e5 to e7; e6 also quotes points f. and g. and the precedence clause in full); the quotations of the earlier version, whose wording is identical, were replaced, and title, timing and the first limitation are updated.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-19a211c0-07b7-41f8-8364-9f1c29a6fb9a

- inputSha256: `6228212701f06b4ce1adb3b44e3c199b74afdffbfc987b1d131ab8c1ddfeadcb`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-4ea884d78be7df3cd13ba0d0 (context), flemish-vlarema-2012/p-27d22b7550958b4c596182f6 (cited), flemish-vlarema-2012/p-45f454f7db862ffb70a52b6b (context), flemish-vlarema-2012/p-452e00c74f4a40ba2b78068e (context), flemish-vlarema-2012/p-7f66c9b54f33c8add2a385aa (cited), flemish-vlarema-2012/p-bf9cab783203a8a1c3a3760d (cited), flemish-vlarema-2012/p-b01d554b6ecb156072f15239 (context), flemish-vlarema-2012/p-f1db50ba7883f675d626fc35 (cited), flemish-vlarema-2012/p-36282197b9cda7561fcdf662 (context), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (context), flemish-vlarema-2012/p-aa31101884c11e8409b33408 (cited), flemish-vlarema-2012/p-36a3d93033e508f43fe5eac7 (context), flemish-vlarema-2012/p-a535ec9ef7e867cac7f7e7b5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19a211c0-07b7-41f8-8364-9f1c29a6fb9a","kind":"prohibition","title":"VLAREMA art. 5.3.3.5 § 3, first paragraph (version from 8 April 2024): raw materials (grondstoffen: by-products or end-of-waste materials) used as building materials are not eligible for raising ground or backfilling excavations (bouwputten), unless the raw material declaration provides otherwise","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-27d22b7550958b4c596182f6","versionId":"1499395","versionStart":"2024-04-08","quote":"§3. Bouwstoffen komen niet in aanmerking voor het ophogen van terreinen en het aanvullen van bouwputten, tenzij het anders bepaald is in de grondstofverklaring."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-7f66c9b54f33c8add2a385aa","versionId":"1191447","versionStart":"2012-06-01","quote":"Deze afdeling bevat de voorwaarden die moeten zijn vervuld bij het gebruik van grondstoffen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-f1db50ba7883f675d626fc35","versionId":"1249632","versionStart":"2014-09-22","quote":"De voorwaarden voor gebruik, vermeld in afdeling 2 van bijlage 2.2, gelden voor het gebruik van grondstoffen als bouwstoffen."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-aa31101884c11e8409b33408","versionId":"1546414","versionStart":"2026-07-23","quote":"35° grondstoffen : bijproducten of materialen die het einde van de afvalfase hebben bereikt, overeenkomstig artikel 36, 37 of 39 van het Materialendecreet;"},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-bf9cab783203a8a1c3a3760d","versionId":"1191448","versionStart":"2012-06-01","quote":"Als de gebruiksvoorwaarden, vermeld in deze afdeling, niet worden gerespecteerd of als de grondstoffen niet worden gebruikt voor de in de grondstofverklaring opgenomen toepassing, worden de betreffende materialen beschouwd als afvalstoffen."}],"actor":{"text":"Whoever uses raw materials (by-products or end-of-waste materials, such as certified recycled aggregates) as building materials, in practice the contractor raising ground or backfilling excavations.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Does not use raw materials used as building materials to raise ground or to backfill excavations.","evidenceIds":["e1"]},"conditions":[{"text":"The building material is a raw material (grondstof: a by-product or a material that has reached end-of-waste status under arts. 36, 37 or 39 of the Materials Decree, art. 1.2.1 § 2, 35°) used as a building material: art. 5.3.3.5 sits in section 5.3 on materials that are not waste, whose art. 5.3.1.1 states that the section contains the conditions for the use of raw materials, and in subsection 5.3.3 on the use of raw materials as building materials (art. 5.3.3.1). Primary (virgin) building materials that are not raw materials in this sense are outside this article.","evidenceIds":["e2","e3","e4"]},{"text":"This rule is a use condition of section 5.3: under art. 5.3.1.2, if the use conditions of the section are not respected, or the raw materials are not used for the application stated in the raw material declaration, the materials concerned are regarded as waste (the waste rules that then apply are not covered by this record).","evidenceIds":["e5"]}],"exceptions":[{"text":"The raw material declaration provides otherwise.","evidenceIds":["e1"]}],"limitations":["Split from lk-736012fd-ae5c-44d4-9dba-e18267830f79 (LR5 improvement 2026-12-16), where this ban was recorded only as an exception; sibling successors lk-de315ef9-8f4d-42a7-9df0-ddb57e4644bb, lk-a31a7353-7b8d-46e0-b9fc-a2c73f1a2c26, lk-e99da31f-e1ae-4043-886c-f0a4aed1c71b.","Archived Codex Vlaanderen consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 5.3.3.5 is shown in Codex version 1499395 'vanaf 2024-04-08' with no end date; the LR5 initial reviews of 16 December 2026 found no later or future version and found that the amending decree of 5 June 2026 does not touch this article. Official Gazette text not checked.","Raising ground and backfilling with soil materials is governed by the soil-use rules of VLAREBO, not read here.","LR5 improvement 2026-12-16: both blind Opus final reviews of the package (run-lr5-opus-w20-g7-fa f1 and g7-fb f1, SCOPE) found that title, actor and conditions stated the rule for any building material although art. 5.3.3.5 governs only raw materials (grondstoffen) used as building materials; verified in the archived arts. 5.3.1.1 (version 1191447 from 1 June 2012), 5.3.3.1 (version 1249632 from 22 September 2014) and 1.2.1 § 2, 35° (version 1546414 from 23 July 2026). Title, actor and action are narrowed, a quoted scope condition is added and art. 5.3.1.2 (non-compliant use makes the material waste, version 1191448 from 1 June 2012) is added as a condition stating the consequence.","LR5 improvement 2026-12-16 (g7-fa f2, MINOR): unlike § 2, § 3, first paragraph, names only the raw material declaration as the document that can provide otherwise; whether a delivery note for recycled aggregates under the unit regulation can derogate from this ban is not stated in § 3 and is not concluded here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-736012fd-ae5c-44d4-9dba-e18267830f79","evidenceIds":["e1"],"note":"Successor for art. 5.3.3.5 § 3 al. 1 of the compound original, from the same archived passage."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.2.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2b55a28b-46af-4faf-8613-1a159f6c636c

- inputSha256: `2915690424741a0317955c592c21c4298121020caa3ddbd7c94e7ed314149c97`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2b55a28b-46af-4faf-8613-1a159f6c636c","kind":"threshold","title":"VLAREM II annex 1, classification list, rubric 6.5 (version from 3 November 2026): a fuel dispensing installation for motor vehicles (filling vehicle fuel tanks with liquid hydrocarbons that feed the vehicle's engines) with at most 2 dispensing hoses is class 3; any other such installation is class 2 (coordinator B, VLAREBO B)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):"},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3\n6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B"}],"actor":{"text":"The operator of a fuel dispensing installation for motor vehicles, for example a contractor's yard pump for its vehicles and machines.","evidenceIds":["e1"]},"action":{"text":"The installation is classified under rubric 6.5 by its number of dispensing hoses.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Rubric 6.5 covers installations for filling the fuel tanks of motor vehicles with liquid hydrocarbons intended to feed the engine(s) installed on them.","evidenceIds":["e1"]},{"text":"At most 2 dispensing hoses: class 3. Other installations: class 2, with coordinator B and VLAREBO B.","evidenceIds":["e2"]}],"quantities":[{"text":"2 dispensing hoses.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-6305034e-fb96-4463-b7ee-8eb6f5ce0925 after the blind Opus initial reviews of package lp-532444defb52af1c39d4d0dc (sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b); this successor holds only rubric 6.5; rubric 6.4 is held in lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56. The tank feeding the pump is classified separately (rubric 6.4 or 17.3).","The rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 (Codex article version 1553163, from 3 November 2026, no end date), whose rows keep their columns (rubric | sub-item | ... | description | ... | class | remarks | coordinator | MBS | VLAREBO). The Codex copy of 13 December 2026 lists 'Rubriek 4 tot 7.14' in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505; rows in passage p-5af70dea7308ae50b0283117). The authentic Belgian Official Gazette text was not checked.","Whether a pump used only for non-road mobile machinery is a fuel dispensing installation for 'motorvoertuigen' was not researched. The sectoral conditions of section 5.6.2 were not re-read.","Under VLAREBO art. 21 (version from 12 February 2024; lk-5ad870ce-8a2c-4fe2-ae17-16438461e650) the VLAREBO column of the classification list designates risk installations only for installations whose operation began after 31 May 2015; earlier installations follow VLAREBO annex I, and art. 21 excludes among others temporary and mobile or movable installations. This record makes no claim on soil-investigation duties.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and the DABM, not from this row; the class is not by itself proof of permit status.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6305034e-fb96-4463-b7ee-8eb6f5ce0925","evidenceIds":["e1","e2"],"note":"Atomic successor for the rubric 6.5 rows."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. Rubriek 4 tot 7.14, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-470a2ac8-80f7-47d5-8d50-a412f135d245

- inputSha256: `6596c2083624bd0720f9f6cfb556cc0fa66b2ff572d269212390d07a204a7e7d`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-924f69bc071cf068795c0e01 (context), flemish-vlarema-2012/p-0228b9e3e01162c7381e1ca2 (cited), flemish-vlarema-2012/p-cebc472d79ad4a24750f688d (context), flemish-vlarema-2012/p-3dfc4130cb203197cba5e1a6 (context), flemish-vlarema-2012/p-bde5aea1c8e6ae8b253fd14c (cited), flemish-vlarema-2012/p-829637951309e1486bd5123c (context), flemish-vlarema-2012/p-91028574efa37b6962f182df (context), flemish-vlarema-2012/p-abd0b71b906a8873a9ef23cb (cited), flemish-vlarema-2012/p-52d71bc504eb02c4b56490d4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-470a2ac8-80f7-47d5-8d50-a412f135d245","kind":"obligation","title":"VLAREMA art. 6.1.1.1, 1° to 6° and 8° (version from 8 April 2024): for every transport of waste, including loading and unloading, waste is properly packed; carriers and producers carrying their own waste keep separately offered waste kinds apart and hazardous from non-hazardous waste; diluting waste as meant in art. 4.4.2 is prohibited (mixing it with other materials so that the lower concentration opens a disposal, recovery or raw-material route not otherwise allowed); vehicles and containers are technically suitable, inspected, in good working order and cleaned; in a calamity effective measures are taken at once and waste never goes to groundwater, sewer or surface water and is collected and processed according to its nature; the carrier registers the start of transport and the delivery in the digital identification form","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-0228b9e3e01162c7381e1ca2","versionId":"1499485","versionStart":"2024-04-08","quote":"De volgende algemene vervoersvoorwaarden zijn van toepassing op elk vervoer van afvalstoffen, inclusief op het laden en lossen van die afvalstoffen :"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-0228b9e3e01162c7381e1ca2","versionId":"1499485","versionStart":"2024-04-08","quote":"1° de afvalstoffen moeten degelijk zijn verpakt;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-0228b9e3e01162c7381e1ca2","versionId":"1499485","versionStart":"2024-04-08","quote":"2° de vervoerders en de afvalstoffenproducenten die met eigen transportmiddelen de eigen afvalstoffen vervoeren, moeten de verschillende soorten afvalstoffen die gescheiden worden aangeboden, van elkaar gescheiden houden en moeten de gevaarlijke afvalstoffen gescheiden houden van de niet-gevaarlijke afvalstoffen;"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-0228b9e3e01162c7381e1ca2","versionId":"1499485","versionStart":"2024-04-08","quote":"3° het is verboden afvalstoffen te verdunnen als vermeld in artikel 4.4.2;"},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-0228b9e3e01162c7381e1ca2","versionId":"1499485","versionStart":"2024-04-08","quote":"4° de vervoersmiddelen en de recipiënten moeten technisch geschikt zijn voor de afvalstoffen die worden vervoerd, en moeten over de nodige keuringsattesten en certificaten beschikken. Ze moeten in goede staat van werking worden gehouden;"},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-0228b9e3e01162c7381e1ca2","versionId":"1499485","versionStart":"2024-04-08","quote":"5° de vervoersmiddelen en de recipiënten moeten in- en uitwendig worden gereinigd om vermenging van verschillende soorten afvalstoffen te vermijden;"},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-0228b9e3e01162c7381e1ca2","versionId":"1499485","versionStart":"2024-04-08","quote":"6° bij calamiteiten moeten onmiddellijk efficiënte maatregelen worden genomen om hinder en schade voor mens en milieu zo veel mogelijk te beperken. Daarvoor zijn de nodige kennis, richtlijnen en middelen beschikbaar. De afvalstoffen mogen in geen geval rechtstreeks naar het grondwater, de openbare riolering of het oppervlaktewater worden afgevoerd. Ze moeten worden verzameld en verwerkt overeenkomstig de aard van de afvalstoffen;"},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-0228b9e3e01162c7381e1ca2","versionId":"1499485","versionStart":"2024-04-08","quote":"8° de vervoerder moet de start van het vervoer en de afgifte van de afvalstoffen registreren in het digitale identificatieformulier."},{"id":"e9","sourceId":"flemish-vlarema-2012","passageId":"p-0228b9e3e01162c7381e1ca2","versionId":"1499485","versionStart":"2024-04-08","quote":"Punt 4°, 5° en 6° zijn niet van toepassing op de actoren, vermeld in artikel 6.1.1.2, § 1, 2° tot en met 8°."},{"id":"e10","sourceId":"flemish-vlarema-2012","passageId":"p-bde5aea1c8e6ae8b253fd14c","versionId":"1546449","versionStart":"2026-07-23","quote":"3° de zelfstandige of kleine ondernemer, die geen afvalstoffenverwerker is, met minder dan tien werknemers, die de afvalstoffen waarvan hij de producent is, naar inzamelpunten van afvalstoffen brengt;\n4° de afvalstoffenproducent van afvalstoffen die zijn ontstaan uit verleende onderhoudsdiensten bij derden, die de afvalstoffen naar zijn bedrijfsterrein of naar een verwerkingsinrichting brengt;"},{"id":"e11","sourceId":"flemish-vlarema-2012","passageId":"p-abd0b71b906a8873a9ef23cb","versionId":"1191363","versionStart":"2012-06-01","quote":"Het is verboden om een afvalstof of beoogde grondstof te mengen met een of meer andere materialen om door de lagere concentratie van een of meer in de afvalstof aanwezige stoffen :\n1° voor de aldus verdunde afvalstof een verwijderingsmethode in aanmerking te laten komen die voor de niet-verdunde afvalstof niet is toegelaten;\n2° een afvalstof die moet worden verwijderd, alsnog nuttig te kunnen toepassen;\n3° een afvalstof of beoogde grondstof die niet in aanmerking komt om te worden aangewend als of om te worden omgevormd tot een grondstof, alsnog te kunnen aanwenden als of om te vormen tot een grondstof."}],"actor":{"text":"Whoever transports waste, loads or unloads it (the conditions apply to every transport of waste, including loading and unloading). Point 2° names carriers and waste producers carrying their own waste with their own means of transport (such as a contractor taking site waste to a processor); point 8° names the carrier; points 1° and 3° to 6° name no addressee.","evidenceIds":["e1","e3","e8"]},"action":{"text":"Applies the general transport conditions to every transport of waste, including loading and unloading.","evidenceIds":["e1"]},"conditions":[{"text":"Waste is properly packed.","evidenceIds":["e2"]},{"text":"Different kinds of separately offered waste are kept apart, and hazardous waste is kept apart from non-hazardous waste.","evidenceIds":["e3"]},{"text":"Diluting waste as meant in art. 4.4.2 is prohibited: mixing a waste or intended raw material with one or more other materials in order, through the lower concentration of substances present in the waste, (1°) to make a disposal method available for the diluted waste that is not allowed for the undiluted waste, (2°) to still usefully apply a waste that must be disposed of, or (3°) to still use as, or turn into, a raw material a waste or intended raw material that does not qualify.","evidenceIds":["e4","e11"]},{"text":"Vehicles and containers are technically suitable for the waste, hold the necessary inspection certificates, are kept in good working order and are cleaned inside and outside to avoid mixing.","evidenceIds":["e5","e6"]},{"text":"In a calamity, effective measures are taken immediately with the necessary knowledge, instructions and means; waste may never be discharged directly to groundwater, the public sewer or surface water; the waste is collected and processed according to its nature.","evidenceIds":["e7"]},{"text":"The carrier registers the start of transport and the delivery of the waste in the digital identification form.","evidenceIds":["e8"]}],"exceptions":[{"text":"Points 4° to 6° do not apply to the actors listed in art. 6.1.1.2 § 1, 2° to 8° (among others a self-employed person or small business that is not a waste processor, with fewer than ten employees, taking the waste it produces to collection points, and a producer taking waste from maintenance services at third parties to its premises or a processing installation).","evidenceIds":["e9","e10"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 6.1.1.1 is shown in its version 'vanaf 2024-04-08'. Point 7° (identification form) is claimed in lk-aaf59c65-3da7-4d54-8bef-a58dee5325be and not repeated. Art. 6.1.1.2 § 1 is quoted in its version from 23 July 2026 for the actors the exception names. Later amendments were not verified.","Point 3° prohibits only dilution as meant in art. 4.4.2 (version from 1 June 2012, quoted in full in e11). Whether a given mixing falls within art. 4.4.2 depends on its purpose and was not concluded here.","ADR rules for hazardous goods (REG-dc47db23) are separate and were not read.","For Flie: a vehicle used to carry site waste could show these conditions as an office checklist; never a worker block.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e10"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.1.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-481aff2f-35b0-4baa-b000-c1a54146f908

- inputSha256: `561b0af99371b6b1910a9d1cb7960be630fa2c90e8cc68917b15234367e3b77b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-e96adc33059c2333115452c6 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-652395a368d8d4b270640c81 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-985cfa78e3af15632b0a623a (context), flemish-vlarem-ii-1995/p-0ab6e9ae32706fd01536c7e4 (context), flemish-vlarem-ii-1995/p-d6bd304a5dc71b13e1501ae1 (cited), flemish-vlarem-ii-1995/p-eb3537e571214dd8a41c2adb (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-beedfee72dbd1deae376dcfc (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-9ce7dac0055dd3b12c54a413 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-64369122499b8761ad741200 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-481aff2f-35b0-4baa-b000-c1a54146f908","kind":"amendment","title":"VLAREM II arts. 4.1.8.1 § 1 and 4.1.8.2 (amended and replaced by arts. 13 and 14 of the decree of 1 October 2026, from 3 November 2026): the annual environmental report (integraal milieujaarverslag) is due from, among others, class 1 installations with self-monitoring duties under their environmental permit and installations with an activity coded M1 or M2; the operator files it every year, in the year after the reporting year, through the digital reporting application","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-652395a368d8d4b270640c81","versionStart":"2026-11-03","quote":"“1° een ingedeelde inrichting of activiteit, ingedeeld in de eerste klasse waarvoor verplichtingen inzake zelfcontrole gelden die voortkomen uit de omgevingsvergunning;”;"},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-652395a368d8d4b270640c81","versionStart":"2026-11-03","quote":"“4° een ingedeelde inrichting of activiteit waarvan een of meer inrichtingen of activiteiten aangeduid zijn met een M1 of M2 in de zesde kolom van de indelingslijst;”;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6bd304a5dc71b13e1501ae1","versionStart":"2026-11-03","quote":"De bepalingen van deze afdelingen zijn van toepassing op :"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6bd304a5dc71b13e1501ae1","versionStart":"2026-11-03","quote":"3° een ingedeelde inrichting of activiteit met een totaal finaal energiegebruik van tenminste 0,1 petajoule per jaar;"},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-beedfee72dbd1deae376dcfc","versionStart":"2026-11-03","quote":"“Art. 4.1.8.2. §1. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, vult jaarlijks in het jaar dat volgt op het kalenderjaar waarop het jaarverslag betrekking heeft, het milieujaarverslag in via de digitale rapporteringstoepassing."},{"id":"e6","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-9ce7dac0055dd3b12c54a413","versionStart":"2026-11-03","quote":"§2. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, §1, 1°, dient in het eerste jaar na de opstart van de bedrijvigheid een milieujaarverslag in. Andere ingedeelde inrichtingen of activiteiten als vermeld in artikel 4.1.8.1, §1, die nieuw in bedrijf worden genomen, dienen in het jaar dat volgt op het eerste volledige kalenderjaar van bedrijvigheid, het eerste jaarverslag in."},{"id":"e7","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"}],"actor":{"text":"Operator of a classified installation within the scope of art. 4.1.8.1 § 1, second subparagraph, including a class 1 installation whose environmental permit imposes self-monitoring and an installation with an activity coded M1 or M2.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Files the annual environmental report every year, in the year following the calendar year reported on, through the digital reporting application.","evidenceIds":["e5"]},"conditions":[{"text":"The scope list also covers installations above emission thresholds, with a final energy use of at least 0.1 petajoule a year, or with large storage or transhipment of dusty materials (points 2°, 3° and 5°), which are not restated.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Class 1 installations with permit self-monitoring file in the first year after start-up; other newly started installations file their first report in the year after their first full calendar year of activity.","evidenceIds":["e6"]},{"text":"The amended scope and the replaced art. 4.1.8.2 apply from 3 November 2026.","evidenceIds":["e7"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","Read together with art. 41 of the decree, which adds code M2 to, for example, class 1 subrubrics for waste storage and mechanical treatment (rubric 2.2.2) and landfills (rubric 2.3.6), this suggests that such installations fall within the annual-report scope from 3 November 2026; the reporting year from which a first report is expected, and which sub-forms apply (art. 4.1.8.1 § 5, in the consolidated text), were not verified.","The previous wording of point 4° (before 3 November 2026) is not in this source.","Whether a particular yard, depot or site installation is classified under a given rubric, in which class and with which codes, depends on the full VLAREM II classification list and the environmental permit; this was not verified for any company.","DABM art. 3.5.2 (version from 3 November 2026, archived as `flemish-dabm-decree-1995`) adds a decree-level rule for the report's content: data based on measurements state the measuring method, and data based on calculations or estimates state the basic data and the method used; see lk-99dd326e-58d2-4e40-9049-1ca2ed24b95f.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 13, Art. 4.1.8.1, Art. 4.1.8.2, Art. 76, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56

- inputSha256: `ee5cd23164e7b5bda0ed4329b3219109e457d777d72ebe7531f1a4c27d799fe5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56","kind":"threshold","title":"VLAREM II annex 1, classification list, rubric 6.4 (version from 3 November 2026): a store of flammable liquids (brandbare vloeistoffen, without a CLP hazard pictogram or, for liquid fuels, without GHS02, flash point above 60 °C up to 250 °C) with a total storage capacity of 200 l to 50,000 l is class 3, except joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels at the residential function of a building used mainly as a dwelling; more than 50,000 l to 5,000,000 l is class 2 (VLAREBO A*) and more than 5,000,000 l class 1 (coordinator B, M2, VLAREBO B*)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:"},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3"},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e6","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"}],"actor":{"text":"The operator of a store of flammable liquids (brandbare vloeistoffen) as defined in VLAREM II art. 1.1.2, for example a contractor's yard tank of diesel or gas oil that does not carry the GHS02 pictogram.","evidenceIds":["e1","e6"]},"action":{"text":"The store is classified under rubric 6.4 by its total storage capacity.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Flammable liquids are liquids that by their labelling carry no CLP hazard pictogram and have a flash point above 60 °C up to 250 °C, or liquid fuels that by their labelling do not carry GHS02 and have a flash point above 60 °C up to 250 °C (art. 1.1.2, version from 12 December 2026).","evidenceIds":["e6"]},{"text":"For sub-classifying liquid fuels only the GHS02 pictogram counts: liquid fuels without GHS02 are classified in rubric 6.4 instead of rubric 17.3; GHS02-labelled diesel or gas oil falls under rubric 17.3.2.1.1 (lk-220d70e6-d147-496a-839b-95f0be4b5c32) or, in small packagings, 17.4.","evidenceIds":["e5"]},{"text":"Bands: 200 l to 50,000 l class 3; more than 50,000 l to 5,000,000 l class 2 (VLAREBO A*); more than 5,000,000 l class 1 (coordinator B, MBS M2, VLAREBO B*). Below 200 l the rubric lists no class.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"Not in the class 3 band: joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels at the residential function of a building used mainly as a dwelling.","evidenceIds":["e2"]}],"quantities":[{"text":"200 l, 50,000 l and 5,000,000 l total storage capacity; 5 tonnes for the residential exception.","evidenceIds":["e2","e3","e4"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-6305034e-fb96-4463-b7ee-8eb6f5ce0925 after the blind Opus initial reviews of package lp-532444defb52af1c39d4d0dc (sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b); this successor holds only rubric 6.4 with the art. 1.1.2 definition and the rubric 17 GHS02 routing; rubric 6.5 is held in lk-2b55a28b-46af-4faf-8613-1a159f6c636c. The actor is worded neutrally, as reviewer a asked: diesel carrying GHS02 is not a rubric 6.4 store.","The rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 (Codex article version 1553163, from 3 November 2026, no end date), whose rows keep their columns (rubric | sub-item | ... | description | ... | class | remarks | coordinator | MBS | VLAREBO). The Codex copy of 13 December 2026 lists 'Rubriek 4 tot 7.14' in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505; rows in passage p-5af70dea7308ae50b0283117). The authentic Belgian Official Gazette text was not checked.","The art. 1.1.2 definition is quoted from the version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12, Codex version 1533300); the versions before 12 December 2026 were not compared for this record. The sectoral conditions of section 5.6.1 were not re-read.","Under VLAREBO art. 21 (version from 12 February 2024; lk-5ad870ce-8a2c-4fe2-ae17-16438461e650) the VLAREBO column of the classification list designates risk installations only for installations whose operation began after 31 May 2015; earlier installations follow VLAREBO annex I, and art. 21 excludes among others temporary and mobile or movable installations. This record makes no claim on soil-investigation duties.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and the DABM, not from this row; the class is not by itself proof of permit status.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6305034e-fb96-4463-b7ee-8eb6f5ce0925","evidenceIds":["e1","e2"],"note":"Atomic successor for the rubric 6.4 rows."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a0888021-6403-43ae-83e1-749d1579abbf

- inputSha256: `a8ee63b13782c2da8a2b66e77635a54c863043865dc7d6e8a57f3d9fe92b01e3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-1995/p-3b4c56c273ebedf1806dface (context), flemish-vlarem-ii-1995/p-e785d3dbc855878e30175c6f (cited), flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-f8087dcd65b95b70472648a5 (context), flemish-vlarem-ii-1995/p-1bbe4a3d0b85997d8d9927e2 (cited), flemish-vlarem-ii-1995/p-599b3be0ed38b2c2bf51e60c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a0888021-6403-43ae-83e1-749d1579abbf","kind":"obligation","title":"Flemish VLAREM II arts. 5.6.1.2.9 (underground tanks) and 5.6.1.3.15 (above-ground tanks), versions from 1 January 2025, rubric 6.4 stores of flammable liquids: after the check at placement or a periodic inspection the expert or recognised heating-oil technician signs a certificate stating whether tank and installation comply and puts a sticker or plate on the fill pipe (above-ground: on or near it, except for a tank park) with the recognition number and the month and year of the last and next check, green if compliant, orange if not compliant without risk of pollution outside the tank, red if pollution outside the tank can or did result or the same defects persist after at most six months with an orange label","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e785d3dbc855878e30175c6f","versionStart":"2025-01-01","quote":"Naar aanleiding van de controle bij de plaatsing, vermeld in artikel 5.6.1.2.7, of de periodieke onderzoeken, vermeld in artikel 5.6.1.2.8, stelt de deskundige of de erkende stookolietechnicus een attest op waaruit ondubbelzinnig blijkt of de houder en de installatie al dan niet voldoen aan de voorschriften van dit besluit. Het voormelde attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of erkende stookolietechnicus, die het onderzoek heeft uitgevoerd."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e785d3dbc855878e30175c6f","versionStart":"2025-01-01","quote":"De deskundige of erkende technicus ondertekent het voormelde attest."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e785d3dbc855878e30175c6f","versionStart":"2025-01-01","quote":"Zij brengen op de vulleiding een duidelijk zichtbare en leesbare klever of plaat aan, waarop zijn erkenningsnummer, het jaartal en de maand van hetzij de controle bij de plaatsing, hetzij de laatst uitgevoerde controle en van de volgende uit te voeren controle vermeld zijn."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e785d3dbc855878e30175c6f","versionStart":"2025-01-01","quote":"De klever of plaat heeft de volgende kleur:\n1° groen: als de houder en de installatie voldoen aan dit besluit en de geldende omgevingsvergunning of aktename;\n2° oranje: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, maar de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder;\n3° rood: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning of aktename en de vastgestelde gebreken aanleiding kunnen geven of hebben gegeven tot verontreiniging buiten de houder, of als na een periode van maximaal zes maanden met oranje label of plaat bij de houder en de installatie nog altijd dezelfde gebreken worden vastgesteld."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bbe4a3d0b85997d8d9927e2","versionStart":"2025-01-01","quote":"Naar aanleiding van de controle bij de plaatsing, vermeld in artikel 5.6.1.3.4, of de periodieke onderzoeken, vermeld in artikel 5.6.1.3.14, stelt de deskundige of de erkende stookolietechnicus, een attest op waaruit ondubbelzinnig blijkt of de houder en de installatie al dan niet voldoen aan de voorschriften van dit besluit. Het voormelde attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of erkende stookolietechnicus, die het onderzoek heeft uitgevoerd. De deskundige of erkende technicus ondertekent het voormelde attest."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bbe4a3d0b85997d8d9927e2","versionStart":"2025-01-01","quote":"Behalve in het geval van een tankenpark brengen zij op of nabij de vulleiding een duidelijk zichtbare en leesbare klever of plaat aan"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bbe4a3d0b85997d8d9927e2","versionStart":"2025-01-01","quote":"De klever of plaat heeft de volgende kleur:\n1° groen: als de houder en de installatie voldoen aan dit besluit en de geldende omgevingsvergunning of aktename;\n2° oranje: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, maar de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder;\n3° rood: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning of aktename en de vastgestelde gebreken aanleiding kunnen geven of hebben gegeven tot verontreiniging buiten de houder, of als na een periode van maximaal zes maanden met oranje label of plaat bij de houder en de installatie nog altijd dezelfde gebreken worden vastgesteld."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e785d3dbc855878e30175c6f","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.9. (vanaf 2025-01-01)"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bbe4a3d0b85997d8d9927e2","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.15. (vanaf 2025-01-01)"}],"actor":{"text":"The expert or recognised heating-oil technician who carries out the check at placement or the periodic inspection of a tank and installation of a rubric 6.4 store (addressee of the certificate and label duty: 'zij' in both articles).","evidenceIds":["e6","e10","e1"]},"action":{"text":"Draws up and signs a certificate stating unambiguously whether tank and installation comply, with name and recognition number, and applies the green, orange or red sticker or plate to the fill pipe (above-ground: on or near it, except for a tank park).","evidenceIds":["e6","e7","e8","e10","e11","e9","e12"]},"conditions":[{"text":"Scope: the section applies to the storage places for flammable liquids as classified in rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1).","evidenceIds":["e1"]},{"text":"Underground tanks (art. 5.6.1.2.9): after the check at placement or a periodic inspection the expert or recognised heating-oil technician draws up and signs a certificate stating unambiguously whether tank and installation comply with the decree, with their name and recognition number, and puts on the fill pipe a clearly visible and legible sticker or plate with the recognition number and the year and month of the check at placement or the last check and of the next check.","evidenceIds":["e6","e7","e8"]},{"text":"Above-ground tanks (art. 5.6.1.3.15): the same certificate duty after the check at placement or a periodic inspection; the sticker or plate is applied on or near the fill pipe (not on the fill pipe only), and not in the case of a tank park.","evidenceIds":["e10","e11"]},{"text":"Colour of the sticker or plate, in both regimes: green if tank and installation comply with the decree and the valid environmental permit or acknowledgement; orange if they do not comply but the defects cannot cause pollution outside the tank; red if they do not comply and the defects can cause or have caused pollution outside the tank, or if the same defects are still found after a period of at most six months with an orange label or plate.","evidenceIds":["e9","e12"]},{"text":"The article versions cited are those in force from 1 January 2025.","evidenceIds":["e13","e14"]}],"exceptions":[{"text":"Short-term storage connected with transport by road, rail, inland or sea waters or air, including loading and unloading and transfer between branches of transport in ports, on quays or at railway yards, is not subject to the decree (art. 5.6.1.1.1 § 2); storage places in ports, on quays or at railway yards that are meant to store such liquids regularly and briefly are however subject to it.","evidenceIds":["e2","e3"]},{"text":"Above-ground tanks: in the case of a tank park no sticker or plate is applied (art. 5.6.1.3.15). The text read does not say whether the certificate duty or the colour classification still applies to tank-park tanks in another form.","evidenceIds":["e11"]}],"quantities":[{"text":"Applies to rubric 6.4 stores: 200 l up to 50,000 l class 3 (except the joint storage of less than 5 tonnes of gasolie, diesel, lichte stookolie and similar fuels at the residential function of a property used mainly as a dwelling), more than 50,000 l up to 5,000,000 l class 2, more than 5,000,000 l class 1 (annex 1, version from 3 November 2026).","evidenceIds":["e4","e5"]}],"limitations":["Atomic successor of the compound record lk-6fdadc6a-677f-4814-8051-e6d010cd6126 (split on the initial review of package lp-43a6e7e6b59a85f284373a0a); the underground-tank articles (5.6.1.2.x) and the above-ground-tank articles (5.6.1.3.x) are kept apart because their wording differs.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Codex Vlaanderen's consolidation of 9 December 2026 shows arts. 5.6.1.1.1 (version from 1 June 2015) and 5.6.1.2.9, 5.6.1.2.10, 5.6.1.3.15 and 5.6.1.3.16 (versions from 1 January 2025) as current, with no later or announced future version; annex 1 rubric 6.4 is in its version from 3 November 2026 with none either. A consolidation is not the Official Gazette: the Gazette texts were not read.","Not claimed here: the intervals of the periodic inspections (arts. 5.6.1.2.8 and 5.6.1.3.14) and the checks at placement (arts. 5.6.1.2.7 and 5.6.1.3.4). Rubric 6.4 covers only liquids and fuels without the relevant CLP pictogram and with a flash point above 60 °C (see lk-1c56c10c, not re-verified); GHS02-labelled diesel or heating oil falls under rubric 17.3.2.1.1 and chapter 5.17, whose own label rules were not compared. Private heating-oil tanks under 5,000 kg are governed by chapter 6.5, not claimed here. Whether a particular tank is classified is not concluded.","The filling prohibitions that rest on the label, the fourteen-day report of a red label and the operator's repair duty after a red label are separate successors of the same original record. For Flie: the office could record each tank's label colour and next check month as the company's own data and show a reminder; Flie cannot see the label and must not decide that a tank may be filled.","Research proposition only, not validated, not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6fdadc6a-677f-4814-8051-e6d010cd6126","evidenceIds":["e6","e8","e9","e10","e11","e13","e14"],"note":"Atomic successor of the compound record, split by duty and actor; cites its own quotations from the original articles."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. Rubriek 4 tot 7.14, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a0912737-19f2-454d-9213-804b6849cc55

- inputSha256: `f3a17bc04c840b8ddfc16bfa95d5bb003c730145879f1de3ddf606454bfcd55e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-634158af578cbcebdf4d139b (context), flemish-vlarem-ii-1995/p-e34e35e36fab786bdbe3d08f (cited), flemish-vlarem-ii-1995/p-5e75c9b3a7d2fea8074c69f0 (context), flemish-vlarem-ii-1995/p-c4c3a4e6ec867ac8165b6d9a (context), flemish-vlarem-ii-1995/p-f55d437c2e7c034ca9618721 (cited), flemish-vlarem-ii-1995/p-85f270c0bb172700c3389b8d (cited), flemish-vlarem-ii-1995/p-b3b0d39011865907aed60ac5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a0912737-19f2-454d-9213-804b6849cc55","kind":"obligation","title":"VLAREM II art. 5.61.2, § 1 (version from 1 October 2019), rubric 61 intermediate storage sites for excavated soil: excavated soil may be accepted only if its origin and provenance are known and its composition is established in accordance with VLAREBO, and it is accepted in accordance with VLAREBO title III, chapter XIII, section IV (no permit reservation in the text)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e34e35e36fab786bdbe3d08f","versionStart":"2019-10-01","quote":"§ 1. Uitgegraven bodem mag slechts wor­den aanvaard op voorwaarde dat de oorsprong en de herkomst ervan bekend zijn en de samenstelling is vastgelegd overeenkomstig het besluit van de Vlaamse Regering van 14 december 2007 betreffende de bodemsanering en de bodembescherming."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e34e35e36fab786bdbe3d08f","versionStart":"2019-10-01","quote":"De uitgegraven bodem wordt aanvaard conform de bepalingen, vermeld in titel III, hoofdstuk XIII, afdeling IV, van het VLAREBO-besluit van 14 december 2007."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f55d437c2e7c034ca9618721","versionStart":"2019-04-01","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen ingedeeld onder rubriek 61 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-85f270c0bb172700c3389b8d","versionStart":"2019-04-01","quote":"§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het Bodemdecreet van 27 oktober 2006."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Dit zijn permanente inrichtingen (die langer dan 1 jaar in exploitatie zullen zijn) voor grondpartijen die er tijdelijk worden gestockeerd."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"61.2 | tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"61.2 | 1° | | | met een capaciteit van 1000 m³ tot en met 10.000 m³ | 3"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"61.2 | 2° | | | met een capaciteit van meer dan 10.000 m³ | 2"}],"actor":{"text":"The operator of an intermediate storage site for excavated soil classified under rubric 61.","evidenceIds":["e1","e3"]},"action":{"text":"Accepts excavated soil only when its origin and provenance are known and its composition has been established under the VLAREBO decree of 14 December 2007, and accepts it in accordance with title III, chapter XIII, section IV of that decree.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope: chapter 5.61 of VLAREM II applies only to installations classified under rubric 61 (art. 5.61.1, § 1) and applies without prejudice to the Soil Decree of 27 October 2006 (art. 5.61.1, § 2).","evidenceIds":["e3","e4"]},{"text":"Rubric 61 (version from 3 November 2026) covers intermediate storage sites for excavated soil that meets the soil-use rules of the Soil Decree and VLAREBO, being permanent installations (in operation for more than one year) where batches of soil are stored temporarily; capacity 1,000 to 10,000 m³ is class 3 and more than 10,000 m³ class 2.","evidenceIds":["e5","e6","e7","e8"]}],"exceptions":[{"text":"Not rubric 61 (and so not chapter 5.61): a store that will not be in operation for more than one year, for example a stockpile of excavated soil kept only for the duration of a shorter construction site, and a store below 1,000 m³, for which rubric 61.2 lists no class.","evidenceIds":["e5","e7"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-720dbea7-a8b0-4693-ab57-e1c5ea2475a9 after the blind Opus initial reviews of package lp-532444defb52af1c39d4d0dc (sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b); this successor holds only § 1. Unlike §§ 2 to 4, § 1 contains no reservation for the environmental permit; the earlier limitation that each provision yields to the permit was wrong for § 1 and is not carried over. The weighbridge duty (§ 2) is held in lk-0742d036-58cb-4021-b4e6-16883d5e5601; § 3 and § 4 are held in lk-21ff0c6f-9991-4a4b-b9db-75c414fb92a3 and lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.61.2: passages p-9bc2d730b4bff7b2451ec9cb and p-7079dc0bbc14933c3472bd76; art. 5.61.1: passages p-f15c11627a3104381b8f3e6d and p-bfb3e9b31ae9de5f631be26a) list art. 5.61.2 and art. 5.61.1 in the version from 1 October 2019 (art. 5.61.1: 1 April 2019) with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Chapter 5.61 was replaced by the decree of 21 September 2018, art. 7, in force 1 April 2019 (table of contents passage p-a242b52e44507a68f0a8900b). A search of the 13 December 2026 Codex copy for references to chapter 5.61 found no transitional rule for existing installations. The rubric 61.1 row on intensive aquaculture shown between the rubric 61 heading and rubric 61.2 in the Codex source is read as a Codex artefact (see lk-9ffdf5b3-62d5-40f0-901c-02e4a0e7cce2); stores of excavated soil that does not meet the soil-use rules fall under rubric 2.1.3 (lk-f8ccf5d7-9d58-472e-8940-dbd7f30e531e).","The classification-list rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026, no end date), whose rows keep their columns; the Codex copy of 13 December 2026 lists the same annex part in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505 or p-bc153c37fcd7fc92ab859d2b). Whether a given installation is classified, and in which class, depends on facts (capacity, depth, material, permanence) that the company or its permit establishes; Flie must not conclude that a company or site is classified.","VLAREBO title III, chapter XIII, section IV ('Traceerbaarheid van bodemmaterialen', replaced from 1 April 2019) was not read for this record; the documents a delivering contractor must show follow from those provisions.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-720dbea7-a8b0-4693-ab57-e1c5ea2475a9","evidenceIds":["e1","e2"],"note":"Atomic successor for art. 5.61.2, § 1 (acceptance)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e5","e6","e7","e8"],"note":"Start of the archived Codex Vlaanderen version of Art. Rubriek 57 tot 63, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a5176ac4-fb20-40f9-8fa1-0bc281a6495d

- inputSha256: `bc292093dbc8d39aaa96804d7006adb969b78f50c4e3f979d0e65fe68c1be9ab`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ecb222233da7a18ecb015523 (cited), flemish-vlarem-ii-1995/p-026d4e7d932bc1a2385e57d1 (cited), flemish-vlarem-ii-1995/p-e35bea82ddbb4541ef601d47 (cited), flemish-vlarem-ii-1995/p-9cb6be9a58efa360ed48daf1 (cited), flemish-vlarem-ii-1995/p-572f98e7f93f53e03073c68a (context), flemish-vlarem-ii-1995/p-33c317f45e02e0d6680a9861 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-3fa0e166a226a0e54c523dab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5176ac4-fb20-40f9-8fa1-0bc281a6495d","kind":"obligation","title":"Flemish VLAREM II art. 5.6.1.1.6 (storage of flammable liquids, rubric 6.4): electrical installations, devices and lighting meet the Codex on well-being at work and the AREI, in particular its articles on explosive atmospheres; in zones with a fire or explosion risk from an accidental explosive mixture they are designed and built to a zoning plan, and for installations to which the AREI does not yet apply the zoning follows AREI article 105","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-026d4e7d932bc1a2385e57d1","versionStart":"2015-06-01","quote":"§1. De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het AREI (Algemeen Reglement op de Elektrische Installaties), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e35bea82ddbb4541ef601d47","versionStart":"2015-06-01","quote":"§2. Met behoud van de toepassing van de reglementaire bepalingen, worden de elektrische installaties in zones waar gevaar bestaat voor brand en ontploffing door de toevallige aanwezigheid van een ontplofbaar mengsel, ontworpen en uitgevoerd volgens de vereisten van een zoneringsplan."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9cb6be9a58efa360ed48daf1","versionStart":"2015-06-01","quote":"§3. Voor installaties waarop het Algemeen Reglement op de Elektrische Installaties nog niet van toepassing is, geschiedt de zone-indeling overeenkomstig artikel 105 van dit Algemeen Reglement."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ecb222233da7a18ecb015523","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.6. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:\n17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-979e99f35465cf5f126c90a1","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3\n17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*\n17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*"}],"actor":{"text":"The operator of a classified storage of flammable liquids (rubric 6.4).","evidenceIds":["e4"]},"action":{"text":"Has the electrical installations, devices and lighting meet the Codex on well-being at work and the AREI, and designed and built to a zoning plan in zones with fire or explosion risk.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The zoning plan requirement covers zones where fire and explosion risk exists through the accidental presence of an explosive mixture.","evidenceIds":["e2"]},{"text":"Rubric 6.4 covers stores of 'brandbare vloeistoffen': liquids not labelled with a CLP hazard pictogram, and liquid fuels not labelled with GHS02, with a flash point above 60 °C up to 250 °C. Liquid fuels labelled GHS02 are classified under rubric 17.3 instead (diesel, gas oil, light heating oil and similar liquids with a flash point of 55 °C or more under rubric 17.3.2.1.1).","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"For installations to which the AREI does not yet apply, the zone classification follows AREI article 105.","evidenceIds":["e3"]}],"quantities":[{"text":"Rubric 6.4 classes by total storage capacity: 200 l up to 50,000 l class 3 (except joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling); more than 50,000 l up to 5,000,000 l class 2; more than 5,000,000 l class 1. For comparison, rubric 17.3.2.1.1: 100 kg up to 20 tonnes class 3 (5 to 20 tonnes when serving a dwelling), more than 20 up to 500 tonnes class 2, more than 500 tonnes class 1.","evidenceIds":["e5","e6","e9","e10"]}],"limitations":["Research package rq-3bbb36bcb5d1053d4266ad364c46e1cb (flemish-vlarem-ii-1995). Assigned passages p-ecb222233da7a18ecb015523, p-9cb6be9a58efa360ed48daf1; context passages p-026d4e7d932bc1a2385e57d1, p-e35bea82ddbb4541ef601d47.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.1.6 (version from 1 June 2015) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Afdeling 5.6.1 applies to storage of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1, context passage p-3635f90ffdd36990cb507b64). Classification (phase-2 follow-up): annex 1 (classification list, version from 3 November 2026, Codex article versions 1553163 for rubrics 4-7.14 and 1553166 for rubrics 16-18.7, archived as readable per-rubric copies) is now quoted for rubrics 6.4 and 17.3.2.1.1; Codex shows no later or announced version of these parts on 9 December 2026. Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point as stated on its label or safety data sheet, which Flie does not know; whether a particular depot, yard or site tank is classified, and in which class, is not concluded here. The definition of 'brandbare vloeistoffen' sits under an art. 1.1.2 heading that names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3 but not section 5.6.1; reading it as the definition used by rubric 6.4 and section 5.6.1 rests on the rubric 17 note that sends liquid fuels without GHS02 to rubric 6.4. The art. 1.1.2 versions of 11 and 12 December 2026 leave these definitions unchanged (compared word for word with the saved copies on 10 December 2026); the version from 12 December 2026 is quoted. A GHS02-labelled diesel, gas oil or heating oil stored in the same depot falls under rubric 17.3.2.1.1, for which chapter 5.17 has its own rules (for example lk-a8c8df04 on bund capacity).","'AREI article 105' refers to the old AREI numbering; the AREI was recast as Books 1-3 (royal decree of 8 September 2019) and the matching provision of the current AREI was not identified.","For Flie: relevant to electricians working at fuel stores (zoning plan as a document the office attaches to the work order). No check of zoning is possible in Flie.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a822a0e9-4b2e-46be-b800-4b0ae8943289

- inputSha256: `08a7bab5213de2bc3f70e7f78f741f8f5cfcda35ca478bf369a9fdc96862fcb7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-85f270c0bb172700c3389b8d (cited), flemish-vlarem-ii-1995/p-b3b0d39011865907aed60ac5 (cited), flemish-vlarem-ii-1995/p-1f2955f6e9808199007d67f4 (context), flemish-vlarem-ii-1995/p-c4c3a4e6ec867ac8165b6d9a (context), flemish-vlarem-ii-1995/p-f55d437c2e7c034ca9618721 (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a822a0e9-4b2e-46be-b800-4b0ae8943289","kind":"prohibition","title":"VLAREM II art. 5.61.4 (version from 1 April 2019), rubric 61 intermediate storage sites for excavated soil: mixing batches of excavated soil with a view to diluting contamination is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b3b0d39011865907aed60ac5","versionStart":"2019-04-01","quote":"Het mengen van partijen uitgegraven bodem met het oog op verdunnen van verontreiniging is verboden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f55d437c2e7c034ca9618721","versionStart":"2019-04-01","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen ingedeeld onder rubriek 61 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-85f270c0bb172700c3389b8d","versionStart":"2019-04-01","quote":"§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het Bodemdecreet van 27 oktober 2006."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Dit zijn permanente inrichtingen (die langer dan 1 jaar in exploitatie zullen zijn) voor grondpartijen die er tijdelijk worden gestockeerd."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"61.2 | tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"61.2 | 1° | | | met een capaciteit van 1000 m³ tot en met 10.000 m³ | 3"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"61.2 | 2° | | | met een capaciteit van meer dan 10.000 m³ | 2"}],"actor":{"text":"Anyone operating, or working at, an intermediate storage site for excavated soil classified under rubric 61.","evidenceIds":["e1","e2"]},"action":{"text":"Does not mix batches (partijen) of excavated soil with a view to diluting contamination.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: chapter 5.61 of VLAREM II applies only to installations classified under rubric 61 (art. 5.61.1, § 1) and applies without prejudice to the Soil Decree of 27 October 2006 (art. 5.61.1, § 2).","evidenceIds":["e2","e3"]},{"text":"Rubric 61 (version from 3 November 2026) covers intermediate storage sites for excavated soil that meets the soil-use rules of the Soil Decree and VLAREBO, being permanent installations (in operation for more than one year) where batches of soil are stored temporarily; capacity 1,000 to 10,000 m³ is class 3 and more than 10,000 m³ class 2.","evidenceIds":["e4","e5","e6","e7"]}],"exceptions":[{"text":"Not rubric 61 (and so not chapter 5.61): a store that will not be in operation for more than one year, for example a stockpile of excavated soil kept only for the duration of a shorter construction site, and a store below 1,000 m³, for which rubric 61.2 lists no class.","evidenceIds":["e4","e6"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-9d72aac0-a6fe-42ca-a490-4f6dc43bb162 after the blind Opus initial reviews of package lp-532444defb52af1c39d4d0dc (sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b); this successor holds only art. 5.61.4; the rubric 63 prohibition (art. 5.63.5.2) is held in lk-8e3a4117-1aab-44d1-a20f-28f3ee5fd9fa. The article contains no permit reservation.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.61.4: passages p-1dea30a56aa22e251d256d6b and p-001233c915ceb0b7648f825e; art. 5.61.1: passages p-f15c11627a3104381b8f3e6d and p-bfb3e9b31ae9de5f631be26a) list art. 5.61.4 and art. 5.61.1 in the version from 1 April 2019 with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Chapter 5.61 was replaced by the decree of 21 September 2018, art. 7, in force 1 April 2019 (table of contents passage p-a242b52e44507a68f0a8900b). A search of the 13 December 2026 Codex copy for references to chapter 5.61 found no transitional rule for existing installations. The rubric 61.1 row on intensive aquaculture shown between the rubric 61 heading and rubric 61.2 in the Codex source is read as a Codex artefact (see lk-9ffdf5b3-62d5-40f0-901c-02e4a0e7cce2); stores of excavated soil that does not meet the soil-use rules fall under rubric 2.1.3 (lk-f8ccf5d7-9d58-472e-8940-dbd7f30e531e).","The classification-list rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026, no end date), whose rows keep their columns; the Codex copy of 13 December 2026 lists the same annex part in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505 or p-bc153c37fcd7fc92ab859d2b). Whether a given installation is classified, and in which class, depends on facts (capacity, depth, material, permanence) that the company or its permit establishes; Flie must not conclude that a company or site is classified.","The prohibition targets mixing with a view to diluting contamination; mixing for other purposes is not addressed by the article.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9d72aac0-a6fe-42ca-a490-4f6dc43bb162","evidenceIds":["e1"],"note":"Atomic successor for art. 5.61.4 (rubric 61)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. Rubriek 57 tot 63, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### inasti-withholding-fr p-76fa335e298d15b4d7d190f3 (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Service web Obligation de retenue
Un service web sécurisé a également été développé pour vous permettre de vérifier les décisions d'application de retenue pour des dettes sociales pour une liste d'entreprises. Ce service web Billretainment vous permet également de préparer les paiements lorsque la retenue sur facture s'applique.
Plus d'informations ?
Envoyez un mail à mailbox-ecl-ori@rsvz-inasti.fgov.be.
```

### inasti-withholding-fr p-9abccf9af6f20288f620af35 (cited by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Des sanctions sont-elles prévues en cas de non-respect de cette obligation de retenue ?
L'INASTI est chargé de veiller au respect de cette nouvelle obligation.
En cas de non-respect de l'obligation de retenue, une amende administrative d'un montant équivalent à 15% du montant total de la facture peut être infligée au donneur d'ordre, entrepreneur ou sous-traitant n'ayant pas effectué la retenue sur facture avec un maximum de 10.578,23 euros pour 2026 (à indexer chaque année).
Cette amende peut avoir pour conséquence que votre société apparaitra en rouge sur le site web www.checkobligationderetenue.be.
```

### inasti-withholding-fr p-9d1f1c72098520b1cefc4554 (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Que dois-je faire si mon cocontractant a déjà des dettes sociales auprès de l'ONSS et / ou des dettes fiscales auprès du SPF Finances ?
Une entreprise ne peut pas être désignée comme débitrice de dettes sociales dans le statut social des travailleurs indépendants si elle est déjà désignée en même temps comme débitrice de dettes sociales auprès de l'ONSS et/ou des Fonds (OPOC, FSEG) et de dettes fiscales auprès du SPF Finances.
Si une obligation de retenue est déjà due auprès de l'ONSS et/ou des Fonds (OPOC, FSEG) et du SPF Finances, l'obligation de retenue dans le statut social des travailleurs indépendant ne s'appliquera pas. Vous pouvez alors seulement reverser le montant retenu sur facture à l'ONSS et au SPF Finances.
Attention ! Si votre cocontractant n'apparait plus en rouge pour l'obligation de retenue auprès de l'ONSS et/ou auprès du SPF Finances, l'obligation de retenue dans le cadre du statut social des travailleurs indépendants peut être activée.
```

### embuild-antwerpen-rsvz-withholding-2026-10-30 p-80441ba2c5f1825b1d9f9567 (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Uitbreidingstraat 66 - 2600 Berchem
03 203 44 00
Kleinhoefstraat 6 - 2440 Geel
014 63 95 70
Vacatures
Bedrijven controleren
Modeldocumenten
Ik heb een vraag
Evenementen
Opleidingen & Infosessies
Bouwnieuws
Contact
Lid worden
Home » Nieuws » Geen categorie » Uitbreiding van de inhoudingsplicht voor sociale schulden naar zelfstandige aannemers en onderaannemers vanaf 30 oktober 2026
```

### embuild-antwerpen-rsvz-withholding-2026-10-30 p-5b021e0f261028693e46417c (cited by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Uitbreiding van de inhoudingsplicht voor sociale schulden naar zelfstandige aannemers en onderaannemers vanaf 30 oktober 2026
30 oktober 2026
OPGELET: vanaf 30 oktober 2026 dient u bij werken in onroerende staat voor iedere betaling ook te controleren of uw aannemer of onderaannemer onderworpen is aan een inhoudingsplicht wegens sociale schulden binnen het zelfstandigenstatuut. Gelet op het groot aantal zelfstandigen dat actief is in de bouw en aanverwante sectoren is de impact niet klein. Zeker zelfstandigen zonder personeel die samenwerken hebben niet de gewoonte om hun medecontractant te controleren op sociale schulden.
Wat verandert er?
Tot en met 29 oktober 2026 controleerde u bij de betrokken werken op een inhoudingsplicht wegens RSZ- en fiscale schulden. Vanaf vandaag, 30 oktober 2026, komt daar een bijkomend RSVZ-luik bij: ook sociale schulden binnen het zelfstandigenstatuut kunnen aanleiding geven tot een verplichte inhouding. Voor deze nieuwe RSVZ-inhoudingsplicht geldt in 2026 een schuldendrempel van 2.647 euro. Alleen wanneer de in aanmerking genomen sociale schulden samen hoger zijn dan dat bedrag, kan een inhoudingsplicht ontstaan. U hoeft die schulden niet zelf te berekenen: controleer voor iedere betaling via Check Inhoudingsplicht of u een bedrag moet inhouden en doorstorten aan het RSVZ.
Naast achterstallige sociale bijdragen kunnen onder meer de jaarlijkse vennootschapsbijdrage en bepaalde administratieve geldboeten meetellen. Ook aannemersvennootschappen kunnen onder de regeling vallen, onder meer wegens bijdragen waarvoor zij hoofdelijk gehouden zijn voor hun vennoten of mandatarissen. Een vennootschap kan dus inhoudingsplichtig worden door de schulden van haar zaakvoerder.
Voor wie geldt de verplichting?
De verplichting geldt voor professionele opdrachtgevers, aannemers en onderaannemers die werken in onroerende staat laten uitvoeren. Het gaat onder meer om bouw-, verbouwings-, herstellings-, installatie- en bepaalde schoonmaakwerken. Zowel eenmanszaken als
vennootschappen kunnen onder de nieuwe inhoudingsplicht vallen. Particulieren die uitsluitend voor privédoeleinden werken laten uitvoeren, zijn evenwel uitgesloten.
U controleert telkens uw rechtstreekse medecontractant. Bijvoorbeeld:
Uw bouwbedrijf schakelt een zelfstandige stukadoor zonder personeel in: u controleert hem voor betaling.
Een transportbedrijf laat zijn kantoor verbouwen: ook deze opdrachtgever moet zijn aannemer controleren. De aard van de werken is immers bepalend, niet de sector van de opdrachtgever.
Uw onderaannemer besteedt zelf werken uit: hij moet op zijn beurt de onderaannemer controleren aan wie hij betaalt.
Wat moet u doen?
Controleer voor iedere betaling, ook bij deelfacturen, het ondernemingsnummer van uw aannemer of onderaannemer via Check Inhoudingsplicht. Een controle enkel bij de aanvang van de samenwerking volstaat niet.
Controleer de beslissingen voor fiscale schulden, RSZ-schulden en schulden binnen het zelfstandigenstatuut (RSVZ).
Indien de toepassing een inhoudingsplicht voor schulden binnen het zelfstandigenstatuut aangeeft, dient u 15% van het verschuldigde bedrag exclusief btw in te houden en door te storten aan het RSVZ, volgens de betalingsinstructies van de toepassing. De gezamenlijke inhoudingen voor RSVZ-, RSZ- en fiscale schulden bedragen maximaal 50% van het bedrag exclusief btw.
Bewaar het controleresultaat bij uw factuur en het betalingsbewijs.
Wat zijn de gevolgen bij niet-naleving?
Indien u een verplichte RSVZ-inhouding niet toepast, riskeert uw onderneming een administratieve geldboete van 15% van het totale factuurbedrag, met een maximum van 10.578,23 euro in 2026. Die boete kan er bovendien toe leiden dat uw eigen onderneming in het rood verschijnt in de Check Inhoudingsplicht.
```

### embuild-antwerpen-rsvz-withholding-2026-10-30 p-c3d029fc6cad0cc67570d7b6 (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Wenst u bijkomende toelichting of hebt u nog vragen?
Neem in dat geval gerust contact op met Anne-Catherine Deignan (EmBiss) via annecatherine.deignan@embiss.be of via 0470 95 15 76.
EmBiss is de gezamenlijke vennootschap van Embuild Antwerpen en ORBISS sociaal secretariaat en biedt aanvullende, gespecialiseerde juridische en soft HR-begeleiding op maat. U kan er o.a. terecht voor dossiers met betrekking tot inhoudingsplicht en risico’s bij werken met onderaannemers.
```

### royal-decree-38-1967 p-4c6c87b18309417acc0e3a2c (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
[5 § 1quater. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de
zelfstandige die de formaliteiten betreffende de helper voorzien in artikel 23bis/2 niet of niet correct heeft vervuld
binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een bevoegde
ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon bedoeld in
```

### royal-decree-38-1967 p-480d18105e50960318975559 (cited by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
artikel 23bis.]5
[5 § 1quinquies. Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op
per vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of
aannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft en wanneer deze inbreuk vastgesteld is
door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen. Het bedrag
van 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast.]5
```

### royal-decree-38-1967 p-072f5b1e24ca60449d04edec (cited by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
§ 2. [5 De ambtenaar bedoeld bij artikel 17ter kan, wanneer verzachtende omstandigheden aanwezig zijn, een
administratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in §
1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag.]5
In geval van beroep tegen de beslissing van de bevoegde ambtenaar kunnen de arbeidsgerechten, wanneer
verzachtende omstandigheden aanwezig zijn, het bedrag van een opgelegde administratieve geldboete onder het
in het artikel 17bis vermelde minimumbedrag verminderen, zonder dat de geldboete lager mag zijn dan 40 pct.
van het minimum van het in artikel 17bis bepaalde bedrag.
In dezelfde beslissing waarin hij een administratieve geldboete oplegt, kan de bevoegde ambtenaar geheel of
gedeeltelijk uitstel van de tenuitvoerlegging van de betaling van die geldboete toekennen.
Het uitstel is enkel mogelijk indien de bevoegde ambtenaar in de referteperiode geen andere administratieve
geldboete heeft opgelegd aan de betrokkene.
De referteperiode is de periode van [4 vijf jaar]4 voorafgaand aan de datum waarop de inbreuk gepleegd wordt
die achteraf aanleiding geeft tot de beslissing tot oplegging van een administratieve geldboete waarin de
bevoegde ambtenaar het uitstel toekent.
Het uitstel geldt voor een proefperiode van [4 vijf jaar]4. De proefperiode gaat in vanaf de datum van
kennisgeving van de beslissing tot oplegging van de administratieve geldboete.
Het uitstel wordt van rechtswege herroepen wanneer een nieuwe inbreuk wordt gepleegd binnen de
proefperiode en deze nieuwe inbreuk leidt tot een beslissing tot de oplegging van een nieuwe administratieve
geldboete.
Het uitstel wordt herroepen in dezelfde beslissing waarin een administratieve geldboete wordt opgelegd voor
```

### royal-decree-38-1967 p-a8382f1f93e77579d87b517e (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6
bedoelde verplichting]2, kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in
paragraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit
artikel.
```

### royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c (cited by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de [2 voor het publiek
toegankelijke gegevensbank bedoeld in paragraaf 4]2, dat hij sociale schulden heeft, is verplicht bij die betaling 15
pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden
en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning
bepaalde regels.
De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek
toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem
verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het
Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden,
alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het
bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte
bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder
verschillende sociale verzekeringsfondsen.
```

### royal-decree-38-1967 p-d12402609870d65fa559f543 (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### royal-decree-38-1967 p-2f2ee966dc507a7bc4fe10a6 (cited by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
de nieuwe inbreuk gepleegd gedurende de proefperiode.
De administratieve geldboete waarvan de betaling uitvoerbaar wordt door de herroeping van het uitstel, wordt
zonder beperking samengevoegd met deze die wordt opgelegd voor de nieuwe inbreuk.
In geval van beroep tegen de beslissing van de bevoegde ambtenaar hebben de arbeidsgerechten dezelfde
bevoegdheden als deze ambtenaar wat betreft het uitstel. Alle voornoemde nadere regels betreffende het uitstel
zijn van toepassing.
[5 § 2/1. Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging
van de administratieve geldboete bedoeld in § 1, kan een administratieve geldboete van 1.000 tot 4.000 euro
worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in § 1bis, kan een administratieve geldboete van het dubbele van het bedrag
bedoeld in § 1bis worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in de §§ 1ter en 1quater, kan een administratieve geldboete van 1000 tot 8000
euro worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het
bedrag bedoeld in artikel 15/1, § 6, worden opgelegd.]5
Pagina 18 van 38 Copyright Belgisch S taatsblad 09-06-2026
```

### royal-decree-38-1967 p-0f8b25bafad149baef83f111 (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
§ 3. Voor de toepassing van § 1, 3°, bepaalt de Koning wat dient te worden verstaan onder " vaststelling van
een geval van fiscale fraude ".
```

### royal-decree-38-1967 p-1021c54531de4522bf34e157 (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Art. 17ter.[1 De administratieve geldboete waarvan sprake in het vorige artikel wordt opgelegd door de houder
van de managementfunctie van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, bedoeld in
```

### royal-decree-38-1967 p-18a048a20d4381df95883dd1 (cited by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
artikel 21, § 5, belast met het dagelijks beheer van het Rijksinstituut, of daartoe door hem aangewezen
ambtenaren van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen.
De beslissing wordt genomen nadat de betrokkene de mogelijkheid geboden werd zijn verweermiddelen naar
voren te brengen. [3 Deze verweermiddelen moeten worden ingediend binnen een termijn van dertig dagen vanaf
de datum van de kennisgeving beoogd in het vierde lid.]3
Deze beslissing vermeldt het bedrag van de geldboete en is met redenen omkleed. Deze beslissing wordt bij
een ter post aangetekend schrijven meegedeeld aan de betrokken zelfstandige [5 of, in geval van een sanctie
bedoeld in artikel 17bis, §§ 1ter of 1quinquies, desgevallend aan de betrokken vennootschap]5. Deze mededeling
bevat eveneens een afschrift van de stukken die de toepassing van de administratieve geldboete staven,
alsmede een verzoek tot betaling van de administratieve geldboete.
[5 De kennisgeving van de mogelijkheid tot het opleggen van de administratieve geldboete dient te gebeuren
uiterlijk binnen een termijn van twaalf maanden na:
- de effectieve aansluiting bij een sociale verzekeringsfonds voor zelfstandigen in de gevallen bedoeld in artikel
17bis, § 1, 1° ;
- de kennisname van het feit door het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, voor wat
betreft de gevallen bedoeld in artikel 17bis, § 1, 2° en 3° en § 1bis;
- de vaststelling van de inbreuk, voor wat betreft de gevallen bedoeld in artikel 17bis, §§ 1ter, 1quater of
1quinquies.]5
[6 Indien de betrokkene noch in België, noch in het buitenland een gekende woonplaats of verblijfplaats heeft, of
indien de vennootschap geen gekend adres heeft, kan de kennisgeving van de mogelijkheid tot het opleggen van
```

### royal-decree-38-1967 p-a6871f1e056673b13f961a38 (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
de administratieve geldboete en de beslissing tot het opleggen van een administratieve geldboete met een
aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt,
meegedeeld worden aan de hoofdelijk aansprakelijke bedoeld in, naargelang het geval, artikel 15, § 1, derde lid,
```

### rsvz-index-royal-decree-2025-11-25 p-36536957895e4e7b599e5155 (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Tekst
```

### rsvz-index-royal-decree-2025-11-25 p-81cb17e8ca081ab0a73e28b2 (cited by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Artikel 1. Met het oog op de berekening van de bijdragen verschuldigd voor het jaar 2026:
1° wordt de breuk bedoeld in artikel 11, § 3, derde lid, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, vervangen bij de wet van 22 november 2013, vastgesteld op 676,50/630,85;
2° wordt de breuk bedoeld in artikel 14, § 1, van hetzelfde besluit, gewijzigd bij de wetten van 30 maart 1994, 21 december 2007, 22 november 2013 en 12 juli 2022, vastgesteld op 676,50/142,75.
```

### rsvz-index-royal-decree-2025-11-25 p-cb7f929800f8beb7018a62ca (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Art. 2. Dit koninklijk besluit treedt in werking op 1 januari 2026.
```

### royal-decree-38-1967 p-c287c94742d6a704410f9234 (cited by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
§ 4. De sanctie bedoeld in § 1, 2° en 3°, is niet van toepassing op de zelfstandigen die tegelijk een
vervangingsinkomen ontvangen en die ten gevolge van deze genoemde feiten tijdelijk het recht op dit
vervangingsinkomen verliezen of om die reden aan een andere administratieve of strafrechtelijke sanctie
onderworpen zijn.]1
----------
(1)<Ingevoegd bij W 2009-12-23/04, art. 87, 054; Inwerkingtreding : 01-04-2010>
(2)<W 2012-12-27/06, art. 42, 057; Inwerkingtreding : 10-01-2013>
(3)<W 2015-08-10/03, art. 20, 064; Inwerkingtreding : 28-08-2015>
(4)<W 2016-07-01/01, art. 14, 069; Inwerkingtreding : 01-07-2016. Temporeel toepassingsgebied en
overgangsbepalingen: art. 18 >
(5)<W 2023-12-22/06, art. 66, 098; Inwerkingtreding : 01-07-2024>
(6)<W 2025-07-18/06, art. 240, 099; Inwerkingtreding : 01-10-2025>
```

### royal-decree-38-1967 p-c86bfa37bb258569bb146e84 (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
artikel 17bis, § 1bis of artikel 17bis, § 1ter.]6
De erkende sociale verzekeringskassen voor zelfstandigen worden belast met de inning en de invordering van
de administratieve geldboete.
[5 In geval van een sanctie bedoeld in artikel 17bis, § 1, 1°, 2° en 3°, is het sociaal verzekeringsfonds waarbij de
zelfstandige aangesloten is of was voor de periode van de inbreuk, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1bis, is het sociaal verzekeringsfonds waarbij de betrokkene
fictief aangesloten was voor de periode van de inbreuk, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1ter, is het sociaal verzekeringsfonds waarbij de
vennootschap, in toepassing van artikel 89, § 1, van de wet van 30 december 1992 houdende sociale en diverse
bepalingen aangesloten is, op het ogenblik waarop de beslissing tot oplegging van de geldboete betekend wordt
of het laatst aangesloten was, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1quater, is het sociaal verzekeringsfonds waarbij de
zelfstandige aangesloten is op het ogenblik waarop de beslissing tot oplegging van de geldboete betekend wordt,
of het laatst aangesloten was, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1quinquies, is het sociaal verzekeringsfonds waarbij de
opdrachtgever of aannemer aangesloten is op het ogenblik waarop de beslissing tot oplegging van de geldboete
betekend wordt, of het laatst aangesloten was, bevoegd.]5
[2 In de gevallen bedoeld in het artikel 17bis, § 1bis, [3 wordt het bedrag van de ten onrechte betaalde bijdragen
door het betrokken fonds aangewend, na aftrek van de bedragen bijkomend ontvangen]3 voor beheerskosten,
voor de betaling van de boete die door de betrokken persoon verschuldigd is.]2
```

### royal-decree-38-1967 p-c9843e905de211d1e55aaaf6 (cited by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
[4 Vanaf de datum waarop het fonds een administratieve geldboete vordert, wordt elke daaropvolgende
betaling, in afwijking van de artikelen 1253 en 1256 van het Burgerlijk Wetboek, prioritair door het betrokken
fonds aangewend voor de betaling van die administratieve geldboete.]4
Voor wat betreft de inning en de invordering ervan worden deze administratieve geldboeten gelijkgesteld met
verschuldigde sociale bijdragen.]1
----------
Pagina 19 van 38 Copyright Belgisch S taatsblad 09-06-2026
(1)<Ingevoegd bij W 2009-12-23/04, art. 88, 054; Inwerkingtreding : 01-04-2010>
(2)<W 2012-12-27/06, art. 43, 057; Inwerkingtreding : 10-01-2013>
(3)<W 2015-12-16/28, art. 5, 067; Inwerkingtreding : 18-01-2016>
(4)<W 2016-07-01/01, art. 15, 069; Inwerkingtreding : 01-07-2016. Temporeel toepassingsgebied en
overgangsbepalingen: art. 18 >
(5)<W 2023-12-22/06, art. 67, 098; Inwerkingtreding : 01-07-2024>
(6)<W 2026-05-30/01, art. 143, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-6f73017ee65383cf65a7c6d6 (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Art. 17quater.[1 De zelfstandige [2 of, in geval van een sanctie bedoeld in artikel 17bis, §§ 1ter of 1quinquies,
desgevallend de betrokken vennootschap]2 die de beslissing, waarbij de administratieve geldboete wordt
opgelegd, betwist, kan op straffe van verval binnen een termijn van twee maanden vanaf de kennisgeving van de
beslissing, bij wege van een verzoekschrift beroep instellen bij de arbeidsrechtbank. Dit beroep schorst de
uitvoering van de beslissing waarbij de administratieve geldboete wordt opgelegd.
De bepaling van het eerste lid wordt vermeld in de beslissing waarbij de administratieve geldboete wordt
opgelegd.]1
----------
(1)<Ingevoegd bij W 2009-12-23/04, art. 89, 054; Inwerkingtreding : 01-04-2010>
(2)<W 2023-12-22/06, art. 68, 098; Inwerkingtreding : 01-07-2024>
```

### rsvz-withholding p-c3fc03a5300664c21c6d5630 (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Inhoudingsplicht in het sociaal statuut van de zelfstandigen
```

### rsvz-withholding p-1240245f018e3618a0ddb72c (cited by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Inhoudingsplicht vanaf 30 oktober 2026
De inhoudingsplicht in het sociaal statuut van de zelfstandigen zal van toepassing zijn vanaf 30 oktober 2026.
De inhoudingsplicht is een verplichting voor de opdrachtgevers en aannemers die activiteiten (laten) uitvoeren in de bouw- en schoonmaaksectoren om - op het ogenblik van de betaling - 15% van het factuurbedrag (exclusief btw) van de aannemer of onderaannemer waarop ze een beroep doen, in te houden als blijkt dat die laatste sociale schulden heeft in het kader van het sociaal statuut van de zelfstandigen.
Opgelet! Er bestaat ook een inhoudingsplicht voor de RSZ en de FOD Financiën.
```

### rsvz-withholding p-9bddda8c5a96cc9e748a5eaf (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Wat is de inhoudingsplicht?
De inhoudingsplicht in het sociaal statuut van de zelfstandigen geldt voor alle opdrachtgevers, aannemers en onderaannemers die:
werken in onroerende staat (laten) uitvoeren zoals bedoeld in artikel 30bis, §1, 1°, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (bouw- en schoonmaaksectoren) en;
waarvan de medecontractant sociale schulden heeft in het sociaal statuut van de zelfstandigen.
Opgelet! De inhoudingsplicht geldt niet voor particulieren die werken laten uitvoeren uitsluitend voor privédoeleinden.
```

### pc124-rest-days-royal-decree-2025-12-19 p-8faa034acf42d86a62788408 (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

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
Dossiernummer : 2025121937
Naar boven
Naar boven
```

### pc124-rest-days-royal-decree-2025-12-19 p-41c72e425c35f42875cc8335 (cited by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Titel
2025203499
19 DECEMBER 2025. - Koninklijk besluit tot wijziging van het koninklijk besluit van 18 mei 2022 tot vaststelling van de rustdagen als vermindering van de arbeidsduur, toegekend aan de werklieden tewerkgesteld door de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 31 december 2025
Nummer: 2025203499
bladzijde: 99243
Dossiernummer: 2025-12-19/37
Inwerkingtreding : 10 januari 2026
Deze tekst wijzigt de volgende tekst:
2022202768
```

### pc124-rest-days-royal-decree-2025-12-19 p-4445f23544d2cb2c5bb50673 (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Inhoudstafel
```

### pc124-rest-days-royal-decree-2025-12-19 p-c52c8a328f854f99ec96e303 (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Tekst
```

### pc124-rest-days-royal-decree-2025-12-19 p-3d7cc53f22a05f2740c3ed79 (cited by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Artikel 1. Artikel 5 van het koninklijk besluit van 18 mei 2022 tot vaststelling van de rustdagen als vermindering van de arbeidsduur, toegekend aan de werklieden tewerkgesteld door de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren, wordt vervangen als volgt:
"Art. 5. De werklieden, bedoeld in artikel 1, hebben in 2026 recht op zes rustdagen, als volgt vastgesteld:
- vrijdag 2 januari;
- vrijdag 15 mei;
- maandag 21 december;
- dinsdag 22 december;
- woensdag 23 december;
- donderdag 24 december.".
```

### pc124-rest-days-royal-decree-2025-12-19 p-434c3cbca9e2e4d28ee78350 (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Art. 2. De minister bevoegd voor Werk en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### pc124-rest-days-royal-decree-2025-12-19 p-71864037bbc0eadad8ae945c (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Handtekening
Gegeven te Brussel, 19 december 2025.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
De Minister van Sociale Zaken,
F. VANDENBROUCKE
```

### pc124-rest-days-royal-decree-2025-12-19 p-aeba983b1a1251111f33ccb1 (cited by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren, artikel 2, zesde lid, ingevoegd bij de wet van 12 augustus 2000;
Gelet op het koninklijk besluit van 18 mei 2022 tot vaststelling van de rustdagen als vermindering van de arbeidsduur, toegekend aan de werklieden tewerkgesteld door de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren;
Gelet op het advies van het Paritair Comité voor het bouwbedrijf, gegeven op 28 oktober 2025;
Gelet op advies nr. 78.431/16 van de Raad van State, gegeven op 24 november 2025, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk en de Minister van Sociale Zaken,
Hebben Wij besloten en besluiten Wij :
```

### pc124-rest-days-royal-decree-2025-12-19 p-b77c62d8c5af58b4949e4b7b (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2025/12/19/2025203499/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### pc124-rest-days-royal-decree-2022-05-18 p-f12dc18943440b7ffdd44159 (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Tekst
```

### pc124-rest-days-royal-decree-2022-05-18 p-bf374bde85103a0ca1f338b4 (cited by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de werklieden die ze tewerkstellen.
```

### pc124-rest-days-royal-decree-2022-05-18 p-2c36c4fe39bf7cee89c37692 (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Art. 2. De werklieden, bedoeld in artikel 1, hebben in 2023 recht op zes rustdagen, als volgt vastgesteld :
- 3 januari;
- 4 januari;
- 5 januari;
- 6 januari;
- 19 mei;
- 14 augustus.
```

### pc124-rest-days-royal-decree-2022-05-18 p-7f851a1becaa2ebb324233f3 (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Art. 4. De werklieden, bedoeld in artikel 1, hebben in 2025 recht op zes rustdagen, als volgt vastgesteld :
- 2 januari;
- 3 januari;
- 18 april;
- 2 mei;
- 30 mei;
- 22 december.
```

### pc124-rest-days-royal-decree-2022-05-18 p-d89d3a448645f87f15680173 (cited by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Art. 5.[1 De werklieden, bedoeld in artikel 1, hebben in 2026 recht op zes rustdagen, als volgt vastgesteld:
- vrijdag 2 januari;
- vrijdag 15 mei;
- maandag 21 december;
- dinsdag 22 december;
- woensdag 23 december;
- donderdag 24 december.]1
----------
(1)<KB 2025-12-19/37, art. 1, 002; Inwerkingtreding : 10-01-2026>
```

### pc124-rest-days-royal-decree-2022-05-18 p-720fc553b142a43acb602594 (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Art. 6. De minister bevoegd voor Werk en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### pc124-rest-days-royal-decree-2022-05-18-gazette p-6a799a0cff7b7e811fd45088 (cited by lk-84e79a18-becc-44f6-898b-3fd67e750169)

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
Inhoudstafel van 13 juni 2022
Numac : 2022202768
2022202768
```

### pc124-rest-days-royal-decree-2022-05-18-gazette p-b28de64fe9fb24b0f15740e3 (cited by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Federale Overheidsdienst Sociale Zekerheid en Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
18 MEI 2022. - Koninklijk besluit tot vaststelling van de rustdagen als vermindering van de arbeidsduur, toegekend aan de werklieden tewerkgesteld door de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren, artikel 2, zesde lid, ingevoegd bij de wet van 12 augustus 2000;
Gelet op het advies van het Paritair Comité voor het bouwbedrijf, gegeven op 10 februari 2022;
Gelet op de adviesaanvraag binnen dertig dagen, die op 31 maart 2022 bij de Raad van State is ingediend, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Overwegende dat het advies niet is meegedeeld binnen die termijn;
Gelet op artikel 84, § 4, tweede lid, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk en de Minister van Sociale Zaken,
Hebben Wij besloten en besluiten Wij :
```

### pc124-rest-days-royal-decree-2022-05-18-gazette p-33f939b22492849e6ce8a6ea (cited by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de werklieden die ze tewerkstellen.
```

### pc124-rest-days-royal-decree-2022-05-18-gazette p-f3594ab1c4b4292c6904e68d (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Art. 4. De werklieden, bedoeld in artikel 1, hebben in 2025 recht op zes rustdagen, als volgt vastgesteld :
- 2 januari;
- 3 januari;
- 18 april;
- 2 mei;
- 30 mei;
- 22 december.
```

### pc124-rest-days-royal-decree-2022-05-18-gazette p-bff3ef8bc73ba278dec80c54 (cited by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Art. 5. De werklieden, bedoeld in artikel 1, hebben in 2026 recht op zes rustdagen, als volgt vastgesteld :
- 2 januari;
- 7 april;
- 8 april;
- 15 mei;
- 21 december;
- 22 december.
```

### pc124-rest-days-royal-decree-2022-05-18-gazette p-b00824fef66d410d8cb3561a (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Art. 6. De minister bevoegd voor Werk en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Gegeven te Brussel, 18 mei 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
De Minister van Sociale Zaken,
F. VANDENBROUCKE
_______
Nota
(1) Verwijzingen naar het Belgisch Staatsblad :
Koninklijk besluit nr. 213 van 26 september 1983,
Belgisch Staatsblad van 7 oktober 1983.
Wet van 12 augustus 2000,
Belgisch Staatsblad van 31 augustus 2000.
```

### pc124-rest-days-royal-decree-2022-05-18-gazette p-d1241ae30d7caee5f46bf4e4 (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Art. 2. De werklieden, bedoeld in artikel 1, hebben in 2023 recht op zes rustdagen, als volgt vastgesteld :
- 3 januari;
- 4 januari;
- 5 januari;
- 6 januari;
- 19 mei;
- 14 augustus.
```

### pc124-rest-days-royal-decree-2026-10-04 p-827331443ac378eeec1ae4e7 (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de werklieden die ze tewerkstellen.
```

### pc124-rest-days-royal-decree-2026-10-04 p-145d096e0144318fa6bec905 (cited by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Art. 2. De werklieden, bedoeld in artikel 1, hebben in 2027 recht op zes rustdagen, als volgt vastgesteld:
- 2 november 2027;
- 3 november 2027;
- 4 november 2027;
- 5 november 2027;
- 12 november 2027;
- 24 december 2027.
```

### pc124-rest-days-royal-decree-2026-10-04 p-d8c2dd6136c5b4474ae5be2d (cited by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Art. 3. De werklieden, bedoeld in artikel 1, hebben in 2028 recht op zes rustdagen, als volgt vastgesteld:
- 4 januari 2028;
- 5 januari 2028;
- 6 januari 2028;
- 7 januari 2028;
- 26 mei 2028;
- 30 oktober 2028.
```

### pc124-rest-days-royal-decree-2026-10-04 p-9bb84bbb7e549e934f60179a (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Art. 4. De minister bevoegd voor Werk en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Nota
(1) Verwijzingen naar het Belgisch Staatsblad:
Koninklijk besluit nr. 213 van 26 september 1983,
Belgisch Staatsblad van 7 oktober 1983.
Wet van 12 augustus 2000,
Belgisch Staatsblad van 31 augustus 2000.
```

### flemish-permit-decree-2014 p-68dc43fc54eb7879ec94127b (context by lk-53ac5bda-c125-4904-aa32-7f38eac2e830)

```text
§ 3. Het bijstellen van de omgevingsvergunning, vermeld in dit artikel, verloopt overeenkomstig de bepalingen van afdeling 4 en 5.
```

### flemish-permit-decree-2014 p-6f46bbba925346795895dd90 (cited by lk-53ac5bda-c125-4904-aa32-7f38eac2e830)

```text
§ 1. De omgevingsvergunning vervalt van rechtswege in elk van de volgende gevallen:
1° als de verwezenlijking van de vergunde stedenbouwkundige handelingen niet wordt gestart binnen de twee jaar na het verlenen van de definitieve omgevingsvergunning;
2° als het uitvoeren van de vergunde stedenbouwkundige handelingen meer dan drie opeenvolgende jaren wordt onderbroken;
3° als de vergunde gebouwen niet winddicht zijn binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning;
4° als de exploitatie van de vergunde activiteit of inrichting niet binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning aanvangt;
5° als de kleinhandelsactiviteiten niet binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning aanvangen;
6° als de lasten die in de omgevingsvergunning zijn opgelegd niet zijn uitgevoerd binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning voor stedenbouwkundige handelingen.
De termijn, vermeld in het eerste lid, 1°, kan evenwel, op verzoek van de vergunninghouder, voor een periode van twee jaar verlengd worden als hij aantoont dat de niet-verwezenlijking het gevolg is van een vreemde oorzaak die hem niet kan worden toegerekend. De vergunninghouder dient de aanvraag van de verlenging, op straffe van verval, met een beveiligde zending en minstens drie maanden vóór het verstrijken van de oorspronkelijke vervaltermijn van twee jaar in bij de overheid die de vergunning heeft verleend. Die overheid weigert de aanvraag van de verlenging alleen als:
1° er geen sprake is van een vreemde oorzaak die niet aan de vergunninghouder kan worden toegerekend;
2° de aangevraagde en vergunde handelingen strijdig zijn met inmiddels gewijzigde stedenbouwkundige voorschriften of verkavelingsvoorschriften.
De overheid bezorgt haar beslissing uiterlijk de dag van het verstrijken van de oorspronkelijke vervaltermijn van twee jaar. Bij ontstentenis van een beslissing wordt de verlenging geacht te zijn goedgekeurd. Als de verlenging wordt goedgekeurd, worden de termijnen, vermeld in het eerste lid, 3°, 4°, 5° en 6°, ook met twee jaar verlengd.
Als de omgevingsvergunning uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, worden de termijnen van twee, drie of vijf jaar, vermeld in het eerste lid, gerekend per fase. Voor de tweede fase en de volgende fasen worden de termijnen van verval bijgevolg gerekend vanaf de aanvangsdatum van de fase in kwestie.
```

### flemish-permit-decree-2014 p-2cf5ce0b2338df0fb7bf02f0 (context by lk-53ac5bda-c125-4904-aa32-7f38eac2e830)

```text
§ 2. De omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit vervalt van rechtswege in elk van de volgende gevallen:
1° als de exploitatie van de vergunde activiteit of inrichting meer dan vijf opeenvolgende jaren wordt onderbroken;
2° als de ingedeelde inrichting vernield is wegens brand of ontploffing veroorzaakt ten gevolge van de exploitatie;
3° als de exploitatie op vrijwillige basis volledig en definitief wordt stopgezet overeenkomstig de voorwaarden en de regels, vermeld in het decreet van 9 maart 2001 tot regeling van de vrijwillige, volledige en definitieve stopzetting van de productie van alle dierlijke mest, afkomstig van een of meerdere diersoorten, en de uitvoeringsbesluiten ervan. De Vlaamse Regering kan nadere regels bepalen voor de inkennisstelling van de stopzetting.
§ 2/1. De omgevingsvergunning voor het uitvoeren van kleinhandelsactiviteiten vervalt van rechtswege als de kleinhandelsactiviteiten meer dan vijf opeenvolgende jaren worden onderbroken.
§ 2/2. De omgevingsvergunning voor het wijzigen van de vegetatie vervalt van rechtswege als het wijzigen van de vegetatie niet binnen twee jaar na het verlenen van de definitieve omgevingsvergunning aanvangt.
```

### flemish-permit-decree-2014 p-b2c06420749bd1db6615ee92 (context by lk-53ac5bda-c125-4904-aa32-7f38eac2e830)

```text
De termijnen van twee, drie of vijf jaar, vermeld in artikel 99, in voorkomend geval verlengd conform artikel 99, § 1 worden geschorst zolang een beroep tot vernietiging van de omgevingsvergunning aanhangig is bij de Raad voor Vergunningsbetwistingen, overeenkomstig hoofdstuk 9 behoudens indien de vergunde handelingen in strijd zijn met een vóór de definitieve uitspraak van de Raad van kracht geworden ruimtelijk uitvoeringsplan. In dat laatste geval blijft het eventuele recht op planschadevergoeding desalniettemin behouden.
De termijnen van twee, drie of vijf jaar, vermeld in artikel 99, in voorkomend geval verlengd conform artikel 99, § 1, worden geschorst tijdens het uitvoeren van de archeologische opgraving, omschreven in de archeologienota waarvan akte is genomen overeenkomstig artikel 5.4.9 van het Onroerenderfgoeddecreet van 12 juli 2013 en in de nota waarvan akte is genomen overeenkomstig artikel 5.4.17 van het Onroerenderfgoeddecreet van 12 juli 2013, met een maximumtermijn van een jaar vanaf de aanvangsdatum van de archeologische opgraving.
De termijnen van twee, drie of vijf jaar, vermeld in artikel 99, in voorkomend geval verlengd conform artikel 99, § 1, worden geschorst tijdens het uitvoeren van de bodemsaneringswerken van een bodemsaneringsproject waarvoor de OVAM overeenkomstig artikel 50, § 1, van het Bodemdecreet van 27 oktober 2006 een conformiteitsattest heeft afgeleverd, met een maximumtermijn van drie jaar vanaf de aanvangsdatum van de bodemsaneringswerken.
De termijnen van twee, drie of vijf jaar, vermeld in artikel 99, in voorkomend geval verlengd conform artikel 99, § 1, worden geschorst zolang een bekrachtigde beveiligingsmaatregel als vermeld in artikel 63, § 2, 1°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die de staking van handelingen oplegt, niet wordt opgeheven door de bevoegde toezichthouder of herstelinstantie, hetzij niet wordt opgeheven bij een in kracht van gewijsde gegane beslissing. De schorsing eindigt van rechtswege wanneer geen opheffing van de beveiligingsmaatregel wordt gevorderd of geen opheffing ervan wordt gedaan door de bevoegde toezichthouder of herstelinstantie binnen een termijn van twee jaar vanaf de bekrachtiging van de beveiligingsmaatregel.
```

### flemish-permit-decree-2014 p-ee5bdd5c2b1652da4e1b9e70 (cited by lk-53ac5bda-c125-4904-aa32-7f38eac2e830)

```text
Artikel 99, § 1, 6°, en artikel 102, § 1, eerste lid, 3°, en § 2, eerste lid, 4°, zijn van toepassing op vergunningsaanvragen die ingediend zijn vanaf 1 januari 2024.
```

### flemish-permit-decree-2014 p-2b4c22afa9172f5baf77c1bc (context by lk-53ac5bda-c125-4904-aa32-7f38eac2e830)

```text
In dit decreet wordt verstaan onder:
1° aanvraag: de aanvraag, het verzoek of het ambtshalve initiatief waarmee een of een combinatie van de procedures, vermeld in artikel 15, wordt opgestart;
2° aanvrager: de vergunningsaanvrager, de verzoeker of het bestuursorgaan dat het ambtshalve initiatief heeft genomen, die een van de inhoudelijke elementen, vermeld in artikel 15, of een combinatie ervan willen verkrijgen;
3° analoge beveiligde zending: een van de volgende betekeningswijzen:
a) een aangetekende brief;
b) een afgifte tegen ontvangstbewijs;
4° beroepsindiener: de persoon die conform artikel 52 beroep instelt;
5° betrokken publiek: elke natuurlijke persoon of rechtspersoon, alsook elke vereniging, organisatie of groep met rechtspersoonlijkheid die gevolgen ondervindt of waarschijnlijk ondervindt van of belanghebbende is bij de besluitvorming over de afgifte of bijstelling van een omgevingsvergunning of van vergunningsvoorwaarden waarbij niet-gouvernementele organisaties die zich voor milieubescherming inzetten, geacht worden belanghebbende te zijn;
6° beveiligde zending: een van de volgende betekeningswijzen:
a) een analoge beveiligde zending;
b) een digitale beveiligde zending;
7° DABM: het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
8° definitieve beslissing: een beslissing waartegen geen georganiseerd administratief beroep meer kan worden ingesteld;
9° digitale beveiligde zending:
a) het opladen van een dossierstuk in het omgevingsloket;
b) elke andere betekeningswijze die de Vlaamse Regering toelaat, waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
10° meldingsakte: het document waaruit blijkt dat de bevoegde overheid uitdrukkelijk of stilzwijgend akte heeft genomen van een melding;
11° MER: een milieueffectrapport over een project als vermeld in artikel 4.1.1, §1, 8°, van het DABM;
12° omgevingsbesluit: een beslissing over een aanvraag van een omgevingsvergunning op grond van een aanvraag tot wijziging van het vigerende plan van aanleg of ruimtelijk uitvoeringsplan voor een projectgebied als vermeld in ar- tikel 7.4.4/2 van de VCRO;
13° omgevingsloket: het digitale systeem dat Vlaanderen ter beschikking stelt om aanvragen, meldingen en beroepen in te dienen en te behandelen;
```

### flemish-vlarema-2012 p-38bab989024fd1bf158785ea (context by lk-052e3860-bb4c-4e09-8704-623372a565d2)

```text
De grondstofverklaring bevat de volgende gegevens :
1° het dossiernummer;
2° de identificatie van de aanvrager;
3° de identificatie van de grondstoffenproducent;
4° de naam van de grondstof en de beschrijving van het productieproces waaruit het oorspronkelijke materiaal is ontstaan;
5° de beoogde toepassing van de grondstof;
6° de voorwaarden voor het gebruik;
7° de geldigheidstermijn.
```

### flemish-vlarema-2012 p-0ef908ddeedf1dfae5ab60ee (cited by lk-052e3860-bb4c-4e09-8704-623372a565d2)

```text
Tijdens het transport en de opslag van grondstoffen wordt door de houder van de grondstoffen, op verzoek, een bewijs van de grondstofverklaring voorgelegd aan de toezichthouder.
In de grondstofverklaring kan afgeweken worden van de verplichting, vermeld in het eerste lid.
De houder van de grondstofverklaring neemt de voorwaarden voor het gebruik van de grondstof, vermeld in de grondstofverklaring, op in een schriftelijke overeenkomst die wordt ondertekend door de houder van de grondstofverklaring en door elke gebruiker van de grondstof. Een wijziging van de voorwaarden moet meegedeeld worden aan elke gebruiker, en resulteert in een aanpassing van de schriftelijke overeenkomst die ondertekend wordt door de houder van de grondstofverklaring en door elke gebruiker van de grondstof die verder gebruik wil maken van de grondstof.
De grondstofverklaringen zijn beschikbaar in het webloket voor grondstofverklaringen op de website van de OVAM en in het online register, vermeld in artikel 2.4.3.2.
```

### flemish-vlarema-2012 p-f2c604880d50caedc44bab7d (context by lk-052e3860-bb4c-4e09-8704-623372a565d2)

```text
§ 1. De OVAM kan de grondstofverklaring opheffen als :
1° de toezichthouder of de OVAM vaststelt, rekening houdend met alle systematische en toevallige fouten van de monsterneming en de analyse, dat de samenstelling van het materiaal niet voldoet aan de toepasselijke voorwaarden van dit besluit;
2° er zich wijzigingen voordoen aan onder meer het productieproces, de behandeling voor nuttige toepassing of de toepassing van het betreffende materiaal, waardoor het materiaal niet meer voldoet aan de voorwaarden van dit besluit.
3° het gebruik van de grondstof niet in overeenstemming is met de grondstofverklaring;
4° de grondstoffenproducent of in afwijking daarvan, de persoon die in zijn naam optreedt, niet voldoet aan de verplichtingen, vermeld in artikel 2.3.1.3/2;
5° in het aanvraagdossier van de grondstofverklaring inhoudelijk foutieve gegevens worden vermeld die bepalend waren voor de aflevering van de grondstofverklaring;
6° nieuwe wetenschappelijke kennis over de ongunstige effecten op het milieu of de menselijke gezondheid van de materialen die het voorwerp uitmaken van de grondstofverklaring, of vaststellingen op het terrein wijzen op verhoogde ongunstige effecten op het milieu of de menselijke gezondheid door het gebruik van de materialen die het voorwerp uitmaken van de grondstofverklaring.
De OVAM brengt de houder van de grondstofverklaring met een beveiligde zending op de hoogte van het voornemen tot opheffing.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-58d80095f69d3ade95b76b0f (cited by lk-0a12c7f7-44c2-42e4-8313-388173041193)

```text
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-318b775b2aa503d04fa0bc85 (context by lk-0a12c7f7-44c2-42e4-8313-388173041193)

```text
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarema-2012 p-4ea884d78be7df3cd13ba0d0 (context by lk-19a211c0-07b7-41f8-8364-9f1c29a6fb9a)

```text
§2. Het gebruik van een niet-vormgegeven bouwstof moet gebeuren volgens de lijst van toepassingen van bodemmaterialen voor bouwkundig bodemgebruik, vermeld in artikel 171 van het VLAREBO, tenzij het anders bepaald is in de grondstofverklaring of in de afleveringsbon in het geval van gerecycleerde granulaten onder het eenheidsreglement.
```

### flemish-vlarema-2012 p-27d22b7550958b4c596182f6 (cited by lk-19a211c0-07b7-41f8-8364-9f1c29a6fb9a)

```text
§3. Bouwstoffen komen niet in aanmerking voor het ophogen van terreinen en het aanvullen van bouwputten, tenzij het anders bepaald is in de grondstofverklaring.
Bouwstoffen die gebruikt worden in tijdelijke werfconstructies voor het toegankelijk maken of het inrichten van de werf moeten worden verwijderd voor de oplevering van de werken als ze hun functie hebben vervuld, tenzij ze binnen de werf als bouwstoffen kunnen gebruikt worden.
```

### flemish-vlarema-2012 p-45f454f7db862ffb70a52b6b (context by lk-19a211c0-07b7-41f8-8364-9f1c29a6fb9a)

```text
...
```

### flemish-vlarema-2012 p-452e00c74f4a40ba2b78068e (context by lk-19a211c0-07b7-41f8-8364-9f1c29a6fb9a)

```text
De kosten voor de inname en verwijdering van het olie- en vethoudend scheepsbedrijfsafval worden in eerste instantie betaald door de beheerders van de havens en de waterwegen. De beheerders kunnen die kosten verhalen op het Instituut voor het Transport langs de Binnenwateren vzw.
De beheerders van de havens en de waterwegen zijn verplicht om per kwartaal de volgende gegevens te rapporteren aan het Instituut voor het Transport langs de Binnenwateren vzw :
1° de totale hoeveelheid ingenomen en verwijderd olie- en vethoudend afval;
2° de totale inname- en verwijderingskosten voor de hoeveelheden, vermeld in 1°.
```

### flemish-vlarema-2012 p-7f66c9b54f33c8add2a385aa (cited by lk-19a211c0-07b7-41f8-8364-9f1c29a6fb9a)

```text
Deze afdeling bevat de voorwaarden die moeten zijn vervuld bij het gebruik van grondstoffen.
```

### flemish-vlarema-2012 p-bf9cab783203a8a1c3a3760d (cited by lk-19a211c0-07b7-41f8-8364-9f1c29a6fb9a)

```text
Als de gebruiksvoorwaarden, vermeld in deze afdeling, niet worden gerespecteerd of als de grondstoffen niet worden gebruikt voor de in de grondstofverklaring opgenomen toepassing, worden de betreffende materialen beschouwd als afvalstoffen.
De grondstoffen blijven ook tijdens het transport en gedurende de tussentijdse opslag met het oog op het effectieve gebruik grondstoffen.
```

### flemish-vlarema-2012 p-b01d554b6ecb156072f15239 (context by lk-19a211c0-07b7-41f8-8364-9f1c29a6fb9a)

```text
Het gebruik van behandeld zuiveringsslib is alleen toegelaten als aan de volgende voorwaarden wordt voldaan :
1° de concentraties in de bodem, bepaald volgens punt 4 en 5 van bijlage 2.3.1.D, overschrijden voor geen enkel metaal de concentraties, vermeld in bijlage 2.3.1.E;
2° de bodem bezit een pH-waarde die hoger is dan 6;
3° bij de toepassing op grasland of akkerland wordt injectie in de bodem toegepast of wordt het behandeld zuiveringsslib onmiddellijk ondergeploegd.
Het gebruik van behandeld zuiveringsslib is verboden :
1° op weideland dat wordt beweid of op velden voor de teelt van voedergewassen als die voedergewassen worden geoogst vóór het verstrijken van een wachttermijn van ten minste zes weken;
2° op groente- en fruitaanplant gedurende de groeiperiode, met uitzondering van de aanplant van fruitbomen;
3° op bodems die bestemd zijn voor de teelt van groenten of vruchten die normaliter in rechtstreeks contact met de bodem staan en die normaliter rauw worden geconsumeerd, gedurende een periode van tien maanden, voorafgaand aan de oogst en tijdens de oogst zelf;
4° in gebieden die volgens de vigerende plannen van aanleg overeenstemmen met een van de bestemmingen, opgesomd onder bestemmingstype I van het VLAREBO, in stadstuinen en op alle verstedelijkte plaatsen die toegankelijk zijn voor publiek.
```

### flemish-vlarema-2012 p-f1db50ba7883f675d626fc35 (cited by lk-19a211c0-07b7-41f8-8364-9f1c29a6fb9a)

```text
De voorwaarden voor gebruik, vermeld in afdeling 2 van bijlage 2.2, gelden voor het gebruik van grondstoffen als bouwstoffen.
```

### flemish-vlarema-2012 p-36282197b9cda7561fcdf662 (context by lk-19a211c0-07b7-41f8-8364-9f1c29a6fb9a)

```text
Met behoud van de toepassing van andere wettelijke bepalingen neemt de kabel- en leidingbeheerder die een kabel of leiding definitief buiten dienst stelt volgens afnemende prioriteit, de volgende initiatieven voor het beheer van die kabel of leiding:
1° ze hergebruikt de kabel of leiding of delen ervan voor het oorspronkelijke doel of voor een ander doel, eventueel op een andere locatie;
2° ze hergebruikt de onderscheiden stoffen of materialen waaruit die kabel of leiding bestaat;
3° ze neemt de kabel of leiding weg die zichtbaar is in de opgebroken sleuf en beheert ze vervolgens volgens de regels die gelden voor het beheer van afvalstoffen;
4° ze laat de kabel of leiding ter plaatse nadat ze alle nodige maatregelen heeft genomen om schade en verontreiniging ten gevolge van de kabel of leiding of de aanwezigheid ervan te voorkomen;
5° ze neemt de kabels en leidingen weg wanneer geen van de vorige initiatieven aangewezen is.
Het bepalen van de te nemen maatregelen en de uitvoering ervan gebeurt met toepassing van de best beschikbare technieken. Daarbij houdt men in het bijzonder rekening met de gevaarseigenschappen van de kabels en leidingen of van de stoffen of materialen waaruit ze bestaan, zowel in eigen beheer als in de onmiddellijke nabijheid.
De kabel- en leidingbeheerder informeert de beheerder van het openbaar domein over de initiatieven en maatregelen die overeenkomstig het eerste lid worden genomen en over de termijn waarbinnen die worden uitgevoerd. De termijn mag, als de kabels en leidingen overeenkomstig het eerste lid, 3° en 5° weggenomen worden, niet meer dan 36 maanden bedragen na het definitief buiten dienst stellen van de kabel of leiding, tenzij de openbaar domeinbeheerder verzoekt de termijn te verlengen.
```

### flemish-vlarema-2012 p-873fb0821dd13c858368ac09 (context by lk-19a211c0-07b7-41f8-8364-9f1c29a6fb9a)

```text
12° bouwstof: materiaal dat, naargelang de toepassing en voor zover beschikbaar, voldoet aan bouwtechnische geharmoniseerde Europese normen of standaarden, standaardbestekken, voorschriften van de Vlaamse overheid, gestandaardiseerde bouwtechnische specificaties of andere bouwtechnische voorschriften;
13° brandstofresten: afval van reguliere brandstoffen die zijn bestemd voor het aandrijven van motoren, al dan niet vermengd met afvalolie;
14° brekerzeefzand : zand dat afkomstig is van het zeven, voorafgaand aan het breken van puin met uitzondering van asfaltpuin en freesasfalt;
15° calorische waarde : stookwaarde bij constante druk of onderste verbrandingswaarde nat;
15/1° categorie 3-materiaal: categorie 3-materiaal als vermeld in artikel 10 van de verordening (EG) 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van verordening (EG) nr. 1774/2002;
15°/2 CMA: compendium voor de monsterneming en analyse in het kader van het Materialendecreet en het Bodemdecreet als vermeld in het VLAREL
16° compost : het stabiele, gehygiëniseerde en humusrijke eindproduct van de compostering van selectief ingezameld organisch-biologisch afval en ander biologisch materiaal;
17° compostering : gecontroleerd proces waarbij in aanwezigheid van zuurstof, door natuurlijke opwarming als gevolg van microbiële afbraakprocessen, organisch-biologisch afval en organisch-biologisch materiaal onder gecontroleerde omstandigheden worden omgezet in een gehygiëniseerd, gestabiliseerd en gehomogeniseerd product dat als bodemverbeterend middel kan worden gebruikt. Het composteerproces kan voorafgegaan worden door een anaerobe vergistingsstap;
18° recyclagepark : een met toepassing van titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid vergunde inrichting waar particulieren en eventueel ook bedrijven onder toezicht op vastgestelde dagen en uren bepaalde gesorteerde huishoudelijke afvalstoffen en eventueel met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen kunnen deponeren;
19° dierlijke en plantaardige vetten en oliën : alle eetbare dierlijke of plantaardige oliën en vetten, en een mengsel ervan, die geschikt zijn om aangewend te worden bij het frituren van voedingsmiddelen, als vermeld in het koninklijk besluit van 22 januari 1988 betreffende het gebruik van eetbare oliën en voedingsvetten bij het frituren van voedingsmiddelen, door huishoudens of professionele gebruikers;
20° digestaat : het eindproduct van de anaerobe vergisting van selectief ingezameld organisch-biologisch afval, eventueel samen met mest of energiegewassen, met inbegrip van de nabehandeling;
21° drukwerk : dagbladen, weekbladen, maandbladen, tijdschriften, periodieken, gratis regionale pers, gratis publicaties, telefoongidsen en reclamedrukwerk die verdeeld worden in het Vlaamse Gewest;
22° eindverkoper : iedere natuurlijke persoon of rechtspersoon die in het Vlaamse Gewest producten te koop aanbiedt aan de consument;
23° elektrische en elektronische apparatuur, afgekort EEA: apparaten die om naar behoren te werken, afhankelijk zijn van elektrische stromen of elektromagnetische velden en apparaten voor het opwekken, overbrengen en meten van die stromen en velden, die bedoeld zijn voor gebruik met een spanning van maximaal 1000 volt bij wisselstroom en 1500 volt bij gelijkstroom en die onderworpen zijn aan de aanvaardingsplicht, vermeld in artikel 3.4.4.1;
23° /1 elektronische melding: elke melding die voldoet aan de voorwaarden, vermeld in artikel 2281 van het Burgerlijk Wetboek, via de elektronische webloketten op de website van de OVAM;
24° EURAL-code : een code uit de lijst van afvalstoffen, vermeld in bijlage 2.1;
25° financieringsovereenkomst: een lenings-, lease-, huur- of afbetalingsovereenkomst of een regeling met betrekking tot enig product, ongeacht of volgens die overeenkomst of regeling, dan wel volgens een aanvullende overeenkomst of regeling, eigendomsoverdracht van het product zal of kan plaatsvinden;
25° /1 folies: folies die worden gebruikt als secundaire verpakking of tertiaire verpakking;
25°/2 gehalte gerecycleerde kunststoffen, uitgedrukt in procent: het gehalte aan gerecycleerde kunststoffen in een materiaal of product wordt bepaald als de verhouding van de massa gerecycleerde kunststoffen tot de totale massa kunststoffen in het materiaal of product, vermenigvuldigd met 100;
25°/3 gemengd bouw- en sloopafval: de fractie van het bouw- en sloopafval die niet gescheiden wordt aangeboden of ingezameld;
```

### flemish-vlarema-2012 p-aa31101884c11e8409b33408 (cited by lk-19a211c0-07b7-41f8-8364-9f1c29a6fb9a)

```text
26° geneeskundige of diergeneeskundige behandeling : elke behandeling, met of zonder instrumenten, die erop gericht is de lichamelijke en de geestelijke gezondheid van de mens of van het dier te bevorderen of te controleren. Medisch onderzoek in laboratoria en alle behandelingen in mortuaria, in onderzoeksinrichtingen, in bloedtransfusiecentra en in instellingen voor forensische geneeskunde worden ook als een geneeskundige of diergeneeskundige behandeling beschouwd;
27° geneeskundige praktijk : elke praktijk of groepspraktijk van een arts, tandarts, dierenarts of van een andere zelfstandige beoefenaar van een geneeskundig beroep, waar geneeskundige of diergeneeskundige behandelingen worden verstrekt of die de basis vormt voor de niet-georganiseerde thuisverzorging, alsook alle organisaties voor thuisverzorging, alle dierenklinieken en alle instellingen voor verzorging, vermeld in 43°, en alle andere psychiatrische ziekenhuizen dan de psychiatrische ziekenhuizen, vermeld in 42° ;
28° gerecycleerde brokken : brokken die afkomstig zijn van afgebroken, al dan niet gewapende betonmassieven, of van herwonnen steen of herwonnen bewerkte breuksteen, of van afgebroken baksteenmassieven;
29° gerecycleerde granulaten : granulaten die ontstaan door mechanische behandeling van anorganisch materiaal dat afkomstig is van bouwkundige constructies, zoals betongranulaat, asfaltgranulaat, menggranulaat,
metselwerkgranulaat, gerecycleerde brokken, brekerzand van asfalt, brekerzeefzand, sorteerzeefgranulaat en sorteerzeefzand en die gecertificeerd zijn volgens het eenheidsreglement gerecycleerde granulaten;
30° gft-afval: het keuken- en tuinafval dat afkomstig is van het gescheiden ingezamelde organische deel van het huishoudelijk afval. Het omvat composteerbaar keukenafval en etensresten en het gedeelte van het tuinafval dat bestaat uit niet-houtig, fijn materiaal;
31° gratis publicaties : elk drukwerk dat gratis verspreid wordt en dat geen reclamedrukwerk of gratis regionale pers is;
32° gratis regionale pers : alle drukwerk met vast verschijningsritme dat gratis verspreid wordt, met uitsluiting van het drukwerk dat uitgaat van een adverteerder of een daartoe opgerichte groep van adverteerders, waarin op jaarbasis minimaal 30 % van de gedrukte oppervlakte besteed wordt aan artikelen met algemene informatie;
33° groenafval : het composteerbaar organisch afval dat onder meer vrijkomt in tuinen, plantsoenen, parken, oevers van waterlopen en wegbermen en natuurgebieden;
34° grofvuil : afvalstoffen die ontstaan door de normale werking van een particuliere huishouding, en de vergelijkbare afvalstoffen die door hun omvang, hun aard of hun gewicht niet in de recipiënt voor huisvuilophaling kunnen worden geborgen en die huis aan huis worden ingezameld, alsook de restfractie die overblijft voor verbranden of storten na aanbieding in het recyclagepark;
35° grondstoffen : bijproducten of materialen die het einde van de afvalfase hebben bereikt, overeenkomstig artikel 36, 37 of 39 van het Materialendecreet;
36° grondstoffenproducent : elke natuurlijke persoon of rechtspersoon waarvan de activiteit bijproducten of materialen die het einde van de afvalfase hebben bereikt, voortbrengt, overeenkomstig artikel 36, 37 of 39 van het Materialendecreet;
37° grondstoffengebruiker : elke natuurlijke of rechtspersoon die bijproducten of materialen die het einde van de afvalfase hebben bereikt, overeenkomstig artikel 36, 37 of 39 van het materialendecreet, inzet in zijn procesvoering;
38° ...;
39° ...;
40° houder van pcb-houdende apparaten : de natuurlijke persoon of rechtspersoon die pcb's of een pcb-houdend apparaat in zijn bezit heeft;
40° /1 huishoudelijk restafval: de fractie van huishoudelijke afvalstoffen die niet selectief wordt aangeboden of ingezameld, inclusief niet-selectief ingezameld afval van straatvuilnisbakjes in beheer van de gemeenten of intergemeentelijke samenwerkingsverbanden, alsook het straat- en veegvuil en het afval van het opruimen van sluikstorten;
40° /2 in hoofdzaak residentiële gebouwen: gebouw of gebouwen waarvan de woonfunctie ten minste zesenzestig procent omvat van het totale betrokken bouwvolume; het betrokken bouwvolume is de som van de bouwvolumes van alle gebouwen opgenomen in dezelfde omgevingsvergunning;
41° ingedeelde inrichting : een inrichting waar een activiteit wordt uitgeoefend die is opgenomen in de indelingslijst, vermeld in 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
42° instelling voor geneeskunde : alle openbare en private ziekenhuizen, met uitzondering van de psychiatrische ziekenhuizen, alle poliklinieken, alle vaste of mobiele instellingen en eenheden of inrichtingen die geneeskundige behandelingen verstrekken aan ambulante of bedlegerige patiënten, alle psychiatrische ziekenhuizen op de campus van een ziekenhuis die behoren tot dezelfde inrichtende macht, alle rust- en verzorgingstehuizen op de campus van een ziekenhuis en die behoren tot dezelfde inrichtende macht en niet onder de erkenning van een rusthuis vallen, alle psychiatrische verzorgingstehuizen die gelegen zijn op de campus van een ziekenhuis en behoren tot dezelfde inrichtende macht, alle laboratoria en onderzoeksinrichtingen die, intern of extern aan een instelling verbonden, voor die instellingen en voor geneeskundige praktijken onderzoeken verrichten, alle laboratoria van de farmaceutische nijverheid, alle mobiele of vaste bloedtransfusiecentra, alle mortuaria waar lijkverzorging wordt uitgevoerd, en alle instellingen voor forensische geneeskunde;
```

### flemish-vlarema-2012 p-36a3d93033e508f43fe5eac7 (context by lk-19a211c0-07b7-41f8-8364-9f1c29a6fb9a)

```text
43° instelling voor verzorging : alle andere rust- en verzorgingstehuizen dan de rust- en verzorgingstehuizen, vermeld in 42°, alle rusthuizen, al dan niet met rvt-woongelegenheid, alle dagverzorgingscentra en alle andere psychiatrische verzorgingstehuizen dan de psychiatrische verzorgingstehuizen, vermeld in 42° ;
44° inzamelaar : de natuurlijke persoon of rechtspersoon die overgaat tot de inzameling van afvalstoffen;
44° /1 keukenafval en etensresten: alle voedselresten, met inbegrip van afgewerkte bak- en braadolie afkomstig van restaurants, cateringfaciliteiten en keukens, met inbegrip van centrale keukens en keukens van huishoudens;
45° kga : klein gevaarlijk afval van huishoudelijke oorsprong en van vergelijkbare bedrijfsmatige oorsprong als vermeld in punt 54°;
46° kringloopcentrum : een door de OVAM erkende rechtspersoon die over een inzamelingsdienst, sortering en verkoopsruimte beschikt en die in een binnen zijn erkenning afgebakend verzorgingsgebied potentieel herbruikbare goederen inzamelt, opslaat, sorteert, herstelt en verkoopt met producthergebruik als doel;
47° kunststof: een polymeer in de zin van artikel 3, lid 5, van Verordening (EG) nr. 1907/2006 van 18 december 2006 van het Europees Parlement en de Raad inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie, waaraan additieven of andere stoffen kunnen zijn toegevoegd en dat als een structureel hoofdbestanddeel van eindproducten kan worden gebruikt;
48° landbouwfolie : kunststoffolie die wordt gebruikt in het kader van een landbouw, tuinbouw- of veeteeltactiviteit, met uitzondering van verpakkingen als vermeld in het samenwerkingsakkoord van 4 november 2008 betreffende de preventie en het beheer van verpakkingsafval;
49° ...;
50° Materialendecreet : het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
50° /1 matrassen: producten die bestemd zijn om op te slapen en te rusten, die geschikt zijn voor het gebruik door de mens voor een lange periode, die bestaan uit een sterke hoes, gevuld met kernmaterialen, en die kunnen worden geplaatst op een bestaande ondersteunende bedstructuur, inclusief toppers. Een topper is een dunne matras die bovenop de normale matras wordt gelegd;
51° medisch afval : een bijzondere afvalstof die bestaat uit alle afvalstoffen, ongeacht de aard, het voorkomen of de samenstelling, die afkomstig zijn van geneeskundige of diergeneeskundige behandelingen;
52° menggranulaat : granulaat dat afkomstig is van het breken van metselwerk en beton, zodat het mengsel een minimaal gehalte aan beton bevat;
53° meststof of bodemverbeterend middel : elke stof waaraan een specifieke werking ter bevordering van de plantaardige productie wordt toegeschreven als vermeld in de federale wetgeving betreffende de handel in meststoffen en bodemverbeterende middelen en teeltsubstraten;
54° met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen : bedrijfsafvalstoffen van vergelijkbare aard, samenstelling en hoeveelheid als huishoudelijke afvalstoffen, die ontstaan ten gevolge van activiteiten die van dezelfde aard zijn als activiteiten van de normale werking van een particuliere huishouding;
55° metselwerkgranulaat : granulaat dat afkomstig is van het breken van metselwerk;
56° milieutechnische eenheid : de milieutechnische eenheid, vermeld in artikel 1.1.2 van titel II van het VLAREM;
57° decreet betreffende de omgevingsvergunning : het decreet van 25 april 2014 betreffende de omgevingsvergunning;
58° minister : de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid;
59° niet-vormgegeven bouwstof : bouwstof die niet aan alle criteria van een vormgegeven bouwstof voldoet;
60° olie : alle soorten smeerolie of industriële olie, op minerale, synthetische, plantaardige of dierlijke basis, in het bijzonder olie voor verbrandingsmotoren, transmissiesystemen, alsook olie voor machines, turbines, warmteoverdracht en hydraulische systemen met uitzondering van pcb-oliën;
```

### flemish-vlarema-2012 p-a535ec9ef7e867cac7f7e7b5 (context by lk-19a211c0-07b7-41f8-8364-9f1c29a6fb9a)

```text
In het kader van een driejarig teeltplan mag om de drie jaar het drievoud gebruikt worden van de dosis, berekend op basis van de samenstelling en de gebruiksvoorwaarden, vermeld in bijlage 2.3.1.C.
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-2b55a28b-46af-4faf-8613-1a159f6c636c, lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56, lk-a0888021-6403-43ae-83e1-749d1579abbf, lk-a5176ac4-fb20-40f9-8fa1-0bc281a6495d)

```text
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | | | | | | | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
6.1. | 1° | a) | | | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | | | 3 | | | | O
6.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3 | | | | O
6.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 2 | T | | | A
6.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | T | | | A
6.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 1 | T | B | M2 | A
6.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
6.2. | 1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
6.2. | 1° | a) | | | maximaal 2,5 ha | | | 2 | | | | O
6.2. | 1° | b) | | | meer dan 2,5 ha | | | 1 | | B | M2 | A
6.2. | 2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
6.2. | 2° | a) | | | maximaal 10 ha | | | 2 | | | | O
6.2. | 2° | b) | | | meer dan 10 ha | | | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3
| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-2b55a28b-46af-4faf-8613-1a159f6c636c, lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56, lk-a0888021-6403-43ae-83e1-749d1579abbf, lk-a5176ac4-fb20-40f9-8fa1-0bc281a6495d)

```text
| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3
6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
7.1. | 1° | tot en met 1000 ton | | | | | | 3 | | | | B
7.1. | 2° | van meer dan 1000 ton tot en met 10.000 ton | | | | | | 2 | G | | | B
7.1. | 3° | van meer dan 10.000 ton | | | | | | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
7.11. | 1° | organisch-chemische producten, zoals:
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-2b55a28b-46af-4faf-8613-1a159f6c636c, lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56, lk-a0888021-6403-43ae-83e1-749d1579abbf, lk-a5176ac4-fb20-40f9-8fa1-0bc281a6495d)

```text
7.11. | | a) | | | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | zwavelhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | fosforhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | f) | | | halogeenhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | g) | | | Organometaalverbindingen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | h) | | | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | i) | | | synthetische rubber | | | 1 | G,M,X | A | M1 | B,S
7.11. | | j) | | | kleurstoffen en pigmenten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | k) | | | tensioactieve stoffen en tensiden | | | 1 | G,M,X | A | M1 | B,S
7.11. | 2° | anorganisch-chemische producten, zoals:
7.11. | | a) | | | van gassen, zoals ammoniak, chloor of chloorwaterstof, fluor of fluorwaterstof, kooloxiden, zwavelverbindingen, stikstofoxiden, waterstof, zwaveldioxide, carbonylchloride | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | van zuren, zoals chroomzuur, fluorwaterstofzuur, fosforzuur, salpeterzuur, zoutzuur, zwavelzuur, oleum, zwaveligzuur | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | van basen, zoals ammoniumhydroxide, kaliumhydroxide, natriumhydroxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | van zouten, zoals ammoniumchloride, kaliumchloraat, kaliumcarbonaat, natriumcarbonaat, perboraat, zilvernitraat | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | van niet-metalen, metaaloxiden of andere anorganische verbindingen, zoals calciumcarbide, silicium, siliciumcarbide, titaandioxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | 3° | fosfaat-, stikstof- of kaliumhoudende meststoffen (enkelvoudige of samengestelde meststoffen) | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 4° | farmaceutische producten met inbegrip van tussenproducten | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 5° | explosieven | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarema-2012 p-924f69bc071cf068795c0e01 (context by lk-470a2ac8-80f7-47d5-8d50-a412f135d245)

```text
g) maximum drie stukken metaal met een oppervlakte van meer dan 0,25 m2 of met een lengte van meer dan 1 m;
h) maximum drie stukken recycleerbaar textielafval met een oppervlakte van meer dan 0,25 m2;
i) maximum drie stukken puin met een oppervlakte van meer dan 0,5 m2;
j) maximum zestig liter puinafval;
k) maximum één pakket transparante of witte kunststoffolie van meer dan 30 liter;
l) maximum drie stukken EPS en recycleerbare harde kunststoffen met een oppervlakte van meer dan 0,5 m2;
m) maximum vijftig stukken PMD;
n) nul afvalbanden;
o) nul stukken gevaarlijk afval, AEEA, kga, asbestcement en asbesthoudende en asbestverdachte afvalstoffen;
p) Nul stukken niet-teerhoudend asfaltpuin, funderingsmaterialen die niet conform de bepalingen van het eenheidsreglement gerecycleerde granulaten kunnen verwerkt worden met een korrelgrootte boven 60 mm;
q) Nul stukken cellenbeton met een korrelgrootte boven 60 mm;
r) Nul stukken gipskartonplaten, gipsblokken met een oppervlakte van meer dan 0,5 m²;
De inzamelaar, afvalstoffenhandelaar of -makelaar is tot 1 januari 2023 vrij om zelf te kiezen of hij al dan niet overgaat tot nasortering om de hoeveelheden, vermeld in het eerste lid, punt 1°, te halen, alsook welke middelen hij daarvoor gebruikt.
De inzamelaar, afvalstoffenhandelaar of -makelaar is vrij om te bepalen of gesloten zakken worden geopend en of de inhoud daarvan wordt nagesorteerd. Ondoorzichtige zakken met een inhoud van meer dan 60 liter tellen mee voor de hoeveelheden, vermeld in het eerste lid, punt 1°. Ondoorzichtige zakken met een inhoud tot en met 60 liter tellen niet mee voor de hoeveelheden, vermeld in het eerste lid, punt 1°, en moeten niet geopend worden.
De inzamelaar, afvalstoffenhandelaar of -makelaar is vanaf 1 januari 2023 vrij om zelf te kiezen of hij al dan niet overgaat tot nasortering om de hoeveelheden, vermeld in het eerste lid, punt 2°, te halen, alsook welke middelen hij daarvoor gebruikt. De inzamelaar, afvalstoffenhandelaar of -makelaar is vrij om te bepalen of gesloten zakken worden geopend en of de inhoud daarvan wordt nagesorteerd. De hoeveelheden, vermeld in het eerste lid, punt 2°, moeten evenwel gehaald worden en zijn van toepassing op al het afval dat zich in zakken bevindt.
Zowel voor als na 1 januari 2023 gelden de volgende bepalingen:
1° sterk vervuild papier en karton en sterk vervuilde kunststoffen worden als niet-recycleerbaar beschouwd en mogen nog in het restafval aanwezig zijn dat naar verbranding wordt afgevoerd of verbrand wordt;
2° het verkleinen van stukken afval, voorafgaand aan een proces van nasortering, is alleen toegestaan indien dit gevolgd wordt door het gebruik van een geautomatiseerde sorteerlijn die erop gericht is de fracties vermeld in het eerste lid, punt 1° en punt 2° uitgebreid na te sorteren. Het verkleinen voorafgaand aan het gebruik van de sorteerlijn is enkel toegestaan als dat de effectiviteit van het sorteerproces aantoonbaar ten goede komt en ervoor zorgt dat er bij de nasortering meer recycleerbaar of gevaarlijk afval uitgehaald wordt. In ieder geval moet de verkleining voorafgaand aan de sorteerlijn beperkt worden tot stukken afval die zonder verkleining niet door een sorteerlijn verwerkt kunnen worden. De allergrootste stukken afval en gevaarlijk afval moeten voorafgaand aan het verkleinen nog maximaal door een kraan of handmatig worden uitgesorteerd. Het is verboden om te verkleinen alleen om de bepalingen rond stukgrootte makkelijker te behalen. Als er nog verkleind wordt na het sorteerproces, moet een controle van de hoeveelheden, vermeld in het eerste lid, punt 1° en punt 2°, nog mogelijk zijn voorafgaand aan dat verkleiningsproces en gelden de voorschriften omtrent de hoeveelheden ook voorafgaand aan dat verkleiningsproces;
3° als er een nasortering gebeurt, gelden de voorschriften over de hoeveelheden, vermeld in het eerste lid, punt 1° en 2°, op het bedrijfsrestafval dat de laatste stap van het sorteerproces heeft ondergaan alvorens het afval naar verbranding wordt afgevoerd. Degene die een nasortering verricht, kan duidelijk aantonen hoe het sorteerproces in elkaar zit, wat de laatste stap is en welk afval op de site al alle stappen heeft ondergaan. Als dat niet kan, gelden de voorschriften over de hoeveelheden, vermeld in het eerste lid, punt 1° en 2°, op al het afval dat aanwezig is op de site;
4° het sorteer(zeef)residu van bedrijfsrestafval wordt als brandbare afvalstof beschouwd en mag dus conform artikel 4.5.1 niet gestort worden, ook niet na verdere verwerking. Dit materiaal komt niet in aanmerking voor de afwijkingen, vermeld in artikel 4.5.1, tweede lid, ook niet na verdere verwerking.
```

### flemish-vlarema-2012 p-0228b9e3e01162c7381e1ca2 (cited by lk-470a2ac8-80f7-47d5-8d50-a412f135d245)

```text
De volgende algemene vervoersvoorwaarden zijn van toepassing op elk vervoer van afvalstoffen, inclusief op het laden en lossen van die afvalstoffen :
1° de afvalstoffen moeten degelijk zijn verpakt;
2° de vervoerders en de afvalstoffenproducenten die met eigen transportmiddelen de eigen afvalstoffen vervoeren, moeten de verschillende soorten afvalstoffen die gescheiden worden aangeboden, van elkaar gescheiden houden en moeten de gevaarlijke afvalstoffen gescheiden houden van de niet-gevaarlijke afvalstoffen;
3° het is verboden afvalstoffen te verdunnen als vermeld in artikel 4.4.2;
4° de vervoersmiddelen en de recipiënten moeten technisch geschikt zijn voor de afvalstoffen die worden vervoerd, en moeten over de nodige keuringsattesten en certificaten beschikken. Ze moeten in goede staat van werking worden gehouden;
5° de vervoersmiddelen en de recipiënten moeten in- en uitwendig worden gereinigd om vermenging van verschillende soorten afvalstoffen te vermijden;
6° bij calamiteiten moeten onmiddellijk efficiënte maatregelen worden genomen om hinder en schade voor mens en milieu zo veel mogelijk te beperken. Daarvoor zijn de nodige kennis, richtlijnen en middelen beschikbaar. De afvalstoffen mogen in geen geval rechtstreeks naar het grondwater, de openbare riolering of het oppervlaktewater worden afgevoerd. Ze moeten worden verzameld en verwerkt overeenkomstig de aard van de afvalstoffen;
7° de vervoerder en de afvalstoffenproducent die met eigen transportmiddelen de eigen afvalstoffen vervoert, mogen afvalstoffen alleen vervoeren als er een identificatieformulier als vermeld in artikel 6.1.1.2, bijgevoegd is;
8° de vervoerder moet de start van het vervoer en de afgifte van de afvalstoffen registreren in het digitale identificatieformulier.
Punt 4°, 5° en 6° zijn niet van toepassing op de actoren, vermeld in artikel 6.1.1.2, § 1, 2° tot en met 8°.
```

### flemish-vlarema-2012 p-cebc472d79ad4a24750f688d (context by lk-470a2ac8-80f7-47d5-8d50-a412f135d245)

```text
Verschillende inzamelaars, afvalstoffenhandelaars of -makelaars kunnen samenwerken om een afvalstof in te zamelen en naar een vergunde verwerker af te voeren. In dat geval wordt contractueel vastgelegd hoe de verplichtingen waaraan de inzamelaar, afvalstoffenhandelaar of -makelaar onderhevig is in het kader van hoofdstuk 6 en 7 van dit besluit verdeeld worden over de verschillende betrokken inzamelaars, afvalstoffenhandelaars of -makelaars. Hierbij worden tenminste de volgende verantwoordelijkheden contractueel verdeeld en vastgelegd:
1° wie staat in voor de opmaak van het identificatieformulier, zoals vermeld in artikel 6.1.1.2 §2 derde lid;
2° wie staat in voor de melding in MATIS, zoals vermeld in onderafdeling 7.3.4
3° wie staat in voor het bijhouden van het afvalstoffenregister, zoals vermeld in artikel 7.2.1.2;
4° wie staat in voor het treffen van de regelingen met de verwerker van de afvalstoffen bij uitvoer buiten het Vlaamse gewest
Als niet aan al de voorwaarden, vermeld in het eerste lid, is voldaan, zijn alle actoren betrokken in de samenwerking elk afzonderlijk verantwoordelijk voor alle verplichtingen, vermeld in dit artikel.
De betrokken inzamelaars, afvalstoffenhandelaars of -makelaars bewaren de overeenkomst minstens tot vijf jaar na de einddatum van het contract
```

### flemish-vlarema-2012 p-3dfc4130cb203197cba5e1a6 (context by lk-470a2ac8-80f7-47d5-8d50-a412f135d245)

```text
§2. Bestaande ondergrondse drukloze pvc-buizen met een diameter als vermeld in paragraaf 1, eerste lid, voor de afvoer van regen- en afvalwater, aanbesteed door de overheid, die al in gebruik genomen zijn vóór 1 januari 2027, vallen niet onder het verbod, vermeld in paragraaf 1.
Ondergrondse drukloze pvc-buizen met een diameter als vermeld in paragraaf 1, eerste lid, voor de afvoer van regen- en afvalwater, uit bestaande voorraden, die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, kunnen nog tot en met 31 december 2029 in gebruik worden genomen.
```

### flemish-vlarema-2012 p-bde5aea1c8e6ae8b253fd14c (cited by lk-470a2ac8-80f7-47d5-8d50-a412f135d245)

```text
§ 1. Een identificatieformulier is aanwezig tijdens het vervoer van alle afvalstoffen, met uitzondering van :
1° de inzameling in één ophaalronde van huishoudelijke afvalstoffen, met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen of niet-gevaarlijke bedrijfsafvalstoffen;
2° de particulier die zijn afvalstoffen naar inzamelpunten van afvalstoffen brengt;
3° de zelfstandige of kleine ondernemer, die geen afvalstoffenverwerker is, met minder dan tien werknemers, die de afvalstoffen waarvan hij de producent is, naar inzamelpunten van afvalstoffen brengt;
4° de afvalstoffenproducent van afvalstoffen die zijn ontstaan uit verleende onderhoudsdiensten bij derden, die de afvalstoffen naar zijn bedrijfsterrein of naar een verwerkingsinrichting brengt;
5° de leverancier van goederen die in het kader van de terugnameplicht, van de aanvaardingsplicht of van vrijwillige terugname, ter gelegenheid van een levering van goederen, lege verpakkingen of afgedankte goederen naar zijn bedrijfsterrein of naar een inzamelpunt voor afgedankte goederen brengt;
6° de houder van afvalstoffen die in het kader van de terugnameplicht, de aanvaardingsplicht of een vrijwillige terugname de afvalstoffen terugbrengt naar zijn leverancier van soortgelijke goederen;
7° het kringloopcentrum of het hergebruikcentrum voor EEA dat de ingezamelde afgedankte EEA, die een visuele voorselectie op herbruikbaarheid hebben ondergaan, vervoert naar een hergebruikcentrum voor EEA, met het oog op de voorbereiding voor hergebruik;
8° de afvalstoffenproducenten die hun afvalstoffen via pijpleidingen vervoeren.
9° de inzamelaar, afvalstoffenhandelaar of -makelaar die niet-gevaarlijke afvalstoffen van een recyclagepark naar een inzamelpunt van afvalstoffen of naar een verwerkingsinrichting brengt;
10° de afvalstoffenproducent die in het kader van een collectieve regeling met andere bedrijven die gevestigd zijn op hetzelfde bedrijventerrein, de eigen bedrijfsafvalstoffen vervoert naar een inzamelpunt van afvalstoffen op het bedrijventerrein waar hij zelf gevestigd is, en dat alleen voor die bedrijven bedoeld is, waarbij tijdens het transport het terrein niet verlaten wordt of de kortste route genomen wordt. Het bedrijventerrein is officieel ruimtelijk bestemd als bedrijventerrein en bevindt zich niet in een zeehavengebied.
De uitzondering op het gebruik van een identificatieformulier geldt met behoud van de verplichte afgifte van bedrijfsafvalstoffen tegen de ontvangst van een afgiftebewijs als vermeld in artikel 25 van het Materialendecreet.
De OVAM stelt een model van identificatieformulier ter beschikking via haar website.
Het is mogelijk een digitaal identificatieformulier te gebruiken na voorafgaande goedkeuring door de OVAM. De gegevens op het identificatieformulier moeten altijd voorgelegd kunnen worden aan de toezichthouder. Vanaf 1 januari 2023 is het verplicht om een digitaal identificatieformulier te gebruiken, afgeleverd door een systeem dat door de OVAM werd goedgekeurd.
```

### flemish-vlarema-2012 p-829637951309e1486bd5123c (context by lk-470a2ac8-80f7-47d5-8d50-a412f135d245)

```text
§ 2. Het identificatieformulier voor niet-gevaarlijke afvalstoffen bevat ten minste de volgende gegevens :
1° twee unieke volgnummers: een eerste start met een drielettercode die het systeem identificeert waarmee het identificatieformulier is aangemaakt, het tweede heeft de vorm van een Universally Unique Identifier. Minstens een van de twee voormelde volgnummers wordt gevisualiseerd op het identificatieformulier;
2° datum van vervoer;
3° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de afvalstoffenproducent en in geval van zeeschepen de naam van het schip en het adres van de ligplaats, of van de afvalstoffenverwerker die de afvalstoffen afvoert vanaf de eigen inrichting, en het adres van verzending van de afvalstoffen;
4° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de inzamelaar, afvalstoffenhandelaar of -makelaar, als dat van toepassing is;
5° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vervoerders;
6° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de verwerker, met vermelding van de aard van de verwerking (R- of D-code, vermeld in afdeling 4.2);
7° omschrijving, hoeveelheid in ton en de EURAL-codes van de afvalstoffen, vermeld in bijlage 2.1;
8° vanaf 1 januari 2023, de geo-locatie van de start van het transport en de geo-locatie van de afgifte van de afvalstoffen door de inzamelaar, afvalstoffenhandelaar of -makelaar of de afvalstoffenproducent die zelf regelingen treft voor zijn afvalstoffen
Het identificatieformulier voor gevaarlijke afvalstoffen bevat ten minste de volgende gegevens :
1° twee unieke volgnummers: een eerste start met een drielettercode die het systeem identificeert waarmee het identificatieformulier is aangemaakt, het tweede heeft de vorm van een Universally Unique Identifier. Minstens een van de twee voormelde volgnummers wordt gevisualiseerd op het identificatieformulier;
2° datum van vervoer;
3° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de afvalstoffenproducent en in geval van zeeschepen de naam van het schip en het adres van de ligplaats, of van de afvalstoffenverwerker die de afvalstoffen afvoert vanaf de eigen inrichting, en het adres van verzending van de afvalstoffen;
4° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de inzamelaar, afvalstoffenhandelaar of -makelaar, als dat van toepassing is;
5° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vervoerders;
6° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de verwerker, met vermelding van de aard van de verwerking (R- of D-code, vermeld in afdeling 4.2) en de gebruikte techniek van de verwerking;
7° omschrijving, hoeveelheid in ton, chemische samenstelling en de EURAL-codes van de afvalstoffen, vermeld bijlage 2.1;
8° fysische eigenschappen van de afvalstoffen;
9° type en aantal verpakkingen;
10° speciale instructies voor het transport, indien van toepassing;
```

### flemish-vlarema-2012 p-91028574efa37b6962f182df (context by lk-470a2ac8-80f7-47d5-8d50-a412f135d245)

```text
De toepassing van één van de volgende verwijderingshandelingen of de afvoer van afvalstoffen met het oog op het toepassen van één van de volgende verwijderingshandelingen, is verboden :
EU-code
handelingen
D2
uitrijden (bijvoorbeeld biologische afbraak van vloeibaar of slibachtig afval in de bodem)
D3
injectie in de diepe ondergrond (bijvoorbeeld injectie van verpompbare afvalstoffen in putten, zoutkoepels of in natuurlijk gevormde holten)
D11
verbranding op zee
```

### flemish-vlarema-2012 p-abd0b71b906a8873a9ef23cb (cited by lk-470a2ac8-80f7-47d5-8d50-a412f135d245)

```text
Het is verboden om een afvalstof of beoogde grondstof te mengen met een of meer andere materialen om door de lagere concentratie van een of meer in de afvalstof aanwezige stoffen :
1° voor de aldus verdunde afvalstof een verwijderingsmethode in aanmerking te laten komen die voor de niet-verdunde afvalstof niet is toegelaten;
2° een afvalstof die moet worden verwijderd, alsnog nuttig te kunnen toepassen;
3° een afvalstof of beoogde grondstof die niet in aanmerking komt om te worden aangewend als of om te worden omgevormd tot een grondstof, alsnog te kunnen aanwenden als of om te vormen tot een grondstof.
```

### flemish-vlarema-2012 p-52d71bc504eb02c4b56490d4 (context by lk-470a2ac8-80f7-47d5-8d50-a412f135d245)

```text
Het gebruik van stortkokers om huishoudelijke afvalstoffen af te voeren in appartementsgebouwen, is verboden.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-e96adc33059c2333115452c6 (context by lk-481aff2f-35b0-4baa-b000-c1a54146f908)

```text
ART 12. (vanaf 2026-11-03)
In artikel 4.1.5.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 3 mei 2019, worden de volgende wijzigingen aangebracht:
1° aan paragraaf 1 wordt een tweede lid toegevoegd, dat luidt als volgt:
“Monitoringresultaten worden op zodanige wijze geregistreerd, verwerkt en gepresenteerd dat de bevoegde autoriteit de naleving van de vergunningsvoorwaarden eenvoudig kan controleren.”;
2° paragraaf 3 wordt vervangen door wat volgt:
“§3. In geval van schending van een milieuvoorwaarde inzake geïntegreerde preventie en bestrijding van verontreiniging, inzake voorkoming of beperking van emissies in lucht, water en bodem of inzake voorkoming van het ontstaan van afvalstoffen, brengt de exploitant van een inrichting die onder het toepassingsgebied valt van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies en emissies uit de veehouderij (geïntegreerde preventie en bestrijding van verontreiniging), de toezichthouder daarvan onmiddellijk op de hoogte en treft de exploitant onmiddellijk de nodige maatregelen om ervoor te zorgen dat op een zo kort mogelijke termijn weer aan de geschonden milieuvoorwaarde wordt voldaan.
Als de werking van infrastructuur voor afvalwater, in geval van indirecte lozing, of een al dan niet grensoverschrijdende drinkwaterbron nadelig kan worden beïnvloed, waarschuwt de exploitant bovendien, als die bij de exploitant bekend is, onmiddellijk de beheerder van de installatie in kwestie met opgave van de maatregelen die zijn getroffen om de schadelijke gevolgen van de verontreiniging voor de mens en het milieu af te wenden of te herstellen.
Als de schending van een milieuvoorwaarde, vermeld in het eerste lid, een direct gevaar voor de menselijke gezondheid oplevert of als ze onmiddellijke en aanzienlijk nadelige gevolgen voor het milieu dreigt te hebben, stopt de exploitant de exploitatie van de inrichting, vermeld in het eerste lid, of het deel ervan onmiddellijk, tenzij de door de exploitant genomen maatregelen vermeld in het eerste lid en de eventuele aanvullende door de toezichthouder opgelegde maatregelen waarborgen dat op een zo kort mogelijke termijn weer aan de geschonden milieuvoorwaarde wordt voldaan.”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-652395a368d8d4b270640c81 (cited by lk-481aff2f-35b0-4baa-b000-c1a54146f908)

```text
ART 13. (vanaf 2026-11-03)
In artikel 4.1.8.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 26 juni 1996 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 juni 2023, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt in het eerste lid tussen de woorden “getroffen ter” en de zinsnede “uitvoering van titel III van het decreet van 5 april 1995” het woord “gedeeltelijke” ingevoegd;
2° in paragraaf 1, tweede lid, wordt punt 1° opnieuw opgenomen in de volgende lezing:
“1° een ingedeelde inrichting of activiteit, ingedeeld in de eerste klasse waarvoor verplichtingen inzake zelfcontrole gelden die voortkomen uit de omgevingsvergunning;”;
3° in paragraaf 1, tweede lid, wordt in punt 2° de zinsnede “elke ingedeelde inrichting of activiteit, die al dan niet deel uitmaakt van een milieutechnische eenheid, waarvan de totale emissie, afkomstig van de inrichtingen of activiteiten” vervangen door de woorden “een ingedeelde inrichting of activiteit waarvan de totale emissie die afkomstig is van de inrichtingen of activiteiten”;
4° in paragraaf 1, tweede lid, worden in punt 3° de woorden “alle inrichtingen” vervangen door de woorden “een ingedeelde inrichting of activiteit”;
5° in paragraaf 1, tweede lid, wordt punt 4° vervangen door wat volgt:
“4° een ingedeelde inrichting of activiteit waarvan een of meer inrichtingen of activiteiten aangeduid zijn met een M1 of M2 in de zesde kolom van de indelingslijst;”;
6° in paragraaf 1, tweede lid, wordt in punt 5° het woord “ inrichtingen” vervangen door de woorden “een ingedeelde inrichting of activiteit”;
7° in paragraaf 2 wordt de zin “Indien, overeenkomstig § 1, 2° de drem-pelwaarde voor ten minste één parameter overschreden is, dan blijven de bepalingen van deze afdeling gedurende de drie daaropvolgende jaren van toepassing op de inrichting en op de betrokken milieutechnische eenheid tenzij de verlaging van de emissies beneden de drempelwaarden wordt bewerk-stelligd door een permanente saneringsmaatregel.” vervangen door de zin “Als een ingedeelde inrichting of activiteit overeenkomstig §1, tweede lid, 2°, de drempelwaarde van de bijlage bij het besluit van de Vlaamse regering van 2 april 2004 tot invoering van het integrale milieujaarverslag voor ten minste één parameter overschrijdt, blijven de bepalingen van deze afdeling gedurende de drie daaropvolgende jaren van toepassing, tenzij de verlaging van de emissies beneden de drempelwaarden wordt bewerkstelligd door een permanente sane-ringsmaatregel.”;
8° paragraaf 3 wordt vervangen door wat volgt:
“§3. De toezichthoudende overheid kan een exploitant verzoeken om aan te tonen dat de ingedeelde inrichting of activiteit al of niet onder de toepassing van deze afdeling valt.”;
9° paragraaf 3bis wordt opgeheven;
10° in paragraaf 4 wordt de zinsnede “van het deelformulier «Luchtemissies » en het deelformulier « Wateremissies »” opgeheven;
11° in paragraaf 4 worden de woorden “moet er optimaal gebruik worden gemaakt” vervangen door de woorden “wordt er optimaal gebruikgemaakt”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-985cfa78e3af15632b0a623a (context by lk-481aff2f-35b0-4baa-b000-c1a54146f908)

```text
ART 14. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-1995 p-0ab6e9ae32706fd01536c7e4 (context by lk-481aff2f-35b0-4baa-b000-c1a54146f908)

```text
ART. 4.1.8.1. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-1995 p-d6bd304a5dc71b13e1501ae1 (cited by lk-481aff2f-35b0-4baa-b000-c1a54146f908)

```text
§ 1. De bepalingen van deze afdeling zijn getroffen ter gedeeltelijke uitvoering van titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
De bepalingen van deze afdelingen zijn van toepassing op :
1° een ingedeelde inrichting of activiteit, ingedeeld in de eerste klasse waarvoor verplichtingen inzake zelfcontrole gelden die voortkomen uit de omgevingsvergunning;
2° een ingedeelde inrichting of activiteit waarvan de totale emissie die afkomstig is van de inrichtingen of activiteiten voor ten minste één relevante verontreinigende stof in het beschouwde jaar groter is dan de drempelwaarden, vermeld in de overzichtstabel van verontreinigende stoffen in de deelformulieren «Luchtemissies » en « Wateremissies » van het integrale milieujaarverslag waarvan het model is gevoegd als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag. Voor de lozing van afvalwater, ongeacht of dat wordt afgevoerd voor zuivering in externe afvalwaterzuiveringsinstallaties, geldt de verplichting pas vanaf een vergund of werkelijk geloosd debiet van meer dan 1 m3 per uur, 10 m3 per dag en/of 250 m3 per maand. Ingeval het werkelijk geloosde debiet maar niet het vergunde debiet onder dit minimumdrempel ligt, moet het werkelijk geloosde debiet gestaafd worden aan de hand van debietmetingen. Als de totale emissie alleen met een bepaalde onzekerheidsmarge bekend is, moet het maximum binnen de onzekerheidsmarge vergeleken worden met die drempelwaarden om uit te maken of de bepalingen van deze afdeling van toepassing zijn op de inrichting;
3° een ingedeelde inrichting of activiteit met een totaal finaal energiegebruik van tenminste 0,1 petajoule per jaar;
4° een ingedeelde inrichting of activiteit waarvan een of meer inrichtingen of activiteiten aangeduid zijn met een M1 of M2 in de zesde kolom van de indelingslijst;
5° een ingedeelde inrichting of activiteit met een opslagcapaciteit voor stuivende stoffen van meer dan 50.000 m2 grondoppervlakte, inrichtingen met een gemiddelde overslaghoeveelheid van stuivende stoffen over de drie voorgaande kalenderjaren van meer dan 700 000 ton per jaar en inrichtingen met een verwachte overslaghoeveelheid van stuivende stoffen van meer dan 700 000 ton per jaar.
```

### flemish-vlarem-ii-1995 p-eb3537e571214dd8a41c2adb (context by lk-481aff2f-35b0-4baa-b000-c1a54146f908)

```text
§ 2. Als een ingedeelde inrichting of activiteit overeenkomstig §1, tweede lid, 2°, de drempelwaarde van de bijlage bij het besluit van de Vlaamse regering van 2 april 2004 tot invoering van het integrale milieujaarverslag voor ten minste één parameter overschrijdt, blijven de bepalingen van deze afdeling gedurende de drie daaropvolgende jaren van toepassing, tenzij de verlaging van de emissies beneden de drempelwaarden wordt bewerkstelligd door een permanente saneringsmaatregel. De exploitant moet daarvan het bewijs kunnen leveren aan de toezicht­houdende overheid die de termijn maximaal kan ver­korten tot 2 jaar.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-beedfee72dbd1deae376dcfc (cited by lk-481aff2f-35b0-4baa-b000-c1a54146f908)

```text
Artikel 4.1.8.2 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 2 april 2004, wordt vervangen door wat volgt:
“Art. 4.1.8.2. §1. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, vult jaarlijks in het jaar dat volgt op het kalenderjaar waarop het jaarverslag betrekking heeft, het milieujaarverslag in via de digitale rapporteringstoepassing.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-9ce7dac0055dd3b12c54a413 (cited by lk-481aff2f-35b0-4baa-b000-c1a54146f908)

```text
§2. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, §1, 1°, dient in het eerste jaar na de opstart van de bedrijvigheid een milieujaarverslag in. Andere ingedeelde inrichtingen of activiteiten als vermeld in artikel 4.1.8.1, §1, die nieuw in bedrijf worden genomen, dienen in het jaar dat volgt op het eerste volledige kalenderjaar van bedrijvigheid, het eerste jaarverslag in.”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-64369122499b8761ad741200 (context by lk-481aff2f-35b0-4baa-b000-c1a54146f908)

```text
ART 15. (vanaf 2026-11-03)
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 2 mei 2025, wordt afdeling 4.1.9, die bestaat uit artikel 4.1.9.1.1 tot en met 4.1.9.3.1, vervangen door wat volgt:
“Afdeling 4.1.9 Bedrijfsinterne milieuzorg
Onderafdeling 4.1.9.1. Algemeen
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-237647af439dc8d14a0e1e3d (context by lk-481aff2f-35b0-4baa-b000-c1a54146f908)

```text
Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-2ff4013acf9f2da7caaf1394 (cited by lk-481aff2f-35b0-4baa-b000-c1a54146f908)

```text
ART 76. (vanaf 2026-11-03)
De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-7e3265b63f4315364c58ce53 (context by lk-481aff2f-35b0-4baa-b000-c1a54146f908)

```text
ART 77. (vanaf 2026-11-03)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56, lk-a0888021-6403-43ae-83e1-749d1579abbf, lk-a5176ac4-fb20-40f9-8fa1-0bc281a6495d)

```text
4.3. | c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
4.3. | c) | 1° | | | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | c) | 1° | | | ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | c) | 2° | | | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | | | A
4.3. | c) | 2° | | | ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T | | | A
4.3. | c) | 3° | | | | meer dan 200 kW | | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | | | | | | | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | | | | | | | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
4.6. | a) meer dan 150 kg organisch oplosmiddel per uur | | | | | | | 1 | G,M,T,X | A | M1 | B,S
4.6. | b) meer dan 200 ton per jaar | | | | | | | 1 | G,M,T,X | A | M1 | B,S
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | | | | | | | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | | | | | | | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
5.3. | 1° | a) | | meer dan 0,5 ton tot en met 1 ton | | | | 3
5.3. | | b) | | meer dan 1 ton tot en met 2 ton | | | | 3 | | | | A
5.3. | 2° | meer dan 2 ton | | | | | | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56, lk-a5176ac4-fb20-40f9-8fa1-0bc281a6495d)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56, lk-a5176ac4-fb20-40f9-8fa1-0bc281a6495d)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (cited by lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56, lk-a5176ac4-fb20-40f9-8fa1-0bc281a6495d)

```text
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
17.1.2.1. | 1° | 300 liter tot en met 1000 liter | | | | | 3
17.1.2.1. | 2° | meer dan 1000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.1. | 3° | meer dan 10.000 liter | | | | | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
17.1.2.2. | 1° | tot en met 3000 liter | | | | | 3
17.1.2.2. | 2° | van meer dan 3000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.2. | 3° | van meer dan 10.000 liter | | | | | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.1. | 1° | meer dan1 kg tot en met 100 kg | | | | | 3
17.3.1. | 2° | meer dan 100 kg tot en met 1 ton | | | | | 2 | | | | A
17.3.1. | 3° | meer dan 1 ton | | | | | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56, lk-a5176ac4-fb20-40f9-8fa1-0bc281a6495d)

```text
-« muziek » : alle vormen van muziekemissie, elektronisch versterkt en voortkomend uit blijvende of tijdelijke geluidsbronnen;
- « muziekactiviteit » : elke activiteit, al dan niet ingedeeld, waarbij muziek wordt geproduceerd;
- « bijzondere gelegenheid » : zoals kermis, carnaval, muziekfestival, fuif, schoolfeest, jaarfeest van een vereniging, huwelijksfeest, jubileumviering en andere bijzondere feesten en festiviteiten;
-"drempelwaarde": waarde van Lden of Lnight, en waar passend Lday en Levening, als bepaald door de Vlaamse Regering, bij overschrijding waarvan de bevoegde instanties beperkingsmaatregelen in overweging nemen of opleggen; de drempelwaarden kunnen verschillend zijn voor verschillende typen lawaai (lawaai door weg-, spoorweg- of luchtverkeer, industrielawaai enz.), verschillende omgevingen en verschillende gevoeligheden van bevolkingsgroepen voor lawaai; zij kunnen ook verschillend zijn voor bestaande en nieuwe situaties (bij verandering van de situatie wat de geluidsbron of het omgevingsgebruik betreft);
Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen, ingedeeld volgens rubriek 16.3.1 (afdeling 4.5.7)
1° laad- en losverrichtingen : de verrichtingen die bestaan uit het laden en lossen van goederen én het manoeuvreren van de vrachtwagen om de inrichtingen, vermeld in artikel 4.5.7.0.1, te bevoorraden;
2° het laden en lossen van goederen : het laden en lossen van goederen uit een geparkeerde vrachtwagen aan de bedrijfseigen laad- en losplaats, inclusief de handelingen die dit mogelijk moeten maken, zoals het openen en sluiten van deuren en poorten. Pauzes en andere onderbrekingen worden hierbij niet omvat;
3° manoeuvreren van de vrachtwagen : de bewegingen en manoeuvres van de vrachtwagen op het perceel of de percelen, gebruikt door de inrichting, met als doel de bedrijfseigen laad- en losplaats te bereiken om goederen te laden en te lossen of het terrein na het laden en lossen van goederen aan de laad- en losplaats te verlaten, inclusief het stilleggen en het opstarten van de motor en het stationair draaien van de motor in afwachting van de uitvoering van bewegingen en manoeuvres;
4° dagrand :
a) ochtenddagrand : de periode van 6 tot 7 uur;
b) avonddagrand : de periode van 19 tot 23 uur;
5° een inpandige laad- en losplaats : een laad- en losplaats in een afgesloten gebouw, waarbij de volledige vrachtwagen in dat gebouw geparkeerd wordt en waarbij goederen alleen geladen en gelost worden als de toegangspoorten van het gebouw gesloten zijn;
6° een overdekte laad- en losplaats : een laad- en losplaats met een overkapping die altijd minstens de volledige laadruimte van de vrachtwagen overdekt;
7° een laad- en losplaats in open lucht : een laad- en losplaats die geen overdekte of inpandige laad- en losplaats is;
8° laad- en losverrichtingen met geluidsarm materieel : de laad- en losverrichtingen waarbij materiaal gebruikt wordt overeenkomstig de criteria, vermeld in bijlage 4.5.7.4;
9° één belevering : de uitvoering van laad- en losverrichtingen waarbij één vrachtwagen de inrichting bevoorraadt met één lading van goederen;
10° de dichtstbijzijnde woningen : de woningen waar ter hoogte van de ramen het hoogste geluidsniveau wordt verwacht ten gevolge van de laad- en losverrichtingen;
DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN
- "pathogeen micro-organisme of organisme": het geheel van menselijke, fytopathogene en zoöpathogene agentia van risiconiveau 2, 3 en 4, bedoeld in artikel 5.51.3.1, § 2, van dit besluit;
- "organismen die zich actief kunnen verspreiden": de eukaryoten die behoren tot de insecten, de ongewervelde dieren, de vissen, de vogels, de knaagdieren, de lagomorfen en de planten die kunnen bestuiven;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56, lk-a5176ac4-fb20-40f9-8fa1-0bc281a6495d)

```text
- "ongeval": elk incident tijdens het ingeperkt gebruik waarbij onbedoeld een significante hoeveelheid pathogene en/ of genetisch gemodificeerde micro-organismen of organismen vrijkomt waardoor de menselijke gezondheid of het milieu onmiddellijk of op termijn in gevaar kan worden gebracht.
- "gebruiker" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- "genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO)" : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
- "technisch deskundige" : de sectie Bioveiligheid en Biotechnologie van het Wetenschappelijk Instituut voor Volksgezondheid (SBB), vermeld in artikel 4 van het samenwerkingsakkoord van 25 april 1997 tussen de Federale Staat en de Gewesten betreffende de administratieve en wetenschappelijke coördinatie inzake bioveiligheid, die conform artikel 12, § 2, van het voormelde samenwerkingsakkoord, op basis van een bevoegdheidsdelegatie de evaluatie van de bioveiligheid uitvoert;
- "bevoegde instantie" : de afdeling milieu, bevoegd voor de omgevingsvergunning.
DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)
- ALGEMENE DEFINITIES
1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;
2° CLP-verordening : verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006;
3° gevaarlijke gassen : de samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
4° gevaarlijke producten : de stoffen en mengsels, vermeld in artikel 3 van de CLP-verordening;
5° gevarencategorie : een onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse op basis van de criteria volgens de CLP-verordening;
6° gevarenklasse : de aard van het fysische, gezondheids- of milieugevaar, volgens de CLP-verordening;
7° gevarenpictogram : de grafische voorstelling die bestaat uit een symbool en andere grafische elementen, zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het gevaar in kwestie te verstrekken, volgens de CLP-verordening;
8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :
a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;
b) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;
De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56, lk-a5176ac4-fb20-40f9-8fa1-0bc281a6495d)

```text
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;
e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;
Gevaarlijke gassen
- "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
- "gesloten opslagplaats": een opslagplaats in een gesloten lokaal of in een ruimte die voor meer dan drie vierde van de omtrek van de opslagplaats gesloten is;
- "opslagcapaciteit": het totaal waterinhoudsvermogen van de recipiënten, zowel de volle als de ledige, die maximaal opgeslagen worden zoals opgegeven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de melding;
- "stockeringszone": in de inrichting voorziene zone voor het stockeren van verplaatsbare recipiënten;
- "veiligheidsscherm (opslag van gassen in verplaatsbare recipiënten)": scherm dat tot doel heeft de opslagplaats voor een brand van buitenaf te beschermen; het gaat ofwel om een tussenmuur ofwel om één of meerdere muren van de opslagplaats of de stockeringszone.
- "inhoudsvermogen van de houders": hun waterinhoudsvermogen;
- "veiligheidsscherm (opslag van gassen in vaste houders)":
a) voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen van meer dan 3000 l: wand of muur ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficient heeft; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden;
b) Voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen tot en met 3000 l: dicht en onbrandbaar scherm; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden. “;
- “lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.
Gevaarlijke vloeistoffen en vaste stoffen en brandbare vloeistoffen
- "vlampunt": temperatuur, bepaald volgens de voorschriften van de normen NBN T 52-900, NBN t 52-110 en NBN T 52.075;
- "niet-brandbare materialen": een materiaal wordt niet-brandbaar genoemd (NBN S21-201) wanneer het geen enkel uitwendig verschijnsel van merkbare warmte-ontwikkeling vertoont tijdens een genormaliseerde proef waarbij het aan een voorgeschreven verhitting blootgesteld wordt;
- "vloeistofdicht/ondoordringbaar": met een zodanig kleine doorlatendheid ten opzichte van de te weerhouden producten dat verontreiniging van bodem, grond- en oppervlaktewater uitgesloten is;
- "inkuiping": een kuipvormige uitgevoerde vloeistofdichte constructie uit niet-brandbare materialen, die in staat is om de lekvloeistof te weerhouden; onder deze definitie valt tevens de "opvanglade" bedoeld in het besluit van de Vlaamse regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones;
- "groeve": een ondergrondse constructie in metselwerk of beton die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat, waarin houders zijn geplaatst en die in staat is om de lekvloeistof te weerhouden, derwijze opgevat dat:
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-a0888021-6403-43ae-83e1-749d1579abbf)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-a0888021-6403-43ae-83e1-749d1579abbf)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-a0888021-6403-43ae-83e1-749d1579abbf)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (context by lk-a0888021-6403-43ae-83e1-749d1579abbf)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3b4c56c273ebedf1806dface (context by lk-a0888021-6403-43ae-83e1-749d1579abbf)

```text
§4. De periodieke onderzoeken, vermeld in paragraaf 1 en 2, worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor opslagplaatsen van brandbare vloeistoffen, bestemd voor de verwarming van gebouwen, door een erkende stookolietechnicus.
De controle met betrekking tot corrosie en kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-e785d3dbc855878e30175c6f (cited by lk-a0888021-6403-43ae-83e1-749d1579abbf)

```text
ART. 5.6.1.2.9. (vanaf 2025-01-01)
Naar aanleiding van de controle bij de plaatsing, vermeld in artikel 5.6.1.2.7, of de periodieke onderzoeken, vermeld in artikel 5.6.1.2.8, stelt de deskundige of de erkende stookolietechnicus een attest op waaruit ondubbelzinnig blijkt of de houder en de installatie al dan niet voldoen aan de voorschriften van dit besluit. Het voormelde attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of erkende stookolietechnicus, die het onderzoek heeft uitgevoerd. De deskundige of erkende technicus ondertekent het voormelde attest.
Zij brengen op de vulleiding een duidelijk zichtbare en leesbare klever of plaat aan, waarop zijn erkenningsnummer, het jaartal en de maand van hetzij de controle bij de plaatsing, hetzij de laatst uitgevoerde controle en van de volgende uit te voeren controle vermeld zijn.
De klever of plaat heeft de volgende kleur:
1° groen: als de houder en de installatie voldoen aan dit besluit en de geldende omgevingsvergunning of aktename;
2° oranje: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, maar de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder;
3° rood: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning of aktename en de vastgestelde gebreken aanleiding kunnen geven of hebben gegeven tot verontreiniging buiten de houder, of als na een periode van maximaal zes maanden met oranje label of plaat bij de houder en de installatie nog altijd dezelfde gebreken worden vastgesteld.
```

### flemish-vlarem-ii-1995 p-dd548b7f4e9e67fabc22086b (context by lk-a0888021-6403-43ae-83e1-749d1579abbf)

```text
ART. 5.6.1.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.6.1.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of in een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-f8087dcd65b95b70472648a5 (context by lk-a0888021-6403-43ae-83e1-749d1579abbf)

```text
§4. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteit en de levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
```

### flemish-vlarem-ii-1995 p-1bbe4a3d0b85997d8d9927e2 (cited by lk-a0888021-6403-43ae-83e1-749d1579abbf)

```text
ART. 5.6.1.3.15. (vanaf 2025-01-01)
Naar aanleiding van de controle bij de plaatsing, vermeld in artikel 5.6.1.3.4, of de periodieke onderzoeken, vermeld in artikel 5.6.1.3.14, stelt de deskundige of de erkende stookolietechnicus, een attest op waaruit ondubbelzinnig blijkt of de houder en de installatie al dan niet voldoen aan de voorschriften van dit besluit. Het voormelde attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of erkende stookolietechnicus, die het onderzoek heeft uitgevoerd. De deskundige of erkende technicus ondertekent het voormelde attest.
Behalve in het geval van een tankenpark brengen zij op of nabij de vulleiding een duidelijk zichtbare en leesbare klever of plaat aan, waarop zijn erkenningsnummer, het jaartal en de maand van hetzij de controle bij de plaatsing, hetzij de laatst uitgevoerde controle, en van de volgende uit te voeren controle vermeld zijn.
De klever of plaat heeft de volgende kleur:
1° groen: als de houder en de installatie voldoen aan dit besluit en de geldende omgevingsvergunning of aktename;
2° oranje: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, maar de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder;
3° rood: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning of aktename en de vastgestelde gebreken aanleiding kunnen geven of hebben gegeven tot verontreiniging buiten de houder, of als na een periode van maximaal zes maanden met oranje label of plaat bij de houder en de installatie nog altijd dezelfde gebreken worden vastgesteld.
```

### flemish-vlarem-ii-1995 p-599b3be0ed38b2c2bf51e60c (context by lk-a0888021-6403-43ae-83e1-749d1579abbf)

```text
ART. 5.6.1.3.16. (vanaf 2025-01-01)
Alleen houders waarvan de vulleiding voorzien is van een groene klever of plaat, zoals vermeld in artikel 5.6.1.3.15, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.3.15, mogen nog worden gevuld of bijgevuld tijdens een overgangsperiode van maximum zes maanden. Die gaat in op de eerste van de maand die volgt op de maand, vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.3.15, te vullen of te laten vullen. De exploitant dient alle nodige maatregelen te treffen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle dient onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.3.15, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-634158af578cbcebdf4d139b (context by lk-a0912737-19f2-454d-9213-804b6849cc55)

```text
ART. 5.61.2. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-e34e35e36fab786bdbe3d08f (cited by lk-a0912737-19f2-454d-9213-804b6849cc55)

```text
§ 1. Uitgegraven bodem mag slechts wor­den aanvaard op voorwaarde dat de oorsprong en de herkomst ervan bekend zijn en de samenstelling is vastgelegd overeenkomstig het besluit van de Vlaamse Regering van 14 december 2007 betreffende de bodemsanering en de bodembescherming.
De uitgegraven bodem wordt aanvaard conform de bepalingen, vermeld in titel III, hoofdstuk XIII, afdeling IV, van het VLAREBO-besluit van 14 december 2007.
```

### flemish-vlarem-ii-1995 p-5e75c9b3a7d2fea8074c69f0 (context by lk-a0912737-19f2-454d-9213-804b6849cc55)

```text
§ 2. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of dit besluit is de installatie en het gebruik van een geijkte weegbrug met automatische registratie ver­plicht. De ijking gebeurt overeenkomstig de wet van 16 juni 1970 betreffende de meeteenheden, de meet­standaarden en de meetwerktuigen. De toegang van de aanvoerende vracht­wagens is slechts toegelaten over de in werking zijnde weegbrug.
```

### flemish-vlarem-ii-1995 p-c4c3a4e6ec867ac8165b6d9a (context by lk-a0912737-19f2-454d-9213-804b6849cc55, lk-a822a0e9-4b2e-46be-b800-4b0ae8943289)

```text
ART. 5.61.1. (vanaf 2019-04-01)
```

### flemish-vlarem-ii-1995 p-f55d437c2e7c034ca9618721 (cited by lk-a0912737-19f2-454d-9213-804b6849cc55, lk-a822a0e9-4b2e-46be-b800-4b0ae8943289)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen ingedeeld onder rubriek 61 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-85f270c0bb172700c3389b8d (cited by lk-a0912737-19f2-454d-9213-804b6849cc55, lk-a822a0e9-4b2e-46be-b800-4b0ae8943289)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het Bodemdecreet van 27 oktober 2006.
```

### flemish-vlarem-ii-1995 p-b3b0d39011865907aed60ac5 (cited by lk-a0912737-19f2-454d-9213-804b6849cc55, lk-a822a0e9-4b2e-46be-b800-4b0ae8943289)

```text
ART. 5.61.4. (vanaf 2019-04-01)
Het mengen van partijen uitgegraven bodem met het oog op verdunnen van verontreiniging is verboden.
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-9691dbddea79ed479596f1e5 (context by lk-a0912737-19f2-454d-9213-804b6849cc55, lk-a822a0e9-4b2e-46be-b800-4b0ae8943289)

```text
59.9. | impregneren van houten oppervlakken elke activiteit waarbij een houtverduurzamingsmiddel in het hout wordt gebracht
59.9. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.10. | coating van leder Daaronder valt niet de coating van substraten met metalen met behulp van elektroforese en chemische spuittechnieken. Als de coatingactiviteit ook een stap omvat waarbij hetzelfde artikel wordt bedrukt, ongeacht de daarbij gebruikte techniek, wordt die stap als onderdeel van de coatingactiviteit beschouwd. Drukactiviteiten die als afzonderlijke activiteiten plaatsvinden, vallen daar niet onder.
59.10. | 1° | | | met een jaarlijks oplosmiddelverbruik van 10 ton tot en met 25 ton | 2 | | | | B
59.10. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.11. | fabricage van schoeisel elke activiteit met betrekking tot de fabricage van volledig schoeisel of delen daarvan
59.11. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.12. | lamineren van hout en kunststof elke activiteit met het oog op het aaneenhechten van hout of kunststof voor de vervaardiging van laminaten
59.12. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.13. | aanbrengen van lijmlagen activiteiten waarbij een kleefstof op een oppervlak wordt aangebracht, met uitzondering van het aanbrengen van lijmlagen en lamineren samenhangend met drukprocessen
59.13. | 1° | | | met een jaarlijks oplosmiddelverbruik van 5 ton tot en met 15 ton | 2 | | | | B
59.13. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.14. | vervaardiging van coatingmengsels, lak, inkt en kleefstoffen de vervaardiging van de bovenvermelde eindproducten en, als dat in dezelfde inrichting gebeurt, van halffabrikaten door het mengen van pigmenten, hars en kleefstoffen met organische oplosmiddelen of andere draagstoffen, waaronder dispergeren en predispergeren, aanpassen van de viscositeit en de kleur en bewerkingen om de verpakking te vullen met het eindproduct
59.14. | 1° | | | met een jaarlijks oplosmiddelverbruik van 100 ton tot en met 1000 ton | 2 | | | | B
59.14. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 1000 ton | 1 | | A | M2 | B
59.15. | bewerking van natuurlijke of synthetische rubber elke activiteit met betrekking tot het mengen, malen, vermengen, kalanderen, extruderen en vulkaniseren van natuurlijke of synthetische rubber en alle nevenbewerkingen om natuurlijke of synthetische rubber te bewerken tot eindproduct
59.15. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.16. | extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën alle activiteiten waarbij plantaardige olie uit zaden en ander plantaardig materiaal wordt geëxtraheerd, droge residuen tot diervoeder worden verwerkt, of vetten en plantaardige olie uit zaden, plantaardig materiaal of dierlijk materiaal worden geraffineerd
59.16. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 10 ton | 1 | | A | M2 | A
59.17. | vervaardiging van geneesmiddelen de chemische synthese, fermentatie, extractie, formulering en afwerking van geneesmiddelen en de vervaardiging van halffabrikaten, voor zover die op dezelfde plaats gebeuren
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ed608898a619ca194c9ecd1c (cited by lk-a0912737-19f2-454d-9213-804b6849cc55, lk-a822a0e9-4b2e-46be-b800-4b0ae8943289)

```text
59.17. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 50 ton | 1 | | A | M2 | B
60. | volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend. Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling. Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2. Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vallen in deze rubriek en zijn niet vergunningsplichtig volgens rubriek 30. Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek.
60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2 | N,O,W
60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1 | N,O,W | N | | O
61. | Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Dit zijn permanente inrichtingen (die langer dan 1 jaar in exploitatie zullen zijn) voor grondpartijen die er tijdelijk worden gestockeerd. Beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
61.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
61.1. | 1° intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 500 ton | | | | 2 | M
61.1. | 2° intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 500 ton of meer | | | | 1 | M | B | M1
61.2 | tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007
61.2 | 1° | | | met een capaciteit van 1000 m³ tot en met 10.000 m³ | 3
61.2 | 2° | | | met een capaciteit van meer dan 10.000 m³ | 2 | N,O | N | | O
62. | aquacultuur
62.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
62.1. | 1° | | intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 1000 ton | | 2 | M
62.1. | 2° | | intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 1000 ton of meer | | 1 | M | N
62.2. | Gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur als vermeld in de verordening aquacultuur Uitzondering: vallen niet onder deze indelingsrubriek: • het houden van (niet kweken of telen) sierwaterdieren of -planten: • in dierenwinkels, tuincentra, afgesloten tuinvijvers of aquaria die voldoen aan artikel 6 van beschikking 2006/656/EG van de Commissie van 20 september 2006; • in voorzieningen die zijn uitgerust met effluentbehandelingssystemen die aan de doelstellingen van artikel 1 van de verordening aquacultuur voldoen; • translocaties van plaatselijk niet-voorkomende soorten binnen een lidstaat, tenzij wetenschappelijk advies duidt op mogelijke gevaren voor het milieu als gevolg van de translocatie. (Er kan overlapping zijn met rubriek 62.1.)
62.2. | 1° | | in gesloten aquacultuurvoorziening | | 2 | M
62.2. | 2° | | in open aquacultuurvoorziening | | 1 | | N
63 | opslag en ontwatering van bagger- of ruimingsspecie die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in titel III, hoofdstuk XIII van het Bodemdecreet van 27 oktober 2006 en titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007: Uitzondering: De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie die wordt uitgevoerd conform titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bagger- of ruimingsspecie zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
| 1° opslag in afwachting van ontwatering | | | | 2 | O,T
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ee0280d08b9e5c6b36bd2608 (context by lk-a0912737-19f2-454d-9213-804b6849cc55, lk-a822a0e9-4b2e-46be-b800-4b0ae8943289)

```text
| 2° opslag en ontwatering | | | | 2 | O,T
64 | irrigatie voor landbouwdoeleinden Irrigatie door bevloeiing en beregening, zowel oppervlakkig als rechtstreeks in de wortelzone
64 | een irrigatieproject van 100 ha en meer voor landbouwdoeleinden | | | | 1 | W | N
65 | droogleggingsprojecten via regelbare constructies voor landbouwdoeleinden Droogleggingsprojecten via een andere regelbare constructie voor landbouwdoeleinden dan de constructies, vermeld in rubriek 53.3. Er kan overlapping zijn met een of meer subrubrieken van rubriek 56. Uitzondering: projecten die onder het toepassingsgebied vallen van, en in overeenstemming zijn met, een goedgekeurd peilbesluit als vermeld in artikel 26/2 van het besluit van de Vlaamse Regering van 5 mei 2023 over het peilbeheer op onbevaarbare waterlopen en grachten.
65 | 1° een droogleggingsproject via regelbare constructie van 50 ha of meer | | | | 1 | | N
65 | 2° een droogleggingsproject via regelbare constructie van 15 ha of meer, dat een aanzienlijke verlaging van de freatische grondwatertafel in een bijzonder beschermd gebied tot gevolg kan hebben | | | | 1 | | N
noot: A. Maximale grenswaarden voor het VOS-gehalte van verven en vernissen
| productsubcategorie | type | fase I (VOS g/l gebruiksklaar product) vanaf 1 januari 2007 | fase II (VOS g/l gebruiksklaar product) vanaf 1 januari 2010
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | WG | 75 | 30
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | SG | 400 | 30
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | WG | 150 | 100
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | SG | 400 | 100
c) | buitenmuren met minerale ondergrond | WG | 75 | 40
c) | buitenmuren met minerale ondergrond | SG | 450 | 430
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | WG | 150 | 130
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | SG | 400 | 300
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | WG | 150 | 130
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | SG | 500 | 400
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | WG | 150 | 130
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | SG | 700 | 700
```

### flemish-vlarem-ii-1995 p-ecb222233da7a18ecb015523 (cited by lk-a5176ac4-fb20-40f9-8fa1-0bc281a6495d)

```text
ART. 5.6.1.1.6. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-026d4e7d932bc1a2385e57d1 (cited by lk-a5176ac4-fb20-40f9-8fa1-0bc281a6495d)

```text
§1. De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het AREI (Algemeen Reglement op de Elektrische Installaties), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-e35bea82ddbb4541ef601d47 (cited by lk-a5176ac4-fb20-40f9-8fa1-0bc281a6495d)

```text
§2. Met behoud van de toepassing van de reglementaire bepalingen, worden de elektrische installaties in zones waar gevaar bestaat voor brand en ontploffing door de toevallige aanwezigheid van een ontplofbaar mengsel, ontworpen en uitgevoerd volgens de vereisten van een zoneringsplan.
```

### flemish-vlarem-ii-1995 p-9cb6be9a58efa360ed48daf1 (cited by lk-a5176ac4-fb20-40f9-8fa1-0bc281a6495d)

```text
§3. Voor installaties waarop het Algemeen Reglement op de Elektrische Installaties nog niet van toepassing is, geschiedt de zone-indeling overeenkomstig artikel 105 van dit Algemeen Reglement.
```

### flemish-vlarem-ii-1995 p-572f98e7f93f53e03073c68a (context by lk-a5176ac4-fb20-40f9-8fa1-0bc281a6495d)

```text
ART. 5.6.1.1.7. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-33c317f45e02e0d6680a9861 (context by lk-a5176ac4-fb20-40f9-8fa1-0bc281a6495d)

```text
§4. De verbodsbepalingen, vermeld in paragraaf 3, worden verduidelijkt aan de hand van reglementaire veiligheidspictogrammen, voor zover zij beschikbaar zijn.
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-979e99f35465cf5f126c90a1 (cited by lk-a5176ac4-fb20-40f9-8fa1-0bc281a6495d)

```text
17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3
17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*
17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*
17.3.2.1.2. | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van:
17.3.2.1.2. | 1° | 100 kg tot en met 10 ton | | | | | 3
17.3.2.1.2. | 2° | meer dan 10 ton tot en met 200 ton | | | | | 2 | | | | A
17.3.2.1.2. | 3° | meer dan 200 ton | | | | | 1 | | B | M2 | B
17.3.2.2. | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van:
17.3.2.2. | 1° | | | | 50 kg tot en met 2 ton | | 3
17.3.2.2. | 2° | a) | | | meer dan 2 ton tot en met 90 ton voor opslag in uitsluitend ondergrondse houders | | 2 | | | | A
17.3.2.2. | | b) | | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | | c) | | | meer dan 2 ton tot en met 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | 3° | a) | | | meer dan 90 ton voor opslag in uitsluitend ondergrondse houders | | 1 | | B | M2 | B
17.3.2.2. | | b) | | | meer dan 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.2. | | c) | | | meer dan 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.3. | overige brandgevaarlijke vloeistoffen en vaste stoffen, niet vermeld in rubriek 17.3.2.1 en 17.3.2.2, met een gezamenlijke opslagcapaciteit van:
17.3.2.3. | 1° | a) | | | 50 kg tot en met 1 ton, als de inrichting volledig is gelegen in industriegebied | | 3
17.3.2.3. | | b) | | | 50 kg tot en met 500 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
17.3.2.3. | 2° | a) | | | meer dan 1 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | 2 | | | | A*
17.3.2.3. | | b) | | | meer dan 500 kg tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-3fa0e166a226a0e54c523dab (context by lk-a5176ac4-fb20-40f9-8fa1-0bc281a6495d)

```text
17.3.2.3. | 3° | meer dan 50 ton | | | | | 1 | | B | M2 | B*
17.3.3. | oxiderende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS03 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.3. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.3. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.3. | 2° | a) | | meer dan 20 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.3. | 2° | b) | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.3. | 3° | meer dan 50 ton | | | | | 1 | | B | P, M2 | B
17.3.4. | bijtende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS05 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.4. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.4. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.4. | 2° | a) | | meer dan 20 ton tot en met 100 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.4. | 2° | b) | | meer dan 2 ton tot en met 100 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.4. | 3° | meer dan 100 ton | | | | | 1 | | B | M2 | B
17.3.5. | giftige vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS06 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.5. | 1° | a) | 10 kg tot en met 2 ton, als de inrichting volledig is gelegen in industriegebied | | | | 3
17.3.5. | | b) | 10 kg tot en met 200 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 3
17.3.5. | 2° | a) | meer dan 2 ton tot en met 5 ton, als de inrichting volledig is gelegen in industriegebied | | | | 2 | | | | A
17.3.5. | | b) | meer dan 200 kg tot en met 5 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 2 | | | | A
| 3° | meer dan 5 ton | | | | | 1 | G | B | M2 | B
17.3.6. | schadelijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS07 ( ) met een gezamenlijke opslagcapaciteit van:
```

### flemish-vlarem-ii-1995 p-1f2955f6e9808199007d67f4 (context by lk-a822a0e9-4b2e-46be-b800-4b0ae8943289)

```text
ART 5.63.1.1. (vanaf 2019-04-01)
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen die ingedeeld zijn in rubriek 63 van de indelingslijst.
```

