# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written. Digest-bearing claims and limitations remain intact and may contain prior reviewer commentary; never attest blindness after seeing such conclusions.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 13.6,
  "detail": "run by the remote factory executor at e0fbe20c6f9116636bcf0e44a170d42f12b1d7ae"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.2,
  "detail": "run by the remote factory executor at e0fbe20c6f9116636bcf0e44a170d42f12b1d7ae"
 }
]
```

## lk-ebaeb37e-f821-4968-9fc4-3bca52e7b2f5

- inputSha256: `f6ed6fd635fcccd355de0fe0601d406497927da9a129b86d8259667abc2958ef`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-70b52d584cba3c1f34e5f66e (context), flemish-vlarem-ii-1995/p-91bc893f83584fa577bba9d1 (cited), flemish-vlarem-ii-1995/p-64ef32f62e7ec7914f0fd324 (context), flemish-vlarem-ii-1995/p-6a3bd49f96fdb3952fc362ab (context), flemish-vlarem-ii-1995/p-2b117a3c631a218be58e4879 (cited), flemish-vlarem-ii-1995/p-ca42a605987291f637c72337 (context), flemish-vlarem-ii-1995/p-7aa8ed764fc42c9522e1b621 (context), flemish-vlarem-ii-1995/p-856abbf196f87981d9073c1f (cited), flemish-vlarem-ii-1995/p-efef336957444a5005b069c4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ebaeb37e-f821-4968-9fc4-3bca52e7b2f5","kind":"obligation","title":"VLAREM II art. 5.16.4.4.7, § 5, second subparagraph, second sentence (LPG refuelling stations that are not publicly accessible; version from 1 October 2019): the dispenser must be capable of being interrupted at any moment by closing the controlled valve of art. 5.16.4.4.4, § 10, 1°","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-91bc893f83584fa577bba9d1","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.7. (vanaf 2019-10-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b117a3c631a218be58e4879","versionStart":"2019-10-01","quote":"Bij niet publiek toegankelijke bevoorradingsstations moet de verdeelzuil op elk ogenblik onderbroken kunnen worden door de gestuurde afsluiter te sluiten, vermeld in artikel 5.16.4.4.4, § 10, 1°."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"Voor niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg, gelden de volgende algemene voorwaarden:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling."}],"actor":{"text":"Operator of an LPG refuelling station that is not publicly accessible.","evidenceIds":["e3","e4"]},"action":{"text":"Makes sure the dispenser can be interrupted at any moment by closing the controlled valve of art. 5.16.4.4.4, § 10, 1°.","evidenceIds":["e3"]},"conditions":[{"text":"The station is not publicly accessible; for LPG stations the use of the dispenser is reported automatically in the control cabin and must be interruptible from there, which is not claimed here.","evidenceIds":["e3"]},{"text":"The valve is the normally closed controlled valve of art. 5.16.4.4.4, § 10, 1° (stated in lk-a9f9a4c4-b327-4670-9376-573b92dccd36).","evidenceIds":["e3"]},{"text":"Subsection 5.16.4.4 sets conditions for the non-household filling of portable containers and the refuelling of motor vehicles with LPG (art. 5.16.4.4.0, opening words).","evidenceIds":["e4"]}],"exceptions":[{"text":"The environmental permit may impose, for refuelling vehicles that stay within the company and are refuelled with LPG on site, conditions that deviate from subsection 5.16.4.4 (art. 5.16.4.4.0, 6°).","evidenceIds":["e5"]}],"timing":[{"text":"Interruption possible 'at any moment'; article version from 1 October 2019.","evidenceIds":["e1","e3"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995). Force: the archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows arts. 5.16.4.4.0, 5.16.4.4.4 and 5.16.4.4.7 in the versions from 1 October 2019 (art. 5.16.4.4.7 also as an undated copy with the same wording) with an open end and the quoted wording; the Official Gazette texts of the amending decrees were not read, and force on 23 December 2026 was not verified.","The archive holds art. 5.16.4.4.7 twice with identical wording (a version headed '(vanaf 2019-10-01)' and one headed '(vanaf )'); this record cites the dated version. The extract does not define 'niet publiek toegankelijk bevoorradingsstation' or 'gepaste opleiding'; whether a given company station is classified, in which rubric and class, and whether a permit sets other conditions was not determined. For underground tanks or pipes, art. 5.16.4.4.10, § 2 also lets the permit deviate for vehicles that stay within the company (read as context).","For Flie: whether a company fuelling point is such a station depends on its classification and permit, which Flie cannot verify; Flie may at most show these conditions as advice and record the office's own data on the station.","LR5 improvement 2026-12-24: split from lk-a2f8abd3-ea81-4516-bff3-d9dde7111ffe, which two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-e270cd106589c57194ffd7dd) found joined two independently amendable rules of art. 5.16.4.4.7, § 5 (who may put the dispenser into service, first subparagraph, and the interruption by the controlled valve, second subparagraph); this record states the interruption rule of the second subparagraph, second sentence. Quotations re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a2f8abd3-ea81-4516-bff3-d9dde7111ffe","evidenceIds":["e1"],"note":"Atomic successor for the interruption of the dispenser at a station that is not publicly accessible."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e1","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II Arts. 5.16.4.4.7 and 5.16.4.4.0. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a

- inputSha256: `5bf802eb97e99332c422b0a7cd5cccab9ade8e30b5a8bea43343300ee245ca0c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5ad147a377f2db4c0ea67b11 (context), flemish-vlarem-ii-1995/p-f289fe1ffb5ee0adb958e3b1 (cited), flemish-vlarem-ii-1995/p-af0b0f3ae797ef9bb50013eb (context), flemish-vlarem-ii-1995/p-5e16bd475214ec7e16606597 (context), flemish-vlarem-ii-1995/p-96c670cf8f08b43a3ea7fe58 (cited), flemish-vlarem-ii-1995/p-da4e59eb4615ddfcd60b4639 (context), flemish-vlarem-ii-1995/p-f6be92769453c9643f4fb0e2 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (cited), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (context), flemish-vlarem-ii-1995/p-47b41c6dcc4cef7f7b796aea (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (cited), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-59d3933244af80437ad06d9b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-51bbddf11ef40c0360f1cb2d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-814a94a09a6922dd4e00b772 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-5c0d9e370c39e0b3a60adb8a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-61371e13016bacd8fedfe83b (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4ca230b1b45025fe312cb2ee (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-c58a930106ad01ecd8b01e38 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a","kind":"obligation","title":"VLAREM II art. 5.16.3.3, § 3, 1° (version from 1 January 2026): operations connected with refrigeration installations or heat pumps where refrigerant may escape must be carried out by competent refrigeration technicians","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f289fe1ffb5ee0adb958e3b1","versionStart":"2026-01-01","quote":"ART. 5.16.3.3. (vanaf 2026-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"1° de bewerkingen die verband houden met koelin­stallaties of warmtepompen en waarbij de mogelijkheid tot het ontsnap­pen van koelmiddel bestaat, moeten worden uitge­voerd door bevoegde koeltechnici;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f587e773f780f5c9fe9d66f","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)][en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b9250e64cd084b951f8e0775","quote":"5.16.3.3. (01/01/2026 - ...)"},{"id":"e8","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4ca230b1b45025fe312cb2ee","versionId":"1533300","versionStart":"2026-12-12","quote":"\"bevoegde koeltechnicus\" : een technicus die is aangewezen om werkzaamheden aan koelinstallaties en warmtepompen op een verantwoorde manier uit te voeren, ofwel rechtstreeks door de exploitant, ofwel door het koeltechnisch bedrijf dat werkzaamheden aan de koelinstallatie of de warmtepomp uitvoert. Bij het uitvoeren van de werkzaamheden aan koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen als vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, en artikel 6.8.1.1, beschikt de bevoegde koeltechnicus bovendien over een erkenning als koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL voor de desbetreffende categorie I, II, III of IV;"}],"actor":{"text":"Operator of the refrigeration installation or heat pump.","evidenceIds":["e2","e3"]},"action":{"text":"Have operations connected with refrigeration installations or heat pumps, where refrigerant may escape, carried out by competent refrigeration technicians.","evidenceIds":["e2"]},"conditions":[{"text":"Section 5.16.3 applies to the classified establishments of sub-rubric 16.3 of the classification list. Art. 6.8.1.2, fourth subparagraph, applies § 3, 1° to 3°, also to fixed installations of section 6.8.1 (non-classified stationary refrigeration installations and heat pumps) using fluorinated greenhouse gases or ozone-depleting substances, except hermetically sealed systems of 500 W installed motive power or less.","evidenceIds":["e3","e4","e5","e6"]},{"text":"A 'competent refrigeration technician' (bevoegde koeltechnicus, art. 1.1.2) is a technician designated, by the operator or by the refrigeration company doing the work, to work responsibly on refrigeration installations and heat pumps. For the work of art. 5.2.2.5.2, § 9, art. 5.16.3.3, § 1bis, and art. 6.8.1.1 on installations with fluorinated greenhouse gases or ozone-depleting substances, that technician must also hold the recognition as refrigeration technician of VLAREL art. 6, 2°, e), for the category concerned.","evidenceIds":["e8"]}],"timing":[{"text":"Version from 1 January 2026, still the version listed in the Codex copy of the versions in force on 13 December 2026.","evidenceIds":["e1","e7"]}],"limitations":["§ 3 is written in the passive and does not name who must act. The operator is read as the actor because section 5.16.3 sets conditions for operating the installation; duties of the refrigeration company or technician under other provisions are not covered here.","The recognition, certificate and company requirements for stationary installations with fluorinated greenhouse gases or ozone-depleting substances are in § 1bis (lk-f64d21e3-c05c-452a-a406-279fc0d93d6c) and, for non-classified installations, art. 6.8.1.1 (lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69).","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); article 5.16.3.3 is shown in the version 'vanaf 2026-01-01'. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 shows the same version and the same wording of § 3, 1° to 3°. Later amendments and the Belgian Official Gazette were not checked.","The extension to non-classified installations is stated in lk-d21f2907-e579-4274-b4ee-6bf044251d45. Whether a given installation is classified was not assessed. The EU F-gas rules apply in parallel.","LR5 improvement 2026-12-23: split from lk-321b50e7-4590-42b1-a1cf-13bb53df0368; states only the reservation of § 3, 1°, to competent refrigeration technicians.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-321b50e7-4590-42b1-a1cf-13bb53df0368","evidenceIds":["e2"],"note":"Atomic successor: the reservation of § 3, 1°, to competent refrigeration technicians."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e8","e1","e2","e3"],"note":"Latest start among the parts the record relies on: the definition of a competent refrigeration technician quoted from Art. 1.1.2 stands in its version from 12 December 2026. Art. 5.16.3.3 stands in the archived Codex Vlaanderen in its version from 1 January 2026, so for the main rule the date is later than strictly necessary. The scope provisions quoted with it are older or undated. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-eeb5571d-c9fe-4113-a95e-64b13acde096

- inputSha256: `6eab9b0b26626b3ddb00794d4f725eb7600a18f16e062c7b64bc9bf71d021ff3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9394f3dcd2d465bc22b58fdc (context), flemish-vlarem-ii-1995/p-4ce6a96f227813279c4c5d42 (cited), flemish-vlarem-ii-1995/p-d43225701d011130d74ead4c (cited), flemish-vlarem-ii-1995/p-8ebfced2e761c6e9bc7b8a58 (cited), flemish-vlarem-ii-1995/p-e8448aba6c102db380061212 (context), flemish-vlarem-ii-1995/p-df3169f40aa954844459463c (context), flemish-vlarem-ii-1995/p-21738c00dcb7662a02e1193b (cited), flemish-vlarem-ii-1995/p-e1792b638f9a25af1c84645e (cited), flemish-vlarem-ii-1995/p-9a9ca853e71ca12902216ac6 (cited), flemish-vlarem-ii-1995/p-b8378bec699a701a62f7a188 (cited), flemish-vlarem-ii-1995/p-5747bc46679de8f31a8266e5 (context), flemish-vlarem-ii-1995/p-0b061f507b0a41faca9eaf0c (context), flemish-vlarem-ii-1995/p-6d9444f521eefa692a5278f7 (cited), flemish-vlarem-ii-1995/p-45297ed4abecc1046b30513c (context), flemish-vlarem-ii-1995/p-deb739e4b81d0eb1ef5ff88c (context), flemish-vlarem-ii-1995/p-a99c9ab1465af4273f538671 (cited), flemish-vlarem-ii-1995/p-2fef7b8a5a12d5e6c49fa4e2 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-58d80095f69d3ade95b76b0f (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-318b775b2aa503d04fa0bc85 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-c5f5f5ee1f4b0f3f5f81eb28 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eeb5571d-c9fe-4113-a95e-64b13acde096","kind":"obligation","title":"VLAREM II art. 4.5.4.1 §§ 1 and 2 (existing class 1 or 2 installations, version from 23 February 2017), with annexes 4.5.2 and 4.5.3: when a limited acoustic study finds an excess of the guide values of annex 4.5.4, 4.5.5 and/or 2.2.2 caused by the installation, the supervisor may require a full acoustic study at the operator's cost; if the full study shows the specific noise in the open air exceeds the annex 4.5.4 guide value by 10 dB(A) or more, the operator must draw up and carry out a remediation plan under annex 4.5.3 at its own cost (the separate power of the permitting authority under § 3 to impose a plan for an excess below 10 dB(A) is noted, not claimed); not during the actual construction, demolition or road works (art. 4.5.1.1, § 2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ce6a96f227813279c4c5d42","versionStart":"2017-02-23","quote":"§ 1. Indien volgens een beperkt akoestisch onderzoek een door de inrichting veroorzaakte overschrijding van de in bijlage 4.5.4, 4.5.5 en/of bijlage 2.2.2 bij dit besluit bepaalde richtwaarden wordt vastgesteld, kan de toezichthouder de exploitant(en) verplichten tot uitvoering van een volledig akoestisch onderzoek en dit op kosten van de exploitant(en)."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ce6a96f227813279c4c5d42","versionStart":"2017-02-23","quote":"kan de toezichthouder de exploitant(en) verplichten tot uitvoering van een volledig akoestisch onderzoek en dit op kosten van de exploitant(en)."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d43225701d011130d74ead4c","versionStart":"2017-02-23","quote":"§ 2. Indien het volledige akoestische onderzoek, bedoeld in § 1, uitwijst dat het specifieke geluid in open lucht voortgebracht door de inrichting(en) de in bijlage 4.5.4 bij dit besluit bedoelde richtwaarde met 10 dB(A) of meer overschrijdt, moet(en) de exploitant(en) van de betrokken inrichting(en) op zijn (hun) kosten een saneringsplan opstellen en uitvoeren overeenkomstig de bepalingen van bijlage 4.5.3 bij dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8ebfced2e761c6e9bc7b8a58","versionStart":"2017-02-23","quote":"de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden met minder dan 10 dB(A) overschrijdt, kan de vergunningverlenende overheid"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8ebfced2e761c6e9bc7b8a58","versionStart":"2017-02-23","quote":"een saneringsplan ter uitvoering opleggen overeenkomstig de bepalingen van bijlage 4.5.3 bij dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21738c00dcb7662a02e1193b","versionStart":"2017-02-23","quote":"Een volledig akoestisch onderzoek wordt uitgevoerd door een milieudeskundige, erkend in de discipline geluid en trillingen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21738c00dcb7662a02e1193b","versionStart":"2017-02-23","quote":"Het volledige akoestische onderzoek wordt door de exploitant in drie exemplaren toegestuurd aan de vergunningverlenende overheid, die het ter beoordeling en goedkeuring voorlegt aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9a9ca853e71ca12902216ac6","versionStart":"2017-02-23","quote":"Het saneringsplan of ontwerp-saneringsplan wordt opgesteld in overleg met een milieudeskundige, erkend in de discipline geluid en trillingen. Het wordt ondertekend door deze milieudeskundige en de exploitant die zich hierdoor akkoord verklaart met de inhoud."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9a9ca853e71ca12902216ac6","versionStart":"2017-02-23","quote":"Het saneringsplan wordt door de exploitant in drie exemplaren toegestuurd aan de vergunningverlenende overheid"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b8378bec699a701a62f7a188","versionStart":"2017-02-23","quote":"Na de beoordeling en de goedkeuring, bedoeld in artikel 2 van deze bijlage, vat de exploitant de uitvoering van het saneringsplan onmiddellijk aan."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1792b638f9a25af1c84645e","versionStart":"2017-02-23","quote":"Het bevat eveneens een voorstel betreffende de uitvoeringstermijnen van de voorgestelde saneringsmaatregelen."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d9444f521eefa692a5278f7","versionStart":"2022-11-26","quote":"§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21738c00dcb7662a02e1193b","versionStart":"2017-02-23","quote":"Mits toestemming van de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving en op verantwoordelijkheid van de milieudeskundige, erkend in de discipline geluid en trillingen, mogen evenwel bepaalde metingen door de exploitant worden uitgevoerd."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9a9ca853e71ca12902216ac6","versionStart":"2017-02-23","quote":"die het ter beoordeling en goedkeuring voorlegt aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a99c9ab1465af4273f538671","quote":"Afdeling 4.5.3. [Voorwaarden voor nieuwe inrichtingen van klasse 1 en 2 en voor veranderingen van bestaande inrichtingen van klasse 1 en 2]"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a99c9ab1465af4273f538671","quote":"Afdeling 4.5.4. [Voorwaarden voor bestaande inrichtingen van klasse 1 en 2]"},{"id":"e17","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-318b775b2aa503d04fa0bc85","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"bestaande ingedeelde inrichting\": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:"}],"actor":{"text":"The operator of an existing classified installation of class 1 or 2 (section 4.5.4 of VLAREM II).","evidenceIds":["e3"]},"action":{"text":"Draws up and carries out, at its own cost, a remediation plan under annex 4.5.3 when a full acoustic study shows that the specific noise in the open air exceeds the annex 4.5.4 guide value by 10 dB(A) or more.","evidenceIds":["e3"]},"conditions":[{"text":"The full acoustic study may be required by the supervisor (toezichthouder), at the operator's cost, after a limited acoustic study finds an excess, caused by the installation, of the guide values of annex 4.5.4, 4.5.5 and/or annex 2.2.2.","evidenceIds":["e1","e2"]},{"text":"Annex 4.5.2, art. 2: the full acoustic study is carried out by an environmental expert recognised in the discipline noise and vibrations; with the consent of the Environment department competent for the environmental permit and of the department competent for environmental enforcement, and under that expert's responsibility, certain measurements may be carried out by the operator. The operator sends the study in three copies to the permitting authority, which submits it for assessment and approval to those two departments.","evidenceIds":["e6","e13","e7"]},{"text":"Annex 4.5.3, art. 1 and 2: the remediation plan is drawn up in consultation with such an expert, signed by the expert and the operator, contains a proposal for implementation deadlines, and is sent by the operator in three copies to the permitting authority, which submits it for assessment and approval to the same two departments.","evidenceIds":["e8","e11","e9","e14"]},{"text":"Section 4.5.4 is headed 'Voorwaarden voor bestaande inrichtingen van klasse 1 en 2'; section 4.5.3 covers new class 1 or 2 installations and changes to existing ones. Art. 1.1.2 (version from 12 December 2026) defines 'bestaande ingedeelde inrichting', unless the decree provides otherwise, mainly by reference to permits, applications or operation around 1 January 1993; whether that definition fixes what is 'existing' for section 4.5.4, and how a changed part is treated, is not concluded here.","evidenceIds":["e15","e16","e17"]}],"exceptions":[{"text":"Art. 4.5.1.1, § 2 (version from 26 November 2022): sections 4.5.2 to 4.5.5 apply unless this decree makes other provisions for certain categories of installations, and not during the actual construction, demolition or road works ('uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken').","evidenceIds":["e12"]}],"timing":[{"text":"After assessment and approval, the operator starts carrying out the remediation plan immediately.","evidenceIds":["e10"]}],"quantities":[{"text":"Threshold of 10 dB(A) over the annex 4.5.4 guide value: at 10 dB(A) or more the operator must draw up and carry out a remediation plan (§ 2, the duty stated in the action). Below 10 dB(A) § 2 imposes no plan; under the separate discretionary branch of § 3, which is not a condition of the § 2 duty, the permitting authority may impose a remediation plan under annex 4.5.3, on the advice of the Environment department competent for the environmental permit (class 1) or of that department and the competent municipal environment service (class 2).","evidenceIds":["e3","e4","e5"]}],"limitations":["Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.5.4.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.5.4.1 and of annexes 4.5.2 and 4.5.3 (all from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.5.4.1 or annexes 4.5.2 and 4.5.3. The versions from 23 February 2017 come from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 239 (p-5d1edbf265ace02c524795bd) renames the advising division in art. 4.5.4.1 § 3 and replaces 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit' in § 4, third paragraph, and its arts. 533 and 534 (p-c5c343945f33c9a3b43a10ec, p-fd68d876f2c4bd7be0b79790) rename the division in art. 2 of annexes 4.5.2 and 4.5.3. The decrees that wrote the rest of the wording were not traced in the archive, so that wording still rests on Codex.","Force check: the later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) lists the same single versions of art. 4.5.4.1 (from 23 February 2017) and art. 4.5.1.1 (from 26 November 2022), word for word identical; the Official Gazette texts were not read.","Scope: existing classified installations of class 1 or 2 only (section 4.5.4). Whether a company's yard, workshop or crushing installation is class 1 or 2 depends on the classification list (annex 1) and its permit; which works count as 'eigenlijke bouw-, sloop- of wegenwerken' is not concluded.","§ 5 of art. 4.5.4.1 (p-6944328d13c8ad2c885655ad, read) provides that, where an installation's open-air noise is incidental, fluctuating, intermittent or impulsive, the guide values of annex 4.5.5 are applied to the applicable value, which is the annex 4.5.4 guide value for the various areas. For such noise, § 5 may therefore bear on the guide value against which the 10 dB(A) threshold of § 2 is measured; annex 4.5.5 was not read and that outcome is not concluded here. Annexes 4.5.2 (p-df3169f40aa954844459463c, p-21738c00dcb7662a02e1193b) and 4.5.3 (p-e1792b638f9a25af1c84645e, p-9a9ca853e71ca12902216ac6, p-b8378bec699a701a62f7a188) were read; the minimum content of the study (art. 1 of annex 4.5.2) is not repeated here.","The indoor-noise duty of § 4 is a separate record, lk-69b5cdc1-de6f-4fa3-94e9-b7c312cec20a.","For Flie: Flie may at most hold the permit, any acoustic study and a remediation-plan deadline as documents and dates the office enters; it must not assess noise compliance.","LR5 improvement 2026-12-23: split from the compound record lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c639aee8c61ef8a99578eb2d) found joined the remediation-plan procedure of §§ 1 to 3 with the independent indoor-noise duty of § 4; this record states §§ 1 to 3 with annexes 4.5.2 and 4.5.3, with the scope exclusion of art. 4.5.1.1, § 2 for the actual construction, demolition or road works. Quotations re-read in the archived text. The original keeps its text and history.","LR5 improvement 2026-12-24: after the blind Opus initial reviews of package lp-4807c80498202cf7022451e3, the discretionary § 3 branch (permitting authority may impose a plan below 10 dB(A)) was moved out of the conditions of the operator's § 2 duty into the quantities entry, labelled as a separate branch; the annex conditions now state, as annexes 4.5.2 and 4.5.3, art. 2 say, that the permitting authority submits the study and the plan for assessment and approval to the Environment department competent for the environmental permit and the department competent for environmental enforcement, and that certain measurements may be made by the operator with those departments' consent. Quotations e13 and e14 re-read in the archived text.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp, after a blind Opus final review (claude-w25-rev-a, package lp-916572c054756b06fc397281)): the title now names §§ 1 and 2 and notes the separate § 3 power of the permitting authority instead of stating it as part of the rule; a condition names the section headings of 4.5.3 and 4.5.4 and the art. 1.1.2 definition of 'bestaande ingedeelde inrichting', quoted from the archived texts, without concluding which installations count as existing for section 4.5.4.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp, after the blind Opus final reviews of package lp-84bc308495602d780a299ab2, claude-w25-rev-a): the note on art. 4.5.4.1, § 5 now states what § 5 provides and that it may bear on the guide value used for the § 2 threshold, without concluding the outcome; re-read in the archived VLAREM II text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d","evidenceIds":["e1","e3","e4"],"note":"Atomic successor: art. 4.5.4.1 §§ 1-3, full acoustic study and remediation plan for existing class 1 or 2 installations."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e17","e1","e6","e8","e12"],"note":"Latest start among the parts the record relies on: the definition of an existing classified installation quoted from Art. 1.1.2 stands in its version from 12 December 2026. Art. 4.5.4.1, like annexes 4.5.2 and 4.5.3, stands in the archived Codex Vlaanderen in its version from 23 February 2017, so for the main rule the date is later than strictly necessary. Art. 4.5.1.1, with the exclusion for construction works, dates from 26 November 2022. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f1315dac-d94a-4569-abb4-36d3bcf74e9d

- inputSha256: `ce4b68fc9ca5b0fdab127f7e2dd9bf177291e1ae25e93bdd56cf4626ed05bf12`
- dependencyDigests: `{"lk-ae0bc4f1-359c-4106-be16-b08ea012be19": "81cf59bf8ac4ab194e49680bb21dbfb3ba05e2e1656057b15725d0c6268ccae2"}`
- passages: flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (context), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (cited), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (context), flemish-vlarem-ii-1995/p-e92807ab558357bc2f583004 (context), flemish-vlarem-ii-1995/p-0cd32d96f43fa77ac217e2da (cited), flemish-vlarem-ii-1995/p-a334f56fc28a46f47841e213 (context), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (cited), flemish-vlarem-ii-1995/p-32516b8808a4cc800890d9b7 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f1315dac-d94a-4569-abb4-36d3bcf74e9d","kind":"prohibition","title":"VLAREM II, art. 5.17.3.3.2, § 3: no decanting into portable containers in the store or within its separation zones","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0cd32d96f43fa77ac217e2da","versionStart":"2015-06-01","quote":"§3. In de opslagplaatsen en in de zones die begrensd zijn door de scheidingsafstanden en de schermen, vermeld in artikel 5.17.3.3.3, is het verboden overtappingsoperaties in verplaatsbare recipiënten uit te voeren."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fe78480dc4a2bd4933e81a44","versionStart":"2015-06-01","quote":"ART. 5.17.3.3.2. (vanaf 2015-06-01)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3,"}],"actor":{"text":"The operator of a store of dangerous gases in fixed tanks to which subsection 5.17.3.3 applies.","evidenceIds":["e1","e2"]},"action":{"text":"Does not carry out or allow decanting into portable containers.","evidenceIds":["e2"]},"conditions":[{"text":"The prohibition covers the stores and the zones bounded by the separation distances and screens of art. 5.17.3.3.3.","evidenceIds":["e2"]}],"timing":[{"text":"The quoted article version is dated from 1 June 2015.","evidenceIds":["e3"]},{"text":"For existing storage with less strict current conditions, art. 3.2.3.3 applies stricter rules of this article that result from the adaptation to the CLP Regulation from 1 June 2018.","evidenceIds":["e4"]}],"limitations":["The text states the prohibition without naming an actor; naming the operator is a reading of the scope article.","For liquefied commercial propane and butane, VLAREM II refers to the royal decree of 21 October 1968. Whether that decree still applies in Flanders is unsettled in the archived sources: Justel records its repeal from 1993 and also the annulment of the repealing decree by the Council of State (judgment 52.260 of 16 March 1995). The matter stays UNKNOWN here (open question Q-1b9e957f-df6d-4612-8d9b-2cb628dfbbb0).","The record does not show that a particular tank or depot is classified or complies.","Read in the archived Codex text of VLAREM II. The Official Gazette texts of the decrees that set these article versions were not read.","Split on 23 December 2026 from lk-2a2ca13d-80ad-407d-9928-14c72c57f101; this record states only the prohibition of decanting (art. 5.17.3.3.2, § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2a2ca13d-80ad-407d-9928-14c72c57f101","evidenceIds":["e2"],"note":"Atomic successor: the prohibition of decanting (art. 5.17.3.3.2, § 3)."},{"type":"DEPENDS_ON","target":"lk-ae0bc4f1-359c-4106-be16-b08ea012be19","evidenceIds":["e2"],"note":"Applies within the scope of subsection 5.17.3.3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-06-01","evidenceIds":["e4","e3","e2"],"note":"VLAREM II art. 5.17.3.3.2 has its quoted wording from 1 June 2015. Art. 3.2.3.3 applies the stricter rules of that article to existing storage only from 1 June 2018; that later date is used because the record covers new and existing stores. For stores that were not existing storage the prohibition applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f19501a5-8b3c-4da5-bab6-cf4581c2a784

- inputSha256: `9a801cab075b8a9d9b1a95e136acbde22b591d4605299a8894509376c7ab06f3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-828d7ad8ea2c749d7bd6f9c3 (context), flemish-vlarem-ii-1995/p-e4e8467aea254ac8e24cf2f6 (cited), flemish-vlarem-ii-1995/p-f4ac3bfd3860f038edeae7ea (context), flemish-vlarem-ii-1995/p-f6480546b3323e0e3525f091 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (cited), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f19501a5-8b3c-4da5-bab6-cf4581c2a784","kind":"obligation","title":"VLAREM II art. 5.60.5, second paragraph, 1° (version from 23 February 2017), rubric 60 filling of ponds by hydraulic spraying (opspuiten): unless the environmental permit provides otherwise, overall slopes not steeper than 1:7 with no local layers over 5 m thick steeper than 1:4, spraying from the foot of the slopes and in layers, compaction and sowing or planting within three months of the parts above water, and, when filling from an existing underwater berm, a safety zone between slope foot and berm edge at least as wide as the pond depth below the berm and at least 10 m","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn voor de exploitant bij een opvulling van waterplassen de volgende voorwaarden van toepassing:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"1° bij een opvulling door middel van opspuiten:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"a) de globale hellingsgraad van de hellingen mag niet steiler zijn dan 1:7 en er mogen lokaal geen lagen met een dikte van meer dan vijf meter en een hellingsgraad van meer dan 1:4 voorkomen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"b) het opspuiten wordt gedaan vanaf de voet van de hellingen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"c) het opspuiten wordt in lagen uitgevoerd. Daarvoor wordt de spuitmond voldoende vaak verplaatst, eerst in de lengterichting van de helling en daarna stapsgewijs dwars op de helling;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"d) de delen van de definitieve hellingen en de lagen die boven het waterpeil komen, worden voldoende verdicht zodat de stabiliteit ervan verzekerd is;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"e) de delen van de definitieve hellingen die boven het waterpeil komen, worden binnen drie maanden na de realisatie ervan ingezaaid of aangeplant;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"f) als er wordt opgevuld vanop een bestaande berm onder water, wordt er een veiligheidszone in stand gehouden tussen de voet van de helling en de rand van de berm. De breedte van de veiligheidszone is minstens gelijk aan de diepte van de plas onder de berm, met een minimum van tien meter;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst."},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling."},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2."},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren."},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek."},{"id":"e16","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend."}],"actor":{"text":"The operator of an installation classified under rubric 60 that fills a pond (waterplas) by spraying.","evidenceIds":["e1","e2","e9"]},"action":{"text":"Keeps the slopes within the gradient limits, sprays from the foot of the slopes and in layers (moving the nozzle often enough, first along the slope and then stepwise across it), compacts the parts of the final slopes and layers above water level, sows or plants the parts of the final slopes above water level, and keeps the safety zone when filling from an existing underwater berm.","evidenceIds":["e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"The pond is filled by spraying (opspuiten).","evidenceIds":["e2"]},{"text":"The safety-zone rule applies when filling from an existing underwater berm.","evidenceIds":["e8"]},{"text":"Scope: chapter 5.60 of VLAREM II applies only to installations classified under rubric 60 of the classification list (art. 5.60.1).","evidenceIds":["e9"]},{"text":"Rubric 60 (version from 3 November 2026) covers the whole or partial filling of quarries, excavations and other pits, a pit being a hollow made in the ground (including water bodies and ponds, with or without water) whose deepest point, measured before the first filling, lies at least 1.5 m below ground level; capacity 1,000 to 10,000 m³ is class 2 and more than 10,000 m³ class 1. The rubric lists no class below 1,000 m³.","evidenceIds":["e16","e10","e11","e12"]}],"exceptions":[{"text":"The environmental permit for the operation of the classified installation provides otherwise.","evidenceIds":["e1"]},{"text":"Not rubric 60 (and so not chapter 5.60): filling with waste, which falls under rubric 2.","evidenceIds":["e13"]},{"text":"Not rubric 60: the use of soil materials for functional raising and backfilling above ground level to make land ready for building or to build an earthwork or building.","evidenceIds":["e14"]},{"text":"Not rubric 60: filling, with soil materials that meet the Soil Decree and VLAREBO conditions for use as soil, of below-ground structures (for example cellars) exposed, temporarily or not, during building or demolition works. Backfilling such a structure during building or demolition works with soil fit for use is therefore not a rubric 60 filling.","evidenceIds":["e15"]}],"timing":[{"text":"Parts of the final slopes above water level are sown or planted within three months after they are made.","evidenceIds":["e7"]}],"quantities":[{"text":"Overall slope gradient not steeper than 1:7; no local layers thicker than 5 m with a gradient steeper than 1:4.","evidenceIds":["e3"]},{"text":"Safety zone between the foot of the slope and the edge of the underwater berm: at least the depth of the pond below the berm, minimum 10 m.","evidenceIds":["e8"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-e7fcf27f-a4bb-49b1-8081-b2f591bc40cd after the blind Opus initial reviews of package lp-532444defb52af1c39d4d0dc (sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b); this successor holds only pond filling by spraying (second paragraph, 1°), to which the safety-zone quantity belongs (reviewers' QUANTITY finding); dry filling and pond filling by dry earth moving are held in lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00 and lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.60.5: passages p-416237a464471d35d8601260 and p-4f6bc0869ad801850d8e5d89; art. 5.60.1: passages p-6ff7f8fd95e7e24cd0dc8e2b and p-a9623a5508c473317d0b3977) list art. 5.60.5 and art. 5.60.1 in the version from 23 February 2017 (art. 5.60.1: undated version) with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Art. 5.60.1 (scope): the archived copies show no start date for its version ('(vanaf )'); its bracketed note says it was inserted by the decree of 31 May 2002, art. 4, in force 29 June 2002, and the chapter heading was replaced by the decree of 16 May 2014, art. 415, in force 4 October 2014 (table of contents passage p-1b493723d3a4f33914d905eb). A search of the 13 December 2026 Codex copy for references to chapter 5.60 found no transitional rule for existing installations.","The classification-list rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026, no end date), whose rows keep their columns; the Codex copy of 13 December 2026 lists the same annex part in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505 or p-bc153c37fcd7fc92ab859d2b). Whether a given installation is classified, and in which class, depends on facts (capacity, depth, material, permanence) that the company or its permit establishes; Flie must not conclude that a company or site is classified.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e7fcf27f-a4bb-49b1-8081-b2f591bc40cd","evidenceIds":["e2","e8"],"note":"Atomic successor for pond filling by spraying, art. 5.60.5, second paragraph, 1°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e10","e11","e12","e13","e14","e15","e16"],"note":"Start of the archived Codex Vlaanderen version of the classification list (VLAREM II annex 1, rubrics 57 to 63), the latest version start among the quoted passages. An earlier version of the list may have contained the same words before this date. VLAREM II art. 5.60.5 itself is quoted from its version from 23 February 2017, so the filling rules applied earlier with an earlier rubric 60."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f55b626d-3033-44ed-8e1b-583cfce84d88

- inputSha256: `d5db19a9f4fa31bba83083d74c4065674a0cb9a1b3e8d8227e1d7821b89e9db0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-71769b721271d454f9ad3a02 (context), flemish-vlarem-ii-1995/p-28087a67bb3a6c2f77d3d958 (cited), flemish-vlarem-ii-1995/p-e3e9f070588e63ce582bb01d (context), flemish-vlarem-ii-1995/p-428476a844aaeede9f702335 (context), flemish-vlarem-ii-1995/p-c72543cbe603ddb9a990141e (cited), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (cited), flemish-vlarem-ii-1995/p-e5105981344cd985ee9aa7db (context), flemish-vlarem-ii-1995/p-add271578a63200e28dfba34 (cited), flemish-vlarem-ii-1995/p-937b9f0f68830b2270d5dd03 (context), flemish-vlarem-ii-1995/p-a8b6ecdf5bb49eccf7dff64f (context), flemish-vlarem-ii-1995/p-464746ec4d83dd7210468eb0 (cited), flemish-vlarem-ii-1995/p-026bb255a560453825cf219a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-76d00d45014823a3166ae1f0 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e1549afe69e01a3c7a3eb9b9 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-cf4220667155f539c1545c86 (context), flemish-vlarem-ii-1995/p-231bb9ab807d78c21f35c16c (context), flemish-vlarem-ii-1995/p-5b539a484b5d330c5db0b562 (cited), flemish-vlarem-ii-1995/p-998d2c6ee921c6e952179e6c (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (cited), flemish-vlarem-ii-1995/p-50a3b23eef18fac2d3379951 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f55b626d-3033-44ed-8e1b-583cfce84d88","kind":"prohibition","title":"VLAREM II art. 5.53.2.1 (groundwater extraction, rubric 53): different aquifers may not be connected, neither through several filters in one borehole nor through the space between the well and the borehole wall","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c72543cbe603ddb9a990141e","versionStart":"2022-11-26","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Winning van grondwater"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-add271578a63200e28dfba34","versionStart":"2025-04-08","quote":"De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-464746ec4d83dd7210468eb0","versionStart":"2025-04-08","quote":"De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"(ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e1549afe69e01a3c7a3eb9b9","quote":"5.53.2.1. (... - ...)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5b539a484b5d330c5db0b562","versionStart":"2017-02-23","quote":"(In afwijking van artikel 3.2.1.2, § 3, en tenzij anders vermeld in de desbetreffende bepalingen moeten bestaande inrichtingen aan de strengere en bijkomende voorschriften die door het B.V.R. 19 januari 1999 aan dit besluit worden toegevoegd, voldoen:\n1° vanaf 1 januari 2003 voor de strengere of bijkomende voorschriften die emissie- of constructienormen betreffen;\n2° vanaf 1 januari 2000 voor de strengere of bijkomende voorschriften die geen emissie- of constructienormen betreffen;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06e50ffb12389ad913b211ba","versionStart":"2010-03-05","quote":"Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"de waterbeheersing van mijnverzakkingsgebieden"}],"actor":{"text":"Operator of a classified groundwater extraction (rubric 53) and the company that drills or builds the well. The article names no addressee; both are inferred.","evidenceIds":["e1","e2"]},"action":{"text":"Do not connect different aquifers with each other, neither through several filters in one borehole nor through the space between the well and the wall of the borehole.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.53 applies to the installations of rubric 53 of the classification list, groundwater extraction, which includes dewatering for works and utilities (rubric 53.2) (art. 5.53.1.1 § 1, version from 26 November 2022).","evidenceIds":["e2","e3","e4"]},{"text":"The rules also apply to the monitoring wells (peilputten) that arts. 5.53.4.1 and 5.53.6.2.5 require (versions from 8 April 2025).","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Not classified in rubric 53, and so outside chapter 5.53, if they lie outside protection zone type III: extraction only with a hand, foot or nose pump; extraction of at most 150 m³ a year used only for household purposes; dewatering of at most 150 m³ net a year needed to make or keep the use or operation of structures or sites possible, or for maintenance works on the structures on the site, except the dewatering classified in rubric 53.5, 1° (operation of public roads, tunnels included, or public transport infrastructure) or 53.5, 2° (water control in mining subsidence areas); and dewatering technically necessary for works, utilities or preliminary archaeological research with less than 1,000 m³ a day and less than 10,000 m³ a year, a lowering of the groundwater to at most 4 m below ground level and a period of at most 14 days after start-up (annex 1, version from 3 November 2026). This is no exemption from the rule itself: art. 6.9.1.2 (version from 5 March 2010) imposes the same rule, in the same words, on groundwater extractions and boreholes that are not classified (art. 6.9.0.1).","evidenceIds":["e7","e2","e12","e13","e14","e15"]},{"text":"Drainage at private housing units, or to comply with legal duties for operating installations, public roads (tunnels included) or public transport infrastructure, is not classified in any zone. Chapter 5.53 then does not apply, but art. 6.9.1.2 imposes the same rule where non-classified groundwater extraction or a borehole is involved.","evidenceIds":["e8","e2","e12","e13"]}],"timing":[{"text":"Inserted by the decree of 19 January 1999, art. 240, in force on 1 May 1999 according to the Codex annotation.","evidenceIds":["e9"]},{"text":"The archived Codex lists art. 5.53.2.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026.","evidenceIds":["e1","e10"]},{"text":"Existing installations had to meet the stricter or additional rules added by the decree of 19 January 1999 from 1 January 2003 for emission or construction standards and from 1 January 2000 for other rules, unless otherwise provided (art. 3.2.1.2 § 3).","evidenceIds":["e11"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.53.2.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Drilling, building or changing the well may only be done by a recognised drilling company, unless the activity is outside that recognition: lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80 (art. 5.53.1.2). The code of good practice of annex 5.53.1 gives technical detail and was not compared here.","Groundwater extractions and boreholes that are not classified fall under chapter 6.9: lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f (art. 6.9.1.1, good practice, recognised drilling company and notification) and lk-06e50ffb-1238-4ad9-a3b2-11baa7c49b2b (art. 6.9.1.2, the same three rules as art. 5.53.2.1, in one record). Other borings are the subject of chapter 5.55: lk-42f3425a-bbde-4d8d-8f8b-22b19d60f07d.","Whether this rule is a construction standard (1 January 2003) or another rule (1 January 2000) under the transition for existing installations is not settled by the text; both dates have passed.","The other rules of the article are the separate records lk-df018c77-af11-41cb-8d6b-fc47c68560c7 and lk-0e36440c-21fd-4a27-816b-95aec6f18c8e.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000033; scope, start date and transition added.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-fr8): the first exception now states that art. 6.9.1.2 imposes the same rule on non-classified extractions and boreholes, and names the dewatering of rubric 53.5, 1° and 2°, that the 150 m³ exemption leaves out.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000033","evidenceIds":["e1"],"note":"Atomic successor: art. 5.53.2.1, second sentence (no connection of aquifers)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e4","e7","e8","e14","e15"],"note":"Start of the archived Codex Vlaanderen version of the classification list (VLAREM II annex 1, rubrics 46 to 56), the latest version start among the quoted passages. An earlier version of the list may have contained the same words before this date. The prohibition in VLAREM II art. 5.53.2.1 itself was inserted with effect from 1 May 1999, so the rule applied earlier with an earlier scope."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of the classification list ends on 25 September 2027, but the archived version from 26 September 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f8382acb-d041-4379-983c-7b702441b88a

- inputSha256: `255e0634958b8700a50677ffea7d1339a5bea67e92be5c7e4babd118512c6a6e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bc30cc60d5c9a4cc6a569292 (context), flemish-vlarem-ii-1995/p-2fac2781995b20d44ec1be77 (cited), flemish-vlarem-ii-1995/p-7c1088b4d3b8eaa7979a1f8f (context), flemish-vlarem-ii-1995/p-2f55ef72404561fe9459554f (context), flemish-vlarem-ii-1995/p-57053eb67f9c0f2d108f3151 (cited), flemish-vlarem-ii-1995/p-e393b4caebe76ba31d281581 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8382acb-d041-4379-983c-7b702441b88a","kind":"obligation","title":"VLAREM II art. 5.6.1.3.9, § 3 (above-ground storage of flammable liquids, rubric 6.4, version from 1 June 2015): collection devices and collection pits are emptied regularly and at least after every incident, and the resulting waste stream is removed in an appropriate manner","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2fac2781995b20d44ec1be77","versionStart":"2015-06-01","quote":"ART. 5.6.1.3.9. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57053eb67f9c0f2d108f3151","versionStart":"2015-06-01","quote":"§3. De opvanginrichtingen en de opvangputten worden regelmatig, en ten minste na elke calamiteit, geledigd. De verkregen afvalstroom wordt op een aangepaste manier verwijderd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."}],"actor":{"text":"The operator of a store of flammable liquids classified in rubric 6.4; the paragraph is passive and names no addressee.","evidenceIds":["e1","e3"]},"action":{"text":"Empties the collection devices and collection pits regularly and at least after every incident, and removes the resulting waste stream in an appropriate manner.","evidenceIds":["e2"]},"conditions":[{"text":"Section 5.6.1 applies to stores of flammable liquids classified in rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1).","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. 5.6.1.1.1, § 2: short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the decree; stores in ports, along quays or in railway yards that are intended to store such liquids regularly for a short time are subject to it.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Regularly, and at least after every incident ('calamiteit'); the text sets no fixed interval.","evidenceIds":["e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows arts. 5.6.1.3.9 and 5.6.1.3.10 in their versions from 1 June 2015 as current, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point; liquid fuels labelled GHS02 fall under rubric 17.3, for which chapter 5.17 has its own rules. The definitions and classification thresholds quoted in lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd are not repeated here; whether a particular depot, yard or site tank is classified is not concluded.","The paragraph does not say what an appropriate manner of removal is; the waste rules (VLAREMA) and VLAREM II part 4.2 were not read for this proposition.","Existing-tank transitional rules (arts. 5.6.1.3.17, § 2 and 5.6.1.3.18, § 1) disapply construction and installation rules; this operational duty is not among the rules they name.","LR5 improvement 2026-12-24: split from lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd, which joined art. 5.6.1.3.9 §§ 1-3 and art. 5.6.1.3.10, four duties with different triggers (design, incident, routine emptying, rainwater); two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) asked for a split. Following a GPT-6.2 review, the transport exclusion of art. 5.6.1.1.1, § 2 and its counter-exception are added (passage p-deeabd71f8da32adc8be24fc).","Research proposition reviewed by Fable against the saved texts (as part of lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd), not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd","evidenceIds":["e2"],"note":"Atomic successor: art. 5.6.1.3.9, § 3 (emptying collection devices and pits)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II arts. 5.6.1.3.9 and 5.6.1.1.1, the only articles quoted. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00

