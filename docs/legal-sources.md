# Legal sources for the top complaints

3 December 2026. This page lists the Belgian legal instruments behind the complaints in the [market research](market-research.md) that Flie can act on, where each official text is published, and which copies were taken. It identifies instruments; it does not interpret them. A rule is built only after a person has read the wording and recorded its effective date in the [regulatory register](regulations.md).

## How to get the texts

Belgian official acts are not protected by copyright (Code of Economic Law, art. XI.172 § 2), so they may be downloaded and reused. Only the publication in the Belgian Official Gazette is authentic; consolidated texts on Justel are for information.

Justel and the Gazette PDFs on ejustice.just.fgov.be answer automated requests with a CAPTCHA page (checked again on 3 December 2026 for the Welfare Act and the Gazette of 25 September 2026). Flie does not get around it. The repository keeps addresses and SHA-256 hashes, never the texts, so a stale copy cannot pass for the law.

```bash
node scripts/legal-sources.ts list
```

```bash
node scripts/legal-sources.ts fetch
```

```bash
node scripts/legal-sources.ts add social-security-act-1969 ~/Downloads/justel-page.html
```

`list` shows what to get and from where. `fetch` downloads the official files that do not sit behind the CAPTCHA into `legal-sources/`, which git ignores, and compares them with the hashes below. For the other texts, open the address in a browser, save the page or PDF, and add it with `add`, which refuses a saved CAPTCHA page and prints the hash to record here. `verify` re-checks local copies.

## Sources

Status: **copy taken** (downloaded and hashed), **identified** (instrument and Gazette date known from official or secondary sources, wording not read for this page) or **read** (wording read and recorded in the register entry named).

