# Residual P2 and P3 temporal recovery: closing state — 2026-12-25

Closing report for [issue #832](https://github.com/wvsever/Flie/issues/832), a handoff of blockers from 19 December. Computed with the Factory's own readiness function, evidence and graph validation included, on main `d0d5e2a87802b69755eb02bd6c0845058484a6da`. *Ready* means that a record passed the Factory's review gate on its current digest. It is not legal validation, and it does not mean that the dates of a rule are fully established.

## Result

- **Scope:** 22 records: the 20 listed in the issue, and the two mixed housing and energy premium records that it names.
- **Corrected:** 6 of the 22 were corrected or split. They are now 20 current records, all reviewed again by independent sessions and all ready.
- **Still rejected:** 16 records are unchanged and stay out of ordinary retrieval. Each has a new independent review, and the differences between its reviews are explained ([PR #1658](https://github.com/wvsever/Flie/pull/1658)). The Factory corrects a record only when its latest review asks for a correction, so these 16 have no correction route now. They are not approved by this report.
- **Temporal assessments:** of the 36 current records, 2 have an assessment that is valid today, both in the AREI group. For the others the coverage of later amendments stays UNKNOWN. Nothing is claimed as temporally restored.
- **Claims and publications:** the reviews and corrections are on main through [PR #1658](https://github.com/wvsever/Flie/pull/1658), [PR #1664](https://github.com/wvsever/Flie/pull/1664) and the Factory's bulk publications.

## Later on 25 December

The Brussels ministerial decree of 18 June 2025 on the delegation of powers (NUMAC 2025004846) is now archived ([PR #1730](https://github.com/wvsever/Flie/pull/1730)). The four records split from `lk-06e60156` use it since [PR #1739](https://github.com/wvsever/Flie/pull/1739). They were reviewed again by independent sessions and are ready; the table below shows their new digests. Whether the decree of 4 April 2019 still applies stays UNKNOWN.

## Blockers named in the issue

- **AREI Book 3:** version 05 of Book 3 (28 October 2024) and the Gazette copy of the royal decree of 20 July 2026 are now archived. The current records cite only these and the Justel text of that decree, not the unrelated Sibelga proposal.
- **Brussels compensation decree of 4 April 2019 (lk-06e60156):** split into four records. Whether the decree still applies is UNKNOWN, and the records say so.
- **Brussels road works decree, art. 8 (lk-eae1d8c0):** still rejected; no act that sets the start date is established.
- **Flemish adaptation premium (lk-34697d72):** still rejected. The literal reference in art. 6 is not silently corrected, and later amendments are not established.
- **Cyber Resilience Act:** ten records are still rejected.

## Sources still missing

- The royal decree of 5 March 2023 that changed AREI Book 3 (NUMAC 2023041114), and an official consolidated Book 3 with the text from 1 October 2026.
- The Brussels sub-delegation act of 25 March 2025 and the Brussels Government decree of 14 February 2019.
- The Flemish Government decree of 23 May 2025 and the ministerial decree of 28 June 2022 on the single desk for premiums.
- For the Cyber Resilience Act: Implementing Regulation (EU) 2025/2392, Directive (EU) 2019/944 and Regulation (EU) 2025/327, which the issue lists as leads.

A later correction of these records should start from these sources and from the explanations in PR #1658.

## Current records, ready

| Original record | Current record | Digest (first 16) |
| --- | --- | --- |
| lk-06e60156 | [lk-10c88563](../propositions/lk-10c88563-4a14-41fc-a328-04c11ca6f543.json) | `75e6e40db8b0a7ce` |
| lk-06e60156 | [lk-657fc575](../propositions/lk-657fc575-791b-4d14-9267-03a23e128dfa.json) | `d2b2336ad19a096a` |
| lk-06e60156 | [lk-683f8345](../propositions/lk-683f8345-7219-4faf-9907-2b8b9d22f592.json) | `a1d868cfc0b05297` |
| lk-06e60156 | [lk-a3b802ef](../propositions/lk-a3b802ef-1f73-4246-a2e8-dea784f72702.json) | `d3afe3c3f8320d3c` |
| lk-12e9d80a | [lk-33fbaa35](../propositions/lk-33fbaa35-bc2b-482c-9164-0c8da5cb8375.json) | `ab26def856685cbf` |
| lk-12e9d80a | [lk-5572140c](../propositions/lk-5572140c-b222-44ef-94a8-91695ede766a.json) | `ece29dcdeabc055a` |
| lk-12e9d80a | [lk-cf9eb3f8](../propositions/lk-cf9eb3f8-e3fa-4f09-b692-e27f442c74d0.json) | `82f960a316208648` |
| lk-12e9d80a | [lk-e6ebc07a](../propositions/lk-e6ebc07a-ea42-4097-a8cb-4217393b1ea0.json) | `a9bdc2553c6817a2` |
| lk-a182b388 | [lk-0278c67e](../propositions/lk-0278c67e-50ae-4705-bddc-3bce656a4326.json) | `c9836ca2cd6c3fff` |
| lk-a182b388 | [lk-0d81391b](../propositions/lk-0d81391b-96f8-4ad0-a5ab-cbafe2471fdb.json) | `002391444ad0c857` |
| lk-a182b388 | [lk-2e1297a7](../propositions/lk-2e1297a7-414a-498e-b80d-5e9cf9056100.json) | `6dff3e21f7de7c2c` |
| lk-a182b388 | [lk-50ded502](../propositions/lk-50ded502-5b39-452b-b084-31268d12d1c6.json) | `30deeb0138ac74df` |
| lk-a182b388 | [lk-815ee910](../propositions/lk-815ee910-ae5e-40dc-aa7d-4e9971d87268.json) | `d05212da0264796c` |
| lk-a182b388 | [lk-8dabebc2](../propositions/lk-8dabebc2-248f-4677-99ea-5bae7f1b2b69.json) | `dca16f9a469815a7` |
| lk-a182b388 | [lk-f63f2b2d](../propositions/lk-f63f2b2d-84d3-44ed-933e-ef8fca417844.json) | `9e3b51a7f7d4c652` |
| lk-49b2896c | [lk-403c9fcd](../propositions/lk-403c9fcd-f68c-4af1-9ca3-02558fa4e928.json) | `b5ee8185459c225d` |
| lk-49b2896c | [lk-5a867730](../propositions/lk-5a867730-84f6-43e3-a71b-56fa6905115d.json) | `020f2692be35709b` |
| lk-49b2896c | [lk-6e6f697a](../propositions/lk-6e6f697a-a84c-4a5f-b608-ac1331eb2997.json) | `c44d2dfba541c6b4` |
| lk-6733a4fd | [lk-6733a4fd](../propositions/lk-6733a4fd-805b-458e-82de-a9de4349f4d0.json) | `1394c31eeabe33b8` |
| lk-90619c70 | [lk-90619c70](../propositions/lk-90619c70-a9c9-454c-afb2-0fc26dcd3739.json) | `decd49cad19d811e` |

## Records that stay rejected

| Record | Title | Digest (first 16) |
| --- | --- | --- |
| [lk-34697d72](../propositions/lk-34697d72-1185-4770-b41e-efe8c92e208a.json) | Flemish adaptation premium ministerial decree (2019), art. 6: where the application concerns an existing or new care dwelling (zorgwoning) under art. 4.2.4 of the Flemish Spatial Planning Code, the premium for the care dwelling is calculated on the cost of the works 'mentioned in article 6 of this decree' (a self-reference in the archived text; presumably the eligible works of art. 5) whether they concern the main housing unit, the subordinate housing unit or both | `adc32ddbb09ffc31` |
| [lk-b39f1a7d](../propositions/lk-b39f1a7d-e8d2-4c71-9a3b-f1e7a9c20001.json) | CRA conformity assessment body liability insurance | `ad48b0ca5aa776f1` |
| [lk-bc71f0a2](../propositions/lk-bc71f0a2-a37b-4ce2-9d81-b6c21f3a0001.json) | CRA module H planned quality system changes | `5262a5ffd4edd970` |
| [lk-c2b9e1a7](../propositions/lk-c2b9e1a7-a71c-4bd3-9e82-c8d2a7f10009.json) | CRA Commission evaluation cycle | `f876cc56f44d3dce` |
| [lk-c71e8a4b](../propositions/lk-c71e8a4b-e8d2-4c71-9a3b-f1e7a9c20002.json) | CRA notification application without accreditation certificate | `0b3bf8fb65c1784c` |
| [lk-c9d2e7a1](../propositions/lk-c9d2e7a1-c7b1-48d3-9a2e-b7c1d9a30003.json) | CRA and high-risk AI cybersecurity conformity | `fc7ec3bd100d3308` |
| [lk-d1b4e8c2](../propositions/lk-d1b4e8c2-c7b1-48d3-9a2e-b7c1d9a30001.json) | CRA critical product fallback conformity assessment | `dc2f0aacbae0db4d` |
| [lk-d9a1f2c8](../propositions/lk-d9a1f2c8-e8d2-4c71-9a3b-f1e7a9c20003.json) | CRA coordinated market surveillance sweeps | `bc00baa21a70c9e3` |
| [lk-e9d7b1c2](../propositions/lk-e9d7b1c2-a71c-4bd3-9e82-c8d2a7f1000a.json) | CRA Annex IV smart meter gateway category | `e5d4ec9de0a69f94` |
| [lk-eae1d8c0](../propositions/lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270.json) | Brussels road-works decree of 4 April 2019, art. 8 (entry into force deferred by art. 49, par. 2, 2°, a)): the authority competent for road authorisations and concessions, parking permits, concessions and reservations, night-work authorisations, police orders limiting or banning traffic, supplementary traffic regulations and decisions imposing vehicle routes uploads those adopted after the decree's entry into force into the IT system (Osiris) | `56b8cadaaedfca4a` |
| [lk-f6d2a319](../propositions/lk-f6d2a319-a37b-4ce2-9d81-b6c21f3a0002.json) | CRA module H periodic audits | `35e8721a407a4918` |
| [lk-f8c1d3a7](../propositions/lk-f8c1d3a7-e8d2-4c71-9a3b-f1e7a9c20005.json) | CRA full quality assurance documentation | `59cf4aadf38cbe98` |
| [lk-8c821449](../propositions/lk-8c821449-f71c-44d4-b0aa-727d30648191.json) | AREI Book 3 Dutch wording substitutions in articles 2–8 | `38fdef5820fcc64a` |
| [lk-bdd58f43](../propositions/lk-bdd58f43-6933-4f82-b34f-4157b575d534.json) | AREI Book 3 Dutch wording substitutions in articles 10–18 | `33c6be93f47473ca` |
| [lk-c820c7bc](../propositions/lk-c820c7bc-dce2-48f5-8ee3-1d3ac255ed67.json) | AREI Book 3 Dutch wording substitutions in articles 22 and 27 | `99491c4c2438d569` |
| [lk-ec1d2af8](../propositions/lk-ec1d2af8-7452-42e5-bf1f-c91f7b26435f.json) | AREI Book 3 restructuring of subsection 7.1.6.3(d.8) | `b437b990856961cc` |
