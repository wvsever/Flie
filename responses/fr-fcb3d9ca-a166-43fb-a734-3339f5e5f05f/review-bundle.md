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
  "seconds": 10.1,
  "detail": "run by the remote factory executor at dbdafb79fd78d5c5ed55b97a1ac1f193f13b04f6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.5,
  "detail": "run by the remote factory executor at dbdafb79fd78d5c5ed55b97a1ac1f193f13b04f6"
 }
]
```

## lk-0142914c-7d30-4e41-bdcb-b37e22ef2f6d

- inputSha256: `621103f3d36ab4225005e459adfc9346028e7cef275c6d43e02f14ff0652d501`
- dependencyDigests: `{}`
- passages: eidas-regulation-910-2014/p-c9ce22de2f0ed470da00e520 (context), eidas-regulation-910-2014/p-9b203b33a1e619f0b63e7cc2 (cited), eidas-regulation-910-2014/p-ff0114a4c31de5a0e47075c4 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-43034cccaf205fe78d0cf4a8 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-7b8dea2ed5d5c928210effe4 (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-e6b0a724d4c51c400eb15907 (context), eidas-regulation-910-2014/p-c7678a267165bbf31055485c (context), eidas-regulation-910-2014/p-9c780a2a76fcf35abbcd5193 (cited), eidas-regulation-910-2014/p-c593901c6c1263b5da8d0bdc (context), eidas-regulation-910-2014/p-25e3e334d7cb05121b8b3643 (context), eidas-regulation-910-2014/p-8353de584807cecbcddc9e77 (cited), eidas-regulation-910-2014/p-1cdf9548376012c1bcd6c415 (context), economic-law-code-2013/p-32a9b4fde55e8fc439d0ceef (context), economic-law-code-2013/p-a6bb4307c7c4ecf0a7782f2d (cited), economic-law-code-2013/p-b49010060ccb2e281a2222a5 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-6669363459f4dba858ecf99e (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-ee85d8ef94877a53fe881aef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0142914c-7d30-4e41-bdcb-b37e22ef2f6d","kind":"deadline","title":"A qualified trust service provider issuing qualified certificates that decides to revoke a certificate must register the revocation in its certificate database and publish the revoked status in a timely manner and at the latest within 24 hours of receiving the request, and must give every relying party validity or revocation status information per certificate at any time, also after the certificate's validity period (Regulation (EU) No 910/2014 art. 24(3)-(4))","jurisdiction":"EU","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"eidas-regulation-910-2014","passageId":"p-9b203b33a1e619f0b63e7cc2","quote":"dan registreert hij deze intrekking in zijn certificatendatabank en maakt hij de ingetrokken status van het certificaat tijdig, en in elk geval binnen 24 uur na ontvangst van het verzoek, bekend. De intrekking wordt onmiddellijk na de bekendmaking ervan van kracht."},{"id":"e2","sourceId":"eidas-regulation-910-2014","passageId":"p-9b203b33a1e619f0b63e7cc2","quote":"Deze informatie is op elk moment, en ook na de geldigheidsduur van het certificaat, in ieder geval per certificaat beschikbaar in een geautomatiseerde vorm die betrouwbaar, kosteloos en efficiënt is."},{"id":"e3","sourceId":"eidas-regulation-910-2014","passageId":"p-9b203b33a1e619f0b63e7cc2","quote":"verstrekken gekwalificeerde verleners van vertrouwensdiensten die gekwalificeerde certificaten afgeven, aan elke vertrouwende partij informatie over de geldigheid of ingetrokken status van door hen afgegeven gekwalificeerde certificaten."},{"id":"e4","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-7b8dea2ed5d5c928210effe4","quote":"dan registreert hij deze intrekking in zijn certificatendatabank en maakt hij de ingetrokken status van het certificaat tijdig, en in elk geval binnen 24 uur na ontvangst van het verzoek, bekend. De intrekking wordt onmiddellijk na de bekendmaking ervan van kracht."},{"id":"e5","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-7b8dea2ed5d5c928210effe4","quote":"Deze informatie is op elk moment, en ook na de geldigheidsduur van het certificaat, in ieder geval per certificaat beschikbaar in een geautomatiseerde vorm die betrouwbaar, kosteloos en efficiënt is."},{"id":"e6","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-7b8dea2ed5d5c928210effe4","quote":"De leden 3 en 4 zijn van overeenkomstige toepassing op de intrekking van gekwalificeerde elektronische attesteringen van attributen."},{"id":"e7","sourceId":"eidas-regulation-910-2014","passageId":"p-9c780a2a76fcf35abbcd5193","quote":"Deze verordening is van toepassing op stelsels voor elektronische identificatie die zijn aangemeld door een lidstaat en op verleners van vertrouwensdiensten die in de Unie zijn gevestigd."},{"id":"e8","sourceId":"eidas-regulation-910-2014","passageId":"p-9c780a2a76fcf35abbcd5193","quote":"Deze verordening is niet van toepassing op de verlening van vertrouwensdiensten die uitsluitend in systemen die gesloten zijn als gevolg van nationaal recht of overeenkomsten tussen een welbepaalde groep deelnemers."},{"id":"e9","sourceId":"eidas-regulation-910-2014","passageId":"p-8353de584807cecbcddc9e77","quote":"Deze verordening is van toepassing vanaf 1 juli 2016, met uitzondering van onderstaande:"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"Bij toepassing van artikel 2, paragraaf 2, van verordening 910/2014 worden alle componenten die gebruikt worden voor elektronische handtekeningen, elektronische aangetekende zendingen, elektronische tijdstempel en elektronische archivering, die gratis of tegen betaling worden geleverd door een administratieve overheid in de zin van artikel 14 van de wetten op de Raad van State"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"in uitvoering van de opdrachten die hen zijn toevertrouwd door of krachtens een wet, uitgesloten van het toepassingsgebied van verordening 910/2014, van deze titel en van zijn bijlagen."},{"id":"e12","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-6669363459f4dba858ecf99e","quote":"02014R0910 — NL — 20.05.2024 — 001.001"},{"id":"e13","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-6669363459f4dba858ecf99e","quote":"VERORDENING (EU) 2024/1183 VAN HET EUROPEES PARLEMENT EN DE RAAD van 11 april 2024"}],"actor":{"text":"Qualified trust service provider issuing qualified certificates; relevant to any party that later validates a qualified signature or seal.","evidenceIds":["e1","e3"]},"action":{"text":"Registers a revocation it has decided in its certificate database and publishes the revoked status in a timely manner and at the latest within 24 hours of receiving the request; the revocation takes effect immediately upon publication. Provides every relying party with information on the validity or revoked status of the qualified certificates it issued, available at any time, also after the certificate's validity period, at least per certificate, in an automated manner that is reliable, free of charge and efficient.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Scope article: the regulation applies to trust service providers established in the Union (art. 2(1)) and not to trust services provided exclusively within closed systems resulting from national law or agreements between a defined group of participants (art. 2(2)).","evidenceIds":["e7","e8"]},{"text":"Consolidated text of 20 May 2024: art. 24(3)-(4) are unchanged, and new art. 24(4 bis) applies them by analogy to the revocation of qualified electronic attestations of attributes.","evidenceIds":["e4","e5","e6"]}],"exceptions":[{"text":"Linked Belgian exception: applying art. 2(2) of the regulation, Code of Economic Law art. XII.24 § 3 excludes from the regulation, from Book XII Title 2 and its annexes all components for electronic signatures, registered delivery, timestamps and archiving that an administrative authority (art. 14 of the coordinated laws on the Council of State) supplies, free or for payment, in performing tasks entrusted to it by or under a law. Certificates that are such components fall outside the regulation; which certificates qualify was not assessed.","evidenceIds":["e10","e11"]}],"timing":[{"text":"Publication of the revoked status at the latest 24 hours after receipt of the request; revocation takes effect on publication. The regulation applies from 1 July 2016, with exceptions in art. 52(2) that do not concern art. 24(3)-(4); the date from which art. 24(4 bis) applies is not archived and stays unknown.","evidenceIds":["e1","e4","e9"]}],"quantities":[{"text":"24 hours.","evidenceIds":["e1"]}],"limitations":["Split in LR5 from lk-3200ab20-ff9a-482a-a69e-9f01b34aa85b; passages: p-9b203b33a1e619f0b63e7cc2, p-7b8dea2ed5d5c928210effe4, p-9c780a2a76fcf35abbcd5193, p-8353de584807cecbcddc9e77, p-a6bb4307c7c4ecf0a7782f2d.","Sources: Regulation (EU) No 910/2014 (eidas-regulation-910-2014), Dutch text as published in 2014, and the EUR-Lex consolidated Dutch text of 20 May 2024 including Regulation (EU) 2024/1183 (eidas-regulation-910-2014-consolidated-2024-05-20). The consolidation is not authentic; Regulation (EU) 2024/1183 as published in the Official Journal, its entry-into-force and application dates, later amendments and implementing acts are not archived and stay unknown. The passages have no version ID and the registry records no effective dates.","Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived (amendments up to at least the law of 20 July 2026). The extraction replaces accented letters and the section sign with U+FFFD, so quotes stop before those characters, some mid-word; force on the research date and later amendments were not verified against the Belgian Official Gazette.","The exceptions listed in art. 52(2) of the 2014 text (point a, passage p-1cdf9548376012c1bcd6c415: provisions applying from 17 September 2014; point b, passage p-64495f427df89b89be42ec30: arts. 7, 8(1)-(2), 9-11 and 12(1); point c: art. 6) do not name the paragraphs stated here.","Linked Belgian rule, not part of this record: Code of Economic Law art. XII.31 (passage p-b78ae914b8d67091129603ce) lists, without prejudice to arts. 24(3)-(4), 28(4) and 38(4), when a qualified provider within Book XII Title 2 must revoke a qualified certificate and when it must inform the holder with reasons; no proposition for it exists yet.","The legal status of a revoked or suspended qualified signature or seal certificate is in successors lk-5de542cc-1ea7-4dfc-8964-06f0112365eb and lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb. The provider's other art. 24(2) duties (passage p-c9ce22de2f0ed470da00e520) are not part of this record.","Relevance for Flie: if a company accepts qualified signatures, a signature should be validated against the certificate status at signing time and that validation evidence kept, because status can change later. This is an interpretation.","LR5 improvement 2026-12-16: split from the compound record lk-3200ab20-ff9a-482a-a69e-9f01b34aa85b, which two blind Opus initial reviews (run-lr5-opus-w7-0279-a and -b, package lp-0279a1ecb8d8b6cfd8d0f320) found joined the provider's 24-hour revocation duty with the separate legal status of revoked and suspended qualified certificates; quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3200ab20-ff9a-482a-a69e-9f01b34aa85b","evidenceIds":["e1"],"note":"Atomic successor: the qualified provider's revocation registration and 24-hour publication duty and status information, art. 24(3)-(4)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-05-20","evidenceIds":["e9","e12","e13"],"note":"Start of the wording that includes art. 24(4bis) of Regulation (EU) No 910/2014 on electronic attestations of attributes, inserted by Regulation (EU) 2024/1183. The date is that of the consolidated text; the commencement article of Regulation (EU) 2024/1183 itself is not archived. The main revocation rule applies since 1 July 2016 and the Belgian exception for closed systems since 28 September 2016."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-06fbea06-e6de-4830-a49d-6fa645542488

- inputSha256: `94e2f7af5bf7153e2d0f158ce9408f1e109b6aef91950d35ecc1cd4ac958ce03`
- dependencyDigests: `{}`
- passages: eidas-regulation-910-2014/p-9b203b33a1e619f0b63e7cc2 (context), eidas-regulation-910-2014/p-ff0114a4c31de5a0e47075c4 (cited), eidas-regulation-910-2014/p-d07495a11a7f74cc67658144 (cited), eidas-regulation-910-2014/p-9c780a2a76fcf35abbcd5193 (cited), eidas-regulation-910-2014/p-c593901c6c1263b5da8d0bdc (cited), eidas-regulation-910-2014/p-db5e991f4f8c725d9ef78c0b (context), eidas-regulation-910-2014/p-720d2bb18bd6e01bfcf6d559 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-f73bc961f64324137555f06d (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-3318ae33ffca77bf31a5a82c (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-31287c6048bc3d563ae7b3bd (cited), eidas-regulation-910-2014/p-25e3e334d7cb05121b8b3643 (context), eidas-regulation-910-2014/p-8353de584807cecbcddc9e77 (cited), eidas-regulation-910-2014/p-1cdf9548376012c1bcd6c415 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-161dd191316140187eb30e2e (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-78fab9a7c0806617578c78c7 (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-a1ade3c3f134a14dc089273c (context), eidas-regulation-910-2014/p-c7678a267165bbf31055485c (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-6669363459f4dba858ecf99e (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-ee85d8ef94877a53fe881aef (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-78c3b44df7da5ddc0de2e9da (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-6c6143bb73c1ee9d95953493 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-a269a5cb43af42cae11c389f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-06fbea06-e6de-4830-a49d-6fa645542488","kind":"prohibition","title":"An electronic signature may not be denied legal effect or admissibility as evidence solely because it is electronic or not qualified; a qualified electronic signature has the effect of a handwritten signature; an advanced signature must be uniquely linked to and identify the signatory, be made with data under the signatory's sole control and reveal later changes (Regulation (EU) No 910/2014 arts. 3, 25 and 26)","jurisdiction":"EU","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"eidas-regulation-910-2014","passageId":"p-ff0114a4c31de5a0e47075c4","quote":"Het rechtsgevolg van een elektronische handtekening en de toelaatbaarheid ervan als bewijsmiddel in gerechtelijke procedures mogen niet worden ontkend louter op grond van het feit dat de handtekening elektronisch is of niet aan de eisen voor gekwalificeerde elektronische handtekeningen voldoet."},{"id":"e2","sourceId":"eidas-regulation-910-2014","passageId":"p-ff0114a4c31de5a0e47075c4","quote":"Een gekwalificeerde elektronische handtekening heeft hetzelfde rechtsgevolg als een handgeschreven handtekening."},{"id":"e3","sourceId":"eidas-regulation-910-2014","passageId":"p-ff0114a4c31de5a0e47075c4","quote":"wordt in alle andere lidstaten als een gekwalificeerde elektronische handtekening erkend."},{"id":"e4","sourceId":"eidas-regulation-910-2014","passageId":"p-c593901c6c1263b5da8d0bdc","quote":"gegevens in elektronische vorm die gehecht zijn aan of logisch verbonden zijn met andere gegevens in elektronische vorm en die door de ondertekenaar worden gebruikt om te ondertekenen;"},{"id":"e5","sourceId":"eidas-regulation-910-2014","passageId":"p-c593901c6c1263b5da8d0bdc","quote":"een geavanceerde elektronische handtekening die is aangemaakt met een gekwalificeerd middel voor het aanmaken van elektronische handtekeningen en die gebaseerd is op een gekwalificeerd certificaat voor elektronische handtekeningen;"},{"id":"e6","sourceId":"eidas-regulation-910-2014","passageId":"p-d07495a11a7f74cc67658144","quote":"zij is op unieke wijze aan de ondertekenaar verbonden;"},{"id":"e7","sourceId":"eidas-regulation-910-2014","passageId":"p-d07495a11a7f74cc67658144","quote":"zij maakt het mogelijk de ondertekenaar te identificeren;"},{"id":"e8","sourceId":"eidas-regulation-910-2014","passageId":"p-d07495a11a7f74cc67658144","quote":"zij komt tot stand met gegevens voor het aanmaken van elektronische handtekeningen die de ondertekenaar, met een hoog vertrouwensniveau, onder zijn uitsluitende controle kan gebruiken, en"},{"id":"e9","sourceId":"eidas-regulation-910-2014","passageId":"p-d07495a11a7f74cc67658144","quote":"zij is op zodanige wijze aan de daarmee ondertekende gegevens verbonden, dat elke wijziging achteraf van de gegevens kan worden opgespoord."},{"id":"e10","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-3318ae33ffca77bf31a5a82c","quote":"Een gekwalificeerde elektronische handtekening heeft hetzelfde rechtsgevolg als een handgeschreven handtekening.\n▼M1 —————"},{"id":"e11","sourceId":"eidas-regulation-910-2014","passageId":"p-8353de584807cecbcddc9e77","quote":"Deze verordening is van toepassing vanaf 1 juli 2016, met uitzondering van onderstaande:"},{"id":"e12","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-78fab9a7c0806617578c78c7","quote":"Deze verordening doet geen afbreuk aan Unie- of nationaal recht dat betrekking heeft op de totstandkoming en geldigheid van contracten, andere wettelijke of procedurele vormverplichtingen dan wel sectorspecifieke vormvereisten."},{"id":"e13","sourceId":"eidas-regulation-910-2014","passageId":"p-9c780a2a76fcf35abbcd5193","quote":"Deze verordening doet geen afbreuk aan nationaal of Unierecht dat betrekking heeft op de totstandkoming en geldigheid van contracten of andere wettelijke of procedurele verplichtingen inzake vormvereisten."},{"id":"e14","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-6669363459f4dba858ecf99e","quote":"02014R0910 — NL — 20.05.2024 — 001.001"},{"id":"e15","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-6669363459f4dba858ecf99e","quote":"VERORDENING (EU) 2024/1183 VAN HET EUROPEES PARLEMENT EN DE RAAD van 11 april 2024"},{"id":"e16","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-3318ae33ffca77bf31a5a82c","quote":"Het rechtsgevolg van een elektronische handtekening en de toelaatbaarheid ervan als bewijsmiddel in gerechtelijke procedures mogen niet worden ontkend louter op grond van het feit dat de handtekening elektronisch is of niet aan de eisen voor gekwalificeerde elektronische handtekeningen voldoet."},{"id":"e17","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-78c3b44df7da5ddc0de2e9da","quote":"gegevens in elektronische vorm die gehecht zijn aan of logisch verbonden zijn met andere gegevens in elektronische vorm en die door de ondertekenaar worden gebruikt om te ondertekenen;"},{"id":"e18","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-78c3b44df7da5ddc0de2e9da","quote":"een elektronische handtekening die voldoet aan de eisen in artikel 26;"},{"id":"e19","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-78c3b44df7da5ddc0de2e9da","quote":"een geavanceerde elektronische handtekening die is aangemaakt met een gekwalificeerd middel voor het aanmaken van elektronische handtekeningen en die gebaseerd is op een gekwalificeerd certificaat voor elektronische handtekeningen;"},{"id":"e20","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-31287c6048bc3d563ae7b3bd","quote":"zij is op unieke wijze aan de ondertekenaar verbonden;"},{"id":"e21","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-31287c6048bc3d563ae7b3bd","quote":"zij maakt het mogelijk de ondertekenaar te identificeren;"},{"id":"e22","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-31287c6048bc3d563ae7b3bd","quote":"zij komt tot stand met gegevens voor het aanmaken van elektronische handtekeningen die de ondertekenaar, met een hoog vertrouwensniveau, onder zijn uitsluitende controle kan gebruiken, en"},{"id":"e23","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-31287c6048bc3d563ae7b3bd","quote":"zij is op zodanige wijze aan de daarmee ondertekende gegevens verbonden, dat elke wijziging achteraf van de gegevens kan worden opgespoord."},{"id":"e24","sourceId":"eidas-regulation-910-2014","passageId":"p-c593901c6c1263b5da8d0bdc","quote":"een elektronische handtekening die voldoet aan de eisen in artikel 26;"}],"actor":{"text":"Courts and parties relying on an electronic signature, for example a client signing off completed work or a worker signing a document in Flie.","evidenceIds":["e1"]},"action":{"text":"Do not deny an electronic signature legal effect or admissibility as evidence in legal proceedings solely because it is electronic or not qualified; give a qualified electronic signature the same legal effect as a handwritten signature.","evidenceIds":["e1","e2"]},"conditions":[{"text":"An electronic signature is data in electronic form attached to or logically associated with other electronic data and used by the signatory to sign.","evidenceIds":["e4"]},{"text":"An advanced electronic signature is an electronic signature that meets the requirements of art. 26.","evidenceIds":["e24"]},{"text":"A qualified electronic signature is an advanced signature created by a qualified signature creation device and based on a qualified certificate.","evidenceIds":["e5"]},{"text":"An advanced electronic signature is uniquely linked to the signatory, can identify the signatory, is created using signature creation data the signatory can use with a high level of confidence under sole control, and is linked to the signed data so that any later change is detectable.","evidenceIds":["e6","e7","e8","e9"]}],"exceptions":[{"text":"The Regulation does not affect Union or national law on the formation and validity of contracts, or other legal or procedural form obligations (art. 2(3)). The consolidated text of 20 May 2024 shows this paragraph as reworded by Regulation (EU) 2024/1183 and adds sector-specific form requirements.","evidenceIds":["e13","e12"]}],"timing":[{"text":"The regulation applies from 1 July 2016. The original paragraph 3 (cross-border recognition of qualified signatures) is shown as deleted in the consolidated text of 20 May 2024; where that rule moved was not checked.","evidenceIds":["e3","e10","e11"]},{"text":"In the EUR-Lex consolidation of 20 May 2024, which includes Regulation (EU) 2024/1183 of 11 April 2024, art. 25(1) and (2), the definitions of art. 3(10) to (12) and the four requirements of art. 26 read as in the 2014 text.","evidenceIds":["e14","e15","e16","e10","e17","e18","e19","e20","e21","e22","e23"]}],"limitations":["Research package rq-086fed9fe7f4196f0ff83a2a7013f631 (arts. 25 and 52; arts. 3(10)-(12) and 26 read as context).","Sources: Regulation (EU) No 910/2014 (eidas-regulation-910-2014), Dutch text as published in 2014, and the EUR-Lex consolidated Dutch text of 20 May 2024 including Regulation (EU) 2024/1183 (eidas-regulation-910-2014-consolidated-2024-05-20). The consolidation is for information only and not authentic, as its own header says. The passages have no version ID and the registry records no effective dates; amendments after 20 May 2024, implementing acts and the application dates of the 2024 amendments were not verified. In the consolidation art. 26 also has a second paragraph, added by Regulation (EU) 2024/1183, on a Commission assessment of reference standards for advanced signatures; it is not a claim of this proposition.","Art. 25(1) forbids denial solely on electronic form; it does not give a simple or advanced signature any particular evidential weight, which national law decides. The art. 2(3) reservation means a form that national law requires for a contract or document is not replaced by art. 25.","Flie does not issue qualified signatures, seals, timestamps or registered deliveries; a sign-off captured in Flie is at most a simple or advanced electronic signature or seal, depending on how it is made, and that classification was not assessed. Belgian Civil Code Book 8 and Code of Economic Law art. XII.15 determine when such a signature meets a statutory form requirement (see propositions lk-70f18cd8-da87-47a4-8275-6c86bba0512d and others on Book 8).","Also holds the art. 2(3) reservation and the comparison with the consolidated text first recorded in the follow-up of batches P1-051 to P1-055 (docs/legal-knowledge/research-results/p1-051-055-followup.md), merged here on 9 December 2026.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-05-20","evidenceIds":["e11","e14","e15"],"note":"Start of the present art. 2(3) of Regulation (EU) No 910/2014, reworded by Regulation (EU) 2024/1183 to name sector-specific form requirements. The date is that of the consolidated text; the commencement article of Regulation (EU) 2024/1183 itself is not archived. The rule of art. 25(1) itself applies since 1 July 2016."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5de542cc-1ea7-4dfc-8964-06f0112365eb

- inputSha256: `1c78da6ad549bde08622077457d3839ba879fb30b47b95467b850282eafde673`
- dependencyDigests: `{}`
- passages: eidas-regulation-910-2014/p-720d2bb18bd6e01bfcf6d559 (context), eidas-regulation-910-2014/p-c947b9ae3d5d6d6f23268da5 (cited), eidas-regulation-910-2014/p-54820b4fdec60993579a490a (context), eidas-regulation-910-2014/p-b0dbc21a695e20f3d0645fea (context), eidas-regulation-910-2014/p-20cef7523ad284bff1369f2c (cited), eidas-regulation-910-2014/p-2e8330add7ff924ecfc316e3 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-a269a5cb43af42cae11c389f (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-bef7d1fcbbf11cc0ae191944 (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-fcdb95c32ddc97a31a8db0ce (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-1d3214da8f50c5381da03bc9 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-1a4a6fb1cbd009fa65359da6 (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-5bcd14f72bb872eb0228aaa1 (context), eidas-regulation-910-2014/p-c7678a267165bbf31055485c (context), eidas-regulation-910-2014/p-9c780a2a76fcf35abbcd5193 (cited), eidas-regulation-910-2014/p-c593901c6c1263b5da8d0bdc (context), eidas-regulation-910-2014/p-25e3e334d7cb05121b8b3643 (context), eidas-regulation-910-2014/p-8353de584807cecbcddc9e77 (cited), eidas-regulation-910-2014/p-1cdf9548376012c1bcd6c415 (context), economic-law-code-2013/p-32a9b4fde55e8fc439d0ceef (context), economic-law-code-2013/p-a6bb4307c7c4ecf0a7782f2d (cited), economic-law-code-2013/p-b49010060ccb2e281a2222a5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5de542cc-1ea7-4dfc-8964-06f0112365eb","kind":"prohibition","title":"A qualified certificate for electronic signatures or for electronic seals that is revoked after initial activation loses its validity from the moment of revocation, and its status may in no case be restored (Regulation (EU) No 910/2014 arts. 28(4) and 38(4))","jurisdiction":"EU","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"eidas-regulation-910-2014","passageId":"p-c947b9ae3d5d6d6f23268da5","quote":"Indien een gekwalificeerd certificaat voor elektronische handtekeningen na initiële activering wordt ingetrokken, verliest het zijn geldigheid vanaf het moment van de intrekking en kan de status ervan in geen geval worden hersteld."},{"id":"e2","sourceId":"eidas-regulation-910-2014","passageId":"p-20cef7523ad284bff1369f2c","quote":"Indien een gekwalificeerd certificaat voor elektronische zegels na initiële activering wordt ingetrokken, verliest het zijn geldigheid vanaf het moment van de intrekking en kan de status ervan in geen geval worden hersteld."},{"id":"e3","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-bef7d1fcbbf11cc0ae191944","quote":"Indien een gekwalificeerd certificaat voor elektronische handtekeningen na initiële activering wordt ingetrokken, verliest het zijn geldigheid vanaf het moment van de intrekking en kan de status ervan in geen geval worden hersteld."},{"id":"e4","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-1a4a6fb1cbd009fa65359da6","quote":"Indien een gekwalificeerd certificaat voor elektronische zegels na initiële activering wordt ingetrokken, verliest het zijn geldigheid vanaf het moment van de intrekking en kan de status ervan in geen geval worden hersteld."},{"id":"e5","sourceId":"eidas-regulation-910-2014","passageId":"p-9c780a2a76fcf35abbcd5193","quote":"Deze verordening is van toepassing op stelsels voor elektronische identificatie die zijn aangemeld door een lidstaat en op verleners van vertrouwensdiensten die in de Unie zijn gevestigd."},{"id":"e6","sourceId":"eidas-regulation-910-2014","passageId":"p-9c780a2a76fcf35abbcd5193","quote":"Deze verordening is niet van toepassing op de verlening van vertrouwensdiensten die uitsluitend in systemen die gesloten zijn als gevolg van nationaal recht of overeenkomsten tussen een welbepaalde groep deelnemers."},{"id":"e7","sourceId":"eidas-regulation-910-2014","passageId":"p-8353de584807cecbcddc9e77","quote":"Deze verordening is van toepassing vanaf 1 juli 2016, met uitzondering van onderstaande:"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"Bij toepassing van artikel 2, paragraaf 2, van verordening 910/2014 worden alle componenten die gebruikt worden voor elektronische handtekeningen, elektronische aangetekende zendingen, elektronische tijdstempel en elektronische archivering, die gratis of tegen betaling worden geleverd door een administratieve overheid in de zin van artikel 14 van de wetten op de Raad van State"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"in uitvoering van de opdrachten die hen zijn toevertrouwd door of krachtens een wet, uitgesloten van het toepassingsgebied van verordening 910/2014, van deze titel en van zijn bijlagen."},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)"}],"actor":{"text":"Holders of and relying parties on qualified certificates for electronic signatures or seals, and the qualified providers that issue them; for example a company that accepts or uses qualified signatures or seals.","evidenceIds":["e1","e2"]},"action":{"text":"A qualified signature or seal certificate revoked after initial activation is invalid from the moment of revocation; its status cannot be reverted in any circumstances.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies to a qualified certificate revoked after its initial activation.","evidenceIds":["e1","e2"]},{"text":"Scope article: the regulation applies to trust service providers established in the Union (art. 2(1)) and not to trust services provided exclusively within closed systems (art. 2(2)).","evidenceIds":["e5","e6"]},{"text":"The consolidated text of 20 May 2024 keeps arts. 28(4) and 38(4) unchanged.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Linked Belgian exception: applying art. 2(2) of the regulation, Code of Economic Law art. XII.24 § 3 excludes from the regulation, from Book XII Title 2 and its annexes all components for electronic signatures, registered delivery, timestamps and archiving that an administrative authority (art. 14 of the coordinated laws on the Council of State) supplies, free or for payment, in performing tasks entrusted to it by or under a law. Certificates that are such components fall outside the regulation; which certificates qualify was not assessed.","evidenceIds":["e8","e9"]}],"timing":[{"text":"The regulation applies from 1 July 2016, with exceptions in art. 52(2) that do not concern arts. 28(4) and 38(4).","evidenceIds":["e7"]}],"limitations":["Split in LR5 from lk-3200ab20-ff9a-482a-a69e-9f01b34aa85b; passages: p-c947b9ae3d5d6d6f23268da5, p-20cef7523ad284bff1369f2c, p-bef7d1fcbbf11cc0ae191944, p-1a4a6fb1cbd009fa65359da6, p-9c780a2a76fcf35abbcd5193, p-8353de584807cecbcddc9e77, p-a6bb4307c7c4ecf0a7782f2d.","Sources: Regulation (EU) No 910/2014 (eidas-regulation-910-2014), Dutch text as published in 2014, and the EUR-Lex consolidated Dutch text of 20 May 2024 including Regulation (EU) 2024/1183 (eidas-regulation-910-2014-consolidated-2024-05-20). The consolidation is not authentic; Regulation (EU) 2024/1183 as published in the Official Journal, its entry-into-force and application dates, later amendments and implementing acts are not archived and stay unknown. The passages have no version ID and the registry records no effective dates.","Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived (amendments up to at least the law of 20 July 2026). The extraction replaces accented letters and the section sign with U+FFFD, so quotes stop before those characters, some mid-word; force on the research date and later amendments were not verified against the Belgian Official Gazette.","The exceptions listed in art. 52(2) of the 2014 text (point a, passage p-1cdf9548376012c1bcd6c415: provisions applying from 17 September 2014; point b, passage p-64495f427df89b89be42ec30: arts. 7, 8(1)-(2), 9-11 and 12(1); point c: art. 6) do not name the paragraphs stated here.","Temporary suspension, which arts. 28(5) and 38(5) allow under national rules, is in successor lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb; the provider's revocation publication duty is in lk-0142914c-7d30-4e41-bdcb-b37e22ef2f6d. Code of Economic Law art. XII.31 (passage p-b78ae914b8d67091129603ce) sets the Belgian grounds for revocation, without prejudice to arts. 28(4) and 38(4); no proposition for it exists yet.","Relevance for Flie: a qualified signature or seal made after revocation of its certificate is not supported by a valid qualified certificate; whether a signature made before revocation stays valid depends on validation at signing time, which is not covered here. This is an interpretation.","LR5 improvement 2026-12-16: split from the compound record lk-3200ab20-ff9a-482a-a69e-9f01b34aa85b, which two blind Opus initial reviews (run-lr5-opus-w7-0279-a and -b, package lp-0279a1ecb8d8b6cfd8d0f320) found joined the provider's 24-hour revocation duty with the separate legal status of revoked and suspended qualified certificates; quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3200ab20-ff9a-482a-a69e-9f01b34aa85b","evidenceIds":["e1"],"note":"Atomic successor: loss of validity and no restoration of a revoked qualified signature or seal certificate, arts. 28(4) and 38(4)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-09-28","evidenceIds":["e7","e10"],"note":"Start of the latest part of this record, the Belgian exception in art. XII.24, § 3, of the Code of Economic Law. The rule on revoked certificates in Regulation (EU) No 910/2014 itself applies since 1 July 2016 (art. 52)."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6b8103fc-d100-456c-aa60-b11e5e565805

- inputSha256: `4d2f79c1494d50e412b551b1edc7d70816a65d9b4b71928d5e8ec1cbef91bd47`
- dependencyDigests: `{}`
- passages: eidas-regulation-910-2014/p-1cdc1fd20befe5e85eebfdd0 (context), eidas-regulation-910-2014/p-2eff3b69f4dbce67df4304b6 (cited), eidas-regulation-910-2014/p-720d5fce4991c1e7931a6b28 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-176873c91bdc4d565c74b069 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-5065069b89c2f1874ee58e26 (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-9caf163350a134095d85f502 (context), eidas-regulation-910-2014/p-25e3e334d7cb05121b8b3643 (context), eidas-regulation-910-2014/p-8353de584807cecbcddc9e77 (cited), eidas-regulation-910-2014/p-1cdf9548376012c1bcd6c415 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6b8103fc-d100-456c-aa60-b11e5e565805","kind":"prohibition","title":"An electronic timestamp may not be denied legal effect or admissibility as evidence solely because it is electronic or not qualified; a qualified electronic timestamp enjoys a presumption of the accuracy of the date and time and of the integrity of the linked data (Regulation (EU) No 910/2014 art. 41)","jurisdiction":"EU","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"eidas-regulation-910-2014","passageId":"p-2eff3b69f4dbce67df4304b6","quote":"Het rechtsgevolg van een elektronisch tijdstempel en de toelaatbaarheid ervan als bewijsmiddel in gerechtelijke procedures mogen niet worden ontkend louter op grond van het feit dat het stempel elektronisch is of niet aan de eisen voor gekwalificeerde elektronische tijdstempels voldoet."},{"id":"e2","sourceId":"eidas-regulation-910-2014","passageId":"p-2eff3b69f4dbce67df4304b6","quote":"Voor een gekwalificeerd elektronisch tijdstempel geldt het vermoeden van de juistheid van de aangegeven datum en het aangegeven tijdstip, en van de integriteit van de gegevens waaraan de datum en het tijdstip zijn gekoppeld."},{"id":"e3","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-5065069b89c2f1874ee58e26","quote":"van de integriteit van de gegevens waaraan de datum en het tijdstip zijn gekoppeld.\n▼M1 —————"},{"id":"e4","sourceId":"eidas-regulation-910-2014","passageId":"p-2eff3b69f4dbce67df4304b6","quote":"Een gekwalificeerd elektronisch tijdstempel, afgegeven in een lidstaat, wordt in alle lidstaten als een gekwalificeerd elektronisch tijdstempel erkend."},{"id":"e5","sourceId":"eidas-regulation-910-2014","passageId":"p-8353de584807cecbcddc9e77","quote":"Deze verordening is van toepassing vanaf 1 juli 2016, met uitzondering van onderstaande:"}],"actor":{"text":"Courts and parties relying on an electronic timestamp, for example the server time Flie records on a check-in, approval or correction.","evidenceIds":["e1"]},"action":{"text":"Do not deny an electronic timestamp legal effect or admissibility as evidence solely because it is electronic or not qualified; presume the accuracy of the date and time and the integrity of the data for a qualified electronic timestamp.","evidenceIds":["e1","e2"]},"timing":[{"text":"Paragraphs 1 and 2 appear unchanged in the consolidated text of 20 May 2024; the original paragraph 3 (recognition in all member states) is shown as deleted there.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-086fed9fe7f4196f0ff83a2a7013f631 (art. 41).","Sources: Regulation (EU) No 910/2014 (eidas-regulation-910-2014), Dutch text as published in 2014, and the EUR-Lex consolidated Dutch text of 20 May 2024 including Regulation (EU) 2024/1183 (eidas-regulation-910-2014-consolidated-2024-05-20). The passages have no version ID and the registry records no effective dates; amendments after 20 May 2024, implementing acts and the application dates of the 2024 amendments were not verified.","Flie's own server and device timestamps are non-qualified: they are admissible but carry no statutory presumption, so their reliability (clock source, audit trail, offline capture) must be shown on the facts. Code of Economic Law art. XII.25 § 8 links qualified timestamps to Belgian dating requirements (proposition lk-3fa1fffa-bbc8-4f23-bdfd-3fe24d568ee9).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-07-01","evidenceIds":["e5"],"note":"Art. 52(2) of Regulation (EU) No 910/2014: the regulation applies from 1 July 2016, and the exceptions listed there do not cover this article. The quoted rule reads the same in the consolidated text of 20 May 2024. Regulation (EU) 2024/1183 later removed or moved the separate paragraph on recognition in other Member States; the rule recorded here did not change."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-755302d4-db31-4a41-b8cb-31e602d80f32

- inputSha256: `4265f3eacf223f1a82d2c231667deb2e8a29db0d83fb4821c438e9728c7eba7e`
- dependencyDigests: `{}`
- passages: eidas-regulation-910-2014/p-b216dd26bd08484621670ee6 (context), eidas-regulation-910-2014/p-c44280f6c0ee9b7bfc869be6 (cited), eidas-regulation-910-2014/p-4b8c32af005c43cda31b3c79 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-e657efc76f99efc74e4a744c (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-0203f0c6dac63c7c94cd6f25 (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-64985c7763bd2bba5df612fd (context), eidas-regulation-910-2014/p-25e3e334d7cb05121b8b3643 (context), eidas-regulation-910-2014/p-8353de584807cecbcddc9e77 (cited), eidas-regulation-910-2014/p-1cdf9548376012c1bcd6c415 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-755302d4-db31-4a41-b8cb-31e602d80f32","kind":"prohibition","title":"An electronic document may not be denied legal effect or admissibility as evidence in legal proceedings solely because it is in electronic form (Regulation (EU) No 910/2014 art. 46)","jurisdiction":"EU","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"eidas-regulation-910-2014","passageId":"p-c44280f6c0ee9b7bfc869be6","quote":"Het rechtsgevolg van een elektronisch document en de toelaatbaarheid ervan als bewijsmiddel in gerechtelijke procedures mogen niet worden ontkend louter op grond van het feit dat het document elektronisch is."},{"id":"e2","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-0203f0c6dac63c7c94cd6f25","quote":"Het rechtsgevolg van een elektronisch document en de toelaatbaarheid ervan als bewijsmiddel in gerechtelijke procedures mogen niet worden ontkend louter op grond van het feit dat het document elektronisch is.\n▼M1"},{"id":"e3","sourceId":"eidas-regulation-910-2014","passageId":"p-8353de584807cecbcddc9e77","quote":"Deze verordening is van toepassing vanaf 1 juli 2016, met uitzondering van onderstaande:"}],"actor":{"text":"Courts and parties relying on electronic documents, such as Flie time records, work orders, photos and exports.","evidenceIds":["e1"]},"action":{"text":"Do not deny an electronic document legal effect or admissibility as evidence in legal proceedings solely on the ground that it is electronic.","evidenceIds":["e1"]},"timing":[{"text":"Applies from 1 July 2016; the article appears unchanged in the consolidated text of 20 May 2024.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-086fed9fe7f4196f0ff83a2a7013f631 (arts. 46 and 52).","Sources: Regulation (EU) No 910/2014 (eidas-regulation-910-2014), Dutch text as published in 2014, and the EUR-Lex consolidated Dutch text of 20 May 2024 including Regulation (EU) 2024/1183 (eidas-regulation-910-2014-consolidated-2024-05-20). The passages have no version ID and the registry records no effective dates; amendments after 20 May 2024, implementing acts and the application dates of the 2024 amendments were not verified.","The article only removes electronic form as a ground for rejection. Weight and the conditions for meeting national writing or retention requirements are set by national law, for Belgium Civil Code Book 8 and Code of Economic Law art. XII.25 § 4 (proposition lk-db6b17e0-81f9-4adc-a93c-88399df6ad37).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-07-01","evidenceIds":["e3"],"note":"Art. 52(2) of Regulation (EU) No 910/2014: the regulation applies from 1 July 2016, and the exceptions listed there do not cover this article. The quoted rule reads the same in the consolidated text of 20 May 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7d89509f-785e-4b54-bbf9-a097e17074cb

- inputSha256: `dbdc7b0f392331fef7747977df4cb28057884649bb26b0c51f48927a1ef9714a`
- dependencyDigests: `{}`
- passages: eidas-regulation-910-2014/p-c7678a267165bbf31055485c (context), eidas-regulation-910-2014/p-9c780a2a76fcf35abbcd5193 (cited), eidas-regulation-910-2014/p-c593901c6c1263b5da8d0bdc (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-161dd191316140187eb30e2e (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-78fab9a7c0806617578c78c7 (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-a1ade3c3f134a14dc089273c (context), eidas-regulation-910-2014/p-25e3e334d7cb05121b8b3643 (context), eidas-regulation-910-2014/p-8353de584807cecbcddc9e77 (cited), eidas-regulation-910-2014/p-1cdf9548376012c1bcd6c415 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-6669363459f4dba858ecf99e (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-ee85d8ef94877a53fe881aef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7d89509f-785e-4b54-bbf9-a097e17074cb","kind":"exception","title":"eIDAS does not apply to the provision of trust services used exclusively within systems that are closed as a result of national law or of agreements between a defined group of participants (Regulation (EU) No 910/2014 art. 2(2), within the scope of art. 2(1))","jurisdiction":"EU","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"eidas-regulation-910-2014","passageId":"p-9c780a2a76fcf35abbcd5193","quote":"Deze verordening is niet van toepassing op de verlening van vertrouwensdiensten die uitsluitend in systemen die gesloten zijn als gevolg van nationaal recht of overeenkomsten tussen een welbepaalde groep deelnemers."},{"id":"e2","sourceId":"eidas-regulation-910-2014","passageId":"p-9c780a2a76fcf35abbcd5193","quote":"Deze verordening is van toepassing op stelsels voor elektronische identificatie die zijn aangemeld door een lidstaat en op verleners van vertrouwensdiensten die in de Unie zijn gevestigd."},{"id":"e3","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-78fab9a7c0806617578c78c7","quote":"Deze verordening is van toepassing op stelsels voor elektronische identificatie die worden aangemeld door een lidstaat, op door de lidstaten verstrekte Europese portemonnees voor digitale identiteit en op verleners van vertrouwensdiensten die in de Unie zijn gevestigd."},{"id":"e4","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-78fab9a7c0806617578c78c7","quote":"Deze verordening is niet van toepassing op de verlening van vertrouwensdiensten die uitsluitend in systemen die gesloten zijn als gevolg van nationaal recht of overeenkomsten tussen een welbepaalde groep deelnemers."},{"id":"e5","sourceId":"eidas-regulation-910-2014","passageId":"p-8353de584807cecbcddc9e77","quote":"Deze verordening is van toepassing vanaf 1 juli 2016, met uitzondering van onderstaande:"},{"id":"e6","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-6669363459f4dba858ecf99e","quote":"02014R0910 — NL — 20.05.2024 — 001.001"},{"id":"e7","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-6669363459f4dba858ecf99e","quote":"VERORDENING (EU) 2024/1183 VAN HET EUROPEES PARLEMENT EN DE RAAD van 11 april 2024"}],"actor":{"text":"Providers of trust services and the parties relying on them, such as a company that offers or accepts electronic signatures, seals or timestamps for work orders and site documents.","evidenceIds":["e2"]},"action":{"text":"Excludes from the regulation the provision of trust services used exclusively within systems that are closed as a result of national law or of agreements between a defined group of participants.","evidenceIds":["e1"]},"conditions":[{"text":"Scope article: the regulation applies to electronic identification schemes notified by a Member State and to trust service providers established in the Union (art. 2(1), 2014 text); the closed-system exclusion narrows that scope.","evidenceIds":["e2"]},{"text":"Consolidated text of 20 May 2024: art. 2(1) also covers European Digital Identity Wallets provided by the Member States; the art. 2(2) exclusion is unchanged.","evidenceIds":["e3","e4"]}],"timing":[{"text":"The regulation applies from 1 July 2016, with exceptions listed in art. 52(2) that do not concern art. 2; the date from which the 2024 wording of art. 2(1) applies is not archived and stays unknown.","evidenceIds":["e5"]}],"limitations":["Split in LR5 from lk-223bf4d6-3cd2-4cd0-bfc7-6005d2a498aa and then from lk-3ef2926c-b350-46cc-ad02-8f6f0ebb6e0c; passages: p-9c780a2a76fcf35abbcd5193, p-78fab9a7c0806617578c78c7, p-8353de584807cecbcddc9e77.","Sources: Regulation (EU) No 910/2014 (eidas-regulation-910-2014), Dutch text as published in 2014, and the EUR-Lex consolidated Dutch text of 20 May 2024 including Regulation (EU) 2024/1183 (eidas-regulation-910-2014-consolidated-2024-05-20). The consolidation is not authentic; Regulation (EU) 2024/1183 as published in the Official Journal, its entry-into-force and application dates, later amendments and implementing acts are not archived and stay unknown. The passages have no version ID and the registry records no effective dates.","The exceptions listed in art. 52(2) of the 2014 text (point a, passage p-1cdf9548376012c1bcd6c415: provisions applying from 17 September 2014; point b, passage p-64495f427df89b89be42ec30: arts. 7, 8(1)-(2), 9-11 and 12(1); point c: art. 6) do not name the paragraphs stated here.","Whether a company's internal sign-off between its own staff, or between the company and its client inside Flie, is a closed system within art. 2(2) was not assessed; recital 21 and case law were not read.","Belgium applied art. 2(2) to components supplied by administrative authorities in Code of Economic Law art. XII.24 § 3, with a carve-back for arts. 25(1), 41(1) and 43(1); that national rule is in sibling successor lk-b38a34f3-7f17-4570-94f9-496490b89a75 and is not an exception to art. 2(2). No exception to art. 2(2) itself was found in the archived texts read.","The art. 2(3) reservation for contract and form rules is in lk-fcef39cc-a70f-4e83-b34b-079b4e8e2d20; art. 2(4) (GDPR) of the consolidated text is a separate reservation not covered here.","LR5 improvement 2026-12-16: split from the compound record lk-3ef2926c-b350-46cc-ad02-8f6f0ebb6e0c, which two blind Opus final reviews (run-lr5-opus-w7-0279-fin-b; MINOR in -fin-a, package lp-2e2854998dd64ea1613824bb) found joined independently triggered rules; quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3ef2926c-b350-46cc-ad02-8f6f0ebb6e0c","evidenceIds":["e1"],"note":"Atomic successor: the EU closed-system exclusion of art. 2(2) within the art. 2(1) scope."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-05-20","evidenceIds":["e5","e6","e7"],"note":"Start of the present art. 2(1) of Regulation (EU) No 910/2014, which also names European digital identity wallets, as amended by Regulation (EU) 2024/1183. The date is that of the consolidated text; the commencement article of Regulation (EU) 2024/1183 itself is not archived. The exclusion of closed systems itself applies since 1 July 2016."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a2753752-ef05-4b24-bd5a-4ba04c269e3a

- inputSha256: `39fab6fb4ca26a57e2f5b498a027fac2cb359d4fc17cd85c7e93e666c9c86961`
- dependencyDigests: `{}`
- passages: eidas-regulation-910-2014/p-720d5fce4991c1e7931a6b28 (context), eidas-regulation-910-2014/p-710a2c0ff68f21b06c03aeb9 (cited), eidas-regulation-910-2014/p-86fa730f65ee2d2d54842f79 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-9caf163350a134095d85f502 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-2513523c2099dd890e788723 (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-b44190851f448f565ff84edd (context), eidas-regulation-910-2014/p-25e3e334d7cb05121b8b3643 (context), eidas-regulation-910-2014/p-8353de584807cecbcddc9e77 (cited), eidas-regulation-910-2014/p-1cdf9548376012c1bcd6c415 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a2753752-ef05-4b24-bd5a-4ba04c269e3a","kind":"prohibition","title":"Data sent and received through an electronic registered delivery service may not be denied legal effect or admissibility as evidence solely because the service is electronic or not qualified; a qualified service enjoys presumptions of integrity, sending by the identified sender, receipt by the identified addressee and accurate times (Regulation (EU) No 910/2014 art. 43)","jurisdiction":"EU","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"eidas-regulation-910-2014","passageId":"p-710a2c0ff68f21b06c03aeb9","quote":"Het rechtsgevolg en toelaatbaarheid als bewijsmiddel in gerechtelijke procedures van gegevens die via een dienst voor elektronisch aangetekende bezorging verstuurd en ontvangen worden, mogen niet worden ontkend louter op grond van het feit dat de dienst elektronisch is of niet aan de eisen voor de gekwalificeerde dienst voor elektronisch aangetekende bezorging voldoet."},{"id":"e2","sourceId":"eidas-regulation-910-2014","passageId":"p-710a2c0ff68f21b06c03aeb9","quote":"geldt het vermoeden van integriteit van de gegevens, van de verzending van die gegevens door de geïdentificeerde afzender, van de ontvangst daarvan door de geïdentificeerde geadresseerde, en van de nauwkeurigheid van de datum en het tijdstip van verzending en van ontvangst"},{"id":"e3","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-2513523c2099dd890e788723","quote":"geldt het vermoeden van integriteit van de gegevens, van de verzending van die gegevens door de geïdentificeerde afzender, van de ontvangst daarvan door de geïdentificeerde geadresseerde, en van de nauwkeurigheid van de datum en het tijdstip van verzending en van ontvangst"},{"id":"e4","sourceId":"eidas-regulation-910-2014","passageId":"p-8353de584807cecbcddc9e77","quote":"Deze verordening is van toepassing vanaf 1 juli 2016, met uitzondering van onderstaande:"}],"actor":{"text":"Courts and parties relying on data sent through an electronic registered delivery service, such as formal notices to a client or worker.","evidenceIds":["e1"]},"action":{"text":"Do not deny such data legal effect or admissibility as evidence solely because the service is electronic or not qualified; for a qualified service, presume integrity, sending by the identified sender, receipt by the identified addressee and the accuracy of the sending and receipt date and time.","evidenceIds":["e1","e2"]},"timing":[{"text":"The article appears unchanged in the consolidated text of 20 May 2024.","evidenceIds":["e3"]}],"limitations":["Research package rq-086fed9fe7f4196f0ff83a2a7013f631 (art. 43).","Sources: Regulation (EU) No 910/2014 (eidas-regulation-910-2014), Dutch text as published in 2014, and the EUR-Lex consolidated Dutch text of 20 May 2024 including Regulation (EU) 2024/1183 (eidas-regulation-910-2014-consolidated-2024-05-20). The passages have no version ID and the registry records no effective dates; amendments after 20 May 2024, implementing acts and the application dates of the 2024 amendments were not verified.","Messages or notifications sent through Flie are not a qualified registered delivery service. Code of Economic Law art. XII.25 § 7 treats only a qualified service as meeting a Belgian registered-mail requirement (proposition lk-3fa1fffa-bbc8-4f23-bdfd-3fe24d568ee9).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-07-01","evidenceIds":["e4"],"note":"Art. 52(2) of Regulation (EU) No 910/2014: the regulation applies from 1 July 2016, and the exceptions listed there do not cover this article. The quoted rule reads the same in the consolidated text of 20 May 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a7907ff2-51c7-4b95-87b9-811e282340ba

- inputSha256: `bf9be194a5a4c2d73ffd63dafe089245aa68ab9e1498220a35b7957c89b50d2e`
- dependencyDigests: `{}`
- passages: eidas-regulation-910-2014/p-fa1c8cb954ed6b3df06227e9 (context), eidas-regulation-910-2014/p-13bae0121e50d1afeba5d5dc (cited), eidas-regulation-910-2014/p-6a31bdee5f385941be0c0eb8 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-2397881a75fdd84455c00dd7 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-9a994d105d690a6938045789 (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-1f8e08fdcb3f82a9066f44d1 (context), eidas-regulation-910-2014/p-25e3e334d7cb05121b8b3643 (context), eidas-regulation-910-2014/p-8353de584807cecbcddc9e77 (cited), eidas-regulation-910-2014/p-1cdf9548376012c1bcd6c415 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a7907ff2-51c7-4b95-87b9-811e282340ba","kind":"prohibition","title":"An electronic seal may not be denied legal effect or admissibility as evidence solely because it is electronic or not qualified; a qualified electronic seal enjoys a presumption of integrity and of correct origin of the data it is linked to (Regulation (EU) No 910/2014 art. 35)","jurisdiction":"EU","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"eidas-regulation-910-2014","passageId":"p-13bae0121e50d1afeba5d5dc","quote":"Het rechtsgevolg van een elektronisch zegel en de toelaatbaarheid ervan als bewijsmiddel in gerechtelijke procedures mogen niet worden ontkend louter op grond van het feit dat het zegel elektronisch is of niet aan de eisen voor gekwalificeerde elektronische zegels voldoet."},{"id":"e2","sourceId":"eidas-regulation-910-2014","passageId":"p-13bae0121e50d1afeba5d5dc","quote":"Voor een gekwalificeerd elektronisch zegel geldt het vermoeden van integriteit van de gegevens en van juistheid van de oorsprong van de gegevens waaraan het gekwalificeerd elektronisch zegel is verbonden."},{"id":"e3","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-9a994d105d690a6938045789","quote":"Voor een gekwalificeerd elektronisch zegel geldt het vermoeden van integriteit van de gegevens en van juistheid van de oorsprong van de gegevens waaraan het gekwalificeerd elektronisch zegel is verbonden.\n▼M1 —————"},{"id":"e4","sourceId":"eidas-regulation-910-2014","passageId":"p-13bae0121e50d1afeba5d5dc","quote":"wordt in alle andere lidstaten als een gekwalificeerd elektronisch zegel erkend."},{"id":"e5","sourceId":"eidas-regulation-910-2014","passageId":"p-8353de584807cecbcddc9e77","quote":"Deze verordening is van toepassing vanaf 1 juli 2016, met uitzondering van onderstaande:"}],"actor":{"text":"Courts and parties relying on an electronic seal, such as a company seal applied by a legal person to exported records or documents.","evidenceIds":["e1"]},"action":{"text":"Do not deny an electronic seal legal effect or admissibility as evidence solely because it is electronic or not qualified; presume integrity and correct origin of data bearing a qualified electronic seal.","evidenceIds":["e1","e2"]},"timing":[{"text":"Paragraphs 1 and 2 appear unchanged in the consolidated text of 20 May 2024; the original paragraph 3 (cross-border recognition) is shown as deleted there.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-086fed9fe7f4196f0ff83a2a7013f631 (art. 35).","Sources: Regulation (EU) No 910/2014 (eidas-regulation-910-2014), Dutch text as published in 2014, and the EUR-Lex consolidated Dutch text of 20 May 2024 including Regulation (EU) 2024/1183 (eidas-regulation-910-2014-consolidated-2024-05-20). The passages have no version ID and the registry records no effective dates; amendments after 20 May 2024, implementing acts and the application dates of the 2024 amendments were not verified.","Code of Economic Law art. XII.25 § 3 adds a Belgian rule for qualified seals between Belgian parties (proposition lk-d6208447-05da-497f-95d0-631e827147ba). An integrity hash or seal applied by Flie itself is not a qualified seal.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-07-01","evidenceIds":["e5"],"note":"Art. 52(2) of Regulation (EU) No 910/2014: the regulation applies from 1 July 2016, and the exceptions listed there do not cover this article. The quoted rule reads the same in the consolidated text of 20 May 2024. Regulation (EU) 2024/1183 later removed or moved the separate paragraph on recognition in other Member States; the rule recorded here did not change."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb

- inputSha256: `57e59c1387002e1a21178cc2fb822c7d3783c27a7bd7f7c6bc87e6bd52339275`
- dependencyDigests: `{}`
- passages: eidas-regulation-910-2014/p-720d2bb18bd6e01bfcf6d559 (context), eidas-regulation-910-2014/p-c947b9ae3d5d6d6f23268da5 (cited), eidas-regulation-910-2014/p-54820b4fdec60993579a490a (context), eidas-regulation-910-2014/p-b0dbc21a695e20f3d0645fea (context), eidas-regulation-910-2014/p-20cef7523ad284bff1369f2c (cited), eidas-regulation-910-2014/p-2e8330add7ff924ecfc316e3 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-a269a5cb43af42cae11c389f (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-bef7d1fcbbf11cc0ae191944 (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-fcdb95c32ddc97a31a8db0ce (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-1d3214da8f50c5381da03bc9 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-1a4a6fb1cbd009fa65359da6 (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-5bcd14f72bb872eb0228aaa1 (context), economic-law-code-2013/p-f8916dbcef1ed57edb521737 (context), economic-law-code-2013/p-81fb9cf859a7ca20d5546096 (cited), economic-law-code-2013/p-e440a7c04d4d6294994159af (context), economic-law-code-2013/p-32a9b4fde55e8fc439d0ceef (context), economic-law-code-2013/p-a6bb4307c7c4ecf0a7782f2d (cited), economic-law-code-2013/p-b49010060ccb2e281a2222a5 (context), eidas-regulation-910-2014/p-c7678a267165bbf31055485c (context), eidas-regulation-910-2014/p-9c780a2a76fcf35abbcd5193 (cited), eidas-regulation-910-2014/p-c593901c6c1263b5da8d0bdc (context), eidas-regulation-910-2014/p-25e3e334d7cb05121b8b3643 (context), eidas-regulation-910-2014/p-8353de584807cecbcddc9e77 (cited), eidas-regulation-910-2014/p-1cdf9548376012c1bcd6c415 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb","kind":"exception","title":"Member States may lay down national rules on temporary suspension of qualified signature or seal certificates, provided a suspended certificate loses its validity for the suspension period and the suspension period is clearly shown in the certificate database and visible in the status service; Belgium lets a qualified provider introduce such a suspension procedure (Regulation (EU) No 910/2014 arts. 28(5) and 38(5); Code of Economic Law art. XII.33)","jurisdiction":"EU","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"eidas-regulation-910-2014","passageId":"p-c947b9ae3d5d6d6f23268da5","quote":"Behoudens de hierna volgende voorwaarden kunnen lidstaten nationale regels vaststellen inzake de tijdelijke schorsing van een gekwalificeerd certificaat voor elektronische handtekeningen"},{"id":"e2","sourceId":"eidas-regulation-910-2014","passageId":"p-c947b9ae3d5d6d6f23268da5","quote":"indien een gekwalificeerd certificaat voor elektronische handtekeningen tijdelijk is geschorst, verliest dit certificaat gedurende de periode van de schorsing zijn geldigheid;"},{"id":"e3","sourceId":"eidas-regulation-910-2014","passageId":"p-c947b9ae3d5d6d6f23268da5","quote":"de periode van schorsing wordt duidelijk aangegeven in de certificatendatabank en de schorsingsstatus is, gedurende de schorsingsperiode, zichtbaar vanuit de dienst die informatie over de status van het certificaat geeft."},{"id":"e4","sourceId":"eidas-regulation-910-2014","passageId":"p-20cef7523ad284bff1369f2c","quote":"Behoudens de hierna volgende voorwaarden kunnen lidstaten nationale regels vaststellen inzake de tijdelijke schorsing van gekwalificeerde certificaten voor elektronische zegels"},{"id":"e5","sourceId":"eidas-regulation-910-2014","passageId":"p-20cef7523ad284bff1369f2c","quote":"indien een gekwalificeerd certificaat voor elektronische zegels tijdelijk is geschorst, verliest dit certificaat gedurende de periode van de schorsing zijn geldigheid;"},{"id":"e6","sourceId":"eidas-regulation-910-2014","passageId":"p-20cef7523ad284bff1369f2c","quote":"de periode van schorsing wordt duidelijk aangegeven in de certificatendatabank en de schorsingsstatus is, gedurende de schorsingsperiode, zichtbaar vanuit de dienst die informatie geeft over de status van het certificaat."},{"id":"e7","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-bef7d1fcbbf11cc0ae191944","quote":"indien een gekwalificeerd certificaat voor elektronische handtekeningen tijdelijk is geschorst, verliest dit certificaat gedurende de periode van de schorsing zijn geldigheid;"},{"id":"e8","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-1a4a6fb1cbd009fa65359da6","quote":"indien een gekwalificeerd certificaat voor elektronische zegels tijdelijk is geschorst, verliest dit certificaat gedurende de periode van de schorsing zijn geldigheid;"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-81fb9cf859a7ca20d5546096","quote":"Onder voorbehoud van de eisen van de artikelen 28, paragraaf 5 en 38, paragraaf 5, van verordening 910/2014, kan een gekwalificeerde vertrouwensdienstverlener die gekwalificeerde certificaten aflevert een procedure invoeren voor tijdelijke schorsing van de certificaten die hij aflevert."},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-81fb9cf859a7ca20d5546096","quote":"Ingevoegd bij W 2016-07-21/40, art. 18, 037; Inwerkingtreding : 28-09-2016"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"Deze titel legt bepaalde regels vast ter aanvulling van verordening 910/2014 in verband met het juridisch kader voor diensten van elektronische handtekening, elektronisch zegel, elektronische archivering, elektronische aangetekende zending en elektronische tijdstempel, verleend door een vertrouwensdienstverlener die in Belgi"},{"id":"e12","sourceId":"eidas-regulation-910-2014","passageId":"p-9c780a2a76fcf35abbcd5193","quote":"Deze verordening is van toepassing op stelsels voor elektronische identificatie die zijn aangemeld door een lidstaat en op verleners van vertrouwensdiensten die in de Unie zijn gevestigd."},{"id":"e13","sourceId":"eidas-regulation-910-2014","passageId":"p-8353de584807cecbcddc9e77","quote":"Deze verordening is van toepassing vanaf 1 juli 2016, met uitzondering van onderstaande:"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"Bij toepassing van artikel 2, paragraaf 2, van verordening 910/2014 worden alle componenten die gebruikt worden voor elektronische handtekeningen, elektronische aangetekende zendingen, elektronische tijdstempel en elektronische archivering, die gratis of tegen betaling worden geleverd door een administratieve overheid in de zin van artikel 14 van de wetten op de Raad van State"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"in uitvoering van de opdrachten die hen zijn toevertrouwd door of krachtens een wet, uitgesloten van het toepassingsgebied van verordening 910/2014, van deze titel en van zijn bijlagen."}],"actor":{"text":"Member States and, under Belgian law, a qualified trust service provider issuing qualified certificates that introduces a suspension procedure; relevant to holders and relying parties.","evidenceIds":["e1","e9"]},"action":{"text":"Allows national rules on temporary suspension of qualified certificates for electronic signatures or seals, subject to two conditions: during the suspension period the certificate loses its validity, and the suspension period is clearly indicated in the certificate database and the suspension status is visible, during the suspension, from the service that provides certificate status information.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Scope article: the regulation applies to trust service providers established in the Union (art. 2(1)).","evidenceIds":["e12"]},{"text":"Belgian application: a qualified provider that issues qualified certificates may introduce a temporary suspension procedure, subject to the requirements of arts. 28(5) and 38(5) (Code of Economic Law art. XII.33). Book XII Title 2, which contains art. XII.33, covers services of a trust service provider established in Belgium (art. XII.24 § 2).","evidenceIds":["e9","e11"]},{"text":"The consolidated text of 20 May 2024 keeps the invalidity-during-suspension conditions of arts. 28(5)(a) and 38(5)(a).","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Linked Belgian exception: applying art. 2(2) of the regulation, Code of Economic Law art. XII.24 § 3 excludes from the regulation, from Book XII Title 2 and its annexes all components for electronic signatures, registered delivery, timestamps and archiving that an administrative authority (art. 14 of the coordinated laws on the Council of State) supplies, free or for payment, in performing tasks entrusted to it by or under a law.","evidenceIds":["e14","e15"]}],"timing":[{"text":"The regulation applies from 1 July 2016, with exceptions in art. 52(2) that do not concern arts. 28(5) and 38(5). Code of Economic Law art. XII.33 is in force from 28 September 2016.","evidenceIds":["e13","e10"]}],"limitations":["Split in LR5 from lk-3200ab20-ff9a-482a-a69e-9f01b34aa85b; passages: p-c947b9ae3d5d6d6f23268da5, p-20cef7523ad284bff1369f2c, p-bef7d1fcbbf11cc0ae191944, p-1a4a6fb1cbd009fa65359da6, p-81fb9cf859a7ca20d5546096, p-a6bb4307c7c4ecf0a7782f2d, p-9c780a2a76fcf35abbcd5193, p-8353de584807cecbcddc9e77.","Sources: Regulation (EU) No 910/2014 (eidas-regulation-910-2014), Dutch text as published in 2014, and the EUR-Lex consolidated Dutch text of 20 May 2024 including Regulation (EU) 2024/1183 (eidas-regulation-910-2014-consolidated-2024-05-20). The consolidation is not authentic; Regulation (EU) 2024/1183 as published in the Official Journal, its entry-into-force and application dates, later amendments and implementing acts are not archived and stay unknown. The passages have no version ID and the registry records no effective dates.","Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived (amendments up to at least the law of 20 July 2026). The extraction replaces accented letters and the section sign with U+FFFD, so quotes stop before those characters, some mid-word; force on the research date and later amendments were not verified against the Belgian Official Gazette.","The exceptions listed in art. 52(2) of the 2014 text (point a, passage p-1cdf9548376012c1bcd6c415: provisions applying from 17 September 2014; point b, passage p-64495f427df89b89be42ec30: arts. 7, 8(1)-(2), 9-11 and 12(1); point c: art. 6) do not name the paragraphs stated here.","Whether a given Belgian qualified provider has introduced a suspension procedure, and its terms, were not researched; art. XII.33 is permissive. Revocation, which cannot be undone, is in successor lk-5de542cc-1ea7-4dfc-8964-06f0112365eb.","LR5 improvement 2026-12-16: split from the compound record lk-3200ab20-ff9a-482a-a69e-9f01b34aa85b, which two blind Opus initial reviews (run-lr5-opus-w7-0279-a and -b, package lp-0279a1ecb8d8b6cfd8d0f320) found joined the provider's 24-hour revocation duty with the separate legal status of revoked and suspended qualified certificates; quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3200ab20-ff9a-482a-a69e-9f01b34aa85b","evidenceIds":["e1"],"note":"Atomic successor: permitted national suspension of qualified signature or seal certificates and its conditions, arts. 28(5) and 38(5), with CEL art. XII.33."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-09-28","evidenceIds":["e13","e10"],"note":"Start of the Belgian rules on suspension in title 2 of Book XII of the Code of Economic Law, the latest part of this record. The option for Member States in Regulation (EU) No 910/2014 itself applies since 1 July 2016 (art. 52)."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ec68e73d-bd7c-4503-87a1-a86a2dc4ec03

- inputSha256: `c2a8bc18ec86b42715164f5cf2df6e632ffbbe2a909347afeb08cf5d907a4e8b`
- dependencyDigests: `{}`
- passages: eidas-regulation-910-2014/p-d30ea3f4b2cf2495e13475da (context), eidas-regulation-910-2014/p-d0f1e11913ccbe0ebbe03e2c (cited), eidas-regulation-910-2014/p-6dd43ed8cf290e708a609d51 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-6f9836e5b2ec27b5b1b1e1fa (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-fa78ec51c0bcdff405e8a404 (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-c48aabd93d36344032e9d23c (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-6669363459f4dba858ecf99e (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-ee85d8ef94877a53fe881aef (context), eidas-regulation-910-2014/p-25e3e334d7cb05121b8b3643 (context), eidas-regulation-910-2014/p-8353de584807cecbcddc9e77 (cited), eidas-regulation-910-2014/p-1cdf9548376012c1bcd6c415 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec68e73d-bd7c-4503-87a1-a86a2dc4ec03","kind":"obligation","title":"Trust service providers are liable for damage caused intentionally or negligently by failing to meet eIDAS obligations; the claimant must prove fault of a non-qualified provider, while fault of a qualified provider is presumed; providers are not liable beyond usage limits they announced and third parties can recognise (Regulation (EU) No 910/2014 art. 13)","jurisdiction":"EU","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"eidas-regulation-910-2014","passageId":"p-d0f1e11913ccbe0ebbe03e2c","quote":"zijn verleners van vertrouwensdiensten aansprakelijk voor opzettelijk of uit onachtzaamheid toegebrachte schade aan een natuurlijke persoon of rechtspersoon die is te wijten aan een verzuim de verplichtingen uit hoofde van deze verordening na te leven."},{"id":"e2","sourceId":"eidas-regulation-910-2014","passageId":"p-d0f1e11913ccbe0ebbe03e2c","quote":"De bewijslast voor het aantonen van opzet of nalatigheid van een niet gekwalificeerde verlener van vertrouwensdiensten ligt bij de natuurlijke persoon of de rechtspersoon die zich op de in de eerste alinea 1 bedoelde schade beroept."},{"id":"e3","sourceId":"eidas-regulation-910-2014","passageId":"p-d0f1e11913ccbe0ebbe03e2c","quote":"De opzet of nalatigheid van een gekwalificeerde verlener van vertrouwensdiensten wordt vermoed tenzij die gekwalificeerde verlener van vertrouwensdiensten bewijst"},{"id":"e4","sourceId":"eidas-regulation-910-2014","passageId":"p-d0f1e11913ccbe0ebbe03e2c","quote":"Indien verleners van vertrouwensdiensten hun klanten van te voren goed informeren over de beperkingen bij het gebruik van de aangeboden diensten en als deze beperkingen voor derden herkenbaar zijn"},{"id":"e5","sourceId":"eidas-regulation-910-2014","passageId":"p-d0f1e11913ccbe0ebbe03e2c","quote":"De leden 1 en 2 worden toegepast volgens de nationale voorschriften inzake aansprakelijkheid."},{"id":"e6","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-fa78ec51c0bcdff405e8a404","quote":"hebben het recht schadevergoeding te vorderen overeenkomstig het Unierecht en het nationaal recht."},{"id":"e7","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-fa78ec51c0bcdff405e8a404","quote":"Opzet of nalatigheid van een gekwalificeerde verlener van vertrouwensdiensten wordt vermoed"},{"id":"e8","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-fa78ec51c0bcdff405e8a404","quote":"Niettegenstaande lid 2 van dit artikel en onverminderd Verordening (EU) 2016/679"},{"id":"e9","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-6669363459f4dba858ecf99e","quote":"02014R0910 — NL — 20.05.2024 — 001.001"},{"id":"e10","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-6669363459f4dba858ecf99e","quote":"VERORDENING (EU) 2024/1183 VAN HET EUROPEES PARLEMENT EN DE RAAD van 11 april 2024"},{"id":"e11","sourceId":"eidas-regulation-910-2014","passageId":"p-8353de584807cecbcddc9e77","quote":"Deze verordening is van toepassing vanaf 1 juli 2016, met uitzondering van onderstaande:"}],"actor":{"text":"Trust service provider, for example an e-signature or timestamp provider that a company chooses for client or employee signatures.","evidenceIds":["e1"]},"action":{"text":"Is liable to natural and legal persons for damage caused intentionally or negligently through failure to comply with its obligations under the regulation.","evidenceIds":["e1","e6"]},"conditions":[{"text":"For a non-qualified provider, the person claiming damage must prove intent or negligence; for a qualified provider, intent or negligence is presumed unless the provider proves otherwise.","evidenceIds":["e2","e3","e7"]},{"text":"Liability is applied in accordance with national liability rules.","evidenceIds":["e5"]}],"exceptions":[{"text":"A provider that informed its customers in advance of limitations on the use of its services, where those limitations are recognisable to third parties, is not liable for damage arising from use beyond them.","evidenceIds":["e4"]}],"timing":[{"text":"The consolidated text of 20 May 2024 reworded paragraph 1, adding that it is without prejudice to the GDPR and that persons who suffered material or non-material damage may claim compensation under EU and national law.","evidenceIds":["e8","e6","e7"]}],"limitations":["Research package rq-3fc096fba1835875a74c74f2ac730d62 (art. 13).","Sources: Regulation (EU) No 910/2014 (eidas-regulation-910-2014), Dutch text as published in 2014, and the EUR-Lex consolidated Dutch text of 20 May 2024 including Regulation (EU) 2024/1183 (eidas-regulation-910-2014-consolidated-2024-05-20). The passages have no version ID and the registry records no effective dates; amendments after 20 May 2024, implementing acts and the application dates of the 2024 amendments were not verified.","Relevance for Flie: when a company relies on an external signing or timestamp provider, the provider's qualified status changes who must prove fault after an incident. Flie itself is not a trust service provider; whether a company running Flie offers a trust service to others was not assessed.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-05-20","evidenceIds":["e9","e10","e11"],"note":"Start of the present wording of art. 13(1) of Regulation (EU) No 910/2014, amended by Regulation (EU) 2024/1183. The date is that of the consolidated text; the commencement article of Regulation (EU) 2024/1183 itself is not archived. An earlier wording of the liability rule applied before that date."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fcef39cc-a70f-4e83-b34b-079b4e8e2d20

- inputSha256: `8354775b54a38628b29d488ac3112cba3364f6e6d8115de14620bb9174feead8`
- dependencyDigests: `{}`
- passages: eidas-regulation-910-2014/p-c7678a267165bbf31055485c (context), eidas-regulation-910-2014/p-9c780a2a76fcf35abbcd5193 (cited), eidas-regulation-910-2014/p-c593901c6c1263b5da8d0bdc (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-161dd191316140187eb30e2e (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-78fab9a7c0806617578c78c7 (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-a1ade3c3f134a14dc089273c (context), eidas-regulation-910-2014/p-25e3e334d7cb05121b8b3643 (context), eidas-regulation-910-2014/p-8353de584807cecbcddc9e77 (cited), eidas-regulation-910-2014/p-1cdf9548376012c1bcd6c415 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-6669363459f4dba858ecf99e (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-ee85d8ef94877a53fe881aef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fcef39cc-a70f-4e83-b34b-079b4e8e2d20","kind":"exception","title":"eIDAS is without prejudice to national or Union law on the formation and validity of contracts and on other legal or procedural form obligations, and in the 2024 consolidated wording also to sector-specific form requirements (Regulation (EU) No 910/2014 art. 2(3))","jurisdiction":"EU","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"eidas-regulation-910-2014","passageId":"p-9c780a2a76fcf35abbcd5193","quote":"Deze verordening doet geen afbreuk aan nationaal of Unierecht dat betrekking heeft op de totstandkoming en geldigheid van contracten of andere wettelijke of procedurele verplichtingen inzake vormvereisten."},{"id":"e2","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-78fab9a7c0806617578c78c7","quote":"Deze verordening doet geen afbreuk aan Unie- of nationaal recht dat betrekking heeft op de totstandkoming en geldigheid van contracten, andere wettelijke of procedurele vormverplichtingen dan wel sectorspecifieke vormvereisten."},{"id":"e3","sourceId":"eidas-regulation-910-2014","passageId":"p-9c780a2a76fcf35abbcd5193","quote":"Deze verordening is van toepassing op stelsels voor elektronische identificatie die zijn aangemeld door een lidstaat en op verleners van vertrouwensdiensten die in de Unie zijn gevestigd."},{"id":"e4","sourceId":"eidas-regulation-910-2014","passageId":"p-9c780a2a76fcf35abbcd5193","quote":"Deze verordening is niet van toepassing op de verlening van vertrouwensdiensten die uitsluitend in systemen die gesloten zijn als gevolg van nationaal recht of overeenkomsten tussen een welbepaalde groep deelnemers."},{"id":"e5","sourceId":"eidas-regulation-910-2014","passageId":"p-8353de584807cecbcddc9e77","quote":"Deze verordening is van toepassing vanaf 1 juli 2016, met uitzondering van onderstaande:"},{"id":"e6","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-6669363459f4dba858ecf99e","quote":"02014R0910 — NL — 20.05.2024 — 001.001"},{"id":"e7","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-6669363459f4dba858ecf99e","quote":"VERORDENING (EU) 2024/1183 VAN HET EUROPEES PARLEMENT EN DE RAAD van 11 april 2024"}],"actor":{"text":"Anyone who relies on the regulation's rules on electronic signatures, seals, timestamps, documents or registered delivery, such as a company that offers or accepts electronic sign-offs for work orders and site documents.","evidenceIds":["e3"]},"action":{"text":"Leaves unaffected national or Union law concerning the formation and validity of contracts or other legal or procedural obligations relating to form.","evidenceIds":["e1"]},"conditions":[{"text":"Scope article: the reservation operates within the regulation's scope (notified electronic identification schemes and trust service providers established in the Union, art. 2(1)), which does not extend to trust services provided exclusively within closed systems (art. 2(2)).","evidenceIds":["e3","e4"]},{"text":"Consolidated text of 20 May 2024 (as amended by Regulation (EU) 2024/1183): the reservation names Union or national law on the formation and validity of contracts, other legal or procedural form obligations and also sector-specific form requirements.","evidenceIds":["e2"]}],"timing":[{"text":"The regulation applies from 1 July 2016, with exceptions listed in art. 52(2) that do not concern art. 2; the date from which the 2024 wording of art. 2(3) applies is not archived and stays unknown.","evidenceIds":["e5"]}],"limitations":["Split in LR5 from lk-223bf4d6-3cd2-4cd0-bfc7-6005d2a498aa; passages: p-9c780a2a76fcf35abbcd5193, p-78fab9a7c0806617578c78c7, p-8353de584807cecbcddc9e77.","Sources: Regulation (EU) No 910/2014 (eidas-regulation-910-2014), Dutch text as published in 2014, and the EUR-Lex consolidated Dutch text of 20 May 2024 including Regulation (EU) 2024/1183 (eidas-regulation-910-2014-consolidated-2024-05-20). The consolidation is not authentic; Regulation (EU) 2024/1183 as published in the Official Journal, its entry-into-force and application dates, later amendments and implementing acts are not archived and stay unknown. The passages have no version ID and the registry records no effective dates.","The exceptions listed in art. 52(2) of the 2014 text (point a, passage p-1cdf9548376012c1bcd6c415: provisions applying from 17 September 2014; point b, passage p-64495f427df89b89be42ec30: arts. 7, 8(1)-(2), 9-11 and 12(1); point c: art. 6) do not name the paragraphs stated here.","Art. 2(4) of the consolidated text (the regulation is without prejudice to Regulation (EU) 2016/679, passage p-78fab9a7c0806617578c78c7) is a separate reservation and is context only here. The closed-system exclusion is in successor lk-3ef2926c-b350-46cc-ad02-8f6f0ebb6e0c. Proposition lk-06fbea06-e6de-4830-a49d-6fa645542488 (legal effect of electronic signatures, art. 25) also carries this reservation.","Flie does not issue qualified signatures, seals, timestamps or registered deliveries; a sign-off captured in Flie is at most a simple or advanced electronic signature or seal, depending on how it is made, and that classification was not assessed. Belgian Civil Code Book 8 and Code of Economic Law art. XII.15 determine when such a signature meets a statutory form requirement (see propositions lk-70f18cd8-da87-47a4-8275-6c86bba0512d and others on Book 8).","LR5 improvement 2026-12-16: split from the compound record lk-223bf4d6-3cd2-4cd0-bfc7-6005d2a498aa, which a blind Opus initial review (run-lr5-opus-w7-0279-a, package lp-0279a1ecb8d8b6cfd8d0f320) found joined the art. 2(2) closed-system exclusion and the separately amended art. 2(3) reservation under kind 'definition'; quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-223bf4d6-3cd2-4cd0-bfc7-6005d2a498aa","evidenceIds":["e1"],"note":"Atomic successor: art. 2(3) reservation for contract-formation, validity and form rules, in the 2014 and consolidated wording."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-05-20","evidenceIds":["e5","e6","e7"],"note":"Start of the present art. 2(3) of Regulation (EU) No 910/2014, which names sector-specific form requirements, as amended by Regulation (EU) 2024/1183. The date is that of the consolidated text; the commencement article of Regulation (EU) 2024/1183 itself is not archived. An earlier wording applied since 1 July 2016."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5a83f675-4851-4c11-aed6-c6a4abcb4245

- inputSha256: `a65e84971b39dd5043300fd82a5d13e7ff1a3f410d4b54a2dc0827ad99b75f65`
- dependencyDigests: `{"lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca": "451c62eaebfd6c4570465e3b283a67ffe5c0dcb54247d00ec9e434e61776a4df"}`
- passages: email-advertising-royal-decree-2003-04-04/p-b6a8293c03a3e6aae6091354 (context), email-advertising-royal-decree-2003-04-04/p-945a93915a0e24d5fe9c346b (cited), email-advertising-royal-decree-2003-04-04/p-861aea5805f23d9f547c7603 (context), email-advertising-royal-decree-2003-04-04/p-9f15dadf9f549047380c467b (context), email-advertising-royal-decree-2003-04-04/p-b152d3bf230e14506917cb99 (cited), email-advertising-royal-decree-2003-04-04/p-0332489df9b9a94ba03a563a (context), email-advertising-royal-decree-2003-04-04/p-159c1be156b3b7551430bdcf (cited), email-advertising-royal-decree-2003-04-04/p-496ba8c57f2e2c7ec0ad8d0b (context), economic-law-code-2013/p-de8b9c97e706f460659482d3 (context), economic-law-code-2013/p-0328e412d586d75d3085e1a5 (cited), economic-law-code-2013/p-bad31b9a2d3d16c2d9c6bc5b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a83f675-4851-4c11-aed6-c6a4abcb4245","kind":"exception","title":"Royal decree of 4 April 2003, art. 1, 2°: a service provider need not ask prior consent to send advertising by electronic mail to legal persons when the electronic contact details it uses for that purpose are impersonal","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-945a93915a0e24d5fe9c346b","quote":"is elke dienstverlener ervan vrijgesteld de voorafgaande toestemming te vragen om reclame per elektronische post te ontvangen :"},{"id":"e2","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-945a93915a0e24d5fe9c346b","quote":"bij rechtspersonen als de elektronische contactgegevens die hij met dat doel gebruikt onpersoonlijk zijn."},{"id":"e3","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-945a93915a0e24d5fe9c346b","quote":"onverminderd hetgeen bepaald is in artikel 2 van dit besluit"},{"id":"e4","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-945a93915a0e24d5fe9c346b","quote":"eerste lid van de wet van 11 maart 2003 betreffende bepaalde juridische aspecten van de diensten van de informatiemaatschappij"},{"id":"e5","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-b152d3bf230e14506917cb99","quote":"Inwerkingtreding : 28 mei 2003"},{"id":"e6","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-159c1be156b3b7551430bdcf","quote":"Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"kan de Koning voorzien in uitzonderingen op het verbod als bepaald in het eerste lid."},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"Bij het versturen van reclame per elektronische post zorgt de dienstverlener voor het volgende :"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"Bij het versturen van reclame per elektronische post is het verboden :"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>"}],"actor":{"text":"A service provider that sends advertising by electronic mail to legal persons, for example a construction company e-mailing other businesses.","evidenceIds":["e1","e2"]},"action":{"text":"Need not ask prior consent before sending advertising by electronic mail to legal persons when the electronic contact details it uses for that purpose are impersonal.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The electronic contact details used for the advertising are impersonal contact details of a legal person.","evidenceIds":["e2"]},{"text":"The exemption covers only asking prior consent: the per-message objection information and electronic means of Code art. XII.13, par. 2 and the sending prohibitions of par. 3 still apply to the messages it covers. The decree derogates from art. 14, par. 1, first paragraph of the Act of 11 March 2003, the predecessor of the par. 1 prohibition, under which the King may make exceptions.","evidenceIds":["e1","e4","e7","e8","e9"]}],"exceptions":[{"text":"Without prejudice to art. 2 of the decree: a person who has told the provider directly that it no longer wishes to receive its advertising by electronic mail must no longer receive it (separate proposition lk-fb432fc6-c99b-4f85-aaeb-7d0461593354).","evidenceIds":["e3"]}],"timing":[{"text":"The decree enters into force on the day of its publication in the Belgian Official Gazette; Justel gives 28 May 2003.","evidenceIds":["e6","e5"]}],"limitations":["Follow-up of batches P1-051 to P1-055 on 8 December 2026: the source was archived after those batches, so there is no research package; see docs/legal-knowledge/research-results/p1-051-055-followup.md.","Source: royal decree of 4 April 2003 regulating the sending of advertising by electronic mail (email-advertising-royal-decree-2003-04-04), Justel text with the report to the King and the Council of State opinion 35.077/1. The Justel page lists no amendments. The passages have no version ID; force on the research date was not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-word. Read the original article before relying on the wording.","Transitional rules: the decree was adopted under art. 14 of the Act of 11 March 2003, from whose art. 14, par. 1, first paragraph it derogates; Code of Economic Law Book XII (art. XII.13, par. 1, second paragraph, which empowers the King to make exceptions) replaced that article from 31 May 2014. The Act of 15 December 2013 and any transitional provision confirming the decree's continued effect under art. XII.13 are not archived, so its continued effect is unknown and was not verified.","The report to the King (p-2838eedf27730e3cd0555d29) explains, without being operative text, that addresses such as info@, contact@ or sales@ of a legal person are impersonal where the circumstances clearly show they belong to the legal person; that addresses a legal person gives its staff on its domain (for example first name and surname) are addresses of natural persons, whether used for professional or private purposes, so the exception does not cover them; that the products or services advertised must be meant for legal persons and not for natural persons; and that the sender must in any case prove it is exempt. The Council of State (opinion 35.077/1, p-6fc31de81a55008b2c398f27) asked that the staff-address distinction be written into the operative text, which the published article 1 does not do. These readings are explanatory; whether a court follows them was not researched.","Code art. XII.13, par. 4 places on the provider the burden of proving that advertising was requested (separate proposition lk-973f755b-4cb3-4152-bdb0-efc242572835); how it applies to advertising sent under this exemption is not settled by the text.","The customer exception of art. 1, 1° is a separate proposition (lk-7d95b2a1-8ba1-4ef1-98e1-3ab652d761e0); the prohibition it derogates from is lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca.","The overlap with the GDPR and the Data Protection Authority's guidance was not researched.","For Flie: a business-mailing feature, if ever built, would need to mark whether each address is an impersonal address of a legal person; that judgement is the company's. This is an interpretation.","LR5 improvement 2026-12-16 (Opus): split from lk-f3627c82-e3b5-4131-a008-7463bb6a3346, which two blind Opus initial reviews (run-lr5-opus-w7-01ed-a and -b, package lp-01ed28393ed2074e575c474c) found joined two alternative exceptions with distinct triggers; this record states the legal-person exception of art. 1, 2° only. The readings of the report to the King (staff addresses, products meant for legal persons, proof of exemption, SMS) moved from conditions to limitations; the transitional position and the remaining duties of art. XII.13, par. 2 and 3 are stated. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f3627c82-e3b5-4131-a008-7463bb6a3346","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived texts."},{"type":"EXCEPTION_TO","target":"lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca","evidenceIds":["e1","e7"],"note":"Exempts from the prior-consent prohibition of art. XII.13, par. 1, under the King's power in its second paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e10"],"note":"Article XII.13 of the Economic Law Code was inserted from 31 May 2014 (Act of 15 December 2013, article 3). The Royal Decree of 4 April 2003 with the exemptions applied from 28 May 2003 under the earlier law."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7d95b2a1-8ba1-4ef1-98e1-3ab652d761e0

- inputSha256: `7f668dfb66ab182661e4be9be874bb54b0fad24bdc97bbf5525720fa3f175058`
- dependencyDigests: `{"lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca": "451c62eaebfd6c4570465e3b283a67ffe5c0dcb54247d00ec9e434e61776a4df"}`
- passages: email-advertising-royal-decree-2003-04-04/p-b6a8293c03a3e6aae6091354 (context), email-advertising-royal-decree-2003-04-04/p-945a93915a0e24d5fe9c346b (cited), email-advertising-royal-decree-2003-04-04/p-861aea5805f23d9f547c7603 (context), email-advertising-royal-decree-2003-04-04/p-9f15dadf9f549047380c467b (context), email-advertising-royal-decree-2003-04-04/p-b152d3bf230e14506917cb99 (cited), email-advertising-royal-decree-2003-04-04/p-0332489df9b9a94ba03a563a (context), email-advertising-royal-decree-2003-04-04/p-159c1be156b3b7551430bdcf (cited), email-advertising-royal-decree-2003-04-04/p-496ba8c57f2e2c7ec0ad8d0b (context), economic-law-code-2013/p-de8b9c97e706f460659482d3 (context), economic-law-code-2013/p-0328e412d586d75d3085e1a5 (cited), economic-law-code-2013/p-bad31b9a2d3d16c2d9c6bc5b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7d95b2a1-8ba1-4ef1-98e1-3ab652d761e0","kind":"exception","title":"Royal decree of 4 April 2003, art. 1, 1°: a service provider need not ask prior consent to send advertising by electronic mail to its own customers, natural or legal persons, if it obtained their electronic contact details directly in the context of the sale of a product or service in compliance with privacy law, uses them only for similar products or services it supplies itself, and offered them, when collecting the details, a free and easy way to object","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-945a93915a0e24d5fe9c346b","quote":"is elke dienstverlener ervan vrijgesteld de voorafgaande toestemming te vragen om reclame per elektronische post te ontvangen :"},{"id":"e2","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-945a93915a0e24d5fe9c346b","quote":"bij zijn klanten, natuurlijke of rechtspersonen, indien elk van de volgende voorwaarden vervuld is :"},{"id":"e3","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-945a93915a0e24d5fe9c346b","quote":"hij heeft rechtstreeks hun elektronische contactgegevens verkregen in het kader van de verkoop van een product of een dienst, mits de wettelijke en reglementaire voorwaarden betreffende de bescherming van de private levenssfeer nageleefd zijn;"},{"id":"e4","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-945a93915a0e24d5fe9c346b","quote":"hij gebruikt de beschouwde elektronische contactgegevens uitsluitend voor gelijkaardige producten of diensten die hijzelf levert;"},{"id":"e5","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-945a93915a0e24d5fe9c346b","quote":"hij geeft aan de klanten, op het ogenblik waarop hun elektronische contactgegevens worden verzameld, de mogelijkheid om zich kosteloos en op gemakkelijke wijze tegen de uitbating te verzetten."},{"id":"e6","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-945a93915a0e24d5fe9c346b","quote":"onverminderd hetgeen bepaald is in artikel 2 van dit besluit"},{"id":"e7","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-945a93915a0e24d5fe9c346b","quote":"eerste lid van de wet van 11 maart 2003 betreffende bepaalde juridische aspecten van de diensten van de informatiemaatschappij"},{"id":"e8","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-b152d3bf230e14506917cb99","quote":"Inwerkingtreding : 28 mei 2003"},{"id":"e9","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-159c1be156b3b7551430bdcf","quote":"Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"kan de Koning voorzien in uitzonderingen op het verbod als bepaald in het eerste lid."},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"Bij het versturen van reclame per elektronische post zorgt de dienstverlener voor het volgende :"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"Bij het versturen van reclame per elektronische post is het verboden :"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>"}],"actor":{"text":"A service provider that sends advertising by electronic mail to its own customers, for example a construction company e-mailing past clients.","evidenceIds":["e1","e2"]},"action":{"text":"Need not ask prior consent before sending advertising by electronic mail to its customers, natural or legal persons, when each of the following conditions is met.","evidenceIds":["e1","e2"]},"conditions":[{"text":"All conditions together: (a) the provider obtained the customers' electronic contact details directly in the context of the sale of a product or service, in compliance with the statutory and regulatory privacy rules; (b) it uses those details only for similar products or services it supplies itself; (c) when collecting the details, it gave the customers the possibility to object to their use free of charge and in an easy way.","evidenceIds":["e2","e3","e4","e5"]},{"text":"The exemption covers only asking prior consent: the per-message objection information and electronic means of Code art. XII.13, par. 2 and the sending prohibitions of par. 3 still apply to the messages it covers. The decree derogates from art. 14, par. 1, first paragraph of the Act of 11 March 2003, the predecessor of the par. 1 prohibition, under which the King may make exceptions.","evidenceIds":["e1","e7","e10","e11","e12"]}],"exceptions":[{"text":"Without prejudice to art. 2 of the decree: a person who has told the provider directly that it no longer wishes to receive its advertising by electronic mail must no longer receive it (separate proposition lk-fb432fc6-c99b-4f85-aaeb-7d0461593354).","evidenceIds":["e6"]}],"timing":[{"text":"The decree enters into force on the day of its publication in the Belgian Official Gazette; Justel gives 28 May 2003.","evidenceIds":["e9","e8"]}],"limitations":["Follow-up of batches P1-051 to P1-055 on 8 December 2026: the source was archived after those batches, so there is no research package; see docs/legal-knowledge/research-results/p1-051-055-followup.md.","Source: royal decree of 4 April 2003 regulating the sending of advertising by electronic mail (email-advertising-royal-decree-2003-04-04), Justel text with the report to the King and the Council of State opinion 35.077/1. The Justel page lists no amendments. The passages have no version ID; force on the research date was not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-word. Read the original article before relying on the wording.","Transitional rules: the decree was adopted under art. 14 of the Act of 11 March 2003, from whose art. 14, par. 1, first paragraph it derogates; Code of Economic Law Book XII (art. XII.13, par. 1, second paragraph, which empowers the King to make exceptions) replaced that article from 31 May 2014. The Act of 15 December 2013 and any transitional provision confirming the decree's continued effect under art. XII.13 are not archived, so its continued effect is unknown and was not verified.","The report to the King (p-2838eedf27730e3cd0555d29) explains, without being operative text, that the conditions are cumulative and apply to persons with whom the provider already had a contractual link; that companies of the same group (subsidiaries, sister or parent companies) are third parties to which the details may not be passed for advertising without consent; that products or services of the same category count as similar, the finer questions being left to case law; and that the objection at collection may take the form of a box to tick. It also reads 'electronic contact details' broadly (including a mobile phone number) and electronic mail as covering SMS, which the binding definition in Code art. I.18, 2° supports on its wording.","The legal-person exception of art. 1, 2° is a separate proposition (lk-5a83f675-4851-4c11-aed6-c6a4abcb4245); the prohibition it derogates from is lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca.","The overlap with the GDPR and the Data Protection Authority's guidance was not researched.","For Flie: a customer-mailing feature, if ever built, would need to record for each address how it was obtained (directly at a sale or otherwise), whether an objection was offered at collection, and any later objection; whether a message is advertising and whether products are similar is the company's decision. This is an interpretation.","LR5 improvement 2026-12-16 (Opus): split from lk-f3627c82-e3b5-4131-a008-7463bb6a3346, which two blind Opus initial reviews (run-lr5-opus-w7-01ed-a and -b, package lp-01ed28393ed2074e575c474c) found joined two alternative exceptions with distinct triggers; this record states the customer exception of art. 1, 1° only. The readings of the report to the King moved from conditions to limitations; the transitional position and the remaining duties of art. XII.13, par. 2 and 3 are stated. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f3627c82-e3b5-4131-a008-7463bb6a3346","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Atomic successor of the compound original, from the same archived texts."},{"type":"EXCEPTION_TO","target":"lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca","evidenceIds":["e1","e10"],"note":"Exempts from the prior-consent prohibition of art. XII.13, par. 1, under the King's power in its second paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e13"],"note":"Article XII.13 of the Economic Law Code was inserted from 31 May 2014 (Act of 15 December 2013, article 3). The Royal Decree of 4 April 2003 with the exemptions applied from 28 May 2003 under the earlier law."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fb432fc6-c99b-4f85-aaeb-7d0461593354

- inputSha256: `6b68542fcbca9fdcbe9193d9407edefd0a76c4083d596eadc573978b3cd57830`
- dependencyDigests: `{}`
- passages: email-advertising-royal-decree-2003-04-04/p-945a93915a0e24d5fe9c346b (context), email-advertising-royal-decree-2003-04-04/p-861aea5805f23d9f547c7603 (cited), email-advertising-royal-decree-2003-04-04/p-159c1be156b3b7551430bdcf (context), email-advertising-royal-decree-2003-04-04/p-2838eedf27730e3cd0555d29 (context), email-advertising-royal-decree-2003-04-04/p-f22688c3f959cf6210d9d170 (cited), email-advertising-royal-decree-2003-04-04/p-9e6aa6f375ec6e2e0401accf (context), email-advertising-royal-decree-2003-04-04/p-9f15dadf9f549047380c467b (context), email-advertising-royal-decree-2003-04-04/p-b152d3bf230e14506917cb99 (cited), email-advertising-royal-decree-2003-04-04/p-0332489df9b9a94ba03a563a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fb432fc6-c99b-4f85-aaeb-7d0461593354","kind":"obligation","title":"Anyone may tell a sender, free and without reasons, that they no longer want e-mail advertising; the sender must acknowledge by e-mail within a reasonable time, honour the objection and update its lists (royal decree of 4 April 2003, art. 2)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-861aea5805f23d9f547c7603","quote":"Ieder persoon kan rechtstreeks aan een bepaalde dienstverlener zonder kosten en zonder een reden op te geven, zijn wil kenbaar maken om van hem geen reclame per elektronische post meer te ontvangen."},{"id":"e2","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-861aea5805f23d9f547c7603","quote":"De dienstverlener is ertoe verplicht :"},{"id":"e3","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-861aea5805f23d9f547c7603","quote":"binnen een redelijke termijn per elektronische post een ontvangstbewijs te geven dat aan de betrokken persoon de registratie van zijn aanvraag bevestigt;"},{"id":"e4","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-861aea5805f23d9f547c7603","quote":"binnen een redelijke termijn de nodige maatregelen te nemen om de wil van deze persoon na te leven;"},{"id":"e5","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-861aea5805f23d9f547c7603","quote":"lijsten bij te werken met personen die hun wil kenbaar gemaakt hebben om van hem geen reclame per elektronische post te ontvangen."},{"id":"e6","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-f22688c3f959cf6210d9d170","quote":"Het is duidelijk dat dit laatste elektronisch bericht geenszins promotioneel mag zijn."},{"id":"e7","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-f22688c3f959cf6210d9d170","quote":"De dienstverlener mag aan de betrokkene geen motivering of geen kostenvergoeding vragen."},{"id":"e8","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-f22688c3f959cf6210d9d170","quote":"dan mag deze dienstverlener deze gegevens aan niemand meer doorgeven na de notificatie."},{"id":"e9","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-b152d3bf230e14506917cb99","quote":"Inwerkingtreding : 28 mei 2003"}],"actor":{"text":"A service provider (any undertaking) that sends advertising by e-mail and receives a person’s objection directly.","evidenceIds":["e1","e2"]},"action":{"text":"Within a reasonable time, sends the person an e-mail acknowledgement confirming that the request was registered, takes the measures needed to respect it and updates its lists of persons who do not want its e-mail advertising.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Any person, natural or legal, may object directly to a given provider, free of charge and without giving reasons.","evidenceIds":["e1","e7"]},{"text":"According to the report to the King, the acknowledgement must not be promotional, and a provider that had permission to pass the details to third parties may no longer pass them on after the objection.","evidenceIds":["e6","e8"]}],"timing":[{"text":"“Within a reasonable time” for both the acknowledgement and the measures; no number of days is set. In force from 28 May 2003.","evidenceIds":["e3","e4","e9"]}],"limitations":["Follow-up of batches P1-051 to P1-055 on 8 December 2026: the source was archived after those batches, so there is no research package; see docs/legal-knowledge/research-results/p1-051-055-followup.md.","Source: royal decree of 4 April 2003 regulating the sending of advertising by electronic mail (email-advertising-royal-decree-2003-04-04), Justel text with the report to the King and the Council of State opinion. The Justel page lists no amendments. The passages have no version ID; force on the research date (8 December 2026) was not verified against the Belgian Official Gazette. The decree cites art. 14 of the Act of 11 March 2003, which Code of Economic Law Book XII (art. XII.13) replaced; no transitional provision confirming the decree’s continued effect was read.","The extracted Justel text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-phrase. Read the original before relying on the wording.","The report to the King explains the decree but is not its operative text. What is a reasonable time depends, according to the report, on technique and usage; no deadline is stated.","For Flie: if a customer-mailing feature were ever built, an objection would need an automatic, non-promotional acknowledgement e-mail and a suppression list that also blocks passing the address to others. This is an interpretation.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-05-28","evidenceIds":["e9"],"note":"The official header of the Royal Decree of 4 April 2003 on advertising by e-mail gives 28 May 2003 as its start. The archived articles relied on carry no later amendment note for the rule stated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2cfff338-7a51-4521-bad5-fc154b2d8825

- inputSha256: `acb3c3485982380c730a1590ab1eaba95fc6f87939b3847363d37d0bf3dac020`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (context), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (cited), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (context), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (cited), rva-communications-royal-decree-2011/p-4898a6b9595ce88a1bdb7642 (cited), rva-communications-royal-decree-2011/p-0eddaaf67c2a9466f937f0ee (context), rva-infoblad-e29-construction-bad-weather/p-ef02f57890546e6dcefb4705 (context), rva-infoblad-e29-construction-bad-weather/p-7b8aa990b25ee391b40ffc84 (cited), rva-infoblad-e29-construction-bad-weather/p-261c31e387d350cf8f35fb0d (context), rva-infoblad-e29-construction-bad-weather/p-cbfe27826863c9761db862fc (context), rva-infoblad-e29-construction-bad-weather/p-497d9c520481d2ddae055b14 (cited), rva-infoblad-e29-construction-bad-weather/p-b2db6785ed14161a2e26feb6 (context), rva-temporary-unemployment-electronic-communication/p-eafef34c59b4076e9712c491 (context), rva-temporary-unemployment-electronic-communication/p-7a4cc34a52d574f644e79f51 (cited), rva-temporary-unemployment-electronic-communication/p-96d91d7f23590f907fd8068e (cited), rva-temporary-unemployment-electronic-communication/p-5a1e5dc2b3996a89d0b84e31 (cited), rva-temporary-unemployment-electronic-communication/p-9b28b09a7b7649dae4b80ae2 (cited), rva-temporary-unemployment-electronic-communication/p-6dd9e315468013acf0b11661 (context), rva-communications-royal-decree-2011/p-f76744394b2b52d6650bacea (context), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-2cfff338-7a51-4521-bad5-fc154b2d8825","kind":"obligation","title":"Employment Contracts Act art. 50, third paragraph, and royal decree of 14 November 2011, arts. 2 and 3: the monthly bad-weather communication is made electronically through the electronic address and form fixed by the RVA management committee, with an electronic acknowledgement bearing a unique communication number; a registered letter or fax to the unemployment office of the place where the undertaking is established may replace it in three cases","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e2","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"wordt verricht gebruik makend van het daartoe door het beheerscomit"},{"id":"e3","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"De mededeling op elektronische wijze gebeurt door het invullen van een elektronisch formulier."},{"id":"e4","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer dat gebruikt kan worden om ten aanzien van de instellingen bevoegd voor werkloosheidsverzekering aan te tonen dat de mededeling voor de betreffende werknemer werd verricht."},{"id":"e5","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"mogen worden vervangen door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen"},{"id":"e6","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"het betreft de eerste mededeling ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst."},{"id":"e7","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"Voor de toepassing van deze voorwaarde wordt geen rekening gehouden met de mededelingen die werden verstuurd buiten de periode van 24 maanden, gerekend van datum tot datum, voorafgaand aan het tijdstip van de nieuwe mededeling"},{"id":"e8","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"de mededeling gebeurt in een periode van vrijstelling van mededeling op elektronische wijze, toegekend door de directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is."},{"id":"e9","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"De directeur kent de vrijstelling toe voor een periode van 24 maanden indien de werkgever aantoont dat hij niet over de nodige ge"},{"id":"e10","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"de mededeling kan ingevolge technische problemen, waarvan het bewijs wordt toegevoegd in het ter post aangetekend schrijven betreffende de mededeling, niet via elektronische weg worden verricht."},{"id":"e11","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"wordt een faxbericht gelijkgesteld met een ter post aangetekende brief."},{"id":"e12","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"moet de mededeling bij een ter post aangetekende brief melding maken van de naam van de werkgever, zijn adres en zijn ondernemingsnummer."},{"id":"e13","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-7b8aa990b25ee391b40ffc84","quote":"U of uw sociaal secretariaat (als uw mandataris)."},{"id":"e14","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-497d9c520481d2ddae055b14","quote":"De mededeling moet elektronisch gebeuren:"},{"id":"e15","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-497d9c520481d2ddae055b14","quote":"via de portaalsite van de sociale zekerheid (tijdelijke werkloosheid);"},{"id":"e16","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-497d9c520481d2ddae055b14","quote":"Meer informatie over de elektronische mededelingen en de mogelijke uitzonderingen op de verzending van elektronische mededelingen vindt u in infoblad E53."},{"id":"e17","sourceId":"rva-temporary-unemployment-electronic-communication","passageId":"p-7a4cc34a52d574f644e79f51","quote":"Mededelingen tijdelijke werkloosheid aan de RVA moeten elektronisch gebeuren1, behalve als u zich in een van de situaties bevindt waarvoor een uitzondering geldt"},{"id":"e18","sourceId":"rva-temporary-unemployment-electronic-communication","passageId":"p-96d91d7f23590f907fd8068e","quote":"De werkgevers en de sociaal secretariaten kunnen hun mededelingen aan de RVA niet alleen via de portaalsite van de sociale zekerheid doen, maar ook via batch (gestructureerde elektronische berichten)."},{"id":"e19","sourceId":"rva-temporary-unemployment-electronic-communication","passageId":"p-5a1e5dc2b3996a89d0b84e31","quote":"U ontvangt voor elke elektronische mededeling een elektronische bevestiging en een uniek ticketnummer"},{"id":"e20","sourceId":"rva-temporary-unemployment-electronic-communication","passageId":"p-9b28b09a7b7649dae4b80ae2","quote":"In de volgende drie gevallen mag u de elektronische mededeling vervangen door een aangetekende brief"},{"id":"e21","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"(2)<KB 2014-02-03/20, art. 2, 003; Inwerkingtreding : 23-03-2014>"}],"actor":{"text":"Employer that must communicate the first day of actual bad-weather suspension to the RVA under art. 50, third paragraph, of the Act of 3 July 1978.","evidenceIds":["e1"]},"action":{"text":"Makes the communication electronically, using the electronic address and the identification procedure fixed by the RVA management committee and completing the electronic form whose content that committee sets.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The employer receives for each electronic communication an electronic acknowledgement stating the date of the communication, its content and a unique communication number that can be used to show the unemployment institutions that the communication was made for the worker concerned.","evidenceIds":["e4"]},{"text":"RVA guidance E29 and E53 (not law): the communication is made through the social-security portal or by batch (structured electronic messages), by the employer or its social secretariat as mandatary; E53 calls the acknowledgement an electronic confirmation with a unique ticket number.","evidenceIds":["e15","e18","e13","e14","e17","e19"]}],"exceptions":[{"text":"A registered letter to the unemployment office of the place where the undertaking is established may replace the electronic communication: (1) for the first communication following a suspension of the contract, ignoring communications sent more than 24 months, counted from date to date, before the new one; (2) during an exemption from electronic communication granted by the director of that office, for 24 months, where the employer shows it lacks the computerised means (renewable on a new request); (3) where technical problems prevent electronic communication, with proof enclosed in the registered letter. The letter also states the employer's name, address and enterprise number; a fax counts as a registered letter.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12"]},{"text":"RVA guidance E29 and E53 (not law) refer to these exceptions.","evidenceIds":["e16","e20"]}],"timing":[{"text":"In each calendar month, immediately; the moments are set by art. 1bis of the royal decree of 14 November 2011 (lk-b9698699-68c1-4f00-9d7c-fccdad640d62).","evidenceIds":["e1"]}],"limitations":["Split in LR5 from lk-1e9523d1-4694-455c-a232-b6ab3d90b8b3; passages: p-14098c14dd502a9c0e98ccc2 (Act art. 50), p-3f6f20f1d4d1cabc6038cdb5 and p-4898a6b9595ce88a1bdb7642 (royal decree of 14 November 2011, arts. 2 and 3), p-497d9c520481d2ddae055b14 and p-7b8aa990b25ee391b40ffc84 (leaflet E29), p-96d91d7f23590f907fd8068e, p-5a1e5dc2b3996a89d0b84e31 and p-9b28b09a7b7649dae4b80ae2 (page E53).","Sources: Act of 3 July 1978, archived Justel consolidated text (employment-contracts-act-1978); royal decree of 14 November 2011 (rva-communications-royal-decree-2011, Justel consolidation whose last recorded amendment dates from 2016). Passages have no version ID; amendments after the archived copies were not verified. The extraction renders the section sign, the degree sign and some accented letters as U+FFFD, so some quotes stop before them. RVA information sheet E29 (rva-infoblad-e29-construction-bad-weather, archive title: update of 16 June 2026) and RVA page E53 (rva-temporary-unemployment-electronic-communication, update of 20 September 2024) are administrative guidance (INSTRUCTION), not law.","The decree names the employer as the person identified and authenticated; that a social secretariat may make the communication as mandatary is stated in the guidance and was not traced to a binding text read for this record. Who communicates for agency workers is recorded in lk-d1f728f0-da12-4725-82bb-07e0645daa61 (guidance).","Overlap: lk-5faf40a4-f323-467b-9632-b78afd09f78b (art. 2) and lk-c7485b53-e114-4f85-a32a-6d1af727f898 (art. 3) record the decree's articles for all communications; this record applies them to the bad-weather communication.","For Flie: Flie may at most prepare the data; it must not claim a communication succeeded without the RVA's acknowledgement with its unique communication number.","LR5 improvement 2026-12-16: split from lk-1e9523d1-4694-455c-a232-b6ab3d90b8b3 after two blind Opus initial reviews (run-lr5-opus-w14-db35-a and -b, package lp-db35dd2f880d411c849b77b4) found it bundled independently amendable formalities and led with guidance although the binding channel rules are archived. This record states the electronic channel, the acknowledgement and the three registered-letter cases from art. 50, third paragraph, and the royal decree of 14 November 2011, arts. 2 and 3.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-1e9523d1-4694-455c-a232-b6ab3d90b8b3","evidenceIds":["e1"],"note":"Atomic successor: the electronic channel of the monthly bad-weather communication and its registered-letter exceptions."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-03-23","evidenceIds":["e21"],"note":"Art. 1bis of the royal decree of 14 November 2011 on RVA communications, which sets the moments the record relies on, stands in its current wording since 23 March 2014 (royal decree of 3 February 2014, art. 2). Arts. 2 and 3 are older for the parts used here. The RVA guidance quoted with it is undated and does not set this date. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-676e6a33-8214-49d1-9862-c32ffbc7903c

- inputSha256: `da1ba8f08554511321d26528c116b9d79e999f1a17aa937e4dea75fa8e49db1e`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (context), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (cited), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), rva-communications-royal-decree-2011/p-f76744394b2b52d6650bacea (context), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (cited), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (context), normal-wage-bad-weather-royal-decree-1999-05-03/p-35347c55252aeb07af5a9e2c (context), normal-wage-bad-weather-royal-decree-1999-05-03/p-8299b4540343c7ce4c2921ec (cited), normal-wage-bad-weather-royal-decree-1999-05-03/p-f9a720149dbb3562e262ba60 (context), rva-infoblad-e29-construction-bad-weather/p-e076038a353ee8d1ba96128b (context), rva-infoblad-e29-construction-bad-weather/p-5b650332081dddd908632581 (cited), rva-infoblad-e29-construction-bad-weather/p-2ffb5255801e443eb5c5b9d8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-676e6a33-8214-49d1-9862-c32ffbc7903c","kind":"financial","title":"Bad weather: an employer that does not make the monthly RVA communication owes normal wage for the days of actual suspension, and after a late communication only for the period preceding it (Employment Contracts Act art. 50, last paragraph; royal decree of 3 May 1999: seven days' normal wage, then capped); RVA practice on the accepted start date","actor":{"text":"Employer that does not make, or makes late, the monthly communication of the first day of actual suspension for bad weather (Employment Contracts Act of 3 July 1978, art. 50, third paragraph).","evidenceIds":["e7","e5"]},"action":{"text":"Must pay the worker's normal wage for the days on which the contract is actually suspended for bad weather; where the communication was made late, this duty applies only for the period preceding the communication (art. 50, last paragraph).","evidenceIds":["e5","e6"]},"conditions":[{"text":"The communication is due on the first day of actual suspension for bad weather in the calendar month or the following working day (royal decree of 14 November 2011, art. 1bis); a communication after that is late. RVA guidance (E29) phrases this as: late if made more than 1 working day after the first effective unemployment day.","evidenceIds":["e8","e1"]},{"text":"RVA guidance (E29, not law): the RVA accepts the unemployment from the working day before the day the late communication was sent, and the employer pays wage from the first day of actual suspension up to the day before that accepted start. This can end the wage period one working day earlier than the Act's 'period preceding the communication'; the Act prevails.","evidenceIds":["e2","e3","e6"]}],"quantities":[{"text":"Normal wage within the meaning of art. 56 of the Act for seven days from the first day of actual suspension; for the following days of actual suspension, that normal wage capped at the wage ceiling used to calculate unemployment benefits (royal decree of 3 May 1999, art. 1, in force from 1 January 1999). RVA guidance (E29) refers to leaflet T66 for the ceiling.","evidenceIds":["e9","e10","e4"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section and degree signs and some accented letters with U+FFFD, so quotes stop before them.","Royal decree of 14 November 2011 (rva-communications-royal-decree-2011) read in the archived Justel consolidation with text updates to 20 July 2016; art. 1bis was inserted by the royal decree of 20 September 2012 (in force 1 October 2012) and replaced by the royal decree of 3 February 2014 (in force 23 March 2014). Later amendments, if any, were not verified.","Royal decree of 3 May 1999 fixing the normal wage for art. 50, last paragraph (normal-wage-bad-weather-royal-decree-1999-05-03) read in the archive; it entered into force on 1 January 1999 (art. 2). The amount of the ceiling is not stated here.","The leaflet's worked example (Monday sending for a period starting the previous Wednesday, accepted from Friday) is RVA practice. The difference between the RVA's accepted start date and the Act's wording changes no Flie behaviour (Flie computes no wage), so under D-047877e9 it is recorded here as documentation only; the Act in force is the default.","RVA information sheet E29 (rva-infoblad-e29-construction-bad-weather, update of 16 June 2026) is administrative guidance (INSTRUCTION): it is cited only for the RVA's practice and examples, never as law; the binding texts cited lead and prevail.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w14-883a-a and -b, package lp-883a22178c7de68e96c5cc05) found the action stated RVA practice as the employer's duty although art. 50, last paragraph, reads differently, and that the seven-day rule is binding in the royal decree of 3 May 1999. Rebuilt on art. 50 (third and last paragraphs), art. 1bis of the royal decree of 14 November 2011 and art. 1 of the royal decree of 3 May 1999; the RVA's acceptance date stays labelled as guidance; the second-reader note is folded into this change.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist."],"jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e8","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst wegens het slechte weder in elke kalendermaand of de werkdag die daarop volgt"},{"id":"e9","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-8299b4540343c7ce4c2921ec","quote":"tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 50 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;"},{"id":"e10","sourceId":"normal-wage-bad-weather-royal-decree-1999-05-03","passageId":"p-8299b4540343c7ce4c2921ec","quote":"het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen."},{"id":"e1","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-5b650332081dddd908632581","quote":"Een mededeling wordt als te laat beschouwd als ze meer dan 1 werkdag na de eerste effectieve werkloosheidsdag is gedaan."},{"id":"e2","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-5b650332081dddd908632581","quote":"Als u de maandelijkse mededeling van de eerste effectieve werkloosheidsdag te laat verstuurt, aanvaardt de RVA de tijdelijke werkloosheid vanaf de werkdag voor de dag van verzending van de laattijdige mededeling."},{"id":"e3","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-5b650332081dddd908632581","quote":"In dat geval moet u loon betalen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst tot en met de dag die voorafgaat aan de startdatum van de tijdelijke werkloosheid die de RVA heeft aanvaard."},{"id":"e4","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-5b650332081dddd908632581","quote":"Voor de eerste 7 dagen is dat het normale loon. Voor de dagen van werkloosheid die erop volgen, is dat een begrensd loon (plafond dat geldt voor de berekening van de werkloosheidsuitkeringen - zie infoblad T66)."},{"id":"e11","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"(2)<KB 2014-02-03/20, art. 2, 003; Inwerkingtreding : 23-03-2014>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-03-23","evidenceIds":["e11"],"note":"Start of the latest amendment that Justel shows in the cited article of the royal decree on communications to the RVA, the latest start among the binding texts of this record. The wage duty in art. 50 of the Act of 3 July 1978 is older. The RVA leaflet E29 is guidance and has no start date for the practice it describes."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-72bdc899-757e-42dc-acfe-8dafe5f8f375

- inputSha256: `383ec75399ca3d6a601fd4d69ce9dcd8107a4654ab242b0f639a277d3ad7c247`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (context), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (cited), employment-contracts-act-1978/p-9de24ea6979143c8b227761a (context), rva-infoblad-e29-construction-bad-weather/p-14a9959fb7eb3282c9fff514 (context), rva-infoblad-e29-construction-bad-weather/p-5aafbe7c4992e3984758d13d (cited), rva-infoblad-e29-construction-bad-weather/p-5cf60ef4f2ddbcda23b67295 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72bdc899-757e-42dc-acfe-8dafe5f8f375","kind":"obligation","title":"Suspension for bad weather (and under arts. 49 and 51) is possible only once the worker has been granted all full days of compensatory rest due, and is postponed while hours exceed the average weekly working time under a flexible regime (Employment Contracts Act art. 51bis)","actor":{"text":"Employer that suspends a worker's contract under art. 49, 50 or 51 of the Employment Contracts Act of 3 July 1978, including bad-weather temporary unemployment.","evidenceIds":["e6"]},"action":{"text":"May suspend the contract under arts. 49, 50 and 51 only once the worker has been granted all full days of compensatory rest due under arts. 16 and 26bis of the Labour Act of 16 March 1971 and art. 11 of the Public Holidays Act of 4 January 1974. RVA guidance (E29) states the same as: the worker must first exhaust fully acquired compensatory rest days (after Sunday or public-holiday work or overtime), which may not be declared as unemployment.","evidenceIds":["e6","e7","e1"]},"conditions":[{"text":"Where art. 20bis of the Labour Act (flexible working-time regime) applies, the suspension must also be postponed as long as the worker's performance exceeds the average weekly working time over the period before the suspension; the employer may grant full rest days to respect that average (art. 51bis, second and third paragraphs). RVA guidance (E29) phrases this as full days of compensatory rest granted for exceeding working time under flexible arrangements.","evidenceIds":["e8","e9","e2"]}],"exceptions":[{"text":"Compensatory rest of less than a full day need not be exhausted first: art. 51bis speaks only of full days ('volledige dagen'), and RVA guidance (E29) says so expressly.","evidenceIds":["e6","e3","e4"]},{"text":"RVA guidance only (E29, not in art. 51bis): compensatory rest, collectively fixed or not, granted for working-time reduction need not be exhausted first.","evidenceIds":["e3","e5"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section and degree signs and some accented letters with U+FFFD, so quotes stop before them.","Art. 51bis was inserted by royal decree no. 225 of 7 December 1983 and amended by the Acts of 22 January 1985 and 22 April 2003 (public-sector rest days, in force 13 May 2003); the Labour Act of 16 March 1971 and the Public Holidays Act of 4 January 1974 were not re-read for this record.","Relevant if Flie tracks overtime or compensatory rest balances: any warning must be advisory for the office, not a block. Record lk-c158fddb-cc9f-4ff8-8615-b082d706c479 states art. 51bis as a prerequisite of art. 50.","RVA information sheet E29 (rva-infoblad-e29-construction-bad-weather, update of 16 June 2026) is administrative guidance (INSTRUCTION): it is cited only for the RVA's practice and examples, never as law; the binding texts cited lead and prevail.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w14-883a-a and -b, package lp-883a22178c7de68e96c5cc05) found that art. 51bis is archived but the record rested on leaflet E29 and framed the rule as a worker duty. Rebuilt with art. 51bis (all paragraphs) leading, as a condition on the employer's suspension, with the postponement rule in the Act's terms; the working-time-reduction exemption stays labelled as guidance; stale notes that art. 51bis or the statute was not read are removed.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist."],"jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven."},{"id":"e1","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-5aafbe7c4992e3984758d13d","quote":"De volledig verworven inhaalrustdagen waarop de werknemer recht heeft na arbeid op een zondag of een feestdag of na het presteren van overuren. De werknemer moet eerst die dagen inhaalrust uitputten vooraleer die tijdelijk werkloos gesteld kan worden wegens slecht weer (artikel 51 bis van de wet op de arbeidsovereenkomsten)."},{"id":"e2","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-5aafbe7c4992e3984758d13d","quote":"Dat geldt ook voor volledige dagen inhaalrust die worden toegekend omdat de arbeidsduur werd overschreden bij flexibele werkregelingen."},{"id":"e3","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-5aafbe7c4992e3984758d13d","quote":"De volgende dagen inhaalrust hoeven niet eerst te worden uitgeput:"},{"id":"e4","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-5aafbe7c4992e3984758d13d","quote":"inhaalrust die niet minstens een volledige dag bedraagt;"},{"id":"e5","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-5aafbe7c4992e3984758d13d","quote":"inhaalrust – al dan niet collectief vastgelegd – toegekend in het kader van arbeidsduurvermindering."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-1480a7883b2375ca735b67a7","quote":"<W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-05-13","evidenceIds":["e10"],"note":"Start of the latest amendment that Justel shows in the quoted article of the Act of 3 July 1978. That amendment concerns words for the public sector, so the rule may have applied earlier in the private sector. The RVA leaflet E29 is guidance and has no start date for the practice it describes."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-77a585db-2929-49bd-b54a-4e1c55d2857a

- inputSha256: `f5213ba64709342c1d22075c2c4f78bf7c9552a4f441dba17c35c8cb7f547bad`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (context), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (context), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (cited), rva-communications-royal-decree-2011/p-4898a6b9595ce88a1bdb7642 (cited), rva-communications-royal-decree-2011/p-0eddaaf67c2a9466f937f0ee (context), rva-infoblad-e21-construction-economic/p-afcd76718bb8a85014002b65 (cited), rva-infoblad-e21-construction-economic/p-cf681c608af3d252897385fe (cited), rva-infoblad-e21-construction-economic/p-7b42100cef2453c86a912c3d (context), rva-infoblad-e21-construction-economic/p-aed719447e6f7a6d6492ec28 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-77a585db-2929-49bd-b54a-4e1c55d2857a","kind":"obligation","title":"Employment Contracts Act art. 51, § 3quater, and royal decree of 14 November 2011, arts. 2 and 3: the monthly first-day communication of economic temporary unemployment is made electronically through the electronic address and form fixed by the RVA management committee; a registered letter or fax to the unemployment office of the place where the undertaking is established may replace it in three cases","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e2","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"De mededeling op elektronische wijze gebeurt door het invullen van een elektronisch formulier."},{"id":"e3","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"wordt verricht gebruik makend van het daartoe door het beheerscomit"},{"id":"e4","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer"},{"id":"e5","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"mogen worden vervangen door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen"},{"id":"e6","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"het betreft de eerste mededeling ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst."},{"id":"e7","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"de mededeling gebeurt in een periode van vrijstelling van mededeling op elektronische wijze, toegekend door de directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is."},{"id":"e8","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"de mededeling kan ingevolge technische problemen, waarvan het bewijs wordt toegevoegd in het ter post aangetekend schrijven betreffende de mededeling, niet via elektronische weg worden verricht."},{"id":"e9","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"wordt een faxbericht gelijkgesteld met een ter post aangetekende brief."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing"},{"id":"e11","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-cf681c608af3d252897385fe","quote":"Via het web of via batch (zie de voorafgaandelijke mededeling)."},{"id":"e12","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-afcd76718bb8a85014002b65","quote":"Daarmee wordt de exploitatiezetel van uw onderneming bedoeld en niet de maatschappelijke zetel."},{"id":"e13","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-afcd76718bb8a85014002b65","quote":"De mededeling moet worden verstuurd naar het werkloosheidsbureau van de plaats waar uw onderneming gevestigd is."},{"id":"e14","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>"}],"actor":{"text":"Employer that must communicate to the RVA the first day of actual suspension for lack of work for economic reasons in each calendar month (art. 51, § 3quater, first paragraph, of the Act of 3 July 1978), including a PC 124 construction employer of manual workers.","evidenceIds":["e1"]},"action":{"text":"Makes the communication electronically, immediately, using the electronic address and identification procedure fixed by the RVA management committee and completing the electronic form whose content that committee sets; it receives an electronic acknowledgement with the date, the content and a unique communication number.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"RVA guidance E21 (not law): the communication is made via the web or by batch, and is addressed to the unemployment office of the place where the undertaking is established, which the RVA reads as the operating seat and not the registered office. The decree names that office only for the registered-letter alternative; the electronic communication goes to the electronic address fixed by the management committee.","evidenceIds":["e11","e13","e12","e5"]}],"exceptions":[{"text":"A registered letter to the unemployment office of the place where the undertaking is established may replace the electronic communication for the first communication following a suspension (ignoring communications older than 24 months), during an exemption from electronic communication granted by the director of that office, or where technical problems prevent it, with proof enclosed; a fax counts as a registered letter.","evidenceIds":["e5","e6","e7","e8","e9"]},{"text":"No communication is due for a worker for whom, in the same calendar month, a communication was already made under art. 49, § 2, first paragraph, or art. 50, third paragraph.","evidenceIds":["e10"]}],"limitations":["Split in LR5 from lk-f3387721-ca1e-49bd-8b0f-1f50b19c408a; passages: p-d3080e58279770367262458f (Act art. 51, § 3quater), p-3f6f20f1d4d1cabc6038cdb5 and p-4898a6b9595ce88a1bdb7642 (royal decree of 14 November 2011, arts. 2 and 3), p-afcd76718bb8a85014002b65 and p-cf681c608af3d252897385fe (leaflet E21, guidance).","Sources: Act of 3 July 1978, archived Justel consolidated text (employment-contracts-act-1978, updated to 15 June 2026); royal decree of 14 November 2011 (rva-communications-royal-decree-2011, Justel consolidation whose last recorded amendment dates from 2016); RVA leaflet E21 (rva-infoblad-e21-construction-economic, update of 18 March 2025), guidance (INSTRUCTION). Passages have no version ID; amendments after the archived copies were not verified. The extraction renders the section sign and some accented letters as U+FFFD, so some quotes stop before them.","The moment and content of the communication are in the royal decree of 14 November 2011, art. 1ter (lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35 and lk-e601ee75-24df-42a2-840a-de58cd3b8162); the decree's arts. 2 and 3 for all communications are also recorded in lk-5faf40a4-f323-467b-9632-b78afd09f78b and lk-c7485b53-e114-4f85-a32a-6d1af727f898. The RVA's requirement that the prior and first-day communications concern the same entity is recorded separately in lk-1e599b10-e94e-45be-a7d2-15d35a854478 (guidance). The royal decree of 13 March 2011 on PC 124 notices was repealed from 1 October 2012 (royal decree of 20 September 2012, arts. 6 and 7) and no longer governs this communication.","Art. 51, § 3quater, second paragraph (statement whether the employer has a training plan under art. 51ter) is marked in the archived text as inserted with an undetermined entry into force and is not recorded here.","For Flie: Flie may at most prepare the data; it must not claim a communication succeeded without the RVA's acknowledgement.","LR5 improvement 2026-12-16: split from lk-f3387721-ca1e-49bd-8b0f-1f50b19c408a after two blind Opus initial reviews (run-lr5-opus-w14-db35-a and -b, package lp-db35dd2f880d411c849b77b4) found the channel and addressee stated from leaflet E21 although art. 51, § 3quater, and the royal decree of 14 November 2011, arts. 2 and 3, are archived, and the statutory registered-letter cases missing. This record states the binding channel with those cases; the operating-seat reading is labelled as RVA practice.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-f3387721-ca1e-49bd-8b0f-1f50b19c408a","evidenceIds":["e1"],"note":"Atomic successor: the electronic channel of the monthly economic first-day communication and its registered-letter cases."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-08-01","evidenceIds":["e14"],"note":"Art. 2 of the royal decree of 14 November 2011 on RVA communications covers communications under art. 51 § 3quater of the Employment Contracts Act since 1 August 2016 (royal decree of 12 July 2016, art. 5). The text of the Act itself dates from 1 October 2012, so for that part the date is later than strictly necessary. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b9698699-68c1-4f00-9d7c-fccdad640d62

- inputSha256: `c389767f9268939691c284dc3c42c1a3e80bc48d3e55648c10996eec5f1a3ad7`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (context), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (cited), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), rva-communications-royal-decree-2011/p-f76744394b2b52d6650bacea (context), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (cited), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (context), rva-infoblad-e29-construction-bad-weather/p-261c31e387d350cf8f35fb0d (context), rva-infoblad-e29-construction-bad-weather/p-41f0efbc4df12e0456c37f51 (cited), rva-infoblad-e29-construction-bad-weather/p-74474ce5c59477fc2d4308b6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b9698699-68c1-4f00-9d7c-fccdad640d62","kind":"deadline","title":"Employment Contracts Act art. 50, third paragraph, and royal decree of 14 November 2011, art. 1bis: the employer communicates the first day of actual bad-weather suspension to the RVA in each calendar month, on that day or the next working day, or the working day before if it knows with certainty; no communication is due after a technical-breakdown or economic communication for the same worker in the same month","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden."},{"id":"e3","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst wegens het slechte weder in elke kalendermaand of de werkdag die daarop volgt"},{"id":"e4","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag."},{"id":"e5","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"(2)<KB 2014-02-03/20, art. 2, 003; Inwerkingtreding : 23-03-2014>"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing"},{"id":"e7","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4dca780e033145e94c78620e","quote":"de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;"},{"id":"e8","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-41f0efbc4df12e0456c37f51","quote":"De mededeling moet worden gedaan voor elke werknemer die tijdelijk werkloos is wegens slecht weer."},{"id":"e9","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-41f0efbc4df12e0456c37f51","quote":"U bent hiervan vrijgesteld als u voor de betrokken werknemer(s) in dezelfde kalendermaand al een mededeling hebt gedaan van een eerste effectieve dag tijdelijke werkloosheid wegens werkgebrek om economische redenen of wegens technische storing."}],"actor":{"text":"Employer that suspends the performance of a manual worker's contract for bad weather under art. 50 of the Act of 3 July 1978 (bad weather making the work impossible, the worker having been told not to come).","evidenceIds":["e2"]},"action":{"text":"Communicates to the RVA, electronically, the first day of actual suspension for bad weather in each calendar month, for each worker concerned.","evidenceIds":["e1","e7"]},"conditions":[{"text":"RVA guidance E29 (not law) restates that the communication is made for each worker on bad-weather temporary unemployment; the decree's list of data names the worker put on unemployment.","evidenceIds":["e8","e7"]}],"exceptions":[{"text":"No communication is due for a worker for whom, in the same calendar month, a communication was already made under art. 49, § 2, first paragraph (technical breakdown), or art. 51, § 3quater, first paragraph (economic reasons); RVA guidance E29 states the same exemption.","evidenceIds":["e6","e9"]}],"timing":[{"text":"On the first day of actual suspension for bad weather in each calendar month, or the working day that follows.","evidenceIds":["e3"]},{"text":"Alternatively, if the employer knows with certainty that the contract will actually be suspended, on the working day before that first day.","evidenceIds":["e4"]},{"text":"The timing wording of art. 1bis results from the royal decree of 3 February 2014, in force 23 March 2014.","evidenceIds":["e5"]}],"limitations":["Split in LR5 from lk-1a94a080-13f3-45a2-936a-665733eec6a4; passages: p-14098c14dd502a9c0e98ccc2 (Act art. 50), p-4dca780e033145e94c78620e (royal decree of 14 November 2011, art. 1bis), p-41f0efbc4df12e0456c37f51 (leaflet E29, guidance).","Sources: Act of 3 July 1978, archived Justel consolidated text (employment-contracts-act-1978); royal decree of 14 November 2011 (rva-communications-royal-decree-2011, Justel consolidation whose last recorded amendment dates from 2016). Passages have no version ID; amendments after the archived copies were not verified. The extraction renders the section sign as U+FFFD, so quotes stop before it.","Neither the Act nor the decree defines 'werkdag'. The RVA's working-day definition, Saturday tolerance and substitute-holiday and bridge-day handling are RVA practice and are recorded separately in lk-2a1daf11-6b87-4c55-a3da-f96ab6639c9e (guidance).","Addressee: leaflet E29 (guidance) says the communication goes to the RVA office of the place where the undertaking is established, meaning the operating seat and not the registered office. Under the royal decree of 14 November 2011 the electronic communication is made through the electronic address and form fixed by the RVA management committee (art. 2); only the registered-letter or fax alternative of art. 3 is addressed to the unemployment office of the place where the undertaking is established, and reading that place as the operating seat is the RVA's interpretation. See lk-2cfff338-7a51-4521-bad5-fc154b2d8825 and lk-c7485b53-e114-4f85-a32a-6d1af727f898.","Related: lk-56619d5f-c887-43d4-827d-4817ea504a58 records art. 1bis with the data to communicate; the wage liability for a missing or late communication is lk-b00f1931-0547-4f75-9e3d-87eb37df6710. Art. 50, fourth paragraph (whether the employer has a training plan under art. 51ter) is marked in the archived text with an undetermined entry into force and is not recorded here.","For Flie: a reminder of this deadline must be advisory and not a block; Flie must not claim the communication was made without the RVA's acknowledgement.","LR5 improvement 2026-12-16: split from lk-1a94a080-13f3-45a2-936a-665733eec6a4 after two blind Opus initial reviews (run-lr5-opus-w14-db35-a and -b, package lp-db35dd2f880d411c849b77b4) found the deadline stated from leaflet E29 although art. 50, third paragraph, and art. 1bis are archived, and the action stating the addressee instead of the deadline. This record states the binding deadline and exemption; the addressee is a limitation and the calendar practice a separate guidance record.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-1a94a080-13f3-45a2-936a-665733eec6a4","evidenceIds":["e1"],"note":"Atomic successor: the binding deadline of the monthly bad-weather communication and its exemption (Act art. 50, third paragraph; royal decree of 14 November 2011, art. 1bis)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-03-23","evidenceIds":["e5"],"note":"Art. 1bis of the royal decree of 14 November 2011 on RVA communications stands in its current wording since 23 March 2014 (royal decree of 3 February 2014, art. 2). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fd5fc5ff-b118-408c-870b-a93032328133

- inputSha256: `c5544240bb86e085185ffa54c46ea4515e318aedda2146ed4272d281b52b0bab`
- dependencyDigests: `{}`
- passages: enterprise-number-royal-decree-2003-06-24/p-88225f8644d65d70c0d06fc2 (context), enterprise-number-royal-decree-2003-06-24/p-ec9b0a4d220beb68c25e47fc (cited), enterprise-number-royal-decree-2003-06-24/p-f1f25cf123509cd9e75acc44 (context), enterprise-number-royal-decree-2003-06-24/p-2b96cf896c7358b8bd52a244 (context), enterprise-number-royal-decree-2003-06-24/p-fe21a0baf8136c6f4edb9558 (cited), enterprise-number-royal-decree-2003-06-24/p-d088e60aa242c22cfa2dce0d (context), enterprise-number-royal-decree-2003-06-24/p-85c0c1ac35ce1d05ae0b57db (cited), enterprise-number-royal-decree-2003-06-24/p-88dd51118eb512bf16da781a (cited), enterprise-number-royal-decree-2003-06-24/p-0168639f4b592c5b3b2ea20b (cited), enterprise-number-royal-decree-2003-06-24/p-ff015e6c1179b3530239d574 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd5fc5ff-b118-408c-870b-a93032328133","kind":"definition","title":"An enterprise number and an establishment-unit number have 10 digits, the last two being check digits; enterprise numbers are written ZNNN.NNN.NNN with Z equal to 0 or 1 and establishment-unit numbers Z.NNN.NNN.NNN with Z from 2 to 8; a deleted enterprise number is never reassigned (Royal decree of 24 June 2003, arts. 3 to 7)","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"enterprise-number-royal-decree-2003-06-24","passageId":"p-ec9b0a4d220beb68c25e47fc","quote":"24 JUNI 2003. - Koninklijk besluit tot vaststelling van de toekenningsregels, de samenstelling en de overdrachtsmodaliteiten van het ondernemingsnummer en het vestigingseenheidsnummer in de Kruispuntbank van Ondernemingen"},{"id":"e2","sourceId":"enterprise-number-royal-decree-2003-06-24","passageId":"p-ec9b0a4d220beb68c25e47fc","quote":"Inwerkingtreding : 1 juli 2003"},{"id":"e3","sourceId":"enterprise-number-royal-decree-2003-06-24","passageId":"p-fe21a0baf8136c6f4edb9558","quote":"Het ondernemings- en het vestigingseenheidsnummer bevatten 10 cijfers."},{"id":"e4","sourceId":"enterprise-number-royal-decree-2003-06-24","passageId":"p-fe21a0baf8136c6f4edb9558","quote":"Het ondernemingsnummer wordt voorgesteld als ZNNN.NNN.NNN, waarbij :"},{"id":"e5","sourceId":"enterprise-number-royal-decree-2003-06-24","passageId":"p-fe21a0baf8136c6f4edb9558","quote":"het eerste cijfer van het ondernemingsnummer, 0 of 1 is;"},{"id":"e6","sourceId":"enterprise-number-royal-decree-2003-06-24","passageId":"p-fe21a0baf8136c6f4edb9558","quote":"wanneer Z gelijk is aan 0, het cijfer 0 hoeft niet vertoond te worden;"},{"id":"e7","sourceId":"enterprise-number-royal-decree-2003-06-24","passageId":"p-fe21a0baf8136c6f4edb9558","quote":"Het vestigingseenheidsnummer wordt voorgesteld als : Z.NNN.NNN.NNN, waarbij :"},{"id":"e8","sourceId":"enterprise-number-royal-decree-2003-06-24","passageId":"p-fe21a0baf8136c6f4edb9558","quote":"het eerste cijfer van het vestigingseenheidsnummer, een cijfer van 2 tot 8 is;"},{"id":"e9","sourceId":"enterprise-number-royal-decree-2003-06-24","passageId":"p-fe21a0baf8136c6f4edb9558","quote":"Het negende en het tiende cijfer van het ondernemingsnummer en van het vestigingseenheidsnummer vormen het controlecijfer."},{"id":"e10","sourceId":"enterprise-number-royal-decree-2003-06-24","passageId":"p-85c0c1ac35ce1d05ae0b57db","quote":"Het aan een natuurlijke persoon toegekende ondernemingsnummer is niet overdraagbaar op"},{"id":"e11","sourceId":"enterprise-number-royal-decree-2003-06-24","passageId":"p-88dd51118eb512bf16da781a","quote":"Het vestigingseenheidsnummer is overdraagbaar bij de overdracht van de betrokken vestigingseenheid"},{"id":"e12","sourceId":"enterprise-number-royal-decree-2003-06-24","passageId":"p-0168639f4b592c5b3b2ea20b","quote":"Een ondernemingsnummer dat werd geschrapt, kan door de Kruispuntbank van Ondernemingen niet opnieuw aan een derde worden toegekend."},{"id":"e13","sourceId":"enterprise-number-royal-decree-2003-06-24","passageId":"p-ec9b0a4d220beb68c25e47fc","quote":"(NOTA : Raadpleging van vroegere versies vanaf 30-06-2003 en tekstbijwerking tot 07-08-2020)"},{"id":"e14","sourceId":"enterprise-number-royal-decree-2003-06-24","passageId":"p-85c0c1ac35ce1d05ae0b57db","quote":"(1)<KB 2018-12-21/74, art. 4, 002; Inwerkingtreding : 11-02-2019>"},{"id":"e15","sourceId":"enterprise-number-royal-decree-2003-06-24","passageId":"p-88dd51118eb512bf16da781a","quote":"(1)<KB 2018-12-21/74, art. 5, 002; Inwerkingtreding : 11-02-2019>"}],"actor":{"text":"Crossroads Bank for Enterprises (KBO/BCE), which assigns the numbers; relevant to any system that stores or validates the enterprise numbers of the company, its clients and subcontractors.","evidenceIds":["e1","e3"]},"action":{"text":"Enterprise and establishment-unit numbers consist of 10 digits, of which the ninth and tenth form the check digits; an enterprise number is presented as ZNNN.NNN.NNN with Z equal to 0 or 1 (a leading 0 need not be shown), and an establishment-unit number as Z.NNN.NNN.NNN with Z from 2 to 8.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"The enterprise number assigned to a natural person is not transferable to another registered entity, even a company consisting only of that person; an establishment-unit number moves with the establishment unit when that unit is transferred.","evidenceIds":["e10","e11"]}],"timing":[{"text":"The decree entered into force on 1 July 2003; the archived consolidation is updated to 7 August 2020.","evidenceIds":["e2","e13"]}],"quantities":[{"text":"10 digits, of which 2 check digits; enterprise numbers start with 0 or 1, establishment-unit numbers with 2 to 8.","evidenceIds":["e3","e5","e8","e9"]},{"text":"A deleted enterprise number is never assigned again to a third party.","evidenceIds":["e12"]}],"limitations":["Research package rq-9d22e1424d431d7fc9f96e6a26bde5d4 (title passage; arts. 3 to 7 read as context).","Source: Royal decree of 24 June 2003 (enterprise-number-royal-decree-2003-06-24), Justel consolidated Dutch text updated to 7 August 2020 as archived. The passages have no version ID; later amendments were not verified. The extracted text replaces the degree sign with a replacement character, so quotes avoid it.","The decree does not state how the check digits are calculated. The commonly used modulo-97 rule was not found in the archived text and is not established by this proposition.","Flie could use the format to catch typing errors in enterprise numbers; a format check never proves that a number is registered or active, which only the KBO can confirm.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-02-11","evidenceIds":["e14","e15"],"note":"Latest start among the parts this record states: the present wording of Arts. 5 and 6 of the Royal Decree of 24 June 2003 on transfer (\"registered entity\"), changed by the Royal Decree of 21 December 2018. The number format (Art. 3) and the ban on reuse (Art. 7) carry no marker and apply from 1 July 2003."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eidas-regulation-910-2014 p-c9ce22de2f0ed470da00e520 (context by lk-0142914c-7d30-4e41-bdcb-b37e22ef2f6d)

```text
verstrekt aan personen die gebruik wensen te maken van een gekwalificeerde vertrouwensdienst duidelijke en volledige informatie over de precieze voorwaarden betreffende het gebruik van die dienst, met inbegrip van eventuele beperkingen op het gebruik ervan, alvorens een contractuele verbintenis aan te gaan;
e)
maakt gebruik van betrouwbare systemen en producten die beschermd zijn tegen wijziging en die de technische veiligheid en betrouwbaarheid waarborgen van de processen die zij ondersteunen;
f)
maakt gebruik van betrouwbare systemen voor de opslag van aan hem verstrekte gegevens in verifieerbare vorm, zodat:
i)
de gegevens uitsluitend publiek beschikbaar zijn indien de persoon op wie de gegevens betrekking hebben, hiervoor toestemming heeft gegeven,
ii)
alleen bevoegde personen de opgeslagen gegevens kunnen invoeren en wijzigen,
iii)
de authenticiteit van de gegevens kan worden gecontroleerd;
g)
neemt passende maatregelen tegen vervalsing en diefstal van gegevens;
h)
legt gedurende een passende periode, ook nadat de gekwalificeerde verlener van vertrouwensdiensten zijn activiteiten heeft gestaakt, alle relevante informatie vast met betrekking tot de gegevens die de gekwalificeerde verlener van vertrouwensdiensten heeft afgegeven en ontvangen, en houdt deze informatie toegankelijk, met name om ten behoeve van gerechtelijke procedures bewijzen te kunnen leveren en om de continuïteit van de dienst te waarborgen. Dit vastleggen mag elektronisch plaatsvinden;
i)
heeft een geactualiseerd beëindigingsplan om de continuïteit van de dienst te verzekeren in overeenstemming met de door het toezichthoudende orgaan op grond van artikel 17, lid 4, onder i), geverifieerde bepalingen;
j)
zorgt voor wettelijke verwerking van persoonsgegevens in overeenstemming met Richtlijn 95/46/EG;
k)
```

### eidas-regulation-910-2014 p-9b203b33a1e619f0b63e7cc2 (cited by lk-0142914c-7d30-4e41-bdcb-b37e22ef2f6d, lk-06fbea06-e6de-4830-a49d-6fa645542488)

```text
legt, indien het gaat om gekwalificeerde verleners van vertrouwensdiensten die gekwalificeerde certificaten afgeven, een certificatendatabank aan en houdt deze actueel.
3. Indien een gekwalificeerde verlener van vertrouwensdiensten die gekwalificeerde certificaten afgeeft, beslist een certificaat in te trekken, dan registreert hij deze intrekking in zijn certificatendatabank en maakt hij de ingetrokken status van het certificaat tijdig, en in elk geval binnen 24 uur na ontvangst van het verzoek, bekend. De intrekking wordt onmiddellijk na de bekendmaking ervan van kracht.
4. Wat lid 3 betreft, verstrekken gekwalificeerde verleners van vertrouwensdiensten die gekwalificeerde certificaten afgeven, aan elke vertrouwende partij informatie over de geldigheid of ingetrokken status van door hen afgegeven gekwalificeerde certificaten. Deze informatie is op elk moment, en ook na de geldigheidsduur van het certificaat, in ieder geval per certificaat beschikbaar in een geautomatiseerde vorm die betrouwbaar, kosteloos en efficiënt is.
5. De Commissie kan door middel van uitvoeringshandelingen referentienummers vaststellen voor normen inzake betrouwbare systemen en producten, die voldoen aan de vereisten uit hoofde van lid 2, onder e) en f). Indien betrouwbare systemen en producten aan dergelijke normen voldoen, wordt aangenomen dat er overeenstemming is met de in dit artikel bepaalde eisen. Deze uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 48, lid 2, bedoelde onderzoeksprocedure.
AFDELING 4
Elektronische handtekeningen
```

### eidas-regulation-910-2014 p-ff0114a4c31de5a0e47075c4 (cited by lk-0142914c-7d30-4e41-bdcb-b37e22ef2f6d, lk-06fbea06-e6de-4830-a49d-6fa645542488)

```text
Artikel 25
Rechtsgevolgen van elektronische handtekeningen
1. Het rechtsgevolg van een elektronische handtekening en de toelaatbaarheid ervan als bewijsmiddel in gerechtelijke procedures mogen niet worden ontkend louter op grond van het feit dat de handtekening elektronisch is of niet aan de eisen voor gekwalificeerde elektronische handtekeningen voldoet.
2. Een gekwalificeerde elektronische handtekening heeft hetzelfde rechtsgevolg als een handgeschreven handtekening.
3. Een gekwalificeerde elektronische handtekening die op een in een lidstaat afgegeven gekwalificeerd certificaat is gebaseerd, wordt in alle andere lidstaten als een gekwalificeerde elektronische handtekening erkend.
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-43034cccaf205fe78d0cf4a8 (context by lk-0142914c-7d30-4e41-bdcb-b37e22ef2f6d)

