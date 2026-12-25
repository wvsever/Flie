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
  "seconds": 14.9,
  "detail": "run by the remote factory executor at 19a05b1f428423299e33d5bd79244c34b723fb18"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.0,
  "detail": "run by the remote factory executor at 19a05b1f428423299e33d5bd79244c34b723fb18"
 }
]
```

## lk-0b72c0f0-890f-4950-abb2-ea496b4bfc63

- inputSha256: `9f700392cad961db8394e0f6012ac04f830bd05d974788a202f4d02bef072da5`
- dependencyDigests: `{}`
- passages: pc124-basic-safety-cao-binding-2023-02-17/p-7ef5f5aecb9df77b3b37590c (cited), pc124-basic-safety-cao-binding-2023-02-17/p-cafe608f19836975f51d89ce (cited), pc124-basic-safety-cao-binding-2023-02-17/p-9a930fd664fd61a42bcee8e1 (context), pc124-basic-safety-cao-binding-2023-02-17/p-e9ec1e765e8492caca75ca2b (cited), pc124-basic-safety-cao-binding-2023-02-17/p-16f45454e1bbba0147a397d8 (cited), pc124-basic-safety-cao-binding-2023-02-17/p-073fd42fb36d3093f47ed18f (context), pc124-basic-safety-cao-binding-2023-02-17/p-a43633d23f1dcaf078e8eba9 (context), pc124-basic-safety-cao-binding-2023-02-17/p-08546f96345aea0ace976af8 (context), pc124-basic-safety-cao-binding-2023-02-17/p-3e3e7cc14ac054ace4ce94e7 (cited), pc124-basic-safety-cao-binding-2023-02-17/p-3e5edb304551f208e3752f96 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b72c0f0-890f-4950-abb2-ea496b4bfc63","kind":"deadline","title":"PC 124 basic safety CAO art. 13: six-month transition, extendable by at most six months, never beyond 31 March 2023 (expired: transition from 1 April 2022 to 31 March 2023 at the latest)","actor":{"text":"PC 124 employers and manual workers to whom the basic-safety-training duty applies.","evidenceIds":["e1","e8"]},"action":{"text":"A transitional period of 6 months from entry into force applied to comply with the new obligation; for objective or practical organisational reasons it could be extended by at most 6 months in consultation with the union delegation, or, without a delegation, after notifying Constructiv.","evidenceIds":["e1","e2","e3","e5"]},"timing":[{"text":"The extension could in no case run beyond 31 March 2023; with entry into force on 1 April 2022 the base period ended about 1 October 2022.","evidenceIds":["e4","e7","e6"]}],"quantities":[{"text":"6 months plus at most 6 months extension.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-62b060c8e763d287cede15fa0015f2e7. The CAO of 12 May 2022 (174204/CO/124) was made generally binding by the royal decree of 17 February 2023 (archived Gazette text, source pc124-basic-safety-cao-binding-2023-02-17); the CAO states entry into force on 1 April 2022 (art. 12). The archived Gazette page gives publication on 24 April 2023. The register notes binding effect from 24 April 2022 (Act of 5 December 1968, art. 32); that date was not verified here.","Historical: the transition has expired (31 March 2023 at the latest). The end date of the base period (about 1 October 2022) is researcher arithmetic and depends on the effective date of the CAO. Recorded only so that older training records are read correctly. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from pc124-basic-safety-cao-binding-2023-02-17 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-cafe608f19836975f51d89ce","quote":"Art. 13. Om alle personen op wie de bepalingen van deze overeenkomst van toepassing zijn de gelegenheid te geven aan deze nieuwe verplichting te voldoen, geldt een overgangsperiode van 6 maanden vanaf de inwerkingtreding van deze overeenkomst."},{"id":"e2","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-cafe608f19836975f51d89ce","quote":"kan deze termijn in overleg met de syndicale afvaardiging met maximaal 6 maanden worden verlengd."},{"id":"e3","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-cafe608f19836975f51d89ce","quote":"Voor bedrijven die niet over een syndicale afvaardiging beschikken, kan deze termijn mits melding aan Constructiv met maximaal 6 maanden worden verlengd."},{"id":"e4","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-cafe608f19836975f51d89ce","quote":"Dit uitstel mag in geen geval langer duren dan tot 31 maart 2023."},{"id":"e5","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-cafe608f19836975f51d89ce","quote":"Indien het om objectieve en/of praktische organisatorische redenen voor de betrokkenen niet mogelijk is"},{"id":"e6","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-16f45454e1bbba0147a397d8","quote":"Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e7","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-7ef5f5aecb9df77b3b37590c","quote":"Zij treedt in werking op 1 april 2022."},{"id":"e8","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-3e3e7cc14ac054ace4ce94e7","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen."},{"id":"e9","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-e9ec1e765e8492caca75ca2b","quote":"Publicatie van 24 april 2023"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-01","evidenceIds":["e7","e1","e9"],"note":"Art. 12: the agreement is in force from 1 April 2022, and art. 13 counts the transition from that day. This is the start under the agreement itself. The binding royal decree was published only on 24 April 2023, so general binding force for other employers can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-04-01","evidenceIds":["e4"],"note":"Exclusive. Art. 13: the extension could in no case last beyond 31 March 2023. Without an extension the transition ended earlier, after six months."},"verifiedOn":"2026-12-24"}}
```

## lk-29ff227e-c759-4435-8bee-9bc7834be3a9

- inputSha256: `15ec95add4b6b6cd5421746c71fe10ad25e331311c4e5803dca9fbf3d982a19e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-548792c22869b91fb5037903 (context), flemish-energy-decree-2010/p-340f1787b5a6bce02506ad24 (cited), flemish-energy-decree-2010/p-e750025e269678049f07e8e4 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context), flemish-energy-climate-amending-decree-2026-05-29/p-7369de9097f82bead196f68d (context), flemish-energy-climate-amending-decree-2026-05-29/p-cb907779d5159db7e3920032 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-cefacaada930cd3bad7bd654 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-29ff227e-c759-4435-8bee-9bc7834be3a9","kind":"threshold","title":"Flemish Energiebesluit art. 6.4.1/6, § 5 (version from 1 January 2027): for the energy premiums of arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 the eligible investment amount is at least EUR 1,000 excluding VAT per category of energy-saving works (not per invoice)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-019a5498-2f02-43db-8529-6529811af2ee"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-340f1787b5a6bce02506ad24","versionId":"1545978","versionStart":"2027-01-01","quote":"Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1."},{"id":"e2","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."},{"id":"e3","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-cb907779d5159db7e3920032","quote":"In artikel 6.4.1/6, § 5, eerste lid van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt de zinsnede"}],"actor":{"text":"Applicants for the listed Energiebesluit premiums (the contractor's invoices carry the investment amount but the contractor is not the addressee).","evidenceIds":["e1"]},"action":{"text":"The eligible investment amount must be at least EUR 1,000 excluding VAT per category of energy-saving works mentioned in arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1.","evidenceIds":["e1"]},"timing":[{"text":"This version of art. 6.4.1/6 applies from 1 January 2027: art. 18 of the Flemish government decree of 29 May 2026 amends only the first paragraph of § 5 (the list of premiums for the final-invoice rule), and art. 69 brings it into force on that date; the minimum-investment sentence is word for word the same as in the version ending 31 December 2026 (lk-d3df466e-e3fd-41a2-8536-1e756708fdf2).","evidenceIds":["e1","e3","e2"]}],"quantities":[{"text":"At least EUR 1,000 excluding VAT, per category of energy-saving works; the minimum is set per category, not per invoice.","evidenceIds":["e1"]}],"limitations":["Source: Energiebesluit of 19 November 2010 (flemish-energy-decree-2010), archived consolidated text, art. 6.4.1/6, § 5 in the version from 1 January 2027 (p-340f1787b5a6bce02506ad24), and the Flemish government decree of 29 May 2026 (flemish-energy-climate-amending-decree-2026-05-29), arts. 18 and 69. Art. 66 of that decree keeps arts. 6.4.1/5/2 and 6.4.1/6 as in force on 31 December 2026 for applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027; it does not concern the premiums this minimum names. Version dates are publisher metadata, not verified legal applicability.","The other rules the original joined are already recorded atomically and are not duplicated: Besluit Vlaamse Codex Wonen van 2021 art. 5.189, § 6 minimum of EUR 1,000 per category (lk-68ad1be7-29c9-408b-a090-c9d12e82293d), art. 5.191, § 1 invoice conditions and two-year age (lk-c9a2fb41-58d6-4533-a16e-029ac03d549a), art. 5.189, § 9 and art. 5.191, § 5 common parts (lk-ab684187-6a0b-48b5-92cd-5d4a9dcb9706), art. 5.190, § 1 application after the works (lk-c8998190-acc5-4661-b8b3-2aec8c54432b), art. 5.194 invoices already used (lk-8ddf65e8-de23-420c-914b-9b010ff4e51e); Energiebesluit art. 6.4.1/6, § 5 application after the final invoice (lk-c9514efe-219f-4eb4-8e4a-cd52f5c43a3d; from 1 January 2027 lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e) and 24-month invoice age (lk-b1db21a5-1ca3-4300-a568-eb03c0f8be64; from 1 January 2027 lk-c3ff1747-3904-4137-9f02-09acd500b88f); single-desk decree of 4 February 2022 art. 3 application contents (lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769); ministerial decree of 25 February 2026 minimum particulars per category (for example lk-6f77973c-2efe-4c90-be0d-a0bf3676c999) and its entry into force and transitional rule (lk-a8e1f0cf-754f-4a0c-947f-44834ae814a9).","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-11: split from the compound record lk-2f144c70-517c-4253-a53a-fb56b7bfbe31, which an LR5 review (ATOMICITY, MAJOR) found joined independently amendable rules. This successor records the same Energiebesluit minimum in the version from 1 January 2027, which the original could not hold because its quoted-version period would have become empty (review B, CURRENCY, MINOR); the version ending 31 December 2026 is lk-d3df466e-e3fd-41a2-8536-1e756708fdf2. Quotations and claims come from the original (evidence renumbered); the 2027 quotation and the amending decree's arts. 18 and 69 were added; the original keeps all its evidence and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2f144c70-517c-4253-a53a-fb56b7bfbe31","evidenceIds":["e1"],"note":"Atomic successor for the version from 1 January 2027 of the Energiebesluit minimum the original quoted in its version ending 31 December 2026 (its limitations named p-340f1787b5a6bce02506ad24 as the replacement)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1","e2","e3"],"note":"Future version of art. 6.4.1/6 of the Energiebesluit, from the date that art. 69 of the decree of 29 May 2026 sets for its arts. 17 and 18. The quoted minimum is the same in the version before, so the same amount already applies until then (lk-d3df466e-e3fd-41a2-8536-1e756708fdf2)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3fd59444-cc9b-49f8-ba0c-1f02e4408cb5

- inputSha256: `957418b6e561678592cd73fa3d89204c3c7d143972945063174b41e035e88c16`
- dependencyDigests: `{}`
- passages: fps-economy-wage-social-charges-s-values-2026/p-29229dbe72b9dc8d1c35ba33 (cited), fps-economy-wage-social-charges-s-values-2026/p-8abae3d5cd282ac23651bfa3 (cited), fps-economy-wage-social-charges-s-values-2026/p-c34c10f5e39dce0accfeee77 (cited), fps-economy-wage-social-charges-s-values-2026/p-0e58639d5b96137c90bdb2f4 (cited), fps-economy-wage-social-charges-s-values-2026/p-fa4ad767ec4e1d28e43c7b67 (cited), fps-economy-wage-social-charges-s-values-2026/p-ab7d0e0fb5b36afbe72ee177 (cited), fps-economy-wage-social-charges-s-values-2026/p-8cd45b78874af2c2b06b70f4 (cited), fps-economy-wage-social-charges-s-values-2026/p-e55303fa54d43eea150fd575 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3fd59444-cc9b-49f8-ba0c-1f02e4408cb5","kind":"financial","title":"FPS Economy summary of circular no. 544.901 (guidance, not law): for works contracts under the joint committee for construction, the price revision values for wages and social charges, valid only from 1 October to 31 December 2026, are the construction minimum hourly wages on 1 October 2026 (category I 18,747 to category IV 22,561) and, for offers lodged from 11 June 2007, an average wage of 20,53517 increased by social charges and insurance per work category A to D and employer size, giving small \"s\" on 1 October 2026 and large \"S\" for tenders from 11 October 2026 (fewer than 10 workers: 39,239 / 39,208 / 38,333 / 37,826)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-29229dbe72b9dc8d1c35ba33","quote":"Aannemingen van werken die onder het Paritair Comité voor het"},{"id":"e2","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-29229dbe72b9dc8d1c35ba33","quote":"Herziening van de prijs der aannemingen. Wijziging van de lonen en"},{"id":"e3","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-29229dbe72b9dc8d1c35ba33","quote":"sociale lasten van 01/10/2026 tot 31/12/2026."},{"id":"e4","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-29229dbe72b9dc8d1c35ba33","quote":"OMZENDBRIEF nr. 544.901 [samenvatting]"},{"id":"e5","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-29229dbe72b9dc8d1c35ba33","quote":"De minimumlonen in de bouwnijverheid zijn op 01/10/2026 vastgesteld als volgt :"},{"id":"e6","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-29229dbe72b9dc8d1c35ba33","quote":"Categorie I 18,747"},{"id":"e7","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-29229dbe72b9dc8d1c35ba33","quote":"Categorie III 21,254"},{"id":"e8","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-8abae3d5cd282ac23651bfa3","quote":"Categorie IV 22,561"},{"id":"e9","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-8abae3d5cd282ac23651bfa3","quote":"Waarden kleine \"s\" op 01/10/2026 voor de offerten neergelegd vanaf"},{"id":"e10","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-8abae3d5cd282ac23651bfa3","quote":"11/06/2007 en grote \"S\" voor de aanbestedingen vanaf 11/10/2026."},{"id":"e11","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-8abae3d5cd282ac23651bfa3","quote":"a) voor werkgevers die minder dan 10 werklieden tewerkstellen."},{"id":"e12","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-8abae3d5cd282ac23651bfa3","quote":"20,53517 A= 91,08% s op 39,239 39,208 38,333 37,826"},{"id":"e13","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-8abae3d5cd282ac23651bfa3","quote":"b) voor werkgevers die 10 tot 20 werklieden tewerkstellen."},{"id":"e14","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-c34c10f5e39dce0accfeee77","quote":"20,53517 A= 96,58% s op 40,368 40,337 39,462 38,955"},{"id":"e15","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-c34c10f5e39dce0accfeee77","quote":"c) voor werkgevers die meer dan 20 werklieden tewerkstellen."},{"id":"e16","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-c34c10f5e39dce0accfeee77","quote":"20,53517 A= 96,54% s op 40,360 40,329 39,454 38,947"},{"id":"e17","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-ab7d0e0fb5b36afbe72ee177","quote":"categorie A : Maritieme-en rivierwerken, grondwerken, wegenwerken en"},{"id":"e18","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-8cd45b78874af2c2b06b70f4","quote":"categorie B : Dakbedekkingswerken en opvoegen van gevels [RSZ-kencijfer 54]."},{"id":"e19","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-8cd45b78874af2c2b06b70f4","quote":"categorie D : Andere werken [RSZ-kencijfer 26]."},{"id":"e20","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-8abae3d5cd282ac23651bfa3","quote":"Gemiddeld loon vermeerderd met de"},{"id":"e21","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-0e58639d5b96137c90bdb2f4","quote":"11/07/1981 tot 11/06/2007 en grote \"S\" voor de aanbestedingen vanaf"},{"id":"e22","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-fa4ad767ec4e1d28e43c7b67","quote":"Waarden kleine \"s\" op 01/10/2026 voor de offerten gesloten voor"},{"id":"e23","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-8cd45b78874af2c2b06b70f4","quote":"betonwerken, baggerwerken, asfalterings-en bitumenwerken [RSZ-"},{"id":"e24","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-8cd45b78874af2c2b06b70f4","quote":"kencijfer 24]."},{"id":"e25","sourceId":"fps-economy-wage-social-charges-s-values-2026","passageId":"p-8cd45b78874af2c2b06b70f4","quote":"categorie C : Bevloerings-, plafonnerings-en bepleisteringswerken [RSZ-kencijfer"}],"actor":{"text":"FPS Economy (service for contractor recognition in construction), publishing a summary of its circular for works contracts under the joint committee for construction; parties applying a contractual price revision formula.","evidenceIds":["e1","e4"]},"action":{"text":"Publishes the construction minimum wages and the values S and s (average wage increased by social charges and insurance) for the revision of contract prices for the period 1 October to 31 December 2026.","evidenceIds":["e2","e3","e5","e20"]},"conditions":[{"text":"Values depend on the date of the offer (separate tables for offers lodged from 11 June 2007, from 11 July 1981 to 11 June 2007, and concluded before 11 July 1981), on the employer's number of workers (fewer than 10, 10 to 20, more than 20), and on the work category: A maritime and river works, earthworks, road works, concrete works, dredging, asphalt and bitumen works (NSSO code 24), B roofing and facade pointing (54), C flooring and plastering (44), D other works (26).","evidenceIds":["e9","e11","e13","e15","e17","e18","e19","e21","e22","e23","e24","e25"]}],"timing":[{"text":"Period 1 October to 31 December 2026; small s is the value on 1 October 2026 for offers lodged from 11 June 2007, large S applies to tenders from 11 October 2026.","evidenceIds":["e3","e9","e10"]}],"quantities":[{"text":"Minimum hourly wages on 1 October 2026: category I 18,747; III 21,254; IV 22,561 (categories IA, II and IIA in the same table).","evidenceIds":["e5","e6","e7","e8"]},{"text":"Offers lodged from 11 June 2007, average wage 20,53517, wage plus social charges and insurance for categories A / B / C / D: fewer than 10 workers 39,239 / 39,208 / 38,333 / 37,826 (social charges A 91,08%); 10 to 20 workers 40,368 / 40,337 / 39,462 / 38,955 (A 96,58%); more than 20 workers 40,360 / 40,329 / 39,454 / 38,947 (A 96,54%).","evidenceIds":["e11","e12","e13","e14","e15","e16"]}],"limitations":["9 December 2026 follow-up of lk-8f941c35-1dfc-4789-8fc8-4b273b0c3735. Passages read: all of fps-economy-wage-social-charges-s-values-2026; quoted passages p-29229dbe72b9dc8d1c35ba33 to p-8cd45b78874af2c2b06b70f4 (the 1 October 2026 summary). The same PDF also holds the summaries for 1 January, 1 February, 1 April and 1 July 2026 (circulars 544.893 to 544.899), which are not used here.","Guidance, not law (authority INSTRUCTION): an FPS Economy summary of an administrative circular. The circular itself, the legal basis of the values and the revision formula that uses S and s (public works: royal decree of 14 January 2013 and the contract documents; Breyne contracts: royal decree of 21 October 1971, art. 1) were not read. The summary does not say how S and s enter a formula; the reading \"s reference value, S current value\" is not stated in the text and is not made here.","Valid for the fourth quarter of 2026 only; later values replace them. The extracted PDF table layout is flattened, so the column assignment of the A to D values was inferred from the order of the header \"A B C D\" and checked against the stated percentages (for example 20,53517 x 1,9108 = 39,2386, shown as 39,239); the tables for older offers are not quoted. Decimal commas are kept as in the source.","For Flie: Flie must not publish these values as official or keep them as a built-in table; a price revision helper may show values that the office enters from the FPS Economy publication, with their period and source, as a calculation aid only.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e3","e5","e9"],"note":"Start of the period in the heading of the summary. The values of small s and the wages are those of 1 October 2026; the values of large S apply to tenders from 11 October 2026."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e3"],"note":"Exclusive: the heading gives the period until 31 December 2026. New values are needed from 1 January 2027. The summary does not say how the S value of a tender in this period is used in later price revisions."},"verifiedOn":"2026-12-24"}}
```

## lk-665d13f9-75c6-4b88-9208-f98b4789adad

