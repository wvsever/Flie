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
  "seconds": 14.9,
  "detail": "run by the remote factory executor at dbdafb79fd78d5c5ed55b97a1ac1f193f13b04f6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.5,
  "detail": "run by the remote factory executor at dbdafb79fd78d5c5ed55b97a1ac1f193f13b04f6"
 }
]
```

## lk-85eaf370-389b-474a-8ec2-2b7c8c49e016

- inputSha256: `d0ee7a344301711098144875e6fed99b89b5b33c44d11ce665093a1727c36605`
- dependencyDigests: `{"lk-4d4a3ce7-a6df-4837-8799-10fb30a52b11": "ba9a864d52000715c4063c1196a117d974e6a20c2005c0e988fc20dce08b248f"}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-2a9724fa23b8b82b6541042a (context), brussels-pesticides-ordinance-2013-06-20/p-530588b0b53446604caf5345 (cited), brussels-pesticides-ordinance-2013-06-20/p-e02b8e1a163ac751fedb2a9c (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-54c6428dcc29edf62d96a294 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-f8472ad5ad8e3b9464339b53 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-446ff841f1256994ff843794 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-ffefc435d93281376bda9034 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-a92553b65c94b748fa7e75e3 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-7c5cb27cd05c03ebf250cdbd (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-3b9b9a2d18feb320c241ce6e (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-a5c55e3ec9739a6bf12c034b (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-9f0486a9efbb3b6f222c0044 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-15d13d934b36a9bb3671938e (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-180df51dda5bcc5f252becfe (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-628544ef645a1ebcce64f842 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-85eaf370-389b-474a-8ec2-2b7c8c49e016","kind":"exception","title":"Brussels pesticides ordinance art. 9: restricted exceptional pesticide use","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e11","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"mogen bepaalde pesticiden gebruikt worden omwille van de volksgezondheid of de openbare veiligheid, het natuurbehoud of de bescherming van het plantaardige erfgoed"},{"id":"e12","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"in laatste instantie, voor de beperkte en lokale behandeling met een sproeislang of een rugsproeier op de volgende soorten :"},{"id":"e13","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8"},{"id":"e14","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"vergewist de eigenaar en/of beheerder van het te behandelen gebied zich ervan dat de persoon die de pesticiden toepast :"},{"id":"e15","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"minstens beschikt over een fytolicentie type P2 (Professioneel gebruik) conform het koninklijk besluit van 19 maart 2013"},{"id":"e33","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"In afwijking op de artikelen 6, "},{"id":"e34","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"met naleving van de beginselen van ge"},{"id":"e35","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"De gebruikte pesticiden mogen geen symbool T of C dragen"},{"id":"e36","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"of geen pictogram(men) SGH05, SGH06 of SGH08 dragen"},{"id":"e37","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"De afwijkingsregeling die van toepassing is op artikel 8, "},{"id":"e38","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"slechts pesticiden gebruikt wanneer de beschikbare niet-chemische methoden ondoeltreffend blijken;"},{"id":"e39","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"de voorkeur geeft aan niet-chemische alternatieve methoden;"},{"id":"e40","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"geschikt materiaal gebruikt dat verwaaiing beperkt, dat goed afgesteld is en in goede staat is;"},{"id":"e41","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"zich richt naar de aanbevelingen vermeld op het etiket en de verpakking van de gebruikte producten;"},{"id":"e42","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"bepaalde bufferzones respecteert;"},{"id":"e43","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"alle andere geschikte maatregelen treft om te vermijden dat schade wordt toegebracht aan het leefmilieu."},{"id":"e60","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-f8472ad5ad8e3b9464339b53","quote":"worden aangevuld met onderstaande voorwaarden"},{"id":"e61","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-f8472ad5ad8e3b9464339b53","quote":"de eigenaar en/of beheerder van het te behandelen gebied vergewist zich ervan dat de persoon die de pesticiden gebruikt, voorafgaand de uitzonderlijke toepassing meldt aan Leefmilieu Brussel"},{"id":"e62","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-f8472ad5ad8e3b9464339b53","quote":"per e-mail met vermelding van de datum, het ondernemingsnummer van het bedrijf dat de toepassing uitvoert"},{"id":"e63","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-f8472ad5ad8e3b9464339b53","quote":"van de ordonnantie en de naam van het product, ten minste 2 werkdagen v"},{"id":"e64","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a92553b65c94b748fa7e75e3","quote":"Inwerkingtreding : 27 juli 2024"},{"id":"e65","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a5c55e3ec9739a6bf12c034b","quote":"In afwijking van paragraaf 1 mogen andere gewasbeschermingsmiddelen dan die met een laag risico worden gebruikt in het Brussels Hoofdstedelijk Gewest onder de voorwaarden zoals bedoeld in artikel 9"},{"id":"e66","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-180df51dda5bcc5f252becfe","quote":"De artikelen 2, 3 en 4 treden in werking op de eerste dag van de dertiende maand die volgt op de bekendmaking van dit besluit in het Belgisch Staatsblad."},{"id":"e67","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a92553b65c94b748fa7e75e3","quote":"Publicatie: 17 juli 2024"}],"actor":{"text":"Any user relying on the art. 9, § 1 derogation; the owner and/or manager of the area to be treated, who must make sure that the person applying the pesticides meets the art. 9, § 4 conditions (and, since 2024, the decree art. 5 notice); the applicator, who meets them.","evidenceIds":["e14","e33","e61"]},"action":{"text":"May use the restricted derogation only within stated scope and subject to cumulative art. 9 requirements.","evidenceIds":["e11","e12","e13","e33","e34","e35","e36","e38"]},"conditions":[{"text":"For a derogation the owner or manager of the area ensures that the person applying the pesticides meets all of the following (art. 9, § 4, in the 2014 consolidation; supplemented in 2024, see the next condition): uses pesticides only when the available non-chemical methods prove ineffective; holds at least a P2 phytolicence ('Professioneel gebruik') under the royal decree of 19 March 2013; follows the principles of integrated pest management of annex I and prefers non-chemical methods; uses suitable, well-adjusted equipment in good condition that limits drift; follows the label and packaging recommendations; respects the buffer zones of art. 8, § 2; and takes all other appropriate measures to avoid harm to the environment.","evidenceIds":["e14","e38","e15","e39","e40","e41","e42","e43"]},{"text":"Supplemented by the Brussels government decree of 6 June 2024, art. 5 (in force 27 July 2024 per Justel; art. 8 delays only arts. 2 to 4): the owner and/or manager of the area also makes sure that the person using the pesticides reports the exceptional use to Leefmilieu Brussel beforehand by e-mail, giving the date, the enterprise number of the company carrying out the application, the art. 9, § 1 reason and the product name, at least 2 working days before the planned date of use. Owned by lk-4d4a3ce7-a6df-4837-8799-10fb30a52b11.","evidenceIds":["e60","e61","e62","e63","e64"]},{"text":"Scope note: from the first day of the thirteenth month after publication of the decree of 6 June 2024 (published 17 July 2024; by our count 1 August 2025), decree art. 2, § 2 makes the conditions of art. 9, §§ 1 and 4 the condition for any use in the Region of plant protection products other than low-risk ones, subject to the decree's own exceptions (lk-cb2e1073-29db-4f17-a645-f226e914ad10).","evidenceIds":["e65","e66"]}],"exceptions":[{"text":"By derogation from art. 6, § 1, art. 7, § 1 and art. 8, § 1, a) to c) only, certain pesticides may be used for public health or safety, nature conservation or plant heritage, respecting the principles of integrated pest management, as a last resort, for limited and local treatment with a spray lance or knapsack sprayer of the listed species (certain thistles and docks, invasive species, harmful organisms). The products may not bear the T or C symbol or the SGH05, SGH06 or SGH08 pictograms. No derogation is allowed in the buffer zones of art. 8, § 2.","evidenceIds":["e33","e11","e34","e12","e35","e36","e13"]},{"text":"For the nature reserves, forest reserves and Natura 2000 areas of art. 8, § 1, d) to f), the derogation regime is that of arts. 27, 38 and 47 of the nature-conservation ordinance of 1 March 2012, not art. 9, § 1 of this ordinance.","evidenceIds":["e37"]}],"limitations":["Brussels ordinance of 20 June 2013; archived consolidation updated to 18 June 2014, later amendments not exhaustively excluded. Annex IV and implementing decrees not fully reviewed. Concerns plant protection products, not all biocides.","The separate regional low-risk product requirement is in lk-cb2e1073-29db-4f17-a645-f226e914ad10. Do not treat art. 9 as complete permission.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule.","LR5 improvement 2026-12-11: added the decree of 6 June 2024, art. 5 prior-notice condition to the art. 9, § 4 list (no longer presented as complete) with a DEPENDS_ON edge to lk-4d4a3ce7; added the decree art. 2, § 2 scope note; actor now separates the owner/manager's duty from the applicator's conditions and says 'relying on' (art. 9, § 1 is a direct statutory derogation; any request procedure in implementing decrees was not reviewed). Uses under art. 9, § 1 also trigger the art. 10 access ban and notice (lk-1613e42d-8905-475c-8a15-abc902afe187) and the art. 11 register (lk-b732cdf1-5d71-4ab1-ad75-2731b24f7e0f); those are consequences, not prerequisites, so no typed edge is added."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378","evidenceIds":["e14","e33","e11","e12","e13","e34","e35","e36","e38","e15","e39","e40","e41","e42","e43","e37"],"note":"Independently applicable research claim retaining original version-bound evidence."},{"type":"DEPENDS_ON","target":"lk-4d4a3ce7-a6df-4837-8799-10fb30a52b11","evidenceIds":["e60","e61","e63"],"note":"Decree art. 5 supplements the art. 9, § 4 conditions with the prior notice to Leefmilieu Brussel owned by lk-4d4a3ce7."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e66","e65","e67"],"note":"Latest start among the parts used: art. 2 § 2 of the Brussels decree of 6 June 2024. Art. 8 of the Brussels decree of 6 June 2024 brings its arts. 2 to 4 into force on the first day of the thirteenth month after publication; publication was on 17 July 2024, which gives 1 August 2025 by our count. The notice of art. 5 of that decree applies since 27 July 2024 and art. 9 of the ordinance is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-886536e8-1d87-4ceb-ba59-5147768b4eb7

- inputSha256: `33322fec53637ab37d4dee50bdde41f468e47f9a20dbd3968f18aa51812c0faa`
- dependencyDigests: `{"lk-c17e11fe-48b9-4d5b-b170-4d412109012e": "f885cf1c2c185ad60092dffc3d6f02f250ff78d4f030fe6e781a5f29d3164f3b"}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-fcf60ad5f67b7a31a5c4e123 (context), brussels-pesticides-ordinance-2013-06-20/p-b81bd6728fdef4afde4ea0b3 (cited), brussels-pesticides-ordinance-2013-06-20/p-9406d15d23043023038ec0c3 (context), brussels-pesticides-ordinance-2013-06-20/p-29747dbceda005b4fced097f (context), brussels-pesticides-ordinance-2013-06-20/p-74b40278815c609a3ff994c2 (cited), brussels-pesticides-ordinance-2013-06-20/p-acaa02186817accef6ca22f7 (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (context), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (cited), brussels-phytolicence-training-decree-2017-03-31/p-40450270baa224038ede532b (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context), brussels-phytolicence-training-decree-2017-03-31/p-8eb81eccb9cea10ef83fe3c7 (context), brussels-phytolicence-training-decree-2017-03-31/p-75afc7f5ea0733a8392447ae (cited), brussels-phytolicence-training-decree-2017-03-31/p-7b942d8ef2f499bf175b2c02 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-886536e8-1d87-4ceb-ba59-5147768b4eb7","kind":"obligation","title":"Brussels ordinance of 20 June 2013 on pesticide use, arts. 13, § 1, fourth paragraph, and 16 (in force 19 May 2017): renewal of a phytolicence is conditional, at least for persons who carry out their activity or are established in the Brussels-Capital Region, on following the continuing training, which means taking part in 6 training activities for P3, 4 for P2, 2 for NP and 3 for P1 on one or more annex II subjects","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"De vernieuwing van een fytolicentie is ondergeschikt aan het volgen van de aanvullende opleiding bedoeld in artikel 16."},{"id":"e2","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-74b40278815c609a3ff994c2","quote":"De aanvullende opleiding voor de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik) impliceert de deelname aan respectievelijk 6, 4, 2 en 3 opleidingsactiviteiten die een of meer in bijlage II bedoelde onderwerpen behandelen."},{"id":"e3","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."},{"id":"e4","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"},{"id":"e5","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"Professionele gebruikers, distributeurs en voorlichters die hun activiteit uitoefenen of gevestigd zijn op het grondgebied van het Brussels Hoofdstedelijk Gewest"},{"id":"e6","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-74b40278815c609a3ff994c2","quote":"Ze omvat de materies bedoeld in bijlage II, rekening houdend met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie."},{"id":"e7","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-75afc7f5ea0733a8392447ae","quote":"ze wordt georganiseerd in het Brussels Hoofdstedelijk Gewest en voldoet aan de voorwaarden opgenomen in artikel 16 van de ordonnantie van 20 juni 2013;"}],"actor":{"text":"The holder of a phytolicence who wants it renewed and who, as a professional user, distributor or adviser, carries out the activity or is established in the Brussels-Capital Region (art. 13, § 1, first paragraph). The fourth paragraph, on renewal, does not itself name the holders it covers.","evidenceIds":["e1","e5"]},"action":{"text":"Follows the continuing training of art. 16 as a condition for renewal.","evidenceIds":["e1"]},"conditions":[{"text":"For the P3, P2, NP and P1 licences the continuing training means taking part in the set number of training activities, each on one or more annex II subjects.","evidenceIds":["e2"]},{"text":"The continuing training covers the annex II subjects, taking into account the tasks and responsibilities of the holder of the phytolicence concerned.","evidenceIds":["e6"]},{"text":"A continuing-training activity under the decree of 31 March 2017 is organised in the Brussels-Capital Region and meets art. 16 of the ordinance.","evidenceIds":["e7"]}],"timing":[{"text":"Arts. 13 to 16 entered into force on the same date as the decree of 31 March 2017, which Justel gives as 19 May 2017.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Training activities: P3 6, P2 4, NP 2, P1 3.","evidenceIds":["e2"]}],"limitations":["The link to the Region is read from the first paragraph of art. 13, § 1. Whether the fourth paragraph also reaches a holder without that link, whose federal licence is renewed under federal art. 38, is not stated and stays UNKNOWN.","Whether activities followed outside the Brussels-Capital Region count for a holder who works in Brussels is not stated in the texts read and stays UNKNOWN. The other conditions of art. 8, § 1 of the decree are not restated here.","Art. 16 gives no number for the P2s licence. Federal art. 38 does (two activities) and sets the same numbers for the other types; that rule, the six-year validity and the renewal deadline are in lk-656adefd-04f1-472c-b156-3cbf7e990400.","The ordinance text read here does not itself say within which period the activities must be followed. Duration and certificates of the activities: lk-95436492-a47d-419d-b285-34ff51bfdea3.","Quoted from the Dutch Justel consolidation of the Brussels ordinance of 20 June 2013 (text updated to 18 June 2014, one archived version, no version dates, so evidence is UNDATED). The French text was not compared. The yearly Justel lists checked on 10 December 2026 show no later ordinance naming it in its title; an amendment inside an ordinance with another title is not excluded, and the authentic Gazette text was not read. Of the 17 implementing decrees Justel lists, only those of 31 March 2017 and 6 June 2024 are archived and read. Currency beyond this stays UNKNOWN.","LR5 improvement 2026-12-23: created as an atomic successor of lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, which joined six rules with different triggers and consequences (ATOMICITY findings of chatgpt-20261220-1725-6d3e and chatgpt-20261220-1731-b8d7).","LR5 improvement 2026-12-23, second pass (findings of claude-20261223-r217a): added the link to the Brussels-Capital Region, art. 16, second paragraph, and the place of the activities (decree, art. 8, § 1, 1°). This revision is not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site or person is covered. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed","evidenceIds":["e1"],"note":"Atomic successor: continuing training for renewal (arts. 13, § 1, fourth paragraph, and 16)."},{"type":"DEPENDS_ON","target":"lk-c17e11fe-48b9-4d5b-b170-4d412109012e","evidenceIds":["e5"],"note":"Persons covered by art. 13, § 1, first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-05-19","evidenceIds":["e4","e3"],"note":"Arts. 13 to 16 of the Brussels ordinance of 20 June 2013 entered into force together with the Brussels phytolicence training decree of 2017, on 19 May 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b732cdf1-5d71-4ab1-ad75-2731b24f7e0f

- inputSha256: `05546a18b5486d91f1bf9edac575d1ea08626bb91979d024aced4dc747839979`
- dependencyDigests: `{}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-e02b8e1a163ac751fedb2a9c (context), brussels-pesticides-ordinance-2013-06-20/p-00b2259bb0e695f92572d6c4 (cited), brussels-pesticides-ordinance-2013-06-20/p-fcf60ad5f67b7a31a5c4e123 (context), brussels-pesticides-ordinance-2013-06-20/p-4cdd161b90bdf70b8a012acb (context), brussels-pesticides-ordinance-2013-06-20/p-385ff5f152cb361659184870 (cited), brussels-pesticides-ordinance-2013-06-20/p-3500fa6254da5b6a1d55161d (context), brussels-pesticides-ordinance-2013-06-20/p-143011d593a70e980a6778ec (context), brussels-pesticides-ordinance-2013-06-20/p-4299080add5173e6187c5818 (cited), brussels-pesticides-ordinance-2013-06-20/p-3ced0e3f30a1d7375d8e15a5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b732cdf1-5d71-4ab1-ad75-2731b24f7e0f","kind":"obligation","title":"Brussels pesticides ordinance: manager retains pesticide use register for at least three years","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e18","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-00b2259bb0e695f92572d6c4","quote":"moet de beheerder van het behandelde gebied, ten minste drie jaar lang, een register bijhouden van de pesticiden die hij gebruikt, met vermelding van de naam van het pesticide, de datum van gebruik, de gebruikte dosis, het gebied en het gewas waarvoor het pesticide werd gebruikt"},{"id":"e46","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-00b2259bb0e695f92572d6c4","quote":"Voor elk gebruik van pesticiden toegestaan conform de artikelen 6, "},{"id":"e47","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-385ff5f152cb361659184870","quote":"Inwerkingtreding : 21 juni 2013"},{"id":"e48","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-4299080add5173e6187c5818","quote":"Art. 26.Deze ordonnantie treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van de artikelen 7 en 13 tot en met 16."}],"actor":{"text":"Manager of an area treated under art. 6 § 2 or art. 9 § 1.","evidenceIds":["e46","e18"]},"action":{"text":"Keeps pesticide-use register for at least three years, recording product name, date, dose, area and crop.","evidenceIds":["e18","e46"]},"timing":[{"text":"For each use permitted under art. 6, § 2 or art. 9, § 1, the manager of the treated area keeps the register of pesticides used for at least three years.","evidenceIds":["e46","e18"]}],"limitations":["Brussels ordinance of 20 June 2013; archived consolidation updated to 18 June 2014, later amendments not exhaustively excluded. Annex IV and implementing decrees not fully reviewed. Concerns plant protection products, not all biocides.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378","evidenceIds":["e46","e18"],"note":"Independently applicable research claim retaining original version-bound evidence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-06-21","evidenceIds":["e47","e48"],"note":"Art. 26 of the Brussels ordinance of 20 June 2013 brings it into force on publication, 21 June 2013, except for art. 7 and arts. 13 to 16. The register rule is not among the exceptions and carries no amendment marker."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c17e11fe-48b9-4d5b-b170-4d412109012e

- inputSha256: `f885cf1c2c185ad60092dffc3d6f02f250ff78d4f030fe6e781a5f29d3164f3b`
- dependencyDigests: `{}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-fcf60ad5f67b7a31a5c4e123 (context), brussels-pesticides-ordinance-2013-06-20/p-b81bd6728fdef4afde4ea0b3 (cited), brussels-pesticides-ordinance-2013-06-20/p-9406d15d23043023038ec0c3 (context), brussels-pesticides-ordinance-2013-06-20/p-94f415f804cd415240b43158 (cited), brussels-pesticides-ordinance-2013-06-20/p-bf2dd94b6642619e7a4bf07d (cited), brussels-pesticides-ordinance-2013-06-20/p-0a1f19539edb0305a8de14f4 (cited), brussels-pesticides-ordinance-2013-06-20/p-25e3f72f67a680327647333f (context), brussels-pesticides-ordinance-2013-06-20/p-9df7df5c1615dade78606365 (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (context), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (cited), brussels-phytolicence-training-decree-2017-03-31/p-40450270baa224038ede532b (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c17e11fe-48b9-4d5b-b170-4d412109012e","kind":"obligation","title":"Brussels ordinance of 20 June 2013 on pesticide use, art. 13, § 1, first paragraph (with arts. 2 and 3, 9° and 13°; in force 19 May 2017): professional users of plant protection products, distributors and advisers who carry out their activity or are established in the Brussels-Capital Region must have thorough knowledge of the annex II subjects, taking into account the responsibilities and tasks of the phytolicence concerned; managers of public spaces count as professional users","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"Professionele gebruikers, distributeurs en voorlichters die hun activiteit uitoefenen of gevestigd zijn op het grondgebied van het Brussels Hoofdstedelijk Gewest moeten een grondige kennis hebben van de onderwerpen opgesomd in bijlage II, rekening houdend met de specifieke aansprakelijkheden en taken van de bedoelde fytolicentie."},{"id":"e2","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-bf2dd94b6642619e7a4bf07d","quote":"iedereen die pesticiden gebruikt bij de uitoefening van zijn beroepsactiviteit, en onder anderen de operatoren, technici, werkgevers en zelfstandigen en hun respectieve onderaannemers, zowel in de landbouwsector als in andere sectoren."},{"id":"e3","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-bf2dd94b6642619e7a4bf07d","quote":"De beheerders van openbare ruimten worden als professionele gebruikers beschouwd;"},{"id":"e4","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-0a1f19539edb0305a8de14f4","quote":"elke overheidsdienst belast met het onderhoud en de bescherming van planten die zich in de openbare ruimten bevinden of elke natuurlijke of rechtspersoon die dergelijke diensten uitvoert voor rekening van overheidsdiensten;"},{"id":"e5","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-94f415f804cd415240b43158","quote":"Deze ordonnantie is van toepassing op pesticiden die gewasbeschermingsmiddelen zijn in de zin van artikel 3,"},{"id":"e6","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."},{"id":"e7","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"}],"actor":{"text":"Professional users (anyone who uses the products in the course of a professional activity, including operators, technicians, employers, the self-employed and their respective subcontractors, in agriculture or any other sector), distributors and advisers who carry out their activity or are established in the Brussels-Capital Region. Managers of public spaces are deemed professional users: public services in charge of the upkeep and protection of plants in public spaces, and natural or legal persons providing such services on their behalf.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Must have thorough knowledge of the subjects of annex II, taking into account the specific responsibilities and tasks of the phytolicence concerned.","evidenceIds":["e1"]},"conditions":[{"text":"The ordinance applies to pesticides that are plant protection products in the sense of art. 3, 4°, a); biocides are outside it.","evidenceIds":["e5"]}],"timing":[{"text":"Arts. 13 to 16 entered into force on the same date as the decree of 31 March 2017, which Justel gives as 19 May 2017.","evidenceIds":["e6","e7"]}],"limitations":["The knowledge requirement does not except the P2s licence; only the examination route of the second paragraph does (lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609).","How the knowledge is shown: lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609. Which licence a professional user needs is federal (lk-1e8885a9-388a-47ef-940a-b6c3cc909f87).","The text does not define when a company established elsewhere that works on one Brussels site 'carries out its activity' in the Region; this stays UNKNOWN. The Government may add subjects to annex II (art. 13, § 2); no such addition was researched beyond the two decrees read.","Quoted from the Dutch Justel consolidation of the Brussels ordinance of 20 June 2013 (text updated to 18 June 2014, one archived version, no version dates, so evidence is UNDATED). The French text was not compared. The yearly Justel lists checked on 10 December 2026 show no later ordinance naming it in its title; an amendment inside an ordinance with another title is not excluded, and the authentic Gazette text was not read. Of the 17 implementing decrees Justel lists, only those of 31 March 2017 and 6 June 2024 are archived and read. Currency beyond this stays UNKNOWN.","LR5 improvement 2026-12-23: created as an atomic successor of lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, which joined six rules with different triggers and consequences (ATOMICITY findings of chatgpt-20261220-1725-6d3e and chatgpt-20261220-1731-b8d7). Not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site or person is covered. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed","evidenceIds":["e1"],"note":"Atomic successor: the knowledge requirement of art. 13, § 1, first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-05-19","evidenceIds":["e7","e6"],"note":"Arts. 13 to 16 of the Brussels ordinance of 20 June 2013 entered into force together with the Brussels phytolicence training decree of 2017, on 19 May 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e6d526cd-80f7-4974-9f89-6aaf8ee10075

- inputSha256: `5d079913a5b8e854b55b8bdcfb0e8154cf85e61f5eab74c03a65ff6c5e0bc0e2`
- dependencyDigests: `{"lk-85eaf370-389b-474a-8ec2-2b7c8c49e016": "d0ee7a344301711098144875e6fed99b89b5b33c44d11ce665093a1727c36605"}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-fda1fd6b42cd36682f3d954f (context), brussels-pesticides-ordinance-2013-06-20/p-a6209e93d625d5422b09899d (cited), brussels-pesticides-ordinance-2013-06-20/p-38f9e4b2d42d8eac05223ce0 (context), brussels-pesticides-ordinance-2013-06-20/p-bf2dd94b6642619e7a4bf07d (context), brussels-pesticides-ordinance-2013-06-20/p-0a1f19539edb0305a8de14f4 (cited), brussels-pesticides-ordinance-2013-06-20/p-25e3f72f67a680327647333f (context), brussels-pesticides-ordinance-2013-06-20/p-2a9724fa23b8b82b6541042a (context), brussels-pesticides-ordinance-2013-06-20/p-530588b0b53446604caf5345 (cited), brussels-pesticides-ordinance-2013-06-20/p-e02b8e1a163ac751fedb2a9c (context), brussels-pesticides-ordinance-2013-06-20/p-9df7df5c1615dade78606365 (context), brussels-pesticides-ordinance-2013-06-20/p-94f415f804cd415240b43158 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-ffefc435d93281376bda9034 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-a92553b65c94b748fa7e75e3 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-7c5cb27cd05c03ebf250cdbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e6d526cd-80f7-4974-9f89-6aaf8ee10075","kind":"obligation","title":"Brussels pesticides ordinance art. 6, § 1, second paragraph: the manager of public spaces (art. 3, 13°: a public service maintaining and protecting plants in public spaces, or a person performing those services on its behalf) uses techniques other than pesticides; fully from 1 January 2019 after the art. 6, § 2 transition, subject only to the restricted art. 9, § 1 derogation","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e2","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-a6209e93d625d5422b09899d","quote":"De beheerder van openbare ruimten dient andere technieken te gebruiken dan pesticiden."},{"id":"e3","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-a6209e93d625d5422b09899d","quote":"is het gebruik van pesticiden toegestaan tot uiterlijk 31 december 2018"},{"id":"e4","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-0a1f19539edb0305a8de14f4","quote":"elke overheidsdienst belast met het onderhoud en de bescherming van planten die zich in de openbare ruimten bevinden of elke natuurlijke of rechtspersoon die dergelijke diensten uitvoert voor rekening van overheidsdiensten;"},{"id":"e5","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-0a1f19539edb0305a8de14f4","quote":"de parken en plantsoenen;"},{"id":"e6","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-0a1f19539edb0305a8de14f4","quote":"de wegranden, bermen en andere terreinen van het openbaar domein die deel uitmaken van de weg of erbij horen, autosnelwegen, spoorwegen, tramsporen en busbanen inbegrepen;"},{"id":"e7","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-0a1f19539edb0305a8de14f4","quote":"de terreinen die al dan niet tot het openbaar domein behoren waarvan een overheid eigenaar, vruchtgebruiker, pachter, opstalhouder of huurder is en die voor openbaar nut worden gebruikt of horen bij een gebouw dat voor openbaar nut wordt gebruikt"},{"id":"e11","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"mogen bepaalde pesticiden gebruikt worden omwille van de volksgezondheid of de openbare veiligheid, het natuurbehoud of de bescherming van het plantaardige erfgoed"},{"id":"e12","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"in laatste instantie, voor de beperkte en lokale behandeling met een sproeislang of een rugsproeier op de volgende soorten :"},{"id":"e13","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8"},{"id":"e19","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-a6209e93d625d5422b09899d","quote":"Het plan beschrijft ook de overwogen maatregelen om het verbod op het gebruik van pesticiden in openbare ruimten na te leven uiterlijk 1 januari 2019"},{"id":"e33","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"In afwijking op de artikelen 6, "},{"id":"e34","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"met naleving van de beginselen van ge"},{"id":"e35","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"De gebruikte pesticiden mogen geen symbool T of C dragen"},{"id":"e36","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"of geen pictogram(men) SGH05, SGH06 of SGH08 dragen"},{"id":"e60","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-0a1f19539edb0305a8de14f4","quote":"de goederen bedoeld in artikel 1 van de wet van 19 december 1854 houdende het Boswetboek, en dit ongeacht hun oppervlakte;"},{"id":"e61","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-0a1f19539edb0305a8de14f4","quote":"de oevers van waterlopen, vijvers, moerassen of alle andere wateren die tot het openbaar domein behoren;"},{"id":"e62","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-0a1f19539edb0305a8de14f4","quote":"met uitzondering van boomkwekerijen en tuinbouwinstallaties die uitsluitend voor openbare diensten zijn bestemd, de instellingen gelegen in het openbaar domein en die productie, onderzoek en onderwijs in land- en tuinbouw tot doel hebben, net als de plaatsen en gebouwen opgesomd in bijlage IV bij deze ordonnantie;"},{"id":"e66","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-94f415f804cd415240b43158","quote":"Deze ordonnantie is van toepassing op pesticiden die gewasbeschermingsmiddelen zijn in de zin van artikel 3,"},{"id":"e67","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a92553b65c94b748fa7e75e3","quote":"Inwerkingtreding : 27 juli 2024"}],"actor":{"text":"Manager of public spaces (art. 3, 13°): any public service charged with maintaining and protecting plants in public spaces, or any natural or legal person performing such services on behalf of public services. A contractor is a manager only while it performs such plant maintenance and protection services for a public service; other contractors working in a public space are not managers and are bound by the general prohibition of the first paragraph instead.","evidenceIds":["e4","e2"]},"action":{"text":"Uses techniques other than pesticides in public spaces; under art. 2 the pesticides concerned are plant protection products (art. 3, 4°, a)) only, biocides being outside the ordinance.","evidenceIds":["e2","e66"]},"conditions":[{"text":"Public spaces (art. 3, 14°) are: a) parks and public gardens; b) the property referred to in art. 1 of the Forest Code of 19 December 1854, regardless of area; c) verges, banks and other public-domain land forming part of or belonging to the road, motorways, railways, tram tracks and bus lanes included; d) banks of watercourses, ponds, marshes or any other waters belonging to the public domain; e) land, public domain or not, of which an authority is owner, usufructuary, lessee, holder of a building right (opstalhouder) or tenant and which is used for public purposes or belongs to a building used for public purposes.","evidenceIds":["e5","e60","e6","e61","e7"]},{"text":"Excluded from point e): tree nurseries and horticultural installations intended exclusively for public services, public-domain institutions whose purpose is agricultural or horticultural production, research and teaching, and the places and buildings listed in annex IV of the ordinance (annex IV places are governed by art. 7 instead; annex IV itself was not reviewed).","evidenceIds":["e62"]}],"exceptions":[{"text":"Art. 9, § 1 derogation (owned by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016): by derogation from art. 6, § 1 (and art. 7, § 1 and art. 8, § 1, a) to c)) only, certain pesticides may be used for public health or safety, nature conservation or plant heritage, respecting integrated pest management, as a last resort, for limited and local treatment with a spray lance or knapsack sprayer of the listed species (certain thistles and docks, invasive species, harmful organisms); the products may not bear the T or C symbol or the SGH05, SGH06 or SGH08 pictograms. No derogation is allowed in the art. 8, § 2 buffer zones. The derogation applies only if all cumulative art. 9, § 4 conditions and the prior notice under the decree of 6 June 2024 (art. 5) are met, as stated and evidenced in lk-85eaf370-389b-474a-8ec2-2b7c8c49e016; this record does not establish them.","evidenceIds":["e33","e11","e34","e12","e35","e36","e13"]}],"timing":[{"text":"The transitional use in public spaces was allowed until 31 December 2018 at the latest; the ban applies fully from 1 January 2019.","evidenceIds":["e3","e19"]}],"limitations":["GPT-6.2 draft correction 2026-12-11: Article 3, 14° checked against archived Dutch text and French published-text reproduction (NUMAC 2013031469). Verify the referenced Forest Code and current Annex IV; exclusions from this definition do not imply permission to apply pesticides. Acceptance probes: public-domain bank, forest property of any area, exclusively public-service nursery, Annex IV site. Independent final-digest review required.","Brussels ordinance of 20 June 2013; archived consolidation updated to 18 June 2014, later amendments not exhaustively excluded. Annex IV and implementing decrees not fully reviewed. In that consolidation art. 3, 4° defines pesticides as plant protection products (a) and biocides (b), but art. 2 (unamended in the archive) applies the ordinance only to pesticides that are plant protection products within the meaning of art. 3, 4°, a); later amendments of art. 2 or of the definition were not verified.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-15: created as an atomic successor of lk-7628c901-a4fc-45d2-9b44-5be09e802fd4, split because the GPT-6.2 final review of 14 December (ATOMICITY, SPLIT disposition) found that record bundled the general prohibition on any user, the affirmative duty of public-space managers and the art. 9 derogation; the derogation is not duplicated but bound to lk-85eaf370-389b-474a-8ec2-2b7c8c49e016 by DEPENDS_ON.","LR5 improvement 2026-12-15: after the blind final reviews of package lp-2d0b03e0b93c4a404d0eaeac (SCOPE, MINOR), art. 2 is quoted (e66) and the action and source limitation state that the manager's duty concerns plant protection products only, biocides being outside the ordinance."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7628c901-a4fc-45d2-9b44-5be09e802fd4","evidenceIds":["e2"],"note":"Atomic successor: the public-space manager's duty in art. 6, § 1, second paragraph, a different actor from the general prohibition."},{"type":"DEPENDS_ON","target":"lk-85eaf370-389b-474a-8ec2-2b7c8c49e016","evidenceIds":["e33","e13"],"note":"The art. 9, § 1 derogation named in the exceptions is subject to the cumulative art. 9, § 4 conditions and the decree of 6 June 2024, art. 5 notice, owned by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-27","evidenceIds":["e67"],"note":"Latest start among the parts used: the prior notice of art. 5 of the Brussels decree of 6 June 2024, on which the exception relies, in force 27 July 2024. The ban itself is older: the ordinance is in force since 21 June 2013 and the record gives 1 January 2019 for full application."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7

