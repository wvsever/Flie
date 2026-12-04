# Legal sources for the top complaints

3 December 2026. This page lists the Belgian legal instruments behind the complaints in the [market research](market-research.md) that Flie can act on, where each official text is published, and which copies were taken. It identifies instruments and records what the texts read say; it is not legal advice. A rule is built only after a person has read the wording and recorded its effective date in the [regulatory register](regulations.md).

## How to get the texts

Belgian official acts are not protected by copyright (Code of Economic Law, art. XI.172 § 2), so they may be downloaded and reused. Only the publication in the Belgian Official Gazette is authentic; consolidated texts on Justel are for information.

Justel and the Gazette PDFs on ejustice.just.fgov.be answer automated requests with a CAPTCHA page (checked again on 3 December 2026 for the Welfare Act and the Gazette of 25 September 2026). Flie does not get around it. FOD Financiën's FisconetPlus answered plain requests on 4 December 2026, so `fetch` downloads its articles too. The repository keeps addresses and SHA-256 hashes, never the texts, so a stale copy cannot pass for the law.

```bash
node scripts/legal-sources.ts list
```

```bash
node scripts/legal-sources.ts fetch
```

```bash
node scripts/legal-sources.ts add social-security-act-1969 ~/Downloads/justel-page.html
```

`list` shows what to get and from where. `fetch` downloads the official files that do not sit behind the CAPTCHA, including the Flemish decrees from Codex Vlaanderen's open data and the Recovery Code articles from FisconetPlus, into `legal-sources/`, which git ignores, and compares them with the hashes below. For the other texts, open the address in a browser, save the page or PDF, and add it with `add`, which refuses a saved CAPTCHA page and prints the hash to record here. `verify` re-checks local copies.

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
| Unfair competition and chains | Social Penal Code of 6 June 2010 (Gazette 1 July 2010), Book II, chapter 5/3, art. 184/1/5: a level 4 sanction for breaking the ban | [Justel](https://www.ejustice.just.fgov.be/eli/wet/2010/06/06/2010A09589/justel) | address confirmed; the article's wording was read in the Act of 15 May 2024 that inserted it |
| Unfair competition and chains | Act of 15 May 2024 amending social criminal law and various labour law provisions (Gazette 21 June 2024, erratum 19 July 2024), chapter 11 | [Justel](https://www.ejustice.just.fgov.be/eli/wet/2024/05/15/2024202958/justel) | copy taken; arts. 145 to 148, 178 and 179 read, [below](#the-ban-on-passing-on-a-whole-subcontract) ([REG-780d9ef1-f339-41fe-8732-1c158757b304](regulations-details.md#reg-780d9ef1-f339-41fe-8732-1c158757b304)) |
| Unfair competition, posted workers | Programme Act (I) of 27 December 2006, chapter VIII, arts. 137 ff. (Limosa) | [Gazette extract, 28 December 2006, ed. 3, p. 75201](https://www.workinginbelgium.fgov.be/de/documents/act_mb_28122006.pdf) on workinginbelgium.fgov.be | copy taken; as published in 2006, later amendments not included |
| Inspection evidence ([MKT-8a38381f-677e-4421-b633-0a8317cb9e25](market-research-details.md#mkt-8a38381f-677e-4421-b633-0a8317cb9e25)) | SIOD construction checklist, version 31 March 2026, under the fair competition plan of 21 February 2024. Guidance, not law | [siod.belgie.be](https://www.siod.belgie.be/sites/default/files/2026-04/20260331%20checklist%20bouw.pdf) | copy taken; read |
| E-invoicing ([MKT-ab8c84dd-0afb-4cc0-8596-4d0b4e563449](market-research-details.md#mkt-ab8c84dd-0afb-4cc0-8596-4d0b4e563449)) | Act of 6 February 2024 amending the VAT Code and the Income Tax Code 1992 to introduce mandatory e-invoicing (Gazette 20 February 2024, in force 1 January 2026) | [Justel](https://www.ejustice.just.fgov.be/eli/wet/2024/02/06/2024001635/justel) | copy taken; art. 3 read, [below](#e-invoicing) ([REG-019a5498-2f02-43db-8529-6529811af2ee](regulations-details.md#reg-019a5498-2f02-43db-8529-6529811af2ee)) |
| E-invoicing | Act of 10 February 2026 with various provisions on VAT (Gazette 20 February 2026, in force 2 March 2026), arts. 4 and 6 | [Justel](https://www.ejustice.just.fgov.be/eli/wet/2026/02/10/2026001291/justel) | copy taken; arts. 4 and 6 read |
| Late payment ([MKT-26ff8d22-21f0-4173-8d3b-4d0341cf6617](market-research-details.md#mkt-26ff8d22-21f0-4173-8d3b-4d0341cf6617)) | Act of 2 August 2002 on late payment in commercial transactions (Gazette 7 August 2002) | [Justel](https://www.ejustice.just.fgov.be/eli/wet/2002/08/02/2002009716/justel) | copy taken (text updated to 1 June 2022); arts. 4 and 5 read, [below](#late-payment) |
| Permits and road occupation ([MKT-68e2f047-798b-45a7-b01e-89eaa9a323a4](market-research-details.md#mkt-68e2f047-798b-45a7-b01e-89eaa9a323a4)) | Flemish decree of 25 April 2014 on the environmental permit (Gazette 23 October 2014, numac 2014036510, in force from 23 February 2017) | [Codex Vlaanderen open data, document 1024690](https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1024690) | copy taken ([REG-21d350fa-36ce-433c-9ee8-9e67afa27362](regulations-details.md#reg-21d350fa-36ce-433c-9ee8-9e67afa27362)) |
| Permits and road occupation | Flemish GIPOD decree of 4 April 2014 on exchanging information about occupying the public domain (Gazette 7 July 2014, numac 2014035450, in force from 1 July 2016) | [Codex Vlaanderen open data, document 1024277](https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1024277) | copy taken; whether to occupy the road at all is decided by each municipality's own regulation |

Codex Vlaanderen has an [open data API](https://codex.opendata.api.vlaanderen.be/api/WetgevingDocument/1024690) that serves consolidated Flemish texts as JSON without a CAPTCHA, so `fetch` downloads those. Its search parameters were not found; the documents above were found by listing all 39,985 documents and filtering on date and type.

## Copies taken on 3 December 2026

`fetch` = downloaded by the script; `owner` = saved in a browser by the project owner and added with `add`.

| File id | Source | How | Bytes | SHA-256 |
|---|---|---|---|---|
| `welfare-act-1996` | Justel page, "tekstbijwerking tot 01-06-2026" | owner | 400,719 | `caee05d79cdf1765a709fe16ea6fe9505abcf70b6d32e58fe0f457cb89f05a24` |
| `programme-act-2026` | Justel page | owner | 234,052 | `9c51b934b565c9076a5bc9744e556e20d0626c088ad5561911d1e6a0533b6a86` |
| `royal-decree-2026-09-16` | Gazette of 25 September 2026, first edition, 230 pages | owner | 2,577,420 | `d76b134c740adfab5e709ea495baaa6e016313dae947dc3e1a4d6c1e29d6dba2`, the same file as in [Belgian contract sources](belgium-sources.md#sources-added-on-3-december-2026) |
| `royal-decree-2007-12-27-gazette` | Gazette of 31 December 2007, fourth edition, 40 pages | owner | 662,236 | `026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890` |
| `royal-decree-2007-12-27` | Justel PDF of the consolidated text, "gepubliceerd tot en met 12-02-2026", 9 pages | owner | 116,971 | `f508aeb8c8683db04a46db78325f9caf20b9f72bf819d1c1b0432ece3521933b` |
| `royal-decree-2001-01-25` | Justel PDF of the consolidated text, "gepubliceerd tot en met 14-04-2023", 37 pages | owner | 328,249 | `0422bc92c04697260a63d5e362af5851ea841252673e5058b25db0b424cb3c93` |
| `royal-decree-38-1967` | Justel PDF of the consolidated text, "gepubliceerd tot en met 01-06-2026", 38 pages, saved on 4 December 2026 | owner | 310,523 | `d05de8198187c2f57eefc0cd9c6d0eb7c6d91782e4c3e008a136fb1febcdd801` |
| `social-security-act-1969` | Justel page, text updated to 2 July 2026 | owner | 437,703 | `38de7092d48a2e3c9ebd746128c3bbdfc6ff8f470125bf5c14407d846f1a200b` |
| `royal-decree-2014-02-11` | Justel page, text updated to 19 December 2022 | owner | 70,607 | `20b9fd284180b6ba40c6ffec1b0369ca54e2b15fa3bc8933ff65cac2ada982e4` |
| `income-tax-code-1992` | Justel page, not updated since 2002 | owner | 131,126 | `90fad95c15f866a27ec32945942e7e6d817f31a5be52fea370b8a14bae2681ab` |
| `subcontracting-act-2024-05-15` | Justel page | owner | 301,546 | `9b4b57f71fb99478206371a01f4f42bdf24b71570053f7120cfda1ec1a2b90d7` |
| `e-invoicing-act-2024-02-06` | Justel page, text updated to 20 February 2026 | owner | 26,973 | `fdac900efc6be864e47f7120e1046f5ec6d844c47929d6082d001381ad53bcde` |
| `vat-act-2026-02-10` | Justel page | owner | 45,555 | `b851e364b5796c99590095cc66b81edec8fe555324b253ca67b48d0c6f5fd4cf` |
| `late-payment-act-2002` | Justel page, text updated to 1 June 2022 | owner | 58,749 | `447f51bfd5049f71f4d72d4da1a395b941f3cdf0e479dec4930000f82835e0ab` |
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
| `rsz-withholding-faq-other` | [RSZ](https://www.socialsecurity.be/site_nl/employer/applics/30bis/general/answer.htm), HTML page | fetch | 28,021 | `9584667fa4393836bebc38abea011b47dc604eeb45139a34d5d4061709ce48a8` |

A consolidated text changes when the law changes, so a different hash from `fetch` means: read what changed before relying on the copy.

What the SIOD checklist says, read on 3 December 2026: inspectors may ask a company for, among other things, its KBO and RSZ registration, the register of active partners and helpers, invoices, Dimona, the work rules with proof of registered working time, workplace accident insurance, pay and performance records, contracts including agency and student contracts, proof of the declaration of works and of Checkinatwork, work and residence permits, Limosa with the L1 document and A1 for foreign workers, well-being documents such as risk analyses and inspection reports, and proof of basic safety training. On site, a worker must show identity documents, permits, part-time schedules, unemployment control cards where applicable, and the inspection report of lifting equipment. The checklist states that it is not exhaustive. Flie's inspection mode (BC7) and dossier (BC4) can use it as a list of evidence a company may want ready, not as a rule.

The checklist calls the code "Sociaal Strafwetboek van 2 juni 2010". Justel's list of acts of 6 June 2010 shows the code itself dated 6 June 2010, published on 1 July 2010, with the act that introduced it on the same date; the checklist's date is a slip.

## What the texts say

Read on 3 December 2026 from the copies above. This records wording for the register; it is not legal advice and builds no rule.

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
- **Social debts** (§ 1, 5°): social contributions due with their surcharges and fines under the decree, amounts owed as jointly liable partner, and a company's annual flat-rate contribution. **Not counted:** a total up to **€558.55** (indexed each 1 January; the King may raise it to €5,000), amounts not yet due, amounts under a payment plan that is kept, and amounts "voor zover er in hoofde van de schuldenaar reeds een schuld bestaat zoals bedoeld in de artikelen 30bis of 30ter [...] en zoals bedoeld in artikel 55" of the Recovery Code.
- **Publication** (§§ 2 to 5): RSVZ keeps the database, may use the declarations of works to find contractors, and keeps the data at most five years; a contractor is notified by registered letter and published as a debtor only if it neither pays nor agrees a payment plan within 15 calendar days; the public database is the evidence.
- **Withholding** (§ 6): on each payment of part or all of the price to a contractor or subcontractor shown with social debts at the moment of payment, withhold **15%** of the amount due excluding VAT and pay it as the King sets. The article gives no limiting certificate and no cap at the debts.
- **Private principals and insolvency** (§§ 7 and 8): as in the other two regimes.
- **Fine** (art. 17bis § 1quinquies): the amount that should have been paid, at most **€2,232.14** per breach (indexed); reducible to 40% for mitigating circumstances (§ 2); a repeat within a year may cost double the amount (§ 2/1).

**The 50% cap** is not stated anywhere. It follows from the last exclusion in § 1, 5°: the self-employed debts do not count where the contractor already has a debt under art. 30bis or 30ter **and** under art. 55, so the RSVZ 15% drops out exactly when 35% and 15% already apply, which is what RSZ's publication shows. Whether "en" there means both or either is for a person to confirm; RSZ's description fits "both".

**Not read:** the royal decree that sets how the RSVZ part is paid and refunded (RSZ says it goes to RSZ's account "Retenue Sociale Inhoudingen"), and the extension to cleaning that the guidance mentions for 2026. Advances and credit notes are not addressed in any text read. Partial payments are covered ("een deel of het geheel van de prijs"); advances and credit notes are not addressed.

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

### The ban on passing on a whole subcontract

Act of 15 May 2024, chapter 11:

- **Art. 145–146:** applies to construction works as defined in art. 30bis, § 1, 1°, a), meat processing and removals. The *aannemer* is whoever commits directly to the principal; a subcontractor is whoever commits, at any stage, to the contractor or to an intermediate contractor.
- **Art. 147:** "Het is verboden voor een onderaannemer om het geheel van de uitvoering van de overeenkomst die hij gesloten heeft met zijn eigen medecontractant, in onderaanneming te geven. Het is eveneens verboden voor een onderaannemer om alleen de coördinatie van de uitvoering van de overeenkomst te behouden." The contractor engaged by the principal is not a subcontractor and is not covered.
- **Art. 148:** a limit of three subcontracting levels applies to removals only, not construction.
- **Art. 178:** inserts art. 184/1/5 in the Social Penal Code, a level 4 sanction for a subcontractor who breaks art. 147. Arts. 176 and 177 add the same for public procurement and concessions under their own decrees.
- **Art. 179:** sections 2 to 4 (arts. 145 to 148) and art. 178 enter into force on a date set by the King and at the latest on 1 January 2025. The decree that set the date was not read; secondary sources give 1 January 2025.

### E-invoicing

Act of 6 February 2024, art. 3, inserting art. 53, § 2bis, in the VAT Code, in force 1 January 2026 (art. 6): a taxable person established in Belgium issues a structured electronic invoice for supplies that are not exempt under art. 44 to a customer identified for VAT in Belgium, also for advance payments. Excluded as issuers: taxable persons under the small-business exemption (art. 56) and bankrupt taxpayers for the bankrupt activity. The format follows the King's standards, or another one by agreement that meets the European standard; a correcting document uses the same format as the invoice; the recipient must be able to receive it. The Act of 10 February 2026, art. 4, in force 2 March 2026, narrows the customers covered (removes the reference to identification under art. 50, § 1, 3°) and refers to the European standard and its syntaxes under Directive 2014/55/EU, and adds that no structured invoice is required when the recipient is technically unable to receive one, in which case an ordinary invoice under § 2 is still issued; art. 6 repeals the second paragraph of art. 6 of the 2024 Act.

### Late payment

Act of 2 August 2002, as updated on Justel to 1 June 2022:

- **Art. 4:** between companies, without an agreed date payment is due within 30 calendar days after the day following receipt of the invoice, or of the goods or services when the invoice date is uncertain or came first. An agreed term may not exceed 60 calendar days; a longer clause is deemed unwritten, unless the King allows a longer term for a sector. A contractual acceptance or verification period counts within the payment term, and the parties may not set the invoice receipt date by contract.
- **Art. 5:** a late amount bears interest from the next day without notice, at the reference rate plus eight percentage points, rounded up to the next half point, unless agreed otherwise within art. 7, or the debtor proves the delay is not their fault.