- inputSha256: `f823244b113819d76ac9bf1ed0c614431a0a160a9f8cb91692f7401b7842bc78`
- dependencyDigests: `{}`
- passages: mvp-contractor-certificate-heat-pump-non-residential/p-b092572db96f23784b2c0091 (cited), mvp-contractor-certificate-heat-pump-non-residential/p-cfaff2a37f76a6460d4616f1 (cited), mvp-contractor-certificate-heat-pump-non-residential/p-0a99b168a2919a52ecd8190b (cited), mvp-contractor-certificate-heat-pump-non-residential/p-4450aeb3965c931ea249e7d5 (cited), mvp-contractor-certificate-heat-pump-non-residential/p-87a40191172b92bfbd487d15 (context), mvp-guidance-heat-pump/p-1fecca6130abf4b5716ed4c9 (context), mvp-guidance-heat-pump/p-c89aff7b2fd61f0b81d33df1 (cited), mvp-guidance-heat-pump/p-a368c615cde2faa6a35632cf (context), mvp-guidance-heat-pump/p-b03c2375566a5d3c82f5fb81 (context), mvp-guidance-heat-pump/p-fcebdeac8779e3b4ee6eb8d4 (cited), mvp-guidance-heat-pump/p-aa56dc47560e88587ecd0d80 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-33fd99c215c92a09ee43d368 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-d745bfdae347ea85bedc3c90 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-4a8be6dfb13e8b591321e4e4 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ac4ba102efbf7ce21290d173 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-057d70cc8161df5b2bdd5efd (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-209096728ac1d75584593ac1 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-366ffa492b817df8c66ea865 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-46afd83410b5a3d2fc87313c (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-7adb0045d6fd0fea99bb4fd1 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-56b1af6a0d609d6b5c4022f2 (context), mvp-technical-ministerial-decree-2026/p-513ce14a605cc44ec0284e2d (context), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (cited), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (context), flemish-energy-premiums-ministerial-decree-2022-05-20-last-version/p-cc2326afa63b911a5eee9200 (context), flemish-energy-premiums-ministerial-decree-2022-05-20-last-version/p-2e5aac4d47f95483a12904da (cited), flemish-energy-premiums-ministerial-decree-2022-05-20-last-version/p-cf65bd021c16d4012b3a7d18 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-665d13f9-75c6-4b88-9208-f98b4789adad","kind":"obligation","title":"Historical (applications from 1 July 2025 to 28 February 2026; earlier applications follow the ministerial decree of 20 May 2022, see lk-b9b3730c): Mijn VerbouwPremie heat pump certificate for a non-residential building MVP-01-220630 (official form, not law): the heat pump must be installed or validated by a RESCERT installer whose certification number is given; the contractor declares on-site control after installation by a certified installer, that it keeps responsibility for its work, that active cooling is possible only if the heat pump is the sole central heating (the sole-central-heating requirement always applies to an air-water heat pump), heat emission at a maximum of 55°C and, for a hybrid air-water heat pump, a package label under Delegated Regulation (EU) No 811/2013 of at least 110% seasonal efficiency; the form's declaration that the efficiency requirement is COP divided by 2.5 for every heat pump differs from the binding ministerial decree of 26 June 2025, annex 2, which applies COP/2.5 only to air-air heat pumps above 12 kW","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-cfaff2a37f76a6460d4616f1","quote":"De warmtepomp moet geplaatst of gevalideerd worden door een RESCERT-installateur. Vul hieronder uw eigen"},{"id":"e2","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-cfaff2a37f76a6460d4616f1","quote":"RESCERT-certificeringsnummer in of het RESCERT-certificeringsnummer en de naam van de installateur die de controle"},{"id":"e3","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-cfaff2a37f76a6460d4616f1","quote":"De functie van actieve koeling wordt alleen toegestaan als de warmtepomp de enige centrale verwarming is voor het\ngehele gebouw."},{"id":"e4","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-cfaff2a37f76a6460d4616f1","quote":"Het gebouw is aansluitbaar op het aardgasnet."},{"id":"e5","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-0a99b168a2919a52ecd8190b","quote":"Ik verklaar dat de warmtepomp na installatie ter plaatse is gecontroleerd door een gecertificeerde installateur, al"},{"id":"e6","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-0a99b168a2919a52ecd8190b","quote":"Ik verklaar dat ik en niet de eventueel controlerende gecertificeerde installateur de verantwoordelijkheid en de"},{"id":"e7","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-0a99b168a2919a52ecd8190b","quote":"Ik verklaar dat als de warmtepomp niet de enige centrale verwarming is voor het hele gebouw, de warmtepomp"},{"id":"e8","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-0a99b168a2919a52ecd8190b","quote":"standaard niet actief kan koelen of dat er een optie werd aangekocht en geïnstalleerd waardoor het toestel"},{"id":"e9","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-0a99b168a2919a52ecd8190b","quote":"Ik verklaar dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55°C."},{"id":"e10","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-0a99b168a2919a52ecd8190b","quote":"Ik verklaar dat de minimale energie-efficiëntie eis van de warmtepomp berekend is als de COP (prestatiecoëfficient)"},{"id":"e11","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-0a99b168a2919a52ecd8190b","quote":"gedeeld door 2,5 waarbij de COP gemeten wordt bij 6°C natte bol buitentemperatuur en 20°C binnentemperatuur,"},{"id":"e12","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-4450aeb3965c931ea249e7d5","quote":"energie-efficiëntie Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van"},{"id":"e13","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-4450aeb3965c931ea249e7d5","quote":"Plaats in het vak hiernaast de stempel van uw onderneming."},{"id":"e14","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-b092572db96f23784b2c0091","quote":"minimale energie-efficiëntie (Ns) , %"},{"id":"e15","sourceId":"mvp-guidance-heat-pump","passageId":"p-c89aff7b2fd61f0b81d33df1","quote":"Sinds 1 maart 2026 is het aanvragen van Mijn VerbouwPremie niet meer mogelijk voor niet-woongebouwen."},{"id":"e16","sourceId":"mvp-guidance-heat-pump","passageId":"p-fcebdeac8779e3b4ee6eb8d4","quote":"de warmtepomp moet voldoen aan de minimale seizoensgebonden energie-efficiëntie (Ns) zoals hieronder vermeld. De seizoensgebonden energie-efficiëntie wordt berekend als COP (open definitie) /2,5, waarbij COP (open definitie) de prestatiecoëfficiënt is."},{"id":"e17","sourceId":"mvp-guidance-heat-pump","passageId":"p-fcebdeac8779e3b4ee6eb8d4","quote":"Geothermisch 150% ≤ Ns 150% ≤ Ns 150% ≤ Ns\nLucht-lucht\n160% ≤ Ns\n137% ≤ Ns\n137% ≤ Ns\nLucht-water\n123% ≤ Ns 123% ≤ Ns 123% ≤ Ns"},{"id":"e18","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-cfaff2a37f76a6460d4616f1","quote":"De warmtepomp is de enige centrale verwarming voor het hele gebouw."},{"id":"e19","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-cfaff2a37f76a6460d4616f1","quote":"Dit is altijd van toepassing bij een lucht-waterwarmtepomp; bij de andere types is dit van toepassing als de"},{"id":"e20","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-cfaff2a37f76a6460d4616f1","quote":"Dit hoeft niet ingevuld te worden voor een hybride lucht-waterwarmtepomp."},{"id":"e21","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-4450aeb3965c931ea249e7d5","quote":"Ik verklaar dat de hybride lucht-waterwarmtepomp beschikt over een pakketlabel volgens gedelegeerde verordening"},{"id":"e22","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-d745bfdae347ea85bedc3c90","quote":"f) als de warmtepomp wordt geplaatst in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw moet de warmtepomp voldoen aan de minimale energie-effici"},{"id":"e23","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-057d70cc8161df5b2bdd5efd","quote":"1. Geothermisch 150% <= Ns * 150% <= Ns * 150% <= Ns *\n2. Lucht/water 123% <= Ns * 123% < = Ns * 123% <= Ns *\n3. Lucht/lucht 160% <= Ns ** 137% <= Ns *** 137% <= Ns ***"},{"id":"e24","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-057d70cc8161df5b2bdd5efd","quote":"* bepaald wordt volgens Verordening 813/2013 van de Commissie van 2 augustus 2013"},{"id":"e25","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-057d70cc8161df5b2bdd5efd","quote":"** bepaald wordt volgens Verordening (EU) 206/2012 van de Commissie van 6 maart 2012"},{"id":"e26","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-057d70cc8161df5b2bdd5efd","quote":"*** als volgt wordt vastgelegd:\nNs = COP/2,5"},{"id":"e27","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-057d70cc8161df5b2bdd5efd","quote":"volgens EN 14511;"},{"id":"e28","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-4450aeb3965c931ea249e7d5","quote":"Een eventueel zonthermisch systeem wordt niet beschouwd\nvoor het behalen van deze minimale seizoensgebonden energie-efficiëntie."},{"id":"e29","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-46afd83410b5a3d2fc87313c","quote":"Art. 8. Dit besluit treedt in werking op 1 juli 2025."},{"id":"e30","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-d745bfdae347ea85bedc3c90","quote":"c) de warmtepomp kan niet worden gebruikt voor actieve koeling. Als de warmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn."},{"id":"e31","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-d745bfdae347ea85bedc3c90","quote":"Dit kan enkel aangetoond worden doordat 'reversibel' een productoptie is die niet voorzien werd in de warmtepomp of de warmtepomp standaard niet reversibel is."},{"id":"e32","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-d745bfdae347ea85bedc3c90","quote":"Als zijnde onomkeerbaar wordt niet beschouwd een softwarematige of andere tijdelijke manier van begrenzing;"},{"id":"e33","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-d745bfdae347ea85bedc3c90","quote":"en voor investeringen met eindfactuur vanaf 1 juli 2022, mag de warmtepomp gebruikt worden voor actieve koeling als voor het gebouw waar de warmtepomp wordt geplaatst op de datum van de premieaanvraag de nieuw geplaatste warmtepomp inclusief eventuele"},{"id":"e34","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-4a8be6dfb13e8b591321e4e4","quote":"11) in voorkomend geval: de technische fiche waarop wordt aangetoond dat hetzij:\n(i) de actieve koelfunctie onmogelijk is voor het geplaatste toestel;\n(ii) combinatie van het geplaatste toestel met standaard productoptie om de koelfunctie onomkeerbaar uit te schakelen, in het geval het niet de enige centrale verwarming voor het gebouw is;"},{"id":"e35","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-4a8be6dfb13e8b591321e4e4","quote":"12) voor warmtepompen waarvan de koelfunctie niet onomkeerbaar is uitgeschakeld: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;"},{"id":"e36","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-366ffa492b817df8c66ea865","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025."},{"id":"e37","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a4c2e1b8e259c7b110d8d88","versionId":"1539781","versionStart":"2026-03-01","quote":"Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven."},{"id":"e38","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026."},{"id":"e39","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20-last-version","passageId":"p-2e5aac4d47f95483a12904da","quote":"mag de warmtepomp gebruikt worden voor actieve koeling als voor het gebouw waar de warmtepomp wordt geplaatst op de datum van de premieaanvraag een fotovolta"},{"id":"e40","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20-last-version","passageId":"p-2e5aac4d47f95483a12904da","quote":"sche installatie is aangemeld bij Fluvius en de nieuw geplaatste warmtepomp"},{"id":"e41","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-d745bfdae347ea85bedc3c90","quote":"g) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55"},{"id":"e42","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-d745bfdae347ea85bedc3c90","quote":"h) de persoon die de kwaliteitsvolle uitvoering van de installatie valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6"},{"id":"e43","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-4a8be6dfb13e8b591321e4e4","quote":"10) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid"},{"id":"e44","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-4a8be6dfb13e8b591321e4e4","quote":"13) een verklaring dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55"},{"id":"e45","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-4a8be6dfb13e8b591321e4e4","quote":"15) in voorkomend geval en voor een geothermische, lucht-water of lucht-lucht warmtepomp: een verklaring dat de warmtepomp werd ge"},{"id":"e46","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-4a8be6dfb13e8b591321e4e4","quote":"nstalleerd in een gebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken;"},{"id":"e47","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-4a8be6dfb13e8b591321e4e4","quote":"16) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid"}],"actor":{"text":"The contractor who installed the heat pump in a non-residential building, and the person who validates the quality of the installation; under the ministerial decree of 26 June 2025, art. 3, 1°, h), that person holds a certificate of competence under Energy Decree art. 8.5.1, § 1, 6° or 7° (the form calls this a RESCERT installer).","evidenceIds":["e1","e6","e42"]},"action":{"text":"For applications made from 1 July 2025 to 28 February 2026 (past rule): the contractor gave its own RESCERT certification number, or that of the installer who carried out the control with that installer's name, and signed and stamped the declarations. Law (decree of 26 June 2025, art. 3, 1°, i), 10) and 16)): the application form, the contractor's certificate, the invoices and other supporting documents together contain at least the certification number of the validating person, as stated on the certificate of competence, and a declaration that this person holds that certificate.","evidenceIds":["e1","e2","e5","e13","e43","e47"]},"conditions":[{"text":"The heat pump is the sole central heating of the whole building: the form says this always applies to an air-water heat pump, and to the other types where the heat pump is used for active cooling.","evidenceIds":["e18","e19"]},{"text":"Law (ministerial decree of 26 June 2025, art. 3, 1°, c), d) and i), 11) and 12), in force 1 July 2025 and, under its art. 7, applicable to applications made from 1 July 2025; binding default): the heat pump may not be used for active cooling; if it has an active cooling function, that function must be irreversibly disabled, which can only be shown by 'reversibel' being a product option not provided in the heat pump or by the heat pump not being reversible as standard; a software or other temporary limitation does not count as irreversible. By derogation, for investments with a final invoice from 1 July 2022, the heat pump may be used for active cooling if, on the application date, the newly installed heat pump (including any integrated resistance heating for legionella protection) is the sole central heating of the building. The file holds, where applicable, the technical sheet showing either that active cooling is impossible for the installed unit or the combination of the unit with a standard product option that irreversibly disables cooling where it is not the sole central heating, and, for heat pumps whose cooling is not irreversibly disabled, a declaration that the heat pump is the sole central heating of the building. Form wording (guidance, not law): active cooling is allowed only if the heat pump is the sole central heating of the whole building; otherwise the unit cannot actively cool by default or 'an option was bought and installed' that permanently disables active cooling. The decree's proof is narrower: the form does not require a standard product option or a technical sheet, nor exclude software or temporary limits; where they differ the decree is the default (D-047877e9) and the form's wording does not establish eligibility. Earlier regime (not covered by this record): under art. 7 of the decree of 26 June 2025, applications made before 1 July 2025 remain under the ministerial decree of 20 May 2022 as amended on 29 June 2022 and 15 April 2024, whose archived last version, art. 3, 2°, d), allowed active cooling for final invoices from 1 July 2022 only if, on the application date, a photovoltaic installation was registered with Fluvius for the building and the new heat pump was the sole central heating; see lk-b9b3730c.","evidenceIds":["e30","e31","e32","e33","e34","e35","e29","e3","e7","e8","e36","e39","e40"]},{"text":"Heat emission is through a system with a maximum emission temperature of 55°C. Law: decree of 26 June 2025, art. 3, 1°, g), with a declaration to that effect in the file under i), 13); the form repeats it as a contractor declaration.","evidenceIds":["e9","e41","e44"]},{"text":"Minimum seasonal energy efficiency (Ns). Binding rule: the ministerial decree of 26 June 2025 (in force 1 July 2025, for applications made from 1 July 2025 to 28 February 2026 under its art. 7 and arts. 7 and 8 of the decree of 25 February 2026), art. 3, 1°, f), requires a heat pump in a non-residential building to meet annex 2: geothermal 150% and air-water 123% at every power, both determined under Regulation (EU) No 813/2013; air-air 160% up to 12 kW, determined under Regulation (EU) No 206/2012, and 137% above 12 kW, where Ns = COP/2.5 with COP measured at 6°C wet-bulb outdoor and 20°C indoor temperature according to EN 14511; hybrid air-water 110% package label. Form and guidance wording (differs from the decree, which governs): the form has the contractor declare that the minimum efficiency requirement 'of the heat pump' is calculated as COP/2.5 per EN 14511, and the category page says Ns is calculated as COP/2.5, both without limiting this to air-air heat pumps above 12 kW; the form asks for the minimum energy efficiency (Ns) per heat pump type, and the category page's per-type values match annex 2.","evidenceIds":["e22","e23","e24","e25","e26","e27","e29","e10","e11","e14","e16","e17","e36","e38"]},{"text":"A hybrid air-water heat pump has a package label under Delegated Regulation (EU) No 811/2013 with a minimum seasonal efficiency Ns of 110% for the combination of gas boiler, air-water heat pump and control; a solar thermal system, if any, is not taken into account for reaching this minimum.","evidenceIds":["e21","e12","e28"]},{"text":"The form asks whether the building can be connected to the natural gas grid; this need not be filled in for a hybrid air-water heat pump. Law (decree of 26 June 2025, art. 3, 1°, i), 15)): where applicable, and for a geothermal, air-water or air-air heat pump, the file contains a declaration that the heat pump was installed in a building in an area without a natural gas distribution network at the time the works were carried out. What follows from that declaration for the premium is not stated in the passages read.","evidenceIds":["e4","e20","e45","e46"]}],"timing":[{"text":"Law: the ministerial decree of 26 June 2025 applies from 1 July 2025 (art. 8) and the decree of 20 May 2022 as amended stays applicable to applications made before 1 July 2025 (art. 7); the ministerial decree of 25 February 2026 repeals the 2025 decree (art. 7) but keeps it applicable to applications made before 1 March 2026 (art. 8). This record therefore covers applications made from 1 July 2025 to 28 February 2026. According to the category page (guidance), Mijn VerbouwPremie can no longer be applied for for non-residential buildings since 1 March 2026.","evidenceIds":["e29","e36","e37","e38","e15"]}],"quantities":[{"text":"55°C maximum emission temperature; annex 2 of the 26 June 2025 decree: Ns of at least 150% (geothermal), 123% (air-water), 160% (air-air up to 12 kW), 137% (air-air above 12 kW, Ns = COP/2.5) and 110% package efficiency for hybrids.","evidenceIds":["e9","e23","e26","e12"]}],"limitations":["Source: Mijn VerbouwPremie form MVP-01-220630 ('Attest van de aannemer over een warmtepomp in een niet-woongebouw'), an administrative model form of the Flemish Government archived as a PDF and extracted line by line; it is not law. The single-desk decree of 4 February 2022, art. 3, is not read in this proposition, and of the technical ministerial decree of 25 February 2026 only arts. 7 and 8 were read; the technical ministerial decree of 26 June 2025 (art. 3, 1°, f), art. 8 and annex 2) was read in the LR5 improvement of 11 December 2026. The extracted text carries no publication or validity date; whether this form version is the one currently in use, and for which application dates, was not verified.","Follow-up 10 December 2026: the 'normen en eisen vermeld op www.vlaanderen.be/mijnverbouwpremie' lead to the Mijn VerbouwPremie category page, archived on 10 December 2026 as mvp-guidance-heat-pump (vlaanderen.be has no page by that name). That page is guidance, not law, carries no version date and changes without notice; it is quoted here only where it confirms or adds to the form. It names Regulation (EU) No 813/2013 (ecodesign of space heaters) and No 206/2012 (air conditioners) for non-residential buildings; neither is archived. The table's column headers (up to 12 kW, 12 to 70 kW, above 70 kW) are read from the extracted layout.","The RESCERT scheme itself is not archived and was not read (the binding requirement is the certificate of competence of Energy Decree art. 8.5.1, § 1, 6° or 7°, under the decree of 26 June 2025, art. 3, 1°, h); Energy Decree art. 8.5.1 was not read); whether the contractor's own or the validating installer's certificate number must be valid on the installation date is not stated in the passages. EN 14511 is not archived (paid standard). The form itself requires the hybrid package label under Delegated Regulation (EU) No 811/2013; that regulation is archived (eu-space-heater-energy-labelling-regulation-811-2013) but its text was not read for this record.","The contractor, not the validating certified installer, keeps responsibility and liability for the quality of the work, according to the declaration.","The efficiency condition states the binding ministerial decree of 26 June 2025, art. 3, 1°, f) and annex 2 (archived as flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26, recorded as effective 1 July 2025 to 28 February 2026): Ns = COP/2.5 per EN 14511 applies only to air-air heat pumps above 12 kW, while geothermal and air-water heat pumps are measured under Regulation (EU) No 813/2013 and air-air up to 12 kW under Regulation (EU) No 206/2012. The form's and category page's general COP/2.5 wording is kept as form/guidance text that differs from the decree; the decree governs (D-047877e9). Neither EU regulation nor EN 14511 is archived or read. (On the end date: arts. 7 and 8 of the decree of 25 February 2026 repeal the 2025 decree but keep it for applications made before 1 March 2026.)","The active-cooling condition states the decree of 26 June 2025, art. 3, 1°, c), d) and i), 11) and 12), as the binding default (irreversible disabling shown only by no 'reversibel' option or a unit not reversible as standard, software or temporary limits excluded; cooling allowed for final invoices from 1 July 2022 where the new heat pump is the sole central heating; technical sheet or sole-heating declaration in the file), and the form's 'option bought and installed' route as form wording only (D-047877e9). Point d) as archived reads 'in afwijking van 2°, c)', although the cooling ban is 1°, c); the cross-reference is quoted as archived and not interpreted. Within the decree, point c) admits only two proofs while i), 11), (ii) accepts a technical sheet showing a standard product option that irreversibly disables cooling; how these fit together is not settled here.","The record is limited to applications made from 1 July 2025 to 28 February 2026: art. 7 of the decree of 26 June 2025 keeps the ministerial decree of 20 May 2022 (amended 29 June 2022 and 15 April 2024) for applications made before 1 July 2025, and arts. 7 and 8 of the decree of 25 February 2026 keep the 2025 decree for applications made before 1 March 2026. The earlier regime is covered by lk-b9b3730c; its active-cooling derogation (art. 3, 2°, d), archived last version) also required a photovoltaic installation registered with Fluvius on the application date. Whether the form MVP-01-220630 was also used for applications before 1 July 2025 was not verified; no other 2022 value is stated here.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e29","e36"],"note":"Art. 8 of the ministerial decree of 26 June 2025: in force on 1 July 2025. Under art. 7 applications made before that day follow the older decree of 20 May 2022. The form itself carries no date."},"applicationUntil":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e37","e38","e15"],"note":"Exclusive, by date of the premium application. The ministerial decree of 25 February 2026 repeals the 2025 decree (art. 7) and keeps it only for applications made before 1 March 2026 (art. 8). For those older applications the rule still counts while the file is handled. The category page (guidance) says that no application for non-residential buildings is possible since 1 March 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-85f25d0b-5990-4daa-bdca-1ed4cb008e16

- inputSha256: `4a72820f6df0d16b95b9a4f9af337816206b1c2acdb9fd0a0e47d43b1ba454d5`
- dependencyDigests: `{}`
- passages: fedris-asr-leaves-social-security-portal/p-168f3c51c1a9b3bc9859ff6e (context), fedris-asr-leaves-social-security-portal/p-b616033f2dc03017867569bd (cited), fedris-asr-leaves-social-security-portal/p-d0f1d69657ae3aed42e1b51d (cited), fedris-asr-leaves-social-security-portal/p-7e1d632445ab2aa7730b9525 (context), fedris-accident-declaration-procedure-private-sector/p-cea09297cc232dcbe555c8ad (context), fedris-accident-declaration-procedure-private-sector/p-7f88fc3e846304d80000368a (cited), fedris-accident-declaration-procedure-private-sector/p-7e0e48d8dbf6615c63c654f8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-85f25d0b-5990-4daa-bdca-1ed4cb008e16","kind":"reference","title":"Fedris news: from 1 January 2027 the ASR accident-at-work application leaves the social security portal; employers then declare accidents directly to their accident insurer, on paper or through the insurer's electronic application, or via a broker, insurance agent or social secretariat (guidance, not law)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"fedris-asr-leaves-social-security-portal","passageId":"p-b616033f2dc03017867569bd","quote":"Vanaf 1 januari 2027 verdwijnt de toepassing ASR Arbeidsongevallen van het portaal van de Sociale Zekerheid. Werkgevers kunnen vanaf die datum arbeidsongevallen niet langer via deze toepassing aangeven."},{"id":"e2","sourceId":"fedris-asr-leaves-social-security-portal","passageId":"p-b616033f2dc03017867569bd","quote":"Tot en met 31 december 2026 kunnen werkgevers ASR Arbeidsongevallen nog gewoon gebruiken om een arbeidsongeval elektronisch aan te geven via het portaal van de Sociale Zekerheid."},{"id":"e3","sourceId":"fedris-asr-leaves-social-security-portal","passageId":"p-b616033f2dc03017867569bd","quote":"Werkgevers die hun arbeidsongevallen al rechtstreeks bij hun verzekeraar aangeven, hoeven niets te veranderen aan hun werkwijze."},{"id":"e4","sourceId":"fedris-asr-leaves-social-security-portal","passageId":"p-d0f1d69657ae3aed42e1b51d","quote":"Vanaf 1 januari 2027 gebeurt de aangifte rechtstreeks bij de arbeidsongevallenverzekeraar, op papier of via de elektronische toepassing van de verzekeraar. De aangifte kan ook worden bezorgd via een makelaar, verzekeringsagent of sociaal secretariaat."},{"id":"e5","sourceId":"fedris-asr-leaves-social-security-portal","passageId":"p-b616033f2dc03017867569bd","quote":"28/09/2026"},{"id":"e6","sourceId":"fedris-accident-declaration-procedure-private-sector","passageId":"p-7f88fc3e846304d80000368a","quote":"ontvangt de werkgever een kopie per e-mail;"},{"id":"e7","sourceId":"fedris-accident-declaration-procedure-private-sector","passageId":"p-7f88fc3e846304d80000368a","quote":"krijgt de aangifte een uniek identificatienummer."},{"id":"e8","sourceId":"fedris-accident-declaration-procedure-private-sector","passageId":"p-7f88fc3e846304d80000368a","quote":"Voor deze elektronische aangifte is een specifieke toegang vereist."}],"actor":{"text":"Employer declaring an accident at work.","evidenceIds":["e4"]},"action":{"text":"From 1 January 2027 declares directly to its accident-at-work insurer, on paper or through the insurer's electronic application, or has the declaration delivered by a broker, insurance agent or social secretariat; the ASR application on the social security portal can no longer be used.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Employers that already declare directly to their insurer need not change anything.","evidenceIds":["e3"]},{"text":"Only until 31 December 2026 the ASR portal route remains available; it requires specific access, and after submission the employer receives a copy by e-mail and a unique identification number.","evidenceIds":["e2","e6","e7","e8"]}],"timing":[{"text":"Change effective 1 January 2027, announced by Fedris on 28 September 2026.","evidenceIds":["e1","e5"]}],"limitations":["Guidance, not law: Fedris news item (fedris-asr-leaves-social-security-portal, authority INSTRUCTION) and Fedris procedure page (fedris-accident-declaration-procedure-private-sector). No legal instrument removing the portal channel was found or read; art. 62 of the Accidents at Work Act in the archived consolidation still mentions the portal.","Insurer-specific electronic channels and any structured data format they accept were not researched. Flie must not claim that a declaration was filed unless the insurer positively confirms it; any export would be a prefilled draft for the employer or its social secretariat.","Research proposition only; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1","e4"],"note":"Future change announced by Fedris (guidance, not law) on 28 September 2026: from this date the declaration goes directly to the insurer. Until 31 December 2026 the portal can still be used; the declaration duty itself is stated in lk-98ad262f-656d-4eb8-ac3c-51ce98ae8c3e."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the announcement; later changes not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5

