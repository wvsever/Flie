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
  "seconds": 15.3,
  "detail": "run by the remote factory executor at a7fa2c33067a41a11af2931a37f8e1e34ffb01d6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.1,
  "detail": "run by the remote factory executor at a7fa2c33067a41a11af2931a37f8e1e34ffb01d6"
 }
]
```

## lk-0278c67e-50ae-4705-bddc-3bce656a4326

- inputSha256: `c9836ca2cd6c3fffde42057c3e5fc2218a1b34e42889f056d9bf1627a7d36cec`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-ac52bfad5e28fefa8e518381 (context), flemish-single-desk-premiums-decree-2022-02-04/p-9d167620e95f83a986da6e62 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-e7955457a2ab84643a42f642 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0278c67e-50ae-4705-bddc-3bce656a4326","kind":"deadline","title":"Flemish single desk for premiums, art. 4, § 3: the applicant can appeal within one month against the calculation overview or a refusal","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"Als de aanvrager het niet eens is met het overzicht, vermeld in paragraaf 2, kan die binnen een maand na de ontvangst ervan met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld, beroep instellen."},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"De aanvrager kan een beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, betwisten door binnen een maand na de ontvangst ervan beroep in te stellen bij het unieke loket, met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt."}],"actor":{"text":"The applicant.","evidenceIds":["e1","e2"]},"action":{"text":"Can appeal with the electronic form of the single desk against the overview or against a decision to refuse.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The applicant disagrees with the overview, or disputes the refusal of the premium or allowance.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Within one month after receipt of the overview or of the refusal.","evidenceIds":["e1","e2"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 on the single desk (Belgian Official Gazette of 6 May 2022, no. 2022020665), in the Justel text updated to 20 June 2025. Later changes were not checked.","The applicant is normally the client of the contractor, not the contractor. A construction company is the applicant only for its own building. The contractor supplies the invoices and the certificate of the works that the applicant needs (art. 3).","Appeal against silence of the desk is a separate rule.","Split on 24 December 2026 from lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6; this record states only the appeal against the overview or a refusal.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e3","e4"],"note":"Art. 50 puts the decree into force on 1 July 2022. Art. 4 is not among the exceptions, and the quoted sentences carry no mark of a later change."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6","evidenceIds":["e1"],"note":"Atomic successor: the appeal against the overview or a refusal."}]}
```

## lk-0d81391b-96f8-4ad0-a5ab-cbafe2471fdb

- inputSha256: `002391444ad0c857f98efe7213cb48ee44ae1a37e7be7c5a91e5882906739e9d`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-ac52bfad5e28fefa8e518381 (context), flemish-single-desk-premiums-decree-2022-02-04/p-9d167620e95f83a986da6e62 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-e7955457a2ab84643a42f642 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0d81391b-96f8-4ad0-a5ab-cbafe2471fdb","kind":"deadline","title":"Flemish single desk for premiums, art. 4, § 3: the applicant gets a decision on an appeal within three months","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de beslissing in beroep overgemaakt aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting."},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de weigering bevestigd, of worden de aangepaste berekeningselementen aan de aanvrager bezorgd via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de aanvraag geweigerd, of worden de berekeningselementen aan de aanvrager bezorgd. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting."},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"De aanvrager kan een beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, betwisten door binnen een maand na de ontvangst ervan beroep in te stellen bij het unieke loket, met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld."},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:"},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt."}],"actor":{"text":"The body that decides on the appeal; the applicant files the appeal with the single desk and gets the decision through the desk.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Decides on the appeal: on an appeal against the overview, the decision on appeal; on an appeal against a refusal, confirmation of the refusal or adjusted calculation elements; on an appeal against silence, a refusal or the calculation elements.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The applicant filed an appeal under § 3.","evidenceIds":["e1","e2","e3"]},{"text":"Each decision names the body to turn to in case of further dispute.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Within three months after the applicant filed the appeal.","evidenceIds":["e1","e2","e3"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 on the single desk (Belgian Official Gazette of 6 May 2022, no. 2022020665), in the Justel text updated to 20 June 2025. Later changes were not checked.","The applicant is normally the client of the contractor, not the contractor. A construction company is the applicant only for its own building. The contractor supplies the invoices and the certificate of the works that the applicant needs (art. 3).","Art. 4 does not say who takes the decision on appeal, or what happens if it comes too late.","Split on 24 December 2026 from lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6; this record states only the decision on an appeal.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e5","e6"],"note":"Art. 50 puts the decree into force on 1 July 2022. Art. 4 is not among the exceptions, and the quoted sentences carry no mark of a later change."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6","evidenceIds":["e1"],"note":"Atomic successor: the decision on an appeal."}]}
```

## lk-2e1297a7-414a-498e-b80d-5e9cf9056100

- inputSha256: `6dff3e21f7de7c2c5295b5dc332c03ccf66418a6839bb6877060c47e76f09732`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-ac52bfad5e28fefa8e518381 (context), flemish-single-desk-premiums-decree-2022-02-04/p-9d167620e95f83a986da6e62 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-e7955457a2ab84643a42f642 (context), flemish-single-desk-premiums-decree-2022-02-04/p-6f4848c2cc4d55170fd4bb4f (context), flemish-single-desk-premiums-decree-2022-02-04/p-37b28655a808fcbd443e7d0f (cited), flemish-housing-code-government-decree-2021/p-3010681a894f7d09f07470be (context), flemish-housing-code-government-decree-2021/p-0022a405b68319ea46e11655 (cited), flemish-housing-code-government-decree-2021/p-6adef4ee871791f69adbffe5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2e1297a7-414a-498e-b80d-5e9cf9056100","kind":"deadline","title":"Flemish single desk for premiums, art. 4, § 4, first paragraph: the allowance is paid to the applicant within ten months of the application date","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"Het unieke loket bezorgt de definitieve beslissing tot het verlenen van de tegemoetkoming aan de aanvrager met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, en betaalt de tegemoetkoming uit binnen [1 tien]1 maanden na de aanvraagdatum."},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-37b28655a808fcbd443e7d0f","quote":"De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan in voor de uitbetaling van de tegemoetkomingen en de premies, vermeld in artikel 1, in het kader van het unieke loket."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"De tegemoetkoming wordt uitbetaald aan de aanvrager."},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0022a405b68319ea46e11655","versionId":"1448046","versionStart":"2022-07-01","quote":"1° aanvraagdatum: de datum van de digitale indiening van het aanvraagformulier bij het unieke loket;"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"(1)<BVR 2025-05-23/10, art. 35, 009; Inwerkingtreding : 01-07-2025>"}],"actor":{"text":"The single desk; the electricity distribution network operators or their operating company make the payments.","evidenceIds":["e1","e2"]},"action":{"text":"Sends the final decision to grant the allowance and pays the allowance to the applicant.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The allowance was granted.","evidenceIds":["e1"]},{"text":"The decision is sent electronically, or by letter if the applicant expressly asks for that.","evidenceIds":["e1"]},{"text":"For the renovation allowance, the application date is the day on which the application form is filed digitally with the single desk.","evidenceIds":["e4"]}],"timing":[{"text":"Payment within ten months after the application date.","evidenceIds":["e1"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 on the single desk (Belgian Official Gazette of 6 May 2022, no. 2022020665), in the Justel text updated to 20 June 2025. Later changes were not checked.","The applicant is normally the client of the contractor, not the contractor. A construction company is the applicant only for its own building. The contractor supplies the invoices and the certificate of the works that the applicant needs (art. 3).","The allowance is paid to the applicant, not to the contractor. A contractor whose client waits for a premium still has to collect the invoice from the client.","The six- and ten-month terms in art. 4 come from the Flemish Government decree of 23 May 2025, which is not archived. Whether they also apply to applications from before 1 July 2025 is UNKNOWN.","The decree itself does not define the application date. The definition quoted here comes from the renovation allowance (Besluit Vlaamse Codex Wonen art. 5.186); the archived Energiebesluit (art. 6.4.1, § 2) uses the same definition for several energy premiums.","This paragraph names only the \"tegemoetkoming\" (allowance), while other parts of the decree speak of \"tegemoetkoming\" or \"premie\". Whether the term also covers the energy premiums is UNKNOWN.","Split on 24 December 2026 from lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6; this record states only the payment of the allowance.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e1","e5"],"note":"According to the note of the publisher under art. 4, the present term is in force since 1 July 2025. The decree of 23 May 2025 itself is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6","evidenceIds":["e1"],"note":"Atomic successor: the payment of the allowance."}]}
```

