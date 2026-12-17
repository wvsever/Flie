# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 8.6,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.2,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-738f76c4-b502-4347-bb4b-97fb92416140

- inputSha256: `cf6170a469142662defcf13a96975b142b4781c96e25a3194af4edc44350e74e`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-8587f78c7a21df03d57c618d (context), royal-decree-2007-12-27-gazette/p-01fb4e9221323c1c0ea5c5c8 (cited), royal-decree-2007-12-27-gazette/p-189afc8ccc76624d88bdc10b (cited), royal-decree-2007-12-27-gazette/p-599b4848b7d9479eb122ba17 (context), royal-decree-2007-12-27-gazette/p-519e4e20a2e6315a9192637c (context), royal-decree-2007-12-27-gazette/p-1c7f16d32d3806bef7ad35ec (cited), royal-decree-2007-12-27-gazette/p-bfdb6a02625dc0f8e2a21399 (cited), royal-decree-2007-12-27-gazette/p-cf73224791fa23401e836c4a (context), royal-decree-2007-12-27-gazette/p-aae736c5d95667989f3d3104 (cited), royal-decree-2007-12-27-gazette/p-d988675a2a09a95dca765643 (cited), royal-decree-2007-12-27-gazette/p-72074cc781ccf3d378c7f784 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-738f76c4-b502-4347-bb4b-97fb92416140","kind":"reference","title":"Report and preamble: tax withholding on invoices to be temporarily suspended until SPF Finances can publish tax debts; decree keeps the provisions","actor":{"text":"Government (report to the King and preamble of the royal decree of 27 December 2007).","evidenceIds":["e1","e3"]},"action":{"text":"States that a pending bill / programme law will temporarily suspend the fiscal withholding obligation on invoices (and related joint liability) for about one year, until SPF Finances can publish its debtors' debts in compliance with privacy law.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Despite a Council of State remark, the decree keeps the implementing provisions on withholding and joint liability because the suspension is temporary.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Suspension described as lasting one year, pending the tax-debt database.","evidenceIds":["e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.","Report to the King: explanatory text, not operative provisions. Read the operative articles of the royal decree and the statute (article 30bis of the Act of 27 June 1969; articles 400-408 CIR/WIB 1992) in their applicable versions.","Describes a planned suspension in a bill that was not adopted text at the time; whether, when and how the suspension was enacted and lifted must be verified in the adopted programme law and later legislation.","Cross-check 2026-12-08: fod-withholding-construction (p-d7d838e7c02ce790e2544281) states that the withholding and joint-liability provisions took effect for construction companies on 1 January 2009 and that arts. 54 and 55 WMGI apply from 1 January 2020. The act that enacted or lifted the suspension is not archived.","Difference (Fable review 2026-12-08): the two language versions of the same report sentence differ. Quote e5 is the French 'suite à l’abrogation de l’obligation de retenue et de la responsabilité solidaire', while the Dutch column of the same passage says 'door de opschorting van de verplichting tot inhouding en van de hoofdelijke aansprakelijkheid' (royal-decree-2007-12-27-gazette p-aae736c5d95667989f3d3104). The claim that the suspension is temporary follows the Dutch version and the rest of the report; this is a wording difference within one source, not a conflict between sources."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-01fb4e9221323c1c0ea5c5c8","quote":"parlement prévoit de suspendre l’obligation de retenues en matière de"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-189afc8ccc76624d88bdc10b","quote":"dettes fiscales durant un an, le temps de finaliser la banque de données"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1c7f16d32d3806bef7ad35ec","quote":"la loi-programme en préparation prévoit de, temporairement,"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-bfdb6a02625dc0f8e2a21399","quote":"ne seront applicables que lorsque le SPF Finances sera dans la capacité"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-aae736c5d95667989f3d3104","quote":"3° la remarque qu’il n’y a pas de raison, suite à l’abrogation de"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-d988675a2a09a95dca765643","quote":"est en tout cas temporaire, il est jugé qu’il n’est pas opportun d’enlever"}]}
```

## lk-7abe16ad-12d3-4320-8957-8c57b8fde550

- inputSha256: `941cff8787c4f53fd856d01328fb4e5c63639d406b7cbc522bbb8ee0a642766d`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-1970196a4b92568123f0d381 (context), royal-decree-2007-12-27-gazette/p-b4b412cdf72881d38420fedd (cited), royal-decree-2007-12-27-gazette/p-ba125c8a346a8813a4c243da (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7abe16ad-12d3-4320-8957-8c57b8fde550","kind":"obligation","title":"Royal decree 27 December 2007 art. 3 §2: competent registration commission for a contractor registration application","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b4b412cdf72881d38420fedd","quote":"§ 2. De aanvraag tot registratie wordt gericht tot de voorzitter van de"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b4b412cdf72881d38420fedd","quote":"de aanvrager zijn woonplaats heeft, wanneer het een natuurlijk"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b4b412cdf72881d38420fedd","quote":"de aanvrager zijn maatschappelijke zetel heeft, wanneer het een"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b4b412cdf72881d38420fedd","quote":"worden gericht tot de voorzitter van de centrale registratiecommissie."}],"actor":{"text":"Applicant for registration as a contractor.","evidenceIds":["e1"]},"action":{"text":"Address the registration application to the chair of the commission of the area of the applicant's domicile (natural person), registered seat (legal person), main establishment (temporary or silent partnership) or a partner's domicile or seat (maatschap); an applicant under art. 2 §5 (no domicile, seat or establishment in Belgium) addresses it to the chair of the central registration commission.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applicant established outside Belgium within the meaning of art. 2 §5 goes to the central commission.","evidenceIds":["e4"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.","Concerns the contractor registration regime executing arts. 400–401 of the Income Tax Code 1992 and art. 30bis of the Act of 27 June 1969; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows arts. 4 to 18 repealed by the royal decree of 3 August 2012 (art. 1), in force 1 September 2012. Historical context only; do not build a registration check on it.","Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Second-reader check 2026-12-08: the limitation said the end of the registration regime was not verified in this archive; the consolidated text is archived and is now cited. The art. 3 read here no longer exists: the consolidated text carries under art. 3 a different rule (meat sector: the contractor is treated as the principal), restored by the royal decree of 16 December 2015, in force 22 December 2015. Claims unchanged; they describe the first publication only.","Follow-up 2026-12-09: in the consolidated text royal-decree-2007-12-27, art. 3 (passage p-5e7b6fdc69fb80c7804dd495) was restored by royal decree 2015-12-16/09 (in force 22 December 2015) with a different rule for the meat sector, and registration was abolished (arts. 4 to 18 repealed from 1 September 2012); no current proposition replaces this one."]}
```

## lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea

- inputSha256: `91b30f17028246e480af26a3e54cf8770ad8fd2f2a5126e71947632b4f6270bd`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-2700ad5265b9272c50cc0d99 (context), royal-decree-2007-12-27-gazette/p-36eec66f7039f2e84b3645d6 (cited), royal-decree-2007-12-27-gazette/p-630755c4783a8d3868fec2d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea","kind":"threshold","title":"Royal decree 27 December 2007 art. 31 (first publication): declaration-of-works exemption below EUR 25,000 without subcontractor","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-36eec66f7039f2e84b3645d6","quote":"Art. 31. Voormeld artikel 30bis, § 7, is niet van toepassing op de"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-36eec66f7039f2e84b3645d6","quote":"aannemers die geen beroep doen op een onderaannemer, voor de"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-36eec66f7039f2e84b3645d6","quote":"werken waarvoor het totaal bedrag, exclusief de belasting over de"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-36eec66f7039f2e84b3645d6","quote":"25.000,00 EUR."}],"actor":{"text":"Contractor who does not use a subcontractor.","evidenceIds":["e2"]},"action":{"text":"Art. 30bis §7 (declaration of works) does not apply.","evidenceIds":["e1"]},"conditions":[{"text":"Total amount excluding VAT of the works entrusted to the contractor is below the threshold.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Below EUR 25,000.00 excluding VAT.","evidenceIds":["e3","e4"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.","First-publication amount only. The archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) gives the current art. 31 as amended by the royal decree of 21 December 2013 (art. 3), in force 1 January 2014: no declaration for a contractor without a subcontractor below EUR 30,000.00 excluding VAT, nor for a contractor using one single subcontractor ('één enkel onderaannemer') below EUR 5,000.00 excluding VAT. Do not use EUR 25,000 as a current threshold. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Second-reader check 2026-12-08: a limitation said the amending instrument was not verified in this archive and described the EUR 5,000 case as 'at least one subcontractor'. The consolidated text is archived; the limitation now cites the royal decree of 21 December 2013 and the law's wording 'one single subcontractor' (with two or more there is no exemption). Claims unchanged.","Follow-up 2026-12-09: the current art. 31 (EUR 30,000 without a subcontractor, EUR 5,000 with one single subcontractor, from 1 January 2014) is stated in lk-a256f07f-419a-49f2-85e4-27c0093d0a9b, citing the consolidated text royal-decree-2007-12-27; the delegation in art. 30bis, § 9, of the Act is in lk-b916c4ee."],"lifecycle":{"state":"SUPERSEDED","reason":"Formally REJECTED as superseded: EUR 25,000 is the first-publication amount of royal decree of 27 December 2007 art. 31; the consolidated text, as amended by the royal decree of 21 December 2013 art. 3 with effect from 1 January 2014, has EUR 30,000 (no subcontractor) and EUR 5,000 (one single subcontractor). Kept unchanged as the historical record; do not use EUR 25,000 as a current threshold.","successorIds":["lk-a256f07f-419a-49f2-85e4-27c0093d0a9b"]}}
```

## lk-808a60a3-1118-45db-b903-5757fb793623

- inputSha256: `d5ba0bd72314c820d79d4de2a3e731b850187d47c2b73a0d4c7f2969719ace76`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-49959e7566ca8f49d9bbd226 (context), royal-decree-2007-12-27-gazette/p-95b9dd2baf6dec2ae331e522 (cited), royal-decree-2007-12-27-gazette/p-8587f78c7a21df03d57c618d (context), royal-decree-2007-12-27-gazette/p-01fb4e9221323c1c0ea5c5c8 (cited), royal-decree-2007-12-27-gazette/p-189afc8ccc76624d88bdc10b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-808a60a3-1118-45db-b903-5757fb793623","kind":"financial","title":"Report to the King: withholding on invoices only when the co-contractor has social or tax debts, capped at the debt and at 35 % (social) or 15 % (tax); chain joint liability abandoned","actor":{"text":"Principal (commettant / opdrachtgever) or contractor paying a contractor or subcontractor co-contractant, as described in the report to the King.","evidenceIds":["e2"]},"action":{"text":"Withhold from the invoice payment only where the co-contracting contractor or subcontractor has social and/or tax debts; registration no longer determines the obligation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Joint liability is retained only for the co-contractor when withholdings were not made correctly, i.e. it contracted with a party that had debts at conclusion of the contract and did not withhold despite debts at payment of the invoices.","evidenceIds":["e5","e7"]}],"exceptions":[{"text":"Joint liability along the chain is abandoned.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Debt existence is assessed at payment of the invoices (with debts also present at contract conclusion for joint liability).","evidenceIds":["e7"]}],"quantities":[{"text":"Withholding limited to the debt amount, with a maximum of 35 % of the amount owed for social debts and 15 % for tax debts.","evidenceIds":["e3","e4"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.","Report to the King: explanatory text, not operative provisions. Read the operative articles of the royal decree and the statute (article 30bis of the Act of 27 June 1969; articles 400-408 CIR/WIB 1992) in their applicable versions.","A parallel proposition may exist from the archived consolidated copy royal-decree-2007-12-27 (handled separately); reconcile before review.","The report also announces a temporary suspension of the tax withholding (see the separate proposition); current percentages, the debt-check service and the statutory text must be verified in force.","Cross-check 2026-12-08: the operative texts are archived as royal-decree-2007-12-27 (consolidated), social-security-act-1969 (art. 30bis) and, for the tax side from 1 January 2020, recovery-code-art-53 to recovery-code-art-59 and income-tax-code-art-393. Arts. 400 to 408 CIR/WIB 1992 are not archived (income-tax-code-1992 holds only the title and list of amending acts); fod-withholding-summary footnotes label arts. 402 to 404 WIB 92 as former ('oud'). They confirm the caps: art. 30bis § 4 (p-07a31f6a647d23be01194a45, 35 percent excluding VAT, limited to the debts) and recovery-code-art-55 §§ 1 to 3 (15 percent excluding VAT, limited to the debts). The consolidated texts again contain a stepped chain liability (recovery-code-art-54 § 8, p-db38d9a6a5ee242177fc6071; art. 30bis § 3/2, inserted by the Act of 29 March 2012, in force 16 April 2012), so the report's 'abandoned' describes 2007 only. Current force not certified.","Cross-check 2026-12-08: check-inhoudingsplicht-service (p-da377294603a9bb0e83d0da3), an archived copy of the FOD Financiën and RSZ online service page (not law, undated), describes 'Check Inhoudingsplicht': entering the contractor's enterprise number shows in one click whether withholding on the invoice applies and whether an amount must be paid over to FOD Financiën and/or RSZ, for works in immovable property, guarding and surveillance services and certain meat-sector activities. The page does not name the service's web address, its statuses or a start date for the RSVZ part."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-95b9dd2baf6dec2ae331e522","quote":"Le critère de l’enregistrement n’intervient plus dans l’appréciation de"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-95b9dd2baf6dec2ae331e522","quote":"retenue uniquement en cas d’existence de dettes sociales et/ou fiscales"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-95b9dd2baf6dec2ae331e522","quote":"retenue étant limitée au montant de la dette avec un maximum de 35 %"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-95b9dd2baf6dec2ae331e522","quote":"(en matière de dettes sociales) ou de 15 % (en matière de dettes fiscales)"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-01fb4e9221323c1c0ea5c5c8","quote":"n’ont pas été effectuées correctement. La responsabilité solidaire en"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-01fb4e9221323c1c0ea5c5c8","quote":"chaîne est donc purement et simplement abandonnée."},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-01fb4e9221323c1c0ea5c5c8","quote":"du contrat et pour lequel malgré les dettes au moment du paiement des"}]}
```

## lk-b62565af-c28c-4a48-b851-2e046f0a3d83

- inputSha256: `da2878df2e3e295a6c4765cadb857c25f63bfb04267623c8a93d7a77c3a24b29`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-8ab81a58ecbbef32588927c8 (context), royal-decree-2007-12-27-gazette/p-1c4f02a717c577e3790389c5 (cited), royal-decree-2007-12-27-gazette/p-c1389f33d91131c4ceb912d5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b62565af-c28c-4a48-b851-2e046f0a3d83","kind":"definition","title":"Royal decree 27 December 2007 art. 26 §2: PC 124 employer not considered a debtor towards a subsistence fund","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1c4f02a717c577e3790389c5","quote":"geen schuldenaar te zijn ten overstaan van een Fonds voor bestaans-"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1c4f02a717c577e3790389c5","quote":"bouwbedrijf (PC 124);"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1c4f02a717c577e3790389c5","quote":"arbeiders tot en met het voorlaatste vervallen kwartaal ter beschikking"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1c4f02a717c577e3790389c5","quote":"zijn van de Patronale Dienst voor Organisatie voor Kontrole van de"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1c4f02a717c577e3790389c5","quote":"- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1c4f02a717c577e3790389c5","quote":"bijdrage voor de financiering van de getrouwheids- en weerverlet-"}],"actor":{"text":"Employer under the Joint Committee for construction (PC 124).","evidenceIds":["e2"]},"action":{"text":"Is considered not to be a debtor towards a Fund for subsistence security (Fonds voor bestaanszekerheid) when the listed conditions are met.","evidenceIds":["e1"]},"conditions":[{"text":"All gross-pay data of the workers up to and including the penultimate elapsed quarter are available to the PDOK/OPOC, via the DmfA through the Crossroads Bank for Social Security or by direct declarations for employers outside the DmfA.","evidenceIds":["e3","e4"]},{"text":"Owes no more than EUR 70 in contributions financing the loyalty and bad-weather stamps.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"EUR 70.00 maximum outstanding.","evidenceIds":["e5"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.","Organisations (PDOK/OPOC) and stamp schemes may have been reorganised since 2007; verify the current text. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Second-reader check 2026-12-08: the limitations asked to verify the current text; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows art. 26 § 2 repealed by the Act of 21 December 2018 (art. 47), in force 1 April 2019. The claims are historical only; the current rule on when a PC 124 employer counts as a debtor must be read in art. 30bis of the Act of 27 June 1969, not here. Claims unchanged.","Follow-up 2026-12-09: art. 26, § 2, is shown as repealed by the Act of 21 December 2018 (W 2018-12-21/49, art. 47), in force 1 April 2019, in the consolidated text royal-decree-2007-12-27 (passage p-6f651bd6c8bdf5b4baa2fc55). The current rule on debtors towards a subsistence-security fund is in art. 30bis, §§ 3 and 3/1, of the Act of 27 June 1969 (lk-779d3696, lk-498e3469)."]}
```

## lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db

- inputSha256: `14296e84e44dc99739aeb16f0d3ae6edb81bad2b67010c18494f8f41d97dfcc1`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-92e4333acd28048dc16af88c (context), royal-decree-2007-12-27-gazette/p-8ab81a58ecbbef32588927c8 (cited), royal-decree-2007-12-27-gazette/p-1c4f02a717c577e3790389c5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db","kind":"definition","title":"Royal decree 27 December 2007 art. 26 §1: employer not considered an RSZ debtor for art. 30bis §3","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"Art. 26. § 1. Voor de toepassing van artikel 30bis, § 3, zevende lid,"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezon-"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"den tot en met de aangiften betreffende het voorlaatste verlopen"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"- niet meer dan 2.500,00 EUR verschuldigd is als bijdragen, vermeer-"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"- in afwijking van het streepje dat voorafgaat, voor de werkgever die"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen"},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"het vorig kalenderjaar, de provisies betaald hebben die voorzien zijn in"}],"actor":{"text":"Employer assessed for the purposes of art. 30bis §3, seventh paragraph, of the Act of 27 June 1969.","evidenceIds":["e1"]},"action":{"text":"Is considered not to be a debtor towards RSZ when the listed conditions are met.","evidenceIds":["e1"]},"conditions":[{"text":"All required declarations up to and including the penultimate elapsed quarter were sent to RSZ.","evidenceIds":["e2","e3"]},{"text":"Owes no more than EUR 2,500 in contributions, surcharges, fixed indemnities, late interest or court costs.","evidenceIds":["e4"]}],"exceptions":[{"text":"For an employer under the Joint Committee for construction (PC 124) that owed no contributions for the corresponding quarter of the previous calendar year, the EUR 2,500 condition is replaced by having paid the provisions of art. 34bis of the royal decree of 28 November 1969.","evidenceIds":["e5","e6","e7"]}],"quantities":[{"text":"EUR 2,500.00 maximum outstanding.","evidenceIds":["e4"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.","The EUR 2,500 amount and the exact paragraph of art. 30bis it serves may have been amended since 2007; verify the current consolidated decree and the current RSZ withholding-obligation consultation. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Second-reader check 2026-12-08: the limitations asked to verify the current text; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows art. 26 § 1 repealed by the Act of 21 December 2018 (art. 47), in force 1 April 2019. The EUR 2,500 amount and the PC 124 derogation claimed here are the 2007 wording only; the current debtor definition must be read in art. 30bis of the Act of 27 June 1969. Claims unchanged.","Follow-up 2026-12-09: art. 26, § 1, is shown as repealed by the Act of 21 December 2018 (art. 47), in force 1 April 2019, in the consolidated text royal-decree-2007-12-27 (passage p-08b87a9e9be09a817c70876d). The EUR 2,500 rule now sits in art. 30bis, § 3/1, of the Act of 27 June 1969 (lk-498e3469); who counts as a debtor in art. 30bis, § 3 (lk-779d3696)."]}
```

## lk-cead0189-3e18-4ae5-ab52-d993d91b6655

- inputSha256: `53281e95383984d85ee7ccf84b55ffda54e6904f8de4425fff4ddebec01d1628`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-f0966ae5a35d1dd467b49575 (context), royal-decree-2007-12-27-gazette/p-85bfd24048374c8d682b2f56 (cited), royal-decree-2007-12-27-gazette/p-e43ff4a625d220bc8c8acab7 (cited), royal-decree-2007-12-27-gazette/p-54d052ca5422b4329d96b204 (cited), royal-decree-2007-12-27-gazette/p-49959e7566ca8f49d9bbd226 (cited), royal-decree-2007-12-27-gazette/p-95b9dd2baf6dec2ae331e522 (cited), royal-decree-2007-12-27-gazette/p-8587f78c7a21df03d57c618d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cead0189-3e18-4ae5-ab52-d993d91b6655","kind":"deadline","title":"Report to the King: registration commission decides within two months of a complete application (extendable by one month); radiation decided at the latest one month after the proposal, with a hearing","actor":{"text":"Provincial (or central) registration commission, as described in the report to the King.","evidenceIds":["e3"]},"action":{"text":"Decides on a registration application within two months from a complete application, and on a radiation proposal at the latest one month after the entrepreneur received it, after hearing the entrepreneur.","evidenceIds":["e3","e7"]},"conditions":[{"text":"Where radiation is based on debts, the proposal gives the entrepreneur a short period (e.g. one week) to regularise, after which radiation is not pursued.","evidenceIds":["e6"]}],"exceptions":[{"text":"The two-month period can be extended by one month with specific reasons.","evidenceIds":["e4"]}],"timing":[{"text":"Enterprise counters to intervene only once the Crossroads Bank for Enterprises is ready, i.e. from 1 January 2009; during 2008 decisions continue to be published in the Moniteur belge.","evidenceIds":["e1","e2","e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.","Report to the King: explanatory text, not operative provisions. Read the operative articles of the royal decree and the statute (article 30bis of the Act of 27 June 1969; articles 400-408 CIR/WIB 1992) in their applicable versions.","Contractor registration (enregistrement / registratie) was later abolished; verify current law before any use. This proposition describes the text as first published only.","Describes the intended procedure once IT means exist; transitional periods were provided. Operative deadlines are in the decree's articles on the commissions (not in this package).","Cross-check 2026-12-08: royal-decree-2007-12-27 (consolidated, amendments published up to 12.02.2026) shows the registration articles 4 to 18 as repealed by the royal decree of 3 August 2012, in force 1 September 2012 (e.g. p-209820b78b043e864cdc7609, p-4ec1b005ec0dc766170b4a1c), and social-security-act-1969 art. 30bis (Justel text updated to 02.07.2026) shows § 1, 5° and § 2 as repealed by the Act of 7 November 2011, in force 1 September 2012 (p-2e81f493b150b2b7a3791242). The act that removed registration from the Income Tax Code 1992 is not archived."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-85bfd24048374c8d682b2f56","quote":"n’interviendront que lorsque la Banque-Carrefour des Entreprises"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-85bfd24048374c8d682b2f56","quote":"développés, soit à partir 1er janvier 2009."},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-e43ff4a625d220bc8c8acab7","quote":"- La CEP prend une décision dans un délai de deux mois. Ce délai"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-e43ff4a625d220bc8c8acab7","quote":"être prolongé d’un mois à condition que la CEP en donne une"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-54d052ca5422b4329d96b204","quote":"Actuellement et en 2008 les décisions d’enregistrement ainsi que les"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-49959e7566ca8f49d9bbd226","quote":"la possibilité de régulariser dans un bref délai déterminé (ex. : une"},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-95b9dd2baf6dec2ae331e522","quote":"- Au plus tard un mois après que l’entrepreneur a reçu la proposition"}]}
```

## lk-dcdb6316-fba6-4206-8b72-2d640c025dd1

- inputSha256: `7fafcb9efd4ad381f379f45efe7c5ca0684746bd0cdce6f42c0489c7e5899e79`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-3bd31164ffdf18a737e43981 (context), royal-decree-2007-12-27-gazette/p-f7fc5fdb7213aefb75d6d304 (cited), royal-decree-2007-12-27-gazette/p-3eba52dbdd6acbe6f65bf92f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dcdb6316-fba6-4206-8b72-2d640c025dd1","kind":"deadline","title":"Royal decree 27 December 2007 art. 12 §1: registration commission decides within two months","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f7fc5fdb7213aefb75d6d304","quote":"aanvraag binnen een termijn van twee maanden te rekenen vanaf de"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f7fc5fdb7213aefb75d6d304","quote":"Die termijn kan met een maand worden verlengd op voorwaarde dat"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f7fc5fdb7213aefb75d6d304","quote":"vermelde termijn in kennis stelt bij een ter post aangetekend schrijven."},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f7fc5fdb7213aefb75d6d304","quote":"artikel 2 vormt het feit dat de aannemer nalaat gevolg te geven aan de"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f7fc5fdb7213aefb75d6d304","quote":"Art. 12. § 1. Na onderzoek naar het vervuld zijn van de in artikel 2"}],"actor":{"text":"Registration commission.","evidenceIds":["e5"]},"action":{"text":"Decide on the registration application after examining the art. 2 conditions; failing to answer the commission's requests under art. 10 §2 is also a ground for rejection.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"Extension requires notifying the contractor within the initial period by registered letter stating objective reasons.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Two months from filing through the central platform, extendable once by one month.","evidenceIds":["e1","e2"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.","Concerns the contractor registration regime executing arts. 400–401 of the Income Tax Code 1992 and art. 30bis of the Act of 27 June 1969; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows arts. 4 to 18 repealed by the royal decree of 3 August 2012 (art. 1), in force 1 September 2012. Historical context only; do not build a registration check on it.","Art. 33 temporarily counted the period from receipt of directly filed applications until the central platform was operational. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Second-reader check 2026-12-08: the limitation said the end of the registration regime was not verified in this archive; the consolidated text is archived and is now cited. Art. 12 is repealed from 1 September 2012 (royal decree of 3 August 2012, art. 1). Claims unchanged; they describe the first publication only.","Follow-up 2026-12-09: the registration articles 4 to 18 (including this one) are shown as repealed by royal decree 2012-08-03/08, art. 1, in force 1 September 2012 (consolidated text royal-decree-2007-12-27, passage p-0a36e495a0a96c690df0e6ff); there is no current registration rule in this decree, so no proposition states one."]}
```

## lk-e2a08d06-704a-489c-a69a-eaa2c50a73ce

- inputSha256: `a5b205964fd20a54851cceb21140e76450c4261831dd4e2d7c9037ff6e5d79a3`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-95b9dd2baf6dec2ae331e522 (context), royal-decree-2007-12-27-gazette/p-8587f78c7a21df03d57c618d (cited), royal-decree-2007-12-27-gazette/p-01fb4e9221323c1c0ea5c5c8 (cited), royal-decree-2007-12-27-gazette/p-189afc8ccc76624d88bdc10b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e2a08d06-704a-489c-a69a-eaa2c50a73ce","kind":"threshold","title":"Report to the King: criteria in article 26 for whether an employer counts as having social security debts (declarations, EUR 2,500, construction provisions from the third worker, EUR 70 OPOC)","actor":{"text":"Employer whose debt status determines withholding under article 30bis, § 3, paragraph 7 (as summarised in the report to the King).","evidenceIds":["e1"]},"action":{"text":"Is not treated as a debtor if it has sent ONSS/RSZ all required declarations up to and including the penultimate elapsed quarter and owes no more than EUR 2,500 in contributions, surcharges, fixed indemnities, late interest or legal costs.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"For a construction joint committee employer that owed no contributions for the corresponding quarter of the previous calendar year: having paid the provisions of article 34bis of the royal decree of 28 November 1969, assessed from the third worker employed at the end of the previous month, based on DIMONA.","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"Declarations up to and including the penultimate elapsed quarter.","evidenceIds":["e3"]}],"quantities":[{"text":"EUR 2,500.00 debt tolerance; debts to OPOC/PDOK counted from EUR 70.","evidenceIds":["e4","e8","e9"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.","Report to the King: explanatory text, not operative provisions. Read the operative articles of the royal decree and the statute (article 30bis of the Act of 27 June 1969; articles 400-408 CIR/WIB 1992) in their applicable versions.","A parallel proposition may exist from the archived consolidated copy royal-decree-2007-12-27 (handled separately); reconcile before review.","Operative text was article 26 of the decree (not in this package's passages); the report says the reference is § 3, paragraph 7 of article 30bis. Cross-check 2026-12-08: royal-decree-2007-12-27 art. 26 §§ 1, 2 and 2/1 (p-08b87a9e9be09a817c70876d, p-6f651bd6c8bdf5b4baa2fc55) are shown as repealed by the Act of 21 December 2018 (in force 1 April 2019); the criteria now appear in social-security-act-1969 art. 30bis § 3 and § 3/1 (p-2e81f493b150b2b7a3791242, p-07a31f6a647d23be01194a45): all declarations up to the penultimate quarter, no more than EUR 2,500 owed, for PC 124 employers payment of the provisions of art. 34bis of the royal decree of 28 November 1969 (rsz-royal-decree-1969, not read for the 'third worker' condition), and no more than EUR 70 owed for loyalty and bad-weather stamps. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8587f78c7a21df03d57c618d","quote":"l’arrêté définit en son article 26 les dettes qui"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8587f78c7a21df03d57c618d","quote":"- d’avoir transmis à l’O.N.S.S. toutes les déclarations requises jusque"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8587f78c7a21df03d57c618d","quote":"et y compris celles relatives à l’avant-dernier trimestre écoulé;"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8587f78c7a21df03d57c618d","quote":"- de ne pas être redevable de plus de 2.500,00 EUR en cotisations,"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8587f78c7a21df03d57c618d","quote":"à la Commission paritaire de la construction qui n’était pas redevable"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8587f78c7a21df03d57c618d","quote":"avoir payé les provisions visées à l’article 34bis de l’arrêté royal du"},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-01fb4e9221323c1c0ea5c5c8","quote":"Cette dernière condition s’apprécie à partir du troisième travailleur"},{"id":"e8","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-01fb4e9221323c1c0ea5c5c8","quote":"De même les dettes à l’égard de l’O.P.O.C. sont prises en compte à"},{"id":"e9","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-01fb4e9221323c1c0ea5c5c8","quote":"partir de 70 EUR."}]}
```

## lk-f7956d6b-7d00-445e-8ab8-c5feb7f447eb

- inputSha256: `bd73be210bcb0330c4714c56263673308c32e4da45528d3dd47f4ebcc012151e`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-01fb4e9221323c1c0ea5c5c8 (context), royal-decree-2007-12-27-gazette/p-189afc8ccc76624d88bdc10b (cited), royal-decree-2007-12-27-gazette/p-599b4848b7d9479eb122ba17 (cited), royal-decree-2007-12-27-gazette/p-aae736c5d95667989f3d3104 (context), royal-decree-2007-12-27-gazette/p-3c85a0304bc33e64fc0911be (context), royal-decree-2007-12-27-gazette/p-5389eafb9fed0852c2824c93 (cited), royal-decree-2007-12-27-gazette/p-78f66be892dbd91170cfacaf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f7956d6b-7d00-445e-8ab8-c5feb7f447eb","kind":"obligation","title":"Report to the King: declarations of works extended to all works on immovable property from 1 June 2009, electronic, by the main contractor, for sites from EUR 25,000","actor":{"text":"Main contractor (entrepreneur principal / hoofdaannemer), not the client; subcontractors keep their written notice duty towards the main contractor.","evidenceIds":["e4","e7","e8"]},"action":{"text":"Declare works on the site, stating the nature of the works, the place(s), the expected start and end of the site and each firm's intervention dates, and the amount of the works.","evidenceIds":["e1","e9","e10","e11","e12"]},"conditions":[{"text":"Only for sites with a total invoice amount of at least EUR 25,000.","evidenceIds":["e6"]},{"text":"Works on immovable property and immovable by destination (extension from 1 June 2009).","evidenceIds":["e2"]}],"exceptions":[{"text":"A private individual (for their own private dwelling) bears no declaration duty or co-liability; the main contractor still declares.","evidenceIds":["e5"]},{"text":"Operative article 38: from 1 January 2008 to 31 May 2009 the activities under article 30bis, § 7 are those within the construction joint committee's scope.","evidenceIds":["e13","e14"]}],"timing":[{"text":"Extension to all immovable works and electronic declarations from 1 June 2009.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Threshold EUR 25,000 total invoice amount.","evidenceIds":["e6"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.","Report to the King: explanatory text, not operative provisions. Read the operative articles of the royal decree and the statute (article 30bis of the Act of 27 June 1969; articles 400-408 CIR/WIB 1992) in their applicable versions.","A parallel proposition may exist from the archived consolidated copy royal-decree-2007-12-27 (handled separately); reconcile before review.","Mostly explanatory report; operative declaration rules are in articles 30-31 and 38-39 of the decree and article 30bis, § 7 of the Act of 27 June 1969. Current declaration-of-works (Checkinatwork) thresholds, scope and content must be verified in force; the 2009 transitional article 39 (information before 1 August 2009) is not covered here.","Contradiction: the EUR 25,000 threshold described in the report differs from the consolidated royal-decree-2007-12-27 art. 31 (p-2846003fe10ab52a8ea7e457), which exempts contractors without a subcontractor below EUR 30,000 and those with a single subcontractor below EUR 5,000 (amounts as amended by the royal decree of 21.12.2013, in force 1 January 2014); the report simplifies the 2007 text: original art. 31 as published in the same gazette (p-36eec66f7039f2e84b3645d6) already limited the EUR 25,000 exemption to contractors who use no subcontractor, on the amount excluding VAT. This is a historical difference, not a live conflict (corrected after the Fable review of 2026-12-08).","Cross-check 2026-12-08: consolidated art. 38 (p-e7c80fe78423304a83701d7e) limited art. 30bis § 7 to PC 124 works from 1 January 2008 to 31 May 2009 and art. 39 (p-b10b1b65eda8deb8a7c67144) required information before 1 August 2009 for older contracts; art. 30bis § 7 itself is archived in social-security-act-1969 (p-d256381376ae461ceb970f84). Current Checkinatwork thresholds, scope and content must still be verified.","Cross-check 2026-12-08: rsz-catena-chain-declaration-faq (RSZ guidance, not law; p-85f26ca7ca897d3fea272a0f, p-c1c796e0317a5ad8f77d655e) describes the current practice: electronic declaration by the contractor engaged by the principal before the works start, exemption only below EUR 30,000 without subcontractor or EUR 5,000 with a single subcontractor 'from 1 January 2014', and declaration always required with more than one subcontractor (p-b6db50a680cb8d09b84670a7). This agrees with the consolidated art. 31 and confirms that the EUR 25,000 described in this report is no longer the threshold applied. The FAQ also says chain declaration moves to the online service Catena from 1 April 2027 (p-1955a1c739da6f80118266e8); see the declaration-of-works proposition on art. 30 for the conflict with the 1 January 2027 date in checkinatwork-amendment-royal-decree-2026-09-16 art. 8.","Correction (Fable review 2026-12-08): the condition 'Only for sites with a total invoice amount of at least EUR 25,000' repeats the report ('Les déclarations doivent seulement se faire pour les chantiers à partir d’un montant total de la facture de 25.000 EUR', royal-decree-2007-12-27-gazette p-189afc8ccc76624d88bdc10b); the operative original art. 31 in the same gazette says 'L’article 30bis, § 7, précité, n’est pas applicable aux entrepreneurs qui ne font pas appel à un sous-traitant, pour les travaux pour lesquels le montant total, non compris la taxe sur la valeur ajoutée, qui leurs sont concédés est inférieur à 25.000,00 EUR' (royal-decree-2007-12-27-gazette p-36eec66f7039f2e84b3645d6). Even in 2007 a site under EUR 25,000 with a subcontractor had to be declared, and the amount excluded VAT."],"jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-189afc8ccc76624d88bdc10b","quote":"6. Déclarations de travaux sur le chantier."},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-189afc8ccc76624d88bdc10b","quote":"immobiliers et immobilisés par destination à partir du 1er juin 2009."},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-189afc8ccc76624d88bdc10b","quote":"- Les déclarations se feront par voie électronique à partir du"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-189afc8ccc76624d88bdc10b","quote":"- L’obligation de déclaration repose toujours sur l’entrepreneur"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-189afc8ccc76624d88bdc10b","quote":"- Le particulier (pour les besoins de sa propre habitation privée) ne se"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-189afc8ccc76624d88bdc10b","quote":"partir d’un montant total de la facture de 25.000 EUR."},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-599b4848b7d9479eb122ba17","quote":"principal et non sur le commanditaire. L’entrepreneur principal doit"},{"id":"e8","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-599b4848b7d9479eb122ba17","quote":"- L’obligation de déclaration écrite des sous-traitants à l’entrepreneur"},{"id":"e9","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-599b4848b7d9479eb122ba17","quote":"- Nature des travaux. - Aard van de werkzaamheden."},{"id":"e10","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-599b4848b7d9479eb122ba17","quote":"- Lieu(x) des travaux."},{"id":"e11","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-599b4848b7d9479eb122ba17","quote":"- La durée des travaux : début et fin supposés du chantier ainsi que"},{"id":"e12","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-599b4848b7d9479eb122ba17","quote":"- Le montant des travaux."},{"id":"e13","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-5389eafb9fed0852c2824c93","quote":"au 31 mai 2009, les activités visées à l’article 30bis, § 7, de la"},{"id":"e14","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-5389eafb9fed0852c2824c93","quote":"d’application de la Commission paritaire de la construction."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2007-12-27-gazette p-8587f78c7a21df03d57c618d (cited by lk-738f76c4-b502-4347-bb4b-97fb92416140, lk-808a60a3-1118-45db-b903-5757fb793623, lk-cead0189-3e18-4ae5-ab52-d993d91b6655, lk-e2a08d06-704a-489c-a69a-eaa2c50a73ce)

```text
de belastingschuldige is.
Conformément à l’article 30bis, § 3, alinéa 7, (et non § 4, alinéa 6 Overeenkomstig artikel 30bis, § 3, zevende lid, (en niet § 4, zesde lid
comme indiqué dans le texte envoyé au Conseil d’Etat, ce qui a suscité zoals was vermeld in de tekst die naar de Raad van State was gezonden
une remarque de sa part) l’arrêté définit en son article 26 les dettes qui waardoor die Raad een opmerking heeft gemaakt) bepaalt het besluit in
sont ou non prises en compte pour déterminer si un employeur est artikel 26 de schulden die al dan niet in aanmerking worden genomen
débiteur, tenant notamment compte des exigences liées à la réglemen- om te bepalen of een werkgever schuldenaar is, inzonderheid door
tation en matière de marchés publics. rekening te houden met de vereisten verbonden aan de reglementering
inzake openbare werken.
Il s’agit en l’espèce : Het gaat terzake om :
- d’avoir transmis à l’O.N.S.S. toutes les déclarations requises jusque - aan de R.S.Z. alle geëiste aangiften toegezonden hebben tot en met
et y compris celles relatives à l’avant-dernier trimestre écoulé; de aangiften betreffende het voorlaatste verlopen kwartaal;
- de ne pas être redevable de plus de 2.500,00 EUR en cotisations, - niet meer dan 2.500,00 EUR verschuldigd zijn als bijdragen,
majorations, indemnités forfaitaires, intérêts de retard ou frais judiciai- vermeerderingen, vaste vergoedingen, nalatigheidsinteresten of gerechts-
res; kosten;
- par dérogation au tiret qui précède, pour l’employeur ressortissant - in afwijking van het streepje dat voorafgaat, voor de werkgever die
à la Commission paritaire de la construction qui n’était pas redevable ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen
de cotisations au trimestre correspondant de l’année civile précédente, bijdragen verschuldigd was voor het overeenstemmend kwartaal van
avoir payé les provisions visées à l’article 34bis de l’arrêté royal du het vorig kalenderjaar, de provisies betaald hebben die voorzien zijn in
28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant artikel 34bis van het koninklijk besluit van 28 november 1969 in
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet
```

### royal-decree-2007-12-27-gazette p-01fb4e9221323c1c0ea5c5c8 (cited by lk-738f76c4-b502-4347-bb4b-97fb92416140, lk-808a60a3-1118-45db-b903-5757fb793623, lk-e2a08d06-704a-489c-a69a-eaa2c50a73ce, lk-f7956d6b-7d00-445e-8ab8-c5feb7f447eb)

```text
travailleurs. van 28 december 1944 betreffende de sociale zekerheid der werkne-
mers.
Cette dernière condition s’apprécie à partir du troisième travailleur Die laatste voorwaarde wordt beoordeeld vanaf de derde werknemer
qu’il occupe à la fin du mois précédent. Cette analyse est faite sur base die in dienst is op het einde van de vorige maand. Die analyse gebeurt
des DIMONA. op grond van de DIMONA.
De même les dettes à l’égard de l’O.P.O.C. sont prises en compte à De schulden ten overstaan van de PDOK worden in aanmerking
partir de 70 EUR. genomen vanaf 70 EUR.
La responsabilité solidaire est seulement maintenue dans le chef du De hoofdelijke aansprakelijkheid wordt enkel weerhouden in hoofde
cocontractant de l’entrepreneur ou du sous-traitant lorsque les retenues van de medecontractant van de aannemer of de onderaannemer
n’ont pas été effectuées correctement. La responsabilité solidaire en wanneer de inhoudingen niet correct werden uitgevoerd. De hoofde-
chaîne est donc purement et simplement abandonnée. lijke aansprakelijkheid binnen een keten wordt dus klaar en duidelijk
opgeheven.
La responsabilité solidaire pourra être appliquée dans le chef du De hoofdelijke aansprakelijkheid kan worden toegepast in hoofde
commettant ou de l’entrepreneur lorsque celui-ci aura contracté avec van de medecontractant of de aannemer wanneer die een beroep heeft
un entrepreneur ou un sous-traitant qui avait des dettes à la conclusion gedaan op een aannemer of een onderaannemer die schulden heeft op
du contrat et pour lequel malgré les dettes au moment du paiement des het ogenblik van het afsluiten van de overeenkomst en voor wie er
factures les retenues n’ont pas été faites. ondanks de schulden op het ogenblik van de betaling van de facturen
geen inhouding is gebeurd.
Un projet de loi portant des dispositions diverses déposé au Een wetsontwerp houdende diverse bepalingen dat is neergelegd in
parlement prévoit de suspendre l’obligation de retenues en matière de het parlement, bepaalt dat de verplichting tot inhouding inzake fiscale
```

### royal-decree-2007-12-27-gazette p-189afc8ccc76624d88bdc10b (cited by lk-738f76c4-b502-4347-bb4b-97fb92416140, lk-808a60a3-1118-45db-b903-5757fb793623, lk-e2a08d06-704a-489c-a69a-eaa2c50a73ce, lk-f7956d6b-7d00-445e-8ab8-c5feb7f447eb)

```text
dettes fiscales durant un an, le temps de finaliser la banque de données schulden gedurende een jaar is opgeschort, zijnde de tijd die nodig is
nécessaire à l’appréciation de l’existence ou non d’une dette fiscale. om de gegevensbank die noodzakelijk is om het al dan niet bestaan van
een fiscale schuld te beoordelen, op punt te stellen.
6. Déclarations de travaux sur le chantier. 6. Werkmeldingen op de Werf.
- Champ d’application - Toepassingsgebied
- Les déclarations de travaux telles que nous les connaissons - De werfmeldingen zoals we nu kennen blijven bestaan en zullen
actuellement sont maintenues et seront élargies à tous les travaux worden uitgebreid naar alle werken in onroerende staat en onroerend
immobiliers et immobilisés par destination à partir du 1er juin 2009. door bestemming vanaf 1 juni 2009.
- Les déclarations se feront par voie électronique à partir du - De meldingen zullen gebeuren via elektronische weg vanaf
1er juin 2009. 1 juni 2009.
- L’obligation de déclaration repose toujours sur l’entrepreneur - De meldingsplicht rust steeds op de hoofdaannemer.
principal.
- Le particulier (pour les besoins de sa propre habitation privée) ne se - Aan de particulier (ten behoeve van zijn eigen private woning)
voit pas imposer d’obligation de déclaration ou de coresponsabilité. La wordt geen meldingsplicht of medeaansprakelijkheid opgelegd. De
déclaration doit toutefois naturellement se faire par l’entrepreneur melding dient uiteraard wel te gebeuren door de hoofdaannemer.
principal.
- Les déclarations doivent seulement se faire pour les chantiers à - Meldingen dienen slechts te gebeuren voor werven vanaf een totaal
partir d’un montant total de la facture de 25.000 EUR. factuurbedrag van 25.000 EUR.
- Qui doit effectuer la déclaration ? - Wie dient de melding te verrichten ?
- L’obligation de déclaration repose uniquement sur l’entrepreneur - De meldingsplicht berust uitsluitend op de hoofdaannemer en niet
```

### royal-decree-2007-12-27-gazette p-599b4848b7d9479eb122ba17 (cited by lk-738f76c4-b502-4347-bb4b-97fb92416140, lk-f7956d6b-7d00-445e-8ab8-c5feb7f447eb)

```text
principal et non sur le commanditaire. L’entrepreneur principal doit op de opdrachtgever. De hoofdaannemer moet op de hoogte zijn wie er
être au courant de qui travaille sur le chantier (tous les sous-traitants). allemaal werkt op de werf (onderaannemers).
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66275
- L’obligation de déclaration écrite des sous-traitants à l’entrepreneur - De schriftelijke meldingsplicht van de onderaannemers aan de
principal telle qu’actuellement prévue légalement est maintenue. hoofdaannemer zoals die nu wettelijk is bepaald, wordt behouden.
- Que faut-il déclarer ? - Wat moet worden gemeld ?
- Nature des travaux. - Aard van de werkzaamheden.
- Lieu(x) des travaux. - Plaats(en) van de werken.
- La durée des travaux : début et fin supposés du chantier ainsi que - De duur van de werken : vermoedelijke begin en einddatum van de
les dates de début et de fin d’intervention des différentes entreprises sur werf en de begin- en einddatum van de tussenkomst van de verschil-
le chantier. Ces notions sont définies dans l’arrêté. lende ondernemingen op de werf. Die begrippen worden in het besluit
bepaald.
- Le montant des travaux. - Het bedrag van de werken.
7. L’avis du Conseil d’Etat 7. Het advies van de Raad van State
La majorité des remarques émises par le Conseil d’Etat ont été De meeste opmerkingen van de Raad van State zijn gevolgd, met
rencontrées, à l’exception de : uitzondering van :
1° la remarque en ce qui concerne la notion ″infraction grave″. Il est 1° de opmerking in verband met het begrip ″op ernstige wijze in
très difficile de résumer cette notion en quelques règles simples. Déjà overtreding zijn″. Dit begrip is heel moeilijk in enkele eenvoudige
en 1978, lorsque la réglementation a été instaurée, les administrations regels samen te vatten. De betrokken administraties hebben reeds
concernées ont rédigé une liste avec les infractions graves. La législa- in 1978, toen de regeling is ingevoerd, een niet beperkende lijst gemaakt
```

### royal-decree-2007-12-27-gazette p-519e4e20a2e6315a9192637c (context by lk-738f76c4-b502-4347-bb4b-97fb92416140)

```text
prise commerciale ou artisanale, et la rémunération des guichets Ondernemingen als handels- of ambachtsonderneming, en de vergoe-
d’entreprises agréés, modifié par les arrêtés des 5 juin et 21 septem- ding van de erkende ondernemingsloketten, gewijzigd bij de besluiten
bre 2004 et 22 décembre 2005; van 5 juni en 21 september 2004 en 22 december 2005,
Vu l’arrêté royal du 19 juin 2003 portant sur les modalités d’accès à la Gelet op het Koninklijk besluit van 19 juni 2003 houdende de nadere
Banque-carrefour des entreprises; regelen voor de toegang tot de Kruispuntbank van Ondernemingen;
Vu les avis de l’Inspecteur des Finances, donnés les 9 mai et Gelet op de adviezen van de Inspecteur van Financiën gegeven op
22 novembre 2007; 9 mei en 22 november 2007;
Vu l’accord de Notre Ministre du Budget donné le 23 novembre 2007; Gelet op de akkoordbevinding van Onze Minister van Begroting van
23 november 2007;
Vu l’avis du Comité de gestion de l’Office national de Sécurité sociale, Gelet op het advies van het Beheerscomité van de Rijksdienst voor
donné le 27 avril 2007; Sociale Zekerheid, gegeven op 27 april 2007;
Vu l’avis du Conseil national du travail, donné le 17 juillet 2007; Gelet op het advies van de Nationale Arbeidsraad, gegeven op
17 juli 2007;
Vu l’avis 43.899/2 du Conseil d’Etat, donné le 12 décembre 2007, Gelet op advies 43.899/2 van de Raad van State, gegeven op
en application de l’article 84, § 1er, alinéa 1er, 2°, des lois coordonnées 12 december 2007, met toepassing van artikel 84, § 1, eerste lid, 2°, van
sur le Conseil d’Etat; de gecoördineerde wetten op de Raad van State;
Vu l’urgence motivée par la nécessité de faire entrer en vigueur à la Gelet op het verzoek om spoedbehandeling gemotiveerd door het feit
date prévue, soit le 1er janvier 2008, les nouvelles mesures d’exécution dat de nieuwe maatregelen tot uitvoering van artikelen 400 tot 408 van
des articles 400 à 408 du CIR/92 et 30bis de l’arrêté royal du het WIB/92 en 30bis van het koninklijk besluit van 28 november 1969
28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant tot uitvoering van de wet van 27 juni 1969 tot herziening van de
```

### royal-decree-2007-12-27-gazette p-1c7f16d32d3806bef7ad35ec (cited by lk-738f76c4-b502-4347-bb4b-97fb92416140)

```text
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des besluitwet van 28 december 1944 betreffende de maatschappelijke
travailleurs tels que modifiés par la loi-programme du 27 avril 2007 afin zekerheid der arbeiders zoals gewijzigd bij de programmawet van
de mettre lesdites dispositions en conformité avec l’arrêt rendu le 27 april 2007 op de voorziene datum, namelijk 1 januari 2008, in
9 novembre 2006 par la Cour de justice des Communautés européennes werking moeten treden om voormelde bepalingen in overeenstemming
(réf. : C-433/04); te brengen met het arrest dat het Hof van Justitie van de Europese
Gemeenschappen op 9 november 2006 heeft gewezen (ref. : C-433/04);
Qu’à défaut de mesures d’exécution nouvelles les articles 400 à 408 Dat, bij gebrek aan nieuwe uitvoeringsmaatregelen, artikelen 400
du CIR/92 et 30bis de l’arrêté royal précité du 28 novembre 1969 ne tot 408 van het WIB/92 en 30bis van voormeld koninklijk besluit van
seraient plus opérants, certaines mesures contenues dans l’arrêté 28 november 1969 niet meer uitvoerbaar zouden zijn aangezien het Hof
d’exécution du 26 décembre 1998 ayant été sanctionnées par la Cour de van Justitie bepaalde maatregelen in het uitvoeringsbesluit van 26 decem-
justice; ber 1998 heeft veroordeeld;
Qu’il n’est pas dans les intentions du gouvernement de supprimer Dat de regering niet de bedoeling heeft deze maatregelen tot
purement et simplement ces mesures visant à lutter contre la fraude bestrijding van fraude in de bouwsector zomaar in te trekken;
dans le secteur de la construction;
Que, tenant compte de la condamnation intervenue le 9 novem- Dat, rekening houdende met de veroordeling op 9 november 2006 en
bre 2006 et des délais nécessaires aux différentes administrations pour met de voor de verschillende administraties nodige termijnen om te
pouvoir disposer des applications informatiques permettant d’appli- kunnen beschikken over informatica-applicaties waarbij de reglemen-
quer la réglementation sans contrevenir à nouveau aux articles 49 CE tering kan worden toegepast zonder nieuwe overtreding van artike-
et 50 CE la loi-programme en préparation prévoit de, temporairement, len 49 EG en 50 EG, voorziet de programmawet in voorbereiding in de
suspendre les mesures fiscales obligeant les commettants et entrepre- tijdelijke opschorting van de fiscale maatregelen waarbij de opdracht-
```

### royal-decree-2007-12-27-gazette p-bfdb6a02625dc0f8e2a21399 (cited by lk-738f76c4-b502-4347-bb4b-97fb92416140)

```text
neurs à effectuer des retenues sur factures à défaut de quoi leur gevers en aannemers verplicht zijn inhoudingen op facturen te doen,
responsabilité solidaire peut être mise en cause. Les textes en question zonder dewelke ze hoofdelijk aansprakelijk kunnen worden gesteld.
ne seront applicables que lorsque le SPF Finances sera dans la capacité Bedoelde teksten zullen slechts van toepassing zijn wanneer de FOD
de faire la publicité des dettes de ses débiteurs dans le respect de la loi Financiën de schulden van zijn schuldenaars zal kunnen bekendmaken
du 8 décembre 1992 relative à la protection de la vie privée à l’égard des mits naleving van de wet van 8 december 1992 tot bescherming van de
traitements de données à caractère personnel. Cette suspension n’entrant persoonlijke levenssfeer ten opzichte van de verwerking van persoons-
pas dans les mesures transitoires que le Roi peut prendre en application gegevens. Deze opschorting maakt geen deel uit van de overgangs-
de l’article 146 de la loi-programme du 27 avril 2007; maatregelen die de Koning bij toepassing van artikel 146 van de
programmawet van 27 april 2007 kan nemen;
Sur la proposition de Notre Vice-Premier Ministre et Ministre des Op de voordracht van Onze Vice-Eerste Minister en Minister van
Finances, de Notre Ministre de l’Economie et des Indépendants, de Financiën, Onze Minister van Economie en Zelfstandigen, Onze
Notre Ministre des Affaires sociales et de Notre Ministre de l’Emploi, Minister van Sociale Zaken en Onze Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
CHAPITRE I . — Champ d’application HOOFDSTUK I. — Werkingssfeer
er
```

### royal-decree-2007-12-27-gazette p-cf73224791fa23401e836c4a (context by lk-738f76c4-b502-4347-bb4b-97fb92416140)

```text
Article 1 . Les activités visées à l’article 400, 1°, du Code des impôts Artikel 1. De in artikel 400, 1°, van het Wetboek van de inkomsten-
sur les revenus 1992 et à l’article 30bis, § 1er, 1°, de la loi du 27 juin 1969 belastingen 1992 en in artikel 30bis, § 1, 1°, van de wet van 27 juni 1969
révisant l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale tot herziening van de besluitwet van 28 december 1944 betreffende de
des travailleurs, sont les activités visées à l’article 20, § 2, de l’arrêté maatschappelijke zekerheid der arbeiders, bedoelde werkzaamheden
royal n° 1 du 29 décembre 1992, relatif aux mesures tendant à assurer zijn de werkzaamheden die zijn vermeld in artikel 20, § 2, van het
le paiement de la taxe sur la valeur ajoutée. koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de
regeling voor de voldoening van de belasting over de toegevoegde
waarde.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66277
CHAPITRE II. — Enregistrement comme entrepreneur HOOFDSTUK II. — Registratie als aannemer
re
Section 1 . — Conditions à remplir pour pouvoir être enregistré Afdeling 1. — Voorwaarden waaraan moet worden voldaan
comme entrepreneur om als aannemer te kunnen worden geregistreerd
```

### royal-decree-2007-12-27-gazette p-aae736c5d95667989f3d3104 (cited by lk-738f76c4-b502-4347-bb4b-97fb92416140, lk-f7956d6b-7d00-445e-8ab8-c5feb7f447eb)

```text
tion évoluant tout le temps, cela est aussi valable pour cette liste. En van ernstige overtredingen. Aangezien de wetgeving steeds evolueert,
outre, le groupe d’impulsion doit garantir l’uniformité des décisions, ce is dit ook het geval voor die lijst. Bovendien moet de stuurgroep toezien
qui implique qu’il doit vérifier à ce que toutes les conditions soient op de eenvormigheid van de beslissingen, wat inhoudt dat ze moet
contrôlées de la même façon. Etant donné que ce point n’a pas posé nagaan of alle voorwaarden op dezelfde wijze worden gecontroleerd.
beaucoup de critiques et que reprendre une longue liste n’augmentera Aangezien dit punt tot nog toe geen problemen heeft gegeven en
pas la lisibilité des textes, il est jugé que l’avis ne doit pas être suivi sur aangezien een lange lijst opnemen de leesbaarheid van de teksten niet
ce point. zal bevorderen, wordt geoordeeld dat het advies op dit punt niet moet
worden gevolgd;
2° la remarque concernant la publication des avis du groupe 2° de opmerking betreffende de bekendmaking van de adviezen van
d’impulsion n’est pas pertinente. Ces avis doivent être portés à la de stuurgroep is niet pertinent. Deze adviezen moet aan alle belang-
connaissance de toute personne qui est intéressée. Donc, il faut prévoir stellenden kenbaar worden gemaakt. Derhalve moet een procedure
une procédure. Dans une phase transitoire, le système actuel est worden vastgelegd. In een overgangsfase wordt het huidige systeem
maintenu ce qui implique une publication au Moniteur belge comme la behouden dat erop neerkomt dat de bekendmaking via het Belgisch
publication des décisions coulées en force de chose jugée. Une erreur de Staatsblad gebeurt zoals de bekendmaking van in kracht van gewijsde
traduction dans le texte francophone de l’article 34 qui était peut-être à gegane uitspraken. Een vertaalfout in de Franstalige tekst van artikel 34
l’origine de la remarque, est corrigée; die misschien aan de oorsprong lag van de opmerking, werd verbeterd;
3° la remarque qu’il n’y a pas de raison, suite à l’abrogation de 3° de opmerking dat er, door de opschorting van de verplichting tot
l’obligation de retenue et de la responsabilité solidaire, de fixer des inhouding en van de hoofdelijke aansprakelijkheid, geen reden is om
mesures d’exécution pour ces règles. Etant donné que l’arrêté forme un voor die regels de nodige uitvoeringsbepalingen vast te leggen.
tout qui essaie de régler tous les aspects d’exécution et que l’abrogation Aangezien dit besluit een volledig geheel vormt dat alle aspecten van
```

### royal-decree-2007-12-27-gazette p-d988675a2a09a95dca765643 (cited by lk-738f76c4-b502-4347-bb4b-97fb92416140)

```text
est en tout cas temporaire, il est jugé qu’il n’est pas opportun d’enlever de uitvoering poogt te regelen en aangezien de opschorting hoe dan
ces dispositions des textes pour les remettre dans quelques mois. ook tijdelijk is, wordt gemeend dat het niet opportuun is die bepalingen
nu uit de teksten te verwijderen om ze binnen enkele maanden terug in
te voeren.
Le Ministre des Finances, De Minister van Financiën,
D. REYNDERS D. REYNDERS
La Ministre de l’Economie, des Indépendants et de l’Agriculture, De Minister van Economie, Zelfstandigen en Landbouw,
Mme S. LARUELLE Mevr. S. LARUELLE
Le Ministre de l’Emploi, De Minister van Werk,
J. PIETTE J. PIETTE
La Ministre des Affaires sociales et de la Santé publique, De Minister van Sociale Zaken en Volksgezondheid,
Mme L. ONKELINX Mevr. L. ONKELINX
27 DECEMBRE 2007. — Arrêté royal portant exécution des 27 DECEMBER 2007. — Koninklijk besluit tot uitvoering van de
articles 400, 401, 403, 404 et 406 du Code des impôts sur les artikelen 400, 401, 403, 404 en 406 van het Wetboek van de
revenus 1992 et de l’article 30bis de la loi du 27 juin 1969 révisant inkomstenbelastingen 1992 en van artikel 30bis van de wet van
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
travailleurs betreffende de maatschappelijke zekerheid der arbeiders
ALBERT II, Roi des Belges, ALBERT II, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 Gelet op de wet van 27 juni 1969 tot herziening van de besluitwet van
```

### royal-decree-2007-12-27-gazette p-72074cc781ccf3d378c7f784 (context by lk-738f76c4-b502-4347-bb4b-97fb92416140)

```text
concernant la sécurité sociale des travailleurs, notamment l’article 30bis, 28 december 1944 betreffende de maatschappelijke zekerheid der
```

### royal-decree-2007-12-27-gazette p-1970196a4b92568123f0d381 (context by lk-7abe16ad-12d3-4320-8957-8c57b8fde550)

```text
Art. 3. § 1 . Pour être enregistré comme entrepreneur, une demande Art. 3. § 1. Om als aannemer te worden geregistreerd, moet door een
doit être introduite par un guichet d’entreprises visé à l’article 2, 7°, ondernemingsloket als bedoeld in artikel 2, 7°, van de wet van
de la loi du 16 janvier 2003 portant création d’une Banque-Carrefour 16 januari 2003 tot oprichting van een Kruispuntbank van Onderne-
des Entreprises, modernisation du registre de commerce, création de mingen, tot modernisering van het handelsregister, tot oprichting van
guichets-entreprises agréés et portant diverses dispositions, par le biais erkende ondernemingsloketten en houdende diverse bepalingen,
de la plate-forme automatisée centrale, auprès d’une commission via het centraal informaticaplatform een aanvraag worden ingediend
d’enregistrement visée à la section 5 ci-après et selon la distinction visée bij een in afdeling 5 hierna bedoelde registratiecommissie volgens het
au § 2. in § 2 vermelde onderscheid.
```

### royal-decree-2007-12-27-gazette p-b4b412cdf72881d38420fedd (cited by lk-7abe16ad-12d3-4320-8957-8c57b8fde550)

```text
§ 2. La demande d’enregistrement est adressée au président de la § 2. De aanvraag tot registratie wordt gericht tot de voorzitter van de
commission dans le ressort de laquelle : commissie van het gebied waar :
- le demandeur a son domicile, s’il s’agit d’une personne physique; - de aanvrager zijn woonplaats heeft, wanneer het een natuurlijk
persoon betreft;
- le demandeur a son siège social, s’il s’agit d’une personne morale; - de aanvrager zijn maatschappelijke zetel heeft, wanneer het een
rechtspersoon betreft;
- le demandeur a son principal établissement, s’il s’agit d’une société - de aanvrager zijn voornaamste inrichting heeft, wanneer het een
momentanée ou d’une société interne; tijdelijke handelsvennootschap of een stille handelsvennootschap betreft;
- un des associés a son domicile ou son siège social, s’il s’agit d’une - één van de vennoten zijn woonplaats of maatschappelijke zetel
société de droit commun. heeft, wanneer het een maatschap betreft.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66279
En ce qui concerne le demandeur visé à l’article 2, § 5, la demande Wat de in artikel 2, § 5, bedoelde aanvrager betreft, moet de aanvraag
doit être adressée au président de la commission d’enregistrement worden gericht tot de voorzitter van de centrale registratiecommissie.
centrale.
```

### royal-decree-2007-12-27-gazette p-ba125c8a346a8813a4c243da (context by lk-7abe16ad-12d3-4320-8957-8c57b8fde550)

```text
Art. 4. Le modèle de la demande d’enregistrement est fixé par le Art. 4. Het model van de aanvraag tot registratie wordt vastgesteld
dirigeant de l’administration en charge de l’établissement et du door de leidinggevende ambtenaar van de administratie bevoegd voor
recouvrement des impôts sur les revenus. Elle est signée par le de vestiging en de invordering van de inkomstenbelastingen. De
demandeur ou par son mandataire légal ou statutaire. aanvraag wordt ondertekend door de aanvrager of door zijn wettelijke
of statutaire lasthebber.
```

### royal-decree-2007-12-27-gazette p-2700ad5265b9272c50cc0d99 (context by lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea)

```text
§ 2. Par date de fin des travaux on entend la date à laquelle la § 2. Onder einddatum van de werken wordt verstaan : de datum
présence des entrepreneurs et sous-traitants éventuels ne se justifie plus waarop de aanwezigheid van de aannemer en de eventuele onderaan-
sur le chantier, les travaux commandés étant terminés le matériel et les nemers op de werf niet langer gerechtvaardigd is, omdat de bestelde
travailleurs de(s) l’entrepreneur(s) concerné(s) n’ayant plus de raison werken zijn beëindigd, het materiaal en de werknemers van de
d’être sur le chantier et le chantier étant nettoyé. betrokken aannemer(s) zich niet langer gerechtvaardigd op de werf
bevinden en de werf is opgekuist.
Par date de début d’intervention d’un sous-traitant on entend la date Onder begindatum van de werken van een onderaannemer wordt
à laquelle celui-ci intervient physiquement pour la première fois sur le verstaan : de datum waarop de onderaannemer voor het eerst fysiek
chantier afin de commencer à exécuter la convention conclue avec son aanwezig is op de werf om met de uitvoering van het contract met de
entrepreneur. aannemer een aanvang te nemen.
Par date de fin d’intervention d’un sous-traitant on entend la date à Onder einddatum van de werken van een onderaannemer wordt
laquelle la présence dudit sous-traitants ne se justifie plus sur le verstaan : de datum waarop de aanwezigheid van de bedoelde
chantier, les travaux commandés étant terminés le matériel et les onderaannemer op de werf niet langer gerechtvaardigd is omdat de
travailleurs de(s) l’entrepreneur(s) concerné(s) n’ayant plus de raison bestelde werken zijn beëindigd omdat de bestelde werken zijn
d’être sur le chantier et le chantier étant nettoyé. beëindigd, het materiaal en de werknemers van de betrokken aanne-
mer(s) zich niet langer gerechtvaardigd op de werf bevinden en de werf
is opgekuist.
```

### royal-decree-2007-12-27-gazette p-36eec66f7039f2e84b3645d6 (cited by lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea)

```text
Art. 31. L’article 30bis, § 7, précité, n’est pas applicable aux entre- Art. 31. Voormeld artikel 30bis, § 7, is niet van toepassing op de
preneurs qui ne font pas appel à un sous-traitant, pour les travaux pour aannemers die geen beroep doen op een onderaannemer, voor de
lesquels le montant total, non compris la taxe sur la valeur ajoutée, qui werken waarvoor het totaal bedrag, exclusief de belasting over de
leurs sont concédés est inférieur à 25.000,00 EUR. toegevoegde waarde, die aan hen zijn toevertrouwd, lager is dan
25.000,00 EUR.
CHAPITRE VI. — Mesures transitoires HOOFDSTUK VI. — Overgangsbepalingen
```

### royal-decree-2007-12-27-gazette p-630755c4783a8d3868fec2d9 (context by lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea)

```text
Art. 32. Par dérogation à l’article 3, § 1er, et § 2, deuxième alinéa, Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de
les entrepreneurs doivent remettre les demandes d’enregistrement aannemers de aanvragen tot registratie rechtstreeks bij de bevoegde
directement à la commission d’enregistrement compétente ou à la registratiecommissie of bij de centrale registratiecommissie indienen tot
commission centrale d’enregistrement jusqu’au dernier jour du trimes- en met de laatste dag van het trimester binnen hetwelk het in die
tre durant lequel la plate-forme centrale automatisée mentionnée dans bepaling vermelde centraal informaticaplatform operationeel is gewor-
cette disposition sera devenue opérationnelle. den.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66289
```

### royal-decree-2007-12-27-gazette p-49959e7566ca8f49d9bbd226 (cited by lk-808a60a3-1118-45db-b903-5757fb793623, lk-cead0189-3e18-4ae5-ab52-d993d91b6655)

```text
décisions soit assurée par l’entremise du site internet de la Banque- bepaald dat de bekendmaking van die beslissingen zal gebeuren via de
carrefour des Entreprises. internetsite van de Kruispuntbank van Ondernemingen.
4. Radiation de l’enregistrement. 4. Schrapping van de registratie.
- L’initiative d’une proposition de radiation peut être prise par la - Het initiatief voor een schrappingsvoorstel kan door de bevoegde
commission compétente. Les critères pour déterminer quand la CEP commissie worden opgestart. De criteria om te bepalen wanneer de
(ou la CEC) peut envisager une proposition de radiation de sa propre PRC (of CRC) een schrappingsvoorstel uit eigen beweging kunnen
initiative sont déterminés dans l’arrêté. overwegen, zijn omschreven in het besluit.
- La proposition de radiation peut aussi être initiée par les - Het schrappingsvoorstel kan echter ook worden geïnitieerd door de
organisations membres de ces commissions (ex. : les partenaires ledenorganisaties van de commissies (vb. : de sociale partners), de
sociaux), les différents services d’inspection ou les services compétents verschillende inspectiediensten of bevoegde diensten (rsz, rva, BTW).
(onss, onem, T.V.A.). La commission compétente s’occupe alors de la De bevoegde commissie handelt dan dit schrappingsvoorstel verder af.
finalisation de cette proposition de radiation.
- La commission informe sans délai l’entrepreneur de l’existence - De commissie licht de ondernemer onverwijld in dat er een
d’une proposition de radiation. Si le motif de radiation est lié à schrappingsvoorstel is. Indien de reden van schrapping verband houdt
l’existence de dettes, il s’agit d’une sorte de mise en demeure, et la met het bestaan van schulden is dit een soort waarschuwing en zal in
proposition de radiation disposera explicitement que l’entrepreneur a het schrappingsvoorstel uitdrukkelijk worden bepaald dat de onderne-
la possibilité de régulariser dans un bref délai déterminé (ex. : une mer de mogelijkheid krijgt om zich binnen een korte vastgestelde
semaine). Dans ce cas, le processus de radiation n’est bien sûr pas termijn (vb. : één week) te regulariseren. Als dit gebeurt, wordt er
poursuivi. uiteraard niet verder gegaan met de schrapping.
- La commission d’enregistrement conserve dans tous les cas une - De registratiecommissie behoudt steeds een feitelijke appreciatiebe-
```

### royal-decree-2007-12-27-gazette p-95b9dd2baf6dec2ae331e522 (cited by lk-808a60a3-1118-45db-b903-5757fb793623, lk-cead0189-3e18-4ae5-ab52-d993d91b6655, lk-e2a08d06-704a-489c-a69a-eaa2c50a73ce)

```text
compétence d’appréciation de fait, mais est tenue de suivre les voegdheid maar dient de richtlijnen omtrent de principes van de
directives du groupe directeur central relatives aux principes. centrale stuurgroep op te volgen.
- Au plus tard un mois après que l’entrepreneur a reçu la proposition - Uiterlijk één maand nadat de ondernemer het voormelde schrap-
de radiation précitée, la commission prend une décision (devoir pingsvoorstel ontving neemt de commissie een beslissing (hoorplicht !).
d’audition!).
5. Obligation de retenues sur factures et responsabilité solidaire. 5. Verplichting tot inhouding op factuur en hoofdelijke aansprake-
lijkheid.
L’obligation de faire ou non des retenues et la responsabilité solidaire De verplichting om al dan niet inhoudingen te verrichten en de
en cas d’absence de retenues ont été modifiées suite à l’arrêt de la hoofdelijke aansprakelijkheid bij afwezigheid van inhoudingen zijn
C.J.C.E. du 9 novembre 2006. gewijzigd ingevolge het arrest van het H.J.E.G. van 9 november 2006.
Le critère de l’enregistrement n’intervient plus dans l’appréciation de Het criterium van de registratie heeft geen invloed meer op de
l’obligation. beoordeling van de verplichting.
66274 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
Le nouveau mécanisme mis en place trouve sa pierre angulaire dans Het nieuw opgezette mechanisme heeft als hoeksteen de verplichting
l’obligation pour le commettant ou l’entrepreneur d’effectuer une voor de opdrachtgever of de aannemer om de inhouding slechts uit te
retenue uniquement en cas d’existence de dettes sociales et/ou fiscales voeren in het geval van het bestaan van sociale en/of belastingschulden
dans le chef de l’entrepreneur ou du sous-traitant cocontractant, la in hoofde van de aannemer of de onderaannemer medecontractant, en
retenue étant limitée au montant de la dette avec un maximum de 35 % deze inhouding wordt beperkt tot het bedrag van de schuld met een
(en matière de dettes sociales) ou de 15 % (en matière de dettes fiscales) maximum van 35 % (inzake sociale schulden) of 15 % (inzake fiscale
du montant dont le commettant ou l’entrepreneur est redevable. schulden) van het bedrag waarvan de opdrachtgever of de aannemer
```

### royal-decree-2007-12-27-gazette p-8ab81a58ecbbef32588927c8 (cited by lk-b62565af-c28c-4a48-b851-2e046f0a3d83, lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db)

```text
Art. 26. § 1er. Pour l’application de l’article 30bis, § 3, alinéa 7, de la Art. 26. § 1. Voor de toepassing van artikel 30bis, § 3, zevende lid,
loi du 27 juin 1969 précitée, est considéré comme n’étant pas débiteur van de voornoemde wet van 27 juni 1969, wordt beschouwd geen
auprès de l’Office national de Sécurité social, l’employeur qui : schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale
Zekerheid, de werkgever die :
- a transmis à l’Office précité toutes les déclarations requises jusque et - aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezon-
y compris celles relatives à l’avant-dernier trimestre écoulé; den tot en met de aangiften betreffende het voorlaatste verlopen
kwartaal;
- n’est pas redevable de plus de 2.500,00 EUR en cotisations, - niet meer dan 2.500,00 EUR verschuldigd is als bijdragen, vermeer-
majorations, indemnités forfaitaires, intérêts de retard ou frais judiciai- deringen, vaste vergoedingen, nalatigheidsinteresten of gerechtskosten;
res;
- par dérogation au tiret qui précède, pour l’employeur ressortissant - in afwijking van het streepje dat voorafgaat, voor de werkgever die
à la Commission paritaire de la construction qui n’était pas redevable ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen
de cotisations au trimestre correspondant de l’année civile précédente, bijdragen verschuldigd was voor het overeenstemmend kwartaal van
avoir payé les provisions visées à l’article 34bis de l’arrêté royal du het vorig kalenderjaar, de provisies betaald hebben die voorzien zijn in
28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant artikel 34bis van het koninklijk besluit van 28 november 1969 in
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet
travailleurs. van 28 december 1944 betreffende de sociale zekerheid der werkne-
mers.
```

### royal-decree-2007-12-27-gazette p-1c4f02a717c577e3790389c5 (cited by lk-b62565af-c28c-4a48-b851-2e046f0a3d83, lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db)

```text
§ 2. Est considéré, pour l’application des mêmes articles, comme § 2. Voor de toepassing van dezelfde artikelen wordt beschouwd
n’étant pas débiteur auprès d’un Fonds de sécurité d’existence, geen schuldenaar te zijn ten overstaan van een Fonds voor bestaans-
l’employeur : zekerheid, de werkgever :
- qui ressortit à la commission paritaire de la construction (CP 124); - die valt onder bevoegdheid van het Paritair Comité voor het
bouwbedrijf (PC 124);
- pour lequel toutes les données relatives aux rémunérations brutes - waarvan alle gegevens betreffende de brutobezoldigingen van de
des travailleurs jusque et y compris l’avant dernier trimestre échu sont arbeiders tot en met het voorlaatste vervallen kwartaal ter beschikking
à disposition de l’Office Patronal d’Organisation et de Contrôle des zijn van de Patronale Dienst voor Organisatie voor Kontrole van de
régimes de sécurité d’existence (OPOC) soit du fait même que ces Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter
données sont à disposition via la Banque-Carrefour de la Sécurité beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze
sociale après qu’elles aient été transmises par l’employeur à l’O.N.S.S. door de werkgever via de Multifunctionele Aangifte (DmfA) aan de
via sa déclaration multifonctionnelle et validées par celui-ci, soit du fait RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat
que l’employeur, non soumis à la déclaration multifonctionnelle, ait de werkgever die niet aan de DmfA is onderworpen de vereiste
transmis à l’OPOC les déclarations exigées; aangiftes aan de PDOK heeft bezorgd;
- qui n’est pas redevable de plus de 70,00 EUR de cotisations dues - die niet meer dan 70,00 EUR verschuldigd is als verschuldigde
dans le régime des timbres fidélité et intempéries. bijdrage voor de financiering van de getrouwheids- en weerverlet-
zegels.
```

### royal-decree-2007-12-27-gazette p-c1389f33d91131c4ceb912d5 (context by lk-b62565af-c28c-4a48-b851-2e046f0a3d83)

```text
§ 3. Les dettes sociales propres d’un employeur se constituent : § 3. De eigen sociale schulden van een werkgever zijn gevormd door :
- des cotisations de sécurité sociale; - de socialezekerheidsbijdragen;
- des majorations de cotisations visées à l’article 28 de la loi précitée - de bijdrageopslag bedoeld in artikel 28 van de voornoemde wet van
du 27 juin 1969; 27 juni 1969;
- des indemnités forfaitaires visées aux articles 28, 29, 29bis et 30 de - de vaste vergoedingen bedoeld in artikelen 28, 29, 29bis en 30 van de
la loi précitée du 27 juin 1969; voornoemde wet van 27 juni 1969;
- de l’indemnité forfaitaire visée à l’article 38, § 3quater de la loi du - de vaste vergoeding bedoeld in artikel 38, § 3quater van de wet van
29 juin 1981 établissant les principes généraux de la sécurité sociale des 29 juni 1981 houdende de algemene beginselen van de sociale
travailleurs salariés; zekerheid voor werknemers;
- des intérêts de retard visés à l’article 28 de la loi précitée du - de verwijlinterest bedoeld in artikel 28 van de voornoemde wet van
27 juin 1969; 27 juni 1969;
- des éventuels frais judiciaires. - de eventuele gerechtelijke kosten.
CHAPITRE IV. — Réduction de l’amende HOOFDSTUK IV. — Vermindering van de boete
re
Section 1 . — Impôts Afdeling 1. — Belastingen
```

### royal-decree-2007-12-27-gazette p-92e4333acd28048dc16af88c (context by lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db)

```text
§ 2. Lorsque, conformément à l’article 24, le montant versé est affecté, § 2. Wanneer overeenkomstig artikel 24 het gestorte bedrag geheel of
en tout ou en partie, au paiement de dettes qui concernent les gedeeltelijk wordt aangewend tot betaling van schulden inzake socia-
cotisations de sécurité sociale, l’Office national en avise le demandeur lezekerheidsbijdragen, geeft de Rijksdienst binnen de in § 1 vastge-
dans le délai fixé au § 1er et lui fournit en outre toutes les données stelde termijn daarvan kennis aan de aanvrager en verstrekt hem
concernant les dettes apurées. bovendien alle gegevens omtrent de aangezuiverde schulden.
```

### royal-decree-2007-12-27-gazette p-f0966ae5a35d1dd467b49575 (context by lk-cead0189-3e18-4ae5-ab52-d993d91b6655)

```text
plus avoir de caractère : meer :
- automatique, - automatisch,
- préventif - preventief
- et général. - en algemeen mogen zijn.
En outre, il faut viser à une simplification et à une procédure Er dient ook te worden gestreefd naar een vereenvoudiging en een
d’enregistrement plus rapide et plus efficace. snellere en efficiëntere procedure van registratie.
Toute l’information doit être disponible par le biais d’une plate-forme Alle informatie moet beschikbaar zijn via een informaticaplatform
informatique avec des liens directs vers les bases de données nécessai- met rechtstreekse links naar de nodige gegevensbestanden.
res.
1. Principes de la Procédure d’enregistrement 1. Principes van de Registratieprocedure
- L’enregistrement est volontaire. - De registratie is vrijwillig
- L’enregistrement est d’application à tous les travaux en état - De registratie wordt van toepassing op alle werken in onroerende
immobilier et immobiliers par destination. La réglementation men- staat en onroerend door bestemming. In de reglementering wordt een
tionne une définition de cet élargissement (arrêté T.V.A. en ajoutant definitie van deze verruiming vermeld (BTW-besluit met toevoeging
d’autres activités). Il y a un enregistrement unique pour tous les van andere activiteiten). Er wordt één registratie verricht voor alle
travaux en état immobilier (et non plus les 28 catégories partielles). werken in onroerende staat (niet langer de 28 deelcategorieën).
- A termes la demande est simplifiée par une collecte unique des - Op termijn wordt de aanvraag vereenvoudigd door een unieke
données via un guichet d’entreprise. Ce guichet d’entreprise devra être gegevensinzameling via een ondernemingsloket. Dit ondernemingslo-
équipé d’une plate-forme informatique reliée à toutes les commissions ket dient uitgerust te zijn met een informaticaplatform dat in verbin-
d’enregistrement provinciales et à la commission d’enregistrement ding staat met alle provinciale registratiecommissies en de centrale
```

### royal-decree-2007-12-27-gazette p-85bfd24048374c8d682b2f56 (cited by lk-cead0189-3e18-4ae5-ab52-d993d91b6655)

```text
centrale pour que l’information puisse être consultée dans tous les sens. registratiecommissie zodat de informatie consulteerbaar is in alle
En ce qui concerne les entreprises étrangères, une ’déclaration’ est faite richtingen. Voor buitenlandse ondernemingen gebeurt via het onder-
via le guichet d’entreprise, conformément à la jurisprudence de la Cour nemingsloket een melding’ in overeenstemming met de rechtspraak
de justice. L’implication de la BCE et des guichets d’entreprise devant van het Hof van Justitie. De betrokkenheid van KBO en de onderne-
être évaluée en concertation avec les administrations compétentes. mingsloketten moet voor de uitwerking worden afgetoetst in samen-
spraak met de bevoegde administraties.
- Il est prévu, dans un premier temps, de continuer comme - Er wordt in een eerste fase bepaald om verder te gaan zoals nu het
actuellement. Les entreprises introduiront elles mêmes leur dossier geval is. De ondernemingen zullen hun dossiers zelf indienen bij de
auprès de la Commission compétente. Les guichets d’entreprises bevoegde commissie. De ondernemingsloketten zullen slechts tussen-
n’interviendront que lorsque la Banque-Carrefour des Entreprises komen wanneer de Kruispuntbank van Ondernemingen klaar zal zijn
sera prête et que les moyens informatiques nécessaires auront été en de noodzakelijke informaticamiddelen zullen zijn uitgewerkt, hetzij
développés, soit à partir 1er janvier 2009. vanaf 1 januari 2009.
2. Traitement de la demande d’enregistrement. 2. Behandeling van de aanvraag voor registratie.
Il s’agit ici, Sire, de vous exposer brièvement la procédure telle qu’elle Hierna wordt de procedure zoals ze zal bestaan wanneer alle
existera lorsque tous les moyens informatiques nécessaires auront été noodzakelijke informaticamiddelen zullen zijn uitgewerkt, voor U, Sire,
développés. in het kort uiteengezet.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66273
- La demande est envoyée (par voie électronique) via le guichet - De aanvraag wordt via het ondernemersloket (OL) (unieke
d’entreprise (GE) (collecte de données unique) à la commission gegevensinzameling) op (elektronische) wijze doorgestuurd naar de
d’enregistrement provinciale compétente (CEP) ou, pour les demandes bevoegde provinciale registratiecommissie (PRC) of, voor aanvragen
```

### royal-decree-2007-12-27-gazette p-e43ff4a625d220bc8c8acab7 (cited by lk-cead0189-3e18-4ae5-ab52-d993d91b6655)

```text
d’entrepreneurs étrangers, à la commission d’enregistrement centrale van buitenlandse aannemers, naar de centrale registratiecommissie
(CEC) enrichie de l’information (fisc) provenant de la plate-forme (CRC), aangevuld met informatie (fiscus) vanuit het informaticaplat-
informatique et contenant un certain nombre d’éléments comme le form en met inbegrip van een aantal elementen zoals het betalingsge-
comportement de paiement à l’égard du fisc. Les données que le GE drag t.o.v. fiscus. De gegevens die het OL aan de PRC dient te leveren
doit fournir à la CEP sont clairement définies afin que la CEP (ou CEC) zodat de PRC (of centrale RC) binnen een termijn van twee maanden
puisse prendre une décision dans un délai de deux mois. En attendant een beslissing kan nemen, worden duidelijk bepaald. In afwachting van
la réalisation de la plateforme informatique, un règlement de transition de realisatie van het informaticaplatform is een overgangsregeling
est prévu afin qu’un délai réaliste soit accordé à la CEP (ou CEC). bepaald zodat er een realistische termijn wordt gegeven aan de PRC (of
centrale RC).
- La CEP prend une décision dans un délai de deux mois. Ce délai - De PRC neemt binnen een termijn van twee maanden een
prend cours à partir du moment où une demande complète (de la part beslissing. Deze termijn loopt vanaf het moment dat er een volledige
du demandeur) a été effectuée. Le délai précité peut éventuellement aanvraag (van de zijde van de aanvrager) is verricht. De voormelde
être prolongé d’un mois à condition que la CEP en donne une termijn kan eventueel verlengd worden met één maand mits de PRC
motivation spécifique. hiervoor een specifieke motivatie geeft.
- Lors de l’évaluation des dossiers pour l’octroi de l’enregistrement, - De PRC’s dienen bij de beoordeling van de dossiers voor de
les CEP doivent appliquer les mêmes critères que ceux actuellement toekenning van de registratie dezelfde criteria te hanteren die nu
prévus pour l’octroi ou la radiation d’un enregistrement (réglementa- worden voorzien voor de toekenning of schrapping van een registratie
tion actuelle). Pour combattre le shopping, elles doivent en outre tenir (huidige regelgeving). Om het shoppen tegen te gaan dienen ze
compte, lors du traitement, des instructions générales (interprétation et bovendien bij de behandeling rekening te houden met de algemene
mode d’application des règles, non pas sur des dossiers individuels) richtlijnen (interpretatie en wijze van toepassing van de regels, niet op
```

### royal-decree-2007-12-27-gazette p-54d052ca5422b4329d96b204 (cited by lk-cead0189-3e18-4ae5-ab52-d993d91b6655)

```text
diffusées par le groupe d’impulsion central. Les commissions d’enre- individuele dossiers) die door de centrale stuurgroep worden ver-
gistrement auront accès à la plateforme informatique afin de pouvoir spreid. De registratiecommissies zullen toegang hebben tot het infor-
rechercher ainsi de l’information supplémentaire sur le demandeur (ou maticaplatform om zo bijkomende informatie over de aanvrager (of
administrateurs ou gérants) (par exemple : demandes refusées par le bestuurders of zaakvoerders) te kunnen opzoeken (vb. : vroeger
passé ou radiations,...). De cette manière, le ’shopping’ entre différentes afgewezen aanvragen of schrappingen,…). Hierdoor wordt het ’shop-
commissions d’enregistrement est combattu. pen’ tussen verschillende registratiecommissies bestreden.
- En ce qui concerne les entreprises étrangères qui veulent exécuter - Buitenlandse ondernemingen die in België werkzaamheden wensen
des travaux en Belgique, celles-ci doivent s’adresser au guichet uit te voeren, melden zich bij het ondernemingsloket dat zal dienst
d’entreprise qui fera office de guichet unique (par exemple : actuelle- doen als enig loket (vb. : nu aparte dienst op Economische Zaken waar
ment un service spécifique auprès des Affaires économiques où l’on men kennis van bedrijfsbeheer dient aan te tonen). Het ondernemings-
doit démontrer des connaissances en matière de gestion d’entreprise). loket zal hierbij de toegangspoort zijn. Een centrale RC (die in nauw
Le guichet d’entreprise sera à cet égard la porte d’accès. Une CE contact staat met de bestaande stuurgroep, maar wel een ander orgaan
centrale (qui est en contact étroit avec le groupe d’impulsion existant, is) zal binnen dezelfde termijn (twee maanden, eventueel verlengbaar
tout en étant un autre organe) examinera l’octroi et ce dans le même met één maand mits motivering) de toekenning onderzoeken.
délai (deux mois, éventuellement prolongé d’un mois moyennant
motivation).
3. Publication de l’enregistrement. 3. Publicatie van de registratie.
Actuellement et en 2008 les décisions d’enregistrement ainsi que les Op dit ogenblik en nog tot einde 2008 worden de beslissingen tot
décisions de radiation d’enregistrement continueront à être publiées au registratie en de beslissingen tot schrapping van de registratie bij
Moniteur belge. Il est cependant prévu qu’à termes la publicité de ces voortduur in het Belgisch Staatsblad bekendgemaakt. Op termijn is
```

### royal-decree-2007-12-27-gazette p-3bd31164ffdf18a737e43981 (context by lk-dcdb6316-fba6-4206-8b72-2d640c025dd1)

```text
§ 6. Les frais de fonctionnement des commissions d’enregistrement § 6. De werkingskosten van de registratiecommissies zijn ten laste
sont à la charge du budget du Service public fédéral Finances. van de begroting van de Federale Overheidsdienst Financiën.
Les frais judiciaires afférents aux litiges auxquels la commission De gerechtskosten inzake betwistingen waarin de registratiecommis-
d’enregistrement est partie sont à la charge du budget du département sie betrokken is, zijn ten laste van de begroting van het departement
dont relève le Président. waarvan de voorzitter afhangt.
Sous-section 2. — Décision relative à la demande d’enregistrement Onderafdeling 2. — Beslissing over de aanvraag tot registratie
ou à l’information d’un entrepreneur enregistré of over de mededeling door een geregistreerde aannemer
```

### royal-decree-2007-12-27-gazette p-f7fc5fdb7213aefb75d6d304 (cited by lk-dcdb6316-fba6-4206-8b72-2d640c025dd1)

```text
Art. 12. § 1er. Après avoir examiné si les conditions mentionnées à Art. 12. § 1. Na onderzoek naar het vervuld zijn van de in artikel 2
l’article 2 sont remplies, la commission d’enregistrement se prononce vermelde voorwaarden doet de registratiecommissie uitspraak over de
sur la demande dans un délai de deux mois à partir de son introduction aanvraag binnen een termijn van twee maanden te rekenen vanaf de
par le guichet d’entreprise via la plate-forme automatisée centrale. indiening ervan via het centraal informaticaplatform.
Ce délai peut être prolongé d’un mois à condition que la commission Die termijn kan met een maand worden verlengd op voorwaarde dat
en informe l’entrepreneur endéans le délai visé à l’alinéa 1er par lettre de commissie de aannemer daarvan binnen de in het eerste lid
recommandée à la poste. Celle-ci doit être dûment motivée et indiquer vermelde termijn in kennis stelt bij een ter post aangetekend schrijven.
les raisons objectives qui justifient la prolongation du délai. Dit schrijven moet behoorlijk gemotiveerd zijn en de objectieve redenen
aanduiden die de verlenging van de termijn verantwoorden.
Outre le non-respect des conditions de l’article 2 précité, constitue un Naast het niet vervullen van de voorwaarden van het genoemde
motif de rejet de la demande le fait pour l’entrepreneur de s’abstenir de artikel 2 vormt het feit dat de aannemer nalaat gevolg te geven aan de
donner suite à l’invitation qui lui a été adressée en vertu de l’article 10, verzoeken die krachtens artikel 10, § 2, aan hem worden gericht,
```

### royal-decree-2007-12-27-gazette p-3eba52dbdd6acbe6f65bf92f (context by lk-dcdb6316-fba6-4206-8b72-2d640c025dd1)

```text
§ 2. eveneens een reden tot afwijzing van de aanvraag.
```

### royal-decree-2007-12-27-gazette p-3c85a0304bc33e64fc0911be (context by lk-f7956d6b-7d00-445e-8ab8-c5feb7f447eb)

```text
Art. 37. Les renseignements fournis en exécution de l’arrêté royal du Art. 37. De inlichtingen verstrekt in uitvoering van het koninklijk
12 août 1994 portant exécution de l’article 30ter, § 7, deuxième alinéa, de besluit van 12 augustus 1994 tot uitvoering van artikel 30ter, § 7,
la loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 tweede lid, van de wet van 27 juni 1969 tot herziening van de
concernant la sécurité sociale des travailleurs et de l’arrêté royal du besluitwet van 28 december 1944 betreffende de maatschappelijke
26 décembre 1998 portant exécution des articles 400, 401, 403, 404 et 406 zekerheid der arbeiders en van het koninklijk besluit van 26 decem-
du Code des impôts sur les revenus 1992 et de l’article 30bis de la loi du ber 1998 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het
27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant la Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de
sécurité sociale des travailleurs, restent encore valables pour l’applica- wet van 27 juni 1969 tot herziening van de besluitwet van 28 decem-
tion des articles 30 et 31. ber 1944 betreffende de maatschappelijke zekerheid der arbeiders,
blijven onverminderd geldig voor de toepassing van de artikelen 30
en 31.
```

### royal-decree-2007-12-27-gazette p-5389eafb9fed0852c2824c93 (cited by lk-f7956d6b-7d00-445e-8ab8-c5feb7f447eb)

```text
Art. 38. Par dérogation à l’article 1er, pour la période du 1er jan- Art. 38. In afwijking van artikel 1, zijn, voor de periode van
vier 2008 au 31 mai 2009, les activités visées à l’article 30bis, § 7, de la 1 januari 2008 tot 31 mei 2009, de werkzaamheden bedoeld in
loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant artikel 30bis, § 7 van de wet van 27 juni 1969 tot herziening van de
la sécurité sociale des travailleurs, sont les activités relevant du champ besluitwet van 28 december 1944 betreffende de maatschappelijke
d’application de la Commission paritaire de la construction. zekerheid der arbeiders, de werkzaamheden die onder de werkings-
sfeer van het Paritair Comité voor het bouwbedrijf vallen.
```

### royal-decree-2007-12-27-gazette p-78f66be892dbd91170cfacaf (context by lk-f7956d6b-7d00-445e-8ab8-c5feb7f447eb)

```text
Art. 39. L’entrepreneur à qui le commettant a fait appel, qui effectue Art. 39. De aannemer op wie de opdrachtgever een beroep heeft
des travaux sur base de conventions conclues par écrit et datées avant gedaan en die op basis van schriftelijk afgesloten overeenkomsten
le 1er juin 2009 et qui ne devaient pas être communiquées en application gedateerd voor 1 juni 2009 werken uitvoert die met toepassing van
de l’article 38, doit fournir les renseignements visés aux articles 30 et 31 artikel 38 niet moesten worden meegedeeld, moet de in artikelen 30 en
avant le 1er août 2009 pour autant que ces travaux ne soient pas 31 bedoelde inlichtingen verstrekken voor 1 augustus 2009, voor zover
terminés avant le 1er octobre 2009. deze werken niet zullen zijn beëindigd voor 1 oktober 2009.
CHAPITRE VII. — Dispositions modificatives HOOFDSTUK VII. — Wijzigingsbepalingen
```