- inputSha256: `e5b5fd1ee7448f5047b955d8d5eddc9882fd7f97f2bb5f78ad6df783a72b60d9`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-02-05-special-frost-allowance/p-9b1428bbf1c69602091b7986 (context), pc124-cao-2026-02-05-special-frost-allowance/p-d7e1db03494adaa063b2dca0 (cited), pc124-cao-2026-02-05-special-frost-allowance/p-48a02a4815d61f398db12bfe (cited), pc124-cao-2026-02-05-special-frost-allowance/p-4fa60e8017073ad929b1ace2 (cited), pc124-cao-2026-02-05-special-frost-allowance/p-ff743263432eb3e2ae791e43 (cited), pc124-frost-allowance-cao-binding-2026-10-22/p-74b2983a37aeb1a97e5d37f9 (context), pc124-frost-allowance-cao-binding-2026-10-22/p-e1b317f43f114b740cfd560b (cited), pc124-frost-allowance-cao-binding-2026-10-22/p-68463ed5995582570f8cc08d (context), pc124-frost-allowance-cao-binding-2026-10-22/p-2b414d13ba3c8d114aa4c723 (cited), pc124-frost-allowance-cao-binding-2026-10-22/p-aec7793199330205ea199cbd (context), pc124-frost-allowance-cao-binding-2026-10-22/p-ce04b1587e2c6c7ba1095a3a (cited), pc124-frost-allowance-cao-binding-2026-10-22/p-2e23de1f99482586f80ad717 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-frost-allowance-cao-binding-2026-10-22/p-0b9d784ee296c1515f31e12b (context), pc124-frost-allowance-cao-binding-2026-10-22/p-3ecf8d6fe3b0810663b0d6d6 (cited), pc124-frost-allowance-cao-binding-2026-10-22/p-5de6c00f8775f8843002b92e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5","kind":"financial","title":"PC 124 special supplementary frost allowance of EUR 6 gross per day paid by Constructiv for bad-weather temporary unemployment on days in the winters 2024-2025 and 2025-2026 (last day 30 April 2026), paid in June 2026 and June 2027","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-d7e1db03494adaa063b2dca0","quote":"Artikel 2. Constructiv kent een bijzondere"},{"id":"e2","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-d7e1db03494adaa063b2dca0","quote":"waarop zij in de periode van 1 oktober 2024 tot"},{"id":"e3","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-d7e1db03494adaa063b2dca0","quote":"en met 30 april 2025 en in de periode van 1"},{"id":"e4","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-d7e1db03494adaa063b2dca0","quote":"oktober 2025 tot en met 30 april 2026 door hun"},{"id":"e5","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-d7e1db03494adaa063b2dca0","quote":"werkgever tijdelijk werkloos werden gesteld"},{"id":"e6","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-d7e1db03494adaa063b2dca0","quote":"wegens weerverlet en waarvoor zij"},{"id":"e7","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-d7e1db03494adaa063b2dca0","quote":"vorstvergoedingen hebben ontvangen."},{"id":"e8","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-48a02a4815d61f398db12bfe","quote":"aan 6,00 euro bruto, in het stelsel van de 6-"},{"id":"e9","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-48a02a4815d61f398db12bfe","quote":"2026 en juni 2027 uitbetaald door Constructiv,"},{"id":"e10","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-4fa60e8017073ad929b1ace2","quote":"wanneer ze minimum 15 euro bedraagt, In"},{"id":"e11","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-ff743263432eb3e2ae791e43","quote":"Ze treedt in werking op 1 oktober 2025 en houdt"},{"id":"e12","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-ff743263432eb3e2ae791e43","quote":"op van kracht te zijn op 30 september 2027."},{"id":"e13","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-ff743263432eb3e2ae791e43","quote":"vanaf 1 oktober 2025 de collectieve arbeids-"},{"id":"e14","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-ff743263432eb3e2ae791e43","quote":"toekenning door Constructivvan een bijzondere"},{"id":"e15","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-ff743263432eb3e2ae791e43","quote":"nummer 181716/ CO/124) op."},{"id":"e16","sourceId":"pc124-frost-allowance-cao-binding-2026-10-22","passageId":"p-e1b317f43f114b740cfd560b","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding."},{"id":"e17","sourceId":"pc124-frost-allowance-cao-binding-2026-10-22","passageId":"p-2b414d13ba3c8d114aa4c723","quote":"Inhoudstafel van 12 november 2026"},{"id":"e18","sourceId":"pc124-frost-allowance-cao-binding-2026-10-22","passageId":"p-ce04b1587e2c6c7ba1095a3a","quote":"Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding"},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e22","sourceId":"pc124-frost-allowance-cao-binding-2026-10-22","passageId":"p-3ecf8d6fe3b0810663b0d6d6","quote":"in de periode van 1 oktober 2024 tot en met 30 april 2025 en in de periode van 1 oktober 2025 tot en met 30 april 2026"}],"actor":{"text":"Constructiv (PC 124 social security fund), for PC 124 workers.","evidenceIds":["e1"]},"action":{"text":"Grants a special supplementary frost allowance for qualifying days.","evidenceIds":["e1"]},"conditions":[{"text":"Days in 1 October 2024 - 30 April 2025 or 1 October 2025 - 30 April 2026 on which the employer put the worker on temporary unemployment due to bad weather and for which the worker received frost allowances.","evidenceIds":["e2","e3","e4","e5","e6","e7"]},{"text":"Paid only if it amounts to at least EUR 15; otherwise carried forward and paid with the next year's allowance once the total reaches EUR 15.","evidenceIds":["e10"]}],"timing":[{"text":"Paid by Constructiv in June 2026 and June 2027 respectively.","evidenceIds":["e9"]},{"text":"Fixed-term CAO in force from 1 October 2025 to 30 September 2027; from 1 October 2025 it abrogates the CAO of 26 June 2023 on the same allowance (181716/CO/124).","evidenceIds":["e11","e12","e13","e14","e15"]},{"text":"General binding force: the agreement (199118/CO/124) was made generally binding by the royal decree of 22 October 2026 (Belgian Official Gazette of 12 November 2026), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 October 2025, more than a year before 12 November 2026, so it is generally binding only from 12 November 2025. From 1 October to 11 November 2025 it bound the signatory organisations, the employers that are members of them or signed it, and their workers (art. 19 of that Act); the position of other PC 124 employers in that period is not settled here. Both payment months, June 2026 and June 2027, fall after 12 November 2025.","evidenceIds":["e16","e17","e18","e19","e20"]},{"text":"The text gives no right to this allowance for days after 30 April 2026, so not for the winter of 2026-2027 (whether that was intended is uncertain, see limitations).","evidenceIds":["e22"]}],"quantities":[{"text":"EUR 6.00 gross per day in the 6-day-week regime; EUR 15 minimum payment.","evidenceIds":["e8","e10"]}],"limitations":["Research package rq-91d86a33d82302352fe8cc4e78858923. Only p-ff743263432eb3e2ae791e43 (art. 7, duration and abrogation) is assigned; arts. 2-4 (p-d7e1db03494adaa063b2dca0, p-48a02a4815d61f398db12bfe, p-4fa60e8017073ad929b1ace2) are context. The index labels the assigned passage \"Art. 8\"; the text is art. 7.","The replaced CAO of 26 June 2023 (181716/CO/124) is now archived as pc124-cao-2023-06-26-special-frost-allowance (deposited text): EUR 5.35 gross a day (art. 3) for the winters 1 October 2022 - 30 April 2023 and 1 October 2023 - 30 April 2024 (art. 2), paid by Constructiv in June 2024 and June 2025 (art. 4), in force 1 October 2023 to 30 September 2025 (art. 7); its binding royal decree of 25 January 2024 (Official Gazette 15 February 2024) is archived as pc124-frost-allowance-binding-royal-decree-2024-01-25. The agreement of 3 July 2025 (made generally binding by royal decree of 11 January 2026, Official Gazette 23 January 2026, archived as pc124-extension-cao-2025-07-03-binding-2026-01-11) extended it to 31 December 2025 (art. 4, p-f46b02ed20d9b6c550a4695b), but the agreement of 5 February 2026 abrogates it from 1 October 2025.","Possible drafting inconsistency in the source: art. 2 names the winters 1 October 2024 - 30 April 2025 and 1 October 2025 - 30 April 2026, while art. 4 pays in June 2026 and June 2027 and the CAO runs from 1 October 2025 to 30 September 2027. The deposited Dutch and French columns and the Gazette annex of the binding royal decree all carry the same dates, so the proposition states them as written; whether the winters 2025-2026 and 2026-2027 were meant, and which winter each June payment covers, must be checked with Constructiv. The predecessor agreement of 26 June 2023 has the same pattern (in force 1 October 2023, it names the winters 2022-2023 and 2023-2024 and pays in June 2024 and June 2025), which suggests the dates follow the sector's usual drafting rather than an error; this is an indication only, not a confirmation.","Paid by the sector fund via payment institutions, not by the employer. For Flie this is relevant only to explain worker income during bad-weather temporary unemployment; the employer still has to record the bad-weather days correctly for ONEM/RVA.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 5 February 2026 (199118/CO/124) was declared generally binding by royal decree of 22 October 2026 (archived as pc124-frost-allowance-cao-binding-2026-10-22, Official Gazette 12 November 2026), whose annex reproduces the agreement. Evidence quotes come from the deposited copy, not from the Gazette text; the start of the general binding force is in the timing claims.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-11-12","evidenceIds":["e18","e17","e19"],"note":"Safe start for every PC 124 employer. The agreement itself is in force from 1 October 2025 and bound the signatory organisations and their member employers from that day. The royal decree that makes it generally binding was published on 12 November 2026 and can work back at most one year (art. 32 of the Act of 5 December 1968), so it binds the other employers from 12 November 2025. The date is derived from these texts."},"applicationUntil":{"status":"KNOWN","value":"2027-10-01","evidenceIds":["e18","e21"],"note":"Exclusive. The agreement ends on 30 September 2027, and the binding royal decree ends with it (art. 33 of the Act of 5 December 1968). Only days up to 30 April 2026 give a right to the allowance, but the payment of June 2027 still falls under the agreement."},"verifiedOn":"2026-12-24"}}
```

## lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a

- inputSha256: `1d6584700dd275ee80292ce5fe37bbe07bcfa373ef33e08c3225705497884616`
- dependencyDigests: `{}`
- passages: flemish-energy-premiums-ministerial-decree-2022-05-20/p-e184a5b1c8e5234db390731e (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-7cdb8370cb6fee163447277f (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-b05cc8705d70beacb6c51f8f (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-691ce4e670ac16b0c322dd9a (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-cd29037bd9872a7456e34f8e (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-efa8fc3f740963e37855b6c7 (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-ddc9049ae83ece9391952850 (context), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-08fd67450f3f1e680d66b5f8 (context), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-1c26dd172318ef4b6f7f4e07 (cited), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-2682a09e657729e2ea5905df (context), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-68544565f8d8ff6c0aba4f81 (context), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-51d83118986700a1b6a16f0d (cited), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-70c2c4c59c729a351b60e8e8 (context), flemish-energy-premiums-ministerial-decree-2022-05-20-last-version/p-fba1cfffaee26cc9df3f9a5a (context), flemish-energy-premiums-ministerial-decree-2022-05-20-last-version/p-216fc9b6b8b337109ab5a7f8 (cited), flemish-energy-premiums-ministerial-decree-2022-05-20-last-version/p-cc2326afa63b911a5eee9200 (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-1b6870d6ae7d8452326ccb70 (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-b670569378bf5169617d2c78 (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-e1c7c5b5ac0ea440af1c2759 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-d69db01ba6b96239a6a25c2f (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-56b1af6a0d609d6b5c4022f2 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-366ffa492b817df8c66ea865 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-46afd83410b5a3d2fc87313c (cited), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-3fcb11d03e76e14679ede163 (context), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-84b6c25ce6ec732945340123 (cited), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-2f359b24198a90836dcdd65b (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ac4ba102efbf7ce21290d173 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a","kind":"obligation","title":"Historical rule (ministerial decree of 20 May 2022, art. 2, 7°, for energy-premium applications filed before 1 July 2025): for the asbestos removal of Energiebesluit art. 6.4.1/1, fifth and sixth paragraphs, and art. 6.4.1/5, third and fourth paragraphs, the person removing the asbestos holds a valid simple-operations certificate under the Code on well-being at work at the time of the works, the removal follows OVAM's code of good practice 'Veilig werken met asbestdaken en -gevels' or the contractor is a member of the 'Asbestcharter voor dakaannemers', and the application form, the contractor's completed and signed certificate, the invoices and other evidence together state at least, for works from 1 October 2021, the date of the 30bis declaration of dangerous works or of the notification to the FPS Employment, the m² of asbestos roof, under-roof or facade material removed per type (including facade slates), the cost and the listed declarations; until the repeal by the ministerial decree of 15 April 2024 (in force 3 May 2024 according to Justel), when roof or attic-floor insulation was combined with removing an asbestos roof or under-roof, also proof of existing solar collectors or PV panels or a copy of the solar map report","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7cdb8370cb6fee163447277f","quote":"Art. 2. De nadere regels en technische vereisten, vermeld in artikel 6.4.1/1 tiende lid en artikel 6.4.1/5 achtste lid, van het Energiebesluit van 19 november 2010, zijn de volgende:"},{"id":"e2","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-cd29037bd9872a7456e34f8e","quote":"7° wat betreft de asbestverwijdering, vermeld in artikel 6.4.1/1, vijfde en zesde lid en in artikel 6.4.1/5, derde en vierde lid van het Energiebesluit van 19 november 2010:"},{"id":"e3","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-cd29037bd9872a7456e34f8e","quote":"a) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;"},{"id":"e4","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-cd29037bd9872a7456e34f8e","quote":"b) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';"},{"id":"e5","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-cd29037bd9872a7456e34f8e","quote":"c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:"},{"id":"e6","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-cd29037bd9872a7456e34f8e","quote":"1) voor werken uitgevoerd vanaf 1 oktober 2021: de datum van aangifte gevaarlijke werken 30bis bij de Sociale Zekerheid of de datum van melding van de uitvoering van de asbestverwijdering bij de FOD Werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;"},{"id":"e7","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-cd29037bd9872a7456e34f8e","quote":"2) de asbesthoudende dak-, onderdak- of geveloppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten, gevelleien) dat werd verwijderd;"},{"id":"e8","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-cd29037bd9872a7456e34f8e","quote":"3) de kostprijs van de asbestverwijdering;"},{"id":"e9","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-cd29037bd9872a7456e34f8e","quote":"4) een verklaring dat het asbest werd verwijderd van het dak, onderdak dan wel de buitengevel;"},{"id":"e10","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-efa8fc3f740963e37855b6c7","quote":"5) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;"},{"id":"e11","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-efa8fc3f740963e37855b6c7","quote":"6) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers';"},{"id":"e12","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-efa8fc3f740963e37855b6c7","quote":"7) in geval van het aanbrengen van dak- of zoldervloerisolatie en de gelijktijdige verwijdering van de asbesthoudende dakbedekking of het asbesthoudend onderdak: een bewijs van de reeds aanwezige thermische zonnecollectoren of fotovoltaïsche panelen of een kopie van het rapport aangemaakt via de zonnekaart, ter beschikking gesteld door het Vlaams Energie- en Klimaatagentschap."},{"id":"e13","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2024-04-15","passageId":"p-1c26dd172318ef4b6f7f4e07","quote":"Art. 3. In artikel 2 van hetzelfde besluit, wordt punt 7°, c), 7) opgeheven."},{"id":"e14","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2024-04-15","passageId":"p-51d83118986700a1b6a16f0d","quote":"3 mei 2024"},{"id":"e15","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20-last-version","passageId":"p-216fc9b6b8b337109ab5a7f8","quote":"(1)<MB 2024-04-15/04, art. 3, 003; Inwerkingtreding : 03-05-2024>"},{"id":"e16","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b670569378bf5169617d2c78","quote":"Art. 5. Dit besluit treedt in werking op 1 juli 2022."},{"id":"e17","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-56b1af6a0d609d6b5c4022f2","quote":"Art. 6. Het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010, gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, wordt opgeheven."},{"id":"e18","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-366ffa492b817df8c66ea865","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025."},{"id":"e19","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2024-04-15","passageId":"p-84b6c25ce6ec732945340123","quote":"Art. 8. Artikel 1, 2, 5 en 6 treden in werking op 1 januari 2025."},{"id":"e20","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-46afd83410b5a3d2fc87313c","quote":"Art. 8. Dit besluit treedt in werking op 1 juli 2025."}],"actor":{"text":"The premium applicant, whose file includes the certificate the contractor removing the asbestos completes and signs; the person removing the asbestos holds the simple-operations certificate.","evidenceIds":["e3","e5"]},"action":{"text":"For applications made before 1 July 2025: the asbestos removal had to meet the conditions, and the application form, the contractor's certificate, the invoices and other evidence together had to contain the listed data and declarations.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"conditions":[{"text":"Scope: art. 2 sets the detailed rules and technical requirements of Energiebesluit art. 6.4.1/1, tenth paragraph, and art. 6.4.1/5, eighth paragraph; 7° concerns the asbestos removal of art. 6.4.1/1, fifth and sixth paragraphs, and art. 6.4.1/5, third and fourth paragraphs.","evidenceIds":["e1","e2"]},{"text":"Valid simple-operations certificate of the person removing the asbestos at the time of the works.","evidenceIds":["e3","e10"]},{"text":"The removal follows the OVAM code of good practice, or the contractor is a member of the asbestos charter for roofing contractors.","evidenceIds":["e4","e11"]},{"text":"The file states the roof, under-roof or facade asbestos area per material type (asbestos-cement under-roof, roof slates, corrugated sheets, facade slates), the cost of the removal and a declaration whether the asbestos was removed from the roof, under-roof or outer facade.","evidenceIds":["e7","e8","e9"]},{"text":"Only until the repeal of item 7) by art. 3 of the ministerial decree of 15 April 2024 (in force 3 May 2024 according to the Justel metadata; art. 8 defers only arts. 1, 2, 5 and 6 to 1 January 2025): when roof or attic-floor insulation was combined with removing the asbestos roof covering or under-roof, proof of existing thermal solar collectors or PV panels or a copy of the solar map report.","evidenceIds":["e12","e13","e14","e15","e19"]}],"timing":[{"text":"The 30bis or FPS notification date is required for works carried out from 1 October 2021.","evidenceIds":["e6"]},{"text":"In force 1 July 2022 (art. 5); repealed by the decree of 26 June 2025 (art. 6) and kept only for premium applications filed before 1 July 2025 (art. 7). Item 7) of 7°, c) repealed from 3 May 2024.","evidenceIds":["e16","e17","e18","e13","e14","e20"]}],"limitations":["Source: Belgian Official Gazette text (original publication) of the ministerial decree of 20 May 2022 laying down the detailed rules and technical requirements of Energiebesluit arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1, as archived (flemish-energy-premiums-ministerial-decree-2022-05-20). In force 1 July 2022 (art. 5). Its amendments of 29 June 2022 (archived; changes art. 3 and the annexes, not art. 2) and 15 April 2024 (archived; its art. 3 repeals art. 2, 7°, c), 7)) were checked for art. 2, 7°: only item 7) of c) is repealed, as the archived last consolidated version (flemish-energy-premiums-ministerial-decree-2022-05-20-last-version) also shows.","Historical rule: the decree is repealed by art. 6 of the ministerial decree of 26 June 2025, and art. 7 of that decree keeps it only for premium applications filed before 1 July 2025. Which applications filed before 1 July 2022 it governed, and the underlying premium conditions of the Energiebesluit (amounts, applicants, deadlines), were not established here.","A premium file is the client's application; Flie could help the contractor keep the data its signed attestation must contain (dates, product, quantities, values, photos), but it must not file applications, decide eligibility or claim that a premium will be granted.","Whether the repeal of item 7) applies by the date of the application, of the works or of the decision was not established; the archived amending decree contains no transitional rule for it.","Differences with the 2025 text (lk-c1f884f1-5e1b-4319-b7e3-1ab50d1cda02): the 2022 text also covered facades and facade slates; the 2025 text lists only roof and under-roof. The underlying asbestos and 30bis rules are in other sources and were not read here.","Split on 15 December 2026 from lk-507778ca-42e4-4900-b1de-a0cce6384acb, which joined the glazing and asbestos-removal rules; this record states art. 2, 7°.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-energy-premiums-amendment-ministerial-decree-2024-04-15, flemish-energy-premiums-ministerial-decree-2022-05-20 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-507778ca-42e4-4900-b1de-a0cce6384acb","evidenceIds":["e3","e4","e6","e7","e12"],"note":"Atomic successor (art. 2, 7°, asbestos removal) of the compound original, from the same archived text and the archived 2024 amendment."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e16"],"note":"Entry into force of the ministerial decree of 20 May 2022 (art. 5). Item 7) of 7°, c) (solar proof) ended earlier, on 3 May 2024."},"applicationUntil":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e17","e18","e20"],"note":"Exclusive, for new applications: repeal by art. 6 of the ministerial decree of 26 June 2025, in force on 1 July 2025 (art. 8)."},"repeal":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e17","e20"],"note":"Arts. 6 and 8 of the ministerial decree of 26 June 2025."},"transitional":[{"text":"The 2022 rules stay applicable to premium applications made before 1 July 2025 (art. 7 of the decree of 26 June 2025).","evidenceIds":["e18"]}],"verifiedOn":"2026-12-24"}}
```

## lk-c1f884f1-5e1b-4319-b7e3-1ab50d1cda02

