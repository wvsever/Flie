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
  "seconds": 14.0,
  "detail": "run by the remote factory executor at 4e610ab0d730311df95b43b4a14a86bf54081146"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at 4e610ab0d730311df95b43b4a14a86bf54081146"
 }
]
```

## lk-0d8c6b51-09f7-482a-a25d-91b728be43f0

- inputSha256: `28d9b54ce4f03f7ecd968b421a74a71b54ef704f104c74ef80f5477beb9731c0`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-c06938d32ff8b3cbfe6790e3 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-f16021452b9061c6423efdf5 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-8bd8a4a0eb6c2ae3d6b1a350 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0d8c6b51-09f7-482a-a25d-91b728be43f0","kind":"prohibition","title":"Asbestos simple-handling art. VI.4-21: no workers placed at the undertaking's disposal","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e9","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f16021452b9061c6423efdf5","quote":"geen beroep doen op ter beschikking gestelde werknemers, voor het uitvoeren van sloop- of verwijderingswerkzaamheden;"},{"id":"e17","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e21","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f16021452b9061c6423efdf5","quote":"Om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen, voldoet de onderneming aan de volgende voorwaarden:"},{"id":"e22","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"}],"actor":{"text":"Undertaking authorised for simple handling under art. VI.4-21.","evidenceIds":["e21"]},"action":{"text":"Must not use workers placed at its disposal for demolition or removal.","evidenceIds":["e9"]},"timing":[{"text":"Amending decree enters into force 22 December 2025.","evidenceIds":["e17"]}],"limitations":["Amending decree of 19 December 2025; later amendments and current applicability not independently established. Some citations are fragments due to extraction encoding.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-370dc726-e0bf-4284-b1b0-f8cf59f32248","evidenceIds":["e21","e9","e17"],"note":"Independently applicable research claim retaining original version-bound evidence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e22"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VI.4-21, Art. 64."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0f6a8227-3231-4f3e-8d5e-959d2fdbc539

- inputSha256: `d2ae05ac2defb7466e68d7eea04cf407a07bb11d395fcddba1c55144263126fa`
- dependencyDigests: `{}`
- passages: civil-code-1804-contracts-part/p-1855ebf89754737472468b26 (context), civil-code-1804-contracts-part/p-f530f270fbf81ae28f257e3b (cited), civil-code-1804-contracts-part/p-47892035ea1b77ca16f1c3a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0f6a8227-3231-4f3e-8d5e-959d2fdbc539","kind":"obligation","title":"Commercial guarantee to a consumer (old Civil Code art. 1649septies): a commercial guarantee binds the guarantor on the terms of the guarantee statement and of related advertising available at or before conclusion (the advertising prevails if more favourable unless corrected beforehand); the statement is given on a durable medium at the latest at delivery, in clear and understandable wording and in a language the consumer understands, and states that the legal free remedies against the seller are unaffected, the guarantor's name and address, the claim procedure, the goods covered and the terms; failing this the guarantee still binds","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-1804-contracts-part","passageId":"p-f530f270fbf81ae28f257e3b","quote":"le garantie is bindend voor de garant onder de voorwaarden in het commerci�le garantiebewijs en in de daarmee samenhangende reclame die beschikbaar was ten tijde van of v"},{"id":"e2","sourceId":"civil-code-1804-contracts-part","passageId":"p-f530f270fbf81ae28f257e3b","quote":"Indien de voorwaarden in het commerci�le garantiebewijs voor de consument minder gunstig zijn dan de voorwaarden in de desbetreffende reclame, is de commerci�le garantie bindend onder de voorwaarden die staan in de reclame betreffende de commerci�le garantie, tenzij die reclame voor de sluiting van de overeenkomst werd gecorrigeerd op dezelfde of vergelijkbare wijze waarop de reclame eerder was gemaakt."},{"id":"e3","sourceId":"civil-code-1804-contracts-part","passageId":"p-f530f270fbf81ae28f257e3b","quote":"le garantiebewijs wordt aan de consument verstrekt op een duurzame gegevensdrager, uiterlijk op het tijdstip van de levering van het consumptiegoed. Het commerci�le garantiebewijs wordt in duidelijke en begrijpelijke taal opgesteld en in een taal die de consument begrijpt."},{"id":"e4","sourceId":"civil-code-1804-contracts-part","passageId":"p-f530f270fbf81ae28f257e3b","quote":"een duidelijke verklaring dat de consument bij wet recht heeft op kosteloze remedies van de verkoper in geval van een conformiteitsgebrek van het consumptiegoed en dat die remedies niet worden aangetast door de commerci"},{"id":"e5","sourceId":"civil-code-1804-contracts-part","passageId":"p-f530f270fbf81ae28f257e3b","quote":"de naam en het adres van de garant;"},{"id":"e6","sourceId":"civil-code-1804-contracts-part","passageId":"p-f530f270fbf81ae28f257e3b","quote":"de procedure die de consument moet volgen om de uitvoering van de commerci"},{"id":"e7","sourceId":"civil-code-1804-contracts-part","passageId":"p-f530f270fbf81ae28f257e3b","quote":"de aanduiding van het onder de commerci"},{"id":"e8","sourceId":"civil-code-1804-contracts-part","passageId":"p-f530f270fbf81ae28f257e3b","quote":"le garantievoorwaarden."},{"id":"e9","sourceId":"civil-code-1804-contracts-part","passageId":"p-f530f270fbf81ae28f257e3b","quote":"Niet-naleving van paragraaf 2 heeft geen invloed op de bindende aard van de commerci�le garantie voor de garant."},{"id":"e10","sourceId":"civil-code-1804-contracts-part","passageId":"p-f530f270fbf81ae28f257e3b","quote":"<W 2022-03-20/05, art. 8, 028; Inwerkingtreding : 01-06-2022>"}],"actor":{"text":"A guarantor (for example a seller or producer) that gives a consumer a commercial guarantee on consumer goods.","evidenceIds":["e1"]},"action":{"text":"Is bound by the guarantee and gives the consumer a guarantee statement on a durable medium, at the latest at delivery, drawn up in clear and understandable wording and in a language the consumer understands.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The statement contains: a clear declaration that the consumer has legal free remedies against the seller for a lack of conformity that the guarantee does not affect; the guarantor's name and address; the procedure to claim under the guarantee; the goods covered; and the guarantee terms.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"If the statement is less favourable than the related advertising, the guarantee binds on the advertised terms unless the advertising was corrected before conclusion in the same or a comparable way.","evidenceIds":["e2"]}],"exceptions":[{"text":"Failure to meet the statement requirements does not affect the binding nature of the guarantee.","evidenceIds":["e9"]}],"timing":[{"text":"The statement is provided at the latest when the goods are delivered.","evidenceIds":["e3"]}],"limitations":["Research package rq-064c9ee04cd4d6148ef1a9cf19f22242 (civil-code-1804-contracts-part). Assigned passage p-f530f270fbf81ae28f257e3b.","Source: old Civil Code, Book III titles VI to XIII (civil-code-1804-contracts-part), Justel consolidated Dutch text as archived (header: text updated to 28 May 2024). The extracted text replaces accented characters and the section sign with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text; force on 9 December 2026 and later amendments were not verified.","Book 7 of the Civil Code (Act of 22 July 2026, art. 45, passage p-231f8eb57d4d9d76bf27b425 of civil-code-book-7-act-2026) repeals, among others, arts. 1605 to 1649 and 1649bis to 1649octies of the old Civil Code, with general commencement on 1 September 2027 (art. 50, p-a1b1b703e0b194d9db44abbe; published on 23 September 2026) and a transitional rule in its art. 49 (see lk-3ef73eaf-5cc4-45f1-b5ec-2e5e8e41d568). Under art. 49 of that Act (p-9b050d20d4c883a5b70e6267), unless the parties agree otherwise, the previous rules keep applying to the future effects of legal acts and facts from before its entry into force and to later acts and facts concerning an obligation that arose from them; the project cites by the date the contract was concluded (D-3d147970-9957-4d08-84c1-506cae6512f2). Art. 1649septies is not among the articles that Act amends before the repeal (its arts. 14 and 15 amend arts. 1649quater and 1649quinquies).","Successor rule: from 1 September 2027 the commercial guarantee is governed by Civil Code Book 7, arts. 7.2.63 to 7.2.67: art. 7.2.67 (certificate contents) is stated in lk-c2ebf3c4-7a89-4765-aa5d-9f624fea63d3; arts. 7.2.63 (definition), 7.2.64 (binding on the terms of the certificate and related advertising), 7.2.65 (the more favourable advertising prevails unless corrected) and 7.2.66 (durable medium at the latest at delivery, clear wording) were read on 10 December 2026 and are not claimed in a proposition. Art. 7.2.66 asks for a language understandable to the average consumer, where this article says a language the consumer understands. Contracts concluded before that date stay under this article as the transitional rule above says.","Several quotes are cut at replacement characters (the word 'commerciële'); read the original for the full wording. The producer's durability guarantee sentence of § 1 is not claimed here.","For Flie: if a company gives private customers its own guarantee on supplied goods, an office template for the guarantee statement could carry the five listed items; Flie must not draft guarantee terms or decide that a statement complies.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-06-01","evidenceIds":["e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1649septies. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0fe7b2c4-a28c-41d9-9184-c88e037142fa

- inputSha256: `d12193cb862e5861abceaca560820fe42889cf7e65e0814637bf3a6f2e0d0509`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-b12e968de7823b910b833661 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-e64752d0d4feb172021e1518 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-a43792f916423326cfcca3d4 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-c06938d32ff8b3cbfe6790e3 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-f16021452b9061c6423efdf5 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-8bd8a4a0eb6c2ae3d6b1a350 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0fe7b2c4-a28c-41d9-9184-c88e037142fa","kind":"obligation","title":"Asbestos recognition art. VI.4-4: subcontractor recognition condition","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e8","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-e64752d0d4feb172021e1518","quote":"indien de erkende onderneming een beroep doet op onderaanneming, moeten alle onderaannemers eveneens erkende ondernemingen zijn;"},{"id":"e17","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e20","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-e64752d0d4feb172021e1518","quote":"Om erkend te worden, voldoet de aanvrager aan de volgende voorwaarden"},{"id":"e24","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f16021452b9061c6423efdf5","quote":"indien de op de lijst opgenomen of erkende onderneming een beroep doet op onderaanneming, moeten de onderaannemers eveneens op de lijst opgenomen zijn of erkend zijn;"},{"id":"e25","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"}],"actor":{"text":"Recognised asbestos-removal undertaking using subcontractors.","evidenceIds":["e20","e8"]},"action":{"text":"Article VI.4-4, 11° requires all subcontractors to be recognised as a condition of recognition; the relationship to the distinct simple-handling regime remains unresolved.","evidenceIds":["e8"]},"conditions":[{"text":"The relationship between art. VI.4-4, 11° (recognition condition) and art. VI.4-21, 9° (simple handling by a listed or recognised undertaking) is unresolved for a recognised undertaking subcontracting simple handling to a listed-only undertaking; no blanket prohibition or permission is inferred.","evidenceIds":["e24","e8"]}],"timing":[{"text":"Amending decree enters into force 22 December 2025.","evidenceIds":["e17"]}],"limitations":["Amending decree of 19 December 2025; later amendments and current applicability not independently established. Some citations are fragments due to extraction encoding.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-370dc726-e0bf-4284-b1b0-f8cf59f32248","evidenceIds":["e20","e8","e17"],"note":"Independently applicable research claim retaining original version-bound evidence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e25"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 43, Art. 64, Art. VI.4-21."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1240fad8-feaa-4723-9656-4d4d684df986

- inputSha256: `d89d6e79ad0fc833b157b02a2067baa5748d58ce58ed5f4972f5757fcae406bb`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-5c3ed0c51279998d85a6ef18 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-5eb82931abe665c411d039b5 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-25af44541646766b22ff1769 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-2b95ead42a7c807bed3bb638 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-b4c18f7cca440bd9c3c1f554 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7369491d43cda0a5e5d451d5 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), wellbeing-at-work-code-2017/p-6f6d3ef237452751611baaf4 (context), wellbeing-at-work-code-2017/p-746fca20efb77037e88be0e6 (cited), wellbeing-at-work-code-2017/p-d4673e9953f63912e2780462 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1240fad8-feaa-4723-9656-4d4d684df986","kind":"obligation","title":"Hermetically sealed zone: negative pressure is kept and recorded continuously; ambient fibre concentrations are measured every eight-hour working day at set points and must stay at or below one tenth of the limit value; every exceedance is entered in the site register with the measures taken and an exceedance of the limit value is reported to the inspector; the zone is released only after a written visual-inspection statement and clearance measurements (Codex annex VI.3-4, replaced by royal decree of 19 December 2025, annex II)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-5eb82931abe665c411d039b5","quote":"de werkzone wordt 24 uur op 24 in blijvende onderdruk gehouden tussen min tien en min veertig Pascal"},{"id":"e2","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-5eb82931abe665c411d039b5","quote":"Deze onderdruk wordt gedurende de werkzaamheden continu geregistreerd."},{"id":"e3","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-b4c18f7cca440bd9c3c1f554","quote":"Tijdens de werken worden per achturige werkdag metingen van de concentratie van asbestvezels in de omgevingslucht uitgevoerd op de volgende plaatsen:"},{"id":"e4","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-b4c18f7cca440bd9c3c1f554","quote":"Het resultaat van deze analyses, uitgedrukt als bovengrens van het betrouwbaarheidsinterval, mag niet hoger liggen dan"},{"id":"e5","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-b4c18f7cca440bd9c3c1f554","quote":"De werkgever bepaalt vooraf welke maatregelen zullen genomen worden wanneer de meting van de concentratie aan asbestvezels in de omgevingslucht hoger is dan"},{"id":"e6","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-b4c18f7cca440bd9c3c1f554","quote":"Elke overschrijding van deze concentratie wordt in het werfregister, bedoeld in artikel VI.3-65, genoteerd, samen met de maatregelen die door de werkgever worden genomen."},{"id":"e7","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-b4c18f7cca440bd9c3c1f554","quote":"wordt de met het toezicht belaste ambtenaar hiervan op de hoogte gesteld evenals van de meetresultaten en de maatregelen die door de werkgever werden genomen."},{"id":"e8","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-25af44541646766b22ff1769","quote":"De procedure wordt uitgevoerd door een door de werkgever aangeduide bevoegde persoon."},{"id":"e9","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-25af44541646766b22ff1769","quote":"verstrekt de door de werkgever aangeduide bevoegde persoon aan de werkgever een geschreven verklaring waarin hij bevestigt dat een visuele inspectie werd uitgevoerd"},{"id":"e10","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-25af44541646766b22ff1769","quote":"Wanneer blijkt dat de bovengrens van het betrouwbaarheidsinterval van de meting van de concentratie van asbestvezels onder"},{"id":"e11","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-25af44541646766b22ff1769","quote":"mag het resterende gedeelte van de afsluiting worden verwijderd en mag de lucht in de werkzone in onmiddellijk contact gebracht worden met de omgevingslucht."},{"id":"e12","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-5eb82931abe665c411d039b5","quote":"zoals bedoeld in de artikelen VI.3-61 tot VI.3-66"},{"id":"e13","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-b4c18f7cca440bd9c3c1f554","quote":"Wordt aan deze voorwaarden niet voldaan, dan wordt de zone opnieuw gereinigd en worden de metingen daarna overgedaan."},{"id":"e14","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-2b95ead42a7c807bed3bb638","quote":"In elk geval worden er ten minste twee monsters genomen."},{"id":"e15","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-25af44541646766b22ff1769","quote":"De bevindingen van de visuele inspectie binnen de zone worden in het verslag over de vrijgaveprocedure opgenomen."},{"id":"e16","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e17","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-b4c18f7cca440bd9c3c1f554","quote":"Indien vier of minder monsternemingen gebeuren, ligt de bovengrens van het betrouwbaarheidsinterval van alle resultaten beneden"},{"id":"e18","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-b4c18f7cca440bd9c3c1f554","quote":"Indien meer dan vier monsternemingen gebeuren, ligt de bovengrens van het betrouwbaarheidsinterval voor alle resultaten onder 12% van de grenswaarde en voor tenminste 80 % van deze resultaten onder"},{"id":"e19","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-2b95ead42a7c807bed3bb638","quote":"Indien het volume van de werkzone minder dan 10 kubieke meter bedraagt, volstaat"},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-746fca20efb77037e88be0e6","quote":"Tijdens de werkzaamheden houdt de werkgever die de werken uitvoert op de arbeidsplaats een werfregister bij."},{"id":"e21","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer carrying out asbestos removal with the hermetically sealed zone technique (arts. VI.3-61 to VI.3-66).","evidenceIds":["e12"]},"action":{"text":"Keeps the work zone under continuous negative pressure of minus 10 to minus 40 pascal, recorded continuously; has ambient fibre concentrations measured each eight-hour working day at the entry airlock, extraction outlets, material airlock and critical points; decides in advance what to do when results exceed one tenth of the limit value; and records every exceedance with the measures taken in the site register (art. VI.3-65).","evidenceIds":["e1","e2","e3","e4","e5","e6","e20"]},"conditions":[{"text":"If the limit value itself is exceeded (upper confidence bound), the inspector is informed of it, of the results and of the measures taken.","evidenceIds":["e7"]},{"text":"At the end, a competent person designated by the employer runs the release procedure, records the visual-inspection findings in the release report and gives the employer a written statement; the remaining enclosure may be removed only when clearance measurements (at least two samples; one suffices for a zone under 10 m3) show the upper confidence bound below one tenth of the limit value (with more than four samples: all results below 12% of the limit value and at least 80% of them below one tenth), otherwise the zone is cleaned again and measured again.","evidenceIds":["e8","e9","e10","e11","e13","e14","e15","e17","e18","e19"]}],"timing":[{"text":"Measurements every eight-hour working day during the works. In force from 22 December 2025.","evidenceIds":["e3","e16"]}],"limitations":["Source: royal decree of 19 December 2025 amending the Codex on well-being at work with regard to asbestos (asbestos-codex-amendment-royal-decree-2025-12-19), archived Justel text of the amending decree. Its art. 64 sets entry into force on 22 December 2025; the FPS guidance states it was published in the Belgian Official Gazette on 30 December 2025. The Justel consolidated Codex is also archived (wellbeing-at-work-code-2017) and shows book VI, titles 3 and 4, and annexes VI.3-4 and VI.4-2 as amended by this decree; annex VI.3-2 is not reproduced there (image not included). Unamended surrounding provisions not named in this proposition were not read. Later amendments were not verified.","The extracted text replaces accented characters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-sentence. Read the original before relying on the wording.","Only the parts of annex VI.3-4 in the assigned passages were read; airlock layout, sampling formula details and the remaining points of annex VI.3-4 were not proposed. Art. VI.3-65 (archived consolidated Codex) makes the employer keep the site register at the workplace during the works and keep it available to the Committee; its content is set in annex VI.3-4, point 2, and repeated in annex VI.4-2 (separate proposition). The fraction \"one tenth\" (\"één tiende\") falls on characters the extraction replaces, so the quotes stop just before it.","All thresholds here are fractions of the asbestos limit value; this proposition records only the ratios. The absolute limit value is stepped in the row of annex VI.1-1 that the same decree replaces (annex I, context passage p-5c3ed0c51279998d85a6ef18): 100,000 fibres/m3 until 20 December 2025, 10,000 until 20 December 2029 and 2,000 from 21 December 2029, so the absolute values behind 'one tenth of the limit value' and '12% of the limit value' fall on 21 December 2029. Do not hard-code an absolute value from this proposition.","Flie does not plan or supervise asbestos removal; the relevance is records the company may keep in Flie (site, people present, training, notifications). Asbestos removal needs a recognised or listed company and a specialist prevention set-up that Flie does not replace.","LR5 improvement 2026-12-11: a limitation added that the thresholds are fractions of a limit value that the same decree steps down (10,000 fibres/m3 until 20 December 2029, 2,000 from 21 December 2029), so no absolute value is recorded here (trial follow-ups from run-trial-sonnet-lean-8f70 and run-trial-opus-size-h1). The trial's ATOMICITY split was not made: the one-tenth trigger (record in the site register) and the limit-value trigger (inform the inspector) are already separate claims, and the release criteria are a separate condition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e21","e22"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 65, Art. 64, Art. VI.3-65."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-13f83b20-7a98-4a63-a650-fdba87fe650d

- inputSha256: `66d01a074ed94ab6c38e5f6875e2a78c2f34f1a5eb572aada001b1b34c6203b0`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-b12e968de7823b910b833661 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-e64752d0d4feb172021e1518 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-a43792f916423326cfcca3d4 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-13f83b20-7a98-4a63-a650-fdba87fe650d","kind":"obligation","title":"Asbestos art. VI.4-4: recognised companies sharing a site delimit tasks and zones and each deploys its own site manager","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e6","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-e64752d0d4feb172021e1518","quote":"moeten de zones en taken van elke erkende onderneming duidelijk afgebakend zijn en moet elke erkende onderneming een eigen werfleider inzetten;"},{"id":"e17","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e20","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-e64752d0d4feb172021e1518","quote":"Om erkend te worden, voldoet de aanvrager aan de volgende voorwaarden"},{"id":"e21","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"}],"actor":{"text":"Recognised removal undertakings sharing a site.","evidenceIds":["e6","e20"]},"action":{"text":"Clearly delimit zones and tasks and each deploy its own site manager.","evidenceIds":["e6"]},"timing":[{"text":"Amending decree enters into force 22 December 2025.","evidenceIds":["e17"]}],"limitations":["Amending decree of 19 December 2025; later amendments and current applicability not independently established. Some citations are fragments due to extraction encoding.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-370dc726-e0bf-4284-b1b0-f8cf59f32248","evidenceIds":["e6","e20","e17"],"note":"Independently applicable research claim retaining original version-bound evidence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e21"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 43, Art. 64."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2a786cd3-fc85-4fc7-a773-cc95eb27b2f6

- inputSha256: `4fcba0d457cc06d11d7405b2310c10d8a1686b7ac211a56272d22a004720b712`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-b12e968de7823b910b833661 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-e64752d0d4feb172021e1518 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-a43792f916423326cfcca3d4 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2a786cd3-fc85-4fc7-a773-cc95eb27b2f6","kind":"obligation","title":"Asbestos recognition art. VI.4-4: hermetically sealed zone staffing requirement","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e3","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-e64752d0d4feb172021e1518","quote":"worden ingezet die de basisopleiding en de jaarlijkse bijscholingen bedoeld in de artikelen VI.3-67 tot VI.3-72 gevolgd hebben;"},{"id":"e4","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-e64752d0d4feb172021e1518","quote":"indien de aanvraag betrekking heeft op de techniek van de hermetisch afgesloten zone bedoeld in artikel VI.3-61, minstens drie personen zoals bedoeld in 7"},{"id":"e5","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-e64752d0d4feb172021e1518","quote":"moet beantwoorden aan de opleiding voor werfleider"},{"id":"e17","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e20","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-e64752d0d4feb172021e1518","quote":"Om erkend te worden, voldoet de aanvrager aan de volgende voorwaarden"},{"id":"e21","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"}],"actor":{"text":"Applicant for recognition for the hermetically sealed zone technique.","evidenceIds":["e4","e20"]},"action":{"text":"Has at least three trained persons, one with site-manager training.","evidenceIds":["e3","e4","e5"]},"timing":[{"text":"Amending decree enters into force 22 December 2025.","evidenceIds":["e17"]}],"limitations":["Amending decree of 19 December 2025; later amendments and current applicability not independently established. Some citations are fragments due to extraction encoding.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-370dc726-e0bf-4284-b1b0-f8cf59f32248","evidenceIds":["e4","e20","e3","e5","e17"],"note":"Independently applicable research claim retaining original version-bound evidence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e21"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 43, Art. 64."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2c1925f8-e4ec-4bd8-820a-98f982952705

- inputSha256: `04c6c802010c9b71c8ead09f1e95011cf538cfdb70bc1d1ba0a6543770580968`
- dependencyDigests: `{"lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28": "aabe1f4f8389fc47aed3506380988da2576d9d26cc853c811ad1573943172dc2"}`
- passages: aggravated-risk-royal-decree-2008-12-23/p-84a68b08db3e2bd92d097e8d (context), aggravated-risk-royal-decree-2008-12-23/p-023c0d8484e8404dd0739f07 (cited), aggravated-risk-royal-decree-2008-12-23/p-59ce7e1e2dbb82c4bdd25920 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2c1925f8-e4ec-4bd8-820a-98f982952705","kind":"reference","title":"An undertaking selected as an aggravated accident-at-work risk may lodge a reasoned objection by registered letter with Fedris' management committee before the due date of the flat-rate prevention contribution, on one of four grounds (different activities from its sector, the risk has disappeared, sufficient prevention measures proven, or accidents wholly outside its control proven by recalculating its risk index); the objection suspends collection until Fedris notifies the committee's decision, which it does by registered letter within three months of the objection (royal decree of 23 December 2008 art. 4/1)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e27","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-023c0d8484e8404dd0739f07","quote":"De ondernemingen zoals bedoeld in artikel 2, laatste lid, hebben de mogelijkheid om met een aangetekende brief een gemotiveerd bezwaar aan te tekenen bij het beheerscomit"},{"id":"e28","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-023c0d8484e8404dd0739f07","quote":"Het bezwaar schorst de inning van de forfaitaire contributie vanaf de indiening van het beroep tot de datum van de notificatie van de beslissing van het"},{"id":"e29","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-023c0d8484e8404dd0739f07","quote":"Een bezwaar kan worden ingediend indien :"},{"id":"e31","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-023c0d8484e8404dd0739f07","quote":"de toestand van verzwaard risico uit activiteiten voortkomt die verschillen van de activiteiten die door de andere ondernemingen uit de activiteitensector waartoe ze behoren uitgeoefend worden;"},{"id":"e32","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-023c0d8484e8404dd0739f07","quote":"het risico dat aan de oorsprong lag van deze toestand verdwenen is uit de onderneming op het moment van de notificatie;"},{"id":"e33","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-023c0d8484e8404dd0739f07","quote":"de onderneming voldoende maatregelen heeft genomen om arbeidsongevallen te voorkomen."},{"id":"e34","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-023c0d8484e8404dd0739f07","quote":"de situatie van een verzwaard risico het gevolg is van een of meer ongevallen waarop het preventiebeleid van de onderneming geen enkele invloed kan hebben aangezien de oorzaak ervan totaal buiten de onderneming ligt en deze laatste over geen enkel middel beschikt om het ongeval te voorkomen."},{"id":"e35","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-023c0d8484e8404dd0739f07","quote":"de vervaldag van de betaling van de forfaitaire contributie."},{"id":"e36","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-023c0d8484e8404dd0739f07","quote":"Dit bezwaar is ontvankelijk als de onderneming het bewijs levert :"},{"id":"e37","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-023c0d8484e8404dd0739f07","quote":"a) van aantoonbare maatregelen inzake ongevallenpreventie de afgelopen 3 jaar;"},{"id":"e38","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-023c0d8484e8404dd0739f07","quote":"b) dat de afgelopen drie jaar risicoanalyses en specifieke ongevalsanalyses werden gemaakt in de onderneming en op basis daarvan preventiemaatregelen werden genomen;"},{"id":"e39","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-023c0d8484e8404dd0739f07","quote":"dat over de maatregelen in a) en b) overlegd werd met het"},{"id":"e40","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-023c0d8484e8404dd0739f07","quote":"d) dat, indien bij de specifieke ongevalsanalyses onder punt b) vermeld, tekorten in de opleiding werden vastgesteld, opleidingen in dit verband werden georganiseerd, met vermelding van de nominatieve lijst van de deelnemers en de lesgevers en de gedane investeringen;"},{"id":"e41","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-023c0d8484e8404dd0739f07","quote":"e) dat eventuele andere investeringen in preventie werden gedaan."},{"id":"e42","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-023c0d8484e8404dd0739f07","quote":"Dit bezwaar is ontvankelijk als de onderneming na herberekening van haar risico-index, met uitsluiting van de ongevallen waarvoor het bezwaar is ingediend, niet meer voldoet aan de criteria voor selectie als verzwaarde risico."},{"id":"e43","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-023c0d8484e8404dd0739f07","quote":"deelt op dezelfde datum en per aangetekende brief, binnen drie maanden na de datum van de indiening van het bezwaar de beslissing van het"},{"id":"e44","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-023c0d8484e8404dd0739f07","quote":"Fedris geeft de betrokken verzekeringsonderneming of het preventie-instituut onmiddellijk kennis van de datum waarop het bezwaar ingediend werd en stuurt hen een kopie van het gemotiveerd bezwaar."},{"id":"e45","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-023c0d8484e8404dd0739f07","quote":"<KB 2021-10-10/01, art. 2, 008; Inwerkingtreding : 28-10-2021>"}],"actor":{"text":"An undertaking selected as an aggravated risk under art. 2 of the royal decree (the employer).","evidenceIds":["e27"]},"action":{"text":"May lodge a reasoned objection by registered letter with the management committee for accidents at work before the due date of payment of the flat-rate contribution.","evidenceIds":["e27","e35"]},"conditions":[{"text":"An objection can be lodged if (1) the aggravated risk comes from activities that differ from those of the other undertakings of its activity sector; (2) the risk that caused it has disappeared from the undertaking at the time of notification; (3) the undertaking has taken sufficient measures to prevent accidents at work; or (4) the aggravated risk results from one or more accidents that the undertaking's prevention policy could not influence because their cause lies wholly outside the undertaking.","evidenceIds":["e29","e31","e32","e33","e34"]},{"text":"Ground (3) is admissible if the undertaking proves: (a) demonstrable accident-prevention measures over the last 3 years; (b) risk analyses and specific accident analyses in the last three years with prevention measures based on them; (c) consultation on (a) and (b) with the committee for prevention and protection at work or, failing that, the union delegation if present; (d) where the accident analyses found training gaps, training organised, with the named list of participants and trainers and the investments made; (e) any other prevention investments. The text lists (a) to (e) without 'and' or 'or'; whether each is required was not settled.","evidenceIds":["e33","e36","e37","e38","e39","e40","e41"]},{"text":"Ground (4) is admissible only if, after its risk index is recalculated without the accidents objected to, the undertaking no longer meets the selection criteria.","evidenceIds":["e34","e42"]}],"timing":[{"text":"The objection suspends collection of the flat-rate contribution from its filing until the notification of the management committee's decision; Fedris immediately informs the insurer or prevention institute of the filing date and sends it a copy; Fedris notifies the decision by registered letter to the employer and to the insurer or prevention institute on the same date, within three months of the filing of the objection.","evidenceIds":["e28","e43","e44"]}],"limitations":["Source: royal decree of 23 December 2008 implementing art. 49bis of the Accidents at Work Act (aggravated-risk-royal-decree-2008-12-23), Justel consolidated Dutch text as archived; the Act of 10 April 1971 is its legal basis and is not quoted here. The passages have no version ID; force on the research date (8 December 2026) and later amendments were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-sentence. Read the original before relying on the wording.","Art. 4/1 was inserted by the royal decree of 30 November 2011 (in force 17 December 2011) and its grounds were replaced by the royal decree of 10 October 2021 (in force 28 October 2021), according to the Justel footnotes. The effect of a decision upholding the objection, and of a missed three-month decision period, is not stated in the passages read.","Kind 'reference': the schema has no entitlement kind; this is a right of the selected undertaking, not a duty.","For Flie: the proofs for ground (3) are prevention documents (risk and accident analyses, consultation, training lists) that the employer keeps elsewhere; Flie does not prepare objections and must not present a record as proving admissibility.","LR5 improvement 2026-12-11: split from the compound record lk-5ed8cda8-5d99-47b7-b533-594df109662d, which two blind Opus initial reviews (run-lr5-opus-w1-ca34-a and -b) found bundled this objection right with the art. 49bis contribution (lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28) and the art. 49ter contract rules (lk-b7a7c7b6-7952-4e14-9f33-b0cbcd631d14). Added the admissibility proofs, the recalculation test for ground (4), the information to the insurer and the three-month decision period. The original keeps its text and history.","LR5 improvement 2026-12-11: two blind Opus final reviews (run-lr5-opus-w1-finC-a and -b) found that the first limitation, copied from the compound parent, named the Accidents at Work Act as the source although every quote is from the royal decree of 23 December 2008; corrected.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5ed8cda8-5d99-47b7-b533-594df109662d","evidenceIds":["e27","e28","e29"],"note":"Atomic successor: the art. 4/1 objection, which the original recorded as an exception to the contribution."},{"type":"DEPENDS_ON","target":"lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28","evidenceIds":["e27","e28"],"note":"The objection is open to undertakings selected under art. 2 and suspends collection of the contribution recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-10-28","evidenceIds":["e45"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 4/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2f529a8b-1c7d-4c65-90a1-4c6bf85fe1a2

- inputSha256: `f97351aade5e40eac299ef041cf930d2cf841aa6a5c43225373e0e2ac8d6ecec`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-b12e968de7823b910b833661 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-e64752d0d4feb172021e1518 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-a43792f916423326cfcca3d4 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2f529a8b-1c7d-4c65-90a1-4c6bf85fe1a2","kind":"obligation","title":"Asbestos recognition art. VI.4-4: durable relationships and trained removal personnel","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-e64752d0d4feb172021e1518","quote":"zorgen voor een duurzame samenwerking met de personen waarop de onderneming een beroep doet."},{"id":"e2","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-e64752d0d4feb172021e1518","quote":"met deze onderneming verbonden zijn door middel van een arbeidsovereenkomst van onbepaalde duur"},{"id":"e3","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-e64752d0d4feb172021e1518","quote":"worden ingezet die de basisopleiding en de jaarlijkse bijscholingen bedoeld in de artikelen VI.3-67 tot VI.3-72 gevolgd hebben;"},{"id":"e17","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e20","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-e64752d0d4feb172021e1518","quote":"Om erkend te worden, voldoet de aanvrager aan de volgende voorwaarden"},{"id":"e21","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"}],"actor":{"text":"Applicant for or holder of asbestos-removal recognition.","evidenceIds":["e20"]},"action":{"text":"Uses persons in durable relationships who completed basic training and annual refreshers.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Amending decree enters into force 22 December 2025.","evidenceIds":["e17"]}],"limitations":["Amending decree of 19 December 2025; later amendments and current applicability not independently established. Some citations are fragments due to extraction encoding.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-370dc726-e0bf-4284-b1b0-f8cf59f32248","evidenceIds":["e20","e1","e2","e3","e17"],"note":"Independently applicable research claim retaining original version-bound evidence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e21"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 43, Art. 64."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3aed2585-4d3c-4f77-bf4b-1d5fdc684b18

- inputSha256: `234f8f5172d23a2dc1f7bf598429fc1afc8655562b833aa5db7e44c2108e88df`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-4e77f5ed160eee6f8c05769b (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-37ab19d80d90488fdadc88aa (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-3eb57eb022d1dd81993d1579 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), wellbeing-at-work-code-2017/p-296fdba47166381747822a1e (context), wellbeing-at-work-code-2017/p-59ab263d900a790e2990faf5 (cited), wellbeing-at-work-code-2017/p-fff5aa897918b53ab0eca300 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3aed2585-4d3c-4f77-bf4b-1d5fdc684b18","kind":"obligation","title":"Where a hermetically sealed zone is technically not feasible for a special construction, the employer may use another asbestos removal method only with the approval of the head of the Well-being at Work inspection (TWW); the approval is attached to the work plan before the works are notified and is valid only for the requesting company and the site concerned; where the construction requires staff with special skills, their details and asbestos-related training are stated in the work plan (Codex art. VI.3-61 §§ 2-3, as amended by royal decree of 19 December 2025 art. 30)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-37ab19d80d90488fdadc88aa","quote":"Nadat de goedkeuring bedoeld in het tweede lid werd verkregen, wordt deze gevoegd bij het werkplan, en worden de werken gemeld overeenkomstig artikel VI.3-27."},{"id":"e2","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-37ab19d80d90488fdadc88aa","quote":"Deze goedkeuring is enkel geldig voor de onderneming die deze heeft aangevraagd en voor de werf waarvoor deze werd aangevraagd."},{"id":"e3","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-37ab19d80d90488fdadc88aa","quote":"Indien door de aard van de constructie een beroep moet gedaan worden op medewerkers met bijzondere competenties, worden de gegevens van deze medewerkers en de relevante opleiding met betrekking tot het uitvoeren van werken met mogelijke blootstelling aan asbest die ze gevolgd hebben of voor de aanvang van de werken zullen volgen, eveneens in het werkplan vermeld."},{"id":"e4","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-37ab19d80d90488fdadc88aa","quote":"In artikel VI.3-61, van dezelfde codex worden de volgende wijzigingen aangebracht:"},{"id":"e5","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"In afwijking van paragraaf 1, kan een andere methode toegepast worden indien het bijzondere constructies betreft waar de opstelling van een hermetische zone technisch niet haalbaar is."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"In dat geval legt de werkgever die de sloop- en verwijderingswerken zal uitvoeren de volgende documenten ter goedkeuring voor aan de leidend ambtenaar TWW"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"de motivering waarom de opstelling van een hermetische zone technisch niet haalbaar is;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"een beschrijving van de andere methode die hij zal toepassen en een motivering die aantoont dat deze andere methode minstens een equivalent beschermingsniveau garandeert;"},{"id":"e10","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59ab263d900a790e2990faf5","quote":"<KB 2025-12-19/29, art. 30, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"Employer that will carry out asbestos demolition or removal works falling under art. VI.3-61 (hermetically sealed zone technique) and wants to use another method for a special construction.","evidenceIds":["e4","e6","e7"]},"action":{"text":"Submits for approval to the head of the TWW inspection the reasons why a hermetic zone is technically not feasible, a description of the other method with reasons showing at least an equivalent level of protection, and a work plan; once the approval is obtained, attaches it to the work plan and then notifies the works under art. VI.3-27; lists in the work plan the details and relevant asbestos training of any staff with special skills needed because of the construction.","evidenceIds":["e7","e8","e9","e1","e3"]},"conditions":[{"text":"Another method is possible only for special constructions where setting up a hermetic zone is technically not feasible.","evidenceIds":["e6"]},{"text":"The approval is valid only for the company that requested it and for the site for which it was requested.","evidenceIds":["e2"]}],"timing":[{"text":"In force from 22 December 2025.","evidenceIds":["e5"]}],"limitations":["Source: royal decree of 19 December 2025 amending the Codex on well-being at work with regard to asbestos (asbestos-codex-amendment-royal-decree-2025-12-19), archived Justel text of the amending decree. Its art. 64 sets entry into force on 22 December 2025; the FPS guidance states it was published in the Belgian Official Gazette on 30 December 2025. The Justel consolidated Codex is also archived (wellbeing-at-work-code-2017) and shows book VI, titles 3 and 4, and annexes VI.3-4 and VI.4-2 as amended by this decree; annex VI.3-2 is not reproduced there (image not included). Unamended surrounding provisions not named in this proposition were not read. Later amendments were not verified.","The extracted text replaces accented characters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-sentence. Read the original before relying on the wording.","Art. VI.3-61 § 1 and the first two paragraphs of § 2 (the general rule and the approval of another method) are not in the amending decree; they are quoted from the archived consolidated Codex (wellbeing-at-work-code-2017). \"Leidend ambtenaar TWW\" is rendered as the head of the TWW inspection. § 3 on staff with special skills is a separate paragraph of art. VI.3-61 and is read as applying to works under that article in general.","Flie does not plan or supervise asbestos removal; the relevance is records the company may keep in Flie (site, people present, training, notifications). Asbestos removal needs a recognised or listed company and a specialist prevention set-up that Flie does not replace.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30, Art. 64, Art. VI.3-61. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-434abf3e-0498-4e96-918e-ff1288424a9b

- inputSha256: `5122e706e72ad00b6105b59e18b9f7a8bdebda9451bfa2f03ce04cd6a70057e6`
- dependencyDigests: `{}`
- passages: civil-code-1804-contracts-part/p-f5a1cbd5de4c265b3112fa72 (context), civil-code-1804-contracts-part/p-408a2115709d8832aecb3210 (cited), civil-code-1804-contracts-part/p-9e3c6add11779a780a5daded (cited), civil-code-1804-contracts-part/p-19f3f6fe0c2ccca62234416a (context), civil-code-1804-contracts-part/p-21fd11cd0aef059717939bdf (context), civil-code-1804-contracts-part/p-4a107b53078fd8ccf80a411e (cited), civil-code-1804-contracts-part/p-1d6972401d357a000004fc3f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-434abf3e-0498-4e96-918e-ff1288424a9b","kind":"deadline","title":"Consumer sales of goods (old Civil Code art. 1649quater § 3): the consumer's action against the seller for a lack of conformity is time-barred one year after the day the consumer discovered the lack of conformity","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"iedere natuurlijke persoon die handelt voor doeleinden buiten zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit"},{"id":"e2","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"iedere natuurlijke persoon of rechtspersoon, ongeacht of deze privaat of publiek is, die handelt, mede via een andere persoon die namens hem of voor zijn rekening optreedt, in het kader van zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit"},{"id":"e3","sourceId":"civil-code-1804-contracts-part","passageId":"p-408a2115709d8832aecb3210","quote":"a) elke roerende lichamelijke zaak;"},{"id":"e4","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"Deze afdeling is van toepassing op overeenkomsten voor de verkoop van consumptiegoederen gesloten tussen een consument en een verkoper."},{"id":"e5","sourceId":"civil-code-1804-contracts-part","passageId":"p-4a107b53078fd8ccf80a411e","quote":"De rechtsvordering van de consument verjaart na verloop van ��n jaar vanaf de dag waarop hij het [1 conformiteitsgebrek]1 heeft vastgesteld"},{"id":"e6","sourceId":"civil-code-1804-contracts-part","passageId":"p-9e3c6add11779a780a5daded","quote":"<W 2024-02-21/15, art. 1, 032; Inwerkingtreding : 01-05-2024>"},{"id":"e7","sourceId":"civil-code-1804-contracts-part","passageId":"p-4a107b53078fd8ccf80a411e","quote":"<W 2022-03-20/05, art. 5, 028; Inwerkingtreding : 01-06-2022>"}],"actor":{"text":"A consumer (a natural person acting outside its trade, business, craft or professional purposes) who bought consumer goods (movable tangible things) from a seller acting for such purposes.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Brings its action against the seller for the lack of conformity before it is time-barred.","evidenceIds":["e5"]},"timing":[{"text":"The consumer's action is time-barred ('verjaart') one year after the day the consumer discovered the lack of conformity.","evidenceIds":["e5"]}],"limitations":["Research package rq-064c9ee04cd4d6148ef1a9cf19f22242 (civil-code-1804-contracts-part). Assigned passages p-408a2115709d8832aecb3210, p-9e3c6add11779a780a5daded, p-4a107b53078fd8ccf80a411e.","Source: old Civil Code, Book III titles VI to XIII (civil-code-1804-contracts-part), Justel consolidated Dutch text as archived (header: text updated to 28 May 2024). The extracted text replaces accented characters and the section sign with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text; the Justel markers of arts. 1649bis, 1649quater and 1649octies name only the Acts of 20 March 2022 and 21 February 2024 as later amendments; other amendments, apart from the Act of 22 July 2026, were not searched.","Book 7 of the Civil Code (Act of 22 July 2026, art. 45, passage p-231f8eb57d4d9d76bf27b425 of civil-code-book-7-act-2026) repeals, among others, arts. 1605 to 1649 and 1649bis to 1649octies of the old Civil Code, with general commencement on 1 September 2027 and transitional rules in its arts. 49 and 50 (see lk-3ef73eaf-5cc4-45f1-b5ec-2e5e8e41d568). Under art. 49 of that Act (p-9b050d20d4c883a5b70e6267), unless the parties agree otherwise, the previous rules keep applying to the future effects of legal acts and facts from before its entry into force and to later acts and facts concerning an obligation that arose from them; the project cites by the date the contract was concluded (D-3d147970-9957-4d08-84c1-506cae6512f2).","How the one-year limitation relates to the two-year liability period and to the suspension of § 1 is not stated in § 3 and was not researched.","Art. 1649octies makes void clauses agreed before the consumer notified the lack of conformity that exclude, derogate from or change the consumer's rights under this section to the consumer's detriment; more favourable clauses are allowed (stated with evidence in lk-50a8bda0-117e-4e44-b703-1c628db46659).","The section does not apply to goods sold by execution or otherwise by judicial authority, to contracts for digital content or digital services (subject to art. 1649bis § 2, second paragraph) or to tangible media used only as carriers of digital content (art. 1649bis § 3; stated with evidence in lk-50a8bda0-117e-4e44-b703-1c628db46659).","For Flie: the date a customer reported a defect could be recorded; Flie must not compute or decide limitation periods.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-5185076a-058d-4816-91ce-ef9da00ce6ad, which two blind Opus initial reviews (run-lr5-opus-w8-eb59-a and -b, 16 December 2026) found joined separate rules; this record keeps the one-year limitation of § 3."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5185076a-058d-4816-91ce-ef9da00ce6ad","evidenceIds":["e5"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-05-01","evidenceIds":["e6","e7"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1649bis, Art. 1649quater. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-45c3ac62-eb85-43e3-8b74-14affb4cf45a

- inputSha256: `b1ab46699b703b9d30f0655e934f15936713d762d265dd1cadb34dcef25796ae`
- dependencyDigests: `{}`
- passages: architect-profession-act-1939-02-20/p-c72a398812f5c41c2c8d4889 (context), architect-profession-act-1939-02-20/p-9a8bdce85da30b120ad360ea (cited), architect-profession-act-1939-02-20/p-9746ca84c388f345cf91d4f8 (context), architect-profession-act-1939-02-20/p-5b40e1967740c43e7ac9787f (context), architect-profession-act-1939-02-20/p-7778f8fe16f386697a37e368 (cited), architect-profession-act-1939-02-20/p-ab9dc17ed161902501003b33 (cited), architect-profession-act-1939-02-20/p-7dc524ad72e237ef25b30b1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-45c3ac62-eb85-43e3-8b74-14affb4cf45a","kind":"financial","title":"Architect Act of 20 February 1939, art. 12 (Act of 15 February 2006, in force 1 July 2007): legal persons that practise the architect profession under the Act are civilly liable for paying the fines and carrying out the remedial measures to which their organs and appointees are sentenced","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"architect-profession-act-1939-02-20","passageId":"p-9a8bdce85da30b120ad360ea","quote":"De rechtspersonen die overeenkomstig deze wet het beroep van architect uitoefenen zijn burgerlijk aansprakelijk voor de betaling van de boetes en de uitvoering van de herstelmaatregelen waartoe hun organen en aangestelden werden veroordeeld."},{"id":"e2","sourceId":"architect-profession-act-1939-02-20","passageId":"p-9a8bdce85da30b120ad360ea","quote":"<W 2006-02-15/45, art. 7, 006; Inwerkingtreding : 01-07-2007>"},{"id":"e3","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"Een rechtspersoon die over rechtspersoonlijkheid beschikt, mag het beroep van architect uitoefenen indien hij aan de volgende voorwaarden beantwoordt:"},{"id":"e4","sourceId":"architect-profession-act-1939-02-20","passageId":"p-ab9dc17ed161902501003b33","quote":"<W 2024-05-03/40, art. 2, 014; Inwerkingtreding : 22-06-2024>"},{"id":"e5","sourceId":"architect-profession-act-1939-02-20","passageId":"p-9a8bdce85da30b120ad360ea","quote":"<W 2006-02-15/45, art. 7, 006; Inwerkingtreding : 01-07-2007>"}],"actor":{"text":"Legal persons practising the architect profession under the Act (art. 2, § 2).","evidenceIds":["e1","e3"]},"action":{"text":"Pay the fines, and carry out the remedial measures, to which their organs and appointees were sentenced.","evidenceIds":["e1"]},"conditions":[{"text":"An organ or appointee of the legal person has been sentenced to a fine or remedial measure.","evidenceIds":["e1"]}],"timing":[{"text":"Applies from 1 July 2007 (art. 7 of the Act of 15 February 2006).","evidenceIds":["e2"]}],"limitations":["Source: Justel consolidated Dutch text of the Act of 20 February 1939 on the protection of the title and profession of architect (architect-profession-act-1939-02-20; text updated to 12 June 2024, last amendment Act of 3 May 2024 in force 22 June 2024; Act in force 4 April 1939). The extractor renders some accented characters and paragraph signs as U+FFFD; quotes avoid them. Force on 16 December 2026 and later amendments were not verified. Art. 13 is shown only as '<overgangsbepaling>' (transitional provision) without text.","The article does not limit the fines to those of the 1939 Act; which convictions it covers, and how it relates to the general criminal liability of legal persons, was not researched.","For Flie: none; background on architect companies only.","LR5 improvement 2026-12-16: split from the compound record lk-d381f601-52f4-4f51-a519-d5ce1a64a1a3, which two blind Opus initial reviews (run-lr5-opus-w8-58a7-a and -b, package lp-58a7aea2d560a08c9ca49124) found had filed this civil liability as a condition of the title prohibition; this record states art. 12 alone.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d381f601-52f4-4f51-a519-d5ce1a64a1a3","evidenceIds":["e1"],"note":"Atomic successor: art. 12 (civil liability of architect legal persons)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e4","e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 2, Art. 12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09

- inputSha256: `03d5d72861ac9607770649979ee5545a12f87f7a31b912e081c743c416870ed4`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-278a3c125d5fab54a73e6d7a (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0c12fe6350050f3917ab0e4b (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-b12e968de7823b910b833661 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-697e01b08721d73eae09dd0e (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-c24f0ac20720afb871dc5530 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-3b06ca722c66054e4b4eca98 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-b87e002cae1eb9a70fd6deaf (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-c06938d32ff8b3cbfe6790e3 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-f16021452b9061c6423efdf5 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-df3773423a3946ad750775fd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-06773ebbd131cb37189739e6 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-6e1ce46b0e0603f66f354f30 (context), fps-asbestos-amendment-guidance/p-709125ebd270c58bde7f4280 (cited), fps-asbestos-amendment-guidance/p-9bc77f7408d24f10ad4a7288 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), wellbeing-at-work-code-2017/p-19e1f3f34c95ff810de28a55 (context), wellbeing-at-work-code-2017/p-16f8037e5e50330c83281713 (cited), wellbeing-at-work-code-2017/p-411569aeacdc4f6bc15666f7 (context), welfare-act-1996/p-5c984489b05c2b8df2b5ed20 (context), welfare-act-1996/p-3ab1e924d89b64a881e5081a (cited), welfare-act-1996/p-d3b004e1ab151490adc1c667 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09","kind":"prohibition","title":"Only companies recognised for the technique concerned may demolish or remove asbestos; simple handlings may also be done by companies on the FPS list of simple-handling companies, or by an employer only within its own company after notifying the FPS; employers recognised or notified for their own company may not work for third parties; recognised companies are published on the FPS website with their techniques (Codex arts. VI.3-50, VI.4-2, VI.4-12 and VI.4-20, as amended by royal decree of 19 December 2025)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-0c12fe6350050f3917ab0e4b","quote":"De ondernemingen die sloop- of verwijderingswerkzaamheden uitvoeren zoals bedoeld in artikel 6bis, eerste en tweede lid van de wet, moeten beschikken over een erkenning overeenkomstig de voorwaarden en modaliteiten bepaald in dit hoofdstuk."},{"id":"e2","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-0c12fe6350050f3917ab0e4b","quote":"Werkgevers die uitsluitend erkend worden voor het uitvoeren van sloop- of verwijderingswerkzaamheden in hun eigen onderneming, mogen geen sloop- of verwijderingswerkzaamheden bij derden verrichten."},{"id":"e3","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-c24f0ac20720afb871dc5530","quote":"De erkenning is beperkt tot de soorten technieken voor sloop- of verwijderingswerkzaamheden die in het erkenningsbesluit zijn vermeld."},{"id":"e4","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-c24f0ac20720afb871dc5530","quote":"opgenomen in de lijst van erkende ondernemingen op de website van de FOD Werkgelegenheid, met vermelding van de soorten technieken waarvoor de erkenning geldt."},{"id":"e5","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-c06938d32ff8b3cbfe6790e3","quote":"Sloop of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen mogen enkel worden uitgevoerd:"},{"id":"e6","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-c06938d32ff8b3cbfe6790e3","quote":"door ondernemingen die voldoen aan de voorwaarden om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen en die opgenomen zijn in de lijst bedoeld in artikel VI.4-23."},{"id":"e7","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-c06938d32ff8b3cbfe6790e3","quote":"mogen werkgevers die uitsluitend in hun eigen onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen willen uitvoeren, deze werkzaamheden uitvoeren als zij voldoen aan de voorwaarden bedoeld in afdeling 2 en dit melden aan de algemene directie HUA."},{"id":"e8","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-c06938d32ff8b3cbfe6790e3","quote":"Deze werkgevers mogen deze werkzaamheden niet bij derden uitvoeren en worden niet opgenomen op de lijst bedoeld in artikel VI.4-23."},{"id":"e9","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-06773ebbd131cb37189739e6","quote":"kunnen de eenvoudige handelingen, bedoeld in artikel VI.3-54, eveneens worden uitgevoerd door ondernemingen die opgenomen zijn in de lijst bedoeld in artikel VI.4-23"},{"id":"e10","sourceId":"fps-asbestos-amendment-guidance","passageId":"p-709125ebd270c58bde7f4280","quote":"Ook ondernemingen die eenvoudige handelingen uitvoeren, worden opgenomen in een overzichtslijst op de FOD-website."},{"id":"e11","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16f8037e5e50330c83281713","quote":"De sloop- en verwijderingswerken van asbest of asbesthoudend materiaal worden slechts uitgevoerd door ondernemingen die erkend zijn overeenkomstig titel 4 van dit boek."},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-3ab1e924d89b64a881e5081a","quote":"Elke werkgever, die sloop- of verwijderingswerkzaamheden uitvoert waarbij belangrijke hoeveelheden asbest kunnen vrijkomen, moet, met het oog op de bescherming van de werknemers waarop hij een beroep doet voor het uitvoeren van die werken, erkend worden."},{"id":"e14","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e16","sourceId":"welfare-act-1996","passageId":"p-3ab1e924d89b64a881e5081a","quote":"<Ingevoegd bij W 2004-12-27/30, art. 157, Inwerkingtreding : 01-01-2005>"}],"actor":{"text":"Company that demolishes or removes asbestos or asbestos-containing material (Codex art. VI.3-50, first paragraph), including a construction company that would remove asbestos itself. The statutory basis, art. 6bis, first and second paragraphs of the Well-being at Work Act, and the new art. VI.4-2 that refers to it speak of works 'in which significant quantities of asbestos can be released'; art. VI.3-50 requires a recognition for asbestos demolition and removal works without that qualifier.","evidenceIds":["e1","e12","e13"]},"action":{"text":"Performs such works only with a recognition covering the removal technique used; the recognition is limited to the techniques listed in the recognition decision.","evidenceIds":["e12","e1","e3"]},"conditions":[{"text":"Recognised companies, except those recognised only for their own company, are published on the FPS Employment website with the techniques covered.","evidenceIds":["e4"]}],"exceptions":[{"text":"Simple handlings may also be done by companies that meet the conditions and are on the FPS list of art. VI.4-23 (the FPS guidance calls it an overview list on its website).","evidenceIds":["e5","e6","e9","e10"]},{"text":"An employer that removes asbestos by simple handlings only within its own company may do so if it meets the conditions of section 2 and notifies the FPS directorate HUA; it may not work for third parties and is not listed. Likewise, an employer recognised only for its own company may not do removal work for third parties.","evidenceIds":["e2","e7","e8"]}],"timing":[{"text":"In force from 22 December 2025.","evidenceIds":["e11"]}],"limitations":["Source: royal decree of 19 December 2025 amending the Codex on well-being at work with regard to asbestos (asbestos-codex-amendment-royal-decree-2025-12-19), archived Justel text of the amending decree. Its art. 64 sets entry into force on 22 December 2025; the FPS guidance states it was published in the Belgian Official Gazette on 30 December 2025. The Justel consolidated Codex is also archived (wellbeing-at-work-code-2017) and shows book VI, titles 3 and 4, and annexes VI.3-4 and VI.4-2 as amended by this decree; annex VI.3-2 is not reproduced there (image not included). Unamended surrounding provisions not named in this proposition were not read. Later amendments were not verified.","The extracted text replaces accented characters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-sentence. Read the original before relying on the wording.","Also cites the FPS Employment news item of 30 December 2025 (fps-asbestos-amendment-guidance), guidance, not law.","Art. 6bis of the Well-being at Work Act of 4 August 1996 is archived (welfare-act-1996) and was read for the scope of the recognition duty; how its 'significant quantities' qualifier and the unqualified art. VI.3-50 relate was not settled by a text read here. Art. VI.3-54 (definition of simple handlings) and art. VI.4-23 (notification to and listing by the FPS) are not claims of this proposition. Art. VI.4-13 § 2 as amended requires a renewal application at the latest six months (previously three) before the recognition expires, as the archived consolidated Codex shows; it is not proposed here.","Relevance for Flie: a subcontractor record could hold the company's recognition or listing and its techniques for the company's own check; the FPS lists themselves are not archived.","Flie does not plan or supervise asbestos removal; the relevance is records the company may keep in Flie (site, people present, training, notifications). Asbestos removal needs a recognised or listed company and a specialist prevention set-up that Flie does not replace.","LR5 improvement 2026-12-11: the actor now rests on Codex art. VI.3-50 (every asbestos demolition or removal work) and quotes art. 6bis of the Well-being at Work Act (e13) with its 'significant quantities' qualifier as the statutory basis; the statement that art. 6bis was not read is corrected.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e14","e15","e16"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 41, Art. 50, Art. VI.4-20, Art. 26, Art. 64, Art. VI.3-50, Art. 6bis."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-52cf6067-c3a7-4d1a-a839-714cd82ead08

- inputSha256: `41f10ec8bd65929677e182df01d5a85e0c15708e16ec0f9f8c9b7edbdac774b4`
- dependencyDigests: `{}`
- passages: civil-code-book-6-extracontractual-liability-2024/p-d81baa1f4204da378bbfefa8 (context), civil-code-book-6-extracontractual-liability-2024/p-5c1b86978080b012ff456302 (cited), civil-code-book-6-extracontractual-liability-2024/p-b2596cb3964db4383b81eb82 (cited), civil-code-book-6-extracontractual-liability-2024/p-53ad92b1a8315d5f54608528 (context), civil-code-book-6-extracontractual-liability-2024/p-252f6a2654b7b6b762bb0ba3 (context), civil-code-book-6-extracontractual-liability-2024/p-6b3cd3df0a6fc1feb985525f (cited), civil-code-book-6-extracontractual-liability-2024/p-1a0a1bad4f2307dbb9de23c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08","kind":"reference","title":"Temporal scope of Civil Code Book 6 (extracontractual liability) (Act of 7 February 2024 arts. 44-45): Book 6 applies to facts that may give rise to liability and occurred after the Act entered into force on 1 January 2025 (first day of the sixth month after publication on 1 July 2024), not to the future consequences of facts that occurred before","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet."},{"id":"e2","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet."},{"id":"e3","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-b2596cb3964db4383b81eb82","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e4","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Publicatie: 1 juli 2024"},{"id":"e5","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"},{"id":"e6","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"}],"actor":{"text":"Anyone whose extracontractual liability arises from a fact, and those (courts, insurers, advisers) determining which liability rules apply.","evidenceIds":["e1"]},"action":{"text":"Book 6 of the Civil Code applies to facts that may give rise to liability and that occurred after the Act of 7 February 2024 entered into force.","evidenceIds":["e1"]},"exceptions":[{"text":"Book 6 does not apply to the future consequences of facts that occurred before the Act entered into force.","evidenceIds":["e2"]}],"timing":[{"text":"The Act enters into force on the first day of the sixth month after the month of its publication in the Belgian Official Gazette.","evidenceIds":["e3"]},{"text":"The Justel header of the archived Act gives publication on 1 July 2024 and entry into force on 1 January 2025.","evidenceIds":["e4","e5"]}],"limitations":["Split in LR5 from lk-1034cfc3-efc6-4378-b8fb-66d242f7b641; passages p-5c1b86978080b012ff456302 (art. 44), p-b2596cb3964db4383b81eb82 (art. 45), p-6b3cd3df0a6fc1feb985525f (Justel header).","Source: Act of 7 February 2024 inserting Book 6 into the Civil Code (civil-code-book-6-extracontractual-liability-2024, Justel Dutch text of the Act, not a consolidation); its Justel header gives publication on 1 July 2024 and entry into force on 1 January 2025. The archived Act of 22 July 2026 does not amend Book 6; other later amendments and force on 16 December 2026 were not verified. The extraction shows the section and degree signs as replacement characters, so some quotes stop before them.","Art. 44 says only that Book 6 does not apply to earlier facts and their future consequences; which rules govern them (the previous provisions of the old Civil Code, and for defective products the Act of 25 February 1991, repealed by art. 43 of the same Act) is not restated here. No other transitional rule was found in the archived Act; there is no separate rule for situations already running on 1 January 2025 beyond art. 44, second paragraph.","For Flie: incident and damage records should keep the date of the fact, so the office and its advisers can tell which liability regime applies; Flie draws no conclusion.","LR5 improvement 2026-12-16: split from the compound record lk-1034cfc3-efc6-4378-b8fb-66d242f7b641, which two blind Opus initial reviews (run-lr5-opus-w8-dd99-a and -b, package lp-dd99fb59434685f02b2b3c8b) found bundled independently amendable rules; this record states the temporal scope and entry into force of Book 6 (Act arts. 44-45); kind changed from definition to reference. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1034cfc3-efc6-4378-b8fb-66d242f7b641","evidenceIds":["e1"],"note":"Atomic successor: temporal scope and entry into force of Book 6 (Act of 7 February 2024 arts. 44-45)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e6"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 44, Art. 45."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-543cd91d-0d63-40b7-8ad2-b9b9dafc7ec5

- inputSha256: `f337243077526866e8d77854722e6035bfae2e7c65fd6fc224006c419c9f2829`
- dependencyDigests: `{"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08": "41f10ec8bd65929677e182df01d5a85e0c15708e16ec0f9f8c9b7edbdac774b4"}`
- passages: civil-code-book-6-extracontractual-liability-2024/p-4105e4a0af053bb7afbc4126 (context), civil-code-book-6-extracontractual-liability-2024/p-c12be7c6df30225ad66203a0 (cited), civil-code-book-6-extracontractual-liability-2024/p-85177db561baa04e1858b5e6 (context), civil-code-book-6-extracontractual-liability-2024/p-d81baa1f4204da378bbfefa8 (context), civil-code-book-6-extracontractual-liability-2024/p-5c1b86978080b012ff456302 (cited), civil-code-book-6-extracontractual-liability-2024/p-b2596cb3964db4383b81eb82 (context), civil-code-book-6-extracontractual-liability-2024/p-252f6a2654b7b6b762bb0ba3 (context), civil-code-book-6-extracontractual-liability-2024/p-6b3cd3df0a6fc1feb985525f (cited), civil-code-book-6-extracontractual-liability-2024/p-1a0a1bad4f2307dbb9de23c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-543cd91d-0d63-40b7-8ad2-b9b9dafc7ec5","kind":"reference","title":"Civil Code Book 6 (extracontractual liability) is supplementary law: its provisions may be departed from unless their text or purpose shows that they are wholly or partly mandatory or of public order (Civil Code art. 6.1)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-c12be7c6df30225ad66203a0","quote":"De bepalingen van dit boek zijn van aanvullend recht tenzij uit de tekst of de draagwijdte ervan blijkt dat ze geheel of gedeeltelijk een karakter van dwingend recht of van openbare orde hebben."},{"id":"e2","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet."},{"id":"e3","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet."},{"id":"e4","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"},{"id":"e5","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"}],"actor":{"text":"Parties who arrange their liability by agreement, and anyone applying Book 6.","evidenceIds":["e1"]},"action":{"text":"The provisions of Book 6 are supplementary law (aanvullend recht), so parties may depart from them by agreement.","evidenceIds":["e1"]},"exceptions":[{"text":"Not where the text or purpose of a provision shows that it is wholly or partly mandatory or of public order.","evidenceIds":["e1"]}],"timing":[{"text":"Book 6 applies only to facts giving rise to liability that occurred after the Act of 7 February 2024 entered into force (1 January 2025 per the Justel header), not to future consequences of earlier facts (Act art. 44).","evidenceIds":["e2","e3","e4"]}],"limitations":["Split in LR5 from lk-1034cfc3-efc6-4378-b8fb-66d242f7b641; passage p-c12be7c6df30225ad66203a0 (art. 6.1); art. 44 (p-5c1b86978080b012ff456302) and the Justel header (p-6b3cd3df0a6fc1feb985525f) for the temporal scope.","Source: Act of 7 February 2024 inserting Book 6 into the Civil Code (civil-code-book-6-extracontractual-liability-2024, Justel Dutch text of the Act, not a consolidation); its Justel header gives publication on 1 July 2024 and entry into force on 1 January 2025. The archived Act of 22 July 2026 does not amend Book 6; other later amendments and force on 16 December 2026 were not verified. The extraction shows the section and degree signs as replacement characters, so some quotes stop before them.","Which Book 6 provisions are mandatory or of public order is not listed in art. 6.1; some provisions say so themselves (for example art. 6.50 § 1: a producer's liability towards the injured party cannot be excluded or limited by contract). Not researched for each article.","LR5 improvement 2026-12-16: split from the compound record lk-1034cfc3-efc6-4378-b8fb-66d242f7b641, which two blind Opus initial reviews (run-lr5-opus-w8-dd99-a and -b, package lp-dd99fb59434685f02b2b3c8b) found bundled independently amendable rules; this record states the supplementary character of Book 6 (art. 6.1). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1034cfc3-efc6-4378-b8fb-66d242f7b641","evidenceIds":["e1"],"note":"Atomic successor: art. 6.1 of Book 6."},{"type":"DEPENDS_ON","target":"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08","evidenceIds":["e2"],"note":"Applies only within the temporal scope of Book 6 (Act of 7 February 2024 art. 44)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 6.1, Art. 44."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b

- inputSha256: `113f4b694cc2edb664f3d6a28daa5d5d385c00d5df3de9f3be83318864dac8fc`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-40eac9061391a4cfda1d939f (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-40150918f1635f8b4c68b2ca (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-246245d79da2a371dbd4dbc0 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), wellbeing-at-work-code-2017/p-ac97b1ac5ba49c1cc99468f5 (context), wellbeing-at-work-code-2017/p-775d59d5ebdc98a4f22612b5 (cited), wellbeing-at-work-code-2017/p-575b3a7fbd7b03203d831793 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b","kind":"obligation","title":"Simple handlings of asbestos: the work technique must have been evaluated by laboratory air measurements, the method changed if the limit value is exceeded, and workers wear a powered full-face mask with P3 filter (or equivalent or better) unless the risk analysis shows lower efficiency suffices, with showers unless the risk analysis shows they are not needed (Codex annex VI.3-2, point B, as amended by royal decree of 19 December 2025 art. 35)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-40150918f1635f8b4c68b2ca","quote":"door luchtmetingen uitgevoerd door het laboratorium met toepassing van artikel VI.3-18;"},{"id":"e2","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-40150918f1635f8b4c68b2ca","quote":"indien de grenswaarde wordt overschreden, wordt de werkmethode aangepast of een andere techniek toegepast;"},{"id":"e3","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-40150918f1635f8b4c68b2ca","quote":"bij het uitvoeren van de werkzaamheden dragen de werknemers een motoraangedreven volgelaatsmasker met P3 filter of elk ander toestel met een gelijkwaardige of hogere doelmatigheid, tenzij uit de risicoanalyse blijkt dat een lagere doelmatigheid voldoende is;"},{"id":"e4","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-40150918f1635f8b4c68b2ca","quote":"er worden douches voorzien tenzij uit de risicoanalyse blijkt dat die niet vereist zijn."},{"id":"e5","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-40150918f1635f8b4c68b2ca","quote":"In punt B van bijlage VI.3-2 van dezelfde codex"},{"id":"e6","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-775d59d5ebdc98a4f22612b5","quote":"Hierbij worden steeds de preventiemaatregelen, zoals bedoeld in bijlage VI.3-2, B, in acht genomen."},{"id":"e8","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer whose workers perform removal by simple handlings under annex VI.3-2, point B.","evidenceIds":["e5","e7"]},"action":{"text":"Ensures the work technique has been evaluated by air measurements of the laboratory (art. VI.3-18), adapts the method or uses another technique when the limit value is exceeded, has workers wear a powered full-face mask with P3 filter or equipment of equal or higher efficiency, and provides showers.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Lower respiratory-protection efficiency, or no showers, only where the risk analysis shows that this suffices or that showers are not required.","evidenceIds":["e3","e4"]}],"timing":[{"text":"In force from 22 December 2025.","evidenceIds":["e6"]}],"limitations":["Source: royal decree of 19 December 2025 amending the Codex on well-being at work with regard to asbestos (asbestos-codex-amendment-royal-decree-2025-12-19), archived Justel text of the amending decree. Its art. 64 sets entry into force on 22 December 2025; the FPS guidance states it was published in the Belgian Official Gazette on 30 December 2025. The Justel consolidated Codex is also archived (wellbeing-at-work-code-2017) and shows book VI, titles 3 and 4, and annexes VI.3-4 and VI.4-2 as amended by this decree; annex VI.3-2 is not reproduced there (image not included). Unamended surrounding provisions not named in this proposition were not read. Later amendments were not verified.","The extracted text replaces accented characters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-sentence. Read the original before relying on the wording.","The rest of annex VI.3-2 (the list of simple handlings in point A and the other points of B) was not read; the consolidated Codex does not reproduce this annex. Art. VI.3-54, second paragraph, of the archived consolidated Codex says the prevention measures of point B are always observed for the simple-handlings technique.","Flie does not plan or supervise asbestos removal; the relevance is records the company may keep in Flie (site, people present, training, notifications). Asbestos removal needs a recognised or listed company and a specialist prevention set-up that Flie does not replace.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e8","e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 35, Art. 64, Art. VI.3-54."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6a934385-ad2a-46ab-b4c0-70b4427d3fa4

- inputSha256: `9b267fecb7b85716d5e51b03573212c76ddf126a3c5add2b2847b282e98c3580`
- dependencyDigests: `{}`
- passages: accidents-at-work-act-1971/p-25cec757ed9375cc157ed7d7 (context), accidents-at-work-act-1971/p-c87e294c8664ceff8cd2f5ce (cited), accidents-at-work-act-1971/p-7e3a03a2cce2cae62d70cb4a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6a934385-ad2a-46ab-b4c0-70b4427d3fa4","kind":"obligation","title":"Every employer must take out accident-at-work insurance with an authorised insurer covering all its employees and all their work; contracts last at most one year (three by agreement) and renew tacitly unless terminated by registered letter at least three months before expiry (Accidents at Work Act art. 49)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"accidents-at-work-act-1971","passageId":"p-c87e294c8664ceff8cd2f5ce","quote":"De werkgever is verplicht een arbeidsongevallenverzekering aan te gaan bij een verzekeringsonderneming"},{"id":"e2","sourceId":"accidents-at-work-act-1971","passageId":"p-c87e294c8664ceff8cd2f5ce","quote":"De (verzekeringsonderneming) dekt alle bij de artikelen 7 en 8 vastgestelde risico's voor alle werknemers in dienst van een werkgever en voor alle werkzaamheden waarvoor zij door die werkgever zijn tewerkgesteld."},{"id":"e3","sourceId":"accidents-at-work-act-1971","passageId":"p-c87e294c8664ceff8cd2f5ce","quote":"De werkgever behoudt echter de mogelijkheid om het personeel van verschillende exploitatiezetels en om al het huispersoneel in zijn dienst te verzekeren bij afzonderlijke"},{"id":"e4","sourceId":"accidents-at-work-act-1971","passageId":"p-c87e294c8664ceff8cd2f5ce","quote":"De duur van de verzekeringsovereenkomst mag niet langer zijn dan"},{"id":"e5","sourceId":"accidents-at-work-act-1971","passageId":"p-c87e294c8664ceff8cd2f5ce","quote":"door een aangetekende brief die tenminste drie maanden"},{"id":"e6","sourceId":"accidents-at-work-act-1971","passageId":"p-c87e294c8664ceff8cd2f5ce","quote":"wordt deze stilzwijgend verlengd voor opeenvolgende periodes van een jaar."},{"id":"e7","sourceId":"accidents-at-work-act-1971","passageId":"p-c87e294c8664ceff8cd2f5ce","quote":"vastgesteld worden op drie jaar."},{"id":"e8","sourceId":"accidents-at-work-act-1971","passageId":"p-c87e294c8664ceff8cd2f5ce","quote":"dient de verplichte ongevallenverzekering voor zijn werknemers af te sluiten bij een (verzekeringsonderneming) met wie hij juridisch of commercieel geen enkele binding heeft."},{"id":"e9","sourceId":"accidents-at-work-act-1971","passageId":"p-c87e294c8664ceff8cd2f5ce","quote":"toegelaten is tot de arbeidsongevallenverzekering"},{"id":"e10","sourceId":"accidents-at-work-act-1971","passageId":"p-c87e294c8664ceff8cd2f5ce","quote":"Deze bepaling is niet van toepassing op de verzekeringsovereenkomsten waarvan de duur korter is dan"},{"id":"e11","sourceId":"accidents-at-work-act-1971","passageId":"p-c87e294c8664ceff8cd2f5ce","quote":"<W 2016-03-13/07, art. 682, 084; Inwerkingtreding : 23-03-2016; zie ook art. 756>"}],"actor":{"text":"Employer subject to the Accidents at Work Act.","evidenceIds":["e1"]},"action":{"text":"Takes out accident-at-work insurance with an insurance undertaking authorised for this branch in Belgium (or operating there through a branch or free provision of services) that covers the risks of arts. 7 and 8 for all its employees and all the work for which they are employed.","evidenceIds":["e1","e2","e9"]},"conditions":[{"text":"The employer may insure the staff of different operating sites, and all domestic staff, with separate insurers.","evidenceIds":["e3"]},{"text":"An employer that itself insures accidents at work must insure its own employees with an insurer with which it has no legal or commercial link.","evidenceIds":["e8"]}],"exceptions":[{"text":"The tacit renewal does not apply to insurance contracts with a duration shorter than one year.","evidenceIds":["e10"]}],"timing":[{"text":"The contract lasts at most one year (extended where needed to the next 1 January), or three years by mutual agreement, and renews tacitly for successive one-year periods unless a party objects by registered letter posted at least three months before expiry.","evidenceIds":["e4","e5","e6","e7"]}],"limitations":["Source: Accidents at Work Act of 10 April 1971 (accidents-at-work-act-1971), Justel consolidated Dutch text as archived. The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and later amendments were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-sentence. Read the original before relying on the wording.","Arts. 7 and 8 (definition of an accident at work and of a commuting accident) were not re-read for this proposition.","Flie does not hold insurance contracts; relevance is that an accident record needs the employer's insurer and policy number (see the Fedris form propositions). Consequences of being uninsured are described only in Fedris guidance (separate proposition).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-23","evidenceIds":["e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 49. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7b6e2a41-9cf8-46b7-bc51-c144bf3d02d3

- inputSha256: `3fbfd87ca5dddf60ad2ff04d1493071f0e094dda1f52bc53b9b41abae6d1da0f`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-c06938d32ff8b3cbfe6790e3 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-f16021452b9061c6423efdf5 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-8bd8a4a0eb6c2ae3d6b1a350 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-660f71dbe15d7ccba0ab2768 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-8e061aaeb0b8b2b35102ca90 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-7bd2a642b9440042f2fe8897 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7b6e2a41-9cf8-46b7-bc51-c144bf3d02d3","kind":"obligation","title":"Asbestos art. VI.4-21: undertakings sharing a simple-handling site delimit their zones and tasks","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e14","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f16021452b9061c6423efdf5","quote":"indien meerdere ondernemingen bedoeld in artikel VI.4-20 op eenzelfde werf werkzaam zijn, moeten de zones en taken van elke onderneming duidelijk afgebakend zijn;"},{"id":"e17","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e21","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-f16021452b9061c6423efdf5","quote":"Om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen, voldoet de onderneming aan de volgende voorwaarden:"},{"id":"e22","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-8e061aaeb0b8b2b35102ca90","quote":"Inwerkingtreding : 22 december 2025"}],"actor":{"text":"Undertakings in art. VI.4-20 working on the same site.","evidenceIds":["e14","e21"]},"action":{"text":"Clearly delimit each undertaking's zones and tasks.","evidenceIds":["e14"]},"timing":[{"text":"Amending decree enters into force 22 December 2025.","evidenceIds":["e17"]}],"limitations":["Amending decree of 19 December 2025; later amendments and current applicability not independently established. Some citations are fragments due to extraction encoding.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-370dc726-e0bf-4284-b1b0-f8cf59f32248","evidenceIds":["e14","e21","e17"],"note":"Independently applicable research claim retaining original version-bound evidence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e22"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VI.4-21, Art. 64."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### asbestos-codex-amendment-royal-decree-2025-12-19 p-c06938d32ff8b3cbfe6790e3 (cited by lk-0d8c6b51-09f7-482a-a25d-91b728be43f0, lk-0fe7b2c4-a28c-41d9-9184-c88e037142fa, lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09, lk-7b6e2a41-9cf8-46b7-bc51-c144bf3d02d3)

```text
Art. VI.4-20.-. Sloop of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen mogen enkel worden uitgevoerd:
1° door ondernemingen die erkend zijn overeenkomstig de bepalingen van hoofdstuk I van deze titel;
2° door ondernemingen die voldoen aan de voorwaarden om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen en die opgenomen zijn in de lijst bedoeld in artikel VI.4-23.
In afwijking van het eerste lid, mogen werkgevers die uitsluitend in hun eigen onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen willen uitvoeren, deze werkzaamheden uitvoeren als zij voldoen aan de voorwaarden bedoeld in afdeling 2 en dit melden aan de algemene directie HUA. Deze werkgevers mogen deze werkzaamheden niet bij derden uitvoeren en worden niet opgenomen op de lijst bedoeld in artikel VI.4-23.
Afdeling 2. - Voorwaarden om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-f16021452b9061c6423efdf5 (cited by lk-0d8c6b51-09f7-482a-a25d-91b728be43f0, lk-0fe7b2c4-a28c-41d9-9184-c88e037142fa, lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09, lk-7b6e2a41-9cf8-46b7-bc51-c144bf3d02d3)