- inputSha256: `f50c1d2389299d7656e4c9eeb604a24a846aa358845a660928ff31dec6cbe1cf`
- dependencyDigests: `{"lk-85eaf370-389b-474a-8ec2-2b7c8c49e016": "d0ee7a344301711098144875e6fed99b89b5b33c44d11ce665093a1727c36605"}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-2a9724fa23b8b82b6541042a (cited), brussels-pesticides-ordinance-2013-06-20/p-530588b0b53446604caf5345 (cited), brussels-pesticides-ordinance-2013-06-20/p-e02b8e1a163ac751fedb2a9c (cited), brussels-pesticides-ordinance-2013-06-20/p-38f9e4b2d42d8eac05223ce0 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-54c6428dcc29edf62d96a294 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-f8472ad5ad8e3b9464339b53 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-446ff841f1256994ff843794 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-ffefc435d93281376bda9034 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-a92553b65c94b748fa7e75e3 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-7c5cb27cd05c03ebf250cdbd (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-3b9b9a2d18feb320c241ce6e (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-a5c55e3ec9739a6bf12c034b (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-9f0486a9efbb3b6f222c0044 (context), brussels-pesticides-ordinance-2013-06-20/p-00b2259bb0e695f92572d6c4 (cited), brussels-pesticides-ordinance-2013-06-20/p-fcf60ad5f67b7a31a5c4e123 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-15d13d934b36a9bb3671938e (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-180df51dda5bcc5f252becfe (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-628544ef645a1ebcce64f842 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7","kind":"prohibition","title":"Brussels pesticides ordinance art. 8 § 1: protected groundwater and nature areas","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e11","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"mogen bepaalde pesticiden gebruikt worden omwille van de volksgezondheid of de openbare veiligheid, het natuurbehoud of de bescherming van het plantaardige erfgoed"},{"id":"e12","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"in laatste instantie, voor de beperkte en lokale behandeling met een sproeislang of een rugsproeier op de volgende soorten :"},{"id":"e13","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8"},{"id":"e25","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"a) de beschermingsgebieden van type I en II bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002"},{"id":"e26","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"b) de beschermingsgebieden van type III bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002"},{"id":"e27","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"c) de beschermingsgebieden van al dan niet in gebruik zijnde grondwaterwinningsgebieden, afgebakend door een kring met een diameter van 10 meter rond de waterwinningsinstallaties;"},{"id":"e28","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"d) de natuurgebieden bedoeld in de artikelen 25, 26 en 32 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;"},{"id":"e29","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"e) de bosreservaten bedoeld in artikel 36 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;"},{"id":"e30","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"f) de Natura 2000-gebieden bedoeld in artikel 3, 27"},{"id":"e33","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"In afwijking op de artikelen 6, "},{"id":"e34","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"met naleving van de beginselen van ge"},{"id":"e35","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"De gebruikte pesticiden mogen geen symbool T of C dragen"},{"id":"e36","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"of geen pictogram(men) SGH05, SGH06 of SGH08 dragen"},{"id":"e37","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"De afwijkingsregeling die van toepassing is op artikel 8, "},{"id":"e47","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"onverminderd de verbodsbepalingen die genomen worden krachtens artikel 47, § 2 van deze ordonnantie."},{"id":"e48","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"De Regering kan de lijst van gebieden bedoeld in de paragrafen 1 en 2 aanvullen"},{"id":"e14","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"vergewist de eigenaar en/of beheerder van het te behandelen gebied zich ervan dat de persoon die de pesticiden toepast :"},{"id":"e38","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"slechts pesticiden gebruikt wanneer de beschikbare niet-chemische methoden ondoeltreffend blijken;"},{"id":"e15","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"minstens beschikt over een fytolicentie type P2 (Professioneel gebruik) conform het koninklijk besluit van 19 maart 2013"},{"id":"e39","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"de voorkeur geeft aan niet-chemische alternatieve methoden;"},{"id":"e40","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"geschikt materiaal gebruikt dat verwaaiing beperkt, dat goed afgesteld is en in goede staat is;"},{"id":"e41","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"zich richt naar de aanbevelingen vermeld op het etiket en de verpakking van de gebruikte producten;"},{"id":"e42","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"bepaalde bufferzones respecteert;"},{"id":"e43","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"alle andere geschikte maatregelen treft om te vermijden dat schade wordt toegebracht aan het leefmilieu."},{"id":"e60","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-f8472ad5ad8e3b9464339b53","quote":"worden aangevuld met onderstaande voorwaarden"},{"id":"e61","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-f8472ad5ad8e3b9464339b53","quote":"de eigenaar en/of beheerder van het te behandelen gebied vergewist zich ervan dat de persoon die de pesticiden gebruikt, voorafgaand de uitzonderlijke toepassing meldt aan Leefmilieu Brussel"},{"id":"e62","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-f8472ad5ad8e3b9464339b53","quote":"per e-mail met vermelding van de datum, het ondernemingsnummer van het bedrijf dat de toepassing uitvoert"},{"id":"e63","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-f8472ad5ad8e3b9464339b53","quote":"van de ordonnantie en de naam van het product, ten minste 2 werkdagen v"},{"id":"e64","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a92553b65c94b748fa7e75e3","quote":"Inwerkingtreding : 27 juli 2024"},{"id":"e65","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a5c55e3ec9739a6bf12c034b","quote":"In afwijking van paragraaf 1 mogen andere gewasbeschermingsmiddelen dan die met een laag risico worden gebruikt in het Brussels Hoofdstedelijk Gewest onder de voorwaarden zoals bedoeld in artikel 9"},{"id":"e70","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-e02b8e1a163ac751fedb2a9c","quote":"Voor elk gebruik van pesticiden toegestaan conform de artikelen 6, "},{"id":"e71","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-e02b8e1a163ac751fedb2a9c","quote":"is de toegang tot het deel van de in de artikelen 6 tot en met 8"},{"id":"e72","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-e02b8e1a163ac751fedb2a9c","quote":"Die informatieve aanplakking wordt ten minste vierentwintig uur"},{"id":"e73","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-00b2259bb0e695f92572d6c4","quote":"moet de beheerder van het behandelde gebied, ten minste drie jaar lang, een register bijhouden van de pesticiden die hij gebruikt"},{"id":"e74","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-180df51dda5bcc5f252becfe","quote":"De artikelen 2, 3 en 4 treden in werking op de eerste dag van de dertiende maand die volgt op de bekendmaking van dit besluit in het Belgisch Staatsblad."},{"id":"e75","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a92553b65c94b748fa7e75e3","quote":"Publicatie: 17 juli 2024"}],"actor":{"text":"User of plant protection products within listed Brussels protection zones.","evidenceIds":["e25","e26","e27","e28","e29","e30","e47","e48"]},"action":{"text":"Does not apply pesticides in the zones expressly listed in Article 8, § 1, except where the applicable derogation regime permits it. The list is not exhaustive of all regional pesticide prohibitions.","evidenceIds":["e25","e26","e27","e28","e29","e30"]},"conditions":[{"text":"Zones of art. 8, § 1: the groundwater protection zones of types I and II, and from 1 January 2016 type III, of the Brussels decree of 19 September 2002; a circle 10 metres in diameter around groundwater catchment installations, in use or not; nature reserves (arts. 25, 26 and 32), forest reserves (art. 36) and Natura 2000 areas of the nature-conservation ordinance of 1 March 2012, without prejudice to prohibitions adopted under its Article 47, § 2. Article 8, § 3 permits the Government to add protected areas.","evidenceIds":["e25","e26","e27","e28","e29","e30","e47","e48"]}],"exceptions":[{"text":"By derogation from art. 6, § 1, art. 7, § 1 and art. 8, § 1, a) to c) only, certain pesticides may be used for public health or safety, nature conservation or plant heritage, respecting the principles of integrated pest management, as a last resort, for limited and local treatment with a spray lance or knapsack sprayer of the listed species (certain thistles and docks, invasive species, harmful organisms). The products may not bear the T or C symbol or the SGH05, SGH06 or SGH08 pictograms. No derogation is allowed in the buffer zones of art. 8, § 2. The derogation is available only subject to the cumulative conditions of art. 9, § 4: the owner and/or manager of the area to be treated makes sure that the person applying the pesticides uses them only when the available non-chemical methods prove ineffective, holds at least a P2 phytolicence ('Professioneel gebruik') under the royal decree of 19 March 2013, follows the integrated pest management principles of annex I and prefers non-chemical alternatives, uses suitable, well-adjusted drift-limiting equipment in good condition, follows the label and packaging recommendations, respects the buffer zones of art. 8, § 2 and takes all other appropriate measures to avoid harm to the environment. Since 27 July 2024 the decree of 6 June 2024, art. 5, adds that the owner and/or manager makes sure the user reports the exceptional use to Leefmilieu Brussel beforehand by e-mail (date, enterprise number of the applying company, art. 9, § 1 reason and product name) at least 2 working days before the planned date (owned by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016 and lk-4d4a3ce7-a6df-4837-8799-10fb30a52b11). Under decree art. 2, § 2 (in force from the first day of the thirteenth month after publication on 17 July 2024), products other than low-risk ones may be used in the Region only under the conditions of art. 9, §§ 1 and 4 (see lk-cb2e1073-29db-4f17-a645-f226e914ad10). Every use under art. 9, § 1 also triggers art. 10 (no public access to the treated part of places visited by the public during treatment and the re-entry period; demarcation and a notice posted at least 24 hours before use) and art. 11 (the manager of the treated area keeps a register of the pesticides used for at least three years).","evidenceIds":["e33","e11","e34","e12","e35","e36","e13","e14","e38","e15","e39","e40","e41","e42","e43","e60","e61","e62","e63","e64","e65","e70","e71","e72","e73"]},{"text":"For the nature reserves, forest reserves and Natura 2000 areas of art. 8, § 1, d) to f), the derogation regime is that of arts. 27, 38 and 47 of the nature-conservation ordinance of 1 March 2012, not art. 9, § 1 of this ordinance.","evidenceIds":["e37"]}],"limitations":["GPT-6.2 draft correction 2026-12-11: the 10 m catchment diameter is retained. The published-text reproduction of the Brussels Government decree of 23 November 2017 (NUMAC 2017031729), Article 1, adds aquatic risk zones under Article 8, § 1, including water/banks, specified connected hardstanding and qualifying contiguous runoff slopes. Obtain authenticated current text and version-bound archive evidence; search existing records for that decree before linking or adding claims. Do not infer Article 9 permission for added zones. Independent final-digest review required.","Brussels ordinance of 20 June 2013; archived consolidation updated to 18 June 2014, later amendments not exhaustively excluded. Annex IV and implementing decrees not fully reviewed. Concerns plant protection products, not all biocides.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule.","LR5 improvement 2026-12-15: the art. 9 derogation now states its cumulative art. 9, § 4 conditions, the decree of 6 June 2024 (arts. 2 and 5) and the art. 10 and 11 duties attached to every derogated use, verified against the archived texts; DEPENDS_ON lk-85eaf370 added.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-pesticides-ordinance-2013-06-20 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378","evidenceIds":["e25","e26","e27","e28","e29","e30","e33","e11","e34","e12","e35","e36","e13","e37"],"note":"Independently applicable research claim retaining original version-bound evidence."},{"type":"DEPENDS_ON","target":"lk-85eaf370-389b-474a-8ec2-2b7c8c49e016","evidenceIds":["e33","e14","e60"],"note":"The art. 9, § 1 derogation stated in the exceptions is subject to the art. 9, § 4 conditions and the decree of 6 June 2024, art. 5 notice, owned by lk-85eaf370."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e74","e75"],"note":"Latest start among the parts used: the derogation condition in art. 2 § 2 of the Brussels decree of 6 June 2024. Art. 8 of the Brussels decree of 6 June 2024 brings its arts. 2 to 4 into force on the first day of the thirteenth month after publication; publication was on 17 July 2024, which gives 1 August 2025 by our count. Art. 8 § 1 of the ordinance is older; its item b) applies since 1 January 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4d4a3ce7-a6df-4837-8799-10fb30a52b11

- inputSha256: `ba9a864d52000715c4063c1196a117d974e6a20c2005c0e988fc20dce08b248f`
- dependencyDigests: `{}`
- passages: brussels-plant-protection-low-risk-decree-2024-06-06/p-54c6428dcc29edf62d96a294 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-f8472ad5ad8e3b9464339b53 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-446ff841f1256994ff843794 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-ffefc435d93281376bda9034 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-a92553b65c94b748fa7e75e3 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-7c5cb27cd05c03ebf250cdbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4d4a3ce7-a6df-4837-8799-10fb30a52b11","kind":"obligation","title":"Brussels pesticide derogation: prior notification at least two working days before use","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e20","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-f8472ad5ad8e3b9464339b53","quote":"de eigenaar en/of beheerder van het te behandelen gebied vergewist zich ervan dat de persoon die de pesticiden gebruikt, voorafgaand de uitzonderlijke toepassing meldt aan Leefmilieu Brussel, per e-mail met vermelding van de datum, het ondernemingsnummer van het bedrijf dat de toepassing uitvoert, de reden zoals bedoeld in artikel 9,"},{"id":"e21","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-f8472ad5ad8e3b9464339b53","quote":"van de ordonnantie en de naam van het product, ten minste 2 werkdagen v"},{"id":"e22","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a92553b65c94b748fa7e75e3","quote":"Inwerkingtreding : 27 juli 2024"}],"actor":{"text":"Owner or manager of an area treated under an applicable derogation.","evidenceIds":["e20"]},"action":{"text":"Since the Brussels government decree of 6 June 2024 (art. 5, in force 27 July 2024 per Justel), the owner and/or manager of the area also makes sure that the person using the pesticides under a derogation reports the exceptional use to Leefmilieu Brussel by e-mail beforehand, giving the date, the enterprise number of the company carrying it out, the reason under art. 9, § 1 and the product name, at least 2 working days before the planned date.","evidenceIds":["e20","e21","e22"]},"limitations":["Brussels ordinance of 20 June 2013; archived consolidation updated to 18 June 2014, later amendments not exhaustively excluded. Annex IV and implementing decrees not fully reviewed. Concerns plant protection products, not all biocides.","Implementing decree of 6 June 2024 art. 5, in force 27 July 2024 per Justel; quotation e21 is truncated by encoding, full original must be checked.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378","evidenceIds":["e20","e21","e22"],"note":"Independently applicable research claim retaining original version-bound evidence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-27","evidenceIds":["e22","e20"],"note":"The Brussels government decree of 6 June 2024, whose art. 5 adds this notification, is in force from 27 July 2024, the start shown in its Justel header. The ordinance of 20 June 2013 that allows the derogation is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b

- inputSha256: `4515f773ca25741a805900e9a34697647289b5214de98c285bf430ac00a90c46`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022-recopy-2026-12/p-7d015c0d07c0bb178c489deb (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-76b52eb2522bfce55221e04d (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-cdf145c3b50c9513fd2d00ef (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-4b7c312e6ac4afeb086f5092 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-37e29f8f508b711580483ee2 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-fb2f0c1d4723a3df8543c369 (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-e126bd7bc5c04ac737db4779 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-402da4a6569cea385fe2eb03 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-dfb7c61f4431108ccd5db21c (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-00aaf4f38c48068e39af0e5a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b","kind":"definition","title":"Brussels RENOLUTION premium decree of 31 March 2022, art. 1, 9°, and art. 13, 1°, c): the premium invoice is a detailed invoice in the applicant's name (or the owners' association's for common parts) by a qualifying contractor, showing the site address, date, number, contractor's name and legal form, VAT and enterprise number, bank account, address, exact description (quantity and type), unit price excluding VAT with discounts and transport costs, VAT rate, VAT amount, total price and delivery or service date; the application file holds the final invoice(s)","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"Factuur: de gedetailleerde factuur op naam van de aanvrager of, indien de aanvraag werken betreft die een of meerdere gemeenschappelijke delen betreffen, op naam van de vereniging van mede-eigenaars, opgemaakt door een aannemer zoals beschreven in 7°, met vermelding van het adres van de werf en van:"},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- de datum van de factuur,"},{"id":"e3","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- het factuurnummer,"},{"id":"e4","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- de naam van de aannemer of de maatschappelijke naam van zijn bedrijf, evenals de vorm ervan,"},{"id":"e5","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- zijn btw- en ondernemingsnummer,"},{"id":"e6","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- zijn rekeningnummer,"},{"id":"e7","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- zijn adres,"},{"id":"e8","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- de nauwkeurige beschrijving (hoeveelheid en soort) van de benodigdheden, van de geleverde goederen of van de gepresteerde diensten,"},{"id":"e9","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- de eenheidsprijs exclusief btw in euro, evenals de eventuele kortingen voor contante betaling, reducties, prijsverminderingen, restituties en de transportkosten,"},{"id":"e10","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- het btw-tarief, toegepast op elke maatstaf van heffing,"},{"id":"e11","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- het verschuldigde btw-bedrag,"},{"id":"e12","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-cdf145c3b50c9513fd2d00ef","quote":"- de totaalprijs,"},{"id":"e13","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-cdf145c3b50c9513fd2d00ef","quote":"- de datum van levering of prestatie;"},{"id":"e14","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-fb2f0c1d4723a3df8543c369","quote":"c) de factuur/uren met de eindafrekening van de in aanmerking komende werken die de aannemer heeft uitgevoerd en waarvoor een premieaanvraag werd ingediend."},{"id":"e15","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-dfb7c61f4431108ccd5db21c","quote":"Dit besluit treedt in werking op 31 maart 2022."}],"actor":{"text":"The contractor who invoices works for which the customer will request a Brussels housing-improvement premium; the invoice is filed by the applicant.","evidenceIds":["e1","e14"]},"action":{"text":"The invoice used for the premium is a detailed invoice drawn up by a qualifying contractor (art. 1, 7°) in the name of the applicant or, for works on common parts, of the owners' association, and states the site address and the listed items.","evidenceIds":["e1"]},"conditions":[{"text":"Items the invoice states: invoice date; invoice number; the contractor's name or company name and legal form; its VAT and enterprise number; its bank account number; its address; the exact description (quantity and type) of supplies, goods delivered or services; the unit price excluding VAT in euro with any cash discounts, reductions, price reductions, refunds and transport costs; the VAT rate applied to each taxable base; the VAT due; the total price; the date of delivery or service.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]},{"text":"The application file contains the invoice(s) with the final settlement (eindafrekening) of the eligible works the contractor carried out.","evidenceIds":["e14"]}],"limitations":["Package rq-b9db0ce0afa8444e974dcd48767d5ed5. Passages read: art. 1, 9° (spanning p-e7e05102350ef088b88c1ff9 and p-7fdcfab887664b4c16f24c37) and art. 13, 1° (p-b615a1f53346bd45a10ce8a5).","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23). The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. Whether the scheme still accepts applications was not verified; no source read says so.","Several items overlap with the general VAT invoice rules; this decree adds the site address, the bank account and the unit price excluding VAT with discounts as items the administration checks. Whether a structured (electronic) invoice satisfies the item list in the same way was not examined. The register entry records the same list from an earlier reading.","For Flie: Flie could check, as a convenience warning in the office, that an invoice for a customer who said they will apply for this premium carries these items (for example the site address and unit prices excluding VAT), never block the invoice and never state that the premium will be granted. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-renovation-premiums-decree-2022 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-03-31","evidenceIds":["e15"],"note":"Art. 23 of the Brussels decree of 31 March 2022: in force from 31 March 2022, for applications submitted from that day and invoices dated 2022 or later. Applications from before 1 January 2022 keep the earlier rules. Whether the scheme still accepts applications was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b7416d44-584d-437f-9a61-f2771ff3f5b0

- inputSha256: `d32fbd817bad04150a8a63f02876db25c000efdd09d2da130dc37db0ee23a81d`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022-recopy-2026-12/p-37e29f8f508b711580483ee2 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-fb2f0c1d4723a3df8543c369 (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-e126bd7bc5c04ac737db4779 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-5a389210ac93d9f16a609584 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-ccac41594e081482f4162cf4 (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-213d0c814d39bfa7e75a8428 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-92710b72635f8a116b59e7b8 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-4a026f504c1cd17a940e0196 (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-a358e6789ae401e884607a95 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-402da4a6569cea385fe2eb03 (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-dfb7c61f4431108ccd5db21c (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-00aaf4f38c48068e39af0e5a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7416d44-584d-437f-9a61-f2771ff3f5b0","kind":"obligation","title":"Brussels RENOLUTION premium decree of 31 March 2022, arts. 13, 1°, d), and 18: the application file contains proof of payment of the final-settlement invoice(s), and the applicant must respect the legal limits on cash payments of the anti-money-laundering act of 18 September 2017","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-fb2f0c1d4723a3df8543c369","quote":"d) het bewijs van betaling van deze factuur/uren;"},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-ccac41594e081482f4162cf4","quote":"Art. 18. De aanvrager dient de regels na te komen die van toepassing zijn op de beperking van de betalingen met contant geld, zoals bepaald in de wet van 18 september 2017 tot voorkoming van het witwassen van geld en de financiering van terrorisme en tot beperking van het gebruik van contanten."},{"id":"e3","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-4a026f504c1cd17a940e0196","quote":"HOOFDSTUK VI. - Verplichtingen van de aanvrager/begunstigde van de premie"},{"id":"e4","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-402da4a6569cea385fe2eb03","quote":"Art. 22. § 1. Onverminderd de bepalingen van het Strafwetboek of gerechtelijke vervolgingen met toepassing van het koninklijk besluit van 31 mei 1933 betreffende de verklaring af te leggen in verband met subsidies, vergoedingen en toelagen, is de begunstigde van de gestorte tegemoetkoming krachtens dit besluit verplicht de op basis van dit besluit ontvangen bedragen aan het Brussels Hoofdstedelijk Gewest terug te betalen:"},{"id":"e5","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-402da4a6569cea385fe2eb03","quote":"2° in geval van niet-naleving van de verplichtingen ten laste van de aanvrager in overeenstemming met hoofdstuk VI van dit besluit;"},{"id":"e6","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-dfb7c61f4431108ccd5db21c","quote":"Dit besluit treedt in werking op 31 maart 2022."}],"actor":{"text":"The premium applicant, who pays the contractor's invoice.","evidenceIds":["e1","e2"]},"action":{"text":"The applicant proves payment of the invoice(s) with the final settlement and respects the rules limiting cash payments.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Art. 18 sits in chapter VI, the obligations of the applicant or beneficiary; breaching those obligations is a ground for repayment under art. 22, § 1, 2°.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Packages rq-b9db0ce0afa8444e974dcd48767d5ed5 (arts. 13 and 18) and rq-77a0c518def60a451818e405419284ef (art. 22, p-bcac36058082b3e2378292b0, the repayment ground). The chapter VI heading stands at the end of the art. 16 passage (p-0e29c3f7fb9eea31432ed2f8).","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23). The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. Whether the scheme still accepts applications was not verified; no source read says so.","The cash limit itself (in the act of 18 September 2017) was not read here; no amount is stated in this proposition. The duty falls on the applicant; the contractor's own duties under the same act were not examined.","For Flie: If the company records how an invoice was paid, a non-cash payment reference helps the customer prove payment; Flie must not advise a customer on cash limits. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-renovation-premiums-decree-2022 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-03-31","evidenceIds":["e6"],"note":"Art. 23 of the Brussels decree of 31 March 2022: in force from 31 March 2022, for applications submitted from that day and invoices dated 2022 or later. Applications from before 1 January 2022 keep the earlier rules. Whether the scheme still accepts applications was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e

- inputSha256: `49366945a30b67a9fb841fde48adc4c4b834468d50808f4d1b68b2dce900fe0b`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-040749da36fb7d940c0050d3 (context), brussels-road-works-implementing-decree-2019-04-04/p-8e30988cd35e99dc0de78b63 (cited), brussels-road-works-implementing-decree-2019-04-04/p-164e0e36f17cf03645e38fc8 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context), brussels-roadworks-decree-2019-gazette-annexes/p-f873e140c1824a1ac779e8f9 (context), brussels-roadworks-decree-2019-gazette-annexes/p-23f7e91796f2c00b1673cce3 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-54fe590d714fdbcfb0eb5fb5 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-2a973bc7be88099374f71ada (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e","kind":"obligation","title":"Brussels road-works decree of 4 April 2019, art. 26: for every site on the public road a natural person representing the impétrant(s) is designated as site manager at the latest in the start notice, which gives that person's name, address, telephone number and e-mail address; when road users are in danger, the impétrant, through the site manager, complies with its obligations within a quarter of an hour of being called","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-8e30988cd35e99dc0de78b63","quote":"§ 1er. Pour tous les chantiers, une personne physique chargée de représenter l'impétrant ou les impétrants doit être désignée comme responsable du chantier au plus tard dans l'avis de démarrage de chantier."},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-8e30988cd35e99dc0de78b63","quote":"Tout avis de démarrage de chantier renseigne le nom, l'adresse, le numéro de téléphone et l'adresse courriel du responsable du chantier."},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-8e30988cd35e99dc0de78b63","quote":"§ 2. En cas de danger pour les usagers de la voirie, l'impétrant, par l'intermédiaire du responsable du chantier, se conforme, dans le quart d'heure où il est fait appel à ce dernier, aux obligations qui lui incombent en vertu de l'ordonnance et du présent arrêté."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e5","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-23f7e91796f2c00b1673cce3","quote":"§ 1. Voor alle bouwplaatsen moet uiterlijk in het bericht van"},{"id":"e6","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-23f7e91796f2c00b1673cce3","quote":"In elk bericht van opstarting van de bouwplaats worden de naam, het"},{"id":"e7","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-54fe590d714fdbcfb0eb5fb5","quote":"§ 2. In geval van gevaar voor de weggebruikers zal de verzoeker via"},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-54fe590d714fdbcfb0eb5fb5","quote":"de verantwoordelijke voor de werken binnen het kwartier nadat deze"},{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :"}],"actor":{"text":"The impétrant(s) of a site on the Brussels public road and the site manager (responsable du chantier) it designates.","evidenceIds":["e1","e4"]},"action":{"text":"The impétrant designates a natural person as site manager to represent it and gives that person's name, address, telephone number and e-mail address in the start notice.","evidenceIds":["e1","e2","e5","e6"]},"conditions":[{"text":"Applies to all sites.","evidenceIds":["e1"]}],"timing":[{"text":"Designation at the latest in the start notice (avis de démarrage de chantier).","evidenceIds":["e1","e5"]},{"text":"In case of danger to road users, compliance through the site manager within a quarter of an hour of the call.","evidenceIds":["e3","e7","e8"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: arts. 26 to 30 (p-8e30988cd35e99dc0de78b63; art. 27 display panels, p-164e0e36f17cf03645e38fc8, read as context).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","The regulatory register (REG-21d350fa) already records this article from an earlier reading. The site manager's personal contact data are personal data; their retention and visibility must follow Flie's privacy rules.","For Flie: A road-works site in Flie could name the company's site manager and their reachable phone number for the office to copy into the start notice, and remind that the person must be reachable to act within fifteen minutes. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-00664e99-3f23-4496-9a31-94f1619a2c98 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. The Dutch text calls the start notice 'bericht van opstarting van de bouwplaats' and the site manager 'verantwoordelijke voor de werken'. The deadline and form of the start notice itself are in the ordinance of 3 May 2018 and are not recorded here; Flie must not claim that a start notice was filed.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e9"],"note":"Entry into force of the Brussels decree of 4 April 2019 (art. 49, § 2). Art. 26 is not among the exceptions listed there."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5113d183-3bf4-4a92-9c2b-4339fda0173b

- inputSha256: `c5548f9b08aa2718cdcec3ceae4abdfc148b46395191712e45ed32c01ffa9b1c`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-681c50a4a9f7b687ecc81a1b (context), brussels-road-works-implementing-decree-2019-04-04/p-29bb94a4656a6e71b33425b4 (cited), brussels-road-works-implementing-decree-2019-04-04/p-c3c60b9aabb1c152eaa64e1c (context), brussels-roadworks-decree-2019-gazette-annexes/p-027859691d3dfda1f6eec6e3 (context), brussels-roadworks-decree-2019-gazette-annexes/p-003b5b8aba936478aae85743 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-c1f72e7d5fb1b595a39cfb23 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-aa884ea9980ebb2b80c09cff (context), brussels-public-road-works-ordinance-2018/p-62803eb56b32de6f839c90c6 (context), brussels-public-road-works-ordinance-2018/p-94b97f2d540930087f62017f (cited), brussels-public-road-works-ordinance-2018/p-f2a90b4dc1681f077459cdb6 (context), brussels-road-works-implementing-decree-2019-04-04/p-b2ea597fe431a8a735bf41af (context), brussels-road-works-implementing-decree-2019-04-04/p-b774b981fd1356c7cd9919fe (cited), brussels-road-works-implementing-decree-2019-04-04/p-040749da36fb7d940c0050d3 (context), brussels-road-works-implementing-decree-2019-04-04/p-c44ba7ecb023e84fdf00ac30 (context), brussels-road-works-implementing-decree-2019-04-04/p-e5ddd191bd54c475d2df97c3 (cited), brussels-road-works-implementing-decree-2019-04-04/p-b7bb492d87aa2ebb3570b4a6 (context), brussels-public-road-works-ordinance-2018/p-4e72f7354ff8b3edf0f098b9 (context), brussels-public-road-works-ordinance-2018/p-9c7ea8d64fbe4baa0db53cc9 (cited), brussels-public-road-works-ordinance-2018/p-07b5cb1361b4a5b469b7ede9 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5113d183-3bf4-4a92-9c2b-4339fda0173b","kind":"prohibition","title":"Brussels road-works decree of 4 April 2019, art. 37: the site footprint is permanently separated from the spaces for road users by fence barriers meeting annex 4, title I; no display of any kind is allowed on a site fence, unless a derogation is used for information on the site or accessibility or for art, on mainly recycled materials that are recovered afterwards, without commercial advertising and without departing from annex 4 or endangering legibility, safety or adding nuisance; otherwise the administrator may require immediate compliance","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"§ 1er. L'emprise du chantier est isolée, en permanence, des espaces réservés à la circulation des usagers de la voirie."},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"Cet isolement est effectué par des barrières de clôture conformes aux exigences listées à l'annexe 4, titre I, du présent arrêté."},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"§ 2. Sous réserve de ce que prévoient l'ordonnance et le présent arrêté ou de ce qu'impose une autre disposition légale ou réglementaire, aucun affichage, de quelque nature que ce soit, n'est autorisé sur la clôture d'un chantier."},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"§ 3. Il peut être dérogé à l'interdiction énoncée au § 2 aux conditions suivantes :"},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"a) Comme dispositif d'information pouvant concerner le chantier et les objectifs poursuivis par celui-ci;"},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"b) Comme dispositif d'information pouvant concerner l'accessibilité au sein et aux alentours de l'emprise du chantier;"},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"c) Comme support pour des oeuvres d'art ou des reproductions d'oeuvres d'art;"},{"id":"e8","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"a) Majoritairement composés de matériaux recyclés;"},{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"b) Gérés afin d'être revalorisés après utilisation (réutilisation, recyclage, ...) ;"},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"3° La publicité commerciale est interdite;"},{"id":"e11","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"4° Les clôtures dérogatoires ne peuvent pas :"},{"id":"e12","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"b) Mettre en péril la lisibilité de la situation en voirie;"},{"id":"e13","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"d) Mettre en péril la sécurité des usagers de la voirie;"},{"id":"e14","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"§ 4. Si toutes les conditions visées au § 3 ne sont pas remplies, l'administrateur peut exiger la remise en conformité sans délai à l'ensemble des exigences de l'annexe 4, titre I."},{"id":"e15","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"a) S'écarter des exigences de l'annexe 4, titre I, relatives à la dimension des clôtures, à leur rigidité ou aux dimensions des logos;"},{"id":"e16","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"c) Causer un problème avec le contraste, la réflexion de la lumière, l'usage des couleurs des dispositifs dérogatoires dans le contexte urbain;"},{"id":"e17","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"e) Entraîner des nuisances complémentaires de quelque ordre que ce soit (sonores, vibratoires, etc.)."},{"id":"e18","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-003b5b8aba936478aae85743","quote":"§ 2. Behoudens de bepalingen van de ordonnantie en dit besluit of"},{"id":"e19","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-003b5b8aba936478aae85743","quote":"toegestaan op de omheining van een bouwplaats."},{"id":"e20","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-c1f72e7d5fb1b595a39cfb23","quote":"3° Commerciële reclame is verboden;"},{"id":"e21","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-94b97f2d540930087f62017f","quote":"Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e22","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :"},{"id":"e23","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"Si les caractéristiques de la voirie et/ou du chantier ne permettent pas de disposer de l'espace nécessaire pour assurer, conformément aux exigences visées à l'alinéa précédent, les déplacements de tous les types d'usagers de la voirie concernée par le chantier, les administrateurs peuvent, dans l'autorisation d'exécution de chantier, accorder des dérogations aux exigences du présent arrêté, à la condition de donner la priorité, dans l'ordre suivant :"},{"id":"e24","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"1° aux usagers actifs ;"},{"id":"e25","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"2° aux véhicules de transport en commun;"},{"id":"e26","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"3° aux véhicules d'urgence et aux véhicules d'enlèvement des déchets ménagers;"},{"id":"e27","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"4° aux autres véhicules à moteur."},{"id":"e28","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-9c7ea8d64fbe4baa0db53cc9","quote":"Vanaf de start tot het einde van de bouwplaats is de verzoeker verantwoordelijk voor het beheer ervan om de leefbaarheid van de openbare weg te vrijwaren."},{"id":"e29","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-9c7ea8d64fbe4baa0db53cc9","quote":"het terrein van de bouwplaats afsluiten met afsluitingen"},{"id":"e30","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :"},{"id":"e31","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement :"}],"actor":{"text":"The impétrant (Dutch text 'verzoeker') of a site on the Brussels public road, who must close off the site with fences under art. 63, § 1, 1°, of the ordinance of 3 May 2018; art. 37 of the decree itself is written in the passive. The administrator (road manager) enforces.","evidenceIds":["e28","e29","e14"]},"action":{"text":"The footprint is permanently isolated from the spaces for road users by fence barriers that meet annex 4, title I, and no display of any kind is placed on the fence unless the ordinance, the decree, another legal rule or the derogation of § 3 allows it.","evidenceIds":["e1","e2","e3","e18","e19"]},"conditions":[{"text":"Under the derogation, commercial advertising is prohibited; derogating fences may not depart from annex 4, title I, on fence size, rigidity or logo dimensions, nor endanger the legibility of the road situation or road-user safety, nor cause a problem of contrast, light reflection or use of colours in the urban context, nor add nuisance of any kind (noise, vibration and so on).","evidenceIds":["e10","e11","e15","e12","e16","e13","e17","e20"]},{"text":"If the derogation conditions are not all met, the administrator may require immediate compliance with all requirements of annex 4, title I.","evidenceIds":["e14"]}],"exceptions":[{"text":"Derogation: the fences may carry information on the site and its objectives or on accessibility in and around the footprint, or art works or reproductions, provided the devices are mainly made of recycled materials and are managed for recovery after use.","evidenceIds":["e4","e5","e6","e7","e8","e9"]},{"text":"Unless stated otherwise, the Book of the ordinance of 3 May 2018 on carrying out a site does not apply to sites exempt from both the execution permit and the special execution conditions (ordinance, art. 53); art. 24 of the decree lists the sites exempt from special conditions.","evidenceIds":["e21","e22"]},{"text":"Where the road or the site does not leave the space needed for all types of road users, the road managers may grant derogations from the requirements of the decree in the site-execution authorisation, provided priority is given in this order: active users, public transport vehicles, emergency and household-waste vehicles, other motor vehicles (decree, art. 3).","evidenceIds":["e23","e24","e25","e26","e27"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: art. 37 (p-29bb94a4656a6e71b33425b4). Read as context, outside the batch: art. 33 (p-48a8634d1a6752187a0a1c4d, a QR code on each fence and safety element), deferred by art. 49, § 2, 2°, c) and, on Justel's list of implementing decrees read on 10 December 2026 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list), not yet brought into force by any decree; and art. 34 (p-8d2c1ee0dd387a23467869be, footbridges to adjoining properties under annex 4, title II).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","Art. 53 speaks of the provisions of the Book of the ordinance; that the limit also reaches the articles of the decree that implement this Book is a reading, not a sentence in the decree.","Annex 4, title I (fence dimensions, rigidity, logos) is an image in the Gazette and was not read; this proposition gives no fence specification. The relation to the Brussels planning rules for signs on hoardings (permit-exempt under the decree of 13 November 2008, art. 4/1/1) was not examined.","For Flie: No feature is proposed beyond a site checklist item; the company decides what it displays. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-e462f5fa-c156-40ee-9b85-e30cf32270c8 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. Remarks carried over: the panels the decree itself requires (art. 27, annex 5) are read as not being the 'affichage' banned by § 2 (a reading, not stated in the text); company logos on fences are dealt with only through the annex 4 limit on logo dimensions, which was not read.","LR5 improvement 2026-12-11: the first limitation, in which the clause on art. 33 not yet being in force was spliced into the art. 34 remark, rewritten so that it is clear the deferral concerns art. 33; no claim changed.","Research proposition, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the limits of art. 53 of the ordinance and art. 3 of the decree were added, and the duty-holder is supported by art. 63 of the ordinance."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e30","e31"],"note":"Art. 49 of the Brussels decree of 4 April 2019: the decree and the ordinance of 3 May 2018 are in force from 1 October 2019. The parts it postpones do not include the articles quoted here."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e31b338b-abb6-40dc-9500-8c5e75017ef4

- inputSha256: `f8bf1714b65eb724dbbb9e7e6c8c3184db7d2d49286f23c5221d5ee01e81e0e6`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-8d2c1ee0dd387a23467869be (context), brussels-road-works-implementing-decree-2019-04-04/p-1977135873f09a92ec9c79a1 (cited), brussels-road-works-implementing-decree-2019-04-04/p-681c50a4a9f7b687ecc81a1b (context), brussels-roadworks-decree-2019-gazette-annexes/p-2d42965c9446107466a07bd7 (context), brussels-roadworks-decree-2019-gazette-annexes/p-6bb9998fec128aa6f4a6cb8a (cited), brussels-roadworks-decree-2019-gazette-annexes/p-88496abff0d920ab7642a225 (context), brussels-public-road-works-ordinance-2018/p-62803eb56b32de6f839c90c6 (context), brussels-public-road-works-ordinance-2018/p-94b97f2d540930087f62017f (cited), brussels-public-road-works-ordinance-2018/p-f2a90b4dc1681f077459cdb6 (context), brussels-road-works-implementing-decree-2019-04-04/p-b2ea597fe431a8a735bf41af (context), brussels-road-works-implementing-decree-2019-04-04/p-b774b981fd1356c7cd9919fe (cited), brussels-road-works-implementing-decree-2019-04-04/p-040749da36fb7d940c0050d3 (context), brussels-road-works-implementing-decree-2019-04-04/p-c44ba7ecb023e84fdf00ac30 (context), brussels-road-works-implementing-decree-2019-04-04/p-e5ddd191bd54c475d2df97c3 (cited), brussels-road-works-implementing-decree-2019-04-04/p-b7bb492d87aa2ebb3570b4a6 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e31b338b-abb6-40dc-9500-8c5e75017ef4","kind":"threshold","title":"Brussels road-works decree of 4 April 2019, art. 35: a lane kept permanently free for fire and emergency medical vehicles between the site footprint and the opposite pavement is at least 3 m wide if the footprint is at most 20 m long, 3.5 m up to 50 m and 4 m beyond (except on roads 4 m wide or less); a turning zone of 11 m inner and 15 m outer radius is kept free where emergency vehicles may manoeuvre; the lane edge is at most 10 m from the façades; otherwise the SIAMU's opinion is attached to the authorisation application or start notice","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"Une zone de circulation est, en permanence, maintenue libre de tout obstacle entre l'emprise du chantier et le trottoir opposé, en vue de permettre la circulation des véhicules assurant des services d'incendie ou d'aide médicale urgente. Sauf dans les voiries présentant une largeur de 4 mètres ou moins, cette zone présente une largeur de :"},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"1° Minimum 3 mètres, lorsque la longueur de l'emprise du chantier n'excède pas 20 mètres;"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"2° Minimum 3,5 mètres, lorsque la longueur de l'emprise du chantier excède 20 mètres mais n'excède pas 50 mètres;"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"3° Minimum 4 mètres, lorsque la longueur de l'emprise du chantier excède 50 mètres."},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"Lorsque l'emprise du chantier se trouve sur ou à proximité d'un endroit où les véhicules de secours sont susceptibles de manoeuvrer, une zone de braquage de 11 mètres de rayon intérieur et de 15 mètres de rayon extérieur est, en permanence, maintenue libre de tout obstacle."},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"La limite de la zone de circulation ne peut pas être située à plus de 10 mètres du plan des façades."},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"Si ces prescriptions ne peuvent pas être respectées, l'impétrant, ou l'impétrant-pilote en cas de chantier coordonné, requiert l'avis du SIAMU et le joint à sa demande d'autorisation d'exécution de chantier, ou à son avis de démarrage de chantier si le chantier n'est pas soumis à autorisation."},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-6bb9998fec128aa6f4a6cb8a","quote":"Er wordt voortdurend een verkeerszone vrijgehouden van ieder"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-6bb9998fec128aa6f4a6cb8a","quote":"of de leidende verzoeker het advies van de DBDMH bij een gecoördi-"},{"id":"e10","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-6bb9998fec128aa6f4a6cb8a","quote":"l’impétrant-pilote en cas de chantier coordonné, requiert l’avis du"},{"id":"e11","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-94b97f2d540930087f62017f","quote":"Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e12","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :"},{"id":"e13","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"Si les caractéristiques de la voirie et/ou du chantier ne permettent pas de disposer de l'espace nécessaire pour assurer, conformément aux exigences visées à l'alinéa précédent, les déplacements de tous les types d'usagers de la voirie concernée par le chantier, les administrateurs peuvent, dans l'autorisation d'exécution de chantier, accorder des dérogations aux exigences du présent arrêté, à la condition de donner la priorité, dans l'ordre suivant :"},{"id":"e14","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"1° aux usagers actifs ;"},{"id":"e15","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"2° aux véhicules de transport en commun;"},{"id":"e16","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"3° aux véhicules d'urgence et aux véhicules d'enlèvement des déchets ménagers;"},{"id":"e17","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"4° aux autres véhicules à moteur."},{"id":"e18","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :"},{"id":"e19","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement :"}],"actor":{"text":"The impétrant, or the lead impétrant of a coordinated site.","evidenceIds":["e7","e10"]},"action":{"text":"A traffic zone free of any obstacle is permanently kept between the site footprint and the opposite pavement for fire and emergency medical vehicles.","evidenceIds":["e1","e8"]},"conditions":[{"text":"Where the footprint is on or near a place where emergency vehicles may manoeuvre, a turning zone with an inner radius of 11 m and outer radius of 15 m is permanently kept free.","evidenceIds":["e5"]},{"text":"The edge of the traffic zone may not be more than 10 m from the plane of the façades.","evidenceIds":["e6"]}],"exceptions":[{"text":"The minimum widths do not apply on roads 4 m wide or less.","evidenceIds":["e1"]},{"text":"If these requirements cannot be met, the impétrant asks the opinion of the SIAMU (Brussels fire and emergency medical service) and attaches it to its site-execution authorisation application, or to its start notice if the site needs no authorisation.","evidenceIds":["e7","e9","e10"]},{"text":"Unless stated otherwise, the Book of the ordinance of 3 May 2018 on carrying out a site does not apply to sites exempt from both the execution permit and the special execution conditions (ordinance, art. 53); art. 24 of the decree lists the sites exempt from special conditions.","evidenceIds":["e11","e12"]},{"text":"Where the road or the site does not leave the space needed for all types of road users, the road managers may grant derogations from the requirements of the decree in the site-execution authorisation, provided priority is given in this order: active users, public transport vehicles, emergency and household-waste vehicles, other motor vehicles (decree, art. 3).","evidenceIds":["e13","e14","e15","e16","e17"]}],"quantities":[{"text":"Minimum width 3 m (footprint up to 20 m long), 3.5 m (over 20 m up to 50 m), 4 m (over 50 m); turning zone 11 m / 15 m radius; at most 10 m from the façades.","evidenceIds":["e2","e3","e4","e5","e6"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: arts. 31 to 38 neighbourhood and art. 35 (p-1977135873f09a92ec9c79a1).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","Art. 53 speaks of the provisions of the Book of the ordinance; that the limit also reaches the articles of the decree that implement this Book is a reading, not a sentence in the decree.","Whether the widths are measured from the fence or from the footprint edge is not stated beyond 'entre l'emprise du chantier et le trottoir opposé'.","For Flie: A site set-up checklist could show these widths for the office or site manager to confirm on site, as the company's own check. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-821864c7-e843-4bc3-9d3b-88acdb845367 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. SIAMU is the Brussels fire and emergency medical service, DBDMH in the Dutch column. The text says the impétrant asks for ('requiert') the SIAMU opinion; obtaining a favourable one is not required by the wording. Flie can only remind the office of these widths; it cannot measure the street and must not present a result as compliance.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out. The lead impétrant (impétrant-pilote) of a coordinated site exists only under the coordination titles, so until they enter into force the rule applies to the impétrant of the site.","Research proposition, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the limits of art. 53 of the ordinance and art. 3 of the decree were added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e18","e19"],"note":"Art. 49 of the Brussels decree of 4 April 2019: the decree and the ordinance of 3 May 2018 are in force from 1 October 2019. The parts it postpones do not include art. 35, but they do include the title on coordinated sites, so the words on the lead applicant of a coordinated site had no effect from that date."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-697654f3-8aba-4d93-9154-b6f50db7991f

- inputSha256: `28de11ad286a34d1af005b7c598d865a2e05becf31113a90912e3148ba4dce69`
- dependencyDigests: `{}`
- passages: chamber-doc-56-0743-009/p-bc35c0565d51a9d18f9c3d5f (context), chamber-doc-56-0743-009/p-af2a7eb434bcaa6d1b674409 (cited), chamber-doc-56-0743-009/p-7861b806804e54801c319040 (context), civil-code-book-7-act-2026/p-40708305c0ff4a439c14c3e3 (context), civil-code-book-7-act-2026/p-6dfbe139200a36c7843d142f (cited), civil-code-book-7-act-2026/p-4def72af1db264ee2cc5aad7 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-697654f3-8aba-4d93-9154-b6f50db7991f","kind":"definition","title":"Book 7 Civil Code, art. 7.4.15 (Act of 22 July 2026, in force 1 September 2027; also the committee text DOC 56 0743/009): a provider must perform a conforming service, meaning one that meets the contract and what the client can reasonably expect in view of the law, the contract, usages, good faith, the nature of the service, the client's capacity and all circumstances; it answers for every conformity defect existing at least in germ at delivery, even if it appears later, provided the defect is caused by a non-performance attributable to the provider","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"chamber-doc-56-0743-009","passageId":"p-af2a7eb434bcaa6d1b674409","quote":"Art. 7.4.15. Conformiteitsbegrip Art. 7.4.15. Notion de conformité"},{"id":"e2","sourceId":"chamber-doc-56-0743-009","passageId":"p-af2a7eb434bcaa6d1b674409","quote":"De opdrachtnemer voert een conforme opdracht uit. Le prestataire doit exécuter un service conforme."},{"id":"e3","sourceId":"chamber-doc-56-0743-009","passageId":"p-af2a7eb434bcaa6d1b674409","quote":"1° aan wat het contract bepaalt; en 1° aux stipulations contractuelles; et"},{"id":"e4","sourceId":"chamber-doc-56-0743-009","passageId":"p-af2a7eb434bcaa6d1b674409","quote":"2° à ce que le client peut raisonnablement attendre."},{"id":"e5","sourceId":"chamber-doc-56-0743-009","passageId":"p-af2a7eb434bcaa6d1b674409","quote":"regard de la loi, du contrat, des usages, de la bonne"},{"id":"e6","sourceId":"chamber-doc-56-0743-009","passageId":"p-af2a7eb434bcaa6d1b674409","quote":"foi, de la nature du service, de la qualité du client et de"},{"id":"e7","sourceId":"chamber-doc-56-0743-009","passageId":"p-af2a7eb434bcaa6d1b674409","quote":"l’ensemble des circonstances de la cause."},{"id":"e8","sourceId":"chamber-doc-56-0743-009","passageId":"p-af2a7eb434bcaa6d1b674409","quote":"Le prestataire répond de tout défaut de conformité"},{"id":"e9","sourceId":"chamber-doc-56-0743-009","passageId":"p-af2a7eb434bcaa6d1b674409","quote":"qui existe, fût-ce en germe, au moment de la délivrance,"},{"id":"e10","sourceId":"chamber-doc-56-0743-009","passageId":"p-af2a7eb434bcaa6d1b674409","quote":"même si ce défaut n’apparaît qu’ultérieurement, pour"},{"id":"e11","sourceId":"chamber-doc-56-0743-009","passageId":"p-af2a7eb434bcaa6d1b674409","quote":"autant que ce défaut soit causé par une inexécution"},{"id":"e12","sourceId":"chamber-doc-56-0743-009","passageId":"p-af2a7eb434bcaa6d1b674409","quote":"imputable au prestataire."},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-6dfbe139200a36c7843d142f","quote":"De opdrachtnemer voert een conforme opdracht uit."},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-6dfbe139200a36c7843d142f","quote":"De redelijke verwachtingen van de opdrachtgever worden bepaald door de wet, het contract, de gebruiken, de goede trouw, de aard van de opdracht, de hoedanigheid van de opdrachtgever en het geheel van de omstandigheden."},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-6dfbe139200a36c7843d142f","quote":"De opdrachtnemer staat in voor elk conformiteitsgebrek dat minstens in de kiem bestaat bij de levering, zelfs als dit gebrek pas later aan het licht komt, voor zover dit gebrek aan een toerekenbare niet-nakoming van de opdrachtnemer te wijten is."},{"id":"e16","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e17","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e18","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e19","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e20","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"}],"actor":{"text":"Provider of a service contract, including a construction contractor.","evidenceIds":["e2","e13"]},"action":{"text":"Perform a service that conforms to the contract and to the client's reasonable expectations; answer for conformity defects existing at least in germ at delivery.","evidenceIds":["e1","e2","e3","e4","e8","e9","e13","e15"]},"conditions":[{"text":"Reasonable expectations are assessed in view of the law, the contract, usages, good faith, the nature of the service, the client's capacity and all circumstances.","evidenceIds":["e4","e5","e6","e7","e14"]},{"text":"Liability covers defects that appear only later, provided the defect is caused by a non-performance attributable to the provider.","evidenceIds":["e10","e11","e12","e15"]}],"timing":[{"text":"Not yet in force: the Act of 22 July 2026 was published on 23 September 2026 and enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50 and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the earlier rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49).","evidenceIds":["e16","e17","e18","e19","e20"]}],"limitations":["Research package rq-33e4b00347df8921ea9d13536788818f (chamber-doc-56-0743-009). Assigned passage p-af2a7eb434bcaa6d1b674409.","Sources: the Dutch text of the Act of 22 July 2026 inserting Book 7 'Specific contracts' in the Civil Code (civil-code-book-7-act-2026, Justel text, Belgian Official Gazette 23 September 2026; art. 7.4.15 in passage p-6dfbe139200a36c7843d142f) and Chamber document DOC 56 0743/009 of 10 July 2026, the bilingual text adopted in second reading by the Justice committee, which is a parliamentary document and not law. 10 December 2026 review: the enacted Dutch text was read next to the committee text and is now quoted; art. 7.4.15 reads the same in both. The Act is the text to cite; the French quotes come from the committee text only, because the French text of the Act is not archived. The Act is not in force before 1 September 2027 (art. 50); under art. 49 the old Civil Code rules keep applying to earlier contracts unless the parties agree otherwise. Justel texts are reading aids; amendments after the saved copy were not checked.","Quotes are fragments of single extracted lines because the two-column layout interleaves Dutch and French text on each line; hyphenated line breaks were not joined.","Neighbouring articles outside this batch, read but not cited (committee text passages, and on 10 December 2026 the Act passages p-038a1aa9b588d05efe7bf7c8, p-ac133e81f534b87ec58dcd17 and p-34a8c3c3b8ce5039ad0e1f0b): art. 7.4.17 (provider answers only for defects appearing within ten years of acceptance of the completed service, p-20bd9aadb5a19153720cd90d), art. 7.4.18 (notification within a reasonable period after discovery, on pain of losing the right, p-df15ad526b7d9eda80b14364) and art. 7.4.19 (the claim is time-barred two years from notification and at the earliest two years from delivery, suspended during serious negotiations or an expert examination; the right lapses in any case ten years and three months from acceptance, p-33c81e02b789d921ab98e2c6). Burden of proof (art. 7.4.16) is in lk-a28b4d5a; the special regime for stability-threatening defects in immovable works (art. 7.4.57) is in lk-69ea994f, lk-b44c371c and lk-9d4086ee.","For Flie: handover and snag lists could record the date of delivery and acceptance and later defect reports with dates, so the office can see elapsed periods; Flie must not classify a defect as conforming or not.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e18","e16","e17","e19","e20"],"note":"Act of 22 July 2026, art. 50: in force on the first day of the twelfth month after the month of publication (23 September 2026); the archived Justel header gives 1 September 2027. This is a FUTURE start: the rule does not apply yet. Under art. 49 the earlier rules stay applicable to earlier legal acts and facts unless the parties agree otherwise."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cbfc32ef-12af-4ca5-99ae-9d94fd8238c2

- inputSha256: `aa9d29a29e40ddaad89ba1ae2fc1f5cfc901051703104a5e6dec736199a6ab40`
- dependencyDigests: `{"lk-36f658e0-d98a-4754-86e9-33d6b2bf473e": "92b41f1b8ff9dafda106529b130ebd0f11c7e10e3b1526f0eb4ef14e894ad743"}`
- passages: chamber-doc-56-0743-009/p-3cf40c9663372467af599606 (context), chamber-doc-56-0743-009/p-0611cef31cc0f304d98c1e22 (cited), chamber-doc-56-0743-009/p-54b1c222d781d3e7bc10f889 (cited), civil-code-book-7-act-2026/p-dae21a6032876b4d0bbc7922 (context), civil-code-book-7-act-2026/p-4895c52d1f0b3955bd301a8c (cited), civil-code-book-7-act-2026/p-ac0fff023dfebb2d68499136 (context), chamber-doc-56-0743-009/p-992d4a067f6bddefe45be555 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cbfc32ef-12af-4ca5-99ae-9d94fd8238c2","kind":"exception","title":"Book 7 Civil Code, art. 7.4.8, third to fifth paragraphs (Act of 22 July 2026, in force 1 September 2027; also the committee text DOC 56 0743/009): the provider may ask the client to renegotiate the contract when circumstances already existing at conclusion make performance so excessively onerous that it cannot reasonably be required, were not reasonably knowable at conclusion, are not attributable to the provider, the provider did not assume that risk and neither law nor contract excludes it; the parties keep performing during renegotiation, and after refusal or failure within a reasonable period the judge may, at the provider's request, adapt the contract to what the parties would reasonably have agreed or end it in whole or part from a date not before the renegotiation request, in summary-proceedings form","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"chamber-doc-56-0743-009","passageId":"p-0611cef31cc0f304d98c1e22","quote":"Art. 7.4.8. Ongekende omstandigheden Art. 7.4.8. Sujétions imprévues"},{"id":"e2","sourceId":"chamber-doc-56-0743-009","passageId":"p-0611cef31cc0f304d98c1e22","quote":"Toutefois et sans préjudice de l’article 5.74, le presta-"},{"id":"e3","sourceId":"chamber-doc-56-0743-009","passageId":"p-0611cef31cc0f304d98c1e22","quote":"taire peut demander au client de renégocier le contrat en"},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-4895c52d1f0b3955bd301a8c","quote":"Onverminderd de toepassing van artikel 5.74, kan de opdrachtnemer evenwel aan de opdrachtgever vragen om het contract opnieuw te onderhandelen"},{"id":"e5","sourceId":"chamber-doc-56-0743-009","passageId":"p-0611cef31cc0f304d98c1e22","quote":"1° des circonstances préexistant à la conclusion du"},{"id":"e6","sourceId":"chamber-doc-56-0743-009","passageId":"p-0611cef31cc0f304d98c1e22","quote":"contrat rendent excessivement onéreuse l’exécution"},{"id":"e7","sourceId":"chamber-doc-56-0743-009","passageId":"p-0611cef31cc0f304d98c1e22","quote":"du contrat par le prestataire, de sorte qu’on ne puisse"},{"id":"e8","sourceId":"chamber-doc-56-0743-009","passageId":"p-0611cef31cc0f304d98c1e22","quote":"2° ces circonstances ne pouvaient raisonnablement"},{"id":"e9","sourceId":"chamber-doc-56-0743-009","passageId":"p-54b1c222d781d3e7bc10f889","quote":"3° ces circonstances ne sont pas imputables au"},{"id":"e10","sourceId":"chamber-doc-56-0743-009","passageId":"p-54b1c222d781d3e7bc10f889","quote":"4° le prestataire n’a pas assumé ce risque; et"},{"id":"e11","sourceId":"chamber-doc-56-0743-009","passageId":"p-54b1c222d781d3e7bc10f889","quote":"5° ni la loi ni le contrat n’excluent cette possibilité."},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-4895c52d1f0b3955bd301a8c","quote":"omstandigheden die bij de contractsluiting al bestonden, maken de uitvoering van het contract door de opdrachtnemer buitensporig bezwarend, dermate dat de uitvoering ervan redelijkerwijze niet kan worden"},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-4895c52d1f0b3955bd301a8c","quote":"die omstandigheden waren bij de contractsluiting redelijkerwijze niet kenbaar;"},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-4895c52d1f0b3955bd301a8c","quote":"die omstandigheden zijn niet aan de opdrachtnemer toerekenbaar;"},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-4895c52d1f0b3955bd301a8c","quote":"de opdrachtnemer heeft dit risico niet voor zijn rekening genomen; en"},{"id":"e16","sourceId":"civil-code-book-7-act-2026","passageId":"p-4895c52d1f0b3955bd301a8c","quote":"noch de wet noch het contract sluiten die mogelijkheid uit."},{"id":"e17","sourceId":"chamber-doc-56-0743-009","passageId":"p-54b1c222d781d3e7bc10f889","quote":"Les parties continuent à exécuter leurs obligations"},{"id":"e18","sourceId":"civil-code-book-7-act-2026","passageId":"p-4895c52d1f0b3955bd301a8c","quote":"De partijen blijven hun verbintenissen nakomen in de loop van de heronderhandelingen."},{"id":"e19","sourceId":"chamber-doc-56-0743-009","passageId":"p-54b1c222d781d3e7bc10f889","quote":"En cas de refus ou d’échec des renégociations dans"},{"id":"e20","sourceId":"chamber-doc-56-0743-009","passageId":"p-54b1c222d781d3e7bc10f889","quote":"prestataire, adapter le contrat afin de le mettre en confor-"},{"id":"e21","sourceId":"chamber-doc-56-0743-009","passageId":"p-54b1c222d781d3e7bc10f889","quote":"ne peut être antérieure à la demande de renégociation"},{"id":"e22","sourceId":"chamber-doc-56-0743-009","passageId":"p-54b1c222d781d3e7bc10f889","quote":"formée et instruite selon les formes du référé."},{"id":"e23","sourceId":"civil-code-book-7-act-2026","passageId":"p-4895c52d1f0b3955bd301a8c","quote":"Bij afwijzing of mislukking van de heronderhandelingen binnen een redelijke termijn, kan de rechter, op verzoek van de opdrachtnemer, ofwel het contract aanpassen"},{"id":"e24","sourceId":"civil-code-book-7-act-2026","passageId":"p-4895c52d1f0b3955bd301a8c","quote":"om het in overeenstemming te brengen met hetgeen de partijen redelijkerwijze zouden zijn overeengekomen op het tijdstip van de contractsluiting indien zij met de daaraan voorafbestaande omstandigheden rekening hadden gehouden"},{"id":"e25","sourceId":"civil-code-book-7-act-2026","passageId":"p-4895c52d1f0b3955bd301a8c","quote":"op een datum die niet mag voorafgaan aan de vraag tot heronderhandeling en volgens de nadere regels die de rechter vaststelt. De vordering wordt ingesteld en behandeld zoals in kort geding."},{"id":"e26","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e27","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e28","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e29","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e30","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"}],"actor":{"text":"The provider of a service contract (for example a construction contractor), its client and, on the provider's request, the judge.","evidenceIds":["e3","e4","e23"]},"action":{"text":"The provider may ask the client to renegotiate the contract with a view to adapting or ending it.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"All of the following: circumstances that already existed at conclusion make performance by the provider excessively onerous, to the point that it cannot reasonably be required; they could not reasonably be known at conclusion; they are not attributable to the provider; the provider did not assume that risk; and neither law nor contract excludes the possibility.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16"]}],"timing":[{"text":"The parties keep performing their obligations during renegotiation.","evidenceIds":["e17","e18"]},{"text":"After refusal or failure of renegotiation within a reasonable period, the judge may, at the provider's request, either adapt the contract to bring it in line with what the parties would reasonably have agreed at conclusion had they taken the pre-existing circumstances into account, or end it in whole or in part on a date not before the renegotiation request and on terms the judge sets; the claim is brought and handled as in summary proceedings.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25"]},{"text":"Not yet in force: the Act of 22 July 2026 was published on 23 September 2026 and enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50 and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the earlier rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49).","evidenceIds":["e26","e27","e28","e29","e30"]}],"limitations":["Research package rq-576fd29c670c95825e225e12c8bedcb7 (chamber-doc-56-0743-009). Assigned passage p-0611cef31cc0f304d98c1e22; the continuation (p-54b1c222d781d3e7bc10f889) read as context.","Sources: the Dutch text of the Act of 22 July 2026 inserting Book 7 'Specific contracts' in the Civil Code (civil-code-book-7-act-2026, Justel text, Belgian Official Gazette 23 September 2026; art. 7.4.8 in passage p-4895c52d1f0b3955bd301a8c) and Chamber document DOC 56 0743/009 of 10 July 2026, the bilingual text adopted in second reading by the Justice committee, which is a parliamentary document and not law. 10 December 2026 review: the enacted Dutch text was read next to the committee text and is now quoted; art. 7.4.8 reads the same in both, apart from 'bij contractsluiting' (committee) and 'bij de contractsluiting' (Act) in 2°. The Act is the text to cite; the French quotes come from the committee text only, because the French text of the Act is not archived. The Act is not in force before 1 September 2027 (art. 50); under art. 49 the old Civil Code rules keep applying to earlier contracts unless the parties agree otherwise. Justel texts are reading aids; amendments after the saved copy were not checked.","Quotes are fragments of single extracted lines because the two-column layout interleaves Dutch and French text on each line; hyphenated line breaks were not joined.","The right applies 'without prejudice to art. 5.74' (change of circumstances in the general law of obligations); this is a saving of that rule, not an exception to the renegotiation right. Art. 5.74 was not read in this batch; it is proposed separately in P1-072 (lk-01441f08-510f-43dd-b52c-67980a9027a2). The right is not limited to lump-sum prices. For public contracts the procurement regime on unforeseeable circumstances may prevail (royal decree of 14 January 2013, arts. 38/9 and 38/10, proposed in P1-074 as lk-b7ea09ba-8318-48e7-a754-e26b7217269c). Supplementary law (art. 7.1.1, lk-54e6b07f-541e-4e42-9d65-1570c6c32d70): the contract may allocate the risk differently, and condition 5° itself lets the contract exclude renegotiation.","For Flie: work orders and site diaries could let the office record unforeseen site conditions with date, photos and the renegotiation request date as evidence; Flie must not decide whether the statutory conditions are met.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-afb1b28c-d748-4508-a0f5-7b222e2dc117, which two blind Opus initial reviews (run-lr5-opus-w8-eb59-a and -b, 16 December 2026) found joined separate rules; this record keeps the conditional right to renegotiate with continued performance and the judge's powers (third to fifth paragraphs); the art. 5.74 saving moves to the limitations and the judge's powers are worded as in the text."],"relationships":[{"type":"SPLIT_FROM","target":"lk-afb1b28c-d748-4508-a0f5-7b222e2dc117","evidenceIds":["e4","e12","e23"],"note":"Atomic successor of the compound original, from the same archived texts."},{"type":"EXCEPTION_TO","target":"lk-36f658e0-d98a-4754-86e9-33d6b2bf473e","evidenceIds":["e4"],"note":"The third paragraph ('evenwel', however) lets the provider seek renegotiation despite the agreed-price rule and the lump-sum bar of the first and second paragraphs."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e28","e26","e27","e29","e30"],"note":"Act of 22 July 2026, art. 50: in force on the first day of the twelfth month after the month of publication (23 September 2026); the archived Justel header gives 1 September 2027. This is a FUTURE start: the rule does not apply yet. Under art. 49 the earlier rules stay applicable to earlier legal acts and facts unless the parties agree otherwise."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-da2eceb7-ca89-43a0-8ab7-65a137575944

- inputSha256: `138a0dbbf1f0de352731c1960f656c448d5e9c54ed726e5fbf6b2f6b1d547378`
- dependencyDigests: `{}`
- passages: chamber-doc-56-0743-009/p-3bfa828d1ded45cf48625c44 (context), chamber-doc-56-0743-009/p-61c15f16c841707be71030c0 (cited), chamber-doc-56-0743-009/p-6898e7498fc05e07a6eb5e87 (cited), chamber-doc-56-0743-009/p-82b9200c4b6e927a7e1dbdf4 (cited), chamber-doc-56-0743-009/p-a60dcc83d699be749fa9aa3c (cited), chamber-doc-56-0743-009/p-cfb12920c742acd915aba9df (context), chamber-doc-56-0743-009/p-72d9efadc9233822126f2a94 (context), chamber-doc-56-0743-009/p-4b3623672e50c81e25d88189 (cited), chamber-doc-56-0743-009/p-f6f1994593fe0e03b25e25c2 (context), civil-code-book-7-act-2026/p-85b726e57decb73e71512963 (context), civil-code-book-7-act-2026/p-dad6b47254772facee67ce58 (cited), civil-code-book-7-act-2026/p-7f6dd7219c06e0dea0aed233 (context), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-d281bc665e87b0d940f4d2a4 (cited), civil-code-book-7-act-2026/p-2c26db7cc75caf9bf69ed9e2 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context), civil-code-1804-contracts-part/p-419ba592eec096904c29839f (context), civil-code-1804-contracts-part/p-e07a3ea7381e92db5fabd7bf (cited), civil-code-1804-contracts-part/p-2b42c15a403f32801af28f23 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da2eceb7-ca89-43a0-8ab7-65a137575944","kind":"obligation","title":"Book 7 Civil Code, art. 7.4.31 §§ 1, 2 and 4 (Act of 22 July 2026, in force 1 September 2027; also the committee text DOC 56 0743/009): an auxiliary (such as a subcontractor) that the provider does not pay the sums owed under their contract has a direct payment claim against the provider's client, up to the services performed for that client, provided the client still owes the provider for services whose performance the provider entrusted wholly or partly to the auxiliary; the claim is exercised by notification and is ineffective if it reaches the client after the provider's claim became unavailable through attachment or concurrence of creditors; in a chain each auxiliary may claim against its co-contractor's client; clauses excluding or limiting the claim are deemed unwritten","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"chamber-doc-56-0743-009","passageId":"p-61c15f16c841707be71030c0","quote":"Art. 7.4.31. Rechtstreekse vordering van de hulpper- Art. 7.4.31. Action directe de l’auxiliaire contre le client"},{"id":"e2","sourceId":"chamber-doc-56-0743-009","passageId":"p-6898e7498fc05e07a6eb5e87","quote":"§ 1. Indien de opdrachtnemer aan zijn hulppersoon § 1er. Si le prestataire ne paie pas les sommes qu’il"},{"id":"e3","sourceId":"chamber-doc-56-0743-009","passageId":"p-6898e7498fc05e07a6eb5e87","quote":"pose d’une action directe en paiement contre le client,"},{"id":"e4","sourceId":"chamber-doc-56-0743-009","passageId":"p-6898e7498fc05e07a6eb5e87","quote":"correspondant aux services réalisés au profit de ce"},{"id":"e5","sourceId":"chamber-doc-56-0743-009","passageId":"p-6898e7498fc05e07a6eb5e87","quote":"client demeure débiteur envers le prestataire à raison"},{"id":"e6","sourceId":"chamber-doc-56-0743-009","passageId":"p-6898e7498fc05e07a6eb5e87","quote":"a, en tout ou en partie, confié l’exécution à l’auxiliaire."},{"id":"e7","sourceId":"chamber-doc-56-0743-009","passageId":"p-6898e7498fc05e07a6eb5e87","quote":"De rechtstreekse vordering wordt op kennisgeving L’action directe s’exerce par notification. Elle est inef-"},{"id":"e8","sourceId":"chamber-doc-56-0743-009","passageId":"p-6898e7498fc05e07a6eb5e87","quote":"ficace lorsqu’elle parvient au client après que l’action"},{"id":"e9","sourceId":"chamber-doc-56-0743-009","passageId":"p-6898e7498fc05e07a6eb5e87","quote":"en paiement du prestataire est devenue indisponible"},{"id":"e10","sourceId":"chamber-doc-56-0743-009","passageId":"p-6898e7498fc05e07a6eb5e87","quote":"par l’effet d’une saisie ou d’une situation de concours"},{"id":"e11","sourceId":"chamber-doc-56-0743-009","passageId":"p-82b9200c4b6e927a7e1dbdf4","quote":"de rechtstreekse vordering tegen de opdrachtgever van être exercée par tout auxiliaire contre le client de son"},{"id":"e12","sourceId":"chamber-doc-56-0743-009","passageId":"p-a60dcc83d699be749fa9aa3c","quote":"le client, est réglée conformément à l’article 5.110."},{"id":"e13","sourceId":"chamber-doc-56-0743-009","passageId":"p-4b3623672e50c81e25d88189","quote":"§ 4. Toute clause excluant ou limitant l’action directe"},{"id":"e14","sourceId":"chamber-doc-56-0743-009","passageId":"p-4b3623672e50c81e25d88189","quote":"de l’auxiliaire contre le client est réputée non écrite."},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-dad6b47254772facee67ce58","quote":"Indien de opdrachtnemer aan zijn hulppersoon de contractueel verschuldigde sommen niet betaalt, beschikt de hulppersoon over een rechtstreekse vordering tegenover de opdrachtgever, ten belope van de prestaties verricht ten behoeve van de opdrachtgever."},{"id":"e16","sourceId":"civil-code-book-7-act-2026","passageId":"p-dad6b47254772facee67ce58","quote":"De uitoefening van de rechtstreekse vordering vereist dat de opdrachtgever schuldenaar is gebleven tegenover de opdrachtnemer omwille van prestaties geleverd voor de opdrachtgever, en waarvan de opdrachtnemer de uitvoering geheel of gedeeltelijk aan de hulppersoon heeft toegekend."},{"id":"e17","sourceId":"civil-code-book-7-act-2026","passageId":"p-dad6b47254772facee67ce58","quote":"De rechtstreekse vordering wordt op kennisgeving uitgeoefend."},{"id":"e18","sourceId":"civil-code-book-7-act-2026","passageId":"p-dad6b47254772facee67ce58","quote":"Zij is onwerkzaam wanneer zij de opdrachtgever bereikt nadat de vordering tot betaling van de opdrachtnemer onbeschikbaar is geworden door een beslag of een situatie van samenloop die het vermogen van de opdrachtnemer aantast."},{"id":"e19","sourceId":"civil-code-book-7-act-2026","passageId":"p-dad6b47254772facee67ce58","quote":"Bij een keten van hulppersonen kan elke hulppersoon de rechtstreekse vordering tegen de opdrachtgever van zijn contractpartij uitoefenen."},{"id":"e20","sourceId":"civil-code-book-7-act-2026","passageId":"p-dad6b47254772facee67ce58","quote":"De tegenstelbaarheid van de excepties die de opdrachtgever kan tegenwerpen, wordt geregeld door artikel 5.110."},{"id":"e21","sourceId":"civil-code-book-7-act-2026","passageId":"p-dad6b47254772facee67ce58","quote":"Elke beperking of uitsluiting van de rechtstreekse vordering van de hulppersoon tegen de opdrachtgever wordt voor niet-geschreven gehouden."},{"id":"e22","sourceId":"civil-code-book-7-act-2026","passageId":"p-d281bc665e87b0d940f4d2a4","quote":"artikel 1798, vervangen bij de wet van 19 februari 1990 en gewijzigd bij de wet van 11 juli 2013;"},{"id":"e23","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e24","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e25","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e26","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e27","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e28","sourceId":"civil-code-1804-contracts-part","passageId":"p-e07a3ea7381e92db5fabd7bf","quote":"Metselaars, timmerlieden, arbeiders, vaklui en onderaannemers gebezigd bij het oprichten van een gebouw of voor andere werken die bij aanneming zijn uitgevoerd, hebben tegen de bouwheer een rechtstreekse vordering ten belope van hetgeen deze aan de aannemer verschuldigd is op het ogenblik dat hun rechtsvordering word ingesteld."},{"id":"e29","sourceId":"civil-code-1804-contracts-part","passageId":"p-e07a3ea7381e92db5fabd7bf","quote":"De onderaannemer wordt als aannemer en de aannemer als bouwheer beschouwd ten opzichte van de eigen onderaannemers van de eerstgenoemde."}],"actor":{"text":"An unpaid auxiliary (hulppersoon) of a service provider, for example a subcontractor of a contractor, and the provider's client.","evidenceIds":["e1","e2","e15"]},"action":{"text":"The auxiliary may claim payment directly from the client, up to the services performed for that client, by notification to the client.","evidenceIds":["e2","e3","e4","e7","e15","e17"]},"conditions":[{"text":"The provider does not pay the auxiliary the sums owed under their contract.","evidenceIds":["e2","e15"]},{"text":"The client must still owe the provider for services performed for the client whose performance the provider entrusted wholly or partly to the auxiliary.","evidenceIds":["e5","e6","e16"]},{"text":"In a chain of auxiliaries, each auxiliary may exercise the claim against the client of its own co-contractor.","evidenceIds":["e11","e19"]},{"text":"The defences the client may raise against the auxiliary are governed by art. 5.110.","evidenceIds":["e12","e20"]},{"text":"Mandatory: any limitation or exclusion of the auxiliary's direct claim against the client is deemed unwritten (§ 4).","evidenceIds":["e13","e14","e21"]}],"exceptions":[{"text":"The claim is ineffective if the notification reaches the client after the provider's payment claim became unavailable through an attachment or a concurrence of creditors affecting the provider's assets.","evidenceIds":["e8","e9","e10","e18"]}],"timing":[{"text":"Not yet in force: the Act of 22 July 2026 was published on 23 September 2026 and enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50 and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the earlier rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49). Art. 45, 49°, of the Act repeals art. 1798 of the old Civil Code from the same date.","evidenceIds":["e23","e24","e25","e26","e27","e22"]},{"text":"Until then, and for contracts that stay under the old rules (art. 49), old art. 1798 gives masons, carpenters, workers, tradesmen and subcontractors used in erecting a building or in other works carried out under a contract for works a direct claim against the building owner up to what the owner owes the contractor when their action is brought; a subcontractor is treated as contractor, and the contractor as building owner, towards the subcontractor's own subcontractors.","evidenceIds":["e22","e28","e29"]}],"limitations":["Research package rq-33e4b00347df8921ea9d13536788818f (chamber-doc-56-0743-009). Assigned passages p-6898e7498fc05e07a6eb5e87 (§ 1) and p-72d9efadc9233822126f2a94 (§ 3); the heading (p-61c15f16c841707be71030c0), § 1 last paragraph (p-82b9200c4b6e927a7e1dbdf4), § 2 (p-a60dcc83d699be749fa9aa3c) and § 4 (p-4b3623672e50c81e25d88189) read as context. The index labels some of these passages 'Art. 5.110' mechanically; they belong to art. 7.4.31.","Sources: the Dutch text of the Act of 22 July 2026 inserting Book 7 'Specific contracts' in the Civil Code (civil-code-book-7-act-2026, Justel text, Belgian Official Gazette 23 September 2026; art. 7.4.31 in passage p-dad6b47254772facee67ce58) and Chamber document DOC 56 0743/009 of 10 July 2026, the bilingual text adopted in second reading by the Justice committee, which is a parliamentary document and not law. 10 December 2026 review: the enacted Dutch text was read next to the committee text and is now quoted; art. 7.4.31 reads the same in both. The Act is the text to cite; the French quotes come from the committee text only, because the French text of the Act is not archived. The Act is not in force before 1 September 2027 (art. 50); under art. 49 the old Civil Code rules keep applying to earlier contracts unless the parties agree otherwise. Justel texts are reading aids; amendments after the saved copy were not checked.","Quotes are fragments of single extracted lines because the two-column layout interleaves Dutch and French text on each line; hyphenated line breaks were not joined.","Art. 5.110 (direct action and the defences the sub-debtor may raise) was not read in this batch; it is proposed separately in P1-072 (lk-9ecc87fb-356a-4e71-8e4c-8d946410117e). How the new rule relates to joint-liability and withholding rules for construction (art. 30bis RSZ/ONSS, art. 403 WIB/CIR) was not researched. The term 'hulppersoon/auxiliaire' is broader than subcontractor; whether it covers every subcontracting chain is a question for review.","Comparison with old art. 1798 (archived in civil-code-1804-contracts-part, p-e07a3ea7381e92db5fabd7bf, read 16 December 2026): the old claim belongs to persons used in erecting a building or in other works under a contract for works and is measured by what the building owner owes the contractor when the action is brought; the new claim belongs to any auxiliary of a provider of a service contract, is limited to the services performed for the client and requires that the client still owes the provider for services entrusted to the auxiliary, is exercised by notification, is ineffective after attachment or concurrence of creditors and cannot be limited by contract. The archived old article contains no clause like § 4; the validity of clauses limiting the old claim was not researched. The client's deposit rule of § 3 is lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39.","For Flie: where a company is a principal, Flie could let the office record a direct-claim notification received from a subcontractor's subcontractor on the work order or project, as dated evidence; Flie must not decide the amount owed or block payments.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-b6932e6f-7d7b-41a5-a124-476c1b65ac26, which two blind Opus initial reviews (run-lr5-opus-w8-eb59-a and -b, 16 December 2026) found joined separate rules; this record keeps the direct claim (§§ 1, 2 and 4) and compares it with the archived old art. 1798."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b6932e6f-7d7b-41a5-a124-476c1b65ac26","evidenceIds":["e15","e16","e17","e18","e19","e21"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e25","e23","e24","e26","e27"],"note":"Act of 22 July 2026, art. 50: in force on the first day of the twelfth month after the month of publication (23 September 2026); the archived Justel header gives 1 September 2027. This is a FUTURE start: the rule does not apply yet. Under art. 49 the earlier rules stay applicable to earlier legal acts and facts unless the parties agree otherwise."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4cd487d3-0983-4dd9-97e8-487b74031e9d

- inputSha256: `db8733e91df999e1f904bde7c196b461584d8324fbb3284282888c4f47cb3c0d`
- dependencyDigests: `{}`
- passages: civil-code-book-1-act-2022-04-28/p-5281ec0e4cc25416f6df096e (context), civil-code-book-1-act-2022-04-28/p-6f565fbe28efd07f4905bf1c (cited), civil-code-book-1-act-2022-04-28/p-6ec8e32864fbed4f5c06b29b (context), civil-code-book-1-act-2022-04-28/p-d00fe298bf5851552b42f3bc (cited), civil-code-book-1-act-2022-04-28/p-943f1cbd170bc5f127d13acf (context), civil-code-book-1-act-2022-04-28/p-c23e949837426c05164ea2cf (context), civil-code-book-1-act-2022-04-28/p-cdc4270a1d140555a55e824a (cited), civil-code-book-1-act-2022-04-28/p-5698873d9f50bebd4485a653 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4cd487d3-0983-4dd9-97e8-487b74031e9d","kind":"reference","title":"Transitional rule and commencement of Civil Code Book 1 'General provisions' (Act of 28 April 2022, arts. 3 and 5): Book 1 (including arts. 1.5 on notification and 1.7 on time limits) applies to legal acts and facts that took place after the Act came into force on 1 January 2023; unless the parties agreed otherwise, the previous rules keep governing the future effects of earlier legal acts and facts and later legal acts and facts that concern an obligation arising from an earlier act or fact","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-1-act-2022-04-28","passageId":"p-6f565fbe28efd07f4905bf1c","quote":"De bepalingen van boek 1 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e2","sourceId":"civil-code-book-1-act-2022-04-28","passageId":"p-6f565fbe28efd07f4905bf1c","quote":"Tenzij partijen anders zijn overeengekomen, zijn die niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e3","sourceId":"civil-code-book-1-act-2022-04-28","passageId":"p-6f565fbe28efd07f4905bf1c","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e4","sourceId":"civil-code-book-1-act-2022-04-28","passageId":"p-6f565fbe28efd07f4905bf1c","quote":"in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling of rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."},{"id":"e5","sourceId":"civil-code-book-1-act-2022-04-28","passageId":"p-d00fe298bf5851552b42f3bc","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e6","sourceId":"civil-code-book-1-act-2022-04-28","passageId":"p-cdc4270a1d140555a55e824a","quote":"Publicatie: 1 juli 2022"},{"id":"e7","sourceId":"civil-code-book-1-act-2022-04-28","passageId":"p-cdc4270a1d140555a55e824a","quote":"Inwerkingtreding : 1 januari 2023"}],"actor":{"text":"Parties to legal acts and persons concerned by legal facts, for example a construction company giving or receiving a notification or computing a contractual time limit.","evidenceIds":["e1"]},"action":{"text":"Book 1 'General provisions' of the Civil Code (arts. 1.1-1.12 in the archived consolidated text) applies to all legal acts and legal facts that took place after the Act of 28 April 2022 came into force.","evidenceIds":["e1"]},"exceptions":[{"text":"Unless the parties agreed otherwise, Book 1 does not apply, and the previous rules remain applicable, to the future effects of legal acts and legal facts that took place before the Act came into force.","evidenceIds":["e2","e3"]},{"text":"Unless the parties agreed otherwise, and by way of derogation from the first paragraph, the previous rules also remain applicable to legal acts and facts after the Act came into force that concern an obligation arising from a legal act or fact that took place before it: read with arts. 1.5 and 1.7, a notification given or a time limit computed today on an obligation from a contract concluded before 1 January 2023 stays under the previous rules.","evidenceIds":["e2","e4"]}],"timing":[{"text":"The Act comes into force on the first day of the sixth month after the month of its publication in the Belgian Official Gazette; the Justel record shows publication on 1 July 2022 and entry into force on 1 January 2023.","evidenceIds":["e5","e6","e7"]}],"limitations":["Sources: the Act of 28 April 2022 introducing Book 1 'General provisions' into the Civil Code (civil-code-book-1-act-2022-04-28), Justel text of the act as archived, arts. 3 (p-6f565fbe28efd07f4905bf1c) and 5 (p-d00fe298bf5851552b42f3bc) with the header (p-cdc4270a1d140555a55e824a); not the Official Gazette image. Art. 4 of the Act repeals art. 1 of the old Civil Code (p-6ec8e32864fbed4f5c06b29b). Later amendments of the Act were not verified. The archived consolidated text of Book 1 (updated to 27 December 2023) ends at art. 1.12; its amendment list names an Act of 22 July 2026 for arts. 1.8 and 1.13, which is not in the archived text and was not read.","The wording of art. 3 matches art. 64 of the Book 5 Act (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d), except that the second paragraph says 'zijn die niet van toepassing' without 'bepalingen'. The 'previous rules' for notification and the computation of time limits (case law and scattered provisions, for example the old Civil Code arts. 2260-2261 on prescription) were not identified or read.","Art. 1.2 (application of the law in time, lk-5f3b6ba2-2372-4310-9154-24081fcd08af) is itself a Book 1 provision; how it relates to statutes that came into force before 2023 was not researched.","For Flie: arts. 1.5 (lk-38d3ed9c-04d3-4f8d-89c8-54badfa78c06) and 1.7 (lk-0c3efb1e-5dfb-4ded-a6df-d9e78987e9c9) are not the rule for notices and time limits on contracts concluded before 1 January 2023 unless the parties agreed otherwise. Flie does not decide which regime applies.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e5","e7"],"note":"The Act of 28 April 2022 with Book 1 of the Civil Code applies from the first day of the sixth month after publication; the official header gives 1 January 2023. Older legal acts may still follow the earlier law."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0c3efb1e-5dfb-4ded-a6df-d9e78987e9c9

- inputSha256: `7610c9dcc91f65961e0e25d51823999fdc2a2a171e16898c0b2b1b147a785c81`
- dependencyDigests: `{}`
- passages: civil-code-book-1-general-provisions-2022/p-46c066c0b56fe867ca8125bd (context), civil-code-book-1-general-provisions-2022/p-978ab306d6e3c0624f027098 (cited), civil-code-book-1-general-provisions-2022/p-736776ce28b8546817a5263b (context), civil-code-book-1-general-provisions-2022/p-62f4e45335a9b30e724b717c (context), civil-code-book-1-general-provisions-2022/p-637bd8b47dd80c0a1edf8f02 (cited), civil-code-book-1-general-provisions-2022/p-622392a4818a3e0aa12b7065 (context), civil-code-book-1-general-provisions-2022/p-aaa1a8cd49b1fa0ca2aef90f (context), civil-code-book-1-general-provisions-2022/p-dac755e87659813d87ce0ae2 (cited), civil-code-book-1-general-provisions-2022/p-ea028f952a25168ed2e9ddd6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0c3efb1e-5dfb-4ded-a6df-d9e78987e9c9","kind":"deadline","title":"Computation of time limits (Civil Code art. 1.7): a period in days, weeks, months or years starts the day after the event or act that triggers it, and a period in hours starts immediately; public holidays, Sundays and Saturdays count unless expressly excluded or the period is in working days; if the last day of a period (other than in hours) for a performance or communication is such a day, the period ends at the end of the next working day, except for periods counted backwards; a period of two or more days contains at least two working days; a semester is six months, a quarter three months, half a month fifteen days; non-consecutive months count as thirty days and years as 365 days; all of this applies unless the law or a legal act provides otherwise","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-978ab306d6e3c0624f027098","quote":"Een in dagen, weken, maanden of jaren omschreven termijn begint de dag na de gebeurtenis of handeling die ertoe leidt, te lopen."},{"id":"e2","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-978ab306d6e3c0624f027098","quote":"Een in uren omschreven termijn begint onmiddellijk te lopen."},{"id":"e3","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-978ab306d6e3c0624f027098","quote":"Wettelijke feestdagen, zondagen en zaterdagen zijn in de termijnen begrepen, behalve indien deze dagen daarvan uitdrukkelijk zijn uitgesloten of indien de termijnen in werkdagen zijn omschreven."},{"id":"e4","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-978ab306d6e3c0624f027098","quote":"Werkdagen zijn alle andere dagen dan wettelijke feestdagen, zondagen en zaterdagen."},{"id":"e5","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-978ab306d6e3c0624f027098","quote":"Indien de laatste dag van een anders dan in uren omschreven termijn waarbinnen een behaalde prestatie of mededeling moet worden verricht, een wettelijke feestdag, een zondag of een zaterdag is, dan loopt deze termijn af bij het einde van het laatste uur van de daaropvolgende werkdag."},{"id":"e6","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-978ab306d6e3c0624f027098","quote":"Deze paragraaf is niet van toepassing op termijnen die met terugwerkende kracht vanaf een bepaalde datum of gebeurtenis worden berekend."},{"id":"e7","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-978ab306d6e3c0624f027098","quote":"Elke termijn van twee of meer dagen bevat ten minste twee werkdagen."},{"id":"e8","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-978ab306d6e3c0624f027098","quote":"Onder een semester wordt een periode van zes maanden verstaan, onder een trimester een periode van drie maanden en onder een halve maand een periode van vijftien dagen."},{"id":"e9","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-978ab306d6e3c0624f027098","quote":"Indien een periode wordt bepaald in maanden of jaren die niet aansluitend moeten zijn, wordt de maand geteld als dertig dagen en het jaar als 365 dagen."},{"id":"e10","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-978ab306d6e3c0624f027098","quote":"Dit artikel is van toepassing tenzij de wet of een rechtshandeling anders bepaalt."},{"id":"e11","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-637bd8b47dd80c0a1edf8f02","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e12","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-dac755e87659813d87ce0ae2","quote":"Wijziging(en)\nWet van 22-07-2026 gepubliceerd op 23-09-2026\nGewijzigde artikelen :\n1.8; 1.13\nWet van 19-12-2023 gepubliceerd op 27-12-2023\nGewijzigd artikel :1.8\nWet van 30-07-2022 gepubliceerd op 08-08-2022\nGewijzigd artikel :2"}],"actor":{"text":"Anyone computing a time limit set by private law or by a legal act such as a contract, for example a construction company and its customer computing a notice period, a period to remedy a defect or a payment term.","evidenceIds":["e1","e10"]},"action":{"text":"A period expressed in days, weeks, months or years starts to run on the day after the event or act that triggers it; a period expressed in hours starts immediately.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Public holidays, Sundays and Saturdays are counted in the period unless they are expressly excluded or the period is expressed in working days; working days are all days other than public holidays, Sundays and Saturdays.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The article applies unless the law or a legal act (for example the contract) provides otherwise.","evidenceIds":["e10"]},{"text":"The end-of-period extension does not apply to periods counted backwards from a given date or event.","evidenceIds":["e6"]}],"timing":[{"text":"If the last day of a period not expressed in hours, within which a performance or communication must be made, is a public holiday, a Sunday or a Saturday, the period ends at the end of the last hour of the following working day.","evidenceIds":["e5"]},{"text":"Every period of two or more days contains at least two working days.","evidenceIds":["e7"]}],"quantities":[{"text":"A semester is six months, a quarter (trimester) three months and half a month fifteen days.","evidenceIds":["e8"]},{"text":"Where a period is set in months or years that need not be consecutive, a month counts as thirty days and a year as 365 days.","evidenceIds":["e9"]}],"limitations":["Source: Civil Code Book 1 'General provisions' (civil-code-book-1-general-provisions-2022), Justel consolidated Dutch text as archived, art. 1.7 (p-978ab306d6e3c0624f027098) (header p-637bd8b47dd80c0a1edf8f02: in force 1 January 2023, text updated to 27 December 2023). The amendment list (p-dac755e87659813d87ce0ae2) does not name art. 1.7. The extracted text renders the section sign as a replacement character, so quotes start after the paragraph numbers. Not the Official Gazette text.","The Justel text of paragraph 4 reads 'een behaalde prestatie', apparently for 'een bepaalde prestatie'; the Official Gazette wording was not checked.","Not stated in art. 1.7 and not researched: on which day a period in weeks, months or years ends (for example the corresponding date), how paragraph 5 extends a period that would otherwise contain fewer than two working days, and which days are 'wettelijke feestdagen' (the statutory list of public holidays was not read).","In time: Book 1 applies to legal acts and facts after 1 January 2023; unless the parties agreed otherwise, a time limit on an obligation from an earlier contract stays under the previous rules (Book 1 Act art. 3, lk-4cd487d3-0983-4dd9-97e8-487b74031e9d). Special laws prevail (art. 1.1, p-10047ea8ce295fffb0bb78e1, 'onverminderd de bijzondere wetten'): the Judicial Code's rules for procedural periods, employment-law notice periods and the periods of public procurement rules were not read and may differ.","For Flie: a frontend may compute a displayed due date with art. 1.7 as the default only where neither the contract nor a special law sets its own rule, and must show it as an indication, not as a legal determination. Public holidays would come from a company-maintained calendar. No executable rule.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e11","e12"],"note":"Civil Code, Book 1 (Act of 28 April 2022): header gives entry into force on 1 January 2023. The archived amendment list shows changes only to arts. 1.8 and 1.13, which are not relied on. Acts and facts from before that date may fall under the older law."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-38d3ed9c-04d3-4f8d-89c8-54badfa78c06

- inputSha256: `c9427d7b89cdb8a3218b6c6d6de6c092ff50fda13bc8967cd56954f4a090658f`
- dependencyDigests: `{}`
- passages: civil-code-book-1-general-provisions-2022/p-826d609eb57cb4aebcbe37b5 (context), civil-code-book-1-general-provisions-2022/p-b72a649f04f01e08571075e1 (cited), civil-code-book-1-general-provisions-2022/p-95538a84b57f1b0ae80e99ba (cited), civil-code-book-1-general-provisions-2022/p-46c066c0b56fe867ca8125bd (context), civil-code-book-1-general-provisions-2022/p-62f4e45335a9b30e724b717c (context), civil-code-book-1-general-provisions-2022/p-637bd8b47dd80c0a1edf8f02 (cited), civil-code-book-1-general-provisions-2022/p-622392a4818a3e0aa12b7065 (context), civil-code-book-1-general-provisions-2022/p-aaa1a8cd49b1fa0ca2aef90f (context), civil-code-book-1-general-provisions-2022/p-dac755e87659813d87ce0ae2 (cited), civil-code-book-1-general-provisions-2022/p-ea028f952a25168ed2e9ddd6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-38d3ed9c-04d3-4f8d-89c8-54badfa78c06","kind":"definition","title":"Notification and when it reaches its addressee (Civil Code arts. 1.4-1.5): a declaration of will that must reach a specific person to have effect can be withdrawn as long as it has not reached that person; a notification reaches its addressee when the addressee takes notice of it or could reasonably have taken notice of it; a notification made electronically reaches the addressee when the addressee takes notice of it, or when the addressee could reasonably have taken notice of it only if the addressee had accepted in advance the electronic address or other electronic means the sender used","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-b72a649f04f01e08571075e1","quote":"De wilsuiting is uitdrukkelijk of stilzwijgend."},{"id":"e2","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-b72a649f04f01e08571075e1","quote":"De wilsuiting is mededelingsplichtig wanneer zij een bepaalde persoon moet bereiken om uitwerking te hebben. Zij kan worden ingetrokken zolang zij de bestemmeling niet heeft bereikt."},{"id":"e3","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-95538a84b57f1b0ae80e99ba","quote":"De kennisgeving is de mededeling van een beslissing of een feit verricht door een persoon aan een of meer bepaalde personen."},{"id":"e4","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-95538a84b57f1b0ae80e99ba","quote":"De kennisgeving bereikt de bestemmeling wanneer deze ervan kennisneemt of er redelijkerwijze kennis van had kunnen nemen."},{"id":"e5","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-95538a84b57f1b0ae80e99ba","quote":"De kennisgeving langs elektronische weg verricht, bereikt de bestemmeling hetzij wanneer deze ervan kennis neemt, hetzij wanneer deze er redelijkerwijze kennis van had kunnen nemen voor zover dat, in die laatste hypothese, die bestemmeling voorafgaandelijk het gebruik heeft aanvaard van het elektronisch adres of van een ander elektronisch communicatiemiddel dat de persoon die de kennisgeving verricht, heeft aangewend."},{"id":"e6","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-637bd8b47dd80c0a1edf8f02","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e7","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-dac755e87659813d87ce0ae2","quote":"Wijziging(en)\nWet van 22-07-2026 gepubliceerd op 23-09-2026\nGewijzigde artikelen :\n1.8; 1.13\nWet van 19-12-2023 gepubliceerd op 27-12-2023\nGewijzigd artikel :1.8\nWet van 30-07-2022 gepubliceerd op 08-08-2022\nGewijzigd artikel :2"}],"actor":{"text":"A person who communicates a decision or a fact to one or more specific persons (a notification), or makes a declaration of will that must reach a specific person to have effect: for example a construction company, its customer or a subcontractor sending an offer, an acceptance, a notice of default or a termination.","evidenceIds":["e2","e3"]},"action":{"text":"The notification reaches its addressee when the addressee takes notice of it or could reasonably have taken notice of it (receipt, not dispatch).","evidenceIds":["e4"]},"conditions":[{"text":"A declaration of will may be express or tacit; it is 'mededelingsplichtig' (must be communicated) when it must reach a specific person to have effect.","evidenceIds":["e1","e2"]},{"text":"For a notification made electronically, the addressee is treated as reached when it could reasonably have taken notice only if it had accepted in advance the use of the electronic address or other electronic means the sender used; otherwise only actual notice counts.","evidenceIds":["e5"]}],"timing":[{"text":"A declaration that must be communicated can be withdrawn as long as it has not reached the addressee.","evidenceIds":["e2"]},{"text":"The notification takes effect at the moment it reaches the addressee as defined above, not when it was sent.","evidenceIds":["e4","e5"]}],"limitations":["Source: Civil Code Book 1 'General provisions' (civil-code-book-1-general-provisions-2022), Justel consolidated Dutch text as archived, arts. 1.4 (p-b72a649f04f01e08571075e1) and 1.5 (p-95538a84b57f1b0ae80e99ba) (header p-637bd8b47dd80c0a1edf8f02: in force 1 January 2023, text updated to 27 December 2023). The amendment list (p-dac755e87659813d87ce0ae2) names the Act of 22 July 2026 for arts. 1.8 and 1.13 only, so arts. 1.4 and 1.5 are read as unchanged; the 2026 Act itself was not read. Not the Official Gazette text.","In time: Book 1 applies to legal acts and facts after 1 January 2023; unless the parties agreed otherwise, a notification on an obligation from an earlier contract stays under the previous rules (Book 1 Act art. 3, lk-4cd487d3-0983-4dd9-97e8-487b74031e9d).","Art. 1.1 (p-10047ea8ce295fffb0bb78e1) applies Book 1 'onverminderd de bijzondere wetten': special laws with their own form or receipt rules (for example a registered letter required by a specific statute, notice of dismissal under employment law, or the time a contract is formed under Book 5) prevail. Those special rules, and whether parties may set their own receipt rule by contract, were not researched. What 'redelijkerwijze kennis van had kunnen nemen' requires (for example a letter delivered to an address, an e-mail outside office hours) is not defined in the text.","Related: Book 5 arts. 5.20-5.21 form the contract when and where the acceptance reaches the offeror (lk-752764c5-187a-4725-bfa6-8963841f2f3e).","For Flie: a notice sent through Flie (for example by e-mail) has not reached the customer merely because it was sent. Flie should record the sending time and any confirmed receipt or reply as separate facts, and should not show 'sent' or an automatic delivery status as legal receipt. Whether the customer accepted e-mail in advance is a fact the office records, not something Flie infers.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e6","e7"],"note":"Civil Code, Book 1 (Act of 28 April 2022): header gives entry into force on 1 January 2023. The archived amendment list shows changes only to arts. 1.8 and 1.13, which are not relied on. Acts and facts from before that date may fall under the older law."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5f3b6ba2-2372-4310-9154-24081fcd08af

- inputSha256: `cd5d2b01cc4b2f05851623037a44c857eebdbaaea78b05a6fd418608072bb39e`
- dependencyDigests: `{}`
- passages: civil-code-book-1-general-provisions-2022/p-10047ea8ce295fffb0bb78e1 (context), civil-code-book-1-general-provisions-2022/p-faea8e1a01a2dd976c9de575 (cited), civil-code-book-1-general-provisions-2022/p-826d609eb57cb4aebcbe37b5 (context), civil-code-book-1-general-provisions-2022/p-62f4e45335a9b30e724b717c (context), civil-code-book-1-general-provisions-2022/p-637bd8b47dd80c0a1edf8f02 (cited), civil-code-book-1-general-provisions-2022/p-622392a4818a3e0aa12b7065 (context), civil-code-book-1-general-provisions-2022/p-aaa1a8cd49b1fa0ca2aef90f (context), civil-code-book-1-general-provisions-2022/p-dac755e87659813d87ce0ae2 (cited), civil-code-book-1-general-provisions-2022/p-ea028f952a25168ed2e9ddd6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f3b6ba2-2372-4310-9154-24081fcd08af","kind":"reference","title":"Application of the law in time (Civil Code art. 1.2): a law only provides for the future and has no retroactive effect unless that is necessary for a public-interest objective; unless otherwise provided, a new law applies to situations arising after its entry into force and to the future effects of earlier situations, without affecting irrevocably established rights; but contracts concluded under the old law stay under it unless the new law is of public order or mandatory or itself applies to running contracts, and a contract's validity stays governed by the law at its conclusion","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-faea8e1a01a2dd976c9de575","quote":"De wet beschikt alleen voor de toekomst. Zij heeft geen terugwerkende kracht tenzij dit noodzakelijk is voor een doelstelling van algemeen belang."},{"id":"e2","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-faea8e1a01a2dd976c9de575","quote":"Behoudens andersluidende bepaling, is een nieuwe wet niet alleen van toepassing op situaties die na haar inwerkingtreding ontstaan, maar ook op de toekomstige gevolgen van onder de vroegere wet ontstane situaties die zich voordoen of voortduren onder de nieuwe wet, voor zover dit geen afbreuk doet aan reeds onherroepelijk vastgestelde rechten."},{"id":"e3","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-faea8e1a01a2dd976c9de575","quote":"In afwijking van het tweede lid, blijft de oude wet van toepassing op contracten gesloten onder deze wet, tenzij de nieuwe wet van openbare orde of dwingend recht is of de toepassing ervan bepaalt op lopende contracten."},{"id":"e4","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-faea8e1a01a2dd976c9de575","quote":"De geldigheid van het contract blijft evenwel beheerst door de wet die van toepassing was op het ogenblik van zijn totstandkoming."},{"id":"e5","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-637bd8b47dd80c0a1edf8f02","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e6","sourceId":"civil-code-book-1-general-provisions-2022","passageId":"p-dac755e87659813d87ce0ae2","quote":"Wijziging(en)\nWet van 22-07-2026 gepubliceerd op 23-09-2026\nGewijzigde artikelen :\n1.8; 1.13\nWet van 19-12-2023 gepubliceerd op 27-12-2023\nGewijzigd artikel :1.8\nWet van 30-07-2022 gepubliceerd op 08-08-2022\nGewijzigd artikel :2"}],"actor":{"text":"Anyone applying a new statute in private law, in particular the parties to a contract concluded before that statute came into force.","evidenceIds":["e2"]},"action":{"text":"A law provides only for the future; unless otherwise provided, a new law applies to situations arising after its entry into force and to the future effects of situations that arose under the previous law and occur or continue under the new law, without affecting rights already irrevocably established.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"A law has retroactive effect only where that is necessary for a public-interest objective.","evidenceIds":["e1"]},{"text":"By way of derogation, the old law remains applicable to contracts concluded under it, unless the new law is of public order or mandatory law or itself provides that it applies to running contracts.","evidenceIds":["e3"]},{"text":"The validity of a contract remains governed by the law applicable when it was concluded.","evidenceIds":["e4"]},{"text":"The general rule gives way to a different provision ('Behoudens andersluidende bepaling'), such as a statute's own transitional rule.","evidenceIds":["e2"]}],"limitations":["Source: Civil Code Book 1 'General provisions' (civil-code-book-1-general-provisions-2022), Justel consolidated Dutch text as archived (header p-637bd8b47dd80c0a1edf8f02: in force 1 January 2023, text updated to 27 December 2023). Justel lists amendments by the Act of 22 July 2026 (published 23 September 2026) to arts. 1.8 and 1.13 that the archived text has not worked in (p-dac755e87659813d87ce0ae2); art. 1.2 is not listed as amended. Not the Official Gazette text.","Books 1 and 5 have their own transitional rules (lk-4cd487d3-0983-4dd9-97e8-487b74031e9d, lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d), which are 'andersluidende bepalingen' and govern those books. Art. 1.2 matters for later private-law statutes without a transitional rule. Book 7 (Act of 22 July 2026, civil-code-book-7-act-2026), which replaces old Civil Code arts. 1787-1799 on contracts for work from 1 September 2027, also has its own transitional rule (art. 49 according to docs/legal-sources.md, not re-read here).","Which rules are 'of public order' or 'mandatory law' is defined in art. 1.3 (p-826d609eb57cb4aebcbe37b5) only in general terms; whether a given new rule is either needs case-by-case legal analysis and was not researched.","For Flie: the conclusion date of a contract is office data that may decide which version of a law governs it. Flie does not decide which law applies.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e5","e6"],"note":"Civil Code, Book 1 (Act of 28 April 2022): header gives entry into force on 1 January 2023. The archived amendment list shows changes only to arts. 1.8 and 1.13, which are not relied on. Acts and facts from before that date may fall under the older law."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d

- inputSha256: `9bbee7abaaa7dc8dcb1618667a237ecc99f289bbd794aa848906a9b19d70e218`
- dependencyDigests: `{}`
- passages: civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d","kind":"reference","title":"Transitional rule and commencement of Civil Code Book 5 (Act of 28 April 2022, arts. 64-65): Book 5 applies to legal acts and facts that took place after the Act came into force on 1 January 2023; unless the parties agreed otherwise, the previous rules (the old Civil Code) keep governing the future effects of legal acts and facts that took place before that date, and later legal acts and facts that concern an obligation arising from such an earlier act or fact","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e2","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e3","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e4","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling of rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."},{"id":"e5","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e6","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Onverminderd het eerste lid, treedt artikel 29 in werking op 1 juli 2022."},{"id":"e7","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Publicatie: 1 juli 2022"},{"id":"e8","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"}],"actor":{"text":"Parties to legal acts (for example a contract, a quote and its acceptance, a notice of default or a termination) and persons concerned by legal facts (for example a payment or a late delivery), including a construction company, its customers, suppliers and subcontractors.","evidenceIds":["e1"]},"action":{"text":"Book 5 'Obligations' of the Civil Code applies to all legal acts and legal facts that took place after the Act of 28 April 2022 came into force.","evidenceIds":["e1"]},"exceptions":[{"text":"Unless the parties agreed otherwise, Book 5 does not apply, and the previous rules remain applicable, to the future effects of legal acts and legal facts that took place before the Act came into force: a contract concluded before 1 January 2023 keeps being governed by the old Civil Code in its later effects.","evidenceIds":["e2","e3"]},{"text":"Unless the parties agreed otherwise, and by way of derogation from the first paragraph, the previous rules also remain applicable to legal acts and facts that took place after the Act came into force but concern an obligation arising from a legal act or fact that took place before it: for example a notice of default, a termination or a payment made today on an obligation from a contract concluded in 2022.","evidenceIds":["e2","e4"]},{"text":"The parties may agree otherwise; the text does not say how or when such an agreement must be made.","evidenceIds":["e2"]},{"text":"Art. 29 of the Act (an addition to Civil Code art. 4.126, outside Book 5) came into force earlier, on 1 July 2022.","evidenceIds":["e6"]}],"timing":[{"text":"The Act comes into force on the first day of the sixth month after the month of its publication in the Belgian Official Gazette; the Justel record shows publication on 1 July 2022 and entry into force on 1 January 2023, so legal acts and facts from 1 January 2023 onwards fall under Book 5.","evidenceIds":["e5","e7","e8"]}],"limitations":["Sources: the Act of 28 April 2022 introducing Book 5 'Obligations' into the Civil Code (civil-code-book-5-act-2022-04-28), Justel text of the act as archived, arts. 64 (p-ec68c9bc6829c50e8c130298) and 65 (p-56863efe20a13cc8232bd947) with the header (p-640f08cb1879c71abcc28e49); not the Official Gazette image. Justel lists one amendment, of art. 2, by the Act of 30 July 2022 (p-71e2d30c9da3177576bdbed9); arts. 64 and 65 carry no amendment mark. Later amendments were not verified.","Reading: 'na' and 'voor de inwerkingtreding' are read as from 1 January 2023 and before it. The meaning of 'toekomstige gevolgen' and of an obligation 'ontstaan uit' an earlier act or fact (for example a framework agreement followed by later orders, or a contract renewed or amended after 2023) was not researched in the preparatory works (Chamber document 55 1806), doctrine or case law.","Art. 64 is the specific transitional rule for Book 5 and covers legal acts and facts, not only contracts. Civil Code art. 1.2 gives a general rule for laws without their own transitional rule (lk-5f3b6ba2-2372-4310-9154-24081fcd08af); whether a mandatory or public-order rule of Book 5 nevertheless reaches running contracts concluded before 2023 was not researched. Book 1 has the same transitional rule (lk-4cd487d3-0983-4dd9-97e8-487b74031e9d). Books 6 and 7 and later statutes have their own transitional rules, which were not read here.","The previous rules are the articles of the old Civil Code repealed by art. 62 of the Act (a list of 39 points, not one continuous range: among them arts. 1101 to 1151, 1153 to 1307, 1309 to 1314 and 1370 to 1381 on contracts and obligations; p-d3ae8e113b84378779a0f785, p-608367a8437075f257f35609); their archived text was not re-read for this proposition.","For Flie: the date on which a contract, quote acceptance or work order was concluded is office data that may decide which Civil Code rules govern it, including notices given on it today. Flie keeps the dated record and does not decide which regime applies.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e8"],"note":"The Act of 28 April 2022 with Book 5 of the Civil Code applies from 1 January 2023. Older contracts may still follow the earlier law."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-pesticides-ordinance-2013-06-20 p-2a9724fa23b8b82b6541042a (cited by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016, lk-e6d526cd-80f7-4974-9f89-6aaf8ee10075, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Art. 8. § 1. Het gebruik van pesticiden is verboden in :
a) de beschermingsgebieden van type I en II bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002 houdende afbakening van een beschermingszone rondom grondwaterwinningen in het Ter Kamerenbos en onder de Lotharingendreef in het Zoniënwoud;
b) de beschermingsgebieden van type III bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002 houdende afbakening van een beschermingszone rondom grondwaterwinningen in het Ter Kamerenbos en onder de Lotharingendreef in het Zoniënwoud, vanaf 1 januari 2016;
c) de beschermingsgebieden van al dan niet in gebruik zijnde grondwaterwinningsgebieden, afgebakend door een kring met een diameter van 10 meter rond de waterwinningsinstallaties;
d) de natuurgebieden bedoeld in de artikelen 25, 26 en 32 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
e) de bosreservaten bedoeld in artikel 36 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
f) de Natura 2000-gebieden bedoeld in artikel 3, 27° van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud, onverminderd de verbodsbepalingen die genomen worden krachtens artikel 47, § 2 van deze ordonnantie.
§ 2. De toepassing van pesticiden is verboden in de volgende bufferzones :
1° langs oppervlaktewater op een minimale breedte van zes meter vanaf de top van de oever die niet lager mag zijn dan de hoogte gedefinieerd in de erkenningsakte van elk pesticide krachtens het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik;
2° langs onverbouwbare terreinen met een bedekking die met een regenwaterverzamelleiding zijn verbonden, en dat tot een breedte van één meter;
3° stroomopwaarts van mulle terreinen die permanent onverbouwd blijven en waarnaar het water afvloeit vanwege een hellingshoek van meer dan of gelijk aan 10 % en die grenzen aan oppervlaktewater of een onverbouwbaar terrein met een bedekking die met een regenwaterverzamelleiding is verbonden, over een breedte van één meter vanaf de breuklijn van de helling.
§ 3. De Regering kan de lijst van gebieden bedoeld in de paragrafen 1 en 2 aanvullen om de risico's te beperken voor de gezondheid van mens en dier, het leefmilieu en het specifieke gebruik van water bestemd voor menselijk gebruik gekoppeld aan het gebruik van pesticiden in specifieke gebieden.
Afdeling 3. - Gemeenschappelijke bepalingen voor openbare ruimten en kwetsbare gebieden met een verhoogd risico
```