- inputSha256: `f89c9e54c1fd1a256eb333cfc59e667ac275392ba2f6194f486b058a3f19f715`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-828d7ad8ea2c749d7bd6f9c3 (context), flemish-vlarem-ii-1995/p-e4e8467aea254ac8e24cf2f6 (cited), flemish-vlarem-ii-1995/p-f4ac3bfd3860f038edeae7ea (context), flemish-vlarem-ii-1995/p-f6480546b3323e0e3525f091 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (cited), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00","kind":"obligation","title":"VLAREM II art. 5.60.5, first paragraph (version from 23 February 2017), rubric 60 pit fillings in the dry (above or below the groundwater level): unless the environmental permit provides otherwise, the operator sets the foot of the slopes on undisturbed or sufficiently stable ground, fills so that no water can stagnate on the final slopes, compacts the final slopes and fill enough to ensure stability, and sows or plants the final slopes within three months after they are made","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn voor de exploitant bij een opvulling in den droge, al dan niet onder het grondwaterpeil, de volgende voorwaarden van toepassing:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"1° de voet van de hellingen wordt aangezet op ongeroerde of voldoende stabiele gronden;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"2° de opvulling wordt zo uitgevoerd dat er geen stagnerend water kan voorkomen op de definitieve hellingen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"3° de definitieve hellingen en opvulling worden voldoende verdicht zodat de stabiliteit ervan verzekerd is;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"4° de definitieve hellingen worden binnen drie maanden na de realisatie ervan ingezaaid of aangeplant."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2."},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren."},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek."},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend."}],"actor":{"text":"The operator of an installation classified under rubric 60 that fills a quarry, excavation or other pit in the dry, whether or not below the groundwater level.","evidenceIds":["e1","e6"]},"action":{"text":"Sets the foot of the slopes on undisturbed or sufficiently stable ground; fills so that no stagnant water can occur on the final slopes; compacts the final slopes and the fill sufficiently to ensure their stability; sows or plants the final slopes within three months after they are made.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The filling is done in the dry (in den droge), whether or not below the groundwater level.","evidenceIds":["e1"]},{"text":"Scope: chapter 5.60 of VLAREM II applies only to installations classified under rubric 60 of the classification list (art. 5.60.1).","evidenceIds":["e6"]},{"text":"Rubric 60 (version from 3 November 2026) covers the whole or partial filling of quarries, excavations and other pits, a pit being a hollow made in the ground (including water bodies and ponds, with or without water) whose deepest point, measured before the first filling, lies at least 1.5 m below ground level; capacity 1,000 to 10,000 m³ is class 2 and more than 10,000 m³ class 1. The rubric lists no class below 1,000 m³.","evidenceIds":["e13","e7","e8","e9"]}],"exceptions":[{"text":"The environmental permit for the operation of the classified installation provides otherwise.","evidenceIds":["e1"]},{"text":"Not rubric 60 (and so not chapter 5.60): filling with waste, which falls under rubric 2.","evidenceIds":["e10"]},{"text":"Not rubric 60: the use of soil materials for functional raising and backfilling above ground level to make land ready for building or to build an earthwork or building.","evidenceIds":["e11"]},{"text":"Not rubric 60: filling, with soil materials that meet the Soil Decree and VLAREBO conditions for use as soil, of below-ground structures (for example cellars) exposed, temporarily or not, during building or demolition works. Backfilling such a structure during building or demolition works with soil fit for use is therefore not a rubric 60 filling.","evidenceIds":["e12"]}],"timing":[{"text":"Final slopes are sown or planted within three months after they are made.","evidenceIds":["e5"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-e7fcf27f-a4bb-49b1-8081-b2f591bc40cd after the blind Opus initial reviews of package lp-532444defb52af1c39d4d0dc (sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b); this successor holds only the dry-filling conditions of the first paragraph; pond filling by spraying and by dry earth moving (second paragraph, 1° and 2°) is held in lk-f19501a5-8b3c-4da5-bab6-cf4581c2a784 and lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f. The rubric 60 scope is cited from the per-rubric source instead of the mislabelled plain-text passage.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.60.5: passages p-416237a464471d35d8601260 and p-4f6bc0869ad801850d8e5d89; art. 5.60.1: passages p-6ff7f8fd95e7e24cd0dc8e2b and p-a9623a5508c473317d0b3977) list art. 5.60.5 and art. 5.60.1 in the version from 23 February 2017 (art. 5.60.1: undated version) with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Art. 5.60.1 (scope): the archived copies show no start date for its version ('(vanaf )'); its bracketed note says it was inserted by the decree of 31 May 2002, art. 4, in force 29 June 2002, and the chapter heading was replaced by the decree of 16 May 2014, art. 415, in force 4 October 2014 (table of contents passage p-1b493723d3a4f33914d905eb). A search of the 13 December 2026 Codex copy for references to chapter 5.60 found no transitional rule for existing installations.","The classification-list rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026, no end date), whose rows keep their columns; the Codex copy of 13 December 2026 lists the same annex part in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505 or p-bc153c37fcd7fc92ab859d2b). Whether a given installation is classified, and in which class, depends on facts (capacity, depth, material, permanence) that the company or its permit establishes; Flie must not conclude that a company or site is classified.","Not defined in the article: 'sufficiently stable' and 'sufficiently compacted'; no method is prescribed.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e7fcf27f-a4bb-49b1-8081-b2f591bc40cd","evidenceIds":["e1","e5"],"note":"Atomic successor for the dry-filling conditions of art. 5.60.5, first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"],"note":"Start of the archived Codex Vlaanderen version of the classification list (VLAREM II annex 1, rubrics 57 to 63), the latest version start among the quoted passages. An earlier version of the list may have contained the same words before this date. VLAREM II art. 5.60.5 itself is quoted from its version from 23 February 2017, so the filling rules applied earlier with an earlier rubric 60."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fd96c781-7bc4-477f-a652-a438652404d0

