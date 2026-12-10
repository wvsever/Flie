# Construction disputes — source register (DSP-R1)

Status: first inventory, 10 December 2026, against `main` at `b838e77`. [Research queue](README.md) · [Progress](progress.md) · [Texts to download](../../texts-to-download.md#from-the-dsp-r1-source-inventory-10-december-2026) · [Legal sources](../../legal-sources.md).

This page records which texts the dispute research needs, whether Flie has saved them, and what is still missing, incomplete or unverified. It is a research register, not the source registry: a text counts as saved only when it is in `scripts/legal-sources.ts` with a hash and a copy in `legal-sources/`. "Not found" below means not located in the generated source index on the date above, not proof that the text does not exist. Where an article is said to be in or outside a saved copy, that was checked with `python3 scripts/legal-index.py --source ID --search ...`.

## Blocker on 10 December 2026

The session that made this inventory could not reach `www.ejustice.just.fgov.be` (the network proxy refused the host), and could not download GitHub Actions artifacts. No new text was saved. Every missing Justel text below waits for a session with access to Justel, or for the owner to save it from a browser and add it with `node scripts/legal-sources.ts add`. This was not worked around with another host or a copy from a third-party site.

## Saved and usable

| Area | Source ID | Notes for dispute research |
|---|---|---|
| Interim measures, expertise, penalty payments | `judicial-code-part-4-civil-procedure-1967` | Arts. 664 to 1385octiesdecies, copy of 5 December 2026; contains arts. 962 et seq., 1035 to 1041, 1385bis to 1385nonies. First DSP-L02 propositions written from it. |
| Enforcement, provisional enforcement, attachment | `judicial-code-part-5-seizure-1967` | Arts. 1386 to 1675/26; contains arts. 1395 to 1414 (provisional enforcement, consignment) and 1494 et seq. |
| Obligations (contracts in general) | `civil-code-book-5-obligations-2022`, `civil-code-book-5-act-2022-04-28` | Copy updated to 1 July 2024 only; see *Incomplete*. Transition in the Act, arts. 64 and 65. |
| Extracontractual liability | `civil-code-book-6-extracontractual-liability-2024` | The Act of 7 February 2024 as published, not a consolidation; later amendments not checked. In force 1 January 2025 (per existing register notes). |
| Evidence | `civil-code-book-8-evidence-2019` | Copy updated to 29 March 2024; see *Incomplete*. |
| General provisions (time limits, good faith) | `civil-code-book-1-general-provisions-2022`, `civil-code-book-1-act-2022-04-28` | Not yet read for disputes. |
| Works contracts until 31 August 2027 | `civil-code-1804-contracts-part` | Old Civil Code arts. 1582 to 2010 only: arts. 1787 to 1799 (incl. 1792 ten-year liability, 1793 fixed price, 1794 termination, 1798 direct claim). |
| Special contracts from 1 September 2027 | `civil-code-book-7-2026` (FUTURE_EFFECTIVE), `civil-code-book-7-act-2026` | Transition: Act art. 49 per the source title; not applied before its date (scenario DSP-S14). |
| Housing construction (Breyne) | `breyne-act-1971`, `breyne-royal-decree-1971` | Breyne copy updated to 21 March 2024; Act of 22 July 2026 changes arts. 5 and 6, not in the copy. |
| Insurance | `construction-liability-insurance-act-2019`, `ten-year-liability-insurance-act-2017` | Reuse existing propositions under REG-4e0f2326 and REG-600e2dda. |
| Payment and consumer debt | `late-payment-act-2002`, `economic-law-code-2013` | The Code contains Book VI (incl. art. VI.83 unfair terms), Book XIX (consumer debt, incl. title 2 amicable recovery, arts. XIX.4 et seq.) and Book XX (insolvency). |
| Permits and enforcement | `vcro-codex`, `flemish-permit-decree-2014`, `flemish-enforcement-framework-decree-2023-codex`, `brussels-planning-code-cobat-2004`, `walloon-planning-code-codt-2016` (and `-fr`) | Already used by the permit research; DSP-L08 reuses them. |
| Architects | `architect-profession-act-1939-02-20`, `order-of-architects-act-1963-06-26` | Professional liability context. |
| Privacy and evidence preservation | `gdpr-2016-679`, `privacy-act-2018`, `eidas-regulation-910-2014-consolidated-2024-05-20` | DSP-L12. |
| Case law | 8 CASE_LAW sources, all Constitutional Court or Council of State | None concerns private construction disputes; see *Jurisprudence*. |

## Missing

| Text | Needed for | Where to get it | State |
|---|---|---|---|
| Civil Code Book 3 (property), consolidated | DSP-L01: arts. 3.101 and 3.102 (neighbour nuisance), 3.132 (views), boundaries, party walls, servitudes, encroachment | [Justel 2020A20347](https://www.ejustice.just.fgov.be/eli/wet/2020/02/04/2020A20347/justel) | Not saved; blocked (host unreachable from this session) |
| Act of 4 February 2020 introducing Book 3, as published | DSP-L01: commencement and transition | [Justel 2020020347](https://www.ejustice.just.fgov.be/eli/wet/2020/02/04/2020020347/justel) | Not saved; blocked |
| Old Civil Code, Book III titles XIV to XX (arts. 2011 to 2283) | Limitation periods and their interruption and suspension (arts. 2219 et seq., 2244, 2262bis), ten-year discharge of architects and contractors (art. 2270), art. 2277ter named by Book 6 art. 6.52 | Justel, old Civil Code; the numac of this part is not confirmed (the contracts part is 1804032154) | Not saved; numac to confirm with `lookup justel` |
| Judicial Code Part I (arts. 1 to 57) | Service (arts. 32 et seq.), computation of time limits (arts. 48 to 57, incl. 52, 53, 53bis, 55) | Justel, Judicial Code; numac not confirmed | Not saved |
| Judicial Code Part III (arts. 556 to 663) | Competence, incl. art. 584 (president's interim jurisdiction, urgency) and the justice of the peace's competence | Justel; numac not confirmed | Not saved |
| Judicial Code Part VI (arts. 1676 to 1723) | Arbitration (DSP-L10) | Justel; numac not confirmed | Not saved |
| Judicial Code Part VII (arts. 1723/1 et seq.) | Mediation (DSP-L10) | Justel; numac not confirmed | Not saved |
| Construction Reconciliation Commission, current procedure and eligibility (*not law*) | DSP-L10, scenario DSP-S09 | [FPS Economy page](https://economie.fgov.be/en/themes/online/belmed-online-mediation/alternative-dispute-resolution/forms-dispute-resolution/conciliation/construction-reconciliation) | Not saved; guidance only |
| Municipal regulations (building, noise, working hours) for a plot | DSP-L08, scenario DSP-S01 | The municipality concerned | Case-specific input, not a corpus gap; never inferred |

## Incomplete or out of date

| Source ID | What is missing | Consequence |
|---|---|---|
| `civil-code-book-5-obligations-2022` | The Act of 22 July 2026 (Gazette 23 September 2026) amends arts. 5.11, 5.74, 5.80, 5.89 and 5.160; not in the copy (updated to 1 July 2024) | Do not cite those articles as current until re-saved |
| `civil-code-book-8-evidence-2019` | The same Act amends arts. 8.11 and 8.35; not in the copy (updated to 29 March 2024) | Art. 8.11 (evidence against an enterprise) must not be relied on as current; scenario DSP-S05 waits |
| `civil-code-book-6-extracontractual-liability-2024` | Published act, not a consolidation; later amendments unknown | Check Justel for a consolidated Book 6 when access returns |
| `breyne-act-1971` | Arts. 5 and 6 as amended by the Act of 22 July 2026 | Re-save before citing those articles |
| `judicial-code-part-4-civil-procedure-1967`, `judicial-code-part-5-seizure-1967` | Extraction shows a broken character for some accented letters (for example "vóór", "België") | Quotations keep the extracted characters; reviewers read the original |

## Unverified

- The commencement of Book 3 (believed 1 September 2021) and its transitional rules: not stated until the introducing Act is saved and read.
- The transitional provision of the Act of 19 October 2015 (art. 50) for Judicial Code art. 1397 (appeal no longer suspends enforcement): not read; noted in the art. 1397 proposition.
- Whether the Construction Reconciliation Commission still operates and for which disputes: not checked.

## Jurisprudence (DSP-L11 and Phase 3)

No Belgian civil judgment on a construction dispute is saved. Candidate official sources to assess, all to be checked for reuse terms and anonymisation before anything is saved: the Court of Cassation's published judgments and the public part of the central register of judgments as it is rolled out, both reached through Justel or Juportal. Nothing from these was retrieved in this session. A proposal for incorporating case law ([jurisprudence proposal](jurisprudence.md)) is a separate deliverable.