- inputSha256: `6fe31236952d05a34a7b19897de0ad3c6aea6147dd0183902fd82204ada8329a`
- dependencyDigests: `{}`
- passages: flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-37878ed823efdd760310a14c (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-e0cbd2f9ada39bae404b3a39 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-33fd99c215c92a09ee43d368 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-d745bfdae347ea85bedc3c90 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-366ffa492b817df8c66ea865 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-46afd83410b5a3d2fc87313c (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ac4ba102efbf7ce21290d173 (context), mvp-technical-ministerial-decree-2026/p-513ce14a605cc44ec0284e2d (context), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (cited), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (cited), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c1f884f1-5e1b-4319-b7e3-1ab50d1cda02","kind":"obligation","title":"Historical rule (premium applications made from 1 July 2025 to 28 February 2026): Ministerial decree of 26 June 2025 on energy-premium technical requirements, art. 2, 7° (asbestos removal with roof insulation): the person removing asbestos holds a valid certificate for simple operations under the Code on well-being at work at the time of the works, removal follows OVAM's code of good practice 'Veilig werken met asbestdaken en -gevels' or the contractor is a member of the 'Asbestcharter voor dakaannemers', and the file states at least, for works from 1 October 2021, the date of the 30bis declaration of dangerous works or of the notification to the FPS Employment, the m² per type of asbestos roof or under-roof material removed, the cost and the listed declarations; repealed from 1 March 2026 by the ministerial decree of 25 February 2026, which instead asks for the 30bis declaration number where a 30bis declaration is required and otherwise the FPS notification date","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0cbd2f9ada39bae404b3a39","quote":"a) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;"},{"id":"e2","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0cbd2f9ada39bae404b3a39","quote":"b) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';"},{"id":"e3","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0cbd2f9ada39bae404b3a39","quote":"het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e4","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0cbd2f9ada39bae404b3a39","quote":"1) voor werken uitgevoerd vanaf 1 oktober 2021: de datum van aangifte gevaarlijke werken 30bis bij de Sociale Zekerheid of de datum van melding van de uitvoering van de asbestverwijdering bij de FOD Werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;\n2) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;\n3) de kostprijs van de asbestverwijdering;\n4) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;"},{"id":"e5","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-33fd99c215c92a09ee43d368","quote":"5) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;"},{"id":"e6","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-46afd83410b5a3d2fc87313c","quote":"Art. 8. Dit besluit treedt in werking op 1 juli 2025."},{"id":"e7","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a4c2e1b8e259c7b110d8d88","versionId":"1539781","versionStart":"2026-03-01","quote":"Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven."},{"id":"e8","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026."},{"id":"e9","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-2c44e5eada698716c7a4b1b3","versionId":"1539783","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."}],"actor":{"text":"Premium applicant and the roofing contractor removing asbestos, whose worker holds the simple-operations certificate.","evidenceIds":["e1","e3"]},"action":{"text":"For applications made from 1 July 2025 to 28 February 2026: the asbestos removal had to meet the conditions and the file had to contain the listed data and declarations.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Valid simple-operations certificate of the person removing the asbestos at the time of the works.","evidenceIds":["e1","e5"]},{"text":"OVAM code of good practice followed, or contractor member of the asbestos charter for roofing contractors.","evidenceIds":["e2"]},{"text":"Square metres per type of asbestos-containing roof or under-roof material (asbestos-cement under-roof, slates, corrugated sheets).","evidenceIds":["e4"]}],"timing":[{"text":"Applies to premium applications made from 1 July 2025 (entry into force, art. 8) until 28 February 2026; the decree of 25 February 2026 repeals it (art. 7) and keeps it only for applications made before 1 March 2026 (art. 8).","evidenceIds":["e6","e7","e8","e9"]},{"text":"Within that window, the 30bis or FPS notification date is required for works carried out from 1 October 2021.","evidenceIds":["e4"]}],"limitations":["Archived Belgian Official Gazette text of the ministerial decree of 26 June 2025 (SHA-256 c4f09bd4…), in force 1 July 2025 (art. 8) and repealed from 1 March 2026; amendments in between were not checked. The underlying premium articles 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 of the Energy Decree of 19 November 2010 (premium amounts, Rd or U minimums, who may apply, application deadlines) are not in this source and were not verified.","The decree of 26 June 2025 is repealed from 1 March 2026 by art. 7 of the ministerial decree of 25 February 2026 (archived as mvp-technical-ministerial-decree-2026, passage p-5a4c2e1b8e259c7b110d8d88), and art. 8 of that decree (p-785b981678b3fbf508619d1c) keeps the 2025 rules only for premium applications made before 1 March 2026. The rules quoted here therefore govern applications made from 1 July 2025 to 28 February 2026; later applications follow the 2026 decree, whose asbestos item (art. 3, 7°, c) and art. 6, 7°, f)) asks for the 30bis declaration number where a 30bis declaration is required and otherwise the FPS notification date; its other items were not compared here.","The 2025 text lists only roof and under-roof asbestos; the 2022 decree also listed facade slates (see the P1-106 proposition on the 2022 decree). The asbestos and 30bis rules themselves are in other sources and not verified here.","Flie may record the company's own 30bis declaration date and the worker's certificate as context; it must not claim that a declaration was accepted.","A premium file is the client's application; Flie could help the contractor keep the data its signed attestation must contain (dates, product, quantities, values, photos), but it must not file applications, decide eligibility or claim that a premium will be granted.","The 30bis item of the 2026 rule is in the separate record lk-32c76dd9-1bb5-4aad-a715-42663af570fe.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e6"],"note":"Entry into force of the ministerial decree of 26 June 2025 (art. 8). Applications made before that date stay under the decree of 20 May 2022."},"applicationUntil":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e7","e8","e9"],"note":"Exclusive, for new applications: repeal by art. 7 of the ministerial decree of 25 February 2026, in force on 1 March 2026 (art. 9)."},"repeal":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e7","e9"],"note":"Arts. 7 and 9 of the ministerial decree of 25 February 2026."},"transitional":[{"text":"The 2025 rules stay applicable to premium applications made before 1 March 2026 (art. 8 of the decree of 25 February 2026).","evidenceIds":["e8"]}],"verifiedOn":"2026-12-24"}}
```

## lk-d6bb4248-2bd6-44f1-b0e4-9a0c3e41e452

- inputSha256: `6e8a5a5188c8af31ce19368470e4e1cff2218a1fe53a209644400253a2231c25`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-d77f3669f0778777ef98fc07 (cited), flemish-lez-annex-gazette-2017-05-09/p-776e328a9a43ef6b57db370e (cited), flemish-lez-annex-gazette-2017-05-09/p-9ffeba0919e7d5e24482dc83 (cited), flemish-lez-annex-gazette-2017-05-09/p-83029d2410d3934ac8d8a838 (context), flemish-lez-annex-gazette-2017-05-09/p-665de91e7309ff76cafaa9de (context), kb-wib-92-art-2bis-income-2026/p-214f2200e2e73bb90ee6fc4e (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-d6bb4248-2bd6-44f1-b0e4-9a0c3e41e452","kind":"deadline","title":"Historical (2017 wording, until 31 December 2019; third paragraph replaced from 1 January 2020, current text in lk-0602dc92-17be-460f-8854-f7408f3052c4): Exemption of interest on loans to start-up companies (royal decree of 28 April 2017 inserting art. 2bis in the royal decree implementing the Income Tax Code 1992): from the year after the loan was concluded, a company referred to in art. 21, first paragraph, 13° of the Income Tax Code 1992 draws up each year before 31 March a document stating the interest paid in the previous year and certifying whether it met the conditions of that provision during the whole previous year (or since the loan date); it hands the document to the lender and sends a copy to the tax administration within the same period; the lender keeps its copy available to the administration; the decree applies from tax year 2017, for which the date was 30 June 2017","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-776e328a9a43ef6b57db370e","quote":"Art. 2bis. De in artikel 21, eerste lid, 13°, van het Wetboek van de"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-776e328a9a43ef6b57db370e","quote":"inkomstenbelastingen 1992 bedoelde ondernemingen moeten, vanaf"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-776e328a9a43ef6b57db370e","quote":"het jaar dat volgt op het jaar waarin de beoogde lening werd afgesloten,"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-776e328a9a43ef6b57db370e","quote":"jaarlijks vóór 31 maart een document opstellen dat:"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-776e328a9a43ef6b57db370e","quote":"a) het bedrag vermeldt van de gedurende het vorige jaar betaalde"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-776e328a9a43ef6b57db370e","quote":"b) bevestigt of de onderneming al dan niet gedurende het volledige"},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-776e328a9a43ef6b57db370e","quote":"voorwaarden opgenomen in artikel 21, eerste lid, 13°, van hetzelfde"},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-776e328a9a43ef6b57db370e","quote":"lid bedoelde termijn worden overhandigd aan de kredietgever."},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-776e328a9a43ef6b57db370e","quote":"Een afschrift van het in het eerste lid bedoelde document moet aan de"},{"id":"e10","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-776e328a9a43ef6b57db370e","quote":"administratie worden bezorgd binnen de in het eerste lid bedoelde"},{"id":"e11","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-776e328a9a43ef6b57db370e","quote":"De kredietgever moet zijn exemplaar van de bedoelde documenten"},{"id":"e12","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d77f3669f0778777ef98fc07","quote":"beroepswerkzaamheid van de kredietgever afgesloten leningen"},{"id":"e13","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-9ffeba0919e7d5e24482dc83","quote":"Art. 2. Dit besluit is van toepassing vanaf aanslagjaar 2017."},{"id":"e14","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-9ffeba0919e7d5e24482dc83","quote":"Met betrekking tot het aanslagjaar 2017 wordt de datum van"},{"id":"e15","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-9ffeba0919e7d5e24482dc83","quote":"31 maart, vermeld in artikel 1, verschoven naar 30 juni 2017."},{"id":"e16","sourceId":"kb-wib-92-art-2bis-income-2026","passageId":"p-214f2200e2e73bb90ee6fc4e","quote":"Art. 2bis, derde lid, is van toepassing vanaf 01.01.2020 (art. 1 en 6, KB 28.06.2019 - B.S. 08.07.2019; Numac: 2019030580)"},{"id":"e17","sourceId":"kb-wib-92-art-2bis-income-2026","passageId":"p-214f2200e2e73bb90ee6fc4e","quote":"Een afschrift van het in het eerste lid bedoelde document moet langs elektronische weg aan de administratie worden bezorgd binnen de in het eerste lid bedoelde termijn."}],"actor":{"text":"Company referred to in art. 21, first paragraph, 13° of the Income Tax Code 1992 that took a loan from a lender outside the lender's professional activity.","evidenceIds":["e1","e2","e12"]},"action":{"text":"Under the 2017 wording: drew up an annual document with the interest paid in the previous year and a statement whether it met the conditions of art. 21, first paragraph, 13°; gave it to the lender and sent a copy to the administration (since 1 January 2020 the copy must be sent electronically, see lk-0602dc92-17be-460f-8854-f7408f3052c4). The lender had to keep its copy available to the administration.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11","e17"]},"conditions":[{"text":"Starts from the year after the year in which the loan was concluded.","evidenceIds":["e3"]}],"exceptions":[{"text":"For tax year 2017 the 31 March date was moved to 30 June 2017.","evidenceIds":["e14","e15"]}],"timing":[{"text":"Each year before 31 March.","evidenceIds":["e4"]},{"text":"The royal decree applies from tax year 2017.","evidenceIds":["e13"]},{"text":"The third paragraph (copy to the administration) has another wording from 1 January 2020: the copy must be sent electronically. The yearly document itself is still due under the current text.","evidenceIds":["e16","e17"]}],"limitations":["Quoted from the royal decree of 28 April 2017 in the Belgian Official Gazette of 9 May 2017 (source flemish-lez-annex-gazette-2017-05-09, SHA-256 2788a896…, two-column extraction; Dutch fragments quoted, French read alongside). This is the 2017 wording of art. 2bis, kept as history.","Superseded in part, successor lk-0602dc92-17be-460f-8854-f7408f3052c4: the current text of KB/WIB 92 art. 2bis (FisconetPlus, income 2026; source kb-wib-92-art-2bis-income-2026) is the same except its third paragraph, which since 1 January 2020 (royal decree of 28 June 2019) requires the copy to be sent to the administration electronically. The successor also quotes the conditions of Income Tax Code 1992 art. 21, first paragraph, 13° as they stand for income 2026 and 2027 (a small company registered for at most 48 months, a loan from a natural person through a licensed crowdfunding platform for at least four years, refinancing loans excluded); the 2017 wording of art. 21 is not saved, so which loans qualified in 2017 is not settled.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e13","e14","e15"],"note":"The royal decree of 28 April 2017 applies from tax year 2017 (art. 2), read here as the calendar year 2017. It was published only on 9 May 2017, and the first document was due by 30 June 2017 instead of 31 March."},"applicationUntil":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e16","e17"],"note":"Exclusive, for this wording. The third paragraph applies in its new wording from 1 January 2020, according to the note in the FisconetPlus text; the royal decree of 28 June 2019 itself is not archived. The other paragraphs go on in lk-0602dc92-17be-460f-8854-f7408f3052c4."},"verifiedOn":"2026-12-24"}}
```

## lk-d9540f79-45fd-4e03-afb1-3a9fb7366135