```text
Art. VI.4-21.-. Om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen, voldoet de onderneming aan de volgende voorwaarden:
1° een onderneming zijn, opgericht in overeenstemming met de Belgische wetgeving of met die van een andere lidstaat van de Europese Economische Ruimte en haar hoofdzetel binnen één van de lidstaten hebben;
2° beschikken over de technische en organisatorische onderlegdheid om het referentieel te kunnen naleven bedoeld in bijlage VI.4-2, wat betreft de techniek van de eenvoudige handelingen, gericht op de door de onderneming vermelde soorten asbesthoudende materialen en hun toepassingen;
3° zorgen voor een duurzame samenwerking met de personen waarop de onderneming een beroep doet. Deze wordt vermoed aanwezig te zijn indien de personen op wie de onderneming een beroep doet met deze onderneming verbonden zijn door een arbeidsovereenkomst van onbepaalde duur, of indien hun rechtspositie eenzijdig is geregeld door de overheid, of indien het gaat om de vennoten van de onderneming die opgenomen zijn in de melding bedoeld in artikel VI.4-23;
4° erover waken dat voor de sloop- of verwijderingswerkzaamheden alleen personen bedoeld in 3° worden ingezet die de basisopleiding en de jaarlijkse bijscholingen bedoeld in de artikelen VI.3-67 tot VI.3-72 gevolgd hebben;
5° kennis hebben van de wetgeving inzake welzijn op het werk, inzonderheid boek VI, titel 2 en 3 van deze codex en het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen;
6° over een vaste plaats beschikken waar de technische installaties, arbeidsmiddelen en PBM worden opgeslagen;
7° indien meerdere ondernemingen bedoeld in artikel VI.4-20 op eenzelfde werf werkzaam zijn, moeten de zones en taken van elke onderneming duidelijk afgebakend zijn;
8° geen beroep doen op ter beschikking gestelde werknemers, voor het uitvoeren van sloop- of verwijderingswerkzaamheden;
9° indien de op de lijst opgenomen of erkende onderneming een beroep doet op onderaanneming, moeten de onderaannemers eveneens op de lijst opgenomen zijn of erkend zijn;
10° de door de algemene directie TWW nodig geachte onderzoeken ondergaan betreffende het uitvoeren van de sloop- of verwijderingswerkzaamheden zoals opgegeven in de melding;
11° beschikken over een validering van de werkmethodes die opgenomen zijn in de melding bedoeld in artikel VI.4-23, binnen twee jaar na deze melding, met blootstellingsgegevens verkregen door metingen, uitgevoerd volgens de bepalingen van titel 3 van dit boek;
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-8bd8a4a0eb6c2ae3d6b1a350 (context by lk-0d8c6b51-09f7-482a-a25d-91b728be43f0, lk-0fe7b2c4-a28c-41d9-9184-c88e037142fa, lk-7b6e2a41-9cf8-46b7-bc51-c144bf3d02d3)

```text
Art. VI.4-22.-. De onderneming houdt alle documenten, stukken en bewijzen waaruit blijkt dat aan de voorwaarden bedoeld in dit hoofdstuk is voldaan, ter beschikking van de met het toezicht belaste ambtenaren. De algemene directie HUA en de algemene directie TWW kunnen bij de onderneming te allen tijde deze documenten, stukken en bewijzen opvragen.
Afdeling 3. - Procedure om te worden opgenomen in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-0cc1987e56eea22086438cbd (context by lk-0d8c6b51-09f7-482a-a25d-91b728be43f0, lk-0fe7b2c4-a28c-41d9-9184-c88e037142fa, lk-1240fad8-feaa-4723-9656-4d4d684df986, lk-13f83b20-7a98-4a63-a650-fdba87fe650d, lk-2a786cd3-fc85-4fc7-a773-cc95eb27b2f6, lk-2f529a8b-1c7d-4c65-90a1-4c6bf85fe1a2, lk-3aed2585-4d3c-4f77-bf4b-1d5fdc684b18, lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09, lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b, lk-7b6e2a41-9cf8-46b7-bc51-c144bf3d02d3)