## lk-50ded502-5b39-452b-b084-31268d12d1c6

- inputSha256: `30deeb0138ac74dfd3d7aaa7e0373576a41d4e7c2fb32e3b319122da2ba3ba92`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-ac52bfad5e28fefa8e518381 (context), flemish-single-desk-premiums-decree-2022-02-04/p-9d167620e95f83a986da6e62 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-e7955457a2ab84643a42f642 (context), flemish-single-desk-premiums-decree-2022-02-04/p-964338148644d1b38ef50ff6 (context), flemish-single-desk-premiums-decree-2022-02-04/p-6f4848c2cc4d55170fd4bb4f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-37b28655a808fcbd443e7d0f (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-50ded502-5b39-452b-b084-31268d12d1c6","kind":"deadline","title":"Flemish single desk for premiums, art. 4, § 1: the desk confirms receipt of an application within one month","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"Het unieke loket bezorgt de aanvrager binnen een maand na de ontvangst van de aanvraag een ontvangstmelding met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, met vermelding van het verdere verloop van de procedure."},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6f4848c2cc4d55170fd4bb4f","quote":"Artikel 1.Conform artikel 12.6.1, § 1 van het Energiedecreet van 8 mei 2009 en artikel 5.75/1, § 1 van de Vlaamse Codex Wonen van 2021 wordt een uniek loket opgericht om de aanvraag, de behandeling, de verwerking en de uitbetaling te faciliteren van de volgende premies of tegemoetkomingen:"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt."}],"actor":{"text":"The single desk.","evidenceIds":["e1"]},"action":{"text":"Sends the applicant an acknowledgement of receipt that explains the next steps of the procedure.","evidenceIds":["e1"]},"conditions":[{"text":"The application is for a premium or allowance of the single desk under art. 1.","evidenceIds":["e2"]},{"text":"The message is electronic, or by letter if the applicant expressly asks for that.","evidenceIds":["e1"]}],"timing":[{"text":"Within one month after receipt of the application.","evidenceIds":["e1"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 on the single desk (Belgian Official Gazette of 6 May 2022, no. 2022020665), in the Justel text updated to 20 June 2025. Later changes were not checked.","The applicant is normally the client of the contractor, not the contractor. A construction company is the applicant only for its own building. The contractor supplies the invoices and the certificate of the works that the applicant needs (art. 3).","Art. 4 states no consequence if the desk is late with this message.","Split on 24 December 2026 from lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6; this record states only the acknowledgement of receipt.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e3","e4"],"note":"Art. 50 puts the decree into force on 1 July 2022. Art. 4 is not among the exceptions, and the quoted sentences carry no mark of a later change."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6","evidenceIds":["e1"],"note":"Atomic successor: the acknowledgement of receipt."}]}
```

## lk-5572140c-b222-44ef-94a8-91695ede766a

- inputSha256: `ece29dcdeabc055a0938592645ca4929c0f849d03905e191de5ab7fddcba6f96`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-c4f54c41d235926833206d26 (context), flemish-single-desk-premiums-decree-2022-02-04/p-1697e59ffd9b2af88223e8f9 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-e0426e206c5b8e46200ec9d7 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5572140c-b222-44ef-94a8-91695ede766a","kind":"exception","title":"Flemish decree of 4 February 2022, art. 46, second paragraph: an investment that got an energy premium under the old rules gets no new energy premium and no renovation allowance","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-1697e59ffd9b2af88223e8f9","quote":"Investeringen waarvoor door de elektriciteitsdistributienetbeheerder een premie werd toegekend volgens de bepalingen van artikel 6.4.1 tot en met 6.4.1/9 en artikel 12.3.7 van het Energiebesluit van 19 november 2010, in de lezing voorafgaand aan het vervangen of wijzigen ervan bij artikel 6 tot en met 23 van dit besluit, komen niet in aanmerking voor een premie volgens artikel 6.4.1 tot en met 6.4.1/9 en artikel 12.3.7 van het Energiebesluit van 19 november 2010 zoals gewijzigd bij hoofdstuk 2 van dit besluit, noch voor een tegemoetkoming volgens Boek 5, Deel 5, Titel 3, hoofdstuk 1 van het Besluit Vlaamse Codex Wonen van 2021, zoals gewijzigd volgens hoofdstuk 3 van dit besluit."},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt."}],"actor":{"text":"Persons who ask for a premium or allowance for an investment that already got a premium from the electricity distribution network operator.","evidenceIds":["e1"]},"action":{"text":"The investment does not qualify for a premium under arts. 6.4.1 to 6.4.1/9 and 12.3.7 of the Energiebesluit as amended by chapter 2 of this decree, nor for an allowance under the Besluit Vlaamse Codex Wonen van 2021, book 5, part 5, title 3, chapter 1, as amended by chapter 3.","evidenceIds":["e1"]},"conditions":[{"text":"The network operator granted the first premium under arts. 6.4.1 to 6.4.1/9 and 12.3.7 of the Energiebesluit in the wording from before arts. 6 to 23 of this decree.","evidenceIds":["e1"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 on the single desk (Belgian Official Gazette of 6 May 2022, no. 2022020665), in the Justel text updated to 20 June 2025. Later changes were not checked.","The premium is requested by the person who invests in the building, normally the client of the contractor. A construction company is concerned only when it applies for its own building.","The article refers to the premium rules as amended by this decree. Whether it still blocks a premium under the later versions of those rules is UNKNOWN. Those versions have their own rules against using an invoice twice (Energiebesluit art. 6.4.1/6, § 7; Besluit Vlaamse Codex Wonen art. 5.194).","The archived art. 12.3.7 of the Energiebesluit is not about premiums, so which text of that article is meant is UNKNOWN.","Split on 24 December 2026 from lk-12e9d80a-49c7-4539-a84b-0984bdae25ad; this record states only no second premium for an investment that got one under the old rules.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e2","e3","e1"],"note":"Art. 50 puts the decree into force on 1 July 2022. Art. 46 is not among the exceptions."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-12e9d80a-49c7-4539-a84b-0984bdae25ad","evidenceIds":["e1"],"note":"Atomic successor: no second premium for an investment that got one under the old rules."}]}
```

## lk-683f8345-7219-4faf-9907-2b8b9d22f592