```text
de procedurele of administratieve controles;
iii)
het beheer en de uitvoering van diensten;
f ter)
stelt het toezichthoudend orgaan, de identificeerbare getroffen personen, andere relevante bevoegde organen indien van toepassing en, op verzoek van het toezichthoudend orgaan, het publiek indien dit van algemeen belang is, onverwijld en in elk geval binnen 24 uur na het incident in kennis van beveiligingsinbreuken of verstoringen in de verlening van de dienst of de uitvoering van de maatregelen bedoeld in punt f bis, i), ii) of iii), die een aanzienlijk effect hebben op de verleende vertrouwensdienst of op de daarin bijgehouden persoonsgegevens;
▼M1
g)
neemt passende maatregelen tegen vervalsing, diefstal of verduistering van gegevens, of het onrechtmatig wissen, wijzigen of ontoegankelijk maken van gegevens;
h)
legt zo lang als nodig, nadat de gekwalificeerde verlener van vertrouwensdiensten zijn activiteiten heeft gestaakt, alle relevante informatie vast met betrekking tot de gegevens die de gekwalificeerde verlener van vertrouwensdiensten heeft afgegeven en ontvangen, en houdt die informatie toegankelijk, om ten behoeve van gerechtelijke procedures bewijzen te kunnen leveren en om de continuïteit van de dienst te waarborgen. Dit vastleggen mag elektronisch plaatsvinden;
i)
heeft een geactualiseerd beëindigingsplan om de continuïteit van de dienst te verzekeren in overeenstemming met de door het toezichthoudend orgaan op grond van artikel 46 ter, lid 4, punt i), geverifieerde bepalingen;
▼M1 —————
▼B
k)
legt, indien het gaat om gekwalificeerde verleners van vertrouwensdiensten die gekwalificeerde certificaten afgeven, een certificatendatabank aan en houdt deze actueel.
▼M1
Het toezichthoudend orgaan kan om informatie, anders dan de overeenkomstig punt a) van de eerste alinea verstrekte informatie, of het resultaat van een conformiteitsbeoordeling verzoeken en kan voorwaarden verbinden aan de toestemming voor het doorvoeren van de voorgenomen wijzigingen in de gekwalificeerde vertrouwensdiensten. Indien de verificatie niet binnen drie maanden na de kennisgeving is afgerond, brengt het toezichthoudend orgaan de verlener van vertrouwensdiensten op de hoogte van de redenen voor de vertraging en van de termijn waarbinnen de verificatie afgerond zal zijn.
▼B
3.
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-7b8dea2ed5d5c928210effe4 (cited by lk-0142914c-7d30-4e41-bdcb-b37e22ef2f6d)

```text
Indien een gekwalificeerde verlener van vertrouwensdiensten die gekwalificeerde certificaten afgeeft, beslist een certificaat in te trekken, dan registreert hij deze intrekking in zijn certificatendatabank en maakt hij de ingetrokken status van het certificaat tijdig, en in elk geval binnen 24 uur na ontvangst van het verzoek, bekend. De intrekking wordt onmiddellijk na de bekendmaking ervan van kracht.
4.
Wat lid 3 betreft, verstrekken gekwalificeerde verleners van vertrouwensdiensten die gekwalificeerde certificaten afgeven, aan elke vertrouwende partij informatie over de geldigheid of ingetrokken status van door hen afgegeven gekwalificeerde certificaten. Deze informatie is op elk moment, en ook na de geldigheidsduur van het certificaat, in ieder geval per certificaat beschikbaar in een geautomatiseerde vorm die betrouwbaar, kosteloos en efficiënt is.
▼M1
4 bis.
De leden 3 en 4 zijn van overeenkomstige toepassing op de intrekking van gekwalificeerde elektronische attesteringen van attributen.
4 ter.
De Commissie is bevoegd overeenkomstig artikel 47 gedelegeerde handelingen vast te stellen met daarin de in lid 2, punt f bis), van dit artikel bedoelde extra maatregelen.
5.
Uiterlijk op 21 mei 2025 stelt de Commissie door middel van uitvoeringshandelingen een lijst met referentienormen en, waar nodig, specificaties en procedures vast voor de in lid 2 van dit artikel bedoelde vereisten. Indien die normen, specificaties en procedures worden nageleefd, wordt aangenomen dat er overeenstemming is met de in dit lid bepaalde vereisten. De uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
▼M1
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-e6b0a724d4c51c400eb15907 (context by lk-0142914c-7d30-4e41-bdcb-b37e22ef2f6d)