```text
Art. 63. In de bijlage VI.3-4 van dezelfde codex, vervangen bij dit besluit, wordt de zin "Voor metingen uitgevoerd volgens de norm NBN T96-102 bedraagt de minimum monsternemingsduur vier uur en het minimaal aangezogen volume 0,48 kubieke meter." telkens opgeheven met ingang van 21 december 2027.
HOOFDSTUK VI. - Inwerkingtreding
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-045c78685d1a0fd3205db4b9 (cited by lk-0d8c6b51-09f7-482a-a25d-91b728be43f0, lk-0fe7b2c4-a28c-41d9-9184-c88e037142fa, lk-1240fad8-feaa-4723-9656-4d4d684df986, lk-13f83b20-7a98-4a63-a650-fdba87fe650d, lk-2a786cd3-fc85-4fc7-a773-cc95eb27b2f6, lk-2f529a8b-1c7d-4c65-90a1-4c6bf85fe1a2, lk-3aed2585-4d3c-4f77-bf4b-1d5fdc684b18, lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09, lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b, lk-7b6e2a41-9cf8-46b7-bc51-c144bf3d02d3)

```text
Art. 64. Dit besluit treedt in werking op 22 december 2025.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-1c0597f8381199cfb901d061 (context by lk-0d8c6b51-09f7-482a-a25d-91b728be43f0, lk-0fe7b2c4-a28c-41d9-9184-c88e037142fa, lk-1240fad8-feaa-4723-9656-4d4d684df986, lk-13f83b20-7a98-4a63-a650-fdba87fe650d, lk-2a786cd3-fc85-4fc7-a773-cc95eb27b2f6, lk-2f529a8b-1c7d-4c65-90a1-4c6bf85fe1a2, lk-3aed2585-4d3c-4f77-bf4b-1d5fdc684b18, lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09, lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b, lk-7b6e2a41-9cf8-46b7-bc51-c144bf3d02d3)