- inputSha256: `7525da8aadf5c35086cc1119c6e0a051444ae16c572caf79c74f5b0f26949f2d`
- dependencyDigests: `{}`
- passages: brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-470e225771e99474dc5ffa15 (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-6c8fe7553485afb497c37a37 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-2ab4bbef3a0bc34d9536efa4 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-757c592bf15353b75c1f9f09 (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-38e1f34dccaab145f18c3283 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1d1b5280e369e0b2e0b13704 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-246b6f50028dbb9fcf406175 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-3ae87e5cc3a63808568a17ee (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2e84ba9eb92ad5172f43d09f (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1bf95df9c7645498b0f1d041 (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-61e0b2fe9401e92b4d4c3984 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1b75a4eea255ee87f4f2f51e (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1df1cf17a6d90d8a1cdb4b28 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-0751ae05edb8f84ad187c0db (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-fe2aa46caee05496187bbdf7 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-e8f1d06b6d9570c3fbbf0afa (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-c6ee3ae67817e82cdcc296f0 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-6a99fa788cb4d2418dfb6fcd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-683f8345-7219-4faf-9907-2b8b9d22f592","kind":"reference","title":"Brussels compensation for shops affected by road works (ministerial decree of 4 April 2019, arts. 3 and 5): the Director-General decides whether to grant or refuse the aid","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-6c8fe7553485afb497c37a37","quote":"1° \" le Directeur général \" : le Directeur général de Bruxelles Economie et Emploi du Service public régional de Bruxelles ;"},{"id":"e2","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-2ab4bbef3a0bc34d9536efa4","quote":"Art. 3. Pour la décision d'octroi ou de refus des aides en exécution et en application des articles 84 à 86 l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général."},{"id":"e3","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-38e1f34dccaab145f18c3283","quote":"Art. 5. Pour les refus de demandes en obtention ou en liquidation des aides motivés par leur irrecevabilité ou non-fondé en vertu des articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-3ae87e5cc3a63808568a17ee","quote":"Art. 84. § 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85."},{"id":"e5","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-61e0b2fe9401e92b4d4c3984","quote":"Art. 8. Les délégations accordées par le présent arrêté au Directeur général sont également accordées à l'agent chargé de la suppléance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'empêchement, et ce, conformément aux dispositions de l'article 7 de l'arrêté du 25 mars 1999."},{"id":"e6","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1df1cf17a6d90d8a1cdb4b28","quote":"Art. 10. Les compétences déléguées par le présent arrêté le sont également à tous les chefs hiérarchiques du Directeur général."},{"id":"e7","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-0751ae05edb8f84ad187c0db","quote":"Art. 11. Le Directeur général peut déléguer tout ou partie des compétences qui lui ont été déléguées par le présent arrêté, et ce, conformément aux dispositions de l'arrêté du 25 mars 1999.\nLa délégation a lieu par le biais d'un acte écrit que le Directeur général communique sans délai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et à la Cour des Comptes."},{"id":"e8","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1b75a4eea255ee87f4f2f51e","quote":"Art. 9. Lorsque le Directeur général utilise les compétences déléguées par le présent arrêté, il fait précéder la mention de son grade et sa signature de la formule \" Au nom du Ministre \"."},{"id":"e9","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-fe2aa46caee05496187bbdf7","quote":"Art. 12. Les compétences déléguées visées par le présent arrêté sont accordées sous réserve du droit d'évocation du Ministre ayant l'Economie dans ses attributions."},{"id":"e10","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-c6ee3ae67817e82cdcc296f0","quote":"Art. 14. Le présent arrêté entre en vigueur le 4 avril 2019."}],"actor":{"text":"The Director-General of Brussels Economy and Employment (Bruxelles Economie et Emploi), Brussels regional public service.","evidenceIds":["e1","e2"]},"action":{"text":"Decides on granting or refusing the aid, and signs the decision and the related letters. This includes refusing an application for the aid or for its payment because it is inadmissible or unfounded, whatever the amount.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The aid is the flat-rate compensation that the Brussels Government can grant to small retail and service businesses in or beside a level 2 worksite on the public road (art. 84 of the ordinance of 3 May 2018).","evidenceIds":["e4"]},{"text":"The same powers belong to the official who replaces the Director-General during a temporary absence (art. 8) and to all hierarchical superiors of the Director-General (art. 10).","evidenceIds":["e5","e6"]},{"text":"The Director-General may pass on all or part of these powers by a written act, which must be sent without delay to the ministers for the economy, for finance and budget and for the civil service, and to the Court of Audit (art. 11).","evidenceIds":["e7"]},{"text":"The Director-General signs with the words \"Au nom du Ministre\" (in the name of the minister) (art. 9).","evidenceIds":["e8"]}],"exceptions":[{"text":"The minister for the economy keeps the right to take over a file (art. 12).","evidenceIds":["e9"]}],"timing":[{"text":"Started on 4 April 2019 (art. 14). Whether the decree still applies today is UNKNOWN.","evidenceIds":["e10"]}],"limitations":["Whether this decree still applies is UNKNOWN. Justel lists a ministerial decree of 18 June 2025 (NUMAC 2025004846, Gazette of 1 July 2025) on the delegation of powers under the same arts. 84 to 86, and an act of the Director-General of 25 March 2025 that passes on powers for aid to businesses. Neither text is archived.","The aid goes to affected shops and similar businesses, not to the contractor that carries out the works. A contractor can only refer a shopkeeper to Brussels Economy and Employment.","Arts. 84 to 86 of the ordinance set the conditions of the aid and the control. The Brussels Government decree of 14 February 2019, with the amounts and the procedure, is not archived.","The French text was read; the Dutch text of this decree is not archived.","Split on 24 December 2026 from lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c; this record states only the power to grant or refuse the aid.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-04","evidenceIds":["e10"],"note":"Art. 14. The decree was published only on 17 May 2021 (NUMAC 2021041400); its effect on third parties before that day is UNKNOWN."},"applicationUntil":{"status":"UNKNOWN","note":"A ministerial decree of 18 June 2025 on the same subject exists but is not archived. Whether and when it replaced this decree is UNKNOWN."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c","evidenceIds":["e2"],"note":"Atomic successor: the power to grant or refuse the aid."}]}
```

## lk-815ee910-ae5e-40dc-aa7d-4e9971d87268

- inputSha256: `d05212da0264796c2e68a017473bc3af9aa64b894186613f186f63c7685ba2c6`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-ac52bfad5e28fefa8e518381 (context), flemish-single-desk-premiums-decree-2022-02-04/p-9d167620e95f83a986da6e62 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-e7955457a2ab84643a42f642 (context), flemish-housing-code-government-decree-2021/p-3010681a894f7d09f07470be (context), flemish-housing-code-government-decree-2021/p-0022a405b68319ea46e11655 (cited), flemish-housing-code-government-decree-2021/p-6adef4ee871791f69adbffe5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-815ee910-ae5e-40dc-aa7d-4e9971d87268","kind":"deadline","title":"Flemish single desk for premiums, art. 4, § 3, third paragraph: if the desk stays silent for six months, the applicant can appeal within the next month","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"Als de aanvrager binnen [1 zes]1 maanden na de aanvraagdatum noch een beslissing tot weigering, noch het overzicht, vermeld in paragraaf 2, heeft ontvangen, kan de aanvrager binnen een maand, na deze termijn van [1 zes]1 maanden beroep aantekenen bij het unieke loket tegen het stilzitten met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0022a405b68319ea46e11655","versionId":"1448046","versionStart":"2022-07-01","quote":"1° aanvraagdatum: de datum van de digitale indiening van het aanvraagformulier bij het unieke loket;"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"(1)<BVR 2025-05-23/10, art. 35, 009; Inwerkingtreding : 01-07-2025>"}],"actor":{"text":"The applicant.","evidenceIds":["e1"]},"action":{"text":"Can appeal to the single desk against its silence, with the electronic form of the desk.","evidenceIds":["e1"]},"conditions":[{"text":"Within six months after the application date the applicant got neither the overview nor a decision to refuse.","evidenceIds":["e1"]},{"text":"For the renovation allowance, the application date is the day on which the application form is filed digitally with the single desk.","evidenceIds":["e2"]}],"timing":[{"text":"Within one month after the end of the six months.","evidenceIds":["e1"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 on the single desk (Belgian Official Gazette of 6 May 2022, no. 2022020665), in the Justel text updated to 20 June 2025. Later changes were not checked.","The applicant is normally the client of the contractor, not the contractor. A construction company is the applicant only for its own building. The contractor supplies the invoices and the certificate of the works that the applicant needs (art. 3).","The six- and ten-month terms in art. 4 come from the Flemish Government decree of 23 May 2025, which is not archived. Whether they also apply to applications from before 1 July 2025 is UNKNOWN.","The decree itself does not define the application date. The definition quoted here comes from the renovation allowance (Besluit Vlaamse Codex Wonen art. 5.186); the archived Energiebesluit (art. 6.4.1, § 2) uses the same definition for several energy premiums.","Split on 24 December 2026 from lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6; this record states only the appeal against silence of the desk.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e1","e3"],"note":"According to the note of the publisher under art. 4, the present term is in force since 1 July 2025. The decree of 23 May 2025 itself is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6","evidenceIds":["e1"],"note":"Atomic successor: the appeal against silence of the desk."}]}
```

## lk-8dabebc2-248f-4677-99ea-5bae7f1b2b69

- inputSha256: `dca16f9a469815a7be3b0f91e3fd9111f9bf9206e306bd7eecdd6193ec1071db`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-ac52bfad5e28fefa8e518381 (context), flemish-single-desk-premiums-decree-2022-02-04/p-9d167620e95f83a986da6e62 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-e7955457a2ab84643a42f642 (context), flemish-single-desk-premiums-decree-2022-02-04/p-964338148644d1b38ef50ff6 (context), flemish-single-desk-premiums-decree-2022-02-04/p-6f4848c2cc4d55170fd4bb4f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-37b28655a808fcbd443e7d0f (context), flemish-housing-code-government-decree-2021/p-3010681a894f7d09f07470be (context), flemish-housing-code-government-decree-2021/p-0022a405b68319ea46e11655 (cited), flemish-housing-code-government-decree-2021/p-6adef4ee871791f69adbffe5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8dabebc2-248f-4677-99ea-5bae7f1b2b69","kind":"deadline","title":"Flemish single desk for premiums, art. 4, § 2: the applicant gets the calculation overview or a refusal within six months of the application date","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"Binnen [1 zes]1 maanden na de aanvraagdatum wordt het overzicht van de elementen die nuttig zijn voor de berekening van de tegemoetkoming of de premie, vermeld in artikel 1, desgevallend aangevuld met het overzicht van de facturen die in aanmerking worden genomen, of de beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, bezorgd aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt."},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6f4848c2cc4d55170fd4bb4f","quote":"Artikel 1.Conform artikel 12.6.1, § 1 van het Energiedecreet van 8 mei 2009 en artikel 5.75/1, § 1 van de Vlaamse Codex Wonen van 2021 wordt een uniek loket opgericht om de aanvraag, de behandeling, de verwerking en de uitbetaling te faciliteren van de volgende premies of tegemoetkomingen:"},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0022a405b68319ea46e11655","versionId":"1448046","versionStart":"2022-07-01","quote":"1° aanvraagdatum: de datum van de digitale indiening van het aanvraagformulier bij het unieke loket;"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"(1)<BVR 2025-05-23/10, art. 35, 009; Inwerkingtreding : 01-07-2025>"}],"actor":{"text":"The single desk.","evidenceIds":["e1"]},"action":{"text":"Sends the applicant the overview of the elements used to calculate the premium or allowance, with the invoices taken into account where relevant, or the decision to refuse.","evidenceIds":["e1"]},"conditions":[{"text":"The application is for a premium or allowance of the single desk under art. 1.","evidenceIds":["e2"]},{"text":"The message is electronic, or by letter if the applicant expressly asks for that.","evidenceIds":["e1"]},{"text":"For the renovation allowance, the application date is the day on which the application form is filed digitally with the single desk.","evidenceIds":["e3"]}],"timing":[{"text":"Within six months after the application date.","evidenceIds":["e1"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 on the single desk (Belgian Official Gazette of 6 May 2022, no. 2022020665), in the Justel text updated to 20 June 2025. Later changes were not checked.","The applicant is normally the client of the contractor, not the contractor. A construction company is the applicant only for its own building. The contractor supplies the invoices and the certificate of the works that the applicant needs (art. 3).","The six- and ten-month terms in art. 4 come from the Flemish Government decree of 23 May 2025, which is not archived. Whether they also apply to applications from before 1 July 2025 is UNKNOWN.","The decree itself does not define the application date. The definition quoted here comes from the renovation allowance (Besluit Vlaamse Codex Wonen art. 5.186); the archived Energiebesluit (art. 6.4.1, § 2) uses the same definition for several energy premiums.","If the desk stays silent, the applicant can appeal; that is a separate rule of § 3.","Split on 24 December 2026 from lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6; this record states only the term for the overview or the refusal.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e1","e4"],"note":"According to the note of the publisher under art. 4, the present term is in force since 1 July 2025. The decree of 23 May 2025 itself is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6","evidenceIds":["e1"],"note":"Atomic successor: the term for the overview or the refusal."}]}
```

## lk-f63f2b2d-84d3-44ed-933e-ef8fca417844

- inputSha256: `9e3b51a7f7d4c652e1c08c2ff60ad1807a3f9aa8aa088fc8e714463ebdb173a3`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-ac52bfad5e28fefa8e518381 (context), flemish-single-desk-premiums-decree-2022-02-04/p-9d167620e95f83a986da6e62 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-e7955457a2ab84643a42f642 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f63f2b2d-84d3-44ed-933e-ef8fca417844","kind":"obligation","title":"Flemish single desk for premiums, art. 4, § 4, second paragraph: the applicant keeps the proofs of payment for two years after the allowance is paid","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"De aanvrager houdt de betalingsbewijzen gedurende twee jaar na de uitbetaling van de tegemoetkomingen ter beschikking van het unieke loket en legt ze onmiddellijk voor op eenvoudig verzoek van het unieke loket."},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt."}],"actor":{"text":"The applicant.","evidenceIds":["e1"]},"action":{"text":"Keeps the proofs of payment available for the single desk and shows them immediately at its simple request.","evidenceIds":["e1"]},"timing":[{"text":"For two years after payment of the allowance.","evidenceIds":["e1"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 on the single desk (Belgian Official Gazette of 6 May 2022, no. 2022020665), in the Justel text updated to 20 June 2025. Later changes were not checked.","The applicant is normally the client of the contractor, not the contractor. A construction company is the applicant only for its own building. The contractor supplies the invoices and the certificate of the works that the applicant needs (art. 3).","The duty rests on the applicant, not on the contractor. Other laws set how long a company keeps its own invoices.","This paragraph names only the \"tegemoetkomingen\" (allowances). Whether it also covers the energy premiums is UNKNOWN.","Split on 24 December 2026 from lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6; this record states only keeping the proofs of payment.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e2","e3"],"note":"Art. 50 puts the decree into force on 1 July 2022. Art. 4 is not among the exceptions, and the quoted sentences carry no mark of a later change."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6","evidenceIds":["e1"],"note":"Atomic successor: keeping the proofs of payment."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-single-desk-premiums-decree-2022-02-04 p-ac52bfad5e28fefa8e518381 (context by lk-0278c67e-50ae-4705-bddc-3bce656a4326, lk-0d81391b-96f8-4ad0-a5ab-cbafe2471fdb, lk-2e1297a7-414a-498e-b80d-5e9cf9056100, lk-50ded502-5b39-452b-b084-31268d12d1c6, lk-815ee910-ae5e-40dc-aa7d-4e9971d87268, lk-8dabebc2-248f-4677-99ea-5bae7f1b2b69, lk-f63f2b2d-84d3-44ed-933e-ef8fca417844)

```text
Art. 3.De aanvragen, vermeld in artikel 1, kunnen bij het unieke loket worden ingediend vanaf [1 1 september 2025]1. Hiervoor stelt het unieke loket een elektronisch formulier ter beschikking.
De aanvragen, vermeld in artikel 1, bevatten:
1° het digitaal ondertekende en volledig ingevulde aanvraagformulier;
2° een gedetailleerde opsomming van de uitgevoerde werkzaamheden;
3° een kopie van de facturen die betrekking hebben op de in aanmerking komende investeringskosten;
4° een attest van de aannemer over de uitgevoerde werkzaamheden;
5° het huurcontract met een woonmaatschappij, vermeld in artikel 4.36 van de Vlaamse Codex Wonen van 2021, als de verhuurder, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, de aanvraag indient;
6° in voorkomend geval, het attest, vermeld in artikel 5.189, § 2, eerste lid, 6°, a) van het Besluit Vlaamse Codex Wonen van 2021;
7° alle bewijsstukken die opgelegd zijn door de Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid;
8° in voorkomend geval, de meest recente attesten van de werkgever, die de noodzakelijke gegevens bevatten op basis waarvan het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten uit het buitenland of verworven bij een Europese of internationale instelling kunnen worden vastgesteld, als de aanvrager een ambtenaar van de Europese Unie of een andere internationale organisatie is;
9° in voorkomend geval, het meest recente buitenlandse aanslagbiljet waaruit het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten kunnen worden vastgesteld, als de aanvrager in het buitenland werkt.
De aanvrager legt op eenvoudig verzoek van het unieke loket een kopie van de goedgekeurde plannen en de stedenbouwkundige vergunning, die dateren van voor de aanvang van de werkzaamheden, voor aan het unieke loket.
De aanvrager legt op eenvoudig verzoek van het unieke loket de originelen van de documenten, vermeld in het eerste lid, punt 3° tot en met 9°, voor.
De aanvrager legt op eenvoudig verzoek van het unieke loket aanvullende bewijsstukken voor om de uitvoering van de werkzaamheden te staven en de voorwaarden van de tegemoetkoming na te gaan.
Het elektronisch formulier, vermeld in het eerste lid, alsook iedere wijziging aan het elektronisch formulier en in voorkomend geval de bijbehorende attesten die moeten worden gebruikt om de premies en de tegemoetkomingen, vermeld in artikel 1, te verkrijgen, worden ter goedkeuring voorgelegd aan het agentschap en het VEKA.
----------
(1)<BVR 2025-05-23/10, art. 34, 009; Inwerkingtreding : 01-07-2025>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-9d167620e95f83a986da6e62 (cited by lk-0278c67e-50ae-4705-bddc-3bce656a4326, lk-0d81391b-96f8-4ad0-a5ab-cbafe2471fdb, lk-2e1297a7-414a-498e-b80d-5e9cf9056100, lk-50ded502-5b39-452b-b084-31268d12d1c6, lk-815ee910-ae5e-40dc-aa7d-4e9971d87268, lk-8dabebc2-248f-4677-99ea-5bae7f1b2b69, lk-f63f2b2d-84d3-44ed-933e-ef8fca417844)

```text
Art. 4.§ 1. Het unieke loket bezorgt de aanvrager binnen een maand na de ontvangst van de aanvraag een ontvangstmelding met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, met vermelding van het verdere verloop van de procedure.
§ 2. Binnen [1 zes]1 maanden na de aanvraagdatum wordt het overzicht van de elementen die nuttig zijn voor de berekening van de tegemoetkoming of de premie, vermeld in artikel 1, desgevallend aangevuld met het overzicht van de facturen die in aanmerking worden genomen, of de beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, bezorgd aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt.
§ 3. Als de aanvrager het niet eens is met het overzicht, vermeld in paragraaf 2, kan die binnen een maand na de ontvangst ervan met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld, beroep instellen. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de beslissing in beroep overgemaakt aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
De aanvrager kan een beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, betwisten door binnen een maand na de ontvangst ervan beroep in te stellen bij het unieke loket, met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de weigering bevestigd, of worden de aangepaste berekeningselementen aan de aanvrager bezorgd via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
Als de aanvrager binnen [1 zes]1 maanden na de aanvraagdatum noch een beslissing tot weigering, noch het overzicht, vermeld in paragraaf 2, heeft ontvangen, kan de aanvrager binnen een maand, na deze termijn van [1 zes]1 maanden beroep aantekenen bij het unieke loket tegen het stilzitten met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de aanvraag geweigerd, of worden de berekeningselementen aan de aanvrager bezorgd. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
§ 4. Het unieke loket bezorgt de definitieve beslissing tot het verlenen van de tegemoetkoming aan de aanvrager met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, en betaalt de tegemoetkoming uit binnen [1 tien]1 maanden na de aanvraagdatum. De tegemoetkoming wordt uitbetaald aan de aanvrager.
De aanvrager houdt de betalingsbewijzen gedurende twee jaar na de uitbetaling van de tegemoetkomingen ter beschikking van het unieke loket en legt ze onmiddellijk voor op eenvoudig verzoek van het unieke loket.
§ 5. [1 ...]1.
----------
(1)<BVR 2025-05-23/10, art. 35, 009; Inwerkingtreding : 01-07-2025>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e7955457a2ab84643a42f642 (context by lk-0278c67e-50ae-4705-bddc-3bce656a4326, lk-0d81391b-96f8-4ad0-a5ab-cbafe2471fdb, lk-2e1297a7-414a-498e-b80d-5e9cf9056100, lk-50ded502-5b39-452b-b084-31268d12d1c6, lk-815ee910-ae5e-40dc-aa7d-4e9971d87268, lk-8dabebc2-248f-4677-99ea-5bae7f1b2b69, lk-f63f2b2d-84d3-44ed-933e-ef8fca417844)

```text
Art. 5. Binnen het unieke loket worden alle redelijke maatregelen genomen om ervoor te zorgen dat de persoonsgegevens juist zijn en indien nodig geactualiseerd worden. Onjuiste persoonsgegevens worden onmiddellijk gewist of verbeterd.
De verwerking van de persoonsgegevens binnen het unieke loket is noodzakelijk voor de behandeling, verwerking en uitbetaling van de premies of tegemoetkomingen vermeld in artikel 1.
Afdeling 3. [1Vergoeding voor de personeelsinzet door de werkmaatschappij]1
----------
(1)<Ingevoegd bij BVR 2024-05-03/42, art. 105, 008; Inwerkingtreding : 05-07-2024>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-5dee4fb58c51edc71683b352 (context by lk-0278c67e-50ae-4705-bddc-3bce656a4326, lk-0d81391b-96f8-4ad0-a5ab-cbafe2471fdb, lk-50ded502-5b39-452b-b084-31268d12d1c6, lk-5572140c-b222-44ef-94a8-91695ede766a, lk-f63f2b2d-84d3-44ed-933e-ef8fca417844)

```text
Art. 49. Artikel 48 van dit besluit wordt opgeheven.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e8e046a2d64c8cee7989f67d (cited by lk-0278c67e-50ae-4705-bddc-3bce656a4326, lk-0d81391b-96f8-4ad0-a5ab-cbafe2471fdb, lk-50ded502-5b39-452b-b084-31268d12d1c6, lk-5572140c-b222-44ef-94a8-91695ede766a, lk-f63f2b2d-84d3-44ed-933e-ef8fca417844)

```text
Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:
1° het decreet van 19 november 2021 tot wijziging van het Energiedecreet van 8 mei 2009 en de Vlaamse Codex Wonen van 2021;
2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt.
(NOTA : Inwerkingtreding van artikel 37 ; 38 ; 39 ; 40 ; 41 ; 42 ; 49 vastgesteld op 01-07-2022 door MB 2022-06-28/02, art. 10)
```

### flemish-single-desk-premiums-decree-2022-02-04 p-fc021088388a47010cf84a45 (context by lk-0278c67e-50ae-4705-bddc-3bce656a4326, lk-0d81391b-96f8-4ad0-a5ab-cbafe2471fdb, lk-50ded502-5b39-452b-b084-31268d12d1c6, lk-5572140c-b222-44ef-94a8-91695ede766a, lk-f63f2b2d-84d3-44ed-933e-ef8fca417844)

```text
Art. 51. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid, zijn ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6f4848c2cc4d55170fd4bb4f (cited by lk-2e1297a7-414a-498e-b80d-5e9cf9056100, lk-50ded502-5b39-452b-b084-31268d12d1c6, lk-8dabebc2-248f-4677-99ea-5bae7f1b2b69)

```text
Artikel 1.Conform artikel 12.6.1, § 1 van het Energiedecreet van 8 mei 2009 en artikel 5.75/1, § 1 van de Vlaamse Codex Wonen van 2021 wordt een uniek loket opgericht om de aanvraag, de behandeling, de verwerking en de uitbetaling te faciliteren van de volgende premies of tegemoetkomingen:
1° de tegemoetkoming, vermeld in Boek 5, Deel 5, Titel 3, hoofdstuk 1 van het besluit Vlaamse Codex Wonen van 2021;
2°[1 de premies, vermeld in artikel 6.4.1/6, &#1031; 1, van het Energiebesluit van 19 november 2010.]1.
----------
(1)<BVR 2023-06-16/13, art. 109, 006; Inwerkingtreding : 07-09-2023>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-37b28655a808fcbd443e7d0f (cited by lk-2e1297a7-414a-498e-b80d-5e9cf9056100, lk-50ded502-5b39-452b-b084-31268d12d1c6, lk-8dabebc2-248f-4677-99ea-5bae7f1b2b69)

```text
Art. 2.Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid [1 Wonen in Vlaanderen dat is opgericht bij het besluit van de Vlaamse Regering van 16 december 2005 tot oprichting van het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen in Vlaanderen]1, hierna agentschap genoemd, wordt conform artikel 12.6.1, § 2, eerste lid van het Energiedecreet en artikel 5.75/1, § 2 van de Vlaamse Codex Wonen van 2021, belast met de behandeling en verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.
[2 Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Vlaams Energie- en Klimaatagentschap, dat is opgericht bij titel II van het Energiebesluit van 19 november 2010, hierna het VEKA genoemd, wordt conform artikel 12.6.1, § 2, eerste lid van het Energiedecreet van 8 mei 2009 en artikel 5.75/1, § 2 van de Vlaamse Codex Wonen van 2021, belast met de behandeling en verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.]2
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan mee in voor de behandeling en de verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan in voor de uitbetaling van de tegemoetkomingen en de premies, vermeld in artikel 1, in het kader van het unieke loket.
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij vorderen de onterecht uitbetaalde tegemoetkomingen en premies, vermeld in artikel 1, terug.
Als uitgekeerde tegemoetkomingen of premies worden teruggevorderd, gelden de volgende specifieke regelingen:
1° de teruggevorderde tegemoetkomingen waarvoor een vergoeding is toegekend conform artikel 5.192 van het Besluit Vlaamse Codex Wonen van 2021, worden met toepassing van artikel 5.2 van de Vlaamse Codex Wonen van 2021 toegewezen aan het Fonds voor de Huisvesting;
2° de teruggevorderde premies waarvoor een vergoeding is toegekend conform artikel 6.4.1/12 van het Energiebesluit van 19 november 2010, worden met toepassing van artikel 3.2.1, § 2, 2° van het Energiedecreet van 8 mei 2009 toegewezen aan het Energiefonds;
3° de teruggevorderde premies of tegemoetkomingen waarvoor geen vergoeding is toegekend conform punt 1° of 2°, worden toegewezen aan de elektriciteitsdistributienetbeheerder die is aangewezen voor het geografisch gebied waar het gebouw waarvoor de teruggevorderde premie of tegemoetkoming is uitgekeerd, ligt.
Als er voor een premie of tegemoetkoming een samenloop is tussen meerdere vergoedingen als vermeld in artikel 5.192 van het Besluit Vlaamse Codex Wonen van 2021 en artikel 6.4.1/12 van het Energiebesluit van 19 november 2010, wordt de teruggevorderde premie of tegemoetkoming, in afwijking van het vijfde lid, naar verhouding toegewezen aan het Fonds voor de Huisvesting, het Energiefonds, en de elektriciteitsdistributienetbeheerder, overeenkomstig het aandeel in de financiering ervan.
Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Vlaams Energie- en Klimaatagentschap, dat is opgericht bij het besluit van de Vlaamse regering van 19 november 2010, [2 ...]2 genoemd, wordt, conform artikel 13.1.1 van het Energiedecreet, belast met de controle op de taken uitgevoerd door de elektriciteitsdistributienetbeheerders of hun werkmaatschappij.
De verdeling van de taken, vermeld in dit artikel, tussen het agentschap en de elektriciteitsdistributienetbeheerders of hun werkmaatschappij en het VEKA, binnen het unieke loket, wordt verder gedetailleerd vastgelegd in een samenwerkingsovereenkomst.
----------
(1)<BVR 2023-12-08/12, art. 33, 004; Inwerkingtreding : 08-01-2024>
(2)<BVR 2024-05-03/42, art. 104, 008; Inwerkingtreding : 05-07-2024>
Afdeling 2. - Procedure voor aanvragen ingediend via het unieke loket
```

### flemish-housing-code-government-decree-2021 p-3010681a894f7d09f07470be (context by lk-2e1297a7-414a-498e-b80d-5e9cf9056100, lk-815ee910-ae5e-40dc-aa7d-4e9971d87268, lk-8dabebc2-248f-4677-99ea-5bae7f1b2b69)

```text
Bouwtechnische en conceptuele richtlijnen voor de realisatie en instandhouding van sociale woningen en voor de infrastructuuraanleg voor sociale woonprojecten als vermeld in artikel 4.3
```

### flemish-housing-code-government-decree-2021 p-0022a405b68319ea46e11655 (cited by lk-2e1297a7-414a-498e-b80d-5e9cf9056100, lk-815ee910-ae5e-40dc-aa7d-4e9971d87268, lk-8dabebc2-248f-4677-99ea-5bae7f1b2b69)

```text
In dit hoofdstuk wordt verstaan onder:
1° aanvraagdatum: de datum van de digitale indiening van het aanvraagformulier bij het unieke loket;
2° aanvrager:
a) de particulier, houder van het zakelijk recht van de premiewoning, die de aanvraag indient in naam van de bewoner;
b) de verhuurder, vermeld in punt 8° ;
3° bewoner: de particulier, houder van het zakelijk recht over de premiewoning, die de premiewoning op de aanvraagdatum volgens het bevolkingsregister als hoofdverblijfplaats bewoont;
4° gemeenschappelijke delen: de delen van een appartementsgebouw die niet tot het privatieve gedeelte van de premiewoning behoren;
5° het unieke loket: het unieke loket dat is opgericht bij het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021;
6° inkomen: de som van de volgende inkomsten die ontvangen zijn in het jaar waarop het laatst beschikbare aanslagbiljet betrekking heeft:
a) het gezamenlijk belastbaar inkomen en de afzonderlijke belastbare inkomsten;
b) het leefloon;
c) de inkomensvervangende tegemoetkoming aan personen met een handicap;
d) de beroepsinkomsten uit het buitenland die van belasting vrijgesteld zijn, of de beroepsinkomsten die verworven zijn bij een Europese of internationale instelling en die van belasting vrijgesteld zijn;
7° persoon ten laste:
a) het kind dat bij de bewoner gedomicilieerd is en dat minderjarig is of dat recht geeft op gezinsbijslagen;
b) het kind van de bewoner dat niet gedomicilieerd is bij de bewoner, maar op regelmatige basis bij de bewoner verblijft en dat minderjarig is of dat recht geeft op gezinsbijslagen;
c) de persoon die beschouwd wordt als ernstig gehandicapt, of die beschouwd werd als ernstig gehandicapt op het ogenblik van oppensioenstelling;
8° verhuurder: de meerderjarige particulier of vennootschap die de premiewoning op de aanvraagdatum voor de duur van minstens negen jaar verhuurt aan een woonmaatschappij met het oog op de onderverhuring ervan.
Voor de bepaling van het gezamenlijk belastbaar inkomen, vermeld in het eerste lid, 6°, wordt rekening gehouden met de reële eigen beroepsinkomsten.
Om als persoon ten laste als vermeld in het eerste lid, 7°, c), te worden beschouwd, gelden dezelfde voorwaarden als de voorwaarden die bepaald zijn ter uitvoering van artikel 6.1, eerste lid, 4°, c).
```

### flemish-housing-code-government-decree-2021 p-6adef4ee871791f69adbffe5 (context by lk-2e1297a7-414a-498e-b80d-5e9cf9056100, lk-815ee910-ae5e-40dc-aa7d-4e9971d87268, lk-8dabebc2-248f-4677-99ea-5bae7f1b2b69)

```text
Als een persoon ten laste als vermeld in het eerste lid, 7°, a) of b), ook een persoon ten laste is als vermeld in het eerste lid, 7°, c), telt die persoon voor twee personen ten laste.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-964338148644d1b38ef50ff6 (context by lk-50ded502-5b39-452b-b084-31268d12d1c6, lk-8dabebc2-248f-4677-99ea-5bae7f1b2b69)