### brussels-pesticides-ordinance-2013-06-20 p-530588b0b53446604caf5345 (cited by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016, lk-e6d526cd-80f7-4974-9f89-6aaf8ee10075, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Art. 9. § 1. In afwijking op de artikelen 6, § 1, 7, § 1 en 8, § 1, a), tot en met c), mogen bepaalde pesticiden gebruikt worden omwille van de volksgezondheid of de openbare veiligheid, het natuurbehoud of de bescherming van het plantaardige erfgoed met naleving van de beginselen van geïntegreerde gewasbescherming, in laatste instantie, voor de beperkte en lokale behandeling met een sproeislang of een rugsproeier op de volgende soorten :
1° Carduus crispus, Cirsium palustre, Cirsium lanceolatum, Cirsium arvense en Rumex;
2° invasieve soorten;
3° schadelijke organismen zoals gedefinieerd in het koninklijk besluit van 10 augustus 2005 betreffende de bestrijding van voor planten en plantaardige producten schadelijke organismen.
De gebruikte pesticiden mogen geen symbool T of C dragen zoals gedefinieerd in het koninklijk besluit van 24 mei 1982 houdende reglementering van het in de handel brengen van stoffen die gevaarlijk kunnen zijn voor de mens of voor zijn leefmilieu en het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan of geen pictogram(men) SGH05, SGH06 of SGH08 dragen zoals opgelegd door de verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van verordening (EG) nr. 1907/2006.
De Regering kan andere soorten identificeren waarop een behandeling met pesticiden is toegestaan in overeenstemming met deze paragraaf. Ze kan ook de lijst met symbolen, risicozinnen en werkzame stoffen in pesticiden die niet gebruikt mogen worden krachtens deze paragraaf, aanvullen en wijzigen.
§ 2. De afwijkingsregeling die van toepassing is op artikel 8, § 1, d) tot en met f) is de regeling die van toepassing is op de artikelen 27, 38 en 47 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud.
§ 3. Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8, § 2.
§ 4. In de gevallen bedoeld in § 1 vergewist de eigenaar en/of beheerder van het te behandelen gebied zich ervan dat de persoon die de pesticiden toepast :
1° slechts pesticiden gebruikt wanneer de beschikbare niet-chemische methoden ondoeltreffend blijken;
2° minstens beschikt over een fytolicentie type P2 (Professioneel gebruik) conform het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen;
3° de beginselen van geïntegreerde gewasbescherming bedoeld in bijlage I naleeft en de voorkeur geeft aan niet-chemische alternatieve methoden;
4° geschikt materiaal gebruikt dat verwaaiing beperkt, dat goed afgesteld is en in goede staat is;
5° zich richt naar de aanbevelingen vermeld op het etiket en de verpakking van de gebruikte producten;
6° de in artikel 8, § 2 bepaalde bufferzones respecteert;
7° alle andere geschikte maatregelen treft om te vermijden dat schade wordt toegebracht aan het leefmilieu.
De Regering kan de in deze paragraaf bedoelde gebruiksvoorwaarden aanvullen.
```

### brussels-pesticides-ordinance-2013-06-20 p-e02b8e1a163ac751fedb2a9c (cited by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016, lk-b732cdf1-5d71-4ab1-ad75-2731b24f7e0f, lk-e6d526cd-80f7-4974-9f89-6aaf8ee10075, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Art. 10. § 1. Voor elk gebruik van pesticiden toegestaan conform de artikelen 6, § 2 en 9, § 1 is de toegang tot het deel van de in de artikelen 6 tot en met 8 geïdentificeerde plaatsen die door het grote publiek bezocht worden, verboden voor andere personen dan deze belast met de toepassing van de producten, en dat voor de duur van de behandeling tot het verstrijken van de heropeningstermijn zoals, desgevallend, gedefinieerd in de erkenningsakte van het product conform het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik.
§ 2. Voorafgaand aan de behandeling met pesticiden, worden de te behandelen gebieden gelegen op de in de artikelen 6 tot en met 8 geïdentificeerde en door het grote publiek bezochte plaatsen afgeschermd met een afbakening en wordt er door middel van aanplakking aan het publiek aangekondigd dat de toegang tot deze gebieden verboden is.
Die informatieve aanplakking wordt ten minste vierentwintig uur vóór het gebruik van het product opgehangen bij de ingang van de plaatsen waar de te behandelen gebieden gelegen zijn of in de nabijheid van deze gebieden. Deze aankondiging vermeldt de datum van de behandeling, het gebruikte product en de geplande duur van het toegangsverbod voor het publiek.
De aankondigingen en afbakeningen blijven aanwezig tot de termijn van het toegangsverbod voor het publiek verstreken is.
§ 3. De Regering kan de modaliteiten voor de aanplakking en afbakening, bedoeld in dit artikel, bepalen.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-54c6428dcc29edf62d96a294 (context by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7, lk-4d4a3ce7-a6df-4837-8799-10fb30a52b11)

```text
Art. 4. Voor elk gebruik in een publiekelijk toegankelijke ruimte van andere gewasbeschermingsmiddelen dan gewasbeschermingsmiddelen met een laag risico, toegestaan overeenkomstig artikel 2, § 2, of artikel 3, §§ 1 en 3, zijn de voorwaarden bedoeld in artikel 10 van de ordonnantie van toepassing.
HOOFDSTUK II. - Toevoeging van gebruiksvoorwaarden in artikel 9, § 4, van de ordonnantie
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-f8472ad5ad8e3b9464339b53 (cited by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7, lk-4d4a3ce7-a6df-4837-8799-10fb30a52b11)

