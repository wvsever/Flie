# Legal sources for the top complaints

3 December 2026. This page lists the Belgian legal instruments behind the complaints in the [market research](market-research.md) that Flie can act on, where each official text is published, and which copies were taken. It identifies instruments and records what the texts read say; it is not legal advice. A rule is built only after a person has read the wording and recorded its effective date in the [regulatory register](regulations.md).

## How to get the texts

Belgian official acts are not protected by copyright (Code of Economic Law, art. XI.172 § 2), so they may be downloaded and reused. Only the publication in the Belgian Official Gazette is authentic; consolidated texts on Justel are for information.

Justel and the Gazette PDFs on ejustice.just.fgov.be answer automated requests with a CAPTCHA page (checked again on 3 December 2026 for the Welfare Act and the Gazette of 25 September 2026). Flie does not get around it. FOD Financiën's FisconetPlus answered plain requests on 4 December 2026, so `fetch` downloads its articles too. Since 4 December 2026 the repository keeps the copies themselves in `legal-sources/`, next to their addresses and SHA-256 hashes. A copy is the text as retrieved on the date recorded below, not the law in force today: check the address before relying on it.

```bash
node scripts/legal-sources.ts list
```

```bash
node scripts/legal-sources.ts fetch
```

```bash
node scripts/legal-sources.ts add social-security-act-1969 ~/Downloads/justel-page.html
```

`list` shows what to get and from where. `fetch` downloads the official files that do not sit behind the CAPTCHA, including the Flemish decrees from Codex Vlaanderen's open data and the Recovery Code articles from FisconetPlus, into `legal-sources/` and compares them with the hashes below. For the other texts, open the address in a browser, save the page or PDF, and add it with `add`, which refuses a saved CAPTCHA page and prints the hash to record here. `verify` re-checks the copies. A new copy of a text is committed together with its new hash.

## Sources

Status: **copy taken** (downloaded or saved, and hashed below), **address confirmed** (exact Justel address read from the Justel lists the project owner saved on 3 December 2026, text not yet saved) or **identified** (date known, exact address not confirmed). Whether a text's wording has been read and recorded is in the register entry named.

