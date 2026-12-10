# Construction disputes — legal research workstream

Status: initial gap analysis and research backlog, 10 December 2026. [Product proposal](../../construction-disputes.md) · [Synthetic scenarios](scenarios.md) · [Legal knowledge navigation](../README.md) · [Review factory](../review/README.md).

## Scope and method

Use existing registered sources and passage IDs first. The main-branch generated source index and proposition index were inspected on 10 December 2026; absence below means not located in those indexes, not proof of absence. Do not create duplicate sources, edit generated indexes by hand, or use these research notes as executable legal rules. Source status, effective date, archived version and applicability are separate. Acquire missing originals with existing legal-source tooling, sanitise personal data, regenerate navigation and research packages, then claim by package ID. No real cases or addresses in public artifacts.

## Research queue

| Task | Priority | Research question | Archive baseline / starting source |
|---|---|---|---|
| DSP-L01 | P0 | Property, nuisance, prevention, boundary determination, party walls, views, servitudes, encroachment and transition | Book 3 not located; [consolidated Justel](https://www.ejustice.just.fgov.be/eli/wet/2020/02/04/2020A20347/justel) and [introducing Act](https://www.ejustice.just.fgov.be/eli/wet/2020/02/04/2020020347/justel) verified reachable; acquire both, check amendment history |
| DSP-L02 | P0 | Interim measures, scope of judgments, service, enforceability, appeals, penalties, impossibility, expiry and expert procedure | Reuse [Judicial Code IV](../generated/sources/judicial-code-part-4-civil-procedure-1967.md); verify arts. 584 (locate correct part), 962 et seq., 1039, 1385bis et seq.; identify missing parts, do not assume all are in IV |
| DSP-L03 | P0 | Contract formation, performance, notice, remedies, suspension, termination, damages, hardship and settlement | [Book 5](../generated/sources/civil-code-book-5-obligations-2022.md); verify current consolidation and transitions |
| DSP-L04 | P0 | Extracontractual liability, auxiliaries, causation, third-party damage and interplay with contracts | [Book 6](../generated/sources/civil-code-book-6-extracontractual-liability-2024.md); verify operative versions and transition |
| DSP-L05 | P0 | Evidence burden, business/consumer proof, invoices, digital records, signatures and evidentiary limitations | [Book 8](../generated/sources/civil-code-book-8-evidence-2019.md); reuse existing propositions; check latest amendments |
| DSP-L06 | P0 | Works contracts, defects, acceptance, ten-year liability, additional work, direct claim and new Book 7 transition | [Old Civil Code contracts](../generated/sources/civil-code-1804-contracts-part.md); check Book 7 promulgated and consolidated records, effective dates, contract-specific transitions; no premature application |
| DSP-L07 | P0 | Payment disputes, late payment, consumer debt, unfair terms, insolvency and limitation | Locate registered Code of Economic Law, payment Act, recovery and limitation texts; identify gaps and B2B/B2C distinctions |
| DSP-L08 | P0 | Permit and work-stop differences, administrative appeals, civil rights, municipal rules and lawful mitigation | Reuse VCRO, permit decree, regional sources and enforcement records; [Vlaanderen pool guidance](https://www.vlaanderen.be/omgevingsvergunning/stedenbouwkundige-handelingen/zwembaden-zwemvijvers-en-siervijvers) is guidance; use actual instruments and municipal plan for applicable plot |
| DSP-L09 | P1 | Insurance cover, timely notification, exclusions, professional and ten-year liability, insurer expert and recourse | Reuse archived insurance instruments; policies are case-specific inputs; research exclusions separately |
| DSP-L10 | P1 | Conciliation, mediation, arbitration, jurisdiction, consent and enforceability | Check archive for Judicial Code VI/VII and relevant competence provisions; [FPS Economy Construction Reconciliation Commission](https://economie.fgov.be/en/themes/online/belmed-online-mediation/alternative-dispute-resolution/forms-dispute-resolution/conciliation/construction-reconciliation); verify current procedure and eligibility; no assumption of competence for neighbours |
| DSP-L11 | P1 | Case-law search, authority hierarchy and precedential limits | Locate official anonymised judgments and court identifiers; use public lawful sources only, no re-identification; record facts and holding distinctly |
| DSP-L12 | P1 | Confidentiality, professional secrecy, GDPR, lawful evidence preservation, right of access and erasure | Reuse GDPR/eIDAS and privacy sources; consult legal adviser for case-specific restrictions; no public case materials |

Book 3 focus: arts. 3.101–3.102 (neighbour nuisance and prevention), 3.132 (views and similar structures), plus relevant boundary and servitude provisions. Research definitions and exceptions before applying any distance threshold. In particular, do not infer that every pool is a terrace or that a planning exemption excludes a civil remedy. Review both text in force at the relevant event and transitional rules.

Judicial procedure focus: distinguish civil interim order, merits judgment, administrative stop, appeal and enforcement; addressee, operative wording, service, grace period, penalty unit/cap and applicable procedural date are case inputs. Never assume appeal suspends execution or that a settlement automatically discharges a court order.

## Agent execution contract

- Check exact source and current archive SHA before claiming; report duplicate/reused evidence and missing sources.
- Read original and context, resolve definitions, references, exceptions, transitions and scope. Author only schema-valid propositions using existing evidence locators and exact quotations. Use the existing fill/check workflow and independent reviews; no self-approval. P0 review requirements follow the factory and owner decisions.
- Record proposed advice separately from statutory obligations. Case law must carry court, date, case identifier, source, relevant facts, precise holding, limitations and whether later history was checked; no universal rule inferred from one decision.
- For every scenario, map claims to propositions and primary sources; explicitly list unknown facts, unresolved conflicts and required counsel review. Record no-source/unknown rather than guessed law.
- Metrics: source gaps closed, evidence-backed atomic claims, unresolved dependencies, applicable-version checks, independent review dispositions, false clearance count, unsupported citation count, critical scenario failures. Require zero false clearances and invented sources in the synthetic suite before any advisory pilot.
- Do not claim DSP-R1/R2 complete merely because this queue exists. Next action: acquire and register Book 3 and introducing Act, then research L01/L02 using stable package IDs and existing factory commands. Continue other legal batches without overwriting their work.