- inputSha256: `d2b5e87e726cd292a0f41c46d8489adc9d5784372a4311f6c80b8ebe0f4aa42e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-04a9d01737665d6610f8ed43 (context), flemish-vlarem-ii-1995/p-e2c17a683d18253824b0bf2e (cited), flemish-vlarem-ii-1995/p-e0e10f44d8d991926264bdb4 (context), flemish-vlarem-ii-1995/p-1a4c4b4a236960aa177e98a8 (context), flemish-vlarem-ii-1995/p-bac9655d73b7a06f5f25f927 (cited), flemish-vlarem-ii-1995/p-9f7cbb6acb8603031a222b6b (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd96c781-7bc4-477f-a652-a438652404d0","kind":"obligation","title":"VLAREM II art. 4.2.1.3 § 5 (version from 1 October 2019): for discharges covered by chapter 4.2, without prejudice to other legal provisions, special environmental conditions in the environmental permit or environmental permit conditions, preference is given for the disposal of rainwater, in decreasing priority, to collection for reuse, infiltration on own land, buffering with delayed discharge into surface water or an artificial rainwater drain, and discharge into the street's rainwater pipe (RWA); only if best available techniques allow none of these may rainwater be discharged into the public sewer in accordance with the legal provisions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2c17a683d18253824b0bf2e","versionStart":"2019-10-01","quote":"ART. 4.2.1.3. (vanaf 2019-10-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bac9655d73b7a06f5f25f927","versionStart":"2019-10-01","quote":"§ 5. Onverminderd andere wettelijke bepalingen, bijzondere milieuvoorwaarden in de omgevingsvergunning uit dit reglement of milieuvergunningsvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :\n1° opvang voor hergebruik;\n2° infiltratie op eigen terrein;\n3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;\n4° lozing in de regenwaterafvoerleiding (RWA) in de straat.\nSlechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"ART. 4.2.1.1. (vanaf 2025-04-08)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;\n- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,\n- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2.\nZijn opgenomen in deel 6 :\n- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;\n- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie."}],"actor":{"text":"Operator of a classified installation or activity whose discharges fall under chapter 4.2 (relevant to contractors who build or adapt drainage for such installations or operate a classified yard).","evidenceIds":["e3","e4"]},"action":{"text":"Gives rainwater disposal preference in the order reuse, infiltration on own land, buffering with delayed discharge, street rainwater pipe; the public sewer only as last resort.","evidenceIds":["e3"]},"conditions":[{"text":"Chapter 4.2 applies to the discharge of industrial wastewater, drainage water and cooling water under rubrics 3.4, 3.5, 3.7 and 3.8, of wastewater from treatment installations under rubric 3.6 and of domestic wastewater under rubric 3.2 (art. 4.2.1.1, version from 8 April 2025); the conditions for discharging domestic wastewater from dwellings, and other domestic wastewater of at most 600 m³ a year, are in part 6.","evidenceIds":["e5","e4"]},{"text":"The public sewer may receive rainwater only when best available techniques allow none of the four preferred disposal methods, and then in accordance with the legal provisions.","evidenceIds":["e3"]}],"exceptions":[{"text":"The hierarchy applies without prejudice to other legal provisions and special permit conditions.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e6"]}],"limitations":["The regional rainwater regulation (now the 2023 rainwater decree sources in the archive) and municipal rules may impose further requirements; this proposition does not reconcile them.","Archived VLAREM II consolidation (Codex Vlaanderen open data); art. 4.2.1.3 in its version from 1 October 2019 and art. 4.2.1.1 in its version from 8 April 2025. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passages p-6d79123327d32749b345864b and p-7609570718e9591b381b374f) lists them only as '(01/10/2019 - ...)' and '(08/04/2025 - ...)', with no later or future version, so the amendments applying from 11 December 2026 do not reach them in that copy. Force rests on the Codex consolidation; the authentic Belgian Official Gazette text was not read.","The separation duty of § 4 is stated in lk-61c469c7-4add-43a6-9ff7-74614e32ea17.","LR5 improvement 2026-12-23: split from the compound record lk-bd62db85-b202-47f2-be85-d3ba2b67c161, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states § 5 (rainwater disposal priority and its last-resort condition). Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish absence of conditions. No executable rule and no legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bd62db85-b202-47f2-be85-d3ba2b67c161","evidenceIds":["e3"],"note":"Atomic successor: art. 4.2.1.3 § 5 (rainwater disposal priority)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e5","e4"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 4.2.1.1 (scope of chapter 4.2), the latest version start among the quoted passages. The order of preference in art. 4.2.1.3, § 5, is quoted from its version from 1 October 2019, so it applied earlier with an earlier scope text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-05a27fda-3e87-4bd6-884f-04daff5274f9

- inputSha256: `2cb2a4a611dd9695ccfd25e2093810fa5ce4663fc87dd7f1d25e9c69c5f8b07a`
- dependencyDigests: `{"lk-db1690aa-5eae-4613-86c4-d91c4aecfcad": "9e5234b58260eef2e654b55c21ffe3b04c2b37561b24cc78190b3ced099308e3"}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-10/p-44cf01f334723cc0a1f3bdcd (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-31c50edccae2c55576312163 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-361bb8252512ec7a1e4332c5 (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-49a5b45774b735949ff6e5a8 (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-5da3f713d884227c0742285c (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-d48999a4d8c028aed66f96f3 (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-2c3e65ae9ba57aff55efb9b4 (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-5f69bcd8954496c12018462e (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-25e93d6b2942dda40cb7ad83 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-1f71388a7e8ccff909ad58b2 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-435db22208bd8b80c6a8ab43 (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-c3ae21bb0912d63254a90f05 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-05a27fda-3e87-4bd6-884f-04daff5274f9","kind":"exception","title":"VLAREM II art. 5.17.4.5.2, § 6 (in the consolidated wording from 12 December 2026; not amended by the decree of 12 September 2025): for tanks without a floating roof whose potential emission sources are all reachable with a measuring device of EN 15446:2008, that method may be used instead of the IR-camera method of § 1; the measurements are then made by a laboratory recognised for them in the discipline air or by the operator under art. 4.4.6.2.3, § 3, and operators who opt for this alternative notify the supervisor","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e13","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-31c50edccae2c55576312163","versionStart":"2026-12-12","quote":"Deze subafdeling is van toepassing op de opslagplaatsen, vermeld in rubriek 17 van de indelingslijst, als het bovengrondse vaste houders betreffen die organische vloeibare producten bevatten met een dampdruk van meer dan 13,3 kPa bij een temperatuur van 35 ° C."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-5da3f713d884227c0742285c","versionStart":"2026-12-12","quote":"§6. Voor houders die niet voorzien zijn van een vlottend dak en waarvan alle potentiële emissiebronnen bereikbaar zijn met een meettoestel, vermeld in methode EN 15446 :2008, kan deze methode gehanteerd worden in plaats van de methode, vermeld in paragraaf 1. In dat geval worden de metingen uitgevoerd door een voor deze metingen erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b) van het VLAREL, of door de exploitant conform artikel 4.4.6.2.3, § 3. Exploitanten die opteren voor dit alternatief, maken hiervan melding bij de toezichthouder."},{"id":"e24","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-5f69bcd8954496c12018462e","versionStart":"2026-12-12","quote":"De exploitant kan de metingen volgens EN 15446:2008 ook zelf uitvoeren als hij apparatuur en een code van goede praktijk hanteert die goedgekeurd zijn door een laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL van 19 november 2010, dat erkend is voor die meting."},{"id":"e11","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-435db22208bd8b80c6a8ab43","versionStart":"2025-12-05","quote":"Artikel 2, 4° tot en met 14°, artikel 4 tot en met 19, 22 tot en met 27 en 55 treden in werking op 12 december 2026."},{"id":"e27","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-5f69bcd8954496c12018462e","versionStart":"2026-12-12","quote":"De goedkeuring wordt verleend volgens een code van goede praktijk en is maximaal drie jaar geldig."}],"actor":{"text":"The operator (exploitant) of a tank within subsection 5.17.4.5 that opts for the EN 15446:2008 alternative.","evidenceIds":["e13","e21"]},"action":{"text":"Instead of the IR-camera method of § 1, the EN 15446:2008 method may be used; the measurements are then made by a laboratory recognised for these measurements in the discipline air (VLAREL art. 6, 5°, b)) or by the operator under art. 4.4.6.2.3, § 3, and an operator who opts for this alternative notifies the supervisor.","evidenceIds":["e21"]},"conditions":[{"text":"The tank has no floating roof and all its potential emission sources are reachable with a measuring device of EN 15446:2008.","evidenceIds":["e21"]},{"text":"Under art. 4.4.6.2.3, § 3 (version from 12 December 2026), the operator may carry out EN 15446:2008 measurements itself if it uses equipment and a code of good practice approved by a laboratory in the discipline air recognised for that measurement; the approval is granted according to a code of good practice and is valid for at most three years.","evidenceIds":["e24","e27"]},{"text":"The subsection applies to storages of rubric 17 of the classification list consisting of above-ground fixed tanks that hold organic liquid products with a vapour pressure above 13.3 kPa at 35 °C.","evidenceIds":["e13"]}],"timing":[{"text":"Arts. 16 to 19 of the decree of 12 September 2025, which give subsection 5.17.4.5 this wording, take effect on 12 December 2026.","evidenceIds":["e11"]}],"quantities":[{"text":"Approval of the operator's equipment and code of good practice: valid for at most three years.","evidenceIds":["e27"]}],"limitations":["Open point, not settled by the text from 12 December 2026: art. 5.17.4.5.3 says the measurements 'vermeld in artikel 5.17.4.5.2' are carried out by a recognised laboratory, while § 6 of that same article 5.17.4.5.2, in the same consolidated version, still lets the operator itself carry out the EN 15446:2008 alternative under art. 4.4.6.2.3, § 3, and art. 5.17.4.5.4 has the recognised laboratory make the inspection report for each tank. The consolidation keeps both side by side (art. 17 of the decree of 12 September 2025 does not amend § 6). One reading treats § 6 as a specific exception to art. 5.17.4.5.3 for the EN 15446:2008 alternative only; another reads art. 5.17.4.5.3 as requiring a recognised laboratory for every measurement of art. 5.17.4.5.2. Neither reading is stated in the text; it should be checked with the competent authority or an advisor, and Flie must not present either as settled.","Whether the § 6 alternative is open for the two-yearly check of § 2 is not stated expressly: § 2 names no method and § 6 replaces 'the method of § 1'.","The text sets no form or time for the notification to the supervisor.","The periodic check itself is stated in lk-db1690aa-5eae-4613-86c4-d91c4aecfcad; the recognised-laboratory rule in lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a.","Source: the Codex Vlaanderen consolidation of VLAREM II as published on 10 December 2026 (SHA-256 2a6640cd…), whose articles 5.17.4.5.1 to 5.17.4.5.4 are headed '(vanaf 2026-12-12)', and the amending decree of 12 September 2025 (SHA-256 8875086c…): art. 16 replaces the second subparagraph of art. 5.17.4.5.1, art. 17 replaces § 1 and the second subparagraph of § 2 of art. 5.17.4.5.2 and repeals its § 5, art. 18 replaces art. 5.17.4.5.3 and art. 19 replaces the first subparagraph of art. 5.17.4.5.4; art. 100 puts arts. 4 to 19 into force on 12 December 2026. The version until 11 December 2026 is not restated. The Codex consolidation is publisher metadata, not the official text; publication in the Belgisch Staatsblad of 25 November 2025 and any later amendment were not verified.","LR5 improvement 2026-12-24: split from lk-c50f66c2-0170-47fc-af45-e9555aa98701, which joined the periodic leak check of arts. 5.17.4.5.1-5.17.4.5.2, the EN 15446:2008 alternative of § 6, the recognised-laboratory rule of art. 5.17.4.5.3 and the inspection report, video and retention of art. 5.17.4.5.4, with different actors (operator, laboratory) and timing; two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-46c47a0159f8ab28e887432d) asked for this split, and a GPT-6.2 review (chatgpt-lr7c-20261221-ctx-7a2c91) asked to keep both the laboratory rule and the operator alternative with their exact conditions. Evidence keeps the original IDs. Successors: lk-db1690aa-5eae-4613-86c4-d91c4aecfcad (periodic check), lk-05a27fda-3e87-4bd6-884f-04daff5274f9 (EN 15446:2008 alternative), lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a (recognised laboratory), lk-d7c9c564-1287-433b-8fe8-24cd83de62e1 (report, video and retention).","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company's activity is classified, which rubric or class applies, or that it complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c50f66c2-0170-47fc-af45-e9555aa98701","evidenceIds":["e21"],"note":"Atomic successor: the EN 15446:2008 alternative of art. 5.17.4.5.2, § 6."},{"type":"EXCEPTION_TO","target":"lk-db1690aa-5eae-4613-86c4-d91c4aecfcad","evidenceIds":["e21"],"note":"'kan deze methode gehanteerd worden in plaats van de methode, vermeld in paragraaf 1'."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e11","e13","e21","e24","e27"],"note":"Art. 100 of the Flemish government decree of 12 September 2025 brings its arts. 4 to 19 into force on 12 December 2026; the archived Codex Vlaanderen versions of the quoted VLAREM II articles 5.17.4.5.1, 5.17.4.5.2 and 4.4.6.2.3 start on the same day. The decree did not amend § 6 of art. 5.17.4.5.2, so an earlier version of the article may already have allowed that alternative."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a

- inputSha256: `91eac551556890363410762489eee1f68f93cb7d3c8d47b590098dfb42237a39`
- dependencyDigests: `{"lk-db1690aa-5eae-4613-86c4-d91c4aecfcad": "9e5234b58260eef2e654b55c21ffe3b04c2b37561b24cc78190b3ced099308e3"}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-10/p-44cf01f334723cc0a1f3bdcd (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-31c50edccae2c55576312163 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-361bb8252512ec7a1e4332c5 (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-5da3f713d884227c0742285c (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-d48999a4d8c028aed66f96f3 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-ff85aa410463a7a9e992127b (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-49a5b45774b735949ff6e5a8 (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-2c3e65ae9ba57aff55efb9b4 (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-5f69bcd8954496c12018462e (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-25e93d6b2942dda40cb7ad83 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-1f71388a7e8ccff909ad58b2 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-435db22208bd8b80c6a8ab43 (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-c3ae21bb0912d63254a90f05 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a","kind":"obligation","title":"VLAREM II art. 5.17.4.5.3 (wording from 12 December 2026, as replaced by art. 18 of the decree of 12 September 2025): the measurements of art. 5.17.4.5.2 (periodic leak checks of above-ground fixed rubric 17 tanks) are carried out by a laboratory recognised in the discipline air (VLAREL art. 6, 5°, b)); how this relates to the operator's own EN 15446:2008 measurements allowed by § 6 of art. 5.17.4.5.2 is not settled by the text","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e13","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-31c50edccae2c55576312163","versionStart":"2026-12-12","quote":"Deze subafdeling is van toepassing op de opslagplaatsen, vermeld in rubriek 17 van de indelingslijst, als het bovengrondse vaste houders betreffen die organische vloeibare producten bevatten met een dampdruk van meer dan 13,3 kPa bij een temperatuur van 35 ° C."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-d48999a4d8c028aed66f96f3","versionStart":"2026-12-12","quote":"De metingen, vermeld in artikel 5.17.4.5.2, worden uitgevoerd door een erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL van 19 november 2010."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-5da3f713d884227c0742285c","versionStart":"2026-12-12","quote":"§6. Voor houders die niet voorzien zijn van een vlottend dak en waarvan alle potentiële emissiebronnen bereikbaar zijn met een meettoestel, vermeld in methode EN 15446 :2008, kan deze methode gehanteerd worden in plaats van de methode, vermeld in paragraaf 1. In dat geval worden de metingen uitgevoerd door een voor deze metingen erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b) van het VLAREL, of door de exploitant conform artikel 4.4.6.2.3, § 3. Exploitanten die opteren voor dit alternatief, maken hiervan melding bij de toezichthouder."},{"id":"e24","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-5f69bcd8954496c12018462e","versionStart":"2026-12-12","quote":"De exploitant kan de metingen volgens EN 15446:2008 ook zelf uitvoeren als hij apparatuur en een code van goede praktijk hanteert die goedgekeurd zijn door een laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL van 19 november 2010, dat erkend is voor die meting."},{"id":"e11","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-435db22208bd8b80c6a8ab43","versionStart":"2025-12-05","quote":"Artikel 2, 4° tot en met 14°, artikel 4 tot en met 19, 22 tot en met 27 en 55 treden in werking op 12 december 2026."}],"actor":{"text":"A laboratory recognised in the discipline air under VLAREL art. 6, 5°, b), which carries out the measurements, for the operator of tanks within subsection 5.17.4.5.","evidenceIds":["e13","e22"]},"action":{"text":"The measurements referred to in art. 5.17.4.5.2 are carried out by a recognised laboratory in the discipline air as referred to in art. 6, 5°, b), of the VLAREL of 19 November 2010.","evidenceIds":["e22"]},"conditions":[{"text":"The subsection applies to storages of rubric 17 of the classification list consisting of above-ground fixed tanks that hold organic liquid products with a vapour pressure above 13.3 kPa at 35 °C.","evidenceIds":["e13"]}],"exceptions":[{"text":"Possible exception, not settled by the text: art. 5.17.4.5.2, § 6 lets the measurements under the EN 15446:2008 alternative be made by a recognised laboratory or by the operator under art. 4.4.6.2.3, § 3, which allows own measurements with equipment and a code of good practice approved by a recognised air laboratory.","evidenceIds":["e21","e24"]}],"timing":[{"text":"Arts. 16 to 19 of the decree of 12 September 2025, which give subsection 5.17.4.5 this wording, take effect on 12 December 2026.","evidenceIds":["e11"]}],"limitations":["Open point, not settled by the text from 12 December 2026: art. 5.17.4.5.3 says the measurements 'vermeld in artikel 5.17.4.5.2' are carried out by a recognised laboratory, while § 6 of that same article 5.17.4.5.2, in the same consolidated version, still lets the operator itself carry out the EN 15446:2008 alternative under art. 4.4.6.2.3, § 3, and art. 5.17.4.5.4 has the recognised laboratory make the inspection report for each tank. The consolidation keeps both side by side (art. 17 of the decree of 12 September 2025 does not amend § 6). One reading treats § 6 as a specific exception to art. 5.17.4.5.3 for the EN 15446:2008 alternative only; another reads art. 5.17.4.5.3 as requiring a recognised laboratory for every measurement of art. 5.17.4.5.2. Neither reading is stated in the text; it should be checked with the competent authority or an advisor, and Flie must not present either as settled.","VLAREL annex 3, 2° (wording from 7 February 2026) lists air laboratory packages L.11.1 (leak detection programmes (LDAR) and emission determination) and L.11.3 (Optical Gas Imaging in leak detection) (lk-8652cf55-7bc9-4fd3-a7af-2e8f43ed8be8); which package a laboratory must hold for this inspection was not verified.","The periodic check is stated in lk-db1690aa-5eae-4613-86c4-d91c4aecfcad, the EN 15446:2008 alternative in lk-05a27fda-3e87-4bd6-884f-04daff5274f9 and the inspection report in lk-d7c9c564-1287-433b-8fe8-24cd83de62e1.","Source: the Codex Vlaanderen consolidation of VLAREM II as published on 10 December 2026 (SHA-256 2a6640cd…), whose articles 5.17.4.5.1 to 5.17.4.5.4 are headed '(vanaf 2026-12-12)', and the amending decree of 12 September 2025 (SHA-256 8875086c…): art. 16 replaces the second subparagraph of art. 5.17.4.5.1, art. 17 replaces § 1 and the second subparagraph of § 2 of art. 5.17.4.5.2 and repeals its § 5, art. 18 replaces art. 5.17.4.5.3 and art. 19 replaces the first subparagraph of art. 5.17.4.5.4; art. 100 puts arts. 4 to 19 into force on 12 December 2026. The version until 11 December 2026 is not restated. The Codex consolidation is publisher metadata, not the official text; publication in the Belgisch Staatsblad of 25 November 2025 and any later amendment were not verified.","LR5 improvement 2026-12-24: split from lk-c50f66c2-0170-47fc-af45-e9555aa98701, which joined the periodic leak check of arts. 5.17.4.5.1-5.17.4.5.2, the EN 15446:2008 alternative of § 6, the recognised-laboratory rule of art. 5.17.4.5.3 and the inspection report, video and retention of art. 5.17.4.5.4, with different actors (operator, laboratory) and timing; two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-46c47a0159f8ab28e887432d) asked for this split, and a GPT-6.2 review (chatgpt-lr7c-20261221-ctx-7a2c91) asked to keep both the laboratory rule and the operator alternative with their exact conditions. Evidence keeps the original IDs. Successors: lk-db1690aa-5eae-4613-86c4-d91c4aecfcad (periodic check), lk-05a27fda-3e87-4bd6-884f-04daff5274f9 (EN 15446:2008 alternative), lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a (recognised laboratory), lk-d7c9c564-1287-433b-8fe8-24cd83de62e1 (report, video and retention).","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company's activity is classified, which rubric or class applies, or that it complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c50f66c2-0170-47fc-af45-e9555aa98701","evidenceIds":["e22"],"note":"Atomic successor: the recognised-laboratory rule of art. 5.17.4.5.3."},{"type":"DEPENDS_ON","target":"lk-db1690aa-5eae-4613-86c4-d91c4aecfcad","evidenceIds":["e22"],"note":"'De metingen, vermeld in artikel 5.17.4.5.2': the rule concerns the measurements of the periodic check."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e11","e13","e22","e21","e24"],"note":"Art. 100 of the Flemish government decree of 12 September 2025 brings its arts. 4 to 19 into force on 12 December 2026; the archived Codex Vlaanderen versions of the quoted VLAREM II articles 5.17.4.5.1, 5.17.4.5.2, 5.17.4.5.3 and 4.4.6.2.3 start on the same day. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d7c9c564-1287-433b-8fe8-24cd83de62e1

- inputSha256: `fadc359b532bd742d8827b54caa91371e14d94f7ca5f2bd987cf341ebc08c8db`
- dependencyDigests: `{"lk-db1690aa-5eae-4613-86c4-d91c4aecfcad": "9e5234b58260eef2e654b55c21ffe3b04c2b37561b24cc78190b3ced099308e3"}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-10/p-44cf01f334723cc0a1f3bdcd (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-31c50edccae2c55576312163 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-361bb8252512ec7a1e4332c5 (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-d48999a4d8c028aed66f96f3 (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-ff85aa410463a7a9e992127b (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-31dfe82627b7fefc30920e7e (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-1f71388a7e8ccff909ad58b2 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-435db22208bd8b80c6a8ab43 (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-c3ae21bb0912d63254a90f05 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d7c9c564-1287-433b-8fe8-24cd83de62e1","kind":"obligation","title":"VLAREM II art. 5.17.4.5.4 (wording from 12 December 2026, first subparagraph as replaced by art. 19 of the decree of 12 September 2025): for each tank within subsection 5.17.4.5 the recognised laboratory draws up an inspection report, a video recording of each check is kept that clearly shows that all parts of the tank were checked for leaks, and the operator keeps the reports and video recordings available to the supervisor for five years","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e13","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-31c50edccae2c55576312163","versionStart":"2026-12-12","quote":"Deze subafdeling is van toepassing op de opslagplaatsen, vermeld in rubriek 17 van de indelingslijst, als het bovengrondse vaste houders betreffen die organische vloeibare producten bevatten met een dampdruk van meer dan 13,3 kPa bij een temperatuur van 35 ° C."},{"id":"e23","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-ff85aa410463a7a9e992127b","versionStart":"2026-12-12","quote":"Van elke houder wordt door het erkende laboratorium een inspectierapport opgemaakt.\nDaarnaast wordt van elke controle een video-opname bewaard waaruit duidelijk blijkt dat alle onderdelen van de houder zijn gecontroleerd op lekken.\nDe rapporten en video-opnames worden door de exploitant voor een periode van vijf jaar ter beschikking gehouden van de toezichthouder."},{"id":"e11","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-435db22208bd8b80c6a8ab43","versionStart":"2025-12-05","quote":"Artikel 2, 4° tot en met 14°, artikel 4 tot en met 19, 22 tot en met 27 en 55 treden in werking op 12 december 2026."}],"actor":{"text":"The operator (exploitant), who keeps the reports and video recordings available to the supervisor; the recognised laboratory draws up the inspection report of each tank.","evidenceIds":["e23"]},"action":{"text":"The recognised laboratory draws up an inspection report for each tank; a video recording of each check is kept that clearly shows that all parts of the tank were checked for leaks; the operator keeps the reports and video recordings available to the supervisor for a period of five years.","evidenceIds":["e23"]},"conditions":[{"text":"The subsection applies to storages of rubric 17 of the classification list consisting of above-ground fixed tanks that hold organic liquid products with a vapour pressure above 13.3 kPa at 35 °C.","evidenceIds":["e13"]}],"timing":[{"text":"Arts. 16 to 19 of the decree of 12 September 2025, which give subsection 5.17.4.5 this wording, take effect on 12 December 2026.","evidenceIds":["e11"]}],"quantities":[{"text":"Reports and video recordings are kept for five years.","evidenceIds":["e23"]}],"limitations":["The text does not say who makes or keeps the video recording before the operator holds it, nor from when the five years run.","Open point, not settled by the text from 12 December 2026: art. 5.17.4.5.3 says the measurements 'vermeld in artikel 5.17.4.5.2' are carried out by a recognised laboratory, while § 6 of that same article 5.17.4.5.2, in the same consolidated version, still lets the operator itself carry out the EN 15446:2008 alternative under art. 4.4.6.2.3, § 3, and art. 5.17.4.5.4 has the recognised laboratory make the inspection report for each tank. The consolidation keeps both side by side (art. 17 of the decree of 12 September 2025 does not amend § 6). One reading treats § 6 as a specific exception to art. 5.17.4.5.3 for the EN 15446:2008 alternative only; another reads art. 5.17.4.5.3 as requiring a recognised laboratory for every measurement of art. 5.17.4.5.2. Neither reading is stated in the text; it should be checked with the competent authority or an advisor, and Flie must not present either as settled.","The periodic check is stated in lk-db1690aa-5eae-4613-86c4-d91c4aecfcad and the recognised-laboratory rule in lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a.","Source: the Codex Vlaanderen consolidation of VLAREM II as published on 10 December 2026 (SHA-256 2a6640cd…), whose articles 5.17.4.5.1 to 5.17.4.5.4 are headed '(vanaf 2026-12-12)', and the amending decree of 12 September 2025 (SHA-256 8875086c…): art. 16 replaces the second subparagraph of art. 5.17.4.5.1, art. 17 replaces § 1 and the second subparagraph of § 2 of art. 5.17.4.5.2 and repeals its § 5, art. 18 replaces art. 5.17.4.5.3 and art. 19 replaces the first subparagraph of art. 5.17.4.5.4; art. 100 puts arts. 4 to 19 into force on 12 December 2026. The version until 11 December 2026 is not restated. The Codex consolidation is publisher metadata, not the official text; publication in the Belgisch Staatsblad of 25 November 2025 and any later amendment were not verified.","LR5 improvement 2026-12-24: split from lk-c50f66c2-0170-47fc-af45-e9555aa98701, which joined the periodic leak check of arts. 5.17.4.5.1-5.17.4.5.2, the EN 15446:2008 alternative of § 6, the recognised-laboratory rule of art. 5.17.4.5.3 and the inspection report, video and retention of art. 5.17.4.5.4, with different actors (operator, laboratory) and timing; two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-46c47a0159f8ab28e887432d) asked for this split, and a GPT-6.2 review (chatgpt-lr7c-20261221-ctx-7a2c91) asked to keep both the laboratory rule and the operator alternative with their exact conditions. Evidence keeps the original IDs. Successors: lk-db1690aa-5eae-4613-86c4-d91c4aecfcad (periodic check), lk-05a27fda-3e87-4bd6-884f-04daff5274f9 (EN 15446:2008 alternative), lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a (recognised laboratory), lk-d7c9c564-1287-433b-8fe8-24cd83de62e1 (report, video and retention).","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company's activity is classified, which rubric or class applies, or that it complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c50f66c2-0170-47fc-af45-e9555aa98701","evidenceIds":["e23"],"note":"Atomic successor: the inspection report, video and five-year retention of art. 5.17.4.5.4."},{"type":"DEPENDS_ON","target":"lk-db1690aa-5eae-4613-86c4-d91c4aecfcad","evidenceIds":["e23"],"note":"'van elke controle': the report and video concern the periodic checks of art. 5.17.4.5.2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e11","e13","e23"],"note":"Art. 100 of the Flemish government decree of 12 September 2025 brings its arts. 4 to 19 into force on 12 December 2026; the archived Codex Vlaanderen versions of the quoted VLAREM II articles 5.17.4.5.1 and 5.17.4.5.4 start on the same day. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-db1690aa-5eae-4613-86c4-d91c4aecfcad

- inputSha256: `9e5234b58260eef2e654b55c21ffe3b04c2b37561b24cc78190b3ced099308e3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-10/p-44cf01f334723cc0a1f3bdcd (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-31c50edccae2c55576312163 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-361bb8252512ec7a1e4332c5 (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-4fe538d379aef43dee59aebb (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-78b2d92763b274a0ed8410f6 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-9a69e4f2e07d5c8600ad83b8 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-b0f2dcf605c4560975adf007 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-49a5b45774b735949ff6e5a8 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-bbf277dc3dd5f04425977fbc (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-9f4657917077dc475d5f9452 (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-68b767b36cde4fb694d033e9 (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-5da3f713d884227c0742285c (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-1f71388a7e8ccff909ad58b2 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-435db22208bd8b80c6a8ab43 (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-c3ae21bb0912d63254a90f05 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-195f773dabbd0354dd393246 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-0e83babd7ae53fbe751c715d (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-ac39bb89dbeab29c65256242 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db1690aa-5eae-4613-86c4-d91c4aecfcad","kind":"obligation","title":"VLAREM II arts. 5.17.4.5.1 and 5.17.4.5.2, §§ 1 to 4 (wording from 12 December 2026, as amended by arts. 16 and 17 of the decree of 12 September 2025): above-ground fixed rubric 17 tanks holding organic liquids with a vapour pressure above 13.3 kPa at 35 °C are checked for emissions to the atmosphere with an IR camera to EN 17628:2022, yearly (at most 16 months apart) if they hold liquids classified CMR 1A or 1B and two-yearly (at most 32 months apart) otherwise; tanks under 100 m³ (CMR) or 500 m³ (other liquids) are exempt unless part of activities under VLAREM title III chapter 3.7 or 3.9, and horizontal and spherical tanks already leak-checked under section 4.4.6 are exempt","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e13","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-31c50edccae2c55576312163","versionStart":"2026-12-12","quote":"Deze subafdeling is van toepassing op de opslagplaatsen, vermeld in rubriek 17 van de indelingslijst, als het bovengrondse vaste houders betreffen die organische vloeibare producten bevatten met een dampdruk van meer dan 13,3 kPa bij een temperatuur van 35 ° C."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-31c50edccae2c55576312163","versionStart":"2026-12-12","quote":"Deze subafdeling is niet van toepassing op de activiteiten, vermeld in rubriek 59 van de indelingslijst, tenzij die activiteiten ook onder het toepassingsgebied vallen van hoofdstuk 3.9 van titel III van het VLAREM van 16 mei 2014."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-4fe538d379aef43dee59aebb","versionStart":"2026-12-12","quote":"§1. Houders die periodiek of continu vloeistoffen die zijn ingedeeld als CMR 1A of 1B, bevatten, worden jaarlijks, zonder dat een periode van zestien maanden tussen twee opeenvolgende controles wordt overschreden, met behulp van een IR-camera conform EN 17628:2022 op emissies naar de atmosfeer gecontroleerd."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-4fe538d379aef43dee59aebb","versionStart":"2026-12-12","quote":"Houders met een volume kleiner dan 100 m³ die geen onderdeel vormen van activiteiten die onder het toepassingsgebied van hoofdstuk 3.7 of 3.9 van titel III van het VLAREM van 16 mei 2014 vallen, zijn vrijgesteld van de verplichting, vermeld in het eerste lid."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-78b2d92763b274a0ed8410f6","versionStart":"2026-12-12","quote":"§2. Voor houders die andere vloeistoffen bevatten dan vermeld in paragraaf 1, geldt een tweejaarlijkse controle, zonder dat een periode van tweeëndertig maanden tussen twee opeenvolgende controles wordt overschreden."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-78b2d92763b274a0ed8410f6","versionStart":"2026-12-12","quote":"Houders met een volume kleiner dan 500 m³ die geen onderdeel vormen van activiteiten die onder het toepassingsgebied van hoofdstuk 3.7 of 3.9 van titel III van het VLAREM van 16 mei 2014 vallen, zijn vrijgesteld van de verplichting, vermeld in het eerste lid."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-9a69e4f2e07d5c8600ad83b8","versionStart":"2026-12-12","quote":"§3. De controle wordt uitgevoerd op het moment dat de houders producten bevatten met een damspanning van meer dan 13,3 kPa bij een temperatuur van 35° C."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-b0f2dcf605c4560975adf007","versionStart":"2026-12-12","quote":"§4. Horizontale en bolvormige houders die reeds periodiek gecontroleerd worden op lekken in uitvoering van het meet- en beheersprogramma zoals vermeld in afdeling 4.4.6, zijn vrijgesteld van de verplichtingen, vermeld in paragraaf 1 en 2."},{"id":"e25","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-9f4657917077dc475d5f9452","versionStart":"2026-12-12","quote":"- \"CMR 1A\": CMR-stof of CMR-mengsel van categorie 1A, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;\n- \"CMR 1B\": CMR-stof of CMR-mengsel van categorie 1B, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;"},{"id":"e26","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-49a5b45774b735949ff6e5a8","versionStart":"2026-12-12","quote":"§5. ..."},{"id":"e11","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-435db22208bd8b80c6a8ab43","versionStart":"2025-12-05","quote":"Artikel 2, 4° tot en met 14°, artikel 4 tot en met 19, 22 tot en met 27 en 55 treden in werking op 12 december 2026."},{"id":"e12","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-0e83babd7ae53fbe751c715d","versionStart":"2026-12-12","quote":"3° paragraaf 5 wordt opgeheven."}],"actor":{"text":"The operator (exploitant) of storages of rubric 17 with above-ground fixed tanks holding organic liquid products with a vapour pressure above 13.3 kPa at 35 °C; art. 5.17.4.5.2 is in the passive voice and names no actor.","evidenceIds":["e13"]},"action":{"text":"Have each tank that periodically or continuously holds liquids classified CMR 1A or 1B checked yearly, no more than sixteen months between two checks, for emissions to the atmosphere with an IR camera according to EN 17628:2022, and each tank holding other liquids checked every two years, no more than thirty-two months between two checks; the check is made while the tanks hold products with a vapour pressure above 13.3 kPa at 35 °C.","evidenceIds":["e15","e17","e19"]},"conditions":[{"text":"The subsection applies to storages of rubric 17 of the classification list consisting of above-ground fixed tanks that hold organic liquid products with a vapour pressure above 13.3 kPa at 35 °C.","evidenceIds":["e13"]},{"text":"CMR 1A and CMR 1B are defined in VLAREM II art. 1.1.2 (version from 12 December 2026) as CMR substances or mixtures of category 1A or 1B as defined in the CLP Regulation, described as carrying hazard statements H340, H350 and H360.","evidenceIds":["e25"]}],"exceptions":[{"text":"Tanks under 100 m³ are exempt from the yearly CMR check unless they form part of activities within the scope of chapter 3.7 or 3.9 of VLAREM title III.","evidenceIds":["e16"]},{"text":"Tanks under 500 m³ are exempt from the two-yearly check of tanks holding other liquids unless they form part of activities within the scope of chapter 3.7 or 3.9 of VLAREM title III.","evidenceIds":["e18"]},{"text":"Horizontal and spherical tanks already checked periodically for leaks under the measurement and control programme of section 4.4.6 are exempt from §§ 1 and 2.","evidenceIds":["e20"]},{"text":"The subsection does not apply to activities of rubric 59 of the classification list, unless they also fall within chapter 3.9 of VLAREM title III.","evidenceIds":["e14"]}],"timing":[{"text":"Arts. 16 to 19 of the decree of 12 September 2025, which give subsection 5.17.4.5 this wording, take effect on 12 December 2026; art. 17, 3°, repeals § 5 (the first-check deadline), which the consolidation shows as '§5. ...'.","evidenceIds":["e11","e12","e26"]}],"quantities":[{"text":"Yearly check, at most sixteen months apart, for tanks holding CMR 1A or 1B liquids; two-yearly check, at most thirty-two months apart, for tanks holding other liquids.","evidenceIds":["e15","e17"]},{"text":"Volume exemptions below 100 m³ (§ 1) and below 500 m³ (§ 2); vapour-pressure threshold 13.3 kPa at 35 °C.","evidenceIds":["e13","e16","e18"]}],"limitations":["The EN 15446:2008 alternative of § 6 is stated in lk-05a27fda-3e87-4bd6-884f-04daff5274f9, the recognised-laboratory rule of art. 5.17.4.5.3 in lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a and the inspection report, video and five-year retention of art. 5.17.4.5.4 in lk-d7c9c564-1287-433b-8fe8-24cd83de62e1.","Source: the Codex Vlaanderen consolidation of VLAREM II as published on 10 December 2026 (SHA-256 2a6640cd…), whose articles 5.17.4.5.1 to 5.17.4.5.4 are headed '(vanaf 2026-12-12)', and the amending decree of 12 September 2025 (SHA-256 8875086c…): art. 16 replaces the second subparagraph of art. 5.17.4.5.1, art. 17 replaces § 1 and the second subparagraph of § 2 of art. 5.17.4.5.2 and repeals its § 5, art. 18 replaces art. 5.17.4.5.3 and art. 19 replaces the first subparagraph of art. 5.17.4.5.4; art. 100 puts arts. 4 to 19 into force on 12 December 2026. The version until 11 December 2026 is not restated. The Codex consolidation is publisher metadata, not the official text; publication in the Belgisch Staatsblad of 25 November 2025 and any later amendment were not verified.","The Council of State (advice 77.841/1, point 10, in the amending decree's file) asked why these articles should not apply immediately to new installations with a transition for existing ones; the adopted article 100 keeps 12 December 2026 for all of them. The advice and the explanatory report are not law.","Whether a construction company's yard tank falls in scope depends on the rubric 17 classification and on the product: petrol (gasoline) has a vapour pressure above 13.3 kPa and is commonly classified carcinogenic category 1B, diesel normally is neither; neither point is stated in these passages and must be checked on the product's safety data sheet and the permit. Typical contractor tanks are far below 100 m³ and would then fall under the exemption; this is a reading, not a finding.","The CMR 1A and 1B definitions both list H340, H350 and H360; the category itself (1A or 1B under the CLP Regulation) is what distinguishes them.","The repair duties of art. 5.17.4.5.5 are not restated here.","LR5 improvement 2026-12-24: split from lk-c50f66c2-0170-47fc-af45-e9555aa98701, which joined the periodic leak check of arts. 5.17.4.5.1-5.17.4.5.2, the EN 15446:2008 alternative of § 6, the recognised-laboratory rule of art. 5.17.4.5.3 and the inspection report, video and retention of art. 5.17.4.5.4, with different actors (operator, laboratory) and timing; two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-46c47a0159f8ab28e887432d) asked for this split, and a GPT-6.2 review (chatgpt-lr7c-20261221-ctx-7a2c91) asked to keep both the laboratory rule and the operator alternative with their exact conditions. Evidence keeps the original IDs. Successors: lk-db1690aa-5eae-4613-86c4-d91c4aecfcad (periodic check), lk-05a27fda-3e87-4bd6-884f-04daff5274f9 (EN 15446:2008 alternative), lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a (recognised laboratory), lk-d7c9c564-1287-433b-8fe8-24cd83de62e1 (report, video and retention).","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company's activity is classified, which rubric or class applies, or that it complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c50f66c2-0170-47fc-af45-e9555aa98701","evidenceIds":["e15","e17"],"note":"Atomic successor: the periodic IR-camera leak check of arts. 5.17.4.5.1 and 5.17.4.5.2, §§ 1 to 4."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e25","e26"],"note":"Art. 100 of the Flemish government decree of 12 September 2025 brings its arts. 4 to 19 into force on 12 December 2026; the archived Codex Vlaanderen versions of the quoted VLAREM II articles 5.17.4.5.1, 5.17.4.5.2 and 1.1.2 start on the same day. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bf4834ea-d6cb-43e1-8a66-6d5e78e386db

- inputSha256: `d5d641661c34ec066e08e048d7b2596e69b8e9f2e9ff3d9d1c3a722be2cd57dd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-13/p-4c991a069bd967bd2ba75c67 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-f42711f05f4679c5faac87a0 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-0e01702574341aa8190530a2 (context), flemish-vlarem-ii-1995/p-dc0441e31a57ebdf7cfb59b3 (context), flemish-vlarem-ii-1995/p-cc02c977cf5ad294cfc2ca20 (cited), flemish-vlarem-ii-1995/p-e1bce604a095c9d9da21b6d6 (context), flemish-vlarem-ii-1995/p-16c9e0023593f4500d38f76d (cited), flemish-vlarem-ii-1995/p-1c8b3578ede7a198e7bdfb3b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf4834ea-d6cb-43e1-8a66-6d5e78e386db","kind":"obligation","title":"VLAREM II art. 5.2.2.5bis.2, first paragraph (version from 1 October 2019; subsection 5.2.2.5bis, installations storing and treating waste electrical and electronic equipment): gases in equipment that deplete the ozone layer or have a global warming potential above 15, such as in insulation foam and cooling circuits, are adequately removed and treated, and ozone-depleting gases are treated in accordance with Regulation (EC) No 1005/2009","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-f42711f05f4679c5faac87a0","quote":"Subafdeling 5.2.2.5bis. Inrichtingen voor het opslaan en behandelen van afgedankte elektrische en elektronische apparaten, batterijen en accu's (ing. BVR 3 mei 2019, art. 51, I: 1 oktober 2019)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cc02c977cf5ad294cfc2ca20","versionStart":"2019-10-01","quote":"wordt niet-herbruikbare afgedankte elektrische of elektronische apparatuur op de volgende wijze verwerkt:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16c9e0023593f4500d38f76d","versionStart":"2019-10-01","quote":"De gassen uit apparatuur die de ozonlaag aantasten of een aardopwarmingspotentieel van meer dan 15 GWP hebben, zoals in isolatieschuim en koelcircuits, worden adequaat verwijderd en behandeld. Gassen die de ozonlaag aantasten, worden behandeld conform verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen."}],"actor":{"text":"Operator of an installation for storing and treating waste electrical and electronic equipment (subsection 5.2.2.5bis of VLAREM II).","evidenceIds":["e1","e2"]},"action":{"text":"Remove and treat adequately the gases in the equipment that deplete the ozone layer or have a GWP above 15 (for example in insulation foam and cooling circuits); treat ozone-depleting gases in accordance with Regulation (EC) No 1005/2009.","evidenceIds":["e3"]},"conditions":[{"text":"Applies in the processing of non-reusable waste electrical and electronic equipment in an installation of subsection 5.2.2.5bis.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e3"]}],"quantities":[{"text":"Gases with a global warming potential above 15.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (flemish-vlarem-ii-1995), art. 5.2.2.5bis.2 in the version 'vanaf 2019-10-01'. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) lists art. 5.2.2.5bis.2 still from 1 October 2019 with the same wording. Later amendments and the Belgian Official Gazette text were not verified.","Subsection 5.2.2.5bis covers installations for storing and treating waste electrical and electronic equipment, batteries and accumulators (classified installations, Part 5). Relevance to a construction company is low: only where it operates such an installation. Work on customers' refrigeration installations is governed by art. 5.16.3.3, § 1bis (lk-f64d21e3-c05c-452a-a406-279fc0d93d6c) and art. 6.8.1.1 (lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69).","The paragraph still cites Regulation (EC) No 1005/2009; whether it was replaced (the wave notes name Regulation (EU) 2024/590) could not be verified because that regulation is not archived, so the current reference stays unknown. 'Adequately' is not defined in this paragraph.","LR5 improvement 2026-12-16: split from the compound record lk-68a804fd-da5e-4a1a-88ae-6ed31cb2199e, which two blind Opus initial reviews (run-lr5-opus-w16-b729-a and -b, package lp-b72945b5900f23e72b6e526a) found joining independently triggered duties; this record states the WEEE operator's duty to remove and treat ozone-depleting and high-GWP gases (art. 5.2.2.5bis.2, first paragraph). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-68a804fd-da5e-4a1a-88ae-6ed31cb2199e","evidenceIds":["e1"],"note":"Atomic successor: the WEEE operator's duty to remove and treat ozone-depleting and high-GWP gases (art. 5.2.2.5bis.2, first paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e2","e3"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.2.2.5bis.2, from which the rule is quoted. The heading of the subsection, cited for the scope, shows no version date. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dc34dd42-4d3f-4b91-b47b-e68423449d53

- inputSha256: `a88a520b664f94cdc08f50b3f85ea2ccf5239895423fa469e7c345e63116c59d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-13/p-4c991a069bd967bd2ba75c67 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-f42711f05f4679c5faac87a0 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-0e01702574341aa8190530a2 (context), flemish-vlarem-ii-1995/p-dc0441e31a57ebdf7cfb59b3 (context), flemish-vlarem-ii-1995/p-cc02c977cf5ad294cfc2ca20 (cited), flemish-vlarem-ii-1995/p-e1bce604a095c9d9da21b6d6 (context), flemish-vlarem-ii-1995/p-16c9e0023593f4500d38f76d (cited), flemish-vlarem-ii-1995/p-1c8b3578ede7a198e7bdfb3b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc34dd42-4d3f-4b91-b47b-e68423449d53","kind":"obligation","title":"VLAREM II art. 5.2.2.5bis.2, second paragraph (version from 1 October 2019; subsection 5.2.2.5bis, installations storing and treating waste electrical and electronic equipment): insulation material containing ozone-depleting substances or fluorinated greenhouse gases is freed of those substances with a closed degassing system in an installation permitted for that purpose","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-f42711f05f4679c5faac87a0","quote":"Subafdeling 5.2.2.5bis. Inrichtingen voor het opslaan en behandelen van afgedankte elektrische en elektronische apparaten, batterijen en accu's (ing. BVR 3 mei 2019, art. 51, I: 1 oktober 2019)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cc02c977cf5ad294cfc2ca20","versionStart":"2019-10-01","quote":"wordt niet-herbruikbare afgedankte elektrische of elektronische apparatuur op de volgende wijze verwerkt:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16c9e0023593f4500d38f76d","versionStart":"2019-10-01","quote":"Het isolatiemateriaal dat ozonlaagafbrekende stoffen of gefluoreerde broeikasgassen bevat, wordt met een gesloten ontgassingssysteem ontdaan van die stoffen in een inrichting, die daarvoor vergund is."}],"actor":{"text":"Operator of an installation for storing and treating waste electrical and electronic equipment (subsection 5.2.2.5bis of VLAREM II).","evidenceIds":["e1","e2"]},"action":{"text":"Degas insulation material containing ozone-depleting substances or fluorinated greenhouse gases with a closed degassing system, in an installation permitted for that purpose.","evidenceIds":["e3"]},"conditions":[{"text":"Applies in the processing of non-reusable waste electrical and electronic equipment in an installation of subsection 5.2.2.5bis.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (flemish-vlarem-ii-1995), art. 5.2.2.5bis.2 in the version 'vanaf 2019-10-01'. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) lists art. 5.2.2.5bis.2 still from 1 October 2019 with the same wording. Later amendments and the Belgian Official Gazette text were not verified.","Subsection 5.2.2.5bis covers installations for storing and treating waste electrical and electronic equipment, batteries and accumulators (classified installations, Part 5). Relevance to a construction company is low: only where it operates such an installation. Work on customers' refrigeration installations is governed by art. 5.16.3.3, § 1bis (lk-f64d21e3-c05c-452a-a406-279fc0d93d6c) and art. 6.8.1.1 (lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69).","Which permit makes an installation 'vergund' for degassing is not stated in this paragraph and was not checked.","LR5 improvement 2026-12-16: split from the compound record lk-68a804fd-da5e-4a1a-88ae-6ed31cb2199e, which two blind Opus initial reviews (run-lr5-opus-w16-b729-a and -b, package lp-b72945b5900f23e72b6e526a) found joining independently triggered duties; this record states the degassing of insulation material with a closed system in a permitted installation (art. 5.2.2.5bis.2, second paragraph). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-68a804fd-da5e-4a1a-88ae-6ed31cb2199e","evidenceIds":["e1"],"note":"Atomic successor: the degassing of insulation material with a closed system in a permitted installation (art. 5.2.2.5bis.2, second paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e2","e3"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.2.2.5bis.2, from which the rule is quoted. The heading of the subsection, cited for the scope, shows no version date. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e6afef88-0b04-4f34-9208-0fa8d54e6666

- inputSha256: `30be6f978311f156ba2808f2b7a35681907648f7d9072cd7e56f03adeead90a1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-13/p-4c991a069bd967bd2ba75c67 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-f42711f05f4679c5faac87a0 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-0e01702574341aa8190530a2 (context), flemish-vlarem-ii-1995/p-dc0441e31a57ebdf7cfb59b3 (context), flemish-vlarem-ii-1995/p-cc02c977cf5ad294cfc2ca20 (cited), flemish-vlarem-ii-1995/p-e1bce604a095c9d9da21b6d6 (context), flemish-vlarem-ii-1995/p-16c9e0023593f4500d38f76d (cited), flemish-vlarem-ii-1995/p-1c8b3578ede7a198e7bdfb3b (context), flemish-vlarel-2010/p-b28a630f39ac98c06d9a1b48 (context), flemish-vlarel-2010/p-bdb3167304c98d66eb7e1e69 (cited), flemish-vlarel-2010/p-80e28e756395ad9c5ef71178 (cited), flemish-vlarel-2010/p-a503433ca2eae0bdb00a12de (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-d62194cccf309d6badd7ce17 (context), flemish-vlarel-2010/p-90dca65d0595dbe20a64e255 (cited), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e6afef88-0b04-4f34-9208-0fa8d54e6666","kind":"obligation","title":"VLAREM II art. 5.2.2.5bis.2, third to seventh paragraphs (version from 1 October 2019; subsection 5.2.2.5bis, installations storing and treating waste electrical and electronic equipment): fluorinated greenhouse gases or ozone-depleting substances from stationary refrigeration installations may only be recovered by a refrigeration technician recognised under VLAREL art. 6, 2°, e) holding a certificate of the matching category; for installations with fluorinated greenhouse gases only, a trainee enrolled for that certificate working under a recognised technician's supervision for at most two years, and a person meeting art. 3(3) of Implementing Regulation (EU) 2015/2067, are exempt; a trained person recovering only ozone-depleting substances from installations under 3 kg, and manufacturing and repair at the manufacturer's sites for F-gas installations, are also exempt; VLAREL art. 57 exempts temporary and incidental service providers from another EEA state or Belgian region from prior technician recognition","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-f42711f05f4679c5faac87a0","quote":"Subafdeling 5.2.2.5bis. Inrichtingen voor het opslaan en behandelen van afgedankte elektrische en elektronische apparaten, batterijen en accu's (ing. BVR 3 mei 2019, art. 51, I: 1 oktober 2019)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cc02c977cf5ad294cfc2ca20","versionStart":"2019-10-01","quote":"wordt niet-herbruikbare afgedankte elektrische of elektronische apparatuur op de volgende wijze verwerkt:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16c9e0023593f4500d38f76d","versionStart":"2019-10-01","quote":"Gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit stationaire koelinstallaties mogen alleen teruggewonnen worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16c9e0023593f4500d38f76d","versionStart":"2019-10-01","quote":"Het derde lid is niet van toepassing voor stationaire koelinstallaties met gefluoreerde broeikasgassen als de persoon in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is vaneen certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de terugwinning. Die vrijstelling van de erkenningsverplichting is gedurende maximaal twee jaar, vanaf de datum van de inschrijving voor de opleiding, toegestaan en vervalt als de persoon een erkenning als koeltechnicus voor de overeenkomstige categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een inschrijvingsbewijs voor."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16c9e0023593f4500d38f76d","versionStart":"2019-10-01","quote":"Het derde lid is niet van toepassing voor stationaire koelinstallaties met gefluoreerde broeikasgassen als de persoon voldoet aan de voorwaarden, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16c9e0023593f4500d38f76d","versionStart":"2019-10-01","quote":"Het derde lid is niet van toepassing als de persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties met een nominale koelmiddelinhoud van minder dan drie kilogram op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16c9e0023593f4500d38f76d","versionStart":"2019-10-01","quote":"Het derde lid is niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties met gefluoreerde broeikasgassen."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-bdb3167304c98d66eb7e1e69","versionStart":"2013-05-03","quote":"§ 1. Dienstverrichters die zijn gevestigd in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, en die over een aantoonbare beroepskwalificatie beschikken die in hun lidstaat of gewest toegang geeft tot het uitoefenen van het beroep van technicus, vermeld in artikel 6, 2°, zijn voor de tijdelijke en incidentele uitoefening van dat beroep vrijgesteld van het verkrijgen van een voorafgaande erkenning."},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-80e28e756395ad9c5ef71178","versionStart":"2013-05-03","quote":"§ 2. De personen, vermeld in paragraaf 1, brengen de bevoegde afdeling door middel van een schriftelijke verklaring, met daarin de gegevens over de verzekeringsdekking of soortgelijke individuele of collectieve vormen van bescherming inzake beroepsaansprakelijkheid, vooraf op de hoogte van het feit dat ze de vermelde diensten gaan verrichten in het Vlaamse Gewest. Overeenkomstig artikel 7 van de EU-Richtlijn 2005/36/EG worden bij die verklaring van de volgende documenten gevoegd :\n1° een bewijs van de nationaliteit van de dienstverrichter;\n2° een attest dat de houder ervan rechtmatig in een lidstaat gevestigd is om er de werkzaamheden in kwestie uit te oefenen, en dat hem op het moment van afgifte van het attest geen beroepsuitoefeningsverbod is opgelegd, ook niet tijdelijk;\n3° een bewijs van beroepskwalificaties."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-90dca65d0595dbe20a64e255","versionStart":"2027-01-01","quote":"e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;"}],"actor":{"text":"Person recovering fluorinated greenhouse gases or ozone-depleting substances from stationary refrigeration installations in an installation of subsection 5.2.2.5bis, and the operator of that installation.","evidenceIds":["e3","e1"]},"action":{"text":"Recover the gases only as, or through, a VLAREL-recognised refrigeration technician (art. 6, 2°, e)) holding a certificate of the matching category.","evidenceIds":["e3"]},"conditions":[{"text":"The recovery concerns fluorinated greenhouse gases or ozone-depleting substances from stationary refrigeration installations, within subsection 5.2.2.5bis.","evidenceIds":["e3","e1","e2"]}],"exceptions":[{"text":"For stationary refrigeration installations with fluorinated greenhouse gases only: a person enrolled in a training for the certificate (VLAREL art. 17/1, 2°) who works under the supervision and full responsibility of a recognised, certified technician, for at most two years from enrolment; proof of enrolment is shown on request.","evidenceIds":["e4"]},{"text":"For stationary refrigeration installations with fluorinated greenhouse gases only: a person meeting the conditions of art. 3(3) of Implementing Regulation (EU) 2015/2067.","evidenceIds":["e5"]},{"text":"A person recovering only ozone-depleting substances, not fluorinated greenhouse gases, from installations with a nominal refrigerant charge below three kilograms, with proof of suitable training.","evidenceIds":["e6"]},{"text":"Manufacturing and repair activities at the manufacturer's sites for stationary refrigeration installations with fluorinated greenhouse gases.","evidenceIds":["e7"]},{"text":"Technician recognition only (VLAREL art. 57): a service provider established in another EEA state or in another Belgian region, who has a demonstrable professional qualification giving access there to the profession of technician of VLAREL art. 6, 2° (which lists the refrigeration technician in e)), is exempt from obtaining prior recognition for the temporary and incidental exercise of that profession.","evidenceIds":["e8","e10"]},{"text":"Persons using the art. 57 exemption notify the competent department beforehand, by a written declaration, that they will provide the services in the Flemish Region. The declaration contains the data on insurance cover or similar protection for professional liability, and comes with proof of nationality, an attestation of lawful establishment in a member state for the activity and of no (even temporary) ban on practising when it is issued, and proof of professional qualifications.","evidenceIds":["e9"]}],"timing":[{"text":"The trainee exemption lasts at most two years from the date of enrolment and ends when the person obtains recognition.","evidenceIds":["e4"]},{"text":"VLAREL art. 6, 2°, e), is quoted from the version of 11 to 31 December 2026 and has the same wording in the version from 1 January 2027.","evidenceIds":["e10","e11"]},{"text":"The written declaration under VLAREL art. 57, § 2, is made before the services are provided.","evidenceIds":["e9"]}],"quantities":[{"text":"Ozone-depleting-substance exemption below three kilograms of nominal refrigerant charge.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (flemish-vlarem-ii-1995), art. 5.2.2.5bis.2 in the version 'vanaf 2019-10-01'. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) lists art. 5.2.2.5bis.2 still from 1 October 2019 with the same wording. Later amendments and the Belgian Official Gazette text were not verified.","Subsection 5.2.2.5bis covers installations for storing and treating waste electrical and electronic equipment, batteries and accumulators (classified installations, Part 5). Relevance to a construction company is low: only where it operates such an installation. Work on customers' refrigeration installations is governed by art. 5.16.3.3, § 1bis (lk-f64d21e3-c05c-452a-a406-279fc0d93d6c) and art. 6.8.1.1 (lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69).","The text cites Implementing Regulation (EU) 2015/2067 under Regulation (EU) No 517/2014. Implementing Regulation (EU) 2024/2215, art. 11, repealed Regulation 2015/2067 and reads references to it under its annex II (art. 3 to art. 3); its art. 3(3) carries the same two exemptions, and its art. 10 lets category I to IV certificates be used only after upgrading to A1, A2, D or E. Regulation (EU) 2024/573, art. 37, repealed Regulation 517/2014. How the Flemish 'certificate of the matching category' maps to the new types was not verified.","LR5 improvement 2026-12-16: split from the compound record lk-68a804fd-da5e-4a1a-88ae-6ed31cb2199e, which two blind Opus initial reviews (run-lr5-opus-w16-b729-a and -b, package lp-b72945b5900f23e72b6e526a) found joining independently triggered duties; this record states the reservation of recovery from stationary refrigeration installations to recognised, certified refrigeration technicians, with its four exceptions limited as in the text (art. 5.2.2.5bis.2, third to seventh paragraphs). Quotations re-checked against the archived text. The original keeps its text and history.","VLAREL art. 57 does not define 'temporary and incidental'; whether a given provider's activity qualifies is UNKNOWN. Art. 57 exempts from obtaining the recognition; it does not say whether the provider must still hold the certificate of the matching category that VLAREM II names next to the recognition, so that is UNKNOWN. This exemption is separate from the recognition by right of holders of a certificate from another Belgian region or EEA state (VLAREL art. 32, § 2, 7°, b); see lk-253a81e8-61cd-470c-af0b-98a65d0cf544). VLAREL art. 6, 2°, e), names art. 5.2.2.5.2, § 9, of VLAREM II and not art. 5.2.2.5bis.2, while art. 5.2.2.5bis.2 itself refers to the technician of art. 6, 2°, e); the exemption is read as covering that technician. VLAREL (flemish-vlarel-2010) is an archived Codex Vlaanderen consolidation without version IDs; art. 57 is shown from 3 May 2013 without an end date. Later amendments and the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23 (review findings of claude-20261223-rv947): added the VLAREL art. 57 exemption with its conditions. This revision is not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-68a804fd-da5e-4a1a-88ae-6ed31cb2199e","evidenceIds":["e1"],"note":"Atomic successor: the reservation of recovery from stationary refrigeration installations to recognised, certified refrigeration technicians, with its four exceptions limited as in the text (art. 5.2.2.5bis.2, third to seventh paragraphs)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e10"],"note":"Start of the archived Codex Vlaanderen version of VLAREL art. 6 (Flemish government decree of 19 November 2010), the latest version start among the quoted passages. VLAREM II art. 5.2.2.5bis.2 is quoted from its version from 1 October 2019 and VLAREL art. 57 from its version from 3 May 2013, so the certificate rule applied earlier with an earlier VLAREL art. 6."},"applicationUntil":{"status":"OPEN_ENDED","note":"The quoted version of VLAREL art. 6 ends on 31 December 2026, but the archived version from 1 January 2027 repeats the quoted words (e11). Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2093728b-4fda-4890-ab1b-9cd21e9f635c

- inputSha256: `b7ece4f4be2fd32c07446cb0cc7604d954d7db6045aa362fac3a75af89ab3b8e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-0c383e4e4dfe263fd1f0aae3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-3188d8af2700ae4c754c7990 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-be648d51382738f745eb011e (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-05137fec9946590a6bb4d997 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-2a3e94a84b605a7d2f53a362 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-d0e2b0b9b57aa6e33b475125 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-39540b031a1c8e32448c9ada (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b5b63e003a4acc957615ee34 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-cbe3e41d64ed0c33404d98da (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-ab77e3acc6ab7d98fb1a54c2 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-856a70c54385dbc6e5cdc06f (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8b96cf2f9fb2f67b1c78b584 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-36dbc07950e690083be5c090 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-51918a6184c07616a49b9823 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2093728b-4fda-4890-ab1b-9cd21e9f635c","kind":"amendment","title":"Short-term action plans for air-quality alert thresholds (VLAREM II art. 2.5.2.4.2 and annex 2.5.3.9, as replaced by art. 22 and annex 9 of the decree of 1 October 2026, from 11 December 2026): where alert thresholds (now including PM2.5 50 µg/m3 and PM10 90 µg/m3 as daily averages) risk being exceeded in a zone, short-term action plans are adopted with emergency measures; they may control and, where necessary, temporarily suspend contributing activities, measures concerning construction works are to be considered, and the annex lists suspension of construction works among the emergency measures to consider","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-3188d8af2700ae4c754c7990","versionStart":"2026-12-11","quote":"Artikel 2.5.2.4.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:"},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-be648d51382738f745eb011e","versionStart":"2026-12-11","quote":"§1. Als in een bepaalde zone het risico bestaat dat de niveaus van verontreinigende stoffen een of meer van de alarmdrempels, vermeld in afdeling 4 van bijlage 2.5.3.1, die bij dit besluit is gevoegd, zullen overschrijden, worden er kortetermijnactieplannen vastgesteld, die op korte termijn de noodmaatregelen aanwijzen die genomen moeten worden om het risico van overschrijding of de duur van een dergelijke overschrijding te beperken."},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-05137fec9946590a6bb4d997","versionStart":"2026-12-11","quote":"kan er, naargelang van het geval, worden voorzien in effectieve maatregelen om activiteiten die bijdragen tot het risico op overschrijding van de respectieve grenswaarden, streefwaarden of alarmdrempels, te beheersen, en, als dat nodig is, tijdelijk te schorsen."},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-05137fec9946590a6bb4d997","versionStart":"2026-12-11","quote":"wordt de opname van maatregelen in die kortetermijnactieplannen ten aanzien van activiteiten als vervoer, bouwwerkzaamheden, industriële installaties, landbouw en het gebruik van producten en de verwarming van woningen, overwogen als dat geschikt is."},{"id":"e5","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-39540b031a1c8e32448c9ada","versionStart":"2026-12-11","quote":"De volgende maatregelen worden op korte termijn overwogen om de bronnen aan te pakken die bijdragen tot het risico dat de alarmdrempel wordt overschreden, afhankelijk van de plaatselijke omstandigheden en van de betrokken verontreinigende stof:"},{"id":"e6","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-39540b031a1c8e32448c9ada","versionStart":"2026-12-11","quote":"3° een schorsing van de uitvoering van bouwwerkzaamheden;"},{"id":"e7","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-ab77e3acc6ab7d98fb1a54c2","versionStart":"2026-12-11","quote":"als dagelijks gemiddelde gedurende drie opeenvolgende dagen of minder voor PM10 en PM2,5, op plaatsen die representatief zijn voor de luchtkwaliteit in een gebied van minimaal 100 km² of in een volledige zone als die een kleinere oppervlakte beslaat."},{"id":"e8","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-ab77e3acc6ab7d98fb1a54c2","versionStart":"2026-12-11","quote":"PM2,5 | 1 dag | 50 μg/m3\nPM10 | 1 dag | 90 μg/m3"},{"id":"e9","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-be648d51382738f745eb011e","versionStart":"2026-12-11","quote":"Als de mogelijkheden om het risico van een dergelijke overschrijding voor zwevende deeltjes (PM10 en PM2,5) te verminderen, zeer beperkt zijn door plaatselijke geografische en meteorologische omstandigheden en de specifieke kenmerken van huishoudelijke verwarmingssystemen, kan er een kortetermijnactieplan vastgesteld worden"},{"id":"e10","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-3188d8af2700ae4c754c7990","versionStart":"2026-12-11","quote":"Art. 2.5.2.4.2."},{"id":"e11","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."},{"id":"e12","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-be648d51382738f745eb011e","versionStart":"2026-12-11","quote":"Als er een risico bestaat dat de alarmdrempel voor ozon wordt overschreden, mag er worden beslist om geen kortetermijnactieplannen vast te stellen als er, rekening houdend met de geografische, meteorologische en economische omstandigheden, geen significant potentieel is om het risico, de duur of de ernst van een dergelijke overschrijding te verminderen."},{"id":"e13","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-36dbc07950e690083be5c090","versionStart":"2026-12-11","quote":"worden de noodmaatregelen, als dat toepasselijk is, die zijn vermeld in de kortetermijnactieplannen, vermeld in artikel 2.5.2.4.2, uitgevoerd zonder onnodige vertraging."},{"id":"e14","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-ab77e3acc6ab7d98fb1a54c2","versionStart":"2026-12-11","quote":"Meting gedurende 1 uur voor ozon. Voor de toepassing van artikel 2.5.2.4.2 wordt gedurende drie opeenvolgende uren een overschrijding van de drempelwaarde gemeten of voorspeld."}],"actor":{"text":"The Flemish authorities that adopt short-term action plans; a construction company is affected only as operator of an activity that such a plan may control or suspend.","evidenceIds":["e1","e2"]},"action":{"text":"Short-term action plans are adopted when a zone risks exceeding an alert threshold; they may provide measures to control and, where necessary, temporarily suspend contributing activities; measures concerning activities such as transport and construction works are considered where appropriate, and the emergency measures to consider include suspending the execution of construction works.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Triggered by a risk that the alert thresholds of annex 2.5.3.1, section 4 will be exceeded in a zone; for PM10 and PM2.5 measured as a daily average over three consecutive days or less at places representative of at least 100 km2 or a whole smaller zone; for ozone measured over 1 hour, and for the application of art. 2.5.2.4.2 an exceedance of the threshold is measured or forecast over three consecutive hours.","evidenceIds":["e2","e7","e14"]}],"exceptions":[{"text":"Where the possibilities to reduce a PM10 or PM2.5 exceedance risk are very limited by local geography, meteorology and household heating systems, a plan limited to protecting the public and sensitive groups and to information on recommended behaviour may be adopted instead.","evidenceIds":["e9"]},{"text":"Where there is a risk that the ozone alert threshold will be exceeded, it may be decided not to adopt short-term action plans if, taking account of geographical, meteorological and economic conditions, there is no significant potential to reduce the risk, duration or severity of such an exceedance.","evidenceIds":["e12"]}],"timing":[{"text":"Article 2.5.2.4.2 is replaced from 11 December 2026 (arts. 22 and 42).","evidenceIds":["e1","e10","e11"]},{"text":"Where an alert threshold is exceeded or, where applicable, forecast on the basis of modelling or other forecasting tools, the emergency measures of the short-term action plans of art. 2.5.2.4.2 are, where applicable, carried out without undue delay (art. 2.5.2.3.4, third paragraph, as replaced by art. 16 of the decree, from 11 December 2026).","evidenceIds":["e13","e11"]}],"quantities":[{"text":"Alert thresholds for particulate matter: PM2.5 50 µg/m3 and PM10 90 µg/m3, averaging period one day.","evidenceIds":["e7","e8"]}],"limitations":["Under the new art. 2.5.2.1.3 (passage p-110626bfcf463d37c64188e0, read, not cited) the VMM proposes short-term action plans to the Flemish minister, the minister submits them to the Flemish Government and the Flemish Government adopts them. The provision binds the authorities, not companies: it does not itself suspend any works. Whether a short-term action plan has been adopted, which zone it covers, and whether and how a suspension of construction works would be ordered and enforced (by whom, with what notice) were not researched; no such plan is archived.","The previous text (VLAREM II art. 2.5.2.4.2 § 2, archived `flemish-vlarem-ii-1995`, version 24 February 2011 to 10 December 2026) already allowed action plans to cover construction works; the new text adds that such measures are to be considered and lists suspension of construction works in annex 2.5.3.9. Alert thresholds for PM10 and PM2.5 are new according to the report to the Government (explanatory text, passage p-8c54767d4a5e6cfeefeeaa06, not law).","The extracted annex table is flattened; the information thresholds (afdeling 4, B) list the same PM values (passage p-856a70c54385dbc6e5cdc06f) and were not separately proposed. Read the official annex before using a value.","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-46c47a0159f8ab28e887432d), the ozone opt-out of art. 2.5.2.4.2, § 1, second subparagraph (e12) was added as an exception.","LR5 improvement 2026-12-24: after two Opus final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-14da58a7acf69818d5fa0959), added the duty of art. 2.5.2.3.4, third paragraph, to carry out the plans' emergency measures without undue delay when an alert threshold is exceeded or forecast (e13, art. 16 of the decree), and the ozone rule of annex 2.5.3.1, section 4 A, that for art. 2.5.2.4.2 an exceedance is measured or forecast over three consecutive hours (e14); the roles under art. 2.5.2.1.3 (VMM proposes to the minister, who submits to the Government, which adopts) were stated more precisely. Art. 2.5.2.3.4, third paragraph, refers to an alert threshold 'vermeld in afdeling 4, 1°, van bijlage 2.5.3.1', while afdeling 4 of the annex is divided into points A and B; quoted as written.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"],"note":"Art. 42 of the Flemish government decree of 1 October 2026 on air quality: the decree enters into force on 11 December 2026. It replaces VLAREM II arts. 2.5.2.4.2 and 2.5.2.3.4 and the annexes quoted. An earlier wording with other thresholds applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-70b52d584cba3c1f34e5f66e (context by lk-ebaeb37e-f821-4968-9fc4-3bca52e7b2f5)

```text
ART. 5.16.4.4.5. (vanaf 2019-10-01)
Elektrische installatie
Onverminderd de bepalingen van artikel 5.16.1.2. zijn de volgende bepalingen van toepassing op de elektrische installatie in de inrichting:
1° het aantal elektrische apparaten in de zone van open vuurverbod moet beperkt zijn tot het strikte minimum; de beschermingsgraad van het elektrisch materieel is ten minste I.P. 44 volgens het A.R.E.I.; dit voorschrift is echter niet van toepassing op het materieel voor ontploffingsgevaarlijke ruimten;
2° de elektrische installatie moet met laagspanning gevoed worden;
3° een algemene alpolige schakelaar, steeds bereikbaar en buiten de open vuurverbodzone geplaatst, moet toelaten de elektrische installatie volledig van de verdeelzuil af te zonderen met uitzondering van een intrinsiek veilig circuit 12 of 24 volt, gebruikt voor sturingen;
4° stroomaansluitingen en looplampen mogen noch geplaatst, noch gebruikt worden op de vulplaats;
5° de elektrische uitrusting van de verdeelzuil is uitgevoerd volgens een van de beschermingswijzen vermeld in artikel artikels 106 en 107 van het Algemeen Reglement op de elektrische installaties (A.R.E.I.); het gedeelte van de verdeelzuil dat het telwerk bevat mag nochtans uitgevoerd zijn met gewoon materieel met een beschermingsgraad van tenminste I.P. 44 wanneer bedoeld gedeelte hermetisch gescheiden is van het onderste gedeelte van de zuil waar de toevoer- en tankleidingen van de brandstof zijn ondergebracht;
6° alle metalen delen van de installatie alsook de massa's van het elektrisch materieel ander dan van klasse II, zijn geaard volgens de voorwaarden voorzien in het A.R.E.I.;
7° tijdens de vulling moet een antistatische verbinding tot stand gebracht worden tussen de verdeelzuil en het motorvoertuig.
```

### flemish-vlarem-ii-1995 p-91bc893f83584fa577bba9d1 (cited by lk-ebaeb37e-f821-4968-9fc4-3bca52e7b2f5)

```text
ART. 5.16.4.4.7. (vanaf 2019-10-01)
Vuloperaties
```

### flemish-vlarem-ii-1995 p-64ef32f62e7ec7914f0fd324 (context by lk-ebaeb37e-f821-4968-9fc4-3bca52e7b2f5)

```text
§ 1. Het is verboden de LPG-tank te vullen van een motorvoertuig ingeschreven in België, zo de montage van de LPG-installatie van dit motorvoertuig niet voldoet aan de voorschriften van het koninklijk besluit van 9 mei 2001 betreffende het gebruik van vloeibaar gemaakte petroleumgassen (LPG) voor de aandrijving van motorvoertuigen. Voor de naleving van deze bepalingen, kan de exploitant of zijn aangestelde vragen hem het bij het motorvoertuig horende getuigschrift, bedoeld in artikel 10 van voormeld koninklijk besluit, voor te leggen.
In het geval van bevoorradingsstations met selfservice moet dit verbod, duidelijk zichtbaar uitgehangen worden op het niveau van de verdeelzuil.
```

### flemish-vlarem-ii-1995 p-6a3bd49f96fdb3952fc362ab (context by lk-ebaeb37e-f821-4968-9fc4-3bca52e7b2f5)

```text
§ 4. De nodige maatregelen worden getroffen opdat de motorvoertuigen niet kunnen bevoorraad worden bij afwezigheid van de exploitant van het bevoorradingsstation of zijn aangestelde.
Wanneer het bevoorradingsstation niet in dienst is, moet de schakelaar waarvan sprake onder artikel 5.16.4.4.5., 3° zich in de stand "open" bevinden.
```

### flemish-vlarem-ii-1995 p-2b117a3c631a218be58e4879 (cited by lk-ebaeb37e-f821-4968-9fc4-3bca52e7b2f5)

```text
§5. Bij lpg-stations met selfservice mag de verdeelzuil alleen vanuit de controlecabine in dienst gesteld worden. Bij niet publiek toegankelijke bevoorradingsstations mag de verdeelzuil alleen in dienst gesteld worden door de exploitant of zijn aangestelde.
Het gebruik van de verdeelzuil in een lpg-station wordt automatisch in de controlecabine gemeld, en moet van daaruit op elk ogenblik onderbroken kunnen worden door de gestuurde afsluiter te sluiten, vermeld in artikel 5.16.4.4.4, § 10, 1°. Bij niet publiek toegankelijke bevoorradingsstations moet de verdeelzuil op elk ogenblik onderbroken kunnen worden door de gestuurde afsluiter te sluiten, vermeld in artikel 5.16.4.4.4, § 10, 1°.
Als er zich benzine- of dieselpompen bevinden op minder dan drie meter van de lpg-verdeelzuil van een lpg-station, moet hun werking ook onderbroken kunnen worden vanuit de controlecabine. Voor niet publiek toegankelijke bevoorradingsstations moet de werking van benzine- of dieselpompen die zich op minder dan drie meter van de lpg-verdeelzuil bevinden, vanop een veilige afstand onderbroken kunnen worden.
```

### flemish-vlarem-ii-1995 p-ca42a605987291f637c72337 (context by lk-ebaeb37e-f821-4968-9fc4-3bca52e7b2f5)

```text
§6. Bij lpg-stations met selfservice worden duidelijke instructies, met verklarende tekeningen, goed zichtbaar voor de verbruiker, aan de verdeelzuil en ook in de controlecabine opgehangen. Bij niet publiek toegankelijke bevoorradingsstations is die verplichting alleen van toepassing op de verdeelzuil.
```

### flemish-vlarem-ii-1995 p-7aa8ed764fc42c9522e1b621 (context by lk-ebaeb37e-f821-4968-9fc4-3bca52e7b2f5)

```text
§ 11. Minstens de vloeistofafname van de opslag­tanks dient voorzien te zijn van op afstand gestuurde afslui­ters.
```

### flemish-vlarem-ii-1995 p-856abbf196f87981d9073c1f (cited by lk-ebaeb37e-f821-4968-9fc4-3bca52e7b2f5)

```text
ART. 5.16.4.4.0. (vanaf 2019-10-01)
Voor niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg, gelden de volgende algemene voorwaarden:
1° de exploitant houdt de installatie in goede staat;
2° op ten minste één meter afstand van de houder wordt een hekwerk uit metaaldraadvlechtwerk met een minimumhoogte van twee meter aangebracht; het is verboden binnen die omheining motorvoertuigen binnen te laten;
3° als de houder definitief buiten dienst gesteld wordt, is de exploitant verplicht de houder te verwijderen, of de nodige maatregelen te nemen om te voorkomen dat gas in de houder aanwezig blijft en er voor te zorgen dat de stabiliteit van de houder gewaarborgd blijft;
4° lpg-stations die na 1 juli 2014 vergund zijn, voldoen wat de bouw van het station betreft onmiddellijk aan de voorwaarden, vermeld in bijlage 5.16.6.2;
5° de lpg-stations die voor 1 juli 2014 vergund zijn, voldoen aan de voorwaarden vermeld in bijlage 5.16.6.2, tegen uiterlijk 1 januari 2019;
6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling.
```

### flemish-vlarem-ii-1995 p-efef336957444a5005b069c4 (context by lk-ebaeb37e-f821-4968-9fc4-3bca52e7b2f5)

```text
ART. 5.16.4.4.2. (vanaf 2019-10-01)
Vulplaats
```

### flemish-vlarem-ii-1995 p-5ad147a377f2db4c0ea67b11 (context by lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a)

```text
§ 5. Voor de jaren waarin de BKG-installatie uitgesloten is van het EU-ETS geldt de verplichting, vermeld in paragraaf 1, niet. Ook voor de BKG-installaties, vermeld in rubriek 2.3.4.4 van de indelingslijst geldt de verplichting, vermeld in paragraaf 1, niet.
```

### flemish-vlarem-ii-1995 p-f289fe1ffb5ee0adb958e3b1 (cited by lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a)

```text
ART. 5.16.3.3. (vanaf 2026-01-01)
Koelinstallaties en warmtepompen
```

### flemish-vlarem-ii-1995 p-af0b0f3ae797ef9bb50013eb (context by lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a)

```text
§ 1. Het aanwenden van chloorfluorkoolstoffen en halonen in of voorhanden houden ervan ten behoeve van koelinstallaties en warmtepompen is verboden. Dit verbod geldt niet voor chloorfluorkoolstoffen aanwezig in hermetisch gesloten koelsystemen met een geïnstalleerde drijf­kracht van 500W of minder.
```

### flemish-vlarem-ii-1995 p-5e16bd475214ec7e16606597 (context by lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a)

```text
§ 2. De bouw en opstelling van koelinstallaties en warmtepompen:
1° de exploitant houdt een attest ter beschikking van de toe­zichthoudende ambtenaar dat is opgesteld door de constructeur of een milieudeskundige in de discipline toestellen onder druk of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat:
a) iedere installatie die werkt onder een absolute gasdruk van meer dan 100 kPa met goed gevolg de volgende beproevingen heeft ondergaan:
aard van de beproeving | beproevingsdruk
- op mechanische sterkte van: - gegoten onderdelen - andere dan gegoten onderdelen - op het gehele systeem na installatie | >= 1,5 x p >= 1,5 x p >= 1,5 x p
Onder p moet hierbij verstaan worden de maxima­le werkdruk, namelijk de druk die niet mag wor­den overschre­den, noch in werking, noch bij stil­stand van de installatie, reke­ning hou­dend met de hoe­veel­heid niet-condenseer­bare gassen, de ont­dooi­methode, de hoogst mogelijke temperatuur die in het systeem kan optreden zowel bij werking als bij stilstand of moge­lijke andere factoren;
b) de constructie van de druktoestellen beant­woordt aan een erkende norm zoals CEN, ASME, CO­DAP, AD merkblatt BS5500, Kema of elke andere gelijk­waardige norm;
c) de installaties, met inbegrip van de leidingen, koppelin­gen, en alle andere onderdelen die koel­mid­del bevatten zijn gebouwd volgens een erkende code van goede praktijk zoals bij­voorbeeld de EN-378 of een gelijkwaardige code van goede prak­tijk;
d) voor de samengestelde delen van de installatie die voorge­monteerd werden bij de fabrikant (mono­bloc-syste­men) wordt een attest opgemaakt door bevoegde deskundigen, in opdracht van de fabrikant, waaruit blijkt dat die delen aan de hier­boven vermel­de voorwaarden voldoen of dat ze voldoen aan een, in een van de landen van de Europese Gemeen­schap, erkende code of norm;
2° het in het eerste lid bedoelde attest is niet vereist voor de kleine installaties, namelijk installaties waar­van de no­minale koelmiddelinhoud minder bedraagt dan:
a) voor installaties met een koelmiddel dat geen gevarenpictogram GHS02, GHS06 of GHS07 draagt:
1) met een thermostatisch of elektronisch expan­sie­ventiel: 10 kg;
2) met een capillair expansiesysteem: 3 kg;
b) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelsysteem schade voor de gezondheid (gevarenpictogram GHS07) kan ople­veren of dat, vermengd met lucht, brandbaar of explosief met een onderste explosiegrens van 3,5 % (V/V) of hoger is, zoals dichlooretheen, ethyl­chloride, me­thylchlori­de, me­thyleenchloride en methylformiaat: 2,5 kg;
c) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelmiddelsysteem gevaar voor ernstige vergiftiging (gevarenpictogram GHS06) kan opleveren of dat, vermengd met lucht, brand­baar of explosief met een onderste ex­plosie­grens lager dan 3,5 % (V/V) is, zoals bu­taan, et­haan, etheen, isobu­taan, propaan, propeen en zwa­veldi­oxyde: 1 kg;
3° het attest, vermeld in het eerste lid, is niet vereist voor installaties die beantwoorden aan de voorwaarden, vermeld in de volgende besluiten:
a) het koninklijk besluit van 21 april 2016 betreffende het op de markt brengen van elektrisch materiaal;
b) het koninklijk besluit van 12 augustus 2008 betreffende het op de markt brengen van machines;
c) het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur of het koninklijk besluit van 11 juli 2016 betreffende het op de markt aanbieden van drukapparatuur;
4° de handelingen, voorafgaand aan de ingebruik­name van een koelinstallatie of een warmtepomp, moeten gebeuren con­form de bepalingen van de norm EN 378 of een ge­lijkwaar­dige code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-96c670cf8f08b43a3ea7fe58 (cited by lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a)