```text
Art. 5. De gebruiksvoorwaarden zoals vastgesteld in artikel 9, § 4, van de ordonnantie worden aangevuld met onderstaande voorwaarden:
- de eigenaar en/of beheerder van het te behandelen gebied vergewist zich ervan dat de persoon die de pesticiden gebruikt, voorafgaand de uitzonderlijke toepassing meldt aan Leefmilieu Brussel, per e-mail met vermelding van de datum, het ondernemingsnummer van het bedrijf dat de toepassing uitvoert, de reden zoals bedoeld in artikel 9, § 1, van de ordonnantie en de naam van het product, ten minste 2 werkdagen vóór de geplande datum van gebruik.
De Minister kan het formaat en de communicatiekanalen voor deze kennisgeving bepalen.
HOOFDSTUK III. - Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 16 juli 2015 betreffende de opslag en hantering van gewasbeschermingsmiddelen alsook het beheer van hun afval door professionele gebruikers
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-446ff841f1256994ff843794 (context by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7, lk-4d4a3ce7-a6df-4837-8799-10fb30a52b11)

```text
Art. 6. In artikel 5, tweede lid, van het besluit van de regering van 16 juli 2015 betreffende de opslag en hantering van gewasbeschermingsmiddelen alsook het beheer van hun afval door professionele gebruikers worden tussen de woorden "artikel 9 van de ordonnantie van 20 juni 2013" en de woorden "dan is de opslag" de woorden "of in afwijking van de verboden zoals vastgesteld door de Regering in toepassing van artikel 1 van de ordonnantie van 20 juni 2013" ingevoegd.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-ffefc435d93281376bda9034 (context by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016, lk-e6d526cd-80f7-4974-9f89-6aaf8ee10075, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7, lk-4d4a3ce7-a6df-4837-8799-10fb30a52b11)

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
Dossiernummer : 2024060607
Naar boven
Naar boven
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-a92553b65c94b748fa7e75e3 (cited by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016, lk-e6d526cd-80f7-4974-9f89-6aaf8ee10075, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7, lk-4d4a3ce7-a6df-4837-8799-10fb30a52b11)