```text
Art. 65. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Nota
(1) Verwijzingen naar het Belgisch Staatsblad:
Wet van 4 augustus 1996,
Belgisch Staatsblad van 18 september 1996;
Wet van 7 april 1999,
Belgisch Staatsblad van 20 april 1999;
Wet van 10 januari 2007,
Belgisch Staatsblad van 6 juni 2007;
Wet van 28 februari 2014,
Belgisch Staatsblad van 28 april 2014;
Wet van 20 december 2020,
Belgisch Staatsblad van 30 december 2020;
Codex over het welzijn op het werk,
Belgisch Staatsblad van 2 juni 2017;
Koninklijk besluit van 14 mei 2019,
Belgisch Staatsblad van 11 juni 2019.
BIJLAGEN.
Art. N1. Bijlage 1.
BIJLAGE I BIJ HET KONINKLIJK BESLUIT VAN 19 DECEMBER 2025 TOT WIJZIGING VAN DE CODEX OVER HET WELZIJN OP HET WERK MET BETREKKING TOT ASBEST
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-660f71dbe15d7ccba0ab2768 (context by lk-0d8c6b51-09f7-482a-a25d-91b728be43f0, lk-0fe7b2c4-a28c-41d9-9184-c88e037142fa, lk-1240fad8-feaa-4723-9656-4d4d684df986, lk-13f83b20-7a98-4a63-a650-fdba87fe650d, lk-2a786cd3-fc85-4fc7-a773-cc95eb27b2f6, lk-2f529a8b-1c7d-4c65-90a1-4c6bf85fe1a2, lk-3aed2585-4d3c-4f77-bf4b-1d5fdc684b18, lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09, lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b, lk-7b6e2a41-9cf8-46b7-bc51-c144bf3d02d3)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2025121929
Naar boven
Naar boven
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-8e061aaeb0b8b2b35102ca90 (cited by lk-0d8c6b51-09f7-482a-a25d-91b728be43f0, lk-0fe7b2c4-a28c-41d9-9184-c88e037142fa, lk-1240fad8-feaa-4723-9656-4d4d684df986, lk-13f83b20-7a98-4a63-a650-fdba87fe650d, lk-2a786cd3-fc85-4fc7-a773-cc95eb27b2f6, lk-2f529a8b-1c7d-4c65-90a1-4c6bf85fe1a2, lk-3aed2585-4d3c-4f77-bf4b-1d5fdc684b18, lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09, lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b, lk-7b6e2a41-9cf8-46b7-bc51-c144bf3d02d3)

```text
Titel
2025009525
19 DECEMBER 2025. - Koninklijk besluit tot wijziging van de codex over het welzijn op het werk met betrekking tot asbest
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 30 december 2025
Nummer: 2025009525
bladzijde: 98810
Dossiernummer: 2025-12-19/29
Inwerkingtreding : 22 december 2025
Deze tekst wijzigt de volgende tekst:
2017A10461
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-7bd2a642b9440042f2fe8897 (context by lk-0d8c6b51-09f7-482a-a25d-91b728be43f0, lk-0fe7b2c4-a28c-41d9-9184-c88e037142fa, lk-1240fad8-feaa-4723-9656-4d4d684df986, lk-13f83b20-7a98-4a63-a650-fdba87fe650d, lk-2a786cd3-fc85-4fc7-a773-cc95eb27b2f6, lk-2f529a8b-1c7d-4c65-90a1-4c6bf85fe1a2, lk-3aed2585-4d3c-4f77-bf4b-1d5fdc684b18, lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09, lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b, lk-7b6e2a41-9cf8-46b7-bc51-c144bf3d02d3)

```text
Inhoudstafel
HOOFDSTUK I. - Inleidende bepaling
```

### civil-code-1804-contracts-part p-1855ebf89754737472468b26 (context by lk-0f6a8227-3231-4f3e-8d5e-959d2fdbc539)

```text
Art. 1649sexies.[1 Wanneer de verkoper jegens de consument aansprakelijk is uit hoofde van een conformiteitsgebrek, met inbegrip van het nalaten om updates te verstrekken voor goederen met digitale elementen overeenkomstig artikel 1649ter, � 5, dat toe te schrijven is aan een persoon in een eerdere schakel van de overeenkomstenketen die tot de verkoop geleid heeft, kan hij tegen deze persoon verhaal doen op grond van zijn contractuele aansprakelijkheid met betrekking tot het consumptiegoed zonder dat een contractueel beding dat tot gevolg heeft die aansprakelijkheid te beperken of op te heffen, hem mag tegengeworpen worden.]1
----------
(1)<W 2022-03-20/05, art. 7, 028; Inwerkingtreding : 01-06-2022>
```

### civil-code-1804-contracts-part p-f530f270fbf81ae28f257e3b (cited by lk-0f6a8227-3231-4f3e-8d5e-959d2fdbc539)

```text
Art. 1649septies.[1 � 1. Een commerci�le garantie is bindend voor de garant onder de voorwaarden in het commerci�le garantiebewijs en in de daarmee samenhangende reclame die beschikbaar was ten tijde van of v��r de sluiting van de overeenkomst. Wanneer een producent de consument een commerci�le garantie van duurzaamheid voor een bepaald consumptiegoed gedurende een bepaalde periode biedt, is de producent rechtstreeks aansprakelijk jegens de consument tijdens de volledige duur van de commerci�le garantie van duurzaamheid, voor herstelling of vervanging van het consumptiegoed overeenkomstig artikel 1649quinquies, � 3, onder de in onderhavig artikel gestelde voorwaarden. Het staat de producent vrij de consument in het commerci�le duurzaamheidsgarantiebewijs gunstiger voorwaarden aan te bieden.
Indien de voorwaarden in het commerci�le garantiebewijs voor de consument minder gunstig zijn dan de voorwaarden in de desbetreffende reclame, is de commerci�le garantie bindend onder de voorwaarden die staan in de reclame betreffende de commerci�le garantie, tenzij die reclame voor de sluiting van de overeenkomst werd gecorrigeerd op dezelfde of vergelijkbare wijze waarop de reclame eerder was gemaakt.
� 2. Het commerci�le garantiebewijs wordt aan de consument verstrekt op een duurzame gegevensdrager, uiterlijk op het tijdstip van de levering van het consumptiegoed. Het commerci�le garantiebewijs wordt in duidelijke en begrijpelijke taal opgesteld en in een taal die de consument begrijpt. Het garantiebewijs bevat:
1� een duidelijke verklaring dat de consument bij wet recht heeft op kosteloze remedies van de verkoper in geval van een conformiteitsgebrek van het consumptiegoed en dat die remedies niet worden aangetast door de commerci�le garantie;
2� de naam en het adres van de garant;
3� de procedure die de consument moet volgen om de uitvoering van de commerci�le garantie te verkrijgen;
4� de aanduiding van het onder de commerci�le garantie vallende consumptiegoed, en
5� de commerci�le garantievoorwaarden.
� 3. Niet-naleving van paragraaf 2 heeft geen invloed op de bindende aard van de commerci�le garantie voor de garant.]1
----------
(1)<W 2022-03-20/05, art. 8, 028; Inwerkingtreding : 01-06-2022>
```

### civil-code-1804-contracts-part p-47892035ea1b77ca16f1c3a8 (context by lk-0f6a8227-3231-4f3e-8d5e-959d2fdbc539)

```text
Art. 1649octies.<Ingevoegd bij W 2004-09-01/38, art. 3, Inwerkingtreding : 01-01-2005> Zijn nietig, contractuele bedingen of afspraken overeengekomen vooraleer het [1 conformiteitsgebrek]1 aan de verkoper door de consument ter kennis is gebracht, en waardoor, [1 ten nadele van laatstgenoemde, de rechten die de consument uit deze afdeling put, worden uitgesloten, ervan wordt afgeweken of de gevolgen ervan worden gewijzigd. De verkoper en de consument kunnen evenwel contractuele bedingen overeenkomen die verder gaan dan de wettelijke bescherming]1.
Een beding dat de wet van een Staat die geen lid is van de Europese Unie op een overeenkomst beheerst door deze afdeling toepasselijk verklaart, is nietig wat betreft de in deze afdeling geregelde aangelegenheden, wanneer bij gebreke van dat beding de wet van een lidstaat van de Europese Unie toepasselijk zou zijn en die wet de consument in genoemde aangelegenheden een hogere bescherming verleent.
----------
(1)<W 2022-03-20/05, art. 9, 028; Inwerkingtreding : 01-06-2022>
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-b12e968de7823b910b833661 (context by lk-0fe7b2c4-a28c-41d9-9184-c88e037142fa, lk-13f83b20-7a98-4a63-a650-fdba87fe650d, lk-2a786cd3-fc85-4fc7-a773-cc95eb27b2f6, lk-2f529a8b-1c7d-4c65-90a1-4c6bf85fe1a2, lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09)

```text
Art. 42. In artikel VI.4-3 van dezelfde codex worden volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "deze titel" vervangen door de woorden "dit hoofdstuk" en worden de woorden "waarbij belangrijke hoeveelheden asbest kunnen vrijkomen," opgeheven;
2° het tweede lid wordt opgeheven.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-e64752d0d4feb172021e1518 (cited by lk-0fe7b2c4-a28c-41d9-9184-c88e037142fa, lk-13f83b20-7a98-4a63-a650-fdba87fe650d, lk-2a786cd3-fc85-4fc7-a773-cc95eb27b2f6, lk-2f529a8b-1c7d-4c65-90a1-4c6bf85fe1a2)

```text
Art. 43. In artikel VI.4-4 van dezelfde codex worden de volgende wijzigingen aangebracht:
1° de woorden "De aanvrager moet" worden vervangen door de woorden "Om erkend te worden, voldoet de aanvrager aan de volgende voorwaarden";
2° in de bepaling onder 1° worden de woorden "indien het een onderneming betreft, opgericht zijn" vervangen door de woorden "een onderneming zijn, opgericht";
3° in de Nederlandse tekst worden in de bepaling onder 3° de woorden "vermeld in de aanvraag" ingevoegd tussen de woorden "asbestverwijderingswerken " en ", het referentieel";
4° de bepaling onder 4° wordt vervangen als volgt:
"4° zorgen voor een duurzame samenwerking met de personen waarop de onderneming een beroep doet. Deze duurzame samenwerking wordt vermoed aanwezig te zijn indien de personen op wie de onderneming een beroep doet, met deze onderneming verbonden zijn door middel van een arbeidsovereenkomst van onbepaalde duur, of indien de rechtspositie van deze personen eenzijdig is geregeld door de overheid, of indien het gaat om de vennoten van de onderneming die in de aanvraag werden vermeld;";
5° het artikel wordt aangevuld met de bepalingen onder 7°, 8°, 9°, 10°, 11° en 12°, luidende:
"7° erover waken dat voor de sloop- of verwijderingswerkzaamheden alleen de personen bedoeld in 4° worden ingezet die de basisopleiding en de jaarlijkse bijscholingen bedoeld in de artikelen VI.3-67 tot VI.3-72 gevolgd hebben;
8° indien de aanvraag betrekking heeft op de techniek van de hermetisch afgesloten zone bedoeld in artikel VI.3-61, minstens drie personen zoals bedoeld in 7° inzetten, waarbij de opleiding van minstens één persoon moet beantwoorden aan de opleiding voor werfleider, bedoeld in artikel VI.3-68, § 1;
9° indien meerdere erkende ondernemingen op eenzelfde werf werkzaam zijn, moeten de zones en taken van elke erkende onderneming duidelijk afgebakend zijn en moet elke erkende onderneming een eigen werfleider inzetten;
10° geen beroep doen op ter beschikking gestelde werknemers voor het uitvoeren van de sloop- of verwijderingswerkzaamheden;
11° indien de erkende onderneming een beroep doet op onderaanneming, moeten alle onderaannemers eveneens erkende ondernemingen zijn;
12° de meldingen doen overeenkomstig de artikelen VI.3-27 en VI.3-28.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-a43792f916423326cfcca3d4 (context by lk-0fe7b2c4-a28c-41d9-9184-c88e037142fa, lk-13f83b20-7a98-4a63-a650-fdba87fe650d, lk-2a786cd3-fc85-4fc7-a773-cc95eb27b2f6, lk-2f529a8b-1c7d-4c65-90a1-4c6bf85fe1a2)

```text
Art. 44. In artikel VI.4-5, § 1, van dezelfde codex worden de woorden "leidend ambtenaar" vervangen door de woorden "algemene directie".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-5c3ed0c51279998d85a6ef18 (context by lk-1240fad8-feaa-4723-9656-4d4d684df986)

```text
Wijzigingen in bijlage VI.1-1, punt A. bedoeld in artikel 2 van dit besluit.
1° De rij
"
-- -- Vezels (-asbest) (actinoliet, anthofylliet, crocidoliet, tremoliet, amosiet) * 100.000 * * C,F
"
wordt vervangen door de rij:
"
-- -- Vezels (-asbest) (chrysotiel, actinoliet, anthofylliet, crocidoliet, tremoliet, amosiet) * 100.000 tot en met 20 december 2025
10.000 tot en met 20 december 2029
2.000 vanaf 21 december 2029 * * C,F
"
2° De rij
"
-- -- Vezels (-asbest) (chrysotiel) * 100.000 * * C,F
wordt verwijderd.
Gezien om gevoegd te worden bij ons besluit van 19 december 2025 tot wijziging van de codex over het welzijn op het werk met betrekking tot asbest.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-5eb82931abe665c411d039b5 (cited by lk-1240fad8-feaa-4723-9656-4d4d684df986)

```text
Art. N2. Bijlage 2.
BIJLAGE II BIJ HET KONINKLIJK BESLUIT VAN 19 DECEMBER 2025 TOT WIJZIGING VAN DE CODEX OVER HET WELZIJN OP HET WERK MET BETREKKING TOT ASBEST
"BIJLAGE VI.3-4
De techniek van de hermetisch afgesloten zone
zoals bedoeld in de artikelen VI.3-61 tot VI.3-66
1. De werkgever treft de volgende preventiemaatregelen
1.A De werkzone:
1° de werkzone wordt met een dubbele luchtdichte laag afgesloten. De twee lagen worden zo aangebracht dat ze makkelijk van elkaar kunnen verwijderd worden zonder de hermetische afsluiting teniet te doen. Een reeds bestaande luchtdichte afsluiting, zoals een muur, vloer of zoldering mag beschouwd worden als een buitenste laag.
Indien deze afsluiting om technische of veiligheidsredenen niet uitvoerbaar is, wordt dit omstandig in het werkplan gemotiveerd;
2° alle apparatuur die zich in de werkzone bevindt wordt na uitschakeling en nadat ze is afgekoeld uit deze werkzone verwijderd of luchtdicht ingepakt;
3° het elektriciteitsnet wordt uitgeschakeld, tenzij dit om technische of veiligheidsredenen niet mogelijk is;
4° de toegang tot de werkzone wordt beperkt door een inkomsluis die uit minstens drie afzonderlijke afdelingen bestaat: een buitenste afdeling, een tussenafdeling, voorzien van een douchecel, en een binnenste afdeling;
5° er wordt een afzonderlijke materiaalsluis voorzien waarvan het gebruik in het punt 1.D, 3° wordt omschreven;
6° vóór het begin van de werken wordt met een rooktest of een evenwaardige test de luchtdichtheid van de afsluiting van de werkzone gecontroleerd.
Deze test wordt uitgevoerd vóór de werkzone in onderdruk wordt gebracht.
Voor het uitvoeren van de test worden de minst schadelijke producten gebruikt. De nodige maatregelen worden genomen om de blootstelling van de werknemers aan de rook te beperken;
7° de werkzone wordt 24 uur op 24 in blijvende onderdruk gehouden tussen min tien en min veertig Pascal, met één of meer centrale afzuiginrichtingen die de lucht filteren door middel van een absoluutfilter. Deze onderdruk wordt gedurende de werkzaamheden continu geregistreerd.
Het afzuigsysteem zorgt voor een totale verversing van de lucht in de werkruimte van minimum vier tot tien keer per uur. De werkgever bepaalt vooraf de luchtverversingssnelheid, rekening houdend met de beroepsblootstellingsgrenswaarde en het maximaal toelaatbare blootstellingsniveau in de afgesloten zone, dat varieert naargelang de beschermingsfactor van de gekozen adembescherming.
Hiervan kan om technische redenen afgeweken worden mits opname in het werkplan van een omstandige motivering, alsook een lijst van de bepalingen waarvan wordt afgeweken. De efficiëntie van de absoluutfilter en van de afzuiging wordt minstens dagelijks gecontroleerd aan de hand van luchtmetingen zoals bepaald in het punt 1.B. De afzuiginrichting voert de gefilterde lucht rechtstreeks naar de buitenlucht;
8° bij het betreden van de werkzone wordt in de buitenste afdeling de werkkledij gewisseld met de PBM waaronder de ademhalingstoestellen. Vervolgens wordt de werkzone betreden via de tussenafdeling en de binnenste afdeling;
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-25af44541646766b22ff1769 (cited by lk-1240fad8-feaa-4723-9656-4d4d684df986)