```text
§ 3. Onderhoud:
1° de bewerkingen die verband houden met koelin­stallaties of warmtepompen en waarbij de mogelijkheid tot het ontsnap­pen van koelmiddel bestaat, moeten worden uitge­voerd door bevoegde koeltechnici;
2° de nodige voorzorgen zijn getroffen opdat bij een herstel­ling, een lek, een ontsnapping via veiligheids­klep e.d., het ontsnappende koelmiddel de buurt niet kan hinderen, noch het milieu kan bezoedelen. Om de eventuele lekken tot het strik­te minimum te beper­ken worden de koelinstallaties, de warmtepompen en toebehoren onder­houden volgens de norm EN 378 of een gelijkwaardige code van goede praktijk en af­hankelijk van de gebruikswijze, regelmatig onder­zocht door een be­voegd koeltechnicus. Bij vaststellen van lekkage moeten onmiddellijk de nodige herstel­lingen worden uitgevoerd om die lekkage te verhel­pen en moet een nieuwe con­trole op lekdicht­heid worden uitgevoerd. De resultaten van deze onder­zoeken worden inge­schreven in een register dat ter inzage is van de toe­zichthou­dende ambtenaar;
3° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen modaliteiten en de frequentie van die onderzoeken nader worden be­paald;
4° Dit punt voorziet in de gedeeltelijke omzetting van richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen. De toegankelijke delen van een airconditioningsysteem of een gecombineerd airconditioning- en ventilatiesysteem met een nominaal vermogen van meer dan 70 kW worden iedere vijf jaar gekeurd door een erkende airco-energiedeskundige als vermeld in artikel 6, 1°, f), van het VLAREL. Een nieuw airconditioningsysteem of gecombineerd airconditioning- en ventilatiesysteem dat geplaatst wordt in of bij een gebouw waar na de plaatsing van het nieuwe systeem meer dan 70 kW nominaal vermogen aanwezig is, wordt binnen twaalf maanden na de inbedrijfstelling een eerste keer gekeurd. De keuring omvat een beoordeling van het rendement en de dimensionering van het airconditioningsysteem vergeleken met de koelingsbehoeften van het gebouw en, in voorkomend geval, rekening houdend met het vermogen van het airconditioningsysteem om zijn prestaties onder gemiddelde werkingsomstandigheden te optimaliseren. De elementen waaruit de keuring bestaat zijn opgenomen in bijlage 5.16.8. De Vlaamse minister, bevoegd voor de energie, kan bijlage 5.16.8 aanvullen of wijzigen. Het keuringsverslag bevat minstens het resultaat van de keuring, en ook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem. De exploitant bezorgt een duplicaat van het keuringsverslag aan de eigenaar van het gebouw. De exploitant en de eigenaar van het gebouw houden het keuringsverslag ten minste vijf jaar ter beschikking van de toezichthouder. De keuring is niet verplicht voor:
a) airconditioningsystemen die onder een overeengekomen energieprestatiecriterium of een contractuele regeling vallen waarin een niveau van energie-efficiëntieverbetering is vermeld;
b) airconditioningsystemen die worden beheerd door een nutsbedrijf- of netwerkexploitant en daarom aan prestatiemonitoringsmaatregelen aan de systeemzijde zijn onderworpen;
c) niet-residentiële gebouwen met een of meer airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen die voorzien zijn van gebouwautomatiserings- en controlesystemen als vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009.
Het eerste lid voorziet in de gedeeltelijke omzetting van richtlijn 2002/91/EG van het Europees Parlement en de Raad van 16 december 2002 betreffende de energieprestaties van gebouwen.
In de gevallen, vermeld in het eerste lid, 4°, a) en b), moet de aanpak hetzelfde globale resultaat opleveren als de keuring. De airconditioningsystemen moeten worden onderworpen aan een regelmatige beoordeling. De Vlaamse minister, bevoegd voor de energie, kan de nadere regels vaststellen om na te gaan of aan deze voorwaarde is voldaan.
```

