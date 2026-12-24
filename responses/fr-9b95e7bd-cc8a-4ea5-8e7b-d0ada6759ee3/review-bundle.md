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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 54ec4f76bd2dd6265e261789ab017a162fe5c0b9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 54ec4f76bd2dd6265e261789ab017a162fe5c0b9"
 }
]
```

## lk-06568953-81fa-433e-a50f-d0e96f0af424

- inputSha256: `72c11622ddbb64968148fa3afabf55feec1fe04cb553d789cd4246e76c7d535e`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-23d186a4b7dc169a2794c7f9 (context), programme-act-2023-12-22/p-b42e1df68b467648f98073f6 (cited), programme-act-2023-12-22/p-79932ee0d71129741260fe12 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-06568953-81fa-433e-a50f-d0e96f0af424","kind":"definition","title":"RSVZ withholding: which self-employed social debts count, and the indexed EUR 558.55 de minimis exclusion","actor":{"text":"Contractors and subcontractors whose self-employed social contribution position is assessed by RSVZ/INASTI under article 15/1.","evidenceIds":["e1"]},"action":{"text":"'Social debts' are due self-employed social contributions with accessories and administrative fines under Royal Decree no. 38, amounts owed as jointly liable under its article 15, paragraph 1, third paragraph, and the annual flat-rate company contribution under article 91 of the Law of 30 December 1992 with its increases and accessories.","evidenceIds":["e1"]},"exceptions":[{"text":"Not counted: amounts whose total does not exceed EUR 558.55; amounts not yet due when RSVZ checks; amounts covered by a correctly observed instalment plan with the social insurance fund or bailiff; amounts where the debtor already has both a debt under article 30bis or 30ter of the Law of 27 June 1969 and a debt under article 55 of the Code on amicable and forced recovery (the text joins them with \"en\").","evidenceIds":["e2"]}],"timing":[{"text":"The 'not yet due' exclusion is assessed at the moment RSVZ checks under paragraph 2.","evidenceIds":["e2"]}],"quantities":[{"text":"EUR 558.55, linked to the index in article 14, paragraph 1, adjusted on 1 January each year.","evidenceIds":["e2"]},{"text":"The King may raise that amount by royal decree deliberated in the Council of Ministers up to a maximum of EUR 5,000.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence is the archived Dutch consolidated eJustice text of the Programme Act of 22 December 2023 (NUMAC 2023048600, published 29 December 2023, text updated to 2 July 2026). It shows the amending article as enacted, not the current consolidated wording of the amended instrument; check later amendments of Royal Decree no. 38 (or the Code of Economic Law) and the French text in the Belgian Official Gazette.","Contradiction: the committee report's EUR 2,500 figure (lk-0b74a1da-3ade-4dc6-914c-f42eb924b493) is not in the enacted text. Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 15/1, § 1, 5° (passages p-2568cc1f49a6be9966f4b97e, p-598ed73ca5f65638c93131da) still excludes social debts whose sum does not exceed EUR 558.55, linked to the art. 14, § 1 index and adjusted each 1 January, and lets the King raise that amount to at most EUR 5,000. RSVZ guidance (rsvz-withholding p-fc4f6ce8d1e9452c02bf26cd; rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba) gives EUR 2,647.00 for 2026. The ratio 2,647/558.55 (about 4.739) equals the ratio of the 2026 fine cap 10,578.23 to the statutory 2,232.14, which suggests both guidance figures are the statutory base amounts times one index coefficient. Correction 2026-12-08: the coefficient is archived (rsvz-index-royal-decree-2025-11-25, see the index cross-check line); no royal decree using the King's power to raise the threshold was found in the archive. Current force not certified.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 15/1, § 1, 5°, last indent (passage p-598ed73ca5f65638c93131da) excludes the self-employed social debts 'voor zover er in hoofde van de schuldenaar reeds een schuld bestaat zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 ... en zoals bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering'. The conjunction 'en' requires both a 30bis/30ter (social) debt and an art. 55 Recovery Code (tax) debt. Current force not certified. RSZ guidance on the 50% cap is in rsz-withholding-overview and rsz-withholding-faq-other (see lk-ca3582d9-7def-4827-9915-ddbf7c47c311).","Cross-check 2026-12-08: rsvz-index-royal-decree-2025-11-25 (royal decree of 25 November 2025, Belgian Official Gazette 5 December 2025, in force 1 January 2026; title p-a1ccda9c0691cabdda4fbbec, art. 2 p-cb7f929800f8beb7018a62ca) art. 1, 2° (p-81cb17e8ca081ab0a73e28b2) sets the fraction of royal decree no. 38 art. 14, § 1 for the contributions due for 2026 at 676.50/142.75 (about 4.73905). royal-decree-38-1967 art. 14, § 1 (p-c52c3e95f94f083526d91b76) ties its amounts to index 142.75 and multiplies them each year by that fraction; art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) and art. 17bis, § 1quinquies (p-480d18105e50960318975559) link EUR 558.55 and EUR 2,232.14 to the art. 14, § 1 index and adjust them each 1 January. EUR 558.55 × 676.50/142.75 = EUR 2,646.9988 (EUR 2,647.00 rounded) and EUR 2,232.14 × 676.50/142.75 = EUR 10,578.2326 (EUR 10,578.23 rounded), which are the RSVZ guidance figures for 2026. The index decree names only arts. 11 and 14 of royal decree no. 38, not arts. 15/1 or 17bis, and no archived text states the rounding; that this fraction is the coefficient for these two amounts follows from the 'gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1' wording and is confirmed by the arithmetic and the guidance. The fraction covers 2026 only; each later year needs its own decree. Current force not certified.","Cross-check 2026-12-08: two private-sector sources repeat the RSVZ guidance figure of EUR 2,647.00 for 2026: dlpa-withholding-self-employed-2026-10-01 (p-234261845802ecc2b5a7d0f5) and securex-withholding-construction-cleaning-faq (p-85b28a80085a7b6b10d7bf4c, 'referentiejaar 2026'). They are commentary, not law, and carry less weight than the RSVZ guidance and the index computation recorded here; they confirm but do not establish the figure.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-a1c29d4f3fec3af9eb3cc400, p-234261845802ecc2b5a7d0f5) lists as counted debts the due contributions with accessories, fines for not registering working partners and helpers in the KBO, fines for late and fictitious affiliation, amounts owed as jointly liable, and the companies' annual flat-rate contribution with accessories. These match the categories in royal-decree-38-1967 art. 15/1, § 1, 5° (p-2568cc1f49a6be9966f4b97e), whose 'administratieve geldboeten zoals bedoeld in dit besluit' covers the KBO fines of art. 17bis, §§ 1ter-1quater. Its exclusions for an unexpired payment term, a correctly kept payment plan and a debtor also designated for RSZ and tax debts match § 1, 5° (p-598ed73ca5f65638c93131da). securex-withholding-construction-cleaning-faq (p-eae667f99d5893321037fcf8) adds that a company's joint liability for its active or helping partners' debts can be counted, which matches the 'hoofdelijke aansprakelijke' indent.","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-234261845802ecc2b5a7d0f5) lists amounts contested before a court as an exception to the RSVZ withholding and states the private-principal exception simply as 'de opdrachtgever is een particulier'. royal-decree-38-1967 art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) has no exception for contested debts, and § 7 (p-d12402609870d65fa559f543) excludes only a natural person having the works done exclusively for private purposes. DLPA is private commentary and does not add exceptions to the law text.","Cross-check 2026-12-08: liantis-rsvz-withholding (Liantis social insurance fund page; guidance, not law; p-ad29a8559e24bac338d3da2c) says a (sub)contractor shows red in 'Check Inhoudingsplicht' when its social debts exceed a set amount, EUR 2,647 in 2026. oeccbb-inasti-withholding-2026-10-26 (OECCBB article of 26 October 2026; guidance, not law; p-30d77c2f99fc61e4d60d94c2) cites INASTI for EUR 2,647 for reference year 2026, says the draft decree put to the General Management Committee for the social status of the self-employed (opinion 2024/03) expressed it as EUR 558.55 at index 142.75, a little over EUR 2,500 in 2024, and that the amount published for the year of payment applies rather than a recalculation from the index. Both match the RSVZ guidance and the index computation recorded above. OECCBB treats EUR 558.55 as a draft-decree figure that is not the normative basis, whereas the archived art. 15/1, § 1, 5° itself states EUR 558.55 (royal-decree-38-1967 p-598ed73ca5f65638c93131da); the archived law text governs. Current force not certified.","Cross-check 2026-12-08: oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-30d77c2f99fc61e4d60d94c2) puts EUR 558.55 at index 142.75 at a little over EUR 2,500 in 2024, which explains the committee report's EUR 2,500 as roughly the indexed value of the statutory EUR 558.55 at that time. The report and the enacted text may therefore state the same threshold at different index levels; the literal amounts still differ, as the contradiction line says.","Cross-check 2026-12-08: oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-7cb872e1f76bcf256982e338), citing INASTI, lists the counted debts as due contributions with principal and accessories, the administrative fines for not registering working partners and helpers in the KBO and for not withholding, amounts owed as jointly liable, and the companies' annual flat-rate contribution with accessories, and says INASTI will take fines for late or fictitious affiliation and any costs into account only in a later phase. Excluded, though still owed to the fund: debts whose aggregate does not exceed EUR 2,647 (2026), amounts whose payment term has not expired, and amounts under a payment plan duly kept with the fund or the bailiff; introduction is phased, starting with the highest aggregated debts, so a co-contractor that is green now can be designated at a later update. liantis-rsvz-withholding (guidance; p-b1aa7e1fe726698981a2b1ab) lists unpaid contributions, administrative fines, amounts owed as jointly liable, the company contribution and surcharges. These fit royal-decree-38-1967 art. 15/1, § 1, 5° (p-2568cc1f49a6be9966f4b97e, p-598ed73ca5f65638c93131da); the phasing by debt size and the deferral of affiliation fines are administrative choices with no archived legal basis.","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-a1c29d4f3fec3af9eb3cc400, p-234261845802ecc2b5a7d0f5) counts fines for late and fictitious affiliation now, whereas oeccbb-inasti-withholding-2026-10-26 (p-7cb872e1f76bcf256982e338) reports that INASTI will include them only in a later phase. Both are guidance; royal-decree-38-1967 art. 15/1, § 1, 5° (p-2568cc1f49a6be9966f4b97e) counts administrative fines under the decree without phasing, so neither source settles when RSVZ applies them in practice.","Cross-check 2026-12-08: oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-7cb872e1f76bcf256982e338) reports that INASTI's communication to enterprises adds debts under litigation before the courts to the excluded debts, while INASTI's reference page does not. DLPA's contested-debt exception therefore has an INASTI communication behind it, but still no basis in the archived art. 15/1, § 1, 5° (royal-decree-38-1967 p-598ed73ca5f65638c93131da); the earlier contradiction line stands, now as a conflict between two INASTI texts as well as with the law text.","Cross-check 2026-12-08: news-rsvz-withholding-2026-09-28 (news.belgium.be publication of RSVZ's press release of 28 September 2026, the same text as rsvz-withholding-press-release-2026-09-28; guidance, not law) (p-ea0c04345606c89efc2546b3) says a social debt mainly comprises unpaid self-employed contributions, certain administrative fines ('bepaalde administratieve geldboetes') and the annual company contribution; debts under a payment plan that is kept or under dispute before the courts do not count, and debts below 'de wettelijke drempel (2.647 euro voor 2026)' do not lead to withholding. The EUR 2,647 matches the index computation recorded above and the 'certain' fines fit the phased inclusion reported by OECCBB (oeccbb-inasti-withholding-2026-10-26 p-7cb872e1f76bcf256982e338). Current force not certified.","Contradiction: RSVZ's own press release (news-rsvz-withholding-2026-09-28 p-ea0c04345606c89efc2546b3; same text in rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba) excludes debts under dispute before the courts, which is the INASTI communication to enterprises that OECCBB reports (oeccbb-inasti-withholding-2026-10-26 p-7cb872e1f76bcf256982e338), whereas royal-decree-38-1967 art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) has no exception for contested debts. The press release is guidance and does not add an exception to the law text; no archived legal text for the exclusion was found.","Cross-check 2026-12-09 (RSZ notice, undated, not law; rsz-withholding-contractors-clients-notice p-3b47ea8befe15ace3cfdb5c0, footnote 6): RSZ also says the fines for late and false affiliation and any costs 'zullen in een latere fase worden behandeld'. Two administrations' guidance (RSVZ via OECCBB, and RSZ) now say 'later phase', against the DLPA commentary alone. This narrows the contradiction between guidance sources but does not settle it: art. 15/1, § 1, 5° counts administrative fines under the decree without phasing, and no text gives the date of the later phase.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2023-12-22 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: an outdated note on the wording of the exception was removed."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"5° sociale schulden:\n- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld in dit besluit of in zijn uitvoeringsbesluit;\n- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1, derde lid;\n- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap verschuldigde aanhorigheden."},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"Worden niet beschouwd als sociale schulden in de zin van dit artikel:\n- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55 euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar aangepast;\n- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2 nagaat of er sociale schulden zijn;\n- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;\n- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen."},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot maximaal 5.000 euro."}]}
```

## lk-161fca46-4a7c-40bb-9d86-c2f1d026f753

