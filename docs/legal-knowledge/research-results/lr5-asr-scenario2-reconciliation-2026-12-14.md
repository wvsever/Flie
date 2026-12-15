# LR5 ASR scenario 2 reconciliation — 14 December 2026

Issue [#232](https://github.com/wvsever/Flie/issues/232), documentation PR [#237](https://github.com/wvsever/Flie/pull/237) and Factory publication [#328](https://github.com/wvsever/Flie/pull/328); proposition [lk-0039a617-357b-4042-8062-0cc9b51403fe](../propositions/lk-0039a617-357b-4042-8062-0cc9b51403fe.json). GPT-6.2 session gpt62-pr237-fix-20261214, improver, not independent final reviewer.

## Sources and legal hierarchy

- [Consolidated RD 25 November 1991](https://www.ejustice.just.fgov.be/eli/besluit/1991/11/25/1991013192/justel), archive unemployment-royal-decree-1991: Art. 133 p-4119770423d9dea987d8737e, Art. 137 p-03f9c371ff57b0670446cdde, Art. 138bis p-b5bba7cf68e41e6eaae4606b. Article 133 has the inclusive 36-calendar-month threshold, higher-benefit condition and ex officio b/d filing. Article 137 §1 2° c) expressly covers a/b/c. Article 138bis governs electronic transmission of covered documents and immediate copy.
- [RD 24 September 2006, NUMAC 2006202973, reproduction](https://etaamb.openjustice.be/nl/koninklijk-besluit-van-24-september-2006_n2006202973), arts. 2–4: introduced annual optional reassessment and expressly narrowed the employer certificate cross-reference, effective 1 October 2006. Direct Gazette retrieval failed; this historical context is corroborated by the archived/current consolidation, not added as independently archived evidence.
- [Consolidated MD 26 November 1991](https://www.ejustice.just.fgov.be/eli/arrete/1991/11/26/1992013272/justel), archive unemployment-ministerial-decree-1991: Art. 87 p-deff2d08edc2fe25eacb98e1 describes application form and employer certificate, including electronic replacement. It does not independently establish an unconditional employer trigger outside the express RD scope. Art. 92 p-4433ffbb6664d45953b28a42 specifies filing actor, ordinary and exceptional receipt periods and conditional extension.
- [ASR scenario 2 administrative instructions](https://www.socialsecurity.be/employer/instructions/drs/nl/latest/instructions/onemrva/scenario_02/when.html) (2026/4 page observed), [RVA T32](https://www.rva.be/burgers/tijdelijke-werkloosheid/hebt-u-recht-op-uitkeringen-tijdelijke-werkloosheid) (25 August 2026) and [RVA E21](https://www.rva.be/werkgevers/tijdelijke-werkloosheid/tijdelijke-werkloosheid---bouwsector) retain the annual declaration procedure. T32 confirms payment institution automatic filing and 36-month dossier receipt, but says more than three years for benefit interruption. The current web sources are contextual comparisons, not newly archived evidence. [Law of 24 February 2003 art. 4, consolidated reproduction](https://refli.be/nl/lex/2003022289) regulates transmission of data already required by underlying law; no separate annual trigger identified there. No full technical message contract verified.

## Findings and disposition

The statutory a/b/c certificate scope is established. The wider statutory d)-only duty is UNKNOWN, not a conclusion that employers can ignore instructions. The annual higher-benefit condition belongs to the application, not an unconditional employer filing rule. For exclusively b and/or d applications, the institution files ex officio. General form requirements and transmission channels do not settle the wider employer obligation. The three behaviour-changing differences are recorded in the existing open-question register: [annual scope](../../open-questions-details.md#q-7813be60-b184-4102-a7b6-1ee366c79831), [interruption threshold](../../open-questions-details.md#q-ab4dd00a-7b9c-4192-98c2-1c5323720b8a), [dossier receipt](../../open-questions-details.md#q-cb3e216f-f556-4e91-9120-307dd97427e9). No new executable rule or payload.

## Manual boundary analysis (not executable tests)

| Scenario | Expected interpretation |
| --- | --- |
| 35 calendar months without benefit receipt | No interruption trigger alone |
| 36 calendar months without benefit receipt | a) interruption trigger reached |
| First temporary unemployment in annual period, higher benefit not sought | No d) application alone; administrative annual declaration guidance remains separate |
| Same event, higher benefit sought, no other trigger | d) application, payment institution ex officio; wider statutory employer trigger unknown |
| Q/S change only, d) only, or b/d combined | Ex officio application; b) independently falls within the express employer certificate scope |
| Concurrent a) or c) | Do not apply b/d-only personal filing exception; do not infer mixed-trigger receipt precedence |
| Ordinary June 16 benefit application | Receipt by August 31 |
| Ordinary July 1 or July 31 benefit application | Receipt by September 30 |
| b) or d) exceptional application | Three years starting first day of next benefit month |
| Incomplete ordinary dossier, timely identity and start-date notification | One-month extension under Art. 92 §5; not the exceptional three-year period |
| Agency worker | E21 assigns ASR to the temporary-work agency |
| Missing benefit history, Q/S or higher-benefit request | Unknown; do not infer facts or file automatically |

## Factory evidence

Package lp-33df4f5526c89bdd7cde037a, exclusive claim fence 92. Initial digest be2ea381c1b684ec87b470f84dbae5ba81a133286e21a2186744ee857f772b97; proposed final digest 761dde1ab301093c11a23efdfce3628cc2bea1c1e19720c28de7fe13602cb8be. Request fr-22e8d521-7ae4-4a2b-9a7a-f318c42ad007 returned valid schema, evidence (28/28) and graph, zero errors and warnings on main 68851f0302d5ae81a799ceb3630660978e80fecf. Advisory duplicate check fr-22e8d521-7ae4-4a2b-9a7a-f318c42ad003 returned zero pairs, one skipped bucket; not proof of global uniqueness. Submission request fr-22e8d521-7ae4-4a2b-9a7a-f318c42ad008. Independent review and publication CI are required; this report does not attest those gates. The old unpublished PR draft was technically repaired at faed8368 but is superseded by this substantive improvement upon successful publication.