- inputSha256: `d27e9aa51e5086b236faa17ca1cf3e676e22a5ecc7ffcb787f8c6b3bc1e018d9`
- dependencyDigests: `{}`
- passages: flemish-energy-premiums-ministerial-decree-2022-05-20/p-e184a5b1c8e5234db390731e (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-7cdb8370cb6fee163447277f (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-b05cc8705d70beacb6c51f8f (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-7b0c95757707b118b55623ef (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-691ce4e670ac16b0c322dd9a (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-cd29037bd9872a7456e34f8e (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-efa8fc3f740963e37855b6c7 (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-1b6870d6ae7d8452326ccb70 (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-b670569378bf5169617d2c78 (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-e1c7c5b5ac0ea440af1c2759 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-d69db01ba6b96239a6a25c2f (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-56b1af6a0d609d6b5c4022f2 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-366ffa492b817df8c66ea865 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-46afd83410b5a3d2fc87313c (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ac4ba102efbf7ce21290d173 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9540f79-45fd-4e03-afb1-3a9fb7366135","kind":"obligation","title":"Historical rule (ministerial decree of 20 May 2022, art. 2, 6°, for energy-premium applications filed before 1 July 2025): for the glazing premium of Energiebesluit arts. 6.4.1/1 and 6.4.1/5, the Ug value of new glazing is calculated under NBN EN 673 in line with the CE marking (polycarbonate sheets and roof domes also qualify, with U under NBN EN 16153 and NBN EN 1873), the premium is based on the new glazing area without frames, only glazing in spaces heated directly or indirectly afterwards qualifies and glazing in verandas does not, and the application form, the contractor's completed and signed certificate, the invoices and other evidence together state at least the date of the works, brand and type, cost, area, Ug or U value, the replaced glazing type where relevant, declarations on the veranda exclusion, the calculation standard and heated spaces, and a dated photo of the glass showing the building","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7cdb8370cb6fee163447277f","quote":"Art. 2. De nadere regels en technische vereisten, vermeld in artikel 6.4.1/1 tiende lid en artikel 6.4.1/5 achtste lid, van het Energiebesluit van 19 november 2010, zijn de volgende:"},{"id":"e2","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-691ce4e670ac16b0c322dd9a","quote":"6° wat betreft de oppervlakte beglazing, vermeld in artikel 6.4.1/1, eerste lid, 6° en in artikel 6.4.1/5, eerste lid, 6° van het Energiebesluit van 19 november 2010:"},{"id":"e3","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-691ce4e670ac16b0c322dd9a","quote":"a) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;"},{"id":"e4","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-691ce4e670ac16b0c322dd9a","quote":"b) transparante kunststofplaten (polycarbonaat) en lichtkoepels komen eveneens in aanmerking indien voldaan wordt aan de overige eisen, de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel worden bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;"},{"id":"e5","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-691ce4e670ac16b0c322dd9a","quote":"c) de premie wordt berekend op basis van de nieuw geplaatste oppervlakte beglazing, waarbij de oppervlakte van de raamprofielen niet in rekening wordt gebracht;"},{"id":"e6","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-691ce4e670ac16b0c322dd9a","quote":"d) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;"},{"id":"e7","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-cd29037bd9872a7456e34f8e","quote":"e) beglazing geplaatst in veranda's komt niet in aanmerking;"},{"id":"e8","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-cd29037bd9872a7456e34f8e","quote":"het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e9","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-cd29037bd9872a7456e34f8e","quote":"2) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;"},{"id":"e10","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-cd29037bd9872a7456e34f8e","quote":"4) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;"},{"id":"e11","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-cd29037bd9872a7456e34f8e","quote":"5) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;"},{"id":"e12","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-cd29037bd9872a7456e34f8e","quote":"7) een verklaring dat het glas niet werd geplaatst in een veranda;"},{"id":"e13","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-cd29037bd9872a7456e34f8e","quote":"8) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;"},{"id":"e14","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-cd29037bd9872a7456e34f8e","quote":"9) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;"},{"id":"e15","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-cd29037bd9872a7456e34f8e","quote":"10) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht."},{"id":"e16","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-cd29037bd9872a7456e34f8e","quote":"6) in voorkomend geval: het type beglazing dat werd vervangen;"},{"id":"e17","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b670569378bf5169617d2c78","quote":"Art. 5. Dit besluit treedt in werking op 1 juli 2022."},{"id":"e18","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-56b1af6a0d609d6b5c4022f2","quote":"Art. 6. Het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010, gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, wordt opgeheven."},{"id":"e19","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-366ffa492b817df8c66ea865","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025."},{"id":"e20","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-46afd83410b5a3d2fc87313c","quote":"Art. 8. Dit besluit treedt in werking op 1 juli 2025."}],"actor":{"text":"The premium applicant, whose file includes the certificate the glazing contractor completes and signs.","evidenceIds":["e8"]},"action":{"text":"For applications made before 1 July 2025: the new glazing had to meet the technical requirements, and the application form, the contractor's certificate, the invoices and other evidence together had to contain the listed data and declarations.","evidenceIds":["e1","e2","e3","e8","e9","e10","e11","e12","e13","e14","e15","e16"]},"conditions":[{"text":"Scope: art. 2 sets the detailed rules and technical requirements of Energiebesluit art. 6.4.1/1, tenth paragraph, and art. 6.4.1/5, eighth paragraph; 6° concerns the glazing area of arts. 6.4.1/1, first paragraph, 6° and 6.4.1/5, first paragraph, 6°.","evidenceIds":["e1","e2"]},{"text":"Ug of the new glazing calculated under NBN EN 673 in line with the CE marking; polycarbonate sheets and roof domes also qualify if the other requirements are met, with U determined under NBN EN 16153 and NBN EN 1873 respectively.","evidenceIds":["e3","e4"]},{"text":"Only glazing in spaces heated directly or indirectly after placement qualifies.","evidenceIds":["e6"]}],"exceptions":[{"text":"Glazing placed in verandas does not qualify.","evidenceIds":["e7"]}],"timing":[{"text":"In force 1 July 2022 (art. 5); repealed by the decree of 26 June 2025 (art. 6) and kept only for premium applications filed before 1 July 2025 (art. 7).","evidenceIds":["e17","e18","e19","e20"]}],"quantities":[{"text":"The premium is calculated on the newly placed glazing area, frames excluded.","evidenceIds":["e5"]}],"limitations":["Source: Belgian Official Gazette text (original publication) of the ministerial decree of 20 May 2022 laying down the detailed rules and technical requirements of Energiebesluit arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1, as archived (flemish-energy-premiums-ministerial-decree-2022-05-20). In force 1 July 2022 (art. 5). Its amendments of 29 June 2022 (archived; changes art. 3 and the annexes, not art. 2) and 15 April 2024 (archived; its art. 3 repeals art. 2, 7°, c), 7)) were checked for art. 2, 6°: neither amendment changes it, and the archived last consolidated version (flemish-energy-premiums-ministerial-decree-2022-05-20-last-version) keeps 6° e) on verandas.","Historical rule: the decree is repealed by art. 6 of the ministerial decree of 26 June 2025, and art. 7 of that decree keeps it only for premium applications filed before 1 July 2025. Which applications filed before 1 July 2022 it governed, and the underlying premium conditions of the Energiebesluit (amounts, applicants, deadlines), were not established here.","A premium file is the client's application; Flie could help the contractor keep the data its signed attestation must contain (dates, product, quantities, values, photos), but it must not file applications, decide eligibility or claim that a premium will be granted.","The maximum Ug or U values themselves are set in the Energiebesluit, not in this article, and were not verified here.","Split on 15 December 2026 from lk-507778ca-42e4-4900-b1de-a0cce6384acb, which joined the glazing and asbestos-removal rules; this record states art. 2, 6°.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-energy-premiums-ministerial-decree-2022-05-20 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-507778ca-42e4-4900-b1de-a0cce6384acb","evidenceIds":["e3","e7","e15"],"note":"Atomic successor (art. 2, 6°, glazing) of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e17"],"note":"Entry into force of the ministerial decree of 20 May 2022 (art. 5)."},"applicationUntil":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e18","e19","e20"],"note":"Exclusive, for new applications: repeal by art. 6 of the ministerial decree of 26 June 2025, in force on 1 July 2025 (art. 8)."},"repeal":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e18","e20"],"note":"Arts. 6 and 8 of the ministerial decree of 26 June 2025."},"transitional":[{"text":"The 2022 rules stay applicable to premium applications made before 1 July 2025 (art. 7 of the decree of 26 June 2025).","evidenceIds":["e19"]}],"verifiedOn":"2026-12-24"}}
```

## lk-e1ddf324-97b5-4d1e-979d-af8118910ac0

- inputSha256: `5ba01121c12928d4afbe70d473d65272e578cb57a8d7ffb6d21de900307e940c`
- dependencyDigests: `{}`
- passages: fps-economy-index-i-2021-price-revision-guide/p-d42fa10586f34f0b61b87109 (cited), fps-economy-index-i-2021-price-revision-guide/p-2272004967ffcf1b9e63fc34 (cited), fps-economy-index-i-2021-price-revision-guide/p-fe5ea79c419d8fab9a1e7f7f (cited), fps-economy-index-i-2021-price-revision-guide/p-d367d8e04971a812e55c1da3 (context), fps-economy-price-revision-indices-page-2026-12-09/p-a5e4ba83d94506a16ff790c0 (context), fps-economy-price-revision-indices-page-2026-12-09/p-0abdd703eb79db77970373a7 (cited), fps-economy-price-revision-indices-page-2026-12-09/p-616414107ac9777ef1207f4b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e1ddf324-97b5-4d1e-979d-af8118910ac0","kind":"financial","title":"Price revision guidance (FPS Economy note, not law): the old materials index I was published only until December 2022; new contracts may use index I-2021 instead; contracts started before I-2021 and ending after December 2022 must combine both indexes from an agreed switch date; because I-2021 is published in the second month, parties may invoice on the last available index or postpone invoicing; the option to keep index I alone was only for contracts ended before the end of 2022","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"fps-economy-index-i-2021-price-revision-guide","passageId":"p-d42fa10586f34f0b61b87109","quote":"In januari 2021 werd een nieuwe prijsindex voor bouwmaterialen (« index I-2021 ») ingevoerd. De\noude index I wordt nog gepubliceerd tot december 2022."},{"id":"e2","sourceId":"fps-economy-index-i-2021-price-revision-guide","passageId":"p-d42fa10586f34f0b61b87109","quote":"p = P * [ x1 * (s / S) + x2 * ( i / I ) + (1 - x1 – x2) ]"},{"id":"e3","sourceId":"fps-economy-index-i-2021-price-revision-guide","passageId":"p-d42fa10586f34f0b61b87109","quote":"Waarbij X1 en X2 overeenkomen met de wegingscoëfficiënten (x1 voor de lonen en x2 voor\nde materialen) die in het bestek zijn opgenomen."},{"id":"e4","sourceId":"fps-economy-index-i-2021-price-revision-guide","passageId":"p-2272004967ffcf1b9e63fc34","quote":"Voor nieuwe opdrachten kan de index I-2021 de oude index I vervangen in de herzieningsformule."},{"id":"e5","sourceId":"fps-economy-index-i-2021-price-revision-guide","passageId":"p-2272004967ffcf1b9e63fc34","quote":"Belangrijk hierbij is te vermelden dat de index I-2021 gepubliceerd wordt in de eerste dagen van de\ntweede maand onder analyse."},{"id":"e6","sourceId":"fps-economy-index-i-2021-price-revision-guide","passageId":"p-2272004967ffcf1b9e63fc34","quote":"De betrokken partijen kunnen overeenkomen om ofwel te\nfactureren op basis van de laatste index I-2021 die beschikbaar is op het moment van de beëindiging\nvan de werken, ofwel om de facturatie uit te stellen zolang als nodig is om een index te verkrijgen die\nbeter overeenkomt met de datum van de beëindiging van de werken."},{"id":"e7","sourceId":"fps-economy-index-i-2021-price-revision-guide","passageId":"p-2272004967ffcf1b9e63fc34","quote":"Aangezien de oude index I nog gepubliceerd wordt tot december 2022, kan hij nog verder gebruikt\nworden in de herzieningsformule voor opdrachten die beëindigd worden voor eind 2022."},{"id":"e8","sourceId":"fps-economy-index-i-2021-price-revision-guide","passageId":"p-2272004967ffcf1b9e63fc34","quote":"Voor opdrachten die van start gingen voor de invoering van de index I-2021 en die zullen aflopen na\ndecember 2022, zal men de twee indexen moeten combineren in de prijsherzieningsformule. Daartoe\nmoeten de betrokken partijen afspreken op welk moment van de oude index I naar de nieuwe index"},{"id":"e9","sourceId":"fps-economy-index-i-2021-price-revision-guide","passageId":"p-fe5ea79c419d8fab9a1e7f7f","quote":"p = P * [ x1 * (s / S) + x2 * ( i / I )*(i-2021 / I-2021) + (1 - x1 – x2) ]"},{"id":"e10","sourceId":"fps-economy-index-i-2021-price-revision-guide","passageId":"p-fe5ea79c419d8fab9a1e7f7f","quote":"Waarbij « i » de waarde is van de index I op het moment van de overschakeling."},{"id":"e11","sourceId":"fps-economy-index-i-2021-price-revision-guide","passageId":"p-fe5ea79c419d8fab9a1e7f7f","quote":"« I-2021 » de waarde is van de index I-2021 op het moment van de overschakeling."},{"id":"e12","sourceId":"fps-economy-index-i-2021-price-revision-guide","passageId":"p-2272004967ffcf1b9e63fc34","quote":"betrokken partijen kunnen evenwel overeenkomen om over te schakelen naar de index I-2021 (zie"},{"id":"e13","sourceId":"fps-economy-price-revision-indices-page-2026-12-09","passageId":"p-0abdd703eb79db77970373a7","quote":"Mededeling over het einde van de index I (PDF, 106.98 KB)"}],"actor":{"text":"Parties to a works contract whose specifications contain a price revision formula with the materials index I (FPS Economy guidance).","evidenceIds":["e2","e3"]},"action":{"text":"Apply index I-2021 in the revision formula according to when the contract started and ended.","evidenceIds":["e4","e7","e8"]},"conditions":[{"text":"New contracts (start after I-2021 was introduced): I-2021 may replace the old index I.","evidenceIds":["e4"]},{"text":"Past case: contracts started before I-2021 and ended before the end of 2022 could still use the old index I alone; the parties could agree to switch to I-2021.","evidenceIds":["e7","e12"]},{"text":"Contracts started before I-2021 and ending after December 2022: both indexes must be combined; the parties agree when to switch, and the materials term becomes x2 * (i / I) * (i-2021 / I-2021), where i is index I at the switch and I-2021 is the I-2021 value at the switch.","evidenceIds":["e8","e9","e10","e11"]}],"timing":[{"text":"Index I-2021 was introduced in January 2021. The note announced that the old index I would be published until December 2022; the FPS Economy page as on 9 December 2026 lists a notice on the end of index I.","evidenceIds":["e1","e13"]},{"text":"I-2021 is published in the first days of the second month of the period analysed, so parties may invoice on the last available I-2021 at completion of the works or postpone invoicing until an index closer to the completion date is available.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"Standard formula: p = P * [x1 * (s / S) + x2 * (i / I) + (1 - x1 - x2)], with x1 the wage weight and x2 the materials weight set in the specifications.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-b4d7371e47623e992ec535943240ff92.","Source: FPS Economy note on applying index I-2021 in a price revision formula (fps-economy-index-i-2021-price-revision-guide), archived PDF. It is guidance, not law, and names no legal instrument; the legal basis of price revision in public works (royal decree of 14 January 2013, art. 38/7, and the special specifications) and in private contracts was not read for this proposition. The note's date is not stated in the extracted text.","The note's worked example uses fictitious index values and is not copied here.","Whether the parties may freely choose between invoicing on the last available index and postponing invoicing in a public contract depends on the contract documents and public procurement rules, which were not read.","For Flie: a browser-side price revision helper could apply the formula with weights and index values the company enters from its contract and the published indexes, shown as a calculation aid, never as a legal entitlement. Flie holds no index values.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","The FPS Economy notices on the end of index I and on the change of base of February 2024 are not archived; check them before combining index values of different periods."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The note has no date in the archived text. It says only that index I-2021 was introduced in January 2021."},"applicationUntil":{"status":"UNKNOWN","note":"No end date for the note as a whole. The case of contracts ended before the end of 2022, using index I alone, is past; the cases for new contracts and for contracts that combine both indexes have no end date in the text."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-basic-safety-cao-binding-2023-02-17 p-7ef5f5aecb9df77b3b37590c (cited by lk-0b72c0f0-890f-4950-abb2-ea496b4bfc63)

```text
Art. 12. Deze overeenkomst wordt gesloten voor onbepaalde duur met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten. Zij treedt in werking op 1 april 2022.
Ze kan worden opgezegd door één der partijen met inachtneming van een opzeggingstermijn van 6 maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-cafe608f19836975f51d89ce (cited by lk-0b72c0f0-890f-4950-abb2-ea496b4bfc63)

```text
Art. 13. Om alle personen op wie de bepalingen van deze overeenkomst van toepassing zijn de gelegenheid te geven aan deze nieuwe verplichting te voldoen, geldt een overgangsperiode van 6 maanden vanaf de inwerkingtreding van deze overeenkomst.
Indien het om objectieve en/of praktische organisatorische redenen voor de betrokkenen niet mogelijk is uiterlijk binnen de 6 maanden zoals bedoeld in vorig lid aan de overeenkomst te voldoen, kan deze termijn in overleg met de syndicale afvaardiging met maximaal 6 maanden worden verlengd. Voor bedrijven die niet over een syndicale afvaardiging beschikken, kan deze termijn mits melding aan Constructiv met maximaal 6 maanden worden verlengd. Dit uitstel mag in geen geval langer duren dan tot 31 maart 2023.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-9a930fd664fd61a42bcee8e1 (context by lk-0b72c0f0-890f-4950-abb2-ea496b4bfc63)

```text
Art. 14. Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv wordt belast met de evaluatie van de opleidingen die door deze overeenkomst worden georganiseerd.
Gezien om te worden gevoegd bij het koninklijk besluit van17 februari 2023.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-basic-safety-cao-binding-2023-02-17 p-e9ec1e765e8492caca75ca2b (cited by lk-0b72c0f0-890f-4950-abb2-ea496b4bfc63)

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
Numac : 2023200455
Publicatie van 24 april 2023
2023200455
```

### pc124-basic-safety-cao-binding-2023-02-17 p-16f45454e1bbba0147a397d8 (cited by lk-0b72c0f0-890f-4950-abb2-ea496b4bfc63)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
17 FEBRUARI 2023. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de basisveiligheidsopleidingen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-basic-safety-cao-binding-2023-02-17 p-073fd42fb36d3093f47ed18f (context by lk-0b72c0f0-890f-4950-abb2-ea496b4bfc63)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de basisveiligheidsopleidingen.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-a43633d23f1dcaf078e8eba9 (context by lk-0b72c0f0-890f-4950-abb2-ea496b4bfc63)

```text
Art. 11. Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv is gemachtigd alle aanvullende maatregelen te nemen die niet in deze overeenkomst zijn vastgesteld, of deze nader te omschrijven.
In het bijzonder is het aan dit comité om aan te geven hoe de voltooiing van deze basisveiligheidsopleiding zal moeten worden aangetoond.
HOOFDSTUK V. - Overgangs- en slotbepalingen
```

### pc124-basic-safety-cao-binding-2023-02-17 p-08546f96345aea0ace976af8 (context by lk-0b72c0f0-890f-4950-abb2-ea496b4bfc63)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 17 februari 2023.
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
Collectieve arbeidsovereenkomst van 12 mei 2022
Basisveiligheidsopleidingen (Overeenkomst geregistreerd op 18 juli 2022 onder het nummer 174204/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-basic-safety-cao-binding-2023-02-17 p-3e3e7cc14ac054ace4ce94e7 (cited by lk-0b72c0f0-890f-4950-abb2-ea496b4bfc63)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de bouwsector (PC 124).
```

### pc124-basic-safety-cao-binding-2023-02-17 p-3e5edb304551f208e3752f96 (context by lk-0b72c0f0-890f-4950-abb2-ea496b4bfc63)

```text
Art. 2. § 1. Deze overeenkomst heeft tot doel de bijzondere regelgevingsbepalingen vast te stellen betreffende de basisveiligheidsopleidingen voor de arbeiders bedoeld bij artikel 1 van deze overeenkomst.
```

### flemish-energy-decree-2010 p-548792c22869b91fb5037903 (context by lk-29ff227e-c759-4435-8bee-9bc7834be3a9)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-340f1787b5a6bce02506ad24 (cited by lk-29ff227e-c759-4435-8bee-9bc7834be3a9)

```text
§5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§5/1. In afwijking van paragraaf 5 kan de premie vermeld in artikel 6.4.1/1/6 worden aangevraagd op basis van een factuur voor het aangekochte en zelf geplaatste materiaal. Deze factuur vermeldt minstens de volgende gegevens:
1° naam en adres van de investeerder;
2° de soort, het merk en het type van het isolatiemateriaal;
3° de kostprijs van het materiaal;
4° het aantal vierkante meter isolatiemateriaal;
5° de dikte van het isolatiemateriaal;
6° de Rd-waarde van het isolatiemateriaal.
De som van de premie, vermeld in artikel 6.4.1/1/6, tweede lid, en de verhoging, vermeld in artikel 6.4.1/1/6, derde lid, inclusief de premie, vermeld in artikel 6.4.1/1/3, is begrensd tot 100% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premies, vermeld in artikel 6.4.1/1/6, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode 1 juli 2022 tot en met 30 juni 2024. De premie kan worden aangevraagd tot 24 maanden volgende op de factuurdatum.
```

### flemish-energy-decree-2010 p-e750025e269678049f07e8e4 (context by lk-29ff227e-c759-4435-8bee-9bc7834be3a9)

```text
§6. In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-29ff227e-c759-4435-8bee-9bc7834be3a9)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited by lk-29ff227e-c759-4435-8bee-9bc7834be3a9)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context by lk-29ff227e-c759-4435-8bee-9bc7834be3a9)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### flemish-energy-climate-amending-decree-2026-05-29 p-7369de9097f82bead196f68d (context by lk-29ff227e-c759-4435-8bee-9bc7834be3a9)

```text
Art. 17. In artikel 6.4.1/5/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 december 2025 worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt opgeheven;
2° paragraaf 2 wordt opgeheven;
3° paragraaf 4 wordt opgeheven;
4° in paragraaf 5, eerste lid wordt de zin "De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw." opgeheven;
5° in paragraaf 5, eerste lid wordt de zinsnede "2," opgeheven;
6° in paragraaf 5, eerste lid wordt de zinsnede "en 4," opgeheven;
7° in paragraaf 5, worden het tweede lid tot en met het derde lid opgeheven;
8° in paragraaf 6 wordt de zinsnede "1, 2," opgeheven;
9° in paragraaf 6 wordt de zinsnede "en 4" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-cb907779d5159db7e3920032 (cited by lk-29ff227e-c759-4435-8bee-9bc7834be3a9)

```text
Art. 18. In artikel 6.4.1/6, § 5, eerste lid van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt de zinsnede "6.4.1/5/2, § 1," vervangen door de zinsnede "6.4.1/5/1,".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-cefacaada930cd3bad7bd654 (context by lk-29ff227e-c759-4435-8bee-9bc7834be3a9)

```text
Art. 19. In artikel 6.4.1/6/3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 juni 2023 en gewijzigd bij de besluiten van de Vlaamse Regering van 4 maart 2025 en 12 december 2025 worden de volgende wijzigingen aangebracht:
1° het tweede lid wordt vervangen door wat volgt:
"Om in aanmerking te komen voor de tegemoetkomingen, vermeld in artikel 6.4.1/8, bedraagt het inkomen van de afnemer niet meer dan:
1° 29.220 euro voor een alleenstaande;
2° 43.820 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per bijkomende persoon ten laste;
3° 43.820 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste.";
2° het derde lid wordt vervangen door wat volgt:
"De bedragen, vermeld in het tweede lid, worden gekoppeld aan het gezondheidsindexcijfer, vermeld in artikel 5.187, vijfde en zesde lid, van het Besluit Vlaamse Codex Wonen van 2021.";
3° het vierde lid wordt opgeheven.
```

### fps-economy-wage-social-charges-s-values-2026 p-29229dbe72b9dc8d1c35ba33 (cited by lk-3fd59444-cc9b-49f8-ba0c-1f02e4408cb5)

```text
1000 Brussel,
E6
Aannemingen van werken die onder het Paritair Comité voor het
Bouwbedrijf ressorteren.
Herziening van de prijs der aannemingen. Wijziging van de lonen en
sociale lasten van 01/10/2026 tot 31/12/2026.
Waarden S en s.
OMZENDBRIEF nr. 544.901 [samenvatting]
E6/BOCOEA/26/ Aan de Diensthoofden
De omzendbrief nr. 544-901 van heden geeft de nodige aanwijzigingen omtrent de
met ingang van 01/10/2026 voor het bouwbedrijf geldende loonschalen en
percentages van sociale lasten en verzekeringen.
LONEN
De minimumlonen in de bouwnijverheid zijn op 01/10/2026 vastgesteld als volgt :
Kwalificatie Bedrag
Categorie I 18,747
Categorie I A 19,680
Categorie II 19,985
Categorie II A 20,984
Categorie III 21,254
```

### fps-economy-wage-social-charges-s-values-2026 p-8abae3d5cd282ac23651bfa3 (cited by lk-3fd59444-cc9b-49f8-ba0c-1f02e4408cb5)

```text
Categorie IV 22,561
De waarden S en s (voor de werken aanbesteed na 26/04/1964*), berekend op
grond van de nieuwe gegevens vindt U hieronder.
NG II - 2de verdieping
Koning Albert II – laan 16 erkenning.aannemers@economie.fgov.be
1000 BRUSSEL http://economie.fgov.be/bouw
2/5
Waarden kleine "s" op 01/10/2026 voor de offerten neergelegd vanaf
11/06/2007 en grote "S" voor de aanbestedingen vanaf 11/10/2026.
a) voor werkgevers die minder dan 10 werklieden tewerkstellen.
Gemiddeld Sociale lasten Datum Gemiddeld loon vermeerderd met de
loon en sociale lasten en verzekeringen
verzekeringen
%
A B C D
20,53517 A= 91,08% s op 39,239 39,208 38,333 37,826
B= 90,93% 01/10/2026
C= 86,67% S vanaf
D= 84,20% 11/10/2026
b) voor werkgevers die 10 tot 20 werklieden tewerkstellen.
```

### fps-economy-wage-social-charges-s-values-2026 p-c34c10f5e39dce0accfeee77 (cited by lk-3fd59444-cc9b-49f8-ba0c-1f02e4408cb5)

```text
Gemiddeld Sociale lasten Datum Gemiddeld loon vermeerderd met de
loon en sociale lasten en verzekeringen
verzekeringen
%
A B C D
20,53517 A= 96,58% s op 40,368 40,337 39,462 38,955
B= 96,43% 01/10/2026
C= 92,17% S vanaf
D= 89,70% 11/10/2026
c) voor werkgevers die meer dan 20 werklieden tewerkstellen.
Gemiddeld Sociale lasten Datum Gemiddeld loon vermeerderd met de
loon en sociale lasten en verzekeringen
verzekeringen
%
A B C D
20,53517 A= 96,54% s op 40,360 40,329 39,454 38,947
B= 96,39% 01/10/2026
C= 92,13% S vanaf
D= 89,66% 11/10/2026
3/5
```

### fps-economy-wage-social-charges-s-values-2026 p-0e58639d5b96137c90bdb2f4 (cited by lk-3fd59444-cc9b-49f8-ba0c-1f02e4408cb5)

```text
Waarden kleine "s" op 01/10/2026 voor de offerten neergelegd vanaf
11/07/1981 tot 11/06/2007 en grote "S" voor de aanbestedingen vanaf
11/10/2026.
a) voor werkgevers die minder dan 10 werklieden tewerkstellen.
Gemiddeld Sociale lasten Datum Gemiddeld loon vermeerderd met de
loon en sociale lasten en verzekeringen
verzekeringen
%
A B C D
20,63675 A= 91,13% s op 39,443 39,412 38,533 38,023
B= 90,98% 01/10/2026
C= 86,72% S vanaf
D= 84,25% 11/10/2026
b) voor werkgevers die 10 tot 20 werklieden tewerkstellen.
Gemiddeld Sociale lasten Datum Gemiddeld loon vermeerderd met de
loon en sociale lasten en verzekeringen
verzekeringen
%
A B C D
20,63675 A= 96,64% s op 40,580 40,549 39,670 39,160
```

### fps-economy-wage-social-charges-s-values-2026 p-fa4ad767ec4e1d28e43c7b67 (cited by lk-3fd59444-cc9b-49f8-ba0c-1f02e4408cb5)

```text
B= 96,49% 01/10/2026
C= 92,23% S vanaf
D= 89,76% 11/10/2026
c) voor werkgevers die meer dan 20 werklieden tewerkstellen.
Gemiddeld Sociale Datum Gemiddeld loon vermeerderd met de
loon lasten en sociale lasten en verzekeringen
verzekering
en
%
A B C D
20,63675 A= 96,60% s op 40,572 40,541 39,662 39,152
B= 96,45% 01/10/2026
C= 92,19% S vanaf
D= 89,72% 11/10/2026
4/5
Waarden kleine "s" op 01/10/2026 voor de offerten gesloten voor
11/07/1981.
a) voor werkgevers die minder dan 10 werklieden tewerkstellen.
Gemiddeld Sociale Datum Gemiddeld loon vermeerderd met de
loon lasten en sociale lasten en verzekeringen
```

### fps-economy-wage-social-charges-s-values-2026 p-ab7d0e0fb5b36afbe72ee177 (cited by lk-3fd59444-cc9b-49f8-ba0c-1f02e4408cb5)

```text
verzekering
en
%
A B C D
20,63675 A= 92,67% s op 39,761 39,730 38,851 38,341
B= 92,52% 01/10/2026
C= 88,26%
D= 85,79%
b) voor werkgevers die meer dan 10 werklieden tewerkstellen.
Gemiddeld Sociale Datum Gemiddeld loon vermeerderd met de
loon lasten en sociale lasten en verzekeringen
verzekeringe
n
%
A B C D
20,63675 A= 98,15% s op 40,892 40,861 39,982 39,472
B= 98,00% 01/10/2026
C= 93,74%
D= 91,27%
categorie A : Maritieme-en rivierwerken, grondwerken, wegenwerken en
```

### fps-economy-wage-social-charges-s-values-2026 p-8cd45b78874af2c2b06b70f4 (cited by lk-3fd59444-cc9b-49f8-ba0c-1f02e4408cb5)

```text
betonwerken, baggerwerken, asfalterings-en bitumenwerken [RSZ-
kencijfer 24].
categorie B : Dakbedekkingswerken en opvoegen van gevels [RSZ-kencijfer 54].
categorie C : Bevloerings-, plafonnerings-en bepleisteringswerken [RSZ-kencijfer
44].
categorie D : Andere werken [RSZ-kencijfer 26].
5/5
* Voor de aanbestedingen gehouden voor 27/04/1964 , gelieve contact
op te nemen met de Dienst Erkenning van Aannemers in de bouw – e-
mail: erkenning.aannemers@economie.fgov.be - fax. 02/277.54.45.
Opmerking: Wanneer het in de tekst gaat over "contracten gesloten" dient
men onder deze term te verstaan :
contracten gesloten voor de gestelde datum of gesloten op
grond van ingediende vaste of onherroepelijke offerten
neergelegd voor dezelfde datum.
1000 Brussel,
E6
Aannemingen van werken die onder het Paritair Comité voor het
Bouwbedrijf ressorteren.
Herziening van de prijs der aannemingen. Wijziging van de lonen en
```

### fps-economy-wage-social-charges-s-values-2026 p-e55303fa54d43eea150fd575 (context by lk-3fd59444-cc9b-49f8-ba0c-1f02e4408cb5)

```text
sociale lasten van 01/07/2026 tot 30/09/2026.
Waarden S en s.
OMZENDBRIEF nr. 544.899 [samenvatting]
E6/BOCOEA/26/ Aan de Diensthoofden
De omzendbrief nr. 544-899 van heden geeft de nodige aanwijzigingen omtrent de
met ingang van 01/07/2026 voor het bouwbedrijf geldende loonschalen en
percentages van sociale lasten en verzekeringen.
LONEN
De minimumlonen in de bouwnijverheid zijn op 01/07/2026 vastgesteld als volgt :
Kwalificatie Bedrag
Categorie I 18,592
Categorie I A 19,517
Categorie II 19,820
Categorie II A 20,810
Categorie III 21,078
Categorie IV 22,374
De waarden S en s (voor de werken aanbesteed na 26/04/1964*), berekend op
grond van de nieuwe gegevens vindt U hieronder.
NG II - 2de verdieping
Koning Albert II – laan 16 erkenning.aannemers@economie.fgov.be
```

### mvp-contractor-certificate-heat-pump-non-residential p-b092572db96f23784b2c0091 (cited by lk-665d13f9-75c6-4b88-9208-f98b4789adad)

```text
thermisch vermogen , kW
minimale energie-efficiëntie (Ns) , %
lucht-waterwarmtepomp
merk type
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
thermisch vermogen , kW
minimale energie-efficiëntie (Ns) , %
lucht-luchtwarmtepomp
merk type
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
thermisch vermogen , kW
minimale energie-efficiëntie (Ns) , %
hybride lucht-waterwarmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
Europees pakketlabel voor de combinatie van de warmtepomp, %
```

### mvp-contractor-certificate-heat-pump-non-residential p-cfaff2a37f76a6460d4616f1 (cited by lk-665d13f9-75c6-4b88-9208-f98b4789adad)

```text
gascondensatieketel en regeling – minimale energie-efficiëntie
(Ns) minimale energie-efficiëntie volgens Europees
pakketlabel
,
Attest van de aannemer over een warmtepomp in een niet-woongebouw - pagina 2 van 3
Het gebouw is aansluitbaar op het aardgasnet.
Dit hoeft niet ingevuld te worden voor een hybride lucht-waterwarmtepomp.
ja nee
De warmtepomp kan gebruikt worden voor actieve koeling.
De functie van actieve koeling wordt alleen toegestaan als de warmtepomp de enige centrale verwarming is voor het
gehele gebouw.
ja nee
De warmtepomp is de enige centrale verwarming voor het hele gebouw.
Dit is altijd van toepassing bij een lucht-waterwarmtepomp; bij de andere types is dit van toepassing als de
warmtepomp gebruikt wordt voor actieve koeling.
ja nee
RESCERT-certificeringsnummer
De warmtepomp moet geplaatst of gevalideerd worden door een RESCERT-installateur. Vul hieronder uw eigen
RESCERT-certificeringsnummer in of het RESCERT-certificeringsnummer en de naam van de installateur die de controle
heeft uitgevoerd.
```

### mvp-contractor-certificate-heat-pump-non-residential p-0a99b168a2919a52ecd8190b (cited by lk-665d13f9-75c6-4b88-9208-f98b4789adad)

```text
RESCERT- 0
certificeringsnummer
voor- en achternaam
aannemer validatie
(indien van toepassing)
Ondertekening
Ik verklaar dat de geïnstalleerde warmtepomp voldoet aan de normen en eisen die vermeld zijn op
www.vlaanderen.be/mijnverbouwpremie.
Ik verklaar dat de warmtepomp na installatie ter plaatse is gecontroleerd door een gecertificeerde installateur, al
dan niet ikzelf.
Ik verklaar dat ik en niet de eventueel controlerende gecertificeerde installateur de verantwoordelijkheid en de
aansprakelijkheid behoud voor de kwaliteit van de door mij volgens de regels van de kunst uitgevoerde werken.
Ik verklaar dat de warmtepomp alleen gebruikt kan worden voor actieve koeling als de warmtepomp de enige
centrale verwarming is voor het gehele gebouw.
Ik verklaar dat als de warmtepomp niet de enige centrale verwarming is voor het hele gebouw, de warmtepomp
standaard niet actief kan koelen of dat er een optie werd aangekocht en geïnstalleerd waardoor het toestel
permanent niet meer actief kan koelen.
Ik verklaar dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55°C.
Ik verklaar dat de minimale energie-efficiëntie eis van de warmtepomp berekend is als de COP (prestatiecoëfficient)
gedeeld door 2,5 waarbij de COP gemeten wordt bij 6°C natte bol buitentemperatuur en 20°C binnentemperatuur,
```

### mvp-contractor-certificate-heat-pump-non-residential p-4450aeb3965c931ea249e7d5 (cited by lk-665d13f9-75c6-4b88-9208-f98b4789adad)

```text
volgens EN 14511.
Ik verklaar dat de hybride lucht-waterwarmtepomp beschikt over een pakketlabel volgens gedelegeerde verordening
(EU) nr. 811/2013 van de commissie van 18 februari 2013 voor ruimteverwarmingstoestellen met warmtepomp en
combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden
energie-efficiëntie Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van
een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd
voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.
Plaats in het vak hiernaast de stempel van uw onderneming.
datum dag maand jaar
handtekening
Attest van de aannemer over een warmtepomp in een niet-woongebouw - pagina 3 van 3
```

### mvp-contractor-certificate-heat-pump-non-residential p-87a40191172b92bfbd487d15 (context by lk-665d13f9-75c6-4b88-9208-f98b4789adad)

```text
voor- en achternaam
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN-code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum
dag maand jaar
datum eindfactuur
dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
geothermische warmtepomp
merk type
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
```

### mvp-guidance-heat-pump p-1fecca6130abf4b5716ed4c9 (context by lk-665d13f9-75c6-4b88-9208-f98b4789adad)

```text
doe-het-zelf (materialen zonder factuur voor plaatsing)
kosten voor het verwijderen van de bestaande installatie
montage van het afgiftesysteem
afgifte-elementen zoals vloerverwarming, radiatoren,..
```

### mvp-guidance-heat-pump p-c89aff7b2fd61f0b81d33df1 (cited by lk-665d13f9-75c6-4b88-9208-f98b4789adad)

```text
Wie de premie kan krijgen
Elke eigenaar (open definitie) en andere investeerder (open definitie) kan een premie aanvragen voor het plaatsen van een warmtepomp in een bestaande woning (open definitie) .
Bent u eigenaar-bewoner uit inkomenscategorie 1of 2, of bent u een investeerder in de woning? Dan kunt u de premie voor warmtepomp en warmtepompboiler aanvragen tot en met 31 december 2027. Voor de andere doelgroepen is er geen uiterste datum om de premie aan te vragen voorzien.
Bij een gemeenschappelijke warmtepomp die dient voor meerdere appartementen (open definitie) van een appartementsgebouw (open definitie) gaat de premie naar de investeerder voor het volledige appartementsgebouw. Is er een vereniging van mede-eigenaars (VME) opgericht? Dan krijgt die de premie.
Elke eigenaar en investeerder kon voor het plaatsen van een warmtepomp in een bestaand niet-woongebouwen (open definitie) tot en met 28 februari 2026 een premie aanvragen. Sinds 1 maart 2026 is het aanvragen van Mijn VerbouwPremie niet meer mogelijk voor niet-woongebouwen.
```

### mvp-guidance-heat-pump p-a368c615cde2faa6a35632cf (context by lk-665d13f9-75c6-4b88-9208-f98b4789adad)

```text
Gebouwen waarvoor u een premie kunt krijgen
Het gebouw moet aan een van deze voorwaarden voldoen:
Het gebouw was vóór 1 januari 2014 aangesloten op het elektriciteitsdistributienet.
De omgevingsvergunning voor stedenbouwkundige handelingen werd meer dan 5 jaar vóór de datum van de eindfactuur verleend. Het gebouw moet ook voldoen aan de geldende EPB-eisen en de EPB-aangifte moet op tijd zijn ingediend. Is de EPB-aangifte niet tijdig ingediend, dan mag de administratieve geldboete voor het niet naleven van de EPB-eisen niet meer dan 250 euro bedragen. Daarnaast moet:
het gebouw voldoen aan de EPB-eisen die erop van toepassing zijn;
de EPB-aangifte tijdig zijn ingediend. Is dat niet gebeurd, dan moet de administratieve geldboete voor het niet naleven van de EPB-eisen minder dan 250 euro bedragen.
Niet-woongebouwen komen voor aanvragen vanaf 1 maart 2026 niet meer in aanmerking voor Mijn VerbouwPremie.
```

### mvp-guidance-heat-pump p-b03c2375566a5d3c82f5fb81 (context by lk-665d13f9-75c6-4b88-9208-f98b4789adad)

```text
Voorwaarden
Algemene voorwaarden
De werken waarvoor u de premie aanvraagt zijn volledig uitgevoerd en u heeft hiervan een eindfactuur.
U kunt voor dezelfde woning maar één keer om de 10 jaar een premie voor een warmtepomp krijgen. Premies die u eerder van Fluvius kreeg, tellen ook mee.
De termijn van 10 jaar geldt voor dezelfde aanvrager en dezelfde woning. Dat betekent:
Heeft de woning een nieuwe eigenaar of investeerder? Dan kan die een premie aanvragen, ook als de termijn van 10 jaar nog niet voorbij is.
Wilt u als eigenaar of investeerder een warmtepomp plaatsen in een andere woning of een ander gebouw? Dan kunt u daarvoor ook binnen die termijn een premie aanvragen.
De warmtepomp staat in voor ruimteverwarming, eventueel in combinatie met productie van sanitair warm water en zwembadverwarming.
De lucht-waterwarmtepomp is de enige centrale verwarming (open definitie) voor het gebouw (open definitie) .
Een lucht-luchtwarmtepomp die actief kan koelen, komt enkel in aanmerking voor een premie
als die de enige centrale verwarming (open definitie) is voor het woongebouw
en als het woongebouw op de datum van de premieaanvraag volledig fossielvrij (open definitie) is.
Zijn deze voorwaarden niet voldaan? Dan moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn.
U laat de plaatsing uitvoeren door een aannemer. Eventueel kunt u bepaalde werken zelf uitvoeren onder begeleiding van een aannemer die voor de uiteindelijke plaatsing instaat.
De installatie of de validatie van de installatie van de warmtepomp moet gebeuren door een Rescert-installateur (open definitie) die minstens over één van onderstaande certificaten beschikt:
voor de lucht-waterwarmtepomp, de hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp: lijst van gecertificeerde installateurs (RESCert) voor warmtepompen
voor de geothermische warmtepomp: lijst van gecertificeerde installateurs voor ondiepe geothermische systemen of lijst van gecertificeerde installateurs (RESCert) voor warmtepompen.
Voorwaarde energie-efficiëntie
De warmteafgiftetemperatuur van het systeem bedraagt maximaal 55°C.
Voor de energie-efficiëntie bij warmtepompen in woningen en appartementen kijken we naar het productlabel of het pakketlabel.
```

### mvp-guidance-heat-pump p-fcebdeac8779e3b4ee6eb8d4 (cited by lk-665d13f9-75c6-4b88-9208-f98b4789adad)

```text
Een geothermische warmtepomp, lucht-luchtwarmtepomp en lucht-waterwarmtepomp hebben een productlabel. Ze hebben maar 1 opwekker voor warmte, maar kunnen wel 2 verschillende functies hebben (ruimteverwarming en sanitair warm water). Zo’n productlabel bestaat uit een etiket (met kleurenbalkjes en een letter) en een productkaart (met meer detailinfo). Het etiket volstaat hier om de energie-efficiëntie aan te tonen.
een geothermische warmtepomp moet een Europees productlabel (open definitie) A++ of beter hebben voor verwarming
een lucht-luchtwarmtepomp moet een Europees productlabel A+ of beter hebben voor verwarming. Een lucht-luchtwarmtepomp waarvoor geen Europees productlabel voor de combinatie van de binnen- en buitenunit beschikbaar is, moet voldoen aan de minimale energie-efficiëntie eisen voor niet-woongebouwen voor verwarming
een lucht-waterwarmtepomp moet een Europees productlabel A+ of beter hebben voor verwarming
Een hybride lucht-waterwarmtepomp werkt samen met een gascondensatieketel en heeft een pakketlabel. Hier zijn dus twee verschillende opwerkkers voor warmte. Het pakketlabel geldt dus voor de combinatie van de gascondensatieketel en de lucht-waterwarmtepomp. Het pakketlabel bestaat ook uit een etiket (met kleurenbalkjes) en een productkaart met meer informatie. Bij een hybride warmtepomp volstaat het etiket niet, maar is ook de productkaart nodig. Het etiket geeft onvoldoende informatie, omdat dit enkel het label en niet de seizoensgebonden energie-efficiëntie vermeldt. U vindt een voorbeeld van een pakketlabel en productkaart op de pagina ‘Pakketlabel voor verwarmings- en warmwatertoestellen’
een hybride lucht-waterwarmtepomp moet een pakketlabel (open definitie) hebben met een minimale seizoensgebonden energie-efficiëntie ( Ns (open definitie) ) van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem voor sanitair warm water mag niet worden meegerekend. U voegt de productkaart van het pakketlabel van de hybride warmtepomp aan de premieaanvraag toe.
De energie-efficiëntie bij warmtepompen in niet-woongebouwen:
de warmtepomp moet voldoen aan de minimale seizoensgebonden energie-efficiëntie (Ns) zoals hieronder vermeld. De seizoensgebonden energie-efficiëntie wordt berekend als COP (open definitie) /2,5, waarbij COP (open definitie) de prestatiecoëfficiënt is.
Minimum-eis voor verwarming
bij warmtepomp
met vermogen ≤ 12 kW (open definitie) bij warmtepomp
met >12 kW (open definitie) en ≤ 70 kW (open definitie) bij warmtepomp
met > 70 kW (open definitie)
Geothermisch 150% ≤ Ns 150% ≤ Ns 150% ≤ Ns
Lucht-lucht
160% ≤ Ns
137% ≤ Ns
137% ≤ Ns
Lucht-water
123% ≤ Ns 123% ≤ Ns 123% ≤ Ns
```

### mvp-guidance-heat-pump p-aa56dc47560e88587ecd0d80 (context by lk-665d13f9-75c6-4b88-9208-f98b4789adad)

```text
Hybride lucht-water 110% ≤ Ns
- pakketlabel 110% ≤ Ns
- pakketlabel 110% ≤ Ns
- pakketlabel
Energie-efficiëntie van de warmtepomp
De energie-efficiëntie van een warmtepomp wordt bepaald volgens Europese regels.
Voor woningen en appartementen gelden:
Gedelegeerde Verordening (EU) nr. 811/2013 over de energie-etikettering van verwarmingstoestellen;
voor airconditioners: Gedelegeerde Verordening (EU) nr. 626/2011 over de energie-etikettering van airconditioners.
Voor niet-woongebouwen gelden:
Verordening (EU) nr. 813/2013 over de eisen inzake ecologisch ontwerp voor verwarmingstoestellen;
voor lucht-luchtwarmtepompen: Verordening (EU) nr. 206/2012 over de eisen inzake ecologisch ontwerp voor airconditioners.
Extra voorwaarden lucht-luchtwarmtepomp
Heel wat warmtepompen kunnen naast verwarmen de ruimte ook koelen (aircofunctie). Plaatst u een lucht-water-, een hybride lucht-water- of een geothermische warmtepomp? Dan mag die warmtepomp actief koelen, zonder bijkomende voorwaarden.
Maar voor toestellen die enkel of hoofdzakelijk bedoeld zijn als airco is een premie niet mogelijk. Daarom zijn er bijkomende voorwaarden voor een lucht-luchtwarmtepomp.
Ofwel is de actieve koelfunctie van de lucht-luchtwarmtepomp permanent uitgeschakeld.
Heeft de lucht-luchtwarmtepomp nog een koelfunctie (dus koelfunctie is niet permanent uitgeschakeld)? Dan is een premie voor de warmtepomp enkel mogelijk als aan deze twee voorwaarden is voldaan:
De lucht-luchtwarmtepomp is de enige centrale verwarming voor uw woning op de datum van de premie aanvraag. Naast de lucht-luchtwarmtepomp is er geen centrale verwarming.
En uw woning is volledig fossielvrij op de datum van de premieaanvraag. Er is geen enkel systeem voor verwarming, sanitair warm water of koken aanwezig dat werkt op fossiele brandstoffen zoals aardgas, stookolie, propaangas.
Voorbeelden
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-33fd99c215c92a09ee43d368 (cited by lk-665d13f9-75c6-4b88-9208-f98b4789adad, lk-c1f884f1-5e1b-4319-b7e3-1ab50d1cda02)