```text
Titel
2024006081
6 JUNI 2024. - Besluit van de Brusselse Hoofdstedelijke Regering tot reglementering van het gebruik van gewasbeschermingsmiddelen, behalve die met een laag risico, tot toevoeging van gebruiksvoorwaarden aan de afwijkingen bedoeld in artikel 9 van de ordonnantie van 20 juni 2013 en tot wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 16 juli 2015 betreffende de opslag en hantering van gewasbeschermingsmiddelen alsook het beheer van hun afval door professionele gebruikers
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 17 juli 2024
Nummer: 2024006081
bladzijde: 85717
Dossiernummer: 2024-06-06/07
Inwerkingtreding : 27 juli 2024
Deze tekst wijzigt de volgende tekst:
2015031494
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-7c5cb27cd05c03ebf250cdbd (context by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016, lk-e6d526cd-80f7-4974-9f89-6aaf8ee10075, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7, lk-4d4a3ce7-a6df-4837-8799-10fb30a52b11)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepalingen
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-3b9b9a2d18feb320c241ce6e (context by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Artikel 1. Voor de toepassing van dit besluit wordt verstaan onder:
1° "ordonnantie": de ordonnantie van 20 juni 2013 betreffende een pesticidegebruik dat verenigbaar is met de duurzame ontwikkeling van het Brussels Hoofdstedelijk Gewest;
2° "gewasbeschermingsmiddelen met een laag risico": om het even welk gewasbeschermingsmiddel zoals bedoeld in artikel 47 van verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
3° "basisstof": om het even welke basisstof zoals bedoeld in artikel 23 van verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
4° " gewasbeschermingsmiddel dat in de biologische landbouw mag worden gebruikt": om het even welk gewasbeschermingsmiddel dat uitsluitend werkzame stoffen bevat die mogen worden gebruikt in de biologische landbouw, overeenkomstig bijlage I van uitvoeringsverordening (EU) 2021/1165 van de Commissie van 15 juli 2021 betreffende de toelating van bepaalde producten en stoffen voor gebruik in de biologische productie en de opstelling van de lijsten van die producten en stoffen;
5° "plantaardige productie": de beroepsactiviteit betreffende het inzaaien, het aanplanten, het onderhoud of de oogst van planten of plantaardige producten voor ofwel commerciële doeleinden, ofwel zelfproductie wanneer het gaat om openbare diensten, met inbegrip van landbouw, tuinbouw, de productie van voeder-, sier- of energiegewassen, of elk ander type van marktgewassen, met inbegrip van de gewassen die verwant zijn met de teelt van landbouwhuisdieren;
6° "oppervlak voor plantaardige productie": een doorlopend stuk grond, in volle grond of bovengronds, bestemd voor plantaardige productie, met uitsluiting van agro-ecologische infrastructuren die eraan grenzen zoals hagen, poelen, bloemenstroken of met gras bezaaide perceelsranden;
7° "exploitatie": het geheel, al dan niet doorlopend, van de oppervlakken voor plantaardige productie en de eraan grenzende agro-ecologische infrastructuren, die onder de verantwoordelijkheid staan van een producent en waarvan de zetel geografisch gezien identificeerbaar is door een adres;
8° "producent": de natuurlijke persoon, de groep van natuurlijke personen of de rechtspersoon die de juridische en economische verantwoordelijkheid draagt voor de exploitatie, ongeacht of die persoon zelf al dan niet de werkzaamheden van plantaardige productie verricht, en die een professionele gebruiker is of kan zijn;
9° "publiekelijk toegankelijke ruimte": eender welke ruimte die toegankelijk is voor personen, volledig of gedeeltelijk, met inbegrip van de delen die onder het privaatrecht vallen voor zover ze op terugkerende basis toegankelijk worden gemaakt voor het publiek, ofwel omdat de personen worden geacht gewoonlijk toegang te hebben tot de bewuste plaats, met name in het kader van vrijetijdsbesteding of werk, ofwel omdat ze er worden toegelaten of er toegang toe hebben zonder daartoe individueel te zijn uitgenodigd.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-a5c55e3ec9739a6bf12c034b (cited by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Art. 2. § 1. Alleen het gebruik van gewasbeschermingsmiddelen met een laag risico is toegestaan in het Brussels Hoofdstedelijk Gewest.
§ 2. In afwijking van paragraaf 1 mogen andere gewasbeschermingsmiddelen dan die met een laag risico worden gebruikt in het Brussels Hoofdstedelijk Gewest onder de voorwaarden zoals bedoeld in artikel 9, §§ 1 en 4, van de ordonnantie.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-9f0486a9efbb3b6f222c0044 (context by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Art. 3. § 1. In afwijking van artikel 2 is het gebruik door de producenten van alle gewasbeschermingsmiddelen die in de biologische landbouw mogen worden gebruikt toegestaan op de oppervlakken voor plantaardige productie onverminderd artikel 6 tot 8, 12 en 19 van de ordonnantie.
§ 2. In afwijking van artikel 2, onverminderd artikel 6 tot 8 en artikel 12 van de ordonnantie, is het gebruik van basisstoffen toegestaan zonder andere voorwaarden dan die welke desgevallend worden vastgesteld in de federale mededeling die volgt op de goedkeuring van de stof overeenkomstig artikel 23 van verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad.
§ 3. In afwijking van artikel 2 kan de Minister, op voorstel van Leefmilieu Brussel, tijdelijke vrijstellingen voor maximaal 1 jaar toestaan om bepaalde andere gewasbeschermingsmiddelen dan deze bedoeld in de artikelen 2 en 3, § 1, te gebruiken, om als laatste redmiddel te strijden tegen de schadelijke organismen die hij bepaalt, wanneer een dergelijke maatregel nodig is wegens een uitzonderlijke noodsituatie op het vlak van gewasbescherming die niet met andere redelijke middelen kan worden bestreden. De afwijking kan onder dezelfde voorwaarden worden verlengd, zolang de situatie die de toekenning ervan rechtvaardigde, voortduurt.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-15d13d934b36a9bb3671938e (context by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Art. 7. In artikel 8, tweede lid, van hetzelfde besluit worden tussen de woorden "artikel 9 van de ordonnantie van 20 juni 2013" en de woorden ", dan is de hantering" de woorden "of in afwijking van de verboden zoals vastgesteld door de Regering in toepassing van artikel 1 van de ordonnantie van 20 juni 2013" ingevoegd.
HOOFDSTUK 4. - Slotbepalingen
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-180df51dda5bcc5f252becfe (cited by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Art. 8. De artikelen 2, 3 en 4 treden in werking op de eerste dag van de dertiende maand die volgt op de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-628544ef645a1ebcce64f842 (context by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Artikel 2 wordt voor oppervlakken voor plantaardige productie voor het eerst toegepast vanaf de drieënzeventigste maand die volgt op de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### brussels-pesticides-ordinance-2013-06-20 p-fcf60ad5f67b7a31a5c4e123 (context by lk-886536e8-1d87-4ceb-ba59-5147768b4eb7, lk-b732cdf1-5d71-4ab1-ad75-2731b24f7e0f, lk-c17e11fe-48b9-4d5b-b170-4d412109012e, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Art. 12. De Regering legt de nodige maatregelen vast om te garanderen dat de professionele gebruikers, ongeacht het betrokken gebied, de in bijlage I gedefinieerde beginselen van geïntegreerde gewasbescherming toepassen.
De Regering kan de lijst van de in bijlage I bedoelde beginselen aanvullen.
HOOFDSTUK 4. - Opleiding
```

### brussels-pesticides-ordinance-2013-06-20 p-b81bd6728fdef4afde4ea0b3 (cited by lk-886536e8-1d87-4ceb-ba59-5147768b4eb7, lk-c17e11fe-48b9-4d5b-b170-4d412109012e)

```text
Art. 13. § 1. Professionele gebruikers, distributeurs en voorlichters die hun activiteit uitoefenen of gevestigd zijn op het grondgebied van het Brussels Hoofdstedelijk Gewest moeten een grondige kennis hebben van de onderwerpen opgesomd in bijlage II, rekening houdend met de specifieke aansprakelijkheden en taken van de bedoelde fytolicentie.
Behalve voor fytolicentie type P2s (Specifiek professioneel gebruik) wordt de grondige kennis van de materies opgesomd in bijlage II aangetoond door het slagen voor het basisexamen bedoeld in artikel 14 in de zes jaar voorafgaand aan het indienen van de fytolicentie-aanvraag.
De houders van de diploma's bedoeld in artikel 31 van het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen die van minder dan zes jaar geleden dateren, worden eveneens geacht een grondige kennis over deze materies te bezitten.
De vernieuwing van een fytolicentie is ondergeschikt aan het volgen van de aanvullende opleiding bedoeld in artikel 16.
§ 2. De Regering kan de lijst van materies bedoeld in bijlage II aanvullen.
```

### brussels-pesticides-ordinance-2013-06-20 p-9406d15d23043023038ec0c3 (context by lk-886536e8-1d87-4ceb-ba59-5147768b4eb7, lk-c17e11fe-48b9-4d5b-b170-4d412109012e)

```text
Art. 14. § 1. Het slagen voor het basisexamen geeft toegang tot de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik).
Voor elk van de fytolicenties bedoeld in het vorige lid wordt een basisexamen georganiseerd dat rekening houdt met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie.
§ 2. Wie niet slaagt voor het basisexamen, kan zich opnieuw aanbieden nadat hij de in artikel 15 bedoelde basisopleiding op regelmatige wijze heeft gevolgd.
§ 3. De Regering legt de modaliteiten voor dat examen vast.
```

### brussels-pesticides-ordinance-2013-06-20 p-29747dbceda005b4fced097f (context by lk-886536e8-1d87-4ceb-ba59-5147768b4eb7)

```text
Art. 15. De basisopleiding met betrekking tot de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik) duurt respectievelijk minimaal 120, 60, 16 en 16 uur.
Ze omvat de materies bedoeld in bijlage II, rekening houdend met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie.
De Regering organiseert de in dit artikel bedoelde opleiding. Ze bepaalt met name de inhoud van de opleiding voor elk type van fytolicentie.
```

### brussels-pesticides-ordinance-2013-06-20 p-74b40278815c609a3ff994c2 (cited by lk-886536e8-1d87-4ceb-ba59-5147768b4eb7)

```text
Art. 16. De aanvullende opleiding voor de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik) impliceert de deelname aan respectievelijk 6, 4, 2 en 3 opleidingsactiviteiten die een of meer in bijlage II bedoelde onderwerpen behandelen.
Ze omvat de materies bedoeld in bijlage II, rekening houdend met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie.
De Regering organiseert de in dit artikel bedoelde opleiding. Ze bepaalt met name de inhoud van de opleiding voor elk type van fytolicentie.
HOOFDSTUK 5. - Voorlichting en sensibilisering
```

### brussels-pesticides-ordinance-2013-06-20 p-acaa02186817accef6ca22f7 (context by lk-886536e8-1d87-4ceb-ba59-5147768b4eb7)

```text
Art. 17. Het gewestelijk reductieprogramma voor pesticiden voorziet in de nodige maatregelen om zowel de professionele als de niet-professionele gebruikers te informeren, om voorlichtings- en sensibiliseringsprogramma's te bevorderen en te faciliteren, en om de geïntegreerde gewasbescherming en het gebruik van niet-chemische alternatieve methoden te bevorderen. De ter beschikking gestelde informatie betreft met name :
1° de risico's en eventuele acute en chronische gevolgen van het gebruik van pesticiden voor de gezondheid van de mens, de niet beoogde organismen, het grondwater dat gebruikt wordt of gebruikt kan worden voor de distributie van drinkwater en voor het leefmilieu;
2° de keuze en het gebruik van geïntegreerde gewasbescherming en niet-chemische alternatieve methodes; en
3° de reductie van de risico's bij de opslag en het gebruik van pesticiden.
```

### brussels-phytolicence-training-decree-2017-03-31 p-0f8ef8b8f8f1efb1529573a1 (context by lk-886536e8-1d87-4ceb-ba59-5147768b4eb7, lk-c17e11fe-48b9-4d5b-b170-4d412109012e)

```text
Art. 19. § 1. In afwijking van artikel 10 van voorliggend besluit kan de aanvraag tot erkenning van een aanvullende opleidingsactiviteit tot en met 31 december 2018 tot 20 werkdagen na de inrichting ervan worden ingediend, indien de opleidingsinstelling kan aantonen dat de voorwaarden in artikel 8, § 1, 1° tot 6° van voorliggend besluit werden nageleefd.
In dat geval is de in artikels 10 tot 12 van dit besluit beschreven procedure van toepassing, op basis van een aangepast aanvraagformulier.
Indien de aanvraag na afloop van de activiteit wordt goedgekeurd, beginnen de termijnen bedoeld in artikels 9, § 1, lid2 en § 3, en 16, §§ 1 en 2 te lopen vanaf de kennisgeving van de erkenning door het Instituut.
§ 2. In afwijking van artikel 10 van voorliggend besluit kan elke opleidingsactiviteit ingericht tussen de datum van inwerkingtreding van de fytolicentie, op 25 november 2015, en de datum van inwerkingtreding van voorliggend besluit, in aanmerking komen voor een erkenning.
In dit geval is de procedure die wordt beschreven in lid 2 van § 1 van dit artikel van toepassing.
HOOFDSTUK VIII. - Slotbepalingen
```

### brussels-phytolicence-training-decree-2017-03-31 p-9bd8e2752f934a4d4d173f0c (cited by lk-886536e8-1d87-4ceb-ba59-5147768b4eb7, lk-c17e11fe-48b9-4d5b-b170-4d412109012e)

```text
Art. 20. Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit.
```

### brussels-phytolicence-training-decree-2017-03-31 p-40450270baa224038ede532b (context by lk-886536e8-1d87-4ceb-ba59-5147768b4eb7, lk-c17e11fe-48b9-4d5b-b170-4d412109012e)

```text
Art. 21. De minister die bevoegd is voor Leefmilieu, is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. - Opleidingsprogramma.
(Beeld niet opgenomen om technische redenen, zie B.St. van 09-05-2017, p. 55602)
Art. N2. Bijlage 2. - Modaliteiten voor de organisatie van basisopleidingen en aanvullende opleidingsactiviteiten
Deel A. - Opstellen van het lesmateriaal 1. Het Instituut stelt voor elk type fytolicentie een syllabus samen die de stof opgenomen in het bijhorende opleidingsprogramma behandelt.
2. De syllabus wordt op een zodanige manier opgesteld dat elke themamodule apart gestudeerd kan worden; de syllabi voor module P3 zijn evenwel opgemaakt als aanvulling op de modules P2. De informatie in de syllabi is helder en begrijpelijk en afgestemd op het doelpubliek van het type fytolicentie in kwestie. De bronnen en alle aanvullende documenten die nuttig zijn om de professionelen goed te informeren, worden duidelijk vermeld.
3. Het Instituut voorziet ook aanvullend didactisch materiaal, zoals slideshows en multimediapresentaties, die de inhoud uit de syllabi op een overzichtelijke en visuele wijze voorstellen.
4. Voorts zal het Instituut de syllabi en al het didactisch materiaal regelmatig actualiseren, in functie van de ontwikkelingen binnen de betreffende materie en in het bijzonder van de wetenschappelijke en technische vooruitgang. Desgevallend licht het de opleidingsinstellingen erover in dat er een nieuwe versie van de syllabi en van het didactisch materiaal beschikbaar is.
5. Het Instituut stelt de syllabi en het bijhorende didactische materiaal vrij ter beschikking op zijn website.
Deel B. - Organisatie van de basisopleidingen 1. De opleidingsinstelling gebruikt uitsluitend de syllabi die het Instituut aanbiedt op zijn website. Die syllabi waarborgen de eenvormigheid van de inhoud van de basisopleidingen erkend door het Brussels Hoofdstedelijk Gewest en mogen niet gewijzigd worden.
2. De opleidingsinstelling mag wel het didactisch materiaal dat het Instituut aanbiedt, aanpassen. Desgevallend licht ze het Instituut in van dat voornemen en legt ze de aangepaste documenten voor.
3. De opleidingsinstelling mag, op uitnodiging van het Instituut, suggereren welke aanpassingen ze eventueel als nodig acht aan de syllabi en aan het didactisch materiaal dat haar ter beschikking is gesteld.
4. De opleidingsinstelling moet zich vergewissen van de aanwezigheid van de deelnemer tijdens de hele opleiding, door herhaaldelijk en op de manier die zij als de meest efficiënte beschouwt, de aanwezigheden op te nemen.
5. De opleidingsinstelling mag de opleidingen P2 "Professioneel gebruik" en P3 "Distributie/Voorlichting" gelijktijdig organiseren voor de gemeenschappelijke modules.
Deel C. - Organisatie van aanvullende opleidingsactiviteiten 1. De opleidingsinstelling maakt schriftelijk lesmateriaal op voor de opleidingsactiviteit die ze inricht. De informatie in de syllabi is helder en begrijpelijk en afgestemd op het doelpubliek van de activiteit. De bronnen en alle aanvullende documenten die nuttig zijn om de professionelen goed te informeren, worden duidelijk vermeld.
2. Bij herhaling van een activiteit met naleving van de erkenningsvoorwaarden, houdt de opleidingsinstelling het schriftelijk lesmateriaal actueel, teneinde rekening te houden met de ontwikkelingen binnen de materie, in het bijzonder met de wetenschappelijke en technische vooruitgang. Desgevallend licht ze het Instituut in van dat voornemen en legt ze de aangepaste documenten voor.
3. De opleidingsinstelling stelt het schriftelijke lesmateriaal ter beschikking van de deelnemers voorafgaand aan en uiterlijk bij het begin van de activiteit. Bijkomend schriftelijk materiaal, zoals verslagen van gesprekken of handelingen van colloquia, kunnen tevens ter beschikking worden gesteld van de deelnemers tot 60 werkdagen na de activiteit.
4. De opleidingsinstelling moet zich vergewissen van de aanwezigheid van de deelnemer tijdens de hele activiteit, door de aanwezigheden op te nemen bij het begin en het einde ervan, op de manier die zij als de meest efficiënte beschouwt.
5. De opleidingsinstelling bezorgt een kopie van het schriftelijke lesmateriaal aan het Instituut, dat het ter beschikking stelt op zijn website.
```

### brussels-phytolicence-training-decree-2017-03-31 p-c8be8a7016bceef5f11026e2 (context by lk-886536e8-1d87-4ceb-ba59-5147768b4eb7, lk-c17e11fe-48b9-4d5b-b170-4d412109012e)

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
Dossiernummer : 2017033118
Naar boven
Naar boven
```

### brussels-phytolicence-training-decree-2017-03-31 p-3728ec2b5358a99326993861 (cited by lk-886536e8-1d87-4ceb-ba59-5147768b4eb7, lk-c17e11fe-48b9-4d5b-b170-4d412109012e)

```text
Titel
2017011564
31 MAART 2017. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende de organisatie van het basisexamen, de basisopleiding en de aanvullende opleiding in het kader van de fytolicentie
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 9 mei 2017
Nummer: 2017011564
bladzijde: 55593
Dossiernummer: 2017-03-31/18
Inwerkingtreding : 19 mei 2017
Deze tekst wijzigt de volgende tekst:
2013031469
```

### brussels-phytolicence-training-decree-2017-03-31 p-db9afd23bcf9039e29eff470 (context by lk-886536e8-1d87-4ceb-ba59-5147768b4eb7, lk-c17e11fe-48b9-4d5b-b170-4d412109012e)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepalingen en definities
```

### brussels-phytolicence-training-decree-2017-03-31 p-8eb81eccb9cea10ef83fe3c7 (context by lk-886536e8-1d87-4ceb-ba59-5147768b4eb7)

```text
Art. 7. Elke opleidingsinstelling met een erkende basisopleiding voor een bepaald type fytolicentie, is gemachtigd om een attest van basisopleiding af te leveren voor hetzelfde type fytolicentie.
De opleidingsinstelling levert het attest af aan de deelnemers die aanwezig waren :
1° tijdens alle lessen indien het gaat om een basisopleiding betreffende fytolicentie P1 "Assistent professioneel gebruik" of NP "Voorlichting/Distributie niet-professionele producten";
2° tijdens minstens 80% van de theorielessen en tijdens alle praktijklessen, indien het gaat om een basisopleiding betreffende fytolicentie P2 "Professioneel gebruik" of P3 "Voorlichting/Distributie".
Het attest van basisopleiding wordt afgeleverd binnen de 20 dagen na voltooiing van de opleiding.
Het attest van basisopleiding is geldig gedurende 3 jaar vanaf de datum van afgifte en laat de houder toe om twee maal het basisexamen af te leggen.
De minister bevoegd voor Leefmilieu bepaalt de vorm en de minimale inhoud van dit attest.
Deel 3. - De aanvullende opleiding
```

### brussels-phytolicence-training-decree-2017-03-31 p-75afc7f5ea0733a8392447ae (cited by lk-886536e8-1d87-4ceb-ba59-5147768b4eb7)

```text
Art. 8. § 1. Een aanvullende opleidingsactiviteit moet aan de volgende voorwaarden beantwoorden :
1° ze wordt georganiseerd in het Brussels Hoofdstedelijk Gewest en voldoet aan de voorwaarden opgenomen in artikel 16 van de ordonnantie van 20 juni 2013;
2° ze streeft naar het beperken van de risico's en de gevolgen van pesticiden op de volksgezondheid en het leefmilieu, door geïntegreerde gewasbescherming en het gebruik van alternatieve benaderingswijzen of -technieken, zoals niet-chemische alternatieven voor pesticiden, aan te moedigen;
3° ze heeft de vorm van een cursus, een opleiding, een uiteenzetting, een conferentie, een colloquium, een symposium of een stage. Gelden niet als activiteit : werkvergaderingen, algemene vergaderingen, gespreks- en studiegroepen, commerciële salons en beurzen;
4° ze duurt minstens 3 duur. Een activiteit die langer dan een volledige dag in beslag neemt, zoals een colloquium, een congres of een stage, moet onderzocht worden op de mogelijkheid om ze te beschouwen als een enkele activiteit dan wel als meerdere afzonderlijke activiteiten;
5° ze past binnen een of meerdere onderwerpen van de modules waarvan sprake in artikel 5, § 1 van voorliggend besluit en betreft, verdiept of vervolledigt het opleidingsprogramma opgenomen in bijlage I voor dezelfde onderwerpen;
6° ze voldoet, wat de voorziening, de lesgevers, de sprekers en de opleidingsinstellingen betreft, aan de voorwaarden opgenomen in artikel 6, § 1, 3° tot 5° van voorliggend besluit;
7° ze valt onder de verantwoordelijkheid van een pedagogisch coördinator;
8° ze verloopt volgens de bepalingen opgenomen in bijlage II, deel C, die de minister bevoegd voor Leefmilieu kan actualiseren.
§ 2. Een opleidingsinstelling mag een aanvullende opleidingsactiviteit inrichten voor een of meerdere types fytolicenties, op voorwaarde dat die activiteit erkend wordt volgens de procedure beschreven in artikelen 10 tot 12 van voorliggend besluit.
Elke module van een basisopleiding kan ook erkend worden als een aanvullende opleidingsactiviteit indien aan de voorwaarden uit paragraaf 1 van dit artikel is voldaan.
Het Instituut mag aanvullende opleidingen inrichten, voor een of meerdere types fytolicenties, mits naleving van de voorwaarden waarvan sprake in paragraaf 1 van dit artikel.
```

### brussels-phytolicence-training-decree-2017-03-31 p-7b942d8ef2f499bf175b2c02 (context by lk-886536e8-1d87-4ceb-ba59-5147768b4eb7)

```text
Art. 9. § 1. Elke opleidingsinstelling die een erkende aanvullende opleidingsactiviteit aanbiedt voor een bepaald type fytolicentie, is gemachtigd om een attest van aanvullende opleiding af te leveren voor hetzelfde type fytolicentie.
De opleidingsinstelling levert het genoemde attest af aan het einde van de activiteit, op voorwaarde dat de deelnemer ze volledig heeft bijgewoond, binnen de 20 werkdagen na het einde van de opleidingsactiviteit.
De minister bevoegd voor Leefmilieu bepaalt de vorm en de minimale inhoud van dit attest.
§ 2. Indien een module van de basisopleiding ook erkend wordt als aanvullende opleidingsactiviteit in toepassing van artikel 8, § 2, tweede lid van voorliggend besluit, dan zal er geen attest van aanvullende opleiding worden afgeleverd aan de personen die de genoemde module gevolgd hebben in het kader van hun basisopleiding.
§ 3. Onverminderd de bepalingen uit § 1 van dit artikel, levert elke opleidingsinstelling met een erkende aanvullende opleidingsactiviteit die dieper ingaat op de toepasbare wetgeving binnen het Brussels Hoofdstedelijk Gewest betreffende het gebruik en de vermindering van pesticiden (module waarvan sprake in artikel 5, § 1, 1° van voorliggend besluit), een attest af van goede kennis van de Brusselse wetgeving, en dit binnen de 20 werkdagen na het einde van de opleidingsactiviteit.
De minister bevoegd voor Leefmilieu bepaalt de vorm en de minimale inhoud van dit attest.
Deel 4. - Erkenning
```

### brussels-pesticides-ordinance-2013-06-20 p-00b2259bb0e695f92572d6c4 (cited by lk-b732cdf1-5d71-4ab1-ad75-2731b24f7e0f, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Art. 11. Voor elk gebruik van pesticiden toegestaan conform de artikelen 6, § 2, en 9, § 1, moet de beheerder van het behandelde gebied, ten minste drie jaar lang, een register bijhouden van de pesticiden die hij gebruikt, met vermelding van de naam van het pesticide, de datum van gebruik, de gebruikte dosis, het gebied en het gewas waarvoor het pesticide werd gebruikt, conform artikel 67 van verordening nr. 1107/2009/EG.
Afdeling 4. - Algemene bepaling
```

### brussels-pesticides-ordinance-2013-06-20 p-4cdd161b90bdf70b8a012acb (context by lk-b732cdf1-5d71-4ab1-ad75-2731b24f7e0f)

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
Dossiernummer : 2013062002
Naar boven
Naar boven
```

### brussels-pesticides-ordinance-2013-06-20 p-385ff5f152cb361659184870 (cited by lk-b732cdf1-5d71-4ab1-ad75-2731b24f7e0f)

```text
Titel
2013031469
20 JUNI 2013. - Ordonnantie betreffende een pesticidegebruik dat verenigbaar is met de duurzame ontwikkeling van het Brussels Hoofdstedelijk Gewest(NOTA : Raadpleging van vroegere versies vanaf 21-06-2013 en tekstbijwerking tot 18-06-2014)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 21 juni 2013
Nummer: 2013031469
bladzijde: 40062
Dossiernummer: 2013-06-20/02
Inwerkingtreding : 21 juni 2013
Deze tekst heeft de volgende teksten gewijzigd:
2004031163 1973C71207 1999031155
1 gearchiveerde versie
17 uitvoeringbesluiten
```

### brussels-pesticides-ordinance-2013-06-20 p-3500fa6254da5b6a1d55161d (context by lk-b732cdf1-5d71-4ab1-ad75-2731b24f7e0f)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
```

### brussels-pesticides-ordinance-2013-06-20 p-143011d593a70e980a6778ec (context by lk-b732cdf1-5d71-4ab1-ad75-2731b24f7e0f)

```text
Art. 25. De Regering is bevoegd om de technische verwijzingen naar symbolen, risicozinnen en werkzame stoffen van pesticiden vermeld in de artikelen 6 en 9 van deze ordonnantie aan te passen, alsook de bijlagen bij deze ordonnantie, om te voldoen aan de wijzigingen aangebracht aan Richtlijn 2009/128/EG en andere Europese teksten betreffende pesticiden en aan de wijzigingen aangebracht aan het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik, aan het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan en aan de andere teksten inzake pesticiden aangenomen door de federale wetgever.
```

### brussels-pesticides-ordinance-2013-06-20 p-4299080add5173e6187c5818 (cited by lk-b732cdf1-5d71-4ab1-ad75-2731b24f7e0f)

```text
Art. 26.Deze ordonnantie treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van de artikelen 7 en 13 tot en met 16.
```

### brussels-pesticides-ordinance-2013-06-20 p-3ced0e3f30a1d7375d8e15a5 (context by lk-b732cdf1-5d71-4ab1-ad75-2731b24f7e0f)

```text
Artikel 7 treedt in werking op de datum die door de Regering wordt vastgelegd en ten laatste op 1 maart 2014.
De artikelen 13 tot en met 16 van de ordonnantie treden in werking op de datum die wordt vastgelegd door de Regering, die voor de toepassing van deze bepalingen een overgangsregeling kan vastleggen.
(NOTA : Inwerkingtreding van artikelen 13 tot 16 vastgesteld op 19-05-2017 door BESL 2017-03-31/18, art. 20)
BIJLAGEN.
Art. N1. Bijlage 1. - Algemene beginselen van geïntegreerde gewasbescherming
1. De voorkoming en/of vernietiging van schadelijke organismen moet worden verwezenlijkt of in de hand gewerkt onder meer en met name door :
- gewasrotatie;
- gebruik van adequate teelttechnieken (bijvoorbeeld vals-zaaibedtechniek, zaaitijd en -dichtheid, onderzaaien, conserverende bodembewerking, snoeien en direct inzaaien);
- gebruik, waar passend, van resistente/tolerante cultivars en standaard-/gecertificeerd zaai- en plantgoed;
- gebruik van evenwichtige bemesting, kalkbemesting en irrigatie-/drainagepraktijken;
- het voorkomen van de verspreiding van schadelijke organismen door middel van hygiënemaatregelen (bijvoorbeeld door een regelmatige reiniging van machines en apparatuur);
- bescherming en bevordering van belangrijke nuttige organismen, bijvoorbeeld door adequate beheersmaatregelen of het gebruik van ecologische infrastructuur in en buiten de productiegebieden.
2. Schadelijke organismen moeten worden gemonitord met passende methoden en instrumenten, indien beschikbaar. Tot deze instrumenten behoren, waar mogelijk, veldobservaties en wetenschappelijk verantwoorde waarschuwings-, voorspellings- en vroegdiagnosesystemen, alsmede het ter harte nemen van advies van gekwalificeerde beroepsadviseurs.
3. Op grond van de resultaten van de monitoring moet de professionele gebruiker besluiten of en wanneer hij beheersmaatregelen treft. Strenge en wetenschappelijk verantwoorde drempelwaarden zijn essentiële componenten bij de besluitvorming. Waar mogelijk, moet vóór de behandeling van schadelijke organismen rekening worden gehouden met voor de regio, specifieke gebieden, gewassen en bijzondere klimatologische omstandigheden vastgestelde drempelwaarden.
4. Duurzame biologische, fysische, en andere niet-chemische methoden verdienen de voorkeur boven chemische methoden indien hiermee de schadelijke organismen op bevredigende wijze worden bestreden.
5. De gebruikte pesticiden moeten zo doelgericht mogelijk zijn en zo min mogelijk neveneffecten hebben voor de menselijke gezondheid, niet-doelwitorganismen en het milieu.
6. De professionele gebruiker moet het gebruik van pesticiden en andere vormen van ingrijpen beperken tot een noodzakelijk niveau, bijvoorbeeld door kleinere doses, een lagere toepassingsfrequentie of gedeeltelijke toepassingen, op grond van de overweging dat het risico voor de gewassen aanvaardbaar is en de pesticiden de kans op resistentie van de populaties schadelijke organismen niet verhogen.
7. Wanneer het risico op resistentie tegen een beheersmaatregel bekend is en wanneer het niveau van schadelijke organismen dusdanig is dat meerdere toepassingen van pesticiden op de gewassen noodzakelijk zijn, moeten de beschikbare strategieën ter voorkoming van resistentie worden uitgevoerd om de werking van de producten te behouden. Dit kan het gebruik van diverse pesticiden met verschillende werking inhouden.
8. Op basis van de registers over het gebruik van pesticiden en van de monitoring van schadelijke organismen moet de professionele gebruiker zich een oordeel vormen over het succes van de toegepaste beheersmaatregelen.
Art. N2. Bijlage 2. - Opleidingsonderwerpen als bedoeld in de artikelen 13 tot en met 16
```

### brussels-pesticides-ordinance-2013-06-20 p-94f415f804cd415240b43158 (cited by lk-c17e11fe-48b9-4d5b-b170-4d412109012e, lk-e6d526cd-80f7-4974-9f89-6aaf8ee10075)

```text
Art. 2. Deze ordonnantie is van toepassing op pesticiden die gewasbeschermingsmiddelen zijn in de zin van artikel 3, 4°, a).
```

### brussels-pesticides-ordinance-2013-06-20 p-bf2dd94b6642619e7a4bf07d (cited by lk-c17e11fe-48b9-4d5b-b170-4d412109012e, lk-e6d526cd-80f7-4974-9f89-6aaf8ee10075)

```text
Art. 3. Voor de toepassing van deze ordonnantie wordt verstaan onder :
1° " verordening nr. 1107/2009/EG " : verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
2° " Regering " : de Brusselse Hoofdstedelijke Regering;
3° " Instituut " : het Brussels Instituut voor Milieubeheer;
4° " pesticiden " :
a) de gewasbeschermingsmiddelen gedefinieerd in 5° van dit artikel;
b) de biociden gedefinieerd in 6° van dit artikel;
5° " gewasbeschermingsmiddelen " : de gewasbeschermingsmiddelen in de zin van verordening nr. 1107/2009/EG, namelijk : de middelen, in de vorm waarin ze aan de gebruiker geleverd worden, die geheel of gedeeltelijk bestaan uit werkzame stoffen, beschermstoffen of synergisten, en die bestemd zijn voor een van de volgende toepassingen :
a) de bescherming van planten of plantaardige producten tegen alle schadelijke organismen of het verhinderen van de werking van dergelijke organismen, tenzij deze middelen worden beschouwd als middelen die vooral om hygiënische redenen worden gebruikt veeleer dan ter bescherming van planten of plantaardige producten;
b) het beïnvloeden van de levensprocessen van planten, zoals het beïnvloeden van hun groei, voor zover het niet gaat om nutritieve stoffen;
c) de bewaring van plantaardige producten, voor zover die stoffen of middelen niet onder bijzondere communautaire bepalingen inzake bewaarmiddelen vallen;
d) de vernietiging van ongewenste planten of delen van planten, met uitzondering van algen tenzij de producten op de bodem of in water worden gebruikt ter bescherming van planten;
e) de beperking of voorkoming van de ongewenste groei van planten, met uitzondering van algen tenzij de producten op de bodem of in water worden gebruikt ter bescherming van planten;
6° " biociden " : de biociden zoals gedefinieerd in Richtlijn 98/8/EG van het Europees Parlement en de Raad van 16 februari 1998 betreffende het op de markt brengen van biociden, namelijk : werkzame stoffen en preparaten die, in de vorm waarin ze aan de gebruiker worden geleverd, een of meer werkzame stoffen bevatten en bestemd zijn om een schadelijk organisme te vernietigen, af te schrikken, onschadelijk te maken, de effecten daarvan te voorkomen of het op andere wijze langs chemische of biologische weg te bestrijden;
7° " pesticiden voor professioneel gebruik " : pesticiden goedgekeurd voor professioneel gebruik;
8° " pesticiden voor niet-professioneel gebruik " : pesticiden goedgekeurd voor amateurgebruik;
9° " professioneel gebruiker " : iedereen die pesticiden gebruikt bij de uitoefening van zijn beroepsactiviteit, en onder anderen de operatoren, technici, werkgevers en zelfstandigen en hun respectieve onderaannemers, zowel in de landbouwsector als in andere sectoren. De beheerders van openbare ruimten worden als professionele gebruikers beschouwd;
10° " niet-professioneel gebruiker " : iedereen die pesticiden gebruikt maar niet onder de definitie van 9° valt;
11° " distributeur " : iedere natuurlijke persoon of rechtspersoon die een pesticide op de markt brengt, onder anderen groothandelaars, kleinhandelaars, verkopers en leveranciers;
12° " voorlichter " : iedereen die voldoende kennis heeft verworven en advies verstrekt over de plaagbestrijding en het gebruik van pesticiden in alle veiligheid, ofwel in hoofde van zijn beroep, ofwel in het kader van een commerciële dienstverlening, onder anderen zelfstandige private adviesdiensten en openbare adviesdiensten, commerciële medewerkers, producenten van levensmiddelen en kleinhandelaars, indien van toepassing;
```

### brussels-pesticides-ordinance-2013-06-20 p-0a1f19539edb0305a8de14f4 (cited by lk-c17e11fe-48b9-4d5b-b170-4d412109012e, lk-e6d526cd-80f7-4974-9f89-6aaf8ee10075)

```text
13° " beheerders van openbare ruimten " : elke overheidsdienst belast met het onderhoud en de bescherming van planten die zich in de openbare ruimten bevinden of elke natuurlijke of rechtspersoon die dergelijke diensten uitvoert voor rekening van overheidsdiensten;
14° " openbare ruimten " :
a) de parken en plantsoenen;
b) de goederen bedoeld in artikel 1 van de wet van 19 december 1854 houdende het Boswetboek, en dit ongeacht hun oppervlakte;
c) de wegranden, bermen en andere terreinen van het openbaar domein die deel uitmaken van de weg of erbij horen, autosnelwegen, spoorwegen, tramsporen en busbanen inbegrepen;
d) de oevers van waterlopen, vijvers, moerassen of alle andere wateren die tot het openbaar domein behoren;
e) de terreinen die al dan niet tot het openbaar domein behoren waarvan een overheid eigenaar, vruchtgebruiker, pachter, opstalhouder of huurder is en die voor openbaar nut worden gebruikt of horen bij een gebouw dat voor openbaar nut wordt gebruikt, met uitzondering van boomkwekerijen en tuinbouwinstallaties die uitsluitend voor openbare diensten zijn bestemd, de instellingen gelegen in het openbaar domein en die productie, onderzoek en onderwijs in land- en tuinbouw tot doel hebben, net als de plaatsen en gebouwen opgesomd in bijlage IV bij deze ordonnantie;
15° " plan voor het gebruik van pesticiden in openbare ruimten " : een programma uitgewerkt door een beheerder van openbare ruimten die pesticiden wenst te gebruiken conform de bepalingen van deze ordonnantie;
16° " gewasbedreigende organismen " : organismen die schadelijk zijn voor de planten en culturen en bestreden worden met pesticiden;
17° " geïntegreerde gewasbescherming " : de zorgvuldige afweging van alle beschikbare gewasbeschermingsmethoden, gevolgd door de integratie van passende maatregelen die de ontwikkeling van populaties van schadelijke organismen tegengaan, het gebruik van gewasbeschermingsmiddelen en andere vormen van interventie tot economisch en ecologisch verantwoorde niveaus beperkt houden en het risico voor de gezondheid van de mens en voor het milieu tot een minimum beperken. Bij de geïntegreerde gewasbescherming ligt de nadruk op de groei van gezonde gewassen, waarbij de landbouwecosystemen zo weinig mogelijk worden verstoord en natuurlijke plaagbestrijding wordt aangemoedigd;
18° " niet-chemische alternatieve methoden " : alle methoden die een alternatief vormen voor chemische pesticiden voor gewasbescherming en plaagbestrijding, zoals onder meer fysische, mechanische of biologische bestrijdingsmethoden en elke preventiemethode die het gebruik van chemische pesticiden overbodig maken;
19° " invasieve soorten " : de soorten gedefinieerd in artikel 3, 45° van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
20° " apparatuur voor de toepassing van pesticiden " : apparaat dat specifiek is bestemd voor de toepassing van pesticiden, inclusief hulpstukken die essentieel zijn voor de doeltreffende werking daarvan, zoals spuitdoppen, manometers, filters, zeven en toebehoren voor het schoonmaken van tanks;
21° " bufferzone " : een zone met passende afmetingen waarin de opslag en toepassing van gewasbeschermingsmiddelen verboden is;
22° " onverbouwbare terreinen met bedekking " : oppervlakken bedekt met tegels, beton, gestabiliseerd zand, dolomiet, grind of ballast, zoals onder meer trottoirs, pleinen, bermen, spoorwegen, wegen;
23° " mulle terreinen die permanent onverbouwd blijven " : mulle oppervlakken die niet voor de landbouw bestemd zijn en die niet ingezaaid of beplant worden op korte termijn, dit is gedurende een periode van 6 tot 12 maanden;
24° de termen " oppervlaktewater " en " grondwater " hebben dezelfde betekenis als in de ordonnantie van 20 oktober 2006 tot opstelling van een kader voor het waterbeleid;
25° " kwetsbare groepen " : de personen gedefinieerd in artikel 3, 14) van verordening nr. 1107/2009/EG, namelijk : personen die specifieke aandacht behoeven als het gaat om de beoordeling van acute en chronische gevolgen van gewasbeschermingsmiddelen voor de gezondheid. Maken deel uit van deze groepen : zwangere en zogende vrouwen, ongeboren kinderen, zuigelingen en kinderen, senioren en werknemers en inwoners die sterk aan pesticiden blootgesteld worden op lange termijn;
26° " fytolicentie " : een certificaat uitgereikt door de federale autoriteit voor professioneel gebruik of distributie van of voorlichting over pesticiden, conform het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen;
27° " risico-indicatoren " : het resultaat van een berekeningsmethode gebruikt om na te gaan welke risico's pesticiden vertegenwoordigen voor de gezondheid van de mens en/of het leefmilieu.
```

### brussels-pesticides-ordinance-2013-06-20 p-25e3f72f67a680327647333f (context by lk-c17e11fe-48b9-4d5b-b170-4d412109012e, lk-e6d526cd-80f7-4974-9f89-6aaf8ee10075)

```text
HOOFDSTUK 2. - Gewestelijk reductieprogramma voor pesticiden
```

### brussels-pesticides-ordinance-2013-06-20 p-9df7df5c1615dade78606365 (context by lk-c17e11fe-48b9-4d5b-b170-4d412109012e, lk-e6d526cd-80f7-4974-9f89-6aaf8ee10075)

```text
Artikel 1. Deze ordonnantie regelt een materie bedoeld in artikel 39 van de Grondwet en is de omzetting van Richtlijn 2009/128/EG van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van een kader voor communautaire actie ter verwezenlijking van een duurzaam gebruik van pesticiden.
Deze ordonnantie beoogt de risico's en de effecten van het gebruik van pesticiden voor de menselijke gezondheid en het milieu te verminderen, met name door het gebruik van de gevaarlijkste pesticiden te verbieden, door erop toe te zien dat het gebruik van pesticiden gebeurt zonder aantasting van de menselijke gezondheid en het milieu, en door het gebruik van geïntegreerde gewasbescherming en alternatieve benaderingswijzen of technieken, zoals niet-chemische alternatieven voor pesticiden, aan te moedigen.
De Regering mag de pesticiden bepalen waarvan het gebruik is verboden vanwege de risico's die ze inhouden voor de menselijke gezondheid of voor het leefmilieu.
```

### brussels-pesticides-ordinance-2013-06-20 p-fda1fd6b42cd36682f3d954f (context by lk-e6d526cd-80f7-4974-9f89-6aaf8ee10075)

```text
Art. 5. § 1. De Regering legt het gewestelijk reductieprogramma voor pesticiden vast en publiceert het in het Belgisch Staatsblad.
§ 2. De Regering herbekijkt het gewestelijk reductieprogramma om de vijf jaar. De wijzigingen aangebracht aan het gewestelijk reductieprogramma worden in het Belgisch Staatsblad gepubliceerd.
§ 3. De bepalingen met betrekking tot de procedure van het openbaar onderzoek zoals vermeld in de ordonnantie van 18 maart 2004 betreffende de milieueffectenbeoordeling van bepaalde plannen en programma's zijn van toepassing bij de aanneming en herziening van het gewestelijk reductieprogramma.
Samen met het openbaar onderzoek legt de Regering het ontwerpprogramma ter advies voor aan de instanties die zij aanduidt.
De adviezen worden binnen de dertig dagen na het verzoek van het Instituut meegedeeld. Het ontbreken van een advies staat gelijk met een gunstig advies. Minstens de helft van de termijn van dertig dagen valt buiten de schoolvakantieperiodes.
HOOFDSTUK 3. - Principes van toepassing op het gebruik van pesticiden
Afdeling 1. - In openbare ruimten
```

### brussels-pesticides-ordinance-2013-06-20 p-a6209e93d625d5422b09899d (cited by lk-e6d526cd-80f7-4974-9f89-6aaf8ee10075)

```text
Art. 6. § 1. Het is verboden om pesticiden te gebruiken in openbare ruimten.
De beheerder van openbare ruimten dient andere technieken te gebruiken dan pesticiden.
§ 2. In afwijking op paragraaf 1, en zonder afbreuk te doen aan de bijzondere verbodsbepalingen die vastgelegd zijn in artikel 8, is het gebruik van pesticiden toegestaan tot uiterlijk 31 december 2018, mits de volgende voorwaarden in acht genomen worden :
1° uiterlijk 31 december 2014 de opstelling van een plan betreffende het gebruik van pesticiden in openbare ruimten. Het plan geeft een opsomming van de maatregelen vereist om een progressieve vermindering van het gebruik van pesticiden in openbare ruimten in de praktijk te brengen tot uiterlijk 31 december 2018. Het plan beschrijft ook de overwogen maatregelen om het verbod op het gebruik van pesticiden in openbare ruimten na te leven uiterlijk 1 januari 2019, onder voorbehoud van de afwijkingen die bepaald zijn in artikel 9 van deze ordonnantie. De minimale inhoud van het plan en de procedure voor de aanvraag van een afwijking worden door de Regering vastgelegd;
2° de naleving van de beginselen van geïntegreerde gewasbescherming bedoeld in bijlage I;
3° het gebruik van pesticiden blijft beperkt tot de volgende toepassingen :
a) de bescherming en de verzorging, d.m.v. plaatselijke behandeling, van sierplanten;
b) het onderhoud van terreinen met een andere bedekking dan een plantenbedekking die niet verbonden zijn met een regenwaterverzamelleiding en niet grenzen aan oppervlaktewater of waterpartijen (vijver, poel, gracht, afwateringskanaal,...);
4° het gebruik van pesticiden die niet ingedeeld zijn bij de classificaties " giftig of zeer giftig " (symbool T of T+) ", " corrosief (symbool C) " en/of " schadelijk, irriterend en/of sensibiliserend (symbool X) " zoals gedefinieerd in het koninklijk besluit van 24 mei 1982 houdende reglementering van het in de handel brengen van stoffen die gevaarlijk kunnen zijn voor de mens of voor zijn leefmilieu en het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan of geen pictogram(men) SGH05 tot en met SGH08 dragen zoals opgelegd door de verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van verordening (EG) nr. 1907/2006.
Zijn er geen efficiënte producten op de markt anders dan deze bedoeld in lid 1, dan mogen de insecticiden gebruikt conform paragraaf 2, 3°, a) en b) voor de bescherming van sierplanten toch tot de classificatie " schadelijk of irriterend (symbool X) " behoren zoals gedefinieerd in het koninklijk besluit van 24 mei 1982 houdende reglementering van het in de handel brengen van stoffen die gevaarlijk kunnen zijn voor de mens of voor zijn leefmilieu en het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan of een of meer pictogrammen SGH05 of SG07 dragen zoals opgelegd in verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van verordening (EG) nr. 1907/2006;
5° de verpakking of het etiket van de gebruikte pesticiden bevat geen :
a) verwijzing naar een van de risicozinnen bedoeld in bijlage III, deel A van deze ordonnantie;
b) verwijzing naar een van de risicozinnen bedoeld in bijlage III, deel B van deze ordonnantie, geen vermelding " Niet gebruiken in de omgeving van waterpartijen en waterlopen " noch het symbool N (of SGH09) " gevaarlijk voor het leefmilieu ", tenzij het product :
i) een insecticide is dat conform § 2, 3°, a) en b), gebruikt wordt voor de bescherming van sierplanten;
ii) een herbicide is dat conform § 2, 3°, b), gebruikt wordt voor het onderhoud van terreinen met een andere bedekking dan een plantenbedekking;
6° de aanstelling door de beheerder van openbare ruimten van ten minste één natuurlijke persoon verantwoordelijk voor de aankopen, het beheer van het pesticidelokaal, het toepassingsmateriaal en voor de ontwikkeling van alternatieven voor pesticiden die minstens beschikt over een fytolicentie type P2 (Professioneel gebruik) conform het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen.
§ 3. De Regering mag de gebruiksvoorwaarden bedoeld in paragraaf 2 aanvullen.
Afdeling 2. - In kwetsbare gebieden met een verhoogd risico
```

### brussels-pesticides-ordinance-2013-06-20 p-38f9e4b2d42d8eac05223ce0 (context by lk-e6d526cd-80f7-4974-9f89-6aaf8ee10075, lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7)

```text
Art. 7. § 1. Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel A, van deze ordonnantie en op minder dan 50 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen.
Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel B, van deze ordonnantie en op minder dan 10 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen.
Het gebruik van pesticiden is verboden op minder dan 50 meter van onthaal- of verblijfsgebouwen van kwetsbare groepen gelegen in een van de inrichtingen vermeld in bijlage IV, deel C, van deze ordonnantie zonder dat dit verbod van toepassing is over de perceelgrens heen.
§ 2. De eigenaar en/of beheerder van de ruimten en gebouwen bedoeld in bijlage IV treffen de geschikte maatregelen opdat de pesticiden die zij gebruiken niet kunnen verwaaien en deze plaatsen en gebouwen bereiken.
De Regering mag de geschikte maatregelen bepalen om de in het vorige lid bedoelde verwaaiing tegen te gaan.
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-7d015c0d07c0bb178c489deb (context by lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b)