- inputSha256: `c41a8740fc8c943f5b3591c22d6c1d8bdb9567f546b234f4329b44c03e9301c6`
- dependencyDigests: `{"lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd": "1c48926638805a4e713ccade6edaa0830c0420c6469571d483253fe606a1efde", "lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73": "d398a439723c36c215e4a8259c188a209c037bf0cf0c5ef81e81cdacdb8d15bd"}`
- passages: unemployment-royal-decree-1991/p-7ca8cf1784f7e5a8fdca5010 (context), unemployment-royal-decree-1991/p-1503d0c06c0022702c8ec161 (cited), unemployment-royal-decree-1991/p-d43c7e791ffe730992f67682 (cited), unemployment-royal-decree-1991/p-27b97e15f0e3639db444a94f (context), unemployment-royal-decree-1991/p-84f2f66f75d40a683bcd6e10 (cited), unemployment-royal-decree-1991/p-3ea12490a08480f257e205d9 (context), unemployment-royal-decree-1991/p-49acd28e5b9ab201e88e2401 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-161fca46-4a7c-40bb-9d86-c2f1d026f753","kind":"exception","title":"Unemployment royal decree of 25 November 1991, art. 48, § 1: by way of exception to the rule that benefits require being without work and wage (art. 44), an unemployed person who exercises a secondary activity may receive benefits, reduced under art. 130, if he declares it with the benefit application, already exercised it as an employee for at least the three months before (extended by periods of temporary unemployment and of work prevention by force majeure; exemptions apply), exercises it mainly between 18:00 and 07:00 (not on Saturdays and Sundays and, for the temporarily unemployed, not on usual inactive days), and it is not an excluded activity, including an activity that may not be carried out under the Act of 6 April 1960 on construction works","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"kan mits toepassing van artikel 130, uitkeringen genieten op voorwaarde dat :"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"hij daarvan aangifte doet bij zijn uitkeringsaanvraag;"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"hij deze activiteit reeds uitoefende terwijl hij tewerkgesteld was als werknemer, en dit ten minste gedurende de drie maanden voorafgaand aan de uitkeringsaanvraag; deze periode wordt verlengd met de periodes van tijdelijke werkloosheid in het hoofdberoep en met de periodes van werkverhindering ingevolge overmacht;"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"hij deze activiteit voornamelijk verricht tussen 18 u en 7 uur. Deze beperking geldt niet voor de zaterdagen en de zondagen, en voor de tijdelijk werkloze, evenmin voor de dagen waarop hij in zijn hoofdberoep gewoonlijk inactief is;"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"in een beroep dat alleen na 18 uur wordt uitgeoefend;"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"in een beroep dat valt onder het hotelbedrijf, met inbegrip van de restaurants en de drankgelegenheden, of onder de vermaakondernemingen, of het geen activiteit betreft als leurder, reiziger, verzekeringsagent of -makelaar, tenzij de activiteit van gering belang is;"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"die, krachtens de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, niet verricht mag worden."},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"De werknemer wordt vrijgesteld van de in het eerste lid, 2°, vermelde voorwaarde indien hij, ten aanzien van dezelfde activiteit, reeds voldeed aan deze voorwaarde :\n1° ter gelegenheid van een vorige uitkeringsaanvraag;\n2° of, in de periode die de vestiging als zelfstandige in hoofdberoep voorafging, indien de werknemer een uitkeringsaanvraag indient bij de stopzetting van dit hoofdberoep."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"Voor de volledig werkloze wordt bovendien geen uitkering verleend voor elke zaterdag waarop hij zijn activiteit uitoefent en wordt een uitkering in mindering gebracht voor elke zondag waarop hij zijn activiteit uitoefent."},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"Voor de tijdelijk werkloze wordt bovendien één uitkering in mindering gebracht voor elke zondag en voor elke gewone dag waarop hij gewoonlijk geen activiteit uitoefent in zijn hoofdberoep, tijdens dewelke hij zijn activiteit uitoefent."},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"De werkloze wordt vrijgesteld van de in het eerste lid, 3° bedoelde voorwaarde, indien de activiteit die hij uitoefent bestaat uit de voogdij over niet-begeleide minderjarige vreemdelingen zoals bedoeld in het koninklijk besluit van 22 december 2003 tot uitvoering van Titel XIII, Hoofdstuk 6 \" Voogdij over niet-begeleide minderjarige vreemdelingen"},{"id":"e12","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"Wordt de betreffende activiteit uitgeoefend op een zaterdag, een zondag of een gewone inactiviteitsdag, dan wordt geen toepassing gemaakt van het derde en het vierde lid."},{"id":"e13","sourceId":"unemployment-royal-decree-1991","passageId":"p-84f2f66f75d40a683bcd6e10","quote":"Art. 44. Om uitkeringen te kunnen genieten moet de werkloze wegens omstandigheden onafhankelijk van zijn wil zonder arbeid en zonder loon zijn."},{"id":"e14","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"<KB 2006-07-28/33, art. 4, 154; Inwerkingtreding : 01-08-2006>"},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-d43c7e791ffe730992f67682","quote":"(2)<KB 2022-07-30/10, art. 6, 305; Inwerkingtreding : 01-10-2022>"},{"id":"e16","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"De werkloze mag de betreffende activiteit evenwel niet uitbreiden, behalve indien hij vrijgesteld is van de vereiste van § 1, eerste lid, 2°."}],"actor":{"text":"An unemployed person, fully or temporarily unemployed, who exercises a secondary activity within the meaning of art. 45.","evidenceIds":["e1"]},"action":{"text":"May receive benefits, subject to art. 130 (reduction), on the conditions of art. 48, § 1, first paragraph, 1° to 4°, although art. 44 requires an unemployed person to be without work and wage to receive benefits.","evidenceIds":["e1","e13"]},"conditions":[{"text":"1°: he declares the activity with his benefit application.","evidenceIds":["e2"]},{"text":"2°: he already exercised the activity while employed as an employee, for at least the three months before the benefit application; this period is extended by periods of temporary unemployment in the main occupation and by periods of work prevention through force majeure.","evidenceIds":["e3"]},{"text":"He is exempt from condition 2° if, for the same activity, he already met it on a previous benefit application, or in the period before he set up as self-employed in his main occupation where he applies for benefits on ending that main occupation (§ 1, second paragraph).","evidenceIds":["e8"]},{"text":"3°: he exercises the activity mainly between 18:00 and 07:00; this restriction does not apply on Saturdays and Sundays nor, for the temporarily unemployed, on the days on which he is usually inactive in his main occupation. An unemployed person whose activity is the guardianship of unaccompanied foreign minors under the royal decree of 22 December 2003 is exempt from condition 3°, and the Saturday, Sunday and inactive-day deductions of the third and fourth paragraphs do not apply to that activity (§ 1, fifth paragraph).","evidenceIds":["e4","e11","e12"]},{"text":"4°: the activity is not (a) in an occupation exercised only after 18:00; (b) in the hotel, restaurant and bar trade or entertainment undertakings, or as a hawker, travelling salesman, insurance agent or broker, unless of minor importance; or (c) an activity that may not be carried out under the Act of 6 April 1960 on the execution of construction works (that Act's scope and prohibited days are in the linked records).","evidenceIds":["e5","e6","e7"]},{"text":"The unemployed person may not extend the activity concerned, unless exempt from condition 2° (§ 1, fifth paragraph, last sentence).","evidenceIds":["e16"]}],"timing":[{"text":"Art. 48 in this structure was replaced by the royal decree of 28 July 2006 (in force 1 August 2006); the first sentence of § 1 was last amended by the royal decree of 30 July 2022 (in force 1 October 2022).","evidenceIds":["e14","e15"]}],"quantities":[{"text":"Fully unemployed: no benefit is paid for each Saturday on which he exercises the activity, and one benefit is deducted for each Sunday on which he does (§ 1, third paragraph).","evidenceIds":["e9"]},{"text":"Temporarily unemployed: one benefit is deducted for each Sunday and for each ordinary day on which he usually does not work in his main occupation and on which he exercises the activity (§ 1, fourth paragraph).","evidenceIds":["e10"]}],"limitations":["LR5 improvement 2026-12-16: split from lk-4735cff0-8fdc-408a-97fe-774d73e09ae8, which restated the scope, exclusions and prohibited days of the Act of 6 April 1960 inside this art. 48 record and listed art. 48, § 3 as an exception; added were the force-majeure extension, the exemptions from the three-month condition and the fully unemployed Saturday/Sunday rule. This successor states art. 48, § 1 only and refers to the 1960 Act through 4°, c) and the linked records instead of restating it; the refusal of benefits when the activity is no longer secondary (art. 48, § 3) is in lk-20b09f2a-34b8-42b4-8639-e3b23f530ce4.","Source: consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived (LEGISLATION). No amendment of art. 48 later than the royal decree of 30 July 2022 appears in it.","§ 1bis (twelve-month regime for a self-employed secondary activity), § 2 (declarations set aside on serious, precise and concordant presumptions), art. 45 (what counts as an activity) and art. 130 (reduction) were not analysed. What the royal decree of 30 July 2022 removed from the first sentence of § 1 is not shown in the consolidated text and is unknown. The ministerial decree of 26 November 1991 and RVA instructions were not read.","The ban on extending 'de betreffende activiteit' stands in the paragraph on the guardianship of unaccompanied foreign minors. Whether it covers only that activity or every secondary activity of § 1 is not settled by the text and stays UNKNOWN.","Read together with the 1960 Act ban (lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd) and scope (lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73), a construction worker on unemployment cannot keep benefits for a secondary activity consisting of works covered by that Act on the days it prohibits, unless the Act does not apply to that work or a derogation applies; this combination is a reading, not a quoted rule. Flie does not track workers' secondary activities.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from unemployment-royal-decree-1991 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the ban on extending the activity is now stated."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4735cff0-8fdc-408a-97fe-774d73e09ae8","evidenceIds":["e1"],"note":"Atomic successor: art. 48, § 1 (secondary activity compatible with benefits on conditions)."},{"type":"DEPENDS_ON","target":"lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd","evidenceIds":["e7"],"note":"Exclusion 4°, c) refers to activities that may not be carried out under the Act of 6 April 1960; the prohibited days are stated in that record."},{"type":"DEPENDS_ON","target":"lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73","evidenceIds":["e7"],"note":"Which works fall under the Act of 6 April 1960, and its exclusions, are stated in that record."}]}
```

## lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd

- inputSha256: `1c48926638805a4e713ccade6edaa0830c0420c6469571d483253fe606a1efde`
- dependencyDigests: `{}`
- passages: construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (cited), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (cited), construction-works-act-1960/p-66615fc5718399624c7d620f (cited), construction-works-act-1960/p-975d7e2cb4a7c33ccbc7c28b (context), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-f3bbac31fd30bbde2ace9ece (cited), labour-act-2026-05-18/p-85e756603e1922d816b60b99 (cited), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), labour-act-2026-05-18/p-1716dd217ba265e7c67b0859 (context), labour-act-2026-05-18/p-f8b8c21d2b3ecefc6036adf2 (cited), labour-act-2026-05-18/p-133366f3c17fbe7a268d210a (context), labour-act-2026-05-18/p-1fbc7e78e4b43d985f8c49e7 (context), labour-act-2026-05-18/p-ee2ac9d30f1dd5f007cf45eb (cited), labour-act-2026-05-18/p-a0babd7ba82737b2e2054fbc (context), labour-act-2026-05-18/p-76ba830dd18525c1bbaad57c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd","kind":"prohibition","title":"Ban on construction works on Saturdays, Sundays and public holidays (Act of 6 April 1960, art. 4, 2° to 4°, as in force from 1 June 2026): works covered by the Act may not be carried out on Saturday (or the part of Saturday on which construction workers have rest under the law or a generally binding joint-committee agreement), on Sunday, or on a public holiday or replacement day for which the person concerned is paid under the Public Holidays Act of 4 January 1974; derogations under working-time and rest-day legislation remain possible (art. 5) and infringements are handled under the Social Penal Code (art. 6); art. 4, 1° and art. 4bis were repealed from 1 June 2026 by arts. 19 and 20 of the Act of 18 May 2026, which leave 2° to 4° unchanged","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :"},{"id":"e2","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde"},{"id":"e3","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan;"},{"id":"e4","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zondags;"},{"id":"e5","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.)"},{"id":"e6","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen."},{"id":"e8","sourceId":"construction-works-act-1960","passageId":"p-66615fc5718399624c7d620f","quote":"De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek."},{"id":"e9","sourceId":"labour-act-2026-05-18","passageId":"p-f3bbac31fd30bbde2ace9ece","quote":"Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven."},{"id":"e10","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e11","sourceId":"labour-act-2026-05-18","passageId":"p-f8b8c21d2b3ecefc6036adf2","quote":"Afdeling 4. - Nachtarbeid"},{"id":"e12","sourceId":"labour-act-2026-05-18","passageId":"p-ee2ac9d30f1dd5f007cf45eb","quote":"Afdeling 5. - Beperking van de maximale duur van de opzeggingstermijn"},{"id":"e13","sourceId":"labour-act-2026-05-18","passageId":"p-85e756603e1922d816b60b99","quote":"Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven."},{"id":"e14","sourceId":"construction-works-act-1960","passageId":"p-971950b6d9bd33b7075df9f9","quote":"<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e15","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft."},{"id":"e16","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen."}],"actor":{"text":"Anyone carrying out works covered by the Act of 6 April 1960 (see its arts. 1-3).","evidenceIds":["e1"]},"action":{"text":"Do not carry out the covered works on Saturdays (or the part of Saturday that is rest time for construction workers by law or a generally binding collective agreement), on Sundays, or on public holidays or paid replacement days.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Infringements of the Act and its implementing decrees are detected, established and punished under the Social Penal Code.","evidenceIds":["e8"]}],"exceptions":[{"text":"Derogations in the laws and decrees on working time and rest days remain applicable (art. 5; see the separate proposition on notifying them).","evidenceIds":["e7"]},{"text":"Limits of art. 5: work done under these derogations outside the bounds of art. 4 must be reported to the competent minister unless it follows a schedule in the work rules, and an employer that has no work rules available at the place where the works are carried out cannot rely on the derogations (notification: lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb).","evidenceIds":["e15","e16"]}],"timing":[{"text":"Art. 4, 1° was repealed by art. 19 of the Act of 18 May 2026, which repeals point 1° only, so points 2° to 4° keep their wording. Art. 19 sits in section 4 (night work) of that Act, between the headings of sections 4 and 5, and art. 27 brings section 4 into force on 1 June 2026; the Justel note under art. 4 gives the same date. Art. 19 does not touch 2° to 4°; on the saved texts their wording, last amended in 1971 and 1978, is the one in force on 10 December 2026.","evidenceIds":["e6","e9","e10","e11","e12"]},{"text":"Art. 4bis was repealed by art. 20 of the same Act, in the same section, also from 1 June 2026.","evidenceIds":["e13","e14","e10"]}],"limitations":["Research package rq-19c247afa707564800fa3d06d170cac8 (construction-works-act-1960). Assigned passages p-986609faabbe7913c762783c, p-fe1d1ca5e81626ec3fc990c0; art. 6 (p-66615fc5718399624c7d620f) is neighbouring context. Added on 10 December 2026 for the repeals: art. 4bis of the 1960 Act (p-971950b6d9bd33b7075df9f9) and arts. 19, 20 and 27 and the headings of sections 4 and 5 of the Act of 18 May 2026 (labour-act-2026-05-18, p-f3bbac31fd30bbde2ace9ece, p-85e756603e1922d816b60b99, p-c7941fd8be18b89d8707f501, p-f8b8c21d2b3ecefc6036adf2, p-ee2ac9d30f1dd5f007cf45eb).","Source: Justel consolidated Dutch text of the Act of 6 April 1960 on the execution of construction works, updated to 1 June 2026; its list of amendments ends with the Act of 18 May 2026 (arts. 4 and 4bis). The wording of art. 4, 1° and art. 4bis before 1 June 2026 is not in the copy or in the Act of 18 May 2026; that the repeals sit in that Act's section on night work does not say what they provided, so no claim is made about them. Amendments published after the copies' update date of 1 June 2026 could not be checked on 10 December 2026 (the Justel site answered this environment with a bot check); on the saved texts the quoted provisions are the version in force on 10 December 2026, so far as no later amendment exists.","The exemptions of art. 3 (owner, mutual help, household works, ancillary works, self-employed working alone) limit who the ban reaches. Joint-committee 124 agreements allow specific Saturday work (for example students and up to 96 hours a year in listed cases), already proposed from other sources; how they interact with art. 4 is outside this proposition. The level of sanction in the Social Penal Code was not read. The royal decree of 17 January 2002 (pc124-working-day-limits-royal-decree-2002), which makes binding the PC 124 agreement extending the start and end limits of the working day, cites art. 4 of this Act as its basis; since the Saturday, Sunday and holiday points remain and point 1° is gone, whether those working-day limits still rest on the Act after 1 June 2026 was not checked here.","For Flie: an office warning when work is planned, or a worker records time, on a Saturday, Sunday or public holiday on a site the administrator marked as covered. The warning must not block the worker or rewrite the record, and must say that derogations may apply.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-2026-05-18 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the limits of art. 5 on the derogations are stated."]}
```

## lk-35e63822-750a-4e53-ae39-93cc11489579