```text
5) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
6) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-d745bfdae347ea85bedc3c90 (cited by lk-665d13f9-75c6-4b88-9208-f98b4789adad, lk-c1f884f1-5e1b-4319-b7e3-1ab50d1cda02)

```text
Art. 3. De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste lid en artikel 6.4.1/5/1, zesde lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, en in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit van 19 november 2010:
a) de lucht-waterwarmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw of een ander gebouw;
b) de hybride lucht-waterwarmtepomp is de combinatie van een nieuwe elektrische lucht-waterwarmtepomp die minstens gebruikt wordt voor ruimteverwarming, met een nieuwe of bestaande gascondensatieketel, aangesloten op hetzelfde afgiftesysteem, die beiden worden aangestuurd met een gemeenschappelijke regeling die de opwekker of opwekkers met het beste rendement selecteert;
c) de warmtepomp kan niet worden gebruikt voor actieve koeling. Als de warmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn. Dit kan enkel aangetoond worden doordat 'reversibel' een productoptie is die niet voorzien werd in de warmtepomp of de warmtepomp standaard niet reversibel is. Als zijnde onomkeerbaar wordt niet beschouwd een softwarematige of andere tijdelijke manier van begrenzing;
d) in afwijking van 2°, c), en voor investeringen met eindfactuur vanaf 1 juli 2022, mag de warmtepomp gebruikt worden voor actieve koeling als voor het gebouw waar de warmtepomp wordt geplaatst op de datum van de premieaanvraag de nieuw geplaatste warmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming de enige centrale verwarming is voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw of een ander gebouw;
e) als de warmtepomp wordt geplaatst in een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw moet de warmtepomp voldoen aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 1 bij dit besluit;
f) als de warmtepomp wordt geplaatst in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw moet de warmtepomp voldoen aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 2 bij dit besluit;
g) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55° C;
h) de persoon die de kwaliteitsvolle uitvoering van de installatie valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepomp werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepomp;
3) de soort, het merk en het type van de geplaatste warmtepomp;
4) het thermisch vermogen van de geplaatste warmtepomp;
5) in geval van elektrische warmtepompen: het elektrisch compressorvermogen;
6) in geval van gaswarmtepompen: het geïnstalleerd gasvermogen;
7) voor lucht-waterwarmtepompen: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;
8) voor warmtepompen geplaatst in een bestaande premiewoning of nieuwe premiewoning: het Europees productlabel, Europese productfiche of het Europees pakketlabel met de minimale seizoensgebonden energie-efficiëntie, zoals vermeld in bijlage 1 bij dit besluit;
9) voor warmtepompen geplaatst in andere gebouwen dan premiewoningen, woongebouwen, collectieve woongebouwen, nieuwe premiewoningen, nieuwe woongebouwen of nieuwe collectieve woongebouwen: een bewijs van de minimale energie-efficiëntie, vermeld in bijlage 2 bij dit besluit;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-4a8be6dfb13e8b591321e4e4 (cited by lk-665d13f9-75c6-4b88-9208-f98b4789adad)

```text
10) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
11) in voorkomend geval: de technische fiche waarop wordt aangetoond dat hetzij:
(i) de actieve koelfunctie onmogelijk is voor het geplaatste toestel;
(ii) combinatie van het geplaatste toestel met standaard productoptie om de koelfunctie onomkeerbaar uit te schakelen, in het geval het niet de enige centrale verwarming voor het gebouw is;
12) voor warmtepompen waarvan de koelfunctie niet onomkeerbaar is uitgeschakeld: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;
13) een verklaring dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55° C;
14) in voorkomend geval: een verklaring dat de warmtepomp werd geïnstalleerd ter vervanging van de bestaande elektrische weerstandsverwarming in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw die op het elektriciteitsdistributienet is aangesloten met toepassing van het uitsluitend nachttarief;
15) in voorkomend geval en voor een geothermische, lucht-water of lucht-lucht warmtepomp: een verklaring dat de warmtepomp werd geïnstalleerd in een gebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken;
16) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
2° wat betreft de warmtepompboiler, vermeld in artikel 6.4.1/1/1, eerste lid, 5°, en in artikel 6.4.1/5/1, eerste lid, 3°, van het Energiebesluit van 19 november 2010:
a) de warmtepompboiler beschikt over een Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties van A+ of beter;
b) voor een woongebouw, collectief woongebouw of ander gebouw dan een premiewoning of nieuwe premiewoning komt de gelijktijdige installatie van meerdere warmtepompboilers in aanmerking;
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepompboiler werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepompboiler;
3) het merk en het type van de warmtepompboiler;
4) het thermisch vermogen van de warmtepompboiler;
5) het elektrisch compressorvermogen van de warmtepompboiler;
6) het aantal liter van het opslagvat;
7) het Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-ac4ba102efbf7ce21290d173 (context by lk-665d13f9-75c6-4b88-9208-f98b4789adad, lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a, lk-c1f884f1-5e1b-4319-b7e3-1ab50d1cda02, lk-d9540f79-45fd-4e03-afb1-3a9fb7366135)

```text
Minimaal Europees productlabel voor ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp < 12 kW > 12kW & <= 70 kW > 70 kW
1. Geothermisch A++ A++ 150% <= Ns
2. Lucht/water A+ A+ 123% <= Ns
3. Lucht/lucht A+ 137% <= Ns 137% <= Ns
4. Hybride lucht/water 110% <= Ns* 110% <= Ns* 110% <= Ns*
waarin: Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche.
* de hybride warmtepomp beschikt over een Europees pakketlabel voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden energie-efficiëntie voor ruimteverwarming Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.
In afwijking van het minimaal Europees productlabel voor verwarming, vermeld in punt 3 van de tabel, is voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 4°, van het Energiebesluit van 19 november 2010, waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is, de berekeningswijze voor lucht/lucht warmtepompen, vermeld in punt 3 van de tabel uit bijlage 2 bij dit besluit van toepassing.
Gezien om gevoegd te worden bij het ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010.
Brussel, 26 juni 2025.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
Bijlage 2. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit:
o Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
o Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
Tabel
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-057d70cc8161df5b2bdd5efd (cited by lk-665d13f9-75c6-4b88-9208-f98b4789adad)

```text
Type warmtepomp Minimum eis voor verwarming
<= 12 kW > 12kW & <= 70 kW > 70 kW
1. Geothermisch 150% <= Ns * 150% <= Ns * 150% <= Ns *
2. Lucht/water 123% <= Ns * 123% < = Ns * 123% <= Ns *
3. Lucht/lucht 160% <= Ns ** 137% <= Ns *** 137% <= Ns ***
4. Hybride lucht/water 110% <= Ns**** 110% <= Ns**** 110% <= Ns****
waarin:
Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp;
* bepaald wordt volgens Verordening 813/2013 van de Commissie van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
** bepaald wordt volgens Verordening (EU) 206/2012 van de Commissie van 6 maart 2012 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor airconditioners en ventilatoren betreft;
*** als volgt wordt vastgelegd:
Ns = COP/2,5
waarbij COP de prestatiecoëfficiënt is die gemeten wordt bij 6° C natte bol buitentemperatuur en 20° C binnentemperatuur, volgens EN 14511;
**** de hybride warmtepomp beschikt over een Europees pakketlabel voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden energie-efficiëntie voor ruimteverwarming Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.
Gezien om gevoegd te worden bij het ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010.
Brussel, 26 juni 2025.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-209096728ac1d75584593ac1 (context by lk-665d13f9-75c6-4b88-9208-f98b4789adad)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2025/06/26/2025004902/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 30 juni 2025
JUSTEL - Geconsolideerde wetgeving
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-366ffa492b817df8c66ea865 (cited by lk-665d13f9-75c6-4b88-9208-f98b4789adad, lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a, lk-c1f884f1-5e1b-4319-b7e3-1ab50d1cda02, lk-d9540f79-45fd-4e03-afb1-3a9fb7366135)

```text
Art. 7. De bepalingen van het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010, gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-46afd83410b5a3d2fc87313c (cited by lk-665d13f9-75c6-4b88-9208-f98b4789adad, lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a, lk-c1f884f1-5e1b-4319-b7e3-1ab50d1cda02, lk-d9540f79-45fd-4e03-afb1-3a9fb7366135)

```text
Art. 8. Dit besluit treedt in werking op 1 juli 2025.
Brussel, 26 juni 2025.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
Bijlage 1. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Verordening (EU) Nr. 626/2011: de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van airconditioners;
- Het Europees productlabel voor geothermische warmtepompen en lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
o Voor ruimteverwarmingstoestellen: het etiket dat in overeenstemming met punt 1 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk ruimteverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
o Voor combinatieverwarmingstoestellen: het etiket dat in overeenstemming met punt 2 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk combinatieverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming en de energie-efficiëntieklassen voor waterverwarming die in de punten 1 en 2 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
- Het Europees productlabel voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit: het etiket dat in overeenstemming met bijlage III van de Verordening (EU) Nr. 626/2011 verstrekt wordt, overeenkomstig de energie-efficiëntieklassen als beschreven in bijlage II van de Verordening (EU) Nr. 626/2011 en die in bijlage VII van de Verordening (EU) Nr. 626/2011 zijn vastgesteld
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
o Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
o Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket;
- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
- Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.
Tabel
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-7adb0045d6fd0fea99bb4fd1 (context by lk-665d13f9-75c6-4b88-9208-f98b4789adad)

```text
8) een verklaring dat de geïnstalleerde warmtepompboiler of warmtepompboilers beschikken over een regeling om de warm watertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te doen.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-56b1af6a0d609d6b5c4022f2 (cited by lk-665d13f9-75c6-4b88-9208-f98b4789adad, lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a, lk-d9540f79-45fd-4e03-afb1-3a9fb7366135)

```text
Art. 6. Het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010, gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, wordt opgeheven.
```

### mvp-technical-ministerial-decree-2026 p-513ce14a605cc44ec0284e2d (context by lk-665d13f9-75c6-4b88-9208-f98b4789adad, lk-c1f884f1-5e1b-4319-b7e3-1ab50d1cda02)

```text
14) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
15) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
16) in voorkomend geval: het type beglazing dat werd vervangen;
17) een verklaring dat het glas niet werd geplaatst in een veranda;
18) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
19) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
20) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;
7° wat betreft de asbestverwijdering, vermeld in artikel 5.189, §2, 1°, c), en 2°, e), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/6/1, tweede lid van het Energiebesluit van 19 november 2010:
d) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
e) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) Indien op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders een aangifte van de asbestverwijderingswerken vereist is: het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;
2) Indien er geen aangifte van werken op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders vereist is: de datum van melding van de uitvoering van asbestverwijdering bij de FOD werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
3) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
4) de kostprijs van de asbestverwijdering;
5) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;
6) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
7) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### mvp-technical-ministerial-decree-2026 p-5a4c2e1b8e259c7b110d8d88 (cited by lk-665d13f9-75c6-4b88-9208-f98b4789adad, lk-c1f884f1-5e1b-4319-b7e3-1ab50d1cda02)

```text
Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven.
```

### mvp-technical-ministerial-decree-2026 p-785b981678b3fbf508619d1c (cited by lk-665d13f9-75c6-4b88-9208-f98b4789adad, lk-c1f884f1-5e1b-4319-b7e3-1ab50d1cda02)

```text
De bepalingen van het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026.
```

### mvp-technical-ministerial-decree-2026 p-2c44e5eada698716c7a4b1b3 (cited by lk-665d13f9-75c6-4b88-9208-f98b4789adad, lk-c1f884f1-5e1b-4319-b7e3-1ab50d1cda02)

```text
Dit besluit treedt in werking op 1 maart 2026.
```

### flemish-energy-premiums-ministerial-decree-2022-05-20-last-version p-cc2326afa63b911a5eee9200 (context by lk-665d13f9-75c6-4b88-9208-f98b4789adad, lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a)

```text
Art. 3.De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste lid en artikel 6.4.1/5/1, tiende lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft het thermische zonnecollectorsysteem, vermeld in artikel 6.4.1/1/1, eerste lid, 1° en artikel 6.4.1/5/1, eerste lid, 1° van het Energiebesluit van 19 november 2010:
a) de collector heeft een systeemtest (volgens EN12976 of volgens EN/TS 12977) ondergaan of bezit een Solar KeyMark;
b) fabrieksmatig geproduceerde systemen zijn gemarkeerd conform EN 12976-1;
c) de apertuuroppervlakte wordt berekend volgens NEN-EN12975;
d) enkel indien er voor de plaatsing van de thermische zonnecollectoren al een elektrische boiler aanwezig was die instond voor de volledige productie van het sanitair warm water, wordt naverwarming uitsluitend op basis van elektrische weerstandsverwarming aanvaard;
e) de persoon die de kwaliteitsvolle uitvoering van de installatie valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 2° of 3° van het Energiebesluit van 19 november 2010;
f) enkel voor thermische zonnecollectorsystemen geplaatst in een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw moet de inhoud van het boilervat minstens 40 liter per vierkante meter apertuuroppervlakte bedragen ingeval van vlakkeplaat collectoren en minstens 55 liter per vierkante meter apertuuroppervlakte ingeval van buiscollectoren;
g) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop het thermisch zonnecollectorsysteem werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van het thermisch zonnecollectorsysteem;
3) het merk en het type van het thermisch zonnecollectorsysteem;
4) het aantal vierkante meter apertuuroppervlakte van de thermische zonnecollectoren;
5) het aantal liter van het opslagvat;
6) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 2° of 3° van het Energiebesluit van 19 november 2010;
7) een verklaring dat de collector een systeemtest (volgens EN12976 of volgens EN/TS 12977) heeft ondergaan of een Solar KeyMark bezit of dat fabrieksmatig geproduceerde systemen gemarkeerd zijn conform EN 12976-1;
8) een verklaring dat de apertuuroppervlakte werd berekend volgens NEN-EN12975;
9) een verklaring dat de naverwarming niet uitsluitend met elektrische weerstandsverwarming gebeurt, tenzij er voordien al een elektrische boiler aanwezig was die instond voor de volledige productie van het sanitair warm water;
10) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 2° of 3° van het Energiebesluit van 19 november 2010;
11) een gedateerde foto van de geïnstalleerde thermische zonnecollectoren waarbij ook het gebouw waarop de collectoren werden geplaatst duidelijk in beeld wordt gebracht;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20-last-version p-2e5aac4d47f95483a12904da (cited by lk-665d13f9-75c6-4b88-9208-f98b4789adad)