```text
Artikel 24 bis
Erkenning van gekwalificeerde vertrouwensdiensten
1.
Een gekwalificeerde elektronische handtekening op basis van een in een lidstaat afgegeven gekwalificeerd certificaat, of een gekwalificeerde elektronische zegel op basis van een in een lidstaat afgegeven gekwalificeerd certificaat, wordt in alle andere lidstaten erkend als respectievelijk gekwalificeerde elektronische handtekening of gekwalificeerde elektronische zegel.
2.
Gekwalificeerde middelen voor het aanmaken van elektronische handtekeningen en in een lidstaat gecertificeerde gekwalificeerde middelen voor het aanmaken van elektronische zegels, worden in alle andere lidstaten erkend als respectievelijk gekwalificeerde middelen voor het aanmaken van elektronische handtekening en gekwalificeerde middelen voor het aanmaken van elektronische zegels.
3.
Een in een lidstaat verstrekt gekwalificeerd certificaat voor elektronische handtekeningen, een gekwalificeerd certificaat voor elektronische zegels, een gekwalificeerde vertrouwensdienst voor het beheer van gekwalificeerde middelen voor het op afstand aanmaken van elektronische handtekeningen en een gekwalificeerde vertrouwensdienst voor het beheer van gekwalificeerde middelen voor het op afstand aanmaken van elektronische zegels, worden in alle andere lidstaten erkend als respectievelijk een gekwalificeerd certificaat voor elektronische handtekeningen, een gekwalificeerd certificaat voor elektronische zegels, een gekwalificeerde vertrouwensdienst voor het beheer van gekwalificeerde middelen voor het op afstand aanmaken van elektronische handtekeningen en een gekwalificeerde vertrouwensdienst voor het beheer van gekwalificeerde middelen voor het op afstand aanmaken van elektronische zegels.
4.
Een in een lidstaat verleende gekwalificeerde valideringsdienst voor gekwalificeerde elektronische handtekeningen en een gekwalificeerde valideringsdienst voor gekwalificeerde elektronische zegels, worden in alle andere lidstaten erkend als respectievelijk een gekwalificeerde valideringsdienst voor gekwalificeerde elektronische handtekeningen en een gekwalificeerde valideringsdienst voor gekwalificeerde elektronische zegels.
5.
Een in een lidstaat verleende gekwalificeerde bewaringsdienst voor gekwalificeerde elektronische handtekeningen en een gekwalificeerde bewaringsdienst voor gekwalificeerde elektronische zegels, wordt in alle andere lidstaten erkend als respectievelijk een gekwalificeerde bewaringsdienst voor gekwalificeerde elektronische handtekeningen en een gekwalificeerde bewaringsdienst voor gekwalificeerde elektronische zegels.
6.
Een in een lidstaat afgegeven gekwalificeerd elektronisch tijdstempel wordt in alle andere lidstaten erkend als een gekwalificeerde elektronische tijdstempel.
7.
Een in een lidstaat afgegeven gekwalificeerd certificaat voor websiteauthenticatie wordt in alle andere lidstaten erkend als een gekwalificeerd certificaat voor websiteauthenticatie.
8.
Een in een lidstaat verleende gekwalificeerde dienst voor elektronisch aangetekende bezorging wordt in alle andere lidstaten erkend als een gekwalificeerde dienst voor elektronisch aangetekende bezorging.
9.
Een in een lidstaat afgegeven gekwalificeerde elektronische attestering van attributen wordt in alle andere lidstaten erkend als een gekwalificeerde elektronische attestering van attributen.
```