- inputSha256: `d908b0745e17bfa90cf6671436317b316d96bd3d55ce27bf81bbc9e233fa8662`
- dependencyDigests: `{}`
- passages: income-tax-code-art-154bis-income-2026/p-bd5564e7bd99a335b4e4526d (cited), income-tax-code-art-154bis-income-2026/p-4d5df833993fc858c5ad4607 (cited), itc-royal-decree-art-63-19-income-2026/p-af2abed6f4c83e0e998ef3cb (cited), overtime-relief-royal-decree-2007-06-03/p-bea7f67a54af61edaa9fa887 (context), overtime-relief-royal-decree-2007-06-03/p-94a0dd1733abe485aebb82e7 (cited), overtime-relief-royal-decree-2007-06-03/p-12d0667663bae88f93a24b65 (context), overtime-relief-royal-decree-2007-06-03/p-e272379ab8be5c3c3ec53da1 (context), overtime-relief-royal-decree-2007-06-03/p-3b23947bba14cfd5a81936e5 (cited), overtime-relief-royal-decree-2007-06-03/p-97b370dea0edd7267137080f (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-7a00610c43514f7df964ca2c (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-16ff33c3d635299451d6792a (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-e8423a37abc00e5bb73bf12d (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-ae536d830197768ff8f54646 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-242ce678ca2c1965df7c018d (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-55c2505d86bcd254aec52d48 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35e63822-750a-4e53-ae39-93cc11489579","kind":"financial","title":"KB/WIB 92 art. 63/19 (version for income 2026): the worker's tax reduction for overtime (art. 154bis ITC 1992) is raised from 24.75% to 66.81% for an hour with a 20% statutory premium and to 57.75% for an hour with a 50 or 100% premium","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag"},{"id":"e2","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag"},{"id":"e3","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"In uitvoering van artikel 154bis, vijfde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e4","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e5","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e6","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"Indien meer dan 180 uren als overwerk zijn gepresteerd"},{"id":"e7","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:"},{"id":"e8","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-bd5564e7bd99a335b4e4526d","quote":"en vijfde lid, dat vierde lid wordt, heeft uitwerking op 01.01.2026"},{"id":"e9","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;"},{"id":"e10","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-94a0dd1733abe485aebb82e7","quote":"Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e11","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12"},{"id":"e12","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"Art. 6319 is van toepassing vanaf 16.06.2017 (art. 7, KB 22.05.2017 - B.S. 06.06.2017; Numac: 2017030371)"},{"id":"e13","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-16ff33c3d635299451d6792a","quote":"Art. 7. In artikel 6319 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 3 juni 2007, worden de woorden \"artikel 154bis, derde lid,\" vervangen door de woorden \"artikel 154bis, vijfde lid,\"."},{"id":"e14","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-242ce678ca2c1965df7c018d","quote":"Inwerkingtreding : 16 juni 2017"}],"actor":{"text":"Workers who perform overtime that gives a right to an overtime premium under art. 29 of the Labour Act of 16 March 1971 or art. 7 of royal decree no. 213 of 26 September 1983 (construction joint committee), within the scope of art. 154bis ITC 1992.","evidenceIds":["e1"]},"action":{"text":"Receive a tax reduction for that overtime at a percentage of the calculation base for the overtime premium that art. 63/19 raises above the 24.75% of the Code.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The raised rates apply within the hour ceilings of the Code, which the decree does not change; they are recorded in lk-afe1853b-9049-4d80-aa73-173dbe78ea04.","evidenceIds":["e6"]},{"text":"No construction-specific rate: the decree distinguishes only by the statutory overtime premium of the hour (20%, or 50 or 100%). Construction enters only through art. 7 of royal decree no. 213 as a source of a statutory premium and through the hour ceilings.","evidenceIds":["e4","e5","e1"]},{"text":"The rates are the maxima the Code allows the King to set (art. 154bis, fifth paragraph after the 2026 renumbering, which art. 63/19 cites).","evidenceIds":["e3","e7","e8"]}],"exceptions":[{"text":"Not for overtime that qualifies for the exemption of art. 38, § 1, first paragraph, 29°/1 or 30° (exempt voluntary overtime). Other cases in which art. 154bis does not apply are recorded with that article.","evidenceIds":["e9"]}],"timing":[{"text":"Set by the royal decree of 3 June 2007 for overtime pay paid or granted from 1 April 2007, confirmed by the Act of 24 July 2008 (art. 12).","evidenceIds":["e10","e11"]},{"text":"The royal decree of 22 May 2017 (art. 7, in force 16 June 2017) only updated the reference to the paragraph of art. 154bis; no rate changed.","evidenceIds":["e12","e13","e14"]}],"quantities":[{"text":"66.81% for an overtime hour with a 20% statutory premium; 57.75% for an hour with a 50 or 100% premium; instead of 24.75%.","evidenceIds":["e4","e5","e2"]}],"limitations":["Source: FisconetPlus consolidated text of the royal decree implementing the Income Tax Code 1992 (KB/WIB 92), version for income 2026, read with the FisconetPlus versions of the Code and the Justel text of the royal decree of 3 June 2007. FisconetPlus is an administrative consolidation; the Belgian Official Gazette text governs. Read 9 December 2026.","Which statutory premium an hour carries (20%, 50% or 100%), and therefore which rate applies, follows from the Labour Act and royal decree no. 213, not from this decree; not examined here.","For Flie: overtime hours recorded in approved time entries can be totalled per worker for payroll, but the tax reduction and the withholding exemption are computed by the employer or social secretariat; Flie must not compute or claim them.","Stale cross-reference, documentation only: in the income-2026 version of art. 154bis the confirmation paragraph still speaks of decrees taken 'ter uitvoering van het zesde lid', while after the 2026 renumbering the power to raise the percentage is the fifth paragraph (the paragraph art. 63/19 cites). No Flie behaviour depends on it.","Split on 23 December 2026 from lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7; this record states only the worker's tax reduction (art. 63/19).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7","evidenceIds":["e2"],"note":"Atomic successor: the worker's tax reduction (art. 63/19)."},{"type":"IMPLEMENTS","target":"lk-afe1853b-9049-4d80-aa73-173dbe78ea04","evidenceIds":["e2"],"note":"Art. 63/19 implements art. 154bis ITC 1992, whose hour ceilings that record holds."}]}
```

## lk-61abf022-af54-4387-833c-667afbb277c7

- inputSha256: `0cbeaece547521244b485b6a8fbc01cbbc4cc700e067c802fb43d962080a208d`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-9f7d8f191112eff5ba181e25 (context), fps-employment-posting-sheet-pc124-fr/p-5be6f579d881e0acb628296a (cited), fps-employment-posting-sheet-pc124-fr/p-b32f6e9e59dd2a628dce8751 (context), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-f3bbac31fd30bbde2ace9ece (cited), labour-act-2026-05-18/p-85e756603e1922d816b60b99 (cited), labour-act-2026-05-18/p-76ba830dd18525c1bbaad57c (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (cited), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-61abf022-af54-4387-833c-667afbb277c7","kind":"threshold","title":"PC 124 posting sheet (FR): working day between 06:00 and 19:00 by derogation from art. 4 of the 1960 Act, read as a derogation up to 31 May 2026; whether the limits bind from 1 June 2026 is unknown","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5be6f579d881e0acb628296a","quote":"Art. 55. § 1er. Par dérogation à l'article 4 de la loi du 6 avril 1960 concernant l'exécution des travaux de"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5be6f579d881e0acb628296a","quote":"construction, les limites de début et de fin de la journée de travail dans les entreprises visées à l'article"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5be6f579d881e0acb628296a","quote":"1er, sont fixées à 6 heures et à 19 heures."},{"id":"e4","sourceId":"labour-act-2026-05-18","passageId":"p-f3bbac31fd30bbde2ace9ece","quote":"Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven."},{"id":"e5","sourceId":"labour-act-2026-05-18","passageId":"p-85e756603e1922d816b60b99","quote":"Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven."},{"id":"e6","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"construction-works-act-1960","passageId":"p-971950b6d9bd33b7075df9f9","quote":"<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e9","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk"},{"id":"e10","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zondags;"}],"actor":{"text":"PC 124 undertakings covered by art. 1 of the working-time agreement 78810 (as reproduced in the sheet).","evidenceIds":["e1","e2"]},"action":{"text":"Up to 31 May 2026: may set working days within the limits of 06:00 (start) and 19:00 (end), by derogation from art. 4 of the Act of 6 April 1960 on the execution of construction works. From 1 June 2026 art. 4, 1° and art. 4bis of that Act are repealed and the remaining art. 4, 2° to 4° concern Saturdays, Sundays and public holidays; whether the agreement's 06:00-19:00 limits still bind from that date (for example as the agreement's own sectoral limits) is unknown and is not inferred either way.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"timing":[{"text":"Derogation reading only for periods up to 31 May 2026. Art. 19 of the Act of 18 May 2026 repeals art. 4, 1° of the Act of 6 April 1960 and art. 20 repeals its art. 4bis; both sit in section 4 of that Act, which art. 27 brings into force on 1 June 2026, and the consolidated 1960 Act gives the same date for both repeals.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"From 1 June 2026: whether the 06:00 and 19:00 limits still bind is unknown; no saved text settles it.","evidenceIds":["e4","e6"]}],"quantities":[{"text":"Start no earlier than 06:00; end no later than 19:00.","evidenceIds":["e3"]}],"limitations":["Research package rq-47a039915a638966f625d5618acf2aa1; FPS Employment (FOD WASO / SPF ETCS) posting information sheet for joint committee 124, French PDF, page footer 'Dernière adaptation: 13/10/2026'. Official guidance (INSTRUCTION) that reproduces or summarises PC 124 collective agreements for posted workers; not law and not the authentic agreement text.","Current applicability and effective period are unverified: the sheet's own references to agreements, binding royal decrees and pending 'force obligatoire' requests must be checked against the deposited agreements and Gazette publications.","The sheet's § 2 (not in this passage) widens the limits to 05:00-19:30 from 1 April to 31 October for building-materials delivery staff on request to the committee. Art. 4 of the 1960 Act and the royal decree of 30 May 1960 are not in this source.","Flie may show a note, never a block, for entries outside these limits; for dates from 1 June 2026 the note must say that whether the limits still bind is unknown.","Written for foreign employers posting workers to Belgium; the same agreements bind Belgian PC 124 employers only within their scope and once binding. Flie computes no pay.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Note 2026-12-10: art. 4, 1° of the Act of 6 April 1960, from which this article derogates, was repealed from 1 June 2026 by the Act of 18 May 2026 (arts. 19 to 21; see the source catalogue and the saved copy of the 1960 Act). Whether the agreement's 06:00-19:00 limits still bind after that date is not settled by the saved texts.","LR5 improvement 2026-12-11: the claim was stated as a current derogation. Verified in the archive: labour-act-2026-05-18 art. 19 (p-f3bbac31fd30bbde2ace9ece), art. 20 (p-85e756603e1922d816b60b99) and art. 27 (p-c7941fd8be18b89d8707f501), and the consolidated construction-works-act-1960 art. 4 and 4bis notes (p-986609faabbe7913c762783c, p-971950b6d9bd33b7075df9f9). Title, action and timing now limit the derogation reading to 31 May 2026 and state the position from 1 June 2026 as unknown. The wording of art. 4, 1° and art. 4bis before repeal is not archived, so no claim is made about what they provided; whether the royal decree of 30 May 1960 or the binding decree of the agreement keeps the limits in force was not checked. An open-question register entry may be warranted; the company administrator, not Flie, would settle the value the company applies.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-2026-05-18 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## lk-61fd2755-c590-4499-aa69-d5eb053452ee

- inputSha256: `26dcf3d9993f7168dc3f0851f352ebb7d3e276da5a951f72bcba90cc0318fbca`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-caf4d4a6eeb52bebc51dfd50 (context), programme-act-2006-12-27/p-0df49b78a6cb1871f3009edd (cited), programme-act-2006-12-27/p-2a38b990d780981e521ab4a1 (context), programme-act-2006-12-27/p-58162a7a82afb4bd40b67b7e (context), programme-act-2006-12-27/p-9912590ecdf3cdf7e7c6c9c8 (cited), programme-act-2006-12-27/p-4e84af92c8e933a18cd81fc3 (context), programme-act-2006-12-27/p-9d1620120a39b1354ce7c13f (context), programme-act-2006-12-27/p-52dce2271fd71f484fe6887e (cited), programme-act-2006-12-27/p-768a0016687e84f1f369a677 (context), programme-act-2006-12-27/p-23ccee812a94e833752b33fc (context), programme-act-2006-12-27/p-cb58e1ec79060b9f94d07978 (cited), programme-act-2006-12-27/p-d8d3c239079c87437b07109d (context), programme-act-2006-12-27/p-73553fbc96b8253da6ef50e6 (context), programme-act-2006-12-27/p-e4b315befbfbf3ab1d7d950a (cited), programme-act-2006-12-27/p-3956ef9a6ee3c373def1179f (context), crb-advice-2009-251-overtime/p-ab668bfa5e54c8386748a9f4 (context), crb-advice-2009-251-overtime/p-84b6fe4fcaec6a6881cf7a8e (cited), crb-advice-2009-251-overtime/p-a590e1cac968a37981deba01 (context), income-tax-code-art-154bis-income-2026/p-bd5564e7bd99a335b4e4526d (context), income-tax-code-art-154bis-income-2026/p-4d5df833993fc858c5ad4607 (cited), income-tax-code-art-275-1-income-2026/p-0c61dd0d642cda39f6a10ef7 (context), income-tax-code-art-275-1-income-2026/p-7be0f569a2c820eb982d6790 (cited), income-tax-code-art-275-1-income-2027/p-813cbf9ad5acd7fb4020ffc9 (cited), overtime-relief-royal-decree-2007-06-03/p-e272379ab8be5c3c3ec53da1 (context), overtime-relief-royal-decree-2007-06-03/p-3b23947bba14cfd5a81936e5 (cited), overtime-relief-royal-decree-2007-06-03/p-97b370dea0edd7267137080f (context), overtime-relief-royal-decree-2007-06-03/p-ae054213380b9ec6e21b711c (context), overtime-relief-royal-decree-2007-06-03/p-0c1bac979f2179df77bb909f (cited), overtime-relief-royal-decree-2007-06-03/p-4e0078011b25912abfd88bcb (cited), overtime-relief-royal-decree-2007-06-03/p-bea7f67a54af61edaa9fa887 (cited), overtime-relief-royal-decree-2007-06-03/p-94a0dd1733abe485aebb82e7 (cited), overtime-relief-royal-decree-2007-06-03/p-12d0667663bae88f93a24b65 (context), overtime-relief-royal-decree-2007-06-03/p-86031c5a47cc1d060c36754c (cited), overtime-relief-royal-decree-2007-06-03/p-8b29dc49d17896e2b6988025 (cited), overtime-relief-royal-decree-2007-06-03/p-982e29d9f8252501730e834b (context), itc-royal-decree-art-63-19-income-2026/p-af2abed6f4c83e0e998ef3cb (cited), itc-royal-decree-art-95-1-income-2026/p-d599d9e6f359c5d379e8c418 (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-7a00610c43514f7df964ca2c (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-16ff33c3d635299451d6792a (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-e8423a37abc00e5bb73bf12d (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-ae536d830197768ff8f54646 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-242ce678ca2c1965df7c018d (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-55c2505d86bcd254aec52d48 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-aba1c70fe273a338891fde44 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-9504e9a4b9f985a06ec1827c (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-80303f4e118cef660fda1e06 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-0c4d5b2afda4dcdb2e719987 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-3d62ced32e91da3e51776444 (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-92fc22681b94d62dee593507 (context), programme-act-2021-12-27/p-637c682ae033f739bd1e6fb7 (context), programme-act-2021-12-27/p-a0af64248d64cfa3dad0af99 (cited), programme-act-2021-12-27/p-175f4dd429b22af85842fd88 (context), programme-act-2021-12-27/p-610517e4eca67fc1add67d90 (context), programme-act-2021-12-27/p-8be443140378026aa6df444b (cited), programme-act-2021-12-27/p-3d7b85927e176037f2c721c8 (context), programme-act-2021-12-27/p-f5980bc9c551900a32d95106 (context), programme-act-2021-12-27/p-9d03b8c85f28540622e675c7 (cited), programme-act-2021-12-27/p-79f7c1877baa52218983276c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-61fd2755-c590-4499-aa69-d5eb053452ee","kind":"amendment","title":"Historical: Programme Act (I) 2006 arts. 16, 18 and 29, 33: the King may raise the overtime tax reduction for workers (art. 154bis ITC 1992) to at most 66.81% and the employer's partial exemption from remitting withholding tax on overtime (art. 275.1 ITC) to at most 32.19%, for overtime pay paid from 1 April 2007 (not used in this single-ceiling form; the Act of 17 May 2007 introduced two-tier maxima, which the royal decree of 3 June 2007 applied: 66.81/57.75% and 32.19/41.25%)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-0df49b78a6cb1871f3009edd","quote":"In artikel 154bis van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005"},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-0df49b78a6cb1871f3009edd","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage tot maximaal 66,81 pct. verhogen."},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-9912590ecdf3cdf7e7c6c9c8","quote":"Artikel 16 is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-52dce2271fd71f484fe6887e","quote":"van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, wordt tussen het derde en vierde lid een nieuw lid ingevoegd"},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-52dce2271fd71f484fe6887e","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage tot maximaal 32,19 pct. verhogen."},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-cb58e1ec79060b9f94d07978","quote":"Artikel 29 is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-52dce2271fd71f484fe6887e","quote":"In artikel (275.1)"},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-e4b315befbfbf3ab1d7d950a","quote":"Publicatie: 28 december 2006"},{"id":"e9","sourceId":"crb-advice-2009-251-overtime","passageId":"p-84b6fe4fcaec6a6881cf7a8e","quote":"Dit koninklijk besluit werd evenwel nooit genomen."},{"id":"e10","sourceId":"crb-advice-2009-251-overtime","passageId":"p-84b6fe4fcaec6a6881cf7a8e","quote":"De Koning heeft van deze mogelijkheid effectief gebruik gemaakt"},{"id":"e11","sourceId":"crb-advice-2009-251-overtime","passageId":"p-84b6fe4fcaec6a6881cf7a8e","quote":"bij koninklijk besluit van 3 juni 2007 tot uitvoering van de artikelen 154bis, derde lid en 275/1 van de WIB 1992 waarbij"},{"id":"e12","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e13","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e14","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e15","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Koninklijk besluit tot uitvoering van de artikelen 154bis, derde lid, en 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992."},{"id":"e16","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12"},{"id":"e17","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Publicatie: 19 juni 2007"},{"id":"e18","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Inwerkingtreding : 29 juni 2007"},{"id":"e19","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-0c1bac979f2179df77bb909f","quote":"In hoofdstuk I van het KB/WIB 92 wordt een afdeling XXVduodecies ingevoegd"},{"id":"e20","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-4e0078011b25912abfd88bcb","quote":"vermelde percentage van 24,75 pct. verhoogd tot"},{"id":"e21","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-4e0078011b25912abfd88bcb","quote":"- 66,81 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;"},{"id":"e22","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-4e0078011b25912abfd88bcb","quote":"- 57,75 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is."},{"id":"e23","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"In artikel 95.1 van hetzelfde koninklijk besluit"},{"id":"e24","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"In uitvoering van artikel 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot"},{"id":"e25","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"- 32,19 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;"},{"id":"e26","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"- 41,25 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is."},{"id":"e27","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-94a0dd1733abe485aebb82e7","quote":"Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e28","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-86031c5a47cc1d060c36754c","quote":"154bis, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de programmawet (I) van 27 december 2006 en de wet van 17 mei 2007"},{"id":"e29","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-86031c5a47cc1d060c36754c","quote":"rekening houdend met welbepaalde maxima in functie van de hoogte van de overwerktoeslag"},{"id":"e30","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-8b29dc49d17896e2b6988025","quote":"Wet van 24-07-2008 gepubliceerd op 07-08-2008"},{"id":"e31","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-8b29dc49d17896e2b6988025","quote":"GEWIJZ. ART: BEKRACHTIGD"},{"id":"e32","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"Art. 6319 is van toepassing vanaf 16.06.2017 (art. 7, KB 22.05.2017 - B.S. 06.06.2017; Numac: 2017030371)"},{"id":"e33","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"In uitvoering van artikel 154bis, vijfde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e34","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e35","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e36","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)"},{"id":"e37","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e38","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e39","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e40","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-16ff33c3d635299451d6792a","quote":"Art. 7. In artikel 6319 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 3 juni 2007, worden de woorden \"artikel 154bis, derde lid,\" vervangen door de woorden \"artikel 154bis, vijfde lid,\"."},{"id":"e41","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-242ce678ca2c1965df7c018d","quote":"Publicatie: 6 juni 2017"},{"id":"e42","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-242ce678ca2c1965df7c018d","quote":"Inwerkingtreding : 16 juni 2017"},{"id":"e43","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-9504e9a4b9f985a06ec1827c","quote":"Overeenkomstig dezelfde logica passen de artikelen 2, 4 en 7 respectievelijk de verwijzingen naar de artikelen 201, 1458 en 154bis van het WIB 92 aan."},{"id":"e44","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-3d62ced32e91da3e51776444","quote":"In het genoemde vierde lid komt echter geen delegatie aan de Koning voor. Er dient allicht naar het vijfde lid verwezen te worden."},{"id":"e45","sourceId":"programme-act-2021-12-27","passageId":"p-a0af64248d64cfa3dad0af99","quote":"tweede lid, van het koninklijk besluit van 27 augustus 1993 tot uitvoering van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij het koninklijk besluit van 20 december 2007, wordt opgeheven."},{"id":"e46","sourceId":"programme-act-2021-12-27","passageId":"p-8be443140378026aa6df444b","quote":"De artikelen 2 en 3 zijn van toepassing op de bezoldigingen die vanaf 1 januari 2022 worden betaald of toegekend."},{"id":"e50","sourceId":"programme-act-2021-12-27","passageId":"p-9d03b8c85f28540622e675c7","quote":"Publicatie: 31 december 2021"}],"actor":{"text":"The King (by decree deliberated in the Council of Ministers), with effects for workers who perform overtime and their employers.","evidenceIds":["e2","e5"]},"action":{"text":"Art. 16 inserts in art. 154bis of the Income Tax Code 1992 a power for the King to raise the percentage of its second paragraph (the tax reduction for overtime pay) to at most 66.81%; art. 29 inserts in art. 275.1 of the same Code a power to raise the percentage of its third paragraph (the part of withholding tax on overtime pay the employer need not remit) to at most 32.19%.","evidenceIds":["e1","e2","e4","e5","e7"]},"timing":[{"text":"Both changes apply to pay for hours performed as overtime that is paid or granted from 1 April 2007 (art. 18, third paragraph, and art. 33). Act published 28 December 2006.","evidenceIds":["e3","e6","e8"]},{"text":"Historical: according to the Central Economic Council (advice 2009-251), no royal decree was taken under the 2006 single-ceiling power; the Act of 17 May 2007 replaced it with two-tier maxima. The royal decree of 3 June 2007, which implements art. 154bis, third paragraph, and art. 275.1, fourth paragraph, as inserted by the Programme Act 2006 and amended by the Act of 17 May 2007, raised the 24.75% base to those maxima: worker 66.81% (20% statutory surcharge) and 57.75% (50 or 100%), employer 32.19% and 41.25%, for overtime pay paid or granted from 1 April 2007. It was published on 19 June 2007, entered into force on 29 June 2007 and was confirmed by the Act of 24 July 2008 (art. 12) with effect from its entry into force. The current Income Tax Code (version for income 2026) keeps 57.75% (worker) and 41.25% (employer) for hours with a 50 or 100% surcharge; from income 2027 the employer's non-remitted amount is reduced in proportion to a correction factor.","evidenceIds":["e9","e10","e11","e15","e16","e17","e18","e20","e21","e22","e24","e25","e26","e27","e28","e29","e12","e13","e14","e19","e23","e30","e31"]},{"text":"Current text (FisconetPlus, version for income 2026): art. 63/19 KB/WIB 92 still raises the worker's 24.75% to 66.81% (20% statutory surcharge) and 57.75% (50 or 100%), now citing art. 154bis, fifth paragraph (art. 7 of the royal decree of 22 May 2017, Gazette 6 June 2017, in force 16 June 2017, only replaced 'artikel 154bis, derde lid' by 'artikel 154bis, vijfde lid'); art. 95/1 still raises the employer's 24.75% to 32.19% and 41.25%, citing art. 275/1, fourth paragraph. The percentages set in 2007 are unchanged; what changed since are the hour ceilings in the Code (see lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7). The other paragraphs of art. 95/1 never carried the overtime rates; since 1 January 2022 the overtime paragraph is the only one left (see the limitations).","evidenceIds":["e32","e33","e34","e35","e36","e37","e38","e39","e40","e41","e42","e43","e44","e45","e46","e50"]}],"quantities":[{"text":"Ceilings: 66.81% (art. 154bis, worker's tax reduction) and 32.19% (art. 275.1, employer's non-remittance).","evidenceIds":["e2","e5"]}],"limitations":["Research package rq-fca341f97a988aecb432fc237dd789b0 (arts. 16 and 18) and rq-925921b940429a637779fcc659b1ccbc (arts. 29 and 33). The index labels p-9912590ecdf3cdf7e7c6c9c8 'Art. 16'; it is the third paragraph of art. 18 (application rule for art. 16). The royal decree of 3 June 2007 confirms that the percentage in art. 154bis, second paragraph (worker's tax reduction), and in art. 275.1, third paragraph (employer's non-remittance), was 24.75% in 2007; the 2006 wording of the amended articles themselves was not read.","Instrument: Programme Act (I) of 27 December 2006 (federal statute), consolidated Justel text updated to 4 June 2024; published 28 December 2006, general entry into force 7 January 2007 per the Justel title block (p-e4b315befbfbf3ab1d7d950a), erratum Gazette 24 January 2007. The cited articles are amending provisions: the operative text sits in the amended code or decree, which may have been changed many times since 2006; the current wording of the amended provisions was not read.","Historical provision. The 2006 power was not used in its single-ceiling form (CRB advice no. 1.671, doc. CRB 2009-251, footnote 3, archived as crb-advice-2009-251-overtime; the advice misdates the Programme Act as '27 december 2007'). Arts. 25-26 of the Act of 17 May 2007 replaced it with two-tier maxima. The royal decree of 3 June 2007 (overtime-relief-royal-decree-2007-06-03, Justel consolidation) confirms the CRB: its art. 1 inserts section XXVduodecies with art. 63^19 in the royal decree implementing the ITC 1992 (worker 66.81% / 57.75%) and its art. 2 adds a first paragraph to the existing art. 95^1 (employer 32.19% / 41.25%), for hours with a 20% and with a 50 or 100% statutory surcharge, applying to overtime pay paid or granted from 1 April 2007; its preamble cites arts. 154bis and 275.1 as amended by the Programme Act (I) 2006 and the Act of 17 May 2007, and the interprofessional agreement 2007-2008 that set the rates at the legal maxima. The CRB's 'arts. 63/19 and 95/1' is correct, except that art. 95^1 was amended, not inserted. Justel lists no amendment of the 2007 decree itself, only its confirmation by the Act of 24 July 2008 (art. 12) with effect from its entry into force on 29 June 2007; the current arts. 63^19 and 95^1 were read on 9 December 2026 in their FisconetPlus versions for income 2026 (itc-royal-decree-art-63-19-income-2026, itc-royal-decree-art-95-1-income-2026): the four percentages are unchanged since 2007; art. 63^19 now cites art. 154bis, fifth paragraph (from 16 June 2017, art. 7 of the royal decree of 22 May 2017, archived as kb-wib-92-amendment-royal-decree-2017-05-22: a cross-reference update only), and art. 95^1's second paragraph was repealed from 1 January 2022 (arts. 3 and 12 of the Programme Act of 27 December 2021, archived as programme-act-2021-12-27). Settled from the two decrees, read 9 December 2026 (kb-wib-92-amendment-royal-decree-2006-08-22, kb-wib-92-amendment-royal-decree-2007-12-20, both Justel, LEGISLATION, VERIFIED): the royal decree of 22 August 2006 (art. 2; Gazette 28 August 2006; remuneration paid or granted from 1 January 2006) inserted art. 95/1 with a single paragraph that raised, under art. 275/3, last paragraph, ITC, the non-remitted withholding tax of universities, colleges, the FNRS and the FWO from 50% to 65% (scientific research). The royal decree of 3 June 2007 (art. 2) put the overtime paragraph before it and edited 'het tweede lid', so that research paragraph became the second paragraph: that is the paragraph the 2007 overtime decree attributes to the decree of 22 August 2006. The royal decree of 20 December 2007 (art. 1; Gazette 31 December 2007; income paid or granted from 1 January 2008) then added a further paragraph raising, under art. 275/6, last paragraph, ITC (paid sports practitioners; the preamble speaks of the wages sports clubs pay their players), the non-remitted 70% to 80%. That sports paragraph is the one art. 3 of the Programme Act of 27 December 2021 calls 'tweede lid ... ingevoegd bij het koninklijk besluit van 20 december 2007' and repealed for remuneration paid or granted from 1 January 2022, in the subsection reforming withholding tax for sports practitioners. The two sources therefore describe different paragraphs and do not contradict each other; the 2022 repeal did not concern overtime, and the first paragraph with the overtime rates (32.19% / 41.25%) was not touched. The two intermediate decrees, now archived and read (kb-wib-92-amendment-royal-decree-2006-12-21, kb-wib-92-amendment-royal-decree-2007-03-12, Justel, LEGISLATION), remove nothing: the royal decree of 21 December 2006 (art. 1; Gazette 29 December 2006; shift and night premiums paid or granted from 1 April 2007) added a paragraph raising, under art. 275/5, § 1, last paragraph, ITC, the non-remitted withholding tax on shift and night premiums from 5.63% to 10.7%; the royal decree of 12 March 2007 (art. 6; Gazette 20 March 2007; remuneration from 1 January 2007) only replaced 'artikel 275.3, laatste lid' by 'artikel 275.3, § 1, laatste lid' in the research paragraph. Paragraph order therefore was: August 2006 research; December 2006 research, shift/night; June 2007 overtime, research (the 'tweede lid' the June 2007 decree edits, the only one still reading 'van het Wetboek van de inkomstenbelastingen 1992'), shift/night; from 2008 overtime, research, shift/night, sports. Answered (read 9 December 2026; kb-wib-92-justel-amendments-table, kb-wib-92-amendment-royal-decree-2009-01-27, kb-wib-92-amendment-royal-decree-2009-07-31, various-tax-provisions-act-2019-05-02, all Justel, LEGISLATION): the research and shift/night paragraphs were both repealed by art. 1 of the royal decree of 31 July 2009 (Gazette 7 August 2009), the research paragraph ('het tweede lid') with effect from 1 January 2009 and the shift/night paragraph ('het derde lid') with effect from 1 June 2009 (art. 5); the royal decree of 27 January 2009 (art. 12, in force 13 February 2009) had just renamed the research funds in that second paragraph, so its change was overtaken retroactively. Between the two repeals the decree speaks of the paragraphs by their numbers at the time it was made; the two-paragraph article that remained (overtime, sports) is consistent with what followed: a royal decree of 15 December 2013 inserted a 'derde lid', and art. 48 of the Act of 2 May 2019 (in force 25 May 2019) repealed that third paragraph by that name. In 2021 the sports paragraph was therefore the second paragraph, and the Programme Act's 'tweede lid' was accurate, not a miscount. The third paragraph came from the royal decree of 15 December 2013 published 20 December 2013 (kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7, Justel, LEGISLATION, read 9 December 2026): art. 1 added it ('wordt aangevuld met een lid'), setting the non-remitted percentage of art. 275/7, third paragraph, ITC at 1.12% under art. 275/7, fourth paragraph; it applied from 1 January 2014 (art. 2). Its amending formula says art. 95/1 was inserted by a decree of '28 augustus 2006' (the publication date of the decree of 22 August 2006) and lists a decree of 8 June 2007 that the Justel table does not show for art. 95/1; neither point changes the sequence. The other royal decree of that date (kb-wib-92-amendment-royal-decree-2013-12-15, published 18 December 2013) only replaces Annex III (the withholding-tax scales) and does not touch art. 95/1. Remaining gaps: The wording of art. 48 of the 2019 Act before its correction by art. 11 of the Act of 27 June 2021 (in force 10 July 2021) was not read; the corrected text names art. 95/1 of the KB/WIB 92. The FisconetPlus version for income 2026 shows the overtime paragraph followed by '(...)' and a note only on the second paragraph's repeal; it does not show the 2019 repeal. The current rule is recorded in lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7. The current ITC (income-tax-code-art-154bis-income-2026, income-tax-code-art-275-1-income-2026) keeps the 24.75% base, these maxima and the rule that a raising decree lapses unless confirmed by law within 12 months; from 1 January 2027 the employer's non-remittance is reduced by the correction factor of art. 275^0/2 (income-tax-code-art-275-1-income-2027; inserted by the Programme Act of 30 May 2026, arts. 20 and 33). The yearly hour caps have changed several times (180, 280 or 360 hours in the version for income 2026). These are tax rules, not employment-law rules; they do not change the overtime premium owed under the Labour Act of 16 March 1971.","History of the paragraphs of art. 95/1 that do not concern overtime, kept as context: its second paragraph was repealed for remuneration paid or granted from 1 January 2022 (Programme Act of 27 December 2021, arts. 3 and 12, Gazette 31 December 2021); that paragraph was the one added by the royal decree of 20 December 2007 (from 1 January 2008), which raised the non-remitted withholding tax for paid sports practitioners (art. 275/6 ITC) from 70% to 80%; it never carried the overtime rates. The 'second paragraph' that the royal decree of 3 June 2007 attributes to the decree of 22 August 2006 is a different paragraph: the original art. 95/1 on scientific research (50% raised to 65%), which became the second paragraph when the overtime paragraph was put before it; a paragraph on shift and night premiums added by the royal decree of 21 December 2006 (5.63% raised to 10.7%) then became the third, and the royal decree of 12 March 2007 only updated a cross-reference in the research paragraph. Later history, read 9 December 2026 from the Justel table of amending acts (kb-wib-92-justel-amendments-table) and the amending texts: the table lists for art. 95/1, after 2007, only the royal decrees of 27 January 2009 and 31 July 2009, a royal decree of 15 December 2013 published 20 December 2013, the Act of 2 May 2019 and the Act of 27 December 2021. The royal decree of 27 January 2009 (art. 12; Gazette 3 February 2009, in force 13 February 2009) only renamed the research funds in the second (research) paragraph. The royal decree of 31 July 2009 (art. 1; Gazette 7 August 2009) repealed the second (research) paragraph with effect from 1 January 2009 and the third (shift/night) paragraph with effect from 1 June 2009 (art. 5), which left overtime and sports. The royal decree of 15 December 2013 (numac 2013003421; Gazette 20 December 2013; in force 1 January 2014, art. 2; confirmed by the Act of 19 December 2014, art. 63, 1°, with effect from its entry into force), art. 1, then added a third paragraph: under art. 275/7, fourth paragraph, ITC (the general exemption from remitting withholding tax), the percentage of art. 275/7, third paragraph, was set at 1.12% for those employers. That paragraph, not overtime, is the one art. 48 of the Act of 2 May 2019 (Title 8, 'repeal of a provision of the KB/WIB 92 confirmed by law'; Gazette 15 May 2019, in force 25 May 2019) repealed, describing it as 'het derde lid, ingevoegd bij het koninklijk besluit van 15 december 2013 en bekrachtigd bij de programmawet van 19 december 2014'. Paragraph sequence: from 1 January 2006 research; from 1 April 2007 overtime, research, shift/night; from 1 January 2008 overtime, research, shift/night, sports; from 1 January 2009 overtime, (research repealed), shift/night, sports; from 1 June 2009 overtime, sports; from 1 January 2014 overtime, sports, general exemption under art. 275/7 (1.12%); from 25 May 2019 overtime, sports; from 1 January 2022 overtime only. The Programme Act's 'tweede lid, ingevoegd bij het koninklijk besluit van 20 december 2007' was therefore accurate: in 2021 the sports paragraph was the second paragraph. Sources: kb-wib-92-amendment-royal-decree-2006-08-22, -2006-12-21, -2007-03-12, -2007-12-20, -2009-01-27, -2009-07-31 and -2013-12-15-art-275-7, various-tax-provisions-act-2019-05-02, programme-act-2021-12-27 and kb-wib-92-justel-amendments-table.","For Flie, overtime hours recorded in time entries feed payroll; the tax relief is computed by the payroll provider, not by Flie.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from kb-wib-92-amendment-royal-decree-2009-07-31 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the history of the paragraphs of art. 95/1 that do not concern overtime moved from the timing to a limitation; an outdated remark was removed."]}
```

## lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73

- inputSha256: `d398a439723c36c215e4a8259c188a209c037bf0cf0c5ef81e81cdacdb8d15bd`
- dependencyDigests: `{}`
- passages: construction-works-act-1960/p-676237caa4f6d0aa10833fab (context), construction-works-act-1960/p-65c89598b89d2464a4f3e90a (cited), construction-works-act-1960/p-fee80bd5b667f5d08508ac73 (context), construction-works-act-1960/p-1cf998ca07adf6d29e91b4d9 (context), construction-works-act-1960/p-429078831b051d27fa3e9ae8 (cited), construction-works-act-1960/p-2c69dabf6c1f15420fa59e66 (cited), construction-works-act-1960/p-4a521767c701965a47644925 (cited), construction-works-act-1960/p-0c102377645fc933f9e8f671 (cited), construction-works-act-1960/p-986609faabbe7913c762783c (context), construction-works-royal-decree-1960-05-30/p-2d45b8b46753ec4f7c5cbf22 (context), construction-works-royal-decree-1960-05-30/p-7f5d2994b4b36454c4b1b754 (cited), construction-works-royal-decree-1960-05-30/p-9c57da9b23a6f8e43487692d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73","kind":"definition","title":"Scope of the Act of 6 April 1960 on the execution of construction works (arts. 1-3; royal decree of 30 May 1960 art. 1): the Act covers the listed works, from ground, foundation, road, masonry and concrete, demolition, roofing, carpentry, glazing, painting, heating, ventilation and sanitary works, scaffolding and underground pipes to electrical installations and metal construction in the building industry, and the King may change the list; it does not apply to works by the owner alone or with spouse or relatives up to the fourth degree, unpaid mutual help or social service, occasional household works within royal maxima (four days a year per owner), ancillary works by own staff of a non-construction business not for third parties, and self-employed persons working alone or with family helpers who are registered or present themselves as contractors","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"construction-works-act-1960","passageId":"p-65c89598b89d2464a4f3e90a","quote":"6 APRIL 1960. - Wet betreffende de uitvoering van bouwwerken."},{"id":"e2","sourceId":"construction-works-act-1960","passageId":"p-429078831b051d27fa3e9ae8","quote":"Artikel 1. Deze wet is van toepassing op de hierna opgesomde werken :"},{"id":"e3","sourceId":"construction-works-act-1960","passageId":"p-429078831b051d27fa3e9ae8","quote":"De grondwerken, daaronder begrepen de werken voor het boren, diepboren, uitgraven van putten en draineren;"},{"id":"e4","sourceId":"construction-works-act-1960","passageId":"p-429078831b051d27fa3e9ae8","quote":"De werken voor het aanleggen van verwarming, verluchting en luchtverversing;"},{"id":"e5","sourceId":"construction-works-act-1960","passageId":"p-2c69dabf6c1f15420fa59e66","quote":"De werken voor het aanleggen en herstellen van elektrische leidingen en installaties in het bouwbedrijf.(25° De metaalbouwwerken in het bouwbedrijf.)"},{"id":"e6","sourceId":"construction-works-act-1960","passageId":"p-4a521767c701965a47644925","quote":"kan de Koning sommige werken van de in artikel 1 vermelde lijst weglaten of die lijst aanvullen met andere werken"},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"Art. 3. Deze wet is niet van toepassing op :"},{"id":"e8","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4"},{"id":"e9","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;"},{"id":"e10","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;"},{"id":"e11","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;)"},{"id":"e12","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze."},{"id":"e13","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-7f5d2994b4b36454c4b1b754","quote":"mogen in hoofde van de meester van het werk, vier dagen per jaar niet overschrijden."}],"actor":{"text":"Anyone carrying out the construction works listed in art. 1 of the Act of 6 April 1960.","evidenceIds":["e1","e2"]},"action":{"text":"The Act applies to the works listed in art. 1, 1° to 25° (for example ground works, heating and ventilation works, electrical installations and metal construction in the building industry).","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The King may remove works from the list or add other works within the competence of the joint committee for construction, after the proposal or advice of the listed bodies.","evidenceIds":["e6"]}],"exceptions":[{"text":"Works by the owner (meester van het werk) alone or helped only by spouse or relatives up to the fourth degree.","evidenceIds":["e7","e8"]},{"text":"Occasional works with unpaid help as mutual aid for one's own home or as social service.","evidenceIds":["e9"]},{"text":"Occasional household works within the maxima set by the King: four days a year per owner (royal decree of 30 May 1960, art. 1).","evidenceIds":["e10","e13"]},{"text":"Ancillary works in a business whose main activity is not listed construction works, carried out by its own staff and not for third parties.","evidenceIds":["e11"]},{"text":"Work by a self-employed person alone or with family helpers, if registered as contractor or presenting itself as such to the public.","evidenceIds":["e12"]}],"limitations":["Research packages rq-19c247afa707564800fa3d06d170cac8 (construction-works-act-1960; assigned passages p-65c89598b89d2464a4f3e90a, p-4a521767c701965a47644925, p-0c102377645fc933f9e8f671) and rq-087de8588abbbcafc57e68d4e6f68d0e (construction-works-royal-decree-1960-05-30). Art. 1 (p-429078831b051d27fa3e9ae8, p-2c69dabf6c1f15420fa59e66) and the decree's art. 1 (p-7f5d2994b4b36454c4b1b754) are neighbouring context.","Source: Justel consolidated Dutch text of the Act of 6 April 1960 on the execution of construction works, updated to 1 June 2026. Art. 4, 1° and art. 4bis were repealed by the Act of 18 May 2026 from 1 June 2026; their earlier wording is not in the copy. Force on 9 December 2026 and later amendments were not verified.","Only some of the 25 listed works are quoted; the full list is in art. 1. The reference to the 'handels- of ambachtsregister' is historic (now the Crossroads Bank for Enterprises); how that maps today was not verified. Wording '(en het geen werken betreft voor rekening van derden;)' was inserted by royal decree no. 5 of 23 October 1978.","For Flie: the company administrator could mark which work types or sites fall under the Act, as the company's own value, so that Flie can warn (never block) when work is planned or recorded on a Saturday, Sunday or public holiday.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-works-act-1960 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## lk-78ea0afe-fcec-4587-8031-63462a9dc683

- inputSha256: `e520506dd7ab42111e865c43f0bedd844acbde91bf027e4c149d24933161d4b1`
- dependencyDigests: `{"lk-9631fe56-5fad-4ded-a28e-4db3142ba139": "4920ae56fdfa7c35129e9e7a0ec16545de88663be0bfcd0f50b402014f205bd6"}`
- passages: social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (cited), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-f4131786eca0c3495969a230 (context), social-security-act-1969/p-62f5b1b07e136da829f175aa (cited), social-security-act-1969/p-c17d9b1881032ca4403351b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78ea0afe-fcec-4587-8031-63462a9dc683","kind":"definition","title":"Social Security Act of 27 June 1969, art. 30bis, § 3, seventh paragraph, and § 3/1: what own social debts are and when an employer is, or is not, regarded as a debtor towards RSZ or a subsistence-security fund","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Voor de toepassing van diezelfde bepaling wordt beschouwd geen schuldenaar te zijn ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"voor het bouwbedrijf (PC 124);"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van de Patronale Dienst voor Organisatie voor Kontrole van de Bestaanszekerheidsstelsels (PDOK)"},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels."},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"Voor de toepassing van paragraaf 2 verstaat men onder sociale schulden, het geheel van de sommen die verschuldigd zijn door een werkgever aan de Rijksdienst voor Sociale Zekerheid."},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid"},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan."}],"actor":{"text":"Employers.","evidenceIds":["e1","e2"]},"action":{"text":"Own social debts are the sums that may be owed to RSZ or to a subsistence-security fund (Act of 7 January 1958) in the capacity of employer. An employer that has not sent all required declarations up to those for the penultimate elapsed quarter is regarded as a debtor towards RSZ; one whose gross wage data for workers up to that quarter are not all available to the subsistence-security fund is regarded as a debtor towards that fund.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Sums claimed under joint liability also count as social debts in the situations of the fifth and sixth paragraphs of § 3 (see the record on the listing of a jointly liable party).","evidenceIds":["e3"]}],"exceptions":[{"text":"Not a debtor towards RSZ (§ 3/1, first paragraph): an employer that has sent RSZ all required declarations up to those for the penultimate elapsed quarter and owes not more than EUR 2,500 in contributions, increases, fixed fees, late interest or legal costs; an employer under the joint committee for construction (PC 124), by derogation from the EUR 2,500 test, that has paid the provisions of art. 34bis of the royal decree of 28 November 1969.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Not a debtor towards a subsistence-security fund (§ 3/1, second paragraph): an employer under PC 124 whose gross wage data for workers up to the penultimate elapsed quarter are all available to the PDOK and that owes not more than EUR 70 as contribution financing the loyalty and bad-weather stamps.","evidenceIds":["e8","e9","e10","e11"]},{"text":"Payment plan (art. 12, § 3, second paragraph, of the same Act): for the RSZ databases of art. 12, § 2, debts under a payment plan obtained without court procedure or enforcement order, or by a final court decision, are not taken into account if the debtor proves that the instalments are strictly respected.","evidenceIds":["e12","e13","e14"]}],"quantities":[{"text":"EUR 2,500 towards RSZ (employers outside PC 124) and EUR 70 towards the fund (PC 124): the text says 'niet meer dan', so an amount equal to the threshold does not make the employer a debtor.","evidenceIds":["e6","e11"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026). Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (the amending footnotes for those changes are outside the cited passages). Check which version applies on the date concerned.","The implementing royal decrees (amounts, time limits, modalities, lists of debts) are not part of this source and were not verified here.","Art. 12, § 3 states the payment-plan exclusion 'for the application of paragraph 2' (the databases); art. 30bis, § 3/1 does not repeat it, so whether it also governs a joint-liability assessment made outside the databases is not stated and stays unknown. The King may add further excluded cases; none were read.","Art. 26, §§ 1, 2 and 2/1 of the royal decree of 27 December 2007, which set the same thresholds, are repealed from 1 April 2019; only § 3, the list of components of own social debts, remains (lk-f838fc1a). lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db and lk-b62565af-c28c-4a48-b851-2e046f0a3d83 record the 2007 wording.","Split on 23 December 2026 from lk-779d3696-bfdc-4084-9c84-e2ecd192aafc; this record states only own social debts and who is regarded as a debtor (§ 3, seventh paragraph, and § 3/1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-779d3696-bfdc-4084-9c84-e2ecd192aafc","evidenceIds":["e1"],"note":"Atomic successor: own social debts and who is regarded as a debtor (§ 3, seventh paragraph, and § 3/1)."},{"type":"DEPENDS_ON","target":"lk-9631fe56-5fad-4ded-a28e-4db3142ba139","evidenceIds":["e1"],"note":"Art. 12, § 3, second paragraph: debts under a strictly respected payment plan are not taken into account for the withholding databases."}]}
```

## lk-79d6267b-5dee-412a-9b15-7b8944f007d2

- inputSha256: `a16bac8a67fde1188fb2fa8b27c4b36a24e1a0fb51576940da8b67d690dbf9db`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-f912da2f754f71af75f9143b (context), royal-decree-2014-02-11/p-2e8ae3f48a88e0b23afd6aae (cited), royal-decree-2014-02-11/p-6308b1783fcaa4e9c3dc3a29 (context), welfare-act-1996/p-0a8f45901d2b6dd94223209b (context), welfare-act-1996/p-08e7192b9c52777d0f568d10 (cited), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79d6267b-5dee-412a-9b15-7b8944f007d2","kind":"obligation","title":"Royal decree 11 February 2014 art. 16, second and third sentences: the registration device used on the site must allow registration through one of the means of art. 3, 1°, 2°, 4° and 5°, and may also allow the means of art. 3, 3°","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 3"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"in artikel 3, 1°, 2°, 4° en 5° bedoelde middelen"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"Het mag ook de registratie mogelijk maken via het in artikel 3, 3° bedoelde middel."},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats."},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet"}],"actor":{"text":"Art. 16 itself names no duty-bearer for the device. Under Welfare Act art. 31quater § 2 (wording shown with an in-force date of 1 January 2027), the persons of § 1 (the construction management in charge of execution, and the contractors and subcontractors it engages) are responsible for the delivery, placement and proper functioning of the registration device on the site.","evidenceIds":["e4","e5"]},"action":{"text":"The registration device used on the site must make it possible to register through one of the means referred to in art. 3, 1°, 2°, 4° and 5° of the royal decree; it may also allow registration through the means of art. 3, 3°.","evidenceIds":["e1","e2","e3"]},"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014, updated only to 19 December 2022. The royal decree of 16 September 2026 and the Programme Act of 30 May 2026 (arrival and departure registration from 1 January 2027) are not reflected; the project's register records that the 2026 decree removes anticipatory registration and makes RSZ's receipt timestamp the registration time. Verify the version in force for each date.","Research proposition only, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Reading of 'een van': the Dutch text requires that the device make registration possible 'via een van de ... bedoelde middelen' (through one of the means of art. 3, 1°, 2°, 4° and 5°). The original record read this as accepting all four means; the Dutch wording alone does not settle whether the device must accept each of the four means or whether any one of them is enough, and the French text is not archived, so that reading is left open. The means of art. 3, 3° are optional ('mag ook').","The duty-bearer is taken from Welfare Act art. 31quater § 2, whose wording the archived consolidation marks as inserted with effect from 1 January 2027 (footnote 3, Programme Act of 30 May 2026 art. 125); the wording before that date is not archived. How this duty relates to the contractor's check of compatible means in art. 15 of the royal decree (a neighbouring passage) was not analysed here.","Carried over from the original record (2026-12-10): from 1 January 2027 the Welfare Act, art. 31sexies, § 2, last paragraph (inserted by art. 127 of the Programme Act of 30 May 2026, read in the consolidated welfare-act-1996), provides that, where the registration means used on the site is the online application of social security, every person presenting at the site must have a registration means of their own, by derogation from the preceding paragraphs of § 2; art. 16 implements § 2, so how its duty to inform co-contractors applies where the online application is the means is not settled by the texts read. Art. 16 itself is not amended by the royal decree of 16 September 2026.","Split from lk-c766ebe0-024d-46ec-b9d8-30a11bd647e4: this record keeps the requirement on the registration device (art. 16, second and third sentences); the duty to inform co-contractors is lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from royal-decree-2014-02-11 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: one quotation was completed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c766ebe0-024d-46ec-b9d8-30a11bd647e4","evidenceIds":["e1","e3"],"note":"Atomic successor holding the second and third sentences of art. 16 (requirement on the registration device); the duty to inform co-contractors is split off as lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### programme-act-2023-12-22 p-23d186a4b7dc169a2794c7f9 (context by lk-06568953-81fa-433e-a50f-d0e96f0af424)

```text
Art. 64. Artikel 95 van de programmawet van 20 december 2020 wordt vervangen als volgt:
"Art. 95. Een bedrag van 103.205.655 (honderd en drie miljoen tweehonderdenvijfduizend zeshonderdvijfenvijftig) USD wordt verrekend ten laste van de vastleggingskredieten van de algemene uitgavenbegroting voor het begrotingsjaar 2020, sectie 14 - FOD Buitenlandse Zaken, Buitenlandse Handel en Ontwikkelingssamenwerking organisatieafdeling 54, activiteitenprogramma 33, basisallocatie 84.23.06.
Dit bedrag zal in 2020 worden vastgelegd en in 5 schijven uitbetaald gedurende de volgende begrotingsjaren:
2020: 20.641.131 USD
2021: 0
2022: 20.641.131 USD
2023: 20.641.131 USD
2024: 41.282.262 USD.".
TITEL 5. - Zelfstandigen
HOOFDSTUK 1. - Register en werkende vennoten en helpers en inhoudingsplicht voor zelfstandigen
Afdeling 1. - Wijzigingen van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen
```

### programme-act-2023-12-22 p-b42e1df68b467648f98073f6 (cited by lk-06568953-81fa-433e-a50f-d0e96f0af424)

```text
Art. 65. In hoofdstuk II van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen wordt een artikel 15/1 ingevoegd, luidende:
"Art. 15/1. § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1, derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55 euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2 nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren, na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der zelfstandigen.
§ 2. Met het oog op het bestrijden van sociale fraude en een betere inning van de sociale zekerheidsbijdragen, beheert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een gegevensbank, waarin de in dit artikel bedoelde sociale schulden worden opgenomen van de eveneens in dit artikel bedoelde aannemers en onderaannemers. Daartoe kan het Rijksinstituut een beroep doen op de gegevensbank betreffende de aangifte van werken bedoeld in artikel 30bis, § 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders teneinde de daarin beschikbare gegevens over de aangifte van werken te gebruiken om de aannemers en onderaannemers bedoeld in dit artikel te vatten.
```

### programme-act-2023-12-22 p-79932ee0d71129741260fe12 (context by lk-06568953-81fa-433e-a50f-d0e96f0af424)

```text
Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank.
§ 3. Overeenkomstig artikel 20, § 1, vierde lid, c) delen de sociale verzekeringsfondsen de gegevens inzake de openstaande sociale schulden van hun aangeslotenen, hierbij een onderscheid makend tussen de hoofdsom en de aanhorigheden, ten laatste binnen de vijf werkdagen volgend op elke wijziging, mee aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen.
§ 4. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt. De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2.
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan de in § 4 bedoelde verplichting, kan de opdrachtgever of aannemer aan de hand van de gegevens bedoeld in paragraaf 2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit artikel.
§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning bepaalde regels.
De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden, alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder verschillende sociale verzekeringsfondsen.
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privédoeleinden laat uitvoeren.
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering.".
```

### unemployment-royal-decree-1991 p-7ca8cf1784f7e5a8fdca5010 (context by lk-161fca46-4a7c-40bb-9d86-c2f1d026f753)

```text
Art. 47. De werknemer die de vergoeding of schadevergoeding waarop hij eventueel aanspraak kan maken wegens beëindiging van zijn arbeidsovereenkomst, niet of slechts gedeeltelijk ontvangen heeft, kan voorlopig uitkeringen genieten gedurende de periode die gedekt zou zijn door deze vergoeding, indien de volgende voorwaarden vervuld zijn:
1° zich ertoe verbinden van zijn werkgever de betaling te eisen, indien nodig langs gerechtelijke weg, van de vergoeding of schadevergoeding waarop hij eventueel recht heeft;
2° zich ertoe verbinden de voorlopig ontvangen uitkeringen terug te storten van zodra hij de vergoeding of de schadevergoeding verkregen heeft;
3° zich ertoe verbinden de Rijksdienst op de hoogte te brengen van elke schuldbekentenis die zijn werkgever doet of van elke gerechtelijke beslissing die wordt genomen met betrekking tot de vergoeding of de schadevergoeding;
4° aan de Rijksdienst de vergoeding of de schadevergoeding, waarvan het recht hem is erkend, over te dragen ten belope van het bedrag van de voorlopig toegekende uitkeringen.
Indien de werknemer binnen het jaar dat volgt op het einde van zijn arbeidsovereenkomst geen rechtsvordering heeft ingesteld bij het bevoegde gerecht ten einde de vergoeding of de schadevergoeding te verkrijgen, wordt hij uitgesloten van het recht op uitkeringen vanaf de datum van de beëindiging van de overeenkomst en voor de periode gedekt door de wettelijke minimum opzeggingstermijnen die gelden in zijn geval.
```

### unemployment-royal-decree-1991 p-1503d0c06c0022702c8ec161 (cited by lk-161fca46-4a7c-40bb-9d86-c2f1d026f753)

```text
Art. 48.<KB 2006-07-28/33, art. 4, 154; Inwerkingtreding : 01-08-2006> § 1. De werkloze die op bijkomstige wijze een activiteit uitoefent in de zin van artikel 45, [2 ...]2 kan mits toepassing van artikel 130, uitkeringen genieten op voorwaarde dat :
1° hij daarvan aangifte doet bij zijn uitkeringsaanvraag;
2° hij deze activiteit reeds uitoefende terwijl hij tewerkgesteld was als werknemer, en dit ten minste gedurende de drie maanden voorafgaand aan de uitkeringsaanvraag; deze periode wordt verlengd met de periodes van tijdelijke werkloosheid in het hoofdberoep en met de periodes van werkverhindering ingevolge overmacht;
3° hij deze activiteit voornamelijk verricht tussen 18 u en 7 uur. Deze beperking geldt niet voor de zaterdagen en de zondagen, en voor de tijdelijk werkloze, evenmin voor de dagen waarop hij in zijn hoofdberoep gewoonlijk inactief is;
4° het geen activiteit betreft :
a) in een beroep dat alleen na 18 uur wordt uitgeoefend;
b) in een beroep dat valt onder het hotelbedrijf, met inbegrip van de restaurants en de drankgelegenheden, of onder de vermaakondernemingen, of het geen activiteit betreft als leurder, reiziger, verzekeringsagent of -makelaar, tenzij de activiteit van gering belang is;
c) die, krachtens de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, niet verricht mag worden.
De werknemer wordt vrijgesteld van de in het eerste lid, 2°, vermelde voorwaarde indien hij, ten aanzien van dezelfde activiteit, reeds voldeed aan deze voorwaarde :
1° ter gelegenheid van een vorige uitkeringsaanvraag;
2° of, in de periode die de vestiging als zelfstandige in hoofdberoep voorafging, indien de werknemer een uitkeringsaanvraag indient bij de stopzetting van dit hoofdberoep.
Voor de volledig werkloze wordt bovendien geen uitkering verleend voor elke zaterdag waarop hij zijn activiteit uitoefent en wordt een uitkering in mindering gebracht voor elke zondag waarop hij zijn activiteit uitoefent.
Voor de tijdelijk werkloze wordt bovendien één uitkering in mindering gebracht voor elke zondag en voor elke gewone dag waarop hij gewoonlijk geen activiteit uitoefent in zijn hoofdberoep, tijdens dewelke hij zijn activiteit uitoefent.
De werkloze wordt vrijgesteld van de in het eerste lid, 3° bedoelde voorwaarde, indien de activiteit die hij uitoefent bestaat uit de voogdij over niet-begeleide minderjarige vreemdelingen zoals bedoeld in het koninklijk besluit van 22 december 2003 tot uitvoering van Titel XIII, Hoofdstuk 6 " Voogdij over niet-begeleide minderjarige vreemdelingen " van de programmawet van 24 december 2002 ". Wordt de betreffende activiteit uitgeoefend op een zaterdag, een zondag of een gewone inactiviteitsdag, dan wordt geen toepassing gemaakt van het derde en het vierde lid. De werkloze mag de betreffende activiteit evenwel niet uitbreiden, behalve indien hij vrijgesteld is van de vereiste van § 1, eerste lid, 2°.
[1 § 1bis. [2 Onverminderd de mogelijkheid om de toepassing te vragen van de regeling voorzien in § 1, kan de werkloze, niet bedoeld in Hoofdstuk XII, die op bijkomstige wijze een activiteit uitoefent in de zin van artikel 45, eerste lid, 1°, mits toepassing van artikel 130, het recht op uitkeringen behouden gedurende een periode van twaalf maanden te rekenen van datum tot datum, vanaf de aanvang van de activiteit of vanaf het tijdstip waarop hij zich op het voordeel van deze bepaling beroept, op voorwaarde dat:]2
1° indien het een volledig werkloze betreft, de werkloosheid niet haar oorsprong vindt in de stopzetting of de vermindering van de arbeid als loontrekkende met het oog op het verkrijgen van dit voordeel;
2° het voordeel niet gevraagd wordt voor een zelfstandige activiteit die in de voorbije 6 jaar, gerekend van datum tot datum, reeds als hoofdberoep werd uitgeoefend;
3° de werkloze de activiteiten die het voorwerp uitmaken van zijn bijberoep niet laat uitoefenen door derden, inzonderheid in het kader van een arbeidsovereenkomst of een aannemingsovereenkomst, behalve indien dit slechts uitzonderlijk gebeurt;
4° de werkloze van de uitoefening van de bijkomstige activiteit aangifte doet en het voordeel van deze bepaling vraagt. De aangifte moet voorafgaandelijk op het werkloosheidsbureau toekomen of moet toekomen binnen de termijn bepaald krachtens artikel 138, eerste lid, 4°, indien de werkloze de aangifte indient ter gelegenheid van een uitkeringsaanvraag.
In afwijking van artikel 71, eerste lid, 4°, moet de werkloze bedoeld in het eerste lid de uitoefening van de toegestane activiteiten niet vermelden op zijn controlekaart, en in afwijking van artikel 71bis, § 2, eerste lid, is hij vrijgesteld van de aldaar vermelde mededeling van de uitoefening van de toegestane activiteiten.
```

### unemployment-royal-decree-1991 p-d43c7e791ffe730992f67682 (cited by lk-161fca46-4a7c-40bb-9d86-c2f1d026f753)

```text
In afwijking van de artikelen 44, 55, 7° en 109, leidt de uitoefening van de toegestane activiteiten niet tot het verlies van de uitkering of tot de vermindering van het aantal uitkeringen.
Het voordeel van deze paragraaf kan slechts opnieuw worden verleend indien de werkloze gedurende de voorbije 6 jaar, gerekend van datum tot datum, niet genoten heeft van dit voordeel.]1
§ 2. De verklaringen die de werkloze aflegt betreffende zijn activiteit, worden terzijde geschoven wanneer zij door ernstige, nauwkeurige en overeenstemmende vermoedens worden tegengesproken.
§ 3. Het recht op uitkeringen wordt ontzegd, zelfs voor de dagen waarop de werkloze geen activiteit verricht, indien de activiteit ingevolge het aantal arbeidsuren of het bedrag van de inkomsten, niet of niet langer het karakter heeft van een bijkomstige activiteit.
De beslissing bedoeld in het eerste lid gaat in :
1° vanaf de dag waarop de activiteit niet langer het karakter heeft van een bijkomstige activiteit, indien er nog geen geldige uitkeringskaart bestond die het recht op uitkeringen verleent voor de periode ingaand vanaf de aangifte of in geval van ontbreken van aangifte of onjuiste of onvolledige aangifte;
2° vanaf de maandag volgend op de afgifte ter post van de brief waarbij de beslissing ter kennis wordt gebracht van de werkloze, in de andere gevallen.
[1 Deze paragraaf is van toepassing zelfs indien de activiteit wordt uitgeoefend buiten de voorwaarden van de §§ 1 en 1bis.]1
----------
(1)<KB 2016-09-11/03, art. 6, 255; Inwerkingtreding : 01-10-2016>
(2)<KB 2022-07-30/10, art. 6, 305; Inwerkingtreding : 01-10-2022>
```

### unemployment-royal-decree-1991 p-27b97e15f0e3639db444a94f (context by lk-161fca46-4a7c-40bb-9d86-c2f1d026f753)

```text
Art. 43.§ 1. Onverminderd de voorgaande bepalingen wordt de vreemde of staatloze werknemer slechts toegelaten tot het recht op uitkeringen indien hij voldoet aan de wetgeving die betrekking heeft op de vreemdelingen en op deze die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten.
De in België verrichte arbeid komt slechts in aanmerking indien hij verricht werd overeenkomstig de wetgeving die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten.
De artikelen 35, 36, 37, § 2 en 38, § 2, zijn slechts toepasselijk binnen de grenzen van een internationale overeenkomst. Nochtans zijn de artikelen 35 en 36 eveneens van toepassing op de onderdanen van de landen opgesomd in de wet van 13 december 1976 houdende goedkeuring van de bilaterale akkoorden betreffende de tewerkstelling in België van buitenlandse werknemers.
§ 2. [1 De vreemde of staatloze werknemer wiens arbeidsvergunning vervallen is en die na een termijn van 90 dagen de arbeid krachtens een nieuwe vergunning hervat heeft, moet op het ogenblik van de uitkeringsaanvraag opnieuw voldoen aan de voorwaarden van artikel 30 of 33 om tot het recht op uitkeringen te kunnen worden toegelaten.]1
Het voorgaande lid is niet toepasselijk op:
1° de werknemer die de toelating heeft zich met zijn gezin in België te vestigen;
2° de werknemer aan wie, in toepassing van de wetgeving die betrekking heeft op het in dienst hebben van vreemde arbeidskrachten, de arbeidsvergunning niet mag worden geweigerd;
3° de persoon die krachtens de toepasselijke wetgeving de hoedanigheid van vluchteling bezit.
----------
(1)<W 2025-07-18/06, art. 114, 329; Inwerkingtreding : 01-03-2026>
HOOFDSTUK III. - Toekenningsvoorwaarden.
Afdeling 1. - Onvrijwillig zonder arbeid en zonder loon zijn.
```

### unemployment-royal-decree-1991 p-84f2f66f75d40a683bcd6e10 (cited by lk-161fca46-4a7c-40bb-9d86-c2f1d026f753)

```text
Art. 44. Om uitkeringen te kunnen genieten moet de werkloze wegens omstandigheden onafhankelijk van zijn wil zonder arbeid en zonder loon zijn.
```

### unemployment-royal-decree-1991 p-3ea12490a08480f257e205d9 (context by lk-161fca46-4a7c-40bb-9d86-c2f1d026f753)

```text
Art. 45.<KB 2006-07-28/33, art. 1, 154; Inwerkingtreding : 01-08-2006> Wordt voor de toepassing van artikel 44 als arbeid beschouwd :
1° de activiteit verricht voor zichzelf die ingeschakeld kan worden in het economische ruilverkeer van goederen en diensten en die niet beperkt is tot het gewone beheer van het eigen bezit;
2° de activiteit verricht voor een derde, waarvoor de werknemer enig loon of materieel voordeel ontvangt dat tot zijn levensonderhoud of dat van zijn gezin kan bijdragen.
Tot bewijs van het tegendeel wordt elke activiteit verricht voor een derde geacht een loon of een materieel voordeel op te leveren.
De Minister bepaalt na advies van het beheerscomité :
1° de voorwaarden en de modaliteiten die dienen vervuld te worden, zowel door de werkloze als door de begunstigde privé-persoon, opdat een vrijwillige en gratis activiteit voor een privé-persoon zou kunnen uitgeoefend worden met behoud van het recht op uitkeringen;
2° de gevallen waarin een vergoeding of een materieel voordeel dat aan een werkloze wordt toegekend in het kader van activiteiten die de werkloze verricht ten bate van een privé persoon of van sportieve activiteiten als amateuristische sportbeoefenaar, voor de toepassing van het eerste lid, 2° en van artikel 46 buiten beschouwing worden gelaten.
Wordt inzonderheid, voor de toepassing van artikel 44, niet als arbeid beschouwd :
1° [3 de niet bezoldigde activiteit in het kader van een artistieke vorming;]3
2° [3 de artistieke activiteit die als hobby wordt verricht;]3
3° [3 de aanwezigheid van de kunstenaar bij een publieke tentoonstelling van zijn artistieke creaties, niet bedoeld in artikel 188, § 1, tweede lid, 4°;]3
4° de voogdij over niet-begeleide minderjarige vreemdelingen zoals bedoeld in het koninklijk besluit van 22 december 2003 tot uitvoering van Titel XIII, Hoofdstuk 6 " Voogdij over niet-begeleide minderjarige vreemdelingen " van de programmawet van 24 december 2002, voor zover de voogdij beperkt blijft tot het equivalent van twee voltijdse voogdijschappen;
5° de vrijetijdsbesteding, indien de volgende voorwaarden gelijktijdig vervuld worden :
a) de activiteit kan gezien zijn aard en omvang niet ingeschakeld worden in het economische ruilverkeer van goederen en diensten;
b) de werkloze bewijst dat de activiteit geen commercieel karakter heeft;
6° de activiteiten als vrijwillige brandweerman of als vrijwilliger bij de civiele bescherming indien zij, overeenkomstig een door de Minister vastgestelde lijst, beschouwd worden als activiteiten waaraan levensgevaar verbonden is of indien geen enkel voordeel toegekend wordt [2 of indien zij verricht zijn tijdens een periode waarin tijdelijke maatregelen van toepassing zijn genomen op basis van de wet van 15 mei 2007 betreffende de civiele veiligheid of van de wet van 14 augustus 2021 betreffende de maatregelen van bestuurlijke politie tijdens een epidemische noodsituatie]2.
In afwijking van het eerste lid, 1°, mag de werkloze die zich voorbereidt op de vestiging als zelfstandige of op een oprichting van een onderneming en die terzake een voorafgaandelijke verklaring aflegt bij het bevoegde werkloosheidsbureau met behoud van uitkeringen de volgende activiteiten verrichten :
1° studies betreffende de haalbaarheid van het vooropgestelde project;
2° het inrichten van lokalen en het aanleggen van het materiaal;
3° het leggen van contacten nodig voor de inwerkingstelling van het project.
```

### unemployment-royal-decree-1991 p-49acd28e5b9ab201e88e2401 (context by lk-161fca46-4a7c-40bb-9d86-c2f1d026f753)

```text
Art. 48bis.
<Opgeheven bij KB 2022-07-30/10, art. 6, 305; Inwerkingtreding : 01-10-2022>
```

### construction-works-act-1960 p-0c102377645fc933f9e8f671 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Art. 3. Deze wet is niet van toepassing op :
1° De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4° graad;
2° De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;
3° De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;
4° De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;) <KBN5 23-10-1978, art. 21.>5° de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze.
```