```text
2° [1 wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4° en in artikel 6.4.1/5/1, eerste lid, 2° van het Energiebesluit van 19 november 2010:
a) de lucht-waterwarmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw of een ander gebouw;
b) de hybride lucht-waterwarmtepomp is de combinatie van een nieuwe elektrische lucht-waterwarmtepomp die minstens gebruikt wordt voor ruimteverwarming, met een nieuwe of bestaande gascondensatieketel, aangesloten op hetzelfde afgiftesysteem, die beiden worden aangestuurd met een gemeenschappelijke regeling die de opwekker of opwekkers met het beste rendement selecteert;
c) de warmtepomp kan niet worden gebruikt voor actieve koeling. Als de warmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn. Dit kan enkel aangetoond worden doordat 'reversibel' een productoptie is die niet voorzien werd in de warmtepomp of de warmtepomp standaard niet reversibel is;
d) in afwijking van 2°, c) en voor investeringen met eindfactuur vanaf 1 juli 2022, mag de warmtepomp gebruikt worden voor actieve koeling als voor het gebouw waar de warmtepomp wordt geplaatst op de datum van de premieaanvraag een fotovoltaïsche installatie is aangemeld bij Fluvius en de nieuw geplaatste warmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming de enige centrale verwarming is voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw of een ander gebouw;
e) als de warmtepomp wordt geplaatst in een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw moet de warmtepomp voldoen aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 1 bij dit besluit;
f) als de warmtepomp wordt geplaatst in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw moet de warmtepomp voldoen aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 2 bij dit besluit;
g) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55° C;
h) de persoon die de kwaliteitsvolle uitvoering van de installatie valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7° van het Energiebesluit van 19 november 2010;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepomp werd geplaatst;
2) kostprijs van het materiaal en de plaatsing van de warmtepomp;
3) de soort, het merk en het type van de geplaatste warmtepomp;
4) het thermisch vermogen van de geplaatste warmtepomp;
5) in geval van elektrische warmtepompen: het elektrisch compressorvermogen;
6) in geval van gaswarmtepompen: het geïnstalleerd gasvermogen;
7) voor lucht-waterwarmtepompen: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;
8) voor warmtepompen geplaatst in een bestaande premiewoning of nieuwe premiewoning: het Europees productlabel of het Europees pakketlabel met de minimale seizoensgebonden energie-efficiëntie, zoals vermeld in bijlage 1 bij dit besluit;
9) voor warmtepompen geplaatst in andere gebouwen dan premiewoningen, woongebouwen, collectieve woongebouwen, nieuwe premiewoningen, nieuwe woongebouwen of nieuwe collectieve woongebouwen: een bewijs van de minimale energie-efficiëntie, vermeld in bijlage 2 bij dit besluit;
10) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7° van het Energiebesluit van 19 november 2010;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20-last-version p-cf65bd021c16d4012b3a7d18 (context by lk-665d13f9-75c6-4b88-9208-f98b4789adad)

```text
11) in voorkomend geval: de technische fiche waarop wordt aangetoond dat de actieve koelfunctie onmogelijk is voor het geplaatste toestel of combinatie van het geplaatste toestel met standaard productoptie om de koelfunctie onomkeerbaar uit te schakelen, in het geval het gebouw niet beschikt over een fotovoltaïsche installatie of de warmtepomp niet de enige centrale verwarming voor het gebouw is;
12) voor warmtepompen waarvan de koelfunctie niet onomkeerbaar is uitgeschakeld: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw en dat het gebouw beschikt over een fotovoltaïsche installatie;
13) een verklaring dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55° C;
14) in voorkomend geval: een verklaring dat de warmtepomp werd geïnstalleerd ter vervanging van de bestaande elektrische weerstandsverwarming in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw die op het elektriciteitsdistributienet is aangesloten met toepassing van het uitsluitend nachttarief;
15) in voorkomend geval en voor een geothermische, lucht-water of lucht-lucht warmtepomp: een verklaring dat de warmtepomp werd geïnstalleerd in een gebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken;
16) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7° van het Energiebesluit van 19 november 2010]1;
3° wat betreft de warmtepompboiler, vermeld in artikel 6.4.1/1/1, eerste lid, 5° en in artikel 6.4.1/5/1, eerste lid, 3° van het Energiebesluit van 19 november 2010:
a) de warmtepompboiler beschikt over een Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties van A+ of beter;
b) voor een woongebouw, collectief woongebouw of ander gebouw dan een premiewoning of nieuwe premiewoning komt de gelijktijdige installatie van meerdere warmtepompboilers in aanmerking;
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepompboiler werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepompboiler;
3) het merk en het type van de warmtepompboiler;
4) het thermisch vermogen van de warmtepompboiler;
5) het elektrisch compressorvermogen van de warmtepompboiler;
6) het aantal liter van het opslagvat;
7) het Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties;
8) een verklaring dat de geïnstalleerde warmtepompboiler of warmtepompboilers beschikken over een regeling om de warm watertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te doen.
----------
(1)<MB 2022-06-29/01, art. 3, 002; Inwerkingtreding : 01-07-2022>
```

### fedris-asr-leaves-social-security-portal p-168f3c51c1a9b3bc9859ff6e (context by lk-85f25d0b-5990-4daa-bdca-1ed4cb008e16)

```text
Overslaan en naar de inhoud gaan
NL
FR
DE
EN
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Over Fedris
Thema's
Formulieren
Publicaties
Stats
Nieuws
Jobs
Contact
Open zoeken
Waar kunnen we je mee helpen zoeken?
Sluit zoeken
Home
```

### fedris-asr-leaves-social-security-portal p-b616033f2dc03017867569bd (cited by lk-85f25d0b-5990-4daa-bdca-1ed4cb008e16)

```text
ASR Arbeidsongevallen verdwijnt van het portaal Sociale Zekerheid
Publication date
28/09/2026
Vanaf 1 januari 2027 verdwijnt de toepassing ASR Arbeidsongevallen van het portaal van de Sociale Zekerheid. Werkgevers kunnen vanaf die datum arbeidsongevallen niet langer via deze toepassing aangeven.
Tot en met 31 december 2026 kunnen werkgevers ASR Arbeidsongevallen nog gewoon gebruiken om een arbeidsongeval elektronisch aan te geven via het portaal van de Sociale Zekerheid.
Werkgevers die hun arbeidsongevallen al rechtstreeks bij hun verzekeraar aangeven, hoeven niets te veranderen aan hun werkwijze.
```

### fedris-asr-leaves-social-security-portal p-d0f1d69657ae3aed42e1b51d (cited by lk-85f25d0b-5990-4daa-bdca-1ed4cb008e16)

```text
Hoe geeft een werkgever vanaf 1 januari 2027 een arbeidsongeval aan?
Wanneer een werknemer het slachtoffer wordt van een arbeidsongeval, moet de werkgever dit aangeven bij zijn arbeidsongevallenverzekeraar.
Vanaf 1 januari 2027 gebeurt de aangifte rechtstreeks bij de arbeidsongevallenverzekeraar, op papier of via de elektronische toepassing van de verzekeraar. De aangifte kan ook worden bezorgd via een makelaar, verzekeringsagent of sociaal secretariaat.
Meer informatie over de aangifte van een arbeidsongeval en de stappen die werkgevers moeten volgen, vindt u op onze webpagina Aangifte arbeidsongeval – privésector.
```

### fedris-asr-leaves-social-security-portal p-7e1d632445ab2aa7730b9525 (context by lk-85f25d0b-5990-4daa-bdca-1ed4cb008e16)

```text
Wat met ernstige arbeidsongevallen?
De module waarmee werkgevers kunnen nagaan of een arbeidsongeval als ernstig moet worden beschouwd en aan de arbeidsinspectie moet worden gemeld, blijft ook na 1 januari 2027 beschikbaar via een link op het portaal van de Sociale Zekerheid.
Heeft u vragen over deze wijziging? Neem dan contact op met Fedris via inspect@fedris.be.
Back to news
```

### fedris-accident-declaration-procedure-private-sector p-cea09297cc232dcbe555c8ad (context by lk-85f25d0b-5990-4daa-bdca-1ed4cb008e16)

```text
Hoe doet de werkgever praktisch de aangifte?
Wanneer een aangifte bij de arbeidsongevallenverzekeraar vereist is, beschikt de werkgever over drie mogelijkheden om het arbeidsongeval aan te geven.
```

### fedris-accident-declaration-procedure-private-sector p-7f88fc3e846304d80000368a (cited by lk-85f25d0b-5990-4daa-bdca-1ed4cb008e16)

```text
Via het Portaal van de sociale zekerheid
De werkgever kan gebruikmaken van de onlinedienst van het Portaal van de sociale zekerheid.
Voor deze elektronische aangifte is een specifieke toegang vereist.
Let op: deze mogelijkheid om aangifte te doen via het Portaal van de Sociale Zekerheid verdwijnt vanaf 1 januari 2027. Vanaf die datum moet je arbeidsongevallen rechtstreeks aangeven bij je arbeidsongevallenverzekeraar. Lees meer over deze wijziging.
Na indiening van de aangifte:
ontvangt de werkgever een kopie per e-mail;
krijgt de aangifte een uniek identificatienummer.
In bepaalde gevallen kan een vereenvoudigde aangifte volstaan, bijvoorbeeld wanneer het slachtoffer het werk heeft hervat na een arbeidsongeschiktheid van minder dan vier dagen (te rekenen vanaf de dag na het ongeval).
```

### fedris-accident-declaration-procedure-private-sector p-7e0e48d8dbf6615c63c654f8 (context by lk-85f25d0b-5990-4daa-bdca-1ed4cb008e16)

```text
Via het papieren aangifteformulier
De werkgever kan het papieren aangifteformulier invullen en dit bezorgen aan de arbeidsongevallenverzekeraar.
Bij het formulier is toelichting beschikbaar bij de verschillende rubrieken en codes, zodat de aangifte correct kan worden ingevuld.
```

### pc124-cao-2026-02-05-special-frost-allowance p-9b1428bbf1c69602091b7986 (context by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Artikel 1. Deze collectieve arbeidsovereen- Article 1er• Cette convention collective de
komst is van toepassing op de werkgevers van travail s'applique aux employeurs des
de ondernemingen die onder het Paritair entreprises ressortissant à la Commission
Comité voor het Bouwbedrijf ressorteren en op Paritaire de la Construction et aux ouvriers
de arbeiders die zij tewerkstellen. qu'ils occupent.
ln deze collectieve arbeidsovereenkomst Dans cette convention collective de travail, on
verstaat men onder: entend par:
Arbeiders: de arbeiders en arbeidsters; Ouvriers: les ouvriers et les ouvrières;
Constructiv: het fonds voor Constructiv le fonds de sécurité
bestaanszekerheid opgericht voor de sector d'existence institué pour le secteur de la
van het bouwbedrijf (PC 124). construction (CP 124).
Hoofdstul< 2 - Toel<enningsvoorwaarden Chapitre 2 - Conditions d'octroi
```

### pc124-cao-2026-02-05-special-frost-allowance p-d7e1db03494adaa063b2dca0 (cited by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Artikel 2. Constructiv kent een bijzondere Article 2. Constructiv octroie une indemnité-
aanvullende vorstvergoeding toe aan de gel complémentaire spéciale aux ouvriers,
arbeiders, bedoeld in artikel 1, voor de dagen visés à l'article 1er, pour les jours situés dans la
waarop zij in de periode van 1 oktober 2024 tot période du t " octobre 2024 jusqu'au 30 avril
en met 30 april 2025 en in de periode van 1 2025 inclus et dans la période du t " octobre
oktober 2025 tot en met 30 april 2026 door hun 2025 jusqu'au 30 avril 2026 inclus, pendant
werkgever tijdelijk werkloos werden gesteld lesquels leur employeur les a mis en chômage
wegens weerverlet en waarvoor zij temporaire pour cause d'intempéries et pour
vorstvergoedingen hebben ontvangen. lesquels ils ont bénéficié d'indemnités-gel.
Hoofdstuk 3 - Bedrag van de bijzondere Chapitre 3 - Montant de l'indemnité-gel
aanvullende vorstvergoeding complémentaire
```

### pc124-cao-2026-02-05-special-frost-allowance p-48a02a4815d61f398db12bfe (cited by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Artikel 3. Het forfaitair dagbedrag van de Article 3. Le montant journalier forfaitaire de
bijzondere aanvullende vorstvergoeding is gelijl< l'indemnité-gel complémentaire spéciale est
aan 6,00 euro bruto, in het stelsel van de 6- fixé à 6,00 euros brut, dans le régime de la
dagenweek. semaine de 6 jours.
Bijzondere aanvullende vorstvergoeding - cao - 05/02/2026 - CCT -Indemnité-gel complémentaire spéciale-1
Hootdstuk 4 - Diverse bepalingen Chapitre 4 - Dispositions diverses
Artil<el 4. De bijzondere aanvullende Article 4. L'indemnité-gel complémentaire
vorstvergoeding wordt aan de gerechtigden spéciale est payée aux ayants droit
respectievelijk in de loop van de maanden juni respectivement pendant le mois de juin 2026 et
2026 en juni 2027 uitbetaald door Constructiv, de juin 2027 par Constructiv, sur la base des
op basis van de inlichtingen verstrekt door de bij renseignements fournis par les organismes de
```

### pc124-cao-2026-02-05-special-frost-allowance p-4fa60e8017073ad929b1ace2 (cited by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
artikel 8 van de statuten van Constructiv paiement, visés à l'article 8 des statuts de
beoogde uitbetalingsinstellingen. Constructiv.
De vergoedlng wordt slechts uitbetaald L'indemnité n'est payée que lorsqu'elle s'élève
wanneer ze minimum 15 euro bedraagt, In à minimum 15 euros. Le cas échéant, elle est
voorkomend geval wordt ze samen met de payée ensemble avec l'indemnité pour
vergoeding voor het volgende dienstjaar l'exercice suivant lorsque le montant total des
uitbetaald indien het totaal van de indemnités s'élève à minimum 15 euros.
vergoedingen minimum 15 euro bedraagt.
Artil<el5. De dienst bedoeld bij artikel12 van de Article 5. Le service visé à l'article 12 des
statuten van Constructiv is belast met de statuts de Constructiv est chargé de
administratieve, boekhoudkundige en l'organisation administrative, comptable et
financiële organisatie van de verrichtingen die financière des opérations découlant de
voortvloeien uit de toepassing van deze cao. l'application de cette CCT.
Artil<el 6. De bijzondere gevallen die niet op Article 6. Les cas particuliers qui ne peuvent
grond van deze collectieve arbeidsovereen- être résolus sur la base de cette convention
komst kunnen worden opgelost, worden door collective de travail, sont présentés par la partie
de meest gerede partij voorgelegd aan het la plus diligente au Comité de gestion prévu à
Beheerscomité bedoeld in artikel 21 van de l'article 21 des statuts de Constructiv.
statuten van Constructiv.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 - Durée de validité
```

### pc124-cao-2026-02-05-special-frost-allowance p-ff743263432eb3e2ae791e43 (cited by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Artil<el 7. Deze collectieve arbeidsovereen- Article 7. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1 oktober 2025 en houdt entre en vigueur le 1er octobre 2025 et expire le
op van kracht te zijn op 30 september 2027. 30 septembre 2027.
Deze collectieve arbeidsovereenkomst heft Cette convention collective de travail abroge la
vanaf 1 oktober 2025 de collectieve arbeids- convention collective de travail du 26 juin 2023
overeenkomst van 26 juni 2023 betreffende de relative à l'octroi par Constructiv d'une
toekenning door Constructivvan een bijzondere indemnité-gel complémentaire spéciale
aanvullende vorstvergoeding (registratie- (numéro d'enregistrement 181716/CO/124) à
nummer 181716/ CO/124) op. partir du 1er octobre 2025.
Bijzondere aanvullende vorstvergoeding - cao - 05/02/2026 - CCT -Jndernnfté-get complémentaire spéciale - 2
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-74b2983a37aeb1a97e5d37f9 (context by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
22 OKTOBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-e1b317f43f114b740cfd560b (cited by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding.
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-68463ed5995582570f8cc08d (context by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 22 oktober 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad:
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 5 februari 2026
Toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding (Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199118/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-2b414d13ba3c8d114aa4c723 (cited by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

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
Inhoudstafel van 12 november 2026
Numac : 2026202561
2026202561
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-aec7793199330205ea199cbd (context by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Art. 6. De bijzondere gevallen die niet op grond van deze collectieve arbeidsovereenkomst kunnen worden opgelost, worden door de meest gerede partij voorgelegd aan het beheerscomité bedoeld in artikel 21 van de statuten van Constructiv.
HOOFDSTUK V. - Geldigheidsduur
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-ce04b1587e2c6c7ba1095a3a (cited by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Art. 7. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027.
Deze collectieve arbeidsovereenkomst heft vanaf 1 oktober 2025 de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding (registratienummer 181716/CO/124) op.
Gezien om te worden gevoegd bij het koninklijk besluit van 22 oktober 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-2e23de1f99482586f80ad717 (context by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-11-12&lg_txt=n&numac_search=2026202561 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 12 november 2026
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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (cited by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### collective-agreements-act-1968 p-36a9cc3e736c8903030147ce (context by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Art. 34. De Koning kan het besluit tot algemeen verbindend verklaring geheel of gedeeltelijk opheffen, in de mate waarin de overeenkomst niet meer beantwoordt aan de toestand en de voorwaarden die de algemeen verbindend verklaring hebben verantwoord.
De Minister kan evenwel slechts dan de Koning voorstellen dit besluit op te heffen indien het paritair orgaan, waarin de overeenkomst werd gesloten, met deze opheffing zijn instemming betuigd heeft.
De Koning kan eveneens het besluit tot algemeen verbindend verklaring opheffen wanneer de overeenkomst een bepaling bevat die ingevolge artikel 9 of 10 nietig is. Is de nietigheid ontstaan na de inwerkingtreding van het besluit, dan wordt dit opgeheven met ingang van de datum waarop de nietigheid is ontstaan.
Indien de Minister overweegt aan de Koning voor te stellen het besluit op te heffen in toepassing van het bij het derde lid bepaalde, verwittigt hij vooraf het betrokken paritair orgaan.
HOOFDSTUK III. _ PARITAIRE COMITES.
AFDELING I. _ OPRICHTING EN BEVOEGDHEID.
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-0b9d784ee296c1515f31e12b (context by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
HOOFDSTUK II. - Toekenningsvoorwaarden
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-3ecf8d6fe3b0810663b0d6d6 (cited by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Art. 2. Constructiv kent een bijzondere aanvullende vorstvergoeding toe aan de arbeiders, bedoeld in artikel 1, voor de dagen waarop zij in de periode van 1 oktober 2024 tot en met 30 april 2025 en in de periode van 1 oktober 2025 tot en met 30 april 2026 door hun werkgever tijdelijk werkloos werden gesteld wegens weerverlet en waarvoor zij vorstvergoedingen hebben ontvangen.
HOOFDSTUK III. - Bedrag van de bijzondere aanvullende vorstvergoeding
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-5de6c00f8775f8843002b92e (context by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Art. 3. Het forfaitair dagbedrag van de bijzondere aanvullende vorstvergoeding is gelijk aan 6,00 EUR bruto, in het stelsel van de 6-dagenweek.
HOOFDSTUK IV. - Diverse bepalingen
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-e184a5b1c8e5234db390731e (context by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a, lk-d9540f79-45fd-4e03-afb1-3a9fb7366135)

```text
Artikel 1. In dit ministerieel besluit wordt verstaan onder:
1° beschermd volume: het beschermd volume zoals gedefinieerd in artikel 1.1.3, 14° van het Energiedecreet van 8 mei 2009;
2° direct verwarmde ruimte: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel;
3° indirect verwarmde ruimte: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid. De openingen kunnen zich in horizontale, verticale en schuine scheidingsvlakken bevinden;
4° veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning.
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-7cdb8370cb6fee163447277f (cited by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a, lk-d9540f79-45fd-4e03-afb1-3a9fb7366135)

```text
Art. 2. De nadere regels en technische vereisten, vermeld in artikel 6.4.1/1 tiende lid en artikel 6.4.1/5 achtste lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 6.4.1/1, eerste lid, 1° en in artikel 6.4.1/5, eerste lid, 1° van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;
f) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;
g) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;
h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;
8) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-b05cc8705d70beacb6c51f8f (context by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a, lk-d9540f79-45fd-4e03-afb1-3a9fb7366135)

```text
11) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;
12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;
13) als de dak- of zoldervloerisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
2° wat betreft de nieuw geplaatste spouwmuurisolatie, vermeld in artikel 6.4.1/1, eerste lid, 2° en in artikel 6.4.1/5, eerste lid, 2° van het Energiebesluit van 19 november 2010:
a) de spouw heeft een minimale breedte van 50 millimeter;
b) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;
c) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;
d) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
e) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;
f) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
g) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal opgevulde vierkante meter;
5) de dikte van het gebruikte isolatiemateriaal;
6) de lambdawaarde van het gebruikte isolatiemateriaal;
7) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van NBN B62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-691ce4e670ac16b0c322dd9a (cited by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a, lk-d9540f79-45fd-4e03-afb1-3a9fb7366135)

```text
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
10) als de vloerisolatie op volle grond of de isolatie op het plafond van een kelder werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
6° wat betreft de oppervlakte beglazing, vermeld in artikel 6.4.1/1, eerste lid, 6° en in artikel 6.4.1/5, eerste lid, 6° van het Energiebesluit van 19 november 2010:
a) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;
b) transparante kunststofplaten (polycarbonaat) en lichtkoepels komen eveneens in aanmerking indien voldaan wordt aan de overige eisen, de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel worden bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
c) de premie wordt berekend op basis van de nieuw geplaatste oppervlakte beglazing, waarbij de oppervlakte van de raamprofielen niet in rekening wordt gebracht;
d) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-cd29037bd9872a7456e34f8e (cited by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a, lk-d9540f79-45fd-4e03-afb1-3a9fb7366135)

```text
e) beglazing geplaatst in veranda's komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
5) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
6) in voorkomend geval: het type beglazing dat werd vervangen;
7) een verklaring dat het glas niet werd geplaatst in een veranda;
8) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
10) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht.
7° wat betreft de asbestverwijdering, vermeld in artikel 6.4.1/1, vijfde en zesde lid en in artikel 6.4.1/5, derde en vierde lid van het Energiebesluit van 19 november 2010:
a) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
b) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) voor werken uitgevoerd vanaf 1 oktober 2021: de datum van aangifte gevaarlijke werken 30bis bij de Sociale Zekerheid of de datum van melding van de uitvoering van de asbestverwijdering bij de FOD Werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
2) de asbesthoudende dak-, onderdak- of geveloppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten, gevelleien) dat werd verwijderd;
3) de kostprijs van de asbestverwijdering;
4) een verklaring dat het asbest werd verwijderd van het dak, onderdak dan wel de buitengevel;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-efa8fc3f740963e37855b6c7 (cited by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a, lk-d9540f79-45fd-4e03-afb1-3a9fb7366135)

```text
5) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
6) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers';
7) in geval van het aanbrengen van dak- of zoldervloerisolatie en de gelijktijdige verwijdering van de asbesthoudende dakbedekking of het asbesthoudend onderdak: een bewijs van de reeds aanwezige thermische zonnecollectoren of fotovoltaïsche panelen of een kopie van het rapport aangemaakt via de zonnekaart, ter beschikking gesteld door het Vlaams Energie- en Klimaatagentschap.
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-ddc9049ae83ece9391952850 (context by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a)

```text
Art. 3. De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste lid en artikel 6.4.1/5/1, tiende lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft het thermische zonnecollectorsysteem, vermeld in artikel 6.4.1/1/1, eerste lid, 1° en artikel 6.4.1/5/1, eerste lid, 1° van het Energiebesluit van 19 november 2010:
a) de collector heeft een systeemtest (volgens EN12976 of volgens EN/TS 12977) ondergaan of bezit een Solar KeyMark;
b) fabrieksmatig geproduceerde systemen zijn gemarkeerd conform EN 12976-1;
c) de apertuuroppervlakte wordt berekend volgens NEN-EN12975;
d) enkel indien er voor de plaatsing van de thermische zonnecollectoren al een elektrische boiler aanwezig was die instond voor de volledige productie van het sanitair warm water, wordt naverwarming uitsluitend op basis van elektrische weerstandsverwarming aanvaard;
e) de persoon die de kwaliteitsvolle uitvoering van de installatie valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 2° of 3° van het Energiebesluit van 19 november 2010;
f) enkel voor thermische zonnecollectorsystemen geplaatst in een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw moet de inhoud van het boilervat minstens 40 liter per vierkante meter apertuuroppervlakte bedragen ingeval van vlakkeplaat collectoren en minstens 55 liter per vierkante meter apertuuroppervlakte ingeval van buiscollectoren;
g) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop het thermisch zonnecollectorsysteem werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van het thermisch zonnecollectorsysteem;
3) het merk en het type van het thermisch zonnecollectorsysteem;
4) het aantal vierkante meter apertuuroppervlakte van de thermische zonnecollectoren;
5) het aantal liter van het opslagvat;
6) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 2° of 3° van het Energiebesluit van 19 november 2010;
7) een verklaring dat de collector een systeemtest (volgens EN12976 of volgens EN/TS 12977) heeft ondergaan of een Solar KeyMark bezit of dat fabrieksmatig geproduceerde systemen gemarkeerd zijn conform EN 12976-1;
8) een verklaring dat de apertuuroppervlakte werd berekend volgens NEN-EN12975;
9) een verklaring dat de naverwarming niet uitsluitend met elektrische weerstandsverwarming gebeurt, tenzij er voordien al een elektrische boiler aanwezig was die instond voor de volledige productie van het sanitair warm water;
10) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 2° of 3° van het Energiebesluit van 19 november 2010;
11) een gedateerde foto van de geïnstalleerde thermische zonnecollectoren waarbij ook het gebouw waarop de collectoren werden geplaatst duidelijk in beeld wordt gebracht;
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-08fd67450f3f1e680d66b5f8 (context by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a)

```text
Art. 2. In hetzelfde besluit wordt het opschrift van hoofdstuk 1 vervangen door wat volgt:
"Hoofdstuk 1. Nadere regels en technische vereisten, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/1/4, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2010".
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-1c26dd172318ef4b6f7f4e07 (cited by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a)

```text
Art. 3. In artikel 2 van hetzelfde besluit, wordt punt 7°, c), 7) opgeheven.
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-2682a09e657729e2ea5905df (context by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a)

```text
Art. 4. In artikel 3, 2°, i), 8) van hetzelfde besluit, gewijzigd bij het besluit van 29 juni 2022, worden tussen de woorden "Europees productlabel" en de woorden "of het Europees pakketlabel" de woorden ", Europese productfiche" ingevoegd.
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-68544565f8d8ff6c0aba4f81 (context by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a)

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
Dossiernummer : 2024041504
Naar boven
Naar boven
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-51d83118986700a1b6a16f0d (cited by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a)

```text
Titel
2024003863
15 APRIL 2024. - Ministerieel besluit tot wijziging van het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010
Bron: Vlaamse Overheid
Publicatie: 23 april 2024
Nummer: 2024003863
bladzijde: 45402
Dossiernummer: 2024-04-15/04
Inwerkingtreding :
3 mei 2024
1 januari 2025
Deze tekst wijzigt de volgende tekst:
2022032229
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-70c2c4c59c729a351b60e8e8 (context by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a)

```text
Inhoudstafel
```

### flemish-energy-premiums-ministerial-decree-2022-05-20-last-version p-fba1cfffaee26cc9df3f9a5a (context by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a)

