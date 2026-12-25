# QA stabilization of 11 December: status per record — 2026-12-23

Status for [issue #217](https://github.com/wvsever/Flie/issues/217), following the [audit of 11 December](../../qa-stabilization-audit-2026-12-11.md). Computed with the Factory's own readiness function, evidence and graph validation included, on main `68758029e092d385360c2d197e6f38c553677229`. It is a snapshot: run `python3 scripts/legal-factory.py queue` for the live state. *Ready* means that a record passed the Factory's review gate on its current digest. It is not legal validation and does not lift restricted retrieval.

## Closing state on 25 December

Computed again in the same way on main `d04724234b7de9a211015e199be703ecd0c9f3bf`. This section replaces the open points and the tables of 23 December, which stay below as history.

- **The 29 corrected records:** 68 active records hold their content; all 68 are ready.
- **Package `lp-a39500a9`:** 23 active records; all 23 are ready.
- **`lk-a3b1430c`:** its six replacement records have had their independent reviews and are ready.

How the findings in the issue were settled:

1. **`lk-b42ab5b7` (Brussels pesticides):** split into separate records. The buffer-zone record states the qualifying condition for sloping ground, and the groundwater record gives the 10 metres as a diameter.
2. **`lk-1a816371` (ASTRID):** split. The record on the dossier states that the commission may act on its own initiative if the authority remains inactive. The record on the coverage criteria states 2,500 m² and discloses that the archived text omits the squared unit.
3. **`lk-0002198c` (product safety):** split. The EU records state the scope limits of art. 2(1) of Regulation (EU) 2023/988; the Belgian records use the scope of Book IX and warn against assuming that both regimes apply together.
4. **Old wording "reviewed by Fable" or "reviewed by Opus" (minor):** not changed in the records. The sentence is still in the limitations of 31 of these active records. **Read it as history of an earlier revision, not as an approval of the current text**; only the structured review bound to the current digest counts. Editing it would change the digest of each record and require new reviews without changing any legal content.
5. **`lk-f9a7bb47` (serious accidents):** reviewed again on its current digest and ready.

Not established:

- Which records the "prior P0 exclusions" are. Neither the issue nor the audit lists them, and the project owner does not know. This stays UNKNOWN.
- The original text of the [review trial](../review/cost-trial-2026-12-11.md) findings that were never saved as results. It was not looked for again; the current texts were judged by new independent reviews, which are not claimed to repeat those findings.
- The limits stated in the records themselves, such as authentic Gazette texts that are not archived.

### Current records of the 29

| Original record | Current record | Digest (first 16) |
| --- | --- | --- |
| lk-0002198c | [lk-25db440f](../propositions/lk-25db440f-3c61-41a0-b37a-581de726cf10.json) | `506b30af112bb782` |
| lk-0002198c | [lk-63a50c8e](../propositions/lk-63a50c8e-cc4d-4c27-b668-1915feb58224.json) | `ed4671574c4723d7` |
| lk-0002198c | [lk-683792ff](../propositions/lk-683792ff-44cf-446d-baca-24f1f24535e7.json) | `903c8afccceef66b` |
| lk-0002198c | [lk-690a2d73](../propositions/lk-690a2d73-f3c5-4003-adca-f3fee1b5d693.json) | `62efde287f35181a` |
| lk-0002198c | [lk-867545f5](../propositions/lk-867545f5-29d4-4337-b73d-b950e6b4620d.json) | `c90d01a102d32eb1` |
| lk-0002198c | [lk-87a74bb6](../propositions/lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1.json) | `2e0c18d08454fffb` |
| lk-00b63d79 | [lk-00b63d79](../propositions/lk-00b63d79-caa6-485a-a2cf-d518d1bc842d.json) | `6b415c66c623b9b0` |
| lk-017aaee7 | [lk-017aaee7](../propositions/lk-017aaee7-dbd6-45d5-86a8-58ba02875f4a.json) | `9c31ad0bd0f5a109` |
| lk-030d6808 | [lk-030d6808](../propositions/lk-030d6808-eb3e-4e6d-b681-86201c0065db.json) | `d8058258bcb134f6` |
| lk-07072692 | [lk-07072692](../propositions/lk-07072692-523a-4e06-b749-a34be7e14a85.json) | `93315574cb3791f0` |
| lk-09ca9762 | [lk-06db70dd](../propositions/lk-06db70dd-0142-40bb-afba-ecd3eabc3f21.json) | `ef10730b826fae8e` |
| lk-09ca9762 | [lk-0cf59e71](../propositions/lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78.json) | `a471444d627074b6` |
| lk-09ca9762 | [lk-1da9ff85](../propositions/lk-1da9ff85-0bfd-4953-be37-23f1fd03a5b5.json) | `0c2efae33ef1ade5` |
| lk-09ca9762 | [lk-252305ad](../propositions/lk-252305ad-67f0-4146-bef7-cad08f743421.json) | `e718080953bece05` |
| lk-09ca9762 | [lk-6196290e](../propositions/lk-6196290e-9e5f-4f53-894e-85132ce066a8.json) | `873c08565a958812` |
| lk-09ca9762 | [lk-6ee6d497](../propositions/lk-6ee6d497-9fe6-44f0-ba68-2fe17bc10621.json) | `035641e514e341b3` |
| lk-09ca9762 | [lk-81ce6e49](../propositions/lk-81ce6e49-cac2-4460-b2d4-50148de168c9.json) | `57c966cfb30f329c` |
| lk-0ac401d0 | [lk-0ac401d0](../propositions/lk-0ac401d0-cad6-48d7-9e97-6e86fc4b7769.json) | `c3504e5bdfbbe915` |
| lk-1240fad8 | [lk-1240fad8](../propositions/lk-1240fad8-feaa-4723-9656-4d4d684df986.json) | `d89d6e79ad0fc833` |
| lk-1a816371 | [lk-5dd3dd5d](../propositions/lk-5dd3dd5d-e394-43bc-8d68-1b5a85ba19c1.json) | `5f8670ddc16385e7` |
| lk-1a816371 | [lk-b1deda27](../propositions/lk-b1deda27-253a-4c34-a6c2-53ce82f426a9.json) | `af5c53d5b060e5cf` |
| lk-1a816371 | [lk-d472e5cd](../propositions/lk-d472e5cd-0865-4e52-9c60-464f933204ae.json) | `693ffeacc4e1f5a7` |
| lk-2183b719 | [lk-2183b719](../propositions/lk-2183b719-5e3f-4007-911a-286df4e5f530.json) | `44e47fdc6fd1f638` |
| lk-2c2378f8 | [lk-2c2378f8](../propositions/lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06.json) | `aeb3a43dc794675e` |
| lk-32225c9f | [lk-32225c9f](../propositions/lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0.json) | `afb58278580f86bc` |
| lk-370dc726 | [lk-0d8c6b51](../propositions/lk-0d8c6b51-09f7-482a-a25d-91b728be43f0.json) | `28d9b54ce4f03f7e` |
| lk-370dc726 | [lk-0fe7b2c4](../propositions/lk-0fe7b2c4-a28c-41d9-9184-c88e037142fa.json) | `d12193cb862e5861` |
| lk-370dc726 | [lk-13f83b20](../propositions/lk-13f83b20-7a98-4a63-a650-fdba87fe650d.json) | `66d01a074ed94ab6` |
| lk-370dc726 | [lk-2a786cd3](../propositions/lk-2a786cd3-fc85-4fc7-a773-cc95eb27b2f6.json) | `4fcba0d457cc06d1` |
| lk-370dc726 | [lk-2f529a8b](../propositions/lk-2f529a8b-1c7d-4c65-90a1-4c6bf85fe1a2.json) | `f97351aade5e40ea` |
| lk-370dc726 | [lk-7b6e2a41](../propositions/lk-7b6e2a41-9cf8-46b7-bc51-c144bf3d02d3.json) | `3fbfd87ca5dddf60` |
| lk-370dc726 | [lk-8c925c0e](../propositions/lk-8c925c0e-e6f3-475b-907d-ec08b4335c91.json) | `fa76b2cc204c0fa0` |
| lk-370dc726 | [lk-8d0b4bfe](../propositions/lk-8d0b4bfe-0349-4c8c-82c6-1a527aef95c1.json) | `1f821e5e724df25b` |
| lk-370dc726 | [lk-a03b657e](../propositions/lk-a03b657e-f5d2-48c1-8c1d-d0e2ab2b22cf.json) | `c60b80814ded4166` |
| lk-370dc726 | [lk-b813046a](../propositions/lk-b813046a-33e1-4f82-b348-8761a5b84f8d.json) | `eee69cc6965414ce` |
| lk-370dc726 | [lk-c95a2e3b](../propositions/lk-c95a2e3b-5182-42d1-84bf-2f7b19d1137a.json) | `de6213b921c5f2eb` |
| lk-370dc726 | [lk-d281e3af](../propositions/lk-d281e3af-6f99-4af4-8cf0-17d31b6ce81f.json) | `582882e192feb952` |
| lk-37518647 | [lk-37518647](../propositions/lk-37518647-2a52-40ba-ba69-2285aa2341df.json) | `0c949ce64b95e1b5` |
| lk-46b2da9b | [lk-46b2da9b](../propositions/lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9.json) | `5b3da5bb56f23e40` |
| lk-4c98ce56 | [lk-4c98ce56](../propositions/lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09.json) | `03d5d72861ac9607` |
| lk-5113d183 | [lk-5113d183](../propositions/lk-5113d183-3bf4-4a92-9c2b-4339fda0173b.json) | `c5548f9b08aa2718` |
| lk-5cb88eea | [lk-5cb88eea](../propositions/lk-5cb88eea-8dd3-48f9-8dd3-60d8f2af6275.json) | `cc174a346d071de0` |
| lk-62a7f441 | [lk-23d3bf4f](../propositions/lk-23d3bf4f-f999-44a7-908f-6eab577b1162.json) | `dbd4b865818393d8` |
| lk-62a7f441 | [lk-50e87ee2](../propositions/lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155.json) | `3c4a273b14104271` |
| lk-66c3afb4 | [lk-66c3afb4](../propositions/lk-66c3afb4-d0cc-4a2a-b6fa-fae99f8096bb.json) | `696668c513ab9ac8` |
| lk-7548eb83 | [lk-7548eb83](../propositions/lk-7548eb83-1237-4b98-8181-7bcba7a31fc5.json) | `4193dbb91daa6c08` |
| lk-860a999c | [lk-860a999c](../propositions/lk-860a999c-5a7c-4fec-9e45-dca311dc4967.json) | `964cd6ee2c165784` |
| lk-94216ba2 | [lk-94216ba2](../propositions/lk-94216ba2-5791-4da8-b439-1ebd8c451085.json) | `a98357d30c1b2192` |
| lk-950fd0bb | [lk-950fd0bb](../propositions/lk-950fd0bb-72ee-468c-943c-3214c39600db.json) | `569752a05357f4a8` |
| lk-a3b1430c | [lk-0e0dd44d](../propositions/lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff.json) | `1eb980191cf1a1f1` |
| lk-a3b1430c | [lk-0f2bcb88](../propositions/lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609.json) | `76315f83ac90b04e` |
| lk-a3b1430c | [lk-73f428fb](../propositions/lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9.json) | `7d3131486ea0dba7` |
| lk-a3b1430c | [lk-886536e8](../propositions/lk-886536e8-1d87-4ceb-ba59-5147768b4eb7.json) | `33322fec53637ab3` |
| lk-a3b1430c | [lk-c17e11fe](../propositions/lk-c17e11fe-48b9-4d5b-b170-4d412109012e.json) | `f885cf1c2c185ad6` |
| lk-a3b1430c | [lk-d1a9c8d4](../propositions/lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d.json) | `b15a1c85df89fec4` |
| lk-b42ab5b7 | [lk-1613e42d](../propositions/lk-1613e42d-8905-475c-8a15-abc902afe187.json) | `e723d2b6fee17b15` |
| lk-b42ab5b7 | [lk-1dc8a4c9](../propositions/lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e.json) | `23c979b61fa33a63` |
| lk-b42ab5b7 | [lk-2eb0dc24](../propositions/lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5.json) | `3fe35973491039e7` |
| lk-b42ab5b7 | [lk-4d4a3ce7](../propositions/lk-4d4a3ce7-a6df-4837-8799-10fb30a52b11.json) | `ba9a864d52000715` |
| lk-b42ab5b7 | [lk-58723dbc](../propositions/lk-58723dbc-9bbd-469f-a54c-3a797d0b1307.json) | `330a0d95b11d84a6` |
| lk-b42ab5b7 | [lk-e6d526cd](../propositions/lk-e6d526cd-80f7-4974-9f89-6aaf8ee10075.json) | `5d079913a5b8e854` |
| lk-b42ab5b7 | [lk-85eaf370](../propositions/lk-85eaf370-389b-474a-8ec2-2b7c8c49e016.json) | `d0ee7a3443017110` |
| lk-b42ab5b7 | [lk-b732cdf1](../propositions/lk-b732cdf1-5d71-4ab1-ad75-2731b24f7e0f.json) | `05546a18b5486d91` |
| lk-b42ab5b7 | [lk-e71d8c46](../propositions/lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7.json) | `f50c1d2389299d76` |
| lk-bc2a72d8 | [lk-bc2a72d8](../propositions/lk-bc2a72d8-bf31-49d3-a12b-5852ac5c8176.json) | `1e2581fc9dd5faee` |
| lk-d6c72927 | [lk-cb1c3afb](../propositions/lk-cb1c3afb-8d3a-4599-aca7-216e4814b012.json) | `31c01267eed85e2c` |
| lk-d6c72927 | [lk-e551883e](../propositions/lk-e551883e-2571-4601-acbf-b6278b63907b.json) | `79aae99bc6df6b63` |
| lk-f9a7bb47 | [lk-f9a7bb47](../propositions/lk-f9a7bb47-5767-4911-9086-b86a998a8fc4.json) | `d2740b0d48dd5a95` |

### Current records of package `lp-a39500a9`

| Original record | Current record | Digest (first 16) |
| --- | --- | --- |
| lk-046879cd | [lk-30ced50c](../propositions/lk-30ced50c-ccb3-4194-99aa-1d06d6dd743e.json) | `2e509fba7f394cba` |
| lk-046879cd | [lk-53efcf30](../propositions/lk-53efcf30-031b-4f9c-9e91-2fe8229b7bc6.json) | `70f96f216991701f` |
| lk-0d5fa656 | [lk-0d5fa656](../propositions/lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d.json) | `ff6e8399b3257c4c` |
| lk-253a81e8 | [lk-253a81e8](../propositions/lk-253a81e8-61cd-470c-af0b-98a65d0cf544.json) | `32556e3444f7eea2` |
| lk-3ddd514a | [lk-3ddd514a](../propositions/lk-3ddd514a-7bfd-4465-88b3-f30b97998ffb.json) | `6a634533e172f42a` |
| lk-3fee5683 | [lk-3fee5683](../propositions/lk-3fee5683-ec16-4cbb-ad2b-70a8efb37bea.json) | `ee18a17638848d9e` |
| lk-5ed8cda8 | [lk-2c1925f8](../propositions/lk-2c1925f8-e4ec-4bd8-820a-98f982952705.json) | `04c6c802010c9b71` |
| lk-5ed8cda8 | [lk-b7a7c7b6](../propositions/lk-b7a7c7b6-7952-4e14-9f33-b0cbcd631d14.json) | `e2a575d8fbc56001` |
| lk-5ed8cda8 | [lk-cce2c42b](../propositions/lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28.json) | `647c3101d17b18fd` |
| lk-6a934385 | [lk-6a934385](../propositions/lk-6a934385-ad2a-46ab-b4c0-70b4427d3fa4.json) | `9b267fecb7b85716` |
| lk-98ad262f | [lk-98ad262f](../propositions/lk-98ad262f-656d-4eb8-ac3c-51ce98ae8c3e.json) | `dae3a49a46aea1f7` |
| lk-9ad43caf | [lk-9ad43caf](../propositions/lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e.json) | `1911ad4a73e414c8` |
| lk-a245564b | [lk-a245564b](../propositions/lk-a245564b-46e0-4d9c-8d19-f45488971268.json) | `533d125b3813f973` |
| lk-b27e60c0 | [lk-b27e60c0](../propositions/lk-b27e60c0-16c5-492b-b0af-67a14edcccda.json) | `80e30ee05484bafb` |
| lk-c20c00dd | [lk-c20c00dd](../propositions/lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df.json) | `90a36dfe34f41f88` |
| lk-c4db21de | [lk-c4db21de](../propositions/lk-c4db21de-c974-4662-9163-303c64c1bd3b.json) | `b9331d6373aafd4a` |
| lk-d585f6e6 | [lk-d585f6e6](../propositions/lk-d585f6e6-3fb0-4973-a90c-8367aad92561.json) | `167eabdda2cbf84a` |
| lk-d77e4a19 | [lk-d77e4a19](../propositions/lk-d77e4a19-48b0-4b57-9d02-7cb14afe8cef.json) | `39a88955e9ce69df` |
| lk-e42e3712 | [lk-e42e3712](../propositions/lk-e42e3712-a434-4791-9bef-c9c32a96ee9d.json) | `ef42e065dca63c07` |
| lk-e9297f93 | [lk-e9297f93](../propositions/lk-e9297f93-8386-4e3d-85b8-6c656bc67468.json) | `4a2608567e7c697f` |
| lk-f64d21e3 | [lk-f64d21e3](../propositions/lk-f64d21e3-c05c-452a-a406-279fc0d93d6c.json) | `07583e046fa9f60f` |
| lk-fcfaffc0 | [lk-fcfaffc0](../propositions/lk-fcfaffc0-65ac-4044-bf27-5381cf811a6f.json) | `7b302922d77060b0` |
| lk-fd5ee7e8 | [lk-fd5ee7e8](../propositions/lk-fd5ee7e8-f6a5-4a96-9583-76923d8876f1.json) | `e9d80d6a69529588` |

## Result on 23 December

- **The 29 corrected records:** 63 active records hold their content today, after splits; 62 are ready and 1 is not.
- **Package `lp-a39500a9`:** all 20 records are settled; 23 of 23 active records are ready.
- **[PR #204](https://github.com/wvsever/Flie/pull/204):** merged on 12 December 2026.

## What was still open on 23 December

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