### eidas-regulation-910-2014 p-c7678a267165bbf31055485c (context by lk-0142914c-7d30-4e41-bdcb-b37e22ef2f6d, lk-06fbea06-e6de-4830-a49d-6fa645542488, lk-5de542cc-1ea7-4dfc-8964-06f0112365eb, lk-7d89509f-785e-4b54-bbf9-a097e17074cb, lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb, lk-fcef39cc-a70f-4e83-b34b-079b4e8e2d20)

```text
Artikel 1
Onderwerp
Met het oog op het goede functioneren van de interne markt, en daarbij strevend naar een adequaat niveau van veiligheid van elektronische identificatiemiddelen en vertrouwensdiensten, worden bij deze verordening:
a)
de voorwaarden vastgesteld waaronder lidstaten elektronische identificatiemiddelen van natuurlijke personen en rechtspersonen erkennen die onder een aangemeld stelsel voor elektronische identificatie van een andere lidstaat vallen,
b)
regels vastgesteld voor vertrouwensdiensten, met name voor elektronische transacties, en
c)
een juridisch kader vastgesteld voor elektronische handtekeningen, elektronische zegels, elektronische tijdstempels, elektronische documenten, diensten voor elektronisch aangetekende bezorging en certificatendiensten voor websiteauthenticatie.
```