### construction-works-act-1960 p-986609faabbe7913c762783c (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :
1°[1 ...]1
2° 's zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde (in het paritair comité gesloten collectieve arbeidsovereenkomst) aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan; <KB 01-03-1971, art. 11>
3° 's zondags;
4° op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.) <KBN5 23-10-1978, art. 22.>
----------
(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-971950b6d9bd33b7075df9f9 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 4bis.
<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-fe1d1ca5e81626ec3fc990c0 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 5. Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen.
Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft. <KBN5 23-10-1978, art. 24, § 1>
(De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen.) <KBN5 23-10-1978, art. 24, § 2.>
```

### construction-works-act-1960 p-66615fc5718399624c7d620f (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 6.[1 De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 42, 004; Inwerkingtreding : 01-07-2011>
```

### construction-works-act-1960 p-975d7e2cb4a7c33ccbc7c28b (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 7.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 15°, 004; Inwerkingtreding : 01-07-2011>
```

### labour-act-2026-05-18 p-0e2672651bd0c1030ac0dcd7 (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 18. Hoofdstuk 7 van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen, dat de artikelen 27 en 28 bevat, wordt opgeheven.
Onderafdeling 4. - Wijziging van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-f3bbac31fd30bbde2ace9ece (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven.
```

### labour-act-2026-05-18 p-85e756603e1922d816b60b99 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven.
Onderafdeling 5. - Wijziging van het koninklijk besluit van 30 mei 1960 getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

### labour-act-2026-05-18 p-1716dd217ba265e7c67b0859 (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 9. Bij besluit vastgesteld na overleg in de Ministerraad kan de Koning de bij artikel 8 gewijzigde bepaling opheffen, aanvullen, wijzigen of vervangen.
Afdeling 3. - Bevordering van de inzetbaarheid van de ontslagen werknemer bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
```

### labour-act-2026-05-18 p-f8b8c21d2b3ecefc6036adf2 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 10. In artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, tweede lid, worden de woorden "op het loon" opgeheven;
2° in paragraaf 2, tweede lid, wordt in de Franse tekst het woord "déduites" vervangen door het woord "retenues";
3° in paragraaf 5 worden de woorden "binnen een termijn van twee jaar te rekenen vanaf de inwerkingtreding ervan" vervangen door de woorden "voor 1 juni 2026".
Afdeling 4. - Nachtarbeid
Onderafdeling 1. - Wijzigingen van de Arbeidswet van 16 maart 1971
```

### labour-act-2026-05-18 p-133366f3c17fbe7a268d210a (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 11. In hoofdstuk III, afdeling 4, van de arbeidswet van 16 maart 1971, wordt het opschrift van onderafdeling 1, ingevoegd bij de wet van 17 februari 1997, vervangen als volgt:
"Onderafdeling 1. Definitie van nachtarbeid".
```

### labour-act-2026-05-18 p-1fbc7e78e4b43d985f8c49e7 (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 22. In artikel 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen, laatstelijk gewijzigd bij de wet van 15 januari 2018, wordt de bepaling onder 2° opgeheven.
Onderafdeling 7. - Evaluatie
```

### labour-act-2026-05-18 p-ee2ac9d30f1dd5f007cf45eb (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 23. De bepalingen van deze afdeling maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door de Centrale Raad voor het Bedrijfsleven voor 30 juni 2027.
Afdeling 5. - Beperking van de maximale duur van de opzeggingstermijn
```

### labour-act-2026-05-18 p-a0babd7ba82737b2e2054fbc (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 24. In artikel 37/2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013 en gewijzigd bij de wet van 26 maart 2018, wordt een paragraaf 1/1 ingevoegd, luidende:
" § 1/1. Voor arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 juni 2026, bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer anciënniteit, in afwijking van paragraaf 1, 52 weken en wordt hij niet meer verder opgebouwd.".
```

### labour-act-2026-05-18 p-76ba830dd18525c1bbaad57c (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 21. Artikel 1bis van het koninklijk besluit van 30 mei 1960, getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, ingevoegd bij koninklijk besluit van 20 mei 1980, wordt opgeheven.
Onderafdeling 6. - Wijziging van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen
```

### income-tax-code-art-154bis-income-2026 p-bd5564e7bd99a335b4e4526d (cited by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 154bis, eerste lid, vierde streepje (ingevoerd), en tweede lid, en derde lid (opgeheven), en vierde lid, dat derde lid wordt (vervangen), en vijfde lid, dat vierde lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 47 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-154bis-income-2026 p-4d5df833993fc858c5ad4607 (cited by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 154bis, negende lid, a), treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 44 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 180 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 180 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
(...)
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### itc-royal-decree-art-63-19-income-2026 p-af2abed6f4c83e0e998ef3cb (cited by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
​Art. 6319 is van toepassing vanaf 16.06.2017 (art. 7, KB 22.05.2017 - B.S. 06.06.2017; Numac: 2017030371)
In uitvoering van artikel 154bis, vijfde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
```

### overtime-relief-royal-decree-2007-06-03 p-bea7f67a54af61edaa9fa887 (cited by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. In artikel 95.1 van hetzelfde koninklijk besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijke besluiten van 21 december 2006 en 12 maart 2007, worden volgende wijzigingen aangebracht :
1° vóór het eerste lid wordt het volgende lid toegevoegd :
" In uitvoering van artikel 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :
- 32,19 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;
- 41,25 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is. ".
2° in het tweede lid worden de woorden " van het Wetboek van de inkomstenbelastingen 1992 " vervangen door de woorden " van hetzelfde Wetboek ".
```

### overtime-relief-royal-decree-2007-06-03 p-94a0dd1733abe485aebb82e7 (cited by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 3. Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### overtime-relief-royal-decree-2007-06-03 p-12d0667663bae88f93a24b65 (context by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 4. Onze Vice-Eerste Minister en Minister van Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 juni 2007.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS.
```

### overtime-relief-royal-decree-2007-06-03 p-e272379ab8be5c3c3ec53da1 (context by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2007060351
Naar boven
Naar boven
```

### overtime-relief-royal-decree-2007-06-03 p-3b23947bba14cfd5a81936e5 (cited by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2007003204
3 JUNI 2007. - Koninklijk besluit tot uitvoering van de artikelen 154bis, derde lid, en 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992. (NOTA : Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12, 10).
Bron: Financiën
Publicatie: 19 juni 2007
Nummer: 2007003204
bladzijde: 33485
Dossiernummer: 2007-06-03/51
Inwerkingtreding : 29 juni 2007
```

### overtime-relief-royal-decree-2007-06-03 p-97b370dea0edd7267137080f (context by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-7a00610c43514f7df964ca2c (context by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 6. In artikel 637 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 1 september 1995 en gewijzigd bij de koninklijke besluiten van 20 juli 2000 en 1 september 2006, worden de volgende wijzigingen aangebracht :
1° in paragraaf 1 worden de woorden "de twee bestuurders bedoeld in artikel 3, § 1, 8°, van het koninklijk besluit van 4 maart 1991 met betrekking tot bepaalde instellingen voor collectieve belegging" vervangen door de woorden "de leiders bedoeld in artikel 25, van de wet van 19 april 2014 betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders";
2° in paragraaf 3 worden de woorden "in artikel 68, § 1, van voormeld koninklijk besluit van 4 maart 1991 en moeten overeenstemmen met de voorwaarden gesteld in het koninklijk besluit van 8 maart 1994 op de boekhouding en de jaarrekening van bepaalde instellingen voor collectieve belegging met een veranderlijk aantal rechten van deelneming" vervangen door de woorden "in B van onderafdeling I, Afdeling II, Hoofdstuk 3, Titel I, Boek I, deel II van de wet van 19 april 2014 betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders, in de afdelingen IV en V, van hoofdstuk II, van titel II van het koninklijk besluit van 12 november 2012 met betrekking tot bepaalde openbare instellingen voor collectieve belegging en moeten overeenstemmen met de voorwaarden gesteld in het koninklijk besluit van 10 november 2006 op de boekhouding, de jaarrekening en de periodieke verslagen van bepaalde openbare instellingen voor collectieve belegging met een veranderlijk aantal rechten van deelneming".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-16ff33c3d635299451d6792a (cited by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 7. In artikel 6319 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 3 juni 2007, worden de woorden "artikel 154bis, derde lid," vervangen door de woorden "artikel 154bis, vijfde lid,".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-e8423a37abc00e5bb73bf12d (context by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 8. In artikel 65 van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 20 mei 1997, worden de woorden "of meewerkende echtgenoot" ingevoegd tussen de woorden "bezoldigen van bedrijfsleiders" en de woorden "behalen en die voorafbetalingen".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-ae536d830197768ff8f54646 (context by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2017052210
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-242ce678ca2c1965df7c018d (cited by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2017030371
22 MEI 2017. - Koninklijk besluit houdende diverse bepalingen tot wijziging van het KB/WIB 92
Bron: Financiën
Publicatie: 6 juni 2017
Nummer: 2017030371
bladzijde: 62026
Dossiernummer: 2017-05-22/10
Inwerkingtreding : 16 juni 2017
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-55c2505d86bcd254aec52d48 (context by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### fps-employment-posting-sheet-pc124-fr p-9f7d8f191112eff5ba181e25 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 54. Avec l'accord de l'ouvrier et moyennant l'autorisation de la Commission paritaire de la
construction, il peut être dérogé au repos obligatoire du samedi pour l'ouvrier au service de la clientèle
ce jour dans les entreprises de négoce de matériaux de construction
L'ouvrier occupé le samedi a droit à un repos compensatoire d'une durée équivalente aux heures
prestées le samedi.
4.4.8 Elargissement des limites de début et de fin de la journée de travail
```

### fps-employment-posting-sheet-pc124-fr p-5be6f579d881e0acb628296a (cited by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 55. § 1er. Par dérogation à l'article 4 de la loi du 6 avril 1960 concernant l'exécution des travaux de
construction, les limites de début et de fin de la journée de travail dans les entreprises visées à l'article
1er, sont fixées à 6 heures et à 19 heures.
```

### fps-employment-posting-sheet-pc124-fr p-b32f6e9e59dd2a628dce8751 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
§ 2. Par dérogation au § 1er, les limites de début et de fin de la journée de travail dans les entreprises
du négoce des matériaux de construction, sont fixées, pendant la période allant du 1er avril au 31
octobre inclus, à 5 heures et 19 heures 30 pour les ouvriers préposés à la livraison des matériaux de
construction. Ce régime ne peut cependant être appliqué que si l'employeur en a introduit la demande
auprès de la Commission paritaire124.
4.4.9 Dispositions finales
```

### programme-act-2006-12-27 p-caf4d4a6eeb52bebc51dfd50 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 145.31. Een belastingvermindering wordt verleend voor de uitgaven die tijdens het belastbare tijdperk werkelijk zijn betaald voor de beveiliging van een woning tegen inbraak of brand waarvan de belastingplichtige eigenaar, bezitter, erfpachter, opstalhouder, vruchtgebruiker of huurder is.
De belastingvermindering is niet van toepassing op uitgaven die :
a) genomen zijn als werkelijke beroepskosten;
b) recht geven op de in artikel 69 bedoelde investeringsaftrek;
c) in aanmerking komen voor de toepassing van de artikelen 104, 8�, 145/24, 145/25 of 145/30.
De belastingvermindering is gelijk aan 50 pct. van de in het eerste lid bedoelde uitgaven.
Het totaal van de belastingvermindering mag per belastbaar tijdperk niet meer dan 130 EUR per woning bedragen.
Wanneer een gemeenschappelijke aanslag wordt gevestigd, wordt de belastingvermindering voor de uitgaven met betrekking tot de in het eerste lid bedoelde woning evenredig omgedeeld in functie van :
- het aandeel van elk der echtgenoten in het kadastraal inkomen van die woning, voor de echtgenoten die eigenaar, bezitter, erfpachter, opstalhouder of vruchtgebruiker zijn;
- het belastbaar inkomen van elk der echtgenoten ten opzichte van de som van de belastbare inkomsten van de beide echtgenoten, voor echtgenoten die huurder zijn.
De Koning bepaalt de voorwaarden waaraan de werken met betrekking tot de uitgaven bedoeld in het eerste lid moeten voldoen.
Hij zal bij de wetgevende kamers, onmiddellijk indien ze in zitting zijn, zoniet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten.
De Koning bepaalt tevens de toepassingsmodaliteiten van de vermindering. "
```

### programme-act-2006-12-27 p-0df49b78a6cb1871f3009edd (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 16. In artikel 154bis van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, wordt tussen het tweede en derde lid, een nieuw lid ingevoegd, luidende :
" De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage tot maximaal 66,81 pct. verhogen. "
```

### programme-act-2006-12-27 p-2a38b990d780981e521ab4a1 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 17. Artikel 494, � 6, van hetzelfde Wetboek, ingevoegd bij de wet van 8 april 2003, wordt vervangen als volgt :
" � 6. In afwijking van � 5 hebben, voor de toepassing van dit Wetboek, met uitzondering van de bepalingen van titel VI, hoofdstuk I, afdeling II, de uit een herschatting voortspruitende verhoging van de kadastrale inkomens slechts uitwerking :
- vanaf de eerste dag van het zesde jaar dat volgt op het feit waarvan de aangifte bij artikel 473 is voorgeschreven, wat de onroerende goederen betreft die volledig zijn gelegen in een zone voor positief grootstedelijk beleid in de zin van artikel 145.25;
- vanaf de eerste dag van het negende jaar dat volgt op het feit waarvan de aangifte bij artikel 473 is voorgeschreven, wat de onroerende goederen bedoeld in artikel 145.30.
Het eerste lid is slechts van toepassing op de herschattingen bedoeld in � 1, 2� en 3�.
Aan de periodes van 6 en 9 jaar komt een einde bij de eerstvolgende algemene perequatie. "
```

### programme-act-2006-12-27 p-58162a7a82afb4bd40b67b7e (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 18. De artikelen 12 en 13 zijn van toepassing op de uitgaven gedaan vanaf 1 januari 2007 tot 31 december van het jaar voorafgaand aan het jaar in hetwelk de Europese Commissie de verplichting invoert dat alle voertuigen standaard moeten worden uitgerust met een roetfilter.
De artikelen 11, 14 en 15 zijn van toepassing vanaf aanslagjaar 2008.
```

### programme-act-2006-12-27 p-9912590ecdf3cdf7e7c6c9c8 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 16 is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### programme-act-2006-12-27 p-4e84af92c8e933a18cd81fc3 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 17 treedt in werking op 1 januari 2007.
Afdeling 2. - Vennootschapsbelasting.
```

### programme-act-2006-12-27 p-9d1620120a39b1354ce7c13f (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 28. In artikel 67 van het Wetboek van de inkomstenbelastingen 1992, gewijzigd bij de wet van 27 oktober 1997 en bij de koninklijke besluiten van 20 juli 2000 en 13 juli 2001, worden de volgende wijzigingen aangebracht :
1� de � 1, 1�, en � 3 worden opgeheven;
2� � 5 wordt vervangen als volgt :
" � 5. De Koning regelt de wijze van uitvoering van dit artikel. ";
3� in � 6 worden de woorden " de in de �� 1 tot 3 vermelde bedragen " vervangen door de woorden " de in �� 1 en 2 vermelde bedragen ".
```

### programme-act-2006-12-27 p-52dce2271fd71f484fe6887e (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 29. In artikel (275.1) van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, wordt tussen het derde en vierde lid een nieuw lid ingevoegd, luidende : <Erratum, zie B.St. 24-01-2007, p. 3067>
" De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage tot maximaal 32,19 pct. verhogen. "
```

### programme-act-2006-12-27 p-768a0016687e84f1f369a677 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 30. In artikel (275.3) van hetzelfde Wetboek, ingevoegd en gewijzigd bij de wet van 23 december 2005, worden de volgende wijzigingen aangebracht : <Erratum, zie B.St. 24-01-2007, p. 3067>
1� in de huidige tekst die � 1 wordt, wordt het derde lid, 3�, vervangen als volgt :
" 3� met dien verstande dat het percentage van 50 pct. wordt verminderd tot 25 pct., aan ondernemingen die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in � 2 bedoeld diploma hebben. ";
2� � 1 wordt aangevuld als volgt :
" Eenzelfde bezoldiging of eenzelfde deel ervan kan slechts in aanmerking komen voor ��n van de in deze paragraaf bedoelde vrijstellingen van doorstorting van bedrijfsvoorheffing. ";
3� het artikel wordt aangevuld met een � 2, luidende :
" � 2. De in � 1, derde lid, 3�, bedoelde diploma's zijn :
1� ofwel, een diploma van doctor in de toegepaste wetenschappen, in de exacte wetenschappen, in de geneeskunde, in de diergeneeskunde of in de farmaceutische wetenschappen, of van burgerlijk ingenieur;
2� ofwel, een diploma van master of een gelijkwaardig diploma in de studiegebieden of combinaties van studiegebieden van :
a) voor de Vlaamse gemeenschap
- wetenschappen;
- toegepaste wetenschappen;
- toegepaste biologische wetenschappen;
- geneeskunde;
- diergeneeskunde;
- farmaceutische wetenschappen;
- biomedische wetenschappen;
- industri�le wetenschappen, technologie en nautische wetenschappen;
- biotechniek;
- architectuur;
```

### programme-act-2006-12-27 p-23ccee812a94e833752b33fc (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 32. De artikelen 28 en 31 zijn van toepassing vanaf aanslagjaar 2008.
Elke wijziging die vanaf 17 oktober 2006 aan de afsluitingsdatum van de jaarrekening wordt aangebracht, is zonder uitwerking op de toepassing van de in het eerste lid vermelde bepalingen.
```

### programme-act-2006-12-27 p-cb58e1ec79060b9f94d07978 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 33. Artikel 29 is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### programme-act-2006-12-27 p-d8d3c239079c87437b07109d (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 34. Artikel 30 is van toepassing op de bezoldigingen die vanaf 1 januari 2007 worden betaald of toegekend.
Afdeling 4. - Diverse bepalingen.
```

### programme-act-2006-12-27 p-73553fbc96b8253da6ef50e6 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2006122730
Naar boven
Naar boven
```

### programme-act-2006-12-27 p-e4b315befbfbf3ab1d7d950a (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2006021362
27 DECEMBER 2006. - Programmawet (I). (NOTA : Raadpleging van vroegere versies vanaf 28-12-2006 en tekstbijwerking tot 04-06-2024)
Bron: Kanselarij van de Eerste Minister
Publicatie: 28 december 2006
Nummer: 2006021362
bladzijde: 75178
Dossiernummer: 2006-12-27/30
Inwerkingtreding : 7 januari 2007
Opheffing : 1 april 2007 (ART. 206)
Erratum :Publicatie van 24 januari 2007, nummer 2007200103, bladzijde 3067 beeld van de offici�le publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2004003022 2005003682 2006003099 2006003339 2003012228 2006022887 2003003368 1991071751 2006014273 1968080501 2005021090 1971063001 1947062660 2006202314 2005021182 1993009167 1923053150 2006022703 2000003794 2003021248 2006022732 1939121901 1991022051 1978080401 2006202312 1978102310 2002012455 1967102410 2005021099 1997003241 1996022170 2000022082 1970060309 1971041001 2003003367 2003022481 2005021175 1970072012 1865050550 1936033102 1939113002 1984021127 1965041207 2006009449 1981001048 1991003014 1997022063 2001022201 1927030201 1944122850 1967101056 1969062710 2001012803 1998021488 1994021117 1984022160 1997022010 1967111030 2002021488 1969070305 2004021170 2003012302 1991021064
49 gearchiveerde versies
111 uitvoeringbesluiten
```

### programme-act-2006-12-27 p-3956ef9a6ee3c373def1179f (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
TITEL I. - Algemene bepaling.
```

### crb-advice-2009-251-overtime p-ab668bfa5e54c8386748a9f4 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
worpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 voor de toe-
passing van de structurele vermindering van de RSZ-werkgeversbijdragen;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking
stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten
worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij
overwerk presteren.
De niet te storten bedrijfsvoorheffing bedraagt een percentage van het bruto bedrag van de
bezoldigingen dat als berekeningsgrondslag heeft gediend voor de overwerktoeslag voor de
uren die als overuren gepresteerd werden (sociaal bruto). De berekeningsgrondslag voor de
overwerktoeslag omvat alle overuren, d.w.z. ook de uren die niet uitbetaald worden, maar wor-
den omgezet in inhaalrust.
Dat percentage bedraagt thans3 :
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van
toepassing is (bouwsector);
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 %.
van toepassing is.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 65 uren die hij als over-
werk presteert.
3 Oorspronkelijk bedroeg het percentage 24,75 %. De programmawet van 27 december 2007 liet de Koning toe om vanaf
1 april 2007 het voordeel te verhogen voor de werknemer tot maximaal 66,81 % en voor de werkgever tot maximaal
```

### crb-advice-2009-251-overtime p-84b6fe4fcaec6a6881cf7a8e (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
32,19 %. Dit koninklijk besluit werd evenwel nooit genomen. De artikelen 25 en 26 van de wet van 17 mei 2007 hou-
dende de uitvoering van het interprofessioneel akkoord voor de periode 2007-2008 past de artikelen 154bis, derde lid
en 275/1 van de WIB 1992 zoals gewijzigd door de programmawet aan en machtigt de Koning om vanaf 1 april 2007
het percentage voor de vrijstelling van de doorstortingsverplichting in hoofde van de werkgever te verhogen tot 32,19
% voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is en 41,25 % voor een
gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is en het percentage van de
belastingvermindering in hoofde van de werknemer te verhogen tot 66,81 % voor een gepresteerd uur waarop een
wettelijke overwerktoeslag van 20 % van toepassing is en 57,75 % voor een gepresteerd uur waarop een wettelijke
overwerktoeslag van 50 of 100 % van toepassing is. De Koning heeft van deze mogelijkheid effectief gebruik gemaakt
bij koninklijk besluit van 3 juni 2007 tot uitvoering van de artikelen 154bis, derde lid en 275/1 van de WIB 1992 waarbij
voormelde percentages werden ingeschreven in de artikelen 63/19 en 95/1 van het koninklijk besluit ter uitvoering van
de WIB 1992.
Advies nr. 1.671
- 12 - CRB 2009-251 DEF
CCR 10
Om de bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werk-
gever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de
werknemers voor wie de vrijstelling wordt gevraagd, overwerk hebben gepresteerd tijdens de
periode waarop die aangifte betrekking heeft.
De schuldenaar van de bedrijfsvoorheffing moet een nominatieve lijst ter beschikking van de
```

### crb-advice-2009-251-overtime p-a590e1cac968a37981deba01 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
administratie houden met daarin, voor elke werknemer, de volledige identiteit, het aantal uren
overwerk, de berekeningsgrondslag van de overwerktoeslag en de periode van het jaar gedu-
rende dewelke die werknemer overwerk heeft gepresteerd.
De werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op de door de
werknemer gepresteerd overwerk moeten twee aangiften in de bedrijfsvoorheffing indienen:
Een eerste aangifte die betrekking heeft op de aan al de werknemers betaalde of toegekende
bezoldigingen. Deze aangifte moet volgende vermeldingen bevatten:
- in het vak “belastbare inkomsten”: het bruto belastbaar inkomen;
- in het vak “verschuldigde bedrijfsvoorheffing”: de uiteindelijk verschuldigde bedrijfsvoorhef-
fing.
Een tweede aangifte heeft uitsluitend betrekking op bezoldigingen van werknemers waarvoor
vrijstelling van storting van de bedrijfsvoorheffing gevraagd wordt. Deze aangifte moet volgen-
de specifieke vermeldingen bevatten:
- in het vak “aard van de inkomsten”: een code 08 voor overuren van toepassing tot en met 31
maart 2007 en voor overuren van toepassing vanaf 1 april 2007 een code 44 als de vermin-
dering 41,25% bedraagt en een code 45 als de vermindering 32,19 % bedraagt;
- in het vak “belastbare inkomsten”: de berekeningsgrondslag die heeft gediend voor de bere-
kening van de overwerktoeslag van de werkelijk gepresteerde overuren in die periode. Hier
mogen enkel de eerste 65 uren overwerk van iedere werknemer worden vermeld;
- in het vak “verschuldigde bedrijfsvoorheffing”: een negatief bedrag gelijk aan 24,75 %, 32,19
```

### income-tax-code-art-275-1-income-2026 p-0c61dd0d642cda39f6a10ef7 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2751, elfde lid, treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 45 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-275-1-income-2026 p-7be0f569a2c820eb982d6790 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2751, zesde lid, en zevende lid (opgeheven), en achtste lid, dat zevende lid wordt (vervangen), en negende lid, dat achtste lid wordt, en tiende lid, dat negende lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 48 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert.
(...)
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs. De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°.
```

### income-tax-code-art-275-1-income-2027 p-813cbf9ad5acd7fb4020ffc9 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2751, twaalfde lid (ingevoegd), treedt in werking op 01.01.2027 (art. 20 en 33, progW 30.05.2026 - B.S. 01.06.2026; Numac: 2026003986)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs. De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°.
Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.
```

### overtime-relief-royal-decree-2007-06-03 p-ae054213380b9ec6e21b711c (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Tekst
```

### overtime-relief-royal-decree-2007-06-03 p-0c1bac979f2179df77bb909f (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1. In hoofdstuk I van het KB/WIB 92 wordt een afdeling XXVduodecies ingevoegd die luidt als volgt :
" Afdeling XXVduodecies - Vermindering voor bezoldigingen ingevolge het presteren van overwerk dat recht geeft op een overwerktoeslag (Wetboek van de inkomstenbelastingen 1992, artikel 154bis )
```

### overtime-relief-royal-decree-2007-06-03 p-4e0078011b25912abfd88bcb (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 63. 19. In uitvoering van artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :
- 66,81 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;
- 57,75 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is. ".
```

### overtime-relief-royal-decree-2007-06-03 p-86031c5a47cc1d060c36754c (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op het Wetboek van de inkomstenbelastingen 1992, inzonderheid op de artikelen :
- 154bis, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de programmawet (I) van 27 december 2006 en de wet van 17 mei 2007;
- 275.1, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de programmawet (I) van 27 december 2006 en de wet van 17 mei 2007;
Gelet op het KB/WIB 92, inzonderheid op artikel 95.1, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijk besluit van 21 december 2006 en 12 maart 2007;
Gelet op het advies van de Inspecteur van Financiën, gegeven op 17 april 2007;
Gelet op de akkoordbevinding van Onze Minister van Begroting van 20 april 2007;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen door de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Gelet op de dringende noodzakelijkheid;
Overwegende :
- dat de wet van 17 mei 2007 houdende uitvoering van het interprofessioneel akkoord voor de periode 2007-2008 bepaalt dat in het kader van de fiscale voordelen die worden verleend voor de uren die als overwerk worden gepresteerd, de Koning bij in Ministerraad overlegd besluit het percentage van de belastingvermindering voor de bezoldigingen van werknemers en het percentage van de vrijstelling inzake doorstorting van bedrijfsvoorheffing voor bepaalde werkgevers kan verhogen, rekening houdend met welbepaalde maxima in functie van de hoogte van de overwerktoeslag;
- dat in het interprofessioneel akkoord werd overeengekomen om deze percentages vast te stellen op de in de voormelde wet bepaalde maxima voor de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd;
- dat dit besluit louter het sluitstuk vormt op reglementair vlak van de omzetting in wettelijke bepalingen, zoals gewild door de wetgever, van wat werd overeengekomen in het interprofessioneel akkoord 2007-2008;
- dat dit besluit dus dringend moet worden getroffen;
Op de voordracht van Onze Vice-Eerste Minister en Minister van Financiën en op het advies van Onze in Raad vergaderde Ministers,
Hebben Wij besloten en besluiten Wij :
```

### overtime-relief-royal-decree-2007-06-03 p-8b29dc49d17896e2b6988025 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Wijziging(en)
Wet van 24-07-2008 gepubliceerd op 07-08-2008
GEWIJZ. ART: BEKRACHTIGD
```

### overtime-relief-royal-decree-2007-06-03 p-982e29d9f8252501730e834b (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2007/06/03/2007003204/justel Link kopiëren
Beeld van de officiële publicatie
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### itc-royal-decree-art-95-1-income-2026 p-d599d9e6f359c5d379e8c418 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)
In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
(...)
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-aba1c70fe273a338891fde44 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Gelet op de akkoordbevinding van de Minister voor Begroting, gegeven op 23 januari 2017;
Gelet op het advies nr. 61.165/3 van de Raad van State, gegeven op 18 april 2017, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973
Op de voordracht van de Minister van Financiën,
Hebben Wij besloten en besluiten Wij :
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-9504e9a4b9f985a06ec1827c (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het besluit dat ter ondertekening aan Uwe Majesteit wordt voorgelegd, strekt ertoe :
- verwijzingen naar artikelen van het Wetboek van de Inkomstenbelastingen 1992 (WIB 92) aan te passen ingevolge recente wijzigingen;
- verwijzingen naar bepaalde recent gewijzigde financiële wetgeving aan te passen;
- een technische wijziging aan te brengen die noodzakelijk is ingevolge de aanpassing van de terminologie in het WIB 92 en in het KB/WIB 92, en die sindsdien niet is gedaan.
In die zin voegen de artikelen 3, 11 tot 14, 15 tot 17, 19 tot 22 en 25 tot 26 in het KB/WIB 92 nieuwe verwijzingen naar artikel 90 van het WIB 92 in. Sinds de wet van 26 december 2015 houdende maatregelen inzake versterking van jobcreatie en koopkracht (wet op "Tax Shift") in artikel 90 van het WIB 92 immers onderverdeeld in leden. Het paste dus om de verwijzingen naar dit bestaand artikel in het KB/WIB 92 te herzien.
Overeenkomstig dezelfde logica passen de artikelen 2, 4 en 7 respectievelijk de verwijzingen naar de artikelen 201, 1458 en 154bis van het WIB 92 aan.
De artikelen 5, 6, 18, 23 en 24 vervangen de verwijzingen naar de wet van 4 december 1990 op de financiële transacties en de financiële markten en de verwijzingen naar het koninklijk besluit van 4 maart 1991 met betrekking tot bepaalde instellingen voor collectieve belegging door verwijzingen naar de nieuwe wetten van 19 april 2014 betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders en van 3 augustus 2012 betreffende de instellingen voor collectieve belegging die voldoen aan de voorwaarden van Richtlijn 2009/65/EG en de instellingen voor belegging in schuldvorderingen.
Ingevolge de recente staatshervormingen heft artikel 1 de verwijzing naar het Instituut tot aanmoediging van het wetenschappelijk onderzoek in nijverheid en landbouw op en vervangt het door verwijzingen naar het Agentschap Innoveren en Ondernemen voor het Vlaamse Gewest en naar de Direction générale opérationnelle de l'Economie, de l'Emploi et de la Recherche (DGO6) voor het Waalse Gewest.
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-80303f4e118cef660fda1e06 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 8 bevat enkel aanpassing van de terminologie ingevolge gelijkaardige aanpassingen in het WIB 92 en in het KB/WIB 92.
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-0c4d5b2afda4dcdb2e719987 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 2
5. Het in artikel 2 van het ontwerp vermelde te vervangen zinsdeel in artikel 49bis van het KB/WIB 92 ("in artikel 69, § 2") komt niet voor in de eerste paragraaf van dat artikel (daarin komt het zinsdeel "van artikel 69, § 2" voor). Doch ook in die paragraaf zou de verwijzing naar artikel 69, § 2, dat is opgeheven, vervangen moeten worden door een verwijzing naar artikel 201, § 2.
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-3d62ced32e91da3e51776444 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 7
6. Artikel 7 van het ontwerp strekt ertoe om in artikel 6319 van het KB/WIB 92 het zinsdeel "artikel 154bis, derde lid" te vervangen door het zinsdeel "artikel 154bis, vierde lid". In het genoemde vierde lid komt echter geen delegatie aan de Koning voor. Er dient allicht naar het vijfde lid verwezen te worden.
De griffier,
A. Goossens
De voorzitter,
J. Baert
----------
(1) Wet van 3 augustus 2012 "betreffende de instellingen voor collectieve belegging die voldoen aan de voorwaarden van Richtlijn 2009/65/EG en de instellingen voor belegging in schuldvorderingen".
(2) Wet van 19 april 2014 "betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-92fc22681b94d62dee593507 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2017/05/22/2017030371/justel Link kopiëren
Beeld van de officiële publicatie
```

### programme-act-2021-12-27 p-637c682ae033f739bd1e6fb7 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. In artikel 2756 van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij de wet van 4 mei 2007 en laatstelijk gewijzigd bij de wet van 11 februari 2019, worden de volgende wijzigingen aangebracht:
a) in het eerste lid worden de woorden "70 pct." vervangen door de woorden "75 pct.";
b) het eerste lid wordt aangevuld met de woorden ", op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.";
c) in het tweede lid worden de woorden "de helft van deze vrijstelling" vervangen door de woorden "55 pct. van deze vrijstelling";
d) tussen het derde en het vierde lid wordt een lid ingevoegd, luidende:
"De in het eerste en tweede lid bedoelde bezoldigingen komen enkel in aanmerking in de mate dat gedurende de periode waarop de vrijstelling betrekking heeft, de sportbeoefenaars aan wie deze bezoldigingen werden betaald of toegekend sportprestaties hebben geleverd voor de in het eerste lid bedoelde schuldenaar.";
e) het zesde lid wordt opgeheven.
```

### programme-act-2021-12-27 p-a0af64248d64cfa3dad0af99 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 3. Artikel 951, tweede lid, van het koninklijk besluit van 27 augustus 1993 tot uitvoering van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij het koninklijk besluit van 20 december 2007, wordt opgeheven.
Onderafdeling 2. - Harmonisatie van het begrip "jonge sportbeoefenaar"
```

### programme-act-2021-12-27 p-175f4dd429b22af85842fd88 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 4. In artikel 171 van het Wetboek van de inkomstenbelastingen 1992, laatstelijk gewijzigd bij de wet van 24 december 2020, worden de volgende wijzigingen aangebracht:
1° in de bepaling onder 1°, i), eerste streepje, worden de woorden "26 jaar" vervangen door de woorden "23 jaar";
2° in de bepaling onder 4°, j), worden de woorden "26 jaar" vervangen door de woorden "23 jaar".
Onderafdeling 3. - Beperking van de sportmakelaarsvergoedingen
```

### programme-act-2021-12-27 p-610517e4eca67fc1add67d90 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 11. In artikel 171, 3° bis, b), tweede streepje, van hetzelfde Wetboek, vervangen bij de wet van 24 december 2020, worden de woorden "zoals en voor zover het krachtens artikel 94, tweede en derde lid, van de programmawet van 27 december 2021 van kracht blijft," ingevoegd tussen de woorden "in artikel 27, § 3, van de wet van 28 april 2003 betreffende de aanvullende pensioenen en het belastingstelsel van die pensioenen en van sommige aanvullende voordelen inzake Sociale Zekerheid," en de woorden "vóór het bereiken van de leeftijd van 61 jaar".
Onderafdeling 5. - Inwerkingtreding
```

### programme-act-2021-12-27 p-8be443140378026aa6df444b (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 12.Deze afdeling is van toepassing vanaf 1 januari 2022.
De artikelen 2 en 3 zijn van toepassing op de bezoldigingen die vanaf 1 januari 2022 worden betaald of toegekend.
In afwijking van het eerste lid blijft voor de sportbeoefenaars die op [1 1 januari 2023]1 de leeftijd van 23 jaar hebben bereikt doch jonger zijn dan 26 jaar en die bezoldigingen ontvangen als bedoeld in artikel 30, 1°, WIB 92, artikel 171, 4°, j), WIB 92 van toepassing zoals het bestond vooraleer het door artikel 4 werd gewijzigd.
----------
(1)<W 2022-07-05/03, art. 52, 003; Inwerkingtreding : 01-01-2022>
Afdeling 2. - Regeling houdende invoering van een bijzonder belastingstelsel voor ingekomen belastingplichtigen en ingekomen onderzoekers
```

### programme-act-2021-12-27 p-3d7b85927e176037f2c721c8 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee; excerpt; retrieve the complete passage with source.passages)

```text
Art. 13. In titel II, hoofdstuk II, afdeling IV, onderafdeling I, onderdeel F, van het Wetboek van de inkomstenbelastingen 1992, wordt een artikel 32/1 ingevoegd, luidende:
"Art. 32/1. § 1. In hoofde van ingekomen belastingplichtigen die in artikel 30, 1° of 2°, bedoelde bezoldigingen verkrijgen, wordt het ten laste nemen van bepaalde kosten door de werkgever of de vennootschap beschouwd als een terugbetaling van eigen kosten van de werkgever binnen de voorwaarden en binnen de grenzen voorzien in dit artikel.
Voor de toepassing van dit artikel wordt onder "eigen kosten van de werkgever" verstaan, in het geval van een werknemer, de eigen kosten van de werkgever en, in het geval van een bedrijfsleider, de eigen kosten van de vennootschap waarbinnen een mandaat of soortgelijke functies worden uitgeoefend.
Voor de toepassing van dit artikel wordt onder "bedrijfsleider" een natuurlijke persoon verstaan, die een mandaat of soortgelijke functies zoals bedoeld in artikel 32, eerste lid, 1°, uitoefent en belast is met het dagelijks bestuur van de onderneming of in de onderneming een functie of werkzaamheid als bedoeld in artikel 32, eerste lid, 2° uitoefent, uitgezonderd een natuurlijke persoon die een dergelijk mandaat, functie of werkzaamheid uitoefent in de eigen onderneming waarvan hij oprichter of medeoprichter is of waarin hij aandelen bezit die 30 pct. of meer van het kapitaal van die vennootschap vertegenwoordigen.
§ 2. Voor de toepassing van dit artikel wordt onder "ingekomen belastingplichtige", verstaan:
1° de werknemer of bedrijfsleider die rechtstreeks wordt aangeworven in het buitenland door een binnenlandse vennootschap, door een Belgische inrichting van een buitenlandse vennootschap of door een in artikel 1:6, § 2, van het Wetboek van vennootschappen en verenigingen bedoelde vereniging met rechtspersoonlijkheid, met het doel er een in België belastbare bezoldigde activiteit uit te oefenen;
2° de werknemer of bedrijfsleider die door een buitenlandse onderneming die deel uitmaakt van een multinationale groep ter beschikking wordt gesteld van één of meer binnenlandse vennootschappen, van één of meer Belgische inrichtingen van een buitenlandse vennootschap die tot dezelfde multinationale groep behoren, of van een in artikel 1:6, § 2, van het Wetboek van vennootschappen en verenigingen bedoelde vereniging met rechtspersoonlijkheid, teneinde een bezoldigde activiteit in België uit te oefenen.
Voor de toepassing van dit artikel wordt onder "multinationale groep", elke groep verstaan die twee of meer ondernemingen omvat die inwoner zijn van verschillende rechtsgebieden, of die een onderneming omvat die inwoner is van het ene rechtsgebied en in een ander rechtsgebied aan belasting onderworpen is ter zake van de werkzaamheden die met behulp van een Belgische of buitenlandse inrichting worden uitgeoefend.
§ 3. De volgende voorwaarden moeten bovendien cumulatief worden vervuld in hoofde van de in paragraaf 2 bedoelde belastingplichtige:
1° in de loop van de 60 maanden voorafgaand aan de indiensttreding in België, geen rijksinwoner zijn geweest, noch gewoond hebben binnen een afstand van 150 kilometer van de grens, noch onderworpen zijn geweest aan de belasting van niet-inwoners voor beroepsinkomsten in België;
2° van de in paragraaf 2, eerste lid, 1° of 2°, bedoelde werkgever of vennootschap, een bezoldiging ontvangen voor de in België geleverde prestaties die meer bedraagt dan 75 000 euro per kalenderjaar;
3° het akkoord verkrijgen van de administratie in het kader van de bij paragraaf 8 bepaalde procedure.
De in het eerste lid, 2°, bedoelde bezoldiging omvat de brutobezoldiging, vóór aftrek van sociale zekerheidsbijdragen, met uitsluiting van de opzeggingsvergoedingen, de vergoedingen tot herstel van een tijdelijke derving van bezoldigingen en de bij toepassing van artikel 38 vrijgestelde bezoldigingen en met uitsluiting van de terugbetalingen van de in paragraaf 5 bedoelde terugkerende uitgaven.
Voor het jaar van aankomst in België, alsook voor het jaar van vertrek uit België of het jaar waarin dit stelsel overeenkomstig paragraaf 7 een einde neemt, wordt het in het eerste lid, 2°, bedoelde bedrag pro rata berekend op basis van het aantal dagen dat de arbeidsverhouding in België dat jaar heeft bestaan en aan de voorwaarden van dit artikel is voldaan.
In het geval dat de ingekomen belastingplichtige zijn werkzaamheid moet onderbreken en zijn bezoldiging niet wordt doorbetaald, wordt het in het eerste lid, 2°, bedoelde bedrag pro rata berekend op basis van het aantal dagen waarop de ingekomen belastingplichtige zijn beroepswerkzaamheid wel kon uitoefenen.
Onverminderd de toepassing van paragraaf 4, wordt het voldoen aan de in het eerste lid, 2°, bedoelde voorwaarde beoordeeld op het moment van de indiening van de in paragraaf 8 bedoelde aanvraag.
De Koning kan het in het eerste lid, 2°, vermelde bedrag om de drie jaar en voor het eerst voor het inkomstenjaar 2024 aanpassen aan de stijging van de afgevlakte gezondheidsindex bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van `s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen. Hiertoe wordt het in het eerste lid, 2°, vermelde bedrag vermenigvuldigd met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarvoor het nieuwe bedrag voor het eerst van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2020 (107,85). Het aldus bekomen bedrag wordt afgerond tot het hogere of lagere honderdtal naargelang het cijfer van de tientallen al dan niet 5 bereikt.
Ten laatste op 31 januari van elk kalenderjaar deelt de werkgever of de vennootschap een nominatieve lijst van de werknemers en bedrijfsleiders, die in de loop van het voorafgaande jaar dit stelsel genoten, mee aan de administratie die belast is met de ves
[... 765 more characters]
```

### programme-act-2021-12-27 p-f5980bc9c551900a32d95106 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2021122701
Naar boven
Naar boven
```

### programme-act-2021-12-27 p-9d03b8c85f28540622e675c7 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2021043625
27 DECEMBER 2021. - Programmawet(NOTA : Raadpleging van vroegere versies vanaf 31-12-2021 en tekstbijwerking tot 26-01-2026)
Bron: Kanselarij van de Eerste Minister
Publicatie: 31 december 2021
Nummer: 2021043625
bladzijde: 126438
Dossiernummer: 2021-12-27/01
Inwerkingtreding :
1 oktober 2021 (Art.106) (Art.106-Art.108) (Art.109) (Art.111-Art.112) (Art.113) (Art.113-Art.115)
31 december 2021 (Art.151) (Art.151-Art.153) (Art.152) (Art.24) (Art.26-Art.28) (Art.32) (Art.37) (Art.56-Art.63) (Art.62)
1 januari 2022 (Art.118-Art.120) (Art.121) (Art.121-Art.123) (Art.122) (Art.124) (Art.124-Art.130) (Art.125) (Art.126) (Art.127) (Art.128) (Art.129) (Art.13-Art.16) (Art.131) (Art.131-Art.138) (Art.132) (Art.134) (Art.135) (Art.136) (Art.139-Art.148) (Art.149) (Art.154) (Art.154-Art.155) (Art.2-Art.12) (Art.20-Art.22) (Art.34-Art.35) (Art.36) (Art.38) (Art.38-Art.43) (Art.39) (Art.40) (Art.41) (Art.42) (Art.43) (Art.45-Art.47) (Art.48-Art.51) (Art.52-Art.55) (Art.64) (Art.64-Art.66) (Art.65) (Art.72) (Art.72-Art.73) (Art.74-Art.79) (Art.75) (Art.80) (Art.80-Art.94) (Art.81) (Art.82) (Art.83) (Art.84) (Art.85) (Art.87) (Art.88) (Art.89) (Art.90) (Art.91) (Art.95) (Art.95-Art.96) (Art.98-Art.102)
10 januari 2022 (Art.104) (Art.105) (Art.116) (Art.117) (Art.67) (Art.68) (Art.69) (Art.70) (Art.71) (Art.97)
1 juli 2022 (Art.110)
onbepaald (Art.29-Art.31)
Erratum :Publicatie van 24 januari 2022, nummer 2022200302, bladzijde 3008, Rechtzetting beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
1969110710 1977030302 2020043771 2021040211 2020044510 2020020937 1967102410 1971041001 2003022481 2021033910 2006021362 2000022052 1969062710 1984022160 1997022010 1965041214 1967111030 1999011160 2002021488 1969070305 2004021170 1967072702
12 gearchiveerde versies
17 uitvoeringbesluiten
```

### programme-act-2021-12-27 p-79f7c1877baa52218983276c (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
TITEL 1. - Algemene bepaling
```

### construction-works-act-1960 p-676237caa4f6d0aa10833fab (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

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
Dossiernummer : 1960040601
Naar boven
Naar boven
```

### construction-works-act-1960 p-65c89598b89d2464a4f3e90a (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Titel
1960040602
6 APRIL 1960. - Wet betreffende de uitvoering van bouwwerken. (NOTA : Raadpleging van vroegere versies vanaf 30-12-1989 en tekstbijwerking tot 01-06-2026)
Publicatie: 7 mei 1960
Nummer: 1960040602
bladzijde: 3394
Dossiernummer: 1960-04-06/01
Inwerkingtreding : 17 mei 1960
Erratum :Publicatie van 25 mei 1960, nummer 1960040603, ERRATUM
4 gearchiveerde versies
3 uitvoeringbesluiten
```

### construction-works-act-1960 p-fee80bd5b667f5d08508ac73 (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Inhoudstafel
```

### construction-works-act-1960 p-1cf998ca07adf6d29e91b4d9 (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Tekst
```

### construction-works-act-1960 p-429078831b051d27fa3e9ae8 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Artikel 1. Deze wet is van toepassing op de hierna opgesomde werken :
1° De grondwerken, daaronder begrepen de werken voor het boren, diepboren, uitgraven van putten en draineren;
2° De funderingswerken, daaronder begrepen heipalen, paalplanken en werken tot versteviging van de grond door alle stelsels;
3° De werken aan wegen, fietspaden, voeging van bestrating en aanlegging van verkeerssignalen;
4° De metsel- en betonwerken, daaronder begrepen het metselen van ketels, nijverheidsovens en ander dergelijke werken, het aanleggen van riolen en bouwen van fabrieksschoorstenen en het plaatsen van geprefabriceerde elementen;
5° De slopings- en effeningswerken;
6° De werken voor het bestrijken met asfalt en aardpek;
7° De tegel- en mozaïekvloering en alle andere werken voor muur- en grondbedekking, hout uitgezonderd;
8° Het stukadoors- en pleisterwerk;
9° Het voegwerk;
10° Het stuc- en staffwerk;
11° De thermische en acoustische isoleringswerken;
12° De werken voor het bedekken van gebouwen;
13° De timmerwerken, uitgezonderd het monteren van metalen gebinten;
14° De glazenmakerij, het plaatsen van spiegels en van gebrande glasramen;
15° Het schilder-, decoratie- en behangerswerk;
16° De marmerbewerking, voor zover zij niet ressorteert onder het Nationaal Paritair Comité van de groefbedrijven en voor zover het geen bewerkingen in groeven en fabrieken geldt;
17° De werken voor het aanleggen van verwarming, verluchting en luchtverversing;
18° De werken voor sanitaire inrichtingen, de inrichtingen voor waterzuivering inbegrepen;
19° De werken voor het plaatsen van stellingen;
```

### construction-works-act-1960 p-2c69dabf6c1f15420fa59e66 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
(20° De werken voor het aanleggen, inplanten en onderhouden van wegbermen, speel- en sportpleinen, vliegpleinen, parken en tuinen;) <KBN5 23-10-1978, art. 19.>
21° De werken voor het aanleggen van allerlei ondergrondse leidingen en inzonderheid van watervoorziening, elektrische kabels, enz.;
22° Het plaatsen van alle houten voorwerpen;
23° De werken voor het houwen van steen, uitgenomen die welke onder de bevoegdheid van het Nationaal Paritair Comité van de groefbedrijven vallen;
24° De werken voor het aanleggen en herstellen van elektrische leidingen en installaties in het bouwbedrijf.(25° De metaalbouwwerken in het bouwbedrijf.) <KBN5 23-10-1978, art. 20.>
```

### construction-works-act-1960 p-4a521767c701965a47644925 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Art. 2. Op voorstel of na advies van de Centrale Raad voor het bedrijfsleven van het Nationaal Paritair Comité van het bouwbedrijf en van de Bedrijfsraad van het bouwbedrijf, kan de Koning sommige werken van de in artikel 1 vermelde lijst weglaten of die lijst aanvullen met andere werken die onder de bevoegdheid van het Nationaal Paritair Comité van het bouwbedrijf vallen.
Het besluit moet met redenen omkleed zijn, wanneer van die voorstellen of adviezen afgeweken wordt.
De geraadpleegde organismen beschikken over een termijn van twee maanden om hun advies uit te brengen. Na het verstrijken van die termijn, is het advies niet meer vereist.
```

### construction-works-royal-decree-1960-05-30 p-2d45b8b46753ec4f7c5cbf22 (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Tekst
```

### construction-works-royal-decree-1960-05-30 p-7f5d2994b4b36454c4b1b754 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Artikel 1. De gelegenheidswerken van huishoudelijke aard bedoeld in artikel 3, 3°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, mogen in hoofde van de meester van het werk, vier dagen per jaar niet overschrijden.
```

### construction-works-royal-decree-1960-05-30 p-9c57da9b23a6f8e43487692d (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Artikel 1bis.
<Opgeheven bij W 2026-05-18/10, art. 21, 002; Inwerkingtreding : 01-06-2026>
```

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (context by lk-78ea0afe-fcec-4587-8031-63462a9dc683)

```text
18) boomkwekerijen, met uitzondering van bosboomkwekerijen;
19) overige plantenvermeerdering;
20) ondersteunende activiteiten in verband met de teelt van gewassen;
21) voorbereiden van landbouwvelden;
22) opzetten van een teelt;
23) besproeien van gewassen ook vanuit de lucht;
24) snoeien van fruitbomen en van wijnstokken;
25) overplanten van rijst en uitdunnen van bieten;
26) verhuur van landbouwmachines en -werktuigen met bedieningspersoneel;
27) ongediertebestrijding (ook konijnen) met betrekking tot de landbouw;
28) exploitatie van irrigatiesystemen voor de landbouw;
29) bosbouw en andere bosbouwactiviteiten;
30) exploitatie van bossen;
31) verzamelen van in het wild groeiende producten met uitzondering van hout;
32) ondersteunende diensten in verband met de bosbouw;
33) landschapsverzorging;]11
b) bovendien, voor de toepassing van de §§ 7 tot 9, de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;]7
2° opdrachtgever : eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer :
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
```

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (cited by lk-78ea0afe-fcec-4587-8031-63462a9dc683)

```text
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° [4 ...]4
§ 2. [4 ...]4
§ 3. De opdrachtgever die voor de in § 1 vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1 vermelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]11 De Koning stelt hiervan een lijst op. [9 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]9
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
[10 ...]10
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [12 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]12 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
[11 § 3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
```

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-78ea0afe-fcec-4587-8031-63462a9dc683; excerpt; retrieve the complete passage with source.passages)

```text
Voor de toepassing van diezelfde bepaling wordt beschouwd geen schuldenaar te zijn ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :
- die valt onder bevoegdheid van het paritair comité voor het bouwbedrijf (PC 124);
- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van de Patronale Dienst voor Organisatie voor Kontrole van de Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11
[5 [11 § 3/2.]11 Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in § 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
§ 4. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het
[... 3974 characters after]
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (context by lk-78ea0afe-fcec-4587-8031-63462a9dc683)

```text
[9 De]9 aannemer die de in § 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [14 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]14 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [14 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.]14;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
```

### social-security-act-1969 p-f4131786eca0c3495969a230 (context by lk-78ea0afe-fcec-4587-8031-63462a9dc683)

```text
Art. 11. De Rijksdienst voor maatschappelijke zekerheid kan dadingen en compromissen sluiten.
```

### social-security-act-1969 p-62f5b1b07e136da829f175aa (cited by lk-78ea0afe-fcec-4587-8031-63462a9dc683)

```text
Art. 12.[1 § 1. Aan al wie het bij brief vraagt en een wettig belang doet gelden, deelt de Rijksdienst voor Sociale Zekerheid binnen de maand het bedrag mede van zijn schuldvordering ten laste van een met name aangeduide werkgever. De Koning bepaalt wat wordt begrepen onder sociale schulden in functie van de wettelijke basis die wordt ingeroepen om dergelijke mededeling te bekomen of in functie van het rechtmatig belang.
§ 2. Voor de gevallen waarin een opdrachtgever of een aannemer in aanmerking komt om hoofdelijk aansprakelijk te worden gesteld op basis van een bepaling van deze wet of haar uitvoeringsbesluiten, stelt de voornoemde Rijksdienst gegevensbanken ter beschikking van de opdrachtgever of de aannemer, die hem toelaat om na te gaan of hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen. Voor elk type van hoofdelijke aansprakelijkheid kan de Koning een bedrag bepalen vanaf hetwelk de factuur die hem wordt overgelegd, moet vergezeld zijn van een attest dat het bedrag vaststelt van zijn schuld zoals door de Koning bepaald teneinde de toepasselijke inhouding te beperken tot dit bedrag. Het attest houdt rekening met de schuld op de dag waarop het is aangemaakt. De Koning bepaalt de geldigheidsduur van het attest.
§ 3. Voor de toepassing van paragraaf 2 verstaat men onder sociale schulden, het geheel van de sommen die verschuldigd zijn door een werkgever aan de Rijksdienst voor Sociale Zekerheid. De Koning stelt hiervan de lijst op. Deze lijst kan verschillen naargelang de specifieke kenmerken die op elk type hoofdelijke aansprakelijkheid van toepassing zijn of in functie van het type van de mededeling.
Naast de gevallen bepaald door de Koning, rekening houdend met de specifieke wettelijke basissen of het specifieke rechtmatig belang, worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan.
De gegevensbanken hebben bewijskracht voor de toepassing van die wetten waarvan de Koning een lijst opstelt. In specifieke gevallen kunnen ze doorverwijzen naar de voornoemde Rijksdienst die een papieren attest aflevert.]1
----------
(1)<W 2012-03-29/08, art. 59, 044; Inwerkingtreding : 01-07-2012>
(2)<W 2016-12-01/22, art. 2, 065; Inwerkingtreding : 01-01-2017>
```

### social-security-act-1969 p-c17d9b1881032ca4403351b9 (context by lk-78ea0afe-fcec-4587-8031-63462a9dc683)

```text
Art. 12 TOEKOMSTIG RECHT.
[1 § 1. Aan al wie het bij brief vraagt en een wettig belang doet gelden, deelt de Rijksdienst voor Sociale Zekerheid binnen de maand het bedrag mede van zijn schuldvordering ten laste van een met name aangeduide werkgever. De Koning bepaalt wat wordt begrepen onder sociale schulden in functie van de wettelijke basis die wordt ingeroepen om dergelijke mededeling te bekomen of in functie van het rechtmatig belang.
§ 2. Voor de gevallen waarin een opdrachtgever of een aannemer in aanmerking komt om hoofdelijk aansprakelijk te worden gesteld op basis van een bepaling van deze wet of haar uitvoeringsbesluiten, stelt de voornoemde Rijksdienst gegevensbanken [3 , waarvan hij de verwerkingsverantwoordelijke is,]3 ter beschikking van de opdrachtgever of de aannemer, die hem toelaat om na te gaan of hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen. Voor elk type van hoofdelijke aansprakelijkheid kan de Koning een bedrag bepalen vanaf hetwelk de factuur die hem wordt overgelegd, moet vergezeld zijn van een attest dat het bedrag vaststelt van zijn schuld zoals door de Koning bepaald teneinde de toepasselijke inhouding te beperken tot dit bedrag. Het attest houdt rekening met de schuld op de dag waarop het is aangemaakt. De Koning bepaalt de geldigheidsduur van het attest.
§ 3. Voor de toepassing van paragraaf 2 verstaat men onder sociale schulden, het geheel van de sommen die verschuldigd zijn door een werkgever aan de Rijksdienst voor Sociale Zekerheid. De Koning stelt hiervan de lijst op. Deze lijst kan verschillen naargelang de specifieke kenmerken die op elk type hoofdelijke aansprakelijkheid van toepassing zijn of in functie van het type van de mededeling.
Naast de gevallen bepaald door de Koning, rekening houdend met de specifieke wettelijke basissen of het specifieke rechtmatig belang, worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan.
De gegevensbanken hebben bewijskracht voor de toepassing van die wetten waarvan de Koning een lijst opstelt. In specifieke gevallen kunnen ze doorverwijzen naar de voornoemde Rijksdienst die een papieren attest aflevert.]1
[3 § 4. De gegevensbanken bedoeld in paragraaf 2 kunnen enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die hoofdelijk aansprakelijk kunnen worden gesteld in de zin van de bepalingen van deze wet. Deze raadpleging heeft tot doel de voormelde natuurlijke of rechtspersonen op de hoogte te brengen, enerzijds, van het feit dat de onderneming vermeld in de gegevensbank, waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten met het oog op het uitvoeren van werkzaamheden, niet voldoet aan de in België toepasselijke voorwaarden inzake betaling van sociale zekerheidsbijdragen, en anderzijds van het risico voor diezelfde rechtspersonen of natuurlijke personen om als gevolg van die vermelding hoofdelijk aansprakelijk te worden gesteld in de zin van de bepalingen van deze wet.
De Koning kan specifieke voorwaarden voorzien voor het raadplegen van deze gegevensbanken.
Elke onderneming die de gegevensbanken raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de gegevensbanken raadpleegt. Zij moet deze raadpleging, die een andere onderneming betreft, kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming en voor de in eerste lid genoemde doeleinden.
Het gebruik van deze gegevensbanken is onderworpen aan de naleving van het beleid inzake het gebruik van de gegevensbanken.
Voor bewijsdoeleinden krijgt de onderneming die de gegevensbanken raadpleegt een login toegewezen. Haar verbindingsgegevens worden opgeslagen in de gegevensbanken en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer.
In afwijking van het eerste lid, kunnen de databanken niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden uitsluitend voor privédoeleinden doet uitvoeren of overweegt te doen uitvoeren.]3
----------
(1)<W 2012-03-29/08, art. 59, 044; Inwerkingtreding : 01-07-2012>
(2)<W 2016-12-01/22, art. 2, 065; Inwerkingtreding : 01-01-2017>
(3)<W 2024-05-15/19, art. 202, 092; Inwerkingtreding : 01-01-2027>
```

### royal-decree-2014-02-11 p-f912da2f754f71af75f9143b (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 15. De meldingsplichtige aannemer moet zich ervan vergewissen dat de opdrachtgever, de vertegenwoordiger van het openbaar bestuur bij een overheidsopdracht, de bouwdirectie belast met het ontwerp, de bouwdirectie belast met de controle op de uitvoering en de coördinator inzake veiligheid en gezondheid in het bezit zijn van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats.
Zo niet dient hij er hun een te bezorgen of contractueel te bepalen dat hij de registratie zal uitvoeren via een andere automatische registratiewijze.
```

### royal-decree-2014-02-11 p-2e8ae3f48a88e0b23afd6aae (cited by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 16. Elke in artikel 31sexies, § 2, van voornoemde wet van 4 augustus 1996 bedoelde persoon dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 3, die op de arbeidsplaats kunnen worden gebruikt. Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 3, 1°, 2°, 4° en 5° bedoelde middelen. Het mag ook de registratie mogelijk maken via het in artikel 3, 3° bedoelde middel.
HOOFDSTUK 5. - Uitvoering van artikel 31septies, derde lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2014-02-11 p-6308b1783fcaa4e9c3dc3a29 (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 17. Er wordt door de Rijksdienst voor Sociale Zekerheid een beveiligde elektronische applicatie ter beschikking gesteld op de portaalsite van de sociale zekerheid om :
1° de in artikel 31bis, § 1, eerste lid, 1°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van hun eigen werknemers te raadplegen;
2° de in artikel 31bis, § 1, eerste lid, 2° en 3°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de hen betreffende sociale persoonsgegevens te raadplegen;
3° de in artikel 31bis, § 1, eerste lid, 4° tot 6°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen;
4° de in artikel 31septies, derde lid, 3°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen;
5° de in artikel 31septies, derde lid, 4° tot 6°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen.
Het gebruik van die applicatie gebeurt met naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikers reglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
HOOFDSTUK 6. - Slotbepalingen
```

### welfare-act-1996 p-0a8f45901d2b6dd94223209b (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
§ 3. [3 Na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]3, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 8, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2018-12-21/49, art. 53, 037; Inwerkingtreding : 01-10-2018>
(3)<W 2022-12-26/33, art. 6, 044; Inwerkingtreding : 25-02-2023>
(4)<W 2026-05-30/01, art. 124, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-08e7192b9c52777d0f568d10 (cited by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 31quater.[1 § 1. De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer een andere gelijkwaardige registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toepast.
Elke aannemer op wie de bouwdirectie belast met de uitvoering een beroep doet is ertoe gehouden het door deze bouwdirectie belast met de uitvoering ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een aannemer bedoeld in het tweede lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid of op wie elke volgende onderaannemer een beroep doet is ertoe gehouden het hem door de onderaannemer waarmee hij een overeenkomst heeft gesloten ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
§ 2. [3 De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.]3
[3 ...]3
De Koning kan, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2, de maatregelen bedoeld in deze paragraaf nader bepalen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 9, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 7, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 125, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-d8919dc1c0c81555db9cadb4 (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 31quinquies.[1 Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter, § 2, eerste lid, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en [3 onmiddellijk worden]3 doorgestuurd naar de gegevensbank.
Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
[3 Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.]3
De Koning kan, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, de maatregelen bedoeld in het tweede lid nader bepalen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 10, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 8, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 126, 051; Inwerkingtreding : 01-01-2027>
```