```text
Tekst
HOOFDSTUK 1. - Algemene bepalingen
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-76b52eb2522bfce55221e04d (cited by lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b)

```text
Artikel 1. Voor de toepassing van dit besluit wordt verstaan onder:
1° Bevoegd bestuur: hetzij het bestuur dat bevoegd is voor Stadsvernieuwing, hetzij het bestuur dat bevoegd is voor Energie, afhankelijk van het type aanvrager en van het type premie zoals bepaald door de bevoegde Minister(s);
2° Sociaal verhuurkantoor (SVK): vereniging zoals bedoeld in de artikelen 120 en volgende van de Brusselse Huisvestingscode. Onder deze definitie vallen ook de Sociale verhuurkantoren voor studenten (SVKS);
3° Vereniging van mede-eigenaars: vereniging, bedoeld in artikel 3.86 van boek 3 van het burgerlijk wetboek, dit wil zeggen de rechtspersoonlijkheid die een geheel van gedwongen mede-eigenaars kan aannemen voor het beheer van het gebouw;
4° Attest van de aannemer: het attest opgemaakt door de aannemer zoals bepaald in 7°, waarvan een model door het bevoegd bestuur ter beschikking wordt gesteld, dat strekt tot de vervollediging van de informatie in de factuur zoals gedefinieerd in 9° en dat volgende inlichtingen bevat: de beschrijving van de technieken, van de methodes en van de gebruikte producten, evenals hun hoeveelheid en - per vertrek of per m2 - de details over de verschillende uitgevoerde werken;
5° Gedwongen mede-eigenaars: mede-eigenaars, bedoeld in artikel 3.78 van boek 3 van het burgerlijk wetboek, dit wil zeggen alle personen die een kavel van een gebouw bezitten bestaande uit een privaat deel en een aandeel in het gemeenschappelijke deel van dit gebouw, geregeld door een basisakte en een reglement van mede-eigendom;
6° Toevallige en vrijwillige mede-eigenaars: de mede-eigenaars bedoeld door de ondertitels 1 en 2 van Titel 4 van boek 3 van het burgerlijk wetboek, dit wil zeggen alle personen een gebouw in onverdeelde eigendom bezitten;
7° Aannemer: de aannemer die, uiterlijk op het ogenblik van de uitvoering van de werken, ingeschreven is in het register van de Kuispuntbank voor Ondernemingen, btw-plichtig is, die met de aanvrager van de premie, die als bouwheer optreedt, een aannemingsovereenkomst sluit en gereglementeerde toegang tot het beroep heeft voor de werken die voor de premie in aanmerking komen;
8° Staat van de eigendom: de inlichtingen over de eigendomstitel van het goed bedoeld door de premieaanvraag, afgegeven conform artikel 144 van het wetboek der successierechten door de bevoegde bureaus van de Algemene Administratie van de Patrimoniumdocumentatie in wiens rechtsgebied het goed is gelegen of, indien de akte dateert van minder dan 6 maanden voor de indiening van de aanvraag, een attest van de notaris die deze akte heeft opgesteld;
9° Factuur: de gedetailleerde factuur op naam van de aanvrager of, indien de aanvraag werken betreft die een of meerdere gemeenschappelijke delen betreffen, op naam van de vereniging van mede-eigenaars, opgemaakt door een aannemer zoals beschreven in 7°, met vermelding van het adres van de werf en van:
- de datum van de factuur,
- het factuurnummer,
- de naam van de aannemer of de maatschappelijke naam van zijn bedrijf, evenals de vorm ervan,
- zijn btw- en ondernemingsnummer,
- zijn rekeningnummer,
- zijn adres,
- de nauwkeurige beschrijving (hoeveelheid en soort) van de benodigdheden, van de geleverde goederen of van de gepresteerde diensten,
- de eenheidsprijs exclusief btw in euro, evenals de eventuele kortingen voor contante betaling, reducties, prijsverminderingen, restituties en de transportkosten,
- het btw-tarief, toegepast op elke maatstaf van heffing,
- het verschuldigde btw-bedrag,
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-cdf145c3b50c9513fd2d00ef (cited by lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b)

```text
- de totaalprijs,
- de datum van levering of prestatie;
10° Woning of voor huisvesting bestemd gebouw: het huis, het appartement het gebouw of het deel van een gebouw, gelegen in het Brussels Hoofdstedelijk Gewest, gebouwd minstens tien jaar voor het jaar van de indiening van de premieaanvraag, na werken en in hoofdorde bestemd als hoofdverblijfplaats van een of meerdere personen. In het kader van een goed dat gedwongen mede-eigenaars toebehoort, dient het gebouw voor 80 % als woning te zijn bestemd;
11° Gezin: het gezin zoals bepaald in artikel 2, § 1, 6°, van de Brusselse Huisvestingscode;
12° Minister: de minister die bevoegd is voor Stadsvernieuwing;
13° Personen ten laste: de personen ten laste in de zin van artikel 136 van het wetboek van inkomstenbelastingen 1992 gedurende het jaar bedoeld in 16°, derde lid, van dit artikel;
13° bis: Erkende gehandicapte persoon: de persoon erkend als gehandicapte overeenkomstig artikel 135, eerste lid, van het Wetboek van de Inkomstenbelastingen. Bovendien wordt de persoon die voor meer dan 66 % als gehandicapte door de Federale Overheidsdienst Sociale Zekerheid op basis van feiten opgetreden na de leeftijd van 65 jaar erkend is, als erkende gehandicapte persoon beschouwd;
14° Premie: het financiële voordeel dat overeenkomt met een deel van de aankoopprijs van een voorziening of van een studie, of van de kostprijs van een investering of een prestatie van diensten, met als doel renovatie- of gevelverfraaiingswerken uit te voeren of werken ter bevordering van rationeel energieverbruik, van de energieprestatie en van de luchtkwaliteit van een of meerdere gebouwen, het gebruik van hernieuwbare energiebronnen, inclusief de bevordering van het respect voor het milieu bij de keuze van technieken en materialen;
15° Eigenaar: houder van een zakelijk eigendomsrecht op een woning;
16° Inkomen: de som van de globaal belastbare inkomens van het gezin.
Worden eveneens in aanmerking genomen: de inkomsten van de personen, bedoeld in artikel 4 van het wetboek van inkomstenbelastingen van 1992, die niet aan de personenbelasting zijn onderworpen.
De inkomsten die in aanmerking worden genomen, zijn die welke worden vermeld op het laatst beschikbare aanslagbiljet, per persoon die in het vorige lid wordt bedoeld, op het ogenblik van de indiening van de aanvraag, of, bij het ontbreken van een dergelijk aanslagbiljet of in geval van een aanslagbiljet waaruit de reële inkomsten niet blijken, op een equivalent fiscaal attest;
17° Huisvestingsmaatschappij: hetzij de openbare vastgoedmaatschappij erkend door de Brusselse Gewestelijke Huisvestingsmaatschappij, hetzij het Woningfonds van het Brussels Hoofdstedelijk Gewest;
18° Syndicus: verantwoordelijke voor het dagelijks beheer van de mede-eigendom, aangeduid conform artikel 3.89 van boek 3 van het burgerlijk wetboek;
19° Gevelverfraaiingswerken: de werken, opgenomen in de lijst die de Minister samenstelt op grond van artikel 6 van dit besluit, meer bepaald werken om het goed in zijn oorspronkelijke staat te herstellen, de renovatie of de opwaardering van het geheel van de gevels, met betrekking tot een woning of een gebouw dat voor huisvesting is bestemd, dat:
a) hetzij vanaf de openbare ruimte zichtbaar is;
b) hetzij maximum twaalf meter inspringt ten opzichte van de grens tussen het private terrein en de openbare weg;
c) en dat, in beide gevallen, mandelig is.
20° Renovatiewerken: de werken, opgenomen in de lijst die de minister samenstelt op grond van artikel 6 van dit besluit. Het betreft meer bepaald volgende werken:
- de werken betreffende de bouwfysische toestand van de woning of van het voor huisvesting bestemde gebouw en die bijdragen tot het voldoen aan de minimumvoorwaarden op het vlak van gezondheid en veiligheid, overeenkomstig het besluit van de Brusselse Hoofdstedelijke Regering van 4 september 2003 tot bepaling van de elementaire verplichtingen inzake veiligheid, gezondheid en uitrusting van de woningen;
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-4b7c312e6ac4afeb086f5092 (context by lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b)

```text
- de werken met als doel de woning of het voor huisvesting bestemde gebouw aan te passen aan de normen bepaald in de gewestelijke stedenbouwkundige verordening;
- de werken met betrekking tot het betrekken van de woning of van het voor huisvesting bestemde gebouw en die de kwaliteitsverbetering ervan nastreven, met inbegrip van deze die beogen een oorspronkelijke toestand weg te werken die de kwaliteit van de woning of van het voor huisvesting bestemde gebouw aanzienlijk bezwaart;
- de energiebesparingswerken met betrekking tot een woning of een voor huisvesting bestemd gebouw;
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-37e29f8f508b711580483ee2 (context by lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b, lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 12. § 1. Op straffe van niet-ontvankelijkheid dient de aanvraag te worden ingediend:
- door middel van het behoorlijk ingevulde formulier, dat op het gewestelijke onlineportaal beschikbaar is;
- vergezeld van een volledig dossier, conform artikel 13 van dit besluit;
- bij het bevoegde bestuur;
- binnen de twaalf maanden na de factuurdatum die de eindafrekening bevat van de in aanmerking komende werken die door de aannemer werden uitgevoerd.
§ 2. Het formulier dat op het gewestelijke onlineportaal beschikbaar is, vraagt de gegevens die noodzakelijk zijn voor de behandeling van de aanvragen die op grond van dit besluit worden ingediend, met name:
- De gegevens over de aanvrager, de samenstelling van zijn gezin en zijn inkomen;
- Het adres van het betreffende goed;
- Gegevens met betrekking tot de woning of het voor huisvesting bestemde gebouw;
- De bewoning van het goed;
- Het bestaan van een lening bij het Woningfonds van het Brussels Hoofdstedelijk Gewest;
- De beschrijving van de uitgevoerde werken;
- De toelatingen van de (mede-)eigenaars zoals deze in het kader van artikel 13 worden gevraagd.
§ 3. Het formulier stelt bovendien dat de aanvrager er door de indiening van zijn aanvraag mee instemt om in het kader van deze aanvraag op digitale wijze met het bevoegde bestuur te communiceren en dat deze uitwisselingen rechtsgevolgen hebben voor hem.
§ 4. De persoonsgegevens die in dit kader worden verzameld, worden door het bestuur behandeld conform de Verordening (EU) 2016/679 van het Europees parlement en de Raad van 27 april 2016 betreffende de bescherming van de natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG, en conform de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens.
§ 5. Het bevoegde bestuur is verantwoordelijk voor de behandeling van de persoonsgegevens die noodzakelijk zijn voor de uitvoering van de opdrachten waartoe het krachtens dit besluit is gehouden.
§ 6. De persoonsgegevens worden door het bevoegde bestuur tien jaar bewaard.
Afdeling 2. - Samenstelling van het aanvraagdossier
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-fb2f0c1d4723a3df8543c369 (cited by lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b, lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 13.De aanvraag is volledig, als bij het aanvraagformulier volgende documenten werden gevoegd:
1° in ieder geval:
a) wanneer de handelingen en werken waarop de premieaanvraag betrekking heeft, een voorafgaande stedenbouwkundige vergunning vereisen, de aanwijzing dat de werken vereisen dat vooraf een stedenbouwkundige wordt verkregen en het nummer van de verkregen stedenbouwkundige vergunning. Indien de plannen aangehecht aan de stedenbouwkundige vergunning niet in het bezit zijn van de uitreikende overheid dient de aanvrager deze te verstrekken.;
b) een toestemming voor het bestuur om de kadastrale gegevens te gebruiken, met naleving van de wet van 30 juli 2018 tot bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, of, bij gebrek hieraan, een uittreksel van de kadastrale legger dat niet ouder is dan één jaar en waarin de einddatum van de bouwwerken aan de woning of aan het voor huisvesting bestemde gebouw vermeldt wordt;
c) de factuur/uren met de eindafrekening van de in aanmerking komende werken die de aannemer heeft uitgevoerd en waarvoor een premieaanvraag werd ingediend.
d) het bewijs van betaling van deze factuur/uren;
e) het attest van de aannemer;
f) met betrekking tot de gevelverfraaiingswerken, relevante foto's die de uitgevoerde werken aan de straatgevel illustreren;
g) wanneer de aanvraag wordt ingediend door een persoon met een erkende handicap, een toestemming voor het bestuur om de gegevens te gebruiken van de Federale Overheidsdienst Sociale Zekerheid, de directie-generaal Personen met een handicap met betrekking tot het statuut van de handicap van de aanvrager, of, bij gebrek hieraan, een attest van erkenning of een attest dat recht biedt op een uitkering voor personen met een erkende handicap;
2° wanneer de aanvraag wordt ingediend door een eigenaar, een erfpachter of toevallige of vrijwillige mede-eigenaars:
a) een staat van eigendom zoals bepaald in artikel 1, 8°, of de erfpachtovereenkomst;
b) een toestemming voor het bestuur om de gegevens van het rijksregister te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, of, bij gebrek hieraan, een attest van gezinssamenstelling, afgegeven door het gemeentebestuur van de verblijfsplaats minder dan drie maanden voor de indiening van de aanvraag;
c) een toestemming voor het bestuur om de gegevens van het ministerie van Financiën met betrekking tot het inkomen te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegeven of, bij gebrek hieraan, een afschrift van het aanslagbiljet betreffende het inkomen of een gelijkwaardig fiscaal attest, zoals bedoeld in artikel 1, 16° ;
d) indien de aanvraag door toevallige of vrijwillige mede-eigenaars wordt ingediend, een document dat de goedkeuring van alle mede-eigenaars garandeert met betrekking tot de uitvoering van de werken waarop de premieaanvraag betrekking heeft, tot de aanvraag van premies en tot het bankrekeningnummer waarop de premie dient te worden betaald;
3° Wanneer de aanvraag wordt ingediend voor gedwongen mede-eigenaars, via hun syndicus of hun vereniging van mede-eigenaars:
a) een kopie van de notulen van de algemene vergadering, of, bij gebrek hieraan, een kopie van het akkoord van alle mede-eigenaars waaruit de instemming van de mede-eigendom blijkt over:
- de uitvoering van de werken die het voorwerp van de premieaanvraag uitmaken,
- de premieaanvraag,
- de verplichtingen die eruit voortvloeien,
- het bankrekeningnummer waarop de premie dient te worden betaald;
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-e126bd7bc5c04ac737db4779 (context by lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b, lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
b) een afschrift van de basisakte;
c) Indien een van de mede-eigenaars een bijkomende premie aanvraagt conform artikel 10, § 3, vijfde lid, de staat van eigendom van de mede-eigenaar die de bijkomende premie aanvraagt;
d) Indien een van de mede-eigenaars een bijkomende premie aanvraagt, conform artikel 10, § 3, vijfde lid, een toestemming van de mede-eigenaar die de bijkomende premie aanvraagt, aan het bestuur om de gegevens van het ministerie van Financiën met betrekking tot het inkomen te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens of, bij gebrek hieraan, een afschrift van het aanslagbiljet betreffende het inkomen of een gelijkwaardig fiscaal attest, zoals bedoeld in artikel 1, 16° ;
e) Indien een van de mede-eigenaars een bijkomende premie aanvraagt conform artikel 10, § 3, vijfde lid, een toestemming van de mede-eigenaar die de bijkomende premie aanvraagt, aan het bestuur om de gegevens van het rijksregister te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, of, bij gebrek hieraan, een attest van gezinssamenstelling, afgegeven door het gemeentebestuur van de verblijfsplaats minder dan drie maanden voor de indiening van de aanvraag;
4° Wanneer de aanvraag wordt ingediend door de aanvragers, bedoeld in artikel 3, 1° :
a) de staat van eigendom zoals bepaald in artikel 1, 8° ;
b) het afschrift van het eventuele beheermandaat, bedoeld in artikel 3 , 1° ;
c) het afschrift van eventuele huurcontracten, bedoeld in artikel 3, 1°, met de verbintenis tot registratie van de eventuele huurcontracten.
Wanneer enkel de elementen, bedoeld in artikel 13, 2°, c), en 3°, d), ontbreken, wordt de aanvraag geacht volledig te zijn en wordt de aanvrager beschouwd als behorend tot de inkomenscategorie I, conform artikel 10, § 3, vierde lid, van dit besluit.
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-402da4a6569cea385fe2eb03 (cited by lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b, lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 22. § 1. Onverminderd de bepalingen van het Strafwetboek of gerechtelijke vervolgingen met toepassing van het koninklijk besluit van 31 mei 1933 betreffende de verklaring af te leggen in verband met subsidies, vergoedingen en toelagen, is de begunstigde van de gestorte tegemoetkoming krachtens dit besluit verplicht de op basis van dit besluit ontvangen bedragen aan het Brussels Hoofdstedelijk Gewest terug te betalen:
1° in geval van onjuiste of bedrieglijke verklaring, afgelegd teneinde de bij dit besluit toegekende premie onterecht te verkrijgen;
2° in geval van niet-naleving van de verplichtingen ten laste van de aanvrager in overeenstemming met hoofdstuk VI van dit besluit;
3° in geval van niet-naleving van de toekenningsvoorwaarden van de premie.
§ 2. Het bedrag van de aan het Gewest terug te betalen premie moet worden gestort aan het Fonds voor Stedenbouw en Grondbeheer, ingeschreven onder Titel III, afdeling 16 van de Middelenbegroting van het Brussels Hoofdstedelijk Gewest.
§ 3. Bij het uitblijven van de terugbetaling binnen zestig dagen na de ingebrekestelling van de begunstigde, zijn medeschuldenaars of zijn rechthebbenden, wordt overgegaan tot de invordering via dwangmaatregelen, opgelegd, gevalideerd en uitvoerbaar gemaakt door de rekenplichtige van de ontvangsten, belast met fiscale zaken.
HOOFDSTUK VIII. - Overgangs- en slotbepalingen
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-dfb7c61f4431108ccd5db21c (cited by lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b, lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 23. Dit besluit treedt in werking op 31 maart 2022.
Aanvragen met een datum van ontvangst van het desbetreffende aangetekende schrijven of een indieningsdatum vóór 1 januari 2022 blijven geregeld door de reglementering die op die datum van kracht was.
Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn inwerkingtreding en op de facturen gedateerd van 2022 of later.
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-00aaf4f38c48068e39af0e5a (context by lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b, lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 24. De Minister bevoegd voor Stadsvernieuwing wordt belast met de uitvoering van dit besluit.
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-5a389210ac93d9f16a609584 (context by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 17. Indien de aanvraag werd ingediend door toevallige of vrijwillige mede-eigenaars, verbinden alle mede-eigenaren zich hoofdelijk en ondeelbaar tot het vervullen van de verplichtingen die het gevolg zijn van de indiening van een premieaanvraag.
Indien de aanvraag betrekking heeft op de gemeenschappelijke delen van een goed dat eigendom is van gedwongen mede-eigenaars, komen de verplichtingen ten laste van alle eigenaars van kavels waarop de aanvraag betrekking heeft.
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-ccac41594e081482f4162cf4 (cited by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 18. De aanvrager dient de regels na te komen die van toepassing zijn op de beperking van de betalingen met contant geld, zoals bepaald in de wet van 18 september 2017 tot voorkoming van het witwassen van geld en de financiering van terrorisme en tot beperking van het gebruik van contanten.
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-213d0c814d39bfa7e75a8428 (context by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 19. Gedurende het dossieronderzoek dient de aanvrager een bezoek toe te staan van de afgevaardigde van het bestuur die de staat van de werken kan komen controleren en ter plaatse dient vast te stellen of de voorwaarden vastgelegd in dit besluit, vervuld zijn.
Indien de aanvrager het bezoek aan de woning of aan het voor huisvesting bestemde gebouw niet toestaat, wordt de premieaanvraag geweigerd.
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-92710b72635f8a116b59e7b8 (context by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 15. Teneinde toe te zien op de toepassing van de Verordening (EU) nr. 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun, brengt de aanvrager het bevoegde bestuur op de hoogte van alle staatssteun die hij heeft ontvangen gedurende de drie jaren die voorafgaan aan de datum van de aanvraag gedaan met toepassing van dit besluit.
Het bedrag van de premie wordt door het bevoegde bestuur aangepast indien blijkt dat de aanvrager de grens die door eerder genoemde regelgeving wordt bepaald, bereikt of heeft bereikt.
Afdeling 3. - Behandeling van de aanvraag
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-4a026f504c1cd17a940e0196 (cited by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 16. § 1. De beslissing over de premieaanvraag wordt door het bevoegd bestuur binnen negentig dagen na de ontvangst van de aanvraag, bekendgemaakt.
§ 2. Indien de aanvraag onvolledig is, deelt het bevoegde bestuur dit mee aan de aanvrager met vermelding van de ontbrekende documenten of inlichtingen die binnen een termijn van negentig dagen dienen te worden ingediend.
Voor het verstrijken van de termijn, bedoeld in het eerste lid, kan de aanvrager een bijkomende termijn van dertig dagen vragen om zijn dossier te vervolledigen.
De aanvankelijk beslissingstermijn, bedoeld in § 1, wordt opgeschort tijdens de termijn, bedoeld in het eerste lid, eventueel verlengd in overeenstemming met het tweede lid.
Indien het geheel van de documenten, gevraagd in overeenstemming met de eisen in dit besluit, niet binnen een termijn van negentig dagen, bedoeld in het eerste lid, die eventueel werd verlengd conform het tweede lid, werd bezorgd, wordt de aanvraag niet-ontvankelijk verklaard.
HOOFDSTUK VI. - Verplichtingen van de aanvrager/begunstigde van de premie
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-a358e6789ae401e884607a95 (context by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 21. Wat betreft de gevelverfraaiingswerken kan de begunstigde de bestemming of het gebruik van het gebouw niet wijzigingen binnen de vijf jaar na de bekendmaking van de beslissing tot toekenning van de premie.
HOOFDSTUK VII. - Terugbetaling
```

### brussels-road-works-implementing-decree-2019-04-04 p-040749da36fb7d940c0050d3 (context by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e, lk-5113d183-3bf4-4a92-9c2b-4339fda0173b, lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 25. Obligation générale de sécurité et de praticabilité
Les impétrants se conforment aux obligations que leur impose le présent Livre en assurant, en toutes circonstances, la sécurité des usagers et des riverains de la voirie.
En outre, les impétrants placent toute la signalisation et tous les panneaux d'information de manière à ne pas gêner les usagers et les riverains de la voirie ou, à tout le moins, à limiter autant que possible la gêne occasionnée.
TITRE 2. - OBLIGATIONS DE CHANTIER
CHAPITRE 1er. . - Avant le début du chantier
Section 1ère. - Information active
```

### brussels-road-works-implementing-decree-2019-04-04 p-8e30988cd35e99dc0de78b63 (cited by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
Art. 26. Information des autorités - responsable du chantier
§ 1er. Pour tous les chantiers, une personne physique chargée de représenter l'impétrant ou les impétrants doit être désignée comme responsable du chantier au plus tard dans l'avis de démarrage de chantier.
Tout avis de démarrage de chantier renseigne le nom, l'adresse, le numéro de téléphone et l'adresse courriel du responsable du chantier.
§ 2. En cas de danger pour les usagers de la voirie, l'impétrant, par l'intermédiaire du responsable du chantier, se conforme, dans le quart d'heure où il est fait appel à ce dernier, aux obligations qui lui incombent en vertu de l'ordonnance et du présent arrêté.
```

### brussels-road-works-implementing-decree-2019-04-04 p-164e0e36f17cf03645e38fc8 (context by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
Art. 27. Information des usagers et des riverains - Panneaux d'affichage
L'impétrant met en place, dans le délai prévu à l'article 57, alinéa 2, de l'ordonnance, les panneaux d'affichage imposés dans le cadre du chantier conformément à l'annexe 5 du présent arrêté.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-6c4b405c4040499ddbc00aee (context by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
Artikel 1. Deze ordonnantie regelt een aangelegenheid als bedoeld in artikel 39 van de Grondwet.
Ze beoogt meer in bijzonderheid de gedeeltelijke omzetting van de Richtlijn 2014/61/EU van het Europees Parlement en de Raad van 15 mei 2014 inzake maatregelen ter verlaging van de kosten van de aanleg van elektronische communicatienetwerken met hoge snelheid.
Definities
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-b51de4c08855bebdeffe11ad (cited by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
Art. 2. Voor de toepassing van deze ordonnantie wordt begrepen onder :
1° Bestuurder : de overheid die verantwoordelijk is voor de orde op de bouwplaats, te weten :
a) het Brussels Hoofdstedelijk Gewest, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gewestweg is ;
b) de gemeente, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gemeenteweg is ;
2° Bouwplaats : ieder geïsoleerd werk of elk geheel van werken onder, op of boven de openbare weg die een impact hebben op de leefbaarheid van de openbare weg ;
3° Gecoördineerde bouwplaats : een bouwplaats die meerdere verzoekers heeft, en in het kader waarvan de verschil-lende administratieve en technische taken van elk van deze verzoeker gecoördineerd worden ;
4° Terrein : de oppervlakte van de openbare weg, voorgesteld door een convexe polygoon, die de werkzone en de ruimtes omvat waarvan de leefbaarheid aangetast wordt of moet worden wegens de indirecte behoeftes van de uitvoering van de bouwplaats omgeeft, hierbij inbegrepen :
- de los- en laadzones voor materialen en bouwplaatsmaterialen ;
- de parkeerplaatsen voor toestellen en voertuigen voor de bouwplaats ;
- wanneer de bouwplaats wordt uitgevoerd onder of boven de openbare weg, de orthogonaal op de oppervlakte van de openbare weg geprojecteerde zones ;
5° Regering : de Brusselse Hoofdstedelijke Regering ;
6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;
7° Gecoördineerde verzoeker : de verzoeker die deelneemt aan een coördinatieprocedure ;
8° Institutionele verzoeker : een van de volgende personen :
a) de verzoekers die afhangen van een federale, gewestelijke, gemeenschaps-, provinciale of gemeentelijke administratie ;
b) de politiezones ;
c) de MIVB ;
d) Vivaqua ;
e) de Haven van Brussel ;
f) Leefmilieu Brussel-BIM ;
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-5d800fe704f720602f9ff44a (context by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
g) Beliris ;
h) de naamloze vennootschap van publiek recht Infrabel ;
i) de naamloze vennootschap van publiek recht Citeo ;
j) de verzoekers waarvoor een wetgeving of sectorale reglementering het recht erkent om werken op de openbare weg uit te voeren ;
9° Installaties :
a) de kabels, wachtleidingen, bovengrondse kabels of kabelkanalen, hierbij inbegrepen de verwante uitrustingen en bouwwerken ervan ;
b) de basisstations, steunen, antennes en telefoon- en semafoonantennesites, in de betekenis van de wet van 13 juni 2005 betreffende de elektronische communicatie ;
10° Werkdag : elke dag met uitzondering van zaterdagen, zondagen en wettelijke feestdagen ;
11° Uitvoeringsperiode : de periode van het jaar tijdens welke de bouwplaats wordt uitgevoerd, bepaald in uur, dag, week, halve maand, maand of trimester ;
12° Omwonende : iedere persoon die, voor private of professionele doeleinden, een gebouw of een gedeelte van een gebouw bezet langs het gedeelte van de openbare weg dat het voorwerp is van de bouwplaats ;
13° Informaticasysteem : het informaticasysteem dat door artikel 9 van de huidige ordonnantie wordt ingesteld ;
14° Dringende noodzakelijkheid : situatie waarin er
a) een risico bestaat op aantasting :
- hetzij van de integriteit van de personen ;
- hetzij van de integriteit van de goederen wanneer een imminent risico inzake de stabiliteit, hygiënische toestand of veiligheid ervan wordt bevestigd door een hulpdienst, een erkende deskundige of de wegbestuurder ;
- hetzij van de continuïteit van één van de overheidsdiensten waarvoor een recht van gebruik van de openbare weg erkend wordt door artikel 89 van de huidige ordonnantie of door een andere wettelijke bepaling ;
- hetzij van de continuïteit van de hulpdiensten ;
- hetzij van het milieu, op voorwaarde dat de dringende interventie toelaat het geconstateerde risico of de aanzienlijke verergering van de reeds gepleegde inbreuk te verhinderen ;
b) een bouwplaats moet onverwijld en zonder onderbreking uitgevoerd worden. Wordt niet als een onderbreking beschouwd, het feit om de rijweg definitief opnieuw te plaveien binnen de vijf dagen die volgen op het einde van de interventie waarvoor het noodzakelijk was om de openbare weg open te maken, op voorwaarde dat, in de tussentijd, de werkzone voorlopig opnieuw in orde gemaakt is om de leefbaarheid van de openbare weg te verzekeren ;
15° Actieve gebruikers : de voetgangers, de personen met beperkte mobiliteit, de fietsers en de gebruikers van een voertuig om zich te verplaatsen, in de zin van artikel 2.15.2 van de wegcode ;
```

### brussels-roadworks-decree-2019-gazette-annexes p-f873e140c1824a1ac779e8f9 (context by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
Art. 26. Information des autorités – responsable du chantier Art. 26. Informatie aan de overheden – verantwoordelijke voor de
werken
```

### brussels-roadworks-decree-2019-gazette-annexes p-23f7e91796f2c00b1673cce3 (cited by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
§ 1er. Pour tous les chantiers, une personne physique chargée de § 1. Voor alle bouwplaatsen moet uiterlijk in het bericht van
représenter l’impétrant ou les impétrants doit être désignée comme opstarting van de bouwplaats een natuurlijke persoon die de verzoe-
responsable du chantier au plus tard dans l’avis de démarrage de ker(s) vertegenwoordigt worden aangesteld als verantwoordelijke voor
chantier. de werken.
Tout avis de démarrage de chantier renseigne le nom, l’adresse, le In elk bericht van opstarting van de bouwplaats worden de naam, het
numéro de téléphone et l’adresse courriel du responsable du chantier. adres, het telefoonnummer en het e-mailadres van de verantwoorde-
lijke voor de werken vermeld.
```

### brussels-roadworks-decree-2019-gazette-annexes p-54fe590d714fdbcfb0eb5fb5 (cited by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
§ 2. En cas de danger pour les usagers de la voirie, l’impétrant, par § 2. In geval van gevaar voor de weggebruikers zal de verzoeker via
l’intermédiaire du responsable du chantier, se conforme, dans le quart de verantwoordelijke voor de werken binnen het kwartier nadat deze
d’heure où il est fait appel à ce dernier, aux obligations qui lui laatste werd ingeroepen, voldoen aan zijn verplichtingen uit hoofde
incombent en vertu de l’ordonnance et du présent arrêté. van de ordonnantie en dit besluit.
```

### brussels-roadworks-decree-2019-gazette-annexes p-2a973bc7be88099374f71ada (context by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
Art. 27. Information des usagers et des riverains – Panneaux Art. 27. Informatie aan weggebruikers en omwonenden – informa-
d’affichage tieborden
L’impétrant met en place, dans le délai prévu à l’article 57, alinéa 2, De verzoeker brengt binnen de in artikel 57, lid 2 van de ordonnantie
de l’ordonnance, les panneaux d’affichage imposés dans le cadre du voorziene termijn de informatieborden aan die zijn opgelegd in het
chantier conformément à l’annexe 5 du présent arrêté. kader van de bouwplaats overeenkomstig bijlage 5 van dit besluit.
```

### brussels-road-works-implementing-decree-2019-04-04 p-dd8a89de1a2e778e114add9f (context by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e, lk-5113d183-3bf4-4a92-9c2b-4339fda0173b, lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 48. Disposition transitoire
Les dossiers de demande d'autorisation d'exécution de chantier qui ont fait l'objet d'un accusé de réception de dossier complet conformément à l'article 36 de l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie sont instruits conformément aux dispositions de l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 30 janvier 2014 relatif à la coordination des chantiers en voirie exécutant le Livre II, Titre 4, CHAPITRE 1er et CHAPITRE 2, section 1re et section 2 de cette ordonnance. Pour le surplus, les dispositions du présent arrêté leur sont applicables.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3545b53a685f09a3a77e9b16 (cited by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e, lk-5113d183-3bf4-4a92-9c2b-4339fda0173b, lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 49. Entrée en vigueur
§ 1er. L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement :
1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;
2° Dans le livre II, titre 5, chapitre 1er, section 1re, la sous-section 4, relative à la possibilité de délégation à la Commission;
3° L'article 45, relatif à la demande d'autorisation modificative introduite par un impétrant non coordonné;
4° L'article 62, relatif à l'identification du matériel;
5° Le livre VI, relatif aux recours;
6° L'article 80, § 4, alinéa 2; relatif à l'avertissement de l'administrateur et de la Commission lors du chargement dans le système informatique d'un avertissement ou d'un procès-verbal;
7° L'article 91 en ce qu'il abroge, dans l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie :
a) le titre 3, relatif à la coordination des chantiers;
b) le livre V relatif aux recours.
§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :
1° Dans l'article 39, § 1er, le point 1° et le point 2°, a), entrent en vigueur le 1er décembre 2020;
2° Les dispositions suivantes entreront en vigueur à une date à déterminer ultérieurement :
a) L'article 8, relatif aux autres décisions à charger dans le système informatique;
b) Dans le livre II, le titre 4, relatif à la coordination des chantiers;
c) L'article 33, relatif à l'identification du matériel;
d) L'article 46, § 2, 2°.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3a510a8eda572446286a27ed (context by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e, lk-5113d183-3bf4-4a92-9c2b-4339fda0173b, lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 50. Le Ministre ayant la Mobilité dans ses attributions est chargé de l'exécution du présent arrêté.
ANNEXES.
Art. N.
(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2019, p. 41263)
```

### brussels-road-works-implementing-decree-2019-04-04 p-681c50a4a9f7b687ecc81a1b (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b, lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 36. Circulation des véhicules de transport public et d'enlèvement des déchets ménagers
Un chantier ne peut perturber, directement ou indirectement, la circulation des véhicules de transport public et l'accessibilité à leurs arrêts et à leurs stations, ainsi que la circulation des véhicules d'enlèvement des déchets ménagers.
Si cette prescription ne peut pas être respectée, l'impétrant, ou l'impétrant-pilote en cas de chantier coordonné, requiert l'avis de la société concernée et le joint à sa demande d'autorisation d'exécution de chantier ou à son avis de démarrage de chantier si le chantier n'est pas soumis à autorisation. A défaut d'avis rendu dans les dix jours ouvrables de la demande, cette exigence est levée.
```

### brussels-road-works-implementing-decree-2019-04-04 p-29bb94a4656a6e71b33425b4 (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 37. Clôture du chantier
§ 1er. L'emprise du chantier est isolée, en permanence, des espaces réservés à la circulation des usagers de la voirie.
Cet isolement est effectué par des barrières de clôture conformes aux exigences listées à l'annexe 4, titre I, du présent arrêté.
§ 2. Sous réserve de ce que prévoient l'ordonnance et le présent arrêté ou de ce qu'impose une autre disposition légale ou réglementaire, aucun affichage, de quelque nature que ce soit, n'est autorisé sur la clôture d'un chantier.
§ 3. Il peut être dérogé à l'interdiction énoncée au § 2 aux conditions suivantes :
1° La dérogation vise à utiliser les clôtures :
a) Comme dispositif d'information pouvant concerner le chantier et les objectifs poursuivis par celui-ci;
b) Comme dispositif d'information pouvant concerner l'accessibilité au sein et aux alentours de l'emprise du chantier;
c) Comme support pour des oeuvres d'art ou des reproductions d'oeuvres d'art;
2° Les dispositifs mentionnés au 1° sont :
a) Majoritairement composés de matériaux recyclés;
b) Gérés afin d'être revalorisés après utilisation (réutilisation, recyclage, ...) ;
3° La publicité commerciale est interdite;
4° Les clôtures dérogatoires ne peuvent pas :
a) S'écarter des exigences de l'annexe 4, titre I, relatives à la dimension des clôtures, à leur rigidité ou aux dimensions des logos;
b) Mettre en péril la lisibilité de la situation en voirie;
c) Causer un problème avec le contraste, la réflexion de la lumière, l'usage des couleurs des dispositifs dérogatoires dans le contexte urbain;
d) Mettre en péril la sécurité des usagers de la voirie;
e) Entraîner des nuisances complémentaires de quelque ordre que ce soit (sonores, vibratoires, etc.).
§ 4. Si toutes les conditions visées au § 3 ne sont pas remplies, l'administrateur peut exiger la remise en conformité sans délai à l'ensemble des exigences de l'annexe 4, titre I.
```

### brussels-road-works-implementing-decree-2019-04-04 p-c3c60b9aabb1c152eaa64e1c (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 38. Circulation des usagers actifs
§ 1er. Lorsqu'un chantier interrompt un cheminement destiné aux usagers actifs, un couloir de contournement est mis en place, qui répond aux exigences listées à l'annexe 4, titre III, du présent arrêté.
Celles des conditions énoncées à l'annexe 4, titre III, auxquelles le cheminement que le chantier interrompt ne répond pas lui-même ne sont pas applicables dans le cadre du chantier.
Si les caractéristiques de la voirie et/ou du chantier ne permettent pas d'établir un couloir de contournement dans l'emprise du chantier, la circulation est déviée, au moyen de la signalisation routière imposée par le Code de la route :
1° en ce qui concerne les cyclistes, sur la chaussée;
2° en ce qui concerne les autres usagers actifs, sur le trottoir opposé ou, à défaut, sur une autre portion de la voirie.
§ 2. Lorsque le passage des engins de chantier ou la manutention des charges interfère avec la circulation des usagers de la voirie, des signaleurs sont positionnés de part et d'autre de tout endroit présentant un danger de manière à assurer la sécurité de ces usagers.
```