```text
9° bij het verlaten van de werkzone ontkleedt men zich vooreerst volledig in de binnenste afdeling, maar houdt men voorlopig het ademhalingstoestel aan. De overige PBM worden onmiddellijk opgeborgen in een luchtdichte zak en achtergelaten in deze afdeling. Vervolgens wordt de tussenafdeling betreden die voorzien is van een douchecel met warm water. Hier wordt een douche genomen waarbij aanvankelijk het ademhalingstoestel wordt aangehouden. Na de eerste douche met masker op wordt de afsluitdop op de P3-filter gezet (langs de aanzuigkant) en wordt het masker afgezet. Vervolgens wordt een tweede douche genomen en wordt het masker grondig afgespoeld. De P3-filter wordt losgeschroefd van het masker en in een asbestafvalzak opgeborgen. Vervolgens gaat men met het gereinigde masker naar de buitenste afdeling (propere zone) om zich aldaar af te drogen en aan te kleden.
Deze drie afdelingen staan in onderdruk ten opzichte van de omgeving buiten de werkzone en zij worden dagelijks gereinigd;
10° tijdens de werken wordt de blootstelling van de asbestverwijderaars in zone bepaald. Er worden eveneens dagelijks metingen van het asbest in de omgevingslucht uitgevoerd zoals bepaald in het punt 1.B;
11° bij het einde van de werkzaamheden wordt de luchtdichte afsluiting van de werkzone volgens de onderstaande procedure afgebouwd (elke stap kan slechts genomen worden nadat aan de vereisten van de vorige stap is voldaan).
De procedure wordt uitgevoerd door een door de werkgever aangeduide bevoegde persoon.
- Alvorens de zone te betreden, wordt de toestand van de werkzone door de vensters of via de camera geïnspecteerd. Deze moet schoon en droog zijn, en met voldoende verlichting en arbeidsmiddelen zijn uitgerust, om een grondige inspectie toe te laten. Er mag geen asbestafval meer aanwezig zijn. Afwijkingen zijn toegestaan in geval van technische overmacht (bijvoorbeeld in geval van natte ondergrond of te grote stukken om buiten de zone te brengen). De bevindingen van deze inspectie, alsook de eventuele bovenvermelde afwijkingen, worden in het verslag over de vrijgaveprocedure opgenomen.
- Er wordt een visuele inspectie binnen de zone uitgevoerd. Hierbij wordt nagegaan of aan de volgende criteria is voldaan:
* de volledige uitvoering van de geplande werken;
* de volledige verwijdering van het asbesthoudend materiaal op het onderliggende dragermateriaal. Indien een volledige verwijdering (bijvoorbeeld op poreuze oppervlaktes) technisch onmogelijk is, mag het resterende asbest met een permanent fixatiemiddel worden gefixeerd. Deze actie moet vermeld worden in het verslag over de vrijgaveprocedure. De visuele inspectie kan verdergezet worden na het aanbrengen en drogen van het fixatiemiddel;
* de afwezigheid van zichtbare resten asbesthoudend materiaal in zone en sluizen;
De bevindingen van de visuele inspectie binnen de zone worden in het verslag over de vrijgaveprocedure opgenomen.
- Indien niet aan bovenvermelde criteria is voldaan, worden de verwijderings- of de schoonmaakwerkzaamheden hervat.
- Indien aan bovenvermelde criteria is voldaan, verstrekt de door de werkgever aangeduide bevoegde persoon aan de werkgever een geschreven verklaring waarin hij bevestigt dat een visuele inspectie werd uitgevoerd en dat hij heeft vastgesteld dat aan de voornoemde voorwaarden werd voldaan. Het laboratorium dat de metingen uitvoert, ontvangt een afschrift van deze verklaring.
- Na de visuele inspectie en voorafgaand aan de vrijgavemeting wordt enkel op de plasticfolie aan de binnenkant van de luchtdichte afsluiting, bedoeld in 1°, een fixatielaag aangebracht zoals aangegeven in de gebruiksaanwijzing van de fabrikant. Deze fixatielaag wordt ook aangebracht op oppervlakken waarop stof aanwezig is dat geen asbest bevat maar dat de metingen kan verstoren. De oppervlaktes waarop een fixatielaag werd aangebracht en de gebruikte hoeveelheid fixatiemiddel worden in het verslag over de vrijgaveprocedure vermeld.
- Na het drogen van deze laag wordt de binnenste laag van de afsluiting verwijderd.
- Na verwijdering van de binnenste laag worden metingen, zoals bedoeld in 12°, uitgevoerd door een werknemer van het laboratorium bedoeld in artikel VI.3-18 dat instaat voor het uitvoeren van de metingen.
- Wanneer blijkt dat de bovengrens van het betrouwbaarheidsinterval van de meting van de concentratie van asbestvezels onder één tiende van de grenswaarde ligt, mag het resterende gedeelte van de afsluiting worden verwijderd en mag de lucht in de werkzone in onmiddellijk contact gebracht worden met de omgevingslucht.
12° de metingen, vereist voor het verwijderen van de rest van de luchtdichte afsluiting, beantwoorden aan de volgende criteria:
- tijdens de monsterneming staat de afzuiginginstallatie af en wordt de lucht verstoord om de latere werkomstandigheden te simuleren. Dit gebeurt door gebruik te maken van een stoffer, een waaier of een ventilator, en voor ruimtes groter dan 1500 m3 een bladblazer of ventilator. Deze luchtverstoringsmiddelen worden na gebruik gedecontamineerd of afgevoerd als asbesthoudend afval;
- de filterhouders worden aangebracht op een hoogte tussen 1 à 2 meter boven de vloer en hun buitenkant wordt naar beneden gericht;
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-2b95ead42a7c807bed3bb638 (cited by lk-1240fad8-feaa-4723-9656-4d4d684df986)

```text
- in verticale ruimten met belangrijke afmetingen (zoals kokers en liftkooien) worden de filterhouders geplaatst op een hoogte die representatief is voor de blootstelling van de werknemers;
- de meetapparatuur staat verspreid opgesteld over de volledige werkzone.
Het minimumaantal monsters wordt bepaald door het geheel getal dat juist lager is dan het resultaat van de volgende formule:
A1/3 - 1
"A" wordt als volgt bepaald:
1° wanneer de hoogte van de werkzone lager is dan 3 meter, of wanneer deze hoogte minstens zoveel bedraagt maar waar de blootstelling normalerwijze alleen op grondniveau gebeurt, dan is "A" de oppervlakte van de werkzone uitgedrukt in vierkante meter;
2° in de andere gevallen is "A" één derde van het volume van de werkzone uitgedrukt in kubieke meter.
Wanneer zich binnen de werkzone grote voorwerpen bevinden (zoals ketels), dan mag hun volume worden afgetrokken van het totale volume van de werkzone.
(De formule heeft geen theoretische betekenis maar is een vuistregel die toelaat het minimumaantal monsters in te schatten).
In elk geval worden er ten minste twee monsters genomen. Indien het volume van de werkzone minder dan 10 kubieke meter bedraagt, volstaat één monster.
Er dienen meer monsters te worden genomen wanneer een werkzone duidelijk is onderverdeeld, bijvoorbeeld wanneer een hele verdieping van een gebouw, met daarin verschillende kamers, de werkzone vormt of wanneer bijvoorbeeld de werkzone verschillende verdiepingen bevat. Per onderverdeling van de werkzone dient dan een meetpunt te worden voorzien waarbij de lucht tijdens de meting wordt verstoord.
Voorbeelden van het aantal te nemen monsters bij gebruik van de hierboven vermelde formule:
Oppervlakte van de werkzone in m2 of Volume van de werkzone in m3 Minimumaantal monsternemingen
<10 1
<50 150 2
200 600 4
500 1.500 6
1.000 3.000 9
5.000 15.000 16
10.000 30.000 20
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-b4c18f7cca440bd9c3c1f554 (cited by lk-1240fad8-feaa-4723-9656-4d4d684df986)

```text
Voor metingen uitgevoerd volgens de norm NBN T96-102 bedraagt de minimum monsternemingsduur vier uur en het minimaal aangezogen volume 0,48 kubieke meter.
Voor metingen uitgevoerd volgens de norm NBN ISO 14966:2021 bedraagt de minimum monsternemingsduur vier uur en worden het debiet en de te tellen beeldvelden zodanig gekozen dat de bepaalbaarheidsgrens 200 vezels/m3 bedraagt (bijvoorbeeld een monsternemingsduur van 4 uur aan 8 liter/minuut waarbij 240 beeldvelden worden geteld).
Indien vier of minder monsternemingen gebeuren, ligt de bovengrens van het betrouwbaarheidsinterval van alle resultaten beneden één tiende van de grenswaarde.
Indien meer dan vier monsternemingen gebeuren, ligt de bovengrens van het betrouwbaarheidsinterval voor alle resultaten onder 12% van de grenswaarde en voor tenminste 80 % van deze resultaten onder één tiende van de grenswaarde.
Wordt aan deze voorwaarden niet voldaan, dan wordt de zone opnieuw gereinigd en worden de metingen daarna overgedaan.
Een afgevaardigde van het laboratorium bedoeld in artikel VI.3-18, waaraan de metingen worden toevertrouwd, is voortdurend aanwezig tijdens de metingen om toezicht te houden op de monsternemingen.
De voortdurende aanwezigheid van deze afgevaardigde kan vervangen worden door het inzetten van gepaste middelen om controle uit te oefenen op het verloop van de monsternemingen, op het zich voordoen van incidenten en op de toegang van derden tot de installatie en de bijhorende uitrustingen.
Het beginnen en het stopzetten van de monsterneming wordt door de afgevaardigde zelf van het laboratorium bedoeld in artikel VI.3-18 uitgevoerd.
1.B Metingen van de concentratie van asbestvezels in de omgevingslucht
Tijdens de werken worden per achturige werkdag metingen van de concentratie van asbestvezels in de omgevingslucht uitgevoerd op de volgende plaatsen:
- de buitenste afdeling van de inkomsluis;
- de uitgang(en) van de afzuiginrichting(en);
- de uitgang van de materiaalsluis;
- op nader te bepalen kritieke plaatsen, afhankelijk van de plaatselijke omstandigheden.
Het resultaat van deze analyses, uitgedrukt als bovengrens van het betrouwbaarheidsinterval, mag niet hoger liggen dan één tiende van de grenswaarde.
Voor metingen uitgevoerd volgens de norm NBN T96-102 bedraagt de minimum monsternemingsduur vier uur en het minimaal aangezogen volume 0,48 kubieke meter.
Voor de metingen uitgevoerd volgens de norm NBN ISO 14966:2021 bedraagt de minimum monsternemingsduur vier uur en worden het debiet en de te tellen beeldvelden zodanig gekozen dat de bepaalbaarheidsgrens 200 vezels/m3 bedraagt (bijvoorbeeld een monsternemingsduur van 4 uur aan 8 liter/minuut waarbij 240 beeldvelden worden geteld).
De werkgever bepaalt vooraf welke maatregelen zullen genomen worden wanneer de meting van de concentratie aan asbestvezels in de omgevingslucht hoger is dan één tiende van de grenswaarde.
Elke overschrijding van deze concentratie wordt in het werfregister, bedoeld in artikel VI.3-65, genoteerd, samen met de maatregelen die door de werkgever worden genomen. Indien er een overschrijding is van de grenswaarde uitgedrukt als bovengrens van het betrouwbaarheidsinterval wordt de met het toezicht belaste ambtenaar hiervan op de hoogte gesteld evenals van de meetresultaten en de maatregelen die door de werkgever werden genomen.
Een afgevaardigde van het laboratorium bedoeld in artikel VI.3-18, aan wie de metingen worden toevertrouwd, is voortdurend aanwezig tijdens de metingen om toezicht te houden op de monsternemingen.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-7369491d43cda0a5e5d451d5 (context by lk-1240fad8-feaa-4723-9656-4d4d684df986)

```text
1.C Gebruik van ademhalingstoestellen, zoals bedoeld in artikel VI.3-63
De ademhalingstoestellen zijn ofwel van het onafhankelijke type, ofwel werken zij met luchttoevoer, ofwel bieden zij een evenwaardige bescherming door een combinatie van overdruk met totale filtering van de lucht.
De werkgever stelt voor de ademhalingstoestellen een sluitende procedure op die garanties biedt voor de individuele en volledige bescherming van elke werknemer, alsook een onderhoudsprocedure die volledige garanties biedt voor een correct functioneren ervan tussen de onderhoudsbeurten. Deze procedures worden schriftelijk vastgesteld en gemotiveerd. Ze worden voor advies aan het Comité voorgelegd.
1.D Te volgen werkwijze bij verwijdering
1° de stofemissie binnen de werkzone wordt zoveel mogelijk beperkt. Dit betekent inzonderheid dat het materiaal grondig wordt bevochtigd vóór het verwijderd wordt. Bij het bevochtigen wordt de hoeveelheid water zo gedoseerd dat geen water vanuit de werkzone naar buiten dringt en dat er geen plassen in de werkzone blijven staan. Indien om technische redenen of veiligheidsredenen het vochtig verwijderen niet uitvoerbaar is, wordt dit omstandig in het werkplan gemotiveerd;
2° er wordt gelijke tred gehouden met het losmaken van het materiaal en het verwijderen ervan door opzuigen of verpakken zodat verder geen verontreiniging binnen de werkzone wordt veroorzaakt;
3° het asbestafval wordt verpakt in stofdichte verpakkingen. Deze worden gesloten en door manuele druk voldoende ontlucht om het risico op scheuren te voorkomen. Dit afval wordt verwijderd langs een andere weg dan die welke door de werknemers wordt gebruikt om zich in en uit de hermetische zone te begeven, en met name via een materiaalsluis met watergordijn. De verpakkingen worden vervolgens van een tweede verpakking voorzien. Die dubbele verpakking wordt hermetisch gesloten, geëtiketteerd volgens de bijlage van het koninklijk besluit van 23 oktober 2001 en volledig stofvrij en zonder beschadiging buiten de materiaalsluis opgevangen.
Alle in de werkzone gebruikt materiaal dat niet gemakkelijk ontstoft kan worden, wordt als afval beschouwd.
2. Inhoud van het werfregister, zoals bedoeld in artikel VI.3-65
Het werfregister bevat de volgende rubrieken:
1. de identiteit van de persoon belast met de leiding van de werkzaamheden op de bouwplaats;
2. een afschrift van de formulieren voor de gezondheidsbeoordeling van alle werknemers die betrokken zijn bij de sloop of verwijdering van asbest of asbesthoudende materialen, uitgevoerd met de techniek van de hermetisch afgesloten zone;
3. de vaststellingen gemaakt tijdens de rooktest, bedoeld in punt 1.A, 6° van deze bijlage;
4. de bijzondere maatregelen die door de ambtenaar belast met het toezicht worden opgelegd of toegelaten, rekening houdend met de technische kenmerken van de bouwplaats of het uit te voeren werk en met de aard van het risico voor de werknemers;
5. de verslagen van de metingen, bedoeld in punt 1.A, 11°, derde streep en punt 1.B;
6. het verslag van de incidenten die zich tijdens de werkzaamheden hebben voorgedaan en die een besmetting van de inkomsluizen of aangrenzende zones of een blootstelling van de werknemers hebben veroorzaakt;
7. de overschrijdingen van één tiende van de grenswaarde en van de grenswaarde uitgedrukt als bovengrens van het betrouwbaarheidsinterval en de maatregelen die werden genomen;
8. de dagelijkse vermelding van de naam van de werknemers die op de bouwplaats aanwezig zijn, alsook van het beginuur en het einduur van hun dagtaken en van de aard van de uitgevoerde activiteit;
9. de naam van de bezoekers en hun functie;
10. eventuele opmerkingen van de met het toezicht belaste ambtenaren.
```

### wellbeing-at-work-code-2017 p-6f6d3ef237452751611baaf4 (context by lk-1240fad8-feaa-4723-9656-4d4d684df986)

```text
Art. VI.3-64. De na te leven werkwijze bij verwijdering is opgenomen in bijlage VI.3-4, 1.D.
De beschrijving van de maatregelen bedoeld in bijlage VI.3-4,1.A, tot 1.D, wordt toegevoegd aan het werkplan bedoeld in artikel VI.3-51.
```

### wellbeing-at-work-code-2017 p-746fca20efb77037e88be0e6 (cited by lk-1240fad8-feaa-4723-9656-4d4d684df986)

```text
Art. VI.3-65. Tijdens de werkzaamheden houdt de werkgever die de werken uitvoert op de arbeidsplaats een werfregister bij. De inhoud is bepaald in bijlage VI.3-4, 2.
Dit werfregister wordt ter beschikking gehouden van het Comit� voor inzage.
```

### wellbeing-at-work-code-2017 p-d4673e9953f63912e2780462 (context by lk-1240fad8-feaa-4723-9656-4d4d684df986)

```text
Art. VI.3-66. De werkgever organiseert de arbeidstijd volgens de bepalingen van bijlage VI.3-4, 3, na voorafgaand advies van het Comit�.
Afdeling 6. [1 - Specifieke opleiding voor werknemers belast met het slopen en verwijderen van asbest of asbesthoudende materialen]1
----------
(1)<KB 2025-12-19/29, art. 32, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-1240fad8-feaa-4723-9656-4d4d684df986, lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09, lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2017042827
Naar boven
Naar boven
```

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-1240fad8-feaa-4723-9656-4d4d684df986, lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09, lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b)

```text
Titel
2017A10461
28 APRIL 2017. - Codex over het welzijn op het werk (2017)(NOTA : Raadpleging van vroegere versies vanaf 02-06-2017 en tekstbijwerking tot 03-06-2026)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 juni 2017
Nummer: 2017A10461
bladzijde: 60905
Dossiernummer: 2017-04-28/27
Inwerkingtreding : 12 juni 2017
33 gearchiveerde versies
24 uitvoeringbesluiten
```

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-1240fad8-feaa-4723-9656-4d4d684df986, lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09, lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### aggravated-risk-royal-decree-2008-12-23 p-84a68b08db3e2bd92d097e8d (context by lk-2c1925f8-e4ec-4bd8-820a-98f982952705)

```text
Art. 4.[1 § 1. Binnen dertig dagen na de ontvangst van de kennisgeving van Fedris bedoeld in artikel 3 notificeert de betrokken verzekeringsonderneming met een aangetekende brief het bestaan van een verzwaard risico aan de werkgever.
De brief van de verzekeringsonderneming vermeldt de elementen opgenomen in de kennisgeving van Fedris, de berekening van de contributie, de termijn voor betaling en de gevolgen op de contractuele verplichtingen zoals die uit de toepassing van artikel 49ter van de wet voortvloeien.
§ 2. Als een preventie-instituut werd aangesteld, notificeert Fedris binnen de dertig dagen na de kennisgeving aan het preventie-instituut bedoeld in artikel 3 met een aangetekende brief het bestaan van een verzwaard risico aan de werkgever.
De brief van Fedris vermeldt de berekening van de contributie, de termijn voor betaling, de informatie met betrekking tot de betaling en het feit dat er na betaling een samenwerking zal worden opgezet met het aangewezen preventie-instituut om een preventieplan op te stellen voor een periode van 3 jaar.]1
----------
(1)<KB 2023-11-26/03, art. 1, 009; Inwerkingtreding : 16-12-2023>
```

### aggravated-risk-royal-decree-2008-12-23 p-023c0d8484e8404dd0739f07 (cited by lk-2c1925f8-e4ec-4bd8-820a-98f982952705)

```text
Art. 4/1.[1 [5 De ondernemingen zoals bedoeld in artikel 2, laatste lid, hebben de mogelijkheid om met een aangetekende brief een gemotiveerd bezwaar aan te tekenen bij het beheerscomité voor de arbeidsongevallen vóór de vervaldag van de betaling van de forfaitaire contributie.
Een bezwaar kan worden ingediend indien :
1° de toestand van verzwaard risico uit activiteiten voortkomt die verschillen van de activiteiten die door de andere ondernemingen uit de activiteitensector waartoe ze behoren uitgeoefend worden;
2° het risico dat aan de oorsprong lag van deze toestand verdwenen is uit de onderneming op het moment van de notificatie;
3° de onderneming voldoende maatregelen heeft genomen om arbeidsongevallen te voorkomen. Dit bezwaar is ontvankelijk als de onderneming het bewijs levert :
a) van aantoonbare maatregelen inzake ongevallenpreventie de afgelopen 3 jaar;
b) dat de afgelopen drie jaar risicoanalyses en specifieke ongevalsanalyses werden gemaakt in de onderneming en op basis daarvan preventiemaatregelen werden genomen;
c) dat over de maatregelen in a) en b) overlegd werd met het comité voor de preventie en bescherming op het werk of, bij gebrek daaraan, de vakbondsafvaardiging indien aanwezig in de onderneming;
d) dat, indien bij de specifieke ongevalsanalyses onder punt b) vermeld, tekorten in de opleiding werden vastgesteld, opleidingen in dit verband werden georganiseerd, met vermelding van de nominatieve lijst van de deelnemers en de lesgevers en de gedane investeringen;
e) dat eventuele andere investeringen in preventie werden gedaan.
4° de situatie van een verzwaard risico het gevolg is van een of meer ongevallen waarop het preventiebeleid van de onderneming geen enkele invloed kan hebben aangezien de oorzaak ervan totaal buiten de onderneming ligt en deze laatste over geen enkel middel beschikt om het ongeval te voorkomen. Dit bezwaar is ontvankelijk als de onderneming na herberekening van haar risico-index, met uitsluiting van de ongevallen waarvoor het bezwaar is ingediend, niet meer voldoet aan de criteria voor selectie als verzwaarde risico.]5
[4 Fedris geeft de betrokken verzekeringsonderneming of het preventie-instituut onmiddellijk kennis van de datum waarop het bezwaar ingediend werd en stuurt hen een kopie van het gemotiveerd bezwaar.]4
Het bezwaar schorst de inning van de forfaitaire contributie vanaf de indiening van het beroep tot de datum van de notificatie van de beslissing van het [3 beheerscomité voor de arbeidsongevallen]3.
[2 Fedris]2 deelt op dezelfde datum en per aangetekende brief, binnen drie maanden na de datum van de indiening van het bezwaar de beslissing van het [3 beheerscomité voor de arbeidsongevallen]3 mee aan de werkgever en aan de betrokken verzekeringsonderneming [4 of het preventie-instituut]4.]1
----------
(1)<Ingevoegd bij KB 2011-11-30/02, art. 1, 003; Inwerkingtreding : 17-12-2011>
(2)<KB 2017-11-23/22, art. 202, 006; Inwerkingtreding : 01-01-2017>
(3)<KB 2017-11-23/22, art. 205, 006; Inwerkingtreding : 01-01-2017>
(4)<KB 2019-09-19/05, art. 4, 007; Inwerkingtreding : 12-10-2019>
(5)<KB 2021-10-10/01, art. 2, 008; Inwerkingtreding : 28-10-2021>
```

### aggravated-risk-royal-decree-2008-12-23 p-59ce7e1e2dbb82c4bdd25920 (context by lk-2c1925f8-e4ec-4bd8-820a-98f982952705)

```text
Art. 5.De contributie is verschuldigd voor het jaar waarin de verzekeringsonderneming [1 of [2 Fedris]2]1 overeenkomstig artikel 4 het bestaan van een verzwaard risico notificeert aan de werkgever.
De contributie wordt zonder tussenpersoon betaald aan de betrokken verzekeringsonderneming [1 of [2 aan Fedris]2]1. Indien echter op 1 januari van het erop volgend jaar een verzekeringscontract aanvangt bij een andere verzekeringsonderneming, dient de betaling vanaf die datum te geschieden aan deze laatste verzekeringsonderneming.
[2 Fedris kan, in afwijking van het tweede lid, de invordering van de onbetaalde contributie, opslag en verwijlintresten toevertrouwen aan de Administratie van de Federale Overheidsdienst Financiën belast met de inning en invordering van fiscale en niet-fiscale schulden overeenkomstig artikel 3 en volgende van de domaniale wet van 22 december 1949.
De door de bovengenoemde Administratie ingevorderde bedragen worden aan Fedris overgemaakt onder aftrek van de eventuele kosten.]2
De contributie wordt forfaitair vastgesteld op basis van de grootte van de onderneming. Zij bedraagt 3.000 euro voor de ondernemingen met minder dan 50 voltijdse equivalenten en wordt verhoogd met 2.000 euro per bijkomende schijf van 50 voltijdse equivalenten, maar wordt beperkt tot 15.000 euro. Het aantal voltijdse equivalenten vastgesteld overeenkomstig artikel 2, vijfde lid, is dat van het laatste jaar van de observatieperiode.
De bedragen bedoeld in het vorig lid en in artikel 49bis, zesde lid, van de wet worden op 1 januari van ieder jaar en voor het eerst op 1 januari 2010 gekoppeld aan de schommelingen van het indexcijfer van de consumptieprijzen overeenkomstig de bepalingen van het koninklijk besluit van 20 juli 2000 betreffende de uniformering van de spilindexen in de sociale materies ter gelegenheid van de invoering van de euro. De voormelde bedragen zijn gekoppeld aan de vereffeningscoëfficiënt van kracht op 1 januari 2009.
----------
(1)<KB 2019-09-19/05, art. 5, 007; Inwerkingtreding : 12-10-2019>
(2)<KB 2023-11-26/03, art. 2, 009; Inwerkingtreding : 16-12-2023>
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-4e77f5ed160eee6f8c05769b (context by lk-3aed2585-4d3c-4f77-bf4b-1d5fdc684b18)

