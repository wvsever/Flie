# Review of the 7 December 2026 legal acquisition

The original acquisition run [47822796252](https://github.com/wvsever/Flie/actions/runs/47822796252), artifact 16061122474, contained 45 purported downloads, seven manual entries and one HTTP 404. All 45 file hashes were checked against the acquisition report. The HTML titles, headings and main content were inspected; the two PDFs' title pages and extracted text were checked. This is acquisition screening, not an article-by-article legal analysis or confirmation of every provision's current applicability.

## Approved for import

Six legislative texts and ten government instruction snapshots are listed in the [reviewed hash manifest](legal-acquisition-reviewed-2026-12-07.json). The Walloon 2004 text explicitly describes itself as an unofficial coordination and is classified SECONDARY_SOURCE. The Flemish energy ministerial decree refers to annexes that are not separately acquired. The ten instructions are not legislation. FOD WASO's updated forms page is an index, not the actual forms. RSZ instructions explicitly show quarter 2026/4.

Belgian official acts may be reused (Code of Economic Law art. XI.172 § 2). For guidance the source publisher's terms were checked: [Vlaanderen](https://www.vlaanderen.be/over-vlaanderenbe/disclaimer), [FOD WASO](https://werk.belgie.be/nl/gebruiksvoorwaarden), [Social Security](https://www.socialsecurity.be/site_nl/general/open-data.htm). Only text is imported for these guidance pages, not site software, images or graphical design. Their original HTML checksums remain in the manifest; archived text has its own checksum. No new application rule is authorised by this review. A follow-up should compare articles with existing rules and record the precise legal basis and effective dates.

## Rejected or deferred

| Count | Reason | Source candidates |
|---|---|---|
| 5 | EUR-Lex robot verification pages, all 2,035 bytes; reject, never mark as legislation | eu-directive-2024-869; eu-asbestos-directive-2023-2668; eu-waste-shipment-regulation-2024-1157; eu-building-energy-directive-2024-1275; eu-ecodesign-regulation-2024-1781 |
| 1 | Link index, not decree text | public-procurement-royal-decree-2017; official index links to Justel query cn=2017041810 |
| 2 | CIW terms restrict redistribution without permission; retain links only | ciw-rainwater-guidance-2026-index; ciw-rainwater-guidance-v1-3-pdf (76 pages, version 1.3, 7 April 2026) |
| 4 | Brussels Environment legal notices allow personal copying but reserve intellectual-property rights; public repository redistribution not cleared | brussels-construction-waste-guidance; brussels-environmental-permit-guidance; brussels-demolition-remediation-guidance; brussels-noise-legal-index |
| 8 | OVAM publisher-specific reuse terms not established in this review | ovam-asbestos-inventory; ovam-asbestos-demolition; ovam-asbestos-common-parts; ovam-demolition-monitoring; ovam-waste-identification-form; ovam-waste-transport-conditions; ovam-own-waste-transport; ovam-waste-transporter-registration |
| 1 | VMM webpage reuse permission not established; dataset licence is not necessarily a webpage licence | vmm-groundwater-calculation-tools |
| 5 | FOD Economie terms page blocked during review; text reuse and downloadable PDF rights not fully verified | fps-economy-construction-contract-news; fps-economy-b2b-unfair-clauses; fps-economy-b2c-unfair-clauses; fps-economy-contractor-recognition-guidance; fps-economy-renovation-casco-guidelines-pdf (17 pages) |
| 2 | Fiscal publisher terms page blocked during review | fps-finance-construction-team-exemption; fps-finance-construction-overtime-exemption |
| 1 | Publisher-specific reuse terms not established | vlaio-ecology-premium |
| 7 | Manual acquisition or privacy/reuse review | fps-recognised-asbestos-removers; asbestos-royal-decree-2025-12-19; architect-profession-legislation-index; fiscal-circular-2020-c-38; fiscal-circular-2018-c-73; various-fiscal-act-2024-05-12; payroll-exemption-royal-decree-2024-12-20 |
| 1 | HTTP 404 | walloon-public-procurement-legislation-index |

Total: 16 accepted for import, 37 not accepted. The CIW [disclaimer](https://www.integraalwaterbeleid.be/nl/disclaimer), [Brussels Environment legal notice](https://environnement.brussels/pro/mentions-legales), [VMM disclaimer](https://vmm.vlaanderen.be/disclaimer) and publisher terms explain why certain copies should not be republished. Revisit deferred entries after permission or primary-text acquisition; keep original links in the acquisition queue. The EU challenge pages should be rejected by future downloader runs. No pending publication recheck date is altered.