### brussels-roadworks-decree-2019-gazette-annexes p-027859691d3dfda1f6eec6e3 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
§ 1er. L’emprise du chantier est isolée, en permanence, des espaces § 1. Het terrein van de bouwplaats wordt voortdurend afgesloten van
réservés à la circulation des usagers de la voirie. de voor weggebruikers voorbehouden ruimten.
Cet isolement est effectué par des barrières de clôture conformes aux Deze afsluiting gebeurt via omheiningen die voldoen aan de eisen
exigences listées à l’annexe 4, titre I, du présent arrêté. van bijlage 4, titel I, van dit besluit.
```

### brussels-roadworks-decree-2019-gazette-annexes p-003b5b8aba936478aae85743 (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
§ 2. Sous réserve de ce que prévoient l’ordonnance et le présent arrêté § 2. Behoudens de bepalingen van de ordonnantie en dit besluit of
ou de ce qu’impose une autre disposition légale ou réglementaire, een andere wettelijke of regelgevende bepaling, is geen aanplakking
aucun affichage, de quelque nature que ce soit, n’est autorisé sur la toegestaan op de omheining van een bouwplaats.
clôture d’un chantier.
```

### brussels-roadworks-decree-2019-gazette-annexes p-c1f72e7d5fb1b595a39cfb23 (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
§ 3. Il peut être dérogé à l’interdiction énoncée au § 2 aux conditions § 3. Er kan van het in § 2 genoemde verbod worden afgeweken onder
suivantes : de volgende voorwaarden:
1° La dérogation vise à utiliser les clôtures : 1° De afwijking is bedoeld om de omheiningen te gebruiken:
a) Comme dispositif d’information pouvant concerner le chantier a) Als inrichting voor informatie die betrekking kan hebben op de
et les objectifs poursuivis par celui-ci; bouwplaats en de doelstellingen ervan;
b) Comme dispositif d’information pouvant concerner l’accessibi- b) Als inrichting voor informatie die betrekking kan hebben op de
lité au sein et aux alentours de l’emprise du chantier; toegankelijkheid in en rond het terrein van de bouwplaats;
c) Comme support pour des œuvres d’art ou des reproductions c) Als drager voor kunstwerken of reproducties van kunstwerken;
d’œuvres d’art;
2° Les dispositifs mentionnés au 1° sont : 2° De in 1° vermelde inrichtingen zijn:
a) Majoritairement composés de matériaux recyclés; a) Grotendeels samengesteld uit gerecycleerde materialen;
b) Gérés afin d’être revalorisés après utilisation (réutilisation, b) Revaloriseerbaar na gebruik (hergebruik, recyclage, ...);
recyclage, ...) ;
3° La publicité commerciale est interdite; 3° Commerciële reclame is verboden;
4° Les clôtures dérogatoires ne peuvent pas : 4° De afwijkende omheiningen mogen:
a) S’écarter des exigences de l’annexe 4, titre I, relatives à la a) Niet afwijken van de eisen van bijlage 4, titel I, betreffende de
dimension des clôtures, à leur rigidité ou aux dimensions des dimensionering van de omheiningen, de stijfheid ervan en
logos; afmetingen van de logo’s;
b) Mettre en péril la lisibilité de la situation en voirie; b) De herkenbaarheid van de wegsituatie niet in gevaar brengen;
c) Causer un problème avec le contraste, la réflexion de la lumière, c) Geen probleem veroorzaken met het contrast, lichtreflectie, het
```

### brussels-roadworks-decree-2019-gazette-annexes p-aa884ea9980ebb2b80c09cff (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
l’usage des couleurs des dispositifs dérogatoires dans le contexte gebruik van kleuren van de afwijkende inrichtingen in de
urbain; stedelijke context;
d) Mettre en péril la sécurité des usagers de la voirie; d) De veiligheid van de weggebruikers niet in het gedrang
brengen;
e) Entraîner des nuisances complémentaires de quelque ordre que e) Geen extra overlast van welke aard dan ook met zich meebren-
ce soit (sonores, vibratoires, etc.). gen (lawaai, trillingen, enz.).
```

### brussels-public-road-works-ordinance-2018 p-62803eb56b32de6f839c90c6 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b, lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 52. Voor de bouwplaatsen die vrijgesteld zijn van bijzondere uitvoeringsvoorwaarden, is geen enkele interventie van de betrokken bestuurder vereist.
De aangever voltooit zijn bouwplaats op dezelfde dag als de dag waarop hij die bouwplaats opstart.
BOEK III. - UITVOERING VAN EEN BOUWPLAATS
TITEL 1. - Algemene bepalingen
Toepassingsgebied
```

### brussels-public-road-works-ordinance-2018 p-94b97f2d540930087f62017f (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b, lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden.
Terminologie
```

### brussels-public-road-works-ordinance-2018 p-f2a90b4dc1681f077459cdb6 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b, lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 54. Behoudens andersluidende vermelding :
- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van geco�rdineerde bouwplaats, ten laste van de leidende verzoeker ;
- zijn de bepalingen van dit Boek betreffende de bouwplaats, voor de bouwplaatsen die meerdere fasen omvatten, toepasselijk op elk van die fasen.
Aansprakelijkheid van de verzoekers
```

### brussels-road-works-implementing-decree-2019-04-04 p-b2ea597fe431a8a735bf41af (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b, lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 23. Contenu de la déclaration d'exécution de chantier
§ 1er. Le dossier de déclaration d'exécution de chantier contient les informations suivantes :
1° La nature du chantier;
2° Les limites de l'emprise du chantier envisagée;
3° La ou les zone(s) de travail;
4° La période d'exécution envisagée;
La durée estimée du chantier.
§ 2. Le cas échéant, le dossier de déclaration d'exécution de chantier contient les informations complémentaires suivantes :
1° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement réservé aux taxis ou sur un arrêt d'une ligne de transports en commun : la localisation de l'emplacement ou de l'arrêt de substitution temporaire éventuellement proposé par l'impétrant et l'avis de la Direction des Taxis de Bruxelles Mobilité à ce sujet. A défaut d'avis rendu dans les dix jours ouvrables de la demande, cette exigence est levée;
2° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement ou sur un arrêt réservé une autre catégorie de véhicules que celles visées au point précédent ou sur un emplacement ou une installation (rampe, accès aux édicules des transports en commun...) destiné(e) aux PMR : la localisation de l'emplacement, de l'arrêt ou de l'installation de substitution temporaire éventuellement proposé(e) par l'impétrant.
```

### brussels-road-works-implementing-decree-2019-04-04 p-b774b981fd1356c7cd9919fe (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b, lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 24. Dispense de conditions particulières d'exécution
§ 1er. Sous réserve de l'alinéa 2, sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :
1° Présenter une emprise située entièrement en dehors de la chaussée et de la piste cyclable et couvrir une zone de travail de maximum 50 m2;
2° Etre exécuté en vingt-quatre heures maximum;
3° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier, à la condition que, dans l'intervalle, la zone concernée soit franchissable.
Cette dispense n'est accordée à un même impétrant, au même endroit, que pour trois déclarations par trimestre.
§ 2. Sont dispensées de conditions particulières d'exécution les interventions ponctuelles visées à l'article 10, § 2, dans les conditions prévues par cette disposition.
LIVRE III. - EXECUTION D'UN CHANTIER
TITRE 1er. . - DISPOSITIONS GENERALES
```

### brussels-road-works-implementing-decree-2019-04-04 p-c44ba7ecb023e84fdf00ac30 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b, lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 2. Habilitation
Les missions d'administrateur qui incombent à la Région de Bruxelles-Capitale sont exercées par la Direction Coordination des Chantiers de Bruxelles Mobilité.
```

### brussels-road-works-implementing-decree-2019-04-04 p-e5ddd191bd54c475d2df97c3 (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b, lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 3. Ordre de priorité et dérogation
Les impétrants et les administrateurs conçoivent, organisent, gèrent, autorisent et contrôlent les chantiers de manière à préserver autant que possible, autour du chantier, la viabilité de la voirie, dans le respect du présent arrêté et de ses annexes 3 et 4.
Si les caractéristiques de la voirie et/ou du chantier ne permettent pas de disposer de l'espace nécessaire pour assurer, conformément aux exigences visées à l'alinéa précédent, les déplacements de tous les types d'usagers de la voirie concernée par le chantier, les administrateurs peuvent, dans l'autorisation d'exécution de chantier, accorder des dérogations aux exigences du présent arrêté, à la condition de donner la priorité, dans l'ordre suivant :
1° aux usagers actifs ;
2° aux véhicules de transport en commun;
3° aux véhicules d'urgence et aux véhicules d'enlèvement des déchets ménagers;
4° aux autres véhicules à moteur.
TITRE 3. - LA COMMISSION DE COORDINATION DES CHANTIERS
```

### brussels-road-works-implementing-decree-2019-04-04 p-b7bb492d87aa2ebb3570b4a6 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b, lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 4. Organisation et fonctionnement
§ 1er. La Commission adopte et soumet à l'approbation du Gouvernement un règlement d'ordre intérieur, qui règle notamment :
1° le mode de convocation aux réunions;
2° la présentation des ordres du jour et des procès-verbaux des réunions;
3° le mode de remplacement du président en l'absence de celui-ci;
4° les modalités de calcul des jetons de présence et du remboursement des frais visés au § 3;
5° les modalités de la désignation éventuelle d'experts indépendants.
§ 2. Lorsqu'un membre effectif est empêché, il se fait remplacer par son suppléant et en avise le Secrétariat permanent.
En cas de vacance du mandat d'un membre ayant voix délibérative, pour quelque cause que ce soit, le membre suppléant siège jusqu'à ce qu'un remplaçant soit nommé.
Les membres de la Commission de coordination des chantiers ayant voix délibérative peuvent être révoqués par le Gouvernement soit en cas de manquements graves dans l'exercice de leur mission soit en cas d'absence sans juste motif à plus de trois séances consécutives de la Commission.
§ 3. Les membres de la Commission ayant voix délibérative, ainsi que ceux représentant les zones de police, perçoivent des jetons de présence chaque fois qu'ils participent à une réunion d'une durée d'au moins une heure et demie. Ils ont droit, en outre, au remboursement des frais exposés pour l'exercice de leur fonction.
Le total des jetons de présence que peut percevoir chaque membre est limité à 12.000 euros bruts par an. La valeur du jeton de présence est fixée à 60 euros bruts maximum pour chaque membre, à l'exception de celui qui préside la réunion de la Commission ou de la sous-commission, pour lequel cette valeur est fixée à 300 euros bruts maximum.
Les montants mentionnés à l'alinéa précédent suivent l'évolution de l'indice santé, conformément à la loi du 1er mars 1977 organisant un régime de liaison à l'indice des prix à la consommation du Royaume de certaines dépenses dans le secteur public.
Le remboursement des frais exposés pour l'exercice de leur fonction est limité, pour chaque membre, à 25 % du montant annuel de ses jetons de présence, après présentation de la preuve.
```

### brussels-public-road-works-ordinance-2018 p-4e72f7354ff8b3edf0f098b9 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 62. Alle afsluitings- en signalisatiematerieel alsook alle elementen die toelaten de verplaatsingen van de actieve gebruikers te verzekeren moeten voorzien zijn van een inrichting die toelaat hun eigenaar of de verantwoordelijke persoon te identificeren.
De Regering kan deze verplichting uitbreiden tot ander materieel dat op de bouwplaats aanwezig is.
Afdeling 3. - Bouwplaatsbeheer
Bouwplaatsbeheer
```

### brussels-public-road-works-ordinance-2018 p-9c7ea8d64fbe4baa0db53cc9 (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 63. � 1. Vanaf de start tot het einde van de bouwplaats is de verzoeker verantwoordelijk voor het beheer ervan om de leefbaarheid van de openbare weg te vrijwaren.
Te dien einde moet de verzoeker :
1� het terrein van de bouwplaats afsluiten met afsluitingen ;
2� de aanhorigheden van de openbare weg gelegen op het terrein van de bouwplaats en in de onmiddellijke omgeving, beschermen ;
3� het terrein van de bouwplaats en de onmiddellijke omgeving in goede staat houden wat betreft orde en netheid ;
4� signalisatie aanbrengen op zijn terrein en in de omgeving ;
5� verlichting aanbrengen op zijn terrein en in de onmiddellijke omgeving ;
6� indien nodig, de bouwplaats in fasen uitvoeren ;
7� het verkeer van de bouwplaatsvoertuigen over vastgestelde routes regelen ;
8� langs het terrein van de bouwplaats, op de openbare weg, de ruimte aangeven die is voorbehouden voor de verplaatsingen van de actieve gebruikers ;
9� langs het terrein van de bouwplaats en de onmiddellijke omgeving, het verkeer verzekeren van voertuigen die een openbare dienst verzekeren ;
10� de toegang tot de naburige gebouwen verzekeren ;
11� zorgen voor de toegang tot de ingangen van metrostations, haltes van het openbaar vervoer, taxistandplaatsen, zones voor het laden en lossen van goederen en plaatsen en installaties voor personen met beperkte mobiliteit ;
12� geen enkel materiaal, materieel, toestel of voertuig van de bouwplaats buiten zijn terrein plaatsen.
De Regering kan de bovenstaande voorschriften nader bepalen en eender welk ander voorschrift vaststellen dat van aard is de leefbaarheid van de openbare weg te verzekeren en de afsluitingen en de omgeving van de bouwplaats te verfraaien.
� 2. Tijdens de werken en voor zover de leefbaarheid van de openbare weg dit vereist, mag de bestuurder, mits gegronde motivering, aan een verzoeker bevelen zijn werken stil te leggen en ze, in voorkomend geval, te hervatten op de door hem bepaalde datum.
Werfuren
```

### brussels-public-road-works-ordinance-2018 p-07b5cb1361b4a5b469b7ede9 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 64. � 1. De verzoeker is gehouden op alle werven werken te organiseren op een manier waardoor de duur van de werken wordt beperkt ; in dit verband moet hij gebruik maken van de meest uitgebreid mogelijke werfuren waarbinnen hij geautoriseerd is te werken. De Regering kan bepaalde werven vrijstellen van deze verplichting wegens van hun miniem belang of wegens van het gebrek aan pertinentie van deze vereiste voor de betrokken werf.
De wegbestuurder kan op elk moment aan de verzoeker vragen om het voorgaande lid te rechtvaardigen.
� 2. Bij gebrek aan specificaties in geval van hoogdringendheid, kan de Regering de werfuren vaststellen waarbinnen de werken kunnen en/of moeten plaatsvinden.
Binnen dit kader, kan een onderscheid gemaakt worden tussen verschillende categorie�n van werken, zoals :
- de werken die plaatsvinden in een tunnel ;
- de werken in open lucht met betrekking tot tramlijnen ;
- andere werken in open lucht ;
- onafhankelijk van de omgeving waarin ze plaatsvinden, de werken die geen geluidsoverlast en/of trillingen veroorzaken.
� 3. De burgemeester kan een uitzondering toestaan waarbij wordt toegelaten buiten de vastgestelde werfuren te werken met toepassing van � 2.
In dit kader, dient de verzoeker :
- de motieven op te geven die verband houden met de betrokken werf en die aan de grondslag liggen van de uitzonderingsaanvraag ;
- ter plaatse het besluit van de burgemeester die deze uitzondering toekent, uit te hangen, op een zichtbare en leesbare manier, uiterlijk op de dag van het begin van de toelating en tijdens de duur hiervan.
HOOFDSTUK 3. - Aan het einde van de bouwplaats
Einde van de bouwplaats
```

### brussels-road-works-implementing-decree-2019-04-04 p-8d2c1ee0dd387a23467869be (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 34. Accessibilité des propriétés riveraines
Les accès aux immeubles riverains sont rendus accessibles par une passerelle conforme aux exigences reprises en annexe 4, titre II.
```

### brussels-road-works-implementing-decree-2019-04-04 p-1977135873f09a92ec9c79a1 (cited by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 35. Circulation des véhicules d'urgence
Une zone de circulation est, en permanence, maintenue libre de tout obstacle entre l'emprise du chantier et le trottoir opposé, en vue de permettre la circulation des véhicules assurant des services d'incendie ou d'aide médicale urgente. Sauf dans les voiries présentant une largeur de 4 mètres ou moins, cette zone présente une largeur de :
1° Minimum 3 mètres, lorsque la longueur de l'emprise du chantier n'excède pas 20 mètres;
2° Minimum 3,5 mètres, lorsque la longueur de l'emprise du chantier excède 20 mètres mais n'excède pas 50 mètres;
3° Minimum 4 mètres, lorsque la longueur de l'emprise du chantier excède 50 mètres.
Lorsque l'emprise du chantier se trouve sur ou à proximité d'un endroit où les véhicules de secours sont susceptibles de manoeuvrer, une zone de braquage de 11 mètres de rayon intérieur et de 15 mètres de rayon extérieur est, en permanence, maintenue libre de tout obstacle.
La limite de la zone de circulation ne peut pas être située à plus de 10 mètres du plan des façades.
Si ces prescriptions ne peuvent pas être respectées, l'impétrant, ou l'impétrant-pilote en cas de chantier coordonné, requiert l'avis du SIAMU et le joint à sa demande d'autorisation d'exécution de chantier, ou à son avis de démarrage de chantier si le chantier n'est pas soumis à autorisation.
```

### brussels-roadworks-decree-2019-gazette-annexes p-2d42965c9446107466a07bd7 (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 34. Accessibilité des propriétés riveraines Art. 34. Toegang tot de naburige eigendommen
Les accès aux immeubles riverains sont rendus accessibles par une De naburige gebouwen zijn toegankelijk gemaakt via een loopplank
passerelle conforme aux exigences reprises en annexe 4, titre II. die voldoet aan de eisen van bijlage 4, titel II.
```

### brussels-roadworks-decree-2019-gazette-annexes p-6bb9998fec128aa6f4a6cb8a (cited by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 35. Circulation des véhicules d’urgence Art. 35. Verkeer van voertuigen van hulpdiensten
Une zone de circulation est, en permanence, maintenue libre de tout Er wordt voortdurend een verkeerszone vrijgehouden van ieder
obstacle entre l’emprise du chantier et le trottoir opposé, en vue de obstakel tussen het terrein van de bouwplaats en het voetpad aan de
permettre la circulation des véhicules assurant des services d’incendie overkant om het verkeer van brandweervoertuigen of voertuigen van
ou d’aide médicale urgente. Sauf dans les voiries présentant une medische hulpdiensten toe te staan. Behalve op openbare wegen met
largeur de 4 mètres ou moins, cette zone présente une largeur de : een breedte van 4 meter of minder, heeft deze zone een breedte van:
1° Minimum 3 mètres, lorsque la longueur de l’emprise du chantier 1° Minstens 3 meter wanneer de lengte van het terrein van de
n’excède pas 20 mètres; bouwplaats niet meer dan 20 meter bedraagt;
2° Minimum 3,5 mètres, lorsque la longueur de l’emprise du chantier 2° Minstens 3,5 meter wanneer de lengte van het terrein van de
excède 20 mètres mais n’excède pas 50 mètres; bouwplaats meer dan 20 meter bedraagt, maar niet meer dan 50 meter;
3° Minimum 4 mètres, lorsque la longueur de l’emprise du chantier 3° Minstens 4 meter wanneer de lengte van het terrein van de
excède 50 mètres. bouwplaats meer dan 50 meter bedraagt.
Lorsque l’emprise du chantier se trouve sur ou à proximité d’un Wanneer het terrein van de bouwplaats zich op of in de buurt van een
endroit où les véhicules de secours sont susceptibles de manœuvrer, plaats bevindt waar hulpverleningsvoertuigen kunnen manoeuvreren,
une zone de braquage de 11 mètres de rayon intérieur et de 15 mètres wordt een draaizone met een binnenstraal van 11 meter en een
de rayon extérieur est, en permanence, maintenue libre de tout obstacle. buitenstraal van 15 meter voortdurend vrijgehouden van obstakels.
La limite de la zone de circulation ne peut pas être située à plus De grens van de verkeerszone mag zich niet verder dan 10 meter van
de 10 mètres du plan des façades. het gevelplan bevinden.
Si ces prescriptions ne peuvent pas être respectées, l’impétrant, ou Indien niet aan deze eisen kan worden voldaan, vraagt de verzoeker
l’impétrant-pilote en cas de chantier coordonné, requiert l’avis du of de leidende verzoeker het advies van de DBDMH bij een gecoördi-
```

### brussels-roadworks-decree-2019-gazette-annexes p-88496abff0d920ab7642a225 (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
SIAMU et le joint à sa demande d’autorisation d’exécution de chantier, neerde bouwplaats en voegt hij dit bij zijn aanvraag tot uitvoeringsver-
ou à son avis de démarrage de chantier si le chantier n’est pas soumis gunning, of zijn bericht van opstarting van de bouwplaats indien de
à autorisation. bouwplaats niet aan een vergunning is onderworpen.
41258 MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD
```

### chamber-doc-56-0743-009 p-bc35c0565d51a9d18f9c3d5f (context by lk-697654f3-8aba-4d93-9154-b6f50db7991f)

```text
Art. 7.4.14. Definitie Art. 7.4.14. Définition
De verbintenis tot conforme uitvoering en levering L’obligation de procéder à l’exécution conforme et
van de opdracht omvat zowel: à la délivrance du service comprend cumulativement:
1° de conforme uitvoering van de opdracht; als 1° l’exécution conforme du service; et
2° de levering van de opdracht aan de opdrachtgever. 2° la délivrance du service au client.
De verbintenis tot conforme uitvoering en levering L’obligation d’exécution conforme et de délivrance
slaat ook op de accessoria van de opdracht. s’étend également aux accessoires du service.
Onderafdeling 2. Conformiteit Sous-section 2. Conformité
```

### chamber-doc-56-0743-009 p-af2a7eb434bcaa6d1b674409 (cited by lk-697654f3-8aba-4d93-9154-b6f50db7991f)

```text
Art. 7.4.15. Conformiteitsbegrip Art. 7.4.15. Notion de conformité
De opdrachtnemer voert een conforme opdracht uit. Le prestataire doit exécuter un service conforme.
De opdracht is conform wanneer hij beantwoordt: Le service est conforme lorsqu’il répond:
1° aan wat het contract bepaalt; en 1° aux stipulations contractuelles; et
2° aan wat de opdrachtgever redelijkerwijze kan 2° à ce que le client peut raisonnablement attendre.
verwachten. De redelijke verwachtingen van de op- Les attentes raisonnables du client s’apprécient au
drachtgever worden bepaald door de wet, het contract, regard de la loi, du contrat, des usages, de la bonne
de gebruiken, de goede trouw, de aard van de opdracht, foi, de la nature du service, de la qualité du client et de
de hoedanigheid van de opdrachtgever en het geheel l’ensemble des circonstances de la cause.
van de omstandigheden.
De opdrachtnemer staat in voor elk conformiteitsgebrek Le prestataire répond de tout défaut de conformité
dat minstens in de kiem bestaat bij de levering, zelfs qui existe, fût-ce en germe, au moment de la délivrance,
als dit gebrek pas later aan het licht komt, voor zover même si ce défaut n’apparaît qu’ultérieurement, pour
dit gebrek aan een toerekenbare niet-nakoming van de autant que ce défaut soit causé par une inexécution
opdrachtnemer te wijten is. imputable au prestataire.
```

### chamber-doc-56-0743-009 p-7861b806804e54801c319040 (context by lk-697654f3-8aba-4d93-9154-b6f50db7991f)

```text
Art. 7.4.16. Bewijslast Art. 7.4.16. Charge de la preuve
De opdrachtgever moet bewijzen dat het conformi- La preuve que le défaut de conformité existait, fût-ce
teitsgebrek minstens in de kiem bestond bij de levering. en germe, au moment de la délivrance incombe au client.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 0743/009 51
De bewijslast met betrekking tot de toerekenbaarheid La charge de la preuve de l’imputabilité du défaut
van het conformiteitsgebrek aan de opdrachtnemer wordt de conformité au prestataire s’apprécie conformément
beoordeeld overeenkomstig artikel 5.225. à l’article 5.225.
```

### civil-code-book-7-act-2026 p-40708305c0ff4a439c14c3e3 (context by lk-697654f3-8aba-4d93-9154-b6f50db7991f)

```text
Art. 7.4.14. Definitie
De verbintenis tot conforme uitvoering en levering van de opdracht omvat zowel:
1° de conforme uitvoering van de opdracht; als
2° de levering van de opdracht aan de opdrachtgever.
De verbintenis tot conforme uitvoering en levering slaat ook op de accessoria van de opdracht.
Onderafdeling 2. Conformiteit
```

### civil-code-book-7-act-2026 p-6dfbe139200a36c7843d142f (cited by lk-697654f3-8aba-4d93-9154-b6f50db7991f)

```text
Art. 7.4.15. Conformiteitsbegrip
De opdrachtnemer voert een conforme opdracht uit.
De opdracht is conform wanneer hij beantwoordt:
1° aan wat het contract bepaalt; en
2° aan wat de opdrachtgever redelijkerwijze kan verwachten. De redelijke verwachtingen van de opdrachtgever worden bepaald door de wet, het contract, de gebruiken, de goede trouw, de aard van de opdracht, de hoedanigheid van de opdrachtgever en het geheel van de omstandigheden.
De opdrachtnemer staat in voor elk conformiteitsgebrek dat minstens in de kiem bestaat bij de levering, zelfs als dit gebrek pas later aan het licht komt, voor zover dit gebrek aan een toerekenbare niet-nakoming van de opdrachtnemer te wijten is.
```

### civil-code-book-7-act-2026 p-4def72af1db264ee2cc5aad7 (context by lk-697654f3-8aba-4d93-9154-b6f50db7991f)

```text
Art. 7.4.16. Bewijslast
De opdrachtgever moet bewijzen dat het conformiteitsgebrek minstens in de kiem bestond bij de levering.
De bewijslast met betrekking tot de toerekenbaarheid van het conformiteitsgebrek aan de opdrachtnemer wordt beoordeeld overeenkomstig artikel 5.225.
```

### civil-code-book-7-act-2026 p-9b050d20d4c883a5b70e6267 (cited by lk-697654f3-8aba-4d93-9154-b6f50db7991f, lk-cbfc32ef-12af-4ca5-99ae-9d94fd8238c2, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Art. 49. De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-7-act-2026 p-a1b1b703e0b194d9db44abbe (cited by lk-697654f3-8aba-4d93-9154-b6f50db7991f, lk-cbfc32ef-12af-4ca5-99ae-9d94fd8238c2, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Art. 50. Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### civil-code-book-7-act-2026 p-5b6ea5b8f1133c3afcd8e3f1 (context by lk-697654f3-8aba-4d93-9154-b6f50db7991f, lk-cbfc32ef-12af-4ca5-99ae-9d94fd8238c2, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-0743 Integraal Verslag : 16 juli 2026
```

### civil-code-book-7-act-2026 p-01593d547a6ddaa2caf5a56e (context by lk-697654f3-8aba-4d93-9154-b6f50db7991f, lk-cbfc32ef-12af-4ca5-99ae-9d94fd8238c2, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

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
Dossiernummer : 2026072212
Naar boven
Naar boven
```

### civil-code-book-7-act-2026 p-da7fd04b0ab41bd3c847781a (cited by lk-697654f3-8aba-4d93-9154-b6f50db7991f, lk-cbfc32ef-12af-4ca5-99ae-9d94fd8238c2, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Titel
2026005775
22 JULI 2026. - Wet tot invoeging van boek 7 "Bijzondere contracten" in het Burgerlijk Wetboek en tot wijziging van de boeken 1, 5, 8 en 9 van hetzelfde Wetboek en diverse andere wetten (Inwerkingtreding: 01-09-2027)
Bron: Justitie
Publicatie: 23 september 2026
Nummer: 2026005775
bladzijde: 51210
Dossiernummer: 2026-07-22/12
Inwerkingtreding : 1 september 2027
Deze tekst heeft de volgende teksten gewijzigd:
1971070904 2017030353 2019012168 2019013002 1804032154 1804032155 2019A12168 2022A32057 2022A32058 2025A05089 2019A12565 1804032150 2019A40586
```

### civil-code-book-7-act-2026 p-816dfffbce92f163f1326254 (context by lk-697654f3-8aba-4d93-9154-b6f50db7991f, lk-cbfc32ef-12af-4ca5-99ae-9d94fd8238c2, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### civil-code-book-7-act-2026 p-7185c63506fb839b07bfd8b0 (context by lk-697654f3-8aba-4d93-9154-b6f50db7991f, lk-cbfc32ef-12af-4ca5-99ae-9d94fd8238c2, lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Art. 48. De artikelen VI.43 en VI.44 van het Wetboek van economisch recht worden opgeheven.
HOOFDSTUK 5. - Overgangsbepaling
```

### chamber-doc-56-0743-009 p-3cf40c9663372467af599606 (context by lk-cbfc32ef-12af-4ca5-99ae-9d94fd8238c2)

```text
§ 2. Bij een dienstencontract ten kosteloze titel, ver- § 2. Lorsque le contrat de service est conclu à titre
goedt de opdrachtgever aan de opdrachtnemer de uitga- gratuit, le client rembourse au prestataire les dépenses
ven en kosten die de opdrachtnemer voor de uitvoering et frais que le prestataire a faits pour l’exécution du
van de opdracht heeft gemaakt, met inbegrip van de service, y compris les frais de garde d’un bien que le
kosten verbonden aan de bewaring van een goed dat de client a confié au prestataire.
opdrachtgever aan de opdrachtnemer heeft toevertrouwd.
De opdrachtgever vergoedt de opdrachtnemer ook voor De même, le client indemnise le prestataire des pertes
de verliezen die de opdrachtnemer door de uitvoering que le prestataire a subies à l’occasion de l’exécution
van de opdracht lijdt, voor zover zij niet voortvloeien uit du service, sauf dans la mesure où celles-ci résultent
de onvoorzichtigheid van de opdrachtnemer. de l’imprudence du prestataire.
```

### chamber-doc-56-0743-009 p-0611cef31cc0f304d98c1e22 (cited by lk-cbfc32ef-12af-4ca5-99ae-9d94fd8238c2)

```text
Art. 7.4.8. Ongekende omstandigheden Art. 7.4.8. Sujétions imprévues
De opdrachtnemer voert de opdracht voor de over- Le prestataire est tenu d’exécuter le service pour le
eengekomen prijs uit. prix convenu.
Wanneer een forfaitaire prijs werd overeengekomen, Lorsque le prix a été fixé à forfait, le prestataire ne
kan de opdrachtnemer geen enkele verhoging eisen, peut réclamer aucune augmentation, même si le service
zelfs wanneer de opdracht meer werk of meer uitgaven a exigé plus de travail ou de dépenses que ce qui avait
vereist dan hetgeen werd voorzien. été prévu.
Onverminderd de toepassing van artikel 5.74, kan de Toutefois et sans préjudice de l’article 5.74, le presta-
opdrachtnemer evenwel aan de opdrachtgever vragen taire peut demander au client de renégocier le contrat en
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
48 DOC 56 0743/009
om het contract opnieuw te onderhandelen met het oog vue de l’adapter ou d’y mettre fin lorsque les conditions
op de aanpassing of beëindiging ervan indien aan de suivantes sont réunies:
volgende vereisten is voldaan:
1° omstandigheden die bij de contractsluiting al be- 1° des circonstances préexistant à la conclusion du
stonden, maken de uitvoering van het contract door de contrat rendent excessivement onéreuse l’exécution
opdrachtnemer buitensporig bezwarend, dermate dat de du contrat par le prestataire, de sorte qu’on ne puisse
uitvoering ervan redelijkerwijze niet kan worden geëist; raisonnablement l’exiger;
2° die omstandigheden waren bij contractsluiting 2° ces circonstances ne pouvaient raisonnablement
redelijkerwijze niet kenbaar; être connues lors de la conclusion du contrat;
```