### eidas-regulation-910-2014 p-9c780a2a76fcf35abbcd5193 (cited by lk-0142914c-7d30-4e41-bdcb-b37e22ef2f6d, lk-06fbea06-e6de-4830-a49d-6fa645542488, lk-5de542cc-1ea7-4dfc-8964-06f0112365eb, lk-7d89509f-785e-4b54-bbf9-a097e17074cb, lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb, lk-fcef39cc-a70f-4e83-b34b-079b4e8e2d20)

```text
Artikel 2
Toepassingsgebied
1. Deze verordening is van toepassing op stelsels voor elektronische identificatie die zijn aangemeld door een lidstaat en op verleners van vertrouwensdiensten die in de Unie zijn gevestigd.
2. Deze verordening is niet van toepassing op de verlening van vertrouwensdiensten die uitsluitend in systemen die gesloten zijn als gevolg van nationaal recht of overeenkomsten tussen een welbepaalde groep deelnemers.
3. Deze verordening doet geen afbreuk aan nationaal of Unierecht dat betrekking heeft op de totstandkoming en geldigheid van contracten of andere wettelijke of procedurele verplichtingen inzake vormvereisten.
```

### eidas-regulation-910-2014 p-c593901c6c1263b5da8d0bdc (cited by lk-0142914c-7d30-4e41-bdcb-b37e22ef2f6d, lk-06fbea06-e6de-4830-a49d-6fa645542488, lk-5de542cc-1ea7-4dfc-8964-06f0112365eb, lk-7d89509f-785e-4b54-bbf9-a097e17074cb, lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb, lk-fcef39cc-a70f-4e83-b34b-079b4e8e2d20)

```text
Artikel 3
Definities
Voor de doelstellingen van deze verordening, zijn de volgende definities van toepassing:
1. „elektronische identificatie”: het proces van het gebruiken van persoonsidentificatiegegevens in elektronische vorm die op unieke wijze een natuurlijke persoon of rechtspersoon, of een natuurlijke persoon die een rechtspersoon vertegenwoordigt, aanduiden;
2. „elektronisch identificatiemiddel”: een materiële en/of immateriële eenheid die persoonsidentificatiegegevens bevat en die gebruikt wordt voor authenticatie bij een onlinedienst;
3. „persoonsidentificatiegegevens”: een reeks gegevens aan de hand waarvan de identiteit van een natuurlijke persoon of rechtspersoon, of een natuurlijke persoon die een rechtspersoon vertegenwoordigt, kan worden vastgesteld;
4. „stelsel voor elektronische identificatie”: een stelsel voor elektronische identificatie waarbinnen elektronische identificatiemiddelen worden uitgegeven aan natuurlijke personen, rechtspersonen of natuurlijke personen die rechtspersonen vertegenwoordigen;
5. „authenticatie”: een elektronisch proces dat de bevestiging van de elektronische identificatie van een natuurlijke persoon of rechtspersoon, of van de oorsprong en integriteit van gegevens in elektronische vorm mogelijk maakt;
6. „vertrouwende partij”: een natuurlijke persoon of een rechtspersoon die vertrouwt op een elektronische identificatie of een vertrouwensdienst;
7. „openbare instantie”: een staat, regionale of lokale overheden, publiekrechtelijke instellingen en samenwerkingsverbanden bestaand uit één of meer van deze overheidsinstanties of een of meer van deze publiekrechtelijke instellingen, of een private entiteit die door ten minste een van deze autoriteiten, publiekrechtelijke instellingen of verenigingen is gemachtigd tot het verlenen van openbare diensten, wanneer zij in die hoedanigheid optreden;
8. „publiekrechtelijke instelling”: een instelling volgens de definitie in punt 4 van artikel 2, lid 1, van Richtlijn 2014/24/EU van het Europees Parlement en de Raad (15);
9. „ondertekenaar”: een natuurlijke persoon die een elektronische handtekening aanmaakt;
10. „elektronische handtekening”: gegevens in elektronische vorm die gehecht zijn aan of logisch verbonden zijn met andere gegevens in elektronische vorm en die door de ondertekenaar worden gebruikt om te ondertekenen;
11. „geavanceerde elektronische handtekening”: een elektronische handtekening die voldoet aan de eisen in artikel 26;
12. „gekwalificeerde elektronische handtekening”: een geavanceerde elektronische handtekening die is aangemaakt met een gekwalificeerd middel voor het aanmaken van elektronische handtekeningen en die gebaseerd is op een gekwalificeerd certificaat voor elektronische handtekeningen;
13. „gegevens voor het aanmaken van elektronische handtekeningen”: unieke gegevens die door de ondertekenaar worden gebruikt om een elektronische handtekening aan te maken;
14. „certificaat voor elektronische handtekeningen”: een elektronische attestering die valideringsgegevens voor elektronische handtekeningen aan een natuurlijke persoon koppelt en ten minste de naam of het pseudoniem van die persoon bevestigt;
15. „gekwalificeerd certificaat voor elektronische handtekeningen”: een certificaat voor elektronische handtekeningen, dat is afgegeven door een gekwalificeerde verlener van vertrouwensdiensten en voldoet aan de eisen van bijlage I;
16. „vertrouwensdienst”: een elektronische dienst die gewoonlijk tegen betaling wordt verricht en het onderstaande inhoudt:
a)
```

### eidas-regulation-910-2014 p-25e3e334d7cb05121b8b3643 (context by lk-0142914c-7d30-4e41-bdcb-b37e22ef2f6d, lk-06fbea06-e6de-4830-a49d-6fa645542488, lk-5de542cc-1ea7-4dfc-8964-06f0112365eb, lk-6b8103fc-d100-456c-aa60-b11e5e565805, lk-755302d4-db31-4a41-b8cb-31e602d80f32, lk-7d89509f-785e-4b54-bbf9-a097e17074cb, lk-a2753752-ef05-4b24-bd5a-4ba04c269e3a, lk-a7907ff2-51c7-4b95-87b9-811e282340ba, lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb, lk-ec68e73d-bd7c-4503-87a1-a86a2dc4ec03, lk-fcef39cc-a70f-4e83-b34b-079b4e8e2d20)

```text
Artikel 51
Overgangsmaatregelen
1. Veilige middelen voor het aanmaken van handtekeningen waarvan de overeenstemming bepaald is overeenkomstig artikel 3, lid 4, van Richtlijn 1999/93/EG, worden beschouwd als gekwalificeerde middelen voor het aanmaken van elektronische handtekeningen in de zin van de onderhavige verordening.
2. Gekwalificeerde certificaten voor natuurlijke personen in de zin van Richtlijn 1999/93/EG worden, totdat zij verlopen, beschouwd als gekwalificeerde certificaten voor elektronische handtekeningen in de zin van onderhavige verordening.
3. Een certificatiedienstverlener die gekwalificeerde certificaten overeenkomstig Richtlijn 1999/93/EG afgeeft, dient zo spoedig mogelijk, maar niet later dan 1 juli 2017, een conformiteitsbeoordelingsverslag in bij het toezichthoudend orgaan. Tot de indiening van dat conformiteitsbeoordelingsverslag en de voltooiing van de beoordeling ervan door het toezichthoudend orgaan wordt die certificatiedienstverlener beschouwd als een gekwalificeerde verlener van vertrouwensdiensten in de zin van deze verordening.
4. Indien een certificatiedienstverlener die gekwalificeerde certificaten overeenkomstig Richtlijn 1999/93/EG afgeeft, niet binnen de in lid 3 bedoelde termijn een conformiteitsbeoordelingsverslag indient bij het toezichthoudend orgaan, wordt die certificatiedienstverlener vanaf 2 juli 2017 niet beschouwd als gekwalificeerde verlener van vertrouwensdiensten in de zin van deze verordening.
```

### eidas-regulation-910-2014 p-8353de584807cecbcddc9e77 (cited by lk-0142914c-7d30-4e41-bdcb-b37e22ef2f6d, lk-06fbea06-e6de-4830-a49d-6fa645542488, lk-5de542cc-1ea7-4dfc-8964-06f0112365eb, lk-6b8103fc-d100-456c-aa60-b11e5e565805, lk-755302d4-db31-4a41-b8cb-31e602d80f32, lk-7d89509f-785e-4b54-bbf9-a097e17074cb, lk-a2753752-ef05-4b24-bd5a-4ba04c269e3a, lk-a7907ff2-51c7-4b95-87b9-811e282340ba, lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb, lk-ec68e73d-bd7c-4503-87a1-a86a2dc4ec03, lk-fcef39cc-a70f-4e83-b34b-079b4e8e2d20)

```text
Artikel 52
Inwerkingtreding
1. Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2. Deze verordening is van toepassing vanaf 1 juli 2016, met uitzondering van onderstaande:
a)
```

### eidas-regulation-910-2014 p-1cdf9548376012c1bcd6c415 (context by lk-0142914c-7d30-4e41-bdcb-b37e22ef2f6d, lk-06fbea06-e6de-4830-a49d-6fa645542488, lk-5de542cc-1ea7-4dfc-8964-06f0112365eb, lk-6b8103fc-d100-456c-aa60-b11e5e565805, lk-755302d4-db31-4a41-b8cb-31e602d80f32, lk-7d89509f-785e-4b54-bbf9-a097e17074cb, lk-a2753752-ef05-4b24-bd5a-4ba04c269e3a, lk-a7907ff2-51c7-4b95-87b9-811e282340ba, lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb, lk-ec68e73d-bd7c-4503-87a1-a86a2dc4ec03, lk-fcef39cc-a70f-4e83-b34b-079b4e8e2d20)

```text
artikel 8, lid 3, artikel 9, lid 5, artikel 12, lid 2 tot en met 9, artikel 17, lid 8, artikel 19, lid 4, artikel 20, lid 4, artikel 21, lid 4, artikel 22, lid 5, artikel 23, lid 3, artikel 24, lid 5, artikel 27, lid 4 en lid 5, artikel 28, lid 6, artikel 29, lid 2, artikel 30, lid 3 en lid 4, artikel 31, lid 3, artikel 32, lid 3, artikel 33, lid 2, artikel 34, lid 2, artikel 37, lid 4 en lid 5, artikel 38, lid 6, artikel 42, lid 2, artikel 44, lid 2, artikel 45, lid 2, en artikelen 47 en 48 zijn van toepassing met ingang van 17 september 2014;
b)
```

### economic-law-code-2013 p-32a9b4fde55e8fc439d0ceef (context by lk-0142914c-7d30-4e41-bdcb-b37e22ef2f6d, lk-5de542cc-1ea7-4dfc-8964-06f0112365eb, lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb)

```text
Art. XII.23. [1 Artikel XII.22 wordt toegepast onverminderd andere wettelijke bepalingen, meer bepaald elke wettelijke bepaling tot bescherming van merken, geografische aanduidingen en benamingen van oorsprong, handelsnamen, originele werken en alle andere voorwerpen van intellectuele eigendom, namen van vennootschappen en verenigingen, geslachtsnamen, namen van geografische entiteiten, alsook elke wettelijke bepaling inzake oneerlijke mededinging, marktpraktijken en voorlichting en bescherming van de consument.
De geschillen voortvloeiend uit het recht op vrije meningsuiting vallen niet onder de toepassing van dit hoofdstuk. ]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Titel 2. - [1 Bepaalde regels in verband met het juridisch kader voor vertrouwensdiensten]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 3, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
Hoofdstuk 1. - [1 Toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 4, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-a6bb4307c7c4ecf0a7782f2d (cited by lk-0142914c-7d30-4e41-bdcb-b37e22ef2f6d, lk-5de542cc-1ea7-4dfc-8964-06f0112365eb, lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb)

```text
Art. XII.24. [1 Deze titel voert de verordening 910/2014 uit.
� 2. Deze titel legt bepaalde regels vast ter aanvulling van verordening 910/2014 in verband met het juridisch kader voor diensten van elektronische handtekening, elektronisch zegel, elektronische archivering, elektronische aangetekende zending en elektronische tijdstempel, verleend door een vertrouwensdienstverlener die in Belgi� gevestigd is, of voor een elektronische archiveringsdienst die voor eigen rekening door een openbare instantie of een natuurlijke persoon of rechtspersoon die in Belgi� gevestigd is, wordt uitgebaat.
De bepalingen van deze titel gelden onverminderd de bepalingen van de archiefwet van 24 juni 1955.
� 3. Bij toepassing van artikel 2, paragraaf 2, van verordening 910/2014 worden alle componenten die gebruikt worden voor elektronische handtekeningen, elektronische aangetekende zendingen, elektronische tijdstempel en elektronische archivering, die gratis of tegen betaling worden geleverd door een administratieve overheid in de zin van artikel 14 van de wetten op de Raad van State, geco�rdineerd op 12 januari 1973, in uitvoering van de opdrachten die hen zijn toevertrouwd door of krachtens een wet, uitgesloten van het toepassingsgebied van verordening 910/2014, van deze titel en van zijn bijlagen.
Echter, de artikelen 25, paragraaf 1, 41, paragraaf 1, en 43, paragraaf 1, van verordening 910/2014, zijn van toepassing op de componenten gebruikt voor elektronische handtekeningen, elektronische aangetekende zendingen en elektronische tijdstempel, als bedoeld in het eerste lid.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 5, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
Hoofdstuk 2. [1 Algemene principes]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 6, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-b49010060ccb2e281a2222a5 (context by lk-0142914c-7d30-4e41-bdcb-b37e22ef2f6d, lk-5de542cc-1ea7-4dfc-8964-06f0112365eb, lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb)

```text
Art. XII.25.[1 � 1. Behoudens andersluidende wettelijke bepalingen kan niemand verplicht worden rechtshandelingen te stellen via elektronische weg.
� 2. De begrippen die in deze titel voorkomen en die niet in artikel I.18. worden vermeld, worden begrepen in de zin van de definities van artikel 3 van verordening 910/2014.
� 3. Onverminderd de artikelen [3 8.19]3 en volgende van het Burgerlijk Wetboek en de wettelijke en reglementaire bepalingen betreffende de vertegenwoordiging van rechtspersonen, wordt een gekwalificeerd elektronisch zegel, aangewend in het kader van juridische akten die enkel door of tussen fysieke en/of rechtspersonen plaatsvinden die in Belgi� zijn gedomicilieerd of gevestigd, gelijkgesteld met de handgeschreven handtekening van de natuurlijke persoon die de rechtspersoon die het zegel heeft aangemaakt, vertegenwoordigt.
� 4. Het rechtsgevolg van een elektronisch archief en de toelaatbaarheid ervan in juridische procedures als bewijsmiddel mag niet worden ontkend op grond van het enkele feit dat het archief elektronisch is of niet aan de eisen voor een gekwalificeerde elektronische archiveringsdienst voldoet.
� 5. Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk of stilzwijgend, een verplichting tot het bewaren van gegevens of documenten wordt opgelegd, aan deze verplichting geacht te zijn voldaan door gebruik te maken van een gekwalificeerde elektronische archiveringsdienst.
Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen worden de elektronische gegevens die door middel van een gekwalificeerde elektronische archiveringsdienst worden bewaard, geacht zo te zijn bewaard dat ze gevrijwaard worden tegen elke wijziging, behoudens wijzigingen betreffende de drager of het elektronische formaat ervan.
[2 Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk een verplichting tot het bewaren van gegevens of documenten wordt opgelegd, gebruik gemaakt van een gekwalificeerde elektronische archiveringsdienst, als de gebruiker van de dienst opteert voor de elektronische weg.]2
� 6. Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt een digitaal afschrift, gemaakt van een document op papieren drager, geacht een getrouw en duurzaam afschrift te zijn wanneer het gerealiseerd en bewaard wordt door middel van een gekwalificeerde elektronische archiveringsdienst. In dat geval is de vernietiging van het papieren origineel toegelaten, onder voorbehoud van de toepassing van de wettelijke en reglementaire bepalingen betreffende de bewaring en verwijdering van archieven van de openbare sector, in het bijzonder van artikel 5 van de archiefwet van 24 juni 1955.
� 7. Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk of stilzwijgend, een aangetekende zending wordt opgelegd, geacht aan deze verplichting te zijn voldaan door gebruik te maken van een dienst van gekwalificeerde elektronische aangetekende zending.
[2 Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk een aangetekende zending wordt opgelegd, gebruik gemaakt van een gekwalificeerde dienst van elektronische aangetekende zending, als de gebruiker van de dienst opteert voor de elektronische weg.]2
� 8. Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk of stilzwijgend, een verplichting tot datering van gegevens of documenten wordt opgelegd, geacht aan deze verplichting te zijn voldaan door gebruik te maken van een gekwalificeerde dienst van elektronische tijdstempel.
[2 Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk een verplichting tot datering van gegevens of documenten wordt opgelegd, gebruik gemaakt van een gekwalificeerde dienst van elektronische tijdstempel, als de gebruiker van de dienst opteert voor de elektronische weg.]2
� 9. Een vertrouwensdienstverlener kan op geen enkel moment rechtstreeks of onrechtstreeks laten verstaan dat hij een gekwalificeerde vertrouwensdienst verleent als hij zich niet houdt aan de bepalingen van verordening 910/2014, de bepalingen van deze titel en deze van zijn bijlagen, met betrekking tot deze diensten.
� 10. Onder voorbehoud van de toepassing van artikel [3 8.22]3 van het Burgerlijk Wetboek mag een verlener van een dienst van gekwalificeerde of niet gekwalificeerde elektronische tijdstempel op geen enkel moment, rechtstreeks of onrechtstreeks, laten verstaan dat zijn dienst een vaste dagtekening verleent.
� 11. De elektronische handtekening van de certificaathouder kan worden gematerialiseerd in een equivalent dat voldoet aan de eisen van artikel 26 van verordening 910/2014.
� 12. Het elektronische zegel van de certificaathouder kan worden gematerialiseerd in een equivalent dat voldoet aan de eisen van artikel 36 van verordening 910/2014.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 7, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
(2)<W 2016-07-21/40, art. 7, 037; Inwerkingtreding : onbepaald (KB 2016-09-14/06, art. 1)>
(3)<W 2019-04-13/28, art. 38, 090; Inwerkingtreding : 01-11-2020>
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-6669363459f4dba858ecf99e (cited by lk-0142914c-7d30-4e41-bdcb-b37e22ef2f6d, lk-06fbea06-e6de-4830-a49d-6fa645542488, lk-7d89509f-785e-4b54-bbf9-a097e17074cb, lk-ec68e73d-bd7c-4503-87a1-a86a2dc4ec03, lk-fcef39cc-a70f-4e83-b34b-079b4e8e2d20)

```text
02014R0910 — NL — 20.05.2024 — 001.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) Nr. 910/2014 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 23 juli 2014
betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG
(PB L 257 van 28.8.2014, blz. 73)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EU) 2024/1183 VAN HET EUROPEES PARLEMENT EN DE RAAD van 11 april 2024
L 1183
1
30.4.2024
▼B
VERORDENING (EU) Nr. 910/2014 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 23 juli 2014
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-ee85d8ef94877a53fe881aef (context by lk-0142914c-7d30-4e41-bdcb-b37e22ef2f6d, lk-06fbea06-e6de-4830-a49d-6fa645542488, lk-7d89509f-785e-4b54-bbf9-a097e17074cb, lk-ec68e73d-bd7c-4503-87a1-a86a2dc4ec03, lk-fcef39cc-a70f-4e83-b34b-079b4e8e2d20)

```text
betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG
HOOFDSTUK I
ALGEMENE BEPALINGEN
▼M1
```

### eidas-regulation-910-2014 p-d07495a11a7f74cc67658144 (cited by lk-06fbea06-e6de-4830-a49d-6fa645542488)

```text
Artikel 26
Eisen voor geavanceerde elektronische handtekeningen
Een geavanceerde elektronische handtekening voldoet aan de volgende eisen:
a)
zij is op unieke wijze aan de ondertekenaar verbonden;
b)
zij maakt het mogelijk de ondertekenaar te identificeren;
c)
zij komt tot stand met gegevens voor het aanmaken van elektronische handtekeningen die de ondertekenaar, met een hoog vertrouwensniveau, onder zijn uitsluitende controle kan gebruiken, en
d)
zij is op zodanige wijze aan de daarmee ondertekende gegevens verbonden, dat elke wijziging achteraf van de gegevens kan worden opgespoord.
```

### eidas-regulation-910-2014 p-db5e991f4f8c725d9ef78c0b (context by lk-06fbea06-e6de-4830-a49d-6fa645542488)

```text
het aanmaken, verifiëren en valideren van elektronische handtekeningen, elektronische zegels of elektronische tijdstempels, diensten voor elektronisch aangetekende bezorging en op deze diensten betrekking hebbende certificaten of
b)
het aanmaken, verifiëren en valideren van certificaten voor authenticatie van websites, of
c)
het bewaren van elektronische handtekeningen, zegels of certificaten die op deze diensten betrekking hebben;
17. „gekwalificeerde vertrouwensdienst”: een vertrouwensdienst die voldoet aan de toepasselijke eisen zoals vastgelegd in deze verordening;
18. „conformiteitsbeoordelingsinstantie”: een instantie omschreven in artikel 2, punt 13, van Verordening (EG) nr. 765/2008, die in overeenstemming met die verordening geaccrediteerd is om een conformiteitsbeoordeling te verrichten van een gekwalificeerde verlener van vertrouwensdiensten en van de door hem verleende vertrouwensdiensten;
19. „verlener van vertrouwensdiensten”: een natuurlijke persoon of rechtspersoon die een of meer vertrouwensdiensten verleent als een gekwalificeerde of als een niet-gekwalificeerde verlener van vertrouwensdiensten;
20. „gekwalificeerde verlener van vertrouwensdiensten”: een verlener van vertrouwensdiensten die één of meerdere gekwalificeerde vertrouwensdiensten verleent en van het toezichthoudende orgaan de status van gekwalificeerde heeft gekregen;
21. „product”: software of hardware, of relevante componenten van hardware of software, die bedoeld zijn om te worden gebruikt voor de verlening van vertrouwensdiensten;
22. „middel voor het aanmaken van elektronische handtekeningen”: geconfigureerde software of hardware die wordt gebruikt om een elektronische handtekening aan te maken;
23. „gekwalificeerd middel voor het aanmaken van elektronische handtekeningen”: een middel voor het aanmaken van elektronische handtekeningen dat voldoet aan de eisen van bijlage II;
24. „aanmaker van een zegel”: een rechtspersoon die een elektronisch zegel aanmaakt;
25. „elektronisch zegel”: gegevens in elektronische vorm die gehecht zijn aan of logisch verbonden zijn met andere gegevens in elektronische vorm en die worden gebruikt om de oorsprong en integriteit daarvan te waarborgen;
26. „geavanceerd elektronisch zegel”: een elektronisch zegel dat voldoet aan de eisen in artikel 36;
27. „gekwalificeerd elektronisch zegel”: een geavanceerd elektronisch zegel dat aangemaakt is door een gekwalificeerd middel voor het aanmaken van elektronische zegels en dat gebaseerd is op een gekwalificeerd certificaat voor elektronische zegels;
28. „gegevens voor het aanmaken van elektronische zegels”: unieke gegevens die door de aanmaker van het elektronische zegel worden gebruikt om een elektronisch zegel aan te maken;
29. „certificaat voor elektronische zegels”: een elektronische attestering die valideringsgegevens van elektronische zegels aan een rechtspersoon verbindt en de naam van die rechtspersoon bevestigt;
30. „gekwalificeerd certificaat voor elektronische zegels”: een certificaat voor een elektronische zegel dat is afgegeven door een gekwalificeerde verlener van vertrouwensdiensten en voldoet aan de eisen van bijlage III;
31. „middel voor het aanmaken van elektronische zegels”: geconfigureerde software of hardware die wordt gebruikt om een elektronisch zegel aan te maken;
```

### eidas-regulation-910-2014 p-720d2bb18bd6e01bfcf6d559 (context by lk-06fbea06-e6de-4830-a49d-6fa645542488, lk-5de542cc-1ea7-4dfc-8964-06f0112365eb, lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb)

```text
Artikel 27
Elektronische handtekeningen in openbare diensten
1. Indien een lidstaat een geavanceerde elektronische handtekening vereist voor het gebruik van een door of namens een openbare instantie aangeboden onlinedienst, erkent die lidstaat geavanceerde elektronische handtekeningen, geavanceerde elektronische handtekeningen gebaseerd op een gekwalificeerd certificaat voor elektronische handtekeningen, en gekwalificeerde elektronische handtekeningen, op zijn minst in de formaten of gebruikmakend van methoden die zijn gedefinieerd in de in lid 5 bedoelde uitvoeringshandelingen.
2. Indien een lidstaat een op een gekwalificeerd certificaat gebaseerde geavanceerde elektronische handtekening vereist voor het gebruik van een door of namens een openbare instantie aangeboden onlinedienst, erkent die lidstaat geavanceerde elektronische handtekeningen gebaseerd op een gekwalificeerd certificaat en gekwalificeerde elektronische handtekeningen, op zijn minst in de formaten of gebruikmakend van de methoden die zijn gedefinieerd in de in lid 5 bedoelde uitvoeringshandelingen.
3. De lidstaten vereisen voor grensoverschrijdend gebruik bij een door een openbare instantie aangeboden onlinedienst geen elektronische handtekening van een hoger betrouwbaarheidsniveau dan een gekwalificeerde elektronische handtekening.
4. De Commissie kan door middel van uitvoeringshandelingen referentienummers vaststellen voor normen inzake geavanceerde elektronische handtekeningen. Indien een geavanceerde elektronische handtekening aan die normen voldoet, wordt zij geacht in overeenstemming te zijn met de in de leden 1 en 2 van dit artikel en in artikel 26, bedoelde vereisten voor geavanceerde elektronische handtekeningen. Deze uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 48, lid 2, bedoelde onderzoeksprocedure.
5. Uiterlijk op 18 september 2015, rekening houdend met bestaande praktijken, normen en rechtshandelingen van de Unie, definieert de Commissie door middel van uitvoeringshandelingen referentieformaten van geavanceerde elektronische handtekeningen of referentiemethoden wanneer alternatieve formaten worden gebruikt. Deze uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-f73bc961f64324137555f06d (context by lk-06fbea06-e6de-4830-a49d-6fa645542488)

```text
10.
Een in een lidstaat verleende gekwalificeerde elektronische archiveringsdienst wordt in alle andere lidstaten erkend als een gekwalificeerde elektronische archiveringsdienst.
11.
Een in een lidstaat verstrekt gekwalificeerd elektronisch register wordt in alle andere lidstaten erkend als een gekwalificeerd elektronisch register.
▼B
AFDELING 4
Elektronische handtekeningen
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-3318ae33ffca77bf31a5a82c (cited by lk-06fbea06-e6de-4830-a49d-6fa645542488)

```text
Artikel 25
Rechtsgevolgen van elektronische handtekeningen
1.
Het rechtsgevolg van een elektronische handtekening en de toelaatbaarheid ervan als bewijsmiddel in gerechtelijke procedures mogen niet worden ontkend louter op grond van het feit dat de handtekening elektronisch is of niet aan de eisen voor gekwalificeerde elektronische handtekeningen voldoet.
2.
Een gekwalificeerde elektronische handtekening heeft hetzelfde rechtsgevolg als een handgeschreven handtekening.
▼M1 —————
▼B
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-31287c6048bc3d563ae7b3bd (cited by lk-06fbea06-e6de-4830-a49d-6fa645542488)

```text
Artikel 26
Eisen voor geavanceerde elektronische handtekeningen
►M1 ◄
Een geavanceerde elektronische handtekening voldoet aan de volgende eisen:
a)
zij is op unieke wijze aan de ondertekenaar verbonden;
b)
zij maakt het mogelijk de ondertekenaar te identificeren;
c)
zij komt tot stand met gegevens voor het aanmaken van elektronische handtekeningen die de ondertekenaar, met een hoog vertrouwensniveau, onder zijn uitsluitende controle kan gebruiken, en
d)
zij is op zodanige wijze aan de daarmee ondertekende gegevens verbonden, dat elke wijziging achteraf van de gegevens kan worden opgespoord.
▼M1
2.
Uiterlijk op 21 mei 2026 beoordeelt de Commissie of uitvoeringshandelingen moeten worden vastgesteld met daarin een lijst met referentienormen en, waar nodig, specificaties en procedures voor geavanceerde elektronische handtekeningen. Op basis van die beoordeling kan de Commissie dergelijke uitvoeringshandelingen vaststellen. Indien een geavanceerde elektronische handtekening aan de toepasselijke normen, specificaties en procedures voldoet, wordt aangenomen dat er overeenstemming is met de eisen voor geavanceerde elektronische handtekeningen. De uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
▼B
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-161dd191316140187eb30e2e (context by lk-06fbea06-e6de-4830-a49d-6fa645542488, lk-7d89509f-785e-4b54-bbf9-a097e17074cb, lk-fcef39cc-a70f-4e83-b34b-079b4e8e2d20)

```text
Artikel 1
Onderwerp
Doel van deze verordening is te zorgen voor een goede werking van de interne markt en voor een passend niveau van beveiliging van de in de hele Unie gebruikte elektronische identificatiemiddelen en vertrouwensdiensten, opdat natuurlijke en rechtspersonen in de hele Unie het recht op veilige deelname aan de digitale samenleving en de toegang tot publieke en private onlinediensten gemakkelijker kunnen uitoefenen. Daartoe wordt bij deze verordening het volgende vastgesteld:
a)
de voorwaarden waaronder de lidstaten elektronische identificatiemiddelen van natuurlijke personen en rechtspersonen die onder een aangemeld stelsel voor elektronische identificatie van een andere lidstaat vallen, moeten erkennen, en Europese portemonnees voor digitale identiteit moeten verstrekken en erkennen;
b)
regels voor vertrouwensdiensten, met name voor elektronische transacties;
c)
een juridisch kader voor elektronische handtekeningen, elektronische zegels, elektronische tijdstempels, elektronische documenten, diensten voor elektronisch aangetekende bezorging en certificatendiensten voor websiteauthenticatie, elektronische archivering en elektronische attestering van attributen, middelen voor het aanmaken van elektronische handtekeningen en middelen voor het aanmaken van elektronische zegels, en elektronische registers.
▼B
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-78fab9a7c0806617578c78c7 (cited by lk-06fbea06-e6de-4830-a49d-6fa645542488, lk-7d89509f-785e-4b54-bbf9-a097e17074cb, lk-fcef39cc-a70f-4e83-b34b-079b4e8e2d20)

```text
Artikel 2
Toepassingsgebied
▼M1
1.
Deze verordening is van toepassing op stelsels voor elektronische identificatie die worden aangemeld door een lidstaat, op door de lidstaten verstrekte Europese portemonnees voor digitale identiteit en op verleners van vertrouwensdiensten die in de Unie zijn gevestigd.
▼B
2.
Deze verordening is niet van toepassing op de verlening van vertrouwensdiensten die uitsluitend in systemen die gesloten zijn als gevolg van nationaal recht of overeenkomsten tussen een welbepaalde groep deelnemers.
▼M1
3.
Deze verordening doet geen afbreuk aan Unie- of nationaal recht dat betrekking heeft op de totstandkoming en geldigheid van contracten, andere wettelijke of procedurele vormverplichtingen dan wel sectorspecifieke vormvereisten.
4.
Deze verordening doet geen afbreuk aan Verordening (EU) 2016/679 van het Europees Parlement en de Raad ( 1 ).
▼B
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-a1ade3c3f134a14dc089273c (context by lk-06fbea06-e6de-4830-a49d-6fa645542488, lk-7d89509f-785e-4b54-bbf9-a097e17074cb, lk-fcef39cc-a70f-4e83-b34b-079b4e8e2d20)

```text
Artikel 3
Definities
Voor de doelstellingen van deze verordening, zijn de volgende definities van toepassing:
▼M1
1.
„elektronische identificatie” : het proces van het gebruiken van persoonsidentificatiegegevens in elektronische vorm die op unieke wijze een natuurlijke of rechtspersoon, of een natuurlijke persoon die een andere natuurlijke persoon of een rechtspersoon vertegenwoordigt, aanduiden;
2.
„elektronisch identificatiemiddel” : een materiële en/of immateriële eenheid die persoonsidentificatiegegevens bevat en voor authenticatie bij een onlinedienst of, in voorkomend geval, een offlinedienst wordt gebruikt;
3.
„persoonsidentificatiegegevens” : een reeks gegevens die overeenkomstig het Unie- of nationaal recht is uitgegeven en aan de hand waarvan de identiteit van een natuurlijke of rechtspersoon, of van een natuurlijke persoon die een andere natuurlijke persoon of een rechtspersoon vertegenwoordigt, kan worden vastgesteld;
4.
„stelsel voor elektronische identificatie” : een stelsel voor elektronische identificatie waarbinnen elektronische identificatiemiddelen worden uitgegeven aan natuurlijke personen, rechtspersonen of natuurlijke personen die andere natuurlijke of rechtspersonen vertegenwoordigen;
5.
„authenticatie” : een elektronisch proces dat de bevestiging van de elektronische identificatie van een natuurlijke of rechtspersoon, of de bevestiging van de oorsprong en integriteit van gegevens in elektronische vorm mogelijk maakt;
▼M1
5a.
„gebruiker” : een natuurlijke of rechtspersoon, of een natuurlijke persoon die een andere natuurlijke persoon of een rechtspersoon vertegenwoordigt, die gebruikmaakt van overeenkomstig deze verordening verleende vertrouwensdiensten of verstrekte elektronische identificatiemiddelen;
▼M1
6.
„vertrouwende partij” : een natuurlijke of rechtspersoon die vertrouwt op elektronische identificatie, Europese portemonnees voor digitale identiteit of andere elektronische identificatiemiddelen, of op een vertrouwensdienst;
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-78c3b44df7da5ddc0de2e9da (cited by lk-06fbea06-e6de-4830-a49d-6fa645542488)

```text
▼B
7.
„openbare instantie” : een staat, regionale of lokale overheden, publiekrechtelijke instellingen en samenwerkingsverbanden bestaand uit één of meer van deze overheidsinstanties of een of meer van deze publiekrechtelijke instellingen, of een private entiteit die door ten minste een van deze autoriteiten, publiekrechtelijke instellingen of verenigingen is gemachtigd tot het verlenen van openbare diensten, wanneer zij in die hoedanigheid optreden;
8.
„publiekrechtelijke instelling” : een instelling volgens de definitie in punt 4 van artikel 2, lid 1, van Richtlijn 2014/24/EU van het Europees Parlement en de Raad ( 2 );
9.
„ondertekenaar” : een natuurlijke persoon die een elektronische handtekening aanmaakt;
10.
„elektronische handtekening” : gegevens in elektronische vorm die gehecht zijn aan of logisch verbonden zijn met andere gegevens in elektronische vorm en die door de ondertekenaar worden gebruikt om te ondertekenen;
11.
„geavanceerde elektronische handtekening” : een elektronische handtekening die voldoet aan de eisen in artikel 26;
12.
„gekwalificeerde elektronische handtekening” : een geavanceerde elektronische handtekening die is aangemaakt met een gekwalificeerd middel voor het aanmaken van elektronische handtekeningen en die gebaseerd is op een gekwalificeerd certificaat voor elektronische handtekeningen;
13.
„gegevens voor het aanmaken van elektronische handtekeningen” : unieke gegevens die door de ondertekenaar worden gebruikt om een elektronische handtekening aan te maken;
14.
„certificaat voor elektronische handtekeningen” : een elektronische attestering die valideringsgegevens voor elektronische handtekeningen aan een natuurlijke persoon koppelt en ten minste de naam of het pseudoniem van die persoon bevestigt;
15.
„gekwalificeerd certificaat voor elektronische handtekeningen” : een certificaat voor elektronische handtekeningen, dat is afgegeven door een gekwalificeerde verlener van vertrouwensdiensten en voldoet aan de eisen van bijlage I;
▼M1
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-6c6143bb73c1ee9d95953493 (context by lk-06fbea06-e6de-4830-a49d-6fa645542488)