```text
Tekst
Hoofdstuk 1. - Oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies
Afdeling 1. - Oprichting uniek loket
```

### flemish-single-desk-premiums-decree-2022-02-04 p-c4f54c41d235926833206d26 (context by lk-5572140c-b222-44ef-94a8-91695ede766a)

```text
Art. 45. Tot en met 30 juni 2023 worden de erkende sociale verhuurkantoren die nog niet zijn omgevormd tot woonmaatschappijen, voor de toepassing van boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021 en artikel 35 van dit besluit gelijkgesteld met woonmaatschappijen.
Tot en met 30 juni 2023 worden de erkende sociale huisvestingsmaatschappijen die nog niet zijn omgevormd tot woonmaatschappijen, voor de toepassing van artikel 6.4.1/6, § 6 van het Energiebesluit van 19 november 2010, gelijkgesteld met woonmaatschappijen.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-1697e59ffd9b2af88223e8f9 (cited by lk-5572140c-b222-44ef-94a8-91695ede766a)

```text
Art. 46. Met behoud van toepassing van artikel 12.3.7 en 12.3.27 van het Energiebesluit van 19 november 2010 blijven artikel 6.4.1 tot en met 6.4.1/9 van het Energiebesluit van 19 november 2010, in de lezing voorafgaand aan het vervangen of wijzigen ervan bij artikel 6 tot en met 23 van dit besluit, van toepassing op de premies die bij de elektriciteitsdistributienetbeheerders zijn aangevraagd vóór 1 juli 2022.
Investeringen waarvoor door de elektriciteitsdistributienetbeheerder een premie werd toegekend volgens de bepalingen van artikel 6.4.1 tot en met 6.4.1/9 en artikel 12.3.7 van het Energiebesluit van 19 november 2010, in de lezing voorafgaand aan het vervangen of wijzigen ervan bij artikel 6 tot en met 23 van dit besluit, komen niet in aanmerking voor een premie volgens artikel 6.4.1 tot en met 6.4.1/9 en artikel 12.3.7 van het Energiebesluit van 19 november 2010 zoals gewijzigd bij hoofdstuk 2 van dit besluit, noch voor een tegemoetkoming volgens Boek 5, Deel 5, Titel 3, hoofdstuk 1 van het Besluit Vlaamse Codex Wonen van 2021, zoals gewijzigd volgens hoofdstuk 3 van dit besluit.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e0426e206c5b8e46200ec9d7 (context by lk-5572140c-b222-44ef-94a8-91695ede766a)