### flemish-vlarem-ii-1995 p-da4e59eb4615ddfcd60b4639 (context by lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a)

```text
§ 4. Terugwinning van koelmiddelen: bij definitieve buitenbedrijfstelling moet het koelmid­del binnen de maand worden verwijderd. Bij buiten­be­drijfstelling of bij herstellingen waarbij het koel­mid­del moet worden afge­tapt, moet het koelmiddel met doelmatige appa­ratuur door be­voegde koeltech­nici worden opgevan­gen in speciaal daarvoor bestem­de en gemarkeerde recipi­nten.
```

### flemish-vlarem-ii-1995 p-f6be92769453c9643f4fb0e2 (context by lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a)

```text
ART. 5.15.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (cited by lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (context by lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-47b41c6dcc4cef7f7b796aea (context by lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a)

```text
ART 6.8.1.1. (vanaf 2022-11-26)
De volgende werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van koelinstallaties of warmtepompen als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de koeltechnicus werkt, erkend als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), van het VLAREL.
Het eerste lid is niet van toepassing, wat stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is van een certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal twee jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als koeltechnicus voor de betreffende categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is niet van toepassing op een persoon die de werkzaamheden uitvoert aan koelinstallaties of warmtepompen die gefluoreerde broeikasgassen maar geen ozonlaagafbrekende stoffen bevatten, en die voldoet aan de voorwaarde, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat.
Het eerste lid is niet van toepassing op een persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van minder dan drie kilogram, op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. De opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-9d383e2397d2f6602ebad21a (cited by lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a)

```text
ART 6.8.1.2. (vanaf 2022-11-26)
Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder.
Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen.
De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk.
De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel.
```

### flemish-vlarem-ii-1995 p-36e238dc91ad289c98f8ff58 (context by lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a)

```text
ART 6.13.1.1. (vanaf 2022-12-12)
Dit hoofdstuk is van toepassing op de volgende inrichtingen:
1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;
2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;
3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;
4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;
5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-59d3933244af80437ad06d9b (context by lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a)

```text
6.5.6.2. (01/01/2011 - ...)
6.5.6.3.
6.5.6.3. (03/05/2013 - ...)
6.5.6.4.
6.5.6.4. (03/05/2013 - ...)
6.5.6.5.
6.5.6.5. (01/01/2011 - ...)
6.5.6.6.
6.5.6.6. (01/01/2011 - ...)
Afdeling 6.5.7. Voorwaarden voor bestaande houders
6.5.7.1.
6.5.7.1. (01/01/2025 - ...)
6.5.7.2.
6.5.7.2. (01/01/2025 - ...)
HOOFDSTUK 6.6. NIET-INGEDEELDE INRICHTINGEN VOOR VERWARMING VAN GEBOUWEN
6.6.0.1.
6.6.0.1. (03/05/2013 - ...)
6.6.0.2.
6.6.0.2. (03/05/2013 - ...)
[HOOFDSTUK 6.7. NIET INGEDEELDE MUZIEKACTIVITEITEN]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-51bbddf11ef40c0360f1cb2d (cited by lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a)