```text
Art. 29. In artikel VI.3-59 van dezelfde codex worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt vervangen als volgt:
"Tijdens het werken met couveusezakken voert het laboratorium bedoeld in artikel VI.3-18 per achturige werkdag minstens één representatieve persoonlijke meting per representatieve blootstellingsgroep en minstens één omgevingsmeting uit.";
2° in het tweede lid worden de woorden "0,01 vezels per cm3" vervangen door de woorden "één tiende van de grenswaarde".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-37ab19d80d90488fdadc88aa (cited by lk-3aed2585-4d3c-4f77-bf4b-1d5fdc684b18)

```text
Art. 30. In artikel VI.3-61, van dezelfde codex worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, tweede lid, worden de woorden "of zijn afgevaardigde" opgeheven;
2° in paragraaf 2 worden het derde en het vierde lid vervangen als volgt:
"Nadat de goedkeuring bedoeld in het tweede lid werd verkregen, wordt deze gevoegd bij het werkplan, en worden de werken gemeld overeenkomstig artikel VI.3-27.
Deze goedkeuring is enkel geldig voor de onderneming die deze heeft aangevraagd en voor de werf waarvoor deze werd aangevraagd.";
3° het artikel wordt aangevuld met een paragraaf 3, luidende:
" § 3. Indien door de aard van de constructie een beroep moet gedaan worden op medewerkers met bijzondere competenties, worden de gegevens van deze medewerkers en de relevante opleiding met betrekking tot het uitvoeren van werken met mogelijke blootstelling aan asbest die ze gevolgd hebben of voor de aanvang van de werken zullen volgen, eveneens in het werkplan vermeld.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-3eb57eb022d1dd81993d1579 (context by lk-3aed2585-4d3c-4f77-bf4b-1d5fdc684b18)

```text
Art. 31. In artikel VI.3-62, tweede lid, van dezelfde codex worden de woorden "erkende laboratorium of de erkende laboratoria" vervangen door de woorden "laboratorium of de laboratoria bedoeld in artikel VI.3-18".
```

### wellbeing-at-work-code-2017 p-296fdba47166381747822a1e (context by lk-3aed2585-4d3c-4f77-bf4b-1d5fdc684b18)

```text
Art. VI.3-60. De werkgever stelt, v��r de uitvoering van de werken, de maatregelen vast die zullen genomen worden in noodsituaties.
Het is verboden de werken aan te vatten of verder te zetten wanneer vastgesteld wordt dat niet voldaan is aan de voorwaarden zoals bedoeld in artikel VI.3-55, � 1.
Afdeling 5. - De hermetisch afgesloten zone
```

### wellbeing-at-work-code-2017 p-59ab263d900a790e2990faf5 (cited by lk-3aed2585-4d3c-4f77-bf4b-1d5fdc684b18)

```text
Art. VI.3-61.[1 � 1.]1 Alle sloop- en verwijderingswerkzaamheden van asbest of asbesthoudende materialen die niet voorzien zijn in de afdelingen 3 en 4 van dit hoofdstuk, worden uitgevoerd volgens de methode van de hermetisch afgesloten zone.
Hiertoe neemt de werkgever preventiemaatregelen met betrekking tot de werkzone, waarvan de inhoud is bepaald in bijlage VI.3-4, 1.A.
[1 � 2. In afwijking van paragraaf 1, kan een andere methode toegepast worden indien het bijzondere constructies betreft waar de opstelling van een hermetische zone technisch niet haalbaar is.
In dat geval legt de werkgever die de sloop- en verwijderingswerken zal uitvoeren de volgende documenten ter goedkeuring voor aan de leidend ambtenaar TWW [2 ...]2:
1� de motivering waarom de opstelling van een hermetische zone technisch niet haalbaar is;
2� een beschrijving van de andere methode die hij zal toepassen en een motivering die aantoont dat deze andere methode minstens een equivalent beschermingsniveau garandeert;
3� een werkplan.
[2 Nadat de goedkeuring bedoeld in het tweede lid werd verkregen, wordt deze gevoegd bij het werkplan, en worden de werken gemeld overeenkomstig artikel VI.3-27.
Deze goedkeuring is enkel geldig voor de onderneming die deze heeft aangevraagd en voor de werf waarvoor deze werd aangevraagd.]2]1
[2 � 3. Indien door de aard van de constructie een beroep moet gedaan worden op medewerkers met bijzondere competenties, worden de gegevens van deze medewerkers en de relevante opleiding met betrekking tot het uitvoeren van werken met mogelijke blootstelling aan asbest die ze gevolgd hebben of voor de aanvang van de werken zullen volgen, eveneens in het werkplan vermeld.]2
----------
(1)<KB 2023-02-12/02, art. 11, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 30, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-fff5aa897918b53ab0eca300 (context by lk-3aed2585-4d3c-4f77-bf4b-1d5fdc684b18)

```text
Art. VI.3-62.[1 Tijdens de werken worden dagelijks metingen van de concentratie aan asbestvezels in de omgevingslucht uitgevoerd, volgens de bepalingen van de bijlage VI.3-4, 1.B, alsook de andere metingen vermeld in deze bijlage.
Wanneer de werken uitgevoerd worden bij een werkgever, stelt de werkgever-opdrachtgever het [2 laboratorium of de laboratoria bedoeld in artikel VI.3-18]2 voor deze metingen aan. Voorafgaand aan deze aanstelling wordt advies aan het Comit� gevraagd. De werkgever die de sloop- en verwijderingswerken zal uitvoeren kan de werken niet beginnen indien de werkgever-opdrachtgever geen laboratorium heeft aangesteld.]1
----------
(1)<KB 2023-02-12/02, art. 12, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 31, 033; Inwerkingtreding : 22-12-2025>
```

### civil-code-1804-contracts-part p-f5a1cbd5de4c265b3112fa72 (context by lk-434abf3e-0498-4e96-918e-ff1288424a9b)

```text
Art. 1649. Deze vordering kan niet worden ingesteld wat betreft verkopingen die op rechterlijk gezag geschieden.
Afdeling IV. Bepalingen met betrekking tot de verkopen aan consumenten. <Ingevoegd bij W 2004-09-01/38, art. 3, Inwerkingtreding : 01-01-2005>
```

### civil-code-1804-contracts-part p-408a2115709d8832aecb3210 (cited by lk-434abf3e-0498-4e96-918e-ff1288424a9b)

```text
Art. 1649bis.[1 � 1er. Voor de toepassing van deze afdeling wordt verstaan onder:
1� "consument": iedere natuurlijke persoon die handelt voor doeleinden buiten zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit;
2� "verkoper": iedere natuurlijke persoon of rechtspersoon, ongeacht of deze privaat of publiek is, die handelt, mede via een andere persoon die namens hem of voor zijn rekening optreedt, in het kader van zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit;
3� "producent": een fabrikant van een consumptiegoed, een invoerder van een consumptiegoed naar de Unie, of elke andere persoon die zich als producent voordoet door zijn naam, handelsmerk of enig ander onderscheidend teken op het consumptiegoed aan te brengen;
4� "consumptiegoed":
a) elke roerende lichamelijke zaak; water, gas en elektriciteit zijn consumptiegoederen in de zin van deze afdeling wanneer zij gereed zijn gemaakt voor verkoop in een beperkt volume of in een bepaalde hoeveelheid;
b) elk goed met digitale elementen, zijnde elke roerende lichamelijke zaak waarin digitale inhoud of digitale diensten zijn verwerkt of die daarmee onderling verbonden is, op zodanige wijze dat het ontbreken van die digitale inhoud of die digitale dienst ertoe zou leiden dat het consumptiegoed zijn functies niet kan vervullen;
[2 c) elk dier;]2
5� "digitale inhoud": gegevens die in digitale vorm worden geproduceerd en geleverd;
6� "digitale dienst":
a) een dienst die de consument in staat stelt gegevens in digitale vorm te cre�ren, te verwerken of op te slaan, of toegang tot die gegevens te krijgen, of
b) een dienst die voorziet in de mogelijkheid tot het delen van gegevens in digitale vorm die door de consument of door andere gebruikers van die dienst worden ge�pload of gecre�erd of die elke andere interactie met deze gegevens mogelijk maakt;
7� "compatibiliteit": het vermogen van de consumptiegoederen om te draaien op hardware of software die doorgaans voor consumptiegoederen van hetzelfde type worden gebruikt, zonder dat die goederen, hardware of software moeten worden omgezet;
8� "functionaliteit": het vermogen van de consumptiegoederen om hun functies te vervullen met betrekking tot het doel ervan;
9� "interoperabiliteit": het vermogen van de consumptiegoederen om te functioneren met hardware of software die verschilt van die welke waarmee consumptiegoederen van hetzelfde type gewoonlijk worden gebruikt;
10� "duurzame gegevensdrager": ieder hulpmiddel dat de consument of de verkoper in staat stelt om persoonlijk aan hem gerichte informatie op te slaan op een wijze die deze informatie toegankelijk maakt voor toekomstig gebruik gedurende een periode die past bij het doel waarvoor de informatie is bestemd, en die een ongewijzigde weergave van de opgeslagen informatie mogelijk maakt;
11� "commerci�le garantie": iedere verbintenis van de verkoper of een producent, ook de "garant" genoemd, om boven hetgeen hij wettelijk verplicht is uit hoofde van het recht op conformiteit, aan de consument de betaalde prijs terug te betalen of het consumptiegoed op enigerlei wijze te vervangen, herstellen of onderhouden, wanneer dit niet voldoet aan de specificaties of aan enige andere vereisten die geen verband houden met de conformiteit, die vermeld zijn in de garantieverklaring of in de desbetreffende reclameboodschappen ten tijde van of v��r de sluiting van de overeenkomst;
12� "duurzaamheid": de geschiktheid van het consumptiegoed om zijn vereiste functies en prestaties bij normaal gebruik te behouden;
13� "kosteloos": vrij van de noodzakelijke kosten die zijn gemaakt om het consumptiegoed conform te maken, met name de kosten van verzending, vervoer, werkuren of materiaal [2 , waaronder, indien het consumptiegoed een dier is, medicatie]2;
[2 14� "dier": meercellig levend organisme dat in staat is om te bewegen en te reageren op zijn omgeving door middel van zintuigen en dat niet bestemd is voor humane consumptie, noch dient als aas of dierenvoer;
```

### civil-code-1804-contracts-part p-9e3c6add11779a780a5daded (cited by lk-434abf3e-0498-4e96-918e-ff1288424a9b)

```text
15� "genezing": een vorm van herstelling die de tussenkomst van een dierenarts vergt.]2
� 2. Deze afdeling is van toepassing op overeenkomsten voor de verkoop van consumptiegoederen gesloten tussen een consument en een verkoper.
Zij is eveneens van toepassing op digitale inhoud of digitale diensten die zijn verwerkt in of onderling verbonden met consumptiegoederen in de zin van paragraaf 1, 4�, b), en die worden meegeleverd met de consumptiegoederen op grond van een koopovereenkomst, ongeacht of die digitale inhoud of de digitale dienst wordt geleverd door de verkoper of een derde. Bij twijfel of de levering van verwerkte of onderling verbonden digitale inhoud of een verwerkte of onderling verbonden digitale dienst deel uitmaakt van de koopovereenkomst, wordt de digitale inhoud of digitale dienst geacht onder de koopovereenkomst te vallen.
Voor de toepassing van deze afdeling worden overeenkomsten tot levering van te vervaardigen of voort te brengen consumptiegoederen eveneens als koopovereenkomsten beschouwd.
[2 Voor de toepassing van deze afdeling worden overeenkomsten tot levering van ten tijde van het sluiten van de overeenkomst nog niet geboren dieren eveneens als overeenkomsten voor de verkoop van dieren beschouwd.]2
� 3. Deze afdeling is niet van toepassing op:
1� overeenkomsten voor het leveren van digitale inhoud of digitale diensten onder voorbehoud van paragraaf 2, tweede lid;
2� materi�le gegevensdragers die uitsluitend als drager van digitale inhoud dienen;
3� goederen die executoriaal of anderszins gerechtelijk worden verkocht;
4� [2 ...]2]1
----------
(1)<W 2022-03-20/05, art. 3, 028; Inwerkingtreding : 01-06-2022>
(2)<W 2024-02-21/15, art. 1, 032; Inwerkingtreding : 01-05-2024>
```

### civil-code-1804-contracts-part p-19f3f6fe0c2ccca62234416a (context by lk-434abf3e-0498-4e96-918e-ff1288424a9b)

```text
Art. 1649ter.[1 � 1. Voor de toepassing van artikel 1604, eerste lid, wordt het door de verkoper aan de consument geleverde consumptiegoed geacht slechts in overeenstemming met de koopovereenkomst te zijn indien het voldoet aan de in de [2 paragrafen 2 tot 9]2 gestelde eisen.
� 2. Voor conformiteit met de koopovereenkomst, moet het consumptiegoed voldoen aan de subjectieve conformiteitsvereisten die in de koopovereenkomst zijn vastgesteld, met andere woorden, moet het met name, voor zover van toepassing:
1� wat betreft de beschrijving, het type, de hoeveelheid en kwaliteit, functionaliteit, compatibiliteit, interoperabiliteit en andere kenmerken, [2 waaronder, indien het consumptiegoed een dier is, de leeftijd, het geslacht, het ras en de herkomst van het dier,]2 voldoen aan de koopovereenkomst;
2� geschikt zijn voor elk bijzonder door de consument gewenst gebruik dat de consument aan de verkoper uiterlijk bij de sluiting van de koopovereenkomst heeft meegedeeld en dat de verkoper heeft aanvaard;
3� worden geleverd samen met alle toebehoren en instructies, met inbegrip van installatie-instructies, als bepaald in de koopovereenkomst, en
4� van updates worden voorzien als bepaald in de koopovereenkomst.
� 3. Naast het voldoen aan subjectieve conformiteitsvereisten die overeenkomstig paragraaf 2 in de koopovereenkomst zijn vastgesteld, moet het consumptiegoed voldoen aan de volgende objectieve conformiteitsvereisten:
1� geschikt zijn voor de doeleinden waarvoor consumptiegoederen van hetzelfde type gewoonlijk zouden worden gebruikt, [2 of, indien het consumptiegoed een dier is, geschikt zijn voor de doeleinden waarvoor dieren van dezelfde soort gewoonlijk zouden dienen,]2 rekening houdend, in voorkomend geval, met bestaand Unie- en nationaal recht, bestaande technische normen, of, bij ontstentenis van zulke technische normen, toepasselijke sectorspecifieke gedragscodes;
2� in voorkomend geval, beschikken over de kwaliteit van en beantwoorden aan de beschrijving van een monster of model, dat de verkoper aan de consument v��r de sluiting van de overeenkomst ter beschikking heeft gesteld;
3� in voorkomend geval, samen met de toebehoren, waaronder verpakking, installatie-instructies of andere instructies, [2 waaronder, indien het consumptiegoed een dier is, instructies met betrekking tot eventuele verdere vaccinaties, de leefruimte, voeding en verzorging van het dier,]2 die de consument redelijkerwijs mag verwachten, worden geleverd, en
4� de hoeveelheid hebben en de kwaliteiten en andere kenmerken bezitten, onder meer met betrekking tot duurzaamheid, functionaliteit, compatibiliteit en beveiliging die voor hetzelfde type consumptiegoederen normaal zijn en die de consument redelijkerwijs mag verwachten, gelet op de aard van de consumptiegoederen en rekening houdend met publieke mededelingen die zijn gedaan door of namens de verkoper of andere personen in eerdere schakels van de overeenkomstenketen, waaronder de producent, in het bijzonder in reclameboodschappen of op de etikettering [2 , of, indien het consumptiegoed een dier is, de kwaliteiten en andere kenmerken bezitten, waaronder de afwezigheid van infectieziektes en aangeboren afwijkingen en, in voorkomend geval, de aanwezigheid van de door of krachtens de wet vereiste vaccinaties, die voor diezelfde soort dieren normaal zijn en die de consument redelijkerwijs mag verwachten gelet op de leeftijd, het geslacht, het ras en de herkomst van het dier]2.
� 4. De verkoper is niet gebonden door de in paragraaf 3, 4�, bedoelde publieke mededelingen indien hij aantoont dat:
1� de bedoelde mededeling hem niet bekend was en hem redelijkerwijs niet bekend kon zijn;
2� de publieke mededeling ten tijde van de sluiting van de koopovereenkomst op dezelfde of vergelijkbare wijze was gerectificeerd als waarop ze was afgelegd, of
3� de beslissing tot aankoop van het consumptiegoed niet door de publieke mededeling be�nvloed kon zijn.
� 5. In het geval van een goed met digitale elementen, zorgt de verkoper ervoor dat de updates, waaronder beveiligingsupdates, die nodig zijn om de conformiteit van het goed te behouden, aan de consument worden gemeld en geleverd, gedurende de periode:
1� die de consument redelijkerwijs kan verwachten, gezien de aard en het doel van de goederen en de digitale elementen, en rekening houdend met de omstandigheden en de aard van de overeenkomst, wanneer de koopovereenkomst voorziet in ��n enkele levering van de digitale inhoud of digitale dienst, of
2� die in artikel 1649quater, � 1, tweede lid, is bepaald, indien de koopovereenkomst voorziet in een continue levering van de digitale inhoud of de digitale dienst gedurende een periode.
� 6. Wanneer de consument verzuimt de overeenkomstig paragraaf 5 verstrekte updates binnen een redelijke termijn te installeren, is de verkoper niet aansprakelijk voor een conformiteitsgebrek als dat uitsluitend het gevolg is van de afwezigheid van de betrokken update, mits:
1� de verkoper de consument in kennis heeft gesteld van de beschikbaarheid van de update en de gevolgen indien de consument die niet installeert, en
```

### civil-code-1804-contracts-part p-21fd11cd0aef059717939bdf (context by lk-434abf3e-0498-4e96-918e-ff1288424a9b)

```text
2� het niet of verkeerd installeren door de consument van de update niet te wijten was aan tekortkomingen in de aan de consument verstrekte installatie-instructies.
� 7. Er is geen sprake van een conformiteitsgebrek in de zin van de paragrafen 3 of 5 wanneer de consument ten tijde van de sluiting van de koopovereenkomst er uitdrukkelijk van in kennis werd gesteld dat een specifiek kenmerk van het consumptiegoed afweek van de in die paragrafen gestelde objectieve conformiteitsvereisten, en de consument die afwijking bij de sluiting van de koopovereenkomst uitdrukkelijk en afzonderlijk heeft aanvaard.
� 8. Elk gebrek dat het gevolg is van een verkeerde installatie van het consumptiegoed, wordt beschouwd als een conformiteitsgebrek, wanneer:
1� de installatie van het goed deel uitmaakt van de koopovereenkomst en is uitgevoerd door de verkoper of onder diens verantwoordelijkheid, of
2� de installatie, die bestemd was om te worden uitgevoerd door de consument, door hem werd gedaan en de verkeerde installatie te wijten was aan tekortkomingen in de installatie-instructies die werden verstrekt door de verkoper, of, in geval van een goed met digitale elementen, door de verkoper of de leverancier van de digitale inhoud of digitale dienst.]1
[2 � 9. Indien het consumptiegoed een dier is, wordt elk gebrek dat het gevolg is van verkeerde instructies, verstrekt door de verkoper, met betrekking tot eventuele verdere vaccinaties, de leefruimte, voeding en verzorging van het dier, beschouwd als een conformiteitsgebrek.]2
----------
(1)<W 2022-03-20/05, art. 4, 028; Inwerkingtreding : 01-06-2022>
(2)<W 2024-02-21/15, art. 3, 032; Inwerkingtreding : 01-05-2024>
```

### civil-code-1804-contracts-part p-4a107b53078fd8ccf80a411e (cited by lk-434abf3e-0498-4e96-918e-ff1288424a9b)

```text
Art. 1649quater.<Ingevoegd bij W 2004-09-01/38, art. 3, Inwerkingtreding : 01-01-2005> � 1. [1 De verkoper is jegens de consument aansprakelijk voor elk conformiteitsgebrek dat bestaat bij de levering van de consumptiegoederen en dat zich manifesteert binnen een termijn van twee jaar te rekenen vanaf voornoemde levering.]1 [2 Deze termijn bedraagt evenwel ��n jaar indien het consumptiegoed een dier is, tenzij de verkoper in voorkomend geval de door of krachtens de wet vereiste erkennings-, vergunnings-, quarantaine-, of kwekerijvoorwaarden niet heeft gerespecteerd.]2
[1 In het geval van een goed met digitale elementen, wanneer de koopovereenkomst voorziet in continue levering van de digitale inhoud of de digitale dienst gedurende een periode, is de verkoper ook aansprakelijk voor elk conformiteitsgebrek van de digitale inhoud of de digitale dienst dat zich voordoet of aan het licht komt binnen twee jaar na het tijdstip waarop het goed met digitale elementen werd geleverd. Indien de overeenkomst voorziet in continue levering gedurende meer dan twee jaar, is de verkoper aansprakelijk voor elk conformiteitsgebrek van de digitale inhoud of digitale dienst dat zich voordoet of kenbaar wordt in de periode gedurende welke de digitale inhoud of digitale dienst volgens de koopovereenkomst moet worden geleverd.]1
[1 De termijnen bedoeld in het eerste en tweede lid worden opgeschort]1 tijdens de periode vereist voor de herstelling of de vervanging van het goed of in geval van onderhandelingen tussen de verkoper en de consument met het oog op een minnelijke schikking.
[1 In afwijking van het eerste en tweede lid kunnen de verkoper en de consument voor de tweedehandsgoederen een kortere termijn overeenkomen zonder dat die termijn korter dan ��n jaar mag zijn.
De verkoper informeert de consument op duidelijke en ondubbelzinnige wijze over deze kortere termijn. Wanneer dit niet het geval is, is naargelang van het geval de in het eerste of tweede lid bedoelde termijn van toepassing. De bewijslast van deze verplichting rust op de verkoper.]1
� 2. [1 De consument moet de verkoper op de hoogte brengen van het conformiteitsgebrek binnen de twee maanden vanaf de dag waarop de consument het gebrek heeft vastgesteld. De verkoper en de consument kunnen een langere termijn overeenkomen.]1
[2 In afwijking van het eerste lid moet de consument, indien het consumptiegoed een dier is, de verkoper onverwijld in kennis stellen van het conformiteitsgebrek zodra dit gebrek zich op een voldoende duidelijke wijze heeft gemanifesteerd.]2
� 3. De rechtsvordering van de consument verjaart na verloop van ��n jaar vanaf de dag waarop hij het [1 conformiteitsgebrek]1 heeft vastgesteld [1 ...]1.
� 4. Manifesteert zich een gebrek aan overeenstemming binnen een termijn van [1 twee jaar]1 vanaf de levering van [1 het consumptiegoed]1, dan geldt tot bewijs van het tegendeel het vermoeden dat dit gebrek bestond op het tijdstip van levering, tenzij dit vermoeden onverenigbaar is met de aard van [1 het consumptiegoed]1 of met de aard van het [1 conformiteitsgebrek]1, door onder andere rekening te houden met het feit of [1 het consumptiegoed]1 nieuw dan wel tweedehands is.
[2 In afwijking van het eerste lid bedraagt deze termijn ��n jaar indien het consumptiegoed een dier is.]2
[1 � 4/1. In het geval van een goed met digitale elementen, indien de koopovereenkomst voorziet in de continue levering van de digitale inhoud of de digitale dienst gedurende een periode, ligt de bewijslast met betrekking tot de vraag of de digitale inhoud of digitale dienst conform was tijdens de in paragraaf 1, tweede lid, bedoelde periode, bij de verkoper wegens een conformiteitsgebrek dat aan het licht komt binnen die periode.]1
� 5. De bepalingen in dit hoofdstuk met betrekking tot de vrijwaring voor de verborgen gebreken van de verkochte zaak zijn van toepassing [1 na het verstrijken van de termijnen bedoeld in paragraaf 1]1.
----------
(1)<W 2022-03-20/05, art. 5, 028; Inwerkingtreding : 01-06-2022>
(2)<W 2024-02-21/15, art. 4, 032; Inwerkingtreding : 01-05-2024>
```

### civil-code-1804-contracts-part p-1d6972401d357a000004fc3f (context by lk-434abf3e-0498-4e96-918e-ff1288424a9b)

```text
Art. 1649quinquies.<Ingevoegd bij W 2004-09-01/38, art. 3, Inwerkingtreding : 01-01-2005> � 1. Naast desgevallend schadevergoeding, heeft de consument het recht van de verkoper die met toepassing van artikel 1649quater aansprakelijk is voor een [1 conformiteitsgebrek]1 te eisen, hetzij de herstelling of de vervanging van het goed onder de voorwaarden bedoeld in [2 paragrafen 2, 3 en 3/1]2, hetzij een [1 evenredige]1 vermindering van de prijs of de ontbinding van de overeenkomst, overeenkomstig de voorwaarden bepaald in [1 paragrafen 5 tot 7]1.
Desgevallend wordt er evenwel rekening gehouden met de verergering van de schade voortvloeiend uit het gebruik van het goed door de consument na het ogenblik waarop hij het [1 conformiteitsgebrek]1 heeft vastgesteld of zou hebben moeten vaststellen.
[2 Onverminderd het tweede lid is de verkoper, indien het consumptiegoed een dier is, niet verantwoordelijk voor de verergering van de schade die het gevolg is van het feit dat de consument:
1� heeft nagelaten de verkoper onverwijld nadat het gebrek zich op een voldoende duidelijke wijze heeft gemanifesteerd in kennis te stellen van het conformiteitsgebrek of;
2� heeft nagelaten het dier zo snel als mogelijk ter beschikking te stellen van de verkoper dan wel een dierenarts naar keuze te consulteren wanneer voor de gezondheid van het dier een onmiddellijke tussenkomst van een dierenarts duidelijk noodzakelijk was.]2
� 2. [1 In eerste instantie heeft de consument het recht om van de verkoper de kosteloze herstelling van het consumptiegoed of de kosteloze vervanging ervan te eisen, tenzij de gekozen remedie onmogelijk is of in vergelijking met de andere remedies voor de verkoper onevenredige kosten met zich mee zou brengen, rekening houdend met alle omstandigheden, zoals met name:
1� de waarde die het consumptiegoed zonder het conformiteitsgebrek zou hebben;
2� de omvang van het conformiteitsgebrek, en
3� de mogelijkheid om te kiezen voor de andere remedie zonder ernstige overlast voor de consument [2 of het dier indien het consumptiegoed een dier is]2.]1
[2 Onverminderd het eerste lid, kan de verkoper de herstelling als remedie weigeren indien dit manifest in strijd is met de gezondheid van het dier.]2
� 3. [1 Elke herstelling of vervanging wordt verricht:
1� kosteloos,
2� binnen een redelijke termijn na het tijdstip waarop de verkoper door de consument in kennis is gesteld van het conformiteitsgebrek, en
3� zonder ernstige overlast voor de consument, rekening houdend met de aard van het consumptiegoed en het doel waarvoor de consument het goed heeft gekocht.
Bij een herstelling of vervanging stelt de consument het consumptiegoed ter beschikking van de verkoper. De verkoper neemt het te vervangen goed op zijn kosten terug.
Wanneer een herstelling de verwijdering vergt van het goed dat op een wijze die in overeenstemming is met zijn aard en doel was ge�nstalleerd voordat het conformiteitsgebrek duidelijk werd, of wanneer dit goed moet worden vervangen, omvat de verplichting tot herstelling of vervanging van het goed de verwijdering van het niet-conforme goed en de installatie van het vervangende goed of het herstelde goed, of het betalen van de kosten van die verwijdering of installatie.
De consument is niet gehouden om te betalen voor het normaal gebruik van het vervangen goed tijdens de periode die aan de vervanging voorafgaat.]1
[2 � 3/1. In afwijking van paragraaf 3 wordt de herstelling of vervanging geregeld door deze paragraaf indien het consumptiegoed een dier is.
Elke herstelling of vervanging wordt verricht:
1� kosteloos, met dien verstande dat de kosten die door de verkoper in voorkomend geval moeten worden gedragen met het oog op de genezing van het dier niet meer kunnen bedragen dan:
```

### architect-profession-act-1939-02-20 p-c72a398812f5c41c2c8d4889 (context by lk-45c3ac62-eb85-43e3-8b74-14affb4cf45a)

```text
Art. 11.Wordt gestraft met een gevangenisstraf van acht dagen tot drie maanden en met een geldboete van 200 tot 1,000 (euro), of met een van die straffen alleen, hij die, zonder daartoe gerechtigd te zijn, uitreikt of zich aanbiedt voor het uitreiken van de diploma's, getuigschriften of om het even welke attesten, welke den titel van architect, met of zonder nadere bepaling, toekennen, of welke door de bewoordingen waarin zij zijn opgesteld, het uiterlijk voorkomen hebben van het diploma van architect. <W 2006-02-15/45, art. 5, 006; Inwerkingtreding : 01-07-2007>
De diploma's of getuigschriften worden verbeurdverklaard en vernietigd.
Hoofdstuk VII van het eerste boek van het Wetboek van Strafrecht alsmede artikel 85 van hetzelfde Wetboek zijn toepasselijk op dit misdrijf.
[1 ...]1
----------
(1)<W 2017-05-31/02, art. 20, 010; Inwerkingtreding : 01-07-2018>
```

### architect-profession-act-1939-02-20 p-9a8bdce85da30b120ad360ea (cited by lk-45c3ac62-eb85-43e3-8b74-14affb4cf45a)

```text
Art. 12. <W 2006-02-15/45, art. 7, 006; Inwerkingtreding : 01-07-2007> De rechtspersonen die overeenkomstig deze wet het beroep van architect uitoefenen zijn burgerlijk aansprakelijk voor de betaling van de boetes en de uitvoering van de herstelmaatregelen waartoe hun organen en aangestelden werden veroordeeld.
Overgangsbepaling.
```

### architect-profession-act-1939-02-20 p-9746ca84c388f345cf91d4f8 (context by lk-45c3ac62-eb85-43e3-8b74-14affb4cf45a)

```text
Art. 13. <overgangsbepaling>
Bijlage.
Vervangen :
<W 2008-11-21/50, art. 4, 009; Inwerkingtreding : 21-02-2009. Bijlage niet opgenomen, zie B.St. 11-02-2009, p. 11600-11627>
Art. N1.Vervangen door <W 2017-07-21/32, art. 5, 011; Inwerkingtreding : 11-08-2017.
Bijlage niet opgenomen om technische redenen, zie 2018-12-20/64>
```

### architect-profession-act-1939-02-20 p-5b40e1967740c43e7ac9787f (context by lk-45c3ac62-eb85-43e3-8b74-14affb4cf45a)

```text
4° de aanvrager die voldoet aan de eisen van artikel 2, § 3, van de wet van 12 februari 2008 tot instelling van een nieuw algemeen kader voor de erkenning van EG-beroepskwalificaties, waar met een opleidingstitel wordt gelijkgesteld elke in een derde land afgegeven opleidingstitel, wanneer de houder ervan in het beroep van architect een beroepservaring van drie jaar heeft op het grondgebied van de lidstaat die de betrokken opleidingstitel heeft erkend en indien die lidstaat deze beroepservaring bevestigt;) <W 2008-11-21/50, art. 2, 5°, 009; Inwerkingtreding : 21-02-2009>
(§ 6. De architecten, begunstigden van de erkenning van beroepskwalificaties, hebben het recht gebruik te maken van academische titels die hun verleend zijn in de lidstaat van oorsprong, en eventueel van de afkorting daarvan, in de taal van de lidstaat van herkomst. Deze titel wordt gevolgd door de naam en de plaats van de instelling of van de examencommissie die de titel heeft verleend. Wanneer een academische titel van de lidstaat van oorsprong kan worden verward met een titel waarvoor een aanvullende opleiding is vereist die de begunstigde niet heeft gevolgd, kan de Orde van Architecten voorschrijven dat de begunstigde een academische titel van de lidstaat van oorsprong voert in een passende vorm.) <W 2008-11-21/50, art. 2, 6°, 009; Inwerkingtreding : 21-02-2009>
[1 § 7. De bepalingen betreffende het waarschuwingsmechanisme en elektronische procedures bedoeld in de artikelen 27/1 en 27/2 van de wet van 12 februari 2008 tot instelling van een algemeen kader voor de erkenning van EU-beroepskwalificaties zijn van toepassing.]1
----------
(1)<W 2017-07-21/32, art. 2, 011; Inwerkingtreding : 11-08-2017>
(2)<W 2021-08-29/23, art. 3, 013; Inwerkingtreding : 07-10-2021>
```

### architect-profession-act-1939-02-20 p-7778f8fe16f386697a37e368 (cited by lk-45c3ac62-eb85-43e3-8b74-14affb4cf45a)

```text
Art. 2.<Hersteld bij W 2006-02-15/45, art. 3, 006; Inwerkingtreding : 01-07-2007> § 1. Mogen het beroep van architect uitoefenen :
1° de personen die ertoe worden gemachtigd de titel van architect overeenkomstig artikel 1 te voeren;
2° de ingenieurs die gediplomeerd werden overeenkomstig de wetten op het toekennen der academische graden;
3° de ingenieurs, die hun diploma bekomen hebben aan een Belgische universiteit, zoals zij bepaald werd bij de genoemde wetten, of in een daarmede gelijkgestelde instelling;
4° de officieren der genie of der artillerie die uit de applicatieschool komen.
§ 2. [4 Een rechtspersoon die over rechtspersoonlijkheid beschikt, mag het beroep van architect uitoefenen indien hij aan de volgende voorwaarden beantwoordt:
1° meer dan vijftig procent van het geheel van de leden van het bestuursorgaan die optreden in naam en voor rekening van de rechtspersoon, zijn natuurlijke personen die gemachtigd zijn het beroep van architect uit te oefenen en die ingeschreven zijn op één van de tabellen van de Orde van architecten of op een lijst van stagiairs en/of rechtspersonen die gemachtigd zijn het beroep van architect uit te oefenen en ingeschreven zijn op één van de tabellen van de Orde van architecten en van wie de vaste vertegenwoordiger in de zin van artikel 2:55 van het Wetboek van vennootschappen en verenigingen zelf ook gemachtigd is het beroep van architect uit te oefenen en ingeschreven is op één van de tabellen van de Orde van architecten of op een lijst van stagiairs; geen enkel lid van het bestuursorgaan is aannemer van openbare of private werken of architect-ambtenaar;
2° overeenkomstig het Wetboek van vennootschappen en verenigingen vermeldt zijn voorwerp het verlenen van diensten die behoren tot de uitoefening van het beroep van architect en, in voorkomend geval, de andere activiteiten die mogen uitgeoefend worden en die niet onverenigbaar mogen zijn met de uitoefening van het beroep van architect;
3° meer dan vijftig procent van de aandelen en van de stemrechten zijn in het bezit van natuurlijke personen die gemachtigd zijn het beroep van architect uit te oefenen en die ingeschreven zijn op één van de tabellen van de Orde van architecten of op een lijst van stagiairs en/of van rechtspersonen die gemachtigd zijn het beroep van architect uit te oefenen en die ingeschreven zijn op één van de tabellen van de Orde van architecten; de aandelen mogen in het bezit zijn van natuurlijke of rechtspersonen met uitsluiting van de aannemers van openbare of private werken en van de architecten-ambtenaren, die gemeld zijn bij de raad van de Orde van architecten;
4° de rechtspersoon bezit geen deelnemingen in andere vennootschappen en/of rechtspersonen waarvan het voorwerp en/of de activiteiten onverenigbaar zijn met het beroep van architect;
5° de rechtspersoon is ingeschreven op één van de tabellen van de Orde van architecten.
Wanneer wegens het overlijden van een natuurlijke persoon bedoeld in het eerste lid, 1° of 3°, de rechtspersoon niet meer beantwoordt aan de voorwaarden om het beroep van architect uit te oefenen maar ten minste een van de natuurlijke personen bedoeld in het eerste lid, 1° of 3°, gemachtigd is het beroep van architect uit te oefenen en ingeschreven is op één van de tabellen van de Orde van architecten of op een lijst van stagiairs of een zelfstandige architect is die gemachtigd is het beroep van architect uit te oefenen en ingeschreven is op één van de tabellen van de Orde van architecten of op een lijst van stagiairs, de handelingen uitoefent die tot het beroep behoren, beschikt die rechtspersoon over een termijn van zes maanden om zich in regel te stellen met die voorwaarden. Gedurende die termijn mag de rechtspersoon het beroep van architect verder uitoefenen.
Onverminderd het tweede lid, trekt de raad van de Orde van architecten de toelating om het beroep van architect uit te oefenen in indien de rechtspersoon niet langer voldoet aan de voorwaarden om het beroep van architect uit te oefenen. De intrekking van de toelating om het beroep van architect uit te oefenen, heeft de weglating van de tabel van de Orde van architecten tot gevolg.]4
§ 3. [4 Onder de leden van het bestuursorgaan van de rechtspersoon mogen enkel de personen bedoeld in paragraaf 2, eerste lid, 1°, voor de toepassing van deze wet, in het kader van hun mandaat bestuurshandelingen verrichten die rechtstreeks verband houden met de uitoefening van het beroep van architect of de rechtspersoon vertegenwoordigen in rechtshandelingen die het beroep van architect betreffen.
Onverminderd de verplichtingen van de rechtspersoon om de deontologische regels na te leven, zijn die personen ook onderworpen aan de deontologische regels in het kader van de verrichting van die handelingen.]4
§ 4. [3 Niemand mag het beroep van architect uitoefenen zonder verzekerd te zijn, overeenkomstig de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid in de bouwsector, alsook de wet van betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid in de bouwsector.]3
(§ 5. De begunstigden van de erkenning van beroepskwalificaties moeten beschikken over de talenkennis die voor de uitoefening van het beroep van architect in België vereist is.) <W 2008-11-21/50, art. 3, 009; Inwerkingtreding : 21-02-2009>
[1 De controles bedoeld om de talenkennis bedoeld in het eerste lid na te gaan kunnen worden opgelegd indien er een ernstige en concrete twijfel over bestaat of de beroepsbeoefenaar over voldoende talenkennis beschikt voor de beroepswerkzaamheden die hij wil uitoefenen.
Deze controles mogen slechts worden uitgevoerd na de erkenning van de beroepskwalificatie.
De Orde van architecten verzekert zich ervan dat de controle evenredig is met de uit te oefenen activiteit.]1
```

### architect-profession-act-1939-02-20 p-ab9dc17ed161902501003b33 (cited by lk-45c3ac62-eb85-43e3-8b74-14affb4cf45a)

```text
----------
(1)<W 2017-07-21/32, art. 3, 011; Inwerkingtreding : 11-08-2017>
(2)<W 2017-05-31/02, art. 20, 010; Inwerkingtreding : 01-07-2018>
(3)<W 2019-05-09/16, art. 20, 012; Inwerkingtreding : 01-07-2019>
(4)<W 2024-05-03/40, art. 2, 014; Inwerkingtreding : 22-06-2024>
```

### architect-profession-act-1939-02-20 p-7dc524ad72e237ef25b30b1c (context by lk-45c3ac62-eb85-43e3-8b74-14affb4cf45a)

```text
Art. 3. (opgeheven) <W 18-02-1977, art. 13>
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-278a3c125d5fab54a73e6d7a (context by lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09)