```text
16.
„vertrouwensdienst” :
een elektronische dienst die gewoonlijk tegen betaling wordt verricht en uit een van de volgende elementen bestaat:
a)
het uitgeven van certificaten voor elektronische handtekeningen, certificaten voor elektronische zegels, certificaten voor websiteauthenticatie of certificaten voor het verlenen van andere vertrouwensdiensten;
b)
het valideren van certificaten voor elektronische handtekeningen, certificaten voor elektronische zegels, certificaten voor websiteauthenticatie of certificaten voor het verlenen van andere vertrouwensdiensten;
c)
het aanmaken van elektronische handtekeningen of elektronische zegels;
d)
het valideren van elektronische handtekeningen of elektronische zegels;
e)
het bewaren van elektronische handtekeningen, elektronische zegels, certificaten voor elektronische handtekeningen of certificaten voor elektronische zegels;
f)
het beheer van middelen voor het op afstand aanmaken van elektronische handtekeningen of middelen voor het op afstand aanmaken van elektronische zegels;
g)
het uitgeven van elektronische attesteringen van attributen;
h)
het valideren van elektronische attesteringen van attributen;
i)
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-a269a5cb43af42cae11c389f (context by lk-06fbea06-e6de-4830-a49d-6fa645542488, lk-5de542cc-1ea7-4dfc-8964-06f0112365eb, lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb)

```text
Artikel 27
Elektronische handtekeningen in openbare diensten
1.
Indien een lidstaat een geavanceerde elektronische handtekening vereist voor het gebruik van een door of namens een openbare instantie aangeboden onlinedienst, erkent die lidstaat geavanceerde elektronische handtekeningen, geavanceerde elektronische handtekeningen gebaseerd op een gekwalificeerd certificaat voor elektronische handtekeningen, en gekwalificeerde elektronische handtekeningen, op zijn minst in de formaten of gebruikmakend van methoden die zijn gedefinieerd in de in lid 5 bedoelde uitvoeringshandelingen.
2.
Indien een lidstaat een op een gekwalificeerd certificaat gebaseerde geavanceerde elektronische handtekening vereist voor het gebruik van een door of namens een openbare instantie aangeboden onlinedienst, erkent die lidstaat geavanceerde elektronische handtekeningen gebaseerd op een gekwalificeerd certificaat en gekwalificeerde elektronische handtekeningen, op zijn minst in de formaten of gebruikmakend van de methoden die zijn gedefinieerd in de in lid 5 bedoelde uitvoeringshandelingen.
3.
De lidstaten vereisen voor grensoverschrijdend gebruik bij een door een openbare instantie aangeboden onlinedienst geen elektronische handtekening van een hoger betrouwbaarheidsniveau dan een gekwalificeerde elektronische handtekening.
▼M1 —————
▼B
5.
Uiterlijk op 18 september 2015, rekening houdend met bestaande praktijken, normen en rechtshandelingen van de Unie, definieert de Commissie door middel van uitvoeringshandelingen referentieformaten van geavanceerde elektronische handtekeningen of referentiemethoden wanneer alternatieve formaten worden gebruikt. Deze uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
```

### eidas-regulation-910-2014 p-c947b9ae3d5d6d6f23268da5 (cited by lk-5de542cc-1ea7-4dfc-8964-06f0112365eb, lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb)

```text
Artikel 28
Gekwalificeerde certificaten voor elektronische handtekeningen
1. Gekwalificeerde certificaten voor elektronische handtekeningen voldoen aan de in bijlage I vastgestelde eisen.
2. Voor gekwalificeerde certificaten voor elektronische handtekeningen gelden geen dwingende eisen die strenger zijn dan de in bijlage I vastgestelde eisen.
3. Gekwalificeerde certificaten voor elektronische handtekeningen kunnen facultatieve aanvullende specifieke attributen hebben. Die attributen hebben geen invloed op de interoperabiliteit en de erkenning van gekwalificeerde elektronische handtekeningen.
4. Indien een gekwalificeerd certificaat voor elektronische handtekeningen na initiële activering wordt ingetrokken, verliest het zijn geldigheid vanaf het moment van de intrekking en kan de status ervan in geen geval worden hersteld.
5. Behoudens de hierna volgende voorwaarden kunnen lidstaten nationale regels vaststellen inzake de tijdelijke schorsing van een gekwalificeerd certificaat voor elektronische handtekeningen:
a)
indien een gekwalificeerd certificaat voor elektronische handtekeningen tijdelijk is geschorst, verliest dit certificaat gedurende de periode van de schorsing zijn geldigheid;
b)
de periode van schorsing wordt duidelijk aangegeven in de certificatendatabank en de schorsingsstatus is, gedurende de schorsingsperiode, zichtbaar vanuit de dienst die informatie over de status van het certificaat geeft.
6. De Commissie kan door middel van uitvoeringshandelingen referentienummers vaststellen voor normen inzake gekwalificeerde certificaten voor elektronische handtekeningen. Indien een gekwalificeerd certificaat voor elektronische handtekeningen aan dergelijke normen voldoet, wordt aangenomen dat er overeenstemming is met de in bijlage I vastgestelde eisen. Deze uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 48, lid 2, bedoelde onderzoeksprocedure.
```

### eidas-regulation-910-2014 p-54820b4fdec60993579a490a (context by lk-5de542cc-1ea7-4dfc-8964-06f0112365eb, lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb)

```text
Artikel 29
Eisen voor gekwalificeerde middelen voor het aanmaken van elektronische handtekeningen
1. Gekwalificeerde middelen voor het aanmaken van elektronische handtekeningen dienen te voldoen aan de in bijlage II vastgestelde eisen.
2. De Commissie kan door middel van uitvoeringshandelingen referentienummers vaststellen voor normen inzake gekwalificeerde middelen voor het aanmaken van elektronische handtekeningen. Indien een gekwalificeerd middel voor het aanmaken van elektronische handtekeningen aan dergelijke normen voldoet, wordt aangenomen dat er overeenstemming is met de in bijlage II vastgestelde eisen. Deze uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 48, lid 2, bedoelde onderzoeksprocedure.
```

### eidas-regulation-910-2014 p-b0dbc21a695e20f3d0645fea (context by lk-5de542cc-1ea7-4dfc-8964-06f0112365eb, lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb)

```text
Artikel 37
Elektronische zegels in openbare diensten
1. Indien een lidstaat een geavanceerd elektronisch zegel vereist voor het gebruik van een door of namens een openbare instantie aangeboden onlinedienst, erkent die lidstaat geavanceerde elektronische zegels, geavanceerde elektronische zegels gebaseerd op een gekwalificeerd certificaat voor elektronische zegels en gekwalificeerde elektronische zegels, op zijn minst in de formaten of gebruikmakend van methoden die zijn gedefinieerd in de in lid 5 bedoelde uitvoeringshandelingen.
2. Indien een lidstaat een op een gekwalificeerd certificaat gebaseerd geavanceerd elektronisch zegel vereist voor het gebruik van een door of namens een openbare instantie aangeboden onlinedienst, erkent die lidstaat geavanceerde elektronische zegels gebaseerd op een gekwalificeerd certificaat en gekwalificeerde elektronische zegels, op zijn minst in de formaten of gebruikmakend van methoden die zijn gedefinieerd in de in lid 5 bedoelde uitvoeringshandelingen.
3. De lidstaten vragen voor grensoverschrijdend gebruik bij een door een openbare instantie aangeboden onlinedienst geen elektronisch zegel van een hoger betrouwbaarheidsniveau dan het gekwalificeerde elektronische zegel.
4. De Commissie kan door middel van uitvoeringshandelingen referentienummers vaststellen voor normen inzake geavanceerde elektronische zegels. Indien een geavanceerd elektronisch zegel aan die normen voldoet, wordt het geacht in overeenstemming te zijn met de in de leden 1 en 2 van dit artikel, en in artikel 36, bedoelde vereisten voor geavanceerde elektronische zegels. Deze uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
5. Uiterlijk op 18 september 2015, en rekening houdend met bestaande praktijken, normen en rechtshandelingen van de Unie, definieert de Commissie door middel van uitvoeringshandelingen referentieformaten van geavanceerde elektronische zegels of referentiemethoden indien alternatieve formaten worden gebruikt. Deze uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
```

### eidas-regulation-910-2014 p-20cef7523ad284bff1369f2c (cited by lk-5de542cc-1ea7-4dfc-8964-06f0112365eb, lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb)

```text
Artikel 38
Gekwalificeerde certificaten voor elektronische zegels
1. Gekwalificeerde certificaten voor elektronische zegels voldoen aan de in bijlage III vastgestelde eisen.
2. Voor gekwalificeerde certificaten voor elektronische zegels gelden geen dwingende eisen die strenger zijn dan de in bijlage III vastgestelde eisen.
3. Gekwalificeerde certificaten voor elektronische zegels kunnen facultatieve aanvullende specifieke attributen hebben. Die attributen hebben geen invloed op de interoperabiliteit en de erkenning van gekwalificeerde elektronische zegels.
4. Indien een gekwalificeerd certificaat voor elektronische zegels na initiële activering wordt ingetrokken, verliest het zijn geldigheid vanaf het moment van de intrekking en kan de status ervan in geen geval worden hersteld.
5. Behoudens de hierna volgende voorwaarden kunnen lidstaten nationale regels vaststellen inzake de tijdelijke schorsing van gekwalificeerde certificaten voor elektronische zegels:
a)
indien een gekwalificeerd certificaat voor elektronische zegels tijdelijk is geschorst, verliest dit certificaat gedurende de periode van de schorsing zijn geldigheid;
b)
de periode van schorsing wordt duidelijk aangegeven in de certificatendatabank en de schorsingsstatus is, gedurende de schorsingsperiode, zichtbaar vanuit de dienst die informatie geeft over de status van het certificaat.
6. De Commissie kan door middel van uitvoeringshandelingen referentienummers opstellen voor normen inzake gekwalificeerde certificaten voor elektronische zegels. Indien een gekwalificeerd certificaat voor elektronisch zegels aan dergelijke normen voldoet, wordt aangenomen dat er overeenstemming is met de in bijlage III vastgestelde eisen. Deze uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
```

### eidas-regulation-910-2014 p-2e8330add7ff924ecfc316e3 (context by lk-5de542cc-1ea7-4dfc-8964-06f0112365eb, lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb)

```text
Artikel 39
Gekwalificeerde middelen voor het aanmaken van elektronische zegels
1. Artikel 29 is van overeenkomstige toepassing op eisen voor gekwalificeerde middelen voor het aanmaken van elektronische zegels.
2. Artikel 30 is van overeenkomstige toepassing op de certificatie van gekwalificeerde middelen voor het aanmaken van elektronische zegels.
3. Artikel 31 is van overeenkomstige toepassing op de publicatie van een lijst van gecertificeerde gekwalificeerde middelen voor het aanmaken van elektronische zegels.
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-bef7d1fcbbf11cc0ae191944 (cited by lk-5de542cc-1ea7-4dfc-8964-06f0112365eb, lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb)

```text
Artikel 28
Gekwalificeerde certificaten voor elektronische handtekeningen
1.
Gekwalificeerde certificaten voor elektronische handtekeningen voldoen aan de in bijlage I vastgestelde eisen.
2.
Voor gekwalificeerde certificaten voor elektronische handtekeningen gelden geen dwingende eisen die strenger zijn dan de in bijlage I vastgestelde eisen.
3.
Gekwalificeerde certificaten voor elektronische handtekeningen kunnen facultatieve aanvullende specifieke attributen hebben. Die attributen hebben geen invloed op de interoperabiliteit en de erkenning van gekwalificeerde elektronische handtekeningen.
4.
Indien een gekwalificeerd certificaat voor elektronische handtekeningen na initiële activering wordt ingetrokken, verliest het zijn geldigheid vanaf het moment van de intrekking en kan de status ervan in geen geval worden hersteld.
5.
Behoudens de hierna volgende voorwaarden kunnen lidstaten nationale regels vaststellen inzake de tijdelijke schorsing van een gekwalificeerd certificaat voor elektronische handtekeningen:
a)
indien een gekwalificeerd certificaat voor elektronische handtekeningen tijdelijk is geschorst, verliest dit certificaat gedurende de periode van de schorsing zijn geldigheid;
b)
de periode van schorsing wordt duidelijk aangegeven in de certificatendatabank en de schorsingsstatus is, gedurende de schorsingsperiode, zichtbaar vanuit de dienst die informatie over de status van het certificaat geeft.
▼M1
6.
Uiterlijk op 21 mei 2025 stelt de Commissie door middel van uitvoeringshandelingen een lijst met referentienormen en, waar nodig, specificaties en procedures vast voor gekwalificeerde certificaten voor elektronische handtekeningen. Indien een gekwalificeerd certificaat voor elektronische handtekeningen aan de toepasselijke normen, specificaties en procedures voldoet, wordt aangenomen dat er overeenstemming is met de in bijlage I vastgelegde eisen. De uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
▼B
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-fcdb95c32ddc97a31a8db0ce (context by lk-5de542cc-1ea7-4dfc-8964-06f0112365eb, lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb)

```text
Artikel 29
Eisen voor gekwalificeerde middelen voor het aanmaken van elektronische handtekeningen
1.
Gekwalificeerde middelen voor het aanmaken van elektronische handtekeningen dienen te voldoen aan de in bijlage II vastgestelde eisen.
▼M1
1 bis.
Het genereren of beheren van de gegevens voor het aanmaken van elektronische handtekeningen of het dupliceren van dergelijke gegevens voor back-updoeleinden mag alleen worden uitgevoerd namens de ondertekenaar, op verzoek van de ondertekenaar, en door een gekwalificeerde verlener van vertrouwensdiensten die een gekwalificeerde vertrouwensdienst voor het beheer van een gekwalificeerd middel voor het op afstand aanmaken van elektronische handtekeningen verleent.
▼B
2.
De Commissie kan door middel van uitvoeringshandelingen referentienummers vaststellen voor normen inzake gekwalificeerde middelen voor het aanmaken van elektronische handtekeningen. Indien een gekwalificeerd middel voor het aanmaken van elektronische handtekeningen aan dergelijke normen voldoet, wordt aangenomen dat er overeenstemming is met de in bijlage II vastgestelde eisen. Deze uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 48, lid 2, bedoelde onderzoeksprocedure.
▼M1
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-1d3214da8f50c5381da03bc9 (context by lk-5de542cc-1ea7-4dfc-8964-06f0112365eb, lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb)

```text
Artikel 37
Elektronische zegels in openbare diensten
1.
Indien een lidstaat een geavanceerd elektronisch zegel vereist voor het gebruik van een door of namens een openbare instantie aangeboden onlinedienst, erkent die lidstaat geavanceerde elektronische zegels, geavanceerde elektronische zegels gebaseerd op een gekwalificeerd certificaat voor elektronische zegels en gekwalificeerde elektronische zegels, op zijn minst in de formaten of gebruikmakend van methoden die zijn gedefinieerd in de in lid 5 bedoelde uitvoeringshandelingen.
2.
Indien een lidstaat een op een gekwalificeerd certificaat gebaseerd geavanceerd elektronisch zegel vereist voor het gebruik van een door of namens een openbare instantie aangeboden onlinedienst, erkent die lidstaat geavanceerde elektronische zegels gebaseerd op een gekwalificeerd certificaat en gekwalificeerde elektronische zegels, op zijn minst in de formaten of gebruikmakend van methoden die zijn gedefinieerd in de in lid 5 bedoelde uitvoeringshandelingen.
3.
De lidstaten vragen voor grensoverschrijdend gebruik bij een door een openbare instantie aangeboden onlinedienst geen elektronisch zegel van een hoger betrouwbaarheidsniveau dan het gekwalificeerde elektronische zegel.
▼M1 —————
▼B
5.
Uiterlijk op 18 september 2015, en rekening houdend met bestaande praktijken, normen en rechtshandelingen van de Unie, definieert de Commissie door middel van uitvoeringshandelingen referentieformaten van geavanceerde elektronische zegels of referentiemethoden indien alternatieve formaten worden gebruikt. Deze uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-1a4a6fb1cbd009fa65359da6 (cited by lk-5de542cc-1ea7-4dfc-8964-06f0112365eb, lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb)

```text
Artikel 38
Gekwalificeerde certificaten voor elektronische zegels
1.
Gekwalificeerde certificaten voor elektronische zegels voldoen aan de in bijlage III vastgestelde eisen.
2.
Voor gekwalificeerde certificaten voor elektronische zegels gelden geen dwingende eisen die strenger zijn dan de in bijlage III vastgestelde eisen.
3.
Gekwalificeerde certificaten voor elektronische zegels kunnen facultatieve aanvullende specifieke attributen hebben. Die attributen hebben geen invloed op de interoperabiliteit en de erkenning van gekwalificeerde elektronische zegels.
4.
Indien een gekwalificeerd certificaat voor elektronische zegels na initiële activering wordt ingetrokken, verliest het zijn geldigheid vanaf het moment van de intrekking en kan de status ervan in geen geval worden hersteld.
5.
Behoudens de hierna volgende voorwaarden kunnen lidstaten nationale regels vaststellen inzake de tijdelijke schorsing van gekwalificeerde certificaten voor elektronische zegels:
a)
indien een gekwalificeerd certificaat voor elektronische zegels tijdelijk is geschorst, verliest dit certificaat gedurende de periode van de schorsing zijn geldigheid;
b)
de periode van schorsing wordt duidelijk aangegeven in de certificatendatabank en de schorsingsstatus is, gedurende de schorsingsperiode, zichtbaar vanuit de dienst die informatie geeft over de status van het certificaat.
▼M1
6.
Uiterlijk op 21 mei 2025 stelt de Commissie door middel van uitvoeringshandelingen een lijst met referentienormen en, waar nodig, specificaties en procedures vast voor gekwalificeerde certificaten voor elektronische zegels. Indien een gekwalificeerd certificaat voor elektronische zegels aan die normen, specificaties en procedures voldoet, wordt aangenomen dat er overeenstemming is met de in bijlage III vastgelegde eisen. Die uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
▼B
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-5bcd14f72bb872eb0228aaa1 (context by lk-5de542cc-1ea7-4dfc-8964-06f0112365eb, lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb)

```text
Artikel 39
Gekwalificeerde middelen voor het aanmaken van elektronische zegels
1.
```

### eidas-regulation-910-2014 p-1cdc1fd20befe5e85eebfdd0 (context by lk-6b8103fc-d100-456c-aa60-b11e5e565805)

```text
Artikel 40
Validering en bewaring van gekwalificeerde elektronische zegels
De artikelen 32, 33 en 34 zijn van overeenkomstige toepassing op de validering en bewaring van gekwalificeerde elektronische zegels.
AFDELING 6
Elektronisch tijdstempel
```

### eidas-regulation-910-2014 p-2eff3b69f4dbce67df4304b6 (cited by lk-6b8103fc-d100-456c-aa60-b11e5e565805)

```text
Artikel 41
Rechtsgevolg van elektronische tijdstempels
1. Het rechtsgevolg van een elektronisch tijdstempel en de toelaatbaarheid ervan als bewijsmiddel in gerechtelijke procedures mogen niet worden ontkend louter op grond van het feit dat het stempel elektronisch is of niet aan de eisen voor gekwalificeerde elektronische tijdstempels voldoet.
2. Voor een gekwalificeerd elektronisch tijdstempel geldt het vermoeden van de juistheid van de aangegeven datum en het aangegeven tijdstip, en van de integriteit van de gegevens waaraan de datum en het tijdstip zijn gekoppeld.
3. Een gekwalificeerd elektronisch tijdstempel, afgegeven in een lidstaat, wordt in alle lidstaten als een gekwalificeerd elektronisch tijdstempel erkend.
```

### eidas-regulation-910-2014 p-720d5fce4991c1e7931a6b28 (context by lk-6b8103fc-d100-456c-aa60-b11e5e565805, lk-a2753752-ef05-4b24-bd5a-4ba04c269e3a)

```text
Artikel 42
Eisen voor gekwalificeerde elektronische tijdstempels
1. Een gekwalificeerd elektronisch tijdstempel voldoet aan de volgende eisen:
a)
het tijdstempel koppelt de datum en het tijdstip op zodanige wijze aan gegevens dat onmerkbare wijziging van de gegevens redelijkerwijs kan worden uitgesloten;
b)
het stempel is gebaseerd op een nauwkeurige tijdsbron die aan de gecoördineerde universele tijd gekoppeld is; en
c)
het stempel wordt ondertekend met behulp van een geavanceerde elektronische handtekening of verzegeld met een geavanceerd elektronisch zegel van de gekwalificeerde verlener van vertrouwensdiensten, of met behulp van een andere gelijkwaardige methode.
2. De Commissie kan door middel van uitvoeringshandelingen referentienummers opstellen voor normen inzake de koppeling van datum en tijdstip aan gegevens en voor nauwkeurige tijdsbronnen. Indien de koppeling van datum en tijdstip aan gegevens en de nauwkeurige tijdsbron aan dergelijke normen voldoen, wordt aangenomen dat er overeenstemming is met de in lid 1 vastgestelde eisen.Deze uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
AFDELING 7
Diensten voor elektronisch aangetekende bezorging
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-176873c91bdc4d565c74b069 (context by lk-6b8103fc-d100-456c-aa60-b11e5e565805)

```text
Artikel 32 bis is van overeenkomstige toepassing op de validering van geavanceerde elektronische zegels op basis van gekwalificeerde certificaten.
▼B
AFDELING 6
Elektronisch tijdstempel
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-5065069b89c2f1874ee58e26 (cited by lk-6b8103fc-d100-456c-aa60-b11e5e565805)

```text
Artikel 41
Rechtsgevolg van elektronische tijdstempels
1.
Het rechtsgevolg van een elektronisch tijdstempel en de toelaatbaarheid ervan als bewijsmiddel in gerechtelijke procedures mogen niet worden ontkend louter op grond van het feit dat het stempel elektronisch is of niet aan de eisen voor gekwalificeerde elektronische tijdstempels voldoet.
2.
Voor een gekwalificeerd elektronisch tijdstempel geldt het vermoeden van de juistheid van de aangegeven datum en het aangegeven tijdstip, en van de integriteit van de gegevens waaraan de datum en het tijdstip zijn gekoppeld.
▼M1 —————
▼B
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-9caf163350a134095d85f502 (context by lk-6b8103fc-d100-456c-aa60-b11e5e565805, lk-a2753752-ef05-4b24-bd5a-4ba04c269e3a)

```text
Artikel 42
Eisen voor gekwalificeerde elektronische tijdstempels
1.
Een gekwalificeerd elektronisch tijdstempel voldoet aan de volgende eisen:
a)
het tijdstempel koppelt de datum en het tijdstip op zodanige wijze aan gegevens dat onmerkbare wijziging van de gegevens redelijkerwijs kan worden uitgesloten;
b)
het stempel is gebaseerd op een nauwkeurige tijdsbron die aan de gecoördineerde universele tijd gekoppeld is; en
c)
het stempel wordt ondertekend met behulp van een geavanceerde elektronische handtekening of verzegeld met een geavanceerd elektronisch zegel van de gekwalificeerde verlener van vertrouwensdiensten, of met behulp van een andere gelijkwaardige methode.
▼M1
1 bis.
Indien de koppeling van datum en tijdstip aan gegevens en de nauwkeurigheid van de tijdsbron aan de in lid 2 bedoelde normen, specificaties en procedures voldoen, wordt aangenomen dat er overeenstemming is met de in lid 1 vastgelegde eisen.
▼M1
2.
Uiterlijk op 21 mei 2025 stelt de Commissie door middel van uitvoeringshandelingen een lijst met referentienormen en, waar nodig, specificaties en procedures vast voor de koppeling van datum en tijdstip aan gegevens en voor de vaststelling van de nauwkeurigheid van tijdsbronnen. De uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
▼B
AFDELING 7
Diensten voor elektronisch aangetekende bezorging
```

### eidas-regulation-910-2014 p-b216dd26bd08484621670ee6 (context by lk-755302d4-db31-4a41-b8cb-31e602d80f32)

```text
Artikel 45
Eisen voor gekwalificeerde certificaten voor websiteauthenticatie
1. Gekwalificeerde certificaten voor authenticatie van websites voldoen aan de in bijlage IV vastgestelde eisen.
2. De Commissie kan door middel van uitvoeringshandelingen referentienummers vaststellen voor normen inzake gekwalificeerde certificaten voor de authenticatie van websites. Indien een gekwalificeerd certificaat voor de authenticatie van websites aan dergelijke normen voldoet, wordt aangenomen dat er overeenstemming is met de in bijlage IV vastgestelde eisen. Deze uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
HOOFDSTUK IV
ELEKTRONISCHE DOCUMENTEN
```

### eidas-regulation-910-2014 p-c44280f6c0ee9b7bfc869be6 (cited by lk-755302d4-db31-4a41-b8cb-31e602d80f32)

```text
Artikel 46
Rechtsgevolgen van elektronische documenten
Het rechtsgevolg van een elektronisch document en de toelaatbaarheid ervan als bewijsmiddel in gerechtelijke procedures mogen niet worden ontkend louter op grond van het feit dat het document elektronisch is.
HOOFDSTUK V
BEVOEGDHEIDSDELEGATIES EN UITVOERINGSBEPALINGEN
```

### eidas-regulation-910-2014 p-4b8c32af005c43cda31b3c79 (context by lk-755302d4-db31-4a41-b8cb-31e602d80f32)

```text
Artikel 47
Uitoefening van de bevoegdheidsdelegatie
1. De bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend onder de in dit artikel neergelegde voorwaarden.
2. De in artikel 30, lid 4, bedoelde bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend voor onbepaalde duur met ingang van 17 september 2014.
3. Het Europees Parlement of de Raad kan de in artikel 30, lid 4, bedoelde bevoegdheidsdelegatie te allen tijde intrekken. Het besluit tot intrekking beëindigt de delegatie van de in dat besluit genoemde bevoegdheid. Het wordt van kracht op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie of op een daarin genoemde latere datum. Het laat de geldigheid van de reeds van kracht zijnde gedelegeerde handelingen onverlet.
4. Zodra de Commissie een gedelegeerde handeling vaststelt, doet zij daarvan gelijktijdig kennisgeving aan het Europees Parlement en de Raad.
5. Een overeenkomstig artikel 30, lid 4, vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van twee maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad daartegen bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken. Die termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd.
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-e657efc76f99efc74e4a744c (context by lk-755302d4-db31-4a41-b8cb-31e602d80f32)

```text
Artikel 45 terdecies
Eisen voor gekwalificeerde elektronische registers
1.
Gekwalificeerde elektronische registers voldoen aan de volgende eisen:
a)
zij worden aangemaakt en beheerd door een of meer gekwalificeerde verleners van vertrouwensdiensten;
b)
zij stellen de oorsprong van de gegevensbestanden in het register vast;
c)
zij waarborgen de unieke chronologische volgorde van de gegevensbestanden in het register;
d)
zij slaan de gegevens op zodanige wijze op dat elke wijziging achteraf van de gegevens onmiddellijk kan worden opgespoord, en waarborgen zo de integriteit ervan in de tijd.
2.
Indien een elektronisch register aan de in lid 3 bedoelde normen, specificaties en procedures voldoet, wordt aangenomen dat er overeenstemming is met de in lid 1 vastgelegde eisen.
3.
Uiterlijk op 21 mei 2025 stelt de Commissie door middel van uitvoeringshandelingen een lijst met referentienormen en, waar nodig, specificaties en procedures vast voor de in lid 1 van dit artikel vastgelegde eisen. De uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
▼B
HOOFDSTUK IV
ELEKTRONISCHE DOCUMENTEN
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-0203f0c6dac63c7c94cd6f25 (cited by lk-755302d4-db31-4a41-b8cb-31e602d80f32)

```text
Artikel 46
Rechtsgevolgen van elektronische documenten
Het rechtsgevolg van een elektronisch document en de toelaatbaarheid ervan als bewijsmiddel in gerechtelijke procedures mogen niet worden ontkend louter op grond van het feit dat het document elektronisch is.
▼M1
HOOFDSTUK IV BIS
GOVERNANCEKADER
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-64985c7763bd2bba5df612fd (context by lk-755302d4-db31-4a41-b8cb-31e602d80f32)

```text
Artikel 46 bis
Toezicht op het Rechtskader voor Europese portemonnees voor digitale identiteit
1.
De lidstaten wijzen een of meer op hun grondgebied gevestigde toezichthoudende organen aan.
De uit hoofde van de eerste alinea aangewezen toezichthoudende organen krijgen de noodzakelijke bevoegdheden en toereikende middelen om hun taken doeltreffend, efficiënt en onafhankelijk te kunnen uitvoeren.
2.
De lidstaten stellen de Commissie in kennis van de namen en adressen van hun overeenkomstig lid 1 aangewezen toezichthoudende organen en van alle latere wijzigingen daarvan. De Commissie maakt een lijst bekend van de aangemelde toezichthoudende organen.
3.
De rol van de overeenkomstig lid 1 aangewezen of opgerichte toezichthoudende organen is:
a)
toezicht te houden op in de aanwijzende lidstaat gevestigde aanbieders van Europese portemonnees voor digitale identiteit en door middel van toezichthoudende activiteiten vooraf en achteraf te waarborgen dat die aanbieders en door hen aangeboden Europese portemonnees voor digitale identiteit voldoen aan de eisen in deze verordening;
b)
indien nodig maatregelen te nemen ten aanzien van op het grondgebied van de aanwijzende lidstaat gevestigde aanbieders van Europese portemonnees voor digitale identiteit door middel van toezichthoudende activiteiten achteraf, wanneer zij ervan in kennis worden gesteld dat aanbieders of door hen aangeboden Europese portemonnees voor digitale identiteit inbreuk maken op deze verordening.
4.
De taken van de overeenkomstig lid 1 aangewezen toezichthoudende organen zijn met name:
a)
samenwerken met andere toezichthoudende organen en bijstand verlenen aan die organen overeenkomstig artikelen 46 quater en 46 sexies;
b)
de nodige informatie opvragen om toezicht te houden op de naleving van deze verordening;
c)
```

### eidas-regulation-910-2014 p-710a2c0ff68f21b06c03aeb9 (cited by lk-a2753752-ef05-4b24-bd5a-4ba04c269e3a)

```text
Artikel 43
Rechtsgevolg van een dienst voor elektronisch aangetekende bezorging
1. Het rechtsgevolg en toelaatbaarheid als bewijsmiddel in gerechtelijke procedures van gegevens die via een dienst voor elektronisch aangetekende bezorging verstuurd en ontvangen worden, mogen niet worden ontkend louter op grond van het feit dat de dienst elektronisch is of niet aan de eisen voor de gekwalificeerde dienst voor elektronisch aangetekende bezorging voldoet.
2. Voor gegevens die via een gekwalificeerde dienst voor elektronisch aangetekende bezorging worden verstuurd en ontvangen, geldt het vermoeden van integriteit van de gegevens, van de verzending van die gegevens door de geïdentificeerde afzender, van de ontvangst daarvan door de geïdentificeerde geadresseerde, en van de nauwkeurigheid van de datum en het tijdstip van verzending en van ontvangst, zoals aangegeven door de gekwalificeerde dienst voor elektronisch aangetekende bezorging.
```

### eidas-regulation-910-2014 p-86fa730f65ee2d2d54842f79 (context by lk-a2753752-ef05-4b24-bd5a-4ba04c269e3a)

```text
Artikel 44
Eisen voor gekwalificeerde diensten voor elektronisch aangetekende bezorging
1. Gekwalificeerde diensten voor elektronisch aangetekende bezorging voldoen aan de volgende eisen:
a)
zij worden verleend door een of meer gekwalificeerde verleners van vertrouwensdiensten;
b)
zij bevestigen op een hoog vertrouwensniveau de identiteit van de zender;
c)
zij bevestigen de identiteit van de geadresseerde, alvorens de gegevens te bezorgen;
d)
het verzenden en ontvangen van gegevens wordt beveiligd door een geavanceerde elektronische handtekening of een geavanceerd elektronisch zegel van een gekwalificeerde verlener van vertrouwensdiensten, en wel op zodanige wijze dat onmerkbare wijziging van gegevens kan worden uitgesloten;
e)
de verzender en de geadresseerde van de gegevens worden op duidelijke wijze in kennis gesteld van eventuele wijzigingen van de gegevens die nodig zijn voor het verzenden of ontvangen van de gegevens;
f)
de datum en het tijdstip van verzenden, ontvangen en wijzigen van gegevens worden aangegeven met een gekwalificeerd elektronisch tijdstempel.
Wanneer gegevens overgedragen worden tussen twee of meer gekwalificeerde verleners van vertrouwensdiensten, zijn de eisen onder a) tot en met f) van toepassing op alle gekwalificeerde verleners van vertrouwensdiensten.
2. De Commissie kan door middel van uitvoeringshandelingen referentienummers vaststellen voor normen inzake processen voor het verzenden en ontvangen van gegevens. Indien het proces voor het verzenden en ontvangen van gegevens aan dergelijke normen voldoet, wordt aangenomen dat er overeenstemming is met de in lid 1 vastgestelde eisen. Deze uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
AFDELING 8
Authenticatie van websites
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-2513523c2099dd890e788723 (cited by lk-a2753752-ef05-4b24-bd5a-4ba04c269e3a)

```text
Artikel 43
Rechtsgevolg van een dienst voor elektronisch aangetekende bezorging
1.
Het rechtsgevolg en toelaatbaarheid als bewijsmiddel in gerechtelijke procedures van gegevens die via een dienst voor elektronisch aangetekende bezorging verstuurd en ontvangen worden, mogen niet worden ontkend louter op grond van het feit dat de dienst elektronisch is of niet aan de eisen voor de gekwalificeerde dienst voor elektronisch aangetekende bezorging voldoet.
2.
Voor gegevens die via een gekwalificeerde dienst voor elektronisch aangetekende bezorging worden verstuurd en ontvangen, geldt het vermoeden van integriteit van de gegevens, van de verzending van die gegevens door de geïdentificeerde afzender, van de ontvangst daarvan door de geïdentificeerde geadresseerde, en van de nauwkeurigheid van de datum en het tijdstip van verzending en van ontvangst, zoals aangegeven door de gekwalificeerde dienst voor elektronisch aangetekende bezorging.
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-b44190851f448f565ff84edd (context by lk-a2753752-ef05-4b24-bd5a-4ba04c269e3a)

```text
Artikel 44
Eisen voor gekwalificeerde diensten voor elektronisch aangetekende bezorging
1.
Gekwalificeerde diensten voor elektronisch aangetekende bezorging voldoen aan de volgende eisen:
a)
zij worden verleend door een of meer gekwalificeerde verleners van vertrouwensdiensten;
b)
zij bevestigen op een hoog vertrouwensniveau de identiteit van de zender;
c)
zij bevestigen de identiteit van de geadresseerde, alvorens de gegevens te bezorgen;
d)
het verzenden en ontvangen van gegevens wordt beveiligd door een geavanceerde elektronische handtekening of een geavanceerd elektronisch zegel van een gekwalificeerde verlener van vertrouwensdiensten, en wel op zodanige wijze dat onmerkbare wijziging van gegevens kan worden uitgesloten;
e)
de verzender en de geadresseerde van de gegevens worden op duidelijke wijze in kennis gesteld van eventuele wijzigingen van de gegevens die nodig zijn voor het verzenden of ontvangen van de gegevens;
f)
de datum en het tijdstip van verzenden, ontvangen en wijzigen van gegevens worden aangegeven met een gekwalificeerd elektronisch tijdstempel.
Wanneer gegevens overgedragen worden tussen twee of meer gekwalificeerde verleners van vertrouwensdiensten, zijn de eisen onder a) tot en met f) van toepassing op alle gekwalificeerde verleners van vertrouwensdiensten.
▼M1
1 bis.
Indien het proces voor het verzenden en ontvangen van gegevens aan de in lid 2 bedoelde normen, specificaties en procedures voldoet, wordt aangenomen dat er overeenstemming is met de in lid 1 vastgelegde eisen.
```

### eidas-regulation-910-2014 p-fa1c8cb954ed6b3df06227e9 (context by lk-a7907ff2-51c7-4b95-87b9-811e282340ba)

```text
Artikel 34
Gekwalificeerde bewaringsdienst voor gekwalificeerde elektronische handtekeningen
1. Een gekwalificeerde bewaringsdienst voor gekwalificeerde elektronische handtekeningen kan uitsluitend worden verleend door een gekwalificeerde verlener van vertrouwensdiensten die procedures en technologieën hanteert welke het mogelijk maken de betrouwbaarheid van de gekwalificeerde elektronische handtekeningen te verlengen tot na de technologische geldigheidsduur.
2. De Commissie kan door middel van uitvoeringshandelingen referentienummers vaststellen voor normen inzake de gekwalificeerde bewaringsdienst voor gekwalificeerde elektronische handtekeningen. Indien de voorzieningen voor de gekwalificeerde bewaringsdienst voor gekwalificeerde elektronische handtekeningen aan dergelijke normen voldoen, wordt aangenomen dat er overeenstemming is met de in lid 1 vastgestelde eisen. Deze uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
AFDELING 5
Elektronische zegels
```

### eidas-regulation-910-2014 p-13bae0121e50d1afeba5d5dc (cited by lk-a7907ff2-51c7-4b95-87b9-811e282340ba)

```text
Artikel 35
Rechtsgevolgen van elektronische zegels
1. Het rechtsgevolg van een elektronisch zegel en de toelaatbaarheid ervan als bewijsmiddel in gerechtelijke procedures mogen niet worden ontkend louter op grond van het feit dat het zegel elektronisch is of niet aan de eisen voor gekwalificeerde elektronische zegels voldoet.
2. Voor een gekwalificeerd elektronisch zegel geldt het vermoeden van integriteit van de gegevens en van juistheid van de oorsprong van de gegevens waaraan het gekwalificeerd elektronisch zegel is verbonden.
3. Een gekwalificeerd elektronisch zegel dat op een in een lidstaat afgegeven gekwalificeerd certificaat is gebaseerd, wordt in alle andere lidstaten als een gekwalificeerd elektronisch zegel erkend.
```

### eidas-regulation-910-2014 p-6a31bdee5f385941be0c0eb8 (context by lk-a7907ff2-51c7-4b95-87b9-811e282340ba)

```text
Artikel 36
Eisen voor geavanceerde elektronische zegels
Een geavanceerd elektronisch zegel voldoet aan de volgende eisen:
a)
het is op unieke wijze aan de aanmaker van het zegel verbonden;
b)
het maakt het mogelijk de aanmaker van het zegel te identificeren;
c)
het komt tot stand met gebruikmaking van gegevens voor het aanmaken van elektronische zegels die de aanmaker van het zegel met een hoog vertrouwensniveau onder zijn controle kan gebruiken voor het aanmaken van elektronische zegels;
d)
het is op zodanige wijze aan de gegevens waarop zij betrekking heeft verbonden, dat elke wijziging achteraf van de gegevens kan worden opgespoord.
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-2397881a75fdd84455c00dd7 (context by lk-a7907ff2-51c7-4b95-87b9-811e282340ba)

```text
Artikel 34
Gekwalificeerde bewaringsdienst voor gekwalificeerde elektronische handtekeningen
1.
Een gekwalificeerde bewaringsdienst voor gekwalificeerde elektronische handtekeningen kan uitsluitend worden verleend door een gekwalificeerde verlener van vertrouwensdiensten die procedures en technologieën hanteert welke het mogelijk maken de betrouwbaarheid van de gekwalificeerde elektronische handtekeningen te verlengen tot na de technologische geldigheidsduur.
▼M1
1 bis.
Indien de voorzieningen voor de gekwalificeerde bewaringsdienst voor gekwalificeerde elektronische handtekeningen aan de in lid 2 bedoelde normen, specificaties en procedures voldoen, wordt aangenomen dat er overeenstemming is met de in lid 1 vastgelegde eisen.
▼M1
2.
Uiterlijk op 21 mei 2025 stelt de Commissie door middel van uitvoeringshandelingen een lijst met referentienormen en, waar nodig, specificaties en procedures vast voor de gekwalificeerde bewaringsdienst voor gekwalificeerde elektronische handtekeningen. De uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
▼B
AFDELING 5
Elektronische zegels
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-9a994d105d690a6938045789 (cited by lk-a7907ff2-51c7-4b95-87b9-811e282340ba)