```text
Art. 47. De bepalingen van boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht op 30 juni 2022, blijven van toepassing op de aanvragen tot tegemoetkoming die conform de vermelde bepalingen zijn aangevraagd vóór 1 juli 2022.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-470e225771e99474dc5ffa15 (context by lk-683f8345-7219-4faf-9907-2b8b9d22f592)

```text
Article 1er. Le présent arrêté s'applique à Bruxelles Economie et Emploi du Service public régional de Bruxelles, chargé de l'exécution des compétences relatives à l'économie, visée par l'article 6, § 1er, VI, tels que modifié à ce jour.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6c8fe7553485afb497c37a37 (cited by lk-683f8345-7219-4faf-9907-2b8b9d22f592)

```text
Art. 2. Pour l'application du présent arrêté, l'on entend par :
1° " le Directeur général " : le Directeur général de Bruxelles Economie et Emploi du Service public régional de Bruxelles ;
2° " l'ordonnance du 3 mai 2018 " : l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique ;
3° " l'arrêté du 25 mars 1999 " : l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 25 mars 1999 relatif aux délégations de signature en matières financières accordées aux fonctionnaires généraux du Ministère de la Région de Bruxelles-Capitale ;
4° " l'arrêté du 14 février 2019 " : l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 14 février 2019 relatif à l'indemnisation forfaitaire des commerces impactés par un chantier en voirie publique.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-2ab4bbef3a0bc34d9536efa4 (cited by lk-683f8345-7219-4faf-9907-2b8b9d22f592)

```text
Art. 3. Pour la décision d'octroi ou de refus des aides en exécution et en application des articles 84 à 86 l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-757c592bf15353b75c1f9f09 (context by lk-683f8345-7219-4faf-9907-2b8b9d22f592)