```text
Art. 40. In artikel VI.4-1 van dezelfde codex worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "deze titel" vervangen door de woorden "dit hoofdstuk";
2° in de bepaling onder 1° worden de woorden "of werkgever" opgeheven.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-0c12fe6350050f3917ab0e4b (cited by lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09)

```text
Art. 41. Artikel VI.4-2 van dezelfde codex wordt vervangen als volgt:
"De ondernemingen die sloop- of verwijderingswerkzaamheden uitvoeren zoals bedoeld in artikel 6bis, eerste en tweede lid van de wet, moeten beschikken over een erkenning overeenkomstig de voorwaarden en modaliteiten bepaald in dit hoofdstuk.
Werkgevers die uitsluitend erkend worden voor het uitvoeren van sloop- of verwijderingswerkzaamheden in hun eigen onderneming, mogen geen sloop- of verwijderingswerkzaamheden bij derden verrichten."
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-697e01b08721d73eae09dd0e (context by lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09)

```text
Art. 49. Artikel VI.4-11 van dezelfde codex wordt vervangen als volgt:
"Art. VI.4-11.- § 1. De Minister beslist om de erkenning al dan niet te verlenen.
§ 2. De erkenning wordt aan de aanvrager verleend bij ministerieel besluit, dat in voorkomend geval specifieke modaliteiten kan vastleggen met betrekking tot de verplichtingen bepaald in titel 3 en 4 van boek VI.
§ 3. Als de Minister de aanvraag tot erkenning weigert, wordt de gemotiveerde beslissing van de Minister per aangetekende zending ter kennis gebracht van de aanvrager.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-c24f0ac20720afb871dc5530 (cited by lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09)

```text
Art. 50. Artikel VI.4-12 van dezelfde codex wordt vervangen als volgt:
"Art. VI.4-12.- § 1. De erkenning is beperkt tot de soorten technieken voor sloop- of verwijderingswerkzaamheden die in het erkenningsbesluit zijn vermeld.
§ 2. Met uitzondering van de werkgevers bedoeld in artikel VI.4-2, tweede lid, worden de ondernemingen die erkend zijn voor het uitvoeren van sloop- en verwijderingswerkzaamheden overeenkomstig dit hoofdstuk, opgenomen in de lijst van erkende ondernemingen op de website van de FOD Werkgelegenheid, met vermelding van de soorten technieken waarvoor de erkenning geldt.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-3b06ca722c66054e4b4eca98 (context by lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09)

```text
Art. 51. In artikel VI.4-13 van dezelfde codex worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid worden de woorden "deze titel" vervangen door de woorden "dit hoofdstuk";
2° in paragraaf 2, eerste lid, wordt het woord "drie" vervangen door het woord "zes";
3° in paragraaf 2, tweede lid, worden de woorden "artikel VI.4-5, § 3" vervangen door de woorden "artikel VI.4-5, § 1";
4° paragraaf 3 wordt vervangen als volgt:
" § 3. Indien de aanvraag tot hernieuwing van de erkenning binnen de termijn vermeld in paragraaf 2 werd ingediend, mag de onderneming haar werkzaamheden na het verstrijken van de erkenning blijven uitvoeren totdat de beslissing over de hernieuwing van de erkenning is genomen, tenzij de algemene directie TWW heeft meegedeeld dat dit verboden is.";
5° het artikel wordt aangevuld met een paragraaf 4, luidende:
" § 4. Indien de onderneming, na niet-hernieuwing van de vorige erkenning, een nieuwe erkenningsaanvraag indient, dient zij aan te tonen dat zij de nodige maatregelen heeft getroffen om ervoor te zorgen dat de redenen die aanleiding hebben gegeven tot de niet-hernieuwing van de vorige erkenning zonder voorwerp zijn geworden.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-b87e002cae1eb9a70fd6deaf (context by lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09)

```text
Art. VI.4-19.-. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° de techniek van de eenvoudige handelingen: de techniek bedoeld in artikel VI.3-54;
2° soorten asbesthoudende materialen en hun toepassingen: soorten asbesthoudende materialen en hun toepassingen, bedoeld in de niet-limitatieve lijst in bijlage VI.4-3.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-df3773423a3946ad750775fd (context by lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09)

```text
Art. 25. Artikel VI.3-47 van dezelfde codex wordt vervangen als volgt:
"Art. VI.3-47.- De werkgever stelt passende ademhalingstoestellen en andere PBM, waarvan het dragen verplicht is, ter beschikking van de werknemers in overeenstemming met boek IX, titel 2, en waakt erover dat deze PBM op de juiste wijze worden gebruikt.
De werkgever zorgt ervoor dat de ademhalingstoestellen individueel aangepast zijn, en gaat na of ze goed aansluiten, met name door het nauwgezet uitvoeren van de gepaste jaarlijkse fit tests, evenals de gepaste fit checks vóór elk gebruik.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-06773ebbd131cb37189739e6 (cited by lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09)

```text
Art. 26. In artikel VI.3-50 van dezelfde codex wordt het tweede lid vervangen als volgt:
"In afwijking van het bepaalde in het eerste lid, kunnen de eenvoudige handelingen, bedoeld in artikel VI.3-54, eveneens worden uitgevoerd door ondernemingen die opgenomen zijn in de lijst bedoeld in artikel VI.4-23, evenals door de werkgevers bedoeld in artikel VI.4-20 tweede lid, onder de aldaar vermelde voorwaarden.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-6e1ce46b0e0603f66f354f30 (context by lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09)

```text
Art. 27. In artikel VI.3-54 van dezelfde codex worden het eerste en het tweede lid vervangen als volgt:
"De techniek van de eenvoudige handelingen zijn methodes van verwijdering van asbest of asbesthoudend materiaal die uitsluitend mogen worden toegepast voor de gevallen bedoeld in bijlage VI.3-2, A."
```

### fps-asbestos-amendment-guidance p-709125ebd270c58bde7f4280 (cited by lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09)

```text
Aanpassing van de asbestregelgeving
Gepubliceerd op
30 december 2025
in
Theme
Welzijn op het werk
Het Koninklijk besluit van 19 december 2025 tot wijziging van de codex over het welzijn op het werk met betrekking tot asbest werd op 30 december 2025 gepubliceerd in het Belgisch Staatsblad.
Dit KB zet de bepalingen van Richtlijn (EU) 2023/2668 tot wijziging van Richtlijn 2009/148/EG betreffende de bescherming van werknemers tegen de risico’s van blootstelling aan asbest op het werk, om in nationaal recht.
De belangrijkste wijzigingen zijn de stapsgewijze verlaging van de grenswaarde voor beroepsmatige blootstelling voor asbest en de verandering van de meettechniek:
De huidige beroepsblootstellingsgrenswaarde wordt in eerste instantie verlaagd naar 0,01 vezel per cm³;
Vanaf 21 december 2029 wordt deze verder verlaagd naar 0,002 vezel per cm³;
Vanaf 21 december 2027 worden metingen uitsluitend uitgevoerd aan de hand van elektronenmicroscopie, een meer performante techniek dan de momenteel gebruikte lichtmicroscopie.
De invoering van deze nieuwe grenswaarden en meetmethode vereiste verdere aanpassingen in de regelgeving, onder meer rond persoonlijke beschermingsmiddelen en meet-technische aspecten.
Naast deze wijzigingen zijn ook andere onderdelen van de regelgeving aangepast:
Er worden kwaliteitsvereisten ingevoerd voor inventariseerders, en bij het beheer van aanwezig asbest wordt expliciet benadrukt dat verwijdering prioriteit krijgt.
De meldingsprocedure voor werken wordt verder uitgewerkt, met gebruik van een online formulier.
Voor opleidingen wordt de focus op de kenmerken van het beroep expliciet vermeld, en organisatoren van opleidingen voor asbestverwijderaars worden opgenomen in een lijst op de FOD-website, mits ze voldoen aan voorwaarden i.v.m. inhoud, infrastructuur en expertise van de opleiders.
Ook ondernemingen die eenvoudige handelingen uitvoeren, worden opgenomen in een overzichtslijst op de FOD-website. De praktische aanbevelingen voor gezondheidstoezicht worden uitgebreid, onder meer met aanvullende asbestgerelateerde ziekten.
Tot slot voorziet een nieuw hoofdstuk ‘Aanpassing aan de stand van de techniek’ in de mogelijkheid om nieuwe, betere en eenvoudigere werkwijzen toe te kunnen passen, ook wanneer die (nog) niet volledig in de huidige regels passen, mits ze eerst grondig gevalideerd worden, bijvoorbeeld via een proefwerf.
Het KB trad in werking op 22 december 2025. Lees de volledige tekst van het KB op de website van het Belgisch Staatsblad.
```

### fps-asbestos-amendment-guidance p-9bc77f7408d24f10ad4a7288 (context by lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09)

```text
De regelgevende teksten inzake asbest en de toelichting hierover op de website zullen zo snel mogelijk worden aangepast.
Om de implementering van deze regelgeving te faciliteren, heeft de Europese Commissie nieuwe richtsnoeren gepubliceerd. De tekst van de richtsnoeren kan geraadpleegd worden via de volgende link: Guidelines for managing asbestos related health and safety risks at work .
```

### wellbeing-at-work-code-2017 p-19e1f3f34c95ff810de28a55 (context by lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09)

```text
Art. VI.3-49. In toepassing van de bepalingen van de artikelen VI.3-22, VI.3-23, VI.3-36 en VI.3-37 verstrekt hij aan de werknemers inlichtingen over de aard en het verloop van de werken en de specifieke bescherming in elk stadium ervan. Deze inlichtingen zijn in een schriftelijk document voor de werknemers beschikbaar.
HOOFDSTUK X. - Specifieke technische preventiemaatregelen bij sloop- en verwijderingswerken van asbest of asbesthoudend materiaal
Afdeling 1. - Organisatie van de werkzaamheden
```

### wellbeing-at-work-code-2017 p-16f8037e5e50330c83281713 (cited by lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09)