### chamber-doc-56-0743-009 p-54b1c222d781d3e7bc10f889 (cited by lk-cbfc32ef-12af-4ca5-99ae-9d94fd8238c2)

```text
3° die omstandigheden zijn niet aan de opdrachtne- 3° ces circonstances ne sont pas imputables au
mer toerekenbaar; prestataire;
4° de opdrachtnemer heeft dit risico niet voor zijn 4° le prestataire n’a pas assumé ce risque; et
rekening genomen; en
5° noch de wet noch het contract sluiten die moge- 5° ni la loi ni le contrat n’excluent cette possibilité.
lijkheid uit.
De partijen blijven hun verbintenissen nakomen in de Les parties continuent à exécuter leurs obligations
loop van de heronderhandelingen. pendant la durée des renégociations.
Bij afwijzing of mislukking van de heronderhandelingen En cas de refus ou d’échec des renégociations dans
binnen een redelijke termijn, kan de rechter, op verzoek un délai raisonnable, le juge peut, à la demande du
van de opdrachtnemer, ofwel het contract aanpassen prestataire, adapter le contrat afin de le mettre en confor-
om het in overeenstemming te brengen met hetgeen mité avec ce que les parties auraient raisonnablement
de partijen redelijkerwijze zouden zijn overeengekomen convenu au moment de la conclusion du contrat si elles
op het tijdstip van de contractsluiting indien zij met de avaient tenu compte des circonstances préexistantes, ou
daaraan voorafbestaande omstandigheden rekening had- mettre fin au contrat en tout ou en partie à une date qui
den gehouden, ofwel het contract geheel of gedeeltelijk ne peut être antérieure à la demande de renégociation
beëindigen op een datum die niet mag voorafgaan aan et selon des modalités fixées par le juge. L’action est
de vraag tot heronderhandeling en volgens de nadere formée et instruite selon les formes du référé.
regels die de rechter vaststelt. De vordering wordt in-
gesteld en behandeld zoals in kort geding.
```

### civil-code-book-7-act-2026 p-dae21a6032876b4d0bbc7922 (context by lk-cbfc32ef-12af-4ca5-99ae-9d94fd8238c2)

```text
Art. 7.4.7. Prijs en kosten
§ 1. Bij een dienstencontract onder bezwarende titel moet de opdrachtgever de prijs op het tijdstip en de plaats van de levering van de afgewerkte opdracht betalen.
De prijs wordt vermoed de kosten te omvatten voor de uitvoering van de opdracht, met inbegrip van de kosten verbonden aan de bewaring van een goed dat de opdrachtgever aan de opdrachtnemer heeft toevertrouwd.
§ 2. Bij een dienstencontract ten kosteloze titel, vergoedt de opdrachtgever aan de opdrachtnemer de uitgaven en kosten die de opdrachtnemer voor de uitvoering van de opdracht heeft gemaakt, met inbegrip van de kosten verbonden aan de bewaring van een goed dat de opdrachtgever aan de opdrachtnemer heeft toevertrouwd.
De opdrachtgever vergoedt de opdrachtnemer ook voor de verliezen die de opdrachtnemer door de uitvoering van de opdracht lijdt, voor zover zij niet voortvloeien uit de onvoorzichtigheid van de opdrachtnemer.
```

### civil-code-book-7-act-2026 p-4895c52d1f0b3955bd301a8c (cited by lk-cbfc32ef-12af-4ca5-99ae-9d94fd8238c2)

```text
Art. 7.4.8. Ongekende omstandigheden
De opdrachtnemer voert de opdracht voor de overeengekomen prijs uit.
Wanneer een forfaitaire prijs werd overeengekomen, kan de opdrachtnemer geen enkele verhoging eisen, zelfs wanneer de opdracht meer werk of meer uitgaven vereist dan hetgeen werd voorzien.
Onverminderd de toepassing van artikel 5.74, kan de opdrachtnemer evenwel aan de opdrachtgever vragen om het contract opnieuw te onderhandelen met het oog op de aanpassing of beëindiging ervan indien aan de volgende vereisten is voldaan:
1° omstandigheden die bij de contractsluiting al bestonden, maken de uitvoering van het contract door de opdrachtnemer buitensporig bezwarend, dermate dat de uitvoering ervan redelijkerwijze niet kan worden geëist;
2° die omstandigheden waren bij de contractsluiting redelijkerwijze niet kenbaar;
3° die omstandigheden zijn niet aan de opdrachtnemer toerekenbaar;
4° de opdrachtnemer heeft dit risico niet voor zijn rekening genomen; en
5° noch de wet noch het contract sluiten die mogelijkheid uit.
De partijen blijven hun verbintenissen nakomen in de loop van de heronderhandelingen.
Bij afwijzing of mislukking van de heronderhandelingen binnen een redelijke termijn, kan de rechter, op verzoek van de opdrachtnemer, ofwel het contract aanpassen om het in overeenstemming te brengen met hetgeen de partijen redelijkerwijze zouden zijn overeengekomen op het tijdstip van de contractsluiting indien zij met de daaraan voorafbestaande omstandigheden rekening hadden gehouden, ofwel het contract geheel of gedeeltelijk beëindigen op een datum die niet mag voorafgaan aan de vraag tot heronderhandeling en volgens de nadere regels die de rechter vaststelt. De vordering wordt ingesteld en behandeld zoals in kort geding.
```

### civil-code-book-7-act-2026 p-ac0fff023dfebb2d68499136 (context by lk-cbfc32ef-12af-4ca5-99ae-9d94fd8238c2)

```text
Art. 7.4.9. Aanvaarding en inontvangstname
§ 1. De opdrachtgever aanvaardt de afgewerkte opdracht op de plaats en het tijdstip van levering.
De aanvaarding kan uitdrukkelijk of stilzwijgend gebeuren, op voorwaarde dat zij vaststaat. De opdrachtnemer kan een uitdrukkelijke aanvaarding eisen.
Wanneer de opdracht niet tijdig afgewerkt of niet conform is, weigert de opdrachtgever de opdracht te aanvaarden of aanvaardt hij de opdracht al dan niet met formulering van een of meerdere voorbehouden.
De aanvaarding van de opdracht zonder voorbehoud houdt de bevestiging in door de opdrachtgever dat de opdracht tijdig is geleverd en vrij is van enig conformiteitsgebrek dat na een aandachtig onderzoek door een voorzichtige en redelijke opdrachtgever in dezelfde omstandigheden aan het licht kan komen.
§ 2. Als de opdracht de overhandiging veronderstelt van een goed dat het resultaat is van de opdracht, neemt de opdrachtgever het in ontvangst op de plaats en het tijdstip van aanvaarding.
```

### chamber-doc-56-0743-009 p-992d4a067f6bddefe45be555 (context by lk-cbfc32ef-12af-4ca5-99ae-9d94fd8238c2)

```text
Art. 7.4.9. Aanvaarding en inontvangstname Art. 7.4.9. Agréation et retirement
```

### chamber-doc-56-0743-009 p-3bfa828d1ded45cf48625c44 (context by lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Art. 7.4.30. Beroep op hulppersonen Art. 7.4.30. Recours aux auxiliaires
De opdrachtnemer kan voor de uitvoering van de op- Le prestataire peut s’adjoindre un auxiliaire pour
dracht beroep doen op een hulppersoon, tenzij de aard l’exécution du service, à moins que la nature ou la portée
of de strekking van de opdracht zich daar tegen verzet. du service s’y oppose.
```

### chamber-doc-56-0743-009 p-61c15f16c841707be71030c0 (cited by lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Art. 7.4.31. Rechtstreekse vordering van de hulpper- Art. 7.4.31. Action directe de l’auxiliaire contre le client
soon tegen de opdrachtgever
```

### chamber-doc-56-0743-009 p-6898e7498fc05e07a6eb5e87 (cited by lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
§ 1. Indien de opdrachtnemer aan zijn hulppersoon § 1er. Si le prestataire ne paie pas les sommes qu’il
de contractueel verschuldigde sommen niet betaalt, doit à un auxiliaire en vertu du contrat, ce dernier dis-
beschikt de hulppersoon over een rechtstreekse vor- pose d’une action directe en paiement contre le client,
dering tegenover de opdrachtgever, ten belope van de correspondant aux services réalisés au profit de ce
prestaties verricht ten behoeve van de opdrachtgever. dernier. L’exercice de l’action directe suppose que le
De uitoefening van de rechtstreekse vordering vereist client demeure débiteur envers le prestataire à raison
dat de opdrachtgever schuldenaar is gebleven tegenover des services réalisés pour le client, et dont le prestataire
de opdrachtnemer omwille van prestaties geleverd voor a, en tout ou en partie, confié l’exécution à l’auxiliaire.
de opdrachtgever, en waarvan de opdrachtnemer de
uitvoering geheel of gedeeltelijk aan de hulppersoon
heeft toegekend.
De rechtstreekse vordering wordt op kennisgeving L’action directe s’exerce par notification. Elle est inef-
uitgeoefend. Zij is onwerkzaam wanneer zij de opdracht- ficace lorsqu’elle parvient au client après que l’action
gever bereikt nadat de vordering tot betaling van de en paiement du prestataire est devenue indisponible
opdrachtnemer onbeschikbaar is geworden door een par l’effet d’une saisie ou d’une situation de concours
beslag of een situatie van samenloop die het vermogen affectant le patrimoine du prestataire.
van de opdrachtnemer aantast.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
56 DOC 56 0743/009
Bij een keten van hulppersonen kan elke hulppersoon En cas de chaîne d’auxiliaires, l’action directe peut
```

### chamber-doc-56-0743-009 p-82b9200c4b6e927a7e1dbdf4 (cited by lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
de rechtstreekse vordering tegen de opdrachtgever van être exercée par tout auxiliaire contre le client de son
zijn contractpartij uitoefenen. cocontractant.
```

### chamber-doc-56-0743-009 p-a60dcc83d699be749fa9aa3c (cited by lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
§ 2. De tegenstelbaarheid van de excepties die de § 2. L’opposabilité des exceptions que peut soulever
opdrachtgever kan tegenwerpen, wordt geregeld door le client, est réglée conformément à l’article 5.110.
```

### chamber-doc-56-0743-009 p-cfb12920c742acd915aba9df (context by lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
artikel 5.110.
```

### chamber-doc-56-0743-009 p-72d9efadc9233822126f2a94 (context by lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
§ 3. Bij betwisting tussen de hulppersoon en de op- § 3. En cas de désaccord entre l’auxiliaire et le pres-
drachtnemer, kan de opdrachtgever het bedrag storten tataire, le client peut consigner les sommes dues à la
in de Deposito- en Consignatiekas of op een geblok- Caisse des dépôts et consignations ou sur un compte
keerde rekening op naam van de opdrachtnemer en de bloqué au nom du prestataire et de l’auxiliaire auprès
hulppersoon bij een financiële instelling. De opdracht- d’un établissement financier. Le client y est tenu si le
gever is hiertoe verplicht indien de opdrachtnemer of de prestataire ou l’auxiliaire l’y invite par écrit.
hulppersoon hierom schriftelijk verzoekt.
```

### chamber-doc-56-0743-009 p-4b3623672e50c81e25d88189 (cited by lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
§ 4. Elke beperking of uitsluiting van de rechtstreekse § 4. Toute clause excluant ou limitant l’action directe
vordering van de hulppersoon tegen de opdrachtgever de l’auxiliaire contre le client est réputée non écrite.
wordt voor niet-geschreven gehouden.
Hoofdstuk 5. Tenietgaan van het contract Chapitre 5. Extinction du contrat
```

### chamber-doc-56-0743-009 p-f6f1994593fe0e03b25e25c2 (context by lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Art. 7.4.32. Opzegging door de opdrachtgever Art. 7.4.32. Résiliation par le client
De opdrachtgever kan het contract van bepaalde duur Le client peut résilier le contrat à durée déterminée
te allen tijde opzeggen. à tout moment.
Als de opdrachtgever een dergelijk contract onder Lorsque le client résilie un tel contrat à titre onéreux, il
bezwarende titel opzegt, vergoedt hij de opdrachtnemer indemnise le prestataire de toutes ses dépenses, de ses
voor de al door hem gedane uitgaven, voor zijn verliezen, pertes, des prestations déjà effectuées et, sauf usages
voor de al geleverde prestaties en, behoudens ander- contraires, de son manque à gagner.
sluidende gebruiken, voor zijn gederfde winst.
Als de opdrachtgever een dergelijk contract ten koste- Lorsque le client résilie un tel contrat à titre gratuit, il
loze titel opzegt, vergoedt hij de opdrachtnemer voor alle indemnise le prestataire de toutes ses dépenses, pertes
uitgaven, verliezen en kosten als bedoeld in artikel 7.4.7. et frais visés à l’article 7.4.7.
Dit artikel is niet van toepassing wanneer de prijs van Le présent article ne s’applique pas lorsque le prix
een dienstencontract bestaat in een opdracht. du contrat de service consiste en un service.
```

### civil-code-book-7-act-2026 p-85b726e57decb73e71512963 (context by lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Art. 7.4.30. Beroep op hulppersonen
De opdrachtnemer kan voor de uitvoering van de opdracht beroep doen op een hulppersoon, tenzij de aard of de strekking van de opdracht zich daar tegen verzet.
```

### civil-code-book-7-act-2026 p-dad6b47254772facee67ce58 (cited by lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Art. 7.4.31. Rechtstreekse vordering van de hulppersoon tegen de opdrachtgever
§ 1. Indien de opdrachtnemer aan zijn hulppersoon de contractueel verschuldigde sommen niet betaalt, beschikt de hulppersoon over een rechtstreekse vordering tegenover de opdrachtgever, ten belope van de prestaties verricht ten behoeve van de opdrachtgever. De uitoefening van de rechtstreekse vordering vereist dat de opdrachtgever schuldenaar is gebleven tegenover de opdrachtnemer omwille van prestaties geleverd voor de opdrachtgever, en waarvan de opdrachtnemer de uitvoering geheel of gedeeltelijk aan de hulppersoon heeft toegekend.
De rechtstreekse vordering wordt op kennisgeving uitgeoefend. Zij is onwerkzaam wanneer zij de opdrachtgever bereikt nadat de vordering tot betaling van de opdrachtnemer onbeschikbaar is geworden door een beslag of een situatie van samenloop die het vermogen van de opdrachtnemer aantast.
Bij een keten van hulppersonen kan elke hulppersoon de rechtstreekse vordering tegen de opdrachtgever van zijn contractpartij uitoefenen.
§ 2. De tegenstelbaarheid van de excepties die de opdrachtgever kan tegenwerpen, wordt geregeld door artikel 5.110.
§ 3. Bij betwisting tussen de hulppersoon en de opdrachtnemer, kan de opdrachtgever het bedrag storten in de Deposito- en Consignatiekas of op een geblokkeerde rekening op naam van de opdrachtnemer en de hulppersoon bij een financiële instelling. De opdrachtgever is hiertoe verplicht indien de opdrachtnemer of de hulppersoon hierom schriftelijk verzoekt.
§ 4. Elke beperking of uitsluiting van de rechtstreekse vordering van de hulppersoon tegen de opdrachtgever wordt voor niet-geschreven gehouden.
Hoofdstuk 5. Tenietgaan van het contract
```

### civil-code-book-7-act-2026 p-7f6dd7219c06e0dea0aed233 (context by lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Art. 7.4.32. Opzegging door de opdrachtgever
De opdrachtgever kan het contract van bepaalde duur te allen tijde opzeggen.
Als de opdrachtgever een dergelijk contract onder bezwarende titel opzegt, vergoedt hij de opdrachtnemer voor de al door hem gedane uitgaven, voor zijn verliezen, voor de al geleverde prestaties en, behoudens andersluidende gebruiken, voor zijn gederfde winst.
Als de opdrachtgever een dergelijk contract ten kosteloze titel opzegt, vergoedt hij de opdrachtnemer voor alle uitgaven, verliezen en kosten als bedoeld in artikel 7.4.7.
Dit artikel is niet van toepassing wanneer de prijs van een dienstencontract bestaat in een opdracht.
```

### civil-code-book-7-act-2026 p-e0aa97535dcff3ab9446455a (context by lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
20° de artikelen 1719 tot 1728;
21° artikel 1728bis, ingevoegd bij de wet van 29 december 1983 en laatstelijk gewijzigd bij de wet van 13 april 1997;
22° artikel 1728ter, ingevoegd bij de wet van 29 december 1983;
23° artikel 1728quater, ingevoegd bij de wet van 29 december 1983;
24° artikel 1729;
25° artikel 1730, vervangen bij de wet van 29 december 1983 en gewijzigd bij de wet van 25 april 2007;
26° artikel 1731, vervangen bij de wet van 29 december 1983;
27° artikel 1732;
28° artikel 1733, vervangen bij de wet van 20 februari 1991;
29° artikel 1735;
30° artikel 1736, vervangen bij de wet van 20 februari 1991;
31° artikel 1737;
32° artikel 1738, vervangen bij de wet van 20 februari 1991;
33° artikel 1739;
34° artikel 1740, vervangen bij de wet van 20 februari 1991;
35° artikel 1741;
36° artikel 1742, gewijzigd bij de wet van 4 november 1969 en de wet van 20 februari 1991;
37° artikel 1743, gewijzigd bij de wet van 20 februari 1991;
38° artikel 1744;
39° artikel 1745, gewijzigd bij de wet van 20 februari 1991;
```

### civil-code-book-7-act-2026 p-d281bc665e87b0d940f4d2a4 (cited by lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
40° artikel 1747;
41° artikel 1748, gewijzigd bij de wet van 7 maart 1929, de wet van 4 november 1969, en de wet van 20 februari 1991;
42° de artikelen 1749 tot 1752;
43° de artikel 1754 tot 1757;
44° artikel 1758, gewijzigd bij de wet van 20 februari 1991;
45° artikel 1760;
46° artikel 1762bis, ingevoegd bij de wet van 30 mei 1931;
47° de artikelen 1779 en 1780;
48° de artikelen 1787 tot 1797;
49° artikel 1798, vervangen bij de wet van 19 februari 1990 en gewijzigd bij de wet van 11 juli 2013;
50° artikel 1799;
51° de artikelen 1874 tot 1891;
52° artikel 1894;
53° de artikelen 1914 tot 1922;
54° artikel 1923, gewijzigd bij de wet van 10 december 1990 en het koninklijk besluit van 20 juli 2000;
55° artikel 1924, gewijzigd bij de wet van 10 december 1990 en het koninklijk besluit van 20 juli 2000;
56° de artikelen 1925 tot 1938;
57° artikel 1939, gewijzigd bij de wet van 15 december 1949;
58° artikel 1940, vervangen bij de wet van 13 februari 2003;
59° artikel 1941, gewijzigd bij de wet van 13 februari 2003;
```

### civil-code-book-7-act-2026 p-2c26db7cc75caf9bf69ed9e2 (context by lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
60° de artikelen 1942 tot 1949;
61° artikel 1950, gewijzigd bij de wetten van 20 maart 1948 en 10 december 1990 en het koninklijk besluit van 20 juli 2000;
62° artikel 1951;
63° de artikelen 1952 tot 1954, vervangen bij de wet van 4 juli 1972;
64° de artikelen 1954bis tot 1954quater, ingevoegd bij de wet van 4 juli 1972;
65° de artikelen 1955 tot 1963;
66° artikel 1964, gewijzigd bij de wet van 8 mei 2019;
67° artikel 1965;
68° artikel 1966, gewijzigd bij de wet van 10 januari 2010;
69° de artikelen 1967 tot 1981;
70° de artikelen 1983 en 1984;
71° artikel 1984bis, ingevoegd bij de wet van 15 mei 2024;
72° de artikelen 1985 tot 1989;
73° artikel 1990, vervangen bij de wet van 14 juli 1976;
74° de artikelen 1991 tot 2002;
75° artikel 2003, gewijzigd bij de wet van 15 december 1949, de wet van 17 maart 2013, de wet van 25 april 2014 en de wet van 21 december 2018;
76° artikel 2004;
77° artikel 2005, gewijzigd bij de wet van 25 april 2014;
78° de artikelen 2006 tot 2010;
79° artikel 2044;
```

### civil-code-1804-contracts-part p-419ba592eec096904c29839f (context by lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Art. 1797. De aannemer is aansprakelijk voor de daad van de personen die hij bezigt.
```

### civil-code-1804-contracts-part p-e07a3ea7381e92db5fabd7bf (cited by lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Art. 1798. <W 19-02-1990, art. 2> Metselaars, timmerlieden, arbeiders, vaklui en onderaannemers gebezigd bij het oprichten van een gebouw of voor andere werken die bij aanneming zijn uitgevoerd, hebben tegen de bouwheer een rechtstreekse vordering ten belope van hetgeen deze aan de aannemer verschuldigd is op het ogenblik dat hun rechtsvordering word ingesteld.
De onderaannemer wordt als aannemer en de aannemer als bouwheer beschouwd ten opzichte van de eigen onderaannemers van de eerstgenoemde.
[1 In geval van betwisting tussen de onderaannemer en de aannemer, kan de bouwheer het bedrag storten in de Deposito- en Consignatiekas of op een geblokkeerde rekening op naam van de aannemer en onderaannemer bij een financi�le instelling. De bouwheer is hiertoe verplicht indien hij hiertoe schriftelijk wordt verzocht door de hoofdaannemer of de onderaannemer.]1
----------
(1)<W 2013-07-11/19, art. 90, 019; Inwerkingtreding : 01-01-2017, datum vervangen in 01-01-2018 bij W 2016-12-25/12, art. 36, Inwerkingtreding : 01-01-2018 !!!>
```

### civil-code-1804-contracts-part p-2b42c15a403f32801af28f23 (context by lk-da2eceb7-ca89-43a0-8ab7-65a137575944)

```text
Art. 1799. Metselaars, timmerlieden, slotenmakers en andere werklieden die rechtstreeks werken aannemen tegen vaste prijs, zijn gehouden aan de regels in deze afdeling voorgeschreven : zij zijn aannemers voor het werk dat zij uitvoeren.
HOOFDSTUK IV. - VEEPACHT.
AFDELING I. - ALGEMENE BEPALINGEN.
```

### civil-code-book-1-act-2022-04-28 p-5281ec0e4cc25416f6df096e (context by lk-4cd487d3-0983-4dd9-97e8-487b74031e9d)

```text
Art. 2. Boek 1 van het Burgerlijk Wetboek, ingevoerd bij artikel 2 van de wet van 13 april 2019 tot invoering van een Burgerlijk Wetboek en tot invoeging van boek 8 "Bewijs" in dat Wetboek, bevat de volgende bepalingen:
(NOTE : voor boek 1, voir : 2022-04-28/26)
HOOFDSTUK 3. - Overgangsbepalingen
```

### civil-code-book-1-act-2022-04-28 p-6f565fbe28efd07f4905bf1c (cited by lk-4cd487d3-0983-4dd9-97e8-487b74031e9d)

```text
Art. 3. De bepalingen van boek 1 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling of rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 4. - Opheffingsbepaling
```

### civil-code-book-1-act-2022-04-28 p-6ec8e32864fbed4f5c06b29b (context by lk-4cd487d3-0983-4dd9-97e8-487b74031e9d)

```text
Art. 4. Artikel 1 van het oude Burgerlijk Wetboek, vernummerd bij de wet van 18 juni 2018, wordt opgeheven.
HOOFDSTUK 5. - Inwerkingtreding
```

### civil-code-book-1-act-2022-04-28 p-d00fe298bf5851552b42f3bc (cited by lk-4cd487d3-0983-4dd9-97e8-487b74031e9d)

```text
Art. 5. Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
```

### civil-code-book-1-act-2022-04-28 p-943f1cbd170bc5f127d13acf (context by lk-4cd487d3-0983-4dd9-97e8-487b74031e9d)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55 1805 Integraal Verslag : 21 april 2022.
```

### civil-code-book-1-act-2022-04-28 p-c23e949837426c05164ea2cf (context by lk-4cd487d3-0983-4dd9-97e8-487b74031e9d)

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
Dossiernummer : 2022042824
Naar boven
Naar boven
```

### civil-code-book-1-act-2022-04-28 p-cdc4270a1d140555a55e824a (cited by lk-4cd487d3-0983-4dd9-97e8-487b74031e9d)

```text
Titel
2022032057
28 APRIL 2022. - Wet houdende boek 1 "Algemene bepalingen" van het Burgerlijk Wetboek
Bron: Justitie
Publicatie: 1 juli 2022
Nummer: 2022032057
bladzijde: 54079
Dossiernummer: 2022-04-28/24
Inwerkingtreding : 1 januari 2023
Deze tekst wijzigt de volgende tekst:
1804032150
```

### civil-code-book-1-act-2022-04-28 p-5698873d9f50bebd4485a653 (context by lk-4cd487d3-0983-4dd9-97e8-487b74031e9d)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### civil-code-book-1-general-provisions-2022 p-46c066c0b56fe867ca8125bd (context by lk-0c3efb1e-5dfb-4ded-a6df-d9e78987e9c9, lk-38d3ed9c-04d3-4f8d-89c8-54badfa78c06)

```text
Art. 1.6. Tijdsbepaling en voorwaarde
Tenzij de wet of haar aard zich daartegen verzet, kunnen de gevolgen van een rechtshandeling aan een tijdsbepaling of een voorwaarde worden verbonden.
```

### civil-code-book-1-general-provisions-2022 p-978ab306d6e3c0624f027098 (cited by lk-0c3efb1e-5dfb-4ded-a6df-d9e78987e9c9)

```text
Art. 1.7. Berekening termijnen
§ 1. Een in dagen, weken, maanden of jaren omschreven termijn begint de dag na de gebeurtenis of handeling die ertoe leidt, te lopen.
§ 2. Een in uren omschreven termijn begint onmiddellijk te lopen.
§ 3. Wettelijke feestdagen, zondagen en zaterdagen zijn in de termijnen begrepen, behalve indien deze dagen daarvan uitdrukkelijk zijn uitgesloten of indien de termijnen in werkdagen zijn omschreven.
Werkdagen zijn alle andere dagen dan wettelijke feestdagen, zondagen en zaterdagen.
§ 4. Indien de laatste dag van een anders dan in uren omschreven termijn waarbinnen een behaalde prestatie of mededeling moet worden verricht, een wettelijke feestdag, een zondag of een zaterdag is, dan loopt deze termijn af bij het einde van het laatste uur van de daaropvolgende werkdag.
Deze paragraaf is niet van toepassing op termijnen die met terugwerkende kracht vanaf een bepaalde datum of gebeurtenis worden berekend.
§ 5. Elke termijn van twee of meer dagen bevat ten minste twee werkdagen.
§ 6. Onder een semester wordt een periode van zes maanden verstaan, onder een trimester een periode van drie maanden en onder een halve maand een periode van vijftien dagen.
Indien een periode wordt bepaald in maanden of jaren die niet aansluitend moeten zijn, wordt de maand geteld als dertig dagen en het jaar als 365 dagen.
§ 7. Dit artikel is van toepassing tenzij de wet of een rechtshandeling anders bepaalt.
```

### civil-code-book-1-general-provisions-2022 p-736776ce28b8546817a5263b (context by lk-0c3efb1e-5dfb-4ded-a6df-d9e78987e9c9)

```text
Art. 1.8.Vertegenwoordiging
§ 1. Er is sprake van vertegenwoordiging wanneer een persoon de bevoegdheid heeft om voor rekening van een ander een rechtshandeling met een derde te verrichten.
De vertegenwoordiging is onmiddellijk of volkomen wanneer de vertegenwoordiger de rechtshandeling verricht in naam en voor rekening van de vertegenwoordigde persoon.
Zij is middellijk of onvolkomen wanneer de vertegenwoordiger die handeling in eigen naam verricht, maar voor rekening van de vertegenwoordigde persoon.
§ 2. Vertegenwoordiging vindt haar oorsprong in een rechtshandeling, een gerechtelijke beslissing of de wet.
§ 3. In geval van onmiddellijke vertegenwoordiging brengt de door de vertegenwoordiger verrichte rechtshandeling rechtsgevolgen teweeg tussen de vertegenwoordigde en de derde.
In geval van middellijke vertegenwoordiging brengt de door de vertegenwoordiger verrichte rechtshandeling rechtsgevolgen teweeg tussen de laatstgenoemde en de derde.
§ 4. In geval van onmiddellijke vertegenwoordiging, indien de vertegenwoordiger een rechtshandeling verricht zonder daartoe bevoegd te zijn, verbindt de rechtshandeling de vertegenwoordigde niet ten aanzien van derden, behalve als hij deze bekrachtigt.
De bekrachtiging werkt terug tot op de datum waarop de rechtshandeling is verricht, onverminderd de door derden verkregen rechten.
§ 5. De vertegenwoordigde is eveneens gebonden door de rechtshandeling verricht door een onbevoegde vertegenwoordiger indien de schijn van een toereikende bevoegdheid hem is toe te rekenen en de derde deze schijn in de gegeven omstandigheden redelijkerwijze voor werkelijk mocht aannemen. De schijn is toerekenbaar aan de vertegenwoordigde indien hij uit vrije wil door zijn verklaringen of zijn gedraging, die niet onrechtmatig hoeven te zijn, ertoe [1 heeft]1 bijgedragen de schijn te wekken of in stand te houden.
§ 6. Wie voor rekening van een ander rechtshandelingen moet verrichten, mag niet optreden als tegenpartij van die andere noch in geval van een belangenconflict. Een dergelijke rechtshandeling is nietig, tenzij de vertegenwoordigde hiermee uitdrukkelijk of stilzwijgend heeft ingestemd.
----------
(1)<W 2023-12-19/05, art. 83, 003; Inwerkingtreding : 06-01-2024>
```

### civil-code-book-1-general-provisions-2022 p-62f4e45335a9b30e724b717c (context by lk-0c3efb1e-5dfb-4ded-a6df-d9e78987e9c9, lk-38d3ed9c-04d3-4f8d-89c8-54badfa78c06, lk-5f3b6ba2-2372-4310-9154-24081fcd08af)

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
Dossiernummer : 2022042826
Naar boven
Naar boven
```

### civil-code-book-1-general-provisions-2022 p-637bd8b47dd80c0a1edf8f02 (cited by lk-0c3efb1e-5dfb-4ded-a6df-d9e78987e9c9, lk-38d3ed9c-04d3-4f8d-89c8-54badfa78c06, lk-5f3b6ba2-2372-4310-9154-24081fcd08af)

```text
Titel
2022A32057
28 APRIL 2022. - BURGERLIJK WETBOEK - BOEK 1. : "Algemene bepalingen" (NOTA : Raadpleging van vroegere versies vanaf 01-07-2022 en tekstbijwerking tot 27-12-2023)
Bron: Justitie
Publicatie: 1 juli 2022
Nummer: 2022A32057
bladzijde: 54079
Dossiernummer: 2022-04-28/26
Inwerkingtreding : 1 januari 2023
2 gearchiveerde versies
```

### civil-code-book-1-general-provisions-2022 p-622392a4818a3e0aa12b7065 (context by lk-0c3efb1e-5dfb-4ded-a6df-d9e78987e9c9, lk-38d3ed9c-04d3-4f8d-89c8-54badfa78c06, lk-5f3b6ba2-2372-4310-9154-24081fcd08af)

```text
Inhoudstafel
Boek 1.
Algemene bepalingen
```

### civil-code-book-1-general-provisions-2022 p-aaa1a8cd49b1fa0ca2aef90f (context by lk-0c3efb1e-5dfb-4ded-a6df-d9e78987e9c9, lk-38d3ed9c-04d3-4f8d-89c8-54badfa78c06, lk-5f3b6ba2-2372-4310-9154-24081fcd08af)

```text
Art. 1.12. Afstand van recht
Afstand van recht wordt niet vermoed. Hij kan slechts worden afgeleid uit feiten of handelingen die voor geen andere uitleg vatbaar zijn.".
```

### civil-code-book-1-general-provisions-2022 p-dac755e87659813d87ce0ae2 (cited by lk-0c3efb1e-5dfb-4ded-a6df-d9e78987e9c9, lk-38d3ed9c-04d3-4f8d-89c8-54badfa78c06, lk-5f3b6ba2-2372-4310-9154-24081fcd08af)

```text
Wijziging(en)
Wet van 22-07-2026 gepubliceerd op 23-09-2026
Gewijzigde artikelen :
1.8; 1.13
Wet van 19-12-2023 gepubliceerd op 27-12-2023
Gewijzigd artikel :1.8
Wet van 30-07-2022 gepubliceerd op 08-08-2022
Gewijzigd artikel :2
```

### civil-code-book-1-general-provisions-2022 p-ea028f952a25168ed2e9ddd6 (context by lk-0c3efb1e-5dfb-4ded-a6df-d9e78987e9c9, lk-38d3ed9c-04d3-4f8d-89c8-54badfa78c06, lk-5f3b6ba2-2372-4310-9154-24081fcd08af)

```text
Links
https://www.ejustice.just.fgov.be/eli/wet/2022/04/28/2022A32057/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### civil-code-book-1-general-provisions-2022 p-826d609eb57cb4aebcbe37b5 (context by lk-38d3ed9c-04d3-4f8d-89c8-54badfa78c06, lk-5f3b6ba2-2372-4310-9154-24081fcd08af)

```text
Art. 1.3. Rechtshandeling
De rechtshandeling is de wilsuiting waarbij een of meer personen de bedoeling hebben om rechtsgevolgen te doen ontstaan.
Tenzij de wet anders beschikt, heeft iedere natuurlijke of rechtspersoon rechtsbekwaamheid en handelingsbekwaamheid.
Er kan niet worden afgeweken van de openbare orde, noch van de regels van dwingend recht.
Is van openbare orde de rechtsregel die de essentiële belangen van de staat of van de gemeenschap raakt of die in het privaatrecht de juridische grondslagen bepaalt waarop de maatschappij berust, zoals de economische orde, de morele orde, de sociale orde of de orde van het leefmilieu.
Is van dwingend recht de rechtsregel die is vastgesteld ter bescherming van een partij die door de wet als zwakker wordt gehouden.
```

### civil-code-book-1-general-provisions-2022 p-b72a649f04f01e08571075e1 (cited by lk-38d3ed9c-04d3-4f8d-89c8-54badfa78c06)

```text
Art. 1.4. Wilsuiting
De wilsuiting is uitdrukkelijk of stilzwijgend.
De wilsuiting is mededelingsplichtig wanneer zij een bepaalde persoon moet bereiken om uitwerking te hebben. Zij kan worden ingetrokken zolang zij de bestemmeling niet heeft bereikt.
```

### civil-code-book-1-general-provisions-2022 p-95538a84b57f1b0ae80e99ba (cited by lk-38d3ed9c-04d3-4f8d-89c8-54badfa78c06)

```text
Art. 1.5. Kennisgeving
De kennisgeving is de mededeling van een beslissing of een feit verricht door een persoon aan een of meer bepaalde personen.
De kennisgeving bereikt de bestemmeling wanneer deze ervan kennisneemt of er redelijkerwijze kennis van had kunnen nemen.
De kennisgeving langs elektronische weg verricht, bereikt de bestemmeling hetzij wanneer deze ervan kennis neemt, hetzij wanneer deze er redelijkerwijze kennis van had kunnen nemen voor zover dat, in die laatste hypothese, die bestemmeling voorafgaandelijk het gebruik heeft aanvaard van het elektronisch adres of van een ander elektronisch communicatiemiddel dat de persoon die de kennisgeving verricht, heeft aangewend.
```

### civil-code-book-1-general-provisions-2022 p-10047ea8ce295fffb0bb78e1 (context by lk-5f3b6ba2-2372-4310-9154-24081fcd08af)

```text
Art. 1.1. Bronnen
Onverminderd de bijzondere wetten, de gewoonte en de algemene rechtsbeginselen regelt dit Wetboek het burgerlijk recht en ruimer het privaatrecht. Het is van algemene toepassing onder voorbehoud van de regels die eigen zijn aan de uitoefening van het openbaar gezag.
De gebruiken zijn slechts bron van recht indien de wet of het contract daarnaar verwijst.
```

### civil-code-book-1-general-provisions-2022 p-faea8e1a01a2dd976c9de575 (cited by lk-5f3b6ba2-2372-4310-9154-24081fcd08af)

```text
Art. 1.2. Toepassing van de wet in de tijd
De wet beschikt alleen voor de toekomst. Zij heeft geen terugwerkende kracht tenzij dit noodzakelijk is voor een doelstelling van algemeen belang.
Behoudens andersluidende bepaling, is een nieuwe wet niet alleen van toepassing op situaties die na haar inwerkingtreding ontstaan, maar ook op de toekomstige gevolgen van onder de vroegere wet ontstane situaties die zich voordoen of voortduren onder de nieuwe wet, voor zover dit geen afbreuk doet aan reeds onherroepelijk vastgestelde rechten.
In afwijking van het tweede lid, blijft de oude wet van toepassing op contracten gesloten onder deze wet, tenzij de nieuwe wet van openbare orde of dwingend recht is of de toepassing ervan bepaalt op lopende contracten. De geldigheid van het contract blijft evenwel beheerst door de wet die van toepassing was op het ogenblik van zijn totstandkoming.
```

### civil-code-book-5-act-2022-04-28 p-29fe2eee1fb6f43e4ffc9925 (context by lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d)

```text
Art. 63. In het vierde deel, boek IV, van het Gerechtelijk Wetboek wordt hoofdstuk XVIII, dat de artikelen 1352 tot 1357 bevat, opgeheven.
HOOFDSTUK 5. - Overgangsbepalingen
```

### civil-code-book-5-act-2022-04-28 p-ec68c9bc6829c50e8c130298 (cited by lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d)

```text
Art. 64. De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling of rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-5-act-2022-04-28 p-56863efe20a13cc8232bd947 (cited by lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d)

```text
Art. 65. Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
Onverminderd het eerste lid, treedt artikel 29 in werking op 1 juli 2022.
```

### civil-code-book-5-act-2022-04-28 p-da17d9d1102014260475c450 (context by lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55 1806 Integraal Verslag : 21 april 2022.
```

### civil-code-book-5-act-2022-04-28 p-dbc8f03bc4d8ba54df75d2dd (context by lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d)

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
Dossiernummer : 2022042825
Naar boven
Naar boven
```

### civil-code-book-5-act-2022-04-28 p-640f08cb1879c71abcc28e49 (cited by lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d)

```text
Titel
2022032058
28 APRIL 2022. - Wet houdende boek 5 "Verbintenissen" van het Burgerlijk Wetboek
Bron: Justitie
Publicatie: 1 juli 2022
Nummer: 2022032058
bladzijde: 54082
Dossiernummer: 2022-04-28/25
Inwerkingtreding : 1 januari 2023
Deze tekst heeft de volgende teksten gewijzigd:
2001015130 2005003036 2009009047 2012003255 2017031698 1964061003 1997009767 2013011413 2004011261 2013003461 1804032153 2013A09377 1976040111 1967101056 1965041214 1967101063 2019012168 1804032154 1804032155 1962040203 2002003392 2014011239 1804032150 2022B30600 2014003194 2016011092 2019A40586
```

### civil-code-book-5-act-2022-04-28 p-8ca75b688e654e333399f120 (context by lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