| Complaint | Instrument | Official text | Status |
|---|---|---|---|
| Check-in and check-out ([MKT-7e7e028c-d218-4f49-8e45-ad64809cfa5e](market-research-details.md#mkt-7e7e028c-d218-4f49-8e45-ad64809cfa5e)) | Act of 4 August 1996 on well-being at work, arts. 31bis to 31octies | [Justel](https://www.ejustice.just.fgov.be/eli/wet/1996/08/04/1996012650/justel) | copy taken; wording read ([REG-2c4bad74-a7af-4510-89b3-81d0c6065a48](regulations-details.md#reg-2c4bad74-a7af-4510-89b3-81d0c6065a48)) |
| Check-in and check-out | Programme Act of 30 May 2026, arts. 124 to 131 (Gazette 1 June 2026, erratum 19 June 2026) | [Justel](https://www.ejustice.just.fgov.be/eli/wet/2026/05/30/2026003986/justel) | copy taken; wording read (same entry) |
| Check-in and check-out | Royal decree of 16 September 2026 (Gazette 25 September 2026, pp. 51471–51472) | [Gazette PDF, p. 37](https://www.ejustice.just.fgov.be/mopdf/2026/09/25_1.pdf#Page37) | copy taken; wording read (same entry) |
| Check-in and check-out | Royal decree of 11 February 2014 on the electronic registration of presence on temporary or mobile worksites (Gazette 21 February 2014) | [Justel](https://www.ejustice.just.fgov.be/eli/besluit/2014/02/11/2014201196/justel) | copy taken; Justel's text is updated only to 19 December 2022, so the 2026 amendments are not in it ([REG-2c4bad74-a7af-4510-89b3-81d0c6065a48](regulations-details.md#reg-2c4bad74-a7af-4510-89b3-81d0c6065a48)) |
| Unfair competition and chains ([MKT-643703a0-2af7-4597-a2cb-3dd569b88e7b](market-research-details.md#mkt-643703a0-2af7-4597-a2cb-3dd569b88e7b)), declaration of works, withholding | Act of 27 June 1969 revising the decree-law of 28 December 1944 on workers' social security (Gazette 25 July 1969), art. 30bis | [Justel](https://www.ejustice.just.fgov.be/eli/wet/1969/06/27/1969062710/justel) | copy taken (text updated to 2 July 2026); art. 30bis read, [below](#article-30bis-of-the-act-of-27-june-1969) ([REG-8bdcdf61-234c-4ec6-9741-8523cefe7819](regulations-details.md#reg-8bdcdf61-234c-4ec6-9741-8523cefe7819)) |
| Declaration of works | Royal decree of 27 December 2007 executing art. 53 of the Code on amicable and forced recovery, arts. 12, 30bis and 30ter of the Act of 27 June 1969 and art. 6ter of the Welfare Act (title since 2020; Gazette 31 December 2007, in force 1 January 2008), arts. 30 and 31, art. 31 as amended by the royal decree of 21 December 2013, art. 3, from 1 January 2014 | [Justel](https://www.ejustice.just.fgov.be/eli/besluit/2007/12/27/2007003609/justel); [Gazette PDF, 2007](https://www.ejustice.just.fgov.be/mopdf/2007/12/31_4.pdf) | copy taken of both; read, [below](#the-declaration-threshold) |
| Declaration of works (prior notice) | Royal decree of 25 January 2001 on temporary or mobile construction sites (Gazette 7 February 2001, in force 1 May 2001), arts. 2, 26, 44 to 47 | [Justel](https://www.ejustice.just.fgov.be/eli/besluit/2001/01/25/2001012050/justel) | copy taken (amendments published to 14 April 2023); read, [below](#the-prior-notice-for-construction-sites) ([REG-8bdcdf61-234c-4ec6-9741-8523cefe7819](regulations-details.md#reg-8bdcdf61-234c-4ec6-9741-8523cefe7819)) |
| Unfair competition and chains, withholding | Income Tax Code 1992, arts. 400 to 408 (Gazette 30 July 1992) | [Justel](https://www.ejustice.just.fgov.be/eli/wet/1992/04/10/1992041050/justel) | copy taken, but Justel stopped updating this text in 2002. FisconetPlus shows the section on the joint liability for a contractor's tax debts repealed from 1 January 2020 by art. 57 of the Act of 13 April 2019 (numac 2019041000); the rules moved to the Recovery Code (next row) ([REG-d2071c64-671b-403c-ba2f-cf46b0781181](regulations-details.md#reg-d2071c64-671b-403c-ba2f-cf46b0781181)) |
| Withholding | Code on amicable and forced recovery of tax and non-tax claims of 13 April 2019 (Gazette 30 April 2019, numac 2019041000, in force 1 January 2020), arts. 53 to 59 | [FisconetPlus, art. 55](https://www.minfin.fgov.be/myminfin-web/pages/public/fisconet/document/a2e3ae61-5022-449a-a5e5-71c4394787ac) | copy taken, read ([REG-d2071c64-671b-403c-ba2f-cf46b0781181](regulations-details.md#reg-d2071c64-671b-403c-ba2f-cf46b0781181)) |
| Withholding | Royal decree of 20 December 2019 executing the Code on amicable and forced recovery (Gazette 24 December 2019, numac 2019042912, in force 1 January 2020), arts. 4 to 6; royal decree executing the Income Tax Code 1992, art. 210 | [FisconetPlus](https://www.minfin.fgov.be/myminfin-web/pages/public/fisconet/document/5b26b2a1-a42f-4f2d-b060-a6242fcbe7c6) | copy taken, read ([REG-d2071c64-671b-403c-ba2f-cf46b0781181](regulations-details.md#reg-d2071c64-671b-403c-ba2f-cf46b0781181)) |
| Withholding | Income Tax Code 1992, art. 393 (as replaced by the Act of 13 April 2019, in force 1 January 2020) | [FisconetPlus](https://www.minfin.fgov.be/myminfin-web/pages/public/fisconet/document/346cdb77-cbec-4cf1-8ecd-76953531fba4) | copy taken, read ([REG-d2071c64-671b-403c-ba2f-cf46b0781181](regulations-details.md#reg-d2071c64-671b-403c-ba2f-cf46b0781181)) |
| Declaration of works, withholding (works covered) | VAT royal decree no. 1 of 29 December 1992, art. 20 (text from 1 January 2024) | [FisconetPlus](https://www.minfin.fgov.be/myminfin-web/pages/public/fisconet/document/136d803b-a3ab-4699-ad50-c2b27d107efc) | copy taken, § 2 read |
| Withholding (RSVZ part) | Royal decree no. 38 of 27 July 1967 on the social status of the self-employed (Gazette 29 July 1967), art. 15/1, inserted by art. 65 of the Act of 22 December 2023 from 1 July 2024 and amended by art. 142 of the Act of 30 May 2026 from 11 June 2026; art. 17bis § 1quinquies on the fine | [Justel](https://www.ejustice.just.fgov.be/eli/besluit/1967/07/27/1967072702/justel) | copy taken, read ([REG-d2071c64-671b-403c-ba2f-cf46b0781181](regulations-details.md#reg-d2071c64-671b-403c-ba2f-cf46b0781181)) |
| Withholding (guidance) | FOD Financiën circular 2024/C/88 on the Recovery Code; RSZ's withholding pages | [FisconetPlus](https://www.minfin.fgov.be/myminfin-web/pages/public/fisconet/document/e6de8118-205a-4cb6-b13b-c454be450011), [RSZ](https://www.socialsecurity.be/site_nl/employer/applics/30bis/index.htm?type=freelancer) | copy taken, read; guidance, not law |
| Company calendar (BC12) | Royal decree of 18 April 1974 setting the general manner of execution of the Act of 4 January 1974 on public holidays (Gazette 24 April 1974, p. 5840, numac 1974041801), art. 1 | [Justel](https://www.ejustice.just.fgov.be/eli/besluit/1974/04/18/1974041801/justel) | read online on 4 December 2026 through a fetch tool; copy kept as `royal-decree-1974-04-18`: art. 1 lists ten public holidays, New Year's Day (1 January), Easter Monday, 1 May, Ascension Day, Whit Monday, 21 July, Assumption, All Saints' Day, 11 November and Christmas, and notes that Ascension Day was replaced by 2 May for 2008. Replacement days for a holiday on a Sunday or a usual day off were not read. Flie suggests these ten dates and the company adds them ([ADR 0033](adr/0033-company-calendar.md#amendment-public-holidays-as-a-suggestion-and-an-optional-source-4-december-2026)) |
| Unfair competition and chains | Social Penal Code of 6 June 2010 (Gazette 1 July 2010), Book II, chapter 5/3, art. 184/1/5: a level 4 sanction for breaking the ban | [Justel](https://www.ejustice.just.fgov.be/eli/wet/2010/06/06/2010A09589/justel) | copy taken (consolidated PDF, amendments published to 1 June 2026); wording read, see [sanctions](#sanctions-in-the-social-penal-code) |
| Unfair competition and chains | Act of 15 May 2024 amending social criminal law and various labour law provisions (Gazette 21 June 2024, erratum 19 July 2024), chapter 11 | [Justel](https://www.ejustice.just.fgov.be/eli/wet/2024/05/15/2024202958/justel) | copy taken; arts. 145 to 148, 178 and 179 read, [below](#the-ban-on-passing-on-a-whole-subcontract) ([REG-780d9ef1-f339-41fe-8732-1c158757b304](regulations-details.md#reg-780d9ef1-f339-41fe-8732-1c158757b304)) |
| Unfair competition, posted workers | Programme Act (I) of 27 December 2006, chapter VIII, arts. 137 ff. (Limosa) | [Gazette extract, 28 December 2006, ed. 3, p. 75201](https://www.workinginbelgium.fgov.be/de/documents/act_mb_28122006.pdf) on workinginbelgium.fgov.be | copy taken; as published in 2006, later amendments not included. Since 5 December 2026 also the consolidated Justel text (`programme-act-2006-12-27`, text to 4 June 2024), arts. 137 to 141, 153, 155 and 156 read, [below](#limosa-programme-act-i-of-27-december-2006) ([REG-780d9ef1-f339-41fe-8732-1c158757b304](regulations-details.md#reg-780d9ef1-f339-41fe-8732-1c158757b304)) |
| Inspection evidence ([MKT-8a38381f-677e-4421-b633-0a8317cb9e25](market-research-details.md#mkt-8a38381f-677e-4421-b633-0a8317cb9e25)) | SIOD construction checklist, version 31 March 2026, under the fair competition plan of 21 February 2024. Guidance, not law | [siod.belgie.be](https://www.siod.belgie.be/sites/default/files/2026-04/20260331%20checklist%20bouw.pdf) | copy taken; read |
| E-invoicing ([MKT-ab8c84dd-0afb-4cc0-8596-4d0b4e563449](market-research-details.md#mkt-ab8c84dd-0afb-4cc0-8596-4d0b4e563449)) | Act of 6 February 2024 amending the VAT Code and the Income Tax Code 1992 to introduce mandatory e-invoicing (Gazette 20 February 2024, in force 1 January 2026) | [Justel](https://www.ejustice.just.fgov.be/eli/wet/2024/02/06/2024001635/justel) | copy taken; art. 3 read, [below](#e-invoicing) ([REG-019a5498-2f02-43db-8529-6529811af2ee](regulations-details.md#reg-019a5498-2f02-43db-8529-6529811af2ee)) |
| E-invoicing | Act of 10 February 2026 with various provisions on VAT (Gazette 20 February 2026), arts. 4 and 6; art. 4 in force on publication, 20 February 2026 (art. 22), most other articles, art. 6 included, on 2 March 2026 | [Justel](https://www.ejustice.just.fgov.be/eli/wet/2026/02/10/2026001291/justel) | copy taken; arts. 4, 6 and 22 read |
| Late payment ([MKT-26ff8d22-21f0-4173-8d3b-4d0341cf6617](market-research-details.md#mkt-26ff8d22-21f0-4173-8d3b-4d0341cf6617)) | Act of 2 August 2002 on late payment in commercial transactions (Gazette 7 August 2002) | [Justel](https://www.ejustice.just.fgov.be/eli/wet/2002/08/02/2002009716/justel) | copy taken (text updated to 1 June 2022); arts. 4 and 5 read, [below](#late-payment) |
| Permits and road occupation ([MKT-68e2f047-798b-45a7-b01e-89eaa9a323a4](market-research-details.md#mkt-68e2f047-798b-45a7-b01e-89eaa9a323a4)) | Flemish decree of 25 April 2014 on the environmental permit (Gazette 23 October 2014, numac 2014036510, in force from 23 February 2017) | [Codex Vlaanderen open data, document 1024690](https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1024690) | copy taken ([REG-21d350fa-36ce-433c-9ee8-9e67afa27362](regulations-details.md#reg-21d350fa-36ce-433c-9ee8-9e67afa27362)) |
| Permits and road occupation | Flemish GIPOD decree of 4 April 2014 on exchanging information about occupying the public domain (Gazette 7 July 2014, numac 2014035450, in force from 1 July 2016) | [Codex Vlaanderen open data, document 1024277](https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1024277) | copy taken; whether to occupy the road at all is decided by each municipality's own regulation |

Texts read on 5 December 2026 from the copies taken that day and on 4 December 2026. Each row names the section below that records the wording.

| Topic | Instruments | Copies | Status |
|---|---|---|---|
| Chains, posting and registration of workers (BC2, BC4, BC11, BC15) | Act of 27 June 1969, arts. 12, 22quater, 30bis §§ 3/1 and 3/2, 30ter, 42; Act of 5 March 2002 on posted workers; Regulations (EC) No 883/2004 and 987/2009; royal decree of 5 November 2002 (Dimona); Act of 24 July 1987 (agency work and lending workers); Act of 30 April 1999 (foreign workers, Flemish version); Act of 20 March 1991 (contractor recognition) | `social-security-act-1969`, `rsz-royal-decree-1969`, `posting-act-2002`, `regulation-883-2004`, `regulation-987-2009`, `dimona-royal-decree-2002`, `temporary-work-act-1987`, `foreign-workers-act-1999`, `contractor-recognition-act-1991` | read, from [joint liability up the chain](#joint-liability-up-the-chain-act-of-27-june-1969) to [contractor recognition](#contractor-recognition-act-of-20-march-1991) |
| Cleaning presence registration | Programme Act of 26 December 2022, arts. 22 to 52 | `programme-act-2022-12-26` | read, [below](#cleaning-presence-registration-programme-act-of-26-december-2022) |
| Social documents and work rules | Royal decree no. 5 of 23 October 1978; royal decree of 8 August 1980; Act of 8 April 1965 | `social-documents-royal-decree-5-1978`, `social-documents-royal-decree-1980`, `work-rules-act-1965` | read as noted, [below](#social-documents-and-work-rules) |
| Working time, pay and holidays (BC5, BC6, BC12) | Labour Act of 16 March 1971; royal decree no. 213 of 26 September 1983; Act of 4 January 1974 on public holidays; coordinated laws of 28 June 1971 and royal decree of 30 March 1967 on annual holidays; Act of 12 April 1965 on the protection of pay; Act of 3 July 1978 on employment contracts; PC 124 travel and wage-scale agreements | `labour-act-1971`, `royal-decree-213-1983`, `public-holidays-act-1974`, `annual-holidays-laws-1971`, `annual-holidays-royal-decree-1967`, `wage-protection-act-1965`, `employment-contracts-act-1978`, the `pc124-cao-*` copies | read, from [PC 124 travel](#pc-124-travel-and-mobility-amounts-collective-agreements-of-2019-2023-and-2026) to [annual holidays](#annual-holidays-coordinated-laws-of-28-june-1971) |
| Contracts, VAT and retention (BC9, BC10, BC19) | Breyne Act of 9 July 1971; Civil Code arts. 1787 to 1799; Act of 31 May 2017 on ten-year liability insurance; Economic Law Code; VAT Code art. 60; royal decree no. 20, table A, rubrics XXXI and XXXVII; Income Tax Code art. 315; Public Procurement Act of 17 June 2016; royal decree of 14 January 2013; Regulation (EU) No 910/2014; GDPR | `breyne-act-1971`, `civil-code-1804-contracts-part`, `ten-year-liability-insurance-act-2017`, `economic-law-code-2013`, `vat-code-art-60`, `vat-rates-table-a-xxxi`, `vat-rates-table-a-xxxvii`, `income-tax-code-art-315`, `public-procurement-act-2016`, `procurement-execution-rules-2013`, `eidas-regulation-910-2014`, `gdpr-2016-679` | read, from [housing contracts](#housing-contracts-and-ten-year-insurance-breyne-act-civil-code-act-of-31-may-2017) to [eIDAS](#eidas-and-the-customers-signature-regulation-eu-no-9102014) |
| Safety (BC8) | Royal decree of 7 April 2023 (basic safety training); royal decree of 25 January 2001 (coordination); Welfare Act of 4 August 1996; Welfare at Work Code of 28 April 2017; Accidents at Work Act of 10 April 1971; royal decree of 11 February 2014, arts. 12 to 16 | `royal-decree-2023-04-07`, `royal-decree-2001-01-25`, `welfare-act-1996`, `wellbeing-at-work-code-2017`, `accidents-at-work-act-1971`, `royal-decree-2014-02-11` | read, from [basic safety training](#basic-safety-training-royal-decree-of-7-april-2023) to [registration clauses](#registration-clauses-royal-decree-of-11-february-2014) ([REG-1f24a830-60a9-4314-9290-4bfaa728e3d2](regulations-details.md#reg-1f24a830-60a9-4314-9290-4bfaa728e3d2)) |
| Regional rules (BC16, BC17, BC21) | KLIP, GIPOD and environmental permit decrees; VLAREMA and the Materials decree; Flemish, Brussels and Walloon low-emission zone texts; Brussels Planning Code and road works ordinance; Walloon Code of Spatial Development and road works decree; Brussels and Walloon renovation premiums; Flemish *Energiebesluit* | the `flemish-*`, `brussels-*` and `walloon-*` copies | read, from [regional permits](#regional-permits-and-road-works-flanders-brussels-and-wallonia) to [renovation premiums](#renovation-premiums-what-the-contractor-supplies-brussels-wallonia-flanders) |

Codex Vlaanderen has an [open data API](https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1024690) that serves consolidated Flemish texts as JSON without a CAPTCHA, so `fetch` downloads those. Its search parameters were not found; the documents above were found by listing all 39,985 documents and filtering on date and type. The list pages 200 documents at a time with `?skip=<n>`; on 5 December 2026 the gateway answered 403 after about 100 requests in parallel, so page slowly.

## Copies taken on 3 December 2026

`fetch` = downloaded by the script; `owner` = saved in a browser by the project owner and added with `add`.

| File id | Source | How | Bytes | SHA-256 |
|---|---|---|---|---|
| `welfare-act-1996` | Justel page, "tekstbijwerking tot 01-06-2026", raw page saved again from Chrome on 4 December 2026 | browser | 331,037 | `8564e08dcf4c736e9a637d8928a39b5c84a6797b36fed35c12a629cddaaef72a` |
| `programme-act-2026` | Justel page, raw page saved again from Chrome on 4 December 2026 | browser | 204,808 | `65a95bd3656f46f91abfce2613f8bb760f5a0054c8f7844c0d8403d143dc58cd` |
| `royal-decree-2026-09-16` | Gazette of 25 September 2026, first edition, 230 pages | owner | 2,577,420 | `d76b134c740adfab5e709ea495baaa6e016313dae947dc3e1a4d6c1e29d6dba2`, the same file as in [Belgian contract sources](belgium-sources.md#sources-added-on-3-december-2026) |
| `royal-decree-2007-12-27-gazette` | Gazette of 31 December 2007, fourth edition, 40 pages | owner | 662,236 | `026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890` |
| `royal-decree-2007-12-27` | Justel PDF of the consolidated text, "gepubliceerd tot en met 12-02-2026", 9 pages | owner | 116,971 | `f508aeb8c8683db04a46db78325f9caf20b9f72bf819d1c1b0432ece3521933b` |
| `royal-decree-2001-01-25` | Justel PDF of the consolidated text, "gepubliceerd tot en met 14-04-2023", 37 pages | owner | 328,249 | `0422bc92c04697260a63d5e362af5851ea841252673e5058b25db0b424cb3c93` |
| `royal-decree-38-1967` | Justel PDF of the consolidated text, "gepubliceerd tot en met 01-06-2026", 38 pages, saved on 4 December 2026 | owner | 310,523 | `d05de8198187c2f57eefc0cd9c6d0eb7c6d91782e4c3e008a136fb1febcdd801` |
| `chamber-55-3697-010` | [Chamber](https://www.lachambre.be/doc/flwb/pdf/55/3697/55K3697010.pdf), report on arts. 65 to 81 of the draft Programme Act, 19 pages, saved on 4 December 2026 | owner | 371,647 | `04dcc11dc5f87dde79f71656534951ca71231b200440b4f3130ea18f84bd4e0e` |
| `chamber-55-3697-016` | [Chamber](https://www.lachambre.be/FLWB/PDF/55/3697/55K3697016.pdf), text adopted by the committees, 145 pages, saved on 4 December 2026 | owner | 1,858,514 | `ae15ef61a5eeb88549447ce1b73fb2b61e24ad026c3d14d42e49b021bfe6a042` |
| `social-security-act-1969` | Justel page, text updated to 2 July 2026, raw page saved again from Chrome on 4 December 2026 | browser | 373,046 | `ff4dfc9d3a8f80a4f8ac66f966f6769eeadcebeb8a45893547af3c3a97c0d882` |
| `royal-decree-2014-02-11` | Justel page, text updated to 19 December 2022, raw page saved again from Chrome on 4 December 2026 | browser | 64,181 | `316e5a32d895ad3fd8d1bb7aa4d5fed9d1daf6423eeedddfa5634106b5c42b7c` |
| `income-tax-code-1992` | Justel page, not updated since 2002, raw page saved again from Chrome on 4 December 2026 | browser | 124,350 | `d00a164f3271f1c98929c4d26f03a489d52a9861f5d982f5cba69c0e9f05faca` |
| `subcontracting-act-2024-05-15` | Justel page, raw page saved again from Chrome on 4 December 2026 | browser | 269,399 | `3d7bc49c2139337b797768f0f484a16b8b9e8c343a394701951322d364d4968e` |
| `e-invoicing-act-2024-02-06` | Justel page, text updated to 20 February 2026, raw page saved again from Chrome on 4 December 2026 | browser | 23,542 | `987d3546cd6e9b1b1aa1bacbc904c641959aaa8bf9f64da521c09f46b150ff40` |
| `vat-act-2026-02-10` | Justel page, raw page saved again from Chrome on 4 December 2026 | browser | 39,865 | `7ebe749abba7f864283644c9a0677ebc1672f9d90cb50b1c938afb48713e0a87` |
| `late-payment-act-2002` | Justel page, text updated to 1 June 2022, raw page saved again from Chrome on 4 December 2026 | browser | 47,500 | `ee646692b0434de3609d8776bc9fbf83bf16b9799e3c93d0b5d250df703ca16b` |
| `programme-act-2023-12-22` | Justel page, text updated to 2 July 2026, raw page saved from Chrome on 4 December 2026 | browser | 321,423 | `b3275b0687cd1aa0164ca6aef08da9c0d7d35b758fea35a5a838fd95769d95e6` |
| `royal-decree-2024-07-17` | Justel page, raw page saved from Chrome on 4 December 2026 | browser | 27,281 | `d117f5639e4086e63b30f95617c7f4d386ee3b499604aab7844b9032e955bb5b` |
| `fod-withholding-summary` | FOD Financiën guidance page, rendered page saved from Chrome on 4 December 2026 | browser | 65,741 | `eed77adec665663f3bcef33739758a9ef1b4d5ea3f9d0246c1b356f79ffd0389` |
| `fod-withholding-construction` | FOD Financiën guidance page for construction, rendered page saved from Chrome on 4 December 2026 | browser | 74,029 | `a9d6f86a1565b1a7491ff5622ba9bb0541d3ccb1c953f88844295ca28d134549` |
| `royal-decree-1974-04-18` | Justel page, text updated to 14 February 2008, saved from Chrome on 4 December 2026 | browser | 30,438 | `98784cc59c8c49039e5fafa07a6aa667d15148b061b1d2cf15da4ecc732b4598` |
| `programme-act-2022-12-26` | Justel page, text updated to 1 April 2026, saved from Chrome on 4 December 2026 | browser | 300,324 | `2ac14017f09ec9f1ded80679980e483f376a8fcc1d48c6230817603fc100f0ee` |
| `temporary-work-act-1987` | Justel page, text updated to 1 June 2026, saved from Chrome on 4 December 2026 | browser | 144,729 | `feedfa2337f1a985519df4ac40e61252e20cc47cb000a46e7e92a20cda0a9323` |
| `programme-act-2006-12-27` | Justel page, text updated to 4 June 2024, saved from Chrome on 4 December 2026 | browser | 545,338 | `bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5` |
| `dimona-royal-decree-2002` | Justel page, text updated to 31 March 2022, saved from Chrome on 4 December 2026 | browser | 72,376 | `7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32` |
| `royal-decree-2025-01-07` | Justel page, saved from Chrome on 4 December 2026 | browser | 13,637 | `ddb910d0d21f2bea15e4111969ba3c8ec11ae29204e0adacd611c06093f86253` |
| `gdpr-2016-679` | EUR-Lex HTML, Dutch, as published, saved from Chrome on 4 December 2026 | browser | 838,413 | `6d6a0dd308f05ed0b4659d759e115d57bb20ae4cc0a4dff58863435921b3976f` |
| `regulation-883-2004` | EUR-Lex HTML, Dutch, consolidated to 31 July 2019, saved from Chrome on 4 December 2026 | browser | 470,705 | `3c71cc70e4ded87d66c257f1f4aa4ae62fb76d2fe2bc606638e831b623bc5efb` |
| `regulation-987-2009` | EUR-Lex HTML, Dutch, as published, saved from Chrome on 4 December 2026 | browser | 375,902 | `92c6308bba4d9fe5c5cc65bc6d234afdbc9a5153da4a90e64ae49d066037f839` |
| `royal-decree-2023-04-07` | Justel consolidated text, saved from Chrome on 4 December 2026 | browser | 23,472 | `596d185d4d3c14fd555540f1a71a0e05e7f06474e496d6fb4914286b5649d948` |
| `foreign-workers-act-1999` | Justel consolidated text, updated to 9 July 2026, saved from Chrome on 4 December 2026 | browser | 184,784 | `e769f178cecb6ee65e09d1e941459fcc1a13f6525e073a7c15950e9a1ebf3189` |
| `breyne-act-1971` | Justel consolidated text (text to 21 March 2024), saved from Chrome on 4 December 2026. Justel lists the Law of 22 July 2026 (Gazette 23 September 2026), not in this copy | browser | 38,909 | `c0272ae829b56724d0b0863b4f86bb2d5435698a8798906707bf101db07142c9` |
| `employment-contracts-act-1978` | Justel consolidated text, updated to 15 June 2026, saved from Chrome on 4 December 2026 | browser | 435,069 | `9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4` |
| `economic-law-code-2013` | Justel consolidated text, updated to 4 August 2026, saved from Chrome on 4 December 2026 | browser | 6,683,060 | `1a774e0644c7b57fbc008c3c2f0620d135951bde4c986632026d0735ac194349` |
| `pc124-cao-2022-02-10-rest-days` | [werk.belgie.be](https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2022-002443.pdf), FOD WASO CAO search, PDF | fetch | 529,336 | `58b9889acde3efab1e41b8a1f51ef4d8f8787b77e8cf46fdb48f41d7f00778aa` |
| `pc124-cao-2025-10-28-rest-days-2026` | [werk.belgie.be](https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2025-014107.pdf), FOD WASO CAO search, PDF | fetch | 292,539 | `de99ba052de681329ff0560767967aeceab998adfa713e5e4242d90cd0e7d4dd` |
| `pc124-cao-2026-07-02-rest-days` | [werk.belgie.be](https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-013533.pdf), FOD WASO CAO search, PDF | fetch | 860,203 | `a638bdabdbf92cc1738f10e9fb011b9d8752fa62caf48bd02b679a7f8ce59077` |
| `pc124-cao-2019-09-30-travel` | [werk.belgie.be](https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2019-013357.pdf), FOD WASO CAO search, PDF | fetch | 598,332 | `8a2a95b41f3dedf42a963ae9ab1075d7c4e1ce3fdac0b5c8c6cdf91b38ef4d7f` |
| `pc124-cao-2023-06-26-travel` | [werk.belgie.be](https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2023-011886.pdf), FOD WASO CAO search, PDF | fetch | 159,469 | `db370d29d99025e3aaa085a3d889ed015615d4e9b33b16f635aff83629536659` |
| `pc124-cao-2026-02-05-travel` | [werk.belgie.be](https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-002578.pdf), FOD WASO CAO search, PDF | fetch | 201,204 | `b8b13320b23229c1e35ffaaceca9afbef835eb9ed6075e61eb701e3dca4a1a0a` |
| `pc124-cao-2014-06-12-wage-scales` | [werk.belgie.be](https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2014-008249.pdf), FOD WASO CAO search, PDF | fetch | 668,016 | `c1c0d2e031dd4fdc19e05e4fe0cab2be5d8f64897ef59171ccaec2e607bdb2c1` |
| `pc124-cao-2026-03-19-wage-scales` | [werk.belgie.be](https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-004234.pdf), FOD WASO CAO search, PDF | fetch | 151,489 | `371bd140826ddfae852fbb248bc71fb4506624f18ff796c05731f653433561ed` |
| `pc124-cao-2019-02-14-stamps` | [werk.belgie.be](https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2019-002082.pdf), FOD WASO CAO search, PDF | fetch | 310,198 | `55e204f49a03884039f776648a52105e45aaba9e0598dbac56d390dc9ed83e3c` |
| `programme-act-2006-limosa` | [workinginbelgium.fgov.be](https://www.workinginbelgium.fgov.be/de/documents/act_mb_28122006.pdf), 7 pages | fetch | 2,114,649 | `d5e7514a103e35fa39936c3d62dcd33fa405b870f61d7689eb690badc9961378` |
| `siod-checklist-2026` | [siod.belgie.be](https://www.siod.belgie.be/sites/default/files/2026-04/20260331%20checklist%20bouw.pdf), 6 pages | fetch | 741,855 | `a2aa44291e06acc1debeea88888b56a31ac396630d68d0dd081aac1c8a3e2d2c` |
| `flemish-permit-decree-2014` | [Codex open data, full document](https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1024690/VolledigDocument), JSON | fetch | 1,427,741 | `1871f4e86935bfcf1c18ad985449e0e158e087ad6bd6c6f29a1fab156ffa5118` |
| `flemish-gipod-decree-2014` | [Codex open data, full document](https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1024277/VolledigDocument), JSON | fetch | 107,802 | `fd37a1c0dd5abfe0fb65a182bde22304a4c313821e1c831d25aa31e7bcfc47cf` |

## Copies taken on 4 December 2026

FisconetPlus keeps one document per article. `fetch` saves the article's HTML from the document's JSON and hashes that, because the order of the JSON's other keys changes between requests.

| File id | Source | How | Bytes | SHA-256 |
|---|---|---|---|---|
| `recovery-code-art-53` | [FisconetPlus, art. 53](https://www.minfin.fgov.be/myminfin-web/pages/public/fisconet/document/f2dd7dbf-ee79-4456-9533-10bc0f250852), definitions of works, principal, contractor, subcontractor and debts | fetch | 8,956 | `205413ccbf5ffa3f430e625ecd49428213dab3e2d1d78cb10e0e9ebad1ec1e20` |
| `recovery-code-art-54` | [FisconetPlus, art. 54](https://www.minfin.fgov.be/myminfin-web/pages/public/fisconet/document/151543ba-634d-4589-bdfa-046f94d4cc95), joint liability for tax debts | fetch | 7,083 | `17d7d6061461ab2afab51e06ca62679911ec45761eac405ee6385ee7b5981d5b` |
| `recovery-code-art-55` | [FisconetPlus, art. 55](https://www.minfin.fgov.be/myminfin-web/pages/public/fisconet/document/a2e3ae61-5022-449a-a5e5-71c4394787ac), 15% withholding and the €7,143 certificate | fetch | 5,536 | `0f2f2fbf2e98db7d903436ef4e5849989d47999920f7100bf188fab76444cd2c` |
| `recovery-code-art-56` | [FisconetPlus, art. 56](https://www.minfin.fgov.be/myminfin-web/pages/public/fisconet/document/8a0fdc06-5ed0-43de-97c1-c60b00b3210c), partners of a partnership without legal personality | fetch | 1,683 | `784e627f1af4488d060ae218ba0f377ceb58eccae2f5756e4f0fd733633ee590` |
| `recovery-code-art-57` | [FisconetPlus, art. 57](https://www.minfin.fgov.be/myminfin-web/pages/public/fisconet/document/150c3fd3-5e24-48e8-b1c4-0793ff32cdae), use and refund of the withheld amount | fetch | 2,596 | `6910041c04228bdb9cd020870108276f8cbd6d77fba14752300afc6a53d1032f` |
| `recovery-code-art-58` | [FisconetPlus, art. 58](https://www.minfin.fgov.be/myminfin-web/pages/public/fisconet/document/173dec0c-0412-4cb2-a559-df23b09d3f12), private principals excluded | fetch | 1,789 | `3e8a5765676ae5604429454adf35f422a7ae1832b315b017fac57d89522972c7` |
| `recovery-code-art-59` | [FisconetPlus, art. 59](https://www.minfin.fgov.be/myminfin-web/pages/public/fisconet/document/2398198d-6deb-49ec-9dc2-b754cceafc35), insolvency and assignment | fetch | 1,767 | `ad36e4b9e79970e6731d1c1f70bc2d0fe5f248f8bc6e45ff193c592e1d2a6ded` |
| `royal-decree-2019-12-20` | [FisconetPlus](https://www.minfin.fgov.be/myminfin-web/pages/public/fisconet/document/5b26b2a1-a42f-4f2d-b060-a6242fcbe7c6), the whole decree | fetch | 117,269 | `82cbac863b2837f7bb48e86c6155195705540cf0d48e66036bd0fc724d3807e7` |
| `income-tax-decree-art-210` | [FisconetPlus](https://www.minfin.fgov.be/myminfin-web/pages/public/fisconet/document/3de1a0b0-c721-4d60-9155-660fbb3fe2db), version "inkomsten 2027" | fetch | 1,326 | `cd88e51dd4e807e462b75b20d5277cda581a94487eb8f38e62c8585ed5022668` |
| `income-tax-code-art-393` | [FisconetPlus](https://www.minfin.fgov.be/myminfin-web/pages/public/fisconet/document/346cdb77-cbec-4cf1-8ecd-76953531fba4), version "inkomsten 2027" | fetch | 1,314 | `be36f871192d03e57f8ce801cc3c63c9a6bfed6447794f71aaa2c20f63c94f68` |
| `vat-royal-decree-1-art-20` | [FisconetPlus](https://www.minfin.fgov.be/myminfin-web/pages/public/fisconet/document/136d803b-a3ab-4699-ad50-c2b27d107efc), current text with FisconetPlus's notes | fetch | 97,712 | `e1668521e59c8259501dfd5af640276c7b558e23dfe0140efc26befce5f1659a` |
| `circular-2024-c-88` | [FisconetPlus](https://www.minfin.fgov.be/myminfin-web/pages/public/fisconet/document/e6de8118-205a-4cb6-b13b-c454be450011) | fetch | 401,201 | `c87d4e8a413bc49bd0286f8ca77b4ece34fc9646a6dfd6444714bd5661c141d1` |
| `rsz-withholding-overview` | [RSZ](https://www.socialsecurity.be/site_nl/employer/applics/30bis/index.htm?type=freelancer), HTML page | fetch | 48,775 | `40cc844cbb65d62a8c22ab9867e23c4da505acc1fdc073ee6c7d4035c8f18600` |
| `rsz-withholding-faq-invoice` | [RSZ](https://www.socialsecurity.be/site_nl/employer/applics/30bis/general/invoice.htm), HTML page | fetch | 46,261 | `57a933b6954ad21f90af04d3c4764f614362582b4efd25f5b1df9b8191696849` |
| `social-penal-code-2010` | [Justel consolidated PDF](https://www.ejustice.just.fgov.be/img_l/pdf/2010/06/06/2010A09589_N.pdf), amendments published to 1 June 2026, 130 pages | owner | 1,143,337 | `099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99` |
| `rsz-withholding-faq-other` | [RSZ](https://www.socialsecurity.be/site_nl/employer/applics/30bis/general/answer.htm), HTML page | fetch | 28,021 | `9584667fa4393836bebc38abea011b47dc604eeb45139a34d5d4061709ce48a8` |
| `rsvz-withholding` | [RSVZ](https://www.rsvz-inasti.fgov.be/nl/inhoudingsplicht-het-sociaal-statuut-van-de-zelfstandigen), HTML page | fetch | 58,257 | `3714315afda7d07292efb0b82e5435f0f8bc5c6c5e5c85a9e3b6da8e62166796` |

A consolidated text changes when the law changes, so a different hash from `fetch` means: read what changed before relying on the copy.

What the SIOD checklist says, read on 3 December 2026: inspectors may ask a company for, among other things, its KBO and RSZ registration, the register of active partners and helpers, invoices, Dimona, the work rules with proof of registered working time, workplace accident insurance, pay and performance records, contracts including agency and student contracts, proof of the declaration of works and of Checkinatwork, work and residence permits, Limosa with the L1 document and A1 for foreign workers, well-being documents such as risk analyses and inspection reports, and proof of basic safety training. On site, a worker must show identity documents, permits, part-time schedules, unemployment control cards where applicable, and the inspection report of lifting equipment. The checklist states that it is not exhaustive. Flie's inspection mode (BC7) and dossier (BC4) can use it as a list of evidence a company may want ready, not as a rule.

The checklist calls the code "Sociaal Strafwetboek van 2 juni 2010". Justel's list of acts of 6 June 2010 shows the code itself dated 6 June 2010, published on 1 July 2010, with the act that introduced it on the same date; the checklist's date is a slip.

## Copies taken on 5 December 2026

| File id | Source | How | Bytes | SHA-256 |
|---|---|---|---|---|
| `labour-act-1971` | [Justel](https://www.ejustice.just.fgov.be/eli/wet/1971/03/16/1971031602/justel), Justel consolidated text, saved from Chrome, text updated to 1 June 2026 | browser | 186,745 | `d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee` |
| `royal-decree-213-1983` | [Justel](https://www.ejustice.just.fgov.be/eli/besluit/1983/09/26/1983021152/justel), Justel consolidated text, saved from Chrome, text updated to 10 January 2022 | browser | 40,128 | `537ae5bdb8e84191d3ece2259dab552ed635f9b78ea57e3302867e020e349813` |
| `annual-holidays-laws-1971` | [Justel](https://www.ejustice.just.fgov.be/eli/wet/1971/06/28/1971062850/justel), Justel consolidated text, saved from Chrome, text updated to 26 February 2026 | browser | 84,755 | `16d8c6ac45f740b82f15429242d5fd4d09de9db794723da6edd24301e2b3ecd8` |
| `annual-holidays-royal-decree-1967` | [Justel](https://www.ejustice.just.fgov.be/eli/besluit/1967/03/30/1967033001/justel), Justel consolidated text, saved from Chrome, text updated to 18 October 2023 | browser | 181,464 | `738591b53df3008912dc9c5e009c8cc1b65aaab3b22580f7d35feea4a20fec6c` |
| `public-holidays-act-1974` | [Justel](https://www.ejustice.just.fgov.be/eli/wet/1974/01/04/1974010407/justel), Justel consolidated text, saved from Chrome, text updated to 31 December 2020 | browser | 41,543 | `cd5a68d6edf05ce2345115c172b276668b5e75e5e69e5b47c3bb937c2b16e0b8` |
| `work-rules-act-1965` | [Justel](https://www.ejustice.just.fgov.be/eli/wet/1965/04/08/1965040816/justel), Justel consolidated text, saved from Chrome, text updated to 1 June 2026 | browser | 94,444 | `0029fbc50e0616ea50050cb4f5bf39b9388444b0119e0a585ce777a8b1752c8b` |
| `wage-protection-act-1965` | [Justel](https://www.ejustice.just.fgov.be/eli/wet/1965/04/12/1965041207/justel), Justel consolidated text, saved from Chrome, text updated to 14 April 2026 | browser | 197,001 | `a8b2ff0e53b3a84c6d1f7c536689f0ce5ef64ab2616e57f68bb6e94cc2ce52a8` |
| `social-documents-royal-decree-5-1978` | [Justel](https://www.ejustice.just.fgov.be/eli/besluit/1978/10/23/1978102310/justel), Justel consolidated text, saved from Chrome, text updated to 11 July 2022 | browser | 49,542 | `ebc64b7c59328c07396a5207ec404f6debdcf4ad3834e2e458e458036e421496` |
| `social-documents-royal-decree-1980` | [Justel](https://www.ejustice.just.fgov.be/eli/besluit/1980/08/08/1980080803/justel), Justel consolidated text, saved from Chrome, text updated to 29 July 2019 | browser | 64,339 | `89e075dbda2a8a0065b68cca1114f6e74a265a60fcd011d1912d114b4c76b349` |
| `posting-act-2002` | [Justel](https://www.ejustice.just.fgov.be/eli/wet/2002/03/05/2002012455/justel), Justel consolidated text, saved from Chrome, text updated to 11 July 2022 | browser | 73,878 | `9666986e4942dc6b37413d7a2aa4fd0564f64fe41406fd324f300218125840f5` |
| `accidents-at-work-act-1971` | [Justel](https://www.ejustice.just.fgov.be/eli/wet/1971/04/10/1971041001/justel), Justel consolidated text, saved from Chrome, text updated to 5 June 2024 | browser | 363,700 | `1b816f1e56085f72067a1ded5e44e670467ba2156aca6b5a0f618341843102fd` |
| `ten-year-liability-insurance-act-2017` | [Justel](https://www.ejustice.just.fgov.be/eli/wet/2017/05/31/2017030353/justel), Justel consolidated text, saved from Chrome, text updated to 21 March 2024. Justel lists the Law of 22 July 2026 (Gazette 23 September 2026), not in this copy | browser | 71,572 | `da2461a6dbb2264cd9877a3230cdcab4552b2b483a356782d7e98f0acc09b81c` |
| `contractor-recognition-act-1991` | [Justel](https://www.ejustice.just.fgov.be/eli/wet/1991/03/20/1991014096/justel), Justel consolidated text, saved from Chrome, text updated to 6 October 2017 | browser | 57,367 | `b94bafeed87e5cf66920b69f4960f3a90104cf6474198eaaa8b9c8fa73429d71` |
| `public-procurement-act-2016` | [Justel](https://www.ejustice.just.fgov.be/eli/wet/2016/06/17/2016021053/justel), Justel consolidated text, saved from Chrome, text updated to 16 February 2026 | browser | 540,484 | `55e5e8de82f172620eeb24bfce2ea61b2bf6dafcb33558b33566e3fd358b8a48` |
| `procurement-execution-rules-2013` | [Justel](https://www.ejustice.just.fgov.be/eli/besluit/2013/01/14/2013021005/justel), Justel consolidated text, saved from Chrome, text updated to 16 September 2024 | browser | 751,482 | `5bb2beb7e3a837547cbeb2d14de64a645a0f9c2a69675e42671a49a2540d62cd` |
| `rsz-royal-decree-1969` | [Justel](https://www.ejustice.just.fgov.be/eli/besluit/1969/11/28/1969112813/justel), Justel consolidated text, saved from Chrome, text updated to 17 July 2026 | browser | 482,728 | `8c26e22b7b88f9443f40c645b5b47e638a49540a93436046e885f71f3b1f1593` |
| `eidas-regulation-910-2014` | EUR-Lex HTML, Dutch, as published (amended by Regulation (EU) 2024/1183, not in this copy), saved from Chrome | browser | 355,362 | `72707b1b8d2d5149f3a6479e114c9ebe520ff6451c56f9728451185f00c253a0` |
| `flemish-klip-decree-2008` | [Codex open data, full document](https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1016754/VolledigDocument), JSON | fetch | 59,956 | `c66b5af426278b53fcf1d0edc4baabcc76dec062c3f283a8ff065c26a9f4cb22` |
| `flemish-materials-decree-2011` | [Codex open data, full document](https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1021295/VolledigDocument), JSON | fetch | 379,064 | `5775fd240433226087bde89bda8b62f4fdd5151bdc76da873413d966ac084398` |
| `flemish-vlarema-2012` | [Codex open data, full document](https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1021756/VolledigDocument), JSON | fetch | 3,256,293 | `b36642e6810243211ff264d78a931468e4a75ee2ccd1ad8ce353c42ecab20b5a` |
| `wellbeing-at-work-code-2017` | [Justel](https://www.ejustice.just.fgov.be/eli/wet/2017/04/28/2017A10461/justel), Justel consolidated text, saved from Chrome, text updated to 3 June 2026 | browser | 2,249,768 | `797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d` |
| `civil-code-1804-contracts-part` | [Justel](https://www.ejustice.just.fgov.be/eli/wet/1804/03/21/1804032154/justel), Justel consolidated text, saved from Chrome, text updated to 28 May 2024. Justel lists the Law of 22 July 2026 (Gazette 23 September 2026), not in this copy | browser | 350,954 | `010549e533abe15591087ea646d0e21b266db714d3d1885dc040643dde9a288d` |
| `vat-rates-royal-decree-20-1970` | [Justel](https://www.ejustice.just.fgov.be/eli/besluit/1970/07/20/1970072012/justel), Justel page saved from Chrome; it holds the list of amendments only, no article text, so the rate percentages were not read | browser | 25,492 | `44d554d7d3b2288082fc5c27dcdb36842abd45488f145357603be5a1c4a2edb0` |
| `brussels-public-road-works-ordinance-2018` | [Justel](https://www.ejustice.just.fgov.be/eli/ordonnantie/2018/05/03/2018012008/justel), Justel consolidated text, saved from Chrome | browser | 146,185 | `4b17bfff58bafe90fae21557f6819fd5c35f926657ce0ee7cbc8289edfc486eb` |
| `brussels-planning-code-cobat-2004` | [Justel](https://www.ejustice.just.fgov.be/eli/ordonnantie/2004/04/09/2004A31182/justel), Justel consolidated text, saved from Chrome, text updated to 27 October 2026 | browser | 1,177,212 | `35ad18ccbdd033ff50e69de1b30956c6e7dfde7abb1235228bead8aeff6435f9` |
| `walloon-planning-code-codt-2016` | [Justel](https://www.ejustice.just.fgov.be/eli/decreet/2016/07/20/2016A05561/justel), Justel consolidated text, saved from Chrome, text updated to 13 August 2026 | browser | 1,917,795 | `be3df1ef9b64951ad9def80529e8eb08e4fd4567a39bdbfbfb5e229e3ed479e7` |
| `walloon-lez-decree-2019` | [Justel](https://www.ejustice.just.fgov.be/eli/decreet/2019/01/17/2019200758/justel), Justel consolidated text, saved from Chrome, text updated to 16 September 2024 | browser | 47,827 | `7e1eff116eb045fc94186257aa78ddcdae8885361b0730c282787325762a373b` |
| `brussels-lez-decree-2018` | [Justel](https://www.ejustice.just.fgov.be/eli/besluit/2018/01/25/2018030279/justel), Justel consolidated text, saved from Chrome, text updated to 9 July 2026 | browser | 101,581 | `2305d759a8375bf80c80f980fcb68b40c577163e8bcd73330bf4162deb7674c7` |
| `flemish-lez-decree-2015` | [Codex open data, full document](https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1026220/VolledigDocument), JSON | fetch | 60,760 | `fe615328812dfe24457ed8ffb62111ba4cb8fec6dbd8cf2347a79008f6984f76` |
| `flemish-lez-government-decree-2016` | [Codex open data, full document](https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1026568/VolledigDocument), JSON | fetch | 52,730 | `17924cb5278dc97fcf25d5966e20f10464335702ab971aff6981b612b3adaad1` |
| `flemish-energy-decree-2010` | [Codex open data, full document](https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1019755/VolledigDocument), JSON. Despite the file id, this is the Flemish Government's *Energiebesluit* of 19 November 2010 (Gazette 8 December 2010, numac 2010035890), not the *Energiedecreet* of 8 May 2009, which holds the EPB declaration duties and is not copied | fetch | 4,599,495 | `64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a` |
| `vat-code-art-60` | [FisconetPlus](https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/a3bb9145-231a-407d-9502-b1a50db14299), article HTML from the JSON answer | fetch | 119,177 | `85a090d24d55868484f38f9645e0fd298d19ee8565b33e97e4caabcb70ed32d2` |
| `income-tax-code-art-315` | [FisconetPlus](https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/e1db746b-7884-46ca-b1a3-4554d2617568), article HTML from the JSON answer | fetch | 2,512 | `98aab22e9847d6f77a9540d97655d88a9ee02b1f92a74a43d7fa09f934099f08` |
| `vat-rates-table-a-xxxi` | [FisconetPlus](https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/8f627871-6578-4c8c-b940-90254775d040), article HTML from the JSON answer | fetch | 206,583 | `b9d3c3f658302d04692c7abd9d536d51bcc528fea49047e8d24ff19ed7af32c0` |
| `vat-rates-table-a-xxxvii` | [FisconetPlus](https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/7fbae3da-acd4-441f-abdf-1f5d0a2e50ea), article HTML from the JSON answer | fetch | 388,418 | `a6155bf1d627b571e1fc52f771605d5ac1ad367ef2eaa5364a3c585e8c40d74b` |
| `brussels-renovation-premiums-decree-2022` | [Justel](https://www.ejustice.just.fgov.be/eli/besluit/2022/03/31/2022031617/justel), Justel consolidated text, saved from Chrome | browser | 52,266 | `6cc8b62869217d132cecd62873420a77de2f548053f529121281b2701157d7b3` |
| `brussels-renovation-premiums-ministerial-decree-2022` | [Justel](https://www.ejustice.just.fgov.be/eli/besluit/2022/03/31/2022032301/justel), Justel consolidated text, saved from Chrome, text updated to 20 January 2023 | browser | 16,555 | `1bc4d0d318af55935c9c3db11f31dc09e6440daab1bc724b15211a64920bcd28` |
| `walloon-road-works-decree-2009` | [Wallex](https://wallex.wallonie.be/eli/loi-decret/2009/04/30/2009202577), consolidated text, French, HTML page | fetch | 181,989 | `95ff8cdfcbf863a5e355169fa4a37418ebaff69f666347419ff473bc2c2b899b` |
| `walloon-housing-premiums-decree-2019` | [Wallex](https://wallex.wallonie.be/eli/arrete/2019/04/04/2019203007), consolidated text, French, HTML page | fetch | 119,350 | `8ff571792c9365f9a93e07aafdd0f5f5e431a77a3017293eed5e10b7fc59b20e` |
| `civil-code-book-7-act-2026` | [Justel](https://www.ejustice.just.fgov.be/eli/wet/2026/07/22/2026005775/justel), act as published, HTML page | fetch | 206,344 | `95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66` |
| `civil-code-book-7-2026` | [Justel](https://www.ejustice.just.fgov.be/eli/wet/2026/07/22/2026A05775/justel), consolidated text, HTML page | fetch | 172,380 | `3d899d0309d564ec2ee30577772c965cc7ee513e70ab104fe95db29cc1c8756e` |
| `vat-rates-royal-decree-20-coordinated` | [FisconetPlus](https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/52d3e79e-132b-4ac6-8ce6-fb79b9634d59), coordinated text HTML from the JSON answer | fetch | 655,207 | `dba90345cee8e62a2883293b7b60717e2350df0f223450f5fd1d6badb201fbbc` |
| `flemish-energy-decree-2009` | [Codex open data, full document](https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1018092/VolledigDocument), JSON | fetch | 2,026,288 | `b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c` |
| `pc124-minimum-wages-2026` | [minimumlonen.be](https://www.minimumlonen.be/document.html?jcId=c206d961982d4ec6b997c7a485e0bf32&date=05%2F12%2F2026), wage scales on 5 December 2026, HTML page | fetch | 110,922 | `bf2f82f9346a3bb599aca5fa63af440b07eb5a3a49d2872a672ca2a763f1de16` |
| `cleaning-attendance-royal-decree-2024` | [Justel](https://www.ejustice.just.fgov.be/eli/besluit/2024/05/15/2024200512/justel), consolidated text, HTML page | fetch | 30,607 | `d728e36457f0f870f802ffbffc0634f0c1599808622f5fb6c2d8d0394f16eee0` |
| `threshold-royal-decree-2016-02-15` | [Justel](https://www.ejustice.just.fgov.be/eli/besluit/2016/02/15/2016022061/justel), consolidated text, HTML page | fetch | 14,325 | `47b5d4b99062bd676e21d1b3267ced76d2c631df6f1a1e2abe2f36fb28b5a7d6` |
| `vat-code-art-53` | [FisconetPlus](https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/773cb22d-053e-4d4d-ae1f-7ddadab87d78), article HTML from the JSON answer | fetch | 232,109 | `d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca` |
| `pc124-barema-a-2026-02-01` | [ABVV Algemene Centrale](https://www.accg.be/sites/default/files/kb_articles/019fada1-b8a4-48e3-98a5-c51a1bc67da2/nl/01.02.2026%20-Bar%C3%A8me%20A%20-mobilit%C3%A9%20transport.pdf), barema A from 1 February 2026, PDF; signatory union copy, amounts match the Bouwunie copy | fetch | 144,175 | `afcb34a54059475c675ea619a1ddb66807d31178b9f3888c022d2a768262b80d` |
| `pc124-barema-b-2026-02-01` | [ABVV Algemene Centrale](https://www.accg.be/sites/default/files/kb_articles/01a13938-d85b-4361-941d-ba663f5ea637/fr/BAREME%20B.pdf), barema B from 1 February 2026, PDF; signatory union copy, amounts match the Bouwunie copy | fetch | 270,382 | `80376395ef9dcf74d42bd4cd572330dcdd5b401d2805f83534dee64638eb7328` |
| `vat-royal-decree-3-art-11` | [FisconetPlus](https://www.minfin.fgov.be/myminfin-rest/fisconetPlus/public/document/550be805-7f38-46a9-a501-a91d0cb3cf64), royal decree no. 3, art. 11 (retention of documents on investment goods, under art. 60, para. 4 of the VAT Code), current version with history | fetch | 108,538 | `602b908235cc9ae33b25cce7c7194cca795c456f17f2c25964096efb95b24c44` |
| `limosa-royal-decree-2007-03-20` | [Justel](https://www.ejustice.just.fgov.be/eli/besluit/2007/03/20/2007022443/justel), consolidated; exemptions under art. 138 and the risk sectors (construction, cleaning, meat) defined for art. 137 and used by art. 155 of the Programme Act | fetch | 72,986 | `583ce7a2125a0384511ed572bd613f0f961b693b842edb75f3df394b619c9caa` |
| `brussels-lez-gazette-2022-07-11` | [Belgian Official Gazette](https://www.ejustice.just.fgov.be/mopdf/2022/07/11_1.pdf), 11 July 2022, PDF; the decree starts at PDF page 117, annex 1 (emission standard by first registration date) and annex 2 follow its signatures; the table text uses an embedded font, so read it on screen | fetch | 4,922,647 | `3483117977a423515e97247516897082621c1847019cc1bdcec7b07810ac3b9c` |
| `brussels-lez-decree-2024-03-14` | [Justel](https://www.ejustice.just.fgov.be/eli/besluit/2024/03/14/2024002730/justel), in force 5 April 2024; the last change to annex 1 | fetch | 20,637 | `deefea5e79e5dcc2bd50737c1e2ba04ac07679da62b87fc099438580408be85e` |
| `flemish-permit-government-decree-2015` | [Codex Vlaanderen](https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1026496/VolledigDocument), full consolidated document, JSON | fetch | 6,361,373 | `e59bf004a362ca1fc567824c31ea42270f7ce6cbdb717db23103cd11aaf2955e` |
| `pc124-cao-2022-05-12-basic-safety` | [FOD WASO](https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2022-010029.pdf), registry deposit 174204, PDF | fetch | 606,735 | `21089ddd45840b60e75e6f70581660376060f63e497b4ae203fc2257e83ee108` |
| `pc124-cao-2023-09-14-basic-safety` | [FOD WASO](https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2023-014162.pdf), registry deposit 183496, PDF | fetch | 145,040 | `89f30e7b1c7a47b78c814925be49395f13aaf18c639357ca012cfafec70d00be` |
| `pc124-cao-2026-03-19-safety-refresher` | [FOD WASO](https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2026-004236.pdf), registry deposit 199090, PDF; refresher every 10 years | fetch | 266,810 | `1b89caa90c16cf9520912900d704c3a108e15440cebd6a0470ea776880ec0f00` |
| `pc124-cao-2011-10-13-conditions` | [FOD WASO](https://public-search.werk.belgie.be/website-download-service/joint-work-convention/124/124-2011-008985.pdf), registry deposit 106851, PDF; no departure from pay twice a month | fetch | 2,960,163 | `b3d9be2263ecc37c4c0d8c31b06861c75a9e316175b534bc2ae71f07561a6602` |
## What the texts say

Read on 3 December 2026 from the copies above; sections added later give their own reading date. This records wording for the register; it is not legal advice, nothing here has been validated by a specialist, and it builds no rule.

### Article 30bis of the Act of 27 June 1969

- **Works covered** (§ 1): works in immovable property as listed for VAT (art. 20, § 2, of royal decree no. 1 of 29 December 1992) and the delivery of ready-mixed concrete, minus a list of agricultural and forestry activities; for §§ 7 to 9 also other works that need a prior notice under the Welfare Act. A principal, contractor and subcontractor are defined by who commits to whom "tegen een prijs".
- **Joint liability** (§ 3): a principal or contractor who engages a contractor or subcontractor with social debts when the contract is made is jointly liable for those debts, up to the total price of the works excluding VAT, and for debts arising during the works; limited to 65% when the tax liability is also applied. Not counted as a debtor: an employer who sent every declaration up to the second-last quarter and owes at most €2,500 (§ 3/1).
- **Withholding** (§ 4): on each payment to a contractor or subcontractor who has social debts at the time of payment, withhold 35% of the amount due excluding VAT and pay it to RSZ, at most the amount of the debts. Done correctly, it removes the joint liability. RSZ's public database is the evidence. From an invoice of €7,143 or more, the payer may ask for a certificate of the actual debt; without it within a month, 35% applies. No withholding for an employer not established in Belgium without Belgian social debts whose workers all hold a valid posting certificate.
- **Surcharge** (§ 5): not paying the withholding costs the same amount again; RSZ may reduce it to 20% or waive it.
- **Declaration of works** (§ 7): before the works start, the contractor engaged by the principal gives RSZ the information to assess the works and identify the principal and every subcontractor; a subcontractor who engages another must tell the contractor in writing first; start and end dates and withdrawn subcontractors are reported too. A builder-seller and a company doing such works for its own account count as contractor.
- **Penalty** (§ 8): 5% of the undeclared works excluding VAT, for the contractor and for a subcontractor who did not inform.
- **Thresholds** (§ 9): the King may limit §§ 7 and 8 to works above an amount without a subcontractor and above another amount with one subcontractor; never for the works of § 1, 1°, b), the other works that need a prior notice under the Welfare Act. The amounts themselves are not in the Act.
- **Private customers** (§ 10): the article does not apply to the principal who is a natural person ordering works only for private purposes. It names the principal, not the contractor: RSZ's [declaration of works FAQ](https://www.socialsecurity.be/site_nl/employer/applics/ddt/general/faq.htm) says the contractor still declares such works and marks the principal as a private person, who owes no withholding.
- **Future law:** Justel marks a version of art. 30bis amended by the Act of 26 December 2022, art. 49, with an entry into force still to be set.

### The tax withholding: Recovery Code, articles 53 to 59

Read on 4 December 2026 from the FisconetPlus copies above. Articles 402 to 408 of the Income Tax Code 1992 were repealed from 1 January 2020; these articles of the Code of 13 April 2019 replace them. FisconetPlus is FOD Financiën's own consolidation, not the Gazette.

- **Definitions** (art. 53, as amended by the Act of 20 December 2021, from 7 January 2022): the same works as art. 30bis § 1 (VAT works and ready-mixed concrete, minus 33 agricultural and forestry activities) and works the King adds; principal, contractor and subcontractor "tegen een prijs", a subcontractor at any stage, including one who puts workers at the disposal; "fiscale en niet-fiscale schulden" include unpaid joint-liability amounts and foreign tax claims under recovery assistance. Debts under a payment plan that is kept, and debts suspended in a judicial reorganisation, do not count.
- **Joint liability** (art. 54, last amended by art. 35 of the Act of 10 February 2026, in force 9 March 2026): a principal or contractor who engages a contractor or subcontractor with tax and non-tax debts when the contract is made is jointly liable for them, and for debts arising during the works, **limited to 35% of the total price excluding VAT**; not applied where the social joint liability of art. 30bis § 3 or 30ter § 2 has already been applied to the same party; cascading up the chain when a subcontractor does not pay within 30 days of a writ. What the 2026 amendment changed was not compared.
- **Withholding** (art. 55): on each payment of part or all of the price to a contractor or subcontractor with debts at the moment of payment, withhold **15%** of the amount due excluding VAT and pay it as the King sets, at most the debts at that moment. Done correctly at every payment, it removes the joint liability; otherwise amounts paid are deducted from it. FOD Financiën's public database is the evidence. From an invoice of **€7,143** or more the payer asks for a certificate of the debt; without it within a month, or when the debts exceed the withholding, 15% applies. **The certificate's validity is left to the King** and is not in the Code.
- **Partnerships** (art. 56): partners of a partnership without legal personality are jointly liable for its sums.
- **Use and refund** (art. 57): the amount paid goes to costs, interest, surcharges and fines, then the principal; the King sets the refund of any excess.
- **Private principals** (art. 58): arts. 54 and 55 do not apply to a natural person who orders the works for private purposes only.
- **Insolvency** (art. 59): arts. 54 to 58 still apply in a reorganisation, bankruptcy, assignment, garnishment, pledge or direct claim under art. 1798 of the old Civil Code.

**The royal decrees**, read on 4 December 2026:

- **Payment** (royal decree of 20 December 2019, art. 4): the tax withholding is paid to FOD Financiën's collection office **at the same moment as the payment to the contractor**, only by transfer to the office's account, stating the payer's company number, the invoice's amount and date and the contractor's name, with a copy of the invoices sent at the same time.
- **Certificate** (art. 5): the certificate of art. 55 § 5 is valid for **20 days** after it is issued.
- **Refund** (art. 6): once all its debts are paid, the contractor may ask for any excess back on FOD Financiën's form; it is refunded within two months, or the office says which debts it paid.
- **Fine** (royal decree executing the Income Tax Code 1992, art. 210, from 1 January 2020): the administrative fine of art. 393 of the Income Tax Code for a missed tax payment is reduced to an eighth, a quarter or a half for a first, second or third breach, when the contractor had no debts when the contract was made and, when the breach is found, either has none or the payer pays the withholding late on request. Arts. 207 to 209 of that decree, the older rules, were repealed from 1 January 2020.
- **The social side** is in the royal decree of 27 December 2007 already copied: art. 23 has the social withholding paid to RSZ's account **at the same moment as the payment**, marked "Art. 30bis", and the RSZ certificate valid for **20 days**; art. 24 has RSZ allocate it within ten working days to debts up to the previous quarter; art. 25 has an excess refunded within three months after the quarter of the request.

- **Fine** (Income Tax Code 1992, art. 393, from 1 January 2020): FOD Financiën's tax officials check the withholding; an amount not paid over is **doubled** and assessed as an administrative fine on the person who failed, reducible as the King sets (art. 210 above).
- **Works covered** (VAT royal decree no. 1, art. 20 § 2, current text from 1 January 2024): every work in immovable property in the sense of art. 19 § 2 of the VAT Code, and, where not already such work, delivering and fixing to a building parts of central heating or air conditioning, sanitary and electrical installations, bell, fire and burglar alarms and house phones, kitchen and bathroom cupboards, sinks and extractor hoods, and outside shutters; delivering and laying wall and floor coverings; fixing, repairing, maintaining and cleaning those goods; and making staff available for such works. Art. 30bis § 1 and art. 53 of the Recovery Code use this list.

**Guidance read the same day** (not law, but the authorities' own reading):

- **Circular 2024/C/88** (FOD Financiën) restates arts. 53 to 59 and adds: below €7,143 excluding VAT the 15% applies automatically; above, the certificate decides, and a certificate below 15% limits the withholding to the debt. The payment goes to the account of FOD Financiën's "inhoudingsplicht" service with a copy of the invoice. It names art. 207 of the decree executing the Income Tax Code for the fine reduction; FisconetPlus shows art. 207 repealed and the same rule in art. 210, so the circular's reference is out of date.
- **RSZ's withholding pages** list the legal bases: art. 30bis and 30ter of the Act of 27 June 1969 with their royal decrees, arts. 53 to 59 of the Recovery Code with their royal decrees, and **art. 15/1 of royal decree no. 38 of 27 July 1967** for debts to the self-employed social insurance funds (RSVZ), which applies only to works in immovable property (Act of 22 December 2023). The social part is 35% (RSZ or the funds PDOK/FBZB) and 15% (RSVZ); all social parts are paid to RSZ's one account "Retenue Sociale Inhoudingen". The **50% cap** is how RSZ publishes the status: the RSVZ 15% is hidden ("neutralised") while the total would exceed 50%, and the debt stays owed. RSZ says the law provides no limiting certificate for the RSVZ part.

**The RSVZ part: royal decree no. 38 of 27 July 1967, art. 15/1**, read on 4 December 2026 from the consolidated Justel PDF the project owner saved (in force from 1 July 2024, last amended from 11 June 2026):

- **Works and parties** (§ 1): the works of art. 30bis § 1, 1°, a) of the Act of 27 June 1969 only, so not the other works needing a prior notice; principal, contractor and subcontractor defined as in art. 30bis.
- **Social debts** (§ 1, 5°): social contributions due with their surcharges and fines under the decree, amounts owed as jointly liable partner, and a company's annual flat-rate contribution. **Not counted:** a total up to **€558.55**, a base amount tied to the index of art. 14 § 1 and adjusted each 1 January (the minister gave it as €2,500 in 2023; the King may raise the base to €5,000), amounts not yet due, amounts under a payment plan that is kept, and amounts "voor zover er in hoofde van de schuldenaar reeds een schuld bestaat zoals bedoeld in de artikelen 30bis of 30ter [...] en zoals bedoeld in artikel 55" of the Recovery Code.
- **Publication** (§§ 2 to 5): RSVZ keeps the database, may use the declarations of works to find contractors, and keeps the data at most five years; a contractor is notified by registered letter and published as a debtor only if it neither pays nor agrees a payment plan within 15 calendar days; the public database is the evidence.
- **Withholding** (§ 6): on each payment of part or all of the price to a contractor or subcontractor shown with social debts at the moment of payment, withhold **15%** of the amount due excluding VAT and pay it as the King sets. The article gives no limiting certificate and no cap at the debts.
- **Private principals and insolvency** (§§ 7 and 8): as in the other two regimes.
- **Fine** (art. 17bis § 1quinquies): the amount that should have been paid, at most **€2,232.14** per breach, again a base amount indexed each 1 January (the minister gave it as €10,000 in 2023; VLAIO's guidance gives €10,578.23 for 2026); reducible to 40% for mitigating circumstances (§ 2); a repeat within a year may cost double the amount (§ 2/1).

**Parliamentary documents** (Chamber, DOC 55 3697/010, the committee report of 14 December 2023, and 3697/016, the text adopted by the committees on 18 December 2023, both supplied by the project owner): the adopted art. 65 matches the consolidated art. 15/1 word for word, in French "et telle que visée à l'article 55" too. The minister presented the measure as 15% of the invoice paid to RSVZ when the invoicing company has social debts above €2,500, for construction and cleaning, where almost 75% of unpaid self-employed contributions are recorded, for professionals only, not private persons or co-ownership managers. In the debate a member read the exclusion as: a subcontractor already under the RSZ **and** tax withholding is not subject to the new one; the minister did not comment on that point. The current indexed amounts were not read from an official source.

**RSVZ's own page** (guidance, fetched the same day, the copy `rsvz-withholding`) adds what the article does not:

- **Start:** the withholding applies **from 30 October 2026**, introduced in phases by the size of the combined debt, largest debts first. The article's Justel version date of 1 July 2024 is therefore not the day principals had to start withholding. The text that sets 30 October 2026 and the phases was not read.
- **Threshold for 2026:** debts up to **€2,647.00** (reference year 2026, indexed each year) do not count.
- **Fine:** 15% of the invoice total, capped at **€10,578.23** for 2026, indexed each year; a fine can itself turn the principal red on Check Inhoudingsplicht.
- **The exclusion means both:** a company is not shown with self-employed debts if it is already shown with debts at RSZ **and** with tax debts at FOD Financiën. The 50% scenario (35% plus 15%) "implies there are no tax debts", and the total withheld across all regimes can never exceed 50% of the invoice excluding VAT.
- **Status and payment:** there is no separate status; checkinhoudingsplicht.be shows the percentage to withhold under "Sociale Zekerheid" and gives the structured reference for the payment, which goes to RSVZ. A red status is valid only at the moment it is consulted; a green or grey status is valid until the next monthly update (the Friday after the last Thursday of the month), unless the obligation ends sooner. Cleaning is named alongside construction. A secured web service, Billretainment, checks many companies at once and prepares the payments.

**The 50% cap** is not stated anywhere. It follows from the last exclusion in § 1, 5°: the self-employed debts do not count where the contractor already has a debt under art. 30bis or 30ter **and** under art. 55, so the RSVZ 15% drops out exactly when 35% and 15% already apply, which is what RSZ's publication shows. RSVZ's page reads it as "both" (see above); that is the administration's reading, not a court's.

**Read later the same day:** the royal decree of 17 July 2024 on paying, assigning and refunding the RSVZ part, and arts. 65 to 78 of the Programme Act of 22 December 2023 (see [RSVZ withholding](#rsvz-withholding-art-151-of-royal-decree-no-38)). The payment goes to RSVZ, not to RSZ's account as RSZ's page suggests. **Still not found:** the text that sets the start on 30 October 2026 and the phases, which only RSVZ's page states. Cleaning needs no separate text (same section). Partial payments are covered ("een deel of het geheel van de prijs"); advances and credit notes are not addressed in any text or guidance read.

### The declaration threshold

Royal decree of 27 December 2007, in the consolidated Justel text that includes the amendments published up to 12 February 2026, in force from 1 January 2008:

- **Art. 30, § 1** (replaced from 1 November 2013 and amended from 1 January 2014): the contractor, or whoever counts as one, sends the information of art. 30bis, § 7, electronically in the form RSZ sets, and receives an identification number.
- **Art. 30, § 2:** the end of the works is the day the contractor's and subcontractors' presence on the site is no longer justified because the works are finished, their equipment and workers have left and the site is cleaned up. A subcontractor's start is its first physical presence on the site to perform its contract with the contractor; its end follows the same test.
- **Art. 31**, as amended by the royal decree of 21 December 2013, art. 3, in force 1 January 2014: "Voormeld artikel 30bis, § 7, is niet van toepassing op de aannemers die geen beroep doen op een onderaannemer, voor de werken waarvoor het totaal bedrag, exclusief de belasting over de toegevoegde waarde, die aan hen zijn toevertrouwd, lager is dan 30.000,00 EUR. Artikel 30bis, § 7 is ook niet van toepassing op aannemers die een beroep doen op één enkel onderaannemer voor de hen toevertrouwde werkzaamheden waarvan het totale bedrag zonder belasting op de toegevoegde waarde lager is dan 5.000,00 EUR."

Read with art. 30bis, §§ 7, 9 and 10, of the Act:

| Works entrusted to the contractor, excl. VAT | No subcontractor | One subcontractor | Two or more |
|---|---|---|---|
| below €5,000 | not required | not required | required |
| €5,000 to below €30,000 | not required | required | required |
| €30,000 or more | required | required | required |

"Lager is dan" means an amount of exactly €30,000 or €5,000 must be declared. The exemptions never apply to the works of § 1, 1°, b), that need a prior notice under the Welfare Act (art. 30bis, § 9, third paragraph); whether works of § 1, 1°, a), that also need one lose them is not said. And art. 30bis does not apply to a private person ordering works only for private purposes (§ 10). What counts as "one subcontractor" across a whole chain, as opposed to the contractor's direct subcontractors, is not defined in these texts; RSZ's own table counts subcontractors on the contract.

The first publication of 2007, also saved, had a single exemption below €25,000 without a subcontractor; it decides nothing after 31 December 2013.

### The prior notice for construction sites

Royal decree of 25 January 2001 on temporary or mobile construction sites, in the consolidated Justel text with the amendments published up to 14 April 2023. It is not part of the Welfare at Work Code.

- **Scope** (art. 2): sites where excavation, earthworks, foundations, hydraulic works, roadworks, utility lines, construction, assembly of prefabricated elements, fitting-out, conversion, renovation, repair, dismantling, demolition, maintenance, painting, cleaning, remediation or the finishing of these works are done. Not covered: drilling and extraction, the assembly of installations (with exceptions), and works by one single contractor in an establishment where the principal employs workers, although the prior notice of section VI still applies to those.
- **Who and when** (arts. 44 to 46): on every such site, with one or more contractors, the execution management (*bouwdirectie belast met de uitvoering*) gives a prior notice before the site opens, at least 15 calendar days before the works start, to the labour safety inspector, with at least the data of annex II. A copy is posted on the site at least 10 calendar days before. With several execution managements, the one that starts first gives it.
- **Which sites** (art. 45):
  - a site with one or more of the activities of art. 26, § 1, lasting more than five working days in total: risk of burial, sinking or falling (trenches or pits deeper than 1.20 m, work near quicksand or silt, a fall of 5 m or more), particular chemical or biological agents, ionising radiation with controlled zones, high-voltage lines or pipes at 15 bar or more, drowning, underground and tunnel works, diving, overpressure, explosives, and the assembly or dismantling of heavy prefabricated elements;
  - a site whose expected size is that of art. 26, § 2: more than 30 working days with more than 20 workers at the same time at some moment, or more than 500 man-days. Related works under one continuous contract or package count as one site.
- **Urgent works** (art. 47): when the works are unforeseen and urgent, or the time between the order and the start does not allow 15 days, a communication with the same data replaces it, at the latest on the day the works start.
- **The link with the declaration of works.** Art. 30bis, § 1, 1°, b), of the Act of 27 June 1969 adds to §§ 7 to 9 "de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte" under the Welfare Act, and § 9 keeps the exemptions away from those works. The decree speaks of a *voorafgaande kennisgeving*; the Act of a *voorafgaande aangifte*. Read literally, b) covers works not already in a), so construction works that need a prior notice may keep the exemption below €30,000 and €5,000. Flie's rule assumes the opposite, which can only say "required" more often; a specialist has to settle it.
- **Welfare Act, art. 6ter** (read on 5 December 2026, in force 1 January 2014): the works of art. 30bis are the subject of a *voorafgaande aangifte*, made under art. 30bis and its decrees, and "De Koning kan eveneens bepalen in welke gevallen de aangifte met het oog op de veiligheid en gezondheid van de werknemers vereist is". Art. 30 of the royal decree of 27 December 2007 refers to the decrees executing art. 6ter. So the "other works" of art. 30bis, § 1, 1°, b), may be the cases a decree under art. 6ter names, not the sites that need a prior notice under art. 45 of the 2001 decree. No such decree was among the texts read ([Q-98f06965-9fd5-424c-9d6c-6769fd087803](open-questions-details.md#q-98f06965-9fd5-424c-9d6c-6769fd087803)).

### The ban on passing on a whole subcontract

Act of 15 May 2024, chapter 11:

- **Art. 145–146:** applies to construction works as defined in art. 30bis, § 1, 1°, a), meat processing and removals. The *aannemer* is whoever commits directly to the principal; a subcontractor is whoever commits, at any stage, to the contractor or to an intermediate contractor.
- **Art. 147:** "Het is verboden voor een onderaannemer om het geheel van de uitvoering van de overeenkomst die hij gesloten heeft met zijn eigen medecontractant, in onderaanneming te geven. Het is eveneens verboden voor een onderaannemer om alleen de coördinatie van de uitvoering van de overeenkomst te behouden." The contractor engaged by the principal is not a subcontractor and is not covered.
- **Art. 148:** a limit of three subcontracting levels applies to removals only, not construction.
- **Art. 178:** inserts art. 184/1/5 in the Social Penal Code, a level 4 sanction for a subcontractor who breaks art. 147. Arts. 176 and 177 add the same for public procurement and concessions under their own decrees.
- **Art. 179:** sections 2 to 4 (arts. 145 to 148) and art. 178 enter into force on a date set by the King and at the latest on 1 January 2025. Justel's consolidated Social Penal Code gives art. 184/1/5 "Inwerkingtreding : 01-01-2025"; the royal decree of 7 January 2025, art. 1 (`royal-decree-2025-01-07`), sets that date.

### Sanctions in the Social Penal Code

Read on 4 December 2026 in Justel's consolidated PDF (amendments published to 1 June 2026). Flie states what is at stake in plain words and never computes a fine ([advise, never block](decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681)).

- **Levels** (art. 101, as replaced by the Act of 16 March 2026 from 1 September 2026): level 1 is an administrative fine of €80 to €800; level 2 a criminal fine of €400 to €4,000 or an administrative fine of €200 to €2,000 (or probation, community service, or a fine based on the gain); level 3 a criminal fine of €1,600 to €16,000 or an administrative fine of €800 to €8,000 (same alternatives); level 4 prison of six months to three years, electronic monitoring, probation or community service, a criminal fine of €4,800 to €56,000, or an administrative fine of €2,400 to €28,000. Fines are raised by the surcharges (*opdeciemen*, art. 102), may be multiplied by the number of persons concerned up to a hundred times the maximum (art. 103), and for a legal person a level 4 fine is computed per month of the prison term (art. 101/1).
- **The worker's own registration** (art. 132/1): level 1 for a person on a covered site who does not register immediately. Today's text says "dagelijks"; the version Justel marks as future law, from the Programme Act of 30 May 2026, art. 130, in force on **1 January 2027**, says "bij elke aankomst en elk vertrek".
- **The employer's and the chain's duties** (art. 132, first paragraph, 9° to 11°, in force since 1 May 2016): level 3 for the party in charge of execution, a contractor or subcontractor, or an employer who breaks articles 31ter, 31quater, 31quinquies or 31sexies, § 2 of the Welfare Act, the fine multiplied by the number of persons concerned; level 4 if a worker suffers harm to health or a work accident. The article still cites art. 31sexies, § 3, which the Programme Act repeals from 1 January 2027; the consolidation does not yet show an amendment to art. 132.
- **The subcontracting ban** (art. 184/1/5, in force 1 January 2025): level 4 for a subcontractor who subcontracts the whole of its contract or keeps only the coordination; a second paragraph concerns removals only.
- **Well-being** (read on 5 December 2026): level 3 for an employer who breaks the Welfare Act or its decrees, which covers the Codex and the royal decree of 25 January 2001, and level 4 after harm to health or an accident (art. 127). Level 3 also for breaking the cooperation duties on a shared workplace (art. 129), the duties towards outside companies and agency workers (art. 130), the principal's and the design coordinator's duties (art. 131), and the duties on temporary or mobile sites of the principal, the managements, contractors, subcontractors, the self-employed and the execution coordinator, including the safety clause in contracts under art. 29 (art. 132, 1° to 8° and 12°), level 4 after harm or an accident.
- **Accident declaration** (art. 223, § 1, 3°): not declaring an accident to the insurer in the manner and within the terms the King sets is level 3 since 1 July 2024, and level 4 when intentional from 1 September 2026; the fine is multiplied by the number of workers concerned.

### E-invoicing

Act of 6 February 2024, art. 3, inserting art. 53, § 2bis, in the VAT Code, in force 1 January 2026 (art. 6): a taxable person established in Belgium issues a structured electronic invoice for supplies that are not exempt under art. 44 to a customer identified for VAT in Belgium, also for advance payments. Excluded as issuers: taxable persons under the small-business exemption (art. 56) and bankrupt taxpayers for the bankrupt activity. The format follows the King's standards, or another one by agreement that meets the European standard; a correcting document uses the same format as the invoice; the recipient must be able to receive it. The Act of 10 February 2026, art. 4, in force on its publication on 20 February 2026 (art. 22; corrected on 5 December 2026, earlier versions of this page said 2 March 2026), narrows the customers covered (removes the reference to identification under art. 50, § 1, 3°) and refers to the European standard and its syntaxes under Directive 2014/55/EU, and adds that no structured invoice is required when the recipient is technically unable to receive one, in which case an ordinary invoice under § 2 is still issued; art. 6, in force 2 March 2026 under the general rule, repeals the second paragraph of art. 6 of the 2024 Act.

### Late payment

Act of 2 August 2002, as updated on Justel to 1 June 2022:

- **Art. 4:** between companies, without an agreed date payment is due within 30 calendar days after the day following receipt of the invoice, or of the goods or services when the invoice date is uncertain or came first. An agreed term may not exceed 60 calendar days; a longer clause is deemed unwritten, unless the King allows a longer term for a sector. A contractual acceptance or verification period counts within the payment term, and the parties may not set the invoice receipt date by contract.
- **Art. 5:** a late amount bears interest from the next day without notice, at the reference rate plus eight percentage points, rounded up to the next half point, unless agreed otherwise within art. 7, or the debtor proves the delay is not their fault.


### RSVZ withholding (art. 15/1 of royal decree no. 38)

Read on 4 December 2026 from `programme-act-2023-12-22` and `royal-decree-2024-07-17`.

- **Start:** inserted by art. 65 of the Programme Act of 22 December 2023, in force 1 July 2024 (art. 77: a date set by the King, at the latest 1 July 2024); § 4 replaced by art. 142 of the Programme Act of 30 May 2026, in force 11 June 2026. No royal decree setting 30 October 2026 was found on Justel; that date is unknown.
- **Payment** (art. 53bis/2 RD 19 December 1967): the withheld amount is paid at the same time as the payment to the contractor, only by transfer to RSVZ, with the contractor's enterprise number, the invoice date, number and amount excluding VAT, and a copy of the invoice.
- **Assignment** (art. 53bis/3): RSVZ passes the amount to the social insurance fund or funds, pro rata when short, within 10 working days, 20 when it asks for more information.
- **Refund** (art. 53bis/4): RSVZ notifies an unused excess within two months; it is refunded within two months of a request on RSVZ's form, not while a judicial, criminal or inspection procedure runs.
- **Cleaning:** the report to the King names construction and cleaning. Art. 15/1 refers to the works of art. 30bis, § 1, which follow art. 20, § 2, of VAT royal decree no. 1, and that list includes cleaning buildings. No separate text was found.
- **50% combined cap:** no royal decree sets it. Art. 15/1 delegates to the King only the payment and refund rules, a higher debt threshold (up to €5,000) and other sectors; Justel lists the royal decree of 17 July 2024 as its only executing decree, and that decree has no cap. The cap comes from the act itself: the last exclusion in § 1, 5°, inserted by art. 65 of the Programme Act of 22 December 2023 (`programme-act-2023-12-22`), as explained under "The 50% cap" above.
- **FOD Financiën summary** (`fod-withholding-summary`): covers construction including ready-mixed concrete, security services and the meat sector; points to checkinhoudingsplicht.be. It says nothing on advance payments or credit notes.
- **FOD Financiën construction page** (`fod-withholding-construction`): works as in art. 20, § 2, VAT royal decree no. 1, which includes cleaning, plus ready-mixed concrete, minus a list of agricultural and forestry activities; a private client is not covered. Joint liability for tax debts up to 35% of the price excluding VAT, not applied when art. 30bis, § 3, liability already applies, nor when withholding was done correctly. Subsidiary chain liability when the debtor does not pay within 30 days of a writ. Also silent on advance payments, credit notes and a 50% cap.

### PC 124 rest days, travel and wage scales

- Rest days: blue-collar workers in PC 124 get 6 rest days a year on top of those under royal decree no. 213 (`pc124-cao-2022-02-10-rest-days`, art. 2). Work on them is banned with exceptions and gives catch-up rest (arts. 3-4). Constructiv pays the allowance (art. 5).
- 2026 (`pc124-cao-2025-10-28-rest-days-2026`): regime A (Flemish Region and German-speaking municipalities) 7-8 April and 28-31 December; regime B (Walloon Region) 29-30 April and 28-31 December. Brussels companies choose a regime; a company may switch under art. 2/1.
- 2027 (`pc124-cao-2026-07-02-rest-days`, art. 3): regime A 30-31 March, regime B 4-5 May, both 28-31 December 2027. 2028 (art. 6), one list for all: 31 October, 2 and 3 November, 27, 28 and 29 December 2028. The agreement runs from 1 November 2026 to 31 December 2028 (art. 19). Corrected on 5 December 2026: earlier versions of this page said it set no 2028 dates.
- The building holiday (bouwverlof) is not a collective agreement in the FOD WASO register; no source holds its dates.
- Travel costs: `pc124-cao-2019-09-30-travel`, amended 2023 and 2026. Wage scales: `pc124-cao-2014-06-12-wage-scales`, amended 19 March 2026; the indexed hourly amounts are not in these texts. Bad-weather and loyalty stamps: `pc124-cao-2019-02-14-stamps`.

### Joint liability up the chain (Act of 27 June 1969)

Read on 5 December 2026 from `social-security-act-1969` (text to 2 July 2026) and `rsz-royal-decree-1969` (text to 17 July 2026). This adds to [article 30bis](#article-30bis-of-the-act-of-27-june-1969) above.

- **Not a debtor in construction** (art. 30bis, § 3/1): for an employer in the construction joint committee (PC 124), the condition of owing at most €2,500 is replaced by having paid the advances of art. 34bis of the royal decree of 28 November 1969. Towards the construction fund, a PC 124 employer is not a debtor when its wage data up to the second-last quarter are available and it owes at most €70 for the loyalty and bad-weather stamps.
- **Up the chain** (§ 3/2): when a subcontractor does not pay what is claimed from it under joint liability, the contractor that hired it is liable first; then, each time 30 days after a registered notice pass without payment, every earlier contractor in turn, and the principal last.
- **Who may consult RSZ's database** (art. 12, § 4, future law from 1 January 2027): only a party that can be held jointly liable, about a company it has or considers a contract with; each consultation must be justifiable; RSZ keeps the login data for five years; a private person ordering for private purposes may not consult.
- **Missing Dimona** (art. 22quater): a solidarity contribution of at least €2,500, indexed, per worker found without a Dimona.
- **Limitation** (art. 42): RSZ's claims lapse after three years, ten after fraud or false or deliberately incomplete declarations. This is RSZ's limitation, not how long a company keeps its records.
- **Future law** (Programme Act of 26 December 2022, art. 49, date still to be set by the King): the declaration-of-works thresholds will not apply to cleaning and maintenance.

### Limosa (Programme Act (I) of 27 December 2006)

Read on 5 December 2026 from `programme-act-2006-12-27` (Justel, text to 4 June 2024).

- **Before work** (art. 139): the foreign employer declares a posted worker to RSZ before the work starts and receives a receipt; a longer posting is declared again before the declared end.
- **The user's own report** (art. 141): the company where or for which a posted worker works, directly or through subcontracting, reports to RSZ, electronically and before the worker starts, the identity of each posted worker who cannot show the receipt. The King may exempt persons; that decree was not read.
- **Self-employed** (arts. 153 and 155): the same for posted self-employed persons in risk sectors set by royal decree, reported to RSVZ. The risk sectors (construction, meat, cleaning) and the exempted categories are in the royal decree of 20 March 2007 (`limosa-royal-decree-2007-03-20`).

### Posting conditions (Act of 5 March 2002)

Read on 5 December 2026 from `posting-act-2002` (text to 11 July 2022). These are the foreign employer's duties.

- **Belgian conditions** (art. 5): criminally sanctioned rules and generally binding collective agreements apply from the first day; after 12 months of actual posting nearly all Belgian conditions apply, after 18 months with a motivated notice. A replacement doing the same task at the same place adds to the count.
- **Documents** (arts. 7/1 and 7/2): the contract, time records of each working day and proof of pay, on request, translated, for one year after the posting; a liaison person named before the posting starts.

### A1 certificates (Regulations 883/2004 and 987/2009)

Read on 5 December 2026 from `regulation-883-2004` (consolidated to 31 July 2019) and `regulation-987-2009` (as published in 2009; later amendments not in the copy).

- **Who stays insured at home** (883/2004, art. 12): a posted worker for up to 24 months of foreseen work, not sent to replace another posted person; a self-employed person doing similar work, up to 24 months.
- **Notice and statement** (987/2009, arts. 15 and 19): the employer informs the home institution, if possible beforehand; on request the institution states which legislation applies and until when. Such a document binds the other states' institutions until withdrawn (art. 5).

### Dimona (royal decree of 5 November 2002)

Read on 5 December 2026 from `dimona-royal-decree-2002` (text to 31 March 2022). The start is declared at the latest when the worker starts; the end at the latest on the first working day after it (arts. 8 and 9). For an agency worker the agency gives the user's number and the assignment dates (art. 6).

### Lending workers and agency work (Act of 24 July 1987)

Read on 5 December 2026 from `temporary-work-act-1987` (text to 1 June 2026).

- **Instructions to another company's workers** (art. 31): forbidden as exercising the employer's authority, except well-being duties and instructions listed expressly and in detail in a written contract between the two companies. In breach, the user and the workers are deemed bound by an open-ended contract, and both companies are jointly liable for pay and contributions.
- **Lending own workers** (art. 32): with prior permission, or without it in two narrow cases (cooperation within one economic and financial entity, short specialised tasks) with a notice by the user at least 24 hours before; a signed writing before the lending starts.
- **Agency workers** (arts. 1 and 19): not to replace a worker on temporary unemployment for bad weather or economic reasons; the user applies working time and work rules.

### Third-country nationals in the chain (Act of 30 April 1999, Flemish version)

Read on 5 December 2026 from `foreign-workers-act-1999` (text to 9 July 2026). The federal text is repealed except for au pairs; regional versions remain. Flemish art. 12/4, from 1 January 2025: a contractor is punished for its direct subcontractor's employment of illegally staying third-country nationals unless it holds a written statement from that subcontractor and had it provide the data the Flemish Government lists (the list was not read). The data are kept at most ten years after the subcontract ends. Indirect subcontractors and the principal are liable only with prior knowledge (art. 12/7). Justel marks a future version that adds the principal; which version applies today was not established.

### Contractor recognition (Act of 20 March 1991)

Read on 5 December 2026 from `contractor-recognition-act-1991` (text to 6 October 2017). Recognition per category and class is needed for public works and for works at least 25% subsidised by public bodies, above an amount set by a royal decree that was not read (arts. 2 and 3); temporary partnerships qualify through a recognised partner (art. 8).

### Cleaning presence registration (Programme Act of 26 December 2022)

Read on 5 December 2026 from `programme-act-2022-12-26` (text to 1 April 2026).

- **What is covered** (art. 22, 2°): cleaning and maintenance that is work in immovable property and subject to the declaration of works, whatever the company's joint committee.
- **Start** (art. 48): "Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024." The decree setting the date was not read. Flie's cleaning rule uses 1 September 2024. An official deliberation of the Information Security Committee (no. 14/056, as amended on 5 November 2024) names the royal decree of 15 May 2024 executing arts. 24, 25, 31 and 37 of this Act, and a secondary source puts it in the Gazette of 3 June 2024; the decree itself is not read, so the instrument is identified but not yet recorded ([analysis](open-questions-analysis-2026-12-05.md#the-start-of-the-cleaning-registration), [Q-89d39355-56ff-4e16-8cec-2414df53de89](open-questions-details.md#q-89d39355-56ff-4e16-8cec-2414df53de89)).
- **Who registers what** (art. 38): each worker the start, end and breaks; since 11 April 2026 (Act of 16 March 2026, art. 60), employers and contractors working on site themselves register their arrival and departure.
- **Agency workers** (art. 39): the user bears the employer's duties.

### Social documents and work rules

Read on 5 December 2026 from `social-documents-royal-decree-5-1978`, `social-documents-royal-decree-1980` and `work-rules-act-1965`.

- **Staff registers** (royal decree of 8 August 1980, arts. 3 and 11): an employer that makes Dimona declarations keeps no general staff register; the special staff register is not needed for construction works under art. 1 of the Act of 6 April 1960 (not read).
- **Individual account** (arts. 21 and 25): a copy to the worker after the year and after the contract ends; kept five years.
- **Work rules** (Act of 8 April 1965, arts. 6 and 15): state working hours and collective holiday dates; a copy is kept at every place where the employer employs workers.

### PC 124 travel and mobility amounts (collective agreements of 2019, 2023 and 2026)

Read on 5 December 2026 from `pc124-cao-2019-09-30-travel`, `pc124-cao-2023-06-26-travel` and `pc124-cao-2026-02-05-travel`.

- **Mobility allowance** per worker and day on all km when the total daily distance is at least 10 km (2019, art. 5). Rates per km by total daily distance: passengers and other own means from €0.0619 (0–59 km) to €0.0868 (260 km and more), not amended in these copies (§ 3); a driver alone at the employer's request from €0.1000 to €0.1261, from 1 September 2023 (§ 4); a driver carrying staff outside working hours €0.1316, or €0.1579 once a royal decree raises the RSZ ceiling, which was not checked (§ 5). Train €0.0870 per km.
- **Bicycle:** €0.32 per km, or the amount of national collective agreement 164 if higher, from 1 October 2026.
- **Monthly detail** of the km per day and the amount, with the pay slip, unless waived (2019, art. 9).
- **Mobility day:** one paid day after 28,500 km in a calendar year from 1 January 2026 (30,000 from 1 September 2023), taken by 31 March of the next year (art. 10).
- **Not found:** any 2026 amount for the distance bands or the train rate, the refund scales "barema A" and "barema B", and whether any amount is indexed by another text.

### PC 124 working time and wages (royal decree no. 213 and the wage-scales agreements)

Read on 5 December 2026 from `royal-decree-213-1983`, `pc124-cao-2014-06-12-wage-scales`, `pc124-cao-2026-03-19-wage-scales` and `pc124-cao-2022-02-10-rest-days`.

- **Extra hours** (royal decree no. 213, art. 7, § 1): up to 180 hours a year above the Labour Act's limits in summer or intense activity, at most 1h30 a day; the worker chooses catch-up rest or a 20% premium, catch-up rest by default within 12 months.
- **Saturday** (art. 7, § 2): up to 96 hours a year for listed kinds of work, voluntary, 50% premium, in a written agreement kept on the site.
- **Travel between sites** on the employer's order is paid as working time (wage-scales agreement, art. 8).
- **Wages:** the hourly minimums are set for 1 July 2014 and indexed each quarter; the current amounts are not in these texts.
- **Rest days:** work on them only in listed cases, with catch-up rest (2022 agreement, arts. 3 and 4).

### Working time, public holidays and pay timing (Labour Act of 16 March 1971 and related acts)

Read on 5 December 2026 from `labour-act-1971` (text to 1 June 2026), `public-holidays-act-1974`, `wage-protection-act-1965` and `employment-contracts-act-1978`.

- **Limits** (Labour Act): 8 hours a day and 40 a week (art. 19); never more than 11 a day or 50 a week except for accidents and urgent repairs (art. 27); overtime pay at least 50% more, 100% on Sundays and public holidays (art. 29); voluntary overtime on the worker's written request (art. 25bis).
- **Rest:** 11 consecutive hours a day (art. 38ter); a break after 6 hours (art. 38quater); night work is 20:00 to 06:00 (art. 35).
- **Public holidays:** a holiday on a Sunday or a usual day off is replaced by a working day (Public Holidays Act, art. 6). Employers post a signed, dated notice with the replacement days before 15 December each year (art. 13). Work on a holiday gives catch-up rest within six weeks (art. 11).
- **Pay timing:** wages other than those of *bedienden* are paid at least twice a month, at most 16 days apart; an advance close to the net wage with one final monthly payment also complies; a joint-committee decision made binding may depart from it (Wage Protection Act, art. 9). Extra hours taken as catch-up rest are paid when the rest is granted (royal decree no. 213, art. 7).
- **Weather** (Employment Contracts Act): bad weather suspends the contract only when work is impossible and the worker was told not to come (art. 50); a worker who cannot start or continue for a cause beyond their control keeps the day's pay (art. 27); suspension only once all full catch-up rest days owed are granted (art. 51bis).

### Annual holidays (coordinated laws of 28 June 1971)

Read on 5 December 2026 from `annual-holidays-laws-1971` and `annual-holidays-royal-decree-1967`. Blue-collar holiday pay is paid by a holiday fund, not the employer (laws, art. 12). Catch-up rest days in construction count as worked days (royal decree, art. 36). Public holidays and rest days imposed by working-time rules are not holiday days (art. 68). A joint committee may set collective holiday dates (art. 63); the PC 124 building-holiday decision was not found.

### Housing contracts and ten-year insurance (Breyne Act, Civil Code, Act of 31 May 2017)

Read on 5 December 2026 from `breyne-act-1971` (text to 21 March 2024), `civil-code-1804-contracts-part` (text to 28 May 2024) and `ten-year-liability-insurance-act-2017` (text to 21 March 2024). Justel lists a Law of 22 July 2026 (Gazette 23 September 2026) that amends Civil Code arts. 1787 to 1799, Breyne arts. 5 and 6 and the insurance Act's arts. 3 and 7. None of these copies includes it, so what follows may be out of date ([Q-ffecc6f5-561d-4cf0-9a89-9155f2253d13](open-questions-details.md#q-ffecc6f5-561d-4cf0-9a89-9155f2253d13)).

- **Breyne Act scope** (art. 1): contracts to build or supply a dwelling where the client pays before completion; renovation too above a minimum price set by a royal decree that was not read.
- **Contract content** (art. 7): among others the land owner, the permit, a precise description with plans and specifications, the total price and payment method with the revision clause, start date, term and delay compensation, how acceptance happens, and the nullity right in a separate bold paragraph.
- **Payments** (art. 10): a deposit of at most 5%; partial payments never above the value of the works done. Final acceptance at least one year after provisional (art. 9).
- **Fines** (art. 14/6, from 31 March 2024): up to €10,000 or 4% of turnover, and up to €50,000 or 6% for arts. 10 and 12.
- **Civil Code:** ten-year liability for a building that perishes through a construction defect (art. 1792); no price increase on a fixed-price contract without written consent (art. 1793); a subcontractor's direct claim against the principal (art. 1798).
- **Ten-year insurance** (in force 1 July 2018): for works on dwellings that need an architect (art. 2). Every contractual document names the insurer, its enterprise number and the policy number (art. 12, § 1/1); a certificate goes to the owner and the architect before work starts and can be shown on site (art. 12, §§ 1 and 3). Fine €26 to €10,000 (art. 14, § 5).

### VAT rates and reverse charge in construction (royal decrees no. 20 and no. 1)

Read on 5 December 2026 from `vat-rates-table-a-xxxi` (text from 29 July 2025), `vat-rates-table-a-xxxvii` (text from 2 March 2026) and `vat-royal-decree-1-art-20`. `vat-rates-royal-decree-20-1970` holds no article text, so the reduced rate's percentage was not read.

- **Renovation of a private home** (rubric XXXI): renovation, repair or maintenance, not cleaning, of a dwelling first occupied at least ten years before the first invoice, used mainly as a private home, invoiced to an end consumer. Since 1 January 2022 the invoice and its copy carry a fixed statement instead of an attestation; the customer who does not contest in writing within a month is deemed to confirm the facts. Never at the reduced rate: gardens, fences, pools and saunas, and since 29 July 2025 the fossil-fuel-specific parts of central heating.
- **Demolition and rebuilding** (rubric XXXVII): the owner sends a declaration to FOD Financiën before VAT is due and gives the contractor a copy; the invoices refer to it.
- **Reverse charge** (art. 20, royal decree no. 1): the invoice shows no rate and no VAT amount and carries the fixed "Verlegging van heffing" statement.

### Retention of invoices and supporting documents (VAT Code, Economic Law Code, Income Tax Code)

Read on 5 December 2026 from `vat-code-art-60`, `economic-law-code-2013` (text to 4 August 2026) and `income-tax-code-art-315`.

- **VAT Code, art. 60:** invoices issued and received, seven years from 1 January after their date (§ 3); contracts, order, delivery and payment documents also seven years (§ 4); stored in Belgium unless kept electronically with full online access from Belgium (§ 2).
- **Economic Law Code, art. III.86:** each bookkeeping entry rests on a dated supporting document, kept seven years "in origineel of in afschrift"; documents that prove nothing towards third parties three years.
- **Income Tax Code, art. 315:** books and documents until the end of the seventh year after the taxable period.

Flie deletes decided expense receipts after the photo retention period, 730 days by default, which is shorter than all three ([Q-a60cf873-cba4-479e-a0d7-af88cf7784fb](open-questions-details.md#q-a60cf873-cba4-479e-a0d7-af88cf7784fb)).

### Consumer information, withdrawal and reminders (Economic Law Code)

Read on 5 December 2026 from `economic-law-code-2013`.

- **Information** (arts. III.74 to III.78): name, address, enterprise number, general terms and, for a compulsory insurance, the insurer and cover, before the contract.
- **Off-premises contracts** (arts. VI.64 to VI.73): 14 days to withdraw, twelve months more if the information was missing. No withdrawal for urgent repairs the consumer asked for at home, or for the construction of new buildings and substantial conversions.
- **Consumer debts** (arts. XIX.2 to XIX.4, from 1 September 2023): a free first reminder giving at least 14 days before any damages; afterwards capped interest and flat fees.

### Public works: claims, payment and acceptance (royal decree of 14 January 2013)

Read on 5 December 2026 from `public-procurement-act-2016` (text to 16 February 2026) and `procurement-execution-rules-2013` (text to 16 September 2024). The contract's own documents may change many defaults.

- **E-invoices** (Act, art. 14/1, from 1 March 2024): invoices to contracting authorities are electronic; the threshold is set by a royal decree not read.
- **Claims and payment** (royal decree, art. 95, from 1 January 2025): a dated, signed claim with a detailed statement of the works; check and payment within 30 days; interest and €40 when late (art. 69).
- **Changes** (art. 80): in writing; an oral order counts if confirmed within 48 hours.
- **Guarantee and acceptance** (arts. 25, 92, 93): a 5% guarantee released half at provisional and half at final acceptance; a provisional acceptance record within 15 days of completion; one year's warranty unless the documents say otherwise.

### eIDAS and the customer's signature (Regulation (EU) No 910/2014)

Read on 5 December 2026 from `eidas-regulation-910-2014` (as published; the 2024/1183 amendments are not in the copy). An electronic signature cannot be denied legal effect only because it is electronic (art. 25(1)); only a qualified one equals a handwritten signature (art. 25(2)); national law sets the effect of the others (recital 49). An advanced signature must be uniquely linked to the signer, made with data under the signer's sole control and reveal later changes (art. 26); Flie's finger-drawn signature claims none of these.

### Basic safety training (royal decree of 7 April 2023)

Read on 5 December 2026 from `royal-decree-2023-04-07` and `royal-decree-2001-01-25`. The decree of 7 April 2023 (Gazette 14 April 2023) inserts arts. 50bis to 50septies in the royal decree of 25 January 2001, in force 15 April 2023.

- **Who** (art. 50bis, § 1): every contractor, for its employees on a temporary or mobile construction site; self-employed people and employers working on site follow it too (art. 50sexies).
- **What and when** (§§ 1 and 3): at least eight hours; "indien mogelijk" before work starts and "in elk geval, binnen een termijn van één maand" after the worker starts. Repeated at regular intervals; no fixed validity period.
- **Presumed trained** (§ 2): a certificate of another training covering the same knowledge, or five years of experience on such sites in the last ten years.
- **Exempt** (art. 50septies): employers and self-employed established in another EU member state who meet comparable conditions there.
- **Transition** (decree of 2023, art. 3): people already working on such sites on 15 April 2023 had until 15 April 2024.

### Safety coordination and the post-intervention file (royal decree of 25 January 2001)

Read on 5 December 2026 from `royal-decree-2001-01-25` (consolidated to 14 April 2023).

- **Coordinator:** needed with two or more contractors, at the same time or one after the other. Below 500 m², the execution coordinator is appointed by the party controlling execution or, failing that, by the contractor in charge of execution (art. 4decies), and works may not start before (art. 4undecies). From 500 m², or for the works of annex V such as bridges, towers and chimneys, the principal appoints (art. 15).
- **Records:** a safety and health plan (art. 26, simplified or a written agreement on small sites, art. 29), a coordination journal (arts. 31 to 33) and a post-intervention file (arts. 34 and 43), which is required on single-contractor sites too and handed over at provisional acceptance.

### Accidents and first aid (Welfare Act, Welfare at Work Code, Accidents at Work Act)

Read on 5 December 2026 from `welfare-act-1996`, `wellbeing-at-work-code-2017` (text to 3 June 2026) and `accidents-at-work-act-1971`.

- **Serious accident:** reported to the inspection immediately (Welfare Act, art. 94nonies; Codex, art. I.6-3), with a detailed report within ten days (art. 94ter).
- **Four or more days of incapacity:** an accident sheet, kept at least ten years (Codex, art. I.6-12). Every first-aid intervention goes in a register (art. I.5-6, § 3); no retention period was found.
- **Insurer:** every accident is declared to the insurer within terms set by a royal decree that was not read (Accidents at Work Act, art. 62).

### Other training in the Codex (Welfare at Work Code)

Read on 5 December 2026 from `wellbeing-at-work-code-2017`. Scaffold work only by trained workers (arts. IV.5-14 and IV.5-15); self-propelled mobile equipment only by trained drivers (art. IV.3-7); first aiders at least 15 hours with a yearly refresher (arts. I.5-9 and I.5-10); asbestos training yearly with a certificate, and a listed course for removal workers, from 22 December 2025 (arts. VI.3-37 and VI.3-67). Equipment checks are written down, and equipment used outside the company carries proof of its last check (art. IV.2-14).

### Registration clauses (royal decree of 11 February 2014)

Read on 5 December 2026 from `royal-decree-2014-02-11` (text to 19 December 2022) and `royal-decree-2026-09-16`. Contractors who engage a subcontractor on a covered site remind it by contract of its duty to register presence (art. 12); each contractor can consult who is registered on the site (art. 14); the contractor that gives the notification makes sure the principal, architect and safety coordinator have a compatible registration means (art. 15); each party tells its co-contractor by contract which registration means can be used on site (art. 16). The decree of 16 September 2026 leaves these articles unchanged. The whole table of contents of the Gazette of 25 September 2026 was read: that decree is its only act on attendance registration, and no text read names 1 April 2027.

### Regional permits and road works (Flanders, Brussels and Wallonia)

Read on 5 December 2026 from `flemish-klip-decree-2008`, `flemish-gipod-decree-2014`, `flemish-permit-decree-2014`, `brussels-planning-code-cobat-2004`, `brussels-public-road-works-ordinance-2018`, `walloon-planning-code-codt-2016` and `walloon-road-works-decree-2009`. The Brussels and Walloon Justel copies replace accented characters with a placeholder; check quotes against the Gazette before relying on them.

- **Utility plans in Flanders** (KLIP decree): whoever will do ground works asks for the plans at the earliest 40 working days before (art. 8); the plans arrive by the seventh working day (art. 11, § 1); works may start only once the plans are received (art. 11, § 2, in the version from 1 January 2016 in this copy). In the version of art. 17 from 8 September 2026, breaking art. 11, § 2 is an offence of its own (3°/1), with a fine of up to €800,000. How long an answer stays valid is not in the decree.
- **Road occupation in Flanders** (GIPOD decree): the *initiatiefnemer* is whoever carries out the occupation or has it carried out (art. 3, 7°); ground works are entered before they start, within terms set by an implementing decree that was not read (art. 8).
- **Permit lapse:** Flanders after 2 years without a start, 3 years of interruption or 5 years without being wind-tight (permit decree, art. 99); Brussels after 3 years without a clear start or 1 year of interruption (COBAT, art. 101); Wallonia for works not finished within 5 years (CoDT, art. D.IV.84).
- **Notice and start letter** (permit holder's duty): Brussels, a notice on site for the whole works and a registered start letter at least 8 days before (COBAT, art. 194/2); Wallonia, a notice on site and a start letter 15 days before (CoDT, arts. D.IV.70 and D.IV.71). The Flemish posting rules are in an implementing decree that was not read.
- **Brussels road works** (ordinance of 3 May 2018): whoever carries out the works is a *verzoeker* (art. 2); a start notice 5 working days before (art. 56), residents informed 3 working days before (art. 57), photos of the road before the start (art. 90), the permit shown on site on request (art. 61).
- **Walloon road works** (decree of 30 April 2009): whoever carries out the works and finds a cable or pipe not on the plans, or not where shown, tells the client, the coordinator and the permit holder within 24 hours (art. 34).

### Construction waste and asbestos in Flanders (VLAREMA and the Materials decree)

Read on 5 December 2026 from `flemish-vlarema-2012` and `flemish-materials-decree-2011`. Above set volumes (1,000 m³ non-residential, 5,000 m³ mainly residential other than single-family houses, 250 m³ infrastructure), a demolition follow-up plan is drawn up for the permit applicant (VLAREMA, art. 4.3.3) and the contractor has a waste management and demolition plan ready before the start (art. 4.3.3/1). Before handover the contractor sends the transfer receipts for hazardous and asbestos-suspect waste and gives the demolition certificate to the permit holder (art. 4.3.3, § 4). Owners, not contractors, hold an asbestos inventory certificate by 31 December 2031 (Materials decree, arts. 33/9 and 33/14).

### Low-emission zones (Flemish, Brussels and Walloon decrees)

Read on 5 December 2026 from `flemish-lez-decree-2015`, `flemish-lez-government-decree-2016`, `brussels-lez-decree-2018` and `walloon-lez-decree-2019`. Flie ships no criteria ([ADR 0035](adr/0035-low-emission-zones.md)).

- **Flanders:** municipalities create zones by regulation (decree, art. 3); since 1 January 2020 diesel at least Euro 5 and petrol at least Euro 2 are admitted, with no later stage in the version in force from 15 December 2025 (government decree, art. 2); the region lists who is admitted and the municipality sets a ban or conditions only for the other vehicles (decree, art. 4); a municipality may give a day pass for at most 12 days a year (government decree, art. 3).
- **Brussels:** the whole region except the Ring, with a table of criteria by category from 2025 to 2036 (art. 5); a day pass at €35 or €50, at most 24 a year (art. 6).
- **Wallonia:** criteria for 2020, 2022 and 2025 (art. 4); zones need a government decision or an approved municipal regulation, none read (arts. 7 and 9).

### Renovation premiums: what the contractor supplies (Brussels, Wallonia, Flanders)

Read on 5 December 2026 from `brussels-renovation-premiums-decree-2022`, `brussels-renovation-premiums-ministerial-decree-2022`, `walloon-housing-premiums-decree-2019` and `flemish-energy-decree-2010` ([REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b](regulations-details.md#reg-4a1509f9-2516-49f2-b35a-2d54b5d1a01b)).

- **Brussels** (decree of 31 March 2022): the detailed invoice in the applicant's name shows the site address, date and number, the contractor's name, legal form, VAT and enterprise numbers, account and address, each item's quantity and kind, unit prices excluding VAT, the VAT rate and amount, the total and the date of delivery (art. 1, 9°); a separate contractor's attestation on the administration's model (art. 1, 4°); the application within 12 months of the final invoice, with proof of payment (arts. 12 and 13). The annex with eligible works and amounts is an image missing from the copy.
- **Wallonia** (government decree of 4 April 2019, art. 9, § 2): a technical annex completed and signed by the contractor, the quotation, invoices in the applicant's name and photos. In the copy, works and applications end on 30 September 2026; a newer version may exist.
- **Flanders** (*Energiebesluit*): the network operator premiums read cover applications up to 28 February 2026 (art. 6.4.1/1); later Flemish premiums were not read.

## AI second reading, 5 December 2026

The project owner has no human adviser and accepted the eight amendments proposed from the 5 December 2026 reading ([D-f0be888f-bab7-47b0-828a-bc6b86b3f780](decisions-details.md#d-f0be888f-bab7-47b0-828a-bc6b86b3f780)): ADRs [0012](adr/0012-record-retention.md), [0023](adr/0023-payroll-mappings.md), [0024](adr/0024-absence-requests.md), [0032](adr/0032-ready-to-start-check.md), [0035](adr/0035-low-emission-zones.md), [0036](adr/0036-site-permits.md), [0037](adr/0037-expense-receipts.md) and [0039](adr/0039-safety-qualifications.md). A second AI model reads each claim against the texts saved in `legal-sources/`, without this project's reasoning, as for [ADR 0042](adr/0042-declaration-of-works-rule.md#amendment-ai-review-3-december-2026). Such a reading is **not legal validation**.

The reading was made on 5 December 2026. Its key quotations were checked against the saved texts before anything changed (royal decree of 7 April 2023, art. 50bis, §§ 3 and 4; Brussels LEZ decree, art. 5, § 2, 12°; Walloon LEZ decree; royal decree of 30 March 1967, art. 64; VAT Code art. 60, § 3; Income Tax Code art. 315). Every correction makes Flie advise more, never say "not required" more often; each is written under its amendment.

| Amendment | Reading | Correction |
|---|---|---|
| [0012](adr/0012-record-retention.md#proposed-amendment-the-periods-read-in-the-law-shown-next-to-each-setting-5-december-2026) retention periods | Supported | Seven years run from 1 January after the document's year (VAT) or to the end of the seventh year after the taxable period (income tax), never from the document's date. |
| [0037](adr/0037-expense-receipts.md#proposed-amendment-a-retention-setting-for-decided-receipts-5-december-2026) receipts | Supported | Same counting; a photo replacing a paper invoice stays the accountant's question. |
| [0023](adr/0023-payroll-mappings.md#proposed-amendment-a-pay-period-file-of-at-most-16-days-5-december-2026) pay period | Partly supported | Sixteen days is the gap between payments; an advance plus a monthly settlement complies, so the file is an option, not a requirement. |
| [0024](adr/0024-absence-requests.md#proposed-amendment-days-that-are-not-holiday-days-5-december-2026) holiday days | Partly supported | Three continuous weeks for workers under 18; one week guaranteed in every case; sick days and the usual day off are not holiday days. Corrected in the ADR on 5 December 2026: the building holiday is collective annual holiday (art. 63), a holiday line stays a holiday line with the calendar day named for the payroll office, and the 24-month carry-over after illness (royal decree of 8 February 2023) is noted. |
| [0032](adr/0032-ready-to-start-check.md#proposed-amendment-next-action-for-a-posted-worker-without-a-limosa-reference-5-december-2026) Limosa | Supported | The company reports identity data, also for sub-subcontractors; posted self-employed (art. 155) stay an open question. |
| [0035](adr/0035-low-emission-zones.md#proposed-amendment-day-passes-weight-classes-and-estimated-standards-5-december-2026) low-emission zones | Partly supported | Flanders' 12 days are a ceiling the municipality may lower; mobile cranes need a derogation in Brussels; Wallonia's limit is at most 50 g/km, plug-in only. Corrected in the ADR on 5 December 2026: Flie ships no day-pass number or crane rule; the office types both into the zone's rule version, and an estimated Euro standard only warns. |
| [0036](adr/0036-site-permits.md#proposed-amendment-the-crew-reads-the-sites-permits-on-today-5-december-2026) permits on site | Supported | A screen is not the permit and file or a certified copy; Flanders reads as unknown. |
| [0039](adr/0039-safety-qualifications.md#proposed-amendment-sourced-kinds-advice-only-5-december-2026) safety training | Supported, with omissions | Site risk information is due before the first day (art. 50bis, § 4); the training is refreshed regularly; self-employed people on site are covered. Updated on 5 December 2026 with the PC 124 agreements of 12 May 2022, 14 September 2023 and 19 March 2026: for blue-collar workers of PC 124 employers, a refresher every 10 years from the attestation's date, or by 31 December 2035 for those who qualified through experience or a VCA certificate; whether the agreements are made generally binding is not recorded. |

Ranked by risk, highest first: 0039, then 0012 and 0037, 0035, 0024, 0032, 0036, 0023. Not read and therefore unknown: the decree extending retention for investment goods, any PC 124 decision under art. 9 of the Wage Protection Act, the Limosa exemption and risk-sector decrees, the Brussels LEZ annex table (an image missing from the copy) and Flanders' permit implementing decree. The Brussels and Walloon copies lose accented characters, so quotations from them should be checked against the Gazette before they are shown to users.