```text
6.7.1.
6.7.1. (01/01/2013 - ...)
6.7.2.
6.7.2. (01/01/2013 - ...)
6.7.3.
6.7.3. (04/10/2014 - ...)
6.7.4.
6.7.4. (04/10/2014 - ...)
[HOOFDSTUK 6.8. NIET INGEDEELDE INSTALLATIES MET BETREKKING TOT GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN (verv. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.0.
6.8.0. (05/09/2016 - ...)
6.8.1.
6.8.1. (05/09/2016 - ...)
6.8.2.
6.8.2. (03/05/2013 - ...)
6.8.3.
6.8.3. (03/05/2013 - ...)
[Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)][en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)]
6.8.1.1.
6.8.1.1. (26/11/2022 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-814a94a09a6922dd4e00b772 (context by lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a)

```text
6.8.1.2.
6.8.1.2. (26/11/2022 - ...)
6.8.1.3.
6.8.1.3. (05/09/2016 - ...)
[Afdeling 6.8.2. Niet-ingedeelde stationaire brandbeveiligingsapparatuur (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.2.1.
6.8.2.1. (05/09/2016 - ...)
[Afdeling 6.8.3. Niet-ingedeelde elektrische schakelinrichtingen (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.3.1.
6.8.3.1. (05/09/2016 - ...)
[Afdeling 6.8.4. Niet-ingedeelde stationaire apparatuur die oplosmiddelen bevat (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.4.1.
6.8.4.1. (05/09/2016 - ...)
[Afdeling 6.8.5. Niet-ingedeelde klimaatregelingsapparatuur in bepaalde motorvoertuigen (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.5.1.
6.8.5.1. (05/09/2016 - ...)
[Afdeling 6.8.6. Niet-ingedeelde koeleenheden op koelwagens en koelaanhangwagens (ing. BVR 16 december 2016, art. 13, I: 1 juli 2017)]
6.8.6.1.
6.8.6.1. (01/07/2017 - ...)
[HOOFDSTUK 6.9. BEHEERSING VAN BODEM- EN GRONDWATERVERONTREINIGING (ing. BVR 20 november 2009, art.43)]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5c0d9e370c39e0b3a60adb8a (context by lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a)

```text
5.16.2.1.2.
5.16.2.1.2. (04/10/2014 - ...)
[Subafdeling 5.16.2.2. Productie van biogas door vergisting (ing. BVR 16 mei 2014, art. 206, I: 4 oktober 2014)]
5.16.2.2.1.
5.16.2.2.1. (04/10/2014 - ...)
5.16.2.2.2.
5.16.2.2.2. (23/02/2017 - ...)
5.16.2.2.3.
5.16.2.2.3. (04/10/2014 - ...)
5.16.2.2.4.
5.16.2.2.4. (04/10/2014 - ...)
5.16.2.2.5.
5.16.2.2.5. (23/02/2017 - ...)
5.16.2.2.6.
5.16.2.2.6. (23/02/2017 - ...)
5.16.2.2.7.
5.16.2.2.7. (15/10/2020 - ...)
Afdeling 5.16.3. Installaties voor het fysisch behandelen van gassen
5.16.3.1.
5.16.3.1. (... - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b9250e64cd084b951f8e0775 (cited by lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a)

```text
5.16.3.2.
5.16.3.2. (05/09/2016 - ...)
5.16.3.3.
5.16.3.3. (01/01/2026 - ...)
5.16.3.4.
5.16.3.4. (26/11/2022 - ...)
Afdeling 5.16.4. [Niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg(verv. BVR 16 mei 2014, art. 210, I: 4 oktober 2014)]
Subafdeling 5.16.4.1. Algemene bepalingen
5.16.4.1.1.
5.16.4.1.1. (... - ...)
5.16.4.1.2.
5.16.4.1.2. (31/03/2012 - ...)
5.16.4.1.3.
5.16.4.1.3. (23/02/2017 - ...)
Subafdeling 5.16.4.2. Verplaatsbare recipiënten
5.16.4.2.1.
5.16.4.2.1. (... - ...)
5.16.4.2.2.
5.16.4.2.2. (01/06/2015 - ...)
Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-12b7640fec58a742f7080d15 (context by lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a)

```text
5.16.4.3.1.
5.16.4.3.1. (... - ...)
5.16.4.3.2.
5.16.4.3.2. (... - ...)
5.16.4.3.3.
5.16.4.3.3. (... - ...)
5.16.4.3.4.
5.16.4.3.4. (... - ...)
5.16.4.3.5.
5.16.4.3.5. (01/10/2019 - ...)
5.16.4.3.6.
5.16.4.3.6. (04/10/2014 - ...)
5.16.4.3.7.
5.16.4.3.7. (... - ...)
[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]
5.16.4.4.0.
5.16.4.4.0. (01/10/2019 - ...)
5.16.4.4.1.
5.16.4.4.1. (04/10/2014 - ...)
5.16.4.4.2.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-61371e13016bacd8fedfe83b (context by lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a)

```text
DEFINITIES EMISSIEJAARVERSLAG (HOOFDSTUK 4.1)
- uitstoot: iedere handeling waarbij een verontreinigende stof in het milieu wordt gebracht als gevolg van een menselijke activiteit, ongeacht de vraag of dat opzettelijk of accidenteel, routinematig of anderszins gebeurt, met inbegrip van morsen, emitteren, lozen, injecteren, verwijderen of storten, dan wel via rioleringen zonder voorziening voor de eindbehandeling van afvalwater.
DEFINITIES BEHANDELEN VAN GASSEN (Hoofdstuk 5.16)
- « LPG-station » :
publiek toegankelijke verdeelinstallatie voor de bevoorrading van motorvoertuigen met vloeibaar gemaakte petroleumgassen (LPG);
- "kwetsbare locatie":
een gebied met kwetsbare locatie is een terrein waarop zich een school, een ziekenhuis of een rust- of verzorgingsinstelling bevindt. Met scholen worden de basisscholen (kleuter- en lager onderwijs) en de secundaire scholen bedoeld.;
- « potentiële woning » :
een woning die volgens de regelgeving inzake ruimtelijke ordening op een onbebouwd bouwperceel kan worden gebouwd.
-“lpg-reservoir”:
vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie
OZONLAAGAFBREKENDE STOFFEN EN GEFLUOREERDE BROEIKASGASSEN
- "ozonlaagafbrekende stoffen": de stoffen opgesomd in de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan, afzonderlijk of in een mengsel, ongeacht of het nieuw geproduceerde, teruggewonnen, gerecycleerde of gegenereerde stoffen betreft;
- "chloorfluorkoolstoffen (CFK's)": de stoffen die zijn opgenomen in groep I van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "halonen": de stoffen die zijn opgenomen in groep III van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "gefluoreerde broeikasgassen" : fluorkoolwaterstoffen (HFK's), perfluorkoolstoffen (PFK's), zwavelhexafluoride en andere broeikasgassen die fluor bevatten, vermeld in bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006, afzonderlijk of in een mengsel;
- "fluorkoolwaterstoffen (HFK's)" : de fluorkoolwaterstoffen (HFK's), vermeld in deel 1 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
- "perfluorkoolstoffen (PFK's)" : de perfluorkoolstoffen (PFK's), vermeld in deel 2 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006.
DEFINITIES KOELINSTALLATIES EN WARMTEPOMPEN
- "koelinstallaties": het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem; het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4ca230b1b45025fe312cb2ee (cited by lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a)

```text
- "koelmiddel": fluïdum dat in een koelinstallatie of een warmtepomp wordt gebruikt voor warmtetransport, dat warmte absorbeert bij een lage temperatuur en druk en die warmte afstaat bij een hogere temperatuur en druk waarbij de aggregatietoestand van het fluïdum doorgaans verandert;
- "koelsysteem": geheel van delen die koelmiddel bevatten en die met elkaar verbonden zijn in een gesloten systeem waarin het koelmiddel circuleert met als oogmerk het onttrekken of verwijderen van warmte;
- "nominale koelmiddelinhoud" : de hoeveelheid koelmiddel waarmee een koelsysteem is gevuld om te functioneren onder de voorwaarden waarvoor het is ontworpen en waarbij de hoeveelheid koelmiddel in een buffer- of reservevat dat met de koelinstallatie of een warmtepomp is verbonden, wordt meegerekend; dat is normaliter de hoeveelheid die is ingebracht bij de eerste indienststelling;
- “relatief lekverlies”: de fractie van de nominale koelmiddelinhoud die ten gevolge van emissies over een kalenderjaar in de volledige installatie verloren werd, in verhouding tot de nominale koelmiddelinhoud. Het relatief lekverlies wordt berekend aan de hand van de hoeveelheden koelmiddel die aan een systeem worden toegevoegd. Het relatief lekverlies wordt bepaald via de volgende formule:
L = (B/N) x 100%, waarbij:
1° L: relatief lekverlies;
2° B: som van alle bijvullingen gedurende een kalenderjaar (kg);
3° N: nominale koelmiddelinhoud van de koelinstallatie of een warmtepomp (kg);
- "bevoegde koeltechnicus" : een technicus die is aangewezen om werkzaamheden aan koelinstallaties en warmtepompen op een verantwoorde manier uit te voeren, ofwel rechtstreeks door de exploitant, ofwel door het koeltechnisch bedrijf dat werkzaamheden aan de koelinstallatie of de warmtepomp uitvoert. Bij het uitvoeren van de werkzaamheden aan koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen als vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, en artikel 6.8.1.1, beschikt de bevoegde koeltechnicus bovendien over een erkenning als koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL voor de desbetreffende categorie I, II, III of IV;
- « airconditioningsysteem » : een combinatie van de bestanddelen die nodig zijn voor een vorm van inpandige luchtbehandeling waardoor de temperatuur wordt geregeld of kan worden verlaagd. Een reversibele warmtepomp wordt beschouwd als een airconditioningsysteem;
- nominaal vermogen: het totale opgestelde koelvermogen, uitgedrukt in kW, dat door de fabrikant voor continu gebruik is aangegeven en gegarandeerd, waarbij het door hem aangegeven nuttig rendement wordt gehaald. Als het airconditioningsysteem of het gecombineerde airconditioning- en ventilatiesysteem op gebouwniveau bestaat uit een aantal individuele installaties, worden de vermogens van de verschillende individuele installaties opgeteld;
- « gebouw » : een overdekte constructie met muren waarvoor energie gebruikt wordt om het binnenklimaat te regelen;
- "ton CO2-equivalent" : een hoeveelheid broeikasgassen, uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
-"aardopwarmingsvermogen" : het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van CO2, berekend in termen van het opwarmingsvermogen in een periode van honderd jaar van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in bijlage I, II en IV van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006 of, voor mengsels, berekend volgens de methode, vermeld in bijlage IV van diezelfde verordening.
AARDGASAFLEVERINSTALLATIES (Hoofdstuk 5.16)
1° aardgasopslag : de vaste drukhouders die dienst doen als buffer voor de opslag van aardgas of tot aardgaskwaliteit opgewaardeerd biogas, alsook de vaste drukhouders die dienst doen als aflaatreservoirs voor het aardgas of tot aardgaskwaliteit opgewaardeerd biogas bij aardgasafleverinstallaties;
2° aardgasaflevereenheden (homecompressors) : de traagvullende inrichtingen voor de bevoorrading van motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas, zonder aardgasopslag, bestaande uit één compressor en een of meer afleverslangen;
3° aardgasafleverinstallaties : de inrichtingen voor de bevoorrading van andere motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas dan aardgasaflevereenheden, bestaande uit een of meer compressoren, een eventuele aardgasopslag, en eenn of meer aflevertoestellen.
DEFINITIES GEÏNTEGREERDE PREVENTIE EN BESTRIJDING VAN VERONTREINIGING
1° belangrijke wijziging van een GPBV-installatie : een wijziging van de aard of de werking, of een uitbreiding van de installatie die gevolgen voor het milieu kan hebben en die volgens de vergunningverlenende overheid significante negatieve effecten kan hebben op mens of milieu. In de zin van deze definitie wordt elke wijziging of uitbreiding van een exploitatie geacht belangrijk te zijn, als de wijziging of uitbreiding op zich voldoet aan de drempelwaarden, voor zover deze bestaan, van een rubriek of subrubriek uit de indelingslijst die in de indelingslijst is aangeduid met het symbool X, voor zover deze indelingscriteria bestaan;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-c58a930106ad01ecd8b01e38 (context by lk-ebbd5fa3-d8d5-4f94-8d49-4c1e14a4137a)

```text
2° gevaarlijke stoffen : gevaarlijke stoffen : stoffen of mengsels als vermeld in artikel 3 van verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 inzake de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006, met toepassing van artikel 3.3.0.2, 12°, van dit besluit, en ter uitvoering van de voormelde verordening (EG) nr. 1272/2008;
3° GPBV-installatie : een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging.
DEFINITIES GELUID (Hoofdstukken 2.2., 4.5., 5.32 en 6.7)
Algemeen
- "A-weging": weging volgens de A-curve,gedefinieerd in de norm IEC 61672-1";
- "A-gewogen geluidsdrukniveau LpA": het A-gewogen momentane niveau van de geluidsdruk;
- "A-gewogen equivalent continu geluidsdrukniveau LAeq.T": het constante A-gewogen geluidsdrukniveau dat gedurende het tijdsinterval T dezelfde geluidsenergie zou veroorzaken als het werkelijk gemeten A-gewogen geluidsdrukniveau gedurende hetzelfde tijdsinterval T;
- "A-gewogen procentueel niveau LANT": het A-gewogen geluidsdrukniveau dat gedurende N % van het tijdsinterval T wordt overschreden;
- "stabiel geluid": geluid waarvan de niveauschommelingen, gemeten als LAeq,1s niet meer bedragen dan 5 dB(A);
- "intermitterend geluid": geluid waarvan het niveau meerdere keren terugvalt tot dat van het residuele geluid en waarbij het geluidsniveau tijdens de verhoging aanhoudt gedurende een periode in de orde van grootte van 2 seconden; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de duur van de desbe-treffende beoordelingsperiode(n);
- "fluctuerend geluid": geluid waarvan het niveau voortdurend en in belangrijke mate varieert; de variaties kunnen zowel periodisch als niet-periodisch zijn; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de desbetreffende beoordelingsperiode(n);
- "impulsachtig geluid": geluid veroorzaakt door zeer kortstondige gebeurtenissen, korter dan 2 seconden, en waarvan het niveau meerdere keren abrupt terugvalt tot dat van het residuele geluid of het oorspronkelijke omgevingsgeluid; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de desbetreffende beoordelingsperiode(n);
- "incidenteel geluid": geluid waarvan het niveau weinig frequent verhoogt ingevolge gebeurtenissen die langer dan 2 seconden duren; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de duur van de desbetreffende beoordelingsperiode(n);
- "tonaal geluid": geluid waarvan het tonale karakter in het frequentiegebied van 50 Hz tot 10.000 Hz wordt aangetoond door:
- ofwel een lineaire tertsbandanalyse (waarde van minstens één tertsband ten minste 5 dB hoger dan waarde van beide aanliggende tertsbanden);
- ofwel hoorbaarheid en een smalbandanalyse in 1/24-octaafbanden;
- "omgevingsgeluid": het geluid op een gegeven plaats en op een gegeven ogenblik; die geldt zowel in open lucht als in een gesloten ruimte;
- "relevante waarde": de getalwaarde van de akoestische grootheid die het geluid van een inrichting, of een deel ervan karakteriseert;
- "specifiek geluid": de relevante waarde die eventueel aangepast wordt met een beoordelingsgetal; tot het specifieke geluid van een inrichting wordt eveneens geluid (lawaai) gerekend, voortgebracht door transport, laad- en losverrichtin-gen, verkeer, het opwarmen en laten draaien van motoren op het terrein van de inrichting, evenals door het in- en uit-gaande verkeer;
- "residueel geluid": geluid dat bestaat na stopzetting of opheffing van één of meer welbepaalde geluidsbronnen van een inrichting die op significante wijze bijdragen tot het omgevingsgeluid;
```

### flemish-vlarem-ii-1995 p-9394f3dcd2d465bc22b58fdc (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
ART. 4.5.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-4ce6a96f227813279c4c5d42 (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
§ 1. Indien volgens een beperkt akoestisch onderzoek een door de inrichting veroorzaakte overschrijding van de in bijlage 4.5.4, 4.5.5 en/of bijlage 2.2.2 bij dit besluit bepaalde richtwaarden wordt vastgesteld, kan de toezichthouder de exploitant(en) verplichten tot uitvoering van een volledig akoestisch onderzoek en dit op kosten van de exploitant(en).
Dit volledige akoestische onderzoek wordt uitgevoerd overeenkomstig bijlage 4.5.2 bij dit besluit en bepaalt de bijdrage van de inrichting of, in voorkomend geval, van elke inrichting tot voormelde overschrijding.
```

### flemish-vlarem-ii-1995 p-d43225701d011130d74ead4c (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
§ 2. Indien het volledige akoestische onderzoek, bedoeld in § 1, uitwijst dat het specifieke geluid in open lucht voortgebracht door de inrichting(en) de in bijlage 4.5.4 bij dit besluit bedoelde richtwaarde met 10 dB(A) of meer overschrijdt, moet(en) de exploitant(en) van de betrokken inrichting(en) op zijn (hun) kosten een saneringsplan opstellen en uitvoeren overeenkomstig de bepalingen van bijlage 4.5.3 bij dit besluit.
```

### flemish-vlarem-ii-1995 p-8ebfced2e761c6e9bc7b8a58 (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
§ 3. Indien het volledige akoestische onderzoek, bedoeld in § 1, uitwijst dat het specifieke geluid in open licht voortgebracht door de inrichting(en) de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden met minder dan 10 dB(A) overschrijdt, kan de vergunningverlenende overheid, op advies van de afdeling Milieu, bevoegd voor de omgevingsvergunning voor de inrichtingen van de 1ste klasse en van de afdeling Milieu, bevoegd voor de omgevingsvergunning en van de bevoegde gemeentelijke milieudienst voor inrichtingen van de 2de klasse, een saneringsplan ter uitvoering opleggen overeenkomstig de bepalingen van bijlage 4.5.3 bij dit besluit.
```

### flemish-vlarem-ii-1995 p-e8448aba6c102db380061212 (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
§ 4. Onverminderd de bepalingen van § 1, 2 en 3 wordt het specifieke geluid binnenshuis van bestaande inrichtingen van klasse 1 of 2 die een gemene muur en/of vloer hebben met bewoonde vertrekken zodanig beperkt dat de richtwaarden van bijlage 2.2.2 bij dit besluit zo goed mogelijk worden benaderd, rekening houdend met de bepalingen van artikel 4.5.1.1 en met gebruik van de beste beschikbare technieken.
Het specifieke geluid van de inrichting wordt gemeten in de bewoonde vertrekken, waarvan vensters en deuren gesloten zijn.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit moet het specifieke geluid van de inrichting aan de bepalingen van deze paragraaf voldoen uiterlijk op 1 augustus 1997.
```

### flemish-vlarem-ii-1995 p-df3169f40aa954844459463c (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
Artikel 1. Inhoud
Een volledig akoestisch onderzoek omvat ten minste :
1° een beschrijving van de bestaande akoestische situatie op basis van immissieniveaus op enkele representatieve meetplaatsen, gemeten onder representatieve meetomstandigheden die voldoen aan de bepalingen van bijlage 4.5.1. bij dit besluit;
2° een weergave en bespreking van de meetresultaten en van de meetomstandigheden met vermelding van de heersende windrichting en windsnelheid op het ogenblik van de metingen;
3° een grondplan met aanduiding van de schaal, waarop de meetpunten zijn aangeduid;
4° een verantwoording van de meetperiode en meetduur van de metingen en van de keuze van de meetpunten en van de meetgrootheden;
5° een beoordeling van de meetresultaten volgens de bepalingen van artikel 4 van bijlage 4.5.1 bij dit besluit en van de artikelen 4.5.1.1 tot en met 4.5.6.1 van dit besluit;
6° een weergave van de door de inrichting veroorzaakte overschrijding van de richtwaarden en/of van de volgens artikel 4.5.6.1 van dit besluit opgelegde bijzondere grenswaarden;
7° een beoordeling of aan de bepalingen van art. 4.5.1.1, § 1, van dit besluit is voldaan indien het specifieke geluid voortgebracht door de inrichting(en) de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden met minder dan 10 dB(A) overschrijdt.
```

### flemish-vlarem-ii-1995 p-21738c00dcb7662a02e1193b (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
Art. 2. Uitvoering
Een volledig akoestisch onderzoek wordt uitgevoerd door een milieudeskundige, erkend in de discipline geluid en trillingen. Mits toestemming van de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving en op verantwoordelijkheid van de milieudeskundige, erkend in de discipline geluid en trillingen, mogen evenwel bepaalde metingen door de exploitant worden uitgevoerd.
Het volledige akoestische onderzoek wordt door de exploitant in drie exemplaren toegestuurd aan de vergunningverlenende overheid, die het ter beoordeling en goedkeuring voorlegt aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving.
BIJLAGE 4.5.3. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-e1792b638f9a25af1c84645e (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
Artikel 1. Inhoud
Een saneringsplan of ontwerp-saneringsplan bevat, naast de elementen van het in bijlage 4.5.2. bij dit besluit vermelde volledige akoestische onderzoek, een inventarisatie van de te saneren geluidsbronnen met vermelding van hun relevante geluidsvermogenniveau en hun frequentiespectrum, een beschrijving van de mogelijkheden tot verbetering van de situatie en van de maatregelen die moeten getroffen worden opdat het specifieke geluid van de betrokken inrichting de richtwaarden zo goed mogelijk zou benaderen, rekening houdend met de bepalingen van artikel 4.5.1.1.van dit besluit en met gebruik van de beste beschikbare technologie dat geen overmatig hoge kosten met zich meebrengt. Het bevat eveneens een voorstel betreffende de uitvoeringstermijnen van de voorgestelde saneringsmaatregelen.
```

### flemish-vlarem-ii-1995 p-9a9ca853e71ca12902216ac6 (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
Art. 2. Redactie
Het saneringsplan of ontwerp-saneringsplan wordt opgesteld in overleg met een milieudeskundige, erkend in de discipline geluid en trillingen. Het wordt ondertekend door deze milieudeskundige en de exploitant die zich hierdoor akkoord verklaart met de inhoud.
Het saneringsplan wordt door de exploitant in drie exemplaren toegestuurd aan de vergunningverlenende overheid, die het ter beoordeling en goedkeuring voorlegt aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving.
```

### flemish-vlarem-ii-1995 p-b8378bec699a701a62f7a188 (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
Art. 3. Uitvoering
Na de beoordeling en de goedkeuring, bedoeld in artikel 2 van deze bijlage, vat de exploitant de uitvoering van het saneringsplan onmiddellijk aan.
Het saneringsplan wordt uitgevoerd in overleg met de milieudeskundige, erkend in de discipline geluid en trillingen, bedoeld in deze bijlage.
BIJLAGE 5.2.2.13 B (vanaf 2017-02-23)
Bijlage 5.2.2.13.B. Relatie temperatuur en druk voor verzadigde stoom
De relatie tussen temperatuur- en drukcondities voor verzadigde stoom kan worden beschreven op de volgende wijze.
T = A + B/( ln(P/10) + C ) | met | T = temperatuur (K) P = druk (bar) A = 42,6776 K B = -3.892,7 K C = -9,48654
(beeld: niet opgenomen)
Dat resulteert in de volgende koppels (temperatuur - druk).
T (K) | P (MPa) | T (° C) | P (bar)
383,15 | 0,143 | 110 | 1,43
384,15 | 0,148 | 111 | 1,48
385,15 | 0,153 | 112 | 1,53
386,15 | 0,158 | 113 | 1,58
387,15 | 0,163 | 114 | 1,63
388,15 | 0,168 | 115 | 1,68
389,15 | 0,174 | 116 | 1,74
390,15 | 0,180 | 117 | 1,80
391,15 | 0,186 | 118 | 1,86
392,15 | 0,192 | 119 | 1,92
```

### flemish-vlarem-ii-1995 p-5747bc46679de8f31a8266e5 (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
393,15 | 0,198 | 120 | 1,98
394,15 | 0,204 | 121 | 2,04
395,15 | 0,211 | 122 | 2,11
396,15 | 0,217 | 123 | 2,17
397,15 | 0,224 | 124 | 2,24
398,15 | 0,231 | 125 | 2,31
399,15 | 0,238 | 126 | 2,38
400,15 | 0,246 | 127 | 2,46
401,15 | 0,253 | 128 | 2,53
402,15 | 0,261 | 129 | 2,61
403,15 | 0,269 | 130 | 2,69
404,15 | 0,277 | 131 | 2,77
405,15 | 0,286 | 132 | 2,86
406,15 | 0,294 | 133 | 2,94
407,15 | 0,303 | 134 | 3,03
408,15 | 0,312 | 135 | 3,12
409,15 | 0,321 | 136 | 3,21
410,15 | 0,331 | 137 | 3,31
411,15 | 0,340 | 138 | 3,40
412,15 | 0,350 | 139 | 3,50
```

### flemish-vlarem-ii-1995 p-0b061f507b0a41faca9eaf0c (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
§ 1. De exploitant treft ter naleving van de bepalingen van dit hoofdstuk, de nodige maatre-gelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken. Naargelang van de omstandigheden en op basis van de technologisch verantwoorde mogelijkheden volgens de beste beschikbare tech-nieken wordt hierbij gebruikgemaakt van een oordeelkundige (her)schikking van de geluidsbronnen, geluidsarme installaties en toestellen, geluidsisolatie en/of -absorptie en/of -afscherming.
```

### flemish-vlarem-ii-1995 p-6d9444f521eefa692a5278f7 (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken.
```

### flemish-vlarem-ii-1995 p-45297ed4abecc1046b30513c (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
ART 4.5.7.0.1. (vanaf 2022-11-26)
Deze afdeling is van toepassing op de laad- en losverrichtingen met vrachtwagens bij inrichtingen die cumulatief aan de volgende voorwaarden voldoen :
1° de inrichting valt onder categorie 47.11 van het referentiekader voor de productie en de verspreiding van statistieken met betrekking tot economische activiteiten in Europa (NACE 2008). Deze categorie wordt omschreven als detailhandel in niet-gespecialiseerde winkels waarbij voedings- en genotsmiddelen overheersen;
2° de inrichting omvat een activiteit als vermeld in rubriek 16.3.2 van de indelingslijst;
3° de inrichting is uitgerust met een bedrijfseigen laad- en losplaats. Een bedrijfseigen laad- en losplaats is een specifieke plaats binnen de perceelsgrenzen van de inrichting die ingericht is voor het laden en lossen van goederen.
```

### flemish-vlarem-ii-1995 p-deb739e4b81d0eb1ef5ff88c (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
4.4.7.2.5. (19/04/2013 - ...)
4.4.7.2.6.
4.4.7.2.6. (19/04/2013 - ...)
4.4.7.2.7.
4.4.7.2.7. (19/04/2013 - ...)
4.4.7.2.8.
4.4.7.2.8. (19/04/2013 - ...)
4.4.7.2.9.
4.4.7.2.9. (19/04/2013 - ...)
4.4.7.2.10.
4.4.7.2.10. (03/11/2026 - ...)
[Afdeling 4.4.8. Installaties met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen (ing. BVR 18 maart 2016, art. 21, I: 5 september 2016)]
4.4.8.1.
4.4.8.1. (05/09/2016 - ...)
4.4.8.2.
4.4.8.2. (05/09/2016 - ...)
4.4.8.3.
4.4.8.3. (05/09/2016 - ...)
4.4.8.4.
4.4.8.4. (01/07/2017 - ...)
```

### flemish-vlarem-ii-1995 p-a99c9ab1465af4273f538671 (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
HOOFDSTUK 4.5. BEHEERSING VAN GELUIDSHINDER
Afdeling 4.5.1. Algemene bepalingen
4.5.1.1.
4.5.1.1. (26/11/2022 - ...)
Afdeling 4.5.2. [Richtwaarden voor het specifieke geluid in open lucht en binnenshuis]
4.5.2.1.
4.5.2.1. (... - ...)
4.5.2.2.
4.5.2.2. (... - ...)
Afdeling 4.5.3. [Voorwaarden voor nieuwe inrichtingen van klasse 1 en 2 en voor veranderingen van bestaande inrichtingen van klasse 1 en 2]
4.5.3.1.
4.5.3.1. (04/10/2014 - ...)
Afdeling 4.5.4. [Voorwaarden voor bestaande inrichtingen van klasse 1 en 2]
4.5.4.1.
4.5.4.1. (23/02/2017 - ...)
Afdeling 4.5.5. [Voorwaarden voor inrichtingen van klasse 3]
4.5.5.1.
4.5.5.1. (31/03/2012 - ...)
[Afdeling 4.5.6. Bijzondere voorwaarden]
4.5.6.1.
```

### flemish-vlarem-ii-1995 p-2fef7b8a5a12d5e6c49fa4e2 (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
4.5.6.1. (23/02/2017 - ...)
[Afdeling 4.5.7. Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen ingedeeld volgens rubriek (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)][16.3.2 van de indelingslijst (verv. BVR 24 juni 2022, art. 11, I: 26 november 2022)]
[Toepassingsgebied en algemene bepalingen (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.0.1.
4.5.7.0.1. (26/11/2022 - ...)
4.5.7.0.2.
4.5.7.0.2. (05/09/2016 - ...)
[Voorwaarden tijdens het laden en lossen van goederen (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.0.3.
4.5.7.0.3. (05/09/2016 - ...)
[Voorwaarden tijdens het manoeuvreren van de vrachtwagen (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.0.4.
4.5.7.0.4. (05/09/2016 - ...)
[Subafdeling 4.5.7.1. Voorwaarden voor laad- en losverrichtingen in de dagrand (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
[ Algemene bepalingen (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.1.1.
4.5.7.1.1. (05/09/2016 - ...)
[Laden en lossen van goederen bij inrichtingen met een laad- en losplaats in open lucht (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.1.2.
4.5.7.1.2. (05/09/2016 - ...)
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-58d80095f69d3ade95b76b0f (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-318b775b2aa503d04fa0bc85 (cited by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-c5f5f5ee1f4b0f3f5f81eb28 (context by lk-eeb5571d-c9fe-4113-a95e-64b13acde096)

```text
§ 1 ingedeelde inrichtingen die niet beantwoorden aan de criteria terzake "bestaande inrichtingen",
```

### flemish-vlarem-ii-1995 p-057439a9494883b3b4b750ab (context by lk-f1315dac-d94a-4569-abb4-36d3bcf74e9d)

```text
ART. 5.17.3.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-aebfeaa35e2e35ad48ad398b (cited by lk-f1315dac-d94a-4569-abb4-36d3bcf74e9d)

```text
§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bb132bcccdcf5aa0f9698a4a (context by lk-f1315dac-d94a-4569-abb4-36d3bcf74e9d)

```text
§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen.
```

### flemish-vlarem-ii-1995 p-e92807ab558357bc2f583004 (context by lk-f1315dac-d94a-4569-abb4-36d3bcf74e9d)

```text
§2. In afwijking van paragraaf 1 mogen gassen gerangschikt in verschillende van de groepen, vermeld in artikel 5.17.3.1.1, §4, wel samen in eenzelfde compartiment worden opgeslagen op voorwaarde dat de minimumafstand, vermeld in artikel 5.17.3.3.3, tussen deze groepen nul meter bedraagt.
```

### flemish-vlarem-ii-1995 p-0cd32d96f43fa77ac217e2da (cited by lk-f1315dac-d94a-4569-abb4-36d3bcf74e9d)

```text
§3. In de opslagplaatsen en in de zones die begrensd zijn door de scheidingsafstanden en de schermen, vermeld in artikel 5.17.3.3.3, is het verboden overtappingsoperaties in verplaatsbare recipiënten uit te voeren.
```

### flemish-vlarem-ii-1995 p-a334f56fc28a46f47841e213 (context by lk-f1315dac-d94a-4569-abb4-36d3bcf74e9d)

```text
ART. 5.17.3.3.4. (vanaf 2015-06-01)
Bouw van houders voor gassen andere dan vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan
De bouw van de al of niet vacuüm-geïsoleerde houders voor gassen andere dan vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan, is aangepast aan het gas dat ze bevatten volgens een code van goede praktijk.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-fe78480dc4a2bd4933e81a44 (cited by lk-f1315dac-d94a-4569-abb4-36d3bcf74e9d)

```text
ART. 5.17.3.3.2. (vanaf 2015-06-01)
Inrichting opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-32516b8808a4cc800890d9b7 (context by lk-f1315dac-d94a-4569-abb4-36d3bcf74e9d)

```text
§1. Als er in de inrichting gassen gerangschikt in verschillende van de groepen, vermeld in artikel 5.17.3.1.1, §4, worden opgeslagen, wordt de opslagplaats verdeeld in verschillende compartimenten, waarbij in elk compartiment alleen gassen gerangschikt in eenzelfde groep mogen worden opgeslagen.
Tussen deze verschillende compartimenten bestaan minimum de afstanden, vermeld in artikel 5.17.3.3.3.
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-f1315dac-d94a-4569-abb4-36d3bcf74e9d)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-f1315dac-d94a-4569-abb4-36d3bcf74e9d)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-f1315dac-d94a-4569-abb4-36d3bcf74e9d)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### flemish-vlarem-ii-1995 p-828d7ad8ea2c749d7bd6f9c3 (context by lk-f19501a5-8b3c-4da5-bab6-cf4581c2a784, lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00)

```text
§ 6. Alle passende voorzorgsmaatregelen worden getroffen om de emissies bij het starten en stilleggen van de installatie tot een minimum te beperken.
```

### flemish-vlarem-ii-1995 p-e4e8467aea254ac8e24cf2f6 (cited by lk-f19501a5-8b3c-4da5-bab6-cf4581c2a784, lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00)

```text
ART. 5.60.5. (vanaf 2017-02-23)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn voor de exploitant bij een opvulling in den droge, al dan niet onder het grondwaterpeil, de volgende voorwaarden van toepassing:
1° de voet van de hellingen wordt aangezet op ongeroerde of voldoende stabiele gronden;
2° de opvulling wordt zo uitgevoerd dat er geen stagnerend water kan voorkomen op de definitieve hellingen;
3° de definitieve hellingen en opvulling worden voldoende verdicht zodat de stabiliteit ervan verzekerd is;
4° de definitieve hellingen worden binnen drie maanden na de realisatie ervan ingezaaid of aangeplant.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn voor de exploitant bij een opvulling van waterplassen de volgende voorwaarden van toepassing:
1° bij een opvulling door middel van opspuiten:
a) de globale hellingsgraad van de hellingen mag niet steiler zijn dan 1:7 en er mogen lokaal geen lagen met een dikte van meer dan vijf meter en een hellingsgraad van meer dan 1:4 voorkomen;
b) het opspuiten wordt gedaan vanaf de voet van de hellingen;
c) het opspuiten wordt in lagen uitgevoerd. Daarvoor wordt de spuitmond voldoende vaak verplaatst, eerst in de lengterichting van de helling en daarna stapsgewijs dwars op de helling;
d) de delen van de definitieve hellingen en de lagen die boven het waterpeil komen, worden voldoende verdicht zodat de stabiliteit ervan verzekerd is;
e) de delen van de definitieve hellingen die boven het waterpeil komen, worden binnen drie maanden na de realisatie ervan ingezaaid of aangeplant;
f) als er wordt opgevuld vanop een bestaande berm onder water, wordt er een veiligheidszone in stand gehouden tussen de voet van de helling en de rand van de berm. De breedte van de veiligheidszone is minstens gelijk aan de diepte van de plas onder de berm, met een minimum van tien meter;
2° bij een opvulling door middel van droog grondverzet:
a) de delen van de definitieve hellingen en opvulling die boven het waterpeil komen, worden voldoende verdicht zodat de stabiliteit ervan verzekerd is;
b) de delen van de definitieve hellingen die boven het waterpeil komen, worden binnen drie maanden na de realisatie ervan ingezaaid of aangeplant;
c) als er wordt opgevuld vanaf de kruin van de te realiseren helling tot op een bestaande berm onder water, wordt er voor het bepalen van de breedte van deze berm rekening gehouden met het bresprofiel, vermeld in artikel 1.1.2 onder de subtitel “definities ontginningen”. Deze berekende breedte wordt vermeerderd met een veiligheidszone die minstens even breed is als de diepte van de plas onder de berm, met een minimum van tien meter.
```

### flemish-vlarem-ii-1995 p-f4ac3bfd3860f038edeae7ea (context by lk-f19501a5-8b3c-4da5-bab6-cf4581c2a784, lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00)

```text
ART. 5.62.2.2. (vanaf 2017-02-23)
Afvalwater dat afkomstig is van inrichtingen voor het kweken van aquatische organismen bij een temperatuur minder dan 12°C, wordt geloosd via een dubbele barrière. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, bestaan die barrières uit:
1° een mechanische filter, zoals een trommelzeef, bandzeef of andere zeefplaten < 80 µm, voor het mechanisch zuiveren van het recirculatiewater als eerste barrière;
2° een bijkomende fijnere mechanische filter die biologisch materiaal met inbegrip van pathogenen uit het effluent haalt en naar een slibcontainer brengt of een installatie die biologisch materiaal met inbegrip van pathogenen uit het effluent afdoodt (anaerobe sludge reactor) als tweede barrière.
```

### flemish-vlarem-ii-1995 p-f6480546b3323e0e3525f091 (context by lk-f19501a5-8b3c-4da5-bab6-cf4581c2a784, lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00)

```text
ART. 5.53.4.4. (vanaf )
[Gedurende ten minste twee maanden voorafgaand aan het oppompen van grondwater moe­ten wekelijkse peilme­tingen worden uitgevoerd in de peilputten, bedoeld in artikel 5.53.4.1. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-28136c51a8ff752e516df673 (cited by lk-f19501a5-8b3c-4da5-bab6-cf4581c2a784, lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00)

```text
ART. 5.60.1. (vanaf )
[De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst. (ing. B.V.R. 31 mei 2002, art. 4, I: 29 juni 2002)]
```

### flemish-vlarem-ii-1995 p-dfc476515043af462dff1c4d (context by lk-f19501a5-8b3c-4da5-bab6-cf4581c2a784, lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00)

```text
ART. 6.3.0.2. (vanaf )
Het gebruik en de intensiteit van licht­bronnen in open lucht zijn beperkt tot de noodwen­digheden inzake uitba­ting en vei­ligheid. De verlich­ting is dermate geconcipieerd dat niet-functionele lichtover­dracht naar de omgeving maximaal wordt beperkt.
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-9691dbddea79ed479596f1e5 (context by lk-f19501a5-8b3c-4da5-bab6-cf4581c2a784, lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00)

```text
59.9. | impregneren van houten oppervlakken elke activiteit waarbij een houtverduurzamingsmiddel in het hout wordt gebracht
59.9. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.10. | coating van leder Daaronder valt niet de coating van substraten met metalen met behulp van elektroforese en chemische spuittechnieken. Als de coatingactiviteit ook een stap omvat waarbij hetzelfde artikel wordt bedrukt, ongeacht de daarbij gebruikte techniek, wordt die stap als onderdeel van de coatingactiviteit beschouwd. Drukactiviteiten die als afzonderlijke activiteiten plaatsvinden, vallen daar niet onder.
59.10. | 1° | | | met een jaarlijks oplosmiddelverbruik van 10 ton tot en met 25 ton | 2 | | | | B
59.10. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.11. | fabricage van schoeisel elke activiteit met betrekking tot de fabricage van volledig schoeisel of delen daarvan
59.11. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.12. | lamineren van hout en kunststof elke activiteit met het oog op het aaneenhechten van hout of kunststof voor de vervaardiging van laminaten
59.12. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.13. | aanbrengen van lijmlagen activiteiten waarbij een kleefstof op een oppervlak wordt aangebracht, met uitzondering van het aanbrengen van lijmlagen en lamineren samenhangend met drukprocessen
59.13. | 1° | | | met een jaarlijks oplosmiddelverbruik van 5 ton tot en met 15 ton | 2 | | | | B
59.13. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.14. | vervaardiging van coatingmengsels, lak, inkt en kleefstoffen de vervaardiging van de bovenvermelde eindproducten en, als dat in dezelfde inrichting gebeurt, van halffabrikaten door het mengen van pigmenten, hars en kleefstoffen met organische oplosmiddelen of andere draagstoffen, waaronder dispergeren en predispergeren, aanpassen van de viscositeit en de kleur en bewerkingen om de verpakking te vullen met het eindproduct
59.14. | 1° | | | met een jaarlijks oplosmiddelverbruik van 100 ton tot en met 1000 ton | 2 | | | | B
59.14. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 1000 ton | 1 | | A | M2 | B
59.15. | bewerking van natuurlijke of synthetische rubber elke activiteit met betrekking tot het mengen, malen, vermengen, kalanderen, extruderen en vulkaniseren van natuurlijke of synthetische rubber en alle nevenbewerkingen om natuurlijke of synthetische rubber te bewerken tot eindproduct
59.15. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.16. | extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën alle activiteiten waarbij plantaardige olie uit zaden en ander plantaardig materiaal wordt geëxtraheerd, droge residuen tot diervoeder worden verwerkt, of vetten en plantaardige olie uit zaden, plantaardig materiaal of dierlijk materiaal worden geraffineerd
59.16. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 10 ton | 1 | | A | M2 | A
59.17. | vervaardiging van geneesmiddelen de chemische synthese, fermentatie, extractie, formulering en afwerking van geneesmiddelen en de vervaardiging van halffabrikaten, voor zover die op dezelfde plaats gebeuren
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ed608898a619ca194c9ecd1c (cited by lk-f19501a5-8b3c-4da5-bab6-cf4581c2a784, lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00)

```text
59.17. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 50 ton | 1 | | A | M2 | B
60. | volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend. Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling. Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2. Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vallen in deze rubriek en zijn niet vergunningsplichtig volgens rubriek 30. Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek.
60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2 | N,O,W
60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1 | N,O,W | N | | O
61. | Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Dit zijn permanente inrichtingen (die langer dan 1 jaar in exploitatie zullen zijn) voor grondpartijen die er tijdelijk worden gestockeerd. Beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
61.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
61.1. | 1° intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 500 ton | | | | 2 | M
61.1. | 2° intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 500 ton of meer | | | | 1 | M | B | M1
61.2 | tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007
61.2 | 1° | | | met een capaciteit van 1000 m³ tot en met 10.000 m³ | 3
61.2 | 2° | | | met een capaciteit van meer dan 10.000 m³ | 2 | N,O | N | | O
62. | aquacultuur
62.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
62.1. | 1° | | intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 1000 ton | | 2 | M
62.1. | 2° | | intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 1000 ton of meer | | 1 | M | N
62.2. | Gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur als vermeld in de verordening aquacultuur Uitzondering: vallen niet onder deze indelingsrubriek: • het houden van (niet kweken of telen) sierwaterdieren of -planten: • in dierenwinkels, tuincentra, afgesloten tuinvijvers of aquaria die voldoen aan artikel 6 van beschikking 2006/656/EG van de Commissie van 20 september 2006; • in voorzieningen die zijn uitgerust met effluentbehandelingssystemen die aan de doelstellingen van artikel 1 van de verordening aquacultuur voldoen; • translocaties van plaatselijk niet-voorkomende soorten binnen een lidstaat, tenzij wetenschappelijk advies duidt op mogelijke gevaren voor het milieu als gevolg van de translocatie. (Er kan overlapping zijn met rubriek 62.1.)
62.2. | 1° | | in gesloten aquacultuurvoorziening | | 2 | M
62.2. | 2° | | in open aquacultuurvoorziening | | 1 | | N
63 | opslag en ontwatering van bagger- of ruimingsspecie die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in titel III, hoofdstuk XIII van het Bodemdecreet van 27 oktober 2006 en titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007: Uitzondering: De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie die wordt uitgevoerd conform titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bagger- of ruimingsspecie zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
| 1° opslag in afwachting van ontwatering | | | | 2 | O,T
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ee0280d08b9e5c6b36bd2608 (context by lk-f19501a5-8b3c-4da5-bab6-cf4581c2a784, lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00)

```text
| 2° opslag en ontwatering | | | | 2 | O,T
64 | irrigatie voor landbouwdoeleinden Irrigatie door bevloeiing en beregening, zowel oppervlakkig als rechtstreeks in de wortelzone
64 | een irrigatieproject van 100 ha en meer voor landbouwdoeleinden | | | | 1 | W | N
65 | droogleggingsprojecten via regelbare constructies voor landbouwdoeleinden Droogleggingsprojecten via een andere regelbare constructie voor landbouwdoeleinden dan de constructies, vermeld in rubriek 53.3. Er kan overlapping zijn met een of meer subrubrieken van rubriek 56. Uitzondering: projecten die onder het toepassingsgebied vallen van, en in overeenstemming zijn met, een goedgekeurd peilbesluit als vermeld in artikel 26/2 van het besluit van de Vlaamse Regering van 5 mei 2023 over het peilbeheer op onbevaarbare waterlopen en grachten.
65 | 1° een droogleggingsproject via regelbare constructie van 50 ha of meer | | | | 1 | | N
65 | 2° een droogleggingsproject via regelbare constructie van 15 ha of meer, dat een aanzienlijke verlaging van de freatische grondwatertafel in een bijzonder beschermd gebied tot gevolg kan hebben | | | | 1 | | N
noot: A. Maximale grenswaarden voor het VOS-gehalte van verven en vernissen
| productsubcategorie | type | fase I (VOS g/l gebruiksklaar product) vanaf 1 januari 2007 | fase II (VOS g/l gebruiksklaar product) vanaf 1 januari 2010
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | WG | 75 | 30
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | SG | 400 | 30
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | WG | 150 | 100
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | SG | 400 | 100
c) | buitenmuren met minerale ondergrond | WG | 75 | 40
c) | buitenmuren met minerale ondergrond | SG | 450 | 430
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | WG | 150 | 130
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | SG | 400 | 300
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | WG | 150 | 130
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | SG | 500 | 400
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | WG | 150 | 130
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | SG | 700 | 700
```

### flemish-vlarem-ii-1995 p-71769b721271d454f9ad3a02 (context by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
ART. 5.53.1.3. (vanaf )
De exploitant neemt alle voorzorgen teneinde schade aan onroerende goederen binnen de invloedsstraal van een grondwaterwinning te vermijden. Indien door het onttrekken van het grondwater zet-tingsgevoelige gronden, inzonderheid veen en turf, ontwaterd kunnen worden, laat hij op zijn kosten voor de ingebruikname van de grondwaterwinning een plaatsbeschrijving uitvoeren van al de constructies gelegen in zettingsgevoelige gronden die door ontwatering een gevaar zijn voor de stabiliteit van deze constructies binnen de invloedszone. Op deze constructies worden zettingsbakens aangebracht en genivelleerd ten opzichte van een referentiepunt buiten de invloedszone. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-28087a67bb3a6c2f77d3d958 (cited by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
ART. 5.53.2.1. (vanaf )
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voor-komen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-e3e9f070588e63ce582bb01d (context by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
ART. 5.53.4.3. (vanaf )
In het geval van afgesloten watervoerende lagen mag het grondwaterpeil in een centraal aangelegde peilput of bij ontstentenis daarvan in elke grondwaterwinningsput van de grondwaterwinning niet dalen beneden een door de vergunningverlenende overheid bepaald peil (in meters onder het maaiveld). De ver-gunningverlenende overheid kan de plaatsing van een contactelektrode in een centraal aangelegde peilput of bij ontstentenis daarvan in elke grondwaterwinningsput die de winning stillegt wanneer dit peil bereikt wordt, opleggen. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-428476a844aaeede9f702335 (context by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
ART. 5.53.1.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-c72543cbe603ddb9a990141e (cited by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-68bbf34722ac16e9d3759fd5 (context by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
§ 2....
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | | | | | | | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | | | | | | | 2 | G
49.3. | […] | | | | | | | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | | | | | | | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
51.1. | 1° | | | inrichtingen voor activiteiten van risiconiveau 1 | | | | 3
51.1. | 2° | | | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | 1 | G | N
51.1. | 3° | | | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | 1 | G | A | M2
51.1. | 4° | | | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | 1 | G | A | M2
51.2. | Pathogene organismen
51.2. | andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
51.2. | 1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | | | 1 | G | N
51.2. | 2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | | | 1 | G | A | M2
51.2. | 3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | | | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
52.1.1. | 1° | | | indirecte lozing van huishoudelijk afvalwater in grondwater | | | | 2 | W
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
52.1.1. | 2° | | | indirecte lozing van bedrijfsafvalwater in grondwater | | | | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | | | | | | | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | | | | | | | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | | | | | | | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | | | | | | | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3
53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
53.3. | 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | | | | | | | 1
53.3. | 2° andere bestaande drainering dan de drainering, vermeld in punt 1° | | | | | | | 3
53.3. | 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | | | | | | | 3 | | N
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (cited by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
53.3. | 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | | | | | | | 2
53.3. | 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | | | | | | | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
53.5. | In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
53.5. | 1° | | | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.5. | | | | a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | | | | 3
53.5. | | | | b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | | | | 2 | W
53.5. | 2° | | | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | | | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | | | | 3
| | | | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | | | | 1 | W | N
| 3° | | | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | | | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | | | | 3
| | | | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | | | | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
53.6. | 1° | | | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
53.6. | | | | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | | | | 3
53.6. | | | | b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
```

### flemish-vlarem-ii-1995 p-e5105981344cd985ee9aa7db (context by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
§ 1. Deze afdeling is alleen van toepassing op activiteiten die in de eerste klasse ingedeeld zijn van rubriek 53.5.2°, c), 53.6, 53.7, 53.8 en 53.12.
```

### flemish-vlarem-ii-1995 p-add271578a63200e28dfba34 (cited by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
§ 2. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de aanleg van de volgende peilputten verplicht:
1° voor grondwaterwinningen uitsluitend uit freatische watervoerende lagen:
a) voor de schijf van 30001 m³ tot 1 miljoen m³ per jaar vergund debiet: één peilput per begonnen eenheid van 200.000 m³ per jaar vergund debiet;
b) voor de schijf van 1 miljoen of meer m³ per jaar vergund debiet: één peilput per begonnen eenheid van 500.000 m³ per jaar vergund debiet;
2° voor grondwaterwinningen uitsluitend uit afgesloten watervoerende lagen:
a) voor de schijf van 30.001 m³ tot 500.000 m³ per jaar vergund debiet: één peilput;
b) voor de schijf van 500.000 of meer m³ per jaar vergund debiet: één peilput per begonnen eenheid van 500.000 m³ per jaar vergund debiet met een maximum van drie peilputten;
3° voor grondwaterwinningen zowel uit freatische als uit afgesloten watervoerende lagen:
a) voor zowel de freatische watervoerende laag als de afgesloten watervoerende lagen wordt met toepassing van punt 1° en 2° het aantal peilputten vastgelegd;
b) onafhankelijk van het aantal peilputten dat met toepassing van punt a) verkregen wordt, moet er minimaal één peilput zijn met filters in de diepste watervoerende laag waaruit grondwater gewonnen wordt en alle bovenliggende watervoerende lagen;
4° voor grondwaterwinningen uit verschillende afgesloten watervoerende lagen:
a) voor elk van de afgesloten watervoerende lagen afzonderlijk worden met toepassing van punt 2° het aantal peilputten vastgelegd;
b) onafhankelijk van het aantal peilputten dat met toepassing van punt a) verkregen wordt, moet er minimaal één peilput zijn met filters in de diepste watervoerende laag waaruit grondwater gewonnen wordt en alle bovenliggende watervoerende lagen.
De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2. Elke peilput wordt voorzien van peilbuizen met filters in de watervoerende laag waaruit grondwater gewonnen wordt en in alle daarboven gelegen watervoerende lagen. Als de peilbuizen in meerdere peilputten worden geïnstalleerd, worden de gesplitste peilputten maar als één peilput beschouwd bij het bepalen van het aantal peilputten. De ligging van de peilputten moet in overleg met een MER-deskundige in de discipline water, deeldomein geohydrologie als vermeld in artikel 6, 1°, d), 4), van het VLAREL, zo worden bepaald dat de afpompingskegel van de waterwinning in de aangesproken watervoerende laag en de invloed in de bovenliggende watervoerende lagen door meting bepaald kan worden. De diameter van de peilbuis in de watervoerende laag waaruit water gewonnen wordt, moet ook het nemen van waterstalen mogelijk maken.
```

### flemish-vlarem-ii-1995 p-937b9f0f68830b2270d5dd03 (context by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
ART. 5.53.4.7. (vanaf 2024-10-06)
De exploitant van een grondwaterwinning, waarvan het vergunde volume meer dan 30.000 m³ per jaar bedraagt, deelt elk jaar op elektronische wijze de resultaten van het voorgaande kalenderjaar mee van de gewonnen volumes grondwater per watervoerende laag, de analyses van het grondwater en de peilmetingen. De exploitant doet die mededeling conform de bepalingen van het besluit van de Vlaamse Regering van 2 april 2004 betreffende het integrale milieujaarverslag. Voor grondwaterwinningen voor openbare watervoorziening kunnen de resultaten, in afwijking van de modelformulieren, vermeld in het voormelde besluit, elektronisch worden bezorgd aan de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering, op een wijze die die entiteit vaststelt.
```

### flemish-vlarem-ii-1995 p-a8b6ecdf5bb49eccf7dff64f (context by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
ART. 5.53.6.2.5. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-464746ec4d83dd7210468eb0 (cited by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
§1. In afwijking van artikel 5.53.4.1, §2, en artikel 5.53.4.2 is voor de grondwaterwinningen, vermeld in rubriek 53.6, 3°, van de indelingslijst, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, de aanleg van de volgende peilputten verplicht:
1° voor de schijf van 100.001 m³ tot en met 500.000 m³ per jaar vergund debiet: één peilput;
2° voor de schijf van meer dan 500.000 m³ per jaar vergund debiet: één peilput per begonnen eenheid van 500.000 m³ per jaar vergund debiet met een maximum van drie peilputten.
De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2. Elke peilput wordt voorzien van peilbuizen met filters in de watervoerende laag waaruit grondwater gewonnen wordt en in alle watervoerende lagen die daarboven liggen. Als de peilbuizen in verschillende peilputten worden geïnstalleerd, worden de gesplitste peilputten maar als één peilput beschouwd bij het bepalen van het aantal peilputten. De ligging van de peilputten moet in overleg met een MER-deskundige in de discipline water, deeldomein geohydrologie, als vermeld in artikel 6, 1°, d), 4), van het VLAREL, zo worden bepaald dat minstens in één peilput de thermische interferentie van het geothermiesysteem door meting bepaald kan worden. Bij meerdere peilputten wordt de ligging van de bijkomende peilputten zo bepaald dat ofwel de thermische interferentie van het geothermiesysteem door meting bepaald kan worden ofwel de afpompingskegel van de waterwinning in de aangesproken watervoerende laag en de invloed in de bovenliggende watervoerende lagen door meting bepaald kunnen worden. De diameter van de peilbuis in de watervoerende laag waaruit water gewonnen wordt, moet ook het nemen van waterstalen mogelijk maken.
Voor de grondwaterwinningen, vermeld in rubriek 53.6, 3°, van de indelingslijst, die aangelegd zijn voor 1 juli 2025, worden peilputten die aangelegd zijn in overeenstemming met artikel 5.53.4.1, §2, ook aanvaard.
```

### flemish-vlarem-ii-1995 p-026bb255a560453825cf219a (context by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
§2. In afwijking van artikel 5.53.4.1, §2, en artikel 5.53.4.2 is, voor de grondwaterwinningen, vermeld in rubriek 53.6, 4°, van de indelingslijst, de aanleg van peilputten niet verplicht.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-76d00d45014823a3166ae1f0 (context by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
5.51.2.2.
5.51.2.2. (01/08/2006 - ...)
Afdeling 5.51.3. [Risicoanalyse. Inperkings- en andere beschermingsmaatregelen (verv. B.V.R. 6 februari 2004, art. 9)]
5.51.3.1.
5.51.3.1. (... - ...)
Afdeling 5.51.4 [Verplichtingen van de gebruiker en toezicht (verv. B.V.R. 6 februari 2004, art. 9)]
5.51.4.1.
5.51.4.1. (20/09/2013 - ...)
5.51.4.2.
5.51.4.2. (23/02/2017 - ...)
5.51.4.3.
5.51.4.3. (... - ...)
Afdeling 5.51.5. [Ongevallen]
5.51.5.1.
5.51.5.1. (20/09/2013 - ...)
Afdeling 5.51.6. [Bijlagen]
5.51.6.1.
5.51.6.1. (... - ...)
HOOFDSTUK 5.52. [LOZINGEN IN GRONDWATER]
5.52.0.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e1549afe69e01a3c7a3eb9b9 (cited by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
5.52.0.1. (... - ...)
[HOOFDSTUK 5.53. WINNING VAN GRONDWATER]
[Afdeling 5.53.1. Algemene bepalingen]
5.53.1.1.
5.53.1.1. (26/11/2022 - ...)
5.53.1.2.
5.53.1.2. (06/10/2024 - ...)
5.53.1.3.
5.53.1.3. (... - ...)
5.53.1.4.
5.53.1.4. (31/03/2012 - ...)
[Afdeling 5.53.2. Algemene voorwaarden (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.2.1.
5.53.2.1. (... - ...)
5.53.2.2.
5.53.2.2. (06/10/2024 - ...)
5.53.2.3.
5.53.2.3. (04/10/2014 - ...)
[Afdeling 5.53.3. Meetinrichtingen voor het opgepompte grondwater (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.3.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cf4220667155f539c1545c86 (context by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
5.53.3.1. (26/11/2022 - ...)
5.53.3.2.
5.53.3.2. (06/10/2024 - ...)
5.53.3.3.
5.53.3.3. (06/10/2024 - ...)
[Afdeling 5.53.4. Grondwaterwinningen waarvan het vergunde volume meer dan 30.000 kubieke meter per jaar bedraagt (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.4.1.
5.53.4.1. (08/04/2025 - ...)
5.53.4.2.
5.53.4.2. (23/02/2017 - ...)
5.53.4.3.
5.53.4.3. (... - ...)
5.53.4.4.
5.53.4.4. (... - ...)
5.53.4.5.
5.53.4.5. (23/02/2017 - ...)
5.53.4.6.
5.53.4.6. (01/10/2019 - ...)
5.53.4.7.
5.53.4.7. (06/10/2024 - ...)
```

### flemish-vlarem-ii-1995 p-231bb9ab807d78c21f35c16c (context by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
§ 2. De voorwaarden uit lopende vergunningen die strenger zijn dan de voorschriften van dit besluit blijven onverminderd van kracht voor de duur van de lopende vergunning. De bevoegde vergunningverlenende overheid kan deze bestaande voorwaarden evenwel wijzigen, ondermeer door ze op verzoek van de exploitant aan te passen aan de voorwaarden van dit besluit.
```

### flemish-vlarem-ii-1995 p-5b539a484b5d330c5db0b562 (cited by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
§ 3. Zijn (bepaalde) voorwaarden uit lopende vergunningen minder streng dan de voorschriften van dit besluit, dan dienen de strengere voorschriften van dit besluit, en de eventuele bijkomende voorschriften ervan, nageleefd met ingang van 1 januari 1996 behalve voor de hierna bepaalde voorschriften, die van toepassing zijn vanaf:
a) ...
b) 1 januari 1999 voor de door dit besluit voor nieuwe inrichtingen voorgeschreven emissie- of constructienormen, andere dan onder a vermelde, wanneer geen specifieke regelingen voor bestaande inrichtingen zijn vastgesteld;
c) 1 januari 1997 voor de door dit besluit voor bestaande inrichtingen voorgeschreven specifieke emissiegrenswaarden; deze voor bestaande inrichtingen geldende normen blijven van toepassing, tot de desbetreffende inrichting door een nieuwe wordt vervangen, ongeacht eventuele tussentijdse hernieuwing van de vergunning maar onverminderd de bevoegdheid van de vergunningverlenende overheid om de vergunningsvoorwaarden te wijzigen.
(In afwijking van artikel 3.2.1.2, § 3, en tenzij anders vermeld in de desbetreffende bepalingen moeten bestaande inrichtingen aan de strengere en bijkomende voorschriften die door het B.V.R. 19 januari 1999 aan dit besluit worden toegevoegd, voldoen:
1° vanaf 1 januari 2003 voor de strengere of bijkomende voorschriften die emissie- of constructienormen betreffen;
2° vanaf 1 januari 2000 voor de strengere of bijkomende voorschriften die geen emissie- of constructienormen betreffen;
zie: B.V.R. 19 januari 1999, art. 301, B.S., 31 maart 1999)
```

### flemish-vlarem-ii-1995 p-998d2c6ee921c6e952179e6c (context by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
§ 4. In afwijking op de voorgaande paragrafen worden alle bepalingen in de lopende vergunningen met betrekking tot emissiejaarverslagen, meetstrategieen en meetfrequenties onmiddellijk vervangen door de bepalingen van dit besluit.
```

### flemish-vlarem-ii-1995 p-3891b22d79b716bd4e93370d (cited by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
ART. 6.9.0.1. (vanaf 2010-03-05)
Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen.
```

### flemish-vlarem-ii-1995 p-06e50ffb12389ad913b211ba (cited by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
ART. 6.9.1.2. (vanaf 2010-03-05)
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht.
BIJLAGE 4.2.5.2.(deel 2) (vanaf 2010-03-05)
Pesticiden
Organochloorpesticiden (OCP)
α-hexachloorcyclohexaan (alpha-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-hexachloorcyclohexaan (ss-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
γ-hexachloorcyclohexaan (gamma-HCH, lindaan) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
δ-hexachloorcyclohexaan (delta-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
aldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
isodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
dieldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endrin | 1000 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
telodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
hexachloorbenzeen (HCB) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloor | 500 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloorepoxide | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
α-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endosulfansulfaat | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
```

### flemish-vlarem-ii-1995 p-50a3b23eef18fac2d3379951 (context by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
trans-chloordaan | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
cis-chloordaan | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
o,p'-DDD | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
o,p'-DDT | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
o,p'-DDE | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
p,p'-DDD | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
p,p'-DDT | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
p,p'-DDE | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
2,3,5,6-tetrachloornitrobenzeen (tecnazene) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
pentachloornitrobenzeen (quintozene) | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
methoxychlor | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
Organofosforpesticiden (OPP)
azinfos-ethyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
azinfos-methyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
bromophos | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
bromophos-ethyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
chlorfenvinphos | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
chlorpyrifos | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
chlorpyrifos-methyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
diazinon | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
```

### flemish-vlarem-ii-1995 p-e3b915f8b49a954309af79ea (context by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
§ 7. Ventilatie- en andere openingen zijn voorzien van roos­ters en/of vliegengaas.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-b9dbddf4eef21b1827f6c1d6 (context by lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
53.6. | 2° | | | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m³/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
| 3° | | | met een opgepompt debiet van meer dan 100.000 m³/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | | | | 1 | W | N
| 4° | | | met een diepte van 500 m of meer ten opzichte van het maaiveld. | | | | 1 | W, N | N
53.7. | andere boringen van grondwaterwinningsputten en grondwaterwinning voor de openbare watervoorziening dan de boringen, vermeld in subrubriek 53.1 | | | | | | | 1 | W | N
53.8. | andere boringen van grondwaterwinningsputten en grondwaterwinning dan de boringen, vermeld in rubriek 53.1 tot en met 53.7 en 53.12, waarvan
53.8. | 1° | | | het totaal opgepompte debiet kleiner is dan of gelijk is aan 5000 m³ per jaar en
53.8. | 1° | | | a) alle putten een diepte hebben die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | | | | 3
53.8. | 1° | | | b) minimaal één put een diepte heeft die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | | | | 2 | T, W | N
53.8. | | | | c) het grondwater uitsluitend met een hand-, voet- of neuspomp wordt gewonnen, en die gelegen zijn binnen beschermingszone type III | | | | 3
53.8. | 2° | | | het totaal opgepompte debiet groter is dan 5000 m³ per jaar en kleiner is dan of gelijk is aan 30.000 m³ per jaar | | | | 2 | T, W | N
53.8. | 3° | | | het totaal opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | T, W | N
53.9. | [...]
53.10. | ...
53.11. | werken voor het onttrekken van grondwater: Er kan overlapping zijn met een of meer subrubrieken van rubriek 53.
53.11. | 1° | | | | onttrekken van grondwater, met inbegrip van het weer in de ondergrond brengen van grondwater, met een netto onttrokken debiet van 2500 m³ per dag of meer, andere dan die welke ingedeeld zijn in rubriek 53.11, 2° | | | 1 | W | N
53.11. | 2° | | | | onttrekken van grondwater met een debiet van 1000 m3 per dag of meer als de activiteit gelegen is in of een aanzienlijke invloed kan hebben op een gebied, zoals aangeduid ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen ter bescherming van de kustduinen, of als de activiteit een betekenisvolle aantasting van de natuurlijke kenmerken van een speciale beschermingszone kan veroorzaken | | | 1 | W | N
53.12. | boren van grondwaterwinningsputten en grondwaterwinning met inbegrip van terugpompingen van belucht grondwater in dezelfde freatische watervoerende laag voor ondergrondse beluchting, waarbij:
53.12. | 1° | | | het totale netto opgepompte debiet kleiner is dan of gelijk is aan 30.000 m³ per jaar | | | | 2 | W | N
53.12. | 2° | | | het totale netto opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | W | N
54. | kunstmatig aanvullen van grondwater (op een andere wijze dan de wijzen, vermeld in rubriek 52, 53.1, 53.2, 53.5, 53.6, 53.12 en 64)
```

### flemish-vlarem-ii-1995 p-bc30cc60d5c9a4cc6a569292 (context by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
§3. Voor de opslagplaatsen gelegen buiten een waterwingebied of beschermingszone van brandbare vloeistoffen in verplaatsbare recipiënten mag de capaciteit van de inkuiping worden beperkt tot 10% van het totale waterinhoudsvermogen van de erin opgeslagen recipiënten. In ieder geval is de capaciteit van de inkuiping minstens gelijk aan het inhoudsvermogen van het grootste recipiënt geplaatst in de inkuiping.
```

### flemish-vlarem-ii-1995 p-2fac2781995b20d44ec1be77 (cited by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
ART. 5.6.1.3.9. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-7c1088b4d3b8eaa7979a1f8f (context by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
§1. De constructie van alle ruimten voor de behandeling van brandbare vloeistoffen is zodanig uitgevoerd dat accidenteel gemorste stoffen of lekvloeistoffen kunnen opgevangen worden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-2f55ef72404561fe9459554f (context by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
§2. De inhoud van een lekkende houder wordt onverwijld in een andere geschikte houder overgepompt of overgeladen. Gemorste vloeistoffen worden onverwijld geïmmobiliseerd en in een speciaal daartoe bestemd vat gebracht. In de inrichting zijn de nodige interventiemiddelen, zoals absorptie- en neutralisatiemateriaal, overmaatse vaten, beschermingsmiddelen, en dergelijke, aanwezig om in geval van lekkages, ondeugdelijke verpakking, morsen en andere incidenten dadelijk te kunnen ingrijpen om de mogelijke schadelijke gevolgen maximaal te beperken.
```

### flemish-vlarem-ii-1995 p-57053eb67f9c0f2d108f3151 (cited by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
§3. De opvanginrichtingen en de opvangputten worden regelmatig, en ten minste na elke calamiteit, geledigd. De verkregen afvalstroom wordt op een aangepaste manier verwijderd.
```

### flemish-vlarem-ii-1995 p-e393b4caebe76ba31d281581 (context by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
ART. 5.6.1.3.10. (vanaf 2015-06-01)
Alle nodige maatregelen worden getroffen om het hemelwater dat zich eventueel in de inkuiping bevindt regelmatig te verwijderen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Alvorens het hemelwater te verwijderen, verzekert de exploitant zich van de afwezigheid van het opgeslagen product in het water. Als het water opgeslagen producten bevat, treft hij alle maatregelen om verontreiniging van bodem, grond- of oppervlaktewater te voorkomen.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (context by lk-f8382acb-d041-4379-983c-7b702441b88a)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-04a9d01737665d6610f8ed43 (context by lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
§ 3. De milieucoördinator stelt ten behoeve van de bedrijfsleiding en, in voorkomend geval, ten behoeve van de ondernemingsraad en het comité voor preventie en bescherming op het werk, of bij ontstentenis van deze organen, van de vakbondsafvaardiging jaarlijks een verslag op over de wijze waarop hij zijn opdracht heeft vervuld. Dit verslag bevat onder meer een overzicht van de door hem uitgebrachte adviezen en het gevolg dat eraan werd gegeven.
Hij bezorgt het verslag vóór 1 april van het jaar volgend op het kalenderjaar waarop dit betrekking heeft, aan de bedrijfsleiding, de ondernemingsraad en het comité voor veiligheid, gezondheid en verfraaiing der werkplaatsen, of bij ontstentenis van deze organen, van de vakbondsafvaardiging. Voor inrichtingen die in bedrijf worden genomen, wordt het eerste verslag bezorgd voor 1 april van het jaar dat volgt op het eerste volledige kalenderjaar van bedrijvigheid.
Het verslag wordt ten minste gedurende vijf kalenderjaren volgend op het kalenderjaar waarop de gegevens betrekking hebben ter inzage gehouden van de afdeling Milieu, bevoegd voor de omgevingsvergunning alsook van de toezichthoudende overheid.
```

### flemish-vlarem-ii-1995 p-e2c17a683d18253824b0bf2e (cited by lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
ART. 4.2.1.3. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-e0e10f44d8d991926264bdb4 (context by lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
§ 1. De lozing van bedrijfsafvalwater in de kunstmatige afvoerwegen voor hemelwater of in het gedeelte van een gescheiden riolering voor de afvoer van hemelwater is verboden, behalve - mits uitdrukkelijke vergunning - indien het bedrijfsafvalwater betreft dat voldoet aan de bijzondere voorwaarden zoals bepaald in de vergunning.
```

### flemish-vlarem-ii-1995 p-1a4c4b4a236960aa177e98a8 (context by lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
§ 4. Een volledige scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, is verplicht op het ogenblik dat een gescheiden riolering wordt aangelegd of heraangelegd, tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in het uitvoeringsplan.
Voor bestaande gebouwen is de scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, enkel verplicht indien daarvoor geen leidingen onder of door het gebouw moeten worden aangelegd.
Onder bestaande gebouwen wordt verstaan: de gebouwen die gebouwd zijn voor de inwerkingtreding van de gewestelijke verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozen van afvalwater en hemelwater van 1 oktober 2004, zijnde 1 februari 2005, of de gebouwen die niet het voorwerp van die verordening uitmaken.
```

### flemish-vlarem-ii-1995 p-bac9655d73b7a06f5f25f927 (cited by lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
§ 5. Onverminderd andere wettelijke bepalingen, bijzondere milieuvoorwaarden in de omgevingsvergunning uit dit reglement of milieuvergunningsvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :
1° opvang voor hergebruik;
2° infiltratie op eigen terrein;
3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;
4° lozing in de regenwaterafvoerleiding (RWA) in de straat.
Slechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering.
```

### flemish-vlarem-ii-1995 p-9f7cbb6acb8603031a222b6b (context by lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
§ 6. Voor de lozingen van afvalwater die niet zijn opgenomen in een van de op de zoneringsplannen aangeduide zuiveringszones, gelden - tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit - de lozingsvoorwaarden die in deel 4 en 5 van dit besluit zijn vastgesteld voor lozingen gelegen in het individueel te optimaliseren buitengebied.
```

### flemish-vlarem-ii-1995 p-1e592a5d08a38b4a0855c069 (context by lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
ART. 2.4.3.5. (vanaf 2024-10-06)
...
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (cited by lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
ART. 4.2.1.1. (vanaf 2025-04-08)
De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:
- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;
- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,
- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2.
Zijn opgenomen in deel 6 :
- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;
- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie.
```

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (context by lk-fd96c781-7bc4-477f-a652-a438652404d0)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-44cf01f334723cc0a1f3bdcd (context by lk-05a27fda-3e87-4bd6-884f-04daff5274f9, lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a, lk-d7c9c564-1287-433b-8fe8-24cd83de62e1, lk-db1690aa-5eae-4613-86c4-d91c4aecfcad)

```text
§4. De beste beschikbare technieken worden toegepast om de emissies van waterstofsulfide en koolstofdisulfide maximaal te beperken en zo mogelijk te voorkomen.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-31c50edccae2c55576312163 (cited by lk-05a27fda-3e87-4bd6-884f-04daff5274f9, lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a, lk-d7c9c564-1287-433b-8fe8-24cd83de62e1, lk-db1690aa-5eae-4613-86c4-d91c4aecfcad)

```text
ART 5.17.4.5.1. (vanaf 2026-12-12)
Deze subafdeling is van toepassing op de opslagplaatsen, vermeld in rubriek 17 van de indelingslijst, als het bovengrondse vaste houders betreffen die organische vloeibare producten bevatten met een dampdruk van meer dan 13,3 kPa bij een temperatuur van 35 ° C.
Deze subafdeling is niet van toepassing op de activiteiten, vermeld in rubriek 59 van de indelingslijst, tenzij die activiteiten ook onder het toepassingsgebied vallen van hoofdstuk 3.9 van titel III van het VLAREM van 16 mei 2014.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-361bb8252512ec7a1e4332c5 (context by lk-05a27fda-3e87-4bd6-884f-04daff5274f9, lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a, lk-d7c9c564-1287-433b-8fe8-24cd83de62e1, lk-db1690aa-5eae-4613-86c4-d91c4aecfcad)

```text
ART 5.17.4.5.2. (vanaf 2026-12-12)
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-49a5b45774b735949ff6e5a8 (cited by lk-05a27fda-3e87-4bd6-884f-04daff5274f9, lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a, lk-db1690aa-5eae-4613-86c4-d91c4aecfcad)

```text
§5. ...
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-5da3f713d884227c0742285c (cited by lk-05a27fda-3e87-4bd6-884f-04daff5274f9, lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a, lk-db1690aa-5eae-4613-86c4-d91c4aecfcad)

```text
§6. Voor houders die niet voorzien zijn van een vlottend dak en waarvan alle potentiële emissiebronnen bereikbaar zijn met een meettoestel, vermeld in methode EN 15446 :2008, kan deze methode gehanteerd worden in plaats van de methode, vermeld in paragraaf 1. In dat geval worden de metingen uitgevoerd door een voor deze metingen erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b) van het VLAREL, of door de exploitant conform artikel 4.4.6.2.3, § 3. Exploitanten die opteren voor dit alternatief, maken hiervan melding bij de toezichthouder.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-d48999a4d8c028aed66f96f3 (cited by lk-05a27fda-3e87-4bd6-884f-04daff5274f9, lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a, lk-d7c9c564-1287-433b-8fe8-24cd83de62e1)

```text
ART 5.17.4.5.3. (vanaf 2026-12-12)
De metingen, vermeld in artikel 5.17.4.5.2, worden uitgevoerd door een erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL van 19 november 2010.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-2c3e65ae9ba57aff55efb9b4 (context by lk-05a27fda-3e87-4bd6-884f-04daff5274f9, lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a)

```text
§2. Elke meting wordt uitgevoerd volgens een van de meetmethoden, vermeld in hoofdstuk II van bijlage 4.4.6, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-5f69bcd8954496c12018462e (cited by lk-05a27fda-3e87-4bd6-884f-04daff5274f9, lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a)

```text
§3. De metingen volgens EN 15446:2008 en de metingen met de IR-camera volgens EN 17628:2022 worden uitgevoerd door een laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL van 19 november 2010, dat erkend is voor die metingen.
De exploitant kan de metingen volgens EN 15446:2008 ook zelf uitvoeren als hij apparatuur en een code van goede praktijk hanteert die goedgekeurd zijn door een laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL van 19 november 2010, dat erkend is voor die meting. De goedkeuring wordt verleend volgens een code van goede praktijk en is maximaal drie jaar geldig.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-25e93d6b2942dda40cb7ad83 (context by lk-05a27fda-3e87-4bd6-884f-04daff5274f9, lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a)

```text
§4. Het meetprogramma bestaat uit de volgende twee metingen:
1° een vijfjaarlijkse meting van alle bereikbare apparaten volgens EN 15446:2008;
2° een vijfjaarlijkse meting met een IR-camera van alle apparaten volgens EN 17628:2022.
De metingen, vermeld in het eerste lid, worden alternerend uitgevoerd zonder dat de periode tussen de aanvang van twee opeenvolgende metingen meer dan dertig maanden bedraagt.
De meting, vermeld in het eerste lid, 2°, kan volledig of gedeeltelijk vervangen worden door een meting conform EN 15446:2008 als alle apparaten met een van beide meetmethoden gemeten worden.
Bij een onafhankelijk opslagdepot kan de meting, vermeld in het eerste lid, 1°, volledig of gedeeltelijk vervangen worden door een meting met een IR-camera volgens EN 17628:2022.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-1f71388a7e8ccff909ad58b2 (context by lk-05a27fda-3e87-4bd6-884f-04daff5274f9, lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a, lk-d7c9c564-1287-433b-8fe8-24cd83de62e1, lk-db1690aa-5eae-4613-86c4-d91c4aecfcad)

```text
ART 100. (vanaf 2025-12-05)
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-435db22208bd8b80c6a8ab43 (cited by lk-05a27fda-3e87-4bd6-884f-04daff5274f9, lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a, lk-d7c9c564-1287-433b-8fe8-24cd83de62e1, lk-db1690aa-5eae-4613-86c4-d91c4aecfcad)

```text
Artikel 2, 4° tot en met 14°, artikel 4 tot en met 19, 22 tot en met 27 en 55 treden in werking op 12 december 2026.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-c3ae21bb0912d63254a90f05 (context by lk-05a27fda-3e87-4bd6-884f-04daff5274f9, lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a, lk-d7c9c564-1287-433b-8fe8-24cd83de62e1, lk-db1690aa-5eae-4613-86c4-d91c4aecfcad)

```text
ART 101. (vanaf 2025-12-05)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-ff85aa410463a7a9e992127b (cited by lk-9285a11d-19d0-4e86-bd49-49d4a8658d8a, lk-d7c9c564-1287-433b-8fe8-24cd83de62e1)

```text
ART 5.17.4.5.4. (vanaf 2026-12-12)
Van elke houder wordt door het erkende laboratorium een inspectierapport opgemaakt.
Daarnaast wordt van elke controle een video-opname bewaard waaruit duidelijk blijkt dat alle onderdelen van de houder zijn gecontroleerd op lekken.
De rapporten en video-opnames worden door de exploitant voor een periode van vijf jaar ter beschikking gehouden van de toezichthouder.
BIJLAGE 4.4.6. (vanaf 2026-12-12)
Productiestroom
HOOFDSTUK I
TOETSING DREMPEL MEET - EN BEHEERSPROGRAMMA
Voor de toetsing aan de drempelwaarde, vermeld in artikel 4.4.6.1.1 van afdeling 4.4.6 moet de jaarlijkse fugitieve VOS-emissie van de ingedeelde inrichting of activiteit als volgt ingeschat worden :
1° Bepaal per productstroom het aantal apparaten van elk type zoals weergegeven in tabel 1. Indien het aantal flenzen niet exact geteld wordt voor toetsing, mag dat aantal gelijkgesteld worden met viermaal het aantal overige apparaten. De overige apparaten moeten altijd exact geteld worden. (Apparaten als vermeld in artikel 4.4.6.1.3 hoeven niet meegerekend te worden.).
2° Bepaal voor elke productstroom het type : gasvormige productstromen (G) of vloeibare productstromen (LL):
a) gasvormige productstromen (G) die bestaan uit meer dan 10 vol% organische stoffen met een dampspanning groter dan 0,3 kPa bij 20 °C;
b) vloeibare productstromen die bestaan uit organische stoffen waarvan de som van de concentraties van de individuele componenten, met een dampdruk groter dan 0,3 kPa bij 20 °C groter of gelijk is aan 20 gew% (LL).
3° Bepaal voor elke productstroom van het type G of LL de gemiddelde fractie organische stoffen met een dampdruk groter dan 0,3 kPa bij 20 °C.
4° Bepaal per apparaat het jaarlijkse aantal werkingsuren.
Tabel 1
Productiestroom
Type apparaat (3) | | Emissiefactor (1) (2) EF VOS (kg/uur,apparaat) | FA (% VOS) | N | Werkingsduur (h/j) | E VOS (kg)
Klep | G | 0,55597/0,0268
LL | 0,00403/0,0109
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-31dfe82627b7fefc30920e7e (context by lk-d7c9c564-1287-433b-8fe8-24cd83de62e1)

```text
Pomp | LL | 0,0199/0,114
Compressor | G | 0,228/0,636
Veiligheidsklep | G LL | 0,104/0,16
Flens/ Schroefdraad-verbinding | G en LL | 0,00183/0,00025
Open eind | G en LL | 0,0017/0,0023
Monsternamepunt | G en LL | 0,0150/0,0150
(1) SOCMI-emissiefactoren volgens EPA4-53/R95-017; vaste emissiefactoren volgens VDI 2440 zijn eveneens toegestaan.
(2) De tweede waarde geldt voor inrichtingen als vermeld in de rubrieken 1 en 20.1.2. van de indelingslijst.
(3) Voor technische dichte apparaten geldt een emissiefactor van 0..
5° Bepaal de ingeschatte jaarlijkse fugitieve emissie van elke productstroom met behulp van onderstaande formule :
EVOS = FA x EFVOS x N x h/j
waarin :
EVOS = de jaarlijkse fugitieve VOS-emissie van alle apparaten in de productstroom voor een bepaald type apparaat (kg)
EFVOS = de emissiefactor : die moet in tabel 1 opgezocht worden en is afhankelijk van het type apparaat en de productstroom (kg/uur, apparaat)
FA = de gemiddelde fractie aan organische stoffen met een dampspanning groter dan 0,3 kPa bij 20 °C in de productstroom (gew%)
N = het aantal apparaten van een bepaald type in de productstroom.
6° De totale ingeschatte jaarlijkse fugitieve emissie van de ingedeelde inrichting of activiteit wordt verkregen door de totale emissies van de individuele productstromen samen te tellen.
HOOFDSTUK II
MEETMETHODE VOOR FUGITIEVE EMISSIES
Volgende meetmethoden kunnen gebruikt worden voor het meten van fugitieve emissies:
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-4fe538d379aef43dee59aebb (cited by lk-db1690aa-5eae-4613-86c4-d91c4aecfcad)

```text
§1. Houders die periodiek of continu vloeistoffen die zijn ingedeeld als CMR 1A of 1B, bevatten, worden jaarlijks, zonder dat een periode van zestien maanden tussen twee opeenvolgende controles wordt overschreden, met behulp van een IR-camera conform EN 17628:2022 op emissies naar de atmosfeer gecontroleerd.
Houders met een volume kleiner dan 100 m³ die geen onderdeel vormen van activiteiten die onder het toepassingsgebied van hoofdstuk 3.7 of 3.9 van titel III van het VLAREM van 16 mei 2014 vallen, zijn vrijgesteld van de verplichting, vermeld in het eerste lid.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-78b2d92763b274a0ed8410f6 (cited by lk-db1690aa-5eae-4613-86c4-d91c4aecfcad)

```text
§2. Voor houders die andere vloeistoffen bevatten dan vermeld in paragraaf 1, geldt een tweejaarlijkse controle, zonder dat een periode van tweeëndertig maanden tussen twee opeenvolgende controles wordt overschreden.
Houders met een volume kleiner dan 500 m³ die geen onderdeel vormen van activiteiten die onder het toepassingsgebied van hoofdstuk 3.7 of 3.9 van titel III van het VLAREM van 16 mei 2014 vallen, zijn vrijgesteld van de verplichting, vermeld in het eerste lid.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-9a69e4f2e07d5c8600ad83b8 (cited by lk-db1690aa-5eae-4613-86c4-d91c4aecfcad)

```text
§3. De controle wordt uitgevoerd op het moment dat de houders producten bevatten met een damspanning van meer dan 13,3 kPa bij een temperatuur van 35° C.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-b0f2dcf605c4560975adf007 (cited by lk-db1690aa-5eae-4613-86c4-d91c4aecfcad)

```text
§4. Horizontale en bolvormige houders die reeds periodiek gecontroleerd worden op lekken in uitvoering van het meet- en beheersprogramma zoals vermeld in afdeling 4.4.6, zijn vrijgesteld van de verplichtingen, vermeld in paragraaf 1 en 2.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-bbf277dc3dd5f04425977fbc (context by lk-db1690aa-5eae-4613-86c4-d91c4aecfcad)

```text
1) wonen;
2) bedrijvigheid;
3) recreatie;
4) landbouw;
5) bos;
6) reservaat en natuur;
7) overig groen;
8) lijninfrastructuur;
9) gemeenschapsvoorzieningen en nutsvoorzieningen;
10) ontginning en waterwinning;
d) een gebied in behoorlijk vergunde, niet-vervallen verkavelingsvergunningen;
e) als er geen categorie van gebiedsaanduiding is aangegeven door de stedenbouwkundige voorschriften van een ruimtelijk uitvoeringsplan, definitief vastgesteld in uitvoering van de Vlaamse Codex Ruimtelijke Ordening, een gebied, bepaald in het gewestelijk, provinciaal of gemeentelijk ruimtelijk uitvoeringsplan, met een met de bestemmingsvoorschriften, vermeld in het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en de gewestplannen, vergelijkbare hoofdbestemming.
Voor de toepassing van dit besluit worden de categorieën van gebiedsaanduiding, vermeld in punt sub b), c) en d), gelijkgesteld met de overeenkomstige gebieden, vermeld in punt a);
- "bijzonder beschermd gebied" : een gebied dat behoort tot een of meer van de volgende gebieden :
a) de speciale beschermingszones, de definitief vastgestelde gebieden die in aanmerking komen als speciale beschermingszone, en de waterrijke gebieden van internationale betekenis overeenkomstig het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
b) een beschermd duingebied of voor het duingebied belangrijk landbouwgebied ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen tot bescherming van de kustduinen;
c) groengebieden, natuurgebieden, natuurgebieden met wetenschappelijke waarde en de ermee vergelijkbare gebieden, aangewezen op de plannen van aanleg en de ruimtelijke uitvoeringsplannen die van kracht zijn in de ruimtelijke ordening;
d) bosgebieden, valleigebieden, brongebieden, overstromingsgebieden, agrarische gebieden met ecologisch belang of ecologische waarde en de ermee vergelijkbare gebieden, aangewezen op de plannen van aanleg en de ruimtelijke uitvoeringsplannen die van kracht zijn in de ruimtelijke ordening;
e) een definitief beschermd cultuurhistorisch landschap, stads- of dorpsgezicht, monument of archeologische zone;
f) de waterwingebieden en de bijbehorende beschermingszones type I en II, vastgesteld ter uitvoering van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer;
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-9f4657917077dc475d5f9452 (cited by lk-db1690aa-5eae-4613-86c4-d91c4aecfcad)

```text
g) het Vlaams Ecologisch Netwerk overeenkomstig het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
h) een volgens een plan van aanleg of ruimtelijk uitvoeringsplan vastgesteld erfgoedlandschap;
- "emissiegrenswaarde" : de massa, gerelateerd aan bepaalde specifieke parameters, de concentratie en/of het niveau van een emissie die gedurende een of meer vastgestelde perioden niet mogen worden overschreden. De emissiegrenswaarden voor de emissies van stoffen gelden op het punt waar de emissies de installatie verlaten en worden bepaald zonder rekening te houden met een eventuele verdunning;
- "milieukwaliteitsnorm" : alle eisen waaraan op een gegeven ogenblik in een bepaald milieucompartiment of een bepaald gedeelte daarvan moet worden voldaan conform deel 2 van dit besluit;
- "stof" : een chemisch element en de verbindingen daarvan, met uitzondering van radioactieve stoffen en genetisch gemodificeerde organismen en micro-organismen;
- "toezichthouder" : de persoon die krachtens titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid als toezichthouder is aangesteld;
- "voertuig": elk middel van vervoer te land of in de lucht, alsook alle verrijdbaar landbouw- of bedrijfsmaterieel;
- "motorvoertuig": elk voertuig dat zich op eigen kracht voortbeweegt en wordt aangedreven door een motor, ongeacht de gebruikte brandstof;
- "aanhangwagen": elk niet-zelfaangedreven voertuig op wielen dat is ontworpen en gebouwd om door een motorvoertuig te worden getrokken;
- "vaartuig": elk middel van vervoer te water;
- "motorvaartuig": elk vaartuig dat zich op eigen kracht voortbeweegt en wordt aangedreven door een motor, ongeacht de gebruikte brandstof;
- "geïnstalleerde totale drijfkracht": het gezamenlijk vermogen van de (vast opgestelde) motoren, rechtstreeks gerelateerd aan de activiteit in de rubriek;
- "kunststof granulaat": een overkoepelende term voor granulaat, korrels, pellets, nurdles, vlokken, flakes, fluff en poeder, die uit kunststof vervaardigd zijn;
- "CMR": kankerverwekkend, mutageen en voor de voortplanting giftig, zoals gedefinieerd in de CLP-verordening;
- "CMR 1A": CMR-stof of CMR-mengsel van categorie 1A, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;
- "CMR 1B": CMR-stof of CMR-mengsel van categorie 1B, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;
- "CMR 2": CMR-stof of CMR-mengsel van categorie 2, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H341, H351 en H361;
- betrokken publiek: het publiek, vermeld in artikel 2, 1°, van het decreet van 25 april 2014;
- REACH-verordening van 18 december 2006: verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie.
DEFINITIES AQUACULTUUR (Hoofdstuk 5.62)
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-68b767b36cde4fb694d033e9 (context by lk-db1690aa-5eae-4613-86c4-d91c4aecfcad)

```text
1° aquacultuur : de kweek of teelt van aquatische organismen, waarbij technieken worden gebruikt om de aangroei van de betrokken organismen te verhogen tot boven de natuurlijke capaciteiten van het milieu. De organismen blijven in de hele fase van de kweek of de teelt, tot en met de oogst, eigendom van een natuurlijke persoon of rechtspersoon;
2° gesloten aquacultuurvoorziening : een op het land gelegen voorziening waar :
a) aquacultuur wordt bedreven in een aquatisch systeem met waterrecirculatie;
b) de lozingen pas na zeving en filtering of percolatie en behandeling in contact komen met open water om te voorkomen dat vaste afvalstoffen in de aquatische omgeving terechtkomen en dat gekweekte soorten en niet-doelsoorten die kans maken op overleving en reproductie, uit de voorziening ontsnappen;
c) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van factoren zoals roofdieren en overstroming worden voorkomen; zo moet de voorziening zich overeenkomstig een adequate beoordeling door de bevoegde autoriteiten op een veilige afstand van open water bevinden;
d) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van diefstal en vandalisme binnen de grenzen van de redelijkheid worden voorkomen;
e) de adequate verwijdering van dode organismen wordt gegarandeerd;
3° open aquacultuurvoorziening : een voorziening waar aquacultuur wordt bedreven in een aquatisch systeem dat niet van het natuurlijke watermilieu is gescheiden door barrières die de ontsnapping voorkomen van gekweekte exemplaren die kans maken op overleving en reproductie of van biologisch materiaal dat kans maakt op overleving en reproductie;
4° verordening aquacultuur : verordening nr. 708/2007 van de Raad van 11 juni 2007 inzake het gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur.
DEFINITIES BEDRIJFSINTERNE MILIEUZORG
(afdeling 4.1.9 van hoofdstuk 4.1.)
- "milieuprogramma": een beschrijving van de specifieke doelstellingen en activiteiten van een bedrijf met het oog op de verbetering van de milieubescherming op een bepaalde locatie, met inbegrip van een beschrijving van de maatregelen die zijn genomen of die worden overwogen om die doelstellingen te verwezenlijken en in voorkomend geval de voor de uitvoering van die maatregelen vastgestelde streefdata te bereiken;
- "locatie": elk terrein waarop industriële activiteiten onder controle van een bedrijf op een gegeven plaats worden uitgevoerd met inbegrip van de daarmee gepaard gaande of daarbij behorende opslag van grondstoffen, van bij-, tussen- en eindproducten en van afval en met inbegrip van de al dan niet vaste infrastructuur en uitrusting die met deze activiteiten gemoeid zijn;
- "bevoegde instantie": het Departement Omgeving;
- “EMAS-verordening van 25 november 2009”: verordening (EG) nr. 1221/2009 van het Europees Parlement en de Raad van 25 november 2009 inzake de vrijwillige deelneming van organisaties aan een communautair milieubeheer- en milieuauditsysteem (EMAS), tot intrekking van de Verordening (EG) nr. 761/2001 en van de Beschikkingen 2001/681/EG en 2006/193/EG van de Commissie;
DEFINITIES BESTE BESCHIKBARE TECHNIEKEN
1° BBT-conclusies: een document dat bestaat uit de delen van een BREF met de conclusies over BBT en technieken in opkomst, de beschrijving ervan, gegevens ter beoordeling van de toepasselijkheid ervan, de emissieniveaus en milieuprestatieniveaus die met die technieken geassocieerd worden, de inhoud van een milieubeheersysteem met inbegrip van benchmarks, de daarmee verbonden monitoring, de daarmee verbonden verbruiksniveaus en, in voorkomend geval, de toepasselijke terreinsaneringsmaatregelen;
2° BBT-referentiedocument, afgekort BREF : een document dat het resultaat is van de overeenkomstig artikel 13 van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) georganiseerde uitwisseling van informatie, dat opgesteld is voor welomschreven activiteiten en dat met name een beschrijving geeft van toegepaste technieken, huidige emissies en consumptieniveaus, technieken die in overweging worden genomen voor de bepaling van BBT, alsook BBT-conclusies en eventuele technieken in opkomst, met bijzondere aandacht voor de criteria, vermeld in bijlage 3.3 bij dit besluit;
3° beste beschikbare technieken, afgekort BBT : het meest doeltreffende en geavanceerde ontwikkelingsstadium van de activiteiten en exploitatiemethoden, waarbij de praktische bruikbaarheid van speciale technieken om in beginsel het uitgangspunt voor de emissiegrenswaarden en andere vergunningsvoorwaarden te vormen, is aangetoond, met het doel emissies en effecten op het milieu in zijn geheel te voorkomen, of als dat niet mogelijk blijkt, algemeen te beperken;
a) technieken : zowel de toegepaste technieken als de wijze waarop de installatie wordt ontworpen, gebouwd, onderhouden, geëxploiteerd en ontmanteld;
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-195f773dabbd0354dd393246 (context by lk-db1690aa-5eae-4613-86c4-d91c4aecfcad)

```text
ART 16. (vanaf 2026-12-12)
In artikel 5.17.4.5.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt het tweede lid vervangen door wat volgt:
“Deze subafdeling is niet van toepassing op de activiteiten, vermeld in rubriek 59 van de indelingslijst, tenzij die activiteiten ook onder het toepassingsgebied vallen van hoofdstuk 3.9 van titel III van het VLAREM van 16 mei 2014.”.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-0e83babd7ae53fbe751c715d (cited by lk-db1690aa-5eae-4613-86c4-d91c4aecfcad)

```text
ART 17. (vanaf 2026-12-12)
In artikel 5.17.4.5.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 18 maart 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 3 mei 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. Houders die periodiek of continu vloeistoffen die zijn ingedeeld als CMR 1A of 1B, bevatten, worden jaarlijks, zonder dat een periode van zestien maanden tussen twee opeenvolgende controles wordt overschreden, met behulp van een IR-camera conform EN 17628:2022 op emissies naar de atmosfeer gecontroleerd.
Houders met een volume kleiner dan 100 m³ die geen onderdeel vormen van activiteiten die onder het toepassingsgebied van hoofdstuk 3.7 of 3.9 van titel III van het VLAREM van 16 mei 2014 vallen, zijn vrijgesteld van de verplichting, vermeld in het eerste lid.”;
2° in paragraaf 2 wordt het tweede lid vervangen door wat volgt:
“Houders met een volume kleiner dan 500 m³ die geen onderdeel vormen van activiteiten die onder het toepassingsgebied van hoofdstuk 3.7 of 3.9 van titel III van het VLAREM van 16 mei 2014 vallen, zijn vrijgesteld van de verplichting, vermeld in het eerste lid.”;
3° paragraaf 5 wordt opgeheven.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-ac39bb89dbeab29c65256242 (context by lk-db1690aa-5eae-4613-86c4-d91c4aecfcad)

```text
ART 18. (vanaf 2026-12-12)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-4c991a069bd967bd2ba75c67 (context by lk-bf4834ea-d6cb-43e1-8a66-6d5e78e386db, lk-dc34dd42-4d3f-4b91-b47b-e68423449d53, lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
5.2.2.4bis.5. (31/03/2012 - ...)
5.2.2.4bis.6.
5.2.2.4bis.6. (31/03/2012 - ...)
5.2.2.4bis.7.
5.2.2.4bis.7. (31/03/2012 - ...)
5.2.2.4bis.8.
5.2.2.4bis.8. (31/03/2012 - ...)
5.2.2.4bis.9.
5.2.2.4bis.9. (31/03/2012 - ...)
5.2.2.4bis.10.
5.2.2.4bis.10. (31/03/2012 - ...)
Subafdeling 5.2.2.5. Inrichtingen voor het opslaan en behandelen van gevaarlijke afvalstoffen en bedrijfsafvalstoffen, niet elders vermeld
De aanvaarding van afvalstoffen
5.2.2.5.1.
5.2.2.5.1. (01/10/2019 - ...)
De uitbating
5.2.2.5.2.
5.2.2.5.2. (01/10/2019 - ...)
5.2.2.5.3.
5.2.2.5.3. (20/09/2013 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-f42711f05f4679c5faac87a0 (cited by lk-bf4834ea-d6cb-43e1-8a66-6d5e78e386db, lk-dc34dd42-4d3f-4b91-b47b-e68423449d53, lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
[Subafdeling 5.2.2.5bis. Inrichtingen voor het opslaan en behandelen van afgedankte elektrische en elektronische apparaten, batterijen en accu's (ing. BVR 3 mei 2019, art. 51, I: 1 oktober 2019)]
5.2.2.5bis.1.
5.2.2.5bis.1. (01/10/2019 - ...)
5.2.2.5bis.2.
5.2.2.5bis.2. (01/10/2019 - ...)
5.2.2.5bis.3.
5.2.2.5bis.3. (01/10/2019 - ...)
5.2.2.5bis.4.
5.2.2.5bis.4. (02/06/2025 - ...)
Subafdeling 5.2.2.6. Inrichtingen voor het opslaan en behandelen van voertuigwrakken
5.2.2.6.1.
5.2.2.6.1. (31/03/2012 - ...)
De aanvaarding van afvalstoffen
5.2.2.6.2.
5.2.2.6.2. (01/10/2019 - ...)
De uitbating
5.2.2.6.3.
5.2.2.6.3. (01/10/2019 - ...)
5.2.2.6.4.
5.2.2.6.4. (08/04/2024 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-0e01702574341aa8190530a2 (context by lk-bf4834ea-d6cb-43e1-8a66-6d5e78e386db, lk-dc34dd42-4d3f-4b91-b47b-e68423449d53, lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
5.2.2.6.5.
5.2.2.6.5. (02/06/2025 - ...)
Subafdeling 5.2.2.7. Inrichtingen voor het opslaan en behandelen van schroot
De aanvaarding van afvalstoffen
5.2.2.7.1.
5.2.2.7.1. (23/02/2017 - ...)
De uitbating
5.2.2.7.2.
5.2.2.7.2. (01/10/2019 - ...)
Subafdeling 5.2.2.8. Inrichtingen voor het opslaan en behandelen van afgewerkte olie
De aanvaarding van afvalstoffen
5.2.2.8.1.
5.2.2.8.1. (01/10/2019 - ...)
De uitbating
5.2.2.8.2.
5.2.2.8.2. (01/06/2015 - ...)
5.2.2.8.3.
5.2.2.8.3. (... - ...)
5.2.2.8.4.
5.2.2.8.4. (... - ...)
```

### flemish-vlarem-ii-1995 p-dc0441e31a57ebdf7cfb59b3 (context by lk-bf4834ea-d6cb-43e1-8a66-6d5e78e386db, lk-dc34dd42-4d3f-4b91-b47b-e68423449d53, lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
§ 7. De exploitant beschikt over een voldoende uitgebouwde waterzuiveringsinstallatie die het afvalwater zuivert om in alle omstandigheden te voldoen aan lozingsnormen geldend voor het lozen in oppervlaktewater. Afvalwater dat niet kan behandeld worden in de afvalwaterbehandelingsinstallatie wordt afgevoerd naar een geschikte verwerkingsinrichting.
```

### flemish-vlarem-ii-1995 p-cc02c977cf5ad294cfc2ca20 (cited by lk-bf4834ea-d6cb-43e1-8a66-6d5e78e386db, lk-dc34dd42-4d3f-4b91-b47b-e68423449d53, lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
ART 5.2.2.5bis.1. (vanaf 2019-10-01)
Met behoud van de toepassing van subafdeling 5.2.2.5 wat betreft de aanvaarding en uitbating van de afvalstoffen, en artikel 5.2.5.3/1, § 1 en § 2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA) wordt niet-herbruikbare afgedankte elektrische of elektronische apparatuur op de volgende wijze verwerkt:
1° de apparaten worden ontdaan van de verschillende schadelijke onderdelen, inzonderheid de onderdelen die gevaarlijke stoffen of componenten bevatten;
2° a) uit gescheiden ingezamelde afgedankte elektrische of elektronische apparatuur worden ten minste de volgende stoffen, mengsels en onderdelen afgezonderd:
1) condensatoren:
i) pcb/pct-houdende condensatoren en andere componenten die pcb's bevatten;
ii) elektrolytische condensatoren die stoffen bevatten die aanleiding geven tot bezorgdheid aanleiding gevende stoffen bevatten (hoogte > 25 mm, diameter > 25 mm, of met een naar verhouding vergelijkbaar volume);
2) onderdelen die kwik bevatten;
3) alle batterijen en accumulatoren;
4) printplaten:
i) printplaten van mobiele telefoons;
ii) printplaten van andere apparaten als de oppervlakte van de printplaat meer dan 10 cm2 bedraagt;
5) alle tonercassettes en inkthoudende recipiënten (al of niet leeg, droge, pasteuze of vloeibare inkt) en inktlinten;
6) kunststoffen die gebromeerde brandvertragers bevatten;
7) asbesthoudende onderdelen;
8) beeldschermen:
i) beeldbuizen: kathodestraalbuizen;
ii) lcd-schermen (in voorkomend geval met toebehoren) met een oppervlak van meer dan 100 cm2 en schermen met een achtergrondverlichting met behulp van gasontladingslampen;
9) chloorfluorkoolwaterstoffen ('cfk's en hcfk's) of fluorkoolwaterstoffen (hfk's), koolwaterstoffen (hc's);
10) gasontladingslampen;
```

### flemish-vlarem-ii-1995 p-e1bce604a095c9d9da21b6d6 (context by lk-bf4834ea-d6cb-43e1-8a66-6d5e78e386db, lk-dc34dd42-4d3f-4b91-b47b-e68423449d53, lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
11) uitwendige elektrische kabels;
12) onderdelen die vuurvaste keramische vezels bevatten;
13) alle onderdelen die radioactieve stoffen bevatten;
14) alle vloeistoffen;
b) de volgende onderdelen worden als volgt behandeld:
1) beeldbuizen: de fluorescerende laag wordt afgezonderd;
2) gasontladingslampen: het kwik wordt afgezonderd.
```