```text
Art. 4. Pour l'engagement et la liquidation des crédits affectés à l'exécution et à l'application des articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-38e1f34dccaab145f18c3283 (cited by lk-683f8345-7219-4faf-9907-2b8b9d22f592)

```text
Art. 5. Pour les refus de demandes en obtention ou en liquidation des aides motivés par leur irrecevabilité ou non-fondé en vertu des articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1d1b5280e369e0b2e0b13704 (context by lk-683f8345-7219-4faf-9907-2b8b9d22f592)

```text
Art. 6. Pour la confirmation des infractions ainsi que pour la détermination des modalités de contrôle et les conditions de restitutions des aides visées par les articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
On entend par confirmation de l'infraction, la décision du Directeur général par laquelle l'existence d'une infraction est reconnue.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-246b6f50028dbb9fcf406175 (context by lk-683f8345-7219-4faf-9907-2b8b9d22f592)

```text
Art. 83. De administratieve boete dient te worden betaald binnen een termijn van twee maanden, te tellen vanaf de mededeling van de beslissing van de sanctionerend ambtenaar of van de in kracht van gewijsde gegane beslissing van de burgerlijke rechtbank.
BOEK VIII. - VERGOEDING AAN DE HANDELAARS
Recht op schadevergoeding
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-3ae87e5cc3a63808568a17ee (cited by lk-683f8345-7219-4faf-9907-2b8b9d22f592)