```text
e) beglazing geplaatst in veranda's komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
5) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
6) in voorkomend geval: het type beglazing dat werd vervangen;
7) een verklaring dat het glas niet werd geplaatst in een veranda;
8) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
10) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht.
7° wat betreft de asbestverwijdering, vermeld in artikel 6.4.1/1, vijfde en zesde lid en in artikel 6.4.1/5, derde en vierde lid van het Energiebesluit van 19 november 2010:
a) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
b) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) voor werken uitgevoerd vanaf 1 oktober 2021: de datum van aangifte gevaarlijke werken 30bis bij de Sociale Zekerheid of de datum van melding van de uitvoering van de asbestverwijdering bij de FOD Werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
2) de asbesthoudende dak-, onderdak- of geveloppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten, gevelleien) dat werd verwijderd;
3) de kostprijs van de asbestverwijdering;
4) een verklaring dat het asbest werd verwijderd van het dak, onderdak dan wel de buitengevel;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20-last-version p-216fc9b6b8b337109ab5a7f8 (cited by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a)

```text
5) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
6) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers';
7) [1 ...]1
----------
(1)<MB 2024-04-15/04, art. 3, 003; Inwerkingtreding : 03-05-2024>
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-1b6870d6ae7d8452326ccb70 (context by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a, lk-d9540f79-45fd-4e03-afb1-3a9fb7366135)

```text
Art. 4. Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de invulling van de in dit besluit vervatte technische vereisten waaraan de werkzaamheden, producten en installaties, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2010, of de uitvoerders respectievelijk plaatsers van deze werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premies.
HOOFDSTUK 2. - Slotbepalingen
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-b670569378bf5169617d2c78 (cited by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a, lk-d9540f79-45fd-4e03-afb1-3a9fb7366135)

```text
Art. 5. Dit besluit treedt in werking op 1 juli 2022.
Brussel, 20 mei 2022.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
Bijlage 1. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4° van het Energiebesluit van 19 november 2010
Tabel
Type warmtepomp Minimaal Europees
productlabel voor verwarming
1. Geothermisch A++
2. Lucht/water A+
3. Lucht/lucht A+
waarbij het productlabel is toegekend volgens de Gedelegeerde Verordening (EU) nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft; of de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van de airconditioners.
In afwijking van het minimaal Europees productlabel voor verwarming, vermeld in punt 3 van de tabel, is voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 4° van het Energiebesluit van 19 november 2010, waarvoor geen productlabel voor de combinatie van buiten- en binnenunits beschikbaar is, de berekeningswijze voor lucht/lucht warmtepompen, vermeld in punt 3 van de tabel uit bijlage 2 bij dit besluit van toepassing.
Gezien om gevoegd te worden bij het ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2019.
Brussel, 20 mei 2022.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
Bijlage 2. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2° van het Energiebesluit van 19 november 2010
Tabel
Type warmtepomp Minimum eis voor verwarming
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-e1c7c5b5ac0ea440af1c2759 (context by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a, lk-d9540f79-45fd-4e03-afb1-3a9fb7366135)

```text
<= 12 kW > 12kW & <= 70 kW > 70 kW
1. Geothermisch 150% <= Ns * 150% <= Ns * 150% <= Ns *
2. Lucht/water 123% <= Ns * 123% < = Ns * 123% <= Ns *
3. Lucht/lucht 160% <= Ns ** 137% <= Ns *** 137% <= Ns ***
waarin:
Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp;
* bepaald wordt volgens Verordening 813/2013 van de Commissie van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
** bepaald wordt volgens Verordening (EU) 206/2012 van de Commissie van 6 maart 2012 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor airconditioners en ventilatoren betreft;
*** als volgt wordt vastgelegd:
Ns = COP/2,5
waarbij COP de prestatiecoëfficiënt is die gemeten wordt bij 6° C natte bol buitentemperatuur en 20° C binnentemperatuur, volgens EN 14511.
Gezien om gevoegd te worden bij het ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2019.
Brussel, 20 mei 2022.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-d69db01ba6b96239a6a25c2f (context by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a, lk-d9540f79-45fd-4e03-afb1-3a9fb7366135)

```text
Art. 5. Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de interpretatie van de in dit besluit vervatte technische vereisten waaraan de werkzaamheden, producten en installaties, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/1/4, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2010, of de uitvoerders respectievelijk plaatsers van deze werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premies.
HOOFDSTUK 2. - Slotbepalingen
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-3fcb11d03e76e14679ede163 (context by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a)

```text
Art. 7. In bijlage 1 bij hetzelfde besluit, gewijzigd bij het besluit van 29 juni 2022, worden de volgende wijzigingen aangebracht:
1° de volgende definities worden toegevoegd:
"- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
-Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.";
2° de tabel wordt vervangen door volgende tabel:
"
Minimaal Europees productlabel voor ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp < 12 kW > 12kW & <= 70 kW > 70 kW
1.Geothermisch A++ A++ 150% <= Ns
2. Lucht/water A+ A+ 123% <= Ns
3. Lucht/lucht A+ 137% <= Ns 137% <= Ns
4. Hybride lucht/water 110% <= Ns* 110% <= Ns* 110% <= Ns*
waarin: Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche.
".
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-84b6c25ce6ec732945340123 (cited by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a)

```text
Art. 8. Artikel 1, 2, 5 en 6 treden in werking op 1 januari 2025.
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-2f359b24198a90836dcdd65b (context by lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a)

```text
Handtekening
Brussel, 15 april 2024.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-37878ed823efdd760310a14c (context by lk-c1f884f1-5e1b-4319-b7e3-1ab50d1cda02)

```text
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
10) als de vloerisolatie op volle grond of de isolatie op het plafond van een kelder werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
6° wat betreft de oppervlakte beglazing, vermeld in artikel 6.4.1/1, § 1, eerste lid, 6°, en in artikel 6.4.1/5, eerste lid, 6°, van het Energiebesluit van 19 november 2010:
a) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;
b) transparante kunststofplaten (polycarbonaat) en lichtkoepels komen eveneens in aanmerking indien voldaan wordt aan de overige eisen, de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel worden bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
c) de premie wordt berekend op basis van de nieuw geplaatste oppervlakte beglazing, waarbij de oppervlakte van de raamprofielen niet in rekening wordt gebracht;
d) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-e0cbd2f9ada39bae404b3a39 (cited by lk-c1f884f1-5e1b-4319-b7e3-1ab50d1cda02)

```text
e) beglazing geplaatst in veranda's komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
5) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
6) in voorkomend geval: het type beglazing dat werd vervangen;
7) een verklaring dat het glas niet werd geplaatst in een veranda;
8) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
10) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;
7° wat betreft de asbestverwijdering, vermeld in artikel 6.4.1/1, § 1, vijfde en zesde lid en in artikel 6.4.1/5, derde en vierde lid van het Energiebesluit van 19 november 2010:
a) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
b) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) voor werken uitgevoerd vanaf 1 oktober 2021: de datum van aangifte gevaarlijke werken 30bis bij de Sociale Zekerheid of de datum van melding van de uitvoering van de asbestverwijdering bij de FOD Werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
2) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
3) de kostprijs van de asbestverwijdering;
4) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;
```

### mvp-technical-ministerial-decree-2026 p-ecff76706f78f9991acda914 (context by lk-c1f884f1-5e1b-4319-b7e3-1ab50d1cda02)

```text
Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Verordening (EU) Nr. 626/2011: de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van airconditioners;
- Het Europees productlabel voor geothermische warmtepompen en lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
* Voor ruimteverwarmingstoestellen: het etiket dat in overeenstemming met punt 1 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk ruimteverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
* Voor combinatieverwarmingstoestellen: het etiket dat in overeenstemming met punt 2 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk combinatieverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming en de energie-efficiëntieklassen voor waterverwarming die in de punten 1 en 2 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
- Het Europees productlabel voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit: het etiket dat in overeenstemming met bijlage III van de Verordening (EU) Nr. 626/2011 verstrekt wordt, overeenkomstig de energie-efficiëntieklassen als beschreven in bijlage II van de Verordening (EU) Nr. 626/2011 en die in bijlage VII van de Verordening (EU) Nr. 626/2011 zijn vastgesteld
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
* Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
* Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket;
- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
- Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.
Tabel
Minimaal Europees productlabel voor
ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp <= 12 kW > 12kW & <= 70 kW > 70 kW
1.Geothermisch A++ A++ 150% <= Ns*
```

### flemish-lez-annex-gazette-2017-05-09 p-d77f3669f0778777ef98fc07 (cited by lk-d6bb4248-2bd6-44f1-b0e4-9a0c3e41e452)

```text
Article 1er. Dans le chapitre 1er de l’AR/CIR 92, il est inséré une Artikel 1. In hoofdstuk 1 van het KB/WIB 92 wordt een afde-
section IIbis qui comprend l’article 2bis, rédigée comme suit : ling IIbis ingevoegd dat het artikel 2bis omvat, die luidt als volgt:
″Section IIbis. — Intérêts de nouveaux prêts conclus ″Afdeling IIbis — Interesten van nieuwe buiten
en dehors de l’activité professionnelle du prêteur de beroepswerkzaamheid van de kredietgever afgesloten leningen
(Code des impôts sur les revenus 1992, article 21, alinéa 2) (Wetboek van de inkomstenbelastingen 1992, artikel 21, tweede lid)
```

### flemish-lez-annex-gazette-2017-05-09 p-776e328a9a43ef6b57db370e (cited by lk-d6bb4248-2bd6-44f1-b0e4-9a0c3e41e452)

```text
Art. 2bis. Les entreprises visées à l’article 21, alinéa 1er, 13°, du Code Art. 2bis. De in artikel 21, eerste lid, 13°, van het Wetboek van de
des impôts sur les revenus 1992 doivent annuellement, avant le inkomstenbelastingen 1992 bedoelde ondernemingen moeten, vanaf
31 mars, à partir de l’année qui suit celle au cours de laquelle le prêt het jaar dat volgt op het jaar waarin de beoogde lening werd afgesloten,
visé a été conclu, établir un document qui : jaarlijks vóór 31 maart een document opstellen dat:
a) mentionne le montant des intérêts payés au cours de l’année a) het bedrag vermeldt van de gedurende het vorige jaar betaalde
précédente ; interesten;
b) certifie que l’entreprise a rempli ou non au cours de toute l’année b) bevestigt of de onderneming al dan niet gedurende het volledige
précédente ou, si le prêt a été conclu au cours de l’année précédente, voorafgaande jaar of, indien de lening in de loop van het voorafgaande
pendant toute la partie de cette année à partir de la date à laquelle le jaar werd afgesloten, gedurende het volledige gedeelte van dit jaar
prêt a été conclu, les conditions prévues à l’article 21, alinéa 1er, 13°, du vanaf de datum waarop de lening werd afgesloten, voldeed aan de
même Code. voorwaarden opgenomen in artikel 21, eerste lid, 13°, van hetzelfde
Wetboek.
Le document prévu à l’alinéa 1er doit être remis au prêteur, dans le Het in het eerste lid bedoelde document moet binnen de in het eerste
délai prévu à l’alinéa 1er. lid bedoelde termijn worden overhandigd aan de kredietgever.
Une copie du document prévu à l’alinéa 1er doit être fourni à Een afschrift van het in het eerste lid bedoelde document moet aan de
l’administration dans le délai prévu à l’alinéa 1er. administratie worden bezorgd binnen de in het eerste lid bedoelde
termijn.
Le prêteur doit tenir son exemplaire des documents en question à la De kredietgever moet zijn exemplaar van de bedoelde documenten
disposition de l’administration.″. ter beschikking houden van de administratie.″.
```

### flemish-lez-annex-gazette-2017-05-09 p-9ffeba0919e7d5e24482dc83 (cited by lk-d6bb4248-2bd6-44f1-b0e4-9a0c3e41e452)

```text
Art. 2. Le présent arrêté s’applique à partir de l’exercice d’imposi- Art. 2. Dit besluit is van toepassing vanaf aanslagjaar 2017.
tion 2017.
En ce qui concerne l’exercice d’imposition 2017, la date du 31 mars visée Met betrekking tot het aanslagjaar 2017 wordt de datum van
à l’article 1er, est reportée au 30 juin 2017. 31 maart, vermeld in artikel 1, verschoven naar 30 juni 2017.
```

### flemish-lez-annex-gazette-2017-05-09 p-83029d2410d3934ac8d8a838 (context by lk-d6bb4248-2bd6-44f1-b0e4-9a0c3e41e452)

```text
Vu le Code des impôts sur les revenus 1992, l’article 21, alinéa 2, Gelet op het Wetboek van de inkomstenbelastingen 1992, artikel 21,
inséré par la loi du 18 décembre 2016 ; tweede lid, ingevoegd bij de wet van 18 december 2016;
Vu l’avis de l’Inspecteur des Finances, donné le 13 janvier 2017 ; Gelet op het advies van de Inspecteur van Financiën, gegeven op
13 januari 2017
Vu l’accord du Ministre du Budget, donné le 16 mars 2017 ; Gelet op de akkoordbevinding van de Minister van Begroting, van
16 maart 2017;
Vu l’avis 61.184/3 du Conseil d’État, donné le 20 avril 2017, en Gelet op advies 61.184/3 van de Raad van State, gegeven op
application de l’article 84, § 1er, alinéa 1er, 2°, des lois sur le Conseil 20 april 2017, met toepassing van artikel 84, § 1, eerste lid, 2°, van de
d’État, coordonnées le 12 janvier 1973; wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Sur la proposition du Ministre des Finances, Op de voordracht van de Minister van Financiën,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### flemish-lez-annex-gazette-2017-05-09 p-665de91e7309ff76cafaa9de (context by lk-d6bb4248-2bd6-44f1-b0e4-9a0c3e41e452)

```text
Art. 3. Le ministre qui a les Finances dans ses attributions, est chargé Art. 3. De minister die bevoegd is voor Financiën, is belast met de
de l’exécution du présent arrêté. uitvoering van dit besluit.
Donné à Bruxelles, le 28 avril 2017. Gegeven te Brussel, 28 april 2017.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre des Finances, De Minister van Financiën,
J. VAN OVERTVELDT J. VAN OVERTVELDT
55488 MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD
SERVICE PUBLIC FEDERAL MOBILITE ET TRANSPORTS FEDERALE OVERHEIDSDIENST MOBILITEIT EN VERVOER
Direction générale politique de Mobilité durable et ferroviaire Directoraat-generaal Duurzame Mobiliteit en Spoorbeleid
[C − 2017/11876] [C − 2017/11876]
21 AVRIL 2017. — Arrêté ministériel modifiant l’arrêté ministériel 21 APRIL 2017. — Ministerieel besluit tot wijziging van het
n° A/98006/73 du 26 mars 1998 concernant les dispositifs de sécurité ministerieel besluit nr. A/98006/73 van 26 maart 1998 met betrek-
aux passages à niveau sur la ligne ferroviaire n° 73, tronçon king tot de veiligheidsinrichtingen aan de overwegen op de
Lichtervelde - Dixmude spoorlijn nr. 73, baanvak Lichtervelde - Diksmuide
Le Ministre de la Mobilité, De Minister van Mobiliteit,
Vu la loi du 12 avril 1835 concernant les péages et les règlements de Gelet op de wet van 12 april 1835 betreffende het tolgeld en de
police sur les chemins de fer, l’article 2, interprété par la loi du reglementen van de spoorwegpolitie, artikel 2, geïnterpreteerd bij de
11 mars 1866; wet van 11 maart 1866;
Vu la loi du 23 juillet 1926 relative à la SNCB et au personnel des Gelet op de wet van 23 juli 1926 betreffende de NMBS en het
```

### kb-wib-92-art-2bis-income-2026 p-214f2200e2e73bb90ee6fc4e (cited by lk-d6bb4248-2bd6-44f1-b0e4-9a0c3e41e452)

```text
Art. 2bis, derde lid, is van toepassing vanaf 01.01.2020 (art. 1 en 6, KB 28.06.2019 - B.S. 08.07.2019; Numac: 2019030580)
De in artikel 21, eerste lid, 13°, van het Wetboek van de inkomstenbelastingen 1992 bedoelde ondernemingen moeten, vanaf het jaar dat volgt op het jaar waarin de beoogde lening werd afgesloten, jaarlijks vóór 31 maart een document opstellen dat:
a) het bedrag vermeldt van de gedurende het vorige jaar betaalde interesten;
b) bevestigt of de onderneming al dan niet gedurende het volledige voorafgaande jaar of, indien de lening in de loop van het voorafgaande jaar werd afgesloten, gedurende het volledige gedeelte van dit jaar vanaf de datum waarop de lening werd afgesloten, voldeed aan de voorwaarden opgenomen in artikel 21, eerste lid, 13°, van hetzelfde Wetboek.
Het in het eerste lid bedoelde document moet binnen de in het eerste lid bedoelde termijn worden overhandigd aan de kredietgever.
Een afschrift van het in het eerste lid bedoelde document moet langs elektronische weg aan de administratie worden bezorgd binnen de in het eerste lid bedoelde termijn.
De kredietgever moet zijn exemplaar van de bedoelde documenten ter beschikking houden van de administratie.
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-7b0c95757707b118b55623ef (context by lk-d9540f79-45fd-4e03-afb1-3a9fb7366135)

```text
10) als de buitenmuurisolatie werd aangebracht aan de buitenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 6.4.1/1, eerste lid, 4° en in artikel 6.4.1/5, eerste lid, 4° van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8° van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;
11) als de buitenmuurisolatie werd aangebracht aan de binnenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
5° wat betreft de nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, vermeld in artikel 6.4.1/1, eerste lid, 5° en in artikel 6.4.1/5, eerste lid, 5° van het Energiebesluit van 19 november 2010:
```

### fps-economy-index-i-2021-price-revision-guide p-d42fa10586f34f0b61b87109 (cited by lk-e1ddf324-97b5-4d1e-979d-af8118910ac0)

```text
Hoe de index I-2021 toepassen in een prijsherzieningsformule ?
In januari 2021 werd een nieuwe prijsindex voor bouwmaterialen (« index I-2021 ») ingevoerd. De
oude index I wordt nog gepubliceerd tot december 2022.
In deze nota worden de verschillende gevallen voorgesteld voor de toepassing van deze indexen op
de prijsherzieningsformules: hetzij door de nieuwe index I-2021 te gebruiken, hetzij door verder de
oude index I te gebruiken, hetzij door de twee te combineren in één enkele herzieningsformule.
Herzieningsformule: standaardgeval
Een bijzonder bestek kan in verschillende soorten prijsherzieningsformules voorzien. In deze nota
gaan wij uit van een formule van dit type:
p = P * [ x1 * (s / S) + x2 * ( i / I ) + (1 - x1 – x2) ]
Waarbij X1 en X2 overeenkomen met de wegingscoëfficiënten (x1 voor de lonen en x2 voor
de materialen) die in het bestek zijn opgenomen.
« p » komt overeen met de herziene prijs.
« P » komt overeen met de oorspronkelijke prijs.
« s » komt overeen met de waarde van de index S op het moment van de herziening.
« S » komt overeen met de waarde van de index S op het moment van de ondertekening van
de opdracht.
« i » komt overeen met de waarde van de index I op het moment van de herziening.
« I » komt overeen met de waarde van de index I op het moment van de ondertekening van
de opdracht.
```

### fps-economy-index-i-2021-price-revision-guide p-2272004967ffcf1b9e63fc34 (cited by lk-e1ddf324-97b5-4d1e-979d-af8118910ac0)

```text
Geval 1: begin van de opdracht na de invoering van de index I-2021
Voor nieuwe opdrachten kan de index I-2021 de oude index I vervangen in de herzieningsformule.
Belangrijk hierbij is te vermelden dat de index I-2021 gepubliceerd wordt in de eerste dagen van de
tweede maand onder analyse. Men dient dan ook met dit tijdsverschil rekening te houden bij de
toepassing van de prijsherzieningsformule. De betrokken partijen kunnen overeenkomen om ofwel te
factureren op basis van de laatste index I-2021 die beschikbaar is op het moment van de beëindiging
van de werken, ofwel om de facturatie uit te stellen zolang als nodig is om een index te verkrijgen die
beter overeenkomt met de datum van de beëindiging van de werken.
Geval 2: begin van de opdracht voor de invoering van de index I-2021 en einde van de opdracht voor
eind 2022
Aangezien de oude index I nog gepubliceerd wordt tot december 2022, kan hij nog verder gebruikt
worden in de herzieningsformule voor opdrachten die beëindigd worden voor eind 2022. De
betrokken partijen kunnen evenwel overeenkomen om over te schakelen naar de index I-2021 (zie
geval 3).
Geval 3: begin van de opdracht voor de invoering van de index I-2021 en einde van de opdracht na
eind 2022
1
Voor opdrachten die van start gingen voor de invoering van de index I-2021 en die zullen aflopen na
december 2022, zal men de twee indexen moeten combineren in de prijsherzieningsformule. Daartoe
moeten de betrokken partijen afspreken op welk moment van de oude index I naar de nieuwe index
```

### fps-economy-index-i-2021-price-revision-guide p-fe5ea79c419d8fab9a1e7f7f (cited by lk-e1ddf324-97b5-4d1e-979d-af8118910ac0)

```text
I-2021 overgeschakeld wordt.
De overschakeling van de index I naar de index I-2021 kan in de herzieningsformule als volgt
verwerkt worden:
p = P * [ x1 * (s / S) + x2 * ( i / I )*(i-2021 / I-2021) + (1 - x1 – x2) ]
Waarbij « i » de waarde is van de index I op het moment van de overschakeling.
« I » de waarde is van de index I op het moment van de ondertekening van de opdracht.
« i-2021 » de waarde is van de index I-2021 op het moment van de herziening.
« I-2021 » de waarde is van de index I-2021 op het moment van de overschakeling.
Gezien het tijdsverschil in de publicatie van de index I-2021 kunnen de betrokken partijen
overeenkomen om ofwel te factureren op basis van de laatste index I-2021 die beschikbaar is bij
beëindiging van de werken ofwel de facturatie uit te stellen zolang als nodig is om een index te
verkrijgen die beter overeenstemt met de datum van beëindiging van de werken.
Toepassingsvoorbeeld
Een opdracht die op 15 december 2019 gestart werd, wordt beëindigd op 15 mei 2023. De
betrokken partijen komen overeen om over te schakelen van de index I naar de index I-2021 op basis
van de waarden van januari 2021.
De aanvankelijk in het bijzonder bestek vermelde formule ziet er als volgt uit:
p = P * [ 0,4 * (s / S) + 0,4 * ( i / I ) + 0,2 ]
Bij wijze van illustratie geven we hier een cijfervoorbeeld op basis van fictieve waarden:
S I I-2021
```

### fps-economy-index-i-2021-price-revision-guide p-d367d8e04971a812e55c1da3 (context by lk-e1ddf324-97b5-4d1e-979d-af8118910ac0)

```text
Begin van de opdracht 15 dec. 2019 DEC-19 31,00 NOV-19 7000
Overschakeling van I naar I-2021 JAN-21 7200 JAN-21 103
MAART- 110
Facturatiedatum 15 mei 2023 MEI-23 33,00 23
Opmerking: de waarden van de indexen zijn volledig fictief en worden uitsluitend ter illustratie gegeven.
De aangepaste formule wordt dan:
p = P * [ 0,4 * (s / S) + 0,4 * ( i / I )*(i-2021 / I-2021) + 0,2 ]
Hetzij:
p = P * [ 0,4 * (33 / 31) + 0,4 * ( 7200 / 7000 )*(110 / 103) + 0,2 ]
p = P * 1,065
2
```

### fps-economy-price-revision-indices-page-2026-12-09 p-a5e4ba83d94506a16ff790c0 (context by lk-e1ddf324-97b5-4d1e-979d-af8118910ac0)

```text
Aandachtspunten
Meer info over de index I-2021
```

### fps-economy-price-revision-indices-page-2026-12-09 p-0abdd703eb79db77970373a7 (cited by lk-e1ddf324-97b5-4d1e-979d-af8118910ac0)

```text
Methodologische aanpassing
Mededeling over de wijzging van de basis (februari 2024)* (PDF, 767.11 KB)
Mededeling over het einde van de index I (PDF, 106.98 KB)
Materialen (Mercuriale)
Laatste bijwerking Historiek
Indexen I-2021 en I+
Index I-2021 en I+
Laatste bijwerking: 30 november 2026
Volgende bijwerking: 23 december 2026
Historiek 2001-2022 (PDF, 12.07 MB)
Indexen K1 et K2
Indexen K1, K2 2018-20xx (XLSX, 17.24 KB)
Laatste bijwerking: 17 november 2026
Historiek 2001-2022
Indexen O.W.
Indexen O.W. 2018-20xx (basis december 2023 =100) (XLSX, 176.16 KB)
Laatste bijwerking: 17 november 2026
Historiek waarden O.W. 2018-2023 (XLSX, 103.31 KB)
Historiek 2001-2022
Contact :
```

### fps-economy-price-revision-indices-page-2026-12-09 p-616414107ac9777ef1207f4b (context by lk-e1ddf324-97b5-4d1e-979d-af8118910ac0)

```text
mercuriale@economie.fgov.be
```

