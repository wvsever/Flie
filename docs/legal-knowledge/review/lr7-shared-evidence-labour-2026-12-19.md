# LR7 shared Labour Act dependencies — 19 December 2026

Independent evidence discovery checkpoint; no attestation, eligibility change or finding closure. Continues merged PR #876. No orchestrator.

## Reconciled baseline and prior results

Latest successful LR7 run [50519460809](https://github.com/wvsever/Flie/actions/runs/50519460809) at 5a618562c1b68e8a9bbec998e10592009d07d251, temporal artifact 17322099277. Current main inspected b9fab01344120d5467d5aad8e90e3bf745283b6b. Corpus 501fac5a656ce1a06484daf74dc0f424cae64b62fc43b64c1dbf846737f269b3; source registry 3a7473489a832932bc3b5584b5fb38eff37bdf374ece0a170dd7d4aab1f16d80. Labour Act group contains six original P0 owners and 26 distinct potential assessments, not verified restoration. All 11 context-lead passage version IDs are empty.

Prior Factory requests 0007–0011 (prefix fr-16dc3a7b-1841-4de0-8d16-901ab126) completed OK on [50516490383](https://github.com/wvsever/Flie/actions/runs/50516490383). 27 exact passage files; Book 7 dependency output 634 edges/313 diagnostics SHA-256 aa8621f86ec5c814654505f6bfafeb1a8407b03190abe7f6bd2ac2b054301121; Constructiv output 358 edges/137 diagnostics SHA-256 9c36b8912516efcee8323de4d20f66ec6fbcaed9f4a81c80fc9a3e5060029a4e. These are candidate edges/observations, not accepted dependencies. No current claims owned by this session in that historical response.

## Labour Act source and precise scope

Archived labour-act-1971 SHA-256 d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee; NUMAC 1971031602, [official Justel](https://www.ejustice.just.fgov.be/eli/wet/1971/03/16/1971031602/justel), consolidated through 1 June 2026. Read all 11 relevant archived provision passages against official consolidation. The original P0 classification is historical; five owners are child performance or professional sport, not construction obligations.

| Owner | Provision and passage | Evidence conclusion / unresolved blocker |
| --- | --- | --- |
| lk-0233dfbc-d6b1-4976-99bf-80a6c300e51b | Art. 10bis p-436105e921b38c5a30d79880 | 1978 Act art. 6 is explicit dependency; verify sport-specific age, schooling and version chain. |
| lk-5eb18683-842c-4bc0-a9fe-06a311b0a502 | Arts. 7.12 p-7b7b4e6eb61a3da721b2ce49 and 7.13 p-3263da25f47b8d74d8508dc5 | Cash wage to child's account by fourth working day of next month; distinguish wage equivalents and account withdrawal rules. Wage protection Act 1965 already archived (a8b2ff0e53b3a84c6d1f7c536689f0ce5ef64ab2616e57f68bb6e94cc2ce52a8); 1958 Act cross-reference unresolved. |
| lk-7f42eb38-afa4-4582-9a31-1f08e5d7b8e8 | Art. 4 p-0a57ed0212a3f3bb5ba3e222 | Delegated power concerning art. 3 exclusions; quorum/unanimity applies when NAR exercises joint committee function, not every advice. No blanket applicability. Specific decrees and art. 3 versions still unverified. |
| lk-883752e0-a43d-432d-a5b7-f221dab1f76e | Arts. 7.2 p-1c1aa5f9cdfd7bbb7db4ce61, 7.6 p-9f7469cc6cb38d950e3de93f, 7.7 p-6b4a079e62415b622caf782f, 7.9 p-0ec5088b892517cd43f0ded6, 7.10 p-0f07f6c1861030e82e10e41e | Valid application, natural person domiciled in Belgium, prior written derogation, response within one month and proof on request. Different regulated actors. |
| lk-b740989b-154d-4f4b-aef6-7ffb31326279 | Art. 7.11 p-abb8772fdeca0eb1eabd55b5 | Intermediary prohibition keyed to absence of requested derogation, not generic child-work prohibition. |
| lk-ecb35ede-df15-407e-b77d-40b916fa75a4 | Art. 7.8 p-45521bacb179f4b394b39679 | Individual conditions imposed by competent official. Distinguish child's opinion, parental consent, school-head advice and mandatory general limits. |

## Source acquisition reconciliation

The four child-performer owners' cited arts. 7.2–7.13 carry the same insertion note: Act 5 August 1992, art. 1, effective 1 February 1993. Original 1992 Act still unresolved; do not infer original text from consolidation. RD 11 March 1993 (1993012160) and amendment RD 31 May 1999 (1999012464) already have reviewed manifests docs/legal-acquisition-reviewed-2026-12-16-child-labour.json and docs/legal-acquisition-reviewed-2026-12-19-child-labour-amendment.json, with raw digests d871906d2a1ba310b6e4d5435ec215d09ec871615a75ddeb1e4473a3f0ea9677 and a8ca7e7d5f3b61cb9565e0474a9b2ecad93b85a7b36dc4a9dade76a25666aa1b. Registry inspection did not establish completed import; reuse these receipts, do not download again. The 2026 light-work exception is a separate regime (art. 7.15), not an individual performance derogation.

Official Justel primary sources verified for paid sportsperson chain:
- 1978 Act art. 6, NUMAC 1978022402, publication 9 March 1978; replacement by 1983 Act art. 11: https://www.ejustice.just.fgov.be/eli/wet/1978/02/24/1978022402/justel .
- RD 18 July 2001, arts. 1–3, NUMAC 2001012658, publication and commencement 2 August 2001: https://www.ejustice.just.fgov.be/eli/besluit/2001/07/18/2001012658/justel . Repeals 2000 decree; 16-year threshold conditional on part-time availability no more than 80 hours/month and schooling/youth-worker protection; 18 for other regimes in listed disciplines.
- RD 25 May 2018 art. 1, NUMAC 2018202713: https://www.ejustice.just.fgov.be/cgi_loi/article.pl?cn_search=2018052506&language=nl&lg_txt=n . Removes football effective 16 June 2018. Do not equate football with other listed disciplines or infer individual eligibility.

Three candidates added to existing acquisition manifest after checking generated registry and dated/retry manifests. Exact raw bytes, digests, passage IDs, full historical amendment coverage and independent legal verification remain required; no invented bindings. 1983 replacement act, historic 2000 decree and other implementing instruments are further leads. No formal validity or closure claimed. Prior Constructiv candidate still absent from indexed registry at inspected main. Hosted CI only.