```text
Art. 84. § 1. Binnen de limieten van de beschikbare budgettaire kredieten, kan de Regering een forfaitaire schadevergoeding toekennen aan de handelszaken die gelegen zijn binnen het terrein of die gelegen zijn aan het terrein van een werffase van niveau 2, gedefinieerd in artikel 85.
Met " handelszaak " wordt elke onderneming bedoeld die, op het moment van de aanvraag, minder dan tien voltijdse werknemers in dienst heeft met uitzondering van de uitzendkrachten en de studenten, en waarvan het jaarlijkse omzetcijfer of de jaarlijkse financiële balans twee miljoen euro niet overschrijdt.
De overheidsbedrijven, de ondernemingen die opdrachten van algemeen belang vervullen, de ondernemingen waarvan het sociaal oogmerk geen economisch en commercieel karakter heeft en de ondernemingen waarvan de overheidsfinanciering het vastgestelde percentage door de overheid overschrijdt, zijn geen handelszaken in de zin van huidig boek.
De handelszaken hebben als hoofdactiviteit de directe verkoop van producten of het aanbieden van diensten aan consumenten of aan kleine gebruikers, waarbij een direct en persoonlijk contact met de klanten plaatsvindt, in normale omstandigheden, binnen een gebouw.
De Regering kan de sectoren vaststellen die uitgesloten zijn van een forfaitaire schadevergoeding.
§ 2. De Regering bepaalt het bedrag van de forfaitaire schadevergoeding, in verhouding tot het aantal voltijdse werknemers, met de uitzondering van uitzendkrachten en studenten die in dienst zijn van de handelszaak.
§ 3. De Regering bepaalt de procedure en de termijnen voor het indienen van dossiers tot aanvraag van een forfaitaire schadevergoeding, en voor de uitbetaling van de forfaitaire schadevergoeding.
§ 4. Artikel 9 is niet van toepassing op huidig boek.
§ 5. De handelszaken kunnen, voor eenzelfde werf, een nieuwe aanvraag indienen honderdtachtig dagen na ontvangstdatum van hun voorgaande aanvraag tot schadevergoeding.
Niveaus van overlast
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2e84ba9eb92ad5172f43d09f (context by lk-683f8345-7219-4faf-9907-2b8b9d22f592)

```text
Art. 85. De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting van de circulatie onderbreken gedurende minstens vijftien opeenvolgende kalenderdagen zijn werven van niveau 1 voor de betreffende fase(s).
De gecoördineerde werven met minstens een fase die het autoverkeer of het verkeer van het openbaar vervoer in minstens een rijrichting onderbreken gedurende minstens negenentwintig opeenvolgende kalenderdagen zijn werven van niveau 2 voor de betreffende fase(s).
De uitvoeringsvergunning van de werf of de gewijzigde vergunning preciseert, in voorkomende gevallen, welke fase(s) van de werf behoort (behoren) tot één van de categorieën, beschreven in de voorgaande leden.
Controle en restitutie van de vergoeding
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1bf95df9c7645498b0f1d041 (context by lk-683f8345-7219-4faf-9907-2b8b9d22f592)