```text
Art. VI.3-50.De sloop- en verwijderingswerken van asbest of asbesthoudend materiaal worden slechts uitgevoerd door ondernemingen die erkend zijn overeenkomstig titel 4 van dit boek.
[1 In afwijking van het bepaalde in het eerste lid, kunnen de eenvoudige handelingen, bedoeld in artikel VI.3-54, eveneens worden uitgevoerd door ondernemingen die opgenomen zijn in de lijst bedoeld in artikel VI.4-23, evenals door de werkgevers bedoeld in artikel VI.4-20 tweede lid, onder de aldaar vermelde voorwaarden.]1
----------
(1)<KB 2025-12-19/29, art. 26, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-411569aeacdc4f6bc15666f7 (context by lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09)

```text
Art. VI.3-51.Voor alle sloop- of verwijderingswerken van asbest of asbesthoudende materialen stelt de werkgever een werkplan op.
Naast de gegevens bedoeld in artikel VI.3-43, tweede lid b) tot f) bepaalt dit werkplan :
a) dat het asbest en het asbesthoudend materiaal worden verwijderd voordat sloopwerkzaamheden worden uitgevoerd, behalve wanneer deze verwijdering voor de werknemers een groter risico zou inhouden dan het asbest of de asbesthoudende materialen niet te verwijderen;
b) de procedure die zal worden gevolgd wanneer de sloop- en verwijderingswerkzaamheden van asbest of asbesthoudend materiaal be�indigd zijn, om vast te stellen dat er geen risico's van blootstelling aan asbest op de arbeidsplaats meer zijn bij de hervatting van het werk.
[1 Dit werkplan wordt nauwgezet gevolgd. Indien tijdens de uitvoering van de werken blijkt dat er, om technische of om veiligheidsredenen, van dit plan moet afgeweken worden, wordt dit omstandig gemotiveerd in een aanvulling bij het werkplan.]1
----------
(1)<KB 2023-02-12/02, art. 10, 021; Inwerkingtreding : 09-03-2023>
Afdeling 2. -Toe te passen technieken
```

### welfare-act-1996 p-5c984489b05c2b8df2b5ed20 (context by lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09)

```text
Art. 6.ledere werknemer moet in zijn doen en laten op de arbeidsplaats, overeenkomstig zijn opleiding en de door de werkgever gegeven instructies, naar zijn beste vermogen zorg dragen voor zijn eigen veiligheid en gezondheid en deze van de andere betrokken personen.
Daartoe moeten de werknemers vooral, overeenkomstig hun opleiding en de door de werkgever gegeven instructies :
1° op de juiste wijze gebruik maken van machines, toestellen, gereedschappen, gevaarlijke stoffen, vervoermiddelen en andere middelen;
2° op de juiste wijze gebruik maken van de persoonlijke beschermingsmiddelen die hun ter beschikking zijn gesteld en die na gebruik weer opbergen;
3° de specifieke veiligheidsvoorzieningen van met name machines, toestellen, gereedschappen, installaties en gebouwen niet willekeurig uitschakelen, veranderen of verplaatsen en deze voorzieningen op de juiste manier gebruiken;
4° de werkgever en de interne dienst voor preventie en bescherming op het werk onmiddellijk op de hoogte brengen van iedere werksituatie waarvan zij redelijkerwijs kunnen vermoeden dat deze een ernstig en onmiddellijk gevaar voor de veiligheid en de gezondheid met zich brengt, alsmede van elk vastgesteld gebrek in de beschermingssystemen;
5° bijstand verlenen aan de werkgever en de interne dienst voor preventie en bescherming op het werk, zolang dat nodig is om hen in staat te stellen alle taken uit te voeren of aan alle verplichtingen te voldoen die met het oog op het welzijn van de werknemers bij de uitvoering van hun werk zijn opgelegd;
6° bijstand verlenen aan de werkgever en de interne dienst voor preventie en bescherming op het werk, zolang dat nodig is, opdat de werkgever ervoor kan zorgen dat het arbeidsmilieu en de arbeidsomstandigheden veilig zijn en geen risico's opleveren voor de veiligheid en de gezondheid binnen hun werkterrein.
(7° op positieve wijze bijdragen tot het preventiebeleid dat wordt tot stand gebracht in het kader van de bescherming van de werknemers tegen geweld, pesterijen en ongewenst seksueel gedrag op het werk, zich onthouden van iedere daad van geweld, pesterijen of ongewenst seksueel gedrag op het werk en zich onthouden van elk wederrechtelijk gebruik [1 van de procedures]1.) <W 2002-06-11/31, art. 4, 006; Inwerkingtreding : 01-07-2002>
De Koning kan de verplichtingen van de werknemers nader bepalen en verder uitwerken met toepassing van of ter voorkoming van specifieke risicosituaties.
----------
(1)<W 2014-02-28/21, art. 3, 029; Inwerkingtreding : 01-09-2014>
Hoofdstuk IIbis. - Specifieke bepalingen betreffende ondernemingen met een bepaalde risicovolle activiteiten. <Ingevoegd bij W 2004-12-27/30, art. 157, Inwerkingtreding : 01-01-2005>
```

### welfare-act-1996 p-3ab1e924d89b64a881e5081a (cited by lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09)

```text
Art. 6bis. <Ingevoegd bij W 2004-12-27/30, art. 157, Inwerkingtreding : 01-01-2005> Elke werkgever is verplicht om voor in zijn bedrijf verrichte sloop- of verwijderingswerkzaamheden waarbij belangrijke hoeveelheden asbest kunnen vrijkomen, een beroep te doen op een daartoe erkende onderneming.
Elke werkgever, die sloop- of verwijderingswerkzaamheden uitvoert waarbij belangrijke hoeveelheden asbest kunnen vrijkomen, moet, met het oog op de bescherming van de werknemers waarop hij een beroep doet voor het uitvoeren van die werken, erkend worden.
De Koning bepaalt de voorwaarden waaronder en de nadere regels volgens welke de ondernemingen bedoeld in het eerste lid en de werkgevers bedoeld in het tweede lid kunnen erkend worden, wat de technische bekwaamheden waarover men moet beschikken betreft om de werken uit te voeren, de beschermingsmiddelen voor de werknemers, alsook hun vorming en informatie.
De Koning kan, bij besluit overlegd in Ministerraad, de in het eerste en tweede lid bedoelde verplichting uitbreiden tot die gevallen waar het niet correct uitvoeren van zeer gespecialiseerde werkzaamheden aanleiding kan geven tot een ernstig probleem voor de werknemers.
```

### welfare-act-1996 p-d3b004e1ab151490adc1c667 (context by lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09)

```text
Art. 6ter. [1 De werken bedoeld in artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vormen het voorwerp van een voorafgaande aangifte bij de daartoe door de Koning aangeduide overheid.
Deze aangifte gebeurt overeenkomstig de bepalingen van artikel 30bis van voormelde wet van 27 juni 1969 en de uitvoeringsbesluiten ervan.
De Koning kan eveneens bepalen in welke gevallen de aangifte met het oog op de veiligheid en gezondheid van de werknemers vereist is.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 3, 026; Inwerkingtreding : 01-01-2014>
HOOFDSTUK III. - (Bijzondere bepalingen betreffende tewerkstelling op eenzelfde arbeidsplaats of op aanpalende of naburige arbeidsplaatsen.) <W 2007-06-03/81, art. 86; Inwerkingtreding : 02-08-2007>
```

### civil-code-book-6-extracontractual-liability-2024 p-d81baa1f4204da378bbfefa8 (context by lk-52cf6067-c3a7-4d1a-a839-714cd82ead08, lk-543cd91d-0d63-40b7-8ad2-b9b9dafc7ec5)

```text
Art. 43. De wet van 25 februari 1991 betreffende de aansprakelijkheid voor produkten met gebreken wordt opgeheven.
HOOFDSTUK 5. - Overgangsbepaling
```

### civil-code-book-6-extracontractual-liability-2024 p-5c1b86978080b012ff456302 (cited by lk-52cf6067-c3a7-4d1a-a839-714cd82ead08, lk-543cd91d-0d63-40b7-8ad2-b9b9dafc7ec5)

```text
Art. 44. De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet.
Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-6-extracontractual-liability-2024 p-b2596cb3964db4383b81eb82 (cited by lk-52cf6067-c3a7-4d1a-a839-714cd82ead08, lk-543cd91d-0d63-40b7-8ad2-b9b9dafc7ec5)

```text
Art. 45. Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
```

### civil-code-book-6-extracontractual-liability-2024 p-53ad92b1a8315d5f54608528 (context by lk-52cf6067-c3a7-4d1a-a839-714cd82ead08)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3213 Integraal Verslag: 1 februari 2024.
```

### civil-code-book-6-extracontractual-liability-2024 p-252f6a2654b7b6b762bb0ba3 (context by lk-52cf6067-c3a7-4d1a-a839-714cd82ead08, lk-543cd91d-0d63-40b7-8ad2-b9b9dafc7ec5)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2024020718
Naar boven
Naar boven
```

### civil-code-book-6-extracontractual-liability-2024 p-6b3cd3df0a6fc1feb985525f (cited by lk-52cf6067-c3a7-4d1a-a839-714cd82ead08, lk-543cd91d-0d63-40b7-8ad2-b9b9dafc7ec5)

```text
Titel
2024001600
7 FEBRUARI 2024. - Wet houdende boek 6 "Buitencontractuele aansprakelijkheid" van het Burgerlijk Wetboek
Bron: Justitie
Publicatie: 1 juli 2024
Nummer: 2024001600
bladzijde: 79393
Dossiernummer: 2024-02-07/18
Inwerkingtreding : 1 januari 2025
Deze tekst heeft de volgende teksten gewijzigd:
1935021450 1960071501 1964070106 1969021803 1976071205 1980022050 2003002035 2012021063 2014011326 2021040269 1967062604 1991009354 2019A41000 1804032153 2007000663 1987022077 1965040806 2022A32058 2002021488 1968031601 2014009316 2014011239 2019A12565 1926072350 2007007077 1867060850 1991021064 2002A21488
```

### civil-code-book-6-extracontractual-liability-2024 p-1a0a1bad4f2307dbb9de23c1 (context by lk-52cf6067-c3a7-4d1a-a839-714cd82ead08, lk-543cd91d-0d63-40b7-8ad2-b9b9dafc7ec5)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### civil-code-book-6-extracontractual-liability-2024 p-4105e4a0af053bb7afbc4126 (context by lk-543cd91d-0d63-40b7-8ad2-b9b9dafc7ec5)

```text
Art. 2. Boek 6 van het Burgerlijk Wetboek, ingevoegd bij artikel 2 van de wet van 13 april 2019 tot invoering van een Burgerlijk Wetboek en tot invoeging van boek 8 "Bewijs" in dat Wetboek, bevat de volgende bepalingen:
"Boek 6. Buitencontractuele aansprakelijkheid
HOOFDSTUK 1. - Inleidende bepalingen
Afdeling 1. - Algemene bepaling
```

### civil-code-book-6-extracontractual-liability-2024 p-c12be7c6df30225ad66203a0 (cited by lk-543cd91d-0d63-40b7-8ad2-b9b9dafc7ec5)

```text
Art. 6.1. Aanvullend recht
De bepalingen van dit boek zijn van aanvullend recht tenzij uit de tekst of de draagwijdte ervan blijkt dat ze geheel of gedeeltelijk een karakter van dwingend recht of van openbare orde hebben.
Afdeling 2. - Samenloop
```

### civil-code-book-6-extracontractual-liability-2024 p-85177db561baa04e1858b5e6 (context by lk-543cd91d-0d63-40b7-8ad2-b9b9dafc7ec5)

```text
Art. 6.2. Niet-exclusieve werking
Tenzij de wet of het contract anders bepaalt, belet de toepassing van een bepaling van dit boek niet de toepassing van andere bepalingen van dit boek, van andere delen van dit Wetboek of van andere wetten.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-40eac9061391a4cfda1d939f (context by lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b)

```text
Art. 34. In bijlage VI.3-1 van dezelfde codex worden de volgende wijzigingen aangebracht:
1° in punt 1 worden de woorden "ten minste" ingevoegd tussen de woorden "blootstelling aan asbest" en de woorden "de volgende ziekten";
2° de bepaling onder punt 1 wordt aangevuld met de volgende streepjes:
"- maag- en darmkanker;
- eierstokkanker;
- niet-kwaadaardige pleurale ziekten.";
3° in de bepaling onder punt 3 worden de woorden "een beoordeling van de medische geschiktheid van de werknemer om een ademhalingstoestel te dragen" ingevoegd tussen de woorden "- een persoonlijk gesprek" en de woorden "- een algemeen klinisch onderzoek, met name van de borstkas;".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-40150918f1635f8b4c68b2ca (cited by lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b)

```text
Art. 35. In punt B van bijlage VI.3-2 van dezelfde codex, worden de volgende wijzigingen aangebracht:
1° de bepaling onder 2° wordt vervangen als volgt:
"2° de techniek voor de uitvoering van de werken werd overeenkomstig hoofdstuk VI, geëvalueerd door luchtmetingen uitgevoerd door het laboratorium met toepassing van artikel VI.3-18;";
2° de bepaling onder 3° wordt vervangen als volgt:
"3° indien de grenswaarde wordt overschreden, wordt de werkmethode aangepast of een andere techniek toegepast;";
3° de bepaling onder 4° wordt vervangen als volgt:
"4° bij het uitvoeren van de werkzaamheden dragen de werknemers een motoraangedreven volgelaatsmasker met P3 filter of elk ander toestel met een gelijkwaardige of hogere doelmatigheid, tenzij uit de risicoanalyse blijkt dat een lagere doelmatigheid voldoende is; er worden douches voorzien tenzij uit de risicoanalyse blijkt dat die niet vereist zijn.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-246245d79da2a371dbd4dbc0 (context by lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b)

```text
Art. 36. In dezelfde codex wordt de bijlage VI.3-4 vervangen door de bijlage II gevoegd bij dit besluit.
```

### wellbeing-at-work-code-2017 p-ac97b1ac5ba49c1cc99468f5 (context by lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b)

```text
Art. VI.3-53.Al naargelang de toestand waarin het asbest of het asbesthoudend materiaal zich bevindt, past de werkgever ��n van de volgende technieken toe :
1� eenvoudige handelingen;
2� de couveusezak-methode;
3� de hermetisch afgesloten zone.
De werkgever die de sloop- of asbestverwijderingswerken zal uitvoeren, vraagt aan zijn [1 preventieadviseur-arbeidsarts]1 en aan zijn preventieadviseur arbeidsveiligheid een advies over de keuze van de te gebruiken technieken.
Hij informeert zijn Comit� en de werkgever bij wie de werkzaamheden worden verricht over de gekozen techniek.
Deze laatste werkgever informeert op zijn beurt zijn [1 preventieadviseur-arbeidsarts]1 en zijn preventieadviseur arbeidsveiligheid, en zijn Comit�.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 3. - Eenvoudige handelingen
```

### wellbeing-at-work-code-2017 p-775d59d5ebdc98a4f22612b5 (cited by lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b)

```text
Art. VI.3-54.[1 De techniek van de eenvoudige handelingen zijn methodes van verwijdering van asbest of asbesthoudend materiaal die uitsluitend mogen worden toegepast voor de gevallen bedoeld in bijlage VI.3-2, A.]1
Hierbij worden steeds de preventiemaatregelen, zoals bedoeld in bijlage VI.3-2, B, in acht genomen.
----------
(1)<KB 2025-12-19/29, art. 27, 033; Inwerkingtreding : 22-12-2025>
Afdeling 4. - De Couveusezak-methode
```

### wellbeing-at-work-code-2017 p-575b3a7fbd7b03203d831793 (context by lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b)

```text
Art. VI.3-55.� 1. Het verwijderen van de isolatie rond leidingen die losgebonden asbest bevat, mag uitgevoerd worden door middel van de couveusezak-methode indien het werken in open lucht betreft en voor zover de volgende voorwaarden vervuld zijn :
1� de totale diameter van de leiding, inclusief de isolatie, is ten hoogste 60 cm;
2� het gaat om een enkelvoudige leiding die gemakkelijk bereikbaar is;
3� de temperatuur van de leiding bedraagt zowel intern als extern maximum 30 � C;
4� de isolatie is nauwelijks of niet noemenswaardig beschadigd of er zijn weinig vezels zichtbaar en kleine beschadigingen moeten van die aard zijn dat ze door kleefband kunnen worden gedicht;
5� de isolatie is niet omgeven door een harde mantel;
6� de isolatie bevat geen structuren die onverenigbaar zijn met het vlotte gebruik van de couveusezak;
7� de couveusezak moet zonder problemen rond de leiding kunnen aangebracht worden;
8� de concentratie aan asbestvezels in de omgevingslucht is niet hoger dan [1 ��n tiende van de grenswaarde]1.
� 2. In afwijking van het bepaalde in � 1, mag de couveusezak-methode voor het verwijderen van de isolatie rond leidingen die losgebonden asbest bevat, eveneens worden toegepast in gesloten ruimten indien aan volgende bijkomende voorwaarden is voldaan :
1� uit de in de artikelen VI.3-15 en VI.3-16 bedoelde risicoanalyse blijkt dat de toepassing van deze methode betere garanties biedt voor het welzijn van de werknemers dan de toepassing van enige andere methode;
2� de afwijking wordt vermeld en omstandig gemotiveerd in de melding, bedoeld in artikel VI.3-27 [1 , alsook de voorziene maatregelen in geval zich een incident zou voordoen]1.
----------
(1)<KB 2025-12-19/29, art. 28, 033; Inwerkingtreding : 22-12-2025>
```

### accidents-at-work-act-1971 p-25cec757ed9375cc157ed7d7 (context by lk-6a934385-ad2a-46ab-b4c0-70b4427d3fa4)

```text
Art. 48ter.<ingevoegd bij W 1996-04-29/32, art. 8, 023; Inwerkingtreding : 01-01-1995> De (verzekeringsonderneming) en [2 Fedris]2 kunnen een rechtsvordering instellen tegen de (verzekeringsonderneming) die de aansprakelijkheid dekt van de eigenaar (, de bestuurder) of van de houder van het motorvoertuig of tegen het Gemeenschappelijk Waarborgfonds [1 bedoeld in artikel 24, § 1, 1°, van de wet van 13 maart 2016 op het statuut van en het toezicht op de verzekerings- of herverzekeringsondernemingen,]1 tot beloop van de krachtens artikel 48bis, § 1, gedane uitkeringen, de ermee overeenstemmende kapitalen, alsmede de bedragen en kapitalen bedoeld in de (artikelen (...), 51bis, 51ter en 59quinquies). <KB 1996-12-16/33, art. 6, 024; Inwerkingtreding : 01-01-1997, met uitzonderingen; zie KB 1997-08-08/30> <W 2000-08-12/62, art. 48, 033; Inwerkingtreding : 10-09-2000> <W 2001-01-19/42, art. 3, 034; Inwerkingtreding : 03-03-2001> <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>
Ze kunnen die vordering instellen op dezelfde wijze als de getroffene of zijn rechthebbenden en worden gesubrogeerd in de rechten die de getroffene of zijn rechthebbenden bij niet-vergoeding overeenkomstig artikel 48bis, § 1, hadden kunnen uitoefenen krachtens artikel 29bis van de wet van 21 november 1989 betreffende de verplichte aansprakelijkheidsverzekering inzake motorrijtuigen.
----------
(1)<W 2016-03-13/07, art. 681, 084; Inwerkingtreding : 23-03-2016; zie ook art. 756>
(2)<KB 2017-11-23/22, art. 101, 090; Inwerkingtreding : 01-01-2017>
HOOFDSTUK III- De verzekering.
Eerste Afdeling- (Verzekeringsondernemingen). <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>
```

### accidents-at-work-act-1971 p-c87e294c8664ceff8cd2f5ce (cited by lk-6a934385-ad2a-46ab-b4c0-70b4427d3fa4)

```text
Art. 49.<W 1992-12-30/40, art. 57, 020; Inwerkingtreding : 19-01-1993> (De werkgever is verplicht een arbeidsongevallenverzekering aan te gaan bij een verzekeringsonderneming, die :
1° toegelaten is tot de arbeidsongevallenverzekering of de arbeidsongevallenverzekering mag beoefenen in België door middel van een bijkantoor of in vrije dienstverrichting [1 overeenkomstig de wet van 13 maart 2016 op het statuut van en het toezicht op de verzekerings- of herverzekeringsondernemingen]1;
2° voldoet aan alle regels en voorwaarden gesteld door deze wet.) <W 2001-08-10/54, art. 9, 040; Inwerkingtreding : 17-09-2001>
De duur van de verzekeringsovereenkomst mag niet langer zijn dan één jaar; deze duur moet, indien nodig, worden verlengd met de periode die de datum van het ingaan van de overeenkomst scheidt van 1 januari van het jaar dat erop volgt.
Behalve wanneer één der partijen zich er tegen verzet door een aangetekende brief die tenminste drie maanden vóór de vervaldag van de overeenkomst ter post is afgegeven, wordt deze stilzwijgend verlengd voor opeenvolgende periodes van een jaar. (Deze bepaling is niet van toepassing op de verzekeringsovereenkomsten waarvan de duur korter is dan één jaar.) <W 1998-02-22/43, art. 7, 027; Inwerkingtreding : 13-03-1998>
(Met wederzijds akkoord van de werkgever en de verzekeringsonderneming kan de duur van één jaar bedoeld in het tweede en derde lid, vastgesteld worden op drie jaar.) <W 2006-12-27/32, art. 176, 053; Inwerkingtreding : 01-01-2009>
De Koning bepaalt de voorwaarden, de wijze en de termijnen waarop aan de verzekeringsovereenkomst een einde wordt gemaakt.
In de gevallen waarin de (verzekeringsonderneming) zich het recht voorbehoudt de overeenkomst na het zich voordoen van een schadegeval op te zeggen, beschikt de verzekeringnemer over hetzelfde recht. Deze bepaling is niet van toepassing op de verzekeringsovereenkomsten met een duur van drie jaar gesloten met (ondernemingen waarvan het jaargemiddelde van het personeelsbestand meer dan honderd bedraagt of die een loonvolume laten verzekeren van meer dan honderd maal het maximum basisjaarloon bedoeld bij artikel 39.) <W 1998-02-22/43, art. 8, 027; Inwerkingtreding : 13-03-1998> <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>
De (verzekeringsonderneming) dekt alle bij de artikelen 7 en 8 vastgestelde risico's voor alle werknemers in dienst van een werkgever en voor alle werkzaamheden waarvoor zij door die werkgever zijn tewerkgesteld. <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>
(De werkgever behoudt echter de mogelijkheid om het personeel van verschillende exploitatiezetels en om al het huispersoneel in zijn dienst te verzekeren bij afzonderlijke (verzekeringsondernemingen).) <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001> <W 2001-07-19/38, art. 10, 037; Inwerkingtreding : 01-01-2003>
(De werkgever die tevens arbeidsongevallen verzekert, dient de verplichte ongevallenverzekering voor zijn werknemers af te sluiten bij een (verzekeringsonderneming) met wie hij juridisch of commercieel geen enkele binding heeft.) <W 1998-02-22/43, art. 9, 026; Inwerkingtreding : 01-01-1998> <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>
----------
(1)<W 2016-03-13/07, art. 682, 084; Inwerkingtreding : 23-03-2016; zie ook art. 756>
```

### accidents-at-work-act-1971 p-7e3a03a2cce2cae62d70cb4a (context by lk-6a934385-ad2a-46ab-b4c0-70b4427d3fa4)

```text
Art. 49bis.[1 § 1. Wanneer, met uitsluiting van het risico voor de ongevallen op de weg naar of van het werk en de ongevallen overkomen aan de personen bedoeld in artikel 17 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, gedurende de observatieperiode de frequentie en de ernst van de ongevallen de grens overschrijden, wordt het verzekerd risico als een onevenredig verzwaard risico beschouwd, hierna "verzwaard risico" genoemd.
§ 2. Fedris stelt het verzwaarde risico vast en brengt dit ter kennis van de betrokken preventiedienst.
De betrokken preventiedienst is de preventiedienst van de betrokken verzekeringsonderneming, tenzij, na akkoord van het beheerscomité voor de arbeidsongevallen, een preventie-instituut hiermee belast werd voor de werkgevers die op grond van hun hoofdactiviteit behoren tot het ressort van eenzelfde paritair comité, zoals bedoeld in de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
De preventiedienst of Fedris als een preventie-instituut werd aangesteld brengt dit ter kennis van de werkgever.
Wanneer een preventie-instituut werd aangesteld, int Fedris ambtshalve en onverwijld ten laste van deze werkgever een forfaitaire preventie-contributie. Indien er geen preventie-instituut werd aangesteld, int de verzekeringsonderneming onverwijld en zonder tussenpersoon deze contributie.
Indien Fedris belast wordt met de inning van de forfaitaire contributie betaalt het met dit bedrag de acties ter preventie van arbeidsongevallen bij de betrokken werkgevers bepaald in § 3, tweede lid.
§ 3. De werkgever die de forfaitaire preventiecontributie niet gestort heeft voor 1 februari van het jaar dat volgt op de vaststelling, is een opslag, die niet meer dan 10 % van het verschuldigd bedrag mag bedragen, en een verwijlintrest, gelijk aan de wettelijke rentevoet, verschuldigd.
De preventiedienst wendt de forfaitaire preventiecontributie aan voor de voorkoming van arbeidsongevallen bij de betrokken werkgever.
§ 4. De preventiedienst brengt bij Fedris verslag uit over de voorgestelde preventiemaatregelen alsook over de naleving door de betrokken werkgever van de genoemde maatregelen en over zijn medewerking. Een verslag hierover wordt voorgelegd aan het beheerscomité voor de arbeidsongevallen na advies van het Technisch comité voor de preventie. Fedris stelt de informatie ter beschikking van de Algemene Directie Toezicht op het Welzijn op het Werk van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
§ 5. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, op voordracht van de ministers die de arbeidsongevallen en de verzekeringsovereenkomsten onder hun bevoegdheid hebben:
1° de in de eerste paragraaf bedoelde frequentie, ernst, grens, die niet minder mag bedragen dan tweemaal de gemiddelde ernst en frequentie, en duur van de observatieperiode;
2° de berekening, de periode van aanrekening en de wijze van toepassing van de forfaitaire preventiecontributie, die niet minder mag bedragen dan 3.000 euro en niet meer dan 15.000 euro. Deze bedragen worden gekoppeld aan de schommelingen van het indexcijfer van de consumptieprijzen op de door de Koning bepaalde wijze;
3° voor welke ondernemingen, rekening houdend met een minimum aantal arbeidsongevallen die overkomen zijn tijdens de observatieperiode, de forfaitaire preventiecontributie kan geïnd worden;
4° de nadere regels voor de vaststelling en de kennisgeving aan de preventiedienst door Fedris, alsook voor de wijze van rapportering aan Fedris;
5° de nadere regels voor de kennisgeving van het verzwaard risico aan de werkgever;
6° de nadere regels van kennisgeving van de voorgestelde preventiemaatregelen aan de werkgever, de interne of de externe preventieadviseurs en, naargelang van het geval, het comité voor preventie en bescherming op het werk, de syndicale afvaardiging of de werknemers zoals bedoeld in hoofdstuk VIII van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
7° het bedrag en de toepassingsvoorwaarden van de in paragraaf 3 bedoelde opslag;
8° de nadere regels voor de toepassing van dit artikel in geval van tewerkstelling van uitzendkrachten;
9° de voorwaarden en modaliteiten volgens dewelke een bezwaar kan ingediend worden bij het beheerscomité voor de arbeidsongevallen alsook de voorwaarden volgens dewelke dit bezwaar de inning van de forfaitaire preventiecontributie schorst;
10° de voorwaarden waaronder een preventie-instituut kan aangesteld worden voor de werkgevers behorend tot het ressort van eenzelfde paritair comité.]1
```

