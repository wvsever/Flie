# QA stabilization of 11 December: status per record — 2026-12-23

Status for [issue #217](https://github.com/wvsever/Flie/issues/217), following the [audit of 11 December](../../qa-stabilization-audit-2026-12-11.md). Computed with the Factory's own readiness function, evidence and graph validation included, on main `68758029e092d385360c2d197e6f38c553677229`. It is a snapshot: run `python3 scripts/legal-factory.py queue` for the live state. *Ready* means that a record passed the Factory's review gate on its current digest. It is not legal validation and does not lift restricted retrieval.

## Result

- **The 29 corrected records:** 63 active records hold their content today, after splits; 62 are ready and 1 is not.
- **Package `lp-a39500a9`:** all 20 records are settled; 23 of 23 active records are ready.
- **[PR #204](https://github.com/wvsever/Flie/pull/204):** merged on 12 December 2026.

## What is still open

- `lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed` (Brussels phytolicence knowledge requirement). Three reviews of its current digest (14 and 20 December) leave material findings open. They ask to split it by event (knowledge and examination, basic training, renewal, enforcement), to name managers of public spaces as professional users (art. 3, 9°), to say that art. 15 gives minimum hours, and to read the federal P2s route and later amendments. This needs an IMPROVER claim, and then independent reviews by other sessions.
- "Prior P0 exclusions": neither the issue nor the audit lists which records these are, so this point is not assessed here.

## Later on 23 December: the split of `lk-a3b1430c`

The record is now a historical composite, replaced by six records. The tables below still show the earlier snapshot.

- [lk-c17e11fe](../propositions/lk-c17e11fe-48b9-4d5b-b170-4d412109012e.json): knowledge requirement, including managers of public spaces
- [lk-0f2bcb88](../propositions/lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609.json): proof by examination or diploma, with the federal P2s route
- [lk-73f428fb](../propositions/lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9.json): retaking the examination after basic training
- [lk-d1a9c8d4](../propositions/lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d.json): minimum hours of basic training
- [lk-886536e8](../propositions/lk-886536e8-1d87-4ceb-ba59-5147768b4eb7.json): continuing training for renewal
- [lk-0e0dd44d](../propositions/lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff.json): offence of art. 22, b)

The six records are **not ready**: each needs independent reviews by other sessions. Still UNKNOWN, because the texts are not archived: the authentic Gazette text and any later amendments of the ordinance, the implementing decrees not read, and the penalty in art. 31, § 1 of the Brussels environmental enforcement code. The [improvement result](../review/results/lp-8540d8d1b343c207b80bb07c-IMPROVEMENT-claude-20261223-tk18.json) lists how each finding was handled.

## The 29 corrected records

| Record | Lifecycle | Digest (first 16) | Factory readiness |
| --- | --- | --- | --- |
| [lk-0002198c](../propositions/lk-0002198c-1858-4b39-aae4-e1b225b203d6.json) | SPLIT | `e24cee6d6fe4ae69` | replaced by 6 active records, all ready |
| [lk-00b63d79](../propositions/lk-00b63d79-caa6-485a-a2cf-d518d1bc842d.json) | ACTIVE | `08f098d80f9cc8ef` | ready |
| [lk-017aaee7](../propositions/lk-017aaee7-dbd6-45d5-86a8-58ba02875f4a.json) | ACTIVE | `c803fdefc1b8521b` | ready |
| [lk-030d6808](../propositions/lk-030d6808-eb3e-4e6d-b681-86201c0065db.json) | ACTIVE | `443df1e42a023aad` | ready |
| [lk-07072692](../propositions/lk-07072692-523a-4e06-b749-a34be7e14a85.json) | ACTIVE | `e15a78294752b506` | ready |
| [lk-09ca9762](../propositions/lk-09ca9762-712a-4efc-8b99-92effc3af163.json) | SPLIT | `1ef759599cb02dfa` | replaced by 7 active records, all ready |
| [lk-0ac401d0](../propositions/lk-0ac401d0-cad6-48d7-9e97-6e86fc4b7769.json) | ACTIVE | `59d4c1c2b872f476` | ready |
| [lk-1240fad8](../propositions/lk-1240fad8-feaa-4723-9656-4d4d684df986.json) | ACTIVE | `4772bf59616aa75c` | ready |
| [lk-1a816371](../propositions/lk-1a816371-209e-4a16-9ce1-baeef27d87e8.json) | SPLIT | `604c426d2e4c42cb` | replaced by 3 active records, all ready |
| [lk-2183b719](../propositions/lk-2183b719-5e3f-4007-911a-286df4e5f530.json) | ACTIVE | `592151d761fbbd41` | ready |
| [lk-2c2378f8](../propositions/lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06.json) | ACTIVE | `28348dedc252b885` | ready |
| [lk-32225c9f](../propositions/lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0.json) | ACTIVE | `e92321ca2df81986` | ready |
| [lk-370dc726](../propositions/lk-370dc726-e0bf-4284-b1b0-f8cf59f32248.json) | SPLIT | `5aa8c9016d2225c5` | replaced by 12 active records, all ready |
| [lk-37518647](../propositions/lk-37518647-2a52-40ba-ba69-2285aa2341df.json) | ACTIVE | `0c949ce64b95e1b5` | ready |
| [lk-46b2da9b](../propositions/lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9.json) | ACTIVE | `8686a1f7ed6f7ced` | ready |
| [lk-4c98ce56](../propositions/lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09.json) | ACTIVE | `3659013650609510` | ready |
| [lk-5113d183](../propositions/lk-5113d183-3bf4-4a92-9c2b-4339fda0173b.json) | ACTIVE | `7b6e732eb9fd3dc8` | ready |
| [lk-5cb88eea](../propositions/lk-5cb88eea-8dd3-48f9-8dd3-60d8f2af6275.json) | ACTIVE | `00d31783e3d7c208` | ready |
| [lk-62a7f441](../propositions/lk-62a7f441-f130-46d8-b255-b67d4586673e.json) | SPLIT | `2418d094dc22554e` | replaced by 2 active records, all ready |
| [lk-66c3afb4](../propositions/lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb.json) | ACTIVE | `5d46645963c79a8f` | ready |
| [lk-7548eb83](../propositions/lk-7548eb83-1237-4b98-8181-7bcba7a31fc5.json) | ACTIVE | `4193dbb91daa6c08` | ready |
| [lk-860a999c](../propositions/lk-860a999c-5a7c-4fec-9e45-dca311dc4967.json) | ACTIVE | `964cd6ee2c165784` | ready |
| [lk-94216ba2](../propositions/lk-94216ba2-5791-4da8-b439-1ebd8c451085.json) | ACTIVE | `1e3d8cf45b5d546a` | ready |
| [lk-950fd0bb](../propositions/lk-950fd0bb-72ee-468c-943c-3214c39600db.json) | ACTIVE | `19ad8fc309d60c79` | ready |
| [lk-a3b1430c](../propositions/lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed.json) | ACTIVE | `66928376722181da` | **not ready** |
| [lk-b42ab5b7](../propositions/lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378.json) | SPLIT | `9126540c81730359` | replaced by 9 active records, all ready |
| [lk-bc2a72d8](../propositions/lk-bc2a72d8-bf31-49d3-a12b-5852ac5c8176.json) | ACTIVE | `8106b68f76bc16c0` | ready |
| [lk-d6c72927](../propositions/lk-d6c72927-5930-4b4f-b2dc-adca9f1383ef.json) | SPLIT | `25a9d921f6a9a6aa` | replaced by 2 active records, all ready |
| [lk-f9a7bb47](../propositions/lk-f9a7bb47-5767-4911-9086-b86a998a8fc4.json) | ACTIVE | `d5bcdacd9da1effd` | ready |

## Package `lp-a39500a9`

| Record | Lifecycle | Digest (first 16) | Factory readiness |
| --- | --- | --- | --- |
| [lk-046879cd](../propositions/lk-046879cd-4649-437c-b18c-0a3219cfb649.json) | SPLIT | `2769a247a4e50b25` | replaced by 2 active records, all ready |
| [lk-0d5fa656](../propositions/lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d.json) | ACTIVE | `ad100e7fac1da56c` | ready |
| [lk-253a81e8](../propositions/lk-253a81e8-61cd-470c-af0b-98a65d0cf544.json) | ACTIVE | `8802b87e54472c67` | ready |
| [lk-3ddd514a](../propositions/lk-3ddd514a-7bfd-4465-88b3-f30b97998ffb.json) | ACTIVE | `beff5f6c0ab34b0c` | ready |
| [lk-3fee5683](../propositions/lk-3fee5683-ec16-4cbb-ad2b-70a8efb37bea.json) | ACTIVE | `1e2cc3248330fe62` | ready |
| [lk-5ed8cda8](../propositions/lk-5ed8cda8-5d99-47b7-b533-594df109662d.json) | SPLIT | `93a4bc1e9e344a0c` | replaced by 3 active records, all ready |
| [lk-6a934385](../propositions/lk-6a934385-ad2a-46ab-b4c0-70b4427d3fa4.json) | ACTIVE | `1ae494c1d11d9f88` | ready |
| [lk-98ad262f](../propositions/lk-98ad262f-656d-4eb8-ac3c-51ce98ae8c3e.json) | ACTIVE | `be2f05bb4da276a3` | ready |
| [lk-9ad43caf](../propositions/lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e.json) | ACTIVE | `50b0ff3d2b65e341` | ready |
| [lk-a245564b](../propositions/lk-a245564b-46e0-4d9c-8d19-f45488971268.json) | ACTIVE | `6663812b6723ae4f` | ready |
| [lk-b27e60c0](../propositions/lk-b27e60c0-16c5-492b-b0af-67a14edcccda.json) | ACTIVE | `746e35882be2d508` | ready |
| [lk-c20c00dd](../propositions/lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df.json) | ACTIVE | `b2c60d6a203ef2db` | ready |
| [lk-c4db21de](../propositions/lk-c4db21de-c974-4662-9163-303c64c1bd3b.json) | ACTIVE | `ab0e6ff29a720094` | ready |
| [lk-d585f6e6](../propositions/lk-d585f6e6-3fb0-4973-a90c-8367aad92561.json) | ACTIVE | `080fe2e9815c4297` | ready |
| [lk-d77e4a19](../propositions/lk-d77e4a19-48b0-4b57-9d02-7cb14afe8cef.json) | ACTIVE | `76f25cf36b8cb3cc` | ready |
| [lk-e42e3712](../propositions/lk-e42e3712-a434-4791-9bef-c9c32a96ee9d.json) | ACTIVE | `041e9ce0e9785b23` | ready |
| [lk-e9297f93](../propositions/lk-e9297f93-8386-4e3d-85b8-6c656bc67468.json) | ACTIVE | `ed1c1d31b60b2fe1` | ready |
| [lk-f64d21e3](../propositions/lk-f64d21e3-c05c-452a-a406-279fc0d93d6c.json) | ACTIVE | `09638b512e6f73bd` | ready |
| [lk-fcfaffc0](../propositions/lk-fcfaffc0-65ac-4044-bf27-5381cf811a6f.json) | ACTIVE | `4319e022dbb8afaa` | ready |
| [lk-fd5ee7e8](../propositions/lk-fd5ee7e8-f6a5-4a96-9583-76923d8876f1.json) | ACTIVE | `399e4afe146ba492` | ready |