```text
Art. 7. Pour l'exécution de la restitution des aides visées à l'article 6, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signature est accordée au Directeur général, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-61e0b2fe9401e92b4d4c3984 (cited by lk-683f8345-7219-4faf-9907-2b8b9d22f592)

```text
Art. 8. Les délégations accordées par le présent arrêté au Directeur général sont également accordées à l'agent chargé de la suppléance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'empêchement, et ce, conformément aux dispositions de l'article 7 de l'arrêté du 25 mars 1999.
En cas d'absence temporaire ou d'empêchement, l'agent concerné indique au-dessus de la mention de son grade et de sa signature, la formule " pour le Directeur général, absent ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1b75a4eea255ee87f4f2f51e (cited by lk-683f8345-7219-4faf-9907-2b8b9d22f592)

```text
Art. 9. Lorsque le Directeur général utilise les compétences déléguées par le présent arrêté, il fait précéder la mention de son grade et sa signature de la formule " Au nom du Ministre ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1df1cf17a6d90d8a1cdb4b28 (cited by lk-683f8345-7219-4faf-9907-2b8b9d22f592)

```text
Art. 10. Les compétences déléguées par le présent arrêté le sont également à tous les chefs hiérarchiques du Directeur général.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-0751ae05edb8f84ad187c0db (cited by lk-683f8345-7219-4faf-9907-2b8b9d22f592)

```text
Art. 11. Le Directeur général peut déléguer tout ou partie des compétences qui lui ont été déléguées par le présent arrêté, et ce, conformément aux dispositions de l'arrêté du 25 mars 1999.
La délégation a lieu par le biais d'un acte écrit que le Directeur général communique sans délai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et à la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-fe2aa46caee05496187bbdf7 (cited by lk-683f8345-7219-4faf-9907-2b8b9d22f592)

```text
Art. 12. Les compétences déléguées visées par le présent arrêté sont accordées sous réserve du droit d'évocation du Ministre ayant l'Economie dans ses attributions.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-e8f1d06b6d9570c3fbbf0afa (context by lk-683f8345-7219-4faf-9907-2b8b9d22f592)

```text
Art. 13. Le présent arrêté est communiqué au Ministre ayant les Finances et le Budget dans ses attributions, ainsi qu'au Ministre ayant la Fonction publique dans ses attributions, et à la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-c6ee3ae67817e82cdcc296f0 (cited by lk-683f8345-7219-4faf-9907-2b8b9d22f592)

```text
Art. 14. Le présent arrêté entre en vigueur le 4 avril 2019.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6a99fa788cb4d2418dfb6fcd (context by lk-683f8345-7219-4faf-9907-2b8b9d22f592)

```text
Signatures
Bruxelles, le 4 avril 2019.
Le Ministre du Gouvernement de la Région de Bruxelles-Capitale chargé de l'Economie,
D. GOSUIN
```