```text
Artikel 35
Rechtsgevolgen van elektronische zegels
1.
Het rechtsgevolg van een elektronisch zegel en de toelaatbaarheid ervan als bewijsmiddel in gerechtelijke procedures mogen niet worden ontkend louter op grond van het feit dat het zegel elektronisch is of niet aan de eisen voor gekwalificeerde elektronische zegels voldoet.
2.
Voor een gekwalificeerd elektronisch zegel geldt het vermoeden van integriteit van de gegevens en van juistheid van de oorsprong van de gegevens waaraan het gekwalificeerd elektronisch zegel is verbonden.
▼M1 —————
▼B
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-1f8e08fdcb3f82a9066f44d1 (context by lk-a7907ff2-51c7-4b95-87b9-811e282340ba)

```text
Artikel 36
Eisen voor geavanceerde elektronische zegels
►M1 ◄
Een geavanceerd elektronisch zegel voldoet aan de volgende eisen:
a)
het is op unieke wijze aan de aanmaker van het zegel verbonden;
b)
het maakt het mogelijk de aanmaker van het zegel te identificeren;
c)
het komt tot stand met gebruikmaking van gegevens voor het aanmaken van elektronische zegels die de aanmaker van het zegel met een hoog vertrouwensniveau onder zijn controle kan gebruiken voor het aanmaken van elektronische zegels;
d)
het is op zodanige wijze aan de gegevens waarop zij betrekking heeft verbonden, dat elke wijziging achteraf van de gegevens kan worden opgespoord.
▼M1
2.
Uiterlijk op 21 mei 2026 beoordeelt de Commissie of uitvoeringshandelingen moeten worden vastgesteld met daarin een lijst met referentienormen en, waar nodig, specificaties en procedures voor geavanceerde elektronische zegels. Op basis van die beoordeling kan de Commissie dergelijke uitvoeringshandelingen vaststellen. Indien een geavanceerde elektronische zegel aan die normen, specificaties en procedures voldoet, wordt aangenomen dat er overeenstemming is met de eisen voor geavanceerde elektronische zegels. Die uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
▼B
```

### economic-law-code-2013 p-f8916dbcef1ed57edb521737 (context by lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb)

```text
Art. XII.32. [1 Wanneer er ernstige twijfels bestaan over het behoud van de vertrouwelijkheid van de gegevens voor het aanmaken van een elektronische handtekening of elektronisch zegel of wanneer de in het certificaat opgenomen gegevens niet meer met de werkelijkheid overeenstemmen, dient de houder het certificaat in te trekken.
Wanneer een certificaat van elektronische handtekening of van elektronisch zegel vervalt of ingetrokken wordt, mag de houder na de vervaldatum van het certificaat of na intrekking geen gebruik meer maken van de overeenkomstige gegevens voor het aanmaken van een elektronische handtekening of een elektronisch zegel of om deze gegevens te ondertekenen of te laten certificeren door een andere vertrouwensdienstverlener.
Een maand voor het verval van een gekwalificeerd certificaat brengt de gekwalificeerde vertrouwensdienstverlener de certificaathouder hiervan op de hoogte.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 17, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-81fb9cf859a7ca20d5546096 (cited by lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb)

```text
Art. XII.33. [1 Onder voorbehoud van de eisen van de artikelen 28, paragraaf 5 en 38, paragraaf 5, van verordening 910/2014, kan een gekwalificeerde vertrouwensdienstverlener die gekwalificeerde certificaten aflevert een procedure invoeren voor tijdelijke schorsing van de certificaten die hij aflevert.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 18, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
Hoofdstuk 6. - [1 De vertrouwende partijen van een gekwalificeerde elektronische handtekening of van een gekwalificeerd elektronisch zegel]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 19, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)
Hoofdstuk 7. [1 Stopzetting van de activiteiten van een gekwalificeerde vertrouwensdienstverlener die een of meer gekwalificeerde vertrouwensdiensten verleent]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 22, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-e440a7c04d4d6294994159af (context by lk-ec5e4306-35c9-4556-a7cd-6a5940ff8edb)

```text
Art. XII.36. [1 Onverminderd de artikelen 17, paragraaf 4, punt i) en 24, paragraaf 2, punten h) en i) van verordening 910/2014 moet een gekwalificeerde vertrouwensdienstverlener die een of meer gekwalificeerde vertrouwensdiensten verleent, het Toezichthoudend orgaan binnen een redelijke termijn op de hoogte brengen van zijn bedoeling om ten minste ��n van zijn activiteiten stop te zetten alsook van elke maatregel die of elk feit dat de stopzetting van ten minste ��n van zijn activiteiten tot gevolg kan hebben. In dat geval dient hij de overname ervan te betrachten door een andere gekwalificeerde vertrouwensdienstverlener.
Wanneer de overname van de activiteiten die bestaan in het afleveren van gekwalificeerde certificaten niet mogelijk is, trekt de dienstverlener de certificaten in twee maanden na de houders erover te hebben ingelicht en brengt hij hen op de hoogte van de maatregelen om te voldoen aan de verplichting bepaald in artikel 24, paragraaf 2, punt h) van verordening 910/2014.
Wanneer de overname van de activiteiten bestaande uit een gekwalificeerde elektronische archiveringsdienst niet mogelijk is, licht de dienstverlener onverwijld de gebruikers van zijn dienst in over de datum van stopzetting van de activiteiten alsook van de maatregelen om te voldoen aan de verplichting bepaald in artikel 24, paragraaf 2, punt h) van verordening 910/2014 en biedt hen de mogelijkheid de gegevensbestanden binnen de drie maanden en zonder bijkomende kosten over te dragen naar een andere gekwalificeerde vertrouwensdienstverlener, dan wel zich de gegevens in overeenstemming met artikel XII.38. te laten terugbezorgen.
Wanneer de overname van de activiteiten bestaande uit een dienst van gekwalificeerde elektronische aangetekende zending niet mogelijk is, licht de dienstverlener onverwijld de gebruikers van zijn dienst in over de datum van stopzetting van de activiteiten, alsook over de maatregelen genomen om te voldoen aan de verplichting bedoeld in artikel 24, paragraaf 2, punt h) van verordening 910/2014 en zorgt hij ervoor dat alle verzendingen die voor deze stopzetting werden uitgevoerd, worden doorgestuurd naar de bestemmelingen van de dienst.
Wanneer de overname van de activiteiten bestaande uit een gekwalificeerde dienst van elektronische tijdstempel niet mogelijk is, licht de dienstverlener onverwijld de gebruikers van zijn dienst in over de datum van stopzetting van de activiteiten alsook van de maatregelen genomen om te voldoen aan de verplichting bedoeld in artikel 24, paragraaf 2, punt h) van verordening 910/2014.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 23, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### eidas-regulation-910-2014 p-d30ea3f4b2cf2495e13475da (context by lk-ec68e73d-bd7c-4503-87a1-a86a2dc4ec03)

```text
d)
onderzoek naar ontwikkelingen ter zake in de sector van de elektronische identificatie.
7. De Commissie stelt uiterlijk op 18 maart 2015, door middel van uitvoeringshandelingen, de nodige procedurele voorschriften vast om de in lid 5 en lid 6 bedoelde samenwerking tussen de lidstaten te vergemakkelijken teneinde een hoog op het risiconiveau afgestemde niveau van vertrouwen en veiligheid te waarborgen.
8. De Commissie stelt uiterlijk op 18 september 2015, volgens de criteria in lid 3 en met inachtneming van de resultaten van de samenwerking tussen de lidstaten, uitvoeringshandelingen vast aangaande het lid 4 uitgewerkte interoperabiliteitskader ten behoeve van de vaststelling van eenduidige voorwaarden ter uitvoering van de in lid 1 bedoelde verplichting.
9. De in de leden 7 en 8 van dit artikel bedoelde uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
HOOFDSTUK III
VERTROUWENSDIENSTEN
AFDELING 1
Algemene bepalingen
```

### eidas-regulation-910-2014 p-d0f1e11913ccbe0ebbe03e2c (cited by lk-ec68e73d-bd7c-4503-87a1-a86a2dc4ec03)

```text
Artikel 13
Aansprakelijkheid en bewijslast
1. Onverminderd lid 2 zijn verleners van vertrouwensdiensten aansprakelijk voor opzettelijk of uit onachtzaamheid toegebrachte schade aan een natuurlijke persoon of rechtspersoon die is te wijten aan een verzuim de verplichtingen uit hoofde van deze verordening na te leven.
De bewijslast voor het aantonen van opzet of nalatigheid van een niet gekwalificeerde verlener van vertrouwensdiensten ligt bij de natuurlijke persoon of de rechtspersoon die zich op de in de eerste alinea 1 bedoelde schade beroept.
De opzet of nalatigheid van een gekwalificeerde verlener van vertrouwensdiensten wordt vermoed tenzij die gekwalificeerde verlener van vertrouwensdiensten bewijst dat in de eerste alinea bedoelde schade is ontstaan zonder dat er sprake was van opzet of nalatigheid van die gekwalificeerde verlener van vertrouwensdiensten.
2. Indien verleners van vertrouwensdiensten hun klanten van te voren goed informeren over de beperkingen bij het gebruik van de aangeboden diensten en als deze beperkingen voor derden herkenbaar zijn, zijn verleners van vertrouwensdiensten niet aansprakelijk voor schade die ontstaat door gebruikmaking van diensten die de aangegeven beperkingen overschrijden.
3. De leden 1 en 2 worden toegepast volgens de nationale voorschriften inzake aansprakelijkheid.
```

### eidas-regulation-910-2014 p-6dd43ed8cf290e708a609d51 (context by lk-ec68e73d-bd7c-4503-87a1-a86a2dc4ec03)

```text
Artikel 14
Internationale aspecten
1. Vertrouwensdiensten verstrekt door in een derde land gevestigde verleners van vertrouwensdiensten worden rechtens erkend als gelijkwaardig aan gekwalificeerde vertrouwensdiensten verstrekt door gekwalificeerde, in de Unie gevestigde verleners van vertrouwensdiensten, indien de vertrouwensdiensten die afkomstig zijn uit het derde land worden erkend op grond van een overeenkomst, gesloten tussen de Unie en het betrokken derde land of een internationale organisatie overeenkomstig artikel 218 VWEU.
2. In lid 1 bedoelde overeenkomsten regelen in het bijzonder dat:
a)
de voorschriften die gelden voor in de Unie gevestigde gekwalificeerde verleners van vertrouwensdiensten en de door hen geleverde gekwalificeerde vertrouwensdiensten worden nageleefd door verleners van vertrouwensdiensten in het derde land of de internationale organisaties waarmee de overeenkomst is gesloten, en door de vertrouwensdiensten die zij verlenen;
b)
de door in de Unie gevestigde, gekwalificeerde verleners van vertrouwensdiensten geleverde gekwalificeerde vertrouwensdiensten worden erkend als wettelijk gelijkwaardig aan vertrouwensdiensten van verleners van vertrouwensdiensten in het derde land of de internationale organisatie waarmee de overeenkomst is gesloten.
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-6f9836e5b2ec27b5b1b1e1fa (context by lk-ec68e73d-bd7c-4503-87a1-a86a2dc4ec03)

```text
Artikel 12 ter
Toegang tot hardware- en softwarekenmerken
Indien aanbieders van Europese portemonnees voor digitale identiteit en uitgevende instellingen van aangemelde elektronische identificatiemiddelen die handelen in een commerciële of professionele hoedanigheid en gebruikmaken van kernplatformdiensten zoals gedefinieerd in artikel 2, punt 2), van Verordening (EU) 2022/1925 van het Europees Parlement en de Raad ( 7 ), of bij het aanbieden van diensten voor de Europese portemonnee voor digitale identiteit en elektronische identificatiemiddelen aan eindgebruikers, zakelijke gebruikers zijn zoals gedefinieerd in artikel 2, punt 21), van die verordening, zorgen poortwachters met name ervoor dat zij effectief interoperabel zijn met en ten behoeve van de interoperabiliteit toegang hebben tot dezelfde besturingssystemen, hardware of softwarekenmerken. Dergelijke effectieve interoperabiliteit en toegang worden kosteloos toegestaan en ongeacht of de hardware- of softwarekenmerken deel uitmaken van het besturingssysteem, zoals beschikbaar voor of gebruikt door die poortwachter bij het verlenen van dergelijke diensten, in de zin van artikel 6, lid 7, van Verordening (EU) 2022/1925. Dit artikel laat artikel 5 bis, lid 14, van deze verordening onverlet.
▼B
HOOFDSTUK III
VERTROUWENSDIENSTEN
AFDELING 1
Algemene bepalingen
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-fa78ec51c0bcdff405e8a404 (cited by lk-ec68e73d-bd7c-4503-87a1-a86a2dc4ec03)

```text
Artikel 13
Aansprakelijkheid en bewijslast
▼M1
1.
Niettegenstaande lid 2 van dit artikel en onverminderd Verordening (EU) 2016/679 zijn verleners van vertrouwensdiensten aansprakelijk voor schade die opzettelijk of uit onachtzaamheid wordt veroorzaakt aan natuurlijke of rechtspersonen vanwege een niet-naleving van de verplichtingen krachtens deze verordening. Natuurlijke of rechtspersonen die materiële of immateriële schade hebben geleden als gevolg van een inbreuk op deze verordening door een verlener van vertrouwensdiensten, hebben het recht schadevergoeding te vorderen overeenkomstig het Unierecht en het nationaal recht.
De bewijslast voor het aantonen van opzet of nalatigheid van een niet-gekwalificeerde verlener van vertrouwensdiensten ligt bij de natuurlijke persoon of de rechtspersoon die zich op de in de eerste alinea bedoelde schade beroept.
Opzet of nalatigheid van een gekwalificeerde verlener van vertrouwensdiensten wordt vermoed tenzij die gekwalificeerde verlener van vertrouwensdiensten bewijst dat de in de eerste alinea bedoelde schade is ontstaan zonder dat er sprake was van opzet of nalatigheid van die gekwalificeerde verlener van vertrouwensdiensten.
▼B
2.
Indien verleners van vertrouwensdiensten hun klanten van te voren goed informeren over de beperkingen bij het gebruik van de aangeboden diensten en als deze beperkingen voor derden herkenbaar zijn, zijn verleners van vertrouwensdiensten niet aansprakelijk voor schade die ontstaat door gebruikmaking van diensten die de aangegeven beperkingen overschrijden.
3.
De leden 1 en 2 worden toegepast volgens de nationale voorschriften inzake aansprakelijkheid.
▼M1
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-c48aabd93d36344032e9d23c (context by lk-ec68e73d-bd7c-4503-87a1-a86a2dc4ec03)

```text
Artikel 14
Internationale aspecten
1.
Vertrouwensdiensten verleend door in een derde land gevestigde verleners van vertrouwensdiensten of door een internationale organisatie worden rechtens erkend als gelijkwaardig aan gekwalificeerde vertrouwensdiensten verleend door gekwalificeerde, in de Unie gevestigde verleners van vertrouwensdiensten, indien de vertrouwensdiensten die afkomstig zijn uit het derde land of van de internationale organisatie worden erkend door middel van uitvoeringshandelingen of op grond van een overeenkomst tussen de Unie en het derde land of de internationale organisatie overeenkomstig artikel 218 VWEU.
De in de eerste alinea bedoelde uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
2.
De in lid 1 bedoelde uitvoeringshandelingen en overeenkomst regelen dat de eisen die gelden voor gekwalificeerde verleners van vertrouwensdiensten die in de Unie zijn gevestigd en voor de gekwalificeerde vertrouwensdiensten die zij verlenen, worden nageleefd door de verleners van vertrouwensdiensten in het betrokken derde land of door de internationale organisatie en bij de vertrouwensdiensten die zij verlenen. Derde landen en internationale organisaties moeten met name een vertrouwenslijst van erkende verleners van vertrouwensdiensten opstellen, bijhouden en bekendmaken.
3.
De in lid 1 bedoelde overeenkomst regelt dat de gekwalificeerde vertrouwensdiensten die worden verleend door in de Unie gevestigde gekwalificeerde verleners van vertrouwensdiensten, worden erkend als wettelijk gelijkwaardig aan vertrouwensdiensten van verleners van vertrouwensdiensten in het derde land of door de internationale organisatie waarmee de overeenkomst is gesloten.
```

### email-advertising-royal-decree-2003-04-04 p-b6a8293c03a3e6aae6091354 (context by lk-5a83f675-4851-4c11-aed6-c6a4abcb4245, lk-7d95b2a1-8ba1-4ef1-98e1-3ab652d761e0)

```text
Tekst
```

### email-advertising-royal-decree-2003-04-04 p-945a93915a0e24d5fe9c346b (cited by lk-5a83f675-4851-4c11-aed6-c6a4abcb4245, lk-7d95b2a1-8ba1-4ef1-98e1-3ab652d761e0, lk-fb432fc6-c99b-4f85-aaeb-7d0461593354)

```text
Artikel 1. In afwijking van artikel 14, § 1, eerste lid van de wet van 11 maart 2003 betreffende bepaalde juridische aspecten van de diensten van de informatiemaatschappij, en onverminderd hetgeen bepaald is in artikel 2 van dit besluit, is elke dienstverlener ervan vrijgesteld de voorafgaande toestemming te vragen om reclame per elektronische post te ontvangen :
1° bij zijn klanten, natuurlijke of rechtspersonen, indien elk van de volgende voorwaarden vervuld is :
a) hij heeft rechtstreeks hun elektronische contactgegevens verkregen in het kader van de verkoop van een product of een dienst, mits de wettelijke en reglementaire voorwaarden betreffende de bescherming van de private levenssfeer nageleefd zijn;
b) hij gebruikt de beschouwde elektronische contactgegevens uitsluitend voor gelijkaardige producten of diensten die hijzelf levert;
c) hij geeft aan de klanten, op het ogenblik waarop hun elektronische contactgegevens worden verzameld, de mogelijkheid om zich kosteloos en op gemakkelijke wijze tegen de uitbating te verzetten.
2° bij rechtspersonen als de elektronische contactgegevens die hij met dat doel gebruikt onpersoonlijk zijn.
```

### email-advertising-royal-decree-2003-04-04 p-861aea5805f23d9f547c7603 (cited by lk-5a83f675-4851-4c11-aed6-c6a4abcb4245, lk-7d95b2a1-8ba1-4ef1-98e1-3ab652d761e0, lk-fb432fc6-c99b-4f85-aaeb-7d0461593354)

```text
Art. 2. Ieder persoon kan rechtstreeks aan een bepaalde dienstverlener zonder kosten en zonder een reden op te geven, zijn wil kenbaar maken om van hem geen reclame per elektronische post meer te ontvangen.
De dienstverlener is ertoe verplicht :
1° binnen een redelijke termijn per elektronische post een ontvangstbewijs te geven dat aan de betrokken persoon de registratie van zijn aanvraag bevestigt;
2° binnen een redelijke termijn de nodige maatregelen te nemen om de wil van deze persoon na te leven;
3° lijsten bij te werken met personen die hun wil kenbaar gemaakt hebben om van hem geen reclame per elektronische post te ontvangen.
```

### email-advertising-royal-decree-2003-04-04 p-9f15dadf9f549047380c467b (context by lk-5a83f675-4851-4c11-aed6-c6a4abcb4245, lk-7d95b2a1-8ba1-4ef1-98e1-3ab652d761e0, lk-fb432fc6-c99b-4f85-aaeb-7d0461593354)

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
Dossiernummer : 2003040486
Naar boven
Naar boven
```

### email-advertising-royal-decree-2003-04-04 p-b152d3bf230e14506917cb99 (cited by lk-5a83f675-4851-4c11-aed6-c6a4abcb4245, lk-7d95b2a1-8ba1-4ef1-98e1-3ab652d761e0, lk-fb432fc6-c99b-4f85-aaeb-7d0461593354)

```text
Titel
2003011238
4 APRIL 2003. - Koninklijk besluit tot reglementering van het verzenden van reclame per elektronische post.
Bron: Economie, KMO, Middenstand en Energie
Publicatie: 28 mei 2003
Nummer: 2003011238
bladzijde: 29292
Dossiernummer: 2003-04-04/86
Inwerkingtreding : 28 mei 2003
```

### email-advertising-royal-decree-2003-04-04 p-0332489df9b9a94ba03a563a (context by lk-5a83f675-4851-4c11-aed6-c6a4abcb4245, lk-7d95b2a1-8ba1-4ef1-98e1-3ab652d761e0, lk-fb432fc6-c99b-4f85-aaeb-7d0461593354)

```text
Inhoudstafel
```

### email-advertising-royal-decree-2003-04-04 p-159c1be156b3b7551430bdcf (cited by lk-5a83f675-4851-4c11-aed6-c6a4abcb4245, lk-7d95b2a1-8ba1-4ef1-98e1-3ab652d761e0, lk-fb432fc6-c99b-4f85-aaeb-7d0461593354)

```text
Art. 3. Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt.
```

### email-advertising-royal-decree-2003-04-04 p-496ba8c57f2e2c7ec0ad8d0b (context by lk-5a83f675-4851-4c11-aed6-c6a4abcb4245, lk-7d95b2a1-8ba1-4ef1-98e1-3ab652d761e0)

```text
Art. 4. Onze Minister bevoegd voor Justitie en Onze minister bevoegd voor Economie zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Gegeven te Brussel, 4 april 2003.
ALBERT
Van Koningswege :
De Minister van Economie,
Ch. PICQUE
De Minister van Justitie,
M. VERWILGHEN.
```

### economic-law-code-2013 p-de8b9c97e706f460659482d3 (context by lk-5a83f675-4851-4c11-aed6-c6a4abcb4245, lk-7d95b2a1-8ba1-4ef1-98e1-3ab652d761e0)

```text
Art. XII.12. [1 Onverminderd de overige wettelijke en reglementaire informatievoorschriften voldoet de reclame die deel uitmaakt van een dienst van de informatiemaatschappij, of een dergelijke dienst vormt, aan de volgende voorwaarden :
1� onmiddellijk na de ontvangst ervan is de reclame, vanwege de globale indruk, met inbegrip van de presentatie, duidelijk als zodanig herkenbaar. Indien dit niet het geval is draagt zij leesbaar, goed zichtbaar en ondubbelzinnig de vermelding "reclame";
2� de natuurlijke of rechtspersoon voor wiens rekening de reclame geschiedt, is duidelijk te identificeren;
3� verkoopbevorderende aanbiedingen, zoals aankondigingen van prijsverminderingen en eraan verbonden aanbiedingen, zijn duidelijk als zodanig herkenbaar en de voorwaarden om van deze aanbiedingen gebruik te kunnen maken, zijn gemakkelijk te vervullen en worden duidelijk en ondubbelzinnig aangeduid;
4� verkoopbevorderende wedstrijden of spelen zijn duidelijk als zodanig herkenbaar en de deelnemingsvoorwaarden zijn gemakkelijk te vervullen en worden duidelijk en ondubbelzinnig aangeduid.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-0328e412d586d75d3085e1a5 (cited by lk-5a83f675-4851-4c11-aed6-c6a4abcb4245, lk-7d95b2a1-8ba1-4ef1-98e1-3ab652d761e0)

```text
Art. XII.13. [1 � 1. Het gebruik van elektronische post voor reclame is verboden zonder de voorafgaande, vrije, specifieke en ge�nformeerde toestemming van de geadresseerde van de boodschappen.
Op de gezamenlijke voordracht van de Minister en van de Minister bevoegd voor Justitie, kan de Koning voorzien in uitzonderingen op het verbod als bepaald in het eerste lid.
� 2. Bij het versturen van reclame per elektronische post zorgt de dienstverlener voor het volgende :
1� hij verschaft duidelijke en begrijpelijke informatie over het recht zich te verzetten tegen het ontvangen, in de toekomst, van reclame;
2� hij duidt een geschikt middel aan om dit recht langs elektronische weg effici�nt uit te oefenen en stelt dit middel ter beschikking.
Op de gezamenlijke voordracht van de Minister en van de Minister bevoegd voor Justitie, bepaalt de Koning de modaliteiten volgens dewelke de dienstverleners de wil van de bestemmeling respecteren om niet langer reclame via elektronische post te ontvangen.
� 3. Bij het versturen van reclame per elektronische post is het verboden :
1� het elektronisch adres of de identiteit van een derde te gebruiken;
2� informatie te vervalsen of te verbergen die het mogelijk maakt de oorsprong van de boodschap van de elektronische post of de weg waarlangs hij overgebracht werd te herkennen;
3� de bestemmeling van de boodschappen aan te moedigen om websites te bezoeken die artikel XII.12 overtreden.
� 4. De dienstverlener moet het bewijs leveren dat reclame via elektronische post werd gevraagd.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-bad31b9a2d3d16c2d9c6bc5b (context by lk-5a83f675-4851-4c11-aed6-c6a4abcb4245, lk-7d95b2a1-8ba1-4ef1-98e1-3ab652d761e0)

```text
Art. XII.14. [1 Reclame die deel uitmaakt van een door een lid van een gereglementeerd beroep verleende dienst van de informatiemaatschappij, of die op zichzelf een dergelijke dienst uitmaakt, is toegestaan, mits de beroepsregels, met name ten aanzien van de onafhankelijkheid, de waardigheid, de beroepseer en het beroepsgeheim, alsmede de eerlijkheid ten opzichte van cli�nten en confraters in acht worden genomen.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Hoofdstuk 5. - [1 Langs elektronische weg gesloten contracten]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### email-advertising-royal-decree-2003-04-04 p-2838eedf27730e3cd0555d29 (context by lk-fb432fc6-c99b-4f85-aaeb-7d0461593354; excerpt; retrieve the complete passage with source.passages)

```text
Artikel 1. Dit artikel is bedoeld om uitzonderingen vast te stellen op het verbod dat bepaald is bij § 1, eerste lid, van artikel 14 van de wet.
De eerste uitzondering is bepaald in artikel 1, 1°, volgens hetwelk de dienstverlener vrijgesteld wordt van de toestemming van zijn klanten, natuurlijke of rechtspersonen, om reclame per elektronische post te ontvangen, mits hij cumulatief aan drie voorwaarden voldoet.
Krachtens de eerste voorwaarde mag de dienstverlener reclame per elektronische post versturen, zonder voorafgaande toestemming, aan de personen met wie hij reeds een contractuele band gehad heeft, met name zijn klanten. Het lijkt immers verantwoord om een dienstverlener toe te staan reclame te versturen aan zijn klanten van wie hij in de context van de verkoop van een product of dienst de elektronische contactgegevens verkregen heeft, om hen te informeren over zijn activiteiten. In deze hypothese geeft de internetgebruiker vrijwillig zijn elektronische contactgegevens, ter gelegenheid van het sluiten van een overeenkomst met een onderneming, bijvoorbeeld via een webstek. Het is duidelijk dat men de elektronische contactgegevens moet krijgen overeenkomstig de wetgeving ter bescherming van de private levenssfeer.
De tweede voorwaarde voegt eraan toe dat slechts de dienstverlener die de elektronische contactgegevens van de klant gekregen heeft, deze gegevens mag gebruiken om de producten of diensten te promoten die hijzelf levert. Het is dus niet toegestaan deze gegevens om publicitaire doeleinden aan derden mede te delen zonder de voorafgaande toestemming van de betrokken persoon. In dit opzicht worden als derden beschouwd de ondernemingen die tot dezelfde economische groep behoren als de dienstverlener die de toestemming van de persoon gekregen heeft (dochter-, zuster- of moedervennootschappen), aangezien het om verschillende rechtspersonen gaat.
Daarenboven moet de dienstverlener om de contactgegevens te kunnen benutten die hij rechtstreeks verkregen heeft van een klant, het gebruik ervan beperken tot reclame die slechts producten of dienst betreft die gelijkaardig zijn met wat hij oorspronkelijk aan zijn klant verkocht heeft. Indien hij aan zijn klanten reclame voor andere producten of diensten wil versturen, moet hij bijgevolg vooraf hun toestemming krijgen. De producten of diensten die tot dezelfde categorie van producten of diensten behoren, beschouwt men als gelijkaardig. Men kan bijvoorbeeld - en tegenwoordig nog bij wijze van veronderstelling - CD's, DVD's of videocassettes en eventueel boeken als gelijkaardige producten beschouwen. Brandverzekeringen en levensverzekeringen mag men eveneens aanzien als gelijkaardige producten, behorend tot de categorie van de verzekeringen. Het zal echter niet steeds gemakkelijk zijn voor de dienstverlener om uit te maken of twee producten al dan niet tot dezelfde categorie behoren (bv. : mag een bank- en verzekeringsonderneming die reclame voor verzekeringen per elektronische post mag versturen eveneens gelijkaardige reclame versturen voor bankproducten .). Aangezien de vereiste inzake gelijkaardige producten of diensten gesteld is door de Europese wetgever, is het wenselijk te wachten tot er geleidelijk op Europees niveau een rechtspraak tot stand komt om de delicaatste vragen te kunnen beslechten.
De derde voorwaarde verplicht de dienstverlener ertoe op het ogenblik dat hij de elektronische contactgegevens van de klant verzamelt, hem de mogelijkheid te bieden zich, kosteloos en op gemakkelijke wijze, te verzetten tegen het gebruik ervan met de bedoeling reclame te maken. Ter gelegenheid van het verzamelen van elektronische contactgegevens bij de klant moet de dienstverlener hem duidelijk informeren over het latere gebruik van zijn contactgegevens met de bedoeling reclame te maken, en hem de mogelijkheid geven om zich van bij het begin tegen dergelijk gebruik te verzetten, bijvoorbeeld door middel van een aan te kruisen vak.
De tweede uitzondering, bepaald in artikel 1, 2°, heeft betrekking op rechtspersonen. Het is niet nodig om van een rechtspersoon de voorafgaande toestemming te krijgen om reclame per elektronische post te ontvangen. In de praktijk kunnen rechtspersonen titularis zijn van een of verscheidene elektronische postadressen om met hen of met bepaalde van hun diensten of afdelingen in contact te kunnen treden (info@..., contact@..., privacy@..., sales@..., bestelling@..., klantendienst@... enz.). Ongevraagde reclames per elektronische post mogen aan deze adressen verstuurd worden, in de mate dat de omstandigheden doen blijken dat het duidelijk betrekking heeft op adressen van rechtspersonen. Daarentegen, wanneer een rechtspersoon aan zijn personeel elektronische postadressen toekent die verbonden zijn aan zijn domeinnaam (bv. naam.voornaam@company.be), dan gaat het om adressen van natuurlijke personen, ongeacht of ze dit adres voor professionele of private doelstellingen gebruiken. Het is dus niet toegestaan aan deze adressen reclame te versturen zonder de voorafgaande toestemming van de betrokken natuurlijke personen. Het behoort elke uitgever van reclame met de nodige voorzichtigheid na te gaan of hij te maken heeft met het adres van een rechtspersoon. Hij moet alleszins bewijzen dat hij vrijgesteld is van het verkrijgen van een toestemming. Verder moeten de via de reclame aangeboden producten of diensten bestemd zijn voor rechtspersonen, en niet voor natuurlijke personen. De uitgever van reclame mag zich immers niet op deze uitzondering beroepen om aan het adres van rechtspersonen reclame te versturen die in werkelijkheid bedoeld is voor natuurlijke personen, waardoor hij de verplichting om de voorafgaande toestemming te verkrijgen zou omzeilen.
Elke rechtspersoon heeft echter een recht van verzet, dat hij kan uitoefenen door persoonlijk aan een dienstverlener zijn wens te notifiëren geen reclame per elektronische post van hem te ontvangen (art. 2). Zij moeten over dit recht geïnformeerd worden bij elke reclame per elektro
[... 2880 more characters]
```

### email-advertising-royal-decree-2003-04-04 p-f22688c3f959cf6210d9d170 (cited by lk-fb432fc6-c99b-4f85-aaeb-7d0461593354)

```text
Art. 2. In artikel 2 beschouwt men de situatie van de dienstverlener die rechtstreeks van een persoon de kennisgeving ontving dat hij van hem geen reclame meer per elektronische post wenst te ontvangen.
In dit geval moet de dienstverlener aan deze persoon binnen een redelijke termijn een ontvangstbewijs per elektronische post versturen, die hem bevestigt dat hij met zijn verzoek rekening houdt. Deze verplichting is onder meer verantwoord om het vertrouwen van de bedoelde persoon te wekken. In de mate dat hij niet meer lastig gevallen wil worden met reclame per elektronische post, moet men hem meedelen welk gevolg men geeft aan zijn aanvraag. De "redelijke" aard van de termijn wordt beoordeeld naargelang de evolutie van de techniek en de gebruiken. Het is duidelijk dat dit laatste elektronisch bericht geenszins promotioneel mag zijn.
De dienstverlener moet verder de wil van deze persoon naleven en zijn interne lijsten bijwerken. Dit betekent dat hij elke verzending van reclame aan deze persoon per elektronische post moet stopzetten. Indien hij verder in het begin ermee ingestemd had om zijn gegevens aan derden door te geven, dan mag deze dienstverlener deze gegevens aan niemand meer doorgeven na de notificatie.
De dienstverlener mag aan de betrokkene geen motivering of geen kostenvergoeding vragen. De betrokkene betaalt enkel de kosten eigen aan de notificatie (bv. de kosten van gebruik van een dienst van een elektronisch aangetekende brief, de kosten verbonden aan het gebruik van elektronische post...).
Wij hebben de eer te zijn,
Sire,
van Uwe Majesteit,
de zeer eerbiedige
en zeer getrouwe dienaars,
De Minister van Economie,
Ch. PICQUE
De Minister van Justitie,
M. VERWILGHEN
ADVIES 35.077/1 VAN DE AFDELING WETGEVING VAN DE RAAD VAN STATE
De Raad van State, afdeling wetgeving, eerste kamer, op 14 maart 2003 door de Minister van Economie verzocht hem, binnen een termijn van ten hoogste drie dagen, van advies te dienen over een ontwerp van koninklijk besluit "tot reglementering van het verzenden van reclame per elektronische post", heeft op 20 maart 2003 het volgende advies gegeven :
Volgens artikel 84, eerste lid, 2°, van de gecoördineerde wetten op de Raad van State moeten in de adviesaanvraag de redenen worden opgegeven tot staving van het spoedeisende karakter ervan.
In het onderhavige geval wordt het verzoek om spoedbehandeling gemotiveerd door de omstandigheid dat :
"la nécessité, pour les prestataires de services de la société de l'information, de connaître, dès l'entrée en vigueur de la loi, les exceptions à l'interdiction de l'utilisation du courrier électronique à des fins de publicité, sans le consentement du destinataire des messages. En l'absence de telles exceptions, l'activité de certains prestataires risque, en effet, d'être paralysée".
* * *
De afdeling wetgeving heeft zich, met toepassing van het bepaalde in artikel 84, tweede lid, van de gecoördineerde wetten op de Raad van State, in hoofdzaak beperkt tot "het onderzoek van de rechtsgrond, van de bevoegdheid van de steller van de handeling alsmede van de vraag of aan de voorgeschreven vormvereisten is voldaan".
```

### email-advertising-royal-decree-2003-04-04 p-9e6aa6f375ec6e2e0401accf (context by lk-fb432fc6-c99b-4f85-aaeb-7d0461593354)

```text
STREKKING EN RECHTSGROND VAN HET ONTWERP
Het om advies voorgelegde ontwerp strekt tot uitvoering van twee bepalingen van de wet van 11 maart 2003 betreffende bepaalde juridische aspecten van de diensten van de informatiemaatschappij (hierna : de wet), namelijk artikel 14, § 1, tweede lid, en artikel 14, § 2, tweede lid. Deze bepalingen vormen ook de rechtsgrond voor het ontwerp. Aldus kadert het ontwerp in de implementatie van de richtlijn 2002/58/EG van het Europees Parlement en de Raad van de Europese Unie van 12 juli 2002 betreffende de verwerking van persoonsgegevens en de bescherming van de persoonlijke levenssfeer in de sector elektronische communicatie (hierna : de richtlijn) in de Belgische rechtsorde.
```

### employment-contracts-act-1978 p-8be670a9a4bfd16086a6af7f (context by lk-2cfff338-7a51-4521-bad5-fc154b2d8825, lk-676e6a33-8214-49d1-9862-c32ffbc7903c, lk-b9698699-68c1-4f00-9d7c-fccdad640d62)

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

### employment-contracts-act-1978 p-14098c14dd502a9c0e98ccc2 (cited by lk-2cfff338-7a51-4521-bad5-fc154b2d8825, lk-676e6a33-8214-49d1-9862-c32ffbc7903c, lk-b9698699-68c1-4f00-9d7c-fccdad640d62)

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

### employment-contracts-act-1978 p-00f7f97073566f20f03da580 (context by lk-2cfff338-7a51-4521-bad5-fc154b2d8825, lk-676e6a33-8214-49d1-9862-c32ffbc7903c, lk-77a585db-2929-49bd-b54a-4e1c55d2857a, lk-b9698699-68c1-4f00-9d7c-fccdad640d62)

```text
Art. 51.� 1. (Op advies van het paritair comit� of van de Nationale Arbeidsraad, kan de Koning de voorwaarden bepalen waaronder bij gebrek aan werk wegens economische oorzaken, de uitvoering van de overeenkomst geheel wordt geschorst of een regeling van gedeeltelijke arbeid wordt ingevoerd.
Het koninklijk besluit vermeldt :
1� de wijze waarop en de termijn waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht;
2� de duur van de nieuwe regeling;
3� het maximum aantal werkloosheidsdagen.
[2 Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2.
De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers en de Nationale Arbeidsraad, de minimale termijn bepalen waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht.
[2 De in het tweede lid, 1�, bedoelde kennisgeving en de in het derde lid bedoelde mededeling vermelden :
1� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan en de datum waarop die schorsing of die regeling een einde zal nemen;
2� de data waarop de werklieden werkloos zullen zijn. De in het derde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst.]2
[2 De in het derde lid bedoelde mededeling vermeldt daarenboven :
1� de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen;
2� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
[6 3� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
� 2. Bij ontstentenis van de bij � 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd. Wanneer de volledige schorsing van de uitvoering van de overeenkomst de maximumduur van vier weken heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een nieuwe volledige schorsing of een regeling van gedeeltelijke arbeid kan ingaan.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
[2 De kennisgeving moet vermelden :
1� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;
2� het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn; de in het vijfde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst;
3� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;]2
```

### rva-communications-royal-decree-2011 p-8b3d3ff67afd7f8765687dd0 (context by lk-2cfff338-7a51-4521-bad5-fc154b2d8825, lk-676e6a33-8214-49d1-9862-c32ffbc7903c, lk-77a585db-2929-49bd-b54a-4e1c55d2857a, lk-b9698699-68c1-4f00-9d7c-fccdad640d62)

```text
Art. 1ter.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 51, § 3quater, eerste lid, van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag.]2
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt bij gebrek aan werk wegens economische oorzaken;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben.]1
[2 De werkgever kan de mededeling bedoeld in het eerste lid in voorkomend geval annuleren binnen een termijn die zich situeert tussen de vijfde werkdag die voorafgaat aan de eerste dag van de werkelijke schorsing bedoeld in dit lid en de werkdag die op de voormelde eerste dag volgt.]2
----------
(1)<Ingevoegd bij KB 2012-09-20/23, art. 3, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 3, 003; Inwerkingtreding : 23-03-2014>
```

### rva-communications-royal-decree-2011 p-3f6f20f1d4d1cabc6038cdb5 (cited by lk-2cfff338-7a51-4521-bad5-fc154b2d8825, lk-77a585db-2929-49bd-b54a-4e1c55d2857a)

```text
Art. 2.De mededeling op elektronische wijze, bedoeld in de artikelen 49, [1 § 1, vierde en vijfde lid, en § 2, eerste lid]1, 50, derde lid en 51, § 1, derde lid, en § 2, vijfde lid [2 , § 3quater, eerste lid, en 77/4, § 1, vijfde lid, en § 1/1, eerste lid,]2 van de voornoemde wet van 3 juli 1978, wordt verricht gebruik makend van het daartoe door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgestelde elektronisch adres en van de aldaar geldende identificatieprocedure, aanvaard door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, die moet toelaten dat de werkgever met zekerheid wordt geïdentificeerd en geauthentificeerd.
De mededeling op elektronische wijze gebeurt door het invullen van een elektronisch formulier. De inhoud van dit formulier wordt door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgesteld, rekening houdend met de gegevens die krachtens de artikelen 49, 50 [2 , 51 en 77/4,]2 van de voornoemde wet van 3 juli 1978 moeten worden meegedeeld. Het formulier wordt beschikbaar gesteld via het in het eerste lid bedoelde elektronisch adres.
[2 De inhoud van de mededeling bedoeld in artikelen 49, § 2, eerste lid, 50, derde lid, 51, § 3quater, eerste lid, en 77/4, § 1/1, eerste lid, van de voornoemde wet van 3 juli 1978 en, in voorkomend geval, de annulering van de mededeling bedoeld in artikel 3bis, wordt door de Rijksdienst voor Arbeidsvoorziening aan de in de mededeling opgenomen werknemers ter kennis gebracht via de beveiligde mailbox bedoeld in artikel 4/2 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.]2
De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer dat gebruikt kan worden om ten aanzien van de instellingen bevoegd voor werkloosheidsverzekering aan te tonen dat de mededeling voor de betreffende werknemer werd verricht.
----------
(1)<KB 2012-09-20/23, art. 4, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>
```

### rva-communications-royal-decree-2011 p-4898a6b9595ce88a1bdb7642 (cited by lk-2cfff338-7a51-4521-bad5-fc154b2d8825, lk-77a585db-2929-49bd-b54a-4e1c55d2857a)

```text
Art. 3.§ 1. De mededelingen op elektronische wijze bedoeld in artikel 2, eerste lid, mogen worden vervangen door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :
1° het betreft de eerste mededeling ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst. Voor de toepassing van deze voorwaarde wordt geen rekening gehouden met de mededelingen die werden verstuurd buiten de periode van 24 maanden, gerekend van datum tot datum, voorafgaand aan het tijdstip van de nieuwe mededeling, noch met de mededeling bedoeld in 2°;
2° de mededeling gebeurt in een periode van vrijstelling van mededeling op elektronische wijze, toegekend door de directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is. De directeur kent de vrijstelling toe voor een periode van 24 maanden indien de werkgever aantoont dat hij niet over de nodige geïnformatiseerde middelen beschikt om een mededeling op elektronische wijze te verzenden. Mits indiening van een nieuwe aanvraag kan het voordeel van deze bepaling opnieuw worden toegekend;
3° de mededeling kan ingevolge technische problemen, waarvan het bewijs wordt toegevoegd in het ter post aangetekend schrijven betreffende de mededeling, niet via elektronische weg worden verricht.
Onverminderd de gegevens die krachtens de artikelen 49, 50 en 51 van de voornoemde wet van 3 juli 1978 moeten meegedeeld worden, moet de mededeling bij een ter post aangetekende brief melding maken van de naam van de werkgever, zijn adres en zijn ondernemingsnummer.
§ 2. Voor de toepassing van § 1 [1 ...]1 wordt een faxbericht gelijkgesteld met een ter post aangetekende brief.
----------
(1)<KB 2012-09-20/23, art. 5, 002; Inwerkingtreding : 01-10-2012>
```

### rva-communications-royal-decree-2011 p-0eddaaf67c2a9466f937f0ee (context by lk-2cfff338-7a51-4521-bad5-fc154b2d8825, lk-77a585db-2929-49bd-b54a-4e1c55d2857a)

```text
Art. 3bis. [1 De annulering bedoeld in artikel 1ter, derde lid, wordt verricht volgens de nadere regelen bepaald in de artikelen 2 en 3.]1
----------
(1)<Ingevoegd bij KB 2014-02-03/20, art. 4, 003; Inwerkingtreding : 23-03-2014>
```

### rva-infoblad-e29-construction-bad-weather p-ef02f57890546e6dcefb4705 (context by lk-2cfff338-7a51-4521-bad5-fc154b2d8825)

```text
Welke formaliteiten moet u vervullen?
Vanaf het begin van de werkloosheid moet voor elke werknemer maandelijks de eerste effectieve dag van werkloosheid door slecht weer worden meegedeeld.
Als de werknemer een uitkeringsaanvraag moet indienen, moet u een ASR scenario 2 invoeren.
Na het einde van elke maand moet u een ASR scenario 5 invoeren.
```

### rva-infoblad-e29-construction-bad-weather p-7b8aa990b25ee391b40ffc84 (cited by lk-2cfff338-7a51-4521-bad5-fc154b2d8825)

```text
Wie voert de formaliteiten uit?
U of uw sociaal secretariaat (als uw mandataris).
Als u uitzendkrachten tewerkstelt, worden bepaalde formaliteiten altijd uitgevoerd door het uitzendkantoor, namelijk:
de mededelingen van de eerste effectieve werkloosheidsdag aan de RVA. Daarin moet staan dat ze worden verstuurd voor uitzendkrachten-arbeiders en ze moeten de naam en het KBO-nummer van uw onderneming bevatten;
de aangiften sociaal risico, scenario's 2 en 5. Ook daarin moet het KBO-nummer van uw onderneming staan.
Indien nodig levert u of het uitzendkantoor ook de papieren controlekaart C3.2A af.
Hieronder vindt u meer uitleg over de verschillende formaliteiten:
```

### rva-infoblad-e29-construction-bad-weather p-261c31e387d350cf8f35fb0d (context by lk-2cfff338-7a51-4521-bad5-fc154b2d8825, lk-b9698699-68c1-4f00-9d7c-fccdad640d62)

```text
Maandelijkse mededeling van de eerste effectieve werkloosheidsdag
```

### rva-infoblad-e29-construction-bad-weather p-cbfe27826863c9761db862fc (context by lk-2cfff338-7a51-4521-bad5-fc154b2d8825)

```text
Welke informatie moet u vermelden?
De maandelijkse mededeling aan de RVA moet de volgende informatie bevatten:
de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
de naam, voornaam en het identificatienummer van de sociale zekerheid van de werknemer die werkloos wordt gesteld;
de eerste dag van de maand waarop de arbeidsovereenkomst van de betrokken werknemer(s) wegens slecht weer wordt geschorst;
het volledig adres van de plaats waar de werknemers die dag normaal zouden hebben gewerkt (als de straatnaam of het huisnummer nog niet gekend is, moet in de zone voorzien voor de straat een voldoende duidelijke beschrijving gegeven worden om de werf te lokaliseren).
Die verplichting maakt het de controlediensten mogelijk de echtheid van de werkloosheid te controleren;
de aard van het slechte weer op dat ogenblik;
de aard van het werk dat op dat moment wordt uitgevoerd en de reden waarom de uitvoering niet mogelijk is, gelet op zowel de aard van het slechte weer als de aard van het uit te voeren werk.
Opmerking:
U kunt meerdere werknemers in 1 mededeling vermelden als gelijktijdig voldaan is aan de volgende voorwaarden:
het is de eerste effectieve werkloosheidsdag voor alle werknemers vermeld in de mededeling;
het gaat om werknemers die op dezelfde werf zouden hebben gewerkt;
het gaat om werknemers die hetzelfde werk uitvoeren of werk dat in dezelfde mate onmogelijk wordt door het slechte weer.
```

### rva-infoblad-e29-construction-bad-weather p-497d9c520481d2ddae055b14 (cited by lk-2cfff338-7a51-4521-bad5-fc154b2d8825)

```text
Hoe doet u de mededeling?
De mededeling moet elektronisch gebeuren:
Ø via de portaalsite van de sociale zekerheid (tijdelijke werkloosheid);
Ø via batch door middel van een gestructureerde elektronische boodschap (Onderneming > Technische informatie > Gestructureerde berichten van de portaalsite van de sociale zekerheid).
Meer informatie over de elektronische mededelingen en de mogelijke uitzonderingen op de verzending van elektronische mededelingen vindt u in infoblad E53.
```

### rva-infoblad-e29-construction-bad-weather p-b2db6785ed14161a2e26feb6 (context by lk-2cfff338-7a51-4521-bad5-fc154b2d8825)

```text
Wat gebeurt er na verzending van de mededeling?
Voor elke elektronische mededeling die u doet, ontvangt u een ontvangstbewijs en een uniek ticketnummer waarmee u uw elektronische mededeling kunt raadplegen (via de portaalsite van de sociale zekerheid of via batch, afhankelijk van de mededelingsmethode die u hebt gebruikt).
Als dat nodig is, kunt u een elektronische mededeling annuleren.
U kunt ook een document downloaden met een samenvatting van uw mededeling.
Het bevoegde RVA-kantoor verifieert of de mededeling reglementair in orde is (bv. of de termijn van mededeling van de 1ste effectieve dag werd nageleefd).
```

### rva-temporary-unemployment-electronic-communication p-eafef34c59b4076e9712c491 (context by lk-2cfff338-7a51-4521-bad5-fc154b2d8825)

```text
Inhoud van deze pagina
E53
Laatste update : 20.09.2024
Snelle toegang
```

### rva-temporary-unemployment-electronic-communication p-7a4cc34a52d574f644e79f51 (cited by lk-2cfff338-7a51-4521-bad5-fc154b2d8825)

```text
Tijdelijke werkloosheid – Elektronische mededeling aan de RVA
Mededelingen tijdelijke werkloosheid aan de RVA moeten elektronisch gebeuren1, behalve als u zich in een van de situaties bevindt waarvoor een uitzondering geldt op het principe van de verplichte elektronische mededeling (zie 'Vervanging van de elektronische mededeling door een aangetekende brief').
Wanneer u tijdelijke werkloosheid invoert, moet u een aantal formaliteiten vervullen.
Zo moet u in de volgende gevallen een mededeling sturen aan de RVA:
Voorafgaand, bij de invoering van tijdelijke werkloosheid wegens een gebrek aan werk om economische oorzaken;
De aard van de technische stoornis, bij de invoering van tijdelijke werkloosheid wegens een technische stoornis;
De aard van de overmacht, bij de invoering van tijdelijke werkloosheid wegens overmacht (behalve medische overmacht)
in geval van tijdelijke werkloosheid wegens slecht weer, op de eerste effectieve werkloosheidsdag van de maand;
In geval van tijdelijke werkloosheid wegens een gebrek aan werk om economische oorzaken, op de eerste effectieve werkloosheidsdag van de maand;
In geval van tijdelijke werkloosheid wegens een technische stoornis, op de eerste effectieve werkloosheidsdag van de maand;
In geval van tijdelijke werkloosheid als rechtstreeks of onrechtstreeks gevolg van een staking of een lock-out.
1 Wet van 03.07.1978 betreffende de arbeidsovereenkomsten, gewijzigd door de programmawet van 04.07.2011, BS van 19.07.2011 en het KB van 14.11.2011 tot uitvoering van de artikelen 49, 50 en 51 van de wet van 03.07.1978 betreffende de arbeidsovereenkomsten, wat de mededelingen aan de Rijksdienst voor Arbeidsvoorziening betreft, BS 30.11.2011.
```

### rva-temporary-unemployment-electronic-communication p-96d91d7f23590f907fd8068e (cited by lk-2cfff338-7a51-4521-bad5-fc154b2d8825)

```text
Hoe doet u de elektronische mededeling aan de RVA?
De elektronische mededeling gebeurt via de portaalsite van de sociale zekerheid.
Om een elektronische mededeling te kunnen doen, moet de onderneming toegang hebben tot de beveiligde onlinediensten van de sociale zekerheid.
Als u al een toegang hebt voor de onderneming, kunt u zich aanmelden met uw elektronische identiteitskaart of uw gebruikersnaam en wachtwoord.
Als u nog niet beschikt over een toegang voor uw onderneming, moet een verantwoordelijke van uw onderneming een aanvraag voor elektronische toegang indienen.
Hebt u problemen met de toegang? Neem dan contact op met het contactcenter Eranova (tel. 02/511.51.51 of contactcenter@eranova.fgov.be).
De werkgevers en de sociaal secretariaten kunnen hun mededelingen aan de RVA niet alleen via de portaalsite van de sociale zekerheid doen, maar ook via batch (gestructureerde elektronische berichten).
De nodige info om gestructureerde berichten te versturen vindt u op de site www.socialsecurity.be.
Indien de mededeling betrekking heeft op uitzendkrachten, wordt deze altijd verstuurd door het uitzendkantoor
```

### rva-temporary-unemployment-electronic-communication p-5a1e5dc2b3996a89d0b84e31 (cited by lk-2cfff338-7a51-4521-bad5-fc154b2d8825)

```text
Voordelen
De elektronische mededeling biedt onder meer de volgende voordelen:
Snelle behandeling van de elektronische mededeling door de RVA.
Als de mededeling niet in orde is (bv. onvolledig), contacteert de RVA u onmiddellijk en kunt u de situatie regulariseren door een nieuwe mededeling te sturen of door de ontbrekende gegevens over te maken.
Meer rechtszekerheid. U ontvangt voor elke elektronische mededeling een elektronische bevestiging en een uniek ticketnummer waarmee u uw elektronische mededeling kunt raadplegen (via de portaalsite van de sociale zekerheid of via batch, afhankelijk van de manier waarop u de mededeling heeft gedaan).
Indien nodig, kunt u een elektronische mededeling annuleren of wijzigen.
U kunt ook een document downloaden met een samenvatting van uw mededeling.
```

### rva-temporary-unemployment-electronic-communication p-9b28b09a7b7649dae4b80ae2 (cited by lk-2cfff338-7a51-4521-bad5-fc154b2d8825)

```text
Vervanging van de elektronische mededeling door een aangetekende brief
In de volgende drie gevallen mag u de elektronische mededeling vervangen door een aangetekende brief gericht aan het werkloosheidsbureau van de RVA van de plaats waar de onderneming is gevestigd:
```

### rva-temporary-unemployment-electronic-communication p-6dd9e315468013acf0b11661 (context by lk-2cfff338-7a51-4521-bad5-fc154b2d8825)

```text
Eerste mededeling
U verricht voor het eerst een mededeling tijdelijke werkloosheid ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst of u verricht opnieuw een mededeling tijdelijke werkloosheid na een periode van onderbreking van 24 maanden (berekend van datum tot datum).
Bij ontvangst van uw mededeling per aangetekend schrijven zal het werkloosheidsbureau van de RVA u een brief sturen met informatie over de verplichting om de mededeling elektronisch te verrichten en over de uitzonderingen op dat principe, zodat u daaraan kunt voldoen bij een volgende mededeling.
```

### rva-communications-royal-decree-2011 p-f76744394b2b52d6650bacea (context by lk-2cfff338-7a51-4521-bad5-fc154b2d8825, lk-676e6a33-8214-49d1-9862-c32ffbc7903c, lk-b9698699-68c1-4f00-9d7c-fccdad640d62)

```text
Artikel 1.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld bij artikel 49, § 2, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst in geval van technische stoornis, na de periode van zeven dagen bedoeld bij artikel 49, § 1, eerste lid, van deze wet, in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag.]2
Voor wat betreft de eerste maand waarin de werknemer werkloos wordt gesteld in geval van technische stoornis, kan de mededeling bedoeld bij het eerste lid eveneens gelden als mededeling in de zin van artikel 49, § 1, vijfde lid, van de voornoemde wet van 3 juli 1978.
De mededeling bedoeld bij het eerste lid vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt in geval van technische stoornis, in voorkomend geval na de periode van zeven dagen bedoeld bij artikel 49, § 1, eerste lid, van de voornoemde wet van 3 juli 1978;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben;
5° de aard van de technische stoornis.]1
----------
(1)<KB 2012-09-20/23, art. 1, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 1, 003; Inwerkingtreding : 23-03-2014>
```

### rva-communications-royal-decree-2011 p-4dca780e033145e94c78620e (cited by lk-2cfff338-7a51-4521-bad5-fc154b2d8825, lk-676e6a33-8214-49d1-9862-c32ffbc7903c, lk-b9698699-68c1-4f00-9d7c-fccdad640d62)

```text
Art. 1bis.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 50, derde lid van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst wegens het slechte weder in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag.]2
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt wegens het slechte weder;
4° het volledig adres van de plaats waar de werkloos gestelde werkman die dag normaal zou gewerkt hebben;
5° de aard van het slechte weder op dat ogenblik;
6° de aard van het op dat ogenblik in uitvoering zijnde werk;
7° de reden waarom de uitvoering van het werk onmogelijk is, gezien de aard van het slechte weder en van het werk dat moet uitgevoerd worden.]1
----------
(1)<Ingevoegd bij KB 2012-09-20/23, art. 2, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 2, 003; Inwerkingtreding : 23-03-2014>
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-35347c55252aeb07af5a9e2c (context by lk-676e6a33-8214-49d1-9862-c32ffbc7903c)