| Complaint | Instrument | Where | Status |
|---|---|---|---|
| Check-in and check-out ([MKT-7e7e028c-d218-4f49-8e45-ad64809cfa5e](market-research-details.md#mkt-7e7e028c-d218-4f49-8e45-ad64809cfa5e)) | Act of 4 August 1996 on well-being at work, arts. 31bis to 31octies | [Justel (ELI)](https://www.ejustice.just.fgov.be/eli/wet/1996/08/04/1996012650/justel) | read ([REG-2c4bad74-a7af-4510-89b3-81d0c6065a48](regulations-details.md#reg-2c4bad74-a7af-4510-89b3-81d0c6065a48)) |
| Check-in and check-out | Programme Act of 30 May 2026, arts. 124 to 131 (Gazette 1 June 2026, erratum 19 June 2026) | [Justel (ELI)](https://www.ejustice.just.fgov.be/eli/wet/2026/05/30/2026003986/justel) | read (same entry) |
| Check-in and check-out | Royal decree of 16 September 2026 (Gazette 25 September 2026, pp. 51471–51472) | [Gazette PDF, p. 37](https://www.ejustice.just.fgov.be/mopdf/2026/09/25_1.pdf#Page37) | read (same entry) |
| Check-in and check-out | Royal decree of 11 February 2014 (Gazette 21 February 2014), arts. 3 and 6 | Justel, by date | read (same entry) |
| Unfair competition and chains ([MKT-643703a0-2af7-4597-a2cb-3dd569b88e7b](market-research-details.md#mkt-643703a0-2af7-4597-a2cb-3dd569b88e7b)), declaration of works, withholding | Act of 27 June 1969 revising the decree-law of 28 December 1944 (Gazette 25 July 1969), art. 30bis | Justel, by date | identified; RSZ cites art. 30bis § 7 ([REG-8bdcdf61-234c-4ec6-9741-8523cefe7819](regulations-details.md#reg-8bdcdf61-234c-4ec6-9741-8523cefe7819)) |
| Unfair competition and chains, withholding | Income Tax Code 1992, arts. 400 to 408 | Justel | identified ([REG-d2071c64-671b-403c-ba2f-cf46b0781181](regulations-details.md#reg-d2071c64-671b-403c-ba2f-cf46b0781181)) |
| Unfair competition and chains | Social Penal Code, Book II, chapter 5/3: ban on financial subcontracting, sanction level 4 | Justel | identified from the SIOD checklist below; see the note on its date |
| Unfair competition and chains | Act of 15 May 2024 (Gazette 21 June 2024), which added that ban from 1 January 2025 | Justel, by date | identified from law-firm and press summaries only |
| Unfair competition, posted workers | Programme Act (I) of 27 December 2006, chapter VIII, arts. 137 ff. (Limosa) | [Gazette extract, 28 December 2006, ed. 3, p. 75201](https://www.workinginbelgium.fgov.be/de/documents/act_mb_28122006.pdf) on workinginbelgium.fgov.be | copy taken; as published in 2006, later amendments not included |
| Inspection evidence ([MKT-8a38381f-677e-4421-b633-0a8317cb9e25](market-research-details.md#mkt-8a38381f-677e-4421-b633-0a8317cb9e25)) | SIOD construction checklist, version 31 March 2026, under the fair competition plan of 21 February 2024. Guidance, not law | [siod.belgie.be](https://www.siod.belgie.be/sites/default/files/2026-04/20260331%20checklist%20bouw.pdf) | copy taken |
| E-invoicing ([MKT-ab8c84dd-0afb-4cc0-8596-4d0b4e563449](market-research-details.md#mkt-ab8c84dd-0afb-4cc0-8596-4d0b4e563449)) | Act of 6 February 2024 introducing structured e-invoicing (Gazette 20 February 2024), amended by the Act of 10 February 2026 | Justel, by date | identified from secondary sources ([REG-019a5498-2f02-43db-8529-6529811af2ee](regulations-details.md#reg-019a5498-2f02-43db-8529-6529811af2ee)) |
| Late payment ([MKT-26ff8d22-21f0-4173-8d3b-4d0341cf6617](market-research-details.md#mkt-26ff8d22-21f0-4173-8d3b-4d0341cf6617)) | Act of 2 August 2002 on late payment in commercial transactions (Gazette 7 August 2002) | Justel, by date | identified; amendments since 2002 not checked |
| Permits and road occupation ([MKT-68e2f047-798b-45a7-b01e-89eaa9a323a4](market-research-details.md#mkt-68e2f047-798b-45a7-b01e-89eaa9a323a4)) | Flemish decrees of 25 April 2014 (environmental permit) and 4 April 2014 (GIPOD) | [Codex Vlaanderen](https://codex.vlaanderen.be/) | identified ([REG-21d350fa-36ce-433c-9ee8-9e67afa27362](regulations-details.md#reg-21d350fa-36ce-433c-9ee8-9e67afa27362)); rules on occupying the road are municipal and differ per municipality |

"Justel, by date" means no permanent ELI address was confirmed for this page: search Justel by the type of act and its date.

## Copies taken on 3 December 2026

| File id | Source | Bytes | SHA-256 |
|---|---|---|---|
| `programme-act-2006-limosa` | [workinginbelgium.fgov.be](https://www.workinginbelgium.fgov.be/de/documents/act_mb_28122006.pdf), 7 pages | 2,114,649 | `d5e7514a103e35fa39936c3d62dcd33fa405b870f61d7689eb690badc9961378` |
| `siod-checklist-2026` | [siod.belgie.be](https://www.siod.belgie.be/sites/default/files/2026-04/20260331%20checklist%20bouw.pdf), 6 pages | 741,855 | `a2aa44291e06acc1debeea88888b56a31ac396630d68d0dd081aac1c8a3e2d2c` |

What the SIOD checklist says, read on 3 December 2026: inspectors may ask a company for, among other things, its KBO and RSZ registration, the register of active partners and helpers, invoices, Dimona, the work rules with proof of registered working time, workplace accident insurance, pay and performance records, contracts including agency and student contracts, proof of the declaration of works and of Checkinatwork, work and residence permits, Limosa with the L1 document and A1 for foreign workers, well-being documents such as risk analyses and inspection reports, and proof of basic safety training. On site, a worker must show identity documents, permits, part-time schedules, unemployment control cards where applicable, and the inspection report of lifting equipment. The checklist states that it is not exhaustive. Flie's inspection mode (BC7) and dossier (BC4) can use it as a list of evidence a company may want ready, not as a rule.

**Open point:** the checklist calls the code "Sociaal Strafwetboek van 2 juni 2010", while legal summaries date the act that introduced it 6 June 2010 (Gazette 1 July 2010) and an act with provisions of social criminal law 2 June 2010. Which date the code carries must be read on Justel.