### flemish-vlarem-ii-1995 p-16c9e0023593f4500d38f76d (cited by lk-bf4834ea-d6cb-43e1-8a66-6d5e78e386db, lk-dc34dd42-4d3f-4b91-b47b-e68423449d53, lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
ART 5.2.2.5bis.2. (vanaf 2019-10-01)
De gassen uit apparatuur die de ozonlaag aantasten of een aardopwarmingspotentieel van meer dan 15 GWP hebben, zoals in isolatieschuim en koelcircuits, worden adequaat verwijderd en behandeld. Gassen die de ozonlaag aantasten, worden behandeld conform verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen.
Het isolatiemateriaal dat ozonlaagafbrekende stoffen of gefluoreerde broeikasgassen bevat, wordt met een gesloten ontgassingssysteem ontdaan van die stoffen in een inrichting, die daarvoor vergund is.
Gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit stationaire koelinstallaties mogen alleen teruggewonnen worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie.
Het derde lid is niet van toepassing voor stationaire koelinstallaties met gefluoreerde broeikasgassen als de persoon in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is vaneen certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de terugwinning. Die vrijstelling van de erkenningsverplichting is gedurende maximaal twee jaar, vanaf de datum van de inschrijving voor de opleiding, toegestaan en vervalt als de persoon een erkenning als koeltechnicus voor de overeenkomstige categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een inschrijvingsbewijs voor.
Het derde lid is niet van toepassing voor stationaire koelinstallaties met gefluoreerde broeikasgassen als de persoon voldoet aan de voorwaarden, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat.
Het derde lid is niet van toepassing als de persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties met een nominale koelmiddelinhoud van minder dan drie kilogram op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. Die opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij de voormelde uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor.
Het derde lid is niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-1c8b3578ede7a198e7bdfb3b (context by lk-bf4834ea-d6cb-43e1-8a66-6d5e78e386db, lk-dc34dd42-4d3f-4b91-b47b-e68423449d53, lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
ART 5.2.2.5bis.3. (vanaf 2019-10-01)
De selectieve behandeling, vermeld in artikel 5.2.2.5bis.1 en 5.2.2.5bis.2, van materialen en onderdelen van afgedankte elektrische of elektronische apparatuur wordt, rekening houdend met milieuoverwegingen en de wenselijkheid van voorbereiding voor hergebruik en recyclage, zo toegepast dat het op milieuverantwoorde wijze voorbereiden voor hergebruik en recycleren van onderdelen van complete apparaten niet bemoeilijkt wordt.
```

### flemish-vlarel-2010 p-b28a630f39ac98c06d9a1b48 (context by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
ART. 57. (vanaf 2013-05-03)
```

### flemish-vlarel-2010 p-bdb3167304c98d66eb7e1e69 (cited by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
§ 1. Dienstverrichters die zijn gevestigd in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, en die over een aantoonbare beroepskwalificatie beschikken die in hun lidstaat of gewest toegang geeft tot het uitoefenen van het beroep van technicus, vermeld in artikel 6, 2°, zijn voor de tijdelijke en incidentele uitoefening van dat beroep vrijgesteld van het verkrijgen van een voorafgaande erkenning.
```

### flemish-vlarel-2010 p-80e28e756395ad9c5ef71178 (cited by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
§ 2. De personen, vermeld in paragraaf 1, brengen de bevoegde afdeling door middel van een schriftelijke verklaring, met daarin de gegevens over de verzekeringsdekking of soortgelijke individuele of collectieve vormen van bescherming inzake beroepsaansprakelijkheid, vooraf op de hoogte van het feit dat ze de vermelde diensten gaan verrichten in het Vlaamse Gewest. Overeenkomstig artikel 7 van de EU-Richtlijn 2005/36/EG worden bij die verklaring van de volgende documenten gevoegd :
1° een bewijs van de nationaliteit van de dienstverrichter;
2° een attest dat de houder ervan rechtmatig in een lidstaat gevestigd is om er de werkzaamheden in kwestie uit te oefenen, en dat hem op het moment van afgifte van het attest geen beroepsuitoefeningsverbod is opgelegd, ook niet tijdelijk;
3° een bewijs van beroepskwalificaties.
```

### flemish-vlarel-2010 p-a503433ca2eae0bdb00a12de (context by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
ART. 91. (vanaf 2013-05-03)
```

### flemish-vlarel-2010 p-2c1c256e6620333a0ccd02fe (context by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
ART. 6. (vanaf 2026-12-11 tot 2026-12-31)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-9b5e68cee2f72f0f9e49c5c4 (cited by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3° milieucoördinatoren en milieuverificateurs, belast met de validatie van de decretale milieuaudit :
a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;
b) milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit als vermeld in artikel 4.1.9.2.5, § 3, van titel II van het VLAREM;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.1.2, § 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
```

### flemish-vlarel-2010 p-6c68374504d9888f251e54f2 (context by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-d62194cccf309d6badd7ce17 (context by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
ART. 6. (vanaf 2027-01-01)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-90dca65d0595dbe20a64e255 (cited by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3°...;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.2.2, §2 en 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
```

### flemish-vlarel-2010 p-8cf2fac7aba6445c6e654217 (context by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-0c383e4e4dfe263fd1f0aae3 (context by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
ART 22. (vanaf 2026-12-11)
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-3188d8af2700ae4c754c7990 (cited by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
Artikel 2.5.2.4.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:
“Art. 2.5.2.4.2.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-be648d51382738f745eb011e (cited by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
§1. Als in een bepaalde zone het risico bestaat dat de niveaus van verontreinigende stoffen een of meer van de alarmdrempels, vermeld in afdeling 4 van bijlage 2.5.3.1, die bij dit besluit is gevoegd, zullen overschrijden, worden er kortetermijnactieplannen vastgesteld, die op korte termijn de noodmaatregelen aanwijzen die genomen moeten worden om het risico van overschrijding of de duur van een dergelijke overschrijding te beperken.
Als er een risico bestaat dat de alarmdrempel voor ozon wordt overschreden, mag er worden beslist om geen kortetermijnactieplannen vast te stellen als er, rekening houdend met de geografische, meteorologische en economische omstandigheden, geen significant potentieel is om het risico, de duur of de ernst van een dergelijke overschrijding te verminderen.
Als de mogelijkheden om het risico van een dergelijke overschrijding voor zwevende deeltjes (PM10 en PM2,5) te verminderen, zeer beperkt zijn door plaatselijke geografische en meteorologische omstandigheden en de specifieke kenmerken van huishoudelijke verwarmingssystemen, kan er een kortetermijnactieplan vastgesteld worden dat voldoet aan al de volgende voorwaarden:
1° het is uitsluitend gericht op specifieke acties ter bescherming van zowel het grote publiek als gevoelige bevolkingsgroepen en kwetsbare groepen;
2° het bevat gemakkelijk te begrijpen informatie over aanbevolen gedrag om de blootstelling aan de gemeten of voorspelde overschrijding te verminderen.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-05137fec9946590a6bb4d997 (cited by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
§2. Als kortetermijnactieplannen als vermeld in paragraaf 1, worden vastgesteld, kan er, naargelang van het geval, worden voorzien in effectieve maatregelen om activiteiten die bijdragen tot het risico op overschrijding van de respectieve grenswaarden, streefwaarden of alarmdrempels, te beheersen, en, als dat nodig is, tijdelijk te schorsen. Er wordt bij de kortetermijnactieplannen ook rekening gehouden met de lijst van maatregelen, vermeld in bijlage 2.5.3.9, die bij dit besluit is gevoegd, en, afhankelijk van het aandeel van de belangrijkste bronnen van verontreiniging in de aan te pakken overschrijdingen, wordt de opname van maatregelen in die kortetermijnactieplannen ten aanzien van activiteiten als vervoer, bouwwerkzaamheden, industriële installaties, landbouw en het gebruik van producten en de verwarming van woningen, overwogen als dat geschikt is. In het kader van die kortetermijnactieplannen worden ook specifieke acties voor de bescherming van gevoelige bevolkingsgroepen en kwetsbare groepen, in overweging genomen.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-2a3e94a84b605a7d2f53a362 (context by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
§3. De volgende actoren worden geraadpleegd over ontwerpkortetermijnactieplannen en alle belangrijke actualiseringen daarvan voordat die worden afgerond:
1° het publiek conform artikel 2.5.2.4.3, 2°;
2° de bevoegde autoriteiten die op grond van hun verantwoordelijkheden op het gebied van luchtverontreiniging en luchtkwaliteit waarschijnlijk bij de uitvoering van de kortetermijnactieplannen betrokken zullen zijn.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-d0e2b0b9b57aa6e33b475125 (context by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
a) het verminderen van emissies uit stationaire bronnen door ervoor te zorgen dat verontreinigende kleine en middelgrote stationaire stookinstallaties (ook voor biomassa) worden voorzien van emissiebeperkende apparatuur of worden vervangen en dat de energieefficiëntie van gebouwen wordt verbeterd;
b) het verminderen van de emissies van voertuigen door die achteraf te voorzien van emissievrije aandrijftechnologie en emissiebeperkende apparatuur; het gebruik van economische prikkels om de uitvoering van dergelijke aanpassingen te versnellen, moet worden overwogen;
c) de aankoop door overheidsinstanties, overeenkomstig het handboek inzake groene overheidsopdrachten, van brandstoffen, stookapparatuur om emissies te verminderen, en emissievrije voertuigen, zoals gedefinieerd in artikel 3, lid 1, punt m), van Verordening (EU) 2019/631 van het Europees Parlement en de Raad (Verordening (EU) 2019/631 van het Europees Parlement en de Raad van 17 april 2019 tot vaststelling van CO2-emissienormen voor nieuwe personenauto’s en nieuwe lichte bedrijfsvoertuigen, en tot intrekking van Verordeningen (EG) nr. 443/2009 en (EU) nr. 510/2011 (PB L 111 van 25.4.2019, blz. 13);
d) emissievermindering door de invoering van emissievrije en emissiearme voertuigen voor collectief en openbaar vervoer of voertuigen die zijn uitgerust met moderne digitale oplossingen die van invloed zijn op de emissievermindering;
e) maatregelen ter verbetering van de kwaliteit, efficiëntie, betaalbaarheid en connectiviteit van collectief en openbaar vervoer;
f) maatregelen inzake de uitrol en ingebruikname van infrastructuur voor alternatieve brandstoffen;
g) maatregelen om emissies die door het vervoer veroorzaakt zijn, te beperken door middel van stadsplanning en verkeersmanagement, waaronder:
i. rekeningrijden, bijvoorbeeld in de vorm van wegbeprijzing en op afstand gebaseerde gebruiksvergoedingen;
ii. materiaalkeuze voor wegenbouw;
iii. parkeertarieven op openbare terreinen of andere economische prikkels, en gedifferentieerde tarieven voor vervuilende en emissievrije voertuigen;
iv. invoering van regelingen voor de beperking van de toegang van voertuigen tot steden, met inbegrip van lage-emissiezones en emissievrije zones;
v. aanleg van verkeersarme en autoloze wijken en superblokken;
vi. invoering van autovrije straten;
vii. oplossingen voor de verwezenlijking van nuluitstoot (uitlaatgassen) op het laatste stuk van het traject (“last mile”);
viii. bevordering van autodelen en carpoolen;
ix. uitrol van intelligente vervoerssystemen;
x. oprichting van multimodale knooppunten die meerdere duurzame vervoersoplossingen en parkeerfaciliteiten met elkaar verbinden;
xi. het stimuleren van fietsen en lopen, bijvoorbeeld door fietsers en voetgangers meer ruimte te geven, het prioriteren van fietsen en lopen in infrastructuurplanning, de uitbreiding van het netwerk van fietsroutes;
xii. planning voor compacte steden;
h) maatregelen ter bevordering van een verschuiving van vervoerswijzen naar actieve mobiliteit en minder vervuilende vormen van vervoer (bijvoorbeeld lopen, fietsen, openbaar vervoer of vervoer per spoor), waaronder:
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-39540b031a1c8e32448c9ada (cited by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
i. elektrificatie van het openbaar vervoer, versterking van het openbaarvervoernetwerk en vereenvoudiging van de toegang tot en het gebruik van openbaar vervoer, bijvoorbeeld door middel van digitale en onderling verbonden boekingen en realtimetransitinformatie;
ii. waarborging van een vlotte intermodaliteit voor woon-werkverkeer tussen stad en platteland, bijvoorbeeld tussen trein en fiets, en tussen auto’s en openbaar vervoer (zoals park-and-rideregelingen);
iii. heroriëntering van fiscale en economische stimulansen naar actieve en gedeelde mobiliteit, met inbegrip van stimulansen voor fietsen en lopen naar het werk;
iv. sloopregelingen voor de meest vervuilende voertuigen;
i) maatregelen om een verschuiving naar emissievrije voertuigen en niet voor de weg bestemde machines voor zowel particuliere als commerciële toepassingen aan te moedigen;
j) maatregelen om ervoor te zorgen dat in kleine, middelgrote en grote stationaire bronnen en in mobiele bronnen bij voorkeur brandstoffen met een lage emissie worden gebruikt;
k) maatregelen ter vermindering van de luchtverontreiniging door industriële bronnen in het kader van Richtlijn 2010/75/EU, en door middel van het gebruik van economische instrumenten, zoals belastingen, heffingen of emissiehandel, rekening houdend met de specifieke kenmerken van kleine en middelgrote ondernemingen;
l) vermindering van de emissies van het zee- en luchtvervoer door het gebruik van alternatieve brandstoffen en de uitrol van infrastructuur voor alternatieve brandstoffen, alsook het gebruik van economische stimulansen om het gebruik ervan te versnellen, en vaststelling van specifieke eisen voor aangemeerde schepen en boten en voor havenverkeer, en tegelijkertijd versnelling van het gebruik van walstroom en elektrificatie van schepen en havenwerkmachines;
m) maatregelen om emissies die afkomstig zijn van landbouw, te verminderen;
n) maatregelen ter bescherming van de gezondheid van kinderen of andere gevoelige bevolkingsgroepen en kwetsbare groepen;
o) maatregelen om gedragsveranderingen te bevorderen.
BIJLAGE 9 (vanaf 2026-12-11)
Vervanging van bijlage 2.5.3.9 bij het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 2.5.3.9 Noodmaatregelen voor opname in de kortetermijnactieplannen, vermeld in artikel 2.5.2.4.2
De volgende maatregelen worden op korte termijn overwogen om de bronnen aan te pakken die bijdragen tot het risico dat de alarmdrempel wordt overschreden, afhankelijk van de plaatselijke omstandigheden en van de betrokken verontreinigende stof:
1° een beperking van het verkeer van voertuigen, met name rond locaties die worden bezocht door gevoelige bevolkingsgroepen en kwetsbare groepen;
2° goedkoop of gratis openbaar vervoer;
3° een schorsing van de uitvoering van bouwwerkzaamheden;
4° een straatreiniging;
5° het aanmoedigen van flexibele arbeidsregelingen, zoals thuiswerk.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-b5b63e003a4acc957615ee34 (context by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
BIJLAGE 10 (vanaf 2026-12-11)
Vervanging van bijlage 2.5.3.10 bij het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 2.5.3.10 Mededeling van gegevens aan de bevolking
De Vlaamse Milieumaatschappij verstrekt de volgende informatie aan de bevolking:
1° uurlijks geactualiseerde gegevens per bemonsteringspunt voor zwaveldioxide, stikstofdioxide, zwevende deeltjes (PM10 en PM2,5), koolmonoxide en ozon. De Vlaamse Milieumaatschappij verstrekt die informatie voor alle bemonsteringspunten waarvan actuele informatie beschikbaar is, en ten minste de informatie van het minimumaantal bemonsteringspunten dat op grond van bijlage 2.5.3.3 vereist is, als de meetmethode geschikt is voor actuele gegevens. De Vlaamse Milieumaatschappij verstrekt het publiek zo veel mogelijk actuele gegevens en past haar meetmethoden daarvoor geleidelijk aan. De Vlaamse Milieumaatschappij verstrekt ook actuele gegevens die verkregen zijn door modelleringstoepassingen, als die beschikbaar zijn;
2° gemeten concentraties van alle verontreinigende stoffen en, indien mogelijk, de wijze waarop die zich verhouden tot de meest recente richtwaarden die door de WHO aanbevolen zijn en die verstrekt zijn conform de vastgestelde passende perioden, vermeld in bijlage 2.5.3.1;
3° informatie over waargenomen overschrijdingen van grenswaarden, streefwaarden en de verplichting om de gemiddelde blootstelling te verminderen, met inbegrip van ten minste:
a) de plaats of het gebied van overschrijding;
b) het tijdstip van aanvang en de duur van de overschrijding;
c) de gemeten concentratie in vergelijking met de toepasselijke luchtkwaliteitsnormen, of de gemiddelde-blootstellingsindex in geval van overschrijding van de verplichting om de gemiddelde blootstelling te verminderen;
4° informatie over de gevolgen voor de gezondheid, met inbegrip van ten minste:
a) de gezondheidseffecten van luchtverontreiniging en, als dat mogelijk is, van elke verontreinigende stof die onder deze richtlijn valt, op de algemene bevolking;
b) de gezondheidseffecten van luchtverontreiniging en, als dat mogelijk is, van elke verontreinigende stof die onder deze richtlijn valt, op gevoelige bevolkingsgroepen en kwetsbare groepen;
c) een beschrijving van de te verwachten symptomen;
d) aanbevolen voorzorgsmaatregelen, uitgesplitst in voorzorgsmaatregelen die moeten worden genomen door de algemene bevolking en door gevoelige bevolkingsgroepen en kwetsbare groepen;
e) de plaatsen waar verdere informatie te vinden is;
5° informatie over de gevolgen voor de vegetatie;
6° informatie over preventieve acties ter vermindering van de verontreiniging en de blootstelling daaraan;
7° informatie over de belangrijkste bronsectoren;
8° aanbevelingen voor acties om de uitstoot te verminderen;
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-cbe3e41d64ed0c33404d98da (context by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
kalenderjaar | 6,0 ng/m³
cadmium (Cd)
kalenderjaar | 5,0 ng/m³
nikkel (Ni)
kalenderjaar | 20 ng/m³
benzo(a)pyreen
kalenderjaar | 1,0 ng/m³
Afdeling 2. Streefwaarden en langetermijndoelstellingen voor ozon
A. Definities en criteria
De geaccumuleerde blootstelling aan ozon boven een drempel van 40 deeltjes per miljard (AOT40), uitgedrukt in (μg/m3) × uur, staat voor het gesommeerde verschil tussen de uurconcentraties boven 80 μg/m³ (= 40 deeltjes per miljard) en 80 μg/m³ over een bepaalde periode, waarbij uitsluitend de uurwaarden worden gebruikt die elke dag tussen 8 uur en 20 uur Midden-Europese tijd worden gemeten.
B. Streefwaarden voor ozon
doelstelling | middelingstijd | streefwaarde
bescherming van de gezondheid van de mens | hoogste 8uurgemiddelde van een dag(1) | mag, gemiddeld over drie jaar, niet vaker dan 18 dagen per 120 μg/m3 kalenderjaar worden overschreden(2) (3)
bescherming van de vegetatie | mei tot en met juli | AOT40 (berekend op 18 000 μg/m3 × u gemiddeld over basis van 5 jaar(2) uurwaarden)
(1) De hoogste 8-uurgemiddelde concentratie per dag wordt bepaald door analyse van de voortschrijdende gemiddelden over perioden van 8 uur, die ieder uur worden berekend op basis van de uurwaarden. Elk gemiddelde over 8 uur dat zo wordt berekend, telt voor de dag waarop de periode van 8 uur eindigt. Dat wil zeggen dat de eerste berekeningsperiode voor een bepaalde dag loopt van 17 uur op de dag daarvoor tot 1 uur op die dag. De laatste berekeningsperiode loopt van 16 uur tot 24 uur op die dag. (2) Als de 3- of 5-jaargemiddelden niet op basis van een volledige en ononderbroken reeks jaargegevens kunnen worden vastgesteld, is het vereiste minimumaantal jaargegevens voor de controle op de naleving van de streefwaarden voor ozon als volgt: - voor de streefwaarde voor de bescherming van de gezondheid van de mens: geldige gegevens over één jaar; - voor de streefwaarde voor bescherming van de vegetatie: geldige gegevens over drie jaar. (3) Tot en met 1 januari 2030 mag 120 μg/m3, gemiddeld over drie jaar, niet vaker dan 25 dagen per kalenderjaar worden overschreden.
C. Langetermijndoelstellingen voor ozon (O3) die uiterlijk op 1 januari 2050 moeten zijn bereikt
doelstelling | middelingstijd | langetermijndoelstelling
bescherming van de gezondheid van de mens | hoogste 8-uurgemiddelde van een dag gedurende een kalenderjaar | 100 μg/m3, mag niet vaker dan op 3 dagen per kalenderjaar worden overschreden (99e percentiel)
bescherming van de vegetatie | mei tot en met juli | AOT40 (berekend op basis van uurwaarden)
Afdeling 3. Kritieke niveaus voor de bescherming van de vegetatie en de natuurlijke ecosystemen
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-ab77e3acc6ab7d98fb1a54c2 (cited by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
middelingstijd | kritiek niveau
zwaveldioxide (SO2)
kalenderjaar en winterseizoen (1 oktober tot en met 31 maart) | 20 μg/m3
stikstofoxiden (NOx)
Kalenderjaar | 30 μg/m3
Afdeling 4. Alarmdrempels en informatiedrempels
A. Alarmdrempels
Meting als uurgemiddelde gedurende drie opeenvolgende uren voor zwaveldioxide en stikstofdioxide en als dagelijks gemiddelde gedurende drie opeenvolgende dagen of minder voor PM10 en PM2,5, op plaatsen die representatief zijn voor de luchtkwaliteit in een gebied van minimaal 100 km² of in een volledige zone als die een kleinere oppervlakte beslaat.
Meting gedurende 1 uur voor ozon. Voor de toepassing van artikel 2.5.2.4.2 wordt gedurende drie opeenvolgende uren een overschrijding van de drempelwaarde gemeten of voorspeld.
verontreinigende stof | middelingstijd | alarmdrempel
zwaveldioxide (SO2) | 1 uur | 350 μg/m3
stikstofdioxide (NO2) | 1 uur | 200 μg/m3
PM2,5 | 1 dag | 50 μg/m3
PM10 | 1 dag | 90 μg/m3
ozon | 1 uur | 240 μg/m3
B. Informatiedrempels
Meting gedurende 1 uur voor zwaveldioxide en stikstofdioxide en gedurende 1 dag voor PM10 en PM2,5, op plaatsen die representatief zijn voor de luchtkwaliteit in een gebied van minimaal 100 km² of in een volledige zone als die een kleinere oppervlakte beslaat.
Meting gedurende 1 uur voor ozon
verontreinigende stof | middelingstijd | informatiedrempel
zwaveldioxide (SO2) | 1 uur | 275 μg/m3
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-856a70c54385dbc6e5cdc06f (context by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
stikstofdioxide (NO2) | 1 uur | 150 μg/m3
PM2,5 | 1 dag | 50 μg/m3
PM10 | 1 dag | 90 μg/m3
Ozon | 1 uur | 180 μg/m3
Afdeling 5. Verplichting om de gemiddelde blootstelling aan PM2.5 en NO2 te verminderen
A. Gemiddelde-blootstellingsindex
De gemiddelde-blootstellingsindex, afgekort GBI, die in μg/m³ uitgedrukt wordt, is gebaseerd op metingen op alle bemonsteringspunten op stedelijkeachtergrondlocaties in territoriale eenheden voor gemiddelde blootstelling die over het hele grondgebied van het Vlaamse Gewest zijn verspreid. De GBI wordt uitgedrukt als het voortschrijdend gemiddelde dat over drie kalenderjaren berekend is, van de jaargemiddelden van de concentraties die op alle bemonsteringspunten die op grond van punt B van bijlage 2.5.3.3 in elke territoriale eenheid voor gemiddelde blootstelling zijn ingericht, voor de verontreinigende stof in kwestie zijn gemeten. De GBI voor een bepaald jaar is de gemiddelde concentratie over dat jaar en de twee voorgaande jaren.
Als er overschrijdingen worden vastgesteld die aan natuurlijke bronnen toe te schrijven zijn, worden de bijdragen van natuurlijke bronnen afgetrokken voordat de GBI wordt berekend.
De GBI wordt gebruikt om na te gaan of aan de verplichting om de gemiddelde blootstelling te verminderen, is voldaan.
B. Verplichting om de gemiddelde blootstelling te verminderen
Vanaf 2030 overschijdt de GBI geen niveau dat:
1° voor PM2,5:
a) als de GBI tien jaar eerder < 10,0 μg/m³ was: 10% lager ligt dan de GBI tien jaar eerder of 8,5 µg/m³, als dat lager is, tenzij de GBI al niet hoger ligt dan de concentratiedoelstelling voor gemiddelde blootstelling aan PM2,5 die in punt C is opgenomen;
b) als de GBI tien jaar eerder < 12,0 µg/m³ en ≥ 10,0 µg/m³ was: 15% lager ligt dan de GBI tien jaar eerder of 9,0 µg/m³, als dat lager is;
c) als de GBI tien jaar eerder ≥ 12,0 µg/m³ was: 25% lager ligt dan de GBI tien jaar eerder;
2° voor NO2:
a) als de GBI tien jaar eerder < 20,0 µg/m³ was: 15% lager ligt dan de GBI tien jaar eerder, of 15,0 µg/m³ als dat lager is, tenzij de GBI al niet hoger ligt dan de concentratiedoelstelling voor gemiddelde blootstelling aan NO2, vermeld in punt 3°;
b) als de GBI tien jaar eerder ≥ 20,0 µg/m³ was: 25 % lager ligt dan de GBI tien jaar eerder.
Bij de berekening van de niveaus voor de jaren 2030, 2031 en 2032 kan het jaar 2020 buiten de berekening van de GBI voor het referentiejaar worden gehouden.
C. Concentratiedoelstellingen voor gemiddelde blootstelling
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
Artikel 10
10. Artikel 10, lid 1, tweede alinea, van richtlijn (EU) 2024/2881 schrijft voor dat lidstaten waarvan het grondgebied groter is dan 10.000 km² maar niet groter dan 100.000 km², ten minste één monitoringsupersite op een ruraleachtergrondlocatie instellen. Deze verplichting wordt niet hernomen in het ontworpen besluit.
In omzetting van artikel 10, lid 4, van richtlijn (EU) 2024/2881, bepaalt het ontworpen artikel 2.5.2.2.4, § 1, tweede lid, van titel II van het VLAREM:
“De Vlaamse Milieumaatschappij mag met de andere gewesten en/of met een of meer aangrenzende lidstaten van de Europese Unie samenwerken om een of meer bijkomende, gezamenlijke monitoringsupersites op stedelijkeachtergrondlocaties of rurale achtergrondlocaties in te stellen.”
Teneinde in een correcte omzetting van richtlijn (EU) 2024/2881 te voorzien, dient er daarbij over te worden gewaakt dat op het grondgebied van het Koninkrijk België minstens één monitoringsupersite op een ruraleachtergrondlocatie wordt ingesteld, al dan niet in samenwerking met andere bevoegde overheden.
Artikelen 43 tot 46
11. De artikelen 43 tot 46 dienen te worden vernummerd tot de artikelen 40 tot 43.
Bijlage 6
12. Verscheidene bepalingen van richtlijn (EU) 2024/2881 bevatten machtigingen aan de Europese Commissie. Dergelijke bepalingen behoeven, omwille van hun aard zelf, geen omzetting in de interne rechtsorde. Bovendien kan het omzetten van dergelijke bepalingen ten onrechte de indruk wekken dat de bevoegdheden van de Commissie worden ingeperkt door de ontworpen bepalingen, wat de rechtszekerheid niet ten goede komt.
In dit verband dient te worden gewezen op de hiernavolgende passage onder punt B van de ontworpen bijlage 2.5.3.6 bij titel II van het VLAREM (bijlage 6 bij het ontwerp):
“De Europese Commissie kan vereisen dat er een verslag wordt opgesteld en wordt ingediend dat de gelijkwaardigheid van de methode, overeenkomstig het eerste lid van dit punt aantoont.
Bij de beoordeling van de aanvaardbaarheid van het in het tweede lid van dit punt bedoelde verslag, verwijst de Europese Commissie naar haar richtsnoeren inzake het aantonen van gelijkwaardigheid. Als de Vlaamse Milieumaatschappij tussentijdse factoren heeft gebruikt om bij benadering tot gelijkwaardigheid te komen, wordt het feit dat er bij benadering sprake is van gelijkwaardigheid bevestigd of gewijzigd aan de hand van die richtsnoeren.”
Het verdient aanbeveling deze passage om te werken, zodat ze wordt benaderd vanuit het perspectief van de Vlaamse Milieumaatschappij.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8b96cf2f9fb2f67b1c78b584 (context by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
ART 16. (vanaf 2026-12-11)
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-36dbc07950e690083be5c090 (cited by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
Artikel 2.5.2.3.4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:
“Art. 2.5.2.3.4. Voor de concentraties van zwaveldioxide, stikstofdioxide, zwevende deeltjes (PM10 en PM2,5) en ozon in de lucht gelden de alarmdrempels, vermeld in afdeling 4, punt A, van bijlage 2.5.3.1, die bij dit besluit is gevoegd.
Voor de concentraties van zwaveldioxide, stikstofdioxide, zwevende deeltjes (PM10 en PM2,5) en ozon geldt de informatiedrempel, vermeld in afdeling 4, punt B, van bijlage 2.5.3.1, die bij dit besluit is gevoegd.
Als een alarmdrempel als vermeld in afdeling 4, 1°, van bijlage 2.5.3.1, wordt overschreden, of, als dat van toepassing is, op basis van modelleringstoepassingen of andere prognose-instrumenten een dergelijke overschrijding wordt voorspeld, worden de noodmaatregelen, als dat toepasselijk is, die zijn vermeld in de kortetermijnactieplannen, vermeld in artikel 2.5.2.4.2, uitgevoerd zonder onnodige vertraging.
Als een alarmdrempel of informatiedrempel als vermeld in afdeling 4 van bijlage 2.5.3.1, die bij dit besluit is gevoegd, wordt overschreden, of, als dat van toepassing is, op basis van modelleringstoepassingen of andere prognoseinstrumenten een dergelijke overschrijding wordt voorspeld, neemt de Vlaamse Milieumaatschappij de nodige stappen om de bevolking conform punt 2 en 3 van bijlage 2.5.3.10, die bij dit besluit is gevoegd, zo snel mogelijk en, als dat mogelijk is, binnen enkele uren via verschillende media- en communicatiekanalen daarover in te lichten. De Vlaamse Milieumaatschappij zorgt ervoor dat een zo groot mogelijk publiek wordt bereikt.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-51918a6184c07616a49b9823 (context by lk-2093728b-4fda-4890-ab1b-9cd21e9f635c)

```text
ART 17. (vanaf 2026-12-11)
```