```text
Tekst
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-8299b4540343c7ce4c2921ec (cited by lk-676e6a33-8214-49d1-9862-c32ffbc7903c)

```text
Artikel 1. Voor de toepassing van artikel 50, laatste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 50 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 50 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-bad-weather-royal-decree-1999-05-03 p-f9a720149dbb3562e262ba60 (context by lk-676e6a33-8214-49d1-9862-c32ffbc7903c)

```text
Art. 2. Dit besluit treedt in werking met ingang van 1 januari 1999.
```

### rva-infoblad-e29-construction-bad-weather p-e076038a353ee8d1ba96128b (context by lk-676e6a33-8214-49d1-9862-c32ffbc7903c)

```text
Geen mededeling of vervroegde mededeling
Een mededeling wordt als te vroeg beschouwd als ze meer dan 1 werkdag voor de eerste effectieve werkloosheidsdag is gebeurd.
Een vervroegde mededeling wordt gelijkgesteld met geen mededeling en heeft tot gevolg dat er geen recht is op uitkeringen voor de maand in kwestie. Als u per vergissing een vervroegde mededeling hebt verstuurd, moet u die annuleren.
Voorbeeld:
Op maandag 08.10 stuurt u een mededeling slecht weer waarin woensdag 10.10 wordt vermeld als eerste effectieve werkloosheidsdag.
Dat is een voortijdige mededeling waarmee geen rekening wordt gehouden. Er zullen dus geen uitkeringen worden betaald.
Als u de maandelijkse mededeling van de eerste effectieve werkloosheidsdag niet verstuurt of te vroeg verstuurt, dan moet u:
voor de eerste 7 dagen vanaf de effectieve schorsing van de uitvoering van de arbeidsovereenkomst het normale loon betalen;
voor de rest van de maand het begrensde loon betalen (plafond dat geldt voor de berekening van de werkloosheidsuitkeringen - zie infoblad T66).
```

### rva-infoblad-e29-construction-bad-weather p-5b650332081dddd908632581 (cited by lk-676e6a33-8214-49d1-9862-c32ffbc7903c)

```text
Laattijdige mededeling
Een mededeling wordt als te laat beschouwd als ze meer dan 1 werkdag na de eerste effectieve werkloosheidsdag is gedaan.
Als u de maandelijkse mededeling van de eerste effectieve werkloosheidsdag te laat verstuurt, aanvaardt de RVA de tijdelijke werkloosheid vanaf de werkdag voor de dag van verzending van de laattijdige mededeling.
In dat geval moet u loon betalen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst tot en met de dag die voorafgaat aan de startdatum van de tijdelijke werkloosheid die de RVA heeft aanvaard.
Voor de eerste 7 dagen is dat het normale loon. Voor de dagen van werkloosheid die erop volgen, is dat een begrensd loon (plafond dat geldt voor de berekening van de werkloosheidsuitkeringen - zie infoblad T66).
Voorbeeld:
Wanneer u op maandag een mededeling verstuurt voor een periode van slecht weer die begint op de woensdag van de voorbije week, dan wordt die pas aanvaard vanaf de vrijdag van de voorbije week.
U moet loon betalen voor de woensdag en donderdag van de voorbije week.
```

### rva-infoblad-e29-construction-bad-weather p-2ffb5255801e443eb5c5b9d8 (context by lk-676e6a33-8214-49d1-9862-c32ffbc7903c)

```text
Onjuiste mededeling
Als u zich vergist hebt en onterecht een mededeling van de eerste effectieve werkloosheidsdag hebt verstuurd, dan moet u de mededeling aan de RVA (in principe via elektronische weg) zo snel mogelijk annuleren.
Stelt u de werknemers later in de maand effectief tijdelijk werkloos, dan moet u een nieuwe mededeling van de eerste effectieve werkloosheidsdag aan de RVA versturen.
```

### employment-contracts-act-1978 p-1b253d1764db47c90e70bbce (context by lk-72bdc899-757e-42dc-acfe-8dafe5f8f375, lk-77a585db-2929-49bd-b54a-4e1c55d2857a)

```text
(De werkgever die zich niet gedraagt naar de bepalingen van � 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in � 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
[1 � 8. De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst, voor elke dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen.
Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50.]1
[4De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het tweede en het vijfde lid voor elke werkloosheidsdag in toepassing van de artikelen 49, 50 of dit artikel tijdens de welke de werkman geen recht heeft gehad uit hoofde van de werkgever op de in artikel 51ter, tweede lid, bedoelde opleiding]4
----------
(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>
(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >
(5)<W 2013-12-26/08, art. 30, 080; Inwerkingtreding : 01-01-2014>
(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-1480a7883b2375ca735b67a7 (cited by lk-72bdc899-757e-42dc-acfe-8dafe5f8f375)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, � 3 en 8, � 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### employment-contracts-act-1978 p-9de24ea6979143c8b227761a (context by lk-72bdc899-757e-42dc-acfe-8dafe5f8f375)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, � 2, tweede lid, 50, vierde lid, en 51, � 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### rva-infoblad-e29-construction-bad-weather p-14a9959fb7eb3282c9fff514 (context by lk-72bdc899-757e-42dc-acfe-8dafe5f8f375)

```text
Hoe?
U doet de elektronische aangifte via de portaalsite van de sociale zekerheid (ASR Werkloosheid scenario 5 – Maandelijkse aangifte van de uren tijdelijke werkloosheid of uren schorsing bedienden) of via batch (Onderneming > Technische informatie > Gestructureerde berichten van de portaalsite van de sociale zekerheid) en u bezorgt een kopie van de elektronische aangifte aan de werknemer.
Meer informatie over het invullen van de factoren Q en S en het theoretisch gemiddeld brutoloon vindt u in het infoblad E14.
In het kalenderrooster noteert u het aantal uren tijdelijke werkloosheid, voorafgegaan door de correcte code afhankelijk van de vorm van tijdelijke werkloosheid.
Voor slecht weer vermeldt u in het rooster de code 5.2.
U overhandigt een kopie van de elektronische aangifte aan de werknemer ter informatie.
De ASR scenario 5 wordt automatisch verstuurd naar de uitbetalingsinstelling van de werknemer.
Op basis van de controlekaart C3.2A en de ASR scenario 5 kunnen de uitbetalingsinstelling en de RVA het aantal uitkeringen berekenen waarop de werknemer recht heeft.
```

### rva-infoblad-e29-construction-bad-weather p-5aafbe7c4992e3984758d13d (cited by lk-72bdc899-757e-42dc-acfe-8dafe5f8f375)

```text
Welke dagen mogen niet worden aangegeven?
De dagen waarvoor u loon moet storten (bv. loon voor 7 dagen in geval van laattijdige mededeling zonder regularisatie) of een gewaarborgd dagloon (in toepassing van artikel 27 van de wet op de arbeidsovereenkomsten).
Wettelijke feestdagen (of hun vervangingsdagen) die vallen binnen een periode van tijdelijke werkloosheid. U bent voor die dagen loon verschuldigd. U kunt wel een vermindering van sociale bijdragen krijgen voor een aantal feestdagen, afhankelijk van het aantal dagen tijdelijke werkloosheid dat in de loop van het jaar al werd ingevoerd.
De dagen waarop de werknemer normaal niet werkt (bv. op zaterdag als dat de gebruikelijke inactiviteitsdag is).
De volledig verworven inhaalrustdagen waarop de werknemer recht heeft na arbeid op een zondag of een feestdag of na het presteren van overuren. De werknemer moet eerst die dagen inhaalrust uitputten vooraleer die tijdelijk werkloos gesteld kan worden wegens slecht weer (artikel 51 bis van de wet op de arbeidsovereenkomsten).
Dat geldt ook voor volledige dagen inhaalrust die worden toegekend omdat de arbeidsduur werd overschreden bij flexibele werkregelingen.
De volgende dagen inhaalrust hoeven niet eerst te worden uitgeput:
inhaalrust die niet minstens een volledige dag bedraagt;
inhaalrust – al dan niet collectief vastgelegd – toegekend in het kader van arbeidsduurvermindering.
Opmerking
U kunt uw werknemer enkel voor een volledige arbeidsdag tijdelijk werkloos stellen, dus voor het totaal aantal uren waarop de werknemer die dag normaal zou hebben gewerkt.
U kunt een werknemer dus niet tijdelijk werkloos zetten voor de resterende uren van de dag als die het werk tijdens de dag heeft moeten stoppen door slecht weer.
```

### rva-infoblad-e29-construction-bad-weather p-5cf60ef4f2ddbcda23b67295 (context by lk-72bdc899-757e-42dc-acfe-8dafe5f8f375)

```text
Welke formaliteiten moeten de werknemers vervullen?
```

### employment-contracts-act-1978 p-d3080e58279770367262458f (cited by lk-77a585db-2929-49bd-b54a-4e1c55d2857a; excerpt; retrieve the complete passage with source.passages)

```text
[... 2908 characters before]
an de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van � 1.) ((De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermijn vastleggen voor deze regeling van gedeeltelijke arbeid.)) <W 1990-12-29/30, art. 147, 021; Inwerkingtreding : 1991-01-19> <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
Wanneer de in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of ��n arbeidsweek per twee weken omvat, kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden.
(� 3bis. De Koning kan bepalen wat voor de toepassing van dit artikel en de uitvoeringsbesluiten ervan onder het opnieuw invoeren gedurende een volledige arbeidsweek van de regeling van volledige arbeid, wordt verstaan.) <W 1989-12-22/31, art. 151, 019; Inwerkingtreding : 09-01-1990>
(� 3ter. Na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, kan de Koning, per jaar, de duur beperken van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regelingen van gedeeltelijke arbeid, geregeld door of krachtens dit artikel.) <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
(� 3quater. [3 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]3
[4 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]4
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, � 2, eerste lid, of]3 van artikel 50, derde lid.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
� 4. [5 ...]5
� 5. Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van �� 1 of 2 van dit artikel na te leven.
� 5bis. [2 ...]2.
� 6. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken, indien hij hiervan door aanplakking of individuele kennisgeving aan de werklieden mededeling doet, en indien hij ten minste zeven dagen v��r het verstrijken van de bij of krachtens � 1, � 2, eerste lid en � 3, eerste lid, bepaalde periodes de regeling van volledige arbeid opnieuw invoert. Mededeling van de aanplakking of van de individuele kennisgeving moet in de bij (� 2, vijfde lid), bepaalde vormen aan de Rijksdienst voor Arbeidsvoorziening worden gezonden. <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
� 7. De werkgever die zich niet gedraagt naar de bepalingen van �� 1, 2 en 5 betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijden
[... 540 characters after]
```

### rva-infoblad-e21-construction-economic p-afcd76718bb8a85014002b65 (cited by lk-77a585db-2929-49bd-b54a-4e1c55d2857a)

```text
Naar waar moet de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag verstuurd worden?
De mededeling moet worden verstuurd naar het werkloosheidsbureau van de plaats waar uw onderneming gevestigd is. Daarmee wordt de exploitatiezetel van uw onderneming bedoeld en niet de maatschappelijke zetel.
Het is belangrijk dat de voorafgaandelijke mededeling en de mededeling van de 1ste effectieve werkloosheidsdag betrekking hebben op dezelfde entiteit (zelfde KBO-nummer en postcode). Er kunnen slechts uitkeringen worden betaald indien voor elke arbeider beide mededelingen in orde zijn en aan elkaar kunnen worden gekoppeld.
Voorbeeld: tijdens een lopende regeling van tijdelijke werkloosheid verhuist een exploitatiezetel van een onderneming (andere postcode). In de mededeling van de 1ste effectieve werkloosheidsdag wordt het nieuw adres van de exploitatiezetel vermeld. Opdat die mededeling gekoppeld kan worden aan de voorafgaandelijke mededeling, moeten ook de identificatiegegevens van de voorafgaandelijke mededeling aangepast worden. U kunt dat doen door de lopende voorafgaandelijke mededeling stop te zetten en voor het resterend gedeelte een nieuwe voorafgaandelijke mededeling te doen op het nieuw adres.
```

### rva-infoblad-e21-construction-economic p-cf681c608af3d252897385fe (cited by lk-77a585db-2929-49bd-b54a-4e1c55d2857a)

```text
Hoe moet de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag gebeuren?
Via het web of via batch (zie de voorafgaandelijke mededeling).
```

### rva-infoblad-e21-construction-economic p-7b42100cef2453c86a912c3d (context by lk-77a585db-2929-49bd-b54a-4e1c55d2857a)

```text
Welke vermeldingen moet de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag bevatten?
De maandelijkse mededeling aan de RVA moet de volgende vermeldingen bevatten:
uw naam, adres (of die van de onderneming) en ondernemingsnummer;
de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde arbeider (er kunnen meerdere arbeiders in één mededeling worden vermeld);
de eerste dag waarop de arbeidsovereenkomst van de betreffende arbeider(s) in de beschouwde maand geschorst wordt wegens werkgebrek;
het volledige werfadres waar de arbeider normaal zou zijn tewerkgesteld op die dag
Opmerkingen
Als de arbeider op een werf A werkt, en aan het einde van die werf geen perspectief heeft op een nieuwe werf waaraan hij kan worden toegewezen, dan moet het adres van de laatste werf worden meegedeeld.
Als het werk al gepland is op werf B na het einde van werf A, maar de arbeider het werk op de werf B door omstandigheden niet kan beginnen, bv. omdat er materialen niet geleverd werden, of het feit dat een andere aannemer nog niet klaar is, dan moet het adres van de werf B worden meegedeeld, omdat de arbeider die dag normaal op die werf had moeten beginnen werken.
Deze verplichting maakt het de controlediensten mogelijk de echtheid van de werkloosheid te controleren. Indien nog geen straat- of huisnummer is toegekend (bijvoorbeeld bij een nieuwe verkaveling), geef dan in de rubriek opmerkingen een gedetailleerde omschrijving zodat de werf gelokaliseerd kan worden.
```

### rva-infoblad-e21-construction-economic p-aed719447e6f7a6d6492ec28 (context by lk-77a585db-2929-49bd-b54a-4e1c55d2857a)

```text
Wie verstuurt de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag voor werknemers uitzendkrachten?
Voor de uitzendkrachten worden de mededelingen tijdelijke werkloosheid verstuurd door het uitzendkantoor. Het uitzendkantoor vermeldt dan dat de mededelingen worden verstuurd voor uitzendkrachten, en vermeldt tevens de naam en het KBO-nummer van uw onderneming.
```

### rva-infoblad-e29-construction-bad-weather p-41f0efbc4df12e0456c37f51 (cited by lk-b9698699-68c1-4f00-9d7c-fccdad640d62)

```text
Voor wie, hoe en wanneer?
De mededeling moet worden gedaan voor elke werknemer die tijdelijk werkloos is wegens slecht weer.
De mededeling moet verstuurd worden aan het RVA-kantoor van de plaats waar de onderneming is gevestigd.
Daarmee bedoelen we de exploitatiezetel van uw onderneming en niet de maatschappelijke zetel.
De mededeling moet worden verstuurd:
maandelijks;
ofwel op de eerste effectieve werkloosheidsdag van de maand;
ofwel de volgende werkdag;
ofwel, als u met zekerheid weet dat de werknemer werkloos zal zijn, de werkdag die voorafgaat aan de eerste effectieve werkloosheidsdag.
U bent hiervan vrijgesteld als u voor de betrokken werknemer(s) in dezelfde kalendermaand al een mededeling hebt gedaan van een eerste effectieve dag tijdelijke werkloosheid wegens werkgebrek om economische redenen of wegens technische storing.
Onder 'werkdagen' worden alle dagen van de week verstaan, met uitzondering van zondagen, feestdagen, vervangende feestdagen en brugdagen.
Voorbeeld:
Woensdag is de eerste effectieve werkloosheidsdag als gevolg van slecht weer: de mededeling kan worden verstuurd op dinsdag, woensdag of donderdag.
Opmerking:
Als de voorgaande of volgende werkdag een zaterdag is, aanvaardt de RVA dat de mededeling verstuurd wordt op de voorafgaande vrijdag of de volgende maandag.
Voorbeeld:
Vrijdag is de eerste effectieve werkloosheidsdag als gevolg van slecht weer: de mededeling kan verstuurd worden op donderdag, vrijdag of ten laatste de volgende maandag.
Bijvoorbeeld: een deeltijdse werknemer die gewoonlijk van maandag tot en met woensdag werkt.
Als de eerste werkloosheidsdag op een maandag valt, mag de mededeling van die eerste werkloosheidsdag ook op de voorafgaande vrijdag of op de daaropvolgende dinsdag worden verstuurd.
Als die op woensdag valt mag de mededeling ook op de voorafgaande dinsdag of op de daaropvolgende donderdag worden verstuurd.
```

### rva-infoblad-e29-construction-bad-weather p-74474ce5c59477fc2d4308b6 (context by lk-b9698699-68c1-4f00-9d7c-fccdad640d62)

```text
Wanneer de werknemers het werk in de loop van de dag moeten onderbreken door slecht weer, bent u hen voor die dag gewaarborgd dagloon verschuldigd.
Als u er zeker van bent dat de werknemers de volgende dag ook niet zullen kunnen werken, kunt u de mededeling aan de RVA dus al doen op de dag waarvoor u gewaarborgd loon verschuldigd bent.
De mededeling is maar één maand geldig (vanaf de dag van de tijdige mededeling tot de laatste kalenderdag van de maand).
Wanneer het slechte weer de volgende maand voortduurt, moet u dus een nieuwe mededeling versturen. Dat doet u ten laatste op de 2de werkdag van die maand.
```

### enterprise-number-royal-decree-2003-06-24 p-88225f8644d65d70c0d06fc2 (context by lk-fd5fc5ff-b118-408c-870b-a93032328133)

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
Dossiernummer : 2003062432
Naar boven
Naar boven
```

### enterprise-number-royal-decree-2003-06-24 p-ec9b0a4d220beb68c25e47fc (cited by lk-fd5fc5ff-b118-408c-870b-a93032328133)

```text
Titel
2003011352
24 JUNI 2003. - Koninklijk besluit tot vaststelling van de toekenningsregels, de samenstelling en de overdrachtsmodaliteiten van het ondernemingsnummer en het vestigingseenheidsnummer in de Kruispuntbank van Ondernemingen(NOTA : Raadpleging van vroegere versies vanaf 30-06-2003 en tekstbijwerking tot 07-08-2020)
Bron: Economie, KMO, Middenstand en Energie
Publicatie: 30 juni 2003
Nummer: 2003011352
bladzijde: 34933
Dossiernummer: 2003-06-24/32
Inwerkingtreding : 1 juli 2003
2 gearchiveerde versies
2 uitvoeringbesluiten
```

### enterprise-number-royal-decree-2003-06-24 p-f1f25cf123509cd9e75acc44 (context by lk-fd5fc5ff-b118-408c-870b-a93032328133)

```text
Inhoudstafel
```

### enterprise-number-royal-decree-2003-06-24 p-2b96cf896c7358b8bd52a244 (context by lk-fd5fc5ff-b118-408c-870b-a93032328133)

```text
Art. 2.[1 De ondernemingsnummers en vestigingseenheidsnummers worden respectievelijk toegekend bij de inschrijving van de geregistreerde entiteit of van de vestigingseenheid ]1.
----------
(1)<KB 2018-12-21/74, art. 2, 002; Inwerkingtreding : 11-02-2019>
```

### enterprise-number-royal-decree-2003-06-24 p-fe21a0baf8136c6f4edb9558 (cited by lk-fd5fc5ff-b118-408c-870b-a93032328133)

```text
Art. 3. Het ondernemings- en het vestigingseenheidsnummer bevatten 10 cijfers.
Het ondernemingsnummer wordt voorgesteld als ZNNN.NNN.NNN, waarbij :
1° Z, het eerste cijfer van het ondernemingsnummer, 0 of 1 is;
2° wanneer Z gelijk is aan 0, het cijfer 0 hoeft niet vertoond te worden;
3° elke positie N uit een cijfer van 0 tot 9 bestaat;
4° na de eerste groep van vier cijfers en de tweede groep van drie cijfers een punt wordt geplaatst.
Het vestigingseenheidsnummer wordt voorgesteld als : Z.NNN.NNN.NNN, waarbij :
1° Z, het eerste cijfer van het vestigingseenheidsnummer, een cijfer van 2 tot 8 is;
2° elke positie N uit een cijfer van 0 tot 9 bestaat;
3° na het eerste cijfer en de twee volgende groepen van drie cijfers een punt wordt geplaatst.
Het negende en het tiende cijfer van het ondernemingsnummer en van het vestigingseenheidsnummer vormen het controlecijfer.
```

### enterprise-number-royal-decree-2003-06-24 p-d088e60aa242c22cfa2dce0d (context by lk-fd5fc5ff-b118-408c-870b-a93032328133)

```text
Art. 4.§ 1. Het ondernemingsnummer dat aan een rechtspersoon werd toegekend, is niet overdraagbaar op een andere [1 geregistreerde entiteit]1.
[1 ...]1
[1 ...]1
[1 ...]1
[1 ...]1
[1 [2 ...]2]1
§ 2. [1 Het ondernemingsnummer dat aan een vereniging of vennootschap zonder rechtspersoonlijkheid wordt toegekend, is niet overdraagbaar op een andere geregistreerde entiteit.]1.
----------
(1)<KB 2018-12-21/74, art. 3, 002; Inwerkingtreding : 11-02-2019>
(2)<KB 2020-07-31/05, art. 1, 003; Inwerkingtreding : 07-08-2020>
```

### enterprise-number-royal-decree-2003-06-24 p-85c0c1ac35ce1d05ae0b57db (cited by lk-fd5fc5ff-b118-408c-870b-a93032328133)

```text
Art. 5.Het aan een natuurlijke persoon toegekende ondernemingsnummer is niet overdraagbaar op [1 een andere geregistreerde entiteit, zelfs wanneer deze geregistreerde entiteit]1 een vennootschap is die enkel uit deze natuurlijke persoon bestaat.
Het nummer blijft aan dezelfde natuurlijke persoon toegekend, zelfs wanneer deze persoon de activiteit onderbreekt of stopzet die aanleiding geeft tot de inschrijving en zelfs wanneer de door de persoon uitgeoefende activiteit verandert.
Onverminderd de toepassing van [1 artikel III.52 van het Wetboek van economisch recht]1, blijft het ondernemingsnummer van een natuurlijke persoon na het overlijden van deze laatste bestaan met het oog op de vereffening van zijn nalatenschap. Het nummer maakt geen deel uit van het vermogen van de overledene en kan niet door een opvolger worden overgenomen.
----------
(1)<KB 2018-12-21/74, art. 4, 002; Inwerkingtreding : 11-02-2019>
```

### enterprise-number-royal-decree-2003-06-24 p-88dd51118eb512bf16da781a (cited by lk-fd5fc5ff-b118-408c-870b-a93032328133)

```text
Art. 6.Het vestigingseenheidsnummer is overdraagbaar bij de overdracht van de betrokken vestigingseenheid van een [1 geregistreerde entiteit]1 naar een andere.
----------
(1)<KB 2018-12-21/74, art. 5, 002; Inwerkingtreding : 11-02-2019>
```

### enterprise-number-royal-decree-2003-06-24 p-0168639f4b592c5b3b2ea20b (cited by lk-fd5fc5ff-b118-408c-870b-a93032328133)

```text
Art. 7. Een ondernemingsnummer dat werd geschrapt, kan door de Kruispuntbank van Ondernemingen niet opnieuw aan een derde worden toegekend.
```

### enterprise-number-royal-decree-2003-06-24 p-ff015e6c1179b3530239d574 (context by lk-fd5fc5ff-b118-408c-870b-a93032328133)

```text
Art. 8.
<Opgeheven bij KB 2018-12-21/74, art. 6, 002; Inwerkingtreding : 11-02-2019>
```

